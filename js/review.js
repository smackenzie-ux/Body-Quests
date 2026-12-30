// The spaced review: three questions from finished quests, asked again after a gap.
// Topics you missed, and topics reviewed least recently, come first. 10 XP each on the first try.
import { load, save, totals, reviewDue, GAPS } from './store.js';
import { celebrate } from './engine.js';
import { QUIZ as Q1 } from './quest-1-quiz.js';
import { QUIZ as Q2 } from './quest-2-quiz.js';
import { QUIZ as Q3 } from './quest-3-quiz.js';
import { QUIZ as Q4 } from './quest-4-quiz.js';
import { QUIZ as Q5 } from './quest-5-quiz.js';
import { QUIZ as Q6 } from './quest-6-quiz.js';
import { QUIZ as Q7 } from './quest-7-quiz.js';
import { QUIZ as Q8 } from './quest-8-quiz.js';
import { QUIZ as Q9 } from './quest-9-quiz.js';
import { QUIZ as Q10 } from './quest-10-quiz.js';
import { QUIZ as Q11 } from './quest-11-quiz.js';
import { QUIZ as Q12 } from './quest-12-quiz.js';
import { QUIZ as Q13 } from './quest-13-quiz.js';

const BANK = { 1: Q1, 2: Q2, 3: Q3, 4: Q4, 5: Q5, 6: Q6, 7: Q7, 8: Q8, 9: Q9, 10: Q10, 11: Q11, 12: Q12, 13: Q13 }; // add each quest's questions here as it is built
const PER = 3, XP = 10;
const $ = id => document.getElementById(id);
const el = $('rev');
const state = load();
const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
const chip = () => { const t = totals(state); $('xp').textContent = `${t.xp} XP · Level ${t.level}`; };
const when = d => d === 1 ? 'tomorrow' : `in ${d} days`;
chip();

const due = reviewDue(state);
const r = state.review = state.review || { n: 0, xp: 0, last: 0, seen: {} };
r.seen = r.seen || {};
r.tally = r.tally || [0, 0];
const tally = ok => { r.tally[ok ? 0 : 1]++; save(state); };

// Every topic from every finished quest.
const pool = Object.entries(state.quests).filter(([n, q]) => q.done && BANK[n]).flatMap(([n, q]) =>
  BANK[n].map((item, i) => ({ id: `${n}.${i}`, item, missed: (q.missed || []).includes(item.k) })));

