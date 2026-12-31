"""Math fonts of the site. Safari takes accents and large operators only from the first math font, and it has no guaranteed
fallback for script capitals, so every sign the book uses has to be in a font that the site serves.
python3 font.py <FiraMath-Regular.woff2> <STIXGeneral.otf>   (fontTools, brotli; both fonts are under the SIL Open Font License)"""
import sys
from pathlib import Path
from fontTools import subset
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.t2CharStringPen import T2CharStringPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
OUT = Path(__file__).resolve().parents[2] / 'assets/fonts'

f = TTFont(sys.argv[1]); gs = f.getGlyphSet(); cff = f['CFF '].cff; top = cff.topDictIndex[0]; order = list(f.getGlyphOrder())
def bounds(g): p = BoundsPen(gs); gs[g].draw(p); return p.bounds
def add(name, src, xf, adv, u):
    p = T2CharStringPen(adv, gs); gs[src].draw(TransformPen(p, xf)); cs = top.CharStrings
    cs.charStringsIndex.append(p.getCharString(private=top.Private, globalSubrs=cff.GlobalSubrs)); cs.charStrings[name] = len(cs.charStringsIndex) - 1
    order.append(name); f['hmtx'].metrics[name] = (adv, 0)
    for t in f['cmap'].tables:
        if t.isUnicode(): t.cmap[u] = name
for name, src, u in ('uni02C6', 'uni0302', 0x2C6), ('uni02D9', 'uni0307', 0x2D9):  # spacing accents from the combining ones
    x0, _, x1, _ = bounds(src); add(name, src, (1, 0, 0, 1, 30 - x0, 0), x1 - x0 + 60, u)
x0, y0, x1, y1 = bounds('uni222A'); X, Y = 1.45, 2  # n-ary union from the binary one, centred on the math axis
add('uni22C3', 'uni222A', (X, 0, 0, Y, 50 - x0 * X, 280 - Y * (y0 + y1) / 2), round((x1 - x0) * X + 100), 0x22C3)
for t in f['cmap'].tables:  # sans italic T (transpose) is the italic T of this sans font
    if t.isUnicode() and 0x1D447 in t.cmap: t.cmap[0x1D61B] = t.cmap[0x1D447]
top.charset = order; f.setGlyphOrder(order); f.flavor = 'woff2'; f.save(OUT / 'fira-math-2.woff2')

s = TTFont(sys.argv[2])
o = subset.Options(); o.layout_features = []; o.name_IDs = ['*']; o.flavor = 'woff2'
sub = subset.Subsetter(o); sub.populate(unicodes=[0x210B, 0x2110, 0x2112, 0x211B, 0x212C, 0x2130, 0x2131, 0x2133, *range(0x1D49C, 0x1D4B6)]); sub.subset(s)
for r in s['name'].names:
    if r.nameID in (1, 3, 4, 6, 16): r.string = 'EFScript' if r.nameID == 6 else 'EF Script'
if 'CFF ' in s: s['CFF '].cff.fontNames[0] = 'EFScript'; s['CFF '].cff.topDictIndex[0].FullName = s['CFF '].cff.topDictIndex[0].FamilyName = 'EF Script'
s.flavor = 'woff2'; s.save(OUT / 'ef-script.woff2'); print(sorted(map(hex, s.getBestCmap())))
