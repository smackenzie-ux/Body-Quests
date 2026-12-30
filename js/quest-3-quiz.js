// Quest 3 final questions. Each topic has three wordings: a miss brings the idea back in new words.
export const QUIZ = [
  { k: 'the reflex arc', why: 'A withdrawal reflex runs from a pain receptor along a sensory neuron to the spinal cord, through an interneuron, and out along a motor neuron to the muscle. The brain is not in the loop.', v: [
    { q: 'You touch a hot pan. Which route does the signal that pulls your hand away take?', opts: ['Skin, brain, spinal cord, muscle', 'Skin, sensory neuron, spinal cord, motor neuron, muscle', 'Skin, muscle, spinal cord', 'Skin, brain, muscle'], a: 1 },
    { q: 'In a withdrawal reflex, where is the decision to pull away made?', opts: ['In the skin', 'In the muscle', 'In the spinal cord', 'In the thinking part of the brain'], a: 2 },
    { q: 'Which cell links the incoming sensory neuron to the outgoing motor neuron in a withdrawal reflex?', opts: ['A muscle fiber', 'A pain receptor', 'A red blood cell', 'An interneuron in the spinal cord'], a: 3 },
  ] },
  { k: 'why the reflex beats the pain', why: 'The reflex only has to travel to the spinal cord and back. The message to the brain has further to go and more connections to cross, so you feel the pain after your hand has already moved.', v: [
    { q: 'Why does your hand move before you feel the burn?', opts: ['The reflex loop through the spinal cord is shorter than the path to the brain', 'Pain signals do not go to the brain', 'Muscles can sense heat directly', 'The brain decides to wait'], a: 0 },
    { q: 'What happens to the pain message while the reflex is pulling your hand back?', opts: ['It stops at the spinal cord', 'It is still on its way up to the brain', 'It turns around and goes back to the skin', 'It waits for the muscle to finish'], a: 1 },
    { q: 'What is the main advantage of handling a burn with a spinal reflex?', opts: ['It hurts less', 'It uses no energy', 'It saves time, which limits the damage', 'It lets you choose whether to move'], a: 2 },
  ] },
  { k: 'one muscle on, its partner off', why: 'The same incoming signal excites the motor neurons of the muscle that bends the elbow and, through an inhibitory interneuron, quiets the motor neurons of the muscle that straightens it. This is reciprocal inhibition.', v: [
    { q: 'As your biceps jerks your hand away, what happens to your triceps?', opts: ['It contracts just as hard', 'It is told to relax', 'Nothing changes', 'It is damaged'], a: 1 },
    { q: 'What is reciprocal inhibition?', opts: ['Both muscles of a pair contracting together', 'A muscle refusing to contract when tired', 'The brain cancelling a reflex', 'Switching off the muscle that would oppose the movement'], a: 3 },
    { q: 'Why would the withdrawal be slower without reciprocal inhibition?', opts: ['The opposing muscle would pull against the movement', 'The signal would have to go to the brain', 'The biceps would get no signal', 'The skin would stop sensing heat'], a: 0 },
  ] },
  { k: 'fast pain and slow pain', why: 'Thinly myelinated fibers carry the first, sharp pain quickly. Unmyelinated fibers carry the dull, burning pain slowly, so it arrives later and lingers.', v: [
    { q: 'After a burn you feel a sharp sting first and a dull ache a moment later. Why are there two?', opts: ['The burn happens twice', 'Two kinds of nerve fiber carry pain at different speeds', 'The brain repeats the message', 'The second pain comes from the muscle'], a: 1 },
    { q: 'What makes one pain fiber carry signals faster than another?', opts: ['It is longer', 'It is closer to the skin', 'It has a myelin wrapping and a wider diameter', 'It carries more blood'], a: 2 },
    { q: 'Which pain arrives last and lingers?', opts: ['Sharp pain, carried by myelinated fibers', 'Sharp pain, carried by unmyelinated fibers', 'Burning pain, carried by myelinated fibers', 'Burning pain, carried by unmyelinated fibers'], a: 3 },
  ] },
  { k: 'how you stay balanced', why: 'The semicircular canals sense the head turning. The utricle and saccule sense tilt and straight-line acceleration. The brain combines these with signals from the eyes and from stretch sensors in muscles and joints.', v: [
    { q: 'You jerk backward from the stove. Which organ senses your head’s sudden movement?', opts: ['The cochlea', 'The vestibular organs of the inner ear', 'The eardrum', 'The retina'], a: 1 },
    { q: 'What do the semicircular canals detect?', opts: ['Sound', 'Temperature', 'Rotation of the head', 'Muscle stretch'], a: 2 },
    { q: 'Besides the inner ear, what else does your brain use to keep you upright?', opts: ['Your eyes, and stretch sensors in your muscles and joints', 'Your sense of smell', 'Your heart rate', 'Your sweat glands'], a: 0 },
  ] },
];
