# EF scientific & data visualization (RC2)

`index.html` is the gallery and the specification. `ef-math.js` holds every computation (exact formulas, RK4, Euler, seeded mulberry32 + Box–Muller, seed 20261212). `ef-viz.js` is the renderer: SVG for marks and type, canvas for dense rasters, hover tooltips, CSV export per figure. Open with `?mode=paper` for the light surface.

Palette validation (dataviz `validate_palette.js`, adjacent pairs):

| Surface | Palette | Lightness band | Chroma | CVD worst | Normal worst | Contrast |
|---|---|---|---|---|---|---|
| Graphite #111111 | #3B91DC #E25D06 #029FA6 #8FAD06 #D55B90 #A488F7 | pass | pass | 14.9 (deutan) | 17.7 | pass |
| Paper #F5F3EF | #035590 #883500 #0A9298 #911756 #667C03 #5A39A0 | pass | pass | 15.0 (deutan) | 23.9 | pass |

The figures demonstrate the grammar on standard mathematics. None of them states an EF result. EF figures use the same grammar with data from the canon and say so in the provenance line.
