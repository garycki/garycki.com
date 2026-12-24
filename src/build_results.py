# Generates standalone, indexable result pages into ../results/. Run: python3 -I build_results.py
import json,os,html
HERE=os.path.dirname(os.path.abspath(__file__));OUT=os.path.join(HERE,'..','mathematics','results')
W={w['c']:w for w in json.load(open(os.path.join(HERE,'..','works.json')))}
OPM=open(os.path.join(HERE,'opmath.js')).read().replace("if(typeof module!=='undefined')module.exports=OM;","")
BASE='https://garycki.com/mathematics/'
CSS='''
:root{--paper:#f6f7f9;--ink:#17202b;--muted:#56606c;--rule:#d9dee5;--math:#2f5d8a;--card:#fff;--display:"Archivo",system-ui,sans-serif;--body:"Literata",Georgia,serif;--mono:"IBM Plex Mono",ui-monospace,monospace}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--paper:#11161d;--ink:#e7ebf0;--muted:#9aa4b1;--rule:#26303c;--math:#86b4e0;--card:#171e27;color-scheme:dark}}
:root[data-theme="dark"]{--paper:#11161d;--ink:#e7ebf0;--muted:#9aa4b1;--rule:#26303c;--math:#86b4e0;--card:#171e27;color-scheme:dark}
*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font:17px/1.62 var(--body);padding:0 max(16px,env(safe-area-inset-right,0px)) 64px max(16px,env(safe-area-inset-left,0px))}
.wrap{max-width:720px;margin:0 auto}a{color:inherit}a:focus-visible,button:focus-visible,input:focus-visible{outline:2px solid var(--math);outline-offset:3px}
header{display:flex;gap:8px 18px;flex-wrap:wrap;align-items:baseline;padding:12px 0;border-bottom:1px solid var(--rule);font:500 15px var(--display)}
header .name{font-weight:700;font-size:18px;text-decoration:none;margin-right:auto}header a{text-decoration:none;color:var(--muted)}
h1,h2{font-family:var(--display);line-height:1.2;text-wrap:balance}h1{font-size:clamp(26px,5vw,36px);margin:34px 0 8px}h2{font-size:20px;margin:32px 0 8px}
.kick{font:500 12px var(--display);letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin-top:30px}
.lede{font-size:18px;color:var(--muted)}
.thm{background:var(--card);border:1px solid var(--rule);border-left:4px solid var(--math);border-radius:6px;padding:14px 18px;margin:14px 0}
.thm p{margin:.5em 0}.thm .lab{font:600 14px var(--display);color:var(--math)}
.eq{font:17px var(--mono);margin:10px 0;overflow-x:auto;white-space:nowrap}@media (max-width:640px){.eq{font-size:15px;white-space:normal}}
dl.facts{display:grid;grid-template-columns:8.5em minmax(0,1fr);gap:6px 14px;font-size:15.5px;border-top:1px solid var(--rule);padding-top:12px}
dl.facts dt{font:500 13px var(--display);color:var(--muted);text-transform:uppercase;letter-spacing:.05em;padding-top:3px}dl.facts dd{margin:0;overflow-wrap:anywhere;min-width:0}
.calc{background:var(--card);border:1px solid var(--rule);border-radius:6px;padding:14px 16px}
.calc label{font-size:16px;margin-right:14px;display:inline-block;margin-bottom:8px}.calc input{width:6.5em;font:500 16px var(--mono);padding:6px 8px;border:1px solid var(--rule);border-radius:6px;background:var(--paper);color:var(--ink)}
.out{font:15px/1.7 var(--mono);white-space:pre-wrap;overflow-wrap:anywhere;margin-top:6px}.out b{color:var(--math)}
pre.cite{font:13px/1.5 var(--mono);background:var(--card);border:1px solid var(--rule);border-radius:6px;padding:12px 14px;overflow-x:auto}
.plot svg{width:100%;height:auto;display:block}.plot text{font:12px var(--mono);fill:var(--muted)}input[type=range]{width:100%;accent-color:var(--math)}.verdict{font:600 16px var(--display);margin:8px 0 2px}
.small{font-size:14.5px;color:var(--muted)}footer{margin-top:48px;padding-top:14px;border-top:1px solid var(--rule);font-size:14px;color:var(--muted)}
i.v{font-style:italic;font-family:var(--body)}
'''
def link(code,ref=''): return f'<a href="https://doi.org/{W[code]["doi"]}">{code}</a>{(" "+ref) if ref else ""}'
def bib(code,key):
    w=W[code];return f'''@misc{{{key},
  author = {{Garycki, Pawe{{\\l}}}},
  title  = {{{w["t"]}}},
  year   = {{2026}},
  note   = {{{code}, version {w["v"]}}},
  doi    = {{{w["doi"]}}}
}}'''
def page(slug,title,desc,kick,body,cite_code,script='',sec='results'):
    SITE=BASE+sec+'/'
    ld={"@context":"https://schema.org","@type":"TechArticle","headline":title,"description":desc,"url":SITE+slug+".html","inLanguage":"en",
        "author":{"@type":"Person","name":"Paweł Garycki","identifier":"https://orcid.org/0009-0006-1172-6669"},
        "isBasedOn":"https://doi.org/"+W[cite_code]["doi"]}
    doc=f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{html.escape(title)} · Paweł Garycki</title>
