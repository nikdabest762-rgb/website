"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Calm desert campfire ambience, made live in the browser (no audio files):
 * a soft crackling fire, a light breeze, a low drone and slow, reverb-washed guitar-like plucks.
 * Browsers only allow sound after the visitor interacts, so it starts on the first tap, click or key press,
 * and the floating button turns it off (remembered for the visit and future visits).
 */
const KEY = "ue-sound";
// D minor pentatonic across two octaves (MIDI)
const SCALE = [50, 53, 55, 57, 60, 62, 65, 67, 69, 72];

type Engine = { ctx: AudioContext; master: GainNode; stop: () => void };

function makeEngine(): Engine | null {
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  const ctx = new AC();
  const master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);

  // reverb from a generated impulse
  const verb = ctx.createConvolver();
  const len = ctx.sampleRate * 3.2;
  const ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = ir.getChannelData(c);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
  }
  verb.buffer = ir;
  const verbGain = ctx.createGain();
  verbGain.gain.value = 0.55;
  verb.connect(verbGain).connect(master);

  // shared noise buffer
  const nb = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const nd = nb.getChannelData(0);
  let last = 0;
  for (let i = 0; i < nd.length; i++) {
    const w = Math.random() * 2 - 1;
    last = (last + 0.02 * w) / 1.02; // brown-ish
    nd[i] = last * 3.2;
  }
  const loopNoise = () => {
    const s = ctx.createBufferSource();
    s.buffer = nb;
    s.loop = true;
    return s;
  };

  // fire bed (low rumble)
  const bed = loopNoise();
  const bedLp = ctx.createBiquadFilter();
  bedLp.type = "lowpass";
  bedLp.frequency.value = 420;
  const bedGain = ctx.createGain();
  bedGain.gain.value = 0.22;
  bed.connect(bedLp).connect(bedGain).connect(master);
  bed.start();

  // breeze
  const wind = loopNoise();
  const windBp = ctx.createBiquadFilter();
  windBp.type = "bandpass";
  windBp.frequency.value = 700;
  windBp.Q.value = 0.7;
  const windGain = ctx.createGain();
  windGain.gain.value = 0.05;
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.07;
  const lfoAmt = ctx.createGain();
  lfoAmt.gain.value = 380;
  lfo.connect(lfoAmt).connect(windBp.frequency);
  lfo.start();
  wind.playbackRate.value = 0.7;
  wind.connect(windBp).connect(windGain).connect(master);
  wind.start();

  // low drone (D2 + A2)
  const droneGain = ctx.createGain();
  droneGain.gain.value = 0.035;
  const droneLp = ctx.createBiquadFilter();
  droneLp.type = "lowpass";
  droneLp.frequency.value = 600;
  droneLp.connect(droneGain);
  droneGain.connect(master);
  droneGain.connect(verb);
  const drones = [73.42, 110, 73.6].map((f, i) => {
    const o = ctx.createOscillator();
    o.type = i === 1 ? "triangle" : "sine";
    o.frequency.value = f;
    o.connect(droneLp);
    o.start();
    return o;
  });

  const hz = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

  // crackles
  const crackle = () => {
    const t = ctx.currentTime;
    const s = ctx.createBufferSource();
    s.buffer = nb;
    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 1400 + Math.random() * 2600;
    const g = ctx.createGain();
    const a = 0.05 + Math.random() * 0.14;
    g.gain.setValueAtTime(a, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.015 + Math.random() * 0.05);
    s.connect(hp).connect(g).connect(master);
    s.start(t, Math.random() * 1.5, 0.08);
  };

  // guitar-ish pluck
  const pluck = (m: number, when: number, vel = 1) => {
    const o = ctx.createOscillator();
    const o2 = ctx.createOscillator();
    o.type = "triangle";
    o2.type = "sawtooth";
    o.frequency.value = hz(m);
    o2.frequency.value = hz(m) * 1.002;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(2400, when);
    lp.frequency.exponentialRampToValueAtTime(500, when + 1.2);
    const g = ctx.createGain();
    const g2 = ctx.createGain();
    g2.gain.value = 0.18;
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(0.09 * vel, when + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, when + 3.2);
    o.connect(lp);
    o2.connect(g2).connect(lp);
    lp.connect(g);
    g.connect(master);
    g.connect(verb);
    o.start(when);
    o2.start(when);
    o.stop(when + 3.3);
    o2.stop(when + 3.3);
  };

  let idx = 4;
  let alive = true;
  let crackleTimer = 0;
  let phraseTimer = 0;
  const scheduleCrackle = () => {
    if (!alive) return;
    crackle();
    if (Math.random() < 0.3) setTimeout(crackle, 40 + Math.random() * 80);
    crackleTimer = window.setTimeout(scheduleCrackle, 120 + Math.random() * 900);
  };
  const phrase = () => {
    if (!alive) return;
    const t = ctx.currentTime + 0.05;
    const notes = 3 + Math.floor(Math.random() * 4);
    let at = t;
    for (let i = 0; i < notes; i++) {
      idx = Math.max(0, Math.min(SCALE.length - 1, idx + [-2, -1, -1, 1, 1, 2][Math.floor(Math.random() * 6)]));
      pluck(SCALE[idx], at, 0.6 + Math.random() * 0.4);
      if (i === 0) pluck(SCALE[idx] - 12, at, 0.5);
      at += 0.45 + Math.random() * 0.7;
    }
    phraseTimer = window.setTimeout(phrase, (at - t) * 1000 + 2500 + Math.random() * 4000);
  };
  scheduleCrackle();
  phraseTimer = window.setTimeout(phrase, 1200);

  return {
    ctx,
    master,
    stop: () => {
      alive = false;
      clearTimeout(crackleTimer);
      clearTimeout(phraseTimer);
      [bed, wind, lfo, ...drones].forEach((n) => {
        try {
          n.stop();
        } catch {}
      });
      ctx.close().catch(() => {});
    },
  };
}

