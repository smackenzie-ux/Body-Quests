// Quest 5: hours without food. Stored fuel and the hormones that release it.
import { lesson } from './lesson.js';
import { QUIZ } from './quest-5-quiz.js';

const pct = y => `${Math.round(y)}%`;

lesson({
  id: 5, unit: 'Unit 2: Fuel', title: 'Hours without food',
  intro: [
    'The meal from Quest 4 was hours ago. Nothing is coming in from your gut, yet your brain still needs a steady supply of glucose every minute.',
    'This quest follows what happens as the hours pass: first a hormone that opens the liver’s store, then a switch to burning fat, and finally a backup fuel for a fast that lasts days.',
  ],
  topics: [
    { goal: 'how glucagon keeps blood glucose steady between meals', title: 'Glucagon opens the store',
      predict: { q: 'Between meals, what keeps your blood glucose from falling too far?', opts: ['The stomach releases stored sugar.', 'The liver releases glucose.', 'Nothing. It falls until you eat.'], a: 1 },
      body: [
        'Once absorption is finished, your body enters the <b>fasting state</b> (the textbook name is the postabsorptive state). Blood glucose starts to drift down, and insulin falls with it.',
        'The pancreas answers with insulin’s counterpart. <b>Alpha cells</b> in the islets release <b>glucagon</b>. Glucagon tells the liver to break its glycogen back into glucose and release it into the blood. Blood glucose comes back up.',
      ],
      more: ['Muscle has glycogen too, but muscle cannot release glucose into the blood. Its glycogen is for its own use. Only the liver’s store can top up your blood.'],
      visuals: [
        { type: 'loop', name: 'Blood glucose', set: 'the usual level', caption: 'Notice that the two hormones pull in opposite directions, and both bring the line back to the same place.',
          pushes: [
            { btn: 'Skip a meal', dir: -1, parts: ['Alpha cells in the pancreas detect the falling glucose.', 'The alpha cells release glucagon.', 'The liver breaks down glycogen and releases glucose.', 'Blood glucose rises back to its usual level.'] },
            { btn: 'Eat a meal', dir: 1, parts: ['Beta cells in the pancreas detect the rising glucose.', 'The beta cells release insulin.', 'Cells take up glucose. The liver stores it as glycogen.', 'Blood glucose falls back to its usual level.'] },
          ] },
        { type: 'tour', img: 'img/liver-pancreas.jpg', w: 805, h: 501, alt: 'Drawing of the upper abdomen showing the large reddish-brown liver, the small green gallbladder under it, the yellow pancreas stretching across behind the stomach, and the spleen',
          caption: 'Notice how close the pancreas sits to the liver. Its hormones reach the liver first, through the portal vein.', credit: 'Illustration: OpenStax Anatomy and Physiology, CC BY 3.0, cropped, with numbers added.',
          stops: [
            { x: 58, y: 54, name: 'Pancreas', text: 'Its islets hold alpha cells, which release glucagon when glucose is low, and beta cells, which release insulin when glucose is high.' },
            { x: 41, y: 30, name: 'Liver', text: 'The glucose bank. After a meal it stores glucose as glycogen. Between meals it breaks glycogen down, and later makes new glucose from other molecules.' },
            { x: 48, y: 46, name: 'Gallbladder', text: 'A reminder from Quest 4: it stores bile. It plays no part in fasting.' },
          ] },
      ],
      mini: { id: 'q5a', type: 'sort', kind: 'Sort it', title: 'Insulin or glucagon?', bins: ['Insulin', 'Glucagon'],
        cards: [
          [['Released when blood glucose is high', 'Rises after a meal', 'Comes from beta cells'], 0],
          [['Released when blood glucose is low', 'Rises between meals', 'Comes from alpha cells'], 1],
          [['Tells the liver to store glucose as glycogen', 'Lets muscle and fat cells take glucose in', 'Lowers blood glucose'], 0],
          [['Tells the liver to break down glycogen', 'Makes the liver release glucose', 'Raises blood glucose'], 1],
          [['The hormone of the fed state', 'Promotes storing fuel', 'High right after the meal in Quest 4'], 0],
          [['The hormone of the fasting state', 'Promotes releasing stored fuel', 'High when you have skipped lunch'], 1],
        ],
        hint: 'Insulin stores fuel after a meal. Glucagon releases it between meals.',
        why: 'Insulin lowers blood glucose by storing it. Glucagon raises blood glucose by having the liver release it.',
        explain: { q: 'Why does the body need two hormones for blood glucose and not just one?', a: 'Blood glucose can be pushed either way: up by a meal and down by hours without food. Insulin corrects a rise by storing glucose, and glucagon corrects a fall by releasing it. With both, the level can be held steady from either side.' } } },

    { goal: 'what your body burns once the liver’s glycogen runs low', title: 'Switching to fat',
      predict: { q: 'After a night without food, what are your resting muscles mostly burning?', opts: ['Glucose from the blood.', 'Fatty acids.', 'Their own protein.'], a: 1 },
      body: [
        'The liver’s glycogen is a small store, and an overnight fast uses much of it. The body has two answers.',
        'First, the liver starts building new glucose from other molecules: amino acids, lactate, and glycerol, which is the backbone of a fat molecule. This is called <b>gluconeogenesis</b>, which means “making new glucose”. Second, with insulin low, <b>fat cells</b> break down their stored fat and release <b>fatty acids</b> into the blood. Muscle and most other tissues burn these instead of glucose.',
      ],
      more: ['The point of the switch is to save glucose for the cells that depend on it most, above all the brain.'],
      visuals: [{ type: 'dial', min: 0, max: 72, caption: 'Notice the hand-over: as liver glycogen falls, new glucose and fat take over, and ketones appear last. The curves show the typical pattern, not measurements.',
        label: x => `Time since the last meal: ${x} hours`,
        task: 'Drag the slider from 0 to 72 hours and watch the fuels hand over.',
        bars: [
          { name: 'Liver glycogen left', max: 100, pts: [[0, 100], [4, 100], [24, 10], [36, 0], [72, 0]], fmt: pct, color: 'var(--gold)' },
          { name: 'Blood glucose coming from new glucose made in the liver', max: 100, pts: [[0, 0], [4, 5], [24, 70], [36, 100], [72, 100]], fmt: pct, color: 'var(--blue)' },
          { name: 'Share of the body’s energy coming from fat', max: 100, pts: [[0, 20], [4, 30], [24, 65], [72, 85]], fmt: pct, color: 'var(--mus)' },
          { name: 'Ketones in the blood', max: 100, pts: [[0, 0], [24, 5], [48, 45], [72, 100]], fmt: pct, color: 'var(--acc)' },
        ],
        notes: [
          { to: 4, h: 'Still absorbing', p: 'The meal is still coming in from the gut. Insulin is in charge and fuel is being stored.' },
          { to: 24, h: 'Living on the liver', p: 'Glucagon has the liver releasing glucose from glycogen. Fat cells are releasing fatty acids, and muscle is switching over to them.' },
          { to: 48, h: 'Making new glucose', p: 'Liver glycogen is nearly gone. Gluconeogenesis supplies the blood’s glucose, and fat supplies most of the energy.' },
          { to: 72, h: 'Ketones arrive', p: 'The liver is turning fatty acids into ketone bodies, a fuel many tissues can burn in place of glucose.' },
        ] }],
      mini: { id: 'q5b', type: 'fill', kind: 'Fill in the notes', title: 'When the store runs low', extra: ['insulin', 'stomach'],
        texts: [
          'The hormone that opens the liver’s store is [glucagon]. When glycogen runs low, the liver makes new glucose, a process called [gluconeogenesis]. One raw material is [glycerol], the backbone of a fat molecule. Fat cells release [fatty acids], and the cells that most need the saved glucose are in the [brain].',
          'Muscles switch to burning [fatty acids] so that glucose is saved for the [brain]. The liver builds new glucose by [gluconeogenesis], using amino acids, lactate and [glycerol]. All of this happens while [glucagon] is high and insulin is low.',
          'Making new glucose is called [gluconeogenesis]. It can start from amino acids, lactate or [glycerol]. The organ this glucose is mainly saved for is the [brain]. Most other tissues burn [fatty acids], and the fasting hormone from the pancreas is [glucagon].',
        ],
        hint: 'One hormone, one process with a long name, one raw material from fat, one fuel from fat cells, and one hungry organ.',
        why: 'Glucagon releases stored glucose, gluconeogenesis makes more, fat cells supply fatty acids, and the glucose is saved for the brain.',
        explain: { q: 'Why does it matter that muscles can switch to fat during a fast?', a: 'Glucose is in short supply once liver glycogen runs low, and new glucose has to be built partly from amino acids. If muscle burns fatty acids instead, far less glucose is needed, so there is enough for the brain and less protein has to be broken down.' } } },

    { goal: 'what ketones are and why they matter in a long fast', title: 'The backup fuel',
      predict: { q: 'In a fast that lasts days, what does the liver make from fat to help fuel the body?', opts: ['More glycogen.', 'Ketone bodies.', 'Insulin.'], a: 1 },
      body: [
        'Making glucose from amino acids has a cost: the amino acids come from protein, and much of your protein is muscle. A fast that lasts days needs a better plan.',
        'The liver provides one. It turns fatty acids into small molecules called <b>ketone bodies</b> and releases them into the blood. Many tissues, including the heart, can burn ketones in place of glucose. That lowers the demand for new glucose, so less protein has to be broken down.',
      ],
      more: ['This is the starvation state, and well-nourished people rarely reach it. Skipping lunch or sleeping overnight does not get you there. In uncontrolled type 1 diabetes, ketones can build up to dangerous levels for a different reason: without insulin, the body behaves as if it were starving even when glucose is plentiful.'],
      visuals: [{ type: 'flow', play: 'Follow the fat', ask: 2, caption: 'Notice that fat reaches the brain’s neighbors as ketones, not as fat. The liver does the converting.',
        steps: [
          { name: 'Insulin stays low', text: 'With no food arriving, insulin stays low and glucagon stays high for days.' },
          { name: 'Fat cells release fatty acids', text: 'Stored fat is broken down into fatty acids and glycerol, and both enter the blood.' },
          { name: 'The liver makes ketone bodies', text: 'The liver takes in more fatty acids than it can burn and converts the excess into ketone bodies.' },
          { name: 'Tissues burn ketones', text: 'The heart and many other organs take up ketones and burn them for energy in place of glucose.' },
          { name: 'Protein is spared', text: 'Less glucose is needed, so less protein has to be broken down to make it.' },
        ] }],
      mini: { id: 'q5c', type: 'order', kind: 'Put it in order', title: 'From last meal to long fast', shuf: [3, 0, 4, 2, 1],
        steps: [
          ['Blood glucose dips and glucagon rises', 'The pancreas releases its fasting hormone'],
          ['The liver breaks down its glycogen', 'Stored glucose is released from the liver'],
          ['The liver starts making new glucose', 'Gluconeogenesis takes over as glycogen runs low'],
          ['Fat becomes the main fuel for muscle', 'Most tissues switch to fatty acids'],
          ['The liver makes ketone bodies', 'After days, a backup fuel appears in the blood'],
        ],
        hint: 'Hormone first. Then the quick store, then new glucose, then fat, and ketones only after days.',
        why: 'Glucagon, glycogen, gluconeogenesis, fat, then ketones: each step takes over as the one before runs short.',
        explain: { q: 'Why are ketone bodies described as “protein-sparing”?', a: 'New glucose is built partly from amino acids, which come from breaking down protein such as muscle. When tissues burn ketones in place of glucose, the body needs to make less glucose, so it breaks down less protein.' } } },
  ],
  flashbacks: [
    { after: 2, mini: { id: 'q5f1', type: 'mcq', kind: 'Flashback to Quests 3 and 4', title: 'Still got it?',
      v: [
        { q: 'Which vein carries absorbed sugar from the intestine to the liver?', opts: ['The hepatic portal vein', 'The jugular vein', 'The renal vein'], a: 0 },
        { q: 'What does bile do?', opts: ['Digests protein', 'Breaks fat into tiny droplets', 'Neutralizes acid'], a: 1 },
        { q: 'Which pain arrives first after a burn?', opts: ['The dull, burning pain', 'Both together', 'The sharp pain, on myelinated fibers'], a: 2 },
      ],
      hint: 'The liver’s private delivery route, the job of bile, and the faster of two pain fibers.',
      why: 'The portal vein feeds the liver, bile emulsifies fat, and myelinated fibers deliver sharp pain first.' } },
  ],
  systems: {
    title: 'One fast, six partners', predict: { q: 'Which organ both releases stored glucose and makes new glucose?', opts: ['The pancreas.', 'The liver.', 'Fat tissue.'], a: 1 },
    body: ['Fasting is a conversation carried by the blood. The pancreas sets the tone with its hormones, the liver and fat tissue release fuel, and the muscles and brain use it.'],
    caption: 'Notice that every fuel reaches its user through the blood, and that the brain only receives.',
    nodes: [
      { name: 'Pancreas', text: 'Alpha cells release glucagon as glucose dips. Beta cells release less insulin.' },
      { name: 'Liver', text: 'Breaks down glycogen, makes new glucose, and in a long fast turns fatty acids into ketone bodies.' },
      { name: 'Fat tissue', text: 'With insulin low, it breaks down stored fat and releases fatty acids and glycerol.' },
      { name: 'Blood', text: 'Carries the hormones to their targets and the fuels to their users.' },
      { name: 'Muscle', text: 'Switches from glucose to fatty acids. In a long fast it also gives up some amino acids for making glucose.' },
      { name: 'Brain', text: 'Depends on a steady supply of glucose from the blood. The whole system is arranged to protect that supply.' },
    ],
    links: [[0, 3, 'glucagon, and less insulin'], [1, 3, 'glucose, and later ketones'], [2, 3, 'fatty acids and glycerol'], [3, 4, 'fatty acids to burn'], [3, 5, 'glucose'], [4, 3, 'amino acids, in a long fast'], [3, 1, 'glucagon, and raw materials for new glucose']],
    mini: { id: 'q5s', type: 'sort', kind: 'Sort it', title: 'Who does what?', bins: ['Pancreas', 'Liver', 'Fat tissue'],
      cards: [
        [['Releases glucagon', 'Contains alpha and beta cells', 'Senses the dip in blood glucose'], 0],
        [['Breaks down glycogen into glucose', 'Carries out gluconeogenesis', 'Makes ketone bodies'], 1],
        [['Releases fatty acids', 'Holds the body’s biggest fuel store', 'Supplies glycerol for making glucose'], 2],
        [['Turns insulin down during a fast', 'Sets the hormonal tone', 'Sends its hormones to the liver first'], 0],
        [['Releases glucose into the blood', 'Converts fatty acids into a fuel other organs can burn', 'Is the glucose bank'], 1],
      ],
      hint: 'One sends the hormone, one handles glucose and ketones, one hands out fat.',
      why: 'The pancreas signals, the liver supplies glucose and ketones, and fat tissue supplies fatty acids and glycerol.',
      explain: { q: 'In your own words, how does your body keep your brain supplied during a day without food?', a: 'Glucagon rises and insulin falls. The liver releases glucose from glycogen, and when that runs low it makes new glucose from amino acids, lactate and glycerol. Fat cells release fatty acids, and muscles burn those, which saves the glucose for the brain.' } },
  },
  recap: { id: 'q5r', type: 'order', kind: 'Recap · put it in order', title: 'The story of the fast', shuf: [1, 4, 2, 0, 3],
    steps: [
      ['Absorption ends and blood glucose drifts down', 'The meal is finished and glucose starts to dip'],
      ['Alpha cells release glucagon', 'The pancreas sends its fasting hormone'],
      ['Liver glycogen is broken down to glucose', 'The liver opens its store'],
      ['Fat cells release fatty acids and muscles burn them', 'The body switches to fat'],
      ['The liver makes new glucose, and later ketones', 'Gluconeogenesis and then ketone bodies take over'],
    ],
    hint: 'A dip, a hormone, the quick store, the big store, then the long-term plan.',
    why: 'Falling glucose triggers glucagon, the liver releases and then makes glucose, fat takes over as the main fuel, and ketones come last.' },
  quiz: QUIZ,
  credits: 'Liver and pancreas illustration: OpenStax Anatomy and Physiology, <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>, cropped, with numbers added.',
});
