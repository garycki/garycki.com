# garycki.com

Personal site of Paweł Garycki: the Theory of Operations (mathematics), games, tools, literature.
Static HTML served by GitHub Pages.

- `index.html` — the main page (hash views: `#mathematics`, `#results`, `#library`, `#games`, `#tools`, `#literatura`, `#manifold`)
- `works.json` — the library of published works (code, title, version, DOI); embedded in `index.html` as `WORKS`
- `mathematics/results/`, `mathematics/learn/` — standalone result and explainer pages
- `img/` — images; `src/` — scripts used to generate pages (`python3 -I src/build_results.py`)

Papers are published on Zenodo; every work links to its DOI.
