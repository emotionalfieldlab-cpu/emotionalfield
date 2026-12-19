// EF v4.0: The Theory of Form. Reads the published LaTeX source (content/core-v4/, verbatim, read only)
// and returns the document as structured HTML for the site. The text is never edited here: it is parsed,
// numbered as in the PDF (theorems and equations by section, citations numeric in bibliography order)
// and rendered with KaTeX at build time.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import katex from 'katex';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'content', 'core-v4');
const SRC = fs.readFileSync(path.join(DIR, 'EF_v4_0_Core_Theory_of_Form.tex'), 'utf8');
export const RECORD_V4 = JSON.parse(fs.readFileSync(path.join(DIR, 'record.json'), 'utf8'));
export const RESULTS_V4 = JSON.parse(fs.readFileSync(path.join(DIR, 'code', 'results.json'), 'utf8'));

export const mathStatsV4 = { count: 0, errors: 0 };
const MACROS = { '\\Ist': '\\mathcal{I}', '\\Kch': '\\mathcal{K}' };
function tex(t, display) {
  mathStatsV4.count++;
  const o = { displayMode: display, throwOnError: true, strict: 'ignore', output: 'html', macros: { ...MACROS } };
  try { return katex.renderToString(t, o); } catch (e) { mathStatsV4.errors++; console.error('KaTeX v4:', t, e.message); return katex.renderToString(t, { ...o, throwOnError: false }); }
}

// ------------------------------------------------------------ helpers
const stripComments = (s) => s.split('\n').map((l) => l.replace(/(^|[^\\])%.*$/, '$1')).join('\n');
function group(s, i) { // s[i] === '{' → [content, indexAfter]
  let d = 0;
  for (let j = i; j < s.length; j++) {
    if (s[j] === '\\') { j++; continue; }
    if (s[j] === '{') d++;
    else if (s[j] === '}' && --d === 0) return [s.slice(i + 1, j), j + 1];
  }
  throw new Error('unbalanced braces at ' + s.slice(i, i + 60));
}
const cmdArg = (s, name) => { const i = s.indexOf('\\' + name + '{'); return i < 0 ? '' : group(s, i + name.length + 1)[0]; };
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const body0 = stripComments(SRC);
const DOC = body0.slice(body0.indexOf('\\begin{document}') + 16, body0.indexOf('\\end{document}'));

// ------------------------------------------------------------ bibliography (numeric, order of \bibitem)
const BIB = [];
{
  const b = DOC.slice(DOC.indexOf('\\begin{thebibliography}'), DOC.indexOf('\\end{thebibliography}'));
  for (const m of b.matchAll(/\\bibitem\{([^}]+)\}\s*([\s\S]*?)(?=\\bibitem|$)/g)) BIB.push({ key: m[1], src: m[2].trim() });
}
const BIBN = Object.fromEntries(BIB.map((b, i) => [b.key, i + 1]));
function citeNums(keys) {
  const n = keys.map((k) => { if (!BIBN[k]) throw new Error('unknown citation ' + k); return BIBN[k]; }).sort((a, b) => a - b);
  const parts = []; // natbib sort&compress
  for (let i = 0; i < n.length;) {
    let j = i; while (j + 1 < n.length && n[j + 1] === n[j] + 1) j++;
    const a = `<a href="/theory/#ref-${n[i]}">${n[i]}</a>`, z = `<a href="/theory/#ref-${n[j]}">${n[j]}</a>`;
    parts.push(j - i >= 2 ? `${a}–${z}` : j === i ? a : `${a}, ${z}`); i = j + 1;
  }
  return `<span class="cite">[${parts.join(', ')}]</span>`;
}

// ------------------------------------------------------------ labels (filled while numbering, resolved at the end)
const LABELS = {}; // label → { num, id }
const REF = (k, paren) => `\u0001${paren ? 'E' : 'R'}${k}\u0002`;
const resolveRefs = (h) => h.replace(/\u0001([ER])([^\u0002]+)\u0002/g, (_, t, k) => {
  const l = LABELS[k]; if (!l) throw new Error('unresolved \\ref ' + k);
  return `<a href="/theory/#${l.id}">${t === 'E' ? '(' + l.num + ')' : l.num}</a>`;
});