<meta name="description" content="{html.escape(desc)}">
<link rel="canonical" href="{SITE}{slug}.html">
<meta name="author" content="Paweł Garycki"><meta name="citation_doi" content="{W[cite_code]["doi"]}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;700&family=Literata:opsz,wght@7..72,400;7..72,600&family=IBM+Plex+Mono:wght@400;500&display=swap">
<script type="application/ld+json">{json.dumps(ld,ensure_ascii=False)}</script>
<style>{CSS}</style></head><body><div class="wrap">
<header><a class="name" href="../index.html#mathematics">Paweł Garycki</a><a href="../index.html#results">All results</a><a href="../index.html#library">Library</a></header>
<main><p class="kick">{kick}</p>
<h1>{title}</h1>
{body}
<h2>How to cite</h2>
<pre class="cite">{html.escape(bib(cite_code,cite_code))}</pre>
</main>
<footer>Paweł Garycki · independent researcher · <a href="https://orcid.org/0009-0006-1172-6669">ORCID 0009-0006-1172-6669</a></footer>
</div>{script}</body></html>'''
    d=os.path.join(HERE,'..',sec);os.makedirs(d,exist_ok=True);open(os.path.join(d,slug+'.html'),'w',encoding='utf-8').write(doc)

V=lambda x:f'<i class="v">{x}</i>'
# ---------- 1. super-roots and cycles
page('super-roots-and-cycles',
 'Super-roots and cycles of the exponential have no Lambert-type closed form',
 'The equation x^x = y is solved by the Lambert W function. For x^(x^x) = y, and for every taller power tower, no closed form exists in elementary and Lambert-type functions. The same holds for cycles of period two or more of z -> B^z.',
 'Result · differential algebra, special functions',
 f'''<p class="lede">The equation {V('x')}<sup>{V('x')}</sup> = {V('y')} is solved by Lambert’s function: {V('x')} = e<sup>W(ln {V('y')})</sup>. One storey higher this stops, and it stops for good.</p>
<h2>Statement</h2>
<div class="thm"><p class="lab">Theorem (heights)</p><p>Let {V('h')} ≥ 3. The super-root of height {V('h')}, the inverse of {V('x')} ↦ {V('x')}<sup>{V('x')}<sup>⋰<sup>{V('x')}</sup></sup></sup> with {V('h')} copies of {V('x')}, lies in no tower of algebraic, exponential, logarithmic and exponential–rational steps. Such towers contain Lambert’s W, Wright’s ω, the r-Lambert functions and Mező’s generalised W.</p>
<p>More sharply: any tower that contains the super-root of height {V('h')} must adjoin it by a step of that very height. Super-roots of other heights do not help.</p></div>
<div class="thm"><p class="lab">Theorem (periods)</p><p>The fixed point of {V('z')} ↦ {V('B')}<sup>{V('z')}</sup> is one Lambert step, −W(−λ)/λ with λ = ln {V('B')}. For every {V('q')} ≥ 2, no point of a cycle of exact period {V('q')} lies in such a tower, and a tower that contains one must adjoin that very cycle.</p></div>
<p>So the special functions needed form a strict hierarchy, indexed by the period of a cycle and by the height of a super-root, as the classical hierarchy of equations solvable by radicals is indexed by degree. No genericity assumption is made.</p>
<dl class="facts">
<dt>Status</dt><dd>Proved.</dd>
<dt>Proof</dt><dd>{link('M35e','Theorem 1.2 (heights) and Corollary 9.2 (periods)')}, 17 pages, self-contained.</dd>
<dt>Rests on</dt><dd>Ax’s theorem (Ax–Schanuel), Rosenlicht’s theorem on explicit solvability, Kolchin’s differential Galois theory.</dd>
<dt>Not claimed</dt><dd>Nothing about numerical evaluation, which is easy (below). An integer value such as the super-cube root of 16 being 2 does not make the function closed-form; the theorem is about the function.</dd>
</dl>
<h2>Compute a super-root</h2>
<div class="calc"><label>height {V('h')} <input id="h" type="number" min="2" max="8" step="1" value="3"></label><label>{V('y')} <input id="y" type="number" min="1.01" step="0.1" value="10"></label>
<div class="out" id="out"></div></div>
<p class="small">Solved by bisection in double precision in your browser. Reference value: the super-cube root of 10 is 1.92358403644202733935.</p>''',
 'M35e',
 '''<script>'''+OPM+'''
