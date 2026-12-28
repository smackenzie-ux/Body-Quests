// Quest 1: The squat. Drawings and animations first, then the mini tests and final questions.
import { quest } from './engine.js';

/* ---------- optional: your weight, kept only in this browser ---------- */
const ME = 'body-quests-me';
let lb = 0, reps = 0;
try { lb = +JSON.parse(localStorage.getItem(ME)).lb || 0; } catch {}
// Your legs lift everything except your shins and feet, about 88% of body weight.
const tally = () => {
  const each = Math.round(lb * 0.876 / 5) * 5;
  document.getElementById('tally').textContent = reps
    ? `${reps} rep${reps > 1 ? 's' : ''} done${lb ? `, about ${(reps * each).toLocaleString('en-US')} lb lifted in total.` : '.'}`
    : lb ? `Each rep, your legs lift about ${each} lb.` : 'Each rep, your legs lift about 88% of your body weight.';
};
{
  const box = document.getElementById('lb');
  if (lb) box.value = lb;
  box.addEventListener('input', () => {
    const v = parseFloat(box.value);
    lb = v >= 50 && v <= 700 ? v : 0;
    try { lb ? localStorage.setItem(ME, JSON.stringify({ lb })) : localStorage.removeItem(ME); } catch {}
    tally();
  });
}

/* ---------- drawings ---------- */
const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),R=Math.PI/180;
const show=(p,t,...ps)=>{$(p).innerHTML=`<h3>${t}</h3>`+ps.map(x=>`<p>${x}</p>`).join('')};
// Makes SVG groups with data-k behave as buttons
const taps=(svg,fn)=>{const go=e=>{const g=e.target.closest('[data-k]');if(!g)return;if(e.type==='keydown'){if(e.key!=='Enter'&&e.key!==' ')return;e.preventDefault()}fn(g.dataset.k)};svg.addEventListener('click',go);svg.addEventListener('keydown',go)};
const mark=(root,k)=>root.querySelectorAll('[data-k]').forEach(g=>{const on=g.dataset.k===k;g.classList.toggle('on',on);g.setAttribute('aria-pressed',on)});
const B=(k,label)=>`data-k="${k}" role="button" tabindex="0" aria-label="${label}"`;
const chips=(el,items,fn)=>{el.innerHTML=Object.entries(items).map(([k,v])=>`<button data-k="${k}">${v.t}</button>`).join('');el.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b)fn(b.dataset.k)})};
const seen=new Map();
const io=new IntersectionObserver(es=>es.forEach(e=>seen.set(e.target.id,e.isIntersecting)));
['sar','flo'].forEach(i=>io.observe($(i)));

/* ---------- squat ---------- */
const M={
 quads:{t:'Quads',side:1,p:'your shin toward the front of your hip, by way of your kneecap. That straightens the knee.',d:'They work as brakes. They pull while getting longer, so you sink instead of drop. This is an <b>eccentric</b> contraction.',u:'They shorten and straighten your knees. This is a <b>concentric</b> contraction.'},
 glutes:{t:'Glutes',side:0,p:'the back of your thigh bone toward the back of your pelvis. That opens the hip.',d:'They stretch under load and control how fast your hips fold.',u:'They shorten and drive your hips forward until you stand tall.'},
 hams:{t:'Hamstrings',side:0,p:'the back of your shin toward the bottom of your pelvis. That helps open the hip.',d:'They cross both the hip and the knee, so their length barely changes. They help steady both joints.',u:'They help the glutes open your hips.'},
 calves:{t:'Calves',side:0,p:'your heel up toward the back of your knee. That steadies the ankle.',d:'They control your shins as they tip forward over your feet.',u:'They help bring your shins upright and keep you balanced.'},
 back:{t:'Back muscles',side:0,p:'your spine and ribs back toward your pelvis. That stops you folding forward.',d:'They hold your spine steady as you lean. Working without changing length much is called an <b>isometric</b> contraction.',u:'They keep holding, so the push from your legs lifts your whole body.'},
 core:{t:'Core',side:1,p:'your ribs and pelvis toward each other, while a deeper layer squeezes inward like a belt.',d:'It tightens around your middle like a belt and supports your spine.',u:'It stays tight so your trunk rises in one solid piece.'}};
// One arm: upper arm, forearm and a hand with four fingers and a thumb. n = near arm, f = far arm
// Blue sea dragon tattoo on the right shoulder: curled tail, S-shaped body, snout, and leafy fins
const INK=`<g transform="translate(0 22)" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17c-5 1-8-3-5-6 2-2 5 0 3 2M1 13C-6 8 7 1 0-6c-3-3-3-8 1-10" stroke="#2f5573" stroke-width="5.4"/><path d="M3 17c-5 1-8-3-5-6 2-2 5 0 3 2M1 13C-6 8 7 1 0-6c-3-3-3-8 1-10" stroke="#4f86a8" stroke-width="3.6"/><path d="M1-16c3-2 6-1 9 1l-7 2z" fill="#4f86a8" stroke="#2f5573" stroke-width=".9"/><path d="M-3-12q-6-3-8 1q5 0 7 3zM4 1q6-3 8 2q-5 0-7 3zM-3 7q-6 0-7 5q4-2 7-1zM-1-17q-2-5 2-7q0 4 2 6z" fill="#6fa8c8" stroke="#2f5573" stroke-width=".8"/><circle cx="3.2" cy="-14.6" r=".9" fill="#dbe9ef" stroke="none"/></g>`;
const armSvg=(n,extra='')=>{const k=n==='n'?'var(--skin)':'#e6b89f',e='stroke="#c98d78" stroke-width="1.2"';
 return `<g pointer-events="none"><g id="${n}fore"><g transform="translate(0 80)scale(1.36 1.16)translate(0 -80)">
 <path d="M4 86Q11 92 11.500 106" fill="none" stroke="#c98d78" stroke-width="7" stroke-linecap="round"/><path d="M4 86Q11 92 11.500 106" fill="none" stroke="${k}" stroke-width="5.400" stroke-linecap="round"/>
 ${[[-5.6,119],[-1.9,124],[1.900,122],[5.300,116]].map(([x,y])=>`<path d="M${x} 100L${x*.9} ${y}" stroke="#c98d78" stroke-width="5.200" stroke-linecap="round"/><path d="M${x} 100L${x*.9} ${y}" stroke="${k}" stroke-width="3.900" stroke-linecap="round"/>`).join('')}
 <path d="M-5 78C-8 88-9 96-8 104Q0 108 7.500 103C8 94 7 87 5 78z" fill="${k}"/></g>
 <path d="M-11 0C-15 18-14 34-10.500 52C-8.500 64-7.500 74-7.500 84H7.500C7.500 72 10 60 13 44C16 28 15 12 11 0z" fill="${k}"/><path d="M-11 0C-15 18-14 34-10.500 52C-8.500 64-7.500 74-7.500 84M7.500 84C7.500 72 10 60 13 44C16 28 15 12 11 0" fill="none" ${e}/></g>
 <g id="${n}up"><path d="M-17 4C-17-9-9-15 0-15C10-15 18-8 18 5C18 16 15 23 15.500 34C18 50 16 66 12 80C11 86 11 91 11 95A11 11 0 0 1-11 95C-11 88-12 80-14 68C-17 52-16 38-15.500 28C-16 20-17 12-17 4z" fill="${k}" ${e}/><path d="M14 27Q8 33 5 27M-9 98Q-3 102 3 99" fill="none" stroke="#c98d78" stroke-width="1.200" stroke-linecap="round" opacity=".7"/>${extra}</g></g>`};