// ------------------------------------------------------------ inline LaTeX → HTML
export function inline(s) {
  const math = [];
  let t = s.replace(/\$([^$]+)\$/g, (_, m) => { math.push(m); return `\u0003${math.length - 1}\u0004`; });
  const cmd1 = { emph: (x) => `<em>${x}</em>`, textbf: (x) => `<b>${x}</b>`, textit: (x) => `<em>${x}</em>` };
  let out = ''; let i = 0;
  while (i < t.length) {
    const c = t[i];
    if (c === '\\') {
      const m = /^\\([a-zA-Z]+|.)/.exec(t.slice(i)); const name = m[1]; i += m[0].length;
      if (cmd1[name]) { const [a, j] = group(t, i); out += cmd1[name](inline(restoreMath(a, math))); i = j; }
      else if (name === 'cite') { const [a, j] = group(t, i); out += citeNums(a.split(',').map((x) => x.trim())); i = j; }
      else if (name === 'ref' || name === 'eqref') { const [a, j] = group(t, i); out += REF(a, name === 'eqref'); i = j; }
      else if (name === 'label') { const [, j] = group(t, i); i = j; }
      else if (name === 'href') { const [u, j] = group(t, i); const [x, k] = group(t, j); out += `<a href="${u}">${inline(restoreMath(x, math))}</a>`; i = k; }
      else if (name === 'doi') { const [d, j] = group(t, i); const dd = d.replace(/\\_/g, '_'); out += `DOI: <a href="https://doi.org/${dd}">${esc(dd)}</a>`; i = j; }
      else if (name === 'textperiodcentered') { out += '·'; if (t[i] === '\\' && t[i + 1] === ' ') i += 2; }
      else if (name === '"') { const ch = t[i] === '{' ? group(t, i) : [t[i], i + 1]; out += ({ a: 'ä', o: 'ö', u: 'ü', A: 'Ä', O: 'Ö', U: 'Ü' })[ch[0]] || ch[0]; i = ch[1]; }
      else if (name === ' ' || name === ',') out += name === ',' ? '\u2009' : ' ';
      else if (name === '_' || name === '%' || name === '&' || name === '#') out += name;
      else if (name === 'item') out += '';
      else throw new Error('unknown inline command \\' + name);
    } else if (c === '~') { out += '\u00a0'; i++; }
    else if (t.startsWith('---', i)) throw new Error('em dash in source');
    else if (t.startsWith('--', i)) { out += '–'; i += 2; }
    else if (t.startsWith('``', i)) { out += '“'; i += 2; }
    else if (t.startsWith("''", i)) { out += '”'; i += 2; }
    else if (c === '{' || c === '}') i++;
    else if (c === '<') { out += '&lt;'; i++; }
    else if (c === '>') { out += '&gt;'; i++; }
    else if (c === '&') { out += '&amp;'; i++; }
    else { out += c; i++; }
  }
  return out.replace(/\u0003(\d+)\u0004/g, (_, k) => tex(math[+k], false)).replace(/\s+/g, ' ').trim();
}
const restoreMath = (s, math) => s.replace(/\u0003(\d+)\u0004/g, (_, k) => '$' + math[+k] + '$');

