// The King's Star: Act III, depth 6 (rules/campaign.js shaft; the map rules/shmap.js, painted by throne.js drawShaft;
// Morvane's sprite art/morvane.js, the stone folk art/kings.js). The floor of the shaft, which was the Well-City's square
// under open sky. The design identity is confrontation and persuasion (docs/DIRECTION.md, "Act III: the descent"):
// Morvane is sincere, and the battle can end with him talked down. The Star's light comes down the shaft and crosses the
// floor toward the seat he has set on the well-head; it heals whoever bears the regalia and burns everyone else. Wren
// bears what the company carried down (engine `bears`). What the company did and learned on the way changes it:
//   - the processional way unbroken (`unbroken`): the city's people in stone round the well stand aside from the gaps,
//     and nobody passing wakes them. Broken: they stand in the gaps, and wake as the kings did
//   - Morvane's page (`morvanepage`): Seraphine can talk to him from the start, not only once he is losing
//   - Captain Penn talked round (found.processional.captain): his rearguard does not follow the company down
//   - the seat under the banners (`theseat`): Seraphine knows what she is looking at
// Every line after names only what the company did and saw.
import { lost } from './classic.js';
import { note, levelTo } from './progress.js';
import * as SH from './rules/shmap.js';

const SERA = 'Princess Seraphine', MORVANE = 'Chancellor Aurel Morvane';
const REGIONS = ['hollowway', 'harbour', 'lamps', 'exile'];
/** each find on the floor, by its title: the company's record id it becomes */
export const RECORDS = { 'A torn page': 'fifthpage', 'Morvane\'s satchel': 'copyistletter', 'The rim of the old square': 'weanswer' };
const REGALIA = ['crown', 'sceptre', 'ring'];
const here = (name, founder) => (save) => (founder || !!(save.joined || {})[name]) && !lost(save, name);
/** who can say an after-line: the founders unless lost, the joined unless lost */
const SPEAKS = { seraphine: here(SERA, true), garran: here('Sir Garran Vale', true), tamsin: here('Tamsin Hale', true), merrin: here('Master Merrin Lisle') };

/** what the company knows, and did, that the floor will answer to */
export function knowledge(save) {
  const r = save.record || {}, pw = (save.found || {}).processional || {};
  return { unbroken: !!r.unbroken || (pw.broken === 0), leave: !!r.facing, page: !!r.morvanepage, penn: pw.captain === 'talked', seat: !!r.theseat };
}

/** which field the battle is fought on: the people in stone in the gaps, or stood aside (fields.js) */
export const fieldFor = (save) => (knowledge(save).unbroken ? 'shaftaside' : 'shaft');

/** the regalia the company carried down: in the packs, or in someone's hands */
export function regalia(save) {
  const has = (id) => (save.packs || []).some((i) => i.id === id) || Object.values(save.roster || {}).some((r) => (r.items || []).some((i) => i.id === id));
  return REGALIA.filter(has);
}

