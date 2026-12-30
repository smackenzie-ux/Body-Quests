// Quest 7: a sudden scare. The two waves of the stress response.
import { lesson } from './lesson.js';
import { QUIZ } from './quest-7-quiz.js';

const pct = y => `${Math.round(y)}%`;

lesson({
  id: 7, unit: 'Unit 3: Control', title: 'A sudden scare',
  intro: [
    'You step off the curb and a car horn blares right behind you. Before you have worked out what happened, your heart is pounding, your eyes are wide and your legs are ready to jump.',
    'This quest follows the body’s alarm system. It comes in two waves: a fast one carried by nerves, and a slow one carried by a chain of hormones. Then it has to be switched off again.',
  ],
  topics: [
    { goal: 'how the fast alarm travels, and where adrenaline comes from', title: 'The fast wave',
      predict: { q: 'Your heart is pounding within a second or two of the horn. What carried the message that fast?', opts: ['A hormone released by the heart.', 'Nerves.', 'Cortisol.'], a: 1 },
      body: [
        'Your brain flags the horn as a threat and alerts the <b>hypothalamus</b>, which you have met as the thermostat and the water monitor. This time it switches on the <b>sympathetic nervous system</b>: the “fight or flight” half of the automatic (autonomic) nervous system.',
        'Sympathetic nerves run from the spinal cord to the heart, lungs, eyes, gut, skin and blood vessels, so the message arrives in a second or two. One branch goes to the middle of each <b>adrenal gland</b>, the <b>adrenal medulla</b>. It releases <b>epinephrine</b> (also called adrenaline) and a little norepinephrine into the blood, which reinforces the nerves and keeps the effect going for a few minutes.',
      ],
      visuals: [{ type: 'flow', play: 'Sound the horn', ask: 3, caption: 'Notice that the first wave is all nerves until the last step. Hormones only join in at the adrenal gland.',
        steps: [
          { name: 'The brain detects a threat', text: 'Your ears deliver the sound, and within a fraction of a second the brain’s threat circuits flag it as danger.' },
          { name: 'The hypothalamus sounds the alarm', text: 'It activates the sympathetic nervous system through the brainstem and spinal cord.' },
          { name: 'Sympathetic nerves fire', text: 'Signals run directly to the heart, airways, pupils, gut and blood vessels.' },
          { name: 'The adrenal medulla responds', text: 'Its cells are modified nerve cells. When the sympathetic nerves reach them, they release epinephrine straight into the blood.' },
          { name: 'Epinephrine spreads', text: 'Carried in the blood, it reaches every organ within seconds and holds the body on alert for a few minutes.' },
        ] }],
      mini: { id: 'q7a', type: 'order', kind: 'Put it in order', title: 'The fast alarm', shuf: [2, 4, 1, 0, 3],
        steps: [
          ['The brain flags the horn as a threat', 'A danger is detected'],
          ['The hypothalamus activates the sympathetic system', 'The fight-or-flight side is switched on'],
          ['Sympathetic nerves reach the organs and the adrenal medulla', 'Signals travel out along nerves'],
          ['The adrenal medulla releases epinephrine', 'Adrenaline is poured into the blood'],
          ['Epinephrine holds the body on alert for minutes', 'The hormone keeps the response going'],
        ],
        hint: 'Brain first, then nerves, then the gland, then the hormone.',
        why: 'Threat, hypothalamus, sympathetic nerves, adrenal medulla, epinephrine. Nerves start it and the hormone sustains it.',
        explain: { q: 'Why does the body use both nerves and a hormone for the same alarm?', a: 'Nerves are fast and precise but only reach the organs they are wired to, and their effect stops when they stop firing. A hormone in the blood is slower by a few seconds but reaches every cell and lasts for minutes. Together they give a response that is both instant and sustained.' } } },

    { goal: 'what fight or flight turns up, and what it turns down', title: 'Ready to act',
      predict: { q: 'In the first seconds after the scare, what happens to your digestion?', opts: ['It speeds up to supply energy.', 'It slows down.', 'Nothing changes.'], a: 1 },
      body: [
        'Fight or flight prepares you for hard physical effort. Your heart beats faster and harder. Your airways widen. Your pupils widen. Your liver breaks down glycogen and releases glucose, so fuel is on hand.',
        'Whatever can wait is turned down. Blood vessels to the gut and skin narrow, steering blood toward your skeletal muscles. Digestion slows. Your mouth goes dry.',
      ],
      more: ['When the danger has passed, the other half of the automatic nervous system takes over. The <b>parasympathetic nervous system</b>, the “rest and digest” side, slows the heart and restarts digestion.'],
      visuals: [{ type: 'dial', min: 0, max: 600, step: 10, caption: 'Notice that heart rate jumps at once but glucose and digestion change more slowly, and all of them take minutes to settle. The curves show the typical pattern, not measurements.',
        label: x => `Time since the horn: ${x < 60 ? x + ' seconds' : Math.floor(x / 60) + ' min ' + String(x % 60).padStart(2, '0') + ' s'}`,
        task: 'Drag the slider from the horn to ten minutes later and watch each line respond and recover.',
        bars: [
          { name: 'Epinephrine in the blood', max: 100, pts: [[0, 5], [20, 100], [120, 60], [360, 15], [600, 5]], fmt: pct, color: 'var(--gold)' },
          { name: 'Heart rate above resting', max: 100, pts: [[0, 0], [10, 90], [30, 100], [180, 45], [420, 10], [600, 0]], fmt: pct, color: 'var(--mus)' },
          { name: 'Extra glucose released by the liver', max: 100, pts: [[0, 0], [30, 30], [120, 100], [360, 40], [600, 10]], fmt: pct, color: 'var(--blue)' },
          { name: 'Digestion', max: 100, pts: [[0, 100], [30, 30], [180, 25], [420, 70], [600, 95]], fmt: pct, color: 'var(--acc)' },
        ],
        notes: [
          { to: 30, h: 'The alarm', p: 'Sympathetic nerves have already reached the heart, and epinephrine is flooding in behind them.' },
          { to: 180, h: 'On alert', p: 'Fuel is in the blood, blood is in the muscles and digestion is on hold. You are ready to run.' },
          { to: 600, h: 'Standing down', p: 'No threat arrives. Epinephrine is cleared, the parasympathetic side slows your heart, and digestion restarts.' },
        ] }],
      mini: { id: 'q7b', type: 'sort', kind: 'Sort it', title: 'Turned up or turned down?', bins: ['Turned up', 'Turned down'],
        cards: [
          [['Heart rate', 'The force of each heartbeat', 'How much blood the heart pumps each minute'], 0],
          [['Digestion', 'Movement of food through the gut', 'Release of saliva'], 1],
          [['Width of the airways', 'How much air you can move in a breath', 'Breathing rate'], 0],
          [['Blood flow to the skin', 'Blood flow to the stomach and intestines', 'Blood supply to the gut'], 1],
          [['Glucose released by the liver', 'Blood flow to the skeletal muscles', 'Width of the pupils'], 0],
        ],
        hint: 'Ask whether it would help you run or fight in the next thirty seconds. If not, it is turned down.',
        why: 'Heart, lungs, pupils, fuel and muscle blood flow go up. Digestion and blood flow to gut and skin go down.',
        explain: { q: 'Why does your mouth go dry and your stomach feel “knotted” when you are frightened?', a: 'Fight or flight turns down digestion because it is not needed in an emergency. Saliva release drops, the gut’s movements slow, and blood is steered away from the stomach and intestines toward the muscles.' } } },

    { goal: 'how cortisol is released and how it shuts itself off', title: 'The slow wave',
      predict: { q: 'Minutes after the scare a second stress hormone, cortisol, is rising. What told the adrenal glands to make it?', opts: ['A nerve from the spinal cord.', 'A hormone from the pituitary gland.', 'The epinephrine itself.'], a: 1 },
      body: [
        'While the fast wave is under way, the hypothalamus starts a second, slower chain made entirely of hormones. It releases a hormone called CRH into a private set of blood vessels leading to the <b>anterior pituitary</b>. The pituitary answers by releasing <b>ACTH</b> into the general circulation. ACTH reaches the outer layer of the adrenal glands, the <b>adrenal cortex</b>, which releases <b>cortisol</b>.',
        'Cortisol takes minutes to rise. Its job is to keep fuel available for a challenge that lasts: it promotes the breakdown of glycogen, fat and protein, raising glucose in the blood. It also turns down the immune system’s inflammatory response.',
      ],
      more: ['Cortisol is its own off-switch. As it rises, it signals the hypothalamus and pituitary to release less CRH and ACTH. That is negative feedback again. When stress continues for weeks, though, cortisol stays high, and its effects on protein breakdown and immunity start to cost you.'],
      visuals: [
        { type: 'tour', img: 'img/adrenal.jpg', w: 1000, h: 287, alt: 'Drawing of an adrenal gland sitting on top of a kidney, beside a microscope image of the gland in layers: three layers of cortex on the outside and the medulla in the center, each labeled with the hormones it releases',
          caption: 'Notice that one small gland has two parts with two different bosses: the cortex takes orders by hormone, and the medulla by nerve.', credit: 'Illustration and micrograph: OpenStax Anatomy and Physiology, CC BY 3.0, with numbers added.',
          stops: [
            { x: 9, y: 48, name: 'Adrenal gland', text: 'One sits like a cap on top of each kidney. “Ad-renal” means “beside the kidney”.' },
            { x: 40, y: 38, name: 'Cortex', text: 'The outer layers. The thick middle layer makes cortisol when ACTH arrives from the pituitary. The outermost layer makes aldosterone, the salt-saving hormone from Quest 6.' },
            { x: 40, y: 85, name: 'Medulla', text: 'The center. Its cells are modified nerve cells that release epinephrine when sympathetic nerves fire.' },
          ] },
        { type: 'loop', name: 'Cortisol in the blood', set: 'the usual daytime level', caption: 'Notice that the rise in cortisol is the very thing that turns the signal down.',
          pushes: [{ btn: 'Have a stressful afternoon', dir: 1, parts: ['The hypothalamus and pituitary detect the high cortisol.', 'They release less CRH and less ACTH.', 'The adrenal cortex makes less cortisol.', 'Cortisol falls back to its usual level.'] }] },
      ],
      mini: { id: 'q7c', type: 'fill', kind: 'Fill in the notes', title: 'The cortisol chain', extra: ['medulla', 'insulin'],
        texts: [
          'The slow wave starts in the [hypothalamus]. It signals the anterior [pituitary], which releases [ACTH] into the blood. ACTH acts on the adrenal [cortex], which releases [cortisol].',
          'The stress hormone that rises over minutes is [cortisol]. It is made in the adrenal [cortex] when [ACTH] arrives. ACTH comes from the [pituitary], which takes its orders from the [hypothalamus].',
          'High cortisol feeds back on the [hypothalamus] and the [pituitary], so less [ACTH] is released. With less of that signal, the adrenal [cortex] makes less [cortisol].',
        ],
        hint: 'Brain region, gland beneath it, its messenger hormone, the outer layer of the adrenal gland, and the final hormone.',
        why: 'Hypothalamus, pituitary, ACTH, adrenal cortex, cortisol. And cortisol feeds back to quiet the first two.',
        explain: { q: 'Why is long-lasting stress harder on the body than a sudden scare?', a: 'A scare is over in minutes: epinephrine is cleared and cortisol shuts itself off by negative feedback. When stress continues, cortisol stays high. It keeps breaking down protein and fat to raise blood glucose, and it keeps the immune system turned down.' } } },
  ],
  flashbacks: [
    { after: 2, mini: { id: 'q7f1', type: 'mcq', kind: 'Flashback to Unit 2', title: 'Still got it?',
      v: [
        { q: 'Which hormone makes the kidneys take back more water?', opts: ['ADH', 'Insulin', 'Renin'], a: 0 },
        { q: 'Which hormone lowers blood glucose after a meal?', opts: ['Glucagon', 'Insulin', 'Aldosterone'], a: 1 },
        { q: 'Which organ releases glucose from glycogen between meals?', opts: ['The pancreas', 'The kidney', 'The liver'], a: 2 },
      ],
      hint: 'A water-saving hormone, a storing hormone, and the glucose bank.',
      why: 'ADH saves water, insulin stores glucose, and the liver releases it. In a scare, epinephrine also makes the liver release glucose.' } },
  ],
  systems: {
    title: 'One scare, six partners', predict: { q: 'Which gland releases both epinephrine and cortisol?', opts: ['The pituitary.', 'The adrenal gland.', 'The pancreas.'], a: 1 },
    body: ['The brain decides there is a threat. From there the message travels two ways, by nerve and by blood, and nearly every organ responds.'],
    caption: 'Notice the two routes from the brain to the adrenal glands: a nerve to the medulla, and a hormone to the cortex.',
    nodes: [
      { name: 'Brain', text: 'Detects the threat. The hypothalamus launches both waves and later responds to cortisol’s feedback.' },
      { name: 'Sympathetic nerves', text: 'Carry the fast alarm to the organs and to the adrenal medulla.' },
      { name: 'Pituitary', text: 'Releases ACTH when the hypothalamus signals it, and less when cortisol is high.' },
      { name: 'Adrenal glands', text: 'The medulla releases epinephrine. The cortex releases cortisol.' },
      { name: 'Heart and lungs', text: 'The heart beats faster and harder and the airways widen, to move more oxygen.' },
      { name: 'Liver and gut', text: 'The liver releases glucose. The gut is turned down and loses some of its blood supply.' },
    ],
    links: [[0, 1, 'the fast alarm'], [0, 2, 'CRH'], [1, 3, 'a nerve signal to the medulla'], [2, 3, 'ACTH to the cortex'], [3, 4, 'epinephrine: faster, wider'], [3, 5, 'epinephrine and cortisol: release fuel'], [3, 0, 'cortisol: enough now']],
    mini: { id: 'q7s', type: 'sort', kind: 'Sort it', title: 'Fast wave or slow wave?', bins: ['Fast wave', 'Slow wave'],
      cards: [
        [['Carried by sympathetic nerves', 'Arrives within a second or two', 'Uses the adrenal medulla'], 0],
        [['Carried by ACTH in the blood', 'Takes minutes to build', 'Uses the adrenal cortex'], 1],
        [['Its hormone is epinephrine', 'Makes your heart pound at once', 'Widens your pupils'], 0],
        [['Its hormone is cortisol', 'Keeps fuel available for a long challenge', 'Turns down inflammation'], 1],
        [['Fades within minutes', 'Is called fight or flight', 'Dries your mouth'], 0],
        [['Shuts itself off by feedback on the pituitary', 'Runs hypothalamus, pituitary, adrenal', 'Becomes a problem if it stays high for weeks'], 1],
      ],
      hint: 'Nerves, the medulla and epinephrine are fast. The pituitary, the cortex and cortisol are slow.',
      why: 'The fast wave is nerves and epinephrine from the medulla. The slow wave is ACTH and cortisol from the cortex.',
      explain: { q: 'In your own words, describe both waves of the response to the car horn.', a: 'First, the hypothalamus switches on the sympathetic nervous system. Nerves speed the heart, widen the airways and pupils, and trigger the adrenal medulla to release epinephrine, which sustains the effect and releases glucose. Second, the hypothalamus signals the pituitary to release ACTH, and the adrenal cortex releases cortisol over the next minutes to keep fuel available. Cortisol then feeds back to shut the chain off, and the parasympathetic system calms the organs.' } },
  },
  recap: { id: 'q7r', type: 'order', kind: 'Recap · put it in order', title: 'The story of the scare', shuf: [3, 1, 4, 0, 2],
    steps: [
      ['Sympathetic nerves fire and the heart pounds', 'The fast alarm reaches the organs'],
      ['The adrenal medulla releases epinephrine', 'Adrenaline floods the blood'],
      ['The pituitary releases ACTH', 'The slow hormone chain gets going'],
      ['The adrenal cortex releases cortisol', 'The long-lasting stress hormone rises'],
      ['Cortisol feeds back and the body stands down', 'The alarm is switched off'],
    ],
    hint: 'Nerves, then adrenaline, then the pituitary’s messenger, then cortisol, then the off-switch.',
    why: 'The fast wave comes first and fades. The slow wave builds over minutes and then shuts itself off.' },
  quiz: QUIZ,
  credits: 'Adrenal gland illustration and micrograph: OpenStax Anatomy and Physiology, <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>, with numbers added.',
});
