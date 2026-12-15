// Cassiel's quarter (Chapter 6, The Moneychangers), expanded (rules/wide-cassiel.js): the chapter as game.js dresses it
// (morna.js dress: Ulla Hask's company up the west quay steps, the Hollow Folk out of the old wood, the quay's day-hire),
// carried onto the new quarter, must find the same ground everywhere it names: the strongroom's alcoves, the chapel,
// every counting house and watch post Bain holds, every column's entry. The battle of money must pay and hire as it did.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../rules/engine.js';
import { CHAPTERS } from '../rules/campaign.js';
import { remapper, relocate } from '../rules/wide.js';
import * as CS from '../rules/csmap.js';
import * as WIDE from '../rules/wide-cassiel.js';

const f = { remap: remapper({ xs: WIDE.XS, ys: WIDE.YS, moves: WIDE.MOVES }), moved: WIDE.MOVED, rows: WIDE.ROWS };
const passable = (c) => Number.isFinite(E.COST.foot[c]);
function places(obj, out = []) {
  if (Array.isArray(obj)) obj.forEach((e) => places(e, out));
  else if (obj && typeof obj === 'object') for (const [k, v] of Object.entries(obj)) {
    if (k === 'at' && Array.isArray(v) && v.length === 2 && Number.isFinite(v[0])) out.push({ at: v, what: obj.title || obj.tag || obj.note || 'a place' });
    else places(v, out);
  }
  return out;
}
// morna.js (a browser module: cassiel.js paints at import): the columns dress() adds, with where they come in
const HASK = { turn: 3, side: 'blue', at: [1, 7], tag: 'hask', units: [] };
const FOREST = { turn: 2, side: 'blue', at: CS.FOREST_WAY[0], tag: 'forestway', units: [] };
const CACHE = { at: [11, 0], title: 'A loose stone in the alley' }; // fields.js cassiel16's cache
function dressed() {
  const ch = CHAPTERS.find((c) => c.id === 'cassiel');
  return { ...ch, scenario: { ...ch.scenario, reinforce: [...ch.scenario.reinforce, HASK, FOREST], visits: [...ch.scenario.visits, CACHE] } };
}
const count = (rows, c) => rows.join('').split(c).length - 1;

test('Cassiel 32×24: its shape, its armies\' slots, its keeps', () => {
  assert.equal(WIDE.ROWS.length, WIDE.TH); WIDE.ROWS.forEach((r, y) => assert.equal(r.length, WIDE.TW, `row ${y}`));
  for (const side of ['blue', 'red']) for (const [x, y] of WIDE.DEPLOY[side]) assert.ok(passable(WIDE.ROWS[y][x]), `${side} slot ${x},${y} on "${WIDE.ROWS[y][x]}"`);
  assert.ok(WIDE.DEPLOY.blue.length >= CS.DEPLOY.blue.length && WIDE.DEPLOY.red.length >= CS.DEPLOY.red.length);
  // Bain in the strongroom, Ysolde on the vault gate, the house guard on the stair: the first three slots, as before
  assert.deepEqual(WIDE.DEPLOY.red.slice(0, 3).map(([x, y]) => WIDE.ROWS[y][x]), CS.DEPLOY.red.slice(0, 3).map(([x, y]) => CS.ROWS[y][x]));
  assert.deepEqual(WIDE.KEEP.red, f.remap(...CS.KEEP.red)); assert.equal(WIDE.ROWS[WIDE.KEEP.red[1]][WIDE.KEEP.red[0]], 'C');
  // the battle of money pays and hires as it did: the same counting houses (and alcoves), watch posts, chapel, strongroom
  for (const c of 'vFTC') assert.equal(count(WIDE.ROWS, c), count(CS.ROWS, c), `as many "${c}" as before`);
});

test('Cassiel: the chapter, as dressed, lands on the same ground everywhere it names', () => {
  const ch = dressed(), before = places(ch), after = places(relocate(ch, f));
  assert.equal(after.length, before.length);
  before.forEach((b, i) => {
    const [ox, oy] = b.at, [nx, ny] = after[i].at, was = CS.ROWS[oy][ox], now = WIDE.ROWS[ny][nx];
    assert.equal(now, was, `"${b.what}" was on "${was}" at ${ox},${oy}, is on "${now}" at ${nx},${ny}`);
  });
  // the columns come in on the quay, the west steps, the old wood: at an edge or on the town's own ground
  for (const r of relocate(ch, f).scenario.reinforce) { const [x, y] = r.at; assert.ok(passable(WIDE.ROWS[y][x]), `${r.tag} enters on "${WIDE.ROWS[y][x]}"`); }
});

test('Cassiel: what Bain holds when the battle opens (scenario.own) is the same ground', () => {
  for (const [x, y] of [...CS.COUNTING, CS.HILL_POST, CS.HARBOUR_POST, CS.LEDGERS, CS.HOARD]) {
    const [nx, ny] = f.remap(x, y); assert.equal(WIDE.ROWS[ny][nx], CS.ROWS[y][x], `${x},${y} -> ${nx},${ny}`);
  }
});

test('Cassiel: relocate carries scenario.own ([x, y, side]) onto the new quarter', { todo: 'rules/wide.js relocate remaps only `at` and `tiles`: Bain\'s counting houses and watch posts would be held on the old coordinates' }, () => {
  const ch = CHAPTERS.find((c) => c.id === 'cassiel'), own = relocate(ch, f).scenario.own;
  own.forEach(([x, y, side], i) => { const [ox, oy] = ch.scenario.own[i]; assert.deepEqual([x, y], f.remap(ox, oy)); assert.equal(side, ch.scenario.own[i][2]); });
});

test('Cassiel: the vault keeps one way in: the gate at the top of the stair', () => {
  // flood from the strongroom over passable ground that isn't hill-from-outside: the only tile leading out of the court is the gate
  const R = WIDE.ROWS, inside = (x, y) => x > 20 && x < 31 && y > 1 && y < 7;
  const exits = [];
  for (let y = 0; y < WIDE.TH; y++) for (let x = 0; x < WIDE.TW; x++) if (inside(x, y) && passable(R[y][x]))
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const a = x + dx, b = y + dy; if (!inside(a, b) && R[b] && passable(R[b][a])) exits.push([a, b]); }
  assert.deepEqual(exits, [[25, 7]]);
  assert.equal(R[8][25], '-'); // and the stair below it
});
