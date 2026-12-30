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
const FALL_SPEED = 3.35; // at the slowest start
const REST_HEIGHT = 0.17;
const REACH = 1.36; // 78 degrees to either side of the mould the smith faces

const SWING_ACTIVE = 0.13; // a swing keeps meeting ingots for this long
const SWING_AGAIN = 0.17; // after a hit
const SWING_RECOVER = 0.4; // after swinging at nothing
const SWING_BUFFER = 0.14; // a press this soon before the shield is free still counts
const PERFECT = 0.06; // seconds either side of the ring closing
const CLEAN = 0.13;

// The ricochet: a second swing that pays far more and forgives far less.
const RICOCHET_ACTIVE = 0.04;
const RICOCHET_WINDOW = 0.095; // seconds either side of the ring closing at 1.0x, and nothing outside it
const RICOCHET_TIGHTENS = 0.2; // the window shrinks with this power of the speed
const RICOCHET_RECOVER = 0.5; // after a miss, which is long enough to lose the ingot it was meant for
const RICOCHET_BASE = 75;

// Slag falls slower than metal and belongs in no mould. Left alone it does no harm.
const SLAG_PACE = 0.72;
const SLAG_WINDOW = 0.13; // seconds either side of shield height in which a swing, or a mistimed ricochet, runs into it
const SLAG_REACH = 1.2;
const SLAG_CLEAR = 0.33; // the least time between slag and an ingot met in the same direction
const SLAG_BASE = 40;
const JARRED = 0.45; // the shield is out of use for this long after it hits slag

export const STEP_SECONDS = 12;
/** This many poured in a row and one ingot is taken off the floor. */
export const SWEEP_AT = 16;
const SWEEP_BONUS = 200; // times the chain, when the floor is already clear

/** A difficulty. Speeds are times the slowest start; steps count from 0 and last STEP_SECONDS. */
export interface Shift {
  id: string; name: string;
  start: number; rise: number;
  pairsFrom: number; slagFrom: number; threesFrom: number;
  /** What every score is multiplied by. */
  pay: number;
}

export const SHIFTS: readonly Shift[] = [
  { id: 'easy', name: 'Easy', start: 1, rise: 0.1, pairsFrom: 1, slagFrom: 2, threesFrom: 3, pay: 1 },
  { id: 'hard', name: 'Hard', start: 1.25, rise: 0.12, pairsFrom: 0, slagFrom: 1, threesFrom: 2, pay: 1.5 },
  { id: 'max', name: 'Max', start: 1.5, rise: 0.15, pairsFrom: 0, slagFrom: 0, threesFrom: 1, pay: 2 },
];

export type Grade = 'perfect' | 'clean' | 'rough' | 'ricochet';
/** What a new step brings besides speed. */
export type News = 'pairs' | 'slag' | 'threes' | 'faster';

export interface Ingot {
  /** Slag has no colour: its metal means nothing. */
  slag: boolean;
  metal: number;
  phase: 'wait' | 'fall' | 'fly' | 'floor' | 'gone';
  /** Seconds before it starts to fall. */
  delay: number;
  /** The direction it comes down in, seen from the smith. */
  phi: number;
  x: number; y: number; z: number;
  speed: number;
  /** Seconds either side of its ring closing in which a ricochet connects. */
  window: number;
  /** Flight: from, to, how far along, how long, how high. */
  fx: number; fy: number; fz: number;
  tx: number; ty: number; tz: number;
  along: number; lasts: number; arc: number;
  /** The mould it is flying to, or -1 for the floor. */
  mould: number;
  /** A ricochet strikes this mould's rim on the way, or -1. */
  bounce: number;
  /** On its way from the floor to its mould, for no points. */
  swept: boolean;
  grade: Grade;
  /** Struck together with another of its colour. */
  paired: boolean;
  /** Seconds since it came to rest. */
  rested: number;
  seed: number;
}

/** Whether a ricochet would connect with this one now. The rules and the mark on the floor both ask here. */
export const onRing = (ingot: Ingot): boolean =>
  ingot.phase === 'fall' && Math.abs(ingot.y - STRIKE_HEIGHT) <= ingot.speed * ingot.window;

