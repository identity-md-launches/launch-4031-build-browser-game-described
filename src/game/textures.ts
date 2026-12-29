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
    const tone = random() < 0.6 ? dark : light;
    // What runs over one edge comes in at the other, so the sheet repeats without a seam.
    for (const ox of [-size, 0, size]) {
      for (const oy of [-size, 0, size]) {
        const cx = x + ox;
        const cy = y + oy;
        if (cx + r < 0 || cx - r > size || cy + r < 0 || cy - r > size) continue;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        g.addColorStop(0, tone);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
      }
    }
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

interface Cell { edge: number; id: number }

/** Irregular cells that repeat without a seam: how far a point is from the nearest edge, and a number for its cell. */
function cells(count: number, random: () => number): (u: number, v: number) => Cell {
  const px: number[] = [];
  const py: number[] = [];
  const tone: number[] = [];
  for (let i = 0; i < count * count; i += 1) { px.push(0.12 + random() * 0.76); py.push(0.12 + random() * 0.76); tone.push(random()); }
  const found: Cell = { edge: 0, id: 0 };
  return (u, v) => {
    const x = u * count;
    const y = v * count;
    const cx = Math.floor(x);
    const cy = Math.floor(y);
    let first = 9;
    let second = 9;
    for (let oy = -1; oy <= 1; oy += 1) {
      for (let ox = -1; ox <= 1; ox += 1) {
        const at = (((cy + oy) % count) + count) % count * count + (((cx + ox) % count) + count) % count;
        const dx = cx + ox + px[at] - x;
        const dy = cy + oy + py[at] - y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < first) { second = first; first = d; found.id = tone[at]; } else if (d < second) second = d;
      }
    }
    found.edge = second - first;
    return found;
  };
}

/** Fills a square sheet pixel by pixel. */
function paint(on: Sheet, size: number, shade: (u: number, v: number, out: [number, number, number]) => void): void {
  const image = on.ctx.createImageData(size, size);
  const out: [number, number, number] = [0, 0, 0];
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      shade(x / size, y / size, out);
      const at = (y * size + x) * 4;
      image.data[at] = out[0]; image.data[at + 1] = out[1]; image.data[at + 2] = out[2]; image.data[at + 3] = 255;
    }
  }
  on.ctx.putImageData(image, 0, 0);
}

export interface Surface { map: THREE.Texture; bump: THREE.Texture }

export const FLOOR_RADIUS = 7;

