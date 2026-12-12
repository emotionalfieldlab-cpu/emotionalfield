// EF Brand System · RC3 · Brand Book, print edition.
// One composition per page (A4 landscape). Cards come from the card engine, marks from the mark paths,
// colour data from the token build, graphics from the approved Graphic Language RC3b exports.
import * as A from './apps.js';
import * as E from '../lib/ef-card.js';

const { EF, CATALOG } = await A.boot('..');
const T = EF.tokens;
const C = { ink: '#111111', paper: '#F5F3EF', blue: '#B8D4F0', deep: '#0A0A0A', blueD: '#2E5E8E' };
const VERSION = '2.0.1';
const DATE = '12.12.2026';
const mk = (d, r, h, s = '') => A.mark(d, r, h, s);
const card = async (s) => { const r = await E.renderSVG(s); const sm = r.issues.find(i => i.code === 'semantic-mismatch'); if (sm) console.warn('SEMANTIC', sm.msg); return `<div class="cardwrap">${r.svg}</div>`; };

// ---------- colour helpers
const lum = (h) => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); };
const rgb = (h) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)).join(' ');

// ---------- page model
// sections: [no, title, part]
const SEC = {
  '01': 'Brand foundation', '02': 'Brand architecture', '03': 'Visual identity',
  '04': 'Logo', '05': 'Colour', '06': 'Typography', '07': 'Layout & grid',
  '08': 'Graphic language', '09': 'Scientific figures', '10': 'Interactive figures',
  '11': 'Illustration system', '12': 'Character library',
  '13': 'Editions', '14': 'Digital', '15': 'Products', '16': 'Communication',
  '17': 'Tone of voice', '18': 'Accessibility',
  '19': 'Production standards', '20': 'Production gate', '21': 'Governance & approvals', '22': 'Correct / incorrect', '23': 'Implementation',
};
const PARTS = [['I', 'Foundation', ['01', '02', '03']], ['II', 'Identity', ['04', '05', '06', '07']], ['III', 'Graphic language', ['08', '09', '10']], ['IV', 'Characters', ['11', '12']], ['V', 'Applications', ['13', '14', '15', '16']], ['VI', 'Voice and access', ['17', '18']], ['VII', 'Production', ['19', '20', '21', '22', '23']]];
const pages = [];
const P = (sec, html, cls = '') => pages.push({ sec, html, cls });
const head = (no, title, lead, eye) => `<div class="title"><div><span class="eye b">${eye || `${no} · ${SEC[no]}`}</span><h2>${title}</h2></div>${lead ? `<p>${lead}</p>` : ''}</div>`;

// =====================================================================================
// COVER
P(null, `<div style="display:grid;grid-template-rows:auto 1fr auto;height:100%">
  <div style="display:flex;justify-content:space-between;align-items:start">${mk(C.paper, C.blue, 30)}<span class="cap">Brand book · ${VERSION}</span></div>
  <div style="align-self:end"><div class="h1" style="font-size:96pt">EF Brand<br>System</div>
  <span class="rule" style="margin:8mm 0 6mm"></span>
  <p class="lead" style="max-width:150mm">Visual identity and production standard. One identity, four modes, one graphic language, and one set of rules that people and AI can produce from without asking each time.</p></div>
  <div style="display:flex;justify-content:space-between;gap:8mm;margin-top:12mm" class="cap"><span>Creative Director · Elena Pavlova</span><span>Design System &amp; Production · Claude</span><span>Intelligence &amp; Creative Assets · ChatGPT</span><span>${DATE} · 2.0 Final · production lock</span></div>
</div>`, 'deep cover');

// CONTENTS (filled after numbering)
P('toc', `<div class="body"><div class="c4 stack sb"><div><span class="eye b">Contents</span><h2>Seven parts.<br>Twenty-three<br>chapters.</h2></div>
  <div class="note" style="max-width:72mm">Read in order, or jump: every entry links to its page. The PDF carries the same structure as bookmarks. The web version and the editor stay the live tools; this edition is the reference to approve.</div></div>
  <div class="c8"><div class="toc" id="tocbody"></div></div></div>`);

// =====================================================================================
// 01 Brand foundation
P('01', `<div class="body"><div class="c7 stack sb"><span class="eye b">01 · Brand foundation</span>
  <div><div class="big" style="font-size:64pt">Serious<br>typography.<br>Absurd<br>character.</div></div></div>
  <div class="c5 stack end"><p class="lead">EF is one intellectual brand. Its visual system carries a scientific canon and a commercial product line without one damaging the other.</p>
  <span class="rule"></span><p class="t2">Strict typography carries the meaning. A deadpan acid cat carries the attention. Only the character is cartoon; everything else is set with editorial discipline.</p>
  <p class="t2">Design never raises the status of a claim. Universality of EF is a research hypothesis and is never presented as established.</p></div></div>`);

P('01', `${head('01', 'What stays constant', 'Five constants hold every surface together. Everything else (subject, ground, character, format) is a free parameter.')}
<div class="body"><div class="c8"><table class="airy"><colgroup><col style="width:26%"><col></colgroup>
<tr><th>Element</th><th>Rule</th></tr>
<tr><td>Mark ∂ρ</td><td>The author's original mark. Geometry is fixed; any change needs the author's approval.</td></tr>
<tr><td>Type</td><td>One family for consumer products: DM Sans, with a matched Cyrillic companion. DM Mono for technical labels only.</td></tr>
<tr><td>Colour</td><td>Black, Graphite, Off White and EF Blue carry the identity. Six expressive colours are compositional tools, one per surface.</td></tr>
<tr><td>Grammar</td><td>Headline, short rule, concept label. One idea per surface, one main accent per screen.</td></tr>
<tr><td>Epistemics</td><td>Every claim keeps its status from the claims register and its section. Design never upgrades it.</td></tr></table></div>
<div class="c4 stack end"><h3>What EF is not</h3><p class="t2">Not a children's brand, not a meme page, not a generic AI-generated aesthetic. No decorative gradients, glow, line fields, formulae or identifiers used as ornament.</p><p class="t2">The cat is not the logo, not a scientific symbol and not a statement of EF.</p></div></div>`);

// 02 Architecture
{
  const mc = await Promise.all([
    card({ headline: 'EF Foundations|v3.0', label: '', ground: 'paper', format: 'portrait', mode: 'research', eyebrow: 'EF Research · Preprint' }),
    card({ headline: 'Too|much.', label: 'Densitas', ground: 'paper', character: 'EF-CHR-S01-03', format: 'ebook-cover', eyebrow: 'EF Editions · 02', byline: 'Elena Pavlova', mode: 'editions' }),
    card({ headline: 'Find|your fit.', label: 'Concordantia', ground: 'ink', character: 'EF-CHR-S01-06', format: 'product-cover', eyebrow: 'EF Products', signature: 'mark', mode: 'products' }),
    card({ headline: 'Notice|more.', label: 'Perceptio', ground: 'pink', character: 'EF-CHR-S01-02', format: 'portrait' })]);
  const md = [['Research', 'Publications, papers, models. Strict scientific aesthetic. No characters.'], ['Editions', 'Books, essays, series. A collectible publishing look; characters by audience.'], ['Products', 'Tools, apps, methods. Strict type with an acid cat where it fits.'], ['Communication', 'Social, explainers, campaigns. The most expressive mode.']];
  P('02', `${head('02', 'Four modes of<br>one identity', 'Working names for how design is applied, not sub-brands: no separate logos, no separate names on products.')}
  <div class="body" style="grid-template-columns:repeat(4,minmax(0,1fr));align-items:end">${md.map(([h, p], i) => `<figure><div style="display:flex;align-items:flex-end;justify-content:flex-start;height:92mm"><div style="width:${[86, 66, 100, 86][i]}%" class="mbox">${mc[i]}</div></div><h3 style="margin-top:3mm">EF ${h}</h3><p class="note">${p}</p></figure>`).join('')}</div>`, 'dark');
}
P('02', `${head('02', 'Mode matrix', 'What changes between modes. Read across a row to see one parameter in all four modes.')}
<div class="body"><div class="c12"><table class="airy"><colgroup><col style="width:16%"><col><col><col><col></colgroup>
<tr><th></th><th>Research</th><th>Editions</th><th>Products</th><th>Communication</th></tr>
<tr><td>Grounds</td><td>Off White, Deep Black</td><td>Off White, Graphite, one expressive colour per title</td><td>Graphite and one expressive colour</td><td>All nine grounds</td></tr>
<tr><td>Display type</td><td>DM Sans 700</td><td>DM Sans 700</td><td>DM Sans 700</td><td>DM Sans 700</td></tr>
<tr><td>Characters</td><td>Never</td><td>Covers and openers, by audience</td><td>Where it fits the product</td><td>Default</td></tr>
<tr><td>Accent</td><td>EF Blue only</td><td>One accent per title</td><td>One accent per surface</td><td>One accent per surface</td></tr>
<tr><td>Graphics</td><td>Scientific Figures mode</td><td>Editorial mode</td><td>Editorial or Interactive</td><td>Editorial mode</td></tr>
<tr><td>Author name</td><td>Scientific form: name, affiliation, ORCID</td><td>Yes, front cover and spine</td><td>Product description only</td><td>Never</td></tr>
<tr><td>Required metadata</td><td>Status labels, section, DOI</td><td>Author, series number</td><td>[PRODUCT] claims only</td><td>Concept label from the glossary</td></tr></table></div></div>`);

