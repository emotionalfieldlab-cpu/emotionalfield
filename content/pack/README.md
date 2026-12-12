# EF Canonical Knowledge Pack v3.0

Канонический источник / canonical source: EF Foundations v3.0: Foundations of Informational Reality, DOI 10.5281/zenodo.25114051; concept DOI (все версии / all versions) 10.5281/zenodo.25114050.

Машиночитаемый канон Emotional Field Theory (EF) v3.0 для специализированных проектов ИИ и производных материалов. Пакет воспроизводит утверждённое содержание EF Foundations v3.0 (RU и EN) дословно и со ссылками на разделы; при расхождении действует рукопись.

Начните с EF_PROJECT_PROTOCOL.md (инструкция для проекта), затем EF_CANON.md и EF_LEGES_INTERACTIONIS.md. Версии и контрольные суммы: EF_MANIFEST.json. Ключи вида [@key] в текстах раскрываются по references.bib.

Machine-readable canon of EF v3.0. Start with EF_PROJECT_PROTOCOL.md. The canonical manuscript prevails in case of any discrepancy.

## Ревизия r3 (12.12.2026)

Канонический текст не изменён. Изменены только метаданные:

- Concept DOI 10.5281/zenodo.25114050 (присвоен Zenodo) внесён в README.md, EF_MANIFEST.json, EF_PRODUCTION_STANDARD.md (п. 5.4), references.bib и EF_VALIDATE.py вместо заглушки.
- `EF_MANIFEST.json`: у каждого издания PDF указаны два хэша: `sha256` отдельного файла, опубликованного в записи Zenodo, и `sha256_in_package` копии внутри EF_Foundations_v3_0_Zenodo_Package.zip (тот же документ, другая сериализация PDF; извлечённый текст идентичен). Добавлен Zenodo-пакет с его SHA256.
- `EF_VALIDATE.py`: проверяет хэши изданий и Zenodo-пакета, если файлы лежат рядом с пакетом; принимает concept DOI как канонический; не выдаёт P06 для изданий и пакета, перечисленных в манифесте.

## Ревизия r2 (12.12.2026)

Канонический текст не изменён. Добавлено для автоматического масштабирования:

- `EF_CLAIMS_REGISTER.json`: у каждого из 306 утверждений уникальный технический идентификатор `uid` вида `EF3-28.1-ONT-01` и `content_hash`; научные идентификаторы рукописи сохранены в `scientific_id` (повторы, например EM-H01 в §4 и §18, помечены `scientific_id_role`).
- `EF_SECTIONS.json`: 146 якорей разделов (§, приложения A, B, C) с заголовками RU/EN.
- `EF_GLOSSARY.json`: дополнен 15 терминами §27.5 и §28, включая *Influentia* и *Leges Interactionis*, со статусами из рукописи.
- `EF_PROJECT_PROTOCOL.md` и `EF_PRODUCTION_STANDARD.md` v1.1: канон неизменен; новые модели, гипотезы, интерпретации, продукты и сценарии разрешены с производными метками [EXT-HYP], [EXT-MODEL], [INTERP], [APPLIED], [PRODUCT], [PROPOSAL], каноническими якорями и идентификаторами `EFX-<ПРОЕКТ>-<номер>`.
- `EF_VALIDATE.py`: `python3 EF_VALIDATE.py pack` проверяет пакет; `python3 EF_VALIDATE.py doc файл.md` проверяет производный материал; `python3 EF_VALIDATE.py selftest` запускает встроенные тесты. Код выхода 1 означает ошибки.
