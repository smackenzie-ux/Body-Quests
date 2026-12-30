// Sarah's figure from Quest 1 (side view, 6 feet 2, to the same scale: 8 units per inch), reusable in any quest.
// figureSvg(prefix) gives the drawing. setPose(root, prefix, pose) moves the joints and returns body landmarks.
const R = Math.PI / 180;
const INK=`<g transform="translate(0 22)" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17c-5 1-8-3-5-6 2-2 5 0 3 2M1 13C-6 8 7 1 0-6c-3-3-3-8 1-10" stroke="#2f5573" stroke-width="5.4"/><path d="M3 17c-5 1-8-3-5-6 2-2 5 0 3 2M1 13C-6 8 7 1 0-6c-3-3-3-8 1-10" stroke="#4f86a8" stroke-width="3.6"/><path d="M1-16c3-2 6-1 9 1l-7 2z" fill="#4f86a8" stroke="#2f5573" stroke-width=".9"/><path d="M-3-12q-6-3-8 1q5 0 7 3zM4 1q6-3 8 2q-5 0-7 3zM-3 7q-6 0-7 5q4-2 7-1zM-1-17q-2-5 2-7q0 4 2 6z" fill="#6fa8c8" stroke="#2f5573" stroke-width=".8"/><circle cx="3.2" cy="-14.6" r=".9" fill="#dbe9ef" stroke="none"/></g>`;
const armSvg=(p,n,extra='')=>{const k=n==='n'?'var(--skin)':'#e6b89f',e='stroke="#c98d78" stroke-width="1.2"';
 return `<g pointer-events="none"><g id="${p}${n}fore"><g transform="translate(0 80)scale(1.36 1.16)translate(0 -80)">
 <path d="M4 86Q11 92 11.500 106" fill="none" stroke="#c98d78" stroke-width="7" stroke-linecap="round"/><path d="M4 86Q11 92 11.500 106" fill="none" stroke="${k}" stroke-width="5.400" stroke-linecap="round"/>
 ${[[-5.6,119],[-1.9,124],[1.900,122],[5.300,116]].map(([x,y])=>`<path d="M${x} 100L${x*.9} ${y}" stroke="#c98d78" stroke-width="5.200" stroke-linecap="round"/><path d="M${x} 100L${x*.9} ${y}" stroke="${k}" stroke-width="3.900" stroke-linecap="round"/>`).join('')}
 <path d="M-5 78C-8 88-9 96-8 104Q0 108 7.500 103C8 94 7 87 5 78z" fill="${k}"/></g>
 <path d="M-11 0C-15 18-14 34-10.500 52C-8.500 64-7.500 74-7.500 84H7.500C7.500 72 10 60 13 44C16 28 15 12 11 0z" fill="${k}"/><path d="M-11 0C-15 18-14 34-10.500 52C-8.500 64-7.500 74-7.500 84M7.500 84C7.500 72 10 60 13 44C16 28 15 12 11 0" fill="none" ${e}/></g>
 <g id="${p}${n}up"><path d="M-17 4C-17-9-9-15 0-15C10-15 18-8 18 5C18 16 15 23 15.500 34C18 50 16 66 12 80C11 86 11 91 11 95A11 11 0 0 1-11 95C-11 88-12 80-14 68C-17 52-16 38-15.500 28C-16 20-17 12-17 4z" fill="${k}" ${e}/><path d="M14 27Q8 33 5 27M-9 98Q-3 102 3 99" fill="none" stroke="#c98d78" stroke-width="1.200" stroke-linecap="round" opacity=".7"/>${extra}</g></g>`};
