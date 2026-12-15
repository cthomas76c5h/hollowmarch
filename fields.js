// Painted battlefields. Each is one composed picture (see art/) over a rules grid the engine reads.
// A field registers itself with the engine as a map, so battles on it are played by the same rules as everywhere else.
import * as E from './rules/engine.js';
import { drawFord, OX as FORD_X, OY as FORD_Y, rows as FORD_ROWS } from './ford.js';
import { makeFordWide, rows as FORDWIDE_ROWS } from './fordwide.js';
import { drawGreywater, OY as GREY_Y, rows as GREY_ROWS } from './greywater.js';
import { drawCamp, OY as CAMP_Y, rows as CAMP_ROWS, DEPLOY as CAMP_DEPLOY, KEEP as CAMP_KEEP } from './camp.js';
import { drawCrownfall, OY as CROWN_Y, rows as CROWN_ROWS, ENTRIES as CROWN_ENTRIES } from './crownfall.js';
import { drawCassiel, drawHarbour, OY as CS_Y } from './cassiel.js';
import { drawAvel, drawLamps, OY as AV_Y } from './avel.js';
import { drawFerry, OY as TH_Y } from './ferry.js';
import { ROWS as TH_ROWS, DEPLOY as TH_DEPLOY, KEEP as TH_KEEP } from './rules/thmap.js';
import { drawThrone, drawSquare, drawCellars, drawWay, drawShaft, OY as TB_Y } from './throne.js';
import { ROWS as SH_ROWS, DEPLOY as SH_DEPLOY, DEPLOY_ASIDE as SH_ASIDE, FOLK_IN as SH_FOLK_IN, FOLK_ASIDE as SH_FOLK_ASIDE, KEEP as SH_KEEP } from './rules/shmap.js';
import { ROWS as KG_ROWS, DEPLOY as KG_DEPLOY, KEEP as KG_KEEP } from './rules/kgmap.js';
import { ROWS as CE_ROWS, DEPLOY as CE_DEPLOY, KEEP as CE_KEEP, DESK as CE_DESK } from './rules/cemap.js';
import { ROWS as SQ_ROWS, DEPLOY as SQ_DEPLOY, KEEP as SQ_KEEP, KEEP_WELL as SQ_KEEP_WELL } from './rules/sqmap.js';
import { ROWS as TB_ROWS, DEPLOY as TB_DEPLOY, KEEP as TB_KEEP } from './rules/tbmap.js';
import { ROWS as AV_ROWS, DEPLOY as AV_DEPLOY, KEEP as AV_KEEP, LAMP_ROWS as AVL_ROWS, LAMP_DEPLOY as AVL_DEPLOY, LAMP_KEEP as AVL_KEEP } from './rules/avmap.js';
const px16 = (x) => x * 16;
import { ROWS as CS_ROWS, DEPLOY as CS_DEPLOY, KEEP as CS_KEEP, CHAIN_ROWS, CHAIN_DEPLOY, CHAIN_KEEP } from './rules/csmap.js';
import { drawHollowwood, drawHollowway, OY as HW_Y, rows as HW_ROWS, DEPLOY as HW_DEPLOY, KEEP as HW_KEEP, WAY_ROWS, WAY_DEPLOY, WAY_KEEP } from './hollowwood.js';
import { drawLamphouse, OX as LAMP_X, OY as LAMP_Y, rows as LAMP_ROWS, DEPLOY as LAMP_DEPLOY, KEEP as LAMP_KEEP, LEVELS as DEEP } from './lamphouse.js';

import { remapper, rekey } from './rules/wide.js';
import * as SALT from './rules/wide-saltmere.js';
import { makeSaltWide } from './saltwide.js';
import * as FORD from './rules/wide-ford.js';
import * as CAMP from './rules/wide-camp.js';
import { makeCampWide } from './campwide.js';
import * as GREY from './rules/wide-greywater.js';
import { makeGreyWide } from './greywide.js';
import * as CROWN from './rules/wide-crownfall.js';
import { makeCrownWide } from './crownwide.js';
import * as HWWIDE from './rules/wide-hollowwood.js'; // the forty-seventh village at 36×26 (docs/EXPANSION.md)
import { makeHollowwoodWide } from './hwwide.js';
import * as WAY from './rules/wide-hollowway.js';
import { makeHollowwayWide } from './waywide.js';
import * as CS_WIDE from './rules/wide-cassiel.js'; // Chapter 6's quarter at 32×24 (docs/EXPANSION.md)
import { makeCassielWide } from './cassielwide.js';
import * as HARBOUR from './rules/wide-harbour.js';
import { makeHarbourWide } from './harbourwide.js';
import { AVEL as AVELW, LAMPS as LAMPSW } from './rules/wide-avel.js';
import { makeAvelWide } from './avelwide.js';
import * as EXILE from './rules/wide-exile.js';
import { makeFerryWide } from './ferrywide.js';
import * as SQW from './rules/wide-square.js';
import { makeSquareWide } from './squarewide.js';
import { THRONE as THRONE_WIDE, CELLARS as CELLARS_WIDE } from './rules/wide-throne.js';
import { makeThroneWide, makeCellarsWide } from './thronewide.js';
import { PROCESSIONAL, SHAFT } from './rules/wide-deep.js';
import { makeProcessionalWide } from './processionalwide.js';
import { makeShaftWide } from './shaftwide.js';
const HM = window.HM;

