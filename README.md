# Body Quests

A gamified course on how the human body works. Each quest takes one everyday moment and traces it across the body systems that make it happen.

Every quest has:

- slides to explore, each with a drawing, animation or photo you can tap
- a mini test after each topic
- five final questions, worth 25 XP each on the first try
- confetti when you get things right, and reworded questions when you get them wrong

Progress is saved in your browser only. Every 100 XP is a new level, and each finished unit earns a badge.

## Quests

Quest 1, The squat, is ready. Quests 2 to 13 are on the way.

## How it is built

Plain HTML, CSS and JavaScript with no build step. Open `index.html` through any web server, or publish the repository with GitHub Pages.

- `index.html` and `js/home.js`: the course home page
- `quest-1.html` and `js/quest-1.js`: one quest, with its drawings, mini tests and final questions
- `js/engine.js`: slides, mini tests, the final quiz and celebrations, shared by every quest
- `js/store.js`: saved progress
- `sources.html`: where every fact was checked, and the research behind the lesson design
- `js/course.js`: the syllabus

## Credits

Microscope photo of skeletal muscle: University of Michigan Medical School, via OpenStax Anatomy and Physiology, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/), cropped, label lines removed.

Heart and chest illustrations: OpenStax Anatomy and Physiology, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/), cropped, with numbers and moving dots added.
