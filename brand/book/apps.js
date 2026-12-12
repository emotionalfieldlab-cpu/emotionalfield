// EF Brand System 2.0 — application mockups shared by the Brand Book and the Gallery.
// Every mockup is built from tokens, the mark paths and the card engine. No photographs, no third-party UI.
import * as E from '../lib/ef-card.js';

let EF; const C = {};
export async function boot(base = '..') {
  const r = await E.init({ base }); EF = r.EF;
  Object.assign(C, { ink: '#111111', deep: '#0A0A0A', paper: '#F5F3EF', blue: '#B8D4F0', blueDeep: '#2E5E8E', lime: '#D4FF00', pink: '#FF80B5', cyan: '#00E5EF', t2: '#B1AEA6', t3: '#8B8880', l2: '#5E5B55', l3: '#6B6862', paper2: '#EBE7E1' });
  return r;
}
export const mark = (d = C.paper, r = C.blue, h = 24, extra = '') => `<svg class="mk" viewBox="${EF.mark.viewBox}" style="height:${h}px;width:auto;display:block${extra}" aria-label="EF"><path d="${EF.mark.partial}" fill="${d}"/><path d="${EF.mark.rho}" fill="${r}"/></svg>`;
export async function card(spec, cls = '') { const { svg } = await E.renderSVG(spec); return `<div class="cardwrap ${cls}">${svg}</div>`; }
const lines = (n, w = [100, 96, 92, 98, 70], c = 'rgba(17,17,17,.14)', h = 6, gap = 7) => Array.from({ length: n }, (_, i) => `<i style="display:block;height:${h}px;width:${w[i % w.length]}%;background:${c};margin-bottom:${gap}px;border-radius:1px"></i>`).join('');
const frame = (label, inner, cls = '') => `<figure class="app ${cls}">${inner}<figcaption>${label}</figcaption></figure>`;

