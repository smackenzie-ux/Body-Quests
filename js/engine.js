// Runs one quest page: slides, a mini test after each topic, then the final questions.
// A question you miss comes back later in different words.
import { load, save, totals, saveLine } from './store.js';

const $ = id => document.getElementById(id);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const YES = ['Yes! Nailed it.', 'Strong work!', 'Exactly right.', 'Your neurons are firing!', 'Boom. Correct.'];
const COLORS = ['#1d7f55', '#f2b705', '#4fd39a', '#f5c542', '#2f9a98', '#dff3e9'];

// Confetti. size: 'spark' (one right step), 'small' (a mini test or question), 'big' (quest done).
export function celebrate(from, size = 'small') {
  if (still) return;
  const big = size === 'big';
  const count = { spark: 12, small: 36, big: 130 }[size];
  const box = from ? from.getBoundingClientRect() : null;
  const ox = big || !box ? innerWidth / 2 : box.left + box.width / 2;
  const oy = big || !box ? innerHeight * 0.35 : Math.max(60, Math.min(innerHeight - 60, box.top + Math.min(box.height / 2, 140)));
  const layer = document.createElement('div');
  layer.className = 'confetti';
  layer.setAttribute('aria-hidden', 'true');
  document.body.append(layer);
  for (let i = 0; i < count; i++) {
    const bit = document.createElement('i');
    const angle = Math.random() * Math.PI * 2;
    const reach = (big ? 220 : 70) + Math.random() * (big ? 380 : 130);
    const dx = Math.cos(angle) * reach, dy = Math.sin(angle) * reach * 0.7 - (big ? 120 : 50);
    const spin = (Math.random() - 0.5) * 900;
    bit.style.cssText = `left:${ox}px;top:${oy}px;width:${6 + Math.random() * 7}px;height:${8 + Math.random() * 8}px;background:${pick(COLORS)};border-radius:${Math.random() < 0.3 ? '50%' : '2px'}`;
    layer.append(bit);
    bit.animate([
      { transform: 'translate(-50%,-50%) rotate(0deg)', opacity: 1 },
      { transform: `translate(${dx}px,${dy}px) rotate(${spin * 0.6}deg)`, opacity: 1, offset: 0.55 },
      { transform: `translate(${dx * 1.15}px,${dy + (big ? 460 : 170)}px) rotate(${spin}deg)`, opacity: 0 },
    ], { duration: (big ? 2300 : 1100) + Math.random() * 600, easing: 'cubic-bezier(.15,.7,.3,1)', fill: 'forwards' });
  }
  setTimeout(() => layer.remove(), big ? 3200 : 1900);
}

