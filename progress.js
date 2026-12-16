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
import { bondsFor } from './supports.js';
import { MEETINGS, join, hasJoined } from './recruits.js';
import { MILITIA } from './muster.js';

export const PROMOTE_LEVEL = 10; // the genre's: rank is earned in the middle of the war, not before Greywater (docs/DESIGN_BIBLE.md, 9; was 4 from the tenth pass)
export const CARRY = 5; // what one person can carry into a battle (the engine's limit)

/** things that never go into a battle: they are used between them */
export const KIT = {
  insignia: { name: 'Old Guard insignia', note: `Promotes a companion of level ${PROMOTE_LEVEL} or more. Used at camp.`,
    lore: "A tin badge of the old King's Guard, a lance and a lamp, worn by every rank. No king has granted rank in twelve years: whoever pins one on now decides that for themselves." },
};

/** the company's record: things found that are evidence of something, kept for later (Act II reads them) */
/** The company's record: what it has found, as an archaeological journal, not a quest log (the director, Dec 16).
 *  Each entry is one piece of evidence, kept by its id (the save holds save.record[id] = 1, in the order found):
 *    kind   'document' | 'inscription' | 'artifact' | 'testimony': what sort of evidence it is
 *    where  where it was found, as the text itself says it; null where the text doesn't
 *    by     who wrote, said or made it, where that is known; null otherwise
 *    name   its title in the journal
 *    lore   the text: what it says, or what it is
 *    words  an inscription's own words, exactly as the text quotes them (the journal's rubbing); only where it does
 *  Only presentation lives here. When an entry is found is the business of the places that call note(save, id).
 *  Nothing here connects entries, scores them, or says which is true: they may contradict one another. */