/**
 * An Act I field given more physical space (docs/EXPANSION.md): the same place, its landmarks where they were, more
 * ground between and past its old edges, painted natively at 20px. `old` is the original field, kept for regression
 * (and for whatever was written in its coordinates: game.js relocates every chapter and scene onto the new ground).
 * data: rules/wide-*.js (ROWS, XS, YS, MOVES, DEPLOY, KEEP, MOVED, PLACES?); painted: { W, H, draw, front?, ambience? }.
 */
function widen(old, data, painted, extra = {}) {
  const remap = remapper({ xs: data.XS, ys: data.YS, moves: data.MOVES });
  return {
    name: old.name, rows: data.ROWS, W: painted.W, H: painted.H, T: painted.T || 20, x0: 0, y0: 0,
    draw: painted.draw, front: painted.front || (() => {}), ambience: painted.ambience || {},
    deploy: data.DEPLOY, keep: data.KEEP, hold: old.hold,
    places: data.PLACES || rekey(old.places, remap),
    caches: (old.caches || []).map((c) => ({ ...c, at: (data.MOVED && data.MOVED.places && data.MOVED.places[c.title]) || remap(c.at[0], c.at[1]) })),
    visitAt: {}, reinforceAt: [], remap, moved: data.MOVED || {}, old, ...extra,
  };
}

// The Twin Fords at the director's map standard (docs/DIRECTION.md, "Battlefield scale and camera"): 36×26, larger
// than the screen, seen through the camera, painted natively at tile pitch T (20: the approved standard, Dec 15).
// The prototype for the bigger maps (prototype.js, index.html?proto=ford); Chapter 1 still fights on the old 'ford'.
function fordWide(T) {
  const F = makeFordWide(T), MILL_SMOKE = F.MILL_SMOKE;
  return {
    name: 'The Twin Fords',
    rows: FORDWIDE_ROWS, W: F.W, H: F.H, T,
    x0: 0, y0: 0,
    draw: (c, t) => F.draw(c, t),
    front: () => {},
    ambience: { weather: ['pollen'], smoke: [MILL_SMOKE], lights: [{ x: MILL_SMOKE[0], y: MILL_SMOKE[1] + Math.round(40 * T / 16), r: Math.round(18 * T / 16), c: 'E', flicker: 0.25 }], wind: 0.5 },
    deploy: {
      // on alternate squares (a checkerboard), so no one stands directly above anyone else: tall figures don't overlap
      blue: [[3, 11], [5, 9], [5, 13], [2, 9], [2, 13], [7, 11], [4, 7], [4, 15], [7, 8], [7, 14]], // spread: no two slots side by side (the Dec 15 review)
      red: [[32, 13], [22, 4], [21, 5], [23, 5], [27, 9], [26, 8], [28, 10], [24, 10], [23, 11], [25, 11], [20, 7], [20, 12], [31, 14], [33, 12], [30, 22], [24, 19]], // (the last two: the farms' first raiders, beside the farms, not in them)
    },
    keep: { blue: [3, 11], red: [32, 13] },
    places: { '3,11': "The march's keep", '9,4': 'The watch post', '22,4': 'The mill, burning', '28,2': "The miller's cottage", '27,9': 'The Pennant camp',
      '32,13': "Odo Brask's camp", '24,10': 'The hilltop cairn', '6,16': 'The hamlet', '28,20': 'A farmstead', '33,23': 'A farmstead', '25,18': 'The ferry-house' },
    visitAt: {},
  };
}

