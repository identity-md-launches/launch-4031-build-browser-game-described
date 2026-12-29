// Turns the kit's input into a direction to face. Move points straight at a
// mould (keys or a stick). Look pushes a point around the smith, so a flick of the
// mouse to the right faces right, whichever way the smith faced before.
import type { InputState } from '../platform/kit/types';
import { METALS, turn } from './metals';

const LOOK_GAIN = 3.2;
const DEAD = 0.35;
const QUARTER = Math.PI / 2;

export class Aim {
  /** The direction the smith turns to. */
  angle = 0;
  /** The mould that direction belongs to: an index into METALS. */
  mould = 0;
  private px = 0;
  private py = 1;
  /** The two moulds it is held between, or -1. */
  private gap = -1;

  reset(): void {
    this.angle = 0;
    this.mould = 0;
    this.px = 0;
    this.py = 1;
    this.gap = -1;
  }

  face(mould: number): void {
    this.mould = mould;
    this.angle = METALS[mould].angle;
  }

  update(input: InputState): void {
    const { move, look } = input;
    if (Math.hypot(move.x, move.y) > DEAD) {
      this.point(Math.atan2(move.x, move.y));
      this.px = Math.sin(this.angle);
      this.py = Math.cos(this.angle);
      return;
    }
    if (look.x === 0 && look.y === 0) return;
    this.px += look.x * LOOK_GAIN;
    this.py += look.y * LOOK_GAIN;
    const length = Math.hypot(this.px, this.py);
    if (length > 1) { this.px /= length; this.py /= length; }
    if (length > DEAD) this.point(Math.atan2(this.px, this.py));
  }

  private point(angle: number): void {
    const quarter = Math.round(angle / QUARTER);
    let mould = ((quarter % 4) + 4) % 4;
    const off = turn(quarter * QUARTER, angle);
    if (Math.abs(off) > QUARTER * 0.36) {
      // Between two moulds, as when one key goes down before the last is up: the one not faced yet is meant.
      const other = (mould + (off > 0 ? 1 : 3)) % 4;
      const gap = Math.min(mould, other) * 4 + Math.max(mould, other);
      if (gap === this.gap || mould === this.mould) mould = gap === this.gap ? this.mould : other;
      this.gap = gap;
      this.angle = METALS[mould].angle + turn(METALS[mould].angle, angle) * 0.4;
    } else {
      this.gap = -1;
      this.angle = angle;
    }
    this.mould = mould;
  }
}
