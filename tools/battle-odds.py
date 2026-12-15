# How winnable is each Act I battle for the engine's AI playing the company? Many seeds, three play styles.
# Run: python -I tools/battle-odds.py [avel,lamps]   (needs the dev server on :8091). 20 seeds per style; Act I with a
# fresh (level 1) company, later chapters with their own written armies.
# Runs each chapter as the game builds it (startChapter / startBand), then re-seeds the same setup.
# A military victory and a mission are reported apart (the director, Dec 15): `secured`/`lost` are the battle's objectives
# (its visits: accounts, prisoners, lamps) carried out or lost, on average; `clean` the wins that lost none of them.
import json, pathlib
from playwright.sync_api import sync_playwright
JS = r"""
async ({ id, field, band, seeds, levels }) => {
  const E = await import('/rules/engine.js'), G = window.hollowmarch;
  const act1 = ['smoke', 'greywater', 'crownfall'].includes(id); // Act I as before; later chapters with Act I behind them
  G.save.flags = { smoke: id !== 'smoke', greywater: id === 'crownfall' || !act1, ...(act1 ? {} : { crownfall: 1, avel: id === 'lamps' ? 1 : 0 }) }; G.save.roster = levels || {};
  if (id === 'lamps') G.save.found = { ...(G.save.found || {}), av: { carried: ['chronicle'], burned: [], calder: 'fled' } }; // one account carried: the south lamp unlit
  if (band) { G.save.bands[band] = G.save.bands[band] || {}; G.startBand({ id: band }); } else G.startChapter(id, field);
  const T = G.screen, out = {};
  const goals0 = (B) => Object.values(B.visits).filter((v) => !v.hidden).length;
  for (const pol of ['tactician', 'aggressive', 'cautious']) {
    const r = { win: 0, lose: 0, draw: 0, turns: [], down: [], reasons: {}, secured: [], lost: [], clean: 0 };
    for (let s = 1; s <= seeds; s++) {
      const t = new T.constructor({ field: T.field, map: T.B.M.id || ('field-' + field), chapter: T.ch, seed: s, onEnd: () => {} });
      const B = t.B; let n = 0;
      const goals = Object.values(B.visits).filter((v) => !v.hidden).map((v) => v.title);
      while (!B.over && n++ < 20000) { const a = E.aiAction(B, B.side === 'blue' ? E.POLICIES[pol] : t.policy); if (a) E.apply(B, a); else E.endPhase(B); }
      r[B.over === 'blue' ? 'win' : B.over === 'red' ? 'lose' : 'draw']++; r.reasons[B.reason] = (r.reasons[B.reason] || 0) + 1;
      r.turns.push(B.turn); r.down.push(B.units.filter((u) => u.side === 'blue' && u.dead).length);
      const left = new Set(Object.values(B.visits).map((v) => v.title)), lost = goals.filter((g) => B.gone.includes(g)).length;
      r.secured.push(goals.filter((g) => !left.has(g) && !B.gone.includes(g)).length); r.lost.push(lost); if (B.over === 'blue' && !lost) r.clean++;
    }
    const avg = (a) => +(a.reduce((x, y) => x + y, 0) / a.length).toFixed(1);
    out[pol] = { win: r.win, lose: r.lose, draw: r.draw, reasons: r.reasons, turns: avg(r.turns), down: avg(r.down), goals: goals0(T.B), secured: avg(r.secured), lost: avg(r.lost), clean: r.clean };
  }
  return out;
}
"""
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page()
    pg.goto('http://127.0.0.1:8091/index.html'); pg.wait_for_function('window.ready === true')
    pg.evaluate("() => { const G = window.hollowmarch; G.screen.confirm(); }")  # leave the title
    # map id the field registers under
    import sys
    only = sys.argv[1].split(',') if len(sys.argv) > 1 else None   # e.g. avel,lamps: just these chapters (field = id)
    runs = [(n, dict(id=n, field=n)) for n in only] if only else [('fords', dict(id='smoke', field='ford')), ('greywater', dict(id='greywater', field='greywater')), ('crownfall', dict(id='crownfall', field='crownfall')),
                       ('band Jory', dict(band='b1', id='smoke')), ('band Ferrier', dict(band='b5', id='greywater')), ('band Tolley', dict(band='b4', id='greywater')), ('band Marta', dict(band='b6', id='greywater'))]
    for name, args in runs:
        args.setdefault('field', None); args.setdefault('band', None)
        res = pg.evaluate(JS, {**args, 'seeds': 20, 'levels': None})
        print(name, json.dumps(res))
    b.close()
