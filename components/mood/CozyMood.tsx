"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { setCozy, useCozy } from "@/lib/mood";

/** Twinkling stars, a moon and the odd shooting star, drawn on one canvas. */
function NightSky({ active }: { active: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv || !active) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    type Star = { x: number; y: number; r: number; p: number; s: number; warm: boolean };
    let stars: Star[] = [];
    const resize = () => {
      w = cv.clientWidth;
      h = cv.clientHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round((w * h) / 4200);
      stars = Array.from({ length: n }, () => {
        const y = Math.pow(Math.random(), 1.6) * h;
        return { x: Math.random() * w, y, r: Math.random() < 0.08 ? 1.6 : 0.5 + Math.random() * 0.9, p: Math.random() * 6.28, s: 0.6 + Math.random() * 2.2, warm: Math.random() < 0.15 };
      });
    };
    resize();
    window.addEventListener("resize", resize);

    let shoot: { x: number; y: number; vx: number; vy: number; life: number } | null = null;
    let next = 3;
    let raf = 0;
    let last = performance.now();
    const draw = (now: number) => {
      const t = now / 1000;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        const fade = 1 - s.y / h;
        const a = (reduce ? 0.8 : 0.55 + 0.45 * Math.sin(t * s.s + s.p)) * fade;
        ctx.globalAlpha = Math.max(0, a);
        ctx.fillStyle = s.warm ? "#ffd9a8" : "#e8efff";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, 6.283);
        ctx.fill();
      }
      if (!reduce) {
        next -= dt;
        if (!shoot && next <= 0) {
          shoot = { x: w * (0.15 + Math.random() * 0.6), y: h * (0.05 + Math.random() * 0.2), vx: 520 + Math.random() * 260, vy: 170 + Math.random() * 90, life: 0 };
          next = 5 + Math.random() * 7;
        }
        if (shoot) {
          shoot.life += dt;
          shoot.x += shoot.vx * dt;
          shoot.y += shoot.vy * dt;
          const a = Math.max(0, 1 - shoot.life / 0.9);
          const g = ctx.createLinearGradient(shoot.x, shoot.y, shoot.x - shoot.vx * 0.18, shoot.y - shoot.vy * 0.18);
          g.addColorStop(0, `rgba(255,255,255,${a})`);
          g.addColorStop(1, "rgba(255,255,255,0)");
          ctx.globalAlpha = 1;
          ctx.strokeStyle = g;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(shoot.x, shoot.y);
          ctx.lineTo(shoot.x - shoot.vx * 0.18, shoot.y - shoot.vy * 0.18);
          ctx.stroke();
          if (shoot.life > 0.9) shoot = null;
        }
      }
      ctx.globalAlpha = 1;
      if (!reduce && document.visibilityState === "visible") raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (document.visibilityState === "visible") {
        last = performance.now();
        raf = requestAnimationFrame(draw);
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [active]);
  return <canvas ref={ref} className="absolute inset-0 h-full w-full" />;
}

/**
 * The site's mood layer. When someone lights a fireplace the room lights dim
 * (a soft vignette with a warm firelight glow from below) and a night sky with
 * a moon fades in across the top of the page.
 */
export default function CozyMood() {
  const cozy = useCozy();
  const [toast, setToast] = useState(false);
  const [skyOn, setSkyOn] = useState(false);
  const first = useRef(true);

  useEffect(() => {
    const el = document.documentElement;
    if (cozy) el.dataset.mood = "cozy";
    else delete el.dataset.mood;
    if (cozy) setSkyOn(true);
    let off: ReturnType<typeof setTimeout> | undefined;
    if (!cozy) off = setTimeout(() => setSkyOn(false), 2000);
    if (first.current) {
      first.current = false;
      return () => clearTimeout(off);
    }
    setToast(cozy);
    const hide = cozy ? setTimeout(() => setToast(false), 5000) : undefined;
    return () => {
      clearTimeout(off);
      clearTimeout(hide);
    };
  }, [cozy]);

  return (
    <>
      {/* night sky over the top of the page */}
      <div aria-hidden="true" className="cozy-sky absolute inset-x-0 top-0 z-[1] h-[115vh] overflow-hidden mix-blend-screen [mask-image:linear-gradient(180deg,#000_0%,#000_45%,transparent_100%)]">
        <div className="absolute inset-0 bg-[radial-gradient(120%_70%_at_25%_0%,rgba(52,72,150,.55),rgba(26,32,80,.35)_45%,transparent_75%)]" />
        {skyOn && <NightSky active={skyOn} />}
        {/* moon */}
        <div className="absolute left-[6%] top-[92px] h-10 w-10 rounded-full bg-[radial-gradient(circle_at_35%_35%,#fffaf0,#efe6d2_55%,#cfc4ad)] shadow-[0_0_40px_10px_rgba(255,244,220,.25),0_0_120px_40px_rgba(140,160,255,.12)] sm:h-16 sm:w-16">
          <span className="absolute left-[22%] top-[30%] h-[18%] w-[18%] rounded-full bg-black/[0.07]" />
          <span className="absolute left-[55%] top-[55%] h-[12%] w-[12%] rounded-full bg-black/[0.06]" />
          <span className="absolute left-[48%] top-[20%] h-[9%] w-[9%] rounded-full bg-black/[0.05]" />
        </div>
      </div>

      {/* dimmed room lights, warm firelight from below */}
      <div
        aria-hidden="true"
        className="cozy-dim fixed inset-0 z-[45] bg-[radial-gradient(130%_100%_at_50%_40%,transparent_35%,rgba(5,3,2,.62)_100%),radial-gradient(90%_45%_at_50%_108%,rgba(255,110,30,.16),transparent_70%)]"
      />

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-[96px] left-1/2 z-[70] flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full border border-white/10 bg-ink/90 py-2 pl-4 pr-2 text-sm font-semibold text-cream shadow-2xl backdrop-blur lg:bottom-8"
          >
            <span aria-hidden="true">🌙</span> Lights dimmed. Enjoy the fire.
            <button type="button" onClick={() => setCozy(false)} className="rounded-full border border-white/15 px-3 py-1 text-xs hover:border-copper">
              Lights up
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/** Header switch for the cozy mood. */
export function CozyToggle() {
  const cozy = useCozy();
  return (
    <button
      type="button"
      onClick={() => setCozy(!cozy)}
      aria-pressed={cozy}
      aria-label={cozy ? "Turn the lights back up" : "Dim the lights (cozy mode)"}
      title={cozy ? "Lights up" : "Cozy mode"}
      className={`grid h-11 w-11 place-items-center rounded-full border transition ${cozy ? "border-flame/50 bg-ember/15 text-flame" : "border-white/15 text-cream/85 hover:border-copper hover:text-cream"}`}
    >
      {cozy ? (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
          <path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1Z" />
        </svg>
      )}
    </button>
  );
}