export function quest(cfg) {
  const state = load();
  const st = state.quests[cfg.id] ??= {};
  st.mini ??= {};   // finished mini tests
  st.pred ??= {};   // predictions made before each topic
  st.try ??= {};    // guided steps ticked off on each slide
  st.rate ??= {};   // how close each spoken explanation was to the model answer
  st.vars ??= {};   // how many times each final question was missed, which picks its wording
  const keep = () => save(state);
  // Running count of answers, for the progress section on the home page.
  st.tally ??= { mini: [0, 0], quiz: [0, 0] };
  st.total = { mini: cfg.mini.length };
  const count = (kind, ok) => { st.tally[kind][ok ? 0 : 1]++; keep(); };
  const slides = [...document.querySelectorAll('.slide')];
  let at = -1, streak = 0;

  const miniDone = s => !s.dataset.test || st.mini[s.dataset.test];
  const chip = () => { const t = totals(state); $('xp').textContent = `${t.xp} XP · Level ${t.level}`; };
  const sync = () => {
    const s = slides[at], locked = !miniDone(s);
    $('back').disabled = at === 0;
    $('next').hidden = at === slides.length - 1;
    $('next').disabled = locked;
    $('next').textContent = locked ? 'Finish the mini test first' : 'Next';
    $('count').textContent = `${at + 1} of ${slides.length}`;
    $('prog').style.width = `${at / (slides.length - 1) * 100}%`;
  };
  const go = (i, focus = true) => {
    i = Math.max(0, Math.min(slides.length - 1, i));
    if (i === at) return;
    at = i;
    slides.forEach((s, j) => s.classList.toggle('on', j === i));
    st.slide = i; keep(); sync(); scrollTo(0, 0);
    if (focus) {
      const h = slides[i].querySelector('h1,h2,h3');
      if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
    }
  };
  $('back').onclick = () => go(at - 1);
  $('next').onclick = () => go(at + 1);
  document.addEventListener('click', e => {
    if (e.target.closest('[data-next]')) return go(at + 1);
    const jump = e.target.closest('[data-goto]');
    if (jump) { const i = slides.findIndex(s => s.id === jump.dataset.goto); if (i >= 0) go(i); }
  });

  /* ---------- predict first: a question before the topic, answered by the mini test ---------- */
  const predicts = cfg.predict || {};
  const drawPredict = key => {
    const el = document.querySelector(`[data-predict="${key}"]`), p = predicts[key], got = st.pred[key];
    if (!el) return;
    el.innerHTML = got == null
      ? `<p class="kick">Predict first · no score</p><p><b>${p.q}</b></p><div class="stack">${p.opts.map((o, j) => `<button data-j="${j}">${o}</button>`).join('')}</div>`
      : `<p class="kick">Prediction locked in</p><p><b>${p.q}</b></p><p>You said: “${p.opts[got]}” Now explore this slide and see whether you still agree. The mini test will settle it.</p>`;
    el.onclick = ev => {
      const b = ev.target.closest('[data-j]');
      if (!b) return;
      st.pred[key] = +b.dataset.j; keep(); drawPredict(key);
    };
  };
  Object.keys(predicts).forEach(drawPredict);
  const verdict = e => {
    const key = Object.keys(predicts).find(k => predicts[k].mini === e.id), p = predicts[key];
    if (!p || st.pred[key] == null) return '';
    return st.pred[key] === p.a
      ? `<p><b>Your prediction held up:</b> “${p.opts[p.a]}”</p>`
      : `<p><b>You predicted</b> “${p.opts[st.pred[key]]}” <b>It turned out to be</b> “${p.opts[p.a]}” Changing your mind is what learning looks like.</p>`;
  };

  /* ---------- try this: guided steps that tick themselves off as you do them ---------- */
  const tasks = cfg.tasks || {}, tapped = {};
  const drawTry = key => {
    const el = document.querySelector(`[data-try="${key}"]`), done = st.try[key] || [];
    if (el) el.innerHTML = `<p class="kick">Try this</p><ul>${tasks[key].map((t, i) => `<li class="${done[i] ? 'done' : ''}"><span aria-hidden="true">${done[i] ? '✓' : '○'}</span> ${t.t}${done[i] ? '<span class="sr"> (done)</span>' : ''}</li>`).join('')}</ul>`;
  };
  const checkTry = ev => {
    if (!ev.target.closest) return;
    for (const [key, list] of Object.entries(tasks)) list.forEach((t, i) => {
      if (t.ev !== ev.type || (st.try[key] || [])[i]) return;
      const hit = ev.target.closest(t.sel);
      if (!hit || (t.min != null && +hit.value < t.min)) return;
      if (t.all) {
        const k = ev.target.closest('[data-k]')?.dataset.k;
        if (!k) return;
        (tapped[key + i] ??= new Set()).add(k);
        if (tapped[key + i].size < t.all) return;
      }
      (st.try[key] ??= [])[i] = 1; keep(); drawTry(key);
      celebrate(document.querySelector(`[data-try="${key}"]`), 'spark');
    });
  };
  Object.keys(tasks).forEach(drawTry);
  document.addEventListener('click', checkTry, true);
  document.addEventListener('input', checkTry, true);
  document.addEventListener('keydown', e => {
    if (e.target.closest('input,button,select,textarea,[role=button],a')) return;
    if (e.key === 'ArrowRight' && !$('next').disabled && !$('next').hidden) go(at + 1);
    if (e.key === 'ArrowLeft') go(at - 1);
  });

  /* ---------- mini tests ---------- */
  const frame = (e, body) => `<p class="kick">Mini test ${e.n} of ${cfg.mini.length} · ${e.kind}</p><h2>${e.title}</h2>${e.lead || ''}${body}<p class="fb" role="status"></p>`;
  const tell = (el, text, good) => {
    const fb = el.querySelector('.fb');
    fb.textContent = text;
    fb.classList.toggle('pop', !!good);
    (el.querySelector('.cur') || el.querySelector('button:not(:disabled),input'))?.focus({ preventScroll: true });
  };
  const right = el => { streak++; count('mini', true); celebrate(el, 'spark'); return pick(YES) + (streak > 2 ? ` ${streak} in a row!` : ''); };
  const wrong = (kind = 'mini') => { streak = 0; count(kind, false); };
  const summary = (el, e, msg) => {
    el.onkeydown = null;
    const explain = e.explain ? `<div class="why"><p class="kick">Explain it · in your own words</p><p><b>${e.explain.q}</b></p><p class="small">Answer before you look. Trying first is what makes the model answer useful.</p><textarea data-mine rows="3" aria-label="Your explanation" placeholder="Type a sentence or two"></textarea><div class="row" data-gate><button data-show disabled>Compare with a model answer</button><button data-show data-aloud>I said it out loud</button></div><div hidden><p>${e.explain.a}</p><p class="small">How close were you?</p><div class="row">${['Got it', 'Partly', 'Not yet'].map((r, i) => `<button data-rate="${i}" aria-pressed="${st.rate[e.id] === i}">${r}</button>`).join('')}</div><p class="fb" role="status"></p></div></div>` : '';
    el.innerHTML = `<p class="kick">Mini test ${e.n} of ${cfg.mini.length} · done ✓</p><h2>${e.title}</h2><p class="pop"><b>${msg}</b> ${e.why}</p>${verdict(e)}${explain}<div class="row"><button class="go" data-next>Next slide</button><button data-again>Try it again</button></div>`;
    el.oninput = ev => { if (ev.target.matches('[data-mine]')) el.querySelector('[data-show]:not([data-aloud])').disabled = ev.target.value.trim().length < 12; };
    el.onclick = ev => {
      const show = ev.target.closest('[data-show]'), rate = ev.target.closest('[data-rate]');
      if (show) { const g = show.closest('[data-gate]'); g.hidden = true; g.nextElementSibling.hidden = false; }
      if (rate) {
        st.rate[e.id] = +rate.dataset.rate; keep();
        el.querySelectorAll('[data-rate]').forEach(b => b.setAttribute('aria-pressed', b === rate));
        el.querySelector('.why .fb').textContent = ['Lovely. Explaining it yourself is what makes it stick.', 'Good. Read the model answer once more, then move on.', 'No problem. Go back a slide and try the picture again before moving on.'][st.rate[e.id]];
      }
    };
    el.querySelector('[data-again]').onclick = () => { RUN[e.type](el, e); tell(el, ''); };
  };
  const finish = (el, e, msg) => {
    st.mini[e.id] = 1; keep();
    celebrate(el, 'small');
    summary(el, e, msg); sync();
    el.querySelector('[data-next]').focus({ preventScroll: true });
  };

  const RUN = {
    // One card at a time. A missed card goes to the back of the pile and returns reworded.
    sort(el, e) {
      const pile = e.cards.map((_, i) => i), turn = e.cards.map(() => 0);
      const draw = () => {
        const i = pile[0], words = e.cards[i][0];
        el.innerHTML = frame(e, `<p>Cards left: ${pile.length}</p><p class="card">${words[turn[i] % words.length]}</p><div class="row">${e.bins.map((b, j) => `<button data-j="${j}">${b}</button>`).join('')}</div>`);
      };
      el.onclick = ev => {
        const b = ev.target.closest('[data-j]');
        if (!b) return;
        const i = pile[0];
        if (+b.dataset.j === e.cards[i][1]) {
          pile.shift();
          const msg = right(el);
          if (!pile.length) return finish(el, e, msg);
          draw(); tell(el, msg, true);
        } else {
          wrong(); turn[i]++; pile.push(pile.shift());
          draw();
          tell(el, `Not quite. ${e.hint} ${pile.length > 1 ? 'That card went to the back of the pile and will return in different words.' : 'Here it is again in different words.'}`);
        }
      };
      draw();
    },
    // Tap the step that comes next. After a miss the choices are reworded and reshuffled.
    order(el, e) {
      let n = 0, alt = 0, turn = 0;
      const draw = () => {
        const left = e.shuf.filter(k => k >= n), shown = left.map((_, i) => left[(i + turn) % left.length]);
        el.innerHTML = frame(e, `<ol>${e.steps.slice(0, n).map(t => `<li>${t[0]}</li>`).join('')}</ol><p>${n ? 'What happens next?' : 'What happens first?'}</p><div class="stack">${shown.map(k => `<button data-s="${k}">${e.steps[k][alt]}</button>`).join('')}</div>`);
      };
      el.onclick = ev => {
        const b = ev.target.closest('[data-s]');
        if (!b) return;
        if (+b.dataset.s === n) {
          n++;
          const msg = right(el);
          if (n === e.steps.length) return finish(el, e, msg);
          draw(); tell(el, msg, true);
        } else {
          wrong(); alt = 1 - alt; turn++;
          draw(); tell(el, `Not yet. ${e.hint} I reworded the choices.`);
        }
      };
      draw();
    },
    // Tap a word to drop it into the highlighted blank. After a miss the notes come back reworded.
    fill(el, e) {
      let turn = 0, parts, ans, got;
      const setup = keepWords => {
        parts = e.texts[turn % e.texts.length].split(/\[([^\]]+)\]/);
        ans = parts.filter((_, i) => i % 2);
        got = ans.map(w => keepWords.has(w) ? w : null);
      };
      setup(new Set());
      const bank = [...ans, ...e.extra].sort((a, b) => a.localeCompare(b));
      const draw = () => {
        const cur = got.indexOf(null);
        el.innerHTML = frame(e, `<p class="notes">${parts.map((p, i) => {
          const b = i >> 1;
          return i % 2 ? `<button class="blank${b === cur ? ' cur' : ''}" data-b="${b}" aria-label="Blank ${b + 1}, ${got[b] ? got[b] + ', tap to empty' : 'empty'}">${got[b] || '&nbsp;'}</button>` : p;
        }).join('')}</p><div class="row">${bank.map(w => `<button data-w="${w}" ${got.includes(w) ? 'disabled' : ''}>${w}</button>`).join('')}${cur < 0 ? '<button class="go" data-check>Check my notes</button>' : ''}</div>`);
      };
      el.onclick = ev => {
        const w = ev.target.closest('[data-w]'), b = ev.target.closest('[data-b]');
        if (w) { got[got.indexOf(null)] = w.dataset.w; draw(); tell(el, ''); }
        else if (b) { got[+b.dataset.b] = null; draw(); tell(el, ''); }
        else if (ev.target.closest('[data-check]')) {
          const ok = new Set(got.filter((g, i) => g === ans[i]));
          if (ok.size === ans.length) return finish(el, e, right(el));
          wrong(); turn++; setup(ok);
          draw(); tell(el, `${ok.size} of ${ans.length} right. Here are the notes again in different words, with your right answers kept. ${e.hint}`);
        }
      };
      draw();
    },
    // Type a number. After a miss the question returns with different numbers.
    num(el, e) {
      let turn = 0;
      const now = () => e.v[turn % e.v.length];
      const draw = () => {
        el.innerHTML = frame(e, `<p>${now().q}</p><div class="row"><input id="${e.id}-in" inputmode="decimal" autocomplete="off" aria-label="Your answer in ${now().unit}"><span>${now().unit}</span><button class="go" data-check>Check</button></div>`);
      };
      const check = () => {
        const x = parseFloat(el.querySelector('input').value.replace(',', '.'));
        if (isNaN(x)) return tell(el, 'Type a number first.');
        if (Math.abs(x - now().a) <= e.tol) return finish(el, e, right(el));
        wrong(); turn++;
        draw(); tell(el, `Not quite. ${e.hint} Here it is again with different numbers.`);
      };
      el.onclick = ev => { if (ev.target.closest('[data-check]')) check(); };
      el.onkeydown = ev => { if (ev.key === 'Enter' && ev.target.tagName === 'INPUT') { ev.preventDefault(); check(); } };
      draw();
    },
    // One question. After a miss it returns in different words.
    mcq(el, e) {
      let turn = 0;
      const now = () => e.v[turn % e.v.length];
      const draw = () => {
        el.innerHTML = frame(e, `<p>${now().q}</p><div class="stack">${shuffle(now().opts.map((o, j) => [o, j])).map(([o, j]) => `<button data-j="${j}">${o}</button>`).join('')}</div>`);
      };
      el.onclick = ev => {
        const b = ev.target.closest('[data-j]');
        if (!b) return;
        if (+b.dataset.j === now().a) return finish(el, e, right(el));
        wrong(); turn++;
        draw(); tell(el, `Not quite. ${e.hint} Here is the question again in different words.`);
      };
      draw();
    },
  };
  cfg.mini.forEach((e, i) => {
    e.n = i + 1;
    const el = $(e.id);
    if (st.mini[e.id]) summary(el, e, 'Done.'); else RUN[e.type](el, e);
  });

  /* ---------- final questions ---------- */
  const quizEl = $('quiz');
  const endButtons = '<div class="row"><a class="btn go" href="./">Back to all quests</a><button id="again">Retake the final questions</button></div>';
  const saveBox = () => `<p>Your save line, in case you want to carry progress to another device or chat:</p><output id="save">${saveLine(state)}</output><div class="row"><button id="copy">Copy save line</button></div>`;
  const wireEnd = () => {
    $('again').onclick = () => { startQuiz(); quizEl.querySelector('h2').focus({ preventScroll: true }); };
    $('copy').onclick = async () => {
      try { await navigator.clipboard.writeText(saveLine(state)); $('copy').textContent = 'Copied'; }
      catch { getSelection().selectAllChildren($('save')); $('copy').textContent = 'Selected, now copy it'; }
    };
  };
  const doneView = () => {
    quizEl.innerHTML = `<p class="kick">Quest ${cfg.id} complete ✓</p><h2 tabindex="-1">You’ve finished this quest</h2><p><span class="big">${st.xp} XP</span><br>That is your best score here.${st.missed?.length ? ` Last time you missed: ${st.missed.join(', ')}.` : ''}</p>${saveBox()}${endButtons}`;
    wireEnd();
  };
  function startQuiz() {
    const queue = cfg.quiz.map((_, i) => i), first = {};
    let locked = false;
    const results = () => {
      const hits = cfg.quiz.filter((_, i) => first[i]).length, xp = 25 * hits;
      const before = totals(state).level;
      st.done = true; st.doneAt = st.doneAt || Date.now(); st.xp = Math.max(st.xp || 0, xp);
      st.missed = cfg.quiz.filter((_, i) => !first[i]).map(q => q.k);
      keep(); chip();
      const t = totals(state);
      quizEl.innerHTML = `<p class="kick">Quest ${cfg.id} complete ✓</p><h2 tabindex="-1" class="pop">${hits === cfg.quiz.length ? 'A clean sweep!' : 'Quest complete!'}</h2>
<p><span class="big">${xp} XP</span><br>${hits} of ${cfg.quiz.length} right on the first try.${st.xp > xp ? ` Your best here is still ${st.xp} XP.` : ''}</p>
<p>${t.level > before ? `<b>Level up!</b> You are now level ${t.level}.` : `You are level ${t.level}, ${t.toNext} XP from level ${t.level + 1}.`}</p>
<p>${st.missed.length ? `Worth another look: ${st.missed.join(', ')}. These come back first in your review.` : 'Nothing missed. Your legs would be proud.'}</p><p><b>Come back tomorrow.</b> A three-question review opens on the home page a day from now. Recalling after a gap is what makes this stick.</p>${saveBox()}${endButtons}`;
      wireEnd();
      celebrate(null, 'big');
    };
    const draw = () => {
      if (!queue.length) return results();
      const k = queue[0], q = cfg.quiz[k], v = q.v[(st.vars[k] || 0) % q.v.length], retry = first[k] === false;
      const asked = Object.keys(first).length;
      quizEl.innerHTML = `<div class="pips" aria-hidden="true">${cfg.quiz.map((_, i) => `<i class="${first[i] ? 'y' : first[i] === false ? 'n' : ''}${i === k ? ' c' : ''}"></i>`).join('')}</div>
<p class="kick">${retry ? 'Second chance · same idea, new words' : `Final question ${asked + 1} of ${cfg.quiz.length} · 25 XP`}</p><h2 tabindex="-1">${v.q}</h2>
<div class="recall"><p class="small">Recall first: say your answer in your head before you look at the choices.</p><button class="go" data-reveal>I have an answer · show the choices</button></div>
<div class="stack" hidden>${shuffle(v.opts.map((o, j) => [o, j])).map(([o, j]) => `<button class="opt" data-j="${j}">${o}</button>`).join('')}</div><div id="qfb"></div>`;
      locked = false;
    };
    quizEl.onclick = ev => {
      const rv = ev.target.closest('[data-reveal]');
      if (rv) { rv.parentElement.hidden = true; const stack = quizEl.querySelector('.stack'); stack.hidden = false; stack.querySelector('.opt').focus({ preventScroll: true }); return; }
      const b = ev.target.closest('.opt');
      if (!b || locked) return;
      locked = true;
      const k = queue[0], q = cfg.quiz[k], v = q.v[(st.vars[k] || 0) % q.v.length], ok = +b.dataset.j === v.a;
      quizEl.querySelectorAll('.opt').forEach(o => {
        o.disabled = true;
        if (+o.dataset.j === v.a) { o.classList.add('right'); o.append(' ✓'); }
        else if (o === b) { o.classList.add('wrong'); o.append(' ✗'); }
      });
      let msg;
      if (ok) {
        const firstTry = first[k] === undefined;
        if (firstTry) first[k] = true;
        queue.shift(); streak++; count('quiz', true);
        msg = firstTry ? `${pick(YES)} +25 XP${streak > 2 ? ` · ${streak} in a row!` : ''}` : 'Got it this time! No XP for a second chance, but the idea is yours now.';
        celebrate(b, 'small');
      } else {
        wrong('quiz');
        if (first[k] === undefined) first[k] = false;
        st.vars[k] = (st.vars[k] || 0) + 1; keep();
        queue.push(queue.shift());
        msg = 'Not quite, and that’s part of the game. This one will come back in different words.';
      }
      $('qfb').innerHTML = `<div class="panel pop" style="min-height:0;margin:14px 0" role="status"><h3>${msg}</h3><p>${q.why}</p></div><button class="go" id="qn">${queue.length ? 'Next question' : 'See my results'}</button>`;
      $('qn').focus({ preventScroll: true });
      $('qn').onclick = () => { draw(); quizEl.querySelector('h2').focus({ preventScroll: false }); };
    };
    draw();
  }
  if (st.done) doneView(); else startQuiz();

  chip();
  // Reopen where you left off, but never past an unfinished mini test.
  const firstLocked = slides.findIndex(s => !miniDone(s));
  go(Math.min(st.slide || 0, firstLocked < 0 ? slides.length - 1 : firstLocked), false);
}
