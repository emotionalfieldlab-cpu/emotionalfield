"""STRUCTURA. Nova Editio on emotionalfield.org.
python3 _build/structura/build.py   writes book, lexicon, laboratorium and science-art pages (EN, RU),
updates sitemap.xml, footers of all pages and the archive register. No dependencies. Idempotent.
Input: source/{en,ru}/*.html (text of the final edition, verbatim), image-sizes.json, structura.css."""
import datetime, hashlib, html, json, re
import xml.etree.ElementTree as ET
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
BASE = 'https://emotionalfield.org'
DOI, CONCEPT, CORE = '10.5281/zenodo.25477777', '10.5281/zenodo.25477776', '10.5281/zenodo.25477785'
DATE = '2026-12-21'
UPDATED = '2026-12-26'
LEX_UPDATED = '2026-12-27'
MATH_UPDATED = '2026-12-31'  # pages with formulas
LIC = 'https://creativecommons.org/licenses/by-nc-nd/4.0/'
ARCH = '/archive/structura/nova-editio/'
SIZES = json.loads((HERE / 'image-sizes.json').read_text())
CH = ['campus', 'motus', 'densitas', 'velocitas', 'configuratio', 'forma', 'conservatio', 'transformatio', 'transmissio', 'perceptio', 'attentio', 'tempus', 'resonantia', 'unitas']
ORDER = ['prologus'] + CH + ['epilogus', 'lexicon', 'index-symbolicus', 'bibliographia']
RN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII']
CO = ['#B8D4F0', '#FF7833', '#A78BFA', '#00E5EF', '#65FFBA', '#FF80B5', '#B8D4F0', '#FF7833', '#00E5EF', '#A78BFA', '#D4FF00', '#65FFBA', '#FF80B5', '#B8D4F0']
COLOR = dict(zip(CH, CO))
esc = lambda s: html.escape(s, quote=True)
T = {
 'en': dict(locale='en_GB', other='ru', sub='The Architecture of Reality', author='Elena Pavlova', book='Book', lex='Lexicon', lab='Laboratorium', art='Science Art',
  desc='The full text of Elena Pavlova’s book on how motion, density and velocity give rise to form, and how form is preserved, transformed and transmitted.',
  lead='A book on how motion, density and velocity give rise to form, and how form is preserved, transformed and transmitted.',
  status='STRUCTURA develops the conceptual and research architecture of EF. The universality of the proposed architecture remains a research hypothesis. Computational models illustrate specific structural relations and do not in themselves constitute empirical validation of the universality of EF.',
  skip='Skip to content', menu='Menu', main='Main', contents='Contents', sections='Sections', read='Read the book', pdf='PDF, {p} pages', date='21 December 2026', prev='Previous', next='Next', chapter='Chapter',
  lexl='75 notions of the book: definitions, related terms and the sections where each is discussed.', labl='{n} computational experiments with their parameters, tables and results.', artl='{p} plates and {f} figures calculated for the book, each with its description.',
  cite='Cite', citation=f'Pavlova, E. (2026). STRUCTURA. Nova Editio. The Architecture of Reality. EF Editions. https://doi.org/{DOI}', rel='Related notions', where='In the book', defi='Definition', terms='Notions in this chapter', all75='All notions', difs='Boundaries between terms',
  plates='Plates', figs='Figures', plate='plate', ed='Edition and archive', arch='Files, checksums and version history', credit='© Elena Pavlova, CC BY-NC-ND 4.0', back='Contents of the book', langs=('English', 'Русский'), pages=303, fulltext='Full text',
  nav=[('/en/books/structura/', 'STRUCTURA'), ('/en/lexicon/', 'Lexicon'), ('/en/laboratorium/', 'Laboratorium'), ('/en/science-art/', 'Science Art')],
  tdesc='{la}, {na}: ', tt='{la}: {na}. Definition', from_='From the book', rights='All texts and illustrations: © Elena Pavlova, CC BY-NC-ND 4.0.',
  gl='Glossary of EF v5.0', glset='These are the notions as the book STRUCTURA uses them. The canonical terms of the theory are in the {g}.', glterm='Definition from the book STRUCTURA. Canonical term of the core: {g}.', glnone='Definition from the book STRUCTURA. The canonical terms of the core are in the {g}.'),
 'ru': dict(locale='ru_RU', other='en', sub='Архитектура организации реальности', author='Елена Павлова', book='Книга', lex='Словарь', lab='Лаборатория', art='Science Art',
  desc='Полный текст книги Елены Павловой о том, как движение, плотность и скорость образуют форму, как форма сохраняется, меняется и передаётся.',
  lead='Книга о том, как движение, плотность и скорость образуют форму, как форма сохраняется, меняется и передаётся.',
  status='STRUCTURA развивает концептуальную и исследовательскую архитектуру EF. Универсальность предлагаемой архитектуры остаётся исследовательской гипотезой. Вычислительные модели иллюстрируют отдельные структурные отношения и не являются сами по себе эмпирическим подтверждением универсальности EF.',
  skip='К содержанию', menu='Меню', main='Главное меню', contents='Содержание', sections='Разделы', read='Читать книгу', pdf='PDF, {p} страниц', date='21 декабря 2026', prev='Назад', next='Дальше', chapter='Глава',
  lexl='75 понятий книги: определения, связанные термины и разделы, где о каждом идёт речь.', labl='{n} вычислительных эксперимента: параметры, таблицы и результаты.', artl='{p} листов и {f} рисунков, рассчитанных для книги. У каждого есть описание.',
  cite='Цитировать', citation=f'Павлова Е. STRUCTURA. Nova Editio. Архитектура организации реальности. EF Editions, 2026. https://doi.org/{DOI}', rel='Связанные понятия', where='В книге', defi='Определение', terms='Понятия этой главы', all75='Все понятия', difs='Границы между терминами',
  plates='Листы', figs='Рисунки', plate='лист', ed='Издание и архив', arch='Файлы, контрольные суммы и история редакций', credit='© Елена Павлова, CC BY-NC-ND 4.0', back='Содержание книги', langs=('English', 'Русский'), pages=310, fulltext='Полный текст',
  nav=[('/ru/books/structura/', 'STRUCTURA'), ('/ru/lexicon/', 'Словарь'), ('/ru/laboratorium/', 'Лаборатория'), ('/ru/science-art/', 'Science Art')],
  tdesc='{la}, {na}: ', tt='{la}, {na}. Определение', from_='Из книги', rights='Все тексты и иллюстрации: © Елена Павлова, CC BY-NC-ND 4.0.',
  gl='глоссарии EF v5.0', glset='Здесь понятия даны так, как они используются в книге STRUCTURA. Канонические термины теории собраны в {g} (на английском).', glterm='Определение из книги STRUCTURA. Канонический термин ядра: {g} (на английском).', glnone='Определение из книги STRUCTURA. Канонические термины ядра собраны в {g} (на английском).'),
}
PERSON = json.loads(re.search(r'\{"@type": "Person", "@id".*?"url": "https://emotionalfield.org/about/"\}', (ROOT / 'index.html').read_text())[0])
HOME = (ROOT / 'index.html').read_text()
BRAND = re.search(r'<a href="/" class="e-brand".*?</a>', HOME, re.S)[0]
MARK = re.search(r'<svg class="mark".*?</svg>', BRAND, re.S)[0]
SCRIPTS = re.search(r'<script src="/assets/site.js".*?(?=</body>)', HOME, re.S)[0]
EF = {'@type': 'Thing', '@id': BASE + '/#ef', 'name': 'Emotional Field Theory (EF)', 'alternateName': ['EF', 'Теория эмоционального поля'], 'url': BASE + '/', 'sameAs': 'https://doi.org/' + CORE}

