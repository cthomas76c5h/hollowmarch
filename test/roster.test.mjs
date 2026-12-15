// The muster (muster.js) and the recruits (recruits.js): who goes, and who has joined.
import test from 'node:test';
import assert from 'node:assert/strict';
import { capOf, choose, arrange, remember, CITY, MILITIA } from '../muster.js';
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
  assert.deepEqual([...choose(names, 7, null)].sort(), [...names].sort());
});

test('once the player has chosen, their choice stands; newcomers wait for a free place; Wren always goes', () => {
  const names = [...FORDS.map((s) => s.name), 'Sergeant Bram Tolley', 'Kit Sallow'];
  // the named company and the newcomers go; the militia take turns for what is left (ACT_I_REVIEW_6.md, weakness 2)
  const first = choose(names, 7, null);
  assert.ok(['Wren', 'Sir Garran Vale', 'Maud Fenner', 'Brother Ansel', 'Sergeant Bram Tolley', 'Kit Sallow'].every((n) => first.includes(n)));
  assert.equal(first.length, 7); assert.equal(first.filter((n) => MILITIA.has(n)).length, 1, 'one militiaman takes the last place');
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
  const named = fords.filter((n) => !MILITIA.has(n));
  // the first time, nobody has waited: the strongest goes. The militia have no place by right: they take turns too
  let last = null, went = [];
  for (let k = 0; k < 5; k++) {
    const got = choose(names, 5, last, fords, strength);
    assert.ok(named.every((n) => got.includes(n)), "the battle's own named people always go");
    went.push(got[4]); last = remember(last, names, got, false);
  }
  assert.deepEqual(went, ['Sergeant Bram Tolley', 'Kit Sallow', 'Odile Pennywort', 'Tobin the Drover', 'Old Nan Ebbe'], 'each takes a turn, strongest first');
  last = null; for (let k = 0; k < 3; k++) last = remember(last, names, choose(names, 5, last, fords, strength), false);
  assert.ok(choose(names, 9, null, fords, strength).filter((n) => MILITIA.has(n)).length === 2, 'with room to spare, the militia go too');
  // Greywater: Tamsin and Corlis are written in, at low levels, and still go; the free place keeps turning
  const siege = [...fords, 'Tamsin Hale', 'Corlis'];
  const got = choose([...siege, 'Sergeant Bram Tolley', 'Odile Pennywort', 'Kit Sallow'], 9, last, siege, strength);
  assert.ok(siege.filter((n) => !MILITIA.has(n)).every((n) => got.includes(n)) && got.includes('Sergeant Bram Tolley'), 'Tolley has waited longest now');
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
  assert.equal(card.length, 2, 'the first recruit brings the muster tip');
  assert.equal(join(save, 'Kit Sallow').length, 1, 'later recruits: the card alone');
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
  for (const f of ['art/pal.js', 'art/units.js', 'art/company.js', 'art/fliers.js']) // Ysolde's figure is the prologue's (art/units.js)
    vm.runInContext(readFileSync(new URL(`../${f}`, import.meta.url), 'utf8'), ctx);
  const HM = ctx.window.HM, keys = new Set([...Object.keys(HM.P), '.']);
  for (const [name, k] of [...RECRUITS.map((r) => [r.name, ART[r.name]]), ['Maud Fenner', 'maud'], ['Corlis', 'corlis']]) {
    assert.ok(k, name);
    const frames = HM.units[k];
    assert.equal(frames.length, 2, name);
    for (const g of frames) assert.ok(g.length === 24 && g.every((r) => r.length === 24), `${name} sprite`);
    for (const g of frames) for (const r of g) for (const c of r) assert.ok(keys.has(c), `${name}: ${c}`);
  }
});

test('the first badge goes to one of the company: a militiaman can be promoted only once someone named has been', async () => {
  const { canPromote, PROMOTE_LEVEL } = await import('../progress.js');
  const lv = PROMOTE_LEVEL || 10, cls = Object.keys(E.PROMOTE).find((c) => !E.CLASSES[c].tier);
  const save = { packs: [{ id: 'insignia' }], roster: { 'Tobin the Drover': { level: lv }, Wren: { level: lv } } };
  assert.equal(canPromote(save, 'Tobin the Drover', cls).ok, false);
  assert.equal(canPromote(save, 'Wren', cls).ok, true);
  save.roster.Wren.cls = E.PROMOTE[cls];
  assert.equal(canPromote(save, 'Tobin the Drover', cls).ok, true, 'after that, the militia earn it like anyone');
});

test("the fords can't stall: Odo comes down from the fort himself on a late turn", async () => {
  const { CHAPTERS } = await import('../rules/campaign.js');
  const ch = CHAPTERS.find((c) => c.id === 'smoke'), sh = (ch.scenario.shifts || []).find((s) => s.id === 'odo');
  assert.ok(sh && Array.isArray(sh.rouse) && sh.rouse.includes('Odo Brask') && sh.turn < ch.rules.turnLimit);
});

test('a promotion that takes up a new kind of weapon comes with its plain weapon: in hand, or in the packs if hands are full', async () => {
  const { promote, ranksFor } = await import('../progress.js');
  const mk = (cls, items) => ({ packs: [{ id: 'insignia' }], roster: { Wren: { level: 10, xp: 0, gains: {}, cls, items, wexp: { [E.WIELD[cls][0]]: 30 } } } });
  assert.ok(ranksFor(mk('rider', []), 'Wren', 'rider').includes('banneret'));
  let save = mk('rider', [{ id: 'lance', uses: 40 }, { id: 'vulnerary', uses: 3 }]), out = {};
  assert.equal(promote(save, 'Wren', 'rider', [], 'banneret', out), 'banneret');
  const rec = save.roster.Wren;
  assert.ok(rec.items.some((it) => it.id === 'bow'), 'a Banneret is handed a bow');
  assert.ok(!rec.items.some((it) => it.id === 'sword'), 'nothing for a kind the Rider already wielded');
  assert.ok(E.wields({ cls: rec.cls, wexp: rec.wexp }, 'bow'), 'and can draw it at once');
  assert.equal(out.lines.length, 1);
  save = mk('fenwing', ['lance', 'javelin', 'vulnerary', 'torch', 'spyglass'].map((id) => ({ id, uses: 1 })));
  assert.equal(promote(save, 'Wren', 'fenwing', [], 'harrier'), 'harrier');
  assert.equal(save.roster.Wren.items.length, 5);
  assert.ok(save.packs.some((it) => it.id === 'staff'), "a Harrier's Mend Staff goes in the packs when hands are full");
  save = mk('rider', [{ id: 'lance', uses: 40 }, { id: 'longbow', uses: 20 }]);
  promote(save, 'Wren', 'rider', [], 'banneret');
  assert.ok(!save.roster.Wren.items.some((it) => it.id === 'bow'), 'nothing given for a kind already carried');
});