(function(){const H=document.getElementById('h'),Y=document.getElementById('y'),O=document.getElementById('out');
function tower(x,h){let v=x;for(let i=1;i<h;i++){v=Math.pow(x,v);if(!isFinite(v))return Infinity;}return v;}
function run(){const h=Math.round(+H.value),y=+Y.value;if(!(h>=2&&h<=8)||!(y>1)){O.textContent='Use a height from 2 to 8 and y > 1.';return;}
 let lo=1,hi=Math.max(y,2);for(let i=0;i<200;i++){const m=(lo+hi)/2;(tower(m,h)<y)?lo=m:hi=m;}const x=(lo+hi)/2;
 let s='x = <b>'+x.toPrecision(15)+'</b>\\ncheck: tower of '+h+' copies of x = '+tower(x,h).toPrecision(15);
 if(h===2)s+='\\nLambert form e^W(ln y) = '+Math.exp(OM.W(Math.log(y))).toPrecision(15);
 else s+='\\nno Lambert-type closed form exists at this height';O.innerHTML=s;}
H.addEventListener('input',run);Y.addEventListener('input',run);run();})();</script>''')

# ---------- 2. Cpow
page('commutative-power-equational-theory',
 'A commutative power whose only identity is commutativity',
 'The operation Cpow(a,b) = exp(sqrt(ab ln a ln b)) on (1, infinity) is commutative and satisfies x o x = x^x. Its equational theory is exactly that of commutative magmas: it satisfies no identity that does not follow from commutativity.',
 'Result · universal algebra',
 f'''<p class="lede">Ordinary power is not commutative: 2<sup>3</sup> ≠ 3<sup>2</sup>. There is a natural commutative operation with the same diagonal, and its algebra can be computed exactly.</p>
<h2>Definition</h2>
<p class="eq">Cpow(a, b) = exp √(ab · ln a · ln b),   a, b &gt; 1</p>
<p>Cpow is commutative, and Cpow({V('x')}, {V('x')}) = {V('x')}<sup>{V('x')}</sup>. It is not associative.</p>
<h2>Statement</h2>
<div class="thm"><p class="lab">Theorem</p>
<p>(i) The equational theory of ((1, ∞), Cpow) is exactly the theory of commutative magmas, in every number of variables: an identity between two terms holds for all values of the variables only if it follows from commutativity.</p>
<p>(ii) For two distinct terms in one variable, the set of {V('g')} &gt; 1 at which they take equal values is discrete and closed. So outside a countable set, every {V('g')} generates a free commutative magma under Cpow.</p>
<p>(iii) For {V('m')} generators the same holds outside a countable union of proper real-analytic subsets of (1, ∞)<sup>{V('m')}</sup>, a set of measure zero and of first category.</p></div>
<dl class="facts">
<dt>Status</dt><dd>Proved.</dd>
<dt>Proof</dt><dd>{link('F30','Theorem 4.4')}; stated also as {link('S00','Theorem 2.17')}.</dd>
<dt>Context</dt><dd>Tarski’s high-school identities problem (Wilkie, Gurevič) asks which identities hold for +, × and power on the positive integers. Here the answer for one analytic operation is complete.</dd>
<dt>Not claimed</dt><dd>That every seed is free: exceptional seeds exist, and form a countable set.</dd>
</dl>
<h2>Try it</h2>
<div class="calc"><label>{V('a')} <input id="a" type="number" min="1.01" step="0.1" value="2"></label><label>{V('b')} <input id="b" type="number" min="1.01" step="0.1" value="3"></label><label>{V('c')} <input id="c" type="number" min="1.01" step="0.1" value="5"></label>
<div class="out" id="out"></div></div>''',
 'F30',
 '''<script>'''+OPM+'''
