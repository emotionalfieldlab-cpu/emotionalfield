# STRUCTURA on the site

- `source/{en,ru}`: text of the final edition (Nova Editio), taken verbatim from `4_WEB` of the publication package. Edit text here only when the edition itself changes.
- `python3 _build/structura/build.py`: builds the book, lexicon, laboratorium, science-art and archive pages, sitemap and footers. No dependencies.
- `python3 _build/structura/check.py`: links, anchors, metadata, hreflang, JSON-LD, sitemap, and word-for-word comparison with the edition.
- `images.py <package>` and `og.py`: images. Needed only when figures change (Pillow, node, playwright).

A published edition is never replaced: a new edition gets a new folder in `/archive/structura/`.
Print PDFs and Typst sources are in the publication package, not on the site.
- `cover_series.js`: the cover in the 5:8 format of the series (`cover-series-en-*.webp`), used only in rows with the other covers.
- `font.py`: the math fonts. Safari shows accents and large operators only when the first math font has them; a new sign in a formula must be added here. Check formulas in WebKit, not only in Chrome.
