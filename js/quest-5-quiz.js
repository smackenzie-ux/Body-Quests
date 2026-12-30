// Quest 5 final questions. Each topic has three wordings: a miss brings the idea back in new words.
export const QUIZ = [
  { k: 'glucagon', why: 'When blood glucose dips, alpha cells in the pancreas release glucagon. It is the counterpart of insulin: it tells the liver to release glucose into the blood.', v: [
    { q: 'It is mid-afternoon and you skipped lunch. Which hormone is your pancreas releasing more of?', opts: ['Insulin', 'Glucagon', 'ADH', 'Bile'], a: 1 },
    { q: 'What does glucagon tell the liver to do?', opts: ['Store glucose as glycogen', 'Make bile', 'Release glucose into the blood', 'Take up fat'], a: 2 },
    { q: 'Which cells release glucagon?', opts: ['Beta cells in the pancreas', 'Liver cells', 'Fat cells', 'Alpha cells in the pancreas'], a: 3 },
  ] },
  { k: 'the liver’s glycogen', why: 'The liver breaks its glycogen back into glucose and releases it to keep blood glucose steady between meals. Muscle glycogen cannot be released into the blood, so it is the liver’s store that matters here.', v: [
    { q: 'In the first hours without food, where does the glucose in your blood mostly come from?', opts: ['Glycogen stored in the liver', 'Glycogen stored in muscle', 'Body fat', 'The stomach'], a: 0 },
    { q: 'Why can muscle glycogen not top up your blood glucose?', opts: ['Muscle has no glycogen', 'Muscle cannot release glucose into the blood', 'Muscle glycogen is made of fat', 'The liver blocks it'], a: 1 },
    { q: 'Breaking glycogen down into glucose happens in response to which hormone?', opts: ['Insulin', 'Bile', 'Glucagon', 'Pepsin'], a: 2 },
  ] },
  { k: 'making new glucose', why: 'When glycogen runs low, the liver builds new glucose from other molecules, such as amino acids, lactate and the glycerol from fat. This is called gluconeogenesis.', v: [
    { q: 'What is gluconeogenesis?', opts: ['Storing glucose as glycogen', 'Burning glucose for energy', 'Absorbing glucose from food', 'Building new glucose from other molecules'], a: 3 },
    { q: 'After a long gap without food, liver glycogen is nearly gone. How does the liver keep supplying glucose?', opts: ['It makes new glucose from amino acids, lactate and glycerol', 'It stops supplying glucose', 'It takes glucose from the muscles', 'It turns fatty acids directly into glycogen'], a: 0 },
    { q: 'Which organ does most of the body’s gluconeogenesis?', opts: ['The stomach', 'The liver', 'The pancreas', 'The brain'], a: 1 },
  ] },
  { k: 'switching to fat', why: 'With insulin low, fat cells break down their stored fat and release fatty acids. Muscle and most other tissues burn these instead of glucose, which saves the glucose for the brain.', v: [
    { q: 'Hours into a fast, what do your fat cells release into the blood?', opts: ['Glucose', 'Insulin', 'Fatty acids', 'Glycogen'], a: 2 },
    { q: 'Why is it helpful that muscles switch to burning fatty acids during a fast?', opts: ['Fat burns without oxygen', 'Muscles cannot use glucose', 'It raises insulin', 'It saves glucose for the brain'], a: 3 },
    { q: 'What signals fat cells to start releasing their stored fat?', opts: ['Low insulin, along with glucagon and other fasting hormones', 'High insulin', 'A full stomach', 'High blood glucose'], a: 0 },
  ] },
  { k: 'ketones', why: 'In a fast lasting days, the liver turns fatty acids into ketone bodies. Many tissues can burn ketones in place of glucose, which reduces the need to break down protein to make glucose.', v: [
    { q: 'After several days without food, the liver makes a new fuel from fatty acids. What is it called?', opts: ['Glycogen', 'Ketone bodies', 'Bile', 'Insulin'], a: 1 },
    { q: 'What are ketone bodies made from?', opts: ['Glucose', 'Amino acids only', 'Fatty acids', 'Bile salts'], a: 2 },
    { q: 'How do ketones help protect your muscles in a long fast?', opts: ['They build new muscle', 'They stop muscles from moving', 'They are stored in muscle', 'They cover some of the fuel need, so less protein is broken down to make glucose'], a: 3 },
  ] },
];
