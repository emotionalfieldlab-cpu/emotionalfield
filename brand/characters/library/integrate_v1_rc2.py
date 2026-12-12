#!/usr/bin/env python3
"""Integrate EF Character Library v1.0-rc2 (T08, 24 PNG) into characters/catalog.json.

Reproducible and idempotent. Run from the brand folder:  python3 characters/library/integrate_v1_rc2.py

- The delivered archive is kept byte-for-byte in characters/library/v1_rc2/ (manifest SHA-256 verified).
- Library ID Cnn maps to catalogue ID EF-CHR-S01-nn (one collection, numbering kept).
- The working file (characters/prototype/EF-CHR-S01-nn.png) is the library PNG; C13-C24 arrive on a 512 px
  canvas with transparent padding, so their working file is a lossless crop to the alpha box plus 2 px.
  No resampling, no recolouring, no upscaling.
- Existing semantic data for S01-01..12 is kept (author-approved in Brand System 2.0 FINAL). Where the manifest
  differs, its value is recorded under library.concept and the item gets library.discrepancy.
- Every item gets the production slots: model_sheet, vector, digital, print, animation, plus readiness.
"""
import hashlib, json, os, sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # characters/
LIB = os.path.join(ROOT, 'library', 'v1_rc2')
CAT = os.path.join(ROOT, 'catalog.json')
sha = lambda p: hashlib.sha256(open(p, 'rb').read()).hexdigest()

GLOSS = {'Via minima': '§8.5', 'Perceptio': '§8.6', 'Densitas': '§8.2', 'Generatio': '§8.3', 'Permeabilitas': '§8.5',
         'Concordantia': '§8.3', 'Interactio': '§8.4', 'Velocitas': '§8.2', 'Stabilitas': '§8.3',
         'Resistentia': '§8.5', 'Integratio': '§8.6', 'Propagatio': '§8.3'}
# Manifest wording that names a glossary term in English.
ALIAS = {'Density': 'Densitas', 'Speed': 'Velocitas'}

ALL = ['ink', 'deep', 'paper', 'lime', 'pink', 'cyan', 'mint', 'violet', 'orange']
def grounds(fills, dark_ok=True):
    blocked = set(fills)
    if 'cyan' in fills: blocked.add('mint')        # ΔE 42
    if 'pink' in fills: blocked.add('violet')      # ΔE 51
    if not dark_ok: blocked |= {'ink', 'deep'}     # black details vanish
    return [g for g in ALL if g not in blocked]

BASE_RESTRICT = ['Never on Research materials', 'Not a logo, not a scientific symbol, not an EF statement',
                 'No recolouring, distortion, cropping through the face, or added text',
                 'Do not place on a ground of the same fill colour']
DARK_NOTE = 'Black details (lines, waves, shadow, outlines of props) disappear on ink/deep grounds'

# Sheet 02 (C13-C24). Descriptions are of the delivered images; meaning comes from the manifest (headline, concept, tags).
NEW = {
 13: dict(action='leaning hard into a wall that does not move', emotion='stubborn, deadpan', fills=['lime'], anchor='floor', dark=True,
          tags_ru=['сопротивление', 'стена', 'препятствие', 'не туда', 'усилие'], ru='Не туда.', extra=['wall', 'wrong direction', 'push']),
 14: dict(action='plugging two cables together', emotion='focused, deadpan', fills=['pink'], anchor='free', dark=True,
          tags_ru=['связь', 'соединение', 'интеграция', 'подключение'], ru='Соедини.', extra=['plug', 'cable', 'connect']),
 15: dict(action='sitting still while a signal radiates outward', emotion='calm, knowing', fills=['cyan'], anchor='floor', dark=False,
          tags_ru=['сигнал', 'передача', 'распространение', 'сообщение'], ru='Подай сигнал.', extra=['waves', 'broadcast', 'send']),
 16: dict(action='giving a paw to pull another cat up onto a box', emotion='helpful, deadpan', fills=['lime', 'pink'], anchor='floor', dark=True,
          tags_ru=['помощь', 'поддержка', 'вместе', 'сотрудничество'], ru='Протяни руку.', extra=['give a hand', 'pull up', 'teamwork']),
 17: dict(action='sitting bolt upright with wide eyes', emotion='surprised', fills=['cyan'], anchor='floor', dark=True,
          tags_ru=['удивление', 'неожиданно', 'открытие', 'что'], ru='Стоп. Что?', extra=['wait', 'what', 'shock']),
 18: dict(action='arching its back with an anger mark', emotion='angry', fills=['pink'], anchor='floor', dark=True,
          tags_ru=['злость', 'раздражение', 'конфликт', 'недовольство'], ru='Не смешно.', extra=['not amused', 'annoyed', 'hiss']),
 19: dict(action='resting its chin on a paw, side-eye', emotion='skeptical', fills=['lime'], anchor='bleed-bottom', dark=True,
          tags_ru=['сомнение', 'скепсис', 'оценка', 'серьёзно'], ru='Серьёзно?', extra=['really', 'doubt', 'side-eye']),
 20: dict(action='leaping into the air with arms up', emotion='delighted', fills=['cyan'], anchor='floor', dark=False,
          tags_ru=['радость', 'успех', 'праздник', 'да'], ru='Да!', extra=['yes', 'win', 'jump']),
 21: dict(action='inspecting the ground through a magnifying glass', emotion='curious, intent', fills=['lime'], anchor='floor', dark=True,
          tags_ru=['любопытство', 'исследование', 'внимание', 'присмотрись'], ru='Присмотрись.', extra=['look closer', 'magnifier', 'inspect']),
 22: dict(action='crossing its arms in a firm X', emotion='firm, calm', fills=['pink'], anchor='floor', dark=True,
          tags_ru=['отказ', 'граница', 'нет', 'стоп'], ru='Нет.', extra=['no', 'stop', 'limit']),
 23: dict(action='sleeping curled up while a battery recharges', emotion='peaceful', fills=['cyan'], anchor='floor', dark=False,
          tags_ru=['отдых', 'восстановление', 'сон', 'перезарядка'], ru='Перезарядись.', extra=['recharge', 'battery', 'pause']),
 24: dict(action='giving a thumbs-up', emotion='approving, deadpan', fills=['lime'], anchor='floor', dark=True,
          tags_ru=['одобрение', 'согласие', 'принятие', 'хорошо'], ru='Звучит хорошо.', extra=['sounds good', 'thumbs up', 'ok']),
}

