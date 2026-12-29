"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState, type FormEvent } from "react";
import { builtInReply, serviceFor, urgentReply } from "@/lib/obbie/answers";
import { gnomePromo } from "@/lib/promo";
import { site } from "@/lib/site";
import { PhoneIcon } from "../ui/CallButton";

export type ChatMessage = { from: "visitor" | "obbie"; text: string; service?: string };

const starters = ["What does a chimney sweep cost?", "My fireplace won't light", "Do you come to my town?", "How often should I get a sweep?"];
const MAX_CHARS = 400;

/** Set once the server says the AI isn't switched on, so we stop asking. */
let aiOff = !!process.env.NEXT_PUBLIC_DEMO;

async function ask(history: ChatMessage[], question: string): Promise<ChatMessage> {
  const own = builtInReply(question);
  const service = serviceFor(question) ?? own.service;
  const fallback: ChatMessage = { from: "obbie", text: own.text, service };
  if (aiOff || urgentReply(question)) {
    await new Promise((r) => setTimeout(r, 450));
    return fallback;
  }
  // recent turns only, and the first one has to be the visitor's
  const recent = [...history, { from: "visitor", text: question } as ChatMessage].slice(-9);
  while (recent[0].from !== "visitor") recent.shift();
  try {
    const r = await fetch("/api/obbie", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: recent.map((m) => ({ role: m.from === "visitor" ? "user" : "assistant", content: m.text })) }),
      signal: AbortSignal.timeout(15_000),
    });
    const j = (await r.json()) as { ok?: boolean; text?: string; reason?: string };
    if (j.reason === "off") aiOff = true;
    return j.ok && j.text ? { from: "obbie", text: j.text, service } : fallback;
  } catch {
    return fallback;
  }
}

type Props = {
  messages: ChatMessage[];
  setMessages: (update: (m: ChatMessage[]) => ChatMessage[]) => void;
  onClose: () => void;
  /** Lets the 3D Obbie flare up when he answers. */
  onAnswer: () => void;
  requestHref: (service?: string) => string;
};

/**
 * Obbie's question box. It never opens by itself, it isn't a pop-up over the page
 * (the page behind still scrolls and takes taps), and calling or sending a service
 * request is always one tap away.
 */
