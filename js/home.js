// Course home: totals, the quest list, badges and the save line.
import { load, save, clear, totals, saveLine, reviewDue } from './store.js';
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

const rv = reviewDue(state);
$('review').hidden = !rv;
if (rv) $('review').innerHTML = rv.due
  ? `<a class="q due" href="review.html"><span class="tag">Review ready · 3 questions · 10 XP each</span><b>Quick review</b><span>Three questions from quests you’ve finished, in new words. Recalling after a gap is what makes it stick.</span></a>`
  : `<div class="q"><span class="tag">Next review opens ${rv.days === 1 ? 'tomorrow' : `in ${rv.days} days`}</span><b>Quick review</b><span>The wait is on purpose: recalling after a gap beats recalling straight away. <a href="review.html">Practice now for no XP</a></span></div>`;

$('units').innerHTML = UNITS.map(u => {
  const won = u.quests.every(q => t.done.includes(q.n));
  return `<div class="unit"><h2>${u.name}</h2><span class="badge${won ? ' won' : ''}">${won ? '★ ' + u.badge + ' earned' : u.badge + ': finish every quest in this unit'}</span><div class="quests">${u.quests.map(q => {
    const s = state.quests[q.n], done = t.done.includes(q.n);
    const tag = done ? `Done ✓ · ${s.xp} XP` : !q.href ? 'Coming soon' : s ? 'In progress' : 'Ready';
    const body = `<span class="tag">Quest ${q.n} · ${tag}</span><b>${q.title}</b><span>${q.sub}</span>`;
    return q.href ? `<a class="q" href="${q.href}">${body}</a>` : `<div class="q soon">${body}</div>`;
  }).join('')}</div></div>`;
}).join('');

// Progress: completion percentages, and right against wrong answers.
const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
const bar = (label, p, note) => `<div class="pbar"><div class="plab"><b>${label}</b><span>${p}%${note ? ' · ' + note : ''}</span></div><div class="meter" role="img" aria-label="${label}: ${p} percent"><i style="width:${p}%"></i></div></div>`;
const started = all.filter(q => state.quests[q.n]);
$('pc').innerHTML = bar('Whole course', pct(t.done.length, all.length), `${t.done.length} of ${all.length} quests finished`) + started.map(q => {
  const s = state.quests[q.n], minis = Object.keys(s.mini || {}).length, total = s.total?.mini;
  // A quest is its mini tests plus the final questions.
  const p = s.done ? 100 : total ? pct(minis, total + 1) : 0;
  return bar(`Quest ${q.n}: ${q.title}`, p, s.done ? 'finished' : total ? `${minis} of ${total} mini tests done, final questions to go` : 'in progress');
}).join('');
const rows = [['Mini tests', 'mini'], ['Final questions', 'quiz']].map(([name, k]) => [name, ...Object.values(state.quests).reduce((a, s) => [a[0] + (s.tally?.[k]?.[0] || 0), a[1] + (s.tally?.[k]?.[1] || 0)], [0, 0])]);
rows.push(['Reviews', ...(state.review?.tally || [0, 0])]);
rows.unshift(['All answers', rows.reduce((a, r) => a + r[1], 0), rows.reduce((a, r) => a + r[2], 0)]);
$('ans').innerHTML = rows[0][1] + rows[0][2] === 0
  ? '<p>No answers counted yet. Answer a mini test or a final question and this fills in.</p>'
  : rows.map(([name, r, w]) => r + w === 0 ? `<div class="pbar"><div class="plab"><b>${name}</b><span>none yet</span></div></div>`
    : `<div class="pbar"><div class="plab"><b>${name}</b><span>${r} right (${pct(r, r + w)}%) · ${w} wrong (${100 - pct(r, r + w)}%)</span></div><div class="split" role="img" aria-label="${name}: ${r} right, ${w} wrong"><i style="flex:${r}"></i><u style="flex:${w}"></u></div></div>`).join('');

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

// Carry progress between devices: the code is this browser's saved progress, packed into text.
const pack = () => 'BQ1.' + btoa(unescape(encodeURIComponent(JSON.stringify(state))));
const unpack = text => {
  const m = text.trim().match(/^BQ1\.([A-Za-z0-9+/=]+)$/);
  if (!m) return null;
  try {
    const s = JSON.parse(decodeURIComponent(escape(atob(m[1]))));
    return s && typeof s === 'object' && s.quests && typeof s.quests === 'object' ? { quests: s.quests, ...(s.review && typeof s.review === 'object' ? { review: s.review } : {}) } : null;
  } catch { return null; }
};
$('code').onclick = async () => {
  try { await navigator.clipboard.writeText(pack()); $('codefb').textContent = 'Copied. Send it to yourself, then paste it on your other device.'; }
  catch { $('paste').value = pack(); $('paste').select(); $('codefb').textContent = 'Copy the code from the box.'; }
};
$('load').onclick = () => {
  const s = unpack($('paste').value);
  if (!s) { $('codefb').textContent = 'That doesn’t look like a progress code. Copy it again from your other device.'; return; }
  save(s); location.reload();
};

// Already running as an installed app? Then the how-to isn't needed.
if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) $('install').hidden = true;