// 03 Visual identity
{
  const og = await card({ headline: 'Find|a way.', label: 'Via minima', ground: 'ink', character: 'EF-CHR-S01-01', format: 'square' });
  const els = [
    ['Mark', `<div class="tile" style="background:${C.deep}">${mk(C.paper, C.blue, 70)}</div>`, 'The original ∂ρ.'],
    ['Colour', `<div style="display:grid;grid-template-columns:repeat(2,1fr);grid-template-rows:repeat(5,1fr);aspect-ratio:1/1">${['#0A0A0A', '#111111', '#F5F3EF', '#B8D4F0', '#D4FF00', '#FF80B5', '#00E5EF', '#65FFBA', '#A78BFA', '#FF7833'].map(c => `<i style="background:${c}"></i>`).join('')}</div>`, 'Four core, six expressive.'],
    ['Type', `<div class="tile" style="background:${C.paper2 || '#EBE7E1'};font-weight:700;font-size:54pt;letter-spacing:-.04em">Aa</div>`, 'DM Sans 700 for every display line.'],
    ['Graphic language', `<div class="tile" style="overflow:hidden;background:#111"><img src="ed/gl04.jpg" style="width:100%;height:100%;object-fit:cover;object-position:50% 40%" alt=""></div>`, 'Seven rules, three densities.'],
    ['Character', `<div class="tile" style="overflow:hidden">${og}</div>`, 'One approved character per surface.']];
  P('03', `${head('03', 'Five elements', 'Every EF surface is built from these and nothing else. One main accent per screen; complexity revealed step by step, from thumbnail to card to page to document.')}
  <div class="body" style="grid-template-columns:repeat(5,minmax(0,1fr));align-items:end">${els.map(([h, x, p]) => `<figure>${x}<h3 style="margin-top:2mm">${h}</h3><p class="note">${p}</p></figure>`).join('')}</div>`);
}

// =====================================================================================
// 04 Logo
P('04', `<div class="body"><div class="c5 stack sb"><span class="eye b">04 · Logo</span>
  <div><h2 style="font-size:34pt">The mark is<br>the author's.</h2><span class="rule"></span>
  <p class="t2">∂ρ as live on emotionalfield.org. Geometry is fixed; proportion 976 : 910, never stretched. Any change to geometry or colour relations needs the author's approval.</p>
  <dl class="kv" style="margin-top:6mm"><dt>On dark</dt><dd>∂ in Off White, ρ in EF Blue.</dd><dt>On any other ground</dt><dd>One colour: the ground's ink. EF Blue measures 1.4 : 1 on light grounds.</dd><dt>Clear space</dt><dd>½ mark height on every side.</dd><dt>Minimum</dt><dd>16 px on screen, 6 mm in print.</dd></dl></div></div>
  <div class="c7" style="background:${C.deep};display:grid;place-items:center;margin:calc(-1 * var(--mt)) calc(-1 * var(--m)) calc(-1 * var(--mb)) 0">${mk(C.paper, C.blue, 190)}</div></div>`, 'split');
{
  const gk = Object.entries(EF.grounds);
  const mh = 64, mw = mh * 976 / 910;
  P('04', `${head('04', 'Grounds, space, size', 'Two-colour on dark grounds, one colour everywhere else. The rule is applied automatically by the engine and by the site.')}
  <div class="body" style="grid-template-rows:auto 1fr;row-gap:12mm">
  <div class="c12 row" style="grid-template-columns:repeat(9,minmax(0,1fr))">${gk.map(([k, g]) => `<figure><div class="tile${g.bg === C.paper ? ' shadow' : ''}" style="background:${g.bg};aspect-ratio:3/4">${mk(g.headline, g.mark === 'full' ? C.blue : g.headline, 40)}</div><span class="cap">${k}</span></figure>`).join('')}</div>
  <div class="c5 stack end"><h3>Clear space</h3><div style="display:flex;align-items:center;gap:8mm"><div style="position:relative;padding:${mh / 2}px;outline:.25mm dashed #8B8880;width:max-content">${mk(C.ink, C.ink, mh)}<span class="cap" style="position:absolute;top:2px;left:50%;transform:translateX(-50%)">½ h</span></div><p class="note" style="max-width:52mm">No type, image or edge inside the clear space. Height h is measured on the ∂.</p></div></div>
  <div class="c3 stack end"><h3>Minimum size</h3><div style="display:flex;align-items:flex-end;gap:6mm">${mk(C.ink, C.ink, 16 * 1.0)}${mk(C.ink, C.ink, 23)}</div><p class="note" style="margin-top:3mm">16 px screen · 6 mm print. Exceptions: favicon tile; book spine 4.2 mm after a printed proof (§13).</p></div>
  <div class="c4 stack end"><h3>Placement</h3><p class="note">Covers: top corner at the margin, 3–5 % of cover height. Interfaces: header left, 24 px high in a 64 px bar. Never centred as a hero image; never in a lock-up with a character.</p></div></div>`);
}
{
  const dd = await A.dosDonts();
  P('04', `${head('04', 'Do not alter the mark', 'Six ways the mark breaks. None of them is allowed in any mode, at any size.')}
  <div class="body"><div class="c12" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5mm var(--g);align-content:end" id="logobad">${dd.logo}</div></div>`);
}