(function(){const g=id=>document.getElementById(id),O=g('out');const f=v=>Number(v.toPrecision(12)).toString();
function run(){const a=+g('a').value,b=+g('b').value,c=+g('c').value;if(![a,b,c].every(v=>v>1&&v<60)){O.textContent='Use numbers above 1 (at most 60).';return;}
 const C=OM.Cpow;O.innerHTML='Cpow(a,b) = <b>'+f(C(a,b))+'</b>   Cpow(b,a) = '+f(C(b,a))+'\\nCpow(a,a) = '+f(C(a,a))+'   a^a = '+f(Math.pow(a,a))+'\\n(a∘b)∘c = '+f(C(C(a,b),c))+'\\na∘(b∘c) = '+f(C(a,C(b,c)))+'   (not associative)';}
['a','b','c'].forEach(i=>g(i).addEventListener('input',run));run();})();</script>''')

# ---------- 3. SHM
page('gauss-type-mean-with-lambert-w',
 'A Gauss-type mean built from the geometric mean and Lambert’s W',
 'The symmetric hyperelliptic mean SHM(a,b) is the common limit of a_{n+1} = sqrt(a_n b_n), b_{n+1} = exp(W(sqrt(a_n b_n ln a_n ln b_n))). It converges quadratically, lies strictly below the geometric mean, and SHM(2,3) = 2.43436707766... (OEIS A402539).',
 'Result · means and iteration',
 f'''<p class="lede">Gauss ran the arithmetic mean against the geometric mean and found an elliptic integral. Run the geometric mean against the next mean on the same ladder and a new mean appears, computed as fast as Gauss’s.</p>
<h2>Definition</h2>
<p>For {V('a')}, {V('b')} ≥ 1 iterate</p>
<p class="eq">a′ = √(ab),   b′ = e<sup>W(K)</sup>,   K = √(ab · ln a · ln b),</p>
<p>where W is Lambert’s function. The second leg, M₃({V('a')}, {V('b')}) = e<sup>W(K)</sup>, is the number {V('m')} with {V('m')}<sup>{V('m')}</sup> = Cpow({V('a')}, {V('b')}). Both legs converge to one limit, SHM({V('a')}, {V('b')}).</p>
<h2>Statements</h2>
<div class="thm"><p class="lab">Proved</p>
<p>(i) SHM is a continuous symmetric mean, increasing in each argument, and off the diagonal</p>
<p class="eq">AM &gt; AGM &gt; GM &gt; SHM &gt; M₃.</p>
<p>(ii) Convergence is quadratic, as for Gauss’s mean.</p>
<p>(iii) With α = ln {V('a')}, β = ln {V('b')}, one step multiplies K² by exactly AM(α, β)/GM(α, β) ≥ 1. So K increases strictly off the diagonal and converges to {V('L')} ln {V('L')}, {V('L')} = SHM({V('a')}, {V('b')}).</p>
<p>(iv) SHM is not a quasi-arithmetic mean.</p></div>
<div class="thm"><p class="lab">Open</p><p>Is SHM({V('a')}, {V('b')}) a period of a curve of genus two, as AGM is a period of an elliptic curve? This conjecture gives the mean its name.</p></div>
<dl class="facts">
<dt>Status</dt><dd>(i)–(iv) proved; the genus-two reading is a conjecture.</dd>
<dt>Proof</dt><dd>{link('S03')} and {link('M12a')}, chapter on the Symmetric Hyperelliptic Mean; the recursion in {link('M40a')}.</dd>
<dt>Rests on</dt><dd>Gauss’s compound of two means (Gauss 1818; Lehmer 1971; Borwein and Borwein 1987).</dd>
<dt>Constant</dt><dd>SHM(2, 3) = 2.4343670776631805127592350185899850116656…, <a href="https://oeis.org/A402539">OEIS A402539</a>.</dd>
</dl>
<h2>Compute it</h2>
<div class="calc"><label>{V('a')} <input id="a" type="number" min="1" step="0.1" value="2"></label><label>{V('b')} <input id="b" type="number" min="1" step="0.1" value="3"></label>
<div class="out" id="out"></div></div>
<p class="small">Double precision, in your browser. The matching digits of the two legs double at each step.</p>''',
 'S03',
 '''<script>'''+OPM+'''
