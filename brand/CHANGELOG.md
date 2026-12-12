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
