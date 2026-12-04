# How winnable is each Act I battle for the engine's AI playing the company? Many seeds, three play styles.
# Run: python -I tools/battle-odds.py   (needs the dev server on :8091). 20 seeds per style, fresh (level 1) company.
# Runs each chapter as the game builds it (startChapter / startBand), then re-seeds the same setup.
import json, pathlib
from playwright.sync_api import sync_playwright
JS = r"""
async ({ id, field, band, seeds, levels }) => {
  const E = await import('/rules/engine.js'), G = window.hollowmarch;
  G.save.flags = { smoke: id !== 'smoke', greywater: id === 'crownfall' }; G.save.roster = levels || {};
  if (band) { G.save.bands[band] = G.save.bands[band] || {}; G.startBand({ id: band }); } else G.startChapter(id, field);
  const T = G.screen, out = {};
  for (const pol of ['tactician', 'aggressive', 'cautious']) {
    const r = { win: 0, lose: 0, draw: 0, turns: [], down: [], reasons: {} };
    for (let s = 1; s <= seeds; s++) {
      const t = new T.constructor({ field: T.field, map: T.B.M.id || ('field-' + field), chapter: T.ch, seed: s, onEnd: () => {} });
      const B = t.B; let n = 0;
      while (!B.over && n++ < 20000) { const a = E.aiAction(B, B.side === 'blue' ? E.POLICIES[pol] : t.policy); if (a) E.apply(B, a); else E.endPhase(B); }
      r[B.over === 'blue' ? 'win' : B.over === 'red' ? 'lose' : 'draw']++; r.reasons[B.reason] = (r.reasons[B.reason] || 0) + 1;
      r.turns.push(B.turn); r.down.push(B.units.filter((u) => u.side === 'blue' && u.dead).length);
    }
    const avg = (a) => +(a.reduce((x, y) => x + y, 0) / a.length).toFixed(1);
    out[pol] = { win: r.win, lose: r.lose, draw: r.draw, reasons: r.reasons, turns: avg(r.turns), down: avg(r.down) };
  }
  return out;
}
"""
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page()
    pg.goto('http://127.0.0.1:8091/index.html'); pg.wait_for_function('window.ready === true')
    pg.evaluate("() => { const G = window.hollowmarch; G.screen.confirm(); }")  # leave the title
    # map id the field registers under
    for name, args in [('fords', dict(id='smoke', field='ford')), ('greywater', dict(id='greywater', field='greywater')), ('crownfall', dict(id='crownfall', field='crownfall')),
                       ('band Jory', dict(band='b1', id='smoke')), ('band Ferrier', dict(band='b5', id='greywater')), ('band Tolley', dict(band='b4', id='greywater')), ('band Marta', dict(band='b6', id='greywater'))]:
        args.setdefault('field', None); args.setdefault('band', None)
        res = pg.evaluate(JS, {**args, 'seeds': 20, 'levels': None})
        print(name, json.dumps(res))
    b.close()
