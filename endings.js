// The endings (docs/STORY.md, "The ending is a choice"; docs/DIRECTION.md, "No ending is the right answer"). After the
// shaft, the company climbs back to the square. The Star stands over it all its season, so there is time to choose.
//   - the council (COUNCIL, room `starnight`): the square under the Star. The company stands round the well-head, and
//     each says what they would do. Every ending has a voice, and so do the costs: Maud on who gets heard on a green,
//     Merrin on the Well-Cities, Morvane, who is sincere and lives to hear it. Rook speaks for the forty-seventh village,
//     which was inside the line all along (the Hollow Folk bear on the choice). Wren chooses at the well-head
//   - the five endings (ENDINGS): each has real attractions and a real cost, and none is the good one
//       The Asked Queen: Wren sits and answers "I am." A lifetime of being the one it asks through
//       The Unasked Realm: break the regalia. Nothing can be asked through again; years without a king
//       The Sister's Answer: Seraphine sits and answers "No one." A peace; the sisters parted for good (needs Seraphine)
//       The Buried Question: the College seals the shaft. The problem left to the next Star (needs Tamsin or Merrin)
//       The Realm Answers: ask everyone first, out loud. The answer isn't Wren's, and not everyone asked was free (needs
//       the evidence that the ring asked out loud: the benches, the rim, or the letter)
//   - the epilogue (SPRING, room `spring`): Hollowmarch the next spring, as each ending left it. Whatever the ending,
//     Wren calls Garran father (DIRECTION.md, "Protect"). Then the end card (EndCard)
// The Throne is never voiced and never named as a mind: the question goes out through whoever sits, in the rite's words.
import { lost } from './classic.js';
import { ROOMS } from './rooms.js';
import { HUB_ROWS, HUB, hubPicture } from './throne.js';
const HM = window.HM;

const SERA = 'Princess Seraphine', MERRIN = 'Master Merrin Lisle', GARRAN = 'Sir Garran Vale';
const FOUNDERS = { garran: GARRAN, maud: 'Maud Fenner', ansel: 'Brother Ansel', tamsin: 'Tamsin Hale', corlis: 'Corlis' };
/** who is here to speak: the founders unless lost, the joined unless lost, Seraphine unless lost */
const here = (save, key) => {
  if (FOUNDERS[key]) return !lost(save, FOUNDERS[key]);
  if (key === 'seraphine') return !!(save.flags || {}).square && !lost(save, SERA);
  if (key === 'rook') return !!(save.joined || {}).Rook && !lost(save, 'Rook');
  if (key === 'merrin') return !!(save.joined || {})[MERRIN] && !lost(save, MERRIN);
  if (key === 'oswin') return !!(save.flags || {}).exile;
  return true; // Wren, Morvane, the narrator
};
/** drop the lines of anyone who isn't here */
const said = (save, lines) => lines.filter((l) => l && here(save, l[0]));
const rec = (save) => save.record || {};
/** the regalia the company carried down, in the order they are named */
export const regalia = (save) => ['crown', 'sceptre', 'ring'].filter((id) => (save.packs || []).some((i) => i.id === id) || Object.values(save.roster || {}).some((r) => (r.items || []).some((i) => i.id === id)));
const NAME = { crown: 'the crown', sceptre: 'the sceptre', ring: 'the ring' };
const list = (ids) => { const n = ids.map((id) => NAME[id]); return n.length > 1 ? `${n.slice(0, -1).join(', ')} and ${n[n.length - 1]}` : n[0] || ''; };
/** whatever the company didn't bring down, Morvane had already set on the seat: there are always all three at the end */
const named = () => list(['crown', 'sceptre', 'ring']);
const missing = (save) => ['crown', 'sceptre', 'ring'].filter((id) => !regalia(save).includes(id));

