// The muster (muster.js) and the recruits (recruits.js): who goes, and who has joined.
import test from 'node:test';
import assert from 'node:assert/strict';
import { capOf, choose, arrange, remember, CITY } from '../muster.js';
import { RECRUITS, join, hasJoined, joinedSpecs, kitFinds, KIT_FIND, LAST, GRAVES, FELL, MENDED, ART } from '../recruits.js';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import * as E from '../rules/engine.js';

const P = (name, extra = {}) => ({ name, cls: 'duelist', ...extra });
const FORDS = ['Wren', 'Sir Garran Vale', 'Maud Fenner', 'Tobin the Drover', 'Old Nan Ebbe', 'Brother Ansel'].map((n) => P(n));
const SIEGE = [...FORDS, P('Tamsin Hale'), P('Corlis'), P('Lamp Warden Ree'), P('Hollow Shield')];

test('a battle takes the company it was written for, plus one, within the field', () => {
  assert.equal(capOf(FORDS, 6), 6); // the fords' field holds six
  assert.equal(capOf(FORDS, 11), 7); // a band's camp: room for Tolley
  assert.equal(capOf(SIEGE, 11), 9); // Greywater: eleven places, two of them the city's own
});

test('with nobody extra, everyone goes: the battles play as they were balanced', () => {
  const names = FORDS.map((s) => s.name);
  assert.deepEqual(choose(names, 7, null), names);
});

test('once the player has chosen, their choice stands; newcomers wait for a free place; Wren always goes', () => {
  const names = [...FORDS.map((s) => s.name), 'Sergeant Bram Tolley', 'Kit Sallow'];
  assert.deepEqual(choose(names, 7, null), names.slice(0, 7)); // Kit, newest, waits
  const last = { went: ['Maud Fenner', 'Kit Sallow'], benched: ['Wren', 'Tobin the Drover'], custom: true };
  const got = choose(names, 7, last);
  assert.ok(got.includes('Wren'), 'Wren goes even if somehow benched');
  assert.ok(got.includes('Kit Sallow') && !got.includes('Tobin the Drover'));
  assert.ok(got.includes('Sergeant Bram Tolley') && got.length === 7, 'someone neither sent nor benched last time takes a free place');
  const all = { went: ['Wren', 'Maud Fenner'], benched: names.filter((n) => !['Wren', 'Maud Fenner'].includes(n)), custom: true };
  assert.deepEqual(choose(names, 7, all), ['Wren', 'Maud Fenner'], 'places the player emptied are not refilled behind them');
});

test('by default the free place goes round the bench: whoever has waited longest, the strongest among equals', () => {
  const fords = FORDS.map((s) => s.name), LV = { 'Odile Pennywort': 2, 'Kit Sallow': 3, 'Sergeant Bram Tolley': 4 };
  const names = [...fords, 'Sergeant Bram Tolley', 'Odile Pennywort', 'Kit Sallow'], strength = (n) => LV[n] || 1;
  // the first time, nobody has waited: the strongest goes
  let last = null, went = [];
  for (let k = 0; k < 3; k++) {
    const got = choose(names, 7, last, fords, strength);
    assert.ok(fords.every((n) => got.includes(n)), "the battle's own people always go");
    went.push(got[6]); last = remember(last, names, got, false);
  }
  assert.deepEqual(went, ['Sergeant Bram Tolley', 'Kit Sallow', 'Odile Pennywort'], 'each takes a turn, strongest first');
  // Greywater: Tamsin and Corlis are written in, at low levels, and still go; the free place keeps turning
  const siege = [...fords, 'Tamsin Hale', 'Corlis'];
  const got = choose([...siege, 'Sergeant Bram Tolley', 'Odile Pennywort', 'Kit Sallow'], 9, last, siege, strength);
  assert.ok(siege.every((n) => got.includes(n)) && got.includes('Sergeant Bram Tolley'), 'Tolley has waited longest now');
  // someone who joins later gets the next free place, before anyone who has merely waited
  const later = choose([...names, 'Captain Edda Dunmore'], 7, last, fords, (n) => (n === 'Captain Edda Dunmore' ? 5 : strength(n)));
  assert.ok(later.includes('Captain Edda Dunmore'), 'the new captain is tried at once');
  // a player who chose keeps their choice, and nobody's turn overrides it
  const mine = remember(last, names, [...fords, 'Odile Pennywort'], true);
  assert.deepEqual(choose(names, 7, mine, fords, strength), [...fords, 'Odile Pennywort']);
});

