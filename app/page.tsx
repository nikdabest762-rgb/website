import Link from "next/link";
import { pageMeta } from "@/lib/meta";
import { site, installNav } from "@/lib/site";
import { hhtBrands } from "@/lib/brands";
import { locations, otherCommunities } from "@/lib/locations";
import { defaultProcess, type Faq as FaqT } from "@/lib/services";
import LazyMascot from "@/components/mascot/LazyMascot";
import LazyFireplace from "@/components/fireplace/LazyFireplace";
import { fireplaceParts } from "@/lib/fireplaceParts";
import Embers from "@/components/visuals/Embers";
import DraftDemo from "@/components/chimney/DraftDemo";
import DesertCampfire from "@/components/campfire/DesertCampfire";
import ServiceCards from "@/components/sections/ServiceCards";
import Process from "@/components/sections/Process";
import Reveal from "@/components/ui/Reveal";
import EstimateButton from "@/components/ui/EstimateButton";
import CallButton from "@/components/ui/CallButton";
import Faq from "@/components/ui/Faq";
import LeadForm from "@/components/forms/LeadForm";
import ContactDetails from "@/components/ui/ContactDetails";

export const metadata = pageMeta({
  title: "Chimney Sweep & Fireplace Repair in Prescott, Chino Valley & Arizona | Upper Edgee",
  description:
    "Licensed chimney sweep and fireplace service company in Chino Valley, AZ. Chimney cleaning, chimney inspections, fireplace and gas fireplace repair, stove service and gas inserts across Prescott, Prescott Valley, Flagstaff, Sedona and all of Arizona. Call (928) 463-1826.",
  path: "/",
});

const homeFaqs: FaqT[] = [
  { q: "How often should my chimney be swept?", a: "The fire-safety standard NFPA 211 calls for a chimney inspection every year and a cleaning whenever it's needed. If you burn wood through the winter, plan on a sweep every year, and more often if you burn a lot of pine." },
  { q: "Which areas do you serve?", a: `All of Arizona. We're based in Chino Valley and regularly work in Prescott, Prescott Valley, Dewey-Humboldt, the Verde Valley, Sedona and Flagstaff. Also ${otherCommunities.slice(0, 8).join(", ")} and more. Don't see your town? We still come to you.` },
  { q: "Are you licensed and insured?", a: "Yes. Upper Edgee is licensed, bonded and insured, Arizona ROC 348790." },
  { q: "Do you service gas fireplaces too?", a: "Yes. We clean, tune up and repair gas fireplaces, gas inserts and gas stoves, natural gas or propane, including pilot, ignition, remote and fan problems." },
  { q: "Which fireplace brands do you work with?", a: "The Hearth & Home Technologies family, including Heat & Glo, Heatilator, Majestic, Quadra-Fire, Harman and Vermont Castings, plus SimpliFire, Monessen and Stellar, and most other major brands for service." },
  { q: "When can I reach you?", a: "7 days a week, 6 AM to 6 PM. Call or text (928) 463-1826, or send the form any time." },
];

const sweepSigns = [
  "Smoke drifts into the room when the fire is going.",
  "A strong campfire smell, especially on hot or humid days.",
  "Fires are hard to start or won't burn well.",
  "Black, flaky soot or a tar-like glaze on the damper or firebox.",
  "Debris or nesting material falling into the firebox.",
  "It's been more than a year since your last sweep.",
];