$('sq').innerHTML=`<ellipse cx="212" cy="409" rx="130" ry="8" fill="var(--line)"/>
${armSvg('f')}
<path transform="translate(214 406)scale(1.2)translate(-200 -406)" d="M176 388q-6 18 4 18h72q6-12-14-15l-30-12z" fill="var(--ink)"/>
<g id="shank"><path d="M-9 0C-16-30-27-60-17-100H17C16-60 10-30 9 0z" fill="var(--skin)"/>
 <g ${B('calves','Calves')}><path class="ring" d="M-10-22C-28-50-26-80-14-92C-2-84-2-50-10-22z"/></g></g>
<g id="torso"><path d="M-26 6C-30-30-28-90-24-122Q0-138 24-122C29-90 24-30 26 6z" fill="var(--skin)"/><path d="M-26 6C-30-30-28-88-25-102Q-14-96-9-127H7Q11-98 25-98C28-70 26-30 26 6z" fill="var(--top)"/><path d="M-5-127Q-9-96-1-88Q8-92 3-127" fill="none" stroke="#b5e4e2" stroke-width="4"/>
 <g ${B('back','Back muscles')}><path class="ring" d="M-25-4C-29-40-27-90-23-116Q-12-116-13-90L-14-4z"/></g>
 <g ${B('core','Core')}><path class="ring" d="M6-4C3-30 5-55 8-74Q22-76 25-66C25-40 24-20 24-4Q14 2 6-4z"/></g></g>
<g id="arT" pointer-events="none"></g>
<g id="thigh"><path d="M-15 6C-20-30-29-70-27-105A27 27 0 0 1 27-105C30-70 21-30 17 6A17 17 0 0 1-15 6z" fill="var(--skin)"/><path d="M-24-46Q0-40 24-46C28-70 29-90 27-105A27 27 0 0 0-27-105C-28-84-27-64-24-46z" fill="var(--shorts)"/>
 <g ${B('hams','Hamstrings')}><path class="ring" d="M-13-6C-22-35-28-65-22-92Q-8-96-7-76C-6-50-8-20-13-6z"/></g>
 <g ${B('quads','Quads')}><path class="ring" d="M13-2C24-35 32-70 23-103Q4-108 2-84C0-50 4-18 13-2z"/></g></g>
<g id="hip"><g ${B('glutes','Glutes')}><path class="ring" d="M-4-24C-30-34-46-14-38 10C-32 28-14 30-6 20C4 6 6-14-4-24z"/></g></g>
<g id="arL" pointer-events="none"></g>${armSvg('n',INK)}
<g id="head"><path d="M-24 14C-15 9-13 0-14-10L-15-34H14L13-12C12 0 15 8 23 14Q0 24-24 14z" fill="var(--skin)"/><path d="M13-15Q11-4 15 5" fill="none" stroke="#c98d78" stroke-width="1.2" stroke-linecap="round" opacity=".6"/><g transform="translate(-1 -17)scale(1.28)">
<path d="M-6-51C16-54 26-44 25-33L31-22Q31-18 26-18L26-9Q25 2 13 3Q-3 3-13-8C-26-22-24-48-6-51z" fill="var(--skin)"/><circle cx="12" cy="-15" r="4.5" fill="#ec9c93" opacity=".45"/>
<path d="M11-46C6-38 7-31 2-30Q-1-18-7-11Q-14-6-19-14C-30-34-20-54 2-54z" fill="#d6c49a"/>
<ellipse cx="-3" cy="-21" rx="4.4" ry="6.4" fill="var(--skin)" stroke="#c98d78" stroke-width="1.4"/>
<path d="M-23-33C-31-44-25-58-14-59L-18-66L-6-63L-4-71L4-64L13-70L14-62C27-61 33-49 28-32L24-41L22-30L17-41L13-33L8-42C0-43-8-41-13-32L-16-37L-19-28z" fill="#f6edd2"/>
<g fill="none" stroke-width="3" stroke-linecap="round"><path d="M4-60Q21-57 25-42" stroke="#a98bd0"/><path d="M-3-58Q12-54 16-42" stroke="#c7aee3"/><path d="M-15-55Q-3-57 6-46" stroke="#e5b7d2"/><path d="M-20-47Q-15-50-10-44" stroke="#d9c89d" stroke-width="2"/></g>
<path d="M14-31q4-3 8-1" stroke="#a98a63" stroke-width="1.8" fill="none" stroke-linecap="round"/><ellipse cx="19" cy="-25.500" rx="3" ry="2.600" fill="#fff"/><circle cx="19.800" cy="-25.500" r="2" fill="#5f8296"/><circle cx="20" cy="-25.500" r=".9" fill="#1d1420"/>
<path d="M14-11Q20-9 26-12Q24-3 14-11z" fill="#fff" stroke="#b9505c" stroke-width="1.500" stroke-linejoin="round"/></g></g><g id="lab"></g>`;
let depth=0,dir=1,mus='quads';
const pt=(o,a,x,y)=>[o[0]+x*Math.cos(a*R)-y*Math.sin(a*R),o[1]+x*Math.sin(a*R)+y*Math.cos(a*R)];
// An arrow shape from p to q
const arrow=(p,q)=>{const L=Math.hypot(q[0]-p[0],q[1]-p[1]),g=Math.atan2(q[1]-p[1],q[0]-p[0])/R;return `<path transform="translate(${p})rotate(${g})" d="M0-2.6H${L-11}V-7L${L} 0L${L-11} 7V2.6H0z" fill="#fff" stroke="#17312a" stroke-width="1.6" stroke-linejoin="round"/>`};
const drawSquat=()=>{
 const s=lerp(2,35,depth),t=lerp(2,90,depth),l=2+56*Math.sin(depth*Math.PI/2),an=[214,384],kn=pt(an,s,0,-134),hi=pt(kn,-t,0,-166),sh=pt(hi,l,0,-174);
 const put=(id,o,a,k=1,w=1)=>$(id).setAttribute('transform',`translate(${o})rotate(${a})scale(${w} ${k})`);
 put('shank',an,s,1.34,1.12);put('thigh',kn,-t,1.581,1.14);put('torso',hi,l,1.39,1.16);put('hip',hi,(l-t)/2,1.18,1.08);const a1=lerp(5,-60,depth**2),a2=lerp(-7,-166,Math.min(1,depth*1.12));for(const [n,x,b] of[['n',0,0],['f',7,-4]]){const q=pt(sh,l,0,12),S=[q[0]+x,q[1]],L=pt(S,a1+b,0,110);put(n+'up',S,a1+b,1.17);put(n+'fore',L,a2+b,1.15)}put('head',pt(sh,l,2,-10),l*.35);
 const at={calves:pt(an,s,-16,-80),hams:pt(kn,-t,-15,-80),quads:pt(kn,-t,17,-87),back:pt(hi,l,-22,-104),core:pt(hi,l,lerp(19,9,depth),lerp(-60,-96,depth)),glutes:pt(hi,(l-t)/2,-22,0)};
 const moving=depth>.02&&depth<.99||depth>=.99;
 const AR={quads:[kn,-t,15,-87,59,11],hams:[kn,-t,-15,-80,53,11],calves:[an,s,-16,-78,40,11],back:[hi,l,-22,-104,48,11],core:[hi,l,lerp(19,9,depth),lerp(-60,-96,depth),lerp(42,31,depth),6],glutes:[hi,(l-t)/2,-23,2,33,8]};
 const arrows=ks=>ks.map(k=>{const [o,a,x,y,far,near]=AR[k],b=k==='glutes'?6:0;return arrow(pt(o,a,x+b,y-far),pt(o,a,x,y-near))+arrow(pt(o,a,x+b,y+far),pt(o,a,x,y+near))}).join('');
 $('arT').innerHTML=arrows(['back','core']);$('arL').innerHTML=arrows(['hams','quads','calves','glutes']);
 // fixed marker at full standing height, whatever the depth
 let out='<path d="M282 -186H446" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="5 5"/><text x="440" y="-195" text-anchor="end">6′2″ tall</text><path d="M446 406V-186M446 -186h9'+[0,1,2,3,4,5,6].map(n=>`M446 ${406-96*n}h9`).join('')+'" fill="none" stroke="var(--ink)" stroke-width="1.6"/>'+[1,2,3,4,5,6].map(n=>`<text x="460" y="${413-96*n}">${n}</text>`).join('');
 for(const side of[0,1]){let last=-99;Object.keys(M).filter(k=>M[k].side===side).sort((a,b)=>at[a][1]-at[b][1]).forEach(k=>{
  const [x,y]=at[k];let ly=Math.max(y+(k==='quads'?26:k==='core'?30*Math.sin(depth*Math.PI*.8):0),last+31);last=ly;const lx=side?426:-50;
  out+=`<g data-k="${k}" style="cursor:pointer"><line x1="${side?lx-62:lx+M[k].t.length*11+6}" y1="${ly-5}" x2="${x}" y2="${y}" stroke="var(--ink)" stroke-width="1.6" pointer-events="none"/><circle cx="${x}" cy="${y}" r="3.5" fill="var(--ink)" pointer-events="none"/><text x="${lx}" y="${ly}" text-anchor="${side?'end':'start'}" ${k===mus?'text-decoration="underline"':''}>${M[k].t}</text></g>`})}
 $('lab').innerHTML=out;
 document.querySelectorAll('#sq .ring').forEach(p=>{const k=p.parentNode.dataset.k;p.setAttribute('fill',moving&&(k==='quads'||k==='glutes'||k===mus)?'var(--mus)':'var(--dim)')});
 $('phase').textContent=depth<.03?'Standing tall':depth>.97?'At the bottom':dir>0?'On the way down':'On the way up';
};
const pickM=k=>{mus=k;mark($('sq'),k);mark($('mc'),k);const m=M[k];show('mp',m.t,'<b>Pulls:</b> '+m.p,'<b>Down:</b> '+m.d,'<b>Up:</b> '+m.u);drawSquat()};
chips($('mc'),M,pickM);taps($('sq'),pickM);pickM('quads');
let repId=0;
$('depth').addEventListener('input',e=>{repId++;$('rep').textContent='Do a rep';const v=e.target.value/100;dir=v>=depth?1:-1;depth=v;drawSquat()});
$('rep').addEventListener('click',()=>{const id=++repId,t0=performance.now();$('rep').textContent='Squatting…';
 const f=n=>{if(id!==repId)return;const p=clamp((n-t0)/5200,0,1),v=(1-Math.cos(p*2*Math.PI))/2;dir=p<.5?1:-1;depth=v;$('depth').value=v*100;drawSquat();if(p<1)requestAnimationFrame(f);else{$('rep').textContent='Do a rep';reps++;tally()}};requestAnimationFrame(f)});

