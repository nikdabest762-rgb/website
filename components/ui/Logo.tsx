import Link from "next/link";

/** Vector mark of Spikey, the Upper Edgee flaming cactus in shades. */
export function CactusMark({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <defs>
        <linearGradient id="cm-fl" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#e2401c" />
          <stop offset=".55" stopColor="#ff7a1f" />
          <stop offset="1" stopColor="#ffcf5a" />
        </linearGradient>
        <linearGradient id="cm-cac" x1="0" x2="1">
          <stop offset="0" stopColor="#2f6e3a" />
          <stop offset=".5" stopColor="#47995a" />
          <stop offset="1" stopColor="#2a6233" />
        </linearGradient>
      </defs>
      <path d="M26 92 A40 40 0 1 1 94 92" fill="none" stroke="#c27a45" strokeWidth="3" strokeLinecap="round" />
      {/* flames */}
      <path d="M60 8 C66 18 72 22 68 32 C66 38 54 38 52 31 C50 24 56 22 55 14 C58 18 58 12 60 8Z" fill="url(#cm-fl)" />
      <path d="M33 28 C37 34 40 36 38 42 C36 46 29 45 28 40 C27 36 31 34 30 30Z" fill="url(#cm-fl)" />
      <path d="M86 30 C90 36 93 38 91 44 C89 48 82 47 81 42 C80 38 84 36 83 32Z" fill="url(#cm-fl)" />
      {/* arms */}
      <path d="M33 44 v16 c0 7 5 11 12 11 h6 v-9 h-4 c-2 0-3-1-3-3 v-15 c0-3-2-5-5.5-5S33 41 33 44Z" fill="url(#cm-cac)" />
      <path d="M87 46 v14 c0 7-5 11-12 11 h-6 v-9 h4 c2 0 3-1 3-3 v-13 c0-3 2-5 5.5-5S87 43 87 46Z" fill="url(#cm-cac)" />
      {/* body */}
      <rect x="49" y="30" width="22" height="58" rx="11" fill="url(#cm-cac)" />
      <path d="M60 34 V86 M54 38 V86 M66 38 V86" stroke="#245a2e" strokeWidth="1.2" opacity=".7" />
      {/* sunglasses */}
      <path d="M46 46 h28 v3 h-1 l-2 6 h-8 l-2-5 h-2 l-2 5 h-8 l-2-6 h-1Z" fill="#0b0a09" />
      <path d="M50 49 h6 l-1.5 4 h-3Z M64 49 h6 l-1.5 4 h-3Z" fill="#ff8a2b" />
      {/* pot */}
      <path d="M44 86 h32 l-3 22 h-26Z" fill="#141210" stroke="#2a2622" />
      <rect x="42" y="84" width="36" height="6" rx="1.5" fill="#1c1a18" />
      <rect x="45.5" y="93" width="29" height="2.4" fill="#ff6a1f" />
    </svg>
  );
}

/** Upper Edgee mark: desert sun, red-rock ridge and the roofline, redrawn from the logo so it never crops. */
export function EdgeeMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 80" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="ue-sun" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd23a" />
          <stop offset=".6" stopColor="#ff9a1f" />
          <stop offset="1" stopColor="#ff6a10" />
        </linearGradient>
      </defs>
      <path d="M14 62 A46 46 0 0 1 106 62 Z" fill="url(#ue-sun)" />
      <path
        d="M6 64 L22 48 L27 50 L33 38 L37 40 L42 24 L46 27 L50 18 L55 22 L60 16 L66 21 L70 19 L75 26 L80 25 L84 33 L90 36 L95 46 L102 50 L114 64 Z"
        fill="#1c1c1c"
        stroke="#fff"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M2 72 L60 40 L118 72" fill="none" stroke="#fff" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M2 72 L60 40 L118 72" fill="none" stroke="#ff6a10" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M22 74 L60 52 L98 74 Z" fill="#0b0a09" />
      <g fill="#ff6a10">
        <rect x="54" y="57" width="5" height="5" />
        <rect x="61" y="57" width="5" height="5" />
        <rect x="54" y="64" width="5" height="5" />
        <rect x="61" y="64" width="5" height="5" />
      </g>
    </svg>
  );
}

export default function Logo({ compact = false, className = "" }: { compact?: boolean; className?: string }) {
  return (
    <Link href="/" className={`group inline-flex items-center gap-3 ${className}`} aria-label="Upper Edgee — home">
      <EdgeeMark className="h-11 w-auto shrink-0 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:scale-105" />
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="text-[19px] font-extrabold italic tracking-[0.02em]">
            <span className="text-cream">UPPER </span>
            <span className="text-ember-grad">EDGEE</span>
          </span>
          <span className="mt-1 text-[8.5px] font-semibold tracking-[0.3em] text-stone-light">PROPERTY SERVICES</span>
        </span>
      )}
    </Link>
  );
}
