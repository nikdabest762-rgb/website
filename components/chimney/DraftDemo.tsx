"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Interactive chimney draft cutaway.
 * Clean chimney: smoke rides the draft up the flue and out the cap.
 * Dirty chimney: creosote and debris choke the flue, the draft stalls and smoke
 * rolls back out of the firebox into the room.
 * The sign list walks through the warning signs and points at each one on the drawing.
 */

type Pt = [number, number];

// smoke paths (viewBox 800 x 500)
const CLEAN: Pt[] = [[492, 446], [500, 400], [500, 330], [500, 220], [500, 120], [500, 78], [515, 50], [545, 22], [585, -10]];
const DIRTY: Pt[] = [[492, 446], [500, 400], [500, 330], [500, 285], [497, 330], [488, 392], [452, 404], [400, 380], [340, 320], [270, 268], [190, 258], [120, 262]];

const signs = [
  { id: "smoke", title: "Smoke drifts into the room", body: "The flue can't pull smoke up, so it rolls out of the firebox and hangs near the ceiling.", at: [300, 290] as Pt },
  { id: "smell", title: "A strong campfire smell", body: "Creosote stinks, especially on hot or humid days or when the AC pulls air down the chimney.", at: [400, 360] as Pt },
  { id: "start", title: "Fires are hard to start", body: "A choked flue means weak draft, so fires smolder instead of catching.", at: [486, 430] as Pt },
  { id: "soot", title: "Black soot or tar-like glaze", body: "Flaky soot or shiny glaze on the damper and firebox walls is creosote you can see.", at: [500, 372] as Pt },
  { id: "nest", title: "Debris or nesting material", body: "Birds and packrats love an uncapped flue. A blocked top is a blocked chimney.", at: [500, 92] as Pt },
  { id: "year", title: "It's been more than a year", body: "NFPA 211 calls for a chimney inspection every year, and a sweep whenever it's needed.", at: [500, 200] as Pt },
];

function sample(path: Pt[], t: number): Pt {
  const n = path.length - 1;
  const f = Math.min(Math.max(t, 0), 0.9999) * n;
  const i = Math.floor(f);
  const k = f - i;
  const a = path[i];
  const b = path[i + 1];
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
}

const N = 46;

