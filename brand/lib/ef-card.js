// EF card engine — one renderer for the editor, the brand book, the gallery and the CLI.
// Text, character, ground and format are independent parameters. Typography is set
// programmatically as live SVG text; it is never part of an illustration.
// Browser ES module (needs document.fonts + canvas for measurement).

export const STOP = new Set(['a', 'an', 'the', 'to', 'of', 'in', 'on', 'at', 'by', 'for', 'and', 'or', 'is', 'it', 'its', 'your', 'my', 'we',
  'и', 'в', 'во', 'с', 'со', 'к', 'ко', 'на', 'не', 'по', 'о', 'об', 'от', 'до', 'из', 'за', 'у', 'а', 'но', 'что', 'как', 'это', 'ни', 'же']);

import { scoreItem, THRESHOLD } from './ef-select.js';

let EF = null, CATALOG = null, BASE = '';
const imgCache = new Map();
const fontCache = {};

export async function init({ base = '..', tokens, catalog } = {}) {
  BASE = base.replace(/\/$/, '');
  EF = tokens || (await (await fetch(`${BASE}/dist/ef-tokens.json`)).json());
  if (EF.mark) setMarkPaths(EF.mark);
  CATALOG = catalog || (await (await fetch(`${BASE}/characters/catalog.json`)).json());
  await Promise.all([
    document.fonts.load('700 40px "DM Sans"', 'Find'), document.fonts.load('400 40px "DM Sans"', 'Find'),
    document.fonts.load('700 40px "EF Cyrillic"', 'Ж'), document.fonts.load('400 40px "EF Cyrillic"', 'Ж'),
    document.fonts.load('400 20px "DM Mono"', 'EF'),
  ]);
  return { EF, CATALOG };
}
export const tokens = () => EF;
export const catalog = () => CATALOG;

// ---------- measurement ----------
const cv = (typeof document !== 'undefined') ? document.createElement('canvas').getContext('2d') : null;
const FAMILY = `"DM Sans", "EF Cyrillic", sans-serif`;
export function measure(text, size, weight = 700, ls = 0, family = FAMILY) {
  cv.font = `${weight} ${size}px ${family}`;
  const chars = [...text].length;
  return cv.measureText(text).width + Math.max(0, chars - 1) * ls * size;
}

// Best break of `words` into exactly L lines: minimise the widest line; penalise lines ending in stop words.
function bestBreak(words, L, size, weight, ls) {
  const n = words.length; if (L > n) return null;
  const w = (i, j) => measure(words.slice(i, j).join(' '), size, weight, ls);
  let best = null;
  const rec = (start, left, acc) => {
    if (left === 1) {
      const lines = [...acc, [start, n]];
      const widths = lines.map(([a, b]) => w(a, b));
      let cost = Math.max(...widths);
      lines.slice(0, -1).forEach(([a, b]) => { if (STOP.has(words[b - 1].toLowerCase().replace(/[^\p{L}]/gu, ''))) cost *= 1.35; });
      // prefer a shorter first line (approved cards: "Find / a way.") only as a tie-breaker
      cost += widths[0] > widths[widths.length - 1] ? 0.001 * widths[0] : 0;
      if (!best || cost < best.cost) best = { cost, lines: lines.map(([a, b]) => words.slice(a, b).join(' ')), widths };
      return;
    }
    for (let k = start + 1; k <= n - (left - 1); k++) rec(k, left - 1, [...acc, [start, k]]);
  };
  rec(0, L, []);
  return best;
}

// Explicit breaks with "|" or "\n" are respected.
export function setHeadline(text, maxW, sizeMax, sizeMin, maxLines, weight = 700, ls = -0.04) {
  const manual = /[|\n]/.test(text);
  const paras = manual ? text.split(/\s*[|\n]\s*/) : null;
  const words = text.replace(/\s*[|\n]\s*/g, ' ').trim().split(/\s+/);
  const minL = manual ? paras.length : (words.length >= 2 ? 2 : 1);
  for (let size = sizeMax; size >= sizeMin - 0.01; size *= 0.97) {
    if (manual) {
      const widths = paras.map(p => measure(p, size, weight, ls));
      if (Math.max(...widths) <= maxW && paras.length <= maxLines) return { size, lines: paras, widths, ok: true };
      continue;
    }
    for (let L = minL; L <= Math.min(maxLines, words.length); L++) {
      const b = bestBreak(words, L, size, weight, ls);
      if (b && Math.max(...b.widths) <= maxW) return { size, lines: b.lines, widths: b.widths, ok: true };
    }
  }
  const b = bestBreak(words, Math.min(maxLines, words.length), sizeMin, weight, ls) || { lines: [text], widths: [measure(text, sizeMin, weight, ls)] };
  return { size: sizeMin, lines: b.lines, widths: b.widths, ok: false };
}

