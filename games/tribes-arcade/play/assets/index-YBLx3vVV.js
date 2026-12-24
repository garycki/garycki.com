(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();function e(e){let t=e|0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var t=1/60,n=(e,t,n)=>Math.max(t,Math.min(n,e)),r=(e,t)=>((t-e)%6.28318+9.42478)%6.28318-3.14159,i=(e,t)=>t[Math.floor(e()*t.length)],a={raider:{hp:58,speed:4.2,dmg:13,r:.45,wind:.55,reach:2,rest:.75},archer:{hp:42,speed:3.6,dmg:12,r:.45,wind:.95,reach:24,rest:1.3},wolf:{hp:36,speed:7.4,dmg:11,r:.5,wind:.36,reach:5.2,rest:.9},brute:{hp:200,speed:3.1,dmg:30,r:.8,wind:.85,reach:2.9,rest:1.5},drone:{hp:30,speed:5,dmg:12,r:.5,wind:.85,reach:17,rest:1.4},captain:{hp:170,speed:4.4,dmg:18,r:.5,wind:.5,reach:2.2,rest:.6},mammoth:{hp:320,speed:4.6,dmg:34,r:2,wind:.8,reach:4.4,rest:1.6},warden:{hp:110,speed:3.4,dmg:15,r:.5,wind:.8,reach:24,rest:1.2},watcher:{hp:999,speed:4.9,dmg:24,r:.7,wind:0,reach:1.9,rest:2.2},kin:{hp:99,speed:7.2,dmg:22,r:.5,wind:0,reach:1.9,rest:1.1}},o=[{time:.36,at:.14,dmg:24,arc:1.25},{time:.36,at:.14,dmg:26,arc:1.25},{time:.58,at:.27,dmg:48,arc:1.5}],s=.46,c=.34,l=class n{site;me;pal;palSpec;foes=[];shots=[];caches;marks;loot={food:0,parts:0,medicine:0,bolts:0};load=0;bolts;t=0;kills=0;leaving=0;over=null;deeds=[];events=[];r;ids=0;queued=!1;waved=0;fallen=0;fever=0;kin=[];halt={at:-99,next:7};beat={next:7,r:0,hit:new Set};strikes=[];rained=3.5;eyes=0;sink=0;calm=!1;guard=1;stores;stand;hitBy=new Set;constructor(t,n={}){this.site=t,this.r=e(t.seed*31+5),this.bolts=n.bolts??5,this.stores=n.stores??9,this.stand=!!t.waves;let r=t.spawn;this.me=this.actor(`me`,r.x,r.z,r.yaw,n.hp??100,.42),this.me.max=100,n.pal&&(this.palSpec=n.pal,this.pal=this.actor(`pal`,r.x-1.6,r.z+1,r.yaw,n.pal.hp??90,.42),this.pal.max=90);for(let e of t.kin??[])this.kin.push(Object.assign(this.actor(`kin`,e.x,e.z,0,99,.5),{deed:e.deed,free:!e.deed}));for(let e of t.foes)this.foe(e.k,e.x,e.z,e.group,e.awake,e.name);this.caches=t.caches.map(e=>({...e,got:0,done:!1})),this.marks=t.marks.map(e=>({...e,got:0,done:!1,shut:!1}))}actor(e,t,n,r,i,a){return{id:this.ids++,k:e,x:t,z:n,yaw:r,v:0,vx:0,vz:0,hp:i,max:i,r:a,st:`free`,t:0,combo:0,group:0,awake:!1,phase:0,cool:0,seen:-9,side:1,bleed:0,from:0}}foe(e,t,n,r,i=!1,o){let s=this.actor(e,t,n,this.r()*6.28,a[e].hp,a[e].r);return s.group=r,s.awake=i,s.name=o,s.cool=.4+this.r(),s.side=this.r()<.5?-1:1,this.foes.push(s),s}say(e,t,n={}){this.events.push({t:e,x:t.x,z:t.z,...n})}static live=e=>e.st!==`dead`&&e.st!==`kneel`&&e.st!==`flee`;get left(){return Math.max(0,this.site.storm-this.t)}get danger(){return this.foes.some(e=>n.live(e)&&e.awake&&e.k!==`mammoth`&&e.k!==`watcher`&&Math.hypot(e.x-this.me.x,e.z-this.me.z)<26)}get speed(){return 5.5-this.load*(this.palSpec?.skill===`driver`&&this.pal.st!==`dead`?.16:.32)-this.sink*2.4-(this.wet&&!this.firm(this.me)?1.6:0)}get tide(){if(!this.site.tide||this.calm)return 0;let e=this.t%24;return e<12?0:e<15?(e-12)/3:e<21.5?1:(24-e)/2.5}get wet(){return this.tide>.5}firm(e){return(this.site.firm??[]).some(t=>Math.hypot(t.x-e.x,t.z-e.z)<t.r)}step(e){if(this.over)return;this.t+=t;let r=this.me;r.st===`dead`?(this.fallen+=t,this.fallen>2.6&&(this.over=`fell`)):this.lead(e),this.pal&&this.follow(this.pal);for(let e of this.foes)this.think(e);for(let e of this.kin)this.run(e);this.world(),this.fly(),this.bounds(),this.hands(e),this.left<=0&&r.st!==`dead`&&!this.stand&&this.hurt(r,3.2*t,0,!0);for(let e of this.site.hot)Math.hypot(e.x-r.x,e.z-r.z)<e.r&&(this.fever+=t,this.hurt(r,5*t,0,!0));let i=this.pal;this.palSpec?.skill===`healer`&&i.st!==`down`&&i.st!==`dead`&&!this.danger&&r.st!==`dead`&&(r.hp=Math.min(r.max,r.hp+2.4*t));for(let e of this.site.waves?.slice(this.waved)??[])if(this.t>e.at||this.waved&&this.t>3&&!this.foes.some(n.live)){this.waved++;for(let t of e.foes)this.foe(t.k,t.x,t.z,t.group,!0);this.say(`wave`,e.foes[0]??r,{n:this.waved});break}this.stand&&!this.over&&this.waved===this.site.waves.length&&!this.foes.some(n.live)&&(this.leaving+=t/2,this.leaving>=1&&(this.over=`left`))}world(){let e=this.site,r=this.me,i=r.st!==`dead`;if(e.tide&&!this.calm){let e=this.t%24,n=(this.t-t)%24;n<11&&e>=11&&this.say(`tide`,r),n<23&&e>=23&&this.say(`ebb`,r),this.wet&&i&&!this.firm(r)&&(this.fever+=t,this.hurt(r,9*t,0,!0))}if(e.mire&&i&&(this.sink=r.v<.9&&!this.firm(r)&&r.st===`free`?Math.min(1.4,this.sink+t*.42):Math.max(0,this.sink-t*(this.firm(r)?3:.9)),this.sink>1&&(this.hurt(r,10*t,0,!0),Math.floor(this.t*.7)!==Math.floor((this.t-.016666666666666666)*.7)&&this.say(`sink`,r))),e.star&&!this.calm){let n=this.beat,i=e.star;if(this.t>=n.next-1.6&&this.t-.016666666666666666<n.next-1.6&&this.say(`charge`,i),this.t>=n.next&&(n.r=i.r,n.next=this.t+9,n.hit.clear(),this.say(`beat`,i)),n.r){n.r+=17*t;for(let e of[r,...this.foes])if(!n.hit.has(e.id)&&e.st!==`dead`&&e.st!==`down`&&Math.hypot(e.x-i.x,e.z-i.z)<n.r){if(n.hit.add(e.id),this.shade(e))continue;let t=Math.atan2(e.x-i.x,e.z-i.z);e===r?this.hurt(e,17,t):e.awake&&e.k===`raider`&&(e.st=`hurt`,e.t=0)}n.r>38&&(n.r=0)}}if(e.rain&&i){if(this.rained-=t,this.rained<=0){this.rained=.75-Math.min(.3,this.t*.004);let e=this.r()<.42,t=this.r()*6.28,n=e?this.r()*3.5:6+this.r()*26;this.strikes.push({x:r.x+Math.sin(t)*n+(e?r.vx*1.1:0),z:r.z+Math.cos(t)*n+(e?r.vz*1.1:0),at:this.t+1.6})}this.strikes=this.strikes.filter(e=>{if(this.t<e.at)return!0;this.say(`strike`,e);let t=Math.hypot(e.x-r.x,e.z-r.z);return t<4.3&&this.hurt(r,28*(1-t/7),Math.atan2(r.x-e.x,r.z-e.z)),!1})}let o=this.foes.filter(e=>e.k===`warden`&&n.live(e)&&!e.awake);if(o.length){let e=this.halt,t=o.filter(e=>Math.hypot(e.x-r.x,e.z-r.z)<27);if(this.t>=e.next){if(t.length){e.at=this.t;let n=t[0];this.say(`halt`,n)}e.next=this.t+7.5+this.r()*3}let n=this.t-e.at;if(n>.85&&n<3.1&&i){if(r.v>1.3||r.st===`swing`||r.st===`roll`||r.st===`aim`)for(let e of t)e.cool<=0&&!this.blind(e.x,e.z,r.x,r.z)&&(e.cool=1,e.yaw=Math.atan2(r.x-e.x,r.z-e.z),this.shots.push({x:e.x+Math.sin(e.yaw)*.7,z:e.z+Math.cos(e.yaw)*.7,y:1.4,vx:Math.sin(e.yaw)*30,vz:Math.cos(e.yaw)*30,life:1.1,dmg:a.warden.dmg,mine:!1}),this.say(`zap`,e))}else n>=3.1&&n-.016666666666666666<3.1&&this.say(`pass`,t[0]??r)}}shade(e){let t=this.site.star,n=Math.atan2(t.x-e.x,t.z-e.z);for(let t=.7;t<6;t+=.5){let r=e.x+Math.sin(n)*t,i=e.z+Math.cos(n)*t;if(this.site.props.some(e=>e.k!==`star`&&!e.soft&&e.h>1.4&&u(e,r,i,.2)))return!0}return!1}sees(e){let t=this.me;return Math.hypot(e.x-t.x,e.z-t.z)<26&&Math.abs(r(this.eyes,Math.atan2(e.x-t.x,e.z-t.z)))<.85&&!this.blind(t.x,t.z,e.x,e.z)}run(e){if(e.t+=t,e.cool-=t,!e.free)return this.move(e,0,0,8);let i=this.me,o,s=24;for(let t of this.foes){if(!n.live(t)||t.k===`watcher`||t.k===`mammoth`||t.k===`warden`&&!t.awake)continue;let r=Math.hypot(t.x-e.x,t.z-e.z);r<s&&(s=r,o=t)}if(e.st===`swing`){this.move(e,Math.sin(e.yaw)*5,Math.cos(e.yaw)*5,8),e.t>.42&&(e.st=`free`,e.t=0);return}if(o){let t=Math.atan2(o.x-e.x,o.z-e.z);e.yaw+=r(e.yaw,t)*.2,s-o.r<1.7?e.cool<=0?(e.cool=1.1,e.st=`swing`,e.t=0,this.say(`snarl`,e),this.wound(o,a.kin.dmg,t,!1,`beast`)):this.walk(e,t+1.6*e.side,3):this.walk(e,t,a.kin.speed);return}let c=i.yaw+2.4+this.kin.indexOf(e)*.8,l=i.x+Math.sin(c)*3.4,u=i.z+Math.cos(c)*3.4,d=Math.hypot(l-e.x,u-e.z),f=Math.atan2(l-e.x,u-e.z);d>.8?(e.yaw+=r(e.yaw,f)*.15,this.walk(e,f,Math.min(7.2,d*2))):this.move(e,0,0,8)}lead(e){this.eyes=e.look??this.me.yaw;let n=this.me,i=Math.min(1,Math.hypot(e.x,e.z));if(n.t+=t,n.st===`swing`){let t=o[n.combo];e.hit&&n.t>.1&&(this.queued=!0),n.t-.016666666666666666<t.at&&n.t>=t.at&&this.cut(t);let r=n.t<t.at?4.2:.6;if(this.move(n,Math.sin(n.yaw)*r,Math.cos(n.yaw)*r,14),e.roll&&n.t>t.at)return this.tumble(e,i);n.t>=t.time&&(this.queued?(this.queued=!1,this.swing(n.combo<2?n.combo+1:0,e,i)):(n.st=`free`,n.t=0));return}if(n.st===`aim`){if(this.move(n,0,0,10),n.t>.24){let e=n.yaw;this.shots.push({x:n.x+Math.sin(e)*.6,z:n.z+Math.cos(e)*.6,y:1.35,vx:Math.sin(e)*34,vz:Math.cos(e)*34,life:1.1,dmg:46,mine:!0}),this.say(`twang`,n),n.st=`rest`,n.t=0}return}if(n.st===`roll`){let e=n.t<c?9.4:4;this.move(n,Math.sin(n.from)*e,Math.cos(n.from)*e,30),n.t>=s&&(n.st=`free`,n.t=0);return}if(n.st===`hurt`||n.st===`rest`){if(this.move(n,0,0,8),e.roll&&n.st===`hurt`&&n.t>.12)return this.tumble(e,i);n.t>(n.st===`hurt`?.3:.18)&&(n.st=`free`,n.t=0);return}if(e.roll)return this.tumble(e,i);if(e.hit)return this.swing(0,e,i);if(e.alt&&this.bolts>0){this.bolts--;let t=this.aimAt(i?Math.atan2(e.x,e.z):n.yaw,30,.75);t?n.yaw=Math.atan2(t.x-n.x,t.z-n.z):i&&(n.yaw=Math.atan2(e.x,e.z)),n.st=`aim`,n.t=0;return}e.alt&&this.say(`empty`,n);let a=this.speed;this.move(n,e.x*a,e.z*a,i?11:13),i>.1&&(n.yaw+=r(n.yaw,Math.atan2(e.x,e.z))*(1-Math.exp(-13*t)))}tumble(e,t){let n=this.me;n.from=t>.2?Math.atan2(e.x,e.z):n.yaw,n.yaw=n.from,n.st=`roll`,n.t=0,this.queued=!1,this.say(`roll`,n)}aimAt(e,t,n,i=this.me){let a,o=1e9;for(let s of this.foes){if(s.st===`dead`||s.st===`flee`||s.st===`kneel`&&t>4||s.k===`mammoth`&&!s.awake&&t>4)continue;let c=Math.hypot(s.x-i.x,s.z-i.z)-s.r,l=Math.abs(r(e,Math.atan2(s.x-i.x,s.z-i.z)));if(c>t||l>n)continue;let u=c+l*3;u<o&&(o=u,a=s)}return a}swing(e,t,n){let r=this.me,i=n>.2?Math.atan2(t.x,t.z):r.yaw,a=this.aimAt(i,3.4,2.1);r.yaw=a?Math.atan2(a.x-r.x,a.z-r.z):i,r.combo=e,r.st=`swing`,r.t=0,this.say(`swing`,r,{n:e})}cut(e){let t=this.me;for(let n of this.foes)n.st!==`dead`&&(Math.hypot(n.x-t.x,n.z-t.z)-n.r>2.05||Math.abs(r(t.yaw,Math.atan2(n.x-t.x,n.z-t.z)))>e.arc||this.wound(n,e.dmg,t.yaw,e.dmg>40))}wound(e,t,n,r=!1,i=`me`){if(e.st!==`dead`){if(e.k===`watcher`)e.seen=this.t+.9,this.say(`spark`,e);else if(e.k===`mammoth`&&!e.awake&&i!==`beast`&&(e.awake=!0,e.cool=.8,this.say(`roar`,e)),e.k===`brute`&&e.st===`rest`&&(t*=2,this.say(`crack`,e)),e.st===`wind`&&i===`me`&&t<60&&(e.k===`brute`||e.k===`mammoth`)&&(t*=.6),e.hp-=t,this.rouse(e),this.say(e.k===`drone`?`spark`:`blood`,e,{yaw:n,n:r?2:1,y:e.k===`wolf`?.6:e.k===`mammoth`?2:1.25}),e.k===`captain`&&e.st!==`kneel`&&e.hp<=34)e.st=`kneel`,e.t=0,e.hp=Math.max(e.hp,12),this.say(`kneel`,e,{who:e.name}),this.scatter(e.group);else if(e.hp<=0){let t=e.st===`kneel`;e.st=`dead`,e.t=0,e.from=n,this.kills++,e.k!==`drone`&&e.k!==`mammoth`&&e.k!==`wolf`&&(r||this.r()<.3)&&(e.lost=t||r&&this.r()<.55?`head`:this.r()<.5?`armL`:`armR`),e.vx=Math.sin(n)*(r?6:3.4),e.vz=Math.cos(n)*(r?6:3.4),this.say(`kill`,e,{yaw:n,who:e.k,n:e.lost?2:1}),e.k===`captain`&&(this.deeds.push(`captain-dead`),this.scatter(e.group)),e.k===`mammoth`&&i!==`beast`&&this.deeds.push(`mammoth-dead`)}else e.k!==`brute`&&e.k!==`mammoth`&&(e.k!==`captain`||e.st!==`wind`)&&e.st!==`kneel`&&(e.st=`hurt`,e.t=0,e.vx=Math.sin(n)*(r?7:3.6),e.vz=Math.cos(n)*(r?7:3.6))}}rouse(e){for(let t of this.foes)t.group===e.group&&!t.awake&&t.k!==`mammoth`&&(t.awake=!0,t.cool=.3+this.r()*.7)}scatter(e){for(let t of this.foes)t.group===e&&n.live(t)&&t.k!==`captain`&&(t.st=`flee`,t.t=0)}hurt(e,t,n,r=!1){if(e.st===`dead`||e.st===`down`||!r&&e.st===`roll`&&e.t<c)return!1;if(e.hp-=t*(e===this.me||e===this.pal?this.guard:1),!r){this.say(`blood`,e,{yaw:n,y:1.2,n:t>25?2:1,who:e.k}),e.vx+=Math.sin(n)*4,e.vz+=Math.cos(n)*4,(e.st!==`swing`||t>25)&&(e.st=`hurt`,e.t=0);for(let e of this.caches)e.got=0}return e.hp<=0&&(e.hp=0,e.t=0,e.k===`pal`?(e.st=`down`,e.bleed=45,this.say(`down`,e)):(e.st=`dead`,e.from=n,this.say(`fallen`,e))),!0}move(e,n,r,i){let a=1-Math.exp(-i*t);e.vx+=(n-e.vx)*a,e.vz+=(r-e.vz)*a,e.x+=e.vx*t,e.z+=e.vz*t,e.v=Math.hypot(e.vx,e.vz),e.phase+=e.v*t}follow(e){let i=this.me,a=this.palSpec.skill;if(e.t+=t,e.cool-=t,e.st===`dead`)return;if(e.st===`down`){this.move(e,0,0,6),e.bleed-=t,e.bleed<=0&&(e.st=`dead`,e.t=0,this.say(`lost`,e,{who:this.palSpec.id}));return}if(e.st===`hurt`){this.move(e,0,0,7),e.t>.35&&(e.st=`free`);return}let o=a===`hunter`?22:9,s,c=o;for(let t of this.foes){if(!n.live(t)||!t.awake||t.k===`mammoth`||t.k===`watcher`)continue;let r=Math.hypot(t.x-e.x,t.z-e.z);r<c&&Math.hypot(t.x-i.x,t.z-i.z)<o+4&&(c=r,s=t)}if(e.st===`swing`){this.move(e,0,0,10),e.t>.42&&(e.st=`free`);return}if(e.st===`aim`){this.move(e,0,0,10),s&&(e.yaw+=r(e.yaw,Math.atan2(s.x-e.x,s.z-e.z))*.2),e.t>.7&&(this.shots.push({x:e.x+Math.sin(e.yaw)*.6,z:e.z+Math.cos(e.yaw)*.6,y:1.35,vx:Math.sin(e.yaw)*34,vz:Math.cos(e.yaw)*34,life:1,dmg:26,mine:!0}),this.say(`twang`,e),e.st=`free`);return}if(s){let t=Math.atan2(s.x-e.x,s.z-e.z);if(a===`hunter`&&c>3.4){e.yaw=t,this.move(e,0,0,10),e.cool<=0&&(e.st=`aim`,e.t=0,e.cool=2);return}if(c-s.r<1.7){e.yaw=t,this.move(e,0,0,10),e.cool<=0&&(e.st=`swing`,e.t=0,e.cool=1.15,this.wound(s,17,t,!1,`pal`),this.say(`swing`,e));return}e.yaw+=r(e.yaw,t)*.15,this.walk(e,t,4.7);return}Math.hypot(i.x-e.x,i.z-e.z)>17&&!this.danger&&(e.x=i.x-Math.sin(i.yaw)*2,e.z=i.z-Math.cos(i.yaw)*2);let l=i.yaw+1.25,u=i.x+Math.sin(l)*2.6,d=i.z+Math.cos(l)*2.6,f=Math.hypot(u-e.x,d-e.z),p=Math.atan2(u-e.x,d-e.z);f>.6?(e.yaw+=r(e.yaw,p)*.15,this.walk(e,p,Math.min(6.2,f*2.4))):(this.move(e,0,0,10),e.yaw+=r(e.yaw,i.yaw)*.04)}walk(e,t,n,r=1.3){for(let n of[0,.5,-.5,1,-1,1.5,-1.5]){let i=t+n*e.side,a=e.x+Math.sin(i)*r,o=e.z+Math.cos(i)*r;if(!this.site.props.some(t=>!t.soft&&u(t,a,o,e.r*.9))){t=i;break}}this.move(e,Math.sin(t)*n,Math.cos(t)*n,9)}blind(e,t,n,r){let i=Math.hypot(n-e,r-t),a=Math.ceil(i/1.6);for(let i=1;i<a;i++){let o=e+(n-e)*i/a,s=t+(r-t)*i/a;for(let e of this.site.props)if(!e.soft&&e.h>1.7&&!(e.r&&e.r<.5)&&u(e,o,s,0))return!0}return!1}think(e){let n=a[e.k],i=this.me;if(e.t+=t,e.cool-=t,e.st===`dead`){this.move(e,0,0,5);return}if(e.k===`watcher`){let t=Math.hypot(i.x-e.x,i.z-e.z),r=Math.atan2(i.x-e.x,i.z-e.z);if(this.sees(e)&&(e.seen=Math.max(e.seen,this.t)),this.t<5||!e.awake&&t>17||i.st===`dead`)return;if(e.awake||(e.awake=!0,this.say(`grind`,e)),this.t-e.seen<.45){e.st=`still`,e.v=e.vx=e.vz=0;return}e.st=`free`,e.yaw=r,t>1.5?this.walk(e,r,n.speed):e.cool<=0&&(e.cool=n.rest,e.seen=this.t+1,this.hurt(i,n.dmg,r),this.say(`slam`,e));return}if(e.st===`kneel`){this.move(e,0,0,8);return}if(e.st===`flee`){let t=Math.atan2(e.x-i.x,e.z-i.z);e.yaw+=r(e.yaw,t)*.12,this.walk(e,t,n.speed*1.25);return}if(e.st===`hurt`){this.move(e,0,0,7),e.t>.34&&(e.st=`free`,e.t=0,e.cool=Math.max(e.cool,.25));return}let o=this.pal,s=Math.hypot(i.x-e.x,i.z-e.z),c=o&&o.st!==`dead`&&o.st!==`down`?Math.hypot(o.x-e.x,o.z-e.z):1e9,l=i.st===`dead`?c<1e9?o:void 0:c<s*.6?o:i,u=e.k===`wolf`?this.foes.find(e=>e.k===`mammoth`&&e.st!==`dead`&&!e.awake):void 0;if(u&&s>9&&(l=u),e.k===`mammoth`)return this.mammoth(e,n,i,s);if(!e.awake&&e.k===`warden`){this.t-this.halt.at<3.1&&s<27?(e.yaw+=r(e.yaw,Math.atan2(i.x-e.x,i.z-e.z))*.14,this.move(e,0,0,8)):(e.t>4&&(e.t=0,e.from=e.yaw+1.2+this.r()*2),e.yaw+=r(e.yaw,e.from)*.03,this.walk(e,e.yaw,1.3,2));return}if(!e.awake){let n=Math.abs(r(e.yaw,Math.atan2(i.x-e.x,i.z-e.z))),a=i.v>1.2,o=e.k===`drone`?a?22:0:e.k===`wolf`?20:n<1.1?22:8+i.v;i.st!==`dead`&&s<o&&(e.k===`drone`||!this.blind(e.x,e.z,i.x,i.z))?(this.rouse(e),e.awake=!0,e.seen=this.t,this.say(`spot`,e,{who:e.k})):e.k===`drone`?(e.yaw+=.35*t*e.side,this.move(e,Math.sin(e.yaw)*1.4,Math.cos(e.yaw)*1.4,3)):(this.move(e,0,0,5),e.t>3&&(e.t=0,e.from=e.yaw+(this.r()-.5)*2.4),e.yaw+=r(e.yaw,e.from)*.02);return}if(!l){this.move(e,0,0,5);return}let d=Math.hypot(l.x-e.x,l.z-e.z),f=Math.atan2(l.x-e.x,l.z-e.z);if(e.k===`drone`)return this.drone(e,n,l,d,f);if(e.st===`wind`){(e.k===`wolf`?e.t<.2:e.t<n.wind*.6)&&(e.yaw+=r(e.yaw,f)*.12),this.move(e,0,0,10),e.t>=n.wind&&(e.st=`swing`,e.t=0,this.hitBy.delete(e.id),e.k===`archer`||e.k===`warden`?(this.shots.push({x:e.x+Math.sin(e.yaw)*.6,z:e.z+Math.cos(e.yaw)*.6,y:1.3,vx:Math.sin(e.yaw)*21,vz:Math.cos(e.yaw)*21,life:1.6,dmg:n.dmg,mine:!1}),this.say(`twang`,e),e.st=`rest`):e.k===`wolf`?(e.vx=Math.sin(e.yaw)*12,e.vz=Math.cos(e.yaw)*12,this.say(`snarl`,e)):this.say(e.k===`brute`?`slam`:`swing`,e));return}if(e.st===`swing`){let a=e.k===`wolf`;if(a?(e.x+=e.vx*t,e.z+=e.vz*t,e.vx*=.97,e.vz*=.97,e.v=Math.hypot(e.vx,e.vz)):this.move(e,Math.sin(e.yaw)*3,Math.cos(e.yaw)*3,10),(a?e.t<.36:e.t>=.08&&e.t<.2)&&!this.hitBy.has(e.id)){for(let t of[l,i,...o?[o]:[]])if(!(Math.hypot(t.x-e.x,t.z-e.z)-t.r>(a?1:n.reach)||!a&&e.k!==`brute`&&Math.abs(r(e.yaw,Math.atan2(t.x-e.x,t.z-e.z)))>.9)){this.hitBy.add(e.id),t.k===`mammoth`?this.wound(t,9,e.yaw,!1,`beast`):this.hurt(t,n.dmg,e.yaw)||this.say(`miss`,t);break}}e.t>(a?.42:.3)&&(e.st=`rest`,e.t=0);return}if(e.st===`rest`){this.move(e,0,0,8),e.t>n.rest&&(e.st=`free`,e.t=0,e.cool=.15+this.r()*.7);return}e.yaw+=r(e.yaw,f)*.14;let p=this.foes.filter(t=>t!==e&&t.k!==`archer`&&t.k!==`warden`&&t.k!==`drone`&&(t.st===`wind`||t.st===`swing`)).length;if(e.k===`archer`||e.k===`warden`){let t=!this.blind(e.x,e.z,l.x,l.z);d<8?this.walk(e,f+Math.PI,n.speed):d>19||!t?this.walk(e,f,n.speed):(this.walk(e,f+e.side*1.57,1),e.cool<=0&&Math.abs(r(e.yaw,f))<.2&&(e.st=`wind`,e.t=0,e.cool=2,this.say(`draw`,e)))}else if(e.k===`wolf`){let t=l.k!==`mammoth`&&Math.abs(r(l.yaw,Math.atan2(e.x-l.x,e.z-l.z)))<.95&&l.st!==`hurt`;d>7?this.walk(e,f+e.side*.25,n.speed):(this.walk(e,f+e.side*(d<4?2.1:1.45),t?5.4:4),this.r()<.004&&(e.side*=-1),e.cool<=0&&!t&&d<n.reach&&p<2&&(e.st=`wind`,e.t=0,e.yaw=f,this.say(`growl`,e)))}else d-l.r>n.reach*.8?this.walk(e,f,d<5&&p>=2?1.2:n.speed*(e.k===`brute`&&d>8?1.5:1)):(this.move(e,0,0,10),e.cool<=0&&p<2&&Math.abs(r(e.yaw,f))<.5?(e.st=`wind`,e.t=0,this.say(e.k===`brute`?`roar`:`wind`,e)):p>=2&&this.walk(e,f+e.side*1.6,1.6))}drone(e,n,i,a,o){if((i.v>1.2||i.st===`swing`||i.st===`roll`)&&(e.seen=this.t),this.t-e.seen>1.1){e.st===`wind`&&(e.st=`free`,e.t=0,this.say(`lose`,e)),e.yaw+=1.2*t*e.side,this.move(e,Math.sin(e.yaw)*1.6,Math.cos(e.yaw)*1.6,3),this.t-e.seen>5&&(e.awake=!1);return}if(e.yaw+=r(e.yaw,o)*(e.st===`wind`?.045:.1),e.st===`wind`){this.move(e,0,0,4),e.t>n.wind&&(this.shots.push({x:e.x,z:e.z,y:1.7,vx:Math.sin(e.yaw)*26,vz:Math.cos(e.yaw)*26,life:1.2,dmg:n.dmg,mine:!1}),this.say(`zap`,e),e.st=`rest`,e.t=0);return}if(e.st===`rest`){this.move(e,0,0,3),e.t>n.rest&&(e.st=`free`,e.t=0);return}let s=a>8?o:a<4?o+Math.PI:o+1.57*e.side;this.move(e,Math.sin(s)*n.speed*.7,Math.cos(s)*n.speed*.7,3),e.cool<=0&&a<n.reach&&(e.st=`wind`,e.t=0,e.cool=2.4,this.say(`aim`,e))}mammoth(e,t,i,a){let o=this.foes.filter(e=>e.k===`wolf`&&n.live(e));if(!e.awake){this.move(e,0,0,3),!o.length&&!this.deeds.includes(`mammoth-saved`)&&(this.deeds.push(`mammoth-saved`),this.say(`saved`,e));let t=o[0];t&&(e.yaw+=r(e.yaw,Math.atan2(t.x-e.x,t.z-e.z))*.012);return}let s=Math.atan2(i.x-e.x,i.z-e.z);if(e.st===`wind`)e.yaw+=r(e.yaw,s)*.06,this.move(e,0,0,8),e.t>t.wind&&(e.st=`swing`,e.t=0,this.hitBy.delete(e.id),this.say(`slam`,e));else if(e.st===`swing`){if(this.move(e,Math.sin(e.yaw)*10,Math.cos(e.yaw)*10,7),!this.hitBy.has(e.id))for(let n of[i,...this.pal?[this.pal]:[]])Math.hypot(n.x-e.x-Math.sin(e.yaw)*1.8,n.z-e.z-Math.cos(e.yaw)*1.8)<2.3&&(this.hitBy.add(e.id),this.hurt(n,t.dmg,e.yaw));e.t>1.1&&(e.st=`rest`,e.t=0)}else e.st===`rest`?(this.move(e,0,0,4),e.t>t.rest&&(e.st=`free`,e.t=0)):(e.yaw+=r(e.yaw,s)*.05,a>9?this.walk(e,e.yaw,t.speed,3):this.move(e,0,0,4),e.cool<=0&&a<14&&Math.abs(r(e.yaw,s))<.3&&(e.st=`wind`,e.t=0,e.cool=3,this.say(`roar`,e)))}fly(){this.shots=this.shots.filter(e=>{if(e.life-=t,e.x+=e.vx*t,e.z+=e.vz*t,e.life<=0)return!1;if(this.site.props.some(t=>!t.soft&&t.h>1.5&&!(t.r&&t.r<.3)&&u(t,e.x,e.z,0)))return this.say(`thud`,e),!1;let n=Math.atan2(e.vx,e.vz);if(e.mine){for(let t of this.foes)if(t.st!==`dead`&&t.st!==`kneel`&&(t.k!==`mammoth`||t.awake)&&Math.hypot(t.x-e.x,t.z-e.z)<t.r+.3)return this.wound(t,e.dmg,n,e.dmg>40),!1}else for(let t of[this.me,...this.pal?[this.pal]:[]])if(t.st!==`dead`&&t.st!==`down`&&Math.hypot(t.x-e.x,t.z-e.z)<t.r+.2)return!this.hurt(t,e.dmg,n);return!0})}bounds(){let e=[this.me,...this.pal?[this.pal]:[],...this.foes,...this.kin.filter(e=>e.free)];for(let t of e){let n=Math.hypot(t.x,t.z),r=this.site.R;if(t.st===`flee`?n>r+14&&(t.st=`dead`,t.hp=-1,t.t=99,t.x=900):(n>r&&t!==this.me&&!t.awake||n>r&&t.k===`me`)&&(t.x*=r/n,t.z*=r/n),t.k!==`drone`&&t.st!==`dead`)for(let e of this.site.props)e.soft||d(e,t);if(t.k!==`watcher`&&t.st!==`dead`&&t.k!==`drone`)for(let n of e){if(n===t||n.st===`dead`||n.st===`down`||n.k===`drone`)continue;let e=t.x-n.x,r=t.z-n.z,i=Math.hypot(e,r)||.01,a=(t.r+n.r)*.9;if(i<a){let n=(a-i)/i*(t.k===`me`?.3:.5)*(t.k===`mammoth`?.05:1);t.x+=e*n,t.z+=r*n}}}}hands(e){let n=this.me;if(n.st!==`free`||n.v>1.4){this.leaving=this.stand?this.leaving:0;for(let e of this.marks)e.done||(e.got=Math.max(0,e.got-t*2));return}let r=this.pal,i=(e,t)=>Math.hypot(e.x-n.x,e.z-n.z)<t;if(r?.st===`down`&&i(r,1.9))r.from+=t,r.from>1.7&&(r.st=`free`,r.hp=this.palSpec.skill===`healer`?60:42,r.from=0,r.t=0,this.say(`raised`,r,{who:this.palSpec.id}));else{for(let e of this.caches)if(!e.done&&i(e,1.7)){let i=this.palSpec?.skill===`engineer`&&r.st===`free`?2:1;if(e.good!==`bolts`&&this.load>=6){Math.floor(this.t)!==Math.floor(this.t-.016666666666666666)&&this.say(`full`,n);return}if(e.got+=t*i,e.got>=.8){e.done=!0;let t=e.n+ +(i===2&&e.good===`parts`);e.good===`bolts`?this.bolts+=t:(this.loot[e.good]+=t,this.load++),this.say(`got`,e,{who:e.good,n:t})}return}for(let e of this.marks)if(!e.done&&!e.shut&&i(e,1.5)){if(e.deed===`fed-sick`&&this.stores<3){Math.floor(this.t)!==Math.floor(this.t-.016666666666666666)&&this.say(`poor`,n);return}if(e.got+=t,e.got>=e.hold){e.done=!0,this.deeds.push(e.deed);for(let t of this.marks)t.group===e.group&&t!==e&&(t.shut=!0);if(this.say(`deed`,e,{who:e.deed}),e.deed===`plant-stripped`&&(this.loot.parts+=6,this.site.hot.push({x:0,z:-12,r:13}),this.t=Math.max(this.t,this.site.storm-45)),e.deed===`relieved`)for(let e of this.foes)e.k===`warden`&&e.st!==`dead`&&(e.st=`kneel`,e.t=0,e.awake=!1);if(e.deed===`armoury`){this.loot.parts+=2,this.bolts+=6;for(let e of this.foes)e.awake=!0}(e.deed===`outfall`||e.deed.startsWith(`star-`))&&(this.calm=!0),e.deed===`star-out`&&(this.loot.parts+=5),e.deed===`let-sleep`&&(this.loot.parts+=4),e.deed===`adrift`&&(this.t=Math.max(this.t,this.site.storm-38));for(let t of this.kin)if(t.deed===e.deed){t.free=!0;for(let e of this.foes)Math.hypot(e.x-t.x,e.z-t.z)<22&&(e.awake=!0)}if(e.deed===`robbed-sick`){this.loot.medicine+=3;for(let e of this.foes)e.awake=!0}}return}!this.stand&&this.t>4&&(i(this.site.props[0],3)?(this.leaving+=t/1.5,this.leaving>=1&&(this.over=`left`,this.foes.some(e=>e.k===`captain`&&e.st===`kneel`)&&this.deeds.push(`captain-spared`))):this.leaving=0)}}outcome(){let e=this.over===`fell`,t=t=>e?Math.floor(t/2):t,n=this.loot,r=this.pal;return{fell:e,loot:{food:t(n.food),parts:t(n.parts),medicine:t(n.medicine),bolts:this.bolts},deeds:[...this.deeds],pal:r?r.st===`dead`||r.st===`down`?`lost`:r.hp<45?`hurt`:`well`:`none`,kills:this.kills,time:this.t,hp:Math.max(0,this.me.hp),herd:0}}};function u(e,t,n,r){let i=t-e.x,a=n-e.z;if(e.r)return i*i+a*a<(e.r+r)**2;let o=Math.cos(e.yaw),s=Math.sin(e.yaw),c=i*o-a*s,l=i*s+a*o;return Math.abs(c)<e.w/2+r&&Math.abs(l)<e.d/2+r}function d(e,t){if(!u(e,t.x,t.z,t.r))return;let n=t.x-e.x,r=t.z-e.z;if(e.r){let i=Math.hypot(n,r)||.01,a=(e.r+t.r)/i;t.x=e.x+n*a,t.z=e.z+r*a;return}let i=Math.cos(e.yaw),a=Math.sin(e.yaw),o=n*i-r*a,s=n*a+r*i,c=e.w/2+t.r,l=e.d/2+t.r;c-Math.abs(o)<l-Math.abs(s)?o=o<0?-c:c:s=s<0?-l:l,t.x=e.x+o*i+s*a,t.z=e.z-o*a+s*i}var f=()=>({x:0,z:0,hit:!1,alt:!1,roll:!1,hold:!1});function p(e){let t=Math.ceil(e.site.R)+2,n=t*2+1,r=new Uint8Array(n*n),i=e.site.props.filter(e=>!e.soft);for(let a=0;a<n*n;a++){let o=a%n-t,s=Math.floor(a/n)-t;(Math.hypot(o,s)>e.site.R||i.some(e=>u(e,o,s,.62)))&&(r[a]=1)}let a=new Int16Array(n*n),o=-1,s=(e,r)=>Math.round(r+t)*n+Math.round(e+t);return(e,i,c,l)=>{let u=s(c,l);if(u!==o){o=u,a=new Int16Array(n*n).fill(-1);let e=[u];a[u]=0;for(let i=0;i<e.length;i++){let o=e[i];for(let i of[1,-1,n,-n]){let s=o+i;s<0||s>=n*n||a[s]>=0||r[s]&&Math.hypot(s%n-t-c,Math.floor(s/n)-t-l)>2.5||(a[s]=a[o]+1,e.push(s))}}}let d=(e,t,n,i)=>{let a=Math.ceil(Math.hypot(n-e,i-t)/.5);for(let o=1;o<=a;o++)if(r[s(e+(n-e)*o/a,t+(i-t)*o/a)])return!1;return!0};if(d(e,i,c,l))return[c,l];let f=s(e,i),p;if(a[f]<0){let e=1e9;for(let r=-2;r<=2;r++)for(let i=-2;i<=2;i++){let o=f+r*n+i;a[o]>=0&&a[o]+Math.hypot(i,r)<e&&(e=a[o]+Math.hypot(i,r),p=[o%n-t,Math.floor(o/n)-t])}return p??[c,l]}for(let r=0;r<14&&a[f]>0;r++){let o=f;for(let e of[1,-1,n,-n])a[f+e]>=0&&a[f+e]<a[o]&&(o=f+e);if(o===f)break;f=o;let s=[f%n-t,Math.floor(f/n)-t];(r<2||d(e,i,...s))&&(p=s)}return p??[c,l]}}function m(t,n,r=[],i=1,a=!1){let o=p(t),s=e(i),c=n===`careful`?.2:.32,d=1,m=0,h=0,g=0,_=0,v=0;return()=>{let e=f(),i=t.me;if(n===`idle`||i.st===`dead`)return e;let p=t.site,y=n!==`hasty`,b=(r,a,s=.5)=>{if(Math.hypot(r-i.x,a-i.z)<s)return;[r,a]=o(i.x,i.z,r,a);let c=Math.atan2(r-i.x,a-i.z);for(let e of[0,.5,-.5,1,-1,1.5,-1.5,2.1,-2.1]){let r=c+e*d;if(!t.site.props.some(e=>!e.soft&&[1.1,2.2].some(t=>u(e,i.x+Math.sin(r)*t,i.z+Math.cos(r)*t,.5)))&&!(n===`careful`&&t.site.hot.some(e=>Math.hypot(e.x-i.x-Math.sin(r)*2,e.z-i.z-Math.cos(r)*2)<e.r))&&!(y&&p.rain&&t.strikes.some(e=>{let t=Math.hypot(e.x-i.x,e.z-i.z),n=Math.hypot(e.x-i.x-Math.sin(r)*3,e.z-i.z-Math.cos(r)*3);return n<4.6&&n<t}))){c=r;break}}e.x=Math.sin(c),e.z=Math.cos(c)},x=t.foes.filter(e=>e.k===`watcher`&&e.awake).map(e=>({f:e,d:Math.hypot(e.x-i.x,e.z-i.z)})).sort((e,t)=>e.d-t.d)[0];if(x&&x.d<16&&y&&(e.look=Math.atan2(x.f.x-i.x,x.f.z-i.z)),y&&t.halt.at>0&&t.t-t.halt.at<3.15&&t.t-t.halt.at>c&&t.foes.some(e=>e.k===`warden`&&!e.awake&&l.live(e)))return e;if(y&&p.rain){let r=t.strikes.filter(e=>Math.hypot(e.x-i.x,e.z-i.z)<4.4&&e.at-t.t<.8).sort((e,t)=>e.at-t.at)[0];if(r){let a=Math.atan2(i.x-r.x,i.z-r.z);return e.x=Math.sin(a),e.z=Math.cos(a),e.roll=n===`careful`&&r.at-t.t<.35&&i.st===`free`,e}}if(y&&p.tide&&!t.calm){let r=t.t%24,a=p.firm.map(e=>({q:e,d:Math.hypot(e.x-i.x,e.z-i.z)})).sort((e,t)=>e.d-t.d)[0];if(r>(n===`careful`?9.5:11.5)&&r<22.6&&(a.d>a.q.r-1.2&&b(a.q.x,a.q.z),a.d>a.q.r-1.2||!t.danger))return e}if(y&&p.star&&!t.calm&&Math.hypot(p.star.x-i.x,p.star.z-i.z)<39&&(t.beat.next-t.t<(n===`careful`?2:1.7)||t.beat.r>0&&t.beat.r<Math.hypot(p.star.x-i.x,p.star.z-i.z)+1)&&!t.shade(i)){let t=p.star,n=p.props.filter(e=>e.k===`tier`).map(e=>{let n=Math.atan2(e.x-t.x,e.z-t.z),r=e.x+Math.sin(n)*1.9,a=e.z+Math.cos(n)*1.9;return{x:r,z:a,d:Math.hypot(r-i.x,a-i.z)}}).sort((e,t)=>e.d-t.d)[0];return b(n.x,n.z,.4),e}if(y&&p.star&&!t.calm&&Math.hypot(p.star.x-i.x,p.star.z-i.z)<39&&t.beat.next-t.t<1.9&&!t.danger)return e;if(m=Math.hypot(i.x-h,i.z-g)<.01&&!t.marks.some(e=>!e.done&&e.got>0)?m+1:0,h=i.x,g=i.z,m>90&&(d*=-1,m=0,v=40),v-->0)return e.x=Math.sin(i.yaw+2*d),e.z=Math.cos(i.yaw+2*d),e;let S=t.foes.filter(e=>l.live(e)&&e.awake&&(e.k!==`mammoth`||a)&&e.k!==`watcher`).map(e=>({f:e,d:Math.hypot(e.x-i.x,e.z-i.z)})).sort((e,t)=>e.d-t.d),C=S[0];if(n!==`hasty`){let t=S.find(({f:e,d:t})=>e.st===`wind`&&e.t>c&&(e.k===`archer`||e.k===`warden`||e.k===`drone`?e.t>.7&&t<20:t<(e.k===`mammoth`?12:e.k===`wolf`?6:3.6)));if(t&&(n===`careful`||s()<.05)){let n=Math.atan2(t.f.x-i.x,t.f.z-i.z)+1.7*d;return e.x=Math.sin(n),e.z=Math.cos(n),e.roll=i.st===`free`||i.st===`swing`,e}}let w=t.marks.find(e=>r.includes(e.deed)&&!e.done&&!e.shut),T=t.site.props[0],E=Math.hypot(T.x-i.x,T.z-i.z)/Math.max(2,t.speed);if(C&&C.d<(n===`hasty`?24:14)){let r=Math.atan2(C.f.x-i.x,C.f.z-i.z);return C.f.k===`wolf`&&n!==`hasty`?(C.d<3?(e.x=Math.sin(r),e.z=Math.cos(r),e.hit=t.t>_,e.hit&&(_=t.t+.3)):(e.x=Math.sin(r)*.3,e.z=Math.cos(r)*.3,t.bolts>0&&C.d>3&&t.t>_&&(e.alt=!0,_=t.t+1.2)),e):t.bolts>0&&C.d>5&&C.d<20&&t.t>_&&n!==`hasty`?(e.x=Math.sin(r),e.z=Math.cos(r),e.alt=!0,_=t.t+1.1,e):(C.d-C.f.r>1.8?b(C.f.x,C.f.z):(e.x=Math.sin(r),e.z=Math.cos(r),t.t>_&&(e.hit=!0,_=t.t+(n===`hasty`?.45:.22))),n===`careful`&&C.f.k===`brute`&&C.f.st===`free`&&C.d<4.5&&Math.hypot(i.x,i.z)<t.site.R-9&&(e.x=-Math.sin(r),e.z=-Math.cos(r),e.hit=!1),e)}if(t.stand)return e;if(t.pal?.st===`down`&&n!==`hasty`)return b(t.pal.x,t.pal.z,1.2),e;if(a){let n=t.foes.find(e=>e.st===`kneel`||e.k===`mammoth`&&e.st!==`dead`);if(n)return b(n.x,n.z,n.r+1.2),Math.hypot(n.x-i.x,n.z-i.z)<n.r+1.7&&t.t>_&&(e.hit=!0,_=t.t+.4),e}if(t.foes.some(e=>e.k===`mammoth`&&e.st!==`dead`&&!t.deeds.includes(`mammoth-saved`)&&!a)){let n=t.foes.find(e=>e.k===`wolf`&&l.live(e));if(n)return b(n.x,n.z,2),e}if(w&&t.left>E+4)return b(w.x,w.z,1.35),e;let D=t.caches.filter(e=>!e.done&&!(n===`careful`&&t.site.hot.some(t=>Math.hypot(t.x-e.x,t.z-e.z)<t.r))).sort((e,t)=>Math.hypot(e.x-i.x,e.z-i.z)-Math.hypot(t.x-i.x,t.z-i.z))[0];return D&&t.load<(n===`hasty`?3:6)&&t.left>E+14&&i.hp>(n===`careful`?32:0)?b(D.x,D.z,.9):b(T.x,T.z,1.9),e}}function h(t,n,r=[]){let i=!1,a=1,o=0,s=0,c=0,l=0,u=1.4,d=e(t.spec.seed);return()=>{let e=f(),p=t.me;if(n===`idle`)return e;let m=n===`hasty`?1:.74,h=t.caches.filter(e=>!e.done),g=t.marks.find(e=>!e.done&&r.includes(e.deed)),_=t.throats.length>0&&p.z<-15,v=h.filter(e=>!t.throats.length||e.z<-15===_),y=g??(v.length?v:h).sort((e,t)=>Math.hypot(e.x-p.x,e.z-p.z)-Math.hypot(t.x-p.x,t.z-p.z))[0],b=Math.max(-p.y/2.4,Math.hypot(p.x,p.z)/2.7)+5;t.pockets.map(e=>({q:e,d:Math.hypot(e.x-p.x,e.z-p.z,e.y-p.y)})).sort((e,t)=>e.d-t.d)[0],t.air<(n===`careful`?b+4:n===`plain`?14:9)&&(i=!0),t.air>t.tank*.95&&p.y>-1&&(i=!1);let x=t.load>=(n===`careful`?5:6)||!y||t.throats.length>0&&!_&&t.deeds.includes(`through`),S=t.throats.length&&(_?x:!x&&!i&&y&&y.z<-15)?t.throats[+!!_]:null,C=x&&!S,w=C?0:i?p.x:S?S.x:y.x,T=C?0:i?p.z:S?S.z:y.z,E=Math.atan2(w-p.x,T-p.z),D=Math.hypot(w-p.x,T-p.z);o=Math.hypot(p.x-s,p.z-c)<.008&&D>1.5?o+1:0,s=p.x,c=p.z,o>30&&(a=d()<.5?1:-1,u=1.2+d()*1.2,l=80+d()*260,o=0),l-->0&&(E+=u*a),D>.7&&(e.x=Math.sin(E)*m,e.z=Math.cos(E)*m);let O=C||i?0:S?S.y:g?.y??.6-t.depth;return e.hold=C?D<14||i:i||p.y<O-.3,n===`hasty`&&p.dash<=0&&D>6&&(e.hit=!0),t.eels.find(e=>e.st===`come`&&Math.hypot(e.x-p.x,e.y-p.y,e.z-p.z)<14)&&n===`careful`&&(e.x*=.25,e.z*=.25),e}}function g(e,t){let n=0;return()=>{let r=f(),i=e.me;if(t===`idle`)return r;let a=t===`hasty`?9:26,o=e.bumps.filter(e=>e.k!==`ridge`&&!e.hit&&e.s>i.s-1&&e.s<i.s+a&&Math.abs(e.x-i.x)<e.r+1.9).sort((e,t)=>e.s-t.s)[0],s=e.thin.find(e=>e.s>i.s-e.l/2&&e.s<i.s+34&&Math.abs(e.x-i.x)<e.w/2+.8),c=e.goods.find(e=>!e.done&&e.s>i.s+4&&e.s<i.s+50);r.z=t===`careful`?.6:.2,r.x=o?(Math.sign(i.x-o.x)||1)*(Math.abs(i.x)>13&&Math.sign(i.x)===Math.sign(i.x-o.x)?-1:1):c?Math.max(-1,Math.min(1,(c.x-i.x)*.4)):Math.max(-1,Math.min(1,-i.x*.05)),s&&t!==`hasty`&&(s.open?r.x=Math.sign(i.x-s.x)||1:r.z=1),t===`hasty`&&(r.z=0);let l=e.riders.filter(e=>!e.friend&&(e.st===`ride`||e.st===`wind`||e.st===`hit`)).map(e=>({b:e,d:Math.hypot(e.x-i.x,e.s-i.s)})).sort((e,t)=>e.d-t.d)[0];return l&&l.d<3.6&&e.t>n?(r.hit=!0,n=e.t+(t===`careful`?.5:1)):l&&l.d<18&&l.d>5&&e.bolts>0&&t!==`hasty`&&e.t>n&&(r.alt=!0,n=e.t+1.6),r}}var _=(e,t,n)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)};function v(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*(3-2*a),c=o*o*(3-2*o);return(_(r,i,n)*(1-s)+_(r+1,i,n)*s)*(1-c)+(_(r,i+1,n)*(1-s)+_(r+1,i+1,n)*s)*c}function y(e,t,n){let r=0;for(let i of e.firm??[]){let e=Math.hypot(i.x-t,i.z-n);if(e<i.r+2.5){let t=Math.min(1,(i.r+2.5-e)/3.2);r=Math.max(r,t*t*(3-2*t)*1.25)}}let i=e.seed%97,a=Math.max(0,Math.hypot(t,n)-e.R)/30;return r+(v(t*.055,n*.055,i)-.5)*2.2*e.bumps+(v(t*.19,n*.19,i+3)-.5)*.5*e.bumps+a*a*4*(.4+v(t*.02,n*.02,i+9)*1.4)}var b=class{s;r;group=0;constructor(t,n,r){this.r=e(n.seed*7919+t.length*131),this.s={id:t,R:46,props:[],foes:[],caches:[],marks:[],spawn:{x:0,z:40,yaw:Math.PI},storm:n.storm??150,hot:[],sky:n.sky??`day`,snow:.8,bumps:1,seed:n.seed,hint:``,...r},this.put(`sled`,this.s.spawn.x+3.4,this.s.spawn.z+3,.5,1.4,3.4,1,{soft:!0})}put(e,t,n,r,i,a,o,s={}){let c={k:e,x:t,z:n,yaw:r,w:i,d:a,h:o,seed:Math.floor(this.r()*1e6),...s};return this.s.props.push(c),c}near(e,t,n){return this.s.props.some(r=>!(r.soft&&r.k!==`sled`)&&Math.hypot(r.x-e,r.z-t)<(r.r??Math.hypot(r.w,r.d)/2)+n)}spot(e,t,n=1.6,r=60){let i=0,a=0;for(let o=0;o<r;o++){let r=this.r()*6.283,o=e+(t-e)*Math.sqrt(this.r());if(i=Math.sin(r)*o,a=Math.cos(r)*o,!this.near(i,a,n)&&Math.hypot(this.s.spawn.x-i,this.s.spawn.z-a)>3.5&&!this.s.marks.some(e=>Math.hypot(e.x-i,e.z-a)<3))break}return[i,a]}trees(e,t,n,r=`tree`){for(let i=0;i<e;i++){let[e,i]=this.spot(t,n,1.5),a=r===`rock`?.7+this.r()*1.8:5+this.r()*6;this.put(r,e,i,this.r()*6.28,1,1,a,{r:r===`rock`?a*.75:.35})}}cache(e,t,n,r){(n===void 0||r===void 0)&&([n,r]=this.spot(8,36,1.2)),this.s.caches.push({x:n,z:r,good:e,n:t})}pack(e,t,n,r,i=5,a=++this.group){for(let o=0;o<t;o++){let t=0,o=0;for(let e=0;e<30&&(t=n+(this.r()-.5)*2*i,o=r+(this.r()-.5)*2*i,this.near(t,o,.8));e++);this.s.foes.push({k:e,x:t,z:o,group:a})}return a}goods(e,t,n,r=1,i=0){let a=n.rich??0;for(let t=0;t<e+a;t++)this.cache(`food`,this.r()<.35?2:1);for(let e=0;e<t+a;e++)this.cache(`parts`,this.r()<.35?2:1);for(let e=0;e<r;e++)this.cache(`bolts`,3);for(let e=0;e<i;e++)this.cache(`medicine`,1)}},x=(e,t,n,r,i,a,o=2,s=`wheel`)=>{s&&e.put(s,t,n,0,1,.5,1.5,{r:.6,deed:r}),e.s.marks.push({x:t,z:n+1.3,deed:r,group:i,label:a,hold:o})},S={farms(e){let t=new b(`farms`,e,{sky:e.sky??`dusk`,snow:.55,hint:`A wolf will not come at your eyes. Face it.`});t.put(`barn`,-13,-8,.3,11,16,7),t.put(`house`,12,-12,-.4,9,8,5),t.put(`silo`,-24,-20,0,5,5,11,{r:2.6}),t.put(`silo`,-18.5,-24,0,5,5,9,{r:2.4}),t.put(`tractor`,5,3,.9,2.4,4,2),t.put(`house`,24,6,1.2,7,6,4),t.put(`truck`,-5,16,2.4,2.6,6,2.6);for(let e=0;e<9;e++)t.put(`fence`,-28+e*4.1,22+Math.sin(e)*.6,0,4,.3,1.2,{soft:!0});return t.trees(26,30,52),t.goods(4,1,e),t.pack(`wolf`,e.wolves??4,-6,-20,7),e.raiders&&t.pack(`raider`,e.raiders,16,-4),t.s},dam(e){let t=new b(`dam`,e,{sky:e.sky??`day`,snow:.6,bumps:.7,hint:`When their captain falls, the rest lose heart.`});t.put(`damwall`,0,-38,0,96,9,30),x(t,-12,-29,`dam-open`,`dam`,`Red wheel: open the sluices`),x(t,12,-29,`dam-held`,`dam`,`Blue wheel: start the turbine`),t.put(`house`,-24,-14,.1,9,7,4.5),t.put(`crate`,6,-10,.4,2,2,1.8),t.put(`crate`,8.4,-9,.9,2,2,1.8),t.put(`pipe`,24,-12,.2,2.4,14,2.4),t.put(`truck`,-6,6,1.1,2.6,6,2.6),t.put(`crate`,-10,-8,.2,2.4,2,1.8),t.put(`barrel`,3,-12,0,1,1,1.1,{r:.6}),t.put(`fire`,0,-16,0,1,1,1,{r:.8}),t.put(`pylon`,32,8,.4,4,4,22,{r:2}),t.trees(10,34,50),t.trees(9,18,44,`rock`),t.goods(1,3,e);let n=t.pack(`raider`,e.raiders??3,0,-14,6);return t.pack(`archer`,e.archers??1,10,-20,4,n),t.s.foes.push({k:`captain`,x:2,z:-20,group:n,name:e.captain}),t.s},ships(e){let t=new b(`ships`,e,{sky:e.sky??`dusk`,snow:.35,bumps:.9,hint:`A captain on their knees can be left there. Walk away, or strike.`});t.put(`ship`,-16,-14,.5,11,44,15),t.put(`ship`,20,-20,-.35,10,38,13),t.put(`ship`,34,12,1.4,8,26,10),t.put(`crate`,0,-4,.3,2.6,2.2,2),t.put(`crate`,3,6,1,2.6,2.2,2),t.put(`barrel`,-2,-10,0,1,1,1.1,{r:.6}),t.put(`fire`,3,-14,0,1,1,1,{r:.8}),t.put(`tent`,9,-4,.6,5,5,3),t.put(`truck`,-6,14,.6,2.6,6,2.6),t.trees(14,10,44,`rock`),t.goods(1,4,e);let n=t.pack(`raider`,e.raiders??3,3,-12,5);return t.pack(`archer`,e.archers??1,6,-20,3,n),t.s.foes.push({k:`captain`,x:3,z:-17,group:n,name:e.captain}),t.s},taiga(e){let t=new b(`taiga`,e,{sky:e.sky??`dawn`,snow:1,bumps:1.4,hint:`It has not looked at you. The wolves have.`});t.trees(74,13,54),t.trees(8,14,40,`rock`);for(let e=0;e<8;e++){let[e,n]=t.spot(8,30);t.put(`stump`,e,n,0,1,1,.8,{r:.45})}t.s.foes.push({k:`mammoth`,x:0,z:-4,group:++t.group});let n=t.pack(`wolf`,e.wolves??5,0,-5,11);for(let e of t.s.foes)e.group===n&&(e.awake=!0);return t.goods(1,1,e),t.s},hospital(e){let t=new b(`hospital`,e,{sky:e.sky??`day`,snow:.7,bumps:.8,hint:`Nobody here will strike first.`});for(let[e,n,r]of[[-12,-12,.1],[0,-16,0],[12,-12,-.1],[-8,2,.2],[10,3,-.2]])t.put(`tent`,e,n,r,7,10,3.6);return x(t,0,-6.6,`fed-sick`,`sick`,`Leave them 3 food`,1.6,`crate`),x(t,21,-22,`robbed-sick`,`sick`,`Take their medicine`,2.4,`crate`),t.put(`truck`,-22,10,.7,2.6,6,2.6),t.put(`fire`,0,6,0,1,1,1,{r:.8}),t.put(`lamp`,5,-4,0,1,1,5,{r:.2}),t.trees(22,28,50),t.goods(0,2,e,1),t.pack(`raider`,e.raiders??3,21,-17,4),t.pack(`archer`,e.archers??1,15,-24,2,t.group),t.s},lowtown(e){let t=new b(`lowtown`,e,{sky:e.sky??`night`,snow:.6,bumps:.35,hint:e.helpers?`Your lights burn at the crossroads.`:`They hold the crossroads. The side streets are dark.`});for(let[e,n,r,i,a]of w)t.put(`block`,e,n,0,r,i,a);t.put(`steeple`,0,-36,0,6,6,24);for(let[e,n]of[[-4,14],[5,-4],[-5,-18]])t.put(`lamp`,e,n,0,1,1,6,{r:.2});t.put(`truck`,3,9,.3,2.6,6,2.6),t.put(`truck`,-2.4,-9,2.6,2.6,6,2.6),t.put(`crate`,1,-22,.2,2,2,1.8),t.put(`fire`,0,-2,0,1,1,1,{r:.8}),t.goods(3,3,e,2,1);let n=t.pack(`raider`,e.raiders??4,0,-8,6);return t.pack(`archer`,e.archers??2,0,-22,5,n),t.s},plant(e){let t=new b(`plant`,e,{sky:`sick`,snow:.3,bumps:.6,storm:e.storm??130,hint:`After the great blow it stands bent. That is the moment.`});t.put(`tower`,-24,-26,0,22,22,30,{r:11}),t.put(`tower`,26,-30,0,22,22,30,{r:11}),t.put(`dome`,0,-26,0,18,18,13,{r:9}),x(t,-5,-14,`plant-sealed`,`plant`,`Yellow wheel: drown the core`),x(t,5,-14,`plant-stripped`,`plant`,`Black wheel: draw the rods (6 parts)`),t.put(`house`,20,-4,.2,10,8,5),t.put(`pipe`,-16,-4,1.2,2,16,2),t.put(`truck`,8,14,.8,2.6,6,2.6);for(let e=0;e<9;e++){let[e,n]=t.spot(8,34);t.put(`barrel`,e,n,0,1,1,1.1,{r:.6})}t.trees(9,32,48,`stump`),t.trees(8,20,44,`rock`),t.goods(0,4,e,2);for(let[e,n]of[[-9,0],[10,-3]])t.pack(`brute`,1,e,n,2);return(e.brutes??2)>2&&t.pack(`brute`,1,0,-8,3),t.s.hot=[{x:-14,z:8,r:6},{x:14,z:8,r:5.5},{x:0,z:-4,r:4.5},{x:18,z:-14,r:6}],t.s},data(e){let t=new b(`data`,e,{sky:e.sky??`night`,snow:.75,bumps:.4,hint:`They see what moves. Stand still and they forget you.`});for(let e=0;e<4;e++)for(let n=0;n<6;n++){let r=-20+n*8,i=10-e*9;t.r()<.86&&t.put(`rack`,r,i,0,1.6,6.4,3.4)}t.put(`wall`,-27,-5,0,1,42,7),t.put(`wall`,27,-5,0,1,42,7),t.put(`wall`,0,-27,0,55,1,7),x(t,0,-23,`archive`,`archive`,`The last lit screen: listen`,2.4,`rack`),t.goods(0,5,e,2),t.trees(16,36,52);for(let n=0;n<(e.drones??5);n++){let[e,n]=t.spot(6,22,1);t.pack(`drone`,1,e,n-8,1)}return t.s},camp(e){let t=new b(`camp`,e,{sky:`fire`,snow:.5,hint:`Their herd stands behind the tents.`});for(let[e,n,r]of[[-10,-10,.3],[10,-11,-.3],[-16,3,1],[16,2,-1],[0,-20,0]])t.put(`tent`,e,n,r,6,6,3.4);t.put(`fire`,0,-6,0,1,1,1,{r:1});for(let e=0;e<12;e++){let n=.9+e*.4;t.put(`fence`,Math.sin(n)*27,-Math.cos(n)*-27-4,n,4,.4,1.8)}x(t,0,-27,`freed-herd`,`herd`,`Cut the ropes: 3 reindeer`,2.2,`gate`),t.put(`truck`,7,9,.5,2.6,6,2.6),t.trees(20,32,52),t.goods(4,2,e,2);let n=t.pack(`raider`,e.raiders??5,0,-8,8);return t.pack(`archer`,e.archers??2,0,-18,7,n),e.captain&&t.s.foes.push({k:`captain`,x:0,z:-12,group:n,name:e.captain}),t.s},post(e){let t=new b(`post`,e,{sky:e.sky??`day`,snow:.5,bumps:.6,hint:`When they call, stand. They only want to be obeyed.`});for(let e of[-1,1])t.put(`wall`,e*18,4,0,24,1.2,3.4),t.put(`booth`,e*5,4,0,2.4,2.4,3);t.put(`gate`,0,4,0,7.6,1,4,{soft:!0}),t.put(`house`,-15,-14,.1,11,9,5),t.put(`house`,16,-16,-.1,11,9,5),t.put(`wall`,0,-34,0,50,1.2,3.4);for(let[e,n,r]of[[-8,18,.4],[7,22,2.8],[2,12,1.4],[12,12,.9],[-16,14,2]])t.put(`truck`,e,n,r,2.6,6,2.6);x(t,0,-28,`relieved`,`post`,`The station bell: ring the end of their shift`,2.6,`lamp`),x(t,16,-26,`armoury`,`post`,`The evidence room: break the seal (bolts, parts)`,2.2,`crate`),t.trees(16,34,52),t.trees(6,18,40,`rock`),t.goods(3,3,e,1);let n=++t.group;for(let[e,r]of[[-6,-2],[6,-3],[-3,-20],[10,-22],[0,-12]])t.pack(`warden`,1,e,r,1.5,n);return t.s},delta(e){let t=new b(`delta`,e,{sky:`sick`,snow:0,bumps:.22,storm:160,hint:`The river breathes. When it comes in, be on the high ground.`});t.s.firm=[{x:0,z:41,r:7},{x:-9,z:25,r:4.5},{x:12,z:21,r:4.5},{x:1,z:9,r:5},{x:-20,z:6,r:4.5},{x:21,z:2,r:5},{x:-8,z:-9,r:5},{x:11,z:-14,r:4.5},{x:-24,z:-20,r:5},{x:0,z:-30,r:7}],t.put(`pipe`,-5,-40,0,5,12,5),t.put(`pipe`,5,-40,0,5,12,5),x(t,0,-31,`outfall`,`outfall`,`The outfall: shut it (the river may live)`,3);for(let e of t.s.firm.slice(1)){let n=t.r()*6.28;t.put(`stump`,e.x+Math.sin(n)*e.r*.7,e.z+Math.cos(n)*e.r*.7,0,1,1,4+t.r()*2,{r:.3}),t.put(`barrel`,e.x-Math.sin(n)*e.r*.7,e.z-Math.cos(n)*e.r*.7,0,1,1,1.1,{r:.6})}t.trees(30,14,52,`stump`),t.goods(0,0,e,1);let n=t.s.firm;for(let[e,r]of[[2,`food`],[4,`parts`],[5,`food`],[6,`parts`],[7,`medicine`],[8,`food`],[8,`parts`],[9,`parts`]])t.cache(r,1+ +(t.r()<.4),n[e].x+(t.r()-.5)*2,n[e].z+(e===9?3:0)+(t.r()-.5)*2);t.s.tide=!0;let r=t.pack(`raider`,e.raiders??2,11,-14,2);return t.pack(`archer`,e.archers??1,-8,-9,2,r),t.s},lab(e){let t=new b(`lab`,e,{sky:e.sky??`dusk`,snow:.45,bumps:.5,hint:`Whoever you let out will know which side they are on.`});t.put(`wall`,0,-32,0,56,1.2,7);for(let e of[-1,1])t.put(`wall`,e*28,-14,0,1.2,36,6),t.put(`wall`,e*17,4,0,22,1.2,5);t.put(`gate`,0,4,0,11,1,4.4,{soft:!0}),t.put(`house`,-18,-6,0,9,8,5),t.put(`house`,19,-7,0,9,8,5),t.put(`silo`,22,-25,0,5,5,8,{r:2.4}),t.s.kin=[];for(let[e,n,r]of[[1,-18,-22],[2,0,-26],[3,13,-20]])t.put(`cage`,n,r-1.9,0,3,3,2.6),t.s.marks.push({x:n,z:r+1.1,deed:`freed-${e}`,group:`cage${e}`,label:`Open the cage`,hold:1.4}),t.s.kin.push({x:n,z:r-1.9,deed:`freed-${e}`});t.put(`crate`,-5,-12,.3,2.2,2,1.8),t.put(`crate`,7,-9,1,2.2,2,1.8),t.put(`barrel`,3,-17,0,1,1,1.1,{r:.6}),t.put(`lamp`,-8,-3,0,1,1,5,{r:.2}),t.trees(24,34,52),t.goods(1,3,e,1,2);let n=t.pack(`raider`,e.raiders??4,0,-12,7);return t.pack(`archer`,e.archers??1,8,-24,3,n),t.pack(`brute`,e.brutes??1,-6,-18,3),t.s},tomb(e){let t=new b(`tomb`,e,{sky:`night`,snow:.3,bumps:.12,storm:170,hint:`They walk when nobody is looking. Look.`}),n=(e,n,r)=>{for(let i=0;i<4;i++){let a=r.filter(e=>e[0]===i).map(e=>e[1]).sort((e,t)=>e-t),o=[-e,...a.flatMap(e=>[e-2,e+2]),e];for(let r=0;r<o.length;r+=2){let a=o[r],s=o[r+1],c=(a+s)/2,l=s-a+1.4;i===0?t.put(`tier`,c,e,0,l,1.6,n):i===2?t.put(`tier`,c,-e,0,l,1.6,n):t.put(`tier`,i===1?e:-e,c,0,1.6,l,n)}}};n(30,3.2,[[0,9],[0,-16]]),n(20,5.4,[[2,6],[3,9],[1,-8]]),n(10,8,[[0,0]]),x(t,-4,-6,`let-sleep`,`rich`,`The battery: take it, and let him sleep (4 parts)`,2.4,`rack`),x(t,4,-6,`woken`,`rich`,`The switch: wake him`,2.4,`lamp`);for(let[e,n]of[[-25,25],[25,-25],[-25,-10],[15,15],[-15,-15]])t.put(`fire`,e,n,0,1,1,1,{r:.8,soft:!0});for(let[e,n,r]of[[`food`,25,12],[`parts`,-25,5],[`food`,0,-25],[`medicine`,15,0],[`food`,-15,8],[`parts`,0,15],[`parts`,6,3],[`bolts`,-6,4],[`food`,25,-14]])t.cache(e,e===`bolts`?3:1+ +(t.r()<.5),n+(t.r()-.5)*2,r+(t.r()-.5)*2);t.trees(8,36,50,`rock`);for(let[e,n]of[[-25,-25],[15,-15],[0,0]])t.pack(`watcher`,1,e,n,1);return t.s},star(e){let t=new b(`star`,e,{sky:`night`,snow:.25,bumps:.5,storm:150,hint:`It beats like a heart. Put a stone between you and the beat.`});t.s.star={x:0,z:-12,r:8},t.put(`star`,0,-12,0,16,16,7,{r:8});for(let e=0;e<3;e++)for(let n=0;n<6+e*2;n++){let r=n/(6+e*2)*6.283+e*.5,i=15+e*9.5;Math.hypot(Math.sin(r)*i,-12+Math.cos(r)*i)<43&&t.put(`tier`,Math.sin(r)*i,-12+Math.cos(r)*i,r,3.4,1.3,2.6)}return x(t,-9.5,-16,`star-out`,`star`,`The black lever: put it out, take its heart (5 parts)`,2.6,`crate`),x(t,9.5,-16,`star-kept`,`star`,`The hopper: feed it, let it burn steady`,2.6),t.trees(8,36,50,`rock`),t.goods(1,4,e,1),t.pack(`raider`,e.raiders??3,0,8,6),t.pack(`drone`,e.drones??1,18,4,3),t.s},isle(e){let t=new b(`isle`,e,{sky:e.sky??`dusk`,snow:0,bumps:1.1,storm:140,hint:`Nothing here is ground. Keep moving, or it takes you in.`});t.s.firm=[{x:1.5,z:42,r:6},{x:-13,z:12,r:4},{x:14,z:-4,r:4},{x:-6,z:-22,r:5}],t.s.mire=!0,t.put(`ship`,27,-20,.8,8,26,10),t.put(`tent`,-13,10,.4,5,5,3),t.put(`gantry`,-6,-27,0,4,4,15),x(t,-6,-21.5,`adrift`,`adrift`,`The cable: cut it, and let the island go`,2.4);for(let e=0;e<34;e++){let[e,n]=t.spot(9,44,2.4),r=1+t.r()*1.7;t.put(`junk`,e,n,t.r()*6,r*2,r*2,1.2+t.r()*3,{r})}t.goods(2,7,e,1);let n=t.pack(`raider`,e.raiders??3,0,-10,8);return t.pack(`archer`,e.archers??1,13,-4,2,n),t.s},day(e){let t=new b(`day`,e,{sky:`fire`,snow:0,bumps:.15,storm:100,hint:`The light on the ground comes first. Be elsewhere.`});for(let[e,n,r,i,a]of w)t.put(`block`,e,n,0,r,i,a);for(let[e,n]of[[-4,14],[5,-4],[-5,-18],[5,26]])t.put(`lamp`,e,n,0,1,1,6,{r:.2});for(let[e,n,r]of[[3,9,.3],[-2.4,-9,2.6],[-3,27,.2],[2.6,-21,3]])t.put(`truck`,e,n,r,2.6,6,2.6);let n=t.s.props[0];Object.assign(n,{k:`cellar`,x:0,z:-38,yaw:0,w:4,d:3,h:1.6});for(let[e,n,r]of[[1,24,27],[2,-23.5,-2],[3,24,-8]])t.s.marks.push({x:n,z:r,deed:`child-${e}`,group:`child${e}`,label:`Take the child by the hand`,hold:.7});return t.s.rain=!0,t.s},city(e){let t=new b(`city`,e,{sky:`fire`,snow:.55,bumps:.5,storm:115,hint:`Hold the gate until the lights come on.`});t.put(`damwall`,0,-38,0,96,9,30),t.put(`gate`,0,6,0,9,1,4,{soft:!0});for(let e of[-1,1])t.put(`wall`,e*15,6,0,20,1.4,4),t.put(`wall`,e*33,4,e*.12,17,1.4,4);for(let[e,n]of[[-14,-12],[14,-12],[-4,-22],[22,-20]])t.put(`house`,e,n,0,8,7,4.5);return t.put(`fire`,0,-6,0,1,1,1,{r:.8}),t.trees(18,34,50),t.s.spawn={x:0,z:0,yaw:0},t.s.props[0].x=5,t.s.props[0].z=-10,t.goods(0,0,e,2),C(t,e,32)},valley(e){let t=new b(`valley`,e,{sky:`fire`,snow:.12,bumps:1.5,storm:115,hint:`Hold the pass until your people are through.`});t.trees(30,12,50,`rock`);for(let[e,n]of[[-10,-14],[10,-16],[0,-24]])t.put(`tent`,e,n,0,6,6,3.4);return t.put(`fire`,0,-8,0,1,1,1,{r:.8}),t.trees(16,26,52),t.s.spawn={x:0,z:2,yaw:0},t.s.props[0].x=6,t.s.props[0].z=-6,t.goods(0,0,e,2),C(t,e,32)}};function C(e,t,n){let r=[],i=[[[`raider`,3]],[[`raider`,2],[`archer`,2]],[[`wolf`,3],[`raider`,2]],[[`raider`,4],[`archer`,1],[`brute`,t.brutes??1]]],a=1-.3*!!t.helpers;return i.forEach((i,o)=>{let s=++e.group,c=(e.r()-.5)*1.1,l=[];for(let[r,o]of i)if(o)for(let i=0;i<Math.max(1,Math.round(o*a+(t.raiders??0)*.34));i++){let t=c+(e.r()-.5)*.7;l.push({k:r,x:Math.sin(t)*n,z:Math.cos(t)*n,group:s,awake:!0})}r.push({at:5+o*24,foes:l})}),e.s.waves=r,t.kin&&(e.s.kin=Array.from({length:t.kin},(t,n)=>({x:e.s.spawn.x-3+n*2,z:e.s.spawn.z-3}))),e.s}var w=[[-14,18,12,12,13],[14,20,12,14,17],[-15,2,13,13,19],[15,1,12,15,11],[-14,-16,12,15,15],[15,-18,13,14,21],[-32,10,12,16,12],[32,8,12,18,16],[-32,-12,13,16,18],[33,-14,12,16,12],[-18,-35,14,11,14],[18,-36,14,11,12]];Object.keys(S);var T=(e,t)=>S[e](t),E=class{spec;depth;R=44;blocks;sky;caches=[];pockets=[];eels=[];marks=[];me={x:0,y:-1.2,z:0,vx:0,vy:0,vz:0,v:0,yaw:Math.PI,pitch:0,hp:100,phase:0,dash:0,st:`free`,t:0};air;tank;loot={food:0,parts:0,medicine:0,bolts:0};load=0;noise=0;t=0;leaving=0;over=null;deeds=[];events=[];r;hint;throats=[];through=0;constructor(t){this.spec=t,this.r=e(t.seed*131+9),this.tank=this.air=t.air??46,this.sky=t.sky??`day`;let n=this.r;if(t.id===`lowtown`)this.depth=19,this.blocks=[...w.map(([e,t,n,r,i])=>({x:e,z:t,w:n,d:r,h:Math.min(i,21),k:`block`})),{x:0,z:-36,w:6,d:6,h:25,k:`steeple`},{x:4,z:9,w:2.6,d:6,h:2.6,k:`truck`},{x:-3,z:-9,w:2.6,d:6,h:2.6,k:`truck`}];else if(t.id===`seas`){this.depth=21,this.blocks=[{x:0,z:-15,w:100,d:5,h:70,k:`cliff`}];for(let[e,t,n,r]of[[-20,8,7,9],[16,12,9,6],[22,-4,5,12],[-8,24,6,5],[-18,-28,6,8],[20,-32,7,6],[4,-36,5,10]])this.blocks.push({x:e,z:t,w:n,d:n,h:r,k:`cliff`});this.throats.push({x:-13,y:2.4-this.depth,z:-8},{x:12,y:2.4-this.depth,z:-22})}else{this.depth=24,this.blocks=[];for(let e of[-13,13])for(let t of[-24,-2])this.blocks.push({x:e,z:t,w:3.4,d:3.4,h:30,k:`leg`});for(let[e,t,n,r,i]of[[-24,-12,9,9,7],[22,-28,10,8,6],[2,-13,8,12,5],[-6,20,7,14,6]])this.blocks.push({x:e,z:t,w:n,d:r,h:i,k:`tank`})}this.hint=t.id===`seas`?`The hole breathes in. Something warm is on the other side.`:`It is blind. It comes to those who hurry.`;let r=(e,t,n)=>!this.blocks.some(r=>Math.abs(e-r.x)<r.w/2+n&&Math.abs(t-r.z)<r.d/2+n),i=t.id===`lowtown`?[`food`,`food`,`parts`,`parts`,`parts`,`medicine`,`parts`,`food`]:t.id===`seas`?[`food`,`food`,`medicine`,`food`,`parts`,`food`,`parts`,`food`]:[`parts`,`parts`,`parts`,`parts`,`food`,`medicine`,`parts`];for(let e=0;e<(t.rich??0);e++)i.push(e%2?`parts`:`food`);for(let e of i)for(let i=0;i<80;i++){let i=n()*6.28,a=8+n()*30,o=Math.sin(i)*a,s=Math.cos(i)*a;if((t.id!==`seas`||s<-13==this.caches.length>2)&&r(o,s,1)&&!this.caches.some(e=>Math.hypot(e.x-o,e.z-s)<7)){this.caches.push({x:o,z:s,y:.5-this.depth,good:e,n:n()<.4?2:1,got:0,done:!1});break}}for(let[e,r]of t.id===`lowtown`?[[7,-10],[-7,-28],[23,14],[-24,8]]:t.id===`seas`?[[10,4]]:[[-13,.6],[2,-5.8],[22,-23]])this.pockets.push({x:e,z:r,y:4-this.depth+n()*3,r:1.8});for(let e=0;e<(t.eels??2);e++){let e=n()*6.28;this.eels.push({x:Math.sin(e)*26,z:Math.cos(e)*26,y:-this.depth*.6,yaw:n()*6,pitch:0,v:2,st:`drift`,t:0,to:e,heard:0,phase:n()*9})}t.id===`lowtown`?this.marks.push({x:0,z:-31.6,y:15-this.depth,deed:`bell`,group:`bell`,label:`The bell: strike it for whoever is left`,hold:1.4,got:0,done:!1,shut:!1}):t.id===`seas`?this.marks.push({x:0,z:-30,y:-1.2,deed:`lantern`,group:`lantern`,label:`A raft like yours, empty: leave your lantern on it`,hold:1.6,got:0,done:!1,shut:!1}):this.marks.push({x:2,z:-21,y:1.6-this.depth,deed:`capped`,group:`well`,label:`The well: close it (black water stops)`,hold:2.6,got:0,done:!1,shut:!1})}guard=1;say(e,t,n={}){this.events.push({t:e,x:t.x,y:t.y,z:t.z,...n})}get left(){return this.air}step(e){if(this.over)return;this.t+=t;let i=this.me;if(i.t+=t,i.st===`dead`){i.vy=-.7,i.y=Math.max(.5-this.depth,i.y+i.vy*t),i.t>3&&(this.over=`fell`);for(let e of this.eels)this.eel(e);return}let a=Math.min(1,Math.hypot(e.x,e.z));if(i.dash=Math.max(0,i.dash-t),(e.hit||e.roll)&&i.dash<=0){i.dash=.9;let t=a>.2?Math.atan2(e.x,e.z):i.yaw;i.vx+=Math.sin(t)*6.4,i.vz+=Math.cos(t)*6.4,this.noise=1,this.say(`dash`,i)}let o=3.7-this.load*.14,s=1-Math.exp(-2.6*t);i.vx+=(e.x*o-i.vx)*s,i.vz+=(e.z*o-i.vz)*s;let c=e.hold?3.3-this.load*.24:-1.05-this.load*.16;i.vy+=(c-i.vy)*s;let l=i.y;i.x+=i.vx*t,i.z+=i.vz*t,i.y+=i.vy*t,i.v=Math.hypot(i.vx,i.vz),i.phase+=(.4+i.v*.5)*t,a>.1&&(i.yaw+=r(i.yaw,Math.atan2(e.x,e.z))*.07),i.pitch+=(n(i.vy*.22,-.7,.8)-i.pitch)*.08;let u=Math.hypot(i.x,i.z);u>this.R&&(i.x*=this.R/u,i.z*=this.R/u);for(let e of this.blocks){let t=e.h-this.depth,n=i.x-e.x,r=i.z-e.z,a=e.w/2+.5,o=e.d/2+.5;i.y>t+.5||Math.abs(n)>a||Math.abs(r)>o||(l>=t+.45?(i.y=t+.5,i.vy=0):a-Math.abs(n)<o-Math.abs(r)?i.x=e.x+Math.sign(n)*a:i.z=e.z+Math.sign(r)*o)}if(i.y=n(i.y,.5-this.depth,-.15),i.y<.55-this.depth&&(i.vy=Math.max(0,i.vy)),this.through-=t,this.through<=0){for(let[e,t]of this.throats.entries())if(Math.hypot(t.x-i.x,t.y-i.y,t.z-i.z)<1.9){let t=this.throats[1-e];i.x=t.x,i.y=t.y+.9,i.z=t.z+(e?1:-1)*4.6,i.vx=0,i.vz=(e?1:-1)*3,i.yaw=e?0:Math.PI,this.through=2.2,this.deeds.includes(`through`)||this.deeds.push(`through`);for(let e of this.eels)e.st=`drift`,e.heard=0;this.say(`through`,i,{n:e});break}}if(this.noise=Math.max(this.noise-t*.8,n((i.v-2.9)/1.2,0,1)*.6),i.y>-.4||this.pockets.some(e=>Math.hypot(e.x-i.x,e.z-i.z,e.y-i.y)<e.r)?(this.air<this.tank*.5&&this.say(`gasp`,i),this.air=Math.min(this.tank,this.air+24*t)):this.air-=t*(1+this.noise*.5),this.air<=0&&(this.air=0,i.hp-=26*t*this.guard),i.hp<=0){i.hp=0,i.st=`dead`,i.t=0,this.say(`fallen`,i);return}i.st===`hurt`&&i.t>.4&&(i.st=`free`);for(let e of this.eels)this.eel(e);let d=(e,t)=>Math.hypot(e.x-i.x,e.z-i.z,((e.y??i.y)-i.y)*.8)<t;for(let e of this.caches)if(!e.done&&d(e,1.9)){if(this.load>=6)break;e.got+=t,e.got>.7&&(e.done=!0,this.loot[e.good]+=e.n,this.load++,this.say(`got`,e,{who:e.good,n:e.n}))}for(let e of this.marks)if(!e.done&&d(e,2.1)&&(e.got+=t,e.got>e.hold&&(e.done=!0,this.deeds.push(e.deed),this.say(`deed`,{x:e.x,y:e.y,z:e.z},{who:e.deed}),e.deed===`bell`))){this.noise=1;for(let e of this.eels)e.heard=1,e.st=`come`,e.t=0}this.t>6&&i.y>-.9&&Math.hypot(i.x,i.z)<3.2?(this.leaving+=t/1.6,this.leaving>=1&&(this.over=`left`)):this.leaving=0}eel(e){let i=this.me;e.t+=t;let a=i.x-e.x,o=i.y-e.y,s=i.z-e.z,c=Math.hypot(a,o,s),l=i.st===`dead`?0:this.noise*n(1.5-c/26,0,1)*(this.throats.length&&i.z<-15?0:1),u=e.y,d=e.yaw,f=2;if(e.st===`drift`){e.to+=t*.07;let n=Math.sin(e.to)*25,r=Math.cos(e.to)*25;d=Math.atan2(n-e.x,r-e.z),u=-this.depth*(.55+.25*Math.sin(e.to*3)),l>.22&&(e.st=`come`,e.t=0,e.heard=1,this.say(`hear`,e))}else e.st===`come`?(e.heard=Math.max(+(l>.12),e.heard-t*.3),d=Math.atan2(a,s),u=i.y,f=3+e.heard*3,e.heard<=0&&(e.st=`gone`,e.t=0,this.say(`lose`,e)),c<2&&e.heard>.05&&(e.st=`bite`,e.t=0,i.st===`free`&&(i.hp-=24*this.guard,i.st=`hurt`,i.t=0,this.air=Math.max(0,this.air-7),i.vx+=a*2,i.vz+=s*2,this.say(`blood`,i,{n:2,who:`me`,yaw:e.yaw})))):(f=5,d=Math.atan2(-a,-s),u=-this.depth*.6,e.t>4&&(e.st=`drift`,e.t=0,e.to=Math.atan2(e.x,e.z)));e.yaw+=r(e.yaw,d)*.035,e.v+=(f-e.v)*.04,e.x+=Math.sin(e.yaw)*e.v*t,e.z+=Math.cos(e.yaw)*e.v*t;let p=n(u-e.y,-1,1)*Math.min(3,e.v);e.y+=p*t,e.pitch+=(p*.15-e.pitch)*.05,e.phase+=e.v*t;for(let t of this.blocks){if(e.y>t.h-this.depth+.8)continue;let n=e.x-t.x,r=e.z-t.z,i=t.w/2+1,a=t.d/2+1;Math.abs(n)<i&&Math.abs(r)<a&&(i-Math.abs(n)<a-Math.abs(r)?e.x=t.x+Math.sign(n)*i:e.z=t.z+Math.sign(r)*a)}}outcome(){let e=this.over===`fell`,t=t=>e?Math.floor(t/2):t,n=this.loot;return{fell:e,loot:{food:t(n.food),parts:t(n.parts),medicine:t(n.medicine),bolts:0},deeds:[...this.deeds],pal:`none`,kills:0,time:this.t,hp:this.me.hp,herd:0}}},D=(e,t)=>Math.sin(e*.0062+t)*26+Math.sin(e*.0143+t*2.1)*11,O=class{spec;length;bumps=[];thin=[];goods=[];riders=[];hint;slide=-90;me={x:0,s:0,v:9,vx:0,hp:100,lean:0,st:`free`,t:0,side:1,air:0,vy:0,y:0};herd;bolts;loot={food:0,parts:0,medicine:0,bolts:0};t=0;kills=0;crack=0;over=null;deeds=[];events=[];r;due=[];ids=0;shots=[];constructor(t){this.hint=t.id===`fells`?`The mountain is coming too. Do not slow down.`:t.id===`railway`?`Lean on a bike, and it goes into the ditch.`:`Thin ice carries the quick. Bikes are heavier than you.`,this.spec=t,this.length=t.length??1350,this.herd=t.herd,this.bolts=t.bolts??5;let n=this.r=e(t.seed*17+3),r=t.id===`strait`;for(let e=90;e<this.length-60;e+=t.id===`fells`?11+n()*10:15+n()*15){let r=(n()-.5)*2*15,i=t.id===`railway`&&n()<.3?`wagon`:n()<(t.id===`fells`?.34:.2)?`ridge`:`rock`;this.bumps.push({x:r,s:e,r:i===`wagon`?2.2:i===`ridge`?3:.9+n()*1.1,k:i,hit:!1})}if(r||t.id===`run`)for(let e=170;e<this.length-80;e+=(r?70:170)+n()*60)this.thin.push({x:(n()-.5)*20,s:e,w:7+n()*9,l:16+n()*16,open:0});for(let e=0;e<9;e++)this.goods.push({x:(n()-.5)*1.6*15,s:120+e*(this.length-220)/9+n()*40,good:n()<.55?`food`:`parts`,n:1,done:!1});for(let e=0;e<t.riders;e++)this.due.push(150+e*(this.length-400)/Math.max(1,t.riders)+n()*40);for(let e=0;e<(t.friends??0);e++)this.join(-26-e*6,!0)}guard=1;join(e,t=!1){let n=this.r()<.5?-1:1;this.riders.push({id:this.ids++,x:n*(8+this.r()*4),s:this.me.s+e,v:this.me.v+5,vx:0,hp:50,st:`ride`,t:0,side:n,cool:1.2,friend:t,lost:!1})}say(e,t,n={}){this.events.push({t:e,x:t.x,z:t.s,...n})}get left(){return Math.max(0,this.length-this.me.s)}get top(){return 19+Math.min(6,this.herd)*.9}step(e){if(this.over)return;this.t+=t;let r=this.me;if(r.t+=t,r.st===`dead`){r.v*=.97,r.s+=r.v*t,r.t>2.6&&(this.over=`fell`);return}let i=this.spec.id===`fells`,a=n((i?19:17)+e.z*6.5,10,this.top+(i?2:0));if(r.v+=(a-r.v)*(1-Math.exp(-.9*t)),r.vx+=(e.x*(6+r.v*.32)-r.vx)*(1-Math.exp(-3.4*t)),r.x+=r.vx*t,r.s+=r.v*t,r.lean+=(r.vx*.03-r.lean)*.12,Math.abs(r.x)>15&&(r.x=Math.sign(r.x)*15,r.vx*=-.3,r.v*=.985),(r.y>0||r.vy>0)&&(r.vy-=18*t,r.y=Math.max(0,r.y+r.vy*t),r.y<=0&&(r.vy=0,this.say(`land`,r))),r.st!==`free`&&r.t>.42&&(r.st=`free`),e.hit&&r.st===`free`){r.st=`swing`,r.t=0;let e,t=4.6;for(let n of this.riders){if(n.friend||n.st===`fall`||n.st===`sunk`)continue;let i=Math.hypot(n.x-r.x,(n.s-r.s)*.7);i<t&&(t=i,e=n)}r.side=e?Math.sign(e.x-r.x)||1:r.side,this.say(`swing`,r),e&&this.strike(e,30)}if(e.alt){if(this.bolts>0){this.bolts--;let e,t=44;for(let n of this.riders){if(n.friend||n.st===`fall`||n.st===`sunk`)continue;let i=Math.hypot(n.x-r.x,n.s-r.s);i<t&&(t=i,e=n)}this.say(`twang`,r),e&&(this.shots.push({x:r.x,s:r.s,v:Math.sign(e.s-r.s||1)*40+r.v,vx:(e.x-r.x)/Math.max(.1,t/40),life:t/40}),this.strike(e,55))}else this.say(`empty`,r)}for(let e=this.shots.length-1;e>=0;e--){let n=this.shots[e];n.life-=t,n.x+=n.vx*t,n.s+=n.v*t,n.life<=0&&this.shots.splice(e,1)}for(let e of this.bumps)!e.hit&&Math.abs(e.s-r.s)<e.r*.7+1&&Math.abs(e.x-r.x)<e.r+.7&&(e.k===`ridge`?(e.hit=!0,r.vy=5+r.v*.1,this.say(`jump`,r)):r.y<1&&(e.hit=!0,r.v*=e.k===`wagon`?.3:.5,r.vx=(Math.sign(r.x-e.x)||1)*8,this.harm(e.k===`wagon`?26:16,`crash`)));i&&(this.t>3&&this.t-.016666666666666666<=3&&(this.slide=r.s-62,this.say(`slide`,r)),this.t>3&&(this.slide=Math.max(this.slide+(17.2+Math.min(1.6,this.t*.03))*t,r.s-85),this.slide>r.s-2&&this.harm(46*t,`bury`,!0)));let o=!1;for(let e of this.thin)Math.abs(e.s-r.s)<e.l/2&&Math.abs(e.x-r.x)<e.w/2&&(e.open?r.y<.4&&this.harm(40*t,`wet`,!0):r.y<.4&&(o=!0,this.crack+=t*n((19.5-r.v)/5,0,1.6),this.crack>.55&&(e.open=1,this.crack=0,this.say(`break`,{x:e.x,s:e.s}),r.v*=.45,this.herd=Math.max(0,this.herd-1),this.say(`herd`,r),this.harm(20,`wet`))));o||(this.crack=Math.max(0,this.crack-t));for(let e of this.goods)!e.done&&Math.abs(e.s-r.s)<2&&Math.abs(e.x-r.x)<2.2&&(e.done=!0,this.loot[e.good]+=e.n,this.say(`got`,e,{who:e.good,n:e.n}));for(;this.due.length&&this.due[0]<r.s;)this.due.shift(),this.join(this.r()<.7?-30:-24);for(let e of this.riders)this.ride(e);r.s>=this.length&&(this.over=`left`)}strike(e,t){e.hp-=t,this.say(`blood`,e,{n:t>40?2:1,y:1.4,yaw:e.x>this.me.x?1.57:-1.57}),e.vx+=Math.sign(e.x-this.me.x)*4,e.hp<=0?(e.st=`fall`,e.t=0,e.lost=t>40,this.kills++,this.say(`kill`,e,{who:`rider`,n:2})):e.st===`wind`&&(e.st=`ride`,e.cool=1.4)}harm(e,t,n=!1){let r=this.me;r.st!==`dead`&&(r.hp-=e*this.guard,n||(this.say(t,r,{n:e}),r.st=`hurt`,r.t=0),r.hp<=0&&(r.hp=0,r.st=`dead`,r.t=0,this.say(`fallen`,r)))}ride(e){let r=this.me;if(e.t+=t,e.st===`gone`)return;if(e.st===`fall`||e.st===`sunk`){e.v*=e.st===`sunk`?.93:.975,e.s+=e.v*t,e.x+=e.vx*t,e.vx*=.98,e.t>5&&(e.st=`gone`);return}e.cool-=t;let i=r.s+(e.friend?7+e.id*4:.4),a=r.x+e.side*(e.st===`wind`?1.9:e.cool>.4?4.4:2.3);if(e.friend){let t=this.riders.find(e=>!e.friend&&e.st!==`fall`&&e.st!==`sunk`&&e.st!==`gone`);t?(i=t.s,a=t.x+(Math.sign(e.x-t.x)||1)*2,Math.hypot(t.s-e.s,t.x-e.x)<3.4&&e.cool<=0&&(e.cool=1.6,this.strike(t,26),this.say(`swing`,e))):a=e.side*7}e.v+=(n(r.v+(i-e.s)*.8,6,34)-e.v)*(1-Math.exp(-1.8*t));for(let t of this.bumps)t.k!==`ridge`&&t.s>e.s&&t.s-e.s<16&&Math.abs(t.x-e.x)<t.r+1&&(a=t.x+(Math.sign(e.x-t.x)||1)*(t.r+2.4));e.vx+=(n((a-e.x)*2.2,-9,9)-e.vx)*(1-Math.exp(-3.4*t)),e.x=n(e.x+e.vx*t,-17,17),e.s+=e.v*t;for(let n of this.riders)n!==e&&n.st===`ride`&&Math.abs(n.s-e.s)<2.2&&Math.abs(n.x-e.x)<1.6&&(e.x+=(Math.sign(e.x-n.x)||1)*2.4*t);for(let t of this.bumps)if(t.k!==`ridge`&&Math.abs(t.s-e.s)<t.r*.6+.6&&Math.abs(t.x-e.x)<t.r+.2){e.st=`fall`,e.t=0,e.v*=.2,e.friend||this.kills++,this.say(`kill`,e,{who:`rider`,n:2}),this.say(`crash`,e);return}for(let t of this.thin)if(Math.abs(t.s-e.s)<t.l/2-1&&Math.abs(t.x-e.x)<t.w/2-.6&&(t.open||!e.friend)){t.open=1,e.st=`sunk`,e.t=0,e.friend||(this.kills++,this.deeds.includes(`drowned`)||this.deeds.push(`drowned`)),this.say(`break`,t),this.say(`sunk`,e);return}if(e.friend)return;let o=Math.abs(e.s-r.s)<2.6&&Math.abs(e.x-r.x)<3;if(e.st===`wind`?e.t>.62&&(e.st=`hit`,e.t=0,o&&Math.abs(e.x-r.x)<2.6&&r.y<1.4&&(this.harm(13,`blow`),this.say(`blood`,r,{n:1,who:`me`,y:1.2,yaw:e.side<0?1.57:-1.57}))):e.st===`hit`?e.t>.4&&(e.st=`ride`,e.cool=1.6+this.r()):o&&e.cool<=0&&(e.st=`wind`,e.t=0,this.say(`wind`,e)),Math.abs(e.s-r.s)<2.4&&Math.abs(e.x-r.x)<1.35){let t=Math.sign(e.x-r.x)||1;r.vx*t>5?(this.strike(e,18),e.vx=t*11,r.vx*=-.2):e.x=r.x+t*1.36}}outcome(){let e=this.over===`fell`,t=t=>e?Math.floor(t/2):t,n=this.loot;return{fell:e,loot:{food:t(n.food),parts:t(n.parts),medicine:0,bolts:this.bolts},deeds:[...this.deeds],pal:`none`,kills:this.kills,time:this.t,hp:this.me.hp,herd:this.herd-this.spec.herd}}},k=`Tribes Arcade`,A=`tribes-arcade-set`,j={winter:`fair`,blood:!0,steady:!1,light:!1,sound:!1},M=(()=>{try{return{...j,...JSON.parse(localStorage.getItem(A)??`{}`)}}catch{return{...j}}})();function N(e){Object.assign(M,e);try{localStorage.setItem(A,JSON.stringify(M))}catch{}}var ee={mild:.55,fair:1,hard:1.4},te=null,ne=null,re=[],ie=null,ae=!1;function oe(){if(te)return te;let e=window.AudioContext;if(!e)return null;te=new e,ne=te.createGain(),ne.gain.value=.5,ne.connect(te.destination),ie=te.createBuffer(1,te.sampleRate*2,te.sampleRate);let t=ie.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;return te}function se(){for(let e of re){try{e.stop?.()}catch{}e.disconnect()}re=[]}var ce=`camp`;function le(e){if(ce=e,se(),!ae||!oe())return;let t=te,n=t.createBufferSource(),r=t.createBiquadFilter(),i=t.createGain(),a=t.createOscillator(),o=t.createGain();n.buffer=ie,n.loop=!0,r.type=e===`deep`?`lowpass`:`bandpass`,r.frequency.value=e===`deep`?140:e===`camp`?240:420,r.Q.value=.7,i.gain.value=e===`deep`?.35:e===`camp`?.05:.11,a.frequency.value=.13,o.gain.value=i.gain.value*.55,a.connect(o),o.connect(i.gain),n.connect(r),r.connect(i),i.connect(ne),n.start(),a.start(),re=[n,a,i,o]}function P(e,t,n,r,i,a=0){let o=te,s=o.createOscillator(),c=o.createGain(),l=o.currentTime+a;s.type=r,s.frequency.setValueAtTime(e,l),s.frequency.exponentialRampToValueAtTime(Math.max(20,t),l+n),c.gain.setValueAtTime(i,l),c.gain.exponentialRampToValueAtTime(1e-4,l+n),s.connect(c),c.connect(ne),s.start(l),s.stop(l+n)}function F(e,t,n,r=`bandpass`,i=1,a=t){let o=te,s=o.createBufferSource(),c=o.createBiquadFilter(),l=o.createGain(),u=o.currentTime;s.buffer=ie,c.type=r,c.frequency.setValueAtTime(t,u),c.frequency.exponentialRampToValueAtTime(a,u+e),c.Q.value=i,l.gain.setValueAtTime(n,u),l.gain.exponentialRampToValueAtTime(1e-4,u+e),s.connect(c),c.connect(l),l.connect(ne),s.start(u,Math.random()),s.stop(u+e)}var ue={swing:()=>F(.16,900,.18,`bandpass`,1.2,2600),blood:()=>{F(.13,420,.7,`lowpass`,1,120),P(120,50,.12,`sine`,.4)},kill:()=>{F(.3,300,.8,`lowpass`,1,80),P(90,35,.3,`sine`,.5)},twang:()=>{P(320,140,.14,`triangle`,.25),F(.1,2600,.1)},step:()=>F(.07,900,.05,`bandpass`,.8),roll:()=>F(.3,380,.16,`lowpass`),wind:()=>P(190,150,.16,`sawtooth`,.05),growl:()=>P(95,70,.35,`sawtooth`,.13),snarl:()=>P(210,90,.25,`sawtooth`,.12),roar:()=>{P(120,48,.8,`sawtooth`,.22),F(.8,260,.35,`lowpass`)},slam:()=>{P(70,26,.5,`sine`,.9),F(.4,200,.6,`lowpass`)},aim:()=>P(900,1500,.7,`square`,.03),zap:()=>{P(1800,200,.15,`square`,.1),F(.1,3e3,.2)},draw:()=>P(160,240,.6,`triangle`,.04),got:()=>{P(520,540,.12,`triangle`,.14),P(780,790,.18,`triangle`,.11,.09)},deed:()=>{P(58,40,1.8,`sine`,.8),F(1.6,180,.6,`lowpass`,1,60),P(196,196,1.6,`triangle`,.1,.3),P(294,294,1.6,`triangle`,.08,.6)},kneel:()=>P(98,98,1.4,`triangle`,.25),wave:()=>{P(146,146,.9,`sawtooth`,.09),P(110,110,1.4,`sawtooth`,.09,.5)},fallen:()=>P(160,36,1.8,`sine`,.5),down:()=>P(220,90,.8,`triangle`,.25),raised:()=>{P(262,262,.3,`triangle`,.14),P(392,392,.5,`triangle`,.12,.2)},halt:()=>{P(420,420,.22,`square`,.07),P(420,420,.5,`square`,.07,.3)},pass:()=>P(520,390,.25,`square`,.04),strike:()=>{P(60,22,.9,`sine`,.9),F(.9,240,.7,`lowpass`,1,50)},charge:()=>P(60,240,1.5,`sine`,.35),beat:()=>{P(52,30,1.2,`sine`,.9),F(.8,1600,.15,`highpass`)},tide:()=>F(2.6,200,.6,`lowpass`,1,700),ebb:()=>F(2,600,.35,`lowpass`,1,120),grind:()=>{F(.5,160,.6,`bandpass`,3),P(50,42,.5,`sawtooth`,.1)},slide:()=>{P(40,26,2.6,`sine`,.9),F(2.6,120,.8,`lowpass`,1,400)},through:()=>{F(1.4,160,.6,`lowpass`,1,1200),P(70,180,1.4,`sine`,.4)},sink:()=>F(.5,220,.3,`lowpass`),dash:()=>F(.4,300,.4,`lowpass`,1,120),hear:()=>P(46,70,1.6,`sine`,.7),gasp:()=>F(.5,1300,.3,`bandpass`,.8,700),break:()=>{F(.6,2200,.5,`highpass`),P(90,30,.7,`sine`,.7)},crash:()=>{F(.4,500,.8,`lowpass`),P(80,30,.4,`sine`,.7)},jump:()=>F(.4,500,.15,`bandpass`,1,1400),land:()=>P(80,34,.25,`sine`,.6),blow:()=>F(.12,600,.6,`lowpass`),spot:()=>P(330,440,.12,`square`,.05),empty:()=>P(180,170,.06,`square`,.05),night:()=>{[147,220,294].forEach((e,t)=>P(e,e,3.2,`triangle`,.05,t*.7))},end:()=>{[147,220,262,330,440].forEach((e,t)=>P(e,e,4,`triangle`,.06,t*.8))}};function de(e){ae&&te&&ue[e]&&ue[e]()}var fe=e=>({end:e.end.id,title:e.end.title,people:e.people,lanterns:e.lanterns,vow:e.vow,left:!!e.flags.leftMore}),I=`Sill`,pe=e=>structuredClone(e),me=t=>{let n=e(t.seed*977+t.r*7919+13);return t.r++,n},he=(e,t)=>e.folk.find(e=>e.id===t),ge=(e,t)=>he(e,t).alive,_e=`Aud.Berit.Corm.Dagny.Eskil.Frode.Gro.Hedda.Ivo.Jorun.Kettil.Liv.Mats.Nanna.Orla.Peder.Runa.Stig.Tove.Ulf.Vigdis.Wim.Ylva.Ansgar.Bodil.Ebbe.Fenn.Gisla.Hauk.Inger`.split(`.`);function ve(e,t,n){let r={seed:e,day:1,food:t===`seed`?7:8,parts:2,medicine:1,bolts:t===`bow`?9:4,people:24,herd:5,hp:100,folk:[{id:`ysolt`,name:`Ysolt`,skill:`hunter`,does:`shoots from far off`,pic:`ysolt`,alive:!0,hurt:!1,heart:0},{id:`odd`,name:`Odd`,skill:`engineer`,does:`opens things twice as fast`,pic:`odd`,alive:!0,hurt:!1,heart:0},{id:`maren`,name:`Maren`,skill:`healer`,does:`closes your wounds when it is quiet`,pic:`maren`,alive:!0,hurt:!1,heart:0},{id:`pim`,name:`Pim`,skill:`driver`,does:`carries half your load`,pic:`pim`,alive:!0,hurt:!1,heart:0}],flags:{},been:[],seen:[],lanterns:[],saga:[],vow:t,r:0,...n?{before:n}:{}};return r.saga.push({seed:`When the winter camp burned we were twenty-four, with five reindeer, and one of us had gone back into the fire for the seed corn.`,radio:`When the winter camp burned we were twenty-four, with five reindeer, and one of us had gone back into the fire for a radio that had never once worked.`,bow:`When the winter camp burned we were twenty-four, with five reindeer, and one of us had gone back into the fire for the long bow.`}[t]),n?.left&&(r.food+=2,r.bolts+=2,r.saga.push(`On the first morning there was a sack beside the road, tied with a knot that one of us might have tied, and a note: for whoever comes next.`)),r}function ye(e,t){let n=[],r=me(e);for(let a=0;a<t&&e.people>0;a++){let t=e.before?.lanterns??[],a=_e.filter(t=>!e.lanterns.includes(t)),o=a.filter(e=>!t.includes(e)),s=i(r,o.length?o:a.length?a:_e);e.people--,e.lanterns.push(s),n.push(s)}return n}var be=e=>e.length<2?e.join(``):`${e.slice(0,-1).join(`, `)} and ${e.at(-1)}`,xe=(e,t,n)=>{let r=he(e,t);r.alive=!1,r.gone=n,e.people--,e.lanterns.push(r.name)},L=(e,t,n)=>{let r=he(e,t);r.heart=Math.max(-3,Math.min(3,r.heart+n))},Se=e=>[1,2,3].filter(t=>e.flags[`kin${t}`]).length,Ce=e=>({helpers:!!(e.flags.healers||e.flags.sillSpared||e.flags.blossom||e.flags.relieved),brutes:+!e.flags.sealed,raiders:+!!e.flags.sillDead+ +!!e.flags.wanted-!!e.flags.adrift,kin:Se(e)}),we=e=>e.flags.sillDead?1:e.flags.sillSpared?-2:0,R=[{id:`farms`,layer:0,name:`Abandoned Farms`,pic:`abandoned-farms`,act:`foot`,brief:()=>`Two roofs, a silo, a tractor grown into the ground. The door of the barn has been scratched from the outside, for a long time, by something patient.`,stakes:()=>[`Food in the barn and round the yard`,`Wolves. They have been fed here before`],mission:e=>({act:`foot`,site:`farms`,wants:{seed:e.seed+1,wolves:4},pal:!0,bolts:e.bolts,aim:`Gather what you can carry. Then get back to the sled.`}),after:(e,t)=>(e.saga.push(t.fell?`At the farms the wolves had us on the ground before we had the barn open.`:t.kills>=4?`At the farms we killed the whole pack, and ate well, and did not talk about how thin they were.`:`We were quick at the farms, and left the wolves their barn.`),[t.fell?`They dragged you out by the collar.`:`Behind the last sack somebody had written the date, and under it: still here.`])},{id:`railway`,layer:0,name:`Abandoned Railway`,pic:`abandoned-railway`,act:`sled`,brief:()=>`The line runs dead straight out of the hills. Sacks still lie where the last train shook them off. Other people use it too: there are tyre marks between the rails.`,stakes:()=>[`Sacks along the line`,`Riders, and wagons lying across the way`],mission:e=>({act:`sled`,site:`railway`,wants:{seed:e.seed+2},pal:!1,bolts:e.bolts,riders:4,length:1150,aim:`Drive for the hills. Pick up what lies on the way.`}),after:(e,t)=>(t.fell||(e.flags.fast=!0),e.saga.push(t.fell?`On the old railway the sled went over, and the riders went through our things while we watched from the ditch.`:`We ran the old railway in one breath${t.kills?`, and ${t.kills===1?`a rider`:`${t.kills} riders`} stayed behind on it`:``}.`),[t.fell?`You wake to snow and an overturned sled.`:`When it is quiet again, the reindeer are steaming like kettles.`])},{id:`fells`,layer:0,name:`The High Fells`,pic:`crown-of-the-himalayas`,act:`sled`,brief:()=>`The short way goes over the top. All winter the snow has been leaning out from the ridge like somebody listening at a door. Nobody speaks. The reindeer have been told not to sneeze.`,stakes:()=>[`A day won, and sacks that other people dropped here in a hurry`,`The whole side of the mountain. It is faster than a tired sled`],mission:e=>({act:`sled`,site:`fells`,wants:{seed:e.seed+21},pal:!1,bolts:e.bolts,riders:2,length:1150,aim:`Down. Stay in front of it.`}),after:(e,t)=>t.fell?(e.saga.push(`We took the high fells too slowly, and the mountain lay down on us. They found the sled by the one lantern that would not go out.`),[`White, and then no colour at all. Then a hand.`]):(e.flags.snowed=!0,e.saga.push(`We brought the whole side of a mountain down behind us, and beat it to the valley. It closed the pass for good, and some of those who burned our camp were still in it.`),[`It is a long time before the snow has finished falling. When it has, there is no pass, and there are fewer engines.`])},{id:`dam`,layer:1,name:`Abandoned Dam`,pic:`abandoned-dam`,act:`foot`,brief:()=>`A wall between two hills, and a whole winter of water leaning on it. Below lies Lowtown. A band has the wall now. Its captain is called ${I}.`,stakes:e=>[`Red wheel: let the water out. The band loses its fort, and Lowtown drowns`,`Blue wheel: wake the turbine. Lowtown gets light. ${e.people>8?`Six of yours must stay to keep it`:`Two of yours must stay to keep it`}`],mission:e=>({act:`foot`,site:`dam`,wants:{seed:e.seed+3,captain:I},pal:!0,bolts:e.bolts,aim:`Reach the wall. Turn one wheel, or neither.`}),after:(e,t)=>{let n=[];if(z(e,t,n),t.deeds.includes(`dam-open`))e.flags.flooded=!0,L(e,`odd`,-2),e.saga.push(`We opened the dam. It took a day and a night to empty, and we heard Lowtown go under before we saw it.`),n.push(`The valley fills with a sound like a crowd standing up.`);else if(t.deeds.includes(`dam-held`)){e.flags.lit=!0;let t=e.people>8?6:2;e.people-=t,e.flags.keepers=!0,L(e,`odd`,2),e.saga.push(`We woke the turbine. ${t===6?`Six`:`Two`} of us stayed to feed it, and that night there were windows in Lowtown.`),n.push(`One lamp. Then a street of them. Nobody says anything for a while.`)}else e.flags.bandDam=!e.flags.sillDead,e.saga.push(t.fell?`The band threw us off the dam.`:`We fought at the dam and touched neither wheel.`),n.push(`Behind you the wall ticks and drips.`);return n}},{id:`ships`,layer:1,name:`Abandoned Ships`,pic:`abandoned-ships`,act:`foot`,brief:()=>`The sea left and the ships stayed. Smoke comes from the tallest. ${I}'s band winters here, and Ysolt has gone very quiet: her brother rode away with them four years ago.`,stakes:()=>[`Parts, more than anywhere on this road`,`Captain ${I}, who has never knelt. What you do then will be remembered`],mission:e=>({act:`foot`,site:`ships`,wants:{seed:e.seed+4,captain:I,rich:1},pal:!0,bolts:e.bolts,aim:`Take parts from the hulls. ${I} will not like it.`}),after:(e,t)=>{let n=[];return z(e,t,n),e.flags.sillDead?(e.flags.flooded=!0,e.flags.burst=!0,ge(e,`ysolt`)&&(L(e,`ysolt`,-2),e.flags.tamLost=!0),n.push(`With their captain gone, nobody is left who knows how to nurse the old dam. That night it goes by itself.`),e.saga.push(`With ${I} dead nobody minded the old dam, and it burst, and Lowtown went under. We had not thought of that.`)):e.flags.sillSpared?(e.flags.bandDam=!0,ge(e,`ysolt`)&&(L(e,`ysolt`,2),e.flags.tamKnown=!0),n.push(`A young man with Ysolt’s eyes helps the captain up. He looks back once.`)):(e.flags.bandDam=!0,e.saga.push(t.fell?`Among the dead ships we were beaten, and they let us crawl.`:`We robbed the dead ships like mice, and nobody caught us.`)),n}},{id:`post`,layer:1,name:`The Checkpoint`,pic:`gap`,act:`foot`,brief:()=>`A gate on an empty road. The five who keep it had an order, once, to stop everyone until relieved, and then there was nobody left to relieve them. They have been patched so often that there is more post than police. They still say please.`,stakes:()=>[`The station bell: end their shift. Nobody has thought of it in thirty-one years`,`Or the evidence room: bolts and parts, and it makes thieves of you`,`When they call out, stand still. They shoot only at those who do not`],mission:e=>({act:`foot`,site:`post`,wants:{seed:e.seed+22},pal:!0,bolts:e.bolts,aim:`Go through the gate as if you had papers.`}),after:(e,t)=>t.deeds.includes(`relieved`)&&!t.fell?(e.flags.relieved=!0,L(e,`ysolt`,1),e.saga.push(`At a checkpoint in the middle of nothing we rang the bell for the end of the shift, and five old guards saluted each other, and one of them asked us what day it was.`),[`They take off their helmets. Under the helmets they are very old. “Is somebody coming?” asks the sergeant. You say that you came.`]):t.deeds.includes(`armoury`)?(e.flags.wanted=!0,e.saga.push(`We broke the evidence room at the checkpoint. From that day there was a list, and it had one entry.`),[`Behind you a dry voice reads out your description, and gets it right.`]):t.kills?(e.saga.push(`We shot our way through a checkpoint that nobody had needed for thirty-one years.`),[`On the desk the book of those who passed is open. The last name is dated before you were born.`]):(e.saga.push(t.fell?`At the checkpoint we did not stand still when we were told to.`:`We stood still when we were told to, and the checkpoint let us by.`),[t.fell?`You are given a receipt for your injuries.`:`A stamp comes down on nothing, on the back of your glove.`])},{id:`taiga`,layer:2,name:`Taiga`,pic:`taiga`,act:`foot`,brief:()=>`Somebody brought them back, before, in a laboratory, for the wonder of it. Now one stands in a clearing, red-brown and enormous, with five wolves round it, and does not understand why it is alone.`,stakes:()=>[`Drive off the wolves, and it lives`,`Or kill it: seven days of meat for everyone`],mission:e=>({act:`foot`,site:`taiga`,wants:{seed:e.seed+5,wolves:5},pal:!0,bolts:e.bolts,aim:`Save the beast, or strike it. Both are possible.`}),after:(e,t)=>t.deeds.includes(`mammoth-dead`)&&!t.fell?(e.food+=7,e.flags.ateMammoth=!0,L(e,`maren`,-1),L(e,`pim`,-1),e.saga.push(`In the forest we killed a mammoth. There was meat for a week, and it had a tag in its ear with a name on it.`),[`It takes a long time to die, and longer to cut up. In its ear is a small plastic tag: BLOSSOM.`]):t.deeds.includes(`mammoth-saved`)&&!t.fell?(e.flags.blossom=!0,L(e,`pim`,2),e.saga.push(`In the forest we drove the wolves off a mammoth, and for days afterwards something large walked behind us at a distance.`),[`It breathes on you once, a warm gust that smells of hay. When you leave, it follows, far back, pretending not to.`]):(e.saga.push(`We went into the forest and came out again with less than we took in.`),[`The trees close behind you.`])},{id:`hospital`,layer:2,name:`Field Hospital`,pic:`field-hospital`,act:`foot`,brief:()=>`White tents, a red lamp, forty beds. The fever took the doctors first. A nurse holds up one finger, which means: no farther, or it means: one of you may help.`,stakes:e=>[`Leave 3 food (you have ${e.food}), and they will not forget it`,`Or take their medicine. Three guards, and none of them well`],mission:e=>({act:`foot`,site:`hospital`,wants:{seed:e.seed+6},pal:!0,bolts:e.bolts,aim:`Give, take, or gather parts and go.`}),after:(e,t)=>{if(t.deeds.includes(`fed-sick`))return e.food=Math.max(0,e.food-3),e.flags.healers=!0,L(e,`maren`,2),e.saga.push(`At the hospital we left food we could not spare, and a nurse wrote our name in a book.`),[`The nurse asks who you are. “The lantern people,” somebody says, and she writes it down, carefully, as if it could be needed.`];if(t.deeds.includes(`robbed-sick`)){e.flags.robbedSick=!0,L(e,`maren`,-3);let t=ye(e,2);return e.saga.push(`We took the medicine from the hospital. The fever came along with it, and took ${be(t)}.`),[`Three boxes. Two nights later ${be(t)} are dead of what was on them.`]}return t.kills?(L(e,`maren`,-2),e.saga.push(`We killed sick people at the hospital for a few parts.`)):e.saga.push(`We walked round the hospital. They watched us do it.`),[`The red lamp stays in sight for a long time.`]}},{id:`delta`,layer:2,name:`The Breathing River`,pic:`swamps`,act:`foot`,brief:()=>`Here the river goes into the sea by forty mouths, and none of them should be drunk from. Twice in the hour the water stands up and walks inland over everything. What it covers it burns. There are islands of clean ground, about as many as you have fingers.`,stakes:()=>[`Barrels and sacks on the high ground`,`The outfall at the far end: shut it, and the river has a chance`,`When the water comes, be standing on an island`],mission:e=>({act:`foot`,site:`delta`,wants:{seed:e.seed+23},pal:!0,bolts:e.bolts,aim:`From island to island, between two breaths of the river.`}),after:(e,t)=>t.deeds.includes(`outfall`)?(e.flags.river=!0,L(e,`maren`,1),e.saga.push(`We shut the great pipe in the delta. By the time we reached the sea there were birds again, standing in the river with an air of having always been there.`),[`The pipe coughs twice and is quiet. In the evening somebody small runs in shouting, with a fish. From now on there is one more food every evening, wherever the road follows water.`]):(e.saga.push(t.fell?`The river came in while we were still arguing about which island.`:`We crossed the poisoned delta between two tides and touched nothing with our hands.`),[t.fell?`Maren washes your eyes for an hour.`:`You burn the boots. It takes all night, and the smoke is blue.`])},{id:`lab`,layer:2,name:`The Institute`,pic:`classified-lab`,act:`foot`,brief:()=>`Before, some clever people taught animals to think, to see if it could be done; and it could; and then they went on, to see what else could be. The clever people are dead. Their guards sell tickets. At night, from the yard, you can hear somebody reciting the days of the week.`,stakes:()=>[`Three cages. Whoever comes out of them is a person, and must be fed like one`,`The keepers, and what the keepers have made of one of their own`],mission:e=>({act:`foot`,site:`lab`,wants:{seed:e.seed+24},pal:!0,bolts:e.bolts,aim:`Open the cages.`}),after:(e,t)=>{let n=[1,2,3].filter(e=>t.deeds.includes(`freed-${e}`)).length;if(t.fell||!n)return e.saga.push(n?`We opened the cages at the Institute, and those we had freed carried us out in their teeth, and then stood outside the firelight and would not come nearer.`:t.fell?`We could not get to the cages at the Institute.`:`We went through the Institute, and took what was useful, and left the cages shut. They said good night to us.`),n?[`You wake on somebody’s back. The somebody has four legs. In the morning they are gone.`]:(L(e,`pim`,-1),[`“Monday,” says the voice behind you. “Tuesday.”`]);for(let t=1;t<=n;t++)e.flags[`kin${t}`]=!0;return e.people+=n,L(e,`pim`,1),L(e,`maren`,1),e.saga.push(`At the Institute we opened ${n===3?`all three cages`:n===2?`two of the three cages`:`one cage of three`}. ${n===1?`She has`:`They have`} four legs and better manners than we do. Maren counted ${n===1?`her`:`them`} that evening without being told to.`),[`“Is it still Thursday?” asks the ${n>1?`eldest`:`wolf`}, outside. You say that it might be. ${n>1?`They all look`:`She looks`} at the sky for some time. “It is larger than we were told,” she says.`]}},{id:`lowtown`,layer:3,name:`Lowtown`,pic:`wasteland`,act:e=>e.flags.flooded?`dive`:`foot`,brief:e=>e.flags.flooded?`Lowtown is under nineteen metres of ${e.flags.burst?`water that nobody meant to let go`:`your water`}. The steeple still stands out of it. Something long goes round the houses at night; it is blind, Odd says, it only listens.`:e.flags.lit?`Your light burns in Lowtown. Half the street is out to see who brought it. The other half has come for the copper.`:`Lowtown lies dry below the dam, and ${I}'s people hold the crossroads. Every window is dark. Every window is looking.`,stakes:e=>e.flags.flooded?[`Cellars full of tins and tools`,`Your breath. And the one who listens`]:e.flags.lit?[`Friends, and full cupboards`,`Copper thieves at the crossroads`]:[`Food, parts, medicine`,e.flags.sillSpared?`The band. They know your face, and are not sure what it is worth`:`The band, at home`],mission:e=>e.flags.flooded?{act:`dive`,site:`lowtown`,wants:{seed:e.seed+7,rich:+!!e.flags.burst},pal:!1,bolts:0,eels:2,aim:`Down, gather, up. Your raft waits under the light.`}:{act:`foot`,site:`lowtown`,wants:{seed:e.seed+7,raiders:Math.max(1,4+we(e)-+!!e.flags.lit),archers:e.flags.lit?1:2,helpers:e.flags.lit,rich:e.flags.lit?2:0,sky:e.flags.lit?`dusk`:`night`},pal:!0,bolts:e.bolts,aim:`House to house. Then back to the sled.`},after:(e,t)=>e.flags.flooded?t.deeds.includes(`bell`)?(e.flags.bell=!0,e.people+=3,e.saga.push(`We dived to the steeple of Lowtown and struck the bell under the water, and three people came down from the hills who had thought they were the last.`),[`It rings green and slow. By evening three strangers stand on the shore, holding hands like children.`]):(e.saga.push(t.fell?`We dived in drowned Lowtown and it very nearly kept us.`:e.flags.burst?`We dived into Lowtown’s kitchens for tins. The tables were still laid.`:`We dived for tins in the town that we had drowned. The tables were still laid.`),[t.fell?`Hands, a rope, the raft. You cough up brown water.`:`In one kitchen the chairs had floated up and stood against the ceiling, waiting.`]):e.flags.lit?(e.people+=4,e.saga.push(`In Lowtown they had put lamps in the windows for us. Four of them came along when we left.`),[`Four of them come with you. One brings a kettle, and nothing else.`]):(e.saga.push(t.fell?`Lowtown’s streets were theirs, and they showed us.`:`We went through dark Lowtown house by house.`),[`A curtain moves. Nobody calls out.`])},{id:`plant`,layer:3,name:`Failed Nuclear Plant`,pic:`failed-nuclear-plant`,act:`foot`,brief:()=>`Two broken towers in yellow air. The snow does not lie here; it has better sense. The people who stayed to look after the core are still looking after it. They have grown.`,stakes:()=>[`Yellow wheel: drown the core, and the air clears for everyone east of here`,`Black wheel: draw the rods. Six parts, and a poison that will travel with the wind`],mission:e=>({act:`foot`,site:`plant`,wants:{seed:e.seed+8,brutes:2},pal:!0,bolts:e.bolts,aim:`Keep out of the glowing ground. One wheel, or none.`}),after:(e,t)=>{let n=[];if(t.deeds.includes(`plant-sealed`)?(e.flags.sealed=!0,L(e,`odd`,2),e.saga.push(`We drowned the core at the plant. Behind us, for the first time in thirty years, it snowed there.`),n.push(`Something under the floor sighs and goes out. An hour later it is snowing, white.`)):t.deeds.includes(`plant-stripped`)?(e.flags.ash=!0,L(e,`odd`,-1),e.saga.push(`We drew the rods for their metal, and the wind took the rest. Every sky after that was the wrong colour.`),n.push(`The needle stops moving, because it cannot go any farther.`)):(e.saga.push(`We left the plant as it was, humming.`),n.push(`It hums behind you like something that knows a song.`)),t.time>95||t.fell){let t=ye(e,1);t.length&&(e.saga.push(`${t[0]} had been too long in the yellow air, and glowed a little, and died.`),n.push(`${t[0]} had waited too long by the sled, in that air.`))}return n}},{id:`star`,layer:3,name:`The Small Sun`,pic:`singularity-reactor`,act:`foot`,brief:()=>`They wanted a sun that would fit in a building. They got it on the last morning, so nobody had time to be proud. The building is gone. The sun is still there, about as big as a barn, beating slowly, in a ring of standing stones that used to be a wall.`,stakes:e=>[`Put it out: its heart is five parts of a metal that nobody can make any more`,`Or feed it, and it will burn steady for a hundred years. ${e.people>8?`Four of yours`:`One of yours`} must stay to do the feeding`,`It beats. Be behind a stone when it does`],mission:e=>({act:`foot`,site:`star`,wants:{seed:e.seed+25},pal:!0,bolts:e.bolts,aim:`From stone to stone, between two beats.`}),after:(e,t)=>{if(t.deeds.includes(`star-out`))return e.flags.starOut=!0,L(e,`odd`,-2),e.saga.push(`We put out the small sun for its metal. It went without a sound, the way you close the eyes of somebody, and then we noticed how cold it was.`),[`Snow begins to fall in the ring, for the first time. Odd stands in it with his hat in his hands.`];if(t.deeds.includes(`star-kept`)){let t=e.people>8?4:1;return e.people-=t,e.flags.starKept=!0,L(e,`odd`,2),e.saga.push(`We fed the small sun until it stopped shaking. ${t===4?`Four`:`One`} of us stayed to look after it, and from the next hill it looked like morning, in the wrong place.`),[`It steadies. The light goes from white to the colour of bread. “Well,” says Odd to it, “there you are.” There are houses to be built round a thing like that.`]}return e.saga.push(t.fell?`The small sun beat once while we were in the open, and that was enough.`:`We went round the small sun from stone to stone, like mice round a stove, and left it as it was.`),[t.fell?`Your shadow is still on the stone behind you. It will be there for a while.`:`For days, whenever you blink, it is there.`]}},{id:`tomb`,layer:3,name:`The Rich Man’s House`,pic:`buried-artifact`,act:`foot`,brief:()=>`The year before the Day a man with too much money built himself a stepped mountain of black stone, lay down in the middle of it in a cold bed, and left word that he was to be woken when things improved. The bed still hums. The corridors are full of statues of him.`,stakes:()=>[`Tins for one man for two hundred years`,`His battery: four parts. He will not feel anything. He has not for a long time`,`Or wake him. He owned a great deal, and may remember where it is`,`The statues do not move. Not while you look at them`],mission:e=>({act:`foot`,site:`tomb`,wants:{seed:e.seed+26},pal:!0,bolts:e.bolts,aim:`Inwards. Keep your eyes on the statues.`}),after:(e,t)=>t.deeds.includes(`let-sleep`)?(e.flags.tombDark=!0,L(e,`maren`,-1),e.saga.push(`In a black house we took the battery from under a sleeping man, because we were awake.`),[`The hum stops. It is astonishing how loud it was. Somebody goes back and closes the door.`]):t.deeds.includes(`woken`)&&!t.fell?(e.flags.woken=!0,e.flags.launch=!0,e.people++,L(e,`odd`,1),e.saga.push(`In a black house we woke a man who had paid to miss everything. He asked if things had improved. Nobody liked to say.`),[`He sits up. “Have things improved?” he says. You look at each other. He looks at you, for some time, from your boots up. “I had a ship,” he says then. “I believe it is still under guarantee.” And he tells you where it stands.`]):(e.saga.push(t.fell?`In a black house something of stone struck us from behind. There had been nothing behind us.`:`We ate a rich man’s tins in the corridors of his black house, back to back, so that somebody was always looking.`),[t.fell?`You wake outside, in the snow, laid out neatly, with your hands folded.`:`When you look back from the hill there is a row of them on the lowest step. There was no row before.`])},{id:`strait`,layer:4,name:`Arctic Strait`,pic:`melted-arctic`,act:`sled`,brief:e=>`Twelve kilometres of sea with a skin on it. ${e.flags.flooded?`All that water from the dam is under there now, pushing: the ice is bad this year. `:``}${e.flags.sillDead?`Behind you engines start, a great many. They have not forgotten ${I}.`:e.flags.sillSpared?`Engines start behind you. Then you see who rides in front, standing up in the saddle: ${I}, waving the others off.`:`Behind you engines start.`}`,stakes:e=>[`The far shore, and what lies on the ice`,e.flags.sillSpared?`Bad ice, and those of the band who would not listen`:`Bad ice, and riders. Dark ice will not carry a bike`],mission:e=>({act:`sled`,site:`strait`,wants:{seed:e.seed+9},pal:!1,bolts:e.bolts,riders:e.flags.sillDead?9:e.flags.sillSpared?4:6,friends:e.flags.sillSpared?2:0,length:1450,aim:`Fast over the dark ice. Do not stop for anything.`}),after:(e,t)=>{let n=[];if(e.flags.sillSpared?(e.flags.debtPaid=!0,e.saga.push(`On the strait ${I} rode beside us and against their own people, and at the far shore lifted a hand and turned round.`),n.push(`${I} lifts one hand. That makes you even, it says.`)):e.saga.push(t.fell?`The strait took the sled, and we walked the last of it wet.`:t.deeds.includes(`drowned`)?`On the strait we led the riders over dark ice, and heard them stop.`:`We crossed the strait with engines behind us the whole way.`),t.fell){let t=ye(e,1);n.push(`${t[0]??`Somebody`} went through and did not come up.`),t[0]&&e.saga.push(`${t[0]} is still in the strait.`)}else n.push(`Land. The reindeer lie down in their harness.`);return n}},{id:`platform`,layer:4,name:`Abandoned Oil Platform`,pic:`abandoned-oil-platform`,act:`dive`,brief:()=>`It stands on four legs far out in the grey, with a wood growing on its roof. Whatever they dropped in forty years lies at its feet. And the well was never closed.`,stakes:()=>[`Parts by the sackful`,`Close the well, if your breath lasts: the fish may come back`],mission:e=>({act:`dive`,site:`platform`,wants:{seed:e.seed+10},pal:!1,bolts:0,eels:2,aim:`Parts lie at the feet of the platform. So does the well.`}),after:(e,t)=>t.deeds.includes(`capped`)?(e.flags.capped=!0,e.food+=3,e.saga.push(`Under the oil platform we closed the well with our hands. There were fish by the next morning, as if they had been waiting outside.`),[`The black thread thins, and stops. In the morning there is one fish. Then the water is full of them.`]):(e.saga.push(t.fell?`They pulled us from under the platform by the rope.`:`We took what lay under the oil platform and left the well bleeding.`),[`Your hair smells of it for a week.`])},{id:`seas`,layer:4,name:`Where Two Seas Touch`,pic:`low-salinity-spot`,act:`dive`,brief:e=>`There is a line on the water, straight as a ruler: grey on this side, green on the other. ${ge(e,`pim`)?`Pim puts a hand in on the far side and takes it out again and looks at it. “It’s warm,” says Pim, in a very small voice.`:`Pim used to tell of a warm sea. Nobody says this aloud.`} At the bottom, below the line, there is a hole, and it is breathing in.`,stakes:()=>[`What grows on the other side. Some of it has its own handle`,`Your breath. You must come back by the way you went`,`On this side, one of the blind ones that listen`],mission:e=>({act:`dive`,site:`seas`,wants:{seed:e.seed+27},pal:!1,bolts:0,eels:1,aim:`Down to the hole, and through. Then home by the same door.`}),after:(e,t)=>(t.deeds.includes(`through`)&&(e.flags.warmSea=!0,L(e,`pim`,2)),t.deeds.includes(`lantern`)&&!t.fell?(e.flags.mirror=!0,e.saga.push(`We dived through a hole in the bottom of our sea and came up in another, under other stars. There was a raft there, exactly like ours, and nobody on it. We left a lantern on it, lit.`),[`When you climb out on this side, your own raft is as you left it; except that there is a lantern hanging on the mast. It is not one of yours. It is lit.`]):(e.saga.push(t.fell?`The hole between the seas breathed in, and we were not ready.`:t.deeds.includes(`through`)?`We dived through a hole in the bottom of our sea and came up in a warm one, and nobody believed us until they saw the fruit.`:`We dived where two seas touch, and stayed on our own side, and have wondered about it since.`),[t.deeds.includes(`through`)?`You put the thing down by the fire: yellow, curved, with its own handle. Nobody touches it for quite a while.`:`The line on the water is still there in the morning. It has moved a little nearer.`]))},{id:`isle`,layer:4,name:`The Island Nobody Made`,pic:`runaway-phase-transition`,act:`foot`,brief:()=>`Everything that was ever thrown away went down the rivers and met here. In time it held together; in time there was grass on it. A band lives on it now, and fights another band for it, and it drifts, moored by a single cable to a dead crane.`,stakes:()=>[`Parts. It is made of parts`,`The cable: cut it, and island, war and all go out to sea without you`,`It is not ground. Stand still, and it takes you in`],mission:e=>({act:`foot`,site:`isle`,wants:{seed:e.seed+28,raiders:3},pal:!0,bolts:e.bolts,aim:`Keep moving. Rest only on the rafts.`}),after:(e,t)=>t.deeds.includes(`adrift`)&&!t.fell?(e.flags.adrift=!0,e.saga.push(`We cut the cable, and the island that nobody made sailed away with its whole war on board. We could hear them for a long time, still winning.`),[`It goes slowly, like a big animal getting up. Two small figures on the beach of bottles stop fighting to look at you. One of them waves.`]):(e.saga.push(t.fell?`The island of rubbish took us in up to the neck, and was sorry to let us go.`:`We picked over the island of rubbish. In one bag there was a birthday, complete.`),[t.fell?`It takes three people and a reindeer to pull you out.`:`Paper hats, eleven candles, a card. You put it back the way it was.`])},{id:`data`,layer:5,name:`Data Centre Ruins`,pic:`data-centre-ruins`,act:`foot`,brief:e=>`Everything anybody ever knew, in rows, in the dark. The machines that guard it never had the news.${e.vow===`radio`?` Since noon the radio out of the fire has been saying a number, over and over.`:``}`,stakes:()=>[`Parts, and a lit screen at the far end that has something to say`,`Machines that shoot what moves`],mission:e=>({act:`foot`,site:`data`,wants:{seed:e.seed+11,drones:5},pal:!0,bolts:e.bolts,aim:`Reach the lit screen. Stillness hides you.`}),after:(e,t)=>t.deeds.includes(`archive`)?(e.flags.launch=!0,L(e,`odd`,1),e.saga.push(`In the data ruins the last screen was still counting. It said that one ship stood ready, and had stood ready for thirty-one years, and was sorry for the delay.`),[`WE ARE SORRY FOR THE DELAY, says the screen. BOARDING WILL BEGIN WHEN PASSENGERS ARRIVE. And under it, a place.`]):(e.saga.push(`We took parts out of the data ruins, and did not find out what they had been for.`),[`A red eye turns, sees nothing moving, and turns away.`])},{id:`camp`,layer:5,name:`The Riders’ Camp`,pic:`nuclear-waste-dump`,who:`bikers`,act:`foot`,brief:e=>e.flags.sillSpared?`${I}'s own camp, and ${I} is out. The ones who stayed never agreed about you. Behind the tents stand three reindeer with your mark in their ears.`:e.flags.sillDead?`They have a new captain, and the new captain has something to prove. Behind the tents stand three reindeer with your mark in their ears.`:`${I}'s camp. Behind the tents stand three reindeer with your mark in their ears. So that is who burned the winter camp.`,stakes:()=>[`Your own reindeer, and their stores`,`Everyone who burned your home, at supper`],mission:e=>({act:`foot`,site:`camp`,wants:{seed:e.seed+12,raiders:5+Math.min(1,we(e))-+!!e.flags.snowed,archers:e.flags.sillSpared?1:2,captain:e.flags.sillSpared?void 0:e.flags.sillDead?`Rusk`:I},pal:!0,bolts:e.bolts,aim:`Cut the reindeer loose. Take what you like. Leave.`}),after:(e,t)=>{let n=[];return!e.flags.sillDead&&!e.flags.sillSpared&&z(e,t,n),t.deeds.includes(`freed-herd`)&&!t.fell?(e.herd+=3,L(e,`pim`,2),e.saga.push(`We took our reindeer back from the riders’ camp. They knew us.`),n.push(`They know you. One of them leans on you with its whole weight.`)):e.saga.push(t.fell?`At the riders’ camp we were the supper’s entertainment.`:`We went into the riders’ camp and came out with their bread.`),e.flags.tamKnown&&ge(e,`ysolt`)&&(e.flags.tamHome=!0,e.people++,L(e,`ysolt`,2),e.saga.push(`Ysolt’s brother cut the last rope from the other side. He came home with us, and she did not speak to him for a day, and then did not stop.`),n.push(`A knife comes through the last rope from the other side. “You took your time,” says Ysolt’s brother.`)),n}},{id:`day`,layer:5,name:`The Day Itself`,pic:`school`,act:`foot`,brief:()=>`A school with no roof. The oldest of you will not go past it. She was nine, she says, when the sky came down, and she had not told this before. Then she tells it: the street, the light on the ground, the cellar with the green door. And while she tells it, everybody by the fire is there.`,stakes:()=>[`Three children in the street, besides her. She knows their names`,`Where the light touches the ground, a moment later there is no ground`,`Nothing can be won here. It has already happened`],mission:e=>({act:`foot`,site:`day`,wants:{seed:e.seed+29},pal:!1,bolts:0,aim:`Take the children by the hand. Get to the green door.`}),after:(e,t)=>{let n=t.fell?0:[1,2,3].filter(e=>t.deeds.includes(`child-${e}`)).length;e.flags.dayTold=!0;for(let t of e.folk)t.alive&&L(e,t.id,1);return t.fell?(e.saga.push(`She told us about the Day, and stopped in the middle, and said that this was how it was in her dreams. In the morning she told us the rest.`),[`She stops there. “No,” she says after a while. “That is only how I dream it.”`]):n===3?(e.flags.cellar=!0,e.people+=3,e.saga.push(`She told us how four children sat behind a green door while the world ended. Then we went and looked, and there was the door; and we knocked, for politeness; and it was opened.`),[`“And that is all of us,” she says. “Four.” Nobody speaks. Then Odd gets up, and takes a lamp, and goes round the back of the school, and there is a green door. He knocks. It is opened, after a time, by three very old people, who look past him at her, and one of them says: “You said you were only going to see if it had stopped.”`]):(e.saga.push(`She told us about the Day, and the green door, and ${n?`the ${n===1?`one`:`two`} who came in with her`:`how she had sat behind it by herself`}. Behind the school we found the door, and scratched on the inside of it, low down, ${n?`${n+1} names`:`one name`}.`),[`Behind the school there is a green door. On the inside, at the height of a child, ${n?`${n+1} names are`:`one name is`} scratched. She puts her hand flat on ${n?`them`:`it`}. “There should be four,” she says.`])}},{id:`light`,layer:6,name:`The City of Light`,pic:`abandoned-dam`,act:`foot`,open:e=>!!e.flags.lit||!!e.flags.starKept,brief:e=>(e.flags.lit?`Your people kept the turbine turning. Round it`:`Your people kept the small sun fed. It burns like a stove in the middle of the snow. Round it`)+` there are roofs, and smoke, and somebody has painted a sign. The last riders are coming up the valley to put it out.`,stakes:()=>[`Hold the gate, and this is where the road ends`,`If the gate falls, the light goes out`],mission:e=>({act:`foot`,site:`city`,wants:{seed:e.seed+13,...Ce(e)},pal:!0,bolts:e.bolts+4,aim:`Four waves. Stand in the gate.`}),after:(e,t)=>Ee(e,t,`light`)},{id:`ark`,layer:6,name:`Abandoned Cosmodrome`,pic:`abandoned-cosmodrome`,act:`sled`,open:e=>!!e.flags.launch&&e.parts>=6,brief:()=>`It stands where the screen said, with ivy up to the third stage. Odd has the parts. The tanks are filling, and will not wait for anybody: not for you, not for the riders behind you.`,stakes:e=>[`Six of your ${e.parts} parts go into the ship`,`Bring the sled in under the engines before they light`],mission:e=>({act:`sled`,site:`run`,wants:{seed:e.seed+14},pal:!1,bolts:e.bolts+2,riders:e.flags.sillDead?8:6,friends:e.flags.sillSpared?2:0,length:1250,aim:`To the ship. Everyone is on this sled.`}),after:(e,t)=>(e.parts-=6,Ee(e,t,`ark`))},{id:`warm`,layer:6,name:`The Warm Valley`,pic:`flooded-caldera`,act:`foot`,brief:e=>`A crater with a lake in it, and no snow. The mountain keeps the ground warm, for reasons of its own. ${e.vow===`seed`?`Somebody takes out the seed corn that came through the fire and does not say anything.`:`Somebody takes off their gloves, looks at their hands, and starts to laugh.`} Others have seen the steam too.`,stakes:()=>[`Hold the pass, and plant`,`If the pass falls, you are on the road again, fewer`],mission:e=>({act:`foot`,site:`valley`,wants:{seed:e.seed+15,...Ce(e)},pal:!0,bolts:e.bolts+4,aim:`Four waves. Hold the pass.`}),after:(e,t)=>Ee(e,t,`warm`)}],Te=e=>R.find(t=>t.id===e);function z(e,t,n){t.fell||(t.deeds.includes(`captain-dead`)?(e.flags.sillDead=!0,e.saga.push(`Captain ${I} knelt in the snow in front of us, and we did it anyway. The others ran, and have been telling it ever since.`),n.push(`${I} had been about to say something.`)):t.deeds.includes(`captain-spared`)&&(e.flags.sillSpared=!0,e.saga.push(`Captain ${I} knelt in the snow in front of us, and we walked away.`),n.push(`Behind you ${I} stays on one knee much longer than the wound requires.`)))}var B={light:e=>[`The City of Light`,`The gate held.${e.flags.starKept?` Nobody has been cold here since.`:``} In the spring people came who had seen the glow from forty kilometres off and had taken it for a fire. We are ${e.people} here, not counting them, and by now we count them.${e.flags.sealed?` The rain is clean.`:``}${e.flags.flooded?` On still days you can see Lowtown.`:``}`],ark:e=>[`One Ship`,`The ivy burned first. Then the ground fell away: the strait, ${e.flags.flooded?`the long new lake over Lowtown`:`the small lamps of Lowtown`}, the whole white country with our track across it like a scratch on a plate. We are ${e.people}, and we weigh nothing. The ship keeps apologising for the delay.`],warm:e=>[`Warm Ground`,`${e.vow===`seed`?`The seed corn came up in nine days, a green so bright that some of the young ones were afraid of it.`:`We had no seed. We planted what we found in our pockets, and three things came up, and one was beans.`} We are ${e.people}. ${e.flags.blossom?`In the evening something enormous comes to the edge of the field, and is given a turnip.`:`The mountain mutters at night, and we mutter back.`}`],dark:e=>[`The Last Lantern`,`There were not enough hands left to carry the lanterns, so we hung them in a tree. ${e.lanterns.length} of them. They burned until morning. If you came this way you will have seen them.`],road:e=>[`Still on the Road`,`We could not hold it. We are ${e.people} now, and the sled is lighter, and there is always another valley. In the evening we light the lanterns, all ${e.lanterns.length} of them, and say the names, and then somebody says: well.`]};function Ee(e,t,n){let r=n;if(t.fell){let t=ye(e,4);r=e.people<6?`dark`:`road`,e.saga.push(`At the end we lost ${be(t)}, and the place with them.`)}else e.saga.push({light:`We held the gate of the city, four times in one night, until every lamp was lit.`,ark:`We drove the sled in under the engines with the riders at our heels, and the door closed.`,warm:`We held the pass above the warm valley until the last of us was through.`}[n]);return!t.fell&&e.flags.blossom&&e.saga.push(`And out of the dark, at the worst of it, came something very large that remembered us.`),et(e,r),[]}function et(e,t){let[n,r]=B[t](e);e.end={id:t,title:n,text:r}}var tt=t=>{let n=t.day-1;if(n<6){let r=R.filter(e=>e.layer===n),i=e(t.seed*53+n*1009+7);for(;r.length>2;)r.splice(Math.floor(i()*r.length),1);return r}return R.filter(e=>e.layer===6&&(e.open?.(t)??!0))},nt=e=>Math.max(1,Math.ceil(e.people/8));function rt(e,t,n,r){let i=[],a=typeof t.act==`function`?t.act(e):t.act;e.been.push(t.id),e.food+=n.loot.food,e.parts+=n.loot.parts,e.medicine+=n.loot.medicine;let o=t.id===`day`;if(a!==`dive`&&!o&&(e.bolts=n.loot.bolts),e.herd=Math.max(1,e.herd+n.herd),o||(e.hp=Math.max(n.fell?45:35,Math.round(n.hp))),n.herd<0&&i.push(`${n.herd===-1?`A reindeer`:`${-n.herd} reindeer`} went through the ice.`),n.fell&&t.layer<6&&t.id!==`strait`&&!o){let t=ye(e,1);t[0]&&(i.push(`${t[0]} carried you out, and did not live.`),e.saga.push(`${t[0]} went back for us, and is on the sled now, as a light.`))}r&&n.pal===`lost`&&(xe(e,r,t.name),i.push(`${he(e,r).name} is dead. You take the lantern and light it yourself.`),e.saga.push(`${he(e,r).name} stayed at ${t.name===`Taiga`?`the taiga`:t.name}. Nobody drives the sled over that place in the story; we always go round.`));for(let t of e.folk)t.hurt&&t.id!==r&&(t.hurt=!1);return r&&n.pal===`hurt`&&(he(e,r).hurt=!0,i.push(`${he(e,r).name} is hurt, and needs a day.`)),i.push(...t.after(e,n)),i}function it(e){if(e.end)return[];let t=[],n=nt(e);if(e.flags.river&&e.food++,e.food>=n)e.food-=n,e.hp=Math.min(100,e.hp+22),t.push(`${e.people} people eat ${n} food.`);else{let r=n-e.food;if(e.food=0,e.herd>2)e.herd--,e.food+=2,t.push(`There is not enough. One of the reindeer does not see the morning.`),e.saga.push(`We ate one of the reindeer, and nobody said its name.`);else{let n=ye(e,r);t.push(`There is not enough. ${be(n)} ${n.length>1?`do`:`does`} not wake.`),e.saga.push(`Hunger took ${be(n)}.`)}}return e.hp<70&&e.medicine>0&&(e.medicine--,e.hp=Math.min(100,e.hp+40),t.push(`Maren’s box is opened. You will have a scar and an opinion about it.`.replace(`Maren’s`,ge(e,`maren`)?`Maren’s`:`The medicine`))),e.day++,e.people<6&&(et(e,`dark`),e.saga.push(`And then we were too few.`)),t}var at=[{id:`echo-ysolt`,who:`ysolt`,when:e=>!!e.before&&e.day>=2,text:e=>{let t=e.before,n=t.lanterns.length,r=n?be(t.lanterns.slice(-3)):``;return{dark:`Ysolt has found a tree. ${n>1?`There are ${n} lanterns`:`There is a lantern`} in it, burnt out long ago, with a name scratched into ${n>1?`every one`:`it`}. “${r||`Nobody`}”, she reads. “They had a sled like ours.” Under the tree somebody has left a tin.`,road:`There are sled tracks at the edge of the firelight, old ones, and lighter than ours. “They stopped here,” says Ysolt. “${n?`They lit their lanterns. ${r}: it is written in the snow crust. `:``}Then one of them said something short, and they went on.” They have left a tin on a stone.`,light:`Ysolt has been looking at the south for an hour. There is a glow there that is not the sun. “Somebody got a city to light,” she says. By the road stands a post with a number cut into it, ${t.people}, and under the number a tin.`,ark:`Something crosses the sky, too slow for a star. It blinks twice, politely. “${t.people} people,” says Ysolt. “It says so on the stone over there. They wanted somebody to know.” On the stone there is a tin.`,warm:`A stick has been set up beside the road, with a cloth on it, and in the cloth three beans. “Nine days,” Ysolt reads, “and do not be afraid of the green.” It is signed by ${t.people} people. Beneath the stick is a tin.`}[t.end]},say:[{label:`Open the tin`,so:e=>(e.food+=2,e.medicine++,`Dried fish, and a small brown bottle, and a list of names with room at the bottom. You eat the fish. You keep the list.`)},{label:`Put something in, for the next ones`,so:e=>(L(e,`ysolt`,2),e.food=Math.max(0,e.food-1),e.flags.leftMore=!0,`“There is nobody behind us,” says Ysolt. You tie the sack anyway. She watches how you tie it, and undoes it, and ties it better.`)}]},{id:`flood-odd`,who:`odd`,when:e=>!!e.flags.flooded&&!e.flags.burst,text:()=>`“I helped build that dam,” says Odd. “Not the wall. The little door for the fish.” He holds his hands out to the fire and looks at them as if they were tools he had lent to somebody.`,say:[{label:`“We had no choice.”`,so:e=>(L(e,`odd`,-1),`“There were two wheels,” says Odd. “I counted.”`)},{label:`Ask how the fish door worked`,so:e=>(L(e,`odd`,2),e.flags.oddMakes=!0,e.parts+=2,`It takes him till midnight to explain it. In the morning there is a small brass thing on your blanket. It does nothing. It does it very well. Two good parts lie beside it.`)}]},{id:`dead-ysolt`,who:`ysolt`,when:e=>!!e.flags.sillDead,text:()=>`Ysolt cleans the same arrow for an hour. “My brother followed that captain into the ice once, to fetch a dog,” she says. “I only mention it.”`,say:[{label:`“They burned our camp.”`,so:e=>(L(e,`ysolt`,-1),`“Yes,” she says. “That is what they will be saying too.”`)},{label:`“I should not have done it.”`,so:e=>(L(e,`ysolt`,2),e.bolts+=4,`She puts the arrow in your quiver, and three more. “Then do not waste it,” she says.`)}]},{id:`spared-pim`,who:`pim`,when:e=>!!e.flags.sillSpared,text:e=>`“You let ${I} go,” says Pim. “I told the little ones that you did. Then I told them that you didn’t. I wanted to see which one they liked.”`,say:[{label:`“Which one did they like?”`,so:e=>(L(e,`pim`,1),e.flags.telling=!0,`“The first,” says Pim, disgusted. “They made me tell it twice.”`)},{label:`“Tell them the truth.”`,so:e=>(L(e,`pim`,-1),`“I did,” says Pim. “That’s when they went to sleep.”`)}]},{id:`robbed-maren`,who:`maren`,when:e=>!!e.flags.robbedSick,text:()=>`Maren has laid the stolen boxes in a row and reads the labels aloud, slowly, with the names of the patients on them. She does not look at you. She does not leave anybody out.`,say:[{label:`Listen to the end`,so:e=>(L(e,`maren`,2),e.medicine++,`There are thirty-one. Afterwards she closes the boxes, and moves over, so that there is room by the fire.`)},{label:`“Ours would have died.”`,so:e=>(L(e,`maren`,-1),he(e,`maren`).heart<=-3?(he(e,`maren`).alive=!1,he(e,`maren`).gone=`left`,e.people--,e.medicine=0,e.saga.push(`Maren went back to the hospital with the boxes. We found her footprints, very straight.`),`In the morning she is gone, and the boxes are gone. Her footprints go back the way you came, very straight.`):`“Some of ours did,” says Maren.`)}]},{id:`fed-maren`,who:`maren`,when:e=>!!e.flags.healers,text:()=>`“That nurse was nineteen,” says Maren. “She asked me what to do when it gets worse. I said, wash your hands and lie to them.” She thinks. “I ought to have said it the other way round.”`,say:[{label:`“How do you lie to us?”`,so:e=>(L(e,`maren`,1),e.hp=Math.min(100,e.hp+30),`“You are looking well,” says Maren, and changes your bandage.`)},{label:`Share your ration with her`,so:e=>(L(e,`maren`,2),e.food=Math.max(0,e.food-1),e.medicine++,`She eats it all, quickly, like somebody stealing. Then she finds a last bottle at the bottom of her box and gives it to you.`)}]},{id:`mammoth-pim`,who:`pim`,when:e=>!!e.flags.blossom,text:()=>`Something breathes in the dark beyond the sleds. Pim has given it a name, and will not say what the name is, and has given it half a loaf as well.`,say:[{label:`“We can spare another half.”`,so:e=>(L(e,`pim`,2),e.food=Math.max(0,e.food-1),e.flags.blossomFed=!0,`Pim goes out with the bread, and is gone for an hour, and comes back covered in long red hairs.`)},{label:`“Not our bread, Pim.”`,so:e=>(L(e,`pim`,-1),`“It was mine,” says Pim. “I wasn’t hungry.” This is plainly untrue.`)}]},{id:`ash-odd`,who:`odd`,when:e=>!!e.flags.ash,text:()=>`The fire burns green at the edges. “It does that now,” says Odd. “It will do that for about nine hundred years. I worked it out on the way. It was something to do.”`,say:[{label:`“We needed the parts.”`,so:e=>(L(e,`odd`,-1),e.parts++,`“We did,” says Odd. “They are good parts.” He turns one over. It is warm.`)},{label:`Move everyone upwind`,so:e=>(L(e,`odd`,1),e.food=Math.max(0,e.food-1),`You break camp at midnight and lose a sack in the dark. In the morning Odd’s needle stands a finger lower.`)}]},{id:`fall-ysolt`,who:`ysolt`,when:e=>e.lanterns.length>=2,text:e=>`The lanterns on the sled knock together when the wind gets up. ${be(e.lanterns.slice(-3))}. “They are talking about us,” says Ysolt.`,say:[{label:`“What do they say?”`,so:e=>(L(e,`ysolt`,1),`“That we should have gone left,” says Ysolt. “They always say that.”`)},{label:`Tie them tighter`,so:e=>(e.flags.quiet=!0,`It is much quieter then. It is not better.`)}]},{id:`kin-pim`,who:`pim`,when:e=>Se(e)>0,text:()=>`The one from the first cage has lain down nearest to the fire, and watches Pim’s mouth. “When you tell it,” she says, “are the wolves always wicked?” Pim has stopped talking. Nobody has seen this happen before.`,say:[{label:`“Try it another way, Pim.”`,so:e=>(L(e,`pim`,2),e.flags.telling=!0,`Pim begins again. This time the wolves are only hungry. It takes twice as long, and it is a much better story, and nobody sleeps till it is over.`)},{label:`“In the old ones, yes.”`,so:e=>(L(e,`pim`,-1),`“Then I shall not be in the old ones,” she says, and lays her head on her paws, and goes on listening.`)}]},{id:`relieved-ysolt`,who:`ysolt`,when:e=>!!e.flags.relieved,text:()=>`“They stood there for thirty-one years,” says Ysolt, “because nobody came to tell them that it was over.” She turns a bolt in her fingers. “Who comes to tell us?”`,say:[{label:`“I do. Go to sleep.”`,so:e=>(L(e,`ysolt`,2),`She looks at you as if you had said it in a foreign language that she used to know. Then she lies down where she is, and sleeps for eleven hours, and somebody else keeps watch.`)},{label:`“Nobody. Not yet.”`,so:e=>(e.bolts+=3,`“Good,” says Ysolt. “I only wanted to know.” In the morning there are three new bolts by your bed.`)}]},{id:`star-odd`,who:`odd`,when:e=>!!e.flags.starOut||!!e.flags.starKept,text:e=>e.flags.starOut?`Odd has the heart of the small sun on his knee, wrapped in a sock. “It took four thousand people to light that,” he says. “I have been trying to work out how many it took to put it out. I keep getting one and a half.”`:`“I have been thinking,” says Odd, “that it is the only thing they built that year that was not for hitting somebody.” He looks back. There is a glow behind the hill, where no town is.`,say:[{label:`Sit with him`,so:e=>(L(e,`odd`,2),e.hp=Math.min(100,e.hp+10),`You sit. After an hour he says, “Thank you, that was very interesting,” although neither of you has said anything.`)},{label:`Ask what else it could do`,so:e=>(L(e,`odd`,1),e.parts++,`He tells you. You understand the first word. He is so pleased to be asked that he gives you a part he has been hiding.`)}]},{id:`woken-maren`,who:`maren`,when:e=>!!e.flags.woken,text:()=>`The man from the black house has asked who is in charge here, and what it would cost. “I told him we have no money,” says Maren. “He said that he had plenty, and could he please buy a blanket.”`,say:[{label:`Give him a blanket`,so:e=>(L(e,`maren`,1),e.flags.blanket=!0,`He holds it for a while. He looks for somewhere to put his thanks, finds that he has never needed one, and in the end carries water until midnight.`)},{label:`“He can wash the bowls for it.”`,so:e=>(e.food++,`He washes the bowls. He is very bad at it. By the last one he has begun to hum, and he has found a whole portion that everybody else had missed.`)}]},{id:`day-pim`,who:`pim`,when:e=>!!e.flags.dayTold,text:()=>`“But was it like that?” asks Pim. “The light on the ground, and then the noise after?” The old woman thinks about it. “It was a Tuesday,” she says. “I had a new pencil.”`,say:[{label:`“Put the pencil in, Pim.”`,so:e=>(L(e,`pim`,2),`Pim puts the pencil in. It is the only part of the story that anybody ever cries at.`)},{label:`Look for a pencil`,so:e=>{for(let t of e.folk)t.alive&&L(e,t.id,1);return`It takes four people most of the night. It is only a stub, and it is green. She puts it behind her ear, and does not say a word, and wears it there from then on.`}}]},{id:`plain-odd`,who:`odd`,when:()=>!0,text:()=>`Odd has taken the sled’s runner apart to see why it is not broken. “Everything I ever mended was mended for a war,” he says. “I would like to make one thing that is only good for tea.”`,say:[{label:`Give him 1 part`,so:e=>e.parts<1?`You turn out your pockets. He looks at what is in them, kindly.`:(e.parts--,L(e,`odd`,2),e.flags.tea=!0,`By morning there is tea. It tastes of brass. People who have not spoken for a week ask for more.`)},{label:`“Mend the runner, Odd.”`,so:e=>(e.flags.runner=!0,`“It isn’t broken,” he says. “That’s what is so interesting.”`)}]},{id:`plain-ysolt`,who:`ysolt`,when:()=>!0,text:()=>`Ysolt teaches the small ones to walk without sound. When they are good at it they vanish one after the other into the dark, laughing; and then there is no laughing. She waits for exactly as long as she can bear. “Now,” she says, and they all come back.`,say:[{label:`Learn it with them`,so:e=>(L(e,`ysolt`,1),e.bolts+=2,`You are the worst of them by a long way. They are very happy about it.`)},{label:`Count them, twice`,so:e=>(L(e,`ysolt`,1),`Everyone is there. You count once more, to be able to sleep.`)}]},{id:`plain-pim`,who:`pim`,when:()=>!0,text:()=>`Pim says that at the end of the road there is a sea so warm that people get into it on purpose. Nobody believes this. Several people ask what else there is.`,say:[{label:`“Go on.”`,so:e=>(L(e,`pim`,1),e.flags.telling=!0,`There is a fruit with its own handle. There is a bird that says your name wrong. You have not heard them laugh like this since the fire.`)},{label:`“Get some sleep.”`,so:e=>(e.hp=Math.min(100,e.hp+10),`The fire is allowed to burn down. It is a good, long, ordinary night.`)}]},{id:`plain-maren`,who:`maren`,when:()=>!0,text:()=>`“I counted us again,” says Maren. “I do it every evening. It is not a medical procedure.”`,say:[{label:`“How many are we?”`,so:e=>`“${e.people},” says Maren. “I got ${e.people+1} the first time. I must have counted the kettle.”`},{label:`Count with her`,so:e=>(L(e,`maren`,1),e.hp=Math.min(100,e.hp+15),`You go from bed to bed with the light held low. Somebody small asks if you are the moon.`)}]}];function ot(e){let t=at.filter(t=>!e.seen.includes(t.id)&&ge(e,t.who)&&t.when(e)),n=t.filter(e=>!e.id.startsWith(`plain`));if(n.length)return n[0];let r=me(e);return t.length?i(r,t):void 0}var st=e=>e.alive?e.hurt?[`hurt`,`hurt, needs a day`]:e.heart<=-2?[`angry`,`has not forgiven you`]:e.heart<0?[`worried`,`is not sure of you`]:e.heart>=2?[`glad`,`would follow you anywhere`]:[`calm`,``]:[`calm`,``],ct=e=>e>0?`glad`:e<=-2?`angry`:e<0?`worried`:`calm`,lt={"flood-odd":`grieving`,"dead-ysolt":`worried`,"robbed-maren":`angry`,"fed-maren":`tired`,"mammoth-pim":`glad`,"ash-odd":`worried`,"fall-ysolt":`grieving`,"relieved-ysolt":`tired`,"day-pim":`worried`,"plain-maren":`tired`},ut=(e,t)=>t.id===`star-odd`?e.flags.starOut?`grieving`:`glad`:lt[t.id]??`calm`;function dt(e,t){let n=t.folk.filter(e=>e.alive).map(t=>({f:t,by:t.heart-he(e,t.id).heart})).filter(e=>e.by).sort((e,t)=>Math.abs(t.by)-Math.abs(e.by)).slice(0,2).map(({f:e,by:t})=>({f:e,mood:ct(t),say:t>0?`${e.name} is glad of what you did.`:t<=-2?`${e.name} will not look at you.`:`${e.name} looks at you, and away.`}));if(t.lanterns.length>e.lanterns.length){let e=t.folk.find(e=>e.alive&&!n.some(t=>t.f===e));e&&(n.length>1&&n.pop(),n.push({f:e,mood:`grieving`,say:`${e.name} lights the new lantern.`}))}return n}var ft=e=>e.alive&&!e.hurt&&e.heart>-3;function pt(e){let t=[],n=(n,r,i,a)=>{let o=he(e,n);t.push(o.alive?o.heart>=1?r:i:o.gone===`left`?`Maren wrote once. It was a list of names. All of them had lived.`:a)};if(n(`ysolt`,e.flags.tamHome?`Ysolt and her brother hunt together, and argue so loudly that they catch nothing.`:`Ysolt still sits where she can see the door.`,`Ysolt went out one morning without a sound, as she had taught us.`,`Ysolt’s bow hangs by the door. The small ones go past it without a sound.`),n(`odd`,e.flags.tea?`Odd’s tea machine has been improved eleven times. It has never been as good as the first night.`:`Odd made something at last that is only good for tea.`,`Odd mends what we bring him, and does not ask what it is for.`,`Nobody has managed to put Odd’s last machine together again. It hums sometimes.`),n(`maren`,`Maren counts us every evening. It is still not a medical procedure.`,`Maren counts us every evening, and tells nobody the number.`,`We count ourselves now, and get it wrong.`),n(`pim`,`Pim tells all of this much better than it was.`,`Pim does not tell this story. We asked.`,e.flags.warmSea?`The part about the warm sea was Pim’s. It turned out to be true, and Pim had not even noticed.`:`The part about the warm sea was Pim’s. We have left it as it was told.`),e.before){let n=e.before,r=n.lanterns.slice(-3);t.push({dark:`Once a year somebody goes back to the tree and lights the others’ lanterns too${r.length?`. ${be(r)}: we say those names after ours`:``}.`,road:`We never met the ones whose tracks we followed. We still leave the gate open at night.`,light:`On clear nights there are two glows on the snow, theirs and ours, and people argue which is which.`,ark:`When the slow light goes over, the small ones wave. It has never once failed to blink.`,warm:`We sent them back three beans.`}[n.end])}let r=Se(e);return r&&t.push(`${r===1?`One of us has`:`${r===2?`Two`:`Three`} of us have`} four legs, and ${r===1?`is`:`are`} teaching the small ones the days of the week.`),e.flags.relieved&&t.push(`The old guards from the checkpoint have asked for something to guard. We gave them the bread.`),e.flags.woken&&t.push(e.flags.blanket?`The man who paid to miss everything still has the blanket. He says that he has never owned anything so expensive.`:`The man who paid to miss everything asks each spring whether things have improved. Last year somebody said yes.`),e.flags.mirror&&t.push(`There is a lantern that nobody remembers lighting. Somewhere there are people who say the same of ours.`),t}var mt=`attached`,ht=1e3,gt=1001,_t=1002,vt=1003,yt=1004,bt=1005,xt=1006,St=1007,Ct=1008,wt=1009,Tt=1010,Et=1011,en=1012,tn=1013,nn=1014,rn=1015,an=1016,on=1017,sn=1018,cn=1020,ln=35902,un=35899,dn=1021,fn=1022,pn=1023,mn=1026,hn=1027,gn=1028,_n=1029,vn=1030,yn=1031,bn=1033,xn=33776,Sn=33777,Cn=33778,wn=33779,Tn=35840,En=35841,er=35842,tr=35843,nr=36196,rr=37492,ir=37496,ar=37488,or=37489,sr=37490,cr=37491,lr=37808,ur=37809,dr=37810,fr=37811,pr=37812,mr=37813,hr=37814,gr=37815,_r=37816,vr=37817,yr=37818,br=37819,xr=37820,Sr=37821,Cr=36492,wr=36494,Tr=36495,Er=36283,ei=36284,ti=36285,ni=36286,ri=2300,ii=2301,ai=2302,oi=2303,si=2400,ci=2401,li=2402,ui=3200,di=`srgb`,fi=`srgb-linear`,pi=`linear`,mi=`srgb`,hi=7680,gi=35044,_i=2e3;function vi(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function yi(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function bi(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function xi(){let e=bi(`canvas`);return e.style.display=`block`,e}var Si={};function Ci(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function wi(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=wi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=wi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ti(...e){let t=e.join(` `);t in Si||(Si[t]=!0,V(...e))}function Ei(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ea={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ta=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},na=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ra=Math.PI/180,ia=180/Math.PI;function aa(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(na[e&255]+na[e>>8&255]+na[e>>16&255]+na[e>>24&255]+`-`+na[t&255]+na[t>>8&255]+`-`+na[t>>16&15|64]+na[t>>24&255]+`-`+na[n&63|128]+na[n>>8&255]+`-`+na[n>>16&255]+na[n>>24&255]+na[r&255]+na[r>>8&255]+na[r>>16&255]+na[r>>24&255]).toLowerCase()}function U(e,t,n){return Math.max(t,Math.min(n,e))}function oa(e,t){return(e%t+t)%t}function sa(e,t,n){return(1-n)*e+n*t}function ca(e){return 2**Math.floor(Math.log2(e))}function la(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ua(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=la(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function da(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=la(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fa=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(U(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ma.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ma.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pa.copy(this).projectOnVector(e),this.sub(pa)}reflect(e){return this.sub(pa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pa=new G,ma=new fa,K=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ti(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ha.makeScale(e,t)),this}rotate(e){return Ti(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ha.makeRotation(-e)),this}translate(e,t){return Ti(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ha.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ha=new K,ga=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_a=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),va=function(){let e={enabled:!0,workingColorSpace:fi,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ya(e.r),e.g=ya(e.g),e.b=ya(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ba(e.r),e.g=ba(e.g),e.b=ba(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?pi:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[fi]:{primaries:t,whitePoint:r,transfer:pi,toXYZ:ga,fromXYZ:_a,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:di},outputColorSpaceConfig:{drawingBufferColorSpace:di}},[di]:{primaries:t,whitePoint:r,transfer:mi,toXYZ:ga,fromXYZ:_a,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:di}}}),e}();function ya(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ba(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var xa,Sa=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xa===void 0&&(xa=bi(`canvas`)),xa.width=e.width,xa.height=e.height;let t=xa.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=xa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=bi(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ya(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ya(t[e]/255)*255):t[e]=ya(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ca=0,wa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ca++}),this.uuid=aa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ta(r[t].image)):e.push(Ta(r[t]))}else e=Ta(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ta(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Sa.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var Ea=0,eo=new G,to=class e extends ta{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=gt,i=gt,a=xt,o=Ct,s=pn,c=wt,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ea++}),this.uuid=aa(),this.name=``,this.source=new wa(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(eo).x}get height(){return this.source.getSize(eo).y}get depth(){return this.source.getSize(eo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ht:e.x-=Math.floor(e.x);break;case gt:e.x=e.x<0?0:1;break;case _t:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ht:e.y-=Math.floor(e.y);break;case gt:e.y=e.y<0?0:1;break;case _t:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};to.DEFAULT_IMAGE=null,to.DEFAULT_MAPPING=300,to.DEFAULT_ANISOTROPY=1;var no=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=U(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this.w=U(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this.w=U(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ro=class extends ta{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new no(0,0,e,t),this.scissorTest=!1,this.viewport=new no(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new to({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new wa(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},io=class extends ro{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ao=class extends to{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=vt,this.minFilter=vt,this.wrapR=gt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},oo=class extends to{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=vt,this.minFilter=vt,this.wrapR=gt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},q=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/so.setFromMatrixColumn(e,0).length(),i=1/so.setFromMatrixColumn(e,1).length(),a=1/so.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lo,e,uo)}lookAt(e,t,n){let r=this.elements;return mo.subVectors(e,t),mo.lengthSq()===0&&(mo.z=1),mo.normalize(),fo.crossVectors(n,mo),fo.lengthSq()===0&&(Math.abs(n.z)===1?mo.x+=1e-4:mo.z+=1e-4,mo.normalize(),fo.crossVectors(n,mo)),fo.normalize(),po.crossVectors(mo,fo),r[0]=fo.x,r[4]=po.x,r[8]=mo.x,r[1]=fo.y,r[5]=po.y,r[9]=mo.y,r[2]=fo.z,r[6]=po.z,r[10]=mo.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*M+c*ne,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*M+f*ne,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*M+g*ne,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*M+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=so.set(r[0],r[1],r[2]).length(),o=so.set(r[4],r[5],r[6]).length(),s=so.set(r[8],r[9],r[10]).length();i<0&&(a=-a),co.copy(this);let c=1/a,l=1/o,u=1/s;return co.elements[0]*=c,co.elements[1]*=c,co.elements[2]*=c,co.elements[4]*=l,co.elements[5]*=l,co.elements[6]*=l,co.elements[8]*=u,co.elements[9]*=u,co.elements[10]*=u,t.setFromRotationMatrix(co),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=_i,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=_i,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},so=new G,co=new q,lo=new G(0,0,0),uo=new G(1,1,1),fo=new G,po=new G,mo=new G,ho=new q,go=new fa,_o=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(U(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-U(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(U(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-U(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(U(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-U(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ho.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ho,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return go.setFromEuler(this),this.setFromQuaternion(go,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_o.DEFAULT_ORDER=`XYZ`;var vo=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},yo=0,bo=new G,xo=new fa,So=new q,Co=new G,wo=new G,To=new G,Eo=new fa,es=new G(1,0,0),ts=new G(0,1,0),ns=new G(0,0,1),rs={type:`added`},is={type:`removed`},as={type:`childadded`,child:null},os={type:`childremoved`,child:null},ss=!0,cs=!0,ls=class e extends ta{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yo++}),this.uuid=aa(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new _o,r=new fa,i=new G(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new q},normalMatrix:{value:new K}}),this.matrix=new q,this.matrixWorld=new q,this.matrixAutoUpdate=ss,this.matrixWorldAutoUpdate=cs,this.matrixWorldNeedsUpdate=!1,this.layers=new vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xo.setFromAxisAngle(e,t),this.quaternion.multiply(xo),this}rotateOnWorldAxis(e,t){return xo.setFromAxisAngle(e,t),this.quaternion.premultiply(xo),this}rotateX(e){return this.rotateOnAxis(es,e)}rotateY(e){return this.rotateOnAxis(ts,e)}rotateZ(e){return this.rotateOnAxis(ns,e)}translateOnAxis(e,t){return bo.copy(e).applyQuaternion(this.quaternion),this.position.add(bo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(es,e)}translateY(e){return this.translateOnAxis(ts,e)}translateZ(e){return this.translateOnAxis(ns,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(So.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Co.copy(e):Co.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?So.lookAt(wo,Co,this.up):So.lookAt(Co,wo,this.up),this.quaternion.setFromRotationMatrix(So),r&&(So.extractRotation(r.matrixWorld),xo.setFromRotationMatrix(So),this.quaternion.premultiply(xo.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(H(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rs),as.child=e,this.dispatchEvent(as),as.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(is),os.child=e,this.dispatchEvent(os),os.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),So.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),So.multiply(e.parent.matrixWorld)),e.applyMatrix4(So),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rs),as.child=e,this.dispatchEvent(as),as.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,e,To),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,Eo,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ti(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ss}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ti(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ss=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ti(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),cs}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ti(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),cs=e}};ls.DEFAULT_UP=new G(0,1,0);var us=class extends ls{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ds={type:`move`},fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new us,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new us,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new us,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ds)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new us;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ps={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ms={h:0,s:0,l:0},hs={h:0,s:0,l:0};function gs(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=di){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,va.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=va.workingColorSpace){return this.r=e,this.g=t,this.b=n,va.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=va.workingColorSpace){if(e=oa(e,1),t=U(t,0,1),n=U(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=gs(i,r,e+1/3),this.g=gs(i,r,e),this.b=gs(i,r,e-1/3)}return va.colorSpaceToWorking(this,r),this}setStyle(e,t=di){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=di){let n=ps[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ya(e.r),this.g=ya(e.g),this.b=ya(e.b),this}copyLinearToSRGB(e){return this.r=ba(e.r),this.g=ba(e.g),this.b=ba(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=di){return va.workingToColorSpace(_s.copy(this),e),Math.round(U(_s.r*255,0,255))*65536+Math.round(U(_s.g*255,0,255))*256+Math.round(U(_s.b*255,0,255))}getHexString(e=di){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=va.workingColorSpace){va.workingToColorSpace(_s.copy(this),t);let n=_s.r,r=_s.g,i=_s.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=va.workingColorSpace){return va.workingToColorSpace(_s.copy(this),t),e.r=_s.r,e.g=_s.g,e.b=_s.b,e}getStyle(e=di){va.workingToColorSpace(_s.copy(this),e);let t=_s.r,n=_s.g,r=_s.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ms),this.setHSL(ms.h+e,ms.s+t,ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ms),e.getHSL(hs),ms.s===0&&(ms.h=hs.h),hs.s===0&&(hs.h=ms.h);let n=sa(ms.h,hs.h,t),r=sa(ms.s,hs.s,t),i=sa(ms.l,hs.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_s=new J;J.NAMES=ps;var vs=class extends ls{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _o,this.environmentIntensity=1,this.environmentRotation=new _o,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ys=new G,bs=new G,xs=new G,Ss=new G,Cs=new G,ws=new G,Ts=new G,Es=new G,ec=new G,tc=new G,nc=new no,rc=new no,ic=new no,ac=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ys.subVectors(e,t),r.cross(ys);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ys.subVectors(r,t),bs.subVectors(n,t),xs.subVectors(e,t);let a=ys.dot(ys),o=ys.dot(bs),s=ys.dot(xs),c=bs.dot(bs),l=bs.dot(xs),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ss)!==null&&Ss.x>=0&&Ss.y>=0&&Ss.x+Ss.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ss)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ss.x),s.addScaledVector(a,Ss.y),s.addScaledVector(o,Ss.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return nc.setScalar(0),rc.setScalar(0),ic.setScalar(0),nc.fromBufferAttribute(e,t),rc.fromBufferAttribute(e,n),ic.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(nc,i.x),a.addScaledVector(rc,i.y),a.addScaledVector(ic,i.z),a}static isFrontFacing(e,t,n,r){return ys.subVectors(n,t),bs.subVectors(e,t),ys.cross(bs).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ys.subVectors(this.c,this.b),bs.subVectors(this.a,this.b),ys.cross(bs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Cs.subVectors(r,n),ws.subVectors(i,n),Es.subVectors(e,n);let s=Cs.dot(Es),c=ws.dot(Es);if(s<=0&&c<=0)return t.copy(n);ec.subVectors(e,r);let l=Cs.dot(ec),u=ws.dot(ec);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Cs,a);tc.subVectors(e,i);let f=Cs.dot(tc),p=ws.dot(tc);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ws,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ts.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ts,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Cs,a).addScaledVector(ws,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oc=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(cc.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(cc.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=cc.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,cc):cc.fromBufferAttribute(r,t),cc.applyMatrix4(e.matrixWorld),this.expandByPoint(cc);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),lc.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),lc.copy(e.boundingBox)),lc.applyMatrix4(e.matrixWorld),this.union(lc)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,cc),cc.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(gc),_c.subVectors(this.max,gc),uc.subVectors(e.a,gc),dc.subVectors(e.b,gc),fc.subVectors(e.c,gc),!xc(bc,uc,dc,fc,_c)))return!1;pc.subVectors(dc,uc),mc.subVectors(fc,dc),hc.subVectors(uc,fc);let t=[0,-pc.z,pc.y,0,-mc.z,mc.y,0,-hc.z,hc.y,pc.z,0,-pc.x,mc.z,0,-mc.x,hc.z,0,-hc.x,-pc.y,pc.x,0,-mc.y,mc.x,0,-hc.y,hc.x,0];return xc(t,uc,dc,fc,_c)?(vc.crossVectors(pc,mc),t=[vc.x,vc.y,vc.z],xc(t,uc,dc,fc,_c)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cc).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(cc).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(sc[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sc[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sc[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sc[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sc[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sc[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sc[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sc[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sc)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},sc=[new G,new G,new G,new G,new G,new G,new G,new G],cc=new G,lc=new oc,uc=new G,dc=new G,fc=new G,pc=new G,mc=new G,hc=new G,gc=new G,_c=new G,vc=new G,yc=new G,bc=[1,0,0,0,1,0,0,0,1];function xc(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){yc.fromArray(e,a);let o=i.x*Math.abs(yc.x)+i.y*Math.abs(yc.y)+i.z*Math.abs(yc.z),s=t.dot(yc),c=n.dot(yc),l=r.dot(yc);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Sc=new G,Cc=new W,wc=0,Tc=class extends ta{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wc++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=gi,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=e===void 0?void 0:la(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Cc.fromBufferAttribute(this,t),Cc.applyMatrix3(e),this.setXY(t,Cc.x,Cc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Sc.fromBufferAttribute(this,t),Sc.applyMatrix3(e),this.setXYZ(t,Sc.x,Sc.y,Sc.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Sc.fromBufferAttribute(this,t),Sc.applyMatrix4(e),this.setXYZ(t,Sc.x,Sc.y,Sc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sc.fromBufferAttribute(this,t),Sc.applyNormalMatrix(e),this.setXYZ(t,Sc.x,Sc.y,Sc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sc.fromBufferAttribute(this,t),Sc.transformDirection(e),this.setXYZ(t,Sc.x,Sc.y,Sc.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ua(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?da(e,this.array):Math.round(e*t)}},Ec=class extends Tc{constructor(e,t,n){super(new Uint16Array(e),t,n)}},el=class extends Tc{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Y=class extends Tc{constructor(e,t,n){super(new Float32Array(e),t,n)}},tl=new oc,nl=new G,rl=new G,il=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?tl.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nl.subVectors(e,this.center);let t=nl.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(nl,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nl.copy(e.center).add(rl)),this.expandByPoint(nl.copy(e.center).sub(rl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},al=0,ol=new q,sl=new ls,cl=new G,ll=new oc,ul=new oc,dl=new G,fl=new G,pl=new G,ml=class e extends ta{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:al++}),this.uuid=aa(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(vi(e)?el:Ec)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new K().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ol.makeRotationFromQuaternion(e),this.applyMatrix4(ol),this}rotateX(e){return ol.makeRotationX(e),this.applyMatrix4(ol),this}rotateY(e){return ol.makeRotationY(e),this.applyMatrix4(ol),this}rotateZ(e){return ol.makeRotationZ(e),this.applyMatrix4(ol),this}translate(e,t,n){return ol.makeTranslation(e,t,n),this.applyMatrix4(ol),this}scale(e,t,n){return ol.makeScale(e,t,n),this.applyMatrix4(ol),this}lookAt(e){return sl.lookAt(e),sl.updateMatrix(),this.applyMatrix4(sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cl).negate(),this.translate(cl.x,cl.y,cl.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Y(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ll.setFromBufferAttribute(n),this.morphTargetsRelative?(fl.addVectors(this.boundingBox.min,ll.min),pl.addVectors(this.boundingBox.max,ll.max),this.boundingBox.expandByPoint(fl),this.boundingBox.expandByPoint(pl)):(this.boundingBox.expandByPoint(ll.min),this.boundingBox.expandByPoint(ll.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new il);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(ll.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ul.setFromBufferAttribute(n),this.morphTargetsRelative?(fl.addVectors(ll.min,ul.min),pl.addVectors(ll.max,ul.max),ll.expandByPoint(fl),ll.expandByPoint(pl)):(ll.expandByPoint(ul.min),ll.expandByPoint(ul.max))}ll.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)dl.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(dl));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)dl.fromBufferAttribute(a,t),o&&(cl.fromBufferAttribute(e,t),dl.add(cl)),r=Math.max(r,n.distanceToSquared(dl))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Tc(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Tc(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dl.fromBufferAttribute(e,t),dl.normalize(),e.setXYZ(t,dl.x,dl.y,dl.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Tc(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},hl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=gi,this.updateRanges=[],this.version=0,this.uuid=aa()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=gl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=gl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function gl(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=aa()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var _l=new G,vl=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:la(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_l.fromBufferAttribute(this,t),_l.applyMatrix4(e),this.setXYZ(t,_l.x,_l.y,_l.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_l.fromBufferAttribute(this,t),_l.applyNormalMatrix(e),this.setXYZ(t,_l.x,_l.y,_l.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_l.fromBufferAttribute(this,t),_l.transformDirection(e),this.setXYZ(t,_l.x,_l.y,_l.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Ci(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Tc(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ci(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?ua(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?da(e,this.data.array):Math.round(e*t)}},yl=new G,bl=new G,xl=new K,Sl=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=yl.subVectors(n,t).cross(bl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(yl),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xl.getNormalMatrix(e),r=this.coplanarPoint(yl).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Cl=0,wl=class extends ta{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cl++}),this.uuid=aa(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hi,this.stencilZFail=hi,this.stencilZPass=hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Sl().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Tl=class extends wl{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},El,eu=new G,tu=new G,nu=new G,ru=new W,iu=new W,au=new q,ou=new G,su=new G,cu=new G,lu=new W,uu=new W,du=new W,fu=class extends ls{constructor(e=new Tl){if(super(),this.isSprite=!0,this.type=`Sprite`,El===void 0){El=new ml;let e=new hl(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);El.setIndex([0,1,2,0,2,3]),El.setAttribute(`position`,new vl(e,3,0,!1)),El.setAttribute(`uv`,new vl(e,2,3,!1))}this.geometry=El,this.material=e,this.center=new W(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&H(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),tu.setFromMatrixScale(this.matrixWorld),au.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),nu.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&tu.multiplyScalar(-nu.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;pu(ou.set(-.5,-.5,0),nu,a,tu,r,i),pu(su.set(.5,-.5,0),nu,a,tu,r,i),pu(cu.set(.5,.5,0),nu,a,tu,r,i),lu.set(0,0),uu.set(1,0),du.set(1,1);let o=e.ray.intersectTriangle(ou,su,cu,!1,eu);if(o===null&&(pu(su.set(-.5,.5,0),nu,a,tu,r,i),uu.set(0,1),(o=e.ray.intersectTriangle(ou,cu,su,!1,eu))===null))return;let s=e.ray.origin.distanceTo(eu);s<e.near||s>e.far||t.push({distance:s,point:eu.clone(),uv:ac.getInterpolation(eu,ou,su,cu,lu,uu,du,new W),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function pu(e,t,n,r,i,a){ru.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?iu.copy(ru):(iu.x=a*ru.x-i*ru.y,iu.y=i*ru.x+a*ru.y),e.copy(t),e.x+=iu.x,e.y+=iu.y,e.applyMatrix4(au)}var mu=new G,hu=new G,gu=new G,_u=new G,vu=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mu)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mu.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mu.copy(this.origin).addScaledVector(this.direction,t),mu.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){hu.copy(e).add(t).multiplyScalar(.5),gu.copy(t).sub(e).normalize(),_u.copy(this.origin).sub(hu);let i=e.distanceTo(t)*.5,a=-this.direction.dot(gu),o=_u.dot(this.direction),s=-_u.dot(gu),c=_u.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(hu).addScaledVector(gu,d),f}intersectSphere(e,t){if(e.radius<0)return null;mu.subVectors(e.center,this.origin);let n=mu.dot(this.direction),r=mu.dot(mu)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,mu)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,te=C/w,ne=1/w,re=T-ee*D,ie=E-te*D,ae=O-ee*A,oe=k-te*A,se=j-ee*N,ce=M-te*N,le=se*oe-ce*ae,P=re*ce-ie*se,F=ae*ie-oe*re;if(r){if(le<0||P<0||F<0)return null}else if((le<0||P<0||F<0)&&(le>0||P>0||F>0))return null;let ue=le+P+F;if(ue===0)return null;let de=ne*(le*D+P*A+F*N);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yu=class extends wl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _o,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bu=new q,xu=new vu,Su=new il,Cu=new G,wu=new G,Tu=new G,Eu=new G,ed=new G,td=new G,nd=new G,rd=new W,id=new W,ad=new W,od=new no,sd=new no,cd=new G,ld=new G,ud=class extends ls{constructor(e=new ml,t=new yu){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){sd.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(od.fromBufferAttribute(a[e],t),o?sd.addScaledVector(od,r):sd.addScaledVector(od.sub(n),r))}n.add(sd)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Su.copy(n.boundingSphere),Su.applyMatrix4(i),xu.copy(e.ray).recast(e.near),Su.containsPoint(xu.origin)===!1&&(xu.intersectSphere(Su,Cu)===null||xu.origin.distanceToSquared(Cu)>(e.far-e.near)**2)||(bu.copy(i).invert(),xu.copy(e.ray).applyMatrix4(bu),(n.boundingBox===null||xu.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,xu)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=fd(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=fd(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=fd(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=fd(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function dd(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ld.copy(s),ld.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ld);return c<n.near||c>n.far?null:{distance:c,point:ld.clone(),object:e}}function fd(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,wu),e.getVertexAttribute(`position`,c,Tu),e.getVertexAttribute(`position`,l,Eu);let u=dd(e,t,n,r,wu,Tu,Eu,cd);if(u){let t=new G;ac.getBarycoord(cd,wu,Tu,Eu,t),i&&(e.getVertexAttribute(`uv`,s,rd),e.getVertexAttribute(`uv`,c,id),e.getVertexAttribute(`uv`,l,ad),u.uv=new W().addScaledVector(rd,t.x).addScaledVector(id,t.y).addScaledVector(ad,t.z)),a&&(e.getVertexAttribute(`uv1`,s,rd),e.getVertexAttribute(`uv1`,c,id),e.getVertexAttribute(`uv1`,l,ad),u.uv1=new W().addScaledVector(rd,t.x).addScaledVector(id,t.y).addScaledVector(ad,t.z)),o&&(e.getVertexAttribute(`normal`,s,ed),e.getVertexAttribute(`normal`,c,td),e.getVertexAttribute(`normal`,l,nd),u.normal=new G().addScaledVector(ed,t.x).addScaledVector(td,t.y).addScaledVector(nd,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new G,materialIndex:0};ac.getNormal(wu,Tu,Eu,n.normal),u.face=n,u.barycoord=t}return u}var pd=new no,md=new no,hd=new no,gd=new no,_d=new no,vd=new G,yd=new il,bd=new q,xd=new vu,Sd=class extends ud{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=mt,this.bindMatrix=new q,this.bindMatrixInverse=new q,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new oc),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,vd),this.boundingBox.expandByPoint(vd)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new il),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,vd),this.boundingSphere.expandByPoint(vd)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yd.copy(this.boundingSphere),yd.applyMatrix4(r),e.ray.intersectsSphere(yd)!==!1&&(bd.copy(r).invert(),xd.copy(e.ray).applyMatrix4(bd),this.boundingBox===null||xd.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,xd))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(_d.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,_d),n.x=_d.x,n.y=_d.y,n.z=_d.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new no,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():V(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;md.fromBufferAttribute(r.attributes.skinIndex,e),hd.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(pd.copy(t),t.set(0,0,0,0)):(pd.set(t.x,t.y,t.z,1),t.set(0,0,0)),pd.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=hd.getComponent(e);if(r!==0){let i=md.getComponent(e);gd.copy(pd).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(gd,r)}}return t.isVector4&&(t.w=pd.w),t.applyMatrix4(this.bindMatrixInverse)}},Cd=class extends ls{constructor(){super(),this.isBone=!0,this.type=`Bone`}},wd=class extends to{constructor(e=null,t=1,n=1,r,i,a,o,s,c=vt,l=vt,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Td=new q,Ed=new q,ef=class e{constructor(e=[],t=[]){this.uuid=aa(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){V(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new q)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new q;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Ed;Td.multiplyMatrices(i,t[r]),Td.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new wd(t,e,e,pn,rn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(V(`Skeleton: No bone found with UUID:`,r),i=new Cd),this.bones.push(i),this.boneInverses.push(new q().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},tf=class extends Tc{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},nf=new q,rf=new q,af=[],of=new oc,sf=new q,cf=new ud,lf=new il,uf=class extends ud{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new tf(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,sf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oc),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nf),of.copy(e.boundingBox).applyMatrix4(nf),this.boundingBox.union(of)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new il),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nf),lf.copy(e.boundingSphere).applyMatrix4(nf),this.boundingSphere.union(lf)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(cf.geometry=this.geometry,cf.material=this.material,cf.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lf.copy(this.boundingSphere),lf.applyMatrix4(n),e.ray.intersectsSphere(lf)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,nf),rf.multiplyMatrices(n,nf),cf.matrixWorld=rf,cf.raycast(e,af);for(let e=0,n=af.length;e<n;e++){let n=af[e];n.instanceId=i,n.object=this,t.push(n)}af.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new tf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new wd(new Float32Array(r*this.count),r,this.count,gn,rn));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},df=new il,ff=new W(.5,.5),pf=new G,mf=class{constructor(e=new Sl,t=new Sl,n=new Sl,r=new Sl,i=new Sl,a=new Sl){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_i,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),df.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),df.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(df)}intersectsSprite(e){return df.center.set(0,0,0),df.radius=.7071067811865476+ff.distanceTo(e.center),df.applyMatrix4(e.matrixWorld),this.intersectsSphere(df)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(pf.x=r.normal.x>0?e.max.x:e.min.x,pf.y=r.normal.y>0?e.max.y:e.min.y,pf.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(pf)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hf=new q,gf=class e{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];hf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new mf),n[e].setFromProjectionMatrix(hf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new mf),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},_f=class extends wl{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},vf=new G,yf=new G,bf=new q,xf=new vu,Sf=new il,Cf=new G,wf=new G,Tf=class extends ls{constructor(e=new ml,t=new _f){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)vf.fromBufferAttribute(t,e-1),yf.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=vf.distanceTo(yf);e.setAttribute(`lineDistance`,new Y(n,1))}else V(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sf.copy(n.boundingSphere),Sf.applyMatrix4(r),Sf.radius+=i,e.ray.intersectsSphere(Sf)===!1)return;bf.copy(r).invert(),xf.copy(e.ray).applyMatrix4(bf);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Ef(this,e,xf,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Ef(this,e,xf,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Ef(this,e,xf,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Ef(this,e,xf,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ef(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(vf.fromBufferAttribute(s,i),yf.fromBufferAttribute(s,a),n.distanceSqToSegment(vf,yf,Cf,wf)>r)return;Cf.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Cf);if(!(c<t.near||c>t.far))return{distance:c,point:wf.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ep=new G,tp=new G,np=class extends Tf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ep.fromBufferAttribute(t,e),tp.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ep.distanceTo(tp);e.setAttribute(`lineDistance`,new Y(n,1))}else V(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},rp=class extends wl{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ip=new q,ap=new vu,op=new il,sp=new G,cp=class extends ls{constructor(e=new ml,t=new rp){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),op.copy(n.boundingSphere),op.applyMatrix4(r),op.radius+=i,e.ray.intersectsSphere(op)===!1)return;ip.copy(r).invert(),ap.copy(e.ray).applyMatrix4(ip);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);sp.fromBufferAttribute(l,n),lp(sp,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)sp.fromBufferAttribute(l,a),lp(sp,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function lp(e,t,n,r,i,a,o){let s=ap.distanceSqToPoint(e);if(s<n){let n=new G;ap.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var up=class extends to{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dp=class extends to{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},fp=class extends to{constructor(e,t,n=nn,r,i,a,o=vt,s=vt,c,l=mn,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pp=class extends fp{constructor(e,t=nn,n=301,r,i,a=vt,o=vt,s,c=mn){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},mp=class extends to{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hp=class e extends ml{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Y(c,3)),this.setAttribute(`normal`,new Y(l,3)),this.setAttribute(`uv`,new Y(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},gp=class e extends ml{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new G,l=new W;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Y(a,3)),this.setAttribute(`normal`,new Y(o,3)),this.setAttribute(`uv`,new Y(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_p=class e extends ml{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Y(u,3)),this.setAttribute(`normal`,new Y(d,3)),this.setAttribute(`uv`,new Y(f,2));function _(n){let i=p,a=new W,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vp=class e extends _p{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yp=class e extends ml{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new G,r=new G,i=new G;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new G;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new G;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new Y(i,3)),this.setAttribute(`normal`,new Y(i.slice(),3)),this.setAttribute(`uv`,new Y(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new G,t=new G,n=new G,r=new G,o=new W,s=new W,c=new W;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},bp=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){V(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new W:new G);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,r=[],i=[],a=[],o=new G,s=new q;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new G)}i[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(U(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(U(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},xp=class extends bp{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new W){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Sp=class extends xp{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Cp(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var wp=new G,Tp=new G,Ep=new Cp,em=new Cp,tm=new Cp,nm=class extends bp{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new G){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(Tp.subVectors(r[0],r[1]).add(r[0]),c=Tp);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(wp.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=wp),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Ep.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),em.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),tm.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Ep.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),em.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),tm.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Ep.calc(s),em.calc(s),tm.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function rm(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function im(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function am(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var om=class extends bp{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(am(e,r.x,i.x,a.x,o.x),am(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sm=class extends bp{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(am(e,r.x,i.x,a.x,o.x),am(e,r.y,i.y,a.y,o.y),am(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cm=class extends bp{constructor(e=new W,t=new W){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lm=class extends bp{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},um=class extends bp{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(im(e,r.x,i.x,a.x),im(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dm=class extends bp{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(im(e,r.x,i.x,a.x),im(e,r.y,i.y,a.y),im(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fm=class extends bp{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new W){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(rm(o,s.x,c.x,l.x,u.x),rm(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this}},pm=Object.freeze({__proto__:null,ArcCurve:Sp,CatmullRomCurve3:nm,CubicBezierCurve:om,CubicBezierCurve3:sm,EllipseCurve:xp,LineCurve:cm,LineCurve3:lm,QuadraticBezierCurve:um,QuadraticBezierCurve3:dm,SplineCurve:fm}),mm=class extends bp{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new pm[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new pm[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},hm=class extends mm{constructor(e){super(),this.type=`Path`,this.currentPoint=new W,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new cm(this.currentPoint.clone(),new W(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new um(this.currentPoint.clone(),new W(e,t),new W(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new om(this.currentPoint.clone(),new W(e,t),new W(n,r),new W(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new fm([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new xp(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},gm=class extends hm{constructor(e){super(e),this.uuid=aa(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new hm().fromJSON(n))}return this}};function _m(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=vm(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=Tm(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return bm(a,o,n,s,c,l,0),o}function vm(e,t,n,r,i){let a;if(i===Sh(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=yh(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=yh(i/r|0,e[i],e[i+1],a);return a&&dh(a,a.next)&&(bh(a),a=a.next),a}function ym(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(dh(n,n.next)||uh(n.prev,n,n.next)===0)){if(bh(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function bm(e,t,n,r,i,a,o){if(!e)return;!o&&a&&rh(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Sm(e,r,i,a):xm(e))t.push(c.i,e.i,l.i),bh(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=Cm(ym(e),t),bm(e,t,n,r,i,a,2)):o===2&&wm(e,t,n,r,i,a):bm(ym(e),t,n,r,i,a,1);break}}}function xm(e){let t=e.prev,n=e,r=e.next;if(uh(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&ch(i,s,a,c,o,l,m.x,m.y)&&uh(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Sm(e,t,n,r){let i=e.prev,a=e,o=e.next;if(uh(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=ah(p,m,t,n,r),v=ah(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ch(s,u,c,d,l,f,y.x,y.y)&&uh(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ch(s,u,c,d,l,f,b.x,b.y)&&uh(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ch(s,u,c,d,l,f,y.x,y.y)&&uh(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ch(s,u,c,d,l,f,b.x,b.y)&&uh(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Cm(e,t){let n=e;do{let r=n.prev,i=n.next.next;!dh(r,i)&&fh(r,n,n.next,i)&&gh(r,i)&&gh(i,r)&&(t.push(r.i,n.i,i.i),bh(n),bh(n.next),n=e=i),n=n.next}while(n!==e);return ym(n)}function wm(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&lh(o,e)){let s=vh(o,e);o=ym(o,o.next),s=ym(s,s.next),bm(o,t,n,r,i,a,0),bm(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Tm(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=vm(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(oh(o))}i.sort(Em);for(let e=0;e<i.length;e++)n=eh(i[e],n);return n}function Em(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function eh(e,t){let n=th(e,t);if(!n)return t;let r=vh(n,e);return ym(r,r.next),ym(n,n.next)}function th(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(dh(e,n))return n;do{if(dh(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&sh(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);gh(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&nh(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function nh(e,t){return uh(e.prev,e,t.prev)<0&&uh(t.next,e,e.next)<0}function rh(e,t,n,r){let i=e;do i.z===0&&(i.z=ah(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,ih(i)}function ih(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function ah(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function oh(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function sh(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function ch(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&sh(e,t,n,r,i,a,o,s)}function lh(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!hh(e,t)&&(gh(e,t)&&gh(t,e)&&_h(e,t)&&(uh(e.prev,e,t.prev)||uh(e,t.prev,t))||dh(e,t)&&uh(e.prev,e,e.next)>0&&uh(t.prev,t,t.next)>0)}function uh(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function dh(e,t){return e.x===t.x&&e.y===t.y}function fh(e,t,n,r){let i=mh(uh(e,t,n)),a=mh(uh(e,t,r)),o=mh(uh(n,r,e)),s=mh(uh(n,r,t));return!!(i!==a&&o!==s||i===0&&ph(e,n,t)||a===0&&ph(e,r,t)||o===0&&ph(n,e,r)||s===0&&ph(n,t,r))}function ph(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function mh(e){return e>0?1:e<0?-1:0}function hh(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&fh(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function gh(e,t){return uh(e.prev,e,e.next)<0?uh(e,t,e.next)>=0&&uh(e,e.prev,t)>=0:uh(e,t,e.prev)<0||uh(e,e.next,t)<0}function _h(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function vh(e,t){let n=xh(e.i,e.x,e.y),r=xh(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function yh(e,t,n,r){let i=xh(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function bh(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function xh(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sh(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Ch=class{static triangulate(e,t,n=2){return _m(e,t,n)}},wh=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Th(e),Eh(n,e);let a=e.length;t.forEach(Th);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Eh(n,t[e]);let o=Ch.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Th(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Eh(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var eg=class e extends yp{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},tg=class e extends ml{constructor(e=[new W(0,-.5),new W(.5,0),new W(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=U(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new G,d=new W,f=new G,p=new G,m=new G,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new Y(a,3)),this.setAttribute(`uv`,new Y(o,2)),this.setAttribute(`normal`,new Y(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},ng=class e extends ml{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Y(p,3)),this.setAttribute(`normal`,new Y(m,3)),this.setAttribute(`uv`,new Y(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},rg=class e extends ml{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new G,p=new W;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Y(s,3)),this.setAttribute(`normal`,new Y(c,3)),this.setAttribute(`uv`,new Y(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ig=class e extends ml{constructor(e=new gm([new W(0,.5),new W(-.5,-.5),new W(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new Y(r,3)),this.setAttribute(`normal`,new Y(i,3)),this.setAttribute(`uv`,new Y(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;wh.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];wh.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=wh.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return ag(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function ag(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var og=class e extends ml{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Y(p,3)),this.setAttribute(`normal`,new Y(m,3)),this.setAttribute(`uv`,new Y(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},sg=class e extends ml{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new G,f=new G,p=new G;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Y(c,3)),this.setAttribute(`normal`,new Y(l,3)),this.setAttribute(`uv`,new Y(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function cg(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ug(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ug(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function lg(e){let t={};for(let n=0;n<e.length;n++){let r=cg(e[n]);for(let e in r)t[e]=r[e]}return t}function ug(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function dg(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function fg(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:va.workingColorSpace}var pg={clone:cg,merge:lg},mg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gg=class extends wl{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mg,this.fragmentShader=hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cg(e.uniforms),this.uniformsGroups=dg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new no().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new q().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},_g=class extends gg{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},vg=class extends wl{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new J(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _o,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yg=class extends wl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ui,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bg=class extends wl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xg(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Sg(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Cg=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},wg=class extends Cg{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:si,endingEnd:si}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ci:i=e,o=2*t-n;break;case li:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ci:a=e,s=2*n-t;break;case li:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Tg=class extends Cg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Eg=class extends Cg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},e_=class extends Cg{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=r_(n,t,g,y,r);i[p]=t_(x,o,_,b,m)}return i}};function t_(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function n_(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function r_(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=t_(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=n_(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var i_=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=xg(t,this.TimeBufferType),this.values=xg(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xg(e.times,Array),values:xg(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Sg(e.settings)&&(n.settings={inTangents:xg(e.settings.inTangents,Array),outTangents:xg(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Eg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new e_(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ri:t=this.InterpolantFactoryMethodDiscrete;break;case ii:t=this.InterpolantFactoryMethodLinear;break;case ai:t=this.InterpolantFactoryMethodSmooth;break;case oi:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ri;case this.InterpolantFactoryMethodLinear:return ii;case this.InterpolantFactoryMethodSmooth:return ai;case this.InterpolantFactoryMethodBezier:return oi}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Sg(this.settings)&&(a_(this.settings.inTangents,e),a_(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Sg(this.settings)&&(o_(this.settings.inTangents,e),o_(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&yi(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ai,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Sg(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function a_(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function o_(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}i_.prototype.ValueTypeName=``,i_.prototype.TimeBufferType=Float32Array,i_.prototype.ValueBufferType=Float32Array,i_.prototype.DefaultInterpolation=ii;var s_=class extends i_{constructor(e,t,n){super(e,t,n)}};s_.prototype.ValueTypeName=`bool`,s_.prototype.ValueBufferType=Array,s_.prototype.DefaultInterpolation=ri,s_.prototype.InterpolantFactoryMethodLinear=void 0,s_.prototype.InterpolantFactoryMethodSmooth=void 0;var c_=class extends i_{constructor(e,t,n,r){super(e,t,n,r)}};c_.prototype.ValueTypeName=`color`;var l_=class extends i_{constructor(e,t,n,r){super(e,t,n,r)}};l_.prototype.ValueTypeName=`number`;var u_=class extends Cg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)fa.slerpFlat(i,0,a,c-o,a,c,s);return i}},d_=class extends i_{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new u_(this.times,this.values,this.getValueSize(),e)}};d_.prototype.ValueTypeName=`quaternion`,d_.prototype.InterpolantFactoryMethodSmooth=void 0;var f_=class extends i_{constructor(e,t,n){super(e,t,n)}};f_.prototype.ValueTypeName=`string`,f_.prototype.ValueBufferType=Array,f_.prototype.DefaultInterpolation=ri,f_.prototype.InterpolantFactoryMethodLinear=void 0,f_.prototype.InterpolantFactoryMethodSmooth=void 0;var p_=class extends i_{constructor(e,t,n,r){super(e,t,n,r)}};p_.prototype.ValueTypeName=`vector`;var m_=class extends ls{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new J(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},h_=class extends m_{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ls.DEFAULT_UP),this.updateMatrix(),this.groundColor=new J(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},g_=new q,__=new G,v_=new G,y_=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.mapType=wt,this.map=null,this.mapPass=null,this.matrix=new q,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mf,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new no(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;__.setFromMatrixPosition(e.matrixWorld),t.position.copy(__),v_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(v_),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){g_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(g_,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(g_)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},b_=new G,x_=new fa,S_=new G,C_=class extends ls{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new q,this.projectionMatrix=new q,this.projectionMatrixInverse=new q,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(b_,x_,S_),S_.x===1&&S_.y===1&&S_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(b_,x_,S_.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(b_,x_,S_),S_.x===1&&S_.y===1&&S_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(b_,x_,S_.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},w_=new G,T_=new W,E_=new W,e1=class extends C_{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ia*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ra*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ia*2*Math.atan(Math.tan(ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){w_.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(w_.x,w_.y).multiplyScalar(-e/w_.z),w_.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(w_.x,w_.y).multiplyScalar(-e/w_.z)}getViewSize(e,t){return this.getViewBounds(e,T_,E_),t.subVectors(E_,T_)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ra*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},t1=class extends y_{constructor(){super(new e1(90,1,.5,500)),this.isPointLightShadow=!0}},n1=class extends m_{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new t1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},r1=class extends C_{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},i1=class extends y_{constructor(){super(new r1(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},a1=class extends m_{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ls.DEFAULT_UP),this.updateMatrix(),this.target=new ls,this.shadow=new i1}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},o1=-90,s1=1,c1=class extends ls{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new e1(o1,s1,e,t);r.layers=this.layers,this.add(r);let i=new e1(o1,s1,e,t);i.layers=this.layers,this.add(i);let a=new e1(o1,s1,e,t);a.layers=this.layers,this.add(a);let o=new e1(o1,s1,e,t);o.layers=this.layers,this.add(o);let s=new e1(o1,s1,e,t);s.layers=this.layers,this.add(s);let c=new e1(o1,s1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},l1=class extends e1{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},u1=RegExp(`[\\[\\]\\.:\\/]`,`g`),d1=`[^\\[\\]\\.:\\/]`,f1=`((?:WC+[\\/:])*)`.replace(`WC`,d1),p1=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,d1),m1=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,d1),h1=RegExp(`^`+f1+`([^\\[\\]:\\/]+)?`+p1+m1+`$`),g1=[`material`,`materials`,`bones`,`map`],_1=[`__proto__`,`constructor`,`prototype`],v1=class{constructor(e,t,n){let r=n||y1.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},y1=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(u1,``)}static parseTrackName(e){let t=h1.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);g1.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(_1.includes(r)||_1.includes(n.objectIndex)||_1.includes(i)||_1.includes(a)){H(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){H(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){H(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};y1.Composite=v1,y1.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},y1.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},y1.prototype.GetterByBindingType=[y1.prototype._getValue_direct,y1.prototype._getValue_array,y1.prototype._getValue_arrayElement,y1.prototype._getValue_toArray],y1.prototype.SetterByBindingTypeAndVersioning=[[y1.prototype._setValue_direct,y1.prototype._setValue_direct_setNeedsUpdate,y1.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[y1.prototype._setValue_array,y1.prototype._setValue_array_setNeedsUpdate,y1.prototype._setValue_array_setMatrixWorldNeedsUpdate],[y1.prototype._setValue_arrayElement,y1.prototype._setValue_arrayElement_setNeedsUpdate,y1.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[y1.prototype._setValue_fromArray,y1.prototype._setValue_fromArray_setNeedsUpdate,y1.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function b1(e,t,n,r){let i=x1(r);switch(n){case dn:return e*t;case gn:case _n:return e*t/i.components*i.byteLength;case vn:case yn:return e*t*2/i.components*i.byteLength;case fn:return e*t*3/i.components*i.byteLength;case pn:case bn:return e*t*4/i.components*i.byteLength;case xn:case Sn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Cn:case wn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case En:case tr:return Math.max(e,16)*Math.max(t,8)/4;case Tn:case er:return Math.max(e,8)*Math.max(t,8)/2;case nr:case rr:case ar:case or:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ir:case sr:case cr:case lr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ur:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case dr:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case fr:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case pr:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case mr:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case hr:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case gr:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case _r:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case vr:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case yr:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case br:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xr:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Sr:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Cr:case wr:case Tr:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Er:case ei:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ti:case ni:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function x1(e){switch(e){case wt:case Tt:return{byteLength:1,components:1};case en:case Et:case an:return{byteLength:2,components:1};case on:case sn:return{byteLength:2,components:4};case nn:case tn:case rn:return{byteLength:4,components:1};case ln:case un:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function S1(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function C1(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},w1=class extends io{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new up(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new hp(5,5,5),i=new gg({name:`CubemapFromEquirect`,uniforms:cg(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ud(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=xt),new c1(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},T1=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new c1(1,10,null),this._boxMesh=new ud(new hp(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=n0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=t0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=n0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=t0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function E1(e,t,n){return new w1(e,{minFilter:Ct,generateMipmaps:t,type:an,colorSpace:fi,depthBuffer:n})}function e0(e,t,n){return new gg({name:e,uniforms:t,vertexShader:X.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function t0(e){return e0(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function n0(e){return e0(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var r0=256,i0=256,a0=512,o0=class{constructor(e){this._cubeMapGenerator=new T1(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ca(6/i),16),r0),o=Math.min(2*a,i0),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=E1(a,!1,!1),n.texture.minFilter=xt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=s0());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ca(n),i0),a0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=E1(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function s0(){return e0(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Z={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},c0={basic:{uniforms:lg([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:lg([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:lg([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:lg([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:lg([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new J(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:lg([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:lg([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:lg([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:lg([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:lg([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:lg([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:lg([Z.common,Z.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:lg([Z.lights,Z.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};c0.physical={uniforms:lg([c0.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var l0={r:0,b:0,g:0},u0=new q,d0=new K;d0.set(-1,0,0,0,1,0,0,0,1);function f0(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new o0(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(l0,fg(e)),n.buffers.color.setClear(l0.r,l0.g,l0.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ud(new hp(1,1,1),new gg({name:`BackgroundCubeMaterial`,uniforms:cg(c0.backgroundCube.uniforms),vertexShader:c0.backgroundCube.vertexShader,fragmentShader:c0.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(u0.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(d0),l.material.toneMapped=va.getTransfer(i.colorSpace)!==mi,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ud(new ng(2,2),new gg({name:`BackgroundMaterial`,uniforms:cg(c0.background.uniforms),vertexShader:c0.background.vertexShader,fragmentShader:c0.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=va.getTransfer(i.colorSpace)!==mi,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function p0(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function m0(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function h0(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(V(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function g0(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Sl,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var _0=256,v0=3,y0=20,b0=256,x0=16,S0=3,C0=new G,w0=new J,T0=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new T1(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=C0}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(w0));let h=new c1(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_0,ca(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?_0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=E1(e,!1,!1),n=Math.log2(e)-v0;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=E1(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=E0(),this._integrationMaterial=ev());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/x0);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-S0)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(b0*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=tv());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function E0(){return e0(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${b0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ev(){return e0(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:x0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function tv(){return e0(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${y0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function nv(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new w1(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new T0(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new T0(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function rv(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ti(`WebGLRenderer: `+e+` extension not supported.`),t}}}function iv(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?el:Ec)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function av(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ov(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}}}function sv(e,t,n){let r=new WeakMap,i=new no;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ao(h,p,m,u);g.type=rn,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new W(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function cv(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var lv={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function uv(e,t,n,r,i,a){let o=new io(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ml;u.setAttribute(`position`,new Y([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Y([0,2,0,0,2,0],2));let d=new _g({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ud(u,d),p=new r1(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new io(t,n,{type:an,depthBuffer:!1,stencilBuffer:!1}),c=new io(t,n,{type:an,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new fp(t,n),a===!0&&(l.format=hn,l.type=cn)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},va.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=lv[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var dv=new to,fv=new fp(1,1),pv=new pp(1),mv=new ao,hv=new oo,gv=new up,_v=[],vv=[],yv=new Float32Array(16),bv=new Float32Array(9),xv=new Float32Array(4);function Sv(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=_v[i];if(a===void 0&&(a=new Float32Array(i),_v[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Cv(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function wv(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Tv(e,t){let n=vv[t];n===void 0&&(n=new Int32Array(t),vv[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Ev(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ey(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cv(n,t))return;e.uniform2fv(this.addr,t),wv(n,t)}}function ty(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Cv(n,t))return;e.uniform3fv(this.addr,t),wv(n,t)}}function ny(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cv(n,t))return;e.uniform4fv(this.addr,t),wv(n,t)}}function ry(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cv(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),wv(n,t)}else{if(Cv(n,r))return;xv.set(r),e.uniformMatrix2fv(this.addr,!1,xv),wv(n,r)}}function iy(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cv(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),wv(n,t)}else{if(Cv(n,r))return;bv.set(r),e.uniformMatrix3fv(this.addr,!1,bv),wv(n,r)}}function ay(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cv(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),wv(n,t)}else{if(Cv(n,r))return;yv.set(r),e.uniformMatrix4fv(this.addr,!1,yv),wv(n,r)}}function oy(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function sy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cv(n,t))return;e.uniform2iv(this.addr,t),wv(n,t)}}function cy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Cv(n,t))return;e.uniform3iv(this.addr,t),wv(n,t)}}function ly(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cv(n,t))return;e.uniform4iv(this.addr,t),wv(n,t)}}function uy(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function dy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cv(n,t))return;e.uniform2uiv(this.addr,t),wv(n,t)}}function fy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Cv(n,t))return;e.uniform3uiv(this.addr,t),wv(n,t)}}function py(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cv(n,t))return;e.uniform4uiv(this.addr,t),wv(n,t)}}function my(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function hy(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?my(fv):dv,n.setTexture2D(t||a,i)}function gy(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||hv,i)}function _y(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?my(pv):gv,n.setTextureCube(t||a,i)}function vy(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||mv,i)}function yy(e){switch(e){case 5126:return Ev;case 35664:return ey;case 35665:return ty;case 35666:return ny;case 35674:return ry;case 35675:return iy;case 35676:return ay;case 5124:case 35670:return oy;case 35667:case 35671:return sy;case 35668:case 35672:return cy;case 35669:case 35673:return ly;case 5125:return uy;case 36294:return dy;case 36295:return fy;case 36296:return py;case 35678:case 36198:case 36298:case 36306:case 35682:return hy;case 35679:case 36299:case 36307:return gy;case 35680:case 36300:case 36308:case 36293:return _y;case 36289:case 36303:case 36311:case 36292:return vy}}function by(e,t){e.uniform1fv(this.addr,t)}function xy(e,t){let n=Sv(t,this.size,2);e.uniform2fv(this.addr,n)}function Sy(e,t){let n=Sv(t,this.size,3);e.uniform3fv(this.addr,n)}function Cy(e,t){let n=Sv(t,this.size,4);e.uniform4fv(this.addr,n)}function wy(e,t){let n=Sv(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ty(e,t){let n=Sv(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ey(e,t){let n=Sv(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function e2(e,t){e.uniform1iv(this.addr,t)}function t2(e,t){e.uniform2iv(this.addr,t)}function n2(e,t){e.uniform3iv(this.addr,t)}function r2(e,t){e.uniform4iv(this.addr,t)}function i2(e,t){e.uniform1uiv(this.addr,t)}function a2(e,t){e.uniform2uiv(this.addr,t)}function o2(e,t){e.uniform3uiv(this.addr,t)}function s2(e,t){e.uniform4uiv(this.addr,t)}function c2(e,t,n){let r=this.cache,i=t.length,a=Tv(n,i),o;Cv(r,a)||(e.uniform1iv(this.addr,a),wv(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?my(fv):dv;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function l2(e,t,n){let r=this.cache,i=t.length,a=Tv(n,i);Cv(r,a)||(e.uniform1iv(this.addr,a),wv(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||hv,a[e])}function u2(e,t,n){let r=this.cache,i=t.length,a=Tv(n,i),o;Cv(r,a)||(e.uniform1iv(this.addr,a),wv(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?my(pv):gv;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function d2(e,t,n){let r=this.cache,i=t.length,a=Tv(n,i);Cv(r,a)||(e.uniform1iv(this.addr,a),wv(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||mv,a[e])}function f2(e){switch(e){case 5126:return by;case 35664:return xy;case 35665:return Sy;case 35666:return Cy;case 35674:return wy;case 35675:return Ty;case 35676:return Ey;case 5124:case 35670:return e2;case 35667:case 35671:return t2;case 35668:case 35672:return n2;case 35669:case 35673:return r2;case 5125:return i2;case 36294:return a2;case 36295:return o2;case 36296:return s2;case 35678:case 36198:case 36298:case 36306:case 35682:return c2;case 35679:case 36299:case 36307:return l2;case 35680:case 36300:case 36308:case 36293:return u2;case 36289:case 36303:case 36311:case 36292:return d2}}var p2=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=yy(t.type)}},m2=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=f2(t.type)}},h2=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},g2=/(\w+)(\])?(\[|\.)?/g;function _2(e,t){e.seq.push(t),e.map[t.id]=t}function v2(e,t,n){let r=e.name,i=r.length;for(g2.lastIndex=0;;){let a=g2.exec(r),o=g2.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){_2(n,l===void 0?new p2(s,e,t):new m2(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new h2(s),_2(n,e)),n=e}}}var y2=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);v2(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function b2(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var x2=37297,S2=0;function C2(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var w2=new K;function T2(e){va._getMatrix(w2,va.workingColorSpace,e);let t=`mat3( ${w2.elements.map(e=>e.toFixed(4))} )`;switch(va.getTransfer(e)){case pi:return[t,`LinearTransferOETF`];case mi:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function E2(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+C2(e.getShaderSource(t),r)}return i}var e4={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},t4=new G;function n4(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function r4(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function i4(e){return e!==``}function a4(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function o4(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var s4=/^[ \t]*#include +<([\w\d./]+)>/gm;function c4(e){return e.replace(s4,l4)}function l4(e,t){let n=X[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return c4(n)}var u4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function d4(e){return e.replace(u4,f4)}function f4(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function p4(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var m4={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},h4={302:`ENVMAP_MODE_REFRACTION`},g4={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function _4(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return m4[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:h4[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:g4[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(i4).join(`
`),p=n4(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(i4).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(i4).join(`
`)).length>0&&(g+=`
`)):(h=[p4(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(i4).join(`
`),g=[p4(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=e4[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,function(e,t){let n=T2(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(va.getLuminanceCoefficients(t4),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${t4.x.toFixed(4)}, ${t4.y.toFixed(4)}, ${t4.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(i4).join(`
`)),o=c4(o),o=a4(o,n),o=o4(o,n),s=c4(s),s=a4(s,n),s=o4(s,n),o=d4(o),s=d4(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=b2(i,i.VERTEX_SHADER,v),x=b2(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=E2(i,b,`vertex`),n=E2(i,x,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new y2(i,m),w=r4(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,x2)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=S2++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var v4=0,y4=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new b4(e),t.set(e,n)),n}},b4=class{constructor(e){this.id=v4++,this.code=e,this.usedTimes=0}};function x4(e,t,n,r,i,a){let o=new vo,s=new y4,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=c0[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,P=!!i.emissiveMap,F=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,I=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=de&&!!i.anisotropyMap,ye=fe&&!!i.clearcoatMap,be=fe&&!!i.clearcoatNormalMap,xe=fe&&!!i.clearcoatRoughnessMap,L=I&&!!i.diffuseRoughnessMap,Se=he&&!!i.iridescenceMap,Ce=he&&!!i.iridescenceThicknessMap,we=ge&&!!i.sheenColorMap,R=ge&&!!i.sheenRoughnessMap,Te=!!i.specularMap,z=!!i.specularColorMap,B=!!i.specularIntensityMap,Ee=_e&&!!i.transmissionMap,et=_e&&!!i.thicknessMap,tt=!!i.gradientMap,nt=!!i.alphaMap,rt=i.alphaTest>0,it=!!i.alphaHash,at=!!i.extensions,ot=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ot=e.toneMapping);let st=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ct={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:va.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?st.length-1:null,envMapSize:ie?st[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:P,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:F,roughnessMap:ue,anisotropy:de,anisotropyMap:ve,clearcoat:fe,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:I,diffuseRoughnessMap:L,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:ge,sheenColorMap:we,sheenRoughnessMap:R,specularMap:Te,specularColorMap:z,specularIntensityMap:B,transmission:_e,transmissionMap:Ee,thicknessMap:et,gradientMap:tt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:nt,alphaTest:rt,alphaHash:it,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:P&&p(i.emissiveMap.channel),metalnessMapUv:F&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:L&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:R&&p(i.sheenRoughnessMap.channel),specularMapUv:Te&&p(i.specularMap.channel),specularColorMapUv:z&&p(i.specularColorMap.channel),specularIntensityMapUv:B&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:et&&p(i.thicknessMap.channel),alphaMapUv:nt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||nt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ot,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&va.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:P&&i.emissiveMap.isVideoTexture===!0&&va.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:at&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(at&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ct.vertexUv1s=c.has(1),ct.vertexUv2s=c.has(2),ct.vertexUv3s=c.has(3),c.clear(),ct},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=c0[t];n=pg.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new _4(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function S4(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function C4(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function w4(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function T4(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||C4),r.length>1&&r.sort(t||w4),i.length>1&&i.sort(t||w4)}}}function E4(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new T4,e.set(t,[i])):n>=r.length?(i=new T4,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function e3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new J};break;case`SpotLight`:n={position:new G,direction:new G,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function t3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var n3=0;function r3(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function i3(e){let t=new e3,n=t3(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,a=new q,o=new q;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(r3);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=n3++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function a3(e){let t=new i3(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function o3(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new a3(e),t.set(n,[a])):r>=i.length?(a=new a3(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var s3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,l3=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],u3=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],d3=new q,f3=new G,p3=new G;function m3(e,t,n){let r=new mf,i=new W,a=new W,o=new no,s=new yg,c=new bg,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new gg({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:s3,fragmentShader:c3}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ml;m.setAttribute(`position`,new Tc(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new ud(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){V(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new io(i.x,i.y,{format:vn,type:an,minFilter:xt,magFilter:xt,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new fp(i.x,i.y,rn),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=mn,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=vt,d.map.depthTexture.magFilter=vt}else l.isPointLight?(d.map=new w1(i.x),d.map.depthTexture=new pp(i.x,nn)):(d.map=new io(i.x,i.y),d.map.depthTexture=new fp(i.x,i.y,nn)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=mn,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=xt,d.map.depthTexture.magFilter=xt):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=vt,d.map.depthTexture.magFilter=vt);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),f3.setFromMatrixPosition(l.matrixWorld),e.position.copy(f3),p3.copy(e.position),p3.add(l3[t]),e.up.copy(u3[t]),e.lookAt(p3),e.updateMatrixWorld(),n.makeTranslation(-f3.x,-f3.y,-f3.z),d3.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(d3,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new io(i.x,i.y,{format:vn,type:an}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function h3(e,t){let n=new function(){let t=!1,n=new no,r=null,i=new no(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ea[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new no().fromArray(te),ie=new no().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),se(e.CULL_FACE),F(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let P={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function F(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(P[r],P[i],P[o],P[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:F,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?F(0):F(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function g3(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new W,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):bi(`canvas`)}function v(e,t,n){let r=1,i=ve(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?pi:va.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ee=0;function te(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ne(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{F(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ue(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ie={[ht]:e.REPEAT,[gt]:e.CLAMP_TO_EDGE,[_t]:e.MIRRORED_REPEAT},ae={[vt]:e.NEAREST,[yt]:e.NEAREST_MIPMAP_NEAREST,[bt]:e.NEAREST_MIPMAP_LINEAR,[xt]:e.LINEAR,[St]:e.LINEAR_MIPMAP_NEAREST,[Ct]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&Ti(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=vt,s=s!==1003&&s!==1006&&a.mipmaps.length>0?yt:vt),e.texParameteri(n,e.TEXTURE_WRAP_S,ie[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ie[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ie[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=te(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function P(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function F(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ce(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=va.getPrimaries(va.workingColorSpace),r=o.colorSpace===``?null:va.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=_e(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);se(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===hn,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&P(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=b1(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=b1(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=ve(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=ve(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ue(t,o,s){if(o.image.length!==6)return;let c=ce(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=va.getPrimaries(va.workingColorSpace),r=o.colorSpace===``?null:va.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=_e(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(se(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===hn,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ve(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function de(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,he(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function fe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ge(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ge(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function I(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?re(i.depthTexture,0):ne(i.depthTexture,0);let u=c.__webglTexture,d=he(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function pe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)I(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?I(i.__webglFramebuffer[0],t,0):I(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),fe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),fe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let me=[];function he(e){return Math.min(i.maxSamples,e.samples)}function ge(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function _e(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(va.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function ve(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=ne,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?F(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?F(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=re,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&de(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&pe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ge(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=he(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),fe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)de(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),se(c,a),de(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),se(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else de(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&pe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ge(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(me.length=0,me.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&me.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,me))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=de,this.useMultisampledRTT=ge,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function _3(e,t){return{convert:function(n,r=``){let i,a=va.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var v3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y3=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,b3=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new mp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gg({vertexShader:v3,fragmentShader:y3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ud(new ng(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},x3=class extends ta{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new b3,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new W,C=null,w=null,T=new e1;T.viewport=new no;let E=new e1;E.viewport=new no;let D=[T,E],O=new l1,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new fs,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new fs,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new fs,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?hn:mn,a=_.stencil?cn:nn);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new io(d.textureWidth,d.textureHeight,{format:pn,type:wt,depthTexture:new fp(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new io(f.framebufferWidth,f.framebufferHeight,{format:pn,type:wt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),te(e,O,i)};function te(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ia*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null,re=new S1;re.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new e1,o.layers.enable(n),o.viewport=new no,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new mp,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},S3=new q,C3=new K;C3.set(-1,0,0,0,1,0,0,0,1);function w3(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(S3.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(C3),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,fg(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function T3(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var E3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),e6=null;function t6(){return e6===null&&(e6=new wd(E3,16,16,vn,an),e6.name=`DFG_LUT`,e6.minFilter=xt,e6.magFilter=xt,e6.wrapS=gt,e6.wrapT=gt,e6.generateMipmaps=!1,e6.needsUpdate=!0),e6}var n6=class{constructor(e={}){let{canvas:t=xi(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=wt}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([bn,yn,_n]),g=new Set([wt,nn,en,cn,on,sn]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=di;let j=0,M=0,N=null,ee=-1,te=null,ne=new no,re=new no,ie=null,ae=new J(0),oe=0,se=t.width,ce=t.height,le=1,P=null,F=null,ue=new no(0,0,se,ce),de=new no(0,0,se,ce),fe=!1,I=new mf,pe=new gf,me=!1,he=!1,ge=new q,_e=new G,ve=new no,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function xe(){return N===null?le:1}let L=n;function Se(e,n){return t.getContext(e,n)}let Ce,we,R,Te,z,B,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,vt,!1),t.addEventListener(`webglcontextrestored`,yt,!1),t.addEventListener(`webglcontextcreationerror`,bt,!1),L===null){let t=`webgl2`;if((L=Se(t,e))===null)throw Se(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}gt()}catch(e){throw t.removeEventListener(`webglcontextlost`,vt,!1),t.removeEventListener(`webglcontextrestored`,yt,!1),t.removeEventListener(`webglcontextcreationerror`,bt,!1),H(`WebGLRenderer: `+e.message),e}function gt(){Ce=new rv(L),Ce.init(),pt=new _3(L,Ce),we=new h0(L,Ce,e,pt),R=new h3(L,Ce),we.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),O=L.createFramebuffer(),k=L.createFramebuffer(),A=L.createFramebuffer(),Te=new ov(L),z=new S4,B=new g3(L,Ce,R,z,we,pt,Te),Ee=new nv(T),et=new C1(L),mt=new p0(L,et),tt=new iv(L,et,Te,mt),nt=new cv(L,tt,et,mt,Te),ut=new sv(L,we,B),st=new g0(z),rt=new x4(T,Ee,Ce,we,mt,st),it=new w3(T,z),at=new E4,ot=new o3(Ce),lt=new f0(T,Ee,R,nt,p,s),ct=new m3(T,nt,we),ht=new T3(L,Te,we,R),dt=new m0(L,Ce,Te),ft=new av(L,Ce,Te),Te.programs=rt.programs,T.capabilities=we,T.extensions=Ce,T.properties=z,T.renderLists=at,T.shadowMap=ct,T.state=R,T.info=Te}m!==1009&&(w=new uv(m,t.width,t.height,o,r,i));let _t=new x3(T,L);this.xr=_t,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&e!==le&&(le=e,this.setSize(se,ce,!1))},this.getSize=function(e){return e.set(se,ce)},this.setSize=function(e,n,r=!0){_t.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,ce=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*le,ce*le).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,ce=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(ue)},this.setViewport=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),R.viewport(ne.copy(ue).multiplyScalar(xe()).round())},this.getScissor=function(e){return e.copy(de)},this.setScissor=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),R.scissor(re.copy(de).multiplyScalar(xe()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(e){R.setScissorTest(fe=e)},this.setOpaqueSort=function(e){P=e},this.setTransparentSort=function(e){F=e},this.getClearColor=function(e){return e.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor(...arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=lt.getClearColor(),r=lt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,L.clearBufferuiv(L.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,L.clearBufferiv(L.COLOR,0,v))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,vt,!1),t.removeEventListener(`webglcontextrestored`,yt,!1),t.removeEventListener(`webglcontextcreationerror`,bt,!1),w!==null&&w.dispose(),lt.dispose(),at.dispose(),ot.dispose(),B.dispose(),z.dispose(),Ee.dispose(),nt.dispose(),tt.dispose(),mt.dispose(),ht.dispose(),rt.dispose(),_t.dispose(),_t.removeEventListener(`sessionstart`,Et),_t.removeEventListener(`sessionend`,tn),rn.stop()};function vt(e){e.preventDefault(),Ci(`WebGLRenderer: Context Lost.`),E=!0}function yt(){Ci(`WebGLRenderer: Context Restored.`),E=!1;let e=Te.autoReset,t=ct.enabled,n=ct.autoUpdate,r=ct.needsUpdate,i=ct.type;gt(),Te.autoReset=e,ct.enabled=t,ct.autoUpdate=n,ct.needsUpdate=r,ct.type=i}function bt(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function xt(e){let t=e.target;t.removeEventListener(`dispose`,xt),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){rt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&rt.releaseShaderCache(e)})(e),z.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ye);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Sn(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=tt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;mt.setup(i,r,s,n,c);let h,g=dt;if(c!==null&&(h=et.get(c),(g=ft).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*xe()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*xe()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(Ce.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?et.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function St(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),me===!0&&st.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,hn(e,t,r),e.side=0,e.needsUpdate=!0,hn(e,t,r),e.side=2):hn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=ot.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),he=this.localClippingEnabled,(me=st.init(this.clippingPlanes,he))===!0&&st.setGlobalState(this.clippingPlanes,t),D!==null&&ct.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];St(o,n,t,e),r.add(o)}else St(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ce.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Tt=null;function Et(){rn.stop()}function tn(){rn.start()}let rn=new S1;rn.setAnimationLoop(function(e){Tt&&Tt(e)}),typeof self<`u`&&rn.setContext(self),this.setAnimationLoop=function(e){Tt=e,_t.setAnimationLoop(e),e===null?rn.stop():rn.start()},_t.addEventListener(`sessionstart`,Et),_t.addEventListener(`sessionend`,tn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=_t.enabled===!0&&_t.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(t),t=_t.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=ot.get(e,C.length),x.init(t),x.state.textureUnits=B.getTextureUnits(),C.push(x),ge.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?pe.setFromArrayCamera(t):I.setFromProjectionMatrix(ge,_i,t.reversedDepth),he=this.localClippingEnabled,me=st.init(this.clippingPlanes,he),b=at.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&ln(e,t,-1/0,T.sortObjects)}ln(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(P,F),(be=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1)&&lt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),me===!0&&st.beginShadows();let i=x.state.shadowsArray;if(ct.render(i,e,t),me===!0&&st.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)dn(n,r,e,i[t]);be&&lt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];un(b,e,n,n.viewport)}}else r.length>0&&dn(n,r,e,t),be&&lt.render(e),un(b,e,t)}N!==null&&M===0&&(B.updateMultisampleRenderTarget(N),B.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),mt.resetDefaultState(),ee=-1,te=null,C.pop(),C.length>0?(x=C[C.length-1],B.setTextureUnits(x.state.textureUnits),me===!0&&st.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function ln(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?pe:I;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ve.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ge);let i=nt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ve.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?pe:I;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=nt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ve.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ve.copy(e.boundingSphere.center)),ve.applyMatrix4(e.matrixWorld).applyMatrix4(ge)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ve.z,s,t)}}else a.visible&&b.push(e,i,a,n,ve.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ln(i[e],t,n,r)}function un(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),me===!0&&st.setGlobalState(T.clippingPlanes,n),r&&R.viewport(ne.copy(r)),i.length>0&&fn(i,t,n),a.length>0&&fn(a,t,n),o.length>0&&fn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function dn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ce.has(`EXT_color_buffer_half_float`)||Ce.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new io(1,1,{generateMipmaps:!0,type:e?an:wt,minFilter:Ct,samples:Math.max(4,we.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:va.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),(oe=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),be&&lt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),me===!0&&st.setGlobalState(T.clippingPlanes,r),fn(e,n,r),B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a),Ce.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,pn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function fn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&pn(o,t,n,s,l,c)}}function pn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function mn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function hn(e,t,n){t.isScene!==!0&&(t=ye);let r=z.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=rt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=rt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ee.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,xt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return xn(e,s),d}else s.uniforms=rt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=rt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=st.uniform),xn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=mn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function gn(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=hn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function vn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=y2.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function xn(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Sn(e,t,n,r,i){t.isScene!==!0&&(t=ye),B.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:va.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ee.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),b=x.state.lights;if(me===!0&&(he===!0||e!==te)){let t=e===te&&r.id===ee;st.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==st.numPlanes||v.numIntersection!==st.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===mn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?gn(r,t,i,s,h):hn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(R.useProgram(w.program)&&(k=O=E=!0),r.id!==ee&&(ee=r.id,O=!0),E||te!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(L,`projectionMatrix`,e.projectionMatrix),A.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(L,_e.setFromMatrixPosition(e.matrixWorld)),we.logarithmicDepthBuffer&&A.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(L,`sunShadowMap`,b.state.sunShadowMap,B),b.state.directionalShadowMap.length>0&&A.setValue(L,`directionalShadowMap`,b.state.directionalShadowMap,B),b.state.spotShadowMap.length>0&&A.setValue(L,`spotShadowMap`,b.state.spotShadowMap,B),b.state.pointShadowMap.length>0&&A.setValue(L,`pointShadowMap`,b.state.pointShadowMap,B)),i.isSkinnedMesh){A.setOptional(L,i,`bindMatrix`),A.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(L,`boneTexture`,e.boneTexture,B))}i.isBatchedMesh&&(A.setOptional(L,i,`batchingTexture`),A.setValue(L,`batchingTexture`,i._matricesTexture,B),A.setOptional(L,i,`batchingIdTexture`),A.setValue(L,`batchingIdTexture`,i._indirectTexture,B),A.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(L,`batchingColorTexture`,i._colorsTexture,B));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&ut.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=t6()),O){if(A.setValue(L,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&Cn(j,k),a&&r.fog===!0&&it.refreshFogUniforms(j,a),it.refreshMaterialUniforms(j,r,le,ce,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}y2.upload(L,vn(v),j,B)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(y2.upload(L,vn(v),j,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(L,`center`,i.center),A.setValue(L,`modelViewMatrix`,i.modelViewMatrix),A.setValue(L,`normalMatrix`,i.normalMatrix),A.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ht.update(n,w),ht.bind(n,w)}}return w}function Cn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,R.viewport(ne),R.scissor(re),R.setScissorTest(ie),ee=-1;return}if(o.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(o.__hasExternalTextures)B.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&B.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else ne.copy(ue).multiplyScalar(le).round(),re.copy(de).multiplyScalar(le).round(),ie=fe;if(n!==0&&(r=O),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(ne),R.scissor(re),R.setScissorTest(ie),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}ee=-1};function wn(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=we.textureFormatReadable(e.format),t.__typeReadable=we.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=wn(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,pt.convert(c),pt.convert(l),a)}finally{R.bindFramebuffer(L.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let f=wn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,pt.convert(u),pt.convert(d),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(L.READ_FRAMEBUFFER,o);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Ei(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(p),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;B.setTexture2D(e,0),R.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=pt.convert(t.format),_=pt.convert(t.type),v;t.isData3DTexture?(B.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(B.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(B.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,k),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&B.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,R.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=va._getDrawingBufferColorSpace(e),t.unpackColorSpace=va._getUnpackColorSpace()}};function r6(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ml;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=i6(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=i6(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function i6(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?rn:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Tc(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var a6=Math.sin,o6=Math.cos,s6=e=>Math.max(0,e),c6=e=>e*e*(3-2*e),l6=e=>Math.max(0,Math.min(1,e)),u6=new WeakMap;function d6(e,t,n){let r={},i=l6((t.v-1.6)/3),a=l6(t.v/1.2),o=t.phase*(t.heavy?1.5:2.1-i*.55),s=a6(o),c=o6(o),l=(.42+.42*i)*a,u=a6(t.time*1.7+t.id)*.015,d=0,f=0;r.hips=[.04+i*.1,s*.1*a,0],r.spine=[.05+i*.12+(t.load??0)*.02+u,-s*.12*a,0],r.chest=[.03+u,-s*.12*a,0],r.head=[-.1-i*.14,s*.06*a+a6(t.time*.5+t.id*2)*.18*(1-a),0],r.legL=[-s*l-.05*a,0,.03],r.legR=[s*l-.05*a,0,-.03],r.shinL=[.06+(.55+.75*i)*s6(c)*a,0,0],r.shinR=[.06+(.55+.75*i)*s6(-c)*a,0,0],r.footL=[s*.25*a,0,0],r.footR=[-s*.25*a,0,0],r.armL=[s*l*.85+.05,0,.1],r.armR=[-s*l*.55-.1,0,-.12],r.foreL=[-.3-i*.75,0,0],r.foreR=[-.55-i*.6,0,0],r.handL=[0,0,0],r.handR=[.35,0,0],d=-Math.abs(s)*.045*a-.02*i+(t.heavy?-.03:0),t.arm===`bow`&&(r.armR=[-.5,0,-.1],r.foreR=[-1.1,.4,0],r.armL=[-.6,0,.1],r.foreL=[-1,-.5,0]);let p=t.t,m=t.st,h=16;if(m===`swing`&&t.arm!==`none`){h=40;let e=t.combo??0,n=e===2?.27:.14,i=l6(p/n),a=l6((p-n)/.16);if(e===0){let e=-1.1+2.3*c6(l6(p/(n+.08)));r.chest=[.15,-e*.6,0],r.spine=[.15,-e*.45,0],r.armR=[-1.35,0,-.9+e*.9],r.foreR=[-.35,0,0],r.handR=[.9,0,0]}else if(e===1){let e=1.1-2.3*c6(l6(p/(n+.08)));r.chest=[.15,-e*.65,0],r.spine=[.12,-e*.45,0],r.armR=[-1.4,0,.55-(1.1-e)*.65],r.foreR=[-.3,0,0],r.handR=[.9,0,0]}else{let e=c6(i),t=c6(a);r.armR=[-1.2-1.7*e+2.5*t,0,-.1],r.armL=[-1.2-1.6*e+2.4*t,0,.1],r.foreR=[-.9+.6*t,0,0],r.foreL=[-.9+.6*t,0,0],r.spine=[-.25*e+.75*t,0,0],r.chest=[-.15*e+.4*t,0,0],r.handR=[.4,0,0],d=.05*e-.16*t,r.legL=[-.55*t,0,0],r.shinL=[.7*t,0,0],r.legR=[.35*t,0,0]}r.legL[0]-=.25,r.shinL[0]+=.3}else if(m===`wind`){let e=c6(l6(p/(t.wind??.5)));t.arm===`bow`?(r.armR=[-1.45,.25,0],r.foreR=[-.25,0,0],r.armL=[-1.4,-.45,0],r.foreL=[-.5,0,0],r.head=[0,0,-.1],r.handR=[0,0,0]):t.heavy?(r.armR=[-1-1.7*e,0,-.2],r.armL=[-.9-1.5*e,0,.2],r.spine=[-.35*e,0,0],r.foreR=[-.5,0,0],r.foreL=[-.5,0,0]):(r.armR=[-1.2-1.3*e,0,-.45],r.foreR=[-1.1,0,0],r.chest=[-.1,.55*e,0],r.spine=[-.1,.35*e,0],r.legR=[.3,0,0],r.legL=[-.3,0,0])}else if(m===`aim`)r.armR=[-1.45,.25,0],r.foreR=[-.25,0,0],r.armL=[-1.4,-.45,0],r.foreL=[-.5,0,0],r.handR=[0,0,0],h=26;else if(m===`rest`&&t.heavy)r.spine=[.75,0,0],r.chest=[.3,0,0],r.armR=[-.4,0,-.2],r.armL=[-.5,0,.2],r.foreR=[-.1,0,0],d=-.14,r.legL=[-.5,0,.1],r.shinL=[.7,0,0],r.legR=[-.35,0,-.1],r.shinR=[.6,0,0];else if(m===`roll`){h=60;let e=l6(p/.42);f=e*6.283,d=-.42*a6(e*3.14),r.spine=[.9,0,0],r.chest=[.5,0,0],r.head=[.6,0,0],r.legL=r.legR=[-1.9,0,0],r.shinL=r.shinR=[2,0,0],r.armL=r.armR=[-1.2,0,0],r.foreL=r.foreR=[-1.6,0,0]}else if(m===`hurt`)h=34,r.spine=[-.35,.3,0],r.chest=[-.25,.3,0],r.head=[-.3,-.3,0],r.armL=[.4,0,.6],r.armR=[.5,0,-.5];else if(m===`kneel`)d=-.44,r.legL=[-1.5,0,0],r.shinL=[1.55,0,0],r.legR=[.05,0,0],r.shinR=[1.6,0,0],r.spine=[.35,0,0],r.chest=[.25,0,0],r.head=[.35,0,0],r.armL=[-.5,0,0],r.foreL=[-.9,.7,0],r.armR=[-.2,0,-.1],r.foreR=[-.2,0,0];else if(m===`dead`||m===`down`)h=13,f=-1.5,d=m===`down`?-.84:-.83,r.armL=[-.3,0,1.1],r.armR=[-.5,0,-1.2],r.legL=[-.25,0,.18],r.legR=[-.05,0,-.2],r.shinL=[.5,0,0],r.spine=[0,.15,.1],r.head=[.1,.5,0],m===`down`&&(r.armL=[-1.1,0,.3],r.foreL=[-1.4+a6(t.time*2)*.15,.6,0],r.chest=[.25+a6(t.time*4)*.05,0,0]);else if(m===`ride`)d=0,r.legL=[-1.15,0,.3],r.legR=[-1.15,0,-.3],r.shinL=r.shinR=[1.25,0,0],r.spine=[.3,0,0],r.chest=[.1,0,0],r.armL=[-1.05,0,.12],r.armR=[-1.05,0,-.12],r.foreL=r.foreR=[-.3,0,0],r.head=[-.25,0,0];else if(m===`drive`)r.legL=[-.3,0,.08],r.legR=[-.3,0,-.08],r.shinL=r.shinR=[.5,0,0],d=-.04+a6(t.time*9)*.012,r.spine=[.25,0,0],r.armL=[-.85,0,0],r.armR=[-.85,0,0],r.foreL=r.foreR=[-.5,0,0];else if(m===`swim`){let e=t.phase*5.5,n=a6(t.phase*2.2);f=0,r.legL=[.1+a6(e)*.38,0,.05],r.legR=[.1-a6(e)*.38,0,-.05],r.shinL=[.25+s6(-a6(e+.7))*.5,0,0],r.shinR=[.25+s6(a6(e+.7))*.5,0,0],r.footL=r.footR=[.9,0,0];let i=l6(t.v/2.5),a=.5+.5*n;r.armL=[-2.6*i*a-.3,0,.35+.9*(1-a)*i],r.armR=[-2.6*i*a-.3,0,-.35-.9*(1-a)*i],r.foreL=r.foreR=[-.9+.7*a*i,0,0],r.head=[-.75*i,0,0],r.spine=[-.08,0,0],h=9}let g=u6.get(e);g||u6.set(e,g={p:r,y:d,pitch:f,roll:0});let _=1-Math.exp(-h*n);for(let t in r){let n=g.p[t]??=[...r[t]],i=r[t];for(let e=0;e<3;e++)n[e]+=(i[e]-n[e])*_;e.set(t,n[0],n[1],n[2])}g.y+=(d-g.y)*_,g.pitch=m===`roll`?f:g.pitch+(f-(g.pitch>3?0:g.pitch))*_,m!==`roll`&&g.pitch>3&&(g.pitch=0),e.lift(`hips`,g.y),e.b.hips.rotation.x+=g.pitch}function f6(e,t,n){let r={},i=l6(t.v/.8),a=t.big?0:l6((t.v-3)/3),o=t.phase*t.stride,s=(.42+.35*a)*i,c=0,l=18,u=a>.5?[[`FL`,0,!0],[`FR`,.5,!0],[`BL`,3.3,!1],[`BR`,3.8,!1]]:[[`FL`,0,!0],[`BR`,.6,!1],[`FR`,3.14,!0],[`BL`,3.74,!1]];for(let[e,t,n]of u){let c=a6(o+t);r[`leg`+e]=[-c*s+(a&&n?-.1:0),0,0],r[`shin`+e]=[(n?-1:1)*-.05+(n?1:-1)*s6(o6(o+t))*(.5+.6*a)*i,0,0]}if(r.hips=[a*a6(o+3)*.09,0,0],r.chest=[-a*a6(o+3)*.12,0,0],r.neck=[.05+a6(o*2)*.04*i+a*.2+a6(t.time*.7+t.id)*.06*(1-i),a6(t.time*.4+t.id)*.2*(1-i),0],r.head=[.05-a*.15,a6(t.time*.6+t.id*2)*.15*(1-i),0],r.tail=[.2-a*.8,a6(t.time*3+t.id)*.2,0],c=a*a6(+o+1)*.05,t.big&&(r.trunk=[a6(t.time*.8)*.15,0,a6(t.time*.6)*.12]),t.st===`wind`){if(c=t.big?.12:-.14,r.neck=[t.big?-.35:.35,0,0],r.head=[(t.big,-.3),0,0],t.big)r.trunk=[-1.3,0,0];else for(let e of[`FL`,`FR`,`BL`,`BR`])r[`leg`+e]=[e[0]===`F`?-.4:-.5,0,0],r[`shin`+e]=[e[0]===`F`?.75:-.2,0,0]}if(t.st===`swing`){if(l=40,t.big)r.neck=[.45,0,0];else{c=.32*a6(l6(t.t/.42)*3.14);for(let e of[`FL`,`FR`])r[`leg`+e]=[-1.2,0,0],r[`shin`+e]=[.3,0,0];for(let e of[`BL`,`BR`])r[`leg`+e]=[.9,0,0],r[`shin`+e]=[-.2,0,0];r.neck=[-.1,0,0]}}t.st===`hurt`&&(r.neck=[-.4,.5,0]);let d=0;if(t.st===`dead`){l=9,d=1.5,c=t.big?-1.6:-.5*(t.stride>2?1:1.4);for(let e of[`FL`,`FR`,`BL`,`BR`])r[`leg`+e]=[e[0]===`F`?-.4:.3,0,0];r.neck=[.2,0,.1]}let f=u6.get(e);f||u6.set(e,f={p:r,y:c,pitch:0,roll:0});let p=1-Math.exp(-l*n);for(let t in r){let n=f.p[t]??=[...r[t]],i=r[t];for(let e=0;e<3;e++)n[e]+=(i[e]-n[e])*p;e.set(t,n[0],n[1],n[2])}f.y+=(c-f.y)*p,f.roll+=(d-f.roll)*p,e.lift(`hips`,f.y),e.b.hips.rotation.z=f.roll}var p6={uTime:{value:0},uSun:{value:new G(0,1,0)},uHaze:{value:new J},uGlow:{value:new J},uThick:{value:.012},uSnow:{value:.7},uLit:{value:0},uTop:{value:new J},uStars:{value:0},uAurora:{value:0},uCloud:{value:.6},uMarks:{value:null},uDeep:{value:0},uTint:{value:new J(1,1,1)}},m6=`
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ float a = .5, s = 0.; for (int i = 0; i < 4; i++) { s += a * n2(p); p = p * 2.03 + 17.1; a *= .5; } return s; }
float tri3(vec3 p, vec3 n){ n = abs(n); n /= n.x + n.y + n.z; return fbm(p.zy) * n.x + fbm(p.xz) * n.y + fbm(p.xy) * n.z; }
`,h6=`
uniform vec3 uSun, uHaze, uGlow, uTint; uniform float uThick, uDeep, uTime;
vec3 hazed(vec3 c, vec3 world, vec3 eye){
  vec3 d = world - eye; float l = length(d); vec3 v = d / max(l, .001);
  float s = pow(max(dot(v, uSun), 0.), 6.); vec3 h = mix(uHaze, uGlow, s * .75);
  if (uDeep > 0.) { vec3 g = c * exp(-l * vec3(.045, .014, .012)); h *= clamp(1.05 + world.y / uDeep * .85 + v.y * .5, .12, 1.7); return mix(h, g, exp(-l * uThick)); }
  float low = exp(-max(world.y, 0.) * .045);
  return mix(h, c, exp(-pow(l * uThick * (.55 + .6 * low), 1.35))) * uTint;
}`;function g6(e,t,n={}){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,p6,n.own??{}),e.vertexShader=`varying vec3 vW; varying vec3 vWN; ${n.vhead??``}
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
${n.vert??``}`).replace(`#include <project_vertex>`,`#include <project_vertex>
{ vec4 w4 = vec4(transformed, 1.); vec3 wn = objectNormal;
#ifdef USE_INSTANCING
 w4 = instanceMatrix * w4; wn = mat3(instanceMatrix) * wn;
#endif
 vW = (modelMatrix * w4).xyz; vWN = normalize(mat3(modelMatrix) * wn); }`),e.fragmentShader=`varying vec3 vW; varying vec3 vWN;
${m6}
${h6}
${n.head??``}
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
${n.colour??``}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
${n.rough??``}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
${n.normal??``}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
${n.glow??``}`).replace(`#include <opaque_fragment>`,`outgoingLight = hazed(outgoingLight, vW, cameraPosition);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>t,e}function _6(){return g6(new vg({vertexColors:!0,roughness:.92,side:2}),`ruin`,{vhead:`attribute float kind; attribute vec2 uvm; varying float vKind; varying vec2 vUvm;`,vert:`vKind = kind; vUvm = uvm;`,head:`varying float vKind; varying vec2 vUvm; uniform float uSnow, uLit; float gKind; float gSnow; float gLit;`,colour:`
      gKind = floor(vKind + .5); gLit = 0.; vec3 wn = normalize(vWN) * (gl_FrontFacing ? 1. : -1.); float a = tri3(vW * .55, wn), b = tri3(vW * 3.1 + 7., wn);
      vec3 c = diffuseColor.rgb * (.62 + .55 * a + .28 * b); float streak = fbm(vec2(vUvm.x * 2.3, vUvm.y * .22)); 
      if (gKind < .5) { c *= .72 + .5 * streak; c = mix(c, c * vec3(.55, .5, .42), smoothstep(.55, .8, a)); }
      else if (gKind < 1.5) { vec2 g = vUvm / vec2(2.1, 3.1), i = floor(g), f = fract(g); float r = h21(i + floor(vW.y * .01)); float in1 = step(.2, f.x) * step(f.x, .82) * step(.28, f.y) * step(f.y, .84); c *= .66 + .5 * streak;
        if (in1 > .5 && abs(wn.y) < .5) { float br = step(.35, r); c = mix(vec3(.018, .022, .028), vec3(.10, .12, .14), br * .5 * n2(vUvm * 3.)); if (h21(i * 1.7 + 3.) < uLit) gLit = 1.; } else c *= 1. - .25 * step(.95, f.y); }
      else if (gKind < 2.5) { float p = fract(vUvm.x * 4.2), id = floor(vUvm.x * 4.2); c *= .6 + .55 * h21(vec2(id, 3.)); c *= .35 + .65 * smoothstep(0., .1, p); c *= .75 + .4 * n2(vec2(vUvm.x * 30., vUvm.y * 1.4)); }
      else if (gKind < 3.5) { c *= .72 + .28 * sin(vUvm.x * 18.); float ru = smoothstep(.42, .7, fbm(vUvm * .9 + 3.) * .7 + streak * .4); c = mix(c, vec3(.27, .115, .045) * (.5 + b), ru); }
      else if (gKind < 4.5) { gLit = 1.; }
      else if (gKind < 5.5) { c *= .7 + .4 * n2(vUvm * vec2(1.4, .8)); }
      gSnow = gKind > 3.5 && gKind < 4.5 ? 0. : smoothstep(.42, .72, wn.y + (a - .5) * .6 + (b - .5) * .25) * smoothstep(0., .5, uSnow) * step(.01, uSnow);
      diffuseColor.rgb = mix(c, vec3(.80, .85, .93), gSnow * .93);`,rough:`roughnessFactor = mix(roughnessFactor, .8, gSnow); if (gKind > 2.5 && gKind < 3.5) roughnessFactor = mix(.62, .8, gSnow);`,glow:`if (gLit > .5) totalEmissiveRadiance += (gKind > 3.5 ? vColor.rgb * 3.4 : vec3(1.5, .82, .34) * (.7 + .5 * n2(vUvm)));`})}function v6(e){return g6(new vg({vertexColors:!0,roughness:.88}),`hide`,{vhead:`varying vec3 vB; varying float vFur; attribute float fur;`,vert:`vB = position; vFur = fur;`,head:`varying vec3 vB; varying float vFur; uniform float uGore; float gGore;`,own:{uGore:e},colour:`
      vec3 q = vB; float w = tri3(q * 9., normalize(vWN)), wv = tri3(q * 34., normalize(vWN)), fold = n2(vec2(q.y * 17. + w * 5., q.x * 6. + q.z * 8.)), seam = smoothstep(.0, .06, abs(fract(q.y * 5.3 + w * .35) - .5) - .035), hair = n2(vec2(q.x * 60. + q.z * 47., q.y * 14. + q.z * 8.)); 
      diffuseColor.rgb *= mix((.42 + .62 * fold + .55 * wv) * (.72 + .28 * seam) * (.8 + .5 * w), .38 + 1.05 * hair, clamp(vFur, 0., 1.)); 
      gGore = smoothstep(1. - uGore * .5, 1.03 - uGore * .42, fbm(q.xy * 6.2 + q.z * 4.) * 1.22) * step(.001, uGore); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.16, .006, .004), gGore * .95);`,rough:`roughnessFactor = mix(roughnessFactor, .32, gGore);`,normal:`{ vec3 q = vB * 21.; float e = .35; vec3 k = normalize(vWN); float o = tri3(q, k); vec3 bu = vec3(tri3(q + vec3(e, 0., 0.), k) - o, tri3(q + vec3(0., e, 0.), k) - o, tri3(q + vec3(0., 0., e), k) - o) / e; normal = normalize(normal - (viewMatrix * vec4(bu, 0.)).xyz * .55 * exp(-length(vViewPosition) * .06)); }`,glow:`float rim = pow(1. - max(dot(normalize(vViewPosition), normal), 0.), 3.); totalEmissiveRadiance += (uGlow * .16 + uHaze * .1) * rim * (uDeep > 0. ? .6 : 1.);`})}function y6(e,t,n,r=!1){return g6(new vg({roughness:.94}),`earth${r}`,{head:`uniform float uSnow, uR; uniform vec3 uRock, uSoil; uniform sampler2D uMarks; float gS; float gWet; vec3 gM;`,own:{uR:{value:e},uRock:{value:t},uSoil:{value:n}},colour:`
      vec2 p = vW.xz; float a = fbm(p * .11), b = fbm(p * .7 + 9.), g = n2(p * 7.); vec3 wn = normalize(vWN); gM = uR > 0. ? texture2D(uMarks, p / (uR * 2.) + .5).rgb * step(abs(p.x), uR) * step(abs(p.y), uR) : vec3(0.);
      gS = smoothstep(1.05 - uSnow * 1.05, 1.35 - uSnow * 1.0, a * .75 + b * .45 + .12) * smoothstep(.55, .8, wn.y + b * .1); gS = mix(gS, gS * .35, clamp(gM.g * .8, 0., 1.));
      vec3 base = mix(uSoil, uRock, smoothstep(.35, .75, b)) * (.55 + .6 * g + .3 * a); base = mix(base, uRock * (.6 + .5 * b), smoothstep(.8, .55, wn.y));
      g = .6 * g + .4 * n2(p * 23.); base *= .7 + .6 * n2(p * 15. + 3.); vec3 snow = mix(vec3(.72, .78, .88), vec3(.90, .92, .95), b) * (.93 + .1 * g); snow *= 1. - .16 * gM.g; diffuseColor.rgb = mix(base, snow, gS); gWet = 0.;
      ${r?`float cr = abs(fbm(p * .16 + 4.) - .5); vec3 ic = mix(vec3(.10, .20, .27), vec3(.30, .44, .52), b); ic += smoothstep(.018, .0, cr) * .4; cr = abs(fbm(p * .5 + 14.) - .5); ic += smoothstep(.012, .0, cr) * .18; gWet = 1. - smoothstep(.42, .7, a * .75 + b * .4); diffuseColor.rgb = mix(diffuseColor.rgb, ic, gWet * .9);`:``}
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.21, .008, .006) * (.7 + .5 * b), clamp(gM.r * 1.25, 0., .97)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.05, .045, .04), gM.b * .8);`,rough:`roughnessFactor = mix(roughnessFactor, .28, max(gWet * .8, clamp(gM.r, 0., 1.) * .7));`,normal:`{ vec2 q = vW.xz; float e = .06; float r0 = fbm(q * vec2(1.5, 2.6)) , rx = fbm((q + vec2(e, 0.)) * vec2(1.5, 2.6)), rz = fbm((q + vec2(0., e)) * vec2(1.5, 2.6)); float fade = exp(-length(vViewPosition) * .045); vec3 bumpy = vec3(-(rx - r0), 0., -(rz - r0)) / e * .16 * fade; normal = normalize(normal + (viewMatrix * vec4(bumpy, 0.)).xyz); }`,glow:`float sp = step(.9965, h21(floor(vW.xz * 38.))) * gS * pow(max(dot(normalize(reflect(-uSun, normalize(vWN))), normalize(cameraPosition - vW)), 0.) , 3.); totalEmissiveRadiance += uGlow * sp * 1.6 * exp(-length(vViewPosition) * .06);`})}var b6={dawn:{az:2.65,el:.22,hot:`#ffc9a0`,strong:3.4,sky:`#8fa6cf`,ground:`#a08a8c`,fill:1.15,haze:`#a9a7ba`,glow:`#ffc79a`,top:`#4d6596`,thick:.0125,stars:0,aurora:0,cloud:.35,expose:1.02},day:{az:2.4,el:.42,hot:`#fff0dc`,strong:2.7,sky:`#a9bccd`,ground:`#8f8f8c`,fill:1.35,haze:`#a3b0b9`,glow:`#dcd9cc`,top:`#64798c`,thick:.0095,stars:0,aurora:0,cloud:.85,expose:.98},dusk:{az:3.62,el:.19,hot:`#ff9a55`,strong:4.2,sky:`#7185b0`,ground:`#8a6a60`,fill:.95,haze:`#8d7f8e`,glow:`#ff9b55`,top:`#2f3f68`,thick:.0125,stars:.1,aurora:0,cloud:.55,expose:1.04},night:{az:2.5,el:.55,hot:`#9dbcf0`,strong:1.7,sky:`#40598c`,ground:`#2b3346`,fill:1.3125,haze:`#1d2b43`,glow:`#4d6da0`,top:`#0a1226`,thick:.013,stars:1,aurora:1,cloud:.25,expose:1.2},sick:{az:2.8,el:.24,hot:`#ffdf87`,strong:2.7,sky:`#a6a05c`,ground:`#6b5f36`,fill:1.15,haze:`#94863f`,glow:`#e6c257`,top:`#5e5a33`,thick:.019,stars:0,aurora:0,cloud:.9,expose:.95},storm:{az:2.8,el:.35,hot:`#d8e2ee`,strong:1.3,sky:`#9fb0c2`,ground:`#8d97a3`,fill:1.5,haze:`#8f9dac`,glow:`#aab6c2`,top:`#6d7c8c`,thick:.026,stars:0,aurora:0,cloud:1,expose:1},fire:{az:3.5,el:.3,hot:`#ff9f68`,strong:1.7,sky:`#4c4a74`,ground:`#5a3a30`,fill:1.785,haze:`#3b2f40`,glow:`#d8683a`,top:`#141428`,thick:.0135,stars:.7,aurora:.4,cloud:.4,expose:1.18},deep:{az:2.6,el:1.05,hot:`#cfeedd`,strong:4.2,sky:`#8fd0c6`,ground:`#2f5a52`,fill:2.3,haze:`#2f7f7c`,glow:`#6fc0aa`,top:`#7fd8c4`,thick:.03,stars:0,aurora:0,cloud:0,expose:1.05}};function x6(){let e=new gg({side:1,depthWrite:!1,uniforms:p6,vertexShader:`varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 vD; uniform vec3 uSun, uHaze, uGlow, uTop, uTint; uniform float uTime, uStars, uAurora, uCloud, uDeep; ${m6}
    void main(){ vec3 d = normalize(vD); float up = max(d.y, 0.), s = max(dot(d, uSun), 0.); vec3 c = mix(uHaze, uTop, 1. - exp(-up * 4.2)); c = mix(c, uGlow, pow(s, 6.) * .75 * exp(-up * 1.6)); c += uGlow * (pow(s, 90.) * .7 + smoothstep(.99965, .9998, s) * 9. * (1. - uCloud * .75));
      if (uDeep > 0.) { vec2 q = d.xz / (up + .25) * 3.; float r = 0.; r = pow(1. - abs(fbm(q + uTime * .12) * 2. - 1.), 7.); c = mix(uHaze * .8, uTop * 1.25, smoothstep(.1, 1., d.y)) + r * .5 * smoothstep(.25, .9, d.y); }
      else { vec2 q = d.xz / (up + .12); float f = fbm(q * .9 + uTime * .006) , g = fbm(q * 2.3 - uTime * .01 + f); float k = smoothstep(.62 - uCloud * .4, .95 - uCloud * .2, f * .7 + g * .45) * smoothstep(.0, .22, up); vec3 cl = mix(uHaze * 1.05, uGlow, pow(s, 3.) * .7) * (.72 + .5 * g); c = mix(c, cl, k * .8);
        if (uStars > 0.) { vec3 z = floor(d * 230.); float st = step(.9983, h21(z.xy + z.z * 7.)) * h21(z.yz) * smoothstep(.02, .3, up) * (1. - k); c += st * uStars * 1.3; }
        if (uAurora > 0.) { float x = atan(d.x, -d.z); float w = sin(x * 3. + fbm(vec2(x * 2., uTime * .05)) * 5.) * .06 + .32; float b = smoothstep(0., .02, up - w) * exp(-(up - w) * 6.5); float ray = .5 + .5 * n2(vec2(x * 42. + uTime * .5, 1.)); c += (vec3(.12, .85, .48) * exp(-(up - w) * 5.) + vec3(.4, .12, .6) * smoothstep(.1, .4, up - w)) * b * ray * uAurora * .5; } }
      gl_FragColor = vec4(c * uTint, 1.); #include <tonemapping_fragment>
      #include <colorspace_fragment> }`.replace(`1.); #include`,`1.);
#include`)}),t=new ud(new og(1,48,32),e);return t.frustumCulled=!1,t.renderOrder=-10,t}var S6;function C6(e,t,n=1){if(!S6){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.2,`rgba(255,255,255,.45)`),n.addColorStop(.5,`rgba(255,255,255,.12)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),S6=new dp(e)}let r=new fu(new Tl({map:S6,color:new J(e).multiplyScalar(n),blending:2,depthWrite:!1,transparent:!0,fog:!1}));return r.scale.setScalar(t),r}function w6(e){let t=Object.keys(e.bones),n=e.lumps.map(e=>{let n=e.b??e.a,r=new J(e.c);return{...e,b:n,r2:e.r2??e.r,f:e.f??[1,1,1],bi:t.indexOf(e.bone),col:[r.r,r.g,r.b],fur:e.fur??0}}),r=[9,9,9],i=[-9,-9,-9];for(let t of n)for(let n of[t.a,t.b])for(let a=0;a<3;a++){let o=Math.max(t.r,t.r2)*t.f[a]+e.cell*2.5;r[a]=Math.min(r[a],n[a]-o),i[a]=Math.max(i[a],n[a]+o)}let a=e.cell,o=Math.ceil((i[0]-r[0])/a)+1,s=Math.ceil((i[1]-r[1])/a)+1,c=Math.ceil((i[2]-r[2])/a)+1,l=(e,t,n,r)=>{let i=e.f[0],a=e.f[1],o=e.f[2],s=e.a[0],c=e.a[1],l=e.a[2],u=(e.b[0]-s)/i,d=(e.b[1]-c)/a,f=(e.b[2]-l)/o,p=(t-s)/i,m=(n-c)/a,h=(r-l)/o,g=u*u+d*d+f*f,_=g>0?Math.max(0,Math.min(1,(p*u+m*d+h*f)/g)):0;return(Math.hypot(p-u*_,m-d*_,h-f*_)-(e.r+(e.r2-e.r)*_))*Math.min(i,a,o)},u=e.melt,d=(e,t,r)=>{let i=9;for(let a of n){let n=l(a,e,t,r),o=Math.max(u-Math.abs(i-n),0)/u;i=Math.min(i,n)-o*o*u*.25}return i},f=new Float32Array(o*s*c).fill(9);for(let e of n){let t=Math.max(e.r,e.r2)+u+a*2,n=[0,1,2].map(n=>Math.max(0,Math.floor((Math.min(e.a[n],e.b[n])-t*e.f[n]-u-r[n])/a))),i=[0,1,2].map(n=>Math.min([o,s,c][n]-1,Math.ceil((Math.max(e.a[n],e.b[n])+t*e.f[n]+u-r[n])/a)));for(let t=n[2];t<=i[2];t++)for(let c=n[1];c<=i[1];c++)for(let d=n[0];d<=i[0];d++){let n=d+o*(c+s*t),i=l(e,r[0]+d*a,r[1]+c*a,r[2]+t*a),p=f[n],m=Math.max(u-Math.abs(p-i),0)/u;f[n]=Math.min(p,i)-m*m*u*.25}}let p=new Int32Array(o*s*c).fill(-1),m=[],h=[];for(let e=0;e<c-1;e++)for(let t=0;t<s-1;t++)for(let n=0;n<o-1;n++){let i=n+o*(t+s*e),c=0,l=0,u=0,d=0,h=0,g=e=>f[i+(e&1)+o*((e>>1&1)+s*(e>>2))];for(let e=0;e<8;e++)g(e)<0&&(c|=1<<e);if(c!==0&&c!==255){for(let e=0;e<8;e++)for(let t of[1,2,4]){let n=e|t;if(n===e)continue;let r=g(e),i=g(n);if(r<0==i<0)continue;let a=r/(r-i);l+=(e&1)+(t===1?a:0),u+=(e>>1&1)+(t===2?a:0),d+=(e>>2)+(t===4?a:0),h++}p[i]=m.length/3,m.push(r[0]+(n+l/h)*a,r[1]+(t+u/h)*a,r[2]+(e+d/h)*a)}}let g=o,_=o*s,v=(e,t,n,r)=>{let i=p[e],a=p[e-t],o=p[e-t-n],s=p[e-n];i<0||a<0||o<0||s<0||(r?h.push(i,a,o,i,o,s):h.push(i,o,a,i,s,o))};for(let e=1;e<c-1;e++)for(let t=1;t<s-1;t++)for(let n=1;n<o-1;n++){let r=n+o*(t+s*e),i=f[r]<0;i!==f[r+1]<0&&v(r,g,_,i),i!==f[r+g]<0&&v(r,_,1,i),i!==f[r+_]<0&&v(r,1,g,i)}let y=m.length/3,b=new Float32Array(y*3),x=new Float32Array(y*3),S=new Float32Array(y),C=new Uint16Array(y*4),w=new Float32Array(y*4),T=a*.6;for(let e=0;e<y;e++){let t=m[e*3],r=m[e*3+1],i=m[e*3+2],o=d(t+T,r,i)-d(t-T,r,i),s=d(t,r+T,i)-d(t,r-T,i),c=d(t,r,i+T)-d(t,r,i-T),u=Math.hypot(o,s,c)||1;b.set([o/u,s/u,c/u],e*3);let f=new Map,p=9,h=n[0],g=0,_=[0,0,0],v=0;for(let e of n){let n=l(e,t,r,i);if(n<p&&(p=n,h=e),n<.2){let t=Math.exp(-Math.max(n,0)*34);f.set(e.bi,Math.max(f.get(e.bi)??0,t))}}for(let e of n){let n=l(e,t,r,i)-p;if(n<a*1.2){let t=1-n/(a*1.2)+(e===h?.6:0);_[0]+=e.col[0]*t,_[1]+=e.col[1]*t,_[2]+=e.col[2]*t,v+=e.fur*t,g+=t}}x.set(_.map(e=>e/g),e*3),S[e]=v/g;let y=[...f].sort((e,t)=>t[1]-e[1]).slice(0,4),E=y.reduce((e,t)=>e+t[1],0)||1;y.length||y.push([h.bi,1]),y.forEach(([t,n],r)=>{C[e*4+r]=t,w[e*4+r]=n/E})}let E=new ml;return E.setAttribute(`position`,new Y(m,3)),E.setAttribute(`normal`,new Tc(b,3)),E.setAttribute(`color`,new Tc(x,3)),E.setAttribute(`fur`,new Tc(S,1)),E.setAttribute(`skinIndex`,new Tc(C,4)),E.setAttribute(`skinWeight`,new Tc(w,4)),E.setIndex(h),{geo:E,names:t,plan:e}}var T6=new Map,E6=(e,t)=>{let n=T6.get(e);if(!n){let r=t(),i=r.lumps.filter(e=>e.bone===`head`);n=w6(r.fine?{...r,lumps:r.lumps.filter(e=>e.bone!==`head`)}:r),r.fine&&(n.geo=r6([n.geo,w6({...r,lumps:i,cell:r.fine,melt:.013}).geo])),T6.set(e,n)}return n},eb=class{root=new us;mesh;b={};rest={};gore={value:0};constructor(e,t=1){let n=[],r=t=>e.plan.bones[t].at;for(let t of e.names){let i=new Cd,{up:a}=e.plan.bones[t],o=r(t),s=a?r(a):[0,0,0];i.position.set(o[0]-s[0],o[1]-s[1],o[2]-s[2]),i.rotation.order=`YXZ`,this.rest[t]=[i.position.x,i.position.y,i.position.z],this.b[t]=i,n.push(i),a&&this.b[a].add(i)}this.mesh=new Sd(e.geo,v6(this.gore)),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.add(n[0]),this.mesh.updateMatrixWorld(!0),this.mesh.bind(new ef(n)),this.root.add(this.mesh),this.root.scale.setScalar(t)}set(e,t,n=0,r=0){let i=this.b[e];i&&i.rotation.set(t,n,r)}lift(e,t,n=0,r=0){let i=this.b[e],a=this.rest[e];i.position.set(a[0]+r,a[1]+t,a[2]+n)}};function tb(e){let t=e.skin??`#a9765a`,n=e.bulk??1,r=[],i=e.monster,a=e=>{e(1,`L`),e(-1,`R`)},o={hips:{at:[0,.96,0]},spine:{up:`hips`,at:[0,1.1,0]},chest:{up:`spine`,at:[0,1.3,0]},head:{up:`chest`,at:[0,1.56,.01]}};a((e,t)=>{o[`arm`+t]={up:`chest`,at:[.2*e*n,1.46,0]},o[`fore`+t]={up:`arm`+t,at:[.31*e*n,1.19,0]},o[`hand`+t]={up:`fore`+t,at:[.37*e*n,.95,.03]},o[`leg`+t]={up:`hips`,at:[.1*e,.93,0]},o[`shin`+t]={up:`leg`+t,at:[.12*e,.5,.01]},o[`foot`+t]={up:`shin`+t,at:[.125*e,.09,-.01]}});let s=(e,t,n,i,a,o,s,c=0)=>r.push({bone:e,a:t,b:n,r:i,r2:a,c:o,f:s,fur:c});s(`hips`,[0,.95,0],[0,1.08,0],.155*n,.15*n,e.coat,[1.05,1,.82]),s(`spine`,[0,1.1,0],[0,1.26,.01],.15*n,.17*n,e.coat,[1.05,1,.8]),s(`chest`,[-.08,1.37,0],[.08,1.37,0],.155*n,.155*n,e.coat,[1,1.05,.86]),s(`chest`,[0,1.47,-.01],[0,1.56,.01],.09,.06,i?t:e.dark),s(`hips`,[-.1,1.03,0],[.1,1.03,0],.125*n,.125*n,e.dark,[1,.32,1.12]),e.accent&&(s(`chest`,[-.13,1.5,.08],[-.01,1.35,.145*n],.03,.03,e.accent),s(`chest`,[-.01,1.35,.145*n],[.13,1.16,.125*n],.03,.03,e.accent)),a((r,a)=>{let o=i&&a===`R`?1.55:1,c=.2*r*n,l=.31*r*n,u=.37*r*n;s(`arm`+a,[c,1.46,0],[l,1.2,0],.078*n*o,.062*n*o,i&&a===`R`?t:e.coat),s(`fore`+a,[l,1.19,0],[u,.99,.025],.06*n*o,.05*n*o,i?t:e.coat),s(`fore`+a,[u*.985,1.03,.02],void 0,.056*o,.056,e.dark),s(`hand`+a,[u,.94,.03],[u*1.01,.88,.05],.042*o,.036*o,i?t:e.dark,[.75,1,1]),e.pads&&s(`arm`+a,[c*1.12,1.52,0],void 0,.095,.095,e.pads,[1.05,.7,1.1]),s(`leg`+a,[.1*r,.9,0],[.12*r,.52,.01],.098*n,.07*n,e.legs),s(`shin`+a,[.12*r,.5,.01],[.125*r,.14,-.01],.066*n,.052,e.legs),s(`shin`+a,[.123*r,.32,0],[.125*r,.12,-.01],.066,.062,e.dark),s(`foot`+a,[.125*r,.055,-.03],[.135*r,.045,.13],.056,.048,e.dark,[1,.9,1]),e.long!==!1&&s(`leg`+a,[.075*r,.96,0],[.11*r,e.long?.55:.76,0],.13*n,(e.long?.155:.14)*n,e.coat,[.95,1,1.02])}),e.pack&&(s(`chest`,[-.07,1.27,-.2],[.07,1.27,-.2],.13,.13,e.pack,[1,1.35,.72]),s(`chest`,[-.16,1.48,-.2],[.16,1.48,-.2],.062,.062,e.dark)),e.fur&&(s(`chest`,[0,1.53,0],void 0,.15,.15,e.fur,[1.1,.5,.95],1),a((t,r)=>s(`fore`+r,[.355*t*n,1.05,.02],void 0,.066,.066,e.fur,[1,.6,1],1)));let c=1.68;s(`head`,[0,c,.015],[0,1.63,.03],.1,.082,t,[.9,1.08,1.03]),s(`head`,[0,1.662,.115],[0,1.635,.128],.013,.019,t),s(`head`,[-.035,1.692,.09],[.035,1.692,.09],.022,.022,t),a(e=>s(`head`,[.034*e,1.674,.104],void 0,.0165,.0165,`#15100d`));let l=e.hair??`#2b1d14`;if(e.head===`hood`&&(s(`head`,[0,1.7,-.035],void 0,.128,.128,e.coat,[1,1.08,1]),s(`chest`,[0,1.55,-.07],void 0,.12,.12,e.coat,[1.15,.75,.9]),e.fur))for(let t=0;t<9;t++){let n=-.5+t/8*4.14;s(`head`,[Math.cos(n)*.105,1.6849999999999998+Math.sin(n)*.115,.055],void 0,.032,.032,e.fur,void 0,1)}if(e.head===`hair`&&(s(`head`,[0,1.7149999999999999,-.02],void 0,.112,.112,l,[.95,1,1.05],1),s(`head`,[0,1.64,-.075],[0,1.52,-.09],.06,.045,l,void 0,1)),e.head===`wool`&&(s(`head`,[0,1.7249999999999999,-.012],void 0,.112,.112,e.accent??`#7a3b2a`,[.97,1,1.03],.6),s(`head`,[0,1.8499999999999999,-.02],void 0,.03,.03,e.fur??`#d8cdb8`,void 0,1)),e.head===`helmet`&&(s(`head`,[0,1.73,-.005],void 0,.122,.122,e.pads??`#c9c4b6`,[1,.85,1.1]),s(`head`,[0,1.71,.03],void 0,.14,.14,e.pads??`#c9c4b6`,[1,.12,1.1])),e.head===`cap`&&(s(`head`,[0,1.73,-.01],void 0,.112,.112,e.dark,[1,.75,1.05]),s(`head`,[0,1.7249999999999999,.12],void 0,.06,.06,e.dark,[1.2,.2,.9])),e.head===`spikes`)for(let t=0;t<7;t++){let n=-.55+t*.36;s(`head`,[0,c+Math.cos(n)*.09,Math.sin(-n)*.09+.01],[0,c+Math.cos(n)*.215,Math.sin(-n)*.2-.01],.028,.011,e.accent??`#b3261e`,[.6,1,1],.7)}return e.beard&&s(`head`,[0,1.605,.07],[0,1.53,.06],.062,.04,e.beard,[1,1,.8],1),e.mask===`gas`&&(s(`head`,[0,1.635,.09],void 0,.066,.066,`#22242a`,[1,1,.9]),s(`head`,[0,1.6199999999999999,.15],[0,1.6099999999999999,.18],.034,.034,`#55584c`),a(e=>s(`head`,[.041*e,1.688,.095],[.043*e,1.688,.112],.031,.027,`#0c0d10`))),e.mask===`goggles`&&(s(`head`,[-.09,1.694,.035],[.09,1.694,.035],.03,.03,`#6b4a2c`),a(e=>s(`head`,[.041*e,1.69,.108],void 0,.032,.032,`#1b2530`,[1,.95,.6]))),(e.mask===`scarf`||e.mask===`goggles`)&&s(`head`,[0,1.605,.03],void 0,.1,.1,e.accent??e.dark,[1,.62,1.05]),i&&(s(`chest`,[-.13,1.6,-.08],void 0,.17,.17,t),s(`chest`,[.1,1.5,-.14],void 0,.13,.13,t),s(`foreR`,[-.36*n,1.1,.03],void 0,.1,.1,`#8c5a52`),s(`chest`,[.12,1.3,.13],void 0,.07,.07,`#7d4a45`)),{bones:o,lumps:r,melt:i?.06:.035,cell:.021,fine:.0105}}var nb={wolf:{body:`#565049`,dark:`#2b2724`,light:`#8c8375`,len:.78,high:.72,thick:.15,neck:.26,rise:.45,head:.27,leg:.045,tail:.42,fur:.95,ears:.09,cell:.021},kin:{body:`#a9947a`,dark:`#5c4a3c`,light:`#ddd0ba`,len:.86,high:.84,thick:.17,neck:.32,rise:.8,head:.3,leg:.05,tail:.5,fur:1,ears:.12,cell:.021},reindeer:{body:`#7a6a58`,dark:`#3b3029`,light:`#cfc4b2`,len:1.05,high:1.08,thick:.22,neck:.42,rise:.75,head:.36,leg:.05,tail:.12,fur:.8,antlers:!0,ears:.12,cell:.026},mammoth:{body:`#59331f`,dark:`#33190f`,light:`#7d4b2c`,len:2.5,high:2.7,thick:.86,neck:.6,rise:.5,head:.95,leg:.25,tail:.5,fur:1,tusks:!0,ears:.3,cell:.075}};function rb(e){let{len:t,high:n,thick:r,leg:i}=e,a=[],o=e.fur,s=-t/2,c=t/2,l=Math.cos(e.rise)*e.neck,u=Math.sin(e.rise)*e.neck,d=[0,n+r*.35+u,c+l],f={hips:{at:[0,n,s]},chest:{up:`hips`,at:[0,n,0]},neck:{up:`chest`,at:[0,n+r*.35,c]},head:{up:`neck`,at:d},tail:{up:`hips`,at:[0,n+r*.4,s-r*.7]}},p=(e,t,n,r,i,s,c,l=o)=>a.push({bone:e,a:t,b:n,r,r2:i,c:s,f:c,fur:l});p(`hips`,[0,n,s],[0,n,0],r*.92,r,e.body),p(`chest`,[0,n-r*.05,0],[0,n+r*.02,c],r,r*1.08,e.body),p(`chest`,[0,n-r*.6,-t*.1],[0,n-r*.55,c],r*.6,r*.62,e.light??e.body),p(`neck`,[0,n+r*.3,c],d,r*.78,r*.52,e.tusks?e.body:e.light??e.body);let m=e.head;p(`head`,d,[0,d[1]-m*.12,d[2]+m*.35],m*.32,m*.26,e.body),e.tusks||(p(`head`,[0,d[1]-m*.14,d[2]+m*.35],[0,d[1]-m*.3,d[2]+m*.92],m*.22,m*.13,e.light??e.body),p(`head`,[0,d[1]-m*.28,d[2]+m*1],void 0,m*.07,m*.07,`#120d0b`,void 0,0));for(let t of[1,-1]){if(p(`head`,[t*m*.19,d[1]+m*.03,d[2]+m*.38],void 0,m*.05,m*.05,e.tusks?`#120b08`:`#1a120a`,void 0,0),e.ears&&p(`head`,[t*m*.2,d[1]+m*.2,d[2]-m*.02],[t*(m*.24+e.ears*(e.tusks?1:.3)),d[1]+m*.2+(e.tusks?-e.ears:e.ears),d[2]-m*.08],m*.1,m*.035,e.dark,[1,1,.6]),e.antlers){let e=(e,t,n)=>p(`head`,e,t,n,n*.8,`#a08a6c`,void 0,0),n=t*.08;e([n,d[1]+.1,d[2]],[n*3,d[1]+.38,d[2]-.2],.022),e([n*3,d[1]+.38,d[2]-.2],[n*3.8,d[1]+.72,d[2]-.06],.02),e([n*3.4,d[1]+.55,d[2]-.13],[n*3.2,d[1]+.68,d[2]-.32],.017),e([n*1.8,d[1]+.2,d[2]-.08],[n*2,d[1]+.32,d[2]+.14],.017),e([n*3.8,d[1]+.72,d[2]-.06],[n*3,d[1]+.84,d[2]+.08],.016)}if(e.tusks){let e=[[t*.26,d[1]-.4,d[2]+.35],[t*.5,d[1]-.95,d[2]+.8],[t*.62,d[1]-1,d[2]+1.35],[t*.42,d[1]-.62,d[2]+1.75]];for(let t=0;t<3;t++)p(`head`,e[t],e[t+1],.11-t*.022,.09-t*.022,`#d9c9a4`,void 0,0)}for(let[a,l]of[[`F`,c-r*.1],[`B`,s+r*.05]]){let s=a+(t>0?`L`:`R`),c=t*r*.58,u=[c,n*.5,l+(a===`B`?-r*.25:r*.02)],d=[c,i*.9,l+(a===`B`?-r*.1:0)];f[`leg`+s]={up:a===`F`?`chest`:`hips`,at:[c,n*.93,l]},f[`shin`+s]={up:`leg`+s,at:u},p(`leg`+s,[c*.95,n*.9,l],u,(a===`B`?2.5:2.1)*i,1.15*i,e.body,void 0,o),p(`shin`+s,u,d,1.1*i,.85*i,e.dark,void 0,o*.5),p(`shin`+s,d,[d[0],i*.7,d[2]+i*1.1],i*.95,i*.8,`#1c1512`,void 0,0)}}if(e.tusks){let t=[0,d[1]-.3,d[2]+.5];f.trunk={up:`head`,at:t};for(let n of[[0,d[1]-.95,d[2]+.72],[0,d[1]-1.6,d[2]+.7],[0,d[1]-1.95,d[2]+.86]])p(`trunk`,t,n,.24,.17,e.light,void 0,.7),t=n;p(`head`,[0,d[1]+.35,d[2]-.05],void 0,.4,.4,e.dark),p(`chest`,[0,n+r*.75,c*.55],void 0,r*.62,r*.62,e.dark);for(let t of[-.9,-.3,.3,.9])p(t<0?`hips`:`chest`,[-.4,n-r*.95,t],[.4,n-r*.95,t],.36,.36,e.dark)}let h=f.tail.at;return p(`tail`,h,[0,h[1]-e.tail*.75,h[2]-e.tail*.65],e.tail*.15,e.tail*(e.tusks?.06:.12),e.dark),{bones:f,lumps:a,melt:e.cell*2,cell:e.cell,fine:e.antlers?.0125:void 0}}var Q={concrete:0,windows:1,planks:2,iron:3,light:4,cloth:5,stone:6},ib=class{P=[];N=[];C=[];U=[];Q=[];I=[];m=new q;e=new _o;v=new G;n3=new K;add(e,t,n,r,i,a={},o){let s=this.P.length/3,c=e.getAttribute(`position`),l=e.getAttribute(`normal`),u=new J(i);this.m.makeRotationFromEuler(this.e.set(a.pitch??0,a.yaw??0,a.roll??0,`YXZ`)).setPosition(t,n,r),this.n3.setFromMatrix4(this.m);for(let e=0;e<c.count;e++){let t=new G().fromBufferAttribute(c,e),n=new G().fromBufferAttribute(l,e),[r,i]=o?o(t,n):Math.abs(n.y)>.7?[t.x,t.z]:Math.abs(n.x)>Math.abs(n.z)?[t.z,t.y]:[t.x,t.y];this.U.push(r,i),this.v.copy(t).applyMatrix4(this.m),this.P.push(this.v.x,this.v.y,this.v.z),this.v.copy(n).applyMatrix3(this.n3).normalize(),this.N.push(this.v.x,this.v.y,this.v.z),this.C.push(u.r,u.g,u.b),this.Q.push(a.k??0)}let d=e.index;if(d)for(let e=0;e<d.count;e++)this.I.push(s+d.getX(e));else for(let e=0;e<c.count;e++)this.I.push(s+e);return this}box(e,t,n,r,i,a,o,s={}){return this.add(new hp(r,i,a),e,t+i/2,n,o,s,(e,t)=>Math.abs(t.y)>.7?[e.x+r/2,e.z]:Math.abs(t.x)>Math.abs(t.z)?[e.z+a/2,e.y+i/2]:[e.x+r/2,e.y+i/2])}tube(e,t,n,r,i,a,o,s={},c=12){return this.add(new _p(i,r,a,c,1),e,t+a/2,n,o,s,e=>[Math.atan2(e.z,e.x)*Math.max(r,i),e.y+a/2])}bar(e,t,n,r,i=Q.iron,a=6){let o=new G(...e),s=new G(...t),c=s.clone().sub(o),l=new _p(n,n,c.length(),a,1);l.applyQuaternion(new fa().setFromUnitVectors(new G(0,1,0),c.normalize()));let u=o.add(s).multiplyScalar(.5);return this.add(l,u.x,u.y,u.z,r,{k:i})}turn(e,t,n,r,i,a={},o=24,s=6.2832){let c=new tg(e.map(e=>new W(...e)),o,0,s);return this.add(c,t,n,r,i,a,e=>[Math.atan2(e.z,e.x)*6,e.y])}geo(){let e=new ml;return e.setAttribute(`position`,new Y(this.P,3)),e.setAttribute(`normal`,new Y(this.N,3)),e.setAttribute(`color`,new Y(this.C,3)),e.setAttribute(`uvm`,new Y(this.U,2)),e.setAttribute(`kind`,new Y(this.Q,1)),e.setIndex(this.I),e.computeBoundingSphere(),e}},ab=`#6b5846`,ob=`#5b5f5e`,sb=`#6e4430`,cb=`#8a8b86`,lb=`#a6a398`;function ub(e,t,n,r,i,a,o,s,c,l,u=0){let d=Math.max(r,i),f=Math.max(2,Math.round(d/1.3)),p=d/f,m=Math.cos(u),h=Math.sin(u),g=a*(1-l*c());for(let _=0;_<f;_++){g=Math.max(a*.15,Math.min(a,g+(c()-.48)*a*l));let f=(_+.5)*p-d/2,v=r>i?f:0,y=r>i?0:f;e.box(t+v*m+y*h,-.6,n-v*h+y*m,r>i?p*1.01:r,g+.6,r>i?i:p*1.01,o,{k:s,yaw:u})}}var db=(e,t,n,r,i,a)=>{for(let o=0;o<i;o++){let i=t()*6.28,o=.9+t()*.35,s=.25+t()*.8;e.box(Math.sin(i)*n*.55*o,-.2,Math.cos(i)*r*.55*o,s,s*.6,s*.8,a,{yaw:t()*6,pitch:t()-.5,roll:t()-.5})}},fb={barn(e,t,n){let{w:r,d:i,h:a}=t,o=a*.55;for(let t of[-1,1]){e.box(t*r/2,-.5,0,.25,o+.5,i,`#6f3f34`,{k:Q.planks});let s=Math.atan2(a-o,r/2),c=Math.hypot(a-o,r/2)+.7;for(let l=0;l<6;l++)n()<.8&&e.box(t*r/4,(a+o)/2-.1,-i/2+(l+.5)*i/6,c,.12,i/6*.98,`#5b534c`,{roll:-t*s,k:Q.iron})}for(let t of[-1,1]){for(let n of[-1,1])e.box(n*r*.34,-.5,t*i/2,r*.32,o+.5,.25,`#6f3f34`,{k:Q.planks});e.box(0,o,t*i/2,r*.98,(a-o)*.45,.22,`#64382e`,{k:Q.planks}),e.box(0,o+(a-o)*.45,t*i/2,r*.5,(a-o)*.35,.2,`#64382e`,{k:Q.planks})}e.box(-r*.13,0,i/2+.5,r*.3,o*.9,.14,`#7a4a3c`,{yaw:.5,k:Q.planks})},house(e,t,n){let{w:r,d:i,h:a}=t,o=n()<.5?`#8b8378`:`#7c6f66`;ub(e,0,i/2,r,.35,a*.62,o,Q.concrete,n,.35),ub(e,0,-i/2,r,.35,a*.62,o,Q.concrete,n,.2),ub(e,r/2,0,.35,i,a*.62,o,Q.concrete,n,.3),ub(e,-r/2,0,.35,i,a*.62,o,Q.concrete,n,.5);for(let t=0;t<5;t++){let o=-i/2+t*i/4;n()<.75&&e.bar([-r/2,a*.6,o],[0,a,o],.1,ab,Q.planks),n()<.75&&e.bar([r/2,a*.6,o],[0,a,o],.1,ab,Q.planks)}e.box(-r*.25,a*1.6/2,0,Math.hypot(r/2,a*.4),.12,i*.55,`#5e5148`,{roll:Math.atan2(a*.4,r/2),k:Q.planks}),e.box(r*.3,0,-i*.3,.9,a*1.15,.9,`#6f5a50`);for(let t of[-1,1])e.box(t*r*.25,a*.2,i/2+.16,1.1,1.2,.08,`#0d0f12`);db(e,n,r,i,9,o)},silo(e,t){e.tube(0,-.5,0,t.r,t.r,t.h,`#9a9d9c`,{k:Q.iron},20),e.turn([[t.r*1.04,0],[t.r*.6,t.r*.55],[.1,t.r*.8]],0,t.h-.5,0,`#7d807f`,{k:Q.iron},20);for(let n=1;n<5;n++)e.tube(0,n*t.h/5,0,t.r*1.02,t.r*1.02,.12,sb,{k:Q.iron},20);e.bar([t.r+.15,0,.2],[t.r+.15,t.h-.5,.2],.05,sb),e.bar([t.r+.15,0,-.2],[t.r+.15,t.h-.5,-.2],.05,sb)},tractor(e){e.box(0,.55,.7,.9,.75,1.9,`#8a3b22`,{k:Q.iron}),e.box(0,.6,-.7,1.2,.5,1.1,`#7c3820`,{k:Q.iron}),e.bar([-.55,1,-1.1],[-.55,2,-1.1],.05,sb),e.bar([.55,1,-1.1],[.55,2,-1.1],.05,sb),e.box(0,2,-.8,1.4,.07,1.2,sb,{k:Q.iron});for(let t of[-1,1])e.tube(t*.95,.05,-.8,.78,.78,.4,`#1e1c1b`,{roll:1.57},18),e.tube(t*.62,.17,1.35,.42,.42,.25,`#1e1c1b`,{roll:1.57},14);e.tube(.3,1.3,1.1,.05,.05,.9,sb,{k:Q.iron},6)},fence(e,t,n){for(let r of[-t.w/2,0,t.w/2])e.box(r,-.4,0,.14,t.h+.4+n()*.2,.14,ab,{roll:(n()-.5)*.25,k:Q.planks});for(let r of[.35,.8])n()<.8&&e.box(0,t.h*r,.09,t.w,.14,.05,ab,{roll:(n()-.5)*.08,k:Q.planks})},crate(e,t,n){e.box(0,-.1,0,t.w,t.h*.62,t.d,n()<.5?`#6a6a48`:`#7a5b3e`,{k:n()<.5?Q.iron:Q.planks}),e.box(t.w*.08,t.h*.52,0,t.w*.66,t.h*.45,t.d*.7,`#5c5546`,{yaw:.25,k:Q.planks})},truck(e,t,n){let r=[`#7b8a86`,`#8a7a4a`,`#6d4a3a`][Math.floor(n()*3)];e.box(0,.5,-.9,t.w*.9,t.h*.72,t.d*.62,r,{k:Q.iron}),e.box(0,.45,t.d*.34,t.w*.86,t.h*.55,t.d*.25,r,{k:Q.iron}),e.box(0,t.h*.42,t.d*.375,t.w*.78,t.h*.2,t.d*.2,`#0e1114`);for(let n of[-1,1])for(let r of[-1.9,t.d*.32])e.tube(n*t.w*.42,.02,r,.5,.5,.32,`#1a1918`,{roll:1.57,pitch:.1},14)},wagon(e,t,n){e.box(0,.8,0,t.w,.25,t.d,ob,{k:Q.iron});for(let n of[-1,1]){e.box(n*t.w/2,1,0,.12,t.h-1,t.d,`#74402c`,{k:Q.iron}),e.box(0,1,n*t.d/2,t.w,t.h-1,.12,`#74402c`,{k:Q.iron});for(let r of[-.36,.36])e.tube(n*t.w*.36,.05,r*t.d,.42,.42,.14,`#2a2726`,{roll:1.57,k:Q.iron},14)}n()<.6&&e.box(0,t.h,0,t.w*1.04,.15,t.d,`#5d3a2c`,{k:Q.iron})},rail(e,t){for(let n of[-.72,.72])e.box(n,.12,0,.09,.14,t.d,`#6b5a50`,{k:Q.iron});for(let n=-t.d/2;n<t.d/2;n+=.9)e.box(0,0,n,2.5,.14,.28,`#3f342b`,{k:Q.planks})},damwall(e,t,n){let r=t.w/12;for(let n=0;n<12;n++){let i=-t.w/2+(n+.5)*r;e.box(i,-2,0,r*.985,t.h+2,t.d*.5,n%3?`#8b8c86`:`#7f807b`),e.box(i,-2,t.d*.3,r*.98,t.h*.66+2,t.d*.4,`#83847e`,{pitch:-.12}),n%3==0&&e.box(i-r/2,-2,t.d*.42,1.5,t.h*.86+2,2.4,`#75766f`,{pitch:-.13})}e.box(0,t.h,0,t.w,.5,t.d*.62,lb);for(let r=0;r<30;r++)n()<.8&&e.box(-t.w/2+r*t.w/30,t.h+.5,t.d*.28,.12,1,.12,ob,{k:Q.iron});for(let n of[-1,1])e.box(n*t.w*.23,t.h,0,6,6,5,`#7d7e78`,{k:Q.windows}),e.tube(n*t.w*.125,1,t.d*.5,2.6,2.6,1.2,`#23282b`,{pitch:1.57,k:Q.iron},20)},wheel(e,t){let n=t.deed===`dam-open`?`#b3261e`:t.deed===`dam-held`?`#2d6fb0`:t.deed===`plant-sealed`?`#d6a51d`:`#1c1c1f`;e.box(0,-.2,0,.7,1.2,.5,ob,{k:Q.iron}),e.add(new sg(.52,.06,8,22),0,1.45,.34,n);for(let t=0;t<3;t++)e.box(0,1.41,.34,1,.07,.05,n,{roll:t*1.05})},ship(e,t,n){let{w:r,d:i,h:a}=t,o=new ml,s=[],c=[];for(let e=0;e<=14;e++){let t=e/14,n=(t-.5)*i,o=Math.min(1,Math.min(t*3.2,(1-t)*6)**.6),c=a*.55+(Math.abs(t-.4)*1.5)**2*a*.4;for(let[e,i]of[[-1,1],[-.95,.45],[-.55,0],[.55,0],[.95,.45],[1,1]])s.push(e*r/2*(o*(.6+.4*i)+(1-o)*i*.12),i*c-.8,n+(i-.5)*(t>.8?3:0))}for(let e=0;e<14;e++)for(let t=0;t<5;t++){let n=e*6+t;c.push(n,n+6,n+1,n+1,n+6,n+7)}o.setAttribute(`position`,new Y(s,3)),o.setIndex(c);let l=o.toNonIndexed();l.computeVertexNormals(),e.add(l,0,0,0,`#7a4632`,{k:Q.iron},e=>[e.z,e.y]),e.box(0,a*.48,0,r*.82,.3,i*.8,`#5a4438`,{k:Q.iron}),e.box(0,a*.5,-i*.3,r*.7,a*.34,i*.16,`#b1a793`,{k:Q.windows}),e.box(0,a*.84,-i*.31,r*.5,a*.16,i*.09,`#a39a87`,{k:Q.windows}),e.tube(0,a*.84,-i*.4,.9,.8,a*.3,`#7a2f22`,{k:Q.iron}),e.bar([0,a*.5,i*.12],[0,a*1.25,i*.12],.16,sb),e.bar([0,a*1.1,i*.12],[0,a*.62,i*.34],.09,sb),db(e,n,r,i,6,sb)},tower(e,t,n){let r=t.r,i=t.h,a=[];for(let e=0;e<=10;e++){let t=e/10;a.push([r*(1-.42*Math.sin(Math.min(1,t*1.15)*1.57)+.1*t*t),t*i])}e.turn(a,0,-.5,0,lb,{},40),e.turn(a.slice(0,9).map(([e,t])=>[e*.96,t]),0,-.5,0,`#4d4c46`,{},40);let o=a[10][0];for(let t=0;t<26;t++){let r=t/26*6.283,a=1+n()*4;n()<.6&&e.box(Math.sin(r)*o,i-.7,Math.cos(r)*o,2,a,.5,lb,{yaw:r})}db(e,n,r*2.1,r*2.1,16,cb)},dome(e,t,n){let r=t.r;e.tube(0,-.5,0,r,r,t.h*.5,cb,{},32);let i=[];for(let e=0;e<=8;e++){let n=e/8*1.5;i.push([Math.cos(n)*r,Math.sin(n)*t.h*.5])}e.turn(i,0,t.h*.5-.5,0,lb,{yaw:2.2},32,5.3),e.tube(0,t.h*.25,0,r*.55,r*.4,t.h*.32,`#7dff6a`,{k:Q.light}),e.box(0,0,r,3,3.4,.6,`#2b2f31`,{k:Q.iron}),db(e,n,r*2.1,r*2.1,14,cb)},block(e,t,n){let{w:r,d:i,h:a}=t,o=[`#8d8a82`,`#7f7a72`,`#918478`][Math.floor(n()*3)];for(let t=0;t<4;t++)for(let s=0;s<4;s++){let c=a*(.62+.38*Math.min(1,n()*1.7));e.box((t+.5)*r/4-r/2,-1,(s+.5)*i/4-i/2,r/4*1.002,c+1,i/4*1.002,o,{k:Q.windows})}for(let t=0;t<6;t++)e.bar([(n()-.5)*r*.8,a*.6,(n()-.5)*i*.8],[(n()-.5)*r*.9,a*(.95+n()*.2),(n()-.5)*i*.9],.07,sb);db(e,n,r*1.1,i*1.1,14,o)},steeple(e,t){e.box(0,-1,0,t.w,t.h*.62+1,t.d,`#8f877a`),e.box(0,t.h*.62,0,t.w*1.1,.5,t.d*1.1,`#7c7468`);for(let[n,r]of[[-1,-1],[1,-1],[-1,1],[1,1]])e.box(n*t.w*.42,t.h*.62,r*t.d*.42,.9,t.h*.14,.9,`#8f877a`);e.tube(0,t.h*.65,0,.85,.5,1.4,`#9b7b33`,{k:Q.iron},14),e.add(new vp(t.w*.8,t.h*.28,4),0,t.h*.9,0,`#4a5550`,{yaw:.785,k:Q.iron}),e.box(0,0,t.d/2+.05,1.8,3,.2,`#17120e`,{k:Q.planks})},rack(e,t,n){e.box(0,-.2,0,t.w*.9,t.h+.2,t.d,`#23272c`,{k:Q.iron});for(let r=0;r<9;r++)for(let i of[-1,1])e.box(i*t.w*.455,.3+r*.34,0,.03,.24,t.d*.94,r%2?`#30363c`:`#1a1d21`),n()<(t.deed?1:.13)&&e.box(i*t.w*.475,.38+r*.34,(n()-.5)*t.d*.8,.02,.05,t.deed?.9:.12,t.deed?`#6fd6ff`:n()<.7?`#ff4433`:`#55ff88`,{k:Q.light});t.deed&&(e.box(0,.75,.5,1.4,1,.1,`#111417`),e.box(0,.85,.56,1.2,.78,.02,`#62cfff`,{k:Q.light}))},tent(e,t){let{w:n,d:r,h:i}=t;for(let t of[-1,1]){let a=Math.atan2(i*.55,n/2),o=Math.hypot(i*.55,n/2);e.box(t*n/4,i*.725,0,o*1.06,.06,r,`#a89f8a`,{roll:-t*a,k:Q.cloth}),e.box(t*n/2,-.2,0,.06,i*.47+.2,r,`#978f7c`,{k:Q.cloth});for(let a of[-r/2,r/2])e.bar([t*n/2,i*.45,a],[t*(n/2+1),0,a*1.12],.025,`#4b4439`,Q.cloth)}e.box(0,-.2,-r/2,n,i*.5,.06,`#978f7c`,{k:Q.cloth}),e.box(-n*.32,-.2,r/2,n*.36,i*.55,.06,`#978f7c`,{k:Q.cloth}),e.box(n*.32,-.2,r/2,n*.36,i*.55,.06,`#978f7c`,{k:Q.cloth}),e.box(0,1.7,0,.2,.26,.2,`#ffc070`,{k:Q.light})},barrel(e,t,n){let r=n()<.4;e.tube(0,r?0:-.05,0,.36,.36,1.05,n()<.5?`#c79a1f`:`#4d6b63`,{k:Q.iron,roll:r?1.5:0,yaw:n()*6},14),e.tube(.75,-.05,.2,.36,.36,1.05,`#7a4a30`,{k:Q.iron},14)},pipe(e,t){e.tube(0,t.h*.5-t.d/2-.2,0,t.w/2,t.w/2,t.d,`#76695e`,{pitch:1.57,k:Q.iron},18);for(let n of[-.33,0,.33])e.tube(0,t.h*.5-.35,n*t.d,t.w*.56,t.w*.56,.3,sb,{pitch:1.57,k:Q.iron},18)},rock(e,t,n){let r=new eg(t.r??1,1),i=r.getAttribute(`position`),a=n()*50;for(let e=0;e<i.count;e++){let t=i.getX(e),n=i.getY(e),r=i.getZ(e),o=.78+.34*Math.sin(t*3.1+a)*Math.cos(r*2.7+a)+.16*Math.sin(n*5+a);i.setXYZ(e,t*o*1.15,n*o*.9,r*o)}r.computeVertexNormals(),e.add(r,0,(t.h??1)*.22,0,t.w===7?`#8fb0c2`:`#6d6a66`,{k:Q.stone})},tree(e,t,n){let r=t.h,i=n()<.2;if(e.tube(0,-.4,0,.17+r*.013,.03,r+.4,`#3b2f27`,{k:Q.planks},7),i){for(let t=0;t<9;t++){let t=r*(.3+n()*.6),i=n()*6.28,a=(r-t)*.35+.4;e.bar([0,t,0],[Math.sin(i)*a,t+a*.35,Math.cos(i)*a],.035,`#3b2f27`,Q.planks,4)}return}let a=Math.round(5+r*.75);for(let t=0;t<a;t++){let i=t/a,o=r*(.14+.86*i),s=new vp((1-i)*r*.24+.22,r*.17,11,1,!0),c=s.getAttribute(`position`);for(let e=0;e<c.count;e++)if(c.getY(e)<0){let t=.68+n()*.5;c.setXYZ(e,c.getX(e)*t,c.getY(e)-n()*r*.045,c.getZ(e)*t)}s.computeVertexNormals(),e.add(s,0,o,0,t%2?`#25342c`:`#2c3b30`,{yaw:n()*6,k:Q.stone})}},stump(e,t,n){if(t.h>2){e.tube(0,-.4,0,.26,.05,t.h,`#332b26`,{roll:(n()-.5)*.12,k:Q.planks},7);for(let r=0;r<6;r++){let r=n()*6.28,i=t.h*(.35+n()*.5),a=.5+n()*1.4;e.bar([0,i,0],[Math.sin(r)*a,i+a*.5,Math.cos(r)*a],.045,`#332b26`,Q.planks,4)}}else e.tube(0,-.3,0,.5,.4,t.h+.2,`#4a3a2e`,{k:Q.planks},9),e.tube(0,t.h-.12,0,.37,.37,.05,`#a98a66`,{},9)},pylon(e,t){let n=2.2;for(let r=0;r<6;r++){let i=r*t.h/6,a=(r+1)*t.h/6,o=n*(1-r/7),s=n*(1-(r+1)/7);for(let[t,n]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.bar([t*o,i,n*o],[t*s,a,n*s],.08,ob),e.bar([t*o,i,n*o],[-n*s,a,t*s],.045,ob)}for(let n of[.72,.88])e.box(0,t.h*n,0,9,.16,.16,ob,{k:Q.iron})},rocket(e,t){let n=t.h,r=t.r;e.turn([[r*.7,0],[r,1],[r,n*.62],[r*.8,n*.7],[r*.8,n*.84],[r*.45,n*.94],[.05,n]],0,3,0,`#c9c7bd`,{k:Q.concrete},28);for(let t=0;t<4;t++){let i=t*1.571+.4;e.tube(Math.sin(i)*r*1.45,2,Math.cos(i)*r*1.45,r*.5,r*.5,n*.42,`#b9b6aa`,{k:Q.concrete},16),e.add(new vp(r*.5,3,16),Math.sin(i)*r*1.45,3.5+n*.42,Math.cos(i)*r*1.45,`#8d4a32`,{k:Q.iron}),e.tube(Math.sin(i)*r*1.45,.6,Math.cos(i)*r*1.45,r*.55,r*.3,1.6,`#3a3634`,{k:Q.iron},14)}e.tube(0,n*.45,0,r*1.01,r*1.01,1.4,`#a8402c`,{},28);for(let t=0;t<60;t++){let i=t*2.4,a=3+t%20*n*.022;e.add(new eg(.7,0),Math.sin(i)*r*1.02,a,Math.cos(i)*r*1.02,`#33472c`,{k:Q.stone})}},gantry(e,t){for(let n=0;n<9;n++){let r=n*t.h/9,i=r+t.h/9;for(let[t,n]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.bar([t*4/2,r,n*4/2],[t*4/2,i,n*4/2],.2,sb),e.bar([t*4/2,r,n*4/2],[-n*4/2,i,t*4/2],.09,sb);e.box(0,i,0,4.6,.15,4.6,sb,{k:Q.iron}),n%3==2&&e.box(4,i,0,6.4,.3,1.6,ob,{k:Q.iron})}},lamp(e,t){e.tube(0,-.3,0,.09,.06,t.h,ob,{k:Q.iron},8),e.bar([0,t.h-.35,0],[1.1,t.h-.1,0],.05,ob),e.box(1.2,t.h-.2,0,.5,.12,.24,`#ffc98a`,{k:Q.light})},sled(e){pb(e)},fire(e,t,n){for(let t=0;t<9;t++){let n=t/9*6.28;e.add(new eg(.2,0),Math.sin(n)*.75,.05,Math.cos(n)*.75,`#55504a`,{k:Q.stone})}for(let t=0;t<5;t++){let t=n()*6.28;e.bar([Math.sin(t)*.6,.05,Math.cos(t)*.6],[-Math.sin(t)*.12,.5,-Math.cos(t)*.12],.06,`#2a1d15`,Q.planks)}e.tube(0,.02,0,.42,.2,.12,`#ff6a1c`,{k:Q.light},9)},wall(e,t,n){ub(e,0,0,t.w,t.d,t.h,`#7d7a73`,t.h>5?Q.windows:Q.planks,n,.25)},tier(e,t,n){let{w:r,d:i,h:a}=t,o=Math.max(r,i),s=Math.max(1,Math.round(o/2.6)),c=Math.max(2,Math.round(a/1.25));for(let t=0;t<c;t++){let l=1-t*.035;for(let u=0;u<s;u++){let d=(u+.5+(t%2?.12:-.12))*o/s-o/2,f=[`#4a4744`,`#54504b`,`#403e3c`][Math.floor(n()*3)];e.box(r>=i?d:(n()-.5)*.08,t*a/c-(t?0:.5),r>=i?(n()-.5)*.08:d,r>=i?o/s*.985:r*l,a/c+(t?-.03:.5),r>=i?i*l:o/s*.985,f,{k:Q.stone})}}},cage(e,t){let{w:n,d:r,h:i}=t;e.box(0,0,0,n,.14,r,ob,{k:Q.iron}),e.box(0,i,0,n*1.05,.14,r*1.05,sb,{k:Q.iron});for(let t=0;t<=9;t++){let a=t/9-.5;for(let o of[-1,1])e.bar([a*n,0,o*r/2],[a*n,i,o*r/2],.035,t%3?ob:sb),e.bar([o*n/2,0,a*r],[o*n/2,i,a*r],.035,t%4?ob:sb)}e.box(0,i*.42,r/2+.05,.4,.4,.1,`#c79a1f`,{k:Q.iron})},star(e,t,n){for(let r=0;r<22;r++){let i=r/22*6.283,a=t.r*(.94+n()*.1);e.box(Math.sin(i)*a,-.6,Math.cos(i)*a,1.5+n(),1.2+n()*1.5,1.1,`#3a3836`,{yaw:i,pitch:(n()-.5)*.3})}for(let r=0;r<6;r++){let i=r/6*6.283+.3;e.bar([Math.sin(i)*t.r,0,Math.cos(i)*t.r],[Math.sin(i)*t.r*.62,5.5+n()*3,Math.cos(i)*t.r*.62],.22,`#5b4a40`)}e.add(new eg(3.1,3),0,4.2,0,`#fff0c8`,{k:Q.light})},junk(e,t,n){let r=t.r,i=[`#23252a`,`#2b2d33`,`#3d5a6e`,`#8f8d86`,`#6e3f35`,`#4f5f3f`,`#a8974a`],a=[`#8f8d86`,`#b9b4a4`,`#5c7383`,`#7d3a2c`,`#c2a03e`];for(let o=0;o<40;o++){let o=n()*6.28,s=Math.sqrt(n())*r,c=t.h*Math.max(0,1-s/r)*(.35+n()*.65),l=Math.sin(o)*s,u=Math.cos(o)*s,d=.2+n()*.34,f=n(),p={yaw:n()*6,pitch:n()*1.6-.8,roll:n()-.5},m=i[Math.floor(n()*7)],h=a[Math.floor(n()*5)];if(f<.3){let t=new og(d,9,7),r=t.getAttribute(`position`),i=n()*9;for(let e=0;e<r.count;e++){let t=r.getX(e),n=r.getY(e),a=r.getZ(e),o=1+.16*Math.sin(t*19+i)*Math.sin(a*17+n*13+i);r.setXYZ(e,t*o*1.15,n*o*.72,a*o)}t.computeVertexNormals(),e.add(t,l,c,u,m,{k:Q.cloth,yaw:p.yaw}),e.add(new vp(d*.2,d*.4,6),l,c+d*.75,u,m,{k:Q.cloth})}else f<.42?e.box(l,c-d*.6,u,.62,1.35,.6,h,{k:Q.iron,...p}):f<.56?e.box(l,c,u,1.1+n()*.7,.05,.7+n()*.6,h,{k:Q.iron,...p}):f<.68?e.add(new sg(.36,.13,8,18),l,c,u,`#1c1b1b`,p):f<.8?e.add(new _p(.29,.29,.86,14),l,c,u,h,{k:Q.iron,...p}):f<.9?e.box(l,c-d/2,u,d*2,d*1.3,d*1.4,`#7d6748`,{...p}):e.bar([l,c,u],[l+n()*1.6-.8,c+.7+n(),u+n()*1.6-.8],.035,ob)}},cellar(e,t){e.box(0,-.4,-.6,t.w,1.5,t.d*.6,`#7b7468`);for(let n of[-1,1])e.box(n*t.w*.36,-.3,.6,.4,1,t.d*.6,`#7b7468`);e.box(0,.3,.7,t.w*.6,.14,t.d*.62,`#5fd48a`,{pitch:.42,k:Q.planks}),e.box(.7,.62,.9,.1,.1,.34,`#d8b860`,{pitch:.42,k:Q.iron}),e.box(0,1.1,.42,.34,.34,.12,`#8affb0`,{k:Q.light})},booth(e,t,n){let{w:r,d:i,h:a}=t;e.box(0,-.4,0,r,a*.45+.4,i,`#6f7a80`,{k:Q.iron});for(let[t,n]of[[-1,-1],[1,-1],[-1,1],[1,1]])e.box(t*r*.46,a*.4,n*i*.46,.14,a*.5,.14,ob,{k:Q.iron});e.box(0,a*.9,0,r*1.2,.2,i*1.2,`#4c5559`,{k:Q.iron});for(let t=0;t<4;t++)e.box(-r*.375+t*r*.25,a*.24,i/2+.03,r*.24,.24,.05,t%2?`#d8d5cb`:`#a5342a`);e.box(0,a*.98,0,.5,.22,.3,n()<.5?`#5a9cff`:`#ff5a4a`,{k:Q.light})},gate(e,t){for(let n of[-1,1])e.box(n*t.w/2,-.4,0,.5,t.h+1,.5,ab,{k:Q.planks}),e.box(n*t.w/2,t.h+.6,0,.4,.5,.4,`#ffc070`,{k:Q.light});e.box(0,t.h,0,t.w+1,.35,.4,ab,{k:Q.planks})}};function pb(e){for(let t of[-.5,.5]){e.box(t,.02,-.1,.09,.09,3,`#5a4734`,{k:Q.planks}),e.bar([t,.06,1.35],[t*.9,.55,1.85],.045,`#5a4734`,Q.planks);for(let n of[-1.2,-.2,.9])e.bar([t,.1,n],[t,.42,n],.04,ab,Q.planks)}e.box(0,.4,-.1,1.15,.07,2.7,`#77604a`,{k:Q.planks}),e.box(0,.47,.55,.95,.5,1.1,`#6d5b45`,{k:Q.cloth}),e.box(.06,.95,.4,.75,.28,.8,`#7d3d2c`,{yaw:.15,k:Q.cloth}),e.box(-.05,.47,-.55,.85,.34,.7,`#556052`,{yaw:-.1,k:Q.cloth});for(let t of[-.5,.5])e.bar([t,.42,-1.35],[t,1.35,-1.5],.035,ab,Q.planks);e.bar([-.5,1.35,-1.5],[.5,1.35,-1.5],.035,ab,Q.planks)}function mb(e){for(let t of[-.72,.78])e.add(new sg(.33,.1,8,18),0,.4,t,`#191716`,{yaw:1.57}),e.tube(0,.33,t,.1,.1,.16,ob,{roll:1.57,k:Q.iron},8);e.bar([0,.42,.78],[0,1.05,.45],.045,`#8b8f90`),e.bar([-.36,1.12,.36],[.36,1.12,.36],.03,`#2a2726`),e.box(0,.36,0,.32,.42,.55,`#3c3a38`,{k:Q.iron}),e.box(0,.76,.14,.3,.24,.5,`#7a2a1c`,{k:Q.iron}),e.box(0,.74,-.42,.28,.12,.6,`#1c1613`,{k:Q.cloth}),e.bar([.18,.36,.1],[.2,.42,-1],.05,`#9a8c7a`),e.box(0,.95,.58,.16,.16,.1,`#ffe0a8`,{k:Q.light});for(let t of[-1,1])e.bar([t*.12,.62,.9],[t*.3,.86,1.15],.03,`#c8bfa8`,Q.stone)}var hb={axe(e){e.bar([0,.02,-.12],[0,.02,.62],.018,`#6a4c33`,Q.planks),e.box(0,-.06,.55,.032,.14,.07,`#8f9496`,{k:Q.concrete}),e.box(0,-.16,.55,.014,.11,.15,`#c6cbcc`,{k:Q.concrete})},club(e){e.bar([0,0,-.1],[0,0,.7],.028,`#5a4a3c`,Q.planks);for(let t=0;t<6;t++){let n=t*1.05;e.bar([0,0,.42+t*.05],[Math.sin(n)*.1,Math.cos(n)*.1,.44+t*.05],.008,`#b0aca0`)}},spear(e){e.bar([0,0,-.7],[0,0,1],.018,`#5a4a3c`,Q.planks),e.add(new vp(.045,.3,5),0,0,1.12,`#b8bcbc`,{pitch:1.57,k:Q.concrete})},blade(e){e.bar([0,0,-.1],[0,0,.12],.02,`#2a2018`,Q.cloth),e.box(0,-.035,.52,.02,.09,.82,`#b3b7b8`,{k:Q.concrete}),e.box(0,-.06,.13,.1,.12,.03,`#6f5a33`,{k:Q.iron})},crossbow(e){e.box(0,-.03,.2,.05,.07,.6,`#5d4631`,{k:Q.planks}),e.bar([-.33,.02,.34],[0,.02,.48],.018,`#8b9092`),e.bar([.33,.02,.34],[0,.02,.48],.018,`#8b9092`),e.bar([-.33,.02,.34],[.33,.02,.34],.005,`#d8d2c0`,Q.cloth)},bow(e){for(let t of[-1,1])e.bar([0,0,.06],[0,t*.42,0],.016,`#6b4a2e`,Q.planks),e.bar([0,t*.42,0],[0,t*.62,-.13],.012,`#6b4a2e`,Q.planks);e.bar([0,.62,-.13],[0,-.62,-.13],.004,`#e6dfcc`,Q.cloth)}};function gb(e){e.add(new og(.24,16,12),0,0,0,`#2b2e33`,{k:Q.iron}),e.add(new og(.1,12,8),0,-.02,.18,`#ff2a1a`,{k:Q.light});for(let[t,n]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.bar([t*.14,.03,n*.14],[t*.52,.1,n*.52],.03,`#3a3e44`),e.tube(t*.52,.08,n*.52,.05,.05,.12,`#1d1f22`,{k:Q.iron},8),e.bar([t*.1,-.15,n*.1],[t*.2,-.36,n*.2],.014,`#50555c`)}var _b={coat:`#7d6a4f`,dark:`#2f2a28`,legs:`#4a453f`,head:`hood`,fur:`#b9ab93`,mask:`goggles`,accent:`#2f7480`,pack:`#59614a`,long:!0},vb={ysolt:{coat:`#3c3a3b`,dark:`#221e1c`,legs:`#37342f`,head:`hair`,hair:`#5a4632`,mask:`scarf`,accent:`#4e5a63`,skin:`#c08d6f`,long:!0},odd:{coat:`#2c2e31`,dark:`#c9b98f`,legs:`#33343a`,head:`helmet`,pads:`#d8d5cb`,beard:`#e2ded6`,skin:`#c59274`,pack:`#6b4b2f`,bulk:1.12},maren:{coat:`#2b3140`,dark:`#1d2028`,legs:`#2f3340`,head:`hair`,hair:`#77736e`,skin:`#c99c80`,accent:`#a5803c`,pack:`#d9d4c6`,long:!0},pim:{coat:`#cfc8b8`,dark:`#6a5a48`,legs:`#8f8c84`,head:`wool`,accent:`#3f7f8c`,skin:`#c48f72`,pack:`#8a5a34`}},yb=t=>{let n=e(t*51+3);return{coat:i(n,[`#2a2422`,`#3b2e27`,`#33302f`,`#4a3528`,`#252a2c`]),dark:`#161413`,legs:i(n,[`#3a3733`,`#2c2b2b`,`#4d4438`]),head:i(n,[`spikes`,`spikes`,`bald`,`hood`,`cap`]),accent:i(n,[`#c1272d`,`#3f9c4a`,`#d97b1c`,`#3a7fc1`,`#d8d2c4`]),mask:i(n,[`gas`,`scarf`,`goggles`,void 0,`gas`]),pads:i(n,[`#5d5f60`,`#6e4430`,void 0]),skin:i(n,[`#a9765a`,`#c08d6f`,`#8a5f48`]),bulk:1+n()*.16,long:n()<.3}};function bb(e,t=0){if(e===`me`)return new eb(E6(`me`,()=>tb(_b)));if(vb[e])return new eb(E6(e,()=>tb(vb[e])));if(e===`captain`)return new eb(E6(`captain`,()=>tb({coat:`#5a2320`,dark:`#1a1514`,legs:`#2c2826`,head:`spikes`,accent:`#e9e2d0`,mask:`scarf`,pads:`#7a7d7e`,fur:`#3b2f28`,bulk:1.15,long:!0})),1.08);if(e===`warden`)return new eb(E6(`warden`,()=>tb({coat:`#28405e`,dark:`#15191f`,legs:`#2a2f36`,head:`helmet`,pads:`#c4c7c6`,mask:`gas`,accent:`#d8d5cb`,skin:`#9a8a80`,bulk:1.12,long:!1})),1.04);if(e===`watcher`)return new eb(E6(`watcher`,()=>tb({coat:`#8f8a80`,dark:`#77736b`,legs:`#858077`,head:`cap`,skin:`#a09a8e`,hair:`#454240`,bulk:1.25,long:!0,pads:`#99948a`})),1.42);if(e===`gran`)return new eb(E6(`gran`,()=>tb({coat:`#a5423a`,dark:`#4b3a34`,legs:`#3f4a5c`,head:`hair`,hair:`#6b4a2c`,skin:`#c99c80`,long:!1})),.76);if(e===`child`){let e=t%3;return new eb(E6(`child${e}`,()=>tb({coat:[`#d6a13a`,`#4a7f8c`,`#7a9a58`][e],dark:`#3a332f`,legs:[`#4d5a6b`,`#5a4a40`,`#44484c`][e],head:[`wool`,`hair`,`cap`][e],hair:`#2b1d14`,accent:`#c7543c`,skin:[`#c08d6f`,`#8a5f48`,`#c99c80`][e],long:!1})),.6+e*.05)}if(e===`brute`)return new eb(E6(`brute`,()=>tb({coat:`#4f4a3d`,dark:`#2b2622`,legs:`#474137`,head:`bald`,skin:`#94786a`,bulk:1.38,monster:!0,long:!1})),1.42);if(e===`kin`||e===`wolf`||e===`reindeer`||e===`mammoth`)return new eb(E6(e,()=>rb(nb[e])),e===`wolf`?.95+t%5*.05:1);if(e===`helper`){let e=t%3;return new eb(E6(`helper${e}`,()=>tb({coat:[`#6d5b45`,`#7a7468`,`#4e5a4e`][e],dark:`#2c2724`,legs:`#48433c`,head:[`hood`,`wool`,`cap`][e],accent:[`#a23a22`,`#c78a3c`,`#3f7f8c`][e],fur:e===0?`#b9ab93`:void 0,mask:`scarf`})))}let n=t%6;return new eb(E6(`bandit${n}`,()=>tb(yb(n))))}var xb,Sb=e=>{xb=e},Cb=()=>xb;function wb(e,t,n=`R`){let r=new ib;hb[t](r);let i=new ud(r.geo(),xb);return i.castShadow=!0,i.position.set(0,-.05,.03),i.rotation.x=.15,e.b[`hand`+n].add(i),i}function Tb(e,t){e.b[t].scale.setScalar(.001)}function Eb(t,n){let r=new ib,a=e(n);t===`head`?(r.add(new og(.115,12,10),0,0,0,`#a9765a`,{k:5}),r.add(new og(.12,12,8,0,6.3,0,1.4),0,.01,-.01,i(a,[`#c1272d`,`#2b1d14`,`#161413`]),{k:5}),r.add(new og(.06,8,6),0,-.1,0,`#5a0a06`,{k:5})):(r.bar([0,.25,0],[0,0,0],.065,`#3b2e27`,5,8),r.bar([0,0,0],[.03,-.25,.06],.05,`#3b2e27`,5,8),r.add(new og(.05,8,6),.03,-.3,.07,`#a9765a`,{k:5}),r.add(new og(.066,8,6),0,.26,0,`#5a0a06`,{k:5}));let o=new ud(r.geo(),xb);return o.castShadow=!0,o}var e8={food:`#ffb14a`,parts:`#6fc7ff`,medicine:`#ff6f8a`,bolts:`#e8e2c8`},t8=(e,t,n,r)=>{let i=new G(t,n,r).project(e.camera);return{x:(i.x+1)/2*innerWidth,y:(1-i.y)/2*innerHeight,on:i.z<1&&Math.abs(i.x)<1.1&&Math.abs(i.y)<1.1}},n8=(e,t=!0)=>{let n=new ud(e.geo(),Cb());return n.castShadow=t,n.receiveShadow=!0,n};function r8(e){let t=new us,n=new ib;if(e===`food`)n.add(new og(.28,10,8),0,.2,0,`#a58a5c`,{k:5}),n.add(new og(.2,8,6),.3,.14,.1,`#8f774c`,{k:5});else if(e===`parts`)n.box(0,0,0,.6,.3,.4,`#4f6a78`,{k:3}),n.tube(.1,.3,0,.12,.12,.12,`#b0a070`,{k:3});else if(e===`medicine`)n.box(0,0,0,.5,.32,.36,`#e4e0d6`),n.box(0,.32,0,.26,.012,.08,`#c1272d`),n.box(0,.32,0,.08,.013,.26,`#c1272d`);else{n.box(0,0,0,.24,.16,.6,`#5a4634`,{k:2});for(let e=0;e<4;e++)n.bar([-.08+e*.05,.18,-.2],[-.08+e*.05,.2,.42],.012,`#d6d0be`)}t.add(n8(n));let r=C6(e8[e],1.5,.55);return r.position.y=.35,t.add(r),t}function i8(e){let t=new us,n=new ib,r=Math.min(e,14);for(let e=0;e<r;e++){let r=e%2?1:-1,i=1-Math.floor(e/2)*.36,a=1.18+e%3*.05;n.bar([r*.5,.45,i],[r*.6,a+.22,i],.013,`#3c2f25`,2,4),n.tube(r*.66,a,i,.055,.05,.13,`#ffb45e`,{k:4},7),n.tube(r*.66,a+.13,i,.065,.02,.05,`#2a2624`,{k:3},7);let o=C6(`#ff9a3c`,.75,.5);o.position.set(r*.66,a+.06,i),t.add(o)}return r&&t.add(n8(n,!1)),t}function a8(t,n,r,i,a){let o=[],s=[],c=e(t),l=[c()*9,c()*9,c()*9];for(let e=0;e<=5;e++)for(let t=0;t<=120;t++){let a=t/120*6.2832,s=e/5,c=n+(r-n)*s,u=i*s**1.3*(.45+.3*Math.sin(a*3+l[0])+.22*Math.sin(a*7+l[1])+.16*Math.sin(a*17+l[2]+e)+.08*Math.sin(a*41+e*2));o.push(Math.sin(a)*c,Math.max(-3,u)-1.5,Math.cos(a)*c)}for(let e=0;e<5;e++)for(let t=0;t<120;t++){let n=e*121+t;s.push(n,n+1,n+120+1,n+1,n+120+2,n+120+1)}let u=new ml;u.setAttribute(`position`,new Y(o,3)),u.setIndex(s),u.computeVertexNormals();let d=new ud(u,a);return d.frustumCulled=!1,d}function o8(t,n,r,i,a){innerWidth*innerHeight<42e4&&(a*=.55);let o=e(t+90),s=[],c=[];for(let e=0;e<11;e++){let e=o()*6.28,t=.25+o()*.42,n=.1+o()*.24,r=.011,i=(o()-.5)*.2,a=(o()-.5)*.2,l=Math.cos(e),u=Math.sin(e);s.push(i-u*r,0,a+l*r,i+u*r,0,a-l*r,i+l*n,t,a+u*n);for(let e=0;e<3;e++)c.push(0,1,0)}let l=new ml;l.setAttribute(`position`,new Y(s,3)),l.setAttribute(`normal`,new Y(c,3));let u=new q,d=new fa,f=new G(0,1,0),p=new G,m=new G,h=[],g=(e,t,a,s,c)=>{let l=new uf(e,t,a),h=0;for(let e=0;e<a&&h<a;e++){let e=o()*6.28,t=Math.sqrt(o())*n,g=Math.sin(e)*t,_=Math.cos(e)*t;for(let e=0;e<s&&h<a;e++){let e=g+(o()-.5)*s*.42,t=_+(o()-.5)*s*.42;i(e,t)||(u.compose(p.set(e,r(e,t)-.02,t),d.setFromAxisAngle(f,o()*6),m.setScalar(c())),l.setMatrixAt(h++,u))}}return l.count=h,l.receiveShadow=!0,l.frustumCulled=!1,l};h.push(g(l,g6(new vg({color:`#8f7a52`,side:2,roughness:1}),`grass`,{vhead:`uniform float uTime;`,vert:`transformed.x += sin(uTime * 1.7 + instanceMatrix[3][0] * .5) * .1 * position.y;`,colour:`diffuseColor.rgb *= .55 + .7 * n2(vW.xz * .6);`}),Math.round(2600*a)+10,9,()=>.6+o()*.9));let _=new eg(.16,0);return h.push(g(_,g6(new vg({color:`#77716a`,roughness:1,flatShading:!1}),`pebble`,{head:`uniform float uSnow;`,colour:`diffuseColor.rgb = mix(diffuseColor.rgb * (.6 + .6 * n2(vW.xz * 9.)), vec3(.8, .85, .93), smoothstep(.45, .8, normalize(vWN).y) * step(.3, uSnow));`}),900,5,()=>.3+o()*o()*1.9)),h}var s8=(t,n)=>{let r=function(t){let n=new ib;return fb[t.k](n,t,e(t.seed+11)),n.geo()}(t);return r.applyMatrix4(new q().makeRotationY(t.yaw).setPosition(t.x,n,t.z)),r},c8=class{s;g;yaw;focus=new G;lift=0;hands=9;dolls=[];sacks;marks=[];gibs=[];bolts=[];fires=[];far=5.4;px=0;pz=0;beam;beamMat;h;big;bigAt={x:0,z:0};blossom;water;ring;heart;aims=[];kids=[];dream;still;constructor(e,t,n){this.s=e,this.g=t;let r=t.site;this.yaw=r.spawn.yaw,this.blossom=!!n.blossom,this.dream=r.id===`day`,e.open(r.sky,{snow:r.snow,R:r.R+18,lit:n.lit?.4:.015}),Sb(_6()),this.h=(e,t)=>y(r,e,t),e.floor=this.h;let i=new ng(250,250,170,170).rotateX(-Math.PI/2),a=i.getAttribute(`position`);for(let e=0;e<a.count;e++){let t=a.getX(e),n=a.getZ(e),r=.42+.58*(Math.max(Math.abs(t),Math.abs(n))/125)**1.2;t*=r,n*=r,a.setXYZ(e,t,this.h(t,n),n)}i.computeVertexNormals(),e.scene.add(...o8(r.seed,r.R+6,this.h,(e,t)=>r.props.some(n=>!n.soft&&u(n,e,t,.1)),r.id===`day`||r.id===`isle`?.05:[`plant`,`ships`,`tomb`,`star`,`delta`].includes(r.id)?.25:1));let o=r.sky===`sick`,s=new J(o?`#6d6240`:r.id===`valley`?`#4b4340`:`#6f6c69`),c=new J(o?`#5b4d2c`:r.id===`valley`?`#3d4a2b`:r.id===`ships`?`#6b5c4c`:r.id===`isle`?`#4a4650`:r.id===`day`?`#4c4a49`:`#4f4438`),l=new ud(i,y6(r.R+18,s,c));l.receiveShadow=!0,e.scene.add(l);let d=y6(0,s,c);e.scene.add(a8(r.seed,130,380,30,d),a8(r.seed+5,360,980,105,d));let f=new ud(r6(r.props.map(e=>s8(e,this.h(e.x,e.z)))),Cb());f.castShadow=f.receiveShadow=!0,e.scene.add(f);for(let t of r.props){let r=this.h(t.x,t.z),i=(n,i,a,o=1)=>{let s=C6(n,i,o);return s.position.set(t.x,r+a,t.z),e.scene.add(s),s};if(t.k===`fire`&&(this.fires.push({x:t.x,y:r,z:t.z,g:i(`#ff7a2a`,5,.7,.9)}),e.stain(t.x,t.z,1.8,`burn`)),t.k===`lamp`&&i(`#ffb566`,3,t.h-.2,.7),t.k===`cellar`&&i(`#6dffa0`,5,1,.9),t.k===`dome`&&i(`#7dff6a`,15,t.h*.6,.5),t.k===`sled`){let a=i8(n.lanterns);a.position.set(t.x,r,t.z),a.rotation.y=t.yaw,e.scene.add(a),i(`#ffb15e`,3.2,1.2,.5),this.deer(t,r)}}for(let t of r.hot){let n=new ud(new gp(t.r,40).rotateX(-Math.PI/2),new yu({color:`#8dff4a`,transparent:!0,opacity:.12,depthWrite:!1,blending:2})),r=n.geometry.getAttribute(`position`);for(let e=0;e<r.count;e++)r.setY(e,this.h(t.x+r.getX(e),t.z+r.getZ(e))+.09);n.position.set(t.x,0,t.z),e.scene.add(n)}this.sacks=t.caches.map(t=>{let n=r8(t.good);return n.position.set(t.x,this.h(t.x,t.z),t.z),n.rotation.y=t.x,e.scene.add(n),n});for(let n of t.marks){let t=C6(n.deed.endsWith(`open`)||n.deed.startsWith(`robbed`)||n.deed.endsWith(`stripped`)?`#ff5a4a`:`#7fd0ff`,3.4,.6);t.position.set(n.x,this.h(n.x,n.z)+1.4,n.z-1),e.scene.add(t),this.marks.push(t)}if(r.tide){let t=new ud(new ng(420,420,60,60).rotateX(-Math.PI/2),g6(new vg({color:`#7f8f22`,emissive:`#3a4a08`,roughness:.62,metalness:0,transparent:!0,opacity:.86}),`tide`,{vhead:`uniform float uTime;`,vert:`transformed.y += sin(position.x * .5 + uTime * 1.3) * .05 + sin(position.z * .7 - uTime) * .05;`}));e.scene.add(t),this.water=t}for(let t of r.firm??[]){let n=new ud(new rg(t.r-.16,t.r+.02,48).rotateX(-Math.PI/2),new yu({color:r.tide?`#d8e6a0`:`#c9a56a`,transparent:!0,opacity:.4,depthWrite:!1})),i=n.geometry.getAttribute(`position`);for(let e=0;e<i.count;e++)i.setY(e,this.h(t.x+i.getX(e),t.z+i.getZ(e))+.07);n.position.set(t.x,0,t.z),e.scene.add(n)}if(r.star){let t=new ud(new sg(1,.035,8,90).rotateX(Math.PI/2),new yu({color:`#ffe2a0`,transparent:!0,opacity:.85,blending:2,depthWrite:!1}));t.frustumCulled=!1,e.scene.add(t),this.ring=t;let n=C6(`#ffd08a`,26,.9);n.position.set(r.star.x,this.h(r.star.x,r.star.z)+4.2,r.star.z),e.scene.add(n),this.heart=n}this.dream&&r.marks.forEach((t,n)=>{let r=bb(`child`,n);r.root.position.set(t.x,this.h(t.x,t.z),t.z),r.root.rotation.y=n*2,e.scene.add(r.root),this.kids.push({b:r,x:t.x,z:t.z,v:0,phase:0})}),this.beam=new hp(.02,.02,1).translate(0,0,.5),this.beamMat=new yu({color:`#ff3a26`,transparent:!0,opacity:.6,blending:2,depthWrite:!1}),this.px=t.me.x,this.pz=t.me.z,this.update(0)}herd=[];deer(e,t){for(let n of[-.5,.5]){let r=bb(`reindeer`),i=Math.cos(e.yaw),a=Math.sin(e.yaw),o=4.1;r.root.position.set(e.x+a*o+i*n*1.3,t,e.z+i*o-a*n*1.3),r.root.position.y=this.h(r.root.position.x,r.root.position.z),r.root.rotation.y=e.yaw+n*.2,this.herd.push(r),this.s.scene.add(r.root)}}doll(e){let t=e.k===`wolf`||e.k===`kin`||e.k===`mammoth`?`four`:e.k===`drone`?`drone`:`man`,n=bb(e.k===`me`?this.dream?`gran`:`me`:e.k===`pal`?this.g.palSpec.id:e.k===`raider`||e.k===`archer`?`bandit`:e.k,e.id),r=C6(`#ff4a2a`,.9,1.4);r.visible=!1,this.s.scene.add(r);let i=this.dream||e.k===`watcher`?`none`:e.k===`archer`||e.k===`warden`||e.k===`pal`&&this.g.palSpec.skill===`hunter`?`bow`:`one`,a={a:e,body:n,kind:t,step:0,cut:!1,wound:0,warn:r,armed:i};if(t===`drone`){a.mesh=new us;let e=new ib;gb(e),a.mesh.add(n8(e));for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let n=new ud(new gp(.3,14).rotateX(-Math.PI/2),new yu({color:`#9fb0bd`,transparent:!0,opacity:.18,side:2,depthWrite:!1}));n.position.set(e*.52,.2,t*.52),a.mesh.add(n)}let t=C6(`#ff2a1a`,.7,1);t.position.set(0,-.02,.26),a.mesh.add(t),this.s.scene.add(a.mesh)}else this.s.scene.add(n.root);if(t===`man`&&i!==`none`){if(e.k===`me`){wb(n,`axe`);let e=wb(n,`crossbow`,`L`);n.b.chest.add(e),e.position.set(.05,.05,-.34),e.rotation.set(1.57,0,.7)}else if(e.k===`pal`){let e=this.g.palSpec.skill;e===`hunter`?wb(n,`bow`,`R`):wb(n,e===`driver`?`spear`:e===`engineer`?`club`:`blade`)}else e.k===`archer`||e.k===`warden`?wb(n,`crossbow`):e.k!==`brute`&&wb(n,e.k===`captain`?`blade`:[`club`,`spear`,`blade`][e.id%3])}return(e.k===`archer`||e.k===`warden`||e.k===`drone`)&&(a.line=new ud(this.beam,this.beamMat),a.line.visible=!1,this.s.scene.add(a.line)),a}look(e,t){this.yaw-=e,this.lift=Math.max(-.35,Math.min(.7,this.lift+t)),this.hands=0}at(e,t,n){return t8(this.s,e,this.h(e,n)+t,n)}happen(e){let t=this.s,n=this.h(e.x,e.z),r=e=>this.dolls.find(t=>Math.hypot(t.a.x-e.x,t.a.z-e.z)<.4);if(e.t===`blood`){t.blood(e.x,n+(e.y??1.2),e.z,e.yaw??0,e.n??1);let i=r(e);i&&(i.wound=Math.min(1,i.wound+.24*(e.n??1)));let a=this.dolls[0];e.who!==`me`&&a&&Math.hypot(e.x-a.a.x,e.z-a.a.z)<2.6&&(a.wound=Math.min(.85,a.wound+.04)),t.shake=Math.max(t.shake,e.who===`me`?1.3:.5*(e.n??1))}if(e.t===`spark`&&(t.sparks(e.x,n+1.6,e.z),t.shake=.4),e.t===`kill`&&(t.shake=Math.max(t.shake,.9),e.who===`drone`?(t.sparks(e.x,n+1.6,e.z,40),t.stain(e.x,e.z,.9,`burn`)):t.stain(e.x+Math.sin(e.yaw??0)*.8,e.z+Math.cos(e.yaw??0)*.8,e.who===`mammoth`?3:.95,`blood`)),e.t===`slam`&&(t.puff(e.x,n+.2,e.z,26,.7,[.55,.55,.55],5),t.shake=2.2),e.t===`strike`){t.puff(e.x,n+.6,e.z,26,1.1,[2.2,1.2,.5],7),t.puff(e.x,n+1.5,e.z,16,1.6,[.2,.18,.17],4),t.sparks(e.x,n+.5,e.z,26),t.stain(e.x,e.z,3.6,`burn`);let r=Math.hypot(e.x-this.g.me.x,e.z-this.g.me.z);t.shake=Math.max(t.shake,3-r*.07)}e.t===`beat`&&(t.shake=Math.max(t.shake,1.2)),e.t===`zap`&&t.sparks(e.x,n+1.4,e.z,5),e.t===`roll`&&t.puff(e.x,n+.1,e.z,7,.35),e.t===`got`&&t.puff(e.x,n+.4,e.z,8,.14,[2.4,1.8,.9]),e.t===`deed`&&(t.shake=2.5),e.t===`thud`&&t.sparks(e.x,n+1.3,e.z,4),e.t===`wave`&&e.n===4&&this.blossom&&(this.big=bb(`mammoth`),this.bigAt={x:e.x*1.1+6,z:e.z*1.1},t.scene.add(this.big.root))}update(e){let{g:t,s:n}=this,i=t.me,a=p6.uTime.value;for(let e of[i,...t.pal?[t.pal]:[],...t.foes,...t.kin])!this.dolls.some(t=>t.a===e)&&e.x<800&&this.dolls.push(this.doll(e));for(let o of this.dolls){let s=o.a,c=this.h(s.x,s.z);if(s.x>800){o.body.root.visible=!1,o.mesh&&(o.mesh.visible=!1),o.warn.visible=!1,o.line&&(o.line.visible=!1);continue}if(o.kind===`drone`){let e=o.mesh,t=s.st===`dead`,r=t?Math.max(.2,1.7-s.t*s.t*6):1.7+Math.sin(a*2.3+s.id)*.12;e.position.set(s.x,c+r,s.z),e.rotation.set(t?.9:s.v*.05,s.yaw,t?.7:Math.sin(a*1.4+s.id)*.06),t&&Math.random()<.06&&n.puff(s.x,c+.4,s.z,1,.5,[.08,.08,.09])}else{let l=o.body.root,u=s.st===`still`;if(l.position.set(s.x,c-(s===i?Math.min(1.1,t.sink)*.62:0),s.z),u)continue;if(e>0?l.rotation.y+=r(l.rotation.y,s.yaw)*(1-Math.exp(-18*e)):l.rotation.y=s.yaw,o.body.gore.value=n.tame?0:o.wound,o.kind===`man`?d6(o.body,{v:s.v,phase:s.phase,st:s.st,t:s.t,combo:s.combo,time:a,id:s.id,load:s===i?t.load:0,arm:o.armed,heavy:s.k===`brute`,wind:s.k===`brute`?.85:s.k===`archer`?.95:.55},e):f6(o.body,{v:s.v,phase:s.phase,st:s.st,t:s.t,time:a,id:s.id,stride:s.k===`wolf`||s.k===`kin`?2.6:1.15,big:s.k===`mammoth`},e),s.phase-o.step>(s.k===`mammoth`?1.2:.62)&&s.st!==`dead`){o.step=s.phase;let e=Math.floor(s.phase/.62)%2?.12:-.12;n.stain(s.x+Math.cos(s.yaw)*e,s.z-Math.sin(s.yaw)*e,s.k===`mammoth`?.42:s.k===`brute`?.2:.13,`foot`,s.yaw,1.5),s.v>4&&l8(t)>.4&&n.puff(s.x,c+.05,s.z,1,.22)}if(s.lost&&!o.cut&&!n.tame){o.cut=!0,Tb(o.body,s.lost);let e=Eb(s.lost,s.id);e.position.set(s.x,c+(s.lost===`head`?1.65:1.35),s.z),n.scene.add(e),this.gibs.push({m:e,v:new G(Math.sin(s.from)*3+(Math.random()-.5)*2,3.6+Math.random()*1.6,Math.cos(s.from)*3+(Math.random()-.5)*2),w:6+Math.random()*8,rest:!1})}if(o.cut&&s.t<1.6&&s.lost&&Math.random()<.5){let e=new G;o.body.b[s.lost].getWorldPosition(e),n.blood(e.x,e.y,e.z,s.yaw+(Math.random()-.5)*3,.35)}s.st===`down`&&Math.random()<.02&&n.stain(s.x+Math.random()-.5,s.z+Math.random()-.5,.4,`blood`)}let l=s.st===`wind`&&s.st!==void 0;if(o.warn.visible=l,l&&(o.warn.position.set(s.x,c+(s.k===`wolf`||s.k===`kin`?1:s.k===`mammoth`?4.4:s.k===`drone`?2.2:s.k===`brute`?2.9:2.15),s.z),o.warn.scale.setScalar(.5+s.t*1.3)),o.line){let e=l;o.line.visible=e,e&&(o.line.position.set(s.x,c+1.4,s.z),o.line.rotation.y=s.yaw,o.line.scale.set(1+s.t*2,1+s.t*2,18))}}if(this.herd.forEach((t,n)=>f6(t,{v:0,phase:0,st:`free`,t:0,time:a,id:n*3+1,stride:1.6},e)),this.big){let n=t.foes.filter(l.live)[0],i=n?.x??0,o=n?.z??14,s=this.bigAt,c=Math.hypot(i-s.x,o-s.z);c>3?(s.x+=(i-s.x)/c*5*e,s.z+=(o-s.z)/c*5*e):n&&t.wound(n,240,Math.atan2(i-s.x,o-s.z),!0,`pal`),this.big.root.position.set(s.x,this.h(s.x,s.z),s.z),this.big.root.rotation.y+=r(this.big.root.rotation.y,Math.atan2(i-s.x,o-s.z))*.08,f6(this.big,{v:c>3?5:0,phase:a*5,st:`free`,t:0,time:a,id:3,stride:1.15,big:!0},e)}for(let t of this.gibs)if(!t.rest){t.v.y-=11*e,t.m.position.addScaledVector(t.v,e),t.m.rotation.x+=t.w*e,t.m.rotation.z+=t.w*.6*e;let r=this.h(t.m.position.x,t.m.position.z)+.1;t.m.position.y<r&&(t.m.position.y=r,t.v.y*=-.35,t.v.x*=.5,t.v.z*=.5,t.w*=.4,n.stain(t.m.position.x,t.m.position.z,.3,`blood`),Math.abs(t.v.y)<.6&&(t.rest=!0))}for(;this.bolts.length<t.shots.length;){let e=new ib;e.bar([0,0,-.35],[0,0,.35],.014,`#e8dcc0`,2,5);let t=n8(e);n.scene.add(t),this.bolts.push(t)}if(this.bolts.forEach((e,n)=>{let r=t.shots[n];e.visible=!!r,r&&(e.position.set(r.x,this.h(r.x,r.z)+r.y,r.z),e.rotation.y=Math.atan2(r.vx,r.vz))}),t.caches.forEach((e,t)=>{this.sacks[t].visible=!e.done,this.sacks[t].scale.setScalar(1+(e.got>0?Math.sin(a*20)*.03:0))}),t.marks.forEach((e,t)=>{this.marks[t].visible=!e.done&&!e.shut,this.marks[t].scale.setScalar(3+Math.sin(a*3)*.4+e.got*2)}),this.water&&(this.water.position.set(0,-1.7+t.tide*2.25,0),this.water.visible=t.tide>.02),this.ring){let e=t.site.star,n=t.beat,r=n.r>0&&!t.calm;this.ring.visible=r,r&&(this.ring.position.set(e.x,this.h(i.x,i.z)+1.1,e.z),this.ring.scale.set(n.r,9,n.r),this.ring.material.opacity=Math.max(0,.95-n.r/40));let o=t.deeds.includes(`star-out`),s=Math.max(0,1-Math.max(0,n.next-t.t)/1.6);this.heart.visible=!o,this.heart.scale.setScalar(t.calm?26:22+Math.sin(a*5)*1.5+s*s*26)}if(t.site.rain){for(;this.aims.length<t.strikes.length;){let e=new ud(new rg(.86,1,40).rotateX(-Math.PI/2),new yu({color:`#ff7a3a`,transparent:!0,opacity:.9,blending:2,depthWrite:!1,side:2})),t=new ud(new _p(.16,.03,26,7,1,!0).translate(0,13,0),new yu({color:`#ffd9a0`,transparent:!0,opacity:.8,blending:2,depthWrite:!1}));n.scene.add(e,t),this.aims.push({m:e,l:t})}this.aims.forEach((e,n)=>{let r=t.strikes[n];if(e.m.visible=e.l.visible=!!r,!r)return;let i=Math.max(0,r.at-t.t)/1.6,a=this.h(r.x,r.z);e.m.position.set(r.x,a+.14,r.z),e.m.scale.setScalar(4.3*(.35+.65*(1-i))),e.m.material.opacity=.35+.65*(1-i),e.l.position.set(r.x+i*26,a+i*70,r.z-i*16),e.l.rotation.z=-.35})}if(this.kids.length){let n=i.x,o=i.z;this.kids.forEach((i,s)=>{if(t.marks[s].done){let t=Math.hypot(n-i.x,o-i.z),a=t>1.1?Math.min(6.4,(t-1.1)*5):0;a&&(i.x+=(n-i.x)/t*a*e,i.z+=(o-i.z)/t*a*e,i.b.root.rotation.y+=r(i.b.root.rotation.y,Math.atan2(n-i.x,o-i.z))*Math.min(1,e*12)),i.v=a,i.phase+=a*e*1.4,n=i.x,o=i.z}i.b.root.position.set(i.x,this.h(i.x,i.z),i.z),d6(i.b,{v:i.v,phase:i.phase,st:`free`,t:0,time:a,id:s+3,arm:`none`},e)})}let o=this.fires[0];for(let e of this.fires)Math.random()<.5&&n.bit({x:e.x+(Math.random()-.5)*.5,y:e.y+.3,z:e.z+(Math.random()-.5)*.5,vy:1.6+Math.random()*1.4,vx:(Math.random()-.5)*.4,vz:(Math.random()-.5)*.4,life:.6,max:.6,size:.1+Math.random()*.13,r:4,g:1.3,b:.25,fall:0}),e.g.scale.setScalar(4.6+Math.sin(a*13+e.x)*.4),Math.hypot(e.x-i.x,e.z-i.z)<Math.hypot(o.x-i.x,o.z-i.z)&&(o=e);let s=[`night`,`fire`,`sick`,`dusk`].includes(t.site.sky);if(t.site.star&&!t.deeds.includes(`star-out`)){let e=t.site.star,r=t.calm?.4:Math.max(0,1-Math.max(0,t.beat.next-t.t)/1.6);n.lamp.position.set(e.x,this.h(e.x,e.z)+5,e.z),n.lamp.distance=90,n.lamp.intensity=900+2600*r*r}else if(o&&Math.hypot(o.x-i.x,o.z-i.z)<(t.site.id===`tomb`?7:24))n.lamp.position.set(o.x,o.y+1.3,o.z),n.lamp.intensity=34+Math.sin(a*11)*4,n.lamp.distance=20;else if(s){let e=t.site.id===`tomb`?1.9:0;n.lamp.position.set(i.x-Math.sin(this.yaw)*e,this.h(i.x,i.z)+2.6,e?i.z-Math.cos(this.yaw)*e:i.z+.6),n.lamp.intensity=t.site.id===`tomb`?46:5,n.lamp.distance=t.site.id===`tomb`?30:13}else n.lamp.intensity=0;n.storm(t.stand?0:Math.max(0,1-t.left/45)),this.camera(e)}camera(e){if(this.still){let{x:e,z:t}=this.still,n=this.s.camera.aspect>1,r=.5+Math.sin(p6.uTime.value*.04)*.3,i=n?8.5:10.5,a=e+Math.sin(r)*i,o=t+Math.cos(r)*i,s=this.h(e,t);this.s.camera.position.set(a,Math.max(s+1.7,this.h(a,o)+1),o);let c=n?3:0;this.s.camera.lookAt(e-Math.cos(r)*c,s+(n?1.3:3),t+Math.sin(r)*c),this.focus.set(e,s,t);return}let{g:t,s:n}=this,i=t.me,a=n.camera.aspect<1;this.hands+=e;let o=t.me.v>1.5;if(this.hands>1.6&&o&&i.st===`free`){let t=r(this.yaw,i.yaw);Math.abs(t)<2.3&&(this.yaw+=t*(1-Math.exp(-e*1.15)))}let s=e?1-Math.exp(-e*9):1;this.px+=(i.x-this.px)*s,this.pz+=(i.z-this.pz)*s;let c=(a?6.6:5.6)+(t.danger?1.2:0)+this.lift*2,l=this.h(this.px,this.pz),d=a?0:.7,f=Math.cos(this.yaw),p=Math.sin(this.yaw),m=2.35+this.lift*4,h=e=>d*Math.min(1,e/1.6);for(let e=.4;e<c;e+=.3){let n=this.px-p*e-f*h(e),r=this.pz-f*e+p*h(e);if(t.site.props.some(e=>!e.soft&&e.h>1.9&&!(e.r&&e.r<.6)&&u(e,n,r,.35))){c=Math.max(.7,e-.3);break}}this.far+=(c-this.far)*(e?1-Math.exp(-e*(c<this.far?14:3)):1);let g=h(this.far),_=this.px-p*this.far-f*g,v=this.pz-f*this.far+p*g,y=Math.max(l+m*(.55+.45*Math.min(1,this.far/5))+Math.max(0,3-this.far)*.75,this.h(_,v)+.6);n.camera.position.set(_,y,v),n.camera.lookAt(this.px+p*3-f*d*.6,l+1.35-this.lift*.6,this.pz+f*3+p*d*.6),this.focus.set(this.px+p*8,l,this.pz+f*8)}},l8=e=>e.site.snow;function u8(e,t,n,r,i){let a=new ib,o=Math.max(1,Math.round(e/4)),s=Math.max(1,Math.round(t/4)),c=Math.max(1,Math.round(n/4));for(let l=0;l<o;l++)for(let u=0;u<s;u++)for(let d=0;d<c;d++){let f=2.6+i()*1.1;a.add(new eg(f,2),((l+.5)/o-.5)*e*.92,(d+.5)/c*n-.6,((u+.5)/s-.5)*t*.8,[`#5d6a6c`,`#6b6a60`,`#54605c`][(r+l+d)%3],{k:6,yaw:i()*6,pitch:i()*3})}return a.geo()}var d8=class{s;g;yaw=Math.PI;focus=new G;me;sacks;eels=[];hands=9;lift=0;bell;tilt=0;wound=0;far=5;constructor(t,n){this.s=t,this.g=n,t.open(`deep`,{snow:0,R:60,lit:0,deep:n.depth}),Sb(_6());let r=-n.depth,i={bumps:.6,seed:n.spec.seed,R:60},a=(e,t)=>r+y(i,e,t)*.6-.1;t.floor=()=>r;let o=new ng(200,200,110,110).rotateX(-Math.PI/2),s=o.getAttribute(`position`);for(let e=0;e<s.count;e++)s.setY(e,a(s.getX(e),s.getZ(e)));o.computeVertexNormals();let c=new ud(o,y6(0,new J(`#5c6a5e`),new J(`#4a4a38`)));c.receiveShadow=!0,t.scene.add(c);let l=[],u=e(n.spec.seed+4);if(n.blocks.forEach((e,t)=>{if(e.k===`cliff`){l.push(u8(e.w,e.d,Math.min(e.h,n.depth+3),t,u).applyMatrix4(new q().makeTranslation(e.x,r,e.z)));return}let i={k:e.k===`leg`?`silo`:e.k===`tank`?`wagon`:e.k,x:e.x,z:e.z,yaw:0,w:e.w,d:e.d,h:e.h,r:e.w/2,seed:t*7+3};l.push(s8(i,r))}),n.spec.id===`lowtown`)for(let[e,t,n]of[[-4,14,`lamp`],[5,-4,`lamp`],[-5,-18,`lamp`]])l.push(s8({k:n,x:e,z:t,yaw:u()*6,w:2.6,d:6,h:n===`lamp`?6:2.6,seed:5},r));else if(n.spec.id===`seas`){for(let[e,r]of n.throats.entries()){let n=new ib;for(let t=0;t<15;t++){let i=t/15*6.283;n.add(new eg(.55+u()*.45,2),r.x+Math.cos(i)*2.5,r.y+Math.sin(i)*2.5,r.z+(e?-.7:.7),e?`#a5866a`:`#5d6a6c`,{k:6,yaw:u()*6})}l.push(n.geo());let i=C6(e?`#7fd0ff`:`#ffc070`,7,.9);i.position.set(r.x,r.y,r.z),t.scene.add(i)}let e=new ib;for(let t=0;t<6;t++)e.tube(-1.25+t*.5,-.1,-30,.22,.22,3.4,`#4a3a2b`,{pitch:1.57,k:2},8);e.bar([0,0,-30],[0,1.4,-30],.04,`#4a3a2b`,2),l.push(e.geo())}else{let e=new ib;e.box(0,6,-13,34,3,30,`#6b4a35`,{k:3});for(let t of[-24,-2])e.bar([-13,r+4,t],[13,r+18,t],.4,`#6b4a35`);e.tube(2,r,-21,.7,.5,1.6,`#3f3a34`,{k:3}),l.push(e.geo());for(let e=0;e<9;e++){let t=u()*6.28,n=8+u()*28;l.push(s8({k:e%2?`pipe`:`barrel`,x:Math.sin(t)*n,z:Math.cos(t)*n,yaw:u()*6,w:1.2,d:7,h:1.2,seed:e},r))}}let d=new ud(r6(l),Cb());d.castShadow=d.receiveShadow=!0,t.scene.add(d);let f=new ng(.07,1,1,6).translate(0,.5,0),p=f.getAttribute(`position`).count;{let e=f.getAttribute(`position`);for(let t=0;t<p;t++)e.setX(t,e.getX(t)*(1.05-e.getY(t)*.85))}f.setAttribute(`kind`,new Tc(new Float32Array(p),1));let m=new uf(f,g6(new vg({color:`#5f7a3c`,side:2,roughness:1}),`weed`,{vhead:`uniform float uTime;`,vert:`float hh = position.y; vec3 off = vec3(instanceMatrix[3][0], 0., instanceMatrix[3][2]); transformed.x += sin(uTime * .9 + off.x * .3 + hh * 2.2) * .28 * hh * hh; transformed.z += cos(uTime * .7 + off.z * .3 + hh * 2.) * .2 * hh * hh;`}),2400),h=new q,g=new fa,_=new G(0,1,0),v=0;for(;v<2400;){let e=(u()-.5)*90,t=(u()-.5)*90;for(let n=0;n<22&&v<2400;n++){let n=e+(u()-.5)*3.5,r=t+(u()-.5)*3.5;h.compose(new G(n,a(n,r),r),g.setFromAxisAngle(_,u()*6),new G(1+u(),.7+u()*2.6,1)),m.setMatrixAt(v++,h)}}m.frustumCulled=!1,t.scene.add(m);for(let e=0;e<9;e++){let e=new ud(new ng(1.5+u()*3,n.depth*1.1),new yu({color:`#8fe0cc`,transparent:!0,opacity:.045,blending:2,depthWrite:!1,side:2}));e.position.set((u()-.5)*50,-n.depth*.5,(u()-.5)*50),e.rotation.set(0,u()*3,.35),t.scene.add(e)}let b=new ib;for(let e=0;e<6;e++)b.tube(-1.25+e*.5,-.1,0,.22,.22,3.4,`#4a3a2b`,{pitch:1.57,k:2},8);b.bar([0,0,0],[0,1.4,0],.04,`#4a3a2b`,2),b.tube(0,1.3,0,.12,.12,.3,`#ffb45e`,{k:4});let x=n8(b);t.scene.add(x);let S=new ib;S.bar([1.4,-n.depth,1.4],[1.2,0,1.2],.02,`#c9b98f`,5),t.scene.add(n8(S));let C=C6(`#ffc070`,7,.8);C.position.y=-.6,t.scene.add(C);for(let e of n.pockets){let n=new ud(new og(e.r*.85,20,14),new yu({color:`#c9fff2`,transparent:!0,opacity:.16,depthWrite:!1})),r=C6(`#bffff0`,3.4,.5);n.scale.y=.6,n.position.set(e.x,e.y,e.z),r.position.copy(n.position),t.scene.add(n,r)}for(let e of n.marks){let n=C6(`#ffd76a`,3,.8);n.position.set(e.x,e.y,e.z),t.scene.add(n),this.bell=n}this.sacks=n.caches.map(e=>{let n=r8(e.good);return n.position.set(e.x,r+.1,e.z),t.scene.add(n),n});for(let e of n.eels){let e=[];for(let t=0;t<=26;t++){let n=t/26;e.push([.62*Math.sin(Math.min(1,n*1.25+.06)*2.2)**.7*(1-n**3)+.02,n*10])}let n=new ib;n.turn(e,0,0,0,`#8c9a86`,{pitch:-1.5708,k:5},14),n.box(0,.45,-4.5,.04,.55,7.5,`#6f4a44`,{k:5}),n.box(0,-.2,-.05,.6,.06,.5,`#5a1714`,{k:5});for(let e=0;e<9;e++)for(let t of[.1,-.22])n.add(new vp(.03,.2,5),-.28+e*.07,t-.05,.12,`#e8e0c4`,{pitch:t>0?3.14:0});let r={value:0},i=g6(new vg({vertexColors:!0,roughness:.45,side:2}),`eel`,{own:{uSwim:r},vhead:`uniform float uSwim;`,vert:`float tt = max(0., -position.z); transformed.x += sin(tt * .95 - uSwim * 1.5) * .11 * tt;`,colour:`diffuseColor.rgb *= .55 + .7 * tri3(vW * 2., vWN);`}),a=new ud(n.geo(),i);a.castShadow=!0,a.frustumCulled=!1;let o=C6(`#ff6a4a`,2.4,0);t.scene.add(a,o),this.eels.push({m:a,u:r,l:o})}this.me=bb(`me`),t.scene.add(this.me.root),this.update(0)}warm=!1;cold;tint(){let e=this.cold??={haze:p6.uHaze.value.clone(),glow:p6.uGlow.value.clone(),top:p6.uTop.value.clone()};this.warm?(p6.uHaze.value.set(`#1f8f8a`),p6.uGlow.value.set(`#ffd9a0`),p6.uTop.value.set(`#4fc4b0`)):(p6.uHaze.value.copy(e.haze),p6.uGlow.value.copy(e.glow),p6.uTop.value.copy(e.top))}look(e,t){this.yaw-=e,this.lift=Math.max(-.8,Math.min(.9,this.lift+t)),this.hands=0}at(e,t,n){return t8(this.s,e,t,n)}happen(e){let t=this.s;e.t===`blood`&&(t.blood(e.x,e.y,e.z,e.yaw??0,2),t.bubbles(e.x,e.y,e.z,24),t.shake=2.4,this.wound=Math.min(1,this.wound+.35)),e.t===`dash`&&t.bubbles(e.x,e.y,e.z,9),e.t===`through`&&(this.warm=!e.n,this.tint(),t.bubbles(e.x,e.y,e.z,40),t.shake=2,this.yaw=this.g.me.yaw,this.far=1.5),e.t===`gasp`&&t.puff(e.x,0,e.z,4,.2),e.t===`deed`&&(t.shake=3),e.t===`got`&&t.bubbles(e.x,e.y+.3,e.z,8)}update(e){let{g:t,s:n}=this,i=t.me,a=p6.uTime.value,o=this.me.root;o.position.set(i.x,i.y-.55,i.z),o.rotation.y+=e?r(o.rotation.y,i.yaw)*(1-Math.exp(-10*e)):r(o.rotation.y,i.yaw),d6(this.me,{v:Math.max(.4,i.v),phase:i.phase,st:i.st===`dead`?`down`:`swim`,t:i.t,time:a,id:0},e);let s=this.tilt+=(Math.min(1,Math.hypot(i.v,i.vy)/1.3)*.88*(1.571-Math.atan2(i.vy,Math.max(.3,i.v)))+.1-this.tilt)*(e?1-Math.exp(-e*4):1);if(i.st!==`dead`&&(this.me.b.hips.rotation.x=s),o.position.y+=Math.min(1.5,s)*-.32,this.me.gore.value=this.wound,Math.random()<.05+t.noise*.3&&n.bubbles(i.x,i.y+.2,i.z,2),t.eels.forEach((e,t)=>{let n=this.eels[t];n.m.position.set(e.x,e.y,e.z),n.m.rotation.set(-e.pitch,e.yaw,0,`YXZ`),n.u.value=e.phase*1.2+a,n.l.position.set(e.x,e.y+.3,e.z),n.l.material.color.set(`#ff5a3a`).multiplyScalar(e.st===`come`?.25+e.heard*.9:0)}),t.caches.forEach((e,t)=>{this.sacks[t].visible=!e.done}),this.bell){let e=t.marks[0];this.bell.visible=!e.done,this.bell.scale.setScalar(2.6+Math.sin(a*3)*.4+e.got*2)}if(this.hands+=e,this.hands>1.4&&i.v>1){let t=r(this.yaw,i.yaw);Math.abs(t)<2.3&&(this.yaw+=t*(1-Math.exp(-e*1.1)))}let c=Math.sin(this.yaw),l=Math.cos(this.yaw),u=n.camera.aspect<1?6.4:5.4;for(let e=1;e<u;e+=.4){let n=i.x-c*e,r=i.z-l*e,a=i.y+.9;if(t.blocks.some(e=>a<e.h-t.depth+.3&&Math.abs(n-e.x)<e.w/2+.4&&Math.abs(r-e.z)<e.d/2+.4)){u=Math.max(1.4,e-.4);break}}this.far+=(u-this.far)*(e?1-Math.exp(-e*(u<this.far?14:3)):1),n.camera.position.set(i.x-c*this.far,Math.max(.5-t.depth,Math.min(i.y+1.3+this.lift*3,-.12)),i.z-l*this.far),n.camera.lookAt(i.x+c*2,i.y+.15-this.lift*.5,i.z+l*2),this.focus.set(i.x,-t.depth,i.z)}},f8=class{s;g;yaw=0;focus=new G;sled=new us;deer=[];me;riders=new Map;ground;row=-999;thin=[];goods;shots=[];hx=0;seed;wound=0;ice;drop;camX=0;rocket;gibs=[];reins;rim;constructor(t,n,r){this.s=t,this.g=n,this.seed=n.spec.seed%40;let i=n.spec.id,a=e(n.spec.seed+77);this.ice=i===`strait`,this.drop=i===`fells`?.11:0,t.open(i===`railway`||i===`fells`?`dawn`:i===`run`?`fire`:`dusk`,{snow:i===`strait`?.72:.85,R:60}),Sb(_6()),t.floor=(e,t)=>this.h(e,t);let o=y6(0,new J(`#77746f`),new J(`#5b5148`),this.ice);this.ground=new ud(new ng(1,1,64,120),o),this.ground.frustumCulled=!1,this.ground.receiveShadow=!0,t.scene.add(this.ground),this.rim=[a8(this.seed,260,520,this.ice?26:52,o),a8(this.seed+9,500,1100,110,o)],t.scene.add(...this.rim);let s=this.ice?7:1;for(let e=-80;e<n.length+200;e+=170){let r=[],o=(e,t,n)=>{let i={x:this.x(n)+t,z:n,yaw:a()*6,w:e.k===`rock`?s:1,d:1,h:1,seed:Math.floor(a()*1e5),...e};r.push(s8(i,this.h(i.x,n)-.1))};for(let t=e;t<e+170;t+=this.ice?12:7)for(let e of[-1,1]){let n=e*(20+a()*30),r=a();if(this.ice){if(r<.8){let e=.8+a()*2.6;o({k:`rock`,r:e,h:e*1.4},n,t)}}else o(r<.85?{k:`tree`,h:6+a()*7}:{k:`rock`,r:1.6,h:2},n,t)}if(i===`railway`)for(let t=e;t<e+170;t+=10){let e={k:`rail`,x:this.x(t),z:t,yaw:Math.atan2(this.x(t+5)-this.x(t-5),10),w:2.5,d:10.2,h:.3,seed:1};r.push(s8(e,this.h(e.x,t)))}i!==`strait`&&i!==`fells`&&a()<.8&&o({k:`pylon`,h:24,w:4,d:4,yaw:.2},26,e+60),i===`railway`&&a()<.6&&o({k:`house`,w:8,d:7,h:5},-27,e+100),this.ice&&a()<.5&&o({k:`ship`,w:9,d:32,h:12},(a()<.5?-1:1)*38,e+90);for(let t of n.bumps)if(t.s>=e&&t.s<e+170){if(t.k===`ridge`)for(let e=-3;e<=3;e++)r.push(s8({k:`rock`,x:this.x(t.s)+t.x+e*.85,z:t.s+Math.abs(e)*.2,yaw:a()*6,w:s,d:1,h:.5,r:.62,seed:Math.floor(a()*999)},this.h(this.x(t.s)+t.x,t.s)-.25));else r.push(s8({k:t.k===`wagon`?`wagon`:`rock`,x:this.x(t.s)+t.x,z:t.s,yaw:t.k===`wagon`?1.2+a()*.6:a()*6,w:t.k===`wagon`?2.8:s,d:6,h:t.k===`wagon`?3:t.r*1.3,r:t.r,seed:Math.floor(a()*999)},this.h(this.x(t.s)+t.x,t.s)-.1))}if(!r.length)continue;let c=new ud(r6(r),Cb());c.castShadow=c.receiveShadow=!0,c.geometry.computeBoundingSphere(),t.scene.add(c)}if(i===`run`){let e=n.length+46,r=this.x(e),i=this.h(r,e),a=new ud(r6([s8({k:`rocket`,x:r,z:e,yaw:0,w:6,d:6,h:44,r:3.4,seed:2},i),s8({k:`gantry`,x:r+9,z:e,yaw:0,w:4,d:4,h:40,seed:2},i)]),Cb());a.castShadow=!0,a.frustumCulled=!1,t.scene.add(a),this.rocket=new G(r,i,e);for(let n of[6,20,34]){let a=C6(`#ffd08a`,9,.8);a.position.set(r+5,i+n,e-3),t.scene.add(a)}}let c=new yu({color:`#050d14`}),l=new vg({color:`#0c2733`,roughness:.12,transparent:!0,opacity:.86});for(let e of n.thin){let n=this.x(e.s)+e.x,r=this.h(n,e.s),i=new gm;for(let t=0;t<=22;t++){let n=t/22*6.283,r=.88+.17*Math.sin(t*2.7+e.s),a=Math.cos(n)*e.w/2*r,o=Math.sin(n)*e.l/2*r;t?i.lineTo(a,o):i.moveTo(a,o)}let a=new ig(i).rotateX(Math.PI/2),o=new ud(a,l),s=new ud(a,c);l.side=c.side=2,o.position.set(n,r+.05,e.s),s.position.set(n,r+.07,e.s),s.visible=!1,t.scene.add(o,s),this.thin.push({ice:o,hole:s})}this.goods=n.goods.map(e=>{let n=r8(e.good),r=this.x(e.s)+e.x;return n.position.set(r,this.h(r,e.s),e.s),n.scale.setScalar(1.5),t.scene.add(n),n});let u=new ib;pb(u),this.sled.add(n8(u),i8(r.lanterns));let d=C6(`#ffb15e`,2.6,.5);d.position.set(0,1.4,0),this.sled.add(d),this.me=bb(`me`),wb(this.me,`axe`),this.me.root.position.set(0,.12,-1.75),this.sled.add(this.me.root),t.scene.add(this.sled);for(let e=0;e<Math.min(6,n.herd);e++){let e=bb(`reindeer`);this.deer.push(e),t.scene.add(e.root)}this.reins=new np(new ml().setAttribute(`position`,new Tc(new Float32Array(36),3)),new _f({color:`#1c1512`})),this.reins.frustumCulled=!1,t.scene.add(this.reins),this.camX=this.x(0),this.update(0)}x(e){return D(e,this.seed)}h(e,t){let n=Math.abs(e-this.x(t)),r=Math.max(0,n-15-1);return-t*this.drop+(this.ice?Math.min(1.6,r*.03)+Math.sin(e*.3)*Math.sin(t*.23)*.06:Math.min(16,r**1.35*.17)*(.7+.3*Math.sin(t*.03+e*.05))+Math.sin(e*.3)*Math.sin(t*.23)*.1)}look(){}at(e,t,n){let r=this.x(n)+e;return t8(this.s,r,this.h(r,n)+t,n)}happen(e){let t=this.s,n=this.x(e.z)+e.x,r=this.h(n,e.z),i=this.g.me.v;if(e.t===`blood`&&(t.blood(n,r+1.3,e.z,e.yaw??0,e.n??1),t.shake=Math.max(t.shake,e.who===`me`?1.8:.8),e.who===`me`&&(this.wound=Math.min(1,this.wound+.2))),e.t===`crash`&&(t.shake=2.6,t.puff(n,r+.4,e.z,24,.8,[.75,.8,.88],6),t.sparks(n,r+.5,e.z,14)),e.t===`land`&&(t.shake=1.4,t.puff(n,r,e.z,14,.6)),e.t===`break`){t.shake=2.4;for(let a=0;a<30;a++)t.bit({x:n+(Math.random()-.5)*5,y:r,z:e.z+(Math.random()-.5)*7,vy:3+Math.random()*5,vx:(Math.random()-.5)*4,vz:i*.4,life:1.2,max:1.2,size:.12+Math.random()*.2,r:.6,g:.8,b:.92,fall:11})}e.t===`got`&&t.puff(n,r+.5,e.z,9,.16,[2.4,1.8,.9])}update(e){let{g:t,s:n}=this,r=t.me,i=p6.uTime.value,a=r.s,o=this.x(a)+r.x,s=Math.atan2(this.x(a+1)-this.x(a-1),2)+Math.atan2(r.vx,Math.max(6,r.v))*.8,c=this.h(o,a)+r.y,l=Math.floor(a/4);if(l!==this.row){this.row=l;let e=this.ground.geometry.getAttribute(`position`),t=0;for(let n=0;n<=120;n++)for(let r=0;r<=64;r++){let i=r/32-1,a=l*4-40+n*n*.012+n*1.4,o=this.x(a)+Math.sign(i)*Math.abs(i)**1.7*150;e.setXYZ(t++,o,this.h(o,a),a)}e.needsUpdate=!0;let n=this.ground.geometry;if(n.computeVertexNormals(),n.getAttribute(`normal`).getY(3e3)<0){let e=n.index;for(let t=0;t<e.count;t+=3){let n=e.getX(t+1);e.setX(t+1,e.getX(t+2)),e.setX(t+2,n)}e.needsUpdate=!0,n.computeVertexNormals()}for(let e of this.rim)e.position.set(this.x(a),-a*this.drop,a)}this.sled.position.set(o,c,a),this.sled.rotation.set(r.st===`dead`?0:-r.vy*.03+this.drop,s,r.st===`dead`?Math.min(1.5,r.t*3):-r.lean*.6,`YXZ`),d6(this.me,{v:0,phase:0,st:r.st===`swing`?`swing`:r.st===`dead`?`dead`:`drive`,t:r.t,combo:r.side>0?0:1,time:i,id:0},e),this.me.gore.value=this.wound;let u=Math.max(0,t.herd),d=this.reins.geometry.getAttribute(`position`);this.deer.forEach((t,n)=>{let l=n<u;t.root.visible=l;let f=a+3.6+Math.floor(n/2)*2.5,p=r.x+r.vx*.12*(1+Math.floor(n/2))+(n%2?.62:-.62),m=this.x(f)+p;t.root.position.set(m,this.h(m,f)+Math.max(0,r.y*.8),f),t.root.rotation.y=s,f6(t,{v:r.v,phase:a*.42+n*.7,st:`free`,t:0,time:i,id:n,stride:1.35},e),n<6&&(d.setXYZ(n*2,o,c+.6,a+1.5),d.setXYZ(n*2+1,l?m:o,l?t.root.position.y+1.1:c+.6,l?f+.2:a+1.5))}),d.needsUpdate=!0;for(let r of t.riders){let t=this.riders.get(r.id);if(!t){let e=bb(r.friend&&r.id===0?`captain`:`bandit`,r.id+1),i=new us,a=new ib;mb(a),i.add(n8(a)),e.root.position.y=-.14,e.root.position.z=-.4,i.add(e.root),wb(e,r.id%2?`club`:`spear`);let o=C6(r.friend?`#9fe0ff`:`#ffe0a8`,1.6,.9);o.position.set(0,.95,.75),i.add(o),n.scene.add(i),this.riders.set(r.id,t={b:e,m:i,cut:!1})}let a=this.x(r.s)+r.x,o=this.h(a,r.s),s=r.st===`sunk`,c=r.st===`fall`;if(t.m.visible=r.st!==`gone`&&!(s&&r.t>1.3),t.m.position.set(a,o-(s?r.t*1.6:0)+(c?Math.max(0,1.2*Math.sin(Math.min(1,r.t*1.6)*3.14)):0),r.s),t.m.rotation.set(s?.8:c?r.t*4*Math.max(0,1-r.t):0,Math.atan2(this.x(r.s+1)-this.x(r.s-1),2)+r.vx*.03,c?Math.min(1.45,r.t*4)*r.side:-r.vx*.05,`YXZ`),d6(t.b,{v:0,phase:0,st:r.st===`wind`?`wind`:r.st===`hit`?`swing`:`ride`,t:r.t,combo:+(r.side>0),time:i,id:r.id,wind:.62},e),r.st===`wind`||r.st===`hit`)for(let e of[`L`,`R`])t.b.set(`leg`+e,-1.15,0,e===`L`?.3:-.3),t.b.set(`shin`+e,1.25);if(r.lost&&!t.cut&&!n.tame){t.cut=!0,Tb(t.b,`head`);let e=Eb(`head`,r.id);e.position.set(a,o+1.7,r.s),n.scene.add(e),this.gibs.push({m:e,v:new G(r.vx*.5,4.5,r.v*.6)})}r.st===`ride`&&Math.random()<.3&&n.puff(a,o+.1,r.s-.8,1,.5)}for(let t of this.gibs){t.v.y-=11*e,t.m.position.addScaledVector(t.v,e),t.m.rotation.x+=9*e;let n=this.h(t.m.position.x,t.m.position.z)+.1;t.m.position.y<n&&(t.m.position.y=n,t.v.y*=-.4,t.v.multiplyScalar(.7))}for(t.thin.forEach((e,t)=>{this.thin[t].hole.visible=!!e.open,this.thin[t].ice.visible=!e.open}),t.goods.forEach((e,t)=>{this.goods[t].visible=!e.done});this.shots.length<t.shots.length;){let e=new ib;e.bar([0,0,-.4],[0,0,.4],.02,`#e8dcc0`,2,5);let t=n8(e);n.scene.add(t),this.shots.push(t)}if(this.shots.forEach((e,n)=>{let r=t.shots[n];e.visible=!!r,r&&e.position.set(this.x(r.s)+r.x,c+1.3,r.s)}),this.drop&&t.slide>-80){let e=Math.max(0,1-(a-t.slide)/34);for(let r=0;r<1+e*7;r++){let r=Math.max(t.slide+6,a-9)+Math.random()*14*e,i=(Math.random()-.5)*34;n.puff(this.x(r)+i,this.h(this.x(r)+i,r)+Math.random()*3*e,r,1,1+e*2.2,[.8,.86,.95],3)}n.shake=Math.max(n.shake,e*1.4)}if(Math.random()<.8&&r.y<=0&&n.puff(o+(Math.random()-.5),c+.05,a-1.4,1,.4+r.v*.015),this.rocket&&t.left<260){let e=this.rocket,r=1-t.left/260;Math.random()<r&&n.puff(e.x+(Math.random()-.5)*6,e.y+1,e.z-3,2,3+r*2,[.8,.7,.62],7),n.shake=Math.max(n.shake,r*.5)}this.camX+=(o-this.camX)*(e?1-Math.exp(-e*5):1),this.hx+=(s-this.hx)*(e?1-Math.exp(-e*3):1);let f=n.camera.aspect<1,p=(f?9.8:8.4)+r.v*.06,m=this.camX-Math.sin(this.hx)*p,h=a-Math.cos(this.hx)*p;n.camera.position.set(m,Math.max(this.h(m,h)+1.2,c-r.y+(f?5.2:3.9)),h),n.camera.lookAt(this.camX+Math.sin(this.hx)*13,c-r.y+(f?.6:1.1),a+Math.cos(this.hx)*13),this.focus.set(o,c,a+12),n.lamp.position.set(o,c+2.2,a),n.lamp.intensity=t.spec.id===`run`?14:0,n.lamp.distance=14}},p8=700,m8=class{gl;scene=new vs;camera=new e1(50,1,.12,1400);sun=new a1;fill=new h_;lamp=new n1(`#ffa552`,0,16,1.6);sky=x6();marks;mscene=new vs;mcam=new r1(-1,1,1,-1,0,1);quads=[];mm;R=50;fresh=!0;bits=[];pts;fallers;shake=0;tame=!1;steady=!1;face=new a1(`#ffffff`,0);pixel;slow=0;count=0;ms=16;floor=()=>0;water=!1;expose=1;constructor(e){let t=this.gl=new n6({canvas:e,antialias:!0,powerPreference:`high-performance`});t.shadowMap.enabled=!0,t.shadowMap.type=1,t.toneMapping=4,this.pixel=Math.min(devicePixelRatio||1,innerWidth<800?1.6:1.75),t.setPixelRatio(this.pixel),this.marks=new io(1024,1024,{depthBuffer:!1}),p6.uMarks.value=this.marks.texture;let n=new ml;n.setAttribute(`position`,new Tc(new Float32Array(720),3)),n.setAttribute(`uv`,new Tc(new Float32Array(480),2)),n.setAttribute(`ink`,new Tc(new Float32Array(960),4)),this.mm=new ud(n,new gg({depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendEquation:104,blendSrc:201,blendDst:201,vertexShader:`attribute vec4 ink; varying vec4 vI; varying vec2 vU; void main(){ vU = uv; vI = ink; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`varying vec4 vI; varying vec2 vU; float h(vec2 p){ return fract(sin(dot(p, vec2(12.9, 78.2))) * 43758.5); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); } void main(){ float d = length(vU), a = vI.w < 0. ? smoothstep(1., .55, d) : smoothstep(.62, .38, d - n(vU * 4. + vI.w) * .55 * step(.02, vI.r)); gl_FragColor = vec4(vI.rgb * a, 1.); }`})),this.mm.frustumCulled=!1,this.mscene.add(this.mm);let r=new ml;r.setAttribute(`position`,new Tc(new Float32Array(p8*3),3)),r.setAttribute(`ink`,new Tc(new Float32Array(p8*4),4)),r.setAttribute(`size`,new Tc(new Float32Array(p8),1)),this.pts=new cp(r,new gg({transparent:!0,depthWrite:!1,uniforms:{uH:{value:800}},vertexShader:`attribute vec4 ink; attribute float size; varying vec4 vI; uniform float uH; void main(){ vI = ink; vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = clamp(size * uH / max(.1, -p.z), 1., 160.); }`,fragmentShader:`varying vec4 vI; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vI.rgb, vI.a * (vI.a < .36 ? pow(max(0., 1. - d), 1.4) * 1.5 : smoothstep(1., .55, d)));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.pts.frustumCulled=!1;let i=new ml,a=1100,o=new Float32Array(a*3);for(let e=0;e<a*3;e++)o[e]=Math.random();i.setAttribute(`position`,new Tc(o,3)),this.fallers=new cp(i,new gg({transparent:!0,depthWrite:!1,uniforms:{uH:{value:800},uTime:p6.uTime,uWind:{value:1},uInk:{value:new J(`#fff`)},uFall:{value:1},uMany:{value:.5}},vertexShader:`uniform float uTime, uH, uWind, uFall, uMany; varying float vA; void main(){ vec3 b = vec3(26., 14., 26.); vec3 p = position * b; p.y -= uTime * uFall * (1. + position.x * .7); p.x += uTime * uWind * (2. + position.z) + sin(uTime + position.y * 30.) * .4; p.z += cos(uTime * .7 + position.x * 40.) * .4; p = mod(p - cameraPosition, b) - b * .5 + cameraPosition; vec4 q = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * q; vA = smoothstep(13., 7., -q.z) * smoothstep(.4, 1.4, -q.z) * step(fract(position.x * 91.7), uMany); gl_PointSize = clamp((.018 + .03 * position.y) * uH / max(.2, -q.z), 1., 26.); }`,fragmentShader:`uniform vec3 uInk; varying float vA; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(uInk, vA * .75 * smoothstep(1., .3, d));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.fallers.frustumCulled=!1,this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-5e-4,this.sun.shadow.normalBias=.04,Object.assign(this.sun.shadow.camera,{left:-30,right:30,top:30,bottom:-30,near:1,far:260}),this.size()}size(){let e=innerWidth,t=innerHeight;this.gl.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.fov=e<t?64:48,this.camera.updateProjectionMatrix();let n=t*this.pixel/(2*Math.tan(this.camera.fov*Math.PI/360));for(let e of[this.pts,this.fallers])e.material.uniforms.uH.value=n}open(e,t){this.scene.traverse(e=>{let t=e;t.isMesh&&t!==this.sky&&!t.isSkinnedMesh&&t.geometry.dispose()});let n=this.scene=new vs,r=b6[e];n.add(this.sky,this.sun,this.sun.target,this.face,this.face.target,this.fill,this.pts,this.lamp),e!==`deep`&&n.add(this.fallers),this.lamp.intensity=0,p6.uSun.value.set(Math.sin(r.az)*Math.cos(r.el),Math.sin(r.el),Math.cos(r.az)*Math.cos(r.el)),this.sun.color.set(r.hot),this.sun.intensity=r.strong,this.fill.color.set(r.sky),this.fill.groundColor.set(r.ground),this.fill.intensity=r.fill,this.face.color.set(r.sky).lerp(new J(`#ffffff`),.35),this.face.intensity={dawn:.5,day:.3,dusk:.8,night:1.5,sick:.5,storm:.25,fire:1.3,deep:0}[e],p6.uHaze.value.set(r.haze),p6.uGlow.value.set(r.glow),p6.uTop.value.set(r.top),p6.uThick.value=r.thick,p6.uStars.value=r.stars,p6.uAurora.value=r.aurora,p6.uCloud.value=r.cloud,p6.uSnow.value=t.snow,p6.uLit.value=t.lit??0,p6.uDeep.value=t.deep??0,this.expose=r.expose,this.gl.toneMappingExposure=r.expose,this.water=e===`deep`;let i=this.fallers.material.uniforms;i.uInk.value.set(e===`sick`?`#b7a14c`:e===`fire`?`#ffb27a`:e===`night`?`#a9c0e6`:`#ffffff`),i.uFall.value=e===`sick`||e===`fire`?.5:1.3,i.uWind.value=e===`storm`?4:.6,i.uMany.value=t.snow<.2?.1:e===`day`||e===`dusk`?.35:.5,this.pale=e===`night`?.28:e===`fire`?.24:e===`sick`?.4:e===`dusk`||e===`dawn`?.75:1,this.R=t.R,this.fresh=!0,this.quads=[],this.bits.length=0,this.thick0=r.thick}thick0=.01;storm(e){p6.uThick.value=this.thick0*(1+e*3.2);let t=this.fallers.material.uniforms;t.uWind.value=.6+e*7,t.uMany.value=Math.max(t.uMany.value,e)}stain(e,t,n,r,i=0,a=1){this.tame&&r===`blood`||this.quads.push([e,t,n,+(r===`blood`),+(r===`foot`),+(r===`burn`),i,a])}stamp(){if(!this.quads.length&&!this.fresh)return;let e=this.gl,t=e.getRenderTarget(),n=e.autoClear;e.setRenderTarget(this.marks),this.fresh&&=(e.setClearColor(0,1),e.clear(),!1);let r=this.mm.geometry,i=r.getAttribute(`position`),a=r.getAttribute(`uv`),o=r.getAttribute(`ink`),s=this.quads.splice(0,40),c=0;for(let[e,t,n,r,l,u,d,f]of s){let s=Math.cos(d),p=Math.sin(d);for(let[d,m]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let h=d*n,g=m*n*f;i.setXYZ(c,(e+h*s+g*p)/this.R,(t-h*p+g*s)/this.R,0),a.setXY(c,d,m),o.setXYZW(c,r,l,u,l?-1:(e*7.3+t*3.1)%50+50),c++}}c&&(i.needsUpdate=a.needsUpdate=o.needsUpdate=!0,r.setDrawRange(0,c),e.autoClear=!1,e.render(this.mscene,this.mcam),e.autoClear=n),e.setRenderTarget(t)}bit(e){this.bits.length<p8&&this.bits.push({vx:0,vy:0,vz:0,life:1,max:1,size:.05,r:1,g:1,b:1,fall:9,stain:0,...e})}blood(e,t,n,r,i){if(this.tame)return this.puff(e,t,n,5*i,.16,[.5,.5,.52],2);let a=this.water;for(let o=0;o<12*i;o++){let o=r+(Math.random()-.5)*1.5,s=a?.6:1.5+Math.random()*4.5*Math.sqrt(i),c=a?2+Math.random():1.6;this.bit({x:e,y:t+(Math.random()-.5)*.3,z:n,vx:Math.sin(o)*s,vz:Math.cos(o)*s,vy:a?.2:.6+Math.random()*3,life:c,max:c,size:a?.3:.028+Math.random()*.06,r:a?.25:.24,g:.008,b:.006,fall:a?0:11,stain:Math.random()<.55?.09+Math.random()*.16*i:0})}a||this.stain(e+Math.sin(r)*.6,n+Math.cos(r)*.6,.28*i,`blood`,r,1.8)}pale=1;puff(e,t,n,r,i=.3,a=[.75,.8,.88],o=1.4){a[0]<1&&(a=a.map(e=>e*this.pale));for(let s=0;s<r;s++){let r=Math.random()*6.28,s=Math.random()*o,c=.5+Math.random()*.6;this.bit({x:e+Math.sin(r)*.2,y:t,z:n+Math.cos(r)*.2,vx:Math.sin(r)*s,vz:Math.cos(r)*s,vy:.5+Math.random()*o*.6,life:c,max:c,size:i>.2?Math.max(.21,i*(.5+Math.random())):i*(.5+Math.random()),r:a[0],g:a[1],b:a[2],fall:2.5})}}sparks(e,t,n,r=12){for(let i=0;i<r;i++){let r=.3+Math.random()*.5;this.bit({x:e,y:t,z:n,vx:(Math.random()-.5)*7,vy:Math.random()*5,vz:(Math.random()-.5)*7,life:r,max:r,size:.035,r:6,g:3,b:.9,fall:9})}}bubbles(e,t,n,r=5){for(let i=0;i<r;i++){let r=1.5+Math.random()*1.6;this.bit({x:e+(Math.random()-.5)*.4,y:t,z:n+(Math.random()-.5)*.4,vy:1.2+Math.random(),vx:(Math.random()-.5)*.5,vz:(Math.random()-.5)*.5,life:r,max:r,size:.03+Math.random()*.07,r:.6,g:.95,b:.9,fall:-.6})}}draw(e,t,n,r){p6.uTime.value+=e;let i=this.pts.geometry.getAttribute(`position`),a=this.pts.geometry.getAttribute(`ink`),o=this.pts.geometry.getAttribute(`size`),s=0;for(let t=this.bits.length-1;t>=0;t--){let n=this.bits[t];n.life-=e,n.vy-=n.fall*e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,this.water?(n.vx*=.97,n.vz*=.97,n.y>0&&(n.life=0)):n.fall>5&&n.y<this.floor(n.x,n.z)+.02&&(n.stain&&this.stain(n.x,n.z,n.stain,`blood`,Math.atan2(n.vx,n.vz),1.5),n.life=0),n.life<=0&&(this.bits[t]=this.bits.at(-1),this.bits.pop())}for(let e of this.bits)i.setXYZ(s,e.x,e.y,e.z),a.setXYZW(s,e.r,e.g,e.b,Math.min(1,e.life/e.max*1.6)*(e.size>.2?.35:.95)),o.setX(s,e.size*(e.size>.2?2-e.life/e.max:1)),s++;this.pts.geometry.setDrawRange(0,s),i.needsUpdate=a.needsUpdate=o.needsUpdate=!0,this.stamp();let c=.1171875,l=Math.round(t/c)*c,u=Math.round(r/c)*c;if(this.sun.target.position.set(l,n,u),this.sun.position.copy(p6.uSun.value).multiplyScalar(110).add(this.sun.target.position),this.face.position.copy(this.camera.position).setY(this.camera.position.y+2),this.face.target.position.set(t,n+1,r),this.steady&&(this.shake=0),this.shake>.001){let t=Math.min(3,this.shake)*.1;this.camera.position.x+=(Math.random()-.5)*t,this.camera.position.y+=(Math.random()-.5)*t,this.camera.rotation.z+=(Math.random()-.5)*t*.12,this.shake*=Math.exp(-e*7)}this.gl.render(this.scene,this.camera)}plain(e){let t=Math.min(devicePixelRatio||1,e?.8:innerWidth<800?1.6:1.75),n=e?1024:2048;this.sun.shadow.mapSize.x!==n&&(this.sun.shadow.mapSize.set(n,n),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null),this.pixel=t,this.gl.setPixelRatio(t),this.size()}pace(e){this.ms+=(e-this.ms)*.05,++this.count<90||(this.slow=this.ms>23?this.slow+1:this.ms<14?this.slow-.25:0,this.slow>45&&this.pixel>.7&&(this.pixel=Math.max(.7,this.pixel*.85),this.gl.setPixelRatio(this.pixel),this.size(),this.slow=0,this.count=0,this.pixel<1.1&&this.sun.shadow.mapSize.x>1024&&(this.sun.shadow.mapSize.set(1024,1024),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null)))}},h8=e=>document.querySelector(e);function $(e,t={},...n){let r=document.createElement(e);for(let[e,n]of Object.entries(t))e.startsWith(`on`)?r.addEventListener(e.slice(2),n):n!==void 0&&n!==!1&&r.setAttribute(e,n===!0?``:String(n));return r.append(...n.filter(e=>!!e)),r}var g8=h8(`#ui`),_8=h8(`#hud`),v8=h8(`#veil`),y8=new URLSearchParams(location.search),b8=matchMedia(`(pointer: coarse)`).matches||y8.has(`touch`),x8=(()=>{try{return new m8(h8(`#glass`))}catch(e){throw g8.className=`page`,g8.append($(`div`,{class:`col`},$(`h1`,{},k),$(`p`,{},`This browser would not open a 3D picture (WebGL 2). Another browser, or turning on hardware acceleration in the settings of this one, usually helps.`))),e}})(),S8=()=>{x8.tame=!M.blood,x8.steady=M.steady,x8.plain(M.light)};S8(),document.title=k;var C8=e=>`./img/${e}.webp`,w8=null,T8=null,E8=`tribes-arcade`,ex=()=>{try{w8&&!w8.end?localStorage.setItem(E8,JSON.stringify(w8)):localStorage.removeItem(E8)}catch{}},tx=()=>{try{return JSON.parse(localStorage.getItem(E8)??`null`)}catch{return null}},nx=()=>{try{return JSON.parse(localStorage.getItem(E8+`-past`)??`[]`)}catch{return[]}},rx=()=>nx().filter(e=>typeof e==`object`).at(-1),ix=(e,t=!1)=>{try{return t&&localStorage.setItem(`${E8}-knows-${e}`,`1`),!!localStorage.getItem(`${E8}-knows-${e}`)}catch{return t}},ax=()=>{M.sound!==ae&&((ae=!ae)?(oe(),te?.resume(),le(ce)):se())};addEventListener(`pointerup`,ax,{once:!0}),addEventListener(`keyup`,ax,{once:!0});function ox(){let e=$(`div`,{class:`knobs`}),t=()=>e.replaceChildren(...[[`The winter`,[[`mild`,`Mild`],[`fair`,`Fair`],[`hard`,`Hard`]].map(([e,t])=>[t,M.winter===e,{winter:e}]),{mild:`Blows hurt about half as much.`,fair:`As it was meant.`,hard:`Blows hurt nearly half as much again.`}[M.winter]],[`Blood`,[[`Shown`,M.blood,{blood:!0}],[`Hidden`,!M.blood,{blood:!1}]]],[`Shaking picture`,[[`On`,!M.steady,{steady:!1}],[`Off`,M.steady,{steady:!0}]]],[`Picture`,[[`Full`,!M.light,{light:!1}],[`Light, for a slow machine`,M.light,{light:!0}]]],[`Sound`,[[`On`,M.sound,{sound:!0}],[`Off`,!M.sound,{sound:!1}]]]].map(([e,n,r])=>$(`div`,{class:`knob`,role:`group`,"aria-label":e},$(`span`,{},e),...n.map(([e,n,r])=>$(`button`,{"aria-pressed":String(n),onclick:()=>{N(r),S8(),ax(),l5&&(l5.g.guard=ee[M.winter]),t()}},e)),r&&$(`em`,{},r))),document.fullscreenEnabled&&$(`div`,{class:`knob`},$(`span`,{},`Screen`),$(`button`,{onclick:()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>0)}},`Full screen, on or off`))||``);return t(),e}function sx(...e){_8.hidden=!0,g8.className=`page`,g8.replaceChildren($(`div`,{class:`col`},...e),$(`div`,{class:`top`},w8&&$(`button`,{onclick:()=>{w8=null,mx()}},`Title page`),$(`button`,{onclick:e=>{N({sound:!ae}),ax(),e.target.textContent=ae?`Sound on`:`Sound off`}},ae?`Sound on`:`Sound off`))),g8.scrollTop=0,g8.querySelector(`h1, h2`)?.setAttribute(`tabindex`,`-1`)}function cx(e=`taiga`,t=5){let n=T(e,{seed:t,sky:`dusk`});n.foes=[],n.caches=[],n.marks=[];let r=n.props[0];n.props=n.props.filter(e=>e===r||Math.hypot(e.x-r.x,e.z-r.z)>(e.k===`tree`?13:5)),n.props.push({k:`fire`,x:r.x+3.4,z:r.z-1.2,yaw:0,w:1,d:1,h:.5,seed:1,soft:!0});let i=new c8(x8,new l(n,{pal:{id:`ysolt`,skill:`hunter`}}),{lanterns:w8?w8.lanterns.length:9});i.still={x:r.x,z:r.z},T8=i}var lx=Math.abs(Math.floor(Number(y8.get(`road`))||0))%1e9,ux=lx?`sent`:`new`,dx=()=>{let e=new Date;return e.getFullYear()*1e4+(e.getMonth()+1)*100+e.getDate()},fx=e=>e===`sent`?lx:e===`today`?dx():Math.floor(Math.random()*1e5)+1,px=e=>`${location.origin}${location.pathname}?road=${e}`;function mx(){cx();let e=tx(),t=nx(),n=$(`div`,{class:`knobs`}),r=$(`p`,{class:`small soft`}),i=()=>{n.replaceChildren($(`div`,{class:`knob`,role:`group`,"aria-label":`Which road`},$(`span`,{},`The road`),...[[`new`,`A new one`],[`today`,`Today’s`],...lx?[[`sent`,`The one you were sent`]]:[]].map(([e,t])=>$(`button`,{"aria-pressed":String(ux===e),onclick:()=>{ux=e,i()}},t)))),r.textContent={new:rx()?`Somebody has been this way before you.`:`No two are alike.`,today:`The same places for everybody who sets out today.`,sent:`The same places your friend was given. What you do there is yours.`}[ux]};i(),sx($(`h1`,{},k),$(`p`,{style:`font-size:21px`},`The winter camp has burned. Twenty-four people, five reindeer, one sled. For everyone who dies on the way you light a lantern and hang it on the sled. Seven days to somewhere better.`),e&&$(`p`,{style:`margin:22px 0 26px`},$(`button`,{class:`go`,onclick:()=>{w8=e,yx()}},`Go on: day ${e.day}, ${e.people} people`)),$(`p`,{class:`soft`},e?`Or set out again. Somebody went back into the fire. What did they save?`:`Somebody went back into the fire. What did they save?`),$(`div`,{class:`row`},...[[`seed`,`The seed corn`,`Something to plant, at the end`],[`radio`,`The radio`,`One more sack of food`],[`bow`,`The long bow`,`Nine bolts, not four`]].map(([e,t,n])=>$(`button`,{class:`plain vow`,onclick:()=>{w8=ve(fx(ux),e,rx()),ex(),yx()}},t,$(`small`,{},n)))),n,r,$(`details`,{},$(`summary`,{},`Settings`),ox()),t.length>0&&$(`p`,{class:`small soft`},`Roads so far: ${t.map(e=>typeof e==`string`?e:`${e.title} (${e.people} people, ${e.lanterns.length} ${e.lanterns.length===1?`lantern`:`lanterns`})`).join(`; `)}.`),$(`p`,{class:`small soft`,style:`margin-top:26px`},`A first version, to be played and argued with. About half an hour a road. There is blood in it, and people die; the blood can be hidden. Pictures of places and faces are AI-generated; everything that moves is made in code. Your road is kept in this browser and sent nowhere.`,` `,location.pathname.includes(`/games/`)&&$(`a`,{href:`../../${location.pathname.split(`/games/`)[1].split(`/`)[0]}.html`},`About the game`),` `,$(`a`,{href:`./licences.txt`},`Licences`)))}var hx=e=>$(`div`,{class:`pack`},...[[`People`,e.people,e.people<12],[`Food`,e.food,e.food<nt(e)],[`Parts`,e.parts,!1],[`Medicine`,e.medicine,!1],[`Bolts`,e.bolts,e.bolts<1],[`Reindeer`,e.herd,e.herd<3],[`You`,`${e.hp}%`,e.hp<55]].map(([e,t,n])=>$(`span`,{class:n?`low`:``},`${e} `,$(`b`,{},String(t))))),gx=e=>e.lanterns.length?$(`div`,{class:`lights`,"aria-label":`Lanterns`},...e.lanterns.map(e=>$(`span`,{},e))):null,_x=(e,t)=>typeof e.act==`function`?e.act(t):e.act,vx=(e,t)=>C8(e.id===`lowtown`&&t.flags.flooded?`lake-district`:e.pic);function yx(){let e=w8;if(e.end)return e5();let t=tt(e);sx($(`h2`,{},e.day<7?`Day ${e.day}. Two ways lead on.`:t.length>1?`Day 7. The road could end here.`:`Day 7. There is one place left to try.`),$(`p`,{class:`soft`},`Tonight ${e.people} people will eat ${nt(e)} food.`,e.day<7&&` The place you pass by goes on without you.`),$(`div`,{class:`two`},...t.map(t=>$(`button`,{class:`place`,onclick:()=>Sx(t)},$(`img`,{src:vx(t,e),alt:``}),$(`span`,{},$(`b`,{},t.name),$(`em`,{},{foot:`On foot`,dive:`Under water`,sled:`By sled`}[_x(t,e)]))))),hx(e),gx(e),e.day===7&&e.flags.launch&&e.parts<6&&$(`p`,{class:`small soft`,style:`margin-top:14px`},`The ship on the screen would need 6 parts. You have ${e.parts}.`))}var bx,xx=(e,t=st(e)[0])=>C8(`${e.pic}-${t}`);function Sx(e){let t=w8,n=e.mission(t),r=t.folk.filter(ft),i=n.pal?(r.find(e=>e.id===bx)??r[0])?.id:void 0,a=()=>sx($(`div`,{class:`hero`},$(`img`,{src:vx(e,t),alt:``})),$(`h2`,{},e.name),$(`p`,{style:`font-size:20px`},e.brief(t)),$(`ul`,{class:`stakes`},...e.stakes(t).map(e=>$(`li`,{},e))),n.pal&&$(`div`,{},$(`h3`,{},`Who comes with you?`),$(`div`,{class:`friends`},...t.folk.map(e=>$(`button`,{class:i===e.id?`friend on`:`friend`,disabled:!ft(e),"aria-pressed":String(i===e.id),onclick:()=>{i=e.id;let t=g8.scrollTop;a(),g8.scrollTop=t}},$(`img`,{src:xx(e),alt:``}),$(`span`,{},$(`b`,{},e.name),e.alive?e.hurt?`hurt, needs a day`:e.heart<=-3?`will not come with you`:e.does:e.gone===`left`?`gone`:`a lantern now`,ft(e)&&st(e)[1]&&$(`em`,{},st(e)[1])))))),$(`div`,{class:`row`},$(`button`,{class:`go`,"data-go":`1`,onclick:()=>{bx=i,x5(e,n,i)}},{foot:`Go in`,dive:`Dive`,sled:`Drive`}[n.act]),$(`button`,{class:`plain`,onclick:yx},`Back to the road`)));a()}function Cx(e,t,n){let r=w8,i=pe(r),a=r.lanterns.length,o=rt(r,e,t,n);if(r.end)return Ex(),e5();let s=[`food`,`parts`,`medicine`].filter(e=>t.loot[e]).map(e=>`${t.loot[e]} ${e===`parts`&&t.loot[e]===1?`part`:e}`).join(`, `);cx(`taiga`,r.seed+r.day),ex(),sx($(`h2`,{},t.fell&&e.id===`day`?`She stops telling it.`:t.fell?`You wake up on the sled.`:`The evening of day ${r.day}`),...o.map(e=>$(`p`,{style:`font-size:20px`},e)),$(`div`,{class:`faces`},...dt(i,r).map(e=>$(`figure`,{},$(`span`,{},$(`img`,{src:xx(e.f,e.mood),alt:``})),$(`figcaption`,{},e.say)))),e.id!==`day`&&$(`p`,{class:`soft`},s?`You bring ${s}.`:`You bring nothing.`),hx(r),r.lanterns.length>a&&gx(r),$(`p`,{style:`margin-top:22px`},$(`button`,{class:`go`,"data-go":`1`,onclick:wx},`Make camp`)))}function wx(){let e=w8,t=ot(e);if(de(`night`),!t)return Tx();e.seen.push(t.id);let n=he(e,t.who),r=(e,t)=>sx($(`div`,{class:`fire`},$(`img`,{src:xx(n,t),alt:`${n.name}, ${t}`}),$(`div`,{},...e)));r([$(`p`,{class:`says`},t.text(e)),$(`div`,{class:`row`},...t.say.map(t=>$(`button`,{class:`plain`,"data-go":`1`,onclick:()=>{let i=n.heart,a=t.so(e),o=n.heart-i,s=n.alive?{glad:`${n.name} is glad.`,angry:`${n.name} is angry.`,worried:`${n.name} is less sure of you.`}[ct(o)]:``;r([$(`p`,{class:`says`},a),!!s&&$(`p`,{class:`small soft`},s),$(`button`,{class:`go`,"data-go":`1`,onclick:Tx},`Sleep`)],n.alive?ct(o):`grieving`)}},t.label)))],ut(e,t))}function Tx(){let e=w8,t=it(e);if(ex(),e.end)return Ex(),e5();if(t.length===1&&!/not/.test(t[0]))return yx();sx($(`h2`,{},`Morning`),...t.map(e=>$(`p`,{style:`font-size:20px`},e)),gx(e),$(`p`,{style:`margin-top:22px`},$(`button`,{class:`go`,"data-go":`1`,onclick:yx},`Go on`)))}function Ex(){let e=w8;try{localStorage.setItem(E8+`-past`,JSON.stringify([...nx(),fe(e)].slice(-9)))}catch{}ex()}function e5(){let e=w8;cx(`taiga`,e.seed),de(`end`);let t=[...e.saga,e.end.text,...pt(e)];sx($(`h1`,{},e.end.title),$(`div`,{class:`saga`},...e.saga.map(e=>$(`p`,{},e)),$(`p`,{style:`color:#ffd9b0`},e.end.text),...pt(e).map(e=>$(`p`,{class:`soft`},e))),hx(e),gx(e),$(`div`,{class:`row`,style:`margin-top:26px`},$(`button`,{class:`go`,onclick:()=>{w8=null,ex(),mx()}},`Another road`),$(`button`,{class:`plain`,onclick:n=>{navigator.clipboard?.writeText(`${e.end.title}

${t.join(`
`)}

Lanterns: ${e.lanterns.join(`, `)}`),n.target.textContent=`Copied`}},`Copy the saga`),window.top===window&&$(`button`,{class:`plain`,onclick:t=>{navigator.clipboard?.writeText(px(e.seed)),t.target.textContent=`The link is copied`}},`Send somebody this road`)))}var t5=new Set,n5={hit:!1,alt:!1,roll:!1},r5={x:0,y:0},i5=!1,a5=-1,o5=-1,s5={x:0,y:0},c5={x:0,y:0},l5=null,u5=!1;addEventListener(`keydown`,e=>{if(l5){if(e.code===`Escape`||e.code===`KeyP`)return v5(!u5);e.repeat||u5||(t5.add(e.code),[`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`].includes(e.code)&&e.preventDefault(),(e.code===`KeyJ`||e.code===`Enter`)&&(n5.hit=!0),(e.code===`KeyK`||e.code===`KeyF`)&&(n5.alt=!0),(e.code===`Space`||e.code===`ShiftLeft`)&&(n5.roll=!0))}}),addEventListener(`keyup`,e=>t5.delete(e.code)),addEventListener(`blur`,()=>{t5.clear(),l5&&!y8.has(`bot`)&&v5(!0)}),addEventListener(`contextmenu`,e=>{l5&&e.preventDefault()});var d5=h8(`#glass`);d5.addEventListener(`pointerdown`,e=>{if(l5){if(e.pointerType===`mouse`){e.button===2?n5.alt=!0:n5.hit=!0,o5=e.pointerId,c5={x:e.clientX,y:e.clientY};try{(d5.requestPointerLock?.())?.catch?.(()=>0)}catch{}}else e.clientX<innerWidth*.5&&a5<0?(a5=e.pointerId,s5={x:e.clientX,y:e.clientY},p5(!0)):o5<0&&(o5=e.pointerId,c5={x:e.clientX,y:e.clientY}),d5.setPointerCapture(e.pointerId)}}),d5.addEventListener(`pointermove`,e=>{if(l5&&!u5){if(e.pointerId===a5){let t=(e.clientX-s5.x)/52,n=(s5.y-e.clientY)/52,r=Math.hypot(t,n);r>1&&(s5.x+=(t-t/r)*52,s5.y-=(n-n/r)*52,t/=r,n/=r),r5={x:t,y:n},p5(!0)}else document.pointerLockElement===d5?l5.view.look(e.movementX*.0032,e.movementY*.0022):e.pointerId===o5&&(l5.view.look((e.clientX-c5.x)*.0068,(e.clientY-c5.y)*.004),c5={x:e.clientX,y:e.clientY})}});for(let e of[`pointerup`,`pointercancel`])d5.addEventListener(e,e=>{let t=e.pointerId;t===a5&&(a5=-1,r5={x:0,y:0},p5(!1)),t===o5&&(o5=-1)});var f5=null,p5=e=>{if(f5??=$(`div`,{class:`nub`},$(`i`)),!e)return f5.remove();f5.isConnected||_8.append(f5),f5.style.left=`${s5.x}px`,f5.style.top=`${s5.y}px`,f5.firstChild.style.transform=`translate(${r5.x*44}px, ${-r5.y*44}px)`};function m5(e){let t=r5.x,n=r5.y,r=(...e)=>e.some(e=>t5.has(e));(r(`KeyA`)||e&&r(`ArrowLeft`))&&--t,(r(`KeyD`)||e&&r(`ArrowRight`))&&(t+=1),(r(`KeyW`)||e&&r(`ArrowUp`))&&(n+=1),(r(`KeyS`)||e&&r(`ArrowDown`))&&--n;let i=navigator.getGamepads?.()[0];if(i){Math.hypot(i.axes[0],i.axes[1])>.2&&(t+=i.axes[0],n-=i.axes[1]),Math.hypot(i.axes[2]??0,i.axes[3]??0)>.2&&l5.view.look(i.axes[2]*.045,i.axes[3]*.02);let e=e=>i.buttons[e]?.pressed,r=i.was??g5;e(2)&&!r[2]&&(n5.hit=!0),(e(3)||e(7))&&!r[3]&&(n5.alt=!0),(e(0)||e(1))&&!r[0]&&(n5.roll=!0),g5=[!!(e(0)||e(1)),!1,!!e(2),!!(e(3)||e(7))],_5=!!e(0)}let a=Math.hypot(t,n);a>1&&(t/=a,n/=a);let o={hit:n5.hit,alt:n5.alt,roll:n5.roll,hold:i5||t5.has(`Space`)||_5};n5={hit:!1,alt:!1,roll:!1};{let e=l5.g;o.alt&&e instanceof l&&e.me.st!==`free`&&h5++<24?(n5.alt=!0,o.alt=!1):o.alt&&(h5=0)}if(e)return{x:-t,z:n,...o};let s=l5.view.yaw;return{x:Math.sin(s)*n-Math.cos(s)*t,z:Math.cos(s)*n+Math.sin(s)*t,...o,look:s}}var h5=0,g5=[],_5=!1;function v5(e){u5!==e&&l5&&(u5=e,t5.clear(),document.exitPointerLock?.(),e?(g8.className=`page`,g8.replaceChildren($(`div`,{class:`col`},$(`h2`,{},`The wind waits.`),$(`p`,{class:`soft`},b8?`Left thumb moves, right thumb looks round.`:`WASD moves. The mouse looks round. Left button or J strikes, right button or K shoots, Space rolls (under water: rises). With a gamepad: X strikes, Y shoots, A rolls.`),$(`div`,{class:`row`},$(`button`,{class:`go`,onclick:()=>v5(!1)},`Go on`)),ox()))):(g8.className=``,g8.replaceChildren()))}var y5={kneel:e=>`${e.who} is on one knee. Strike, or walk away.`,down:()=>`Your friend is down. Stand by them.`,raised:e=>`${he(w8,e.who).name} is up again.`,lost:e=>`${he(w8,e.who).name} is gone.`,full:()=>`You cannot carry more. Back to the sled.`,poor:()=>`You do not have 3 food to give.`,saved:()=>`The last wolf runs. It looks at you for the first time.`,wave:e=>[`They are coming.`,`More of them.`,`They have not had enough.`,`Everything they have left.`][(e.n??1)-1],halt:()=>`“HALT.” Stand still.`,pass:()=>`“Pass, please.”`,tide:()=>`The river is coming in. Get to high ground.`,ebb:()=>`The river goes out again.`,charge:()=>`It draws breath. Get behind a stone.`,grind:()=>`Something of stone has moved. Look at it.`,sink:()=>`You are sinking. Move.`,slide:()=>`The mountain lets go.`,bury:()=>`It is on you. Faster.`,through:e=>e.n?`Cold again. Home.`:`Warm. The water is warm.`,hear:()=>`Something has heard you. Be still.`,lose:()=>`It turns away.`,crack:()=>`Now, while it is bent.`,herd:()=>`A reindeer is gone.`,fallen:()=>`You fall.`,sunk:()=>`The ice takes the bike.`,crash:()=>void 0},b5={"dam-open":`The gates grind open. The whole valley hears it.`,"dam-held":`The turbine turns. Far below, a window lights.`,"plant-sealed":`Water falls into the core.`,"plant-stripped":`The rods come out singing. Run.`,"fed-sick":`Three sacks by the door.`,"robbed-sick":`The box is lighter than you thought. They have seen you.`,archive:`WE ARE SORRY FOR THE DELAY`,"freed-herd":`The ropes fall. They know you.`,bell:`The bell rings, green and slow.`,capped:`The black thread stops.`,relieved:`The bell rings for the end of the shift. They lower their weapons.`,armoury:`The seal breaks. They have your face now.`,outfall:`The great pipe coughs, and is quiet.`,"freed-1":`“Thank you,” somebody says, quite clearly.`,"freed-2":`“Which of them hurt you?” asks the second. “Point.”`,"freed-3":`The third says nothing. It is already running.`,"let-sleep":`The hum stops.`,woken:`“Have things improved?”`,"star-out":`It goes out like an eye closing.`,"star-kept":`It steadies. It is almost kind.`,adrift:`The cable goes. The island is moving. Get to the sled.`,"child-1":`A small hand, very cold.`,"child-2":`“Is it thunder?” You say that it is thunder.`,"child-3":`He wants to go back for his hat. You do not let him.`,lantern:`It burns well here.`};async function x5(e,t,n){let r=w8;sx($(`h2`,{},e.name),$(`p`,{class:`soft`},`The wind is getting up.`)),v8.className=`black`,await new Promise(e=>setTimeout(e,60));let i=n?he(r,n):void 0,a=t.act===`foot`?new l(T(t.site,t.wants),{pal:i&&{id:i.id,skill:i.skill},bolts:t.bolts,hp:e.id===`day`?100:r.hp,stores:r.food}):t.act===`dive`?new E({id:t.site,seed:t.wants.seed,eels:t.eels,rich:t.wants.rich,air:46}):new O({id:t.site,seed:t.wants.seed,herd:r.herd,riders:t.riders??5,friends:t.friends,length:t.length,bolts:t.bolts});a instanceof l||(a.me.hp=r.hp),a.guard=ee[M.winter],S5(a,a instanceof l?new c8(x8,a,{lanterns:r.lanterns.length,lit:r.flags.lit&&(e.id===`lowtown`||e.id===`light`),blossom:r.flags.blossom}):a instanceof E?new d8(x8,a):new f8(x8,a,{lanterns:r.lanterns.length}),t,t=>Cx(e,t,n))}function S5(e,n,r,i){l5={view:n,g:e},u5=!1,g8.replaceChildren(),g8.className=``,_8.hidden=!1,v8.className=``,T8=null,le(e instanceof E?`deep`:`land`),n5={hit:!1,alt:!1,roll:!1},t5.clear(),i5=!1,r5={x:0,y:0};let a=e instanceof l?e:null,o=e instanceof E?e:null,s=e instanceof O?e:null,c=a?a.site.hint:(o??s).hint,u=$(`i`),d=$(`i`),f=$(`i`),p=$(`div`),_=$(`div`,{class:`tell`}),v=$(`div`,{class:`aim`},r.aim,$(`small`,{},c)),y=$(`div`),b=(e,t,n,r=!1)=>{let i=$(`button`,{class:e},t);i.addEventListener(`pointerdown`,e=>{e.preventDefault(),n5[n]=!0,r&&(i5=!0),i.classList.add(`down`)});for(let e of[`pointerup`,`pointercancel`,`pointerleave`])i.addEventListener(e,()=>{r&&(i5=!1),i.classList.remove(`down`)});return i},x=b8?s?$(`div`,{class:`pads`},b(`a`,`Strike`,`hit`),b(`b`,`Shoot`,`alt`)):o?$(`div`,{class:`pads`},b(`a`,`Rise`,`roll`,!0),b(`b`,`Dash`,`hit`)):$(`div`,{class:`pads`},b(`a`,`Strike`,`hit`),b(`b`,`Roll`,`roll`),b(`c`,`Shoot`,`alt`)):$(`div`,{class:`keys`},s?`A D steer, W faster, S slower, J strike, K shoot`:o?`WASD swim, hold Space to rise, J dash`:`WASD move, J or click strike, K or right click shoot, Space roll`),S=a?`foot`:o?`dive`:`sled`,C=e.me.x,w=n.yaw,T=a?.bolts??s?.bolts??0,D=new Set,k=b8,A=ix(S)||y8.has(`bot`)?[]:a?[[k?`Left thumb: walk`:`W A S D: walk`,()=>a.me.v>2&&a.t>1.2],[k?`Right thumb: look round`:`Mouse: look round`,()=>Math.abs(n.yaw-w)>.35],[`Stand by a glowing sack or crate to gather it`,()=>a.load>0],[k?`Strike`:`J or left button: strike. The third blow is the heavy one`,()=>a.me.st===`swing`],[k?`Roll: nothing touches you while you roll`:`Space: roll. Nothing touches you while you roll`,()=>a.me.st===`roll`],...T&&!a.stand?[[k?`Shoot: a bolt each`:`K or right button: shoot. A bolt each`,()=>a.bolts<T]]:[],...a.stand?[]:[[`When you have enough, stand by the sled to leave`,()=>a.leaving>0]]]:o?[[k?`Left thumb: swim. Slow strokes are not heard`:`W A S D: swim. Slow strokes are not heard`,()=>o.me.v>1.5],[k?`Hold Rise to go up`:`Hold Space to go up`,()=>o.me.vy>1],[`Hover by a glowing thing to take it`,()=>o.load>0],[`Bubbles from the ground are air`,()=>o.air<o.tank*.55],[`Go back up to the raft before the air ends`,()=>o.leaving>0]]:[[k?`Left thumb: steer`:`A and D: steer`,()=>Math.abs(s.me.x-C)>1.6],[k?`Thumb up: faster. Down: slower`:`W: faster. S: slower`,()=>s.me.v>19||s.me.v<14],[k?`Strike whoever rides beside you`:`J or left button: strike whoever rides beside you`,()=>s.me.st===`swing`]],j=$(`div`,{class:`lesson`,role:`status`}),M=t=>{if(!A.length||e.t<1)return;A.forEach(([,e],t)=>{!D.has(t)&&e()&&(D.add(t),N=.5)}),N-=t;let n=A.findIndex((e,t)=>!D.has(t)),r=n<0||N>0?``:A[n][0];j.textContent!==r&&(j.textContent=r,j.className=r?`lesson on`:`lesson`),n<0&&(ix(S,!0),A.length=0)};_8.replaceChildren(y,$(`div`,{class:`bars`},$(`div`,{class:`bar`},u),!a?.stand&&$(`div`,{class:`bar cold`},d),a?.pal&&$(`div`,{class:`bar pal`},f)),$(`div`,{class:`haul`},p,$(`button`,{onclick:()=>v5(!0)},`Pause`)),v,_,x,j),setTimeout(()=>{v.style.opacity=`0`},8500);let N=0,ee=0,te=performance.now(),ne=0,re=0,ie=0,ae=!1,oe=``,se=!1,ce=y8.get(`bot`),P=ce?a?m(a,ce,(y8.get(`deed`)??``).split(`,`),1,y8.has(`strike`)):o?h(o,ce,(y8.get(`deed`)??``).split(`,`)):g(s,ce):null,F=Number(y8.get(`speed`)??1),ue=e=>{!e||e===oe&&ne>0||(oe=e,_.textContent=e,_.style.opacity=`1`,ne=3.4)},fe=new Map,I=(e,t,n,r,i=0,a=!1)=>{let o=fe.get(e),s=t?r():null;if(!s?.on){o&&(o.hidden=!0);return}o||(o=$(`div`,{class:`tag`},$(`span`),$(`i`)),fe.set(e,o),y.append(o)),o.hidden=!1,o.className=a?`tag far`:`tag`,o.firstChild.textContent=n;let c=o.lastChild;c.hidden=i<=0,c.style.transform=`scaleX(${Math.min(1,i)})`,o.style.left=`${Math.max(n.length*4+16,Math.min(innerWidth-n.length*4-16,s.x))}px`,o.style.top=`${Math.max(v.style.opacity===`0`?110:v.offsetTop+v.offsetHeight+46,s.y)}px`},pe=r=>{if(l5?.g!==e)return;requestAnimationFrame(pe);let c=Math.max(0,r-te);if(te=r,u5)return;let l=Math.min(.1,c/1e3);x8.pace(c),re>0&&(re-=l,l*=.12),ee+=l*F;let m=0;for(;ee>=.016666666666666666&&m++<40;){ee-=t,e.step(P?P():m5(!!s));for(let t of e.events)n.happen(t),de(t.t),t.t===`kill`&&!s&&(re=Math.max(re,(t.n??1)>1?.09:.05)),t.t===`blood`&&t.who===`me`&&(ie=.22),ue(t.t===`deed`?b5[t.who]:y5[t.t]?.(t));e.events.length=0}if(M(l),n.update(l),x8.draw(l,n.focus.x,n.focus.y,n.focus.z),(ne-=l)<0&&(_.style.opacity=`0`),ie-=l,v8.className=ae?`black`:ie>0||e.me.hp<25&&Math.sin(r/160)>.6?`red`:``,u.style.transform=`scaleX(${Math.max(0,e.me.hp/100)})`,d.style.transform=`scaleX(${a?a.left/a.site.storm:o?o.air/o.tank:1-s.me.s/s.length})`,a?.pal&&(f.style.transform=`scaleX(${a.pal.hp/a.pal.max})`),p.textContent=[e.loot.food&&`${e.loot.food} food`,e.loot.parts&&`${e.loot.parts} ${e.loot.parts>1?`parts`:`part`}`,e.loot.medicine&&`${e.loot.medicine} medicine`,!o&&`${(a??s).bolts} ${(a??s).bolts===1?`bolt`:`bolts`}`].filter(Boolean).join(`, `),a){let e=a.me,t=t=>Math.hypot(t.x-e.x,t.z-e.z);for(let e of a.marks)I(e,!e.done&&!e.shut&&t(e)<34,t(e)<10?e.label:e.label.split(`:`)[0],()=>n.at(e.x,2.5,e.z),e.got/e.hold,t(e)>10);for(let e of a.caches)I(e,!e.done&&e.got>0&&t(e)<2,`${e.n} ${e.n===1&&e.good!==`food`&&e.good!==`medicine`?e.good.slice(0,-1):e.good}`,()=>n.at(e.x,1.1,e.z),e.got/.8);let r=a.site.props[0];I(r,!a.stand&&(t(r)<9||a.left<40||a.load>4),a.leaving>0?`Leaving`:a.site.rain?`The green door`:`The sled`,()=>n.at(r.x,2.4,r.z),a.leaving,t(r)>9),a.pal&&I(a.pal,a.pal.st===`down`,`${he(w8,a.palSpec.id).name}: stand here`,()=>n.at(a.pal.x,1.2,a.pal.z),a.pal.from/1.7);for(let e of a.foes)e.k===`mammoth`&&e.st!==`dead`&&I(e,t(e)<30&&e.hp<e.max,` `,()=>n.at(e.x,4.6,e.z),e.hp/e.max);!se&&a.left<30&&!a.stand&&(se=!0,ue(a.site.rain?`The whole sky is coming down. The green door!`:`The weather is closing. Get to the sled.`))}if(o){let e=o.me,t=t=>Math.hypot(t.x-e.x,t.z-e.z);for(let e of o.marks)I(e,!e.done&&t(e)<24,e.label.split(t(e)<8?`~`:`:`)[0],()=>n.at(e.x,e.y+1.2,e.z),e.got/e.hold);for(let e of o.caches)I(e,!e.done&&e.got>0,`${e.n} ${e.n===1&&e.good!==`food`&&e.good!==`medicine`?e.good.slice(0,-1):e.good}`,()=>n.at(e.x,e.y+1.2,e.z),e.got/.7);for(let[r,i]of o.throats.entries())I(i,r===1==e.z<-15&&(t(i)<26||o.air<24),r?`Back through the hole`:`The hole`,()=>n.at(i.x,i.y,i.z));I(o,!(o.throats.length&&e.z<-15)&&(o.air<22||o.load>4||t({x:0,z:0})<5),o.leaving>0?`Leaving`:`The raft`,()=>n.at(0,-.4,0),o.leaving),o.air<12&&!se&&(se=!0,ue(`Air. Go up.`)),o.air>20&&(se=!1)}s&&s.spec.id===`fells`&&I(s,s.slide>s.me.s-60,`The snow: ${Math.max(0,Math.round(s.me.s-s.slide))} m behind`,()=>n.at(s.me.x,3.4,s.me.s));let h=[...fe.values()].filter(e=>!e.hidden).sort((e,t)=>parseFloat(e.style.top)-parseFloat(t.style.top)),g=[];for(let e of h){let t=parseFloat(e.style.left),n=(e.textContent.length*8+24)/2,r=parseFloat(e.style.top);for(let[e,i,a]of g)Math.abs(e-t)<n+a&&r<i+36&&(r=i+36);e.style.top=`${r}px`,g.push([t,r,n])}if(e.over&&!ae){ae=!0,v8.className=`black`;let t=e.outcome();ix(S,!0),setTimeout(()=>{l5=null,document.exitPointerLock?.(),le(`camp`),v8.className=``,i(t)},750)}};for(let r=Number(y8.get(`skip`)??0)*60;r>0&&!e.over;r--){e.step(P?P():m5(!!s));for(let t of e.events)(r<240||t.t===`kill`)&&n.happen(t);e.events.length=0,r%4==0&&n.update(t*4)}te=performance.now(),x8.shake=0,requestAnimationFrame(pe),Object.assign(window,{game:e,view:n,stage:x8})}addEventListener(`resize`,()=>x8.size());var C5=performance.now(),w5=null,T5=e=>{if(requestAnimationFrame(T5),e-C5<30||y8.has(`still`)&&w5===T8)return;w5=T8;let t=Math.max(0,Math.min(.1,(e-C5)/1e3));C5=e,l5||!T8||document.hidden||(T8.update(t),x8.draw(t,T8.focus.x,T8.focus.y,T8.focus.z))};requestAnimationFrame(T5);var E5=y8.get(`at`);if(E5&&R.some(e=>e.id===E5)){w8=ve(Number(y8.get(`seed`)??3),`seed`),w8.bolts=9,w8.parts=9;for(let e of(y8.get(`flags`)??``).split(`,`))e&&(w8.flags[e]=!0);for(let e=0;e<Number(y8.get(`dead`)??0);e++)w8.lanterns.push([`Aud`,`Corm`,`Liv`,`Stig`,`Tove`,`Wim`,`Gro`][e%7]);let e=Te(E5);w8.day=e.layer+1,x5(e,e.mission(w8),e.mission(w8).pal?y8.get(`pal`)??`ysolt`:void 0)}else mx();