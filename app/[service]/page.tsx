import Link from "next/link";
import { notFound } from "next/navigation";
import { services, getService, defaultProcess } from "@/lib/services";
import { hhtBrands, windowBrands, doorBrands, brandCategories, type BrandCategory } from "@/lib/brands";
import { serviceNav } from "@/lib/site";
import { locations } from "@/lib/locations";
import { pageMeta } from "@/lib/meta";
import { serviceSchema } from "@/lib/schema";
import PageHero from "@/components/sections/PageHero";
import ServiceCards from "@/components/sections/ServiceCards";
import Process from "@/components/sections/Process";
import Faq from "@/components/ui/Faq";
import JsonLd from "@/components/ui/JsonLd";
import Reveal from "@/components/ui/Reveal";
import EstimateButton from "@/components/ui/EstimateButton";
import CallButton from "@/components/ui/CallButton";
import FireplaceVisual from "@/components/visuals/FireplaceVisual";
import DraftDemo from "@/components/chimney/DraftDemo";
import SunTunnel3D from "@/components/daylight/SunTunnel3D";
import WindowDoor3D from "@/components/daylight/WindowDoor3D";
import CookstoveBrands from "@/components/sections/CookstoveBrands";
import BrandModels from "@/components/sections/BrandModels";
import { productLines } from "@/lib/products";
import DesertCampfire from "@/components/campfire/DesertCampfire";

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ service: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ service: string }> }) {
  const s = getService((await params).service);
  if (!s) return {};
  return pageMeta({ title: s.seoTitle, description: s.seoDescription, path: `/${s.slug}` });
}

