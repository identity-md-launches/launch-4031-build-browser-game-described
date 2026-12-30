// Draws the ingots and the slag: the hot metal itself, its mirror in the floor, the ring that
// closes on the spot where it comes down, and the light it throws.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { METALS, SLAG, brokenBand, flatBand, lump, outline, vivid } from './metals';
import { STRIKE_HEIGHT, onRing, type Ingot } from './rules';
import type { Surface } from './textures';

const POOL = 24;
const LIGHTS = 3; // lamps shared by the lowest ingots, held above them
const SIZE = 0.46;

interface Slot {
  bar: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
  mirror: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
  ring: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  spot: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  line: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  glow: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
}

export interface IngotView { update(ingots: readonly Ingot[], time: number): void }

export function buildIngots(kit: Kit, scene: THREE.Scene, plate: Surface, hotMap: THREE.Texture, crustMap: THREE.Texture, glowMap: THREE.Texture): IngotView {
  const bars = METALS.map((_, i) => {
    const geometry = new THREE.ExtrudeGeometry(outline(i, SIZE), { depth: 0.2, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.06, bevelSegments: 2, curveSegments: 20 });
    geometry.translate(0, 0, -0.1);
    return geometry.rotateX(-Math.PI / 2);
  });
  const rings = METALS.map((_, i) => flatBand(i, 0.62, 0.86));
  const spots = METALS.map((_, i) => flatBand(i, 0.62, 0.8));
  const cues = METALS.map((_, i) => flatBand(i, 0.62, 0.4)); // lit while a ricochet connects
  const slagBar = lump(SIZE);
  const slagRing = brokenBand(0.62, 0.8);
  const slagSpot = brokenBand(0.62, 0.76);
  const slagCue = brokenBand(0.62, 0.36);
  const beam = new THREE.PlaneGeometry(0.05, 1).translate(0, 0.5, 0);
  const pad = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  const flat = (map: THREE.Texture | null): THREE.MeshBasicMaterial =>
    new THREE.MeshBasicMaterial({ map, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });

  const slots: Slot[] = [];
  for (let i = 0; i < POOL; i += 1) {
    const hot = (): THREE.MeshStandardMaterial => new THREE.MeshStandardMaterial({ map: plate.map, bumpMap: plate.bump, bumpScale: 1.6, emissiveMap: hotMap, metalness: 0.1, roughness: 0.5 });
    const slot: Slot = {
      bar: new THREE.Mesh(bars[0], hot()),
      mirror: new THREE.Mesh(bars[0], hot()),
      ring: new THREE.Mesh(rings[0], flat(null)),
      spot: new THREE.Mesh(spots[0], flat(null)),
      line: new THREE.Mesh(beam, flat(null)),
      glow: new THREE.Mesh(pad, flat(glowMap)),
    };
    slot.bar.castShadow = true;
    slot.mirror.scale.y = -1;
    slot.glow.renderOrder = 1;
    slot.spot.renderOrder = 3;
    slot.ring.renderOrder = 3;
    slot.line.renderOrder = 3;
    scene.add(slot.bar, slot.mirror, slot.ring, slot.spot, slot.line, slot.glow);
    slots.push(slot);
  }
  const lights: THREE.PointLight[] = [];
  for (let i = 0; i < LIGHTS; i += 1) {
    const light = new THREE.PointLight(0xffffff, 0, 6.5, 1.7);
    light.position.y = 2;
    scene.add(light);
    lights.push(light);
  }

  const hide = (slot: Slot): void => {
    slot.bar.visible = false; slot.mirror.visible = false; slot.ring.visible = false;
    slot.spot.visible = false; slot.line.visible = false; slot.glow.visible = false;
  };

  return {
    update(ingots, time) {
      let used = 0;
      let lit = 0;
      for (const ingot of ingots) {
        if (used >= POOL) break;
        if (ingot.phase === 'wait' || ingot.phase === 'gone') continue;
        const slot = slots[used];
        used += 1;
        const metal = ingot.slag ? SLAG : METALS[ingot.metal];
        const cool = ingot.phase === 'floor' ? Math.min(0.9, ingot.rested * 0.45) : 0;
        const wobble = ingot.phase === 'floor' ? 0 : 1;
        const spin = ingot.phase === 'fly' ? ingot.along * Math.PI * 2 : 0;
        const spread = ingot.phase === 'floor' ? 1 + Math.min(0.22, ingot.rested * 0.9) : 1;
        for (const mesh of [slot.bar, slot.mirror]) {
          const sign = mesh === slot.bar ? 1 : -1;
          // The floor mirrors only what is close to it, dimmer the higher it is.
          const seen = sign > 0 ? 1 : Math.max(0, 1 - ingot.y / 3.4);
          mesh.visible = seen > 0;
          mesh.geometry = ingot.slag ? slagBar : bars[ingot.metal];
          mesh.position.set(ingot.x, ingot.y * sign, ingot.z);
          mesh.rotation.set((Math.sin(time * 5 + ingot.seed * 9) * 0.14 * wobble + spin) * sign, ingot.phase === 'floor' ? ingot.seed - 0.5 : 0, Math.cos(time * 4 + ingot.seed * 5) * 0.12 * wobble * sign);
          mesh.scale.set(spread, sign * (2 - spread), spread);
          const material = mesh.material;
          const shade = 0.16 - cool * 0.08; // dark under its own glow, or the lights would bleach the colour
          material.color.setRGB(metal.r * shade + 0.05, metal.g * shade + 0.05, metal.b * shade + 0.05);
          material.emissive.setRGB(metal.r, metal.g, metal.b);
          material.emissiveIntensity = (1.45 - cool * 1.33) * vivid(metal) * (sign > 0 ? 1 : seen * seen * 0.9);
          if (sign < 0) material.color.multiplyScalar(seen);
          material.emissiveMap = ingot.slag ? crustMap : hotMap;
          if (ingot.slag) {
            // It tumbles, and gives almost no light.
            mesh.rotation.set((time * 1.7 + ingot.seed * 9) * sign, ingot.seed * 6, (time * 1.1) * sign);
            material.color.setRGB(0.2 * seen, 0.2 * seen, 0.23 * seen);
            material.emissive.setRGB(0.7, 0.2, 0.05);
            material.emissiveIntensity = 0.4 * seen;
          }
          material.roughness = ingot.slag ? 0.95 : 0.55;
        }
        const falling = ingot.phase === 'fall';
        const above = Math.max(0, ingot.y - STRIKE_HEIGHT);
        const near = falling ? Math.max(0, 1 - above / 8.3) : 0;
        const past = falling && ingot.y < STRIKE_HEIGHT ? Math.max(0, ingot.y / STRIKE_HEIGHT) : 1;
        slot.ring.visible = falling;
        slot.spot.visible = falling;
        slot.line.visible = falling;
        if (falling) {
          slot.ring.geometry = ingot.slag ? slagRing : rings[ingot.metal];
          slot.ring.position.set(ingot.x, 0.03, ingot.z);
          const closing = 1 + (above / 8.3) * 1.35;
          slot.ring.scale.set(closing, 1, closing);
          slot.ring.material.color.setRGB(metal.r, metal.g, metal.b);
          slot.ring.material.opacity = (0.12 + near * near * 0.88) * past;
          // The inner mark goes thick and bright for exactly as long as a ricochet connects, then almost out.
          const now = onRing(ingot);
          slot.spot.geometry = ingot.slag ? (now ? slagCue : slagSpot) : now ? cues[ingot.metal] : spots[ingot.metal];
          slot.spot.position.set(ingot.x, 0.025, ingot.z);
          const held = now ? vivid(metal) : 1; // or a wide mark in green or grey would bleach
          slot.spot.material.color.setRGB(metal.r * held, metal.g * held, metal.b * held);
          slot.spot.material.opacity = now ? 1 : ingot.y > STRIKE_HEIGHT ? 0.3 + near * near * 0.25 : 0.15;
          slot.line.position.set(ingot.x, 0.02, ingot.z);
          slot.line.scale.set(1, Math.max(0.01, ingot.y), 1);
          slot.line.material.color.setRGB(metal.r, metal.g, metal.b);
          slot.line.material.opacity = 0.22;
        }
        const low = Math.max(0, 1 - Math.max(0, ingot.y - 0.2) / 7);
        const warmth = 1 - cool;
        slot.glow.visible = true;
        slot.glow.position.set(ingot.x, 0.018, ingot.z);
        slot.glow.scale.set(5.2 - low * 2, 1, 5.2 - low * 2);
        slot.glow.material.color.setRGB(metal.r, metal.g, metal.b);
        slot.glow.material.opacity = ingot.slag ? 0 : (0.08 + low * low * 0.5) * warmth;
        if (lit < LIGHTS && !ingot.slag && ingot.phase !== 'floor' && low > 0.05) {
          const light = lights[lit];
          lit += 1;
          light.position.set(ingot.x, ingot.y + 1.7, ingot.z);
          light.color.setRGB(metal.r, metal.g, metal.b);
          light.intensity = 26 * low;
        }
      }
      for (let i = used; i < POOL; i += 1) hide(slots[i]);
      for (let i = lit; i < LIGHTS; i += 1) lights[i].intensity = 0;
    },
  };
}
