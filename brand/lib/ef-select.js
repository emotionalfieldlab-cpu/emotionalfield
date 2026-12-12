// EF character selection by meaning. Pure ES module: works in Node and in the browser.
// selectCharacter(catalog, query) → { pick, ranked, request }
// query: { text, concept, tags[], ground, mode, production, exclude[], recent[] }
const norm = (s) => String(s || '').toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}\s-]/gu, ' ').replace(/\s+/g, ' ').trim();
const words = (s) => new Set(norm(s).split(' ').filter(w => w.length > 2));
// Russian stems: compare the first 5 letters so 'путь'/'пути', 'движение'/'движения' match.
const stem = (w) => /[а-яё]/.test(w) && w.length > 5 ? w.slice(0, 5) : w;

export const THRESHOLD = 6;

export function scoreItem(item, q) {
  const why = [];
  let s = 0;
  const concept = norm(q.concept);
  if (concept && item.concept && norm(item.concept.latin) === concept) { s += 10; why.push('concept'); }
  else if (concept && (item.related_concepts || []).some(c => norm(c) === concept)) { s += 4; why.push('related concept'); }
  const rc = item.reference_card || {}; const qn = norm(q.text);
  if (qn && [rc.headline_en, rc.headline_ru_draft].some(h => h && qn.includes(norm(h)))) { s += 6; why.push('approved headline'); }
  const qt = new Set([...(q.tags || []).map(norm), ...words(q.text), ...[...words(q.text)].map(stem)]);
  for (const tag of [...item.semantic_tags, ...(item.semantic_tags_ru || [])]) {
    const t = norm(tag);
    if (qt.has(t)) { s += 3; why.push(`tag:${tag}`); continue; }
    const tw = t.split(' ');
    if (tw.length > 1 && tw.every(w => qt.has(w))) { s += 3; why.push(`tag:${tag}`); continue; }
    if (tw.some(w => w.length > 3 && (qt.has(w) || qt.has(stem(w))))) { s += 1; why.push(`~${tag}`); }
  }
  for (const w of words(item.action)) if (w.length > 4 && qt.has(w)) { s += 1; why.push(`action:${w}`); }
  if ((q.recent || []).includes(item.id)) { s -= 3; why.push('recently used'); }
  return { s, why };
}

export function eligible(item, q) {
  if (q.ground && !item.compatible_grounds.includes(q.ground)) return 'ground';
  if (q.mode === 'research') return 'research mode has no characters';
  if (q.production && item.approval.file !== 'approved' && item.masters?.digital?.status !== 'approved') return 'file not approved for production';
  if (item.approval.subject !== 'approved') return 'subject not approved';
  if ((q.exclude || []).includes(item.id)) return 'excluded';
  return null;
}

export function selectCharacter(catalog, q = {}) {
  const ranked = catalog.items.map(item => {
    const block = eligible(item, q);
    const { s, why } = scoreItem(item, q);
    return { id: item.id, score: block ? -Infinity : s, why, blocked: block, item };
  }).sort((a, b) => b.score - a.score);
  const best = ranked[0];
  const pick = best && best.score >= THRESHOLD ? best.item : null;
  return { pick, ranked: ranked.map(({ item, ...r }) => r), request: pick ? null : buildRequest(q, ranked) };
}

export function buildRequest(q, ranked = []) {
  const d = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  return {
    request_id: `EF-REQ-${d}-${String(Math.floor(Math.random() * 90) + 10)}`,
    to: 'ChatGPT (Creative Assets)',
    from: 'Claude (Production) — lib/ef-select.js',
    why: `No eligible approved character scored ≥ ${THRESHOLD}` + (ranked[0] ? ` (best: ${ranked[0].id} = ${ranked[0].score})` : ''),
    material: { headline: q.text || '', concept: q.concept || '', ground: q.ground || '', mode: q.mode || '' },
    subject: { action: 'describe one clear action that shows the headline', emotion: 'deadpan', concept_anchor: q.concept || null },
    style_lock: 'Same cat as S01: flat fill, thick graphite outline #111111, deadpan half-closed eyes, no text, no background, transparent PNG ≥ 2048 px. Fills only #D4FF00 / #FF80B5 / #00E5EF; props #F5F3EF, #111111 or #B8D4F0.',
    fill_must_differ_from_ground: q.ground || null,
    must_not: ['text or letters in the image', 'new colours', 'gradients or shading', 'logos', 'mystical, medical or therapeutic symbolism'],
    deliver_to: 'EF_Character_Library (Drive) + catalog.json entry with approval.file = "proposed"'
  };
}