export const FIELDS = {
  saltmere: {
    name: 'Saltmere Harbor',
    rows: HM.saltmere.rows,
    y0: 2, // the picture sits 2px down on the 180px screen
    draw: (c, t) => HM.drawField(c, t, 2),
    front: (c) => HM.drawFront(c, 2),
    ambience: { weather: ['embers'], smoke: [[70, 10], [150, 6], [182, 9]], wind: 0.3,
      lights: [{ x: 226, y: 68, r: 14, c: 'F', flicker: 0.15 }, { x: 244, y: 78, r: 14, c: 'F', flicker: 0.15 }, { x: 194, y: 100, r: 14, c: 'F', flicker: 0.15 }, { x: 170, y: 132, r: 14, c: 'F', flicker: 0.15 }] },
    deploy: {
      blue: [[1, 3], [3, 4], [2, 2], [0, 4], [1, 6], [2, 4]],
      red: [[12, 5], [15, 5], [9, 3], [8, 2], [16, 2], [11, 8], [6, 7], [13, 3], [5, 9], [15, 4]],
    },
    keep: { blue: [1, 3], red: [17, 5] }, // red's "keep" is the end of the pier: the ship
    places: {
      '1,1': "A baker's door", '9,1': "The chandler's", '3,6': 'A shuttered house', '15,1': 'The harbour shrine',
      '17,5': 'The ship', '7,5': 'The old well', '10,9': 'The stone hand', '11,9': 'The stone hand',
    },
    // visits re-placed onto the painted town (the chapter's text, this map's doors)
    visitAt: { "A baker's door": [1, 1], "The chandler's": [9, 1], 'A shuttered house': [3, 6], 'The harbour shrine': [15, 1] },
  },
  // The Twin Fords at the director's map standard (docs/DIRECTION.md, "Battlefield scale and camera"): 36×26, larger
  // than the screen, seen through the camera. The prototype for the bigger maps (prototype.js, index.html?proto=ford);
  // Chapter 1 still fights on the old 'ford' until the prototype has been played and judged.
  fordwide: fordWide(20),
  // the same field at the original 16px pitch: kept to check the game at both tile sizes (index.html?proto=ford&tile=16)
  fordwide16: fordWide(16),
  ford: {
    name: 'The Twin Fords',
    rows: FORD_ROWS,
    x0: FORD_X, y0: FORD_Y, // a 14×10 grid set in a 320×180 picture of the country around it
    draw: (c, t) => drawFord(c, t),
    front: () => {},
    ambience: { weather: ['pollen'], smoke: [[296, 50]], lights: [{ x: 296, y: 58, r: 16, c: 'E', flicker: 0.25 }], wind: 0.5 },
    deploy: { blue: [[1, 4], [1, 5], [0, 3], [0, 6], [3, 3], [2, 6]], red: [[12, 5], [12, 4], [13, 6], [13, 3], [10, 6], [11, 3]] },
    keep: { blue: [2, 5], red: [11, 4] }, // the engine's mirror map, unfolded
    places: {},
    visitAt: {},
    // what only the Lamplighter's Lantern shows (engine.js lampReveal): one on each field, off the line of battle
    caches: [{ at: [10, 0], title: 'A tin box in the alder roots', item: 'elixir', text: "Somebody at the ferry buried their savings where the river couldn't find them. The lantern could. Inside, wrapped in oilcloth: a physician's elixir, sealed with wax." }],
  },
  greywater: {
    name: 'Greywater',
    rows: GREY_ROWS,
    y0: GREY_Y,
    draw: (c, t, B) => drawGreywater(c, t, B), // the siege changes the ground: the bridge, the moat
    front: () => {},
    ambience: { weather: ['rain'], wind: 0.6 }, // Greywater: the grey water, and the rain on it
    hold: ['red'], // the garrison keeps to its posts until the company comes close
    deploy: {
      // a loose checkerboard, so nobody starts hidden behind the figure in front (24px figures on 16px tiles)
      blue: [[2, 9], [1, 8], [3, 8], [1, 10], [3, 10], [0, 9], [4, 9], [2, 7], [0, 7], [5, 8], [4, 7]],
      // Vantry on his keep, the household in the courtyard, a warden on the gate, a duelist at the bridge foot,
      // an arcanist in the south wood and an archer on the hill by the moat
      red: [[15, 3], [14, 3], [16, 3], [13, 2], [17, 2], [13, 4], [17, 4], [15, 5], [14, 7], [15, 2], [12, 8], [10, 0]],
    },
    keep: { blue: [2, 9], red: [15, 3] },
    caches: [], // Greywater's lantern-find is a way in, not a thing: the postern (siege.js)
    places: {
      '15,3': "The false king's keep", '15,5': 'The gatehouse', '15,6': 'The drawbridge', '18,7': 'The sluice-gate', '16,7': 'The gate-stone', '14,7': 'The bridge foot', '7,2': "The miller's widow",
      '10,4': 'A Lamp safehouse', '9,9': 'A tenant farm', '17,9': "A fishers' hamlet",
    },
    visitAt: { 'The sluice-gate': [18, 7], 'The gate-stone': [16, 7], 'A tenant farm': [9, 9], "The miller's widow": [7, 2], 'A Lamp safehouse': [10, 4], "A fishers' hamlet": [17, 9] },
  },
  crownfall: {
    name: 'Crownfall Vale',
    rows: CROWN_ROWS,
    y0: CROWN_Y,
    draw: (c, t, B) => drawCrownfall(c, t, B), // the meltwater changes the ground: the ford
    front: () => {},
    ambience: { weather: ['pollen'], wind: 0.7 },
    deploy: {
      blue: [[3, 5], [2, 4], [3, 4], [4, 4], [2, 5], [4, 5], [2, 6], [3, 6], [5, 5]], // inside the castle, and one in the gate
      red: [[17, 5], [16, 4], [18, 4], [16, 5], [18, 6], [15, 6], [17, 6], [18, 5], [16, 6], [17, 4]], // round the princess's pavilion (kept packed: spread out, Veyr reaches the castle faster and the company's wins halve)
    },
    keep: { blue: [3, 5], red: [17, 5] },
    reinforceAt: CROWN_ENTRIES, // the chapter's columns, in order, come in here
    places: {
      '3,5': 'The castle keep', '5,5': 'The castle gate', '17,5': "The princess's pavilion", '12,3': 'The imperial bridge', '11,6': 'The ford',
      '10,9': 'The valley bridge', '9,3': 'The old watchtower', '13,7': 'The head of Crownfall', '14,7': 'The crown of Crownfall', '14,8': 'The crown of Crownfall', '8,0': 'The north pass',
      '6,1': 'Border shepherds', '7,7': 'The old watch house', '16,2': 'A Veyrian deserter', '16,8': 'A hilltop shrine',
    },
    visitAt: { 'Border shepherds': [6, 1], 'The old watch house': [7, 7], 'A Veyrian deserter': [16, 2], 'A hilltop shrine': [16, 8] },
  },
};

