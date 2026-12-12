// Final Production Lock: one export policy in every interface.
// Runs the real editor and the engine in Chromium. Usage: node tests/editor-gate.browser.mjs
import { chromium } from 'playwright';
import fs from 'node:fs'; import path from 'node:path'; import http from 'node:http'; import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
await new Promise(r => server.listen(0, r)); const base = `http://127.0.0.1:${server.address().port}`;
const b = await chromium.launch(); const ctx = await b.newContext({ acceptDownloads: true }); const p = await ctx.newPage();
const results = []; const check = (name, ok, detail = '') => { results.push({ name, ok, detail }); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ' — ' + detail : ''}`); };
const open = async (q) => { await p.goto(`${base}/editor/index.html?${q}`); await p.waitForFunction(() => document.body.dataset.ready === '1'); await p.waitForTimeout(300); };
const codes = () => p.$$eval('#issues .error', d => d.map(x => x.textContent));
const tryDownload = async (x) => { const dl = p.waitForEvent('download', { timeout: 2500 }).catch(() => null); await p.$eval(`.bar [data-x="${x}"]`, el => { el.disabled = false; el.click(); }); const d = await dl; return d ? d.suggestedFilename() : null; };

// 1. Manual character against the meaning: blocked in production, from the editor itself
await open('headline=Find%7Ca%20way.&label=Via%20minima&ground=paper&character=EF-CHR-S01-03&auto=0&mode=communication&format=square');
let errs = await codes(); check('editor shows semantic mismatch as a production error', errs.some(t => /does not match this copy/.test(t)), errs[0]);
check('editor disables export buttons while errors exist', await p.$eval('.bar [data-x="png"]', el => el.disabled));
let fn = await tryDownload('png'); check('editor refuses the PNG export even if the button is forced', fn === null, fn || 'no file');
fn = await tryDownload('svg'); check('editor refuses the SVG export', fn === null, fn || 'no file');
// 2. Draft: export allowed and marked
await p.check('input[name="draft"]'); await p.waitForTimeout(300);
fn = await tryDownload('png'); check('draft export is named DRAFT_', !!fn && fn.startsWith('DRAFT_'), fn);
fn = await tryDownload('svg'); check('draft SVG is named DRAFT_', !!fn && fn.startsWith('DRAFT_'), fn);
// 3. Mark is required on product and communication cards; thumbnails are exempt
await open('headline=Find%7Cyour%20fit.&label=Concordantia&ground=ink&auto=0&character=&mode=products&format=square&signature=none');
errs = await codes(); check('editor blocks a product card without the ∂ρ mark', errs.some(t => /mark is required/.test(t)), errs[0]);
const eng = await p.evaluate(async () => {
  const E = await import('../lib/ef-card.js');
  const r = {};
  r.defaultMark = (await E.renderSVG({ headline: 'Find|a way.', label: 'Via minima', ground: 'ink', format: 'square' })).spec.signature;
  r.thumbExempt = (await E.renderSVG({ headline: 'Find|a way.', ground: 'lime', format: 'gumroad-thumb', mode: 'products', signature: 'none', production: true })).issues.filter(i => i.code === 'mark-required').length;
  // pretend the S01 files were approved, so only the policy under test can block
  for (const id of ['EF-CHR-S01-01', 'EF-CHR-S01-03']) E.character(id).approval.file = 'approved';
  const bad = await E.prepareExport({ headline: 'Find|a way.', label: 'Via minima', ground: 'paper', format: 'square', character: 'EF-CHR-S01-03' });
  r.badBlocked = !bad.ok; r.badCodes = bad.errors.map(e => e.code);
  const ov = await E.prepareExport({ headline: 'Find|a way.', label: 'Via minima', ground: 'paper', format: 'square', character: 'EF-CHR-S01-03', semanticOverride: { reason: 'test: art direction' } });
  r.overrideOk = ov.ok; r.overrideWarn = ov.issues.some(i => i.code === 'semantic-mismatch' && i.level === 'warn');
  const good = await E.prepareExport({ headline: 'Find|a way.', label: 'Via minima', ground: 'ink', format: 'square', character: 'EF-CHR-S01-01' });
  r.goodOk = good.ok; r.goodErr = good.errors.map(e => e.code);
  const dr = await E.prepareExport({ headline: 'Find|a way.', label: 'Via minima', ground: 'paper', format: 'square', character: 'EF-CHR-S01-03' }, { production: false });
  r.draftPrefix = dr.prefix; r.draftMeta = /EF-DRAFT/.test(dr.svg);
  const pr = await E.prepareExport({ headline: 'Find|a way.', label: 'Via minima', ground: 'ink', format: 'square', character: 'EF-CHR-S01-01', output: 'print' });
  r.printBlocked = !pr.ok && pr.errors.some(e => e.code === 'print-master-missing');
  return r;
});
check('engine adds the mark by default on communication cards', eng.defaultMark === 'mark', eng.defaultMark);
check('thumbnail format is exempt from the mark', eng.thumbExempt === 0);
check('production blocks a wrong character on meaning alone', eng.badBlocked && eng.badCodes.join() === 'semantic-mismatch', eng.badCodes.join());
check('a recorded override turns the block into a warning', eng.overrideOk && eng.overrideWarn);
check('matching character with approved file exports in production', eng.goodOk, eng.goodErr.join());
check('drafts carry DRAFT_ prefix and SVG metadata', eng.draftPrefix === 'DRAFT_' && eng.draftMeta);
check('print output needs an approved print master', eng.printBlocked);
await b.close(); server.close();
const fails = results.filter(r => !r.ok).length;
fs.writeFileSync(path.join(root, 'tests', 'editor-gate-report.json'), JSON.stringify({ date: new Date().toISOString(), passed: results.length - fails, failed: fails, results }, null, 1));
console.log(`${results.length - fails}/${results.length} checks passed`); process.exit(fails ? 1 : 0);