def plain(s):
    s = re.sub(r'<math.*?</math>', ' ', s, flags=re.S)
    return re.sub(r'\s+([,.;:])', r'\1', re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', s)))).strip()
def clip(s, n=158):
    if len(s) <= n: return s
    m = [x.end() for x in re.finditer(r'[.!?](?=\s)', s[:n + 1])]
    if m and m[-1] > 70: return s[:m[-1]]
    return s[:n - 1].rsplit(' ', 1)[0].rstrip(',;:. ') + '…'
def write(path, text):
    f = ROOT / path.strip('/') / 'index.html'
    f.parent.mkdir(parents=True, exist_ok=True); f.write_text(text)
def book_url(l, s=''):
    if s == 'lexicon': return f'/{l}/lexicon/'
    return f'/{l}/books/structura/' + (s + '/' if s else '')
def img(key, alt, cls='', eager=False, sizes='(max-width:800px) 90vw, 900px'):
    w, h = SIZES[key]; small = 640 if key.startswith('plates') else 800
    u = f'/assets/structura/{key}'
    return (f'<img src="{u}-{w}.webp" srcset="{u}-{small}.webp {small}w, {u}-{w}.webp {w}w" sizes="{sizes}" width="{w}" height="{h}" alt="{esc(alt)}"'
            + (' fetchpriority="high"' if eager else ' loading="lazy"') + '>')

# ---------- read the edition ----------
# Browsers place a combining accent off its letter in MathML; the spacing form of the same accent is centred.
ACCENT = {'\u0302': '\u02c6', '\u0303': '\u02dc', '\u0304': '\u00af', '\u0307': '\u02d9', '\u0308': '\u00a8'}
# Safari and Chrome read the same formula differently. The signs stay as in the edition; only attributes and nesting change:
# accents are set as accents, brackets around one line keep their size, function names add no space inside an index.
SCRIPTS_ML = ('msub', 'msup', 'msubsup')
def flat(e): return e.tag in ('mi', 'mn', 'mo', 'mtext', 'mspace') or (e.tag == 'mrow' or e.tag == 'mover' and e.get('accent')) and all(map(flat, e))
def mathml(m):
    r = ET.fromstring(m[0])
    def walk(e):
        for i, c in enumerate(list(e)):
            walk(c)
            if c.tag in ('msup', 'msubsup') and c[-1].text == '\u0308':  # a second derivative, set in the source as a superscript
                o = ET.Element('mover', accent='true'); o.append(c[0]); o.append(c[-1]); c[-1].text = '\u00a8'; c[-1].set('stretchy', 'true')
                if c.tag == 'msup': o.tail = c.tail; e[i] = c = o
                else: k = c[1]; t = c.tail; c.clear(); c.tag = 'msub'; c.tail = t; c.extend([o, k])
        if e.tag == 'mover' and e.get('accent') and e[1].tag == 'mo': e[1].set('stretchy', 'true')
        if e.tag in SCRIPTS_ML:
            for c in e[1:]:
                if c.tag == 'mo': c.set('lspace', '0em'); c.set('rspace', '0em')
        if e.tag == 'mrow' and len(e) > 2 and e[0].tag == e[-1].tag == 'mo' and e[0].text in list('([{|') and all(map(flat, e[1:-1])):
            e[0].set('stretchy', 'false'); e[-1].set('stretchy', 'false')
        for i, c in reversed(list(enumerate(e))):
            if c.tag in (*SCRIPTS_ML, 'munder') and c[0].tag == 'mo' and (c[0].text or '').isalpha() and c[0].get('rspace', '0em') != '0em':
                e.insert(i + 1, ET.Element('mspace', width=c[0].get('rspace'))); c[0].set('rspace', '0em')
    walk(r)
    return ET.tostring(r, encoding='unicode', short_empty_elements=True).replace(' />', '/>')
def load(l):
    B = {}
    for s in ORDER:
        t = (HERE / f'source/{l}/{s}.html').read_text()
        t = re.sub(r'id="fig-Fig-\s', 'id="fig-', t)
        t = t.replace('<span style="white-space: pre-wrap">&#x20;</span>', '')
        t = re.sub(r'(<mo[^>]*>)([\u0302\u0303\u0304\u0307\u0308])(</mo></mover>)', lambda m: m[1] + ACCENT[m[2]] + m[3], t)
        t = re.sub(r'<math.*?</math>', mathml, t, flags=re.S)
        h1 = re.search(r'<h1>(.*?)</h1>', t, re.S)
        la, ru = re.match(r'(.*?)\s*<small>(.*?)</small>', h1[1], re.S).groups()
        body = t[h1.end():]
        B[s] = dict(la=plain(la), name=plain(ru), body=body, secs=[(i, n, plain(a), plain(b)) for i, n, a, b in re.findall(r'<h2 id="([^"]+)"><span class="no">([^<]*)</span>\s*(.*?)\s*<small>(.*?)</small></h2>', body, re.S)])
    return B
def load_terms(l, B):
    out = []; group = ''
    for g, sec in re.findall(r'<h2>(.*?)</h2>|(<section class="lx".*?</section>)', B['lexicon']['body'], re.S):
        if g: group = plain(re.sub('<small>.*', '', g, flags=re.S)), plain(re.search('<small>(.*?)</small>', g, re.S)[1]); continue
        n, la, nm = re.search(r'id="lex-(\d+)"><h3>\d+\.\s*(.*?)\s*<small>(.*?)</small></h3>', sec, re.S).groups()
        rel = re.search(r'<p class="rel">(.*?)</p>', sec, re.S)
        body = re.sub(r'<p class="rel">.*?</p>|</section>$', '', sec[sec.index('</h3>') + 5:], flags=re.S)
        nm = plain(nm); eng = ''
        if l == 'ru': nm, eng = [x.strip() for x in nm.split(' · ')]
        out.append(dict(n=n, la=plain(la), slug=plain(la).lower().replace(' ', '-'), name=nm, eng=eng, group=group, body=body, rel=[x.strip() for x in plain(rel[1]).lstrip('→ ').split(',')] if rel else []))
    return out
BOOK = {l: load(l) for l in T}
TERMS = {l: load_terms(l, BOOK[l]) for l in T}
SLUG = {t['la']: t['slug'] for t in TERMS['en']}
assert [t['slug'] for t in TERMS['en']] == [t['slug'] for t in TERMS['ru']] and len(SLUG) == 75
LAT = re.compile(r'(?<![A-Za-zА-Яа-яЁё])(' + '|'.join(sorted(map(re.escape, SLUG), key=len, reverse=True)) + r')(?![A-Za-zА-Яа-яЁё])')

def sections(l):
    """(chapter slug, section id, number, latin, name, plain text, html)"""
    for s in CH:
        parts = re.split(r'(?=<h2 id=")', BOOK[l][s]['body'])
        for p in parts[1:]:
            i, n, la, nm = next(x for x in BOOK[l][s]['secs'] if p.startswith(f'<h2 id="{x[0]}"'))
            yield s, i, n, la, nm, plain(re.sub(r'<h2.*?</h2>', '', p, flags=re.S)), p
SECS = {l: list(sections(l)) for l in T}
def discussed(l, t, limit=8):
    """Sections where a notion is discussed: named in the heading, written as a Latin term, or frequent in the text."""
    words = [w.strip().lower() for w in t['name'].split('/')]
    pats = []
    for w in words:
        first = w.split()
        if l == 'ru': pats.append(r'\b' + r'\s+'.join((x if len(x) < 5 else x[:-2]) + r'\w*' for x in first))
        else: pats.append(r'\b' + re.escape(w) + r's?\b')
    pat = re.compile('|'.join(pats), re.I); lat = re.compile(r'\b' + re.escape(t['la']) + r'\b')
    out = []
    for s, i, n, la, nm, tx, _ in SECS[l]:
        c = len(pat.findall(tx)); score = c + 4 * len(lat.findall(tx)) + (12 if lat.search(la) else 0) + (6 if pat.search(nm) else 0) + (4 if s == t['slug'] and c else 0)
        if score >= 3: out.append((score, s, i, n, la, nm))
    out.sort(key=lambda x: -x[0])
    keep = out[:limit]
    return sorted(keep, key=lambda x: [int(v) for v in x[3].split('.')])

# ---------- shell ----------
def crumbs(items):
    return {'@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': k + 1, 'name': a, 'item': BASE + u} for k, (a, u) in enumerate(items)]}
