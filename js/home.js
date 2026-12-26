// Course home: totals, the quest list, badges and the save line.
import { load, clear, totals, saveLine } from './store.js';
import { UNITS } from './course.js';

const $ = id => document.getElementById(id);
const state = load(), t = totals(state);
const all = UNITS.flatMap(u => u.quests);

$('xp').textContent = t.xp;
$('level').textContent = t.level;
$('done').textContent = `${t.done.length} of ${all.length}`;
$('meter').style.width = `${100 - t.toNext}%`;
$('tonext').textContent = `${t.toNext} XP to level ${t.level + 1}.`;
$('save').textContent = saveLine(state);

const next = all.find(q => q.href && !t.done.includes(q.n));
$('cta').innerHTML = next
  ? `<a class="btn go" href="${next.href}">${state.quests[next.n] ? 'Continue' : 'Start'} Quest ${next.n}: ${next.title}</a>`
  : '<span><b>You’ve finished every quest that is ready.</b> More are on the way.</span>';

$('units').innerHTML = UNITS.map(u => {
  const won = u.quests.every(q => t.done.includes(q.n));
  return `<div class="unit"><h2>${u.name}</h2><span class="badge${won ? ' won' : ''}">${won ? '★ ' + u.badge + ' earned' : u.badge + ': finish every quest in this unit'}</span><div class="quests">${u.quests.map(q => {
    const s = state.quests[q.n], done = t.done.includes(q.n);
    const tag = done ? `Done ✓ · ${s.xp} XP` : !q.href ? 'Coming soon' : s ? 'In progress' : 'Ready';
    const body = `<span class="tag">Quest ${q.n} · ${tag}</span><b>${q.title}</b><span>${q.sub}</span>`;
    return q.href ? `<a class="q" href="${q.href}">${body}</a>` : `<div class="q soon">${body}</div>`;
  }).join('')}</div></div>`;
}).join('');

$('copy').onclick = async () => {
  try { await navigator.clipboard.writeText(saveLine(state)); $('copy').textContent = 'Copied'; }
  catch { getSelection().selectAllChildren($('save')); $('copy').textContent = 'Selected, now copy it'; }
};
// Two taps, so progress is never wiped by accident.
let armed = false;
$('reset').onclick = () => {
  if (!armed) { armed = true; $('reset').textContent = 'Tap again to erase all progress'; return; }
  clear(); location.reload();
};
