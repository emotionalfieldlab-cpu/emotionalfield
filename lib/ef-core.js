// EF site data layer (used by src/_data/ef.js and eleventy.config.js). Reads the content sources and returns structured data for the templates.
//   content/pack/                EF Canonical Knowledge Pack v3.0 r3 (verbatim, read only)
//   content/publications.json    snapshot of EF Master System / PUBLICATION_REGISTER
//   content/strings.json         interface text, EN and RU side by side
//   content/concepts-extra.json  URL slugs for §27 and §28 concepts without a Latin name
// Scientific text is never edited here: it is split by section, rendered and status-marked.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import MarkdownIt from 'markdown-it';
import katex from 'katex';
import { v4, RECORD_V4, RESULTS_V4, mathStatsV4, abstractText as V4_ABSTRACT } from './ef-v4.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const C = (...p) => path.join(ROOT, 'content', ...p);
const J = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));

const S = J(C('strings.json'));
const PUBS = J(C('publications.json'));
const GLOSS = J(C('pack', 'EF_GLOSSARY.json')).terms;
const SECTIONS = J(C('pack', 'EF_SECTIONS.json')).sections;
const CLAIMS = J(C('pack', 'EF_CLAIMS_REGISTER.json')).claims;
const EXTRA = J(C('concepts-extra.json')).terms;
const RECORD = J(C('foundations-v3-record.json'));
export const CONFIG = J(path.join(ROOT, 'config', 'site.json'));

export const BASE = CONFIG.base;
const DOI_V3 = '10.5281/zenodo.25114051';
const DOI_CONCEPT = '10.5281/zenodo.25114050';
const LANGS = CONFIG.languages;

// ------------------------------------------------------------ canon halves
const PACK_FILES = ['EF_CANON.md', 'EF_LEGES_INTERACTIONIS.md', 'EF_MATHEMATICAL_FOUNDATIONS.md',
  'EF_RESEARCH_PROGRAM.md', 'EF_VERSION_TRANSITION.md'];
const HALVES = {};
for (const f of PACK_FILES) {
  const t = fs.readFileSync(C('pack', f), 'utf8');
  const i = t.indexOf('\n## EN (canonical edition)');
  const j = t.indexOf('## RU (каноническая редакция)');
  if (i < 0 || j < 0) throw new Error(`${f}: language halves not found`);
  const ru = t.slice(j, i); const en = t.slice(i + 1);
  HALVES[f] = { ru: ru.slice(ru.indexOf('\n') + 1), en: en.slice(en.indexOf('\n') + 1) };
}

const TITLE2REF = {};
for (const s of SECTIONS) { TITLE2REF[s.title_en] = s.ref; TITLE2REF[s.title_ru] = s.ref; }
export const refId = (ref) => ref.replace(/§/g, 's').replace('Part ', 'part-').replace(/\./g, '-').replace(/ /g, '-').toLowerCase();
const stripT = (h) => h.replace(/\s*\[(T|Т)\]$/, '');

