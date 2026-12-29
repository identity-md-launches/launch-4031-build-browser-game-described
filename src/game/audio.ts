// Every sound is made here from oscillators and noise, and goes to the kit's output.
//
// The bed is a furnace roar and a low drone. Over it runs the works' own music, kept in time by a
// trip hammer: a bass line from the start, then one more part for each of the first speed steps, and
// a quicker beat with every step after. Effects follow what the shield, the metal and the moulds
// do, and are heard from the side they happen on.
import type { Kit } from '../platform/kit/types';

/** What the music follows. */
export interface Mood {
  playing: boolean;
  /** 1 at the slowest start and rising. */
  heat: number;
  /** Speed steps so far. */
  level: number;
  /** One more ingot on the floor ends the run. */
  danger: boolean;
}

// In what follows x is where in the hall a sound comes from: -5 far left, 5 far right.
export interface Sound {
  update(mood: Mood): void;
  start(): void;
  /** An ingot starts to fall: a faint whistle that drops with it. */
  drop(seconds: number, slag: boolean, x: number): void;
  swing(): void;
  /** A clang. note picks the metal's pitch, perfect rings longer. */
  strike(note: number, perfect: boolean, x: number): void;
  /** A ricochet: the hit, then the far rim. */
  ricochet(note: number, x: number): void;
  bounce(note: number, x: number): void;
  /** A swing that met nothing. */
  whiff(power: boolean): void;
  /** smashed: broken for points, or else the shield ran into it. */
  slag(smashed: boolean, x: number): void;
  crumble(x: number): void;
  sweep(): void;
  best(): void;
  /** The pour climbs with the chain. */
  pour(note: number, chain: number, x: number): void;
  reject(x: number): void;
  spill(count: number, x: number): void;
  chain(multiplier: number): void;
  /** The speed went up. */
  step(level: number): void;
  over(): void;
}

const ROOT = 146.83;
const SCALE = [0, 3, 5, 7, 10, 12, 15, 17, 19, 22, 24];
const step = (n: number): number => ROOT * Math.pow(2, SCALE[Math.max(0, Math.min(SCALE.length - 1, n))] / 12);
const semi = (n: number): number => ROOT * Math.pow(2, n / 12);

// The score: sixteen steps to a bar, four bars round. Bars are roots in half steps from D.
const BARS = [0, 0, 3, -2];
const BASS = [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 0];
const TUNE = [0, 7, 12, 7, 15, 12, 7, 12, 0, 7, 12, 19, 15, 12, 7, 3];
const AHEAD = 0.1; // seconds the score is written ahead of what is heard

