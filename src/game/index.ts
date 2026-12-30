// Ricochet Foundry: stand in the middle of a casting floor and bat hot ingots into the
// moulds around you. Face the mould of the ingot's colour and swing as its ring closes.
// Three on the floor end the run, and it speeds up until they do.
//
// A ricochet is the same move for more: it pays three times a perfect swing and builds the chain
// twice as fast, but only on the closed ring. Slag looks for a careless swing. Sixteen poured
// in a row take one ingot off the floor.
//
// This file joins the parts. The rules are in rules.ts, input to direction in aim.ts,
// the hall in foundry.ts, the smith in smith.ts, the metal in ingots.ts and metals.ts,
// the machines in machines.ts,
// sparks in sparks.ts, smoke in smoke.ts, rings of light in shock.ts, the camera in view.ts, the HUD canvas in overlay.ts, sound in audio.ts.
import * as THREE from 'three';
import type { Game, GameDefinition, InputState, Kit, RunOptions } from '../platform/kit/types';
import { Aim } from './aim';
import { createSound } from './audio';
import { buildFoundry } from './foundry';
import { buildIngots } from './ingots';
import { METALS, SLAG, atX, atZ } from './metals';
import { Overlay } from './overlay';
import { FLOOR_LIMIT, MOULD_RADIUS, MOULD_TOP, SHIFTS, STRIKE_HEIGHT, SWEEP_AT, Run, pilot, type Ingot, type News, type RunEvents } from './rules';
import { Shocks } from './shock';
import { buildSmith } from './smith';
import { Smoke } from './smoke';
import { Sparks } from './sparks';
import { glowTexture, puffTexture } from './textures';
import { View } from './view';

const SLAG_HINT = 'Grey slag jams Swing. Let it fall or time a Ricochet.';
const LAST_LOOK = 1; // seconds between the third ingot on the floor and the end screen

