import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import { selectCharacter } from '../lib/ef-select.js';
const cat = JSON.parse(fs.readFileSync(new URL('../characters/catalog.json', import.meta.url)));
const tok = JSON.parse(fs.readFileSync(new URL('../dist/ef-tokens.json', import.meta.url)));
test('RC2 palette values are single and as decided', () => {
  const T = tok.tokens;
  assert.deepEqual(['off-white', 'deep-black', 'graphite', 'ef-blue'].map(k => T['color.core.' + k]), ['#F5F3EF', '#0A0A0A', '#111111', '#B8D4F0']);
  assert.deepEqual(['acid-lime', 'hot-pink', 'electric-cyan', 'acid-mint', 'violet', 'electric-orange'].map(k => T['color.expressive.' + k]), ['#D4FF00', '#FF80B5', '#00E5EF', '#65FFBA', '#A78BFA', '#FF7833']);
  assert.ok(!Object.keys(T).some(k => k.startsWith('color.commercial.')));
});
test('every expressive ground uses graphite ink at body contrast', () => {
  for (const g of ['lime', 'pink', 'cyan', 'mint', 'violet', 'orange']) { assert.equal(tok.grounds[g].headline, '#111111'); const c = tok.matrix.cells.find(c => c.ink === 'graphite' && c.surface === tok.grounds[g].bg && false) ; }
  for (const c of tok.matrix.cells.filter(c => c.ink === 'graphite' && /lime|pink|cyan|mint|violet|orange/.test(c.surface))) assert.equal(c.text, 'body');
  for (const c of tok.matrix.cells.filter(c => (c.ink === 'off-white' || c.ink === 'ef-blue') && /lime|pink|cyan|mint|violet|orange/.test(c.surface))) assert.equal(c.text, 'none');
});
test('character/ground rule: cyan never on mint, pink never on violet', () => {
  for (const it of cat.items) {
    if (it.fills.includes('cyan')) assert.ok(!it.compatible_grounds.includes('mint'), it.id);
    if (it.fills.includes('pink')) assert.ok(!it.compatible_grounds.includes('violet'), it.id);
    for (const f of it.fills) assert.ok(!it.compatible_grounds.includes(f), it.id + ' on own fill');
  }
  assert.notEqual(selectCharacter(cat, { concept: 'Perceptio', ground: 'mint' }).pick?.id, 'EF-CHR-S01-02');
});
test('no thin display weights remain', () => { for (const [k, r] of Object.entries(tok.type)) assert.ok(r.weight >= 400, k); });
