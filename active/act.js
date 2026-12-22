/* =====================================================================================
   ACTIVE COMBAT PROTOTYPE (deepshift/active/): a test of fully active fights, to compare with v2.
   One floor, two creatures. The miner runs left and right, strikes (a three-hit chain), rolls and
   casts one spell, Fireball. A roll goes through blows; a roll just as a blow lands is Perfect:
   slow motion, a breath back, mana, and the next strike crits.
   It reuses v2's art kit, a World 1 floor, the miner and the creatures. v2's own loop never
   starts, and nothing is saved.
   Source of the prototype: `python3 active/build.py` (from the repo root) inlines this file into a
   copy of v2/index.html and writes active/index.html. Rebuild after v2's art changes.
   ===================================================================================== */
save=function(){};
const AQ={spd:3.1,hp:100,sta:3,staR:1.2,
  // the chain: two quick swings, then a big one that knocks back (and staggers a rat out of its wind-up)
  sw:[{wu:.07,act:.08,rec:.18,d:11,reach:1.05,kb:.12},{wu:.07,act:.08,rec:.18,d:11,reach:1.05,kb:.12},{wu:.14,act:.1,rec:.34,d:22,reach:1.2,kb:.8,big:1}],
  chain:.42,flinchCd:1,roll:{T:.36,dist:1.9,inv:.3,perf:.17,cost:1},
  mana0:20,fire:{cost:50,cast:.24,v:8.5,d:26,burn:3,burnD:3},manaHit:7,manaPerf:30,manaT:.8,
  crit:2,critT:1.8,open:1.5,slowT:.5,slowK:.3,stop:.05,land:.1};
const AEN={
  // darts in, bites with a long lunge, then hops back out of reach
  rat:{n:'Tunnel Rat',hp:85,spd:2.6,r:.34,want:1.3,bar:1.12,
    atk:[{k:'bite',wind:.5,act:.16,rec:.55,lunge:1.3,z:[.15,1.85],reach:1.75,d:12,kb:.5,p:1}]},
  // slow and heavy; blows don't stop it. A pound covers a wide strip, then leaves it stuck and open
  brute:{n:'Mole Brute',hp:280,spd:1.15,r:.56,want:1.2,bar:1.62,poise:1,
    atk:[{k:'swipe',atk:'swipe',wind:.72,act:.16,rec:.6,z:[.25,1.65],reach:1.5,d:18,kb:.6,p:.6},
      {k:'pound',atk:'pound',wind:1.05,act:.18,rec:1.3,z:[-.7,2.3],reach:2.0,d:30,kb:1.1,p:.4,open:1}]}};
const ALEN=11,eo=k=>1-(1-clamp(k,0,1))**2;
let A=null,aLast=0,aFps=.016,aSlowT=0;

/* ---- the floor: a short World 1 tunnel with three lamp posts, nothing else in it ---- */
function arenaFloor(D){const orig=Math.random;Math.random=mulb(D*7919+5);try{const len=ALEN;
  return {kind:'mine',len,veins:[],cart:{x:-99},lift:{x:-99},gate:{x:-99},beams:[1.9,5.5,9.1].map(x=>({x,lamp:true})),
    blot:Array.from({length:Math.round(len*7)},()=>[rand(0,len),rand(.15,3),rand(.15,.5),Math.random()]),
    stal:(()=>{const a=[];for(let s=0;s<len;s+=rand(.35,1))a.push([s,rand(.25,.95),rand(.12,.3)]);return a})(),
    roots:Array.from({length:Math.round(len*.6)},()=>[rand(0,len),rand(.4,1.2),rand(0,7)]),gl:Array.from({length:Math.round(len*1.2)},()=>[rand(0,len),rand(.6,2.8),ri(0,3),rand(0,7)]),
    motes:Array.from({length:40},()=>[rand(0,len),rand(.2,3),rand(0,7)]),far:farPts(len,.35,.5,1.8,1.1),stones:Array.from({length:Math.round(len*3)},()=>[rand(0,len),rand(.1,.6),rand(.04,.1)]),
    D,quota:1e300,timeMax:1e9,time:1e9,mined:0,done:false}}finally{Math.random=orig}}

function aMkFoe(k,x,face,delay,sc){const e=AEN[k],hp=Math.round(e.hp*sc);return {k,x,face,hp,max:hp,st:'hide',t:-delay,em:0,seed:Math.random()*9,atk:null,zone:null,hit:0,stun:0,hurt:0,flash:0,burn:0,burnT:0,dead:0,deadT:0,walk:0,back:0,open:0,lag:1,kb:0}}
function actNew(round){F=arenaFloor(2);WD=F;scene='mine';
  const sc=1+.15*(round-1);
  A={t:0,round,phase:'ready',end:null,endT:0,card:0,slow:0,stop:0,shake:0,flash:0,lastWind:-9,dm:sc,
    p:{x:ALEN/2,vx:0,face:1,hp:AQ.hp,max:AQ.hp,sta:AQ.sta,mana:AQ.mana0,sw:null,swQ:0,swN:0,swEnd:-9,roll:null,cast:null,hurt:0,inv:0,crit:0,fr:0,mv:false,mw:0,kb:0,idle:0},
    foes:[aMkFoe('rat',ALEN-1.6,-1,.5,sc),aMkFoe('brute',1.6,1,1.9,sc)],shots:[],pops:[],parts:[],in:{L:0,R:0,st:0,last:0,lastT:-9}};
  camX=clamp(A.p.x-VW/2,0,Math.max(0,ALEN-VW))}

/* ---- input: the walk discs, Roll, Strike and the Fireball. A thumb can slide from one to the next ---- */
const ACTL=[['mvL','L'],['mvR','R'],['fgd','roll'],['fst','strike'],['sp0','spell']];
const aPtr=new Map();
function aHitT(x,y){let best=null,bd=1e9;for(const [id,c] of ACTL){const r=$(id).getBoundingClientRect();if(!r.width)continue;const cx=r.left+r.width/2,cy=r.top+r.height/2,rad=r.width/2+10,d=(x-cx)**2+(y-cy)**2;if(d<=rad*rad&&d<bd){bd=d;best=c}}return best}
function aBtn(c,on){const id=(ACTL.find(q=>q[1]===c)||[])[0];if(id)$(id).classList.toggle(c==='L'||c==='R'?'on':'dn',!!on)}
function aPress(c){if(!A||A.phase!=='fight')return;const I=A.in;
  if(c==='L'||c==='R'){I[c]=1;I.last=c==='L'?-1:1}else if(c==='strike'){I.st=1;aStrike()}else if(c==='roll')aRoll();else if(c==='spell')aCast();aBtn(c,1)}
