# Phase reel: uninterrupted recordings of real play, with the game's sound (DIRECTION.md, "Combat audio").
#   python -I tools/phase_reel.py <out_dir> [turn enemy end] [--field=smoke@ford] [--seeds=40]
# A small engagement is set on a real field (the rest of both sides stood down), then played through the game's own
# command path: the company's moves chosen by the tactician bot, the enemy's by its AI, every event performed by the
# stage at normal speed. Each scene searches seeds (a silent dry run first, the same seed then performed) for one that
# shows what it is meant to show. Sound: every cue the stage plays is logged, rendered offline by the same synthesiser
# (stage/audio.js) at the moment it was played, and laid under the video. Music is not included. Clips: <= 10 s.
import sys, pathlib, mimetypes, time, subprocess, shutil, base64, json
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
args = [a for a in sys.argv[1:] if not a.startswith('--')]
out = pathlib.Path(args[0]); out.mkdir(parents=True, exist_ok=True)
opt = lambda k, d: next((a.split('=', 1)[1] for a in sys.argv if a.startswith(f'--{k}=')), d)
FIELD, SEEDS, MAXLEN = opt('field', 'smoke@ford'), int(opt('seeds', '40')), 10.0

# cast: [dx, dy, cls, weapon, side, extra]; want: what the performed events must contain
SCENES = {
  # the company's turn: sword, axe, bow and fire, each with a foe in reach
  # (three of the company: a fourth will not fit in the ten seconds the director's reviews allow). The company's orders
  # are given as a player gives them, [who, whom, where from]: the tactician bot, left to itself, sometimes waits
  'turn': {'phase': 'blue', 'cast': [[-2, 0, 'duelist', 'sword', 'blue'], [-3, 2, 'archer', 'bow', 'blue'], [-2, 4, 'arcanist', 'tome', 'blue'],
                                     [1, 0, 'warden', 'lance', 'red'], [1, 2, 'reaver', 'axe', 'red'], [2, 4, 'duelist', 'sword', 'red']],
           'orders': [[0, 3, [0, 0]], [1, 4, [-1, 2]], [2, 5, [0, 4]]], 'want': {'kinds': 4}},
  # the enemy's phase: three of them come on; counters, a miss and a fall
  'enemy': {'phase': 'red', 'cast': [[0, 0, 'warden', 'lance', 'blue'], [0, 2, 'duelist', 'sword', 'blue'], [-1, 1, 'mender', 'staff', 'blue'],
                                      [3, 0, 'reaver', 'axe', 'red', {'hp': 7}], [3, 2, 'warden', 'lance', 'red'], [4, 1, 'archer', 'bow', 'red']],
            'want': {'miss': 1, 'die': 1, 'counter': 1}},
  # the end of a chapter: the last foe falls, experience, a level-up, victory, and the way into the aftermath
  'end': {'phase': 'blue', 'cast': [[-2, 0, 'duelist', 'sword', 'blue', {'xp': 95}], [1, 0, 'reaver', 'axe', 'red', {'hp': 2, 'last': 1}]], 'orders': [[0, 1, [0, 0]]],
          'want': {'die': 1, 'level': 1}},
}
want = args[1:] or list(SCENES)

def serve(route):
    path = route.request.url.split('://', 1)[1].split('/', 1)[1].split('?')[0] or 'index.html'; f = ROOT / path
    if not f.is_file(): return route.fulfill(status=404, body='')
    route.fulfill(status=200, body=f.read_bytes(), headers={'content-type': 'text/javascript' if f.suffix in ('.js', '.mjs') else (mimetypes.guess_type(str(f))[0] or 'application/octet-stream')})

