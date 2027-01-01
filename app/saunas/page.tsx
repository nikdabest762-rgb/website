import Link from "next/link";
import { pageMeta } from "@/lib/meta";
import { serviceSchema } from "@/lib/schema";
import { saunaBrands, saunaExtras, saunaFaqs, saunaProcess, saunaTypes } from "@/lib/saunas";
import PageHero from "@/components/sections/PageHero";
import Process from "@/components/sections/Process";
import LazySauna3D from "@/components/sauna/LazySauna3D";
import ExtraIcon from "@/components/sauna/ExtraIcon";
import { BrandCards, FaqAndQuote, Heading, SaunaTabs } from "@/components/sauna/Parts";
import InfraredSection from "@/components/sauna/InfraredSection";
import EstimateButton from "@/components/ui/EstimateButton";
import CallButton from "@/components/ui/CallButton";
import JsonLd from "@/components/ui/JsonLd";
import Reveal from "@/components/ui/Reveal";

const description = "Home saunas, custom saunas and sauna stoves in Prescott, Chino Valley and across Arizona. Barrel, cabin and indoor saunas, cedar and hemlock, electric and wood-burning heaters, sauna hats and more.";
export const metadata = pageMeta({ title: "Home Saunas & Custom Saunas in Arizona | Upper Edgee", description, path: "/saunas" });

export default function SaunasPage() {
  return (
    <>
      <JsonLd data={serviceSchema({ name: "Saunas", description, path: "/saunas", serviceType: "Sauna installation" })} />
      <PageHero
        eyebrow="Upper Edgee Saunas"
        title="Your own sauna, right at home."
        intro="Barrel saunas out back, custom rooms inside, and the stove that makes it all work. Tell us the spot and we'll help you plan the rest."
        crumbs={[{ name: "Saunas", href: "/saunas" }]}
        aside={<LazySauna3D />}
        actions={<><EstimateButton service="saunas" label="Get a sauna quote" /><CallButton /></>}
      />
      <SaunaTabs current="/saunas" />

      <section className="container-x py-20">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {saunaTypes.map((t, i) => (
            <Reveal as="li" key={t.title} delay={i * 0.06}>
              <Link href={t.href} className="card group flex h-full flex-col p-7 transition hover:border-copper/50">
                <h2 className="font-display text-2xl font-bold">{t.title}</h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-stone-light">{t.body}</p>
                <span aria-hidden="true" className="mt-6 text-flame transition group-hover:translate-x-1">→</span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      <section id="brands" className="scroll-mt-20 border-y border-white/[0.05] bg-coal/60 py-24">
        <div className="container-x">
          <Heading eyebrow="Sauna brands" title="Three names worth knowing." body="Good places to start, each strong at something different. Ask us about any model here, or another brand you like." />
          <BrandCards brands={saunaBrands} />
        </div>
      </section>

      <InfraredSection />

      <section id="extras" className="container-x scroll-mt-20 py-24">
        <Heading eyebrow="The little extras" title="Sauna hats and other good stuff." body="The small things that turn a hot room into a ritual. Ask us to add any of them to your quote." />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-3">
          {saunaExtras.map((e) => (
            <li key={e.name} className="flex gap-5 bg-coal p-7">
              <span className="shrink-0"><ExtraIcon name={e.icon} /></span>
              <div>
                <h3 className="font-semibold">{e.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-light">{e.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-white/[0.05] bg-coal/60 py-24">
        <div className="container-x"><Process steps={saunaProcess} title="From idea to first heat." /></div>
      </section>

      <FaqAndQuote faqs={saunaFaqs} service="saunas" title="Let's plan your sauna." body="Send us the spot, the size and how many people. We'll come back with ideas and an honest price." />
    </>
  );
}