export const RECORD = {
  charterlaw: { kind: 'document', where: 'the reading room at Avel', by: null, name: 'two copies of one charter law', lore: 'From the reading room at Avel, forty years apart. The older: a question the Throne\'s counsel advised against may still be put, and the realm may still refuse. In the newer, that line is ruled through.' },
  thalenotes: { kind: 'document', where: 'the upper ferry', by: 'Oswin Thale', name: 'a ledger of quiet nights', lore: 'Thale\'s, at the upper ferry: twelve years of nights, each with the King\'s Star\'s height and one word, "quiet". On the first page, older: "It was asked out of season. It answered the only one in the room."' },
  coins: { kind: 'artifact', where: 'Cassiel', by: 'weighed by Amaury Wint', name: "Amaury Wint's weighing", lore: 'Faces from the company\'s purses, weighed in Cassiel: a king light by a twelfth, a king hammered flat, a toll older than kings, a sun-disc heavier than gold, and a princess struck this year.' },
  proclamations: { kind: 'document', where: 'the Lamp safehouse', by: null, name: 'two proclamations', lore: "Two proclamations of King Aldren's death, from the Lamp safehouse: one says the ninth night of spring; the other the twelfth, countersigned by the chamberlain, Oswin Thale. Garran says the ninth." },
  tally: { kind: 'document', where: 'the Ferrier\'s cage-cart', by: null, name: 'an ash-grey tally', lore: "From the Ferrier's cage-cart: a buyer's tally for five Hollow Folk children, paid in good silver, burned with a grey handprint. The reed-cutter would not touch it." },
  rubbing: { kind: 'inscription', where: 'the Spine checkpoint', by: null, words: 'By leave of the Crown, free passage to all who walk.', name: 'a rubbing of the toll board', lore: "From the Spine checkpoint. Under Vantry's paint: 'By leave of the Crown, free passage to all who walk.' Over it: a copper a head, four for a coffin." },
  cloak: { kind: 'artifact', where: 'the Ashby alehouse', by: null, name: 'a thread of royal weave', lore: "From the cloak on the Ashby alehouse wall, left eleven winters ago by an old man in court shoes who took a widow's coat in the snow. Priest, pedlar or ghost? Tamsin says the weave was made for a queen." },
  plate: { kind: 'inscription', where: 'the lamp-house in the city with no name', by: null, words: 'the one who is answered', name: 'the word on the bronze plate', lore: "From the lamp-house in the city with no name. In the old tongue the coronation rite still uses, it is the word for king, built backwards: 'the one who is answered'." },
  head: { kind: 'inscription', where: 'Crownfall', by: null, words: 'the one who is answered', name: "the word on Crownfall's crown", lore: "Cut round the band of the fallen stone head at Crownfall, in the old tongue: 'the one who is answered'. Not a king's name. A king's title, from before there were kings." },
  stone: { kind: 'inscription', where: 'Crownfall vale', by: null, name: 'the boundary stone', lore: "In Crownfall vale: an imperial mile-stone, Avarre's lion on one face, Veyr's star on the other, both over the eagle. The border crossed thirty-three times in twelve years is a dead empire's tax line." },
  survey: { kind: 'document', where: 'the Sunken Hand', by: null, name: 'the imperial survey', lore: "From the palm of the Sunken Hand: the empire's map of the march. Its old roads, under Greywater's cliff and to Crownfall's watchtower, go unwatched. Where a battle has one, the company can march in by it." },
  // Act II's fragments of the founding (docs/HISTORY.md): each an ordinary thing first, and only together a history
  facing: { kind: 'inscription', where: 'the forty-seventh village', by: null, name: 'the stone that faces the wood', lore: 'By the brook at the forty-seventh village: an imperial marker, its eagle and number facing into the trees, not down the road. The Hollow Folk say their names to it before they cross. "Asking leave," they call it.' },
  goldknots: { kind: 'artifact', where: null, by: null, name: 'the gold knots', lore: 'On the counters\' cords: a gold knot whenever the crown\'s iron went to a new king\'s name. Thirty-odd years back, two gold knots one season apart.' },
  silverknots: { kind: 'artifact', where: 'the forty-seventh village', by: null, name: 'two silver knots', lore: 'On one cord in the forty-seventh village, seventeen years back: two silver knots, tied side by side. One is worn smooth with touching. Nobody touches the other.' },
  easternpay: { kind: 'document', where: 'a Cassiel counting house', by: null, name: 'the eastern pay', lore: 'In a Cassiel counting house, carried forward on every page since before Morna had a king: a debt called the eastern pay. Bread, carts and a year\'s wages for households going east.' },
  easterndate: { kind: 'testimony', where: null, by: 'Master Merrin Lisle', name: 'the date of the eastern pay', lore: 'Merrin read it: four months before the Rebellion of the East. "You don\'t buy carts for a rebellion. You buy them for a move."' },
  backtodoor: { kind: 'testimony', where: 'Cassiel', by: 'Guardsman Kester', name: 'the Saltmere custom', lore: 'From Guardsman Kester at Cassiel: the Saltmere Guard stand with their backs to a door, never facing it. "You never face what you\'re keeping." Nobody ever told them why.' },
  edict: { kind: 'document', where: 'Avel', by: null, name: 'the edict with a hole in it', lore: 'An imperial edict, copied at Avel: "At the Star the province shall be asked, and those who are to answer shall be..." Every copy is cut at the same word.' },
  summerpalace: { kind: 'testimony', where: 'Avel', by: 'Captain Daune', name: "Captain Daune's mother", lore: 'Captain Daune, at Avel: her mother laundered at Veyr\'s summer palace. One morning there was a princess, and there had been no confinement. Veyr says a Star-child. Her mother said a foundling.' },
  chainkey: { kind: 'artifact', where: 'the upper ferry', by: null, name: 'the key on the chain', lore: 'Thale\'s oxblood coat, at the upper ferry: his chain of office ends in an iron key, worn smooth. No lock in the palace takes it. Garran says the old Guard captains wore one.' },
  queenswoman: { kind: 'testimony', where: 'the upper ferry', by: 'Oswin Thale', name: "the queen's woman", lore: 'Thale, at the upper ferry: the night Saltmere burned, the queen\'s woman went aboard the Veyrian ship with a bundle in her arms. He signed her pass. He thought it was the queen\'s jewels.' },
  firstoath: { kind: 'inscription', where: 'the Guard\'s memorial in the capital', by: null, words: 'WHO GOES DOWN? NONE WHILE WE STAND.', name: 'the first challenge', lore: 'On the Guard\'s memorial in the capital, under the oldest names: WHO GOES DOWN? NONE WHILE WE STAND. Garran was taught "Who goes there?"' },
  relief: { kind: 'inscription', where: 'the palace front in the capital', by: null, name: 'the Rebellion of the East', lore: 'On the palace front in the capital: the first king and a marshal of the East at a table, hands clasped. The inscription calls it the Rebellion of the East, put down.' },
  regentsbill: { kind: 'document', where: 'the palace gate', by: null, name: "the Regent's bill", lore: 'Pasted on the palace gate: the Veyrian woman in the Chancellor\'s train is no princess but an impostor with a painted hand, and the pretext for an eastern war.' },
  // Act III, the cellars (genealogist.js): what the company carried out of Hollin Crewe's archive, or he gave up
  edricroll: { kind: 'document', where: 'the cellars under the palace', by: null, name: 'the first roll', lore: 'A royal genealogy from the cellars under the palace, forty years old. Two sons: Edric, the elder, and Aldren. Beside Edric\'s name, in red: ASKED.' },
  scraped: { kind: 'document', where: 'the cellars under the palace', by: null, name: 'the second roll', lore: 'The same genealogy copied fair a year later. Aldren\'s father has one son. Where Edric was, the calfskin is thin from scraping.' },
  writehimout: { kind: 'document', where: 'the cellars under the palace', by: 'King Aldren', name: 'Aldren\'s letter to his genealogist', lore: '"Hollin. Write him out. He was asked and would not sit. If they remember him, they will ask why." In the king\'s own hand.' },
  physician: { kind: 'document', where: 'the cellars under the palace', by: 'the royal physician', name: 'the physician\'s day-book', lore: 'The royal physician, twelve years ago: called to the well-hall at night, nothing to be done, "entered as fever, as told".' },
  avelshelves: { kind: 'artifact', where: 'the charter halls under the capital', by: null, name: 'Avel\'s shelves', lore: 'In the charter halls under the capital: books with Avel\'s shelf-marks, from its lower archive. Merrin says they were moved there before Avel burned.' },
  // Act III, the city that left (cityleft.js): what stayed, and what went
  namesgone: { kind: 'inscription', where: 'the city under the charter halls', by: null, name: 'the cut-out names', lore: 'In the city under the charter halls: over every door, a name cut and then cut out. Neat work, the whole street. Nobody hurried.' },
  stonechisel: { kind: 'artifact', where: 'the city under the charter halls', by: null, name: 'the mason\'s yard', lore: 'In the city under the charter halls: blocks of the figures\' pale stone, and a hundred chisels worn to stubs. One figure has an iron chisel in its lap.' },
  facingout: { kind: 'inscription', where: 'the city under the charter halls', by: null, name: 'the figures round the shaft', lore: 'Round the capped shaft in the city under the charter halls: ordinary people in stone, life-size. Every one has its back to the shaft.' },
  firstcord: { kind: 'artifact', where: 'the water-road under the capital', by: null, name: 'the cord on the last ring', lore: 'On the quay of the water-road under the capital: a knotted cord on the last boat-ring, gone grey. Every other ring is empty.' },
  // Act III, the processional way (processional.js)
  askedkings: { kind: 'inscription', where: 'the processional way', by: null, words: 'ILSE. ASKED AT THE STAR, AND ANSWERED.', name: 'the first plinth', lore: 'On the processional way under the capital: ILSE. ASKED AT THE STAR, AND ANSWERED. Every plinth down the way says the same, with another name.' },
  morvanepage: { kind: 'document', where: 'the processional way', by: 'the Chancellor', name: 'a page of the Chancellor\'s', lore: 'Dropped on the processional way, in a neat hand: "Every one of them was asked, and the realm answered, and there was peace. It can answer again."' },
  varo: { kind: 'inscription', where: 'the processional way', by: null, words: 'VARO. ASKED OUT OF SEASON.', name: 'the empty plinth', lore: 'The last plinth on the processional way has no figure on it. VARO. ASKED OUT OF SEASON. Nothing else.' },
  unbroken: { kind: 'testimony', where: 'the processional way', by: 'the company\'s own account', name: 'the way, unbroken', lore: 'The company went down the processional way between the kings and queens who were asked, and broke none of them.' },
  benchesin: { kind: 'inscription', where: 'below the processional way', by: null, name: 'the benches', lore: 'Below the processional way, round the well, a ring of blue stone benches. Every one faces in, toward the well.' },
  theseat: { kind: 'inscription', where: 'below the processional way', by: null, name: 'the high seat', lore: 'Where one bench was, a high timber seat wedged in at the well\'s lip. It faces out, toward everyone else.' },
  hissonsits: { kind: 'inscription', where: null, by: null, words: 'HE SAT. HIS SON SITS.', name: 'his son sits', lore: 'A barrow under a banner-pole, its stone cut badly: HE SAT. HIS SON SITS.' },
  punchedsuns: { kind: 'artifact', where: null, by: null, name: 'the punched discs', lore: 'Beside moulds for a crown, a rod and a plain ring: a heap of sun-discs, every one with its middle punched out.' },
  bannersoath: { kind: 'inscription', where: null, by: null, words: 'WHERE HE SITS, WE STAND.', name: 'the banners\' oath', lore: 'A standing stone with a hand cut in it: WHERE HE SITS, WE STAND.' },
  meetingtree: { kind: 'inscription', where: null, by: null, name: 'the nailed tree', lore: 'Under the banners, the stump of a great tree gone to stone, studded with iron nails.' },
  fifthpage: { kind: 'document', where: 'the foot of the shaft', by: null, name: 'the torn page', lore: 'At the foot of the shaft: "...whoever holds none, its light burns. Whoever holds all three and sits is not crowned. They are asked through."' },
  copyistletter: { kind: 'document', where: 'Morvane\'s satchel', by: 'a hand at Avel', name: 'the letter from Avel', lore: 'In Morvane\'s satchel, twenty years folded: "If he must ask, ask with the Star, and ask the realm first. Out loud."' },
  weanswer: { kind: 'inscription', where: 'the Well-City\'s square', by: null, words: 'WE ARE THE ANSWER. WE STAY SO THAT NO ONE HAS TO.', name: 'the rim of the square', lore: 'Round the rim of the Well-City\'s square at the bottom of the shaft: WE ARE THE ANSWER. WE STAY SO THAT NO ONE HAS TO.' },
  stoodaside: { kind: 'testimony', where: 'round the well', by: 'the company\'s own account', name: 'the ring, open', lore: 'The people in stone round the well stood aside for the company, which had broken none of the kings above.' },
  reed: { kind: 'artifact', where: null, by: 'the child from the Ferrier\'s cart', name: 'a twist of reed', lore: 'From the child the company carried home from the Ferrier\'s cart. It does not do anything. Wren keeps it in her sleeve.' },
};

