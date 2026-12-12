# EF_VALIDATE: recorded exceptions (release 1.0.0-rc.1, 12.12.2026)

Scope-aware run: every built HTML page of the production build was converted to text and checked with
`EF_VALIDATE.py doc` against Canonical Knowledge Pack v3.0 r3. Authored strings (content/strings.json, EN) were
checked separately. Result: no unexplained errors. The remaining hits are listed here with the reason they are
accepted. Nothing in the canon was changed.

| Code | Where | Level | Reason accepted |
|---|---|---|---|
| D01 | /tools/, /privacy/, 404 | ERROR | Not EF material: navigation, privacy notice, error page. They make no scientific statement, so they cite no DOI. |
| D01 | content/strings.json | ERROR | The DOI is inserted by the templates (config, record), not written into the strings. Every page that states EF content shows the DOI. |
| D02 | /publications/ | WARN | The DOIs of the historical v2.0 works come from EF Master System / PUBLICATION_REGISTER; the validator's list holds only the canonical and core historical DOIs. All 20 Zenodo DOIs resolve (checked 12.12.2026). |
| D04 | /concepts/campus/, /concepts/forma/, /concepts/perceptio/ | ERROR | False positive: "reprinted §3299" in claim EF3-16-FACT-01 is verbatim canon and refers to paragraph 3299 of Faraday's Experimental Researches, not to a section of EF. Shown verbatim; not edited. |
| D10 | /research/ (table of contents) | ERROR | The line is the verbatim heading "29.2. Proved conditional results [T]"; the section number is present but written without the § sign, as in the canon. |
| D12 | /history/ | ERROR | Permitted quotation of the historical EF v2.0 model ("Emotion = ∂ρ/∂t", ΔIA = I·P − S), marked as v2.0 on the page (§26 rule). |
| D13 | /about/, /privacy/, /publications/, /publications/foundations-v3/, 404 | WARN | Not EF claims pages; no canonical anchors are expected. |

Re-run: `python3 EF_VALIDATE.py doc <page>.md --pack content/pack` for each page text (see scripts in the release report).