def book_ld(l, full=False):
    q = T[l]; u = BASE + book_url(l)
    d = {'@type': 'Book', '@id': u + '#book', 'name': f'STRUCTURA. Nova Editio. {q["sub"]}', 'url': u, 'inLanguage': l, 'author': {'@id': PERSON['@id']}, 'identifier': {'@type': 'PropertyValue', 'propertyID': 'DOI', 'value': DOI, 'url': 'https://doi.org/' + DOI}, 'sameAs': 'https://doi.org/' + DOI}
    if full:
        o = q['other']
        d |= {'description': q['desc'], 'bookEdition': 'Nova Editio', 'bookFormat': 'https://schema.org/EBook', 'numberOfPages': q['pages'], 'datePublished': DATE, 'license': LIC, 'isAccessibleForFree': True, 'copyrightHolder': {'@id': PERSON['@id']}, 'publisher': {'@type': 'Organization', 'name': 'EF Editions', 'url': BASE + '/editions/'}, 'image': f'{BASE}/assets/structura/cover-{l}-960.webp', 'about': {'@id': EF['@id']}, 'isBasedOn': 'https://doi.org/' + CORE,
              ('translationOfWork' if l == 'en' else 'workTranslation'): {'@id': BASE + book_url(o) + '#book'},
              'encoding': {'@type': 'MediaObject', 'contentUrl': f'{BASE}{ARCH}STRUCTURA_{l.upper()}_NOVA_EDITIO_DIGITAL.pdf', 'encodingFormat': 'application/pdf'},
              'hasPart': [{'@type': 'Chapter', '@id': BASE + book_url(l, s) + '#chapter', 'name': f'{BOOK[l][s]["la"]}. {BOOK[l][s]["name"]}', 'url': BASE + book_url(l, s), 'position': k + 1} for k, s in enumerate(ORDER) if s != 'lexicon']}
    return d
def image_ld(key, name, cap, l, page):
    w, h = SIZES[key]
    return {'@type': 'ImageObject', 'contentUrl': f'{BASE}/assets/structura/{key}-{w}.webp', 'width': w, 'height': h, 'name': name, 'caption': cap, 'inLanguage': l, 'creator': {'@id': PERSON['@id']}, 'creditText': 'Elena Pavlova, STRUCTURA', 'copyrightNotice': '© Elena Pavlova', 'license': LIC, 'acquireLicensePage': BASE + '/publications/', 'isPartOf': {'@id': BASE + book_url(l) + '#book'}, 'mainEntityOfPage': BASE + page}
URLS = {}
def page(l, path, title, desc, body, graph, og, color='#B8D4F0', kind='article', extra=''):
    """path is language independent, for example books/structura/motus"""
    q = T[l]; me = f'/{l}/{path}/'; alt = f'/{q["other"]}/{path}/'
    if len(title) > 70: title = title.replace(', ' + q['author'], '')
    URLS.setdefault(path, {})[l] = me
    links = ''.join(f'<a href="{u}"{" aria-current=page" if me == u or (n == "STRUCTURA" and "/books/" in me) else ""}>{n}</a>' for u, n in q['nav'])
    links += ''.join(f'<a href="{u}"{h}>{n}</a>' for u, n, h in ((('/theory/v5/', 'Theory', ''), ('/editions/', 'Editions', ''), ('/about/', 'About', '')) if l == 'en' else (('/publications/structural-organization/EF_v5_0_Structural_Organization_of_Reality_RU.pdf', 'Теория, PDF', ''), ('/editions/', 'Editions', ' hreflang="en"'), ('/about/', 'About', ' hreflang="en"'))))
    lang = '<nav class="e-lang" aria-label="Language">' + ''.join(f'<a href="{me if k == l else alt}" hreflang="{k}" lang="{k}"{" aria-current=true" if k == l else ""}>{k.upper()}</a>' for k in ('en', 'ru')) + '</nav>'
    ld = json.dumps({'@context': 'https://schema.org', '@graph': graph + [PERSON, EF]}, ensure_ascii=False).replace('</', '<\\/')
    write(me, f'''<!DOCTYPE html>
<html lang="{l}" style="--c:{color}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<meta name="author" content="Elena Pavlova">
<link rel="canonical" href="{BASE}{me}">
<link rel="alternate" hreflang="en" href="{BASE}/en/{path}/"><link rel="alternate" hreflang="ru" href="{BASE}/ru/{path}/"><link rel="alternate" hreflang="x-default" href="{BASE}/en/{path}/">
<meta property="og:type" content="{kind}"><meta property="og:site_name" content="Emotional Field Theory"><meta property="og:title" content="{esc(title)}"><meta property="og:description" content="{esc(desc)}"><meta property="og:url" content="{BASE}{me}"><meta property="og:locale" content="{q['locale']}"><meta property="og:locale:alternate" content="{T[q['other']]['locale']}"><meta property="og:image" content="{BASE}/assets/structura/og/{og}-{l}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="{esc(title)}"><meta name="twitter:card" content="summary_large_image">
{extra}<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/fonts.css"><link rel="stylesheet" href="/assets/ef5.css"><link rel="stylesheet" href="/assets/structura.css">
<script type="application/ld+json">{ld}</script>
</head>
<body>
<a class="skip" href="#main">{q['skip']}</a>
<header class="e-nav"><div class="e-w">{BRAND}<nav class="e-links" aria-label="{q['main']}">{links}</nav>{lang}<details class="e-menu"><summary>{q['menu']}</summary><nav aria-label="{q['main']}">{links}</nav></details></div></header>
<main id="main">
{body}
</main>
{footer(l)}
{SCRIPTS}</body>
</html>
''')
ST_NAV = '<nav aria-label="STRUCTURA"><b>STRUCTURA</b><a href="/en/books/structura/">Read the book</a><a href="/ru/books/structura/" hreflang="ru" lang="ru">Читать по-русски</a><a href="/en/lexicon/">Lexicon</a><a href="/en/laboratorium/">Laboratorium</a><a href="/en/science-art/">Plates and figures</a><a href="/archive/">Archive</a></nav>'
def footer(l):
    if l == 'en':
        f = with_book_nav(re.search(r'<footer class="e-foot">.*?</footer>', HOME, re.S)[0])
        return re.sub(r'(<p class="e-legal">).*?</p>', r'\1© 2026 Elena Pavlova. STRUCTURA and EF v5.0 are published under <a rel="license" href="' + LIC + '">CC BY-NC-ND 4.0</a>.</p>', f)
    n = lambda t, a: f'<nav aria-label="{t}"><b>{t}</b>' + ''.join(f'<a href="{u}"{x}>{b}</a>' for u, b, x in a) + '</nav>'
    en = ' hreflang="en"'
    return ('<footer class="e-foot"><div class="e-w"><div class="e-fg"><div>' + MARK + '<p>Emotional Field Theory<br>Елена Павлова, Ташкент</p></div>'
      + n('STRUCTURA', [('/ru/books/structura/', 'Читать книгу', ''), ('/en/books/structura/', 'Read in English', en), ('/ru/lexicon/', 'Словарь', ''), ('/ru/laboratorium/', 'Лаборатория', ''), ('/ru/science-art/', 'Листы и рисунки', ''), ('/archive/', 'Архив', en)])
      + n('EF v5.0', [('/publications/structural-organization/EF_v5_0_Structural_Organization_of_Reality_RU.pdf', 'Полный текст, PDF', ''), ('/theory/v5/', 'Full text', en), ('/laws/v5/', 'Twelve laws', en), ('https://doi.org/' + CORE, 'DOI', '')])
      + n('Сайт', [('/', 'Emotional Field Theory', en), ('/publications/', 'Publications', en), ('/about/', 'About', en), ('/privacy/', 'Privacy', en)])
      + n('Контакты', [('https://t.me/emotionalfield', 'Telegram', ''), ('https://www.linkedin.com/in/elena-pavlova-238922407', 'LinkedIn', ''), ('https://orcid.org/0009-0008-0372-166X', 'ORCID', ''), ('mailto:emotionalfield.lab@gmail.com', 'Email', '')])
      + f'</div><p class="e-legal">© 2026 Елена Павлова. STRUCTURA и EF v5.0 опубликованы под лицензией <a rel="license" href="{LIC}">CC BY-NC-ND 4.0</a>.</p></div></footer>')
