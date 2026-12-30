// Builds a whole quest page from one data object, so every quest follows the same lesson pattern:
// goals, then for each topic: predict, explore a visual with "Try this" steps, mini test, explain.
// Flashbacks, a systems map, a recap and the final questions follow. The engine runs it all.
import { quest } from './engine.js';
import { figureSvg, setPose, STAND } from './avatar.js';

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const wait = ms => new Promise(r => setTimeout(r, still ? 0 : ms));

/* ---------- visuals ---------- */
// Each returns { html, tasks, wire(el) }. Every tappable part is a real button with a name.
const W = {
  // A real textbook illustration with numbered stops to visit.
  tour(w, id) {
    return {
      html: `<div class="pic2" style="--ar:${(w.w / w.h).toFixed(3)}"><img src="${w.img}" alt="${esc(w.alt)}" width="${w.w}" height="${w.h}" loading="lazy">${w.stops.map((s, i) => `<button class="pin" data-k="${i}" style="left:${s.x}%;top:${s.y}%" aria-label="${esc(s.name)}" aria-pressed="false">${i + 1}</button>`).join('')}</div>
<div class="row chips">${w.stops.map((s, i) => `<button data-k="${i}" aria-pressed="false">${i + 1} ${s.name}</button>`).join('')}</div><div class="panel" aria-live="polite"><p>Tap a number on the picture, or a name below it.</p></div>`,
      tasks: [{ t: `Visit all ${w.stops.length} numbered stops on the picture.`, sel: `#${id} [data-k]`, ev: 'click', all: w.stops.length }],
      wire(el) {
        el.addEventListener('click', ev => {
          const b = ev.target.closest('[data-k]');
          if (!b) return;
          const s = w.stops[b.dataset.k];
          el.querySelectorAll('[data-k]').forEach(x => x.setAttribute('aria-pressed', x.dataset.k === b.dataset.k));
          el.querySelector('.panel').innerHTML = `<h3>${s.name}</h3><p>${s.text}</p>`;
        });
      },
    };
  },
  // A process in motion: a dot travels down a chain of steps.
  flow(w, id) {
    return {
      html: `<div class="row"><button class="go" data-play>${w.play || 'Play it'}</button><span class="small" data-at role="status"></span></div>
<ol class="flow">${w.steps.map((s, i) => `<li><button data-k="${i}" aria-pressed="false"><b>${s.name}</b></button></li>`).join('')}<i class="dot" aria-hidden="true"></i></ol>
<div class="panel" aria-live="polite"><p>Press the button to watch it happen, or tap any step.</p></div>`,
      tasks: [{ t: `Press “${w.play || 'Play it'}” and follow the dot to the last step.`, sel: `#${id} [data-play]`, ev: 'click' }, { t: `Tap “${w.steps[w.ask ?? w.steps.length - 1].name}” and read what happens there.`, sel: `#${id} [data-k="${w.ask ?? w.steps.length - 1}"]`, ev: 'click' }],
      wire(el) {
        const dot = el.querySelector('.dot'), items = [...el.querySelectorAll('li')];
        let run = 0;
        const show = i => {
          el.querySelectorAll('[data-k]').forEach(x => x.setAttribute('aria-pressed', +x.dataset.k === i));
          el.querySelector('.panel').innerHTML = `<h3>${i + 1}. ${w.steps[i].name}</h3><p>${w.steps[i].text}</p>`;
          dot.style.opacity = 1;
          dot.style.transform = `translateY(${items[i].offsetTop + items[i].offsetHeight / 2 - 9}px)`;
        };
        el.addEventListener('click', async ev => {
          const b = ev.target.closest('[data-k]');
          if (b) { run++; return show(+b.dataset.k); }
          if (!ev.target.closest('[data-play]')) return;
          const mine = ++run;
          for (let i = 0; i < w.steps.length && mine === run; i++) {
            show(i);
            el.querySelector('[data-at]').textContent = `Step ${i + 1} of ${w.steps.length}`;
            await wait(w.ms || 1700);
          }
        });
      },
    };
  },
  // A slider that drives a set of bars, with a note that changes along the way.
  dial(w, id) {
    const at = (pts, x) => {
      let i = 1;
      while (i < pts.length - 1 && pts[i][0] < x) i++;
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
      return y0 + (y1 - y0) * Math.max(0, Math.min(1, (x - x0) / (x1 - x0)));
    };
    return {
      html: `<label for="${id}-r"><b data-lab></b></label><input type="range" id="${id}-r" min="${w.min}" max="${w.max}" step="${w.step || 1}" value="${w.min}">
<div class="bars">${w.bars.map((b, i) => `<div class="bar2"><div class="plab"><b>${b.name}</b><span data-v="${i}"></span></div><div class="track"><i data-b="${i}" style="background:${b.color || 'var(--acc)'}"></i></div></div>`).join('')}</div>
<div class="panel" aria-live="polite" data-note></div>`,
      tasks: [{ t: w.task || 'Drag the slider slowly from one end to the other and watch the bars.', sel: `#${id}-r`, ev: 'input', min: w.min + (w.max - w.min) * 0.95 }],
      wire(el) {
        const r = el.querySelector('input');
        const draw = () => {
          const x = +r.value;
          el.querySelector('[data-lab]').textContent = w.label(x);
          w.bars.forEach((b, i) => {
            const y = at(b.pts, x);
            el.querySelector(`[data-b="${i}"]`).style.width = `${Math.max(0, Math.min(100, 100 * y / b.max))}%`;
            el.querySelector(`[data-v="${i}"]`).textContent = b.fmt(y);
          });
          const n = w.notes.find(n => x <= n.to) || w.notes.at(-1);
          el.querySelector('[data-note]').innerHTML = `<h3>${n.h}</h3><p>${n.p}</p>`;
        };
        r.addEventListener('input', draw);
        draw();
      },
    };
  },
  // A feedback loop: knock a value off its set point and watch the body pull it back.
  loop(w, id) {
    const parts = ['Sensor', 'Control center', 'Effector', 'Result'];
    return {
      html: `<div class="row">${w.pushes.map((p, i) => `<button class="go" data-push="${i}" data-k="${i}">${p.btn}</button>`).join('')}</div>
<svg viewBox="0 0 320 150" role="img" aria-label="${esc(w.name)} over time" class="trace"><rect x="0" y="0" width="320" height="150" rx="12" fill="var(--card)"/><line x1="12" x2="308" y1="75" y2="75" stroke="var(--acc)" stroke-width="2" stroke-dasharray="5 5"/><text x="14" y="140" style="font-size:11.5px" fill="var(--ink)">Dashed line: ${w.set}</text><path data-line fill="none" stroke="var(--mus)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d=""/><text data-now x="306" y="22" text-anchor="end" style="font-size:13px" font-weight="700" fill="var(--ink)">${w.name}</text></svg>
<ol class="loopbox">${parts.map((p, i) => `<li data-part="${i}"><b>${p}</b><span></span></li>`).join('')}</ol>`,
      tasks: [{ t: w.pushes.length > 1 ? `Press both buttons, one after the other, and watch the line come back.` : `Press “${w.pushes[0].btn}” and watch the line come back.`, sel: `#${id} [data-push]`, ev: 'click', all: w.pushes.length }],
      wire(el) {
        const line = el.querySelector('[data-line]'), boxes = [...el.querySelectorAll('[data-part]')];
        let run = 0;
        const fill = p => boxes.forEach((b, i) => { b.querySelector('span').textContent = p.parts[i]; });
        fill(w.pushes[0]);
        el.addEventListener('click', async ev => {
          const b = ev.target.closest('[data-push]');
          if (!b) return;
          const p = w.pushes[b.dataset.push], mine = ++run, N = 60;
          fill(p);
          const y = t => 75 - p.dir * 52 * (t < 0.25 ? t / 0.25 : Math.exp(-(t - 0.25) * 5.5));
          for (let k = 0; k <= N && mine === run; k++) {
            const t = k / N;
            line.setAttribute('d', Array.from({ length: k + 1 }, (_, j) => `${j ? 'L' : 'M'}${12 + 296 * j / N} ${y(j / N).toFixed(1)}`).join(''));
            const stage = t < 0.2 ? -1 : t < 0.35 ? 0 : t < 0.5 ? 1 : t < 0.8 ? 2 : 3;
            boxes.forEach((x, i) => x.classList.toggle('on', i === stage));
            if (!still) await wait(70);
          }
        });
      },
    };
  },
  // The learner herself: the figure from Quest 1, in this quest's scenario, with numbered spots on her body.
  me(w, id) {
    const rest = { ...STAND, ...(w.pose || {}) }, act = w.act ? { ...rest, ...w.act } : null, lie = !!w.lie;
    const T = ([x, y]) => (lie ? [214 - (398 - y), 398 - (x - 214)] : [x, y]);
    return {
      html: `${act ? `<div class="row"><button class="go" data-play>${w.btn}</button></div>` : ''}
<svg viewBox="${lie ? '-440 250 700 214' : '70 -250 320 672'}" class="me${lie ? ' lie' : ''}" role="group" aria-label="${esc(w.alt || 'A drawing of you, side view, with numbered spots to tap')}">
<g ${lie ? 'transform="rotate(-90 214 398)"' : ''}>${figureSvg(id)}</g>
${lie ? '<path d="M-430 432H240" stroke="var(--line)" stroke-width="10" stroke-linecap="round"/>' : '<path d="M262 -186H372" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="5 5"/><text x="372" y="-196" text-anchor="end" style="font-size:19px" fill="var(--ink)">6′2″ tall</text>'}
${w.stops.map((s, i) => `<g data-k="${i}" data-pin tabindex="0" role="button" aria-label="${esc(s.name)}" style="cursor:pointer"><circle r="${lie ? 17 : 16}" fill="#fff" stroke="#17312a" stroke-width="2.5"/><text text-anchor="middle" y="6.5" style="font-size:18px;font-weight:700" fill="#17312a">${i + 1}</text></g>`).join('')}</svg>
<div class="row chips">${w.stops.map((s, i) => `<button data-k="${i}" aria-pressed="false">${i + 1} ${s.name}</button>`).join('')}</div><div class="panel" aria-live="polite"><p>${w.hint || 'This is you. Tap a number on the figure, or a name below it.'}</p></div>`,
      tasks: [...(act ? [{ t: `Press “${w.btn}” and watch.`, sel: `#${id} [data-play]`, ev: 'click' }] : []), { t: `Visit all ${w.stops.length} numbered spots on your figure.`, sel: `#${id} [data-k]`, ev: 'click', all: w.stops.length }],
      wire(el) {
        const svg = el.querySelector('svg'), pins = [...el.querySelectorAll('[data-pin]')];
        const draw = P => { const at = setPose(svg, id, P); pins.forEach((g, i) => { const s = w.stops[i], [x, y] = T(at[s.at]); g.setAttribute('transform', `translate(${x + (s.dx || 0)} ${y + (s.dy || 0)})`); }); };
        draw(rest);
        const pick = k => {
          el.querySelectorAll('button[data-k]').forEach(x => x.setAttribute('aria-pressed', x.dataset.k === k));
          pins.forEach(g => g.querySelector('circle').setAttribute('fill', g.dataset.k === k ? 'var(--gold)' : '#fff'));
          const s = w.stops[k]; el.querySelector('.panel').innerHTML = `<h3>${s.name}</h3><p>${s.text}</p>`;
        };
        let run = 0;
        el.addEventListener('click', ev => {
          const b = ev.target.closest('[data-k]'); if (b) return pick(b.dataset.k);
          if (!ev.target.closest('[data-play]') || !act) return;
          const mine = ++run, n = w.cycles || 1, ms = (w.ms || 2600) * n, t0 = performance.now();
          if (still) { draw(act); setTimeout(() => mine === run && draw(rest), 1200); return; }
          const f = now => { if (mine !== run) return; const q = Math.min(1, (now - t0) / ms), v = (1 - Math.cos(q * n * 2 * Math.PI)) / 2, P = {}; for (const k in rest) P[k] = rest[k] + (act[k] - rest[k]) * v; draw(P); if (q < 1) requestAnimationFrame(f); };
          requestAnimationFrame(f);
        });
        el.addEventListener('keydown', ev => { const b = ev.target.closest('[data-pin]'); if (b && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); pick(b.dataset.k); } });
      },
    };
  },
  // The labeled map of how body systems connect in this scenario.
  systems(w, id) {
    // The best-connected system sits in the middle; the rest go around it.
    const n = w.nodes.length, deg = w.nodes.map((_, i) => w.links.filter(l => l[0] === i || l[1] === i).length);
    const hub = w.hub ?? deg.indexOf(Math.max(...deg)), ring = w.nodes.map((_, i) => i).filter(i => i !== hub);
    const pos = []; pos[hub] = [200, 165];
    ring.forEach((i, j) => { const a = -Math.PI / 2 + 2 * Math.PI * j / ring.length; pos[i] = [200 + 152 * Math.cos(a), 165 + 132 * Math.sin(a)]; });
    const short = ([x1, y1], [x2, y2], off = 7) => { const d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d, pad = 1 / Math.hypot(ux / 44, uy / 22) + 4, ox = -uy * off, oy = ux * off; return [x1 + ux * pad + ox, y1 + uy * pad + oy, x2 - ux * pad + ox, y2 - uy * pad + oy, -uy, ux]; };
    return {
      html: `<svg viewBox="0 0 400 330" class="sysmap" role="group" aria-label="Map of the body systems in this quest and what passes between them"><defs><marker id="${id}-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>
${w.links.map(([a, b, label], i) => { const [x1, y1, x2, y2, nx, ny] = short(pos[a], pos[b]); return `<g data-link="${a} ${b}"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--ink)" stroke-width="2.5" marker-end="url(#${id}-a)"/></g>`; }).join('')}
${w.nodes.map((s, i) => `<g data-k="${i}" data-node tabindex="0" role="button" aria-label="${esc(s.name)}" style="cursor:pointer"><ellipse cx="${pos[i][0]}" cy="${pos[i][1]}" rx="44" ry="22" fill="var(--card)" stroke="var(--ink)" stroke-width="2.5"/>${(() => { const ws = s.name.split(' '); let ls = [s.name]; if (s.name.length > 10 && ws.length > 1) { let k = 1, best = 99; for (let c = 1; c < ws.length; c++) { const d = Math.abs(ws.slice(0, c).join(' ').length - ws.slice(c).join(' ').length); if (d < best) { best = d; k = c; } } ls = [ws.slice(0, k).join(' '), ws.slice(k).join(' ')]; } return ls.map((t, j) => `<text x="${pos[i][0]}" y="${pos[i][1] + (ls.length > 1 ? (j ? 13 : -3) : 5)}" text-anchor="middle" style="font-size:13px" font-weight="700" fill="var(--ink)">${t}</text>`).join(''); })()}</g>`).join('')}</svg>
<div class="row chips">${w.nodes.map((s, i) => `<button data-k="${i}" aria-pressed="false">${s.name}</button>`).join('')}</div><div class="panel" aria-live="polite"><p>Tap a system to see what it does here, and which arrows are its own.</p></div>`,
      tasks: [{ t: `Tap all ${n} systems and follow each one’s arrows.`, sel: `#${id} [data-k]`, ev: 'click', all: n }],
      wire(el) {
        const pick = k => {
          el.querySelectorAll('button[data-k]').forEach(x => x.setAttribute('aria-pressed', x.dataset.k === k));
          el.querySelectorAll('[data-node] ellipse').forEach((e, i) => e.setAttribute('fill', String(i) === k ? 'var(--gold)' : 'var(--card)'));
          el.querySelectorAll('[data-node] text').forEach(t => t.setAttribute('fill', t.parentNode.dataset.k === k ? '#17312a' : 'var(--ink)'));
          el.querySelectorAll('[data-link]').forEach(g => { const on = g.dataset.link.split(' ').includes(k); g.style.opacity = on ? 1 : 0.18; });
          const s = w.nodes[k];
          const ls = w.links.filter(l => String(l[0]) === k || String(l[1]) === k);
          el.querySelector('.panel').innerHTML = `<h3>${s.name}</h3><p>${s.text}</p><ul class="arrows">${ls.map(l => `<li>${w.nodes[l[0]].name} → ${w.nodes[l[1]].name}: <b>${l[2]}</b></li>`).join('')}</ul>`;
        };
        el.addEventListener('click', ev => { const b = ev.target.closest('[data-k]'); if (b) pick(b.dataset.k); });
        el.addEventListener('keydown', ev => { const b = ev.target.closest('[data-node]'); if (b && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); b.dispatchEvent(new MouseEvent('click', { bubbles: true })); } });
      },
    };
  },
};

