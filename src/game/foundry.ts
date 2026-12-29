// The foundry: the casting floor, the four moulds, and the hall around them.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { Batch } from './batch';
import { buildMachines } from './machines';
import { METALS, TAU, atX, atZ, flatBand, lump, outline, vivid } from './metals';
import { MOULD_RADIUS, MOULD_TOP } from './rules';
import { FLOOR_RADIUS, brickSurface, crustTexture, fanTexture, fireTexture, flagSurface, floorSurface, glowTexture, hallReflections, hotTexture, makeRandom, plateSurface, type Surface } from './textures';

export interface Foundry {
  /** Brushed plate, shared with the smith and his shield. */
  plate: Surface;
  /** Hot metal, brightest in the middle, shared with the ingots. */
  hot: THREE.Texture;
  /** Cracks with heat in them, shared with the slag. */
  crust: THREE.Texture;
  /** A mould takes an ingot of its own metal, or spits one out. */
  flash(mould: number, good: boolean): void;
  /** The trip hammers come down. */
  blow(): void;
  /** Empties the moulds for a new run. */
  clear(): void;
  /** The floor lights go red for a moment. */
  alarm(): void;
  /** The speed went up: the furnaces and the melt flare. */
  surge(): void;
  /** facing: the mould the smith faces, or -1. heat: 0 to 1, how hot the hall runs. */
  update(dt: number, facing: number, heat: number): void;
}

interface Mould { band: THREE.MeshStandardMaterial; pool: THREE.MeshStandardMaterial; lane: THREE.MeshBasicMaterial; top: THREE.Group; surface: THREE.Mesh; glow: number; shake: number; lit: number; level: number }

const GROUND = -0.3;

/** A box whose bricks are the size of bricks on every side. */
function brickBox(width: number, height: number, depth: number): THREE.BufferGeometry {
  const box = new THREE.BoxGeometry(width, height, depth);
  const { uv, normal } = box.attributes;
  for (let i = 0; i < uv.count; i += 1) {
    const wide = Math.abs(normal.getX(i)) > 0.5 ? depth : width;
    const tall = Math.abs(normal.getY(i)) > 0.5 ? depth : height;
    uv.setXY(i, uv.getX(i) * wide * 0.5, uv.getY(i) * tall * 0.5);
  }
  return box;
}