test('a substitute takes the benched one\'s place on the field; the city keeps its own', () => {
  const people = [...SIEGE, P('Kit Sallow')];
  const chosen = SIEGE.map((s) => s.name).filter((n) => n !== 'Tobin the Drover' && !CITY.has(n)).concat('Kit Sallow');
  const out = arrange(SIEGE, people, chosen).map((s) => s.name);
  assert.equal(out[0], 'Wren', 'the first in the list leads');
  assert.equal(out[3], 'Kit Sallow', "Kit stands where Tobin would have");
  assert.ok(out.includes('Lamp Warden Ree') && out.includes('Hollow Shield'));
  assert.equal(out.length, SIEGE.length);
});

test('recruits join once, in order, and are playable specs', () => {
  const save = {};
  const card = join(save, 'Odile Pennywort');
  assert.deepEqual(card[0], { joined: { name: 'Odile Pennywort', cls: 'mender', level: 2, art: 'odile' } }, 'a card with her figure');
  assert.equal(join(save, 'Kit Sallow').length, 2);
  assert.equal(join(save, 'Kit Sallow').length, 0, 'once');
  assert.equal(join(save, 'Nobody').length, 0);
  assert.ok(hasJoined(save, 'Kit Sallow') && !hasJoined(save, 'Captain Edda Dunmore'));
  assert.deepEqual(joinedSpecs(save).map((s) => s.name), ['Odile Pennywort', 'Kit Sallow']);
  for (const { spec } of RECRUITS) {
    assert.ok(E.CLASSES[spec.cls], spec.name);
    for (const it of spec.items) assert.ok(E.ITEMS[it] || E.WEAPONS[it], `${spec.name}: ${it}`);
    for (const it of spec.items) if (E.WEAPONS[it]) assert.ok(E.WIELD[spec.cls].includes(E.WEAPONS[it].kind), `${spec.name} can wield ${it}`);
  }
});

test('every recruit has their own fall, mending, last words and grave', () => {
  for (const { name } of RECRUITS) for (const [what, t] of Object.entries({ LAST, GRAVES, FELL, MENDED })) assert.ok(t[name], `${name}: ${what}`);
});

test('Kit finds coin only if he is standing at the end', () => {
  const B = (hp) => ({ units: [{ side: 'blue', name: 'Kit Sallow', hp, dead: hp <= 0 }] });
  assert.equal(kitFinds(B(5)), KIT_FIND);
  assert.equal(kitFinds(B(0)), 0);
  assert.equal(kitFinds({ units: [] }), 0);
});

test('a foe with talk.reach can be called to from that far; everyone else only from next to them', () => {
  const B = E.newBattle({ blue: [{ cls: 'duelist', name: 'Wren' }], red: [{ cls: 'arcanist', name: 'Seraphine', talk: { by: 'Wren', reach: 2, lines: [] } }] });
  const [w, s] = B.units;
  s.x = w.x + 2; s.y = w.y; assert.ok(E.canTalk(w, s), 'two tiles');
  s.x = w.x + 3; assert.ok(!E.canTalk(w, s), 'not three');
  s.x = w.x + 2; s.talk = { by: 'Wren', lines: [] }; assert.ok(!E.canTalk(w, s), 'no reach: only next to');
  s.x = w.x + 1; assert.ok(E.canTalk(w, s));
});

test('every recruit, and Maud and Corlis, has a map sprite (two frames, 24x24), in palette keys only', () => {
  const ctx = { window: { HM: {} } }; vm.createContext(ctx);
  for (const f of ['art/pal.js', 'art/company.js']) vm.runInContext(readFileSync(new URL(`../${f}`, import.meta.url), 'utf8'), ctx);
  const HM = ctx.window.HM, keys = new Set([...Object.keys(HM.P), '.']);
  for (const [name, k] of [...RECRUITS.map((r) => [r.name, ART[r.name]]), ['Maud Fenner', 'maud'], ['Corlis', 'corlis']]) {
    assert.ok(k, name);
    const frames = HM.units[k];
    assert.equal(frames.length, 2, name);
    for (const g of frames) assert.ok(g.length === 24 && g.every((r) => r.length === 24), `${name} sprite`);
    for (const g of frames) for (const r of g) for (const c of r) assert.ok(keys.has(c), `${name}: ${c}`);
  }
});