/** the chapter as written, plus what the company knows */
export function dress(ch, save) {
  const k = knowledge(save), joined = (n) => !!(save.joined || {})[n] && !lost(save, n);
  const packed = REGALIA.filter((id) => (save.packs || []).some((i) => i.id === id)); // whatever no one holds, Wren bears
  let red = ch.red.map((u) => ({ ...u })), intro = [...ch.intro], goal = ch.goal, scenario = { ...ch.scenario }, map = ch.map;
  if (k.seat) intro.splice(2, 0, ['seraphine', 'Like the one under the banners. Facing out.']);
  // docs/screenplay, Act III scenes 2 and 3: the back stair, paid without a line; and who is not looked at
  if (!lost(save, SERA)) {
    const at = intro.findIndex(([, l]) => /^By whoever sits/.test(l));
    if (at >= 0) intro.splice(at + 1, 0, [null, 'Nobody looks at Seraphine. It takes some effort.']);
    if (!lost(save, 'Sir Garran Vale')) intro.unshift(
      [null, 'On the last stair Garran stands aside to let Seraphine pass. He did that once before, on another stair.'],
      [null, 'This time he follows her down.']);
  }
  if (k.unbroken) {
    map = 'shaftaside'; scenario.leave = true;
    // no one in stone between him and the company, so Morvane stands ready for it himself (ACT_III_REVIEW 4.1)
    red = red.map((u) => (u.name === MORVANE ? { ...u, boost: { ...u.boost, hp: u.boost.hp + SH.MORVANE_ASIDE.hp, def: u.boost.def + SH.MORVANE_ASIDE.def } } : u));
    // nothing in the gaps but Morvane's own wardens: the Hand comes to meet the company on the seat side of the ring
    scenario.reinforce = (scenario.reinforce || []).map((r) => (r.tag === 'hand' && r.turn === 3
      ? { ...r, turn: SH.HAND_SEATSIDE_TURN, at: SH.HAND_SEATSIDE, note: 'White coats climb out of the old square\'s drain, between the company and the seat.' } : r));
    intro.push([null, 'Round the benches stand people in stone, with baskets and tools. They are not in the gaps. They have stood aside.']);
    intro.push(['chancellor', 'They stood aside for you. Nobody will stand aside for me. ...I am not good at this. I will do it anyway.']);
    goal = goal.replace(' The people in stone in the gaps sleep: strike one, or stop beside one, and it wakes.', '');
  } else {
    scenario.leave = k.leave;
    intro.push([null, 'Round the benches stand people in stone, with baskets and tools. One stands in each gap, eyes shut.']);
    if (k.leave) goal = goal.replace('strike one, or stop beside one, and it wakes', 'the company has asked their leave, so only a blow wakes one');
  }
  if (k.penn) { scenario.reinforce = (scenario.reinforce || []).filter((r) => r.tag !== 'rearguard'); intro.push(['garran', 'Nobody on the stair behind us. Captain Penn is holding the road.']); }
  if (!lost(save, SERA)) {
    const open = k.page ? [['seraphine', 'I read your page. "It can answer again." You believe that.'], ['chancellor', 'With all my heart, Highness.']] : [];
    red = red.map((u) => (u.name === MORVANE ? { ...u, talk: { ...u.talk, wounded: !k.page, lines: [...open, ...u.talk.lines] } } : u));
    goal += k.page ? ' Seraphine can talk to Morvane.' : ' Wound Morvane and Seraphine can talk to him.';
  }
  const done = REGIONS.filter((f) => (save.flags || {})[f]).length, foeLevel = ch.foeLevel - (REGIONS.length - Math.max(2, done));
  const blue = ch.blue.map((sp) => (sp.name === SERA ? levelTo(sp, foeLevel - 1) : sp.name === 'Wren' && packed.length ? { ...sp, bears: packed } : sp));
  if (packed.length) { const names = packed.map((id) => `the ${id}`), list = names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}` : names[0];
    intro.push([null, `Wren carries ${list}. In the light ${names.length > 1 ? 'they hum' : 'it hums'}.`]); }
  intro.push([null, 'The Star\'s light touches the foot of the stair, and starts across the floor.']);
  return { ...ch, map, foeLevel, red, blue, intro, goal, scenario };
}

/** what the battle left (found.shaft): how it ended, the stone folk woken and broken, the finds read, Morvane */
export function outcome(B, log, save) {
  const folk = B.units.filter((u) => u.tag === 'king'), m = B.units.find((u) => u.name === MORVANE) || {};
  const res = { how: B.reason, turn: B.turn, by: Object.entries(knowledge(save)).filter(([, v]) => v).map(([k]) => k),
    woken: folk.filter((u) => !u.stone).length, broken: folk.filter((u) => u.dead).length,
    read: log.visits.map(([t]) => RECORDS[t]).filter(Boolean), morvane: log.talked.includes(MORVANE) ? 'talked' : m.dead ? 'fell' : 'stood' };
  save.found = save.found || {}; save.found.shaft = res;
  return res;
}

/** after: the floor of the shaft, with the Star over it */
export function afterLines(res, save) {
  const out = [], k = knowledge(save), n = res.broken;
  if (res.morvane === 'talked') out.push([null, 'Morvane lowers his hands. He looks at the seat a long time, and then at Seraphine.'], ['chancellor', 'Then you will ask them out loud. Well. I will be listening.'], ['seraphine', 'Then they will be afraid together, and heard. Sit down, Chancellor. On the floor, like the rest of us.']);
  else if (res.morvane === 'fell') out.push([null, 'Morvane is down by the seat, and breathing.'], ['seraphine', 'He lives. He hears whatever they answer, like everyone.']);
  else out.push([null, 'Wren puts her hand on the seat and does not sit. Morvane looks at her, and lowers his hands.']);
  if (k.unbroken && !res.woken) out.push([null, 'The people in stone round the well stood aside for the company. They have not moved again.']);
  else if (n) out.push([null, `${n === 1 ? 'One of the people in stone lies' : `${n} of the people in stone lie`} broken in the gaps of the ring.`], ['garran', 'They stood here so nobody would have to. And we broke them to get in.']);
  if (res.read.includes('weanswer')) out.push(['tamsin', 'WE ARE THE ANSWER.']);
  if (res.read.includes('copyistletter')) out.push(['wren', '"Ask the realm first, out loud." You\'ve had this twenty years.'], ...(res.morvane === 'fell' ? [] : [['chancellor', 'I read it in Avel, Highness. I could hear Avel while I read it.']]));
  if (res.read.includes('fifthpage')) out.push(['merrin', 'The page said whoever sits with all three is the one it asks through. Not crowned. Asked.']);
  out.push([null, 'The light has reached the floor. Far up, the Star will stand over the shaft all its season. There is time now.']);
  out.push(['wren', 'Then there\'s time. Up, first. I want to hear from everyone before anyone answers anything.']);
  for (const id of res.read) { const l = note(save, id); if (l) out.push(l); }
  if (k.unbroken && !n) { const l = note(save, 'stoodaside'); if (l) out.push(l); }
  return out.filter(([who]) => !SPEAKS[who] || SPEAKS[who](save));
}
