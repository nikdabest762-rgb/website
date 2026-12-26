"use client";

import { useEffect, useRef, useState } from "react";
import LeadForm from "./LeadForm";

/** Sent whenever a quote button is tapped, so open menus can close. */
export const QUOTE_OPEN_EVENT = "ue-quote-open";

/**
 * The site's one quote box. Every link to /contact#estimate opens it, with the
 * kind of quote taken from ?service=. Without JavaScript the link still goes to
 * the contact page, which has the same form.
 */
export default function QuoteBox() {
  const ref = useRef<HTMLDialogElement>(null);
  const sent = useRef(false);
  const [mounted, setMounted] = useState(false);
  const [service, setService] = useState<string>();
  const [formKey, setFormKey] = useState(0);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.origin !== window.location.origin || a.pathname !== "/contact" || a.hash !== "#estimate") return;
      e.preventDefault(); // next/link sees this and doesn't navigate
      const svc = new URLSearchParams(a.search).get("service") ?? undefined;
      window.dispatchEvent(new CustomEvent(QUOTE_OPEN_EVENT, { detail: svc }));
      // The contact page already shows the form, so go to it instead of opening a second one.
      if (window.location.pathname === "/contact") {
        document.getElementById("estimate")?.scrollIntoView();
        return;
      }
      if (sent.current) {
        sent.current = false;
        setFormKey((k) => k + 1);
      }
      setService(svc);
      setMounted(true);
      if (!ref.current?.open) ref.current?.showModal();
      document.documentElement.style.overflow = "hidden";
    };
    window.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("click", onClick, true);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="quote-box-title"
      onClose={() => (document.documentElement.style.overflow = "")}
      className="m-auto max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-xl overflow-y-auto overscroll-contain rounded-2xl border border-white/10 bg-coal p-6 text-cream shadow-2xl backdrop:bg-black/75 sm:p-9"
    >
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h2 id="quote-box-title" className="font-display text-2xl font-bold sm:text-3xl">Get an estimate now</h2>
          <p className="mt-2 text-sm text-stone-light">Tell us what you need and we&apos;ll get back to you with an honest price.</p>
        </div>
        <button type="button" aria-label="Close" onClick={() => ref.current?.close()} className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 text-xl hover:border-copper">
          ×
        </button>
      </div>
      {mounted && <LeadForm key={formKey} service={service} onSent={() => (sent.current = true)} submitLabel="Send my request" />}
    </dialog>
  );
}
