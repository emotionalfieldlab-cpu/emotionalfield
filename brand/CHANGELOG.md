# Changelog

## 2.0.0-rc.1 · 12.12.2026
First release candidate of EF Brand System 2.0, for the author's strategic approval and ChatGPT's independent audit.
- Tokens (DTCG JSON) with generated CSS/JS/JSON and automatic WCAG contrast check (all pairs pass).
- Mark variants from the live site (∂ in ink, ρ in EF Blue), favicon, avatars, rules.
- Card engine (SVG, automatic headline fitting, character placement by anchor), 10 formats, exports PNG/WebP/SVG/PDF/HTML; editor; CLI; QA matrix (77 scenarios, 0 failures; 10/10 unit tests).
- Character catalog S01 (12 subjects, prototype files cut from EF_Character_Sheet_01) and selection by meaning with asset requests.
- Brand Book 2.0 (20 chapters, HTML + PDF) and application gallery.

## 2.0.0-rc.2 · 12.12.2026
- Author decision: Bold Editorial; the approved cover *Find a way.* is the master reference.
- Palette: Off White #F5F3EF, Acid Lime #D4FF00, Electric Cyan #00E5EF (single values everywhere); new expressive Acid Mint #65FFBA, Violet #A78BFA, Electric Orange #FF7833; three new grounds; full contrast matrix in tokens and CONTRAST.md; character/ground ΔE rule and catalogue compatibility updated.
- Type: display and headings DM Sans 700; body 400; eyebrow DM Mono 500; weight 200 retired.
- New viz/: scientific & data visualization grammar, validated data palettes (Graphite and Paper), eight computed figures with hover and CSV export.
- Editions: series template from the master cover (cli/examples/editions-series.json), authorship rule enforced by the engine, byline and mark protected from character overlap.
- Website: Bold Editorial layer and Explore EF tiles on branch claude/project-thread-kgtibn (private preview, not deployed).

## 2.0.0-rc.3 · 12.12.2026
- Graphic Language RC3b locked as the art standard (author's approval): visual standard sheet, seven rules as a proportional grammar, three modes (Editorial, Scientific Figures, Interactive), exports SVG/PDF/PNG/HTML with data, independent verification 37/37 (graphics/).
- Production gate: in production every validation error blocks export (unknown IDs, unapproved assets, forbidden combinations, rejected and non-canonical terms); drafts are prefixed DRAFT_. "Alternativa" removed from the catalogue; "What else?" stays a headline without a Latin label.
- EF Editions spine system (editions/spines.html): shelf-aligned number, rule, title, author and mark; width from page count.
- Website RC3 private preview: Editions 01 hero, Explore EF routes with real materials only, Editions shelf, status chips, Tools in navigation, mobile layout. Not deployed.
- Brand book print edition (book/edition.html, dist/EF_Brand_Book_RC3.pdf): 46 fixed A4-landscape pages, 7 parts, 23 chapters, contents with links, running heads, page numbers, PDF bookmarks. Graphic Language, figures, spines and site integrated. Character style lock corrected: six expressive fills, full range of expressions.
- viz/ (RC2 visualization gallery) is superseded by graphics/ for every new figure.
- Character Library v1 rc2 (24): BLOCKED, archive not readable from the workspace.

## 2.0.0 · 12.12.2026 · Final Production Lock
- One export policy for every interface: `prepareExport()` used by the editor and the CLI; the editor blocks production export on any error, drafts are `DRAFT_` with `EF-DRAFT` metadata; SHA-256 of characters checked in the browser too. Browser test `tests/editor-gate.browser.mjs` 14/14.
- ∂ρ mark on by default on product and communication cards; `mark-required` blocks production; `gumroad-thumb` exempt.
- Semantic check for manual character choice (`semantic-mismatch`); recorded override only. Brand book p.36 fixed (Find a way. now uses EF-CHR-S01-01).
- Character masters: `masters.digital` / `masters.print` in the catalogue and schema; `print-master-missing`, `asset-resolution`, `digital-format-unchecked` checks.
- Scientific Figures restyled inside RC3b: EF data palette (validated for CVD and contrast), EF micro label, title and rule. Oscillator settling labelled in periods t / T₀ (book pp. 20, 26).
- Spines: width from printer's specification (factor for mock-ups only); 4.2 mm mark exception with measured stroke 0.36–0.42 mm.
- Website: full production build, 87 pages in one system; links, canonical, sitemap, robots checked; no `noindex` in production; 0 overflow and 0 JS errors at 1440 and 390 px.
- Brand book: `dist/EF_Brand_Book_2.0_FINAL.pdf`.
- Character Library v1 rc2 (24): still BLOCKED, archive not readable from the production workspace.

## 2.0.1 · 12.12.2026 · Character library and site publication
- Author approved the 2.0 FINAL visual standard; no further redesign.
- EF Character Library v1.0-rc2 integrated: 24 characters, library ID Cnn ↔ EF-CHR-S01-nn, headlines, concepts and tags from the manifest kept; archive stored byte-for-byte (`characters/library/v1_rc2/`, SHA-256 verified); C13–C24 working files are lossless crops of the 512 px canvas (no resampling, no upscaling). Reproducible: `characters/library/integrate_v1_rc2.py`.
- Five production slots per character (model_sheet, vector, digital, print, animation) with link, file, revision and status, plus `readiness`. S01-01 Lime Cat: model sheet, vector and animation in progress at ChatGPT.
- Staged replacement: the engine draws `masters.digital` (`activeAsset()`); `cli/char_master.py` registers an original (checks: PNG with alpha, never smaller, ≥ 2048 px and `--by` to approve, SVG without raster or text; approved vector approves print). Book, templates, editor and generators need no change. Tests `tests/characters.test.mjs`.
- Brand book §12: 24 characters with readiness; compatibility table for 24.
- Website: every tab follows the home grammar (rule under the headline, Explore EF route cards at the end of each page, Tools and the canon record as colour cards). 87 pages checked at 1440 and 390 px. Published by author decision.
