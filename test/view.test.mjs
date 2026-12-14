// The battlefield camera (stage/view.js) and the pointer gestures (stage/gesture.js): transforms, cursor-centred zoom,
// pinch, bounds, click-versus-drag, and that the camera never changes a battle.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { View, wheelIntent, SW, SH } from '../stage/view.js';
import { Gestures } from '../stage/gesture.js';
import * as E from '../rules/engine.js';

const near = (a, b, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} ≈ ${b}`);
const settle = (v) => { for (let i = 0; i < 400; i++) v.update(16); };

test('screen and world are inverse transforms, at any zoom and pan', () => {
  const v = new View();
  for (const [z, x, y] of [[1, 0, 0], [2, 40, 30], [2.7, 150, 100], [3, 213.3, 120]]) {
    v.tz = v.z = z; v.x = v.tx = x; v.y = v.ty = y; v.clampAll();
    for (const [sx, sy] of [[0, 0], [160, 90], [319, 179], [12.5, 77.25]]) {
      const [wx, wy] = v.toWorld(sx, sy), [bx, by] = v.toScreen(wx, wy);
      near(bx, sx); near(by, sy);
    }
  }
});

test('it starts fitted: the whole field, world and screen the same', () => {
  const v = new View();
  assert.equal(v.z, 1); assert.deepEqual(v.toWorld(100, 50), [100, 50]); assert.ok(v.fitted);
});

test('wheel zoom keeps the point under the cursor fixed, while easing and after', () => {
  const v = new View();
  const at = [250, 40], w0 = v.toWorld(...at);
  v.zoomAt(...at, 2);
  for (let i = 0; i < 30; i++) { v.update(16); const w = v.toWorld(...at); near(w[0], w0[0], 1e-6); near(w[1], w0[1], 1e-6); }
  settle(v); near(v.z, 2);
  const w = v.toWorld(...at); near(w[0], w0[0]); near(w[1], w0[1]);
});

test('zoom is clamped to its limits, and out past fit is fit', () => {
  const v = new View({ max: 3 });
  for (let i = 0; i < 10; i++) v.zoomAt(160, 90, 2, true);
  assert.equal(v.z, 3);
  for (let i = 0; i < 10; i++) v.zoomAt(10, 10, 0.5, true);
  assert.equal(v.z, 1); assert.equal(v.x, 0); assert.equal(v.y, 0);
});

test('the view never leaves the field: pans and zooms at the corners are bounded', () => {
  const v = new View();
  v.zoomAt(0, 0, 2, true);
  v.panBy(500, 500); assert.equal(v.x, 0); assert.equal(v.y, 0);
  v.panBy(-5000, -5000); near(v.x, SW - SW / 2); near(v.y, SH - SH / 2);
  v.zoomAt(319, 179, 0.5, true); assert.equal(v.x, 0); assert.equal(v.y, 0);
});

test('a drag moves the field with the finger: the grabbed world point stays under it', () => {
  const v = new View(); v.zoomAt(160, 90, 2, true);
  const grab = v.toWorld(100, 80);
  v.panBy(-30, 12);
  const w = v.toWorld(70, 92); near(w[0], grab[0]); near(w[1], grab[1]);
});

test('a field bigger than the screen fits by zooming out, and a narrow one is centred', () => {
  const big = new View({ w: 640, h: 360 });
  near(big.min, 0.5); assert.deepEqual(big.visible(), [0, 0, 640, 360]);
  const tall = new View({ w: 320, h: 400 });
  const [x, , w] = tall.visible(); near(x + w / 2, 160);
});

test('keepInView glides to a tile near the edge, and leaves a visible one alone', () => {
  const v = new View(); v.zoomAt(0, 0, 2, true);
  assert.equal(v.keepInView(40, 40, 16, 16), false);
  assert.equal(v.keepInView(300, 160, 16, 16), true);
  settle(v);
  const [x, y, w, h] = v.visible();
  assert.ok(300 >= x && 316 <= x + w && 160 >= y && 176 <= y + h);
});

test('reduced motion: the camera arrives at once', () => {
  const v = new View(); v.zoomAt(100, 100, 2); v.update(16, true); assert.equal(v.z, 2); assert.equal(v.moving, false);
});

test('edge scrolling drifts only when zoomed in and the mouse is at the edge', () => {
  const v = new View(); v.edge(1, 90, 100); assert.equal(v.x, 0);
  v.zoomAt(160, 90, 2, true); const x0 = v.x;
  v.edge(160, 90, 100); assert.equal(v.x, x0);
  v.edge(318, 90, 100); assert.ok(v.x > x0);
});

test('wheel: a mouse wheel zooms, ctrl+wheel (a trackpad pinch) zooms, a sideways scroll pans', () => {
  assert.ok(wheelIntent({ deltaY: -100 }).zoom > 1);
  assert.ok(wheelIntent({ deltaY: 3, deltaMode: 1 }).zoom < 1);
  assert.ok(wheelIntent({ deltaY: -4, ctrlKey: true }).zoom > 1);
  assert.deepEqual(wheelIntent({ deltaX: 20, deltaY: 2 }).pan, [-20, -2]);
  assert.ok(wheelIntent({ deltaY: 10, shiftKey: true }).pan);
});

// ------------------------------------------------------------------ gestures
const rec = () => { const log = []; return { log, on: { tap: (...a) => log.push(['tap', ...a]), pan: (...a) => log.push(['pan', ...a]), pinch: (...a) => log.push(['pinch', ...a]), hover: (...a) => log.push(['hover', ...a]) } }; };

test('a still press is a tap', () => {
  const { log, on } = rec(), g = new Gestures(on, () => 3);
  g.down(1, 50, 50); g.move(1, 51, 50); g.up(1, 51, 50);
  assert.deepEqual(log.filter((e) => e[0] === 'tap'), [['tap', 51, 50, 0]]);
  assert.equal(log.filter((e) => e[0] === 'pan').length, 0);
});

test('a press that travels is a drag: it pans by the whole distance and never taps', () => {
  const { log, on } = rec(), g = new Gestures(on, () => 3);
  g.down(1, 50, 50); g.move(1, 52, 50); g.move(1, 60, 54); g.move(1, 50, 50); g.up(1, 50, 50); // even back where it started
  assert.equal(log.filter((e) => e[0] === 'tap').length, 0);
  const pans = log.filter((e) => e[0] === 'pan'), sum = pans.reduce((a, e) => [a[0] + e[1], a[1] + e[2]], [0, 0]);
  assert.deepEqual(sum, [0, 0]); assert.deepEqual(pans[0], ['pan', 10, 4]);
});

test('two fingers pinch: the scale follows their spread, and lifting them never taps', () => {
  const { log, on } = rec(), g = new Gestures(on, () => 3);
  g.down(1, 100, 90); g.down(2, 120, 90);
  g.move(2, 140, 90); // spread 20 -> 40
  const p = log.find((e) => e[0] === 'pinch'); near(p[3], 2); near(p[1], 120);
  g.up(1, 100, 90); g.move(2, 150, 90); g.up(2, 150, 90);
  assert.equal(log.filter((e) => e[0] === 'tap').length, 0);
});

test('pinching a View about the fingers keeps the pinched point under them', () => {
  const v = new View(), g = new Gestures({ pan: (dx, dy) => v.panBy(dx, dy), pinch: (x, y, f) => v.zoomAt(x, y, f, true) }, () => 3);
  v.zoomAt(160, 90, 1.5, true); // off the edges, so the bounds don't hold the pan back
  const mid = v.toWorld(150, 90);
  g.down(1, 140, 90); g.down(2, 160, 90); g.move(1, 130, 90); g.move(2, 170, 90);
  near(v.z, 3); const w = v.toWorld(150, 90); near(w[0], mid[0]); near(w[1], mid[1]);
});

test('a mouse moving with no button down only hovers', () => {
  const { log, on } = rec(), g = new Gestures(on);
  g.move(1, 10, 10); assert.deepEqual(log, [['hover', 10, 10]]);
});

test('right button: a still right-click is a tap with button 2 (go back); a right-drag pans', () => {
  const { log, on } = rec(), g = new Gestures(on, () => 3);
  g.down(1, 5, 5, 2); g.up(1, 5, 5); g.down(1, 5, 5, 2); g.move(1, 40, 5); g.up(1, 40, 5);
  assert.deepEqual(log.filter((e) => e[0] === 'tap'), [['tap', 5, 5, 2]]);
  assert.ok(log.some((e) => e[0] === 'pan'));
});

// ------------------------------------------------------------------ the camera and the rules
test('the camera modules know nothing of the rules, the clock or the dice', () => {
  for (const f of ['../stage/view.js', '../stage/gesture.js']) {
    const src = readFileSync(new URL(f, import.meta.url), 'utf8');
    assert.ok(!/import/.test(src), `${f} imports nothing`);
    assert.ok(!/Math\.random|Date\.now|performance\.now|document|window/.test(src), `${f} is pure`);
  }
});

test('a battle plays out the same however the camera is moved between actions', () => {
  const run = (cam) => {
    const B = E.newBattle({ map: 'ford', blue: ['duelist', 'reaver', 'archer'], red: ['reaver', 'duelist', 'archer'], seed: 5 });
    const v = new View();
    for (let k = 0; k < 400 && !B.over; k++) {
      const a = E.aiAction(B, E.POLICIES.tactician);
      if (cam) { v.zoomAt((k * 37) % 320, (k * 11) % 180, k % 2 ? 1.7 : 0.6); v.panBy(k % 7 - 3, k % 5 - 2); v.update(16); }
      if (!a) E.endPhase(B); else E.apply(B, a);
    }
    return JSON.stringify(B.units.map((u) => [u.x, u.y, u.hp, u.dead])) + B.over + B.turn;
  };
  assert.equal(run(true), run(false));
});
