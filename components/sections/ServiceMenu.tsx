import Link from "next/link";
import SunTunnel3D from "@/components/daylight/SunTunnel3D";
import WindowDoor3D from "@/components/daylight/WindowDoor3D";
import EstimateButton from "@/components/ui/EstimateButton";

/** Home page main categories. Each one opens its own full page. */
const categories: { title: string; note: string; href: string; photo: string }[] = [
  { title: "Gas fireplace installation", note: "Fireplaces and inserts", href: "/gas-fireplace-installation", photo: "/products/heat-glo-6k.webp" },
  { title: "Wood burning installation", note: "Stoves, inserts and fireplaces", href: "/wood-fireplace-installation", photo: "/products/heat-glo-northstar.webp" },
  { title: "Pellet stove installation", note: "Steady, automatic heat", href: "/pellet-stove-installation", photo: "/products/harman-absolute43.webp" },
  { title: "Electric fireplace installation", note: "No chimney or gas line", href: "/electric-fireplaces", photo: "/products/simplifire-allusion-platinum.webp" },
  { title: "Outdoor fireplaces & fire pits", note: "Patios and courtyards", href: "/outdoor-fireplaces-firepits", photo: "/products/hpc-sedona-std.webp" },
  { title: "Saunas", note: "Barrel, cabin, indoor and custom", href: "/saunas", photo: "/saunas/almost-heaven-pinnacle.webp" },
  { title: "Chimney sweep & inspection", note: "Yearly cleaning and safety check", href: "/chimney-sweep", photo: "/photos/chimney-red-rocks.jpg" },
  { title: "Fireplace & stove repair", note: "Gas, wood and pellet", href: "/fireplace-repair", photo: "/photos/stone-fireplace.jpg" },
];

const daylight = [
  { label: "Sun Tunnels", href: "/sun-tunnels", note: "VELUX daylight for dark rooms" },
  { label: "Windows & Doors", href: "/windows-doors", note: "Replacement windows & door installs" },
];

export default function ServiceMenu({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <ul className="flex flex-wrap justify-center gap-3 sm:gap-5">
        {categories.map((c) => (
          <li key={c.href} className="w-[calc(50%-0.375rem)] sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.94rem)]">
            <Link href={c.href} className="card group flex h-full flex-col transition duration-500 hover:-translate-y-1 hover:border-copper/50">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.photo} alt="" width={640} height={480} loading="lazy" decoding="async" className="aspect-[4/3] w-full bg-white object-cover" />
              <span className="flex flex-1 flex-col p-4 sm:p-6">
                <h3 className="font-display text-lg font-bold leading-tight sm:text-xl">{c.title}</h3>
                <span className="mt-2 flex-1 text-sm text-stone-light">{c.note}</span>
                <span aria-hidden="true" className="mt-3 text-flame transition group-hover:translate-x-1">→</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {/* The two 3D demos stay on the home page, in a tap-to-open box. */}
      <details className="card group mt-5 [&_summary::-webkit-details-marker]:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-5 transition hover:text-flame sm:px-7">
          <h3 className="font-display text-xl font-bold sm:text-2xl">Sun tunnels, windows &amp; doors</h3>
          <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/15 text-copper-light transition group-open:rotate-45 group-open:border-copper">+</span>
        </summary>
        <div className="grid gap-4 border-t border-white/[0.07] p-4 sm:p-6 lg:grid-cols-2">
          <SunTunnel3D />
          <WindowDoor3D />
        </div>
        <ul className="grid gap-3 border-t border-white/[0.07] p-4 sm:grid-cols-2 sm:p-6">
          {daylight.map((s) => (
            <li key={s.href}>
              <Link href={s.href} className="group/link flex h-full items-center justify-between gap-4 rounded-xl border border-white/[0.07] bg-ink/50 px-5 py-4 transition hover:border-copper/50">
                <span>
                  <span className="block font-display text-lg font-bold">{s.label}</span>
                  <span className="text-sm text-stone-light">{s.note}</span>
                </span>
                <span aria-hidden="true" className="text-flame transition group-hover/link:translate-x-1">→</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="px-4 pb-5 sm:px-6 sm:pb-6">
          <EstimateButton label="Get an estimate now" />
        </div>
      </details>
    </div>
  );
}
