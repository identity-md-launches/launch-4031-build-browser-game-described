// The foundry: the casting floor, the four moulds, and the hall around them.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { METALS, TAU, atX, atZ, flatBand, outline } from './metals';
import { MOULD_RADIUS, MOULD_TOP } from './rules';
import { FLOOR_RADIUS, brickSurface, crustTexture, floorSurface, hallReflections, makeRandom, plateSurface, type Surface } from './textures';

export interface Foundry {
  /** Brushed plate, shared with the smith and his shield. */
  plate: Surface;
  /** A mould takes an ingot of its own metal, or spits one out. */
  flash(mould: number, good: boolean): void;
  /** The floor lights go red for a moment. */
  alarm(): void;
  /** The speed went up: the furnaces and the melt flare. */
  surge(): void;
  /** facing: the mould the smith faces, or -1. heat: 0 to 1, how hot the hall runs. */
  update(dt: number, facing: number, heat: number): void;
}

interface Mould { band: THREE.MeshStandardMaterial; pool: THREE.MeshStandardMaterial; lane: THREE.MeshBasicMaterial; top: THREE.Group; glow: number; shake: number; lit: number }

export function buildFoundry(kit: Kit, scene: THREE.Scene): Foundry {
  scene.background = new THREE.Color(0x0b0807);
  scene.environment = hallReflections(kit);
  scene.environmentIntensity = 0.55;

  const plate = plateSurface(kit);
  const brick = brickSurface(kit);
  const floor = floorSurface(kit);
  const iron = new THREE.MeshStandardMaterial({ color: 0x4a4442, map: plate.map, bumpMap: plate.bump, bumpScale: 1.2, metalness: 0.75, roughness: 0.5 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x26211f, map: plate.map, bumpMap: plate.bump, bumpScale: 1.2, metalness: 0.6, roughness: 0.65 });
  const walls = new THREE.MeshStandardMaterial({ color: 0xb8a294, map: brick.map, bumpMap: brick.bump, bumpScale: 3, metalness: 0, roughness: 0.95 });
  const crust = crustTexture(kit);
  const melt = new THREE.MeshStandardMaterial({ color: 0x1c0d08, emissive: 0xff4a10, emissiveMap: crust, emissiveIntensity: 1, roughness: 0.75, bumpMap: crust, bumpScale: -2 });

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
  add(new THREE.CylinderGeometry(FLOOR_RADIUS + 0.12, FLOOR_RADIUS + 0.3, 0.5, 72, 1, true), iron, 0, -0.26, 0);
  const lip = add(new THREE.TorusGeometry(FLOOR_RADIUS + 0.04, 0.09, 10, 96), iron, 0, 0.02, 0);
  lip.rotation.x = Math.PI / 2;
  // Under the plates it is black, so what shows through is only the reflection.
  const under = add(new THREE.CircleGeometry(FLOOR_RADIUS, 48), new THREE.MeshBasicMaterial({ color: 0x050404 }), 0, -12, 0, scene, false);
  under.rotation.x = -Math.PI / 2;
  // A moat of melt around the platform, and the hall floor beyond it.
  const moat = add(new THREE.RingGeometry(FLOOR_RADIUS + 0.2, FLOOR_RADIUS + 1.05, 96, 3), melt, 0, -0.5, 0, scene, false);
  moat.rotation.x = -Math.PI / 2;
  brick.map.repeat.set(1, 1);
  const ground = add(new THREE.RingGeometry(FLOOR_RADIUS + 1, 60, 64, 1), walls, 0, -0.3, 0, scene, false);
  ground.rotation.x = -Math.PI / 2;
  const groundUv = ground.geometry.attributes.uv;
  for (let i = 0; i < groundUv.count; i += 1) groundUv.setXY(i, groundUv.getX(i) * 40, groundUv.getY(i) * 40);
  const kerb = add(new THREE.TorusGeometry(FLOOR_RADIUS + 1.1, 0.13, 8, 96), dark, 0, -0.26, 0);
  kerb.rotation.x = Math.PI / 2;

  // ---- the moulds ----------------------------------------------------------
  const moulds: Mould[] = METALS.map((metal, index) => {
    const group = new THREE.Group();
    group.position.set(atX(metal.angle, MOULD_RADIUS), 0, atZ(metal.angle, MOULD_RADIUS));
    scene.add(group);
    const body = add(new THREE.CylinderGeometry(1.08, 1.24, MOULD_TOP - 0.1, 8), iron, 0, (MOULD_TOP - 0.1) / 2, 0, group);
    body.rotation.y = Math.PI / 8;
    for (let i = 0; i < 8; i += 1) {
      const a = (i / 8) * TAU;
      add(new THREE.CylinderGeometry(0.075, 0.075, 0.1, 6), dark, Math.sin(a) * 1.0, MOULD_TOP - 0.07, Math.cos(a) * 1.0, group);
    }
    const head = new THREE.Group();
    group.add(head);
    // The cavity has the outline of its ingot: a raised rim around a pool of the same colour.
    const rimShape = outline(index, 0.82);
    rimShape.holes.push(new THREE.Path(outline(index, 0.62).getPoints(24).reverse()));
    const band = new THREE.MeshStandardMaterial({ map: plate.map, bumpMap: plate.bump, metalness: 0.3, roughness: 0.45 });
    band.color.setRGB(metal.r * 0.5, metal.g * 0.5, metal.b * 0.5);
    band.emissive.setRGB(metal.r, metal.g, metal.b);
    add(new THREE.ExtrudeGeometry(rimShape, { depth: 0.16, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2, curveSegments: 24 }).rotateX(-Math.PI / 2), band, 0, MOULD_TOP - 0.1, 0, head);
    const pool = new THREE.MeshStandardMaterial({ color: 0x0c0908, bumpMap: plate.bump, bumpScale: 2, roughness: 0.4, metalness: 0.2 });
    pool.emissive.setRGB(metal.r, metal.g, metal.b);
    const surface = add(new THREE.ShapeGeometry(outline(index, 0.66), 24), pool, 0, MOULD_TOP - 0.04, 0, head, false);
    surface.rotation.x = -Math.PI / 2;
    // The lane lights up when the smith faces this mould.
    const lane = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    lane.color.setRGB(metal.r, metal.g, metal.b);
    const wedge = add(new THREE.RingGeometry(2.6, MOULD_RADIUS - 1.2, 24, 1, Math.PI / 2 - metal.angle - 0.24, 0.48), lane, 0, 0.012, 0, scene, false);
    wedge.rotation.x = -Math.PI / 2;
    wedge.renderOrder = 2;
    const halo = add(flatBand(index, 1.5, 0.93), lane, group.position.x, 0.014, group.position.z, scene, false);
    halo.renderOrder = 2;
    return { band, pool, lane, top: head, glow: 0, shake: 0, lit: 0 };
  });

  // ---- the hall ------------------------------------------------------------
  const random = makeRandom(5);
  const flames: THREE.MeshStandardMaterial[] = [];
  const furnace = (angle: number, distance: number, scale: number): void => {
    const group = new THREE.Group();
    group.position.set(atX(angle, distance), -0.3, atZ(angle, distance));
    group.rotation.y = -angle;
    group.scale.setScalar(scale);
    scene.add(group);
    add(new THREE.BoxGeometry(3.6, 3.2, 2.2), walls, 0, 1.6, 0, group);
    add(new THREE.BoxGeometry(4, 0.35, 2.6), dark, 0, 3.3, 0, group);
    add(new THREE.CylinderGeometry(0.55, 0.75, 4, 12), dark, 0, 5.2, -0.3, group);
    const mouth = new THREE.Shape();
    mouth.moveTo(-0.95, 0.35); mouth.lineTo(0.95, 0.35); mouth.lineTo(0.95, 1.3);
    mouth.absarc(0, 1.3, 0.95, 0, Math.PI, false);
    mouth.closePath();
    const fire = melt.clone();
    fire.emissiveMap = null;
    fire.emissiveIntensity = 1.8;
    flames.push(fire);
    add(new THREE.ShapeGeometry(mouth, 16), fire, 0, 0, 1.12, group, false);
    const arch = add(new THREE.TorusGeometry(1.05, 0.14, 8, 20, Math.PI), iron, 0, 1.3, 1.14, group);
    arch.scale.z = 1.4;
    for (const x of [-1.05, 1.05]) add(new THREE.BoxGeometry(0.28, 1.3, 0.34), iron, x, 0.65, 1.14, group);
  };
  furnace(0, 10.8, 1.15);
  furnace(-0.62, 12, 1);
  furnace(0.62, 12, 1);
  furnace(-1.5, 13, 1);
  furnace(1.5, 13, 1);
  // Columns, with a pipe run between them.
  for (const angle of [-1.08, -0.31, 0.31, 1.08, -1.95, 1.95]) {
    const x = atX(angle, 10.6);
    const z = atZ(angle, 10.6);
    add(new THREE.CylinderGeometry(0.34, 0.4, 8, 10), iron, x, 3.6, z);
    add(new THREE.CylinderGeometry(0.62, 0.7, 0.5, 10), dark, x, -0.05, z);
  }
  for (const height of [2.6, 3.1]) {
    const pipe = add(new THREE.TorusGeometry(10.6, 0.13, 8, 80, 4.4), dark, 0, height, 0);
    pipe.rotation.x = Math.PI / 2;
    pipe.rotation.z = Math.PI * 1.5 - 2.2;
  }
  // Stacks of cold ingots, barrels and a ladle on the hall floor.
  const bars = new THREE.InstancedMesh(new THREE.BoxGeometry(0.9, 0.24, 0.4), iron, 48);
  const place = new THREE.Object3D();
  for (let i = 0; i < 48; i += 1) {
    const stack = i % 4;
    const level = Math.floor(i / 12);
    const slot = Math.floor((i % 12) / 4);
    const angle = [-0.95, 0.95, -2.25, 2.25][stack];
    const across = level % 2 === 0;
    place.position.set(atX(angle, 9.2) + (across ? 0 : (slot - 1) * 0.42), -0.18 + level * 0.25, atZ(angle, 9.2) + (across ? (slot - 1) * 0.42 : 0));
    place.rotation.y = (across ? 0 : Math.PI / 2) + (random() - 0.5) * 0.12;
    place.updateMatrix();
    bars.setMatrixAt(i, place.matrix);
  }
  bars.castShadow = true;
  bars.receiveShadow = true;
  scene.add(bars);
  for (const [angle, distance] of [[-1.25, 9.1], [-1.33, 9.5], [1.27, 9.3], [2.5, 9.4], [-2.6, 9.2], [1.72, 9.2]]) {
    add(new THREE.CylinderGeometry(0.36, 0.36, 0.9, 16), dark, atX(angle, distance), 0.15, atZ(angle, distance));
    const hoop = add(new THREE.TorusGeometry(0.37, 0.03, 6, 20), iron, atX(angle, distance), 0.35, atZ(angle, distance));
    hoop.rotation.x = Math.PI / 2;
  }
  // Chains that sway from the roof.
  const chains: THREE.Group[] = [];
  for (const angle of [-0.8, 0.8, -1.7, 1.7]) {
    const chain = new THREE.Group();
    chain.position.set(atX(angle, 9.2), 7.5, atZ(angle, 9.2));
    scene.add(chain);
    const links = new THREE.InstancedMesh(new THREE.TorusGeometry(0.1, 0.03, 6, 10), iron, 26);
    for (let i = 0; i < 26; i += 1) {
      place.position.set(0, -i * 0.17, 0);
      place.rotation.set(0, (i % 2) * (Math.PI / 2), 0);
      place.updateMatrix();
      links.setMatrixAt(i, place.matrix);
    }
    chain.add(links);
    const hook = add(new THREE.TorusGeometry(0.22, 0.05, 8, 16, 4.2), dark, 0, -4.7, 0, chain);
    hook.rotation.z = 2.6;
    chains.push(chain);
  }

  // ---- light ---------------------------------------------------------------
  scene.add(new THREE.HemisphereLight(0xa9b4d4, 0x4a2814, 1.5));
  const key = new THREE.DirectionalLight(0xffe6cc, 4.2);
  key.position.set(-2.4, 14, 2.8);
  key.castShadow = true;
  const shadowSize = kit.quality === 'high' ? 2048 : 1024;
  key.shadow.mapSize.set(shadowSize, shadowSize);
  key.shadow.camera.left = -8; key.shadow.camera.right = 8;
  key.shadow.camera.top = 8; key.shadow.camera.bottom = -8;
  key.shadow.camera.near = 2; key.shadow.camera.far = 30;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.03;
  scene.add(key);
  const fireLight = new THREE.PointLight(0xff7a30, 60, 22, 1.8);
  fireLight.position.set(0, 2.2, -8.4);
  scene.add(fireLight);
  const pourLight = new THREE.PointLight(0xffffff, 0, 9, 1.8);
  scene.add(pourLight);

  let time = 0;
  let alarm = 0;
  let surge = 0;
  const hot = new THREE.Color(0xff7a30);
  const red = new THREE.Color(0xff1405);
  return {
    plate,
    flash(index, good) {
      const mould = moulds[index];
      const metal = METALS[index];
      mould.glow = good ? 1 : 0;
      mould.shake = good ? 0.4 : 1;
      if (!good) return;
      pourLight.color.setRGB(metal.r, metal.g, metal.b);
      pourLight.position.set(atX(metal.angle, MOULD_RADIUS), 1.7, atZ(metal.angle, MOULD_RADIUS));
      pourLight.intensity = 55;
    },
    alarm() { alarm = 1; },
    surge() { surge = 1; },
    update(dt, facing, heat) {
      time += dt;
      const flicker = 0.92 + Math.sin(time * 11) * 0.05 + Math.sin(time * 23.7) * 0.04;
      alarm = Math.max(0, alarm - dt * 1.5);
      surge = Math.max(0, surge - dt * 0.8);
      const flare = kit.reducedMotion ? 0 : surge * surge;
      fireLight.color.copy(hot).lerp(red, alarm);
      fireLight.intensity = (55 + heat * 60 + alarm * 90 + flare * 130) * flicker;
      pourLight.intensity *= Math.exp(-dt * 7);
      melt.emissiveIntensity = (1.1 + heat * 1.3 + alarm * 1.6 + flare * 1.8) * flicker;
      flames.forEach((fire, i) => { fire.emissiveIntensity = 1.5 + heat * 0.8 + flare * 2 + Math.sin(time * (9 + i * 1.7) + i) * 0.16; });
      chains.forEach((chain, i) => { chain.rotation.z = Math.sin(time * 0.7 + i * 1.9) * 0.05; chain.rotation.x = Math.sin(time * 0.53 + i) * 0.04; });
      moulds.forEach((mould, i) => {
        mould.glow *= Math.exp(-dt * 2.6);
        mould.shake = Math.max(0, mould.shake - dt * 3);
        const aimed = i === facing ? 1 : 0;
        mould.lit += (aimed - mould.lit) * Math.min(1, dt * 18);
        mould.band.emissiveIntensity = 0.5 + mould.lit * 0.5 + mould.glow * 1.1;
        mould.pool.emissiveIntensity = 0.13 + mould.lit * 0.12 + mould.glow * 1.9;
        mould.lane.opacity = mould.lit * 0.5 + mould.glow * 0.35;
        mould.top.position.y = kit.reducedMotion ? 0 : Math.abs(Math.sin(mould.shake * 14)) * mould.shake * 0.12;
      });
    },
  };
}