function aRel(c){if(!A)return;const I=A.in;if(c==='L'||c==='R'){I[c]=0;I.lastT=A.t}else if(c==='strike')I.st=0;aBtn(c,0)}
addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('#acard'))return;e.stopPropagation();e.preventDefault();const c=aHitT(e.clientX,e.clientY);aPtr.set(e.pointerId,c);if(c)aPress(c)},true);
// a thumb sliding onto Walk or Strike takes it up; Roll and the Fireball need their own tap, so a slide across them never fires one
addEventListener('pointermove',e=>{if(!aPtr.has(e.pointerId))return;e.stopPropagation();const o=aPtr.get(e.pointerId),h=aHitT(e.clientX,e.clientY),c=h==='L'||h==='R'||h==='strike'?h:null;if(c!==o){if(o)aRel(o);aPtr.set(e.pointerId,c);if(c)aPress(c)}},true);
const aUp=e=>{if(!aPtr.has(e.pointerId))return;e.stopPropagation();const o=aPtr.get(e.pointerId);aPtr.delete(e.pointerId);if(o)aRel(o)};
addEventListener('pointerup',aUp,true);addEventListener('pointercancel',aUp,true);
addEventListener('contextmenu',e=>e.preventDefault(),true);
const AK={ArrowLeft:'L',KeyA:'L',ArrowRight:'R',KeyD:'R',KeyJ:'strike',Space:'strike',KeyK:'roll',ShiftLeft:'roll',ShiftRight:'roll',KeyL:'spell',KeyF:'spell'};
addEventListener('keydown',e=>{e.stopPropagation();if(!A)return;if(A.phase!=='fight'||A.card){if(e.code==='Enter'||e.code==='Space'){e.preventDefault();const b=document.querySelector('#acard .go');if(b&&!e.repeat)b.click()}return}
  const c=AK[e.code];if(!c)return;e.preventDefault();if(!e.repeat)aPress(c)},true);
addEventListener('keyup',e=>{e.stopPropagation();const c=AK[e.code];if(c)aRel(c)},true);
addEventListener('blur',()=>{if(A)['L','R','strike'].forEach(aRel)});

/* ---- the miner ---- */
const aBusy=()=>A.p.hurt>0||!!A.end;
const aPInv=()=>A.p.inv>0||!!(A.p.roll&&A.p.roll.t<AQ.roll.inv);
function aStrike(){const p=A.p;if(aBusy()||p.cast)return;if(p.roll||p.sw){p.swQ=1;return}aSwing(A.t-p.swEnd<AQ.chain?p.swN:0)}
function aSwing(i){const p=A.p,I=A.in,d=I.L&&I.R?I.last:I.R?1:I.L?-1:0;
  if(d)p.face=d;else{const f=aNear();if(f&&Math.sign(f.x-p.x)!==p.face&&Math.abs(f.x-p.x)<1.9&&!A.foes.some(o=>aSolid(o)&&(o.x-p.x)*p.face>0&&Math.abs(o.x-p.x)<1.5))p.face=-p.face}
  p.sw={i,t:0,hit:new Set()};p.swQ=0;p.swN=(i+1)%3;if(AQ.sw[i].big)sfx('tick')}
function aRoll(){const p=A.p,I=A.in;if(aBusy()||p.roll||p.cast)return;
  if(p.sw){const W=AQ.sw[p.sw.i];if(p.sw.t>=W.wu&&p.sw.t<W.wu+W.act)return}// not out of the blow itself
  if(p.sta<AQ.roll.cost){aPop(p.x,1.9,'No breath','#e8d6a8',.26,1);return}
  const held=I.L&&I.R?I.last:I.R?1:I.L?-1:0,dir=held||(A.t-I.lastT<.3&&I.last?I.last:p.face);
  p.sta-=AQ.roll.cost;p.sw=null;p.swQ=0;p.roll={t:0,dir,x0:p.x,perf:0};p.face=dir;aBurst(p.x,.05,'#a89070',5);sfx('tick')}
function aCast(){const p=A.p;if(aBusy()||p.roll||p.cast)return;if(p.mana<AQ.fire.cost){aPop(p.x,1.9,'No mana','#a8d4f0',.26,1);return}
  if(p.sw){const W=AQ.sw[p.sw.i];if(p.sw.t<W.wu+W.act)return;p.sw=null}
  p.mana-=AQ.fire.cost;p.cast={t:0};p.swQ=0}
function aShoot(){const p=A.p;A.shots.push({x:p.x+p.face*.55,y:.95,dir:p.face,t:0});sfx('good')}
function aPlayer(dt){const p=A.p,I=A.in;
  p.inv=Math.max(0,p.inv-dt);p.crit=Math.max(0,p.crit-dt);
  if(p.sta<AQ.sta&&!p.roll)p.sta=Math.min(AQ.sta,p.sta+dt/AQ.staR);
  if(!A.end)p.mana=Math.min(100,p.mana+AQ.manaT*dt);
  if(p.kb){const s=Math.sign(p.kb)*Math.min(Math.abs(p.kb),dt*7);p.x+=s;p.kb-=s;if(Math.abs(p.kb)<1e-3)p.kb=0}
  if(p.hurt>0||A.end){p.hurt=Math.max(0,p.hurt-dt);p.vx=0;p.mv=false;p.mw+=(0-p.mw)*Math.min(1,dt*11);aClampP();return}
  const dir=I.L&&I.R?I.last:I.R?1:I.L?-1:0;
  if(p.roll){const R=p.roll,T=AQ.roll.T,k0=eo(R.t/T);R.t=Math.min(T,R.t+dt);p.x+=R.dir*AQ.roll.dist*(eo(R.t/T)-k0);aClampP(true);p.mv=false;p.mw=0;
    if(R.t>=T){p.roll=null;aClampP();if(p.swQ||I.st)aSwing(A.t-p.swEnd<AQ.chain?p.swN:0)}return}
  if(p.cast){p.cast.t+=dt;p.vx=0;p.mv=false;if(p.cast.t>=AQ.fire.cast){aShoot();p.cast=null}return}
  let spdK=1;
  if(p.sw){const s=p.sw,W=AQ.sw[s.i];s.t+=dt;const a0=W.wu,a1=W.wu+W.act;
    if(s.t>=a0&&s.t<a1+dt)aHits(s,W);
    if(s.t>=a1){p.swEnd=A.t;const want=p.swQ||I.st;if(want&&!W.big&&s.t>=a1+W.rec*.35)aSwing(p.swN);else if(s.t>=a1+W.rec){p.sw=null;if(want)aSwing(p.swN)}}
    spdK=p.sw&&p.sw.t<a1?.2:.45}
  if(dir){if(!p.sw)p.face=dir;p.idle=0}else p.idle+=dt;
  const tv=dir*AQ.spd*spdK;p.vx+=(tv-p.vx)*Math.min(1,dt*18);p.x+=p.vx*dt;p.mv=Math.abs(p.vx)>.4;if(p.mv)p.fr+=dt*8.8*Math.sqrt(Math.abs(p.vx)/2.4);
  p.mw+=((p.mv?1:0)-p.mw)*Math.min(1,dt*11);aClampP();
  // standing still: he turns to face the nearest creature
  if(!dir&&!p.sw&&p.idle>.2){const f=aNear();if(f&&Math.abs(f.x-p.x)<3.4)p.face=Math.sign(f.x-p.x)||p.face}}
