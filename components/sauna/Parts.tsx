import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import Faq from "@/components/ui/Faq";
import EstimateButton from "@/components/ui/EstimateButton";
import CallButton from "@/components/ui/CallButton";
import type { Faq as FaqT } from "@/lib/services";
import type { SaunaBrand } from "@/lib/saunas";

export function Heading({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return (
    <Reveal className="max-w-3xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="h-section mt-5">{title}</h2>
      {body && <p className="mt-5 text-[17px] leading-relaxed text-stone-light">{body}</p>}
    </Reveal>
  );
}

/** Links between the three sauna pages. */
export function SaunaTabs({ current }: { current: string }) {
  const tabs = [["All saunas", "/saunas"], ["Custom saunas", "/saunas/custom"], ["Sauna stoves", "/saunas/stoves"]];
  return (
    <nav aria-label="Sauna pages" className="container-x">
      <ul className="flex flex-wrap gap-2.5">
        {tabs.map(([label, href]) => (
          <li key={href}>
            <Link href={href} aria-current={href === current ? "page" : undefined} className={`inline-block rounded-full border px-5 py-2.5 text-sm font-semibold transition hover:border-copper ${href === current ? "border-copper bg-copper/15 text-flame" : "border-white/15 text-cream"}`}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** One row per maker, with the maker's own photo of each model. */
export function BrandCards({ brands }: { brands: SaunaBrand[] }) {
  return (
    <div className="mt-14 space-y-16">
      {brands.map((b) => (
        <section key={b.name} aria-label={b.name}>
          <Reveal className="grid gap-x-10 gap-y-3 lg:grid-cols-[1fr_1.4fr] lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-copper-light">{b.tag}</p>
              <h3 className="mt-2 font-display text-3xl font-bold">{b.name}</h3>
            </div>
            <p className="text-stone-light">{b.body}</p>
          </Reveal>
          <ul className={`mt-7 grid grid-cols-2 gap-3 sm:gap-5 ${b.models.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
            {b.models.map((m, i) => (
              <Reveal as="li" key={m.name} delay={i * 0.05} className="card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/saunas/${m.photo}.webp`} alt={`${b.name} ${m.name}: ${m.note}`} width={640} height={480} loading="lazy" className="aspect-[4/3] w-full bg-white object-cover" />
                <div className="p-4 sm:p-5">
                  <h4 className="font-semibold text-cream">{m.name}</h4>
                  <p className="mt-1 text-sm text-stone-light">{m.note}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <p className="mt-3 text-xs text-stone">Photos: {b.name}</p>
        </section>
      ))}
    </div>
  );
}

/** Large maker photo beside a page title. */
export function HeroPhoto({ src, alt, credit }: { src: string; alt: string; credit: string }) {
  return (
    <figure>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={1200} height={900} fetchPriority="high" className="aspect-[5/4] w-full rounded-[28px] border border-white/[0.07] object-cover shadow-2xl shadow-black/60" />
      <figcaption className="mt-3 text-xs text-stone">{credit}</figcaption>
    </figure>
  );
}

export function FaqAndQuote({ faqs, service, title, body }: { faqs: FaqT[]; service: string; title: string; body: string }) {
  return (
    <section className="container-x grid gap-16 py-24 lg:grid-cols-2">
      <Faq faqs={faqs} />
      <div id="estimate" className="card scroll-mt-28 self-start p-7 sm:p-10">
        <p className="eyebrow">Free estimate</p>
        <h2 className="mt-4 font-display text-3xl font-bold">{title}</h2>
        <p className="mb-8 mt-3 text-stone-light">{body}</p>
        <div className="flex flex-wrap gap-3">
          <EstimateButton service={service} label="Get a sauna quote" />
          <CallButton />
        </div>
      </div>
    </section>
  );
}
