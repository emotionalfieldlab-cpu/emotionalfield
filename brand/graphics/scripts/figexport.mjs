import { chromium } from 'playwright';
import fs from 'fs'; import path from 'path';
const [URL, OUT, FONTS] = process.argv.slice(2);
const names = ['01-mathematical-dependence', '02-comparison', '03-distribution', '04-spatial-field', '05-network', '06-transformation'];
for (const d of ['svg', 'png']) fs.mkdirSync(path.join(OUT, d), { recursive: true });
const ff = (fam, w, file) => `@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS, file)).toString('base64')}) format('woff2')}`;
const STY = `<style>${[ff('DM Sans', '200 700', 'dm-sans-200-700-latin.woff2'), ff('DM Sans', '200 700', 'dm-sans-200-700-latin-ext.woff2'), ff('DM Mono', 400, 'dm-mono-400-latin.woff2'), ff('DM Mono', 500, 'dm-mono-500-latin.woff2')].join('')} text{font-family:'DM Sans',sans-serif} .mono{font-family:'DM Mono',monospace}</style>`;
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1300, height: 1000 }, deviceScaleFactor: 3 });
await p.goto(URL); await p.waitForFunction(() => document.body.dataset.ready === '1', { timeout: 60000 });
const svgs = await p.$$eval('figure svg', a => a.map(s => s.outerHTML)); const els = await p.$$('figure');
for (let i = 0; i < svgs.length; i++) {
  fs.writeFileSync(path.join(OUT, 'svg', `EF_Figure_${names[i]}.svg`), '<?xml version="1.0" encoding="UTF-8"?>\n' + svgs[i].replace(/(<svg[^>]*>)/, `$1<rect width="100%" height="100%" fill="#F5F3EF"/>${STY}`));
  await els[i].screenshot({ path: path.join(OUT, 'png', `EF_Figure_${names[i]}.png`) });
}
await p.emulateMedia({ media: 'print' });
await p.pdf({ path: path.join(OUT, 'EF_Scientific_Figures_RC3b.pdf'), format: 'A4', landscape: true, printBackground: true, margin: { top: '12mm', bottom: '12mm', left: '14mm', right: '14mm' } });
await b.close(); console.log('figures', svgs.length);
