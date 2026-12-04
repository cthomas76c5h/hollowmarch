// The company's own history: what actually happened in each battle, kept in the save so the people of the company
// can talk about it afterwards. It reads the engine's rules events (never the stage's), and keeps only what a
// conversation might turn on: who struck down whom, who nearly fell, who was pulled back from the edge, who fell,
// whether a village burned. Small and plain on purpose: counters, firsts and one summary of the last battle.

const BLUE_KEY = { 'Wren': 'wren', 'Sir Garran Vale': 'garran', 'Maud Fenner': 'maud', 'Brother Ansel': 'ansel', 'Tamsin Hale': 'tamsin', 'Corlis': 'corlis' };
/** a company member's speaker key: the cast key for the principals, the name itself for the militia */
export const keyOf = (name) => BLUE_KEY[name] || name;

export const freshChronicle = () => ({ battles: 0, wins: 0, losses: 0, streak: 0, kills: {}, firsts: {}, healedLow: {}, fell: {}, visited: {}, last: null });

/** a log for one battle, filled as the engine reports */
export function battleLog(kind, id) {
  return { kind, id, kills: {}, closeCalls: {}, fell: [], healedLow: [], razed: 0, wrenHitBy: new Set(), maudHitBy: new Set(), lastHitBy: {}, visits: [], firsts: {}, shifts: [], talked: [] };
}

/** take in the events of one action or phase. B is read, never changed. */
export function observe(log, B, evs) {
  for (const e of evs) {
    if (e.type === 'strike') {
      const a = B.units[e.src], d = B.units[e.dst];
      log.lastHitBy[d.id] = a.id;
      if (e.hit && d.side === 'blue' && d.name === 'Wren') log.wrenHitBy.add(a.id);
      if (e.hit && d.side === 'blue' && d.name === 'Maud Fenner') log.maudHitBy.add(a.id);
      if (e.hit && d.side === 'blue' && d.name && e.hp > 0 && e.hp <= d.maxhp / 4) log.closeCalls[d.name] = true;
    } else if (e.type === 'die') {
      const d = B.units[e.uid], a = B.units[log.lastHitBy[d.id]];
      if (d.side === 'blue' && d.name) log.fell.push(d.name);
      if (a && a.side === 'blue' && a.name) {
        log.kills[a.name] = (log.kills[a.name] || 0) + 1;
        if (a.name === 'Sir Garran Vale' && log.wrenHitBy.has(d.id)) log.firsts.garranSavedWren = true; // he cut down the one who had her
        if (a.name === 'Corlis' && d.look === 'pennant') log.firsts.corlisFellPennant = true; // someone he once rode beside
        if (a.name === 'Corlis' && log.maudHitBy.has(d.id)) log.firsts.corlisSavedMaud = true; // he went for the one who had her
      }
    } else if (e.type === 'heal' && e.src != null) {
      const a = B.units[e.src], d = B.units[e.dst], before = e.hp - e.amt;
      if (a && d && a.name && d.name && before <= d.maxhp / 3) log.healedLow.push([a.name, d.name]);
    } else if (e.type === 'raze') log.razed++;
    else if (e.type === 'visit' && e.title) { const u = B.units[e.uid]; log.visits.push([e.title, u && u.name]); } // who went and looked
    else if (e.type === 'shift' && e.id) log.shifts.push(e.id); // the ground changed: a sluice, a gate
    else if (e.type === 'talk') { const d = B.units[e.dst]; if (d && d.name) log.talked.push(d.name); } // someone won over
  }
}

/** fold a finished battle into the save's chronicle */
export function commit(chron, log, won, B) {
  chron.battles++;
  if (won) { chron.wins++; chron.streak++; } else { chron.losses++; chron.streak = 0; }
  for (const [n, k] of Object.entries(log.kills)) chron.kills[n] = (chron.kills[n] || 0) + k;
  for (const k of Object.keys(log.firsts)) chron.firsts[k] = chron.firsts[k] || chron.battles;
  if (log.closeCalls.Wren) chron.firsts.wrenCloseCall = chron.firsts.wrenCloseCall || chron.battles;
  if (log.razed) chron.firsts.villageLost = chron.firsts.villageLost || chron.battles;
  for (const [healer, who] of log.healedLow) if (healer === 'Brother Ansel') chron.healedLow[who] = chron.healedLow[who] || chron.battles;
  for (const n of log.fell) chron.fell[n] = (chron.fell[n] || 0) + 1;
  chron.visited = chron.visited || {}; for (const [t, n] of log.visits) chron.visited[t] = chron.visited[t] || n || true;
  const named = B.units.filter((u) => u.side === 'blue' && u.name).length;
  chron.last = {
    n: chron.battles, kind: log.kind, id: log.id, won,
    flawless: won && log.fell.length === 0 && named > 0,
    fell: log.fell, closeCalls: Object.keys(log.closeCalls), razed: log.razed,
    kills: log.kills, firsts: Object.keys(log.firsts), healedLow: log.healedLow, shifts: log.shifts, talked: log.talked,
  };
}
