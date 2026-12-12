# EF Brand System RC3: report on all remarks

Task T21 · EF Brand System · input: ChatGPT audit of RC2, Elena Pavlova's RC3 and RC3b decisions · 12.12.2026
Status: **RC3 delivered for approval.** One blocker: the Character Library v1 rc2 archive.

## Package

| Item | File |
|---|---|
| Brand book, print edition (46 pp, A4 landscape, contents, bookmarks) | `dist/EF_Brand_Book_RC3.pdf` · source `book/edition.html` |
| Brand book, web version (live engine) | `book/index.html` |
| Graphic Language RC3b: 7 sheets, rules, 3 modes, SVG/PDF/PNG/HTML + data | `graphics/` · `EF_Graphic_Language_RC3b.pdf` |
| Scientific figures (6, A4) and interactive page | `graphics/figures.html` · `EF_Scientific_Figures_RC3b.pdf` |
| Spine system | `editions/spines.html` · `EF_Editions_Spine_System_A4.pdf` |
| Site RC3 private preview (not deployed) | branch `claude/project-thread-kgtibn` · `EF_Site_RC3_preview.zip` |
| Character catalogue | `characters/catalog.json` (S01, 12; v1 rc2 blocked) |
| Tokens and components | `tokens/`, `dist/ef-tokens.*`, `components/` |
| Templates and engine | `lib/ef-card.js`, `cli/render.mjs`, `editor/`, `cli/examples/` |
| Decisions | `APPROVALS.md` (RC3 table) · `CHANGELOG.md` |

## Remarks and how each was closed

| # | Remark (RC2 audit / author) | Result | Evidence |
|---|---|---|---|
| 1 | Explore EF must show real materials, no fake products | Three routes: research (status counts, DOI, links), editions (marked “in preparation”), tools (Via Minima, “experimental prototype”). No prices, no products | `src/index.njk`, book pp. 33–35 |
| 2 | Hero, hierarchy, statuses/IDs, routes, mobile | Hero with Editions 01 cover; IDs as chips; Tools in nav; cover hidden < 860 px; 0 overflow and 0 JS errors at 1440 and 390 px | site screenshots, book p. 35 |
| 3 | Private working preview | Private artifact, owner only | “EF site · RC3 private preview” |
| 4 | Scientific visualisation: analytic vs numerical, 3 modes, gallery in the book | Provenance pill on every graphic and figure; Editorial, Scientific Figures, Interactive; all inside the book §08–10 | book pp. 18–26; `graphics/tests/verification-report.json` |
| 5 | Mathematics checked | 37/37 independent checks read from page data | `node graphics/tests/verify.mjs` |
| 6 | Per-sheet notes 01–06 (settling, log scale, density axis, numeric potential, graph/matrix, bounds and one scale) | All applied in both modes | sheets 01–06, figures 01–06 |
| 7 | CANON replaced by VISUAL STANDARD | Done on the sheets and in the book | sheet 00, book p. 19 |
| 8 | Sizes proportional to format | Seven rules as fractions of the format height | book p. 19 |
| 9 | Composed sheets inside the main brand book | All 7 sheets and 6 figures embedded | book pp. 19–25 |
| 10 | Brand book: editorial layout, not HTML print | New fixed-page edition: every page one composition, running head, page number, contents with links, PDF bookmarks | `book/edition.html` |
| 11 | Near-empty pages 4, 8, 25, 45 | Every page now has one composed focus; no page is a continuation of another | book PDF |
| 12 | Broken tables and matrices pp. 12–14 | Fixed-layout tables with column widths; 10×10 combination matrix fits one page | book pp. 6, 13, 14 |
| 13 | Cut code pp. 24–25 | Short commands, wrapping code blocks, nothing clipped | book pp. 41, 45 |
| 14 | Mobile previews pp. 35–39 | Real 390 px screenshots at 2× in device frames | book p. 35 |
| 15 | Small figures pp. 28–30 | Sheets at 2 per page, ~125 mm wide; figures at 2 per page | book pp. 20–25 |
| 16 | Production standard break pp. 47–48 | Split into Production standards, Production gate, Governance | book pp. 40–42 |
| 17 | p. 22: three cat colours, no angry faces | Removed: six expressive fills (ΔE ≥ 60 to ground), full range of expressions | book p. 27; `book/index.html` §08 |
| 18 | Strict validation blocks production export | Production is the default; errors exit 1; drafts prefixed DRAFT_; QA 97 scenarios, 0 failures; unit tests 18/18 | `cli/render.mjs`, `cli/qa.mjs`, `tests/` |
| 19 | Alternativa not in canon; “What else?” stays a headline | Label removed; term rejected in every field | `catalog.json`, `tests/rc3-policy.test.mjs` |
| 20 | Sync APPROVALS.md | RC3 table added; contradictions marked superseded | `APPROVALS.md` |
| 21 | Spines must look great as a collection; keep the covers direction | Spine grammar fixed in mm; shelf of six; covers unchanged | book pp. 31–32 |
| 22 | All 24 characters integrated | **BLOCKED**: `EF_Character_Library_v1_rc2.zip` is not readable from the workspace. On arrival: catalogue entries, IDs, tags, fills, book §11–12 regenerated | — |

## Checks run on 12.12.2026

- `node --test tests/*.test.mjs`: 18/18 pass
- `node cli/qa.mjs`: 97 scenarios, 0 failures
- `node graphics/tests/verify.mjs`: 37/37
- Token build: 0 contrast failures
- Book: 46 pages rendered and inspected page by page; no overflow, no console errors

## Not done, by rule

Nothing published, no change to the live site, no paid services, canon untouched.
