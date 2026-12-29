// Ricochet Foundry: stand in the middle of a casting floor and bat hot ingots into the
// moulds around you. Face the mould of the ingot's colour and swing as its ring closes.
// Three on the floor end the run, and it speeds up until they do.
//
// This file joins the parts. The rules are in rules.ts, input to direction in aim.ts,
// the hall in foundry.ts, the smith in smith.ts, the metal in ingots.ts and metals.ts,
// sparks in sparks.ts, the camera in view.ts, the HUD canvas in overlay.ts, sound in audio.ts.
import * as THREE from 'three';
import type { Game, GameDefinition, InputState, Kit } from '../platform/kit/types';
import { Aim } from './aim';
import { createSound } from './audio';
import { buildFoundry } from './foundry';
import { buildIngots } from './ingots';
import { METALS, atX, atZ } from './metals';
import { Overlay } from './overlay';
import { FLOOR_LIMIT, MOULD_RADIUS, MOULD_TOP, Run, pilot, type RunEvents } from './rules';
import { buildSmith } from './smith';
import { Sparks } from './sparks';
import { glowTexture } from './textures';
import { View } from './view';

const BEST_KEY = 'best';
const LAST_LOOK = 1; // seconds between the third ingot on the floor and the end screen

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const foundry = buildFoundry(kit, scene);
  const smith = buildSmith(kit, scene, foundry.plate);
  const metal = buildIngots(kit, scene, foundry.plate, glowTexture(kit));
  const sparks = new Sparks(kit.quality === 'low' ? 220 : 520);
  scene.add(sparks.mesh);
  const view = new View(kit, scene);
  const overlay = new Overlay(kit, view);
  const sound = createSound(kit);
  const aim = new Aim();

  const savedBest = kit.store.get(BEST_KEY);
  let best = typeof savedBest === 'number' ? savedBest : 0;
  let clock = 0;
  let hold = 0;
  let ending = 0;
  let ended = false;

  // What a run does to the picture. The title screen's demonstration has these and no sound or read-outs.
  const show: RunEvents = {
    swing(side) { smith.swing(side); },
    whiff() { /* the empty sweep is the answer */ },
    strike(ingot) {
      const m = METALS[ingot.metal];
      const ahead = METALS[ingot.mould].angle;
      const perfect = ingot.grade === 'perfect';
      smith.strike(ingot.phi);
      sparks.burst(ingot.x, ingot.y, ingot.z, perfect ? 46 : 26, perfect ? 6.4 : 4.6, atX(ahead, 0.6), atZ(ahead, 0.6), m.r, m.g, m.b);
      view.knock(perfect ? 0.35 : 0.18);
    },
    pour(ingot) {
      const m = METALS[ingot.metal];
      foundry.flash(ingot.metal, true);
      sparks.burst(atX(m.angle, MOULD_RADIUS), MOULD_TOP + 0.1, atZ(m.angle, MOULD_RADIUS), 20, 3.6, 0, 0, m.r, m.g, m.b);
    },
    reject(ingot) { foundry.flash(ingot.mould, false); },
    spill(ingot) {
      const m = METALS[ingot.metal];
      foundry.alarm();
      smith.flinch();
      view.knock(0.9);
      sparks.burst(ingot.x, 0.1, ingot.z, 30, 4, 0, 0, m.r, m.g, m.b);
    },
    fade(ingot) { const m = METALS[ingot.metal]; sparks.burst(ingot.x, ingot.y, ingot.z, 14, 3, 0, 0, m.r, m.g, m.b); },
    wave() { /* only a player needs telling */ },
    chain() { /* only a player needs telling */ },
  };

  const play: RunEvents = {
    swing(side) { show.swing(side); sound.swing(); },
    whiff() { show.whiff(); },
    strike(ingot) {
      show.strike(ingot);
      sound.strike(METALS[ingot.metal].note, ingot.grade === 'perfect');
      if (ingot.grade === 'perfect') hold = 0.045;
    },
    pour(ingot, points) {
      show.pour(ingot, points);
      sound.pour(METALS[ingot.metal].note, run.chain);
      const m = METALS[ingot.metal];
      const perfect = ingot.grade === 'perfect';
      const text = ingot.paired ? `Double +${points}` : perfect ? `Perfect +${points}` : `+${points}`;
      overlay.rise(text, m.css, atX(m.angle, MOULD_RADIUS) + (ingot.paired && ingot.seed < 0.5 ? 0.5 : 0), 1.5, atZ(m.angle, MOULD_RADIUS), perfect);
    },
    reject(ingot) {
      show.reject(ingot);
      sound.reject();
      kit.hud.say(`${METALS[ingot.metal].name} does not fit the ${METALS[ingot.mould].name.toLowerCase()} mould`, 1.8);
    },
    spill(ingot) {
      show.spill(ingot);
      overlay.spill();
      sound.spill(run.onFloor);
      if (run.over) { ending = LAST_LOOK; sound.over(); }
      else if (run.onFloor === FLOOR_LIMIT - 1) kit.hud.say('One more on the floor ends the run', 2.4);
    },
    fade(ingot) { show.fade(ingot); },
    wave(size) { sound.wave(); kit.hud.say(size === 2 ? 'Pairs now' : 'Threes now', 2); },
    chain(multiplier) { sound.chain(multiplier); }, // the counter shows it, clear of the shield
  };

  let run = new Run(play, Math.random);
  let demo = new Run(show, Math.random);

  const readouts = (): void => {
    kit.hud.counter('score', 'Score', String(run.score));
    kit.hud.counter('chain', 'Chain', `x${run.multiplier}`);
    kit.hud.counter('best', 'Best', String(Math.max(best, run.score)));
  };

  /** Moves everything that is not a rule. */
  const animate = (dt: number, shown: Run, facing: number, heat: number, menu: boolean): void => {
    clock += dt;
    foundry.update(dt, facing, heat);
    smith.update(dt, aim.angle, shown.over);
    metal.update(shown.ingots, clock);
    view.update(dt, menu);
    sparks.update(dt, view.camera, heat);
  };

  view.update(0);

  return {
    scene,
    camera: view.camera,
    start() {
      run = new Run(play, Math.random);
      ending = 0;
      hold = 0;
      ended = false;
      aim.reset();
      smith.reset();
      sparks.clear();
      overlay.clear();
      sound.start();
      kit.hud.objective('Match the colour');
      kit.hud.say('Face the mould of the same colour. Swing as the ring closes.', 5);
      readouts();
    },
    update(dt, input: InputState) {
      if (!run.over) aim.update(input);
      // A perfect hit holds the metal still for a moment. The world and the player's aim do not wait.
      const step = hold > 0 ? dt * 0.25 : dt;
      hold = Math.max(0, hold - dt);
      run.update(step, aim.mould, input.pressed('primary'));
      readouts();
      animate(dt, run, run.over ? -1 : aim.mould, run.progress, false);
      overlay.draw(dt, run.onFloor);
      sound.update(dt, !run.over, run.heat);
      if (!run.over || ended) return;
      ending -= dt;
      if (ending > 0) return;
      ended = true;
      overlay.clear();
      if (run.score > best) { best = run.score; kit.store.set(BEST_KEY, best); }
      kit.end({
        won: false,
        title: 'Three on the floor',
        reason: run.lastSpill === 'wrong' ? 'The last ingot went to the wrong mould and spilled.' : 'The last ingot got past the shield.',
        results: [
          { label: 'Time', value: `${Math.floor(run.time / 60)}:${String(Math.floor(run.time % 60)).padStart(2, '0')}` },
          { label: 'Ingots poured', value: String(run.poured) },
          { label: 'Perfect swings', value: String(run.perfects) },
          { label: 'Longest chain', value: String(run.bestChain) },
          { label: 'Top speed', value: `${run.heat.toFixed(1)}x` },
        ],
      });
    },
    idle(dt) {
      sound.update(dt, false, 1);
      // The end screen keeps the floor as the run left it. The title shows the game being played.
      if (ended) { run.cool(dt); animate(dt, run, -1, run.progress, true); return; }
      if (demo.time > 40) demo = new Run(show, Math.random);
      const next = pilot(demo);
      if (next.facing >= 0) aim.face(next.facing);
      demo.update(dt, aim.mould, next.press);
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
          falling: run.ingots.filter((ingot) => ingot.phase === 'fall').length,
          facing: aim.mould,
        },
      };
    },
  };
}

export const gameDefinition: GameDefinition = {
  title: 'Ricochet Foundry',
  tagline: 'Bat hot metal into its mould',
  briefing: 'Ingots fall around you. Face the mould of the same colour and swing as the ring closes. Three on the floor ends the run.',
  theme: { accent: '#ff9d3f', ink: '#f6ece1', surface: '#140d0a' },
  actions: { primary: 'Swing' },
  setup,
};
