// The Ash Crown, Act I: chapter data for the Story tab. Pure data: the engine plays it, ui.js tells it.
// See ../hollowmarch/docs/STORY.md for the world, the cast and where the story goes after Act I.
//
// A chapter: { act, id, foeLevel, title, place, map, mood ('night' | 'dusk' | 'deep'), sealed (no convoy), carry (false: nothing carries out), rewards: [{ to, item }], rules, scenario, foe (AI policy, default tactician), goal, blue, red, intro, win, freed, ending, epilogue, lose }.
// Army entries are engine specs ({ cls, name, look, items, extra, boost, level, stay, boss, quote, talk, guest, bound }); slot 0 commands.
// Dialogue lines are [speaker, text]; a speaker is a CAST key, or null for the narrator.

/** Who speaks: name, class and palette for the portrait. */
import { FIRE_LINE as HW_FIRE, WAY_FIRE, WAY_FOLK, WAY_EXIT, WAYS } from './hwmap.js'; // where the Ashen Hand fire the wood; Rook's ways west
import { LEDGERS, HOARD, COUNTING as CS_COUNTING, HILL_POST, HARBOUR_POST, WINCH, STAGES } from './csmap.js'; // Cassiel's quarter and harbour
import * as avel from './avel-place.js'; // Avel: its places, crossings and gates, the fire, the lamps (C2: the only geography)
import * as TH from './thmap.js'; // the upper ferry
import * as TB from './tbmap.js'; // the halls under the capital
import * as SQ from './sqmap.js'; // the square above them (Act III's first chapter)
import * as CE from './cemap.js'; // the royal cellars under it (Act III, depth 2)
import * as KG from './kgmap.js'; // the processional way (Act III, depth 4)
import * as SH from './shmap.js'; // the floor of the shaft (Act III, depth 6)
export const CAST = {
  garran: { name: 'Sir Garran Vale', cls: 'paladin', look: 'garran', side: 'blue' }, // promoted from the start (docs/DESIGN_BIBLE.md, 2: Garran, Paladin, level 3*): strong bases, small growths
  ysolde: { name: 'Dame Ysolde Marr', cls: 'warden', look: 'ysolde', side: 'blue' },
  wren: { name: 'Wren', cls: 'duelist', look: 'wren', side: 'blue' },
  maud: { name: 'Maud Fenner', cls: 'archer', look: 'maud', side: 'blue' },
  ansel: { name: 'Brother Ansel', cls: 'mender', look: 'ansel', side: 'blue' },
  tamsin: { name: 'Tamsin Hale', cls: 'arcanist', look: 'tamsin', side: 'blue' },
  corlis: { name: 'Corlis', cls: 'reaver', look: 'corlis', side: 'blue' },
  rhosk: { name: 'Captain Rhosk', cls: 'duelist', look: 'pennant', side: 'red' },
  odo: { name: 'Odo Brask', cls: 'reaver', look: 'pennant', side: 'red' },
  vantry: { name: 'Lord Mercer Vantry', cls: 'warden', look: 'vantry', side: 'red' },
  seraphine: { name: 'Princess Seraphine', cls: 'arcanist', look: 'seraphine', side: 'red' },
  herald: { name: 'Greywater herald', cls: 'archer', look: 'pennant', side: 'blue' },
  rook: { name: 'Rook', cls: 'archer', look: 'rook', side: 'blue' },
  kestrel: { name: 'Kestrel Maun', cls: 'archer', look: 'pennant', side: 'red' },
  crake: { name: 'Huntmaster Crake', cls: 'reaver', look: 'pennant', side: 'red' },
  torchCaptain: { name: 'Torch-Captain Abel Sarn', cls: 'reaver', look: 'ashen', side: 'red' },
  calder: { name: 'Inquisitor Calder', cls: 'arcanist', look: 'ashen', side: 'red' },
  paymaster: { name: 'Paymaster Joss Arden', cls: 'duelist', look: 'ashen', side: 'red' },
  merrin: { name: 'Master Merrin Lisle', cls: 'arcanist', look: 'merrin', side: 'blue' },
  oswin: { name: 'Oswin Thale', cls: 'folk', look: 'thale', side: 'blue' },
  // the capital's officers, each named by one of the accounts carried out of Avel (capital.js): with the page, they can be talked over
  keeper: { name: 'The Keeper of the Rolls', cls: 'arcanist', look: 'clerk', side: 'red' },
  precentor: { name: 'The Precentor of Starward', cls: 'mender', look: 'clerk', side: 'red' },
  captain: { name: 'The Captain of the Walls', cls: 'warden', look: 'pennant', side: 'red' }, // the old Lord Chamberlain, in exile (exile.js); met, never recruited
  vesk: { name: 'Commodore Aurel Vesk', cls: 'duelist', look: 'veyr', side: 'red' },
  sergeant: { name: 'Sergeant Hobb Lattery', cls: 'warden', look: 'veyr', side: 'red' },
  hesper: { name: 'Hesper Quill', cls: 'fenwing', look: 'veyr', side: 'red' }, // Veyr's heron scout at the harbour; Wren can talk her over (recruits.js)
  bain: { name: 'Magister Orsolo Bain', cls: 'warden', look: 'morna', side: 'red' },
  ysoldeR: { name: 'Dame Ysolde Marr', cls: 'warden', look: 'ysolde', side: 'red' },
  thale: { name: 'Lord Chamberlain Thale', cls: 'arcanist', look: 'thale', side: 'red' },
  seraphineB: { name: 'Princess Seraphine', cls: 'arcanist', look: 'seraphine', side: 'blue' },
  scout: { name: 'Rook', cls: 'archer', look: 'rook', side: 'blue' },
  chancellor: { name: 'Chancellor Aurel Morvane', cls: 'arcanist', look: 'chancellor', side: 'red' },
  guardcaptain: { name: 'Captain of the Palace Guard', cls: 'warden', look: 'pennant', side: 'red' }, // the Square (square.js): Garran's first challenge
  squarewarden: { name: 'Warden of the Square', cls: 'duelist', look: 'pennant', side: 'red' }, // the Square: Merrin's Avel account
  steyne: { name: 'Marshal Ivo Steyne', cls: 'warden', look: 'veyr', side: 'red' },
  rearcaptain: { name: 'Captain Orsa Penn', cls: 'warden', look: 'veyr', side: 'red' }, // the processional way (processional.js)
  crewe: { name: 'Hollin Crewe, Royal Genealogist', cls: 'arcanist', look: 'thale', side: 'red' },
  corve: { name: 'Lady Ines Corve', cls: 'rider', look: 'ashen', side: 'red' },
  calderB: { name: 'Inquisitor Calder', cls: 'arcanist', look: 'ashen', side: 'blue' },
  throne: { name: 'The Throne', cls: 'warden', look: 'statue', side: 'red' },
};
const who = (k, extra = {}) => ({ cls: CAST[k].cls, name: CAST[k].name, look: CAST[k].look, ...extra });

// ---------------------------------------------------------------- the Hollowmarch company in Act I
const WREN = who('wren', { items: ['sword', 'vulnerary'], boost: { hp: 2, skl: 1, spd: 1 } });
const GARRAN = who('garran', { items: ['lance', 'oathblade', 'vulnerary'], boost: { hp: 4, str: 3, skl: 5, def: 4, res: 2 }, level: 3 }); // the bible's numbers (2): HP 33, Str 13, Skl 13, Spd 10, Lck 8, Def 12, Res 6
const MAUD = who('maud', { items: ['bow', 'vulnerary'] });
const ANSEL = who('ansel', { items: ['staff', 'vulnerary'] });
const TAMSIN = who('tamsin', { items: ['tome', 'gale'], boost: { mag: 1 } });
const CORLIS = who('corlis', { items: ['axe', 'handaxe'], level: 2 });
// Act II: a season of war later. Veterans are stronger than they were at Crownfall. This growth between acts is a floor:
// a unit's own level-ups (saved in the roster) replace it when they add up to more. See veteran() in engine.js.
const add = (a = {}, b = {}) => Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map((k) => [k, (a[k] || 0) + (b[k] || 0)]));
const grow = (u, g) => ({ ...u, boost: add(u.boost, g), actGrowth: add(u.actGrowth, g) });
const WREN2 = grow(WREN, { hp: 4, str: 2, skl: 2, spd: 1, def: 2, res: 1 });
const GARRAN2 = grow(GARRAN, { hp: 2, str: 1, def: 1 });
const TAMSIN2 = grow(TAMSIN, { hp: 3, mag: 2, skl: 1, res: 1 });
const MAUD2 = grow(MAUD, { hp: 3, str: 2, skl: 2 });
const ANSEL2 = grow(ANSEL, { hp: 3, mag: 2, def: 1 });
const CORLIS2 = grow(CORLIS, { hp: 3, str: 1, skl: 2, def: 1 });
const ROOK = who('rook', { items: ['bow', 'shortbow', 'vulnerary'], boost: { hp: 2, skl: 3, spd: 2 }, level: 5, woodwise: true }); // born in the Hollowwood (engine.js WOODWISE)

const KESTREL = who('kestrel', { items: ['bow', 'vulnerary'], boost: { hp: 2, str: 1, skl: 2 }, level: 5 });
const MILITIA = (cls, n, items, level = 3) => ({ cls, name: n, look: 'militia', level, ...(items ? { items } : {}) });
// Act III: the same company, a season harder. Seraphine joins it; Calder may.
const WREN3 = grow(WREN2, { hp: 3, str: 1, skl: 1, spd: 1, def: 1, res: 1 });
const GARRAN3 = grow(GARRAN2, { hp: 2, str: 1, skl: 1, def: 1 });
const TAMSIN3 = grow(TAMSIN2, { hp: 2, mag: 1, skl: 1, res: 1 });
const MAUD3 = grow(MAUD2, { hp: 2, str: 1, skl: 1, spd: 1 });
const ANSEL3 = grow(ANSEL2, { hp: 2, mag: 1, res: 1 });
const CORLIS3 = grow(CORLIS2, { hp: 3, str: 1, def: 1 });
const ROOK3 = grow(ROOK, { hp: 3, str: 1, skl: 1, spd: 1 });
const KESTREL3 = { ...grow(KESTREL, { hp: 3, str: 1, spd: 1 }), optional: true };
const YSOLDE3 = { ...who('ysolde'), items: ['lance', 'javelin'], boost: { hp: 8, str: 1, def: 3, skl: 3 }, level: 9, optional: true };
const SERA = who('seraphineB', { items: ['thunder', 'tome', 'vulnerary'], boost: { hp: 12, mag: 3, skl: 3, spd: 3, def: 3, res: 3 }, level: 10 });
const CALDER3 = who('calderB', { items: ['thunder', 'tome'], boost: { hp: 8, mag: 3, skl: 2, res: 2 }, level: 11, optional: true });
const HOLLOW3 = [MILITIA('arcanist', 'Old Nan Ebbe', ['tome'], 8), MILITIA('warden', 'Hollow Shield', ['lance'], 8), MILITIA('archer', 'Lamp Warden Ree', ['bow'], 8)];

/** The acts, for the Story tab. */
export const ACTS = [
  { n: 1, title: 'Act I · The Ash Crown', blurb: 'A king dies, a knight runs, and a girl grows up in a march at the edge of the maps.' },
  { n: 2, title: 'Act II · The Throne Below', blurb: 'The regalia were never lost. They were hidden, and the people who hid them disagree about why.' },
  { n: 3, title: 'Act III · The King\'s Star', blurb: 'The company goes down. Every stair is older than the one above it, and every age down there thought it was the last one.' },
];