export const nameOf = (id) => (KIT[id] || RECORD[id] || E.itemInfo(id) || {}).name || id;
/** which of the armoury's icons a thing takes (art/ui.js HM.ICON) */
export function iconOf(id) {
  const w = E.WEAPONS[id]; if (w) return ['sword', 'lance', 'axe', 'bow', 'tome', 'staff'].includes(w.kind) ? w.kind : 'thing';
  const it = E.ITEMS[id] || {};
  return it.heal ? 'flask' : it.booster ? 'herb' : it.ward ? 'shield' : it.horn ? 'horn' : it.relic ? 'relic' : (it.torch || it.flare || it.healRange || /lamp|lantern|light/i.test(it.name || '')) ? 'lamp' : 'thing';
}
export const noteOf = (id) => { const i = KIT[id] || E.itemInfo(id) || RECORD[id] || {}; return i.lore || i.note || ''; };
const usesOf = E.fullUses; // weapons wear out too (engine.js wear)

/** make sure the save has the kit fields */
export function initKit(save) {
  save.packs = save.packs || []; save.record = save.record || {}; save.got = save.got || {}; save.roster = save.roster || {};
}
/** put something in the packs; returns the line that says so */
export function stow(save, id, uses = usesOf(id)) {
  initKit(save); save.packs.push({ id, uses });
  return [null, `${KIT[id] ? '' : 'Received: '}${nameOf(id)}${KIT[id] ? ', into the packs.' : '. (In the packs.)'}`];
}
/** a chapter won: whatever its `rewards` name goes into the packs, once. The only way the regalia enter the save, so
 *  the text and the state cannot part (the sceptre was only ever in the text until the third blind read). */
