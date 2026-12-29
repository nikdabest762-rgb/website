import type { CSSProperties } from "react";
import Link from "next/link";
import styles from "./Logo.module.css";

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
