// The company between battles: what each person carries, what is in the packs, who has earned rank, and what the
// company has found. The loop it serves:
//
//   walk the march -> find things, meet people -> choose (fight, feed, spare, talk) -> camp -> the next battle
//
// Nothing here can be farmed. Experience comes only from battles, and the battles are finite (four chapters, the
// bands, Jory's ambush); bands never come back. Mercy pays differently from violence: a fight earns experience, a
// band fed or spared or won over earns allies, gifts and rank. Rank (promotion) is a choice, not a threshold: it takes
// level PROMOTE_LEVEL and an Old Guard insignia, and Act I has only three of those. With no king to grant rank, the
// company grants it.
//
// The save keeps: roster[name] = { level, xp, gains, cls?, items?, issued? }, packs = [{ id, uses }], record = { id: 1 },
// got = { giftId: 1 }.
import * as E from './rules/engine.js';
import { MEETINGS, join, hasJoined } from './recruits.js';
import { MILITIA } from './muster.js';

export const PROMOTE_LEVEL = 4; // 4, not 5 (tenth pass): so the first promotion lands before Greywater, with battles left to show it off
export const CARRY = 5; // what one person can carry into a battle (the engine's limit)

/** things that never go into a battle: they are used between them */
export const KIT = {
  insignia: { name: 'Old Guard insignia', note: `Promotes a companion of level ${PROMOTE_LEVEL} or more. Used at camp.`,
    lore: "A tin badge of the old King's Guard, a lance and a lamp: every rank wore it, from the road posts to the king's door. There has been no king to grant rank for twelve years. Whoever pins one on now is deciding that for themselves." },
};

/** the company's record: things found that are evidence of something, kept for later (Act II reads them) */
export const RECORD = {
  proclamations: { name: 'two proclamations', lore: "Two copies of the proclamation of King Aldren's death, from the Lamp safehouse. One says the ninth night of spring. The other says the twelfth, and is countersigned by the chamberlain, Oswin Thale. Garran says it was the ninth." },
  tally: { name: 'an ash-grey tally', lore: "Nailed inside the Ferrier's cage-cart: a buyer's tally for five Hollow Folk children, paid in good silver, and burned with a grey handprint. The reed-cutter would not touch it." },
  rubbing: { name: 'a rubbing of the toll board', lore: "From the Spine checkpoint. Under Vantry's paint: 'By leave of the Crown, free passage to all who walk.' Over it: a copper a head, four for a coffin." },
  cloak: { name: 'a thread of royal weave', lore: "From the cloak on the alehouse wall at Ashby. Eleven winters ago an old man in court shoes took a coat from a widow's door in the snow and left this in its place. One veteran says he was a priest, one says a pedlar, one says a ghost. Tamsin says the weave was made for a queen." },
  plate: { name: 'the word on the bronze plate', lore: "From the lamp-house in the city with no name. In the old tongue the coronation rite still uses, it is the word for king, built backwards: 'the one who is answered'." },
  head: { name: "the word on Crownfall's crown", lore: "Cut round the band of the fallen stone head at Crownfall, in the old tongue: 'the one who is answered'. Not a king's name. A king's title, from before there were kings." },
  stone: { name: 'the boundary stone', lore: "In the long grass of Crownfall vale: an imperial mile-stone, Avarre's lion cut into one face and Veyr's star into the other, both over the eagle. The border Avarran lords have crossed forty-one times in twelve years is a dead empire's line for collecting taxes." },
  survey: { name: 'the imperial survey', lore: "A bronze tube from the palm of the Sunken Hand: the empire's survey of the march, on vellum that hasn't rotted. Its roads are the old ones, along the sea under Greywater's cliff and up to Crownfall's watchtower, and nobody has kept or guarded them for four hundred years. Where a battle has one, the company can march in by it." },
  reed: { name: 'a twist of reed', lore: 'From the child the company carried home from the Ferrier\'s cart. It does not do anything. Wren keeps it in her sleeve.' },
};

export const nameOf = (id) => (KIT[id] || RECORD[id] || E.itemInfo(id) || {}).name || id;
export const noteOf = (id) => { const i = KIT[id] || E.itemInfo(id) || RECORD[id] || {}; return i.lore || i.note || ''; };
const usesOf = (id) => (E.ITEMS[id] ? E.ITEMS[id].uses ?? null : null);

