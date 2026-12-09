// The march between battles: what each place says, and how it changes as Act I goes on.
//
// Nothing here explains the story. Each place shows one thing from the present (a tax, a peddler, an argument) and
// lets a thread of the past show through it: a ritual whose meaning is lost, a document that disagrees with itself,
// stone older than Avarre. The player should meet the mysteries long before learning they are the main story.
// (See docs/STORY.md, "Narrative design principles".)
//
// A place's lines depend on how far Act I has gone (the stage: 0 before the fords, 1 after, 2 after Greywater, 3 after
// Crownfall), on who walks with Wren (Tamsin and Corlis join at Greywater), and on what the company has done on the
// road (Pennant camps broken, who has grown). Its stage is part of what the map remembers as seen, so a place
// speaks again when it has something new to say.
import { absent } from './classic.js';

/** how far Act I has gone */
export function stageOf(flags) { return flags.crownfall ? 3 : flags.greywater ? 2 : flags.smoke ? 1 : 0; }

/** who walks with Wren on the road at this stage (speakers only) */
function walking(stage) { return new Set(['wren', 'garran', 'maud', 'ansel', ...(stage >= 2 ? ['tamsin', 'corlis'] : [])]); }

/** state: the save ({ flags, bands, roster }) -> { lines, key } for a place, or null if it has nothing of its own */
export function placeLines(id, state) {
  const s = stageOf(state.flags), gone = absent(state), w = new Set([...walking(s)].filter((k) => !gone.has(k)));
  const beaten = Object.values(state.bands || {}).filter((b) => b && b.beaten).length;
  const W = PLACES[id]; if (!W) return null;
  const bands = state.bands || {}, fate = (b) => (bands[b] && bands[b].fate) || null;
  const lines = W({ s, w, gone, beaten, fate, flags: state.flags || {}, roster: state.roster || {}, found: state.found || {} }).filter(Boolean);
  // a place changes its mind about what it says when the stage does, or when the road has changed it
  const key = `${s}${W.counts ? (beaten >= 2 ? '+' : '') : ''}${(W.watch || []).map((b) => (fate(b) ? `:${b}=${fate(b)}` : '')).join('')}`;
  return { lines, key };
}

const LEVEL = (roster, name) => (roster[name] && roster[name].level) || 1;

