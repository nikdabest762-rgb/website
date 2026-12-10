"use client";

import { Canvas } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Cinder, { MAX_WATER, type CinderHandle } from "./Cinder";
import { sfx } from "./sfx";
import { site } from "@/lib/site";

const pokeLines = [
  "Easy — I only look prickly.",
  "Now THAT'S a flare-up.",
  "Gas, wood, pellet… I've been around fire my whole life.",
  "Pro tip: book your chimney sweep before the first cold snap.",
  "Hot, right? A clean chimney burns even better.",
  "You poke, I glow. That's the deal.",
  "Keep this up and I'll need a hearth pad.",
];
const idleLines: Record<string, string> = {
  peek: "Just checking you're still there.",
  wave: "Howdy from the high desert!",
  hop: "Little warm-up hop.",
  look: "Nice place you've got here.",
};
const waterLines = [
  "Ahh… *hiss*. A little steamy, but I'll take it.",
  "Growing on you yet? Because I'm growing.",
  "Look at me — in full bloom! Desert flowers, baby.",
];
const bloomedLines = ["I'm already blooming. Any more and I'll need a bigger pot.", "Careful, you'll put my fire out."];
const heatLines = ["Warming up…", "Now we're cooking.", "MAX HEAT. Blue flame, clean burn."];
const danceLines = ["Fire in the hole… and on the dance floor.", "Watch the spines, I'm going in."];

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}
const icons = {
  water: (
    <Icon>
      <path d="M4 10h11a3 3 0 0 1 3 3v5H7a3 3 0 0 1-3-3z" />
      <path d="M15 10V8a3 3 0 0 0-6 0" />
      <path d="M4 11 1.5 6.5" />
      <path d="M21 4v1.5M19 7v1M22.5 7.5v1" />
    </Icon>
  ),
  heat: (
    <Icon>
      <path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.4 1.2-3.8 2.3-5 .3 1.8 1.2 2.7 2.2 3 .2-3-.5-5.3.5-8z" />
    </Icon>
  ),
  dance: (
    <Icon>
      <path d="M9 18V6l11-2v12" />
      <circle cx="6.5" cy="18" r="2.5" />
      <circle cx="17.5" cy="16" r="2.5" />
    </Icon>
  ),
  hat: (
    <Icon>
      <path d="M2 15c2.5 2.5 17.5 2.5 20 0" />
      <path d="M6.5 15.5c0-4 .6-8.5 2.5-8.5 1.3 0 1.8 1.2 3 1.2S13.7 7 15 7c1.9 0 2.5 4.5 2.5 8.5" />
      <path d="M6.8 13h10.4" />
    </Icon>
  ),
  wave: (
    <Icon>
      <path d="M7 11V5.5a1.5 1.5 0 0 1 3 0V10" />
      <path d="M10 9.5V4a1.5 1.5 0 0 1 3 0v6" />
      <path d="M13 9.5V5.5a1.5 1.5 0 0 1 3 0V12" />
      <path d="M16 10a1.5 1.5 0 0 1 3 0v3a7 7 0 0 1-7 7h-.5A6.5 6.5 0 0 1 5 13.5L4.2 11a1.5 1.5 0 0 1 2.8-1l1 2" />
    </Icon>
  ),
  soundOn: (
    <Icon>
      <path d="M4 10v4h4l5 4V6L8 10z" />
      <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" />
    </Icon>
  ),
  soundOff: (
    <Icon>
      <path d="M4 10v4h4l5 4V6L8 10z" />
      <path d="m17 9.5 5 5m0-5-5 5" />
    </Icon>
  ),
};

