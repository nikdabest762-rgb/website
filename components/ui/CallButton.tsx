"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { site, placeholders } from "@/lib/site";

function PhoneIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" strokeLinejoin="round" />
    </svg>
  );
}

function TextIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M4 5h16v11H9l-5 4z" strokeLinejoin="round" />
      <path d="M8 10h8M8 13h5" strokeLinecap="round" />
    </svg>
  );
}

/** A sheet that lets the visitor choose to call or text the business. */
function CallChooser({ open, onClose }: { open: boolean; onClose: () => void }) {
  const first = useRef<HTMLAnchorElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    first.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!site.phone) return null;
  const phone = site.phone;
  const option = "flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-left transition hover:border-copper hover:bg-white/[0.06]";

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-black/60 p-3 backdrop-blur-sm sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="call-chooser-title"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-3xl border border-white/10 bg-char p-6 text-cream shadow-2xl"
            style={{ marginBottom: "env(safe-area-inset-bottom)" }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper-light">Talk to us</p>
                <h2 id="call-chooser-title" className="mt-1 font-display text-3xl font-bold">{phone.display}</h2>
                <p className="mt-1 text-sm text-stone-light">{site.hours}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 text-lg leading-none hover:border-copper"
              >
                ×
              </button>
            </div>
            <div className="mt-5 grid gap-2.5">
              <a ref={first} href={`tel:${phone.tel}`} className={option} data-cta="call" onClick={onClose}>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-ember text-ink">
                  <PhoneIcon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-bold">Call now</span>
                  <span className="block text-sm text-stone-light">{phone.display}</span>
                </span>
              </a>
              <a href={`sms:${phone.tel}`} className={option} data-cta="text" onClick={onClose}>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-copper text-ink">
                  <TextIcon />
                </span>
                <span>
                  <span className="block font-bold">Send a text</span>
                  <span className="block text-sm text-stone-light">Photos of your space welcome</span>
                </span>
              </a>
            </div>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(phone.display).then(() => setCopied(true), () => {});
                setTimeout(() => setCopied(false), 1800);
              }}
              className="mt-4 w-full text-center text-sm font-semibold text-stone-light hover:text-cream"
            >
              {copied ? "Number copied" : "Copy number"}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

/** Anything that should open the call-or-text chooser. */
export function CallTrigger({ className, children, label }: { className?: string; children: ReactNode; label?: string }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!site.phone) return <span className={className}>{children}</span>;
  return (
    <>
      <a
        href={`tel:${site.phone.tel}`}
        className={className}
        aria-haspopup="dialog"
        aria-label={label}
        data-cta="call-or-text"
        onClick={(e) => {
          // with JavaScript: offer call or text; without it, the tel: link still works
          e.preventDefault();
          e.stopPropagation();
          setOpen(true);
        }}
      >
        {children}
      </a>
      {mounted && <CallChooser open={open} onClose={() => setOpen(false)} />}
    </>
  );
}

/**
 * Click-to-call button: opens a choice to call or text. Until a real phone
 * number is configured in lib/site.ts it links to the contact form instead.
 */
export default function CallButton({ className = "btn-ghost", short = false }: { className?: string; short?: boolean }) {
  if (site.phone) {
    return (
      <CallTrigger className={className} label={`Call or text ${site.phone.display}`}>
        <PhoneIcon />
        {short ? "Call / Text" : `Call ${site.phone.display}`}
      </CallTrigger>
    );
  }
  return (
    <Link href="/contact#estimate" className={className} data-cta="call-placeholder" title={placeholders.phone}>
      <PhoneIcon />
      {short ? "Call" : <span>Call <span className="placeholder-chip !text-[11px]">phone # TBD</span></span>}
    </Link>
  );
}

export { PhoneIcon };
