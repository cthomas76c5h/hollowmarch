// Music, synthesised like the sound (stage/audio.js): no files. A few instruments made of oscillators, a hall made of
// noise, and the score written out below as notes. (DIRECTION.md, the twelfth pass: the eleventh pass's sensory gap.)
//
// One tune holds it together: Hollowmarch's theme, a lilting 6/8 in D with a flattened seventh (the march's C natural).
// It is heard whole only at home. The road walks its first phrase, the battle turns it minor and plays it on brass, the
// campfire and the title have it on a lone harp. The themes grow as the company does: each milestone of Act I adds a
// voice (a second flute after the fords, a frame drum after Greywater, strings on the last night), so coming home
// sounds different every time you do it.
//
// Usage: music.want(id, layers) every frame from whatever screen is up (game.js); it crossfades when the id changes and
// moves layer volumes when they change. music.sting('victory' | 'defeat') once at a battle's end. N turns music off.
import { sfx } from './audio.js';

const KEY = 'hollowmarch-world/music';
const BUS = 0.62; // under the sound effects

// ---------------------------------------------------------------- notation
const PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
/** 'F#5' -> midi */
const midi = (n) => { const m = /^([A-G])([#b]?)(-?\d)$/.exec(n); if (!m) throw new Error(`note ${n}`); return 12 * (+m[3] + 1) + PC[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0); };
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
/** 'D5:3 E5:1 | r:2' -> [[midi|null, steps], ...] ('|' is a bar line, for the reader) */
const mel = (s) => s.trim().split(/\s+/).filter((x) => x !== '|').map((tok) => { const [n, l] = tok.split(':'); return [n === 'r' ? null : midi(n), +l || 1]; });
/** 'Bm' in an octave -> root midi and whether it is minor */
const chord = (name, oct) => { const m = /^([A-G][#b]?)(m?)$/.exec(name); return { root: midi(m[1] + oct), minor: !!m[2] }; };
const IV = (iv, minor) => ({ R: 0, 3: minor ? 3 : 4, 5: 7, 8: 12, 10: minor ? 15 : 16, 12: 19, 15: 24 })[iv];
/** one bar of a pattern per chord: pattern is [[interval|null, steps, velocity?], ...] */
const arp = (chords, oct, pat) => chords.flatMap((ch) => { const { root, minor } = chord(ch, oct); return pat.map(([iv, len, v]) => [iv == null ? null : root + IV(iv, minor), len, v]); });
/** a held chord per bar */
const pad = (chords, oct, bar, ivs = ['R', '3', '5']) => chords.map((ch) => { const { root, minor } = chord(ch, oct); return [ivs.map((iv) => root + IV(iv, minor)), bar]; });
/** a rhythm repeated for n bars: [[velocity, steps], ...] (0 is a rest) */
const beat = (n, pat) => Array.from({ length: n }, () => pat.map(([v, len]) => [v ? 0 : null, len, v])).flat();
/** the same tune a diatonic third lower, in the scale given as pitch classes */
const thirdBelow = (notes, scale) => notes.map(([m, l, v]) => {
  if (m == null) return [null, l, v];
  const pc = ((m % 12) + 12) % 12, k = scale.indexOf(pc); if (k < 0) return [null, l, v];
  const to = scale[(k - 2 + 7) % 7]; let d = pc - to; if (d <= 0) d += 12;
  return [m - d, l, v];
});
const rest = (steps) => [[null, steps]];
const len = (notes) => notes.reduce((a, [, l]) => a + l, 0);
const D_MIXO = [2, 4, 6, 7, 9, 11, 0];

// ---------------------------------------------------------------- the score
// Hollowmarch's theme: sixteen bars of 6/8 in eighths, and four of harp alone before it comes round again.
const HOME_TUNE = mel(`
  D5:3 E5:1 F#5:2 | A5:3 G5:1 F#5:1 E5:1 | D5:2 E5:1 F#5:2 D5:1 | E5:6 |
  D5:3 E5:1 F#5:2 | A5:3 B5:1 A5:1 G5:1 | G5:2 E5:1 C5:2 E5:1 | D5:6 |
  A5:3 B5:1 A5:1 G5:1 | F#5:3 G5:1 F#5:1 E5:1 | D5:2 E5:1 F#5:2 A5:1 | G5:3 E5:3 |
  D5:3 E5:1 F#5:2 | A5:3 G5:1 F#5:1 E5:1 | G5:2 E5:1 C5:2 E5:1 | D5:6`);
const HOME_CHORDS = ['D', 'D', 'G', 'A', 'D', 'D', 'C', 'D', 'G', 'D', 'Bm', 'C', 'D', 'D', 'C', 'D'];
const BREATH = ['D', 'C', 'G', 'D']; // the four bars between
const HARP68 = [['R', 1], ['5', 1], ['8', 1], ['10', 1], ['8', 1], ['5', 1]];
const homeVoices = ({ lead = 'flute', all = false } = {}) => {
  const chords = [...HOME_CHORDS, ...BREATH];
  return [
    { inst: lead, vol: lead === 'flute' ? 0.13 : 0.15, notes: [...HOME_TUNE, ...rest(24)] },
    { inst: 'harp', vol: 0.075, notes: arp(chords, 3, HARP68) },
    { inst: 'drone', vol: 0.035, notes: [[[midi('D2'), midi('A2')], len(HOME_TUNE) + 24]] },
    { inst: 'flute', vol: 0.06, layer: all ? null : 'v1', pan: 0.3, notes: [...thirdBelow(HOME_TUNE, D_MIXO), ...rest(24)] },
    { inst: 'drum', vol: 0.12, layer: all ? null : 'v2', notes: beat(20, [[1, 3], [0.45, 2], [0.3, 1]]) },
    { inst: 'strings', vol: 0.045, layer: all ? null : 'v3', pan: -0.3, notes: pad(chords, 3, 6) },
  ];
};

// The road: the theme's first phrase, walked in 4/4, with long rests to hear the wind in.
const ROAD_CHORDS = ['D', 'D', 'G', 'A', 'D', 'D', 'C', 'D'];
const ROAD = [
  { inst: 'harp', vol: 0.095, notes: arp(ROAD_CHORDS, 3, [['R', 2], ['5', 2], ['8', 2], ['5', 2]]) },
  { inst: 'bass', vol: 0.12, notes: arp(ROAD_CHORDS, 2, [['R', 4], ['5', 4]]) },
  { inst: 'drone', vol: 0.025, notes: [[[midi('D2'), midi('A2')], 64]] },
  { inst: 'flute', vol: 0.11, layer: 'v1', notes: mel(`D5:3 E5:1 F#5:4 | A5:3 G5:1 F#5:2 E5:2 | r:8 | r:4 A4:2 C#5:2 |
    D5:3 E5:1 F#5:2 A5:2 | G5:4 F#5:2 E5:2 | r:8 | r:8`) },
  { inst: 'drum', vol: 0.1, layer: 'v2', notes: beat(8, [[1, 2], [0, 2], [0.5, 2], [0.25, 2]]) },
  { inst: 'strings', vol: 0.04, layer: 'v3', notes: pad(ROAD_CHORDS, 3, 8, ['R', '5', '10']) },
];

// Battle: D minor, driving; the brass has the theme while it is the company's turn, the drone and the extra drum
// come in while it is the enemy's.
const BATTLE_CHORDS = ['Dm', 'Dm', 'Bb', 'C', 'Dm', 'Dm', 'Bb', 'A', 'Gm', 'Gm', 'Dm', 'Dm', 'Bb', 'C', 'A', 'A'];
const BATTLE = [
  { inst: 'bass', vol: 0.11, notes: arp(BATTLE_CHORDS, 2, [['R', 1], ['R', 1], ['8', 1], ['R', 1], ['R', 1], ['5', 1], ['8', 1], ['5', 1]]) },
  { inst: 'drum', vol: 0.16, notes: beat(16, [[1, 3], [0.6, 3], [0.8, 2]]) },
  { inst: 'tick', vol: 0.05, notes: beat(16, [[0, 2], [1, 2], [0, 2], [0.7, 2]]) },
  { inst: 'strings', vol: 0.04, notes: pad(BATTLE_CHORDS, 3, 8) },
  { inst: 'brass', vol: 0.09, layer: 'player', notes: mel(`
    D5:3 E5:1 F5:4 | A5:3 G5:1 F5:2 E5:2 | D5:3 E5:1 F5:2 D5:2 | E5:8 |
    D5:3 E5:1 F5:4 | A5:3 Bb5:1 A5:2 G5:2 | F5:4 D5:4 | E5:4 C#5:4 |
    Bb5:3 A5:1 G5:4 | D5:4 G5:4 | A5:3 G5:1 F5:4 | D5:8 |
    F5:4 D5:4 | E5:4 G5:4 | E5:3 C#5:1 A4:4 | r:8`) },
  { inst: 'drone', vol: 0.05, layer: 'enemy', notes: [[[midi('D2'), midi('A2'), midi('D3')], 128]] },
  { inst: 'drum', vol: 0.1, layer: 'enemy', notes: beat(16, [[0, 1], [0.5, 1], [0, 3], [0.6, 1], [0.4, 1], [0, 1]]) },
];

// The city with no name, and the oak: bells in E lydian, a long way down.
const CITY = [
  { inst: 'bell', vol: 0.13, notes: mel(`E5:2 B5:3 G#5:3 | D#6:4 B5:4 | r:2 A#5:2 E5:4 | r:8 | G#5:3 F#5:1 E5:4 | B4:8 | r:8 | r:8`) },
  { inst: 'bell', vol: 0.05, pan: -0.4, notes: mel(`r:8 | E4:8 | r:8 | B3:8 | r:8 | F#4:8 | r:8 | E4:8`) },
  { inst: 'drone', vol: 0.03, notes: [[[midi('E2'), midi('B2')], 64]] },
];

const TRACKS = {
  home: { step: 0.3, voices: homeVoices() },
  night: { step: 0.36, voices: homeVoices({ all: true }) }, // the last night: everyone, and slower
  camp: { step: 0.38, voices: homeVoices({ lead: 'harp' }).slice(0, 3) }, // the tune on a lone harp, by the fire
  road: { step: 0.29, voices: ROAD },
  battle: { step: 0.2, voices: BATTLE },
  city: { step: 0.42, voices: CITY },
};
const STINGS = {
  victory: { step: 0.16, voices: [
    { inst: 'brass', vol: 0.11, notes: mel('D4:2 F#4:2 A4:2 D5:12') },
    { inst: 'brass', vol: 0.07, notes: mel('r:6 A4:12') },
    { inst: 'drum', vol: 0.16, notes: [[0, 6, 1], [0, 12, 0.7]] },
    { inst: 'harp', vol: 0.08, notes: mel('r:6 D4:1 F#4:1 A4:1 D5:1 F#5:1 A5:7') },
  ] },
  defeat: { step: 0.3, voices: [
    { inst: 'strings', vol: 0.07, notes: [[[midi('D3'), midi('F3'), midi('A3')], 6], [[midi('C#3'), midi('E3'), midi('A3')], 6], [[midi('D3'), midi('F3')], 10]] },
    { inst: 'flute', vol: 0.08, notes: mel('A4:3 G4:1 F4:2 E4:6 D4:10') },
  ] },
};

// ---------------------------------------------------------------- the instruments
// Each: (ctx, out, t, midi or [midi], seconds held, velocity). Quiet on purpose: the bus and the compressor do the rest.
const INST = {
  flute(c, out, t, m, dur, v) {
    const f = hz(m), g = c.createGain(), o = c.createOscillator(), o2 = c.createOscillator(), g2 = c.createGain(), lp = c.createBiquadFilter();
    o.type = 'sine'; o2.type = 'triangle'; o.frequency.value = f; o2.frequency.value = f * 2; g2.gain.value = 0.12;
    const vib = c.createOscillator(), vg = c.createGain(); vib.frequency.value = 5.2; vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(f * 0.007, t + Math.min(0.5, dur));
    vib.connect(vg); vg.connect(o.frequency); vg.connect(o2.frequency);
    lp.type = 'lowpass'; lp.frequency.value = 2600;
    const end = t + dur;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.07); g.gain.setTargetAtTime(v * 0.8, t + 0.07, 0.2);
    g.gain.setTargetAtTime(0.0001, end, 0.09);
    o.connect(g); o2.connect(g2); g2.connect(g); g.connect(lp); lp.connect(out);
    for (const x of [o, o2, vib]) { x.start(t); x.stop(end + 0.6); }
  },
  harp(c, out, t, m, dur, v) {
    const f = hz(m), g = c.createGain(), o = c.createOscillator(), o2 = c.createOscillator(), g2 = c.createGain(), lp = c.createBiquadFilter();
    o.type = 'triangle'; o2.type = 'sine'; o.frequency.value = f; o2.frequency.value = f * 2; g2.gain.value = 0.35;
    lp.type = 'lowpass'; lp.frequency.setValueAtTime(3200, t); lp.frequency.exponentialRampToValueAtTime(700, t + 0.5);
    const ring = Math.max(0.8, Math.min(2.4, dur + 1));
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + ring);
    o.connect(g); o2.connect(g2); g2.connect(g); g.connect(lp); lp.connect(out);
    for (const x of [o, o2]) { x.start(t); x.stop(t + ring + 0.05); }
  },
  bass(c, out, t, m, dur, v) {
    const g = c.createGain(), o = c.createOscillator(), lp = c.createBiquadFilter();
    o.type = 'triangle'; o.frequency.value = hz(m); lp.type = 'lowpass'; lp.frequency.value = 700;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.01); g.gain.setTargetAtTime(v * 0.35, t + 0.01, 0.12); g.gain.setTargetAtTime(0.0001, t + dur * 0.9, 0.06);
    o.connect(g); g.connect(lp); lp.connect(out); o.start(t); o.stop(t + dur + 0.5);
  },
  drone(c, out, t, m, dur, v) {
    const g = c.createGain(), lp = c.createBiquadFilter(), oscs = [];
    lp.type = 'lowpass'; lp.frequency.value = 480; lp.Q.value = 0.6;
    for (const k of [m]) for (const det of [1, 1.004]) { const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(k) * det; o.connect(g); oscs.push(o); }
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 1.6); g.gain.setValueAtTime(v, t + Math.max(1.6, dur - 0.2)); g.gain.linearRampToValueAtTime(0.0001, t + dur + 1.4);
    g.connect(lp); lp.connect(out); for (const o of oscs) { o.start(t); o.stop(t + dur + 1.5); }
  },
  strings(c, out, t, m, dur, v) {
    const g = c.createGain(), lp = c.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = 1500;
    const oscs = [1, 0.997].map((det) => { const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(m) * det; o.connect(g); return o; });
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.4); g.gain.setValueAtTime(v, t + Math.max(0.4, dur - 0.05)); g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.6);
    g.connect(lp); lp.connect(out); for (const o of oscs) { o.start(t); o.stop(t + dur + 0.7); }
  },
  brass(c, out, t, m, dur, v) {
    const g = c.createGain(), lp = c.createBiquadFilter(), o = c.createOscillator();
    o.type = 'sawtooth'; o.frequency.value = hz(m);
    lp.type = 'lowpass'; lp.Q.value = 1.2; lp.frequency.setValueAtTime(350, t); lp.frequency.linearRampToValueAtTime(1900, t + 0.07); lp.frequency.setTargetAtTime(1000, t + 0.07, 0.25);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.05); g.gain.setTargetAtTime(v * 0.75, t + 0.05, 0.3); g.gain.setTargetAtTime(0.0001, t + dur, 0.08);
    o.connect(lp); lp.connect(g); g.connect(out); o.start(t); o.stop(t + dur + 0.6);
  },
  bell(c, out, t, m, dur, v) {
    const f = hz(m);
    for (const [r, a, d] of [[1, 1, 3.2], [2.76, 0.4, 1.6], [5.4, 0.2, 0.8], [0.5, 0.25, 4]]) {
      const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = f * r;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v * a, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + d + 0.05);
    }
  },
  drum(c, out, t, m, dur, v) { // a frame drum: a thump and a little skin
    const o = c.createOscillator(), g = c.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(105, t); o.frequency.exponentialRampToValueAtTime(52, t + 0.22);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
    o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.45);
    noiseHit(c, out, t, 'lowpass', 500, v * 0.5, 0.07);
  },
  tick(c, out, t, m, dur, v) { noiseHit(c, out, t, 'highpass', 5000, v, 0.03); },
};
function noiseHit(c, out, t, type, f, v, d) {
  if (!sfx.noiseBuf) return;
  const s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain();
  s.buffer = sfx.noiseBuf; fl.type = type; fl.frequency.value = f;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.002); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  s.connect(fl); fl.connect(g); g.connect(out); s.start(t, Math.random()); s.stop(t + d + 0.02);
}