export const figureSvg = p => `<ellipse class="gnd" cx="212" cy="409" rx="130" ry="8" fill="var(--line)"/>
${armSvg(p,'f')}
<path transform="translate(214 406)scale(1.2)translate(-200 -406)" d="M176 388q-6 18 4 18h72q6-12-14-15l-30-12z" fill="var(--ink)"/>
<g id="${p}shank"><path d="M-9 0C-16-30-27-60-17-100H17C16-60 10-30 9 0z" fill="var(--skin)"/>
 <g><path fill="none" d="M-10-22C-28-50-26-80-14-92C-2-84-2-50-10-22z"/></g></g>
<g id="${p}torso"><path d="M-26 6C-30-30-28-90-24-122Q0-138 24-122C29-90 24-30 26 6z" fill="var(--skin)"/><path d="M-26 6C-30-30-28-88-25-102Q-14-96-9-127H7Q11-98 25-98C28-70 26-30 26 6z" fill="var(--top)"/><path d="M-5-127Q-9-96-1-88Q8-92 3-127" fill="none" stroke="#b5e4e2" stroke-width="4"/>
 <g><path fill="none" d="M-25-4C-29-40-27-90-23-116Q-12-116-13-90L-14-4z"/></g>
 <g><path fill="none" d="M6-4C3-30 5-55 8-74Q22-76 25-66C25-40 24-20 24-4Q14 2 6-4z"/></g></g>
<g id="${p}arT" pointer-events="none"></g>
<g id="${p}thigh"><path d="M-15 6C-20-30-29-70-27-105A27 27 0 0 1 27-105C30-70 21-30 17 6A17 17 0 0 1-15 6z" fill="var(--skin)"/><path d="M-24-46Q0-40 24-46C28-70 29-90 27-105A27 27 0 0 0-27-105C-28-84-27-64-24-46z" fill="var(--shorts)"/>
 <g><path fill="none" d="M-13-6C-22-35-28-65-22-92Q-8-96-7-76C-6-50-8-20-13-6z"/></g>
 <g><path fill="none" d="M13-2C24-35 32-70 23-103Q4-108 2-84C0-50 4-18 13-2z"/></g></g>
<g id="${p}hip"><g><path fill="none" d="M-4-24C-30-34-46-14-38 10C-32 28-14 30-6 20C4 6 6-14-4-24z"/></g></g>
<g id="${p}arL" pointer-events="none"></g>${armSvg(p,'n',INK)}
<g id="${p}head"><path d="M-24 14C-15 9-13 0-14-10L-15-34H14L13-12C12 0 15 8 23 14Q0 24-24 14z" fill="var(--skin)"/><path d="M13-15Q11-4 15 5" fill="none" stroke="#c98d78" stroke-width="1.2" stroke-linecap="round" opacity=".6"/><g transform="translate(-1 -17)scale(1.28)">
<path d="M-6-51C16-54 26-44 25-33L31-22Q31-18 26-18L26-9Q25 2 13 3Q-3 3-13-8C-26-22-24-48-6-51z" fill="var(--skin)"/><circle cx="12" cy="-15" r="4.5" fill="#ec9c93" opacity=".45"/>
<path d="M11-46C6-38 7-31 2-30Q-1-18-7-11Q-14-6-19-14C-30-34-20-54 2-54z" fill="#d6c49a"/>
<ellipse cx="-3" cy="-21" rx="4.4" ry="6.4" fill="var(--skin)" stroke="#c98d78" stroke-width="1.4"/>
<path d="M-23-33C-31-44-25-58-14-59L-18-66L-6-63L-4-71L4-64L13-70L14-62C27-61 33-49 28-32L24-41L22-30L17-41L13-33L8-42C0-43-8-41-13-32L-16-37L-19-28z" fill="#f6edd2"/>
<g fill="none" stroke-width="3" stroke-linecap="round"><path d="M4-60Q21-57 25-42" stroke="#a98bd0"/><path d="M-3-58Q12-54 16-42" stroke="#c7aee3"/><path d="M-15-55Q-3-57 6-46" stroke="#e5b7d2"/><path d="M-20-47Q-15-50-10-44" stroke="#d9c89d" stroke-width="2"/></g>
<path d="M14-31q4-3 8-1" stroke="#a98a63" stroke-width="1.8" fill="none" stroke-linecap="round"/><ellipse cx="19" cy="-25.500" rx="3" ry="2.600" fill="#fff"/><circle cx="19.800" cy="-25.500" r="2" fill="#5f8296"/><circle cx="20" cy="-25.500" r=".9" fill="#1d1420"/>
<path d="M14-11Q20-9 26-12Q24-3 14-11z" fill="#fff" stroke="#b9505c" stroke-width="1.500" stroke-linejoin="round"/></g></g><g id="${p}lab"></g>`;

const pt = (o, a, x, y) => [o[0] + x * Math.cos(a * R) - y * Math.sin(a * R), o[1] + x * Math.sin(a * R) + y * Math.cos(a * R)];
export const STAND = { s: 2, t: 2, l: 2, a1: 5, a2: -7 };
// pose: s = shin tilt, t = thigh tilt, l = trunk lean, a1 = upper arm swing, a2 = forearm angle (degrees). lie = lying on the back.
export function setPose(root, p, P) {
  const { s, t, l, a1, a2 } = P, an = [214, 384], kn = pt(an, s, 0, -134), hi = pt(kn, -t, 0, -166), sh = pt(hi, l, 0, -174);
  const put = (id, o, a, k = 1, w = 1) => root.querySelector('#' + p + id).setAttribute('transform', `translate(${o})rotate(${a})scale(${w} ${k})`);
  put('shank', an, s, 1.34, 1.12); put('thigh', kn, -t, 1.581, 1.14); put('torso', hi, l, 1.39, 1.16); put('hip', hi, (l - t) / 2, 1.18, 1.08);
  let hand, elbow, fore;
  for (const [n, x, b] of [['n', 0, 0], ['f', 7, P.far ?? -4]]) {
    const q = pt(sh, l, 0, 12), S = [q[0] + x, q[1]], E = pt(S, a1 + b, 0, 110);
    put(n + 'up', S, a1 + b, 1.17); put(n + 'fore', E, a2 + b, 1.15);
    if (n === 'n') { elbow = E; hand = pt(E, a2, 2, 132); fore = pt(E, a2, 2, 62); }
  }
  const ho = pt(sh, l, 2, -10); put('head', ho, l * .35);
  return {
    foot: [232, 398], ankle: an, calf: pt(an, s, -8, -80), knee: kn, thigh: pt(kn, -t, 8, -90), hip: pt(hi, (l - t) / 2, -14, 0),
    belly: pt(hi, l, 8, -50), back: pt(hi, l, -20, -70), chest: pt(hi, l, 6, -125), shoulder: pt(sh, l, 0, 14), neck: pt(sh, l, 2, -12),
    head: pt(ho, l * .35, 0, -62), face: pt(ho, l * .35, 22, -40), elbow, hand, forearm: fore, arm: pt(pt(sh, l, 0, 12), a1, 0, 60),
  };
}
