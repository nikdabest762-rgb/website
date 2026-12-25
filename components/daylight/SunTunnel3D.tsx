"use client";

import { useState, type CSSProperties } from "react";
import Face from "./Face";

const roomLight = "rgba(255,247,222,";

/** 3D sun tunnel cutaway. Tap to go from a dark room (before) to the sun lighting it through the tunnel (after). */
export default function SunTunnel3D({ className = "" }: { className?: string }) {
  const [on, setOn] = useState(false);
  return (
    <figure data-sun={on ? "on" : "off"} className={`d3 d3-sun relative isolate overflow-hidden rounded-[28px] border border-white/[0.07] bg-coal ${className}`}>
      <div aria-hidden="true" className="d3-sky" />
      <div role="img" aria-label="3D cutaway of a home: a roof dome catches the sun, a reflective tube carries it through the attic and a ceiling diffuser lights the room below" className="d3-stage">
        <div className="d3-sunball" />
        <div className="d3-rig d3-sway">
          {/* room */}
          <Face w={360} h={200} t="translate3d(0,180px,0) rotateX(90deg)" c="d3-room" s={{ background: "repeating-linear-gradient(90deg,rgba(90,60,30,.14) 0 2px,transparent 2px 40px),#C9A27A" }} />
          <Face w={80} h={170} t="translate3d(-50px,179px,0) rotateX(90deg)" c="d3-room" s={{ background: "#7C4A33" }} />
          <Face w={360} h={160} t="translate3d(0,100px,-100px)" c="d3-room" s={{ background: "#EDE6DA" }} />
          <Face w={56} h={120} t="translate3d(-120px,120px,-99px)" c="d3-room" s={{ background: "#8B6A4E", boxShadow: "inset 0 0 0 4px #6F533C" }} />
          <Face w={70} h={46} t="translate3d(80px,82px,-99px)" c="d3-room" s={{ background: "#B9C6CC", border: "4px solid #3A322C" }} />
          <Face w={200} h={160} t="translate3d(-180px,100px,0) rotateY(90deg)" c="d3-room" s={{ background: "#DDD4C6" }} />
          <Face w={360} h={200} t="translate3d(0,20px,0) rotateX(90deg)" s={{ border: "2px dashed rgba(138,131,122,.55)" }} />
          {/* daylight in the room */}
          <Face w={300} h={230} t="translate3d(40px,178px,0) rotateX(90deg)" c="d3-spill" s={{ background: `radial-gradient(ellipse at center,${roomLight}.9),${roomLight}0) 66%)` }} />
          {[0, 90].map((a) => (
            <Face key={a} w={230} h={158} t={`translate3d(40px,100px,0) rotateY(${a}deg)`} c="d3-spill" s={{ clipPath: "polygon(36% 0,64% 0,100% 100%,0 100%)", background: `linear-gradient(180deg,${roomLight}.65),${roomLight}0))` }} />
          ))}
          {/* ceiling diffuser */}
          <Face w={72} h={72} t="translate3d(40px,21px,0) rotateX(90deg)" c="d3-diffuser" s={{ borderRadius: "50%" }} />
          {/* reflective tube: metal, with the light running down inside */}
          {Array.from({ length: 12 }, (_, i) => (
            <Face key={i} w={14} h={96} t={`translate3d(40px,-27px,0) rotateY(${i * 30}deg) translateZ(26px)`} c="d3-tube">
              <span className="d3-beam" />
            </Face>
          ))}
          {/* roof + dome */}
          <Face w={220} h={170} t="translate3d(40px,-75px,0) rotateX(62deg)" s={{ transformStyle: "preserve-3d", background: "repeating-linear-gradient(0deg,rgba(0,0,0,.28) 0 2px,transparent 2px 18px),#4A4440" }}>
            <span className="d3-dome" style={{ left: 68, top: 43, width: 84, height: 84, background: "#7E8488", transform: "translateZ(2px)" }} />
            <span className="d3-dome" style={{ left: 72, top: 47, width: 76, height: 76, background: "rgba(200,225,238,.7)", transform: "translateZ(8px)" }} />
            <span className="d3-dome d3-dome-top" style={{ left: 77, top: 52, width: 66, height: 66, transform: "translateZ(15px)" }} />
          </Face>
          {([["1 · Dome", 95, -150], ["2 · Reflective tube", 95, -26], ["3 · Diffuser", 90, 40]] as const).map(([l, x, y]) => (
            <div key={l} className="d3-face d3-label" style={{ left: 0, top: 0, transform: `translate3d(${x}px,${y}px,70px)` } as CSSProperties}>{l}</div>
          ))}
        </div>
      </div>
      <figcaption className="absolute left-4 top-4 rounded-full border border-white/10 bg-ink/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-cream">
        {on ? "After: sun tunnel" : "Before: dark room"}
      </figcaption>
      <button type="button" onClick={() => setOn((v) => !v)} aria-pressed={on} aria-label={on ? "Show the room before the sun tunnel" : "Let the sun in through the sun tunnel"} className="absolute inset-0 flex cursor-pointer items-end justify-center pb-5">
        <span className={on ? "btn-ghost !bg-ink/80 !py-3" : "btn-primary !py-3"}>{on ? "See it before" : "Let the sun in"}</span>
      </button>
    </figure>
  );
}
