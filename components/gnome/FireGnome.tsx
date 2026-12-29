"use client";

import dynamic from "next/dynamic";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { gnomePromo } from "@/lib/promo";
import { serviceNav } from "@/lib/site";
import CssFlame from "../visuals/CssFlame";

const GnomeScene = dynamic(() => import("./GnomeScene"), { ssr: false });

const TIME_KEY = "ue-gnome-seconds";
const DISMISS_KEY = "ue-gnome-dismissed";
const BLAZE_KEY = "ue-gnome-blazed";
/** How long his speech bubble stays up. He stays; only the bubble goes. */
const BUBBLE_MS = 6000;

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
 * A 3D fire lawn gnome who pops up in a one-second blaze after a while on the site
 * (time adds up across pages) and stays in the right corner, clear of the
 * left-aligned buttons and the music switch. One tap adds his 10% off to a
 * service request and opens it. Add ?gnome=now to any URL to see him right away.
 * He never appears on the contact page, so he can't get in the way of the quote form,
 * and only his own outline takes taps, so the page around him still works.
 */
export default function FireGnome() {
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);
  const [bubble, setBubble] = useState(true);
  const [burst, setBurst] = useState(false);
  const router = useRouter();
  const path = usePathname();
  const onQuotePage = path === "/contact";
  const hop = useRef(0);
  const hover = useRef(false);
  const leaving = useRef(false);

  useEffect(() => {
    if (onQuotePage) {
      setShown(false);
      setBurst(false);
      setMounted(false);
      leaving.current = false;
      return;
    }
    let popup: ReturnType<typeof setTimeout> | undefined;
    const ls = typeof window !== "undefined" ? window.localStorage : undefined;
    const ss = typeof window !== "undefined" ? window.sessionStorage : undefined;
    const force = new URLSearchParams(window.location.search).get("gnome") === "now";
    if (!force && (read(ls, gnomePromo.storageKey) || read(ss, DISMISS_KEY))) return;

    let calmDown: ReturnType<typeof setTimeout> | undefined;
    const stop = () => {
      clearTimeout(popup);
      clearTimeout(calmDown);
    };
    const show = () => {
      setMounted(true);
      setBubble(true);
      // let the scene load, then pop up in a quick blaze of flame, once per visit
      popup = setTimeout(() => {
        setShown(true);
        const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (calm || (!force && read(ss, BLAZE_KEY))) return;
        write(ss, BLAZE_KEY, "1");
        setBurst(true);
        calmDown = setTimeout(() => setBurst(false), 1100);
      }, 400);
    };
    if (force) {
      show();
      return stop;
    }
    let seconds = Number(read(ss, TIME_KEY) ?? 0) || 0;
    const target = gnomePromo.delayMinutes * 60;
    if (seconds >= target) {
      show();
      return stop;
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
      stop();
    };
  }, [onQuotePage]);

  // The bubble goes after a few seconds; he stays.
  useEffect(() => {
    if (!shown) return;
    const id = setTimeout(() => setBubble(false), BUBBLE_MS);
    return () => clearTimeout(id);
  }, [shown]);

  /** One tap: the discount goes on a service request and the request opens. */
  const tap = useCallback(() => {
    if (leaving.current) return;
    leaving.current = true;
    hop.current = 1;
    setBubble(false);
    write(window.localStorage, gnomePromo.storageKey, gnomePromo.code);
    const service = serviceNav.find((s) => s.href === path)?.href.slice(1) ?? "chimney-sweep";
    // a beat to see him flare up
    setTimeout(() => router.push(`/contact?promo=${gnomePromo.code}&service=${service}#estimate`), 450);
  }, [path, router]);

  const dismiss = () => {
    setShown(false);
    setBubble(false);
    write(window.sessionStorage, DISMISS_KEY, "1");
    setTimeout(() => setMounted(false), 900);
  };

  if (!mounted || onQuotePage) return null;

  return (
    <>
      {burst && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[58] overflow-hidden">
          <div className="gnome-burst-flash absolute inset-0" />
          <div className="gnome-burst-wall absolute inset-x-[-10%] bottom-0 h-[100vh]">
            <CssFlame mode="linear" />
          </div>
          <div className="gnome-burst-wall gnome-burst-wall-2 absolute inset-x-[-5%] bottom-0 h-[75vh]">
            <CssFlame mode="wood" />
          </div>
        </div>
      )}
      <div className="pointer-events-none fixed bottom-[88px] right-1 z-[60] flex flex-row-reverse items-end lg:bottom-3 lg:right-3">
        {/* full size while he's talking, smaller once he settles in */}
        <div className={`relative origin-bottom-right transition-transform duration-500 ${bubble ? "" : "scale-[.72]"} h-[150px] w-[118px] sm:h-[270px] sm:w-[210px]`}>
          <Quiet>
            <GnomeScene shown={shown} hop={hop} hover={hover} />
            {shown && (
              <>
                <button
                  type="button"
                  onClick={tap}
                  onPointerEnter={() => (hover.current = true)}
                  onPointerLeave={() => (hover.current = false)}
                  aria-label={`Add ${gnomePromo.gnomeName}'s ${gnomePromo.percent}% off to a service request`}
                  className="pointer-events-auto absolute bottom-[4%] left-[22%] h-[74%] w-[56%] rounded-[40%]"
                />
                <button
                  type="button"
                  onClick={dismiss}
                  aria-label={`Hide ${gnomePromo.gnomeName}`}
                  className="pointer-events-auto absolute -right-0.5 top-[6%] grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-char text-base text-stone-light hover:text-cream"
                >
                  ×
                </button>
              </>
            )}
          </Quiet>
        </div>
        <AnimatePresence>
          {shown && bubble && (
            <motion.button
              type="button"
              onClick={tap}
              initial={{ opacity: 0, x: 10, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: 1.1, duration: 0.3 }}
              className="pointer-events-auto relative mb-[84px] max-w-[190px] rounded-2xl border border-white/10 bg-ink/90 px-3.5 py-2.5 text-left text-sm font-semibold text-cream shadow-xl backdrop-blur sm:mb-[160px]"
            >
              Hey, I&apos;m {gnomePromo.gnomeName}! Tap me and I&apos;ll add <span className="text-flame">{gnomePromo.percent}% off</span> to your service request 🔥
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
