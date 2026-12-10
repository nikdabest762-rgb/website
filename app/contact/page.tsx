import { pageMeta } from "@/lib/meta";
import { site } from "@/lib/site";
import PageHero from "@/components/sections/PageHero";
import LeadForm from "@/components/forms/LeadForm";
import ContactDetails from "@/components/ui/ContactDetails";
import CallButton from "@/components/ui/CallButton";

export const metadata = pageMeta({
  title: "Book a Chimney Sweep or Fireplace Service | Contact Upper Edgee",
  description:
    "Book a chimney sweep, chimney inspection or fireplace repair, or get a free estimate. Call or text (928) 463-1826, 7 days a week, 6 AM – 6 PM. Serving Prescott, Chino Valley and all of Arizona.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact & booking"
        title="Let's get you a quote."
        intro="Book a chimney sweep, schedule fireplace service or ask for a free estimate. Tell us what you need and we'll get back to you with an honest price."
        crumbs={[{ name: "Contact", href: "/contact" }]}
        aside={
          <div className="card p-8">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-copper-light">Prefer to talk?</h2>
            <ContactDetails className="mt-6" />
            <div className="mt-8 flex flex-wrap gap-3">
              <CallButton />
              {site.phone && (
                <a href={`sms:${site.phone.tel}`} className="btn-ghost">
                  Text us
                </a>
              )}
            </div>
          </div>
        }
      />

      <section className="container-x grid gap-8 pb-24 lg:grid-cols-[1.4fr_1fr]">
        <div id="estimate" className="card scroll-mt-28 p-7 sm:p-10">
          <p className="eyebrow">Book service or get an estimate</p>
          <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">Send us a request</h2>
          <p className="mb-8 mt-3 text-sm text-stone-light">Chimney sweeps, inspections, fireplace and stove service, installs, sun tunnels, windows and doors.</p>
          <LeadForm kind="estimate" submitLabel="Send my request" />
        </div>
        <div className="space-y-6">
          <div className="card p-7 sm:p-8">
            <p className="eyebrow">Good to know</p>
            <ul className="mt-5 space-y-4 text-sm text-stone-light">
              <li><span className="font-semibold text-cream">Open 7 days.</span> Call or text 6 AM to 6 PM, every day.</li>
              <li><span className="font-semibold text-cream">Every 5th cleaning free.</span> Our thank-you for keeping your chimney on schedule.</li>
              <li><span className="font-semibold text-cream">Licensed, bonded & insured.</span> Arizona ROC 348790.</li>
              <li><span className="font-semibold text-cream">We come to you.</span> Based in Chino Valley, serving all of Arizona.</li>
            </ul>
          </div>
          <div className="card border-red-400/20 p-7 sm:p-8">
            <p className="eyebrow">Safety first</p>
            <p className="mt-4 text-sm text-stone-light">
              If you smell gas, leave the house and call your gas company or 911 from outside. If you think you&apos;ve had a chimney fire, stop using the fireplace and call 911, then call us for an inspection.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
