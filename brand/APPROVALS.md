# Decisions for the author · EF Brand System 2.0.0-rc.2

Everything else was decided in production, as the brief allows (§15). These items change the identity or the canon and need your decision.

| # | Decision | Recommendation | If declined |
|---|---|---|---|
| A1 | Approve EF Brand System 2.0 as the standard (book, tokens, card grammar, modes) | Approve | Comments go into rc.2 |
| A2 | Cyrillic companion for DM Sans (DM Sans has no Cyrillic; site fonts are Latin only) | Onest, SIL OFL 1.1, loaded only for Cyrillic code points | Inter Tight as alternative; without a companion, Russian text falls back to system fonts |
| A3 | Functional colours for light grounds: EF Blue Deep #2E5E8E (links, chart accent), text greys #5E5B55 / #6B6862 | Approve: EF Blue fails contrast on Off White (1.4 : 1) | Links on light stay graphite and underlined |
| A4 | Light two-tone mark (∂ graphite, ρ EF Blue Deep) — `logo/PROPOSED-…svg` | Optional; graphite monochrome works today | Keep monochrome on light grounds |
| A5 | Card 11 label “Alternativa” is not in EF_GLOSSARY.json (Production Standard 3.2) | Relabel with a canonical term, or approve the new term | Card 11 stays out of production |
| A6 | Character fills in sheet S01 drift from the tokens (lime ≈ #E0F800 vs #CCFF00, cyan ≈ #00F2FC vs #00DDE8) | Ask ChatGPT to deliver production files with token fills | Accept drift; tokens stay as the ground colours |
| A7 | Palette extension proposed by ChatGPT (Acid Mint, Violet, Electric Orange) | Do not add now; three accents carry the collection | — |


## RC2 status (12.12.2026)

| # | Item | Status in RC2 |
|---|---|---|
| A1 | Approve EF Brand System 2.0 | Open: RC2 now carries the author's Bold Editorial direction |
| A2 | Cyrillic companion Onest | Open |
| A3 | Functional colours for light grounds | Open (still needed: EF Blue is 1.4 : 1 on Off White) |
| A4 | Light two-tone mark | Open, optional |
| A5 | Label “Alternativa” | Open |
| A6 | Character fills vs tokens | Partly resolved: Acid Lime moved to #D4FF00 (closer to fills); production files with token fills still needed from ChatGPT |
| A7 | Palette extension | **Decided by the author: added** (Acid Mint, Violet, Electric Orange) |
| A8 | Website Bold Editorial preview (home + global type) | New: approve the private preview before any deploy |
| A9 | Data visualization grammar and data palette | New: approve viz/ as the EF chart standard |
| A10 | EF Editions series template and authorship rule | New: approve; titles 02–06 are illustrative |
| A11 | ChatGPT remarks on RC2 | Not found in the Knowledge Engine on 12.12.2026; will be merged when provided |


## RC3 status (12.12.2026)

Supersedes the RC2 table above where they differ.

| # | Item | Status in RC3 | Evidence |
|---|---|---|---|
| A1 | Approve EF Brand System as the standard | **For approval**: RC3 print edition | book/edition.html · dist/EF_Brand_Book_RC3.pdf |
| A2 | Cyrillic companion Onest | Open | book §06 |
| A3 | Functional colours for light grounds | Open | book §05 |
| A4 | Light two-tone mark | Open, optional; not used anywhere | logo/PROPOSED-… |
| A5 | Label “Alternativa” | **Resolved by the author**: not canonical. “What else?” stays a communication headline, no Latin label. Gate rejects the term | characters/catalog.json · lib/ef-card.js REJECTED_TERMS · tests/rc3-policy.test.mjs |
| A6 | Character fills vs tokens | Open until Library v1 rc2 production files are integrated | — |
| A7 | Palette extension | Decided by the author: added | tokens |
| A8 | Website preview | **For approval**: RC3 private preview, not deployed | branch claude/project-thread-kgtibn · private artifact |
| A9 | Visualization grammar | **Superseded** by Graphic Language RC3b (approved as art standard) | graphics/ · verification 37/37 |
| A10 | Editions template and authorship rule | Covers direction approved by the author; spine system **for approval** | editions/spines.html |
| A11 | ChatGPT remarks on RC2 | Merged into RC3 (see RC3 report) | EF_Brand_System_RC3_Report.md |
| A12 | Graphic Language RC3b, seven rules, three modes | **Approved by the author** as art standard; no further redesign cycle | graphics/ |
| A13 | Character Library v1 rc2 (24 characters) | **BLOCKED**: archive not readable from the workspace | — |
| A14 | Brand book p.22 restriction (three fills, no angry faces) | **Removed**: six fills, full range of expressions | book/edition.html §11 |


## 2.0 Final Production Lock (12.12.2026)

Source: independent audit of RC3 (ChatGPT) and its Final Production Lock, forwarded by the author with her note that the scientific figures were not yet stylish. Supersedes the RC3 table where they differ.

| # | Item | Status | Evidence |
|---|---|---|---|
| A1 | Visual standard EF Brand System 2.0 FINAL (art direction, type, palette, book series, scientific graphics, site design) | **Approved by the author 12.12.2026. Not to be revised.** | book |
| A2 | Onest for Cyrillic | Accepted per Final Production Lock, keep display check | fonts/fonts.css |
| A3 | Functional colours EF Blue Deep and greys | Accepted | tokens |
| A4 | Two-tone light mark | Closed: monochrome on light grounds | logo/ |
| A5 | Alternativa | Resolved | catalogue, gate |
| A6 | Character fills and resolution | Split into digital and print masters | catalog.json `masters` |
| A8 | Website RC3 design | Approved; all tabs brought to the home grammar (desktop and mobile); **published by author decision 12.12.2026** | emotionalfield.org |
| A10 | Book covers and spines | Approved; spine width from printer spec; 4.2 mm mark exception | editions/spines.html |
| A12 | Graphic Language RC3b | Approved art standard; Scientific Figures restyled inside it | graphics/ |
| A13 | Character Library v1 rc2 (24) | Integrated 12.12.2026: Cnn ↔ EF-CHR-S01-nn, meaning kept, archive kept byte-for-byte | catalog.json `library`, characters/library/v1_rc2 |
| A15 | Production originals for characters (model sheet, vector, digital, animation) | Open: ChatGPT, one by one, starting with EF-CHR-S01-01 Lime Cat; each registered with `cli/char_master.py` | catalog.json `masters`, `readiness` |
| A16 | Concept of S01-09 and S01-10 | Open: manifest rc2 has no concept, catalogue keeps Aequilibrium / Transformatio (approved in 2.0 FINAL); author or ChatGPT to confirm | catalog.json `library.discrepancy` |
