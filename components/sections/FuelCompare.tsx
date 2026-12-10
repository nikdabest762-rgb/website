"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import FlameGL from "../visuals/FlameGL";

const fuels = [
  {
    id: "gas",
    label: "Gas & propane",
    mode: "linear" as const,
    tagline: "Instant, clean, effortless.",
    bestFor: "Everyday use, modern design, TV walls, homes that want heat at the push of a button.",
    feel: "Clean, steady flame with real heat; remote, thermostat and app control.",
    upkeep: "Low — annual service recommended.",
    venting: "Direct-vent through a wall or roof. No chimney needed.",
    href: "/gas-fireplace-installation",
  },
  {
    id: "wood",
    label: "Wood",
    mode: "wood" as const,
    tagline: "The real thing.",
    bestFor: "Cabins, great rooms and anyone who loves the crackle and radiant heat of a real fire.",
    feel: "Radiant heat, crackle and scent. Modern units burn far cleaner than older open fireplaces.",
    upkeep: "Higher — firewood, ash removal and regular chimney inspection.",
    venting: "Listed chimney system through the roof or an exterior chase.",
    href: "/wood-fireplace-installation",
  },
  {
    id: "pellet",
    label: "Pellet",
    mode: "single" as const,
    tagline: "Wood heat on autopilot.",
    bestFor: "Steady, thermostatic heat with less hands-on work than a wood stove.",
    feel: "Even heat that holds a set temperature; automatic feed from a hopper.",
    upkeep: "Moderate — regular burn-pot cleaning plus annual service. Needs electricity.",
    venting: "Pellet vent, often horizontal through a wall.",
    href: "/pellet-stove-installation",
  },
  {
    id: "electric",
    label: "Electric",
    mode: "linear" as const,
    tagline: "Flame anywhere, any season.",
    bestFor: "Media walls, bedrooms, condos and spaces where venting isn't practical.",
    feel: "Realistic flame effects with optional supplemental heat — run the flame in July.",
    upkeep: "Minimal.",
    venting: "None. Needs the circuit the manufacturer specifies.",
    href: "/electric-fireplaces",
  },
];

export default function FuelCompare() {
  const [active, setActive] = useState(0);
  const f = fuels[active];
  return (
    <div className="card grid lg:grid-cols-[1fr_1.15fr]">
      <div className="relative min-h-[300px] overflow-hidden bg-ink lg:min-h-[520px]">
        <div className={`absolute overflow-hidden rounded-lg bg-black shadow-[0_0_80px_rgba(255,106,31,.35)] transition-all duration-700 ${f.mode === "linear" ? "inset-x-[8%] bottom-[30%] top-[38%]" : f.mode === "single" ? "inset-x-[28%] bottom-[18%] top-[22%]" : "inset-x-[14%] bottom-[18%] top-[24%]"}`}>
          <FlameGL key={f.id} mode={f.mode} />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ember/15 to-transparent" />
      </div>
      <div className="p-7 sm:p-10 lg:p-12">
        <p className="eyebrow">Compare fuel types</p>
        <h2 className="h-section mt-5">Which fire fits your home?</h2>
        <div role="tablist" aria-label="Fuel type" className="mt-8 flex flex-wrap gap-2">
          {fuels.map((x, i) => (
            <button
              key={x.id}
              role="tab"
              id={`fuel-tab-${x.id}`}
              aria-selected={i === active}
              aria-controls="fuel-panel"
              onClick={() => setActive(i)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${i === active ? "border-ember bg-ember/15 text-cream" : "border-white/10 text-stone-light hover:border-white/30"}`}
            >
              {x.label}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={f.id}
            id="fuel-panel"
            role="tabpanel"
            aria-labelledby={`fuel-tab-${f.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="mt-8"
          >
            <p className="font-display text-2xl font-bold text-flame">{f.tagline}</p>
            <dl className="mt-6 grid gap-5 text-sm">
              {[["Best for", f.bestFor], ["The experience", f.feel], ["Upkeep", f.upkeep], ["Venting", f.venting]].map(([k, v]) => (
                <div key={k} className="grid gap-1 sm:grid-cols-[130px_1fr]">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone">{k}</dt>
                  <dd className="leading-relaxed text-stone-light">{v}</dd>
                </div>
              ))}
            </dl>
            <Link href={f.href} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-flame hover:underline">
              Learn about {f.label.toLowerCase()} installation →
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
