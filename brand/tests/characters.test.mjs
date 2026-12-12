// EF Character Library v1.0-rc2 integration and staged replacement of prototypes by production masters.
import test from 'node:test'; import assert from 'node:assert/strict';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import crypto from 'node:crypto';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { selectCharacter } from '../lib/ef-select.js';

const here = path.dirname(fileURLToPath(import.meta.url)); const root = path.join(here, '..'); const chars = path.join(root, 'characters');
const cat = JSON.parse(fs.readFileSync(path.join(chars, 'catalog.json'), 'utf8'));
const man = JSON.parse(fs.readFileSync(path.join(chars, 'library/v1_rc2/EF_CHARACTER_MANIFEST.json'), 'utf8'));
const sha = p => crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const SLOTS = ['model_sheet', 'vector', 'digital', 'print', 'animation'];
const py = (args, cwd = root) => spawnSync('python3', args, { cwd, encoding: 'utf8' });

test('24 characters, library ID Cnn ↔ EF-CHR-S01-nn, order kept', () => {
  assert.equal(cat.items.length, 24); assert.equal(man.assets.length, 24);
  cat.items.forEach((it, i) => { assert.equal(it.id, `EF-CHR-S01-${String(i + 1).padStart(2, '0')}`); assert.equal(it.library.id, man.assets[i].id); });
});

test('delivered archive is kept byte-for-byte (manifest SHA-256)', () => {
  for (const a of man.assets) assert.equal(sha(path.join(chars, 'library/v1_rc2', a.asset)), a.sha256, a.id);
});

test('meaning from the manifest is carried: headline, tags, concept', () => {
  for (const it of cat.items) {
    const a = it.library; const m = man.assets.find(x => x.id === a.id);
    assert.equal(a.headline, m.headline); assert.deepEqual(a.tags, m.tags); assert.equal(a.concept, m.concept);
    for (const t of m.tags) assert.ok(it.semantic_tags.includes(t), `${it.id} lost tag ${t}`);
    if (Number(it.id.slice(-2)) > 12) {
      assert.equal(it.reference_card.headline_en, m.headline);
      assert.equal(it.concept ? it.concept.latin : null, m.concept, it.id);
    } else if ((it.concept?.latin || null) !== ({ Density: 'Densitas', Speed: 'Velocitas' }[m.concept] || m.concept)) {
      assert.ok(a.discrepancy, `${it.id}: concept differs from manifest without a recorded discrepancy`);
    }
  }
});

test('working files: same pixels as the library, never larger (no upscaling)', () => {
  for (const it of cat.items) {
    assert.equal(sha(path.join(chars, it.file)), it.sha256, it.id);
    assert.ok(it.px[0] <= it.library.px[0] && it.px[1] <= it.library.px[1], `${it.id} larger than its library file`);
    assert.ok(Math.max(...it.px) < 600, `${it.id}: unexpected size`);
  }
});

test('every character has the five production slots and a consistent readiness', () => {
  for (const it of cat.items) {
    for (const s of SLOTS) assert.ok(it.masters[s] && it.masters[s].status, `${it.id}.${s}`);
    for (const s of ['model_sheet', 'vector', 'animation']) assert.ok('url' in it.masters[s], `${it.id}.${s}.url`);
    assert.equal(it.masters.digital.file, it.file); assert.equal(it.masters.digital.sha256, it.sha256);
    assert.ok(['prototype', 'in-production'].includes(it.readiness), it.id);
    assert.notEqual(it.masters.digital.status, 'approved');
  }
  const s01 = cat.items[0]; assert.equal(s01.name, 'Lime Cat'); assert.equal(s01.concept.latin, 'Via minima'); assert.equal(s01.readiness, 'in-production');
});

test('new subjects are reachable by meaning', () => {
  const pick = q => selectCharacter(cat, q).pick?.id;
  assert.equal(pick({ concept: 'Resistentia' }), 'EF-CHR-S01-13');
  assert.equal(pick({ concept: 'Propagatio' }), 'EF-CHR-S01-15');
  assert.equal(pick({ text: 'Recharge.' }), 'EF-CHR-S01-23');
  assert.equal(pick({ text: 'Отдых и восстановление' }), 'EF-CHR-S01-23');
  assert.equal(pick({ text: 'Give a hand.' }), 'EF-CHR-S01-16');
  assert.equal(selectCharacter(cat, { text: 'Send a signal.', ground: 'ink' }).pick?.id === 'EF-CHR-S01-15', false, 'waves vanish on ink');
});

