// Act II, Cassiel (docs/ACT_II_PLAN.md): a battle of money. Sellswords can be bought over by whoever stands beside
// them with the price; Ysolde holds a line (beside her, she is the only one to strike); the strongroom has room for one
// thing; ground can be held from the start; the harbour winch raises the chain.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../rules/engine.js';

function field(rows, blue, red, at, scenario = {}, rules = {}) {
  const B = E.newBattle({ blue, red, rules: { fog: false, turnLimit: 30, ...rules }, scenario: { promoteAt: Infinity, ...scenario } });
  const w = B.M.w, h = B.M.h, t = Array(w * h).fill('.');
  rows.forEach((r, y) => [...r].forEach((c, x) => { t[y * w + x] = c; }));
  B.M = { ...B.M, t: t.join('') };
  B.units.forEach((u, i) => { [u.x, u.y] = at[i]; });
  B.cache.clear(); B.threat = null;
  return B;
}
const idx = (B, x, y) => y * B.M.w + x;

test('a sellsword beside you, with his price in the purse, can be bought: he changes sides and the gold is spent', () => {
  const B = field(['.'], ['duelist'], ['duelist', { cls: 'archer', price: 300 }], [[2, 2], [10, 9], [3, 3]], { gold: { blue: 350 } }, { economy: true });
  const [u, , s] = B.units;
  assert.ok(!E.canBribe(B, u, s), 'not beside him yet');
  assert.ok(E.canBribe(B, u, s, 3, 2), 'beside him, with the price');
  const ev = E.apply(B, { uid: u.id, to: idx(B, 3, 2), kind: 'bribe', target: s.id });
  assert.ok(ev.some((e) => e.type === 'bribe'));
  assert.equal(s.side, 'blue'); assert.equal(B.gold.blue, 50); assert.equal(B.bribed, 1);
  assert.ok(!E.canBribe(B, u, B.units[1], 9, 9), 'one with no price is not for sale');
});

test('nobody is for sale without the price, or without the money rule, and a commander never is', () => {
  const B = field(['.'], ['duelist'], ['duelist', { cls: 'archer', price: 300 }], [[2, 2], [10, 9], [3, 2]], { gold: { blue: 299 } }, { economy: true });
  assert.ok(!E.canBribe(B, B.units[0], B.units[2]));
  B.gold.blue = 300; assert.ok(E.canBribe(B, B.units[0], B.units[2]));
  B.units[2].lead = true; assert.ok(!E.canBribe(B, B.units[0], B.units[2]));
  const C = field(['.'], ['duelist'], ['duelist', { cls: 'archer', price: 300 }], [[2, 2], [10, 9], [3, 2]], { gold: { blue: 900 } }, { economy: false });
  assert.ok(!E.canBribe(C, C.units[0], C.units[2]));
});

test('Ysolde holds the line: a foe beside her may strike only her, even with someone else in reach', () => {
  const B = field(['.'], ['duelist', 'archer'], [{ cls: 'warden', name: 'Y', holds: true }], [[5, 5], [5, 7], [5, 6]]);
  const [a, b, y] = B.units; // a stands at (5,5); y at (5,6) holds; b at (5,7) behind her
  // a red duelist beside Ysolde and beside the archer
  const C = field(['.'], [{ cls: 'warden', name: 'Y', holds: true }, 'archer'], ['duelist'], [[4, 6], [5, 7], [9, 9]]);
  const foe = C.units[2];
  assert.ok(!E.mayStrike(C, foe, 4, 7, C.units[1]), 'beside her: the archer is out of bounds');
  assert.ok(E.mayStrike(C, foe, 4, 7, C.units[0]), 'she is not');
  assert.ok(E.mayStrike(C, foe, 6, 7, C.units[1]), 'not beside her: anyone');
  const before = C.units[1].hp;
  E.apply(C, { uid: foe.id, to: idx(C, 4, 7), kind: 'attack', target: C.units[1].id });
  assert.equal(C.units[1].hp, before, 'the blow is never struck');
  assert.ok(a && b && y);
});

test('the strongroom has room for one thing: taking one closes the rest of its group', () => {
  const B = field(['.'], ['duelist'], ['duelist'], [[2, 2], [10, 9]], { visits: [
    { at: [3, 2], title: 'Ledgers', group: 'room', leaves: 'Only one.', text: '...' }, { at: [4, 2], title: 'Hoard', group: 'room', leaves: 'Only one.', text: '...' }] });
  assert.ok(B.visits[idx(B, 3, 2)] && B.visits[idx(B, 4, 2)]);
  E.apply(B, { uid: B.units[0].id, to: idx(B, 3, 2), kind: 'wait' });
  assert.ok(!B.visits[idx(B, 4, 2)], 'the hoard is left behind');
});