const aSolid=f=>!f.dead&&f.st!=='hide'&&f.st!=='emerge';
function aClampP(roll){const p=A.p;if(!roll)A.foes.forEach(f=>{if(!aSolid(f))return;const d=p.x-f.x,mn=AEN[f.k].r+.28;if(Math.abs(d)<mn){p.x=f.x+(d>=0?1:-1)*mn;if(p.vx*(d>=0?-1:1)>0)p.vx=0}});p.x=clamp(p.x,.45,ALEN-.45)}
function aNear(){let b=null,bd=1e9;A.foes.forEach(f=>{if(!aSolid(f))return;const d=Math.abs(f.x-A.p.x);if(d<bd){bd=d;b=f}});return b}
function aHits(s,W){const p=A.p;A.foes.forEach(f=>{if(!aSolid(f)||s.hit.has(f))return;const rel=(f.x-p.x)*p.face,r=AEN[f.k].r;if(rel>-r*.6&&rel<W.reach+r){s.hit.add(f);
  const crit=p.crit>0;if(crit)p.crit=0;aDmg(f,W.d*(crit?AQ.crit:1)*(f.open>0?AQ.open:1),{crit,big:W.big,kb:W.kb*p.face})}})}

/* ---- the creatures ---- */
function aDmg(f,d,o){if(f.dead)return;const e=AEN[f.k];d=Math.max(1,Math.round(d*(o.burn?1:rand(.92,1.08))));f.lag=Math.max(f.lag,f.hp/f.max);f.hp-=d;f.flash=o.burn?.06:.12;if(!o.burn)f.hurt=1;
  aPop(f.x,e.bar+.3,String(d),o.crit?'#ffd23a':o.burn?'#f4a040':f.open>0?'#ffe08a':'#fff3dc',o.crit?.44:o.burn?.24:.32);
  if(!o.burn){A.p.mana=Math.min(100,A.p.mana+AQ.manaHit);A.stop=Math.max(A.stop,o.big||o.crit||o.fire?.08:AQ.stop);A.shake=Math.max(A.shake,o.big||o.fire?7:3);aBurst(f.x,e.bar*.5,f.k==='rat'?'#8a7666':'#7e6352',o.big?10:6);sfx(o.crit?'perfect':'hit')}
  if(o.crit)aPop(f.x,e.bar+.85,'Crit!','#ffd23a',.3,1);
  if(o.kb)f.kb+=o.kb*(e.poise?.3:1);
  // what a blow interrupts: a rat flinches unless it is committed to a bite; the Brute only stops for a Fireball (or a big blow while it walks)
  if(f.st==='wind'){if(o.fire||(o.crit&&!e.poise)){f.stun=Math.max(f.stun,.5);f.fl=A.t;aPop(f.x,e.bar+.85,'Stopped!','#ffd23a',.3,1);aCancel(f)}}
  else if(f.st==='walk'&&A.t-(f.fl||-9)>AQ.flinchCd&&(!e.poise||o.big||o.fire)){f.stun=Math.max(f.stun,o.big||o.fire?.4:.18);f.fl=A.t}
  if(f.hp<=0){f.hp=0;f.dead=1;f.deadT=0;f.st='dead';f.burn=0;f.zone=null;aBurst(f.x,e.bar*.5,'#c8b49a',14);sfx('good')}}
function aCancel(f){if(f.st==='wind'){f.st='walk';f.t=0;f.zone=null;f.atk=null}}
const aInZone=(x,z)=>!!z&&x>=z[0]-.22&&x<=z[1]+.22;
function aWind(f,a){f.st='wind';f.t=0;f.atk=a;f.hit=0;A.lastWind=A.t;const z0=f.x+f.face*a.z[0],z1=f.x+f.face*a.z[1];f.zone=[clamp(Math.min(z0,z1),0,ALEN),clamp(Math.max(z0,z1),0,ALEN)]}
function aPerfect(f){const p=A.p,R=p.roll;if(!R||R.perf||R.t>AQ.roll.perf)return;if(!(aInZone(R.x0,f.zone)||aInZone(p.x,f.zone)))return;
  R.perf=1;A.perfN=(A.perfN||0)+1;A.slow=AQ.slowT;p.sta=Math.min(AQ.sta,p.sta+1);p.mana=Math.min(100,p.mana+AQ.manaPerf);p.crit=AQ.critT;aPop(p.x,1.95,'Perfect!','#ffd23a',.36,1);sfx('perfect')}
function aHitP(f,a){const p=A.p;f.hit=1;const d=Math.max(1,Math.round(a.d*A.dm*rand(.92,1.08)));p.hp=Math.max(0,p.hp-d);p.inv=.7;p.hurt=.3;p.sw=null;p.swQ=0;p.cast=null;p.kb=(Math.sign(p.x-f.x)||f.face)*a.kb;
  A.shake=Math.max(A.shake,a.d>20?10:6);A.flash=.35;aPop(p.x,1.75,'-'+d,'#ff9a7a',.34);sfx('miss');if(p.hp<=0)aEnd('lost')}
