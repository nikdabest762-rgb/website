"use client";

import { useState, type CSSProperties } from "react";
import Face from "./Face";

const finishes = [
  { name: "White", front: "#F7F4EF", side: "#D7D0C5" },
  { name: "Bronze", front: "#5B4334", side: "#3F2E24" },
  { name: "Black", front: "#2B2826", side: "#191716" },
];
const glass = "linear-gradient(118deg,rgba(255,255,255,.35) 0 18%,rgba(255,255,255,0) 18% 100%),linear-gradient(160deg,rgba(196,220,233,.92),rgba(118,150,170,.82) 58%,rgba(214,232,240,.9))";

/** 3D window and entry door. Open and close each one, and try a frame color. */
export default function WindowDoor3D({ className = "" }: { className?: string }) {
  const [win, setWin] = useState(false);
  const [door, setDoor] = useState(false);
  const [f, setF] = useState(finishes[0]);
  const chip = "rounded-full border bg-ink/80 px-4 py-2.5 text-sm font-semibold text-cream transition hover:border-copper";
  return (
    <figure data-win={win ? "open" : ""} data-door={door ? "open" : ""} style={{ "--wf": f.front, "--ws": f.side } as CSSProperties} className={`d3 d3-wd relative isolate overflow-hidden rounded-[28px] border border-white/[0.07] bg-coal ${className}`}>
      <div role="img" aria-label="3D window and front door that open and close" className="d3-stage d3-stage-wd">
        <div className="d3-rig d3-sway2">
          <Face w={620} h={320} t="translate3d(0,168px,0) rotateX(90deg)" s={{ background: "radial-gradient(ellipse 50% 50% at 50% 50%,rgba(194,122,69,.28),transparent 70%)" }} />
          {/* window */}
          {[-18, -13, -8, -3, 2, 7, 12, 17].map((z) => (
            <Face key={z} w={180} h={240} t={`translate3d(-130px,0,${z}px)`} c="d3-frame" s={{ border: `14px solid var(${z === 17 ? "--wf" : "--ws"})` }} />
          ))}
          <Face w={152} h={106} t="translate3d(-130px,-53px,-2px)" s={{ background: glass }} />
          <Face w={152} h={106} t="translate3d(-130px,53px,7px)" c="d3-sash" s={{ transformStyle: "preserve-3d" }}>
            <span className="d3-frame" style={{ border: "9px solid var(--wf)", borderTopWidth: 12, background: glass }} />
            <span className="d3-frame" style={{ border: "9px solid var(--ws)", transform: "translateZ(-4px)" }} />
          </Face>
          {/* door */}
          <Face w={130} h={280} t="translate3d(120px,10px,-8px)" s={{ background: "radial-gradient(ellipse at 50% 60%,#FFE2B0,#E3A158 58%,#7A4A22)" }} />
          {[-12, -8, -4, 0, 4, 8, 12].map((z) => (
            <Face key={z} w={150} h={300} t={`translate3d(120px,10px,${z}px)`} c="d3-frame" s={{ border: `10px solid var(${z === 12 ? "--wf" : "--ws"})` }} />
          ))}
          <Face w={130} h={280} t="translate3d(120px,10px,6px)" c="d3-door" s={{ transformOrigin: "0 50%", transformStyle: "preserve-3d" }}>
            <span style={{ background: "#4A2F20", transform: "translateZ(-6px)" }} />
            <span style={{ background: "#553726", transform: "translateZ(-3px)" }} />
            <span style={{ background: "#70472F", boxShadow: "inset 0 0 0 10px #623D28" }} />
            <span style={{ inset: "24px 60px 146px 18px", boxShadow: "inset 0 0 0 3px rgba(0,0,0,.4),inset 0 0 0 4px rgba(255,255,255,.07)" }} />
            <span style={{ inset: "148px 60px 24px 18px", boxShadow: "inset 0 0 0 3px rgba(0,0,0,.4),inset 0 0 0 4px rgba(255,255,255,.07)" }} />
            <span style={{ inset: "24px 16px 24px 80px", background: glass, boxShadow: "inset 0 0 0 3px #1E1915" }} />
            <span style={{ inset: "140px 58px 104px 65px", borderRadius: 4, background: "#C9A36A", transform: "translateZ(7px)" }} />
          </Face>
        </div>
      </div>
      <div className="absolute inset-x-4 top-4 flex items-center justify-center gap-3">
        <span className="text-xs font-semibold text-stone-light">Frame: {f.name}</span>
        {finishes.map((x) => (
          <button key={x.name} type="button" onClick={() => setF(x)} aria-pressed={x.name === f.name} aria-label={`${x.name} frames`} style={{ background: x.front }} className={`h-9 w-9 rounded-full border-2 ${x.name === f.name ? "border-ember" : "border-white/25"}`} />
        ))}
      </div>
      <div className="absolute inset-x-4 bottom-5 flex justify-center gap-3">
        <button type="button" onClick={() => setWin((v) => !v)} aria-pressed={win} className={`${chip} ${win ? "border-copper" : "border-white/15"}`}>{win ? "Close window" : "Open window"}</button>
        <button type="button" onClick={() => setDoor((v) => !v)} aria-pressed={door} className={`${chip} ${door ? "border-copper" : "border-white/15"}`}>{door ? "Close door" : "Open door"}</button>
      </div>
    </figure>
  );
}
