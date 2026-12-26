"""Open Graph images 1200x630 for the book pages: python3 og.py (needs node + playwright)."""
import json, subprocess, sys, tempfile
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import build as b
A = b.ROOT / 'assets'; out = A / 'structura/og'; out.mkdir(parents=True, exist_ok=True)
CSS = f'''@import url({(A / 'fonts.css').as_uri()});@import url({(A / 'structura.css').as_uri()});*{{box-sizing:border-box;margin:0}}body{{width:1200px;height:630px;background:#111;color:#F5F3EF;display:grid;grid-template-columns:1fr 482px;font-family:"DM Sans",Onest}}
div{{padding:56px 40px 56px 60px;display:flex;flex-direction:column}}p{{font-size:24px;color:#CFCCC5}}h1{{font-size:var(--s);line-height:1;letter-spacing:-.045em;margin-top:auto}}i{{display:block;width:76px;height:8px;background:var(--c);margin:30px 0}}h2{{font-size:32px;line-height:1.2;letter-spacing:-.02em;font-weight:400;min-height:116px}}img{{width:482px;height:630px;object-fit:cover}}'''
jobs = []; tmp = Path(tempfile.mkdtemp())
def card(name, title, sub, image, color, by):
    s = min(96, int(620 / (len(title) * .69)))
    (tmp / f'{name}.html').write_text(f'<!DOCTYPE html><meta charset="utf-8"><style>{CSS}</style><body style="--c:{color};--s:{s}px"><div><p>{by}</p><h1>{title}</h1><i></i><h2>{sub}</h2></div><img src="{(A / "structura" / image).as_uri()}">')
    jobs.append([(tmp / f'{name}.html').as_uri(), str(out / f'{name}.jpg')])
for l, q in b.T.items():
    by = f'{q["author"]} · STRUCTURA'
    card(f'book-{l}', 'STRUCTURA', q['sub'], f'cover-{l}-960.webp', '#B8D4F0', f'{q["author"]} · EF Editions')
    card(f'lexicon-{l}', 'LEXICON', q['lexl'].split(':')[0], 'plates/a04-1280.webp', '#65FFBA', by)
    card(f'laboratorium-{l}', 'LABORATORIUM', {'en': '22 computational experiments', 'ru': '22 вычислительных эксперимента'}[l], 'plates/a05b-1280.webp', '#FF80B5', by)
    card(f'science-art-{l}', 'SCIENCE ART', {'en': 'Plates and figures calculated for the book', 'ru': 'Листы и рисунки, рассчитанные для книги'}[l], 'plates/a13-1280.webp', '#B8D4F0', by)
    for s in b.CH: card(f'{s}-{l}', b.BOOK[l][s]['la'], b.BOOK[l][s]['name'], b.FIGS[l][s][0]['key'] + '-1280.webp', b.COLOR[s], by)
(tmp / 'j.json').write_text(json.dumps(jobs))
(tmp / 'o.js').write_text("const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:630}});for(const [u,o] of require(process.argv[2])){await p.goto(u);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:o,type:'jpeg',quality:84})}await b.close()})()")
subprocess.run(['node', str(tmp / 'o.js'), str(tmp / 'j.json')], check=True); print(len(jobs))