function aStep(f,v,dt){const e=AEN[f.k],p=A.p;let nx=f.x+v*dt;const mn=e.r+.28;
  if(!p.roll&&Math.abs(nx-p.x)<mn&&Math.abs(f.x-p.x)>=mn-1e-3)nx=p.x+(f.x>p.x?mn:-mn);
  A.foes.forEach(o=>{if(o===f||!aSolid(o))return;const m2=e.r+AEN[o.k].r;if(Math.abs(nx-o.x)<m2&&Math.abs(f.x-o.x)>=m2-1e-3)nx=o.x+(f.x>o.x?m2:-m2)});
  f.x=clamp(nx,.4,ALEN-.4);f.walk+=Math.abs(v)*dt*7}
const pickW=a=>{let r=Math.random()*a.reduce((s,q)=>s+q.p,0);for(const q of a){r-=q.p;if(r<=0)return q}return a[a.length-1]};
function aFoe(f,dt){const e=AEN[f.k],p=A.p;
  if(f.dead){f.deadT+=dt;return}
  f.hurt=Math.max(0,f.hurt-dt*4);f.flash=Math.max(0,f.flash-dt);f.lag=Math.max(f.hp/f.max,f.lag-dt*.6);
  if(f.kb){const s=Math.sign(f.kb)*Math.min(Math.abs(f.kb),dt*6);aStep(f,s/dt,dt);f.kb-=s;if(Math.abs(f.kb)<1e-3)f.kb=0}
  if(f.burn>0){f.burn-=dt;f.burnT+=dt;if(f.burnT>=.5){f.burnT-=.5;aDmg(f,AQ.fire.burnD,{burn:1});if(f.dead)return}}
  if(f.st==='hide'){f.t+=dt;if(f.t>=0){f.st='emerge';f.t=0;aBurst(f.x,.05,'#9c7657',10)}return}
  if(f.st==='emerge'){f.em=Math.min(1,f.em+dt/.8);f.face=Math.sign(p.x-f.x)||f.face;if(f.em>=1){f.st='walk';f.t=0}return}
  f.open=Math.max(0,f.open-dt);
  if(f.stun>0){f.stun-=dt;return}
  f.t+=dt;const dx=p.x-f.x,dist=Math.abs(dx),a=f.atk;
  if(f.st==='walk'){
    if(f.back>0){f.back-=dt;aStep(f,-Math.sign(dx||1)*e.spd*1.3,dt);return}
    f.face=Math.sign(dx)||f.face;
    // a blow when you are in reach, and never in the same breath as the other creature's
    if(!A.end&&A.t-A.lastWind>.55&&f.t>(f.k==='rat'?.25:.45)){const ok=e.atk.filter(q=>dist<=q.reach);if(ok.length){aWind(f,pickW(ok));return}}
    if(dist>e.want+.05)aStep(f,Math.sign(dx)*e.spd,dt);else if(dist<e.want-.35)aStep(f,-Math.sign(dx)*e.spd*.6,dt);
    return}
  if(f.st==='wind'){if(f.t>=a.wind){f.st='act';f.t=0;f.hit=0;aPerfect(f)}return}
  if(f.st==='act'){if(a.lunge&&!f.hit){const nx=f.x+f.face*a.lunge/a.act*dt;f.x=clamp(nx,.4,ALEN-.4)}
    if(!f.hit&&f.t<=AQ.land+.06&&aInZone(p.x,f.zone)){if(aPInv())aPerfect(f);else aHitP(f,a)}
    if(f.t>=a.act){f.st='rec';f.t=0;if(a.open)f.open=a.rec;if(a.k==='pound'){A.shake=Math.max(A.shake,6);lifeSfx('thud');aBurst(f.x+f.face*1.0,.05,'#b09878',12)}
      if(a.lunge){const d=AEN[f.k].r+.28;if(!aPInv()&&Math.abs(f.x-p.x)<d)f.x=p.x-f.face*d}}return}
  if(f.st==='rec'){if(f.t>=a.rec){f.st='walk';f.t=0;f.zone=null;f.atk=null;if(f.k==='rat')f.back=.45}}}

/* ---- the Fireball in flight ---- */
function aShots(dt){A.shots.forEach(s=>{s.t+=dt;s.x+=s.dir*AQ.fire.v*dt;if(s.x<-.5||s.x>ALEN+.5){s.done=1;return}
  const f=A.foes.find(f=>aSolid(f)&&Math.abs(f.x-s.x)<AEN[f.k].r+.15);if(f){s.done=1;aDmg(f,AQ.fire.d,{fire:1,kb:s.dir*.9});if(!f.dead){f.burn=AQ.fire.burn;f.burnT=0}aBurst(s.x,s.y,'#f4a050',14)}});A.shots=A.shots.filter(s=>!s.done)}
function aPop(x,y,s,c,sz,word){if(!word)y+=.32*A.pops.filter(q=>!q.word&&Math.abs(q.x-x)<.5&&q.t<.3).length;A.pops.push({x,y,s,c,sz,word,t:0})}
function aBurst(x,y,c,n){for(let i=0;i<n;i++){const a=rand(.2,.8)*Math.PI,v=rand(1.6,3.6);A.parts.push({x,y,vx:Math.cos(a)*v*(Math.random()<.5?-1:1),vy:Math.sin(a)*v,t:0,c,r:rand(.04,.075)})}if(A.parts.length>120)A.parts.splice(0,A.parts.length-120)}
function aParts(dt){A.parts.forEach(q=>{q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy-=12*dt;if(q.y<0){q.y=0;q.vy*=-.3;q.vx*=.6}});A.parts=A.parts.filter(q=>q.t<.8)}
function aCam(dt){const p=A.p;let tx=p.x+p.face*.4;const th=A.foes.find(f=>aSolid(f)&&(f.st==='wind'||f.st==='act'))||aNear();
  if(th&&Math.abs(th.x-p.x)<VW*.9)tx=lerp(tx,(p.x+th.x)/2,.5);const goal=clamp(tx-VW/2,0,Math.max(0,ALEN-VW));camX+=(goal-camX)*Math.min(1,dt*5)}
function aEnd(k){if(A.end)return;A.end=k;A.endT=0;A.foes.forEach(f=>{f.zone=null;if(f.st==='wind'||f.st==='act'){f.st='walk';f.atk=null}});sfx(k==='won'?'win':'fail')}