LIB = r"""
() => {
window.__open = async ({ battle, field }) => {
  const G = window.hollowmarch; G.save.flags.smoke = true;
  G.startChapter(battle, field); let s = G.screen; if (s.picks) { s.march(); s = G.screen; }
  window.__base = s; return !!s.B;
};
/** a fresh battle on the same field, with seed k, and the cast set on it; everyone else stood down */
window.__setup = async ({ cast, seed, show }) => {
  const G = window.hollowmarch, base = window.__base, E = await import('/rules/engine.js');
  const t = new base.constructor({ field: base.field, map: base.B.M.id, chapter: base.ch, seed, onEnd: (who, B) => { window.__ended = who; } });
  const B = t.B, S = t.S;
  const blue = B.units.filter((u) => u.side === 'blue' && !u.dead && !u.guest), red = B.units.filter((u) => u.side === 'red' && !u.dead && !u.boss);
  const [ax, ay] = blue[0].post || [blue[0].x, blue[0].y];
  const ok = (x, y) => x >= 0 && y >= 0 && x < B.M.w && y < B.M.h && Number.isFinite(E.COST.foot[B.M.t[y * B.M.w + x]]) && B.M.t[y * B.M.w + x] !== "~";
  let anchor = null;
  for (let r = 0; r < 14 && !anchor; r++) for (let dy = -r; dy <= r && !anchor; dy++) for (let dx = -r; dx <= r && !anchor; dx++) {
    const ox = ax + dx, oy = ay + dy;
    // the cast's tiles and a margin round them all open ground, so nobody is walled in
    if (cast.every(([cx, cy]) => { for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (!ok(ox + cx + i, oy + cy + j)) return false; return true; })) anchor = [ox, oy];
  }
  anchor = anchor || [ax, ay];
  const pool = { blue: [...blue], red: [...red] }, used = [];
  for (const [dx, dy, cls, w, side, extra = {}] of cast) {
    const u = pool[side].shift(); used.push(u);
    u.cls = cls; u.x = anchor[0] + dx; u.y = anchor[1] + dy; u.post = [u.x, u.y];
    u.items = [{ id: w, uses: (E.WEAPONS[w] || {}).uses || null }]; u.eq = 0; u.moved = false;
    if (extra.hp) u.hp = Math.min(u.maxhp, extra.hp);
    if (extra.xp != null) u.xp = extra.xp;
  }
  for (const u of B.units) if (!used.includes(u)) { u.dead = true; u.x = -9; u.y = -9; u.standdown = 1; }
  if (B.R) { B.R = { ...B.R, turnLimit: 99 }; } if (B.scenario) { B.scenario.reinforce = []; }
  S.actors.clear(); for (const u of B.units) { const a = S.actor(u.id); if (u.dead) { a.fade = 1; a.hidden = true; } }
  if (show) {
    G.screen = t; t.talk = null; t.banner = null; t.note = null;
    const c = cast.reduce((m, [dx, dy]) => [m[0] + dx, m[1] + dy], [0, 0]).map((v, i) => Math.round(anchor[i] + v / cast.length));
    t.cursor = c; t.miniOn = false; t.view.centerOn(t.wx(c[0]) + S.T / 2, t.wy(c[1]) + S.T / 2, true);
  }
  window.__t = t; window.__cast = used.map((u) => u.id); window.__anchor = anchor; return window.__cast;
};
/** a player's order: [cast index of who, of whom, tile (from the anchor) to strike from] -> the action, or null */
window.__order = (E, B, [i, j, at]) => {
  const u = B.units[window.__cast[i]], d = B.units[window.__cast[j]]; if (!u || u.dead || !d || d.dead) return null;
  const x = window.__anchor[0] + at[0], y = window.__anchor[1] + at[1], arms = E.armsFor(B, { ...u, x, y }, E.manhattan(x, y, d.x, d.y));
  return { uid: u.id, to: y * B.M.w + x, kind: 'attack', target: d.id, weapon: arms[0] ?? u.eq };
};
/** the phase, silently: what would happen on this seed */
window.__dry = async ({ phase, orders }) => {
  const E = await import('/rules/engine.js'), t = window.__t, B = t.B, evs = [];
  if (phase === 'red') evs.push(...E.runCommand(B, { end: 1 }, t.policy));
  if (orders) for (const o of orders) { const a = window.__order(E, B, o); if (a && !B.over) evs.push(...E.runCommand(B, { a }, t.policy)); }
  else
  for (let n = 0; n < 60 && !B.over && B.side === phase; n++) {
    const a = E.aiAction(B, phase === 'blue' ? E.POLICIES.tactician : t.policy); if (!a) break;
    evs.push(...E.runCommand(B, { ai: a }, t.policy));
  }
  const strikes = evs.filter((e) => e.type === 'strike'), firsts = new Map(); let counter = 0;
  for (let i = 1; i < strikes.length; i++) if (strikes[i].src === strikes[i - 1].dst && strikes[i].dst === strikes[i - 1].src) counter++;
  return { kinds: new Set(strikes.map((e) => e.kind)).size, miss: strikes.filter((e) => !e.hit).length, die: evs.filter((e) => e.type === 'die').length, counter,
    level: evs.filter((e) => e.type === 'level').length, over: B.over || null, n: strikes.length };
};
/** the phase, performed: through the screen's own paths (the player's actions as the player's, the enemy's turn as it is) */
window.__perform = async ({ phase, orders }) => {
  const E = await import('/rules/engine.js'), t = window.__t, B = t.B;
  window.__phaseDone = false;
  if (phase === 'red') { t.mode = 'anim'; t.phaseEnd(); const wait = () => { if ((B.side === 'blue' && t.mode === 'idle') || B.over) window.__phaseDone = true; else setTimeout(wait, 50); }; setTimeout(wait, 300); return; }
  const queue = orders ? [...orders] : null;
  const next = () => {
    if (B.over) { t.finish(); window.__phaseDone = true; return; }
    let a = null; if (queue) { while (queue.length && !(a = window.__order(E, B, queue.shift()))); } else a = E.aiAction(B, E.POLICIES.tactician);
    if (!a || B.side !== 'blue') { window.__phaseDone = true; return; }
    const u = B.units[a.uid]; t.cursor = [u.x, u.y]; t.mode = 'anim';
    const ev = t.command(queue ? { a } : { ai: a });
    t.play(ev, () => { if (B.over) { t.finish(); window.__phaseDone = true; return; } setTimeout(next, 180); }); // a beat between orders, the player's hand
  };
  next();
};
/** sound: log every cue as the stage plays it */
window.__listen = async () => { const A = await import('/stage/audio.js'); window.__cues = []; A.sfx.play = (name, o = {}) => { window.__cues.push({ name, o: { ...o }, t: performance.now() }); }; };
/** render the logged cues with the same synthesiser, offline, from t0 for dur seconds: a 16-bit WAV, base64 */
window.__render = async ({ t0, dur }) => {
  const A = await import('/stage/audio.js'), sr = 44100, off = new OfflineAudioContext(2, Math.ceil(sr * dur), sr);
  const inst = new A.sfx.constructor(); inst.muted = false; let now = 0;
  const ctx = new Proxy(off, { get: (T, k) => (k === 'currentTime' ? now : typeof T[k] === 'function' ? T[k].bind(T) : T[k]) });
  inst.ctx = ctx; inst.master = off.createGain(); inst.master.gain.value = 0.7;
  const comp = off.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 4; inst.master.connect(comp); comp.connect(off.destination);
  const n = sr * 2, nb = off.createBuffer(1, n, sr), d = nb.getChannelData(0); for (let i = 0; i < n; i++) d[i] = inst.r() * 2 - 1; inst.noiseBuf = nb;
  const play = A.sfx.constructor.prototype.play;
  for (const c of window.__cues) { now = (c.t - t0) / 1000; if (now < 0 || now > dur) continue; play.call(inst, c.name, c.o); }
  const buf = await off.startRendering(), L = buf.getChannelData(0), R = buf.getChannelData(1), len = L.length;
  const wav = new DataView(new ArrayBuffer(44 + len * 4)), str = (o, s) => { for (let i = 0; i < s.length; i++) wav.setUint8(o + i, s.charCodeAt(i)); };
  str(0, 'RIFF'); wav.setUint32(4, 36 + len * 4, true); str(8, 'WAVEfmt '); wav.setUint32(16, 16, true); wav.setUint16(20, 1, true); wav.setUint16(22, 2, true);
  wav.setUint32(24, sr, true); wav.setUint32(28, sr * 4, true); wav.setUint16(32, 4, true); wav.setUint16(34, 16, true); str(36, 'data'); wav.setUint32(40, len * 4, true);
  for (let i = 0; i < len; i++) { wav.setInt16(44 + i * 4, Math.max(-1, Math.min(1, L[i])) * 32767, true); wav.setInt16(46 + i * 4, Math.max(-1, Math.min(1, R[i])) * 32767, true); }
  const bytes = new Uint8Array(wav.buffer); let s = ''; for (let i = 0; i < bytes.length; i += 32768) s += String.fromCharCode(...bytes.subarray(i, i + 32768));
  return { b64: btoa(s), cues: window.__cues.filter((c) => c.t >= t0 && c.t - t0 <= dur * 1000).map((c) => [Math.round(c.t - t0), c.name]) };
};
}
"""