function extract(lang, ref, files = PACK_FILES) {
  const sec = SECTIONS.find((s) => s.ref === ref);
  if (!sec) throw new Error(`unknown section ${ref}`);
  const title = sec['title_' + lang];
  for (const f of files) {
    const txt = HALVES[f][lang];
    const re = /^(#{1,4}) (.+?)\s*$/gm; let m;
    while ((m = re.exec(txt))) {
      if (stripT(m[2]) === title || m[2] === title) {
        const lvl = m[1].length; const rest = txt.slice(m.index + m[0].length);
        const re2 = /^(#{1,4}) (.+?)\s*$/gm; let n; let end = rest.length;
        while ((n = re2.exec(rest))) { if (n[1].length <= lvl) { end = n.index; break; } }
        return m[0] + rest.slice(0, end);
      }
    }
  }
  throw new Error(`${lang} ${ref} not found`);
}

// ------------------------------------------------------------ citations
const BIB = {};
{
  const bib = fs.readFileSync(C('pack', 'references.bib'), 'utf8');
  const re = /@\w+\{([^,]+),([\s\S]*?)\}\s*(?=@|$|%)/g; let m;
  while ((m = re.exec(bib))) {
    const key = m[1].trim(); const body = m[2];
    const a = /author\s*=\s*\{([\s\S]+?)\}\s*,/.exec(body);
    const y = /year\s*=\s*\{(\d{4})\}/.exec(body);
    const d = /doi\s*=\s*\{(.+?)\}/.exec(body);
    let name = key;
    if (a) {
      const last = a[1].replace(/[{}]/g, '').split(' and ').map((x) => x.trim().split(',')[0].trim());
      name = last.length === 1 ? last[0] : last.length === 2 ? `${last[0]} and ${last[1]}` : `${last[0]} et al.`;
    }
    BIB[key] = { name, year: y ? y[1] : '', doi: d ? d[1] : null };
  }
}
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
function cite(_, inner) {
  const parts = inner.split(';').map((x) => x.trim().replace(/^@/, '')).map((k) => {
    const b = BIB[k] || { name: k, year: '', doi: null };
    const label = esc(`${b.name} ${b.year}`.trim());
    return b.doi ? `<a href="https://doi.org/${b.doi}">${label}</a>` : label;
  });
  return `<span class="cite">(${parts.join('; ')})</span>`;
}

// ------------------------------------------------------------ statuses
const STATUS = '(ONT|DEF|MA|T|CE✓|CE≠|FACT|HYP|OQ|SL|АО|ОП|МД|Т|ВЭ✓|ВЭ≠|Ф|ГП|ОВ|ГР|EXT-HYP|INTERP|APPLIED|PRODUCT)';
const ST_GROUP = { ONT: 'ont', 'АО': 'ont', DEF: 'def', 'ОП': 'def', MA: 'def', 'МД': 'def', T: 't', 'Т': 't',
  'CE✓': 't', 'ВЭ✓': 't', 'CE≠': 'h', 'ВЭ≠': 'h', FACT: 'f', 'Ф': 'f', HYP: 'h', 'ГП': 'h', OQ: 'h', 'ОВ': 'h', SL: 'sl', 'ГР': 'sl' };
const ST_RU = { ONT: 'АО', DEF: 'ОП', MA: 'МД', T: 'Т', 'CE✓': 'ВЭ✓', 'CE≠': 'ВЭ≠', FACT: 'Ф', HYP: 'ГП', OQ: 'ОВ', SL: 'ГР' };
export const chip = (st, lang = 'en') => {
  const lab = lang === 'ru' ? (ST_RU[st] || st) : st;
  return `<span class="st st-${ST_GROUP[st] || 'x'}">${lab}</span>`;
};
export const markStatuses = (h) => h.replace(new RegExp('\\[' + STATUS + '\\]', 'g'), (_, s) => `<span class="st st-${ST_GROUP[s] || 'x'}">${s}</span>`);
const statusCodes = (s) => [...new Set([...(s || '').matchAll(/\[([^\]]+)\]/g)].map((m) => m[1]))];

// ------------------------------------------------------------ markdown + math
const md = new MarkdownIt({ html: true, linkify: false, typographer: false });
export const mathStats = { count: 0, errors: 0 };
function tex(t, display) {
  mathStats.count++;
  try { return katex.renderToString(t, { displayMode: display, throwOnError: true, strict: 'ignore', output: 'html' }); }
  catch { mathStats.errors++; return katex.renderToString(t, { displayMode: display, throwOnError: false, strict: 'ignore', output: 'html' }); }
}
const HEAD_LEVEL = { 1: 2, 2: 2, 3: 3, 4: 4 };
export function render(src, { inline = false } = {}) {
  const math = [];
  let s = src.replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => { math.push([t.trim(), true]); return `\n\nKXMATH${math.length - 1}X\n\n`; });
  s = s.replace(/(?<![\\$])\$(?!\s)([^$\n]+?)(?<![\s\\])\$/g, (_, t) => { math.push([t, false]); return `KXMATH${math.length - 1}X`; });
  s = s.replace(/\[(@[^\]]+)\]/g, cite);
  let out = inline ? md.renderInline(s) : md.render(s);
  out = out.replace(/<h([1-6])>([\s\S]*?)<\/h\1>/g, (_, l, text) => {
    const plain = text.replace(/<[^>]+>/g, '');
    const ref = TITLE2REF[stripT(plain)] || TITLE2REF[plain];
    const n = HEAD_LEVEL[l] || 4;
    return `<h${n}${ref ? ` id="${refId(ref)}"` : ''}>${text}</h${n}>`;
  });
  out = out.replace(/<table>/g, '<div class="tw"><table>').replace(/<\/table>/g, '</table></div>');
  out = markStatuses(out);
  out = out.replace(/<p>(KXMATH\d+X)<\/p>/g, '<div class="dm">$1</div>');
  return out.replace(/KXMATH(\d+)X/g, (_, i) => tex(math[+i][0], math[+i][1]));
}
const plainText = (s) => s.replace(/\$([^$]+)\$/g, '$1').replace(/[*_]/g, '').replace(/\\rm\s*/g, '');

