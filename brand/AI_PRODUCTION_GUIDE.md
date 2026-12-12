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

> Same cat as S01: flat fill, thick graphite outline #111111, deadpan half-closed eyes, no text, no background, transparent PNG ≥ 2048 px. Fills only #CCFF00 / #FF80B5 / #00DDE8; props #F5F2EE, #111111 or #B8D4F0.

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
