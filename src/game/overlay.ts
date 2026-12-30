// What the game draws on the HUD canvas: the three places on the floor, and the points
// that rise from a mould. It is laid out inside the room the kit leaves free.
import type { HudLayout, Kit } from '../platform/kit/types';
import { FLOOR_LIMIT } from './rules';
import type { View } from './view';

const FONT = 'ui-sans-serif, system-ui, sans-serif';

interface Note { text: string; css: string; x: number; y: number; z: number; age: number; big: boolean }

export class Overlay {
  private notes: Note[] = [];
  private pulse = 0;
  private cleared = 0;

  constructor(private readonly kit: Kit, private readonly view: View) {}

  /** Forgets everything and wipes the canvas, for a new run or a menu. */
  clear(): void {
    this.notes = [];
    this.pulse = 0;
    this.cleared = 0;
    const canvas = this.kit.hud.canvas;
    canvas.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height);
  }

  /** A new line at a spot takes the place of the last one there, or the two could not be read. */
  rise(text: string, css: string, x: number, y: number, z: number, big: boolean): void {
    this.notes = this.notes.filter((note) => note.x !== x || note.z !== z);
    this.notes.push({ text, css, x, y, z, age: 0, big });
    if (this.notes.length > 8) this.notes.shift();
  }

  spill(): void { this.pulse = 1; }

  /** A place on the floor was cleared. */
  sweep(): void { this.cleared = 1; }

  draw(dt: number, onFloor: number): void {
    const canvas = this.kit.hud.canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const layout = this.kit.hud.layout();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    this.pulse = Math.max(0, this.pulse - dt * 1.8);
    this.cleared = Math.max(0, this.cleared - dt * 1.4);
    ctx.save();
    ctx.beginPath();
    ctx.rect(layout.free.left, layout.free.top, layout.free.right - layout.free.left, layout.free.bottom - layout.free.top);
    ctx.clip();
    this.floorCount(ctx, layout, onFloor);
    this.points(ctx, layout, dt);
    ctx.restore();
  }

  private floorCount(ctx: CanvasRenderingContext2D, layout: HudLayout, onFloor: number): void {
    const margin = layout.shape === 'wide' ? 20 : 14;
    const x = layout.free.left + margin;
    const y = layout.free.top + 10;
    ctx.font = `700 13px ${FONT}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(12, 8, 6, 0.85)';
    ctx.fillStyle = '#f6ece1';
    const label = 'On the floor';
    ctx.strokeText(label, x, y + 7);
    ctx.fillText(label, x, y + 7);
    for (let i = 0; i < FLOOR_LIMIT; i += 1) {
      const newest = i === onFloor - 1 && !this.kit.reducedMotion ? this.pulse * 3 : 0;
      const px = x + i * 28;
      const free = i === onFloor ? this.cleared : 0; // the place just cleared shines, then goes dark
      ctx.beginPath();
      ctx.rect(px - newest, y + 20 - newest, 22 + newest * 2, 11 + newest * 2);
      ctx.fillStyle = i < onFloor ? '#ff5b3d' : 'rgba(12, 8, 6, 0.6)';
      ctx.fill();
      if (free > 0) { ctx.globalAlpha = free; ctx.fillStyle = '#ffe7b0'; ctx.fill(); ctx.globalAlpha = 1; }
      ctx.lineWidth = 2;
      ctx.strokeStyle = i < onFloor ? '#ffd9cf' : 'rgba(246, 236, 225, 0.75)';
      ctx.stroke();
    }
  }

  private points(ctx: CanvasRenderingContext2D, layout: HudLayout, dt: number): void {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const note of this.notes) {
      note.age += dt;
      const at = this.view.project(note.x, note.y, note.z, layout);
      const size = note.big ? 20 : 18;
      ctx.font = `800 ${size}px ${FONT}`;
      const half = ctx.measureText(note.text).width / 2 + 6;
      const x = Math.max(layout.free.left + half, Math.min(layout.free.right - half, at.x));
      const lift = this.kit.reducedMotion ? 0 : note.age * 34;
      const y = Math.max(layout.free.top + size, Math.min(layout.free.bottom - size, at.y - lift));
      ctx.globalAlpha = Math.max(0, Math.min(1, (0.95 - note.age) * 3));
      ctx.lineWidth = 5;
      ctx.lineJoin = 'round';
      ctx.strokeStyle = 'rgba(12, 8, 6, 0.85)';
      ctx.strokeText(note.text, x, y);
      ctx.fillStyle = note.css;
      ctx.fillText(note.text, x, y);
    }
    ctx.globalAlpha = 1;
    this.notes = this.notes.filter((note) => note.age < 0.95);
  }
}