(function(){const g=id=>document.getElementById(id),O=g('out');
function run(){const a=+g('a').value,b=+g('b').value;if(!(a>=1&&b>=1&&a<1e6&&b<1e6)){O.textContent='Use numbers from 1 upward.';return;}
 const t=OM.protocol(OM.GM,OM.M3,a,b,true),L=OM.SHM(a,b),fin=L.toPrecision(16);
 const hl=s=>{let k=0;while(k<s.length&&s[k]===fin[k])k++;return '<b>'+s.slice(0,k)+'</b>'+s.slice(k)};
 O.innerHTML=t.slice(0,7).map((p,i)=>i+'  '+hl(p[0].toPrecision(16))+'  '+hl(p[1].toPrecision(16))).join('\\n')+'\\n\\nSHM = <b>'+fin+'</b>\\nAM '+OM.AM(a,b).toPrecision(11)+' > AGM '+OM.AGM(a,b).toPrecision(11)+' > GM '+OM.GM(a,b).toPrecision(11)+' > SHM > M₃ '+OM.M3(a,b).toPrecision(11);}
['a','b'].forEach(i=>g(i).addEventListener('input',run));run();})();</script>''')


# ---------- Learn: power tower
page('infinite-power-tower',
 'When does an infinite power tower converge?',
 'The infinite power tower x^x^x^... converges exactly for e^(-e) <= x <= e^(1/e), about 0.066 to 1.4447 (Euler). Its limit is exp(-W(-ln x)) with the Lambert W function. Interactive calculator, the two-cycle below the window, and what happens one operation higher.',
 'Learn · classical',
 f"""<p class="lede">Write {V('x')}, then {V('x')}<sup>{V('x')}</sup>, then {V('x')}<sup>{V('x')}<sup>{V('x')}</sup></sup>, and keep going. Euler found exactly when this settles down.</p>
<h2>The answer</h2>
<div class="thm"><p class="lab">Theorem (Euler, 1778)</p><p>The sequence {V('x')}, {V('x')}<sup>{V('x')}</sup>, {V('x')}<sup>{V('x')}<sup>{V('x')}</sup></sup>, … converges if and only if</p>
<p class="eq">e<sup>−e</sup> ≤ x ≤ e<sup>1/e</sup>,   that is   0.065988… ≤ x ≤ 1.444667…</p>
<p>The limit {V('y')} satisfies {V('y')} = {V('x')}<sup>{V('y')}</sup> and is given by Lambert’s function:</p>
<p class="eq">y = e<sup>−W(−ln x)</sup></p>
<p>It runs from 1/e at the lower end to e at the upper end.</p></div>
<h2>Try it</h2>
<div class="calc"><label for="x">base {V('x')} <input id="xn" type="number" min="0.01" max="2" step="0.001" value="1.4142"></label>
<input id="x" type="range" min="0.01" max="1.6" step="0.001" value="1.4142" aria-label="base x">
<p class="verdict" id="verdict"></p><div class="out" id="out"></div>
<div class="plot"><svg id="plot" viewBox="0 0 640 260" role="img" aria-label="The first 40 terms of the power tower sequence"></svg></div></div>
<h2>Three regimes</h2>
<p><strong>Inside the window</strong> the terms converge. For 1 &lt; {V('x')} ≤ e<sup>1/e</sup> they rise to the limit; for {V('x')} &lt; 1 they oscillate around it and close in.</p>
<p><strong>Above e<sup>1/e</sup></strong> the equation {V('y')} = {V('x')}<sup>{V('y')}</sup> has no real solution and the terms grow without bound.</p>
<p><strong>Below e<sup>−e</sup></strong> the fixed point still exists but repels. The even and odd terms converge to two different numbers, a cycle of period two of the map {V('z')} ↦ {V('x')}<sup>{V('z')}</sup>.</p>
<p>A classical trap: at {V('x')} = √2 the equation {V('y')} = {V('x')}<sup>{V('y')}</sup> has two solutions, 2 and 4. The tower converges to 2. The value 4 is a fixed point too, but a repelling one.</p>
<h2>Two things my work adds</h2>
<p><strong>The two-cycle has no formula of this kind.</strong> The limit inside the window is one Lambert step. The two numbers of the cycle below the window are not: no point of a cycle of period two or more of {V('z')} ↦ {V('B')}<sup>{V('z')}</sup> can be written with elementary and Lambert-type functions. See <a href="../results/super-roots-and-cycles.html">the result page</a>.</p>
<p><strong>One operation higher, the window widens.</strong> Iterating tetration in the same way (pentation) needs tetration at real heights, and several extensions exist. For every monotone one, the window of convergence reaches strictly beyond e<sup>1/e</sup>, and it never passes 2; within those limits its upper end depends on the extension chosen ({link('F29','Theorem 2.6')}).</p>
<dl class="facts">
<dt>Sources</dt><dd>L. Euler, <i>De formulis exponentialibus replicatis</i>, Acta Acad. Sci. Petropolitanae 1 (1778), 38–60. R. A. Knoebel, Exponentials reiterated, Amer. Math. Monthly 88 (1981), 235–252. R. M. Corless et al., On the Lambert W function, Adv. Comput. Math. 5 (1996), 329–359.</dd>
</dl>""",
 'F29',
 """<script>"""+OPM+r"""
(function(){const g=id=>document.getElementById(id),S=g('x'),N=g('xn'),lo=Math.exp(-Math.E),hi=Math.exp(1/Math.E);
function seq(x,n){const a=[x];for(let i=1;i<n;i++){const v=Math.pow(x,a[i-1]);a.push(v);if(!isFinite(v)||v>1e6)break;}return a;}
function draw(a){const W=640,H=260,m={l:44,r:12,t:10,b:26},n=40;const fin=a.filter(v=>isFinite(v));let y1=Math.min(Math.max(...fin)*1.08,8),y0=0;
 const X=i=>m.l+i/(n-1)*(W-m.l-m.r),Y=v=>H-m.b-(Math.min(v,y1)-y0)/(y1-y0)*(H-m.t-m.b),c=k=>getComputedStyle(document.documentElement).getPropertyValue(k).trim();
 let s='';for(let k=0;k<=4;k++){const v=y0+(y1-y0)*k/4;s+=`<line x1="${m.l}" x2="${W-m.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="${c('--rule')}"/><text x="${m.l-6}" y="${Y(v)+4}" text-anchor="end">${v.toFixed(2)}</text>`;}
 s+=`<text x="${m.l}" y="${H-6}">term 1</text><text x="${W-m.r}" y="${H-6}" text-anchor="end">term 40</text>`;
 s+=`<polyline fill="none" stroke="${c('--math')}" stroke-width="1.5" points="${a.map((v,i)=>X(i).toFixed(1)+','+Y(v).toFixed(1)).join(' ')}"/>`;
 s+=a.map((v,i)=>`<circle cx="${X(i).toFixed(1)}" cy="${Y(v).toFixed(1)}" r="2.6" fill="${c('--math')}"/>`).join('');g('plot').innerHTML=s;}
function run(x){if(!(x>0&&x<=2))return;const a=seq(x,40),L=Math.log(x);let v,o;
 if(x>hi*(1+1e-12)){v='Diverges: x is above e^(1/e) = 1.444667…';o='terms: '+a.slice(0,6).map(t=>t.toPrecision(6)).join(', ')+', …';}
 else if(x<lo*(1-1e-12)){const b=seq(x,4000),p=b[b.length-1],q=b[b.length-2];v='Two-cycle: x is below e^(−e) = 0.065988…';o='even and odd terms tend to <b>'+Math.min(p,q).toPrecision(10)+'</b> and <b>'+Math.max(p,q).toPrecision(10)+'</b>\nrepelling fixed point between them: '+Math.exp(-OM.W(-L)).toPrecision(10);}
 else{const y=Math.exp(-OM.W(-L));v='Converges';o='limit y = e^(−W(−ln x)) = <b>'+y.toPrecision(13)+'</b>\ncheck: x^y = '+Math.pow(x,y).toPrecision(13)+'\nterm 40 = '+a[a.length-1].toPrecision(13);}
 g('verdict').textContent=v;g('out').innerHTML=o;draw(a);}
S.addEventListener('input',()=>{N.value=S.value;run(+S.value)});N.addEventListener('input',()=>{S.value=N.value;run(+N.value)});run(+N.value);})();</script>""",sec='learn')
print('built')
