// Every sound is made here from oscillators and noise, and goes to the kit's output.
// The bed is a furnace roar and a low drone with a trip hammer whose beat quickens as
// the run heats up. Effects follow what the shield, the metal and the moulds do.
import type { Kit } from '../platform/kit/types';

export interface Sound {
  /** playing: a run is on. heat: 1 at the start and rising. */
  update(dt: number, playing: boolean, heat: number): void;
  start(): void;
  swing(): void;
  /** A clang. note picks the metal's pitch, perfect rings longer. */
  strike(note: number, perfect: boolean): void;
  /** A ricochet: the hit, then the far rim. */
  ricochet(note: number): void;
  bounce(note: number): void;
  /** A swing that met nothing. */
  whiff(power: boolean): void;
  /** smashed: broken for points, or else the shield ran into it. */
  slag(smashed: boolean): void;
  crumble(): void;
  sweep(): void;
  best(): void;
  /** The pour climbs with the chain. */
  pour(note: number, chain: number): void;
  reject(): void;
  spill(count: number): void;
  chain(multiplier: number): void;
  /** The speed went up. */
  step(level: number): void;
  over(): void;
}

const ROOT = 146.83;
const SCALE = [0, 3, 5, 7, 10, 12, 15, 17, 19, 22, 24];
const step = (n: number): number => ROOT * Math.pow(2, SCALE[Math.max(0, Math.min(SCALE.length - 1, n))] / 12);

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const effects = ctx.createGain();
  effects.gain.value = 1.15;
  const squeeze = ctx.createDynamicsCompressor();
  squeeze.threshold.value = -14;
  squeeze.ratio.value = 5;
  effects.connect(squeeze).connect(out);

  // The hall answers: a short burst of decaying noise.
  const tail = ctx.createBuffer(2, Math.floor(ctx.sampleRate * 1.7), ctx.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = tail.getChannelData(channel);
    for (let i = 0; i < data.length; i += 1) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 3.5);
  }
  const hall = ctx.createConvolver();
  hall.buffer = tail;
  const wet = ctx.createGain();
  wet.gain.value = 0.22;
  effects.connect(hall).connect(wet).connect(squeeze);

  const hiss = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const grains = hiss.getChannelData(0);
  for (let i = 0; i < grains.length; i += 1) grains[i] = Math.random() * 2 - 1;

  // ---- the bed -------------------------------------------------------------
  const bed = ctx.createGain();
  bed.gain.value = 0;
  bed.connect(out);
  const roar = ctx.createBufferSource();
  roar.buffer = hiss;
  roar.loop = true;
  const roarBand = ctx.createBiquadFilter();
  roarBand.type = 'lowpass';
  roarBand.frequency.value = 220;
  const roarGain = ctx.createGain();
  roarGain.gain.value = 0.5;
  roar.connect(roarBand).connect(roarGain).connect(bed);
  roar.start();
  const droneBand = ctx.createBiquadFilter();
  droneBand.type = 'lowpass';
  droneBand.frequency.value = 180;
  droneBand.Q.value = 3;
  const droneGain = ctx.createGain();
  droneGain.gain.value = 0.16;
  droneBand.connect(droneGain).connect(bed);
  for (const [ratio, detune] of [[0.5, -6], [0.5, 7], [0.75, 0]]) {
    const saw = ctx.createOscillator();
    saw.type = 'sawtooth';
    saw.frequency.value = ROOT * ratio;
    saw.detune.value = detune;
    saw.connect(droneBand);
    saw.start();
  }

  // ---- building blocks -----------------------------------------------------
  const tone = (type: OscillatorType, from: number, to: number, seconds: number, level: number, delay = 0): void => {
    const at = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(from, at);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), at + seconds);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(level, at + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + seconds);
    osc.connect(gain).connect(effects);
    osc.start(at);
    osc.stop(at + seconds + 0.02);
  };
  const noise = (type: BiquadFilterType, from: number, to: number, q: number, seconds: number, level: number, delay = 0): void => {
    const at = ctx.currentTime + delay;
    const source = ctx.createBufferSource();
    source.buffer = hiss;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(from, at);
    filter.frequency.exponentialRampToValueAtTime(Math.max(30, to), at + seconds);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(level, at + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + seconds);
    source.connect(filter).connect(gain).connect(effects);
    source.start(at, Math.random() * 1.2);
    source.stop(at + seconds + 0.02);
  };

  let beat = 0;
  let count = 0;
  return {
    update(dt, playing, heat) {
      const now = ctx.currentTime;
      bed.gain.setTargetAtTime(playing ? 0.42 : 0.24, now, 0.4);
      roarBand.frequency.setTargetAtTime(200 + Math.min(900, (heat - 1) * 260), now, 0.5);
      droneBand.frequency.setTargetAtTime(170 + Math.min(700, (heat - 1) * 190), now, 0.5);
      if (!playing) { beat = 0; count = 0; return; }
      beat -= dt * Math.min(3.4, 0.75 + heat * 0.55);
      if (beat > 0) return;
      beat += 0.5;
      // Trip hammer: a heavy blow, then lighter answers.
      const place = count % 4;
      count += 1;
      if (place === 0) { tone('sine', 92, 40, 0.24, 0.5); noise('lowpass', 500, 120, 0.7, 0.1, 0.18); }
      else noise('bandpass', place === 2 ? 2300 : 4200, 1800, 5, 0.05, place === 2 ? 0.1 : 0.05);
      if (heat > 1.25 && place === 2) tone('triangle', ROOT / 2, ROOT / 2, 0.2, 0.16);
      if (heat > 1.6 && place % 2 === 1) tone('triangle', step(count % 8 < 4 ? 1 : 2) / 2, step(1) / 2, 0.14, 0.1);
    },
    start() { tone('triangle', step(0), step(0), 0.3, 0.2); tone('triangle', step(3), step(3), 0.5, 0.2, 0.1); },
    swing() { noise('bandpass', 500, 1700, 1.4, 0.15, 0.3); },
    whiff(power) { noise('lowpass', power ? 700 : 900, 200, 0.8, power ? 0.34 : 0.18, power ? 0.3 : 0.14); if (power) tone('triangle', 120, 62, 0.26, 0.25); },
    ricochet(note) {
      const base = step(note + 3) * 2;
      for (const [ratio, level] of [[1, 0.34], [1.5, 0.2], [2.76, 0.16], [5.4, 0.08]]) tone('sine', base * ratio, base * ratio * 1.004, 1.1 / Math.sqrt(ratio), level);
      noise('highpass', 2400, 7000, 0.7, 0.16, 0.42);
      tone('sine', 240, 48, 0.2, 0.7);
    },
    bounce(note) {
      const base = step(note + 5) * 2;
      for (const [ratio, level] of [[1, 0.24], [2.4, 0.14], [4.1, 0.08]]) tone('sine', base * ratio, base * ratio, 0.45 / Math.sqrt(ratio), level);
      noise('highpass', 4000, 6500, 0.7, 0.06, 0.26);
    },
    slag(smashed) {
      noise('lowpass', smashed ? 3200 : 1100, 180, 0.7, smashed ? 0.3 : 0.24, 0.55);
      noise('bandpass', 1500, 500, 2, 0.12, 0.35, 0.03);
      if (smashed) { tone('triangle', step(5), step(5), 0.25, 0.2, 0.03); return; }
      tone('square', 104, 58, 0.3, 0.2);
      tone('sine', 88, 40, 0.3, 0.6);
    },
    crumble() { noise('lowpass', 700, 160, 0.8, 0.22, 0.12); },
    sweep() { [2, 4, 6, 8].forEach((n, i) => { tone('triangle', step(n), step(n), 0.3, 0.18, i * 0.06); }); noise('bandpass', 700, 4200, 0.9, 0.5, 0.12); },
    best() { [3, 5, 7, 10].forEach((n, i) => { tone('triangle', step(n), step(n), 0.4, 0.2, i * 0.09); tone('sine', step(n) * 2, step(n) * 2, 0.5, 0.08, i * 0.09); }); },
    strike(note, perfect) {
      const base = step(note + 3) * 1.5;
      const length = perfect ? 0.95 : 0.5;
      for (const [ratio, level] of [[1, 0.3], [2.32, 0.18], [3.87, 0.11], [5.61, 0.07]]) tone('sine', base * ratio, base * ratio * 0.997, length / Math.sqrt(ratio), level * (perfect ? 1.15 : 0.85));
      noise('highpass', 3200, 5200, 0.7, 0.07, 0.34);
      tone('sine', 180, 60, 0.1, 0.4);
    },
    pour(note, chain) {
      noise('bandpass', 2600, 500, 0.8, 0.4, 0.16);
      const at = Math.min(6, Math.floor(chain / 4)) + (note % 2);
      tone('triangle', step(at + 2), step(at + 2), 0.28, 0.2, 0.02);
      tone('sine', step(at + 4), step(at + 4), 0.34, 0.14, 0.08);
    },
    reject() { tone('square', 150, 92, 0.2, 0.12); tone('square', 159, 97, 0.2, 0.1); },
    spill(onFloor) {
      tone('sine', 130, 34, 0.4, 0.75);
      noise('lowpass', 900, 160, 0.8, 0.28, 0.5);
      noise('highpass', 5200, 2600, 0.6, 0.9, 0.12, 0.05);
      tone('sawtooth', ROOT * (onFloor > 1 ? 0.94 : 1.06), ROOT * 0.7, 0.45, 0.1);
    },
    chain(multiplier) { for (let i = 0; i < 3; i += 1) tone('triangle', step(i * 2 + Math.min(4, multiplier - 2)), step(i * 2 + Math.min(4, multiplier - 2)), 0.22, 0.15, 0.1 + i * 0.07); },
    step(level) {
      // A works hooter, a little higher each time.
      const pitch = ROOT * Math.pow(2, (level % 12) / 12);
      for (const delay of [0, 0.22]) { tone('sawtooth', pitch * 1.5, pitch * 1.5, 0.18, 0.12, delay); tone('sawtooth', pitch * 1.51, pitch * 1.51, 0.18, 0.1, delay); }
      noise('bandpass', 300, 2600, 0.8, 0.8, 0.2);
    },
    over() { [4, 3, 1, 0].forEach((n, i) => tone('triangle', step(n), step(n) * 0.98, 0.5, 0.22, 0.12 + i * 0.17)); tone('sine', 70, 28, 1.3, 0.6, 0.1); },
  };
}