/* ---------- page ---------- */
export function lesson(L) {
  const tasks = {}, predict = {}, mini = [], wires = [], out = [];
  let tone = 0;
  const cls = () => (tone++ % 2 ? 'white' : 'tint');
  const test = (m, c) => { mini.push(m); return `<section id="s-${m.id}" class="slide ${c}" data-test="${m.id}"><div class="in narrow"><div class="ex" id="${m.id}"></div>${m.after || ''}</div></section>`; };
  const visual = (w, id) => {
    const v = W[w.type](w, id);
    wires.push([id, v.wire]);
    return [`<figure class="wg" id="${id}">${v.html}<figcaption>${w.caption}${w.credit ? ` <span class="small">${w.credit}</span>` : ''}</figcaption></figure>`, v.tasks];
  };

  out.push(`<section id="s-title" class="slide tint"><div class="in narrow">
<p class="kick">${L.unit} · Quest ${L.id}</p><h1>${L.title}</h1>${L.intro.map(p => `<p>${p}</p>`).join('')}
<h3>By the end you can explain</h3><ul class="goals">${L.topics.map(t => `<li>${t.goal}</li>`).join('')}</ul>
<h3>How each topic works</h3>
<ol class="steps"><li><b>Predict.</b> Guess first. A wrong guess still helps you remember</li><li><b>Explore.</b> Follow the “Try this” steps on the picture</li><li><b>Check.</b> A mini test, then explain it in your own words</li></ol>
<p>Earlier topics and earlier quests come back as short flashbacks, because recalling something after a gap is what makes it stick. Anything you miss returns in different words. Five final questions are worth 25 XP each.</p>
<div class="row"><button class="go" data-next>Start the quest</button></div></div></section>`);

  if (L.you) {
    const [fig, ts] = visual({ type: 'me', ...L.you }, 'wyou');
    tasks.you = ts;
    out.push(`<section id="s-you" class="slide white"><div class="in lw"><div><p class="kick">The example in this quest</p><h2>${L.you.title}</h2>${L.you.body.map(p => `<p>${p}</p>`).join('')}<div class="try" data-try="you"></div><div class="row"><button class="go" data-next>On to topic 1</button></div></div>
<div class="figs">${fig}</div></div></section>`);
  }

  L.topics.forEach((t, i) => {
    const c = cls(), key = `t${i + 1}`, list = [];
    predict[key] = { mini: t.mini.id, ...t.predict };
    const figs = t.visuals.map((w, j) => { const [html, ts] = visual(w, `w${i + 1}${'abc'[j]}`); list.push(...ts); return html; });
    tasks[key] = list;
    out.push(`<section id="s-${key}" class="slide ${c}"><div class="in lw"><div>
<p class="kick">Topic ${i + 1} of ${L.topics.length}</p><h2>${t.title}</h2><div class="predict" data-predict="${key}"></div>
${t.body.map(p => `<p>${p}</p>`).join('')}<div class="try" data-try="${key}"></div>${(t.more || []).map(p => `<p>${p}</p>`).join('')}</div>
<div class="figs">${figs.join('')}</div></div></section>`);
    out.push(test(t.mini, c));
    (L.flashbacks || []).filter(f => f.after === i + 1).forEach(f => out.push(test(f.mini, c)));
  });

  // Systems map, its mini test, then the recap.
  const c = cls(), [sys, sysTasks] = visual({ type: 'systems', ...L.systems }, 'wsys');
  tasks.sys = sysTasks;
  predict.sys = { mini: L.systems.mini.id, ...L.systems.predict };
  out.push(`<section id="s-sys" class="slide ${c}"><div class="in lw"><div><p class="kick">Putting it together</p><h2>${L.systems.title}</h2><div class="predict" data-predict="sys"></div>${L.systems.body.map(p => `<p>${p}</p>`).join('')}<div class="try" data-try="sys"></div></div><div class="figs">${sys}</div></div></section>`);
  out.push(test(L.systems.mini, c));
  out.push(test({ ...L.recap, after: `<h3 style="margin-top:28px">Before the final questions</h3><p>Which of these could you explain to a friend right now? If one feels shaky, tap it to go back. Looking again now is worth more than finding out in the quiz.</p><div class="stack">${L.topics.map((t, i) => `<button data-goto="s-t${i + 1}">${t.goal[0].toUpperCase() + t.goal.slice(1)}</button>`).join('')}</div>` }, cls()));
  out.push(`<section id="s-final" class="slide white"><div class="in narrow"><div id="quiz"></div><p class="small" style="margin-top:36px">The diagrams of steps, loops and systems in this quest are simplified and not to scale. Every fact is listed with its source on the <a href="sources.html">sources page</a>. ${L.credits || ''}</p></div></section>`);

  document.getElementById('main').innerHTML = out.join('\n');
  wires.forEach(([id, wire]) => wire(document.getElementById(id)));
  quest({ id: L.id, mini, quiz: L.quiz, predict, tasks });
}