def with_book_nav(t):
    t = t.replace(ST_NAV + '\n', '')
    return t.replace('<nav aria-label="EF v5.0"><b>', ST_NAV + '\n<nav aria-label="EF v5.0"><b>', 1)
MENU = '<a href="/en/books/structura/">STRUCTURA</a><a href="/theory/v5/"'
def with_menu(t):
    """The book comes first in the main menu of every page outside /en and /ru."""
    t = re.sub(r'(<nav (?:class="e-links" )?aria-label="Main">)<a href="/theory/v5/"', lambda m: m[1] + MENU, t)
    return re.sub(r'(<nav aria-label="Main">(?:(?!</nav>).)*<a href="/glossary/v5/"[^>]*>)Glossary</a>', r'\1Glossary of EF v5.0</a>', t)
def subnav(l, cur):
    q = T[l]
    return '<nav class="sub" aria-label="STRUCTURA">' + ''.join(f'<a href="{u}"{" aria-current=page" if k == cur else ""}>{n}</a>' for k, (u, n) in zip(('book', 'lex', 'lab', 'art'), [(book_url(l), 'STRUCTURA'), (f'/{l}/lexicon/', q['lex']), (f'/{l}/laboratorium/', q['lab']), (f'/{l}/science-art/', q['art'])])) + '</nav>'

# ---------- chapter bodies ----------
def key_of(src):
    m = re.search(r'/assets/(fig-en|fig-ru|plates)/(.+)\.svg', src); return f'{m[1]}/{m[2]}'
def figures(l, s):
    out = []
    for m in re.finditer(r'<figure (?:id="([^"]+)"|class="(plate)")><img src="([^"]+)" alt="([^"]*)"[^>]*><figcaption><b>(.*?)</b>(.*?)</figcaption></figure>', BOOK[l][s]['body'], re.S):
        i, pl, src, alt, lab, cap = m.groups(); key = key_of(src)
        out.append(dict(id=i or 'plate-' + key.split('/')[1][1:], plate=bool(pl), key=key, alt=html.unescape(alt), lab=plain(lab), cap=cap.strip(), at=m.start(), ch=s))
    return out
FIGS = {l: {s: figures(l, s) for s in CH} for l in T}
for l in T:
    assert sum(len(v) for v in FIGS[l].values()) == sum(BOOK[l][s]['body'].count('<figure') for s in CH)
def figure_html(f, sizes, eager=False, a=True):
    w = SIZES[f['key']][0]; im = img(f['key'], f['alt'], eager=eager, sizes=sizes)
    return f'<a href="/assets/structura/{f["key"]}-{w}.webp">{im}</a>' if a else im
def labs(l):
    out = []
    for s in CH:
        b = BOOK[l][s]['body']
        for m in re.finditer(r'<p class="lab">(.*?)</p>', b):
            h = [x for x in re.finditer(r'<h2 id="([^"]+)"><span class="no">([^<]*)</span>\s*(.*?)\s*<small>(.*?)</small></h2>', b[:m.start()], re.S)][-1]
            end = b.find('<h2 id=', m.end()); end = end if end > 0 else len(b)
            nl = b.find('<p class="lab">', m.end()); end = min(end, nl) if nl > 0 else end
            seg = b[m.end():end]; paras = [p for p in re.findall(r'<p>(.*?)</p>', seg, re.S) if len(plain(p)) > 60 and plain(p)[0].isalpha() and '<math' not in p and not plain(p).endswith(':')]
            fg = next((f for f in FIGS[l][s] if m.end() < f['at'] < end and not f['plate']), None)
            no = plain(m[1]); out.append(dict(ch=s, no=no, id='lab-' + no.split()[-1].replace('.', '-'), sec=h[1], num=h[2], name=plain(h[4]), text=paras[0] if paras else '', fig=fg))
    return out
LABS = {l: labs(l) for l in T}
assert len(LABS['en']) == len(LABS['ru'])
def link_terms(l, h):
    """First mention of a Latin notion in each section becomes a link to the lexicon. Text is not changed."""
    seen = set()
    def para(m):
        def one(k):
            if k[1] in seen: return k[0]
            seen.add(k[1]); return f'<a href="/{l}/lexicon/{SLUG[k[1]]}/">{k[1]}</a>'
        return m[1] + ''.join(x if x.startswith('<') else LAT.sub(one, x) for x in re.split(r'(<math.*?</math>|<[^>]+>)', m[2], flags=re.S)) + '</p>'
    return re.sub(r'(<p>)((?:(?!</p>).)*)</p>', para, h, flags=re.S)