export function grant(save, ch) {
  initKit(save);
  const held = (id) => save.packs.some((i) => i.id === id) || Object.values(save.roster || {}).some((r) => (r.items || []).some((i) => (i.id || i) === id));
  return (ch.rewards || []).filter((r) => !held(r.item)).map((r) => stow(save, r.item));
}
export function note(save, id) { initKit(save); if (save.record[id]) return null; save.record[id] = 1; return [null, `(The company's record: ${RECORD[id].name}.)`]; }

/** a company member as the next battle fields them: the chapter's spec, raised by their level-ups, at their rank,
 *  carrying what they carried out of the last battle. Anything the chapter issues that they have never been issued
 *  goes to them if they have room, else to the packs. */
export function fielded(spec, rec, save) {
  if (!spec.name || spec.guest) return spec;
  let sp = rec && (rec.gains || rec.boosted) ? E.veteran(spec, rec) : { ...spec };
  if (rec && rec.cls && E.CLASSES[rec.cls] && E.CLASSES[rec.cls].tier) sp.cls = rec.cls;
  if (save) { const b = bondsFor(save, spec.name); if (Object.keys(b).length) sp.bonds = b; } // supports heard (supports.js)
  if (rec && rec.items) {
    const items = rec.items.map((it) => ({ ...it })), issued = new Set(rec.issued || []);
    for (const id of spec.items || []) if (!issued.has(id)) { if (items.length < CARRY) items.push({ id, uses: usesOf(id) }); else if (save) stow(save, id); issued.add(id); raiseFor(rec, sp.cls, id); }
    rec.issued = [...issued];
    sp.items = items;
    if (rec.wexp) sp.wexp = { ...rec.wexp };
    if (rec.unarmed) sp.unarmed = true; // their last weapon broke (engine.js weaponOf clears it once they carry one)
  }
  return sp;
}
/** A weapon the story hands someone is one they can lift: their rank with its kind rises to what it needs. */
function raiseFor(rec, cls, id) {
  const w = E.WEAPONS[id]; if (!w || !w.rank || !rec.wexp || !E.WIELD[cls] || !E.WIELD[cls].includes(w.kind)) return;
  rec.wexp[w.kind] = Math.max(rec.wexp[w.kind] || 0, E.RANKS[w.rank]);
}
/** what someone can do with a weapon: as wields() in the engine, for a save record (cls, wexp) */
export const canWield = (cls, wexp, id) => E.wields({ cls, wexp: wexp || null }, id);
/** What a plain weapon costs bought on the road, away from Hob's wall: dearer than his. */
export const FIELD_PRICE = 350;
/** Before a battle: anyone whose last weapon broke takes one they can wield from the packs; failing that the company
 *  buys their class's plain weapon on the road, if it has the coin. Returns the lines that say so. Nobody is armed
 *  twice: a battle lost is fought again from the same save, and the weapon is already in their hands. */
