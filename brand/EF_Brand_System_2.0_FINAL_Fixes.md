# EF Brand System 2.0 FINAL · register of fixes

T21 · 12.12.2026 · input: RC3 audit (ChatGPT) and the Final Production Lock

| # | Remark | Fix | Evidence |
|---|---|---|---|
| 1 | Editor exported without the production gate | Editor exports through `prepareExport()`; buttons blocked on errors; drafts `DRAFT_` | `tests/editor-gate.browser.mjs` 14/14 |
| 2 | Mini mark could be switched off | On by default; `mark-required` blocks production; only `gumroad-thumb` exempt | QA `gate_no_mark_product` refused |
| 3 | p.36: Find a way. with the Too much. cat | Fixed to EF-CHR-S01-01; manual choices pass `semantic-mismatch` | QA `neg_wrong_character_meaning`; book p.36 |
| 4 | Seconds vs periods on pp.20, 26 | Periods of the undamped system, t / T₀ | book pp.20, 26; verify 37/37 |
| 5 | Scientific figures not stylish (author) | EF palette (validated), micro label, title, rule; data and code unchanged | `graphics/figures.html`, book pp.23–26 |
| 6 | Spine width formula | From printer spec; factor for mock-ups only | book pp.31–32, spine PDF |
| 7 | 6 mm vs 4.2 mm mark | Spine exception; stroke measured 0.36–0.42 mm; one ink unless registration holds; printed proof | book pp.9, 31–32 |
| 8 | Site archive: 6 pages, links to live site | Full production build, 87 pages; links, canonical, sitemap, robots; no noindex | `npm run check` OK; audit 0 issues at 1440 / 390 |
| 9 | Digital vs print standards for characters | `masters.digital` / `masters.print` in catalogue, schema and gate | catalog.json, book p.27 |
| 10 | 24 characters | Integrated 12.12 (2.0.1): IDs and meaning kept, five production slots, staged replacement via cli/char_master.py | tests/characters.test.mjs 8/8 |

## Test results

- Unit tests 18/18 · QA 99 scenarios, 0 failures · editor gate 14/14 · graphics 37/37 · token build 0 contrast failures · site check OK (88 pages, 3069 links).

Nothing published. Canon unchanged.
