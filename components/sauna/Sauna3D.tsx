"use client";

import { Canvas } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Sauna3DScene, { type StoveKind, type View } from "./Sauna3DScene";

const woods = [
  { name: "Red cedar", color: "#b0744c" },
  { name: "White cedar", color: "#d9b27c" },
  { name: "Hemlock", color: "#cf9a68" },
  { name: "Thermowood", color: "#6e4027" },
];
const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));
const chip = (on: boolean) => `min-h-11 rounded-full border px-4 text-sm font-semibold transition ${on ? "border-copper bg-copper/15 text-flame" : "border-white/15 text-cream hover:border-copper"}`;

/** Interactive barrel sauna: drag to turn, change the wood and stove, pour water for steam. */
export default function Sauna3D() {
  const wrap = useRef<HTMLDivElement>(null);
  const still = !!useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [wood, setWood] = useState(0);
  const [stove, setStove] = useState<StoveKind>("electric");
  const steam = useRef(0);
  const view = useRef<View>({ yaw: -0.36, pitch: 0.12, dragging: false });
  const last = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!wrap.current) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(wrap.current);
    return () => io.disconnect();
  }, []);
  const turn = (dx: number, dy = 0) => {
    view.current.yaw = clamp(view.current.yaw + dx, -1.25, 0.6);
    view.current.pitch = clamp(view.current.pitch + dy, 0, 0.5);
  };
  const end = () => {
    last.current = null;
    view.current.dragging = false;
  };

  return (
    <div ref={wrap} className="overflow-hidden rounded-[28px] border border-white/10 bg-coal shadow-2xl shadow-black/60">
      <div
        className="relative h-[380px] cursor-grab touch-pan-y bg-[radial-gradient(70%_60%_at_50%_70%,rgba(222,110,50,.4),rgba(70,40,75,.35)_60%,transparent)] active:cursor-grabbing sm:h-[460px]"
        onPointerDown={(e) => {
          last.current = { x: e.clientX, y: e.clientY };
          view.current.dragging = true;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!last.current) return;
          turn((e.clientX - last.current.x) * 0.007, e.pointerType === "mouse" ? (e.clientY - last.current.y) * 0.004 : 0);
          last.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerUp={end}
        onPointerCancel={end}
      >
        <Canvas
          frameloop={visible ? "always" : "never"}
          dpr={[1, 1.75]}
          camera={{ position: [0, 0.75, 8.7], fov: 34, near: 0.1, far: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          style={{ touchAction: "pan-y" }}
          role="img"
          aria-label={`3D barrel sauna in ${woods[wood].name.toLowerCase()} with ${stove === "wood" ? "a wood-burning" : "an electric"} stove, two benches, a bucket and a sauna hat`}
        >
          <Sauna3DScene color={woods[wood].color} stove={stove} steam={steam} view={view} still={still} />
        </Canvas>
        <p className="pointer-events-none absolute left-4 top-4 rounded-full bg-ink/80 px-4 py-2 text-xs font-semibold text-cream">Drag to look around</p>
      </div>
      <div className="grid gap-4 border-t border-white/[0.07] p-4 sm:p-5">
        <div role="group" aria-label="Wood" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {woods.map((w, i) => (
            <button key={w.name} type="button" aria-pressed={wood === i} onClick={() => setWood(i)} className={`${chip(wood === i)} flex items-center justify-center gap-2 !px-2`}>
              <span aria-hidden="true" className="h-4 w-4 shrink-0 rounded-full border border-white/25" style={{ background: w.color }} />
              {w.name}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <div role="group" aria-label="Stove" className="flex gap-2">
            <button type="button" aria-pressed={stove === "electric"} onClick={() => setStove("electric")} className={chip(stove === "electric")}>Electric</button>
            <button type="button" aria-pressed={stove === "wood"} onClick={() => setStove("wood")} className={chip(stove === "wood")}>Wood fire</button>
          </div>
          <button type="button" onClick={() => { steam.current = 3.5; }} className="btn-primary min-h-11 !px-5 !py-2.5">Pour water</button>
        </div>
      </div>
    </div>
  );
}