export default function AmbientAudio() {
  const [on, setOn] = useState(true);
  const [playing, setPlaying] = useState(false);
  const eng = useRef<Engine | null>(null);
  const onRef = useRef(on);
  onRef.current = on;

  const fade = (to: number) => {
    const e = eng.current;
    if (!e) return;
    const t = e.ctx.currentTime;
    e.master.gain.cancelScheduledValues(t);
    e.master.gain.setValueAtTime(e.master.gain.value, t);
    e.master.gain.linearRampToValueAtTime(to, t + (to ? 3 : 0.6));
  };

  const start = () => {
    if (!eng.current) eng.current = makeEngine();
    const e = eng.current;
    if (!e) return;
    e.ctx.resume().catch(() => {});
    fade(0.55);
    setPlaying(true);
  };

  useEffect(() => {
    let pref = "on";
    try {
      pref = localStorage.getItem(KEY) ?? "on";
    } catch {}
    if (pref === "off") setOn(false);
    const first = (ev: Event) => {
      if ((ev.target as Element | null)?.closest?.("[data-ambient-toggle]")) return remove();
      if (onRef.current) start();
      remove();
    };
    const evs = ["pointerdown", "keydown", "touchstart"] as const;
    const remove = () => evs.forEach((ev) => window.removeEventListener(ev, first));
    evs.forEach((ev) => window.addEventListener(ev, first, { passive: true }));
    const vis = () => {
      const e = eng.current;
      if (!e) return;
      if (document.hidden) e.ctx.suspend().catch(() => {});
      else if (onRef.current) e.ctx.resume().catch(() => {});
    };
    document.addEventListener("visibilitychange", vis);
    // step back while Gilly's jingle plays, then ease back in
    const dip = (ev: Event) => {
      const e = eng.current;
      if (!e || !onRef.current) return;
      const secs = (ev as CustomEvent<number>).detail;
      const g = e.master.gain;
      const t = e.ctx.currentTime;
      g.cancelScheduledValues(t);
      g.setValueAtTime(g.value, t);
      if (secs) {
        g.linearRampToValueAtTime(0.03, t + 0.3);
        g.setValueAtTime(0.03, t + secs);
      }
      g.linearRampToValueAtTime(0.55, t + secs + 2.5);
    };
    window.addEventListener("ue-music-dip", dip);
    return () => {
      remove();
      window.removeEventListener("ue-music-dip", dip);
      document.removeEventListener("visibilitychange", vis);
      eng.current?.stop();
      eng.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggle = () => {
    // music "on" but not started yet (no tap so far): this tap starts it
    if (on && !playing) return start();
    const next = !on;
    setOn(next);
    try {
      localStorage.setItem(KEY, next ? "on" : "off");
    } catch {}
    if (next) start();
    else {
      fade(0);
      setPlaying(false);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      data-ambient-toggle
      aria-pressed={on}
      aria-label={on ? "Turn off campfire music" : "Turn on campfire music"}
      className="fixed bottom-[92px] left-3 z-40 flex items-center gap-2 rounded-full border border-white/15 bg-ink/80 p-3 sm:px-3.5 sm:py-2.5 text-xs font-semibold text-cream shadow-lg shadow-black/40 backdrop-blur transition hover:border-copper lg:bottom-5"
    >
      <span aria-hidden="true" className="flex h-4 items-end gap-[3px]">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-[3px] rounded-full bg-flame"
            style={{ height: playing && on ? undefined : 4, animation: playing && on ? `ue-eq 0.9s ${i * 0.15}s ease-in-out infinite alternate` : "none" }}
          />
        ))}
      </span>
      <span className="hidden sm:inline">{on ? (playing ? "Campfire music on" : "Tap anywhere for campfire music") : "Music off"}</span>
    </button>
  );
}
