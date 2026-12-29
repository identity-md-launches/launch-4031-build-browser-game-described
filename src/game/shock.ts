// Rings of light that run out along the floor from a hit, so every hit shows where it was.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

const POOL = 14;

interface Ring { mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>; age: number; lasts: number; from: number; to: number; strength: number }

export class Shocks {
  private readonly rings: Ring[] = [];
  private next = 0;

  constructor(private readonly kit: Kit, scene: THREE.Scene) {
    const band = new THREE.RingGeometry(0.86, 1, 64).rotateX(-Math.PI / 2);
    for (let i = 0; i < POOL; i += 1) {
      const material = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
      const mesh = new THREE.Mesh(band, material);
      mesh.visible = false;
      mesh.renderOrder = 4;
      scene.add(mesh);
      this.rings.push({ mesh, age: 0, lasts: 0, from: 0, to: 1, strength: 0 });
    }
  }

  /** A ring that grows, or shrinks, to a radius of `to`. A wide one is left out when the player asked for less motion. */
  go(x: number, y: number, z: number, from: number, to: number, lasts: number, strength: number, r: number, g: number, b: number): void {
    if (this.kit.reducedMotion && to > 2.2) return;
    const ring = this.rings[this.next];
    this.next = (this.next + 1) % POOL;
    ring.age = 0; ring.lasts = lasts; ring.from = from; ring.to = to; ring.strength = strength;
    ring.mesh.position.set(x, y, z);
    ring.mesh.material.color.setRGB(r, g, b);
    ring.mesh.visible = true;
  }

  clear(): void { for (const ring of this.rings) { ring.lasts = 0; ring.mesh.visible = false; } }

  update(dt: number): void {
    for (const ring of this.rings) {
      if (!ring.mesh.visible) continue;
      ring.age += dt;
      const u = ring.age / Math.max(0.01, ring.lasts);
      if (u >= 1) { ring.mesh.visible = false; continue; }
      const size = ring.from + (ring.to - ring.from) * (1 - (1 - u) * (1 - u));
      ring.mesh.scale.set(size, 1, size);
      ring.mesh.material.opacity = ring.strength * (1 - u) * (1 - u);
    }
  }
}
