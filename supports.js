// Supports (docs/DESIGN_BIBLE.md, section 5): two of the company who keep fighting side by side come to know each
// other. It is earned on the field and heard at camp, in three conversations: C, B, A. Once a conversation has been
// heard, the two fight better within reach of each other (engine.js bondOf).
//
// These are not the story. Nobody in them mentions the Crown, the Star or the Throne. They are about a chicken, a
// spoon, a knee. The test for a new one is whether you would look forward to seeing those two again.
//
// The save keeps: bonds['A|B'] = { pts, rank }  (names sorted; rank 0-3, raised when the conversation is heard).

export const RANKS = ['C', 'B', 'A'];
/** points a pair needs for each rank's conversation */
export const NEED = [6, 16, 28];
/** points for a battle won with both on the field; a turn ended side by side is 1 more each (engine.js endPhase) */
export const TOGETHER = 2;

const T = 'Tobin the Drover', K = 'Kit Sallow', O = 'Odile Pennywort', D = 'Captain Edda Dunmore';
const FULL = { wren: 'Wren', garran: 'Sir Garran Vale', maud: 'Maud Fenner', ansel: 'Brother Ansel', tamsin: 'Tamsin Hale', corlis: 'Corlis' };
const SHORT = { [T]: 'Tobin', [K]: 'Kit', [O]: 'Odile', [D]: 'Dunmore', 'Sir Garran Vale': 'Garran', 'Maud Fenner': 'Maud', 'Brother Ansel': 'Ansel', 'Tamsin Hale': 'Tamsin' };
const full = (k) => FULL[k] || k, short = (n) => SHORT[n] || n;
export const keyOf = (a, b) => [a, b].sort().join('|');

