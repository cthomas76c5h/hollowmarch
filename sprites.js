// Which map sprite a unit wears. Named characters have their own (benchmark/art/units.js). Everyone else is a generic
// trooper of their class in their faction's colours and headgear (benchmark/art/troops.js, built by
// tools/build_troops.py): the class reads from the stance, the side from the costume.
const HM = window.HM;

export const NAMED = { 'Princess Seraphine': 'seraphine', 'Sir Garran Vale': 'garran', 'Dame Ysolde Marr': 'ysolde', 'Wren': 'wren', 'Tamsin Hale': 'tamsin', 'Captain Rhosk': 'rhosk', 'Brother Ansel': 'ansel',
  'Kit Sallow': 'kit', 'Odile Pennywort': 'odile', 'Captain Edda Dunmore': 'dunmore', 'Maud Fenner': 'maud', 'Corlis': 'corlis', Rook: 'rook', 'Bryony Marrow': 'tansy', 'Master Merrin Lisle': 'merrin', 'Oswin Thale': 'thale', 'Hesper Quill': 'hesper' }; // art/company.js (Merrin: art/units.js)
/** whose colours a unit wears, by its look: the companies of Act I, and Hollowmarch's own people */
const FACTION_OF = {
  pennant: 'pennant', vantry: 'greywater', veyr: 'veyr', seraphine: 'veyr',
  militia: 'militia', maud: 'militia', corlis: 'militia', rook: 'militia',
};
/** a promoted class wears its base class's sprite */
const BASE = { blademaster: 'duelist', bastion: 'warden', ravager: 'reaver', marksman: 'archer', magister: 'arcanist', paladin: 'rider', hierarch: 'mender', keeper: 'rider', stormwing: 'fenwing', harrier: 'fenwing' };

/** { frames, map } for a unit. */
const MEMO = new Map();
export function spriteOf(u) {
  const k = `${u.name}|${u.side}|${u.cls}|${u.look}`;
  if (!MEMO.has(k)) MEMO.set(k, makeSprite(u));
  return MEMO.get(k);
}
function makeSprite(u) {
  const units = HM.units || {}, troops = HM.troops || {};
  const named = NAMED[u.name];
  // the promoted form, where one has been drawn ('<name>+'); otherwise the same figure as before rank
  // Wren wears her own lord sheets (art/wren.js, Dec 16), base and promoted, through the named path below
  // a form drawn for one class ('<name>:<class>', e.g. Garran's Keeper, art/garran.js) wins over the general promoted one
  // a key the old figures were swapped out of (art/fallback.js) is skipped: the unit is dressed by its actual class below
  const own = named && [named + ':' + u.cls, BASE[u.cls] && named + '+', named].find((k) => k && units[k]);
  if (own && !(HM.FALLBACK && HM.FALLBACK.has(own))) return { frames: units[own], map: null };
  // the Hollow Folk being taken west (engine.js scenario.escort): villagers in undyed grey, not soldiers
  if (u.cls === 'folk') return { frames: (troops.militia && (troops.militia.folk || troops.militia.mender)) || null, map: { r: 'L', R: 'l', s: 'k' } };
  // a look drawn for itself (art/guardians.js: the bronze keepers of the city with no name)
  if (HM.looks && HM.looks[u.look]) return { frames: HM.looks[u.look], map: null };
  // anyone else: the faction their look belongs to, or (for looks of the later acts) the side's default company
  const faction = FACTION_OF[u.look] || (u.side === 'red' ? 'pennant' : 'guard');
  // a promoted class with art of its own wears it (art/bastion.js); the rest still wear their base class
  const cls = troops[faction] && troops[faction][u.cls] ? u.cls : BASE[u.cls] || u.cls;
  if (faction === 'pennant' && cls === 'archer' && units.bowman) return { frames: units.bowman, map: null }; // the Pennants kneel to shoot crossbows
  const t = troops[faction] && (troops[faction][cls] || troops[faction].duelist);
  return { frames: t || units.pennant || null, map: null };
}

/** A palette map that greys a unit out once it has acted this phase. */
export const SPENT = Object.fromEntries(Object.keys(HM.P).map((c) => [c, ({ K: 'K', k: 'k', I: 'I' })[c] || (['w', 'V', 'm', 'U', 'H', 'F', 'P', 'S', 'Y', 'W', 'a'].includes(c) ? 'L' : ['v', 'L', 'T', 'G', 'p', 'R', 'E', 'y', 'b', 'N', 'A'].includes(c) ? 'l' : 'i')]));
export const FLASH = Object.fromEntries(Object.keys(HM.P).map((c) => [c, 'w']));