// ------------------------------------------------------------ pages of verbatim canon
const sectionTitle = (lang, ref) => SECTIONS.find((s) => s.ref === ref)['title_' + lang];
function canonPage(refs, files) {
  let tocRefs = refs;
  if (refs.length === 1) {
    const subs = SECTIONS.filter((s) => s.ref.startsWith(refs[0] + '.')).map((s) => s.ref);
    if (subs.length) tocRefs = subs;
  }
  const out = {};
  for (const lang of LANGS) {
    out[lang] = {
      toc: tocRefs.map((r) => ({ id: refId(r), title: sectionTitle(lang, r) })),
      html: refs.map((r) => render(extract(lang, r, files))).join('\n'),
    };
  }
  return out;
}
const canon = {
  foundations: canonPage(['statuses', '§1', '§3', '§4', '§5', '§6']),
  principles: canonPage(['§28']),
  research: canonPage(['§29.2', '§30'], ['EF_MATHEMATICAL_FOUNDATIONS.md']),
  applications: canonPage(['B.7'], ['EF_VERSION_TRANSITION.md']),
  history: canonPage(['§2', 'B.1', 'B.2'], ['EF_CANON.md', 'EF_VERSION_TRANSITION.md']),
};

// ------------------------------------------------------------ concepts
const slugify = (s) => s.toLowerCase().replace(/æ/g, 'ae').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const LATIN = GLOSS.filter((t) => t.latin).map((t) => t.latin).sort((a, b) => b.length - a.length);
function mentions(text, latin) {
  // mask longer Latin terms that contain this one (e.g. Campus socialis for Campus)
  let s = text;
  for (const L of LATIN) if (L !== latin && L.includes(latin)) s = s.split(L).join(' ');
  return new RegExp('(?<![A-Za-z])' + latin.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![a-z])').test(s);
}
const KIND = { ONT: 'def', DEF: 'def', T: 'math', MA: 'math', 'CE✓': 'math', 'CE≠': 'math', HYP: 'limits', OQ: 'limits', SL: 'limits', FACT: 'limits' };