/** Points that reach one mould in the same moment. */
interface Award { points: number; count: number; grade: Ingot['grade'] }

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  // A blow of the trip hammer throws a few sparks at the edge of the hall.
  const foundry = buildFoundry(kit, scene, (x, y, z) => sparks.burst(x, y, z, 7, 3, 0, 0, 1, 0.4, 0.08));
  const smith = buildSmith(kit, scene, foundry.plate);
  const metal = buildIngots(kit, scene, foundry.plate, foundry.hot, foundry.crust, glowTexture(kit));
  const sparks = new Sparks(700);
  scene.add(sparks.mesh);
  const smoke = new Smoke(puffTexture(kit));
  scene.add(smoke.mesh);
  const shocks = new Shocks(kit, scene);
  const view = new View(kit, scene);
  const overlay = new Overlay(kit, view);
  const sound = createSound(kit, () => foundry.blow());
  const aim = new Aim();

  // Each level pays differently, so each has its own score to beat.
  const bests = new Map<string, number>();
  for (const { id } of SHIFTS) {
    const saved = kit.store.get(`best-${id}`);
    if (typeof saved === 'number') bests.set(id, saved);
  }
  let best = 0; // on the level being played
  let clock = 0;
  let hold = 0;
  let ending = 0;
  let ended = false;
  let beaten = false; // the best score fell during this run
  let taught = false; // the ricochet has been explained or used since the page opened

  const NEWS: Record<News, string> = {
    pairs: 'Faster, and in pairs',
    slag: SLAG_HINT,
    threes: 'Faster, and in threes',
    faster: 'Faster',
  };

  // What a run does to the picture. The title screen's demonstration has these and no sound or read-outs.
  const show: RunEvents = {
    drop() { /* only heard */ },
    swing(side, power) { smith.swing(side, power); },
    whiff(power) {
      // The shield scrapes the plates, and after a missed ricochet hangs until it is ready again.
      const x = atX(aim.angle, 1.5);
      const z = atZ(aim.angle, 1.5);
      sparks.burst(x, 0.25, z, power ? 12 : 5, power ? 2.6 : 1.8, 0, 0, 0.5, 0.35, 0.2);
      if (!power) return;
      smith.stagger(0.42);
      view.knock(0.2);
    },
    strike(ingot) {
      const m = METALS[ingot.metal];
      const ricochet = ingot.grade === 'ricochet';
      const strong = ricochet || ingot.grade === 'perfect';
      const ahead = METALS[ricochet ? ingot.bounce : ingot.mould].angle;
      smith.strike(ingot.phi, ricochet, m.r, m.g, m.b);
      sparks.burst(ingot.x, ingot.y, ingot.z, ricochet ? 72 : strong ? 46 : 26, ricochet ? 8 : strong ? 6.4 : 4.6, atX(ahead, 0.6), atZ(ahead, 0.6), m.r, m.g, m.b);
      shocks.go(ingot.x, 0.05, ingot.z, 0.5, strong ? 1.9 : 1.3, strong ? 0.36 : 0.26, strong ? 0.9 : 0.55, m.r, m.g, m.b);
      if (ricochet) shocks.go(0, 0.06, 0, 1, 6.6, 0.55, 0.5, m.r + 0.3, m.g + 0.3, m.b + 0.3);
      view.knock(ricochet ? 0.6 : strong ? 0.35 : 0.18);
    },
    bounce(ingot) {
      const m = METALS[ingot.metal];
      const home = METALS[ingot.mould].angle;
      foundry.flash(ingot.bounce, false);
      sparks.burst(ingot.x, ingot.y + 0.1, ingot.z, 40, 6.5, atX(home, 0.8), atZ(home, 0.8), m.r, m.g, m.b);
      shocks.go(ingot.x, 0.7, ingot.z, 0.4, 2, 0.3, 0.9, m.r, m.g, m.b);
      view.knock(0.3);
    },
    pour(ingot) {
      const m = METALS[ingot.metal];
      const strong = ingot.grade === 'ricochet';
      foundry.flash(ingot.metal, true);
      sparks.burst(atX(m.angle, MOULD_RADIUS), MOULD_TOP + 0.1, atZ(m.angle, MOULD_RADIUS), strong ? 44 : 20, strong ? 5.4 : 3.6, 0, 0, m.r, m.g, m.b);
      smoke.puff(atX(m.angle, MOULD_RADIUS), MOULD_TOP + 0.2, atZ(m.angle, MOULD_RADIUS), strong ? 5 : 3, m.r, m.g, m.b);
      shocks.go(atX(m.angle, MOULD_RADIUS), 0.05, atZ(m.angle, MOULD_RADIUS), 1.1, strong ? 2.2 : 1.8, 0.35, 0.7, m.r, m.g, m.b);
    },
    reject(ingot) { foundry.flash(ingot.mould, false); },
    spill(ingot) {
      const m = METALS[ingot.metal];
      foundry.alarm();
      smith.flinch();
      view.knock(0.9);
      smoke.puff(ingot.x, 0.2, ingot.z, 4, m.r, m.g, m.b);
      sparks.burst(ingot.x, 0.1, ingot.z, 30, 4, 0, 0, m.r, m.g, m.b);
      shocks.go(ingot.x, 0.05, ingot.z, 0.4, 2.1, 0.45, 0.9, 1, 0.12, 0.05);
    },
    fade(ingot) { const m = METALS[ingot.metal]; sparks.burst(ingot.x, ingot.y, ingot.z, 14, 3, 0, 0, m.r, m.g, m.b); },
    slag(ingot, points) {
      const smashed = points > 0;
      sparks.burst(ingot.x, ingot.y, ingot.z, smashed ? 50 : 24, smashed ? 6.5 : 3, 0, 0, SLAG.r, SLAG.g, SLAG.b);
      if (smashed) smith.strike(ingot.phi, true, SLAG.r, SLAG.g, SLAG.b); else { smith.flinch(); smith.stagger(0.4); }
      view.knock(smashed ? 0.4 : 0.6);
      shocks.go(ingot.x, 0.05, ingot.z, 0.4, 1.8, 0.35, 0.7, SLAG.r, SLAG.g, SLAG.b);
    },
    crumble(ingot) { sparks.burst(ingot.x, 0.12, ingot.z, 12, 2, 0, 0, SLAG.r * 0.4, SLAG.g * 0.4, SLAG.b * 0.4); },
    sweep(ingot) {
      shocks.go(0, 0.05, 0, 0.8, 6.8, 0.7, 0.6, 1, 0.72, 0.3);
      if (ingot) sparks.burst(ingot.x, 0.3, ingot.z, 30, 4.5, 0, 0, 1, 0.7, 0.25);
    },
    step() {
      foundry.surge();
      shocks.go(0, 0.04, 0, 6.8, 1.2, 0.8, 0.5, 1, 0.35, 0.08);
    },
    chain() { /* only a player needs telling */ },
  };

  /** Points that rise from a spot on the floor. */
  const rise = (text: string, css: string, x: number, z: number, big: boolean): void => overlay.rise(text, css, x, 1.5, z, big);

  const awards = new Map<number, Award>();

  /** One line for each mould that was fed this step: a pair reads as the one double swing it was. */
  const showAwards = (): void => {
    for (const [metal, { points, count, grade }] of awards) {
      const m = METALS[metal];
      const ricochet = grade === 'ricochet';
      const word = count > 1 ? (ricochet ? 'Double ricochet ' : 'Double ') : ricochet ? 'Ricochet ' : grade === 'perfect' ? 'Perfect ' : '';
      rise(`${word}+${points}`, m.css, atX(m.angle, MOULD_RADIUS), atZ(m.angle, MOULD_RADIUS), count > 1 || ricochet || grade === 'perfect');
    }
    awards.clear();
  };

  const play: RunEvents = {
    drop(ingot) { sound.drop((ingot.y - STRIKE_HEIGHT) / ingot.speed, ingot.slag, ingot.x); },
    swing(side, power) { show.swing(side, power); sound.swing(); },
    whiff(power) {
      show.whiff(power);
      sound.whiff(power);
      if (power) rise('Off the ring', '#f6ece1', atX(aim.angle, 1.5), atZ(aim.angle, 1.5), false);
    },
    strike(ingot) {
      show.strike(ingot);
      const note = METALS[ingot.metal].note;
      if (ingot.grade === 'ricochet') { taught = true; hold = 0.08; sound.ricochet(note, ingot.x); return; }
      sound.strike(note, ingot.grade === 'perfect', ingot.x);
      if (ingot.grade === 'perfect') hold = 0.045;
    },
    bounce(ingot) { show.bounce(ingot); sound.bounce(METALS[ingot.metal].note, ingot.x); },
    pour(ingot, points) {
      show.pour(ingot, points);
      sound.pour(METALS[ingot.metal].note, run.chain, ingot.x);
      if (points === 0) return; // it came off the floor
      const award = awards.get(ingot.metal);
      if (award) { award.points += points; award.count += 1; } else awards.set(ingot.metal, { points, count: 1, grade: ingot.grade });
    },
    reject(ingot) {
      show.reject(ingot);
      sound.reject(ingot.x);
      kit.hud.say(`${METALS[ingot.metal].name} does not fit the ${METALS[ingot.mould].name.toLowerCase()} mould`, 1.8);
    },
    spill(ingot) {
      show.spill(ingot);
      overlay.spill();
      sound.spill(run.onFloor, ingot.x);
      if (run.over) { ending = LAST_LOOK; sound.over(); }
      else if (run.onFloor === FLOOR_LIMIT - 1) kit.hud.say('One more on the floor ends the run', 2.4);
    },
    fade(ingot) { show.fade(ingot); },
    slag(ingot, points) {
      show.slag(ingot, points);
      sound.slag(points > 0, ingot.x);
      if (points > 0) { hold = 0.05; rise(`Smashed +${points}`, SLAG.css, ingot.x, ingot.z, true); return; }
      rise('Chain lost', '#ff9a86', ingot.x, ingot.z, true);
      kit.hud.say(SLAG_HINT, 2.4);
    },
    crumble(ingot) { show.crumble(ingot); sound.crumble(ingot.x); },
    sweep(ingot, points) {
      show.sweep(ingot, points);
      sound.sweep();
      if (ingot) { overlay.sweep(); kit.hud.say(`${SWEEP_AT} in a row: one off the floor`, 2.2); return; }
      rise(`Clean floor +${points}`, '#ffe7b0', 0, 1.5, true); // below the points beside it
    },
    step(news) {
      show.step(news);
      sound.step(run.level);
      kit.hud.say(NEWS[news], news === 'slag' ? 3.4 : 1.8);
    },
    chain(multiplier) {
      sound.chain(multiplier); // the counter shows it, clear of the shield
      if (taught) return;
      taught = true;
      kit.hud.say('Ricochet while the inner ring is bright: triple points. Miss, and it drops', 4);
    },
  };

  let run = new Run(play, Math.random);
  let demo = new Run(show, Math.random);

  /** Keeps the run's score if it is the level's best, however the run was left. */
  const bank = (): void => {
    if (run.score <= best) return;
    best = run.score;
    bests.set(run.shift.id, best);
    kit.store.set(`best-${run.shift.id}`, best);
  };

  const readouts = (): void => {
    kit.hud.counter('score', 'Score', String(run.score));
    kit.hud.counter('best', 'Best', String(Math.max(best, run.score)));
    kit.hud.counter('chain', 'Chain', `x${run.multiplier}`);
    kit.hud.counter('speed', 'Speed', `${run.heat.toFixed(1)}x`);
    kit.hud.meter('sweep', 'Streak bonus', run.sweeps / SWEEP_AT);
  };

  /** Moves everything that is not a rule. */
  const animate = (dt: number, shown: Run, facing: number, heat: number, menu: boolean): void => {
    clock += dt;
    sparks.limit = kit.quality === 'low' ? 220 : kit.quality === 'medium' ? 450 : 700;
    foundry.update(dt, facing, heat);
    smith.update(dt, aim.angle, shown.over);
    metal.update(shown.ingots, clock);
    view.update(dt, menu);
    // A ricochet leaves a trail.
    for (const ingot of shown.ingots) {
      if (ingot.phase !== 'fly' || (ingot.grade !== 'ricochet' && !ingot.swept)) continue;
      const m = METALS[ingot.metal];
      sparks.burst(ingot.x, ingot.y, ingot.z, 2, 1.2, 0, 0, m.r, m.g, m.b);
    }
    shocks.update(dt);
    smoke.update(dt, view.camera, kit.quality === 'low' ? 0.35 : 0.7 + heat * 0.3);
    sparks.update(dt, view.camera, heat);
  };

  view.update(0);

  return {
    scene,
    camera: view.camera,
    start(options: RunOptions) {
      bank(); // the pause screen restarts a run without ending it
      run = new Run(play, Math.random, SHIFTS.find((shift) => shift.id === options.difficulty) ?? SHIFTS[0]);
      best = bests.get(run.shift.id) ?? 0;
      beaten = false;
      ending = 0;
      hold = 0;
      ended = false;
      aim.reset();
      smith.reset();
      sparks.clear();
      shocks.clear();
      smoke.clear();
      foundry.clear();
      overlay.clear();
      awards.clear();
      sound.start();
      kit.hud.objective(best > 0 ? `Match the colour. Beat ${best}` : 'Match the colour');
      kit.hud.say(run.shift.slagFrom === 0 ? SLAG_HINT : 'Face the mould of the same colour. Swing as the ring closes', 5);
      readouts();
    },
    update(dt, input: InputState) {
      if (!run.over) aim.update(input);
      // A perfect hit holds the metal still for a moment. The world and the player's aim do not wait.
      const step = hold > 0 ? dt * 0.25 : dt;
      hold = Math.max(0, hold - dt);
      run.update(step, aim.mould, input.pressed('primary'), input.pressed('secondary'));
      showAwards();
      if (!beaten && best > 0 && run.score > best) {
        beaten = true;
        kit.hud.objective('New best. Keep it going');
        kit.hud.say(`New best on ${run.shift.name}`, 2);
        shocks.go(0, 0.05, 0, 0.8, 6.8, 0.9, 0.8, 1, 0.8, 0.4);
        sound.best();
      }
      readouts();
      animate(dt, run, run.over ? -1 : aim.mould, run.progress, false);
      overlay.draw(dt, run.onFloor);
      sound.update({ playing: !run.over, heat: run.heat, level: run.level, danger: run.onFloor === FLOOR_LIMIT - 1 });
      if (!run.over || ended) return;
      ending -= dt;
      if (ending > 0) return;
      ended = true;
      overlay.clear();
      bank();
      kit.end({
        won: false,
        title: 'Three on the floor',
        reason: run.lastSpill === 'wrong' ? 'The last ingot went to the wrong mould and spilled.' : 'The last ingot got past the shield.',
        results: [
          { label: 'Time', value: `${Math.floor(run.time / 60)}:${String(Math.floor(run.time % 60)).padStart(2, '0')}` },
          { label: 'Ingots poured', value: String(run.poured) },
          { label: 'Perfect swings', value: String(run.perfects) },
          { label: 'Ricochets', value: String(run.ricochets + run.smashed) },
          { label: 'Longest chain', value: String(run.bestChain) },
          { label: `Best on ${run.shift.name}`, value: String(best) },
        ],
      });
    },
    idle(dt) {
      bank(); // back to the title from the pause screen
      sound.update({ playing: false, heat: 1, level: 0, danger: false });
      // The end screen keeps the floor as the run left it. The title shows the game being played.
      if (ended) { run.cool(dt); animate(dt, run, -1, run.progress, true); return; }
      if (demo.time > 40) demo = new Run(show, Math.random);
      const next = pilot(demo);
      if (next.facing >= 0) aim.face(next.facing);
      demo.update(dt, aim.mould, next.press, next.power);
      animate(dt, demo, aim.mould, 0.2, true);
    },
    render(renderer) { view.render(renderer); },
    snapshot() {
      return {
        score: run.score,
        progress: run.progress,
        health: Math.max(0, 1 - run.onFloor / FLOOR_LIMIT),
        stats: {
          speed: Math.round(run.fallSpeed * 100) / 100,
          heat: Math.round(run.heat * 100) / 100,
          lives: Math.max(0, FLOOR_LIMIT - run.onFloor),
          maxLives: FLOOR_LIMIT,
          onFloor: run.onFloor,
          multiplier: run.multiplier,
          chain: run.chain,
          poured: run.poured,
          perfects: run.perfects,
          ricochets: run.ricochets,
          smashed: run.smashed,
          sweep: run.sweeps,
          step: run.level,
          difficulty: SHIFTS.indexOf(run.shift),
          falling: run.ingots.filter((ingot) => ingot.phase === 'fall' && !ingot.slag).length,
          slag: run.ingots.filter((ingot) => ingot.phase === 'fall' && ingot.slag).length,
          facing: aim.mould,
        },
      };
    },
  };
}

export const gameDefinition: GameDefinition = {
  title: 'Ricochet Foundry',
  tagline: 'Bat hot metal into its mould',
  briefing: 'Hold the casting floor with your shield. Face the mould that matches the ingot and swing as its ring closes. Three on the floor ends the run.',
  theme: { accent: '#ff9d3f', ink: '#f6ece1', surface: '#140d0a' },
  actions: { primary: 'Swing', secondary: 'Ricochet' },
  options: [{ id: 'difficulty', label: 'Level', choices: SHIFTS.map((shift) => ({ id: shift.id, label: shift.name })) }],
  setup,
};
