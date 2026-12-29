import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { z } from "zod";
import { priceReply, urgentReply } from "@/lib/obbie/answers";
import { systemPrompt } from "@/lib/obbie/prompt";

/**
 * Obbie's AI answers. Off until ANTHROPIC_API_KEY is set in Netlify; without it
 * (or on any error) the chat uses the built-in answers in lib/obbie/answers.ts.
 */
export const runtime = "nodejs";

const MODEL = process.env.OBBIE_MODEL || "claude-opus-5-6";
const MAX_CHARS = 400;

const bodySchema = z.object({
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().trim().min(1).max(1200) }))
    .min(1)
    .max(12)
    .refine((m) => {
      const last = m[m.length - 1];
      return m[0]?.role === "user" && last?.role === "user" && last.content.length <= MAX_CHARS;
    }),
});

// Best-effort limits per server instance. The hard cap is the prepaid balance on the AI account.
const WINDOW = 10 * 60 * 1000;
const PER_VISITOR = 15;
const PER_INSTANCE = 200;
let recent: { ip: string; at: number }[] = [];
function limited(ip: string) {
  const now = Date.now();
  recent = recent.filter((r) => now - r.at < WINDOW);
  if (recent.length >= PER_INSTANCE || recent.filter((r) => r.ip === ip).length >= PER_VISITOR) return true;
  recent.push({ ip, at: now });
  return false;
}

/** The chat shows a built-in answer instead. */
const useBuiltIn = (reason: "off" | "busy" | "error", status: number) => NextResponse.json({ ok: false, reason }, { status });

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) return useBuiltIn("off", 503);

  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  let sameSite = false;
  try {
    sameSite = !!origin && new URL(origin).host === host;
  } catch {}
  if (!sameSite) return useBuiltIn("error", 403);

  const parsed = bodySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return useBuiltIn("error", 400);
  const { messages } = parsed.data;
  const question = messages[messages.length - 1].content;

  const urgent = urgentReply(question);
  if (urgent) return NextResponse.json({ ok: true, text: urgent.text });

  const ip = (req.headers.get("x-nf-client-connection-ip") ?? req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (limited(ip)) return useBuiltIn("busy", 429);

  try {
    const client = new Anthropic({ maxRetries: 0, timeout: 12_000 });
    const res = await client.messages.create({
      model: MODEL,
      max_tokens: 1500,
      output_config: { effort: "low" },
      system: [{ type: "text", text: systemPrompt, cache_control: { type: "ephemeral" } }],
      messages,
    });
    // a refusal or a cut-off answer is not worth showing; the built-in answer is
    if (res.stop_reason !== "end_turn") return useBuiltIn("error", 502);
    const text = res.content
      .flatMap((b) => (b.type === "text" ? [b.text] : []))
      .join("")
      .trim();
    if (!text) return useBuiltIn("error", 502);
    // belt and braces: Obbie never quotes a dollar figure
    if (/\$\s?\d|\d\s?(dollars|bucks)\b/i.test(text)) return NextResponse.json({ ok: true, text: priceReply(question).text });
    return NextResponse.json({ ok: true, text });
  } catch (e) {
    if (e instanceof Anthropic.AuthenticationError) console.error("[obbie] the AI key was rejected: check ANTHROPIC_API_KEY in Netlify");
    else if (e instanceof Anthropic.RateLimitError) console.error("[obbie] AI rate limit reached");
    else if (e instanceof Anthropic.APIError) console.error(`[obbie] AI error ${e.status}`, e.message);
    else console.error("[obbie] unexpected error", (e as Error)?.message);
    return useBuiltIn("error", 502);
  }
}
