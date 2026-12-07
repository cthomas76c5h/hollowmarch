// The Lamplighter's Lantern and what the city with no name leaves the company (DIRECTION.md, the tenth pass: the Zelda slice).
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../rules/engine.js';

/** open ground; visits as the scenario gives them; units put where `at` says (blue first) */
function field(blue, red, at, visits = []) {
  const B = E.newBattle({ blue, red, rules: { fog: false }, scenario: { promoteAt: Infinity, visits } });
  B.M = { ...B.M, t: '.'.repeat(B.M.w * B.M.h) };
  B.units.forEach((u, i) => { [u.x, u.y] = at[i]; });
  B.cache.clear(); B.threat = null;
  return B;
}
const idx = (B, x, y) => y * B.M.w + x;
const wait = (B, u, x, y) => E.apply(B, { uid: u.id, to: idx(B, x, y), kind: 'wait' });
const lantern = { cls: 'duelist', name: 'Bearer', items: ['sword', 'lantern'] };
const cache = { at: [6, 2], title: 'A loose flagstone', text: 'Under it, a cloth bundle.', item: 'elixir', hidden: true };

test('a hidden cache is not there to anyone without the lantern', () => {
  const B = field(['duelist'], ['warden'], [[5, 2], [12, 9]], [cache]);
  const [u] = B.units;
  const ev = wait(B, u, 6, 2);
  assert.ok(!ev.some((e) => e.type === 'visit'), 'standing on it finds nothing');
  assert.ok(B.visits[idx(B, 6, 2)].hidden);
  assert.ok(!u.items.some((it) => it.id === 'elixir'));
});

test('the lantern shows a cache within 3 tiles, and then it can be taken', () => {
  const B = field([lantern], ['warden'], [[1, 2], [12, 9]], [cache]);
  const [u] = B.units;
  let ev = wait(B, u, 2, 2); // 4 away: still dark
  assert.ok(!ev.some((e) => e.type === 'lamp'));
  E.endPhase(B); E.endPhase(B);
  ev = wait(B, u, 3, 2); // 3 away: there
  assert.deepEqual(ev.filter((e) => e.type === 'lamp').map((e) => e.title), ['A loose flagstone']);
  assert.equal(B.visits[idx(B, 6, 2)].hidden, false);
  E.endPhase(B); E.endPhase(B);
  ev = wait(B, u, 6, 2);
  assert.ok(ev.some((e) => e.type === 'visit' && e.item === 'elixir'));
});

test('stepping straight onto a cache with the lantern finds it and takes it', () => {
  const B = field([lantern], ['warden'], [[1, 2], [12, 9]], [{ ...cache, at: [4, 2] }]);
  B.visits[idx(B, 4, 2)].hidden = true; // (deployment had already shown it: dark again, for the test)
  const ev = wait(B, B.units[0], 4, 2);
  assert.deepEqual(ev.filter((e) => ['lamp', 'visit'].includes(e.type)).map((e) => e.type), ['lamp', 'visit']);
});

test('the AI does not walk to a cache it cannot see', () => {
  const B = field(['duelist'], ['warden'], [[3, 2], [12, 9]], [cache]);
  const plan = E.planUnit ? E.planUnit(B, B.units[0]) : null;
  if (plan) assert.notEqual(plan.to, idx(B, 6, 2));
});

test('the Long Light: a staff that heals from 3 tiles away', () => {
  const B = field([{ cls: 'mender', name: 'M', items: ['staff'] }, 'duelist'], ['warden'], [[1, 1], [4, 1], [12, 9]]);
  const [m, d] = B.units;
  assert.equal(E.healRange(m), 1);
  assert.ok(!E.canMend(m, d, m.x, m.y));
  m.items.push({ id: 'longlight', uses: null });
  assert.equal(E.healRange(m), 3);
  assert.ok(E.canMend(m, d, m.x, m.y));
  m.cls = 'hierarch';
  assert.equal(E.healRange(m), 3, "the better of the two, not their sum");
});

test('kindling: the last wick lit wins the battle', () => {
  const wicks = [{ at: [3, 3], title: 'A wick', text: 'It catches.', kindle: true }, { at: [5, 3], title: 'A wick', text: 'It catches.', kindle: true }];
  const B = field(['duelist', 'duelist'], ['warden'], [[3, 4], [5, 4], [12, 9]], wicks);
  const [a, b] = B.units;
  wait(B, a, 3, 3);
  assert.equal(B.over, null);
  wait(B, b, 5, 3);
  assert.equal(B.over, 'blue');
  assert.equal(B.reason, 'kindle');
});

test('the bronze keepers have map sprites (two frames, 24x24), in palette keys only', async () => {
  const vm = await import('node:vm'), { readFileSync } = await import('node:fs');
  const ctx = { window: { HM: {} } }; vm.createContext(ctx);
  for (const f of ['art/pal.js', 'art/guardians.js']) vm.runInContext(readFileSync(new URL(`../${f}`, import.meta.url), 'utf8'), ctx);
  const HM = ctx.window.HM, keys = new Set([...Object.keys(HM.P), '.']);
  for (const k of ['bronze', 'bronzewarden']) {
    const frames = HM.looks[k];
    assert.equal(frames.length, 2, k);
    for (const g of frames) assert.ok(g.length === 24 && g.every((r) => r.length === 24), `${k} sprite`);
    for (const g of frames) for (const r of g) for (const c of r) assert.ok(keys.has(c), `${k}: ${c}`);
  }
});

test('the wick-room: a sound map, the wicks on open ground, every slot standing on something', async () => {
  globalThis.window = globalThis.window || { HM: {} };
  const { rows, WICKS, DEPLOY } = await import('../lamphouse.js');
  assert.ok(rows.every((r) => r.length === rows[0].length));
  for (const [x, y] of [...WICKS, ...DEPLOY.blue, ...DEPLOY.red]) assert.ok(Number.isFinite(E.COST.foot[rows[y][x]]), `${x},${y}`);
});
