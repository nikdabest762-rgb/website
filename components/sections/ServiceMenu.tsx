import Link from "next/link";
import SunTunnel3D from "@/components/daylight/SunTunnel3D";
import WindowDoor3D from "@/components/daylight/WindowDoor3D";
import EstimateButton from "@/components/ui/EstimateButton";
import { installNav, serviceNav } from "@/lib/site";

const allServices = [...serviceNav, ...installNav];

/** Home page service categories. Labels and descriptions come from lib/site.ts. */
const categories: { title: string; quote?: string; hrefs: string[] }[] = [
  { title: "Chimney sweeps & inspections", quote: "chimney-sweep", hrefs: ["/chimney-sweep", "/chimney-inspection", "/fireplace-maintenance"] },
  { title: "Fireplace & stove repair", quote: "fireplace-repair", hrefs: ["/fireplace-repair", "/gas-fireplace-service", "/wood-pellet-stove-service"] },
  {
    title: "Fireplace & insert installation",
    quote: "fireplace-installation",
    hrefs: [
      "/fireplace-installation",
      "/gas-fireplace-installation",
      "/wood-fireplace-installation",
      "/fireplace-insert-installation",
      "/gas-insert-installation",
      "/electric-fireplaces",
      "/outdoor-fireplaces-firepits",
    ],
  },
  { title: "Wood & pellet stove installation", quote: "wood-stove-installation", hrefs: ["/wood-stove-installation", "/wood-cookstoves", "/pellet-stove-installation"] },
  { title: "Sun tunnels, windows & doors", hrefs: ["/sun-tunnels", "/windows-doors"] },
];

/** Tap-to-open list. Uses <details>, so the links stay in the page for Google and work without JavaScript. */
export default function ServiceMenu({ className = "" }: { className?: string }) {
  return (
    <div className={`grid gap-3 ${className}`}>
      {categories.map((c) => {
        const items = allServices.filter((s) => c.hrefs.includes(s.href));
        return (
          <details key={c.title} name="service-menu" className="card group [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-5 transition hover:text-flame sm:px-7">
              <h3 className="font-display text-xl font-bold sm:text-2xl">{c.title}</h3>
              <span className="flex shrink-0 items-center gap-4">
                <span className="hidden text-sm text-stone-light sm:inline">{items.length} services</span>
                <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-full border border-white/15 text-copper-light transition group-open:rotate-45 group-open:border-copper">+</span>
              </span>
            </summary>
            {c.hrefs.includes("/sun-tunnels") && (
              <div className="grid gap-4 border-t border-white/[0.07] p-4 sm:p-6 lg:grid-cols-2">
                <SunTunnel3D />
                <WindowDoor3D />
              </div>
            )}
            <ul className="grid gap-3 border-t border-white/[0.07] p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
              {items.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="group/link flex h-full items-center justify-between gap-4 rounded-xl border border-white/[0.07] bg-ink/50 px-5 py-4 transition hover:border-copper/50">
                    <span>
                      <span className="block font-display text-lg font-bold">{s.label}</span>
                      <span className="text-sm text-stone-light">{s.description}</span>
                    </span>
                    <span aria-hidden="true" className="text-flame transition group-hover/link:translate-x-1">→</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="px-4 pb-5 sm:px-6 sm:pb-6">
              <EstimateButton service={c.quote} label="Get an estimate now" />
            </div>
          </details>
        );
      })}
    </div>
  );
}