// ---------- helpers ----------
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export function character(id) { return CATALOG.items.find(i => i.id === id) || null; }

// The file the engine draws. A character is referenced by ID everywhere (book, templates, generators); the file behind
// the ID is masters.digital, so an approved production master replaces the prototype without touching anything else.
export function activeAsset(item) {
  const d = item?.masters?.digital;
  if (d?.file && d.sha256 && d.px) return { file: d.file, px: d.px, sha256: d.sha256, status: d.status };
  return item ? { file: item.file, px: item.px, sha256: item.sha256, status: item.approval?.file } : null;
}

export async function imageData(item) {
  if (!item) return null;
  if (imgCache.has(item.id)) return imgCache.get(item.id);
  const p = (async () => {
    const a = activeAsset(item);
    const blob = await (await fetch(`${BASE}/characters/${a.file}`)).blob();
    let sha = null;
    try { const buf = await blob.arrayBuffer(); const h = await crypto.subtle.digest('SHA-256', buf); sha = [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, '0')).join(''); } catch { /* no SubtleCrypto (insecure context): integrity stays unverified */ }
    const url = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(blob); });
    return { url, w: a.px[0], h: a.px[1], sha };
  })();
  imgCache.set(item.id, p); return p;
}

async function fontFaceCss() {
  if (fontCache.css) return fontCache.css;
  const files = [['DM Sans', '200 700', 'fonts/dm-sans-200-700-latin.woff2'], ['DM Sans', '200 700', 'fonts/dm-sans-200-700-latin-ext.woff2'],
    ['EF Cyrillic', '100 900', 'fonts/onest-cyrillic.woff2'], ['DM Mono', '400', 'fonts/dm-mono-400-latin.woff2']];
  const parts = await Promise.all(files.map(async ([fam, wt, f]) => {
    const b = await (await fetch(`${BASE}/${f}`)).blob();
    const u = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(b); });
    return `@font-face{font-family:'${fam}';font-weight:${wt};src:url(${u}) format('woff2')}`;
  }));
  return (fontCache.css = parts.join(''));
}

