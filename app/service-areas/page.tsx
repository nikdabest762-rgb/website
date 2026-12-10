import Link from "next/link";
import { pageMeta } from "@/lib/meta";
import { locations, otherCommunities } from "@/lib/locations";
import PageHero from "@/components/sections/PageHero";
import Reveal from "@/components/ui/Reveal";
import EstimateButton from "@/components/ui/EstimateButton";
import CtaBand from "@/components/ui/CtaBand";

export const metadata = pageMeta({
  title: "Chimney Sweep & Fireplace Service Areas | Arizona | Upper Edgee",
  description:
    "Upper Edgee sweeps chimneys and services fireplaces in Prescott, Prescott Valley, Chino Valley, Dewey-Humboldt, Flagstaff, Sedona and communities across Arizona.",
  path: "/service-areas",
});

export default function Areas() {
  return (
    <>
      <PageHero
        eyebrow="Service areas"
        title="Chimney sweeps & fireplace service across Arizona."
        intro="From our home base in Chino Valley to Prescott, the Verde Valley, Sedona, Flagstaff and beyond, we sweep chimneys and service fireplaces and stoves. Don't see your town? We still come to you."
        visual="stone"
        crumbs={[{ name: "Service Areas", href: "/service-areas" }]}
        actions={<EstimateButton label="Book a chimney sweep" service="chimney-sweep" />}
      />
      <section className="container-x pb-20">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {locations.map((l, i) => (
            <Reveal as="li" key={l.slug} delay={i * 0.05}>
              <Link href={`/service-areas/${l.slug}`} className="card group block h-full p-8 transition hover:border-copper/50">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stone">{l.county}</p>
                <h2 className="mt-3 font-display text-3xl font-bold">{l.name}, AZ</h2>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-stone-light">{l.intro}</p>
                <span className="mt-5 inline-block text-sm font-semibold text-flame">Chimney sweep in {l.name} →</span>
              </Link>
            </Reveal>
          ))}
        </ul>
        <p className="mt-12 max-w-3xl text-stone-light">
          We also serve nearby communities including {otherCommunities.join(", ")}. Not sure if you&apos;re in our area? <Link href="/contact" className="text-copper-light underline">Ask us</Link>.
        </p>
      </section>
      <CtaBand />
    </>
  );
}