export default function DraftDemo({ className = "" }: { className?: string }) {
  const [dirty, setDirty] = useState(true);
  const [sign, setSign] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const smokeRef = useRef<SVGGElement>(null);
  const hazeRef = useRef<SVGRectElement>(null);
  const dirtyRef = useRef(dirty);
  dirtyRef.current = dirty;

  useEffect(() => {
    const g = smokeRef.current;
    if (!g) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ns = "http://www.w3.org/2000/svg";
    g.innerHTML = "";
    const parts = Array.from({ length: N }, (_, i) => {
      const c = document.createElementNS(ns, "circle");
      c.setAttribute("fill", "url(#dd-smoke)");
      g.appendChild(c);
      return { el: c, phase: i / N, wob: Math.random() * 6.28, pos: [492, 446] as Pt };
    });
    let haze = dirtyRef.current ? 0.3 : 0;
    let raf = 0;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (svgRef.current) io.observe(svgRef.current);
    const frame = (ms: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      const time = reduce ? 3 : ms / 1000;
      const d = dirtyRef.current;
      const path = d ? DIRTY : CLEAN;
      const speed = d ? 0.07 : 0.11;
      for (const p of parts) {
        const t = (time * speed + p.phase) % 1;
        const [x, y] = sample(path, t);
        const w = Math.sin(time * 1.7 + p.wob) * (4 + t * 10);
        const tx = x + w;
        p.pos = [p.pos[0] + (tx - p.pos[0]) * 0.12, p.pos[1] + (y - p.pos[1]) * 0.12];
        const r = 5 + t * (d ? 26 : 22);
        const o = t < 0.08 ? t / 0.08 : 1 - Math.max(0, (t - 0.6) / 0.4);
        p.el.setAttribute("cx", p.pos[0].toFixed(1));
        p.el.setAttribute("cy", p.pos[1].toFixed(1));
        p.el.setAttribute("r", r.toFixed(1));
        p.el.setAttribute("opacity", (o * (d ? 0.75 : 0.6)).toFixed(2));
      }
      haze += ((d ? 0.34 : 0) - haze) * 0.01;
      hazeRef.current?.setAttribute("opacity", haze.toFixed(3));
      if (reduce) cancelAnimationFrame(raf);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  const pick = (i: number) => {
    setSign(i);
    setDirty(true);
  };
  const s = sign == null ? null : signs[sign];

  return (
    <div className={`grid items-start gap-6 lg:grid-cols-[1.35fr_1fr] ${className}`}>
      <div className="card relative overflow-hidden">
        <svg ref={svgRef} viewBox="0 0 800 500" className="block h-auto w-full" role="img" aria-label={dirty ? "Cutaway of a house: a dirty chimney full of creosote, with smoke spilling back out of the fireplace into the room" : "Cutaway of a house: a clean chimney drafting smoke up the flue and out of the cap"}>
          <defs>
            <linearGradient id="dd-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0d1424" />
              <stop offset=".6" stopColor="#2a1f36" />
              <stop offset="1" stopColor="#6e3426" />
            </linearGradient>
            <radialGradient id="dd-smoke">
              <stop offset="0" stopColor="#bdb6ad" stopOpacity=".9" />
              <stop offset="1" stopColor="#8d867e" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="dd-glow" cx=".5" cy=".9" r=".7">
              <stop offset="0" stopColor="#ff8a2a" stopOpacity=".55" />
              <stop offset="1" stopColor="#ff8a2a" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="dd-flame" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0" stopColor="#ff4d12" />
              <stop offset=".5" stopColor="#ff9a2a" />
              <stop offset="1" stopColor="#ffe08a" />
            </linearGradient>
            <pattern id="dd-brick" width="24" height="12" patternUnits="userSpaceOnUse">
              <rect width="24" height="12" fill="#5a2e20" />
              <path d="M0 11.5H24M12 0V6M0 6H24M24 6V12M0 6V12" stroke="#2b140d" strokeWidth="1.2" />
            </pattern>
          </defs>

          <rect width="800" height="500" fill="url(#dd-sky)" />
          <g fill="#fff" opacity=".7">
            <circle cx="60" cy="40" r="1.2" /><circle cx="180" cy="70" r="1" /><circle cx="300" cy="30" r="1.4" />
            <circle cx="650" cy="60" r="1.2" /><circle cx="740" cy="120" r="1" /><circle cx="420" cy="50" r="1" />
          </g>
          <path d="M0 470 L60 430 L110 440 L150 410 L200 420 L800 470 V500 H0Z" fill="#2a1712" />

          {/* house */}
          <rect x="80" y="230" width="540" height="240" fill="#3a2c23" />
          <rect x="92" y="242" width="378" height="218" fill="#4d3a2e" />
          <path d="M60 236 L340 108 L640 236" fill="none" stroke="#c27a45" strokeWidth="10" strokeLinejoin="round" />
          <path d="M70 232 L340 112 L630 232 Z" fill="#2a201a" />
          {/* window + couch */}
          <rect x="130" y="290" width="70" height="80" rx="3" fill="#1b2438" stroke="#7a6555" strokeWidth="4" />
          <path d="M165 290 V370 M130 330 H200" stroke="#7a6555" strokeWidth="3" />
          <path d="M240 420 h130 v-34 q0 -14 -14 -14 h-102 q-14 0 -14 14Z" fill="#6b4a36" />
          <rect x="232" y="410" width="146" height="36" rx="8" fill="#7d573f" />
          <rect x="92" y="446" width="378" height="14" fill="#2d2119" />

          {/* chimney */}
          <rect x="462" y="70" width="76" height="400" fill="url(#dd-brick)" />
          <rect x="482" y="86" width="36" height="290" fill="#17100d" />
          {/* creosote + debris */}
          <g opacity={dirty ? 1 : 0} style={{ transition: "opacity .8s" }}>
            <path d="M482 300 q6 -20 0 -40 q8 -18 0 -36 q7 -22 0 -44 q6 -20 0 -40 q8 -20 0 -40 V300Z" fill="#050404" />
            <path d="M518 300 q-7 -22 0 -42 q-9 -18 0 -38 q-6 -20 0 -42 q-8 -22 0 -40 q-6 -18 0 -38 V300Z" fill="#050404" />
            <path d="M486 96 q14 -12 28 0 l-2 10 q-12 -8 -24 0Z" fill="#6b5233" />
            <path d="M484 104 l32 -6 M486 100 l28 8" stroke="#8a6a40" strokeWidth="2" />
            <rect x="478" y="372" width="44" height="6" fill="#0a0806" />
          </g>
          {!dirty && (
            <g stroke="#7fd6a8" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".85">
              <path d="M500 330 V250 M492 262 l8 -12 8 12" className="dd-arrow" />
              <path d="M500 220 V140 M492 152 l8 -12 8 12" className="dd-arrow dd-arrow-2" />
            </g>
          )}
          {dirty && (
            <g stroke="#ff6b5a" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".9">
              <path d="M488 392 Q460 404 432 396 M444 388 l-12 8 12 6" className="dd-arrow" />
            </g>
          )}
          {/* damper */}
          <rect x="482" y="374" width="36" height="5" fill={dirty ? "#1a1310" : "#6b6f73"} />
          {/* cap */}
          <rect x="452" y="58" width="96" height="8" rx="2" fill="#8f959b" />
          <g stroke="#6f757b" strokeWidth="2">
            {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${468 + i * 8} 66 V72`} />)}
          </g>

          {/* firebox */}
          <rect x="440" y="384" width="98" height="76" fill="#1a1210" />
          <rect x="430" y="384" width="12" height="76" fill="url(#dd-brick)" opacity=".9" />
          <ellipse cx="490" cy="440" rx="80" ry="40" fill="url(#dd-glow)" />
          <g className={dirty ? "dd-fire dd-fire-weak" : "dd-fire"} style={{ transformOrigin: "490px 456px" }}>
            <path d="M470 456 q-6 -22 8 -36 q-2 14 8 18 q-4 -24 12 -34 q-2 18 10 26 q6 -12 2 -20 q14 16 6 46Z" fill="url(#dd-flame)" />
          </g>
          <rect x="462" y="452" width="56" height="7" rx="3" fill="#3a2414" />

          {/* room haze */}
          <rect ref={hazeRef} x="92" y="242" width="378" height="204" fill="#9d958c" opacity="0" />

          {/* smoke particles */}
          <g ref={smokeRef} />

          {/* hotspot */}
          {s && (
            <g transform={`translate(${s.at[0]} ${s.at[1]})`}>
              <circle r="22" fill="none" stroke="#ffcf5a" strokeWidth="3" className="dd-ping" />
              <circle r="6" fill="#ffcf5a" />
            </g>
          )}

          <text x="24" y="480" fill="#f4efe7" fontSize="15" fontWeight="600" opacity=".85">
            {dirty ? "Needs a sweep: draft stalls, smoke spills into the room" : "After a sweep: strong draft pulls smoke up and out"}
          </text>
        </svg>
        <div className="m-3 flex w-fit gap-1 rounded-full sm:absolute sm:right-3 sm:top-3 sm:m-0 border border-white/10 bg-ink/80 p-1 backdrop-blur" role="group" aria-label="Chimney condition">
          <button type="button" aria-pressed={dirty} onClick={() => setDirty(true)} className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${dirty ? "bg-cream text-ink" : "text-cream hover:text-flame"}`}>
            Needs a sweep
          </button>
          <button type="button" aria-pressed={!dirty} onClick={() => { setDirty(false); setSign(null); }} className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${!dirty ? "bg-cream text-ink" : "text-cream hover:text-flame"}`}>
            After a sweep
          </button>
        </div>
      </div>

      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper-light">Signs you&apos;re due for a sweep</p>
        <p className="mt-2 text-sm text-stone-light">Tap a sign to see it on the chimney. Then tap <span className="font-semibold text-cream">After a sweep</span> to watch it draft clean.</p>
        <ol className="mt-5 grid gap-2">
          {signs.map((x, i) => (
            <li key={x.id}>
              <button
                type="button"
                onClick={() => pick(i)}
                aria-pressed={sign === i}
                className={`w-full rounded-xl border p-4 text-left transition ${sign === i ? "border-flame/70 bg-ember/10" : "border-white/[0.07] bg-ink/40 hover:border-copper/50"}`}
              >
                <span className="flex items-center gap-3">
                  <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold ${sign === i ? "bg-flame text-ink" : "border border-copper/50 text-flame"}`}>{i + 1}</span>
                  <span className="text-sm font-semibold text-cream">{x.title}</span>
                </span>
                {sign === i && <span className="mt-2 block pl-10 text-sm leading-relaxed text-stone-light">{x.body}</span>}
              </button>
            </li>
          ))}
        </ol>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={() => pick(sign == null ? 0 : (sign + 1) % signs.length)} className="btn-ghost !py-2 text-sm">
            {sign == null ? "Walk me through it" : "Next sign →"}
          </button>
        </div>
      </div>
    </div>
  );
}
