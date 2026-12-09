// Classic and casual: the two ways to march, chosen once, when a new march begins.
//   casual:  the fallen get up after the battle, as they always have (company.js gives them a scene for it).
//   classic: someone who falls in a battle the company wins is gone for good. Their kit goes into the packs, their
//            place at the fire stays empty, and nothing they would have said is said. Three people the story cannot
//            lose (Wren, whose fall ends the battle anyway, Garran and Tamsin) are carried off badly hurt instead, and
//            sit out the next battle the company fights.
// A battle the company loses is fought again from the start, as it always was, so its dead are not dead: classic only
// takes from a victory. That is the trade Fire Emblem made: every win costs exactly what it cost.
import { CAST } from './rules/campaign.js';
import { stow, initKit } from './progress.js';
import { LAST, GRAVES, ROLES } from './recruits.js';

export const MODES = [
  { id: 'classic', name: 'classic', says: 'A companion who falls in a battle you win is lost for good.' },
  { id: 'casual', name: 'casual', says: 'The fallen are carried off the field, and are back for the next battle.' },
];
export const isClassic = (save) => save.mode === 'classic';

/** the three the story cannot go on without: carried off, not buried */
export const STORY_BOUND = new Set(['Wren', 'Sir Garran Vale', 'Tamsin Hale']);

/** what each of them says as they fall, in classic. bound: carried off; the rest: the last thing they say */
export const LAST_WORDS = {
  'Sir Garran Vale': [['garran', "Not... not yet. Get me off the field, Wren. I'm not done with this war."]],
  'Tamsin Hale': [['tamsin', "I can't... my hand won't... somebody take the satchel. I'll want it back."]],
  'Maud Fenner': [['maud', "Rabbit hole. Would be. ...Tell Tobin he owes me a stick. A good one."]],
  'Brother Ansel': [['ansel', "Left side, below the ribs. Press there. ...No. Leave it, Wren. I know what that is."]],
  'Tobin the Drover': [['Tobin the Drover', "Well. Horses never liked me either. Somebody see to the oxen."]],
  'Old Nan Ebbe': [['Old Nan Ebbe', "Don't fuss, girl. I've had seventy years of it. Take the door back to the Pasks."]],
  Corlis: [['corlis', "Take my boots. ...They were always terrible boots."]],
  'Sergeant Bram Tolley': [['Sergeant Bram Tolley', 'Twelve years on the road guard. It was a good road. Keep it.']],
  ...LAST, // the recruits (recruits.js)
};
const ROLE = { 'Maud Fenner': 'her bow', 'Brother Ansel': 'his staff', 'Tobin the Drover': 'his lance', 'Old Nan Ebbe': 'her tome', Corlis: 'his axe', 'Sergeant Bram Tolley': 'his lance', ...ROLES };
/** the road after: one scene of mourning for each of the dead, spoken by whoever is still there to speak it */
export const GRAVE = {
  'Maud Fenner': [[null, "They bury Maud Fenner by the road, under a thorn, with her bow across her. Nobody says anything clever."], ['wren', 'She would have. Something about the thorn.'], ['garran', "She'd have said we dug it crooked. We did."]],
  'Brother Ansel': [[null, 'They bury Brother Ansel where the road bends, so whoever passes will have to slow down.'], ['wren', "He'd have told us how to dress the wound. All of them. Even this one."], ['garran', "Nobody's left who knows the long strip. Over, under."]],
  'Tobin the Drover': [[null, 'They bury Tobin the Drover on a rise where the oxen can see him. The oxen do not seem to notice.'], ['wren', 'He would have made a joke about that.'], ['maud', 'He did. Last night. I just didn\'t laugh.']],
  'Old Nan Ebbe': [[null, "They carry Old Nan home to Hollowmarch on the Pask door. The Pasks will not take it back."], ['wren', 'Seventy years in the village. Twelve days with us.'], ['maud', "Twelve days and she still out-shouted all of us."]],
  Corlis: [[null, 'They bury Corlis in his boots. Maud insists.'], ['maud', 'Nobody takes them. Not off him.'], ['wren', "He was a Pennant for six years and ours for one season. We'll say it was the season that counted."]],
  ...GRAVES, // the recruits (recruits.js)
  'Sergeant Bram Tolley': [[null, "Tolley's grave is on the old guard road, where he kept watch twelve years. Wren pins his road-guard badge to the marker."], ['garran', 'He signed the twelfth. And then he came over. Both of those are true.']],
};

/** the speaker keys of everyone the company has lost (and of those sitting out, who are not at the fire either) */
export function absent(save) {
  const out = new Set();
  for (const [name, r] of Object.entries(save.roster || {})) {
    if (!r || !(r.fallen || r.out)) continue;
    out.add(name);
    for (const [k, c] of Object.entries(CAST)) if (c.name === name && c.side === 'blue') out.add(k);
  }
  return out;
}
export const lost = (save, name) => !!(save.roster && save.roster[name] && save.roster[name].fallen);
export const sittingOut = (save, name) => !!(save.roster && save.roster[name] && save.roster[name].out);
/** may this chapter spec be fielded: not a grave, not a bed */
/** gone in the story, whatever the mode: Old Nan dies before the last night (DIRECTION.md, the story review: grief) */
export const departedInStory = (save, name) => name === 'Old Nan Ebbe' && !!(save.flags && save.flags.crownfall);
export const fieldable = (save) => (sp) => !sp.name || (!lost(save, sp.name) && !sittingOut(save, sp.name) && !departedInStory(save, sp.name));

/** After a battle the company won. Anyone who sat it out is back on their feet. In classic, anyone who fell in it
 *  (named, of the company, not a guest) is lost or, if the story needs them, carried off to sit out the next one.
 *  Returns the lines that say so. specs: the company the battle was fought with (raw specs). */
export function bury(save, B, specs) {
  initKit(save);
  const lines = [];
  const fought = new Set(specs.map((s) => s.name));
  for (const [name, r] of Object.entries(save.roster)) if (r && r.out && !fought.has(name)) { delete r.out; lines.push([null, `(${short(name)} is fit to march again.)`]); }
  if (!isClassic(save)) return lines;
  for (const u of B.units) {
    // only the company itself: a city's own defenders (Greywater's Lamp Wardens, the Hollow Shield) are not ours to bury
    if (u.side !== 'blue' || !u.dead || !u.name || u.guest || !fought.has(u.name) || u.name === 'Wren' || !(LAST_WORDS[u.name] || STORY_BOUND.has(u.name))) continue;
    const r = (save.roster[u.name] = save.roster[u.name] || { level: u.level, xp: 0, gains: {} });
    if (STORY_BOUND.has(u.name)) { r.out = true; lines.push([null, `${short(u.name)} is carried off the field, badly hurt. ${short(u.name)} will sit out the company's next battle.`]); continue; }
    r.fallen = true; save.lost = [...(save.lost || []), u.name];
    for (const it of (r.items || [])) stow(save, it.id, it.uses);
    r.items = [];
    lines.push([null, `${u.name} is dead. The company takes up ${ROLE[u.name] || 'what they carried'}, and marches on.`]);
  }
  return lines;
}
const short = (n) => (n === 'Captain Edda Dunmore' ? 'Dunmore' : n.split(' ').find((w) => !['Sir', 'Brother', 'Old', 'Sergeant'].includes(w)) || n);