/* ---------- signal ---------- */
const S={
 brain:{t:'Brain',x:'The <b>motor cortex</b>, a strip across the top of your brain, plans the move and fires off the order.'},
 cord:{t:'Spinal cord',x:'The main cable. The order travels down it and is handed to motor neurons that leave for your legs. It is only about 18 inches long and ends near the bottom of your ribs.'},
 nerve:{t:'Motor neuron',x:'One neuron plus all the fibers it controls is a <b>motor unit</b>. For a heavier squat, your body switches on more of them. This one cell’s fiber runs from your lower back to your thigh, about 17 inches on someone your height (an estimate).'},
 gap:{t:'The gap',x:'The nerve ending releases a chemical, <b>acetylcholine</b>. It drifts across to the muscle and starts a new electrical pulse there. The real gap is about 50 nanometers wide, far too small to see with an ordinary microscope.'},
 back:{t:'Report back',x:'Stretch sensors in your muscles and joints report your position. With your inner ear and eyes, they let your brain fix wobbles as you move.'}};
$('sig').innerHTML=`<circle cx="102" cy="43" r="31" fill="var(--soft)"/><path d="M84 62H110V104H84z" fill="var(--soft)"/>
<path d="M68 112Q68 95 100 95Q132 95 132 112L134 205Q136 236 130 250L124 400H80L72 250Q62 232 66 205z" fill="var(--soft)"/>
<path d="M110 262Q136 300 122 378H104Q100 318 110 262z" fill="var(--mus)"/><text x="136" y="392">Quads</text>
<path d="M270 66v10M353 66v10M270 71H353" stroke="var(--ink)" stroke-width="2" fill="none"/><text x="311" y="58" text-anchor="middle">1 foot</text>
<path id="ret" d="M124 330C186 300 178 110 126 50" fill="none" stroke="var(--blue)" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round"/>
<g ${B('brain','Brain')}><g transform="translate(102 36)scale(.58)translate(-84 -57)"><path class="ring" d="M48 70C40 44 62 26 82 30C104 22 126 42 121 64C122 84 100 88 88 84C74 92 52 88 48 70z" fill="var(--nerve)"/><path d="M62 62q10-12 20 0t22-4M72 46q10 6 20-2" stroke="#17312a" stroke-width="3" fill="none"/></g><text x="142" y="40">Brain</text></g>
<g ${B('cord','Spinal cord')}><path class="ring" d="M100 52Q93 58 92 72V184" fill="none" stroke-linecap="round" style="stroke:var(--nerve);stroke-width:9"/><path d="M72 60h40v126H72z" fill="transparent"/><text x="4" y="128">Spinal</text><text x="4" y="147">cord,</text><text x="4" y="166">18 in</text></g>
<g ${B('nerve','Motor neuron')}><path d="M92 184C92 236 110 250 114 300" stroke="var(--nerve)" stroke-width="5" fill="none"/><path d="M92 184C92 236 110 250 114 300" stroke="transparent" stroke-width="34" fill="none"/><text x="4" y="232">Motor</text><text x="4" y="251">neuron,</text><text x="4" y="270">17 in</text></g>
<path d="M114 300L222 236M114 300L232 356" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="4 4"/>
<g ${B('gap','The gap between nerve and muscle')}><circle class="ring" cx="284" cy="290" r="80" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><clipPath id="cz"><circle cx="284" cy="290" r="78"/></clipPath><g clip-path="url(#cz)"><path d="M270 200V240Q236 244 240 268Q244 282 284 282Q324 282 328 268Q332 244 298 240V200z" fill="var(--nerve)"/><path id="fib" d="M200 322Q284 306 370 322V380H200z" fill="var(--dim)"/><g id="ach"></g></g><text x="284" y="350" text-anchor="middle">Muscle fiber</text><text x="284" y="262" text-anchor="middle" style="fill:#17312a">Nerve end</text><text x="284" y="392" text-anchor="middle">The gap, zoomed in</text></g>
<g ${B('back','Report back to the brain')}><path d="M124 330C186 300 178 110 126 50" stroke="transparent" stroke-width="30" fill="none"/><text x="182" y="140">Report back</text></g>
<path id="goc" d="M100 52Q93 58 92 72V184" fill="none"/><path id="go" d="M100 52Q93 58 92 72V184C92 236 110 250 114 300" fill="none"/><circle id="pul" r="9" fill="var(--blue)" stroke="var(--bg)" stroke-width="3" visibility="hidden"/>`;
const CL=$('goc').getTotalLength();
const ach=(t,on)=>{$('ach').innerHTML=[0,1,2,3,4,5,6].map(i=>`<circle cx="${251+i*11}" cy="${lerp(272,312+i%2*2,clamp(t*1.4-i%3*.12,0,1))}" r="4" fill="var(--blue)"/>`).join('');$('fib').setAttribute('fill',on?'var(--mus)':'var(--dim)')};
let sel='';const pickS=k=>{if(k===sel)return;sel=k;mark($('sig'),k);mark($('sc'),k);show('sp',S[k].t,S[k].x)};
chips($('sc'),S,k=>{sigId++;$('pul').setAttribute('visibility','hidden');pickS(k)});let sigId=0;
taps($('sig'),k=>{sigId++;$('pul').setAttribute('visibility','hidden');pickS(k)});ach(.5,false);pickS('brain');
$('send').addEventListener('click',()=>{const id=++sigId,t0=performance.now(),g=$('go'),r=$('ret'),L=g.getTotalLength(),K=r.getTotalLength(),pu=$('pul');ach(0,false);
 const f=n=>{if(id!==sigId)return;const t=(n-t0)/1000;let q=null;
  if(t<1){pickS('brain');q=g.getPointAtLength(0)}else if(t<5){const u=(t-1)/4*L;q=g.getPointAtLength(u);pickS(u<CL?'cord':'nerve')}
  else if(t<8.5){pickS('gap');ach((t-5)/2,t>7)}else if(t<12){pickS('back');q=r.getPointAtLength((t-8.5)/3.5*K)}
  if(q){pu.setAttribute('cx',q.x);pu.setAttribute('cy',q.y)}pu.setAttribute('visibility',q?'visible':'hidden');if(t<12)requestAnimationFrame(f);else ach(.5,false)};requestAnimationFrame(f)});