/** make sure the save has the kit fields */
export function initKit(save) {
  save.packs = save.packs || []; save.record = save.record || {}; save.got = save.got || {}; save.roster = save.roster || {};
}
/** put something in the packs; returns the line that says so */
export function stow(save, id, uses = usesOf(id)) {
  initKit(save); save.packs.push({ id, uses });
  return [null, `${KIT[id] ? '' : 'Received: '}${nameOf(id)}${KIT[id] ? ', into the packs.' : '. (In the packs.)'}`];
}
export function note(save, id) { initKit(save); if (save.record[id]) return null; save.record[id] = 1; return [null, `(The company's record: ${RECORD[id].name}.)`]; }

/** a company member as the next battle fields them: the chapter's spec, raised by their level-ups, at their rank,
 *  carrying what they carried out of the last battle. Anything the chapter issues that they have never been issued
 *  goes to them if they have room, else to the packs. */
export function fielded(spec, rec, save) {
  if (!spec.name || spec.guest) return spec;
  let sp = rec && rec.gains ? E.veteran(spec, rec) : { ...spec };
  if (rec && rec.cls && E.CLASSES[rec.cls] && E.CLASSES[rec.cls].tier) sp.cls = rec.cls;
  if (rec && rec.items) {
    const items = rec.items.map((it) => ({ ...it })), issued = new Set(rec.issued || []);
    for (const id of spec.items || []) if (!issued.has(id)) { if (items.length < CARRY) items.push({ id, uses: usesOf(id) }); else if (save) stow(save, id); issued.add(id); }
    rec.issued = [...issued];
    sp.items = items;
  }
  return sp;
}
/** after a battle the company won: each member keeps their level, rank and what they still carry */
export function keep(save, B, specs) {
  initKit(save);
  for (const u of B.units) {
    if (u.side !== 'blue' || !u.name || u.guest) continue;
    const spec = specs.find((s) => s.name === u.name); if (!spec) continue; // someone talked over mid-battle is not the company
    const was = save.roster[u.name] || {};
    save.roster[u.name] = {
      level: u.level, xp: u.xp, gains: { ...(u.gains || {}) },
      ...(E.CLASSES[u.cls].tier ? { cls: u.cls } : {}),
      items: u.items.filter((it) => it.uses == null || it.uses > 0).map((it) => ({ id: it.id, uses: it.uses })),
      issued: [...new Set([...(was.issued || []), ...(spec.items || [])])],
    };
  }
}

/** Experience that is not earned by a blow. Once per chapter won, everyone deployed shares in it, the ones who never
 *  landed a killing blow above all; and once per band answered without a fight, the whole company does. Neither can be
 *  repeated: a chapter is won once and a band settled once. (Act I Review 3, section 4: the act supplied about half
 *  the levels its targets need, and a peaceful company reached its first promotion only after Crownfall.) */
// bench: a chapter won, for everyone who stayed back (half the field's share), so nobody falls hopelessly behind the
// team that always goes: Fire Emblem's trap of the never-deployed (docs/DIRECTION.md, seventh pass)
// band: a band settled counts as much as a chapter's share (the director, 2026-12-09: "make peaceful settlements give more
// experience"; was 30). With the band fights optional, a company that answers every band with words reached Greywater
// a third of a level behind one that fought some of them (docs/ACT_I_REVIEW_5.md, addendum 2)
export const SHARE = { chapter: 50, band: 50, bench: 25 };
/** give each named person n experience, rolling their class's growth for each level, as a battle would;
 *  people: [{ name, cls, level, stats? }] (stats: as they stand now, for the level-up panel). Returns a line for the
 *  share and a level-up panel (levelpanel.js) for every level gained. */
export function share(save, people, n, why) {
  initKit(save);
  const ups = [];
  for (const p of people) {
    const rec = (save.roster[p.name] = save.roster[p.name] || { level: p.level || 1, xp: 0, gains: {} });
    rec.level = Math.max(rec.level || 1, p.level || 1); rec.gains = rec.gains || {};
    if (rec.level >= E.LEVEL.cap) continue;
    const cls = rec.cls || p.cls, G = E.GROWTH[cls] || E.GROWTH[E.baseClass(cls)];
    const now = { ...(p.stats || Object.fromEntries(E.STATS.map((k) => [k, E.CLASSES[cls][k]]))) };
    // a fixed roll per person, per level: the same march gives the same people the same growth
    const rng = E.makeRng([...p.name].reduce((a, ch) => a * 31 + ch.charCodeAt(0), rec.level * 7919 + n) >>> 0);
    rec.xp = (rec.xp || 0) + n;
    while (rec.xp >= E.LEVEL.per && rec.level < E.LEVEL.cap) {
      rec.xp -= E.LEVEL.per; rec.level++;
      const up = E.STATS.filter((k) => rng() * 100 < G[k]);
      if (!up.length) up.push(E.STATS.reduce((a, k) => (G[k] > G[a] ? k : a)));
      for (const k of up) { rec.gains[k] = (rec.gains[k] || 0) + 1; now[k] = (now[k] || 0) + 1; }
      ups.push({ levelup: { name: p.name, cls, look: p.look, level: rec.level, stats: { ...now }, gains: Object.fromEntries(up.map((k) => [k, 1])) } });
    }
  }
  return people.length ? [[null, `(${why}: +${n} experience each.)`], ...ups] : [];
}

