"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Review } from "@/lib/reviews";
import { site } from "@/lib/site";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const slide = "flex w-full shrink-0 snap-start flex-col justify-center pr-1";

/** One short box that slides left to right: the Google rating and review buttons first, then each review. Moves on by itself until the visitor touches, hovers or tabs into it. */
export default function ReviewSlideshow({ reviews, className = "" }: { reviews: Review[]; className?: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [paused, setPaused] = useState(false);
  const [index, setIndex] = useState(0);
  const count = reviews.length + 1;

  const goTo = useCallback((i: number) => {
    const el = track.current;
    if (!el) return;
    const n = el.children.length;
    el.scrollTo({ left: ((i + n) % n) * el.clientWidth, behavior: reduced() ? "auto" : "smooth" });
  }, []);

  useEffect(() => {
    if (paused || count < 2 || reduced()) return;
    const t = setInterval(() => {
      const el = track.current;
      if (el && !document.hidden) goTo(Math.round(el.scrollLeft / el.clientWidth) + 1);
    }, 6000);
    return () => clearInterval(t);
  }, [paused, count, goTo]);

  const arrow = "grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 text-lg text-cream transition hover:border-copper hover:text-flame";
  return (
    <section
      aria-label="Customer reviews"
      className={`card flex min-w-0 flex-col p-5 sm:p-8 ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onTouchStart={() => setPaused(true)}
    >
      <ul ref={track} tabIndex={0} aria-label="Reviews, scroll sideways for more" onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))} className="flex flex-1 snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <li className={slide}>
          <div className="flex items-center gap-4">
            <p className="font-display text-6xl font-bold leading-none text-cream">{site.reviews.rating}</p>
            <div>
              <p aria-hidden="true" className="text-xl tracking-[0.2em] text-flame">★★★★★</p>
              <p className="mt-1 text-sm text-stone-light">{site.reviews.count} Google reviews</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-stone-light">Had us out? Tell Arizona how we did. A quick Google review helps your neighbors find honest help, and it means a lot to us.</p>
          <div className="mt-4 flex gap-2 sm:gap-3">
            <a href={site.reviews.url} target="_blank" rel="noopener" className="btn-ghost !px-4 !py-2.5 !text-sm sm:!px-6">Read our reviews</a>
            <a href={site.reviews.writeUrl} target="_blank" rel="noopener" className="btn-primary !px-4 !py-2.5 !text-sm sm:!px-6">Leave a review</a>
          </div>
        </li>
        {reviews.map((r) => (
          <li key={r.name + r.text.slice(0, 20)} className={slide}>
            <p role="img" aria-label={`${r.stars} out of 5 stars`} className="tracking-[0.2em] text-flame">{"★".repeat(r.stars)}</p>
            <blockquote className="mt-2 text-[15px] leading-normal text-cream sm:text-base sm:leading-relaxed">{r.text}</blockquote>
            <p className="mt-3 text-sm text-stone-light"><span className="font-semibold text-cream">{r.name}</span> · Google review{r.when ? ` · ${r.when}` : ""}</p>
          </li>
        ))}
      </ul>
      {count > 1 && (
        <div className="mt-4 flex items-center justify-between gap-4">
          <button type="button" onClick={() => goTo(index - 1)} aria-label="Previous review" className={arrow}>←</button>
          <div className="flex">
            {Array.from({ length: count }, (_, i) => (
              <button key={i} type="button" onClick={() => goTo(i)} aria-label={i ? `Show review ${i} of ${reviews.length}` : "Show our Google rating"} aria-current={i === index ? "true" : undefined} className="grid h-11 w-8 place-items-center">
                <span className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-flame" : "w-2 bg-white/30"}`} />
              </button>
            ))}
          </div>
          <button type="button" onClick={() => goTo(index + 1)} aria-label="Next review" className={arrow}>→</button>
        </div>
      )}
    </section>
  );
}
