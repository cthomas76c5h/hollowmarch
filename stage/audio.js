// Sound, synthesised in the browser: no files to load. Each cue is a few oscillators and filtered noise shaped by
// short envelopes, kept quiet and dry so they sit under the music the game does not have yet. Ambient beds (wind,
// river, rain, fire) are looping noise through slow filters. Nothing plays until the player has pressed a key or
// clicked (the browser's rule), and M mutes; the choice is remembered.
import { rng } from './util.js';

const KEY = 'hollowmarch-world/sound';

class Sound {
  constructor() {
    this.ctx = null; this.master = null; this.beds = {}; this.r = rng(99);
    try { this.muted = localStorage.getItem(KEY) === 'off'; } catch { this.muted = false; }
  }
  /** Call from a key or click: the browser only lets sound start from one. */
  unlock() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain(); this.master.gain.value = this.muted ? 0 : 0.7;
    const comp = this.ctx.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 4;
    this.master.connect(comp); comp.connect(this.ctx.destination);
    const n = this.ctx.sampleRate * 2, buf = this.ctx.createBuffer(1, n, this.ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = this.r() * 2 - 1;
    this.noiseBuf = buf;
    if (this.wantBeds) this.ambience(this.wantBeds);
  }
  toggle() {
    this.muted = !this.muted;
    try { localStorage.setItem(KEY, this.muted ? 'off' : 'on'); } catch {}
    if (this.master) this.master.gain.setTargetAtTime(this.muted ? 0 : 0.7, this.ctx.currentTime, 0.05);
    return !this.muted;
  }
  get ready() { return !!this.ctx && !this.muted; }

