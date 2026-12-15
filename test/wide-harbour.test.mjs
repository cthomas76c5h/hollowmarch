// Cassiel harbour (Chapter 7), expanded (rules/wide-harbour.js): the chapter carried onto the new harbour must find the
// same ground everywhere it names (the winch, the landing stages, the west steps, the beach), the mole must still be
// one stone wide and the only way to the winch on foot, and the company must be no further from the winch than it was
// plus the mole's own growth. morna.js chainDress, which game.js applies, moves nothing: it drops the first boat or
// prices the marines, so the chapter as written is the chapter as fought.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../rules/engine.js';
import { CHAPTERS } from '../rules/campaign.js';
import { remapper, relocate } from '../rules/wide.js';
import { CHAIN_ROWS, CHAIN_DEPLOY, WINCH } from '../rules/csmap.js';
import * as HB from '../rules/wide-harbour.js';

const field = { remap: remapper({ xs: HB.XS, ys: HB.YS, moves: HB.MOVES }), moved: HB.MOVED, rows: HB.ROWS };
const passable = (c) => Number.isFinite(E.COST.foot[c]);
function places(obj, out = []) {
  if (Array.isArray(obj)) obj.forEach((e) => places(e, out));
  else if (obj && typeof obj === 'object') for (const [k, v] of Object.entries(obj)) {
    if (k === 'at' && Array.isArray(v) && v.length === 2 && Number.isFinite(v[0])) out.push({ at: v, what: obj.note || obj.tag || k });
    else places(v, out);
  }
  return out;
}
/** foot distance from (x, y) to every tile, by the engine's costs */
function walk(rows, [sx, sy]) {
  const H = rows.length, W = rows[0].length, d = Array.from({ length: H }, () => new Array(W).fill(Infinity)), q = [[sx, sy]]; d[sy][sx] = 0;
  while (q.length) { const [x, y] = q.shift(); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy;
    if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue; const c = E.COST.foot[rows[ny][nx]]; if (!Number.isFinite(c) || d[y][x] + c >= d[ny][nx]) continue; d[ny][nx] = d[y][x] + c; q.push([nx, ny]); } }
  return d;
}

test('the harbour, expanded: its shape, its armies, its keeps', () => {
  const { ROWS, TW, TH } = HB, ch = CHAPTERS.find((c) => c.id === 'harbour');
  assert.ok(TW >= 32 && TH >= 24, `${TW}×${TH}`);
  assert.equal(ROWS.length, TH); ROWS.forEach((r, y) => assert.equal(r.length, TW, `row ${y}`));
  for (const side of ['blue', 'red']) for (const [x, y] of HB.DEPLOY[side]) assert.ok(passable(ROWS[y][x]), `${side} slot ${x},${y} on "${ROWS[y][x]}"`);
  assert.ok(HB.DEPLOY.blue.length >= ch.blue.length + 1 && HB.DEPLOY.red.length >= ch.red.length);
  assert.equal(ROWS[HB.KEEP.blue[1]][HB.KEEP.blue[0]], 'F', 'the company holds the harbour watch post (it recruits)');
  assert.equal(ROWS[HB.KEEP.red[1]][HB.KEEP.red[0]], 'd', "the marines' keep is the beach their boat ran up on");
  // nothing new to capture or recruit at: one watch post and one counting house, as before
  const count = (rows, c) => rows.join('').split(c).length - 1;
  for (const c of ['F', 'v', 'C', 'T']) assert.equal(count(ROWS, c), count(CHAIN_ROWS, c), `as many "${c}" as the old harbour`);
});

test('the harbour, expanded: the winch, the stages, the steps and the beach land on the same ground', () => {
  const ch = CHAPTERS.find((c) => c.id === 'harbour'), before = places(ch), after = places(relocate(ch, field));
  assert.ok(before.length >= 12, 'the winch and every boat');
  assert.equal(after.length, before.length);
  before.forEach((b, i) => {
    const [ox, oy] = b.at, [nx, ny] = after[i].at;
    assert.equal(HB.ROWS[ny][nx], CHAIN_ROWS[oy][ox], `"${b.what}" was on "${CHAIN_ROWS[oy][ox]}" at ${ox},${oy}, is on "${HB.ROWS[ny][nx]}" at ${nx},${ny}`);
  });
  assert.deepEqual(relocate(ch, field).scenario.winch.at, [23, 7]);
});

test('the harbour, expanded: the mole is one stone wide, the only way to the winch, and not much longer', () => {
  const R = HB.ROWS, [wx, wy] = field.remap(WINCH[0], WINCH[1]);
  // one stone wide: every mole stone has at most two mole neighbours
  for (let y = 0; y < R.length; y++) for (let x = 0; x < R[0].length; x++) if (R[y][x] === 'o') {
    const n = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([dx, dy]) => 'oC'.includes((R[y + dy] || '')[x + dx] || '~')).length;
    assert.ok(n <= 2, `the mole at ${x},${y} is more than one stone wide`);
  }
  // the only way: block the mole's foot and the winch is out of reach on foot
  const cut = R.map((r, y) => (y === 12 ? r.slice(0, 18) + '~' + r.slice(19) : r));
  const from = HB.DEPLOY.blue[0];
  assert.ok(Number.isFinite(walk(R, from)[wy][wx]));
  assert.equal(walk(cut, from)[wy][wx], Infinity, 'no other way out to the winch');
  // the walk: the nearest of the company to the winch, old and new
  const near = (rows, slots, [tx, ty]) => Math.min(...slots.map((s) => walk(rows, s)[ty][tx]));
  const was = near(CHAIN_ROWS, CHAIN_DEPLOY.blue, WINCH), now = near(R, HB.DEPLOY.blue, [wx, wy]);
  assert.ok(now >= was && now <= was + 4, `the walk to the winch was ${was}, is ${now}`);
  // the marines' walk from their beach to the mole's foot is what it was, give or take a step
  const foot = (rows, slots, t) => Math.min(...slots.map((s) => walk(rows, s)[t[1]][t[0]]));
  const mw = foot(CHAIN_ROWS, CHAIN_DEPLOY.red, [11, 8]), mn = foot(R, HB.DEPLOY.red, [18, 13]);
  assert.ok(Math.abs(mn - mw) <= 1, `the marines' walk to the mole was ${mw}, is ${mn}`);
});
