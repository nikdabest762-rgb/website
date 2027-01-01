"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";

/** If the 3D fails for any reason, the still picture underneath stays. */
class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const load = () => import("./InfraredSauna3D").catch(() => new Promise((r) => setTimeout(r, 1500)).then(() => import("./InfraredSauna3D")));
const InfraredSauna3D = dynamic(load, { ssr: false });

function has3D() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return !!gl;
  } catch {
    return false;
  }
}

/** Still picture first. The 3D cabin is fetched only when this scrolls into view, and never with reduced motion on. */
export default function LazyInfrared3D() {
  const box = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = false;
    const update = () => setShow(seen && !calm.matches && has3D());
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen = true;
      io.disconnect();
      update();
    });
    io.observe(el);
    calm.addEventListener("change", update);
    return () => {
      io.disconnect();
      calm.removeEventListener("change", update);
    };
  }, []);

  return (
    <div ref={box} data-infrared className="relative h-[460px] overflow-hidden rounded-[28px] border border-white/10 bg-coal shadow-2xl shadow-black/60 sm:h-[520px]">
      <picture>
        <source media="(max-width: 639px)" srcSet="/saunas/infrared-cabin-phone.webp" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/saunas/infrared-cabin.webp" alt="Wood and glass infrared sauna cabin with a bench inside and warm glowing heater panels on the walls" width={2000} height={1040} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      </picture>
      {show && <Boundary><InfraredSauna3D onLost={() => setShow(false)} /></Boundary>}
    </div>
  );
}