def chapter_body(l, s):
    b = BOOK[l][s]['body']
    b = re.sub(r'<p class="et">.*?</p>', '', b, count=1, flags=re.S)
    first = True
    def fig(m):
        nonlocal first
        f = next(x for x in FIGS[l][s] if x['key'] == key_of(m[0]))
        if f['plate'] and first: first = False; return ''
        return f'<figure id="{f["id"]}"{" class=plate" if f["plate"] else ""}>' + figure_html(f, '(max-width:800px) 90vw, ' + ('560px' if f['plate'] else '900px')) + re.search(r'<figcaption>.*?</figcaption>', m[0], re.S)[0] + '</figure>'
    if s in CH: b = re.sub(r'<figure.*?</figure>', fig, b, flags=re.S)
    b = re.sub(r'<p class="lab">(.*?)</p>', lambda m: f'<p class="lab" id="lab-{plain(m[1]).split()[-1].replace(".", "-")}">{m[1]}</p>', b)
    b = b.replace('<div class="tw">', '<div class="tw" tabindex="0">').replace('<div class="eq"', '<div class="eq" tabindex="0"').replace('<div class="eq key"', '<div class="eq key" tabindex="0"')
    parts = re.split(r'(?=<h2)', b)
    return ''.join(link_terms(l, p) for p in parts).strip()

def chapter_label(l, s):
    return f'{T[l]["chapter"]} {RN[CH.index(s)]}' if s in CH[1:] else ''
def build_book(l):
    q = T[l]; B = BOOK[l]; home = (f'STRUCTURA', book_url(l))
    # landing
    rows = ''
    for s in ORDER:
        if s == 'lexicon': continue
        c = COLOR.get(s, 'transparent'); secs = B[s]['secs']
        d = f'<details><summary>{q["sections"]}: {len(secs)}</summary><ol>' + ''.join(f'<li><a href="{book_url(l, s)}#{i}">{n} {esc(b)}</a></li>' for i, n, a, b in secs) + '</ol></details>' if secs else ''
        rows += f'<li style="--c:{c}"><span class="no{"" if s in CH else " z"}">{RN[CH.index(s)] if s in CH else ""}</span><div><h3><a href="{book_url(l, s)}">{B[s]["la"]}</a></h3><p>{esc(B[s]["name"])}</p></div>{d}</li>'
    npl = sum(f['plate'] for v in FIGS[l].values() for f in v); nf = sum(not f['plate'] for v in FIGS[l].values() for f in v)
    lead = {'lexl': q['lexl'], 'labl': q['labl'].format(n=len(LABS[l])), 'artl': q['artl'].format(p=npl, f=nf)}
    pdf = f'{ARCH}STRUCTURA_{l.upper()}_NOVA_EDITIO_DIGITAL.pdf'
    body = f'''<section class="band ink bookhero"><div class="e-w">{subnav(l, 'book')}<div class="split sh"><figure class="post"><img src="/assets/structura/cover-{l}-960.webp" srcset="/assets/structura/cover-{l}-480.webp 480w, /assets/structura/cover-{l}-960.webp 960w" sizes="(max-width:800px) 80vw, 560px" width="960" height="1249" alt="STRUCTURA. Nova Editio. {q['sub']}. {q['author']}" fetchpriority="high"></figure><div><h1 class="bt">STRUCTURA</h1><span class="bar"></span><p class="lead">{q['sub']}. {q['lead']}</p><p class="acts"><a class="btn" href="{book_url(l, 'prologus')}">{q['read']}</a><a href="{pdf}">{q['pdf'].format(p=q['pages'])}</a></p><p class="by">{q['author']} · Nova Editio · {q['date']}<br>DOI <a href="https://doi.org/{DOI}">{DOI}</a></p></div></div></div></section>
<section class="band paper" id="contents"><div class="e-w"><h2 class="sm">{q['contents']}</h2><ol class="chs">{rows}</ol></div></section>
<section class="band blue"><div class="e-w"><div class="doors"><a href="/{l}/lexicon/"><b>{q['lex']}</b><span>{lead['lexl']}</span></a><a href="/{l}/laboratorium/"><b>{q['lab']}</b><span>{lead['labl']}</span></a><a href="/{l}/science-art/"><b>{q['art']}</b><span>{lead['artl']}</span></a></div></div></section>
<section class="band paper"><div class="e-w"><div class="split t"><h2>{q['ed']}</h2><div><p class="stat">{q['status']}</p><div class="cite"><b>{q['cite']}</b><p>{esc(q['citation'])}</p></div><p class="next"><a href="/archive/">{q['arch']}</a><a href="https://doi.org/{DOI}">Zenodo</a></p></div></div></div></section>'''
    hw = ''.join(f'<meta name="{a}" content="{esc(b)}">' for a, b in (('citation_title', f'STRUCTURA. Nova Editio. {q["sub"]}'), ('citation_author', 'Pavlova, Elena'), ('citation_publication_date', DATE.replace('-', '/')), ('citation_doi', DOI), ('citation_publisher', 'EF Editions'), ('citation_language', l), ('citation_pdf_url', BASE + pdf))) + '\n'
    page(l, 'books/structura', f'STRUCTURA. {q["sub"]}. {q["fulltext"]}, {q["author"]}', q['desc'], body, [book_ld(l, True), crumbs([home])], 'book', kind='book', extra=hw)
    # chapters
    seq = [s for s in ORDER]
    for k, s in enumerate(seq):
        if s == 'lexicon': continue
        c = B[s]; lab = chapter_label(l, s); figs = FIGS[l].get(s, []); hero = figs[0] if figs else None
        et = re.search(r'<p class="et">(.*?)</p>', c['body'], re.S)
        first = plain((re.search(r'<p>(.*?)</p>', c['body'], re.S) or ['', ''])[1])
        names = [b for _, _, _, b in c['secs']]
        if s in CH:
            desc = f'{c["la"]}. {c["name"]}. {q["fulltext"]}: ' + '; '.join(x[0].lower() + x[1:] for x in names)
            if len(desc) > 160: desc = desc[:158].rsplit(';', 1)[0] + '…'
        else: desc = clip(f'{c["la"]}. {c["name"]}. STRUCTURA, {q["author"]}. ' + (first if len(first) > 40 else ''))
        head = f'<h1>{c["la"]}<small>{esc(c["name"])}</small></h1><span class="bar"></span>' + (f'<p class="et">{et[1]}</p>' if et else '')
        plate = f'<figure class="plate" id="{hero["id"]}">{figure_html(hero, "(max-width:800px) 300px, 440px", True)}<figcaption><b>{hero["lab"]}</b> {hero["cap"]}</figcaption></figure>' if hero else ''
        top = f'<section class="band ink sthead"><div class="e-w">{subnav(l, "book")}' + (f'<div class="split"><div>{head}</div>{plate}</div>' if plate else head) + '</div></section>'
        body = chapter_body(l, s)
        toc = f'<nav class="toc" aria-label="{q["sections"]}"><b>{lab or q["sections"]}</b>' + ''.join(f'<a href="#{i}">{n} {esc(b)}</a>' for i, n, a, b in c['secs']) + f'<a class="g" href="{book_url(l)}#contents">{q["back"]}</a></nav>'
        if not c['secs']: toc = f'<nav class="toc" aria-label="STRUCTURA"><a class="g" href="{book_url(l)}#contents">{q["back"]}</a></nav>'
        used = [t for t in TERMS[l] if f'/{l}/lexicon/{t["slug"]}/"' in body or t['slug'] == s]
        terms = f'<h2>{q["terms"]}</h2><p>' + ', '.join(f'<a href="/{l}/lexicon/{t["slug"]}/">{t["la"]}</a> ({esc(t["name"].lower())})' for t in used) + '</p>' if s in CH and used else ''
        cite = f'<div class="cite"><b>{q["cite"]}</b><p>{esc(q["citation"])}</p></div>'
        pv = seq[k - 1] if k else None; nx = seq[k + 1] if k + 1 < len(seq) else None
        a = lambda x, w: f'<a href="{book_url(l, x)}"><small>{w}</small>{B[x]["la"]}</a>' if x else '<span></span>'
        body = f'{top}<section class="band paper"><div class="e-w"><div class="read">{toc}<div><article class="text bk">{body}</article><aside class="text bk">{terms}{cite}</aside></div></div></div></section><section class="band ink next2"><div class="e-w"><nav class="pn" aria-label="STRUCTURA">{a(pv, q["prev"])}{a(nx, q["next"])}</nav></div></section>'
        me = book_url(l, s)
        ch = {'@type': 'Chapter', '@id': BASE + me + '#chapter', 'name': f'{c["la"]}. {c["name"]}', 'headline': f'{c["la"]}. {c["name"]}', 'description': desc, 'url': BASE + me, 'position': k + 1, 'inLanguage': l, 'isPartOf': {'@id': BASE + book_url(l) + '#book'}, 'author': {'@id': PERSON['@id']}, 'datePublished': DATE, 'license': LIC, 'isAccessibleForFree': True}
        if used: ch['about'] = [{'@type': 'DefinedTerm', '@id': f'{BASE}/{l}/lexicon/{t["slug"]}/#term', 'name': t['la']} for t in used]
        if hero: ch['image'] = f'{BASE}/assets/structura/{hero["key"]}-1280.webp'
        g = [ch, book_ld(l), crumbs([home, (c['la'], me)])] + [image_ld(f['key'], f['lab'], f['alt'], l, me) for f in figs]
        page(l, f'books/structura/{s}', f'{c["la"]}. {c["name"]} | STRUCTURA' + (f', {q["author"]}' if s == 'epilogus' else ''), desc, body, g, s if s in CH else 'book', COLOR.get(s, '#B8D4F0'))
