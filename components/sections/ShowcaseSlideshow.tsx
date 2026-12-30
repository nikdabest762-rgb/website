"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import ShowcaseArt from "@/components/visuals/ShowcaseArt";
import type { ShowcaseSlide } from "@/lib/showcase";
import { PhoneIcon } from "@/components/ui/CallButton";
import { site } from "@/lib/site";

type Group = { id: string; label: string };
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Picture({ p, prefix, className }: { p: ShowcaseSlide; prefix: string; className: string }) {
  const label = `${p.brand} ${p.name}`;
  // eslint-disable-next-line @next/next/no-img-element
  if (p.photo) return <img src={p.photo} alt={label} loading="lazy" className={`${className} object-cover`} />;
  return <ShowcaseArt kind={p.art} id={`${prefix}-${p.id}`} label={`Drawing in the style of the ${label}`} className={className} />;
}

/** Slideshow of products. "Click for price" opens the choice to call or send an inquiry. Plays by itself until the visitor touches it or presses pause. */
export default function ShowcaseSlideshow({ slides, groups }: { slides: ShowcaseSlide[]; groups: Group[] }) {
  const [group, setGroup] = useState("all");
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [asking, setAsking] = useState<string | null>(null);
  const choices = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const strip = useRef<HTMLUListElement>(null);
  const shown = useMemo(() => (group === "all" ? slides : slides.filter((s) => s.group === group)), [group, slides]);

  const go = useCallback((i: number) => {
    const el = track.current;
    if (!el || !shown.length) return;
    const next = (i + shown.length) % shown.length;
    el.scrollTo({ left: next * el.clientWidth, behavior: reduced() ? "auto" : "smooth" });
  }, [shown.length]);

  const pick = (id: string) => {
    setPlaying(false);
    setGroup(id);
    setIndex(0);
    track.current?.scrollTo({ left: 0, behavior: "instant" });
    strip.current?.scrollTo({ left: 0, behavior: "instant" });
  };

  useEffect(() => {
    if (reduced()) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      const r = root.current?.getBoundingClientRect();
      if (!document.hidden && r && r.top < window.innerHeight * 0.7 && r.bottom > 200) go(index + 1);
    }, 5500);
    return () => clearInterval(t);
  }, [playing, go, index]);

  // The tapped button is replaced by two choices, so move keyboard focus to the first one.
  useEffect(() => {
    if (asking) choices.current?.querySelector("a")?.focus({ preventScroll: true });
  }, [asking]);

  // Keep the small picture of the current slide in view.
  useEffect(() => {
    const el = strip.current;
    const thumb = el?.children[index] as HTMLElement | undefined;
    if (el && thumb) el.scrollTo({ left: thumb.offsetLeft - el.clientWidth / 2 + thumb.offsetWidth / 2, behavior: reduced() ? "auto" : "smooth" });
  }, [index]);

  const round = "grid h-11 w-11 place-items-center rounded-full border border-white/15 text-lg text-cream transition hover:border-copper hover:text-flame";
  const step = (d: number) => { setPlaying(false); go(index + d); };

  return (
    <div ref={root}>
      <div role="group" aria-label="Choose what to see" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden">
        {[{ id: "all", label: "Show all" }, ...groups].map((g) => (
          <button key={g.id} type="button" aria-pressed={group === g.id} onClick={() => pick(g.id)} className={`min-h-11 shrink-0 rounded-full border px-4 text-sm font-semibold transition ${group === g.id ? "border-flame bg-flame text-ink" : "border-white/15 text-stone-light hover:border-copper hover:text-cream"}`}>
            {g.label}
          </button>
        ))}
      </div>

      <section aria-roledescription="carousel" aria-label="Stoves, grills and saunas" className="card mt-5" onTouchStart={() => setPlaying(false)} onWheel={() => setPlaying(false)}>
        <ul
          ref={track}
          tabIndex={0}
          aria-label="Products, scroll sideways for more"
          onScroll={(e) => setIndex(Math.min(shown.length - 1, Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth)))}
          onKeyDown={(e) => {
            if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
            e.preventDefault();
            step(e.key === "ArrowRight" ? 1 : -1);
          }}
          className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {shown.map((p, i) => (
            <li key={p.id} inert={i !== index} className="grid min-w-0 shrink-0 basis-full snap-start lg:grid-cols-[1.25fr_1fr]">
              <div className="relative" data-product={p.id}>
                <Picture p={p} prefix="slide" className="block aspect-[4/3] w-full lg:aspect-auto lg:h-[520px]" />
                {p.hold && <p className="absolute left-4 top-4 rounded-full bg-ink/90 px-3 py-1.5 text-xs font-semibold text-flame">Draft only: needs EPA paperwork</p>}
              </div>
              <div className="flex flex-col p-6 sm:p-9 lg:justify-center lg:p-11">
                <p className="text-sm font-semibold text-copper-light">{p.brand}</p>
                <h2 className="mt-2 font-display text-3xl font-bold leading-tight sm:text-4xl">{p.name}</h2>
                <p className="mt-3 leading-relaxed text-stone-light">{p.blurb}</p>
                <ul className="mt-5 flex flex-wrap gap-2 text-sm text-cream">
                  {[p.fuel, ...p.specs].map((s) => <li key={s} className="rounded-lg bg-white/[0.06] px-3 py-1.5">{s}</li>)}
                </ul>
                {asking === p.id ? (
                  <div className="mt-6">
                    <p className="font-semibold text-cream">Call now for a quote, or send an inquiry.</p>
                    <div ref={choices} className="mt-3 flex flex-wrap gap-3">
                      {site.phone && <a href={`tel:${site.phone.tel}`} data-cta="call" className="btn-primary"><PhoneIcon />Call {site.phone.display}</a>}
                      <Link href={`/contact?service=${p.service}&product=${encodeURIComponent(`${p.brand} ${p.name}`)}#estimate`} data-cta="estimate" className="btn-ghost">Inquire</Link>
                    </div>
                  </div>
                ) : (
                  <button type="button" onClick={() => { setPlaying(false); setAsking(p.id); }} className="btn-primary mt-6 self-start">Click for price</button>
                )}
              </div>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between gap-4 border-t border-white/[0.07] px-5 py-3">
          <p className="text-sm tabular-nums text-stone-light" aria-live={playing ? "off" : "polite"}>{index + 1} of {shown.length}</p>
          <div className="flex gap-2">
            <button type="button" onClick={() => setPlaying((v) => !v)} aria-label={playing ? "Pause slideshow" : "Play slideshow"} className={round}>
              <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden="true">{playing ? <path d="M5 3h4v14H5zM11 3h4v14h-4z" /> : <path d="M6 3l11 7-11 7z" />}</svg>
            </button>
            <button type="button" onClick={() => step(-1)} aria-label="Previous product" className={round}>←</button>
            <button type="button" onClick={() => step(1)} aria-label="Next product" className={round}>→</button>
          </div>
        </div>
      </section>

      <ul ref={strip} className="relative mt-4 flex gap-3 overflow-x-auto pb-3 pt-1 [scrollbar-width:thin] [scrollbar-color:#3a3631_transparent]">
        {shown.map((p, i) => (
          <li key={p.id} className="w-36 shrink-0 sm:w-40">
            <button type="button" aria-current={i === index} onClick={() => { setPlaying(false); go(i); }} className={`flex h-full w-full flex-col overflow-hidden rounded-xl border text-left transition ${i === index ? "border-flame" : "border-white/10 hover:border-copper"}`}>
              <span className="block w-full shrink-0" data-product={p.id}><Picture p={p} prefix="thumb" className="block aspect-[4/3] w-full" /></span>
              <span className="block px-3 py-2.5 text-xs leading-snug text-stone-light">{p.brand}<span className="block font-semibold text-cream">{p.name}</span></span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