// ---------- Scientific ----------
export function paperTitle() {
  return frame('Scientific publication · title page · A4', `<div class="sheet a4 paper">
    <div class="row sb">${mark(C.ink, C.ink, 18)}<span class="mono s">EF RESEARCH · PREPRINT</span></div>
    <div style="margin-top:16%"><div class="mono s c3">EF Foundations v3.0</div>
    <h3 class="thin" style="font-size:2.05em;line-height:1.04;margin:.35em 0 .5em;letter-spacing:-.03em">Foundations of Informational Reality</h3>
    <div class="s">Elena Pavlova</div><div class="xs c3">Independent Researcher · ORCID 0009-0008-0372-166X</div></div>
    <div style="margin-top:9%"><div class="mono xs c3" style="margin-bottom:8px">ABSTRACT</div>${lines(4)}</div>
    <div class="foot mono xs c3"><span>DOI 10.5281/zenodo.25114051</span><span>12.12.2026</span></div></div>`);
}
export function reportCover() {
  return frame('Research report · cover', `<div class="sheet a4" style="background:${C.deep};color:${C.paper}">
    <div class="row sb">${mark(C.paper, C.blue, 18)}<span class="mono xs" style="color:${C.t3}">EF-RR · SAMPLE</span></div>
    <div style="position:absolute;left:9%;right:9%;bottom:16%"><div class="mono xs" style="color:${C.blue};letter-spacing:.14em">RESEARCH REPORT</div>
    <h3 class="thin" style="font-size:2.2em;line-height:1.02;margin:.3em 0;letter-spacing:-.035em">Report title<br>in one or two lines</h3>
    <div class="xs" style="color:${C.t2}">Status labels, sources and § references inside.</div></div>
    <div class="foot mono xs" style="color:${C.t3}"><span>emotionalfield.org</span><span>v1.0</span></div></div>`);
}
export function slide() {
  return frame('Academic presentation · 16:9', `<div class="sheet wide paper" style="display:grid;grid-template-columns:1fr 1fr;gap:6%;padding:6%">
    <div><div class="mono xs c3">§ 6 · SECTION</div><h3 class="thin" style="font-size:1.9em;line-height:1.05;margin:.4em 0 .6em;letter-spacing:-.03em">One idea<br>per slide.</h3>
    <div class="xs" style="color:${C.l2};max-width:22em">A short statement with its status chip and section reference. No decoration.</div>
    <div style="margin-top:1.2em"><span class="chip" style="color:${C.blueDeep};border-color:rgba(46,94,142,.4)">[DEF]</span> <span class="chip c3">§6</span></div></div>
    <div><img src="../book/img/viz-f1-paper.png" alt="Figure in the EF grammar" style="width:100%;display:block"></div>
    <div class="foot mono xs c3" style="left:6%;right:6%"><span>${'EF Foundations v3.0'}</span><span>12</span></div></div>`);
}
export function chart(mini = false) {
  const W = 360, H = 220, P = 34; const xs = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  const a = [12, 18, 26, 31, 40, 44, 52, 55, 61], b = [30, 31, 29, 34, 33, 37, 36, 40, 41];
  const X = (i) => P + i * (W - P - 10) / 8, Y = (v) => H - 24 - v * (H - 24 - 14) / 70;
  const path = (d) => d.map((v, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join('');
  const grid = [0, 20, 40, 60].map(v => `<line x1="${P}" x2="${W - 10}" y1="${Y(v)}" y2="${Y(v)}" stroke="rgba(17,17,17,.1)"/><text x="${P - 8}" y="${Y(v) + 4}" text-anchor="end" font-size="10" fill="${C.l3}" font-family="DM Mono">${v}</text>`).join('');
  const svg = `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block" role="img" aria-label="Style sample chart">
    ${grid}<line x1="${P}" x2="${W - 10}" y1="${H - 24}" y2="${H - 24}" stroke="${C.ink}" stroke-width="1"/>
    ${xs.map(i => `<text x="${X(i)}" y="${H - 8}" text-anchor="middle" font-size="10" fill="${C.l3}" font-family="DM Mono">${i}</text>`).join('')}
    <path d="${path(a)}" fill="none" stroke="${C.blueDeep}" stroke-width="2"/><path d="${path(b)}" fill="none" stroke="${C.ink}" stroke-width="1.5" stroke-dasharray="4 3"/>
    <circle cx="${X(8)}" cy="${Y(61)}" r="3" fill="${C.blueDeep}"/><text x="${X(8) - 6}" y="${Y(61) - 8}" text-anchor="end" font-size="11" fill="${C.blueDeep}" font-family="DM Sans">Series A</text>
    <text x="${X(8) - 6}" y="${Y(41) + 16}" text-anchor="end" font-size="11" fill="${C.ink}" font-family="DM Sans">Series B</text></svg>`;
  if (mini) return `<div style="background:#fff0">${svg}<div class="xs c3" style="margin-top:6px">Figure 1. Sample data, style only.</div></div>`;
  return frame('Scientific diagram · chart style', `<div class="sheet paper" style="aspect-ratio:16/10;padding:7%">${svg}<div class="xs" style="color:${C.l2};margin-top:10px"><b style="font-weight:500">Figure 1.</b> Sample data, style only. Direct labels, no legend box, one accent series in EF Blue Deep, reference series in graphite.</div></div>`);
}
export function schematic() {
  const n = [[60, 70, 'A'], [190, 40, 'B'], [300, 100, 'C'], [150, 150, 'D']];
  const e = [[0, 1], [1, 2], [0, 3], [3, 2]];
  const svg = `<svg viewBox="0 0 360 200" style="width:100%;display:block">${e.map(([i, j]) => `<line x1="${n[i][0]}" y1="${n[i][1]}" x2="${n[j][0]}" y2="${n[j][1]}" stroke="${C.ink}" stroke-width="1.2"/>`).join('')}
   ${n.map(([x, y, t], i) => `<circle cx="${x}" cy="${y}" r="${i === 1 ? 15 : 12}" fill="${i === 1 ? C.blue : C.paper}" stroke="${C.ink}" stroke-width="1.2"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-size="11" font-family="DM Mono" fill="${C.ink}">${t}</text>`).join('')}</svg>`;
  return frame('Scientific diagram · schematic', `<div class="sheet paper" style="aspect-ratio:16/10;padding:7%">${svg}<div class="xs" style="color:${C.l2};margin-top:8px"><b style="font-weight:500">Figure 2.</b> Schematic style: 1.2 px graphite strokes, DM Mono node labels, one highlighted element in EF Blue.</div></div>`);
}

// ---------- Publishing ----------
export function bookResearch() {
  return frame('EF Research edition · 170×240 mm', `<div class="sheet book paper" style="padding:10% 10% 9%">
    ${mark(C.ink, C.ink, 20)}
    <div style="position:absolute;left:10%;right:10%;top:34%"><div class="mono xs c3">EF FOUNDATIONS v3.0</div>
    <h3 class="thin" style="font-size:2.3em;line-height:1.02;letter-spacing:-.035em;margin:.3em 0">Foundations of Informational Reality</h3></div>
    <div class="foot" style="left:10%;right:10%;bottom:7%;display:block"><div class="s">Elena Pavlova</div><div class="mono xs c3" style="margin-top:4px">DOI 10.5281/zenodo.25114051</div></div></div>`);
}
export async function editionsSeries() {
  const s = [['Find|a way.', 'Via minima', 'ink', 'EF-CHR-S01-01', '01'], ['Too|much.', 'Densitas', 'paper', 'EF-CHR-S01-03', '02'], ['Stay|intact.', 'Stabilitas', 'cyan', 'EF-CHR-S01-12', '03']];
  const cov = await Promise.all(s.map(([h, l, g, c, n]) => card({ headline: h, label: l, ground: g, character: c, format: 'ebook-cover', eyebrow: `EF Editions · ${n}`, byline: 'Elena Pavlova', mode: 'editions' }, 'book-c')));
  return frame('EF Editions · series of three (illustrative titles)', `<div class="series">${cov.join('')}</div>`, 'wide');
}
export async function wrapCover() {
  const front = await card({ headline: 'Find|a way.', label: 'Via minima', ground: 'ink', character: 'EF-CHR-S01-01', format: 'ebook-cover', eyebrow: 'EF Editions · 01', byline: 'Elena Pavlova', mode: 'editions' }, 'book-c');
  return frame('Back · spine · front (print wrap)', `<div class="wrap3">
    <div class="sheet book" style="background:${C.ink};color:${C.paper};padding:12% 11%"><div class="xs" style="color:${C.t2};max-width:16em;line-height:1.55">Back-cover copy sits in a single narrow column, DM Sans Regular. One idea, three to five sentences.</div>
      <div style="margin-top:10%">${lines(5, [100, 92, 96, 88, 60], 'rgba(245,242,238,.14)', 5, 7)}</div>
      <div class="foot" style="left:11%;right:11%;bottom:8%"><span>${mark(C.paper, C.blue, 14)}</span><span style="background:#fff;width:34%;aspect-ratio:2/1;display:block"></span></div></div>
    <div class="spine" style="background:${C.ink}"><span class="vert">Find a way.&nbsp;&nbsp;<span style="color:${C.blue}">Via minima</span></span><span style="position:absolute;bottom:4%;left:50%;transform:translateX(-50%)">${mark(C.paper, C.blue, 12)}</span></div>
    ${front}</div>`, 'wide');
}
export function interior() {
  const p = 'This spread shows the EF Editions text block: DM Sans Regular at 10.5 pt on 15.75 pt leading, a single column of about sixty-five characters, generous outer margins and a quiet running head. Headings are bold and large; emphasis comes from space, not from colour. Footnotes and § references use DM Mono at a smaller size. Pages are numbered at the outer foot.';
  return frame('Interior spread · chapter opener and text page', `<div class="spread">
    <div class="sheet book paper" style="padding:12% 12% 10% 14%"><div class="mono xs c3">CHAPTER</div><div class="thin" style="font-size:4.2em;line-height:1;letter-spacing:-.04em;margin:.12em 0 .3em">01</div><h3 class="thin" style="font-size:1.6em;line-height:1.08;letter-spacing:-.03em">The chapter title, set bold and large</h3>
      <div class="foot mono xs c3" style="left:14%;right:12%"><span>2</span><span></span></div></div>
    <div class="sheet book paper" style="padding:12% 14% 10% 12%"><div class="mono xs c3" style="margin-bottom:12%">EF EDITIONS · FIND A WAY.</div>
      <p class="bk">${p}</p><p class="bk">${p.slice(0, 210)}…</p><p class="bk xs c3" style="font-family:'DM Mono';margin-top:1.2em">¹ Source: EF Foundations v3.0, §8.5.</p>
      <div class="foot mono xs c3" style="left:12%;right:14%"><span></span><span>3</span></div></div></div>`, 'wide');
}
export function epub() {
  return frame('EPUB (reflowable) and PDF (fixed) on a phone', `<div class="phone paper" style="padding:12% 9%">
    <div class="mono xs c3" style="margin-bottom:1.2em">CHAPTER 01</div><h3 class="thin" style="font-size:1.6em;line-height:1.08;letter-spacing:-.03em;margin-bottom:.8em">The chapter title</h3>
    <p class="bk" style="font-size:.78em">EPUB inherits the same scale: body 1 em DM Sans Regular, line-height 1.55, headings bold. Characters appear only on the cover and chapter openers, never inside the text.</p>
    ${lines(7, [100, 95, 98, 90, 96, 99, 64], 'rgba(17,17,17,.12)', 5, 8)}</div>`);
}

// ---------- Digital ----------
export function siteShot(src, label, cls = '') { return frame(label, `<div class="browser ${cls}"><div class="bar"><i></i><i></i><i></i><span>emotionalfield.org</span></div><img src="${src}" alt="${label}" loading="lazy"></div>`, cls === 'mob' ? '' : 'wide'); }
export async function productPage() {
  const cover = await card({ headline: 'Find|your fit.', label: 'Concordantia', ground: 'ink', character: 'EF-CHR-S01-06', format: 'product-cover', eyebrow: 'EF Products', mode: 'products', signature: 'mark' });
  return frame('Product page (desktop) · layout sample', `<div class="browser"><div class="bar"><i></i><i></i><i></i><span>emotionalfield.org/products/…</span></div>
    <div class="ef" style="padding:4% 6%;display:grid;grid-template-columns:1fr 1.1fr;gap:6%;align-items:center;font-size:12px">
     <div>${cover}</div>
     <div><div class="ef-eyebrow" style="font-size:9px">EF Products · Method</div><h3 class="ef-h2" style="font-size:3.2em;margin:.25em 0 .4em">Find your fit.</h3>
     <p class="ef-body" style="font-size:1.15em">A short, plain description of what the buyer gets and how it helps. Product claims carry [PRODUCT] labels; no scientific status is implied.</p>
     <div style="display:flex;gap:16px;align-items:center;margin-top:1.6em"><span class="ef-btn" style="min-height:34px;padding:0 16px;font-size:11px">Get it · $—</span><span class="ef-link" style="font-size:12px">What's inside</span></div>
     <div class="ef-rows" style="margin-top:1.8em;font-size:12px"><div><span class="ef-mono" style="font-size:11px">Format</span><span style="color:var(--fg2)">PDF, 24 pages</span></div><div><span class="ef-mono" style="font-size:11px">Delivery</span><span style="color:var(--fg2)">Instant download</span></div></div></div></div></div>`, 'wide');
}
export async function mobileUI() {
  const t = await Promise.all([['Find|a way.', 'Via minima', 'ink', 'EF-CHR-S01-01'], ['Notice|more.', 'Perceptio', 'pink', 'EF-CHR-S01-02']].map(([h, l, g, c]) => card({ headline: h, label: l, ground: g, character: c, format: 'square', mode: 'products' })));
  return frame('Mobile interface · 390 px', `<div class="phone ef" style="padding:0"><div style="height:44px;display:flex;align-items:center;justify-content:space-between;padding:0 16px;border-bottom:1px solid var(--line)">${mark(C.paper, C.blue, 16)}<span class="ef-eyebrow" style="font-size:9px">Menu</span></div>
   <div style="padding:16px"><div class="ef-eyebrow" style="font-size:9px">Products</div><div class="ef-h2" style="font-size:24px;margin:.3em 0 .7em">Small tools for real situations.</div>
   <div style="display:grid;gap:10px">${t.map(x => `<div>${x}<div style="display:flex;justify-content:space-between;font-size:11px;padding:8px 0;color:var(--fg2)"><span>Method · PDF</span><span class="ef-mono" style="font-size:10px">$—</span></div></div>`).join('')}</div></div></div>`);
}
export function components() {
  return frame('System components (live CSS)', `<div class="ef" style="padding:28px;display:grid;gap:22px">
    <div style="display:flex;gap:14px;flex-wrap:wrap;align-items:center"><button class="ef-btn">Primary action</button><button class="ef-btn ef-btn-ghost">Secondary</button><a class="ef-link" href="#">Text link →</a></div>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><span class="ef-chip ef-chip-ont">[ONT]</span><span class="ef-chip">[DEF]</span><span class="ef-chip ef-chip-t">[T]</span><span class="ef-chip ef-chip-h">[HYP]</span><span class="ef-chip">§8.5</span></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px"><label class="ef-field"><span>Field label</span><input class="ef-input" value="Input text"></label><label class="ef-field"><span>Select</span><select class="ef-select"><option>Option</option></select></label></div>
    <div class="ef-term"><b>Via minima</b><p>Least-resistance path. Definition from the glossary.</p><span class="ef-chip">§8.5</span></div>
    <div class="ef-light" style="padding:22px;display:grid;gap:14px"><div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><button class="ef-btn">Primary on light</button><button class="ef-btn ef-btn-ghost">Secondary</button><a class="ef-link ef-accent" href="#">Link in EF Blue Deep</a></div>
    <div style="display:flex;gap:8px"><span class="ef-chip ef-chip-ont">[ONT]</span><span class="ef-chip ef-chip-t">[T]</span><span class="ef-chip ef-chip-h">[HYP]</span></div></div></div>`, 'wide');
}

// ---------- Commerce ----------
export async function gumroadThumbs() {
  const t = await card({ headline: 'Find|a way.', label: 'Via minima', ground: 'ink', character: 'EF-CHR-S01-01', format: 'gumroad-thumb', mode: 'products' });
  return frame('Gumroad thumbnail · 1200×1200 shown at 240 / 180 / 120 px', `<div style="display:flex;gap:20px;align-items:flex-end;flex-wrap:wrap">${[240, 180, 120].map(w => `<div style="width:${w}px">${t}<div class="mono xs c3" style="margin-top:6px">${w} px</div></div>`).join('')}</div>`);
}
export async function gumroadCover() { return frame('Gumroad cover · 1280×720', await card({ headline: 'Find|your fit.', label: 'Concordantia', ground: 'ink', character: 'EF-CHR-S01-06', format: 'gumroad-cover', eyebrow: 'EF Products · Method', sub: 'A one-page method for checking fit before you build.', signature: 'mark', mode: 'products' }), 'wide'); }
export async function productPreview() {
  const cov = await card({ headline: 'Too|much.', label: 'Densitas', ground: 'paper', character: 'EF-CHR-S01-03', format: 'product-cover', eyebrow: 'EF Products · Workbook', signature: 'mark', mode: 'products' });
  return frame('Product preview · cover, contents, worksheet', `<div class="pv3"><div>${cov}</div>
   <div class="sheet pp paper" style="padding:10%"><div class="mono xs c3">CONTENTS</div>${['How to use this', 'The one-page check', 'Worked example', 'Blank sheets'].map((x, i) => `<div style="display:flex;justify-content:space-between;border-top:1px solid rgba(17,17,17,.12);padding:.55em 0;font-size:.82em"><span>${x}</span><span class="mono c3">${String(i * 4 + 3).padStart(2, '0')}</span></div>`).join('')}</div>
   <div class="sheet pp paper" style="padding:10%"><div class="mono xs c3">WORKSHEET</div><div style="font-weight:700;font-size:1.3em;letter-spacing:-.03em;line-height:.95;margin:.6em 0">What is too much today?</div>${[1, 2, 3].map(i => `<div style="border-bottom:1px solid rgba(17,17,17,.25);height:2.1em;display:flex;align-items:flex-end;font-size:.7em" class="mono c3">${i}</div>`).join('')}</div></div>`, 'wide');
}
export async function collection() {
  const s = [['Find|a way.', 'Via minima', 'ink', 'EF-CHR-S01-01'], ['Notice|more.', 'Perceptio', 'pink', 'EF-CHR-S01-02'], ['Too|much.', 'Densitas', 'paper', 'EF-CHR-S01-03'], ['Let it|through.', 'Permeabilitas', 'lime', 'EF-CHR-S01-05'], ['Better|together.', 'Interactio', 'cyan', 'EF-CHR-S01-07'], ['Find your|balance.', 'Aequilibrium', 'ink', 'EF-CHR-S01-09']];
  const t = await Promise.all(s.map(([h, l, g, c]) => card({ headline: h, label: l, ground: g, character: c, format: 'gumroad-thumb', mode: 'products' })));
  return frame('Product collection · storefront grid', `<div class="ef" style="padding:24px"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px">${mark(C.paper, C.blue, 18)}<span class="ef-eyebrow" style="font-size:10px">EF · Products</span></div>
   <div class="grid6">${t.map((x, i) => `<div>${x}<div style="display:flex;justify-content:space-between;font-size:12px;padding:8px 0 0;color:var(--fg2)"><span>${s[i][0].replace('|', ' ')}</span><span class="ef-mono" style="font-size:11px">$—</span></div></div>`).join('')}</div></div>`, 'wide');
}

// ---------- Communication ----------
export async function social() {
  const tg = await card({ headline: 'Notice|more.', label: 'Perceptio', ground: 'pink', character: 'EF-CHR-S01-02', format: 'portrait' });
  const ig = await card({ headline: 'Keep|moving.', label: 'Velocitas', ground: 'paper', character: 'EF-CHR-S01-08', format: 'portrait' });
  const pin = await card({ headline: 'Become|different.', label: 'Transformatio', ground: 'pink', character: 'EF-CHR-S01-10', format: 'pinterest' });
  const li = await card({ headline: 'Better|together.', label: 'Interactio', ground: 'cyan', character: 'EF-CHR-S01-07', format: 'square' });
  const og = await card({ headline: 'Change|the game.', label: 'Generatio', ground: 'ink', character: 'EF-CHR-S01-04', format: 'og', signature: 'url' });
  const yt = await card({ headline: 'Stay|intact.', label: 'Stabilitas', ground: 'cyan', character: 'EF-CHR-S01-12', format: 'video-cover' });
  const vt = await card({ headline: 'Find|your fit.', label: 'Concordantia', ground: 'ink', character: 'EF-CHR-S01-06', format: 'vertical' });
  const post = (who, body, img, cls = '') => `<div class="post ${cls}"><div class="ph"><span class="av">${mark(C.paper, C.blue, 12)}</span><span><b>${who}</b><br><span class="c3">now</span></span></div>${img}<div class="pt">${body}</div></div>`;
  return [
    frame('Telegram channel post · 4:5', post('Emotional Field', 'One line of copy. The card carries the idea; the text adds context and a link.', tg)),
    frame('Instagram feed · 4:5', post('emotionalfield', '<b>emotionalfield</b> Keep moving. Caption in plain language; Latin term once.', ig)),
    frame('Pinterest pin · 2:3', `<div class="post">${pin}<div class="pt"><b>Become different.</b><br><span class="c3">emotionalfield.org</span></div></div>`),
    frame('LinkedIn post · 1:1', post('Elena Pavlova', 'A professional framing of the same idea, two to three sentences.', li)),
    frame('Open Graph / link preview · 1200×630', `<div class="post">${og}<div class="pt"><span class="c3 mono xs">EMOTIONALFIELD.ORG</span><br><b>Page title</b><br><span class="c3">Meta description, one sentence.</span></div></div>`, 'wide'),
    frame('Video cover · 16:9', `<div style="position:relative">${yt}<span class="mono xs" style="position:absolute;right:8px;bottom:8px;background:rgba(0,0,0,.8);color:#fff;padding:2px 6px">4:12</span></div>`, 'wide'),
    frame('Vertical · 9:16 (stories, shorts) with safe areas', `<div class="vt">${vt}<i class="safe t"></i><i class="safe b"></i></div>`),
  ];
}

// ---------- Correct / incorrect ----------
export async function dosDonts() {
  const ok = [
    [{ headline: 'Find|a way.', label: 'Via minima', ground: 'ink', character: 'EF-CHR-S01-01', format: 'square' }, 'Graphite ground, off-white headline, EF Blue rule and label.'],
    [{ headline: 'Notice|more.', label: 'Perceptio', ground: 'pink', character: 'EF-CHR-S01-02', format: 'square' }, 'Accent ground with graphite type; the character fill differs from the ground.'],
    [{ headline: 'Too|much.', label: 'Densitas', ground: 'paper', character: 'EF-CHR-S01-03', format: 'square' }, 'Black props only on light grounds.'],
  ];
  const bad = [
    [{ headline: 'Let it|through.', label: 'Permeabilitas', ground: 'lime', character: 'EF-CHR-S01-01', format: 'square' }, 'Lime cat on lime ground: the character disappears.', ''],
    [{ headline: 'Too|much.', label: 'Densitas', ground: 'ink', character: 'EF-CHR-S01-03', format: 'square' }, 'Black block on graphite: the story is lost.', ''],
    [{ headline: 'Notice|more.', label: 'Perceptio', ground: 'pink', character: 'EF-CHR-S01-02', format: 'square' }, 'Stretched or squeezed artwork.', 'transform:scaleX(1.35);transform-origin:left'],
    [{ headline: 'Find|a way.', label: 'Via minima', ground: 'ink', character: 'EF-CHR-S01-01', format: 'square' }, 'Gradients, glows or effects on the card.', 'GRAD'],
    [{ headline: 'Keep moving, keep going, never stop, faster than ever before.', label: 'Velocitas', ground: 'paper', character: 'EF-CHR-S01-08', format: 'square' }, 'Long headlines: keep to 2–3 lines and one idea.', ''],
    [{ headline: 'EF Foundations|v3.0', label: '', ground: 'paper', character: 'EF-CHR-S01-12', format: 'square', mode: 'research' }, 'Characters on Research materials.', ''],
  ];
  const okH = await Promise.all(ok.map(async ([s, t]) => `<div class="dd ok">${await card(s)}<p><b>Do.</b> ${t}</p></div>`));
  const badH = await Promise.all(bad.map(async ([s, t, st]) => { const { svg } = await E.renderSVG(s); const ov = st === 'GRAD' ? '<i style="position:absolute;inset:0;background:linear-gradient(135deg,rgba(204,255,0,.55),rgba(255,128,181,.35) 45%,rgba(0,221,232,.5));mix-blend-mode:screen"></i>' : ''; return `<div class="dd bad"><div class="cardwrap" style="overflow:hidden;position:relative"><div style="${st === 'GRAD' ? '' : st}">${svg}</div>${ov}</div><p><b>Don't.</b> ${t}</p></div>`; }));
  const logoBad = [['transform:rotate(-14deg)', 'Rotate'], ['transform:scaleX(1.5)', 'Stretch'], ['filter:drop-shadow(0 0 10px #B8D4F0)', 'Add effects'], ['--x:1', 'Recolour ρ'], ['--y:1', 'Outline'], ['--z:1', 'Lock up with a cat']];
  const lb = logoBad.map(([st, t]) => {
    let m = `<div style="${st.startsWith('--') ? '' : st}">${mark(C.paper, C.blue, 44)}</div>`;
    if (st === '--x:1') m = mark(C.paper, C.pink, 44);
    if (st === '--y:1') m = `<svg viewBox="${EF.mark.viewBox}" style="height:44px"><path d="${EF.mark.partial}" fill="none" stroke="${C.paper}" stroke-width="14"/><path d="${EF.mark.rho}" fill="none" stroke="${C.blue}" stroke-width="14"/></svg>`;
    if (st === '--z:1') m = `<div style="display:flex;align-items:center;gap:6px">${mark(C.paper, C.blue, 40)}<img src="../characters/prototype/EF-CHR-S01-12.png" style="height:46px" alt=""></div>`;
    return `<div class="dd bad"><div class="logo-tile" style="background:${C.ink}">${m}</div><p><b>Don't.</b> ${t}.</p></div>`;
  });
  return { ok: okH.join(''), bad: badH.join(''), logo: lb.join('') };
}