export default function ObbieChat({ messages, setMessages, onClose, onAnswer, requestHref }: Props) {
  const [text, setText] = useState("");
  const [thinking, setThinking] = useState(false);
  const [lift, setLift] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const alive = useRef(true);
  const id = useId();
  const phone = site.phone;

  useEffect(() => {
    alive.current = true;
    // on a phone, focusing the box would throw the keyboard over the page
    if (window.matchMedia("(pointer: fine)").matches) input.current?.focus({ preventScroll: true });
    else panel.current?.focus({ preventScroll: true });
    return () => {
      alive.current = false;
    };
  }, []);

  // keep the box above an open phone keyboard
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    const fit = () => setLift(vv.scale > 1.05 ? 0 : Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop)));
    vv.addEventListener("resize", fit);
    vv.addEventListener("scroll", fit);
    return () => {
      vv.removeEventListener("resize", fit);
      vv.removeEventListener("scroll", fit);
    };
  }, []);

  useEffect(() => {
    if (messages.length) log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [messages, thinking, lift]);

  const send = useCallback(
    async (raw: string) => {
      const question = raw.trim().slice(0, MAX_CHARS);
      if (!question || thinking) return;
      setText("");
      setThinking(true);
      setMessages((m) => [...m, { from: "visitor", text: question }]);
      const answer = await ask(messages, question);
      setMessages((m) => [...m, answer]);
      if (!alive.current) return;
      setThinking(false);
      onAnswer();
    },
    [messages, onAnswer, setMessages, thinking],
  );

  const submit = (e: FormEvent) => {
    e.preventDefault();
    void send(text);
  };

  const service = [...messages].reverse().find((m) => m.service)?.service;
  const keyboard = lift > 80;

  return (
    <div
      ref={panel}
      role="dialog"
      aria-labelledby={`${id}-title`}
      tabIndex={-1}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
      style={keyboard ? { bottom: lift + 8, maxHeight: `calc(100dvh - ${lift + 24}px)` } : undefined}
      className="fixed inset-x-3 bottom-[92px] z-[61] flex max-h-[min(66dvh,520px)] flex-col overflow-hidden rounded-3xl border border-white/12 bg-coal text-cream shadow-2xl shadow-black/60 outline-none sm:left-auto sm:right-4 sm:w-[380px] lg:bottom-5 lg:right-[228px] lg:max-h-[min(78dvh,580px)]"
    >
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
        <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ember/20 text-lg">🔥</span>
        <div className="min-w-0 flex-1">
          <h2 id={`${id}-title`} className="font-display text-lg font-bold leading-tight">Ask {gnomePromo.gnomeName}</h2>
          <p className="text-xs text-stone-light">Automated helper. For anything important, call us.</p>
        </div>
        <button type="button" onClick={onClose} aria-label="Close chat" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 text-lg leading-none hover:border-copper">
          ×
        </button>
      </div>

      <div ref={log} role="log" aria-live="polite" className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4 text-[15px] leading-relaxed">
        <p className="max-w-[88%] rounded-2xl rounded-bl-md bg-char-2 px-4 py-2.5">
          Hey, I&apos;m {gnomePromo.gnomeName}! Your {gnomePromo.percent}% off is saved for your service request. What&apos;s going on with your fireplace?
        </p>
        {messages.map((m, i) =>
          m.from === "visitor" ? (
            <p key={i} className="ml-auto w-fit max-w-[88%] whitespace-pre-wrap break-words rounded-2xl rounded-br-md bg-ember px-4 py-2.5 font-medium text-ink">
              <span className="sr-only">You: </span>
              {m.text}
            </p>
          ) : (
            <p key={i} className="w-fit max-w-[88%] whitespace-pre-wrap break-words rounded-2xl rounded-bl-md bg-char-2 px-4 py-2.5">
              <span className="sr-only">{gnomePromo.gnomeName}: </span>
              {m.text}
            </p>
          ),
        )}
        {thinking && <p className="w-fit rounded-2xl rounded-bl-md bg-char-2 px-4 py-2.5 text-stone-light motion-safe:animate-pulse">Stoking the coals…</p>}
        {messages.length === 0 && (
          <ul className="flex flex-wrap gap-2 pt-1">
            {starters.map((s) => (
              <li key={s}>
                <button type="button" onClick={() => void send(s)} className="rounded-full border border-white/15 px-3.5 py-2 text-left text-sm text-stone-light transition hover:border-copper hover:text-cream">
                  {s}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="border-t border-white/10 p-3">
        <div className={`mb-3 grid grid-cols-2 gap-2 ${keyboard ? "hidden" : ""}`}>
          {phone && (
            <a href={`tel:${phone.tel}`} data-cta="obbie-call" className="btn-primary !gap-2 !px-3 !py-2.5 text-sm">
              <PhoneIcon />
              <span className="whitespace-nowrap">{phone.display}</span>
            </a>
          )}
          <Link href={requestHref(service)} data-cta="obbie-request" className="btn-ghost !px-3 !py-2.5 text-sm">
            Request service
          </Link>
        </div>
        <form onSubmit={submit} className="flex gap-2">
          <label htmlFor={`${id}-q`} className="sr-only">Your question</label>
          {/* 16px text, so iPhones don't zoom in on it */}
          <input
            ref={input}
            id={`${id}-q`}
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={MAX_CHARS}
            autoComplete="off"
            enterKeyHint="send"
            placeholder="Type your question"
            className="min-w-0 flex-1 rounded-full border border-white/15 bg-ink px-4 py-2.5 text-base text-cream placeholder:text-stone focus:border-copper focus:outline-none"
          />
          <button type="submit" disabled={!text.trim() || thinking} aria-label="Send question" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ember text-xl font-bold text-ink transition disabled:opacity-40">
            ↑
          </button>
        </form>
      </div>
    </div>
  );
}
