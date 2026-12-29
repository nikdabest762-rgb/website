import { pageMeta } from "@/lib/meta";
import { site } from "@/lib/site";
import PageHero from "@/components/sections/PageHero";
import Reveal from "@/components/ui/Reveal";
import EstimateButton from "@/components/ui/EstimateButton";
import CtaBand from "@/components/ui/CtaBand";

export const metadata = pageMeta({
  title: "About Upper Edgee | Chino Valley Chimney Sweep & Fireplace Service",
  description:
    "Upper Edgee is a family-run, licensed Arizona chimney sweep and fireplace service company based in Chino Valley. AZ ROC 348790. Fair prices, quality work, no surprises.",
  path: "/about",
});

const values = [
  { t: "Fair prices", b: "Honest quotes up front and no surprises on the bill. If something doesn't need fixing, we'll tell you." },
  { t: "Quality work", b: "Every job done right the first time, whether it's a chimney sweep, a pilot repair or a new gas insert." },
  { t: "Respect for your home", b: "Drop cloths, HEPA vacuums and a crew that leaves your home the way we found it." },
  { t: "You're family", b: "You're not a ticket number. We stay in touch, remind you when service is due, and every 5th cleaning is on us." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Upper Edgee"
        title="You're not a ticket number. You're family."
        intro="Upper Edgee is a family-run home services company based in Chino Valley, Arizona. We sweep chimneys, service and repair fireplaces and stoves, and install fireplaces, sun tunnels, windows and doors across the state."
        visual="chimney"
        crumbs={[{ name: "About Us", href: "/about" }]}
        actions={<EstimateButton label="Book a service today" />}
      />

      <section className="container-x grid gap-16 py-20 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <p className="eyebrow">Our goal</p>
          <h2 className="h-section mt-5">Arizona&apos;s number one fireplace company, one home at a time.</h2>
        </Reveal>
        <Reveal delay={0.1} className="space-y-6 text-[17px] leading-relaxed text-stone-light">
          <p>
            We started Upper Edgee to be the kind of company we&apos;d want to call ourselves: one that shows up when it says it will, gives you a straight answer and a fair price, and does the work right the first time.
          </p>
          <p>
            Most of what we do is keeping fireplaces safe and working: chimney sweeps, chimney inspections, fireplace repair, gas fireplace service and wood and pellet stove cleaning. When it&apos;s time for something new, we install gas fireplaces, inserts, electric fireplaces and stoves, plus VELUX sun tunnels, windows and doors.
          </p>
          <p>
            Co-owner Nik and the crew bring 15 years of combined experience. We&apos;re licensed, bonded and insured (Arizona ROC 348790, licensed since 2023), and we&apos;re open 7 days a week from 6 AM to 6 PM.
          </p>
        </Reveal>
      </section>

      <section className="border-y border-white/[0.05] bg-coal/60 py-24">
        <div className="container-x">
          <p className="eyebrow">How we work</p>
          <h2 className="h-section mt-5">What you can expect from us</h2>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal as="li" key={v.t} delay={i * 0.06} className="card p-8">
                <span className="font-display text-4xl font-bold text-copper/70">0{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold">{v.t}</h3>
                <p className="mt-2 leading-relaxed text-stone-light">{v.b}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x grid items-center gap-14 py-24 lg:grid-cols-2">
        <Reveal>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-white/[0.07] bg-[radial-gradient(60%_70%_at_50%_60%,rgba(168,67,42,.75),rgba(70,32,28,.5)_60%,transparent)]">
            <img src="/brand/gilly.webp" alt="Gilly the Kid, a cartoon Gila monster in a cowboy hat and red bandana, roasting a marshmallow by a campfire" width={940} height={841} loading="lazy" className="absolute inset-0 h-full w-full object-contain p-4" />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="eyebrow">Meet {site.mascot.fullName}</p>
          <h2 className="h-section mt-5">The fastest claws in Arizona.</h2>
          <p className="mt-5 leading-relaxed text-stone-light">
            {site.mascot.name} is our shop mascot, a gunslinging Gila monster who never strays far from a good fire. Find him by the campfire on the home page, stoke the flames and see if he can hit all three cans.
          </p>
          <p className="mt-5 leading-relaxed text-stone-light">
            Upper Edgee is also the licensed contractor behind our sister fireplace company,{" "}
            <a href={site.sister.url} className="text-copper-light underline underline-offset-2" rel="noopener">{site.sister.name}</a>.
          </p>
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}
