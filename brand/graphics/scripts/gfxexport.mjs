// Export every EF Graphic Language sheet as standalone SVG (fonts embedded), vector PDF, PNG 3200×4000 and data JSON.
import { chromium } from 'playwright';
import fs from 'fs'; import path from 'path';
const [URL, OUT, FONTS] = process.argv.slice(2);
const names = ['01-mathematical-dependence', '02-comparison', '03-distribution', '04-spatial-field', '05-network', '06-transformation', '00-visual-standard'];
for (const d of ['svg', 'pdf', 'png', 'data']) fs.mkdirSync(path.join(OUT, d), { recursive: true });
const ff = (fam, w, file) => `@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS, file)).toString('base64')}) format('woff2')}`;
const FACE = [ff('DM Sans', '200 700', 'dm-sans-200-700-latin.woff2'), ff('DM Sans', '200 700', 'dm-sans-200-700-latin-ext.woff2'), ff('DM Mono', 400, 'dm-mono-400-latin.woff2'), ff('DM Mono', 500, 'dm-mono-500-latin.woff2'), ff('DM Mono', 400, 'dm-mono-400-latin-ext.woff2')].join('');
const STY = `<style>${FACE} text{font-family:'DM Sans',sans-serif} .mono{font-family:'DM Mono',monospace}</style>`;
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1700, height: 2100 }, deviceScaleFactor: 4 });
await p.goto(URL); await p.waitForFunction(() => document.body.dataset.ready === '1', { timeout: 120000 });
const svgs = await p.$$eval('svg.poster', a => a.map(s => s.outerHTML)); const data = await p.evaluate(() => window.EF_DATA);
const els = await p.$$('svg.poster');
for (let i = 0; i < svgs.length; i++) {
  const n = names[i]; const svg = svgs[i].replace(/^<svg class="poster"/, '<svg width="1600" height="2000"').replace(/(<svg[^>]*>)/, `$1${STY}`);
  fs.writeFileSync(path.join(OUT, 'svg', `EF_Graphic_${n}.svg`), '<?xml version="1.0" encoding="UTF-8"?>\n' + svg);
  await els[i].screenshot({ path: path.join(OUT, 'png', `EF_Graphic_${n}.png`) });
  const q = await b.newPage(); await q.setContent(`<!doctype html><html><head><style>@page{size:400mm 500mm;margin:0}html,body{margin:0;padding:0}svg{display:block;width:400mm;height:500mm}</style></head><body>${svg}</body></html>`);
  await q.evaluate(() => document.fonts.ready); await q.waitForTimeout(300);
  await q.pdf({ path: path.join(OUT, 'pdf', `EF_Graphic_${n}.pdf`), width: '400mm', height: '500mm', printBackground: true, pageRanges: '1' }); await q.close();
  const key = n.slice(0, 2); if (data[key]) fs.writeFileSync(path.join(OUT, 'data', `EF_Graphic_${n}.json`), JSON.stringify(data[key]));
}
// one combined vector PDF: visual standard first, then 01–06
const q = await b.newPage(); const order = [6, 0, 1, 2, 3, 4, 5];
await q.setContent(`<!doctype html><html><head><style>@page{size:400mm 500mm;margin:0}html,body{margin:0;padding:0}svg{display:block;width:400mm;height:500mm;break-after:page}</style></head><body>${order.map(i => svgs[i].replace(/(<svg[^>]*>)/, `$1${STY}`)).join('')}</body></html>`);
await q.evaluate(() => document.fonts.ready); await q.waitForTimeout(500);
await q.pdf({ path: path.join(OUT, 'EF_Graphic_Language_RC3b.pdf'), width: '400mm', height: '500mm', printBackground: true });
await b.close(); console.log('exported', svgs.length);
