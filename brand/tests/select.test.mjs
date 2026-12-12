import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import { selectCharacter } from '../lib/ef-select.js';
const cat = JSON.parse(fs.readFileSync(new URL('../characters/catalog.json', import.meta.url)));
test('concept match wins', () => { assert.equal(selectCharacter(cat, { concept: 'Perceptio', ground: 'pink' }).pick.id, 'EF-CHR-S01-02'); });
test('meaning from text alone', () => {
  assert.equal(selectCharacter(cat, { text: 'Too much information, overload everywhere', ground: 'paper' }).pick.id, 'EF-CHR-S01-03');
  assert.equal(selectCharacter(cat, { text: 'Better together: collaboration and partnership', ground: 'cyan' }).pick.id, 'EF-CHR-S01-07');
});
test('russian text selects by meaning', () => {
  assert.equal(selectCharacter(cat, { text: 'Слишком много всего, перегрузка', ground: 'cyan' }).pick.id, 'EF-CHR-S01-03');
  assert.equal(selectCharacter(cat, { text: 'Вместе лучше', ground: 'ink' }).pick.id, 'EF-CHR-S01-07');
});
test('ground compatibility is a hard filter', () => {
  const r = selectCharacter(cat, { concept: 'Densitas', ground: 'ink' });
  assert.notEqual(r.pick?.id, 'EF-CHR-S01-03');
  assert.equal(r.ranked.find(x => x.id === 'EF-CHR-S01-03').blocked, 'ground');
});
test('same-colour ground is never picked', () => {
  for (const it of cat.items) for (const f of it.fills) assert.ok(!it.compatible_grounds.includes(f), `${it.id} on ${f}`);
});
test('research mode never gets a character', () => { assert.equal(selectCharacter(cat, { concept: 'Perceptio', mode: 'research' }).pick, null); });
test('production requires approved files; prototypes produce a request', () => {
  const r = selectCharacter(cat, { concept: 'Perceptio', production: true });
  assert.equal(r.pick, null); assert.ok(r.request.request_id.startsWith('EF-REQ-'));
});
test('unrelated meaning → asset request for ChatGPT', () => {
  const r = selectCharacter(cat, { text: 'Quarterly tax filing in Uzbekistan', ground: 'ink' });
  assert.equal(r.pick, null); assert.match(r.request.style_lock, /#D4FF00/);
});
test('catalog integrity', async () => {
  const crypto = await import('node:crypto');
  for (const it of cat.items) {
    const buf = fs.readFileSync(new URL('../characters/' + it.file, import.meta.url));
    assert.equal(crypto.createHash('sha256').update(buf).digest('hex'), it.sha256, it.id);
    assert.ok(it.semantic_tags.length >= 3);
  }
});
test('every concept label exists in the canonical glossary', () => {
  const g = JSON.parse(fs.readFileSync(new URL('../data/glossary-latin.json', import.meta.url)));
  for (const it of cat.items) if (it.concept) assert.ok(g.includes(it.concept.latin), it.concept.latin);
  // Cards without a canonical concept (11 "What else?" and the reaction subjects of library rc2) carry no Latin label at all
  const noConcept = cat.items.filter(i => !i.concept);
  for (const i of noConcept) assert.equal(i.reference_card.label, '', i.id);
  assert.deepEqual(noConcept.map(i => i.id.slice(-2)), ['11', '16', '17', '18', '19', '20', '22', '23', '24']);
});