const concepts = GLOSS.map((t, i) => {
  const ex = t.latin ? null : EXTRA[t.en];
  if (!t.latin && !ex) throw new Error(`no slug for glossary term "${t.en}"`);
  const slug = t.latin ? slugify(t.latin) : ex.slug;
  let claims;
  if (t.claims) claims = CLAIMS.filter((c) => t.claims.includes(c.uid));
  else if (t.latin) {
    const inTitle = CLAIMS.filter((c) => mentions(c.title_en, t.latin));
    const inText = CLAIMS.filter((c) => !inTitle.includes(c) && mentions(c.text_en, t.latin));
    claims = [...inTitle, ...inText];
  } else {
    claims = CLAIMS.filter((c) => (ex.uids || []).includes(c.uid) || ex.match.some((k) => c.title_en.startsWith(k)));
  }
  const c = { id: i, slug, latin: t.latin, en: t.en, ru: t.ru, section: t.section.replace('П-1/P-1', 'P-1'), // EN interface: Russian identifier variant dropped from the label only
    sectionCanon: t.section, groupKey: t.group_en || '§27-28', codes: statusCodes(t.status_en) };
  for (const lang of LANGS) {
    const kinds = { def: [], math: [], limits: [] };
    for (const cl of claims) kinds[KIND[cl.status] || 'limits'].push({ uid: cl.uid, html: render(cl['text_' + lang]) });
    const ls = t.lewis_short || {};
    c[lang] = {
      name: t[lang],
      group: t['group_' + lang] || S.ui[lang].no_latin,
      definition: t['definition_' + lang] ? render(t['definition_' + lang], { inline: true }) : '',
      definitionText: t['definition_' + lang] ? plainText(t['definition_' + lang]) : '',
      status: markStatuses(esc(t['status_' + lang] || '')),
      claims: kinds,
      lewis: ls.lemma_ls ? { lemma: render(lang === 'en' ? ls.lemma_ls_en : ls.lemma_ls, { inline: true }), gloss: ls['gloss_' + lang] } : null,
    };
  }
  // where the concept is read in the canon
  // only §28 is published verbatim on the site (principles); other sections are read in the PDF via the DOI
  const sec = (t.section.match(/§28[0-9.]*/) || [''])[0];
  c.canonPage = sec ? 'principles' : null;
  c.canonAnchor = sec ? refId(sec) : null;
  return c;
});
// related concepts: same glossary group
for (const c of concepts) {
  c.related = concepts.filter((o) => o !== c && o.groupKey === c.groupKey).map((o) => o.id);
}
const conceptGroups = {};
for (const lang of LANGS) {
  const g = [];
  for (const c of concepts) {
    let e = g.find((x) => x.name === c[lang].group);
    if (!e) g.push((e = { name: c[lang].group, items: [] }));
    e.items.push(c.id);
  }
  conceptGroups[lang] = g;
}
const conceptPages = LANGS.flatMap((lang) => concepts.map((c) => ({ lang, id: c.id })));

// ------------------------------------------------------------ home architecture: statuses from the glossary
const byLatin = Object.fromEntries(GLOSS.filter((t) => t.latin).map((t) => [t.latin, t]));
const arch = S.arch.map((a) => {
  const names = a.latin.split(' · ');
  const codes = [...new Set(names.flatMap((n) => statusCodes((byLatin[n] || {}).status_en)))];
  if (!codes.length) throw new Error(`arch: no glossary status for ${a.latin}`);
  return { ...a, codes, slugs: names.map((n) => slugify(n)) };
});

// ------------------------------------------------------------ publications
const pubs = PUBS;
const publicRegister = {
  source: 'EF Master System / PUBLICATION_REGISTER', generated: '2026-12-19',
  author: { name: 'Elena Pavlova', orcid: 'https://orcid.org/0009-0008-0372-166X' },
  current_core: { title: RECORD_V4.title, version: RECORD_V4.version, date: RECORD_V4.publication_date, doi: RECORD_V4.doi, concept_doi: RECORD_V4.concept_doi },
  previous_edition: { title: 'EF Foundations v3.0: Foundations of Informational Reality', doi: DOI_V3, concept_doi: DOI_CONCEPT, note: 'Remains published and unchanged.' },
  groups: PUBS.groups.map((g) => ({ id: g.id, label: g.en, items: g.items.map((it) => Object.fromEntries(
    Object.entries(it).filter(([k]) => ['id', 'title', 'version', 'date', 'doi', 'concept_doi', 'superseded_by', 'note_en'].includes(k)))) })),
};