// the forty-seventh village, in the Hollowwood (Act II's first region): the fire is drawn from the battle's own ground
FIELDS.hollowwood = {
  name: 'The Forty-Seventh Village', rows: HW_ROWS, y0: HW_Y,
  draw: (c, t, B) => drawHollowwood(c, t, B), front: () => {},
  ambience: { weather: ['embers'], smoke: [[17 * 16 + 8, HW_Y + 2 * 16], [17 * 16 + 8, HW_Y + 8 * 16]], wind: 0.4, fireflies: 6 },
  deploy: HW_DEPLOY, keep: HW_KEEP,
  places: { '0,5': "The elders' long-house", '12,1': 'The counting-house', '4,4': 'The star shrine', '11,5': 'The fire-ditch sluice', '19,5': 'The road east',
    '6,1': "The weaver's house", '10,3': "The smith's house", '7,6': 'A house on the green', '10,8': "The bee-keeper's house", '2,5': 'The brook ford' },
  visitAt: {},
  caches: [{ at: [8, 0], title: 'A cache under the hazel', item: 'elixir', text: 'Wrapped in oiled bark at the foot of the hazel: a flask, and a knot of grey wool tied round its neck. Somebody counted it, and left it for whoever came next.' }],
};

// the way under the leaves: the old wood west of the village (Rook's battle); Rook's ways are drawn as they open
FIELDS.hollowway = {
  name: 'The Way Under the Leaves', rows: WAY_ROWS, y0: HW_Y,
  draw: (c, t, B) => drawHollowway(c, t, B), front: () => {},
  ambience: { weather: ['embers'], smoke: [[5 * 16, HW_Y], [14 * 16, HW_Y]], wind: 0.5, fireflies: 4 },
  deploy: WAY_DEPLOY, keep: WAY_KEEP,
  places: { '8,5': 'The old bridge', '6,8': 'The stream ford', '0,4': 'The steadings path', '0,5': 'The steadings path', '0,6': 'The steadings path', '18,5': "The village's west edge" },
  visitAt: {},
  caches: [],
};

// Cassiel at night (Act II): the moneychangers' quarter, and the harbour chain below it (cassiel.js)
FIELDS.cassiel = {
  name: 'Cassiel', rows: CS_ROWS, y0: CS_Y,
  draw: (c) => drawCassiel(c), front: () => {},
  ambience: { wind: 0.3, smoke: [[px16(11), CS_Y + 16], [px16(4), CS_Y + 100]], lights: [{ x: px16(2) + 8, y: CS_Y + 24, r: 18, c: 'E', flicker: 0.3 }, { x: px16(13) + 8, y: CS_Y + 120, r: 18, c: 'E', flicker: 0.3 }] },
  deploy: CS_DEPLOY, keep: CS_KEEP,
  places: { '16,1': 'The strongroom', '13,1': "Bain's ledgers", '18,1': 'The hoard', '15,3': 'The vault gate', '15,4': 'The vault stair', '2,1': 'The hill watch post', '13,7': 'The harbour watch post',
    '6,1': 'A counting house', '9,2': 'A counting house', '3,7': 'A counting house', '10,6': 'A counting house', '17,7': 'A counting house', '7,7': "The sailors' chapel", '0,0': 'The old wood' },
  visitAt: {},
  caches: [{ at: [11, 0], title: 'A loose stone in the alley', item: 'elixir', text: 'Behind a stone in the alley wall, a smuggler\'s flask, wrapped in a Veyrian shirt. The lantern finds what the moneychangers missed.' }],
};
FIELDS.harbour = {
  name: 'The Harbour Chain', rows: CHAIN_ROWS, y0: CS_Y,
  draw: (c) => drawHarbour(c), front: () => {},
  ambience: { wind: 0.6, lights: [{ x: px16(16) + 8, y: CS_Y + 56, r: 16, c: 'E', flicker: 0.3 }, { x: px16(3) + 8, y: CS_Y + 152, r: 16, c: 'E', flicker: 0.3 }] },
  deploy: CHAIN_DEPLOY, keep: CHAIN_KEEP,
  places: { '16,3': 'The chain-house winch', '11,5': 'The mole', '11,3': 'The mole', '3,9': 'The harbour watch post', '12,5': 'A landing stage', '13,2': 'A landing stage', '1,7': 'The west quay steps', '18,7': 'The beach under the wall', '9,10': 'A counting house' },
  visitAt: {},
  caches: [],
};

