// Every texture is painted here, in code, when the game starts.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { METALS, TAU, atX, atZ } from './metals';
import { MOULD_RADIUS, STRIKE_RADIUS } from './rules';

/** Small repeatable random numbers, so the foundry looks the same every visit. */
export function makeRandom(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface Sheet { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D }

function sheet(kit: Kit, width: number, height: number, fill: string): Sheet {
  const canvas = kit.canvas2d(width, height);
  const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
  ctx.fillStyle = fill;
  ctx.fillRect(0, 0, width, height);
  return { canvas, ctx };
}

function texture(from: Sheet, colour: boolean, repeat: boolean): THREE.CanvasTexture {
  const made = new THREE.CanvasTexture(from.canvas);
  if (colour) made.colorSpace = THREE.SRGBColorSpace;
  if (repeat) { made.wrapS = THREE.RepeatWrapping; made.wrapT = THREE.RepeatWrapping; }
  made.anisotropy = 4;
  return made;
}

/** Soft blotches and fine scratches: worn metal, soot, dust. */
function wear(ctx: CanvasRenderingContext2D, size: number, random: () => number, blotches: number, scratches: number, dark: string, light: string): void {
  for (let i = 0; i < blotches; i += 1) {
    const x = random() * size;
    const y = random() * size;
    const r = size * (0.02 + random() * 0.12);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, random() < 0.6 ? dark : light);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  ctx.lineWidth = 1;
  for (let i = 0; i < scratches; i += 1) {
    const x = random() * size;
    const y = random() * size;
    const a = random() * TAU;
    const l = size * (0.01 + random() * 0.05);
    ctx.strokeStyle = random() < 0.5 ? dark : light;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
    ctx.stroke();
  }
}

export interface Surface { map: THREE.Texture; bump: THREE.Texture }

export const FLOOR_RADIUS = 7;

/** The casting floor: ring plates with bolts, a worn strike ring, and a lane to each mould. */
export function floorSurface(kit: Kit): Surface {
  const size = kit.quality === 'low' ? 512 : 1024;
  const random = makeRandom(7);
  const colour = sheet(kit, size, size, '#6a625c');
  const height = sheet(kit, size, size, '#8a8a8a');
  const c = colour.ctx;
  const h = height.ctx;
  const mid = size / 2;
  const unit = mid / FLOOR_RADIUS;
  wear(c, size, random, 170, 500, 'rgba(12,10,10,0.35)', 'rgba(150,128,112,0.10)');
  wear(h, size, random, 90, 700, 'rgba(60,60,60,0.35)', 'rgba(190,190,190,0.25)');
  const seam = (draw: (ctx: CanvasRenderingContext2D) => void): void => {
    c.strokeStyle = 'rgba(8,7,7,0.9)'; c.lineWidth = unit * 0.05; draw(c);
    h.strokeStyle = '#1c1c1c'; h.lineWidth = unit * 0.06; draw(h);
  };
  const rings = [2.55, 3.7, 5.55];
  for (const r of rings) seam((ctx) => { ctx.beginPath(); ctx.arc(mid, mid, r * unit, 0, TAU); ctx.stroke(); });
  const spokes = [8, 12, 16, 24];
  const edges = [0.9, 2.55, 3.7, 5.55, FLOOR_RADIUS];
  for (let band = 0; band < spokes.length; band += 1) {
    for (let i = 0; i < spokes[band]; i += 1) {
      const a = ((i + 0.5) / spokes[band]) * TAU;
      seam((ctx) => {
        ctx.beginPath();
        ctx.moveTo(mid + Math.cos(a) * edges[band] * unit, mid + Math.sin(a) * edges[band] * unit);
        ctx.lineTo(mid + Math.cos(a) * edges[band + 1] * unit, mid + Math.sin(a) * edges[band + 1] * unit);
        ctx.stroke();
      });
      for (const r of [edges[band] + 0.22, edges[band + 1] - 0.22]) {
        for (const off of [-0.17, 0.17]) {
          const x = mid + Math.cos(a) * r * unit - Math.sin(a) * off * unit;
          const y = mid + Math.sin(a) * r * unit + Math.cos(a) * off * unit;
          c.fillStyle = 'rgba(20,17,16,0.9)'; c.beginPath(); c.arc(x, y, unit * 0.06, 0, TAU); c.fill();
          c.fillStyle = 'rgba(150,135,122,0.7)'; c.beginPath(); c.arc(x, y, unit * 0.035, 0, TAU); c.fill();
          h.fillStyle = '#f2f2f2'; h.beginPath(); h.arc(x, y, unit * 0.05, 0, TAU); h.fill();
        }
      }
    }
  }
  // Where the shield meets the metal the floor is scorched, and a pale line marks the ring.
  c.strokeStyle = 'rgba(10,8,8,0.55)'; c.lineWidth = unit * 1.15;
  c.beginPath(); c.arc(mid, mid, STRIKE_RADIUS * unit, 0, TAU); c.stroke();
  c.strokeStyle = 'rgba(214,190,166,0.35)'; c.lineWidth = unit * 0.035;
  for (const r of [STRIKE_RADIUS - 0.62, STRIKE_RADIUS + 0.62]) { c.beginPath(); c.arc(mid, mid, r * unit, 0, TAU); c.stroke(); }
  // A painted lane to each mould.
  METALS.forEach((metal) => {
    for (let r = 2.75; r < MOULD_RADIUS - 1.1; r += 0.34) {
      const x = mid + atX(metal.angle, r) * unit;
      const y = mid + atZ(metal.angle, r) * unit;
      c.save();
      c.translate(x, y);
      c.rotate(metal.angle);
      c.globalAlpha = 0.4;
      c.strokeStyle = metal.css;
      c.lineWidth = unit * 0.07;
      c.beginPath(); c.moveTo(-unit * 0.2, unit * 0.09); c.lineTo(0, -unit * 0.09); c.lineTo(unit * 0.2, unit * 0.09); c.stroke();
      c.restore();
    }
  });
  return { map: texture(colour, true, false), bump: texture(height, false, false) };
}

/** Brushed, dented plate for everything made of metal. */
export function plateSurface(kit: Kit): Surface {
  const random = makeRandom(21);
  const colour = sheet(kit, 256, 256, '#d9d4cf');
  const height = sheet(kit, 256, 256, '#808080');
  wear(colour.ctx, 256, random, 50, 160, 'rgba(60,48,40,0.30)', 'rgba(255,250,244,0.25)');
  wear(height.ctx, 256, random, 40, 260, 'rgba(40,40,40,0.35)', 'rgba(210,210,210,0.3)');
  return { map: texture(colour, true, true), bump: texture(height, false, true) };
}

/** Sooty brick for the walls and the furnaces. */
export function brickSurface(kit: Kit): Surface {
  const random = makeRandom(33);
  const colour = sheet(kit, 256, 256, '#171210');
  const height = sheet(kit, 256, 256, '#202020');
  for (let row = 0; row < 8; row += 1) {
    for (let col = -1; col < 5; col += 1) {
      const x = col * 64 + (row % 2) * 32 + 2;
      const y = row * 32 + 2;
      const tone = 46 + random() * 30;
      colour.ctx.fillStyle = `rgb(${Math.round(tone * 1.5)},${Math.round(tone * 0.92)},${Math.round(tone * 0.74)})`;
      colour.ctx.fillRect(x, y, 60, 28);
      height.ctx.fillStyle = `rgb(${Math.round(120 + random() * 70)},0,0)`;
      height.ctx.fillRect(x + 1, y + 1, 58, 26);
    }
  }
  wear(colour.ctx, 256, random, 50, 60, 'rgba(8,6,6,0.5)', 'rgba(160,120,90,0.12)');
  return { map: texture(colour, true, true), bump: texture(height, false, true) };
}

/** Dark crust with bright cracks, for the melt around the platform. */
export function crustTexture(kit: Kit): THREE.Texture {
  const random = makeRandom(58);
  const made = sheet(kit, 512, 512, '#3a1408');
  const c = made.ctx;
  wear(c, 512, random, 90, 0, 'rgba(10,4,2,0.8)', 'rgba(190,80,30,0.5)');
  c.lineCap = 'round';
  for (let i = 0; i < 90; i += 1) {
    let x = random() * 512;
    let y = random() * 512;
    let a = random() * TAU;
    c.strokeStyle = random() < 0.4 ? 'rgba(255,214,150,0.85)' : 'rgba(255,130,60,0.75)';
    c.lineWidth = 1 + random() * 3;
    c.beginPath();
    c.moveTo(x, y);
    for (let k = 0; k < 6; k += 1) {
      a += (random() - 0.5) * 1.5;
      x += Math.cos(a) * 16;
      y += Math.sin(a) * 16;
      c.lineTo(x, y);
    }
    c.stroke();
  }
  const map = texture(made, true, true);
  map.repeat.set(3, 3);
  return map;
}

/** A round soft light, for halos and for the glow an ingot throws on the floor. */
export function glowTexture(kit: Kit): THREE.Texture {
  const made = sheet(kit, 128, 128, '#000000');
  const g = made.ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.25, 'rgba(255,255,255,0.5)');
  g.addColorStop(0.6, 'rgba(255,255,255,0.12)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  made.ctx.fillStyle = g;
  made.ctx.fillRect(0, 0, 128, 128);
  return texture(made, true, false);
}

/** What every lit surface reflects: a dark hall, a furnace on one side, a cold skylight above. */
export function hallReflections(kit: Kit): THREE.Texture {
  const scene = new THREE.Scene();
  const blob = (x: number, y: number, z: number, radius: number, r: number, g: number, b: number, side: THREE.Side): void => {
    const material = new THREE.MeshBasicMaterial({ side });
    material.color.setRGB(r, g, b);
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 20, 12), material);
    mesh.position.set(x, y, z);
    scene.add(mesh);
  };
  blob(0, 0, 0, 20, 0.035, 0.03, 0.035, THREE.BackSide);
  blob(0, 4, -14, 4, 7, 2.6, 0.7, THREE.FrontSide);
  blob(-13, 6, 5, 2.5, 4, 1.8, 0.7, THREE.FrontSide);
  blob(5, 15, 6, 4, 1.6, 2, 2.8, THREE.FrontSide);
  const generator = new THREE.PMREMGenerator(kit.renderer);
  const made = generator.fromScene(scene, 0.05).texture;
  generator.dispose();
  return made;
}
