// The named cast still on the old hand-made 24x24 figures (art/units.js, art/company.js, art/promoted.js) wear the
// director's generic class art instead, in their own faction's colours, until their own sheets are drawn
// (docs/CHARACTER_ART_DIRECTION.md; the director, Dec 16: "the new or better or generic option"). When a character's
// own sheet arrives, take their keys out of OLD. Loaded after every class's art and every character's own.
// HM.FALLBACK names the replaced keys: in battle sprites.js skips them and dresses the unit by its actual class.
(function () {
  const HM = window.HM, U = HM.units || (HM.units = {}), T = HM.troops || {};
  // key: [class, faction]  ('+' keys are the promoted form: the class's default promotion)
  const OLD = {
    'maud+': ['marksman', 'militia'], 'corlis+': ['ravager', 'militia'],
    ansel: ['mender', 'guard'], 'ansel+': ['hierarch', 'guard'],
    tamsin: ['arcanist', 'guard'], 'tamsin+': ['magister', 'guard'],
    seraphine: ['arcanist', 'veyr'], ysolde: ['warden', 'guard'], merrin: ['arcanist', 'guard'], thale: ['arcanist', 'guard'],
    rook: ['archer', 'militia'], kit: ['duelist', 'militia'], odile: ['mender', 'militia'], dunmore: ['duelist', 'militia'],
    tansy: ['warden', 'militia'], hesper: ['fenwing', 'veyr'], rhosk: ['duelist', 'pennant'],
  };
  HM.FALLBACK = new Set();
  for (const [key, [cls, faction]] of Object.entries(OLD)) {
    const f = (T[faction] && T[faction][cls]) || (T.guard && T.guard[cls]);
    if (!f) continue;
    U[key] = f; HM.FALLBACK.add(key);
  }
})();
