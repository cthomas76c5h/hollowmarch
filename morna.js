// Cassiel: Act II's second region, built to the Hollowwood's template (docs/DIRECTION.md, "The region template").
// Morna's great port, at night. The sceptre is in Magister Bain's vault on the hill; Dame Ysolde, who held the street
// behind Garran at Saltmere, stands on its gate in Morna's colours.
//   - the hub (ROOM): the moneychangers' quarter, walked the evening before; three of its people change the battle.
//     Two of them cost coin: here the company's own purse is the thing it decides with.
//   - the optional encounter (SELLSWORDS, bands.js b9): Corlis's old Pennant company, on the strand road, signing on
//     with Bain by the day. Pay them, talk them out of it, or beat them: any way, they aren't on Bain's quay.
//   - the battle (rules/campaign.js cassiel; dress() adds what was found and what the Hollowwood gave): a battle of money
//   - after (afterLines()): the strongroom (ledgers or hoard), Ysolde, what's left in the purse
//   - Ysolde's battle (rules/campaign.js harbour; chainDress() starts it from the first): Veyr's marines come by boat for
//     the sceptre; whoever holds the chain-house winch three turns raises the harbour chain. Then a letter home.
// The region's belief to test: that wealth and blood establish legitimacy. Its Answerer strand (evidence only): Bain's
// oldest ledger, a century of Morna's accounts with no war in it.
import { ROWS, HARBOUR_POST, FOREST_WAY } from './rules/csmap.js';
import { picture } from './cassiel.js';
import { note } from './progress.js';
/** a line for the company's record, once (docs/HISTORY.md: the fragments) */
const rec = (c, id) => [note(c.save, id)].filter(Boolean);
const withMerrin = (save) => !!(save.joined || {})['Master Merrin Lisle'] && !((save.roster || {})['Master Merrin Lisle'] || {}).fallen;

const HM = window.HM;
const T = 16;
export const YSOLDE = 'Dame Ysolde Marr';

// ---------------------------------------------------------------- the hub: the quarter the evening before
// the field's own ground, walked: roofs, the wood and the water are walls; the vault gate is shut; the packet's pier is the way out
const GRID = ROWS.map((r, y) => [...r].map((c, x) => (x === 3 && y === 9 ? 'g' : x === 15 && y === 3 ? '#' : c === 'f' ? '#' : c === 'v' ? 'C' : c === 'T' ? 'P' : c === 'F' ? 'L' : c === '=' ? '.' : c)).join(''));

/** a person of Cassiel (the militia's cut, recoloured) */
function person(cls, map) {
  return (c, X, Y, now, n) => {
    const t = (HM.troops && HM.troops.militia && HM.troops.militia[cls]) || null; if (!t) return;
    const f = Math.floor(now / 520 + (n.x % 2)) % t.length;
    c.fillStyle = 'rgba(31,28,42,0.4)'; c.fillRect(X + 2, Y + 13, 12, 2);
    HM.blit(c, t[f], X - 4, Y - 8, { flip: n.flip, map });
  };
}
const SILK = { r: 'A', R: 'a', s: 'Z' }, WATCH = { r: 'u', R: 't', s: 'k' }, TAR = { r: 'k', R: 'I', s: 's' }, GREY = { r: 'L', R: 'l', s: 'k' };

const done = (c) => !!c.flags.cassiel;
const coin = (c) => c.save.coin || 0;
/** what the moneychanger will change, at most: enough to buy one sellsword and a half */
export const CHANGE_MAX = 500;
/** what Bain owes the harbour watch, which the company can pay instead */
export const WATCH_WAGES = 150;

/** after the vault, Amaury Wint weighs the company's odd coin (the director, 2026-12-10: a reason to come back).
 *  Each face is a find from somewhere the company chose to go; four or more, and she buys the set's oldest. */