/** The casting floor: ring plates with bolts, a worn strike ring, and a lane to each mould. */
export function floorSurface(kit: Kit): Surface {
  const size = kit.quality === 'low' ? 512 : kit.quality === 'medium' ? 1024 : 2048;
  const random = makeRandom(7);
  const colour = sheet(kit, size, size, '#6a625c');
  const height = sheet(kit, size, size, '#8a8a8a');
  const c = colour.ctx;
  const h = height.ctx;
  const mid = size / 2;
  const unit = mid / FLOOR_RADIUS;
  const spokes = [8, 12, 16, 24];
  const edges = [0.9, 2.55, 3.7, 5.55, FLOOR_RADIUS];
  // Every plate was cast on its own day: each has a tone and a height of its own.
  for (let band = 0; band < spokes.length; band += 1) {
    for (let i = 0; i < spokes[band]; i += 1) {
      const from = ((i + 0.5) / spokes[band]) * TAU;
      const to = from + TAU / spokes[band];
      const t = random();
      const warm = random() * 12;
      for (const [ctx, fill] of [[c, `rgb(${Math.round(88 + t * 38 + warm)},${Math.round(82 + t * 36 + warm * 0.4)},${Math.round(80 + t * 36)})`], [h, `rgb(${Math.round(118 + t * 30)},0,0)`]] as Array<[CanvasRenderingContext2D, string]>) {
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.arc(mid, mid, edges[band + 1] * unit, from, to);
        ctx.arc(mid, mid, edges[band] * unit, to, from, true);
        ctx.fill();
      }
    }
  }
  wear(c, size, random, 150, 260, 'rgba(14,11,10,0.30)', 'rgba(170,140,118,0.10)');
  wear(h, size, random, 90, 320, 'rgba(60,60,60,0.30)', 'rgba(190,190,190,0.2)');
  const seam = (draw: (ctx: CanvasRenderingContext2D) => void): void => {
    // A worn, pale lip on both sides of a dark gap.
    c.strokeStyle = 'rgba(196,176,158,0.28)'; c.lineWidth = unit * 0.11; draw(c);
    c.strokeStyle = 'rgba(8,7,7,0.95)'; c.lineWidth = unit * 0.055; draw(c);
    h.strokeStyle = '#1c1c1c'; h.lineWidth = unit * 0.06; draw(h);
  };
  const rings = [2.55, 3.7, 5.55];
  for (const r of rings) seam((ctx) => { ctx.beginPath(); ctx.arc(mid, mid, r * unit, 0, TAU); ctx.stroke(); });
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
  // The rim, scorched by the melt that runs round it.
  const scorch = c.createRadialGradient(mid, mid, 5.7 * unit, mid, mid, FLOOR_RADIUS * unit);
  scorch.addColorStop(0, 'rgba(40,14,6,0)');
  scorch.addColorStop(1, 'rgba(40,14,6,0.75)');
  c.fillStyle = scorch;
  c.fillRect(0, 0, size, size);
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

/** Dark plates of crust with bright cracks between them, for the melt around the platform and the heat left in slag. */
export function crustTexture(kit: Kit): THREE.Texture {
  const size = kit.quality === 'low' ? 256 : 512;
  const random = makeRandom(58);
  const made = sheet(kit, size, size, '#3a1408');
  const coarse = cells(6, random);
  const fine = cells(15, random);
  paint(made, size, (u, v, out) => {
    const bu = u + Math.sin((v * 3 + u) * TAU) * 0.02;
    const bv = v + Math.sin((u * 2 - v) * TAU) * 0.02;
    const big = coarse(bu, bv);
    const plateTone = big.id;
    const crack = Math.exp(-big.edge * 13);
    const small = Math.exp(-fine(bu, bv).edge * 9) * (0.1 + plateTone * 0.4);
    const heat = Math.min(1, crack * 1.15 + small * 0.65);
    out[0] = 26 + plateTone * 26 + heat * 225;
    out[1] = 7 + plateTone * 6 + heat * heat * 175;
    out[2] = 3 + heat * heat * heat * 95;
  });
  return texture(made, true, true);
}

/** Broad worn flagstones for the hall, dark and cool so the metal keeps the light. */
export function flagSurface(kit: Kit): Surface {
  const size = kit.quality === 'low' ? 512 : 1024;
  const random = makeRandom(91);
  const colour = sheet(kit, size, size, '#2a2624');
  const height = sheet(kit, size, size, '#808080');
  const slabs = cells(7, random);
  paint(colour, size, (u, v, out) => {
    const slab = slabs(u + Math.sin(v * 5 * TAU) * 0.004, v + Math.sin(u * 4 * TAU) * 0.004);
    const joint = Math.min(1, slab.edge / 0.055);
    const tone = (0.55 + slab.id * 0.55) * (0.22 + 0.78 * joint) + (random() - 0.5) * 0.07;
    out[0] = 86 * tone; out[1] = 77 * tone; out[2] = 75 * tone;
  });
  const again = cells(7, makeRandom(91));
  paint(height, size, (u, v, out) => {
    const slab = again(u + Math.sin(v * 5 * TAU) * 0.004, v + Math.sin(u * 4 * TAU) * 0.004);
    const lift = Math.min(1, slab.edge / 0.11);
    out[0] = 40 + lift * (130 + slab.id * 50) + (random() - 0.5) * 10;
    out[1] = out[0]; out[2] = out[0];
  });
  wear(colour.ctx, size, random, 60, 40, 'rgba(6,5,5,0.55)', 'rgba(130,104,88,0.14)');
  return { map: texture(colour, true, true), bump: texture(height, false, true) };
}

/** Hot metal: brightest in the middle, duller at the skin, with flakes of dark scale. Laid out so the middle of a shape is the middle of the sheet. */
export function hotTexture(kit: Kit): THREE.Texture {
  const random = makeRandom(12);
  const made = sheet(kit, 256, 256, '#8f8f8f');
  const c = made.ctx;
  const g = c.createRadialGradient(128, 128, 10, 128, 128, 150);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.45, '#e6e6e6');
  g.addColorStop(1, '#8a8a8a');
  c.fillStyle = g;
  c.fillRect(0, 0, 256, 256);
  wear(c, 256, random, 34, 0, 'rgba(60,40,34,0.42)', 'rgba(255,255,255,0.4)');
  for (let i = 0; i < 70; i += 1) {
    const r = 1.5 + random() * 5;
    c.fillStyle = `rgba(36,22,18,${(0.25 + random() * 0.4).toFixed(2)})`;
    c.beginPath();
    c.ellipse(random() * 256, random() * 256, r, r * (0.4 + random() * 0.5), random() * TAU, 0, TAU);
    c.fill();
  }
  const map = texture(made, true, true);
  map.offset.set(0.5, 0.5);
  return map;
}