// ---------- validation ----------
// Production policy (RC3). Draft mode reports problems; production mode (spec.production === true) turns every
// policy problem into a blocking error, and the CLI refuses to export a spec that has any error.
export const MODES = ['products', 'communication', 'editions', 'research', 'digital'];
// Terms the author has ruled out of the canon. They may never appear as labels or in copy as scientific terms.
export const REJECTED_TERMS = ['Alternativa'];
const words = s => String(s || '').replace(/[|\n]/g, ' ');
// Mark policy (Final Production Lock): the original ∂ρ mark is on by default on every product and communication card.
// Only these formats may drop it, because the mark would fall under 16 px at their display size (120–240 px thumbnails).
export const MARK_MODES = ['products', 'communication'];
export const MARK_EXEMPT_FORMATS = ['gumroad-thumb'];
// One normalisation for every production path (CLI, editor, generators, book): missing mode → communication,
// missing signature → the mark where the policy requires it.
export function normalize(spec) {
  const s = { ...spec };
  if (!s.mode) s.mode = 'communication';
  if (s.signature == null && MARK_MODES.includes(s.mode) && !MARK_EXEMPT_FORMATS.includes(s.format)) s.signature = 'mark';
  return s;
}
// Semantic fit of a character to the copy, with the same scoring the generator uses. A manual choice must pass it too;
// an explicit, recorded override (spec.semanticOverride = { reason }) turns the block into a warning.
export function semanticFit(item, spec) {
  const r = scoreItem(item, { text: words(spec.headline) + ' ' + words(spec.sub), concept: spec.label });
  return { ok: r.s >= THRESHOLD, score: r.s, why: r.why };
}
export function validate(spec) {
  const issues = []; const prod = spec.production === true; const strictLevel = prod ? 'error' : 'warn';
  const g = EF.grounds[spec.ground];
  if (!g) issues.push({ level: 'error', code: 'unknown-ground', msg: `Unknown ground "${spec.ground}"` });
  const fmt = EF.formats[spec.format];
  if (!fmt) issues.push({ level: 'error', code: 'unknown-format', msg: `Unknown format "${spec.format}"` });
  if (spec.mode && !MODES.includes(spec.mode)) issues.push({ level: 'error', code: 'unknown-mode', msg: `Unknown mode "${spec.mode}". Allowed: ${MODES.join(', ')}.` });
  if (g && spec.mode && !g.modes.includes(spec.mode)) issues.push({ level: 'error', code: 'ground-mode', msg: `The ${spec.ground} ground is not used in ${spec.mode} mode (allowed: ${g.modes.join(', ')}).` });
  const item = spec.character ? character(spec.character) : null;
  if (spec.character && !item) issues.push({ level: 'error', code: 'unknown-id', msg: `Unknown character ID "${spec.character}" (not in characters/catalog.json).` });
  if (spec.mode === 'research' && spec.character) issues.push({ level: 'error', code: 'research-character', msg: 'Research mode never uses characters.' });
  if (spec.byline && spec.mode !== 'editions') issues.push({ level: 'error', code: 'authorship', msg: 'Authorship rule: the author name appears only on authored EF Editions (mode "editions"), never on communication or product cards.' });
  if (item && !item.compatible_grounds.includes(spec.ground)) issues.push({ level: 'error', code: 'forbidden-combination', msg: `${item.id} is not compatible with the ${spec.ground} ground (${item.fills.join('/')} fill or black details).` });
  if (item && item.approval.subject !== 'approved') issues.push({ level: 'error', code: 'unapproved-subject', msg: `${item.id}: subject not approved by the author.` });
  if (item && item.approval.file !== 'approved' && item.masters?.digital?.status !== 'approved') issues.push({ level: strictLevel, code: 'unapproved-asset', msg: `${item.id}: ${item.approval.file} file, not an approved digital or print master. ${prod ? 'Production export blocked.' : 'Drafts only.'}` });
  for (const t of REJECTED_TERMS) if (new RegExp(`\\b${t}\\b`, 'i').test(`${words(spec.label)} ${words(spec.headline)} ${words(spec.sub)} ${words(spec.eyebrow)}`)) issues.push({ level: 'error', code: 'rejected-term', msg: `"${t}" is not part of the EF canon (author decision). Use "What else?" as a communication headline without a Latin label.` });
  if (spec.label && EF.glossary && !EF.glossary.includes(spec.label) && !REJECTED_TERMS.includes(spec.label)) issues.push({ level: strictLevel, code: 'non-canonical-term', msg: `Label "${spec.label}" is not a canonical Latin term (EF_GLOSSARY.json). New Latin terms need the author's decision.` });
  if (MARK_MODES.includes(spec.mode || 'communication') && !MARK_EXEMPT_FORMATS.includes(spec.format) && spec.signature !== 'mark' && !spec.markException) issues.push({ level: strictLevel, code: 'mark-required', msg: `The ∂ρ mark is required on ${spec.mode || 'communication'} cards (exempt formats: ${MARK_EXEMPT_FORMATS.join(', ')}).` });
  if (item && spec.mode !== 'research' && (spec.headline || spec.label)) {
    const fit = semanticFit(item, spec);
    if (!fit.ok) {
      const ov = spec.semanticOverride && String(spec.semanticOverride.reason || '').trim();
      issues.push({ level: ov ? 'warn' : strictLevel, code: 'semantic-mismatch', msg: `${item.id} (${item.concept ? item.concept.latin : item.reference_card?.headline_en || item.action}) does not match this copy (score ${fit.score} < ${THRESHOLD}).${ov ? ` Override recorded: ${ov}` : ' Pick by meaning, or record spec.semanticOverride.reason.'}` });
    }
  }
  if (spec.format === 'gumroad-thumb' && spec.headline && words(spec.headline).length > 28) issues.push({ level: 'warn', code: 'thumb-length', msg: 'Thumbnail headline over 28 characters will not read at 120–240 px.' });
  return issues;
}

