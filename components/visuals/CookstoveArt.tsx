import "./CookstoveArt.css";
import type { CookstoveArtStyle } from "@/lib/cookstoves";

type Rect = { x: number; y: number; w: number; h: number };

/** Loaf of bread, drawn around its bottom centre. */
function Loaf({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-26 0 C-32 -20 -18 -27 0 -27 C18 -27 32 -20 26 0 Z" fill="#c9823c" />
      <path d="M-22 -9 C-22 -21 -10 -24 0 -24 C10 -24 22 -21 22 -9 C10 -15 -10 -15 -22 -9 Z" fill="#e6ab62" />
      <path d="M-12 -22 l5 9 M-1 -24 l5 9 M10 -22 l5 9" stroke="#8a4f1e" strokeWidth="2.4" strokeLinecap="round" />
    </g>
  );
}

function Fire({ x, y, w, h, clip }: Rect & { clip: string }) {
  const cx = x + w / 2;
  const by = y + h - 6;
  const flame = (dx: number, fw: number, fh: number, fill: string, delay: number) => (
    <path
      d={`M${cx + dx - fw / 2} ${by} C${cx + dx - fw / 2} ${by - fh * 0.5} ${cx + dx - fw * 0.1} ${by - fh * 0.55} ${cx + dx} ${by - fh} C${cx + dx + fw * 0.2} ${by - fh * 0.6} ${cx + dx + fw / 2} ${by - fh * 0.45} ${cx + dx + fw / 2} ${by} Z`}
      fill={fill}
      className="cookstove-flame"
      style={{ animationDelay: `${delay}s` }}
    />
  );
  return (
    <g clipPath={`url(#${clip})`}>
      <clipPath id={clip}><rect x={x} y={y} width={w} height={h} rx="4" /></clipPath>
      <rect x={x} y={y} width={w} height={h} rx="4" fill="#0a0403" />
      <ellipse cx={cx} cy={by} rx={w * 0.48} ry={h * 0.42} fill="#ff5a14" opacity=".28" />
      {flame(-w * 0.2, w * 0.36, h * 0.52, "#d8401a", -0.4)}
      {flame(w * 0.2, w * 0.36, h * 0.58, "#e2551c", -0.9)}
      {flame(0, w * 0.46, h * 0.8, "#ff7a22", -0.2)}
      {flame(0, w * 0.27, h * 0.5, "#ffc154", -0.7)}
      <rect x={x + w * 0.14} y={by - 7} width={w * 0.72} height="8" rx="4" fill="#3a2114" />
      <path d={`M${x + 4} ${y + 4} h${w * 0.4} l${-w * 0.28} ${h * 0.7} h${-w * 0.12} Z`} fill="#fff" opacity=".06" />
    </g>
  );
}

/**
 * Our own drawing of a wood cookstove: firebox, baking oven, cooktop and flue pipe.
 * Shows the style, not an exact product.
 */