/** struck: called where a trip hammer lands, for its sparks. */
export function buildFoundry(kit: Kit, scene: THREE.Scene, struck: (x: number, y: number, z: number) => void): Foundry {
  scene.background = new THREE.Color(0x0b0807);
  scene.environment = hallReflections(kit);
  scene.environmentIntensity = 0.6;

  const plate = plateSurface(kit);
  const brick = brickSurface(kit);
  const flag = flagSurface(kit);
  const floor = floorSurface(kit);
  const crust = crustTexture(kit);
  const glow = glowTexture(kit);
  const hot = hotTexture(kit);
  const metalOf = (color: number, metalness: number, roughness: number): THREE.MeshStandardMaterial =>
    new THREE.MeshStandardMaterial({ color, map: plate.map, bumpMap: plate.bump, bumpScale: 1.1, metalness, roughness });
  const iron = metalOf(0x7d746f, 0.72, 0.42);
  const dark = metalOf(0x4a413d, 0.55, 0.6);
  const walls = new THREE.MeshStandardMaterial({ color: 0xc0a898, map: brick.map, bumpMap: brick.bump, bumpScale: 3, metalness: 0, roughness: 0.95 });
  const flags = new THREE.MeshStandardMaterial({ color: 0xcfc6c2, map: flag.map, bumpMap: flag.bump, bumpScale: 3.2, metalness: 0.05, roughness: 0.78 });
  const melt = new THREE.MeshStandardMaterial({ color: 0x24110a, emissive: 0xff6a24, emissiveMap: crust, emissiveIntensity: 1, roughness: 0.7, bumpMap: crust, bumpScale: -2.5 });
  const billets = new THREE.MeshStandardMaterial({ color: 0x3a1a0c, emissive: 0xff5a14, emissiveMap: hot, emissiveIntensity: 1.25, roughness: 0.6, bumpMap: plate.bump });
  // Everything that never moves is gathered here and drawn as one mesh for each material.
  const still = new Batch();
  // The dark patch under whatever stands on the ground, which is all the shadow there is at low quality.
  const shade = new Batch();
  const patch = new THREE.MeshBasicMaterial({ color: 0x000000, alphaMap: glow, transparent: true, opacity: 0.9, depthWrite: false });
  const ground = (x: number, z: number, width: number, depth = width, y = GROUND + 0.012, turned = 0): void =>
    shade.add(new THREE.PlaneGeometry(width, depth).rotateX(-Math.PI / 2), patch, x, y, z, turned);

  const add = (geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number, parent: THREE.Object3D = scene, cast = true): THREE.Mesh => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = cast;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };

  // ---- the floor -----------------------------------------------------------
  // Polished enough to mirror the metal: the ingots are drawn a second time below it (ingots.ts) and show through.
  const top = new THREE.MeshStandardMaterial({ map: floor.map, bumpMap: floor.bump, bumpScale: 2.2, metalness: 0.3, roughness: 0.44, transparent: true, opacity: 0.84 });
  const disc = add(new THREE.CircleGeometry(FLOOR_RADIUS, 72), top, 0, 0, 0, scene, false);
  disc.rotation.x = -Math.PI / 2;
  still.add(new THREE.CylinderGeometry(FLOOR_RADIUS + 0.12, FLOOR_RADIUS + 0.3, 0.5, 72, 1, true), iron, 0, -0.26, 0);
  still.add(new THREE.TorusGeometry(FLOOR_RADIUS + 0.04, 0.09, 10, 96).rotateX(Math.PI / 2), iron, 0, 0.02, 0);
  // A moat of melt around the platform. Its sheet is wrapped round the ring, so it can flow.
  const river = new THREE.RingGeometry(FLOOR_RADIUS + 0.2, FLOOR_RADIUS + 1.05, 96, 3);
  for (let i = 0; i < river.attributes.uv.count; i += 1) {
    const row = Math.floor(i / 97);
    river.attributes.uv.setXY(i, ((i % 97) / 96) * 14, (row / 3) * 0.3);
  }
  const moat = add(river, melt, 0, -0.5, 0, scene, false);
  moat.rotation.x = -Math.PI / 2;
  // Its light on the hall floor and up the side of the platform.
  const wash = new THREE.RingGeometry(FLOOR_RADIUS + 0.9, FLOOR_RADIUS + 5.4, 72, 6);
  const washAt = wash.attributes.position;
  const washTint = new Float32Array(washAt.count * 3);
  for (let i = 0; i < washAt.count; i += 1) {
    const far = (Math.hypot(washAt.getX(i), washAt.getY(i)) - FLOOR_RADIUS - 0.9) / 4.5;
    const left = Math.pow(Math.max(0, 1 - far), 2.4);
    washTint[i * 3] = left; washTint[i * 3 + 1] = left * 0.27; washTint[i * 3 + 2] = left * 0.05;
  }
  wash.setAttribute('color', new THREE.BufferAttribute(washTint, 3));
  const washing = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false });
  const washed = add(wash, washing, 0, GROUND + 0.02, 0, scene, false);
  washed.rotation.x = -Math.PI / 2;
  washed.renderOrder = 1;
  const hallFloor = new THREE.RingGeometry(FLOOR_RADIUS + 1, 60, 64, 1);
  const hallUv = hallFloor.attributes.uv;
  for (let i = 0; i < hallUv.count; i += 1) hallUv.setXY(i, hallUv.getX(i) * 13.3, hallUv.getY(i) * 13.3);
  const stones = add(hallFloor, flags, 0, GROUND, 0, scene, false);
  stones.rotation.x = -Math.PI / 2;
  still.add(new THREE.TorusGeometry(FLOOR_RADIUS + 1.1, 0.13, 8, 96).rotateX(Math.PI / 2), dark, 0, -0.26, 0);
  ground(0, 0, 1.9, 1.9, 0.011);

  // ---- the moulds ----------------------------------------------------------
  const moulds: Mould[] = METALS.map((metal, index) => {
    const group = new THREE.Group();
    group.position.set(atX(metal.angle, MOULD_RADIUS), 0, atZ(metal.angle, MOULD_RADIUS));
    scene.add(group);
    group.updateMatrix();
    ground(group.position.x, group.position.z, 4.1, 4.1, 0.011);
    // A cast block with a plinth, a lip and a clamp on every second side.
    still.add(new THREE.CylinderGeometry(1.24, 1.32, 0.14, 8), dark, 0, 0.07, 0, Math.PI / 8, group.matrix);
    still.add(new THREE.CylinderGeometry(1.06, 1.2, MOULD_TOP - 0.2, 8), dark, 0, (MOULD_TOP - 0.2) / 2 + 0.1, 0, Math.PI / 8, group.matrix);
    still.add(new THREE.CylinderGeometry(1.1, 1.14, 0.12, 8), dark, 0, MOULD_TOP - 0.14, 0, Math.PI / 8, group.matrix);
    for (let i = 0; i < 8; i += 1) {
      const a = (i / 8) * TAU;
      if (i % 2 === 1) still.add(new THREE.BoxGeometry(0.34, 0.5, 0.16), iron, Math.sin(a) * 1.12, 0.32, Math.cos(a) * 1.12, a, group.matrix);
      still.add(new THREE.CylinderGeometry(0.07, 0.07, 0.1, 6), iron, Math.sin(a) * 0.98, MOULD_TOP - 0.06, Math.cos(a) * 0.98, 0, group.matrix);
    }
    const head = new THREE.Group();
    group.add(head);
    // The cavity has the outline of its ingot: a raised rim around a pool of the same colour.
    const rimShape = outline(index, 0.82);
    rimShape.holes.push(new THREE.Path(outline(index, 0.62).getPoints(24).reverse()));
    const band = new THREE.MeshStandardMaterial({ map: plate.map, bumpMap: plate.bump, emissiveMap: hot, metalness: 0.45, roughness: 0.34 });
    band.color.setRGB(metal.r * 0.55 + 0.03, metal.g * 0.55 + 0.03, metal.b * 0.55 + 0.03);
    band.emissive.setRGB(metal.r, metal.g, metal.b);
    add(new THREE.ExtrudeGeometry(rimShape, { depth: 0.16, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2, curveSegments: 24 }).rotateX(-Math.PI / 2), band, 0, MOULD_TOP - 0.1, 0, head);
    const pool = new THREE.MeshStandardMaterial({ color: 0x0c0908, emissiveMap: hot, bumpMap: plate.bump, bumpScale: 2, roughness: 0.35, metalness: 0.2 });
    pool.emissive.setRGB(metal.r, metal.g, metal.b);
    const surface = add(new THREE.ShapeGeometry(outline(index, 0.66), 24), pool, 0, MOULD_TOP - 0.06, 0, head, false);
    surface.rotation.x = -Math.PI / 2;
    // The lane lights up when the smith faces this mould.
    const lane = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    lane.color.setRGB(metal.r, metal.g, metal.b);
    const wedge = add(new THREE.RingGeometry(2.6, MOULD_RADIUS - 1.2, 24, 1, Math.PI / 2 - metal.angle - 0.24, 0.48), lane, 0, 0.012, 0, scene, false);
    wedge.rotation.x = -Math.PI / 2;
    wedge.renderOrder = 2;
    const halo = add(flatBand(index, 1.5, 0.93), lane, group.position.x, 0.014, group.position.z, scene, false);
    halo.renderOrder = 2;
    return { band, pool, lane, top: head, surface, glow: 0, shake: 0, lit: 0, level: 0 };
  });

  // ---- the hall ------------------------------------------------------------
  const random = makeRandom(5);
  const flames: THREE.MeshStandardMaterial[] = [];
  const fires: THREE.Texture[] = [];
  const fireMap = fireTexture(kit);
  const embers = new THREE.MeshBasicMaterial({ color: 0xff6a20, map: glow, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false });
  const furnace = (angle: number, distance: number, scale: number): void => {
    const root = new THREE.Object3D();
    root.position.set(atX(angle, distance), GROUND, atZ(angle, distance));
    root.rotation.y = -angle;
    root.scale.setScalar(scale);
    root.updateMatrix();
    const at = root.matrix;
    ground(root.position.x, root.position.z, 7.2 * scale, 5.4 * scale, GROUND + 0.012, -angle);
    still.add(brickBox(3.6, 3.2, 2.2), walls, 0, 1.6, 0, 0, at);
    still.add(new THREE.BoxGeometry(4, 0.35, 2.6), dark, 0, 3.3, 0, 0, at);
    still.add(new THREE.CylinderGeometry(0.55, 0.75, 4, 12), dark, 0, 5.2, -0.3, 0, at);
    for (const y of [4.2, 5.8]) still.add(new THREE.TorusGeometry(0.68, 0.07, 6, 18).rotateX(Math.PI / 2), iron, 0, y, -0.3, 0, at);
    const mouth = new THREE.Shape();
    mouth.moveTo(-0.95, 0.35); mouth.lineTo(0.95, 0.35); mouth.lineTo(0.95, 1.3);
    mouth.absarc(0, 1.3, 0.95, 0, Math.PI, false);
    mouth.closePath();
    const map = fireMap.clone();
    map.repeat.set(0.45, 0.4);
    map.offset.set(random(), random());
    fires.push(map);
    const fire = new THREE.MeshStandardMaterial({ color: 0x140805, emissive: 0xff8a3c, emissiveMap: map, emissiveIntensity: 1.8, roughness: 0.9, bumpMap: brick.bump });
    flames.push(fire);
    const opening = add(new THREE.ShapeGeometry(mouth, 16), fire, 0, 0, 1.12, scene, false);
    opening.geometry.translate(0, 0, 1.12).applyMatrix4(at);
    opening.position.set(0, 0, 0);
    still.add(new THREE.TorusGeometry(1.05, 0.14, 8, 20, Math.PI).scale(1, 1, 1.4), iron, 0, 1.3, 1.14, 0, at);
    for (const x of [-1.05, 1.05]) still.add(new THREE.BoxGeometry(0.28, 1.3, 0.34), iron, x, 0.65, 1.14, 0, at);
    // Bars across the lower half of the mouth.
    for (const x of [-0.6, -0.2, 0.2, 0.6]) still.add(new THREE.CylinderGeometry(0.045, 0.045, 0.85, 6), dark, x, 0.75, 1.2, 0, at);
    // Its light on the floor in front of it.
    const spill = add(new THREE.PlaneGeometry(4.4 * scale, 4.4 * scale).rotateX(-Math.PI / 2), embers, atX(angle, distance - 2.3 * scale), GROUND + 0.022, atZ(angle, distance - 2.3 * scale), scene, false);
    spill.renderOrder = 1;
  };
  furnace(0, 10.8, 1.15);
  furnace(-0.62, 12, 1);
  furnace(0.62, 12, 1);
  furnace(-1.5, 13, 1);
  furnace(1.5, 13, 1);
  // Columns, with a pipe run between them.
  for (const angle of [-1.08, -0.31, 0.31, 1.08]) {
    const x = atX(angle, 10.6);
    const z = atZ(angle, 10.6);
    ground(x, z, 2.9);
    still.add(new THREE.CylinderGeometry(0.34, 0.4, 8, 12), iron, x, 3.6, z);
    still.add(new THREE.CylinderGeometry(0.62, 0.7, 0.5, 12), dark, x, -0.05, z);
    for (const y of [1.6, 3.4]) still.add(new THREE.CylinderGeometry(0.44, 0.44, 0.16, 12), dark, x, y, z);
  }
  for (const height of [2.6, 3.1]) still.add(new THREE.TorusGeometry(10.6, 0.13, 8, 48, 2.5).rotateZ(Math.PI / 2 - 1.25).rotateX(-Math.PI / 2), dark, 0, height, 0);
  // Stacks of cold ingots, barrels and coal on the hall floor.
  for (const [angle, distance] of [[-0.95, 9.2], [0.95, 9.2], [-2.7, 11.3], [2.7, 11.3]]) {
    const x = atX(angle, distance);
    const z = atZ(angle, distance);
    ground(x, z, 2.7);
    for (let i = 0; i < 12; i += 1) {
      const level = Math.floor(i / 3);
      const off = ((i % 3) - 1) * 0.42;
      const across = level % 2 === 0;
      // Short of the full length, with sloping ends: a cast bar, not a plank.
      still.add(new THREE.CylinderGeometry(0.2, 0.27, 0.9, 4, 1).rotateY(Math.PI / 4).rotateZ(Math.PI / 2).scale(1, 0.62, 1), iron, x + (across ? 0 : off), -0.17 + level * 0.25, z + (across ? off : 0), (across ? 0 : Math.PI / 2) + (random() - 0.5) * 0.12);
    }
  }
  for (const [angle, distance] of [[-1.25, 9.1], [-1.33, 9.6], [1.27, 9.3], [2.88, 9.5], [-2.98, 9.3], [-2.86, 9.9], [1.72, 9.2]]) {
    const x = atX(angle, distance);
    const z = atZ(angle, distance);
    ground(x, z, 1.7);
    still.add(new THREE.CylinderGeometry(0.36, 0.36, 0.9, 16), dark, x, 0.15, z);
    still.add(new THREE.CylinderGeometry(0.3, 0.3, 0.03, 16), iron, x, 0.61, z);
    for (const y of [-0.1, 0.4]) still.add(new THREE.TorusGeometry(0.37, 0.03, 6, 20).rotateX(Math.PI / 2), iron, x, y, z);
  }
  for (const [x, z, size] of [[-9.6, -1.4, 1.5], [10, 2, 1.3], [1.2, 16, 1.9], [-2.6, 15.6, 1.4]]) {
    ground(x, z, size * 2.6);
    for (let i = 0; i < 26; i += 1) {
      const a = random() * TAU;
      const d = Math.sqrt(random()) * size * 0.6;
      still.add(lump(0.16 + random() * 0.16), dark, x + Math.cos(a) * d, GROUND + 0.08 + (size * 0.6 - d) * 0.6, z + Math.sin(a) * d, a);
    }
  }
  const machines = buildMachines(kit, scene, still, { iron, dark, hot: billets }, struck);
  for (const side of [-1, 1]) ground(atX(side * 2.2, 10.1), atZ(side * 2.2, 10.1), 6.4, 3.4, GROUND + 0.012, side * 0.32);
  // Chains that sway from the roof.
  const place = new THREE.Object3D();
  const chains: THREE.Group[] = [];
  for (const angle of [-0.8, 0.8, -1.7, 1.7]) {
    const chain = new THREE.Group();
    chain.position.set(atX(angle, 9.6), 7.5, atZ(angle, 9.6));
    scene.add(chain);
    const links = new THREE.InstancedMesh(new THREE.TorusGeometry(0.1, 0.03, 6, 10), iron, 26);
    for (let i = 0; i < 26; i += 1) {
      place.position.set(0, -i * 0.17, 0);
      place.rotation.set(0, (i % 2) * (Math.PI / 2), 0);
      place.updateMatrix();
      links.setMatrixAt(i, place.matrix);
    }
    chain.add(links);
    const hook = add(new THREE.TorusGeometry(0.22, 0.05, 8, 16, 4.2), iron, 0, -4.7, 0, chain);
    hook.rotation.z = 2.6;
    chains.push(chain);
  }
  still.build(scene);
  for (const mesh of shade.build(scene, false)) mesh.renderOrder = 1;

  // Cold daylight through the roof fans, turning on the hall floor.
  const day = new THREE.MeshBasicMaterial({ color: 0x5b84c4, map: fanTexture(kit), transparent: true, opacity: 0.34, blending: THREE.AdditiveBlending, depthWrite: false });
  const fans = [[-10.4, 1.6, 4.6], [10.6, -1.6, 4.6], [1.6, 11, 4]].map(([x, z, size]) => {
    const fan = add(new THREE.PlaneGeometry(size, size).rotateX(-Math.PI / 2), day, x, GROUND + 0.024, z, scene, false);
    fan.renderOrder = 1;
    return fan;
  });

  // ---- light ---------------------------------------------------------------
  // One lamp hangs over the casting floor and leaves the hall to the fires; a cold window fills the shadows.
  scene.add(new THREE.HemisphereLight(0x9db0de, 0x5a2c16, 1.9));
  const cold = new THREE.DirectionalLight(0x86a6ee, 1.5);
  cold.position.set(9, 9, 7);
  scene.add(cold);
  // It is as bright at the roof as at the floor, or a high ingot would bleach.
  const key = new THREE.SpotLight(0xffe2c2, 5, 0, 0.76, 0.85, 0);
  key.position.set(-2.4, 15, 2.8);
  key.castShadow = true;
  const shadowSize = kit.quality === 'high' ? 2048 : 1024;
  key.shadow.mapSize.set(shadowSize, shadowSize);
  key.shadow.camera.near = 6; key.shadow.camera.far = 24;
  key.shadow.bias = -0.0008;
  key.shadow.normalBias = 0.03;
  key.shadow.radius = 2.5;
  scene.add(key);
  const fireLight = new THREE.PointLight(0xff7a30, 60, 22, 1.8);
  fireLight.position.set(0, 2.2, -8.4);
  scene.add(fireLight);
  const pourLight = new THREE.PointLight(0xffffff, 0, 9, 1.8);
  scene.add(pourLight);

  let time = 0;
  let alarm = 0;
  let surge = 0;
  const warm = new THREE.Color(0xff7a30);
  const red = new THREE.Color(0xff1405);
  return {
    plate,
    hot,
    crust,
    flash(index, good) {
      const mould = moulds[index];
      const metal = METALS[index];
      mould.glow = good ? 1 : 0;
      mould.shake = good ? 0.4 : 1;
      if (!good) return;
      mould.level = Math.min(1, mould.level + 0.22);
      pourLight.color.setRGB(metal.r, metal.g, metal.b);
      pourLight.position.set(atX(metal.angle, MOULD_RADIUS), 1.7, atZ(metal.angle, MOULD_RADIUS));
      pourLight.intensity = 24;
    },
    blow() { machines.blow(); },
    clear() { for (const mould of moulds) { mould.level = 0; mould.glow = 0; } },
    alarm() { alarm = 1; },
    surge() { surge = 1; },
    update(dt, facing, heat) {
      time += dt;
      const flicker = 0.92 + Math.sin(time * 11) * 0.05 + Math.sin(time * 23.7) * 0.04;
      alarm = Math.max(0, alarm - dt * 1.5);
      surge = Math.max(0, surge - dt * 0.8);
      const flare = kit.reducedMotion ? 0 : surge * surge;
      fireLight.color.copy(warm).lerp(red, alarm);
      fireLight.intensity = (55 + heat * 60 + alarm * 90 + flare * 130) * flicker;
      pourLight.intensity *= Math.exp(-dt * 7);
      melt.emissiveIntensity = (1.1 + heat * 1.3 + alarm * 1.6 + flare * 1.8) * flicker;
      crust.offset.x += dt * (0.012 + heat * 0.03);
      billets.emissiveIntensity = 1.2 * flicker;
      washing.opacity = Math.min(0.5, (0.17 + heat * 0.1 + alarm * 0.12 + flare * 0.16) * flicker);
      embers.opacity = Math.min(0.6, (0.28 + flare * 0.2) * flicker);
      machines.update(dt);
      if (!kit.reducedMotion) for (const fan of fans) fan.rotation.y += dt * 0.5;
      fires.forEach((map, i) => { map.offset.y -= dt * (0.32 + i * 0.03 + heat * 0.2); });
      flames.forEach((fire, i) => { fire.emissiveIntensity = 1.1 + heat * 0.7 + flare * 2 + Math.sin(time * (9 + i * 1.7) + i) * 0.16; });
      chains.forEach((chain, i) => { chain.rotation.z = Math.sin(time * 0.7 + i * 1.9) * 0.05; chain.rotation.x = Math.sin(time * 0.53 + i) * 0.04; });
      moulds.forEach((mould, i) => {
        mould.glow *= Math.exp(-dt * 2.6);
        mould.shake = Math.max(0, mould.shake - dt * 3);
        const aimed = i === facing ? 1 : 0;
        mould.lit += (aimed - mould.lit) * Math.min(1, dt * 18);
        const clear = vivid(METALS[i]);
        mould.band.emissiveIntensity = (0.56 + mould.lit * 0.6 + mould.glow * 0.7) * clear;
        // The pool rises with every pour, and cools and sinks between them.
        mould.level = Math.max(0, mould.level - dt * 0.035);
        mould.surface.position.y = MOULD_TOP - 0.06 + mould.level * 0.07;
        mould.pool.emissiveIntensity = (0.1 + mould.level * 0.4 + mould.lit * 0.1 + mould.glow * 1.15) * clear;
        mould.lane.opacity = mould.lit * 0.42 + mould.glow * 0.25;
        mould.top.position.y = kit.reducedMotion ? 0 : Math.abs(Math.sin(mould.shake * 14)) * mould.shake * 0.12;
      });
    },
  };
}
