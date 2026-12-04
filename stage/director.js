// The director: plays a battle's events as a sequence of timed steps, and keeps background flourishes running beside it.
//
// A step is { dur, start?, tick?(k), end? }: start when it begins, tick with its progress 0..1, end when it is over.
// Every step must leave the stage in its final state by end(), so that any part of a sequence can be accelerated
// or skipped without changing what the screen settles on. A step that sets `hold` stops the sequence until
// release() (a conversation waiting to be read).
//
// Speed: the player's setting (normal, fast, instant) times a boost while a button is held. Hitstop freezes the
// sequence for a moment on impact; background tweens keep running so sparks still fly while the blow lands.
export const SPEEDS = { normal: 1, fast: 2.2, instant: Infinity };

export class Director {
  constructor() {
    this.queue = []; this.step = null; this.held = false;
    this.tweens = []; this.freeze = 0;
    this.speed = 'normal'; this.boost = 1;
  }
  get busy() { return !!this.step || this.queue.length > 0; }
  get rate() { return SPEEDS[this.speed] * this.boost; }
  get instant() { return this.rate === Infinity; }

  /** Append steps to the sequence. */
  push(...steps) { for (const s of steps) if (s) this.queue.push(s); }
  /** A step that only calls fn, at once. */
  call(fn) { this.push({ dur: 0, start: fn }); }
  wait(ms) { this.push({ dur: ms }); }
  /** Several steps that run side by side as one: it lasts as long as the longest. */
  par(...steps) {
    steps = steps.filter(Boolean);
    const dur = Math.max(0, ...steps.map((s) => s.dur));
    const st = steps.map(() => ({ on: false, done: false }));
    const run = (k) => steps.forEach((s, i) => {
      const t = k * dur, S = st[i];
      if (!S.on && t >= 0) { S.on = true; s.start && s.start(); }
      if (S.done) return;
      const p = s.dur ? Math.min(1, t / s.dur) : 1;
      s.tick && s.tick(p);
      if (p >= 1) { S.done = true; s.end && s.end(); }
    });
    return { dur, start: () => run(0), tick: run, end: () => run(1) };
  }
  /** A flourish beside the sequence, which nothing waits on. */
  tween(dur, tick, end) { const t = { dur, t: 0, tick, end }; this.tweens.push(t); if (this.instant) this.finishTween(t); return t; }
  finishTween(t) { t.tick && t.tick(1); t.end && t.end(); t.done = true; }
  hitstop(ms) { if (!this.instant) this.freeze = Math.max(this.freeze, ms); }
  release() { this.held = false; }

  update(dt) {
    const rate = this.rate;
    if (rate === Infinity) { this.flush(); return; }
    const d = dt * rate;
    for (const t of this.tweens) {
      if (t.done) continue;
      t.t += d; const k = Math.min(1, t.t / t.dur);
      t.tick && t.tick(k);
      if (k >= 1) { t.done = true; t.end && t.end(); }
    }
    this.tweens = this.tweens.filter((t) => !t.done);
    if (this.freeze > 0) { this.freeze -= d; return; }
    let budget = d;
    while (budget > 0 || (this.step && !this.step.dur)) {
      if (this.held) break;
      if (!this.step) {
        this.step = this.queue.shift(); if (!this.step) break;
        this.step.t = 0; this.step.start && this.step.start();
        if (this.held) break;
      }
      const s = this.step, use = Math.min(s.dur - s.t, budget);
      s.t += use; budget -= use;
      s.tick && s.tick(s.dur ? s.t / s.dur : 1);
      if (s.t >= s.dur) { s.end && s.end(); this.step = null; }
      if (this.freeze > 0) break;
    }
  }
  /** Run everything that is left, at once, up to a conversation. */
  flush() {
    for (const t of this.tweens) if (!t.done) this.finishTween(t);
    this.tweens = []; this.freeze = 0;
    for (let guard = 0; guard < 10000; guard++) {
      if (this.held) return;
      if (!this.step) { this.step = this.queue.shift(); if (!this.step) return; this.step.t = 0; this.step.start && this.step.start(); if (this.held) return; }
      const s = this.step; s.tick && s.tick(1); s.end && s.end(); this.step = null;
    }
  }
}
