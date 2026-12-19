# emotionalfield.org · EF v4.0: The Theory of Form (Eleventy) · 2.0.0

One production build system (Eleventy 3, Nunjucks). The earlier Python builder (preview 0.5) is kept only as a historical preview tool and is not used for production.

## Layout

| Folder | What it holds | Who edits it |
|---|---|---|
| `config/site.json` | The single approved configuration: base URL, interface languages (English only), production and preview modes, analytics | Author / site |
| `content/core-v4/` | EF v4.0: The Theory of Form, the current core (19.12.2026): the published LaTeX source verbatim, `record.json` (Zenodo record data) and `code/` (protocol, code and results of the data test). Read only. The PDF prevails. | Never edited here |
| `content/pack/` | EF Canonical Knowledge Pack v3.0 r3 (previous edition, still published), verbatim. Read only. | Never edited here |
| `content/publications.json` | Snapshot of EF Master System / PUBLICATION_REGISTER | Export from Master System |
| `content/strings.json` | Interface and authored text, EN and RU side by side | Author |
| `content/concepts-extra.json` | Permanent URL slugs for §27 and §28 concepts without a Latin name | Site |
| `lib/ef-v4.js` | Reads the v4.0 LaTeX source: sections, theorems and equations numbered as in the PDF, numeric citations, tables, laws, axioms, predictions; KaTeX at build time. Fails the build on any unknown command, label or citation | Site |
| `lib/ef-core.js` | Data layer: splits canon by section, renders Markdown, KaTeX (at build time), citations, statuses; builds concepts, groups, claims | Site |
| `src/*.njk`, `src/_includes/` | Templates (pages and layout) | Site |
| `src/assets/` | Styles, local DM Sans (variable, optical sizes) and DM Mono fonts (OFL), the author's SVG mark `ef-mark-white.svg`, favicon, OG image, `site.js` (glossary search, copy link and citation), `analytics.js` (off until configured) | Site |
| `.github/workflows/deploy.yml` | Production deployment to GitHub Pages, manual trigger only | Site |
| `static/CNAME` | Custom domain, production only | Site |
| `scripts/check.mjs` | Post-build checks | Site |

## Build

Requirements: Node 20 or later.

```
npm ci                    # exact versions from package-lock.json
npm run build             # production: _site/ (clean URLs, robots Allow + sitemap, CNAME)
npm run check             # links, anchors, glossary completeness, placeholders, long dashes, noindex, robots, sitemap
npm run build:preview     # closed preview: _preview/ (relative index.html links, noindex, robots Disallow, banner)
npm run check:preview
```

The build is deterministic: the same inputs give the same output (no build dates; lastmod is the edition date).

## Language

The interface is in English only (author decision, 12.12.2026). Russian scientific publications (the Russian PDF of EF Foundations v3.0 and the historical works) stay in the library. Russian interface strings are kept in `content/strings.json`; adding `"ru"` to `languages` in `config/site.json` would generate `/ru/` again with hreflang.

## Modes

| | production (`npm run build`) | preview (`npm run build:preview`) |
|---|---|---|
| Output | `_site/` | `_preview/` |
| robots.txt | `Allow: /` + Sitemap | `Disallow: /` |
| Meta robots | none (indexable) | `noindex, nofollow` on every page |
| CNAME | yes | no |
| Links | clean absolute | relative `index.html` (works from a file or a private host) |
| Analytics | if configured | never |

robots.txt and noindex only ask crawlers not to index. The preview is private because of where it is hosted (a private Claude artifact or a password-protected host). It is never deployed to the public GitHub Pages site.

## Analytics: GoatCounter (hosted, private dashboard)

`config/site.json` → `analytics.provider` is `goatcounter`; `analytics.endpoint` is `null` until the account exists, and while it is `null` no analytics code is in the build. Preview builds never include analytics.

1. Create the account at goatcounter.com (site code, e.g. `emotionalfield`), keep the dashboard private (default).
2. Set `"endpoint": "https://<code>.goatcounter.com/count"`, rebuild, deploy.
3. Exclude your own visits: open `https://emotionalfield.org/#toggle-goatcounter` once in each of your browsers.
4. In GoatCounter settings: do not collect sessions beyond the default, do not make the dashboard public.

Measured, cookieless, no personal data, Do Not Track respected. Event paths always contain the page:
`read_25|50|75|100 <page>`, `publication_click <page> → doi.org/...|zenodo.org/...|ssrn.com/...`,
`contact_click <page> → t.me|linkedin.com|orcid.org|email`, `glossary_search /concepts/ → with-results|no-results`
(never the search text), `copy_link <page>`, `copy_citation <page>`. The disclosure is on `/privacy/` (footer link).
Analytics is not a launch blocker: the site can go live with `endpoint: null`.