export function rearm(save, specs) {
  initKit(save); const lines = [];
  for (const sp of specs) {
    const rec = save.roster[sp.name]; if (!rec || !rec.unarmed || !rec.items || sp.guest) continue;
    const cls = rec.cls || sp.cls, can = (id) => canWield(cls, rec.wexp, id);
    if (rec.items.some((it) => can(it.id))) { delete rec.unarmed; continue; }
    if (rec.items.length >= CARRY) { lines.push([null, `${sp.name} has no weapon, and no room to carry one.`]); continue; }
    const k = save.packs.findIndex((it) => can(it.id)), plain = E.CLASSES[E.baseClass(cls)].w;
    if (k >= 0) { const [it] = save.packs.splice(k, 1); rec.items.unshift(it); lines.push([null, `${sp.name} takes the ${nameOf(it.id)} from the packs.`]); }
    else if ((save.coin || 0) >= FIELD_PRICE) { save.coin -= FIELD_PRICE; rec.items.unshift({ id: plain, uses: usesOf(plain) }); lines.push([null, `${sp.name}'s hands are empty. A ${nameOf(plain)}, bought on the road: ${FIELD_PRICE} coin.`]); }
    else { lines.push([null, `${sp.name} has nothing to fight with, and the company cannot pay for a ${nameOf(plain)}.`]); continue; }
    delete rec.unarmed;
  }
  return lines;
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
      ...(u.wexp ? { wexp: { ...u.wexp } } : {}),
      ...(was.ranked ? { ranked: was.ranked } : {}),
      items: u.items.filter((it) => it.uses == null || it.uses > 0).map((it) => ({ id: it.id, uses: it.uses })),
      issued: [...new Set([...(was.issued || []), ...(spec.items || [])])],
      ...(u.unarmed && !E.weaponSlots(u).length ? { unarmed: true } : {}),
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
    if (!(rec.cls && E.CLASSES[rec.cls].tier)) rec.level = Math.max(rec.level || 1, p.level || 1); // a promoted level is its own
    rec.gains = rec.gains || {};
    if (rec.level >= E.LEVEL.cap) continue;
    const cls = rec.cls || p.cls;
    const now = { ...(p.stats || Object.fromEntries(E.STATS.map((k) => [k, E.CLASSES[cls][k] || 0]))) };
    // a fixed roll per person, per level: the same march gives the same people the same growth
    const rng = E.makeRng([...p.name].reduce((a, ch) => a * 31 + ch.charCodeAt(0), rec.level * 7919 + n) >>> 0);
    rec.xp = (rec.xp || 0) + n;
    while (rec.xp >= E.LEVEL.per && rec.level < E.LEVEL.cap) {
      rec.xp -= E.LEVEL.per; rec.level++;
      const up = Object.keys(E.rollLevel({ name: p.name, cls }, rng, cls, now)); // their own growth, short of their class's caps
      for (const k of up) { rec.gains[k] = (rec.gains[k] || 0) + 1; now[k] = (now[k] || 0) + 1; }
      ups.push({ levelup: { name: p.name, cls, look: p.look, level: rec.level, stats: { ...now }, gains: Object.fromEntries(up.map((k) => [k, 1])) } });
    }
  }
  return people.length ? [[null, `(${why}: +${n} experience each.)`], ...ups] : [];
}