export default async function ServicePage({ params }: { params: Promise<{ service: string }> }) {
  const s = getService((await params).service);
  if (!s) notFound();
  const kind = s.formVariant ?? "estimate";
  const brandCat = s.brandCategory as BrandCategory | undefined;
  const line = productLines[s.slug];
  const catBrands = brandCat && !line ? hhtBrands.filter((b) => b.categories.includes(brandCat)) : [];
  const isService = serviceNav.some((n) => n.href === `/${s.slug}`);
  const isDaylight = s.slug === "sun-tunnels" || s.slug === "windows-doors";
  const catLabel = brandCategories.find((c) => c.id === brandCat)?.label;

  return (
    <>
      <JsonLd data={serviceSchema({ name: s.navLabel, description: s.seoDescription, path: `/${s.slug}`, serviceType: s.serviceType })} />
      <PageHero
        eyebrow={s.eyebrow}
        title={s.h1}
        intro={s.intro}
        visual={s.visual}
        aside={s.slug === "sun-tunnels" ? <SunTunnel3D /> : s.slug === "windows-doors" ? <WindowDoor3D /> : s.slug === "wood-cookstoves" ? <img src="/stoves/la-nordica-rosa-l-kitchen.webp" alt="La Nordica Rosa L wood cookstove in a kitchen, with a fire on the left, a baking oven on the right and black flue pipe going up the wall" width={1400} height={1190} fetchPriority="high" className="aspect-[4/3.4] w-full rounded-[28px] border border-white/[0.07] object-cover shadow-2xl shadow-black/60" /> : undefined}
        crumbs={[{ name: isService ? "Chimney & Fireplace Service" : "Installs", href: isService ? "/chimney-sweep" : "/fireplace-installation" }, { name: s.navLabel, href: `/${s.slug}` }].filter((c, i, a) => i === a.length - 1 || c.href !== a[a.length - 1].href)}
        actions={
          <>
            <EstimateButton service={s.slug} label={kind === "service" ? s.ctaTitle : "Get a free estimate"} />
            <CallButton />
          </>
        }
      />

      {/* highlights */}
      <section className="container-x py-12">
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-4">
          {s.highlights.map((h, i) => (
            <Reveal as="li" key={h.title} delay={i * 0.06} className="bg-coal p-7">
              <span aria-hidden="true" className="block h-0.5 w-8 bg-gradient-to-r from-flame to-ember" />
              <h2 className="mt-5 text-base font-semibold">{h.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-light">{h.body}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      {line && <BrandModels line={line} service={s.slug} />}

      {(s.slug === "chimney-sweep" || s.slug === "chimney-inspection" || s.slug === "fireplace-repair") && (
        <section className="container-x py-12">
          <p className="eyebrow">See it for yourself</p>
          <h2 className="h-section mt-5">Dirty chimney vs. clean chimney</h2>
          <DraftDemo className="mt-10" />
        </section>
      )}
      {s.slug === "wood-cookstoves" && <CookstoveBrands />}
      {s.slug === "outdoor-fireplaces-firepits" && (
        <section className="container-x py-12">
          <p className="eyebrow">Fire pit night</p>
          <h2 className="h-section mt-5">Light it up and see who shows up.</h2>
          <DesertCampfire className="mt-10" />
        </section>
      )}

      {/* story + options */}
      <section className="container-x grid gap-16 py-20 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <p className="eyebrow">Why it matters</p>
          <h2 className="h-section mt-5">{s.story.title}</h2>
          {s.story.paragraphs.map((p) => (
            <p key={p.slice(0, 20)} className="mt-6 text-[17px] leading-relaxed text-stone-light">{p}</p>
          ))}
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display text-2xl font-bold">{s.options.title}</h2>
          <ul className="mt-6 divide-y divide-white/[0.07] border-y border-white/[0.07]">
            {s.options.items.map((o) => (
              <li key={o.name} className="grid gap-1 py-5 sm:grid-cols-[200px_1fr] sm:gap-6">
                <h3 className="font-semibold text-cream">{o.name}</h3>
                <p className="text-sm leading-relaxed text-stone-light">{o.body}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* process */}
      <section className="border-y border-white/[0.05] bg-coal/60 py-24">
        <div className="container-x">
          <Process steps={s.process ?? defaultProcess} title={kind === "service" ? "How a service visit works" : "How an install works"} />
        </div>
      </section>

      {/* Arizona */}
      <section className="container-x grid items-center gap-14 py-24 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <FireplaceVisual variant={isDaylight ? s.visual : s.visual === "outdoor" ? "stone" : "outdoor"} toggle={!isDaylight} embers={!isDaylight} lite className="aspect-[5/4] w-full rounded-[28px] border border-white/[0.07]" />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="eyebrow">Local know-how</p>
          <h2 className="h-section mt-5">{s.arizona.title}</h2>
          <ul className="mt-8 space-y-6">
            {s.arizona.points.map((p) => (
              <li key={p.title} className="flex gap-4">
                <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-ember" />
                <div>
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-stone-light">{p.body}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-stone">
            Serving{" "}
            {locations.map((l, i) => (
              <span key={l.slug}>
                <Link className="text-copper-light underline-offset-2 hover:underline" href={`/service-areas/${l.slug}`}>{l.name}</Link>
                {i < locations.length - 1 ? ", " : ""}
              </span>
            ))}{" "}
            and surrounding communities.
          </p>
        </Reveal>
      </section>

      {/* brands */}
      {catBrands.length > 0 && (
        <section className="container-x pb-10">
          <div className="card p-8 sm:p-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Brands</p>
                <h2 className="mt-4 font-display text-2xl font-bold sm:text-3xl">{catLabel?.replace(/s$/, "")} brands we install & service</h2>
              </div>
            </div>
            <ul className="mt-7 flex flex-wrap gap-2.5">
              {catBrands.map((b) => (
                <li key={b.slug}>
                  <span className="inline-block rounded-full border border-white/10 bg-ink/50 px-4 py-2 text-sm text-stone-light">
                    {b.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {s.slug === "windows-doors" && (
        <section className="container-x pb-10">
          <div className="card p-8 sm:p-10">
            <p className="eyebrow">Manufacturers</p>
            <h2 className="mt-4 font-display text-2xl font-bold sm:text-3xl">Have a brand in mind? Ask us about it.</h2>
            <div className="mt-8 grid gap-8 lg:grid-cols-2">
              {([["Windows", windowBrands], ["Doors", doorBrands]] as const).map(([title, names]) => (
                <div key={title}>
                  <h3 className="font-display text-xl font-bold">{title}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2.5">
                    {names.map((n) => (
                      <li key={n} className="rounded-full border border-white/10 bg-ink/50 px-4 py-2 text-sm text-stone-light">{n}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ + form */}
      <section className="container-x grid gap-16 py-24 lg:grid-cols-[1fr_1fr]">
        <Faq faqs={s.faqs} />
        <div id="estimate" className="card scroll-mt-28 p-7 sm:p-10">
          <p className="eyebrow">{kind === "service" ? "Book service" : "Free estimate"}</p>
          <h2 className="mt-4 font-display text-3xl font-bold">{s.ctaTitle}</h2>
          <p className="mb-8 mt-3 text-sm text-stone-light">Call or text (928) 463-1826, or send us a request and we'll get back to you to set a time.</p>
          <EstimateButton service={s.slug} label="Get an estimate now" />
        </div>
      </section>

      {/* related */}
      <section className="container-x pb-28">
        <h2 className="font-display text-2xl font-bold sm:text-3xl">Related services</h2>
        <div className="mt-8">
          <ServiceCards slugs={s.related} />
        </div>
      </section>
    </>
  );
}
