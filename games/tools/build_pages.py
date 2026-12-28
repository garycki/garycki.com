#!/usr/bin/env python3
"""Build one page per presentation: games/<slug>.html with every slide as a picture, plus the PDF to download.

Usage (from the repository root):  python3 games/tools/build_pages.py [slug ...]
Reads games/pages.json. Needs pdftoppm (poppler) and Pillow with WebP.
Slides go to games/<slug>/NN.webp (1600 px wide). A slug's pictures are rebuilt only when its PDF is newer.
At the domain switch, change "base" in pages.json to https://garycki.com/ and run it again (social previews use it).
"""
import html, json, os, subprocess, sys, tempfile, glob, hashlib, re
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
G = os.path.join(ROOT, 'games')
CFG = json.load(open(os.path.join(G, 'pages.json'), encoding='utf-8'))
E = lambda s: html.escape(s, quote=True)
V = lambda f: hashlib.sha1(open(os.path.join(G, f.split('?')[0]), 'rb').read()).hexdigest()[:8]   # fingerprint: a changed file gets a new address

def slides(slug, pdf, width=1600):
    out = os.path.join(G, slug); os.makedirs(out, exist_ok=True)
    src = os.path.join(G, pdf); have = sorted(glob.glob(os.path.join(out, '*.webp')))
    if have and os.path.getmtime(have[0]) >= os.path.getmtime(src):
        return [os.path.basename(p) for p in have]
    for p in have: os.remove(p)
    with tempfile.TemporaryDirectory() as t:
        subprocess.run(['pdftoppm', '-png', '-scale-to-x', str(width), '-scale-to-y', '-1', src, os.path.join(t, 's')], check=True)
        names = []
        for i, p in enumerate(sorted(glob.glob(os.path.join(t, 's-*.png'))), 1):
            n = f'{i:02d}.webp'; Image.open(p).convert('RGB').save(os.path.join(out, n), quality=80, method=6); names.append(n)
    return names

PAGE = '''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title} · Paweł Garycki</title>
<meta name="description" content="{desc}">
<meta property="og:type" content="website">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="{base}games/{card}">
<meta property="og:url" content="{base}games/{slug}.html">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;700&family=Literata:opsz,wght@7..72,400;7..72,600&display=swap">
<link rel="stylesheet" href="game.css">
</head>
<body>
<div class="wrap">
<header class="bar"><a class="name" href="../index.html">Paweł Garycki</a><nav><a href="../index.html#{sec}">← {Sec}</a></nav></header>
<main>
<section class="hero">
  <img class="card" src="{card}" alt="{card_alt}">
  <div class="intro">
    <span class="tag">{tag}</span>
    <h1>{title}</h1>
    <p class="pitch">{pitch}</p>
    {facts}
    {cred}
    {actions}
    <div class="share" aria-label="Share this page"><span>Share</span>
      <a data-s="x" rel="noopener" target="_blank">X</a><a data-s="bsky" rel="noopener" target="_blank">Bluesky</a><a data-s="fb" rel="noopener" target="_blank">Facebook</a><a data-s="li" rel="noopener" target="_blank">LinkedIn</a><a data-s="rd" rel="noopener" target="_blank">Reddit</a><button type="button" data-s="copy">Copy link</button>
    </div>
  </div>
</section>
{show}{deck}<p class="foot">{getpdf}<a href="../index.html#{sec}">All {sec}</a></p>
</main>
</div>
<script>
(function(){{var u=encodeURIComponent(location.href.split('#')[0]),t=encodeURIComponent(document.title);
var m={{x:'https://x.com/intent/post?url='+u+'&text='+t,bsky:'https://bsky.app/intent/compose?text='+t+'%20'+u,
fb:'https://www.facebook.com/sharer/sharer.php?u='+u,li:'https://www.linkedin.com/sharing/share-offsite/?url='+u,rd:'https://www.reddit.com/submit?url='+u+'&title='+t}};
document.querySelectorAll('.share a[data-s]').forEach(function(a){{a.href=m[a.dataset.s]}});
var b=document.querySelector('.share button');b.addEventListener('click',function(){{var l=location.href.split('#')[0];
(navigator.clipboard?navigator.clipboard.writeText(l):Promise.reject()).then(function(){{b.textContent='Link copied'}},function(){{prompt('Copy this link',l)}})}})}})();
</script>
</body>
</html>
'''