export interface RunEvents {
  /** An ingot or slag starts to fall. */
  drop(ingot: Ingot): void;
  swing(side: number, power: boolean): void;
  whiff(power: boolean): void;
  strike(ingot: Ingot): void;
  pour(ingot: Ingot, points: number): void;
  reject(ingot: Ingot): void;
  spill(ingot: Ingot): void;
  /** The run is lost: an ingot still in the air burns out. */
  fade(ingot: Ingot): void;
  /** A ricochet off the rim of a mould it does not belong in. */
  bounce(ingot: Ingot): void;
  /** The shield met slag: smashed by a ricochet for points, or run into by a swing or a mistimed ricochet. */
  slag(ingot: Ingot, points: number): void;
  /** Slag came to pieces on the floor, which costs nothing. */
  crumble(ingot: Ingot): void;
  /** Enough in a row: an ingot leaves the floor, or a bonus when there is none. */
  sweep(ingot: Ingot | null, points: number): void;
  step(news: News): void;
  chain(multiplier: number): void;
}

export class Run {
  time = 0;
  score = 0;
  chain = 0;
  bestChain = 0;
  poured = 0;
  perfects = 0;
  ricochets = 0;
  smashed = 0;
  /** Poured in a row since the last sweep. */
  sweeps = 0;
  /** How many times the speed has gone up. */
  level = 0;
  onFloor = 0;
  over = false;
  lastSpill: 'missed' | 'wrong' = 'missed';
  ingots: Ingot[] = [];
  private nextBeat = 2.5;
  private biggest = 1;
  private slagSeen = false;
  /** The swing asked for last, and the one under way. */
  private power = false;
  private swinging = false;
  private lastMetal = -1;
  private swingFor = 0;
  private busy = 0;
  private buffered = 0;
  private landed = false;
  private side = 1;

  constructor(private readonly events: RunEvents, private readonly random: () => number, readonly shift: Shift = SHIFTS[0]) {}

  /** How many times faster than the slowest start. Goes up a step at a time, without end. */
  get heat(): number { return this.shift.start + this.level * this.shift.rise; }
  get fallSpeed(): number { return FALL_SPEED * this.heat; }
  get multiplier(): number { return Math.min(8, 1 + Math.floor(this.chain / 4)); }
  get progress(): number { return 1 - 1 / (1 + this.time / 60); }

  update(dt: number, facing: number, pressed: boolean, power: boolean): void {
    if (!this.over) {
      this.time += dt;
      const level = Math.floor(this.time / STEP_SECONDS);
      if (level > this.level) { this.level = level; this.events.step(this.news()); }
      this.schedule();
    }
    for (const ingot of this.ingots) this.move(ingot, dt);
    this.ingots = this.ingots.filter((ingot) => ingot.phase !== 'gone');
    this.swing(dt, facing, pressed, power);
  }

  private news(): News {
    if (this.level === this.shift.pairsFrom) return 'pairs';
    if (this.level === this.shift.slagFrom) return 'slag';
    return this.level === this.shift.threesFrom ? 'threes' : 'faster';
  }

  /** Waves are timed by when they reach the shield, so a faster ingot never overtakes the one before it. */
  private schedule(): void {
    const speed = this.fallSpeed;
    const fall = (SPAWN_HEIGHT - STRIKE_HEIGHT) / speed;
    // Slag starts first, being slower, so a wave is made in time for that.
    if (this.time + fall / SLAG_PACE < this.nextBeat) return;
    const size = this.waveSize();
    this.biggest = Math.max(this.biggest, size);
    const gap = 0.82 / Math.pow(this.heat, 0.85);
    let beat = Math.max(0, this.nextBeat - this.time - fall);
    const slag = this.slagPlace();
    const first = beat;
    if (slag === 'before') beat += this.slagSeen ? SLAG_CLEAR : 0.8;
    let metal = this.pickMetal(-1);
    const firstMetal = metal;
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
    if (slag !== 'none') {
      // Just before or just after an ingot, in the way of a careless swing; or at the same moment behind the smith's back.
      let at = first;
      let phi = METALS[firstMetal].angle;
      if (slag === 'after') { beat += SLAG_CLEAR; at = beat; phi = METALS[metal].angle; }
      else if (slag === 'behind') { at = beat; phi = METALS[metal].angle + Math.PI; }
      const pace = speed * SLAG_PACE;
      const lump = this.make(0, 0, at + fall - (SPAWN_HEIGHT - STRIKE_HEIGHT) / pace, pace);
      lump.slag = true;
      lump.phi = phi + (this.random() - 0.5) * 0.7;
      lump.x = atX(lump.phi, STRIKE_RADIUS);
      lump.z = atZ(lump.phi, STRIKE_RADIUS);
      this.ingots.push(lump);
      this.slagSeen = true;
    }
    this.nextBeat = this.time + fall + beat + 1.95 / Math.pow(this.heat, 1.15);
  }

