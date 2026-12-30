import Link from "next/link";
import Logo from "./Logo";
import ContactDetails from "./ContactDetails";
import { serviceNav, installPages, site } from "@/lib/site";
import { locations } from "@/lib/locations";

export default function Footer() {
  return (
    <footer className="relative mt-0 overflow-hidden border-t border-white/[0.06] bg-coal pb-28 pt-20 lg:pb-12">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[900px] -translate-x-1/2 rounded-full bg-ember/10 blur-3xl" />
      <div className="container-x relative grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1fr]">
        <div>
          <Logo variant="footer" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-stone-light">
            Chimney sweeps, fireplace service and repair, sun tunnels, windows and doors across Arizona. Based in Chino Valley. Warmth and light, done right.
          </p>
          <ContactDetails className="mt-7" />
        </div>
        <div>
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-copper-light">Service</h2>
          <ul className="mt-5 space-y-2.5 text-sm">
            {serviceNav.map((n) => (
              <li key={n.href}><Link className="text-stone-light transition hover:text-cream" href={n.href}>{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-copper-light">Installs</h2>
          <ul className="mt-5 space-y-2.5 text-sm">
            {installPages.map((n) => (
              <li key={n.href}><Link className="text-stone-light transition hover:text-cream" href={n.href}>{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-copper-light">Company</h2>
          <ul className="mt-5 space-y-2.5 text-sm">
            {[
              ["About Us", "/about"],
              ["Contact & Estimates", "/contact"],
              ["Google Reviews", site.reviews.url],
              ["Privacy Policy", "/privacy"],
            ].map(([l, h]) => (
              <li key={h}><Link className="text-stone-light transition hover:text-cream" href={h}>{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-copper-light">Service areas</h2>
          <ul className="mt-5 space-y-2.5 text-sm">
            {locations.map((l) => (
              <li key={l.slug}><Link className="text-stone-light transition hover:text-cream" href={`/service-areas/${l.slug}`}>{l.name}, AZ</Link></li>
            ))}
            <li><Link className="text-stone-light transition hover:text-cream" href="/service-areas">All service areas</Link></li>
          </ul>
        </div>
      </div>
      <div className="container-x relative mt-16">
        <div className="hairline" />
        <div className="mt-6 flex flex-col justify-between gap-3 text-xs text-stone sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name} · AZ ROC 348790 · Licensed, bonded &amp; insured. Sister company of <a className="underline hover:text-cream" href={site.sister.url}>{site.sister.name}</a></p>
          <p>Brand names are trademarks of their respective owners.</p>
        </div>
      </div>
    </footer>
  );
}
