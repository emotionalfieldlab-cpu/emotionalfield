# EF Brand System 2.0 · Production guide for ChatGPT and Claude

Read this before producing any EF visual. It is binding for both AIs. Canon: EF Foundations v3.0 (DOI 10.5281/zenodo.25114051), Knowledge Pack v3.0 r3, EF_PRODUCTION_STANDARD, EF_PROJECT_PROTOCOL.

## 1. Who does what

| | ChatGPT (Intelligence & Creative Assets) | Claude (Design System & Production) |
|---|---|---|
| Characters | Draws every cat; delivers transparent PNG ≥ 2048 px | Never draws, generates or downloads cats; composes approved assets only |
| Copy | Headlines, captions, product copy (EN master, RU adaptation) | Checks fit, labels and status wording; never invents claims |
| Files | Uploads to EF_Character_Library (Drive); adds catalog entry as `proposed` | Validates entry (schema, hash, grounds), renders, exports, QA |
| Audit | Independent audit of every release candidate | Fixes findings; records evidence in EF Master System |

Elena Pavlova approves the system, the mark, the palette, new Latin terms and every public release.

## 2. Making a card (both AIs)

1. Pick the **mode**: Research (no characters, no acid colours), Editions, Products, Communication.
2. Write the **headline**: 2–4 words, one idea, full stop. Use `|` to force a line break. Thumbnails: ≤ 14 characters per line.
3. Pick the **label**: one Latin term exactly as in EF_GLOSSARY.json (list: `data/glossary-latin.json`). Never invent a Latin term.
4. Pick the **ground**: ink, deep, paper, lime, pink, cyan. Ink and colours per `tokens/ef.tokens.json → ground`.
5. Pick the **character**: `"auto": true` (selection by meaning) or a catalog ID. The fill must differ from the ground; black props need a light ground. The engine blocks invalid pairs.
6. Pick the **format** from `tokens/formats.json`.
7. Render with the editor or `cli/render.mjs --strict`. Fix every error; read every note.

Never: put text inside an illustration, recolour or stretch a character, add gradients/glows/shadows, use EF Blue or Off White text on an accent ground, place the mark next to a cat as a lock-up, use a cat on Research material.

## 3. Requesting a new character (Claude → ChatGPT)

When the selector returns no pick, it produces a request (`characters/requests/REQUEST_TEMPLATE.json` shape). Claude files it in the shared queue; ChatGPT answers with the asset. Style lock, copy exactly:

> Same cat as S01: flat fill, thick graphite outline #111111, deadpan half-closed eyes, no text, no background, transparent PNG ≥ 2048 px. Fills only #D4FF00 / #FF80B5 / #00E5EF; props #F5F3EF, #111111 or #B8D4F0.

## 4. Adding an asset to the catalog (ChatGPT, checked by Claude)

Add an item to `characters/catalog.json`:

```json
{ "id": "EF-CHR-S02-01", "series": "S02", "revision": "r1", "file": "S02/EF-CHR-S02-01_r1.png", "sha256": "<sha256 of the file>",
  "approval": { "subject": "proposed", "file": "proposed" },
  "action": "…", "emotion": "…", "semantic_tags": ["…", "…", "…"],
  "concept": { "latin": "<glossary term>", "section": "§…" }, "related_concepts": [],
  "composition": { "anchor": "floor|bleed-bottom|free", "aspect": 1.2, "preferred_side": "right", "min_width_frac": 0.42, "max_width_frac": 0.78 },
  "fills": ["lime"], "compatible_grounds": ["ink", "paper", "pink", "cyan"], "usage_restrictions": ["…"], "flip_allowed": true }
```

Then run `node --test brand/tests/*.test.mjs` (Claude). Only the author moves `approval` to `approved`.

## 5. Words and claims

- Every statement about the theory keeps its status from EF_CLAIMS_REGISTER.json and its §. Never "proven", "science shows", "clinically".
- Product statements are [PRODUCT] claims without scientific status. EF is not therapy.
- Universality of EF is a research hypothesis.
- The cat is not the logo, not a scientific symbol, not a statement of EF.

## 6. Delivery