// ---------------------------------------------------------------- the five endings
export const ENDINGS = [
  { key: 'queen', title: 'The Asked Queen', label: 'sit, and answer "I am"', open: () => true,
    lines: (save) => said(save, [
      [null, `They go down. Wren sits in Morvane's seat with ${named(save)}. The Star's light lies on her.`],
      [null, 'The rite\'s old question goes out through her, to everyone inside the old line at once: "Who answers for us?"'],
      ['wren', 'I am.'],
      [null, 'In fields and ferry-houses, people hear a young woman\'s voice and know it for the answer. Most of them say yes.'],
      [null, 'Most is enough. The seat goes still.'],
      [null, 'Queen Wren comes back up the stair nine days later. That summer, no lord crosses the border. The roads are kept.'],
      [null, 'Nobody burns at the fords that year, or the next. Children are born in the march who will never see a fire.'],
      ['seraphine', 'Thirty-three crossings, and none since. I hope it\'s worth what it costs you, sister.'],
      ['chancellor', 'You did what I would have done, Highness. You asked who, not whether. ...It is better than I hoped.'],
      [null, 'Whoever sits is asked through for life. Once a year she goes down alone, and never says what she hears.'],
      [null, 'Whether the realm\'s yes was free, or only frightened, is a question for the next Star.'],
    ]) },
  { key: 'unasked', title: 'The Unasked Realm', label: 'break the regalia', open: () => true,
    lines: (save) => { const by = here(save, 'corlis') ? 'Corlis' : here(save, 'garran') ? 'Garran' : 'Wren';
      return said(save, [
        ['corlis', 'Hand me the hammer. Twelve years I\'ve wanted to hit something that deserved it.'],
        [null, `They go down. In the Star's light, ${by} brings a hammer down on ${named(save)}.`],
        [null, 'They don\'t break so much as stop. The light lies on an empty seat, and nothing goes out through it.'],
        [null, 'Avarre has no king that year, or the next. Three lords forge crowns. None can be asked, so none of them is real.'],
        [null, 'Some villages burn. Then the march sends somebody to a council in the capital. So does Greywater. Slowly, everyone.'],
      [null, 'In the third year the council forbids crossings. The lords obey it, grumbling. None of them can be made king.'],
        ['seraphine', 'You\'ve left them nothing to stop the burning but each other.'],
        ['wren', 'They had each other at the fords.'],
        ['chancellor', 'And the next time a war comes up the road, who will they ask?'],
      ]); } },
  { key: 'sister', title: 'The Sister\'s Answer', label: 'give the regalia to Seraphine', open: (save) => here(save, 'seraphine'),
    lines: (save) => said(save, [
      ['seraphine', 'Give them to me, sister. Veyr raised me for that seat. Let me use it once, for something nobody wanted.'],
      [null, 'Wren holds them out. Seraphine takes them, gently, and goes down. Wren goes with her as far as the light.'],
      // the snare-wire from the morning (company.js `morning`), if they had one
      (save.talks || {}).morning ? [null, 'At the edge of the light Seraphine takes a coil of wire from her left cuff, looks at it, and puts it back.'] : null,
      [null, 'Seraphine sits. The rite\'s old question goes out through her, to everyone inside the line: "Who answers for us?"'],
      ['seraphine', 'No one.'],
      [null, 'Across Avarre, everyone hears it, and finds they agree. Afterwards, some of them wonder whose agreeing it was.'],
      [null, 'Veyr\'s princess is under Avarre, holding its regalia. Neither kingdom has anything left to cross the border for.'],
      [null, 'The fords are quiet that summer. Nobody is asked anything again. Nobody is quite sure they said no.'],
      ['seraphine', 'Go home, sister. Go up and live in the daylight. Don\'t come down here for me.'],
      ['chancellor', 'I raised her for that seat. ...I never once thought she would choose it.'],
      [null, 'Seraphine does not come back up. Once a year Wren goes down with a lamp and talks to her. Sometimes she answers.'],
      (save.talks || {}).morning ? [null, 'There is a snare set at the foot of the stair. The loop is the right size. Nothing has ever been in it.'] : null,
    ]) },
  { key: 'buried', title: 'The Buried Question', label: 'let the College seal the shaft', open: (save) => here(save, 'tamsin') || here(save, 'merrin'),
    lines: (save) => { const lamp = here(save, 'tamsin') ? 'tamsin' : 'merrin';
      return said(save, [
        [lamp, 'The College has buried worse. We write all of it down, in every tongue, and bury the writing somewhere else.'],
        [null, 'They leave the regalia on the seat and climb. Behind them, the College brings the stair down, stratum by stratum.'],
        // docs/screenplay, Act III scene 8: the gate Hessa Mott left on the latch (rooms.js FAREWELL)
        [null, 'At the top there is a door, older than the palace, with a good latch. The masons are waiting with the mortar.'],
        ['wren', 'Leave it on the latch.'],
        [lamp, 'Wren. It will have forty feet of rubble behind it.'],
        ['wren', 'I know.'],
        [null, 'The masons mortar round the latch, and leave it.'],
        [null, 'The Star stands over a sealed well all its season, and goes. Avarre goes on as it was: lords, crossings, fires.'],
      [null, 'And nobody is asked through. In the march people plant, marry, and quarrel over fences, and never hear the Star.'],
        ['chancellor', 'You have left them burning so that nobody need answer. That is an answer too.'],
        [null, 'In the College a page waits for the next Star. It begins: "We were asked, and did not answer."'],
      ]); } },
  { key: 'realm', title: 'The Realm Answers', label: 'ask everyone first, out loud', open: (save) => { const r = rec(save); return !!(r.copyistletter || r.weanswer || r.benchesin); },
    lines: (save) => said(save, [
      ['wren', 'It hears whoever is inside the line. So we ask them first. All of them, out loud, before anyone sits.'],
      [null, 'The Star stands all its season. The company climbs, and goes out: to squares, hall steps, ferry-houses, greens.'],
      [null, (save.flags || {}).hollowwood ? 'Hollowmarch holds a hearing. Greywater holds one, badly. The counters hold one under their oak.'
        : 'Hollowmarch holds a hearing. Greywater holds one, badly. So does a forest village no census counts.'],
      [null, 'Some answer with their lord standing behind them. Some answer hungry. Avel answers afraid.'],
      [null, 'On the season\'s last night the regalia lie on the empty seat. The question goes out to a realm that has spoken.'],
      [null, 'The answer is not a name. It is a council, by a margin nobody likes. It is not what Wren would have chosen.'],
      ['maud', 'I counted who wasn\'t free to say no. In the march alone, eleven. I wrote their names down.'],
      ['merrin', 'The Well-Cities asked out loud too, once. Then they stopped bothering. Don\'t stop.'],
      ['chancellor', 'They answered frightened, and you let them. ...I hope you were right. I was not wrong.'],
    ]) },
];
export const endingOf = (key) => ENDINGS.find((e) => e.key === key);
/** what Wren can choose, given who is with her and what she has seen */
export const choices = (save) => ENDINGS.filter((e) => e.open(save));