/** Each pair: who (speaker keys, as company.js uses them), the three conversations, and what the last one gives. */
export const SUPPORTS = [
  { who: [T, 'corlis'], gift: 'tobinsword', talks: [[
    [T, 'Corlis, what would it cost to get me a sword?'],
    ['corlis', "You've got a lance."],
    [T, "A knight's sword."],
    ['corlis', "You're not a knight."],
    [T, "That's why I need the sword."],
    ['corlis', 'Four hundred.'],
    [T, "I've got eleven."],
    ['corlis', "I'll get you a spoon."],
  ], [
    [T, "I've been practising."],
    ['corlis', 'With the spoon?'],
    [T, 'With Garran.'],
    ['corlis', 'Does Garran know?'],
    [T, 'He will eventually.'],
  ], [
    ['corlis', 'Here.'],
    [T, 'A sword?'],
    ['corlis', "It's not a very good one."],
    [T, "I haven't got four hundred."],
    ['corlis', 'I know.'],
    [T, 'What do I owe you?'],
    ['corlis', 'Eleven.'],
  ]] },
  { who: ['maud', T], talks: [[
    [null, 'Tobin is stirring the pot. Maud is watching him do it.'],
    [T, "When this is over I'm opening an inn."],
    ['maud', 'You put river weed in a stew.'],
    [T, 'Sorrel.'],
    ['maud', 'An inn, Tobin. People pay, at an inn. With money. On purpose.'],
    [T, "I've got the name. The Drover's Rest."],
    ['maud', "They'll need one."],
  ], [
    [T, 'Taste that.'],
    ['maud', 'No.'],
    [T, "I've changed it. Less weed."],
    ['maud', "...What's the crunchy bit?"],
    [T, "That's the secret."],
    ['maud', 'Tobin. Is it a secret from you as well?'],
    [T, '...It might be the spoon handle.'],
  ], [
    [null, "Tobin's pot. Maud has taken the spoon off him. She has not taken the pot."],
    ['maud', 'Onion first. Then wait. You never wait.'],
    [T, 'The oxen never minded.'],
    ['maud', 'The oxen ate hedge. Now the salt. Not that much. Tobin.'],
    [T, "...That's good. Maud, that's actually good."],
    ['maud', "I know. I'll want a table by the fire. And I'm not paying."],
    [T, "You'll be the cook."],
    ['maud', "I'll be the customer. Somebody has to tell you the truth."],
  ]] },
  { who: [K, D], talks: [[
    [K, 'Seven of them, Captain. At the fords. I was alone.'],
    [D, "You weren't at the fords."],
    [K, 'A different fords.'],
    [D, "There are two fords in the march, Sallow. I've garrisoned both."],
    [K, '...A third one. Small. Very well defended.'],
    [D, 'By seven men.'],
    [K, 'Big ones.'],
  ], [
    [D, 'Your guard drops when you talk.'],
    [K, "I don't talk when I fight."],
    [D, 'You narrated the last one. Out loud. "And then he ducked."'],
    [K, 'Did I duck?'],
    [D, "No. That's how I know you were lying."],
    [K, "It's for the school. A fencing master needs stories."],
    [D, 'A fencing master needs a guard. Again. Mouth shut.'],
  ], [
    [K, 'Four. I counted this time. Four, and one ran away.'],
    [D, 'I counted three.'],
    [K, 'Three!'],
    [D, "And one ran away. It's a good count, Sallow. It's true, so you can use it twice."],
    [K, '...Would you teach? At the school. Somebody ought to know what they are doing.'],
    [D, 'What does it pay?'],
    [K, 'Stories, mostly.'],
    [D, "I've had worse terms."],
  ]] },
  { who: [O, 'ansel'], talks: [[
    [O, 'He bled on my drawings, Brother. A whole morning of crottle.'],
    ['ansel', 'He had an arrow in him, Odile.'],
    [O, 'In his left side. The drawings were on his right. He turned round to do it.'],
    ['ansel', "I'll ask them to fall more carefully."],
    [O, "Thank you. That's all I want."],
  ], [
    [O, 'Patients are the worst part of medicine.'],
    ['ansel', "What's the best part?"],
    [O, 'Lichen.'],
    ['ansel', "Lichen isn't a part of medicine."],
    [O, "That's why it's the best part. It doesn't complain. It doesn't ask if it'll scar."],
    ['ansel', 'You sat up all night with the Cole boy.'],
    [O, "He wouldn't stop talking. Somebody had to be there to not listen."],
  ], [
    [O, "When this is done I'm going south. Somewhere warm. Nobody knows me there, so nobody can be ill at me."],
    ['ansel', "They'll be ill anyway."],
    [O, 'Not at me.'],
    ['ansel', 'Odile. You carry two satchels. One is drawings.'],
    [O, 'And?'],
    ['ansel', 'The other has been bandages since Wennick. You fill it again in every town.'],
    [O, '...It balances the first one. Otherwise I walk in circles.'],
    ['ansel', 'Of course.'],
  ]] },
  { who: ['tamsin', 'maud'], talks: [[
    ['tamsin', "It can't be your knee, Maud. Knees don't know things."],
    ['maud', 'It rained.'],
    ['tamsin', "It rains one night in three in spring! I've got the College tables."],
    ['maud', 'Do the tables say which one?'],
    ['tamsin', '...No.'],
    ['maud', "Then I'll keep the knee."],
  ], [
    [null, 'Tamsin has a notebook. It has two columns. One says KNEE. One says SKY.'],
    ['maud', "What's that?"],
    ['tamsin', "Nine nights. I've been writing down what you say and what happens."],
    ['maud', 'And?'],
    ['tamsin', "Nine out of nine. It isn't possible. I think you're doing it to annoy me."],
    ['maud', "I'm doing it to keep the flour dry. Annoying you is extra."],
  ], [
    ['tamsin', 'Rain tonight?'],
    ['maud', "You're asking me."],
    ['tamsin', "The tables say dry. I've put my books under the cart anyway."],
    ['maud', "...Dry. Knee's quiet."],
    ['tamsin', "Then why's it clouding over?"],
    ['maud', "Couldn't tell you. The other knee's never been any good."],
    [null, 'It rains. Neither of them writes it down.'],
  ]] },
  { who: ['garran', K], talks: [[
    [K, 'I don\'t see it, sir. Everyone says "Sir Garran Vale" as if it were a place.'],
    ['garran', "Don't see what?"],
    [K, "You're slow. You check your girth twice. You ride like a man carrying eggs."],
    ['garran', 'Yes.'],
    [K, 'That\'s all? "Yes"?'],
    ['garran', 'I have carried eggs. They arrived.'],
  ], [
    [null, "Kit has bet Corlis a week's coin that he can touch Sir Garran with a practice blade."],
    [K, 'Ready, sir?'],
    ['garran', 'Yes.'],
    [null, 'It is over in the time it takes to say it. Kit is sitting down. He does not remember deciding to.'],
    [K, "...I didn't see that."],
    ['garran', 'No. Check your girth.'],
    [K, "I'm not on a horse."],
    ['garran', "Then you've less excuse."],
  ], [
    [K, 'Show me. The thing. With the wrist.'],
    ['garran', "There's no thing. There's forty years of the same morning."],
    [K, "I haven't got forty years. I've got a school to open."],
    ['garran', "Then you'd better start. Guard up. No. Up."],
    [null, 'They are at it until the fire burns down. Kit does not narrate. Garran says "again" eleven times.'],
    ['garran', '...Better.'],
    [K, 'Was that... was that praise, sir?'],
    ['garran', 'Check your girth.'],
  ]] },
  { who: ['wren', K], talks: [[
    [K, "You've a good wrist. For snares, I mean. I watched you set one."],
    ['wren', 'You watched me set a snare.'],
    [K, 'Not in a strange way.'],
    ['wren', 'What way?'],
    [K, "...I'm going to go and find a hat."],
  ], [
    [K, "I found you this. It's a hatband. Somebody's luck was in it."],
    ['wren', 'Was?'],
    [K, "I spent the luck. The band's nice, though. It's green."],
    ['wren', 'Kit. Do you know what they say I am?'],
    [K, 'Maud said. Princess of something. Does it pay?'],
    ['wren', 'No.'],
    [K, "Then I'd keep on with the snares. You're good at those."],
  ], [
    ['wren', "You've never once called me Highness."],
    [K, 'Should I? I can. It comes out sounding as if I want something.'],
    ['wren', "Don't."],
    [K, "Good. ...There's a dance at Wennick after harvest. They've a fiddler with nine fingers."],
    ['wren', 'Are you asking?'],
    [K, "I'm telling you about a fiddler. What you do about it is up to you."],
    [null, 'Wren ties the green band round her wrist. She does not answer. She does ask what day.'],
  ]] },
  { who: ['garran', 'maud'], talks: [[
    [null, 'There is one chicken. A farm at Wennick gave it to the company. It has walked with them for two days.'],
    ['maud', 'It goes in the pot tonight.'],
    ['garran', 'It lays.'],
    ['maud', "It's laid one egg, Garran. In your saddlebag."],
    ['garran', 'Then it knows where to put them.'],
    ['maud', "You've named it."],
    ['garran', 'I have not.'],
    ['maud', 'You called it "Sergeant" this morning. I heard you.'],
  ], [
    ['maud', "Sergeant's been at the flour."],
    ['garran', "She was foraging. It's sound practice."],
    ['maud', "She was standing in it. There are footprints in tonight's bread."],
    ['garran', "...I'll speak to her."],
    ['maud', "You'll speak to a chicken."],
    ['garran', 'She listens better than Tobin.'],
    [null, 'Nobody at the fire can argue with that. Tobin tries.'],
  ], [
    [null, 'Supper. There is a stew. It is a good stew. Garran has not touched his.'],
    ['garran', 'Maud.'],
    ['maud', "It's hare."],
    ['garran', 'Where is she?'],
    ['maud', 'On your saddle. Where she always is. Wren caught two hares this morning.'],
    ['garran', "...It's a good stew."],
    ['maud', 'Eat it, then. And tell your sergeant she owes me an egg.'],
  ]] },
].map((p) => ({ ...p, names: p.who.map(full), key: keyOf(...p.who.map(full)) }));

