// Quest 12 final questions. Each topic has three wordings: a miss brings the idea back in new words.
export const QUIZ = [
  { k: 'when soreness arrives', why: 'Delayed onset muscle soreness appears about 12 to 24 hours after hard, unfamiliar exercise, peaks at about 24 to 72 hours, and fades within 5 to 7 days.', v: [
    { q: 'You did a hard new workout on Monday evening. When will your legs most likely feel worst?', opts: ['During the workout', 'Tuesday to Thursday', 'The following Monday', 'Within the first hour after'], a: 1 },
    { q: 'What does “delayed onset” mean in delayed onset muscle soreness?', opts: ['It lasts for months', 'It only happens to beginners', 'The soreness shows up hours later, not during the exercise', 'It delays your next workout'], a: 2 },
    { q: 'About how long does this kind of soreness take to fade?', opts: ['An hour', 'A month', 'It never fully fades', 'Five to seven days'], a: 3 },
  ] },
  { k: 'what causes the soreness', why: 'The trigger is unfamiliar eccentric work, where a muscle is stretched while pulling. Some sarcomeres are overstretched and their structure is disrupted. The repair response releases chemicals that make pain nerve endings more sensitive. Lactic acid is not the cause.', v: [
    { q: 'Which kind of muscle work is most likely to leave you sore the next day?', opts: ['Eccentric: the muscle lengthens while pulling', 'Concentric: the muscle shortens', 'Isometric: the muscle holds still', 'Stretching gently'], a: 0 },
    { q: '“Next-day soreness is caused by lactic acid left in the muscle.” Is that right?', opts: ['Yes, it stays for days', 'No. The soreness comes from small-scale damage and the repair response', 'Yes, but only in the legs', 'No. It is caused by dehydration alone'], a: 1 },
    { q: 'At the smallest scale, what is disrupted in a muscle after hard eccentric exercise?', opts: ['The bone', 'The skin', 'Some sarcomeres and their Z-lines', 'The tendons only'], a: 2 },
  ] },
  { k: 'satellite cells', why: 'Satellite cells are stem cells that lie on the surface of muscle fibers. After damage they multiply and join the fibers, supporting the protein building needed for repair and growth.', v: [
    { q: 'What are satellite cells?', opts: ['Nerve cells', 'White blood cells', 'Fat cells', 'Stem cells that help repair muscle fibers'], a: 3 },
    { q: 'What do satellite cells do after a hard workout?', opts: ['Multiply and help the fiber rebuild', 'Carry oxygen', 'Break the fiber down', 'Turn into bone'], a: 0 },
    { q: 'What happens if muscle damage is greater than satellite cells can repair?', opts: ['The muscle grows faster', 'The damaged tissue is replaced by scar tissue that cannot contract', 'New fibers always grow back', 'Nothing'], a: 1 },
  ] },
  { k: 'how muscle grows', why: 'Muscle grows by hypertrophy: structural proteins are added to existing fibers, so each fiber gets thicker. The number of fibers stays about the same.', v: [
    { q: 'When a muscle gets bigger with strength training, what has changed?', opts: ['There are many more fibers', 'The fibers are longer', 'Each fiber has become thicker', 'The tendon has grown'], a: 2 },
    { q: 'What is hypertrophy?', opts: ['Loss of muscle mass', 'A muscle cramp', 'A torn muscle', 'Growth of a muscle by adding structural proteins to its fibers'], a: 3 },
    { q: 'What raw material from your diet is needed to build new muscle protein?', opts: ['Amino acids, from protein', 'Fatty acids only', 'Bile', 'Iodine'], a: 0 },
  ] },
  { k: 'two kinds of training', why: 'Resistance training mainly adds contractile protein, making fibers thicker and stronger. Endurance training mainly adds mitochondria, myoglobin and capillaries, making fibers harder to tire.', v: [
    { q: 'Which change is mainly a result of endurance training?', opts: ['Much thicker fibers', 'More mitochondria and capillaries', 'More bones', 'Fewer nerve endings'], a: 1 },
    { q: 'Which change is mainly a result of resistance training?', opts: ['More capillaries', 'More myoglobin', 'Thicker fibers with more contractile protein', 'A lower heart rate only'], a: 2 },
    { q: 'You repeat the same hard workout two weeks later and are far less sore. Why?', opts: ['You did it wrong', 'Lactic acid has run out', 'Your nerves stopped working', 'The first bout left the muscle protected against the next one'], a: 3 },
  ] },
];