// Avel (Act II): the College ruins at dusk, and the same ground the next night (avel.js)
const AV_PLACES = { '5,1': 'The crown\'s hall', '14,1': 'The chapel-library', '5,7': 'The Veyrian hall', '14,7': 'The east hall', '10,1': 'The north lamp-plinth', '10,7': 'The south lamp-plinth',
  '11,4': 'The reading room', '19,4': 'The stair-house', '0,4': 'The west gate', '12,4': 'The cistern wheel', '1,0': 'The north-west gate', '1,10': 'The south-west gate' };
FIELDS.avel = {
  name: 'Avel', rows: AV_ROWS, y0: AV_Y,
  draw: (c) => drawAvel(c), front: () => {},
  ambience: { wind: 0.4, smoke: [[px16(18), AV_Y + 20], [px16(18), AV_Y + 140]], lights: [{ x: px16(11) + 8, y: AV_Y + 72, r: 18, c: 'E', flicker: 0.3 }] },
  deploy: AV_DEPLOY, keep: AV_KEEP, places: AV_PLACES, visitAt: {},
  caches: [{ at: [8, 9], title: 'A fallen shelf', item: 'elixir', text: 'Under a shelf that fell twenty years ago: a physician\'s flask, still stoppered. The lantern finds what the fire missed.' }],
};
FIELDS.lamps = {
  name: 'The Nine Lamps', rows: AVL_ROWS, y0: AV_Y,
  draw: (c) => drawLamps(c), front: () => {},
  ambience: { wind: 0.2, lights: [{ x: px16(11) + 8, y: AV_Y + 72, r: 14, c: 'E', flicker: 0.4 }] },
  deploy: AVL_DEPLOY, keep: AVL_KEEP, places: { ...AV_PLACES, '19,4': 'The stair-house lamp', '10,1': 'The north lamp', '10,7': 'The south lamp' }, visitAt: {},
  caches: [{ at: [3, 9], title: 'The porters\' niche', item: 'torch', text: 'A niche the College porters kept their torches in. Only a lamp held close shows the door of it.' }],
};

// Thale's exile (Act II): the upper ferry on the Hollow, before dawn (ferry.js)
FIELDS.exile = {
  name: 'The Upper Ferry', rows: TH_ROWS, y0: TH_Y,
  draw: (c) => drawFerry(c), front: () => {},
  ambience: { wind: 0.5, lights: [{ x: px16(11) + 14, y: TH_Y + 30, r: 14, c: 'E', flicker: 0.3 }] },
  deploy: TH_DEPLOY, keep: TH_KEEP, visitAt: {},
  places: { '11,2': 'The ferry landing', '17,5': 'The ferry-house', '10,7': 'The beacon', '16,6': 'The byre', '17,9': 'The mountain path', '0,5': 'The river road west' },
  caches: [{ at: [2, 9], title: 'A drowned skiff', item: 'elixir', text: 'Under the alders, a skiff the river took years ago, and in its locker a physician\'s flask. The lantern finds it.' }],
};

// the capital (Act II's last chapter): the halls under it, and the Throne (throne.js)
FIELDS.throne = {
  name: 'The Throne Below', rows: TB_ROWS, y0: TB_Y,
  draw: (c) => drawThrone(c), front: () => {},
  ambience: { wind: 0, lights: [{ x: px16(17) + 8, y: TB_Y + 3 * 16 + 2, r: 12, c: 'E', flicker: 0.4 }, { x: px16(17) + 8, y: TB_Y + 7 * 16 + 2, r: 12, c: 'E', flicker: 0.4 }] },
  deploy: TB_DEPLOY, keep: TB_KEEP, visitAt: {},
  places: { '0,5': 'The well-stair', '9,5': 'The old well', '19,5': 'The Throne', '1,1': 'The north-west vault', '1,9': 'The south-west vault', '18,1': 'The north-east vault', '18,9': 'The south-east vault' },
  caches: [{ at: [18, 9], title: 'A sapper\'s pack', item: 'elixir', text: 'A pack left in the south-east vault by somebody who meant to come back for it. A physician\'s flask in the bottom.' }],
};

