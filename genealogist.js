// What the Genealogist Kept: Act III, depth 2 (rules/campaign.js genealogist; the map rules/cemap.js, painted by
// throne.js drawCellars). The royal cellars, with the charter halls folded in. The Chancellor's expedition has gone on
// down; Hollin Crewe's clerks stay to scrape his archive clean, coming through the one door in the old wall for the
// rolls in the stacks (no fire: the director's ruling, docs/REFINEMENT_1.md). The design identity is preservation of
// evidence (docs/DIRECTION.md, "Act III: the descent"): each roll is on the clerks' clock, and the desk at the far end
// ends the battle, which stops them, so speed saves records.
// What the company learned before changes it (docs/HISTORY.md, "knowledge unlocks actions"):
//   - the Palace Guard's captain, won over in the Square: the Guard light the cellar lamps (no fog)
//   - the Hollow Folk's trust (the forest way): the counters' water-road comes up under the old wall on turn 2
//   - Edric's crowning, from the counters' gold knots or the light coin: Tamsin can talk Crewe round, and he gives
//     up his drafts, so whatever was scraped of the rolls is kept anyway
// On a win, whatever the clerks didn't scrape is the company's.
//   - Merrin with the company: he knows Avel's shelf-marks, and can carry Avel's lower archive out of the charter halls
// Every line after names only what the company carried out.
import { lost } from './classic.js';
import { note, levelTo } from './progress.js';
import * as CE from './rules/cemap.js';
import { RECRUITS } from './recruits.js';

const MERRIN = 'Master Merrin Lisle', TAMSIN = 'Tamsin Hale', CREWE = 'Hollin Crewe, Royal Genealogist';
const joined = (save, name) => !!(save.joined || {})[name] && !lost(save, name);
const REGIONS = ['hollowway', 'harbour', 'lamps', 'exile'];
const AVEL = 'Avel\'s shelves';
/** each record in the cellars, by its title: the company's record id it becomes */
export const RECORDS = {
  'The first roll': 'edricroll', 'The second roll': 'scraped', 'A letter in the king\'s hand': 'writehimout',
  'The physician\'s day-book': 'physician', [AVEL]: 'avelshelves',
};
const ROLLS = ['edricroll', 'scraped', 'writehimout']; // what Crewe kept drafts of

/** what the company knows that the cellars will answer to */
export function knowledge(save) {
  const r = save.record || {}, sq = (save.found || {}).square || {};
  return {
    lamps: (sq.talked || []).includes('Captain of the Palace Guard'),
    hollow: !!(save.leverage || {}).forestWay,
    edric: !!(r.goldknots || r.coins),
    merrin: joined(save, MERRIN),
  };
}

/** the chapter as written, plus what the company knows */
export function dress(ch, save) {
  const k = knowledge(save), sc = ch.scenario;
  let reinforce = [...sc.reinforce], visits = [...sc.visits], shifts = [...(sc.shifts || [])], red = ch.red.map((u) => ({ ...u })), intro = [...ch.intro], goal = ch.goal, fog = sc.fog;
  if (k.lamps) {
    fog = false; goal = goal.replace(' The lamps are out.', '');
    intro.push(['guardcaptain', 'The Guard keep the cellar lamps. We\'ve lit them. Who goes down?'], ['garran', 'We do.']);
  }
  if (k.hollow) {
    shifts.push({ turn: 2, tiles: [CE.WATERROAD], to: 'o', note: 'The old wall gives by the cistern. The counters\' water-road comes up behind it.' });
    reinforce.push({ turn: 2, side: 'blue', tag: 'counters', at: CE.WATERROAD, note: 'Two counters, up the water-road, with their lamps.', units: [
      { cls: 'archer', name: 'A counter of the Hollow Folk', look: 'folk', guest: true, level: 12, items: ['bow'] },
      { cls: 'duelist', name: 'A counter with a lamp', look: 'folk', guest: true, level: 12, items: ['sword'] }] });
    intro.push(['rook', 'The water-road runs under here. The counters said they\'d come up by the old wall.']);
  }
  if (k.edric) {
    red = red.map((u) => (u.name === CREWE ? { ...u, talk: { by: TAMSIN, reach: 2, lines: [
      ['tamsin', 'Two gold knots one season apart, on the counters\' cords. Two kings. You wrote out the first.'],
      ['crewe', '...Then somebody else remembers him. Good. I was told to write him out. I kept every draft.'],
    ] } } : u));
    goal += ' Tamsin can talk to Crewe: he knows Edric was crowned, and that somebody else knows it now.';
  }
  let blue = ch.blue;
  if (k.merrin) {
    // the chapter is written for him when he is with the company: the muster sends him by default (REFINEMENT_1, late recruits)
    if (!blue.some((sp) => sp.name === MERRIN)) blue = [...blue, RECRUITS.find((r) => r.name === MERRIN).spec];
    visits.push({ at: CE.AT.avel, title: AVEL, only: [MERRIN], until: 6, barred: true, lost: 'The white coats carry Avel\'s shelves down the old stair after the expedition.',
      text: 'Avel\'s shelf-marks, on Avel\'s books, in a hall under the capital. Merrin takes the oldest and doesn\'t say anything.' });
    intro.push(['merrin', 'Those are Avel\'s shelf-marks on that press. They were moved here before Avel burned. Before.']);
    goal += ' Only Merrin can tell which of the charter halls\' books came from Avel.';
  }
  // a company that came early is lighter: a level for each region still to do, as at the Square
  const done = REGIONS.filter((f) => (save.flags || {})[f]).length, foeLevel = ch.foeLevel - (REGIONS.length - Math.max(2, done));
  // Seraphine walks with the company now: a veteran of Veyr's wars, at the level of the men she fights
  blue = blue.map((sp) => (sp.name === 'Princess Seraphine' ? levelTo(sp, foeLevel - 1) : sp));
  return { ...ch, foeLevel, red, blue, intro, goal, scenario: { ...sc, fog, reinforce, visits, shifts } };
}