/* ---- the loop ---- */
function actStep(rdt){A.shake=Math.max(0,A.shake-rdt*30);A.flash=Math.max(0,A.flash-rdt);A.pops.forEach(q=>q.t+=rdt);A.pops=A.pops.filter(q=>q.t<1.15);
  if(A.stop>0){A.stop-=rdt;return}
  let dt=rdt;if(A.slow>0){A.slow-=rdt;dt*=AQ.slowK}
  if(A.phase==='fight'){A.t+=dt;aPlayer(dt);A.foes.forEach(f=>aFoe(f,dt));aShots(dt);if(!A.end&&A.foes.every(f=>f.dead))aEnd('won')}
  aParts(dt);aCam(dt);
  if(A.end){A.endT+=rdt;if(A.endT>1.4&&!A.card)aCard(A.end)}}
function actLoop(now){const rdt=Math.min(.05,Math.max(0,(now-aLast)/1000));aLast=now;
  aFps+=(rdt-aFps)*.05;if(aFps>.026&&dprCap>2&&!document.hidden&&!window.__lockDpr){aSlowT+=rdt;if(aSlowT>2){dprCap=2;actSize();aSlowT=0}}else aSlowT=0;
  if(A&&!window.__afrz)actStep(rdt);actRender(now);actHud();requestAnimationFrame(actLoop)}

/* ---- drawing ---- */
function stad(x0,x1,cy,ry){const p=new Path2D(),rx=Math.min(ry*1.6,(x1-x0)/2);p.moveTo(x0+rx,cy-ry);p.lineTo(x1-rx,cy-ry);p.ellipse(x1-rx,cy,rx,ry,0,-Math.PI/2,Math.PI/2);p.lineTo(x0+rx,cy+ry);p.ellipse(x0+rx,cy,rx,ry,0,Math.PI/2,Math.PI*1.5);p.closePath();return p}
// a creature's blow, read on the floor: the strip it will cover, filling from the creature's side as the wind-up runs out
function aZones(t){A.foes.forEach(f=>{if(f.dead||!f.zone||(f.st!=='wind'&&f.st!=='act'))return;const a=f.atk,k=f.st==='wind'?clamp(f.t/a.wind,0,1):1,x0=(f.zone[0]-camX)*U,x1=(f.zone[1]-camX)*U,cy=GY+.12*U,ry=.13*U,P=stad(x0,x1,cy,ry);
  g.fillStyle=`rgba(186,40,22,${(.3+.16*k).toFixed(3)})`;g.fill(P);g.save();g.clip(P);const fx=f.face>0?[x0,lerp(x0,x1,k)]:[lerp(x1,x0,k),x1];
  g.fillStyle=`rgba(232,70,36,${(.5+.3*k).toFixed(3)})`;g.fillRect(fx[0],cy-ry,fx[1]-fx[0],ry*2);g.restore();
  g.lineWidth=2;g.strokeStyle=`rgba(96,22,14,${(.6+.3*k).toFixed(3)})`;g.stroke(P);
  if(f.st==='act'){g.fillStyle='rgba(255,214,160,.4)';g.fill(P)}})}
function aFoesDraw(t){A.foes.forEach(f=>{if(f.st==='hide')return;if(f.dead&&f.deadT>1.6)return;const a=f.atk;let wind=0,lunge=0;
  if(f.st==='wind')wind=ease(f.t/a.wind);else if(f.st==='act'){wind=1;lunge=clamp(f.t/Math.min(a.act,.12),0,1)}else if(f.st==='rec'){lunge=a&&a.open?1-clamp((f.t-a.rec+.3)/.3,0,1):Math.max(0,1-f.t/.3)}
  const o={wind:a&&a.lunge&&f.st==='act'?Math.max(0,1-lunge*1.5):wind,lunge,hurt:f.hurt,walk:f.walk,dead:f.dead?clamp(f.deadT/.8,0,1):0,stun:f.stun>0||f.open>0,atk:a&&a.atk,flash:f.flash};
  const ga=f.dead?1-clamp((f.deadT-.9)/.6,0,1):1;g.globalAlpha=ga;
  if(f.st==='emerge'){g.save();g.beginPath();g.rect(0,0,SW,GY+.02*U);g.clip();g.translate(0,(1-ease(f.em))*1.1*U);drawFoe({k:f.k,seed:f.seed,el:0,sc:1},f.x,f.face,o);g.restore()}
  else drawFoe({k:f.k,seed:f.seed,el:0,sc:1},f.x,f.face,o);g.globalAlpha=1})}
function aBurrows(){[[1.6,'brute'],[ALEN-1.6,'rat']].forEach(([x,k])=>{const sx=(x-camX)*U;if(sx>-U&&sx<SW+U)tf(sx,GY,U,()=>burrow(0,k))})}
// burning: little flames lick up the creature (as in v2)
function aFlames(t){A.foes.forEach(f=>{if(!(f.burn>0)||f.dead)return;const h=AEN[f.k].bar*.72,big=f.k==='brute'?1.3:1;for(let i=0;i<3;i++){const ph=(t*2.2+i*.37)%1,x=f.x+(i-1)*.2*big,y=h*(.5+.22*Math.sin(i*2.1))+ph*.35;
  tf((x-camX)*U,GY-y*U,U*.45*(1-ph*.5),()=>{g.globalAlpha=Math.min(1,(1-ph)*2);cel(SP([0,-.36,.14,-.06,.12,.16,0,.24,-.12,.16,-.14,-.06]),ph<.5?'#f4a040':'#e8743a',{sd:.04,lw:.9});g.globalAlpha=1})}})}
