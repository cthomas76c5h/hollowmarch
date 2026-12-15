// Making camp: the company round a cook fire at the old waystation by the road, and one conversation over it.
// Only the people in the conversation sit at the fire. When Ansel talks to Garran while Wren walks the pickets,
// Wren isn't there. The fire smokes, the fireflies come out, and nothing here touches the rules.
import { Dialogue } from './dialogue.js';
import { spriteOf } from './sprites.js';
import { Stage } from './stage/stage.js';
import { FIELDS } from './fields.js';

const HM = window.HM;
// who is who, as the sprites know them
const UNIT = {
  wren: { name: 'Wren', cls: 'lord' }, garran: { name: 'Sir Garran Vale', cls: 'knight' }, maud: { name: 'Maud Fenner', cls: 'archer' },
  ansel: { name: 'Brother Ansel', cls: 'cleric' }, tamsin: { name: 'Tamsin Hale', cls: 'arcanist' }, corlis: { name: 'Corlis', cls: 'reaver' },
  'Tobin the Drover': { name: 'Tobin the Drover', cls: 'warden', look: 'guard' },
  seraphine: { name: 'Princess Seraphine', cls: 'arcanist' },
  // the recruits (recruits.js)
  'Kit Sallow': { name: 'Kit Sallow', cls: 'duelist', look: 'militia' }, 'Odile Pennywort': { name: 'Odile Pennywort', cls: 'mender', look: 'militia' },
  'Captain Edda Dunmore': { name: 'Captain Edda Dunmore', cls: 'duelist', look: 'militia' },
};
// places round the fire (tile units): west of it facing east, east of it facing west
const SEATS = [[15.3, 5.0, 1], [18.1, 4.9, -1], [13.6, 4.2, 1], [18.6, 3.9, -1], [13.5, 5.8, 1], [17.2, 4.1, -1], [14.4, 3.6, 1]];
// the shot: twice size, on the fire (the field's top-left corner of what shows, in its own pixels)
const ZOOM = 2, VIEW = [160, 45];

export class Campfire {
  /** lines: the conversation; mood: 'dusk' | 'deep'; done(): when it is over.
   *  Another field can stage a scene too: field (a FIELDS id), seats ([x, y, face] in tiles), view (the shot's corner). */
  constructor({ lines, mood = 'dusk', done, field = null, seats = SEATS, view = VIEW }) {
    this.field = FIELDS[field || 'camp-' + mood]; this.done = done;
    // an expanded field (rules/wide.js): the seats and the shot were placed on the old ground; carry them over, and frame
    // the same amount of the world (the zoom drops as the tiles grow)
    const f = this.field, k = (f.T || 16) / 16;
    if (f.remap) { seats = seats.map(([x, y, face]) => [...f.remap(x, y), face]); const [vx, vy] = f.remap(view[0] / 16, view[1] / 16); view = [Math.round(vx * f.T), Math.round(vy * f.T)]; }
    this.view = view; this.zoom = ZOOM / k;
    const who = [...new Set(lines.map(([k]) => k).filter((k) => UNIT[k]))];
    const units = who.map((k, i) => { const [x, y] = seats[i % seats.length]; return { id: i, side: 'blue', look: 'hollow', ...UNIT[k], x, y, hp: 1, maxhp: 1 }; });
    this.S = new Stage({ B: { units }, field: this.field, spriteOf, seed: 5 });
    units.forEach((u, i) => { this.S.actor(u.id).face = seats[i % seats.length][2]; });
    this.seat = new Map(who.map((k, i) => [k, i]));
    this.talk = new Dialogue(lines, { dim: 0.1, scene: true });
  }
  update(dt) {
    this.S.update(dt); this.talk.update(dt);
    // whoever is speaking bobs while their words come out
    const pg = this.talk.done ? null : this.talk.page, speaking = pg && this.seat.has(pg.who) ? this.seat.get(pg.who) : -1;
    const typing = pg && Math.floor(this.talk.t * 0.04) < this.talk.chars;
    for (const [, i] of this.seat) this.S.actor(i).oy = i === speaking && typing && Math.floor(performance.now() / 140) % 2 ? -1 : 0;
  }
  draw(ctx, now) {
    ctx.fillStyle = HM.P.K; ctx.fillRect(0, 0, 320, 180);
    ctx.save(); ctx.scale(this.zoom, this.zoom); ctx.translate(-this.view[0], -this.view[1]);
    this.field.draw(ctx, now);
    this.S.drawUnits(ctx, now);
    this.field.front(ctx);
    this.S.drawOver(ctx, now);
    ctx.restore();
    this.talk.draw(ctx, now);
  }
  confirm() { this.talk.confirm(); if (this.talk.done && this.done) { const d = this.done; this.done = null; d(); } }
  cancel() { this.confirm(); }
  move() {}
}
