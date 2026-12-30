import { NextResponse } from "next/server";
import { leadSchema, quoteSubject, MIN_FILL_MS, type Lead } from "@/lib/lead";
import nodemailer from "nodemailer";
import { site } from "@/lib/site";
import { leadRecipients } from "@/lib/leadRecipients";
import { autoReply } from "@/lib/autoReply";

export const runtime = "nodejs";

// Best-effort in-memory rate limit (per server instance).
const hits = new Map<string, number[]>();
const WINDOW = 10 * 60 * 1000;
const LIMIT = 6;
function limited(ip: string) {
  const now = Date.now();
  const arr = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > LIMIT;
}

const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const subjects: Record<Lead["kind"], string> = {
  estimate: "New website request (service / estimate)",
  service: "New service / repair request",
  builder: "New builder / new construction inquiry",
  showroom: "New showroom announcement signup",
};

function summarize(lead: Lead) {
  const skip = new Set(["website", "startedAt", "turnstileToken", "consent"]);
  return Object.entries(lead).filter(([k, v]) => !skip.has(k) && v !== "" && v !== undefined) as [string, unknown][];
}

async function verifyTurnstile(token: string | undefined, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // not configured: rely on honeypot + timing + rate limit
  if (!token) return false;
  const body = new URLSearchParams({ secret, response: token, remoteip: ip });
  const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
  const j = (await r.json().catch(() => ({}))) as { success?: boolean };
  return !!j.success;
}

async function deliver(lead: Lead) {
  const rows = summarize(lead);
  const { RESEND_API_KEY, LEAD_FROM_EMAIL, LEAD_WEBHOOK_URL, SMTP_HOST, SMTP_PORT } = process.env;
  // Gmail shows app passwords in groups of four ("abcd efgh ijkl mnop"); spaces and quotes are not part of it.
  const SMTP_USER = process.env.SMTP_USER?.trim().replace(/^["']|["']$/g, "");
  const SMTP_PASS = process.env.SMTP_PASS?.replace(/[\s"']/g, "");
  const to = leadRecipients();
  const promoTag = lead.promo ? ` [PROMO ${String(lead.promo).toUpperCase()}]` : "";
  const subject = `${lead.kind === "estimate" ? quoteSubject(lead.projectType, lead.city, lead.brand) : subjects[lead.kind]}${promoTag} — ${site.shortName}`;
  const replyTo = "email" in lead && lead.email ? lead.email : undefined;
  const html = `<h2>${esc(subjects[lead.kind])}</h2><table cellpadding="6">${rows
    .map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table><p style="color:#888">Sent from ${esc(site.url)}</p>`;
  const text = rows.map(([k, v]) => `${k}: ${String(v)}`).join("\n");

  // Automatic reply to the customer. If it fails, the lead itself still counts as sent.
  const reply = lead.kind === "estimate" && lead.email ? { to: lead.email, replyTo: to, ...autoReply(lead.projectType) } : null;
  const replyFailed = (e: unknown) => console.error("[lead] automatic reply failed", (e as Error)?.message);

  // Option 1: any SMTP mailbox, e.g. Gmail with an app password (no DNS changes needed)
  if (SMTP_USER && SMTP_PASS) {
    const transport = nodemailer.createTransport({
      host: SMTP_HOST || "smtp.gmail.com",
      port: Number(SMTP_PORT || 465),
      secure: Number(SMTP_PORT || 465) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
    await transport.sendMail({
      from: LEAD_FROM_EMAIL || `"${site.shortName} Website" <${SMTP_USER}>`,
      to,
      replyTo,
      subject,
      html,
      text,
    });
    if (reply) await transport.sendMail({ from: LEAD_FROM_EMAIL || `"${site.shortName}" <${SMTP_USER}>`, ...reply }).catch(replyFailed);
    return "smtp";
  }
  // Option 2: Resend (needs a verified sending domain)
  if (RESEND_API_KEY && LEAD_FROM_EMAIL) {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: LEAD_FROM_EMAIL, to, reply_to: replyTo, subject, html, text }),
    });
    if (!r.ok) throw new Error(`Email provider error ${r.status}`);
    if (reply) {
      const { replyTo: reply_to, ...rest } = reply;
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from: LEAD_FROM_EMAIL, reply_to, ...rest }),
      })
        .then((x) => { if (!x.ok) throw new Error(`Email provider error ${x.status}`); })
        .catch(replyFailed);
    }
    return "email";
  }
  // Option 3: webhook (Zapier, Make, CRM…)
  if (LEAD_WEBHOOK_URL) {
    const r = await fetch(LEAD_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subject: subjects[lead.kind], to, receivedAt: new Date().toISOString(), lead: Object.fromEntries(rows) }),
    });
    if (!r.ok) throw new Error(`Webhook error ${r.status}`);
    return "webhook";
  }
  if (process.env.NODE_ENV !== "production") {
    console.info("[lead] (no delivery configured — dev log only) to:", to.join(", "), Object.fromEntries(rows));
    return "dev-log";
  }
  return null;
}

export async function POST(req: Request) {
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (limited(ip)) {
    return NextResponse.json({ ok: false, error: "Too many submissions. Please try again in a few minutes." }, { status: 429 });
  }

  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Silently accept obvious bots (honeypot filled or submitted too fast) without delivering.
  const raw = json as Record<string, unknown>;
  if ((typeof raw?.website === "string" && raw.website.length > 0) || Date.now() - Number(raw?.startedAt ?? 0) < MIN_FILL_MS) {
    return NextResponse.json({ ok: true });
  }

  const parsed = leadSchema.safeParse(json);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const k = String(issue.path[0] ?? "form");
      fieldErrors[k] ??= issue.message;
    }
    return NextResponse.json({ ok: false, error: "Please check the highlighted fields.", fieldErrors }, { status: 422 });
  }

  if (!(await verifyTurnstile(parsed.data.turnstileToken || undefined, ip))) {
    return NextResponse.json({ ok: false, error: "Spam check failed. Please refresh and try again." }, { status: 400 });
  }

  try {
    const via = await deliver(parsed.data);
    if (!via) {
      console.error("[lead] Delivery not configured: set SMTP_USER/SMTP_PASS, RESEND_API_KEY/LEAD_FROM_EMAIL, or LEAD_WEBHOOK_URL");
      return NextResponse.json(
        { ok: false, error: "Our online form isn't accepting submissions yet. Please try again soon." },
        { status: 503 },
      );
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    const err = e as { message?: string; code?: string; responseCode?: number; response?: string };
    console.error("[lead] delivery failed", {
      message: err?.message,
      code: err?.code,
      responseCode: err?.responseCode,
      response: err?.response,
      hint:
        err?.responseCode === 535 || err?.code === "EAUTH"
          ? "Gmail rejected the login: SMTP_USER must be the full Gmail address and SMTP_PASS a 16-letter App Password (2-Step Verification must be on)."
          : undefined,
    });
    return NextResponse.json({ ok: false, error: "Something went wrong sending your request. Please try again." }, { status: 502 });
  }
}