// the square (Act III's first chapter: square.js), the next night: the hub's ground, the gate open, the carts out
FIELDS.square = {
  name: 'The Square', rows: SQ_ROWS, y0: 0,
  draw: (c) => drawSquare(c), front: () => {},
  ambience: { wind: 1 },
  hold: ['red'], // the guard keeps its posts round the gate until somebody comes close
  deploy: SQ_DEPLOY, keep: SQ_KEEP, visitAt: {},
  places: { '9,3': 'The palace steps', '9,2': 'The palace gate', '9,6': 'The well-head', '10,10': 'The south street', '0,8': 'The west street (the way out)', '19,8': 'The east street' },
  caches: [],
};
// the same square, when the Hollow Folk have shown the company the water-road under the well-head
FIELDS.squarewell = { ...FIELDS.square, keep: SQ_KEEP_WELL };

// the processional way under the city that left (Act III, depth 4: processional.js; painted by throne.js)
FIELDS.processional = {
  name: 'The Processional Way', rows: KG_ROWS, y0: TB_Y,
  draw: (c) => drawWay(c), front: () => {},
  ambience: { wind: 0 },
  deploy: KG_DEPLOY, keep: KG_KEEP, visitAt: {},
  places: { '0,5': 'The gate from the city', '19,5': 'The stair down', '15,6': 'An empty plinth', '9,1': 'The north aisle', '9,9': 'The south aisle' },
  caches: [],
};

// the floor of the shaft, the Well-City's square (Act III, depth 6: shaft.js; painted by throne.js)
FIELDS.shaft = {
  name: 'The Floor of the Shaft', rows: SH_ROWS, y0: TB_Y,
  draw: (c) => drawShaft(c), front: () => {},
  ambience: { wind: 0 },
  deploy: { blue: SH_DEPLOY.blue, red: [...SH_DEPLOY.red, ...SH_FOLK_IN] }, keep: SH_KEEP, visitAt: {}, // the city's people in stone in the four gaps
  places: { '0,5': 'The stair down', '14,5': 'The seat on the well-head', '12,5': 'The west gap', '16,5': 'The east gap', '14,2': 'The north gap', '14,8': 'The south gap' },
  caches: [],
};

// the same floor when the company crossed the way above unbroken: the people in stone stood aside, Morvane's wardens in the gaps
FIELDS.shaftaside = { ...FIELDS.shaft, deploy: { blue: SH_DEPLOY.blue, red: [...SH_ASIDE, ...SH_FOLK_ASIDE] } };

// the royal cellars and the charter halls under the palace (Act III, depth 2: genealogist.js; painted by throne.js)
FIELDS.genealogist = {
  name: 'The Royal Cellars', rows: CE_ROWS, y0: TB_Y,
  draw: (c) => drawCellars(c), front: () => {},
  ambience: { wind: 0, lights: [{ x: px16(CE_DESK[0]) + 6, y: TB_Y + CE_DESK[1] * 16 - 2, r: 14, c: 'E', flicker: 0.3 }] },
  deploy: CE_DEPLOY, keep: CE_KEEP, visitAt: {},
  places: { '0,5': 'The stair from the palace', '9,1': 'The north stacks', '9,9': 'The south stacks', '13,5': 'The old wall', '19,5': 'Crewe\'s desk', '19,8': 'The old stair, going down' },
  caches: [],
};

// the wick-room under the lamp-house, in the city with no name (the Zelda slice's guardian)
FIELDS.lamphouse = {
  name: 'The wick-room', rows: LAMP_ROWS, x0: LAMP_X, y0: LAMP_Y,
  draw: (c, t, B) => drawLamphouse(c, t, B), front: () => {},
  ambience: { wind: 0 },
  hold: ['red'], // the keepers keep to their lamps until somebody comes close
  deploy: LAMP_DEPLOY, keep: LAMP_KEEP,
  places: { '7,1': 'The north wick', '7,7': 'The south wick', '13,4': 'The great wick', '0,4': 'The stair' },
  visitAt: {},
  caches: [{ at: [13, 1], title: "The lamplighters' cupboard", item: 'elixir', text: 'Behind a stone that is not quite flush, a cupboard of spare wicks and oil, and one stoppered flask with a sun stamped on it.' }],
};

