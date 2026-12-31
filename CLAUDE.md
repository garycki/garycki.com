# CLAUDE.md — garycki.com (public repository)

Everything here is public. The private research archive is the Hyperoperations repository.
- The author's email address never appears on the site as plain text (the button between `<!--mail-->` markers decodes it on a click).
- `mathematics/citations.html` and the text between `/*cited*/` markers are generated in Hyperoperations (`site_citations/`); do not edit by hand.
- No personal data of other private persons.
- Physics stays off the site for now (works flagged `"x": true` in works.json are hidden unless the reader opts in);
  no Millennium disclaimer.
- KARDA: never copy or quote its text; poems by title only. Book texts are never displayed; images may be used.
- Patentable ideas and cryptography are never published here.
- Every work links to its Zenodo DOI. Keep `works.json` and the `WORKS` array in `index.html` identical.
- Launched 18 Dec 2026: pages are indexable (no `noindex`). `sitemap.xml` lists the home page, the mathematics pages and the
  game pages; add a line when a new page is published. `robots.txt` keeps `/src/` out. The home page is the canonical URL for
  the hash views.
- DNS: Cloudflare (plan in Hyperoperations `docs/DNS_PLAN.md`). Never touch MX or email TXT records.

## Ownership of sections
- Games and Tools (`<section id="v-games">` and `<section id="v-tools">` in index.html, the `games/` folder, and the Games and
  Tools cards on the home view): maintained by the SpaceGames session. Other sessions do not edit them.
- Mathematics, Library, Results, Learn, works.json, `mathematics/`: maintained by the Hyperoperations session.
- In Tools, the cards between `<!--tools-->` and `<!--/tools-->` are the mathematical tools; the Hyperoperations session maintains
  them (`site_tools/install.py` there); keep the markers. The Mathematics view has its own pair of the same markers.
- A tool gets a card only when what the visitor sees is good (the author, 25 Dec 2026). The pages of the renderers stay in `games/`
  ("section": "tools" in `games/pages.json`), so that their old addresses keep working.
- Literatura: maintained by the literature session.
