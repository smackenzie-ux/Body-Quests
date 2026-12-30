// Quest 9 final questions. Each topic has three wordings: a miss brings the idea back in new words.
export const QUIZ = [
  { k: 'what thyroid hormone does', why: 'The thyroid hormones T3 and T4 set the body’s metabolic rate: how fast cells burn fuel and produce heat. They are built with iodine from the diet.', v: [
    { q: 'What do the thyroid hormones T3 and T4 control?', opts: ['Blood glucose after a meal', 'How fast your cells burn fuel', 'How much water the kidneys keep', 'When you feel sleepy'], a: 1 },
    { q: 'Which mineral from your diet is built into every molecule of thyroid hormone?', opts: ['Iron', 'Calcium', 'Iodine', 'Sodium'], a: 2 },
    { q: 'A person with too little thyroid hormone would most likely notice what?', opts: ['A racing heart and feeling hot', 'Constant thirst', 'Sudden sharp pains', 'Feeling cold and sluggish'], a: 3 },
  ] },
  { k: 'the three-step chain', why: 'The hypothalamus releases TRH, which makes the anterior pituitary release TSH, which makes the thyroid release T3 and T4. Each gland commands the next.', v: [
    { q: 'Which hormone from the pituitary tells the thyroid to release its hormones?', opts: ['TSH', 'ACTH', 'ADH', 'TRH'], a: 0 },
    { q: 'What is the correct order of the chain that controls the thyroid?', opts: ['Thyroid, pituitary, hypothalamus', 'Hypothalamus, pituitary, thyroid', 'Pituitary, hypothalamus, thyroid', 'Pituitary, thyroid, hypothalamus'], a: 1 },
    { q: 'TRH is released by which structure?', opts: ['The thyroid', 'The pituitary', 'The hypothalamus', 'The adrenal gland'], a: 2 },
  ] },
  { k: 'negative feedback', why: 'In negative feedback the result of a process turns that process down. Rising T3 and T4 reduce the release of TRH and TSH, so the thyroid is driven less and the level settles.', v: [
    { q: 'What happens to TSH when T3 and T4 in the blood rise?', opts: ['It rises too', 'It is unchanged', 'It turns into T4', 'It falls'], a: 3 },
    { q: 'Which describes negative feedback?', opts: ['A change triggers a response that reverses the change', 'A change triggers a response that makes the change bigger', 'A hormone that has no effect', 'A signal carried only by nerves'], a: 0 },
    { q: 'Why do hormone levels controlled by negative feedback stay within a narrow range?', opts: ['The glands run out of hormone', 'Any drift up or down triggers a correction the other way', 'The blood dilutes them', 'The kidneys remove any extra at once'], a: 1 },
  ] },
  { k: 'reading the loop', why: 'TSH is the pituitary’s demand signal. If the thyroid cannot make enough hormone, feedback is weak and TSH climbs. A thyroid starved of iodine is driven so hard by TSH that it enlarges into a goiter.', v: [
    { q: 'A blood test shows low thyroid hormone and high TSH. What does the high TSH mean?', opts: ['The pituitary has failed', 'The thyroid is overactive', 'The pituitary is calling for more hormone and the thyroid is not delivering', 'The test is wrong'], a: 2 },
    { q: 'Why can a lack of iodine make the thyroid gland swell into a goiter?', opts: ['Iodine shrinks the gland', 'The gland fills with blood', 'The pituitary stops working', 'With hormone low, TSH stays high and keeps stimulating the gland'], a: 3 },
    { q: 'If the thyroid makes too much hormone without being asked, what would you expect TSH to be?', opts: ['Low', 'High', 'Normal', 'Impossible to say'], a: 0 },
  ] },
  { k: 'positive feedback', why: 'Positive feedback makes a change bigger instead of reversing it. It is normal only when there is a definite end point, as in childbirth or the forming of a blood clot.', v: [
    { q: 'Which describes positive feedback?', opts: ['A change triggers a response that reverses it', 'A change triggers a response that makes it bigger', 'A level held perfectly steady', 'Two hormones that cancel out'], a: 1 },
    { q: 'Which of these is an example of positive feedback?', opts: ['Sweating when you are hot', 'Insulin after a meal', 'Contractions getting stronger during childbirth', 'ADH after a salty meal'], a: 2 },
    { q: 'When is a positive feedback loop normal in the body?', opts: ['Never', 'Whenever a hormone is involved', 'Only during sleep', 'Only when there is a definite end point that stops it'], a: 3 },
  ] },
];