// ---------------------------------------------------------------- the player
/** a track's voices as note-on lists by step, and its length in steps */
function compile(track) {
  const L = Math.max(...track.voices.map((v) => len(v.notes)));
  const voices = track.voices.map((v) => {
    const at = new Map(); let s = 0;
    for (const [m, l, vel] of v.notes) { if (m != null) at.set(s, [m, l, vel == null ? 1 : vel]); s += l; }
    return { ...v, at, len: len(v.notes) };
  });
  return { ...track, L, voices };
}
const COMPILED = Object.fromEntries(Object.entries(TRACKS).map(([k, t]) => [k, compile(t)]));
const STUNG = Object.fromEntries(Object.entries(STINGS).map(([k, t]) => [k, compile(t)]));

class Music {
  constructor() {
    try { this.off = localStorage.getItem(KEY) === 'off'; } catch { this.off = false; }
    this.id = null; this.layers = {}; this.cur = null; this.hall = null;
    this.timer = setInterval(() => this.tick(), 40); if (this.timer.unref) this.timer.unref(); // (node, in the tests)
  }
  toggle() {
    this.off = !this.off;
    try { localStorage.setItem(KEY, this.off ? 'off' : 'on'); } catch {}
    if (this.off) this.stop(); else { const id = this.id; this.id = null; this.want(id, this.layers); }
    return !this.off;
  }
  /** the room the music plays in: a short hall, built from noise once */
  room() {
    if (this.hall) return this.hall;
    const c = sfx.ctx, n = Math.floor(c.sampleRate * 2.6), ir = c.createBuffer(2, n, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 3.2; }
    const conv = c.createConvolver(); conv.buffer = ir;
    const input = c.createGain(), dry = c.createGain(), wet = c.createGain(); dry.gain.value = 0.75; wet.gain.value = 0.4;
    input.connect(dry); input.connect(conv); conv.connect(wet); dry.connect(sfx.master); wet.connect(sfx.master);
    return (this.hall = input);
  }
  /** play this, crossfading from whatever is playing; layers: { v1: true, player: false, ... } */
  want(id, layers = {}) {
    if (id !== this.id) { this.id = id; this.layers = { ...layers }; this.start(); return; }
    for (const [k, on] of Object.entries(layers)) if (!!this.layers[k] !== !!on) { this.layers[k] = !!on; this.fadeLayer(k, on); }
  }
  start() {
    this.stop();
    const c = sfx.ctx; if (!c || this.off || !this.id || !COMPILED[this.id]) return;
    const T = COMPILED[this.id], bus = c.createGain(), layerGains = {};
    bus.gain.setValueAtTime(0.0001, c.currentTime); bus.gain.setTargetAtTime(BUS, c.currentTime + 0.3, 0.7); bus.connect(this.room());
    for (const v of T.voices) {
      const name = v.layer || '_'; if (layerGains[name]) continue;
      const g = c.createGain(); g.gain.value = v.layer && !this.layers[v.layer] ? 0 : 1; g.connect(bus); layerGains[name] = g;
    }
    this.cur = { T, bus, layerGains, step: 0, next: c.currentTime + 0.35, pans: new Map() };
  }
  stop() {
    const cur = this.cur; this.cur = null; if (!cur || !sfx.ctx) return;
    const c = sfx.ctx; cur.bus.gain.cancelScheduledValues(c.currentTime); cur.bus.gain.setTargetAtTime(0.0001, c.currentTime, 0.5);
    setTimeout(() => { try { cur.bus.disconnect(); } catch {} }, 4000);
  }
  fadeLayer(k, on) {
    const cur = this.cur; if (!cur || !cur.layerGains[k]) return;
    const c = sfx.ctx; cur.layerGains[k].gain.setTargetAtTime(on ? 1 : 0, c.currentTime, on ? 0.6 : 0.9);
  }
  /** a short phrase over a fade: the end of a battle */
  sting(name) {
    const c = sfx.ctx, S = STUNG[name]; this.id = `sting:${name}`; this.stop();
    if (!c || this.off || !S || c.state !== 'running') return;
    const bus = c.createGain(); bus.gain.value = BUS * 1.5; bus.connect(this.room());
    const t0 = c.currentTime + 0.25;
    for (const v of S.voices) for (const [s, [m, l, vel]] of v.at) this.note(v, bus, t0 + s * S.step, m, l * S.step, vel);
    setTimeout(() => { try { bus.disconnect(); } catch {} }, (S.L * S.step + 5) * 1000);
  }
  note(v, out, t, m, dur, vel) {
    const c = sfx.ctx; let dst = out;
    if (v.pan && c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = v.pan; p.connect(out); dst = p; }
    for (const k of [].concat(m)) INST[v.inst](c, dst, t, k, dur, v.vol * vel);
  }
  tick() {
    const c = sfx.ctx;
    if (c && !this.cur && this.id && !this.off && COMPILED[this.id]) this.start(); // the browser let sound start
    const cur = this.cur; if (!c || !cur || c.state !== 'running' || sfx.muted) return;
    if (cur.next < c.currentTime - 0.2) cur.next = c.currentTime + 0.05; // the tab slept: pick the tune up, don't race it
    const { T } = cur;
    while (cur.next < c.currentTime + 0.3) {
      for (const v of T.voices) {
        const e = v.at.get(cur.step % v.len); if (!e) continue;
        this.note(v, cur.layerGains[v.layer || '_'], cur.next, e[0], e[1] * T.step, e[2]);
      }
      cur.step = (cur.step + 1) % T.L; cur.next += T.step;
    }
  }
}

export const music = new Music();
export const SCORE = { TRACKS: COMPILED, STINGS: STUNG, INST, midi, mel, HOME_TUNE, HOME_CHORDS }; // for the tests
