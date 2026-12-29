// Smoke and steam: soft puffs that rise, spread and thin out, in one draw call. The hall
// makes a little all the time; a pour and a spill send up more.
import * as THREE from 'three';

const VERTEX = `
attribute vec4 aColor;
varying vec4 vColor;
varying vec2 vAt;
void main() {
  vColor = aColor;
  vAt = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;
const FRAGMENT = `
uniform sampler2D uPuff;
varying vec4 vColor;
varying vec2 vAt;
void main() {
  float puff = texture2D(uPuff, vAt).g;
  gl_FragColor = vec4(vColor.rgb * puff * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

interface Puff { x: number; y: number; z: number; vx: number; vy: number; vz: number; age: number; full: number; from: number; to: number; turn: number; roll: number; r: number; g: number; b: number; thick: number }

const POOL = 64;

export class Smoke {
  readonly mesh: THREE.Mesh;
  private readonly live: Puff[] = [];
  private readonly at = new THREE.BufferAttribute(new Float32Array(POOL * 12), 3).setUsage(THREE.DynamicDrawUsage);
  private readonly tint = new THREE.BufferAttribute(new Float32Array(POOL * 16), 4).setUsage(THREE.DynamicDrawUsage);
  private readonly geometry = new THREE.BufferGeometry();
  private readonly right = new THREE.Vector3();
  private readonly up = new THREE.Vector3();
  private readonly back = new THREE.Vector3();
  private due = 0;

  constructor(puff: THREE.Texture) {
    const uniforms = { uPuff: { value: puff } };
    const corners = new Float32Array(POOL * 8);
    const index: number[] = [];
    for (let i = 0; i < POOL; i += 1) {
      corners.set([0, 0, 1, 0, 0, 1, 1, 1], i * 8);
      const v = i * 4;
      index.push(v, v + 1, v + 2, v + 2, v + 1, v + 3);
    }
    this.geometry.setAttribute('position', this.at);
    this.geometry.setAttribute('aColor', this.tint);
    this.geometry.setAttribute('uv', new THREE.BufferAttribute(corners, 2));
    this.geometry.setIndex(index);
    this.geometry.setDrawRange(0, 0);
    this.mesh = new THREE.Mesh(this.geometry, new THREE.ShaderMaterial({
      uniforms, vertexShader: VERTEX, fragmentShader: FRAGMENT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 5;
  }

  private add(puff: Puff): void { if (this.live.length < POOL) this.live.push(puff); }

  /** Steam from a spot, tinted by what made it. */
  puff(x: number, y: number, z: number, amount: number, r: number, g: number, b: number): void {
    for (let i = 0; i < amount; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const out = 0.2 + Math.random() * 0.5;
      this.add({
        x: x + Math.cos(a) * 0.2, y, z: z + Math.sin(a) * 0.2, vx: Math.cos(a) * out, vy: 0.9 + Math.random() * 0.9, vz: Math.sin(a) * out,
        age: 0, full: 0.8 + Math.random() * 0.7, from: 0.5, to: 1.7 + Math.random() * 0.9, turn: a, roll: (Math.random() - 0.5) * 1.2,
        r: 0.35 + r * 0.6, g: 0.33 + g * 0.6, b: 0.33 + b * 0.6, thick: 0.2,
      });
    }
  }

  clear(): void { this.live.length = 0; }

  /** amount: how much smoke the hall itself makes, 0 to 1. */
  update(dt: number, camera: THREE.Camera, amount: number): void {
    this.due += dt * 4.5 * amount;
    while (this.due > 1) {
      this.due -= 1;
      // From the melt and the hall beyond it, never from the middle, where the metal has to be seen.
      const a = Math.random() * Math.PI * 2;
      const d = 7.6 + Math.random() * 3.6;
      this.add({
        x: Math.sin(a) * d, y: 0.1, z: Math.cos(a) * d, vx: 0.25 + (Math.random() - 0.5) * 0.3, vy: 0.35 + Math.random() * 0.4, vz: (Math.random() - 0.5) * 0.3,
        age: 0, full: 4 + Math.random() * 3, from: 1.6, to: 4.2 + Math.random() * 2, turn: a, roll: (Math.random() - 0.5) * 0.3, r: 0.62, g: 0.3, b: 0.17, thick: 0.13,
      });
    }
    camera.matrixWorld.extractBasis(this.right, this.up, this.back);
    const p = this.at.array as Float32Array;
    const c = this.tint.array as Float32Array;
    let kept = 0;
    for (const puff of this.live) {
      puff.age += dt;
      if (puff.age >= puff.full) continue;
      this.live[kept] = puff;
      const u = puff.age / puff.full;
      puff.x += puff.vx * dt; puff.y += puff.vy * dt; puff.z += puff.vz * dt;
      puff.turn += puff.roll * dt;
      const half = (puff.from + (puff.to - puff.from) * Math.sqrt(u)) / 2;
      const cos = Math.cos(puff.turn) * half;
      const sin = Math.sin(puff.turn) * half;
      const alpha = puff.thick * Math.min(1, u * 5) * (1 - u) * (1 - u);
      for (let v = 0; v < 4; v += 1) {
        const sx = v % 2 === 0 ? -1 : 1;
        const sy = v < 2 ? -1 : 1;
        const along = cos * sx - sin * sy;
        const over = sin * sx + cos * sy;
        const o = kept * 12 + v * 3;
        p[o] = puff.x + this.right.x * along + this.up.x * over;
        p[o + 1] = puff.y + this.right.y * along + this.up.y * over;
        p[o + 2] = puff.z + this.right.z * along + this.up.z * over;
        const k = kept * 16 + v * 4;
        c[k] = puff.r; c[k + 1] = puff.g; c[k + 2] = puff.b; c[k + 3] = alpha;
      }
      kept += 1;
    }
    this.live.length = kept;
    this.geometry.setDrawRange(0, kept * 6);
    this.at.needsUpdate = true;
    this.tint.needsUpdate = true;
  }
}