// ------------------------------------------------------------ home: three questions answered from the canon (verbatim claims + register counts)
const claimBy = Object.fromEntries(CLAIMS.map((c) => [c.uid, c]));
const countBy = CLAIMS.reduce((a, c) => ((a[c.status] = (a[c.status] || 0) + 1), a), {});
const homeQA = {
  study: { uid: 'EF3-1-ONT-01', html: render(claimBy['EF3-1-ONT-01'].text_en), section: '§1' },
  differs: { uid: 'EF3-1-ONT-02', html: render(claimBy['EF3-1-ONT-02'].text_en), section: '§1' },
  results: { counts: countBy, hyp: { uid: 'EF3-28.1-HYP-01', html: render(claimBy['EF3-28.1-HYP-01'].text_en), section: '§28.1' } },
};
for (const k of ['EF3-1-ONT-01', 'EF3-1-ONT-02', 'EF3-28.1-HYP-01']) if (!claimBy[k]) throw new Error('homeQA: missing ' + k);


// ------------------------------------------------------------ home (EF v4.0): verbatim pieces of the manuscript
const pick = (html, re, what) => { const m = re.exec(html); if (!m) throw new Error('home v4: not found: ' + what); return m[1]; };
const s1 = v4.section('1').html;
const v4home = {
  questions: [...pick(s1, /<ol>([\s\S]*?)<\/ol>/, 'three questions').matchAll(/<li><em>([\s\S]*?)<\/em>\s*([\s\S]*?)<\/li>/g)].map((m) => ({ q: m[1], a: m[2] })),
  layersLead: pick(s1, /(The edition is organised in five layers, each depending only on those above it, so that a change in physics or in information theory changes a bridge layer and never the core)/, 'layers'),
  noun: pick(s1, /(Form is the noun of the theory and interaction is its verb\.)/, 'noun'),
  restEntropy: pick(v4.section('3').subs[0].html, /<p>(Rest energy and entropy are therefore one object of the core[\s\S]*?)<\/p>/, 'rest energy'),
  attention: pick(v4.section('3').subs[1].html, /(Attention is therefore the gain of the perceptual channel, not a separate faculty and not a resource that is spent\.)/, 'attention'),
  aspects: pick(v4.section('3').subs[1].html, /(The aspects do not occur apart: a coupling without a record transmits nothing, and a channel with [\s\S]*? is no coupling\.)/, 'aspects'),
  a2: v4.axioms.find((a) => a.id === 'ax-a2'), a3: v4.axioms.find((a) => a.id === 'ax-a3'),
  pureMotion: pick(v4.section('6').subs[0].html, /<p>(Pure motion \([\s\S]*?)<\/p>/, 'pure motion'),
  conclusion: pick(v4.section('12').html, /<p>([\s\S]*?)<\/p>/, 'conclusion'),
};
if (v4home.questions.length !== 3) throw new Error('home v4: expected three questions');

// ------------------------------------------------------------ structured data (Schema.org), built once, no empty nodes
const ORCID = 'https://orcid.org/0009-0008-0372-166X';
const AUTHOR_ID = BASE + '/about/#person';
const LICENSE = 'https://creativecommons.org/licenses/by-nc-nd/4.0/';
const person = {
  '@type': 'Person', '@id': AUTHOR_ID, name: 'Elena Pavlova', givenName: 'Elena', familyName: 'Pavlova',
  jobTitle: 'Independent Researcher', description: 'Author of Emotional Field Theory (EF): EF v4.0, The Theory of Form, and EF Foundations v3.0.',
  address: { '@type': 'PostalAddress', addressLocality: 'Tashkent', addressCountry: 'UZ' },
  identifier: { '@type': 'PropertyValue', propertyID: 'ORCID', value: '0009-0008-0372-166X', url: ORCID },
  sameAs: [ORCID, 'https://www.linkedin.com/in/elena-pavlova-238922407', 'https://t.me/emotionalfield'],
  url: BASE + '/about/', knowsAbout: ['Emotional Field Theory', 'Information ontology', 'Field theory', 'Complex systems'],
};
const foundationsWork = {
  '@type': 'ScholarlyArticle', '@id': BASE + '/publications/foundations-v3/#work', name: RECORD.title, headline: RECORD.title,
  author: { '@id': AUTHOR_ID }, datePublished: RECORD.publication_date, version: RECORD.version,
  abstract: (RECORD.abstract_text.startsWith(RECORD.title) ? RECORD.abstract_text.slice(RECORD.title.length).trim() : RECORD.abstract_text).replace(/\s+([,.;:])/g, '$1'), keywords: RECORD.keywords.join(', '), inLanguage: 'en', genre: 'Preprint',
  identifier: [{ '@type': 'PropertyValue', propertyID: 'DOI', value: RECORD.doi, url: 'https://doi.org/' + RECORD.doi }],
  url: BASE + '/publications/foundations-v3/', sameAs: ['https://doi.org/' + RECORD.doi, 'https://zenodo.org/records/25114051'],
  isPartOf: { '@type': 'CreativeWorkSeries', name: 'EF Foundations', identifier: 'https://doi.org/' + RECORD.concept_doi },
  license: LICENSE, publisher: { '@type': 'Organization', name: 'Zenodo', url: 'https://zenodo.org/' },
  encoding: RECORD.files.filter((f) => f.lang).map((f) => ({ '@type': 'MediaObject', contentUrl: f.url, encodingFormat: 'application/pdf', inLanguage: f.lang })),
};
// EF v4.0: The Theory of Form, the current core (19.12.2026). Its abstract is taken from the LaTeX source.
const V4_URL = BASE + '/publications/theory-of-form/';
const coreWork = {
  '@type': 'ScholarlyArticle', '@id': V4_URL + '#work', name: RECORD_V4.title, headline: RECORD_V4.title, alternativeHeadline: RECORD_V4.subtitle,
  author: { '@id': AUTHOR_ID }, datePublished: RECORD_V4.publication_date, version: RECORD_V4.version,
  abstract: V4_ABSTRACT, keywords: v4.meta.keywords.join(', '), inLanguage: 'en', genre: 'Preprint',
  identifier: [{ '@type': 'PropertyValue', propertyID: 'DOI', value: RECORD_V4.doi, url: 'https://doi.org/' + RECORD_V4.doi }],
  url: V4_URL, sameAs: ['https://doi.org/' + RECORD_V4.doi, RECORD_V4.record_url],
  isPartOf: { '@type': 'CreativeWorkSeries', name: 'EF: The Theory of Form', identifier: 'https://doi.org/' + RECORD_V4.concept_doi },
  isBasedOn: [{ '@id': foundationsWork['@id'] }],
  license: LICENSE, publisher: { '@type': 'Organization', name: 'Zenodo', url: 'https://zenodo.org/' },
  encoding: [{ '@type': 'MediaObject', contentUrl: RECORD_V4.pdf, encodingFormat: 'application/pdf', inLanguage: 'en' }],
};
const citationMetaV4 = [
  ['citation_title', RECORD_V4.title],
  ['citation_author', RECORD_V4.creators[0].name],
  ['citation_author_institution', RECORD_V4.creators[0].affiliation],
  ['citation_author_orcid', 'https://orcid.org/' + RECORD_V4.creators[0].orcid],
  ['citation_publication_date', RECORD_V4.publication_date.replace(/-/g, '/')],
  ['citation_online_date', RECORD_V4.publication_date.replace(/-/g, '/')],
  ['citation_doi', RECORD_V4.doi],
  ['citation_publisher', RECORD_V4.publisher],
  ['citation_language', RECORD_V4.language],
  ['citation_keywords', v4.meta.keywords.join('; ')],
  ['citation_pdf_url', RECORD_V4.pdf],
  ['citation_abstract_html_url', V4_URL],
  ['citation_fulltext_html_url', BASE + '/theory/'],
  ['DC.title', RECORD_V4.title],
  ['DC.creator', RECORD_V4.creators[0].name],
  ['DC.date', RECORD_V4.publication_date],
  ['DC.identifier', 'https://doi.org/' + RECORD_V4.doi],
  ['DC.type', 'Text.Preprint'],
  ['DC.rights', RECORD_V4.license + ' ' + RECORD_V4.license_url],
  ['DC.publisher', RECORD_V4.publisher],
];
const website = {
  '@type': 'WebSite', '@id': BASE + '/#website', url: BASE + '/', name: 'Emotional Field Theory', alternateName: 'EF',
  inLanguage: 'en', author: { '@id': AUTHOR_ID }, publisher: { '@id': AUTHOR_ID }, about: { '@id': coreWork['@id'] },
};
const abstractBody = RECORD.abstract_text.startsWith(RECORD.title) ? RECORD.abstract_text.slice(RECORD.title.length).trim() : RECORD.abstract_text;
const pdfEn = RECORD.files.find((f) => f.lang === 'en'), pdfRu = RECORD.files.find((f) => f.lang === 'ru');
// Highwire Press / Google Scholar tags; the Zenodo DOI stays the primary identifier.
const citationMeta = [
  ['citation_title', RECORD.title],
  ...RECORD.creators.map((c) => ['citation_author', c.name]),
  ['citation_author_institution', RECORD.creators[0].affiliation],
  ['citation_author_orcid', 'https://orcid.org/' + RECORD.creators[0].orcid],
  ['citation_publication_date', RECORD.publication_date.replace(/-/g, '/')],
  ['citation_online_date', RECORD.publication_date.replace(/-/g, '/')],
  ['citation_doi', RECORD.doi],
  ['citation_publisher', RECORD.publisher],
  ['citation_language', RECORD.language],
  ['citation_keywords', RECORD.keywords.join('; ')],
  ['citation_pdf_url', pdfEn.url],
  ['citation_abstract_html_url', BASE + '/publications/foundations-v3/'],
  ['DC.title', RECORD.title],
  ['DC.creator', RECORD.creators[0].name],
  ['DC.date', RECORD.publication_date],
  ['DC.identifier', 'https://doi.org/' + RECORD.doi],
  ['DC.type', 'Text.Preprint'],
  ['DC.rights', RECORD.license + ' ' + RECORD.license_url],
  ['DC.publisher', RECORD.publisher],
];
const ld = { abstractV4: V4_ABSTRACT, person, foundationsWork, coreWork, citationMetaV4, website, authorId: AUTHOR_ID, license: LICENSE, citationMeta, abstractBody, pdfEn, pdfRu };

// ------------------------------------------------------------ export
export function siteData() {
  const preview = process.env.EF_PREVIEW === '1';
  const mode = CONFIG.modes[preview ? 'preview' : 'production'];
  const analytics = mode.analytics && CONFIG.analytics.provider && CONFIG.analytics.endpoint ? { provider: CONFIG.analytics.provider, endpoint: CONFIG.analytics.endpoint, script: CONFIG.analytics.script, events: CONFIG.analytics.events } : null;
  const searchConsole = !preview && CONFIG.search_console ? CONFIG.search_console.verification : null;
  return {
    preview, mode, analytics, searchConsole, privacyAnalytics: CONFIG.analytics.provider, multilingual: LANGS.length > 1, base: BASE, langs: LANGS, doi: DOI_V3, conceptDoi: DOI_CONCEPT, today: '2026-12-19',
    orcid: 'https://orcid.org/0009-0008-0372-166X', tg: 'https://t.me/emotionalfield',
    linkedin: 'https://www.linkedin.com/in/elena-pavlova-238922407', email: 'emotionalfield.lab@gmail.com',
    v4, v4home, v4record: RECORD_V4, v4results: RESULTS_V4, v4doi: RECORD_V4.doi, v4conceptDoi: RECORD_V4.concept_doi, v4pdf: RECORD_V4.pdf,
    pdf: { en: `https://zenodo.org/records/25114051/files/EF_Foundations_v3_0_EN.pdf`, ru: `https://zenodo.org/records/25114051/files/EF_Foundations_v3_0_RU.pdf` },
    s: S, record: RECORD, ld, canon, canonList: Object.keys(canon).flatMap((key) => LANGS.map((lang) => ({ key, lang }))), concepts, conceptGroups, conceptPages, arch, pubs, publicRegister, mathStats: { get count() { return mathStats.count + mathStatsV4.count; }, get errors() { return mathStats.errors + mathStatsV4.errors; } }, homeQA,
  };
}
