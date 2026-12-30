// Quest 8 final questions. Each topic has three wordings: a miss brings the idea back in new words.
export const QUIZ = [
  { k: 'the body clock', why: 'A cluster of cells in the hypothalamus, the suprachiasmatic nucleus, keeps a roughly 24-hour rhythm. Light reaching the eyes resets it each day, so it stays in step with the sun.', v: [
    { q: 'Where is the master clock that sets your daily rhythm of sleep and waking?', opts: ['In the heart', 'In the hypothalamus', 'In the pituitary', 'In the stomach'], a: 1 },
    { q: 'What keeps your body clock in step with day and night?', opts: ['The food you eat', 'The temperature of the room', 'Light reaching your eyes', 'How tired your muscles are'], a: 2 },
    { q: 'What is a circadian rhythm?', opts: ['A sleep stage', 'A kind of brain wave', 'The heartbeat during sleep', 'A body cycle that repeats about every 24 hours'], a: 3 },
  ] },
  { k: 'melatonin', why: 'The pineal gland releases melatonin when it is dark, on a signal from the body clock. Rising melatonin brings on drowsiness. Light shuts its production down.', v: [
    { q: 'Which gland releases melatonin?', opts: ['The pineal gland', 'The adrenal gland', 'The pancreas', 'The thyroid'], a: 0 },
    { q: 'When is melatonin in your blood highest?', opts: ['At midday', 'During the night', 'Right after a meal', 'During exercise'], a: 1 },
    { q: 'What does bright light in the evening do to melatonin?', opts: ['Raises it', 'Has no effect', 'Holds its production down', 'Turns it into cortisol'], a: 2 },
  ] },
  { k: 'sleep pressure', why: 'Adenosine builds up in the brain the longer you are awake. It quiets the brain’s wake-promoting cells and activates sleep-promoting ones. Sleep clears it.', v: [
    { q: 'Which chemical builds up in the brain during the hours you are awake and makes you sleepy?', opts: ['Insulin', 'Epinephrine', 'Bile', 'Adenosine'], a: 3 },
    { q: 'You have been awake for 18 hours. Compared with this morning, your sleep pressure is what?', opts: ['Much higher', 'Much lower', 'The same', 'Gone'], a: 0 },
    { q: 'What happens to sleep pressure while you sleep?', opts: ['It keeps rising', 'It falls', 'It stays the same', 'It doubles'], a: 1 },
  ] },
  { k: 'cycles through the night', why: 'A night is four to six cycles of about 90 minutes. Each runs from light sleep to deep sleep and then REM. Deep sleep fills the early cycles, and REM periods grow longer toward morning.', v: [
    { q: 'About how long is one full sleep cycle?', opts: ['10 minutes', '30 minutes', '90 minutes', '4 hours'], a: 2 },
    { q: 'When in the night do you get most of your deep, slow-wave sleep?', opts: ['Just before waking', 'Evenly through the night', 'Only in the last cycle', 'In the first few cycles'], a: 3 },
    { q: 'How do REM periods change as the night goes on?', opts: ['They get longer', 'They get shorter', 'They stop', 'They do not change'], a: 0 },
  ] },
  { k: 'what each stage is like', why: 'In deep (N3) sleep the body repairs and builds tissue and you are hardest to wake. In REM sleep the brain is active and dreaming, while the skeletal muscles are paralyzed apart from the eyes and the diaphragm.', v: [
    { q: 'In which stage are you dreaming vividly while your skeletal muscles are paralyzed?', opts: ['Light sleep (N1)', 'REM sleep', 'Deep sleep (N3)', 'None of them'], a: 1 },
    { q: 'In which stage does the body do most of its tissue repair and building?', opts: ['Light sleep (N1)', 'REM sleep', 'Deep sleep (N3)', 'While awake in bed'], a: 2 },
    { q: 'During REM sleep, which muscles keep working?', opts: ['The legs', 'The arms', 'The neck', 'The eye muscles and the diaphragm'], a: 3 },
  ] },
];