// ------------------------------------------------------------ document walk
const KIND = { assumption: 'Assumption', definition: 'Definition', theorem: 'Theorem', proposition: 'Proposition', corollary: 'Corollary', lemma: 'Lemma', remark: 'Remark', example: 'Example' };
let secNum = 0, subNum = 0, thmNum = 0, eqNum = 0, appendix = false;
const secLabel = () => (appendix ? String.fromCharCode(64 + secNum) : String(secNum));
const sections = []; let cur = null; let curSub = null;
const laws = []; const axioms = []; const tables = {}; const theorems = [];
const push = (h) => { (curSub || cur).html.push(h); };
const slug = (s) => s.toLowerCase().replace(/′/g, 'p').replace(/″/g, 'pp').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function table(src, caption) {
  const env = /\\begin\{(tabularx|tabular)\}/.exec(src)[1];
  let inner = src.slice(src.indexOf('\\begin{' + env + '}') + env.length + 8, src.indexOf('\\end{' + env + '}'));
  if (env === 'tabularx') inner = inner.slice(group(inner, inner.indexOf('{'))[1]); // width
  inner = inner.slice(group(inner, inner.indexOf('{'))[1]); // column spec
  const [head, rest] = inner.split('\\midrule');
  const rows = (x) => x.replace(/\\(top|bottom)rule/g, '').split('\\\\').map((r) => r.trim()).filter(Boolean)
    .map((r) => r.replace(/\\raggedright/g, '').split(/(?<!\\)&/).map((c) => inline(c.trim())));
  const H = rows(head)[0]; const B = rows(rest);
  const html = `<div class="tw"><table><thead><tr>${H.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${B.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  return { head: H, rows: B, html };
}

function equation(src) {
  eqNum++; const num = `${secLabel()}.${eqNum}`; const id = `eq-${num.replace('.', '-')}`;
  const lab = /\\label\{([^}]+)\}/.exec(src); if (lab) LABELS[lab[1]] = { num, id };
  return `<div class="dm eq" id="${id}">${tex(src.replace(/\\label\{[^}]+\}/g, '').trim(), true)}<span class="eqn">(${num})</span></div>`;
}

function blocks(src) { // paragraph-level content inside a section: returns html
  const out = [];
  const re = /\\begin\{(\w+)\}(\[[^\]]*\])?|\\paragraph\{|\n\s*\n/g;
  let pos = 0; let para = '';
  const flush = () => { const p = para.trim(); if (p) out.push(`<p>${inline(p)}</p>`); para = ''; };
  let m;
  while ((m = re.exec(src))) {
    para += src.slice(pos, m.index); pos = re.lastIndex;
    if (m[0].startsWith('\\paragraph')) {
      flush();
      const [title, j] = group(src, m.index + 10);
      // a paragraph runs to the next \paragraph, theorem-like environment or table; equations and text stay inside it
      const endRe = /\\paragraph\{|\\begin\{(assumption|definition|theorem|proposition|corollary|center)\}/g; endRe.lastIndex = j; const e = endRe.exec(src);
      const end = e ? e.index : src.length;
      const text = src.slice(j, end).trim();
      const cut = /\n\s*\n|\\begin\{/.exec(text); const lead = cut ? text.slice(0, cut.index) : text; const rest = cut ? text.slice(cut.index) : '';
      const law = /^L(\d+)\. (.+)$/.exec(title);
      const id = law ? `l${law[1]}` : null;
      const leadHtml = inline(lead); const restHtml = rest ? blocks(rest) : '';
      out.push(`<div class="para${law ? ' law' : ''}"${id ? ` id="${id}"` : ''}><p><b class="pt">${inline(title)}</b> ${leadHtml}</p>${restHtml}</div>`);
      if (law) laws.push({ n: +law[1], id, name: inline(law[2]), html: `<p>${leadHtml}</p>${restHtml}` });
      pos = end; re.lastIndex = end; continue;
    }
    if (m[0].trim() === '') { flush(); continue; }
    const env = m[1]; const opt = m[2] ? m[2].slice(1, -1) : null;
    const endTag = `\\end{${env}}`; const e = src.indexOf(endTag, pos);
    // nested same-name environments do not occur in this document
    const inner = src.slice(pos, e); pos = e + endTag.length; re.lastIndex = pos;
    if (env === 'equation') { flush(); out.push(equation(inner)); continue; }
    flush();
    if (KIND[env]) {
      thmNum++; const num = `${secLabel()}.${thmNum}`;
      const lab = /^\s*\\label\{([^}]+)\}/.exec(inner);
      const ax = env === 'assumption' && opt ? /^(A\d(?:\$'+\$)?)/.exec(opt) : null;
      const id = ax ? 'ax-' + slug(ax[1].replace("$''$", '″').replace("$'$", '′')) : `thm-${num.replace('.', '-')}`;
      if (lab) LABELS[lab[1]] = { num, id };
      const optHtml = opt ? inline(opt) : '';
      const bodyHtml = blocks(inner.replace(/^\s*\\label\{[^}]+\}/, ''));
      const h = `<div class="thm thm-${env}" id="${id}"><p class="thm-h"><b>${KIND[env]} ${num}</b>${opt ? ` <span>(${optHtml})</span>` : ''}</p>${bodyHtml}</div>`;
      out.push(h);
      if (env === 'assumption') axioms.push({ id, num, name: optHtml, html: bodyHtml });
      theorems.push({ env, id, num, name: optHtml, html: bodyHtml });
    } else if (env === 'proof') {
      out.push(`<div class="proof"><p class="thm-h"><em>Proof.</em></p>${blocks(inner)}<span class="qed" aria-hidden="true">∎</span></div>`);
    } else if (env === 'enumerate' || env === 'itemize') {
      const items = inner.split('\\item').slice(1).map((x) => `<li>${inline(x.trim())}</li>`).join('');
      out.push(env === 'enumerate' ? `<ol>${items}</ol>` : `<ul>${items}</ul>`);
    } else if (env === 'center') {
      const t = table(inner); out.push(t.html);
      const key = `${secLabel()}${curSub ? '.' + subNum : ''}#${Object.keys(tables).filter((k) => k.startsWith(`${secLabel()}${curSub ? '.' + subNum : ''}#`)).length + 1}`;
      tables[key] = t;
    } else throw new Error('unknown environment ' + env);
  }
  para += src.slice(pos); flush();
  return out.join('\n');
}

// abstract and front matter
const abstractTex = DOC.slice(DOC.indexOf('\\begin{abstract}') + 16, DOC.indexOf('\\end{abstract}'));
const abstract = inline(abstractTex);
export const abstractText = abstractTex.replace(/\$([A-Za-z])\$/g, '$1').replace(/--/g, '–').replace(/\s+/g, ' ').trim();
if (/[\\$]/.test(abstractText)) throw new Error('abstract plain text still has TeX');
const meta = {
  title: inline(cmdArg(SRC, 'title')), subtitle: inline(cmdArg(SRC, 'EFsubtitle')), doctype: cmdArg(SRC, 'EFdoctype'),
  version: cmdArg(SRC, 'EFversion'), date: cmdArg(SRC, 'EFdate'), affiliation: inline(cmdArg(SRC, 'EFaffiliation')),
  compatible: inline(cmdArg(SRC, 'EFcompatible')), doi: cmdArg(SRC, 'EFdoi'), related: inline(cmdArg(SRC, 'EFrelated')),
  keywords: cmdArg(SRC, 'EFkeywords').split(';').map((k) => k.trim()),
};

