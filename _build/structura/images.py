"""Raster images of the book for the web: python3 images.py <book package dir>
Input: 4_WEB/site/assets of the STRUCTURA publication package (SVG figures, plates, covers).
Output: /assets/structura/{fig-en,fig-ru,plates}/*-{small}.webp and *-{large}.webp, covers, fonts.
SVG originals stay in the publication package; the PDF contains them as vectors."""
import json, os, re, subprocess, sys, tempfile
from pathlib import Path
from PIL import Image
PKG = Path(sys.argv[1]).resolve()
SRC = PKG / '4_WEB/site/assets'
ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'assets/structura'
JS = r'''
const {chromium}=require('playwright');const jobs=JSON.parse(require('fs').readFileSync(process.argv[2]));
(async()=>{const b=await chromium.launch();const next=()=>jobs.shift();
await Promise.all([0,1,2,3].map(async()=>{const p=await b.newPage();for(let j;j=next();){await p.setViewportSize({width:j.w,height:j.h});
await p.setContent('<style>*{margin:0}img{display:block;width:'+j.w+'px;height:'+j.h+'px}</style>');await p.goto(j.html);await p.evaluate(()=>document.images[0].decode());await p.screenshot({path:j.png})}}));await b.close()})()'''
WIDTHS = {'plates': (640, 1280), 'fig': (800, 1600)}
def main():
    tmp = Path(tempfile.mkdtemp()); jobs = []; todo = []
    for d in ('plates', 'fig-en', 'fig-ru'):
        (OUT / d).mkdir(parents=True, exist_ok=True)
        small, large = WIDTHS['plates' if d == 'plates' else 'fig']
        for f in sorted((SRC / d).glob('*.svg')):
            tag = re.search(r'<svg[^>]*>', f.read_text())[0]
            vb = [float(x) for x in re.search(r'viewBox="([^"]+)"', tag)[1].split()]
            w, h = large, round(large * vb[3] / vb[2])
            stem = f'{d}__{f.stem}'
            (tmp / f'{stem}.html').write_text(f'<!DOCTYPE html><style>*{{margin:0}}img{{display:block;width:{w}px;height:{h}px}}</style><img src="{f.as_uri()}">')
            jobs.append(dict(w=w, h=h, html=(tmp / f'{stem}.html').as_uri(), png=str(tmp / f'{stem}.png')))
            todo.append((d, f.stem, tmp / f'{stem}.png', small, large))
    (tmp / 'jobs.json').write_text(json.dumps(jobs)); (tmp / 'r.js').write_text(JS)
    subprocess.run(['node', str(tmp / 'r.js'), str(tmp / 'jobs.json')], check=True)
    sizes = {}
    for d, stem, png, small, large in todo:
        im = Image.open(png).convert('RGB'); sizes[f'{d}/{stem}'] = im.size
        im.save(OUT / d / f'{stem}-{large}.webp', quality=80, method=4)
        im.resize((small, round(small * im.height / im.width)), Image.LANCZOS).save(OUT / d / f'{stem}-{small}.webp', quality=80, method=4)
    for l in ('en', 'ru'):
        im = Image.open(SRC / f'cover-{l}.png').convert('RGB')
        for w in (480, 960):
            im.resize((w, round(w * im.height / im.width)), Image.LANCZOS).save(OUT / f'cover-{l}-{w}.webp', quality=88, method=6)
    (Path(__file__).parent / 'image-sizes.json').write_text(json.dumps(sizes, indent=0, sort_keys=True))
main()
