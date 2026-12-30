"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Review } from "@/lib/reviews";
import { site } from "@/lib/site";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** One review box: Google rating on top, swipeable reviews, then the review buttons. Moves on by itself until the visitor touches, hovers or tabs into it. */
export default function ReviewSlideshow({ reviews, className = "" }: { reviews: Review[]; className?: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [paused, setPaused] = useState(false);
  const [index, setIndex] = useState(0);
  const many = reviews.length > 1;

  const goTo = useCallback((i: number) => {
    const el = track.current;
    if (!el) return;
    const n = el.children.length;
    el.scrollTo({ left: ((i + n) % n) * el.clientWidth, behavior: reduced() ? "auto" : "smooth" });
  }, []);

  useEffect(() => {
    if (paused || !many || reduced()) return;
    const t = setInterval(() => {
      const el = track.current;
      if (el && !document.hidden) goTo(Math.round(el.scrollLeft / el.clientWidth) + 1);
    }, 6000);
    return () => clearInterval(t);
  }, [paused, many, goTo]);

  const arrow = "grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 text-lg text-cream transition hover:border-copper hover:text-flame";
  return (
    <section
      aria-label="Customer reviews"
      className={`card flex min-w-0 flex-col p-7 sm:p-10 ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onTouchStart={() => setPaused(true)}
    >
      <div className="flex items-center gap-5">
        <p className="font-display text-6xl font-bold leading-none text-cream">{site.reviews.rating}</p>
        <div>
          <p aria-hidden="true" className="text-xl tracking-[0.2em] text-flame">★★★★★</p>
          <p className="mt-1 text-sm text-stone-light">{site.reviews.count} Google reviews</p>
        </div>
      </div>

      {reviews.length > 0 && (
        <div className="mt-7 flex flex-1 flex-col border-t border-white/10 pt-7">
          <h3 className="font-display text-2xl font-bold">What our customers say</h3>
          <ul ref={track} tabIndex={0} aria-label="Reviews, scroll sideways for more" onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))} className="mt-5 flex flex-1 snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {reviews.map((r) => (
              <li key={r.name + r.text.slice(0, 20)} className="flex w-full shrink-0 snap-start flex-col pr-1">
                <p role="img" aria-label={`${r.stars} out of 5 stars`} className="tracking-[0.2em] text-flame">{"★".repeat(r.stars)}</p>
                <blockquote className="mt-3 text-[17px] leading-relaxed text-cream">{r.text}</blockquote>
                <p className="mt-5 font-semibold text-cream">{r.name}</p>
                <p className="text-sm text-stone-light">Google review{r.when ? ` · ${r.when}` : ""}</p>
              </li>
            ))}
          </ul>
          {many && (
            <div className="mt-6 flex items-center justify-between gap-4">
              <button type="button" onClick={() => goTo(index - 1)} aria-label="Previous review" className={arrow}>←</button>
              <div className="flex">
                {reviews.map((r, i) => (
                  <button key={r.name} type="button" onClick={() => goTo(i)} aria-label={`Show review ${i + 1} of ${reviews.length}`} aria-current={i === index ? "true" : undefined} className="grid h-11 w-8 place-items-center">
                    <span className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-flame" : "w-2 bg-white/30"}`} />
                  </button>
                ))}
              </div>
              <button type="button" onClick={() => goTo(index + 1)} aria-label="Next review" className={arrow}>→</button>
            </div>
          )}
        </div>
      )}

      <div className="mt-7 border-t border-white/10 pt-7">
        <p className="text-sm text-stone-light">Had us out? Tell Arizona how we did. A quick Google review helps your neighbors find honest help, and it means a lot to us.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={site.reviews.url} target="_blank" rel="noopener" className="btn-ghost">Read our reviews</a>
          <a href={site.reviews.writeUrl} target="_blank" rel="noopener" className="btn-primary">Leave a review</a>
        </div>
      </div>
    </section>
  );
}