test('ground held from the start pays whoever holds it', () => {
  const B = field(['v.v'], ['duelist'], ['duelist'], [[5, 5], [10, 9]], { own: [[0, 0, 'red'], [2, 0, 'blue']] }, { economy: true });
  assert.equal(E.villagesOf(B, 'red'), 1); assert.equal(E.villagesOf(B, 'blue'), 1);
});

test('the winch: a blue unit on it at the end of the company\'s phase turns it; three turns and the chain is up', () => {
  const B = field(['.'], ['warden'], ['duelist', 'duelist'], [[4, 4], [12, 9], [13, 9]], { winch: { at: [4, 4], turns: 3, tag: 'boats' },
    reinforce: [{ turn: 9, side: 'red', at: [15, 9], tag: 'boats', units: [{ cls: 'duelist' }] }] });
  for (let n = 1; n <= 2; n++) { E.endPhase(B); assert.equal(B.winch.n, n); E.endPhase(B); }
  assert.ok(!B.over);
  const ev = E.endPhase(B);
  assert.ok(ev.some((e) => e.type === 'winch' && e.n === 3));
  assert.equal(B.over, 'blue'); assert.equal(B.reason, 'chain');
  assert.ok(!B.reinforce.some((r) => r.tag === 'boats'), 'the boats stop');
});

test('the winch only turns with someone on it', () => {
  const B = field(['.'], ['warden'], ['duelist'], [[2, 2], [12, 9]], { winch: { at: [4, 4], turns: 3, tag: 'boats' } });
  E.endPhase(B); E.endPhase(B); assert.equal(B.winch.n, 0);
});

test('the Tide-Pike reaches two tiles and drags whoever it bites to the bearer, over what lay between', () => {
  // the bearer at (3,0), a ditch of water at (2,0), the foe at (1,0)
  const B = field(['..~.'], [{ cls: 'warden', items: ['tidepike'] }], ['duelist', 'duelist'], [[3, 0], [10, 9], [1, 0]]);
  const [w, , foe] = B.units;
  assert.equal(E.weaponOf(w).rng[1], 2);
  let ev = [];
  for (let k = 0; k < 20 && !ev.some((e) => e.type === 'pull'); k++) { // a miss drags nobody: try until the hook bites
    foe.hp = foe.maxhp; w.hp = w.maxhp; w.x = 3; foe.x = 1; w.moved = false; B.cache.clear(); B.threat = null;
    ev = E.apply(B, { uid: w.id, to: 3, kind: 'attack', target: foe.id });
  }
  assert.ok(ev.some((e) => e.type === 'pull'), 'the hook bites at range 2');
  assert.deepEqual([w.x, foe.x], [4, 3], 'the bearer steps back; the foe comes over the water to where the bearer stood');
});

test('the AI on the winch keeps it: a real action, from the winch tile, striking a foe beside it', () => {
  const B = field(['.'], ['warden', 'duelist'], ['duelist', 'duelist'], [[4, 4], [1, 1], [12, 9], [5, 4]], { winch: { at: [4, 4], turns: 3, tag: 'boats' } });
  const [w] = B.units; w.holds = true;
  const a = E.aiAction(B, E.POLICIES.tactician);
  const own = a.uid === w.id ? a : (E.apply(B, a), E.aiAction(B, E.POLICIES.tactician));
  assert.equal(own.uid, w.id); assert.ok(own.kind, 'an action, not an empty plan');
  assert.equal(own.to, B.M.w * 4 + 4, 'it does not step off');
  assert.equal(own.kind, 'attack', 'it strikes the foe beside it');
});

test('Ysolde names the price of any band that fights for pay, and only those', async () => {
  const { PEOPLE, BOUGHT, ysoldePrice, GONE } = await import('../bands.js');
  const paid = Object.values(PEOPLE).filter((P) => BOUGHT.has(P.kind)).map((P) => P.title);
  assert.ok(paid.includes("Odo's foragers") && paid.includes('Veyrian deserters'), paid.join());
  assert.ok(!BOUGHT.has(PEOPLE.b3.kind) && !BOUGHT.has(PEOPLE.b5.kind), 'not protectors, not the Ferrier');
  const o = ysoldePrice(PEOPLE.b7);
  assert.ok(GONE.has(o.fate)); assert.ok(o.lines().every(([w, t]) => (w === null || w === 'ysolde') && t.length < 140));
});
