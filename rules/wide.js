// The battlefield expansion (docs/DIRECTION.md, "Battlefield scale and camera", current state; docs/EXPANSION.md).
// An Act I field is given more physical space: its original map is kept, and a larger one is laid out round it with the
// same landmarks where the old one had them, more ground between, and new ground past its edges. Every chapter, band and
// scene was written in the old field's coordinates; a field's `remap` carries any of them onto the new one, so what the
// chapter says happens where it happened, and the new map only has to say what moved (a door, a road, a pass).
// Pure data: no window, no art. The tests check every remapped coordinate lands on ground of the same kind.

/**
 * A remap from the old field's tiles onto the new: xs[x] and ys[y] (the old column and row each became), and moves,
 * 'x,y' (old) -> [x, y] (new), for the places that moved on their own. Fractional tiles (a scene's seats) follow the
 * whole tile they sit in.
 */
export function remapper({ xs, ys, moves = {} }) {
  const f = (x, y) => {
    const m = moves[`${x},${y}`]; if (m) return [m[0], m[1]];
    const ix = Math.max(0, Math.min(xs.length - 1, Math.floor(x))), iy = Math.max(0, Math.min(ys.length - 1, Math.floor(y)));
    return [xs[ix] + (x - Math.floor(x)), ys[iy] + (y - Math.floor(y))];
  };
  return f;
}

const isPair = (v) => Array.isArray(v) && v.length === 2 && Number.isFinite(v[0]) && Number.isFinite(v[1]);
const isPairs = (v) => Array.isArray(v) && v.every(isPair);

/**
 * Carry a chapter (or any part of one: a scenario, a band, a reinforcement) from the old field's coordinates onto the
 * new. Every `at: [x, y]` and every `tiles: [[x, y], ...]` is remapped, wherever it is (visits, their shifts, columns,
 * the horn, homes, prisoners, a talk's shift). A field may say outright where something now is, by what it is called
 * (field.moved; new coordinates):
 *   places   title -> [x, y]        a visit or a home by its title
 *   columns  tag or note -> [x, y]  a column (reinforce) by its tag, or the start of its note
 *   shifts   id -> [[x, y], ...]    a shift's tiles by its id (the rain's fields, the moat: they grow with the map)
 *   lists    'escort.exit' -> [[x, y], ...]  a list of places by its object's key and its own (the way out, a fire line)
 *   rules    { turnLimit, ... }  merged into the chapter's rules (a longer road may need more turns: the Way)
 *   star     { from, to, width }    the star's band (an axis range, which no remap can carry): replaces the scenario's
 * Also remapped: lists of places under `at` or `exit` (an escort's starts and its way out), and `own: [[x, y, side]]`
 * (ground held when the battle opens: Bain's counting houses). Everything else is copied as it is. Functions stay functions (a chapter's win lines may be one).
 */
export function relocate(obj, field) {
  if (!field || !field.remap) return obj;
  const R = field.remap, named = field.moved || {};
  const walk = (v, key, parent, pkey) => {
    if (Array.isArray(v)) {
      const listed = key && named.lists && named.lists[`${pkey}.${key}`];
      if (listed && isPairs(v)) return listed.map((p) => [...p]);
      if ((key === 'at' || key === 'exit') && isPairs(v)) return v.map(([x, y]) => R(x, y));
      if (key === 'own') return v.map((e) => (Array.isArray(e) && e.length === 3 && Number.isFinite(e[0]) ? [...R(e[0], e[1]), e[2]] : e));
      if (key === 'tiles' && isPairs(v)) {
        const id = parent && parent.id, own = id && named.shifts && named.shifts[id];
        return own ? own.map((p) => [...p]) : v.map(([x, y]) => R(x, y));
      }
      return v.map((e) => walk(e, null, v, key));
    }
    if (v && typeof v === 'object') {
      if (key === 'star' && named.star) return { ...v, ...named.star };
      const out = {};
      for (const [k, e] of Object.entries(v)) {
        if (k === 'at' && isPair(e)) {
          const title = v.title, tag = v.tag, note = v.note || '';
          const byTitle = title && named.places && named.places[title];
          const byCol = named.columns && (tag && named.columns[tag] || Object.entries(named.columns).find(([n]) => note.startsWith(n))?.[1]);
          out[k] = byTitle ? [...byTitle] : byCol ? [...byCol] : R(e[0], e[1]);
        } else out[k] = walk(e, k, v, key);
      }
      return out;
    }
    return v;
  };
  const out = walk(obj, null, null);
  if (named.rules && out && out.rules) out.rules = { ...out.rules, ...named.rules };
  return out;
}

/** a 'x,y' keyed table (places' names) carried onto the new field */
export function rekey(table, remap) {
  const out = {};
  for (const [k, v] of Object.entries(table || {})) { const [x, y] = k.split(',').map(Number), [a, b] = remap(x, y); out[`${a},${b}`] = v; }
  return out;
}

/** xs or ys from a list of the old lines that gained ground after them: grow(20, { 4: 2, 11: 3 }, 1) is twenty old
 *  columns, a new column before the first (lead 1), two more after old column 4 and three after old column 11 */
export function grow(n, after = {}, lead = 0) {
  const out = []; let at = lead;
  for (let i = 0; i < n; i++) { out.push(at); at += 1 + (after[i] || 0); }
  return out;
}