def build(slug, g):
    pdf = g.get('pdf')   # a game without a presentation yet has only its pictures ("show")
    names = slides(slug, pdf) if pdf else []
    n = len(names)
    v = V(pdf) if pdf else ''
    figs = '\n'.join(f'<figure id="p{i}"><img src="{slug}/{nm}?v={v}" alt="Page {i} of {n}" loading="{"eager" if i < 3 else "lazy"}" width="1600" height="900"><figcaption><a href="#p{i}">{i}</a> / {n}</figcaption></figure>'
                     for i, nm in enumerate(names, 1))
    facts = ('<ul class="facts">' + ''.join(f'<li>{E(f)}</li>' for f in g.get('facts', [])) + '</ul>') if g.get('facts') else ''
    cred = f'<p class="cred">{E(g["cred"])}</p>' if g.get('cred') else ''
    if g.get('minor'):   # smaller credits under the main one
        cred += ''.join(f'<p class="cred minor">{E(t)}</p>' for t in g['minor'])
    if g.get('links'):   # outside pages worth a visit: {"lead": text, "items": [{"text", "href"}]}
        L = g['links']; cred += '<p class="cred">' + E(L['lead']) + ' ' + ' · '.join(f'<a href="{E(i["href"])}" rel="noopener" target="_blank">{E(i["text"])}</a>' for i in L['items']) + '</p>'
    show = ''
    if g.get('show'):   # wide pictures above the slides: {"img", "alt", "caption"}; and if wanted "title", "text", "more" (a list of such pictures), "label" (under them all)
        S = g['show']; w, h = Image.open(os.path.join(G, S['img'])).size
        def wide(p): W, H = Image.open(os.path.join(G, p['img'])).size; return f'<figure><img src="{p["img"]}?v={V(p["img"])}" alt="{E(p["alt"])}" loading="lazy" width="{W}" height="{H}"><figcaption class="long">{E(p["caption"])}</figcaption></figure>'
        news = (f'<div class="news"><h2>{E(S["title"])}</h2><p>{E(S["text"])}</p></div>' if S.get('text') else '')
        more = ''.join('\n' + wide(p) for p in S.get('more', [])) + (f'\n<p class="label">{E(S["label"])}</p>' if S.get('label') else '')
        show = f'<section class="deck" aria-label="New pictures"><figure><img src="{g["show"]["img"]}?v={V(g["show"]["img"])}" alt="{E(g["show"]["alt"])}" width="{w}" height="{h}"><figcaption class="long">{E(g["show"]["caption"])}</figcaption></figure>{more}</section>\n'
        show = (f'<section class="deck">{news}</section>\n' if news else '') + show
    also = ''.join(f' <a class="btn alt" href="{E(a["href"])}">{E(a["text"])}</a>' for a in g.get('also', [])); play = f'<a class="btn" href="{E(g["play"])}">Play in the browser</a> ' if g.get('play') else ''; deck = getpdf = ''
    if pdf:
        href, size = pdf + '?v=' + v, f'{os.path.getsize(os.path.join(G, pdf)) / 1e6:.1f} MB'
        actions = f'<p class="actions">{play}<a class="{"btn alt" if play else "btn"}" href="{href}" download>Download the presentation (PDF, {size})</a>{also}</p>'
        deck = f'<section class="deck" aria-label="The presentation, page by page">\n{figs}\n</section>\n'; getpdf = f'<a href="{href}" download>Download the presentation (PDF, {size})</a> · '
    else: actions = f'<p class="actions">{play}{also}</p>' if play or also else ''
    sec = g.get('section', 'games')   # "section": "tools" for the pages of the Tools view
    page = PAGE.format(sec=sec, Sec=sec.capitalize(), title=E(g['title']), desc=E(g['pitch'][:280]), base=CFG['base'], card=g['card'].split('?')[0] + '?v=' + V(g['card']), slug=slug, card_alt=E(g.get('card_alt', '')), tag=E(g['tag']),
                       pitch=E(g['pitch']), facts=facts, cred=cred, actions=actions, deck=deck, getpdf=getpdf, show=show)
    open(os.path.join(G, slug + '.html'), 'w', encoding='utf-8').write(page)
    print(f'{slug}: {n} pages, {sum(os.path.getsize(os.path.join(G, slug, x)) for x in names) / 1e6:.1f} MB of pictures')

def stamp_index():
    """Give every games/ picture and PDF in the Games and Tools sections of index.html its fingerprint."""
    p = os.path.join(ROOT, 'index.html'); s = open(p, encoding='utf-8').read()
    for sec in ('<section id="v-games"', '<section id="v-tools"'):
        a = s.index(sec); b = s.index('</section>', a)
        g = re.sub(r'games/([\w.-]+\.(?:jpg|pdf))(\?v=\w+)?', lambda m: f'games/{m[1]}?v={V(m[1])}', s[a:b])
        s = s[:a] + g + s[b:]
    open(p, 'w', encoding='utf-8').write(s)

if __name__ == '__main__':
    want = sys.argv[1:] or list(CFG['pages'])
    for s in want: build(s, CFG['pages'][s])
    stamp_index()