## Google Search Console

Preferred: a Domain property for `emotionalfield.org`, verified by the DNS TXT record that Search Console shows, added at the registrar (Spaceship). This needs no site change. Alternative: URL-prefix property with the HTML tag: put the token into `config/site.json` → `search_console.verification`, rebuild; the tag `google-site-verification` appears on the production home page only. After launch: Sitemaps → submit `https://emotionalfield.org/sitemap.xml`; URL inspection for `/` and `/publications/foundations-v3/`.

## Scholarly metadata

`/publications/foundations-v3/` is the landing page of the Zenodo record (data: `content/foundations-v3-record.json`, a snapshot of the Zenodo API; the abstract is the exact author abstract). It carries `citation_*` (Google Scholar) and Dublin Core tags and the ScholarlyArticle node. The Zenodo DOI stays the primary identifier; the page does not claim a new publication or peer review. Schema.org: one Person node (`/about/#person`, ORCID) referenced by the WebSite, ProfilePage (`mainEntity`), the ScholarlyArticle and the glossary terms. `npm run check` fails on null JSON-LD values and unresolved `@id` references.

## Pages (2.0.0, 19.12.2026)

| URL | Source |
|---|---|
| `/` | EF v4.0, verbatim pieces (§1, A2, A3, §3.1, §3.2, §5, §9, §11) plus short marked summaries of the five layers |
| `/theory/` | Full text of EF v4.0 from the LaTeX source |
| `/laws/` | L1 to L14 (§5) with Latin names (Appendix A) |
| `/predictions/` | P1 to P7, claim ledger (§9), first data test (§7.2), limitations (§11) |
| `/glossary/` | Primitives, axioms, definitions (§2), levels of the inner side (§3.2), Latin glossary (Appendix A) |
| `/publications/theory-of-form/` | Landing page of Zenodo record 25416076 with Google Scholar and Dublin Core tags |
| `/foundations/`, `/principles/`, `/research/`, `/concepts/…`, `/history/`, `/applications/`, `/publications/foundations-v3/` | EF Foundations v3.0, unchanged URLs, marked as the earlier edition with a link to v4.0 |

## Updating the site

All changes go through the source, never through the generated HTML:
1. Science: the current core is `content/core-v4/` (replace the .tex with a new published release, never edit it by hand); `content/pack/` stays the v3.0 edition.
2. Publications: export PUBLICATION_REGISTER from EF Master System into `content/publications.json`.
3. Interface text: `content/strings.json`. Settings: `config/site.json`.
4. `npm ci && npm run build && npm run check`, then the preview, author approval, deploy.

## URLs

`/`, `/foundations/`, `/principles/`, `/research/`, `/publications/`, `/applications/`, `/tools/`, `/about/`, `/concepts/` (Glossary), `/concepts/<slug>/`, `/history/`. Old homepage anchors (`#theory`, `#framework`, `#applications`, `#research`) are redirected by a small script on the English home page.

## Concept pages

Every glossary term (75: §8 plus §27 and §28) has a permanent page. The glossary is in the main navigation, has a search (Latin, English, section, group, definition, status; `/` focuses it; `?q=` links to a search), and each concept page offers copy link and copy citation. Order of disclosure: name, glossary definition (verbatim), status, section, DOI; then closed blocks: scientific definition (ONT, DEF statements), mathematical foundations (T, MA, CE), hypotheses and limits (HYP, OQ, SL, FACT), related concepts (same glossary group), practical applications (the canon has none; derived explanations would be labelled separately). Statements are taken verbatim from EF_CLAIMS_REGISTER.json; each keeps its own status. The status of a term is the glossary status.

## Launch (only after author approval)

1. In the existing repository (no second repository): create the backup tag `pre-v3-launch` on the current live commit and the branch `site-v3`; commit the contents of this source there.
2. GitHub Pages source = GitHub Actions; run the workflow `deploy.yml` manually (`npm ci`, build, check, deploy). Custom domain stays `emotionalfield.org` (CNAME is in the build).
3. Verify on the live domain: `/`, `/publications/foundations-v3/`, a concept page, glossary search, copy buttons, both PDF links, robots.txt (Allow + Sitemap), sitemap.xml, canonical, 404, old anchors (`/#theory` etc.), assets (fonts, CSS, favicon), no `noindex`.
4. Search Console: verify, submit the sitemap. Indexing is not promised before it is checked.
5. Rollback: re-deploy the tag `pre-v3-launch` (Actions → run on the tag), or restore commit 53050ae / EF_Site_Backup_2026-12-07.zip. The release archives carry `MANIFEST.sha256` so the deployed files can be compared byte by byte.

Validator exceptions are recorded in `docs/VALIDATION_EXCEPTIONS.md`.