// Digital vs print masters. A digital master is approved per format after a quality check at the size it renders;
// a print master (vector or high-resolution raster at the printed size) is needed only for print output.
// Upscaling a raster is never treated as restoring detail.
export function assetIssues(spec, item, L) {
  if (!item || !L?.char) return [];
  const prod = spec.production === true; const lvl = prod ? 'error' : 'warn'; const out = [];
  const m = item.masters || {};
  if (spec.output === 'print') {
    if (m.print?.status !== 'approved') out.push({ level: lvl, code: 'print-master-missing', msg: `${item.id}: no approved print master (vector or raster at print size). Print export ${prod ? 'blocked' : 'is draft only'}.` });
    return out;
  }
  const ap = activeAsset(item).px; const src = ap ? Math.max(...ap) : 0; const drawn = Math.max(L.char.w, L.char.h);
  const d = m.digital || {};
  if (d.status === 'approved' && !(d.formats || []).includes(spec.format)) out.push({ level: lvl, code: 'digital-format-unchecked', msg: `${item.id}: digital master not yet checked for the ${spec.format} format.` });
  if (src && drawn > src * (d.max_upscale || 1)) out.push({ level: d.status === 'approved' ? lvl : 'warn', code: 'asset-resolution', msg: `${item.id}: drawn at ${Math.round(drawn)} px from a ${src} px source (×${(drawn / src).toFixed(2)}). Needs a larger master or a smaller placement.` });
  return out;
}