if (!due || !pool.length) {
  el.innerHTML = '<p class="kick">Quick review</p><h2>Nothing to review yet</h2><p>Finish a quest first. Its review opens a day later.</p><div class="row"><a class="btn go" href="./">Back to all quests</a></div>';
} else {
  const scored = due.due;
  const rank = t => (r.seen[t.id]?.at || 0) - ((r.seen[t.id] ? r.seen[t.id].miss : t.missed) ? 1e15 : 0);
  const picks = shuffle(pool).sort((a, b) => rank(a) - rank(b)).slice(0, PER);
  const queue = picks.map((_, i) => i), first = {};
  let locked = false;
  // Never the wording you saw last time.
  const wording = t => t.item.v[((r.seen[t.id]?.v ?? -1) + 1 + (t.bump || 0)) % t.item.v.length];

  const finish = () => {
    const hits = picks.filter((_, i) => first[i]).length, before = totals(state).level;
    picks.forEach((t, i) => { r.seen[t.id] = { at: Date.now(), v: ((r.seen[t.id]?.v ?? -1) + 1 + (t.bump || 0)) % t.item.v.length, miss: !first[i] }; });
    if (scored) { r.xp = (r.xp || 0) + XP * hits; r.n = (r.n || 0) + 1; r.last = Date.now(); }
    save(state); chip();
    const t = totals(state), next = reviewDue(state);
    const missed = picks.filter((_, i) => !first[i]).map(p => p.item.k);
    el.innerHTML = `<p class="kick">Review done ✓</p><h2 tabindex="-1" class="pop">${hits === picks.length ? 'All three, after a gap!' : 'Review done!'}</h2>
<p><span class="big">${scored ? XP * hits + ' XP' : hits + ' of ' + picks.length}</span><br>${hits} of ${picks.length} right on the first try.${scored ? '' : ' This was practice, so no XP.'}</p>
${scored ? `<p>${t.level > before ? `<b>Level up!</b> You are now level ${t.level}.` : `You are level ${t.level}, ${t.toNext} XP from level ${t.level + 1}.`}</p>` : ''}
<p>${missed.length ? `Coming back first next time: ${missed.join(', ')}.` : 'Nothing missed.'} Your next review opens ${when(next.days)}.${scored && r.n < GAPS.length ? ' The gap grows each time, because a longer wait makes the recall work harder.' : ''}</p>
<div class="row"><a class="btn go" href="./">Back to all quests</a></div>`;
    el.querySelector('h2').focus({ preventScroll: true });
    celebrate(null, hits === picks.length ? 'big' : 'small');
  };

  const draw = () => {
    if (!queue.length) return finish();
    const k = queue[0], t = picks[k], v = wording(t), retry = first[k] === false, asked = Object.keys(first).length;
    el.innerHTML = `<div class="pips" aria-hidden="true">${picks.map((_, i) => `<i class="${first[i] ? 'y' : first[i] === false ? 'n' : ''}${i === k ? ' c' : ''}"></i>`).join('')}</div>
<p class="kick">${retry ? 'Second chance · same idea, new words' : `Review question ${asked + 1} of ${picks.length} · ${scored ? XP + ' XP' : 'practice'}`}</p><h2 tabindex="-1">${v.q}</h2>
<div class="recall"><p class="small">Recall first: say your answer in your head before you look at the choices.</p><button class="go" data-reveal>I have an answer · show the choices</button></div>
<div class="stack" hidden>${shuffle(v.opts.map((o, j) => [o, j])).map(([o, j]) => `<button class="opt" data-j="${j}">${o}</button>`).join('')}</div><div id="qfb"></div>`;
    locked = false;
  };

  el.onclick = ev => {
    const rv = ev.target.closest('[data-reveal]');
    if (rv) { rv.parentElement.hidden = true; const s = el.querySelector('.stack'); s.hidden = false; s.querySelector('.opt').focus({ preventScroll: true }); return; }
    const b = ev.target.closest('.opt');
    if (!b || locked) return;
    locked = true;
    const k = queue[0], t = picks[k], v = wording(t), ok = +b.dataset.j === v.a;
    el.querySelectorAll('.opt').forEach(o => {
      o.disabled = true;
      if (+o.dataset.j === v.a) { o.classList.add('right'); o.append(' ✓'); }
      else if (o === b) { o.classList.add('wrong'); o.append(' ✗'); }
    });
    let msg;
    if (ok) {
      const firstTry = first[k] === undefined;
      if (firstTry) first[k] = true;
      queue.shift(); tally(true);
      msg = firstTry ? `Still there after the gap!${scored ? ` +${XP} XP` : ''}` : 'Got it this time. It will come back sooner next review.';
      celebrate(b, 'small');
    } else {
      if (first[k] === undefined) first[k] = false;
      tally(false);
      t.bump = (t.bump || 0) + 1;
      queue.push(queue.shift());
      msg = 'Not quite. Forgetting a little is normal, and pulling it back is the point. It returns in new words.';
    }
    $('qfb').innerHTML = `<div class="panel pop" style="min-height:0;margin:14px 0" role="status"><h3>${msg}</h3><p>${t.item.why}</p></div><button class="go" id="qn">${queue.length ? 'Next question' : 'See my results'}</button>`;
    $('qn').focus({ preventScroll: true });
    $('qn').onclick = () => { draw(); el.querySelector('h2')?.focus({ preventScroll: false }); };
  };
  draw();
}
