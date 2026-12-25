"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Review } from "@/lib/reviews";

/** Swipeable review boxes. Moves on by itself until the visitor touches, hovers or tabs into it. */
export default function ReviewSlideshow({ reviews, className = "" }: { reviews: Review[]; className?: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [paused, setPaused] = useState(false);

  const move = useCallback((dir: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const max = el.scrollWidth - el.clientWidth;
    const step = card.offsetWidth + 20;
    const left = dir === 1 ? (el.scrollLeft >= max - 8 ? 0 : el.scrollLeft + step) : el.scrollLeft <= 8 ? max : el.scrollLeft - step;
    el.scrollTo({ left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, []);

  useEffect(() => {
    if (paused || reviews.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => !document.hidden && move(1), 6000);
    return () => clearInterval(t);
  }, [paused, move, reviews.length]);

  if (!reviews.length) return null;
  const arrow = "grid h-11 w-11 place-items-center rounded-full border border-white/15 text-lg text-cream transition hover:border-copper hover:text-flame";
  return (
    <section aria-label="Customer reviews" className={className} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onTouchStart={() => setPaused(true)}>
      <div className="flex items-end justify-between gap-6">
        <h3 className="font-display text-2xl font-bold sm:text-3xl">What our customers say</h3>
        {reviews.length > 1 && (
          <div className="flex shrink-0 gap-2">
            <button type="button" onClick={() => move(-1)} aria-label="Previous review" className={arrow}>←</button>
            <button type="button" onClick={() => move(1)} aria-label="Next review" className={arrow}>→</button>
          </div>
        )}
      </div>
      <ul ref={track} tabIndex={0} aria-label="Reviews, scroll sideways for more" className="mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {reviews.map((r) => (
          <li key={r.name + r.text.slice(0, 20)} className="flex min-w-0 shrink-0 basis-full snap-start flex-col rounded-2xl border border-copper/40 bg-char p-7 sm:basis-[calc(50%-10px)] lg:basis-[calc((100%-40px)/3)]">
            <p role="img" aria-label={`${r.stars} out of 5 stars`} className="tracking-[0.2em] text-flame">{"★".repeat(r.stars)}</p>
            <blockquote className="mt-4 flex-1 leading-relaxed text-cream">{r.text}</blockquote>
            <p className="mt-6 font-semibold text-cream">{r.name}</p>
            <p className="text-sm text-stone-light">Google review{r.when ? ` · ${r.when}` : ""}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
