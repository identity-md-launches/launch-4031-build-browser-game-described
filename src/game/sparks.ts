// Sparks: one pool of hot streaks that fly, fall and bounce, in one draw call,
// and the embers that drift through the hall.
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
varying vec4 vColor;
varying vec2 vAt;
void main() {
  float across = 1.0 - abs(vAt.x * 2.0 - 1.0);
  float along = smoothstep(0.0, 0.7, vAt.y) * smoothstep(1.0, 0.85, vAt.y);
  gl_FragColor = vec4(vColor.rgb * across * along * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

interface Spark { x: number; y: number; z: number; vx: number; vy: number; vz: number; life: number; full: number; size: number; r: number; g: number; b: number; fall: number }

export class Sparks {
  readonly mesh: THREE.Mesh;
  private readonly live: Spark[] = [];
  private readonly spare: Spark[] = [];
  private readonly at: THREE.BufferAttribute;
  private readonly tint: THREE.BufferAttribute;
  private readonly geometry = new THREE.BufferGeometry();
  /** How many may be in the air at once. */
  limit: number;
  private embers = 0;
  private readonly tail = new THREE.Vector3();
  private readonly side = new THREE.Vector3();
  private readonly eye = new THREE.Vector3();

  constructor(capacity: number) {
    this.limit = capacity;
    const corners = new Float32Array(capacity * 8);
    const index: number[] = [];
    for (let i = 0; i < capacity; i += 1) {
      corners.set([0, 0, 1, 0, 0, 1, 1, 1], i * 8);
      const v = i * 4;
      index.push(v, v + 1, v + 2, v + 2, v + 1, v + 3);
    }
    this.at = new THREE.BufferAttribute(new Float32Array(capacity * 12), 3).setUsage(THREE.DynamicDrawUsage);
    this.tint = new THREE.BufferAttribute(new Float32Array(capacity * 16), 4).setUsage(THREE.DynamicDrawUsage);
    this.geometry.setAttribute('position', this.at);
    this.geometry.setAttribute('aColor', this.tint);
    this.geometry.setAttribute('uv', new THREE.BufferAttribute(corners, 2));
    this.geometry.setIndex(index);
    this.geometry.setDrawRange(0, 0);
    this.mesh = new THREE.Mesh(this.geometry, new THREE.ShaderMaterial({
      vertexShader: VERTEX, fragmentShader: FRAGMENT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    }));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 6;
  }

  private emit(x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number, size: number, r: number, g: number, b: number, fall: number): void {
    if (this.live.length >= this.limit) return;
    const s = this.spare.pop() ?? { x, y, z, vx, vy, vz, life, full: life, size, r, g, b, fall };
    s.x = x; s.y = y; s.z = z; s.vx = vx; s.vy = vy; s.vz = vz;
    s.life = life; s.full = life; s.size = size; s.r = r; s.g = g; s.b = b; s.fall = fall;
    this.live.push(s);
  }

  /** A burst from a point, thrown mostly along (dx, dz) when that is not zero. White hot at first, then the metal's colour. */
  burst(x: number, y: number, z: number, amount: number, speed: number, dx: number, dz: number, r: number, g: number, b: number): void {
    for (let i = 0; i < amount; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const v = speed * (0.25 + Math.random() * 0.85);
      const white = Math.random() < 0.35 ? 0.7 : 0.12;
      this.emit(x, y, z,
        (Math.cos(a) * 0.75 + dx * 1.1) * v, (0.25 + Math.random() * 0.95) * v * 0.8, (Math.sin(a) * 0.75 + dz * 1.1) * v,
        0.25 + Math.random() * 0.5, 0.024 + Math.random() * 0.026, (r + white) * 2.4, (g + white * 0.8) * 2.4, (b + white * 0.55) * 2.4, 13);
    }
  }

  clear(): void {
    while (this.live.length > 0) { const s = this.live.pop(); if (s) this.spare.push(s); }
  }

  update(dt: number, camera: THREE.Camera, heat: number): void {
    this.embers += dt * (5 + heat * 16);
    while (this.embers > 1) {
      this.embers -= 1;
      const a = Math.random() * Math.PI * 2;
      const d = 7.3 + Math.random() * 0.7;
      this.emit(Math.sin(a) * d, -0.4, Math.cos(a) * d, (Math.random() - 0.5) * 0.7, 0.8 + Math.random() * 1.2, (Math.random() - 0.5) * 0.7, 1.4 + Math.random() * 1.6, 0.035, 2.2, 0.75, 0.15, -0.25);
    }
    camera.getWorldPosition(this.eye);
    const p = this.at.array as Float32Array;
    const c = this.tint.array as Float32Array;
    for (let i = this.live.length - 1; i >= 0; i -= 1) {
      const s = this.live[i];
      s.life -= dt;
      if (s.life > 0) continue;
      this.spare.push(s);
      const last = this.live.pop();
      if (last && last !== s) this.live[i] = last;
    }
    this.live.forEach((s, i) => {
      s.vy -= s.fall * dt;
      s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt;
      if (s.fall > 0 && s.y < 0.03 && s.vy < 0) { s.y = 0.03; s.vy *= -0.42; s.vx *= 0.7; s.vz *= 0.7; }
      // A streak from where it was a moment ago to where it is, as wide as its size and turned to the camera.
      this.tail.set(s.vx, s.vy, s.vz);
      const pace = this.tail.length() || 1;
      const reach = Math.min(0.7, s.size + pace * 0.055) / pace;
      this.side.set(this.eye.x - s.x, this.eye.y - s.y, this.eye.z - s.z).cross(this.tail).normalize().multiplyScalar(s.size);
      const bx = s.x - s.vx * reach;
      const by = s.y - s.vy * reach;
      const bz = s.z - s.vz * reach;
      const o = i * 12;
      p[o] = bx - this.side.x; p[o + 1] = by - this.side.y; p[o + 2] = bz - this.side.z;
      p[o + 3] = bx + this.side.x; p[o + 4] = by + this.side.y; p[o + 5] = bz + this.side.z;
      p[o + 6] = s.x - this.side.x; p[o + 7] = s.y - this.side.y; p[o + 8] = s.z - this.side.z;
      p[o + 9] = s.x + this.side.x; p[o + 10] = s.y + this.side.y; p[o + 11] = s.z + this.side.z;
      const fade = Math.min(1, (s.life / s.full) * 1.8);
      for (let v = 0; v < 4; v += 1) {
        const k = i * 16 + v * 4;
        c[k] = s.r; c[k + 1] = s.g; c[k + 2] = s.b; c[k + 3] = fade;
      }
    });
    this.geometry.setDrawRange(0, this.live.length * 6);
    this.at.needsUpdate = true;
    this.tint.needsUpdate = true;
  }
}