// ---------------------------------------------------------------- the council: the square under the Star
const GRID = HUB_ROWS.map((r, y) => [...r].map((c, x) => (x === HUB.exit[0] && y === HUB.exit[1] ? 'g' : c)).join(''));
const figure = (key) => (c, X, Y, now, n) => { const u = HM.units || {}, fr = u[key + '+'] || u[key] || (HM.looks || {})[key]; if (!fr) return;
  c.fillStyle = 'rgba(31,28,42,0.4)'; c.fillRect(X + 2, Y + 13, 12, 2); const g = fr[Math.floor(now / 560 + n.x) % fr.length]; HM.blit(c, g, X + 8 - g[0].length / 2, Y + 16 - g.length, { flip: n.flip }); }; // centred by size, feet on the tile (24x24: X - 4, Y - 8)
const voice = (id, key, at, lines, o = {}) => ({ id, name: o.name, npc: true, at, flip: !!o.flip, draw: figure(o.look || key), when: (c) => here(c.save, key), lines });

export const COUNCIL = {
  id: 'starnight', name: 'the square, under the Star', grid: GRID, start: [HUB.exit[0], HUB.exit[1] - 1], leave: 'go back out by the King\'s Road',
  solid: '#C', exits: 'g',
  paint: (p) => { const src = hubPicture(); for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) p.set(x, y, src.get(x, y)); },
  anim: (q, now, cx, cy) => { if (((now / 500) | 0) % 3) q.set(160 - cx, 104 - cy, 'W'); }, // the Star's light, straight down the well
  onEnter: (c) => { c.found.councilIn = (c.found.councilIn || 0) + 1; },
  intro: (c) => [...(c.before || []), ...(c.found.councilIn > 1 ? [[null, 'The Star is still over the square. The company is still round the well-head.']] : [
    [null, 'The square, the same night. The Star stands over it, small and white, and its light goes straight down the well.'],
    // the fifth pass: no round of advisers. By now the player knows what each of them fears and wants; the director's
    // gathering instead (DIRECTION.md, "The fifth pass: shared life"). One line each if Wren walks over, none of them a thesis
    // the company, together: the long climb out (fifth pass)
    ...(here(c.save, 'garran') ? [
      [null, 'All the way up the stair from the cellars, the company argued about whether Garran snores. He said he did not.'],
      [null, 'On the last landing he sat down for a moment, and settled it.'],
      ...(here(c.save, 'maud') ? [['maud', 'Leave him five minutes. He\'s earned it.']] : []),
    ] : []),
    [null, 'Somebody has brought bread up from the cellars. Nobody has touched it.'],
    ...(here(c.save, 'garran') ? [[null, 'Garran stands by the well-head with his back to it, the way the Guard stood.']] : []),
    ...(((c.save.joined || {})['Kit Sallow'] && !lost(c.save, 'Kit Sallow')) ? [[null, 'Kit has been turning the same coin over for an hour.']] : []),
    ...(here(c.save, 'seraphine') ? [[null, 'Seraphine sits on the palace steps with her boots up on the step above.']] : []),
    [null, 'Morvane sits further along the steps. Nobody guards him.'],
    ...(missing(c.save).length ? [['chancellor', `${list(missing(c.save)).replace(/^t/, 'T')} I found myself. ${missing(c.save).length > 1 ? 'They are' : 'It is'} on the seat. The rest I needed you for.`]] : []),
    ['wren', 'Does nobody have anything to say?'],
    ...(here(c.save, 'maud') ? [['maud', "We've been saying it for months."], ['maud', "Whatever you do, Wren, count who isn't free to say no."]]
      : [[null, 'Nobody does. They have been saying it for months.']]),
  ])],
  npcs: [
    voice('garran', 'garran', [8, 7], () => [['garran', 'Go on. I\'m here.']], { name: 'Garran' }),
    voice('corlis', 'corlis', [12, 7], () => [['corlis', 'Whatever you do, do it before the bread goes hard.']], { name: 'Corlis', flip: true }),
    voice('seraphine', 'seraphine', [11, 5], (c) => [
      ['seraphine', 'I\'d sit, if you asked. When it asks who answers for us, I\'d say "No one", and mean it.'],
      ['seraphine', 'I wouldn\'t come back up. Don\'t pretend that isn\'t the price.'],
      ...((c.found || {}).askmeatbottom ? [['seraphine', 'You asked me which I\'d have been, at the quay. The ones in stone. The ones who stayed.']] : []),
    ], { name: 'Seraphine', flip: true }),
    voice('tamsin', 'tamsin', [7, 5], () => [['tamsin', 'I\'m writing all of it down. I\'ve run out of paper twice.']], { name: 'Tamsin' }),
    voice('ansel', 'ansel', [9, 8], () => [['ansel', 'I\'ve prayed. It wasn\'t much use. I feel better.']], { name: 'Ansel' }),
    voice('maud', 'maud', [10, 8], () => [['maud', 'Go on. We\'ll be here after, whichever it is.']], { name: 'Maud', flip: true }),
    voice('rook', 'rook', [6, 7], () => [['rook', 'Say your name before you cross it. That\'s all I ask.']], { name: 'Rook' }),
    voice('merrin', 'merrin', [13, 5], () => [[null, 'Merrin is trimming a lamp nobody needs.'], ['merrin', 'It smokes if you don\'t.']], { name: 'Merrin', flip: true }),
    voice('thale', 'oswin', [11, 6], () => [['oswin', 'I watched it answer through Aldren. Don\'t do it too soon, and don\'t do it alone.']], { name: 'Thale', look: 'thale' }),
    voice('morvane', 'chancellor', [9, 3], () => [['chancellor', 'Ask them frightened and they will answer frightened. I won\'t stop you now.']], { name: 'Morvane' }),
  ],
  things: [
    { id: 'well', name: 'the well-head', at: [[9, 6], [10, 6]], lines: (c) => [
      [null, 'The grille is open. The Star\'s light goes straight down, past every stratum, to the seat.'],
    ], after: (c) => { if (c.choose) c.choose([[null, 'What does Wren do with the regalia?']], [...choices(c.save).map((e) => [e.label, () => c.ending(e.key)]), ['not yet', () => {}]]); } },
  ],
};

