// The camera: a small drift toward the action, and a controlled shake.
// The fields are composed to fill the screen, so the camera never roams; it leans a pixel or two toward a blow and
// shakes by "trauma" that decays, along the direction of the hit, in whole pixels, from a seeded wave, never random noise.
import { clamp } from './util.js';

export class Camera {
  constructor() { this.x = 0; this.y = 0; this.lean = [0, 0]; this.leanTo = [0, 0]; this.trauma = 0; this.dir = [1, 0.35]; this.t = 0; this.calm = false; }
  /** Lean toward a point on the screen, a little. */
  focus(sx, sy) { this.leanTo = [clamp((sx - 160) / 80, -1, 1) * 2, clamp((sy - 90) / 60, -1, 1) * 1]; }
  rest() { this.leanTo = [0, 0]; }
  /** amount 0..1; dir: the direction of the blow */
  shake(amount, dir = null) {
    this.trauma = clamp(this.trauma + amount);
    if (dir) { const n = Math.hypot(dir[0], dir[1]) || 1; this.dir = [dir[0] / n, dir[1] / n * 0.6 + 0.25]; }
  }
  update(dt) {
    this.t += dt;
    this.trauma = Math.max(0, this.trauma - dt / 520);
    for (const i of [0, 1]) this.lean[i] += (this.leanTo[i] - this.lean[i]) * Math.min(1, dt / 140);
    const amp = this.calm ? 0 : 4 * this.trauma * this.trauma;
    // two incommensurate waves along the blow, a weaker one across it
    const along = Math.sin(this.t / 21) * 0.7 + Math.sin(this.t / 13.7 + 1.3) * 0.3;
    const across = Math.sin(this.t / 17.3 + 2.1) * 0.35;
    const [dx, dy] = this.dir;
    this.x = Math.round(this.lean[0] + amp * (along * dx - across * dy));
    this.y = Math.round(this.lean[1] + amp * (along * dy + across * dx));
  }
}