function aMiner(t){const p=A.p,px=(p.x-camX)*U,base=Object.assign(playerLook(),{tool:'pick',face:p.face,fr:p.fr,mv:p.mv,mw:p.mw,sm:1,lampA:.9,glow:1,shc:'#080402',shA:.5});PKF=0;
  if(p.roll){const k=clamp(p.roll.t/AQ.roll.T,0,1),cy=GY-.48*U;tf(px,GY+.06*U,U,()=>shadowE(0,0,.42,.08,.4,'#080402'));
    g.save();g.translate(px,cy);g.rotate(p.roll.dir*TAU*eo(k));g.scale(1,.92);g.translate(-px,-cy);drawChar(px,GY+.1*U,U*.98,Object.assign(base,{shA:0,mv:false,mw:0,q:.42,lean:.12}));g.restore();
    if(p.roll.perf){g.save();g.globalCompositeOperation='lighter';rglow(px,cy,.9*U,'#ffd27a',.35*(1-k));g.restore()}return}
  const o={};const s=p.sw;
  if(A.end==='lost'){o.q=.1;o.lean=-.32;o.blinkNow=1}
  else if(p.hurt>0){o.q=.3;o.lean=-.28}
  else if(p.cast){o.gpa=-1.35;o.lean=-.06;o.q=.42}
  else if(s){const W=AQ.sw[s.i],a1=W.wu+W.act;if(s.t<W.wu){o.q=lerp(.42,W.big?.72:.66,ease(s.t/W.wu));if(W.big){o.lean=-.14*ease(s.t/W.wu);o.effort=1}}else if(s.t<a1)o.q=lerp(.72,.999,(s.t-W.wu)/W.act);else{const r=(s.t-a1)/W.rec;o.q=r<.35?lerp(0,.16,r/.35):lerp(.16,.42,clamp((r-.35)/.65,0,1));if(W.big&&r<.4)o.lean=.1}}
  else o.q=.42+.04*Math.sin(t*2);
  o.q=clamp(o.q,0,.999);
  if(p.inv>0&&!A.end&&Math.sin(p.inv*42)>0)g.globalAlpha=.55;
  drawChar(px,GY+.1*U,U*.98,Object.assign(base,o));g.globalAlpha=1;
  if(A.end==='lost'){const cx=px,cy=GY-1.6*U;for(let i=0;i<3;i++){const a=t*3+i*TAU/3;tf(cx+Math.cos(a)*.25*U,cy+Math.sin(a)*.06*U,U,()=>twinkle(0,0,.08,'#ffe6a0'))}}}
// over the lantern darkness: the Fireball (charging in his hand, then in flight), the crit glow, numbers and creature health
function aOver(t){const p=A.p;
  if(p.cast){const k=clamp(p.cast.t/AQ.fire.cast,0,1),hx=(p.x+p.face*.42-camX)*U,hy=GY-1.0*U;g.save();g.globalCompositeOperation='lighter';rglow(hx,hy,(.3+.4*k)*U,'#ffb050',.5);g.restore();tf(hx,hy,U*(.25+.25*k),()=>spellArt('fire'))}
  A.shots.forEach(s=>{const sx=(s.x-camX)*U,sy=GY-s.y*U;g.save();g.globalCompositeOperation='lighter';rglow(sx,sy,.75*U,'#ffa040',.55);g.restore();tf(sx,sy,U*.62,()=>{g.scale(s.dir,1);g.rotate(Math.sin(t*20)*.05);spellArt('fire')})});
  if(p.crit>0&&!p.roll){const px=(p.x-camX)*U;g.save();g.globalCompositeOperation='lighter';rglow(px+p.face*.3*U,GY-.8*U,.8*U,'#ffd27a',.18+.08*Math.sin(t*12));g.restore()}
  A.parts.forEach((q,i)=>{const a=1-q.t/.8;if(a<=0)return;g.globalAlpha=Math.min(1,a*1.6);tf((q.x-camX)*U,GY-q.y*U,U*q.r*1.3,()=>{g.rotate(q.t*9+i);cel(CHIP[i%3],q.c,{sd:0,lw:.7})});g.globalAlpha=1});
  // creature health: a small bar over each one, with a pale lag where the last blows landed
  A.foes.forEach(f=>{if(!aSolid(f))return;const e=AEN[f.k],w=Math.round((f.k==='brute'?1.05:.78)*U),h=8,x=Math.round((f.x-camX)*U-w/2),y=Math.round(GY-e.bar*U-6);if(x+w<0||x>SW)return;
    const bar=(xx,ww,c)=>{if(ww<=0)return;g.fillStyle=c;g.beginPath();g.roundRect(xx,y,ww,h,3);g.fill()};
    g.fillStyle=OUT;g.beginPath();g.roundRect(x-2,y-2,w+4,h+4,5);g.fill();bar(x,w,'#5a3a2a');bar(x,w*clamp(f.lag,0,1),'#f0dcb0');bar(x,w*clamp(f.hp/f.max,0,1),f.open>0?'#e8b040':'#cf5a3e');
    if(f.open>0){g.save();g.globalCompositeOperation='lighter';rglow(x+w/2,y+h/2,w*.6,'#ffd27a',.25+.1*Math.sin(t*10));g.restore()}});
  A.foes.forEach(f=>{if(!aSolid(f))return;const sx=(f.x-camX)*U;if(sx>-.1*U&&sx<SW+.1*U)return;const L=sx<0,wd=f.st==='wind'||f.st==='act',x=L?16:SW-16,y=GY-.55*U,pulse=wd?1+.12*Math.sin(t*18):1;
    tf(x,y,pulse,()=>{const d=L?-1:1;cel(PL([d*11,0,-d*5,-12,-d*5,12]),wd?'#e0583a':'#e8d6a8',{sd:0,lw:1})})});
  A.pops.forEach(q=>{const pp=q.t<.12?1+.5*(1-q.t/.12):q.t>.85?Math.max(0,1-(q.t-.85)/.25):1;if(pp<=0)return;let sx=(q.x-camX)*U;const sy=GY-(q.y+q.t*(q.word?.3:.55))*U;
    if(q.word){const hw=txtW(q.s,q.sz*U*pp)/2+10;sx=clamp(sx,hw,SW-hw)}tf(sx,sy,U*pp,()=>txt(q.s,0,0,q.sz,q.c,{st:true,stw:Math.max(3.6,q.sz*K*.22)}))});
  if(A.flash>0){g.fillStyle=`rgba(200,40,20,${(A.flash*.35).toFixed(3)})`;g.fillRect(0,0,SW,SH)}}
