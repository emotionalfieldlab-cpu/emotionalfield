// Eleventy configuration for emotionalfield.org (EF Foundations v3.0).
//   npm run build          production build into _site/ (clean absolute URLs, CNAME, robots Allow)
//   npm run build:preview  closed preview into _preview/ (relative index.html links, noindex, robots Disallow)
import { chip, BASE, markStatuses } from './lib/ef-core.js';

const PREVIEW = process.env.EF_PREVIEW === '1';

export const urlOf = (key, lang) => '/' + (lang === 'ru' ? 'ru/' : '') + (key === 'home' ? '' : key.replace(/\/$/, '') + '/');

function relativize(html, url) {
  const segs = url.split('/').filter(Boolean);
  const depth = segs.length - (url.endsWith('.html') ? 1 : 0);
  const up = '../'.repeat(depth);
  return html.replace(/(href|src)="\/(?!\/)([^"]*)"/g, (_, attr, target) => {
    const [p, frag] = target.split('#');
    let r = up + p;
    if (r === '' || r.endsWith('/')) r += 'index.html';
    return `${attr}="${r}${frag !== undefined ? '#' + frag : ''}"`;
  });
}

export default function (cfg) {
  cfg.addPassthroughCopy({ 'src/assets': 'assets' });
  if (!PREVIEW) cfg.addPassthroughCopy({ 'static/CNAME': 'CNAME' }); // custom domain for GitHub Pages, production only
  cfg.addPassthroughCopy({ 'node_modules/katex/dist/katex.min.css': 'assets/katex/katex.min.css' });
  cfg.addPassthroughCopy({ 'node_modules/katex/dist/fonts/*.woff2': 'assets/katex/fonts' });

  cfg.addFilter('url', (key, lang) => urlOf(key, lang));
  cfg.addFilter('abs', (key, lang) => BASE + urlOf(key, lang));
  cfg.addFilter('statusmark', (s) => markStatuses(s));
  cfg.addFilter('chip', (code, lang) => chip(code, lang));
  cfg.addFilter('chips', (codes, lang) => codes.map((c) => chip(c, lang)).join(' '));
  cfg.addFilter('json', (v) => JSON.stringify(v).replace(/</g, '\\u003c'));
  cfg.addFilter('other', (lang) => (lang === 'en' ? 'ru' : 'en'));
  cfg.addFilter('striptags', (s) => String(s).replace(/<[^>]+>/g, ''));
  cfg.addFilter('trunc', (s, n) => (s.length > n ? s.slice(0, s.lastIndexOf(' ', n)) + '…' : s));
  cfg.addFilter('lawlist', (laws) => laws.map((l) => ({ '@type': 'ListItem', position: l.n, name: `L${l.n}. ${l.name.replace(/<[^>]+>/g, '')} (${l.latin})`, url: BASE + '/laws/#' + l.id })));
  cfg.addFilter('notables', (h) => h.replace(/<div class="tw">[\s\S]*?<\/table><\/div>/g, ''));
  cfg.addFilter('unp', (h) => h.replace(/<\/?p>/g, ' ').trim());
  cfg.addFilter('unlink', (h) => h.replace(/<a [^>]*>|<\/a>/g, ''));
  cfg.addFilter('pct', (x, d = 0) => (x * 100).toFixed(d) + '%');
  cfg.addFilter('fix', (x, d) => Number(x).toFixed(d));
  cfg.addFilter('year', (d) => (d || '2026').slice(0, 4));

  if (PREVIEW) {
    cfg.addTransform('preview-links', function (content) {
      const out = this.page.outputPath;
      if (!out || !out.endsWith('.html')) return content;
      return relativize(content, this.page.url);
    });
  }

  return {
    dir: { input: 'src', includes: '_includes', data: '_data', output: '_site' },
    templateFormats: ['njk'],
    htmlTemplateEngine: 'njk',
  };
}