// sections
const main = DOC.slice(DOC.indexOf('\\EFkeywordline') + 14, DOC.indexOf('\\begin{thebibliography}'));
const headRe = /\\(section\*?|subsection|appendix)(\{)?/g;
const heads = []; let hm;
while ((hm = headRe.exec(main))) {
  if (hm[1] === 'appendix') { heads.push({ type: 'appendix', at: hm.index, end: hm.index + 9 }); continue; }
  const [title, j] = group(main, hm.index + hm[1].length + 1);
  let end = j; const lab = /^\\label\{([^}]+)\}/.exec(main.slice(j)); if (lab) end += lab[0].length;
  heads.push({ type: hm[1], title, label: lab ? lab[1] : null, at: hm.index, end });
}
heads.forEach((h, k) => {
  const content = main.slice(h.end, k + 1 < heads.length ? heads[k + 1].at : main.length);
  if (h.type === 'appendix') { appendix = true; secNum = 0; return; }
  if (h.type === 'subsection') {
    subNum++; const num = `${secLabel()}.${subNum}`; const id = 's' + num.replace('.', '-').toLowerCase();
    curSub = { num, id, title: inline(h.title), html: [] }; cur.subs.push(curSub);
    if (h.label) LABELS[h.label] = { num, id };
  } else {
    const starred = h.type === 'section*';
    if (!starred) { secNum++; subNum = 0; thmNum = 0; eqNum = 0; }
    const num = starred ? null : secLabel(); const id = starred ? slug(h.title) : 's' + num.toLowerCase();
    cur = { num, id, title: inline(h.title), html: [], subs: [], appendix }; curSub = null; sections.push(cur);
    if (h.label) LABELS[h.label] = { num, id };
  }
  push(blocks(content));
});

const references = BIB.map((b, i) => ({ n: i + 1, key: b.key, html: inline(b.src) }));

// finalize: resolve \ref and join
for (const s of sections) {
  s.html = resolveRefs(s.html.join('\n'));
  for (const u of s.subs) u.html = resolveRefs(u.html.join('\n'));
}
for (const l of laws) l.html = resolveRefs(l.html);
for (const a of axioms) a.html = resolveRefs(a.html);
for (const t of theorems) t.html = resolveRefs(t.html);
for (const k in tables) tables[k] = { ...tables[k], rows: tables[k].rows.map((r) => r.map(resolveRefs)), html: resolveRefs(tables[k].html) };

// ------------------------------------------------------------ named views used by the pages
const bySec = (n) => sections.find((s) => s.num === n);
const T = (k) => { if (!tables[k]) throw new Error('table ' + k + ' not found; have ' + Object.keys(tables).join(' ')); return tables[k]; };
const latin = T('A#1');
const LAT_LAWS = [];
for (const r of latin.rows.filter((r) => /^L\d/.test(r[0]))) {
  const names = r[1].replace(/<\/?em>/g, '').split(';').map((x) => x.trim());
  const glosses = r[2].replace(/<\/?em>/g, '').split(';').map((x) => x.trim());
  names.forEach((n, i) => LAT_LAWS.push({ latin: n, gloss: glosses[i] }));
}
if (LAT_LAWS.length !== laws.length) throw new Error(`Latin names ${LAT_LAWS.length} vs laws ${laws.length}`);
laws.forEach((l, i) => Object.assign(l, LAT_LAWS[i]));

const predictionsT = T('9#2');
const predictions = predictionsT.rows.map((r) => ({ id: r[0].toLowerCase(), n: r[0], prediction: r[1], test: r[2], refuted: r[3] }));

export const v4 = {
  meta, abstract, sections, references, laws, axioms, theorems, predictions,
  toc: sections.map((s) => ({ id: s.id, num: s.num, title: s.title, appendix: s.appendix })),
  primitives: T('2.1#1'), definitions: T('2.3#1'), levels: T('3.2#1'), regimeCases: T('4#1'),
  physMap: T('6.1#1'), physChannels: T('6.2#1'), dataTest: T('7.2#1'), canonical: T('8#1'),
  claims: T('9#1'), predictionsTable: predictionsT, latin,
  section: bySec, labels: LABELS,
  counts: { axioms: axioms.length, definitions: T('2.3#1').rows.length, laws: laws.length, predictions: predictions.length, primitives: T('2.1#1').rows.length },
};
