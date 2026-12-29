// The four metals. Each has a colour, a shape and a mould, so an ingot can be
// told from the others by its outline as well as by its colour.
//
// Directions in this game are angles in radians around the smith: 0 is up the
// screen (away from the camera) and they grow clockwise, so 90 degrees is right.
import * as THREE from 'three';

export interface Metal {
  name: string;
  /** Linear colour of the hot metal, used for light, sparks and glow. */
  r: number; g: number; b: number;
  /** The same colour for text on the HUD canvas. */
  css: string;
  /** Where its mould stands. */
  angle: number;
  /** Pitch of its clang, as a step on the scale in audio.ts. */
  note: number;
}

export const METALS: readonly Metal[] = [
  { name: 'Copper', r: 1, g: 0.27, b: 0.02, css: '#ff9a4a', angle: 0, note: 0 },
  { name: 'Cobalt', r: 0.04, g: 0.3, b: 1, css: '#74b4ff', angle: Math.PI / 2, note: 1 },
  { name: 'Jade', r: 0.05, g: 0.85, b: 0.2, css: '#6bea8c', angle: Math.PI, note: 2 },
  { name: 'Rose', r: 1, g: 0.05, b: 0.42, css: '#ff7fb4', angle: -Math.PI / 2, note: 3 },
];

/** Slag: no metal, no mould. Ash grey, with a little heat left in its cracks. */
export const SLAG = { r: 0.62, g: 0.6, b: 0.66, css: '#d5d2da' } as const;

/** How bright a metal may glow before the picture bleaches its colour: green needs less light than the rest. */
export const vivid = (metal: { r: number; g: number; b: number }): number => Math.min(1, 0.42 / (0.21 * metal.r + 0.72 * metal.g + 0.07 * metal.b));

export const TAU = Math.PI * 2;

/** The signed shortest turn from one angle to another, -PI to PI. */
export function turn(from: number, to: number): number {
  let d = (to - from) % TAU;
  if (d > Math.PI) d -= TAU;
  if (d < -Math.PI) d += TAU;
  return d;
}

export const atX = (angle: number, radius: number): number => Math.sin(angle) * radius;
export const atZ = (angle: number, radius: number): number => -Math.cos(angle) * radius;

/** The outline of a metal's ingot: disc, square, triangle, cross. */
export function outline(metal: number, size: number): THREE.Shape {
  const shape = new THREE.Shape();
  if (metal === 0) {
    shape.absarc(0, 0, size * 0.95, 0, TAU, false);
    return shape;
  }
  let points: Array<[number, number]>;
  if (metal === 1) points = [[-0.86, -0.86], [0.86, -0.86], [0.86, 0.86], [-0.86, 0.86]];
  else if (metal === 2) points = [[-1.08, -0.74], [1.08, -0.74], [0, 1.13]];
  else {
    const a = 0.36;
    points = [[-a, -1], [a, -1], [a, -a], [1, -a], [1, a], [a, a], [a, 1], [-a, 1], [-a, a], [-1, a], [-1, -a], [-a, -a]];
  }
  points.forEach(([x, y], i) => { if (i === 0) shape.moveTo(x * size, y * size); else shape.lineTo(x * size, y * size); });
  shape.closePath();
  return shape;
}

/** A band that follows the outline, lying flat on the floor and reading upright from the camera. */
export function flatBand(metal: number, size: number, inner: number): THREE.BufferGeometry {
  const shape = outline(metal, size);
  shape.holes.push(new THREE.Path(outline(metal, size * inner).getPoints(24).reverse()));
  return new THREE.ShapeGeometry(shape, 24).rotateX(-Math.PI / 2);
}

/** The mark of slag on the floor: a ring broken into eight, where every metal's is whole. */
export function brokenBand(size: number, inner: number): THREE.BufferGeometry {
  const shapes: THREE.Shape[] = [];
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * TAU;
    const shape = new THREE.Shape();
    shape.absarc(0, 0, size, a, a + TAU / 13, false);
    shape.absarc(0, 0, size * inner, a + TAU / 13, a, true);
    shape.closePath();
    shapes.push(shape);
  }
  return new THREE.ShapeGeometry(shapes, 8).rotateX(-Math.PI / 2);
}

/** A rough lump, the same every time. */
export function lump(size: number): THREE.BufferGeometry {
  const geometry = new THREE.IcosahedronGeometry(size, 1);
  const at = geometry.attributes.position;
  for (let i = 0; i < at.count; i += 1) {
    const x = at.getX(i);
    const y = at.getY(i);
    const z = at.getZ(i);
    const k = 1 + 0.24 * Math.sin(x * 11.3 + 1) * Math.cos(z * 9.1) + 0.14 * Math.sin(y * 17.7 + x * 5.3);
    at.setXYZ(i, x * k, y * k * 0.85, z * k);
  }
  geometry.computeVertexNormals();
  return geometry;
}
