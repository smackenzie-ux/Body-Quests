// Quest 8: a night's sleep. The body clock, sleep pressure and the stages of sleep.
import { lesson } from './lesson.js';
import { QUIZ } from './quest-8-quiz.js';

const pct = y => `${Math.round(y)}%`;
const clock = x => { const h = (7 + x) % 24; return `${h % 12 === 0 ? 12 : h % 12} ${h < 12 ? 'AM' : 'PM'}`; };

lesson({
  id: 8, unit: 'Unit 3: Control', title: 'A night’s sleep',
  intro: [
    'It is late evening. Your eyelids are heavy, your thoughts are slowing down, and in a few minutes you will lose consciousness for about eight hours. Your brain will stay busy the whole time.',
    'This quest follows one night: the two forces that push you into sleep, the stages you cycle through, and the work your body gets done while you are out.',
  ],
  you: {"title": "You, asleep", "lie": true, "body": ["The person in this quest is you, in bed for the night. You look switched off, but your brain is cycling through stages and your body is doing repair work."], "caption": "Notice how much is going on in a body that is lying still. The figure is drawn to scale for your height. The numbered spots show roughly where each part sits.", "stops": [{"at": "head", "name": "Brain", "text": "It cycles through light sleep, deep sleep and REM sleep several times a night.", "dx": -12, "dy": 2}, {"at": "face", "name": "Eyes", "text": "In REM sleep they dart about under your eyelids, which is where the stage gets its name.", "dx": 8, "dy": -18}, {"at": "neck", "name": "Pituitary and pineal glands", "text": "Deep in your head, the pineal gland releases melatonin in the dark and the pituitary releases growth hormone in deep sleep.", "dx": 26, "dy": 22}, {"at": "chest", "name": "Heart and lungs", "text": "Your heart rate and breathing slow in deep sleep and become irregular in REM."}, {"at": "thigh", "name": "Muscles", "text": "In REM sleep most of your skeletal muscles are switched off, so you do not act out your dreams."}]},
  topics: [
    { goal: 'the two forces that decide when you feel sleepy', title: 'Why you get sleepy',
      predict: { q: 'What tells your brain that night has come?', opts: ['Your muscles getting tired.', 'Light fading, as detected by your eyes.', 'Your stomach emptying.'], a: 1 },
      body: [
        'Two separate systems push you toward sleep. The first is your <b>body clock</b>. A small cluster of cells in the hypothalamus, the <b>suprachiasmatic nucleus</b> (SCN), keeps a rhythm of about 24 hours, called a <b>circadian rhythm</b>. Light reaching your eyes resets it every day.',
        'As evening light fades, the clock lets the <b>pineal gland</b>, deep in the brain, release <b>melatonin</b>. Melatonin in the blood brings on drowsiness. Morning light shuts it off. The second system is <b>sleep pressure</b>. The longer you are awake, the more of a chemical called <b>adenosine</b> builds up in your brain, and adenosine quiets the cells that keep you awake. Sleep clears it.',
      ],
      more: ['You fall asleep most easily when the two line up: high sleep pressure and a clock that says “night”. Jet lag is what it feels like when they disagree.'],
      visuals: [{ type: 'dial', min: 0, max: 24, caption: 'Notice that sleep pressure climbs all day and empties overnight, while melatonin follows the clock and the light. The curves show the typical pattern, not measurements.',
        label: x => `Time of day: ${clock(x)}`,
        task: 'Drag the slider through a full day, from 7 AM around to the next morning.',
        bars: [
          { name: 'Daylight', max: 100, pts: [[0, 60], [5, 100], [10, 70], [13, 10], [15, 0], [22, 0], [24, 60]], fmt: pct, color: 'var(--gold)' },
          { name: 'Sleep pressure (adenosine)', max: 100, pts: [[0, 5], [16, 100], [20, 45], [24, 5]], fmt: pct, color: 'var(--mus)' },
          { name: 'Melatonin', max: 100, pts: [[0, 15], [1, 0], [13, 0], [15, 40], [20, 100], [23, 50], [24, 15]], fmt: pct, color: 'var(--blue)' },
        ],
        notes: [
          { to: 12, h: 'Daytime', p: 'Light keeps melatonin off. Sleep pressure is building steadily, but the clock is holding you awake.' },
          { to: 16, h: 'Evening', p: 'The light fades, melatonin starts to rise, and sleep pressure is near its peak. Both systems now say “sleep”.' },
          { to: 23, h: 'Asleep', p: 'Melatonin is high. Sleep pressure drains away hour by hour.' },
          { to: 24, h: 'Morning', p: 'Light shuts melatonin off, sleep pressure is low, and you wake.' },
        ] }],
      mini: { id: 'q8a', type: 'sort', kind: 'Sort it', title: 'Clock or pressure?', bins: ['Body clock', 'Sleep pressure'],
        cards: [
          [['Is reset by light', 'Runs on a cycle of about 24 hours', 'Is kept by the suprachiasmatic nucleus'], 0],
          [['Builds up the longer you are awake', 'Is carried by adenosine', 'Is higher after 18 hours awake than after 2'], 1],
          [['Controls the release of melatonin', 'Is thrown off by flying across time zones', 'Sits in the hypothalamus'], 0],
          [['Is cleared by sleeping', 'Is low when you wake after a full night', 'Falls during a nap'], 1],
          [['Makes you drowsy at night even if you slept late', 'Uses the pineal gland', 'Follows the sun'], 0],
        ],
        hint: 'The clock follows light and time of day. Pressure follows how long you have been awake.',
        why: 'The clock is the SCN, light and melatonin. Pressure is adenosine, building while awake and clearing in sleep.',
        explain: { q: 'Why can it be hard to fall asleep at 9 PM after an afternoon nap, even though it is dark?', a: 'Falling asleep is easiest when both systems agree. The dark and the clock are saying “night”, and melatonin is rising, but the nap cleared some adenosine, so sleep pressure is lower than usual.' } } },

    { goal: 'the stages of sleep and how they cycle', title: 'Cycles through the night',
      predict: { q: 'Is sleep one steady state from bedtime to morning?', opts: ['Yes, once you are asleep you stay at the same depth.', 'No, you cycle through different stages several times.', 'No, it gets steadily deeper until morning.'], a: 1 },
      body: [
        'Sleep has two kinds. <b>Non-REM</b> sleep comes in three stages, from light to deep: <b>N1</b>, <b>N2</b> and <b>N3</b>. Then comes <b>REM</b> sleep, named for the rapid eye movements that go with it.',
        'You move through them in a <b>cycle</b> that lasts about 90 to 110 minutes, and you complete four to six cycles a night. The cycles are not identical. Deep N3 sleep fills the early ones. Toward morning, the REM periods get longer.',
      ],
      more: ['Over a whole night, about 5 percent of sleep is N1, 45 percent is N2, 25 percent is N3 and 25 percent is REM. These are typical figures for a healthy adult. N2 can be as much as 55 percent and REM as little as 20.'],
      visuals: [{ type: 'flow', play: 'Fall asleep', ask: 3, ms: 1300, caption: 'Notice that REM comes at the end of the cycle, and that the brain in REM looks almost awake.',
        steps: [
          { name: 'Awake, eyes closed', text: 'Melatonin and sleep pressure are both high. You drift.' },
          { name: 'N1: light sleep', text: 'A few minutes long. Brain waves slow, muscles still have tone, and you are easily woken.' },
          { name: 'N2: settled sleep', text: 'Heart rate and body temperature drop. Bursts of brain activity called sleep spindles appear, which are linked to storing memories. This is the largest share of the night.' },
          { name: 'N3: deep sleep', text: 'Slow, large brain waves. You are very hard to wake. The body repairs and builds tissue.' },
          { name: 'REM sleep', text: 'The brain becomes active again and you dream. Your eyes dart about, but the rest of your skeletal muscles are paralyzed.' },
          { name: 'Around again', text: 'After about 90 minutes the cycle restarts. Later cycles have less N3 and more REM.' },
        ] }],
      mini: { id: 'q8b', type: 'num', kind: 'Work it out', title: 'Minutes in each stage', tol: 0.02,
        lead: '<div class="worked"><p class="kick">Worked example</p><p>Eight hours of sleep is 480 minutes. About 25 percent of sleep is REM. 25 percent of 480 is 480 × 0.25 = <b>120 minutes</b> of REM. Now your turn.</p></div>',
        v: [
          { q: 'You sleep 480 minutes. About 45 percent is stage N2. How many minutes is that?', a: 216, unit: 'minutes' },
          { q: 'You sleep 400 minutes. About 25 percent is deep N3 sleep. How many minutes is that?', a: 100, unit: 'minutes' },
          { q: 'You sleep 480 minutes. About 5 percent is stage N1. How many minutes is that?', a: 24, unit: 'minutes' },
        ],
        hint: 'Turn the percent into a decimal (45 percent is 0.45) and multiply by the minutes slept.',
        why: 'N2 takes up the most time. Deep sleep and REM get about a quarter each, and N1 only a few minutes.',
        explain: { q: 'If you cut a night short by waking two hours early, which kind of sleep do you lose most of, and why?', a: 'Mostly REM. Deep N3 sleep is concentrated in the early cycles, and REM periods get longer toward morning. Cutting off the end of the night removes the cycles that hold the most REM.' } } },

    { goal: 'what your body and brain get done while you sleep', title: 'The night shift',
      predict: { q: 'During REM sleep, when you dream, what are most of your skeletal muscles doing?', opts: ['Acting out the dream in small movements.', 'Nothing. They are paralyzed.', 'Contracting to keep you warm.'], a: 1 },
      body: [
        'Each stage has its own character. In <b>N2</b>, heart rate and temperature fall, and sleep spindles help move the day’s learning into long-term memory. In <b>N3</b>, the body does its heavy maintenance: repairing and regrowing tissue, building bone and muscle, and strengthening the immune system.',
        'In <b>REM</b>, the brain’s activity looks much like waking, and this is when vivid dreams happen. To keep you from acting them out, the skeletal muscles are switched off. Only the eye muscles and the diaphragm, which you need for breathing, keep working.',
      ],
      more: ['This is why the quests end with “come back tomorrow”. A night’s sleep between learning something and reviewing it is part of how it sticks.'],
      visuals: [{ type: 'tour', img: 'img/pituitary.jpg', w: 1000, h: 581, alt: 'Line drawing of a head in side view with the brain shown, and an enlarged view of the base of the brain where the hypothalamus sits above the two-lobed pituitary gland',
        caption: 'Notice how small the control region is. The clock and the hormone center sit within a couple of centimeters of each other.', credit: 'Illustration: OpenStax Anatomy and Physiology, CC BY 3.0, with numbers added.',
        stops: [
          { x: 16, y: 31, name: 'Where this is', text: 'The small box shows where the enlarged view comes from: the base of the brain, behind the eyes.' },
          { x: 60, y: 65, name: 'Hypothalamus', text: 'Home of the body clock, the suprachiasmatic nucleus, which sits just above where the nerves from the eyes cross. It also holds the cells that adenosine acts on.' },
          { x: 55, y: 79, name: 'Pituitary gland', text: 'Hangs just below the hypothalamus. Among other hormones it releases growth hormone, which speeds up the building of protein in muscle and bone.' },
        ] }],
      mini: { id: 'q8c', type: 'sort', kind: 'Sort it', title: 'Which stage?', bins: ['N2', 'N3 (deep)', 'REM'],
        cards: [
          [['Sleep spindles appear', 'Takes up the largest share of the night', 'Heart rate and temperature drop'], 0],
          [['Hardest stage to wake from', 'Slow, large brain waves', 'Tissue is repaired and built'], 1],
          [['Vivid dreaming', 'Skeletal muscles are paralyzed', 'Brain activity looks like waking'], 2],
          [['Most of it comes early in the night', 'Sleepwalking happens here', 'The deepest non-REM stage'], 1],
          [['Gets longer toward morning', 'The eyes dart about', 'Only the eye muscles and diaphragm keep working'], 2],
        ],
        hint: 'Spindles and the biggest share: N2. Deep and repairing: N3. Dreams and paralysis: REM.',
        why: 'N2 is the settled bulk of the night, N3 is deep repair, and REM is dreaming with the muscles switched off.',
        explain: { q: 'Why is it useful that your muscles are paralyzed during REM sleep?', a: 'The brain is highly active in REM and is generating vivid dreams, including dream movements. Switching off the skeletal muscles keeps the body from acting those movements out. The diaphragm keeps working so breathing continues.' } } },
  ],
  flashbacks: [
    { after: 2, mini: { id: 'q8f1', type: 'mcq', kind: 'Flashback to Quests 6 and 7', title: 'Still got it?',
      v: [
        { q: 'Which part of the adrenal gland releases cortisol?', opts: ['The cortex', 'The medulla', 'Neither'], a: 0 },
        { q: 'Which system calms the body after a scare?', opts: ['The sympathetic', 'The parasympathetic', 'The digestive'], a: 1 },
        { q: 'What does aldosterone make the kidneys keep?', opts: ['Glucose', 'Urea', 'Sodium'], a: 2 },
      ],
      hint: 'The slow stress hormone’s source, the “rest and digest” side, and the salt-saving hormone.',
      why: 'The cortex makes cortisol, the parasympathetic system calms you, and aldosterone saves sodium.' } },
  ],
  systems: {
    title: 'One night, six partners', predict: { q: 'Which gland releases melatonin?', opts: ['The pituitary.', 'The pineal.', 'The adrenal.'], a: 1 },
    body: ['Sleep is run from the brain, but it reaches everywhere. The eyes supply the timing signal, and muscles, heart and immune system all change what they are doing.'],
    caption: 'Notice that the signal starts outside the body, with light.',
    nodes: [
      { name: 'Eyes', text: 'Report the level of light to the body clock. This is separate from seeing.' },
      { name: 'Brain clock', text: 'The suprachiasmatic nucleus in the hypothalamus keeps the 24-hour rhythm and passes the time of day to the rest of the body.' },
      { name: 'Pineal gland', text: 'Releases melatonin in the dark, on the clock’s signal.' },
      { name: 'Muscles', text: 'Keep their tone in light sleep, are repaired and built in deep sleep, and are paralyzed in REM.' },
      { name: 'Heart and lungs', text: 'Heart rate drops in non-REM sleep. In REM, pulse and breathing become irregular.' },
      { name: 'Immune system', text: 'Is strengthened during deep sleep.' },
    ],
    links: [[0, 1, 'how light it is'], [1, 2, 'it is dark: release melatonin'], [2, 1, 'melatonin: time to sleep'], [1, 3, 'tone, repair, or paralysis, by stage'], [1, 4, 'slow down'], [1, 5, 'deep sleep: strengthen']],
    mini: { id: 'q8s', type: 'sort', kind: 'Sort it', title: 'Who does what?', bins: ['Eyes', 'Brain clock', 'Pineal gland'],
      cards: [
        [['Detect that the light is fading', 'Send the signal that resets the clock', 'Are why a bright screen at night can delay sleep'], 0],
        [['Keeps a rhythm of about 24 hours', 'Is the suprachiasmatic nucleus', 'Sits in the hypothalamus'], 1],
        [['Releases melatonin', 'Is active in the dark', 'Is shut down by light'], 2],
        [['Tells the pineal gland when it is night', 'Is out of step with the sun during jet lag', 'Sets the daily timing of sleep'], 1],
      ],
      hint: 'One senses light, one keeps time, one releases the hormone.',
      why: 'The eyes report light, the clock keeps time, and the pineal gland releases melatonin.',
      explain: { q: 'In your own words, describe one night from drowsiness to waking.', a: 'As light fades, the body clock lets the pineal gland release melatonin, and adenosine has built up all day, so you become drowsy. You fall into light sleep, then N2, then deep N3 sleep, where tissue is repaired, and then REM, where you dream with your muscles paralyzed. That cycle repeats about every 90 minutes, with less deep sleep and more REM each time. Adenosine is cleared through the night. In the morning light shuts melatonin off, and you wake.' } },
  },
  recap: { id: 'q8r', type: 'order', kind: 'Recap · put it in order', title: 'The story of the night', shuf: [1, 3, 0, 4, 2],
    steps: [
      ['Light fades and melatonin rises', 'The clock signals that night has come'],
      ['You drift into light sleep, then N2', 'Heart rate and temperature drop'],
      ['Deep N3 sleep: the body repairs itself', 'Slow-wave sleep fills the early cycles'],
      ['REM sleep: dreams, with the muscles switched off', 'The dreaming stage ends each cycle'],
      ['Morning light shuts melatonin off and you wake', 'Sleep pressure is cleared and the day begins'],
    ],
    hint: 'Evening, light sleep, deep sleep, REM, morning.',
    why: 'Melatonin and sleep pressure bring on sleep, each cycle runs from light to deep to REM, and light ends the night.' },
  quiz: QUIZ,
  credits: 'Hypothalamus and pituitary illustration: OpenStax Anatomy and Physiology, <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>, with numbers added.',
});