// ---------- layout ----------
export function layout(spec, img) {
  const fmt = EF.formats[spec.format]; const G = EF.grid.card; const g = EF.grounds[spec.ground];
  const W = fmt.w, H = fmt.h, kind = fmt.layout;
  const u = Math.min(W, H);
  const m = G.margin * u;
  const safeTop = fmt.safe?.top || 0, safeBottom = fmt.safe?.bottom || 0;
  const landscape = kind === 'landscape';
  const textW = landscape ? W * 0.52 - m : W - 2 * m - (spec.signature === 'mark' ? 0.12 * u : 0);
  const scaleH = kind === 'vertical' ? 1.05 : kind === 'book' ? 1.0 : 1;
  const sizeMax = (spec.headlineScale || 1) * G.headlineSize * u * scaleH;
  const maxLines = kind === 'book' || kind === 'vertical' || H / W >= 1.25 ? 4 : (landscape ? 3 : G.headlineMaxLines);
  const head = setHeadline(spec.headline || '', textW, sizeMax, G.headlineMin * u, maxLines, 700, -0.03);
  const lh = 0.9 * head.size;
  let y = Math.max(G.headlineTop * u, safeTop + 0.03 * u) + (spec.eyebrow ? 0.07 * u : 0);
  if (landscape) y = m * 1.05 + (spec.eyebrow ? 0.07 * u : 0);
  const out = { W, H, u, m, ground: g, head, items: [] };
  if (spec.eyebrow) out.eyebrow = { x: m, y: y - 0.07 * u, size: Math.max(11, 0.026 * u) };
  const asc = 0.76 * head.size; // DM Sans cap/ascender offset for first baseline
  out.lines = head.lines.map((t, i) => ({ t, x: m - head.size * 0.02, y: y + asc + i * lh }));
  let yb = y + asc + (head.lines.length - 1) * lh + 0.2 * head.size; // below last baseline (descenders)
  if (spec.label !== '' && spec.label != null) {
    const rw = G.ruleWidth * u, rh = Math.max(3, G.ruleHeight * u);
    const ry = yb + G.ruleGap * u * 0.55;
    out.rule = { x: m, y: ry, w: rw, h: rh };
    const ls = G.labelSize * u;
    out.label = { x: m, y: ry + rh + G.labelGap * u * 0.55 + 0.78 * ls, size: ls };
    yb = out.label.y + 0.3 * ls;
  }
  if (spec.sub) {
    const ss = Math.max(14, 0.034 * u);
    const subW = landscape ? textW : textW * 0.82;
    const lines = wrap(spec.sub, subW, ss, 400);
    out.sub = { x: m, y: yb + 0.05 * u + ss, size: ss, lines, lh: ss * 1.35 };
    yb = out.sub.y + (lines.length - 1) * ss * 1.35 + 0.3 * ss;
  }
  if (spec.byline) out.byline = { x: m, y: H - Math.max(m * 0.9, safeBottom), size: Math.max(13, 0.03 * u) };
  if (spec.signature === 'mark') { const mh = 0.07 * u; out.mark = { x: W - m - mh * 1.0725, y: m * 1.05, h: mh }; }
  if (spec.signature === 'url') out.url = { x: m, y: H - m * 0.9, size: Math.max(12, 0.024 * u) };
  // character zone
  if (img) {
    const item = img.item; const comp = item.composition;
    // The character may rise beside the short label/rule block, never into the headline.
    const headBottom = out.lines[out.lines.length - 1].y + 0.22 * head.size;
    const leftBlockRight = m + Math.max(out.rule ? out.rule.w : 0, out.label ? measure(spec.label, out.label.size, 400, 0) : 0, ...(out.sub ? out.sub.lines.map(l => measure(l, out.sub.size, 400, 0)) : [0])) + 0.05 * u;
    let zoneTop = landscape ? m * 0.6 : yb + 0.04 * u;
    if (landscape && out.mark) zoneTop = Math.max(zoneTop, out.mark.y + out.mark.h + 0.03 * u); // never cover the mark
    const bottomPad = comp.anchor === 'bleed-bottom' ? 0 : (kind === 'vertical' ? safeBottom * 0.55 : 0.045 * u);
    const zoneBottom = H - bottomPad - (spec.byline && kind !== 'landscape' ? 0.07 * u : 0) - (spec.signature === 'url' && !landscape ? 0.06 * u : 0);
    const zoneBottomB = out.byline ? Math.min(zoneBottom, out.byline.y - 1.9 * out.byline.size) : zoneBottom; // never cover the author line
    const zoneH = Math.max(0, zoneBottomB - zoneTop);
    const textRight = Math.max(...out.head.widths.map(w => m + w), out.label ? m + measure(spec.label, out.label.size, 400, 0) : 0, ...(out.sub ? out.sub.lines.map(l => m + measure(l, out.sub.size, 400, 0)) : [0]));
    const zoneW = landscape ? Math.min(W * 0.5, W - m * 0.7 - textRight - 0.04 * u) : W - m * 1.2;
    const tall = H / W > 1.3;
    const maxW = (spec.characterScale || 1) * (landscape ? zoneW : W * Math.min(0.92, comp.max_width_frac + (tall ? 0.14 : 0)));
    let s = Math.min(maxW / img.w, zoneH / img.h);
    const dw = img.w * s, dh = img.h * s;
    let x = landscape ? W - m * 0.7 - dw : W - m * 0.55 - dw;
    if (comp.anchor === 'bleed-bottom' && !landscape) x = Math.min(W - 0.03 * u - dw, (W - dw) / 2 + 0.14 * W);
    if (!landscape && comp.anchor !== 'bleed-bottom') {
      const zt2 = headBottom + 0.035 * u, zh2 = zoneBottomB - zt2;
      const s2 = Math.min(maxW / img.w, zh2 / img.h); const dw2 = img.w * s2;
      const x2 = W - m * 0.55 - dw2;
      if (s2 > s && x2 >= leftBlockRight) { s = s2; x = x2; }
    }
    const dwF = img.w * s, dhF = img.h * s;
    const yImg = zoneBottomB - dhF;
    out.char = { x, y: yImg, w: dwF, h: dhF, flip: !!spec.flip && item.flip_allowed };
    out.tooSmall = dwF < W * comp.min_width_frac * 0.75 && dh < zoneH * 0.98;
  }
  return out;
}

function wrap(text, maxW, size, weight) {
  const words = text.split(/\s+/); const lines = []; let cur = '';
  for (const w of words) { const t = cur ? cur + ' ' + w : w; if (measure(t, size, weight, 0) <= maxW || !cur) cur = t; else { lines.push(cur); cur = w; } }
  if (cur) lines.push(cur); return lines;
}

