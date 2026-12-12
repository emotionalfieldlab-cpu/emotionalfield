#!/usr/bin/env python3
"""Register a production original for one character, slot by slot.

  python3 cli/char_master.py EF-CHR-S01-01 digital  path/to/master.png --status review --by ChatGPT
  python3 cli/char_master.py EF-CHR-S01-01 digital  --status approved --by "Elena Pavlova" --formats square,story
  python3 cli/char_master.py EF-CHR-S01-01 vector   path/to/master.svg --status approved --by "Elena Pavlova"
  python3 cli/char_master.py EF-CHR-S01-01 model_sheet --url https://drive.google.com/... --status review
  python3 cli/char_master.py EF-CHR-S01-01 animation path/to/rig.zip --components body,head,eyes,tail --status review
  python3 cli/char_master.py EF-CHR-S01-01 --show

Slots: model_sheet, vector, digital, print, animation. Statuses: missing, in-progress, review, approved, rejected.
The book, templates, editor and generators refer to characters by ID and draw masters.digital, so a new digital
master replaces the prototype everywhere with no other edit. Run the tests afterwards (see printed command).

Checks (refuses on failure):
  digital  PNG with alpha; not smaller than the current file; approval needs >= 2048 px on the long side and --by.
           A master must come from ChatGPT at native resolution: an upscaled prototype is not a master.
  vector   SVG without embedded raster images or text; approval also approves print.
  print    PDF/SVG/PNG/TIFF file; approval needs --by.
Files are copied to characters/masters/<ID>/ with the revision in the name; nothing is overwritten.
"""
import argparse, datetime, hashlib, json, os, re, shutil, struct, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CAT = os.path.join(ROOT, 'characters', 'catalog.json')
SLOTS = ['model_sheet', 'vector', 'digital', 'print', 'animation']
STATUSES = ['missing', 'in-progress', 'review', 'approved', 'rejected']
MIN_APPROVED_PX = 2048


def die(msg): print('REFUSED:', msg, file=sys.stderr); sys.exit(2)
def sha(p): return hashlib.sha256(open(p, 'rb').read()).hexdigest()


def png_info(p):
    with open(p, 'rb') as f: head = f.read(33)
    if head[:8] != b'\x89PNG\r\n\x1a\n': die(f'{p}: not a PNG')
    w, h, depth, ctype = struct.unpack('>IIBB', head[16:26])
    return w, h, ctype in (4, 6)  # gray+alpha or RGBA


def readiness(m):
    st = lambda k: m.get(k, {}).get('status')
    if st('digital') == 'approved':
        if st('print') == 'approved' or st('vector') == 'approved':
            return 'animation-ready' if st('animation') == 'approved' else 'print-ready'
        return 'digital-ready'
    if any(st(k) in ('in-progress', 'review') for k in SLOTS): return 'in-production'
    return 'prototype'


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('id'); ap.add_argument('slot', nargs='?', choices=SLOTS); ap.add_argument('file', nargs='?')
    ap.add_argument('--status', choices=STATUSES); ap.add_argument('--url'); ap.add_argument('--by')
    ap.add_argument('--revision'); ap.add_argument('--formats'); ap.add_argument('--components'); ap.add_argument('--note')
    ap.add_argument('--show', action='store_true'); ap.add_argument('--catalog', default=CAT)
    a = ap.parse_args(argv)
    cat = json.load(open(a.catalog)); root = os.path.dirname(os.path.abspath(a.catalog))
    it = next((i for i in cat['items'] if i['id'] == a.id), None)
    if not it: die(f'{a.id}: not in the catalogue')
    m = it['masters']
    if a.show or not a.slot:
        print(json.dumps({'id': it['id'], 'name': it.get('name'), 'readiness': it['readiness'],
                          **{k: {kk: v for kk, v in m[k].items() if kk in ('status', 'file', 'url', 'revision')} for k in SLOTS}}, ensure_ascii=False, indent=2))
        return 0
    s = m[a.slot]; today = datetime.date.today().isoformat()
    rev = a.revision or f'{today}'
    if a.file:
        if not os.path.isfile(a.file): die(f'{a.file}: no such file')
        ext = os.path.splitext(a.file)[1].lower()
        if a.slot == 'digital':
            if ext != '.png': die('digital master must be a PNG')
            w, h, alpha = png_info(a.file)
            if not alpha: die('digital master needs a transparent background (alpha channel)')
            cur = max(s.get('px') or it['px'])
            if max(w, h) < cur: die(f'{w}x{h} is smaller than the current file ({cur} px)')
        elif a.slot == 'vector':
            if ext != '.svg': die('vector master must be an SVG')
            txt = open(a.file, encoding='utf-8', errors='replace').read()
            if re.search(r'<image\b', txt): die('vector master embeds a raster image')
            if re.search(r'<text\b', txt): die('vector master contains text (characters carry no text)')
        elif a.slot == 'print' and ext not in ('.pdf', '.svg', '.png', '.tif', '.tiff'): die('print master: PDF, SVG, PNG or TIFF')
        dst_rel = f'masters/{it["id"]}/{it["id"]}_{a.slot}_{rev}{ext}'
        dst = os.path.join(root, dst_rel)
        if os.path.exists(dst) and sha(dst) != sha(a.file): die(f'{dst_rel} exists with other content; pass a new --revision')
        os.makedirs(os.path.dirname(dst), exist_ok=True); shutil.copyfile(a.file, dst)
        s.update(file=dst_rel, sha256=sha(dst), revision=rev)
        if a.slot == 'digital': s['px'] = [w, h]; s['formats'] = []; s['status'] = 'review'; s['max_upscale'] = 1.0
    if a.url: s['url'] = a.url
    if a.components: s['components'] = [c.strip() for c in a.components.split(',') if c.strip()]
    if a.formats: s['formats'] = [f.strip() for f in a.formats.split(',') if f.strip()]
    if a.note: s['note'] = a.note
    if a.status:
        if a.status == 'approved':
            if not a.by: die('approval needs --by (who approved it)')
            if a.slot in ('digital', 'vector', 'print', 'model_sheet') and not (s.get('file') or s.get('url')): die(f'{a.slot}: nothing to approve (no file or url)')
            if a.slot == 'digital':
                if s.get('file', '').startswith('prototype/'): die('the prototype cannot be approved as a production master')
                if max(s['px']) < MIN_APPROVED_PX: die(f'digital master is {max(s["px"])} px; approval needs >= {MIN_APPROVED_PX} px from the original artwork')
        s['status'] = a.status
    if a.slot == 'vector' and s['status'] == 'approved':
        m['print'] = {'status': 'approved', 'file': s['file'], 'sha256': s.get('sha256'), 'source': 'vector', 'note': 'Print from the approved vector master.'}
    if a.slot == 'digital' and a.file:
        it['revision'] = rev
    it.setdefault('history', []).append({k: v for k, v in {'date': today, 'slot': a.slot, 'status': s.get('status'), 'file': s.get('file'),
                                         'url': s.get('url'), 'sha256': s.get('sha256'), 'revision': s.get('revision'), 'by': a.by}.items() if v})
    it['readiness'] = readiness(m)
    cat['updated'] = today
    with open(a.catalog, 'w') as f: json.dump(cat, f, ensure_ascii=False, indent=2); f.write('\n')
    print(f'{it["id"]} {a.slot}: {s.get("status")} · readiness {it["readiness"]}')
    print('Next: node --test tests/*.test.mjs && node cli/qa.mjs && node tests/editor-gate.browser.mjs')
    return 0


if __name__ == '__main__':
    sys.exit(main())
