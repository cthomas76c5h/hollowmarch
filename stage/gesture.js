// Pointer gestures on the battlefield: tap, drag and pinch, told apart. A pure object fed pointer positions (in
// screen px); it calls back with what the hand meant. A press becomes a drag only once it has travelled `slop` px, and
// a press that became a drag, or that ever shared the screen with a second finger, never becomes a tap: moving the
// camera can't select a unit or commit an attack.
//
// on: { tap(x, y, button), pan(dx, dy), pinch(cx, cy, factor), hover(x, y) }

export class Gestures {
  /** slop: px a press may wander and still be a tap (a function, so it can follow the screen's scale) */
  constructor(on, slop = () => 3) {
    this.on = on; this.slop = slop;
    this.ps = new Map(); // id -> { x, y, x0, y0, button }
    this.dragging = false; this.spent = false; // spent: this press can no longer be a tap
    this.pinchD = 0;
  }
  get active() { return this.ps.size > 0; }
  down(id, x, y, button = 0) {
    if (!this.ps.size) { this.dragging = false; this.spent = false; }
    this.ps.set(id, { x, y, x0: x, y0: y, button });
    if (this.ps.size === 2) { this.spent = true; this.dragging = false; this.pinchD = this.spread(); } // two fingers: a pinch, never a tap
    else if (this.ps.size > 2) this.spent = true;
  }
  move(id, x, y) {
    const p = this.ps.get(id);
    if (!p) { this.on.hover && this.on.hover(x, y); return; } // a mouse with no button held
    const px = p.x, py = p.y; p.x = x; p.y = y;
    if (this.ps.size === 1) {
      if (!this.dragging && Math.hypot(x - p.x0, y - p.y0) > this.slop()) {
        this.dragging = true; this.spent = true;
        this.on.pan && this.on.pan(x - p.x0, y - p.y0); // the slop's worth too, so the field doesn't lag the finger
        return;
      }
      if (this.dragging) this.on.pan && this.on.pan(x - px, y - py);
      else this.on.hover && this.on.hover(x, y);
      return;
    }
    if (this.ps.size === 2) {
      const [a, b] = [...this.ps.values()], cx = (a.x + b.x) / 2, cy = (a.y + b.y) / 2;
      // the middle moved by half this finger's move: pan by that, then scale about the new middle
      this.on.pan && this.on.pan((x - px) / 2, (y - py) / 2);
      const d = this.spread();
      if (this.pinchD > 0 && d > 0) this.on.pinch && this.on.pinch(cx, cy, d / this.pinchD);
      this.pinchD = d;
    }
  }
  up(id, x, y) {
    const p = this.ps.get(id); if (!p) return;
    this.ps.delete(id);
    if (!this.ps.size && !this.spent) this.on.tap && this.on.tap(x, y, p.button);
    if (this.ps.size === 1) { const [q] = this.ps.values(); q.x0 = q.x; q.y0 = q.y; this.dragging = true; } // the finger left behind carries on dragging
  }
  cancel(id) { this.ps.delete(id); this.spent = true; }
  spread() { const [a, b] = [...this.ps.values()]; return Math.hypot(a.x - b.x, a.y - b.y); }
}
