#!/usr/bin/env node
// Print the Brand Book (book/index.html) to PDF, A4 landscape, via Chromium.
// Usage: node brand/cli/book-pdf.mjs [out.pdf]
import { chromium } from 'playwright';
import fs from 'node:fs'; import path from 'node:path'; import http from 'node:http'; import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = process.argv[2] || path.join(root, 'dist', 'EF_Brand_Book_RC3.pdf');
const page = process.argv[3] || 'book/edition.html';
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
const server = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
await new Promise(r => server.listen(0, r));
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1400, height: 990 } });
await p.goto(`http://127.0.0.1:${server.address().port}/${page}`);
await p.waitForFunction(() => document.body.dataset.ready === '1', null, { timeout: 120000 });
await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(800);
await p.pdf({ path: out, format: 'A4', landscape: true, printBackground: true, preferCSSPageSize: true, outline: true, tagged: true });
await b.close(); server.close();
console.log('PDF →', out, Math.round(fs.statSync(out).size / 1024), 'KB');
