// Act II, the Hollowwood (docs/ACT_II_PLAN.md): fire as the battle's rule. It spreads through woods and houses, stops at
// open ground, takes what it reaches, drives people out without killing them; the woodwise walk where it has been.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../rules/engine.js';

/** a bare field: `rows` as the ground, units placed by hand */
function field(rows, blue, red, at, scenario = {}) {
  const B = E.newBattle({ blue, red, rules: { fog: false, turnLimit: 30 }, scenario: { promoteAt: Infinity, ...scenario } });
  const w = B.M.w, h = B.M.h, t = Array(w * h).fill('.');
  rows.forEach((r, y) => [...r].forEach((c, x) => { t[y * w + x] = c; }));
  B.M = { ...B.M, t: t.join('') };
  B.units.forEach((u, i) => { [u.x, u.y] = at[i]; });
  B.cache.clear(); B.threat = null;
  return B;
}
const tile = (B, x, y) => B.M.t[y * B.M.w + x];
/** run the clock to the start of red's phase on turn n */
function toRed(B, n) { const ev = []; for (let k = 0; k < 200 && !(B.turn === n && B.side === 'red'); k++) { assert.ok(!B.over, `over: ${B.reason}`); ev.push(...E.endPhase(B)); } return ev; }

test('the fire is lit on its turn, spreads one tile a turn through the wood, and stops at open ground', () => {
  const B = field(['ffff.f'], ['duelist'], ['duelist'], [[0, 5], [10, 5]], { fire: { turn: 2, at: [[0, 0]], note: 'They fire the wood.' } });
  const ev = toRed(B, 2);
  assert.equal(tile(B, 0, 0), 'b');
  assert.ok(ev.some((e) => e.type === 'fire' && e.note === 'They fire the wood.'));
  toRed(B, 3); assert.equal(tile(B, 1, 0), 'b');
  toRed(B, 4); assert.equal(tile(B, 2, 0), 'b'); assert.equal(tile(B, 0, 0), 'a', 'two turns burning, then ash');
  toRed(B, 7); assert.equal(tile(B, 3, 0), 'a');
  assert.equal(tile(B, 4, 0), '.', 'open ground does not burn');
  assert.equal(tile(B, 5, 0), 'f', 'and the wood beyond the break is safe');
});

test('a house the fire reaches is lost, with whoever was waiting in it', () => {
  const B = field(['fv'], ['duelist'], ['duelist'], [[0, 5], [10, 5]], { fire: { turn: 1, at: [[0, 0]] }, visits: [{ at: [1, 0], title: 'A house', item: 'vulnerary', text: '...' }] });
  toRed(B, 1); assert.ok(B.visits[1]);
  const ev = toRed(B, 2);
  assert.ok(!B.visits[1]);
  assert.ok(ev.some((e) => e.type === 'lost' && e.by === 'fire' && e.title === 'A house'));
  assert.ok(B.razedAt.includes(1));
});

test('fire drives people out but never kills them; the woodwise are not scorched', () => {
  const B = field(['ff'], [{ cls: 'duelist', name: 'A' }, { cls: 'archer', name: 'Rook', woodwise: true }], ['duelist'], [[1, 0], [0, 0], [10, 5]], { fire: { turn: 1, at: [[0, 0], [1, 0]], dmg: 30 } });
  const ev = toRed(B, 1);
  const a = B.units[0], rook = B.units[1];
  assert.equal(a.hp, 1);
  assert.equal(rook.hp, rook.maxhp);
  assert.ok(ev.some((e) => e.type === 'scorch' && e.uid === a.id));
});