// the descent below the wick-room (game.js DEEP): the cistern, and the foot of the well
FIELDS.cistern = {
  name: 'The cistern', rows: DEEP.cistern.rows, x0: LAMP_X, y0: LAMP_Y,
  draw: (c, t, B) => drawLamphouse(c, t, B, DEEP.cistern), front: () => {},
  ambience: { wind: 0 },
  hold: ['red'],
  deploy: DEEP.cistern.deploy, keep: DEEP.cistern.keep,
  places: { '7,7': 'The valve', '13,4': 'The stair down', '4,3': 'A walkway', '4,5': 'A walkway', '10,3': 'A walkway', '0,4': 'The stair' },
  visitAt: {}, caches: [],
};
FIELDS.wellfoot = {
  name: 'The foot of the well', rows: DEEP.wellfoot.rows, x0: LAMP_X, y0: LAMP_Y,
  draw: (c, t, B) => drawLamphouse(c, t, B, DEEP.wellfoot), front: () => {},
  ambience: { wind: 0 },
  deploy: DEEP.wellfoot.deploy, keep: DEEP.wellfoot.keep,
  places: { '13,4': 'The ledge', '7,4': 'Under the well', '0,4': 'The stair' },
  visitAt: {}, caches: [],
};

// a roaming band's camp by the road, in the light of the region where the company meets it
for (const [mood, name] of [['day', 'A Pennant camp'], ['dusk', 'A Pennant camp at dusk'], ['deep', 'A Pennant camp in the old forest']]) {
  FIELDS['camp-' + mood] = {
    name, rows: CAMP_ROWS, y0: CAMP_Y,
    draw: (c, t) => drawCamp(c, t, mood), front: () => {},
    ambience: { // the cook fire smokes and lights the ground round it; fireflies come out as the light goes
      smoke: [[16 * 16 + 8, CAMP_Y + 5 * 16 + 4]], lights: [{ x: 16 * 16 + 8, y: CAMP_Y + 5 * 16 + 10, r: mood === 'day' ? 16 : 30, c: 'E', flicker: 0.2 }],
      fireflies: mood === 'day' ? 0 : mood === 'dusk' ? 8 : 16, wind: 0.3 },
    deploy: CAMP_DEPLOY, keep: CAMP_KEEP,
    caches: [{ at: [17, 0], title: "The band's real stores", item: 'vulnerary', text: "Under the ferns, a sack the band didn't put out where its sergeant could count it. Somebody was saving for a better road." }],
    places: { '16,5': 'The cook fire', '12,5': 'The brook bridge', '12,2': 'The upper ford', '12,8': 'The lower ford', '15,3': 'The waystation', '17,3': 'The waystation', '15,6': 'The waystation' },
    visitAt: {},
  };
}

// ---------------------------------------------------------------- Act I, expanded (docs/EXPANSION.md)
// Each expanded field takes the old one's name; the original stays as `<id>16`, for regression and comparison.
FIELDS.saltmere16 = FIELDS.saltmere;
FIELDS.saltmere = widen(FIELDS.saltmere16, SALT, makeSaltWide(20));
// Chapter 1 on the Twin Fords at 36×26 (the prototype's valley): its own forts (the far one is the chapel the Pennants
// burned), its own armies' ground (rules/wide-ford.js)
FIELDS.ford16 = FIELDS.ford;
{ const F = makeFordWide(20, { forts: [[3, 11, 'keep'], [9, 4, 'watch'], [27, 9, 'camp'], [32, 13, 'chapel']] }), T = 20, [sx, sy] = F.MILL_SMOKE;
  FIELDS.ford = widen(FIELDS.ford16, FORD, { ...F, ambience: { weather: ['pollen'], smoke: [F.MILL_SMOKE, [32 * T + 6, 13 * T - 4]], lights: [{ x: sx, y: sy + 50, r: 22, c: 'E', flicker: 0.25 }, { x: 32 * T + 10, y: 13 * T + 8, r: 18, c: 'E', flicker: 0.3 }], wind: 0.5 } }); }

FIELDS.greywater16 = FIELDS.greywater;
FIELDS.greywater = widen(FIELDS.greywater16, GREY, makeGreyWide(20));
FIELDS.crownfall16 = FIELDS.crownfall;
FIELDS.crownfall = widen(FIELDS.crownfall16, CROWN, makeCrownWide(20));
// the woodland encounters (every band, and the evening's talk round the fire) on the camp at 24×20, in its three lights
{ const C = makeCampWide(20), [fx, fy] = C.FIRE;
  for (const mood of ['day', 'dusk', 'deep']) {
    const id = 'camp-' + mood, old = FIELDS[id]; FIELDS[id + '16'] = old;
    FIELDS[id] = widen(old, CAMP, { T: 20, W: C.W, H: C.H, draw: (c, t) => C.draw(c, t, mood), focus: [fx - 200, fy - 112],
      ambience: { smoke: [[fx, fy - 6]], lights: [{ x: fx, y: fy + 2, r: mood === 'day' ? 20 : 38, c: 'E', flicker: 0.2 }], fireflies: mood === 'day' ? 0 : mood === 'dusk' ? 14 : 28, wind: 0.3 } });
  } }

