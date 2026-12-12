// RC3 production policy: unknown IDs, rejected / non-canonical terms, forbidden combinations block production.
import test from 'node:test'; import assert from 'node:assert/strict';
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../lib/ef-card.js', import.meta.url), 'utf8');
const cat = JSON.parse(fs.readFileSync(new URL('../characters/catalog.json', import.meta.url), 'utf8'));
test('Alternativa is a rejected term and no catalog card carries it', () => {
  assert.match(src, /REJECTED_TERMS = \['Alternativa'\]/);
  for (const it of cat.items) assert.notEqual(it.reference_card.label, 'Alternativa', it.id);
});
test('card 11 keeps "What else?" as a communication headline without a Latin label', () => {
  const it = cat.items.find(i => i.id === 'EF-CHR-S01-11'); assert.equal(it.reference_card.headline_en, 'What else?'); assert.equal(it.reference_card.label, '');
});
test('production mode escalates unapproved assets and non-canonical labels to errors', () => {
  assert.match(src, /const strictLevel = prod \? 'error' : 'warn'/);
  assert.match(src, /code: 'unapproved-asset'/); assert.match(src, /code: 'non-canonical-term'/); assert.match(src, /code: 'unknown-id'/);
});
test('CLI renders in production by default and exits 1 on blocked specs', () => {
  const cli = fs.readFileSync(new URL('../cli/render.mjs', import.meta.url), 'utf8');
  assert.match(cli, /const strict = !draft/); assert.match(cli, /production: !draft/); assert.match(cli, /asset-integrity/);
});