test('nobody walks into fire but the woodwise; a wood is a road to them', () => {
  const B = field(['.bff.'], [{ cls: 'archer', name: 'Rook', woodwise: true }, { cls: 'archer', name: 'Maud' }], ['duelist'], [[0, 0], [0, 1], [10, 5]]);
  const rook = B.units[0], maud = B.units[1];
  const r = new Set(E.reach(B, rook).tiles), m = new Set(E.reach(B, maud).tiles), w = B.M.w;
  assert.ok(r.has(2), 'Rook crosses the burning tile');
  assert.ok(r.has(4), 'and the wood beyond costs Rook a step a tile');
  assert.ok(!m.has(1), 'Maud cannot walk into fire');
  assert.equal(E.costOf(rook).f, 1); assert.equal(E.costOf(maud).f, 2);
  assert.equal(E.COST.foot.b, Infinity); assert.equal(E.COST.foot.a, 1);
  void w;
});

test('some people only come out for certain of the company (visit.only)', () => {
  const B = field(['....'], [{ cls: 'duelist', name: 'Garran' }, { cls: 'duelist', name: 'Wren' }], ['duelist'], [[0, 0], [0, 1], [10, 5]],
    { visits: [{ at: [1, 0], title: 'The counting-house', only: ['Wren', 'Rook'], text: 'They come out.' }] });
  let ev = E.apply(B, { uid: 0, to: 1, kind: 'wait' });
  assert.ok(!ev.some((e) => e.type === 'visit'), 'they will not come out for Garran');
  assert.ok(B.visits[1]);
  B.units[0].x = 3;
  ev = E.apply(B, { uid: 1, to: 1, kind: 'wait' });
  assert.ok(ev.some((e) => e.type === 'visit' && e.title === 'The counting-house'));
});

test('a house the raiders torch catches, once the fire is loose, and spreads it', () => {
  const B = field(['.vf'], ['duelist'], ['reaver'], [[0, 5], [1, 1]], { raze: 1, fire: { turn: 1, at: [[9, 9]] }, visits: [{ at: [1, 0], title: 'A house', text: '...' }] });
  toRed(B, 1);
  const ev = E.apply(B, { uid: 1, to: 1, kind: 'wait' });
  assert.ok(ev.some((e) => e.type === 'raze'));
  assert.equal(tile(B, 1, 0), 'b');
  toRed(B, 2); assert.equal(tile(B, 2, 0), 'b');
});

test('a barred house keeps the torches out: only the fire takes it', () => {
  const B = field(['.v'], ['duelist'], ['reaver'], [[0, 5], [0, 1]], { raze: 1, visits: [{ at: [1, 0], title: 'The counting-house', barred: true, text: '...' }] });
  toRed(B, 1);
  const ev = E.apply(B, { uid: 1, to: 1, kind: 'wait' });
  assert.ok(!ev.some((e) => e.type === 'raze'));
  assert.ok(B.visits[1]);
});

test('Old Nan leaves the company when the story says she dies (after Crownfall), in any mode', async () => {
  const { fieldable } = await import('../classic.js');
  const nan = { name: 'Old Nan Ebbe' };
  assert.ok(fieldable({ flags: { greywater: true }, roster: {} })(nan));
  assert.ok(!fieldable({ flags: { crownfall: true }, roster: {} })(nan));
});

// ---------------------------------------------------------------- the slice review's changes (a, b, c)
test('a village lost with nobody brought out of it loses the battle', () => {
  const B = field(['vv'], ['duelist'], ['duelist'], [[0, 5], [10, 5]], {
    fire: { turn: 1, at: [[0, 0]] }, visits: [{ at: [0, 0], title: 'A' }, { at: [1, 0], title: 'B' }], village: { titles: ['A', 'B'] } });
  E.endPhase(B); // red, turn 1: A burns
  assert.ok(!B.over, 'one house left');
  E.endPhase(B); E.endPhase(B); // red, turn 2: B burns
  assert.equal(B.over, 'red'); assert.equal(B.reason, 'village');
});

