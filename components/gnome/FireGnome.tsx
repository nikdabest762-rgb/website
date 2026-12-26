"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { gnomePromo } from "@/lib/promo";

const GnomeScene = dynamic(() => import("./GnomeScene"), { ssr: false });

const TIME_KEY = "ue-gnome-seconds";
const DISMISS_KEY = "ue-gnome-dismissed";
/** How long he stays before ducking away on his own. */
const VISIT_MS = 6000;

/** If 3D fails, the gnome simply doesn't appear. */
class Quiet extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function read(store: Storage | undefined, key: string) {
  try {
    return store?.getItem(key) ?? null;
  } catch {
    return null;
  }
}
function write(store: Storage | undefined, key: string, v: string) {
  try {
    store?.setItem(key, v);
  } catch {}
}

/**
 * A 3D fire lawn gnome who pops up after a few minutes on the site (time adds up
 * across pages) and gives a 10% off code when tapped. Add ?gnome=now to any URL
 * to see him right away. He stays a few seconds, once per visit, and never
 * appears on the contact page, so he can't get in the way of the quote form.
 */
export default function FireGnome() {
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);
  const [open, setOpen] = useState(false);
  const [bubble, setBubble] = useState(true);
  const [copied, setCopied] = useState(false);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const onQuotePage = usePathname() === "/contact";
  const hop = useRef(0);

  useEffect(() => {
    if (onQuotePage) {
      setShown(false);
      setOpen(false);
      setMounted(false);
      return;
    }
    let popup: ReturnType<typeof setTimeout> | undefined;
    const ls = typeof window !== "undefined" ? window.localStorage : undefined;
    const ss = typeof window !== "undefined" ? window.sessionStorage : undefined;
    const force = new URLSearchParams(window.location.search).get("gnome") === "now";
    if (!force && (read(ls, gnomePromo.storageKey) || read(ss, DISMISS_KEY))) return;

    const show = () => {
      setMounted(true);
      // let the scene load, then pop up
      popup = setTimeout(() => setShown(true), 400);
    };
    if (force) {
      show();
      return () => clearTimeout(popup);
    }
    let seconds = Number(read(ss, TIME_KEY) ?? 0) || 0;
    const target = gnomePromo.delayMinutes * 60;
    if (seconds >= target) {
      show();
      return () => clearTimeout(popup);
    }
    const id = setInterval(() => {
      if (document.visibilityState !== "visible") return;
      seconds += 1;
      write(ss, TIME_KEY, String(seconds));
      if (seconds >= target) {
        clearInterval(id);
        show();
      }
    }, 1000);
    return () => {
      clearInterval(id);
      clearTimeout(popup);
    };
  }, [onQuotePage]);

  // Duck away after a few seconds unless he's been tapped.
  useEffect(() => {
    if (!shown || open) return;
    leaveTimer.current = setTimeout(() => {
      setShown(false);
      write(window.sessionStorage, DISMISS_KEY, "1");
      setTimeout(() => setMounted(false), 900);
    }, VISIT_MS);
    return () => clearTimeout(leaveTimer.current);
  }, [shown, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const tap = useCallback(() => {
    clearTimeout(leaveTimer.current);
    hop.current = 1;
    setBubble(false);
    setTimeout(() => setOpen(true), 350);
  }, []);

  const dismiss = () => {
    setShown(false);
    setOpen(false);
    write(window.sessionStorage, DISMISS_KEY, "1");
    setTimeout(() => setMounted(false), 900);
  };

  const claim = () => {
    write(window.localStorage, gnomePromo.storageKey, gnomePromo.code);
    window.dispatchEvent(new Event("cf-promo-claimed"));
  };

  if (!mounted || onQuotePage) return null;

  return (
    <>
      <div className="pointer-events-none fixed bottom-[88px] left-1 z-[60] flex items-end lg:bottom-3 lg:left-3">
        <div className="pointer-events-auto relative h-[150px] w-[118px] sm:h-[270px] sm:w-[210px]">
          <Quiet>
            <GnomeScene shown={shown} hop={hop} onTap={tap} />
          </Quiet>
          <button
            type="button"
            onClick={tap}
            className="sr-only focus:not-sr-only focus:absolute focus:bottom-2 focus:left-2 focus:rounded focus:bg-ink focus:px-2 focus:py-1 focus:text-xs"
          >
            Tap Obbie the fire gnome for 10% off
          </button>
        </div>
        <AnimatePresence>
          {shown && bubble && !open && (
            <motion.div
              initial={{ opacity: 0, x: -10, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: 1.1, duration: 0.3 }}
              className="pointer-events-auto relative mb-[84px] -ml-4 max-w-[170px] rounded-2xl border border-white/10 bg-ink/90 px-3.5 py-2.5 text-sm font-semibold text-cream shadow-xl backdrop-blur sm:mb-[160px]"
            >
              <button type="button" onClick={tap} className="text-left">
                Hey, I&apos;m {gnomePromo.gnomeName}! Tap me for <span className="text-flame">{gnomePromo.percent}% off</span> 🔥
              </button>
              <button
                type="button"
                onClick={dismiss}
                aria-label={`Hide ${gnomePromo.gnomeName}`}
                className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full border border-white/15 bg-char text-xs text-stone-light hover:text-cream"
              >
                ×
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="gnome-offer-title"
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md overflow-hidden rounded-3xl border border-ember/30 bg-char p-7 text-center text-cream shadow-2xl"
            >
              <div aria-hidden="true" className="absolute inset-x-0 -top-32 h-72 bg-[radial-gradient(45%_45%_at_50%_50%,rgba(255,106,31,.32),transparent_100%)]" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-white/15 text-lg hover:border-copper"
              >
                ×
              </button>
              <p className="relative text-xs font-bold uppercase tracking-[0.22em] text-copper-light">You found {gnomePromo.gnomeName} the fire gnome</p>
              <h2 id="gnome-offer-title" className="relative mt-3 font-display text-4xl font-extrabold leading-tight">
                <span className="text-ember-grad">{gnomePromo.percent}% off</span>
                <br />
                your next service
              </h2>
              <div className="relative mx-auto mt-6 flex w-fit items-center gap-3 rounded-2xl border-2 border-dashed border-ember/60 bg-ink px-5 py-3">
                <span className="font-display text-3xl font-extrabold tracking-[0.12em] text-flame">{gnomePromo.code}</span>
                <button
                  type="button"
                  onClick={() => {
                    claim();
                    navigator.clipboard?.writeText(gnomePromo.code).then(() => setCopied(true), () => {});
                    setTimeout(() => setCopied(false), 1800);
                  }}
                  className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold hover:border-copper"
                >
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              <p className="relative mt-4 text-sm leading-relaxed text-stone-light">{gnomePromo.terms}</p>
              <Link
                href={`/contact?promo=${gnomePromo.code}&service=chimney-sweep#estimate`}
                onClick={() => {
                  claim();
                  setOpen(false);
                  setShown(false);
                }}
                className="btn-primary relative mt-6 w-full justify-center"
              >
                Book a service with my 10% off →
              </Link>
              <button type="button" onClick={dismiss} className="relative mt-3 text-sm font-semibold text-stone hover:text-cream">
                Maybe later
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