test('staged replacement: a production master replaces the prototype through the catalogue only', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'efm-'));
  const c2 = path.join(tmp, 'characters'); fs.mkdirSync(path.join(c2, 'prototype'), { recursive: true });
  fs.copyFileSync(path.join(chars, 'catalog.json'), path.join(c2, 'catalog.json'));
  // Test fixtures are blank squares (not artwork): 2048 px RGBA, 300 px RGBA, 2048 px RGB, and SVGs.
  execFileSync('python3', ['-c', `from PIL import Image
Image.new('RGBA',(2048,2048),(0,0,0,0)).save('${tmp}/big.png')
Image.new('RGBA',(600,600),(0,0,0,0)).save('${tmp}/mid.png')
Image.new('RGB',(2048,2048),(255,255,255)).save('${tmp}/rgb.png')`]);
  fs.writeFileSync(path.join(tmp, 'ok.svg'), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><path d="M0 0h10v10z"/></svg>');
  fs.writeFileSync(path.join(tmp, 'bad.svg'), '<svg xmlns="http://www.w3.org/2000/svg"><image href="x.png"/></svg>');
  const run = (...a) => py(['cli/char_master.py', '--catalog', path.join(c2, 'catalog.json'), ...a]);
  const read = () => JSON.parse(fs.readFileSync(path.join(c2, 'catalog.json'), 'utf8')).items[0];
  const ID = 'EF-CHR-S01-01';
  assert.equal(run(ID, 'digital', '--status', 'approved', '--by', 'x').status, 2, 'prototype cannot be approved');
  assert.equal(run(ID, 'digital', `${tmp}/rgb.png`).status, 2, 'no alpha refused');
  assert.equal(run(ID, 'digital', `${tmp}/mid.png`, '--revision', 'm1').status, 0);
  assert.equal(read().masters.digital.status, 'review');
  assert.equal(run(ID, 'digital', '--status', 'approved', '--by', 'x').status, 2, '600 px cannot be approved');
  assert.equal(run(ID, 'digital', `${tmp}/big.png`, '--revision', 'm2').status, 0);
  assert.equal(run(ID, 'digital', '--status', 'approved').status, 2, 'approval needs --by');
  let r = run(ID, 'digital', '--status', 'approved', '--by', 'Elena Pavlova', '--formats', 'square,story'); assert.equal(r.status, 0, r.stderr);
  let it = read();
  assert.equal(it.masters.digital.file, 'masters/EF-CHR-S01-01/EF-CHR-S01-01_digital_m2.png');
  assert.deepEqual(it.masters.digital.px, [2048, 2048]); assert.equal(it.readiness, 'digital-ready');
  assert.equal(it.file, 'prototype/EF-CHR-S01-01.png', 'prototype kept for history');
  assert.equal(it.reference_card.headline_en, 'Find a way.'); assert.equal(it.concept.latin, 'Via minima');
  assert.ok(selectCharacter({ items: [it] }, { concept: 'Via minima', production: true }).pick, 'approved master is usable in production');
  assert.equal(run(ID, 'vector', `${tmp}/bad.svg`).status, 2, 'raster inside SVG refused');
  r = run(ID, 'vector', `${tmp}/ok.svg`, '--status', 'approved', '--by', 'Elena Pavlova', '--revision', 'v1'); assert.equal(r.status, 0, r.stderr);
  it = read(); assert.equal(it.masters.print.status, 'approved'); assert.equal(it.readiness, 'print-ready');
  r = run(ID, 'model_sheet', '--url', 'https://drive.google.com/file/d/example', '--status', 'review'); assert.equal(r.status, 0);
  r = run(ID, 'animation', '--components', 'body,head,eyes,tail', '--status', 'approved', '--by', 'Elena Pavlova'); assert.equal(r.status, 0, r.stderr);
  it = read(); assert.deepEqual(it.masters.animation.components, ['body', 'head', 'eyes', 'tail']); assert.equal(it.readiness, 'animation-ready');
  assert.ok(it.history.length >= 5);
  fs.rmSync(tmp, { recursive: true, force: true });
});

test('engine draws masters.digital (activeAsset), so book, templates and generators need no edit', async () => {
  const src = fs.readFileSync(path.join(root, 'lib/ef-card.js'), 'utf8');
  assert.match(src, /export function activeAsset/);
  assert.match(src, /characters\/\$\{a\.file\}/);
  assert.match(src, /im\.sha !== activeAsset\(item\)\.sha256/);
  assert.match(fs.readFileSync(path.join(root, 'cli/render.mjs'), 'utf8'), /masters\?\.digital\?\.file/);
  for (const f of ['editor/index.html', 'book/edition.js']) assert.doesNotMatch(fs.readFileSync(path.join(root, f), 'utf8'), /characters\/\$\{it\.file\}/, f);
});