// =====================================================================================
// 05 Colour
const SWC = (name, hex, desc, st = 'approved', h = '100%') => { const fg = lum(hex) > .3 ? C.ink : C.paper; return `<div class="sw${lum(hex) > .8 ? ' line' : ''}" style="background:${hex};color:${fg};height:${h}"><div><b>${name}</b></div><div><div class="cap" style="margin-bottom:1.6mm">${hex} · RGB ${rgb(hex)}</div><div style="font-size:7.4pt;line-height:1.35;max-width:52mm">${desc}</div><div style="margin-top:2mm"><span class="chip">${st}</span></div></div></div>`; };
P('05', `${head('05', 'Core identity', 'Four colours carry the identity on every surface. EF Blue is the one accent of the mark and of the rule.')}
<div class="body" style="grid-template-columns:2fr 2fr 2fr 1.4fr">${SWC('Deep Black', '#0A0A0A', 'Website and digital ground.')}${SWC('Graphite', '#111111', 'Cards, surfaces; ink on every light ground.')}${SWC('Off White', '#F5F3EF', 'Paper and light grounds; text on dark.')}${SWC('EF Blue', '#B8D4F0', 'The accent: ρ of the mark, the rule, labels on dark. As text only on dark grounds.')}</div>`);
P('05', `${head('05', 'Expressive palette', 'Six free compositional colours for grounds, characters, book series and products. None carries a fixed scientific or emotional meaning. One expressive colour per surface.')}
<div class="body" style="grid-template-columns:repeat(6,minmax(0,1fr));grid-template-rows:1fr auto">${[['Acid Lime', '#D4FF00'], ['Hot Pink', '#FF80B5'], ['Electric Cyan', '#00E5EF'], ['Acid Mint', '#65FFBA'], ['Violet', '#A78BFA'], ['Electric Orange', '#FF7833']].map(([n, h]) => SWC(n, h, 'Ground or character fill. Graphite ink only.')).join('')}
<div style="grid-column:1/-1;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--g)">${[['EF Blue Deep', '#2E5E8E', 'Links and accents on light (6.0 : 1)'], ['Text 2 · light', '#5E5B55', 'Secondary text on Off White (6.1 : 1)'], ['Text 3 · light', '#6B6862', 'Captions on Off White (5.0 : 1)'], ['Text 2 · dark', '#B1AEA6', 'Secondary text on dark']].map(([n, h, d]) => `<div style="display:grid;grid-template-columns:9mm 1fr;gap:3mm;align-items:center"><i style="height:9mm;background:${h}"></i><div><b style="font-weight:600;font-size:8pt">${n}</b><div class="cap">${h} · ${d}</div></div></div>`).join('')}</div></div>`);
{
  const M = EF.matrix; const nm = k => k.split('.').pop().replace(/-/g, ' ');
  const surf = [...new Set(M.cells.map(c => c.surface))]; const ink = surf;
  const hex = k => T[k] || T[Object.keys(T).find(t => t.endsWith('.' + k.split('.').pop()))];
  const cell = (sf, i) => { if (i === sf) return `<td style="background:${hex(sf)}"></td>`; const c = M.cells.find(c => c.surface === sf && c.ink === i); const ok = c.text !== 'none'; return `<td style="background:${hex(sf)};color:${hex(i)};text-align:center;padding:1.3mm 0;font-weight:600">${ok ? 'Aa' : ''}<div style="font:400 5.4pt var(--mono);color:${lum(hex(sf)) > .3 ? '#111' : '#F5F3EF'};opacity:${ok ? .8 : .45}">${ok ? (+c.ratio).toFixed(1) : '—'}</div></td>`; };
  P('05', `${head('05', 'Combination matrix', 'Every ink on every surface, WCAG 2.2 contrast computed from the tokens. A value means the pair is allowed for text (≥ 4.5 : 1) or for large marks (≥ 3 : 1). A dash means never as text.')}
  <div class="body"><div class="c12"><table style="table-layout:fixed;border-collapse:separate;border-spacing:.6mm"><colgroup><col style="width:13%">${ink.map(() => '<col>').join('')}</colgroup>
  <tr><th style="border:0">Surface ↓ · ink →</th>${ink.map(i => `<th style="border:0;text-align:center;font-size:5.2pt">${nm(i)}</th>`).join('')}</tr>
  ${surf.map(sf => `<tr><td style="font:500 6pt var(--mono);letter-spacing:.08em;text-transform:uppercase;border:0;vertical-align:middle">${nm(sf)}</td>${ink.map(i => cell(sf, i)).join('')}</tr>`).join('')}</table></div></div>`);
}
P('05', `${head('05', 'Contrast and print', 'The few pairs that carry text, and how each colour is built on press.')}
<div class="body"><div class="c5"><table class="dense"><colgroup><col style="width:24%"><col style="width:36%"><col style="width:14%"><col></colgroup><tr><th>Sample</th><th>Ink / ground</th><th class="n">Ratio</th><th>Use</th></tr>
${[['#F5F3EF', '#111111', 'All text'], ['#B8D4F0', '#111111', 'Label, rule'], ['#B1AEA6', '#111111', 'Secondary text'], ['#111111', '#D4FF00', 'All text'], ['#111111', '#FF80B5', 'All text'], ['#111111', '#00E5EF', 'All text'], ['#111111', '#A78BFA', 'All text'], ['#2E5E8E', '#F5F3EF', 'Links on light'], ['#B8D4F0', '#F5F3EF', 'Never as text'], ['#F5F3EF', '#FF80B5', 'Never as text']].map(([f, b, u]) => { const r = ratio(f, b); return `<tr><td><span style="display:inline-block;background:${b};color:${f};padding:.6mm 2mm;font-weight:700;box-shadow:inset 0 0 0 .2mm rgba(17,17,17,.12)">Aa</span></td><td class="mono" style="font-weight:400;font-size:6.4pt">${f} / ${b}</td><td class="n">${r.toFixed(2)}</td><td>${r >= 4.5 ? u : `<span style="color:#B3261E">${u}</span>`}</td></tr>`; }).join('')}</table></div>
<div class="c7"><table class="dense"><colgroup><col style="width:20%"><col style="width:14%"><col style="width:36%"><col></colgroup><tr><th>Colour</th><th>Screen</th><th>Process build to proof</th><th>When it must glow</th></tr>
${[['Graphite', '#111111', 'C60 M50 Y50 K100 rich black; K100 for type', '—'], ['Off White', '#F5F3EF', 'Natural uncoated stock; or C0 M2 Y4 K2', '—'], ['EF Blue', '#B8D4F0', 'C28 M8 Y0 K0', '—'], ['Acid Lime', '#D4FF00', 'C25 M0 Y100 K0', 'Fluorescent spot from a printed swatch'], ['Hot Pink', '#FF80B5', 'C0 M58 Y0 K0', 'Fluorescent pink spot'], ['Electric Cyan', '#00E5EF', 'C70 M0 Y15 K0', 'Spot cyan or fluorescent blue-green'], ['Acid Mint', '#65FFBA', 'C50 M0 Y40 K0', 'Fluorescent green spot'], ['Violet', '#A78BFA', 'C40 M45 Y0 K0', 'Violet spot'], ['Electric Orange', '#FF7833', 'C0 M65 Y85 K0', 'Fluorescent orange spot']].map(r => `<tr><td>${r[0]}</td><td class="mono" style="font-size:6.4pt">${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('')}</table>
<p class="note" style="margin-top:3mm;max-width:none">Builds are starting points, not measured conversions: the acid colours sit outside the CMYK gamut. Every printed product gets a contract proof (FOGRA51 / ISO Coated v3) before the run.</p></div></div>`);

// =====================================================================================
// 06 Typography
P('06', `<div class="body" style="grid-template-rows:1fr auto"><div class="c12 stack sb"><span class="eye b">06 · Typography · DM Sans 700</span>
  <div style="font-weight:700;font-size:128pt;line-height:.86;letter-spacing:-.045em">Find a way.</div></div>
  <div class="c12 row r4" style="border-top:.3mm solid var(--ink);padding-top:4mm">${[[400, 'Text runs. 9.5–17 px reading sizes.'], [500, 'DM Mono labels and technical captions.'], [600, 'Titles inside documents and tables.'], [700, 'Every display line: covers, cards, site, report titles.']].map(([w, d]) => `<div><div style="font-weight:${w};font-size:26pt;letter-spacing:-.02em;line-height:1">Aa Бб 0123</div><div class="cap" style="margin-top:2mm">${w}</div><p class="note">${d}</p></div>`).join('')}</div></div>`);
P('06', `${head('06', 'Roles and media', 'One family across every consumer surface. Weights below 400 are retired. Scientific typography (formulae, research PDFs) is regulated separately.')}
<div class="body"><div class="c7"><table class="airy"><colgroup><col style="width:22%"><col style="width:30%"><col style="width:22%"><col></colgroup><tr><th>Medium</th><th>Display</th><th>Text</th><th>Notes</th></tr>
<tr><td>Interface, desktop</td><td>700 · 56–132 px · lh 0.92 · −0.03 em</td><td>400 · 17/28 px</td><td>Eyebrows DM Mono 500, caps, +0.16 em</td></tr>
<tr><td>Interface, mobile</td><td>700 · 50–72 px</td><td>400 · 17/28 px</td><td>Touch targets ≥ 44 px</td></tr>
<tr><td>Cards</td><td>700 · 14.5 % of width · lh 0.90</td><td>Label 400 · 5.2 %</td><td>Automatic fit, 2–3 lines</td></tr>
<tr><td>Books</td><td>700 · 28–60 pt</td><td>400 · 10.5/15.75 pt</td><td>About 65 characters per line</td></tr>
<tr><td>Graphics</td><td>700 · 8.4 % of height</td><td>400 · 2.25 %</td><td>All sizes proportional to format</td></tr>
<tr><td>Research PDFs</td><td>700 · 24–40 pt</td><td>400 · 10/14.5 pt</td><td>Math in the LaTeX default font</td></tr></table></div>
<div class="c5 stack sb"><div><h3>Cyrillic</h3><p class="note">DM Sans has no Cyrillic. Onest (SIL OFL 1.1) is loaded only for Cyrillic code points, inside the same font stack, so Russian switches automatically. Status: proposed (A2).</p>
<div style="font-weight:700;font-size:24pt;letter-spacing:-.03em;line-height:1;margin-top:4mm">Найди путь.</div><div style="font-size:10pt;margin-top:2mm">Поле первично. Информация есть его форма.</div></div>
<div><h3>Numbers and identifiers</h3><p class="note">Tables use tabular lining figures. Identifiers, DOIs and section numbers use DM Mono and appear only where they carry information, never as decoration.</p><p class="note">Licences: DM Sans, DM Mono and Onest are SIL OFL 1.1. Embedding allowed; ship OFL.txt with templates.</p></div></div></div>`);

// 07 Layout & grid
{
  const fm = [['square', 'Find|a way.', 'Via minima', 'ink', 'EF-CHR-S01-01', '1/1'], ['portrait', 'Notice|more.', 'Perceptio', 'pink', 'EF-CHR-S01-02', '4/5'], ['vertical', 'Keep|moving.', 'Velocitas', 'cyan', 'EF-CHR-S01-08', '9/16'], ['og', 'Change|the game.', 'Generatio', 'ink', 'EF-CHR-S01-04', '1200/630']];
  const cs = await Promise.all(fm.map(([f, h, l, g, c]) => card({ headline: h, label: l, ground: g, character: c, format: f })));
  P('07', `${head('07', 'One grammar,<br>any format', 'Measured from the approved collection and written as fractions of the short side u, so one rule set scales to every format.')}
  <div class="body"><div class="c3"><table class="dense"><colgroup><col style="width:52%"><col></colgroup><tr><th>Part</th><th>Value</th></tr>${[['Margin', '0.09 u'], ['Headline top', '0.095 u'], ['Headline size', '0.145 u, min 0.085 u'], ['Leading · tracking', '0.90 · −0.03 em'], ['Rule', '0.085 × 0.012 u'], ['Label', '0.052 u, 400'], ['Character', 'lower right; floor or bleed']].map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table>
  <p class="note" style="margin-top:4mm">Variety comes from subject, ground and character, never from new layouts.</p></div>
  <div class="c9" style="display:flex;gap:var(--g);align-items:flex-end;justify-content:flex-end">${cs.map((x, i) => `<figure style="height:${i === 3 ? 52 : 108}mm;aspect-ratio:${fm[i][5]}">${x}<span class="cap">${fm[i][0]} · ${EF.formats[fm[i][0]].w}×${EF.formats[fm[i][0]].h}</span></figure>`).join('')}</div></div>`);
}

// =====================================================================================
// 08 Graphic language (RC3b, approved as the art standard)
P('08', `<div class="body"><div class="c6 stack sb"><span class="eye b">Part III · Graphic language · RC3b</span>
  <div><div class="h1">One language,<br>three densities.</div><span class="rule"></span>
  <p class="lead">Approved by the author as the art standard for EF graphics. Seven rules form a grammar, not a template: every size is a fraction of the format.</p></div></div>
  <div class="c6 stack end"><table class="airy"><colgroup><col style="width:30%"><col></colgroup><tr><th>Mode</th><th>Where and how</th></tr>
  <tr><td>Editorial</td><td>Posters, covers, social. One finding as the headline, one graphic, provenance pill. 4 : 5 master.</td></tr>
  <tr><td>Scientific Figures</td><td>Papers and reports. Paper ground, numeric axes, scale bars, legend, data and code exported.</td></tr>
  <tr><td>Interactive</td><td>Web. Same figures with hover read-outs and data download.</td></tr></table>
  <p class="note" style="margin-top:4mm">Graphics are design-system material. They illustrate standard mathematics and are not part of the EF scientific canon.</p></div></div>`, 'dark');
P('08', `<div class="body"><div class="c5 fit"><img src="ed/gl00.jpg" class="shadow" alt="Visual standard sheet"></div>
  <div class="c7 stack sb"><div><span class="eye b">08 · Graphic language</span><h2>Seven rules</h2></div>
  <table class="dense"><colgroup><col style="width:6%"><col style="width:24%"><col></colgroup><tr><th>#</th><th>Element</th><th>Rule · size as share of the format</th></tr>
  ${[['Micro label', 'DM Mono caps, 1.4 % of height. Sheet number and kind.'], ['Headline', 'The finding, not the topic. DM Sans 700, 8.4 %; lead line 7.6 %.'], ['Subline', 'One sentence with the number that matters. 2.25 %.'], ['Visual', 'One graphic, full width inside a 6.5 % margin. Real data only.'], ['Explanatory note', 'How to read it, settling criteria, scales. 1.9 %.'], ['Footer', 'Method line and provenance pill (1.1 %) above a hairline at 91.6 %.'], ['Mark', '∂ρ at 3.75 % of height, bottom right; two-colour only on dark.']].map((r, i) => `<tr><td class="mono">${i + 1}</td><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table>
  <div style="display:flex;gap:2mm;flex-wrap:wrap"><span class="pill">Analytic</span><span class="pill">Numerical</span><span class="pill">Simulated</span><span class="pill">Analytic + numerical</span><span class="pill f">Visual standard</span></div></div></div>`);
const GL = [['01', 'Mathematical dependence', 'Damped oscillator: settling = stays within ±2 % of rest. Settles in 6.11 / 0.93 / 2.37 periods of the undamped system (t / T₀), verified.'], ['02', 'Comparison', 'Two-sided tails on a log scale of 1 / probability. Beyond 5 SD the normal curve calls an event ≈1,500× rarer than Laplace.'], ['03', 'Distribution', '20,000 draws against the exact mixture density; χ²/dof 0.96.'], ['04', 'Spatial field', 'Dipole potential in equal steps; field lines cross iso-lines at 90° (max error 0.03°).'], ['05', 'Network', 'Small-world rewiring of 7 of 48 links cuts mean distance by 22 %.'], ['06', 'Transformation', 'Gray–Scott reaction–diffusion to t = 9,000; class shares 42.6 / 27.9 / 29.5 %.']];
for (let i = 0; i < 6; i += 2) {
  P('08', `<div class="body" style="display:flex;gap:var(--g);justify-content:space-between">${[GL[i], GL[i + 1]].map(([n, t, d]) => `<figure style="width:calc(50% - 3mm);grid-template-rows:1fr auto;height:100%"><div class="fit"><img src="ed/gl${n}.jpg" class="shadow" alt="${t}"></div><div style="display:grid;grid-template-columns:auto 1fr;gap:4mm;align-items:baseline;padding:0 2mm"><span class="eye" style="margin:0">Sheet ${n} · ${t}</span><span class="note">${d}</span></div></figure>`).join('')}</div>`);
}
// 09 Scientific figures
const FG = [['01', 'Oscillator to seven periods, ±2 % band, settling markers', 'Analytic'], ['02', 'Tail probabilities, log bars 10⁰–10⁷', 'Analytic'], ['03', 'Histogram against exact density, components w₁, w₂', 'Simulated'], ['04', 'Banded potential with numeric colour bar, equal aspect', 'Analytic + numerical'], ['05', 'Graph, adjacency matrix and metrics table', 'Numerical'], ['06', 'Four equal panels, scale bar, classes and shares', 'Numerical']];
P('09', `${head('09', 'Scientific Figures mode', 'The same six subjects, set for papers: paper ground, numeric axes, legends, one scale per figure, provenance on every figure, data exported beside it.')}
<div class="body" style="grid-template-columns:repeat(2,minmax(0,1fr))">${FG.slice(0, 2).map(([n, t, p]) => `<figure><img src="ed/fig${n}.jpg" class="shadow" alt=""><div style="display:flex;justify-content:space-between;gap:4mm"><span class="cap">Figure ${n} · ${t}</span><span class="pill">${p}</span></div></figure>`).join('')}</div>`);
for (let i = 2; i < 6; i += 2) P('09', `<div class="body" style="grid-template-columns:repeat(2,minmax(0,1fr));align-content:center;align-items:center">${FG.slice(i, i + 2).map(([n, t, p]) => `<figure><img src="ed/fig${n}.jpg" class="shadow" alt=""><div style="display:flex;justify-content:space-between;gap:4mm"><span class="cap">Figure ${n} · ${t}</span><span class="pill">${p}</span></div></figure>`).join('')}</div>`);

// 10 Interactive
P('10', `<div class="body"><div class="c8 fit"><div class="browser" style="width:100%"><div class="bar"><i></i><i></i><i></i><span>graphics/figures.html</span></div><img src="ed/inter.jpg" alt="Interactive figure with tooltip"></div></div>
<div class="c4 stack sb"><div><span class="eye b">10 · Interactive figures</span><h2>Read the value,<br>take the data.</h2></div>
<div><p class="note">Every mark carries a read-out on hover; every figure links its JSON. Print CSS sets one figure per A4 page.</p>
<table class="dense" style="margin-top:4mm"><colgroup><col style="width:60%"><col></colgroup><tr><th>Independent verification</th><th class="n">Result</th></tr>
<tr><td>Checks read from page data</td><td class="n">37 / 37 pass</td></tr><tr><td>Settling, periods t / T₀</td><td class="n">6.11 · 0.93 · 2.37</td></tr><tr><td>Normal vs Laplace, 5 SD</td><td class="n">1,481×</td></tr><tr><td>Mixture χ²/dof</td><td class="n">0.96</td></tr><tr><td>Field-line angle error</td><td class="n">0.03°</td></tr><tr><td>Matrix cells = 2 × edges</td><td class="n">96 = 2 × 48</td></tr></table></div></div></div>`);

// =====================================================================================
// 11 Illustration system (p.22 corrected)
{
  const anc = await Promise.all([['EF-CHR-S01-01', 'ink', 'Find|a way.', 'Via minima'], ['EF-CHR-S01-02', 'pink', 'Notice|more.', 'Perceptio'], ['EF-CHR-S01-08', 'violet', 'Keep|moving.', 'Velocitas']].map(([c, g, h, l]) => card({ headline: h, label: l, ground: g, character: c, format: 'portrait' })));
  P('11', `${head('11', 'Illustration system', 'The cat is an independent communication element plugged into the design. ChatGPT draws every character; Claude composes them and never draws, generates or sources other cats.')}
  <div class="body"><div class="c6"><table class="dense"><colgroup><col style="width:22%"><col></colgroup><tr><th>Style lock</th><th>Rule</th></tr>
  <tr><td>Line</td><td>Thick graphite outline #111111, uniform weight.</td></tr>
  <tr><td>Fill</td><td>Flat. Any of the six expressive colours: Acid Lime, Hot Pink, Electric Cyan, Acid Mint, Violet, Electric Orange. The fill must differ from the ground by ΔE ≥ 60.</td></tr>
  <tr><td>Expression</td><td>The full range drawn in the approved library: deadpan, sceptical, surprised, tired, irritated, angry. The tone comes from the drawing, not from a list of allowed emotions.</td></tr>
  <tr><td>Props</td><td>Off White, Graphite or EF Blue; simple shapes.</td></tr>
  <tr><td>Never</td><td>Text inside the art, gradients, shading, realism, logos.</td></tr>
  <tr><td>Digital master</td><td>Approved per format after a quality check at the size it renders. Upscaling is never treated as restoring detail.</td></tr><tr><td>Print master</td><td>Vector, or raster at the printed size. Needed only for print; its absence does not block digital use.</td></tr><tr><td>Originals</td><td>Model sheet, vector, digital and animation slots per ID, each with a status. An approved original replaces the prototype through the catalogue only.</td></tr></table>
  <p class="note" style="margin-top:3mm;max-width:none">Supersedes RC2 page 22, which limited fills to three colours and excluded angry faces.</p></div>
  <div class="c6 row r3" style="align-items:end">${anc.map((x, i) => `<figure>${x}<span class="cap">${['Floor · stands on the margin', 'Bleed · cut by the bottom edge', 'Free · in motion'][i]}</span></figure>`).join('')}</div></div>`);
}
// 12 Character library
{
  const items = CATALOG.items;
  const RD = { prototype: 'prototype', 'in-production': 'started', 'digital-ready': 'digital', 'print-ready': 'print', 'animation-ready': 'animation' };
  P('12', `${head('12', 'Character library', 'Library v1.0 rc2: 24 characters, one collection. Every card refers to a character by ID; the file behind the ID is its digital master, so each production original replaces its prototype without touching the book, templates or generators.')}
  <div class="body" style="grid-template-columns:repeat(8,minmax(0,1fr));grid-template-rows:repeat(3,minmax(0,1fr));gap:3mm">${items.map(it => `<figure style="grid-template-rows:1fr auto;min-height:0;gap:1.2mm"><div style="background:${it.fills.includes('lime') ? '#111' : '#EBE7E1'};display:grid;place-items:center;padding:2.5mm;min-height:0"><img src="../characters/${it.masters.digital.file}" style="max-height:24mm;width:auto;max-width:100%" alt=""></div><div><span class="cap">${it.id.slice(-2)} · ${it.library.id} · ${RD[it.readiness]}</span><div style="font-size:7.2pt;font-weight:600;line-height:1.15">${it.concept ? it.concept.latin : it.reference_card.headline_en}${it.name ? ` · ${it.name}` : ''}</div></div></figure>`).join('')}</div>`);
}
{
  const G = Object.keys(EF.grounds);
  P('12', `${head('12', 'Selection and compatibility', 'The generator reads headline and concept label and picks a character by meaning; ground compatibility, approval state and Research mode are hard filters.')}
  <div class="body"><div class="c4 stack sb"><div><h3>Selection by meaning</h3><p class="note">Concept +10, approved headline +6, related concept +4, semantic tag +3 (English or Russian), partial tag +1, recently used −3. A character is chosen at score ≥ 6. If nothing qualifies, the engine writes an asset request for ChatGPT instead of picking at random.</p></div>
  <div><h3>Card 11 · resolved</h3><p class="note">“Alternativa” is not part of the EF canon. “What else?” stays as a communication headline, with no Latin label. The production gate rejects the term in any field.</p></div></div>
  <div class="c8"><table class="dense" style="font-size:5.9pt;line-height:1.05"><colgroup><col style="width:22%">${G.map(() => '<col>').join('')}</colgroup><tr><th>Character</th>${G.map(g => `<th style="text-align:center">${g}</th>`).join('')}</tr>
  ${CATALOG.items.map(it => `<tr><td class="mono" style="font-weight:400;padding-top:.5mm;padding-bottom:.5mm">${it.id.slice(-6)} · ${it.fills.join('+')}</td>${G.map(g => `<td style="text-align:center;font-weight:400;padding-top:.5mm;padding-bottom:.5mm">${it.compatible_grounds.includes(g) ? '✓' : '<span style="color:#B3261E">—</span>'}</td>`).join('')}</tr>`).join('')}</table></div></div>`);
}

// =====================================================================================
// 13 Editions
{
  const ed = [['Find|a way.', 'Via minima', 'ink', 'EF-CHR-S01-01'], ['Too|much.', 'Densitas', 'paper', 'EF-CHR-S01-03'], ['Keep|moving.', 'Velocitas', 'violet', 'EF-CHR-S01-08'], ['Notice|more.', 'Perceptio', 'orange', 'EF-CHR-S01-02'], ['Stay|intact.', 'Stabilitas', 'mint', 'EF-CHR-S01-12'], ['Become|different.', 'Transformatio', 'pink', 'EF-CHR-S01-10']];
  const cv = await Promise.all(ed.map(([h, l, g, c], i) => card({ headline: h, label: l, ground: g, character: c, format: 'ebook-cover', eyebrow: `EF Editions · 0${i + 1}`, byline: 'Elena Pavlova', mode: 'editions' })));
  P('13', `${head('13', 'A series to collect', 'Built on the approved master, Find a way. Same grid, same type, one expressive ground per title, one approved character. Titles 02–06 are illustrative, not approved books.')}
  <div class="body" style="grid-template-columns:repeat(6,minmax(0,1fr));align-items:end">${cv.map((x, i) => `<figure><div class="shadow">${x}</div><span class="cap">0${i + 1}${i === 0 ? ' · master' : ''}</span></figure>`).join('')}</div>`);
}
P('13', `<div class="body"><div class="c5 stack sb"><div><span class="eye b">13 · Editions · spines</span><h2>Built to<br>be collected.</h2></div>
<div><p class="t2">On the shelf the spine is the cover. The series reads as one object: the number at the top, the EF rule, the title and its label, the author, the mark, always in the same positions.</p><span class="rule"></span>
<table class="dense"><colgroup><col style="width:42%"><col></colgroup><tr><th>Spine grammar</th><th>Value</th></tr>
<tr><td>Number</td><td>Horizontal, top, DM Sans 700, 7 mm</td></tr><tr><td>Rule</td><td>4.4 × 0.9 mm at 22 mm</td></tr><tr><td>Title · label</td><td>Rotated, read top to bottom, 5.6 / 4.2 mm</td></tr><tr><td>Author</td><td>DM Mono caps, 2.5 mm, 30 mm from the foot</td></tr><tr><td>Mark</td><td>4.2 mm, 9 mm from the foot</td></tr><tr><td>Width</td><td>From the printer's specification (stock, pages, binding); pages × 0.0572 mm for mock-ups only</td></tr><tr><td>Mark exception</td><td>4.2 mm on spines (print minimum 6 mm); stroke ≈ 0.36–0.42 mm, one ink unless registration holds; printed proof</td></tr></table></div></div>
<div class="c7" style="margin:calc(-1 * var(--mt)) calc(-1 * var(--m)) calc(-1 * var(--mb)) 0;background:#E8E6E1;overflow:hidden;position:relative"><img src="ed/shelfc.jpg" style="position:absolute;top:5%;height:90%;width:auto;left:50%;transform:translateX(-50%)" alt="EF Editions 01–06 on the shelf"></div></div>`);
P('13', `${head('13', 'Spine specification', 'Trim 216 mm. Every value is fixed in millimetres so any printer reproduces the shelf line exactly.')}
<div class="body"><div class="c8 fit"><img src="ed/spinespec.jpg" alt=""></div>
<div class="c4 stack end"><table class="dense"><colgroup><col style="width:44%"><col></colgroup><tr><th>Surface</th><th>Author name</th></tr>
<tr><td>Books, digital editions</td><td>Yes: front cover bottom left, and spine</td></tr><tr><td>Research publications</td><td>Scientific form: name, affiliation, ORCID</td></tr><tr><td>Cards, posts, thumbnails</td><td>Never; the engine blocks a byline</td></tr><tr><td>Product pages</td><td>In the description only</td></tr></table>
<p class="note" style="margin-top:4mm">Print wrap: back + spine + front, 3 mm bleed, CMYK per §05. Spine width is taken from the printer's specification for the chosen stock, page count and binding; the fixed factor is for mock-ups only.</p></div></div>`);

// 14 Digital
P('14', `<div class="body"><div class="c4 stack sb"><div><span class="eye b">14 · Digital</span><h2>The site follows<br>the cover.</h2></div>
<div><p class="t2">One display line per screen, the EF Blue rule, calm space. The first screen says what EF is and offers two routes: read the foundations, or explore.</p><p class="note" style="margin-top:3mm">Production build: 87 pages in one system, checked for links, canonical, sitemap, robots and mobile. Not published.</p></div></div>
<div class="c8 fit"><div class="browser" style="width:100%"><div class="bar"><i></i><i></i><i></i><span>emotionalfield.org · preview</span></div><img src="ed/d1.jpg" alt="Home, first screen"></div></div></div>`);
P('14', `${head('14', 'Explore EF', 'Three routes with real materials only: research with its status counts and DOI, the editions in preparation, and the tools as experimental prototypes.')}
<div class="body" style="grid-template-columns:3fr 2fr;align-items:end"><div class="browser"><div class="bar"><i></i><i></i><i></i><span>/#explore</span></div><img src="ed/d2.jpg" alt=""></div><div class="browser" style="align-self:end"><div class="bar"><i></i><i></i><i></i><span>/tools/</span></div><img src="ed/d3.jpg" alt=""></div></div>`);
P('14', `<div class="body"><div class="c3 stack sb"><div><span class="eye b">14 · Digital · mobile</span><h2>390 px,<br>no compromise.</h2></div><p class="note">The cover image steps aside under 860 px so the headline holds the first screen. Routes stack in reading order; touch targets stay at 44 px.</p></div>
<div class="c9" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12mm;padding:0 6mm">${[['m1', 'Home · first screen'], ['m2', 'Explore EF'], ['m3', 'Editions shelf']].map(([f, c]) => `<figure style="align-content:center"><div class="phone" style="max-height:152mm;aspect-ratio:390/844;margin:0 auto"><img src="ed/${f}.jpg" alt="${c}"></div><span class="cap" style="text-align:center">${c}</span></figure>`).join('')}</div></div>`);

// 15 Products
{
  const pc = await card({ headline: 'Find|your fit.', label: 'Concordantia', ground: 'ink', character: 'EF-CHR-S01-06', format: 'gumroad-cover', eyebrow: 'EF Products · Method', sub: 'A one-page method for checking fit before you build.', signature: 'mark', mode: 'products' });
  const th = await Promise.all([['Find|a way.', 'cyan', 'EF-CHR-S01-01'], ['Keep|moving.', 'violet', 'EF-CHR-S01-08'], ['Too|much.', 'paper', 'EF-CHR-S01-03']].map(([h, g, c]) => card({ headline: h, ground: g, character: c, format: 'gumroad-thumb', mode: 'products' })));
  P('15', `${head('15', 'Products', 'Strict typography with an acid cat where it fits. Built for marketplaces, where a thumbnail has about 200 px to earn a click.')}
  <div class="body"><div class="c8"><figure><div class="shadow">${pc}</div><span class="cap">Product cover · 1280 × 720</span></figure></div>
  <div class="c4 stack sb"><div class="row r2">${th.map(x => `<div class="shadow">${x}</div>`).join('')}</div><div><h3>Thumbnail rule</h3><p class="note">Two lines, about 14 characters per line, no sub line, no eyebrow. Checked at 240, 180 and 120 px. No product is approved for sale by this book.</p></div></div></div>`);
}
// 16 Communication
{
  const sc = await Promise.all([['Notice|more.', 'Perceptio', 'pink', 'EF-CHR-S01-02', 'portrait', '4/5'], ['Change|the game.', 'Generatio', 'lime', 'EF-CHR-S01-04', 'square', '1/1'], ['Let it|through.', 'Permeabilitas', 'violet', 'EF-CHR-S01-05', 'vertical', '9/16'], ['Hold the|balance.', 'Aequilibrium', 'cyan', 'EF-CHR-S01-09', 'square', '1/1']].map(([h, l, g, c, f]) => card({ headline: h, label: l, ground: g, character: c, format: f })));
  P('16', `<div class="body"><div class="c3 stack sb"><div><span class="eye b">16 · Communication</span><h2>The freest<br>mode.</h2></div><p class="note">Every ground, every approved character, the full card grammar. The card carries the idea; the post text adds context.</p></div>
  <div class="c9" style="display:flex;gap:var(--g);align-items:flex-end;justify-content:flex-end">${sc.slice(0, 3).map((x, i) => `<div class="shadow" style="height:${[92, 54, 104][i]}mm;aspect-ratio:${['4/5', '1/1', '9/16'][i]};flex:none">${x}</div>`).join('')}</div></div>`);
}

// =====================================================================================
// 17 Tone of voice
P('17', `<div class="body"><div class="c5 stack sb"><span class="eye b">17 · Tone of voice</span><div><div class="big">Short.<br>Exact.<br>Unhurried.</div><span class="rule"></span><p class="t2">Dry humour in the picture, precision in the words.</p></div></div>
<div class="c7 stack end"><table class="airy"><colgroup><col style="width:50%"><col></colgroup><tr><th>Do</th><th>Don't</th></tr>
<tr><td>Find a way.</td><td style="font-weight:400" class="t2">Unlock your limitless potential!</td></tr>
<tr><td>EF proposes that …</td><td style="font-weight:400" class="t2">Science has proven that …</td></tr>
<tr><td>A method for checking fit.</td><td style="font-weight:400" class="t2">A clinically validated technique.</td></tr>
<tr><td>What else?</td><td style="font-weight:400" class="t2">Alternativa (not a canonical term)</td></tr>
<tr><td>Найди путь.</td><td style="font-weight:400" class="t2">Найди свой путь к успеху и гармонии!</td></tr></table>
<p class="note" style="margin-top:4mm;max-width:none">Headlines: imperative or plain statement, two to four words, full stop. Labels: the Latin term from the glossary, exactly as written; no new Latin terms without the author. EF is not therapy: no health, clinical or guaranteed-income claims.</p></div></div>`, 'dark');
// 18 Accessibility
P('18', `${head('18', 'Accessibility', 'WCAG 2.2 AA wherever it applies: interfaces, documents, figures and every text element on cards. Checked automatically on each token build.')}
<div class="body" style="grid-template-columns:repeat(3,minmax(0,1fr));align-content:end">${[['4.5 : 1', 'Text', 'Body text on every ground; large text and UI marks ≥ 3 : 1. 0 failures in the current build.'], ['44 px', 'Touch', 'Minimum touch target. Body 15 px in UI, 17 px for reading, captions 12 px.'], ['0', 'Colour alone', 'Status is never colour alone: chips and pills carry words; charts carry labels and legends.'], ['2 px', 'Focus', 'EF Blue outline on dark, EF Blue Deep on light.'], ['Reduce', 'Motion', 'Honour prefers-reduced-motion; no autoplay loops.'], ['Alt', 'Names', 'Cards export with headline and label as their accessible name; figures with their finding.']].map(([n, h, p]) => `<div style="border-top:.3mm solid var(--ink);padding-top:3mm"><div class="num">${n}</div><h3 style="margin-top:2mm">${h}</h3><p class="note">${p}</p></div>`).join('')}</div>`);

// =====================================================================================
// 19 Production standards
P('19', `${head('19', 'Production standards', 'Text, character, ground and format are independent parameters. Typography is always set by the engine, never baked into an illustration.')}
<div class="body"><div class="c7"><table class="airy"><colgroup><col style="width:22%"><col></colgroup><tr><th>Item</th><th>Standard</th></tr>
<tr><td>Master</td><td>The spec JSON. Any image can be regenerated from it.</td></tr>
<tr><td>Naming</td><td class="mono" style="font-weight:400;font-size:7pt">EF_&lt;headline-slug&gt;_&lt;format&gt;_&lt;ground&gt;.&lt;ext&gt;</td></tr>
<tr><td>Screen</td><td>sRGB; PNG for crisp type, WebP q92 for the web, SVG for editable masters.</td></tr>
<tr><td>Print</td><td>Vector PDF from the CLI, then CMYK conversion and a contract proof by the printer.</td></tr>
<tr><td>Graphics</td><td>SVG, PDF, PNG and HTML with the data and code that produced them.</td></tr>
<tr><td>Characters</td><td>Only approved files from the catalogue, checked by SHA-256. Raster prototypes never go to print.</td></tr></table></div>
<div class="c5 stack end"><h3>Epistemic rule</h3><p class="t2">Every claim keeps its status label (T, CE✓, HYP, OQ) and its section. A design that makes a hypothesis look like a result is a production error, whatever it looks like.</p></div></div>`);
// 20 Production gate
P('20', `${head('20', 'Production gate', 'Validation is a gate, not a report. In production any error stops export; drafts may carry warnings and are always marked DRAFT_.')}
<div class="body"><div class="c7"><table class="airy"><colgroup><col style="width:30%"><col style="width:14%"><col style="width:14%"><col></colgroup><tr><th>Check</th><th>Draft</th><th>Production</th><th>Blocks</th></tr>
${[['mark-required', 'warn', 'error', 'Product or communication card without ∂ρ (thumbnails exempt)'], ['semantic-mismatch', 'warn', 'error', 'Character that does not match the copy; a recorded reason turns it into a warning'], ['unknown-ground · format · mode', 'error', 'error', 'Anything outside the tokens'], ['ground-mode', 'error', 'error', 'A ground not allowed in the requested mode'], ['research-character', 'error', 'error', 'Any character on Research material'], ['authorship', 'error', 'error', 'A byline outside Editions'], ['forbidden-combination', 'error', 'error', 'Character fill equal to the ground'], ['rejected-term', 'error', 'error', 'Terms the author rejected, e.g. Alternativa, in any field'], ['unapproved-asset', 'warn', 'error', 'Prototype rasters, files failing SHA-256'], ['non-canonical-term', 'warn', 'error', 'A Latin label missing from the glossary'], ['print-master-missing', 'warn', 'error', 'Print output without an approved print master']].map(r => `<tr><td class="mono" style="font-weight:400;font-size:6.4pt">${r[0]}</td><td>${r[1]}</td><td><b>${r[2]}</b></td><td>${r[3]}</td></tr>`).join('')}</table></div>
<div class="c5 stack sb"><pre>node cli/render.mjs spec.json out/
  # production: errors stop export, exit 1

node cli/render.mjs spec.json out/ --draft
  # drafts: DRAFT_ prefix, warnings kept

node cli/qa.mjs
  # 99 scenarios, includes the gate

node tests/editor-gate.browser.mjs
  # the editor obeys the same gate: 14/14</pre>
<p class="note">One policy for every path: lib/ef-card.js prepareExport() is used by the editor, the CLI and the generators. Drafts are named DRAFT_ and carry EF-DRAFT metadata.</p></div></div>`);
// 21 Governance & approvals
P('21', `${head('21', 'Governance and approvals', 'Who decides what, and how the system changes without breaking what is approved. Approved files are never overwritten: a new revision gets a new name and a catalogue entry.')}
<div class="body"><div class="c4"><table class="dense"><colgroup><col style="width:36%"><col></colgroup><tr><th>Role</th><th>Owns</th></tr><tr><td>Elena Pavlova</td><td>The system, mark, palette, new Latin terms, every public release</td></tr><tr><td>ChatGPT</td><td>Character library, subjects, commercial copy, independent audit</td></tr><tr><td>Claude</td><td>Tokens, engine, templates, brand book, exports, technical QA</td></tr></table>
<table class="dense" style="margin-top:5mm"><colgroup><col style="width:36%"><col></colgroup><tr><th>State</th><th>Meaning</th></tr><tr><td>proposed</td><td>Made, not reviewed</td></tr><tr><td>prototype</td><td>Drafts and this book only</td></tr><tr><td>approved</td><td>Usable in production</td></tr><tr><td>retired</td><td>Kept for history</td></tr></table></div>
<div class="c8"><table class="dense"><colgroup><col style="width:34%"><col style="width:20%"><col></colgroup><tr><th>Item</th><th>Status</th><th>Note</th></tr>
${[['Visual standard 2.0 FINAL', 'Approved', 'Author, 12.12: no further redesign'], ['Onest (Cyrillic) · functional colours', 'Approved', 'A2 · A3, per Final Production Lock'], ['Mark on light grounds', 'Approved', 'Monochrome; two-tone proposal closed (A4)'], ['Graphic Language RC3b, three modes', 'Approved', 'Art standard; no redesign cycle'], ['Book covers and spines', 'Approved', 'Spine width from printer spec; 4.2 mm mark exception'], ['Site RC3 design', 'Approved', 'Publication needs a separate decision'], ['Alternativa', 'Resolved', '“What else?” stays a headline'], ['Production gate in every interface', 'Done', 'Editor, CLI, generators; 14/14 browser checks'], ['Character Library v1 rc2 (24)', 'Done', 'Integrated: IDs and meaning kept, five production slots each'], ['Production originals for characters', 'Open', 'ChatGPT, one by one from S01-01 Lime Cat; replaced through the catalogue']].map(r => `<tr><td>${r[0]}</td><td><span class="chip" style="${r[1] === 'Approved' || r[1] === 'Resolved' || r[1] === 'Done' ? 'background:#111;color:#F5F3EF;border-color:#111' : r[1] === 'Blocked' ? 'color:#B3261E' : ''}">${r[1]}</span></td><td>${r[2]}</td></tr>`).join('')}</table></div></div>`);
// 22 Correct / incorrect
{
  const dd = await A.dosDonts();
  P('22', `${head('22', 'Correct and incorrect', 'Most errors come from three things: the wrong ground, too many words, and decoration. The engine refuses most of them before they reach a file.')}
  <div class="body" style="display:block"><div class="ddgrid ok">${dd.ok}</div></div>`);
  P('22', `${head('22', 'Six common errors', 'Each of these breaks recognition or legibility. The engine refuses the ground and Research errors outright; the rest are caught in review.')}<div class="body" style="display:block"><div class="ddgrid bad">${dd.bad}</div></div>`);
}
// 23 Implementation
P('23', `${head('23', 'Implementation', 'One source of truth in the repository. Change a token once; the website, the editor, the CLI, the graphics and this book follow.')}
<div class="body"><div class="c7"><table class="airy"><colgroup><col style="width:42%"><col></colgroup><tr><th>Path</th><th>What it is</th></tr>
${[['tokens/ef.tokens.json', 'All visual parameters (DTCG format)'], ['dist/ef-tokens.css · .js · .json', 'Generated variables and contrast report'], ['components/ef-components.css', 'Buttons, chips, fields, tables, navigation'], ['lib/ef-card.js', 'Card engine and production gate'], ['lib/ef-select.js', 'Character selection by meaning'], ['characters/catalog.json', 'Character catalogue and schema'], ['graphics/', 'Graphic Language RC3b, figures, data, verification'], ['editions/spines.html', 'Spine system'], ['editor/ · cli/render.mjs', 'Editor and batch renderer'], ['book/edition.html', 'This book; PDF via cli/book-pdf.mjs']].map(r => `<tr><td class="mono" style="font-weight:400;font-size:6.4pt">${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table></div>
<div class="c5 stack sb"><pre>node tokens/build.mjs
node --test tests/*.test.mjs
node cli/qa.mjs
node graphics/tests/verify.mjs
node cli/book-pdf.mjs</pre>
<pre># spec.json
{ "headline": "Find|a way.",
  "label": "Via minima",
  "ground": "ink",
  "format": "portrait" }</pre></div></div>`);

// BACK COVER
P(null, `<div style="display:grid;place-items:center;height:100%;text-align:center"><div>${mk(C.paper, C.blue, 54, ';margin:0 auto')}<p class="cap" style="margin:10mm auto 0;max-width:none">EF Brand System · ${VERSION} · ${DATE}</p><p class="cap" style="margin:2mm auto 0;max-width:none">Elena Pavlova · Independent Researcher · ORCID 0009-0008-0372-166X</p></div></div>`, 'deep');

// =====================================================================================
// numbering, running heads, contents, navigation
const total = pages.length;
const first = {};
pages.forEach((p, i) => { if (p.sec && p.sec !== 'toc' && !first[p.sec]) first[p.sec] = i + 1; });
const html = pages.map((p, i) => {
  const n = i + 1; const id = p.sec && p.sec !== 'toc' && first[p.sec] === n ? ` id="s${p.sec}"` : (p.sec === 'toc' ? ' id="contents"' : '');
  const dark = /dark|deep/.test(p.cls); const isCover = n === 1 || n === total;
  const rh = isCover ? '' : `<div class="rh"><span class="sec">${p.sec && p.sec !== 'toc' ? `<b>${p.sec}</b>${SEC[p.sec]}` : 'Contents'}</span><span>EF Brand System 2.0</span></div>`;
  const rf = isCover ? '' : `<div class="rf">${mk(dark ? C.paper : C.ink, dark ? C.blue : C.ink, 13)}<span class="pn">${String(n).padStart(2, '0')} <span style="font-weight:400;opacity:.6">/ ${total}</span></span></div>`;
  const bm = p.sec && p.sec !== 'toc' && first[p.sec] === n ? `<h1 style="position:absolute;left:0;top:0;font-size:1px;line-height:1;color:transparent;margin:0">${p.sec} ${SEC[p.sec]}</h1>` : '';
  return `<section class="pg ${p.cls}"${id} data-n="${n}">${bm}${rh}${p.html}${rf}</section>`;
}).join('');
document.getElementById('pages').innerHTML = html;
document.getElementById('tocbody').innerHTML = PARTS.map(([r, t, ss]) => `<div class="part"><span>Part ${r} · ${t}</span>${ss.map(s => `<a href="#s${s}"><i>${s}</i>${SEC[s]}<em>${String(first[s]).padStart(2, '0')}</em></a>`).join('')}</div>`).join('');
document.getElementById('jump').innerHTML = `<option value="contents">Contents</option>` + Object.keys(SEC).map(s => `<option value="s${s}">${s} · ${SEC[s]} — p. ${first[s]}</option>`).join('');
document.getElementById('jump').onchange = (e) => document.getElementById(e.target.value).scrollIntoView();
document.getElementById('navmark').innerHTML = mk(C.paper, C.blue, 16);

// size every engine card to its box
const extra = document.createElement('style');
extra.textContent = `.cardwrap svg{width:100%;height:auto}.mbox{display:flex;align-items:flex-end;justify-content:center}.mbox svg{box-shadow:0 0 0 .2mm rgba(245,243,239,.12)}
.ddgrid{display:grid;gap:var(--g)}.ddgrid.ok{grid-template-columns:repeat(3,minmax(0,1fr));max-width:220mm}.ddgrid.bad{grid-template-columns:repeat(3,minmax(0,1fr));max-width:190mm;margin-top:2mm;gap:4mm 8mm}.ddgrid.ok{max-width:none!important}
.dd p{font-size:7.4pt;line-height:1.4;margin-top:2mm}.dd .logo-tile{aspect-ratio:1/1;display:grid;place-items:center}
.dd.bad .cardwrap,.dd.bad .logo-tile{outline:.6mm solid #FF7833;outline-offset:-.6mm}
#logobad .dd p{color:var(--t2)}`;
document.head.appendChild(extra);
await document.fonts.ready;
await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })));
document.body.dataset.ready = '1';
