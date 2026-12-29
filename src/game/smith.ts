// The smith and his shield. The smith turns to face a mould; the shield rides in
// front of him, and in a swing sweeps across, or drives the ingot it met ahead.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { TAU, turn } from './metals';
import { STRIKE_HEIGHT } from './rules';
import type { Surface } from './textures';

export interface Smith {
  reset(): void;
  /** Start a sweep. side is -1 or 1. power: a ricochet, which goes all the way round. */
  swing(side: number, power: boolean): void;
  /** The shield met something that came down at this direction. r, g, b: the light it leaves on the steel. */
  strike(phi: number, power: boolean, r: number, g: number, b: number): void;
  /** The shield is out of use for this long, and hangs until it is back. */
  stagger(seconds: number): void;
  flinch(): void;
  /** angle: the direction to face. down: the run is lost. */
  update(dt: number, angle: number, down: boolean): void;
}

const SWEEP = 1.35;
const SWING_TIME = 0.2;

export function buildSmith(kit: Kit, scene: THREE.Scene, plate: Surface): Smith {
  const lit = (color: number, metalness: number, roughness: number): THREE.MeshStandardMaterial =>
    new THREE.MeshStandardMaterial({ color, metalness, roughness, map: plate.map, bumpMap: plate.bump, bumpScale: 0.8 });
  const cloth = lit(0x7f93b8, 0, 0.9);
  const leather = lit(0xc07a45, 0.05, 0.8);
  const steel = lit(0xe6ebf2, 0.62, 0.3);
  // The shield is the brightest steel in the hall, and keeps the heat of a hit for a moment.
  const plateSteel = lit(0xf2f5fa, 0.78, 0.22);
  plateSteel.emissive.setRGB(1, 1, 1);
  plateSteel.emissiveIntensity = 0;
  plateSteel.side = THREE.DoubleSide;
  const brass = lit(0xd19a45, 0.9, 0.35);
  const skin = lit(0xc98f6b, 0, 0.8);
  const visor = new THREE.MeshStandardMaterial({ color: 0x1a0e06, emissive: 0xffa040, emissiveIntensity: 1.3, roughness: 0.3, bumpMap: plate.bump });

  const root = new THREE.Group();
  root.scale.setScalar(1.18);
  scene.add(root);
  const mesh = (geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number, parent: THREE.Object3D): THREE.Mesh => {
    const made = new THREE.Mesh(geometry, material);
    made.position.set(x, y, z);
    made.castShadow = true;
    made.receiveShadow = true;
    parent.add(made);
    return made;
  };

  // He is built facing up the screen, which is -z.
  // Each leg hangs from the hip, so he can step round.
  const legs = [-0.17, 0.17].map((x) => {
    const leg = new THREE.Group();
    leg.position.set(x, 0.55, 0.02);
    root.add(leg);
    mesh(new THREE.CapsuleGeometry(0.12, 0.26, 4, 12), cloth, 0, -0.21, 0, leg);
    mesh(new THREE.BoxGeometry(0.2, 0.16, 0.34), leather, 0, -0.47, -0.07, leg);
    mesh(new THREE.CylinderGeometry(0.135, 0.15, 0.07, 12), brass, 0, -0.32, 0, leg);
    return leg;
  });
  const torso = new THREE.Group();
  root.add(torso);
  const chest = mesh(new THREE.CapsuleGeometry(0.3, 0.3, 6, 18), cloth, 0, 0.88, 0, torso);
  chest.scale.set(1.12, 1, 0.85);
  const apron = mesh(new THREE.CylinderGeometry(0.33, 0.4, 0.72, 18, 1, true, Math.PI - 1.15, 2.3), leather, 0, 0.72, 0, torso);
  apron.material = leather.clone();
  (apron.material as THREE.MeshStandardMaterial).side = THREE.DoubleSide;
  const belt = mesh(new THREE.TorusGeometry(0.345, 0.04, 8, 28), brass, 0, 0.7, 0, torso);
  belt.rotation.x = Math.PI / 2;
  for (const x of [-0.38, 0.38]) mesh(new THREE.SphereGeometry(0.155, 16, 12), steel, x, 1.12, 0, torso);
  const head = new THREE.Group();
  head.position.y = 1.46;
  torso.add(head);
  mesh(new THREE.SphereGeometry(0.2, 18, 14), skin, 0, -0.02, 0, head);
  mesh(new THREE.SphereGeometry(0.25, 22, 14, 0, TAU, 0, Math.PI * 0.55), steel, 0, 0.02, 0, head);
  const brim = mesh(new THREE.TorusGeometry(0.25, 0.035, 8, 28), brass, 0, 0, 0, head);
  brim.rotation.x = Math.PI / 2;
  const crest = mesh(new THREE.TorusGeometry(0.25, 0.035, 8, 18, Math.PI), brass, 0, 0.02, 0, head);
  crest.rotation.y = Math.PI / 2;
  mesh(new THREE.BoxGeometry(0.28, 0.07, 0.08), visor, 0, -0.05, -0.19, head);

  // The shield hangs on a pivot at his centre, so it can lead or trail his body.
  const pivot = new THREE.Group();
  scene.add(pivot);
  const shield = new THREE.Group();
  shield.position.set(0, STRIKE_HEIGHT - 0.05, -1.12);
  pivot.add(shield);
  const face = new THREE.Group();
  face.rotation.x = -0.5; // its face looks out and up, where the metal comes from
  shield.add(face);
  const profile = ([[0, 0.17], [0.13, 0.165], [0.16, 0.1], [0.4, 0.075], [0.6, 0.01], [0.68, -0.05], [0.66, -0.08], [0.55, -0.04], [0, 0.03]] as Array<[number, number]>)
    .map(([r, y]) => new THREE.Vector2(r, y));
  const bowl = mesh(new THREE.LatheGeometry(profile, 44), plateSteel, 0, 0, 0, face);
  bowl.castShadow = true;
  const rim = mesh(new THREE.TorusGeometry(0.67, 0.05, 10, 44), brass, 0, -0.05, 0, face);
  rim.rotation.x = Math.PI / 2;
  const band = mesh(new THREE.TorusGeometry(0.4, 0.022, 8, 36), brass, 0, 0.08, 0, face);
  band.rotation.x = Math.PI / 2;
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * TAU;
    mesh(new THREE.SphereGeometry(0.035, 8, 6), brass, Math.cos(a) * 0.54, 0.045, Math.sin(a) * 0.54, face);
  }
  // Both arms reach for the grip.
  for (const x of [-0.3, 0.3]) {
    const arm = mesh(new THREE.CapsuleGeometry(0.085, 0.52, 4, 10), cloth, x * 0.8, 1.02, -0.42, pivot);
    arm.rotation.x = Math.PI / 2 - 0.1;
    arm.rotation.z = x * 0.7;
    mesh(new THREE.SphereGeometry(0.11, 12, 10), leather, x * 0.5, 1.0, -0.78, pivot);
  }

  // A fan of light behind a swing.
  const fan = new THREE.MeshBasicMaterial({ color: 0xffd9a8, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const trails = [-1, 1].map((side) => {
    const trail = new THREE.Mesh(new THREE.RingGeometry(0.75, 1.65, 28, 1, Math.PI / 2 + (side > 0 ? 0.15 : -1.35), 1.2), fan);
    trail.rotation.x = -Math.PI / 2;
    trail.position.y = STRIKE_HEIGHT - 0.12;
    trail.renderOrder = 4;
    pivot.add(trail);
    return trail;
  });

  let facing = 0;
  let clock = 0;
  let swung = SWING_TIME;
  let from = 0;
  let to = 0;
  let offset = 0;
  let thrust = 0;
  let flinch = 0;
  let fallen = 0;
  let spin = 0; // what is left of a full turn
  let heavy = 0; // how hard this swing is, for the light behind it
  let hang = 0;
  let droop = 0;
  let stride = 0; // how fast he is turning, for his feet
  let heat = 0; // left in the shield by a hit
  const pale = new THREE.Color(0xffd9a8);
  const white = new THREE.Color(0xd8ecff);

  return {
    reset() { facing = 0; swung = SWING_TIME; from = 0; to = 0; offset = 0; thrust = 0; flinch = 0; fallen = 0; spin = 0; heavy = 0; hang = 0; droop = 0; stride = 0; heat = 0; },
    swing(side, power) {
      from = -side * SWEEP; to = side * 0.9; swung = 0;
      heavy = power ? 1 : 0;
      if (power && !kit.reducedMotion) spin = side * TAU;
    },
    strike(phi, power, r, g, b) {
      heat = power ? 1.5 : 1;
      plateSteel.emissive.setRGB(r, g, b);
      from = Math.max(-1.3, Math.min(1.3, turn(facing, phi)));
      to = -Math.sign(from || 1) * 0.35;
      swung = 0;
      thrust = power ? 1.5 : 1;
      heavy = power ? 1 : 0;
      if (!power) spin = 0;
    },
    stagger(seconds) { hang = seconds; },
    flinch() { flinch = 1; },
    update(dt, angle, down) {
      clock += dt;
      const turned = turn(facing, angle) * (1 - Math.exp(-dt * 26));
      facing += turned;
      stride = Math.max(stride * Math.exp(-dt * 7), Math.min(1, Math.abs(turned) * 5));
      heat *= Math.exp(-dt * 7);
      plateSteel.emissiveIntensity = heat * 0.75;
      legs.forEach((leg, i) => {
        const side = i === 0 ? 1 : -1;
        leg.rotation.x = Math.sin(clock * 24) * 0.55 * stride * side + thrust * 0.3 * side - fallen * 0.25;
        leg.position.y = 0.55 + Math.max(0, Math.sin(clock * 24) * side) * 0.09 * stride - fallen * 0.1;
      });
      swung = Math.min(SWING_TIME, swung + dt);
      const u = swung / SWING_TIME;
      if (u < 1) offset = from + (to - from) * (1 - (1 - u) * (1 - u));
      else offset *= Math.exp(-dt * 13);
      thrust *= Math.exp(-dt * 11);
      spin *= Math.exp(-dt * 13);
      hang = Math.max(0, hang - dt);
      droop += ((hang > 0 ? 1 : 0) - droop) * Math.min(1, dt * 16);
      flinch = Math.max(0, flinch - dt * 3);
      fallen += ((down ? 1 : 0) - fallen) * Math.min(1, dt * 6);
      const breath = Math.sin(clock * 2.4) * 0.014;
      root.rotation.y = -(facing + spin);
      pivot.rotation.y = -(facing + offset + spin);
      torso.rotation.y = -offset * 0.45;
      torso.rotation.x = -thrust * 0.22 + flinch * 0.3 - (fallen + droop * 0.35) * 0.55;
      torso.position.y = breath - fallen * 0.22;
      head.rotation.x = flinch * 0.3 - fallen * 0.4;
      pivot.position.y = breath - (fallen + droop * 0.5) * 0.5;
      shield.position.z = -1.12 - thrust * 0.42;
      shield.rotation.x = -thrust * 0.35 - (fallen + droop) * 0.7;
      fan.opacity = u < 1 ? (1 - u) * (0.28 + heavy * 0.24) : 0;
      fan.color.copy(heavy > 0 ? white : pale);
      trails[0].visible = to < 0 || heavy > 0;
      trails[1].visible = to >= 0 || heavy > 0;
    },
  };
}
