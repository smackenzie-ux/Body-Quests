#!/usr/bin/env python3
"""Rebuild the per-quest source tables on sources.html from tools/sources/N.json.
Each file: {"title": "...", "rows": [[fact, source name, url, tier]]}; tier is med, text or none."""
import json, glob, re, html
S = {'OS': 'https://openstax.org/details/books/anatomy-and-physiology'}
tiers = [('med', 'Checked against a medical reference'), ('text', 'Checked against a college textbook only'), ('none', 'Not yet checked, or an estimate')]
out = []
for f in sorted(glob.glob('tools/sources/*.json'), key=lambda p: int(re.search(r'(\d+)', p).group(1))):
    n = int(re.search(r'(\d+)\.json', f).group(1)); d = json.load(open(f, encoding='utf-8'))
    out.append(f'<h2 id="q{n}" style="margin-top:44px">Quest {n}: {d["title"]}</h2>')
    for key, name in tiers:
        rows = [r for r in d['rows'] if r[3] == key]
        if not rows: continue
        out.append(f'<h3 style="margin-top:22px">{name}</h3>')
        if key == 'none':
            out.append('<ul>' + ''.join(f'<li>{r[0]}</li>' for r in rows) + '</ul>')
        else:
            out.append('<table class="src"><tbody>' + ''.join(f'<tr><td>{r[0]}</td><td><a href="{html.escape(S.get(r[2], r[2]))}">{r[1]}</a></td></tr>' for r in rows) + '</tbody></table>')
    if d.get('changed'):
        out.append('<h3 style="margin-top:22px">What the 30 December check changed</h3><ul>' + ''.join(f'<li>{c}</li>' for c in d['changed']) + '</ul>')
block = '<!--quests-->\n<section><div class="in narrow">\n' + '\n'.join(out) + '\n</div></section>\n<!--/quests-->\n'
p = 'sources.html'; s = open(p, encoding='utf-8').read()
if '<!--quests-->' in s: s = re.sub(r'<!--quests-->.*?<!--/quests-->\n', lambda m: block, s, flags=re.S)
else: s = s.replace('<section class="tint"><div class="in narrow">\n<h2>How the lessons are designed</h2>', block + '<section class="tint"><div class="in narrow">\n<h2>How the lessons are designed</h2>')
open(p, 'w', encoding='utf-8').write(s); print('sources rebuilt for', len(out), 'blocks')