/** who can be promoted now, and how */
export function canPromote(save, name, cls) {
  const rec = save.roster[name] || {}, base = E.baseClass(cls);
  if (E.CLASSES[cls].tier || !E.PROMOTE[base]) return { ok: false, why: 'already promoted' };
  if ((rec.level || 1) < PROMOTE_LEVEL) return { ok: false, why: `needs level ${PROMOTE_LEVEL}` };
  if (!(save.packs || []).some((p) => p.id === 'insignia')) return { ok: false, why: 'needs an Old Guard insignia' };
  // the militia start a few levels up and used to reach the badge first; the first badge goes to one of the company
  // (docs/ACT_I_REVIEW_6.md, weakness 2), and after that a militiaman can earn one like anyone
  if (MILITIA.has(name) && !Object.entries(save.roster || {}).some(([n, r]) => r && r.cls && !MILITIA.has(n))) return { ok: false, why: 'the first badge goes to one of the company' };
  return { ok: true, to: E.PROMOTE[base] };
}
export function promote(save, name, cls, items) {
  const c = canPromote(save, name, cls); if (!c.ok) return null;
  save.packs.splice(save.packs.findIndex((p) => p.id === 'insignia'), 1);
  const rec = (save.roster[name] = save.roster[name] || { level: 1, xp: 0, gains: {} });
  rec.cls = c.to; if (!rec.items) rec.items = items.map((it) => ({ ...it }));
  return c.to;
}
/** what each person says when the company pins rank on them (the company, not a king) */
export function promotionLines(key, short, to) {
  const cls = E.CLASSES[to].name.toLowerCase();
  const L = {
    wren: [['maud', 'Hold still.'], [null, 'Maud pins the badge on Wren crooked, then straightens it.'], ['wren', "Who's giving me this?"], ['maud', "We are. There's nobody else left to. Mind you deserve it."]],
    garran: [[null, 'Wren holds out the badge. Garran looks at it a long time.'], ['garran', 'I took mine off the night Aldren died.'], ['wren', "Then this one isn't his. It's ours."], ['garran', '...Then I\'ll wear it.']],
    maud: [['maud', 'Rank. At my age. My mother will laugh herself sick.'], ['ansel', 'Your mother will pin it on herself, I think.'], ['maud', '...She will. Give it here.']],
    ansel: [['ansel', "I took vows against rank."], ['wren', "It isn't rank. It's a badge that says we'll follow you into a burning house."], ['ansel', "...That, I can carry."]],
    tamsin: [['tamsin', "For the record: the College doesn't recognise field promotions by a march."], ['garran', 'Noted.'], ['tamsin', "...I'll keep it anyway. For the record."]],
    corlis: [['corlis', "Me? I was a Pennant at the new moon."], ['maud', "And now you're not. That's what the badge says. Don't make me a liar."], [null, 'Corlis pins it on himself, very carefully, as if it might go off.']],
  };
  return [...(L[key] || [[null, `Wren pins the old guard's badge on ${short}. The company says very little. It doesn't need to.`]]), [null, `${short} is now a ${cls}.`]];
}

// ---------------------------------------------------------------- the first battle after rank
// The first time one of the six goes into battle promoted, they say what has changed, in their own words, so the
// player walks onto the field already thinking about how to use it (the tenth pass: a chance to show it off).
export const ART_CUES = {
  garran: [['garran', "Stay close to me today. Anyone standing beside me, I'll take the worst of it."]],
  maud: [['maud', "Anything that comes within two lengths of me stops there. Let them try to run past."]],
  wren: [['wren', "When someone's done, look to me. I'll send them in again."]],
  ansel: [['ansel', "Keep together where I can reach you. One prayer carries to all of you now."]],
  corlis: [['corlis', "I hit, and then I'm gone. Don't wait for me to stand still."]],
  tamsin: [['tamsin', "Point me at the one you want dead. I'll show everyone where it's thin."]],
};
/** the cues owed by the promoted among these specs (each said once, ever) */
export function artCues(save, specs) {
  save.cued = save.cued || {};
  const out = [];
  for (const sp of specs) {
    if (!sp.look || !ART_CUES[sp.look] || save.cued[sp.look] || !(E.CLASSES[sp.cls] && E.CLASSES[sp.cls].tier)) continue;
    save.cued[sp.look] = 1; out.push(...ART_CUES[sp.look]);
  }
  return out;
}

