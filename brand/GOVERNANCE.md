# Governance, versions and asset management

## Versions (SemVer)

| Change | Bump | Who approves |
|---|---|---|
| Fix that changes no approved output (bug, typo, docs) | patch 2.0.x | Claude; ChatGPT audits |
| New format, component, character, template | minor 2.x.0 | ChatGPT audit, then author for production use |
| Mark, palette, type family, card grammar, mode architecture | major x.0.0 | Author only |

`VERSION` and `tokens/ef.tokens.json → meta.version` must match. Each release gets a CHANGELOG entry, a rebuilt `dist/`, passing tests and QA, and a row in EF Master System (RELEASES).

## Asset states

`proposed` → `prototype` (drafts and brand book only) → `approved` (production) → `retired` (kept, never used). Subject approval and file approval are separate: the S01 subjects are approved; the S01 files are prototypes cut from the shared sheet until ChatGPT delivers individual production files.

## Never overwrite

An approved file is immutable. A changed character is a new revision (`r2`) with a new file name, a new SHA-256 and a new catalog entry; the old entry moves to `retired`. The catalog test fails if a file no longer matches its recorded hash.

## Where things live

| Item | Location |
|---|---|
| Source of truth (tokens, engine, catalog, book) | GitHub `emotionalfieldlab-cpu/emotionalfield`, folder `brand/` (branch until approval) |
| Character files | Drive · EF_Character_Library (ChatGPT uploads) and `brand/characters/` (approved copies with hashes) |
| Release packages, PDF, reports | Drive · EF Knowledge Engine · 07_Brand_System |
| Task records and evidence | EF Master System (TASKS, DOCUMENT_REGISTER, RELEASES) |

## Change process

1. Open a task in EF Master System with an ID.
2. Change `tokens/` or `characters/` (never `dist/` by hand).
3. `node tokens/build.mjs && node --test tests/*.test.mjs && node cli/qa.mjs` must all pass.
4. Rebuild the Brand Book PDF; record version, hashes and evidence.
5. ChatGPT audits; the author approves where the table above requires.