function actRender(now){const t=now/1000,w=SW,h=SH;g.setTransform(dpr,0,0,dpr,0,0);K=1;ART.built=0;artCheck();
  if(!F||!A)return;const pl=mpal(F.D);
  if(ML._F!==F){ML._F=F;['mfar','mwall','mfore'].forEach(k=>ART.strips.delete(k))}
  const sk=A.shake;if(sk>0)g.setTransform(dpr,0,0,dpr,dpr*(Math.random()-.5)*sk,dpr*(Math.random()-.5)*sk);
  const cam=camX*U,top=GY-3.2*U;
  ML.far.y0=top-.2*U;ML.far.h=3.4*U;ML.far.maxX=F.len*U*.35+SW+U;ML.wall.y0=0;ML.wall.h=SH;ML.wall.maxX=F.len*U+SW;ML.fore.y0=SH-1.1*U;ML.fore.h=1.1*U;ML.fore.maxX=F.len*1.2*U+SW+U;
  g.fillStyle=pl.far;g.fillRect(-20,-20,w+40,h+40);strip(ML.far,cam);strip(ML.wall,cam);
  F.beams.forEach((bm,i)=>{const px=(bm.x-camX)*U;if(px<-U*2||px>w+U*2)return;tf(px,GY,U,()=>{g.save();g.globalCompositeOperation='lighter';rglow(0,-2.42,.5,'#ffd070',.5+.1*Math.sin(t*7+i));g.restore()})});
  F.gl.forEach(([x,y,k,p])=>{const px=(x-camX)*U;if(px<-20||px>w+20)return;const tw=Math.sin(t*2+p);if(tw>.85)tf(px,GY,U,()=>twinkle(0,-y-.12,.07*(tw-.85)/.15*1.4,'#fffbe0'))});
  aBurrows();aZones(t);aFoesDraw(t);aFlames(t);aMiner(t);
  // lantern light (as on a mine floor): a low-res darkness map with warm pools
  lg.setTransform(LSC,0,0,LSC,0,0);lg.globalCompositeOperation='source-over';lg.clearRect(0,0,w,h);lg.fillStyle=rgba(pl.dark,.5);lg.fillRect(0,0,w,h);
  const lights=[];F.beams.forEach(b=>lights.push([(b.x-camX)*U,GY-2.45*U,2.9*U,1,1]));const p=A.p;lights.push([(p.x-camX+.22*p.face)*U,GY-1.25*U,2.3*U,.95,.6]);
  A.foes.forEach(f=>{if(f.st!=='hide'&&!(f.dead&&f.deadT>1.2))lights.push([(f.x-camX)*U,GY-.6*U,1.4*U,.8,f.burn>0?.3:0])});
  A.foes.forEach(f=>{if(f.zone&&(f.st==='wind'||f.st==='act'))lights.push([((f.zone[0]+f.zone[1])/2-camX)*U,GY,((f.zone[1]-f.zone[0])/2+.5)*U,.85,0])});
  A.shots.forEach(s=>lights.push([(s.x-camX)*U,GY-s.y*U,1.6*U,1,1.4]));if(p.cast)lights.push([(p.x-camX+.42*p.face)*U,GY-U,1.3*U,.8,1]);
  lg.globalCompositeOperation='destination-out';
  lights.forEach(([x,y,r,a])=>{if(x<-r||x>w+r)return;const gr=lg.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(0,0,0,${a})`);gr.addColorStop(.5,`rgba(0,0,0,${a*.7})`);gr.addColorStop(1,'rgba(0,0,0,0)');lg.fillStyle=gr;lg.fillRect(x-r,y-r,r*2,r*2)});
  lg.globalCompositeOperation='source-over';
  lights.forEach(([x,y,r,a,wm])=>{if(!wm||x<-r||x>w+r)return;const gr=lg.createRadialGradient(x,y,0,x,y,r*.8);gr.addColorStop(0,rgba(pl.warm,Math.min(.5,.36*wm)));gr.addColorStop(.6,rgba(pl.warm,.15*wm));gr.addColorStop(1,rgba(pl.warm,0));lg.fillStyle=gr;lg.fillRect(x-r,y-r,r*2,r*2)});
  g.drawImage(lcv,0,0,lcv.width,lcv.height,0,0,lcv.width/LSC,lcv.height/LSC);
  g.save();g.globalCompositeOperation='lighter';F.motes.forEach(([x,y,q])=>{const px=(x-camX+Math.sin(t*.3+q)*.3)*U,py=GY-((y+t*.05+q)%3.2)*U;if(px<0||px>w)return;if(!F.beams.some(b=>Math.abs(b.x-x)<1.6)&&Math.abs(x-p.x)>1.8)return;g.fillStyle=`rgba(255,220,160,${.25+.2*Math.sin(t*3+q)})`;g.beginPath();g.arc(px,py,1.6,0,7);g.fill()});g.restore();
  strip(ML.fore,cam);
  aOver(t);g.setTransform(dpr,0,0,dpr,0,0);finish()}

/* ---- the controls and your card: v2's own fight buttons, laid out for one thumb ---- */
function rollIco(){const cx=.165,cy=-.03,r=.2,a0=Math.PI*.78,a1=Math.PI*2.28,c='#f0e2b8',ln=(p,w)=>{g.lineCap='round';g.lineJoin='round';g.lineWidth=w+OLW*2/K;g.strokeStyle=OUT;g.stroke(p);g.lineWidth=w;g.strokeStyle=c;g.stroke(p)};
  const arc=new Path2D();arc.arc(cx,cy,r,a0,a1);
  const sp=new Path2D();[[-.38,-.12,-.26],[-.4,.06,-.28]].forEach(([x0,y,x1])=>{sp.moveTo(x0,y);sp.lineTo(x1,y)});
  // the arrowhead, pointing along the ring at its end
  const ex=cx+Math.cos(a1)*r,ey=cy+Math.sin(a1)*r,tx=-Math.sin(a1),ty=Math.cos(a1),nx=Math.cos(a1),ny=Math.sin(a1),L=.18,W=.15,
    hd=PL([ex+tx*L,ey+ty*L,ex-tx*.05+nx*W,ey-ty*.05+ny*W,ex-tx*.05-nx*W,ey-ty*.05-ny*W]);
  ln(sp,.065);ln(arc,.13);cel(hd,c,{sd:0,lw:1})}
function actLayout(){const land=SW>SH,m=land?10:14,S=land?84:Math.min(112,Math.round(SW*.29)),Gd=Math.round(S*.8),sw=land?52:58,dk=land?60:66;
  const pos=(id,side,b,w,left)=>{const e=$(id);e.style.width=e.style.height=w+'px';e.style.top='auto';e.style.bottom=`calc(env(safe-area-inset-bottom) + ${b}px)`;e.style[left?'right':'left']='auto';e.style[left?'left':'right']=side+'px';e.style.display=''};
  pos('fst',m,m,S);pos('fgd',m+S+10,m+(S-Gd)/2,Gd);pos('sp0',m+(S-sw)/2,m+S+10,sw);
  pos('mvL',m,m+(S-dk)/2,dk,1);pos('mvR',m+dk+10,m+(S-dk)/2,dk,1);
  const fp=$('fp');if(land){const l=m+2*dk+24,r=m+S+Gd+24,wd=Math.min(300,SW-l-r);fp.style.left=Math.round(l+(SW-l-r-wd)/2)+'px';fp.style.width=wd+'px';fp.style.right='auto';fp.style.top='auto';fp.style.bottom=`calc(env(safe-area-inset-bottom) + ${m}px)`}
  else{fp.style.left=m+'px';fp.style.width=(SW-2*m)+'px';fp.style.right='auto';fp.style.bottom='auto';fp.style.top=Math.round(GY+.5*U)+'px'}
  paintIcon(ensureCv('fst'),()=>tf(-.3,.26,1.05,()=>toolArt('pick'),-.85),Math.round(S*.66));
  paintIcon(ensureCv('fgd'),rollIco,Math.round(Gd*.64));paintIcon(ensureCv('sp0'),()=>tf(0,.02,.92,()=>spellArt('fire')),Math.round(sw*.78));
  costDots($('fgd'),1);$('fgd').setAttribute('aria-label','Roll');$('fst').setAttribute('aria-label','Strike');$('sp0').setAttribute('aria-label','Fireball');
  const c=$('acard');if(c){c.style.top=Math.round(land?16:Math.max(16,GY-3.2*U-160))+'px'}}
function actSize(){resize();const port=SH>SW*1.2;
  if(port){U=clamp(SW/5.6,56,90);GY=Math.round(SH*.6)}else{U=clamp(Math.min(SH/5.2,SW/9),48,100);GY=Math.round(SH*.68)}
  VW=SW/U;if(A)camX=clamp(camX,0,Math.max(0,ALEN-VW));actLayout()}
function actHud(){if(!A)return;const p=A.p;setH($('fph'),Math.ceil(p.hp)+' / '+p.max);$('fpf').style.width=(100*p.hp/p.max).toFixed(1)+'%';$('fp').classList.toggle('low',p.hp<p.max*.3);
  const sb=$('fsta');if(sb.childElementCount!==AQ.sta)sb.innerHTML='<i><b></b></i>'.repeat(AQ.sta);[...sb.children].forEach((q,i)=>{const h=(100*clamp(p.sta-i,0,1)).toFixed(0)+'%';if(q.firstChild.style.height!==h)q.firstChild.style.height=h});
  $('fmf').style.width=p.mana.toFixed(1)+'%';const sp=$('sp0'),q=clamp(p.mana/AQ.fire.cost,0,1);sp.querySelector('.mf').style.height=(100*q).toFixed(1)+'%';sp.classList.toggle('rdy',q>=1);
  $('fgd').classList.toggle('poor',p.sta<1);$('fst').classList.toggle('ch',p.crit>0)}
function aCard(k){A.card=1;const c=$('acard'),p=A.p,s=Math.round(A.t);let h='';
  if(k==='ready')h=`<div class="tt">Active combat</div><p>Arrows run. Strike swings a three-hit chain; hold it to keep swinging.</p><p>Red on the floor is a blow coming. Roll out of it, the way you face. Roll just as it lands for a Perfect: time slows and your next hit crits.</p><p>Hits fill mana. At half, throw a Fireball: it burns, and stops a wind-up.</p><div class="bb"><button class="btn gold go">Fight</button></div>`;
  else if(k==='won')h=`<div class="tt">Round ${A.round} won</div><p>${s} s, ${Math.ceil(p.hp)} health left${A.perfN?`, ${A.perfN} Perfect${A.perfN>1?'s':''}`:''}.</p><div class="bb"><button class="btn gold go">Round ${A.round+1}</button><button class="btn dark again">Again</button></div>`;
  else{const left=A.foes.filter(f=>!f.dead).map(f=>`the ${AEN[f.k].n} had ${Math.ceil(f.hp)}`).join(' and ');h=`<div class="tt">Knocked out</div><p>Round ${A.round}: ${left} health left.</p><div class="bb"><button class="btn gold go">Try again</button></div>`}
  c.innerHTML=h;c.style.display='block';
  const go=c.querySelector('.go'),ag=c.querySelector('.again');
  go.onclick=()=>{c.style.display='none';if(k==='ready'){A.phase='fight';A.card=0}else aStart(k==='won'?A.round+1:A.round,true)};
  if(ag)ag.onclick=()=>{c.style.display='none';aStart(A.round,true)}}
function aStart(round,go){aPtr.clear();['L','R','strike'].forEach(c=>aBtn(c,0));actNew(round);if(go){A.phase='fight';A.card=0;$('acard').style.display='none'}else aCard('ready')}
function actStart(){M=freshMeta();M.snd=1;M.wpn='pick';M.tutF=1;
  [...document.body.children].forEach(el=>{if(el.tagName==='SCRIPT'||el.tagName==='STYLE'||['game','fui','mv'].includes(el.id))return;el.style.display='none'});
  $('fui').classList.remove('hide');['fe','sk0','sk1','fpk','sp1','fch'].forEach(id=>{const e=$(id);if(e)e.style.display='none'});$('mv').style.display='block';$('fmb').style.display='';
  if(!$('fmb').querySelector('b')){const b=document.createElement('b');b.style.left=AQ.fire.cost+'%';$('fmb').appendChild(b)}
  const c=document.createElement('div');c.id='acard';c.className='card';document.body.appendChild(c);
  const st=document.createElement('style');st.textContent='#acard{position:fixed;z-index:6;left:50%;transform:translateX(-50%);width:min(340px,calc(100% - 28px));padding:12px 16px 14px;display:none;text-align:center;font:600 16px/1.3 "Crimson Text",serif;color:var(--ink)}#acard .tt{font:700 24px "Crimson Text",serif;margin-bottom:6px}#acard p{margin:5px 0}#acard .bb{display:flex;gap:10px;justify-content:center;margin-top:10px}#acard .btn{min-width:110px;font-size:18px}#mv{display:block!important;top:0!important;bottom:0!important;height:auto!important}';document.head.appendChild(st);
  addEventListener('resize',actSize);actSize();aStart(1);
  window.__a={get A(){return A},AQ,AEN,step:(n,dt)=>{for(let i=0;i<n;i++)actStep(dt||1/60)},press:aPress,rel:aRel,start:aStart,wind:aWind,get camX(){return camX},set camX(v){camX=v},get U(){return U},get GY(){return GY},get VW(){return VW},get dpr(){return dpr}};
  requestAnimationFrame(t=>{aLast=t;actLoop(t)})}
actStart();
