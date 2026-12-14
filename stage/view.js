// The battlefield view: where the player is looking, and how close. A pure object: no DOM, no clock, no rules.
// It maps between three spaces: the screen (the 320×180 logical canvas the interface is drawn on), the world (the
// painted field, in its own pixels) and the grid (16px tiles, offset by the field's x0/y0). It never touches the
// battle, so moving the camera cannot change a result or use up a die.
//
// State: z (scale, screen px per world px) and x, y (the world point at the screen's top-left). A zoom has a target;
// update(dt) eases toward it, keeping the anchor (the point under the mouse or the pinch) fixed on the screen while it
// does. Panning is immediate: the field follows the finger.

export const SW = 320, SH = 180;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export class View {
  /** w, h: the world's size in px; max: the closest zoom */
  constructor({ w = SW, h = SH, max = 3 } = {}) {
    this.w = w; this.h = h;
    this.min = Math.min(SW / w, SH / h); // fit: the whole field on the screen
    this.max = Math.max(this.min, max);
    this.z = this.tz = this.min;
    this.x = this.y = 0; this.tx = this.ty = 0;
    this.anchor = null; // { sx, sy, wx, wy }: during a zoom, this world point stays under this screen point
    this.clampAll();
  }

  // ------------------------------------------------------------------ the transforms
  toWorld(sx, sy) { return [this.x + sx / this.z, this.y + sy / this.z]; }
  toScreen(wx, wy) { return [(wx - this.x) * this.z, (wy - this.y) * this.z]; }
  /** the world rectangle on screen now: [x, y, w, h] */
  visible() { return [this.x, this.y, SW / this.z, SH / this.z]; }
  /** whether the view is the whole field */
  get fitted() { return this.tz <= this.min + 1e-6; }

  // ------------------------------------------------------------------ the bounds
  /** clamp a top-left so the view stays on the field; a field narrower than the screen is centred */
  bound(x, y, z) {
    const vw = SW / z, vh = SH / z;
    return [vw >= this.w ? (this.w - vw) / 2 : clamp(x, 0, this.w - vw), vh >= this.h ? (this.h - vh) / 2 : clamp(y, 0, this.h - vh)];
  }
  clampAll() {
    this.z = clamp(this.z, this.min, this.max); this.tz = clamp(this.tz, this.min, this.max);
    [this.x, this.y] = this.bound(this.x, this.y, this.z);
    [this.tx, this.ty] = this.bound(this.tx, this.ty, this.tz);
  }

  // ------------------------------------------------------------------ moving it
  /** zoom by a factor about a screen point (the mouse, the pinch's middle); instant skips the easing */
  zoomAt(sx, sy, factor, instant = false) {
    const tz = clamp(this.tz * factor, this.min, this.max);
    const [wx, wy] = this.toWorld(sx, sy);
    this.tz = tz; this.anchor = { sx, sy, wx, wy };
    [this.tx, this.ty] = this.bound(wx - sx / tz, wy - sy / tz, tz);
    if (instant) this.settle();
  }
  /** move the field by screen pixels, as a drag does: the world point under the finger stays under it */
  panBy(dsx, dsy) {
    const dx = dsx / this.z, dy = dsy / this.z;
    [this.x, this.y] = this.bound(this.x - dx, this.y - dy, this.z);
    if (this.anchor) { // mid-zoom: the anchor's world point is whatever is now under its screen point
      const A = this.anchor; [A.wx, A.wy] = this.toWorld(A.sx, A.sy);
      [this.tx, this.ty] = this.bound(A.wx - A.sx / this.tz, A.wy - A.sy / this.tz, this.tz);
    } else [this.tx, this.ty] = this.bound(this.tx - dsx / this.tz, this.ty - dsy / this.tz, this.tz);
  }
  /** glide so a world point is in the middle (at the target zoom) */
  centerOn(wx, wy, instant = false) {
    this.anchor = null;
    [this.tx, this.ty] = this.bound(wx - SW / 2 / this.tz, wy - SH / 2 / this.tz, this.tz);
    if (instant) this.settle();
  }
  /** glide so a world rectangle is inside the view, margin px from its edges; nothing moves if it already is */
  keepInView(wx, wy, ww, wh, margin = 16) {
    const vw = SW / this.tz, vh = SH / this.tz, m = Math.min(margin, (vw - ww) / 2, (vh - wh) / 2);
    let { tx, ty } = this;
    if (wx - m < tx) tx = wx - m; else if (wx + ww + m > tx + vw) tx = wx + ww + m - vw;
    if (wy - m < ty) ty = wy - m; else if (wy + wh + m > ty + vh) ty = wy + wh + m - vh;
    if (tx === this.tx && ty === this.ty) return false;
    this.anchor = null; [this.tx, this.ty] = this.bound(tx, ty, this.tz);
    return true;
  }
  /** back to the whole field */
  fit(instant = false) { this.anchor = null; this.tz = this.min; [this.tx, this.ty] = this.bound(0, 0, this.min); if (instant) this.settle(); }
  /** a zoom step (in, out) about the screen's middle or a given point */
  step(dir, sx = SW / 2, sy = SH / 2) { this.zoomAt(sx, sy, dir > 0 ? 1.5 : 1 / 1.5); }
  settle() { this.z = this.tz; this.x = this.tx; this.y = this.ty; this.anchor = null; }
  get moving() { return Math.abs(this.z - this.tz) > 1e-4 || Math.abs(this.x - this.tx) > 0.01 || Math.abs(this.y - this.ty) > 0.01; }

  /** ease toward the target; reduced motion (calm) arrives at once */
  update(dt, calm = false) {
    if (calm) return this.settle();
    const k = 1 - Math.exp(-dt / 70);
    this.z = Math.exp(Math.log(this.z) + (Math.log(this.tz) - Math.log(this.z)) * k);
    if (Math.abs(this.z - this.tz) < 1e-4) this.z = this.tz;
    if (this.anchor) { // keep the anchor's world point under its screen point while the scale changes
      const A = this.anchor;
      [this.x, this.y] = this.bound(A.wx - A.sx / this.z, A.wy - A.sy / this.z, this.z);
      if (this.z === this.tz) { this.anchor = null; this.tx = this.x; this.ty = this.y; }
    } else {
      this.x += (this.tx - this.x) * k; this.y += (this.ty - this.y) * k;
      if (Math.abs(this.x - this.tx) < 0.01) this.x = this.tx;
      if (Math.abs(this.y - this.ty) < 0.01) this.y = this.ty;
      [this.x, this.y] = this.bound(this.x, this.y, this.z);
    }
  }
  /** edge scrolling: a mouse resting within `band` px of the screen's edge drifts the field that way */
  edge(sx, sy, dt, band = 8, speed = 0.12) {
    if (this.fitted || sx == null) return;
    const ex = sx < band ? -1 : sx > SW - band ? 1 : 0, ey = sy < band ? -1 : sy > SH - band ? 1 : 0;
    if (ex || ey) this.panBy(-ex * speed * dt, -ey * speed * dt);
  }
  /** apply to a 2d context: everything drawn after is in world px */
  apply(ctx) { ctx.transform(this.z, 0, 0, this.z, -this.x * this.z, -this.y * this.z); }
}

/** what a wheel event asks for: { zoom: factor } or { pan: [dx, dy] }. A trackpad's pinch arrives as ctrl+wheel;
 *  a sideways scroll or shift+wheel pans; anything else zooms, as a map does. deltaMode 1 is lines, 2 pages. */
export function wheelIntent({ deltaX = 0, deltaY = 0, deltaMode = 0, ctrlKey = false, shiftKey = false }) {
  const unit = deltaMode === 1 ? 16 : deltaMode === 2 ? 180 : 1, dx = deltaX * unit, dy = deltaY * unit;
  if (ctrlKey) return { zoom: Math.exp(-dy * 0.01) };
  if (shiftKey) return { pan: [-(dx || dy), 0] };
  if (Math.abs(dx) > Math.abs(dy)) return { pan: [-dx, -dy] };
  return { zoom: Math.exp(-clamp(dy, -120, 120) * 0.0025) };
}
