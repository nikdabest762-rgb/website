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

export function BrandCards({ brands }: { brands: SaunaBrand[] }) {
  return (
    <ul className="mt-12 grid gap-5 lg:grid-cols-3">
      {brands.map((b, i) => (
        <Reveal as="li" key={b.name} delay={i * 0.06} className="card p-7 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-copper-light">{b.tag}</p>
          <h3 className="mt-3 font-display text-3xl font-bold">{b.name}</h3>
          <p className="mt-4 text-sm leading-relaxed text-stone-light">{b.body}</p>
          <ul className="mt-6 divide-y divide-white/[0.07] border-t border-white/[0.07]">
            {b.models.map((m) => (
              <li key={m.name} className="py-3.5">
                <h4 className="font-semibold text-cream">{m.name}</h4>
                <p className="mt-0.5 text-sm text-stone-light">{m.note}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </ul>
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
