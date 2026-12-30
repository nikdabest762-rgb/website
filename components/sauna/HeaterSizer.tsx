"use client";

import { useState } from "react";
import EstimateButton from "@/components/ui/EstimateButton";
import { heaterSize } from "@/lib/saunas";

const fmt = (n: number) => (Math.round(n * 2) / 2).toString();

/** Slide the room size, see roughly how big a stove it needs. */
export default function HeaterSizer() {
  const [dims, setDims] = useState({ Length: 6, Width: 5, Height: 7 });
  const { volume, low, high } = heaterSize(dims.Length, dims.Width, dims.Height);
  const limits = { Length: [3, 12], Width: [3, 12], Height: [6, 8] } as const;
  const a = fmt(low), b = fmt(high);
  return (
    <div className="card grid gap-10 p-7 sm:p-10 lg:grid-cols-2">
      <div className="grid gap-7">
        {(Object.keys(dims) as (keyof typeof dims)[]).map((k) => (
          <label key={k} className="block">
            <span className="flex justify-between text-sm font-semibold"><span>{k}</span><span className="text-flame">{dims[k]} ft</span></span>
            <input
              type="range"
              min={limits[k][0]}
              max={limits[k][1]}
              step={0.5}
              value={dims[k]}
              onChange={(e) => setDims({ ...dims, [k]: Number(e.target.value) })}
              aria-valuetext={`${dims[k]} feet`}
              className="mt-3 h-6 w-full cursor-pointer accent-ember"
            />
          </label>
        ))}
      </div>
      <div className="flex flex-col items-start justify-center rounded-2xl bg-ink/50 p-7">
        <div aria-live="polite">
          <p className="text-sm text-stone-light">{volume} cubic feet needs about</p>
          <p className="mt-2 font-display text-5xl font-bold text-ember-grad">{a === b ? a : `${a} to ${b}`} kW</p>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-stone-light">A rough guide for a well-insulated room. Glass, stone or bare log walls need more. The stove maker&apos;s own chart has the final say, and we check it for you.</p>
        <EstimateButton service="sauna-stoves" label="Help me pick a stove" className="btn-primary mt-6" />
      </div>
    </div>
  );
}
