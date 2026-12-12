#!/usr/bin/env node
// EF card renderer (CLI). Same engine as the editor.
// Usage: node brand/cli/render.mjs <specs.json> <outDir> [--formats png,webp,svg,pdf,html] [--scale 1] [--draft]
// Production is the default: any policy error (unapproved asset, unknown ID, forbidden combination, non-canonical
// or rejected term, asset checksum mismatch) blocks the export of that spec and the run exits with code 1.
// --draft renders prototypes for review; draft files are written to <outDir>/DRAFT_* and never count as production.
// specs.json: one spec or an array. Spec = { name?, headline, label, ground, format, character? | auto:true, mode, eyebrow?, sub?, signature?, flip? }
import { chromium } from 'playwright';
import fs from 'node:fs'; import path from 'node:path'; import http from 'node:http'; import { fileURLToPath } from 'node:url';
import { selectCharacter } from '../lib/ef-select.js';
import crypto from 'node:crypto';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
if (args.length < 2) { console.error('usage: render.mjs <specs.json> <outDir> [--formats png,svg] [--scale 2]'); process.exit(2); }
const opt = (k, d) => { const i = args.indexOf(k); return i > -1 ? args[i + 1] : d; };
const formats = opt('--formats', 'png,svg').split(','); const scale = +opt('--scale', '1'); const draft = args.includes('--draft'); const strict = !draft || args.includes('--strict');
let specs = JSON.parse(fs.readFileSync(args[0], 'utf8')); if (!Array.isArray(specs)) specs = [specs];
const outDir = args[1]; fs.mkdirSync(outDir, { recursive: true });
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'characters/catalog.json'), 'utf8'));
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
await new Promise(r => server.listen(0, r)); const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch(); const page = await browser.newPage();
await page.goto(`${base}/cli/render.html`); await page.waitForFunction(() => window.ready);
const report = []; let errors = 0;
for (const [i, s0] of specs.entries()) {
  const s = { mode: 'communication', ...s0, production: !draft };
  if (s.auto && !s.character && s.mode !== 'research') { const sel = selectCharacter(catalog, { text: (s.headline || '').replace(/\|/g, ' '), concept: s.label, ground: s.ground, production: !!s.production }); s.character = sel.pick?.id; if (!sel.pick) { const rp = path.join(outDir, `${s.name || i}.asset-request.json`); fs.writeFileSync(rp, JSON.stringify(sel.request, null, 2)); } }
  const name = (draft ? 'DRAFT_' : '') + (s.name || `${String(i + 1).padStart(2, '0')}_${s.format}_${s.ground}`);
  const res = await page.evaluate(async (spec) => { const r = await window.E.prepareExport(spec, { production: spec.production }); return { svg: r.svg, issues: r.issues, W: r.layout.W, H: r.layout.H, lines: r.layout.head.lines, size: r.layout.head.size, spec: r.spec }; }, s);
  if (s.character) { const it = catalog.items.find(x => x.id === s.character); const act = it && (it.masters?.digital?.file ? it.masters.digital : it); const fp = act && path.join(root, 'characters', act.file);
    if (it && (!fs.existsSync(fp) || crypto.createHash('sha256').update(fs.readFileSync(fp)).digest('hex') !== act.sha256)) res.issues.push({ level: 'error', code: 'asset-integrity', msg: `${it.id}: file missing or SHA-256 differs from the catalog.` }); }
  const errs = res.issues.filter(x => x.level === 'error'); errors += errs.length;
  report.push({ name, production: !draft, exported: !(errs.length && strict), character: s.character || null, W: res.W, H: res.H, headline_lines: res.lines, headline_px: Math.round(res.size), issues: res.issues });
  if (errs.length && strict) continue;
  if (formats.includes('svg')) fs.writeFileSync(path.join(outDir, `${name}.svg`), res.svg);
  if (formats.includes('html')) fs.writeFileSync(path.join(outDir, `${name}.html`), await page.evaluate((svg) => window.E.htmlDoc(svg), res.svg));
  if (formats.some(f => ['png', 'webp', 'pdf'].includes(f))) {
    const p2 = await browser.newPage({ viewport: { width: res.W, height: res.H }, deviceScaleFactor: scale });
    await p2.setContent(`<!doctype html><style>html,body{margin:0}svg{display:block}</style>${res.svg}`); await p2.evaluate(() => document.fonts.ready); await p2.waitForTimeout(150);
    if (formats.includes('png')) await p2.screenshot({ path: path.join(outDir, `${name}${scale > 1 ? '@' + scale + 'x' : ''}.png`), omitBackground: false });
    if (formats.includes('pdf')) await p2.pdf({ path: path.join(outDir, `${name}.pdf`), width: `${res.W}px`, height: `${res.H}px`, printBackground: true, pageRanges: '1' });
    if (formats.includes('webp')) {
      const b64 = await page.evaluate(async ({ svg, W, H, scale }) => { const b = await window.E.rasterize(svg, W, H, { scale, type: 'image/webp', quality: 0.92 }); const u = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(b); }); return u.split(',')[1]; }, { svg: res.svg, W: res.W, H: res.H, scale });
      fs.writeFileSync(path.join(outDir, `${name}.webp`), Buffer.from(b64, 'base64'));
    }
    await p2.close();
  }
}
fs.writeFileSync(path.join(outDir, 'render-report.json'), JSON.stringify(report, null, 2));
await browser.close(); server.close();
console.log(`${draft ? 'DRAFT' : 'PRODUCTION'}: ${report.filter(r => r.exported).length}/${report.length} spec(s) exported → ${outDir}; blocking errors: ${errors}`);
if (errors && strict) process.exit(1);
