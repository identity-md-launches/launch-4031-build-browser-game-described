// Joins what never moves into one mesh for each material, so the hall costs a handful of draws.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export class Batch {
  private readonly parts = new Map<THREE.Material, THREE.BufferGeometry[]>();
  private readonly at = new THREE.Object3D();

  /** Adds a part, placed in the space of `within` when that is given. */
  add(geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number, turn = 0, within?: THREE.Matrix4): void {
    const part = geometry.index ? geometry.toNonIndexed() : geometry;
    this.at.position.set(x, y, z);
    this.at.rotation.y = turn;
    this.at.updateMatrix();
    part.applyMatrix4(this.at.matrix);
    if (within) part.applyMatrix4(within);
    const list = this.parts.get(material);
    if (list) list.push(part); else this.parts.set(material, [part]);
  }

  /** Makes the meshes. They cast and take shadows unless told not to. */
  build(scene: THREE.Object3D, shadows = true): THREE.Mesh[] {
    const made: THREE.Mesh[] = [];
    this.parts.forEach((parts, material) => {
      const mesh = new THREE.Mesh(mergeGeometries(parts), material);
      mesh.castShadow = shadows;
      mesh.receiveShadow = shadows;
      scene.add(mesh);
      made.push(mesh);
    });
    this.parts.clear();
    return made;
  }
}
