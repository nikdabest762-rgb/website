import Link from "next/link";
import type { ProductLine } from "@/lib/products";

/** Five brands with popular models on a category page. Tapping a model opens the quote form with it filled in. Edit in lib/products.ts. */
export default function BrandModels({ line, service }: { line: ProductLine; service: string }) {
  return (
    <section id="brands" className="scroll-mt-20 border-y border-white/[0.05] bg-coal/60 py-20">
      <div className="container-x">
        <p className="eyebrow">Brands &amp; popular models</p>
        <h2 className="h-section mt-5">{line.title}</h2>
        <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-stone-light">
          Five names worth knowing. Tap any model to ask us for a price, or tell us about another brand you like.
        </p>
        <ul aria-label="Jump to a brand" className="mt-8 flex flex-wrap gap-2.5">
          {line.brands.map((b, i) => (
            <li key={b.name}>
              <a href={`#brand-${i + 1}`} className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-5 text-sm font-semibold text-cream transition hover:border-copper hover:text-flame">{b.name}</a>
            </li>
          ))}
        </ul>
        <div className="mt-14 space-y-14">
          {line.brands.map((b, i) => (
            <section key={b.name} id={`brand-${i + 1}`} aria-label={b.name} className="scroll-mt-28">
              <div className="grid gap-x-10 gap-y-3 lg:grid-cols-[1fr_1.4fr] lg:items-end">
                <div>
                  <p className="text-sm font-semibold text-copper-light">{b.tag}</p>
                  <h3 className="mt-1 font-display text-3xl font-bold">{b.name}</h3>
                </div>
                <p className="text-stone-light">{b.body}</p>
              </div>
              <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
                {b.models.map(([name, note, photo]) => (
                  <li key={name}>
                    <Link href={`/contact?service=${service}&product=${encodeURIComponent(`${b.name} ${name}`)}#estimate`} data-cta="estimate" className="card group flex h-full flex-col transition hover:border-copper/50">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/products/${photo}.webp`} alt={`${b.name} ${name}`} width={640} height={480} loading="lazy" decoding="async" className="aspect-[4/3] w-full bg-white object-cover" />
                      <span className="flex flex-1 flex-col p-4 sm:p-5">
                        <span className="font-semibold text-cream">{name}</span>
                        <span className="mt-1 flex-1 text-sm text-stone-light">{note}</span>
                        <span className="mt-3 text-sm font-semibold text-flame">Ask for a price <span aria-hidden="true" className="inline-block transition group-hover:translate-x-1">→</span></span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <p className="mt-10 max-w-3xl text-sm text-stone-light">Product photos belong to each maker. Sizes and finishes vary, and we confirm what fits your home before you order.</p>
        <div className="mt-8 flex flex-wrap items-center gap-2.5">
          <span className="mr-2 text-sm text-stone-light">Also see</span>
          {line.more.map((m) => (
            <Link key={m.href} href={m.href} className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-5 text-sm font-semibold text-cream transition hover:border-copper hover:text-flame">{m.label}</Link>
          ))}
        </div>
      </div>
    </section>
  );
}
