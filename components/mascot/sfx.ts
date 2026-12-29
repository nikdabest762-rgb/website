/*
 * Tiny synthesized sound kit for Gilly (Web Audio, no audio files).
 * Nothing plays until a visitor turns sound on, and the AudioContext is only
 * created inside that click, so browsers' autoplay rules are respected.
 */

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let noiseBuf: AudioBuffer | null = null;
let tune: AudioBuffer | null = null;
let tuneWanted = false;
let tuneSrc: AudioBufferSourceNode | null = null;
let loop: ReturnType<typeof setInterval> | null = null;

function ac() {
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.55;
    master.connect(ctx.destination);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function noise(dur: number, type: BiquadFilterType, f0: number, f1: number, vol: number, at = 0) {
  const c = ac();
  const t = c.currentTime + at;
  const src = c.createBufferSource();
  src.buffer = noiseBuf;
  src.loop = true;
  const f = c.createBiquadFilter();
  f.type = type;
  f.frequency.setValueAtTime(f0, t);
  f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.05, dur / 4));
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(master!);
  src.start(t, Math.random());
  src.stop(t + dur + 0.05);
}

function tone(freq: number, dur: number, type: OscillatorType, vol: number, at = 0, slideTo?: number) {
  const c = ac();
  const t = c.currentTime + at;
  const o = c.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(master!);
  o.start(t);
  o.stop(t + dur + 0.05);
}

export const sfx = {
  unlock() {
    ac();
  },
  whoosh() {
    noise(0.7, "bandpass", 300, 2400, 0.5);
    noise(0.9, "lowpass", 180, 900, 0.35, 0.05);
  },
  /** Cartoon six-shooter: a dry crack, a low thump, then the can pinging away. */
  shot() {
    noise(0.16, "highpass", 1800, 500, 0.5);
    noise(0.35, "lowpass", 900, 120, 0.5);
    tone(1500, 0.28, "triangle", 0.1, 0.06, 900);
    tone(2300, 0.2, "sine", 0.06, 0.12, 1700);
  },
  twirl() {
    for (let i = 0; i < 6; i++) noise(0.07, "bandpass", 1200, 2600, 0.12, i * 0.13);
  },
  fanfare() {
    [392, 523.25, 659.25, 783.99].forEach((f, i) => tone(f, 0.4, "triangle", 0.14, i * 0.1));
  },
  heat(level: number) {
    noise(0.6 + level * 0.15, "lowpass", 200, 1500 + level * 800, 0.45);
    tone(70 + level * 15, 0.5, "sawtooth", 0.08, 0, 140 + level * 30);
  },
  hat() {
    tone(330, 0.12, "triangle", 0.12);
    tone(495, 0.18, "triangle", 0.12, 0.1);
  },
  pop() {
    tone(520, 0.12, "sine", 0.12, 0, 900);
  },
  /**
   * Gilly's jingle, an original tune (scripts/make-jingle.mts). Loaded on the first tap.
   * The campfire music dips while it plays (see AmbientAudio).
   */
  async jingle() {
    const c = ac();
    if (tuneWanted || loop) return;
    tuneWanted = true;
    try {
      tune ??= await c.decodeAudioData(await (await fetch("/audio/gilly-jingle.mp3")).arrayBuffer());
    } catch {
      tuneWanted = false;
    }
    if (!tune || !tuneWanted) return;
    const src = c.createBufferSource();
    src.buffer = tune;
    src.connect(master!);
    src.onended = () => {
      if (tuneSrc === src) {
        tuneSrc = null;
        tuneWanted = false;
      }
    };
    src.start();
    tuneSrc = src;
    window.dispatchEvent(new CustomEvent("ue-music-dip", { detail: tune.duration }));
  },
  stopJingle() {
    tuneWanted = false;
    if (!tuneSrc) return;
    tuneSrc.stop();
    tuneSrc = null;
    window.dispatchEvent(new CustomEvent("ue-music-dip", { detail: 0 }));
  },
  /** A simple desert-rock loop at 120 bpm: kick, hats, bass and a twangy lick. */
  startDance() {
    const c = ac();
    if (loop) return;
    const bass = [82.41, 82.41, 98, 110, 82.41, 82.41, 123.47, 110];
    const lick = [329.63, 0, 392, 0, 440, 392, 329.63, 0, 293.66, 0, 329.63, 0, 0, 0, 246.94, 0];
    let step = 0;
    const shaper = c.createWaveShaper();
    const curve = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      const x = (i / 128) - 1;
      curve[i] = Math.tanh(x * 3);
    }
    shaper.curve = curve;
    shaper.connect(master!);
    const tick = () => {
      const s = step++ % 16;
      if (s % 4 === 0) tone(110, 0.18, "sine", 0.5, 0, 45); // kick
      if (s % 2 === 1) noise(0.05, "highpass", 7000, 9000, 0.12); // hat
      if (s % 8 === 4) noise(0.14, "bandpass", 1800, 1200, 0.25); // clap
      if (s % 2 === 0) tone(bass[(s / 2) % 8], 0.22, "sawtooth", 0.09);
      const f = lick[s];
      if (f) {
        const t = c.currentTime;
        const o = c.createOscillator();
        o.type = "sawtooth";
        o.frequency.setValueAtTime(f * 0.97, t);
        o.frequency.exponentialRampToValueAtTime(f, t + 0.04);
        const g = c.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.06, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
        o.connect(g).connect(shaper);
        o.start(t);
        o.stop(t + 0.35);
      }
    };
    tick();
    loop = setInterval(tick, 125);
  },
  stopDance() {
    if (loop) clearInterval(loop);
    loop = null;
  },
  /** Igniter clicks, then a soft gas whoosh. Kept quiet. */
  ignite() {
    noise(0.03, "highpass", 5000, 7000, 0.18);
    noise(0.03, "highpass", 5000, 7000, 0.15, 0.12);
    noise(0.8, "bandpass", 250, 1600, 0.22, 0.2);
  },
  /** A soft puff as the flame goes out. */
  snuff() {
    noise(0.45, "lowpass", 600, 150, 0.16);
  },
  mute(on: boolean) {
    if (master && ctx) master.gain.setTargetAtTime(on ? 0 : 0.55, ctx.currentTime, 0.05);
  },
};