const PLACES = {
  // ---------------------------------------------------------------- home
  hollowmarch: ({ s, roster, fate, flags, gone }) => {
    const news = [
      fate('b1') === 'fed' ? [null, "Two of Jory Pask's foragers have turned up asking for harvest work. Maud has set them to the turnips, and counts the spoons."] : null,
      fate('b4') === 'joined' ? [null, "Bram Tolley's old guardsmen are drilling the militia on the green. The children have stopped playing at Pennants and started playing at road guard."] : null,
    ];
    if (s === 0) return [[null, 'Hollowmarch. The old wisteria hangs over the green. Everyone who can hold a spear has gone down to the fords.'], ...news];
    if (s === 1) {
      const grown = [['maud', 'Maud Fenner'], ['ansel', 'Brother Ansel']].filter(([, n]) => LEVEL(roster, n) >= 3);
      return [
        [null, 'Hollowmarch. The posts are manned again, and someone has hung fresh wisteria over the gate.'],
        ['maud', "Tobin wants to know if we're an army now. I told him armies get paid."],
        grown.some(([k]) => k === 'maud') ? ['ansel', "Maud took three of them at the fords from the high bank. The children have been playing at it all morning, with sticks."] : null,
        grown.some(([k]) => k === 'ansel') ? ['maud', "Ansel stitched up half the militia with one hand and blessed them with the other. He won't say where he learned it."] : null,
        ...news,
        ['wren', 'Garran. You said there was something you should have told me.'],
        ['garran', 'On the road. Not here. Not where they can hear.'],
      ];
    }
    if (s === 2) return [
      [null, 'Hollowmarch. Word has come up the road ahead of the company: Greywater has fallen, and Hollowmarch did it.'],
      [null, "While the company was away, raiders came down the north lane by night. The bell rang and the march held, but the Pasks' barn burned to the ground."],
      ['Dav Rook', 'You said the north lane would keep, Wren. You took the last of the spears down the Greywater road.'],
      ['wren', 'I said it would keep.'],
      [null, 'Dav Rook nods, and goes back to helping the Pasks. He does not say anything else, which is worse.'],
      ...news,
      ['corlis', "Old Nan won't sell me eggs. She remembers my face from the mill."],
      ['wren', 'So you went without?'],
      ['corlis', "She gave me them. She says that's different."],
      [null, "Tobin's sister is marrying the cooper's boy on the green. For one afternoon nobody says the word Pennant."],
      ['tamsin', "Nobody here has asked who your mother was, Wren. Not one person. In the capital it's the first thing they'd ask."],
      ['wren', "In the capital nobody would know I can set a snare."],
    ];
    return [
      [null, 'Hollowmarch, the night before the company leaves for the capital. The King\'s Star is up before the sun has set.'],
      ...news,
      ({
        parley: [null, 'Word has come up the road that the captain of Hollowmarch walked through a Veyrian army to talk its princess out of a war. Nobody in the march believes it, and everybody repeats it.'],
        held: [null, 'Word has come up the road that Hollowmarch held Crownfall till the Star set. Tobin has told it four times tonight, and the vale gets wider every time.'],
        fell: [null, "Word has come up the road that Wren struck down the princess of Veyr. The march is proud of it. Wren hasn't said a word."],
      })[flags.crownfallHow] || null,
      // scene 78: the hearing again, and nothing about her mother can settle it (DIRECTION.md, the eighth pass)
      [null, "Under the wisteria, one last hearing. Ellin Fenwick's boy Pell, sixteen, wants to march with the company. Ellin says no. The ring has been round it twice."],
      [null, '"You\'re the queen now, they say," says Dav Rook. "Say which, and it\'s said."'],
      ['wren', "If I say it because of my mother, it holds till I'm out of sight. Pell. Who keeps the watch on the fords when we've gone?"],
      [null, `Pell looks at the ring. Nobody answers. ${['Maud Fenner', 'Tobin the Drover'].filter((n) => !gone.has(n)).map((n) => `${n.split(' ')[0]} is going. `).join('')}The goat is going.`],
      ['wren', 'Then you keep it this winter. If you still want the road at the thaw, you come, and your mother walks you to the gate. Does the green agree?'],
      [null, "Hands go up round the ring. Dav Rook's goes up first. Ellin's goes up last, and slowest, and stays up."],
      // the rest of the night is walked, not told: goodbyes on the green, and the leaving chosen at the gate (rooms.js FAREWELL)
      [null, 'The ring breaks up into a supper. People have come up the road for it who were never asked.'],
    ];
  },

  // ---------------------------------------------------------------- north of the river (open from the start)
  // A ritual whose meaning has been lost: the march still asks its questions out loud, into a shaft, and nobody
  // remembers why. (The Well-Cities, Act III.)
  'shrine-north': ({ w }) => [
    [null, 'The cliff shrine. A star is cut over the door. In the floor there is a round stone lid with an iron ring, worn bright by hands.'],
    [null, 'Beside the lid stands one rough stone seat, with its back to the shaft, facing the door: whoever sat in it spoke for the shaft to everyone else. The floor under it is finer work, stones cut so close a knife will not go between them, and it has cracked where the seat was forced into it. Something bright shows in the cracks. Either side of the door are sockets for poles, black copper, with a rag of red knotted in one.'],
    ['maud', "We tie a new rag on at midsummer. Red. For luck, Mother says. Whose luck, she doesn't say."],
    ['ansel', 'When the King\'s Star is up, the march folk lift the lid and say their question down into the dark. Then they put it back.'],
    ['wren', "What's down there?"],
    ['ansel', "Nothing answers, if that's what you mean. They do it anyway. So did their grandparents' grandparents, the last time it came round."],
    ['ansel', 'My church teaches that the Star once punished a city for asking. The other church says it heard one. I walked a very long way to find out which, and came back alone, and no wiser.'],
    w.has('tamsin') ? ['tamsin', 'A lid over a shaft, a star over the door, and a rite nobody can explain. The College would give a Lamp for this floor.'] : null,
  ],
  'shrine-hill': () => [
    [null, "A hill shrine. Offerings on the step: a twist of wool, a copper, a child's wooden sword."],
    ['maud', "You leave something you'd miss. My mother left her wedding ring here, the spring the king died."],
    ['wren', 'What did she ask for?'],
    ['maud', "She never said. That's the rule. You ask out loud, and you never tell anyone after."],
    [null, 'Tucked under the copper is a strip of bark with a tally scratched on it: a debt, paid off notch by notch. The last notch is fresh.'],
  ],

  // ---------------------------------------------------------------- the Greywater road (open once the fords are held)
  // Competing systems of taxation: three tallies on one door.
  mill: ({ s, w, found }) => found.millTurning ? [
    [null, 'The mill at the fords. The wheel is back on its axle, and the stones are turning. Somebody has hung a sack of grain on the door, where the tallies were.'],
    [null, "The mill is empty. The sack has a note pinned to it in a child's hand: FOR WHOEVER IS HUNGRY. THE MILLER IS AT HIS SISTERS."],
    [null, 'The race the wheel turns in again is a chamber of squared stone far too wide and deep for one wheel, with iron slots in either wall where gates once hung, each slot numbered by a mason who expected someone to come and check. Chest-high above the water, an iron ring is set in the stone, the kind you tie a boat to.'],
  ] : [
    [null, 'The burnt mill. The wheel has come off its axle and lies in the race, rocking in the current, carrying nothing.'],
    [null, 'The race the wheel turns in is a chamber of squared stone far too wide and deep for one wheel, with iron slots in either wall where gates once hung, each slot numbered by a mason who expected someone to come and check. Chest-high above the water, an iron ring is set in the stone, the kind you tie a boat to.'],
    [null, "Three tally-sticks are nailed to the door: one notched for the old royal tithe, one for Lord Vantry's levy, one for the Pennants' crown tax."],
    ['maud', 'The miller paid all three. Then the third lot burned him out for being late.'],
    s < 2 ? ['wren', "Who's he paying now?"] : null,
    s < 2 ? ['maud', "Nobody. That's what a burnt mill is for."] : null,
    w.has('tamsin') ? ['tamsin', 'Gate-slots, numbered gates, and a ring to tie a boat to. Somebody brought boats up the Hollow once. Big ones.'] : null,
    w.has('corlis') ? ['corlis', "I was here. I held their horses while they lit it. I'd like to tell you that was somebody else."] : null,
    w.has('corlis') ? ['wren', "Then put his wheel back up before we go."] : null,
    w.has('corlis') ? [null, 'It takes Corlis the rest of the afternoon, and the skin off both palms. Nobody helps him. He does not ask.'] : null,
  ],
  // Documents that disagree with themselves. (The night Aldren died, Act III, chapter 8.)
  lamp: ({ w }) => [
    [null, 'A Lamp safehouse: a cottage with a lamp in the window, and nobody home.'],
    [null, "On the table lie two copies of the same royal proclamation of mourning. One says the king died of a fever on the ninth night of spring. The other says the twelfth. Both carry the seal."],
    ['garran', '(quietly) It was the ninth.'],
    w.has('tamsin') ? ['tamsin', "Two seals, two dates, one dead king. The College keeps both copies. We don't get to choose which history is convenient."] : null,
  ],
  // A village that did well without royal protection, and remembers who made the road safe.
  'hamlet-east': ({ s, beaten, fate }) => [
    [null, 'Wennick. Good roofs, a full granary, a watch-bell on a post, and no lord\'s banner anywhere.'],
    [null, 'The bell-post is a squared stone stood on its end. There is an eagle on it, upside down, and under the bell-rope a column of short cuts and crossed cuts, like a tally kept by someone who could count much higher than Wennick needs to.'],
    ['wren', 'Who keeps you?'],
    [null, 'The reeve shrugs. "We do. The second winter without a king, we stopped waiting for one."'],
    beaten >= 2 ? [null, '"We heard about the Pennant camps you broke on the road. The road\'s cheaper this year. Wennick remembers who made it so."'] : null,
    // what keeping yourselves costs: nobody above you to hand a hard thing to
    s >= 1 ? [null, 'At the edge of the green stands a gallows, new, and beside it a cart of household goods, unclaimed.'] : null,
    s >= 1 ? [null, '"A man killed his neighbour over a boundary stone," says the reeve. "No lord to send him to, no judge. So we voted."'] : null,
    s >= 1 ? [null, 'He looks at the cart. "His wife left the next morning. Half the village still won\'t speak to the other half."'] : null,
    fate('b6') === 'sent' ? [null, "Marta Quell's families are living in the long barn. The granary is not full any more."] : null,
    fate('b6') === 'sent' ? [null, '"We shut the gate once," the reeve says. "Once is enough to live with. Ask me next winter whether we were right."'] : null,
    s >= 2 && fate('b6') !== 'sent' ? ['maud', 'They shut their gate on the Ashby families the fever winter. Full granary, and they shut it.'] : null,
    s >= 2 ? ['wren', 'Would a king have opened it?'] : null,
    s >= 2 ? ['maud', "A king would have made someone else decide. That's most of what kings are for."] : null,
  ],
  // Architecture older than Avarre, and the Hollow Folk, who count what the census doesn't. (Chapter 4; the Empire.)
  hand: ({ fate, found }) => [
    [null, 'The Sunken Hand. A stone hand as tall as a house rises out of the forest floor, palm up, the fingers a little open.'],
    [null, 'Where the stone has cracked it is seamed with gold. It is older than any wall in Avarre.'],
    ['garran', "There's one like it at Saltmere, half in the harbour. In twenty years I never once wondered what it was holding."],
    ['wren', "Nothing. It's waiting to be given something."],
    [null, 'Below the wrist, a woman of the Hollow Folk is cutting reeds. She looks at Wren for a long time.'],
    [null, '"You\'ve grown," she says. "The forest still counts you." Then she goes back to her reeds.'],
    fate('b5') === 'beaten' && !found.cartLost ? [null, "Three of the five children from the cart are cutting reeds beside her. None of them looks at the company. One leaves a twist of reed on Wren's boot."] : null,
    found.cartLost ? [null, 'Along the bank, five places have been cut back to the mud and left. Nobody is cutting reeds in them.'] : null,
  ],
  // Trade in counterfeit relics.
  'hamlet-coast': ({ s, fate }) => [
    [null, "Greywater Point. A peddler has a blanket spread on the shingle: the true crown of Avarre, the royal ring, and a splinter of the king's own bed."],
    ['maud', "That's the third true crown I've seen this year."],
    [null, '"The other two were fakes," says the peddler.'],
    s >= 2 ? [null, "Today he also has a silver coin cut from Lord Vantry's crown, with a king's face stamped on the inside. That one, at least, is real."] : null,
    fate('b3') === 'driven' ? [null, "Since Ide Carrow's band left the road, boats have come in twice at night from the south. The Point sleeps with its nets in the house now."] : null,
    fate('b3') === 'driven' ? ['maud', "My cousin won't look at me."] : null,
    fate('b3') === 'spared' ? [null, "Ide Carrow's people are mending nets on the shingle. The Point calls them the road-watch now."] : null,
    [null, 'Down the shingle a rowing boat lies keel-up, painted blue, with a name on the bow nobody in Greywater can read. It washed in eleven years ago. They still repaint it every spring.'],
  ],

  // A right that was painted over: the Crown once granted free passage here, and a self-made king sold it back as a
  // toll. Institutional memory (docs/DIRECTION.md, second pass): what the realm forgot it had. Proposed; for review.
  checkpoint: ({ s, w }) => [
    [null, "The Spine checkpoint. A toll-house, a chain across the road, and no one at the winch. Vantry's men left the day Greywater fell, and took the brazier with them."],
    [null, 'The chain runs through an iron eye set in a block of squared stone. The groove the chain has worn in it is much deeper than one chain could wear in twelve years. Somebody has been stopping people here for a very long time.'],
    [null, 'A board by the door gives the toll in fresh paint: a copper a head, two for a cart, four for a coffin. Soldiers: nothing.'],
    ['maud', 'Four for a coffin. He charged the dead to go home.'],
    w.has('tamsin') ? ['tamsin', "There's an older board under the paint. 'By leave of the Crown, free passage to all who walk.' Somebody painted over a right and called it a toll."] : null,
    w.has('tamsin') ? ['wren', 'Can you get it back?'] : null,
    w.has('tamsin') ? ['tamsin', 'The words, with a knife and an afternoon. Whether anyone honours them after is a different trade.'] : null,
    s >= 3 ? [null, 'The chain is down now. Someone from Ashby has hung it across their pig pen.'] : null,
  ],

  // ---------------------------------------------------------------- Crownfall vale (open once Greywater has fallen)
  // Veyr's law, seen from the Avarran side of the road: they hang their own. (Seraphine's people are not a horde.)
  gibbet: ({ s }) => s < 2 ? [
    [null, 'A bare rise over the vale road, with a good view both ways and an old post on top for nothing in particular.'],
  ] : s === 2 ? [
    // Veyrian authority answers for itself: whoever orders a sentence signs it, and what was taken is paid back
    [null, "A gibbet on the rise over the road. The man on it wears Veyrian blue. The board round his neck is in Veyrian and then, carefully, in Avarran: FOR THREE HENS TAKEN AT ASHBY. VEYR HAS PAID. S."],
    ['garran', "Signed. In Veyr, whoever gives the order puts her own name to the sentence. If it's the wrong man, it's her name on the board."],
    ['maud', "Odo never hanged anybody for taking hens. He just took the hens."],
    ['wren', "And 'Veyr has paid'?"],
    ['garran', "Ask in Ashby. I'd wager somebody's widow was counted out two silver for three birds, the morning after. That's how they hold a country: they make it cheaper to obey them than to hate them."],
  ] : [
    [null, 'The gibbet on the rise is empty. Someone from Ashby has buried the Veyrian at its foot, and put up a stone, and not written anything on it.'],
  ],
  // The border is younger than the road (the empire before the kings; Act III, Before the Crown). Proposed; for review.
  boundary: ({ w }) => [
    [null, "A boundary stone in the long grass, beside a road gone to grass. Avarre's lion is cut into one face of it and Veyr's star into the other, both over something worn much smoother."],
    w.has('tamsin') ? ['tamsin', "Under both of them: an eagle. Imperial. This was never a border stone. It's a mile-stone, from when the vale was the middle of one country and neither of those names had been thought of."] : ['maud', "Somebody's lion is sitting on somebody's star. The sheep use it for scratching. That's the only treaty that's held."],
    w.has('tamsin') ? ['wren', 'Then whose vale is it?'] : null,
    w.has('tamsin') ? ['tamsin', "The road's. Everybody walked it. That's what a mile-stone is for: so everyone counts the same miles."] : null,
  ],
  // Veterans who remember the same war differently. (The Burning of Avel, chapter 5.)
  'hamlet-vale': ({ s, w, fate, found }) => [
    [null, 'Ashby in the vale. Two old soldiers on a bench outside the alehouse are arguing about the burning of Avel, twenty years ago.'],
    [null, '"Veyr fired it." "Lightning fired it. I saw the sky." "You saw the bottom of a bottle." They were both there.'],
    w.has('tamsin') ? ['tamsin', "Write both down. One day someone will want the version that lost the argument."] : null,
    s >= 3 ? [null, 'Since the Veyrians came over the pass, they have found something new to disagree about: Crownfall.'] : null,
    s >= 3 && found.valeFarms != null && found.valeFarms < 4 ? [null, "The families from the burned farms are sleeping in the alehouse. The two old soldiers have given up their bench to them, and argue standing."] : null,
    s >= 3 && found.valeFarms === 4 ? [null, "Every farm in the vale is standing. Somebody has hung a Mist pennant over the alehouse door, and the old soldiers are arguing about whose idea it was."] : null,
    [null, "Through the alehouse door you can see the hearth. It is laid on three blue stones, worn hollow in the middle. They came out of the ground when Ashby dug its pond, and nobody would use them for anything less than the fire."],
    [null, "Across the lane a widow is hanging her husband's good coat on the door, the vale way. It stays there until the cherry blossom, and then it goes to whoever needs it."],
    s >= 2 ? ['ansel', 'Ashby holds a cheese fair at midsummer. The prize is a cheese. It has been the same cheese for six years, and nobody will say how.'] : null,
  ],
};
PLACES['hamlet-east'].counts = true; // Wennick hears about the bands
// which bands' fates each place has something to say about
PLACES.hollowmarch.watch = ['b1', 'b4']; PLACES['hamlet-east'].watch = ['b6'];
PLACES.hand.watch = ['b5']; PLACES['hamlet-coast'].watch = ['b3']; 
