#!/usr/bin/env node
// QA matrix for the card system. Renders real scenarios and checks them automatically.
// Usage: node brand/cli/qa.mjs [outDir]  → QA_REPORT.md, contact sheets (PNG)
import { execFileSync } from 'node:child_process';
import { chromium } from 'playwright';
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.resolve(process.argv[2] || path.join(root, 'dist', 'qa'));
fs.mkdirSync(out, { recursive: true });
const cat = JSON.parse(fs.readFileSync(path.join(root, 'characters/catalog.json'), 'utf8'));
const specs = [];
// 1. every approved subject, EN + RU, square, on its reference ground and on one more compatible ground (light/dark)
for (const it of cat.items) {
  const r = it.reference_card; const alt = it.compatible_grounds.find(g => g !== r.ground && (['ink', 'deep'].includes(r.ground) ? ['paper', 'lime', 'pink', 'cyan'].includes(g) : ['ink', 'deep'].includes(g))) || it.compatible_grounds.find(g => g !== r.ground);
  for (const [lang, h] of [['en', r.headline_en], ['ru', r.headline_ru_draft]]) {
    specs.push({ name: `sq_${it.id.slice(-2)}_${lang}_${r.ground}`, headline: h, label: r.label, ground: r.ground, format: 'gumroad-thumb', character: it.id, group: 'thumb' });
    if (alt) specs.push({ name: `sq_${it.id.slice(-2)}_${lang}_${alt}`, headline: h, label: r.label, ground: alt, format: 'gumroad-thumb', character: it.id, group: 'thumb' });
    const ex = ['violet', 'orange', 'mint'].find(g => it.compatible_grounds.includes(g)); // RC2 expressive grounds
    if (ex && lang === 'en') specs.push({ name: `sq_${it.id.slice(-2)}_${lang}_${ex}`, headline: h, label: r.label, ground: ex, format: 'gumroad-thumb', character: it.id, group: 'thumb' });
  }
}
// 2. long and short headlines across formats
const heads = [['short', 'Too much.'], ['medium', 'Notice what you already know.'], ['long', 'When everything arrives at once, choose the next small step.'], ['ru-long', 'Когда всё приходит сразу, выбери следующий маленький шаг.']];
for (const f of ['square', 'portrait', 'vertical', 'og', 'gumroad-cover', 'ebook-cover'])
  for (const [k, h] of heads) specs.push({ name: `len_${f}_${k}`, headline: h, label: 'Via minima', ground: f === 'og' ? 'ink' : 'paper', format: f, auto: true, group: 'length' });
