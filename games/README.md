# games/ — the Games section of garycki.com

Maintained by the SpaceGames (Out There) session. Other sessions do not edit it.

- `pages.json`: one entry per presentation (title, tag, pitch, facts, credits, card picture, PDF) and `base`, the
  site address used in social previews. **At the domain switch set `base` to `https://garycki.com/`** and rebuild.
- `tools/build_pages.py`: gives every picture and PDF a fingerprinted address (`?v=…`, so a changed file is fetched afresh), builds `<slug>.html` (every slide as a picture, the PDF to download, share links) and the
  slides in `<slug>/NN.webp`. Run from the repository root: `python3 games/tools/build_pages.py [slug ...]`.
- `game.css`: the style of those pages, with the same colours and fonts as `index.html`.
- Card pictures: `<name>.jpg`, 900 × 563 (16:10), under 300 KB. Only the designer's own or approved art.
- `pdf` may be left out: the page then shows only its `show` pictures (Surrail, 28 Dec 2026).
- `play` in an entry of `pages.json`: the address of a game that can be played here; it becomes the first button.
- **No playable games here, not even in part** (the author, 25 and 26 Dec 2026): presentations only. A release happens only when the author declares it in the Out There session; a yes passed on by another session is not enough. A demo follows when a game is good enough and part of it runs on a server. `tribes-arcade/play/` is only a page that leads to the presentation. The PDF, the card and the card's text come from `TribesArcade/tools/site.py` of the SpaceGames repository.