CANON = dict(re.findall(r'<div id="([^"]+)"><dt><a [^>]*>([^<]+)</a>', (ROOT / 'glossary/v5/index.html').read_text()))
def canon(l, slug=None):
    """Tells the lexicon of the book from the canonical glossary of the core and links the two."""
    q = T[l]; h = ' hreflang="en"' if l == 'ru' else ''
    if slug in CANON: return q['glterm'].format(g=f'<a href="/glossary/v5/#{slug}"{h}>{CANON[slug]}, EF v5.0</a>')
    return q['glnone' if slug else 'glset'].format(g=f'<a href="/glossary/v5/"{h}>{q["gl"]}</a>')
def build_lexicon(l):
    q = T[l]; ts = TERMS[l]; by = {t['la']: t for t in ts}; u = f'/{l}/lexicon/'; home = ('STRUCTURA', book_url(l))
    out = ''; g0 = None
    for t in ts:
        if t['group'] != g0:
            out += ('</dl>' if g0 else '') + f'<h2 class="sm" style="margin-top:96px">{t["group"][1]}</h2><dl class="gl" style="margin-top:0">'; g0 = t['group']
        d = re.search(r'<p>(.*?)</p>', t['body'], re.S)[1]
        out += f'<div id="{t["slug"]}"><dt><a href="{u}{t["slug"]}/">{t["la"]}</a><span>{esc(t["name"])}</span></dt><dd>{d}</dd></div>'
    out += '</dl>'
    dist = BOOK[l]['lexicon']['body']; dist = dist[dist.index('<h2>DISTINCTIO'):]
    dist = re.sub(r'<h2>.*?</h2>', '', dist, count=1, flags=re.S).replace('<div class="tw">', '<div class="tw" tabindex="0">')
    body = f'<section class="band ink sthead"><div class="e-w">{subnav(l, "lex")}<h1>LEXICON<small>{q["lexl"]}</small></h1><p class="canon">{canon(l)}</p></div></section><section class="band paper"><div class="e-w"><div style="margin-top:-96px">{out}</div></div></section><section class="band paper edge" id="distinctio"><div class="e-w"><div class="split t"><h2 class="sm">{q["difs"]}</h2><div class="text bk">{dist}</div></div></div></section>'
    sid = BASE + u + '#set'
    tset = {'@type': 'DefinedTermSet', '@id': sid, 'name': 'STRUCTURA. Lexicon', 'url': BASE + u, 'inLanguage': l, 'author': {'@id': PERSON['@id']}, 'license': LIC, 'isPartOf': {'@id': BASE + book_url(l) + '#book'}, 'about': {'@id': EF['@id']}, 'hasDefinedTerm': [{'@type': 'DefinedTerm', '@id': f'{BASE}{u}{t["slug"]}/#term', 'name': t['la'], 'url': f'{BASE}{u}{t["slug"]}/'} for t in ts]}
    title = {'en': 'Lexicon: 75 notions of STRUCTURA with definitions', 'ru': 'Словарь: 75 понятий STRUCTURA с определениями'}[l]
    page(l, 'lexicon', f'{title}, {q["author"]}', clip(q['lexl'] + ' ' + ', '.join(t['name'].lower() for t in ts[:14])), body, [tset, book_ld(l), crumbs([home, (q['lex'], u)])], 'lexicon')
    for k, t in enumerate(ts):
        me = f'{u}{t["slug"]}/'; o = next(x for x in TERMS[q['other']] if x['slug'] == t['slug'])
        names = [t['name']] + ([o['name']] if l == 'en' else [t['eng']])
        rel = ''.join(f'<a href="{u}{by[r]["slug"]}/"><b style="font-size:26px">{r}</b><span>{esc(by[r]["name"])}</span></a>' for r in t['rel'] if r in by)
        sec = discussed(l, t); secs = ''.join(f'<li><span>{n}</span><a href="{book_url(l, s)}#{i}">{esc(nm)}<small>{BOOK[l][s]["la"]}</small></a></li>' for _, s, i, n, la, nm in sec)
        if t['slug'] in CH: secs = f'<li><span>{RN[CH.index(t["slug"])] or "&nbsp;"}</span><a href="{book_url(l, t["slug"])}"><b>{t["la"]}</b><small>{esc(BOOK[l][t["slug"]]["name"])}</small></a></li>' + secs
        pv, nx = ts[k - 1] if k else None, ts[k + 1] if k + 1 < len(ts) else None
        a = lambda x, w: f'<a href="{u}{x["slug"]}/"><small>{w}</small>{x["la"]}</a>' if x else '<span></span>'
        body = (f'<section class="band ink sthead"><div class="e-w">{subnav(l, "lex")}<h1>{t["la"]}<small>{esc(t["name"])}</small></h1></div></section>'
          f'<section class="band paper"><div class="e-w"><div class="split"><div><h2 class="sm">{q["defi"]}</h2><div class="tdef text bk">{t["body"]}</div><p class="canon">{canon(l, t["slug"])}</p></div>' + (f'<div><h2 class="sm">{q["where"]}</h2><ol class="secs">{secs}</ol></div>' if secs else '') + '</div></div></section>'
          + (f'<section class="band blue"><div class="e-w"><h2 class="sm">{q["rel"]}</h2><div class="doors" style="grid-template-columns:repeat(auto-fit,minmax(210px,1fr))">{rel}</div></div></section>' if rel else '')
          + f'<section class="band ink next2"><div class="e-w"><nav class="pn" aria-label="{q["lex"]}">{a(pv, q["prev"])}{a(nx, q["next"])}</nav><p class="next"><a href="{u}#{t["slug"]}">{q["all75"]}</a></p></div></section>')
        df = plain(re.search(r'<p>(.*?)</p>', t['body'], re.S)[1])
        term = {'@type': 'DefinedTerm', '@id': BASE + me + '#term', 'name': t['la'], 'alternateName': names, 'termCode': t['n'], 'description': ' '.join(plain(p) for p in re.findall(r'<p>(.*?)</p>', t['body'], re.S)), 'url': BASE + me, 'inLanguage': l, 'inDefinedTermSet': {'@id': sid}}
        if sec: term['subjectOf'] = [{'@type': 'Chapter', '@id': BASE + book_url(l, s) + '#chapter'} for s in dict.fromkeys(x[1] for x in sec)]
        page(l, f'lexicon/{t["slug"]}', q['tt'].format(la=t['la'], na=t['name']) + ' | STRUCTURA', clip(q['tdesc'].format(la=t['la'], na=t['name'].lower()) + df[0].lower() + df[1:]), body, [term, {'@type': 'DefinedTermSet', '@id': sid, 'name': 'STRUCTURA. Lexicon', 'url': BASE + u}, book_ld(l), crumbs([home, (q['lex'], u), (t['la'], me)])], 'lexicon')