def met(r, w):
    return all((r.get(k) or 0) >= v for k, v in w.items())

with sync_playwright() as p:
    b = p.chromium.launch(); errs = []
    battle, field = FIELD.split('@')
    for name in want:
        sc = SCENES[name]
        # find a seed that shows the scene
        pg = b.new_page(viewport={'width': 1280, 'height': 720}); pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.route('http://game.local/**', serve); pg.goto('http://game.local/index.html'); pg.wait_for_function('window.ready === true', timeout=30000)
        pg.evaluate(LIB); pg.evaluate('(a) => window.__open(a)', {'battle': battle, 'field': field})
        seed = None
        for k in range(1, SEEDS + 1):
            pg.evaluate('(a) => window.__setup(a)', {'cast': sc['cast'], 'seed': k, 'show': False})
            r = pg.evaluate('(a) => window.__dry(a)', {'phase': sc['phase'], 'orders': sc.get('orders')})
            if k <= 2: print(name, k, r)
            if met(r, sc['want']): seed = k; print(name, 'seed', k, r); break
        pg.close()
        if seed is None: print(name, 'no seed shows it'); continue
        vids = out / f'.{name}'; shutil.rmtree(vids, ignore_errors=True)
        ctx = b.new_context(viewport={'width': 1280, 'height': 720}, record_video_dir=str(vids), record_video_size={'width': 1280, 'height': 720})
        t0 = time.time(); pg = ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.route('http://game.local/**', serve); pg.goto('http://game.local/index.html'); pg.wait_for_function('window.ready === true', timeout=30000)
        pg.evaluate(LIB); pg.evaluate('(a) => window.__open(a)', {'battle': battle, 'field': field})
        for _ in range(200):
            if pg.evaluate('!window.hollowmarch.screen.talk && window.hollowmarch.screen.mode === "idle"'): break
            pg.keyboard.press('z'); pg.wait_for_timeout(120)
        pg.evaluate('window.__listen()')
        pg.evaluate('(a) => window.__setup(a)', {'cast': sc['cast'], 'seed': seed, 'show': True}); pg.wait_for_timeout(900)
        box = pg.query_selector('#screen').bounding_box()
        start = time.time() - t0; pt0 = pg.evaluate('performance.now()')
        pg.evaluate('(a) => window.__perform(a)', {'phase': sc['phase'], 'orders': sc.get('orders')})
        held = None
        while time.time() - t0 - start < MAXLEN + 0.3:
            if pg.evaluate('window.__phaseDone') and name != 'end': pg.wait_for_timeout(500); break
            if pg.evaluate('!!window.hollowmarch.screen.talk'):  # a panel or a line to read: read it (1.6 s), then on
                held = held or time.time()
                if time.time() - held > 2.2: pg.keyboard.press('z'); held = None
            pg.wait_for_timeout(50)
        dur = min(MAXLEN, time.time() - t0 - start)
        r = pg.evaluate('(a) => window.__render(a)', {'t0': pt0, 'dur': dur})
        wav = out / f'.{name}.wav'; wav.write_bytes(base64.b64decode(r['b64']))
        ctx.close(); src = next(vids.glob('*.webm'))
        crop = f"crop={int(box['width'])//2*2}:{int(box['height'])//2*2}:{int(box['x'])}:{int(box['y'])}"
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', f'{start:.2f}', '-i', str(src), '-i', str(wav), '-t', f'{dur:.2f}', '-vf', crop + ',scale=960:-2', '-map', '0:v', '-map', '1:a',
                        '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-r', '30', '-c:a', 'aac', '-b:a', '160k', '-shortest', str(out / f'{name}.mp4')], check=True)
        (out / f'{name}.cues.json').write_text(json.dumps(r['cues']))
        wav.unlink(); shutil.rmtree(vids, ignore_errors=True)
        print(name, f'{dur:.1f}s', len(r['cues']), 'cues')
    b.close()
print('errors', errs[:5])
