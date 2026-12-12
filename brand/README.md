# EF Brand System 2.0

Global visual identity and production standard for EF (Emotional Field). One identity, four modes (Research, Editions, Products, Communication), one set of rules that Claude, ChatGPT and automated pipelines can produce from without asking the author each time.

Status: **2.0.0-rc.2 — submitted for the author's strategic approval.** Nothing here is published, and no commercial release may use it before approval (brief §15).

## Open it

| What | Where |
|---|---|
| Brand Book (interactive) | `book/index.html` |
| Brand Book (PDF, A4 landscape) | `dist/EF_Brand_Book_2.0.pdf` |
| Card editor | `editor/index.html` |
| Application gallery | `gallery/index.html` |
| Design tokens | `tokens/ef.tokens.json` → `dist/ef-tokens.{css,js,json}` |
| Components | `components/ef-components.css` |
| Character catalog | `characters/catalog.json` (+ `catalog.schema.json`) |
| Instructions for ChatGPT and Claude | `AI_PRODUCTION_GUIDE.md` |
| Versions and asset rules | `GOVERNANCE.md` |
| Decisions waiting for the author | `APPROVALS.md` |

The pages load JSON and fonts with `fetch`, so open them through any static server, for example `python3 -m http.server -d brand 8000`, then visit `http://localhost:8000/book/`.

## Commands (Node ≥ 20, Playwright with Chromium for rendering)

```bash
node brand/tokens/build.mjs                 # tokens → dist/, fails on any WCAG contrast failure
node --test brand/tests/*.test.mjs          # selector, catalog integrity, canonical labels
node brand/cli/render.mjs spec.json out/ --formats png,webp,svg,pdf,html [--scale 2] [--strict]
node brand/cli/qa.mjs dist/qa               # QA matrix: thumbnails 120–240 px, EN/RU, light/dark, lengths, negatives
node brand/cli/book-pdf.mjs                 # Brand Book → dist/EF_Brand_Book_2.0.pdf
```

A spec is the master of every card. Text, character, ground and format are independent parameters:

```json
{ "headline": "Find|a way.", "label": "Via minima", "ground": "ink", "format": "portrait", "auto": true }
```

`auto: true` chooses the character by meaning; if nothing fits, the renderer writes `<name>.asset-request.json` for ChatGPT instead of picking at random.

## Layout

```
brand/
  tokens/        ef.tokens.json (source), formats.json, build.mjs
  dist/          generated CSS/JS/JSON, CONTRAST.md, Brand Book PDF, qa/
  fonts/         DM Sans, DM Mono, Onest Cyrillic (proposed) + OFL licences
  logo/          ∂ρ variants, favicon, avatars, paths.json (from the live site)
  components/    interface CSS
  lib/           ef-card.js (engine), ef-select.js (selection by meaning)
  characters/    catalog.json, schema, prototype/ PNGs cut from sheet S01, requests/
  editor/ book/ gallery/ cli/ tests/ data/
```

The system reuses the existing EF stack: the website's tokens, fonts and mark (emotionalfield.org 1.0.0, `site-v3-source`), plain ES modules and Playwright, which the site build already uses. No new framework.