// ---------------------------------------------------------------- Acts II and III, expanded (docs/EXPANSION.md)
// Chapter 4, the forty-seventh village at 36×26: the fire's distances kept, the fire-ditch down the wood's whole edge
FIELDS.hollowwood16 = FIELDS.hollowwood;
FIELDS.hollowwood = widen(FIELDS.hollowwood16, HWWIDE, makeHollowwoodWide(20));
// Chapter 5, the way under the leaves, at 40×24 (rules/wide-hollowway.js): the way west twice as long
FIELDS.hollowway16 = FIELDS.hollowway;
FIELDS.hollowway = widen(FIELDS.hollowway16, WAY, makeHollowwayWide(20));
// Chapter 6, the moneychangers' quarter at 32×24: the vault on its hill, one gate, one stair (rules/wide-cassiel.js)
FIELDS.cassiel16 = FIELDS.cassiel;
FIELDS.cassiel = widen(FIELDS.cassiel16, CS_WIDE, makeCassielWide(20));
// Cassiel harbour, the night of the chain, at 36×26 (rules/wide-harbour.js; harbourwide.js)
FIELDS.harbour16 = FIELDS.harbour;
FIELDS.harbour = widen(FIELDS.harbour16, HARBOUR, makeHarbourWide(20));
// Avel at 32×26 (rules/wide-avel.js): both its battles on one recomposed town, Sanctuary at dusk and the Nine Lamps the
// next night; the originals stay as avel16 and lamps16
FIELDS.avel16 = FIELDS.avel; FIELDS.avel = widen(FIELDS.avel16, AVELW, makeAvelWide(20));
FIELDS.lamps16 = FIELDS.lamps; FIELDS.lamps = widen(FIELDS.lamps16, LAMPSW, makeAvelWide(20, { night: true }));
// the Upper Ferry (Thale's exile) at 32×22: the gorge, the glen behind the house, the hills to the south (rules/wide-exile.js)
FIELDS.exile16 = FIELDS.exile;
FIELDS.exile = widen(FIELDS.exile16, EXILE, makeFerryWide(20));
// the Square at 32×26 (Act III's first chapter: square.js): the palace, a bigger square, the street, and the quarter
// south of it the company comes up through; and the same square with the water-road under the well-head
FIELDS.square16 = FIELDS.square; FIELDS.squarewell16 = FIELDS.squarewell;
FIELDS.square = widen(FIELDS.square16, SQW, makeSquareWide(20));
FIELDS.squarewell = { ...FIELDS.square, keep: SQW.KEEP_WELL, old: FIELDS.squarewell16 };
// the halls under the capital, grown modestly (underground stays intimate): the Throne Below at 28×17, the royal cellars
// at 28×15 with the stacks (the fire's clock) as they were (rules/wide-throne.js, thronewide.js)
FIELDS.throne16 = FIELDS.throne;
FIELDS.throne = widen(FIELDS.throne16, THRONE_WIDE, makeThroneWide(20));
FIELDS.genealogist16 = FIELDS.genealogist;
FIELDS.genealogist = widen(FIELDS.genealogist16, CELLARS_WIDE, makeCellarsWide(20));
// Act III's deep battles (rules/wide-deep.js): the processional way at 36×19, the floor of the shaft at 32×23, in both
// its states (the people in stone in the gaps, or stood aside: shaft.js fieldFor). Underground and closed in, still.
FIELDS.processional16 = FIELDS.processional;
FIELDS.processional = widen(FIELDS.processional16, PROCESSIONAL, makeProcessionalWide(20));
{ const S = makeShaftWide(20);
  FIELDS.shaft16 = FIELDS.shaft; FIELDS.shaftaside16 = FIELDS.shaftaside;
  FIELDS.shaft = widen(FIELDS.shaft16, SHAFT, S, { deploy: { blue: SHAFT.DEPLOY.blue, red: [...SHAFT.DEPLOY.red, ...SHAFT.FOLK_IN] } });
  FIELDS.shaftaside = widen(FIELDS.shaftaside16, SHAFT, S, { deploy: { blue: SHAFT.DEPLOY.blue, red: [...SHAFT.DEPLOY_ASIDE, ...SHAFT.FOLK_ASIDE] } }); }

export function registerField(id) {
  const f = FIELDS[id];
  E.MAPS['field-' + id] = { name: f.name, rows: f.rows, deploy: f.deploy, keep: f.keep, hold: f.hold, armies: { blue: [], red: [] } };
  // a slot on a wall or in the sea is an authoring error: say so loudly
  for (const side of ['blue', 'red']) for (const [x, y] of f.deploy[side]) {
    const c = f.rows[y][x];
    if (!Number.isFinite(E.COST.foot[c])) console.error(`${id}: ${side} slot ${x},${y} is on "${c}"`);
  }
  return 'field-' + id;
}
