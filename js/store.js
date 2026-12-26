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

// Course totals: 25 XP per final question right on the first try, 100 XP per level.
export function totals(state) {
  const done = Object.entries(state.quests).filter(([, q]) => q.done);
  const xp = done.reduce((sum, [, q]) => sum + (q.xp || 0), 0);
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
