import Link from "next/link";
import { pageMeta } from "@/lib/meta";
import { serviceSchema } from "@/lib/schema";
import { stoveBrands, stoveFaqs } from "@/lib/saunas";
import PageHero from "@/components/sections/PageHero";
import HeaterSizer from "@/components/sauna/HeaterSizer";
import { BrandCards, FaqAndQuote, Heading, HeroPhoto, SaunaTabs } from "@/components/sauna/Parts";
import EstimateButton from "@/components/ui/EstimateButton";
import CallButton from "@/components/ui/CallButton";
import JsonLd from "@/components/ui/JsonLd";

const description = "Electric and wood-burning sauna stoves from Harvia, HUUM and Finnleo. Size your sauna heater and get a quote in Prescott, Chino Valley and across Arizona.";
export const metadata = pageMeta({ title: "Sauna Stoves & Heaters in Arizona | Upper Edgee", description, path: "/saunas/stoves" });

const compare = [
  { title: "Electric", points: ["Set it and let it heat", "Wall or app control on many models", "Most need their own 240-volt circuit", "No chimney and no ashes"] },
  { title: "Wood-burning", points: ["A real fire and the smell of wood", "No power needed for heat", "Needs a chimney and safe clearances", "Needs regular sweeping, which is what we do"] },
];

export default function SaunaStovesPage() {
  return (
    <>
      <JsonLd data={serviceSchema({ name: "Sauna stoves and heaters", description, path: "/saunas/stoves", serviceType: "Sauna heater installation" })} />
      <PageHero
        eyebrow="Sauna stoves & heaters"
        title="The stove makes the sauna."
        intro="Fire is our trade. We'll help you choose an electric or wood-burning sauna stove that suits the room, the way you use it and the look you want."
        crumbs={[{ name: "Saunas", href: "/saunas" }, { name: "Sauna stoves", href: "/saunas/stoves" }]}
        aside={<HeroPhoto src="/saunas/hero-stoves.webp" alt="Harvia Spirit electric sauna stove filled with stones inside a wood sauna" credit="Harvia Spirit. Photo: Harvia" />}
        actions={<><EstimateButton service="sauna-stoves" label="Get a stove quote" /><CallButton /></>}
      />
      <SaunaTabs current="/saunas/stoves" />

      <section className="container-x py-24">
        <Heading eyebrow="Two ways to heat" title="Electric or wood?" />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {compare.map((c) => (
            <div key={c.title} className="card p-8">
              <h3 className="font-display text-3xl font-bold">{c.title}</h3>
              <ul className="mt-6 space-y-3.5 text-stone-light">
                {c.points.map((p) => (
                  <li key={p} className="flex gap-3"><span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-ember" />{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-stone-light">Already have a wood-burning sauna? We can look after the chimney with a <Link href="/chimney-sweep" className="text-copper-light underline underline-offset-2">yearly sweep</Link>.</p>
      </section>

      <section id="brands" className="scroll-mt-20 border-y border-white/[0.05] bg-coal/60 py-24">
        <div className="container-x">
          <Heading eyebrow="Stove brands" title="Harvia, HUUM and Finnleo." body="Three makers with very different looks. Ask us about any of these models, or tell us what you have now." />
          <BrandCards brands={stoveBrands} />
        </div>
      </section>

      <section className="container-x pt-24">
        <Heading eyebrow="Try it" title="What size stove do you need?" body="Slide in your room size for a quick idea." />
        <div className="mt-12"><HeaterSizer /></div>
      </section>

      <FaqAndQuote faqs={stoveFaqs} service="sauna-stoves" title="Not sure which one fits?" body="Tell us the room size and what power is there. If you're replacing a heater, a photo of its label helps." />
    </>
  );
}
