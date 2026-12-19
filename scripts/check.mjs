// Post-build checks for the EF site. Usage: node scripts/check.mjs <output dir>
// Fails (exit 1) on: broken internal links or anchors, long dashes in authored or canon text,
// unrendered template or math placeholders, duplicate ids, missing title/description/canonical,
// glossary terms without a concept page in both languages.
import fs from 'node:fs';
import path from 'node:path';
import { siteData } from '../lib/ef-core.js';

const OUT = path.resolve(process.argv[2] || '_site');
const preview = path.basename(OUT) === '_preview';
const files = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p) : files.push(p); } })(OUT);
const html = files.filter((f) => f.endsWith('.html'));
const errors = []; const err = (f, m) => errors.push(`${path.relative(OUT, f)}: ${m}`);

const ef = siteData();
const ids = {};
const GLOBAL_IDS = new Set([ef.ld.person['@id'], ef.ld.foundationsWork['@id'], ef.ld.coreWork['@id'], ef.ld.website['@id']].filter(Boolean));
const strip = (h) => h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<span class="katex[\s\S]*?<\/span><\/span><\/span>/g, '');
for (const f of html) {
  const h = fs.readFileSync(f, 'utf8');
  const list = [...h.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  ids[f] = new Set(list);
  const dup = list.filter((x, i) => list.indexOf(x) !== i);
  if (dup.length) err(f, `duplicate ids ${[...new Set(dup)].join(', ')}`);
  if (/\{\{|\{%|KXMATH|>undefined<|="undefined"|\[object Object\]/.test(strip(h))) err(f, 'unrendered placeholder');
  if (/—/.test(strip(h).replace(/<[^>]+>/g, ''))) err(f, 'long dash');
  if (!/<title>[^<]+<\/title>/.test(h)) err(f, 'no title');
  if (!f.endsWith('404.html')) {
    if (!/<meta name="description" content="[^"]+">/.test(h)) err(f, 'no description');
    if (!/<link rel="canonical"/.test(h)) err(f, 'no canonical');
  }
  if (preview !== /noindex/.test(h) && !f.endsWith('404.html')) err(f, preview ? 'preview page without noindex' : 'production page with noindex');
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let j; try { j = JSON.parse(m[1]); } catch { err(f, 'invalid JSON-LD'); continue; }
    const walk = (v, p) => { if (v === null || v === undefined) err(f, 'null JSON-LD value at ' + p); else if (Array.isArray(v)) v.forEach((x, i) => walk(x, p + '[' + i + ']')); else if (typeof v === 'object') for (const k in v) walk(v[k], p + '.' + k); };
    walk(j, '$');
    const nodes = j['@graph'] || [j]; const ids = new Set(); const refs = [];
    const coll = (v) => { if (Array.isArray(v)) v.forEach(coll); else if (v && typeof v === 'object') { const ks = Object.keys(v); if (v['@id'] && ks.length === 1) refs.push(v['@id']); else if (v['@id']) ids.add(v['@id']); ks.forEach(k => coll(v[k])); } };
    coll(nodes);
    for (const r of refs) if (!ids.has(r) && !GLOBAL_IDS.has(r)) err(f, 'unresolved JSON-LD @id ' + r);
  }
  if (!f.endsWith('404.html')) {
    for (const p of ['og:title', 'og:description', 'og:url', 'og:image']) if (!new RegExp(`<meta property="${p}" content="[^"]+">`).test(h)) err(f, `missing ${p}`);
    const canon = (h.match(/<link rel="canonical" href="([^"]+)">/) || [])[1] || '';
    const rel = path.relative(OUT, f).replace(/index\.html$/, '');
    if (canon !== ef.base + '/' + rel) err(f, `canonical ${canon} does not match its URL`);
    if (!ef.multilingual && /hreflang="ru"[^>]*rel="alternate"|rel="alternate" hreflang/.test(h)) err(f, 'hreflang alternates on a single-language site');
  }
  if (!ef.multilingual && /href="[^"]*\/ru\//.test(h)) err(f, 'link to /ru/ on a single-language site');
}
let links = 0;
for (const f of html) {
  const h = fs.readFileSync(f, 'utf8');
  for (const m of h.matchAll(/\shref="([^"]+)"/g)) {
    const u = m[1];
    if (/^(https?:|mailto:|tel:)/.test(u)) continue;
    links++;
    const [p, frag] = u.split('#');
    let target = p === '' ? f : p.startsWith('/') ? path.join(OUT, p) : path.resolve(path.dirname(f), p);
    if (fs.existsSync(target) && fs.statSync(target).isDirectory()) target = path.join(target, 'index.html');
    if (!fs.existsSync(target)) { err(f, `broken link ${u}`); continue; }
    if (frag && target.endsWith('.html') && !ids[target]?.has(frag)) err(f, `missing anchor ${u}`);
  }
}
// glossary completeness
for (const c of ef.concepts) for (const lang of ef.langs) {
  const p = path.join(OUT, lang === 'ru' ? 'ru' : '', 'concepts', c.slug, 'index.html');
  if (!fs.existsSync(p)) err(p, `missing concept page for "${c.latin || c.en.name}"`);
}
const robots = fs.readFileSync(path.join(OUT, 'robots.txt'), 'utf8');
if (preview ? !/Disallow: \//.test(robots) : !/Allow: \/[\s\S]*Sitemap:/.test(robots)) err('robots.txt', 'wrong mode');
if (!preview && !fs.existsSync(path.join(OUT, 'CNAME'))) err('CNAME', 'missing in production');
JSON.parse(fs.readFileSync(path.join(OUT, 'publications.json'), 'utf8'));
const sm = fs.readFileSync(path.join(OUT, 'sitemap.xml'), 'utf8');
const locs = (sm.match(/<loc>/g) || []).length;
if (locs !== html.length - 1) err('sitemap.xml', `${locs} urls for ${html.length - 1} pages`);

console.log(`${html.length} html pages, ${links} internal links, ${ef.concepts.length} concepts x ${ef.langs.length} languages, sitemap ${locs} urls, math ${ef.mathStats.count} expressions (${ef.mathStats.errors} errors)`);
if (ef.mathStats.errors) errors.push(`KaTeX: ${ef.mathStats.errors} expressions failed`);
if (errors.length) { console.error(errors.slice(0, 60).join('\n')); console.error(`${errors.length} problems`); process.exit(1); }
console.log('OK');
