// Quest 7 final questions. Each topic has three wordings: a miss brings the idea back in new words.
export const QUIZ = [
  { k: 'the fast alarm', why: 'The sympathetic nervous system carries the alarm along nerves within a second or two. One branch runs to the adrenal medulla, which pours epinephrine (adrenaline) into the blood to spread and extend the effect.', v: [
    { q: 'A car horn blares right behind you. Which system reacts first, within a second or two?', opts: ['The digestive system', 'The sympathetic nervous system', 'The immune system', 'The kidneys'], a: 1 },
    { q: 'Which part of the adrenal gland releases epinephrine (adrenaline)?', opts: ['The cortex', 'The capsule', 'The medulla', 'The kidney beneath it'], a: 2 },
    { q: 'Why is the first wave of the stress response so fast?', opts: ['Hormones travel faster than nerves', 'The heart reacts by itself', 'It is controlled by the kidneys', 'It is carried by nerves, not just by hormones in the blood'], a: 3 },
  ] },
  { k: 'what adrenaline does', why: 'Epinephrine prepares the body to act: the heart beats faster and harder, the airways widen, the pupils widen, and the liver releases glucose.', v: [
    { q: 'What does a surge of epinephrine do to your heart?', opts: ['Makes it beat faster and harder', 'Slows it down', 'Stops it briefly', 'Nothing'], a: 0 },
    { q: 'During a scare, what happens to the airways in your lungs?', opts: ['They narrow', 'They widen', 'They fill with fluid', 'They do not change'], a: 1 },
    { q: 'During a scare, epinephrine makes the liver do what?', opts: ['Store glucose', 'Make bile', 'Release glucose into the blood', 'Make ketones'], a: 2 },
  ] },
  { k: 'what gets turned down', why: 'Anything that can wait is put on hold. Blood is steered away from the gut and skin toward the muscles, and digestion slows.', v: [
    { q: 'In fight or flight, what happens to digestion?', opts: ['It speeds up', 'It is unaffected', 'It reverses', 'It slows down'], a: 3 },
    { q: 'Why might your face go pale when you are frightened?', opts: ['Blood vessels in the skin narrow, and blood is sent elsewhere', 'Your blood loses its color', 'Your heart stops for a moment', 'Your skin cools the blood'], a: 0 },
    { q: 'Where is blood flow directed during a scare?', opts: ['Toward the stomach and intestines', 'Toward the skeletal muscles', 'Toward the skin', 'Toward the kidneys'], a: 1 },
  ] },
  { k: 'the slow wave: cortisol', why: 'The hypothalamus signals the anterior pituitary, which releases ACTH. ACTH travels in the blood to the adrenal cortex, which releases cortisol. This takes minutes, and cortisol keeps fuel available for a longer challenge.', v: [
    { q: 'Which hormone does the pituitary release to tell the adrenal cortex to make cortisol?', opts: ['ADH', 'Insulin', 'ACTH', 'Glucagon'], a: 2 },
    { q: 'Which part of the adrenal gland releases cortisol?', opts: ['The medulla', 'The kidney', 'The pituitary', 'The cortex'], a: 3 },
    { q: 'Compared with epinephrine, cortisol’s response to stress is what?', opts: ['Slower to arrive and longer lasting', 'Faster and shorter', 'Exactly the same', 'Carried by nerves'], a: 0 },
  ] },
  { k: 'switching the alarm off', why: 'Cortisol feeds back on the hypothalamus and pituitary, which then release less of the hormones that drive it. Meanwhile the parasympathetic nervous system, the “rest and digest” side, slows the heart and restarts digestion.', v: [
    { q: 'How does a rise in cortisol help bring cortisol back down?', opts: ['It destroys the adrenal glands', 'It tells the hypothalamus and pituitary to send less of the signal', 'It is filtered out by the liver at once', 'It cannot be brought down'], a: 1 },
    { q: 'Which part of the nervous system calms you down afterward, slowing the heart and restarting digestion?', opts: ['The sympathetic', 'The somatic', 'The parasympathetic', 'The spinal reflex'], a: 2 },
    { q: 'Cortisol shutting down its own release is an example of what?', opts: ['A reflex arc', 'Positive feedback', 'Peristalsis', 'Negative feedback'], a: 3 },
  ] },
];