export default function MascotStage({
  className = "",
  greeting = `Hi, I'm ${site.mascot.name}. Tap me, drag to spin, or try the buttons.`,
  showControls = true,
  cameraZ = 10,
}: {
  className?: string;
  greeting?: string;
  showControls?: boolean;
  cameraZ?: number;
}) {
  const ref = useRef<CinderHandle>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const [line, setLine] = useState<string | null>(greeting);
  const [visible, setVisible] = useState(true);
  const [water, setWater] = useState(0);
  const [heat, setHeat] = useState(0);
  const [dancing, setDancing] = useState(false);
  const [hatOn, setHatOn] = useState(false);
  const [sound, setSound] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const i = useRef(0);
  const soundRef = useRef(false);
  soundRef.current = sound;

  const say = useCallback((s: string, ms = 3200) => {
    setLine(s);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setLine(null), ms);
  }, []);

  useEffect(() => {
    timer.current = setTimeout(() => setLine(null), 5500);
    return () => clearTimeout(timer.current);
  }, []);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // mirror Cinder's heat (it cools down on its own) into the meter
  useEffect(() => {
    if (!visible) return;
    const id = setInterval(() => {
      const s = ref.current?.status();
      if (s) setHeat(s.heat);
    }, 250);
    return () => clearInterval(id);
  }, [visible]);

  // stop the music when the stage scrolls away or unmounts
  useEffect(() => {
    if (!visible) sfx.stopDance();
    else if (dancing && sound) sfx.startDance();
  }, [visible, dancing, sound]);
  useEffect(() => () => sfx.stopDance(), []);

  const onPoke = useCallback(() => {
    if (soundRef.current) sfx.whoosh();
    say(pokeLines[i.current++ % pokeLines.length]);
  }, [say]);
  const onIdle = useCallback(
    (m: string) => {
      if (Math.random() < 0.5) say(idleLines[m] ?? "", 2400);
    },
    [say],
  );

  const doWater = () => {
    const n = ref.current?.water() ?? -1;
    if (n < 0) return;
    if (sound) sfx.water();
    if (n === water) {
      say(bloomedLines[(i.current++) % bloomedLines.length], 3000);
      return;
    }
    setWater(n);
    say(waterLines[n - 1], n === MAX_WATER ? 4200 : 3000);
    if (n === MAX_WATER && sound) setTimeout(() => sfx.bloom(), 1500);
  };
  const doHeat = () => {
    const lvl = ref.current?.heatUp() ?? 0;
    setHeat(lvl);
    if (sound) sfx.heat(lvl);
    say(heatLines[Math.max(0, lvl - 1)], 2600);
  };
  const doDance = () => {
    const on = !dancing;
    setDancing(on);
    ref.current?.setDance(on);
    if (on) {
      say(danceLines[(i.current++) % danceLines.length], 2800);
      if (sound) sfx.startDance();
    } else {
      sfx.stopDance();
      say("Phew. I need a drink. Hint, hint.", 2600);
    }
  };
  const doHat = () => {
    const on = ref.current?.toggleHat() ?? false;
    setHatOn(on);
    if (sound) sfx.hat();
    say(on ? "Yeehaw. Fire-rated, of course." : "Hat's off to you.", 2400);
  };
  const doWave = () => {
    ref.current?.wave();
    if (sound) sfx.pop();
    say(idleLines.wave, 2400);
  };
  const doSound = () => {
    const on = !sound;
    setSound(on);
    if (on) {
      sfx.unlock();
      sfx.mute(false);
      sfx.pop();
      if (dancing) sfx.startDance();
    } else {
      sfx.stopDance();
      sfx.mute(true);
    }
  };

  const heatPct = Math.min(1, heat / 3);
  const buttons: { id: string; label: string; icon: ReactNode; onClick: () => void; pressed?: boolean }[] = [
    { id: "water", label: "Water me", icon: icons.water, onClick: doWater },
    { id: "heat", label: "Heat up", icon: icons.heat, onClick: doHeat },
    { id: "dance", label: dancing ? "Stop" : "Dance", icon: icons.dance, onClick: doDance, pressed: dancing },
    { id: "hat", label: "Hat", icon: icons.hat, onClick: doHat, pressed: hatOn },
    { id: "wave", label: "Wave", icon: icons.wave, onClick: doWave },
    { id: "sound", label: sound ? "Sound on" : "Sound off", icon: sound ? icons.soundOn : icons.soundOff, onClick: doSound, pressed: sound },
  ];

  return (
    <div ref={wrap} className={`relative flex flex-col ${className}`}>
      <div className="relative min-h-0 flex-1">
        <Canvas
          frameloop={visible ? "always" : "never"}
          dpr={[1, 1.75]}
          camera={{ position: [0, 2.4, cameraZ], fov: 32 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          style={{ touchAction: "pan-y" }}
          aria-label={`${site.mascot.name}, the Upper Edgee mascot: an interactive 3D flaming cactus wearing sunglasses`}
          role="img"
          onCreated={({ camera }) => camera.lookAt(0, 2.25, 0)}
        >
          <ambientLight intensity={0.35} />
          <hemisphereLight args={["#ffd9b0", "#1a1412", 0.6]} />
          <directionalLight position={[4, 6, 5]} intensity={1.1} color="#ffe2c4" />
          <directionalLight position={[-5, 3, -4]} intensity={1.4} color="#c27a45" />
          <Cinder ref={ref} onPoke={onPoke} onIdle={onIdle} />
          <ContactShadows position={[0, 0.005, 0]} opacity={0.65} scale={6} blur={2.6} far={3} color="#000000" />
        </Canvas>

        <AnimatePresence>
          {line && (
            <motion.div
              key={line}
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="pointer-events-none absolute left-1/2 top-[2%] max-w-[86%] -translate-x-1/2 rounded-2xl border border-white/10 bg-ink/85 px-4 py-2.5 text-center text-sm text-cream shadow-xl backdrop-blur sm:max-w-sm"
            >
              {line}
              <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-white/10 bg-ink/85" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {showControls && (
        <div className="relative z-10 mx-auto mt-2 w-full max-w-xl">
          <div className="mb-2 flex items-center justify-center gap-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-stone">
            <span className="flex items-center gap-2" aria-label={`Watered ${water} of ${MAX_WATER} times`}>
              Water
              {Array.from({ length: MAX_WATER }, (_, k) => (
                <span key={k} className={`h-2 w-2 rounded-full transition ${k < water ? "bg-sky-300 shadow-[0_0_8px_rgba(125,211,252,.8)]" : "bg-white/15"}`} />
              ))}
            </span>
            <span className="flex items-center gap-2" aria-label={`Heat level ${Math.round(heat)} of 3`}>
              Heat
              <span className="relative h-1.5 w-20 overflow-hidden rounded-full bg-white/10">
                <span
                  className="absolute inset-y-0 left-0 rounded-full transition-[width] duration-300"
                  style={{
                    width: `${Math.max(4, heatPct * 100)}%`,
                    background: heatPct > 0.8 ? "linear-gradient(90deg,#ff6a1f,#ffb347,#9ad7ff)" : "linear-gradient(90deg,#c27a45,#ff6a1f,#ffb347)",
                  }}
                />
              </span>
            </span>
          </div>
          <div role="toolbar" aria-label={`Play with ${site.mascot.name}`} className="grid grid-cols-6 gap-1 rounded-2xl border border-white/10 bg-ink/70 p-1.5 backdrop-blur">
            {buttons.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={b.onClick}
                aria-pressed={b.pressed}
                className={`flex flex-col items-center gap-1 rounded-xl px-1 py-2 text-[11px] font-semibold transition sm:text-xs ${
                  b.pressed ? "bg-ember/15 text-flame" : "text-stone-light hover:bg-white/5 hover:text-cream"
                } ${b.id === "water" ? "hover:text-sky-300" : ""}`}
              >
                {b.icon}
                <span className="whitespace-nowrap">{b.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