export const FACES = [
  { id: 'hob', has: () => true, line: 'Hob\'s penny. "Avarran, light by a twelfth, like every Avarran coin since the fire. Someone is keeping the twelfth."' },
  { id: 'hand', has: (c) => !!c.flags.hollowwood, line: 'From the torch-captain\'s purse: old coins with the faces hammered flat. "The Ashen Hand won\'t carry a king. It strikes him out first."' },
  { id: 'toll', has: (c) => !!c.found.tidekey, line: 'A copper token from the lock-house, a wave struck on it. "Toll for the water-road. Paid before there were kings to pay it to."' },
  { id: 'sun', has: (c) => !!c.found.deep, line: 'A sun-disc from the well-foot, blank on the back. She weighs it three times. "Heavier than gold. Nobody alive strikes this."' },
  { id: 'veyr', has: (c) => ['hired', 'fed', 'beaten'].includes(c.fate('b7')), line: 'Petra Voss\'s silver: the princess, and on the back HEIR OF THE STAR. "Veyr pays its soldiers in its future."' },
  { id: 'hoard', has: (c) => (c.found.cs || {}).took === 'hoard', line: 'An Uncrowned Sovereign. She doesn\'t weigh it. "I know what those weigh. That\'s why Bain kept buying them."' },
];
export const WEIGH_SET = 4, WEIGH_PAY = 300;
const weighed = (c) => FACES.filter((f) => f.has(c));