# Reference grounds: spread over the core grounds like S01.
REF = {13: 'ink', 14: 'cyan', 15: 'paper', 16: 'cyan', 17: 'pink', 18: 'paper', 19: 'ink', 20: 'lime', 21: 'paper', 22: 'ink', 23: 'pink', 24: 'cyan'}

def slots(it, n, crop_note=None):
    rel = it['file']
    digital = it.get('masters', {}).get('digital', {})
    return {
        'model_sheet': {'status': 'missing', 'url': None, 'file': None, 'revision': None,
                        'note': 'Turnaround, expressions and proportions from ChatGPT. Reference for every later master.'},
        'vector': {'status': 'missing', 'url': None, 'file': None, 'format': 'svg', 'revision': None,
                   'note': 'Clean vector master: token fills, #111111 outline. Satisfies print once approved.'},
        'digital': {'status': 'prototype', 'url': None, 'file': rel, 'sha256': it['sha256'], 'px': it['px'],
                    'formats': digital.get('formats', []), 'max_upscale': 1.0, 'revision': it['revision'],
                    'note': crop_note or 'Library v1.0-rc2 PNG. Drafts and the brand book only. Replaced by an approved master via cli/char-master.mjs.'},
        'print': {'status': 'missing', 'note': 'Vector or raster at the printed size; programmatic upscaling does not count.'},
        'animation': {'status': 'missing', 'url': None, 'rig': None, 'components': [],
                      'note': 'Separated layers (body, head, eyes, tail, limbs, props) and pivot points from ChatGPT.'},
    }

