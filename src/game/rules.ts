// The rules of a run, and nothing else: when ingots fall, what a swing does,
// where a struck ingot goes, the score, and how it all speeds up. No drawing and
// no sound: index.ts listens to the events and shows them.
import { METALS, atX, atZ, turn } from './metals';

/** Where ingots come down, how high the shield meets them, and where the moulds stand. */
export const STRIKE_RADIUS = 1.8;
export const STRIKE_HEIGHT = 1.1;
export const MOULD_RADIUS = 4.6;
export const MOULD_TOP = 0.62;
export const FLOOR_LIMIT = 3;
const SPAWN_HEIGHT = 9.4;
const REST_HEIGHT = 0.17;
const REACH = 1.36; // 78 degrees to either side of the mould the smith faces

const SWING_ACTIVE = 0.13; // a swing keeps meeting ingots for this long
const SWING_AGAIN = 0.17; // after a hit
const SWING_RECOVER = 0.4; // after swinging at nothing
const SWING_BUFFER = 0.14; // a press this soon before the shield is free still counts
const PERFECT = 0.06; // seconds either side of the ring closing
const CLEAN = 0.13;

const PAIRS_FROM = 14;
const THREES_FROM = 40;

export type Grade = 'perfect' | 'clean' | 'rough';

export interface Ingot {
  metal: number;
  phase: 'wait' | 'fall' | 'fly' | 'floor' | 'gone';
  /** Seconds before it starts to fall. */
  delay: number;
  /** The direction it comes down in, seen from the smith. */
  phi: number;
  x: number; y: number; z: number;
  speed: number;
  /** Flight: from, to, how far along, how long, how high. */
  fx: number; fy: number; fz: number;
  tx: number; ty: number; tz: number;
  along: number; lasts: number; arc: number;
  /** The mould it is flying to, or -1 for the floor. */
  mould: number;
  grade: Grade;
  /** Struck together with another of its colour. */
  paired: boolean;
  /** Seconds since it came to rest. */
  rested: number;
  seed: number;
}

export interface RunEvents {
  swing(side: number): void;
  whiff(): void;
  strike(ingot: Ingot): void;
  pour(ingot: Ingot, points: number): void;
  reject(ingot: Ingot): void;
  spill(ingot: Ingot): void;
  /** The run is lost: an ingot still in the air burns out. */
  fade(ingot: Ingot): void;
  wave(size: number): void;
  chain(multiplier: number): void;
}

export class Run {
  time = 0;
  score = 0;
  chain = 0;
  bestChain = 0;
  poured = 0;
  perfects = 0;
  onFloor = 0;
  over = false;
  lastSpill: 'missed' | 'wrong' = 'missed';
  ingots: Ingot[] = [];
  private nextBeat = 2.5;
  private biggest = 1;
  private lastMetal = -1;
  private swingFor = 0;
  private busy = 0;
  private buffered = 0;
  private landed = false;
  private side = 1;

  constructor(private readonly events: RunEvents, private readonly random: () => number) {}

  /** How many times faster than at the start. Rises without end. */
  get heat(): number { return 1 + this.time / 60; }
  get fallSpeed(): number { return 3.7 * this.heat; }
  get multiplier(): number { return Math.min(8, 1 + Math.floor(this.chain / 4)); }
  get progress(): number { return 1 - 1 / this.heat; }

  update(dt: number, facing: number, pressed: boolean): void {
    if (!this.over) {
      this.time += dt;
      this.schedule();
    }
    for (const ingot of this.ingots) this.move(ingot, dt);
    this.ingots = this.ingots.filter((ingot) => ingot.phase !== 'gone');
    this.swing(dt, facing, pressed);
  }

  /** Waves are timed by when they reach the shield, so a faster ingot never overtakes the one before it. */
  private schedule(): void {
    const speed = this.fallSpeed;
    const fall = (SPAWN_HEIGHT - STRIKE_HEIGHT) / speed;
    if (this.time + fall < this.nextBeat) return;
    const size = this.waveSize();
    if (size > this.biggest) { this.biggest = size; this.events.wave(size); }
    const gap = 0.74 / Math.pow(this.heat, 0.85);
    let beat = Math.max(0, this.nextBeat - this.time - fall);
    let metal = this.pickMetal(-1);
    let side = this.random() < 0.5 ? -1 : 1;
    for (let i = 0; i < size; i += 1) {
      if (i > 0) {
        side = -side;
        // Now and then two of one colour come down together: one swing takes both.
        if (this.random() >= 0.28) { beat += gap; metal = this.pickMetal(metal); }
        else if (i > 1) { beat += gap; }
      }
      this.ingots.push(this.make(metal, side, beat, speed));
    }
    this.lastMetal = metal;
    this.nextBeat = this.time + fall + beat + 1.75 / Math.pow(this.heat, 1.15);
  }

