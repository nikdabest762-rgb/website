"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Gilly, { CANS, type GillyHandle } from "./Gilly";
import { sfx } from "./sfx";
import { site } from "@/lib/site";

const pokeLines = [
  "Easy, partner. Trigger finger's ticklish.",
  "Name's Gilly. Gilly the Kid.",
  "This town's big enough for the both of us. Pull up a log.",
  "Pro tip: book your chimney sweep before the first cold snap.",
  "Only thing I run out of town is creosote.",
  "Draft's good, fire's hot, coffee's on.",
];
const idleLines: Record<string, string> = {
  look: "Quiet night. I like it.",
  twirl: "Still got it.",
  tip: "Howdy from the high desert!",
  tongue: "Smells like mesquite.",
};
const shotLines = ["One can down.", "Two for two.", "Three for three. Fastest claws in Arizona."];
const twirlLines = ["Took me years to stop droppin' it.", "Little somethin' I picked up in Chino Valley."];
const heatLines = ["Throw another log on…", "Now we're cookin'.", "MAX HEAT. Mind the marshmallow."];
const danceLines = ["Boot-scootin', minus the boots.", "Clear the dance floor, folks."];

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}
const icons = {
  draw: (
    <Icon>
      <circle cx="12" cy="12" r="7.5" />
      <circle cx="12" cy="12" r="2" />
      <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
    </Icon>
  ),
  twirl: (
    <Icon>
      <path d="M20 12a8 8 0 1 1-2.6-5.9" />
      <path d="M20.5 3v4.5H16" />
      <circle cx="12" cy="12" r="1.8" />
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

/** Backs the camera up on narrow screens so the cans and the campfire stay in frame. */
function FitCamera() {
  const { camera, size } = useThree();
  useEffect(() => {
    const half = Math.tan((16 * Math.PI) / 180);
    camera.position.z = Math.max(8.7, 4.9 / (2 * half * (size.width / size.height)));
    camera.lookAt(0, 1.95, 0);
  }, [camera, size]);
  return null;
}

/** A desert sunset behind him, so his dark markings read against the page. */
function Backdrop() {
  return (
    <svg viewBox="0 0 640 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="absolute inset-0 h-full w-full [mask-image:radial-gradient(50%_56%_at_50%_50%,black_55%,transparent)]">
      <defs>
        <linearGradient id="gk-sun" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9a05a" />
          <stop offset=".5" stopColor="#a8432a" />
          <stop offset="1" stopColor="#5a1c1c" />
        </linearGradient>
        <linearGradient id="gk-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a1326" stopOpacity="0" />
          <stop offset="1" stopColor="#6a2a26" />
        </linearGradient>
      </defs>
      <rect width="640" height="430" fill="url(#gk-sky)" />
      <circle cx="320" cy="262" r="176" fill="url(#gk-sun)" opacity=".82" />
      <path d="M0 392 L60 388 L76 340 L150 336 L164 384 L236 392 L250 366 L300 364 L312 392 L420 396 L436 330 L450 326 L456 300 L520 298 L530 332 L556 336 L572 388 L640 392 V520 H0Z" fill="#46201c" />
      <path d="M0 424 Q170 402 330 414 T640 410 V520 H0Z" fill="#2b1713" />
      <g fill="#24140f">
        <path d="M92 430 V330 q0 -11 10 -11 q10 0 10 11 V430Z M92 384 h-14 q-9 0 -9 -9 v-22 q0 -6 6 -6 q6 0 6 6 v18 h11Z M112 372 h13 q9 0 9 -9 v-20 q0 -6 -6 -6 q-6 0 -6 6 v16 h-10Z" />
        <path d="M566 426 V350 q0 -9 8 -9 q8 0 8 9 V426Z M582 392 h11 q7 0 7 -7 v-16 q0 -5 -5 -5 q-5 0 -5 5 v13 h-8Z" />
      </g>
    </svg>
  );
}

export default function MascotStage({
  className = "",
  greeting = `Howdy, I'm ${site.mascot.fullName}. Tap me, drag to spin, or try the buttons.`,
  showControls = true,
}: {
  className?: string;
  greeting?: string;
  showControls?: boolean;
}) {
  const ref = useRef<GillyHandle>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const [line, setLine] = useState<string | null>(greeting);
  const [visible, setVisible] = useState(true);
  const [cans, setCans] = useState(0);
  const [calm, setCalm] = useState(false);
  const [heat, setHeat] = useState(0);
  const [dancing, setDancing] = useState(false);
  const [sound, setSound] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const i = useRef(0);
  /** He starts quiet. Tapping him turns sound on, unless the visitor has turned it off. */
  const mutedByUser = useRef(false);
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

  // mirror his state (the fire cools and the cans reset on their own) into the meters
  useEffect(() => {
    if (!visible) return;
    const id = setInterval(() => {
      const s = ref.current?.status();
      if (!s) return;
      setHeat(s.heat);
      setCans(s.cans);
    }, 250);
    return () => clearInterval(id);
  }, [visible]);

  // stop the music when the stage scrolls away or unmounts
  useEffect(() => {
    if (!visible) {
      sfx.stopDance();
      sfx.stopJingle();
    }
    else if (dancing && sound) sfx.startDance();
  }, [visible, dancing, sound]);
  useEffect(
    () => () => {
      sfx.stopDance();
      sfx.stopJingle();
    },
    [],
  );

  useEffect(() => setCalm(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);

  const onShot = useCallback(() => {
    if (soundRef.current) sfx.shot();
  }, []);
  const onPoke = useCallback(() => {
    if (!mutedByUser.current) {
      setSound(true);
      sfx.unlock();
      sfx.mute(false);
      sfx.jingle();
    }
    say(pokeLines[i.current++ % pokeLines.length]);
  }, [say]);
  const onIdle = useCallback(
    (m: string) => {
      if (Math.random() < 0.5) say(idleLines[m] ?? "", 2400);
    },
    [say],
  );

  const doDraw = () => {
    const n = ref.current?.draw() ?? -1;
    if (n < 0) return;
    setCans(n);
    say(shotLines[n - 1], n === CANS ? 4200 : 2600);
    if (n === CANS && sound) setTimeout(() => sfx.fanfare(), 1500);
  };
  const doTwirl = () => {
    ref.current?.twirl();
    if (sound) sfx.twirl();
    say(twirlLines[i.current++ % twirlLines.length], 2400);
  };
  const doHeat = () => {
    const lvl = ref.current?.stoke() ?? 0;
    setHeat(lvl);
    if (sound) sfx.heat(lvl);
    say(heatLines[Math.max(0, lvl - 1)], 2600);
  };
  const doDance = () => {
    const on = !dancing;
    setDancing(on);
    ref.current?.setDance(on);
    if (on) {
      sfx.stopJingle();
      say(danceLines[(i.current++) % danceLines.length], 2800);
      if (sound) sfx.startDance();
    } else {
      sfx.stopDance();
      say("Phew. These claws weren't made for two-steppin'.", 2600);
    }
  };
  const doHat = () => {
    ref.current?.tipHat();
    if (sound) sfx.hat();
    say(idleLines.tip, 2400);
  };
  const doSound = () => {
    const on = !sound;
    setSound(on);
    mutedByUser.current = !on;
    if (on) {
      sfx.unlock();
      sfx.mute(false);
      sfx.pop();
      if (dancing) sfx.startDance();
    } else {
      sfx.stopDance();
      sfx.stopJingle();
      sfx.mute(true);
    }
  };

  const heatPct = Math.min(1, heat / 3);
  const buttons: { id: string; label: string; icon: ReactNode; onClick: () => void; pressed?: boolean }[] = [
    { id: "draw", label: "Draw!", icon: icons.draw, onClick: doDraw },
    { id: "twirl", label: "Twirl", icon: icons.twirl, onClick: doTwirl },
    { id: "heat", label: "Stoke fire", icon: icons.heat, onClick: doHeat },
    { id: "dance", label: dancing ? "Stop" : "Dance", icon: icons.dance, onClick: doDance, pressed: dancing },
    { id: "hat", label: "Tip hat", icon: icons.hat, onClick: doHat },
    { id: "sound", label: sound ? "Sound on" : "Sound", icon: sound ? icons.soundOn : icons.soundOff, onClick: doSound, pressed: sound },
  ];

  return (
    <div ref={wrap} className={`relative flex flex-col ${className}`}>
      <div className="relative min-h-0 flex-1">
        <Backdrop />
        <Canvas
          frameloop={visible ? "always" : "never"}
          dpr={[1, 1.75]}
          camera={{ position: [0, 2.3, 9], fov: 32 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          style={{ touchAction: "pan-y", position: "relative" }}
          aria-label={`${site.mascot.name}, the Upper Edgee mascot: an interactive 3D Gila monster gunslinger in a cowboy hat, roasting a marshmallow by a campfire`}
          role="img"
          onCreated={({ camera }) => camera.lookAt(0, 1.95, 0)}
        >
          <ambientLight intensity={0.35} />
          <hemisphereLight args={["#ffd9b0", "#1a1412", 0.6]} />
          <directionalLight position={[4, 6, 5]} intensity={1.1} color="#ffe2c4" />
          <directionalLight position={[-5, 4, -4]} intensity={2.6} color="#ffb27a" />
          <directionalLight position={[4, 4, -4]} intensity={1.6} color="#8fb0ff" />
          <FitCamera />
          <Gilly ref={ref} onPoke={onPoke} onIdle={onIdle} onShot={onShot} calm={calm} />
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
            <span className="flex items-center gap-2" aria-label={`${cans} of ${CANS} cans hit`}>
              Cans
              {Array.from({ length: CANS }, (_, k) => (
                <span key={k} className={`h-2 w-2 rounded-full transition ${k < cans ? "bg-flame shadow-[0_0_8px_rgba(255,179,71,.8)]" : "bg-white/15"}`} />
              ))}
            </span>
            <span className="flex items-center gap-2" aria-label={`Fire level ${Math.round(heat)} of 3`}>
              Fire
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
                }`}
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
