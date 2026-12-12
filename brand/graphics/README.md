# EF Graphic Language · RC3b

Visual standard for EF graphics. Direction approved by the author (Contemporary Graphics, RC3b, 12.12.2026).
It is a design system, not part of the EF scientific canon.

## One language, three densities

| Mode | Where | File |
|---|---|---|
| Editorial Graphics | posters, books, public sheets | `index.html` (seven 4:5 sheets, 00 = rules) |
| Scientific Figures | papers, research notes | `figures.html` printed or exported (A4 landscape, SVG) |
| Interactive Graphics | site, tools, live models | `figures.html` in a browser: responsive, hover readouts, data download |

The seven rules are a grammar, not a fixed template. Frame sizes are ratios of the sheet width (`GT` in `index.html`):
margin 6.5 %, micro label 1.38 %, headline 8.4 %, subline 2.25 %, footer 1.38 %, mark 3.75 %.

## Reproducibility

- Models: `../viz/ef-math.js` (unchanged since RC2) plus the Watts–Strogatz construction in `index.html`. Random seed 20261212.
- `data/*.json` holds the exact data each sheet was drawn from. `figures.html` reads only these files.
- `tests/verify.mjs` re-derives every printed number by independent code and checks picture against data:
  `node tests/verify.mjs http://localhost:8765/graphics/ tests/verification-report.json` → 37/37 checks pass.

## Export

`scripts/gfxexport.mjs` writes per sheet: SVG with embedded fonts, vector PDF (400 × 500 mm), PNG 3200 × 4000, data JSON.
`scripts/figexport.mjs` writes the scientific figures as SVG, PNG and one A4 PDF.
