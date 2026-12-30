import ShowcaseSlideshow from "@/components/sections/ShowcaseSlideshow";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import CtaBand from "@/components/ui/CtaBand";
import { pageMeta } from "@/lib/meta";
import { showcaseGroups, showcaseSlides } from "@/lib/showcase";

export const metadata = pageMeta({
  title: "Wood Stoves, Cookstoves, Grills & Gas Stoves with Prices | Upper Edgee",
  description: "See unique wood stoves, wood cookstoves, outdoor grills, gas and pellet stoves and saunas from different brands, with prices. Installation quotes across Arizona.",
  path: "/showcase",
});

export default function ShowcasePage() {
  const slides = showcaseSlides();
  const brands = [...new Set(slides.map((s) => s.brand))];
  const groups = showcaseGroups.filter((g) => slides.some((s) => s.group === g.id));
  return (
    <>
      <section className="container-x pb-16 pt-[104px]">
        <Breadcrumbs items={[{ name: "Showcase", href: "/showcase" }]} />
        <h1 className="h-display mt-6 max-w-5xl text-balance text-[2.4rem] sm:text-6xl">Stoves and grills worth showing off</h1>
        <p className="mb-8 mt-4 max-w-2xl text-lg leading-relaxed text-stone-light">Unusual wood burners, cookstoves, outdoor grills and saunas, plus the gas and pellet basics.</p>
        <ShowcaseSlideshow slides={slides} groups={groups.map(({ id, label }) => ({ id, label }))} />
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-stone-light">
          Prices are for the product only and can change. Delivery, venting, permits and installation are not included. Pictures are our own drawings of each style, so the real product will look different.
        </p>
      </section>
      <section className="border-y border-white/[0.06] bg-coal/70 py-14">
        <div className="container-x">
          <h2 className="h-section">Brands in this showcase</h2>
          <ul className="mt-7 flex flex-wrap gap-x-8 gap-y-3 font-display text-xl font-bold text-stone-light">{brands.map((b) => <li key={b}>{b}</li>)}</ul>
          <p className="mt-6 max-w-2xl text-stone-light">Looking for a different brand or model? Ask us and we&apos;ll look into it.</p>
        </div>
      </section>
      <CtaBand title="See one you like?" body="Tell us which one and where it's going. We'll check that it fits your space and quote the installation." service="wood-stove-installation" />
    </>
  );
}