// ---------- SVG ----------
const MARK = { vb: '94 -730 976 910' };
export function setMarkPaths(p) { MARK.d = p.partial; MARK.r = p.rho; }

export async function renderSVG(spec0, { embedFonts = false } = {}) {
  const spec = normalize(spec0);
  const item = spec.character ? character(spec.character) : null;
  const im = item ? await imageData(item) : null;
  const L = layout(spec, im ? { ...im, item } : null);
  const g = L.ground;
  const css = embedFonts ? await fontFaceCss() : '';
  const t = [];
  t.push(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${L.W}" height="${L.H}" viewBox="0 0 ${L.W} ${L.H}" role="img" aria-label="${esc((spec.headline || '').replace(/[|\n]/g, ' '))}${spec.label ? ' — ' + esc(spec.label) : ''}">`);
  t.push(`<style>${css}.h{font-family:'DM Sans','EF Cyrillic',sans-serif;font-weight:700;letter-spacing:-0.03em}.l{font-family:'DM Sans','EF Cyrillic',sans-serif;font-weight:400;letter-spacing:-0.005em}.s{font-family:'DM Sans','EF Cyrillic',sans-serif;font-weight:400}.mo{font-family:'DM Mono',monospace;font-weight:400;letter-spacing:0.12em}</style>`);
  t.push(`<rect width="100%" height="100%" fill="${g.bg}"/>`);
  if (L.char) {
    const c = L.char;
    const tr = c.flip ? ` transform="translate(${(2 * c.x + c.w).toFixed(1)} 0) scale(-1 1)"` : '';
    t.push(`<image href="${im.url}" x="${c.x.toFixed(1)}" y="${c.y.toFixed(1)}" width="${c.w.toFixed(1)}" height="${c.h.toFixed(1)}" preserveAspectRatio="xMidYMid meet"${tr}/>`);
  }
  if (L.eyebrow) t.push(`<text class="mo" x="${L.m}" y="${L.eyebrow.y.toFixed(1)}" font-size="${L.eyebrow.size.toFixed(1)}" fill="${g.label}" opacity=".9">${esc((spec.eyebrow || '').toUpperCase())}</text>`);
  for (const ln of L.lines) t.push(`<text class="h" x="${ln.x.toFixed(1)}" y="${ln.y.toFixed(1)}" font-size="${L.head.size.toFixed(1)}" fill="${g.headline}">${esc(ln.t)}</text>`);
  if (L.rule) t.push(`<rect x="${L.rule.x.toFixed(1)}" y="${L.rule.y.toFixed(1)}" width="${L.rule.w.toFixed(1)}" height="${L.rule.h.toFixed(1)}" fill="${g.rule}"/>`);
  if (L.label) t.push(`<text class="l" x="${L.label.x.toFixed(1)}" y="${L.label.y.toFixed(1)}" font-size="${L.label.size.toFixed(1)}" fill="${g.label}">${esc(spec.label)}</text>`);
  if (L.sub) L.sub.lines.forEach((s, i) => t.push(`<text class="s" x="${L.sub.x}" y="${(L.sub.y + i * L.sub.lh).toFixed(1)}" font-size="${L.sub.size.toFixed(1)}" fill="${g.headline}" opacity=".82">${esc(s)}</text>`));
  if (L.byline) t.push(`<text class="mo" x="${L.byline.x}" y="${L.byline.y.toFixed(1)}" font-size="${L.byline.size.toFixed(1)}" fill="${g.headline}">${esc(spec.byline.toUpperCase())}</text>`);
  if (L.url) t.push(`<text class="mo" x="${L.url.x}" y="${L.url.y.toFixed(1)}" font-size="${L.url.size.toFixed(1)}" fill="${g.headline}" opacity=".8">EMOTIONALFIELD.ORG</text>`);
  if (L.mark && MARK.d) {
    const mw = L.mark.h * 976 / 910; const two = g.mark === 'full';
    t.push(`<svg x="${L.mark.x.toFixed(1)}" y="${L.mark.y.toFixed(1)}" width="${mw.toFixed(1)}" height="${L.mark.h.toFixed(1)}" viewBox="${MARK.vb}"><path d="${MARK.d}" fill="${g.headline}"/><path d="${MARK.r}" fill="${two ? EF.tokens['color.core.ef-blue'] : g.headline}"/></svg>`);
  }
  t.push('</svg>');
  return { svg: t.join(''), spec, layout: L, issues: validate(spec).concat(L.head.ok ? [] : [{ level: 'error', code: 'headline-fit', msg: 'Headline does not fit: shorten it or add a manual break with "|".' }], assetIssues(spec, item, L)) };
}

// ---------- exports (browser) ----------
export async function rasterize(svg, W, H, { scale = 1, type = 'image/png', quality = 0.92, bg = null } = {}) {
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  const img = new Image(); img.decoding = 'sync';
  await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = url; });
  const c = document.createElement('canvas'); c.width = Math.round(W * scale); c.height = Math.round(H * scale);
  const x = c.getContext('2d'); if (bg) { x.fillStyle = bg; x.fillRect(0, 0, c.width, c.height); }
  x.drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
  return await new Promise(r => c.toBlob(r, type, quality));
}

