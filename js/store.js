// Progress lives in this browser only (localStorage). Nothing is sent anywhere.
const KEY = 'body-quests-v1';

export function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && typeof s === 'object' && s.quests) return s;
  } catch {}
  return { quests: {} };
}

export function save(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
}

export function clear() {
  try { localStorage.removeItem(KEY); } catch {}
}

// Spaced review: opens a day after a quest is finished, then the gaps grow.
export const GAPS = [1, 3, 7, 14, 30];
const DAY = 864e5;
export function reviewDue(state, now = Date.now()) {
  const done = Object.values(state.quests).filter(q => q.done);
  if (!done.length) return null;
  const r = state.review || {};
  // Quests finished before reviews existed have no timestamp: treat them as due.
  const from = r.last || Math.min(...done.map(q => q.doneAt || 0));
  const at = from + GAPS[Math.min(r.n || 0, GAPS.length - 1)] * DAY;
  return { at, due: now >= at, days: Math.max(1, Math.ceil((at - now) / DAY)), count: r.n || 0 };
}

// Course totals: 25 XP per final question right on the first try, 10 XP per review question, 100 XP per level.
export function totals(state) {
  const done = Object.entries(state.quests).filter(([, q]) => q.done);
  const xp = done.reduce((sum, [, q]) => sum + (q.xp || 0), 0) + (state.review?.xp || 0);
  return {
    xp,
    level: 1 + Math.floor(xp / 100),
    toNext: 100 - (xp % 100),
    missed: [...new Set(done.flatMap(([, q]) => q.missed || []))],
    last: Math.max(0, ...done.map(([n]) => +n)),
    done: done.map(([n]) => +n),
  };
}

export function saveLine(state) {
  const t = totals(state);
  if (!t.done.length) return 'Body Quests save line: no quests finished yet';
  return `Body Quests save line: Quest ${t.last} done | Total XP ${t.xp} | Level ${t.level} | Missed: ${t.missed.join(', ') || 'none'}`;
}
