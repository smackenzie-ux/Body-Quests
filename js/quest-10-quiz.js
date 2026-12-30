// Quest 10 final questions. Each topic has three wordings: a miss brings the idea back in new words.
export const QUIZ = [
  { k: 'three steps to stop bleeding', why: 'Bleeding is stopped in three steps: the cut vessel squeezes itself narrower (vascular spasm), platelets pile up into a plug, and clotting proteins build a mesh of fibrin that turns the plug into a solid clot.', v: [
    { q: 'What is the very first thing a cut blood vessel does?', opts: ['Forms a scab', 'Squeezes itself narrower', 'Grows new cells', 'Releases insulin'], a: 1 },
    { q: 'Which is the correct order of the three steps that stop bleeding?', opts: ['Clot, plug, spasm', 'Plug, spasm, clot', 'Spasm, platelet plug, clot', 'Spasm, clot, platelet plug'], a: 2 },
    { q: 'What do platelets do at a cut?', opts: ['Carry oxygen', 'Engulf bacteria', 'Make collagen', 'Stick to the damaged wall and to each other, forming a plug'], a: 3 },
  ] },
  { k: 'fibrin', why: 'The clotting cascade ends with the enzyme thrombin converting fibrinogen, a protein dissolved in the plasma, into fibrin, which forms insoluble threads. The threads trap platelets and blood cells into a firm clot.', v: [
    { q: 'What is the mesh in a blood clot made of?', opts: ['Fibrin', 'Collagen', 'Keratin', 'Glycogen'], a: 0 },
    { q: 'Fibrin is made from fibrinogen, a protein dissolved in plasma. Which enzyme does the converting?', opts: ['Pepsin', 'Thrombin', 'Renin', 'Amylase'], a: 1 },
    { q: 'Where are most of the clotting proteins made?', opts: ['In the skin', 'In the bone', 'In the liver', 'In the kidneys'], a: 2 },
  ] },
  { k: 'clotting as positive feedback', why: 'Platelets that stick to the wound release chemicals that attract and activate more platelets, which release more chemicals. The response feeds itself until the hole is sealed. That is positive feedback with a clear end point.', v: [
    { q: 'Platelets at a wound release chemicals that bring in more platelets. What kind of loop is this?', opts: ['Negative feedback', 'A reflex arc', 'A circadian rhythm', 'Positive feedback'], a: 3 },
    { q: 'Why is positive feedback a good design for plugging a cut?', opts: ['It builds the plug very fast, and stops once the hole is sealed', 'It keeps blood pressure steady', 'It slows the response down', 'It prevents any clot from forming'], a: 0 },
    { q: 'What ends the platelet pile-up?', opts: ['The platelets run out', 'The damaged surface is covered, so the trigger is gone', 'The heart stops', 'Nothing ends it'], a: 1 },
  ] },
  { k: 'inflammation', why: 'Mast cells in the damaged tissue release histamine. Vessels widen, which brings redness and heat, and become leaky, which brings swelling and lets white blood cells through. Pain is the fourth sign.', v: [
    { q: 'The skin around your cut is red and warm. Why?', opts: ['The clot is hot', 'Bacteria give off heat', 'Blood vessels have widened, bringing more blood', 'Fibrin is red'], a: 2 },
    { q: 'Which chemical, released by mast cells, makes nearby blood vessels widen and leak?', opts: ['Insulin', 'Fibrin', 'Melatonin', 'Histamine'], a: 3 },
    { q: 'Which of these are classic signs of inflammation?', opts: ['Redness, heat, swelling and pain', 'Bleeding, scabbing, scarring and itching', 'Fever, cough, sneezing and fatigue', 'Paleness, cold, numbness and stiffness'], a: 0 },
  ] },
  { k: 'rebuilding and scars', why: 'Fibroblasts move in and lay down collagen, forming granulation tissue, and new capillaries follow. The epidermis regrows from its deepest layer. Repaired dermis is collagen-rich scar tissue, not the original structure.', v: [
    { q: 'Which cells rebuild the dermis by laying down collagen?', opts: ['Platelets', 'Fibroblasts', 'Neutrophils', 'Red blood cells'], a: 1 },
    { q: 'What is a scar made of?', opts: ['Dried blood', 'Extra epidermis', 'Collagen-rich repair tissue', 'Fat'], a: 2 },
    { q: 'Which cut is most likely to heal without a scar?', opts: ['A deep cut into the hypodermis', 'A cut through the whole dermis', 'Any cut that bleeds', 'A scratch that stays within the epidermis'], a: 3 },
  ] },
];