/** blow: the trip hammer comes down, a moment before it is heard. */
export function createSound(kit: Kit, blow: () => void): Sound {
  const { ctx } = kit.audio;
  // Everything goes through one last limiter, so three hits at once stay clean.
  const out = ctx.createDynamicsCompressor();
  out.threshold.value = -9;
  out.knee.value = 4;
  out.ratio.value = 20;
  out.attack.value = 0.002;
  out.release.value = 0.12;
  const last = ctx.createGain();
  last.gain.value = 0.8;
  out.connect(last).connect(kit.audio.out);
  const effects = ctx.createGain();
  effects.gain.value = 1.1;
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
  wet.gain.value = 0.24;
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
  // The fire breathes.
  const breath = ctx.createOscillator();
  breath.frequency.value = 0.17;
  const depth = ctx.createGain();
  depth.gain.value = 0.16;
  breath.connect(depth).connect(roarGain.gain);
  breath.start();
  const droneBand = ctx.createBiquadFilter();
  droneBand.type = 'lowpass';
  droneBand.frequency.value = 180;
  droneBand.Q.value = 3;
  const droneGain = ctx.createGain();
  droneGain.gain.value = 0.13;
  droneBand.connect(droneGain).connect(bed);
  for (const [ratio, detune] of [[0.5, -6], [0.5, 7], [0.75, 0]]) {
    const saw = ctx.createOscillator();
    saw.type = 'sawtooth';
    saw.frequency.value = ROOT * ratio;
    saw.detune.value = detune;
    saw.connect(droneBand);
    saw.start();
  }

  // The music has its own way out, so a heavy blow can push it down for a moment.
  const music = ctx.createGain();
  music.gain.value = 0.8;
  const glue = ctx.createDynamicsCompressor();
  glue.threshold.value = -16;
  glue.ratio.value = 4;
  music.connect(glue).connect(out);
  music.connect(hall);
  const duck = (to: number, seconds: number): void => {
    const now = ctx.currentTime;
    music.gain.cancelScheduledValues(now);
    music.gain.setTargetAtTime(to, now, 0.02);
    music.gain.setTargetAtTime(0.8, now + seconds, 0.35);
  };

  // ---- building blocks -----------------------------------------------------
  const voice = (into: AudioNode, type: OscillatorType, from: number, to: number, seconds: number, level: number, at: number): void => {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(from, at);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), at + seconds);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(level, at + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + seconds);
    osc.connect(gain).connect(into);
    osc.start(at);
    osc.stop(at + seconds + 0.02);
  };
  const rush = (into: AudioNode, type: BiquadFilterType, from: number, to: number, q: number, seconds: number, level: number, at: number): void => {
    const source = ctx.createBufferSource();
    source.buffer = hiss;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(from, at);
    filter.frequency.exponentialRampToValueAtTime(Math.max(30, to), at + seconds);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(level, at + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + seconds);
    source.connect(filter).connect(gain).connect(into);
    source.start(at, Math.random() * 1.2);
    source.stop(at + seconds + 0.02);
  };
  // Seven places from left to right. An effect picks the nearest.
  const places = [-3, -2, -1, 0, 1, 2, 3].map((place) => {
    const pan = ctx.createStereoPanner();
    pan.pan.value = place * 0.24;
    pan.connect(effects);
    return pan;
  });
  let from: AudioNode = places[3];
  const hear = (x: number): void => { from = places[3 + Math.max(-3, Math.min(3, Math.round(x / 1.5)))]; };
  const tone = (type: OscillatorType, start: number, end: number, seconds: number, level: number, delay = 0): void => voice(from, type, start, end, seconds, level, ctx.currentTime + delay);
  const noise = (type: BiquadFilterType, start: number, end: number, q: number, seconds: number, level: number, delay = 0): void => rush(from, type, start, end, q, seconds, level, ctx.currentTime + delay);

  // ---- the music -----------------------------------------------------------
  const hammer = (at: number, level: number): void => {
    voice(music, 'sine', 118, 42, 0.26, 0.62 * level, at);
    rush(music, 'lowpass', 900, 140, 0.7, 0.09, 0.3 * level, at);
    for (const [ratio, much] of [[1, 0.05], [2.76, 0.03], [5.4, 0.015]]) voice(music, 'sine', 392 * ratio, 390 * ratio, 0.22 / Math.sqrt(ratio), much * level, at);
    blow();
  };
  const bassNote = (at: number, pitch: number, seconds: number, bright: number): void => {
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = pitch;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.Q.value = 6;
    filter.frequency.setValueAtTime(bright, at);
    filter.frequency.exponentialRampToValueAtTime(110, at + seconds);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(0.26, at + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + seconds);
    osc.connect(filter).connect(gain).connect(music);
    osc.start(at);
    osc.stop(at + seconds + 0.02);
  };
  /** One sixteenth of the score. */
  const write = (place: number, at: number, sixteenth: number, mood: Mood): void => {
    const beat = place % 16;
    const root = BARS[Math.floor(place / 16) % BARS.length];
    if (!mood.playing) {
      // Between runs the hammer keeps slow time, with a low note now and then.
      if (beat === 0) hammer(at, 0.42);
      if (beat === 8 && place % 32 === 8) voice(music, 'triangle', semi(root), semi(root), 1.6, 0.07, at);
      return;
    }
    const { level } = mood;
    if (beat === 0 || beat === 8 || (level >= 4 && beat === 4) || (level >= 4 && beat === 12) || (level >= 2 && beat === 14 && place >= 48)) hammer(at, beat === 0 ? 1 : 0.72);
    if (beat === 4 || beat === 12) {
      rush(music, 'bandpass', 2400, 1500, 1.2, 0.12, 0.2, at);
      voice(music, 'sine', 1180, 1170, 0.12, 0.035, at);
    }
    if (BASS[beat] > 0) bassNote(at, semi(root - 12), sixteenth * 2.2, 420 + Math.min(1500, level * 140));
    if (level >= 1 && (level >= 3 || beat % 2 === 0)) voice(music, 'triangle', semi(root + TUNE[beat]), semi(root + TUNE[beat]), sixteenth * 1.8, beat % 4 === 0 ? 0.11 : 0.07, at);
    if (level >= 2 && beat % 2 === 0) rush(music, 'highpass', 7000, 8000, 0.7, beat % 4 === 2 ? 0.07 : 0.03, 0.055, at);
    if (level >= 5 && beat % 8 === 0) voice(music, 'square', semi(root + TUNE[(place / 8) % 16] + 12), semi(root + TUNE[(place / 8) % 16] + 12), sixteenth * 5, 0.022, at);
    // One more ends it: a warning in the bass, a half step off the root.
    if (mood.danger && beat % 4 === 2) voice(music, 'square', semi(root - 11), semi(root - 12), sixteenth * 1.6, 0.06, at);
  };

  let next = 0;
  let place = 0;
  return {
    update(mood) {
      if (ctx.state !== 'running') return;
      const now = ctx.currentTime;
      const { heat, playing } = mood;
      bed.gain.setTargetAtTime(playing ? 0.36 : 0.26, now, 0.4);
      roarBand.frequency.setTargetAtTime(200 + Math.min(900, (heat - 1) * 260), now, 0.5);
      droneBand.frequency.setTargetAtTime(170 + Math.min(700, (heat - 1) * 190), now, 0.5);
      const sixteenth = 15 / (playing ? Math.min(172, 96 + (heat - 1) * 58) : 64);
      if (next < now) next = now + 0.01;
      while (next < now + AHEAD) {
        write(place, next, sixteenth, mood);
        next += sixteenth;
        place = (place + 1) % 64;
      }
    },
    start() { place = 0; next = 0; hear(0); tone('triangle', step(0), step(0), 0.3, 0.2); tone('triangle', step(3), step(3), 0.5, 0.2, 0.1); },
    drop(seconds, slag, x) {
      hear(x);
      if (slag) { noise('bandpass', 420, 190, 3, seconds, 0.07); return; }
      tone('sine', 1250, 520, seconds, 0.016);
    },
    swing() { hear(0); noise('bandpass', 500, 1700, 1.4, 0.15, 0.3); },
    whiff(power) { hear(0); noise('lowpass', power ? 700 : 900, 200, 0.8, power ? 0.34 : 0.18, power ? 0.3 : 0.14); if (power) tone('triangle', 120, 62, 0.26, 0.25); },
    ricochet(note, x) {
      hear(x);
      duck(0.45, 0.12);
      const base = step(note + 3) * 2;
      for (const [ratio, level] of [[1, 0.34], [1.5, 0.2], [2.76, 0.16], [5.4, 0.08]]) tone('sine', base * ratio, base * ratio * 1.004, 1.1 / Math.sqrt(ratio), level);
      noise('highpass', 2400, 7000, 0.7, 0.16, 0.42);
      tone('sine', 240, 48, 0.2, 0.7);
    },
    bounce(note, x) {
      hear(x);
      const base = step(note + 5) * 2;
      for (const [ratio, level] of [[1, 0.24], [2.4, 0.14], [4.1, 0.08]]) tone('sine', base * ratio, base * ratio, 0.45 / Math.sqrt(ratio), level);
      noise('highpass', 4000, 6500, 0.7, 0.06, 0.26);
    },
    slag(smashed, x) {
      hear(x);
      noise('lowpass', smashed ? 3200 : 1100, 180, 0.7, smashed ? 0.3 : 0.24, 0.55);
      noise('bandpass', 1500, 500, 2, 0.12, 0.35, 0.03);
      if (smashed) { tone('triangle', step(5), step(5), 0.25, 0.2, 0.03); return; }
      duck(0.3, 0.3);
      tone('square', 104, 58, 0.3, 0.2);
      tone('sine', 88, 40, 0.3, 0.6);
    },
    crumble(x) { hear(x); noise('lowpass', 700, 160, 0.8, 0.22, 0.12); },
    sweep() { hear(0); [2, 4, 6, 8].forEach((n, i) => { tone('triangle', step(n), step(n), 0.3, 0.18, i * 0.06); }); noise('bandpass', 700, 4200, 0.9, 0.5, 0.12); },
    best() { hear(0); [3, 5, 7, 10].forEach((n, i) => { tone('triangle', step(n), step(n), 0.4, 0.2, i * 0.09); tone('sine', step(n) * 2, step(n) * 2, 0.5, 0.08, i * 0.09); }); },
    strike(note, perfect, x) {
      hear(x);
      const base = step(note + 3) * 1.5;
      const length = perfect ? 0.95 : 0.5;
      for (const [ratio, level] of [[1, 0.3], [2.32, 0.18], [3.87, 0.11], [5.61, 0.07]]) tone('sine', base * ratio, base * ratio * 0.997, length / Math.sqrt(ratio), level * (perfect ? 1.15 : 0.85));
      noise('highpass', 3200, 5200, 0.7, 0.07, 0.34);
      tone('sine', 180, 60, 0.1, 0.4);
    },
    pour(note, chain, x) {
      hear(x);
      noise('bandpass', 2600, 500, 0.8, 0.4, 0.16);
      noise('highpass', 6200, 3000, 0.6, 0.55, 0.05, 0.06); // steam
      const at = Math.min(6, Math.floor(chain / 4)) + (note % 2);
      tone('triangle', step(at + 2), step(at + 2), 0.28, 0.2, 0.02);
      tone('sine', step(at + 4), step(at + 4), 0.34, 0.14, 0.08);
    },
    reject(x) { hear(x); tone('square', 150, 92, 0.2, 0.12); tone('square', 159, 97, 0.2, 0.1); },
    spill(onFloor, x) {
      hear(x);
      duck(0.2, 0.45);
      tone('sine', 130, 34, 0.4, 0.75);
      noise('lowpass', 900, 160, 0.8, 0.28, 0.5);
      noise('highpass', 5200, 2600, 0.6, 0.9, 0.12, 0.05);
      tone('sawtooth', ROOT * (onFloor > 1 ? 0.94 : 1.06), ROOT * 0.7, 0.45, 0.1);
    },
    chain(multiplier) { hear(0); for (let i = 0; i < 3; i += 1) tone('triangle', step(i * 2 + Math.min(4, multiplier - 2)), step(i * 2 + Math.min(4, multiplier - 2)), 0.22, 0.15, 0.1 + i * 0.07); },
    step(level) {
      // A works hooter, a little higher each time.
      hear(0);
      const pitch = ROOT * Math.pow(2, (level % 12) / 12);
      for (const delay of [0, 0.22]) { tone('sawtooth', pitch * 1.5, pitch * 1.5, 0.18, 0.12, delay); tone('sawtooth', pitch * 1.51, pitch * 1.51, 0.18, 0.1, delay); }
      noise('bandpass', 300, 2600, 0.8, 0.8, 0.2);
    },
    over() {
      hear(0);
      duck(0.05, 1.6);
      [4, 3, 1, 0].forEach((n, i) => tone('triangle', step(n), step(n) * 0.98, 0.5, 0.22, 0.12 + i * 0.17));
      tone('sine', 70, 28, 1.3, 0.6, 0.1);
      noise('lowpass', 1400, 90, 0.7, 1.6, 0.22, 0.1); // the furnaces die down
    },
  };
}
