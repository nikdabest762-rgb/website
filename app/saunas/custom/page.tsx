import { pageMeta } from "@/lib/meta";
import { serviceSchema } from "@/lib/schema";
import { customFaqs, saunaWoods } from "@/lib/saunas";
import PageHero from "@/components/sections/PageHero";
import { FaqAndQuote, Heading, HeroPhoto, SaunaTabs } from "@/components/sauna/Parts";
import EstimateButton from "@/components/ui/EstimateButton";
import CallButton from "@/components/ui/CallButton";
import JsonLd from "@/components/ui/JsonLd";
import Reveal from "@/components/ui/Reveal";

const description = "Custom saunas planned around your home in Prescott, Chino Valley and across Arizona. Choose the size, benches, wood, glass, lighting and stove.";
export const metadata = pageMeta({ title: "Custom Saunas in Prescott & Arizona | Upper Edgee", description, path: "/saunas/custom" });

const choices = [
  ["Size and shape", "From a two-person corner to a room for the whole family. Allow about two feet of bench per person."],
  ["Benches", "One level or two. The top bench is the hot seat, and the lower one is easier for beginners."],
  ["Doors and glass", "A solid wood door, a full glass door, or a window placed for the view."],
  ["Lighting", "Soft light under the benches or behind the backrest."],
  ["Heat", "An electric stove with wall or app control, or a wood-burning stove with a real fire."],
  ["Finishing touches", "Backrests, headrests, hooks, a bucket and ladle, and sauna hats for everyone."],
];
const arizona = [
  ["Sun and dry air", "Arizona sun is hard on outdoor wood. Shade, a good roof and regular care of the outside keep it looking right."],
  ["Mountain winters", "Prescott and Flagstaff get real cold and snow, so insulation, the base and the roof matter."],
  ["Wood fires outdoors", "Local burn rules and fire restrictions can apply. An electric stove avoids that question."],
];

export default function CustomSaunasPage() {
  return (
    <>
      <JsonLd data={serviceSchema({ name: "Custom saunas", description, path: "/saunas/custom", serviceType: "Custom sauna installation" })} />
      <PageHero
        eyebrow="Custom saunas"
        title="Built around your space."
        intro="Got an odd corner, a spare bathroom or a spot in the yard? We'll help you plan a sauna that fits it, down to the wood, the benches and the stove."
        crumbs={[{ name: "Saunas", href: "/saunas" }, { name: "Custom saunas", href: "/saunas/custom" }]}
        aside={<HeroPhoto src="/saunas/hero-custom.webp" alt="Custom indoor sauna behind a glass door, with lit wood benches" credit="Photo: Finnleo" />}
        actions={<><EstimateButton service="custom-saunas" label="Plan my custom sauna" /><CallButton /></>}
      />
      <SaunaTabs current="/saunas/custom" />

      <section className="container-x py-24">
        <Heading eyebrow="Make it yours" title="What you get to choose." />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-3">
          {choices.map(([t, b]) => (
            <li key={t} className="bg-coal p-7">
              <h3 className="font-display text-xl font-bold">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-light">{b}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="woods" className="scroll-mt-20 border-y border-white/[0.05] bg-coal/60 py-24">
        <div className="container-x">
          <Heading eyebrow="Materials" title="Pick your wood." body="It sets the color, the scent and how the room feels against your skin. Colors here are a guide, because real boards vary." />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {saunaWoods.map((w, i) => (
              <Reveal as="li" key={w.name} delay={i * 0.06} className="card">
                <div aria-hidden="true" className="h-40" style={{ background: `repeating-linear-gradient(180deg, transparent 0 37px, rgba(30,14,6,.55) 37px 40px), repeating-linear-gradient(91deg, rgba(40,18,6,.12) 0 2px, transparent 2px 9px, rgba(255,230,190,.07) 9px 11px, transparent 11px 23px), ${w.color}` }} />
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold">{w.name}</h3>
                  <p className="mt-1 text-xs font-semibold text-copper-light">{w.best}</p>
                  <p className="mt-3 text-sm leading-relaxed text-stone-light">{w.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x grid gap-14 py-24 lg:grid-cols-2">
        <Heading eyebrow="Local know-how" title="Planned for Arizona." />
        <ul className="space-y-7">
          {arizona.map(([t, b]) => (
            <li key={t} className="flex gap-4">
              <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-ember" />
              <div><h3 className="font-semibold">{t}</h3><p className="mt-1 text-sm leading-relaxed text-stone-light">{b}</p></div>
            </li>
          ))}
        </ul>
      </section>

      <FaqAndQuote faqs={customFaqs} service="custom-saunas" title="Show us the spot." body="Text or send a photo and rough measurements. We'll tell you what could work there." />
    </>
  );
}