export const CHAPTERS = [
  {
    act: 1,
    id: 'prologue',
    foeLevel: 2,
    carry: false, // twelve years before Act I: what they carry here doesn't come with them
    title: 'Prologue · The Last Command',
    place: 'Saltmere Harbor, twelve years ago',
    map: 'saltmere',
    mood: 'night',
    rules: { seize: 1, commander: true, economy: false, turnLimit: 15 },
    scenario: {
      seizers: ['blue'],
      visits: [
        { at: [6, 5], ev: { event: 'The Night of Saltmere', source: 'A Saltmere baker' }, title: 'A baker\'s door', item: 'vulnerary', text: 'An old woman presses a pouch into your hand. "For the little one. King Aldren fed this street through the famine winter. We remember."' },
        { at: [14, 5], title: 'The chandler\'s', item: 'javelin', text: '"Take it, sir knight. My son forged these for the Royal Guard, and tonight there is no Royal Guard."' },
        { at: [6, 9], ev: { event: 'The Night of Saltmere', source: 'A boy behind the shutters' }, title: 'A shuttered house', text: 'A boy whispers through the slats: "The men with grey flags came in by the north road. Their captain had a paper with the queen\'s seal on it. But the queen\'s been dead two years."' },
        { at: [15, 9], ev: { event: 'The Star Shrines', source: 'The harbour shrine at Saltmere' }, title: 'The harbour shrine', item: 'elixir', text: 'The candles are still lit. Beneath the altar cloth, someone has left a flask and a little carved star, the kind sailors steer by.' },
      ],
    },
    goal: 'Ride Sir Garran onto the ship at the middle pier, or fell Captain Rhosk. Garran carries the child: if he falls, all is lost.',
    blue: [
      who('garran', { items: ['lance', 'oathblade'], level: 3, boost: { hp: -1, skl: 2, res: -2 } }), // a Guard captain already; the same numbers as when he was written a rider, at a paladin's base
      who('ysolde', { items: ['lance', 'javelin'], boost: { hp: 4, def: 1 } }),
      { cls: 'duelist', name: 'Guardsman Kester', look: 'ysolde' },
      { cls: 'archer', name: 'Guardsman Ivo', look: 'ysolde' },
      { cls: 'arcanist', name: 'Archivist Orrin', look: 'tamsin', items: ['tome'] },
      { cls: 'mender', name: 'Sister Hale', look: 'ansel', items: ['staff', 'vulnerary'] },
    ],
    red: [
      { ...who('rhosk'), items: ['sword', 'vulnerary'], boost: { hp: 4, str: 1 }, boss: true, /* M1.5: an iron sword, not a killing edge: on the first night a crit on Garran ended a third of attempts unseen */ quote: 'Hand over the child, knight, and the Pennants will forget your face. That\'s a generous price. I was paid far more to remember it.' },
      { cls: 'warden', look: 'pennant', name: 'Pennant Shield', stay: true },
      { cls: 'reaver', look: 'pennant' },
      { cls: 'archer', look: 'pennant' },
      { cls: 'archer', look: 'pennant', stay: true },
      { cls: 'rider', look: 'pennant' },
      // M1.5: one reaver fewer here (ten foes against six on the first map; Kester fell in every attempt)
      { cls: 'arcanist', look: 'pennant' },
      { cls: 'duelist', look: 'pennant' },
      { cls: 'warden', look: 'pennant', stay: true },
    ],
    intro: [
      [null, 'Avarre. The night King Aldren III died.'],
      [null, 'Before his body was cold, the regalia were gone: the crown, the sceptre and the ring. And grey-flagged mercenaries were already at the gates of Saltmere, paid by a hand no one has seen.'],
      ['ysolde', 'They\'ve raised the harbour chain, Garran. One ship still waits at the middle pier. One.'],
      ['garran', 'Then one is enough. Is the child...?'],
      ['ysolde', 'Asleep. Half the city burning, and she sleeps. Five years old and she has her father\'s nerve.'],
      ['garran', 'There were two cradles in the nursery, Ysolde. I found one of them empty.'],
      ['ysolde', 'Then we save the one we have. You were with him at the end. Say his words aloud, so someone else knows them if you fall.'],
      ['garran', '"Do not let the Crown return to the capital." Not the heir. The Crown. He was afraid of it.'],
      ['rhosk', 'There! The old knight! Close the streets!'],
      ['garran', 'Ride for the pier. Ysolde, hold the street behind me. Whatever happens tonight, the ship sails with her on it.'],
    ],
    win: [
      [null, 'The ship slipped out beneath the burning chain. Sir Garran Vale never served another king.'],
      ['garran', 'North, then. To a march at the edge of the maps, where nobody asks a child\'s name. Hollowmarch.'],
      [null, 'Twelve years pass. With no king, lords forge crowns from melted coin and call themselves kings. And over Avarre the King\'s Star is coming back, as the old songs say it does, once in a hundred and nine years. The College has been counting the nights.'],
    ],
    lose: [[null, 'The pier burns. The last of Aldren\'s line is lost in Saltmere, and Avarre never learns her name. (Try again: Garran must reach the ship.)']],
  },
  {
    act: 1,
    id: 'smoke',
    foeLevel: 2,
    title: 'Chapter 1 · Smoke over Hollowmarch',
    place: 'The Twin Fords of Hollowmarch, year 12 of the Interregnum',
    map: 'ford',
    rules: { seize: 2, commander: true, economy: false, turnLimit: 20 },
    scenario: {
      visits: [
        { at: [1, 1], ev: { event: 'The Counterfeit Crowns', source: 'A Hollowmarch miller' }, title: 'The mill-keeper\'s hut', item: 'vulnerary', text: '"They took the flour and called it the crown tax. I asked them whose crown. The big one laughed and said, whoever pays best this year."' },
        { at: [12, 8], title: 'The burnt chapel', item: 'armorslayer', text: 'Behind the altar is a blade with a heavy, chisel-tipped point. Brother Ansel\'s note is tied to the hilt: "For armour. Not for people. Mostly."' },
      ],
      // a cautious company can't stall the fords (docs/ACT_I_REVIEW_6.md, weakness 3): on the fourteenth turn Odo loses
      // patience and comes down from the fort himself, as Garran said he would: "let them come across to us"
      shifts: [{ id: 'odo', turn: 14, side: 'red', tiles: [], rouse: ['Odo Brask'], note: 'Odo Brask loses patience. He comes down from the fort to finish it himself!' }],
    },
    goal: 'Defeat Odo Brask, or hold his fort through a whole enemy phase. Wren commands: if Wren falls, Hollowmarch falls. Whoever stands in the fords is easier to hit: let them come across to you. Odo himself comes down on the fourteenth turn.',
    blue: [WREN, GARRAN, MAUD, MILITIA('rider', 'Tobin the Drover', ['lance']), MILITIA('arcanist', 'Old Nan Ebbe', ['tome']), ANSEL],
    red: [
      { ...who('odo'), items: ['axe', 'handaxe'], boost: { hp: 4, str: 1, def: 1 }, stay: true, boss: true, quote: 'Twelve years I\'ve collected taxes for crowns that don\'t exist. What\'s one more village on the bill?' },
      { cls: 'warden', look: 'pennant' },
      { cls: 'archer', look: 'pennant' },
      { cls: 'duelist', look: 'pennant' },
      { cls: 'rider', look: 'pennant' },
      { cls: 'reaver', look: 'pennant' },
    ],
    intro: [
      [null, 'Hollowmarch, a border march of Avarre. Year 12 of the Interregnum. The King\'s Star is bright enough now to see by day.'],
      ['wren', 'Garran! Smoke on the east bank. That\'s the mill.'],
      ['garran', 'Grey pennants. I\'d know that rag anywhere.'],
      ['maud', 'Odo Brask\'s company. They\'ve been collecting the crown tax up and down the march. For whose crown, they never say.'],
      ['wren', 'Then they\'re done collecting. Ansel, stay behind the shields. Maud, take the high bank. Tobin, Nan, with me.'],
      ['garran', '(quietly) She gives orders the way her father did.'],
      ['wren', 'What?'],
      ['garran', "Nothing. Mind the fords: the current takes your footing. Let them come across to us; nobody fights well in wet boots. And Wren, you lead. If you fall, we all do."],
      ['odo', 'A girl with a sword and an old man with a lance! Burn the rest of it, lads.'],
    ],
    win: [
      ['odo', 'The tax... goes south. To Greywater. Lord Vantry pays in new coin. Shiny. Too shiny...'],
      ['garran', 'New coin. Stamped with a crown nobody has worn in twelve years.'],
      ['wren', 'Greywater is three days south. If Vantry is paying men to burn Hollowmarch, he answers for it.'],
      ['garran', 'Wren. There is something I should have told you a long time ago.'],
      ['wren', 'Then tell me on the road.'],
    ],
    lose: [[null, 'Hollowmarch burns to the waterline. (Try again: keep Wren alive, and remember the fords slow everyone who wades them.)']],
  },
  {
    act: 1,
    id: 'greywater',
    foeLevel: 3,
    title: 'Chapter 2 · The False Crown of Greywater',
    place: 'Greywater Castle, on the southern road',
    map: 'greywater',
    rules: { seize: 2, commander: true, economy: false, turnLimit: 24 },
    scenario: {
      visits: [
        { at: [9, 11], ev: { event: 'The Counterfeit Crowns', source: 'A Greywater tenant' }, title: 'A tenant farm', item: 'vulnerary', text: '"He taxes us in old coin and pays his soldiers in new. Where does the old coin go? Into the furnace, they say. Into his head."' },
        { at: [5, 3], title: 'The miller\'s widow', item: 'armorslayer', text: '"My husband was a Warden of the old Guard. He kept this for men in iron who forget their oaths. Greywater is full of them."' },
        { at: [16, 15], title: 'A Lamp safehouse', item: 'gale', text: 'A lamp burns in the window: the College of Nine Lamps\' sign. Inside, someone has left a tome and a note in Tamsin\'s hand: "Gale beats Thunder. Ember beats Gale. Thunder beats Ember. Don\'t forget again."' },
        { at: [24, 15], ev: { event: 'The Night of Saltmere', source: 'Fishers at Greywater point' }, title: 'A fishers\' hamlet', item: 'horseslayer', text: '"A Veyrian ship anchored off the point last week. Violet sails. They were asking after a girl of seventeen with a silver mark on her left hand."' },
      ],
    },
    goal: 'Fell Lord Mercer Vantry, or hold his castle keep through a whole enemy phase. The garrison keeps to its posts until you come close. Within 2 tiles of Vantry his soldiers are paid, and fight harder (a coin over their heads).',
    blue: [
      WREN,
      MILITIA('rider', 'Tobin the Drover', ['lance', 'javelin']),
      GARRAN,
      TAMSIN,
      MILITIA('warden', 'Hollow Shield', ['lance']),
      MAUD,
      MILITIA('archer', 'Lamp Warden Ree', ['bow']),
      MILITIA('arcanist', 'Old Nan Ebbe', ['tome']),
      ANSEL,
      CORLIS,
    ],
    red: [
      // pays: 2 (engine.js isPaid): his soldiers within 2 tiles of him fight harder, for his melted coin
      { ...who('vantry'), items: ['gilded', 'vulnerary'], boost: { hp: 6, def: 2, skl: 3 }, boss: true, pays: 2, quote: 'Feel the weight of it! Twelve years of walls held and roads kept. That is what a crown weighs.' },
      { cls: 'warden', look: 'vantry' },
      { cls: 'archer', look: 'vantry' },
      { cls: 'archer', look: 'vantry' },
      { cls: 'arcanist', look: 'vantry', items: ['thunder'] },
      { cls: 'reaver', look: 'vantry' },
      { cls: 'reaver', look: 'vantry' },
      { cls: 'rider', look: 'vantry' },
      { cls: 'duelist', look: 'vantry' },
      { cls: 'mender', look: 'vantry' },
      { cls: 'arcanist', look: 'vantry' },
      { cls: 'archer', look: 'vantry' },
    ],
    intro: [
      [null, 'Greywater, on the southern road. Its lord calls himself King of Avarre, and wears a crown to prove it.'],
      // docs/screenplay, Act I scene 13: Vantry wants something from her, a debt he knows how to settle
      [null, "Under Vantry's wall, in range of his archers, a woman in a College coat is copying a stone into a book."],
      ['tamsin', "Tamsin Hale, Third Lamp of the College. You're in my light."],
      ['wren', 'What are you copying?'],
      ['tamsin', 'His title. He has spelt Avarre with one R.'],
      ['tamsin', "His crown is melted coin. The old kings' faces are still stamped inside it."],
      ['tamsin', 'The true one has been gone since the night Aldren died.'],
      [null, 'A big man in a grey scarf has been standing off from the company. He takes the scarf off before he speaks.'],
      ['corlis', "I rode with Brask's Pennants till the mill. I'm done burning villages."],
      ['corlis', "My axe is yours, if you'll have a turncoat."],
      ['wren', 'Fight beside us today, and you\'re not a turncoat. You\'re from Hollowmarch.'],
      [null, 'On the gatehouse, under an awning that keeps the rain off the gilt: Lord Mercer Vantry, and a clerk with a book.'],
      ['wren', 'The fords burned. Odo Brask said the tax went to you.'],
      ['vantry', 'It did. It is entered.'],
      ['vantry', 'What my collectors do on the road is the reason the road wants a king.'],
      ['vantry', 'That is all a crown is, girl: somebody who can be held to a promise.'],
      ['wren', "Then I'm holding you to the mill."],
      ['vantry', 'Send me the bill for it. I pay what I owe. Ask any man on this wall.'],
      [null, 'The men on the wall look paid.'],
      ['wren', "It isn't a bill."],
      [null, 'Vantry looks at his clerk. The clerk has nothing to write.'],
      ['vantry', 'Then I cannot help you.'],
      ['tamsin', '(quietly) He believes it. That is the trouble with the good forgeries.'],
      ['wren', 'How do you know a king when he isn\'t wearing a crown?'],
      ['tamsin', 'Today, let\'s settle an easier one: how to tell when a crown has no king.'],
    ],
    win: [
      [null, 'Vantry\'s crown splits on the flagstones. On its inner face, six kings stare up, stamped in silver.'],
      // docs/screenplay, Act I scene 14: his last word, and the toll board the player finds later (march.js checkpoint)
      [null, 'Vantry is on one knee beside it. He weighs the nearer half in his hand, like a man short-changed.'],
      ['vantry', 'I kept the roads.'],
      ['maud', 'Four for a coffin.'],
      [null, 'He looks at her. He does not know what she means. He set a great many tolls.'],
      ['vantry', 'Somebody has to pay for a road.'],
      [null, 'Nobody answers him.'],
      ['tamsin', 'There. Coins hammered into a circle, and a man standing inside it.'],
      ['wren', 'Then what does the real one do, that someone stole it the night the king died?'],
      ['tamsin', 'The real crown isn\'t a crown. It\'s a key. Beneath the capital lies the Throne Below, a mechanism older than Avarre. When the King\'s Star stands overhead, whoever sits in it wearing the regalia... The records stop there. Every copy. The pages are torn out.'],
      // docs/screenplay, Act I scene 6: the confession gets the hall to itself, and the word "father" waits for the spring
      [null, 'Tamsin goes to find something to write on. The company goes with her, into the yard, to count who is hurt.'],
      [null, 'Garran stays. Wren stays because he did. The two halves of the crown lie where they fell.'],
      ['garran', 'The king said one thing to me, the night he died. "Do not let the Crown return to the capital."'],
      ['wren', 'Tamsin will want that written down.'],
      ['garran', 'He gave me something else to carry. Out of Saltmere.'],
      [null, 'He stops where he has always stopped. Wren does not help him.'],
      ['garran', 'The child I carried out of Saltmere was you.'],
      ['wren', 'I know.'],
      [null, 'He had the next sentence ready, and the one after. Neither of them fits now.'],
      ['garran', 'Since when?'],
      ['wren', 'Since I was ten.'],
      ['garran', 'You never said.'],
      ['wren', 'Neither did you.'],
      ['garran', "There's a thing you don't know. There were two cradles."],
      [null, 'This she did not know. For the first time today she has no face ready.'],
      ['herald', 'Riders! Violet banners on the vale road! Veyr has crossed the border!'],
    ],
    lose: [[null, 'Greywater\'s gate holds, and the false king is crowned again at dawn. (Try again: the slayer blades in the villages make short work of his Wardens, and his soldiers are only paid while they stand near him.)']],
  },
  {
    act: 1,
    id: 'crownfall',
    foeLevel: 5,
    title: 'Chapter 3 · Crownfall',
    place: 'Crownfall Vale, on the old border with Veyr',
    map: 'crownfall',
    rules: { seize: 2, commander: true, economy: true, turnLimit: 14 },
    scenario: {
      seizers: ['red'],
      anySeize: ['red'],
      gold: { red: 900 }, // Veyr's war chest
      // and the flanking columns, coming over the passes while the vanguard holds your eyes
      reinforce: [
        { turn: 5, side: 'red', at: [8, 0], note: 'Veyrian riders crest the north pass!', units: [{ cls: 'rider', look: 'veyr' }, { cls: 'rider', look: 'veyr', items: ['lance', 'javelin'] }] },
        { turn: 6, side: 'red', at: [0, 12], note: 'A column of Veyrian foot comes up the west road!', units: [{ cls: 'warden', look: 'veyr' }, { cls: 'reaver', look: 'veyr' }, { cls: 'archer', look: 'veyr' }, { cls: 'arcanist', look: 'veyr', items: ['gale'] }] },
        { turn: 9, side: 'red', at: [8, 0], note: 'More riders on the north pass!', units: [{ cls: 'rider', look: 'veyr' }, { cls: 'rider', look: 'veyr' }, { cls: 'reaver', look: 'veyr', extra: ['handaxe'] }] },
        { turn: 11, side: 'red', at: [0, 12], note: 'The last Veyrian reserve marches in from the west!', units: [{ cls: 'warden', look: 'veyr', extra: ['javelin'] }, { cls: 'archer', look: 'veyr' }] },
      ],
      timeWin: 'blue',
      visits: [
        { at: [8, 1], title: 'Border shepherds', item: 'vulnerary', text: '"Veyrians? They paid for every sheep they took. Paid in good coin, too. That\'s what frightens me."' },
        { at: [6, 8], title: 'The old watch house', item: 'killing', text: 'An old blade hangs above the hearth, wicked and thin. The watch-sergeant\'s widow nods at it: "Take it. It wants using."' },
        { at: [22, 2], ev: { event: 'Veyr', source: 'A Veyrian deserter' }, title: 'A Veyrian deserter', item: 'thunder', text: '"The princess isn\'t like the others. She hangs her own soldiers if they loot. The Chancellor hates her for it, and he\'s the one who wants your Throne."' },
        { at: [27, 7], ev: { event: 'The Star Shrines', source: 'A hilltop shrine at Crownfall' }, title: 'A hilltop shrine', item: 'elixir', text: 'Someone has carved a star over the door, the same kind of star as on the harbour shrine at Saltmere. Garran goes very quiet.' },
      ],
    },
    goal: 'Hold out until the King\'s Star sets (survive 14 turns), or fell Princess Seraphine. If any Veyrian holds your castle through a whole phase, the vale is lost. Veyr will send columns over the passes; villages pay for your own reinforcements.',
    blue: [
      WREN, GARRAN, TAMSIN, MAUD, MILITIA('arcanist', 'Old Nan Ebbe', ['tome']),
      MILITIA('rider', 'Tobin the Drover', ['lance', 'javelin']), CORLIS, ANSEL,
    ],
    red: [
      { ...who('seraphine'), items: ['thunder', 'tome', 'elixir'], boost: { hp: 8, mag: 2, skl: 3, spd: 2, res: 2 }, stay: true, boss: true, quote: 'I was raised to believe I was the only one. Don\'t make me wrong.' },
      { cls: 'duelist', look: 'veyr', name: 'Veyrian Blade', extra: ['killing'], boost: { hp: 2, str: 1 } },
      { cls: 'reaver', look: 'veyr', extra: ['handaxe'], boost: { hp: 2, str: 1 } },
      { cls: 'archer', look: 'veyr', boost: { str: 1, skl: 2 } },
      { cls: 'archer', look: 'veyr', boost: { str: 1, skl: 2 } },
      { cls: 'arcanist', look: 'veyr', items: ['gale', 'tome'], boost: { mag: 1 } },
      { cls: 'rider', look: 'veyr', boost: { hp: 2, str: 1 } },
      { cls: 'rider', look: 'veyr', items: ['lance', 'javelin'], boost: { hp: 2, str: 1 } },
      { cls: 'warden', look: 'veyr', extra: ['javelin'], boost: { hp: 2 } },
      { cls: 'mender', look: 'veyr', extra: ['vulnerary'] },
    ],
    intro: [
      [null, 'Crownfall Vale, the old border between Avarre and Veyr. The King\'s Star is bright enough now to cast shadows at noon.'],
      ['seraphine', 'Avarrans. Lay down your arms. Veyr has come to keep the Throne Below out of the hands of fools, and there are so many fools in Avarre now.'],
      ['wren', 'You\'re the princess. Seraphine.'],
      ['seraphine', 'And you are the one the march folk call Wren. A commander with no crown, leading farmers. I\'ve heard about you.'],
      ['tamsin', 'Wren... look at her left hand.'],
      [null, 'A silver mark, the same as the one on Wren\'s.'],
      ['seraphine', 'Whatever you think you see, don\'t. Hold the vale if you can.'],
      ['garran', 'We hold until the Star sets. Their mages draw on its light; when it goes down, they\'ll turn for home. Hold the villages, Wren. They\'ll pay for every soldier we can muster.'],
    ],
    win: [
      ['seraphine', 'Enough! Fall back! ...Wren. When the Star stands overhead, the Throne Below wakes, whether anyone sits in it or not. My father\'s Chancellor means to put me in it.'],
      ['wren', 'And what happens to whoever sits in it?'],
      ['seraphine', 'Find the regalia before he does, sister. Or before I must.'],
      [null, 'The vanguard withdraws under violet banners. Above the vale, the King\'s Star burns, a little closer every night.'],
      ['garran', 'Two cradles.'],
      ['wren', 'And one crown. Garran, we\'re going to the capital.'],
      ['garran', 'The one place he told me never to take it.'],
      [null, 'End of Act I. Act II, The Throne Below, is still to be written.'],
    ],
    lose: [[null, 'Veyrian banners rise over the vale, and the road to the capital lies open. (Try again: hold the castle, take the villages, and spend the gold.)']],
  },
  // ================================================================ ACT II
  {
    act: 2,
    id: 'hollowwood',
    foeLevel: 8,
    title: 'Chapter 4 · The Forty-Seventh Village',
    place: 'The Hollowwood, a forest that is on no map',
    map: 'hollowwood',
    // Act II's first region (docs/ACT_II_PLAN.md): a defence against fire. The Ashen Hand fire the wood behind them and
    // torch the houses they reach; the fire comes west a tile a turn. The company holds until it burns out, or fells the
    // torch-captain on the road behind it. The second problem: the counters, who won't leave the counting-house for
    // anyone but the one with the mark, or one of their own (game.js hollowwood adds the finds from the village).
    rules: { seize: 2, commander: true, economy: false, turnLimit: 10 },
    scenario: {
      foeGrowth: 6, // a season of war on from Crownfall: the Ashen Hand are veterans (engine.js fromSpec)
      raze: 2, // the torch-bearers burn the houses they stop at from the second turn; a torched house spreads the fire
      timeWin: 'blue', // hold the village until the wood has burned itself out
      // burnsOn: felling the torch-captain doesn't put the fire out (engine.js burnOut): it burns on to turn 10 regardless
      fire: { turn: 1, at: HW_FIRE, burn: 2, dmg: 5, burnsOn: true, note: 'The Ashen Hand fire the wood behind them. The fire comes west through the trees, a tile a turn: nothing burns past open ground or water.' },
      // the battle is lost if nobody comes out of anywhere: every house, and the counting-house, burned with its people in it
      village: { titles: ["The weaver's house", "The smith's house", 'A house on the green', "The bee-keeper's house", 'The counting-house'] },
      reinforce: [{ turn: 4, side: 'red', at: [18, 5], note: 'Ashen Hand riders, up the road through the smoke!', units: [{ cls: 'rider', look: 'ashen' }, { cls: 'rider', look: 'ashen', items: ['lance', 'javelin'] }], tag: 'outriders' },
        // the second line: round by the brook-head, behind the village, for whoever thought holding the long-house was enough
        { turn: 5, side: 'red', at: [1, 0], note: 'White coats at the brook-head, behind the village! They came round through the old wood.', units: [{ cls: 'reaver', look: 'ashen' }, { cls: 'duelist', look: 'ashen' }, { cls: 'archer', look: 'ashen' }] }],
      visits: [
        { at: [6, 1], title: "The weaver's house", item: 'vulnerary', cry: true, ev: { event: 'The Forty-Seventh Village', source: 'A Hollow Folk weaver' },
          text: 'The weaver comes out with a loom-shuttle in one hand and a baby in the other, and gives Wren the wrong one. They swap. "There is a salve on the shelf. Take that too. Things are going to want salving."' },
        { at: [10, 3], title: "The smith's house", item: 'handaxe', cry: true, ev: { event: 'The Forty-Seventh Village', source: 'A Hollow Folk smith' },
          text: '"I made these for the timber," says the smith, and hands over a hatchet still warm from the forge. "Today the timber is the trouble. Go on."' },
        { at: [7, 6], title: 'A house on the green', item: 'elixir', cry: true, ev: { event: 'The Forty-Seventh Village', source: 'A Hollow Folk girl' },
          text: 'A girl hands Wren a flask through the door. "Mother said the one with the mark would come when the Star got bright, and would need it more than we do."' },
        { at: [10, 8], title: "The bee-keeper's house", item: 'vulnerary', cry: true, ev: { event: 'The Forty-Seventh Village', source: 'A Hollow Folk bee-keeper' },
          text: 'The bee-keeper has smoked the hives himself, so the bees will sleep through it. "They\'ll wake up somewhere else," he says. "They always have."' },
        { at: [12, 1], title: 'The counting-house', only: ['Wren', 'Rook'], barred: true, errand: true, ev: { event: 'The Forty-Seventh Village', source: 'The counters of the Hollowwood' },
          lost: 'The fire reaches the counting-house. The cords go up all at once.',
          text: 'The counters come out with the cords over their shoulders, every knot of them. "We count what we have," the eldest says to Wren. "Not what we are owed. And never the answers. Our grandmothers stopped counting those, the year the others handed theirs over."' },
        { at: [4, 4], title: 'The star shrine', ev: { event: 'The Star Shrines', source: 'A shrine in the Hollowwood' },
          text: 'A star carved over a low door, like the ones at Saltmere and Crownfall. Inside, scratched into the stone in an old hand: THE THRONE DOES NOT CROWN. IT ASKS. Under it, in a newer hand: WE DID NOT.' },
      ],
    },
    goal: 'Hold the village until the wood burns out (the end of turn 10), or fell the torch-captain on the road behind the fire: the fire he lit burns on without him. If every house burns with nobody brought out of it, the village is lost, and the battle with it. The fire comes west a tile a turn and stops at open ground and water: whoever stands in it is scorched. Reach the houses before the torches or the fire do. The counters in the counting-house will come out only for Wren or Rook. Rook walks the wood as if it were a road, and knows the ways under the fire.',
    blue: [WREN2, ROOK, GARRAN2, TAMSIN2, MAUD2, ANSEL2, CORLIS2, MILITIA('rider', 'Tobin the Drover', ['lance', 'javelin'])],
    red: [
      { ...who('torchCaptain'), items: ['axe', 'handaxe', 'vulnerary'], boost: { hp: 8, str: 2, skl: 3, def: 3 }, stay: true, boss: true, quote: 'The Inquisitor wants the wood clean. Clean is what fire does.' },
      { cls: 'warden', look: 'ashen', stay: true, boost: { hp: 4, def: 2 } }, // the road behind the fire is one tile wide, and he stands in it
      { cls: 'reaver', look: 'ashen', extra: ['handaxe'] },
      { cls: 'archer', look: 'ashen' },
      { cls: 'reaver', look: 'ashen' },
      { cls: 'duelist', look: 'ashen' },
      { cls: 'archer', look: 'ashen' },
      { cls: 'arcanist', look: 'ashen', items: ['tome'] },
      { cls: 'reaver', look: 'ashen' },
      { cls: 'duelist', look: 'ashen' },
    ],
    intro: [
      [null, 'Dawn in the forty-seventh village. Smoke over the eastern trees, and a bell ringing in the counting-house.'],
      ['rook', 'They came in the night by the old road. White coats. They walk in a line through the wood with torches, and they burn the wood behind them as they go.'],
      [null, 'On the road, a man in a white coat with a book under his arm: Inquisitor Calder of the Church.'],
      ['calder', 'Every house. Every cord. This place was never on the census: it will not be missed off it.'],
      [null, 'He turns his horse and rides east, out of the smoke. He does not stay to watch.'],
      ['ansel', 'I was taught by men in that coat.'],
      ['rook', 'The counters won\'t leave their houses. The white coats might come for the one with the mark. Or for me.'],
      ['wren', 'Then we hold the brook, and we get them out, and we don\'t let the fire choose for us.'],
    ],
    win: [
      ['rook', 'It\'s out. It went as far as the open ground and no further.'],
      [null, 'The Hollow Folk come back across the brook in a long line, carrying what they carried out. The elders come last.'],
    ],
    rewards: [{ to: 'Wren', item: 'ring' }],
    lose: [[null, 'The forty-seventh village burns, and its count with it. (Try again: hold the brook, reach the houses before the torches do, and send Rook where the fire is.)']],
  },
  {
    // Rook's battle (docs/ACT_II_PLAN.md, the recruit's battle; the second half of the Hollowwood's identity: evacuate).
    // The Hollow Folk who came out of the village go west through the old wood to the summer steadings, with the Ashen
    // Hand's second column behind and the wood fired from the north. Only Rook knows the ways; the company opens them by
    // following. Who walks out depends on who came out of the village (hollowfolk.js wayDress adds them, as escort.units).
    title: 'Chapter 5 · The Way Under the Leaves',
    id: 'hollowway',
    foeLevel: 8, // it had none, so its foes were level 1: worth little, and outside the curve (engine.js FOE)
    place: 'The old wood, west of the forty-seventh village',
    map: 'hollowway',
    rules: { seize: 0, commander: true, economy: false, turnLimit: 12 },
    scenario: {
      foeGrowth: 3, // the second column: hunters sent after stragglers, not the torch-captain's veterans
      leaderless: ['red'], // hunters in the wood, not an army: felling one ends nothing
      // Rook may fall (in casual, to come back after): the ways not yet opened then stay shut, and the wood is only a wood
      fire: { turn: 2, at: WAY_FIRE, burn: 2, dmg: 4, note: 'Smoke along the north of the wood. They have fired it from the ridge, and the wind is bringing it down across the way.' },
      escort: { at: WAY_FOLK, exit: WAY_EXIT, units: [] },
      ways: WAYS.map((tiles, k) => ({ id: `way${k + 1}`, by: 'Rook', tiles, r: 2,
        note: ['Rook turns off the road into the trees, and there is a path there: deer-trodden, under the leaves, where nobody would look.',
          'Another way opens where Rook goes, straight through the holly to the old bridge.',
          'Over the bridge Rook finds the last way, running west under the yews to the steadings path.'][k] })),
      reinforce: [
        { turn: 4, side: 'red', at: [19, 4], note: 'Ashen Hand riders, out of the village behind you!', units: [{ cls: 'rider', look: 'ashen' }, { cls: 'rider', look: 'ashen', items: ['lance', 'javelin'] }] },
        { turn: 5, side: 'red', at: [1, 8], note: 'White coats in the south wood, cutting across to the steadings path!', units: [{ cls: 'reaver', look: 'ashen' }, { cls: 'duelist', look: 'ashen' }] },
        { turn: 6, side: 'red', at: [19, 5], note: 'The second column comes through the village, on foot and in no hurry.', units: [{ cls: 'warden', look: 'ashen' }, { cls: 'reaver', look: 'ashen' }, { cls: 'archer', look: 'ashen' }] },
      ],
      visits: [],
    },
    goal: 'Take the Hollow Folk west through the wood to the steadings path (the west edge of the wood). Move them yourself; they carry no weapons, and the Ashen Hand will go for them. Only Rook knows the ways: where Rook goes near, a path opens that anyone can walk, and that will not burn. The wood is fired from the north on turn 2 and burns south a tile a turn. If Rook falls, the ways not yet opened stay shut. Wren must live. Won when the last of the Folk is out of the wood; lost if none get out.',
    blue: [WREN2, ROOK, GARRAN2, TAMSIN2, MAUD2, ANSEL2, CORLIS2, MILITIA('rider', 'Tobin the Drover', ['lance', 'javelin'])],
    red: [
      { cls: 'archer', look: 'ashen' },
      { cls: 'reaver', look: 'ashen' },
      { cls: 'duelist', look: 'ashen' },
      { cls: 'reaver', look: 'ashen', extra: ['handaxe'] },
      { cls: 'archer', look: 'ashen' },
    ],
    intro: [
      [null, 'Noon, and smoke still hangs over the forty-seventh village. A boy comes running down the east road: more white coats, on foot this time, and the Inquisitor with them.'],
      ['rook', 'We don\'t stay to be counted twice. The summer steadings are west, three days in. There\'s a way.'],
      ['wren', 'Through that? It\'s all holly and yew.'],
      ['rook', 'That\'s why nobody follows us through it. Stay close to me and I\'ll find the way.'],
      [null, 'The Hollow Folk shoulder what they carried out of the fire, and wait for the company to go first.'],
    ],
    win: [
      ['rook', 'That\'s the steadings path. They won\'t follow us down it.'],
    ],
    lose: [[null, 'The wood closes behind the company, and the Hollow Folk are not with them. (Try again: keep Rook ahead, so the ways open, and keep the company between the Folk and the white coats.)']],
  },
  {
    // Avel (docs/ACT_II_PLAN.md; the template in DIRECTION.md): preservation under time. The Ashen Hand fire the
    // College's newer halls, which hold the five accounts of the first burning; the fire comes west through twenty years
    // of birch, a tile a turn, and torch-bearers burn the halls they reach. The old stone never burns. The second problem:
    // which accounts the company carries out (each is leverage for the capital: game.js, charter.js outcome()).
    // charter.js dress() adds what the ruins gave: the cistern, the officers' truce, the guides, Bain's ledgers.
    act: 2,
    id: 'avel',
    foeLevel: 9,
    title: 'Avel · Sanctuary',
    place: 'The ruins of Avel, the city of scholars',
    map: 'avel',
    mood: 'dusk',
    rules: { seize: 0, commander: true, economy: false, turnLimit: 12 },
    scenario: {
      foeGrowth: 6,
      raze: 2, // the torch-bearers burn the halls they stop at from the second turn; a torched hall spreads the fire
      timeWin: 'blue', // hold the ruins until the fire has burned out (the end of turn 12), or fell the Inquisitor
      fire: { turn: 2, at: avel.fire.line, burn: 2, dmg: 5, burnsOn: true, note: 'The Ashen Hand fire the birch behind the halls. It comes west a tile a turn: the old stone will not burn.' },
      reinforce: [
        { turn: 4, side: 'red', at: avel.gates.northWest, tag: 'guides', note: 'Torch-bearers at the north-west gate, behind you! Someone showed them the old way in.', units: [{ cls: 'duelist', look: 'ashen' }, { cls: 'reaver', look: 'ashen' }] },
        { turn: 4, side: 'red', at: avel.gates.southWest, tag: 'guides', units: [{ cls: 'duelist', look: 'ashen' }, { cls: 'archer', look: 'ashen' }] },
        { turn: 6, side: 'red', at: avel.gates.eastRoad, tag: 'riders', note: 'Ashen Hand riders, up the east road past the stair-house!', units: [{ cls: 'rider', look: 'ashen' }, { cls: 'rider', look: 'ashen', items: ['lance', 'javelin'] }] },
      ],
      visits: [
        { at: avel.places.greatHall.account, title: 'The Royal Chronicle', item: 'vulnerary', ev: { event: 'The Burning of Avel', source: 'The Royal Chronicle' }, lost: 'The crown\'s hall goes up. The Royal Chronicle burns with it, twice now.',
          text: '"King Aldren III, finding Avel consumed by a corruption that spread from its lower archives, did in mercy cleanse it with fire."' },
        { at: avel.places.library.account, title: 'The Starward Scripture', item: 'vulnerary', ev: { event: 'The Burning of Avel', source: 'The Church of the Star' }, lost: 'The chapel-library catches. The Scripture\'s account of the fire is lost to fire.',
          text: '"Avel turned its eyes from the Star and studied what lay beneath it. The Star withdrew its light, and the city burned."' },
        { at: avel.places.veyrianHall.account, title: 'A Veyrian history', item: 'elixir', ev: { event: 'The Burning of Avel', source: 'A Veyrian historian' }, lost: 'The Veyrian hall burns. Nobody on this side of the border will miss the book.',
          text: '"The Avarran king could not abide a city that treated with nine kingdoms as an equal. Aldren burned it and called it medicine."' },
        { at: avel.places.eastHall.account, title: 'A survivor\'s letter', item: 'shortbow', ev: { event: 'The Burning of Avel', source: 'A survivor' }, lost: 'The east hall goes up with the survivor\'s letter in it. Whoever she was, she is unwitnessed again.',
          text: '"The gates were barred before the fires began. From the outside. The king\'s men stood on the walls and did not throw water. They were weeping."' },
        { at: avel.places.northLamp.at, title: 'The scorch lines', only: ['Tamsin Hale'], ev: { event: 'The Burning of Avel', source: 'The ruins themselves' },
          text: 'Tamsin kneels by the scorch lines. "The new halls burned to the ground. The old stone hasn\'t a mark. Fire doesn\'t choose. Someone did."' },
        { at: avel.places.southLamp.at, title: 'The south lamp-plinth', item: 'elixir', text: 'A College lamp on its plinth, cold. Somebody has trimmed its wick anyway. In the niche below: a flask, and a note: FOR WHOEVER COMES.' },
      ],
    },
    goal: 'Carry out what the halls hold before they burn: stop a unit in a hall. The fire comes west a tile a turn; torch-bearers burn any hall they stand in. Tamsin can read the scorch lines on the old floor. Hold until the fire burns out (the end of turn 12), or fell Inquisitor Calder on the stair-house. Wren must live.',
    blue: [WREN2, GARRAN2, TAMSIN2, MAUD2, ANSEL2, CORLIS2, ROOK],
    red: [
      { ...who('calder'), items: ['thunder', 'tome', 'vulnerary'], boost: { hp: 8, mag: 3, skl: 3, res: 2 }, stay: true, boss: true, quote: 'Five stories of one fire. By tonight there will be none, and the crown\'s will be the only one anyone remembers.' },
      { cls: 'duelist', look: 'ashen' },
      { cls: 'reaver', look: 'ashen' },
      { cls: 'reaver', look: 'ashen' },
      { cls: 'archer', look: 'ashen' },
      { cls: 'warden', look: 'ashen' },
      { ...who('paymaster'), items: ['sword', 'vulnerary'], boost: { hp: 3, skl: 2 } },
      { cls: 'duelist', look: 'ashen' },
      { cls: 'arcanist', look: 'ashen', items: ['gale'] },
      { cls: 'archer', look: 'ashen' },
    ],
    intro: [
      [null, 'Avel, the city of scholars. Its charter forbade any blade inside its walls. King Aldren III burned it twenty years ago.'],
      [null, 'The College rebuilt in the ruins, in timber. Tonight there is smoke over the east halls, and white coats on the stair-house steps.'],
      ['calder', 'The company from the march. You\'ve come for the stories. They are about to become ash, and then there will only be one.'],
      ['tamsin', 'Five accounts of the burning: four in the halls, one in the stone itself. Wren, we can\'t lose them all.'],
      ['wren', 'Then we carry out what we can reach. Move.'],
    ],
    win: [
      [null, 'The fire burns down to the old stone and stops there, as it did twenty years ago.'],
      ['garran', 'I knew Aldren thirty years. He wept for days after Avel. I always thought it was grief.'],
    ],
    rewards: [],
    lose: [[null, 'The company falls back down the Avel road, and behind it the College burns. (Try again: send someone to each hall you mean to save before the fire reaches it, and keep the torch-bearers out of the rest.)']],
  },
  {
    // The lamp-keeper's battle (the recruit's battle): the next night, on the same ground, in the dark (fog). The Ashen
    // Hand come back for Merrin Lisle, who knows the stair-house door. Only he can light the College's lamps; light all
    // of them and the charter's signal is up, and the officers who still meet under it come out for the company (win:
    // 'kindle'). If he falls, hold until dawn. charter.js lampsDress() starts it from the first battle.
    act: 2,
    id: 'lamps',
    foeLevel: 9,
    title: 'Avel · The Nine Lamps',
    place: 'The ruins of Avel, the next night',
    map: 'lamps',
    mood: 'night',
    rules: { seize: 0, commander: true, economy: false, turnLimit: 14 }, // M1.5: was 12, with dawn a win; now dawn is a loss, so the night is longer
    scenario: {
      foeGrowth: 3, fog: true, leaderless: ['red'], // no captain tonight: hunters in the dark. M1.5: dawn no longer wins it (timeWin was 'blue'): unlit at dawn, the signal is missed
      waves: true, // the dark keeps sending them until the lamps are lit: killing what's in front of you is never the end of it
      // M1.5 "divided attention": the plinth lamps take anyone's taper, the great lamp only Merrin's; two people hide in
      // the halls on a clock; the dark comes in pairs, off the west road and (from turn 5) over the east terraces. Merrin
      // is the only one left who knows the stair-house door, so he has to live: the company can't all walk with him.
      protect: ['Master Merrin Lisle'],
      reinforce: [2, 3, 4, 5, 6, 7, 8, 9, 10].map((turn, k) => ({ turn, side: 'red', tag: 'dark', at: turn >= 5 && k % 2 ? avel.gates.terraces : [avel.gates.northWest, avel.gates.southWest][k % 2],
        ...(k ? {} : { note: 'White coats out of the dark on the west road. They will keep coming until the College is lit.' }),
        ...(turn === 5 ? { note: 'More of them, over the east terraces now.' } : {}),
        units: [{ cls: ['duelist', 'reaver', 'archer', 'rider'][k % 4], look: 'ashen' }, { cls: ['reaver', 'archer', 'duelist', 'duelist'][k % 4], look: 'ashen' }] })),
      visits: [
        ...avel.LAMP_POSTS.map((at, k) => ({ at, title: ['The north lamp', 'The south lamp', 'The stair-house lamp'][k], kindle: true, ...(k === 2 ? { only: ['Master Merrin Lisle'] } : {}),
          text: ['The wick takes the taper. "Six kingdoms gone," Merrin calls across the dark. "We light it anyway."', 'The south lamp catches. Somewhere out in the ruins, somebody who has been hiding in the dark sees it, and stops hiding.', 'The great lamp over the stair-house door. Merrin lights it last, the way he has every night for twenty years.'][k] })),
        { at: avel.places.greatHall.hide, title: 'The north-west hall', item: 'vulnerary', cry: true, until: 5, lost: 'The white coats find the north-west hall first.', text: 'Two copyists under a fallen beam, still holding their pens. "We thought you were them."' },
        { at: avel.places.eastHall.hide, title: 'The south-east hall', item: 'elixir', cry: true, until: 6, lost: 'A torch goes into the south-east hall, and nobody comes out.', text: 'The College\'s old porter, with a lamp he never dared light. He gives you the oil for it.' },
      ],
    },
    goal: 'Light the College\'s three lamps by stopping on each. Anyone can light the two on the plinths; only Merrin Lisle can light the great lamp over the stair-house door. When every lamp is lit, the charter\'s signal is up and the battle is won. Light them before dawn (the end of turn 14), or nobody will see the signal. The hunters come in pairs, from the west and, later, the east. Two people hide in the halls: reach the north-west hall by turn 5 and the south-east hall by turn 6. It is dark, and Merrin\'s lamp shows him to the enemy. Merrin and Wren must live.',
    blue: [WREN2, who('merrin', { items: ['tome', 'vulnerary'], boost: { hp: 12, mag: 2, def: 5, res: 3 }, level: 8, lamp: 2 }), GARRAN2, TAMSIN2, MAUD2, ANSEL2, CORLIS2, ROOK],
    red: [
      { cls: 'duelist', look: 'ashen' },
      { cls: 'reaver', look: 'ashen' },
      { cls: 'reaver', look: 'ashen' },
      { cls: 'archer', look: 'ashen' },
      { cls: 'duelist', look: 'ashen' },
      { cls: 'arcanist', look: 'ashen', items: ['thunder'] },
      { cls: 'archer', look: 'ashen' },
      { cls: 'warden', look: 'ashen' },
    ],
    intro: [
      [null, 'The next night. The halls are ash; the old stone stands. Merrin Lisle sits in the reading room with every lamp out but his own.'],
      ['merrin', 'They\'ll come back for me. I know which stone opens the stair-house. So does nobody else, now.'],
      ['wren', 'Then we\'ll be here when they do.'],
      ['merrin', 'Better: light the College\'s lamps. Lit, they\'re the charter\'s own signal. Some people in these ruins still answer it.'],
    ],
    win: [
      [null, 'The last lamp catches. Out of the dark come officers in two colours, Veyrian and Avarran, with no blades out. The white coats go.'],
      ['merrin', 'Under the charter, a reading room is never dark. I seem to have kept it. I\'d like to keep it somewhere else for a while.'],
    ],
    rewards: [],
    lose: [[null, 'The company falls back to the old stone, and the dark closes over the College. (Try again: send others to the plinths, and keep Merrin\'s guard close; his light shows him to the enemy as well.)']],
  },
  {
    // Thale's exile (docs/ACT_II_PLAN.md, "Thale's exile": an escort under pursuit). The old Lord Chamberlain, who stopped
    // King Aldren in the Throne Below twelve years ago and broke his oath to do it, has kept a ferry nobody uses on the
    // upper Hollow ever since. The Ashen Hand have found him. The company takes him west along the bank road; the hub's
    // finds (exile.js dress) cut the ferry rope, send the riders to the wrong beacon, and put him on his mule.
    id: 'exile',
    foeLevel: 10,
    title: 'The Upper Ferry',
    place: 'The upper Hollow, under the mountains, before dawn',
    map: 'exile',
    mood: 'dusk',
    rules: { seize: 0, commander: true, economy: false, turnLimit: 10 }, // M1.5: was 12
    scenario: {
      foeGrowth: 3, leaderless: ['red'], // hunters sent for one old man, not an army: felling one ends nothing
      escort: { at: [TH.HOUSE], exit: TH.EXIT, carry: true, /* Phase 3 audit: rescue that matters. Whoever lifts him fights at half speed and skill */ units: [{ cls: 'folk', name: 'Oswin Thale', look: 'thale', boost: { hp: 14, def: 4, res: 3, mov: -1 } }],
        outNote: () => 'Thale is off the river road, and into the hills.' },
      // M1.5 "survival and movement": the hunters never stop coming down the mountain path behind the house, so whoever
      // stands and holds is swamped; the riders come up the road ahead early, so the way west has to be opened, not waited for.
      reinforce: [
        { turn: 2, side: 'red', tag: 'ferry', at: TH.LANDING, note: 'The second boat grounds at the landing.', units: [{ cls: 'duelist', look: 'ashen' }, { cls: 'reaver', look: 'ashen' }] },
        ...[2, 3, 4, 5, 6, 7, 8, 9, 10].map((turn, k) => ({ turn, side: 'red', tag: 'hunters', at: TH.PATH,
          ...(k ? {} : { note: 'White coats down the mountain path behind the house. They will keep coming: don\'t wait for them.' }),
          units: [{ cls: ['reaver', 'archer', 'duelist'][k % 3], look: 'ashen' }] })),
        { turn: 3, side: 'red', tag: 'bounty', at: [1, 9], /* Phase 3: was 4 */ note: 'Bounty men out of the alders to the south-west, with his description.', units: [{ cls: 'duelist', look: 'pennant' }, { cls: 'archer', look: 'pennant' }] },
        { turn: 2, side: 'red', tag: 'riders', at: [0, 6], /* M1.5: was 6, then 4, then 3; Phase 3: 2, since a carried Thale gets west sooner (0.96 first try at 3, 0.88 at 2) */ note: 'Riders on the bank road ahead, coming from the west!', units: [{ cls: 'rider', look: 'ashen' }, { cls: 'rider', look: 'ashen', items: ['lance', 'javelin'] }] },
        { turn: 5, side: 'red', tag: 'ferry', at: TH.LANDING, note: 'Another boat at the landing.', units: [{ cls: 'archer', look: 'ashen' }, { cls: 'duelist', look: 'ashen' }] },
      ],
      visits: [],
    },
    goal: 'Take Oswin Thale west along the bank road and off the field (the west edge). He is old and slow, but a rider can carry him (rescue), at half speed and skill while he does, and the Ashen Hand will go for him: if he falls, the battle is lost. Get him out by the end of turn 10. Boats come over at the landing; hunters come down the mountain path behind the house every turn, so holding ground only lets them gather. Riders will come up the road ahead. Wren must live.',
    blue: [WREN2, GARRAN2, TAMSIN2, MAUD2, ANSEL2, CORLIS2, ROOK],
    red: [
      { cls: 'duelist', look: 'ashen' },
      { cls: 'reaver', look: 'ashen' },
      { cls: 'archer', look: 'ashen' },
      { cls: 'duelist', look: 'ashen' },
      { cls: 'reaver', look: 'ashen' },
      { cls: 'archer', look: 'ashen' },
      { cls: 'rider', look: 'ashen' },
    ],
    intro: [
      [null, 'Before dawn at the upper ferry. Torches on the far bank, and a boat already coming over.'],
      ['oswin', 'They have come for me, Sir Garran, not for you. Take the girl home.'],
      ['garran', 'Not without you. You have things to answer for, and I mean to hear them. Walk.'],
      ['wren', 'West along the bank road. Everyone stays between him and the river.'],
    ],
    win: [
      [null, 'The bank road turns south under the hills, and the torches on the river fall behind.'],
    ],
    rewards: [],
    lose: [[null, 'The old man goes down in the bracken by the river road. (Try again: keep the company between Thale and the boats, and don\'t let him walk the road alone.)']],
  },
  {
    // Cassiel (docs/ACT_II_PLAN.md, the template in DIRECTION.md): a battle of money. Every counting house pays whoever
    // holds it, every watch post hires, and most of Bain's soldiers are sellswords with a price. The second problem: the
    // strongroom holds Bain's ledgers and the hoard of Uncrowned Sovereigns, and there's room to carry one out. Ysolde
    // holds the vault gate and won't let anyone past her to anyone else. morna.js dress() adds what the quarter gave.
    title: 'Chapter 6 · The Moneychangers',
    id: 'cassiel',
    foeLevel: 10, // it had none, so its foes were level 1: worth little, and outside the curve (engine.js FOE)
    place: 'Cassiel, Morna\'s great port',
    map: 'cassiel',
    rules: { seize: 2, commander: true, economy: true, turnLimit: 17 }, // M1.5: was 16; careful play ran out the clock at 16, and 18 left it too easy (91-95% first try)
    scenario: {
      foeGrowth: 3, // was 6 when the company reached Cassiel near level 15; with Garran starting promoted it arrives near 9 (DIRECTION.md, M1)
      hireGrowth: 5, hireLevel: 6, hireLook: { blue: 'militia', red: 'morna' }, // Cassiel's sellswords are veterans, whoever pays them
      gold: { blue: 300, red: 500 },
      own: [...CS_COUNTING.map(([x, y]) => [x, y, 'red']), [...HILL_POST, 'red'], [...HARBOUR_POST, 'red']], // Bain holds the town's money and its posts
      visits: [
        { at: LEDGERS, title: "Bain's ledgers", group: 'strongroom', ev: { event: 'The Moneychangers', source: "Magister Bain's ledgers" },
          leaves: 'There is room in the company\'s packs for one thing out of the strongroom. The rest is left to Morna.',
          text: 'Forty years of Bain\'s ledgers, bound in red. Every man in the capital who was ever paid from this vault is in them, and what for. The oldest volume goes back past Bain, past the Interregnum: a century of Morna\'s accounts with no war in it, entered as plainly as a harvest.' },
        { at: HOARD, title: 'The hoard of Uncrowned Sovereigns', group: 'strongroom', ev: { event: 'The Uncrowned King', source: "Magister Bain's strongroom" },
          leaves: 'There is room in the company\'s packs for one thing out of the strongroom. The rest is left to Morna.',
          text: 'Chests of them, full weight, the same nameless king on every one. Bain has been buying them up for twenty years and never spending one. Enough to buy a mercenary company, or two.' },
        { at: [7, 7], title: 'The sailors\' chapel', item: 'vulnerary', ev: { event: 'The Star Shrines', source: 'Morna sailors' },
          text: 'A star over the door, and candles for the drowned. "Sailors steer by the new star now," says the keeper. "It comes every hundred and nine years. The last time, Avarre got a new royal house. The time before, it lost a city."' },
      ],
      reinforce: [
        { turn: 4, side: 'red', at: [19, 8], note: 'More of Bain\'s hired blades, up from the east quay. Paid by the day, and it\'s early yet.', units: [{ cls: 'duelist', look: 'morna', price: 350 }, { cls: 'archer', look: 'morna', price: 300 }], tag: 'quay' },
      ],
    },
    goal: 'Take the vault: hold its strongroom through an enemy phase, or fell Magister Bain. This is a battle of money. Counting houses pay whoever holds them every turn; watch posts hire soldiers. Most of Bain\'s soldiers are sellswords: stand beside one and you can buy them over, if you have the price (the gold is shown at the top). Ysolde holds the vault gate: whoever stands beside her can strike only her. Garran can talk to her once she\'s wounded. In the strongroom there\'s room to carry one thing out: Bain\'s ledgers, or the hoard.',
    blue: [WREN2, GARRAN2, TAMSIN2, MAUD2, ANSEL2, CORLIS2, ROOK, MILITIA('rider', 'Tobin the Drover', ['lance', 'javelin'])],
    red: [
      { ...who('bain'), items: ['lance', 'javelin', 'vulnerary'], boost: { hp: 8, def: 2, res: 4, skl: 3 }, stay: true, boss: true, quote: 'A sceptre is a stick with gold on it. A king is a man with a sceptre. Today, that\'s me.' },
      { ...who('ysoldeR'), items: ['lance', 'javelin'], boost: { hp: 6, def: 2, skl: 3 }, stay: true, holds: true, talk: { by: 'Sir Garran Vale', wounded: true, lines: [
        ['garran', 'Ysolde.'],
        ['ysoldeR', 'Twelve years, Garran. I held the street. I held it until there was no street left.'],
        ['garran', "I didn't look back."],
        ['ysoldeR', 'No. That was the order.'],
        ['ysoldeR', "Morna's ships took the wounded. Morna's vault took my sword. I stand where my sword is."],
        ['ysoldeR', 'It lies next to the thing that came out of Saltmere.'],
        ['garran', 'The sceptre.'],
        ['ysoldeR', "A man sold it here a year after the fire. Grey scarf. A paper with the queen's seal."],
        ['ysoldeR', "I've waited for someone with the right to take it back."],
        ['garran', 'She\'s here. The child. She\'s grown.'],
        ['ysoldeR', '...Then I\'ve waited long enough.'],
      ] } },
      { cls: 'warden', look: 'morna', stay: true }, // Bain's own house guard on the stair: not for sale
      { cls: 'archer', look: 'morna', price: 300 },
      { cls: 'duelist', look: 'morna', price: 350 },
      { cls: 'reaver', look: 'morna', price: 300 },
      { cls: 'archer', look: 'morna', price: 300 },
      { cls: 'rider', look: 'morna', price: 400 },
      { cls: 'arcanist', look: 'morna', price: 400 },
      { cls: 'duelist', look: 'morna', price: 350 },
      { cls: 'reaver', look: 'morna', price: 300 },
      { cls: 'mender', look: 'morna', price: 250 },
    ],
    intro: [
      [null, 'Cassiel, Morna\'s great port, at night. Lanterns on every counting house, and the moon on the harbour.'],
      ['corlis', 'I\'ve been paid in Cassiel. Half the swords in this town are for hire. Watch who\'s paying, not who\'s fighting.'],
      ['garran', 'The sceptre is in the vault on the hill. Morna bought it eleven years ago from a man who didn\'t know what it was.'],
      ['maud', 'Or knew exactly, and needed the money more.'],
      ['bain', 'Avarrans on my quay, and a forest girl wearing a ring she can\'t afford. Everything in my vault was bought and paid for. Everything in Cassiel is. Even you, if the price is right.'],
      ['garran', '...That\'s Ysolde. On the vault gate, in Morna\'s colours.'],
      ['wren', 'Your Ysolde? From Saltmere?'],
      ['garran', 'She held the street behind me. I thought she died holding it. Let me reach her.'],
    ],
    win: [
      [null, 'In the strongroom, in a case lined with Morna velvet, lies a black sceptre cased in old gold.'],
      ['tamsin', 'That gold is older than Avarre\'s mint. Older than Avarre.'],
      ['garran', "A man with the queen's seal sold it here. Only one man carried that seal after she died."],
      ['tamsin', 'The Lord Chamberlain. Oswin Thale.'],
      ['garran', 'He signed the order for my sword. I complained about the grip.'],
    ],
    rewards: [{ to: 'Wren', item: 'sceptre' }],
    lose: [[null, 'Morna keeps what it bought. (Try again: hold the counting houses and the gold comes to you; spend it on Bain\'s own sellswords, and his army becomes yours.)']],
  },
  {
    // Ysolde's battle (the recruit's battle): Veyr's marines come by boat for the sceptre. The company holds the
    // chain-house winch on the mole until the harbour chain is up. Ysolde holds the line: beside her, a foe can strike
    // only her. What was left in the purse after the vault hires the harbour's sellswords (morna.js chainDress).
    title: 'Chapter 7 · The Harbour Chain',
    id: 'harbour',
    foeLevel: 10, // it had none, so its foes were level 1: worth little, and outside the curve (engine.js FOE)
    place: 'Cassiel harbour, the same night',
    map: 'harbour',
    rules: { seize: 0, commander: true, economy: true, turnLimit: 12 },
    scenario: {
      foeGrowth: 3, leaderless: ['red'], timeWin: 'red', // the commodore stays on his flagship: his marines are the battle
      hireGrowth: 5, hireLevel: 6, hireLook: { blue: 'militia', red: 'veyr' },
      gold: { blue: 0, red: 0 },
      winch: { at: WINCH, turns: 3, tag: 'boats', done: 'The great chain comes up out of the harbour with a sound like a bell, and the boats outside it turn back for the flagship.' },
      visits: [],
      // the boats: on the beach and at the west quay steps, both at the company; from turn 5, at the head of the mole too,
      // beside the chain-house, where whoever holds the winch has to hold it
      reinforce: [...[2, 3, 4, 5, 6, 7, 8, 9, 10].map((turn, k) => ({ turn, side: 'red', tag: 'boats', at: STAGES[turn >= 5 && k % 3 === 0 ? 'head' : k % 2 ? 'west' : 'beach'],
        note: { head: 'A boat at the head of the mole, beside the chain-house!', west: 'A boat at the west quay steps, behind you!', beach: 'Another boat runs up on the beach to the east.' }[turn >= 5 && k % 3 === 0 ? 'head' : k % 2 ? 'west' : 'beach'],
        units: k % 3 === 2 ? [{ cls: 'archer', look: 'veyr' }, { cls: 'duelist', look: 'veyr' }] : [{ cls: 'duelist', look: 'veyr' }, { cls: k % 2 ? 'reaver' : 'warden', look: 'veyr' }] })),
        // Phase 3, flying: Veyr's heron scouts come in low over the water, where no boat has to land; the first can be talked down
        { turn: 3, side: 'red', tag: 'herons', at: STAGES.west, note: 'A heron comes in low over the harbour, a Veyrian scout on its back. Bows bring it down; Wren could talk to the rider.',
          units: [{ ...who('hesper'), items: ['lance', 'javelin'], boost: { spd: 2, res: 2 }, talk: { by: 'Wren', reach: 1, lines: [
            ['wren', 'You keep looking at the bird, not at us.'],
            ['hesper', 'Sedge hates boats. So do I. The Chancellor likes both, and he\'s on the big one.'],
            ['wren', 'There\'s a fen an hour up the coast. Nobody is sailing there tonight.'],
            ['hesper', '...Sedge. Did you hear that? A fen.'],
            [null, 'The heron has heard. It turns its long head toward the quay, and does not turn it back.'],
          ] } }] },
        { turn: 7, side: 'red', tag: 'herons', at: STAGES.head, note: 'Two more herons, over the chain-house!', units: [{ cls: 'fenwing', look: 'veyr', items: ['lance', 'javelin'] }, { cls: 'fenwing', look: 'veyr' }] },
      ],
    },
    goal: 'Hold the chain-house winch at the end of the mole. Whoever of the company stands on it when your phase ends turns it once; three turns and the harbour chain is up, the boats stop, and the battle is won. The mole is one stone wide. Ysolde holds the line: a marine beside her can strike only her. Veyr\'s boats come every turn until the chain is up. The harbour watch post hires: whatever was left in the purse is yours to spend. Wren must live.',
    blue: [WREN2, { ...who('ysolde'), items: ['lance', 'javelin', 'vulnerary'], boost: { hp: 6, def: 2, skl: 3 }, level: 8, holds: true }, GARRAN2, TAMSIN2, MAUD2, ANSEL2, CORLIS2, ROOK],
    red: [
      { ...who('sergeant'), items: ['lance', 'javelin'], boost: { hp: 4, def: 2 }, quote: 'The Chancellor\'s compliments. He\'ll take the sceptre now.' },
      { cls: 'duelist', look: 'veyr' },
      { cls: 'archer', look: 'veyr' },
      { cls: 'reaver', look: 'veyr' },
      { cls: 'duelist', look: 'veyr' },
      { cls: 'archer', look: 'veyr' },
    ],
    intro: [
      [null, 'The same night. Below the vault, the harbour is full of lanterns that are not Morna\'s: boats, rowing in from a ship with violet sails.'],
      ['ysolde', 'Veyr. The Chancellor has wanted that sceptre since the night of the fire. Bain was going to sell it to him at the next new moon.'],
      ['corlis', 'Then he\'s come to collect without paying. Very Veyrian.'],
      ['ysolde', 'There\'s a chain across the harbour mouth, and a winch at the end of the mole. Turn it and the chain comes up, and nothing gets in or out till morning.'],
      ['garran', 'The mole is one stone wide.'],
      ['ysolde', 'Then I\'ll stand on it. I held a street once, Garran. A stone is narrower.'],
    ],
    win: [
      ['ysolde', 'The chain\'s up. They\'ll sit out there till dawn, and at dawn Morna will want to know why a Veyrian flagship is in its water.'],
      ['garran', 'You held it.'],
      ['ysolde', 'I hold things. It\'s what I\'m for. This time I\'d like to know what for, before I start.'],
    ],
    lose: [[null, 'The boats come in under the chain, and the sceptre goes out to the ship with violet sails. (Try again: put Ysolde on the winch, and let her hold the mole while the others keep the boats off the quay.)']],
  },
  {
    // The capital (docs/ACT_II_PLAN.md, section 4): Act II's last chapter, open after any two regions. A race: Thale
    // sealed the crown into the seat of the Throne twelve years ago, and the Ashen Hand's sappers are breaking it open.
    // Every region the company has been to changes this battle (capital.js dress(): Rook's scouting, the Hollow Folk's
    // water-road, Bain's ledgers, Merrin's read accounts, Thale's hour). The second problem: the three officers the
    // accounts name are down here, and each can be talked over by whoever carries the page.
    act: 2,
    id: 'throne',
    foeLevel: 14,
    title: 'The Throne Below',
    place: 'Beneath the capital of Avarre',
    map: 'throne',
    mood: 'night',
    rules: { seize: 2, commander: true, economy: false, turnLimit: 13 },
    scenario: {
      foeGrowth: 3, timeWin: 'red', seizers: ['blue'], fog: true, leaderless: ['red'], waves: true, // felling Calder ends nothing, and the Hand keep coming: Wren has to take the seat
      reinforce: [
        { turn: 3, side: 'red', tag: 'hand', at: TB.STAIRS.north, note: 'White coats down the north vault stair.', units: [{ cls: 'duelist', look: 'ashen' }, { cls: 'archer', look: 'ashen' }] },
        { turn: 3, side: 'red', tag: 'hand', at: TB.STAIRS.south, note: 'And the south.', units: [{ cls: 'reaver', look: 'ashen' }, { cls: 'arcanist', look: 'ashen' }] },
        { turn: 6, side: 'red', tag: 'paid', at: TB.STAIRS.north, note: 'Sellswords down the north stair, paid in court silver.', units: [{ cls: 'duelist', look: 'pennant' }, { cls: 'duelist', look: 'pennant' }, { cls: 'archer', look: 'pennant' }] },
        { turn: 8, side: 'red', tag: 'hand', at: TB.STAIRS.south, note: 'More of the Hand, down the south stair.', units: [{ cls: 'duelist', look: 'ashen' }, { cls: 'reaver', look: 'ashen' }] },
        { turn: 10, side: 'red', tag: 'hand', at: TB.STAIRS.north, note: 'And the north. They will keep coming until the seat gives.', units: [{ cls: 'duelist', look: 'ashen' }, { cls: 'archer', look: 'ashen' }] },
        { turn: 12, side: 'red', tag: 'hand', at: TB.STAIRS.south, note: null, units: [{ cls: 'reaver', look: 'ashen' }, { cls: 'duelist', look: 'ashen' }] },
        { turn: 14, side: 'red', tag: 'hand', at: TB.STAIRS.north, note: null, units: [{ cls: 'duelist', look: 'ashen' }, { cls: 'reaver', look: 'ashen' }] },
      ],
      visits: [
        { at: TB.VAULTS.nw, title: 'A torn page', item: 'elixir', ev: { event: 'The Torn Pages', source: 'Torn page I' },
          text: '"...the Throne does not make a king. It asks the realm who its king is, and the realm answers..."' },
        { at: TB.VAULTS.sw, title: 'A torn page', item: 'vulnerary', ev: { event: 'The Torn Pages', source: 'Torn page II' },
          text: '"...King Edric was asked, and would not sit..." The name is scraped out of the vellum, but not well enough.' },
        { at: TB.VAULTS.ne, title: 'A torn page', item: 'killing', ev: { event: 'The Torn Pages', source: 'Torn page III' },
          text: '"...every hundred and nine years the Star returns, and whoever holds the regalia beneath it is heard..."' },
      ],
    },
    goal: 'Take the Throne at the east end of the halls: Wren must hold it for a turn. Felling Calder alone won\'t do it. The Hand\'s sappers break the seat open at the end of turn 13, and then the crown is theirs. The corner vaults by the door hold torn pages.',
    blue: [WREN2, GARRAN2, TAMSIN2, MAUD2, ANSEL2, CORLIS2, ROOK],
    red: [
      { ...who('calder'), items: ['thunder', 'tome', 'vulnerary'], boost: { hp: 18, mag: 4, skl: 4, def: 3, res: 4 }, stay: true, boss: true, quote: 'Twelve years it has sat in the dark. Tonight it goes up to someone who will use it.' },
      { cls: 'archer', look: 'ashen' },
      { cls: 'archer', look: 'ashen' },
      { ...who('captain'), items: ['lance', 'javelin'], boost: { hp: 6, def: 2 } },
      { cls: 'warden', look: 'pennant' },
      { ...who('precentor'), items: ['staff'] },
      { cls: 'arcanist', look: 'ashen' },
      { ...who('keeper'), items: ['tome'] },
      { cls: 'reaver', look: 'ashen' },
      { cls: 'duelist', look: 'ashen' },
      { cls: 'reaver', look: 'ashen' },
      { cls: 'duelist', look: 'ashen' },
    ],
    intro: [
      [null, 'Under the capital. Squared imperial stone, and under it older stone, its joints run with gold.'],
      [null, 'At the far end of the halls, the Throne. Somebody is hammering at its seat.'],
      ['calder', 'Avarre\'s own officers brought us down. The Keeper had the plan, the Captain the keys, the Precentor the blessing.'],
      ['wren', 'Then they can watch us take it back.'],
    ],
    win: [
      [null, 'The hammering stops.'],
      [null, 'In the broken seat of the Throne, wrapped in a dead queen\'s cloak: the crown. Dull gold, unjewelled.'],
    ],
    rewards: [{ to: 'Wren', item: 'crown' }],
    lose: [[null, 'The seat gives. The Hand carry the crown up the vault stair, and the hall goes dark behind them. (Try again: the officers listen to whoever carries their page; the Throne is held from the dais.)']],
  },
  {
    // Act III opens in the square (square.js; docs/HISTORY.md, docs/DIRECTION.md "the Square"). Seraphine in chains on
    // the palace gateway; the company gets her out by the west street before the Star stands over the palace. What the
    // company learned in Act II changes how (square.js dress): the Hollow Folk's water-road, the Saltmere veterans, the
    // Guard's first challenge, the founding, Avel's accounts. With none of it, it is a plain rescue, and still winnable.
    act: 3,
    id: 'square',
    foeLevel: 15,
    title: 'The Square',
    place: 'The capital of Avarre, the next night',
    map: 'square',
    mood: 'night',
    rules: { seize: 1, commander: true, economy: false, turnLimit: 12 },
    scenario: {
      foeGrowth: 3, timeWin: 'red', seizers: ['blue'], seizeBy: ['Princess Seraphine'], leaderless: ['red'], waves: true,
      protect: ['Princess Seraphine'],
      prisoners: [{ ...SERA, at: SQ.SERA_AT }],
      reinforce: [
        { turn: 2, side: 'red', tag: 'veyr', at: SQ.GATE, note: 'Veyr\'s guard, out of the palace gate.', units: [{ cls: 'duelist', look: 'veyr' }, { cls: 'archer', look: 'veyr' }] },
        { turn: 2, side: 'red', tag: 'watch', at: SQ.STREETS.west, note: 'The city watch, up the west street: the way out.', units: [{ cls: 'duelist', look: 'pennant' }, { cls: 'warden', look: 'pennant' }] },
        { turn: 3, side: 'red', tag: 'hand', at: SQ.STREETS.east, note: 'White coats, from the east street.', units: [{ cls: 'rider', look: 'ashen' }, { cls: 'reaver', look: 'ashen' }] },
        { turn: 5, side: 'red', tag: 'veyr', at: SQ.GATE, note: 'More of Veyr\'s guard, out of the gate.', units: [{ cls: 'warden', look: 'veyr' }, { cls: 'arcanist', look: 'veyr' }] },
        { turn: 5, side: 'red', tag: 'watch', at: SQ.STREETS.west, note: 'And the watch again.', units: [{ cls: 'duelist', look: 'pennant' }, { cls: 'archer', look: 'pennant' }] },
        { turn: 7, side: 'red', tag: 'hand', at: SQ.STREETS.east, note: null, units: [{ cls: 'duelist', look: 'ashen' }, { cls: 'reaver', look: 'ashen' }] },
      ],
      visits: [],
    },
    goal: 'Free Seraphine from her chains in the palace gateway (anyone beside her strikes them off: her two guards hold their ground; a flier can come over the roofs onto the ledge beside her), then get her out by the west street. Wren must live, and so must Seraphine once she is free. At the end of turn 12 the Star stands over the palace, and they take her in.',
    blue: [WREN2, GARRAN2, TAMSIN2, MAUD2, ANSEL2, CORLIS2, ROOK],
    red: [
      { cls: 'warden', name: 'Captain of the Chancellor\'s Guard', look: 'veyr', items: ['lance', 'javelin', 'vulnerary'], boost: { hp: 10, def: 4, res: 3 }, stay: true, boss: true, quote: 'She stays chained until the Star. My orders, and hers to hate.' },
      { cls: 'warden', look: 'veyr', items: ['lance', 'vulnerary'], boost: { hp: 6, def: 3, res: 2 }, stay: true },
      { cls: 'duelist', look: 'veyr' },
      { cls: 'warden', name: 'Captain of the Palace Guard', look: 'pennant', items: ['lance'], boost: { hp: 4, def: 1 } },
      { cls: 'warden', look: 'pennant' },
      { cls: 'archer', look: 'ashen' },
      { cls: 'archer', look: 'ashen' },
      { cls: 'duelist', name: 'Warden of the Square', look: 'pennant', items: ['sword'], boost: { hp: 4 } },
      { cls: 'duelist', look: 'pennant' },
      { cls: 'reaver', look: 'pennant' },
      { cls: 'arcanist', look: 'ashen' },
      { cls: 'warden', look: 'veyr', items: ['lance', 'vulnerary'], boost: { hp: 6, def: 3 }, stay: true }, // on the well-head, not knowing what's under it
    ],
    intro: [
      [null, 'The next night. The square is full of Veyr\'s violet, and the crowd stands well back from it.'],
      [null, 'In the palace gateway, in chains, between two of Veyr\'s guard: Seraphine.'],
      ['chancellor', 'When the Star stands over the palace, the princess goes in. Bring me the regalia before then, and she need not.'],
      ['wren', 'He\'s selling her to us. In chains. ...No.'],
      ['garran', 'Then we take her. Not trade for her.'],
    ],
    win: [[null, 'The west street closes behind the company, and the crowd closes behind it, and nobody follows.']],
    rewards: [],
    lose: [[null, 'The Star stands over the palace. Seraphine goes in through the gate, and it shuts.'], [null, '(Try again: free her early, and clear her road to the west street.)']],
  },
  {
    // Act III, depth 2 (genealogist.js; docs/DIRECTION.md "Act III: the descent"): the royal cellars, with the charter
    // halls folded in. The Chancellor's expedition has gone on down; the Ashen Hand fire Hollin Crewe's archive behind
    // it. The fire comes west through the stacks a tile a turn: each roll in them is on a clock, and the desk at the far
    // end ends it. Whatever the fire doesn't reach, the company keeps. What Act II taught changes it (genealogist.js dress).
    act: 3,
    id: 'genealogist',
    foeLevel: 17,
    title: 'What the Genealogist Kept',
    place: 'The royal cellars, under the palace',
    map: 'genealogist',
    mood: 'night',
    rules: { seize: 1, commander: true, economy: false, turnLimit: 14 },
    scenario: {
      foeGrowth: 3, seizers: ['blue'], fog: true, waves: true,
      fire: { turn: 1, at: CE.FIRE, burn: 2, dmg: 4, burnsOn: true, note: 'The white coats put torches to the east end of the stacks. It comes west through the wood a shelf a turn: the stone will not burn.' },
      reinforce: [
        { turn: 3, side: 'red', tag: 'expedition', at: CE.STAIR_DOWN, note: 'The Chancellor\'s men, back up the old stair.', units: [{ cls: 'duelist', look: 'veyr' }, { cls: 'rider', look: 'veyr' }] },
        { turn: 6, side: 'red', tag: 'hand', at: CE.STAIR_DOWN, note: 'More white coats up the stair.', units: [{ cls: 'reaver', look: 'ashen' }, { cls: 'arcanist', look: 'ashen' }] },
      ],
      visits: [
        { at: CE.AT.secondroll, title: 'The second roll', text: 'The same genealogy, copied fair a year later. Aldren\'s father has one son. Where Edric was, the calfskin is thin from scraping.',
          lost: 'The second roll goes up with its shelf.' },
        { at: CE.AT.firstroll, title: 'The first roll', item: 'elixir', text: 'A royal genealogy, forty years old. Two sons: EDRIC, the elder, and ALDREN. Beside Edric\'s name, in red: ASKED.',
          lost: 'The first roll goes up with its shelf.' },
        { at: CE.AT.letter, title: 'A letter in the king\'s hand', text: '"Hollin. Write him out. He was asked and would not sit. If they remember him, they will ask why." Signed, Aldren.',
          lost: 'Aldren\'s letter goes up with its shelf.' },
        { at: CE.AT.refusal, title: 'A sword with no grip-wrap', item: 'refusal', text: 'A king\'s sword, never carried. Its grip was never wrapped. Somebody hid it here rather than melt it down.' },
        { at: CE.AT.physician, title: 'The physician\'s day-book', item: 'vulnerary', text: 'The royal physician, twelve years ago: "Called to the well-hall at night. Nothing to be done. Entered as fever, as told."' },
      ],
    },
    goal: 'The fire comes west through the stacks a shelf a turn: reach the rolls in them before it does. Take Crewe\'s desk at the far end, or fell him, to end it. Whatever the fire hasn\'t reached by then, the company keeps. The lamps are out.',
    blue: [WREN2, GARRAN2, TAMSIN2, MAUD2, ANSEL2, CORLIS2, ROOK, SERA],
    red: [
      { cls: 'arcanist', name: 'Hollin Crewe, Royal Genealogist', look: 'thale', items: ['thunder', 'tome', 'elixir'], boost: { hp: 14, mag: 4, skl: 3, def: 4, res: 4 }, stay: true, rooted: true, boss: true, quote: 'I wrote every king of Avarre into the rolls. I can write a few more people out.' },
      { cls: 'duelist', look: 'ashen' },
      { cls: 'reaver', look: 'ashen' },
      { cls: 'archer', look: 'ashen' },
      { cls: 'warden', look: 'ashen' },
      { cls: 'arcanist', look: 'ashen' },
      { cls: 'warden', look: 'veyr', items: ['lance', 'vulnerary'], boost: { hp: 4, def: 2 }, stay: true },
      { cls: 'duelist', look: 'veyr', stay: true },
      { cls: 'archer', look: 'veyr', stay: true },
      { cls: 'archer', look: 'veyr', stay: true },
      { cls: 'duelist', look: 'ashen' },
      { cls: 'rider', look: 'veyr', stay: true },
    ],
    intro: [
      [null, 'Under the palace: wine, archives and the kingdom\'s paperwork, all of it in Avarran brick.'],
      [null, 'The Chancellor\'s expedition went through at dusk and on down. It left white coats, and torches.'],
      ['tamsin', 'Hollin Crewe. Forty years keeping Avarre\'s royal genealogies. Every king, every marriage.'],
      ['crewe', 'And everyone who didn\'t matter. The Chancellor wants none of it left behind him. Nor do I.'],
      ['seraphine', 'Veyr keeps the same family tree, sister. Morvane showed me once, and laughed.'],
    ],
    win: [
      [null, 'The fire burns down to the old wall and stops. The stone it was built against will not burn.'],
      [null, 'Where the brick meets it, masons long dead scratched a line in the mortar: WE DID NOT DIG THIS. WE FOUND IT.'],
    ],
    rewards: [],
    lose: [[null, 'The archive burns to the old wall. Whatever Crewe kept, he keeps.'], [null, '(Try again: the fire takes the east end of the stacks first. Crewe\'s desk is at the far end of the halls.)']],
  },
  {
    // Act III, depth 4 (processional.js; docs/DIRECTION.md "Act III: the descent"): the imperial processional way. The
    // kings and queens who were asked stand in two files across the road, asleep in stone. The company has to get past
    // them to the stair down, through what is left of the expedition. Strike a figure, or stop beside one, and it wakes;
    // it can be broken, and the game remembers how many were. The road between them is short; the aisles are long.
    act: 3,
    id: 'processional',
    foeLevel: 17,
    title: 'The Kings Who Were Asked',
    place: 'The processional way, under the city that left',
    map: 'processional',
    mood: 'night',
    rules: { seize: 1, commander: true, economy: false, turnLimit: 12 }, // M1.5: was 14; the expedition seals the stair (10 timed out a third of the sweep)
    scenario: {
      // M1.5 "timing and formation": the Hand come down the road behind the company, so it can't take the long aisles at
      // leisure; the short road between the files wakes the kings. Who goes first, and where each one stops, is the battle.
      foeGrowth: 3, seizers: ['blue'],
      reinforce: [
        { turn: 4, side: 'red', tag: 'hand', at: KG.STAIR, note: 'White coats, back up the stair from the expedition.', units: [{ cls: 'reaver', look: 'ashen' }, { cls: 'duelist', look: 'ashen' }] },
        { turn: 3, side: 'red', tag: 'behind', at: [0, 5], note: 'The Hand, down the road from the city gate behind the company.', units: [{ cls: 'reaver', look: 'ashen' }, { cls: 'archer', look: 'ashen' }] },
        { turn: 5, side: 'red', tag: 'behind', at: [0, 5], units: [{ cls: 'duelist', look: 'ashen' }, { cls: 'arcanist', look: 'ashen' }] },
        { turn: 7, side: 'red', tag: 'behind', at: [0, 5], units: [{ cls: 'rider', look: 'ashen' }, { cls: 'reaver', look: 'ashen' }] },
      ],
      visits: [
        { at: [3, 3], title: 'The first plinth', text: 'Under the first figure: ILSE. ASKED AT THE STAR, AND ANSWERED. Every plinth down the way says the same.' },
        { at: [10, 9], title: 'A page, dropped', item: 'vulnerary', until: 5, lost: 'A white coat picks up the page and is gone down the aisle.', text: 'In a neat hand: "Every one of them was asked, and the realm answered, and there was peace. It can answer again."' },
        { at: KG.VARO, title: 'The empty plinth', text: 'The last plinth on the south file has no figure. VARO. ASKED OUT OF SEASON. Nothing else.' },
      ],
    },
    goal: 'Reach the stair at the far end of the way, or deal with the rearguard\'s captain before it, by the end of turn 12, when the expedition seals the stair. The Hand are coming down the road behind you. The figures sleep: strike one, or stop beside one, and it wakes, and those near it. A dropped page lies in the south aisle until turn 5. Wren must live.',
    blue: [WREN2, GARRAN2, TAMSIN2, MAUD2, ANSEL2, CORLIS2, ROOK, SERA],
    red: [
      { cls: 'warden', name: 'Captain Orsa Penn', look: 'veyr', items: ['lance', 'javelin', 'vulnerary'], boost: { hp: 10, def: 4, res: 3 }, stay: true, boss: true, quote: 'My orders are to hold the road. Nobody said what for.' },
      { cls: 'warden', look: 'veyr', items: ['lance'], boost: { hp: 4, def: 2 }, stay: true },
      { cls: 'archer', look: 'veyr', stay: true },
      { cls: 'archer', look: 'veyr', stay: true },
      { cls: 'reaver', look: 'ashen' },
      { cls: 'duelist', look: 'ashen' },
      { cls: 'duelist', look: 'ashen' },
      { cls: 'arcanist', look: 'ashen' },
      ...KG.KINGS.map(([x, y], k) => ({ cls: 'warden', name: k === 0 ? 'Ilse, in stone' : k % 2 ? 'A queen in stone' : 'A king in stone', look: k % 2 ? 'stonequeen' : 'stoneking', wakeLook: k % 2 ? 'stonequeenawake' : 'stonekingawake',
        tag: 'king', stone: true, rooted: true, stay: true, items: ['lance'], boost: { hp: 18, str: 5, def: 8, res: 8, spd: -2 } })),
    ],
    intro: [
      [null, 'Past the city\'s gate a road goes down, wide and straight. Kings and queens in stone stand along it in two files.'],
      [null, 'Their eyes are shut. At the far end, by the stair down, the expedition has left a rearguard.'],
      ['garran', 'The emperors\' road. ...Mind where you stop.'],
    ],
    win: [[null, 'The stair at the end of the way goes down into the dark. Behind the company, the road is quiet again.']],
    rewards: [],
    lose: [[null, 'The way goes quiet.'], [null, '(Try again: the road between the figures is short, but stop beside one and it wakes.)']],
  },
  {
    // The King's Star (Act III, depth 6: shaft.js; the map rules/shmap.js, painted by throne.js drawShaft). The floor of
    // the shaft, which was the Well-City's square. Morvane has set a high seat on the well-head, facing out, and means to
    // seat a sister in it with the regalia when the Star's light lies on it. The company brought the regalia down. The
    // light crosses the floor a little each turn: it heals whoever bears the regalia and burns everyone else.
    act: 3,
    id: 'shaft',
    foeLevel: 18,
    title: 'The King\'s Star',
    place: 'The floor of the shaft, under the Star',
    map: 'shaft',
    mood: 'deep',
    rules: { seize: 1, commander: true, economy: false, turnLimit: 13 },
    scenario: {
      foeGrowth: 3, seizers: ['blue'], timeWin: 'red', depth: 4,
      star: { axis: 'x', from: 0, to: SH.SEAT[0], width: 3 },
      reinforce: [
        { turn: 4, side: 'red', tag: 'rearguard', at: [0, 5], note: 'Veyr\'s rearguard, down the stair behind the company.', units: [{ cls: 'warden', look: 'veyr' }, { cls: 'archer', look: 'veyr' }] },
        { turn: 3, side: 'red', tag: 'hand', at: [19, 5], note: 'White coats, up the well-stair from below.', units: [{ cls: 'reaver', look: 'ashen' }, { cls: 'duelist', look: 'ashen' }, { cls: 'archer', look: 'ashen' }] },
        { turn: 6, side: 'red', tag: 'hand', at: [19, 5], note: 'More of the Hand, up from below.', units: [{ cls: 'duelist', look: 'ashen' }, { cls: 'arcanist', look: 'ashen' }] },
      ],
      visits: [
        { at: SH.PAGE, title: 'A torn page', text: '"...whoever holds none, its light burns. Whoever holds all three and sits is not crowned. They are asked through."' },
        { at: SH.SATCHEL, title: 'Morvane\'s satchel', item: 'elixir', text: 'A letter from Avel, twenty years folded: "If he must ask, ask with the Star, and ask the realm first. Out loud."' },
        { at: SH.RIM, title: 'The rim of the old square', text: 'Round the rim of the old square, cut small and worn smooth: WE ARE THE ANSWER. WE STAY SO THAT NO ONE HAS TO.' },
      ],
    },
    goal: 'Reach the seat on the well-head, or deal with Morvane, before the Star\'s light lies on the seat at the end of turn 13. The light heals whoever bears the regalia and burns everyone else. The people in stone in the gaps sleep: strike one, or stop beside one, and it wakes. Wren must live.',
    blue: [WREN2, GARRAN2, TAMSIN2, MAUD2, ANSEL2, CORLIS2, ROOK, SERA],
    red: [
      { ...who('chancellor'), items: ['thunder', 'lamplight', 'elixir'], boost: { hp: 28, mag: 5, skl: 5, spd: 2, def: 7, res: 10 }, stay: true, rooted: true, boss: true,
        quote: 'Ask the realm out loud tonight and it answers with its fire. Ask it through one of you, and it can answer peace.',
        talk: { by: 'Princess Seraphine', reach: 2, wounded: true, lines: [
          ['seraphine', 'You raised me for that seat. You never once asked me if I wanted it.'],
          ['chancellor', 'No. I asked the realm instead, in my head, every night for twenty years. It always wanted peace.'],
          ['seraphine', 'A letter for each house. Every morning. Did you write one for mine?'],
          ['chancellor', 'It is in the bundle. I wrote it the night I ordered the chains.'],
          ['seraphine', 'Then ask it out loud. Up there. All of it, and not through me.'],
          ['chancellor', 'Out loud it answers with its fear. I stood in Avel and heard what a frightened city answers.'],
          ['seraphine', 'Then let it be afraid, and let it be heard. Put your hands down, Chancellor.'],
        ] } },
      { cls: 'warden', look: 'veyr', items: ['lance'], boost: { hp: 4, def: 2 }, stay: true },
      { cls: 'warden', look: 'veyr', items: ['lance'], boost: { hp: 4, def: 2 }, stay: true },
      { cls: 'archer', look: 'veyr', stay: true },
      { cls: 'arcanist', look: 'veyr', stay: true },
      { cls: 'reaver', look: 'ashen' },
      { cls: 'duelist', look: 'ashen' },
      { cls: 'duelist', look: 'ashen' },
      { cls: 'archer', look: 'ashen' },
      { cls: 'reaver', look: 'ashen' },
      { cls: 'arcanist', look: 'ashen' },
      ...[0, 1, 2, 3].map(() => ({ cls: 'warden', name: 'One of the city, in stone', look: 'stonefolk', wakeLook: 'stonefolkawake',
        tag: 'king', stone: true, rooted: true, stay: true, items: ['lance'], boost: { hp: 18, str: 5, def: 8, res: 8, spd: -2 } })),
    ],
    intro: [
      [null, 'The stair ends. The floor of the shaft was a square once, under open sky. Far up, a white point: the Star.'],
      [null, 'In the middle, blue benches round the well-head. On it, a high seat, facing out. Morvane stands beside it.'],
      [null, 'He has taken off his court coat and folded it over a bench. Without it he looks smaller.'],
      [null, 'On the coat lies a bundle of letters, tied with string.'],
      ['chancellor', 'Highness. You came down. And you brought them.'],
      // docs/PROSE_DRAFTS.md V and the fifteen scenes 14: he wins this part of the argument. Fourth pass: he has lived
      // through history rather than explaining it (the director's baker); how the seat asks is left to the goal
      ['chancellor', 'There was a baker\'s shop above us once. By the Rolls-house.'],
      ['wren', 'Above us?'],
      [null, 'Wren looks up. The Star is a white point at the top of the dark.'],
      ['chancellor', 'Three generations of one family. The youngest made terrible bread.'],
      ['chancellor', 'His mother put the good loaves in the window, so that people would think he had made them.'],
      [null, 'He brushes the dust from his sleeve.'],
      ['chancellor', 'When they dug the palace cellars, they found another street under it. Another bakery, even.'],
      ['chancellor', 'We thought that was rather funny, at the time.'],
      ['wren', 'What happened to them?'],
      ['chancellor', 'Which ones?'],
      [null, 'He puts a hand on the letters.'],
      ['chancellor', 'The youngest went with the levy to the fords. His mother wrote to me in the spring. I answered it myself.'],
      ['chancellor', 'A letter for each house, Highness. Every morning.'],
      ['wren', 'And the ones who say no to your peace? What happens to them?'],
      ['chancellor', 'What happens to them now?'],
      [null, 'Wren opens her mouth. He waits. He is not enjoying it.'],
      ['chancellor', 'The spring that letter came. What would you have done, in my place?'],
      ['wren', "I don't know."],
      ['chancellor', 'No. Neither did I. I answered the letter.'],
      // fourth blind read: say plainly who sits and what is asked
      ['chancellor', 'Sit in that seat, Highness. You, or your sister. I do not mind which.'],
      ['chancellor', 'Whoever sits, the seat asks the whole realm through them, tonight. Let it ask one thing. Peace. Only that.'],
      // "Held by whom?" was asked at the Crownfall parley (vale.js) and never answered until here
      ['wren', 'Asked once, and held to it. Your princess said that to me in the vale.'],
      ['wren', 'I asked her then. Held by whom?'],
      ['chancellor', 'By whoever sits. For as long as she lives.'],
      ['garran', 'And if they say no?'],
      ['chancellor', 'They won\'t. They\'re too tired. ...So am I.'],
      ['wren', 'And when they\'re rested?'],
      [null, 'Morvane does not answer. He puts the letters inside his coat, and puts it on.'],
    ],
    win: [[null, 'The light goes on across the floor toward the seat. Nobody is in it.']],
    rewards: [],
    lose: [[null, 'The light lies across the seat.'], [null, '(Try again: reach the seat, or Morvane, before the light does. Whoever bears the regalia is healed by it.)']],
  },
  // ---------------------------------------------------------------- Act III: The King's Star (the descent)
  {
    act: 3,
    id: "capital",
    foeLevel: 9, // the city guard; Steyne, three levels up, is the first promoted foe
    // rewards are what a win puts in the packs (progress.js grant): the story's word and the save's must agree. The old
    // list here (two torches, a spyglass, a flare) was never granted by any code, so it is gone rather than switched on.
    rewards: [],
    title: "Chapter 8 · The Last Daylight",
    place: "The capital of Avarre, at noon",
    map: "capital",
    rules: {
      seize: 2,
      commander: true,
      economy: false,
      turnLimit: 20,
    },
    scenario: {
      foeGrowth: 1, // the enemy are veterans too: a few levels of growth each
      protect: ["Princess Seraphine"],
      reinforce: [
        {
          turn: 4,
          side: "red",
          at: [24, 6],
          note: "Veyrian guards pour out of the palace gate!",
          units: [
            {
              cls: "duelist",
              look: "veyr",
            },
            {
              cls: "archer",
              look: "veyr",
            },
          ],
        },
        {
          turn: 7,
          side: "red",
          at: [27, 12],
          note: "Riders on the avenue, from the east gate!",
          units: [
            {
              cls: "rider",
              look: "veyr",
            },
            {
              cls: "rider",
              look: "veyr",
              extra: ["javelin"],
            },
          ],
        },
        {
          turn: 10,
          side: "red",
          at: [24, 6],
          note: "The palace guard makes its last stand!",
          units: [
            {
              cls: "warden",
              look: "veyr",
            },
            {
              cls: "arcanist",
              look: "veyr",
            },
            {
              cls: "reaver",
              look: "veyr",
            },
          ],
        },
      ],
      visits: [
        {
          at: [4, 4],
          title: "The court physician's widow",
          item: "elixir",
          ev: {
            event: "The Night Aldren Died",
            source: "The court physician's ledger",
          },
          text: "\"My husband wrote everything down. Fever, it says, in his hand, on the night the king died. But it's the wrong ink. He kept the black for the king and the brown for the kitchens. The king's fever is written in brown.\"",
        },
        {
          at: [11, 4],
          title: "The night gatekeeper",
          item: "vulnerary",
          ev: {
            event: "The Night Aldren Died",
            source: "The night gatekeeper",
          },
          text: "\"I let him through the cellar gate myself. Alone, with a lamp. He came back up before dawn with the crown in his hand and blood on his sleeve, gave me a gold piece and told me I'd seen nothing. I kept the coin. It's one of the uncrowned ones.\"",
        },
        {
          at: [16, 4],
          title: "The Regent's proclamation",
          item: "javelin",
          ev: {
            event: "The Night Aldren Died",
            source: "The Regent's proclamation",
          },
          text: "Nailed to every door in the city twelve years ago and never taken down: \"His Majesty died in his bed, at prayer, attended by his household. Let no one say otherwise.\" Underneath, in chalk, someone has written OTHERWISE.",
        },
        {
          at: [24, 14],
          title: "A bookseller",
          item: "silver",
          ev: {
            event: "The Uncrowned King",
            source: "A capital bookseller",
          },
          text: "\"Edric? There's no such king. Everyone knows that. Four books in this shop say so, on the same page, in the same words. I've never seen four books agree about anything else.\"",
        },
        {
          at: [6, 8],
          title: "A copyist from Avel",
          item: "vulnerary",
          ev: {
            event: "The Burning of Avel",
            source: "The copyist who left",
          },
          text: "\"I copied for the charter library. The day before the fire they sent me up here with a letter for the king. The palace never let me in to deliver it. I've had twenty years to read it and I never have. Everyone who could tell me what it meant is dead.\" She does not give you the letter. She says it was taken off her, years ago, by a man in Veyrian grey.",
        },
        {
          at: [20, 10],
          title: "A stonecutter's yard",
          item: "killing",
          ev: {
            event: "Below the Capital",
            source: "A capital stonecutter",
          },
          text: "\"Cut a cellar in this city and you hit gold-seamed stone. Every time. My father said the whole capital stands on the roof of an older one. The Church fines you for saying so, so I don't.\"",
        },
        {
          at: [18, 14],
          title: "A chapel of the Star",
          item: "elixir",
          ev: {
            event: "Below the Capital",
            source: "Two priests of the Star",
          },
          text: "Two priests are arguing in the doorway. One says the Star punished the old city for pride. The other says the old city asked a question and the Star merely heard the answer. Their churches split over exactly that, three hundred years ago. Neither will say what the old city was called.",
        },
      ],
    },
    goal: "Free Princess Seraphine from the scaffold in the square: move anyone next to her. Then fell Marshal Steyne or take the Regent's palace and hold it. Her captors won't harm her in chains, but once she is free, if she falls, the battle is lost.",
    blue: [WREN3, { ...SERA, bound: true, boost: { ...SERA.boost, hp: 22, def: 6, res: 6 } }, GARRAN3, TAMSIN3, MAUD3, ANSEL3, CORLIS3, ROOK3, KESTREL3, YSOLDE3, ...HOLLOW3],
    red: [
      {
        cls: "warden",
        name: "Marshal Ivo Steyne",
        look: "veyr",
        items: ["lance", "javelin", "vulnerary"],
        boost: {
          hp: 20,
          str: 6,
          skl: 5,
          spd: 2,
          def: 5,
          res: 4,
        },
        stay: true,
        boss: true,
        quote: "Veyr has waited a hundred years to stand in this square. I can wait one more afternoon.",
      },
      {
        cls: "duelist",
        look: "veyr",
        stay: true,
      },
      {
        cls: "duelist",
        look: "veyr",
      },
      {
        cls: "archer",
        look: "veyr",
        stay: true,
      },
      {
        cls: "warden",
        look: "veyr",
        stay: true,
      },
      {
        cls: "archer",
        look: "veyr",
        stay: true,
      },
      {
        cls: "arcanist",
        look: "veyr",
        stay: true,
      },
      {
        cls: "rider",
        look: "veyr",
      },
      {
        cls: "rider",
        look: "veyr",
      },
      {
        cls: "reaver",
        look: "veyr",
      },
      {
        cls: "duelist",
        look: "veyr",
      },
      {
        cls: "archer",
        look: "veyr",
      },
      {
        cls: "reaver",
        look: "veyr",
      },
    ],
    intro: [
      [null, "Noon, in the capital of Avarre. For the first time in twelve years the streets are full of soldiers, and none of them are Avarran. Veyrian pennants hang from the Regent's empty palace. In the execution square, on a scaffold built for a king's traitors, a princess of Veyr sits in chains."],
      ["rook", "They've set her out like bait."],
      ["tamsin", "Not bait. A notice. The Chancellor wants the whole city to see that Veyr's own princess is a thing he carries to the Throne."],
      ["steyne", "Hollowmarch! The Chancellor has gone below. He left me the square, and her. Bring the regalia up the palace steps and lay them down, and you can have her back."],
      ["wren", "And if we don't?"],
      ["steyne", "Then she stays where she is. We need her alive. You, we don't."],
      ["seraphineB", "Sister. Don't you dare give him anything."],
      ["garran", "Look at the sky, all of you. Wherever we go after this, it's down."],
    ],
    freed: [
      ["seraphineB", "You took your time."],
      ["wren", "There were a lot of stairs."],
      ["seraphineB", "There are more. He went down at dawn with forty men and a lamp. He doesn't want me to sit any more. He wants the regalia, and then he wants to sit himself."],
      ["steyne", "She's loose. Then she's no more use to anyone. Cut her down!"],
    ],
    win: [
      [null, "In the palace guardroom the company finds what the Chancellor's men left behind: torches, a signal flare, and a watch captain's spyglass. Tamsin and Garran take the torches, Rook takes the glass, and Seraphine takes the flare."],
      ["steyne", "He'll have them anyway. The Chancellor is a patient man. He has waited twenty years for this."],
      ["seraphineB", "Twenty? He told me it was twelve."],
      ["tamsin", "Avel burned twenty years ago."],
      ["garran", "The copyist said a man in Veyrian grey took her letter."],
      [null, "The company gathers at the head of the cellar stair. Behind it, the city is loud and bright. Ahead, the steps go down past where the light reaches."],
      ["maud", "Last look at the sky, then."],
      ["wren", "We'll come back up."],
      ["garran", "Your father said that too."],
    ],
    lose: [
      [null, "The square goes quiet. (Seraphine waits on the scaffold in the middle of the square: anyone who stands next to her frees her. Once she is free, keep her alive.)"],
    ],
  },
  {
    act: 3,
    id: "cellars",
    foeLevel: 11,
    title: "Chapter 9 · What the Genealogist Kept",
    place: "The royal cellars, under the palace",
    map: "cellars",
    mood: "night",
    rules: {
      seize: 2,
      commander: true,
      economy: false,
      turnLimit: 20,
    },
    scenario: {
      foeGrowth: 0, // the enemy are veterans too: a few levels of growth each
      depth: 1,
      fog: true, // the lamps are out: each side sees only what its own torches reach
      shifts: [
        {
          turn: 3,
          tiles: [[9, 5], [10, 5]],
          note: "Stone grinds somewhere close. A vault door is sliding open, and no one is touching it.",
        },
        {
          turn: 6,
          tiles: [[3, 8], [3, 9]],
          note: "Another vault opens by itself. The cellars are making way.",
        },
        {
          turn: 9,
          tiles: [[21, 2], [21, 3]],
          note: "The last vault opens, behind the wine racks.",
        },
      ],
      reinforce: [
        {
          turn: 5,
          side: "red",
          at: [24, 7],
          note: "The Chancellor's rearguard comes back up the gallery!",
          units: [
            {
              cls: "duelist",
              look: "ashen",
            },
            {
              cls: "arcanist",
              look: "ashen",
              items: ["gale"],
            },
          ],
        },
      ],
      visits: [
        {
          at: [9, 2],
          title: "The first roll",
          item: "elixir",
          ev: {
            event: "The Erasure of Edric",
            source: "The first genealogy roll",
          },
          text: "A royal genealogy on calfskin, forty years old. Under Aldren's father, two sons: EDRIC, the elder, and ALDREN. Beside Edric's name, in red: ASKED. The line of descent above them climbs through nineteen kings to a single name in an alphabet no one in the cellars can read.",
        },
        {
          at: [2, 15],
          title: "The second roll",
          item: "refusal",
          ev: {
            event: "The Erasure of Edric",
            source: "The second genealogy roll",
          },
          text: "The same roll, copied fair a year later. Aldren's father has one son. Where Edric was, the vellum is thinner, as if someone scraped it, then scraped the scraping. Rolled up inside it is a sword with a grip that was never wrapped.",
        },
        {
          at: [23, 2],
          title: "A letter in the king's hand",
          item: "vulnerary",
          ev: {
            event: "The Erasure of Edric",
            source: "Aldren's letter to his genealogist",
          },
          text: "\"Hollin. Write him out. He was asked and would not sit, and a king who would not sit is no king the realm can remember. If they remember him, they will ask why he would not. I would rather they never asked. A.\"",
        },
        {
          at: [24, 11],
          title: "A map of two kingdoms",
          item: "elixir",
          ev: {
            event: "The Empire Below",
            source: "The genealogist's map",
          },
          text: "Crewe's working map. Avarre's border with Veyr is inked over an older line, faint and perfectly straight: the edge of an imperial province. Every quarrel the two kingdoms have had over that border was a quarrel over whose side of a dead empire's paperwork they were on. Beside it, two genealogies, Avarre's and Veyr's, both ending in the same empress. Crewe has written in the margin of each: \"Not true. Close.\"",
        },
        {
          at: [9, 9],
          title: "The guards' tally",
          ev: {
            event: "The Night Aldren Died",
            source: "The cellar guards' tally",
          },
          text: "Chalk marks on the guardroom wall, one for each night on duty. Twelve years ago they stop in the middle of a week. The last mark is not a line. It is a star.",
        },
      ],
    },
    goal: "Fell Hollin Crewe at the genealogist's desk, or take it and hold it. The vault doors open on their own as the turns pass, and the vaults hold the records Crewe kept. The lamps are out: you see only what your units can see.",
    blue: [WREN3, SERA, GARRAN3, TAMSIN3, MAUD3, ANSEL3, CORLIS3, ROOK3, KESTREL3, YSOLDE3, ...HOLLOW3],
    red: [
      {
        cls: "arcanist",
        name: "Hollin Crewe, Royal Genealogist",
        look: "thale",
        items: ["thunder", "tome", "elixir"],
        boost: {
          hp: 16,
          mag: 5,
          skl: 4,
          def: 4,
          res: 4,
        },
        stay: true,
        boss: true,
        quote: "I wrote every king of Avarre into the rolls. I can write a few more people out.",
      },
      {
        cls: "warden",
        look: "ashen",
        stay: true,
      },
      {
        cls: "duelist",
        look: "ashen",
        stay: true,
      },
      {
        cls: "archer",
        look: "ashen",
        stay: true,
      },
      {
        cls: "archer",
        look: "ashen",
        stay: true,
      },
      {
        cls: "reaver",
        look: "ashen",
        stay: true,
      },
      {
        cls: "duelist",
        look: "ashen",
      },
      {
        cls: "warden",
        look: "ashen",
      },
      {
        cls: "reaver",
        look: "ashen",
      },
      {
        cls: "archer",
        look: "ashen",
      },
      {
        cls: "rider",
        look: "ashen",
      },
      {
        cls: "arcanist",
        look: "ashen",
        items: ["gale"],
      },
      {
        cls: "duelist",
        look: "ashen",
      },
    ],
    intro: [
      [null, "Under the palace, the royal cellars: wine, archives and the kingdom's paperwork, all of it in Avarran brick. The Chancellor's men came through at dawn and went on down. They left a rearguard, and they left the genealogist."],
      [null, "Someone has put out the lamps. Past the foot of the stair, the company sees only as far as its own torches reach, and so do the men waiting in the dark."],
      ["tamsin", "Hollin Crewe. He kept Avarre's royal genealogies for forty years. Every king, every marriage, every bastard who mattered."],
      ["crewe", "And every one who didn't. Tamsin Hale. The College sends its brightest to read my rolls once a decade. You were the first to notice the scraping."],
      ["tamsin", "Edric."],
      ["crewe", "There is no Edric. I made very sure of that."],
      ["seraphineB", "Veyr's archives keep the same family tree, sister. Ours ends in an empress too. The Chancellor showed me once and laughed about it."],
      ["wren", "Which empress?"],
      ["crewe", "The one under your feet."],
    ],
    win: [
      ["crewe", "I wrote him out because I was told to. Then I kept every draft. A genealogist who burns his drafts is just a liar with good handwriting."],
      ["tamsin", "Why would a king refuse the Throne?"],
      ["crewe", "Ask the one who refused. He's further down. They all are. Every one of them who was ever asked."],
      ["seraphineB", "On the scaffold the Chancellor asked me how many kings Avarre has had. I said nineteen. He laughed and said: on paper."],
      ["wren", "How many are there?"],
      ["crewe", "Below? All of them. Even the ones I unwrote. And under them, an empire, and under that, I am told, people who had no kings at all."],
      [null, "Past the archive the brick stops. The masons who built the cellars left a line scratched in the mortar where their wall meets the older stone: WE DID NOT DIG THIS. WE FOUND IT."],
      [null, "The supply carts cannot follow any further. From here down, the company has only what it carries."],
    ],
    lose: [
      [null, "The cellar goes dark. (The vaults open on turns 3, 6 and 9. Crewe holds the desk in the archive at the bottom right.)"],
    ],
  },
  {
    act: 3,
    id: "charter",
    foeLevel: 12,
    title: "Chapter 10 · Two Hands, One Page",
    place: "The charter halls, below the cellars",
    map: "charter",
    mood: "deep",
    sealed: true,
    rules: {
      seize: 2,
      commander: true,
      economy: false,
      turnLimit: 20,
    },
    scenario: {
      foeGrowth: 1, // the enemy are veterans too: a few levels of growth each
      depth: 2,
      shifts: [
        {
          turn: 4,
          tiles: [[11, 10], [16, 10]],
          note: "The walls of the common room draw back, like a held breath let out.",
        },
        {
          turn: 7,
          tiles: [[11, 9], [16, 11], [11, 11], [16, 9]],
          note: "More of the walls give way. The halls are opening.",
        },
      ],
      reinforce: [
        {
          turn: 3,
          side: "red",
          at: [3, 9],
          note: "The statues on the empty plinths are not empty any more.",
          units: [
            {
              cls: "warden",
              name: "A statue",
              look: "statue",
              tag: "throne",
            },
          ],
        },
        {
          turn: 3,
          side: "red",
          at: [24, 9],
          note: null,
          units: [
            {
              cls: "warden",
              name: "A statue",
              look: "statue",
              tag: "throne",
            },
          ],
        },
        {
          turn: 6,
          side: "red",
          at: [13, 14],
          note: "Something carved steps out of the stairwell.",
          units: [
            {
              cls: "duelist",
              name: "A statue",
              look: "statue",
              tag: "throne",
            },
            {
              cls: "reaver",
              name: "A statue",
              look: "statue",
              tag: "throne",
            },
          ],
        },
      ],
      visits: [
        {
          at: [7, 8],
          title: "A note in Veyrian",
          item: "elixir",
          ev: {
            event: "What the Scholars Found",
            source: "A note in Veyrian",
          },
          text: "In Veyrian, in a careful hand: \"It is not a seat. It is an ear. It listens to the whole realm at once, the way a well listens to rain. The old city knew this. Their word for king meant one who is answered.\"",
        },
        {
          at: [20, 8],
          title: "A note in Avarran",
          item: "vulnerary",
          ev: {
            event: "What the Scholars Found",
            source: "A note in Avarran",
          },
          text: "In Avarran, dated the same week: \"It does not hear what the realm says. It hears what the realm believes. Those are not the same, and it cannot tell the difference. The empire fell the night the realm stopped believing in its emperor all at once.\"",
        },
        {
          at: [13, 10],
          title: "A page in both hands",
          item: "elixir",
          ev: {
            event: "What the Scholars Found",
            source: "The joint page",
          },
          text: "Half Veyrian, half Avarran, the hands taking turns line by line: \"We have told the king. He means to ask it himself, out of season, without the Star. We have told him what it does when it cannot hear the realm: it listens to whoever is nearest. We are nearest. If this page is found, we were right, and Avel —\" It stops there.",
        },
        {
          at: [3, 6],
          title: "The roll of the charter",
          item: "vulnerary",
          ev: {
            event: "The Burning of Avel",
            source: "The roll of the charter",
          },
          text: "Where a statue should stand, a list of names cut into the plinth: nineteen scholars of Avel, Veyrian and Avarran, taking turns. Under them, cut in a hurry with a smaller chisel: AND THE CITY.",
        },
        {
          at: [24, 6],
          title: "An empty plinth",
          ev: {
            event: "What the Scholars Found",
            source: "An empty plinth",
          },
          text: "Fresh-cut, twenty years old at most. No name, no statue. A chisel lies beside it, and the dust on the floor has the shape of two feet walking away toward the stair.",
        },
      ],
    },
    goal: "Fell Lady Ines Corve, or take the stair at the bottom of the halls and hold it. There is no convoy down here. Inquisitor Calder waits in the common room; Seraphine might talk to him.",
    blue: [WREN3, SERA, GARRAN3, TAMSIN3, MAUD3, ANSEL3, CORLIS3, ROOK3, KESTREL3, YSOLDE3, ...HOLLOW3],
    red: [
      {
        cls: "rider",
        name: "Lady Ines Corve",
        look: "ashen",
        items: ["lance", "javelin", "vulnerary"],
        boost: {
          hp: 14,
          str: 5,
          skl: 5,
          spd: 2,
          def: 3,
          res: 2,
        },
        stay: true,
        boss: true,
        quote: "The Chancellor promised me these halls when Veyr has the Throne. I mean to have them in one piece. You are not in one piece.",
      },
      {
        cls: "warden",
        look: "ashen",
        stay: true,
      },
      {
        cls: "duelist",
        look: "ashen",
        stay: true,
      },
      {
        cls: "archer",
        look: "ashen",
        stay: true,
      },
      {
        cls: "arcanist",
        name: "Inquisitor Calder",
        look: "ashen",
        items: ["thunder", "tome"],
        boost: {
          hp: 8,
          mag: 3,
          skl: 2,
          res: 2,
        },
        stay: true,
        talk: {
          by: "Princess Seraphine",
          lines: [
            ["seraphineB", "Calder. You hanged men for me in Veyr, when I told you to. Did you ever ask why I told you to?"],
            ["calder", "No, Highness."],
            ["seraphineB", "Ask now. What is he going to do with the regalia at the bottom?"],
            ["calder", "...The Chancellor says the Throne crowns whoever sits. The statues on those plinths got up when we walked past them. Kings don't get up off their plinths, Highness. I don't think it crowns anyone."],
            ["seraphineB", "Then walk with me, and find out."],
          ],
        },
      },
      {
        cls: "reaver",
        look: "ashen",
      },
      {
        cls: "duelist",
        look: "ashen",
      },
      {
        cls: "archer",
        look: "ashen",
      },
      {
        cls: "archer",
        look: "ashen",
      },
      {
        cls: "warden",
        look: "ashen",
      },
      {
        cls: "warden",
        look: "ashen",
      },
      {
        cls: "reaver",
        look: "ashen",
      },
      {
        cls: "duelist",
        look: "ashen",
      },
      {
        cls: "arcanist",
        look: "ashen",
        items: ["gale"],
      },
    ],
    intro: [
      [null, "Below the brick, the stone changes. Halls cut in gold-seamed rock, older than Avarre, fitted out by later hands with desks, lamps and shelves. Two wings face each other across a common room."],
      ["tamsin", "These are Avel's. The charter scholars had halls down here. The College had no idea. The Veyrian wing on the left, ours on the right, and in the middle a room where they wrote together."],
      ["seraphineB", "Twenty years ago, Veyr and Avarre agreed on exactly one thing, and it was this room."],
      ["corve", "A sentimental room. The Chancellor wants it kept. Princess, he asked me to tell you he forgives you. Hollowmarch, he asked me to tell you nothing at all."],
      ["ansel", "The plinths along the walls. Some of them are empty."],
      ["garran", "And some of them aren't, and I'd swear they weren't facing this way when we came in."],
    ],
    win: [
      ["corve", "He said the halls would be his. He didn't say they'd be awake."],
      ["tamsin", "Avel wasn't punished. Avel was listened to. Aldren sat down in the dark twenty years ago, and the Throne couldn't hear the realm, so it heard the nearest people instead. A whole city of scholars who knew exactly what it was."],
      ["garran", "And what did they believe?"],
      ["tamsin", "That he shouldn't be king."],
      [null, "Nobody speaks for a while. Then Seraphine reads the joint page aloud, both halves, in both languages, the way it was written."],
      ["wren", "So the fire was the answer."],
      ["seraphineB", "Or the fire was Aldren, burning what had answered him. Five accounts, Tamsin. You said they could all be partly true."],
      ["tamsin", "The old empire ended the same way, if the Avarran note is right. Only it wasn't one city that answered. It was everyone. And nothing burned. Their capital just... emptied."],
    ],
    lose: [
      [null, "The halls fall still. (The common room opens on turn 4. Seraphine can talk Calder over to your side: move her next to him and choose Talk.)"],
    ],
  },
  {
    act: 3,
    id: "kings",
    foeLevel: 13,
    title: "Chapter 11 · The Kings Who Were Asked",
    place: "The processional way of a buried capital",
    map: "kings",
    mood: "deep",
    sealed: true,
    rules: {
      seize: 1,
      commander: true,
      economy: false,
      turnLimit: 16,
    },
    scenario: {
      foeGrowth: 4, // the enemy are veterans too: a few levels of growth each
      depth: 3,
      seizers: ["blue"],
      shifts: [
        {
          turn: 4,
          tiles: [[4, 8], [5, 8], [14, 8], [15, 8]],
          note: "The aisle walls sink into the floor. There were more statues behind them.",
        },
        {
          turn: 8,
          tiles: [[4, 16], [5, 16], [14, 16], [15, 16], [2, 21], [2, 22], [3, 22], [4, 22], [5, 22], [17, 21], [17, 22], [16, 22], [15, 22], [14, 22]],
          note: "The hall opens all the way to the bottom.",
        },
      ],
      reinforce: [
        {
          turn: 3,
          side: "red",
          at: [9, 9],
          note: "One of the kings steps down off its plinth, into your way.",
          units: [
            {
              cls: "duelist",
              name: "A carved king",
              look: "statue",
              tag: "throne",
            },
            {
              cls: "reaver",
              name: "A carved king",
              look: "statue",
              tag: "throne",
            },
          ],
        },
        {
          turn: 6,
          side: "red",
          at: [9, 15],
          note: "Two queens come down from the far plinths.",
          units: [
            {
              cls: "arcanist",
              name: "A carved queen",
              look: "statue",
              tag: "throne",
              items: ["gale"],
            },
            {
              cls: "archer",
              name: "A carved queen",
              look: "statue",
              tag: "throne",
            },
          ],
        },
        {
          turn: 10,
          side: "red",
          at: [9, 20],
          note: "Two more kings come down to meet you.",
          units: [
            {
              cls: "reaver",
              name: "A carved king",
              look: "statue",
              tag: "throne",
            },
            {
              cls: "arcanist",
              name: "A carved queen",
              look: "statue",
              tag: "throne",
              items: ["thunder"],
            },
          ],
        },
      ],
      visits: [
        {
          at: [6, 6],
          title: "The first plinth",
          item: "elixir",
          ev: {
            event: "The Kings Who Were Asked",
            source: "The first plinth",
          },
          text: "An inscription in the old tongue, and under it, scratched by some later visitor, a translation: ASKED. SAT. THE REALM ANSWERED: YES. The statue beside it has no face. It was carved before anyone thought kings needed one.",
        },
        {
          at: [13, 6],
          title: "The Empress's plinth",
          item: "vulnerary",
          ev: {
            event: "The Kings Who Were Asked",
            source: "The Empress Ilse's plinth",
          },
          text: "ILSE. ASKED. SAT. THE WHOLE WORLD ANSWERED: YES. Carved around the base, small and careful: a market, a harbour, a wedding, a marshal kneeling with a signet held out in both hands. Whoever made this loved her, and loved the city she ruled.",
        },
        {
          at: [6, 10],
          title: "The last emperor's plinth",
          ev: {
            event: "The Kings Who Were Asked",
            source: "The last emperor's plinth",
          },
          text: "VARO. ASKED OUT OF SEASON. THE WHOLE WORLD ANSWERED: NO. The plinth is cracked straight through. There is no statue of him. Under the inscription, a second line in a plainer hand: THE NEXT MORNING, WE BEGAN TO CARVE.",
        },
        {
          at: [13, 10],
          title: "Edric's plinth",
          item: "elixir",
          ev: {
            event: "The Kings Who Were Asked",
            source: "Edric's plinth",
          },
          text: "EDRIC. ASKED. WOULD NOT SIT. Underneath, in smaller letters, by a different hand: SO THAT THE REALM WOULD NOT HAVE TO ANSWER. Of every statue in the hall, his alone faces up the stairs, toward the capital.",
        },
        {
          at: [6, 14],
          title: "Aldren's plinth",
          ev: {
            event: "The Kings Who Were Asked",
            source: "Aldren's plinth",
          },
          text: "ALDREN. ASKED OUT OF SEASON. No statue. The plinth is scorched, the only fire-mark in the hall.",
        },
        {
          at: [13, 14],
          title: "A plinth for a city",
          item: "vulnerary",
          ev: {
            event: "The Kings Who Were Asked",
            source: "The plinth of Avel",
          },
          text: "AVEL. ASKED IN THE KING'S PLACE. ANSWERED. Forty-one small figures are carved around the base, holding hands.",
        },
        {
          at: [6, 18],
          title: "A blank plinth",
          ev: {
            event: "The Kings Who Were Asked",
            source: "A blank plinth",
          },
          text: "Fresh-cut. No name yet. The stone is warm.",
        },
        {
          at: [13, 18],
          title: "A dagger in the stone",
          item: "elixir",
          ev: {
            event: "The Torn Pages",
            source: "A note in Thale's hand",
          },
          text: "A note pinned to the last plinth with a dagger: \"Whoever reads this has the regalia. Turn round. I stopped one king at the bottom; I could not stop the Throne. You will not stop it either. O.T.\"",
        },
      ],
    },
    goal: "Take Wren down the hall to the last stair at the bottom (she must end a move on it), or fell the First King who guards it. The statues hold still until you come near them. The aisles open on turns 4 and 8.",
    blue: [WREN3, SERA, GARRAN3, TAMSIN3, MAUD3, ANSEL3, CORLIS3, ROOK3, KESTREL3, YSOLDE3, CALDER3, ...HOLLOW3],
    red: [
      {
        cls: "warden",
        name: "The First King",
        look: "statue",
        tag: "throne",
        items: ["lance", "javelin"],
        boost: {
          hp: 26,
          str: 6,
          skl: 4,
          def: 5,
          res: 7,
        },
        stay: true,
        boss: true,
        quote: "WHO IS THE KING OF AVARRE.",
      },
      {
        cls: "warden",
        name: "A statue",
        look: "statue",
        tag: "throne",
        stay: true,
      },
      {
        cls: "warden",
        name: "A statue",
        look: "statue",
        tag: "throne",
        stay: true,
      },
      {
        cls: "duelist",
        name: "A statue",
        look: "statue",
        tag: "throne",
      },
      {
        cls: "warden",
        name: "A statue",
        look: "statue",
        tag: "throne",
        stay: true,
      },
      {
        cls: "reaver",
        name: "A statue",
        look: "statue",
        tag: "throne",
      },
      {
        cls: "warden",
        name: "A statue",
        look: "statue",
        tag: "throne",
        stay: true,
      },
      {
        cls: "arcanist",
        name: "A statue",
        look: "statue",
        tag: "throne",
        stay: true,
      },
      {
        cls: "warden",
        name: "A statue",
        look: "statue",
        tag: "throne",
        stay: true,
      },
      {
        cls: "archer",
        name: "A statue",
        look: "statue",
        tag: "throne",
        stay: true,
      },
      {
        cls: "duelist",
        name: "A statue",
        look: "statue",
        tag: "throne",
        stay: true,
      },
      {
        cls: "reaver",
        name: "A statue",
        look: "statue",
        tag: "throne",
        stay: true,
      },
      {
        cls: "warden",
        name: "A statue",
        look: "statue",
        tag: "throne",
      },
      {
        cls: "warden",
        name: "A statue",
        look: "statue",
        tag: "throne",
      },
    ],
    intro: [
      [null, "The stairs come out at the top of a nave so long that the lamps can't find its end. It slopes down. Along both sides, on plinths, stand statues of kings and queens in robes no tailor has cut for a thousand years."],
      ["tamsin", "This isn't a cellar. This is a street. Look at the gutters, the kerbs, the ruts. Carts came down here. This was a city, out in the open, under the sky."],
      ["rook", "The elders tell a story about a city that asked a question so loud the sky fell in on it."],
      ["seraphineB", "Veyr's priests tell the same story, and say the Star put it out for pride. Avarre's say the Star heard it. That's why there are two churches."],
      ["ansel", "Mine is the one that says it heard."],
      ["garran", "They're all facing down the hall. All of them but one."],
    ],
    win: [
      ["throne", "WHO IS THE KING OF AVARRE."],
      ["wren", "It talks."],
      ["tamsin", "Wait. Say that again. Those words, that tune. That's the coronation rite. Every king of Avarre has been crowned with it, in a language nobody has spoken for a thousand years. We thought it was a blessing. It's the question."],
      ["garran", "And the response the congregation sings back? The part everyone learns as children?"],
      ["tamsin", "Is the answer. We've been answering it for nineteen kings without knowing."],
      ["throne", "WHO IS THE KING OF AVARRE."],
      ["seraphineB", "It isn't asking us. Listen. It's asking past us, up the stairs."],
      [null, "Far above, in the capital, a quarter of a million people stop what they are doing and look at the floor."],
      ["wren", "Then we get to the bottom before anyone answers."],
    ],
    lose: [
      [null, "The kings stand still again, all of them facing down. (Wren must end a move on the last stair, below the nave. The statues hold their places until you come close; the aisles open on turns 4 and 8.)"],
    ],
  },
  {
    act: 3,
    id: "star",
    foeLevel: 14,
    title: "Chapter 12 · The King's Star",
    place: "The bottom of the shaft, as the Star comes overhead",
    map: "star",
    mood: "deep",
    sealed: true,
    rules: {
      seize: 2,
      commander: true,
      economy: false,
      turnLimit: 20,
    },
    scenario: {
      foeGrowth: 3, // the enemy are veterans too: a few levels of growth each
      depth: 4,
      seizers: ["blue"],
      timeWin: "red",
      star: {
        axis: "y",
        from: 0,
        to: 29,
        width: 3,
      },
      shifts: [
        {
          turn: 5,
          tiles: [[11, 18], [12, 18], [11, 19], [12, 19]],
          note: "The broken bridge folds down into stairs. The Throne is making a way for the regalia.",
        },
        {
          turn: 9,
          tiles: [[11, 22], [12, 22], [11, 23], [12, 23], [11, 24], [12, 24], [11, 25], [12, 25]],
          note: "The shaft opens straight down to the floor.",
        },
      ],
      reinforce: [
        {
          turn: 4,
          side: "red",
          at: [2, 10],
          note: "Statues step out of the shaft wall to bar the way!",
          units: [
            {
              cls: "warden",
              name: "A statue",
              look: "statue",
              tag: "throne",
            },
            {
              cls: "duelist",
              name: "A statue",
              look: "statue",
              tag: "throne",
            },
          ],
        },
        {
          turn: 4,
          side: "red",
          at: [21, 10],
          note: null,
          units: [
            {
              cls: "warden",
              name: "A statue",
              look: "statue",
              tag: "throne",
            },
          ],
        },
        {
          turn: 8,
          side: "red",
          at: [6, 18],
          note: "More of the old city wakes on the ledges below.",
          units: [
            {
              cls: "reaver",
              name: "A statue",
              look: "statue",
              tag: "throne",
            },
            {
              cls: "archer",
              name: "A statue",
              look: "statue",
              tag: "throne",
            },
          ],
        },
        {
          turn: 12,
          side: "red",
          at: [11, 27],
          note: "The carved city on the shaft floor stands up. They are guarding the Throne from you.",
          units: [
            {
              cls: "warden",
              name: "A statue",
              look: "statue",
              tag: "throne",
            },
            {
              cls: "warden",
              name: "A statue",
              look: "statue",
              tag: "throne",
            },
            {
              cls: "duelist",
              name: "A statue",
              look: "statue",
              tag: "throne",
            },
          ],
        },
      ],
      visits: [
        {
          at: [2, 4],
          title: "The bearers' alcove",
          item: "elixir",
          ev: {
            event: "The Kings Who Were Asked",
            source: "The bearers' alcove",
          },
          text: "Hooks in the wall for three things: a crown, a sceptre, a ring. Above them, scratched by many hands over many centuries in many alphabets: I WAS ASKED. I CAME BACK UP.",
        },
        {
          at: [21, 4],
          title: "The Chancellor's camp",
          item: "vulnerary",
          ev: {
            event: "The Chancellor",
            source: "The Chancellor's journal",
          },
          text: "A Veyrian bedroll and a journal. The last entry: \"Day 7,302. Twenty years since I stood in Avel as Veyr's envoy and watched it burn, and understood. Not a punishment. An answer. A city answered a question, and the question was obeyed. Give me the regalia and I will be the question.\"",
        },
        {
          at: [2, 30],
          title: "The fifth page",
          item: "elixir",
          ev: {
            event: "The Torn Pages",
            source: "Torn page V",
          },
          text: "\"...whoever holds none is burned by its light. Whoever holds all of them is not crowned. They become the realm's answer, and the Throne asks through them for as long as they live. This is why the kings stopped coming down.\" The page is whole. Somebody tore it out to keep it, not to hide it.",
        },
        {
          at: [21, 30],
          title: "A satchel from Avel",
          item: "vulnerary",
          ev: {
            event: "The Burning of Avel",
            source: "The undelivered letter",
          },
          text: "A satchel with the charter seal on it, twenty years in the dark. Inside is the copyist's letter that never reached the king: \"Tell him: if he must ask, ask with the Star, and ask the realm first. Out loud, in every square. Then the Throne has nothing to listen for but what everyone already said.\"",
        },
        {
          at: [11, 29],
          title: "The floor of the well",
          ev: {
            event: "The Empire Below",
            source: "The floor of the well",
          },
          text: "The floor of the shaft was a square once, under the open sky: a well-head in the middle, worn steps round it where people sat to talk. The statues down here are not kings. They hold baskets, ledgers, lutes, children. Round the well-head, in the old tongue and in a later scholar's translation: WE ARE THE ANSWER. WE STAY SO THAT NO ONE HAS TO. LET OUR CHILDREN NOT KNOW OUR NAME. Every one of them has a silver mark on its left hand.",
        },
      ],
    },
    goal: "Fell Chancellor Morvane or wound him below half and let Seraphine talk him down, or take the Throne at the bottom of the shaft and hold it, before the King's Star stands overhead at the end of turn 20. Its light comes down the shaft a little each turn: it heals whoever carries the regalia and burns everyone else.",
    blue: [WREN3, SERA, GARRAN3, TAMSIN3, MAUD3, ANSEL3, CORLIS3, ROOK3, KESTREL3, YSOLDE3, CALDER3, ...HOLLOW3],
    red: [
      {
        cls: "arcanist",
        name: "Chancellor Aurel Morvane",
        look: "chancellor",
        items: ["thunder", "lamplight", "elixir"],
        boost: {
          hp: 22,
          mag: 6,
          skl: 6,
          spd: 3,
          def: 4,
          res: 6,
        },
        stay: true,
        boss: true,
        quote: "Twenty years ago I watched a city answer a question. I have wanted to be the one asking ever since.",
        talk: {
          by: "Princess Seraphine",
          wounded: true,
          lines: [
            ["seraphineB", "Chancellor. The copyist from Avel said a man in Veyrian grey took her letter off her. Twenty years ago."],
            ["chancellor", "I was Veyr's envoy. Letters were my business."],
            ["seraphineB", "You read it. Ask the realm first, out loud, and the Throne has nothing to listen for. You knew how to do this safely for twenty years, and you hid it, because if everyone is asked, nobody gets to be the one asking."],
            ["chancellor", "...Yes."],
            ["seraphineB", "That's the point. Put your hands down. You're coming back up with us, and you'll be asked like everyone else."],
            ["chancellor", "Highness. I raised you to be a queen."],
            ["seraphineB", "You raised me to be a chair. Hands down."],
          ],
        },
      },
      {
        cls: "warden",
        look: "veyr",
        stay: true,
      },
      {
        cls: "warden",
        look: "veyr",
        stay: true,
      },
      {
        cls: "archer",
        look: "veyr",
        stay: true,
      },
      {
        cls: "arcanist",
        look: "veyr",
        stay: true,
      },
      {
        cls: "reaver",
        look: "veyr",
      },
      {
        cls: "reaver",
        look: "veyr",
      },
      {
        cls: "duelist",
        look: "veyr",
      },
      {
        cls: "duelist",
        look: "veyr",
      },
      {
        cls: "archer",
        look: "veyr",
      },
      {
        cls: "warden",
        look: "veyr",
      },
      {
        cls: "warden",
        name: "A statue",
        look: "statue",
        tag: "throne",
        stay: true,
      },
      {
        cls: "warden",
        name: "A statue",
        look: "statue",
        tag: "throne",
        stay: true,
      },
      {
        cls: "archer",
        name: "A statue",
        look: "statue",
        tag: "throne",
        stay: true,
      },
      {
        cls: "archer",
        name: "A statue",
        look: "statue",
        tag: "throne",
        stay: true,
      },
      {
        cls: "duelist",
        name: "A statue",
        look: "statue",
        tag: "throne",
        stay: true,
      },
    ],
    intro: [
      [null, "The bottom of the world. The stairs end on a ledge above a shaft so deep the lamps light nothing below. Ledges spiral down its walls. Straight up, impossibly far, there is a pinprick of white: the King's Star, almost overhead. Its light is coming down the shaft."],
      ["chancellor", "Princess. You came after all. And you brought the regalia, which is more than I hoped for."],
      ["seraphineB", "You told me it would crown me."],
      ["chancellor", "It would have, for about as long as Avel lasted. I was Veyr's envoy to the charter, you know. I stood in the square and watched a city answer a question, and the question was obeyed. Every king who ever lived wanted that. None of them were honest enough to say so."],
      ["tamsin", "It doesn't crown anyone. It turns them into its voice."],
      ["chancellor", "Yes. Imagine it. Two kingdoms asked at once, by me, and believing whatever they answer."],
      ["wren", "How do you know a king when he isn't wearing a crown?"],
      ["chancellor", "You don't. That is the beauty of it. You only need to know who is asking."],
      ["throne", "WHO IS THE KING OF AVARRE."],
      ["garran", "Down. All of us. Keep the regalia in the light and everyone else out of it."],
    ],
    win: [
      ["chancellor", "Twenty years... I only ever wanted to ask one question."],
      ["seraphineB", "You asked it. Get up, Chancellor. You're not dying down here. You're going to live long enough to hear the answer."],
      [null, "The Star stands almost overhead. Its light reaches the floor of the shaft and lies across the Throne like a hand. The crown, the sceptre and the ring are humming, all three, the same note."],
      ["throne", "WHO IS THE KING OF AVARRE."],
      ["garran", "It's yours to answer, Wren. Whatever we do, you're the one who carried them down."],
      ["wren", "Then I want to hear from all of you first."],
      ["tamsin", "The College would bury it. Seal the shaft with the pages inside, and let the next Star rise over nothing."],
      ["seraphineB", "Veyr would sit. I would sit, if you asked me. Someone has to be its voice for the next hundred and nine years, or it will choose one."],
      ["corlis", "Break them. Crown, sceptre, ring. Then nobody sits in that chair, and nobody has to."],
      ["garran", "Your father wanted a king who deserved it. Sit, and be one."],
      ["ansel", "The copyist's letter said: ask the realm first, out loud. Then it has nothing to listen for."],
      ["tamsin", "The people on the floor built it for that: a whole city deciding something together. Then kings sat in it, and the city buried itself to stop them. They weren't gods, Wren. They just didn't know how to use it yet."],
    ],
    ending: {
      prompt: "The Star is overhead and the Throne is asking. What does Wren do with the regalia?",
      options: [
        {
          key: "restore",
          title: "The Asked Queen",
          label: "Sit in the Throne, and answer: \"I am.\"",
          lines: [
            [null, "Wren sits. The regalia go quiet in her hands."],
            ["throne", "WHO IS THE KING OF AVARRE."],
            ["wren", "I am."],
            [null, "In the capital a quarter of a million people hear her voice inside their own heads, and most of them believe it. Most is enough. The Throne is still."],
            [null, "Queen Wren of Avarre comes back up the stairs a week later. She doesn't wear the crown in public; she says it hums. Once a year she goes down alone and comes back up, and she never says what it asked her."],
            [null, "Legitimacy by blood, and by answer. Whether that is enough is a question for the next Star, a hundred and nine years from now."],
          ],
        },
        {
          key: "destroy",
          title: "The Unasked Realm",
          label: "Break the regalia on the Throne's steps.",
          lines: [
            [null, "Corlis brings the hammer down on the ring first. It doesn't break so much as stop. Then the sceptre. Then the crown."],
            ["throne", "WHO IS THE KING OF"],
            [null, "The Star passes over a silent Throne."],
            [null, "Avarre has no king that year, or the next. The lords who forge crowns go on forging them, and now nothing can say which crown is real, because none of them are. In time the march sends its own people to a council in the capital. So does Greywater. Eventually, so does everyone."],
            ["wren", "How do you know a king when he isn't wearing a crown? You don't. You stop needing to."],
          ],
        },
        {
          key: "veyr",
          title: "The Sister's Answer",
          label: "Give the regalia to Seraphine.",
          lines: [
            [null, "Seraphine takes the crown out of Wren's hands, gently, the way you take something from a sleeping child, and sits."],
            ["seraphineB", "Go home, sister. Go up the stairs and live in the daylight, and don't come down here for me."],
            ["throne", "WHO IS THE KING OF AVARRE."],
            ["seraphineB", "No one. Avarre has a queen in Veyr, and Veyr has a queen under Avarre, and neither of them will ever ask you anything again."],
            [null, "The Throne takes that answer. Two kingdoms wake the next morning to a peace neither of them signed. Seraphine does not come back up. Once a year Wren goes down with a lamp and talks to her, and sometimes, when the Star is up, she answers."],
          ],
        },
        {
          key: "seal",
          title: "The Buried Question",
          label: "Leave the regalia on the Throne and let the College seal the shaft.",
          lines: [
            [null, "They leave the regalia on the Throne and climb."],
            ["tamsin", "The Nine Lamps have buried worse. This time we'll write all of it down, in every language anyone speaks, and then bury the writing too, somewhere else."],
            [null, "Behind the company the College brings the stairs down, stratum by stratum: the empire's street, Avel's halls, the cellars, the brick. Under all that stone the question goes on being asked, to no one."],
            [null, "In a hundred and nine years the Star will rise again. Somewhere in the College a page is waiting for whoever is alive then. It begins: \"We were asked, and we did not answer...\""],
          ],
        },
        {
          key: "activate",
          title: "The Realm Answers",
          label: "Climb back up and ask the realm, out loud, before the Throne does.",
          lines: [
            [null, "Wren sets the regalia on the Throne's steps and turns to the stairs."],
            ["wren", "It wants to know who the king is, and it listens to what people believe. So we ask them first. All of them. Out loud."],
            ["tamsin", "It's what the well was built for, before anyone thought to put a king in the chair. Nobody has ever once used it the way it was meant."],
            [null, "The climb back to the light takes nine days. It takes Avarre the rest of the season to answer: in squares and villages, in the forty-seventh village no census counts, in the ruins of Avel where Veyrian and Avarran officers still meet to talk."],
            [null, "When the Star stands overhead for the last night of its season, the realm already knows what it believes. The Throne asks. A quarter of a million people answer at once, out loud, and not one of them says a name."],
            ["throne", "..."],
            [null, "What happened next is in the torn pages, which are not torn any more. The College keeps them out in the open, where anyone can read them."],
          ],
        },
      ],
    },
    epilogue: [
      [null, "Hollowmarch, the next spring. The mill is rebuilt. The forty-seventh village has been added to the census, at its own request."],
      ["garran", "Wren. When you were small you wanted to call me something, and I never let you."],
      ["wren", "I know."],
      ["garran", "I was afraid it would put a crown on you. The wrong one. It's too late for that now, one way or another."],
      ["wren", "Father, then. Pass the bread."],
      [null, "End of The Ash Crown."],
    ],
    lose: [
      [null, "The Star stands overhead. The Throne asks once more, and this time someone answers. (The light comes down the shaft a row or so each turn: it heals whoever carries the regalia and burns everyone else. The bridge opens on turn 5 and the shaft floor on turn 9.)"],
    ],
  },
];
