"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { setCozy } from "@/lib/mood";

/**
 * Desert campfire: light the fire pit and the neighborhood shows up one by one,
 * ending with Obbie the fire gnome and Gilly the Kid. Put it out and they wander off.
 */

const GROUND = 352;
const FIRE_X = 450;

/* ---------- characters (drawn facing right, feet at y = 0) ---------- */
const Shadow = ({ w }: { w: number }) => <ellipse cx="0" cy="2" rx={w} ry="5" fill="#000" opacity=".35" />;

const Rabbit = () => (
  <g>
    <Shadow w={26} />
    <ellipse cx="-4" cy="-18" rx="22" ry="16" fill="#9a7b5c" />
    <ellipse cx="-24" cy="-22" rx="6" ry="6" fill="#efe6da" />
    <circle cx="16" cy="-32" r="11" fill="#a88866" />
    <path d="M12 -40 q-6 -34 2 -38 q6 4 4 38Z" fill="#a88866" />
    <path d="M18 -40 q4 -32 12 -34 q4 6 -6 36Z" fill="#a88866" />
    <path d="M13 -44 q-3 -24 1 -30 M21 -44 q4 -22 8 -26" stroke="#e8a58e" strokeWidth="2.5" />
    <circle cx="21" cy="-34" r="2.2" fill="#1a0f0a" />
    <circle cx="27" cy="-30" r="1.6" fill="#5a3a2a" />
    <ellipse cx="8" cy="-3" rx="9" ry="4" fill="#8a6b4c" />
  </g>
);

const Quail = () => (
  <g>
    <Shadow w={16} />
    <ellipse cx="0" cy="-14" rx="17" ry="13" fill="#6e6f78" />
    <path d="M-14 -10 q14 10 28 0 q-6 12 -28 0Z" fill="#c9a77d" />
    <circle cx="12" cy="-26" r="8" fill="#6e6f78" />
    <path d="M8 -27 h10 v5 h-10Z" fill="#1a1a1a" />
    <path d="M12 -33 q4 -14 10 -14 q-2 6 -6 8 q4 -1 6 2 q-6 2 -10 4" fill="#1a1a1a" />
    <circle cx="15" cy="-28" r="1.6" fill="#fff" />
    <path d="M19 -25 l5 1 -5 2Z" fill="#2a2a2a" />
    <path d="M-2 0 v-4 M6 0 v-4" stroke="#7a5a3a" strokeWidth="2" />
  </g>
);

const Roadrunner = () => (
  <g>
    <Shadow w={24} />
    <path d="M-10 -34 L-58 -54 L-54 -46 L-14 -28Z" fill="#4c4a46" />
    <ellipse cx="0" cy="-34" rx="20" ry="10" fill="#6c665c" transform="rotate(-18 0 -34)" />
    <path d="M-12 -36 q10 6 26 -2" stroke="#d9cdb8" strokeWidth="2" fill="none" />
    <circle cx="16" cy="-48" r="8" fill="#6c665c" />
    <path d="M10 -54 l-8 -12 l10 6 l2 -10 l4 12Z" fill="#3a3632" />
    <path d="M22 -48 L42 -45 L22 -44Z" fill="#2a2724" />
    <circle cx="18" cy="-49" r="2" fill="#fff" />
    <circle cx="18" cy="-49" r="1" fill="#000" />
    <path d="M20 -45 q4 2 6 0" stroke="#3a8ad8" strokeWidth="2" fill="none" />
    <path d="M-2 -26 L-6 0 M6 -26 L10 0" stroke="#5a5a52" strokeWidth="3" />
    <path d="M-10 0 h8 M6 0 h10" stroke="#5a5a52" strokeWidth="3" />
  </g>
);

const Tortoise = () => (
  <g>
    <Shadow w={30} />
    <path d="M-28 -4 q2 -30 28 -30 q26 0 28 30Z" fill="#7a6a45" />
    <path d="M-16 -8 q0 -16 16 -18 q16 2 16 18 M-2 -26 v20 M-22 -12 h44" stroke="#4f4329" strokeWidth="2.5" fill="none" />
    <ellipse cx="34" cy="-10" rx="10" ry="7" fill="#8f8160" />
    <circle cx="38" cy="-12" r="1.6" fill="#1a0f0a" />
    <path d="M38 -7 q3 1 5 -1" stroke="#1a0f0a" strokeWidth="1.2" fill="none" />
    <path d="M-20 -4 v6 M18 -4 v6" stroke="#8f8160" strokeWidth="7" strokeLinecap="round" />
  </g>
);

