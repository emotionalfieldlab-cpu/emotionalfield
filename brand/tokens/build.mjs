// Build dist/ from tokens/ef.tokens.json: CSS variables, ES module, flat JSON, contrast report.
// Usage: node brand/tokens/build.mjs   (no dependencies)
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const T = JSON.parse(fs.readFileSync(path.join(here, 'ef.tokens.json'), 'utf8'));
const F = JSON.parse(fs.readFileSync(path.join(here, 'formats.json'), 'utf8'));
const get = (p) => p.split('.').reduce((o, k) => o?.[k], T);
const resolve = (v) => { let n = 0; while (typeof v === 'string' && /^\{[^}]+\}$/.test(v) && n++ < 8) { const t = get(v.slice(1, -1)); v = t?.$value ?? t; } return v; };
const flat = {}; const css = [];
function walk(o, p = []) {
  for (const [k, v] of Object.entries(o)) {
    if (k.startsWith('$')) continue;
    if (v && typeof v === 'object' && '$value' in v) {
      let val = resolve(v.$value);
      if (Array.isArray(val)) val = val.map(s => /\s/.test(s) && !/^-/.test(s) ? `'${s}'` : s).join(', ');
      flat[[...p, k].join('.')] = val;
      if (p[0] !== 'meta') css.push(`  --ef-${[...p, k].join('-')}: ${val};`);
    } else if (v && typeof v === 'object') walk(v, [...p, k]);
  }
}
walk(T);
// grounds
const grounds = {};
for (const [k, g] of Object.entries(T.ground)) { if (k.startsWith('$')) continue; grounds[k] = Object.fromEntries(Object.entries(g).map(([a, b]) => [a, Array.isArray(b) ? b : resolve(b)])); }
for (const [k, g] of Object.entries(grounds)) css.push(`  --ef-ground-${k}-bg: ${g.bg}; --ef-ground-${k}-headline: ${g.headline}; --ef-ground-${k}-label: ${g.label};`);
// type roles
const roles = T.type; const roleCss = [];
for (const [k, r] of Object.entries(roles)) {
  if (k.startsWith('$')) continue;
  const size = /^card:/.test(r.size) ? null : r.size;
  roleCss.push(`.ef-t-${k}{font-family:var(--ef-font-family-${r.family});font-weight:${r.weight};${size ? `font-size:${size};` : ''}line-height:${r.lineHeight};letter-spacing:${r.letterSpacing}em;${r.transform ? `text-transform:${r.transform};` : ''}}`);
}
// contrast
const lum = (h) => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const rows = []; let fail = 0;
for (const [k, g] of Object.entries(grounds)) for (const role of ['headline', 'rule', 'label']) {
  const r = ratio(g[role], g.bg); const need = role === 'label' ? 4.5 : 3; const ok = r >= need; if (!ok) fail++;
  rows.push(`| ${k} | ${role} | ${g[role]} on ${g.bg} | ${r.toFixed(2)} | ${need} | ${ok ? 'pass' : 'FAIL'} |`);
}
const extra = [['color.neutral.text-light-2', 'color.core.off-white', 4.5], ['color.neutral.text-light-3', 'color.core.off-white', 4.5], ['color.functional.ef-blue-deep', 'color.core.off-white', 4.5], ['color.neutral.text-dark-2', 'color.core.graphite', 4.5], ['color.neutral.text-dark-3', 'color.core.graphite', 4.5], ['color.neutral.text-dark-3', 'color.core.deep-black', 4.5], ['color.core.ef-blue', 'color.core.deep-black', 4.5]];
for (const [a, b, need] of extra) { const r = ratio(flat[a], flat[b]); const ok = r >= need; if (!ok) fail++; rows.push(`| text | ${a.split('.').pop()} | ${flat[a]} on ${flat[b]} | ${r.toFixed(2)} | ${need} | ${ok ? 'pass' : 'FAIL'} |`); }
const exp = Object.keys(flat).filter(k => k.startsWith('color.expressive.'));
const forbidden = [...exp.map(k => ['color.core.off-white', k]), ...exp.map(k => ['color.core.ef-blue', k]), ['color.core.ef-blue', 'color.core.off-white']];
const forb = forbidden.map(([a, b]) => `| ${a.split('.').pop()} on ${b.split('.').pop()} | ${ratio(flat[a], flat[b]).toFixed(2)} | never as text |`);
// palette matrix: every ink candidate on every surface
const pal = Object.keys(flat).filter(k => /^color\.(core|expressive)\./.test(k));
const matrix = { inks: pal, surfaces: pal, cells: [] };
for (const s of pal) for (const i of pal) { if (s === i) continue; const r = ratio(flat[i], flat[s]); matrix.cells.push({ surface: s.split('.').pop(), ink: i.split('.').pop(), ratio: +r.toFixed(2), text: r >= 4.5 ? 'body' : r >= 3 ? 'large' : 'none' }); }
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
const banner = `/* EF Brand System ${flat['meta.version']} — generated from tokens/ef.tokens.json. Do not edit. */\n`;
const glossary = JSON.parse(fs.readFileSync(path.join(root, 'data', 'glossary-latin.json'), 'utf8'));
const mark = JSON.parse(fs.readFileSync(path.join(root, 'logo', 'paths.json'), 'utf8'));
fs.writeFileSync(path.join(root, 'dist', 'ef-tokens.css'), banner + `:root{\n${css.join('\n')}\n}\n` + roleCss.join('\n') + '\n');
fs.writeFileSync(path.join(root, 'dist', 'ef-tokens.json'), JSON.stringify({ version: flat['meta.version'], tokens: flat, grounds, type: Object.fromEntries(Object.entries(roles).filter(([k]) => !k.startsWith('$'))), grid: T.grid, logo: T.logo, formats: F.formats, glossary, mark, matrix }, null, 2));
fs.writeFileSync(path.join(root, 'dist', 'ef-tokens.js'), banner + `export const EF = ${JSON.stringify({ version: flat['meta.version'], tokens: flat, grounds, type: Object.fromEntries(Object.entries(roles).filter(([k]) => !k.startsWith('$'))), grid: T.grid, formats: F.formats, glossary, mark, matrix })};\nexport default EF;\n`);
fs.writeFileSync(path.join(root, 'dist', 'CONTRAST.md'), `# Contrast report (WCAG 2.2)\n\nGenerated by tokens/build.mjs for ${flat['meta.version']}. Headline and rule are large text / non-text (≥ 3:1); labels and body text need ≥ 4.5:1.\n\n| Ground/role | Role | Pair | Ratio | Needed | Result |\n|---|---|---|---|---|---|\n${rows.join('\n')}\n\n## Forbidden text pairs\n\n| Pair | Ratio | Rule |\n|---|---|---|\n${forb.join('\n')}\n`);
console.log(`tokens: ${Object.keys(flat).length}, grounds: ${Object.keys(grounds).length}, contrast failures: ${fail}`);
if (fail) process.exit(1);
