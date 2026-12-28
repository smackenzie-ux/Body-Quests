// Quest 1 final questions. Each topic has three wordings: a miss brings the idea back in new words.
// The spaced review (review.html) draws on the same questions.
export const QUIZ = [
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
