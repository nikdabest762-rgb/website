import type { CSSProperties, ReactNode } from "react";
import FlameGL, { type FlameMode } from "./FlameGL";
import CssFlame from "./CssFlame";
import Embers from "./Embers";
import FireToggle from "./FireToggle";

export type VisualVariant = "linear" | "stone" | "stove" | "pellet" | "insert" | "electric" | "outdoor" | "builder" | "chimney" | "suntunnel" | "window";

type Props = {
  variant: VisualVariant;
  /** Use the CSS flame instead of WebGL (for grids with many visuals). */
  lite?: boolean;
  embers?: boolean;
  className?: string;
  label?: string;
  /** Tap to turn the fire off and on (default). Turn off inside links. */
  toggle?: boolean;
};

const labels: Record<VisualVariant, string> = {
  linear: "Rendered illustration: a linear gas fireplace in a plaster feature wall with a floating wood hearth",
  stone: "Rendered illustration: a wood-burning fireplace in a stacked natural-stone wall with a timber mantel",
  stove: "Rendered illustration: a black wood-burning stove on a slate hearth pad with stove pipe",
  pellet: "Rendered illustration: a modern pellet stove with a glowing flame window",
  insert: "Rendered illustration: a fireplace insert installed in a brick masonry fireplace",
  electric: "Rendered illustration: a built-in electric fireplace in a wood-slat media wall",
  outdoor: "Rendered illustration: an outdoor gas fire pit at dusk with red-rock mesas on the horizon",
  builder: "Rendered illustration: a fireplace framing and venting plan for new construction",
  chimney: "Rendered illustration: a cutaway of a house showing a wood fire and a clean chimney flue drawing smoke up past the roof and out through the chimney cap",
  suntunnel: "Rendered illustration: a sun tunnel carrying sunlight from a roof dome down a reflective tube to a ceiling diffuser lighting a hallway",
  window: "Rendered illustration: a new window and front door on a stucco wall at dusk, with red-rock mesas outside",
};

const dusk = "linear-gradient(180deg,#0d1424 0%,#28203a 40%,#7a3a2a 70%,#c2643a 100%)";
const stucco: CSSProperties = {
  background: "radial-gradient(80% 60% at 30% 40%, rgba(255,200,140,.10), transparent 70%), linear-gradient(180deg,#5a4637,#3d2f25)",
};

function Flame({ mode, lite, className }: { mode: FlameMode; lite?: boolean; className?: string }) {
  return (
    <>
      <div className="fire-flame absolute inset-0">
        {lite ? <CssFlame mode={mode} className={className} /> : <FlameGL mode={mode} className={className} />}
      </div>
      <span aria-hidden="true" className="fire-spark" />
      <span aria-hidden="true" className="fire-smoke" />
      <span aria-hidden="true" className="fire-smoke fire-smoke-2" />
      <span aria-hidden="true" className="fire-smoke fire-smoke-3" />
    </>
  );
}

const plaster: CSSProperties = {
  background:
    "radial-gradient(120% 70% at 50% 85%, rgba(255,120,40,.22), transparent 60%), linear-gradient(180deg,#2b2622 0%,#1c1916 70%,#141210 100%)",
};
const stoneWall: CSSProperties = {
  backgroundColor: "#2a2622",
  backgroundImage: [
    "radial-gradient(90% 60% at 50% 80%, rgba(255,120,40,.35), transparent 65%)",
    "repeating-linear-gradient(0deg, rgba(0,0,0,.45) 0 2px, transparent 2px 26px)",
    "repeating-linear-gradient(90deg, rgba(0,0,0,.35) 0 2px, transparent 2px 70px)",
    "repeating-linear-gradient(90deg, rgba(255,255,255,.03) 0 37px, rgba(0,0,0,.08) 37px 70px)",
    "linear-gradient(180deg,#3b352f,#25211d)",
  ].join(","),
};
const brickWall: CSSProperties = {
  backgroundColor: "#3a2219",
  backgroundImage: [
    "radial-gradient(80% 60% at 50% 75%, rgba(255,120,40,.35), transparent 65%)",
    "repeating-linear-gradient(0deg, #1b120e 0 2px, transparent 2px 18px)",
    "repeating-linear-gradient(90deg, rgba(20,12,9,.9) 0 2px, transparent 2px 48px)",
    "linear-gradient(180deg,#4a2a1f,#2d1912)",
  ].join(","),
};
const slatWall: CSSProperties = {
  backgroundColor: "#2b1d14",
  backgroundImage: [
    "radial-gradient(90% 50% at 50% 70%, rgba(255,120,40,.28), transparent 60%)",
    "repeating-linear-gradient(90deg, #3d2a1c 0 14px, #1a110b 14px 18px)",
  ].join(","),
};
const wood: CSSProperties = {
  background:
    "repeating-linear-gradient(92deg, rgba(0,0,0,.18) 0 2px, transparent 2px 9px), linear-gradient(180deg,#8a5d3b,#5a3a24)",
};