  // ---------------------------------------------------------------- building blocks
  env(g, t, a, peak, d) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
  out(pan = 0) {
    const g = this.ctx.createGain();
    if (this.ctx.createStereoPanner) { const p = this.ctx.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, pan)); g.connect(p); p.connect(this.master); }
    else g.connect(this.master);
    return g;
  }
  tone({ type = 'sine', f0, f1 = f0, t = 0, a = 0.005, d = 0.15, v = 0.2, pan = 0 }) {
    const c = this.ctx, at = c.currentTime + t, o = c.createOscillator(), g = this.out(pan);
    o.type = type; o.frequency.setValueAtTime(f0, at); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, at + a + d);
    this.env(g, at, a, v, d); o.connect(g); o.start(at); o.stop(at + a + d + 0.05);
  }
  noise({ type = 'bandpass', f0, f1 = f0, q = 1, t = 0, a = 0.005, d = 0.12, v = 0.2, pan = 0 }) {
    const c = this.ctx, at = c.currentTime + t, s = c.createBufferSource(), f = c.createBiquadFilter(), g = this.out(pan);
    s.buffer = this.noiseBuf; s.loop = true; f.type = type; f.Q.value = q;
    f.frequency.setValueAtTime(f0, at); if (f1 !== f0) f.frequency.exponentialRampToValueAtTime(f1, at + a + d);
    this.env(g, at, a, v, d); s.connect(f); f.connect(g); s.start(at, this.r() * 1.5); s.stop(at + a + d + 0.05);
  }

  // ---------------------------------------------------------------- the cues
  /** name: what happened; o: { pan (-1..1), pitch (x), big } */
  play(name, o = {}) {
    if (!this.ready) return;
    const pan = o.pan || 0, p = o.pitch || 1, big = o.big ? 1.6 : 1;
    switch (name) {
      case 'step': this.noise({ type: 'lowpass', f0: 900 * p, q: 0.7, d: 0.04, v: 0.05, pan }); break;
      case 'step-water': this.noise({ f0: 1800 * p, f1: 700, q: 1.2, d: 0.12, v: 0.06, pan }); break;
      case 'step-wood': this.noise({ type: 'lowpass', f0: 1300 * p, q: 0.7, d: 0.05, v: 0.05, pan }); this.noise({ f0: 3200, q: 2, d: 0.08, v: 0.02, t: 0.01, pan }); break;
      case 'step-hoof': this.tone({ type: 'triangle', f0: 160 * p, f1: 90, d: 0.05, v: 0.08, pan }); this.noise({ type: 'lowpass', f0: 700, d: 0.04, v: 0.05, pan }); break;
      case 'swing': this.noise({ f0: 600 * p, f1: 2600 * p, q: 2.2, a: 0.04, d: 0.1, v: 0.09 * big, pan }); break;
      // the weapon families (the director's audio table, Dec 16): each has its own air before the contact
      case 'swing-sword': // short and bright: a cut
        this.noise({ f0: 1800 * p, f1: 5200 * p, q: 3, a: 0.015, d: 0.05, v: 0.08 * big, pan });
        this.tone({ type: 'triangle', f0: 2640 * p, f1: 2480 * p, t: 0.02, d: 0.06, v: 0.012, pan }); break;
      case 'swing-lance': // air pushed ahead of the point: low, then rising as it reaches
        this.noise({ type: 'lowpass', f0: 280 * p, f1: 1500 * p, q: 1.4, a: 0.04, d: 0.1, v: 0.12 * big, pan });
        this.noise({ f0: 2200, f1: 3600, q: 6, t: 0.05, d: 0.04, v: 0.03, pan }); break;
      case 'swing-axe': // the weight coming round: slow air and a low groan under it
        this.noise({ f0: 220 * p, f1: 1100 * p, q: 1.6, a: 0.09, d: 0.16, v: 0.13 * big, pan });
        this.tone({ type: 'sine', f0: 95 * p, f1: 62, a: 0.06, d: 0.18, v: 0.07 * big, pan }); break;
      case 'crit-tell': // the breath before a critical: a shimmer climbing to a ping
        this.tone({ type: 'sine', f0: 660, f1: 1760, a: 0.2, d: 0.06, v: 0.035, pan });
        this.noise({ f0: 2000, f1: 6500, q: 5, a: 0.2, d: 0.05, v: 0.03, pan });
        this.tone({ type: 'square', f0: 2093, t: 0.22, d: 0.09, v: 0.022, pan }); break;
      case 'crit': // laid over a critical's impact: a crack, and a low boom after it
        this.noise({ type: 'highpass', f0: 3200, d: 0.025, v: 0.22, pan });
        this.tone({ type: 'square', f0: 1568, f1: 1480, t: 0.005, d: 0.18, v: 0.03, pan });
        this.tone({ type: 'sine', f0: 90, f1: 38, t: 0.01, d: 0.35, v: 0.22, pan }); break;
      case 'ignite': // fire gathered: a rising roar with a few sparks in it
        this.noise({ type: 'lowpass', f0: 180, f1: 2600, q: 1.2, a: 0.3, d: 0.08, v: 0.09, pan });
        for (let i = 0; i < 4; i++) this.noise({ type: 'highpass', f0: 3500 + this.r() * 2500, d: 0.012, v: 0.035, t: 0.1 + i * 0.06, pan }); break;
      case 'fly-arrow': this.noise({ f0: 3800 * p, f1: 2600 * p, q: 9, a: 0.02, d: 0.12, v: 0.025, pan }); break;
      case 'hit-arrow': // a thunk: the point goes in and stops
        this.noise({ f0: 2600, f1: 1200, q: 2, d: 0.025, v: 0.1 * big, pan });
        this.tone({ type: 'triangle', f0: 330 * p, f1: 150, d: 0.07, v: 0.13 * big, pan }); break;
      case 'xp': this.tone({ type: 'square', f0: 1046 * p, d: 0.025, v: 0.012, pan }); break;
      case 'draw': this.noise({ f0: 2600, f1: 4200, q: 6, a: 0.12, d: 0.1, v: 0.025, pan }); this.tone({ type: 'triangle', f0: 120, f1: 150, a: 0.15, d: 0.05, v: 0.02, pan }); break;
      case 'twang': this.tone({ type: 'sawtooth', f0: 210 * p, f1: 170, d: 0.18, v: 0.07, pan }); this.noise({ f0: 2400, f1: 900, q: 3, d: 0.09, v: 0.05, pan }); break;
      case 'throw': this.noise({ f0: 500, f1: 1500, q: 1.5, a: 0.02, d: 0.16, v: 0.06, pan }); break;
      case 'hit-blade':
        this.noise({ type: 'highpass', f0: 2500, d: 0.03, v: 0.16 * big, pan });
        this.tone({ type: 'square', f0: 1320 * p, f1: 1180 * p, d: 0.2 * big, v: 0.035, pan, t: 0.004 });
        this.tone({ type: 'triangle', f0: 1980 * p, f1: 1760 * p, d: 0.26 * big, v: 0.03, pan, t: 0.004 });
        this.tone({ type: 'sine', f0: 140, f1: 60, d: 0.12, v: 0.12 * big, pan }); break;
      case 'hit-blunt':
        this.tone({ type: 'sine', f0: 120 * p, f1: 45, d: 0.22 * big, v: 0.26 * big, pan });
        this.noise({ type: 'lowpass', f0: 1200, f1: 200, d: 0.16, v: 0.18 * big, pan });
        this.noise({ f0: 900, q: 3, t: 0.015, d: 0.05, v: 0.08 * big, pan }); break; // the crunch
      case 'hit-pierce': // the point goes through: a sharp crack, then a punch
        this.noise({ type: 'highpass', f0: 3600, d: 0.02, v: 0.12 * big, pan });
        this.noise({ f0: 3000, f1: 700, q: 1.5, d: 0.07, v: 0.12 * big, pan });
        this.tone({ type: 'triangle', f0: 220 * p, f1: 85, d: 0.13, v: 0.16 * big, pan }); break;
      case 'hit-ember':
        this.noise({ type: 'lowpass', f0: 2400, f1: 300, a: 0.01, d: 0.4 * big, v: 0.2 * big, pan });
        for (let i = 0; i < 6; i++) this.noise({ type: 'highpass', f0: 3000 + this.r() * 3000, d: 0.015, v: 0.05, t: 0.05 + this.r() * 0.35, pan }); break;
      case 'hit-gale': this.noise({ f0: 700, f1: 3400, q: 3, a: 0.02, d: 0.3 * big, v: 0.14 * big, pan }); break;
      case 'hit-thunder':
        this.noise({ type: 'highpass', f0: 1500, d: 0.06, v: 0.25 * big, pan });
        this.noise({ type: 'lowpass', f0: 500, f1: 60, a: 0.03, d: 0.9, v: 0.3 * big, pan, t: 0.03 }); break;
      case 'miss': this.noise({ f0: 2400 * p, f1: 420, q: 2.5, a: 0.03, d: 0.2, v: 0.06, pan: pan * 1.3 }); this.noise({ f0: 900, f1: 300, q: 1.5, t: 0.06, d: 0.12, v: 0.025, pan: pan * 1.6 }); break; // air going past and away: no contact in it
      case 'cast': this.tone({ type: 'sine', f0: 330 * p, f1: 660 * p, a: 0.2, d: 0.15, v: 0.04, pan }); this.noise({ f0: 1200, f1: 3800, q: 4, a: 0.25, d: 0.1, v: 0.03, pan }); break;
      case 'fly-ember': this.noise({ type: 'lowpass', f0: 600, f1: 1600, a: 0.05, d: 0.25, v: 0.08, pan }); break;
      case 'die': this.tone({ type: 'triangle', f0: 220, f1: 70, a: 0.01, d: 0.5, v: 0.08, pan }); this.noise({ type: 'lowpass', f0: 600, f1: 120, t: 0.32, d: 0.2, v: 0.14, pan }); break;
      case 'heal': [523, 659, 784, 1047].forEach((f, i) => this.tone({ type: 'sine', f0: f, t: i * 0.07, d: 0.35, v: 0.05, pan })); break;
      case 'level': [392, 523, 659, 784, 1047].forEach((f, i) => this.tone({ type: 'square', f0: f, t: i * 0.08, d: i === 4 ? 0.45 : 0.12, v: 0.035, pan })); break;
      case 'stat-up': this.tone({ type: 'square', f0: 784 * p, f1: 1046 * p, d: 0.07, v: 0.03, pan }); break;
      case 'great-level': [392, 523, 659, 784, 1047, 1319].forEach((f, i) => this.tone({ type: 'square', f0: f, t: i * 0.07, d: i === 5 ? 0.7 : 0.12, v: 0.04, pan })); [523, 659, 784].forEach((f) => this.tone({ type: 'triangle', f0: f, t: 0.45, d: 0.8, v: 0.04 })); break;
      case 'promote': [262, 330, 392, 523, 659, 784].forEach((f, i) => this.tone({ type: 'triangle', f0: f, t: i * 0.11, d: 0.7, v: 0.06 })); [523, 659, 784, 1047].forEach((f) => this.tone({ type: 'square', f0: f, t: 0.72, d: 1.1, v: 0.025 })); break;
      case 'arrive': this.tone({ type: 'sine', f0: 200, f1: 90, d: 0.18, v: 0.12, pan }); this.noise({ type: 'lowpass', f0: 900, d: 0.12, v: 0.08, pan }); break;
      case 'coin': this.tone({ type: 'square', f0: 1568, t: 0, d: 0.06, v: 0.03 }); this.tone({ type: 'square', f0: 2093, t: 0.06, d: 0.2, v: 0.03 }); break;
      case 'seize': [262, 330, 392, 523].forEach((f, i) => this.tone({ type: 'triangle', f0: f, t: i * 0.12, d: 0.6, v: 0.06 })); break;
      case 'horn-blue': this.tone({ type: 'triangle', f0: 294, a: 0.08, d: 0.5, v: 0.06 }); this.tone({ type: 'triangle', f0: 440, a: 0.08, d: 0.5, v: 0.04, t: 0.12 }); break;
      case 'horn-red': this.tone({ type: 'sawtooth', f0: 147, a: 0.06, d: 0.55, v: 0.04 }); this.tone({ type: 'sawtooth', f0: 139, a: 0.06, d: 0.55, v: 0.03, t: 0.02 }); break;
      case 'ui-move': this.tone({ type: 'square', f0: 880, d: 0.025, v: 0.012 }); break;
      case 'ui-ok': this.tone({ type: 'square', f0: 660, d: 0.04, v: 0.02 }); this.tone({ type: 'square', f0: 990, t: 0.04, d: 0.06, v: 0.02 }); break;
      case 'ui-back': this.tone({ type: 'square', f0: 520, f1: 390, d: 0.07, v: 0.02 }); break;
      case 'alarm': this.tone({ type: 'square', f0: 784, d: 0.08, v: 0.03 }); this.tone({ type: 'square', f0: 784, t: 0.12, d: 0.08, v: 0.03 }); break;
      default: break;
    }
  }

  // ---------------------------------------------------------------- the beds
  /** names: any of wind, river, rain, fire. Fades out what is not named. */
  ambience(names) {
    this.wantBeds = names;
    if (!this.ctx) return;
    const c = this.ctx, now = c.currentTime;
    for (const [k, b] of Object.entries(this.beds)) if (!names.includes(k)) { b.g.gain.setTargetAtTime(0, now, 0.6); setTimeout(() => { try { b.stop(); } catch {} }, 4000); delete this.beds[k]; }
    for (const k of names) if (!this.beds[k]) this.beds[k] = this.bed(k);
  }
  bed(kind) {
    const c = this.ctx, now = c.currentTime, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noiseBuf; s.loop = true;
    const spec = { wind: ['lowpass', 380, 0.5, 0.05], river: ['bandpass', 700, 0.6, 0.035], rain: ['highpass', 2800, 0.4, 0.04], fire: ['lowpass', 260, 0.7, 0.04] }[kind];
    f.type = spec[0]; f.frequency.value = spec[1]; f.Q.value = spec[2];
    g.gain.value = 0; g.gain.setTargetAtTime(spec[3], now, 1.2);
    // a slow wobble on the filter, so the bed breathes
    const lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = kind === 'wind' ? 0.09 : 0.23; lg.gain.value = spec[1] * 0.35;
    lfo.connect(lg); lg.connect(f.frequency); lfo.start();
    s.connect(f); f.connect(g); g.connect(this.master); s.start(now, this.r());
    let timer = null;
    if (kind === 'fire') { // crackles, on their own clock
      const pop = () => { if (this.ready) this.noise({ type: 'highpass', f0: 2000 + this.r() * 3000, d: 0.01 + this.r() * 0.02, v: 0.02 + this.r() * 0.03 }); timer = setTimeout(pop, 60 + this.r() * 380); };
      pop();
    }
    return { g, stop: () => { s.stop(); lfo.stop(); clearTimeout(timer); } };
  }
}

export const sfx = new Sound();