def main():
    man = json.load(open(os.path.join(LIB, 'EF_CHARACTER_MANIFEST.json')))
    assert man['version'] == '1.0-rc2' and len(man['assets']) == 24, 'unexpected manifest'
    cat = json.load(open(CAT))
    if cat.get('library', {}).get('version') == man['version'] and '--force' not in sys.argv:
        print('already integrated (use --force to rebuild; this resets master slots)'); return 0
    by_id = {i['id']: i for i in cat['items']}
    out = []
    for a in man['assets']:
        n = int(a['id'][1:]); cid = f'EF-CHR-S01-{n:02d}'
        src = os.path.join(LIB, a['asset'])
        assert sha(src) == a['sha256'], f'{a["id"]}: SHA-256 differs from manifest'
        im = Image.open(src); assert im.mode == 'RGBA'
        dst_rel = f'prototype/{cid}.png'; dst = os.path.join(ROOT, dst_rel)
        crop_note = None
        if im.size == (512, 512):
            x0, y0, x1, y1 = im.split()[3].getbbox(); p = 2
            box = (max(0, x0 - p), max(0, y0 - p), min(512, x1 + p), min(512, y1 + p))
            im.crop(box).save(dst, optimize=True)
            crop_note = f'Lossless crop of library {a["asset"]} to its alpha box {list(box)} (no resampling). Drafts and the brand book only.'
        else:
            with open(src, 'rb') as f, open(dst, 'wb') as g: g.write(f.read())
        w, h = Image.open(dst).size
        mconcept = ALIAS.get(a['concept'], a['concept'])
        lib = {'id': a['id'], 'version': man['version'], 'task': man['task'], 'file': f'library/v1_rc2/{a["asset"]}', 'sha256': a['sha256'],
               'px': [a['width'], a['height']], 'headline': a['headline'], 'concept': a['concept'], 'tags': a['tags'],
               'status': a['status'], 'source': a['source'], 'approval_scope': a['approval_scope'], 'note': a['note']}
        if n not in NEW:
            it = by_id[cid]
            it.update(file=dst_rel, sha256=sha(dst), px=[w, h], revision='1.0-rc2')
            it['source'] = {**it['source'], 'library': f'EF_Character_Library v1.0-rc2 ({a["id"]})'}
            have = it['concept']['latin'] if it.get('concept') else None
            if have != mconcept:
                lib['discrepancy'] = (f'Manifest concept {a["concept"]!r}; catalogue keeps {have!r} as approved in Brand System 2.0 FINAL. '
                                      'Author or ChatGPT to confirm; nothing changes until then.')
            for t in a['tags']:
                if t not in it['semantic_tags']: it['semantic_tags'].append(t)
        else:
            d = NEW[n]
            concept = {'latin': mconcept, 'section': GLOSS[mconcept], 'glossary': 'EF_GLOSSARY.json'} if mconcept else None
            it = {'id': cid, 'series': 'S01', 'revision': '1.0-rc2', 'file': dst_rel, 'sha256': sha(dst), 'px': [w, h], 'alpha': True,
                  'source': {'sheet': 'EF_Character_Sheet_02', 'cell': n - 12, 'author': 'ChatGPT (Creative Assets)', 'library': f'EF_Character_Library v1.0-rc2 ({a["id"]})'},
                  'approval': {'subject': 'approved', 'file': 'prototype', 'note': 'Series accepted by the author (sheet 02, 12.12.2026). Individual production asset not separately approved.'},
                  'action': d['action'], 'emotion': d['emotion'],
                  'semantic_tags': list(dict.fromkeys(a['tags'] + [a['headline'].rstrip('.!?').lower()] + d['extra'])),
                  'concept': concept, 'related_concepts': [],
                  'composition': {'anchor': d['anchor'], 'aspect': round(w / h, 3), 'preferred_side': 'right', 'min_width_frac': 0.42, 'max_width_frac': 0.78},
                  'fills': d['fills'], 'compatible_grounds': grounds(d['fills'], d['dark']),
                  'usage_restrictions': BASE_RESTRICT + ([] if d['dark'] else [DARK_NOTE]),
                  'flip_allowed': True,
                  'reference_card': {'headline_en': a['headline'], 'headline_ru_draft': d['ru'], 'label': mconcept or '', 'ground': None},
                  'modes': ['products', 'communication', 'editions'], 'semantic_tags_ru': d['tags_ru']}
            it['reference_card']['ground'] = REF[n]; assert REF[n] in it['compatible_grounds']
        it['library'] = lib
        it['masters'] = slots(it, n, crop_note)
        it['readiness'] = readiness(it['masters'])
        out.append(it)
    # First production original in progress (author, 12.12.2026).
    s1 = out[0]; s1['name'] = 'Lime Cat'
    for k in ('model_sheet', 'vector', 'animation'): s1['masters'][k]['status'] = 'in-progress'
    s1['masters']['model_sheet']['note'] = 'In production by ChatGPT (first character of the sequence, 12.12.2026).'
    s1['readiness'] = readiness(s1['masters'])
    cat['items'] = out
    cat['version'] = '2.0.0'
    cat['updated'] = '2026-12-12'
    cat.pop('library_v1_rc2', None)
    cat['library'] = {'version': man['version'], 'task': man['task'], 'path': 'library/v1_rc2/', 'items': 24,
                      'drive_id': '1M7lPUuHx97qaqBVVJdwQBwP_jtujsZFJ', 'integrated': '2026-12-12',
                      'id_map': 'Cnn ↔ EF-CHR-S01-nn', 'note': 'Delivered archive kept byte-for-byte. Working files: characters/prototype/.'}
    cat['rules']['masters'] = ('Five slots per character: model_sheet, vector, digital, print, animation. Statuses: missing → in-progress → review → approved '
                               '(digital also prototype). The engine always draws masters.digital.file; replacing it with an approved master '
                               '(cli/char-master.mjs) changes no book page, template or generator. Print needs masters.print or an approved vector. '
                               'Upscaling is never presented as restored detail.')
    cat['rules']['readiness'] = ('prototype: library PNG only · in-production: any slot in progress or review · digital-ready: digital approved · '
                                 'print-ready: digital and print/vector approved · animation-ready: also animation approved.')
    json.dump(cat, open(CAT, 'w'), ensure_ascii=False, indent=2); open(CAT, 'a').write('\n')
    print('integrated', len(out), 'items')

def readiness(m):
    st = lambda k: m[k]['status']
    if st('digital') == 'approved':
        if st('print') == 'approved' or st('vector') == 'approved':
            return 'animation-ready' if st('animation') == 'approved' else 'print-ready'
        return 'digital-ready'
    if any(st(k) in ('in-progress', 'review') for k in m): return 'in-production'
    return 'prototype'

if __name__ == '__main__':
    sys.exit(main())