def build_lab(l):
    q = T[l]; u = f'/{l}/laboratorium/'; out = ''
    for x in LABS[l]:
        href = f'{book_url(l, x["ch"])}#{x["id"]}'; f = x['fig']
        out += f'<article id="{x["id"]}" style="--c:{COLOR[x["ch"]]}"><div><span class="no">{x["no"]}</span><h3><a href="{href}">{esc(x["name"])}</a></h3><p>{x["text"]}</p><p><a href="{book_url(l, x["ch"])}">{BOOK[l][x["ch"]]["la"]}. {esc(BOOK[l][x["ch"]]["name"])}</a></p></div>' + (f'<figure><a href="{href}">{figure_html(f, "(max-width:800px) 90vw, 740px", a=False)}</a><figcaption><b>{f["lab"]}</b> {f["cap"]}</figcaption></figure>' if f else '') + '</article>'
    lead = q['labl'].format(n=len(LABS[l]))
    body = f'<section class="band ink sthead"><div class="e-w">{subnav(l, "lab")}<h1>LABORATORIUM<small>{lead}</small></h1></div></section><section class="band paper"><div class="e-w labs">{out}<p class="stat">{q["status"]}</p></div></section>'
    g = [{'@type': 'CollectionPage', 'name': 'STRUCTURA. Laboratorium', 'url': BASE + u, 'inLanguage': l, 'author': {'@id': PERSON['@id']}, 'isPartOf': {'@id': BASE + book_url(l) + '#book'}, 'mainEntity': {'@type': 'ItemList', 'itemListElement': [{'@type': 'ListItem', 'position': k + 1, 'name': f'{x["no"]}. {x["name"]}', 'url': f'{BASE}{book_url(l, x["ch"])}#{x["id"]}'} for k, x in enumerate(LABS[l])]}}, book_ld(l), crumbs([('STRUCTURA', book_url(l)), (q['lab'], u)])]
    page(l, 'laboratorium', {'en': 'Laboratorium: computational experiments of STRUCTURA', 'ru': 'Лаборатория: вычислительные эксперименты STRUCTURA'}[l] + f', {q["author"]}', clip(lead + ' ' + '; '.join(x['name'] for x in LABS[l])), body, g, 'laboratorium')
def build_art(l):
    q = T[l]; u = f'/{l}/science-art/'; pl = [f for s in CH for f in FIGS[l][s] if f['plate']]; fg = [f for s in CH for f in FIGS[l][s] if not f['plate']]
    def item(f, sizes, eager=False):
        href = f'{book_url(l, f["ch"])}#{f["id"]}'
        return f'<figure id="{f["id"]}"><a href="{href}">{figure_html(f, sizes, eager, a=False)}</a><figcaption><b><a href="{href}">{f["lab"]}</a></b> {f["cap"]}<span class="cr">{q["credit"]}</span></figcaption></figure>'
    out = f'<h2>{q["plates"]}</h2><div class="gal" style="margin-top:48px">' + ''.join(item(f, '(max-width:800px) 45vw, 320px', f is pl[0]) for f in pl) + '</div>'
    for s in CH:
        out += f'<section class="gch"><h2 class="sm"><a href="{book_url(l, s)}">{BOOK[l][s]["la"]}. {esc(BOOK[l][s]["name"])}</a></h2><div class="gal f">' + ''.join(item(f, '(max-width:560px) 90vw, (max-width:1000px) 45vw, 430px') for f in FIGS[l][s] if not f['plate']) + '</div></section>'
    lead = q['artl'].format(p=len(pl), f=len(fg))
    body = f'<section class="band ink sthead"><div class="e-w">{subnav(l, "art")}<h1>SCIENCE ART<small>{lead}</small></h1><p class="et" style="margin-top:32px">{q["rights"]}</p></div></section><section class="band paper"><div class="e-w">{out}</div></section><section class="band ink next2"><div class="e-w"><p class="acts" style="margin:0"><a class="btn" href="{book_url(l)}">STRUCTURA</a><a href="/science-art/">{ {"en": "Twelve Science Art sheets", "ru": "Двенадцать листов Science Art, на английском"}[l] }</a></p></div></section>'
    g = [{'@type': 'ImageGallery', 'name': 'STRUCTURA. Science Art', 'url': BASE + u, 'inLanguage': l, 'author': {'@id': PERSON['@id']}, 'license': LIC, 'isPartOf': {'@id': BASE + book_url(l) + '#book'}, 'image': [image_ld(f['key'], f['lab'], f['alt'], l, book_url(l, f['ch'])) for f in pl + fg]}, book_ld(l), crumbs([('STRUCTURA', book_url(l)), (q['art'], u)])]
    page(l, 'science-art', {'en': 'Science Art of STRUCTURA: plates and figures', 'ru': 'Science Art книги STRUCTURA: листы и рисунки'}[l] + f', {q["author"]}', clip(lead + ' ' + pl[0]['alt']), body, g, 'science-art')

# ---------- redirects, archive, sitemap, existing pages ----------
def redirect(path, to):
    write(path, f'<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><title>{BASE}{to}</title><link rel="canonical" href="{BASE}{to}"><meta http-equiv="refresh" content="0; url={to}"></head><body><p><a href="{to}">{BASE}{to}</a></p></body></html>\n')
