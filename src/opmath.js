// Operational Manifold: numerics (double precision)
const OM=(()=>{
const {exp,log,sqrt,abs}=Math;
function W(x){ // principal Lambert W, x>=-1/e
  if(x===0)return 0; let w=x<1?x*(1-x):log(x)-log(log(x)+1e-300); if(x<=1&&x>0)w=0.5*x; if(x>3)w=log(x)-log(log(x));
  for(let i=0;i<60;i++){const e=exp(w),f=w*e-x,wp=e*(w+1),d=f/(wp-(w+2)*f/(2*w+2));w-=d;if(abs(d)<=1e-16*(1+abs(w)))break;}
  return w;}
const AM=(a,b)=>(a+b)/2, GM=(a,b)=>sqrt(a*b);
const K3=(a,b)=>sqrt(a*b*log(a)*log(b));
const M3=(a,b)=>exp(W(K3(a,b)));
function protocol(M,N,a,b,trace){let t=[[a,b]];for(let i=0;i<80;i++){const a2=M(a,b),b2=N(a,b);a=a2;b=b2;t.push([a,b]);if(abs(a-b)<=1e-15*abs(a))break;}return trace?t:(a+b)/2;}
const AGM=(a,b)=>protocol(AM,GM,a,b), SHM=(a,b)=>protocol(GM,M3,a,b);
const Cpow=(a,b)=>exp(sqrt(a*b*log(a)*log(b)));
const Apow=(a,b)=>exp(log(a)*log(b));
const AGMOp=(a,b)=>AGM(a+b,a*b), SHO=(a,b)=>SHM(a*b,Cpow(a,b));
const LSE=(x,y)=>{const m=Math.max(x,y);return m+log(exp(x-m)+exp(y-m));};
const room3=(x,y)=>(x>Math.E&&y>Math.E)?exp(exp(exp(log(log(log(x)))+log(log(log(y)))))):NaN;
function invInc(f,y,lo,hi){for(let i=0;i<200;i++){const m=(lo+hi)/2;(f(m)<y)?lo=m:hi=m;}return (lo+hi)/2;}
const M32=(a,b)=>invInc(x=>AGM(2*x,x*x),AGMOp(a,b),Math.min(a,b),Math.max(a,b));
const M52=(a,b)=>invInc(x=>SHM(x*x,Math.pow(x,x)),SHO(a,b),Math.min(a,b),Math.max(a,b));
return {W,AM,GM,K3,M3,protocol,AGM,SHM,Cpow,Apow,AGMOp,SHO,LSE,room3,M32,M52};})();
if(typeof module!=='undefined')module.exports=OM;
