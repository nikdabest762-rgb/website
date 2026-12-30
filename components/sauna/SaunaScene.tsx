import CssFlame from "../visuals/CssFlame";

const boards = Array.from({ length: 15 }, (_, i) => i);
const stones = [[402, 306, 17], [430, 300, 19], [460, 305, 18], [486, 309, 14], [415, 290, 14], [444, 284, 16], [472, 291, 14]];

/** Drawn sauna room for the page heroes. `wood` shows a fire in the stove; otherwise it glows like an electric heater. */
export default function SaunaScene({ wood = false, className = "" }: { wood?: boolean; className?: string }) {
  return (
    <div role="img" aria-label={`Illustration of a cedar sauna with benches, a ${wood ? "wood-burning" : "electric"} sauna stove, a bucket and a sauna hat`} className={`relative aspect-[600/510] overflow-hidden rounded-[28px] border border-white/[0.07] shadow-2xl shadow-black/60 ${className}`}>
      <svg viewBox="0 0 600 510" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="sn-wall" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#6f3f24" /><stop offset="1" stopColor="#a4633a" /></linearGradient>
          <linearGradient id="sn-bench" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#d99b66" /><stop offset="1" stopColor="#a5653a" /></linearGradient>
          <linearGradient id="sn-metal" x1="0" x2="1"><stop offset="0" stopColor="#1b1a19" /><stop offset=".45" stopColor="#474340" /><stop offset="1" stopColor="#151413" /></linearGradient>
          <linearGradient id="sn-sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#2b2f55" /><stop offset=".6" stopColor="#b1573f" /><stop offset="1" stopColor="#f0a04b" /></linearGradient>
          <radialGradient id="sn-glow"><stop offset="0" stopColor="#ffb347" stopOpacity=".6" /><stop offset="1" stopColor="#ff6a1f" stopOpacity="0" /></radialGradient>
          <radialGradient id="sn-vig" cx=".55" cy=".5" r=".75"><stop offset=".45" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0b0a09" stopOpacity=".75" /></radialGradient>
          <filter id="sn-blur"><feGaussianBlur stdDeviation="12" /></filter>
        </defs>
        <rect width="600" height="430" fill="url(#sn-wall)" />
        {boards.map((i) => (
          <g key={i}>
            <rect y={i * 29} width="600" height="29" fill={i % 3 === 0 ? "#000" : "#ffd2a0"} opacity={i % 3 === 0 ? 0.09 : 0.035} />
            <path d={`M0 ${i * 29}H600`} stroke="#371c0e" strokeWidth="2" opacity=".6" />
          </g>
        ))}
        {/* window with a desert sunset */}
        <rect x="374" y="52" width="166" height="124" rx="6" fill="#4b2815" />
        <rect x="384" y="62" width="146" height="104" fill="url(#sn-sky)" />
        <circle cx="482" cy="124" r="15" fill="#ffe0a0" />
        <path d="M384 150l24-20h26l12 14 26-24 18 0 14 22 26-10v34H384z" fill="#4b2230" />
        <path d="M412 166v-32M412 150h-8v-9M412 154h8v-11" stroke="#1d1a1c" strokeWidth="5" strokeLinecap="round" fill="none" />
        {/* floor */}
        <path d="M0 430H600V510H0z" fill="#3b2418" />
        {[90, 210, 330, 450, 560].map((x) => <path key={x} d={`M${x} 430L${x + (x - 300) * 0.35} 510`} stroke="#1f120b" strokeWidth="3" />)}
        {/* light under the benches */}
        <ellipse cx="160" cy="300" rx="170" ry="22" fill="#ffb865" opacity=".5" filter="url(#sn-blur)" />
        <ellipse cx="170" cy="392" rx="190" ry="20" fill="#ffb865" opacity=".4" filter="url(#sn-blur)" />
        {/* backrest and benches */}
        {[150, 172, 194].map((y) => <rect key={y} x="0" y={y} width="290" height="13" rx="4" fill="url(#sn-bench)" />)}
        <rect x="0" y="258" width="306" height="13" rx="3" fill="#e0a673" /><rect x="0" y="271" width="306" height="16" fill="#8c522d" />
        <path d="M284 287V350M20 287V350" stroke="#7a4425" strokeWidth="13" />
        <rect x="0" y="346" width="352" height="13" rx="3" fill="#e0a673" /><rect x="0" y="359" width="352" height="16" fill="#8c522d" />
        <path d="M328 375V440M24 375V440" stroke="#7a4425" strokeWidth="14" />
        {/* towel */}
        <path d="M206 257h54v66q-27 8-54 0z" fill="#f1e8da" /><path d="M206 304q27 7 54 0M206 311q27 7 54 0" stroke="#c27a45" strokeWidth="3" fill="none" />
        {/* wool hat */}
        <path d="M66 254q-2-62 38-72 40 10 38 72z" fill="#d9cdbb" /><path d="M58 246q46 14 92 0l4 13q-50 14-100 0z" fill="#b9a88f" /><path d="M104 182q-3-10 5-13" stroke="#b9a88f" strokeWidth="5" fill="none" strokeLinecap="round" /><path d="M96 226q8-18 16 0-8 12-16 0z" fill="#de4c17" />
        {/* bucket and ladle */}
        <path d="M92 296h64l-7 50H99z" fill="#c58a56" /><path d="M94 310h60M97 332h54" stroke="#3d3a37" strokeWidth="4" /><path d="M96 296q28-42 56 0" stroke="#3d3a37" strokeWidth="4" fill="none" /><path d="M140 300L178 266" stroke="#e7bd8c" strokeWidth="6" strokeLinecap="round" />
        {/* gauge */}
        <circle cx="330" cy="112" r="21" fill="#e2b183" stroke="#5a3019" strokeWidth="4" /><circle cx="330" cy="112" r="14" fill="#f8efe2" /><path d="M330 112l7-8" stroke="#de4c17" strokeWidth="3" strokeLinecap="round" />
        {/* stove */}
        <ellipse cx="446" cy="350" rx="150" ry="140" fill="url(#sn-glow)" className="animate-glow" />
        {wood && <rect x="466" y="0" width="26" height="300" fill="url(#sn-metal)" />}
        <rect x="376" y="440" width="142" height="12" rx="3" fill="#6d6a66" />
        <rect x="388" y="306" width="118" height="134" rx="8" fill="url(#sn-metal)" />
        {stones.map(([x, y, r]) => <ellipse key={`${x}${y}`} cx={x} cy={y} rx={r} ry={r * 0.76} fill={x % 4 ? "#5d5853" : "#7a736c"} stroke="#2a2725" strokeWidth="1.5" />)}
        {wood ? <rect x="404" y="340" width="86" height="78" rx="6" fill="#120b07" stroke="#6d6a66" strokeWidth="3" /> : [336, 354, 372, 390, 408].map((y) => <path key={y} d={`M404 ${y}h86`} stroke="#ff8a2b" strokeWidth="5" strokeLinecap="round" opacity=".85" className="animate-glow" />)}
        {/* steam */}
        <g filter="url(#sn-blur)" fill="#fff" className="animate-glow"><ellipse cx="436" cy="236" rx="42" ry="24" opacity=".22" /><ellipse cx="404" cy="186" rx="60" ry="24" opacity=".15" /></g>
        <rect width="600" height="510" fill="url(#sn-vig)" />
      </svg>
      {wood && <div className="absolute left-[67.6%] top-[67%] h-[14.6%] w-[13.8%] overflow-hidden rounded"><CssFlame /></div>}
    </div>
  );
}