def archive():
    d = ROOT / ARCH.strip('/')
    data = []
    for l in T:
        for s in ORDER:
            for p in re.split(r'(?=<h2 id=")', BOOK[l][s]['body']):
                m = re.match(r'<h2 id="([^"]+)"', p); sec = next((x for x in BOOK[l][s]['secs'] if m and x[0] == m[1]), None)
                ps = [plain(re.sub(r'<math.*?</math>', '[formula]', x, flags=re.S)) for x in re.findall(r'<(?:p|li)(?: class="acc[^"]*")?>(.*?)</(?:p|li)>', p, re.S)]
                if not ps: continue
                data.append(dict(lang=l, chapter=s, section=sec[1] if sec else '', title=f'{sec[2]}. {sec[3]}' if sec else f'{BOOK[l][s]["la"]}. {BOOK[l][s]["name"]}', text=ps, url=BASE + book_url(l, s) + ('#' + sec[0] if sec else '')))
    (d / 'structura_text.json').write_text(json.dumps(dict(title='STRUCTURA. Nova Editio', author='Elena Pavlova', orcid='0009-0008-0372-166X', doi=DOI, version='Nova Editio', published=DATE, license=LIC, fragments=data), ensure_ascii=False, indent=1))
    files = [f'STRUCTURA_EN_NOVA_EDITIO_DIGITAL.pdf', 'STRUCTURA_RU_NOVA_EDITIO_DIGITAL.pdf', 'structura_text.json']
    sums = {f: hashlib.sha256((d / f).read_bytes()).hexdigest() for f in files}
    (d / 'SHA256SUMS.txt').write_text(''.join(f'{h}  {f}\n' for f, h in sums.items()))
    names = {'STRUCTURA_EN_NOVA_EDITIO_DIGITAL.pdf': 'PDF, English, 303 pages', 'STRUCTURA_RU_NOVA_EDITIO_DIGITAL.pdf': 'PDF, Russian, 310 pages', 'structura_text.json': 'Text of both editions by section, JSON'}
    rows = ''.join(f'<tr><td><a href="{ARCH}{f}">{names[f]}</a></td><td>{(d / f).stat().st_size / 1e6:.1f} MB</td><td class="sums">{sums[f]}</td></tr>' for f in files)
    head = re.search(r'<header class="e-nav">.*?</header>', HOME, re.S)[0].replace(' aria-current="page"', '')
    desc = 'Published editions of STRUCTURA and EF v5.0 by Elena Pavlova: files, SHA-256 checksums, DOI and version history.'
    ld = {'@context': 'https://schema.org', '@graph': [{'@type': 'CollectionPage', 'name': 'Archive', 'url': BASE + '/archive/', 'author': {'@id': PERSON['@id']}}, PERSON, EF]}
    write('/archive/', f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Archive of published editions | Emotional Field Theory</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{BASE}/archive/">
<meta property="og:type" content="website"><meta property="og:site_name" content="Emotional Field Theory"><meta property="og:title" content="Archive of published editions"><meta property="og:description" content="{desc}"><meta property="og:url" content="{BASE}/archive/"><meta property="og:image" content="{BASE}/assets/structura/og/book-en.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/fonts.css"><link rel="stylesheet" href="/assets/ef5.css"><link rel="stylesheet" href="/assets/structura.css">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
{head}
<main id="main">
<section class="band ink head"><div class="e-w"><h1>Archive.</h1><span class="bar"></span><p class="lead">Published editions stay unchanged at these addresses. A new edition gets a new address and a new DOI.</p></div></section>
<section class="band paper"><div class="e-w"><h2 class="sm">STRUCTURA. Nova Editio</h2><div class="tw" tabindex="0"><table class="t5"><tr><th>File</th><th>Size</th><th>SHA-256</th></tr>{rows}</table></div><p class="next"><a href="{ARCH}SHA256SUMS.txt">SHA256SUMS.txt</a><a href="https://doi.org/{DOI}">DOI {DOI}</a></p></div></section>
<section class="band paper edge"><div class="e-w"><h2 class="sm">Version history</h2><div class="tw" tabindex="0"><table class="t5"><tr><th>Date</th><th>Edition</th><th>DOI</th></tr><tr><td>{DATE}</td><td><a href="/en/books/structura/">STRUCTURA. Nova Editio</a>, English and Russian</td><td><a href="https://doi.org/{DOI}">{DOI}</a></td></tr><tr><td>All versions</td><td>STRUCTURA</td><td><a href="https://doi.org/{CONCEPT}">{CONCEPT}</a></td></tr><tr><td>2026-12-21</td><td><a href="/publications/structural-organization/">EF v5.0</a></td><td><a href="https://doi.org/{CORE}">{CORE}</a></td></tr></table></div><p class="next"><a href="/publications/">All publications</a></p></div></section>
</main>
{footer('en')}
{SCRIPTS}</body>
</html>
''')
def sitemap():
    f = ROOT / 'sitemap.xml'; old = f.read_text()
    keep = [m for m in re.findall(r'<url>.*?</url>', old, re.S) if not re.search(r'<loc>[^<]*emotionalfield\.org/(en|ru|archive)/', m)]
    new = [f'<url><loc>{BASE}/archive/</loc><lastmod>{UPDATED}</lastmod></url>']
    for path, d in URLS.items():
        alts = ''.join(f'<xhtml:link rel="alternate" hreflang="{h}" href="{BASE}{d[k]}"/>' for h, k in (('en', 'en'), ('ru', 'ru'), ('x-default', 'en')))
        for l in ('en', 'ru'):
            s = path.split('/')[-1]; im = ''
            if path.startswith('books') and s in CH: im = ''.join(f'<image:image><image:loc>{BASE}/assets/structura/{x["key"]}-{SIZES[x["key"]][0]}.webp</image:loc></image:image>' for x in FIGS[l][s])
            if path == 'books/structura': im = f'<image:image><image:loc>{BASE}/assets/structura/cover-{l}-960.webp</image:loc></image:image>'
            new.append(f'<url><loc>{BASE}{d[l]}</loc><lastmod>{MATH_UPDATED if "<math" in (ROOT / d[l].strip("/") / "index.html").read_text() else LEX_UPDATED if path.startswith("lexicon") else UPDATED}</lastmod>{alts}{im}</url>')
    f.write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' + '\n'.join(keep + new) + '\n</urlset>\n')
def footers():
    n = 0
    for f in [*ROOT.rglob('index.html'), ROOT / '404.html']:
        rel = f.relative_to(ROOT).parts
        if rel[0] in ('en', 'ru', 'archive', '_build', '.git'): continue
        t = f.read_text(); u = with_menu(with_book_nav(t))
        if u != t: f.write_text(u)
        n += ST_NAV in u
    for c in ('ef5.css', 'shell5.css'):
        p = ROOT / 'assets' / c; t = p.read_text()
        p.write_text(t.replace('.e-fg{display:grid;grid-template-columns:1.5fr 1fr 1fr 1fr;', '.e-fg{display:grid;grid-template-columns:1.4fr repeat(4,1fr);'))
    return n
if __name__ == '__main__':
    (ROOT / 'assets/structura.css').write_text((HERE / 'structura.css').read_text())
    for l in T: build_book(l); build_lexicon(l); build_lab(l); build_art(l)
    for l in T: redirect(f'/{l}/library/structura/', f'/{l}/books/structura/'); redirect(f'/{l}/books/', f'/{l}/books/structura/')
    redirect('/en/', '/'); redirect('/ru/', '/ru/books/structura/'); redirect('/books/', '/en/books/structura/')
    archive(); sitemap()
    print(sum(len(v) for v in URLS.values()), 'pages;', footers(), 'footers;', len(LABS['en']), 'laboratories;', {l: (sum(f['plate'] for v in FIGS[l].values() for f in v), sum(not f['plate'] for v in FIGS[l].values() for f in v)) for l in T})
