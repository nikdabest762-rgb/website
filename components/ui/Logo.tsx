import type { CSSProperties } from "react";
import Link from "next/link";
import styles from "./Logo.module.css";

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

/** left %, sideways drift px, seconds, delay, in front of the logo? */
const embers: [number, number, number, number, boolean][] = [
  [8, 10, 8, 0, false],
  [22, -8, 9.5, 3.1, true],
  [37, 12, 7.5, 5.2, false],
  [51, -10, 10, 1.6, false],
  [64, 8, 8.5, 6.4, true],
  [76, -6, 7, 2.3, false],
  [84, 10, 6.5, 4.4, false],
  [92, -12, 9, 0.9, true],
];

/**
 * Upper Edgee logo, linked to the home page, with a few embers drifting through it.
 * The artwork is in public/brand/ and has a transparent background made for dark sections,
 * so don't recolor, crop or stretch it.
 */
export default function Logo({ variant, className = "" }: { variant: "header" | "footer"; className?: string }) {
  const header = variant === "header";
  return (
    <Link href="/" className={`relative isolate inline-block shrink-0 ${className}`} aria-label="Upper Edgee, home">
      {embers.map(([left, dx, dur, delay, front]) => (
        <span
          key={left}
          aria-hidden="true"
          className={`${styles.ember} ${front ? styles.front : ""}`}
          style={{ left: `${left}%`, animationDuration: `${dur}s`, animationDelay: `${delay}s`, "--dx": `${dx}px`, "--rise": header ? "72px" : "110px" } as CSSProperties}
        />
      ))}
      {/* SVGs gain nothing from next/image, so these are plain images. */}
      {header ? (
        <img src="/brand/upper-edgee-fireplaces-stoves-logo.svg" alt="" width={892} height={358} className="relative h-[60px] w-auto max-w-none lg:h-[76px]" />
      ) : (
        <img src="/brand/upper-edgee-property-services-logo.svg" alt="" width={892} height={350} loading="lazy" className="relative h-auto w-[280px] max-w-none" />
      )}
    </Link>
  );
}
