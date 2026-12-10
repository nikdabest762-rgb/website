import type { CSSProperties } from "react";

type Mode = "linear" | "wood" | "single";

/** Lightweight decorative flame built from blurred gradients. No JS, no WebGL. */
export default function CssFlame({ mode = "wood", className = "" }: { mode?: Mode; className?: string }) {
  const tongues =
    mode === "linear"
      ? Array.from({ length: 9 }, (_, i) => ({ x: 8 + i * 10.5, h: 46 + ((i * 37) % 30), w: 14 }))
      : mode === "single"
        ? [{ x: 50, h: 80, w: 34 }, { x: 42, h: 50, w: 20 }, { x: 58, h: 55, w: 20 }]
        : [
            { x: 50, h: 82, w: 34 },
            { x: 34, h: 58, w: 24 },
            { x: 66, h: 62, w: 24 },
            { x: 22, h: 36, w: 18 },
            { x: 78, h: 40, w: 18 },
          ];
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div
        className="absolute inset-x-[6%] bottom-0 h-[22%] rounded-[50%] blur-md animate-glow"
        style={{ background: "radial-gradient(ellipse at 50% 100%, rgba(255,140,40,.9), rgba(255,80,20,.35) 45%, transparent 70%)" }}
      />
      {tongues.map((t, i) => {
        const style: CSSProperties = {
          left: `${t.x}%`,
          width: `${t.w}%`,
          height: `${t.h}%`,
          animation: `flick ${1.1 + (i % 4) * 0.23}s ease-in-out ${i * -0.37}s infinite`,
          transformOrigin: "50% 100%",
          background:
            "radial-gradient(ellipse 50% 70% at 50% 100%, rgba(255,246,214,.95) 0%, rgba(255,190,80,.9) 22%, rgba(255,110,30,.75) 48%, rgba(200,40,10,.3) 70%, transparent 78%)",
          borderRadius: "50% 50% 45% 45% / 70% 70% 30% 30%",
          filter: "blur(3px)",
          mixBlendMode: "screen",
        };
        return <span key={i} className="absolute bottom-[4%]" style={style} />;
      })}
    </div>
  );
}