/* ---------- sarcomere ---------- */
let ca=false,atp=true,c=0,ph=0;
const thick=[92,162],thin=[57,127,197];
let hl='both';
const drawSar=()=>{const z=15+c*25,zr=380-z,grip=atp?ca:c>.02||ca;let o=`<g opacity="${hl==='myosin'?.2:1}">`;
 for(const y of thin){for(const [a,b] of[[z,z+150],[zr-150,zr]]){o+=`<path d="M${a} ${y}H${b}" stroke="var(--blue)" stroke-width="8" stroke-linecap="round"/>`;if(ca)for(let i=0;i<6;i++)o+=`<circle cx="${a+15+i*24}" cy="${y}" r="4.5" fill="var(--nerve)" stroke="var(--ink)" stroke-width="1"/>`}}
 o+=`</g><g opacity="${hl==='actin'?.2:1}">`;
 for(const y of thick){for(let i=0;i<4;i++)for(const s of[-1,1])for(const v of[-1,1]){
   const x=190+s*(24+i*19),p=(ph+i*.27+(v>0?.4:0))%1,hold=grip&&(!atp||p<.6),w=atp&&ca?(p<.6?lerp(1,-1,p/.6):lerp(-1,1,(p-.6)/.4)):atp?.7:-.5,len=hold?31:20;
   o+=`<path d="M${x} ${y}L${x+s*w*7} ${y+v*len}" stroke="var(--mus)" stroke-width="4" stroke-linecap="round"/><circle cx="${x+s*w*7}" cy="${y+v*(len-3)}" r="5" fill="var(--mus)"/>`}
  o+=`<path d="M88 ${y}H292" stroke="var(--mus)" stroke-width="13" stroke-linecap="round"/>`}
 o+='</g>';
 for(const x of[z,zr])o+=`<path d="M${x} 40V214" stroke="var(--ink)" stroke-width="7" stroke-linecap="round"/>`;
 $('sar').innerHTML=`<text x="${z}" y="26" text-anchor="${c>.4?'middle':'start'}" ${c>.4?'':'dx="-12"'}>Z disc</text><text x="190" y="26" text-anchor="middle" style="fill:var(--mus)">Myosin: thick, with heads</text><path d="M190 32V${thick[0]-9}" stroke="var(--mus)" stroke-width="2"/><text x="${zr}" y="26" text-anchor="${c>.4?'middle':'end'}" ${c>.4?'':'dx="12"'}>Z disc</text>${o}
 <text x="${z+10}" y="232" style="fill:var(--blue)">Actin: thin, fixed to the Z disc</text><path d="M${z+40} 218V${thin[thin.length-1]+6}" stroke="var(--blue)" stroke-width="2"/><path d="M${z} 240v12M${zr} 240v12M${z} 246H${zr}" stroke="var(--ink)" stroke-width="2" fill="none"/><text x="190" y="268" text-anchor="middle">${c<.03?'One sarcomere: about 2 micrometers at rest':`Now about ${Math.round(c*14)}% shorter`}</text>`};
const say=()=>{$('ca').textContent='Calcium: '+(ca?'on':'off');$('atp').textContent='ATP energy: '+(atp?'on':'off');$('ca').setAttribute('aria-pressed',ca);$('atp').setAttribute('aria-pressed',atp);
 atp?ca?show('fp','Pulling','The nerve signal released <b>calcium</b>, which uncovers the grip spots on actin. Myosin heads grab, pull, let go and grab again.'):show('fp','Resting','No calcium, so the grip spots stay covered. The heads are loaded and ready but can’t grab. Try switching calcium on.')
 :(ca||c>.02)?show('fp','Locked','Surprise: <b>ATP</b> is what lets a head let go. Without it, the heads stay stuck on. That is why a body stiffens after death, called rigor mortis. In a living squat, you tire long before this.'):show('fp','Out of energy','Nothing is gripping yet. Switch calcium on and see what happens without ATP.')};
$('ca').addEventListener('click',()=>{ca=!ca;say();if(still)settle()});$('atp').addEventListener('click',()=>{atp=!atp;say();if(still)settle()});
const settle=()=>{if(atp)c=ca?1:0;drawSar()};say();drawSar();
const HL={both:{t:'Show both'},myosin:{t:'Only myosin'},actin:{t:'Only actin'}},pickHL=k=>{hl=k;mark($('hl'),k);drawSar()};chips($('hl'),HL,pickHL);pickHL('both');

/* ---------- blood ---------- */
const F={
 lungs:{t:'Lungs',x:'Oxygen passes into your blood through tiny air sacs called <b>alveoli</b>. Carbon dioxide passes out. Harder work means deeper, faster breaths.'},
 heart:{t:'Heart',x:'Two pumps side by side. The right side sends blood to the lungs, and the left side sends it to the rest of the body.'},
 legs:{t:'Leg muscles',x:'Busy muscle releases carbon dioxide and other by-products. They tell nearby arterioles to widen, so muscle that works harder gets more blood.'},
 organs:{t:'Other organs',x:'During hard exercise, vessels to places like the gut narrow. Their share of the blood drops for a while.'},
 veins:{t:'Veins',x:'Each time your legs squeeze, they press on the veins inside them. One-way valves mean blood can only go up. This is the <b>muscle pump</b>.'}};
$('flo').innerHTML=`<path id="pl" d="M176 150C104 130 110 50 190 50C270 50 276 130 204 150" fill="none" stroke="var(--line)" stroke-width="12"/>
<g id="tubes"></g><path id="pm" d="M215 170H320V350H60V170H165" fill="none"/><path id="po" d="M215 170H320V262H60V170H165" fill="none"/>
<g ${B('veins','Veins')}><path d="M40 170H80V350H40z" fill="transparent"/><text x="38" y="225" text-anchor="end" transform="rotate(-90 38 225)" dx="30">Veins</text></g><text transform="translate(348 200)rotate(90)">Arteries</text>
<g id="dots"></g>
<g ${B('lungs','Lungs')}><path class="ring" d="M182 22C150 6 128 44 130 78Q134 90 156 82Q182 78 184 60z M198 22C230 6 252 44 250 78Q246 90 224 82Q198 78 196 60z" fill="var(--dim)"/><text x="262" y="40">Lungs</text></g>
<g ${B('heart','Heart')}><g id="beat"><path class="ring" d="M190 212C140 178 146 138 172 138Q186 138 190 152Q194 138 208 138C234 138 240 178 190 212z" fill="var(--mus)"/></g><text x="190" y="234" text-anchor="middle">Heart</text></g>
<g ${B('organs','Other organs')}><rect class="ring" x="128" y="244" width="124" height="38" rx="19" fill="var(--soft)"/><text x="190" y="268" text-anchor="middle">Other organs</text></g>
<g ${B('legs','Leg muscles')}><path class="ring" d="M100 350C130 318 250 318 280 350C250 384 130 384 100 350z" fill="var(--mus)"/><text x="190" y="355" text-anchor="middle" style="fill:var(--bg)">Leg muscles</text></g>`;
let eff=0;const len={},spots=Array.from({length:44},(_,i)=>i/44);
const drawDots=()=>{let o='';const sh=.2+.6*eff,used=22+Math.round(22*eff),dot=(id,u,first,second)=>{const p=$(id).getPointAtLength(u*(len[id]??=$(id).getTotalLength()));o+=`<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="5" fill="${u<.5?first:second}" stroke="var(--bg)" stroke-width="1.5"/>`};
 const n=Math.round(used*sh);for(let i=0;i<n;i++)dot('pm',(i/n+tm)%1,'var(--mus)','var(--blue)');for(let i=0;i<used-n;i++)dot('po',(i/(used-n)+tm)%1,'var(--mus)','var(--blue)');
 for(let i=0;i<9;i++)dot('pl',(i/9+tm*2)%1,'var(--blue)','var(--mus)');$('dots').innerHTML=o;
 const b=still?1:1+.07*Math.max(0,Math.sin(bt));$('beat').setAttribute('transform',`translate(190 172)scale(${b})translate(-190 -172)`)};
