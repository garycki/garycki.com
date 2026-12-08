(function(){
const O=OM, $=id=>document.getElementById(id);
const fmt=v=>{if(!isFinite(v))return'—';const a=Math.abs(v);if(a>=1e9||a<1e-4&&a>0)return v.toExponential(6).replace('e+','×10^').replace(/×10\^(\d+)/,(m,e)=>'×10'+[...e].map(d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join(''));return Number(v.toPrecision(11)).toString();};
const cell=(cls,nm,fx,v)=>`<div class="cell ${cls}${isFinite(v)?'':' na'}"><div class="nm">${nm}</div><div class="fx">${fx}</div><div class="val">${fmt(v)}</div></div>`;
function ladder(a,b){
  const E=Math.E, room3=O.room3(a,b);
  const rows=[
   ['4',cell('', 'Room 3','exp³(ℓ₃a + ℓ₃b), on a, b > e',room3),cell('na','Rank 4','C₄: not computed here',NaN)],
   ['3',cell('fork','Room 2 · Apow','exp(ln a · ln b)',O.Apow(a,b)),cell('fork','Rank 3 · Cpow','exp √(ab ln a ln b)',O.Cpow(a,b))],
   ['5/2',cell('half','Between rooms (Halbzeug)','√(ab · Apow(a,b))',Math.sqrt(a*b*O.Apow(a,b))),cell('half','Rank 5/2 · SHO','SHM(ab, Cpow(a,b))',O.SHO(a,b))],
   ['2',cell('shared','Room 1 = Rank 2 · multiplication','a × b',a*b)],
   ['3/2',cell('half','Between rooms (Halbzeug)','√((a + b) ab)',Math.sqrt((a+b)*a*b)),cell('half','Rank 3/2 · Gauss','AGM(a + b, ab)',O.AGMOp(a,b))],
   ['1',cell('shared','Room 0 = Rank 1 · addition','a + b',a+b)],
   ['0',cell('','Room −1 · log-sum-exp','ln(eᵃ + eᵇ)',O.LSE(a,b)),cell('na','','HyperCore rank zero: see M13b',NaN)]];
  $('om-ladder').innerHTML='<div class="lh">Rank</div><div class="lh">Symmetric Core</div><div class="lh">HyperCore</div>'+rows.map(r=>`<div class="rk">${r[0]}</div>${r.slice(1).join('')}`).join('');
}
function laws(a,b,c){
  const tests=[
   ['Apow · room 2',O.Apow,true],['Cpow · rank 3',O.Cpow,true],['Power aᵇ',(x,y)=>Math.pow(x,y),false]];
  const rel=(x,y)=>Math.abs(x-y)<=1e-9*Math.max(Math.abs(x),Math.abs(y));
  $('om-laws').innerHTML=tests.map(([n,f])=>{
    const ab=f(a,b),ba=f(b,a),l=f(f(a,b),c),r=f(a,f(b,c)),d=f(a,a);
    const mark=t=>t?'<span class="ok">✓</span>':'<span class="no">✗</span>';
    return `<div class="law"><h3>${n}</h3><table>
     <tr><td>a∘b</td><td class="v">${fmt(ab)}</td></tr><tr><td>b∘a ${mark(rel(ab,ba))}</td><td class="v">${fmt(ba)}</td></tr>
     <tr><td>(a∘b)∘c</td><td class="v">${fmt(l)}</td></tr><tr><td>a∘(b∘c) ${mark(rel(l,r))}</td><td class="v">${fmt(r)}</td></tr>
     <tr><td>a∘a vs aᵃ ${mark(rel(d,Math.pow(a,a)))}</td><td class="v">${fmt(d)}</td></tr></table></div>`}).join('');
}
function means(a,b){
  const L=[['AM','1',O.AM(a,b)],['AGM','3/2',O.AGM(a,b),1],['GM','2',O.GM(a,b)],['SHM','5/2',O.SHM(a,b),1],['M₃','3',O.M3(a,b)]];
  const lo=Math.min(a,b),hi=Math.max(a,b),w=v=>hi>lo?Math.max(2,100*(v-lo)/(hi-lo)):50;
  $('om-means').innerHTML='<span class="tag">Protocol chain, rank 1 → 3</span>'+L.map(([n,r,v,h])=>`<div class="mrow${h?' h':''}"><span class="mn">${n} <span class="meta">${r}</span></span><span class="bar"><i style="width:${w(v)}%"></i></span><span class="mv">${fmt(v)}</span></div>`).join('')
   +`<p class="mini" style="margin-top:10px">Off the diagonal AM > AGM > GM > SHM > M₃. The half-rank operations store their own means, which are not the protocol means: M<sub>3/2</sub> = ${fmt(O.M32(a,b))}, M<sub>5/2</sub> = ${fmt(O.M52(a,b))}.</p>`;
  const t=O.protocol(O.GM,O.M3,a,b,true),fin=O.SHM(a,b).toPrecision(16);
  const hl=s=>{let k=0;while(k<s.length&&s[k]===fin[k])k++;return `<b>${s.slice(0,k)}</b>${s.slice(k)}`;};
  $('om-trace').innerHTML=t.slice(0,7).map((p,i)=>`${String(i).padStart(2)}  ${hl(p[0].toPrecision(16))}  ${hl(p[1].toPrecision(16))}`).join('\n');
}
function plot(){
  const S=$('om-plot'),W=640,H=380,m={l:44,r:14,t:12,b:30},x0=1,x1=3.2,y0=0,y1=12;
  const X=x=>m.l+(x-x0)/(x1-x0)*(W-m.l-m.r),Y=y=>H-m.b-(y-y0)/(y1-y0)*(H-m.t-m.b);
  const css=getComputedStyle(document.documentElement),c=n=>css.getPropertyValue(n).trim();
  const F=[['x + x · rank 1',x=>2*x,c('--muted')],['rank 3/2',x=>O.AGM(2*x,x*x),c('--lit')],['x · x · rank 2',x=>x*x,c('--ink')],['rank 5/2',x=>O.SHM(x*x,Math.pow(x,x)),c('--lit'),'7 4'],['xˣ · rank 3',x=>Math.pow(x,x),c('--math')],['Apow(x,x) · room 2',x=>O.Apow(x,x),c('--games'),'2 4']];
  let g='';for(let y=0;y<=12;y+=2)g+=`<line x1="${m.l}" x2="${W-m.r}" y1="${Y(y)}" y2="${Y(y)}" stroke="${c('--rule')}"/><text x="${m.l-8}" y="${Y(y)+4}" text-anchor="end">${y}</text>`;
  for(let x=1;x<=3;x+=.5)g+=`<text x="${X(x)}" y="${H-10}" text-anchor="middle">${x}</text>`;
  F.forEach(([n,f,col,da])=>{let d='';for(let i=0;i<=110;i++){const x=x0+(x1-x0)*i/110,y=f(x);if(y>y1+1)break;d+=(d?'L':'M')+X(x).toFixed(1)+' '+Y(Math.min(y,y1+1)).toFixed(1);}
    g+=`<path clip-path="url(#om-clip)" d="${d}" fill="none" stroke="${col}" stroke-width="2.2" ${da?`stroke-dasharray="${da}"`:''}/>`;});
  g+=`<circle cx="${X(2)}" cy="${Y(4)}" r="5" fill="none" stroke="${c('--ink')}" stroke-width="2"/><text x="${X(2)+9}" y="${Y(4)+16}" style="fill:${c('--ink')}">(2, 4)</text>`;
  S.innerHTML=`<defs><clipPath id="om-clip"><rect x="${m.l}" y="${m.t}" width="${W-m.l-m.r}" height="${H-m.t-m.b}"/></clipPath></defs><g>${g}</g>`;
  $('om-legend').innerHTML=F.map(([n,,col,da])=>`<span><svg width="22" height="8" aria-hidden="true"><line x1="0" x2="22" y1="4" y2="4" stroke="${col}" stroke-width="2.4" ${da?`stroke-dasharray="${da}"`:''}/></svg> ${n}</span>`).join('');
}
const A=$('om-a'),B=$('om-b'),C=$('om-c');
function run(){let a=+A.value,b=+B.value,c=+C.value;const bad=[a,b,c].some(v=>!(v>1)||v>60);
  $('om-warn').hidden=!bad;if(bad){$('om-warn').textContent='Use numbers above 1 (and at most 60): Cpow and Apow are defined on (1, ∞).';return;}
  ladder(a,b);laws(a,b,c);means(a,b);}
[A,B,C].forEach(e=>e.addEventListener('input',run));
document.querySelectorAll('.presets button').forEach(bt=>bt.addEventListener('click',()=>{const [a,b,c]=bt.dataset.p.split(',');A.value=a;B.value=b;C.value=c;run();}));
let plotted=false;window.OMshow=()=>{run();if(!plotted){plot();plotted=true;}};
try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{if(plotted)plot();});}catch(e){}
})();