export function htmlDoc(svg, title = 'EF card') {
  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><style>html,body{margin:0;background:#0A0A0A;min-height:100%;display:grid;place-items:center}svg{max-width:100vw;max-height:100vh;height:auto;width:auto}</style>${svg}</html>`;
}

// Minimal single-page PDF wrapping a JPEG (raster, for quick hand-off). Vector PDF comes from cli/render.mjs.
export async function pdfFromJpeg(jpegBlob, W, H) {
  const bytes = new Uint8Array(await jpegBlob.arrayBuffer());
  const bmp = await createImageBitmap(jpegBlob); const pw = (W * 0.75).toFixed(2), ph = (H * 0.75).toFixed(2);
  const enc = new TextEncoder(); const chunks = []; const offs = []; let len = 0;
  const push = (d) => { const b = typeof d === 'string' ? enc.encode(d) : d; chunks.push(b); len += b.length; };
  const obj = (n, body) => { offs[n] = len; push(`${n} 0 obj\n`); body(); push('\nendobj\n'); };
  push('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
  obj(1, () => push('<< /Type /Catalog /Pages 2 0 R >>'));
  obj(2, () => push('<< /Type /Pages /Kids [3 0 R] /Count 1 >>'));
  obj(3, () => push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`));
  obj(4, () => { push(`<< /Type /XObject /Subtype /Image /Width ${bmp.width} /Height ${bmp.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${bytes.length} >>\nstream\n`); push(bytes); push('\nendstream'); });
  const cs = `q ${pw} 0 0 ${ph} 0 0 cm /Im0 Do Q`;
  obj(5, () => push(`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`));
  const xref = len; push(`xref\n0 6\n0000000000 65535 f \n${[1, 2, 3, 4, 5].map(n => String(offs[n]).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
  return new Blob(chunks, { type: 'application/pdf' });
}

// ---------- export gate ----------
// The single export policy for every production path: editor, CLI, generators, book.
// production (default) → any error blocks the file; draft → the file is allowed but its name starts with DRAFT_
// and the SVG carries <metadata>EF-DRAFT</metadata>.
export async function prepareExport(spec, { production = true, embedFonts = true } = {}) {
  const r = await renderSVG({ ...spec, production }, { embedFonts });
  const issues = [...r.issues];
  const item = r.spec.character ? character(r.spec.character) : null;
  if (item) {
    const im = await imageData(item);
    if (im && im.sha === null) issues.push({ level: production ? 'error' : 'warn', code: 'asset-integrity-unverified', msg: `${item.id}: SHA-256 could not be computed in this context.` });
    else if (im && im.sha !== activeAsset(item).sha256) issues.push({ level: 'error', code: 'asset-integrity', msg: `${item.id}: file differs from the catalogue (SHA-256).` });
  }
  const errors = issues.filter(i => i.level === 'error');
  const blocked = production && errors.length > 0;
  const svg = production ? r.svg : r.svg.replace(/^(<svg[^>]*>)/, '$1<metadata>EF-DRAFT · not for production</metadata>');
  return { ok: !blocked, production, prefix: production ? '' : 'DRAFT_', svg, spec: r.spec, layout: r.layout, issues, errors };
}