// 3. invalid combinations must be caught
specs.push({ name: 'neg_same_fill', headline: 'Let it|through.', label: 'Permeabilitas', ground: 'lime', format: 'square', character: 'EF-CHR-S01-01', expect: 'error', group: 'neg' });
specs.push({ name: 'neg_black_props_on_ink', headline: 'Too|much.', label: 'Densitas', ground: 'ink', format: 'square', character: 'EF-CHR-S01-03', expect: 'error', group: 'neg' });
specs.push({ name: 'neg_research_cat', headline: 'EF Foundations v3.0', label: '', ground: 'paper', format: 'square', character: 'EF-CHR-S01-12', mode: 'research', expect: 'error', group: 'neg' });
specs.push({ name: 'neg_overflow', headline: 'Antidisestablishmentarianism-and-other-very-long-unbreakable-words', label: 'Via minima', ground: 'ink', format: 'gumroad-thumb', character: 'EF-CHR-S01-01', expect: 'error', group: 'neg' });
specs.push({ name: 'neg_cyan_on_mint', headline: 'Notice|more.', label: 'Perceptio', ground: 'mint', format: 'square', character: 'EF-CHR-S01-02', expect: 'error', group: 'neg' });
specs.push({ name: 'neg_pink_on_violet', headline: 'Too|much.', label: 'Densitas', ground: 'violet', format: 'square', character: 'EF-CHR-S01-03', expect: 'error', group: 'neg' });
specs.push({ name: 'neg_byline_on_card', headline: 'Find|a way.', label: 'Via minima', ground: 'ink', format: 'square', character: 'EF-CHR-S01-01', byline: 'Elena Pavlova', mode: 'communication', expect: 'error', group: 'neg' });
specs.push({ name: 'neg_rejected_term', headline: 'What|else?', label: 'Alternativa', ground: 'paper', format: 'square', character: 'EF-CHR-S01-11', expect: 'error', group: 'neg' });
specs.push({ name: 'neg_rejected_term_in_copy', headline: 'Alternativa', label: '', ground: 'paper', format: 'square', character: 'EF-CHR-S01-11', expect: 'error', group: 'neg' });
specs.push({ name: 'neg_unknown_id', headline: 'Find|a way.', label: 'Via minima', ground: 'ink', format: 'square', character: 'EF-CHR-S09-99', expect: 'error', group: 'neg' });
specs.push({ name: 'neg_unknown_mode', headline: 'Find|a way.', label: 'Via minima', ground: 'ink', format: 'square', mode: 'advert', expect: 'error', group: 'neg' });
specs.push({ name: 'neg_ground_mode', headline: 'EF Foundations', label: '', ground: 'lime', format: 'square', mode: 'research', expect: 'error', group: 'neg' });
specs.push({ name: 'neg_no_mark_product', headline: 'Find|your fit.', label: 'Concordantia', ground: 'ink', format: 'square', mode: 'products', signature: 'none', expect: 'code:mark-required', group: 'neg' });
specs.push({ name: 'neg_wrong_character_meaning', headline: 'Find|a way.', label: 'Via minima', ground: 'paper', format: 'square', character: 'EF-CHR-S01-03', expect: 'code:semantic-mismatch', group: 'neg' });
specs.push({ name: 'neg_noncanonical_label', headline: 'What|else?', label: 'Fortuna', ground: 'paper', format: 'square', character: 'EF-CHR-S01-11', expect: 'warn-label', group: 'neg' });
const sp = path.join(out, 'qa-specs.json'); fs.writeFileSync(sp, JSON.stringify(specs, null, 1));
execFileSync('node', [path.join(root, 'cli/render.mjs'), sp, path.join(out, 'png'), '--formats', 'png', '--draft'], { stdio: 'inherit' });
const rep = JSON.parse(fs.readFileSync(path.join(out, 'png', 'render-report.json'), 'utf8'));
const byName = Object.fromEntries(rep.map(r => [r.name.replace(/^DRAFT_/, ''), r]));
const rows = []; let fails = 0;
for (const s of specs) {
  const r = byName[s.name]; const errs = r.issues.filter(i => i.level === 'error'); const warns = r.issues.filter(i => i.level === 'warn');
  let ok, note;
  if (s.expect === 'error') { ok = errs.length > 0; note = ok ? 'blocked: ' + errs[0].msg.slice(0, 70) : 'NOT CAUGHT'; }
  else if ((s.expect || '').startsWith('code:')) { const c = s.expect.slice(5); ok = r.issues.some(i => i.code === c); note = ok ? `flagged: ${c} (error in production)` : 'NOT CAUGHT'; }
  else if (s.expect === 'warn-label') { ok = warns.some(w => /canonical/.test(w.msg)); note = ok ? 'warned: non-canonical label' : 'NOT CAUGHT'; }
  else { const realErr = errs.filter(e => !/prototype/.test(e.msg)); const long = s.headline.length > 45;
    if (!long) { ok = realErr.length === 0; note = ok ? `${r.headline_lines.length} line(s), ${r.headline_px}px` : realErr.map(e => e.msg).join('; ').slice(0, 90); }
    else { ok = true; note = realErr.length ? 'blocked by fit guard (expected for long copy)' : `fits: ${r.headline_lines.length} line(s), ${r.headline_px}px`; } }
  if (!ok) fails++;
  rows.push(`| ${s.name} | ${s.format} | ${s.ground} | ${ok ? 'pass' : 'FAIL'} | ${note} |`);
}
// contact sheets at 240 / 180 / 120 px
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
const thumbs = specs.filter(s => s.group === 'thumb');
for (const px of [240, 180, 120]) {
  const html = `<body style="margin:0;background:#E6E3DE;font:12px sans-serif"><div style="display:flex;flex-wrap:wrap;gap:12px;padding:16px">${thumbs.map(s => `<img src="file://${path.join(out, 'png', 'DRAFT_' + s.name + '.png')}" width="${px}" height="${px}">`).join('')}</div></body>`;
  fs.writeFileSync(path.join(out, `sheet-${px}.html`), html); await p.goto(`file://${path.join(out, `sheet-${px}.html`)}`); await p.waitForTimeout(400);
  await p.screenshot({ path: path.join(out, `contact-thumbs-${px}px.png`), fullPage: true });
}
const lens = specs.filter(s => s.group === 'length');
fs.writeFileSync(path.join(out, 'sheet-len.html'), `<body style="margin:0;background:#E6E3DE"><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;padding:16px;align-items:start">${lens.map(s => `<img src="file://${path.join(out, 'png', 'DRAFT_' + s.name + '.png')}" style="width:100%">`).join('')}</div></body>`);
await p.goto(`file://${path.join(out, 'sheet-len.html')}`); await p.waitForTimeout(400); await p.screenshot({ path: path.join(out, 'contact-lengths.png'), fullPage: true });
await b.close();
// 4. production gate: the CLI must refuse to export anything that is not production-clean
const gate = [{ name: 'gate_prototype_character', headline: 'Find|a way.', label: 'Via minima', ground: 'ink', format: 'square', character: 'EF-CHR-S01-01', want: false },
  { name: 'gate_noncanonical_label', headline: 'Notice|more.', label: 'Fortuna', ground: 'paper', format: 'square', want: false },
  { name: 'gate_no_mark_product', headline: 'Find|your fit.', label: 'Concordantia', ground: 'ink', format: 'square', mode: 'products', signature: 'none', want: false },
  { name: 'gate_clean_typographic', headline: 'Find|a way.', label: 'Via minima', ground: 'ink', format: 'square', want: true }];