/** what the battle left (found.genealogist): what was carried out, what the clerks destroyed, and Crewe */
export function outcome(B, log, save) {
  const k = knowledge(save), carried = log.visits.map(([t]) => RECORDS[t]).filter(Boolean);
  const won = B.over === 'blue', talked = log.talked.includes(CREWE);
  // a win stops the clerks: whatever is still on its shelf (a scraped record's visit is gone from B.visits) is the
  // company's. A loss keeps only what was carried out. Speed saves records (REFINEMENT_1: the trade flipped from fire)
  const left = Object.values(B.visits || {}).map((v) => v.title);
  const destroyed = Object.entries(RECORDS).filter(([t, id]) => !carried.includes(id) && (!won || !left.includes(t) || t === AVEL) && (t !== AVEL || k.merrin)).map(([, id]) => id);
  // Avel's shelves are the white coats' to carry off down the stair: only what Merrin took out is the company's
  const kept = [...carried, ...(won ? left.filter((t) => t !== AVEL).map((t) => RECORDS[t]).filter(Boolean) : [])];
  if (talked) for (const id of destroyed) if (ROLLS.includes(id)) kept.push(id); // Crewe's drafts
  const crewe = B.units.find((u) => u.name === CREWE);
  const res = { how: B.reason, turn: B.turn, by: Object.keys(k).filter((x) => k[x]), kept: [...new Set(kept)], destroyed: destroyed.filter((id) => !kept.includes(id)),
    crewe: talked ? 'talked' : crewe && crewe.dead ? 'fell' : 'fled', sword: log.visits.some(([t]) => t === 'A sword with no grip-wrap') || (won && left.includes('A sword with no grip-wrap')) };
  save.found = save.found || {}; save.found.genealogist = res;
  return res;
}

/** after: what the company carried out of the cellars, and the stair going on down */
export function afterLines(res, save) {
  const has = (id) => res.kept.includes(id), out = [];
  if (res.crewe === 'talked') out.push(['crewe', 'A genealogist who scrapes his drafts is just a liar with good handwriting.']);
  else if (res.crewe === 'fled') out.push([null, 'Crewe is gone down the old stair after the expedition, with his ink-case.']);
  if (has('edricroll')) out.push(['tamsin', 'Edric. Crowned, and asked. And he wouldn\'t sit.']);
  else if (has('scraped')) out.push(['tamsin', 'Scraped, and scraped again. Somebody was here, under the king\'s father.']);
  if (has('writehimout')) out.push(['garran', '"Write him out." I carried that man\'s letters for thirty years.']);
  if (has('physician')) out.push(['ansel', '"Entered as fever, as told." He died in the well-hall, then. Not in his bed.']);
  if (has('avelshelves')) out.push(['merrin', 'He emptied Avel\'s lower archive before he burned it. The fire was for the people.']);
  if (!res.kept.length) out.push(['wren', 'Clean vellum. They\'ll say there was never anything here.']);
  for (const id of res.kept) { const n = note(save, id); if (n) out.push(n); }
  out.push([null, 'Past the charter halls the stair goes down into older stone. The carts can\'t follow.']);
  return out;
}