  private waveSize(): number {
    if (this.time < PAIRS_FROM) return 1;
    if (this.biggest < 2) return 2;
    if (this.time >= THREES_FROM && this.biggest < 3) return 3;
    const roll = this.random();
    const threes = this.time < THREES_FROM ? 0 : Math.min(0.55, 0.12 + (this.time - THREES_FROM) / 110);
    const pairs = Math.min(0.6, 0.25 + (this.time - PAIRS_FROM) / 60);
    if (roll < threes) return 3;
    return roll < threes + pairs ? 2 : 1;
  }

  private pickMetal(not: number): number {
    const avoid = not >= 0 ? not : this.random() < 0.6 ? this.lastMetal : -1;
    let metal = Math.floor(this.random() * METALS.length) % METALS.length;
    if (metal === avoid) metal = (metal + 1 + Math.floor(this.random() * (METALS.length - 1))) % METALS.length;
    return metal;
  }

  private make(metal: number, side: number, delay: number, speed: number): Ingot {
    // Off to one side of its mould, so where it falls does not give the mould away.
    const phi = METALS[metal].angle + side * (0.42 + this.random() * 0.62);
    return {
      metal, phase: 'wait', delay, phi, speed,
      x: atX(phi, STRIKE_RADIUS), y: SPAWN_HEIGHT, z: atZ(phi, STRIKE_RADIUS),
      fx: 0, fy: 0, fz: 0, tx: 0, ty: 0, tz: 0, along: 0, lasts: 1, arc: 0,
      mould: -1, grade: 'rough', paired: false, rested: 0, seed: this.random(),
    };
  }

  private move(ingot: Ingot, dt: number): void {
    if (ingot.phase === 'wait') {
      ingot.delay -= dt;
      if (ingot.delay > 0) return;
      ingot.phase = 'fall';
      ingot.y += ingot.delay * ingot.speed;
    } else if (ingot.phase === 'fall') {
      ingot.y -= ingot.speed * dt;
      if (ingot.y <= REST_HEIGHT) { this.lastSpill = 'missed'; this.spill(ingot); }
    } else if (ingot.phase === 'fly') {
      ingot.along = Math.min(1, ingot.along + dt / ingot.lasts);
      const u = ingot.along;
      ingot.x = ingot.fx + (ingot.tx - ingot.fx) * u;
      ingot.y = ingot.fy + (ingot.ty - ingot.fy) * u + 4 * ingot.arc * u * (1 - u);
      ingot.z = ingot.fz + (ingot.tz - ingot.fz) * u;
      if (u >= 1) this.arrive(ingot);
    } else if (ingot.phase === 'floor') ingot.rested += dt;
  }

  private launch(ingot: Ingot, mould: number, x: number, y: number, z: number, lasts: number, arc: number): void {
    ingot.phase = 'fly';
    ingot.fx = ingot.x; ingot.fy = ingot.y; ingot.fz = ingot.z;
    ingot.tx = x; ingot.ty = y; ingot.tz = z;
    ingot.along = 0; ingot.lasts = lasts; ingot.arc = arc; ingot.mould = mould;
  }

  private arrive(ingot: Ingot): void {
    if (ingot.mould < 0) { this.lastSpill = 'wrong'; this.spill(ingot); return; }
    if (ingot.mould !== ingot.metal) {
      // The wrong mould spits it back out on to the floor.
      this.events.reject(ingot);
      const angle = METALS[ingot.mould].angle + (ingot.seed < 0.5 ? -0.5 : 0.5);
      this.launch(ingot, -1, atX(angle, 3.2), REST_HEIGHT, atZ(angle, 3.2), 0.42, 1.1);
      return;
    }
    ingot.phase = 'gone';
    if (this.over) return;
    const base = ingot.grade === 'perfect' ? 25 : ingot.grade === 'clean' ? 15 : 10;
    const points = (base + (ingot.paired ? 10 : 0)) * this.multiplier;
    const before = this.multiplier;
    this.score += points;
    this.poured += 1;
    if (ingot.grade === 'perfect') this.perfects += 1;
    this.chain += 1;
    this.bestChain = Math.max(this.bestChain, this.chain);
    this.events.pour(ingot, points);
    if (this.multiplier > before) this.events.chain(this.multiplier);
  }

