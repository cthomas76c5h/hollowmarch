// The descent under the lamp-house (DIRECTION.md, fourteenth pass: the city with no name as an expedition, not only a
// puzzle). Below the wick-room the stair goes on down: the cistern, where the city's water is kept, and the foot of the
// well. game.js plays it:
//   - the company goes down with whoever it musters at the top, and nobody new joins on the way;
//   - wounds carry from one chamber to the next, and so do the vulneraries they used up; whoever falls is carried, and
//     sits out the rest of the descent (in classic, they are dead);
//   - on each landing: go on down, rest (one of the company's stores: everyone standing is mended, once a landing;
//     the fallen stay carried),
//     or climb back up;
//   - the wick-room stays done once it is done. The cistern does not: climb out above it and the valve closes, the
//     channel fills and its keepers fold back into their alcoves. The well-foot is reached in one go from the cistern,
//     or not at all;
//   - the well-foot, once won, is done. There is nothing below it the company can reach.
// What is down there is physical and unexplained (thirteenth pass): the city's works, hand-worn stone, a clay lamp
// older than the bronze. Nothing here says who the Well-Cities were.

const KEEPER = { cls: 'warden', name: 'Bronze keeper', look: 'bronze', items: ['lance'], boost: { spd: 2, str: 2, skl: 2 } };
const keeper = (more = {}) => ({ ...KEEPER, boost: { ...KEEPER.boost, ...(more.boost || {}) }, ...(more.name ? { name: more.name } : {}), ...(more.items ? { items: more.items } : {}) });

export const DEEP = {
  // the chambers, in order down; 0 is the wick-room (game.js WICK)
  names: ['the wick-room', 'the cistern', 'the foot of the well'],
  fields: ['lamphouse', 'cistern', 'wellfoot'],
  foeLevel: [3, 3, 4],
  turns: [15, 18, 15],
  // the cistern is crossed, not cleared: anyone who reaches the stair down at the east end takes the company on.
  // The well-foot: the lamp on the ledge, or every keeper.
  seize: [0, 1, 0],

  red: [null,
    // the cistern: keepers on the far bank and the island between the channels
    [keeper({ name: 'Keeper of the water', boost: { hp: 8, def: 2, res: 2 }, items: ['lance', 'javelin'] }), keeper(), keeper(), keeper(), keeper({ items: ['javelin'] })],
    // the well-foot: the oldest of them, by the ledge
    [{ cls: 'warden', name: 'The well-keeper', look: 'bronzewarden', items: ['lance', 'javelin'], boost: { hp: 16, str: 4, skl: 4, def: 4, res: 4 } }, keeper(), keeper(), keeper(), keeper()],
  ],
  // the room wakes as the company crosses it
  wake: [null,
    [{ turn: 5, side: 'red', at: [13, 1], note: 'Two more keepers unfold from the alcoves on the far bank.', units: [keeper()] }, { turn: 5, side: 'red', at: [13, 7], units: [keeper()] }],
    [{ turn: 3, side: 'red', at: [4, 1], note: 'Keepers come down the stair behind the company: the ones from above, who were not broken, only stopped.', units: [keeper()] },
      { turn: 3, side: 'red', at: [4, 7], units: [keeper()] },
      { turn: 6, side: 'red', at: [10, 2], note: 'More of them, out of the dark round the walls.', units: [keeper(), keeper()] }],
  ],
  visits: [null,
    [{ at: [7, 7], title: 'The valve', text: 'A bronze wheel on a post, twin to the iron wheel in the plaza above, only smaller. It turns stiffly. Somewhere a gate grinds open, and the far channel runs away into the dark.',
      shift: { id: 'valve', tiles: [[10, 1], [10, 2], [10, 4], [10, 5], [10, 6], [10, 7]], to: 's', note: 'The far channel drains to silt. The whole east bank is open, both ways.' } }],
    [{ at: [13, 4], title: 'The ledge', kindle: true, item: 'welllamp', text: 'On a stone ledge worn into hollows by people sitting, a lamp of plain fired clay, burning. Whoever lit it, it has not been them for a very long time.' }],
  ],
  goal: [null,
    'Get anyone onto the stair down at the east end, or break every keeper. The far channel has one walkway until someone turns the valve at the south end; then it can be waded anywhere, by them too. If Wren falls, the company goes back up.',
    'Take the lamp from the ledge at the east end (stop a unit on it), or break every keeper. If Wren falls, the company goes back up.',
  ],
  intro: [null, [
    [null, 'Below the wick-room the stair goes on down, narrower, wet underfoot. It comes out over water: two long black channels under a low vault, with bronze walkways across them.'],
    [null, 'On the far bank the keepers stand in their alcoves. These have not been woken in a very long time.'],
    ['garran', "Water's still as glass. Somebody built this to keep it still."],
  ], [
    [null, 'The last stair comes out at the bottom of the well. It is a round room, and far above it, very small, is a circle of daylight.'],
    [null, 'Round the walls the floor is worn into hollows by people sitting. The well-rim in the plaza is worn the same. At the east end something on a ledge is burning.'],
    ['wren', "There's a lamp down here. Somebody's kept a lamp lit at the bottom of a well."],
  ]],
  won: [null, [
    [null, 'The company goes down the far stair with the keepers behind it. They stop at the top step, and fold back into their alcoves with a sound like bells put away.'],
    [null, 'In a niche behind the valve, wrapped in oilcloth gone stiff: a flask with a sun stamped on the stopper, and a purse of square coins, never spent.'],
  ], [
    [null, 'The well-keeper goes down on one knee, and then does not move again. The rest of them stand where they are.'],
    [null, 'Wren takes the lamp from the ledge. It is warm, and very light, and the flame does not move when she does.'],
    [null, 'Looking up the well, the circle of daylight seems a little bigger than it did.'],
  ]],
  // what the company finds the first time each chamber is won (the lamp comes from the ledge itself)
  spoils: [null, { item: 'elixir', coin: 300, from: 'a purse of square coins, from under the city' }, null],
  lose: [null,
    [[null, 'The company is carried back up out of the dark. Behind it the valve closes on its own, and the far channel fills again.']],
    [[null, 'The company is carried back up the well-stair and the cistern, and out into the lamp-house. Below, the keepers turn back to the ledge.']],
  ],
  // on the landing below a chamber the company has just won
  landing: [
    [[null, 'Below the wick-room the stair goes on down into the rock. Cold air comes up it, and the sound of water lying still.']],
    [[null, 'Past the cistern there is one more stair, cut round and round, going down. Daylight comes up it from somewhere below, which should not be possible.']],
  ],
  rest: [
    [null, 'The company sits on the stair and eats something, and whoever has a needle goes round the wounds. Hardly a word is said. (One of the stores: everyone still standing is mended. The fallen are still carried.)'],
  ],
  restNone: [['maud', "There's nothing left in the packs to sit and eat, Wren. We go on as we are, or we go up."]],
  climb: [
    [[null, 'The company climbs back up into the lamp-house. Out in the street the lamplighter is on its round, as if the company had never been gone.']],
    [[null, 'The company climbs back up through the wick-room. Behind them, far down, the valve closes and the water comes back into the channel. The keepers will be standing again.']],
  ],
  // the stair-head in the lamp-house, once the wick-room is done
  stair: [
    null,
    [[null, 'Behind the wick-room the stair goes on down, past the last lamp, into the dark. Somewhere below there is water, lying very still.']],
  ],
  finished: [[null, 'The stair down. There is nothing more below the foot of the well that the company can reach. Only the circle of daylight, looking down.']],
};