const projects = [
  { src: "/photos/wood-stove-brick-hearth.jpg", alt: "Black freestanding wood stove on a curved brick corner hearth with brick walls", caption: "Wood stove on a curved brick hearth" },
  { src: "/photos/tile-linear-fireplace.jpg", alt: "Linear gas fireplace in a floor-to-ceiling tile wall", caption: "Linear fireplace, floor-to-ceiling tile" },
  { src: "/photos/stone-fireplace.jpg", alt: "Stacked stone fireplace with a reclaimed-wood mantel", caption: "Stacked stone and a reclaimed-wood mantel" },
  { src: "/photos/chimney-red-rocks.jpg", alt: "Chimney service on a rooftop with a red-rock view", caption: "Chimney service with a red-rock view" },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate min-h-[100svh] overflow-hidden pt-[76px]">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_62%,rgba(255,106,31,.18),transparent_70%)]" />
          <div className="absolute bottom-0 left-0 right-0 h-[45%] bg-[radial-gradient(60%_100%_at_50%_100%,rgba(194,122,69,.18),transparent_70%)]" />
          <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.6)_1px,transparent_1px)] [background-size:120px_120px] [mask-image:radial-gradient(70%_60%_at_50%_40%,black,transparent)]" />
          <Embers count={36} />
        </div>
        <div className="container-x flex flex-col items-center pb-14 pt-8 text-center sm:pt-12">
          <Reveal className="relative z-10 flex flex-col items-center">
            <p className="eyebrow">Chimney sweeps · fireplace service · Arizona</p>
            <h1 className="h-display mt-5 max-w-5xl text-[2.6rem] sm:text-6xl xl:text-[4.6rem]">
              Chimney sweeps &amp; fireplace service, <em className="text-ember-grad not-italic">done right.</em>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-stone-light">
              Chimney cleaning, chimney inspections, fireplace and gas fireplace repair, and stove service from Chino Valley to Prescott, Flagstaff, Sedona and all of Arizona. Fair prices. Quality work. No surprises.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <EstimateButton label="Book a chimney sweep" service="chimney-sweep" />
              <CallButton />
            </div>
          </Reveal>
          <LazyFireplace className="mt-10 h-[620px] w-full max-w-6xl text-left sm:h-[640px] lg:h-[680px]" />
          <details className="group mt-4 w-full max-w-6xl text-left">
            <summary className="mx-auto flex w-fit cursor-pointer list-none items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-stone-light transition hover:border-copper hover:text-cream">
              How your fireplace works, part by part
              <span aria-hidden="true" className="transition group-open:rotate-180">⌄</span>
            </summary>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {fireplaceParts.map((p, i) => (
                <article key={p.id} className="card p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-copper-light">
                    {i + 1}. {p.tagline}
                  </p>
                  <h2 className="mt-2 font-display font-bold text-xl text-cream">{p.name}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-stone-light">{p.what}</p>
                  <p className="mt-3 text-sm text-cream/85">
                    <span className="font-semibold text-copper-light">Tip: </span>
                    {p.tip}
                  </p>
                </article>
              ))}
            </div>
            <p className="mt-4 text-center text-xs text-stone">
              General information only. Models differ, so follow your owner&apos;s manual and leave gas work to a qualified technician.
            </p>
          </details>
          <ul className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-stone">
            {["AZ ROC 348790 · Licensed, bonded & insured", `${site.reviews.rating} on Google · ${site.reviews.count} reviews`, "Open 7 days · 6 AM – 6 PM", "Every 5th cleaning free"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-copper" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* BRAND MARQUEE */}
      <section aria-label="Brands we install and service" className="border-y border-white/[0.06] bg-coal/70 py-6">
        <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
          <ul className="flex w-max animate-marquee gap-12 whitespace-nowrap pr-12">
            {[...hhtBrands, ...hhtBrands, ...hhtBrands].map((b, i) => (
              <li key={b.slug + i} aria-hidden={i >= hhtBrands.length} className="font-display text-xl font-bold text-stone-light/80">
                {b.name}
                <span aria-hidden="true" className="ml-12 text-copper/60">✦</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SERVICES */}
      <section className="container-x py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <p className="eyebrow">Chimney &amp; fireplace services</p>
            <h2 className="h-section mt-5 max-w-2xl">What can we help with?</h2>
            <p className="mt-4 max-w-xl text-stone-light">Sweeps, inspections, repairs and yearly service for every fireplace, insert and stove.</p>
          </Reveal>
          <Link href="/contact?service=chimney-sweep#estimate" className="btn-ghost">Book service</Link>
        </div>
        <div className="mt-14">
          <ServiceCards
            columns={3}
            slugs={["chimney-sweep", "chimney-inspection", "fireplace-repair", "gas-fireplace-service", "wood-pellet-stove-service", "fireplace-maintenance"]}
          />
        </div>
      </section>

      {/* INSTALLS */}
      <section className="border-t border-white/[0.05] bg-coal/40 py-28">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <p className="eyebrow">Installation services</p>
              <h2 className="h-section mt-5 max-w-2xl">Every kind of fire. Installed by the people who service it.</h2>
            </Reveal>
            <Link href="/fireplace-installation" className="btn-ghost">All installation services</Link>
          </div>
          <div className="mt-14">
            <ServiceCards
              slugs={[
                "gas-fireplace-installation",
                "wood-fireplace-installation",
                "fireplace-insert-installation",
                "wood-stove-installation",
                "pellet-stove-installation",
                "electric-fireplaces",
                "outdoor-fireplaces-firepits",
                "gas-insert-installation",
              ]}
            />
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {installNav.filter((n) => n.href === "/sun-tunnels" || n.href === "/windows-doors").map((n) => (
              <Link key={n.href} href={n.href} className="group flex items-center justify-between rounded-2xl border border-white/[0.07] bg-ink/50 px-6 py-5 transition hover:border-copper/50">
                <span>
                  <span className="block font-display text-xl font-bold">{n.label}</span>
                  <span className="text-xs text-stone">{n.description}</span>
                </span>
                <span aria-hidden="true" className="text-flame transition group-hover:translate-x-1">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CHIMNEY DRAFT DEMO */}
      <section className="relative overflow-hidden border-y border-white/[0.05] bg-coal/60 py-28">
        <div className="container-x">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">How a chimney drafts</p>
            <h2 className="h-section mt-5">Smoke in the room? Your chimney needs a sweep.</h2>
            <p className="mt-6 text-[17px] leading-relaxed text-stone-light">
              A clean chimney pulls smoke up and out. That pull is called draft. Creosote and debris choke the flue, the draft goes weak, and smoke spills back into your home. Creosote is also what fuels chimney fires.
            </p>
          </Reveal>
          <DraftDemo className="mt-12" />
          <div className="mt-10 flex flex-wrap gap-3">
            <EstimateButton label="Book a chimney sweep" service="chimney-sweep" />
            <Link href="/chimney-sweep" className="btn-ghost">About our chimney sweeps</Link>
          </div>
        </div>
      </section>

      {/* MEET SPIKEY */}
      <section aria-labelledby="spikey-h" className="relative isolate overflow-hidden py-24">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(50%_55%_at_50%_55%,rgba(255,106,31,.14),transparent_70%)]" />
        <div className="container-x flex flex-col items-center text-center">
          <Reveal className="flex flex-col items-center">
            <p className="eyebrow">Meet {site.mascot.name}</p>
            <h2 id="spikey-h" className="h-section mt-5">Hot-headed. Always cool.</h2>
            <p className="mt-4 max-w-lg text-stone-light">Say hi to Spikey, our flaming, dancing cactus in shades. He plays with fire so you don&apos;t have to. Water him, turn up the heat, give him a hat or get him dancing.</p>
          </Reveal>
          <div className="relative mt-6 h-[560px] w-full max-w-[640px] sm:h-[640px]">
            <div aria-hidden="true" className="absolute bottom-[22%] left-1/2 h-24 w-[60%] -translate-x-1/2 rounded-[50%] bg-ember/25 blur-3xl" />
            <LazyMascot className="h-full w-full" />
          </div>
        </div>
      </section>

      {/* DESERT CAMPFIRE */}
      <section aria-labelledby="campfire-h" className="border-t border-white/[0.05] py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Fire pit night</p>
            <h2 id="campfire-h" className="h-section mt-5">Light it up and the whole desert comes to hang out.</h2>
            <p className="mt-4 text-stone-light">Tap to light the fire pit and see who pulls up a seat. Want one of your own? We install <Link href="/outdoor-fireplaces-firepits" className="text-copper-light underline underline-offset-2">outdoor fireplaces and fire pits</Link> too.</p>
          </Reveal>
          <DesertCampfire className="mt-10" />
        </div>
      </section>

      {/* PROJECTS */}
      <section className="border-y border-white/[0.05] bg-coal/60 py-28">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">Our work</p>
            <h2 className="h-section mt-5">Real homes. Real fire.</h2>
          </Reveal>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {projects.map((p, i) => (
              <Reveal as="li" key={p.src} delay={i * 0.06} className="card overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.src} alt={p.alt} loading="lazy" className="aspect-[4/5] w-full object-cover" />
                <p className="p-5 text-sm font-semibold text-cream">{p.caption}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* PROCESS */}
      <section className="container-x py-28">
        <Process steps={defaultProcess} title="Easy from start to finish." />
      </section>

      {/* WHY + REVIEWS */}
      <section className="relative overflow-hidden border-y border-white/[0.05] py-28">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_20%_50%,rgba(194,122,69,.12),transparent_70%)]" />
        <div className="container-x grid gap-14 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <p className="eyebrow">Why Upper Edgee</p>
            <h2 className="h-section mt-5">You&apos;re not a ticket number. You&apos;re family.</h2>
            <p className="mt-6 leading-relaxed text-stone-light">
              Our goal is to become Arizona&apos;s number one fireplace company, and we&apos;re getting there one home at a time: quality work, reasonable prices, and customers we treat like family.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                ["Fair prices", "Honest quotes and no surprises on the bill."],
                ["Quality work", "Every job done right the first time."],
                ["Licensed, bonded, insured", "Arizona ROC 348790, licensed since 2023."],
                ["Every 5th cleaning free", "Our thank-you for keeping your chimney on schedule."],
              ].map(([t, b]) => (
                <li key={t} className="rounded-xl border border-white/[0.07] bg-ink/40 p-5">
                  <h3 className="text-sm font-semibold">{t}</h3>
                  <p className="mt-1 text-sm text-stone-light">{b}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="card flex flex-col items-center justify-center p-10 text-center">
            <p className="font-display text-7xl font-bold text-cream">{site.reviews.rating}</p>
            <p aria-hidden="true" className="mt-2 text-2xl tracking-[0.2em] text-flame">★★★★★</p>
            <p className="mt-3 text-stone-light">{site.reviews.count} Google reviews</p>
            <p className="mx-auto mt-6 max-w-sm text-sm text-stone-light">
              Had us out? Tell Arizona how we did. A quick Google review helps your neighbors find honest help, and it means a lot to us.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href={site.reviews.url} target="_blank" rel="noopener" className="btn-ghost">Read our reviews</a>
              <a href={site.reviews.writeUrl} target="_blank" rel="noopener" className="btn-primary">Leave a review</a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SERVICE AREAS */}
      <section className="bg-coal/60 py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <p className="eyebrow">We come to you</p>
            <h2 className="h-section mt-5">Chimney sweeps from Chino Valley to every corner of Arizona.</h2>
            <p className="mt-6 leading-relaxed text-stone-light">
              Home base is Chino Valley. We sweep chimneys and service fireplaces all over the Prescott area, the Verde Valley, Sedona and Flagstaff, and travel statewide. Also: {otherCommunities.join(", ")}.
            </p>
          </Reveal>
          <ul className="grid gap-3 sm:grid-cols-2">
            {locations.map((l, i) => (
              <Reveal as="li" key={l.slug} delay={i * 0.05}>
                <Link href={`/service-areas/${l.slug}`} className="group flex items-center justify-between rounded-2xl border border-white/[0.07] bg-ink/50 px-6 py-5 transition hover:border-copper/50">
                  <span>
                    <span className="block font-display text-xl font-bold">{l.name}</span>
                    <span className="text-xs text-stone">Chimney sweep · {l.county}</span>
                  </span>
                  <span aria-hidden="true" className="text-flame transition group-hover:translate-x-1">→</span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ + ESTIMATE */}
      <section id="estimate" className="container-x grid scroll-mt-24 gap-16 py-28 lg:grid-cols-2">
        <div>
          <Faq faqs={homeFaqs} />
          <div className="card mt-12 p-7">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-copper-light">Contact</h3>
            <ContactDetails className="mt-5" />
          </div>
        </div>
        <div className="card p-7 sm:p-10">
          <p className="eyebrow">Book service · Free estimates</p>
          <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">Let&apos;s get you a quote.</h2>
          <p className="mb-8 mt-3 text-sm text-stone-light">Tell us what you need and we&apos;ll get back to you with an honest price. Prefer to talk? Call or text {site.phone?.display}, 7 days, 6 AM to 6 PM.</p>
          <LeadForm kind="estimate" service="chimney-sweep" submitLabel="Send my request" />
        </div>
      </section>
    </>
  );
}