const Javelina = () => (
  <g>
    <Shadow w={32} />
    <path d="M-34 -14 q0 -26 30 -28 q30 -2 38 14 q4 10 -6 16 h-56 q-8 0 -6 -2Z" fill="#4a4038" />
    <path d="M-30 -36 l4 -6 l4 6 l4 -7 l4 7 l4 -7 l4 7 l4 -6 l4 6" stroke="#2e2722" strokeWidth="2.5" fill="none" />
    <path d="M-2 -20 q8 -6 16 0" stroke="#d8cfc4" strokeWidth="3" fill="none" opacity=".7" />
    <path d="M30 -28 l22 6 q4 2 0 6 l-18 4Z" fill="#4a4038" />
    <ellipse cx="53" cy="-19" rx="4" ry="5" fill="#2a2420" />
    <path d="M26 -34 l4 -10 l4 10Z" fill="#3a322c" />
    <circle cx="36" cy="-26" r="1.8" fill="#000" />
    <path d="M-24 -6 v8 M-12 -6 v8 M14 -6 v8 M26 -6 v8" stroke="#2e2722" strokeWidth="5" strokeLinecap="round" />
  </g>
);

const Coyote = () => (
  <g>
    <Shadow w={28} />
    <path d="M-30 -4 q-14 -6 -10 -22 q4 10 12 14Z" fill="#b08a62" />
    <path d="M-24 0 q-4 -40 18 -46 q14 -2 18 10 q6 18 4 36Z" fill="#b8956c" />
    <path d="M-4 -40 q12 2 14 24 q-2 12 -6 16 h-8Z" fill="#e5d6c0" />
    <path d="M4 -44 q-2 -14 6 -22 l6 18 l-4 6Z" fill="#b8956c" />
    <path d="M2 -48 l-4 -18 l12 12Z M14 -50 l4 -18 l6 16Z" fill="#a07a54" />
    <path d="M14 -56 L36 -50 q2 4 -2 6 L14 -46Z" fill="#c9a77d" />
    <circle cx="36" cy="-48" r="2.2" fill="#1a0f0a" />
    <circle cx="18" cy="-54" r="2" fill="#1a0f0a" />
    <path d="M22 -45 q6 3 10 0" stroke="#1a0f0a" strokeWidth="1.4" fill="none" />
    <path d="M-2 0 v-8 M10 0 v-8" stroke="#a07a54" strokeWidth="6" strokeLinecap="round" />
  </g>
);

const Owl = () => (
  <g>
    <ellipse cx="0" cy="-16" rx="13" ry="16" fill="#8a7660" />
    <circle cx="-5" cy="-22" r="5" fill="#f2e6c8" />
    <circle cx="5" cy="-22" r="5" fill="#f2e6c8" />
    <circle cx="-5" cy="-22" r="2.4" fill="#e0a020" />
    <circle cx="5" cy="-22" r="2.4" fill="#e0a020" />
    <circle cx="-5" cy="-22" r="1.1" fill="#000" />
    <circle cx="5" cy="-22" r="1.1" fill="#000" />
    <path d="M-2 -17 l2 4 l2 -4Z" fill="#c98a2a" />
    <path d="M-9 -8 q9 6 18 0" stroke="#6a5844" strokeWidth="1.5" fill="none" />
  </g>
);

const Obbie = () => (
  <g>
    <Shadow w={20} />
    <path d="M-16 0 q0 -30 16 -30 q16 0 16 30Z" fill="#3a3530" />
    <path d="M-12 -2 q0 -20 12 -20 q12 0 12 20" stroke="#ff7a2a" strokeWidth="1.5" fill="none" opacity=".7" />
    <circle cx="0" cy="-36" r="13" fill="#e9b48c" />
    <path d="M-14 -34 q0 22 14 26 q14 -4 14 -26 q-6 8 -14 8 q-8 0 -14 -8Z" fill="#ff8a2a" />
    <path d="M-10 -30 q2 14 10 18 q8 -4 10 -18" fill="#ffc04a" opacity=".85" />
    <circle cx="0" cy="-36" r="4" fill="#d24f28" />
    <circle cx="-5" cy="-41" r="2.2" fill="#ffd23a" />
    <circle cx="5" cy="-41" r="2.2" fill="#ffd23a" />
    <path d="M-5 -31 q5 5 10 0" stroke="#5a1406" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M-16 -44 q4 -4 32 0 L4 -86 q-2 -4 -4 0Z" fill="#c2281a" />
    <path d="M-16 -44 q16 -6 32 0" stroke="#ff8a2a" strokeWidth="3" fill="none" />
    <path d="M2 -86 q-6 -10 0 -18 q2 8 6 10 q-2 -8 4 -12 q2 12 -4 20Z" fill="#ffb03a" className="cf-flame" />
  </g>
);

