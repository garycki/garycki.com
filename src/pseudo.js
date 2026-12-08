// Pseudo-power x (*) y = Ainv(log2(2^A(x)+2^A(y))), A the regular Abel function of x^x at 1 (F33). Double precision.
// Needs OM.W from opmath.js.
const PP=(()=>{
const C=[-1/3,5/24,-409/2160,379/1920,-32831/151200,43553/181440,-6524173/25401600,14971501/58060800,-4670083/19595520];
const U0=0.03;
const alpha=v=>{let s=-1/v+0.5*Math.log(v),p=v;for(const c of C){s+=c*p;p*=v;}return s;};
const ssqrtm1=v=>Math.expm1(OM.W(Math.log1p(v)));           // x-1 where x^x = 1+v
const A=x=>{let v=x-1,k=0;while(v>U0){v=ssqrtm1(v);k++;}return alpha(v)+k;};
const Ainv=t=>{let k=0;const top=alpha(U0);while(t-k>top)k++;let lo=1e-9,hi=U0;const y=t-k;
  for(let i=0;i<200;i++){const m=(lo+hi)/2;(alpha(m)<y)?lo=m:hi=m;}let v=(lo+hi)/2;
  for(let i=0;i<k;i++){v=Math.expm1((1+v)*Math.log1p(v));if(!isFinite(v))return Infinity;}return 1+v;};
const star=(x,y)=>{const a=A(x),b=A(y),m=Math.max(a,b);return Ainv(m+Math.log2(2**(a-m)+2**(b-m)));};
const bt=(a,t)=>Ainv(A(a)+Math.log2(t));                      // balanced tetration a[4]t
const Q=(x,y)=>Ainv((A(x**y)+A(y**x))/2);                     // regular mean of the two powers
return {A,Ainv,star,bt,Q};})();
if(typeof module!=='undefined')module.exports=PP;
