/*
 * Gilly's jingle: an original two-bar country-blues turnaround in E, written for
 * Upper Edgee. Slow shuffle, plucked guitar, bass and brushes. Everything is
 * synthesized here, so there are no samples or recordings to license.
 *
 * To change it, edit the notes and run:
 *   node --experimental-strip-types scripts/make-jingle.mts /tmp/gilly.wav
 *   ffmpeg -y -i /tmp/gilly.wav -b:a 96k public/audio/gilly-jingle.mp3
 */

import { writeFileSync } from "node:fs";

const BEAT = 60 / 76;
const JINGLE_SECONDS = 10 * BEAT;

const hz = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

/** [beat, notes low to high, loudness] */
const STRUMS: [number, number[], number][] = [
  [0, [40, 47, 52, 56, 62, 64], 0.5],
  [1.67, [56, 62, 64], 0.22],
  [2, [45, 52, 55, 61, 64], 0.45],
  [3.67, [55, 61, 64], 0.22],
  [4, [40, 47, 52, 56, 62], 0.42],
  [5, [47, 51, 57, 59], 0.45],
  [6, [40, 47, 52, 56, 59, 64], 0.55],
];
/** [beat, note, length in beats, loudness, semitones to bend up from] */
const LEAD: [number, number, number, number, number?][] = [
  [0.67, 71, 0.6, 0.6],
  [1, 76, 0.7, 0.85],
  [1.67, 74, 0.5, 0.65],
  [2, 73, 0.6, 0.8, 1],
  [2.67, 69, 0.4, 0.6],
  [3, 67, 0.6, 0.7],
  [3.67, 64, 0.5, 0.6],
  [4, 68, 0.6, 0.85, 1],
  [4.67, 71, 0.4, 0.6],
  [5, 69, 0.33, 0.7],
  [5.33, 66, 0.33, 0.6],
  [5.67, 63, 0.4, 0.65],
  [6, 64, 3, 0.9],
  [6.67, 71, 2, 0.35],
  [7, 76, 2.5, 0.4],
];
const BASS: [number, number][] = [[0, 28], [1, 32], [2, 33], [3, 37], [4, 28], [5, 35], [6, 28]];

/** Render the whole jingle to mono samples. */
function renderJingle(rate: number) {
  const out = new Float32Array(Math.ceil(JINGLE_SECONDS * rate));
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;

  /** Plucked string (Karplus-Strong), with an optional bend up into the note. */
  const pluck = (at: number, midi: number, len: number, vel: number, bright: number, bend = 0) => {
    const start = Math.floor(at * rate);
    const n = Math.min(out.length - start, Math.floor((len + 0.25) * rate));
    const period = rate / hz(midi - bend);
    const size = Math.ceil(period) + 2;
    const line = new Float32Array(size);
    let lp = 0;
    let mean = 0;
    for (let i = 0; i < size; i++) {
      lp += bright * (rnd() - lp);
      line[i] = lp;
      mean += lp / size;
    }
    let peak = 0.001;
    for (let i = 0; i < size; i++) peak = Math.max(peak, Math.abs((line[i] -= mean)));
    const loss = Math.pow(0.03, 1 / (hz(midi) * (midi < 50 ? 5 : 4.2)));
    let w = 0;
    let prev = 0;
    for (let i = 0; i < n; i++) {
      const t = i / rate;
      const vib = t > 0.35 ? Math.sin(t * 33) * 0.0025 : 0;
      const d = rate / (hz(midi - bend * Math.max(0, 1 - t / 0.14)) * (1 + vib)) - 0.5;
      const pos = (w - d + size * 2) % size;
      const a = Math.floor(pos);
      const s = line[a] + (line[(a + 1) % size] - line[a]) * (pos - a);
      line[w] = (s + prev) * 0.5 * loss;
      prev = s;
      w = (w + 1) % size;
      const end = Math.min(1, (len + 0.25 - t) / 0.25);
      out[start + i] += (s / peak) * vel * end;
    }
  };
  const brush = (at: number, len: number, vel: number) => {
    const start = Math.floor(at * rate);
    let lp = 0;
    for (let i = 0; i < len * rate && start + i < out.length; i++) {
      const x = rnd();
      lp += 0.35 * (x - lp);
      const t = i / (len * rate);
      out[start + i] += (x - lp) * vel * Math.min(1, t * 12) * Math.pow(1 - t, 2);
    }
  };

  for (const [b, notes, v] of STRUMS) notes.forEach((m, i) => pluck(b * BEAT + i * 0.018, m, b === 6 ? 2.8 : 1.3, v * 0.32, 0.35));
  for (const [b, m, len, v, bend] of LEAD) pluck(b * BEAT + 0.01, m, len * BEAT, v * 0.5, 0.6, bend);
  for (const [b, m] of BASS) pluck(b * BEAT, m + 12, b === 6 ? 2.6 : BEAT * 0.9, 0.42, 0.12);
  for (let b = 0; b < 6; b++) {
    brush(b * BEAT, 0.12, b % 2 ? 0.16 : 0.05);
    brush((b + 0.67) * BEAT, 0.07, 0.05);
  }

  // a little slapback, then even out the level
  const lag = Math.floor(0.13 * rate);
  for (let i = out.length - 1; i >= lag; i--) out[i] += out[i - lag] * 0.22;
  let max = 0;
  for (const s of out) max = Math.max(max, Math.abs(s));
  for (let i = 0; i < out.length; i++) out[i] = Math.tanh((out[i] / max) * 2.4);
  max = 0;
  for (const s of out) max = Math.max(max, Math.abs(s));
  const fade = 1.4 * rate;
  for (let i = 0; i < out.length; i++) out[i] = (out[i] / max) * 0.85 * Math.min(1, (out.length - i) / fade);
  return out;
}

const rate = 44100;
const d = renderJingle(rate);
const wav = Buffer.alloc(44 + d.length * 2);
wav.write("RIFF", 0);
wav.writeUInt32LE(36 + d.length * 2, 4);
wav.write("WAVEfmt ", 8);
wav.writeUInt32LE(16, 16);
wav.writeUInt16LE(1, 20);
wav.writeUInt16LE(1, 22);
wav.writeUInt32LE(rate, 24);
wav.writeUInt32LE(rate * 2, 28);
wav.writeUInt16LE(2, 32);
wav.writeUInt16LE(16, 34);
wav.write("data", 36);
wav.writeUInt32LE(d.length * 2, 40);
d.forEach((x, i) => wav.writeInt16LE(Math.round(x * 32767), 44 + i * 2));
writeFileSync(process.argv[2], wav);