const Gilly = () => (
  <g strokeLinecap="round" strokeLinejoin="round">
    <Shadow w={30} />
    {/* tail */}
    <path d="M-10 -30 Q-24 -8 -52 -12 Q-62 -14 -66 -24 Q-60 -2 -38 0 Q-8 2 4 -16Z" fill="#f27a24" />
    <path d="M-58 -13 L-66 -24 Q-63 -8 -53 -3Z M-44 -12 L-34 -13 L-33 0 L-44 -1Z M-24 -15 L-16 -22 L-8 -5 L-20 -1Z" fill="#241a18" />
    {/* legs */}
    <path d="M-8 -26 L-12 -4 h16 M8 -26 L14 -4 h15" stroke="#f27a24" strokeWidth="11" fill="none" />
    <path d="M-11 -14 l1 5 M13 -14 l1 5" stroke="#241a18" strokeWidth="11" strokeLinecap="butt" />
    {/* body */}
    <path d="M-19 -36 Q-20 -72 -4 -82 L12 -82 Q24 -62 20 -34 Q14 -20 0 -20 Q-16 -20 -19 -36Z" fill="#f27a24" />
    <path d="M-19 -44 q9 -2 10 -10 q0 -8 -7 -9 Q-20 -54 -19 -44Z M-12 -72 q10 2 9 9 q6 -2 5 -10 q-3 -7 -9 -8Z M-15 -28 q8 -4 12 2 q0 5 -5 5Z" fill="#241a18" />
    <path d="M10 -76 Q20 -56 16 -32 Q10 -24 4 -24 Q10 -50 10 -76Z" fill="#ffae62" />
    <path d="M-20 -39 Q0 -32 21 -38 v8 Q0 -24 -20 -31Z" fill="#6b3418" />
    <circle cx="12" cy="-33" r="5" fill="#ffc25a" />
    {/* arm and marshmallow stick */}
    <path d="M30 -56 L66 -62" stroke="#8a6238" strokeWidth="2.4" />
    <rect x="62" y="-68" width="12" height="10" rx="4" fill="#fff2e0" />
    <path d="M0 -70 L10 -52 L30 -56" stroke="#241a18" strokeWidth="9" fill="none" />
    <path d="M20 -54 L30 -56" stroke="#f27a24" strokeWidth="9" />
    {/* head */}
    <path d="M-9 -98 Q-6 -112 12 -112 Q34 -108 44 -98 Q48 -90 40 -86 L6 -81 Q-10 -84 -9 -98Z" fill="#f27a24" />
    <path d="M36 -105 Q48 -98 44 -89 Q40 -85 30 -84 L4 -81 Q-3 -82 -6 -88 L10 -91 L42 -95Z" fill="#241a18" />
    <path d="M10 -91 L42 -95" stroke="#fff8ea" strokeWidth="2.4" strokeDasharray="2.6 1.4" strokeLinecap="butt" />
    <circle cx="19" cy="-104" r="5" fill="#fffdf4" />
    <circle cx="21" cy="-103.5" r="2.6" fill="#140c0a" />
    <path d="M13 -106 q6 -5 12 0" stroke="#c4540f" strokeWidth="3" fill="none" />
    <path d="M-10 -84 Q4 -76 16 -82 L6 -66Z" fill="#d8301c" />
    {/* hat */}
    <path d="M-24 -116 Q4 -102 38 -114 Q30 -106 6 -105 Q-16 -106 -24 -116Z" fill="#e9d9bd" />
    <path d="M-11 -109 Q-12 -132 -3 -133 Q4 -128 10 -133 Q20 -132 21 -109 Q6 -104 -11 -109Z" fill="#f0e2c8" />
    <path d="M-11.5 -115 Q6 -110 21 -115 L21 -109 Q6 -104 -11 -109Z" fill="#5a2a16" />
  </g>
);