test('a house whose people came out does not count towards losing the village', () => {
  const B = field(['vv'], ['duelist'], ['duelist'], [[1, 1], [10, 5]], {
    fire: { turn: 2, at: [[0, 0]] }, visits: [{ at: [0, 0], title: 'A' }, { at: [1, 0], title: 'B' }], village: { titles: ['A', 'B'] } });
  const d = B.units[0];
  E.apply(B, { type: 'move', uid: d.id, to: 1 }); // into B: its people come out
  toRed(B, 3);
  assert.ok(!B.over, 'A burned, but B was reached');
});

test('felling the commander does not put the fire out: it burns on to the turn limit', () => {
  const B = field(['ffffffffff'], ['duelist', 'duelist'], ['reaver', 'reaver'], [[3, 3], [9, 9], [4, 3], [12, 9]], {
    fire: { turn: 1, at: [[0, 0]], burnsOn: true }, visits: [{ at: [6, 0], title: 'Far house' }] });
  B.R.turnLimit = 10;
  const t = B.M.t.split(''); t[6] = 'v'; B.M = { ...B.M, t: t.join('') };
  toRed(B, 2); E.endPhase(B); // blue, turn 3: the fire is at x = 1
  const foe = B.units[2]; foe.hp = 1; B.units[0].str = 30;
  const ev = E.apply(B, { type: 'move', uid: 0, to: B.units[0].y * B.M.w + B.units[0].x, kind: 'attack', target: foe.id });
  assert.equal(B.over, 'blue'); assert.equal(B.reason, 'commander');
  assert.ok(ev.some((e) => e.type === 'lost' && e.title === 'Far house' && e.after), 'the house the fire reaches afterwards is lost');
  assert.equal(B.turn, 3, 'the clock is put back');
});

test('the Folk leave at the exit; the battle is won when the last is out, lost if none get out', () => {
  const B = field(['.....'], ['duelist'], ['duelist'], [[2, 2], [10, 9], [3, 0], [4, 0]], { escort: { at: [[3, 0], [4, 0]], exit: [[0, 0]], units: [{ name: 'P' }, { name: 'Q' }] } });
  const [p, q] = B.units.filter((u) => u.tag === 'folk');
  assert.equal(p.cls, 'folk'); assert.equal(E.weaponOf(p).rng[1], 0, 'no reach: they strike nobody');
  E.apply(B, { type: 'move', uid: p.id, to: 0 });
  assert.ok(p.out && p.dead && !B.over, 'one out, one to go');
  q.hp = 0; q.dead = true; E.endPhase(B);
  assert.equal(B.over, 'blue'); assert.equal(B.reason, 'escape');
  assert.deepEqual(E.escorted(B), { out: 1, fell: 1, left: 0, of: 2 });
  const C = field(['.....'], ['duelist'], ['duelist'], [[2, 2], [10, 9], [3, 0]], { escort: { at: [[3, 0]], exit: [[0, 0]], units: [{ name: 'P' }] } });
  C.units.find((u) => u.tag === 'folk').dead = true; E.endPhase(C);
  assert.equal(C.over, 'red');
});

test("Rook's ways open when Rook comes near, in order, as paths anyone can walk and fire can't take", () => {
  const B = field(['fffff', 'fffff', 'fffff'], [{ cls: 'archer', name: 'Rook', woodwise: true }], ['duelist'], [[9, 0], [10, 9]],
    { ways: [{ by: 'Rook', tiles: [[4, 1], [3, 1]] }, { by: 'Rook', tiles: [[1, 2], [0, 2]] }] });
  assert.equal(tile(B, 4, 1), 'f');
  const r = B.units[0];
  E.apply(B, { type: 'move', uid: r.id, to: 5 }); // (5, 0): two from the first way's end
  assert.equal(tile(B, 4, 1), '-'); assert.equal(tile(B, 3, 1), '-'); assert.equal(tile(B, 1, 2), 'f', 'the next way is still wood');
  assert.ok(!E.FLAMMABLE.has('-'));
});
