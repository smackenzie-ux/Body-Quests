#!/usr/bin/env python3
"""Wire a new quest into the site: its page, the syllabus link, the review bank and the offline cache.
Usage: tools/add_quest.py N "Title" "One-line description". Expects js/quest-N.js and js/quest-N-quiz.js."""
import sys, re, json, glob
n, title, desc = sys.argv[1], sys.argv[2], sys.argv[3]
shell = open('quest-1.html', encoding='utf-8').read()
head = shell[:shell.index('<title>')]
rest = shell[shell.index('<link rel="preconnect"'):shell.index('<main>')]
rest = rest.replace('Quest 1: The squat', f'Quest {n}: {title}')
open(f'quest-{n}.html', 'w', encoding='utf-8').write(
    head + f'<title>Quest {n}: {title} · Body Quests</title>\n<meta name="description" content="{desc}">\n' + rest +
    f'<main id="main"></main>\n<div class="nav"><button id="back">Back</button><span id="count"></span><button class="go" id="next">Next</button></div>\n'
    f'<script type="module" src="js/quest-{n}.js"></script>\n</body>\n</html>\n')
c = open('js/course.js', encoding='utf-8').read()
c2 = re.sub(r"(\{ n: %s, [^}]*?)( \})" % n, lambda m: m.group(1) + ("" if "href" in m.group(1) else f", href: 'quest-{n}.html'") + m.group(2), c)
open('js/course.js', 'w', encoding='utf-8').write(c2)
r = open('js/review.js', encoding='utf-8').read()
if f'quest-{n}-quiz.js' not in r:
    r = r.replace("\nconst BANK = {", f"import {{ QUIZ as Q{n} }} from './quest-{n}-quiz.js';\n\nconst BANK = {{", 1) if False else r
    last = max(m.end() for m in re.finditer(r"import \{ QUIZ as Q\d+ \} from '\./quest-\d+-quiz\.js';\n", r))
    r = r[:last] + f"import {{ QUIZ as Q{n} }} from './quest-{n}-quiz.js';\n" + r[last:]
    r = re.sub(r"const BANK = \{([^}]*?) \};", lambda m: f"const BANK = {{{m.group(1)}, {n}: Q{n} }};", r, 1)
    open('js/review.js', 'w', encoding='utf-8').write(r)
s = open('sw.js', encoding='utf-8').read()
files = ['./'] + sorted(glob.glob('*.html')) + ['manifest.webmanifest', 'css/site.css'] + sorted(glob.glob('js/*.js')) + sorted(glob.glob('img/*'))
ver = int(re.search(r"body-quests-(\d+)", s).group(1)) + 1
s = re.sub(r"body-quests-\d+", f"body-quests-{ver}", s)
s = re.sub(r"const FILES = \[.*?\];", "const FILES = " + json.dumps(files) + ";", s, 1, flags=re.S)
open('sw.js', 'w', encoding='utf-8').write(s)
print('added quest', n, 'cache', ver, len(files), 'files')
