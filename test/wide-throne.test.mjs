// The halls under the capital, expanded (rules/wide-throne.js): the Throne Below and the royal cellars, as game.js dresses
// them (capital.js: the Hollow Folk up the water-road; genealogist.js: the lamps, the water-road through the old wall,
// Edric's knots, Avel's shelves), carried onto the new halls, must find the same ground everywhere they name. In the
// cellars the fire's clock must be what it was: each roll catches on the same turn, counted from the same shelves.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../rules/engine.js';
import { CHAPTERS } from '../rules/campaign.js';
import { remapper, relocate } from '../rules/wide.js';
import * as TB from '../rules/tbmap.js';
import * as CE from '../rules/cemap.js';
import { THRONE, CELLARS } from '../rules/wide-throne.js';
import { dress as ceDress } from '../genealogist.js';

const field = (data, old) => ({ remap: remapper({ xs: data.XS, ys: data.YS, moves: data.MOVES }), moved: data.MOVED || {}, rows: data.ROWS, old });
function places(obj, out = []) {
  if (Array.isArray(obj)) obj.forEach((e) => places(e, out));
  else if (obj && typeof obj === 'object') for (const [k, v] of Object.entries(obj)) {
    if (k === 'at' && Array.isArray(v) && v.length === 2 && Number.isFinite(v[0])) out.push({ at: v, what: obj.title || obj.tag || obj.note || 'a place' });
    else if (k === 'tiles' && Array.isArray(v)) v.forEach((at) => out.push({ at, what: `${obj.id || 'a shift'}'s tile` }));
    else places(v, out);
  }
  return out;
}
const passable = (c) => Number.isFinite(E.COST.foot[c]);
function shape(D, w, h) {
  assert.equal(D.ROWS.length, D.TH); D.ROWS.forEach((r, y) => assert.equal(r.length, D.TW, `row ${y}`));
  assert.ok(D.TW <= w + 2 && D.TH <= h + 2 && D.TW * D.TH > 20 * 11 * 1.4, `${D.TW}×${D.TH}: grown, and still a modest hall`);
  for (const side of ['blue', 'red']) {
    const seen = new Set();
    for (const [x, y] of D.DEPLOY[side]) { assert.ok(passable(D.ROWS[y][x]) || D.ROWS[y][x] === 'C', `${side} slot ${x},${y} on "${D.ROWS[y][x]}"`); assert.ok(!seen.has(`${x},${y}`)); seen.add(`${x},${y}`); }
  }
  // the hall is closed: nothing open on its edge but the doors, the stairs and the seat
  D.ROWS.forEach((r, y) => [...r].forEach((c, x) => { if (x === 0 || y === 0 || x === D.TW - 1 || y === D.TH - 1) assert.ok('#-Co'.includes(c), `edge ${x},${y} "${c}"`); }));
}
/** every named place before and after the move stands on the same kind of ground */
function same(ch, f, old) {
  const before = places(ch), after = places(relocate(ch, f));
  assert.equal(after.length, before.length);
  before.forEach((b, i) => {
    const [ox, oy] = b.at, [nx, ny] = after[i].at;
    assert.equal(f.rows[ny][nx], old[oy][ox], `"${b.what}" was on "${old[oy][ox]}" at ${ox},${oy}, is on "${f.rows[ny][nx]}" at ${nx},${ny}`);
  });
}

test('the Throne Below, expanded: its shape, its armies, the seat', () => {
  shape(THRONE, 28, 18);
  assert.equal(THRONE.ROWS[THRONE.KEEP.red[1]][THRONE.KEEP.red[0]], 'C', 'the Throne is red\'s keep, and the seat to hold');
  assert.equal(THRONE.ROWS[THRONE.KEEP.blue[1]][THRONE.KEEP.blue[0]], '-', 'the company comes down the well-stair');
  const ch = CHAPTERS.find((c) => c.id === 'throne');
  assert.ok(THRONE.DEPLOY.red.length >= ch.red.length && THRONE.DEPLOY.blue.length >= 12);
  const f = field(THRONE, TB.ROWS), [tx, ty] = f.remap(...TB.THRONE);
  assert.deepEqual([tx, ty], THRONE.KEEP.red);
});

