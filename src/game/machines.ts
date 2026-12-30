// The works around the casting floor that move: two trip hammers that keep the beat, and a cart
// of hot billets that rolls along its track.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Batch } from './batch';
import { atX, atZ } from './metals';

export interface Stuff { iron: THREE.Material; dark: THREE.Material; hot: THREE.Material }

export interface Machines {
  /** The hammers come down. */
  blow(): void;
  update(dt: number): void;
}

const GROUND = -0.3;
const TRACK = 13;

/** struck: called where a hammer lands, for its sparks. */
export function buildMachines(kit: Kit, scene: THREE.Scene, batch: Batch, stuff: Stuff, struck: (x: number, y: number, z: number) => void): Machines {
  const { iron, dark, hot } = stuff;
  const part = (geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number, parent: THREE.Object3D): THREE.Mesh => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };

  const hammers = [-1, 1].map((side) => {
    const root = new THREE.Group();
    root.position.set(atX(side * 2.2, 10.1), GROUND, atZ(side * 2.2, 10.1));
    root.rotation.y = side * 0.32;
    root.updateMatrix();
    const { matrix } = root;
    // The bed, the anvil and the two cheeks that hold the beam's axle.
    batch.add(new THREE.BoxGeometry(3.9, 0.22, 1.5), dark, side * -0.5, 0.11, 0, 0, matrix);
    batch.add(new THREE.CylinderGeometry(0.42, 0.56, 0.62, 8), iron, side * -1.7, 0.5, 0, Math.PI / 8, matrix);
    batch.add(new THREE.BoxGeometry(0.95, 0.16, 0.72), iron, side * -1.7, 0.86, 0, 0, matrix);
    for (const z of [-0.42, 0.42]) {
      batch.add(new THREE.BoxGeometry(0.5, 1.4, 0.2), iron, side * 0.55, 0.85, z, 0, matrix);
      batch.add(new THREE.CylinderGeometry(0.2, 0.2, 0.12, 12).rotateX(Math.PI / 2), dark, side * 0.55, 1.35, z * 1.32, 0, matrix);
    }
    scene.add(root);
    const billet = part(new THREE.BoxGeometry(0.62, 0.13, 0.3), hot, side * -1.7, 1.0, 0, root);
    billet.castShadow = false;
    const beam = new THREE.Group();
    beam.position.set(side * 0.55, 1.35, 0);
    root.add(beam);
    part(new THREE.BoxGeometry(3, 0.24, 0.32), dark, side * -0.95, 0, 0, beam);
    for (const x of [-0.35, -1.4]) part(new THREE.BoxGeometry(0.14, 0.31, 0.39), iron, side * x, 0, 0, beam);
    part(new THREE.CylinderGeometry(0.3, 0.34, 0.62, 10), iron, side * -2.25, 0.02, 0, beam);
    // A flywheel turns at the back.
    const wheel = new THREE.Group();
    wheel.position.set(side * 1.45, 0.95, 0);
    root.add(wheel);
    part(new THREE.TorusGeometry(0.72, 0.1, 8, 28), iron, 0, 0, 0, wheel);
    for (let i = 0; i < 3; i += 1) part(new THREE.BoxGeometry(1.4, 0.1, 0.09), dark, 0, 0, 0, wheel).rotation.z = (i / 3) * Math.PI;
    part(new THREE.CylinderGeometry(0.16, 0.16, 0.34, 10).rotateX(Math.PI / 2), iron, 0, 0, 0, wheel);
    const at = billet.getWorldPosition(new THREE.Vector3());
    return { side, beam, wheel, at };
  });

  // The track and its cart, seen from an upright phone.
  for (const z of [-0.42, 0.42]) batch.add(new THREE.BoxGeometry(44, 0.1, 0.09), iron, 0, GROUND + 0.13, TRACK + z);
  for (let i = -26; i <= 26; i += 1) batch.add(new THREE.BoxGeometry(0.24, 0.08, 1.35), dark, i * 0.82, GROUND + 0.04, TRACK);
  const cart = new THREE.Group();
  cart.position.set(0, GROUND, TRACK);
  scene.add(cart);
  part(new THREE.BoxGeometry(1.9, 0.12, 1.02), iron, 0, 0.42, 0, cart);
  for (const z of [-0.5, 0.5]) part(new THREE.BoxGeometry(1.9, 0.42, 0.07), dark, 0, 0.66, z, cart);
  for (const x of [-0.94, 0.94]) part(new THREE.BoxGeometry(0.07, 0.42, 1.02), dark, x, 0.66, 0, cart);
  for (let i = 0; i < 5; i += 1) part(new THREE.BoxGeometry(0.26, 0.2, 0.72), hot, -0.68 + i * 0.34, 0.66 + (i % 2) * 0.07, 0, cart);
  const wheels = [-0.6, 0.6].flatMap((x) => [-0.42, 0.42].map((z) => part(new THREE.CylinderGeometry(0.2, 0.2, 0.1, 14).rotateX(Math.PI / 2), iron, x, 0.3, z, cart)));

  let time = 0; // stands still while the player asks for less motion
  let lift = 1; // 1 is up, 0 is on the anvil
  let falling = false;
  return {
    blow() { falling = true; },
    update(dt) {
      if (!kit.reducedMotion) time += dt;
      if (falling) {
        lift -= dt * 14;
        if (lift <= 0) { lift = 0; falling = false; for (const { at } of hammers) struck(at.x, at.y + 0.1, at.z); }
      } else lift += (1 - lift) * (1 - Math.exp(-dt * 5));
      for (const { side, beam, wheel } of hammers) {
        beam.rotation.z = side * -(0.02 + lift * 0.3);
        wheel.rotation.z = -side * time * 2.4;
      }
      const x = Math.sin(time * 0.16) * 7.5;
      for (const wheel of wheels) wheel.rotation.z = -x / 0.2;
      cart.position.x = x;
    },
  };
}