type Guest = { id: string; name: string; line: string; x: number; y: number; flip?: boolean; from: number; scale?: number; draw: () => ReactNode };

const guests: Guest[] = [
  { id: "rabbit", name: "A jackrabbit", line: "hopped over first", x: 330, y: GROUND + 6, from: -120, draw: Rabbit },
  { id: "quail", name: "A Gambel's quail", line: "scurried in", x: 268, y: GROUND - 4, from: -120, draw: Quail },
  { id: "roadrunner", name: "A roadrunner", line: "zoomed in (beep beep)", x: 600, y: GROUND + 4, flip: true, from: 1020, draw: Roadrunner },
  { id: "tortoise", name: "A desert tortoise", line: "finally made it", x: 392, y: GROUND + 30, from: -140, draw: Tortoise },
  { id: "javelina", name: "A javelina", line: "trotted up for the warmth", x: 548, y: GROUND + 28, flip: true, from: 1040, draw: Javelina },
  { id: "coyote", name: "A coyote", line: "sat down to listen", x: 668, y: GROUND - 6, flip: true, from: 1040, draw: Coyote },
  { id: "owl", name: "An elf owl", line: "landed on the saguaro", x: 128, y: 186, from: -160, scale: 1, draw: Owl },
  { id: "obbie", name: "Obbie the fire gnome", line: "brought marshmallows", x: 736, y: GROUND - 10, flip: true, from: 1060, scale: 1.15, draw: Obbie },
  { id: "gilly", name: "Gilly the Kid", line: "moseyed in with his own marshmallow. Everyone's here.", x: 196, y: GROUND - 6, from: -160, scale: 1.1, draw: Gilly },
];

