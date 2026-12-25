import EstimateButton from "@/components/ui/EstimateButton";
import { featuredStoves } from "@/lib/featuredStoves";

/** Stoves with a starting price, shown on the matching service page. Edit them in lib/featuredStoves.ts. */
export default function FeaturedStoves({ service }: { service: string }) {
  const stoves = featuredStoves.filter((s) => s.service === service);
  if (stoves.length === 0) return null;

  return (
    <section className="container-x py-12">
      <p className="eyebrow">Featured stove</p>
      <div className="mt-6 grid gap-6">
        {stoves.map((s) => (
          <article key={s.id} id={s.id} className={`card scroll-mt-28 overflow-hidden ${s.photo ? "grid lg:grid-cols-2" : ""}`}>
            {s.photo && (
              <div className="grid place-items-center bg-white p-6 sm:p-10">
                <img src={s.photo} alt={`${s.name}, model ${s.model}`} loading="lazy" className="max-h-[520px] w-full object-contain" />
              </div>
            )}
            <div className="p-7 sm:p-10">
              <h2 className="font-display text-2xl font-bold sm:text-3xl">{s.name}</h2>
              <p className="mt-2 text-sm text-stone-light">Model {s.model}</p>
              <p className="mt-5 leading-relaxed text-stone-light">{s.summary}</p>
              <p className="mt-6 font-display text-3xl font-bold text-copper-light">Starting at ${s.startingAt.toLocaleString("en-US")}</p>
              <p className="mt-1 text-sm text-stone-light">Installation not included.</p>
              <dl className="mt-6 divide-y divide-white/[0.07] border-y border-white/[0.07]">
                {s.specs.map((x) => (
                  <div key={x.label} className="grid grid-cols-[110px_1fr] gap-4 py-3 text-sm">
                    <dt className="text-stone-light">{x.label}</dt>
                    <dd className="text-cream">{x.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8">
                <EstimateButton service={s.service} label="Ask about this stove" />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