- Masters: spec JSON. Exports: PNG (sRGB) for platforms, WebP q92 for web, SVG for editing, vector PDF for print hand-off, HTML for embedding.
- File name: `EF_<headline-slug>_<format>_<ground>.<ext>`.
- Store results in the EF Knowledge Engine; record task ID, input revision, status, links and evidence in EF Master System. Never overwrite an approved file; never publish without the author's approval.

## RC2 additions (author decision 12.12.2026)

- **Master reference.** The approved cover *Find a way. — Via minima* (`cli/examples/editions-series.json`, `ED-01-master`) is the quality bar for every EF surface. Bold Editorial: DM Sans 700 display, EF Blue rule, calm space, one expressive colour per surface. No weight below 400 anywhere.
- **Palette.** Core: Black #0A0A0A, Graphite #111111, Off White #F5F3EF, EF Blue #B8D4F0. Expressive: Acid Lime #D4FF00, Hot Pink #FF80B5, Electric Cyan #00E5EF, Acid Mint #65FFBA, Violet #A78BFA, Electric Orange #FF7833. Ink on every expressive ground is Graphite. Colours carry no fixed meaning. Use `dist/ef-tokens.json` → `matrix` for any pairing question.
- **Characters on grounds.** Fill-to-ground ΔE ≥ 60 (catalogue `rules.fill_ground_rule`). New cats for Mint, Violet and Orange grounds are requested from ChatGPT through `characters/requests/`.
- **Authorship.** The author name appears only on authored EF Editions (mode `editions`). The engine rejects a byline on any other mode.
- **Charts.** Use `viz/` (grammar, palettes, renderer). Title states the finding; one-line method; provenance tag EXACT / COMPUTED / SIMULATED; seeds printed; CSV export. Chart marks use the data palette (`tokens → data`), never the neon ground values. No dual axes. Conditional or illustrative data must be labelled on the figure itself.

## 2.0 Final Production Lock (12.12.2026)

The design is closed. Apply it; do not redesign.

1. **One export policy.** Every production path (editor, `cli/render.mjs`, generators, scripts) exports through `prepareExport()` in `lib/ef-card.js`. Production is the default: any error blocks the file. Drafts are allowed only as `DRAFT_…` files with `EF-DRAFT` metadata, never in releases.
2. **Mark.** The ∂ρ mark is on by default on product and communication cards (`normalize()`). Only `gumroad-thumb` may drop it. Never put the author's name on these cards.
3. **Meaning.** A manually chosen character must pass the same meaning check as automatic selection (`semanticFit`, score ≥ 6). If art direction needs an exception, record `semanticOverride.reason` in the spec; it is kept in the report.
4. **Assets.** `masters.digital` is approved per format after a quality check at render size; `masters.print` (vector or print-size raster) is needed only when `output: "print"`. Never present an upscaled raster as restored detail.
5. **Spines.** Width comes from the printer's specification; `pages × 0.0572 mm` is for mock-ups only. The 4.2 mm spine mark is a documented exception to the 6 mm print minimum and needs a printed proof.
6. **Figures.** Scientific Figures use the validated EF data palette (`#6F4FE6 #E8590C #00939F #6B8F00 #D6337A #1F6FD1` on paper). Time on the oscillator is in periods of the undamped system (t / T₀).
7. **Checks before delivery.** `node --test tests/*.test.mjs` · `node cli/qa.mjs` · `node tests/editor-gate.browser.mjs` · `node graphics/tests/verify.mjs` · site: `npm run build && npm run check`.

## Production originals (2.0.1)
1. ChatGPT delivers originals per character, in any order (first: EF-CHR-S01-01 Lime Cat): model sheet, vector SVG, digital PNG ≥ 2048 px with alpha, animation components.
2. Claude registers each file: `python3 cli/char_master.py <ID> <slot> <file> --status review` (or `--url` for a Drive link).
3. The author approves: `--status approved --by "Elena Pavlova"` (digital also `--formats`). An approved vector also approves print.
4. Run the tests. Nothing else changes: every card, book page and generator refers to the ID and draws `masters.digital`.
Never upscale a prototype to fill a slot; the CLI refuses approval of a prototype or of a file under 2048 px.