let tm=0,bt=0;
const setEff=()=>{const w=lerp(7,22,eff),v=lerp(15,8,eff);$('tubes').innerHTML=`<g fill="none" stroke="var(--line)"><path d="M215 170H320V262M60 262V170H165" stroke-width="18"/><path d="M320 262H60" stroke-width="${v}"/><path d="M320 262V350H60V262" stroke-width="${w}"/></g>`;
 $('shr').textContent=(eff>0&&eff<1?'~':'')+Math.round(20+60*eff)+'%';$('shl').textContent=eff===0?'or so of your blood flow goes to muscle at rest':eff===1?'can go to muscle in hard, whole-body exercise':'an estimate between rest (20%) and all-out (80%)';
 $('efl').textContent='Effort: '+(eff===0?'resting':eff<.4?'warming up':eff<.8?'working':'all-out');drawDots()};
$('eff').addEventListener('input',e=>{eff=e.target.value/100;setEff()});
const pickB=k=>{mark($('flo'),k);mark($('bc'),k);show('bp',F[k].t,F[k].x)};chips($('bc'),F,pickB);taps($('flo'),pickB);setEff();pickB('legs');

const E={cp:{t:'Creatine phosphate: about 15 seconds',x:'A ready-made booster stored in the muscle that recharges ATP almost instantly. It powers your first few reps.'},gl:{t:'Glycolysis: about a minute',x:'Splits sugar quickly, without needing oxygen. It is fast, but makes only a little ATP from each sugar.'},ae:{t:'Aerobic respiration: for the long haul',x:'Uses oxygen to get far more ATP from sugar and fat. It is slower to ramp up, but it supplies about 95% of the ATP in resting or moderately active muscle. Quest 2’s hike runs on this one.'}};
const pickE=k=>{mark($('fc'),k);const [a,b]=E[k].t.split(': ');show('ep',a,`<b>${b[0].toUpperCase()+b.slice(1)}.</b> ${E[k].x}`)};chips($('fc'),E,pickE);pickE('cp');

/* ---------- loop ---------- */
const N={nerves:['Brain and nerves',190,34],muscles:['Muscles',312,150],bones:['Bones and joints',268,318],blood:['Heart and blood',92,318],lungs:['Lungs',52,150]};
const A=[['nerves','muscles','“Pull now”','tell muscles when and how hard to pull'],['nerves','blood','“Speed up”','tell the heart to beat faster'],['nerves','lungs','“Breathe”','set the breathing rhythm, working the muscles that move the lungs'],['muscles','bones','Force','pull on bones through tendons, so joints bend and straighten'],['muscles','blood','CO₂ and heat','hand over carbon dioxide and heat, and squeeze veins to push blood back up'],['bones','nerves','Position','sensors around the joints report where you are'],['blood','muscles','Oxygen, fuel','delivers oxygen and sugar'],['blood','lungs','CO₂','drops off carbon dioxide'],['lungs','blood','Oxygen','load oxygen into the blood']];
const pickL=k=>{let o='<defs><marker id="ar" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="context-stroke"/></marker></defs>',tx='';
 for(const [a,b,l] of[...A].sort((p,q)=>(p[0]===k)-(q[0]===k))){const on=a===k,[,x1,y1]=N[a],[,x2,y2]=N[b],d=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/d,uy=(y2-y1)/d,edge=Math.min(74/Math.abs(ux||.001),26/Math.abs(uy||.001)),e1=Math.min(edge,d*.3),g=6,X=x1+ux*e1-uy*g,Y=y1+uy*e1+ux*g,P=x2-ux*(e1+4)-uy*g,Q=y2-uy*(e1+4)+ux*g;
  o+=`<path d="M${X} ${Y}L${P} ${Q}" stroke="${on?'var(--mus)':'var(--line)'}" stroke-width="${on?5:3}" marker-end="url(#ar)"/>`;
  if(on)tx+=`<text x="${clamp((X+P)/2,50,330)}" y="${(Y+Q)/2+5}" text-anchor="middle" paint-order="stroke" stroke="var(--soft)" stroke-width="7" stroke-linejoin="round">${l}</text>`}
 for(const [n,[t,x,y]] of Object.entries(N)){const w=t.length*8.4+26,on=n===k;o+=`<g ${B(n,t)} aria-pressed="${on}"><rect class="ring" x="${clamp(x-w/2,2,378-w)}" y="${y-24}" width="${w}" height="48" rx="24" fill="${on?'var(--btn)':'var(--card)'}"/><text x="${clamp(x-w/2,2,378-w)+w/2}" y="${y+6}" text-anchor="middle" ${on?'style="fill:var(--btni)"':''}>${t}</text></g>`}
 const had=$('loop').contains(document.activeElement);$('loop').innerHTML=o+tx;if(had)$('loop').querySelector(`[data-k=${k}]`).focus();
 $('lp').innerHTML=`<h3>${N[k][0]}</h3><ul style="margin:0;padding-left:20px">${A.filter(a=>a[0]===k).map(a=>`<li><b>To ${N[a[1]][0].toLowerCase()}:</b> ${a[3]}</li>`).join('')}</ul>`};
taps($('loop'),pickL);pickL('muscles');

const H=[['One fiber','The brighter red strand is a single muscle cell, colored in to stand out. Muscle cells are so long and thin that they are simply called fibers.'],['Nuclei','Each dark speck is a nucleus, the cell’s control center. Most cells have one. A skeletal muscle fiber has many, because it formed when lots of small cells joined together.']];
const pickH=i=>{H.forEach((_,j)=>$('h'+j).setAttribute('aria-pressed',i===j));show('hp',...H[i])};H.forEach((_,i)=>$('h'+i).addEventListener('click',()=>pickH(i)));pickH(0);

/* one loop drives the sarcomere and the blood, only while on screen */
let prev=0;const tick=n=>{const dt=Math.min(.05,(n-prev)/1000);prev=n;
 if(seen.get('sar')){if(atp){c=clamp(c+(ca?dt/3.5:-dt/2),0,1);if(ca)ph=(ph+dt*.7)%1}drawSar()}
 if(seen.get('flo')){tm=(tm+dt*lerp(.05,.14,eff))%1;bt+=dt*lerp(6,15,eff);drawDots()}
 requestAnimationFrame(tick)};if(!still)requestAnimationFrame(tick);