export const ROOM = {
  id: 'cassiel', name: 'Cassiel, the moneychangers\' quarter', grid: GRID, start: [3, 8], leave: 'go back to the packet',
  solid: '#~CPL', exits: 'g',
  paint: (p, I) => {
    const src = picture(); for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) p.set(x, y, src.get(x, y + 2));
    if (I && done(I.ctx)) aftermath(p, I.ctx);
  },
  anim: (q, now, cx, cy) => { // the moon's road on the harbour, trembling
    for (let k = 0; k < 6; k++) { const x = 12 * T + 8 + Math.round(Math.sin(now / 700 + k) * 2) - cx, y = 9 * T + 2 + k * 3 - cy; if (((now / 400 + k) | 0) % 3) q.set(x, y, 'm'); }
  },
  onEnter: (c) => { c.found.csIn = (c.found.csIn || 0) + 1; },
  intro: (c) => {
    if (done(c)) return c.found.csBack ? [] : (c.found.csBack = 1, [[null, 'The quarter is counting what the night cost it. Every counting house has its shutters open and a clerk at a table in the street.']]);
    if (c.found.csIn > 1) return [];
    return [
      [null, 'The Morna packet ties up at the end of a pier. Cassiel at dusk: clay roofs in rows down to the water, a lantern on every counting house, and on the hill a green-copper dome behind a pale wall, with wisteria over it.'],
      ['corlis', 'Bain\'s vault. Everything in this town that isn\'t nailed down is in there, and some of what was.'],
      ['garran', 'And the sceptre.'],
      ['wren', 'We go in tomorrow night. Tonight, we find out what this town will sell us.'],
    ];
  },
  farewell: (c) => (done(c) ? null : {
    yes: 'go up to the vault tonight', no: 'go back out on the strand road first', away: true,
    lines: [[null, 'The company waits on the quay until the clocks of Cassiel strike the hour together, and the counting houses light their lamps.']],
  }),
  npcs: [
    // the armourer (shop.js ARMOURY): the merchant city sells what the middle of the war is fought with
    { id: 'armourer', name: 'Teodor Vass, armourer', npc: true, at: [2, 4], draw: person('reaver', TAR), lines: () => [
      [null, 'Under an awning hung with blades, a broad man sits weighing arrowheads on a moneychanger\'s scale.'],
    ], after: (c) => c.shop && c.shop('cassiel') },
    { id: 'weigher', name: 'Amaury Wint', npc: true, at: [7, 1], draw: person('arcanist', SILK), when: done, lines: (c) => (c.found.csWeighed ? [
      [null, '"Bring me a face I haven\'t seen," says Amaury Wint. "Anything. I\'ll tell you who it was."'],
    ] : [
      [null, '"The sceptre-thieves. Empty your purses on my table. Not the Morna weight: the odd ones."'],
      ...weighed(c).map((f) => [null, f.line]),
      weighed(c).length >= WEIGH_SET ? [null, `"Now that is a purse that has been places." She buys the oldest, and pays honest weight. (+${WEIGH_PAY} coin, and the company's record.)`]
        : [null, `"${weighed(c).length} faces. The road has more. Come back when you've been somewhere nobody sends you."`],
    ]), after: (c) => {
      if (c.found.csWeighed || weighed(c).length < WEIGH_SET) return;
      c.found.csWeighed = 1; c.save.coin = coin(c) + WEIGH_PAY; note(c.save, 'coins');
    } },
    { id: 'changer', name: 'the moneychanger', npc: true, at: [7, 1], draw: person('arcanist', SILK), when: (c) => !done(c), lines: (c) => (c.found.csChanged != null ? [
      [null, `"${c.found.csChanged} of yours, changed into Morna weight. Spend it where it matters," says Amaury Wint, and goes back to her scales.`],
    ] : [
      [null, 'A woman at a table under her own lantern, with a set of scales and a jeweller\'s glass. Her sign is a coin with no face on it.'],
      [null, '"Amaury Wint. Avarran coin? I\'ll weigh it." She bites one of Hob\'s pieces. "Honest. Light. Bring me your odd ones, after: I collect faces."'],
      [null, '"In Cassiel nobody fights for a cause. They fight for whoever is standing nearest with the price. Bain has the vault. You will need Morna weight in your hand when you go up the hill, or you will be the only people on it who aren\'t paid."'],
      coin(c) ? [null, `(She will change up to ${Math.min(CHANGE_MAX, coin(c) - (coin(c) % 50))} of the company's ${coin(c)} coin into gold for the battle: to buy over Bain's sellswords, or hire at the posts. Coin changed is spent.)`]
        : [null, '"Come back with something in your purse," she says. "I don\'t change air."'],
    ]), after: (c, I) => {
      const most = Math.min(CHANGE_MAX, coin(c) - (coin(c) % 50)); if (c.found.csChanged != null || most < 50 || !I) return;
      const change = (n) => () => { c.save.coin = coin(c) - n; c.found.csChanged = n; I.say([[null, `(${n} coin into Morna weight: the company goes up the hill with ${n} more gold.)`]]); };
      I.menu = { i: 0, items: [...new Set([most, Math.min(most, 250)])].map((n) => [`change ${n} coin`, change(n)]).concat([['not now', () => {}]]) };
    } },
    { id: 'watch', name: 'the watch-captain', npc: true, at: [12, 7], flip: true, draw: person('warden', WATCH), when: (c) => !done(c), lines: (c) => (c.found.csWatch ? [
      [null, '"The post\'s yours when the clocks strike," says Captain Orrin. "Light the brazier on it and my lads will come out for whoever is standing there."'],
    ] : [
      [null, 'A big man in a sea-green coat on the step of the harbour watch-post, eating an orange, peel and all.'],
      [null, '"Dace Orrin, the harbour watch. Bain pays the watch. Bain has not paid the watch since the spring, because he knows we have nowhere else to go."'],
      ['corlis', 'Pay them once and they\'ll remember you did. I would.'],
      [null, `"Pay me what he owes, ${WATCH_WAGES} in honest coin, and when it starts, the harbour post is yours: its brazier, and anyone you hire there."`],
      coin(c) >= WATCH_WAGES ? null : [null, `(The company has ${coin(c)} coin. Orrin is owed ${WATCH_WAGES}.)`],
    ]), after: (c, I) => {
      if (c.found.csWatch || coin(c) < WATCH_WAGES || !I) return;
      I.menu = { i: 0, items: [[`pay the watch ${WATCH_WAGES} coin`, () => { c.save.coin = coin(c) - WATCH_WAGES; c.found.csWatch = 1; I.say([[null, '(The harbour watch-post on the east quay will be the company\'s when the battle opens: it recruits there.)']]); }], ['not now', () => {}]] };
    } },
    { id: 'pell', name: 'a dockhand', npc: true, at: [9, 8], draw: person('reaver', TAR), when: (c) => !done(c), lines: (c) => [
      [null, 'An old dockhand coiling rope on the quay, with a burn scar up one side of his neck.'],
      ...(c.w.has('garran') ? [
        ['garran', '...Kester? Guardsman Kester. You were on the middle pier, at Saltmere.'],
        [null, '"Sir Garran. I got the last boat. They brought the wounded here, the ones the boat brought." He doesn\'t stop coiling. "The Dame too."'],
        [null, '"She came to in a Morna hospital with her sword sold to pay for it. Bain bought the debt. She\'s worked it off on his gate for twelve years. She doesn\'t talk about the fire. She asks every new man from Avarre one thing: is the child alive."'],
        ['garran', 'And what do they tell her?'],
        [null, '"That nobody knows. Go and tell her somebody does. You won\'t have to cut her down to get her to listen. Only to get past her."'],
        [null, 'Kester looks at where Garran is standing: his back to the watch-post door.'],
        [null, '"You still do that, sir. Saltmere Guard: you never face what you\'re keeping. Nobody ever told us why."'],
        ...rec(c, 'backtodoor'),
      ] : [
        [null, '"The Dame on Bain\'s gate was Avarran Guard," he says. "Find her somebody from the old days. She\'ll listen to that."'],
      ]),
    ], after: (c) => { if (c.w.has('garran')) c.found.csPell = 1; } },
    { id: 'clerk', name: 'a clerk', npc: true, at: [5, 4], draw: person('duelist', GREY), lines: (c) => (done(c) ? [
      [null, `The clerk is writing up the night's losses. "${(c.found.cs || {}).took === 'ledgers' ? 'They took the ledgers. Half the capital will sleep worse.' : (c.found.cs || {}).took === 'hoard' ? 'They took the sovereigns. Nobody will notice; nobody was ever going to spend them.' : 'They took nothing but the stick.'}"`],
    ] : [
      [null, 'A young clerk with ink on his cuffs, eating his supper standing up. "Bain\'s men? Day-hire, mostly. A man stands next to one with a fatter purse, and the man changes his coat. They all do it here."'],
    ]) },
  ],
  things: [
    { id: 'vault', name: 'the vault gate', at: [[15, 3]], lines: (c) => [[null, 'The vault gate, shut. A sun-disc is carved in the old stone over it.'], ...(done(c) ? [] : [[null, 'A tall woman in Morna\'s sea-green stands in front of it with a lance, as still as the stone. Garran stops walking.']])] },
    { id: 'chapel', name: 'the sailors\' chapel', at: [[7, 7]], lines: () => [[null, 'A star over the door, and candles for the drowned. A model ship hangs from the roof-beam, turning slowly in the heat of the candles.']] },
    { id: 'counting', name: 'a counting house', at: [[3, 7]], lines: (c) => [
      [null, 'A counting house, its door open late. A clerk is stacking coin by weight, not by face: a dozen kings\' heads.'],
      [null, 'At the top of every page of his book, carried forward, one old line: "the eastern pay". Bread, carts, wages.'],
      [null, '"Older than Morna\'s kings," says the clerk. "Nobody ever paid it. Nobody ever wrote it off. So I copy it."'],
      ...rec(c, 'easternpay'),
      ...(withMerrin(c.save) ? [
        ['merrin', 'The date is in the old reckoning. Four months before the Rebellion of the East.'],
        ['merrin', 'You don\'t buy carts for a rebellion. You buy them for a move.'],
        ...rec(c, 'easterndate'),
      ] : []),
    ] },
    { id: 'post', name: 'the hill watch-post', at: [[2, 1]], lines: () => [[null, 'A round stone watch-post with a brazier on top. Bain\'s men are on it.']] },
  ],
};