// ---------------------------------------------------------------- gifts: what the march gives, once each
// place: the place id; when(c): c = { s, w, fate, found, flags, revisit }; then items into the packs, a record, lines.
export const GIFTS = [
  { id: 'honey', place: 'ring', when: (c) => c.revisit, item: 'elixir', lines: [
    [null, 'In the middle of the ring, a thimble of honey with a lid on it. It has been left for somebody, and the ring seems to think it was Wren.'],
    ['maud', "Hollow honey. My gran swore it would mend a broken leg, if you could stop eating it first."]] },
  { id: 'wennick-badge', place: 'hamlet-east', when: (c) => c.fate('b6') === 'sent', item: 'insignia', lines: [
    [null, 'The reeve presses something into Wren\'s hand: a tin badge, a lance and a lamp. "My grandfather\'s. He kept the Wennick road for the old king."'],
    [null, '"You sent us Marta\'s people instead of a fight. Give it to someone who\'d do the same."']] },
  { id: 'lamplight', place: 'lamp', when: (c) => c.w.has('tamsin'), item: 'lamplight', record: 'proclamations', lines: [
    ['tamsin', "This is one of ours. A Lamp's own tome. The warden who kept this house would want it carried, not left."],
    ['garran', '(looking at the second proclamation) That countersign. Oswin Thale. The chamberlain.'],
    ['tamsin', 'You knew him?'],
    ['garran', 'He was in the room at Saltmere when Aldren died. He knew it was the ninth as well as I do. ...Twelve years, and I never asked him why he signed the twelfth.']] },
  { id: 'toll-rubbing', place: 'checkpoint', when: (c) => c.w.has('tamsin'), record: 'rubbing', lines: [
    [null, 'Tamsin takes a rubbing of both boards, one over the other, on the same sheet.']] },
  { id: 'cloak', place: 'hamlet-vale', when: (c) => c.s >= 2 && c.w.has('tamsin'), record: 'cloak', lines: [
    [null, 'On the alehouse wall hangs a cloak nobody wears: dark blue, very fine, worn through at one shoulder as if something heavy had been carried in it.'],
    [null, '"Eleven winters back," says the widow, "an old man in court shoes took my Tam\'s coat off the door in the snow, and left that. Fair trade, I call it."'],
    [null, 'The two old soldiers at once disagree. A priest. A pedlar. "A ghost," says the widow. They were all there.'],
    ['tamsin', "That's royal weave. Made for a queen, and carried a long way by someone who wasn't one."]] },
  { id: 'sovereign', place: 'hamlet-coast', when: (c) => c.s >= 2 && c.w.has('tamsin'), item: 'sovereign', lines: [
    ['tamsin', "The name on that blue boat. It isn't a name nobody can read. It's Mornish: a moneychanger's script. 'The Honest Weight'."],
    [null, 'Under the stern thwart, wedged where a hand would find it, is a gold coin. The king on it is not in any genealogy Tamsin knows.'],
    ['tamsin', "An Uncrowned Sovereign. More of these were minted than of any real king, and Morna still takes them at full weight. Somebody in Morna was paying somebody on this coast."],
    ['maud', "Eleven years it's lain there. The Point repaints that boat every spring."]] },
  { id: 'mercy', place: 'gibbet', when: (c) => c.s >= 2, item: 'mercy', lines: [
    [null, "At the foot of the post, as Veyrian law requires, the hanged man's sword is driven into the ground, so nobody may say Veyr kept it."],
    ['wren', "It's blunt at the point."],
    ['garran', "It's meant to be. A Veyrian mercy. Old law: a man who turns his back has lost his honour, not his life. It wounds. It never kills."],
    ['wren', 'And they hang their looters over it.'],
    ['garran', 'Laws change. Smiths don\'t.'],
    [null, '(A blade that never strikes the killing blow: a foe it would kill is left at 1 HP instead.)']] },
  // the Lamplighter's Lantern's treasure (explore.js): a staff that heals from three tiles away
  { id: 'longlight', place: 'lampcave', when: () => true, item: 'longlight', lines: [] },
  { id: 'stone', place: 'boundary', when: (c) => c.w.has('tamsin'), record: 'stone', lines: [] },
  // the recruits (recruits.js): join, and the scene that says so. Kit on the hill any time after the fords; Odile at
  // Wennick only until Greywater falls, after which Wennick says where she went
  { id: 'kit', place: 'hats', when: (c) => c.s >= 1, join: 'Kit Sallow', lines: MEETINGS.kit },
  { id: 'odile', place: 'hamlet-east', when: (c) => c.s === 1, join: 'Odile Pennywort', lines: MEETINGS.odile },
  { id: 'odile-gone', place: 'hamlet-east', when: (c, save) => c.s >= 2 && !hasJoined(save, 'Odile Pennywort'), lines: MEETINGS.odileGone },
  // the twelfth pass: discoveries that change the battle. The Imperial Survey changes where the company can begin one
  // (game.js SURVEY); the Old Marching Horn calls whoever the company was kind to on the road (game.js FRIENDS)
  { id: 'survey', place: 'hand', when: (c) => c.s >= 1, record: 'survey', lines: [
    [null, "In the palm of the stone hand, under the leaves, a bronze tube, capped and sealed, as if the hand had been holding it out all along."],
    [null, 'Inside, a map on vellum: roads, fortresses and mile-stones, all of the march, none of it in any shape the march has now.'],
    ['garran', "An imperial survey. The old army drew these for marching, not for lords. Look: a road along the sea under Greywater's cliff. And one up to the watchtower over Crownfall."],
    ['wren', "Nobody uses them?"],
    ['garran', "Nobody remembers them. Which is the next best thing to a road of your own."],
    [null, '(Where a battle has a surveyed road, the company can march in by it: some of them start somewhere the enemy is not watching.)'],
  ] },
  { id: 'horn', place: 'hollowmarch', item: 'horn', when: (c) => c.s >= 1 && (c.fate('b1') === 'fed' || c.fate('b3') === 'spared' || (c.fate('b5') === 'beaten' && !c.found.cartLost) || c.fate('b6') === 'sent'), lines: [
    [null, 'Hob Pellam is waiting at the gate with something long, wrapped in a feed sack.'],
    ['Hob Pellam', "The road guard's marching horn. When a post was in trouble it blew this, and every farm that owed the guard a kindness came running."],
    ['Hob Pellam', "Nobody's owed the guard a kindness in twelve years. I hear people on the road owe you a few."],
    [null, '(The Old Marching Horn: once a battle, whoever carries it can call the people the company has been kind to.)'],
  ] },
  { id: 'reed', place: 'hand', when: (c) => c.fate('b5') === 'beaten' && !c.found.cartLost, record: 'reed', lines: [] },
];
/** the gifts a place has for the company now (granted as they are said) */
export function giftsAt(save, placeId, c) {
  initKit(save);
  const out = [];
  for (const g of GIFTS) {
    if (g.place !== placeId || save.got[g.id] || !g.when(c, save)) continue;
    save.got[g.id] = 1;
    out.push(...(typeof g.lines === 'function' ? g.lines(c) : g.lines).filter(Boolean));
    if (g.join) out.push(...join(save, g.join));
    if (g.item) out.push(stow(save, g.item));
    if (g.record) { const n = note(save, g.record); if (n) out.push(n); }
  }
  return out;
}
/** what a battle won or a band settled leaves the company */
export const SPOILS = {
  // the first insignia comes with the fords, so the first promotion lands before Greywater and Greywater can show it off
  // (DIRECTION.md, the tenth pass); still three in Act I: this, band b4, and the Wennick reeve's badge
  'chapter:smoke': ['handaxe', 'insignia', 'boathook'], // the boathook: the fords' ferry, and the answer to a man who won't leave his keep
  'chapter:greywater': ['gilded'],
  'band:b4:joined': ['insignia'], 'band:b4:beaten': ['insignia'],
  'band:b7:beaten': ['horseslayer'], // against Veyr's riders at Crownfall
  'band:b5:beaten': [{ record: 'tally' }],
  'band:b6:beaten': ['javelin'],
  'band:b1:beaten': ['vulnerary'],
};
export function spoils(save, key) {
  const out = [];
  for (const s of SPOILS[key] || []) {
    if (typeof s === 'object') { const n = note(save, s.record); if (n) out.push(n); } else out.push(stow(save, s));
  }
  return out;
}
