"use client";

import { useState, type ReactNode } from "react";
import { buzz, setCozy } from "@/lib/mood";
import { sfx } from "../mascot/sfx";

/**
 * Wraps a fireplace illustration so a tap turns the fire off (flames shrink,
 * a puff of smoke) and back on (igniter spark, flames roll up). Lighting a fire
 * turns on the site's cozy mood.
 */
export default function FireToggle({ className = "", children }: { className?: string; children: ReactNode }) {
  const [on, setOn] = useState(true);
  const [anim, setAnim] = useState<"ignite" | "snuff" | "">("");

  const toggle = () => {
    const next = !on;
    setOn(next);
    setAnim(next ? "ignite" : "snuff");
    buzz(next ? 18 : 10);
    try {
      sfx.unlock();
      if (next) sfx.ignite();
      else sfx.snuff();
    } catch {}
    if (next) setCozy(true);
  };

  return (
    <figure data-fire={on ? "on" : "off"} data-anim={anim} className={`group/fire grain relative isolate overflow-hidden bg-ink ${className}`}>
      {children}
      <button
        type="button"
        onClick={toggle}
        aria-pressed={on}
        aria-label={on ? "Turn this fireplace off" : "Light this fireplace"}
        className="absolute inset-0 z-[2] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-flame"
      >
        <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-ink/75 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-cream/90 opacity-80 backdrop-blur transition group-hover/fire:opacity-100 sm:opacity-0 sm:group-hover/fire:opacity-100 group-data-[fire=off]/fire:opacity-100">
          <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${on ? "bg-flame shadow-[0_0_8px_#ff6a1f]" : "bg-stone"}`} />
          {on ? "Tap to turn off" : "Tap to light"}
        </span>
      </button>
    </figure>
  );
}