/** the same quarter, after (art that serves the story: the place remembers the night). The vault gate stands open on a
 *  dark strongroom; the counting house the company bought its way past has its shutters up; the chain, if it was raised,
 *  still lies across the harbour mouth at dawn. */
function aftermath(p, c) {
  const X = 15 * T + 8, Y = 3 * T - 2;
  p.rect(X - 4, Y + 2, 8, 12, 'K'); p.rect(X - 3, Y + 3, 6, 11, 'k'); p.vline(X - 5, Y + 2, Y + 13, 'l'); p.vline(X + 4, Y + 2, Y + 13, 'l'); // the gate, open
  p.rect(X + 5, Y + 6, 2, 8, 'I'); // one leaf of it, swung back
  if (c.flags.harbour) for (let x = 0; x < 20 * T; x += 4) if (ROWS[9][(x / T) | 0] === '~') { const y = 9 * T + 8 + Math.round(Math.sin(x / 40) * 2); p.set(x, y, 'L'); p.set(x + 1, y, 'l'); p.set(x + 2, y + 1, 'k'); p.set(x + 1, y + 1, 'K'); } // the harbour chain, up
  const cs = c.found.cs || {};
  if (cs.took === 'hoard') { p.rect(18 * T + 4, 1 * T + 2, 8, 6, 'k'); p.hline(18 * T + 4, 18 * T + 11, 1 * T + 2, 'I'); } // the hoard's house: its lamp out, its door barred
  if (cs.took === 'ledgers') { p.rect(13 * T + 4, 1 * T + 2, 8, 6, 'k'); p.hline(13 * T + 4, 13 * T + 11, 1 * T + 2, 'I'); }
}