/* ---------- heart and lungs: three stops on two textbook illustrations ---------- */
{
// Positions are on each illustration, 1000 units wide. "at" lists the numbered stops in the order blood reaches them.
// "flow" lists the routes the dots travel: b is blood low in oxygen, r is blood rich in it, m changes from b to r halfway.
const HS={
 right:{t:'1. Right side',img:0,h:'Right side: the lung pump',
  area:{right:'300,255 345,215 420,245 435,290 500,330 520,430 545,480 500,570 410,545 335,485 300,400 290,320',left:'520,300 545,215 590,180 645,205 660,260 695,340 710,470 695,555 640,580 575,560 550,480 520,430 505,330'},
  at:[[[392,96],[392,528]],[[300,300]],[[470,452]],[[545,188]]],
  flow:[['b','M345 78L343 215C335 270 335 310 360 350C385 390 410 440 430 440C450 440 452 340 458 290C462 250 480 200 500 170C530 148 590 135 645 128'],['b','M352 546L350 500'],['b','M318 142L272 152']],
  cap:'Notice how thin the muscle is around the right ventricle. You are looking at the heart from the front, so its right side is on the left of the picture. The right lung’s artery passes behind the aorta, so its dots disappear there.',
  x:['<b>1.</b> Two big veins, the superior and inferior <b>vena cava</b>, bring back blood that has dropped off its oxygen around your body.','<b>2.</b> It collects in the <b>right atrium</b>.','<b>3.</b> It passes through the tricuspid valve into the <b>right ventricle</b>.','<b>4.</b> The ventricle squeezes it up the <b>pulmonary trunk</b>, which splits to carry it to both lungs. The lungs are close by and easy to push blood through, so this wall is thin: about 3 to 5 millimeters.']},
 lungs:{t:'2. Lungs',img:1,h:'The lungs: swap the gases',
  area:{lungs:'300,255 350,250 385,330 375,400 380,520 330,560 250,600 225,560 235,400 260,300',lungs2:'555,245 610,240 690,300 725,420 735,600 690,580 640,540 625,470 600,400 560,340',right:'375,340 470,335 520,345 600,400 625,480 610,560 520,580 420,560 380,500 355,430'},
  at:[[[505,372]],[[290,330],[668,330]],[[505,470]]],
  flow:[['m','M375 390C320 300 240 330 250 430C255 520 330 520 372 412'],['m','M562 330C590 270 680 290 690 400C695 500 650 540 640 480C635 420 600 380 562 348']],
  cap:'Notice that the heart sits between the two lungs, with its tip pointing toward your left, so the trip to the lungs is a short one. The dots turn from blue to red as the blood picks up oxygen. The arteries and veins that join heart and lungs run behind the heart, out of sight from the front.',
  x:['<b>1.</b> The <b>pulmonary trunk</b> leaves the right ventricle and splits into one artery for each lung.','<b>2.</b> Inside the lungs the arteries branch into tiny capillaries wrapped around millions of air sacs, the <b>alveoli</b>. Oxygen moves from the air into your blood. Carbon dioxide moves out, and you breathe it away.','<b>3.</b> The refreshed blood returns through the <b>pulmonary veins</b> to the left side of the heart.','In a squat set, you breathe faster and deeper so each trip through the lungs can load more oxygen.']},
 left:{t:'3. Left side',img:0,h:'Left side: the body pump',
  area:{right:'300,255 345,215 420,245 435,290 500,330 520,430 545,480 500,570 410,545 335,485 300,400 290,320',left:'520,300 545,215 590,180 645,205 660,260 695,340 710,470 695,555 640,580 575,560 550,480 520,430 505,330'},
  at:[[[700,222],[248,292]],[[575,190]],[[648,440]],[[400,150]]],
  flow:[['r','M668 212L640 212C600 205 580 230 590 270C598 310 610 360 605 420C600 450 570 400 545 350C530 325 520 312 512 305'],['r','M262 262L298 240'],['r','M445 215C425 160 430 110 455 70L470 22']],
  cap:'Notice how much thicker the muscle is around the left ventricle than the right. The aorta starts behind the blue pulmonary trunk, so the dots disappear there and come out at the top.',
  x:['<b>1.</b> The <b>pulmonary veins</b> bring blood back from both lungs, loaded with fresh oxygen.','<b>2.</b> It collects in the <b>left atrium</b>.','<b>3.</b> It passes through the mitral valve into the <b>left ventricle</b>.','<b>4.</b> The ventricle squeezes it out through the <b>aorta</b> to your whole body, squat muscles included. Its wall is far thicker than the right’s, which is only about 3 to 5 millimeters, because it pushes blood all the way to your toes. Both sides still pump the same amount with every beat.']}};
const NAME={right:'Right side of the heart',left:'Left side of the heart',lungs:'Right lung',lungs2:'Left lung'};
const IMG=[['img/heart.jpg',604,'235 0 500 604'],['img/chest.jpg',796,'130 130 740 610']],small=matchMedia('(max-width:679px)');
let view='right',paths=[],ht=0;
const drawH=dt=>{ht=(ht+dt*90)%60;$('hd').innerHTML=paths.map(([c,p,L])=>{let o='';for(let d=ht%60;d<L;d+=60){const q=p.getPointAtLength(d);o+=`<circle class="d ${c==='m'?(d<L/2?'b':'r'):c}" cx="${q.x.toFixed(1)}" cy="${q.y.toFixed(1)}" r="7.5"/>`}return o}).join('')};
const pickSide=k=>{k=k==='lungs2'?'lungs':k;view=k;const v=HS[k];mark($('hc'),k);const [src,ih,crop]=IMG[v.img];
 $('hrt').setAttribute('viewBox',small.matches?crop:`0 0 1000 ${ih}`);$('hcap').textContent=v.cap;show('hpn',v.h,...v.x);
 $('hrt').innerHTML=`<rect width="1000" height="${ih}" fill="#fff"/><image href="${src}" width="1000" height="${ih}"/>`+Object.entries(v.area).map(([a,pts])=>`<polygon ${B(a,NAME[a])} class="${a===k||(a==='lungs2'&&k==='lungs')?'on':''}" points="${pts}"/>`).join('')
  +v.flow.map(([c,d],i)=>`<path id="hf${i}" d="${d}" fill="none"/>`).join('')+'<g id="hd"></g>'
  +v.at.map((ps,i)=>ps.map(([x,y])=>`<g class="n" style="animation-delay:${i*.45}s"><circle cx="${x}" cy="${y}" r="17"/><text x="${x}" y="${y+8}">${i+1}</text></g>`).join('')).join('');
 paths=v.flow.map(([c],i)=>[c,$('hf'+i),$('hf'+i).getTotalLength()]);drawH(0)};
chips($('hc'),HS,pickSide);taps($('hrt'),pickSide);pickSide('right');small.addEventListener('change',()=>pickSide(view));
let hOn=false,hPrev=0;new IntersectionObserver(es=>{hOn=es[0].isIntersecting}).observe($('hrt'));
const hTick=n=>{const dt=Math.min(.05,(n-hPrev)/1000);hPrev=n;if(hOn)drawH(dt);requestAnimationFrame(hTick)};if(!still)requestAnimationFrame(hTick);
}

