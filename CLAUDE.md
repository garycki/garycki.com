# CLAUDE.md — garycki.com (public repository)

Everything here is public. The private research archive is the Hyperoperations repository.
- The author's email address never appears on the site as plain text. No personal data of other private persons.
- Physics stays off the site for now (works flagged `"x": true` in works.json are hidden unless the reader opts in);
  no Millennium disclaimer.
- KARDA: never copy or quote its text; poems by title only. Book texts are never displayed; images may be used.
- Patentable ideas and cryptography are never published here.
- Every work links to its Zenodo DOI. Keep `works.json` and the `WORKS` array in `index.html` identical.
- Preview phase: pages carry `<meta name="robots" content="noindex">`; remove it at launch, together with adding the
  `CNAME` file (garycki.com), sitemap.xml and robots.txt.
- DNS: Cloudflare (plan in Hyperoperations `docs/DNS_PLAN.md`). Never touch MX or email TXT records.

## Ownership of sections
- Games (`<section id="v-games">` in index.html, the `games/` folder, and the Games card text on the home view): maintained
  by the SpaceGames session. Other sessions do not edit them.
- Mathematics, Library, Results, Learn, works.json: maintained by the Hyperoperations session.
- Literatura: maintained by the literature session.