/** who can be promoted now, and how */
/** Garran's branch (docs/HISTORY.md, the Guard): once he knows what the Guard first swore, he may rank as a Keeper instead */
export const knowsOath = (save) => { const r = save.record || {}; return !!r.firstoath && !!(r.backtodoor || r.chainkey); };
export const BRANCH = { 'Sir Garran Vale': { to: 'keeper', when: knowsOath } };
/** every rank this person could take now (the first is the class's own) */
export function ranksFor(save, name, cls) {
  const c = canPromote(save, name, cls); if (!c.ok) return [];
  const b = BRANCH[name]; return [...E.promotionsOf(E.baseClass(cls)), ...(b && b.when(save) && E.BRANCH[b.to] === E.baseClass(cls) ? [b.to] : [])];
}
/** the stat boosters in the packs (engine.js ITEMS: booster), one entry per kind */
export const boostersIn = (save) => [...new Set((save.packs || []).map((p) => p.id).filter((id) => E.ITEMS[id] && E.ITEMS[id].booster))];
/** use a booster from the packs on someone, for good: it is kept on their record apart from what levels gave them
 *  (rec.boosted; engine.js veteran adds it). Returns the gains, or null if there is none to use. */
export function useBooster(save, name, id) {
  const k = (save.packs || []).findIndex((p) => p.id === id), I = E.ITEMS[id];
  if (k < 0 || !I || !I.booster) return null;
  save.packs.splice(k, 1);
  const rec = (save.roster[name] = save.roster[name] || { level: 1, xp: 0, gains: {} });
  rec.boosted = rec.boosted || {};
  for (const [s, n] of Object.entries(I.booster)) rec.boosted[s] = (rec.boosted[s] || 0) + n;
  return { ...I.booster };
}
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
/** A promotion that takes up a new kind of weapon comes with that kind's plain weapon (rank E, which the new kind
 *  starts at), so a Banneret can loose a bow and a Harrier mend on their first day: in hand if there is room, else in
 *  the packs. A kind they already carry a weapon of gets nothing. Returns the lines that say so. */