const PAIR = new Map(SUPPORTS.map((p) => [p.key, p]));
const bond = (save, key) => ((save.bonds = save.bonds || {})[key] = save.bonds[key] || { pts: 0, rank: 0 });
export const rankOf = (save, a, b) => ((save.bonds || {})[keyOf(a, b)] || {}).rank || 0;

/** A battle the company won: every pair with a support who both took the field earns TOGETHER, and one more for each
 *  of its own turns they ended side by side (B.near, counted by the engine). */
export function earn(save, B) {
  const on = new Set(B.units.filter((u) => u.side === 'blue' && u.name && !u.guest).map((u) => u.name));
  for (const p of SUPPORTS) if (p.names.every((n) => on.has(n))) bond(save, p.key).pts += TOGETHER + ((B.near || {})[p.key] || 0);
}
/** What the engine needs to know about one person: { partner's name: rank } for every support they have heard. */
export function bondsFor(save, name) {
  const out = {};
  for (const p of SUPPORTS) { const k = p.names.indexOf(name), r = k < 0 ? 0 : ((save.bonds || {})[p.key] || {}).rank || 0; if (r) out[p.names[1 - k]] = r; }
  return out;
}
/** For the company screen: "Corlis B, Maud C". */
export const bondLine = (save, name) => Object.entries(bondsFor(save, name)).map(([n, r]) => `${short(n)} ${RANKS[r - 1]}`).join(', ');

/** The conversations that have been earned and not yet heard, as camp talks (company.js available). here(name): is
 *  this person at the fire? Hearing one raises the pair's rank; the last may put something in the packs. They are
 *  `after` talks: one can play on the road straight after a battle, so what was earned on the field is heard soon,
 *  and does not wait in the queue behind every other evening. */
export function supportTalks(save, here) {
  const out = [];
  for (const p of SUPPORTS) {
    const b = (save.bonds || {})[p.key]; if (!b || b.rank >= 3 || b.pts < NEED[b.rank]) continue;
    const n = b.rank, [x, y] = p.names.map(short), gift = n === 2 && p.gift;
    out.push({ // pri: whoever has heard least goes first, then whoever has waited longest
      id: `support:${p.key}:${RANKS[n]}`, pri: 6 + (3 - n) / 10 + Math.min(99, b.pts - NEED[n]) / 1000, after: true, when: () => p.names.every(here),
      lines: () => [...p.talks[n], [null, `(${x} and ${y}: support ${RANKS[n]}. Within three tiles of each other, they fight better.)`]],
      then: (sv) => { bond(sv, p.key).rank = n + 1; if (gift) (sv.packs = sv.packs || []).push({ id: gift, uses: GIFT_USES[gift] ?? null }); },
    });
  }
  return out;
}
const GIFT_USES = { tobinsword: 30 }; // as engine.js WEAPONS has it; kept here so this file imports nothing
export const hasSupport = (a, b) => PAIR.has(keyOf(a, b));
