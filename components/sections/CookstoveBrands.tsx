import CookstoveArt from "@/components/visuals/CookstoveArt";
import EstimateButton from "@/components/ui/EstimateButton";
import { cookstoveBrands } from "@/lib/cookstoves";

/** The five cookstove makers on /wood-cookstoves. Edit them in lib/cookstoves.ts. */
export default function CookstoveBrands() {
  return (
    <section id="brands" className="container-x scroll-mt-24 py-12">
      <p className="eyebrow">Brands to know</p>
      <h2 className="h-section mt-5">Five cookstoves worth asking about.</h2>
      <p className="mt-5 max-w-2xl leading-relaxed text-stone-light">
        Tell us which one you like, or bring your own favorite. We'll check that it fits your kitchen, your chimney and your budget.
      </p>
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
        {cookstoveBrands.map((b, i) => (
          <li key={b.slug} className={`card flex flex-col overflow-hidden ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"} ${i === 4 ? "sm:col-span-2" : ""}`}>
            <CookstoveArt art={b.art} id={`stove-${b.slug}`} label={`Illustration of a ${b.name} style wood cookstove`} className={`w-full ${i < 3 ? "aspect-[4/3]" : "aspect-[4/3] lg:aspect-[3/2]"}`} />
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-display text-2xl font-bold">{b.name}</h3>
              <p className="mt-1 text-sm text-copper-light">{b.from}</p>
              <p className="mt-4 text-sm leading-relaxed text-stone-light">{b.summary}</p>
              <p className="mt-6 text-sm font-semibold">Example model: {b.model}</p>
              <dl className="mt-2 divide-y divide-white/[0.07] border-y border-white/[0.07]">
                {b.specs.map((s) => (
                  <div key={s.label} className="grid grid-cols-[96px_1fr] gap-4 py-2.5 text-sm">
                    <dt className="text-stone-light">{s.label}</dt>
                    <dd>{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
        <p className="max-w-xl text-sm text-stone-light">
          Pictures are our own drawings of each style, not product photos. Specs vary by model, and we confirm them before you order.
        </p>
        <EstimateButton service="wood-cookstoves" label="Ask about a cookstove" />
      </div>
    </section>
  );
}