export function issueArms(save, rec, from, to) {
  const lines = [], had = E.WIELD[from] || [], a = (n) => (/^[aeiou]/i.test(n) ? 'an ' : 'a ') + n;
  for (const kind of (E.WIELD[to] || []).filter((k) => k !== 'bare' && !had.includes(k))) {
    if (!E.WEAPONS[kind] || (rec.items || []).some((it) => (E.WEAPONS[it.id] || {}).kind === kind)) continue;
    const it = { id: kind, uses: usesOf(kind) };
    if (rec.items.length < CARRY) { rec.items.push(it); lines.push([null, `With the badge comes ${a(nameOf(kind))}.`]); }
    else { initKit(save); save.packs.push(it); lines.push([null, `With the badge comes ${a(nameOf(kind))}. Their hands are full: it goes in the packs.`]); }
  }
  return lines;
}
export function promote(save, name, cls, items, choice = null, out = null) {
  const c = canPromote(save, name, cls); if (!c.ok) return null;
  if (choice && ranksFor(save, name, cls).includes(choice)) c.to = choice;
  save.packs.splice(save.packs.findIndex((p) => p.id === 'insignia'), 1);
  const rec = (save.roster[name] = save.roster[name] || { level: 1, xp: 0, gains: {} });
  // the second track (docs/DESIGN_BIBLE.md: 20 levels + 20 promoted): rank starts them again at level 1; the level they
  // ranked at is kept, because the stats they grew there are theirs for good
  rec.ranked = rec.level || 1; rec.level = 1; rec.xp = 0;
  rec.cls = c.to; if (!rec.items) rec.items = items.map((it) => ({ ...it }));
  if (rec.wexp) for (const k of E.WIELD[c.to]) rec.wexp[k] = rec.wexp[k] || 0; // a new kind of weapon starts at rank E
  const lines = issueArms(save, rec, cls, c.to); if (out) out.lines = lines;
  return c.to;
}
/** what each person says when the company pins rank on them (the company, not a king) */
export function promotionLines(key, short, to) {
  const cls = E.CLASSES[to].name.toLowerCase();
  const L = {
    wren: [['maud', 'Hold still.'], [null, 'Maud pins the badge on Wren crooked, then straightens it.'], ['wren', "Who's giving me this?"], ['maud', "We are. There's nobody else left to. Mind you deserve it."]],
    garranKeeper: [[null, 'Wren holds out the badge. Garran turns it over, and scratches something into the back with his knife.'], ['wren', 'What does it say?'], ['garran', 'Who goes down. The old challenge. I\'m done keeping the man. I\'ll keep the door.']],
    garran: [[null, 'Wren holds out the badge. Garran looks at it a long time.'], ['garran', 'I took mine off the night Aldren died.'], ['wren', "Then this one isn't his. It's ours."], ['garran', '...Then I\'ll wear it.']],
    maud: [['maud', 'Rank. At my age. My mother will laugh herself sick.'], ['ansel', 'Your mother will pin it on herself, I think.'], ['maud', '...She will. Give it here.']],
    ansel: [['ansel', "I took vows against rank."], ['wren', "It isn't rank. It's a badge that says we'll follow you into a burning house."], ['ansel', "...That, I can carry."]],
    tamsin: [['tamsin', "For the record: the College doesn't recognise field promotions by a march."], ['garran', 'Noted.'], ['tamsin', "...I'll keep it anyway. For the record."]],
    corlis: [['corlis', "Me? I was a Pennant at the new moon."], ['maud', "And now you're not. That's what the badge says. Don't make me a liar."], [null, 'Corlis pins it on himself, very carefully, as if it might go off.']],
  };
  return [...(L[key === 'garran' && to === 'keeper' ? 'garranKeeper' : key] || [[null, `Wren pins the old guard's badge on ${short}. The company says very little. It doesn't need to.`]]), [null, `${short} is now a ${cls}.`]];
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
    [null, 'In the middle of the ring, a thimble of honey with a lid on it. The ring seems to think it was left for Wren.'],
    ['maud', "Hollow honey. My gran swore it would mend a broken leg, if you could stop eating it first."]] },
  { id: 'wennick-badge', place: 'hamlet-east', when: (c) => c.fate('b6') === 'sent', item: 'insignia', lines: [
    [null, 'The reeve presses a tin badge into Wren\'s hand. "My grandfather\'s. He kept the Wennick road for the old king."'],
    [null, '"You sent us Marta\'s people instead of a fight. Give it to someone who\'d do the same."']] },
  { id: 'lamplight', place: 'lamp', when: (c) => c.w.has('tamsin'), item: 'lamplight', record: 'proclamations', lines: [
    ['tamsin', "This is one of ours. A Lamp's own tome. The warden who kept this house would want it carried, not left."],
    ['garran', 'That countersign on the second one. Oswin Thale, the chamberlain.'],
    ['garran', 'He was in the room when Aldren died. He knew it was the ninth. Twelve years, and I never asked why he signed the twelfth.']] },
  { id: 'toll-rubbing', place: 'checkpoint', when: (c) => c.w.has('tamsin'), record: 'rubbing', lines: [
    [null, 'Tamsin takes a rubbing of both boards on one sheet.']] },
  { id: 'cloak', place: 'hamlet-vale', when: (c) => c.s >= 2 && c.w.has('tamsin'), record: 'cloak', lines: [
    [null, 'On the alehouse wall hangs a fine dark-blue cloak, worn through at one shoulder as if something heavy had been carried in it.'],
    [null, '"Eleven winters back," says the widow, "an old man in court shoes took my Tam\'s coat off the door in the snow, and left that."'],
    ['tamsin', "That's royal weave. Made for a queen, and carried a long way by someone who wasn't one."]] },
  { id: 'sovereign', place: 'hamlet-coast', when: (c) => c.s >= 2 && c.w.has('tamsin'), item: 'sovereign', lines: [
    ['tamsin', "The name on that blue boat isn't unreadable. It's Mornish, a moneychanger's script: 'The Honest Weight'."],
    [null, 'Under the stern thwart, where a hand would find it, a gold coin. The king on it is in no genealogy Tamsin knows.'],
    ['tamsin', "An Uncrowned Sovereign. Morna still takes them at full weight. Somebody in Morna was paying somebody on this coast."],
    ['maud', "Eleven years it's lain there. The Point repaints that boat every spring."]] },
  { id: 'mercy', place: 'gibbet', when: (c) => c.s >= 2, item: 'mercy', lines: [
    [null, "At the foot of the post, by Veyrian law, his sword is driven into the ground."],
    ['garran', "Blunt at the point: a Veyrian mercy. It wounds, it never kills. Laws change. Smiths don't."],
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
    [null, "In the stone palm, under the leaves: a sealed bronze tube, and in it a map of the march older than the march."],
    ['garran', "An imperial survey. A road along the sea under Greywater's cliff; one up to the watchtower over Crownfall. Nobody remembers them."],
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
  // three insignias in Act I: this, band b4, and the Wennick reeve's badge. With rank at level 10 (Milestone 1) they wait
  // in the packs until the company has grown into them
  'chapter:smoke': ['handaxe', 'insignia', 'boathook'], // the boathook: the fords' ferry, and the answer to a man who won't leave his keep
  'chapter:greywater': ['gilded'],
  // from Crownfall on (Milestone 1): steel as the midgame's common metal, an insignia in most chapters so the growing
  // company can rank in the middle of the war, and the specialised weapons late (docs/DESIGN_BIBLE.md, 9)
  'chapter:crownfall': ['steellance'], // the Veyrian paymaster's armoury
  'chapter:hollowwood': ['insignia', 'steelaxe'],
  'chapter:cassiel': ['steelsword', 'longbow'],
  'chapter:harbour': ['insignia', 'keenaxe'],
  'chapter:avel': ['insignia', 'wildfire', 'restore'],
  'chapter:lamps': ['squall'],
  'chapter:exile': ['insignia', 'steelbow'],
  'chapter:throne': ['insignia', 'silverlance'],
  'chapter:square': ['insignia', 'keenlance'],
  'chapter:genealogist': ['insignia', 'silver'],
  'chapter:processional': ['insignia', 'quickbow'],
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

/** a prisoner or a guest written at a lower level, brought up to `level` at her class's expected growth (the Square,
 *  the cellars: Seraphine fights at the level of the men she fights) */
export function levelTo(sp, level) {
  const up = Math.max(0, level - (sp.level || 1)), boost = { ...(sp.boost || {}) };
  for (const k of E.STATS) boost[k] = (boost[k] || 0) + Math.round((E.GROWTH[sp.cls][k] * up) / 100);
  return { ...sp, level: (sp.level || 1) + up, boost };
}
