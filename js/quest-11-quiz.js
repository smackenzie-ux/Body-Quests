// Quest 11 final questions. Each topic has three wordings: a miss brings the idea back in new words.
export const QUIZ = [
  { k: 'barriers', why: 'The airways are lined with sticky mucus that traps microbes, and with cilia, tiny beating hairs that sweep the mucus up toward the throat to be swallowed. Stomach acid destroys most of what arrives.', v: [
    { q: 'What do the cilia lining your airways do?', opts: ['Make antibodies', 'Sweep mucus and trapped microbes toward the throat', 'Kill viruses directly', 'Detect smells'], a: 1 },
    { q: 'What is the job of mucus in your nose and throat?', opts: ['To warm the blood', 'To carry oxygen', 'To trap microbes and debris', 'To make you sneeze'], a: 2 },
    { q: 'Swallowed mucus carries trapped microbes to the stomach. What happens to most of them there?', opts: ['They multiply', 'They are absorbed', 'They enter the blood', 'They are destroyed by acid'], a: 3 },
  ] },
  { k: 'interferons', why: 'A cell infected by a virus releases interferons. These travel to neighboring cells and make them produce antiviral proteins, so the virus spreads less easily. This is part of the fast, general (innate) response.', v: [
    { q: 'What does a virus-infected cell release to warn its neighbors?', opts: ['Interferons', 'Antibodies', 'Histamine', 'Insulin'], a: 0 },
    { q: 'What do interferons make neighboring cells do?', opts: ['Divide faster', 'Make antiviral proteins', 'Release mucus', 'Become platelets'], a: 1 },
    { q: 'Interferons are part of which response?', opts: ['The adaptive response, which takes days', 'The clotting response', 'The fast, general innate response', 'The stress response'], a: 2 },
  ] },
  { k: 'fever', why: 'Signals from immune cells, called pyrogens, act on the hypothalamus and raise its temperature set point, by way of prostaglandin E2. The body then heats itself up to the new setting. A higher temperature helps immune cells and slows many microbes.', v: [
    { q: 'How does an infection cause a fever?', opts: ['The virus heats the blood directly', 'Muscles overheat from coughing', 'The skin stops losing heat by itself', 'Immune signals raise the set point of the hypothalamus'], a: 3 },
    { q: 'Why might you shiver and feel cold as a fever begins?', opts: ['Your set point has been raised, so your normal temperature now reads as too cold', 'Your temperature has fallen below normal', 'The virus attacks your muscles', 'You have lost too much blood'], a: 0 },
    { q: 'How can a fever help you fight an infection?', opts: ['It kills all viruses instantly', 'It helps immune cells work and slows the growth of many microbes', 'It stops you from breathing in more virus', 'It has no benefit at all'], a: 1 },
  ] },
  { k: 'B cells, T cells and antibodies', why: 'In the adaptive response, B cells that match the invader become plasma cells and release antibodies. Helper T cells coordinate the response, and cytotoxic T cells kill the body’s own cells that are infected.', v: [
    { q: 'Which cells make antibodies?', opts: ['Neutrophils', 'Cytotoxic T cells', 'B cells that have become plasma cells', 'Platelets'], a: 2 },
    { q: 'What do cytotoxic T cells do?', opts: ['Make antibodies', 'Engulf mucus', 'Release histamine', 'Kill body cells that are infected with the virus'], a: 3 },
    { q: 'What is the role of helper T cells?', opts: ['They release signals that boost and coordinate other immune cells', 'They carry oxygen', 'They form the clot', 'They make mucus'], a: 0 },
  ] },
  { k: 'immune memory', why: 'The first response to a new invader takes days to build. It leaves behind memory cells. If the same invader returns, the secondary response is faster and stronger, often stopping it before you feel ill.', v: [
    { q: 'Why is your response to a virus faster the second time you meet it?', opts: ['The virus is weaker', 'Memory cells from the first infection are waiting', 'Your nose makes more mucus', 'You have more platelets'], a: 1 },
    { q: 'How does a secondary immune response compare with a primary one?', opts: ['Slower and weaker', 'Exactly the same', 'Faster and stronger', 'Slower but stronger'], a: 2 },
    { q: 'You can still catch several colds a year. What best explains that?', opts: ['Memory cells do not exist', 'Antibodies only last one day', 'The immune system ignores colds', 'Many different viruses cause colds, and memory is specific to each one'], a: 3 },
  ] },
];