test('the Throne Below, expanded: vaults, stairs, the water-road and the cache land on the same ground', () => {
  const f = field(THRONE, TB.ROWS), ch = CHAPTERS.find((c) => c.id === 'throne');
  // capital.js dress, the Hollow Folk's leverage: two bows up the old water-road on turn 2
  const folk = { turn: 2, side: 'blue', tag: 'folk', at: TB.WATERWAY, note: 'Hollow Folk, up the old water-road, on the company\'s side!', units: [] };
  const dressed = { ...ch, scenario: { ...ch.scenario, reinforce: [...ch.scenario.reinforce, folk] } };
  same(dressed, f, TB.ROWS);
  for (const r of relocate(dressed, f).scenario.reinforce) assert.equal(f.rows[r.at[1]][r.at[0]], 'o', `${r.tag} comes in on the floor`);
  // the sapper's pack (fields.js throne caches): in the south-east vault
  const [cx, cy] = f.remap(18, 9); assert.equal(f.rows[cy][cx], 'T');
  // the stairs the Hand come down are still behind the far vaults' walls, not in the open hall
  for (const at of Object.values(TB.STAIRS)) { const [x, y] = f.remap(...at); assert.ok(y === 1 || y === THRONE.TH - 2, `stair at ${x},${y}`); }
});

test('the royal cellars, expanded: its shape, its armies, the desk and the stair down', () => {
  shape(CELLARS, 28, 18);
  const f = field(CELLARS, CE.ROWS);
  assert.deepEqual(f.remap(...CE.DESK), CELLARS.KEEP.red); assert.equal(CELLARS.ROWS[CELLARS.KEEP.red[1]][CELLARS.KEEP.red[0]], 'C');
  const [sx, sy] = f.remap(...CE.STAIR_DOWN); assert.equal(CELLARS.ROWS[sy][sx], '-');
  const [dx, dy] = f.remap(...CE.DOOR); assert.equal(CELLARS.ROWS[dy][dx], 'o', 'the one way through the old wall');
  const wall = dx; CELLARS.ROWS.forEach((r, y) => { if (y > 0 && y < CELLARS.TH - 1 && y !== dy) assert.ok('#~'.includes(r[wall]), `the old wall is whole at ${wall},${y}`); });
});

test('the royal cellars, expanded: every roll, the water-road and the vaults land on the same ground, whatever the company knows', () => {
  const f = field(CELLARS, CE.ROWS), ch = CHAPTERS.find((c) => c.id === 'genealogist');
  const save = { flags: {}, joined: { 'Master Merrin Lisle': 1 }, record: { coins: 1 }, leverage: { forestWay: 1 }, found: { square: { talked: ['Captain of the Palace Guard'] } } };
  const dressed = ceDress(ch, save);
  assert.ok(dressed.scenario.visits.some((v) => v.title === 'Avel\'s shelves') && dressed.scenario.shifts.length, 'dressed with all it can know');
  const { fire, ...scenario } = dressed.scenario; // the fire's tiles are checked by the clock below
  same({ ...dressed, scenario }, f, CE.ROWS);
});

test('the royal cellars, expanded: the fire takes each roll on the turn it did', () => {
  // the engine's spread (rules/engine.js burn): every turn, each burning tile catches the wood beside it
  const clock = (rows, from) => {
    const h = rows.length, w = rows[0].length, at = new Map(); let now = from.map(([x, y]) => [x, y]), t = 1;
    for (const [x, y] of now) at.set(`${x},${y}`, t);
    while (now.length) { t++; const next = [];
      for (const [x, y] of now) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy, k = `${nx},${ny}`;
        if (nx >= 0 && ny >= 0 && nx < w && ny < h && E.FLAMMABLE.has(rows[ny][nx]) && !at.has(k)) { at.set(k, t); next.push([nx, ny]); } }
      now = next; }
    return at;
  };
  const f = field(CELLARS, CE.ROWS), before = clock(CE.ROWS, CE.FIRE), after = clock(CELLARS.ROWS, CE.FIRE.map(([x, y]) => f.remap(x, y)));
  for (const [x, y] of CE.FIRE) { const [nx, ny] = f.remap(x, y); assert.equal(CELLARS.ROWS[ny][nx], 'f', `the fire is lit in the stacks at ${nx},${ny}`); }
  for (const [name, [x, y]] of Object.entries(CE.AT)) {
    const was = before.get(`${x},${y}`), [nx, ny] = f.remap(x, y);
    assert.equal(after.get(`${nx},${ny}`), was, `${name}: caught on turn ${was} before, ${after.get(`${nx},${ny}`)} now`);
  }
  assert.equal(after.size, before.size, 'the same wood to burn, no more');
});

test('the royal cellars, expanded: the fire is moved with the rest of the chapter, onto the same shelves', () => {
  const f = field(CELLARS, CE.ROWS), ch = CHAPTERS.find((c) => c.id === 'genealogist');
  const lit = relocate(ch, f).scenario.fire.at;
  assert.deepEqual(lit, CE.FIRE.map(([x, y]) => f.remap(x, y)), 'every shelf the fire starts on, carried over');
  for (const [x, y] of lit) assert.equal(f.rows[y][x], 'f', `fire at ${x},${y}`);
});