function Box({ style, className = "", children }: { style?: CSSProperties; className?: string; children?: ReactNode }) {
  return (
    <div className={`absolute ${className}`} style={style}>
      {children}
    </div>
  );
}

function FloorGlow() {
  return (
    <div
      className="fire-glow pointer-events-none absolute inset-x-0 bottom-0 h-1/3 animate-glow"
      style={{ background: "radial-gradient(60% 80% at 50% 100%, rgba(255,110,30,.28), transparent 70%)" }}
    />
  );
}

function Scene({ variant, lite }: { variant: VisualVariant; lite?: boolean }) {
  switch (variant) {
    case "linear":
      return (
        <div className="absolute inset-0" style={plaster}>
          {/* TV / art niche */}
          <Box className="left-[22%] right-[22%] top-[10%] h-[30%] rounded-sm" style={{ background: "linear-gradient(135deg,#0c0c0d,#17181a 60%,#0c0c0d)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,.05), 0 20px 40px rgba(0,0,0,.5)" }}>
            <div className="absolute inset-0" style={{ background: "linear-gradient(115deg, transparent 40%, rgba(255,255,255,.05) 50%, transparent 60%)" }} />
          </Box>
          {/* firebox */}
          <Box className="left-[9%] right-[9%] top-[52%] h-[19%] overflow-hidden rounded-[3px]" style={{ background: "#050404", boxShadow: "0 0 60px rgba(255,110,30,.45), inset 0 0 0 4px #0b0a09" }}>
            <div className="absolute inset-x-0 bottom-0 h-[18%]" style={{ background: "linear-gradient(180deg,#2b211b,#111)" }} />
            <Flame mode="linear" lite={lite} />
            <div className="absolute inset-0" style={{ background: "linear-gradient(170deg, rgba(255,255,255,.07), transparent 35%)" }} />
          </Box>
          {/* floating hearth */}
          <Box className="left-[4%] right-[4%] top-[79%] h-[5%] rounded-[2px] shadow-2xl" style={wood} />
          <Box className="inset-x-0 bottom-0 h-[16%]" style={{ background: "linear-gradient(180deg,#120f0d,#0a0908)" }} />
          <FloorGlow />
        </div>
      );
    case "stone":
      return (
        <div className="absolute inset-0" style={stoneWall}>
          <Box className="left-[14%] right-[14%] top-[30%] h-[7%] rounded-[2px]" style={{ ...wood, boxShadow: "0 12px 24px rgba(0,0,0,.6)" }} />
          <Box className="left-[24%] right-[24%] top-[44%] h-[34%] overflow-hidden rounded-t-[6px]" style={{ background: "#0a0605", boxShadow: "0 0 80px rgba(255,110,30,.5), inset 0 0 0 6px #191512" }}>
            <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(120,50,30,.5) 0 1px, transparent 1px 14px), repeating-linear-gradient(90deg, rgba(120,50,30,.5) 0 1px, transparent 1px 30px)" }} />
            <Flame mode="wood" lite={lite} />
            {/* logs */}
            <div className="absolute bottom-[8%] left-[18%] h-[10%] w-[64%] rotate-[-4deg] rounded-full" style={{ background: "linear-gradient(180deg,#3a2414,#140b06)" }} />
            <div className="absolute bottom-[6%] left-[22%] h-[9%] w-[58%] rotate-[5deg] rounded-full" style={{ background: "linear-gradient(180deg,#4a2d18,#170c06)", boxShadow: "inset 0 -3px 6px rgba(255,90,20,.6)" }} />
          </Box>
          <Box className="left-[18%] right-[18%] top-[78%] h-[5%]" style={{ background: "linear-gradient(180deg,#4a443e,#2a2622)" }} />
          <Box className="inset-x-0 bottom-0 h-[17%]" style={{ background: "linear-gradient(180deg,#14110f,#0a0908)" }} />
          <FloorGlow />
        </div>
      );
    case "stove":
    case "pellet": {
      const pellet = variant === "pellet";
      return (
        <div className="absolute inset-0" style={pellet ? plaster : { ...stoneWall, filter: "saturate(.8)" }}>
          {/* flue */}
          <Box className="left-[45.5%] top-0 h-[38%] w-[9%]" style={{ background: "linear-gradient(90deg,#0d0d0d,#2b2a29 45%,#0d0d0d)" }} />
          {/* hearth pad */}
          <Box className="left-[22%] right-[22%] top-[83%] h-[5%] rounded-[2px]" style={{ background: "linear-gradient(180deg,#3d3a37,#1f1d1b)", boxShadow: "0 8px 20px rgba(0,0,0,.6)" }} />
          {/* body */}
          <Box className={`left-[31%] right-[31%] top-[37%] h-[44%] ${pellet ? "rounded-[10px]" : "rounded-[6px]"}`} style={{ background: "linear-gradient(90deg,#0b0b0b,#252423 30%,#151414 70%,#0b0b0b)", boxShadow: "0 30px 50px rgba(0,0,0,.6)" }}>
            {pellet && <div className="absolute left-[12%] right-[12%] top-[5%] h-[8%] rounded-sm" style={{ background: "linear-gradient(180deg,#2e2d2c,#141313)" }} />}
            <div className={`absolute left-[12%] right-[12%] ${pellet ? "top-[20%] h-[52%]" : "top-[12%] h-[60%]"} overflow-hidden rounded-[4px]`} style={{ background: "#050303", boxShadow: "inset 0 0 0 3px #1c1b1a, 0 0 50px rgba(255,110,30,.5)" }}>
              <Flame mode={pellet ? "single" : "wood"} lite={lite} />
              <div className="absolute inset-0" style={{ background: "linear-gradient(160deg, rgba(255,255,255,.08), transparent 40%)" }} />
            </div>
            {pellet ? (
              <div className="absolute bottom-[8%] right-[14%] flex gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-ember shadow-[0_0_8px_#ff6a1f]" />
                <span className="h-1.5 w-4 rounded-full bg-white/20" />
              </div>
            ) : (
              <div className="absolute bottom-[10%] left-1/2 h-[4%] w-[30%] -translate-x-1/2 rounded-full bg-white/10" />
            )}
          </Box>
          {!pellet && (
            <>
              <Box className="left-[33%] top-[80%] h-[4%] w-[3%] bg-black" />
              <Box className="right-[33%] top-[80%] h-[4%] w-[3%] bg-black" />
            </>
          )}
          <Box className="inset-x-0 bottom-0 h-[12%]" style={wood} />
          <Box className="inset-x-0 bottom-0 h-[12%] bg-black/55" />
          <FloorGlow />
        </div>
      );
    }
    case "insert":
      return (
        <div className="absolute inset-0" style={brickWall}>
          <Box className="left-[12%] right-[12%] top-[26%] h-[6%]" style={{ ...wood, boxShadow: "0 10px 24px rgba(0,0,0,.6)" }} />
          {/* surround */}
          <Box className="left-[22%] right-[22%] top-[40%] h-[40%] rounded-[4px]" style={{ background: "linear-gradient(180deg,#151413,#0b0a0a)", boxShadow: "0 20px 40px rgba(0,0,0,.6)" }}>
            <div className="absolute left-[10%] right-[10%] top-[12%] h-[70%] overflow-hidden rounded-[3px]" style={{ background: "#060404", boxShadow: "inset 0 0 0 3px #262422, 0 0 60px rgba(255,110,30,.45)" }}>
              <Flame mode="wood" lite={lite} />
              <div className="absolute bottom-[8%] left-[15%] h-[12%] w-[70%] rounded-full" style={{ background: "linear-gradient(180deg,#5b4636,#231812)" }} />
              <div className="absolute inset-0" style={{ background: "linear-gradient(160deg, rgba(255,255,255,.07), transparent 40%)" }} />
            </div>
          </Box>
          <Box className="left-[16%] right-[16%] top-[80%] h-[5%]" style={{ background: "linear-gradient(180deg,#4d2c20,#2a1710)" }} />
          <Box className="inset-x-0 bottom-0 h-[15%]" style={{ background: "linear-gradient(180deg,#120e0c,#090807)" }} />
          <FloorGlow />
        </div>
      );
    case "electric":
      return (
        <div className="absolute inset-0" style={slatWall}>
          <Box className="left-[18%] right-[18%] top-[9%] h-[30%] rounded-sm" style={{ background: "linear-gradient(135deg,#0b0b0c,#161719 60%,#0b0b0c)", boxShadow: "0 20px 40px rgba(0,0,0,.6)" }} />
          <Box className="left-[8%] right-[8%] top-[48%] h-[30%]" style={{ background: "linear-gradient(180deg,#d8d1c6,#b9b1a5)", boxShadow: "0 20px 40px rgba(0,0,0,.5)" }}>
            <div className="absolute left-[6%] right-[6%] top-[26%] h-[48%] overflow-hidden rounded-[2px]" style={{ background: "#060506", boxShadow: "0 0 50px rgba(255,110,30,.45)" }}>
              <Flame mode="linear" lite={lite} />
              <div className="absolute inset-x-0 bottom-0 h-[16%]" style={{ background: "linear-gradient(90deg,#ff7a2a55,#ffb34766,#ff4d2a55,#ffb34766,#ff7a2a55)", filter: "blur(2px)" }} />
            </div>
          </Box>
          <Box className="inset-x-0 bottom-0 h-[16%]" style={{ background: "linear-gradient(180deg,#151210,#0a0908)" }} />
          <FloorGlow />
        </div>
      );
    case "outdoor":
      return (
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,#0d1424 0%,#28203a 38%,#7a3a2a 62%,#c2643a 70%,#2a1a14 71%,#120d0a 100%)" }}>
          {/* stars */}
          <div className="absolute inset-x-0 top-0 h-1/2 opacity-70" style={{ backgroundImage: "radial-gradient(1px 1px at 12% 20%,#fff,transparent),radial-gradient(1px 1px at 32% 8%,#fff,transparent),radial-gradient(1px 1px at 58% 26%,#fff,transparent),radial-gradient(1.5px 1.5px at 78% 12%,#fff,transparent),radial-gradient(1px 1px at 90% 34%,#fff,transparent),radial-gradient(1px 1px at 45% 40%,#fff,transparent)" }} />
          {/* mesas */}
          <svg className="absolute inset-x-0 top-[44%] h-[28%] w-full" viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 100 V62 L30 60 L38 40 L70 38 L78 58 L120 60 L130 30 L150 22 L172 24 L180 44 L210 50 L240 52 L250 36 L262 18 L280 16 L290 34 L300 50 L340 54 L352 42 L372 40 L380 56 L400 58 V100 Z" fill="#3b1c14" />
            <path d="M0 100 V78 L60 74 L110 80 L170 72 L230 78 L300 70 L360 76 L400 72 V100 Z" fill="#1d120d" />
          </svg>
          {/* fire pit */}
          <Box className="left-[26%] right-[26%] top-[66%] h-[14%] rounded-[50%]" style={{ background: "radial-gradient(ellipse at 50% 30%, #6b625a, #3a342f 60%, #1d1a17)", boxShadow: "0 18px 40px rgba(0,0,0,.7)" }} />
          <Box className="left-[30%] right-[30%] top-[42%] h-[30%]">
            <Flame mode="wood" lite={lite} />
          </Box>
          <Box className="left-[30%] right-[30%] top-[67%] h-[6%] rounded-[50%]" style={{ background: "radial-gradient(ellipse, rgba(255,140,40,.9), rgba(120,30,10,.6) 60%, transparent 70%)" }} />
          <FloorGlow />
        </div>
      );
    case "chimney":
      return (
        <div className="absolute inset-0" style={{ background: dusk }}>
          <div className="absolute inset-x-0 top-0 h-[40%] opacity-70" style={{ backgroundImage: "radial-gradient(1px 1px at 12% 20%,#fff,transparent),radial-gradient(1px 1px at 32% 8%,#fff,transparent),radial-gradient(1.5px 1.5px at 78% 12%,#fff,transparent),radial-gradient(1px 1px at 90% 30%,#fff,transparent)" }} />
          {/* roof */}
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
            <path d="M-10 170 L200 70 L410 170 Z" fill="#1d1613" />
            <path d="M-10 170 L200 70 L410 170" fill="none" stroke="#c27a45" strokeWidth="3" />
            <rect x="20" y="168" width="360" height="140" fill="#2c231d" />
          </svg>
          {/* chimney stack (cutaway) */}
          <Box className="left-[56%] top-[8%] h-[72%] w-[16%]" style={{ ...brickWall, boxShadow: "0 0 0 2px #140c09" }}>
            {/* flue */}
            <div className="absolute inset-x-[22%] bottom-[18%] top-[6%]" style={{ background: "linear-gradient(90deg,#120c0a,#241915 50%,#120c0a)" }}>
              <span className="fire-smoke !left-[20%] !w-[60%]" />
              <span className="fire-smoke fire-smoke-2 !left-[20%] !w-[60%]" />
            </div>
          </Box>
          {/* cap */}
          <Box className="left-[54%] top-[4%] h-[3%] w-[20%] rounded-[2px]" style={{ background: "linear-gradient(180deg,#9aa0a6,#4a4e52)" }} />
          <Box className="left-[58%] top-[7%] h-[2%] w-[12%]" style={{ background: "repeating-linear-gradient(90deg,#6b7075 0 2px,transparent 2px 6px)" }} />
          {/* firebox */}
          <Box className="left-[54%] top-[62%] h-[18%] w-[20%] overflow-hidden rounded-t-[4px]" style={{ background: "#0a0605", boxShadow: "0 0 60px rgba(255,110,30,.55), inset 0 0 0 4px #191512" }}>
            <Flame mode="wood" lite={lite} />
          </Box>
          <Box className="inset-x-0 bottom-0 h-[20%]" style={{ background: "linear-gradient(180deg,#14100d,#0a0908)" }} />
          <FloorGlow />
        </div>
      );
    case "suntunnel":
      return (
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,#3d7cc9 0%,#8fc2ee 34%,#f1d9a8 52%)" }}>
          {/* sun */}
          <div className="absolute left-[12%] top-[6%] h-[16%] w-[11%] rounded-full" style={{ background: "radial-gradient(circle,#fff6c8,#ffd25a 55%,rgba(255,200,80,0) 72%)", boxShadow: "0 0 60px 20px rgba(255,214,110,.45)" }} />
          {/* roof + attic + room */}
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
            <path d="M-10 120 L200 40 L410 120 V140 H-10 Z" fill="#3b2a20" />
            <rect x="-10" y="140" width="420" height="50" fill="#22191400" />
            <rect x="-10" y="138" width="420" height="52" fill="#1e1712" />
            <rect x="-10" y="190" width="420" height="8" fill="#e9e2d6" />
            <rect x="-10" y="198" width="420" height="110" fill="#cfc4b4" />
          </svg>
          {/* dome */}
          <Box className="left-[43%] top-[14%] h-[8%] w-[14%] rounded-t-full" style={{ background: "radial-gradient(70% 90% at 40% 30%, rgba(255,255,255,.95), rgba(200,230,255,.55) 60%, rgba(160,200,240,.35))", boxShadow: "0 0 20px rgba(255,240,200,.8)" }} />
          {/* tube */}
          <Box className="left-[45%] top-[22%] h-[42%] w-[10%]" style={{ background: "linear-gradient(90deg,#8d939a,#f4f7fa 40%,#c9ced4 60%,#7b8188)" }} />
          {/* diffuser + light cone */}
          <Box className="left-[41%] top-[63%] h-[3%] w-[18%] rounded-[50%]" style={{ background: "radial-gradient(#ffffff,#fff3d0)", boxShadow: "0 0 30px 8px rgba(255,244,210,.9)" }} />
          <div className="absolute left-[22%] right-[22%] top-[65%] bottom-0" style={{ background: "linear-gradient(180deg,rgba(255,246,220,.75),rgba(255,246,220,0))", clipPath: "polygon(38% 0,62% 0,100% 100%,0 100%)" }} />
          {/* hallway doors */}
          <Box className="left-[8%] top-[70%] h-[30%] w-[12%]" style={{ background: "linear-gradient(180deg,#8a6a4f,#5e4532)" }} />
          <Box className="right-[8%] top-[70%] h-[30%] w-[12%]" style={{ background: "linear-gradient(180deg,#8a6a4f,#5e4532)" }} />
        </div>
      );
    case "window":
      return (
        <div className="absolute inset-0" style={stucco}>
          {/* window */}
          <Box className="left-[10%] top-[18%] h-[46%] w-[42%] overflow-hidden rounded-[3px]" style={{ background: dusk, boxShadow: "0 0 0 8px #e8e1d5, 0 0 0 10px #9c8f7d, 0 24px 40px rgba(0,0,0,.5)" }}>
            <svg className="absolute inset-x-0 bottom-0 h-[45%] w-full" viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 60 V34 L20 32 L26 14 L48 12 L54 30 L90 34 L100 18 L118 16 L124 32 L160 36 L170 22 L188 20 L200 34 V60 Z" fill="#3b1c14" />
            </svg>
            <div className="absolute inset-y-0 left-1/2 w-[6px] -translate-x-1/2 bg-[#e8e1d5]" />
            <div className="absolute inset-0" style={{ background: "linear-gradient(150deg, rgba(255,255,255,.18), transparent 40%)" }} />
          </Box>
          {/* sill */}
          <Box className="left-[8%] top-[66%] h-[3%] w-[46%]" style={{ background: "linear-gradient(180deg,#f1ebe1,#b9ad9b)" }} />
          {/* door */}
          <Box className="right-[12%] top-[16%] h-[70%] w-[26%] rounded-t-[4px]" style={{ background: "linear-gradient(90deg,#4a2d1c,#7a4c2f 50%,#4a2d1c)", boxShadow: "0 0 0 6px #e8e1d5, 0 24px 40px rgba(0,0,0,.5)" }}>
            <div className="absolute left-[18%] right-[18%] top-[8%] h-[34%] rounded-[2px]" style={{ background: "linear-gradient(160deg,#ffcf8a,#c2643a)", boxShadow: "0 0 30px rgba(255,170,80,.5)" }} />
            <div className="absolute right-[12%] top-[54%] h-[4%] w-[6%] rounded-full" style={{ background: "#d9b26a" }} />
          </Box>
          {/* warm interior light spilling */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[14%]" style={{ background: "linear-gradient(180deg,#2a211b,#14100d)" }} />
        </div>
      );
    case "builder":
      return (
        <div className="absolute inset-0" style={{ backgroundColor: "#15171a", backgroundImage: "linear-gradient(rgba(194,122,69,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(194,122,69,.12) 1px, transparent 1px), linear-gradient(rgba(194,122,69,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(194,122,69,.05) 1px, transparent 1px)", backgroundSize: "60px 60px, 60px 60px, 12px 12px, 12px 12px" }}>
          {/* studs */}
          {Array.from({ length: 9 }, (_, i) => (
            <Box key={i} className="top-[8%] h-[80%] w-[2.4%]" style={{ left: `${10 + i * 10}%`, ...wood, opacity: i === 3 || i === 4 || i === 5 ? 0 : 0.85 }} />
          ))}
          <Box className="left-[8%] right-[8%] top-[6%] h-[3%]" style={wood} />
          <Box className="left-[8%] right-[8%] top-[86%] h-[3%]" style={wood} />
          {/* vent pipe */}
          <Box className="left-[46%] top-[6%] h-[34%] w-[8%]" style={{ background: "linear-gradient(90deg,#55595e,#b5bac0 45%,#55595e)" }} />
          {/* unit */}
          <Box className="left-[34%] right-[34%] top-[40%] h-[26%] overflow-hidden rounded-[3px]" style={{ background: "#060505", boxShadow: "0 0 0 3px #2a2c2f, 0 0 50px rgba(255,110,30,.4)" }}>
            <Flame mode="linear" lite={lite} />
          </Box>
          {/* dimension lines */}
          <div className="absolute left-[34%] right-[34%] top-[70%] flex items-center gap-1 text-[10px] font-semibold tracking-widest text-copper-light/80">
            <span className="h-px flex-1 bg-copper-light/60" />
            <span>FRAMING PER MFR. SPEC</span>
            <span className="h-px flex-1 bg-copper-light/60" />
          </div>
          <div className="absolute left-[24%] top-[40%] flex h-[26%] flex-col items-center gap-1 text-[10px] text-copper-light/80">
            <span className="w-px flex-1 bg-copper-light/60" />
          </div>
        </div>
      );
  }
}

export default function FireplaceVisual({ variant, lite, embers = true, className = "", label, toggle = true }: Props) {
  const inner = (
    <>
      <div role="img" aria-label={label ?? labels[variant]} className="fire-scene absolute inset-0">
        <Scene variant={variant} lite={lite} />
      </div>
      {embers && !lite && (
        <div className="fire-glow pointer-events-none absolute inset-0">
          <Embers count={22} />
        </div>
      )}
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(120% 90% at 50% 45%, transparent 55%, rgba(0,0,0,.65) 100%)" }} />
    </>
  );
  if (toggle) return <FireToggle className={className}>{inner}</FireToggle>;
  return <figure className={`grain relative isolate overflow-hidden bg-ink ${className}`}>{inner}</figure>;
}