// ---------------------------------------------------------------- the optional encounter: the sellswords (bands.js b9)
export const SELLSWORDS = {
  kind: 'sellswords', title: 'Free Company of the Grey Pennant', size: 4, level: 3,
  leader: { name: 'Ulla Hask', cls: 'reaver', items: ['axe', 'vulnerary'], boost: { hp: 2, str: 1 } }, troops: ['duelist', 'archer', 'warden'],
  meet: (c) => [
    [null, 'On the strand road above Cassiel: four soldiers round a fire of driftwood, with grey rags tied on their sleeves and a Morna hiring-chit pinned to every hat.'],
    ...(c.w.has('corlis') ? [
      ['Ulla Hask', '...Corlis. They said you ran north and got religion.'],
      ['corlis', 'I ran north and got a village. Ulla, those chits are Bain\'s.'],
      ['Ulla Hask', 'Bain pays by the day and doesn\'t ask what we did in the march. Tomorrow we stand on his east quay. Unless somebody pays better.'],
      ['Ulla Hask', 'Fourteen of mine, Corlis, and nobody\'s paid them since the spring. They eat what I find.'],
    ] : [['Ulla Hask', 'Bain\'s hire, from tomorrow. Unless somebody pays better.']]),
  ],
  options: [
    { label: 'pay them to fight for the company tomorrow', coin: 300, fate: 'hired', lines: () => [
      ['Ulla Hask', 'Paid tonight. Bain can whistle for us.'],
      ] },
    { label: 'Corlis talks to them', when: (c) => c.w.has('corlis'), fate: 'turned', lines: () => [
      ['corlis', 'You know what Bain wants a hundred sellswords for, in a town with no war? He\'s holding something somebody will come for. You\'ll be the ones between it and them.'],
      ['corlis', 'Go up the coast. There are farms that need walls. Nobody will ask what you did in the march: they\'ll be glad you\'re there.'],
      ['Ulla Hask', '...You always did talk like a priest when you were frightened. All right. All right.'],
      [null, 'They tear up the chits and throw them on the fire.'],
      ] },
  ],
  talk: { by: 'Corlis', wounded: true, fate: 'turned', lines: [['corlis', 'Ulla! It\'s Bain\'s money. It isn\'t worth it.'], ['Ulla Hask', '...It never is. All right. All right.']] },
  win: 'The sellswords scatter along the strand. Bain\'s hiring-chits blow about the road.',
  coin: 200,
};
const fateOf = (save, id) => ((save.bands || {})[id] || {}).fate || null;
/** dealt with, one way or another: they aren't on Bain's quay */
export const sellswordsGone = (save) => ['hired', 'turned', 'beaten'].includes(fateOf(save, 'b9'));
const HASK = { turn: 3, side: 'blue', at: [1, 7], tag: 'hask', note: 'Ulla Hask\'s company comes up the west quay steps, on the company\'s side!', units: [
  { cls: 'reaver', name: 'Ulla Hask', look: 'militia', guest: true, level: 6, items: ['axe', 'vulnerary'], boost: { hp: 2, str: 1 } },
  { cls: 'duelist', name: 'Free Company blade', look: 'militia', guest: true, level: 5 }, { cls: 'archer', name: 'Free Company bow', look: 'militia', guest: true, level: 5 }] };
const FOREST = { turn: 2, side: 'blue', at: FOREST_WAY[0], tag: 'forestway', note: 'The Hollow Folk come out of the old wood behind the town, by a way on no map.', units: [
  { cls: 'archer', name: 'Hollow Folk archer', look: 'militia', guest: true, level: 5, items: ['bow'] }, { cls: 'archer', name: 'Hollow Folk archer', look: 'militia', guest: true, level: 5, items: ['bow'] }] };

// ---------------------------------------------------------------- the battle, with what the company found and brought
/** the chapter as written, plus the finds (coin changed, the watch paid, Kester's word), the Hollowwood's leverage
 *  (Rook's scouting, the forest way) and the sellswords dealt with */