export default function CookstoveArt({ art, id, label, scene = false, className = "" }: { art: CookstoveArtStyle; id: string; label: string; scene?: boolean; className?: string }) {
  const stacked = art.layout === "stacked";
  const body: Rect = stacked ? { x: 135, y: 118, w: 130, h: 182 } : { x: 82, y: 158, w: 236, h: 142 };
  const fire: Rect = stacked ? { x: 153, y: 134, w: 94, h: 68 } : { x: 98, y: 178, w: 80, h: 70 };
  const oven: Rect = stacked ? { x: 153, y: 220, w: 94, h: 56 } : { x: 196, y: 178, w: 106, h: 88 };
  const pipeX = stacked ? 186 : 116;
  const g = (n: string) => `${id}-${n}`;

  return (
    <svg viewBox="0 0 400 340" role="img" aria-label={label} className={className} preserveAspectRatio="xMidYMax slice">
      <defs>
        <linearGradient id={g("wall")} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#33291f" /><stop offset="1" stopColor="#1b1511" /></linearGradient>
        <radialGradient id={g("glow")} cx={(fire.x + fire.w / 2) / 400} cy=".72" r=".6"><stop stopColor="#ff7a22" stopOpacity=".42" /><stop offset="1" stopColor="#ff7a22" stopOpacity="0" /></radialGradient>
        <linearGradient id={g("pipe")}><stop stopColor="#0b0b0b" /><stop offset=".4" stopColor="#45423f" /><stop offset="1" stopColor="#0b0b0b" /></linearGradient>
        <linearGradient id={g("body")} x1="0" y1="0" x2="1" y2="1"><stop stopColor={art.body} /><stop offset="1" stopColor={art.bodyDark} /></linearGradient>
        <radialGradient id={g("oven")} cx=".5" cy=".9" r=".9"><stop stopColor="#ff9a3c" stopOpacity=".75" /><stop offset="1" stopColor="#3a1709" /></radialGradient>
        <linearGradient id={g("floor")} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#4a3020" /><stop offset="1" stopColor="#170e09" /></linearGradient>
      </defs>

      {/* wall, tile and floor */}
      <rect width="400" height="340" fill={`url(#${g("wall")})`} />
      <g stroke="#000" strokeOpacity=".22">
        {Array.from({ length: 12 }, (_, r) => <path key={r} d={`M0 ${r * 25} H400`} />)}
        {Array.from({ length: 12 }, (_, r) => Array.from({ length: 9 }, (_, c) => <path key={`${r}-${c}`} d={`M${c * 50 + (r % 2) * 25} ${r * 25} v25`} />))}
      </g>
      <rect y="300" width="400" height="40" fill={`url(#${g("floor")})`} />
      <rect width="400" height="340" fill={`url(#${g("glow")})`} />

      {scene && (
        <g>
          {/* shelf with crocks, and a stack of firewood */}
          <rect x="232" y="78" width="140" height="7" rx="1.5" fill="#7a5236" />
          <path d="M250 78 v-24 q0 -6 6 -6 h14 q6 0 6 6 v24 Z" fill="#d9cdb8" />
          <path d="M284 78 v-16 q0 -5 5 -5 h14 q5 0 5 5 v16 Z" fill="#a8562e" />
          <Loaf x={342} y={78} s={0.8} />
          {[[342, 292], [360, 292], [378, 292], [351, 277], [369, 277], [360, 262]].map(([x, y]) => (
            <g key={`${x}-${y}`}><circle cx={x} cy={y} r="8.5" fill="#6b4529" /><circle cx={x} cy={y} r="6.5" fill="#c79a66" /><circle cx={x} cy={y} r="3" fill="none" stroke="#8d6238" /></g>
          ))}
        </g>
      )}

      {/* flue pipe */}
      <rect x={pipeX} y="0" width="28" height={body.y} fill={`url(#${g("pipe")})`} />
      <rect x={pipeX - 3} y={body.y - 44} width="34" height="6" rx="1" fill="#34312e" />
      <rect x={pipeX - 5} y={body.y - 10} width="38" height="10" rx="2" fill="#1d1b1a" />

      {/* raised shelf */}
      {art.shelf && (
        <g>
          <path d="M168 104 h146 v7 h-146 Z" fill={art.trim} />
          <path d="M174 111 h134 v41 h-134 Z" fill={art.bodyDark} />
        </g>
      )}

      {/* body */}
      <ellipse cx={body.x + body.w / 2} cy="308" rx={body.w * 0.58} ry="7" fill="#000" opacity=".5" />
      {[body.x + 8, body.x + body.w - 20].map((x) => <rect key={x} x={x} y="298" width="12" height="10" fill="#0a0a0a" />)}
      <rect {...{ x: body.x, y: body.y, width: body.w, height: body.h }} rx="5" fill={`url(#${g("body")})`} />
      {art.stone && <path d={`M${body.x + 14} ${body.y + 4} l-6 60 l9 50 l-8 64 M${body.x + body.w - 8} ${body.y + 8} l-5 70 l6 90`} stroke="#fff" strokeOpacity=".16" fill="none" />}

      {/* cooktop with towel rail */}
      <rect x={body.x - 7} y={body.y - 6} width={body.w + 14} height="11" rx="3" fill="#151413" />
      <rect x={body.x - 7} y={body.y - 6} width={body.w + 14} height="2" rx="1" fill="#fff" opacity=".18" />
      <rect x={body.x - 4} y={body.y + 10} width={body.w + 8} height="3" rx="1.5" fill={art.trim} />

      {/* firebox */}
      <rect x={fire.x - 6} y={fire.y - 6} width={fire.w + 12} height={fire.h + 12} rx="6" fill="#111" stroke={art.trim} strokeOpacity=".65" />
      <Fire {...fire} clip={g("fire")} />
      <rect x={fire.x + fire.w - 1} y={fire.y + fire.h / 2 - 9} width="5" height="18" rx="2.5" fill={art.trim} />
      {!stacked && <rect x={fire.x - 6} y={fire.y + fire.h + 14} width={fire.w + 12} height="22" rx="3" fill="#000" fillOpacity=".28" stroke={art.trim} strokeOpacity=".3" />}
      {!stacked && <rect x={fire.x + fire.w / 2 - 13} y={fire.y + fire.h + 23} width="26" height="4" rx="2" fill={art.trim} />}

      {/* baking oven */}
      <rect x={oven.x - 6} y={oven.y - 6} width={oven.w + 12} height={oven.h + 12} rx="6" fill="#111" stroke={art.trim} strokeOpacity=".65" />
      <rect {...{ x: oven.x, y: oven.y, width: oven.w, height: oven.h }} rx="4" fill={`url(#${g("oven")})`} />
      <path d={`M${oven.x} ${oven.y + oven.h - 13} h${oven.w}`} stroke="#1a0c06" strokeWidth="2.5" />
      <Loaf x={oven.x + oven.w / 2} y={oven.y + oven.h - 14} s={stacked ? 0.95 : 1.25} />
      <rect x={oven.x + 6} y={oven.y + 4} width={oven.w - 12} height="4" rx="2" fill={art.trim} />

      {/* pot and kettle on the cooktop */}
      {!stacked && !art.shelf && (
        <g>
          <path d={`M224 ${body.y - 34} h52 v22 q0 6 -6 6 h-40 q-6 0 -6 -6 Z`} fill="#b9552b" />
          <rect x="220" y={body.y - 38} width="60" height="5" rx="2.5" fill="#d9713f" />
          <circle cx="250" cy={body.y - 41} r="3.5" fill="#d9713f" />
        </g>
      )}
      {scene && (
        <g stroke="#fff" strokeOpacity=".22" strokeWidth="3" fill="none" strokeLinecap="round">
          <path className="cookstove-steam" d="M240 108 q-7 -8 0 -16" />
          <path className="cookstove-steam" style={{ animationDelay: "-1.4s" }} d="M258 108 q7 -8 0 -16" />
        </g>
      )}
    </svg>
  );
}