/* ---------- mini tests: every card, step and question has more than one wording ---------- */
const MINI = [
  { id: 'ex1', type: 'sort', kind: 'Sort it', title: 'Which kind of contraction?', bins: ['Eccentric', 'Concentric', 'Isometric'],
    cards: [
      [['Your quads as you lower into the squat', 'The front of your thighs, braking you on the way down', 'Your quads being stretched longer while they still pull, as you sink'], 0],
      [['Your quads as you stand back up', 'The front of your thighs straightening your knees on the way up', 'Your quads getting shorter as they push you out of the bottom'], 1],
      [['Your back muscles holding your forward lean', 'Your back muscles keeping your spine at one steady angle', 'Your back muscles pulling hard without changing length'], 2],
      [['Your glutes driving your hips forward on the way up', 'Your glutes shortening to open your hips as you rise', 'Your glutes pulling your thighs back under you as you stand'], 1],
      [['Your glutes stretching as your hips fold', 'Your glutes paying out length, under control, as you sit back', 'Your glutes getting longer while they slow your hips down'], 0],
      [['Your core staying tight like a belt', 'Your belly muscles bracing, the same length the whole rep', 'Your core holding your trunk stiff without moving it'], 2],
    ],
    hint: 'Ask yourself: is the muscle getting longer, getting shorter, or holding still while it pulls?',
    why: 'Longer while pulling is eccentric. Shorter is concentric. Holding steady is isometric.',
    explain: { q: 'Gravity is already pulling you down. So why do your quads have to work on the way down?', a: 'Without them you would simply drop. They pull against gravity while they are being stretched longer, which lets you sink slowly. A muscle working as a brake like this is doing an eccentric contraction.' } },
  { id: 'ex2', type: 'order', kind: 'Put it in order', title: 'Trace the signal’s trip', shuf: [3, 0, 4, 2, 1],
    steps: [
      ['Your motor cortex fires off the order', 'The movement area of your brain starts the message'],
      ['The pulse runs down your spinal cord', 'The message travels down inside your backbone'],
      ['It leaves along a motor neuron to your thigh', 'A long nerve cell carries it out to the leg'],
      ['Acetylcholine drifts across the gap', 'A chemical messenger crosses the tiny space to the muscle'],
      ['A new pulse spreads along the muscle fiber', 'The muscle fiber fires its own electrical pulse'],
    ],
    hint: 'Go back one slide, press “Send the signal” and watch where the dot goes.',
    why: 'Brain, spinal cord, motor neuron, a chemical across the gap, then the muscle fiber fires.',
    explain: { q: 'Why does the message need a chemical step at all? Why not electricity the whole way?', a: 'The nerve and the muscle fiber are separate cells with a tiny gap between them. The electrical pulse cannot cross it. So the nerve ending releases acetylcholine, which crosses the gap and starts a brand new pulse in the muscle fiber.' } },
  { id: 'fb1', type: 'mcq', kind: 'Flashback to topic 1', title: 'Still got it?',
    v: [
      { q: 'Standing up out of the squat, your quads get shorter as they pull. Which kind of contraction is that?', opts: ['Eccentric', 'Concentric', 'Isometric'], a: 1 },
      { q: 'A muscle pulls hard but stays the same length, like your back muscles holding your lean. Which kind of contraction is that?', opts: ['Eccentric', 'Concentric', 'Isometric'], a: 2 },
      { q: 'A muscle pulls while it is being stretched longer, like your quads on the way down. Which kind of contraction is that?', opts: ['Eccentric', 'Concentric', 'Isometric'], a: 0 },
    ],
    hint: 'Is the muscle getting shorter, getting longer, or staying the same length while it pulls?',
    why: 'Shorter is concentric, longer is eccentric, and the same length is isometric. Pulling that back out of memory after a gap is what makes it last.' },
  { id: 'ex3', type: 'fill', kind: 'Fill in the notes', title: 'How a fiber pulls', extra: ['oxygen', 'tendon'],
    texts: [
      'A nerve signal releases [calcium] inside the muscle fiber. It uncovers the grip spots on [actin]. Then [myosin] heads grab on and pull. Each head needs a fresh [ATP] to let go. As the ropes slide past each other, the [sarcomere] gets shorter.',
      'The thick ropes are made of [myosin], and the thin ropes they grab are [actin]. The grip spots stay covered until [calcium] floods in. Every pull, and every release, is paid for with [ATP]. When the ropes overlap more, the whole [sarcomere] shortens.',
      'One repeating unit of a muscle fiber is called a [sarcomere]. The “go” switch for contraction is [calcium]. The energy that lets a head let go and reach again is [ATP]. The heads that do the pulling belong to [myosin], and the rope being pulled is [actin].',
    ],
    hint: 'The calcium and ATP switches two slides back show what each one does.',
    why: 'Calcium is the “go” switch, and ATP powers both the pull and the letting go.',
    explain: { q: 'How can a sarcomere get shorter when neither rope gets shorter?', a: 'The myosin heads pull the actin ropes inward from both ends, so the ropes overlap more. The Z discs that the actin is fixed to are dragged closer together. The unit shortens, but each rope keeps its length.' } },
  { id: 'ex4', type: 'num', kind: 'Work it out', title: 'How much blood is that?', tol: 0.06,
    v: [
      { q: 'At rest, your heart pumps about 5 liters of blood a minute, and about 20% of it goes to your muscles. How many liters a minute is that?', a: 1, unit: 'liters a minute' },
      { q: 'In hard exercise, a heart can pump about 20 liters a minute, and about 80% of it goes to muscle. How many liters a minute is that?', a: 16, unit: 'liters a minute' },
      { q: 'Partway into a workout, say your heart pumps 10 liters a minute and half of it goes to your muscles. How many liters a minute is that?', a: 5, unit: 'liters a minute' },
    ],
    hint: 'Turn the percent into a fraction, then multiply it by the liters per minute.',
    why: 'At rest, muscle gets roughly 1 of your 5 liters a minute. In hard exercise the heart can pump 4 to 5 times as much, and muscle can take about 80% of it.',
    lead: '<div class="worked"><p class="kick">Worked example</p><p>A heart pumps 6 liters a minute, and 25% goes to the kidneys. Step 1: turn the percent into a fraction. 25% is one quarter. Step 2: multiply. One quarter of 6 is <b>1.5 liters a minute</b>. Now your turn.</p></div>',
    explain: { q: 'Why does the left ventricle need a much thicker wall than the right?', a: 'The right side only pushes blood next door to the lungs, which takes little pressure. The left side pushes blood through the whole body, from head to toes, so it needs far more force and far more muscle.' } },
  { id: 'fb2', type: 'mcq', kind: 'Flashback to topics 2 and 3', title: 'Still got it?',
    v: [
      { q: 'What crosses the tiny gap from the nerve ending to the muscle fiber?', opts: ['An electrical spark', 'Acetylcholine', 'Calcium', 'ATP'], a: 1 },
      { q: 'What uncovers the grip spots on actin so that myosin can grab on?', opts: ['ATP', 'Oxygen', 'Calcium', 'Acetylcholine'], a: 2 },
      { q: 'What does a myosin head need before it can let go of actin?', opts: ['Calcium', 'A fresh ATP', 'More actin', 'A new nerve signal'], a: 1 },
    ],
    hint: 'Three helpers: one chemical crosses the gap, one is the “go” switch inside the fiber, and one is the energy.',
    why: 'Acetylcholine crosses the gap, calcium uncovers the grip spots, and ATP lets the heads let go and pull again.' },
  { id: 'ex5', type: 'sort', kind: 'Sort it', title: 'Which fuel system leads?', bins: ['Creatine phosphate', 'Glycolysis', 'Aerobic'],
    cards: [
      [['The first 5 seconds of fast squats', 'The opening few seconds of an all-out effort', 'Three quick, explosive reps'], 0],
      [['A hard 45-second set', 'Pushing hard for most of a minute', 'A burning set that lasts about 50 seconds'], 1],
      [['A two-hour hike', 'Walking steadily all afternoon', 'A long, easy bike ride'], 2],
      [['One single jump', 'One heavy lift, over in two seconds', 'A single hard throw'], 0],
      [['Sitting and reading', 'Resting on the couch', 'Standing in line'], 2],
    ],
    hint: 'Think about how long the effort lasts: a few seconds, about a minute, or much longer.',
    why: 'Creatine phosphate covers the first seconds, glycolysis about a minute, and aerobic respiration anything longer or easier.',
    explain: { q: 'Creatine phosphate is the fastest system. Why can’t it power a two-hour hike?', a: 'The muscle stores only a small amount of it, enough for seconds. Aerobic respiration is slower to get going, but it keeps making ATP for as long as oxygen and fuel keep arriving.' } },
  { id: 'ex6', type: 'mcq', kind: 'Quick check', title: 'Who gives the order?',
    v: [
      { q: 'Halfway through a set, your heart speeds up. Which system told it to?', opts: ['Bones and joints', 'Brain and nerves', 'Lungs', 'Muscles'], a: 1 },
      { q: 'Your working legs need more oxygen. Which system sends the “beat faster” message to your heart?', opts: ['The lungs', 'The muscles themselves', 'The brain and nerves', 'The bones and joints'], a: 2 },
      { q: 'In the five-systems diagram, which system has the “Speed up” arrow pointing at the heart?', opts: ['Brain and nerves', 'Muscles', 'Bones and joints', 'Lungs'], a: 0 },
    ],
    hint: 'Go back one slide, tap each system in the diagram and look for “Speed up”.',
    why: 'Your brain and nerves tell the heart to beat faster, so more oxygen reaches the working muscle.',
    explain: { q: 'Your legs do the work in a squat. So why does your breathing speed up?', a: 'Working muscle uses oxygen and makes carbon dioxide faster. Your brain raises your breathing and heart rate so the blood can load more oxygen in the lungs, deliver it to the legs, and carry the carbon dioxide away.' } },
  { id: 'ex7', type: 'order', kind: 'Put it all together', title: 'One squat, start to finish', shuf: [2, 4, 0, 3, 1],
    steps: [
      ['Your motor cortex sends the order down your spinal cord', 'The movement area of your brain fires, and the pulse runs down your back'],
      ['Acetylcholine crosses the gap and the muscle fiber fires', 'A chemical carries the message from nerve ending to muscle fiber'],
      ['Calcium floods the fiber and uncovers the grip spots on actin', 'The “go” switch is released inside the fiber, and actin is ready to be grabbed'],
      ['Myosin heads pull, using ATP, and the sarcomeres shorten', 'The thick ropes haul the thin ropes inward, burning energy'],
      ['Your heart and lungs speed up to resupply oxygen and fuel', 'More blood is sent to the legs to replace what the muscle used'],
    ],
    hint: 'Start in the brain, work outward to the muscle, then think about what the muscle runs low on.',
    why: 'That is the whole chain: brain, nerve, chemical, calcium, sliding ropes, then heart and lungs keeping the supply going.' },
];