export function dress(ch, save) {
  const f = save.found || {}, lev = save.leverage || {}, sc = ch.scenario;
  let reinforce = [...(sc.reinforce || [])], own = [...(sc.own || [])], red = ch.red, intro = [...ch.intro], goal = ch.goal;
  const gold = { ...(sc.gold || {}) };
  // Act II in any order: no Hollowwood yet, no Hollow Ring on Wren's hand for Bain to sneer at
  if (!save.flags.hollowwood) intro = intro.map(([w, t]) => [w, w === 'bain' ? t.replace(', and a forest girl wearing a ring she can\'t afford', '') : t]);
  if (f.csChanged) { gold.blue = (gold.blue || 0) + f.csChanged; intro.push(['corlis', `Amaury Wint's weight, ${f.csChanged} of it, in the purse. Spend it beside the ones who'll change their coats.`]); }
  if (f.csWatch) {
    own = own.map(([x, y, s]) => (x === HARBOUR_POST[0] && y === HARBOUR_POST[1] ? [x, y, 'blue'] : [x, y, s]));
    goal += ' Captain Orrin\'s harbour post on the east quay is the company\'s: it recruits.';
  }
  if (f.csPell) {
    red = red.map((u) => (u.name === YSOLDE && u.talk ? { ...u, talk: { ...u.talk, wounded: false } } : u));
    goal = goal.replace('Garran can talk to her once she\'s wounded.', 'Garran can talk to her: Kester said she would listen.');
    // Garran already knows she's alive: no surprise at the gate, just the answer he's bringing her
    intro = intro.filter(([who, t]) => !(who === 'wren' && t.startsWith('Your Ysolde')) && !(who === 'garran' && /^(\.\.\.That's Ysolde|She held the street)/.test(t)));
    intro.push(['garran', 'Kester was right: Ysolde, on the vault gate, in Morna\'s colours. She asks every Avarran one thing. I\'ll answer it.']);
  }
  if (sellswordsGone(save)) {
    reinforce = reinforce.filter((r) => r.tag !== 'quay');
    intro.push(['corlis', fateOf(save, 'b9') === 'hired' ? 'Ulla\'s lot will come up the west steps. Bain\'s east quay is empty tonight.' : 'Bain\'s east quay is empty tonight. Ulla kept her word.']);
    if (fateOf(save, 'b9') === 'hired') reinforce.push(HASK);
  } else if (lev.scout) { // Rook watched the east quay all evening: the day-hire is late, and the company knows when
    reinforce = reinforce.map((r) => (r.tag === 'quay' ? { ...r, turn: r.turn + 2 } : r));
    intro.push(['rook', 'Bain\'s day-hire drinks on the east quay till the bell. They won\'t come up until the sixth turn.']);
    goal += ' Rook watched the east quay: Bain\'s day-hire will come up from it on turn 6.';
  }
  if (lev.forestWay) { reinforce.push(FOREST); intro.push(['rook', 'The counters\' knot opens a way through the wood behind the town. Two of ours will come out of it.']); }
  // Avel first (director's Act II design pass): Merrin knows the Uncrowned Sovereign's die from the College mint-rolls
  if ((save.joined || {})['Master Merrin Lisle'] && !((save.roster || {})['Master Merrin Lisle'] || {}).fallen) {
    red = red.map((u) => (u.name === 'Magister Orsolo Bain' ? { ...u, talk: { by: 'Master Merrin Lisle', wounded: true, lines: [
      ['merrin', 'Magister. Your hoard is Edric\'s coin: the College has the mint-roll. It isn\'t wealth. It\'s evidence.'],
      ['Magister Orsolo Bain', '...Evidence is worth nothing. ...Take it, then. Take all of it, and get off my hill.'] ] } } : u));
    goal += ' Merrin knows the hoard for what it is: once Bain is losing, Merrin can talk him down.';
  }
  return { ...ch, intro, goal, red, scenario: { ...sc, gold, own, reinforce } };
}

const TOOK = { "Bain's ledgers": 'ledgers', 'The hoard of Uncrowned Sovereigns': 'hoard' };
/** the hoard, carried out: enough for a mercenary company */
export const HOARD_COIN = 800;
/** what the battle left, kept in the save (found.cs) and said after: the strongroom, Ysolde, the purse */
export function outcome(B, log, save) {
  const took = log.visits.map(([v]) => TOOK[v]).find(Boolean) || null;
  const ys = B.units.find((u) => u.name === YSOLDE);
  const ysolde = log.talked.includes(YSOLDE) ? 'talked' : ys && ys.dead ? 'fell' : 'stood';
  const cs = { took, ysolde, gold: B.gold.blue, how: B.reason, turn: B.turn, bribed: B.bribed || 0 };
  save.found = save.found || {}; save.found.cs = cs;
  // leverage (docs/ACT_II_PLAN.md, section 3): the ledgers name who in the capital was paid; the hoard buys a company
  save.leverage = { ...(save.leverage || {}), ...(took === 'ledgers' ? { ledgers: 1 } : took === 'hoard' ? { hoard: 1 } : {}) };
  if (took === 'hoard') save.coin = (save.coin || 0) + HOARD_COIN;
  return cs;
}
/** Ulla Hask, if she was bought or talked off Bain's quay: Corlis's old comrade, afterwards (the fifth pass) */
const corlisHere = (save) => !(((save.roster || {}).Corlis || {}).fallen);
const haskAfter = (save) => (fateOf(save, 'b9') === 'hired' ? (corlisHere(save) ? [['Ulla Hask', 'Paid and fed, for once. Corlis. You still owe me an axe.'], ['corlis', 'I\'ll owe you it a while yet.']] : [['Ulla Hask', 'Paid and fed, for once.']])
  : fateOf(save, 'b9') === 'turned' && corlisHere(save) ? [[null, 'On the strand road, Ulla Hask\'s company is walking north. She stops to shout something rude at Corlis, fondly.']] : []);
export function afterLines(cs, save = {}) {
  return [
    ...haskAfter(save),
    cs.how === 'commander' ? [null, 'With Bain down, his sellswords stop being his. Most of them sit on the vault steps and wait to see who pays now.']
      : [null, 'The company holds the strongroom. Bain is taken out of a back door by his own house guard, protesting about contracts.'],
    ...(cs.bribed ? [[null, `${cs.bribed} of Bain's sellswords changed their coats for the company's gold tonight. None of them seems embarrassed.`]] : []),
    ...(cs.took === 'ledgers' ? [['tamsin', 'Forty years of who in the capital was paid, and for what. And the oldest volume: a century of Morna with no war in it, entered like a harvest.'], [null, '(The company carries Bain\'s ledgers: they name who in the capital was paid.)']]
      : cs.took === 'hoard' ? [['corlis', 'Uncrowned Sovereigns, a chest of them. Enough to hire a company. Or buy one off.'], [null, `(+${HOARD_COIN} coin, from Bain's hoard. Enough to buy off a mercenary band.)`]]
        : [[null, 'The company leaves the strongroom with the sceptre and nothing else.']]),
    ...(cs.ysolde === 'talked' ? [[null, 'Ysolde stands at the top of the vault steps with her lance grounded, looking down at Wren for a long time.'], ['ysolde', 'You have her chin. ...Veyr\'s flagship has been in the roads since noon. They\'ll want this stick too. Come on.']]
      : cs.ysolde === 'fell' ? [['garran', '...She held the gate. She would have held it for anyone. I wanted it to be us.']]
        : [[null, 'Ysolde has put down her lance. She does not come with the company, and does not stop it.']]),
    [null, 'Down in the harbour, boats are putting off from a Veyrian warship, towards the quay.'],
  ];
}

// ---------------------------------------------------------------- Ysolde's battle: the harbour chain
/** who the company can field at the harbour: Ysolde only if Garran reached her */
export const chainCast = (blue, save) => (((save.found || {}).cs || {}).ysolde === 'talked' ? blue : blue.filter((sp) => sp.name !== YSOLDE));
/** the purse carries over from the vault; the hoard opens on the quay; with the ledgers, the company knows the marines' price */
export function chainDress(ch, save) {
  const cs = (save.found || {}).cs || {}, sc = ch.scenario;
  const intro = [...ch.intro], gold = { ...(sc.gold || {}) };
  gold.blue = (cs.gold || 0) + (cs.took === 'hoard' ? 300 : 0);
  let red = ch.red, reinforce = sc.reinforce || [], goal = ch.goal;
  intro.push([null, `${cs.bribed ? `After ${cs.bribed} bribes on the hill, the company` : 'The company'} has ${gold.blue} gold left from the vault${cs.took === 'hoard' ? ', and a chest of the hoard opened on the quay' : ''}: the harbour's sellswords hire at the watch-post.`]);
  if (cs.took === 'ledgers') {
    const priced = (u) => (u.boss || u.lead ? u : { ...u, price: u.price || 300 });
    red = red.map(priced); reinforce = reinforce.map((r) => ({ ...r, units: r.units.map(priced) }));
    intro.push(['tamsin', 'Bain\'s ledgers have a page for Veyr\'s marines. They\'re on his books, at three hundred a head. Bain paid them to stay away from his harbour.']);
    goal += ' Bain\'s ledgers name the marines\' price: stand beside one and buy them over.';
  }
  let win = ch.win, lines = intro;
  if (cs.ysolde !== 'talked') { // nobody from the vault gate to tell them about the chain: the harbour watch does
    lines = [intro[0], [null, 'A harbour watchman runs up the quay: there\'s a chain across the harbour mouth, and a winch at the end of the mole. Turn it and nothing gets in till morning.'],
      ['garran', 'The mole is one stone wide. Somebody has to hold the winch.'], ...intro.filter(([who], k) => k > 0 && who !== 'ysolde')];
    goal = goal.replace(' Ysolde holds the line: a marine beside her can strike only her.', '');
    win = [[null, 'The chain is up. The boats lie off outside it till dawn.'], ['garran', cs.ysolde === 'fell' ? 'She would have held the mole alone. ...We held it for her.'
      : 'She would have held the mole alone. She put her lance down instead. ...We held it.']];
    // the first boat waits for a lamp from the vault gate that nobody is left to show (docs/DIRECTION.md, Avel decision c)
    const first = Math.min(...reinforce.filter((r) => r.tag === 'boats').map((r) => r.turn));
    reinforce = reinforce.filter((r) => !(r.tag === 'boats' && r.turn === first));
    lines.splice(2, 0, [null, 'Out on the water, the first boat lies on its oars, waiting for a lamp from the vault gate. Nobody there to show one.']);
  }
  return { ...ch, intro: lines, goal, red, win, scenario: { ...sc, gold, reinforce } };
}
/** who held the chain, and whether Ysolde is standing to join (game.js joins her) */
export function chainOutcome(B, save) {
  const ys = B.units.find((u) => u.side === 'blue' && u.name === YSOLDE);
  const hq = B.units.find((u) => u.name === HESPER); // the heron scout: came over (talked down, or bought) and lived
  const chain = { how: B.reason, turn: B.turn, ysolde: !!(ys && !ys.dead), held: B.winch ? B.winch.n : 0, hesper: !!(hq && !hq.dead && hq.side === 'blue') };
  save.found = save.found || {}; save.found.csChain = chain;
  return chain;
}
export const HESPER = 'Hesper Quill';
export function chainAfter(chain) {
  return [
    ...(chain.hesper ? [[null, 'Hesper Quill brings the heron down on the quay, and asks, before anything else, where the fish are kept.']] : []),
    chain.how === 'chain' ? [null, 'The chain is up. The boats lie off outside it, and then turn back for the flagship, and the flagship puts about.']
      : [null, 'The marines who reached the quay are gone back into their boats. The flagship puts about before dawn.'],
    ...(chain.ysolde ? [['ysolde', 'Twelve years I held a gate for a man who bought me. Tonight I held one for someone I\'d choose.'], ['ysolde', 'Garran. Is there room for an old soldier in this company?'], ['garran', 'Yes.']] : []),
  ];
}

/** home, written to: Wren's letter, and what came back */
export function letter(cs = {}, chain = {}) {
  return [
    [null, 'That night Wren writes to Hollowmarch, on the back of one of Bain\'s hiring-chits.'],
    ['wren', `Hessa. We have the sceptre. It was in a moneychanger's vault, bought and paid for. ${cs.took === 'ledgers' ? 'We have his ledgers too: Tamsin says they will frighten half the capital.' : cs.took === 'hoard' ? 'We have a chest of the old faceless coins: Corlis says we could hire an army with them, and he is looking at me as if I should.' : 'We took nothing else. I wanted to.'}`],
    ['wren', chain.ysolde ? 'Garran found someone he thought he had lost at Saltmere. She is with us now. He has started humming.'
      : cs.ysolde === 'fell' ? 'Garran is very quiet. Ysolde, who held Saltmere with him, held Bain\'s gate for Morna. She fell there.'
        : cs.ysolde === 'talked' ? 'Garran is very quiet. Ysolde, who held Saltmere with him, came over to us. She fell on the mole.'
          : 'Garran is very quiet. Ysolde, who held Saltmere with him, put down her lance here, and would not come.'],
    ['wren', 'Tell Hob his coin is honest but light. Leave the gate on the latch.'],
    [null, 'A Morna packet-captain takes it for the price of the paper. He says it will be at Hollowmarch in nine days, by the coast.'],
  ];
}
