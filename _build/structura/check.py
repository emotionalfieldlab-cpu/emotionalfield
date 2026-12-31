"""Checks the built site: python3 _build/structura/check.py. Exit code 1 on any error."""
import html, json, re, sys
from collections import Counter
from pathlib import Path
from urllib.parse import unquote
H = Path(__file__).resolve().parent; R = H.parents[1]; BASE = 'https://emotionalfield.org'; E = []
pages = {f: f.read_text() for f in R.rglob('*.html') if '_build' not in f.parts}
ids = {f: set(re.findall(r'\sid="([^"]+)"', t)) for f, t in pages.items()}
def target(u):
    p = R / unquote(u).lstrip('/'); return p / 'index.html' if u.endswith('/') or p.is_dir() else p
links = 0
for f, t in pages.items():
    n = f.relative_to(R)
    for u in re.findall(r'(?:href|src)="([^"]+)"', t) + [x.split()[0] for s in re.findall(r'srcset="([^"]+)"', t) for x in s.split(',')] + re.findall(r'content="(https://emotionalfield\.org/[^"]+\.(?:jpg|png|pdf))"', t):
        u = html.unescape(u).replace(BASE, '') or '/'
        if re.match(r'(https?:|mailto:|data:)', u): continue
        links += 1; path, _, frag = u.partition('#'); path = path.split('?')[0]
        g = target(path) if path else f
        if not g.exists(): E.append(f'{n}: broken {u}')
        elif frag and g in ids and unquote(frag) not in ids[g]: E.append(f'{n}: no anchor {u}')
    for j in re.findall(r'<script type="application/ld\+json">(.*?)</script>', t, re.S):
        try: json.loads(j)
        except ValueError as x: E.append(f'{n}: JSON-LD {x}')
new = {f: t for f, t in pages.items() if f.relative_to(R).parts[0] in ('en', 'ru') and 'http-equiv="refresh"' not in t}
one = lambda p, t: re.findall(p, t)
for what, p in (('title', r'<title>(.*?)</title>'), ('description', r'name="description" content="([^"]*)"')):
    c = Counter(v for t in new.values() for v in one(p, t))
    E += [f'duplicate {what}: {v}' for v, k in c.items() if k > 1]
    if sum(c.values()) != len(new): E.append(f'{what} missing')
for f, t in new.items():
    n = f.relative_to(R); me = f'{BASE}/{n.parent.as_posix()}/'
    if one(r'rel="canonical" href="([^"]+)"', t) != [me]: E.append(f'{n}: canonical')
    alt = dict(one(r'rel="alternate" hreflang="([^"]+)" href="([^"]+)"', t))
    if alt.get(me.split('/')[3]) != me or set(alt) != {'en', 'ru', 'x-default'}: E.append(f'{n}: hreflang')
    if len(one(r'<h1[ >]', t)) != 1: E.append(f'{n}: h1')
    if re.search(r'<img(?![^>]*\salt="[^"]+")', t): E.append(f'{n}: alt')
    d = Counter(re.findall(r'\sid="([^"]+)"', t)); E += [f'{n}: duplicate id {i}' for i, k in d.items() if k > 1]
sm = re.findall(r'<loc>([^<]+)</loc>', (R / 'sitemap.xml').read_text())
E += [f'sitemap: {u}' for u in sm if not target(u.replace(BASE, '')).exists()] + [f'not in sitemap: {f}' for f in new if f'{BASE}/{f.relative_to(R).parent.as_posix()}/' not in sm]
# the text of the edition is reproduced word for word, formulas included
strip = lambda s: re.sub(r'\s+', '', html.unescape(re.sub(r'<(?:"[^"]*"|[^">])+>', '', s)))
accents = str.maketrans('\u0302\u0303\u0304\u0307\u0308', '\u02c6\u02dc\u00af\u02d9\u00a8')
words = 0
for l in ('en', 'ru'):
    for src in (H / f'source/{l}').glob('*.html'):
        s = re.sub(r'<mo[^>]*>[^<]</mo></mover>', lambda m: m[0].translate(accents), src.read_text())
        s = re.sub(r'(<mn>\d+</mn>|</mi>)<mo>\u0308</mo>(?=</msub?sup>|</msup>)', lambda m: ('\u00a8' + m[1]) if m[1] != '</mi>' else m[1] + '\u00a8', s)  # second derivatives: the dots stand over the letter
        if src.stem == 'lexicon':
            for sec in re.findall(r'<section class="lx".*?</section>', s, re.S):
                slug = re.search(r'<h3>\d+\.\s*(.*?)\s*<small>', sec)[1].lower().replace(' ', '-')
                t = pages[R / l / 'lexicon' / slug / 'index.html']; body = re.sub(r'<h3>.*?</h3>|<p class="rel">.*?</p>', '', sec, flags=re.S)
                if strip(body) not in strip(t): E.append(f'{l}/{slug}: text differs')
                words += len(re.sub('<[^>]+>', ' ', body).split())
            continue
        t = pages[R / l / 'books/structura' / src.stem / 'index.html']; got = strip(re.sub(r'<aside.*?</aside>', '', t, flags=re.S)); words += len(re.sub('<[^>]+>', ' ', s).split())
        art = strip(re.search(r'<article.*?</article>', t, re.S)[0])
        b = re.sub(r'<h1>.*?</h1>|<p class="et">.*?</p>', '', s, count=2, flags=re.S)
        if '<figure class="plate">' in b: b = re.sub(r'<figure class="plate">.*?</figure>', '', b, count=1, flags=re.S)
        if strip(b) != art: E.append(f'{l}/{src.stem}: text differs')
        for x in re.findall(r'<p class="et">.*?</p>|<figure class="plate">.*?</figure>', s, re.S)[:2]:
            if strip(x) not in got: E.append(f'{l}/{src.stem}: lead differs')
print(len(pages), 'HTML files,', links, 'internal links,', len(new), 'new pages,', words, 'words compared with the edition,', len(E), 'errors'); print('\n'.join(E[:40])); sys.exit(bool(E))
