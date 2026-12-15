// The Twin Fords, the first battlefield built to the director's map standard (docs/DIRECTION.md, "Battlefield scale and
// camera", Dec 15): 36×26 at 20px tiles, seen through the camera at 400×225. Becoming a chapter (the fifth review): one
// goal, Odo Brask in his camp beyond the timber bridge, and four things across the valley pulling the company apart:
// the burning mill (people inside until turn 5), the outrider chained at the stone bridge, the main Pennant line at the
// timber bridge, and the southern farms the raiders torch from turn 4. No save and no progress yet: it is played and
// judged on its own. Open index.html?proto=ford.
import { FIELDS, registerField } from './fields.js';
import { Tactics } from './tactics.js';
import { KITS, baseClass } from './rules/engine.js';

/** the march's company of the middle war, base and promoted: ten, against the Pennants' sixteen spread over the east bank */
const BLUE = ['paladin', 'warden', 'blademaster', 'reaver', 'archer', 'rider', 'mender', 'fenwing', 'arcanist', 'duelist'];
// in the order of fields.js fordwide deploy.red. Odo Brask's camp; the mill, whose fire they set; the first camp and the
// hilltop; the stone bridge's guard (holding it: stay); the timber bridge's ends; the farms' first raiders, waiting for
// the fourth turn (raze); and his own guard
const RED = [
  { cls: 'bastion', boss: true, name: 'Odo Brask', level: 8, stay: true, items: ['lance', 'javelin', 'vulnerary'] },
  { cls: 'reaver', level: 5 }, { cls: 'archer', level: 5 }, { cls: 'duelist', level: 5 }, // the mill
  { cls: 'warden', level: 5 }, { cls: 'rider', level: 5 }, { cls: 'reaver', level: 5 }, { cls: 'archer', level: 5 }, // the first camp, the hilltop
  { cls: 'archer', level: 5 }, { cls: 'arcanist', level: 5 },
  { cls: 'warden', level: 6, stay: true }, // on the stone bridge, over the prisoner
  { cls: 'duelist', level: 5 }, { cls: 'warden', level: 5 }, { cls: 'rider', level: 5 }, // the timber bridge, Odo's guard
  { cls: 'reaver', level: 5 }, { cls: 'duelist', level: 5 }, // the farms' raiders
];

/**
 * tile: the field's pitch, 20 (the approved standard) or 16 (the original, kept to check both); res: how many of the
 * field's pixels the camera shows across the 320-wide screen (320, 400, 480): the battlefield's own resolution, the
 * interface staying the size it is. index.html?proto=ford&tile=20&res=400
 */
export function fordPrototype(onEnd, { tile = 20, res = null } = {}) {
  if (res == null && tile !== 16) res = 400; // the director's default (Dec 15): 20px tiles seen at 400×225
  const name = tile === 16 ? 'fordwide16' : 'fordwide', map = registerField(name);
  return new Tactics({
    field: FIELDS[name], map, seed: 3, onEnd, viewWidth: res,
    chapter: {
      // each carries its class's full kit (a second weapon and a vulnerary), as the campaign's company always has: with the
      // engine's bare default the company had nothing to heal with and its commander bled out by turn 7 (the sixth review)
      blue: BLUE.map((cls) => ({ cls, level: 6, extra: KITS.full[cls] || KITS.full[baseClass(cls)] || ['vulnerary'] })), red: RED.map((c) => ({ ...c })),
      // win by felling Odo Brask (commanders: if the paladin falls, the company has lost); four things to win besides
      rules: { seize: 0, commander: true, economy: false, turnLimit: 18 },
      foeLevel: 5,
      scenario: {
        raze: 4, // from the fourth turn the Pennants burn any house they stop at
        visits: [
          { at: [22, 4], title: 'The mill', item: 'elixir', cry: true, until: 5, barred: true, // already burning: no torch hurries it, the roof falls on turn 5
            lost: 'The mill roof comes down. Nobody comes out.',
            text: 'The miller\'s people come out of the smoke, coughing, carrying the strongbox between them. They push a flask on whoever pulled them out.' },
          { at: [28, 20], title: 'A farmstead', item: 'vulnerary', cry: true, text: 'The farmer has the children in the cellar and a pitchfork in his hands. He gives you the salve from the shelf.' },
          { at: [33, 23], title: 'A farmstead', item: 'javelin', cry: true, text: 'A woman hands over her late husband\'s javelin. "He never threw it at anything worth hitting."' },
          { at: [25, 18], title: 'The ferry-house', item: 'vulnerary', cry: true, text: 'The ferryman knows every shallow on the river. He points out the south crossing and gives you what he has.' },
        ],
        // a march outrider, taken at the stone bridge last night: freed by anyone standing beside her, she fights again
        prisoners: [{ cls: 'outrider', level: 7, at: [21, 7] }],
        reinforce: [
          { turn: 4, side: 'red', at: [35, 25], tag: 'raiders', note: 'Riders at the south edge, with torches: they are going for the farms.', units: [{ cls: 'rider' }, { cls: 'reaver' }] },
          { turn: 6, side: 'red', at: [35, 8], tag: 'column', note: 'More Pennants down the east road.', units: [{ cls: 'rider' }, { cls: 'archer' }, { cls: 'duelist' }] },
        ],
      },
      goal: 'Fell Odo Brask in his camp beyond the timber bridge. Besides: bring the miller\'s people out before the roof falls (turn 5), free the outrider chained at the stone bridge, and keep the farms from the torches (they burn from turn 4).',
      intro: [[null, 'The Twin Fords. Odo Brask holds the east bank, and his men set the mill alight at dawn. There are people in it.'],
        [null, 'The march\'s outrider is chained at the far end of the stone bridge. The farms in the south are next. Odo is in his camp beyond the timber bridge: fell him and the rest will run.']],
    },
  });
}