  private spill(ingot: Ingot): void {
    ingot.phase = 'floor';
    ingot.y = REST_HEIGHT;
    ingot.rested = 0;
    if (this.over) return;
    this.onFloor += 1;
    this.chain = 0;
    this.nextBeat += 0.35;
    if (this.onFloor >= FLOOR_LIMIT) this.over = true;
    this.events.spill(ingot);
    if (!this.over) return;
    for (const other of this.ingots) {
      if (other.phase === 'floor') continue;
      if (other.phase !== 'wait') this.events.fade(other);
      other.phase = 'gone';
    }
  }

  /** The metal on the floor goes on cooling behind the end screen. */
  cool(dt: number): void { for (const ingot of this.ingots) if (ingot.phase === 'floor') ingot.rested += dt; }

  private swing(dt: number, facing: number, pressed: boolean): void {
    this.busy = Math.max(0, this.busy - dt);
    this.buffered = pressed ? SWING_BUFFER : Math.max(0, this.buffered - dt);
    if (this.over) return;
    if (this.buffered > 0 && this.busy <= 0 && this.swingFor <= 0) {
      this.buffered = 0;
      this.swingFor = SWING_ACTIVE;
      this.landed = false;
      this.side = -this.side;
      this.events.swing(this.side);
    }
    if (this.swingFor <= 0) return;
    this.meet(facing);
    this.swingFor -= dt;
    if (this.landed) { this.swingFor = 0; this.busy = SWING_AGAIN; }
    else if (this.swingFor <= 0) { this.busy = SWING_RECOVER - SWING_ACTIVE; this.events.whiff(); }
  }

  /** The shield meets one ingot, and every other of the same colour within reach. */
  private meet(facing: number): void {
    const reach = this.ingots.filter((ingot) => {
      if (ingot.phase !== 'fall') return false;
      const half = Math.max(0.8, ingot.speed * 0.115);
      return ingot.y < STRIKE_HEIGHT + half && ingot.y > Math.max(0.24, STRIKE_HEIGHT - half)
        && Math.abs(turn(METALS[facing].angle, ingot.phi)) <= REACH;
    });
    if (reach.length === 0) return;
    // One that belongs in the mould ahead first, or else the lowest.
    const first = reach.find((ingot) => ingot.metal === facing) ?? reach.reduce((a, b) => (b.y < a.y ? b : a));
    const struck = reach.filter((ingot) => ingot.metal === first.metal);
    this.landed = true;
    for (const ingot of struck) {
      const off = Math.abs(ingot.y - STRIKE_HEIGHT) / ingot.speed;
      ingot.grade = off <= PERFECT ? 'perfect' : off <= CLEAN ? 'clean' : 'rough';
      ingot.paired = struck.length > 1;
      const angle = METALS[facing].angle;
      this.launch(ingot, facing, atX(angle, MOULD_RADIUS), MOULD_TOP, atZ(angle, MOULD_RADIUS), 0.42 / Math.pow(this.heat, 0.3), 1.0);
      this.events.strike(ingot);
    }
  }
}

/** A player that never errs, for the title screen: it faces the next ingot's mould and swings as the ring closes. */
export function pilot(run: Run): { facing: number; press: boolean } {
  let next: Ingot | null = null;
  for (const ingot of run.ingots) {
    if (ingot.phase !== 'fall' || ingot.y < 0.4) continue;
    if (!next || (ingot.y - STRIKE_HEIGHT) / ingot.speed < (next.y - STRIKE_HEIGHT) / next.speed) next = ingot;
  }
  if (!next) return { facing: -1, press: false };
  return { facing: next.metal, press: (next.y - STRIKE_HEIGHT) / next.speed < 0.02 };
}