// ---------------------------------------------------------------- the epilogue: Hollowmarch, the next spring
const SPRING_LINE = {
  queen: 'The Queen of Avarre has come home for the hearing. She stands at the back. Nobody asks her to speak.',
  unasked: 'The march sent Hessa Mott to the council in the capital. Nobody else wanted to go. She has opinions.',
  sister: 'Wren keeps a lamp lit in her window. Nobody asks her why.',
  buried: 'A toll-man in a new lord\'s colours came up the road last week. The march held a hearing about him.',
  realm: 'The march sent Hessa Mott to the council. The Coles answered against her, and haven\'t spoken to the Motts since.',
};
/** a line each for the two who aren't in Hollowmarch, as the ending left them */
const SERA_SPRING = {
  queen: 'A letter from Veyr every month, in Seraphine\'s hand. Every one of them argues.',
  unasked: 'Seraphine went home to Veyr, to a king nobody can ask anything either. She writes that he hates it.',
  buried: 'Seraphine is at the College, learning to read the pages they buried. She says she\'ll be ready by the next Star.',
  realm: 'Seraphine went home to ask Veyr out loud too. Her letters say it is going badly, and she isn\'t stopping.',
};
const MORVANE_SPRING = {
  queen: 'Morvane keeps a room over a bakery in the capital. Once a month the Queen asks his advice. He gives it.',
  unasked: 'Morvane keeps a room over a bakery in the capital. He writes to the council every week. It doesn\'t answer.',
  sister: 'Morvane goes down to the seat once a year as well. Not on the same day as Wren.',
  buried: 'Morvane is in the College too, under guard, writing it all down. He writes faster than anyone.',
  realm: 'Morvane keeps a room over a bakery in the capital. The council reads his letters. Some of them, it follows.',
};
export function springIntro(save) {
  const k = (save.flags || {}).ending;
  return [
    [null, 'Hollowmarch, the next spring. The wisteria is out.'],
    [null, SPRING_LINE[k] || ''],
    ...(k === 'realm' ? [[null, 'Old Abner Rusk says the steward told him how to answer. He says it to anyone who\'ll listen.']] : []),
    ...(k === 'queen' && (save.found || {}).thursdays ? [[null, 'A letter from Wennick, in very large letters, about the outstanding matter of Thursdays.']] : []),
    [null, here(save, 'seraphine') ? SERA_SPRING[k] || '' : ''],
    [null, MORVANE_SPRING[k] || ''],
    [null, (save.flags || {}).hollowwood ? 'The mill is rebuilt. The forty-seventh village has been added to the census, at its own request.' : 'The mill is rebuilt.'],
  ].filter((l) => l[1]);
}
/** one line for Garran, from what this campaign was: the ending first, then the Guard's first oath */
const GARRAN_SPRING = {
  queen: 'He goes up to the capital whenever the Queen may have visitors. This spring she came to him.',
  unasked: 'For the first time in his life, there is no king anywhere who can call him away.',
  sister: 'He went down with Wren once, as far as the light. He came back up and has not said a word about it.',
  buried: 'The College asked him to keep the last watch on the sealed stair. He said no. He has a step.',
};
const garranLine = (save) => GARRAN_SPRING[(save.flags || {}).ending] || (rec(save).firstoath ? 'He kept the Guard\'s first oath, the one that was never to a king. He never taught the new one.' : '');
const father = (save) => [
  [null, 'Garran is on his step, facing the road. There is nothing on the road.'],
  ...(garranLine(save) ? [[null, garranLine(save)]] : []),
  ['garran', 'Wren. When you were small you wanted to call me something, and I never let you.'],
  ['wren', 'I know.'],
  ['garran', 'I was afraid it would put a crown on you. The wrong one. It\'s too late for that now, one way or another.'],
  ['wren', 'Father, then. Pass the bread.'],
  [null, 'He passes the bread.'],
];
export const FATHER = father({});
const GRAVE = [ // Garran fell on the road (classic): the step is empty, and she says it anyway
  [null, 'Garran\'s step was mended this spring. Nobody sits on it. His whetstone is still there, and a sprig of wisteria.'],
  ['wren', '...Father. I should have said it on the road.'],
];
const home = (key, at, lines, o = {}) => ({ id: `${key}-spring`, name: o.name, npc: true, at, flip: !!o.flip, draw: figure(key), when: (c) => here(c.save, key), lines });
const HOLLOW = ROOMS.hollowmarch;
export const SPRING = {
  ...HOLLOW, id: 'spring', name: 'Hollowmarch, in spring', leave: 'take the road',
  intro: (c) => (c.found.springIn > 1 ? [] : [...(c.before || []), ...springIntro(c.save)]),
  onEnter: (c) => { c.found.springIn = (c.found.springIn || 0) + 1; },
  stay: (c) => (c.found.father ? null : [[null, 'Not yet. Garran is on his step.']]),
  farewell: null,
  npcs: [
    home('garran', [4, 12], (c) => father(c.save), { name: 'Garran' }),
    home('maud', [19, 7], (c) => [['maud', c.flags.ending === 'queen' ? 'I still count the spoons. Even the Queen\'s.'
      : c.flags.ending === 'realm' ? 'I still have the eleven names. I go and see one of them every week. Somebody has to.' : 'I still count the spoons. Somebody has to.']], { name: 'Maud', flip: true }),
    home('ansel', [11, 5], (c) => [['ansel', rec(c.save).copyistletter ? 'I pinned the Avel letter up in the hall. "Out loud." The children read it to each other.'
      : 'Peas again. The seal on the hall door has fallen off. Nobody has put it back.']], { name: 'Ansel' }),
    home('tamsin', [7, 6], (c) => [['tamsin', c.flags.ending === 'buried' ? 'I wrote the page the College buried. It begins with your name. Don\'t ask what it says after.'
      : 'I\'m writing it all down. Everything. Nobody is tearing these pages out.']], { name: 'Tamsin' }),
    home('corlis', [10, 15], (c) => [['corlis', c.flags.ending === 'unasked' ? 'I swung that hammer. I sleep fine. Fence is mended, and it leans.'
      : 'Fence is mended. Old Nan would have said it leans. It leans.']], { name: 'Corlis' }),
    home('rook', [14, 9], (c) => [['rook', c.flags.ending === 'buried' ? 'The counters know where it\'s buried. When the next Star comes, we\'ll say so. Out loud.'
      : 'The counters sent me to watch how you do a hearing. You do it loud.']], { name: 'Rook', flip: true }),
  ].map((n) => (n.id === 'garran-spring' ? { ...n, after: (c, I) => { c.found.father = 1; if (I) I.leave(); } } : n)),
  things: [
    { id: 'step', name: 'Garran\'s step', at: [[4, 12]], when: (c) => !here(c.save, 'garran'), lines: () => GRAVE, after: (c, I) => { c.found.father = 1; if (I) I.leave(); } },
  ],
};

// ---------------------------------------------------------------- the end card
export class EndCard {
  constructor({ ending, done }) { this.ending = ending; this.done = done; this.t = 0; }
  update(dt) { this.t += dt; }
  move() {}
  point() {}
  click() { this.confirm(); return true; }
  cancel() {}
  confirm() { if (this.t > 1.2) this.done(); }
  draw(c) {
    const p = new HM.Pix(320, 180); p.rect(0, 0, 320, 180, 'K');
    const mid = (s, y, col) => HM.text(p, s, Math.round(160 - HM.textWidth(s) / 2), y, col);
    mid('Hollowmarch', 54, 'V');
    mid(this.ending ? this.ending.title : '', 76, 'Y');
    mid('The End', 100, 'v');
    if (this.t > 1.2) mid('press to return to the title', 150, 'i');
    p.draw(c, 0, 0);
  }
}