/* ---------- final questions: a miss brings the same idea back in new words ---------- */
const QUIZ = [
  { k: 'eccentric contraction', why: 'On the way down your quads act as brakes, pulling while they lengthen. That is an eccentric contraction.', v: [
    { q: 'You’re lowering slowly into a squat. What are your quads doing?', opts: ['Resting, while gravity does the work', 'Shortening to pull your hips down', 'Working while they get longer', 'Pushing on your knee from behind'], a: 2 },
    { q: 'What do we call it when a muscle pulls while it is being stretched longer, like your quads on the way down?', opts: ['A concentric contraction', 'An eccentric contraction', 'An isometric contraction', 'A reflex'], a: 1 },
    { q: 'You walk slowly down a steep hill. Your quads act as brakes. What is happening to them?', opts: ['They shorten with each step', 'They switch off and let your bones take the load', 'They push your knees straight', 'They lengthen while still pulling'], a: 3 },
  ] },
  { k: 'nerve-to-muscle signal', why: 'The electrical pulse stops at the end of the nerve. The ending releases acetylcholine, which crosses the gap and starts a fresh pulse in the muscle.', v: [
    { q: 'The order to stand up reaches the end of a motor neuron. How does it cross to the muscle?', opts: ['A chemical, acetylcholine, drifts across', 'Calcium travels down from the brain', 'The electrical pulse jumps the gap', 'Blood carries it over'], a: 0 },
    { q: 'There is a tiny gap between a nerve ending and a muscle fiber. What carries the message across it?', opts: ['A spark of electricity', 'A chemical messenger called acetylcholine', 'A stream of ATP', 'The nerve grows across and touches the fiber'], a: 1 },
    { q: 'Acetylcholine is released at the end of a motor neuron. What is its job?', opts: ['To supply the muscle with energy', 'To carry oxygen into the fiber', 'To carry the signal across the gap to the muscle fiber', 'To send the signal back to the brain'], a: 2 },
  ] },
  { k: 'sliding filaments', why: 'Neither rope changes length. Myosin pulls actin toward the middle, so the ropes overlap more and the two ends of the unit move closer.', v: [
    { q: 'A sarcomere in your thigh gets shorter. What happened inside it?', opts: ['The myosin ropes coiled up', 'The actin ropes shrank', 'Both ropes melted together', 'The ropes slid past each other'], a: 3 },
    { q: 'When a muscle contracts, what happens to the length of the actin and myosin ropes themselves?', opts: ['Both stay the same length and overlap more', 'Both get shorter', 'Actin shortens and myosin stays the same', 'Myosin shortens and actin stays the same'], a: 0 },
    { q: 'Why is muscle contraction called the “sliding filament” model?', opts: ['The whole muscle slides along the bone', 'The filaments slide out of the fiber', 'Thin and thick filaments slide past each other, so each unit shortens', 'Calcium slides along the filaments'], a: 2 },
  ] },
  { k: 'what ATP does', why: 'A myosin head needs a new ATP to let go of actin and reach again. With no ATP, the heads stay locked on.', v: [
    { q: 'Calcium is present, but a muscle fiber has no ATP at all. What happens to the myosin heads?', opts: ['They let go and the fiber goes floppy', 'They stay stuck to the actin', 'They pull twice as hard', 'They switch to using calcium for energy'], a: 1 },
    { q: 'A myosin head has just finished a pull. What does it need before it can let go of the actin?', opts: ['More calcium', 'A fresh nerve signal', 'Oxygen', 'A fresh ATP'], a: 3 },
    { q: 'In the sarcomere animation, you switched ATP off while calcium stayed on. Why did the ropes freeze?', opts: ['The heads could not let go without ATP', 'The calcium drained away', 'The actin ropes broke', 'The nerve stopped sending signals'], a: 0 },
  ] },
  { k: 'blood flow shift', why: 'Arterioles in the working muscle widen to let more blood in, while a faster, stronger heartbeat supplies it. Other organs still get blood, just a smaller share.', v: [
    { q: 'Ten reps in, your legs need much more oxygen. How does more blood get to them?', opts: ['Your body quickly makes extra blood', 'Leg veins start carrying oxygen down', 'Vessels in the working muscle widen and the heart pumps more', 'Blood stops going to every other organ'], a: 2 },
    { q: 'During hard exercise, muscle’s share of blood flow rises from about 20% to about 80%. What makes that possible?', opts: ['Small arteries in the muscle widen, and the heart beats faster and harder', 'The lungs push blood straight into the legs', 'Blood gets thinner so it flows faster', 'The other organs shut down'], a: 0 },
    { q: 'What do the arterioles feeding a hard-working muscle do?', opts: ['Narrow, to raise the pressure', 'Close, so the muscle can rest', 'Carry blood back to the heart', 'Widen, so more blood flows in'], a: 3 },
  ] },
];

/* ---------- predict first: asked before each topic, settled by its mini test ---------- */
const PREDICT = {
  p1: { mini: 'ex1', q: 'On the way down in a squat, are your thigh muscles working?', opts: ['No. Gravity does it all, and they rest.', 'Yes. They work as brakes while they get longer.', 'Yes. They shorten to pull you down.'], a: 1 },
  p2: { mini: 'ex2', q: 'How does an order get from a nerve into a muscle?', opts: ['The nerve is wired straight in, so electricity flows across.', 'A chemical crosses a tiny gap between them.', 'Blood carries it over.'], a: 1 },
  p3: { mini: 'ex3', q: 'When a muscle shortens, what happens to the tiny ropes inside it?', opts: ['Each rope shrinks.', 'They slide past each other and keep their length.', 'They coil up like springs.'], a: 1 },
  p4: { mini: 'ex4', q: 'Which side of your heart has the thicker wall?', opts: ['The right side.', 'The left side.', 'They are the same.'], a: 1 },
  p5: { mini: 'ex5', q: 'Which fuel system is slowest to get going but can keep running for hours?', opts: ['Creatine phosphate.', 'Glycolysis.', 'Aerobic respiration.'], a: 2 },
  p6: { mini: 'ex6', q: 'Mid-set, your heart speeds up. What tells it to?', opts: ['The leg muscles.', 'The brain and nerves.', 'The lungs.'], a: 1 },
};

/* ---------- try this: guided steps on each slide, ticked off when you do them ---------- */
const TASKS = {
  squat: [{ t: 'Drag the slider all the way down to the bottom of the squat.', sel: '#depth', ev: 'input', min: 95 }, { t: 'Tap the glutes and read what they do on the way up.', sel: '[data-k=glutes]', ev: 'click' }, { t: 'Press “Do a rep” and watch which arrows are on a muscle getting longer.', sel: '#rep', ev: 'click' }],
  signal: [{ t: 'Press “Send the signal” and follow the dot.', sel: '#send', ev: 'click' }, { t: 'Tap “The gap” to see what crosses it.', sel: '[data-k=gap]', ev: 'click' }],
  sarc: [{ t: 'Switch calcium on and watch the ropes.', sel: '#ca', ev: 'click' }, { t: 'Now switch ATP off. What do the heads do?', sel: '#atp', ev: 'click' }, { t: 'Show only myosin, then only actin.', sel: '#hl', ev: 'click', all: 2 }],
  photo: [{ t: 'Tap “Nuclei” and find out why one fiber has so many.', sel: '#h1', ev: 'click' }],
  heart: [{ t: 'Visit all three stops: right side, lungs, left side.', sel: '#hc', ev: 'click', all: 3 }],
  blood: [{ t: 'Slide the effort up to all-out and watch the dots.', sel: '#eff', ev: 'input', min: 95 }, { t: 'Tap “Veins” to see how blood gets back up from your legs.', sel: '[data-k=veins]', ev: 'click' }],
  fuel: [{ t: 'Tap all three fuel systems.', sel: '#fc', ev: 'click', all: 3 }],
  systems: [{ t: 'Tap “Brain and nerves” and find the “Speed up” arrow.', sel: '#loop [data-k=nerves]', ev: 'click' }, { t: 'Tap “Muscles” and see what they hand back.', sel: '#loop [data-k=muscles]', ev: 'click' }],
};

quest({ id: 1, mini: MINI, quiz: QUIZ, predict: PREDICT, tasks: TASKS });
tally();