  private slagPlace(): 'none' | 'before' | 'after' | 'behind' {
    if (this.level < this.shift.slagFrom) return 'none';
    if (!this.slagSeen) return 'before';
    if (this.random() > Math.min(0.5, 0.26 + (this.level - this.shift.slagFrom) * 0.03)) return 'none';
    const roll = this.random();
    return roll < 0.4 ? 'before' : roll < 0.72 ? 'after' : 'behind';
  }

  private waveSize(): number {
    if (this.level < this.shift.pairsFrom) return 1;
    if (this.biggest < 2) return 2;
    if (this.level >= this.shift.threesFrom && this.biggest < 3) return 3;
    const roll = this.random();
    const threes = this.level < this.shift.threesFrom ? 0 : Math.min(0.6, 0.12 + (this.level - this.shift.threesFrom) * 0.06);
    const pairs = Math.min(0.6, 0.3 + (this.level - this.shift.pairsFrom) * 0.1);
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
      slag: false, metal, phase: 'wait', delay, phi, speed, window: RICOCHET_WINDOW / Math.pow(this.heat, RICOCHET_TIGHTENS),
      x: atX(phi, STRIKE_RADIUS), y: SPAWN_HEIGHT, z: atZ(phi, STRIKE_RADIUS),
      fx: 0, fy: 0, fz: 0, tx: 0, ty: 0, tz: 0, along: 0, lasts: 1, arc: 0,
      mould: -1, bounce: -1, swept: false, grade: 'rough', paired: false, rested: 0, seed: this.random(),
    };
  }

  private move(ingot: Ingot, dt: number): void {
    if (ingot.phase === 'wait') {
      ingot.delay -= dt;
      if (ingot.delay > 0) return;
      ingot.phase = 'fall';
      ingot.y += ingot.delay * ingot.speed;
      this.events.drop(ingot);
    } else if (ingot.phase === 'fall') {
      ingot.y -= ingot.speed * dt;
      if (ingot.y > REST_HEIGHT) return;
      if (ingot.slag) { ingot.phase = 'gone'; this.events.crumble(ingot); return; }
      this.lastSpill = 'missed';
      this.spill(ingot);
    } else if (ingot.phase === 'fly') {
      ingot.along = Math.min(1, ingot.along + dt / ingot.lasts);
      const u = ingot.along;
      ingot.x = ingot.fx + (ingot.tx - ingot.fx) * u;
      ingot.y = ingot.fy + (ingot.ty - ingot.fy) * u + 4 * ingot.arc * u * (1 - u);
      ingot.z = ingot.fz + (ingot.tz - ingot.fz) * u;
      if (u >= 1) this.arrive(ingot);
    } else if (ingot.phase === 'floor') ingot.rested += dt;
  }

  private launch(ingot: Ingot, x: number, y: number, z: number, lasts: number, arc: number): void {
    ingot.phase = 'fly';
    ingot.fx = ingot.x; ingot.fy = ingot.y; ingot.fz = ingot.z;
    ingot.tx = x; ingot.ty = y; ingot.tz = z;
    ingot.along = 0; ingot.lasts = lasts; ingot.arc = arc;
  }

  private arrive(ingot: Ingot): void {
    if (ingot.bounce >= 0) {
      this.events.bounce(ingot);
      ingot.bounce = -1;
      this.toMould(ingot, ingot.mould, 0.38, 1.5);
      return;
    }
    if (ingot.mould < 0) { this.lastSpill = 'wrong'; this.spill(ingot); return; }
    if (ingot.mould !== ingot.metal) {
      // The wrong mould spits it back out on to the floor.
      this.events.reject(ingot);
      const angle = METALS[ingot.mould].angle + (ingot.seed < 0.5 ? -0.5 : 0.5);
      ingot.mould = -1;
      this.launch(ingot, atX(angle, 3.2), REST_HEIGHT, atZ(angle, 3.2), 0.42, 1.1);
      return;
    }
    ingot.phase = 'gone';
    if (this.over) return;
    if (ingot.swept) { this.events.pour(ingot, 0); return; }
    const ricochet = ingot.grade === 'ricochet';
    const base = ricochet ? RICOCHET_BASE : ingot.grade === 'perfect' ? 25 : ingot.grade === 'clean' ? 15 : 10;
    const points = this.earn(base + (ingot.paired ? 10 : 0));
    this.poured += 1;
    if (ingot.grade === 'perfect') this.perfects += 1;
    if (ricochet) this.ricochets += 1;
    this.events.pour(ingot, points);
    this.link(ricochet ? 2 : 1);
  }

  private earn(base: number): number {
    const points = Math.round(base * this.multiplier * this.shift.pay);
    this.score += points;
    return points;
  }

  /** The chain grows. A ricochet counts twice. */
  private link(count: number): void {
    const before = this.multiplier;
    this.chain += count;
    this.sweeps += count;
    this.bestChain = Math.max(this.bestChain, this.chain);
    if (this.multiplier > before) this.events.chain(this.multiplier);
    if (this.sweeps < SWEEP_AT) return;
    this.sweeps -= SWEEP_AT;
    let last: Ingot | null = null;
    for (const ingot of this.ingots) if (ingot.phase === 'floor' && (!last || ingot.rested < last.rested)) last = ingot;
    if (!last) { this.events.sweep(null, this.earn(SWEEP_BONUS)); return; }
    this.onFloor -= 1;
    last.swept = true;
    last.mould = last.metal;
    this.toMould(last, last.metal, 0.6, 2.2);
    this.events.sweep(last, 0);
  }

  private unlink(): void {
    this.chain = 0;
    this.sweeps = 0;
  }

  /** Off through the air to a mould's rim. Whether it stays there is settled when it arrives. */
  private toMould(ingot: Ingot, mould: number, lasts: number, arc: number): void {
    const angle = METALS[mould].angle;
    this.launch(ingot, atX(angle, MOULD_RADIUS), MOULD_TOP, atZ(angle, MOULD_RADIUS), lasts / Math.pow(this.heat, 0.3), arc);
  }

  private spill(ingot: Ingot): void {
    ingot.phase = 'floor';
    ingot.y = REST_HEIGHT;
    ingot.rested = 0;
    if (this.over) return;
    this.onFloor += 1;
    this.unlink();
    this.nextBeat += 0.35;
    if (this.onFloor >= FLOOR_LIMIT) this.over = true;
    this.events.spill(ingot);
    if (!this.over) return;
    for (const other of this.ingots) {
      if (other.phase === 'floor') continue;
      if (other.phase !== 'wait' && !other.slag) this.events.fade(other);
      other.phase = 'gone';
    }
  }

  /** The metal on the floor goes on cooling behind the end screen. */
  cool(dt: number): void { for (const ingot of this.ingots) if (ingot.phase === 'floor') ingot.rested += dt; }

  private swing(dt: number, facing: number, pressed: boolean, power: boolean): void {
    this.busy = Math.max(0, this.busy - dt);
    this.buffered = pressed || power ? SWING_BUFFER : Math.max(0, this.buffered - dt);
    if (pressed || power) this.power = power;
    if (this.over) return;
    if (this.buffered > 0 && this.busy <= 0 && this.swingFor <= 0) {
      this.buffered = 0;
      this.swinging = this.power;
      this.swingFor = this.swinging ? RICOCHET_ACTIVE : SWING_ACTIVE;
      this.landed = false;
      this.side = -this.side;
      this.events.swing(this.side, this.swinging);
    }
    if (this.swingFor <= 0) return;
    if (this.swinging) this.ricochet(facing); else this.meet(facing);
    this.swingFor -= dt;
    if (this.landed) { this.swingFor = 0; this.busy = Math.max(this.busy, SWING_AGAIN); }
    else if (this.swingFor <= 0 && !(this.swinging && this.jam(facing))) {
      this.busy = this.swinging ? RICOCHET_RECOVER - RICOCHET_ACTIVE : SWING_RECOVER - SWING_ACTIVE;
      this.events.whiff(this.swinging);
    }
  }

  private lumps(facing: number): Ingot[] {
    return this.ingots.filter((ingot) => ingot.slag && ingot.phase === 'fall'
      && Math.abs(ingot.y - STRIKE_HEIGHT) <= ingot.speed * SLAG_WINDOW
      && Math.abs(turn(METALS[facing].angle, ingot.phi)) <= SLAG_REACH);
  }

  /** Slag in the way stops the shield dead. False when there is none. */
  private jam(facing: number): boolean {
    const lumps = this.lumps(facing);
    if (lumps.length === 0) return false;
    this.landed = true;
    this.swingFor = 0;
    this.busy = JARRED;
    this.unlink();
    for (const lump of lumps) { lump.phase = 'gone'; this.events.slag(lump, 0); }
    return true;
  }

  /** The shield meets one ingot, and every other of the same colour within reach. */
  private meet(facing: number): void {
    if (this.jam(facing)) return;
    const reach = this.ingots.filter((ingot) => {
      if (ingot.phase !== 'fall' || ingot.slag) return false;
      const half = Math.max(0.8, ingot.speed * 0.115);
      return ingot.y < STRIKE_HEIGHT + half && ingot.y > Math.max(0.24, STRIKE_HEIGHT - half)
        && Math.abs(turn(METALS[facing].angle, ingot.phi)) <= REACH;
    });
    for (const ingot of this.sameMetal(reach, facing)) {
      const off = Math.abs(ingot.y - STRIKE_HEIGHT) / ingot.speed;
      ingot.grade = off <= PERFECT ? 'perfect' : off <= CLEAN ? 'clean' : 'rough';
      ingot.mould = facing;
      this.toMould(ingot, facing, 0.42, 1.0);
      this.events.strike(ingot);
    }
  }

  /** Only on the closed ring. The metal goes across the hall, off the far rim, and home. Slag breaks under it, but jams one that is a little off. */
  private ricochet(facing: number): void {
    // Too late for the ring. Too early is settled when the swing is over, as slag may still come on to it.
    if (this.lumps(facing).some((lump) => lump.y < STRIKE_HEIGHT && !onRing(lump)) && this.jam(facing)) return;
    for (const lump of this.lumps(facing)) {
      if (!onRing(lump)) continue;
      this.landed = true;
      lump.phase = 'gone';
      this.smashed += 1;
      this.events.slag(lump, this.earn(SLAG_BASE));
      this.link(1);
    }
    const reach = this.ingots.filter((ingot) => !ingot.slag && onRing(ingot)
      && Math.abs(turn(METALS[facing].angle, ingot.phi)) <= REACH);
    for (const ingot of this.sameMetal(reach, facing)) {
      ingot.grade = 'ricochet';
      ingot.mould = facing;
      ingot.bounce = (facing + 2) % METALS.length;
      this.toMould(ingot, ingot.bounce, 0.3, 1.7);
      this.events.strike(ingot);
    }
  }

  /** One that belongs in the mould ahead first, or else the lowest; and all of its colour. */
  private sameMetal(reach: Ingot[], facing: number): Ingot[] {
    if (reach.length === 0) return reach;
    const first = reach.find((ingot) => ingot.metal === facing) ?? reach.reduce((a, b) => (b.y < a.y ? b : a));
    const struck = reach.filter((ingot) => ingot.metal === first.metal);
    this.landed = true;
    for (const ingot of struck) ingot.paired = struck.length > 1;
    return struck;
  }
}

/** A player that never errs, for the title screen: it faces the next ingot's mould and swings as the ring closes. */
export function pilot(run: Run): { facing: number; press: boolean; power: boolean } {
  let next: Ingot | null = null;
  for (const ingot of run.ingots) {
    if (ingot.phase !== 'fall' || ingot.slag || ingot.y < 0.4) continue;
    if (!next || (ingot.y - STRIKE_HEIGHT) / ingot.speed < (next.y - STRIKE_HEIGHT) / next.speed) next = ingot;
  }
  if (!next) return { facing: -1, press: false, power: false };
  const now = (next.y - STRIKE_HEIGHT) / next.speed < 0.02;
  const bold = next.seed < 0.3;
  return { facing: next.metal, press: now && !bold, power: now && bold };
}
