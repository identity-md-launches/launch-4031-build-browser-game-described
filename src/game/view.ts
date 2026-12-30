// The fixed camera, and the picture it makes. The camera looks down on the floor from
// the front, and stands as close as it can while the moulds stay in the part of
// the view that the kit's own display leaves free, whatever the shape of the view.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import type { HudLayout, Kit, Rect } from '../platform/kit/types';
import { TAU } from './metals';
import { MOULD_RADIUS } from './rules';

const TILT = 1.02; // up from the floor, in radians
const FIELD = 32;
const MARGIN = 8;

/** The last touch: darker corners and a darker top edge, where the read-outs stand over the fires. */
const LENS = {
  uniforms: { tDiffuse: { value: null } },
  vertexShader: `
varying vec2 vAt;
void main() { vAt = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `
uniform sampler2D tDiffuse;
varying vec2 vAt;
void main() {
  vec4 seen = texture2D(tDiffuse, vAt);
  vec2 off = (vAt - 0.5) * 1.15;
  float edge = (1.0 - 0.45 * smoothstep(0.16, 0.7, dot(off, off))) * (1.0 - 0.5 * smoothstep(0.84, 1.0, vAt.y));
  gl_FragColor = vec4(seen.rgb * edge, seen.a);
}`,
};

interface Stand { distance: number; x: number; y: number }

export class View {
  readonly camera = new THREE.PerspectiveCamera(FIELD, 1, 1, 170);
  private readonly probe = new THREE.PerspectiveCamera(FIELD, 1, 1, 170);
  private readonly points: THREE.Vector3[] = [];
  private readonly at = new THREE.Vector3();
  private seen: HudLayout | null = null;
  private goal: Stand | null = null;
  private now: Stand | null = null;
  private menu = false;
  private jolt = 0;
  private time = 0;
  private composer: EffectComposer | null = null;
  private composed = '';
  /** The quality the composer was made for. */
  private made: Kit['quality'] = 'low';
  private readonly size = new THREE.Vector2();

  /** Haze that hides the far end of the hall. It starts behind the platform, wherever the camera stands. */
  private readonly haze = new THREE.Fog(0x0b0807, 40, 90);

  constructor(private readonly kit: Kit, private readonly scene: THREE.Scene) {
    scene.fog = this.haze;
    // The outer edge of the moulds, at their feet and at their rims.
    for (let i = 0; i < 24; i += 1) {
      const a = (i / 24) * TAU;
      const square = Math.max(Math.abs(Math.sin(a)), Math.abs(Math.cos(a)));
      const r = MOULD_RADIUS + (square > 0.95 ? 1.2 : 0.4);
      this.points.push(new THREE.Vector3(Math.sin(a) * r, 0, Math.cos(a) * r), new THREE.Vector3(Math.sin(a) * r, 0.7, Math.cos(a) * r));
    }
  }

  /** A knock, 0 to 1. None when the player asked for less motion. */
  knock(amount: number): void { if (!this.kit.reducedMotion) this.jolt = Math.min(1, this.jolt + amount); }

  /** menu: a title or end screen is up, so the picture stands beside its card (or above it, on an upright phone). */
  update(dt: number, menu = false): void {
    this.time += dt;
    const layout = this.kit.hud.layout();
    if (layout !== this.seen || menu !== this.menu) { this.seen = layout; this.menu = menu; this.goal = this.stand(layout); }
    const goal = this.goal;
    if (!goal) return;
    if (!this.now || this.kit.reducedMotion) this.now = { ...goal };
    const k = 1 - Math.exp(-dt * 7);
    this.now.distance += (goal.distance - this.now.distance) * k;
    this.now.x += (goal.x - this.now.x) * k;
    this.now.y += (goal.y - this.now.y) * k;
    this.jolt *= Math.exp(-dt * 9);
    this.pose(this.camera, this.now.distance);
    this.camera.position.x += Math.sin(this.time * 71) * this.jolt * 0.16;
    this.camera.position.y += Math.sin(this.time * 57) * this.jolt * 0.16;
    this.haze.near = this.now.distance + 5;
    this.haze.far = this.now.distance + 42;
    this.camera.setViewOffset(layout.width, layout.height, -this.now.x, -this.now.y, layout.width, layout.height);
  }

  /** Where a point of the world is on the HUD canvas. */
  project(x: number, y: number, z: number, layout: HudLayout): { x: number; y: number } {
    this.at.set(x, y, z).project(this.camera);
    return { x: (this.at.x * 0.5 + 0.5) * layout.width, y: (0.5 - this.at.y * 0.5) * layout.height };
  }

  private pose(camera: THREE.PerspectiveCamera, distance: number): void {
    camera.position.set(0, Math.sin(TILT) * distance, Math.cos(TILT) * distance);
    camera.lookAt(0, 0, 0);
    camera.updateMatrixWorld();
  }

  private stand(layout: HudLayout): Stand {
    const { free } = layout;
    const beside: Rect = layout.shape === 'upright'
      ? { left: free.left, top: free.top, right: free.right, bottom: free.top + (free.bottom - free.top) * 0.215 }
      : { left: free.left + (free.right - free.left) * (layout.shape === 'short' ? 0.56 : 0.42), top: free.top, right: free.right, bottom: free.bottom };
    const rooms: Rect[] = [this.menu ? beside : free];
    // On a phone on its side the space between the notice and the buttons may hold a larger picture than the space above them.
    if (!this.menu && layout.shape === 'short' && layout.say) {
      rooms.push({ left: layout.say.right, top: layout.free.top, right: layout.actions ? layout.actions.left : layout.free.right, bottom: layout.height - layout.inset.bottom });
    }
    let best: Stand = { distance: 150, x: 0, y: 0 };
    this.probe.aspect = layout.width / Math.max(1, layout.height);
    this.probe.updateProjectionMatrix();
    for (const room of rooms) {
      const width = room.right - room.left - MARGIN * 2;
      const height = room.bottom - room.top - MARGIN * 2;
      if (width < 40 || height < 40) continue;
      let near = 8;
      let far = 150;
      for (let i = 0; i < 20; i += 1) {
        const middle = (near + far) / 2;
        const box = this.extent(middle, layout);
        if (box.right - box.left <= width && box.bottom - box.top <= height) far = middle; else near = middle;
      }
      if (far >= best.distance) continue;
      const box = this.extent(far, layout);
      best = { distance: far, x: (room.left + room.right - box.left - box.right) / 2, y: (room.top + room.bottom - box.top - box.bottom) / 2 };
    }
    return best;
  }

  private extent(distance: number, layout: HudLayout): Rect {
    this.pose(this.probe, distance);
    let left = Infinity;
    let top = Infinity;
    let right = -Infinity;
    let bottom = -Infinity;
    for (const point of this.points) {
      this.at.copy(point).project(this.probe);
      const x = (this.at.x * 0.5 + 0.5) * layout.width;
      const y = (0.5 - this.at.y * 0.5) * layout.height;
      left = Math.min(left, x); right = Math.max(right, x);
      top = Math.min(top, y); bottom = Math.max(bottom, y);
    }
    return { left, top, right, bottom };
  }

  /** Gives back the graphics memory of the last quality. The composer frees only its own two targets. */
  private release(): void {
    if (!this.composer) return;
    for (const pass of this.composer.passes) pass.dispose();
    this.composer.dispose();
    this.composer = null;
    this.composed = '';
  }

  render(renderer: THREE.WebGLRenderer): void {
    if (this.made !== this.kit.quality) this.release();
    if (this.kit.quality === 'low') { renderer.render(this.scene, this.camera); return; }
    renderer.getDrawingBufferSize(this.size);
    if (!this.composer) {
      this.made = this.kit.quality;
      const target = new THREE.WebGLRenderTarget(this.size.x, this.size.y, { type: THREE.HalfFloatType, samples: this.kit.quality === 'high' ? 4 : 0 });
      this.composer = new EffectComposer(renderer, target);
      this.composer.setPixelRatio(1); // sizes here are already in the drawing buffer's pixels
      this.composer.addPass(new RenderPass(this.scene, this.camera));
      this.composer.addPass(new UnrealBloomPass(new THREE.Vector2(this.size.x / 2, this.size.y / 2), 0.5, 0.6, 0.92));
      this.composer.addPass(new ShaderPass(LENS));
      this.composer.addPass(new OutputPass());
    }
    const key = `${this.size.x}x${this.size.y}`;
    if (key !== this.composed) { this.composed = key; this.composer.setSize(this.size.x, this.size.y); }
    this.composer.render();
  }
}
