import Link from "next/link";
import { notFound } from "next/navigation";
import { locations, getLocation } from "@/lib/locations";
import { pageMeta } from "@/lib/meta";
import { serviceSchema } from "@/lib/schema";
import PageHero from "@/components/sections/PageHero";
import LazyFireplace from "@/components/fireplace/LazyFireplace";
import ServiceCards from "@/components/sections/ServiceCards";
import Reveal from "@/components/ui/Reveal";
import EstimateButton from "@/components/ui/EstimateButton";
import CallButton from "@/components/ui/CallButton";
import JsonLd from "@/components/ui/JsonLd";

export const dynamicParams = false;
export function generateStaticParams() {
  return locations.map((l) => ({ city: l.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ city: string }> }) {
  const l = getLocation((await params).city);
  if (!l) return {};
  return pageMeta({ title: l.seoTitle, description: l.seoDescription, path: `/service-areas/${l.slug}` });
}

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const l = getLocation((await params).city);
  if (!l) notFound();
  return (
    <>
      <JsonLd data={serviceSchema({ name: `Chimney sweep & fireplace service in ${l.name}, AZ`, description: l.seoDescription, path: `/service-areas/${l.slug}`, serviceType: "Chimney sweeping", area: [`${l.name}, AZ`] })} />
      <PageHero
        eyebrow={`${l.name} · ${l.county}`}
        title={l.h1}
        intro={l.intro}
        aside={<LazyFireplace className="h-[620px] w-full min-w-0 sm:h-[640px]" />}
        crumbs={[{ name: "Service Areas", href: "/service-areas" }, { name: l.name, href: `/service-areas/${l.slug}` }]}
        actions={<><EstimateButton label="Book a service today" /><CallButton /></>}
      />
      <section className="container-x py-16">
        <h2 className="h-section">What matters for {l.name} homes</h2>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {l.notes.map((n, i) => (
            <Reveal as="li" key={n.title} delay={i * 0.06} className="card p-7">
              <span aria-hidden="true" className="block h-0.5 w-8 bg-gradient-to-r from-flame to-ember" />
              <h3 className="mt-5 text-lg font-semibold">{n.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-light">{n.body}</p>
            </Reveal>
          ))}
        </ul>
      </section>
      <section className="container-x py-16">
        <h2 className="font-display text-2xl font-bold sm:text-3xl">Popular in {l.name}</h2>
        <div className="mt-8">
          <ServiceCards slugs={l.popular} />
        </div>
      </section>
      <section className="container-x grid gap-12 py-20 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="h-section">Chimney sweeps serving {l.name}</h2>
          <p className="mt-5 leading-relaxed text-stone-light">
            Call or text (928) 463-1826, 7 days a week from 6 AM to 6 PM, or send us a request and we&apos;ll get back to you to set a time. Every 5th cleaning is on us.
          </p>
          <p className="mt-8 text-sm text-stone">
            Nearby:{" "}
            {l.nearby.map((s, i) => {
              const n = getLocation(s)!;
              return (
                <span key={s}>
                  <Link href={`/service-areas/${s}`} className="text-copper-light hover:underline">{n.name}</Link>
                  {i < l.nearby.length - 1 ? ", " : ""}
                </span>
              );
            })}
          </p>
        </div>
        <div id="estimate" className="card scroll-mt-28 p-7 sm:p-10">
          <h2 className="font-display text-3xl font-bold">Need a quote in {l.name}?</h2>
          <p className="mb-8 mt-3 text-sm text-stone-light">Tell us what you need and we&apos;ll get back to you with an honest price.</p>
          <EstimateButton label="Get an estimate now" />
        </div>
      </section>
    </>
  );
}