/** Fire seen through a furnace mouth. It repeats upward, so it can climb. */
export function fireTexture(kit: Kit): THREE.Texture {
  const random = makeRandom(77);
  const made = sheet(kit, 128, 256, '#d2500f');
  const c = made.ctx;
  for (let i = 0; i < 130; i += 1) {
    const x = random() * 128;
    const y = random() * 256;
    const w = 5 + random() * 12;
    const l = 24 + random() * 60;
    const tone = random();
    c.fillStyle = tone < 0.4 ? 'rgba(120,26,4,0.35)' : tone < 0.8 ? 'rgba(255,150,40,0.35)' : 'rgba(255,232,150,0.4)';
    for (const oy of [-256, 0, 256]) for (const ox of [-128, 0, 128]) { c.beginPath(); c.ellipse(x + ox, y + oy, w, l, 0, 0, TAU); c.fill(); }
  }
  return texture(made, true, true);
}

/** Cold daylight through a turning roof fan, as it falls on the floor. */
export function fanTexture(kit: Kit): THREE.Texture {
  const made = sheet(kit, 256, 256, '#000000');
  const c = made.ctx;
  const g = c.createRadialGradient(128, 128, 0, 128, 128, 126);
  g.addColorStop(0, '#d8d8d8');
  g.addColorStop(0.72, '#a0a0a0');
  g.addColorStop(1, '#000000');
  c.fillStyle = g;
  c.fillRect(0, 0, 256, 256);
  c.lineCap = 'round';
  // The blades block the light. Drawn a few times, wide to narrow, for a soft edge.
  for (let soft = 0; soft < 5; soft += 1) {
    c.fillStyle = 'rgba(0,0,0,0.42)';
    for (let i = 0; i < 5; i += 1) {
      const a = (i / 5) * TAU;
      const half = 0.36 - soft * 0.035;
      c.beginPath(); c.moveTo(128, 128); c.arc(128, 128, 128, a - half, a + half); c.fill();
    }
    c.beginPath(); c.arc(128, 128, 30 - soft * 2.5, 0, TAU); c.fill();
  }
  return texture(made, true, false);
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
  blob(5, 15, 6, 4.5, 2.2, 2.7, 3.7, THREE.FrontSide);
  const generator = new THREE.PMREMGenerator(kit.renderer);
  const made = generator.fromScene(scene, 0.05).texture;
  generator.dispose();
  return made;
}

/** A ragged puff of smoke. */
export function puffTexture(kit: Kit): THREE.Texture {
  const random = makeRandom(44);
  const made = sheet(kit, 128, 128, '#000000');
  const c = made.ctx;
  for (let i = 0; i < 46; i += 1) {
    const a = random() * TAU;
    const d = Math.sqrt(random()) * 34;
    const r = 10 + random() * 20;
    const x = 64 + Math.cos(a) * d;
    const y = 64 + Math.sin(a) * d;
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(255,255,255,0.2)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g;
    c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // Nothing may reach the edge of the sheet.
  const fade = c.createRadialGradient(64, 64, 34, 64, 64, 63);
  fade.addColorStop(0, 'rgba(0,0,0,0)');
  fade.addColorStop(1, 'rgba(0,0,0,1)');
  c.fillStyle = fade;
  c.fillRect(0, 0, 128, 128);
  return texture(made, false, false);
}