export default function DesertCampfire({ className = "" }: { className?: string }) {
  const [lit, setLit] = useState(false);
  const [count, setCount] = useState(0);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const toggle = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    if (lit) {
      setLit(false);
      setCount(0);
      return;
    }
    setLit(true);
    setCozy(true);
    guests.forEach((_, i) => {
      timers.current.push(window.setTimeout(() => setCount(i + 1), 1100 + i * 1500));
    });
  };

  const last = count > 0 ? guests[count - 1] : null;

  return (
    <div className={`card relative overflow-hidden ${className}`}>
      <svg viewBox="0 0 900 440" className="block h-auto w-full" role="img" aria-label={lit ? `A desert campfire at night. Around the fire: ${guests.slice(0, count).map((g) => g.name).join(", ") || "no one yet"}.` : "A dark desert fire pit at night, waiting to be lit."}>
        <defs>
          <linearGradient id="cf-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#070b16" />
            <stop offset=".55" stopColor="#1d1830" />
            <stop offset="1" stopColor="#4a2a2a" />
          </linearGradient>
          <radialGradient id="cf-glow" cx={FIRE_X} cy={GROUND} r="360" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#ff9a3a" stopOpacity=".55" />
            <stop offset=".45" stopColor="#ff6a1f" stopOpacity=".18" />
            <stop offset="1" stopColor="#ff6a1f" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="cf-flame" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#ff3d10" />
            <stop offset=".5" stopColor="#ff9a2a" />
            <stop offset="1" stopColor="#ffe9a0" />
          </linearGradient>
        </defs>
        <rect width="900" height="440" fill="url(#cf-sky)" />
        <g fill="#fff">
          {[[40, 30], [120, 80], [210, 40], [300, 110], [380, 24], [520, 60], [610, 30], [700, 90], [780, 40], [860, 110], [470, 130], [160, 140], [820, 160]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i % 3 ? 1 : 1.6} opacity={0.5 + (i % 4) * 0.12} />
          ))}
        </g>
        <circle cx="770" cy="70" r="22" fill="#f4ead2" opacity=".9" />
        <circle cx="779" cy="64" r="20" fill="#14132a" />
        <path d="M0 300 L60 270 L90 272 L110 236 L170 232 L184 262 L260 268 L300 250 L340 252 L360 228 L420 226 L432 256 L520 262 L560 240 L620 236 L640 260 L720 266 L760 244 L820 242 L840 270 L900 276 V440 H0Z" fill="#2a1814" />
        <path d="M0 330 Q200 300 450 318 T900 322 V440 H0Z" fill="#3a2219" />
        {/* saguaros */}
        <g fill="#1d3a22">
          <path d="M120 330 V170 q0 -14 12 -14 q12 0 12 14 V330Z" />
          <path d="M120 250 h-18 q-10 0 -10 -10 v-34 q0 -8 8 -8 q8 0 8 8 v26 h12Z" />
          <path d="M144 230 h16 q10 0 10 -10 v-30 q0 -8 -8 -8 q-8 0 -8 8 v22 h-10Z" />
          <path d="M820 320 V220 q0 -10 9 -10 q9 0 9 10 V320Z" />
          <path d="M838 270 h12 q8 0 8 -8 v-20 q0 -6 -6 -6 q-6 0 -6 6 v14 h-8Z" />
        </g>
        {/* glow */}
        <rect width="900" height="440" fill="url(#cf-glow)" opacity={lit ? 1 : 0} style={{ transition: "opacity 1.2s" }} />

        {/* fire pit */}
        <ellipse cx={FIRE_X} cy={GROUND + 14} rx="74" ry="18" fill="#120c0a" />
        {lit && (
          <g>
            <path d={`M${FIRE_X - 40} ${GROUND + 4} q-4 -60 22 -92 q-2 34 14 42 q-6 -44 22 -70 q2 40 18 54 q10 -20 4 -40 q26 34 0 106Z`} fill="url(#cf-flame)" className="cf-flame" />
            <path d={`M${FIRE_X - 22} ${GROUND + 4} q-2 -40 14 -56 q2 24 10 28 q0 -28 16 -40 q6 30 -2 68Z`} fill="#ffd36a" opacity=".85" className="cf-flame cf-flame-2" />
            <path d={`M${FIRE_X + 10} ${GROUND + 4} q-2 -30 12 -46 q4 24 -2 46Z`} fill="#fff1b8" opacity=".7" className="cf-flame cf-flame-3" />
            {[-20, -4, 10, 24, 34].map((dx, i) => (
              <circle key={i} cx={FIRE_X + dx} cy={GROUND - 30} r="1.8" fill="#ffcf5a" className="cf-spark" style={{ animationDelay: `${i * 0.47}s`, ["--dx" as string]: `${(i % 2 ? 1 : -1) * (6 + i * 3)}px` }} />
            ))}
          </g>
        )}
        <path d={`M${FIRE_X - 46} ${GROUND + 10} L${FIRE_X + 40} ${GROUND - 4}`} stroke="#4a2c18" strokeWidth="12" strokeLinecap="round" />
        <path d={`M${FIRE_X - 40} ${GROUND - 4} L${FIRE_X + 46} ${GROUND + 10}`} stroke="#5a3620" strokeWidth="12" strokeLinecap="round" />
        {Array.from({ length: 11 }, (_, i) => {
          const a = Math.PI * (i / 10);
          return <ellipse key={i} cx={FIRE_X + Math.cos(a) * 70} cy={GROUND + 16 + Math.sin(a) * 14} rx="13" ry="8" fill={lit ? "#6e5a4c" : "#3a302a"} style={{ transition: "fill 1s" }} />;
        })}

        {/* guests */}
        {guests.map((g, i) => {
          const here = lit && i < count;
          const x = here ? g.x : g.from;
          const s = (g.scale ?? 1) * (g.flip ? -1 : 1);
          return (
            <g key={g.id} className="cf-critter" style={{ transform: `translate(${x}px, ${g.y}px)`, opacity: here ? 1 : 0 }}>
              <g className={here ? "cf-hop" : ""}>
                <g transform={`scale(${s} ${g.scale ?? 1})`}>
                  <g className="cf-bob">{g.draw()}</g>
                </g>
              </g>
            </g>
          );
        })}
      </svg>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] p-4 sm:px-6">
        <p className="min-h-[1.5em] text-sm text-stone-light" aria-live="polite">
          {!lit ? "The desert's quiet. Light the fire and see who shows up." : last ? <><span className="font-semibold text-cream">{last.name}</span> {last.line}</> : "Crackle, crackle…"}
        </p>
        <button type="button" onClick={toggle} className={lit ? "btn-ghost !py-2.5" : "btn-primary !py-2.5"}>
          {lit ? "Put the fire out" : "Light the fire"}
        </button>
      </div>
    </div>
  );
}
