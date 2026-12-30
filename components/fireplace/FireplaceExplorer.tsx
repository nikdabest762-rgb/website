"use client";

import { Canvas } from "@react-three/fiber";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import FireplaceScene, { anchors } from "./FireplaceScene";
import { fireplaceParts, getPart } from "@/lib/fireplaceParts";
import { buzz, setCozy } from "@/lib/mood";
import { sfx } from "../mascot/sfx";

export default function FireplaceExplorer({ className = "" }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [fireOn, setFireOn] = useState(true);
  const [visible, setVisible] = useState(true);
  const [compact, setCompact] = useState(false);
  const hotspots = useRef<Record<string, HTMLElement | null>>({});
  const toggleFire = useCallback(() => {
    const next = !fireOn;
    setFireOn(next);
    buzz(next ? 18 : 10);
    try {
      sfx.unlock();
      if (next) sfx.ignite();
      else sfx.snuff();
    } catch {}
    if (next) setCozy(true);
  }, [fireOn]);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    const ro = new ResizeObserver(([e]) => setCompact(e.contentRect.width < 820));
    ro.observe(el);
    return () => {
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  const select = useCallback((id: string) => setSelected((cur) => (cur === id ? null : id)), []);
  const part = selected ? getPart(selected) : undefined;
  const idx = part ? fireplaceParts.indexOf(part) : -1;
  const step = (d: number) => setSelected(fireplaceParts[(idx + d + fireplaceParts.length) % fireplaceParts.length].id);

  return (
    <div ref={wrap} className={`relative overflow-hidden rounded-[28px] border border-white/10 bg-coal ${className}`}>
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 1.75]}
        camera={{ position: [0, 2.4, 9], fov: 36, near: 0.05, far: 60 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ touchAction: "pan-y" }}
        role="img"
        aria-label="Interactive 3D cutaway of a gas fireplace. Choose a part to learn what it does."
        onPointerMissed={() => setSelected(null)}
      >
        <FireplaceScene selected={selected} hovered={hovered} onSelect={select} onHover={setHovered} fireOn={fireOn} compact={compact} hotspots={hotspots} />
      </Canvas>

      {/* hotspots: positioned over their parts by the scene every frame */}
      <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
        {fireplaceParts.map((p, i) => {
          if (!anchors[p.id]) return null;
          const active = selected === p.id;
          const dim = !!selected && !active;
          return (
            <button
              key={p.id}
              ref={(el) => {
                hotspots.current[p.id] = el;
              }}
              type="button"
              onClick={() => select(p.id)}
              onMouseEnter={() => setHovered(p.id)}
              onMouseLeave={() => setHovered(null)}
              aria-label={`${p.name}: what it does`}
              style={{ visibility: "hidden" }}
              className={`group absolute left-0 top-0 flex items-center gap-2 whitespace-nowrap transition-opacity duration-300 ${
                dim ? "pointer-events-none opacity-0" : "pointer-events-auto opacity-100"
              }`}
            >
              <span
                className={`relative grid h-7 w-7 place-items-center rounded-full border text-[11px] font-bold shadow-lg backdrop-blur ${
                  active
                    ? "border-flame bg-ember text-ink"
                    : "border-white/50 bg-ink/75 text-cream group-hover:border-flame group-hover:bg-ember group-hover:text-ink"
                }`}
              >
                {!active && <span aria-hidden="true" className="pointer-events-none absolute inset-0 animate-ping rounded-full border border-ember/60" />}
                {i + 1}
              </span>
              <span
                className={`rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-semibold text-cream backdrop-blur transition ${
                  active || hovered === p.id ? "opacity-100" : "opacity-0"
                }`}
              >
                {p.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* top bar */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-40 flex items-start justify-between gap-3 p-4 sm:p-5">
        <div className="pointer-events-auto rounded-2xl border border-white/10 bg-ink/70 px-4 py-2.5 backdrop-blur">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-copper-light">Inside a gas fireplace</p>
          <p className={`mt-0.5 text-sm text-cream ${selected && compact ? "hidden" : ""}`}>{selected ? "Tap another number, or go back to the full view." : "Tap any number to see what that part does."}</p>
        </div>
        <div className="pointer-events-auto flex gap-2">
          {selected && (
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="rounded-full border border-white/15 bg-ink/75 px-3.5 py-2 text-xs font-semibold text-cream backdrop-blur hover:border-copper"
            >
              Full view
            </button>
          )}
          <button
            type="button"
            onClick={toggleFire}
            aria-pressed={fireOn}
            className="rounded-full border border-white/15 bg-ink/75 px-3.5 py-2 text-xs font-semibold text-cream backdrop-blur hover:border-copper"
          >
            {fireOn ? "Turn fire off" : "Turn fire on"}
          </button>
        </div>
      </div>

      {/* part chips */}
      <AnimatePresence>
        {!part && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute inset-x-0 bottom-0 z-40 p-3 sm:p-4"
          >
            <ul className="mx-auto flex w-fit max-w-full gap-1 overflow-x-auto rounded-2xl border border-white/10 bg-ink/70 p-1.5 backdrop-blur [scrollbar-width:none]">
              {fireplaceParts.map((p, i) => (
                <li key={p.id} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => select(p.id)}
                    onMouseEnter={() => setHovered(p.id)}
                    onMouseLeave={() => setHovered(null)}
                    className="flex items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-2 text-xs font-semibold text-stone-light transition hover:bg-white/5 hover:text-cream"
                  >
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-ember/90 text-[10px] font-bold text-ink">{i + 1}</span>
                    {p.name}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* explanation panel */}
      <AnimatePresence mode="wait">
        {part && (
          <motion.aside
            key={part.id}
            initial={compact ? { opacity: 0, y: 30 } : { opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={compact ? { opacity: 0, y: 30 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            aria-live="polite"
            className={`absolute z-40 overflow-y-auto border border-white/10 bg-ink/90 backdrop-blur-md ${
              compact
                ? "inset-x-2 bottom-2 max-h-[52%] rounded-2xl p-5"
                : "bottom-5 right-5 top-24 w-[380px] rounded-3xl p-7"
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ember text-sm font-bold text-ink">{idx + 1}</span>
              <div>
                <h3 className="font-display font-bold text-2xl leading-tight text-cream">{part.name}</h3>
                <p className="text-sm text-copper-light">{part.tagline}</p>
              </div>
            </div>
            <p className="mt-4 text-[15px] leading-relaxed text-stone-light">{part.what}</p>
            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-stone">Signs it needs attention</p>
            <ul className="mt-2 space-y-1.5">
              {part.signs.map((s) => (
                <li key={s} className="flex gap-2.5 text-sm leading-snug text-cream/90">
                  <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 bg-ember" />
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-5 rounded-xl border border-copper/30 bg-copper/10 px-3.5 py-2.5 text-sm leading-snug text-cream/90">
              <span className="font-semibold text-copper-light">Tip: </span>
              {part.tip}
            </p>
            {/* phones: everything on the left, because Obbie stands in the right corner */}
            <div className={`mt-5 flex gap-3 ${compact ? "flex-col items-start" : "flex-wrap items-center justify-between"}`}>
              <Link href={part.link.href} className="text-sm font-semibold text-flame underline-offset-4 hover:underline">
                {part.link.label} →
              </Link>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous part"
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-cream hover:border-copper"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next part"
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-cream hover:border-copper"
                >
                  →
                </button>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