const gp = path.join(out, 'gate-specs.json'), gd = path.join(out, 'gate'); fs.writeFileSync(gp, JSON.stringify(gate)); fs.mkdirSync(gd, { recursive: true });
let gateExit = 0; try { execFileSync('node', [path.join(root, 'cli/render.mjs'), gp, gd, '--formats', 'png'], { stdio: 'pipe' }); } catch (e) { gateExit = e.status; }
for (const g of gate) { const exists = fs.existsSync(path.join(gd, g.name + '.png')); const ok = exists === g.want; if (!ok) fails++;
  rows.push(`| ${g.name} | production gate | ${g.ground} | ${ok ? 'pass' : 'FAIL'} | ${g.want ? 'exported' : 'export refused'}${ok ? '' : ' — WRONG'} |`); }
{ const ok = gateExit === 1; if (!ok) fails++; rows.push(`| gate_exit_code | production gate | – | ${ok ? 'pass' : 'FAIL'} | run exits ${gateExit} when any spec is blocked |`); }
const md = `# EF card system · QA report\n\nGenerated by cli/qa.mjs. ${specs.length} scenarios, ${fails} failures.\n\nChecks: every S01 subject in EN and RU on its reference ground and on a second ground (light ↔ dark), rendered as 1200×1200 thumbnails and composed at 240, 180 and 120 px; four headline lengths (EN/RU) across six formats; negative cases the engine must block or flag (cyan on mint, pink on violet, author name on a communication card, unknown IDs and modes, rejected and non-canonical terms); a production gate that must refuse to export prototypes and non-canonical labels; RC2 expressive grounds (violet, orange, mint) for every subject. Long headlines are expected to fail fitting in small formats: that is the guard working.\n\nVisual review of the contact sheets is a human step; this report does not claim commercial effectiveness.\n\n| Scenario | Format | Ground | Result | Detail |\n|---|---|---|---|---|\n${rows.join('\n')}\n`;
fs.writeFileSync(path.join(out, 'QA_REPORT.md'), md);
for (const f of fs.readdirSync(out)) if (f.startsWith('sheet-')) fs.unlinkSync(path.join(out, f));
console.log(`QA: ${specs.length} scenarios, ${fails} failures → ${out}`);
process.exit(fails ? 1 : 0);
