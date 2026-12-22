/* =====================================================================================
   ACTIVE COMBAT (deepshift/active/): only the fights, so they can be tuned before they go into v2.
   One floor. The miner runs left and right, strikes, rolls, and fights with everything v2 has: three
   weapons, venom, four skills, four spells, four potions and ten relics, all open from the start.
   Before a fight you choose a build and what to fight. A blow is read from the creature's body only:
   it winds up, holds, and its claws or teeth glint just before it lands.
   A roll goes through blows. You have three, shown as three circles under the button, and each comes back
   in 1.5 seconds; a roll just as a blow lands is Perfect: slow motion, that roll back, mana, and the next
   strike crits. Heavy blows and skills cost breath, the four circles beside your name.
   It reuses v2's art kit, a World 1 floor, the miner and the creatures. v2's own loop never starts,
   and only the chosen build is remembered.
   Source: `python3 active/build.py` (from the repo root) inlines this file into a copy of
   v2/index.html and writes active/index.html. Rebuild after v2's art changes.
   ===================================================================================== */
save=function(){};
const AQ={spd:3.1,hp:100,sta:4,staR:1.9,
  flinchCd:1.2,stopCd:3,roll:{T:.36,dist:1.9,inv:.3,perf:.17,n:3,cd:1.5},hold:.2,heavyCost:1,
  mana0:30,cast:.24,fire:{v:8.5,d:26,burn:3,burnD:3},manaD:.35,manaPerf:25,manaT:.8,
  crit:2,critT:1.8,open:1.5,slowT:.5,slowK:.3,stop:.05,land:.1,
  hitAt:.55,venMax:45,venD:.2,venLast:5,cutMax:24,base:11};
/* ---- the weapons. Tap: a strike. Hold: a heavy blow, charged while you hold and swung when you let go (one breath); it stops a wind-up.
   Each weapon asks something else of you:
     Pickaxe: only it has the 1-2-3 chain; the third blow is the big one, so keep the chain going.
     Warhammer: every hit fills the creature's Stagger; choose when to break it with a heavy. The fuller, the harder and the longer it reels.
     Twin Daggers: every hit leaves a Cut (or venom); choose when to burst them all with a heavy. You can keep moving while you stab ---- */
const AW={
  pick:{n:'Pickaxe',tool:'pick',d:'Three strikes in a row make a chain, and the third hits hardest. Hold for a heavy blow.',chain:.42,mv:.2,mv2:.45,vn:1,
    sw:[{wu:.07,act:.08,rec:.18,d:11,reach:1.05,kb:.12},{wu:.07,act:.08,rec:.18,d:11,reach:1.05,kb:.12},{wu:.14,act:.1,rec:.34,d:22,reach:1.2,kb:.8,big:1,vn:2}],
    hv:{ch:.5,wu:.07,act:.1,rec:.36,d:32,reach:1.25,kb:.8,big:1,heavy:1,vn:2}},
  hammer:{n:'Warhammer',tool:'war',d:'Slow and wide. Hits fill the Stagger bar; a heavy breaks it, and the creature reels.',chain:0,mv:.12,mv2:.35,vn:2,
    sw:[{wu:.2,act:.1,rec:.5,d:17,reach:1.3,kb:.3,stag:1,big:1}],
    hv:{ch:.6,wu:.08,act:.1,rec:.44,d:28,reach:1.35,kb:.9,big:1,heavy:1,brk:1,vn:2}},
  dagger:{n:'Twin Daggers',tool:'dagger',d:'Quick stabs on the move. Each leaves a Cut; a heavy bursts them all at once.',chain:.4,mv:.75,mv2:.85,vn:1,
    sw:[{wu:.04,act:.06,rec:.2,d:6.8,reach:.85,kb:.03,cut:1,lt:1},{wu:.04,act:.06,rec:.2,d:6.8,reach:.85,kb:.03,cut:1,lt:1}],
    hv:{ch:.35,wu:.05,act:.09,rec:.28,d:9,reach:1.05,kb:.25,big:1,heavy:1,rup:1,vn:2}}};
const AEDGE={sharp:{n:'Sharp edge',d:'Every blow of your weapon hits 12% harder.'},venom:{n:'Venom edge',d:'Strikes add venom, which bites for as long as you keep it fed. Daggers burst it.'}};
/* ---- skills, spells, potions and relics: v2's own, with their numbers and lines fitted to active fights ---- */
const ASK={slam:{cd:8,st:1,d:'Hits everything around you and stops every wind-up.'},smoke:{cd:6,st:0,d:'Vanish and hop back. If a blow lands in the smoke, it counts as a Perfect and your skills are ready again.'},
  shield:{cd:12,st:1,d:'For 6 seconds, stones soak 25 damage and throw half of it back.'},det:{cd:7,st:1,d:'A blast in front of you. It also sets off all the venom and Cuts on what it hits.'}};
const ASP={fire:{m:50,d:'Flies ahead, hits hard, burns, and stops a wind-up.'},wall:{m:50,d:'Stones rise in front of you. Creatures stop at them, and they take one blow whole.'},
  cloud:{m:45,d:'8 venom on every creature.'},bolt:{m:75,d:'Strikes every creature and stuns it for a moment.'}};
const APT={tonic:{d:'Heals 30.'},bers:{d:'For 15 seconds you hit 40% harder, and take 15% more.'},skin:{d:'For 15 seconds blows do half damage to you.'},quick:{d:'For 15 seconds you strike a third faster.'}};
// v: [normal (Epic), cursed]
const ARL={toad:{v:[3,5],d:v=>`Every strike adds ${v} venom.`},tally:{v:[8,5],div:1,d:v=>`Every ${v}th strike doubles the venom and Cuts on what it hits.`},
  puff:{v:[160,300],d:v=>`When a poisoned creature dies, ${v}% of its venom jumps to the nearest one.`},fork:{v:[50,100],d:v=>`Perfect rolls are ${v}% easier to time.`},
  bell:{v:[70,140],d:v=>`A Perfect rings it: your last skill casts again, free, at ${v}% strength.`},trumpet:{v:[35,150],d:v=>`Free skills always crit, and hit ${v}% harder.`},
  shackle:{v:[25,50],d:v=>`+${v}% damage for each cursed relic you carry.`},mirror:{v:[80,200],d:v=>`Copies the relic after it, at ${v}% strength.`},
  hglass:{v:[9,15],d:v=>`Once a fight, below 30% health, creatures slow to half speed for ${v} seconds, and every strike crits.`},tooth:{v:[30,60],d:v=>`Crits hit ${v}% harder for each relic you carry.`}};
const ARK=Object.keys(ARL);
// builds to try: v2's example builds, each around one idea
const ABLD=[
  {n:'Plague',w:'dagger',e:'venom',sk:['smoke','det'],sp:['cloud','fire'],pk:['quick','skin','tonic'],r:['toad','tally','puff']},
  {n:'Bell Wall',w:'hammer',e:'sharp',sk:['shield','slam'],sp:['wall','bolt'],pk:['skin','tonic','tonic'],r:['fork','bell','trumpet']},
  {n:'Greedy Pick',w:'pick',e:'sharp',sk:['slam','smoke'],sp:['fire','bolt'],pk:['bers','tonic','tonic'],r:['mirror','tooth','fork','bell']},
  {n:'Martyr',w:'hammer',e:'venom',sk:['slam','shield'],sp:['wall','fire'],pk:['bers','skin','tonic'],r:['mirror','shackle','toad!','tally!']},
  {n:'Last Stand',w:'pick',e:'sharp',sk:['slam','smoke'],sp:['fire','bolt'],pk:['bers','quick','bers'],r:['hglass','tooth','fork!','bell']}];
const AVS={duo:{n:'Rat and Brute',d:'A Tunnel Rat, then a Mole Brute.'},pack:{n:'Rat pack',d:'Four rats from both sides. They take turns to bite.'},elite:{n:'Elite Brute',d:'Tougher, and it swipes twice.'},king:{n:'Burrow King',d:'The guardian of World 1. He digs under you and calls rats.'}};
const LDEF={w:'pick',e:'sharp',sk:['slam','shield'],sp:['fire','bolt'],pk:['tonic','bers','skin'],r:[],vs:'duo'};
let LO=JSON.parse(JSON.stringify(LDEF));// a ?go= link (duo, pack, elite, king) starts its fight at once, with this build, and leaves the saved one alone.
// &w=pick, hammer or dagger puts that weapon in his hands. ?go=out starts with one health and ?go=won with creatures of one health: they lead straight to the sign at the end
if(GO){LO.vs=AVS[GO]?GO:'duo';const w=new URLSearchParams(location.search).get('w');if(AW[w])LO.w=w}else try{const q=JSON.parse(localStorage.getItem('deepshift-active-build')||'null');if(q&&AW[q.w]&&AEDGE[q.e]&&AVS[q.vs])LO={w:q.w,e:q.e,vs:q.vs,sk:(q.sk||[]).filter(k=>ASK[k]).slice(0,2),sp:(q.sp||[]).filter(k=>ASP[k]).slice(0,2),pk:(q.pk||[]).filter(k=>APT[k]).slice(0,3),r:(q.r||[]).filter(k=>ARL[k.replace('!','')]).slice(0,5)}}catch(e){}
const aSave=()=>{if(!GO)try{localStorage.setItem('deepshift-active-build',JSON.stringify(LO))}catch(e){}};
const AEN={
  // darts in, bites with a long lunge, then hops back out of reach. From round 2 it also pounces from afar
  rat:{n:'Tunnel Rat',hp:145,spd:2.6,r:.34,want:1.3,bar:[.82,.88],h:1.12,sp:.76,stag:.34,
    atk:[{k:'bite',wind:.52,act:.16,rec:.6,lunge:1.3,z:[.1,1.75],reach:1.7,d:12,kb:.5,p:1},
      {k:'pounce',atk:'pounce',wind:.85,act:.26,rec:.95,lunge:2.5,z:[.4,3],reach:3,min:1.9,d:17,kb:.8,p:.5,open:1,rd:2}]},
  // slow and heavy; plain blows don't stop it. A pound shakes a wide stretch in front of it, then leaves it stuck and open
  brute:{n:'Mole Brute',hp:600,spd:1.15,r:.56,want:1.15,bar:[1.22,1.96],h:1.62,sp:1.12,poise:1,stag:.17,
    atk:[{k:'swipe',atk:'swipe',wind:.75,act:.16,rec:.62,z:[.1,1.5],reach:1.42,d:17,kb:.6,p:.6},
      {k:'double',atk:'swipe',wind:.75,act:.16,rec:.7,n:2,gn:.42,z:[.1,1.5],reach:1.42,d:14,kb:.35,p:.3,rd:3,el:1},
      {k:'pound',atk:'pound',wind:1.05,act:.18,rec:1.3,z:[.1,2.1],reach:1.9,d:27,kb:1.1,p:.4,open:1}]},
  king:{n:'Burrow King',hp:2100,spd:1.25,r:.8,want:1.5,bar:[2.04,2.92],h:1.92,sp:1.68,poise:2,stag:.09,boss:1,
    atk:[{k:'swipe',atk:'swipe',wind:.75,act:.16,rec:.55,z:[.1,2.05],reach:1.95,d:18,kb:.7,p:.45},
      {k:'double',atk:'swipe',wind:.72,act:.16,rec:.7,n:2,gn:.42,z:[.1,2.05],reach:1.95,d:15,kb:.4,p:.35},
      {k:'pound',atk:'pound',wind:1.1,act:.18,rec:1.35,z:[.1,2.9],reach:2.6,d:28,kb:1.2,p:.3,open:1},
      {k:'dig',dig:1,wind:.5,act:.1,rec:.1,z:[0,0],reach:99,min:2.2,d:0,kb:0,p:.45}],
    erupt:{k:'erupt',atk:'pound',wind:.85,act:.16,rec:1.2,z:[-.95,.95],round:1,reach:9,d:24,kb:.9,open:1}}};
const ALEN=11,eo=k=>1-(1-clamp(k,0,1))**2;
let A=null,aLast=0,aFps=.016,aSlowT=0;

/* ---- the floor: a World 1 chamber with three lamp posts, nothing else in it. AH is its height: actSize fits it to the screen ---- */
let AH=3.2;
const ACAVE=[[3.69,.7,1.5],[7.31,.74,1.84]],aInCave=(x,y)=>ACAVE.some(([cx,w,h])=>Math.abs(x-cx)<w+.22&&y<h+.95);
function arenaFloor(D){const orig=Math.random;Math.random=mulb(D*7919+5);try{const len=ALEN,A0=-4,A1=ALEN+4;
  return {kind:'mine',len,h:AH,caves:ACAVE,veins:[],cart:{x:-99},lift:{x:-99},gate:{x:-99},beams:[1.9,5.5,9.1].map(x=>({x,lamp:true})),
    blot:Array.from({length:Math.round(len*7)},()=>[rand(0,len),rand(.15,3),rand(.15,.5),Math.random()]),
    stal:(()=>{const a=[];for(let s=A0;s<A1;s+=rand(.35,1))a.push([s,rand(.25,.95),rand(.12,.3)]);return a})(),
    roots:Array.from({length:Math.round((A1-A0)*.6)},()=>[rand(A0,A1),rand(.4,1.2),rand(0,7)]),gl:Array.from({length:Math.round((A1-A0)*2)},()=>[rand(A0,A1),rand(.6,5),ri(0,3),rand(0,7)]).filter(([x,y])=>y<AH-.4&&!aInCave(x,y)&&![1.9,5.5,9.1].some(b=>Math.abs(Math.abs(b-x)-.75)<.32||Math.abs(b-x)<.3)),
    motes:Array.from({length:60},()=>[rand(0,len),rand(.2,5),rand(0,7)]),far:farPts(len,.35,.5,1.8,1.1),stones:Array.from({length:Math.round(len*3)},()=>[rand(0,len),rand(.1,.6),rand(.04,.1)]),
    D,quota:1e300,timeMax:1e9,time:1e9,mined:0,done:false}}finally{Math.random=orig}}

// round 1 is a warm-up: weaker creatures, slower wind-ups, longer pauses, and the Brute waits for the rat. Round 3 is full strength, and it climbs from there
const ARND=n=>n===1?{hp:.7,d:.7,w:1.25,gap:1.1}:n===2?{hp:.85,d:.85,w:1.1,gap:.8}:{hp:1+.2*(n-3),d:1+.2*(n-3),w:Math.max(.78,1-.025*(n-3)),gap:Math.max(.25,.55-.04*(n-3))};
function aMkFoe(k,x,face,delay,sc,o){o=o||{};const e=AEN[k],hp=Math.round(e.hp*sc*(o.el?1.8:1)*(o.hpk||1));return Object.assign({k,x,face,hp,max:hp,st:'hide',t:-delay,em:0,seed:Math.random()*9,atk:null,zone:null,hit:0,stun:0,hurt:0,flash:0,burn:0,burnT:0,ven:0,venT:0,venK:0,cut:0,stg:0,stgT:-9,dead:0,deadT:0,walk:0,back:0,open:0,lag:1,kb:0,el:0,sc:1,windT:1,ph:0},o)}
const aR=f=>AEN[f.k].r*(f.el?1.12:1)*(f.sc<1?.92:1),aSz=f=>(f.el?1.18:1)*(f.sc<1?.9:1),aBarY=f=>(f.by??AEN[f.k].bar[0])*aSz(f),aWordY=f=>aBarY(f)+(f.ven>=1||f.cut>=1?.98:.6),aBody=f=>AEN[f.k].h*aSz(f);
function aFoeSet(R){const s=R.hp,v=LO.vs,a=ALEN;
  if(v==='pack')return [.5,1.4,3,5].map((t,i)=>i%2?aMkFoe('rat',1.6,1,t,s):aMkFoe('rat',a-1.6,-1,t,s));
  if(v==='elite')return [aMkFoe('brute',a-1.9,-1,.6,s,{el:1})];
  if(v==='king')return [aMkFoe('king',a-2.1,-1,.6,s)];
  return [aMkFoe('rat',a-1.6,-1,.5,s),aMkFoe('brute',1.6,1,1.9,s)]}
function actNew(round){F=arenaFloor(2);WD=F;scene='mine';const R=ARND(round);
  A={t:0,round,R,vs:LO.vs,phase:'ready',end:null,endT:0,card:0,slow:0,stop:0,shake:0,flash:0,lastWind:-9,dm:R.d,half:0,hgN:0,lastSk:null,tl:0,stat:{},
    rel:aBelt(),W:AW[LO.w],
    p:{x:ALEN/2,vx:0,face:1,hp:AQ.hp,max:AQ.hp,sta:AQ.sta,rc:AQ.roll.n,mana:AQ.mana0,sw:null,swQ:0,swN:0,swEnd:-9,ch:null,roll:null,cast:null,hurt:0,inv:0,crit:0,fr:0,mv:false,mw:0,kb:0,idle:0,
      cd:[0,0],sh:0,shT:0,smoke:0,smx:0,smD:0,hop:null,bers:0,skin:0,quick:0,pk:LO.pk.slice(),potCd:0},
    foes:[],shots:[],pops:[],parts:[],zaps:[],fx:[],puffs:[],wall:null,in:{L:0,R:0,st:0,stT:0,last:0,lastT:-9}};
  A.foes=aFoeSet(R);if(round===1&&LO.vs==='duo')A.foes[1].wait=1;
  camX=aCamAt(A.p.x-VW/2)}
// the view shows a little past both ends, so he is never cut off at the edge; a screen wider than the chamber shows it whole and centred
const aCamAt=x=>VW<ALEN+.7?clamp(x,-.35,ALEN+.35-VW):(ALEN-VW)/2;
/* ---- the belt: each relic's strength, with a Shaving Mirror standing in for the one after it ---- */
function aBelt(){const L=LO.r.map(q=>({k:q.replace('!',''),cu:q.endsWith('!')})),val=(q,s)=>{const R=ARL[q.k],v=R.v[q.cu?1:0];return s===undefined?v:R.div?Math.max(2,Math.round(v/s)):v*s};
  const out=[];L.forEach((q,i)=>{if(q.k!=='mirror'){out.push({k:q.k,v:val(q),cu:q.cu,n:0});return}const r=L[i+1];if(r&&r.k!=='mirror')out.push({k:r.k,v:val(r,ARL.mirror.v[q.cu?1:0]/100),cu:q.cu||r.cu,n:0,copy:1})});
  out.curses=out.filter(q=>q.cu).length+L.filter((q,i)=>q.cu&&q.k==='mirror'&&!L[i+1]).length;out.count=L.length;out.glass=L.some(q=>q.cu);return out}
const aRl=k=>A.rel.filter(q=>q.k===k),aMul=k=>aRl(k).reduce((m,q)=>m*(1+q.v/100),1);
const aPow=()=>aRl('shackle').reduce((m,q)=>m*(1+q.v/100*A.rel.curses),1)*(A.p.bers>0?1.4:1);
const aCritK=()=>AQ.crit*aRl('tooth').reduce((m,q)=>m*(1+q.v/100*A.rel.count),1);
const aPerfT=()=>AQ.roll.perf*aMul('fork');

/* ---- input: the walk discs, Roll, Strike and the Fireball. A thumb can slide from one to the next ---- */
const ACTL=[['mvL','L'],['mvR','R'],['fgd','roll'],['fst','strike'],['sp0','m0'],['sp1','m1'],['sk0','s0'],['sk1','s1'],['pk0','p0'],['pk1','p1'],['pk2','p2']];
const aPtr=new Map();
function aHitT(x,y){let best=null,bd=1e9;for(const [id,c] of ACTL){const r=$(id).getBoundingClientRect();if(!r.width)continue;const cx=r.left+r.width/2,cy=r.top+r.height/2,rad=r.width/2+10,d=(x-cx)**2+(y-cy)**2;if(d<=rad*rad&&d<bd){bd=d;best=c}}return best}
function aBtn(c,on){const id=(ACTL.find(q=>q[1]===c)||[])[0];if(id)$(id).classList.toggle(c==='L'||c==='R'?'on':'dn',!!on)}
function aPress(c){if(!A||A.phase!=='fight')return;const I=A.in;
  if(c==='L'||c==='R'){I[c]=1;I.last=c==='L'?-1:1}else if(c==='strike'){I.st=1;I.stT=A.t;aStrike()}else if(c==='roll')aRoll();else if(c[0]==='s')aSkill(+c[1]);else if(c[0]==='m')aCast(+c[1]);else if(c[0]==='p')aDrink(+c[1]);aBtn(c,1)}
function aRel(c){if(!A)return;const I=A.in;if(c==='L'||c==='R'){I[c]=0;I.lastT=A.t}else if(c==='strike'){I.st=0;aLoose()}aBtn(c,0)}
addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('#acard,#aset,#abld'))return;e.stopPropagation();e.preventDefault();const c=aHitT(e.clientX,e.clientY);aPtr.set(e.pointerId,c);if(c)aPress(c)},true);
// a thumb sliding onto Walk or Strike takes it up; every other button needs its own tap, so a slide across them never fires one
addEventListener('pointermove',e=>{if(!aPtr.has(e.pointerId))return;e.stopPropagation();const o=aPtr.get(e.pointerId),h=aHitT(e.clientX,e.clientY),c=h==='L'||h==='R'||h==='strike'?h:null;if(c!==o){if(o)aRel(o);aPtr.set(e.pointerId,c);if(c)aPress(c)}},true);
const aUp=e=>{if(!aPtr.has(e.pointerId))return;e.stopPropagation();const o=aPtr.get(e.pointerId);aPtr.delete(e.pointerId);if(o)aRel(o)};
addEventListener('pointerup',aUp,true);addEventListener('pointercancel',aUp,true);
addEventListener('contextmenu',e=>e.preventDefault(),true);
const AK={ArrowLeft:'L',KeyA:'L',ArrowRight:'R',KeyD:'R',KeyJ:'strike',Space:'strike',KeyK:'roll',ShiftLeft:'roll',ShiftRight:'roll',Digit1:'s0',Digit2:'s1',KeyU:'s0',KeyI:'s1',Digit3:'m0',Digit4:'m1',KeyL:'m0',Semicolon:'m1',KeyF:'m0',Digit5:'p0',Digit6:'p1',Digit7:'p2'};
addEventListener('keydown',e=>{e.stopPropagation();if(!A)return;if(A.phase!=='fight'||A.card){if(e.code==='Enter'||e.code==='Space'){e.preventDefault();const b=document.querySelector($('aset').style.display!=='none'?'#aset .go':'#acard .go');if(b&&!e.repeat)b.click()}return}
  const c=AK[e.code];if(!c)return;e.preventDefault();if(!e.repeat)aPress(c)},true);
addEventListener('keyup',e=>{e.stopPropagation();const c=AK[e.code];if(c)aRel(c)},true);
addEventListener('blur',()=>{if(A)['L','R','strike'].forEach(aRel)});

/* ---- the miner ---- */
const aBusy=()=>A.p.hurt>0||!!A.end;
const aPInv=()=>A.p.inv>0||!!(A.p.roll&&A.p.roll.t<AQ.roll.inv);
const aFast=()=>A.p.quick>0?1.35:1;
const aLock=()=>{const p=A.p;return !!(p.sw&&p.sw.t>=p.sw.W.wu&&p.sw.t<p.sw.W.wu+p.sw.W.act)};
function aStrike(){const p=A.p;if(aBusy()||p.cast||p.hop)return;if(p.roll||p.sw){p.swQ=1;return}aSwing(A.t-p.swEnd<A.W.chain?p.swN:0)}
function aAim(){const p=A.p,I=A.in,d=I.L&&I.R?I.last:I.R?1:I.L?-1:0;
  if(d)p.face=d;else{const f=aNear();if(f&&Math.sign(f.x-p.x)!==p.face&&Math.abs(f.x-p.x)<1.9&&!A.foes.some(o=>aSolid(o)&&(o.x-p.x)*p.face>0&&Math.abs(o.x-p.x)<1.5))p.face=-p.face}}
function aSwing(i){const p=A.p,L=A.W.sw;i%=L.length;aAim();p.sw={i,W:L[i],t:0,q0:p.lq||QR,hit:new Set()};p.ch=null;p.swQ=0;p.swN=(i+1)%L.length;snd(LO.w==='hammer'||L[i].big?'swH':LO.w==='dagger'?'swL':'swM');if(L[i].big)grunt(.8)}
// letting go of Strike: a full charge swings the heavy, anything less just lowers the arm
function aLoose(){const p=A.p,c=p.ch;if(!c)return;p.ch=null;if(aBusy()||p.roll||c.t<A.W.hv.ch)return;aAim();p.sta-=AQ.heavyCost;p.sw={i:9,W:A.W.hv,t:0,q0:p.lq||QR,hit:new Set()};p.swN=0;p.swQ=0;snd('swH');grunt()}
const aHold=()=>A.in.st&&A.t-A.in.stT>AQ.hold;
function aCharge(){const p=A.p;if(p.ch||p.sta<AQ.heavyCost)return;p.ch={t:0,q0:p.lq||QR}}
// a tap he has no breath or mana for: the word once, and for breath one soft sigh. Then it stays quiet however often he taps, until he stops for a moment
function aNo(w,c){const q=A.noW!==w||A.t-A.noT>1.6;A.noW=w;A.noT=A.t;if(w==='No breath')A.noB=A.t;if(!q)return;aPop(A.p.x,1.36,w,c,.26,1);if(w==='No breath')snd('puff')}
function aRoll(){const p=A.p,I=A.in;if(aBusy()||p.roll||p.cast||p.hop)return;if(aLock())return;// not out of the blow itself
  if(p.rc<1){if(A.t-(A.noT2??-9)>1.6)snd('puff');A.noT2=A.noR=A.t;return}// none left: the three circles shake, with one soft sigh
  const held=I.L&&I.R?I.last:I.R?1:I.L?-1:0,dir=held||(A.t-I.lastT<.3&&I.last?I.last:p.face);
  p.rc-=1;p.sw=null;p.ch=null;p.swQ=0;p.roll={t:0,dir,x0:p.x,perf:0};p.face=dir;aBurst(p.x,.05,'#a89070',5);snd('roll')}
function aPlayer(dt){const p=A.p,I=A.in,W0=A.W;
  p.inv=Math.max(0,p.inv-dt);p.crit=Math.max(0,p.crit-dt);p.potCd=Math.max(0,p.potCd-dt);['bers','skin','quick'].forEach(k=>p[k]=Math.max(0,p[k]-dt));p.cd=p.cd.map(c=>Math.max(0,c-dt));
  p.smoke=Math.max(0,p.smoke-dt);if(p.shT>0){p.shT-=dt;if(p.shT<=0)p.sh=0}
  if(p.sta<AQ.sta&&!p.roll&&!p.ch)p.sta=Math.min(AQ.sta,p.sta+dt/AQ.staR);
  if(p.rc<AQ.roll.n&&!p.roll)p.rc=Math.min(AQ.roll.n,p.rc+dt/AQ.roll.cd);
  if(!A.end)p.mana=Math.min(100,p.mana+AQ.manaT*dt);
  if(!A.end&&!A.hgN&&p.hp>0&&p.hp<p.max*.3){const h=aRl('hglass');if(h.length){A.hgN=1;A.half=Math.max(...h.map(q=>q.v));aPop(p.x,1.8,'The dust runs!',ACO.good,.3,1);snd('stag',.9,.7)}}
  if(p.kb){const s=Math.sign(p.kb)*Math.min(Math.abs(p.kb),dt*7);p.x+=s;p.kb-=s;if(Math.abs(p.kb)<1e-3)p.kb=0}
  if(p.hurt>0||A.end){p.hurt=Math.max(0,p.hurt-dt);p.vx=0;p.mv=false;p.mw+=(0-p.mw)*Math.min(1,dt*11);aClampP();return}
  const dir=I.L&&I.R?I.last:I.R?1:I.L?-1:0;
  if(p.hop){const h=p.hop,k0=eo(h.t/.26);h.t=Math.min(.26,h.t+dt);p.x+=h.d*(eo(h.t/.26)-k0);aClampP(true);p.mv=false;p.mw=0;if(h.t>=.26){p.hop=null;aClampP()}return}
  if(p.roll){const R=p.roll,T=AQ.roll.T,k0=eo(R.t/T);R.t=Math.min(T,R.t+dt);p.x+=R.dir*AQ.roll.dist*(eo(R.t/T)-k0);aClampP(true);p.mv=false;p.mw=0;
    if(R.t>=T){p.roll=null;aClampP();if(aHold())aCharge();else if(p.swQ)aSwing(A.t-p.swEnd<W0.chain?p.swN:0)}return}
  if(p.cast){p.cast.t+=dt;p.vx=0;p.mv=false;if(p.cast.t>=AQ.cast){const k=p.cast.k;p.cast=null;aSpell(k)}return}
  let spdK=1;
  if(p.sw){const s=p.sw,W=s.W;s.t+=dt*aFast();const a0=W.wu+W.act*AQ.hitAt,a1=W.wu+W.act;
    if(s.t>=a0&&s.t<a1+dt)aHits(s,W);
    if(s.t>=a1){p.swEnd=A.t;const h=aHold(),fin=s.t>=a1+W.rec;if(p.swQ&&(fin||!(W.big&&W0.chain)&&s.t>=a1+W.rec*.35))aSwing(p.swN);else if(h&&s.t>=a1+W.rec*.5){p.sw=null;aCharge()}else if(fin)p.sw=null}
    spdK=p.sw&&p.sw.t<a1?W0.mv:W0.mv2}
  else if(p.ch){const f0=p.ch.t>=W0.hv.ch;p.ch.t+=dt*aFast();spdK=.4;if(!f0&&p.ch.t>=W0.hv.ch)snd('chg')}
  else if(aHold())aCharge();
  if(dir){if(!p.sw)p.face=dir;p.idle=0}else p.idle+=dt;
  const tv=dir*AQ.spd*spdK;p.vx+=(tv-p.vx)*Math.min(1,dt*18);p.x+=p.vx*dt;p.mv=Math.abs(p.vx)>.4;if(p.mv){const f0=p.fr;p.fr+=dt*8.8*Math.sqrt(Math.abs(p.vx)/2.4);if(footDown(f0,p.fr))snd('stM')}
  p.mw+=((p.mv?1:0)-p.mw)*Math.min(1,dt*11);aClampP();
  // standing still: he turns to face the nearest creature
  if(!dir&&!p.sw&&p.idle>.2){const f=aNear();if(f&&Math.abs(f.x-p.x)<3.4)p.face=Math.sign(f.x-p.x)||p.face}}
const aSolid=f=>!f.dead&&f.st!=='hide'&&f.st!=='emerge'&&!f.und;
function aClampP(roll){const p=A.p;if(!roll)A.foes.forEach(f=>{if(!aSolid(f))return;const d=p.x-f.x,mn=aR(f)+.28;if(Math.abs(d)<mn){p.x=f.x+(d>=0?1:-1)*mn;if(p.vx*(d>=0?-1:1)>0)p.vx=0}});p.x=clamp(p.x,.45,ALEN-.45)}
function aNear(){let b=null,bd=1e9;A.foes.forEach(f=>{if(!aSolid(f))return;const d=Math.abs(f.x-A.p.x);if(d<bd){bd=d;b=f}});return b}
// how a creature's back is left alone and its front is not: see aInZone below
function aHits(s,W){const p=A.p;A.foes.forEach(f=>{if(!aSolid(f)||s.hit.has(f))return;const rel=(f.x-p.x)*p.face,r=aR(f);if(rel>-r*.6&&rel<W.reach+r){s.hit.add(f);aStruck(f,W,p.face,s)}})}
// a weapon blow: its own damage, then what the weapon does with it, then the relics that listen to strikes
function aStruck(f,W,side,s){const p=A.p,w=LO.w;const crit=p.crit>0||!!s.crit||A.half>0;if(p.crit>0){p.crit=0;s.crit=1}
  let d=W.d*aPow()*(LO.e==='sharp'?1.12:1),word=null;const stg=f.stg;
  if(W.brk){// the Warhammer's heavy spends the Stagger bar
    if(stg>.2){const full=stg>=.99;d*=1+1.1*stg+(full?.6:0);f.stg=0;word=full?'Shatter!':'Break!';const T=(.5+1.5*stg+(full?.5:0))*(AEN[f.k].boss?.55:1);aDmg(f,d*(crit?aCritK():1)*(f.open>0?AQ.open:1),{crit,big:1,heavy:1,strike:1,kb:W.kb*side,word});if(!f.dead){aStun(f,T);f.open=Math.max(f.open,T)}aAfter(f,W,crit);return}}
  aDmg(f,d*(crit?aCritK():1)*(f.open>0?AQ.open:1),{crit,big:W.big,heavy:W.heavy,strike:1,lt:W.lt,kb:W.kb*side});
  if(W.rup)aRupture(f);
  if(!f.dead&&W.stag)aStag(f,AEN[f.k].stag*(f.st==='stun'||f.stun>0?.5:1)*(f.el?.8:1));
  if(!f.dead&&W.cut&&LO.e!=='venom')f.cut=Math.min(AQ.cutMax,f.cut+(crit?2:1));
  aAfter(f,W,crit)}
function aAfter(f,W){if(f.dead)return;if(LO.e==='venom'&&!W.rup)aVenom(f,W.vn||A.W.vn);aRl('toad').forEach(q=>aVenom(f,q.v));
  aRl('tally').forEach(q=>{if(++q.n%q.v)return;if(!f.ven&&!f.cut)return;f.ven=Math.min(AQ.venMax,f.ven*2);f.cut=Math.min(AQ.cutMax,f.cut*2);aPop(f.x,aWordY(f),'Tally!',ACO.leaf,.28,1)})}
function aVenom(f,n){if(f.dead||f.und)return;f.ven=Math.min(AQ.venMax,f.ven+n);f.venT=AQ.venLast}
function aStag(f,n){const was=f.stg;f.stg=Math.min(1,f.stg+n);f.stgT=A.t;if(f.stg>=1&&was<1){aPop(f.x,aWordY(f),'Staggered!',ACO.good,.28,1);snd('stag')}}
// the daggers' heavy (and Detonate) burst every Cut and all the venom; a third of it sprays onto whatever stands close
function aRupture(f,k){const n=f.cut,v=f.ven;if(n+v<1)return;const q=Math.round(((n*2.5)+(v*2.1))*(k||1)*aPow());f.cut=0;f.ven=0;snd('crack',.8,1.25,f.x);aBurst(f.x,aBody(f)*.5,v>n?'#8ab84e':'#b8402c',14);aDmg(f,q,{burst:1,big:1});
  if(!k)A.foes.forEach(o=>{if(o!==f&&aSolid(o)&&Math.abs(o.x-f.x)<1.7)aDmg(o,q*.33,{burst:1})})}
function aStun(f,T){if(f.dead)return;aCancel(f);f.stun=Math.max(f.stun,T)}

/* ---- skills: two slots with cooldowns ---- */
function aSkill(i,free,pw){const p=A.p,k=free||LO.sk[i];if(!k||A.end)return;
  if(!free){if(aBusy()||p.roll||p.cast||p.hop||p.cd[i]>0||aLock())return;if(p.sta<ASK[k].st){aNo('No breath',ACO.say);return}p.sta-=ASK[k].st;p.cd[i]=ASK[k].cd;p.sw=null;p.ch=null;A.lastSk=k}
  const crit=!!free&&aRl('trumpet').length>0,m=(pw||1)*(crit?aMul('trumpet')*aCritK():1)*aPow();
  if(k==='slam'){A.foes.forEach(f=>{if(!aSolid(f)||Math.abs(f.x-p.x)>2.5+aR(f)*.5)return;aStag(f,LO.w==='hammer'?.4:0);aDmg(f,25*m,{skill:1,crit,big:1,stopw:1,kb:.6*(Math.sign(f.x-p.x)||1)})});A.shake=Math.max(A.shake,8);A.fx.push({k:'slam',x:p.x,t:0});aBurst(p.x,.1,'#b89a78',14);snd('slam');if(!free){p.slam=.22;grunt()}}
  else if(k==='smoke'){p.smoke=.85;p.smx=p.x;p.smD=0;p.inv=Math.max(p.inv,.45);if(!free){const room=d=>{const x=p.x+d*2.1;return x<.6||x>ALEN-.6?-1:Math.min(5,...A.foes.filter(aSolid).map(f=>Math.abs(f.x-x)))};const d=room(-p.face)>=room(p.face)?-p.face:p.face;p.hop={t:0,d:d*2.1}}aBurst(p.x,.6,'#a8a098',10);snd('smoke')}
  else if(k==='shield'){p.sh=p.shM=Math.round(25*(pw||1)*(crit?aMul('trumpet'):1));p.shT=6;snd('stoneUp');aBurst(p.x+p.face*.3,.8,'#a8a090',8)}
  else if(k==='det'){const x=p.x+p.face*1.15;A.fx.push({k:'boom',x,t:0});A.shake=Math.max(A.shake,8);snd('boom');aBurst(x,.5,'#f4a050',12);A.foes.forEach(f=>{if(!aSolid(f)||Math.abs(f.x-x)>1.35+aR(f)*.6)return;aDmg(f,22*m,{skill:1,crit,big:1,stopw:1,kb:.5*(Math.sign(f.x-p.x)||1)});if(!f.dead)aRupture(f,1.15*(pw||1))})}
  if(free){aPop(p.x,1.8,SKILL[k].n+'!',ACO.good,.28,1);snd('note',.6,.5)}}
/* ---- spells: the arm goes up for a moment, then the spell goes off ---- */
function aCast(i){const p=A.p,k=LO.sp[i];if(!k||aBusy()||p.roll||p.cast||p.hop)return;if(p.mana<ASP[k].m){aNo('No mana',ACO.say);return}
  if(p.sw&&p.sw.t<p.sw.W.wu+p.sw.W.act)return;p.sw=null;p.ch=null;p.mana-=ASP[k].m;p.cast={t:0,k};p.swQ=0;snd('page')}
function aSpell(k){const p=A.p;
  if(k==='fire'){A.shots.push({x:p.x+p.face*.55,y:.95,dir:p.face,t:0});snd('fire')}
  else if(k==='wall'){A.wall={x:clamp(p.x+p.face*.85,.5,ALEN-.5),t:0,side:p.face};A.foes.forEach(f=>{if(aSolid(f)&&Math.abs(f.x-A.wall.x)<aR(f)+.2)f.x=clamp(A.wall.x+p.face*(aR(f)+.22),.4,ALEN-.4)});snd('stoneUp',1.15);aBurst(A.wall.x,.1,'#a59c8e',10)}
  else if(k==='cloud'){A.foes.forEach(f=>{if(!aSolid(f))return;aVenom(f,8);A.puffs.push({x:f.x,y:aBody(f)*.6,t:0})});snd('cloud')}
  else{A.foes.forEach(f=>{if(!aSolid(f))return;A.zaps.push({x:f.x,y:aBody(f)*.5,t:0,s:Math.random()*9});aDmg(f,26*aPow(),{spell:1,big:1});if(!f.dead)aStun(f,AEN[f.k].boss?.3:.7)});A.shake=Math.max(A.shake,7);snd('bolt')}}
function aDrink(i){const p=A.p,k=p.pk[i];if(!k||A.end||p.potCd>0)return;p.pk[i]=null;p.potCd=1;if(k==='tonic'){const h=Math.min(30,p.max-p.hp);p.hp+=h;aPop(p.x,1.4,'+'+Math.ceil(h),ACO.leaf,.34)}else{p[k]=15;aPop(p.x,1.36,POT[k].n+'!',ACO.good,.28,1);aBurst(p.x,.9,POT[k].c,8)}snd('drink')}

/* ---- the creatures ---- */
// what a blow sounds like: the weapon's own hit, a spell's burst, or a stone's knock; and the creature cries out now and then
function aHitSnd(f,o){const w=LO.w;if(o.strike){if(o.crit)snd('hitC',1,1,f.x);snd(w==='hammer'?'ham':w==='dagger'?'cut':o.big?'hitH':'hit',o.crit?.7:1,1,f.x)}else if(o.fire)snd('fireL',1,1,f.x);else if(o.thorn)snd('glance',1,1,f.x);else if(o.burst||o.skill)snd('hitH',.7,1,f.x);
  if(f.hp>0)foeSnd(f,'H')}
function aDmg(f,d,o){if(f.dead||f.und)return;const e=AEN[f.k],bar=aBarY(f),tick=o.burn||o.venom;d=Math.max(1,Math.round(d*(tick?1:rand(.92,1.08))));f.lag=Math.max(f.lag,f.hp/f.max);f.hp-=d;f.flash=tick?.05:o.lt?.08:.12;if(!tick)f.hurt=1;
  const src=o.venom?'venom':o.burn?'burn':o.burst?'burst':o.skill?'skill':o.spell?'spell':o.thorn?'thorn':o.heavy?'heavy':'strike';A.stat[src]=(A.stat[src]||0)+d;
  aPop(f.x,bar+(f.ven>=1||f.cut>=1?.62:.27),String(d),o.crit?ACO.crit:o.burn?ACO.fire:o.venom?ACO.leaf:o.burst?ACO.hurt:f.open>0?ACO.good:ACO.num,o.crit?.42:tick?.24:o.lt?.26:.31);
  if(!tick){if(o.strike)A.p.mana=Math.min(100,A.p.mana+Math.min(20,d*AQ.manaD/aPow()));A.stop=Math.max(A.stop,o.lt?.018:o.big||o.crit?.08:AQ.stop);A.shake=Math.max(A.shake,o.lt?1.5:o.big?7:3);aBurst(f.x,aBody(f)*.5,f.k==='rat'?'#8a7666':'#7e6352',o.lt?3:o.big?10:6);aHitSnd(f,o)}
  if(o.word)aPop(f.x,aWordY(f),o.word,ACO.good,.32,1);else if(o.crit&&o.strike)aPop(f.x,aWordY(f),'Crit!',ACO.crit,.3,1);
  if(o.kb)f.kb+=o.kb*(e.poise===2?.1:e.poise?.3:1);
  // what stops a wind-up: a heavy blow, a crit, Ground Slam, a Fireball, a blast. Then it braces for a few seconds, so it can't be held for ever. The King shrugs all of it off
  const stop=o.heavy||o.stopw||o.fire||(o.crit&&o.strike&&!e.poise);
  if(f.st==='wind'&&e.poise!==2){if(stop&&A.t-(f.sp||-9)>AQ.stopCd){f.stun=Math.max(f.stun,.55);f.fl=f.sp=A.t;aPop(f.x,aWordY(f),'Stopped!',ACO.good,.3,1);aCancel(f)}}
  else if(f.st==='walk'&&!tick&&e.poise!==2&&A.t-(f.fl||-9)>AQ.flinchCd&&(!e.poise||o.big)){f.stun=Math.max(f.stun,o.big?.38:.16);f.fl=A.t}
  if(f.hp<=0){f.hp=0;f.dead=1;f.deadT=0;f.st='dead';f.burn=0;f.zone=null;f.stun=0;aBurst(f.x,aBody(f)*.5,'#c8b49a',14);foeSnd(f,'D');if(f.k!=='rat')snd('stomp',.7,1,f.x);
    const v=f.ven;if(v>0)aRl('puff').forEach(q=>{const to=A.foes.filter(x=>x!==f&&aSolid(x)).sort((a,b)=>Math.abs(a.x-f.x)-Math.abs(b.x-f.x))[0];if(to){aVenom(to,v*q.v/100);A.puffs.push({x:to.x,y:aBody(to)*.6,t:0});aPop(f.x,1,'Puff!',ACO.leaf,.28,1)}});f.ven=0;f.cut=0}}
function aCancel(f){if(f.st==='wind'||f.st==='act'){f.st='walk';f.t=0;f.zone=null;f.atk=null;f.hn=0}}
// does a blow reach him? Only in front of the creature: its back is always safe, however close he stands. An eruption reaches both ways
const aInZone=(x,f)=>{const z=f.zone;return !!z&&(f.atk&&f.atk.round?x>=z[0]&&x<=z[1]:(x-z[0])*f.face>=0&&(x-z[0])*f.face<=z[1]+.12)};
function aWind(f,a){f.st='wind';f.t=0;f.atk=a;f.hit=0;f.hn=0;A.lastWind=A.t;f.windT=a.wind*A.R.w;aZone(f);if(!a.round)foeSnd(f,a.k==='pound'?'C':'A');if(a.dig||a.round)snd('dig',1,1,f.x)}
// where the blow will land is fixed as the wind-up starts: [from, length ahead], or both edges for an eruption
function aZone(f){const a=f.atk;f.zone=a.round?[f.x+a.z[0],f.x+a.z[1]]:[f.x+f.face*a.z[0],(a.z[1]-a.z[0])*(f.el?1.1:1)]}
function aPerfect(f){const p=A.p,R=p.roll;if(!R||R.perf||R.t>aPerfT())return;if(!(aInZone(R.x0,f)||aInZone(p.x,f)))return;R.perf=1;aPerf(f)}
function aPerf(f){const p=A.p;A.perfN=(A.perfN||0)+1;A.slow=AQ.slowT;p.rc=Math.min(AQ.roll.n,p.rc+1);p.mana=Math.min(100,p.mana+AQ.manaPerf);p.crit=AQ.critT;aPop(p.x,1.4,'Perfect!',ACO.good,.34,1);snd('perf');
  aRl('bell').forEach(q=>{const k=A.lastSk||LO.sk[0];if(k&&k!=='smoke')aSkill(0,k,q.v/100);else if(k)A.p.inv=Math.max(A.p.inv,.6)})}
function aHitP(f,a){const p=A.p;f.hit=1;
  // the Stone Wall takes one blow whole, if it stands between them
  if(A.wall&&A.wall.t<6&&!a.round&&(A.wall.x-f.x)*(p.x-A.wall.x)>0){aBurst(A.wall.x,.5,'#a59c8e',16);snd('rubble',1,1,A.wall.x);A.wall=null;A.shake=Math.max(A.shake,6);return}
  let d=a.d*A.dm*(f.el?1.15:1)*(p.bers>0?1.15:1)*(p.skin>0?.5:1)*rand(.92,1.08);d=Math.max(1,Math.round(d));
  if(p.sh>0){const s=Math.min(p.sh,d);p.sh-=s;d-=s;aDmg(f,Math.max(1,s*.5*aPow()),{thorn:1});aPop(p.x,1.36,'Blocked',ACO.say,.26,1);snd('block');if(p.sh<=0){p.shT=0;snd('shbrk',.8);aBurst(p.x,.8,'#a8a090',12)}if(d<=0){p.inv=.35;A.shake=Math.max(A.shake,4);return}}
  if(A.rel.glass)d=Math.max(d,p.max*.4);// a cursed relic: whatever gets through takes at least 40
  A.taken=(A.taken||0)+d;p.hp=Math.max(0,p.hp-d);p.inv=.7;p.hurt=.3;p.sw=null;p.ch=null;p.swQ=0;p.cast=null;p.hop=null;p.kb=(Math.sign(p.x-f.x)||f.face)*a.kb;
  A.shake=Math.max(A.shake,a.d>20?10:6);A.flash=.35;aPop(p.x,1.38,'-'+d,ACO.hurt,.33);snd('hurt',a.d>20?1.15:1);if(p.hp<=0)aEnd('lost')}
function aStep(f,v,dt){const p=A.p,r=aR(f);let nx=f.x+v*dt;const mn=r+.28;if(A.wall&&A.wall.t<6){const w=A.wall.x,q=r+.2;if(Math.abs(nx-w)<q&&Math.abs(f.x-w)>=q-1e-3)nx=w+(f.x>w?q:-q)}
  if(!p.roll&&Math.abs(nx-p.x)<mn&&Math.abs(f.x-p.x)>=mn-1e-3)nx=p.x+(f.x>p.x?mn:-mn);
  A.foes.forEach(o=>{if(o===f||!aSolid(o))return;const m2=r+aR(o);if(Math.abs(nx-o.x)<m2&&Math.abs(f.x-o.x)>=m2-1e-3)nx=o.x+(f.x>o.x?m2:-m2)});
  f.x=clamp(nx,.4,ALEN-.4);const w0=f.walk;f.walk+=Math.abs(v)*dt*7;if(footDown(w0,f.walk))snd(f.k==='rat'?'stR':'stB',f.k==='king'?1.4:1,f.k==='king'?.85:1,f.x)}
const pickW=a=>{let r=Math.random()*a.reduce((s,q)=>s+q.p,0);for(const q of a){r-=q.p;if(r<=0)return q}return a[a.length-1]};
function aFoe(f,dt){const e=AEN[f.k],p=A.p;
  if(f.dead){f.deadT+=dt;return}
  f.hurt=Math.max(0,f.hurt-dt*4);f.flash=Math.max(0,f.flash-dt);f.lag=Math.max(f.hp/f.max,f.lag-dt*.6);
  if(f.kb&&!f.und){const s=Math.sign(f.kb)*Math.min(Math.abs(f.kb),dt*6);aStep(f,s/dt,dt);f.kb-=s;if(Math.abs(f.kb)<1e-3)f.kb=0}
  if(f.burn>0){f.burn-=dt;f.burnT+=dt;if(f.burnT>=.5){f.burnT-=.5;aDmg(f,AQ.fire.burnD*aPow(),{burn:1});if(f.dead)return}}
  if(f.ven>0&&!f.und){f.venT-=dt;f.venK+=dt;if(f.venK>=.5){f.venK-=.5;aDmg(f,f.ven*AQ.venD*aPow(),{venom:1});if(f.dead)return;if(f.venT<=0)f.ven=Math.max(0,f.ven-2)}}
  if(f.stg>0&&f.stg<1&&A.t-f.stgT>3)f.stg=Math.max(0,f.stg-dt*.12);
  if(f.st==='hide'){// round 1: the Brute waits for the rat to fall (or for a while to pass)
    if(f.wait&&A.t<14&&A.foes.some(o=>o!==f&&!o.dead))return;f.t+=dt;if(f.t>=0){f.st='emerge';f.t=0;snd('dig',f.k==='rat'?.6:1,f.k==='rat'?1.25:1,f.x);aBurst(f.x,.05,'#9c7657',10)}return}
  if(f.st==='emerge'){f.em=Math.min(1,f.em+dt/.8);f.face=Math.sign(p.x-f.x)||f.face;if(f.em>=1){f.st='walk';f.t=0}return}
  if(A.half>0)dt*=.5;
  f.open=Math.max(0,f.open-dt);
  // the King calls two rats at 60% and again at 30%
  if(f.k==='king'&&f.hp<f.max*(f.ph?.3:.6)&&f.ph<2&&!f.und&&f.st==='walk'){f.ph++;const s=A.R.hp;A.foes.push(aMkFoe('rat',.9,1,.1,s,{hpk:.6,sc:.85}),aMkFoe('rat',ALEN-.9,-1,.7,s,{hpk:.6,sc:.85}));aPop(f.x,aBarY(f)+.3,'He calls his rats!',ACO.hurt,.28,1);snd('kinL');snd('ratC',1,1,undefined,.5);f.t=-.4}
  if(f.stun>0){f.stun-=dt;return}
  if(f.st==='under'){f.t+=dt;const d=p.x-f.x;f.x=clamp(f.x+Math.sign(d)*Math.min(Math.abs(d),3*dt),.8,ALEN-.8);if(f.t>.7&&(Math.abs(d)<.15||f.t>1.8)){aWind(f,e.erupt)}return}
  f.t+=dt;const dx=p.x-f.x,dist=Math.abs(dx),a=f.atk;
  if(f.st==='walk'){
    if(f.back>0){f.back-=dt;aStep(f,-Math.sign(dx||1)*e.spd*1.3,dt);return}
    f.face=Math.sign(dx)||f.face;
    // a blow when you are in reach, and never in the same breath as another creature's
    if(!A.end&&A.t-A.lastWind>A.R.gap&&f.t>(f.k==='rat'?.25:.4)*A.R.w){const ok=e.atk.filter(q=>dist<=q.reach*(f.el?1.08:1)&&dist>=(q.min||0)&&(!q.rd||A.round>=q.rd||(q.el&&f.el)));if(ok.length&&!(ok[0].min&&Math.random()>dt*1.5)){aWind(f,pickW(ok));return}}
    if(dist>e.want+.05)aStep(f,Math.sign(dx)*e.spd,dt);else if(dist<e.want-.35)aStep(f,-Math.sign(dx)*e.spd*.6,dt);
    return}
  if(f.st==='wind'){if(f.und&&Math.random()<dt*22){aBurst(f.x+rand(-.45,.45),.12,'#9c7657',2);A.shake=Math.max(A.shake,2.5)}
    if(f.t>=f.windT){f.st='act';f.t=0;f.hit=0;if(a.k==='pound'){A.shake=Math.max(A.shake,6);snd('stomp',1,1,f.x);for(let i=0;i<5;i++)aBurst(f.x+f.face*(.7+(a.z[1]-.7)*i/4),.05,'#b09878',3)}if(a.dig){f.und=1;f.st='under';f.zone=null;f.atk=null;f.stun=0;aBurst(f.x,.1,'#9c7657',18);return}
      if(a.round){f.und=0;aBurst(f.x,.1,'#9c7657',22);A.shake=Math.max(A.shake,9);snd('slam',1,1,f.x);aClampP()}aPerfect(f)}return}
  if(f.st==='act'){if(a.lunge&&!f.hit){const nx=f.x+f.face*a.lunge/a.act*dt;f.x=clamp(nx,.4,ALEN-.4);const w=A.wall;if(w&&w.t<6&&(w.x-f.x)*f.face<aR(f)&&(w.x-f.x)*f.face>-.5){f.hit=1;f.x=w.x-f.face*(aR(f)+.2);A.wall=null;aBurst(w.x,.5,'#a59c8e',16);snd('rubble',1,1,w.x)}}
    if(!f.hit&&f.t<=Math.max(AQ.land,a.lunge?a.act:0)+.06&&aInZone(p.x,f)){if(aPInv())aPerfect(f);else if(p.smoke<=0||p.smD)aHitP(f,a)}
    // a blow that lands in the smoke he left behind is a Perfect, and it readies both skills
    if(p.smoke>0&&!p.smD&&f.st==='act'&&aInZone(p.smx,f)){p.smD=1;p.cd=[0,0];aPerf(f)}
    if(f.st==='act'&&f.t>=a.act){
      f.hn=(f.hn||0)+1;if(f.hn<(a.n||1)){f.face=Math.sign(dx)||f.face;f.st='wind';f.windT=a.wind*A.R.w;f.t=f.windT-a.gn*A.R.w;aZone(f)}else{f.st='rec';f.t=0;if(a.open)f.open=a.rec}
      if(a.lunge){const d=aR(f)+.28;if(!aPInv()&&Math.abs(f.x-p.x)<d)f.x=clamp(p.x-f.face*d,.4,ALEN-.4)}}return}
  if(f.st==='rec'){if(f.t>=a.rec){f.st='walk';f.t=0;f.zone=null;f.atk=null;if(f.k==='rat')f.back=.45}}}

/* ---- the Fireball in flight ---- */
function aShots(dt){A.shots.forEach(s=>{s.t+=dt;s.x+=s.dir*AQ.fire.v*dt;if(s.x<-.5||s.x>ALEN+.5){s.done=1;return}
  const f=A.foes.find(f=>aSolid(f)&&Math.abs(f.x-s.x)<aR(f)+.15);if(f){s.done=1;aDmg(f,AQ.fire.d*aPow(),{fire:1,spell:1,big:1,kb:s.dir*.9});if(!f.dead){f.burn=AQ.fire.burn;f.burnT=0}aBurst(s.x,s.y,'#f4a050',14)}});A.shots=A.shots.filter(s=>!s.done)}
// one small palette for all of them: lantern light, ember, moss, brick and parchment
const ACO={good:'#ffe2a2',crit:'#ffb95c',num:'#f6ead0',say:'#ecdcb8',leaf:'#bfd48c',fire:'#f0a050',hurt:'#ef967a'};
function aPop(x,y,s,c,sz,word){if(!word)y+=.3*A.pops.filter(q=>!q.word&&Math.abs(q.x-x)<.5&&q.t<.3).length;A.pops.push({x,y,s,c,sz,word,t:0})}
function aBurst(x,y,c,n){for(let i=0;i<n;i++){const a=rand(.2,.8)*Math.PI,v=rand(1.6,3.6);A.parts.push({x,y,vx:Math.cos(a)*v*(Math.random()<.5?-1:1),vy:Math.sin(a)*v,t:0,c,r:rand(.04,.075)})}if(A.parts.length>120)A.parts.splice(0,A.parts.length-120)}
function aParts(dt){A.parts.forEach(q=>{q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy-=12*dt;if(q.y<0){q.y=0;q.vy*=-.3;q.vx*=.6}});A.parts=A.parts.filter(q=>q.t<.8)}
function aCam(dt){const p=A.p;let tx=p.x+p.face*.4;const th=A.foes.find(f=>aSolid(f)&&(f.st==='wind'||f.st==='act'))||aNear();
  if(th&&Math.abs(th.x-p.x)<VW*.9)tx=lerp(tx,(p.x+th.x)/2,.5);const goal=aCamAt(tx-VW/2);camX+=(goal-camX)*Math.min(1,dt*5)}
function aEnd(k){if(A.end)return;A.end=k;A.endT=0;A.foes.forEach(f=>{f.zone=null;if(f.st==='wind'||f.st==='act'){f.st='walk';f.atk=null;f.und=0}});snd(k==='won'?'won':'lost')}

/* ---- the loop ---- */
function actStep(rdt){A.shake=Math.max(0,A.shake-rdt*30);A.flash=Math.max(0,A.flash-rdt);A.pops.forEach(q=>q.t+=rdt);A.pops=A.pops.filter(q=>q.t<1.15);
  if(A.stop>0){A.stop-=rdt;return}
  let dt=rdt;if(A.slow>0){A.slow-=rdt;dt*=AQ.slowK}
  if(A.phase==='fight'){A.t+=dt;aPlayer(dt);A.half=Math.max(0,A.half-dt);A.foes.forEach(f=>{aFoe(f,dt);const b=AEN[f.k].bar,up=(f.st==='wind'&&!f.atk.dig)||f.st==='act'?1:0;f.by=(f.by??b[0])+(b[up]-(f.by??b[0]))*Math.min(1,dt*(up?9:6))});aShots(dt);if(A.wall&&(A.wall.t+=dt)>6.25)A.wall=null;if(!A.end&&A.foes.every(f=>f.dead))aEnd('won')}
  aParts(dt);aCam(dt);[['zaps',.3],['fx',.6],['puffs',1.1]].forEach(([k,T])=>{A[k].forEach(z=>z.t+=dt);A[k]=A[k].filter(z=>z.t<T)});if(A.p.slam>0)A.p.slam-=dt;
  if(A.end){A.endT+=rdt;if(A.endT>1.4&&!A.card)aCard(A.end)}}
function actLoop(now){const rdt=Math.min(.05,Math.max(0,(now-aLast)/1000));aLast=now;
  aFps+=(rdt-aFps)*.05;if(aFps>.026&&dprCap>2&&!document.hidden&&!window.__lockDpr){aSlowT+=rdt;if(aSlowT>2){dprCap=2;actSize();aSlowT=0}}else aSlowT=0;
  if(A&&!window.__afrz)actStep(rdt);actRender(now);actHud();requestAnimationFrame(actLoop)}

/* ---- drawing ---- */
// a blow is read from the body: it winds up, holds there trembling, and its claws or teeth glint just before it lands
const aWK=f=>clamp(f.t/f.windT,0,1);
function aFoesDraw(t){A.foes.forEach(f=>{if(f.st==='hide')return;if(f.dead&&f.deadT>1.6)return;if(f.und)return;const a=f.atk;let wind=0,lunge=0,jx=0;
  if(f.st==='wind'){const k=aWK(f);wind=ease(Math.min(1,k/.7));if(k>.7)jx=Math.sin(t*55)*.012*(1+(f.k==='rat'?0:.6))}
  else if(f.st==='act'){wind=1;lunge=clamp(f.t/Math.min(a.act,.12),0,1)}else if(f.st==='rec'){lunge=a&&a.open?1-clamp((f.t-a.rec+.3)/.3,0,1):Math.max(0,1-f.t/.3)}
  if(a&&a.dig){wind=wind*.6;lunge=0}
  // a mole's blow, from the first gathering to the paw back at rest. The second blow of a double comes from the other arm
  let blow=null;if(f.k!=='rat'&&a&&!a.dig&&!f.dead&&(f.st==='wind'||f.st==='act'||f.st==='rec')){const k=a.atk==='pound'?'pound':'swipe',n=f.st==='rec'?(a.n||1)-1:f.hn||0,act=f.st==='act';
    blow=Object.assign(f.st==='wind'?blowAt(k,{left:Math.max(1e-4,f.windT-f.t),T:n?a.gn*A.R.w:f.windT}):blowAt(k,{since:f.t+(act?0:a.act),rec:a.rec,stuck:a.open?a.rec+(act?a.act:0)-f.t:undefined}),{k,n,far:n%2})}
  const o={blow,dig:!!(a&&a.dig&&f.st==='wind'),wind:a&&a.lunge&&f.st==='act'?Math.max(0,1-lunge*1.5):wind,lunge,hurt:f.hurt,walk:f.walk,dead:f.dead?clamp(f.deadT/.8,0,1):0,stun:f.stun>0||f.open>0,atk:a&&(a.dig?'pound':a.atk),flash:f.flash};
  const ga=f.dead?1-clamp((f.deadT-.9)/.6,0,1):1;g.globalAlpha=ga;
  if(f.st==='emerge'){g.save();g.beginPath();g.rect(0,0,SW,GY+.02*U);g.clip();g.translate(0,(1-ease(f.em))*(aBody(f)-.05)*U);drawFoe(f,f.x,f.face,o);g.restore()}
  else drawFoe(f,f.x+jx,f.face,o);f._fr=blow&&!f.dead&&blow.c>1.25&&blow.c<2.7&&!blow.far?o:null;g.globalAlpha=1})}
// the arm that strikes passes in front of the miner, the rest of the creature stays behind him. Only the part that crosses him is painted again: past his lamp it already lies in the light
function aArmsFront(){const p=A.p;A.foes.forEach(f=>{if(f._fr&&!f.und&&(f.st==='wind'||f.st==='act'||f.st==='rec')){const d=Math.sign(f.x-p.x)||1,x0=(p.x-camX)*U;f._fr.front=1;g.save();g.beginPath();g.rect(d>0?x0-2*U:x0-.56*U,-1e4,2.56*U,2e4);g.clip();drawFoe(f,f.x,f.face,f._fr);g.restore()}})}
// where the glint sits: a mole's raised claws, a rat's eye
function aGlint(f){if(f.st!=='wind'||f.und||f.atk.dig)return;const left=f.windT-f.t,T=.3;if(left>T)return;const k=1-left/T,e=AEN[f.k],m=(EN[f.k].sc||1)*(f.el?1.18:1)*f.sc,sz=f.k==='rat'?.15:.2,pt=f.k==='rat'?(f.atk.k==='pounce'?[.47,.3]:[.29,.6]):(tp=>[tp[0],-tp[1]-.06/m])((f._tip||[[-.1,-1.5],[-.1,-1.5]])[f.atk.atk!=='pound'&&(f.hn||0)%2?0:1]);
  const x=(f.x+pt[0]*m*f.face-camX)*U,y=GY-pt[1]*m*U,q=Math.sin(Math.min(1,k*1.15)*Math.PI*.62);g.save();g.globalCompositeOperation='lighter';rglow(x,y,.34*U*q,'#fff2c8',.5);tf(x,y,U,()=>{g.rotate(k*.9);twinkle(0,0,sz*q,'#fffdf0');twinkle(0,0,sz*q,'#fffdf0')});g.restore()}
function aBurrows(){[...new Map(A.foes.map(f=>[f.hx??=f.x,f.k])).entries()].forEach(([x,k])=>{const sx=(x-camX)*U;if(sx>-U&&sx<SW+U)tf(sx,GY,U,()=>burrow(0,k))})}
// burning: little flames lick up the creature (as in v2)
function aFlames(t){A.foes.forEach(f=>{if(!(f.burn>0)||f.dead)return;const h=aBody(f)*.72,big=f.k==='rat'?1:1.3;for(let i=0;i<3;i++){const ph=(t*2.2+i*.37)%1,x=f.x+(i-1)*.2*big,y=h*(.5+.22*Math.sin(i*2.1))+ph*.35;
  tf((x-camX)*U,GY-y*U,U*.45*(1-ph*.5),()=>{g.globalAlpha=Math.min(1,(1-ph)*2);cel(SP([0,-.36,.14,-.06,.12,.16,0,.24,-.12,.16,-.14,-.06]),ph<.5?'#f4a040':'#e8743a',{sd:.04,lw:.9});g.globalAlpha=1})}})}
function aMiner(t){const p=A.p,px=(p.x-camX)*U,base=Object.assign(playerLook(),{tool:A.W.tool,face:p.face,fr:p.fr,mv:p.mv,mw:p.mw,sm:1,lampA:.9,glow:1,shc:'#080402',shA:.5});PKF=0;
  if(p.roll){const k=clamp(p.roll.t/AQ.roll.T,0,1),cy=GY-.48*U;tf(px,GY+.06*U,U,()=>shadowE(0,0,.42,.08,.4,'#080402'));
    g.save();g.translate(px,cy);g.rotate(p.roll.dir*TAU*eo(k));g.scale(1,.92);g.translate(-px,-cy);drawChar(px,GY+.1*U,U*.98,Object.assign(base,{shA:0,mv:false,mw:0,q:QR,lean:.12}));g.restore();
    if(p.roll.perf){g.save();g.globalCompositeOperation='lighter';rglow(px,cy,.9*U,'#ffd27a',.35*(1-k));g.restore()}return}
  // the blow (v2's own key poses): he winds up from wherever he is, the tool comes over his head and lands at the very moment that counts, then he brings it back to his shoulder
  const o={};const s=p.sw;
  if(A.end==='lost'){o.q=.1;o.lean=-.32;o.blinkNow=1}
  else if(p.hurt>0){o.q=QR;o.lean=-.28}
  else if(p.slam>0){o.q=.05;o.effort=1}
  else if(p.cast)o.gpa=1;
  else if(p.ch){const k=clamp(p.ch.t/A.W.hv.ch,0,1);o.q=QW;o.q0=p.ch.q0;o.wk=ease(Math.min(1,k*1.5));o.dn=2;o.lean=-.04*ease(k)+(k>=1?Math.sin(t*46)*.006:0);o.effort=1}
  else if(s){const W=s.W,Tp=W.wu+W.act*AQ.hitAt,Ts=Math.min(.13,Tp*.62),Tw=Tp-Ts,r=(s.t-Tp)/(W.wu+W.act+W.rec-Tp),h=W.big?.34:.22;o.quick=!W.big;o.dn=W.heavy?2:s.i;
    if(s.t<Tw){o.q=QW;o.q0=s.q0;o.wk=ease(s.t/Tw);if(W.big)o.effort=1}else if(s.t<Tp)o.q=lerp(QW,.999,Math.pow((s.t-Tw)/Ts,1.15));else o.q=r<h?lerp(0,.12,r/h):lerp(.12,QR,clamp((r-h)/(1-h),0,1))}
  else o.q=QR;
  p.lq=s||p.ch?o.q:QR;
  if(p.smoke>.3)g.globalAlpha=.3;else if(p.inv>0&&!A.end&&Math.sin(p.inv*42)>0)g.globalAlpha=.55;
  drawChar(px,GY+.1*U,U*.98,Object.assign(base,o));g.globalAlpha=1;p.tip=base.tip;
  if(A.end==='lost'){const cx=px,cy=GY-1.6*U;for(let i=0;i<3;i++){const a=t*3+i*TAU/3;tf(cx+Math.cos(a)*.25*U,cy+Math.sin(a)*.06*U,U,()=>twinkle(0,0,.08,'#ffe6a0'))}}}
/* ---- the Stone Wall, the green cloud, the slam's ring and the blast: v2's own effects ---- */
function aWorldFx(t){const p=A.p,w=A.wall;
  if(w){const up=Math.min(1,w.t/.22),fd=clamp((6.25-w.t)/.25,0,1);g.save();g.globalAlpha=fd;g.beginPath();g.rect(-1e4,-1e4,2e4,1e4+GY+.02*U);g.clip();tf((w.x-camX)*U,GY+(1-up)*1.1*U,U,()=>{g.scale(w.side,1);[[-.05,-.11,.17,.11],[.14,-.1,.11,.1],[.02,-.31,.18,.1],[-.08,-.51,.12,.1],[.11,-.51,.11,.1],[.01,-.71,.16,.1],[-.03,-.89,.12,.085]].forEach(([x,y,rx,ry],i)=>
    cel(RPB([x-rx,y-ry*.8,x+rx,y-ry,x+rx*.95,y+ry*.9,x-rx*.95,y+ry],.04,.012,i+2),['#a59c8e','#9a9184','#aca395'][i%3],{sd:.03,dx:.5,lw:1}))});g.restore()}
  A.puffs.forEach(z=>{const k=z.t/1.1;tf((z.x-camX)*U,GY-(z.y+.42-.26*k)*U,U*(.85+.2*k),()=>{g.globalAlpha=Math.max(0,1-k*k)*.85;cel(PUFF([-.26,0,.21,.05,-.08,.23,.28,-.02,.19,.08,.1,.19]),'#9ac25c',{sd:.07,dx:-.5,lw:1});g.globalAlpha=1})});
  A.fx.forEach(z=>{const k=z.t/.6,sx=(z.x-camX)*U;g.save();if(z.k==='slam'){g.globalAlpha=1-k;g.lineWidth=OLW*2.4;g.strokeStyle=INK;g.beginPath();g.ellipse(sx,GY,(.4+2.2*k)*U,(.1+.25*k)*U,0,0,TAU);g.stroke();g.lineWidth=OLW*1.2;g.strokeStyle='#d8c4a0';g.stroke()}
    else{const sy=GY-.45*U,r=1.35*U;g.globalCompositeOperation='lighter';rglow(sx,sy,r*(.6+.8*k),'#ffb050',.7*(1-k));g.globalCompositeOperation='source-over';g.globalAlpha=1-k;g.lineWidth=OLW*2.2;g.strokeStyle=INK;g.beginPath();g.ellipse(sx,sy,r*(.3+.7*k),r*(.18+.42*k),0,0,TAU);g.stroke();g.lineWidth=OLW*1.1;g.strokeStyle='#ffe0a0';g.stroke()}g.restore()})}
function aSmoke(t){const p=A.p;if(p.smoke<=0)return;const k=Math.min(1,p.smoke/.5),cx=(p.smx-camX)*U;for(let i=0;i<7;i++){const a=i*1.7+t*.8;tf(cx+Math.cos(a)*.42*U,GY-(.6+.45*Math.sin(a*1.3))*U,U,()=>{g.globalAlpha=.8*k;cel(CIR(0,0,.2+.06*Math.sin(t*3+i)),'#d0cabe',{sd:.04,lw:.8});g.globalAlpha=1})}}
// a small count beside the bar: Cuts and venom, with v2's own marks
function aMarks(f,x,y){const pp=[];if(f.ven>=1)pp.push(['venom',Math.round(f.ven)]);if(f.cut>=1)pp.push(['cut',Math.round(f.cut)]);
  pp.forEach(([el,n],i)=>{tf(x+(i-(pp.length-1)/2)*.62*U,y,U,()=>{tf(-.12,0,.62,()=>el==='cut'?cel(SP([-.22,.2,-.1,.02,.2,-.27,.14,-.04,-.02,.15,-.12,.26]),'#d86a50',{sd:.05,dx:-.6,sc:'#a8402c',lw:.9}):cel(SP([0,-.24,.14,0,.1,.16,-.1,.16,-.14,0]),ELEM.venom.c,{sd:.04,lw:.9}));txt(String(n),.13,.005,.24,ACO.num,{st:true,stw:OLW*2.2})})})}
// over the lantern darkness: spells in flight, the charge, the shield, numbers and creature health
function aOver(t){const p=A.p,px0=(p.x-camX)*U;
  A.foes.forEach(f=>{if(!f.dead)aGlint(f)});
  [['bers','#ff6a4a'],['skin','#d8d0c0'],['quick','#f0f070']].forEach(([q,c])=>{const T=p[q];if(!(T>0))return;const bl=T<2?(Math.sin(t*18)>0?1:.35):1;lglow(px0,GY-.75*U,U,c,(.25+.06*Math.sin(t*6))*bl)});
  if(p.ch&&p.ch.t>.06){const k=clamp(p.ch.t/A.W.hv.ch,0,1),full=k>=1,since=p.ch.t-A.W.hv.ch,hd=p.tip||[];g.save();g.globalCompositeOperation='lighter';hd.forEach(([hx,hy])=>{const x=px0+hx*.98*p.face*U,y=GY+.1*U+hy*.98*U;rglow(x,y,(.2+.34*k+(full?.05*Math.sin(t*16):0))*U,full?'#ffd878':'#ff9c40',.25+.45*k);
      if(full){const q=Math.max(.45,1-since*2.2);tf(x,y,U,()=>{g.rotate(t*1.5);twinkle(0,0,.26*q,'#fff6d0')})}});g.restore()}
  if(p.sh>0){const cy=GY-.74*U,r=.7*U,n=Math.max(1,Math.ceil(5*p.sh/(p.shM||1))),up=Math.min(1,(6-p.shT)/.25);for(let i=0;i<n;i++){const a=-1+i*.5,bo=Math.sin(t*2.4+i*1.3)*.03*U;tf(px0+p.face*Math.cos(a)*r,cy+Math.sin(a)*r*.95+bo+(1-up)*.5*U,U,()=>cel(RPB([-.13,-.02,-.07,-.11,.06,-.12,.14,-.03,.1,.1,-.08,.11],.04,.012,7+i),i%2?'#9a9284':'#a8a092',{sd:.03,sc:'#7a7266',lw:1}),(i-2)*.25)}}
  A.zaps.forEach(z=>{const a=1-z.t/.3,x0=(z.x-.5-camX)*U,y0=GY-(F.h+.3)*U,x1=(z.x-camX)*U,y1=GY-z.y*U;g.save();g.globalAlpha=a;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(x0,y0);for(let i=1;i<11;i++){const k=i/11;g.lineTo(lerp(x0,x1,k)+Math.sin(z.s+i*7.3)*16,lerp(y0,y1,k)+Math.cos(z.s+i*5.1)*.12*U)}g.lineTo(x1,y1);g.lineWidth=OLW*3.6;g.strokeStyle=INK;g.stroke();g.lineWidth=OLW*1.9;g.strokeStyle='#d8f2fa';g.stroke();g.globalCompositeOperation='lighter';g.lineWidth=OLW*5;g.strokeStyle='rgba(140,210,240,.25)';g.stroke();g.restore()});
  if(p.cast){const k=clamp(p.cast.t/AQ.cast,0,1),hx=(p.x+p.face*.42-camX)*U,hy=GY-1.0*U;g.save();g.globalCompositeOperation='lighter';rglow(hx,hy,(.3+.4*k)*U,SPELL[p.cast.k].c,.5);g.restore();tf(hx,hy,U*(.25+.25*k),()=>spellArt(p.cast.k))}
  A.shots.forEach(s=>{const sx=(s.x-camX)*U,sy=GY-s.y*U;g.save();g.globalCompositeOperation='lighter';rglow(sx,sy,.75*U,'#ffa040',.55);g.restore();tf(sx,sy,U*.62,()=>{g.scale(s.dir,1);g.rotate(Math.sin(t*20)*.05);spellArt('fire')})});
  if(p.crit>0&&!p.roll){const px=(p.x-camX)*U;lglow(px+p.face*.3*U,GY-.8*U,.8*U,'#ffd27a',.18+.08*Math.sin(t*12))}
  A.parts.forEach((q,i)=>{const a=1-q.t/.8;if(a<=0)return;g.globalAlpha=Math.min(1,a*1.6);tf((q.x-camX)*U,GY-q.y*U,U*q.r*1.3,()=>{g.rotate(q.t*9+i);cel(CHIP[i%3],q.c,{sd:0,lw:.7})});g.globalAlpha=1});
  // creature health: a small bar over each one, with a pale lag where the last blows landed
  const bars=[];A.foes.forEach(f=>{if(!aSolid(f))return;const w=Math.round((f.k==='king'?1.6:f.k==='brute'?1.05:.78)*U),h=Math.max(8,Math.round(U*.085)),x=Math.round((f.x-camX)*U-w/2);let y=Math.round(GY-aBarY(f)*U-6);if(x+w<0||x>SW)return;
    // two creatures side by side: the second bar steps up, so they never run into each other
    let up=0;for(let i=0;i<4&&bars.some(q=>x<q[0]+q[1]+8&&x+w+8>q[0]&&Math.abs(y-up-q[2])<h+8);i++)up+=h+9;bars.push([x,w,y-up]);f.lift=f.lift===undefined?up:f.lift+(up-f.lift)*.22;y=Math.round(y-f.lift);
    const bar=(xx,ww,c)=>{if(ww<=0)return;g.fillStyle=c;g.beginPath();g.roundRect(xx,y,ww,h,3);g.fill()};
    g.fillStyle=OUT;g.beginPath();g.roundRect(x-2,y-2,w+4,h+4,5);g.fill();bar(x,w,'#5a3a2a');bar(x,w*clamp(f.lag,0,1),'#f0dcb0');bar(x,w*clamp(f.hp/f.max,0,1),f.open>0?'#e8b040':'#cf5a3e');
    // the Warhammer's Stagger under it, pulsing when it's full
    if(LO.w==='hammer'){const h2=Math.max(5,Math.round(h*.6)),y2=y+h+4,q=f.stg,full=q>=1;g.fillStyle=OUT;g.beginPath();g.roundRect(x-2,y2-2,w+4,h2+4,4);g.fill();g.fillStyle='#4a3826';g.beginPath();g.roundRect(x,y2,w,h2,2);g.fill();if(q>0){g.fillStyle=full?(Math.sin(t*12)>0?'#fff0b0':'#ffd36a'):'#d9a93a';g.beginPath();g.roundRect(x,y2,w*q,h2,2);g.fill()}}
    aMarks(f,x+w/2,y-.24*U);
    if(f.open>0){g.save();g.globalCompositeOperation='lighter';rglow(x+w/2,y+h/2,w*.6,'#ffd27a',.25+.1*Math.sin(t*10));g.restore()}});
  A.foes.forEach(f=>{if(!aSolid(f))return;const sx=(f.x-camX)*U;if(sx>-.1*U&&sx<SW+.1*U)return;const L=sx<0,wd=f.st==='wind'||f.st==='act',x=L?16:SW-16,y=GY-.55*U,pulse=wd?1+.12*Math.sin(t*18):1;
    tf(x,y,pulse,()=>{const d=L?-1:1;cel(PL([d*11,0,-d*5,-12,-d*5,12]),wd?'#e0583a':'#e8d6a8',{sd:0,lw:1})})});
  A.pops.forEach(q=>{const pp=q.t<.12?1+.5*(1-q.t/.12):q.t>.85?Math.max(0,1-(q.t-.85)/.25):1;if(pp<=0)return;let sx=(q.x-camX)*U;const sy=GY-(q.y+q.t*(q.word?.22:.42))*U;
    if(q.word){const hw=txtW(q.s,q.sz*U*pp)/2+10;sx=clamp(sx,hw,SW-hw)}tf(sx,sy,U*pp,()=>txt(q.s,0,0,q.sz,q.c,{st:true,stw:OLW*2.3}))});
  if(A.flash>0){g.fillStyle=`rgba(200,40,20,${(A.flash*.35).toFixed(3)})`;g.fillRect(0,0,SW,SH)}}
function actRender(now){const t=now/1000,w=SW,h=SH;g.setTransform(dpr,0,0,dpr,0,0);K=1;ART.built=0;artCheck();
  if(!F||!A)return;const pl=mpal(F.D);
  if(ML._F!==F){ML._F=F;['mfar','mwall','mfore'].forEach(k=>ART.strips.delete(k))}
  const sk=A.shake;if(sk>0)g.setTransform(dpr,0,0,dpr,dpr*(Math.random()-.5)*sk,dpr*(Math.random()-.5)*sk);
  const cam=camX*U;
  ML.far.y0=GY-(F.h+.2)*U;ML.far.h=(F.h+.2)*U;ML.far.maxX=F.len*U*.35+SW+U;ML.wall.y0=0;ML.wall.h=SH;ML.wall.maxX=F.len*U+SW;ML.fore.y0=SH-1.1*U;ML.fore.h=1.1*U;ML.fore.maxX=F.len*1.2*U+SW+U;
  g.fillStyle=pl.far;g.fillRect(-20,-20,w+40,h+40);strip(ML.far,cam);strip(ML.wall,cam);
  F.beams.forEach((bm,i)=>{const px=(bm.x-camX)*U;if(px<-U*2||px>w+U*2)return;tf(px,GY,U,()=>{lglow(0,-2.42,.5,'#ffd070',.5+.1*Math.sin(t*7+i))})});
  F.gl.forEach(([x,y,k,p])=>{const px=(x-camX)*U;if(px<-20||px>w+20)return;const tw=Math.sin(t*2+p);if(tw>.85)tf(px,GY,U,()=>twinkle(0,-y-.12,.07*(tw-.85)/.15*1.4,'#fffbe0'))});
  aBurrows();aWorldFx(t);aFoesDraw(t);aFlames(t);aMiner(t);aArmsFront();A.foes.forEach(f=>{if(f.und&&!f.dead)drawMound(f,t)});aSmoke(t);
  // lantern light (as on a mine floor): a low-res darkness map with warm pools
  const lights=[];F.beams.forEach(b=>lights.push([(b.x-camX)*U,GY-2.45*U,2.9*U,1,1]));const p=A.p;lights.push([(p.x-camX+.22*p.face)*U,GY-1.25*U,2.3*U,.95,.6]);
  A.foes.forEach(f=>{if(f.st!=='hide'&&!(f.dead&&f.deadT>1.2))lights.push([(f.x-camX)*U,GY-.6*U,(f.k==='king'?2.1:1.6)*U,.88,f.burn>0?.3:0])});
  A.shots.forEach(s=>lights.push([(s.x-camX)*U,GY-s.y*U,1.6*U,1,1.4]));if(p.cast)lights.push([(p.x-camX+.42*p.face)*U,GY-U,1.3*U,.8,1]);
  mineLight(lights,pl,.5);
  g.save();g.globalCompositeOperation='lighter';F.motes.forEach(([x,y,q])=>{const px=(x-camX+Math.sin(t*.3+q)*.3)*U,py=GY-((y+t*.05+q)%F.h)*U;if(px<0||px>w)return;if(!F.beams.some(b=>Math.abs(b.x-x)<1.6)&&Math.abs(x-p.x)>1.8)return;g.fillStyle=`rgba(255,220,160,${.25+.2*Math.sin(t*3+q)})`;g.beginPath();g.arc(px,py,1.6,0,7);g.fill()});g.restore();
  aOver(t);g.setTransform(dpr,0,0,dpr,0,0);finish()}

/* ---- the controls and your card: v2's own fight buttons, laid out for one thumb ---- */
function rollIco(){const cx=.165,cy=-.03,r=.2,a0=Math.PI*.78,a1=Math.PI*2.28,c='#f0e2b8',ln=(p,w)=>{g.lineCap='round';g.lineJoin='round';g.lineWidth=w+OLW*2/K;g.strokeStyle=OUT;g.stroke(p);g.lineWidth=w;g.strokeStyle=c;g.stroke(p)};
  const arc=new Path2D();arc.arc(cx,cy,r,a0,a1);
  const sp=new Path2D();[[-.38,-.12,-.26],[-.4,.06,-.28]].forEach(([x0,y,x1])=>{sp.moveTo(x0,y);sp.lineTo(x1,y)});
  // the arrowhead, pointing along the ring at its end
  const ex=cx+Math.cos(a1)*r,ey=cy+Math.sin(a1)*r,tx=-Math.sin(a1),ty=Math.cos(a1),nx=Math.cos(a1),ny=Math.sin(a1),L=.18,W=.15,
    hd=PL([ex+tx*L,ey+ty*L,ex-tx*.05+nx*W,ey-ty*.05+ny*W,ex-tx*.05-nx*W,ey-ty*.05-ny*W]);
  ln(sp,.065);ln(arc,.13);cel(hd,c,{sd:0,lw:1})}
const aSlots=()=>[...LO.sk.map((k,i)=>'sk'+i),...LO.sp.map((k,i)=>'sp'+i)];
function aRolls(b,d,gap){let e=b.querySelector('.rc');if(!e){e=document.createElement('span');e.className='rc';e.innerHTML='<i><b></b></i>'.repeat(AQ.roll.n);b.appendChild(e)}e.style.top=`calc(100% + ${gap}px)`;e.style.gap=Math.round(d*.34)+'px';[...e.children].forEach(q=>q.style.width=q.style.height=d+'px')}
function actLayout(){const {port,m,S}=aPads(),land=!port,Gd=Math.round(S*.8),dk=land?60:66,sl=aSlots(),nP=LO.pk.length;
  // on its side, a phone's notch and rounded corners push the edge in
  const IL=Math.max(0,AIN.l-m),IR=Math.max(0,AIN.r-m);
  const pos=(id,side,b,w,left)=>{const e=$(id);side+=left?IL:IR;e.style.width=e.style.height=w+'px';e.style.top='auto';e.style.bottom=`calc(env(safe-area-inset-bottom) + ${b}px)`;e.style[left?'right':'left']='auto';e.style[left?'left':'right']=side+'px';e.style.display='';round(e,w,/^s[kt]|^fst|^mv/.test(id)?'gold':'wood')};
  const rc=Math.round(clamp(Gd*.2,15,18)),rg=6;pos('fst',m,m,S);pos('fgd',m+S+10,Math.round(m+(S-Gd-rg-rc)/2)+rg+rc,Gd);aRolls($('fgd'),rc,rg);pos('mvL',m,m+(S-dk)/2,dk,1);pos('mvR',m+dk+10,m+(S-dk)/2,dk,1);
  ['sk0','sk1','sp0','sp1'].forEach(id=>$(id).style.display='none');const st=$('fpk'),fp=$('fp'),n=Math.max(1,sl.length),row=sl.slice().reverse();let sw;
  const strap=(l,b,w,h)=>{st.style.display=nP?'':'none';if(nP)Object.assign(st.style,{width:w+'px',height:h+'px',left:l+IL+'px',right:'auto',top:'auto',bottom:`calc(env(safe-area-inset-bottom) + ${b}px)`})};
  if(land){// on its side everything sits under the floor line, so no button ever covers the fight; your health goes to the top left
    const l=m+2*dk+22,pw=nP*42+12,r=m+S+Gd+20;strap(l,m+(S-48)/2,pw,48);sw=Math.round(clamp((SW-IL-IR-r-l-(nP?pw+12:0)-6)/n-6,38,54));row.forEach((id,i)=>pos(id,r+i*(sw+6),m+(S-sw)/2,sw));
    Object.assign(fp.style,{left:m+IL+'px',right:'auto',width:Math.min(236,Math.round((SW-350)/2-m-10))+'px',top:AIN.t+10+'px',bottom:'auto'})}
  else{// upright: skills and spells over Strike, the pockets over Walk
    sw=Math.min(56,Math.floor((SW-2*m-(nP?nP*42+18:0)-10)/n-6));const b1=m+S+10;row.forEach((id,i)=>pos(id,m+i*(sw+6),b1,sw));strap(m,b1+(sw-48)/2,nP*42+12,48);
    Object.assign(fp.style,{left:m+'px',right:'auto',width:(SW-2*m)+'px',bottom:'auto',top:Math.round(GY+aFl*U)+'px'})}
  paintIcon(ensureCv('fst'),()=>icoW(LO.w),Math.round(S*.66));
  paintIcon(ensureCv('fgd'),rollIco,Math.round(Gd*.64));
  LO.sk.forEach((k,i)=>{const b=$('sk'+i);paintIcon(ensureCv2(b),()=>skIcon(k),Math.round(sw*.7));costDots(b,ASK[k].st);b.setAttribute('aria-label',SKILL[k].n)});
  LO.sp.forEach((k,i)=>{const b=$('sp'+i);paintIcon(ensureCv2(b),()=>tf(0,.02,.92,()=>spellArt(k)),Math.round(sw*.7));b.setAttribute('aria-label',SPELL[k].n)});
  [0,1,2].forEach(i=>{const b=$('pk'+i),k=LO.pk[i];b.style.display=k?'':'none';if(k){paintIcon(ensureCv2(b),()=>tf(0,-.02,.92,()=>potArt(k)),38);b.setAttribute('aria-label',POT[k].n)}});
  $('fgd').setAttribute('aria-label',`Roll, ${AQ.roll.n} charges`);$('fst').setAttribute('aria-label','Strike: tap, hold for a heavy');
  aHang()}
/* the view: the chamber fills what the player sees. Its ceiling sits just under the top of the screen, its floor and rails just above
   your card and the thumb buttons. The frames below go from roomy to tight ([rock above, floor shown under the ground line]); the first that fits wins */
const AIN=INS,ACDH=66;
const aPads=()=>{const port=SH>SW,m=port?14:10;return {port,m,S:port?Math.min(112,Math.round(SW*.29)):84,sw:56}};
let aFl=.8;
function actSize(){resize();insets();const {port,m,S,sw}=aPads(),pads=SH-AIN.b-m-S-(port?10+sw:0)-10-(port?ACDH+12:0);
  let u=port?clamp(SW/5.55,54,112):clamp(SW/13,48,132),h;const FR=port?[[92,.8],[92,.44],[56,.44],[18,.44]]:[[120,.76],[84,.76],[84,.36],[34,.36],[12,.36]];
  for(const fr of FR){const top=AIN.t+fr[0],fl=aFl=fr[1];let room=pads-fl*u-top;if(room<3.2*u){if(fr===FR[FR.length-1]){u=(pads-top)/(3.2+fl);room=3.2*u}else continue}
    h=clamp(room/u,3.2,port?4.3:3.8);GY=Math.round(top+(room-h*u)/2+h*u);break}
  U=u;AH=h;if(F)F=WD=arenaFloor(F.D);VW=SW/U;if(A)camX=aCamAt(camX);actLayout()}
function actHud(){if(!A)return;const p=A.p;setH($('fph'),Math.ceil(p.hp)+' / '+p.max);$('fpf').style.width=(100*p.hp/p.max).toFixed(1)+'%';$('fp').classList.toggle('low',p.hp<p.max*.3);
  const sb=$('fsta');sb.classList.toggle('out',A.t-(A.noB??-9)<.32);if(sb.childElementCount!==AQ.sta)sb.innerHTML='<i><b></b></i>'.repeat(AQ.sta);[...sb.children].forEach((q,i)=>{const h=(100*clamp(p.sta-i,0,1)).toFixed(0)+'%';if(q.firstChild.style.height!==h)q.firstChild.style.height=h});
  $('fmb').style.display=LO.sp.length?'':'none';$('fmf').style.width=p.mana.toFixed(1)+'%';LO.sp.forEach((k,i)=>{const b=$('sp'+i),q=clamp(p.mana/ASP[k].m,0,1);b.querySelector('.mf').style.setProperty('--m',(100*q).toFixed(1)+'%');b.classList.toggle('rdy',q>=1)});
  LO.sk.forEach((k,i)=>{const b=$('sk'+i),q=p.cd[i]/ASK[k].cd;b.querySelector('.cd').style.setProperty('--p',(100*q).toFixed(1)+'%');b.classList.toggle('cool',q>0);b.classList.toggle('poor',p.sta<ASK[k].st)});
  LO.pk.forEach((k,i)=>{$('pk'+i).disabled=!p.pk[i]});
  const rb=$('fgd').querySelector('.rc');rb.classList.toggle('out',A.t-(A.noR??-9)<.32);[...rb.children].forEach((q,i)=>{const v=clamp(p.rc-i,0,1),h=Math.floor(100*v)+'%';if(q.firstChild.style.height!==h)q.firstChild.style.height=h;q.classList.toggle('on',v>=1)});
  $('fgd').classList.toggle('poor',p.rc<1);$('fst').classList.toggle('ch',p.crit>0||!!(p.ch&&p.ch.t>=A.W.hv.ch))}
/* ---- choosing a build: everything is open. Tap to take or leave; the last thing you tapped is explained at the bottom ---- */
const icoW=k=>{if(k==='dagger'){tf(-.32,.2,1.15,()=>toolArt('dagger'),-.62);tf(-.1,.36,1.15,()=>toolArt('dagger'),-1.02)}else tf(-.27,.27,k==='hammer'?.86:.98,()=>toolArt(AW[k].tool),-.85)};
const icoV=k=>{const f=(kk,x,y,s,q)=>tf(x,y,s,()=>{g.scale(-1,1);(kk==='rat'?ratArt:bruteArt)(Object.assign({t:0,br:0,seed:1},q||{}))});
  if(k==='duo'){f('brute',.14,.36,.52);f('rat',-.06,.44,.44)}else if(k==='pack'){f('rat',.06,.1,.4);f('rat',-.04,.27,.42);f('rat',.06,.44,.44)}else if(k==='elite'){g.save();g.globalCompositeOperation='lighter';rglow(0,-.05,.62,'#e8a020',.6);g.restore();f('brute',.09,.42,.58)}else f('brute',.09,.44,.56,{king:1})};
const ASEC=[
  {t:'Weapon',row:1,items:()=>Object.keys(AW).map(k=>({k,n:AW[k].n,d:AW[k].d,ic:()=>icoW(k),on:LO.w===k,go(){LO.w=k}}))},
  {t:'Edge',row:1,items:()=>Object.keys(AEDGE).map(k=>({k,n:AEDGE[k].n,d:AEDGE[k].d,ic:()=>{tf(-.3,.3,1.3,()=>toolArt('dagger'),-.85);if(k==='venom')tf(.24,.2,1,()=>cel(SP([0,-.24,.14,0,.1,.16,-.1,.16,-.14,0]),ELEM.venom.c,{sd:.04,lw:1}))},on:LO.e===k,go(){LO.e=k}}))},
  {t:'Skills, up to 2',items:()=>Object.keys(ASK).map(k=>({k,n:SKILL[k].n,d:ASK[k].d,ic:()=>skIcon(k),on:LO.sk.includes(k),go(){aTog(LO.sk,k,2)}}))},
  {t:'Spells, up to 2',items:()=>Object.keys(ASP).map(k=>({k,n:SPELL[k].n,d:ASP[k].d,ic:()=>tf(0,.02,.92,()=>spellArt(k)),on:LO.sp.includes(k),go(){aTog(LO.sp,k,2)}}))},
  {t:'Potions, 3 pockets',items:()=>Object.keys(APT).map(k=>{const c=LO.pk.filter(q=>q===k).length;return {k,n:POT[k].n,d:APT[k].d+(LO.pk.length>=3?' Your pockets are full: tap a chosen potion to empty its pockets.':''),ic:()=>tf(k==='quick'?-.05:0,k==='quick'?.03:-.02,k==='quick'?.8:.92,()=>potArt(k)),on:c>0,c:c>1?'×'+c:'',go(){if(LO.pk.length<3)LO.pk.push(k);else LO.pk=LO.pk.filter(q=>q!==k)}}})},
  {t:'Relics, up to 5. Tap again for its cursed version',items:()=>ARK.map(k=>{const i=LO.r.findIndex(q=>q.replace('!','')===k),cu=i>=0&&LO.r[i].endsWith('!'),R=ARL[k];return {k,n:(cu?'Cursed ':'')+RELIC[k].n,d:R.d(R.v[cu?1:0])+(cu?' The curse: every hit on you takes at least 40 health.':''),ic:()=>tf(0,.02,.46,()=>relicCharm(k,cu?'cu':'e',{seed:3,glow:false})),on:i>=0,cu,c:i>=0?String(i+1):'',go(){if(i<0){if(LO.r.length<5)LO.r.push(k)}else if(!cu)LO.r[i]=k+'!';else LO.r.splice(i,1)}}})},
  {t:'Against',items:()=>Object.keys(AVS).map(k=>({k,n:AVS[k].n,d:AVS[k].d,ic:()=>icoV(k),on:LO.vs===k,go(){LO.vs=k}}))}];
function aTog(a,k,n){const i=a.indexOf(k);if(i>=0)a.splice(i,1);else{if(a.length>=n)a.shift();a.push(k)}}
let aSaid='';
function aSet(){const box=$('aset');A.phase='ready';A.card=1;aUnhang();$('abld').style.display='none';$('fui').style.visibility=$('mv').style.visibility='hidden';box.style.display='flex';const bd=box.querySelector('.bd'),y=bd.scrollTop;bd.innerHTML='';
  const say=q=>{aSaid=q;box.querySelector('.dsc').innerHTML=q};
  const sec=(t,row)=>{const h=document.createElement('section');if(row)h.className='half';h.innerHTML=`<h3>${t}</h3><div class="g"></div>`;bd.appendChild(h);return h.lastChild};
  const q=sec('Quick builds');q.className='g q';ABLD.forEach(b=>{const e=document.createElement('button');e.className='chip';e.textContent=b.n;e.onclick=()=>{Object.assign(LO,{w:b.w,e:b.e,sk:b.sk.slice(),sp:b.sp.slice(),pk:b.pk.slice(),r:b.r.slice()});say(`<b>${b.n}</b>: ${AW[b.w].n}, ${AEDGE[b.e].n.toLowerCase()}, ${b.r.map(r=>(r.endsWith('!')?'cursed ':'')+RELIC[r.replace('!','')].n).join(', ')}.`);aSet()};q.appendChild(e)});
  const chips=()=>ABLD.forEach((b,i)=>q.children[i].classList.toggle('on',b.w===LO.w&&b.e===LO.e&&['r','sk','sp','pk'].every(k=>b[k].join()===LO[k].join())));chips();
  const fresh=[];ASEC.forEach(S=>{const gr=sec(S.t,S.row);S.items().forEach((it,n)=>{const e=document.createElement('button'),c=document.createElement('canvas'),b=document.createElement('i');e.className='tile';e.dataset.k=it.k;e.append(c,b);gr.appendChild(e);let cu;
    const up=()=>{const q=S.items()[n];e.className='tile'+(q.on?' on':'')+(q.cu?' cu':'');e.setAttribute('aria-label',q.n);e.setAttribute('aria-pressed',q.on);b.textContent=q.c||'';b.style.display=q.c?'':'none';if(q.cu!==cu||cu===undefined){cu=q.cu||false;paintIcon(c,q.ic,44)}};up();fresh.push(up);
    e.onclick=()=>{S.items()[n].go();const q=S.items()[n];say(`<b>${q.n}</b>${q.on?'':' (not taken)'}: ${q.d}`);fresh.forEach(f=>f());chips();aSave()}})});
  box.querySelector('.dsc').innerHTML=aSaid||'Tap Strike to hit, hold it for a heavy blow. The three circles are your rolls. Roll just as a blow lands for a Perfect: that roll comes back at once.';bd.scrollTop=y;aSave()}
function aSetGo(){aStart(1,true)}
/* ---- the sign at the end of a fight: planks in a frame of logs, lashed with rope, let down on two ropes from the dark above.
   Everything is drawn in units of 100 css px around the text and buttons, so logs, planks, nails and rope keep their natural size ---- */
// a log lying from x0 to x1: round, barked, a knot, and both sawn ends showing their rings. It is drawn upright when up is set
function aLog(x0,x1,y,r,seed,up){const R=mulb(seed*97+3),L=x1-x0,n=Math.max(2,Math.round(L/.55)),T=[],B=[];for(let i=0;i<=n;i++){const x=x0+L*i/n,q=()=>(R()-.5)*r*.13;T.push(x,y-r+q());B.unshift(x,y+r+q())}
  const b=SP(T.concat(B),.62);cel(b,'#93643d',{sd:r*.5,dx:0,sc:'#6b4427',lw:1});
  g.save();g.clip(b);const hl=SO([x0,y-r*.5,x0+L*.3,y-r*.62,x0+L*.7,y-r*.55,x1,y-r*.6]);g.lineCap='round';g.lineWidth=r*.34;g.strokeStyle='rgba(206,158,104,.4)';g.stroke(hl);
  for(let i=0,m=Math.round(L*5);i<m;i++){const x=x0+r*.7+(L-r*1.4)*(i+R()*.8)/m,yy=y+r*(R()*1.5-.72),l=.06+R()*.13;stk(SO([x,yy,x+l*.5,yy+(R()-.5)*.018,x+l,yy+(R()-.5)*.012]),.36,'rgba(74,44,24,.75)')}g.restore();
  if(up)return;const kx=x0+L*(.3+R()*.4),ky=y+r*.12;
  cel(EL(kx,ky,r*.27,r*.2),'#7a4f2f',{sd:0,lw:.5});fl(EL(kx,ky,r*.12,r*.08),'#4c2e1a');
  [[x0,-1],[x1,1]].forEach(([x,d])=>{const e=ELL(x,y,r*.46,r*1.01);cel(e,'#dbb57f',{sd:r*.12,dx:.4,sc:'#b98d58',lw:1});[.66,.34].forEach(q=>{g.lineWidth=OLW*.34/K;g.strokeStyle='rgba(128,82,42,.8)';g.stroke(ELL(x-d*.004,y+.004,r*.46*q,r*q))})})}
// a rope hanging straight down, with the lay of its strands
function aRope(x,y0,y1,w){const p=new Path2D();p.moveTo(x,y0);p.lineTo(x,y1);cord(p,w,'#b89c6a');g.save();g.beginPath();g.rect(x-w/2,y0,w,y1-y0);g.clip();g.lineWidth=OLW*.36/K;g.strokeStyle='rgba(92,66,34,.8)';g.beginPath();for(let y=y0-w;y<y1;y+=w*.95){g.moveTo(x-w/2,y+w*.8);g.lineTo(x+w/2,y)}g.stroke();g.restore()}
// W, H: the sign's outer edges; up: how far the ropes run; seams: between the planks; keep: boxes of the words and buttons, which the grain
// stays clear of; tx, ty, ts: the title's middle and size. All in css px
function aSign(c,W,H,up,seams,keep,title,tx,ty,ts){const pad=22,w=W+2*pad,h=H+up+12;c.width=Math.ceil(w*dpr);c.height=Math.ceil(h*dpr);c.style.cssText=`position:absolute;left:${-pad}px;top:${-up}px;width:${w}px;height:${h}px;z-index:-1;pointer-events:none`;
  const x=c.getContext('2d'),sg=g,sk=K,sp=PAINT,so=OLW;g=x;K=1;PAINT=true;OLW=2.3;x.setTransform(dpr,0,0,dpr,pad*dpr,up*dpr);
  try{tf(0,0,100,()=>{const w=W/100,h=H/100,r=.125,xl=r*1.05,xr=w-r*1.05,yt=r,yb=h-r,Y=[yt,...seams.map(v=>v/100),yb];
    // the planks: behind the logs, each with its own tone, nailed at both ends
    const clr=(x0,x1,y)=>!keep.some(k=>x1>k[0]/100-.07&&x0<k[2]/100+.07&&y>k[1]/100-.035&&y<k[3]/100+.035);
    for(let i=0;i<Y.length-1;i++){const a=Y[i],b=Y[i+1],R=mulb(i*31+7),d=(R()-.5)*.012;const q=RPB([xl,a+d,xr,a-d,xr,b+(i<Y.length-2?((mulb(i*31+38)()-.5)*-.012):0),xl,b],.01,.006,i+3);cel(q,['#c79d69','#c0955f','#caa06c'][i%3],{sd:.05,sc:'#a47a49',lw:1});
      const ia=i?a:yt+r,ib=i<Y.length-2?b:yb-r;g.save();g.clip(q);for(let k=0,n=Math.round((xr-xl)*(ib-ia)*26);k<n;k++){const l=.14+R()*.42,x0=xl+r+R()*(xr-xl-2*r-l),yy=ia+.05+R()*Math.max(0,ib-ia-.1);if(!clr(x0,x0+l,yy))continue;const e=(R()-.5)*.02;stk(SO([x0,yy,x0+l*.35,yy+e,x0+l*.7,yy-e*.6,x0+l,yy+e*.3]),.38,`rgba(104,68,36,${(.26+R()*.24).toFixed(2)})`)}g.restore();
      const m=(ia+ib)/2;[xl+r+.075,xr-r-.075].forEach(nx=>{if(!clr(nx-.03,nx+.03,m))return;fl(EL(nx,m,.026,.026),'#33251c');fl(EL(nx-.007,m-.008,.01,.01),'#a89b8c')})}
    // the frame: posts, then the two beams over them, tied at every crossing
    g.save();g.translate(xl,0);g.rotate(Math.PI/2);aLog(yt,yb,0,r*.92,5,1);g.restore();g.save();g.translate(xr,0);g.rotate(Math.PI/2);aLog(yt,yb,0,r*.92,8,1);g.restore();
    const o=.12;aLog(-o,w+o,yb,r,3);aLog(-o,w+o,yt,r,2);
    [[xl,yt],[xr,yt],[xl,yb],[xr,yb]].forEach(([a,b],i)=>{ropeWrap(a,b,.335,.76,3);ropeWrap(a,b,.335,-.76,3)});
    // the two ropes it hangs on, each wound round the top beam
    [w*.24,w*.76].forEach(a=>{aRope(a,-up/100-.1,yt-r*.9,.052);ropeWrap(a,yt,2*r+.03,.06,3)});
    letterHand(title,tx/100,ty/100,ts/100,'#3a2414')})}finally{g=sg;K=sk;PAINT=sp;OLW=so}}
function aCard(k){A.card=1;const c=$('acard'),p=A.p,s=Math.round(A.t);let h='',tt;
  if(k==='won'){tt=`Round ${A.round} won`;h=`<p>${s} s, ${Math.ceil(p.hp)} health left${A.perfN?`, ${A.perfN} Perfect${A.perfN>1?'s':''}`:''}.</p><div class="bb"><button class="btn gold go">Round ${A.round+1}</button><button class="btn dark again">Again</button><button class="btn dark bld">Build</button></div>`}
  else{const L=A.foes.filter(f=>!f.dead),n=L.reduce((a,f)=>a+Math.ceil(f.hp),0);tt='Knocked out';h=`<p>Round ${A.round}: ${L.length===1?`the ${AEN[L[0].k].n} had ${n} health left`:`they had ${n} health left`}.</p><div class="bb"><button class="btn gold go">Try again</button><button class="btn dark bld">Build</button></div>`}
  c.innerHTML=`<canvas></canvas><div class="tx"><div class="tt">${tt}</div>`+h.replace('<div class="bb">','</div><div class="bb">');c._t=tt;c.className='';c.style.display='';document.body.classList.add('aend');aHang();void c.offsetWidth;c.classList.add('in');snd('creak',.7);setTimeout(()=>{if(A.card&&c.classList.contains('in'))snd('tock',.8)},300);
  const ag=c.querySelector('.again');c.querySelector('.go').onclick=()=>aStart(k==='won'?A.round+1:A.round,true);c.querySelector('.bld').onclick=aSet;if(ag)ag.onclick=()=>aStart(A.round,true)}
// hang the sign over the fighters, clear of his head. On a low, wide screen the sign is low and wide too: words on the left, buttons on the right
function aHang(){const c=$('acard');if(!c||c.style.display==='none'||!c._t)return;const low=SW>SH&&SH<500,W=low?Math.min(SW-60,630):Math.min(SW-44,SH>SW?350:430);c.classList.toggle('low',low);c.style.width=W+'px';
  const H=c.offsetHeight,lo=AIN.t+(low?14:16),hi=Math.max(lo,GY-1.32*U-H),top=Math.round(lerp(lo,hi,.7));c.style.top=top+'px';c.style.setProperty('--up',top+'px');
  const o=c.getBoundingClientRect(),sc=c.offsetWidth/Math.max(1,o.width),bx=e=>{const q=e.getBoundingClientRect();return[(q.left-o.left)*sc,(q.top-o.top)*sc,(q.right-o.left)*sc,(q.bottom-o.top)*sc]},t=bx(c.querySelector('.tt')),pe=c.querySelector('p'),rg=document.createRange();rg.selectNodeContents(pe);const q=bx(rg),b=[...c.querySelectorAll('.btn')].map(bx);
  const mx=(t[0]+t[2])/2,tw=t[2]-t[0],w1=letterPx(c._t,40),ts=Math.min(low?33:40,40*(tw-8)/Math.max(1,w1)),hw=w1*ts/80,mid=(t[3]+q[1])/2,my=(26+mid)/2-.5;
  aSign(c.querySelector('canvas'),W,H,top+60,low?[mid]:[mid,(q[3]+b[0][1])/2],[[mx-hw,my-ts*.42,mx+hw,my+ts*.42],q,...b],c._t,mx,my,ts)}
function letterPx(t,s){const k=K;K=1;try{return letterW(t,s)}finally{K=k}}
// it goes back up as the next round starts
function aUnhang(){const c=$('acard');document.body.classList.remove('aend');if(!c.classList.contains('in')){c.style.display='none';return}c.classList.remove('in');c.classList.add('out');setTimeout(()=>{if(c.classList.contains('out'))c.style.display='none'},260)}
function aStart(round,go){aPtr.clear();ACTL.forEach(q=>aBtn(q[1],0));actNew(round);actLayout();aUnhang();if(go){snd('guard');A.phase='fight';A.card=0;$('aset').style.display='none';$('fui').style.visibility=$('mv').style.visibility='';$('abld').style.display=''}else aSet()}
function actStart(){M=freshMeta();M.snd=1;M.wpn='pick';M.tutF=1;
  [...document.body.children].forEach(el=>{if(el.tagName==='SCRIPT'||el.tagName==='STYLE'||['game','fui','mv'].includes(el.id))return;el.style.display='none'});
  $('fui').classList.remove('hide');['fe','fch'].forEach(id=>{const e=$(id);if(e)e.style.display='none'});$('mv').style.display='block';$('fpk').classList.remove('hide');[...$('fpk').querySelectorAll('.pk')].forEach((b,i)=>b.id='pk'+i);
  const c=document.createElement('div');c.id='acard';c.style.display='none';document.body.appendChild(c);
  const b=document.createElement('button');b.id='abld';b.className='btn dark';b.textContent='Build';b.onclick=()=>{if(A.phase==='fight')aSet()};document.body.appendChild(b);
  const q=document.createElement('div');q.id='aset';q.className='card';q.style.display='none';q.innerHTML='<div class="bd"></div><div class="ft"><p class="dsc"></p><button class="btn gold go">Fight</button></div>';document.body.appendChild(q);q.querySelector('.go').onclick=aSetGo;
  const st=document.createElement('style');st.textContent=`#acard{position:fixed;z-index:6;left:0;right:0;margin:0 auto;box-sizing:border-box;padding:32px 34px 38px;text-align:center;font:600 18px/1.25 var(--tf);color:var(--ink);transform-origin:50% calc(var(--up,0px)*-1)}
#acard canvas{position:absolute}#acard .tt{height:46px;font-size:1px;color:transparent}#acard p{margin:8px 0 0;text-wrap:balance}#acard .bb{display:flex;gap:9px;justify-content:center;margin-top:16px}#acard .btn{flex:1 1 0;max-width:122px;font-size:19px;padding:7px 4px;white-space:nowrap}
@media (max-height:700px) and (orientation:portrait){#acard{padding:30px 34px 35px}#acard .tt{height:43px}#acard p{margin-top:6px}#acard .bb{margin-top:13px}}@media (max-width:350px){#acard{padding-left:30px;padding-right:30px}#acard .bb{gap:6px}#acard .btn{font-size:17px}}
#acard.low{display:flex;align-items:center;gap:20px;padding:30px 47px 33px 40px}#acard.low .tx{flex:1 1 0}#acard.low .tt{height:36px}#acard.low p{margin-top:7px}#acard.low .bb{margin:0}#acard.low .btn{flex:none;max-width:none;min-width:90px;padding:7px 17px}
#acard.in{animation:sgin .62s both}@keyframes sgin{0%{transform:translateY(calc(-100% - var(--up,0px) - 20px));animation-timing-function:cubic-bezier(.3,.1,.6,1)}52%{transform:translateY(7px) rotate(.55deg);animation-timing-function:ease-in-out}76%{transform:translateY(-2px) rotate(-.3deg);animation-timing-function:ease-in-out}100%{transform:none}}
#acard.out{pointer-events:none;animation:sgout .24s ease-in both}@keyframes sgout{to{transform:translateY(calc(-100% - var(--up,0px) - 20px))}}
#abld,#fp{transition:opacity .18s}.aend #abld{opacity:0;pointer-events:none}@media (orientation:landscape) and (max-height:500px){.aend #fp{opacity:0}}
/* the roll's charges */
#fgd .rc{position:absolute;left:50%;transform:translateX(-50%);display:flex;pointer-events:none}#fgd .rc i{display:block;border-radius:50%;border:2.5px solid var(--ink);background:#6d4c33;position:relative;overflow:hidden}
#fgd .rc b{position:absolute;left:0;right:0;bottom:0;height:0;background:#cdb88a}#fgd .rc .on b{background:radial-gradient(circle at 38% 30%,#fffbea,#f0e0b2 62%,#dcc68e)}#fgd .rc .on{animation:rcon .22s ease-out}@keyframes rcon{0%{transform:scale(.8)}60%{transform:scale(1.18)}}
#fgd .rc.out{animation:rcno .3s}#fgd .rc.out i{background:#94432f}@keyframes rcno{25%{margin-left:-3px}75%{margin-left:3px}}
#mv{display:block!important;top:0!important;bottom:0!important;height:auto!important}
#abld{position:fixed;z-index:5;right:max(12px,env(safe-area-inset-right));top:calc(env(safe-area-inset-top) + 10px);min-height:44px;font-size:17px}
#aset{position:fixed;z-index:7;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top) + 8px);bottom:calc(env(safe-area-inset-bottom) + 8px);width:min(800px,calc(100% - 16px));flex-direction:column;color:var(--ink);font:600 16px/1.25 var(--tf);overflow:hidden;background:linear-gradient(#f7e9c8,#ecd6a4)!important;border:3px solid var(--ink)!important;border-image:none!important;border-radius:16px!important;box-shadow:0 4px 0 rgba(42,26,16,.45)!important;padding:0!important}#aset::before,#aset::after{display:none!important}
#aset .bd{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:8px 12px 6px;display:flex;flex-wrap:wrap;gap:6px 14px;align-content:flex-start}
#aset section{flex:1 1 300px;min-width:0}#aset section.half{flex:0 1 auto}#aset h3{font:700 17px/1.2 var(--tf);margin:0 0 4px}
#aset .g{display:flex;flex-wrap:wrap;gap:6px}#aset button.tile{position:relative;width:54px;height:54px;border:2.5px solid var(--ink);border-radius:12px;background:#d9c08e;padding:0;display:flex;align-items:center;justify-content:center;touch-action:manipulation}
#aset .tile.on{background:linear-gradient(#ffe9a6,#eeb24a);box-shadow:0 0 0 2px #fff3cf inset}#aset .tile.cu{background:linear-gradient(#c9a5ae,#8d5f70)}#aset .tile i{position:absolute;right:-5px;top:-6px;min-width:20px;height:20px;border-radius:10px;border:2px solid var(--ink);background:#f8ebcd;font:700 14px/16px var(--tf);color:var(--ink);text-align:center}
#aset .chip{border:2.5px solid var(--ink);border-radius:12px;background:#d9c08e;color:var(--ink);font:700 16px var(--tf);padding:0 10px;height:44px;touch-action:manipulation}#aset .chip.on{background:linear-gradient(#ffe9a6,#eeb24a)}
#aset .ft{display:flex;align-items:center;gap:10px;padding:8px 12px 10px;border-top:2.5px solid var(--ink);background:#f3dfb2}#aset .dsc{flex:1;margin:0;min-height:62px;font-size:16.5px;line-height:1.25}#aset .ft .btn{min-width:92px;font-size:20px}`;st.textContent+='@media (max-height:500px){#aset .dsc{min-height:42px}#aset .ft{padding:5px 12px 7px}#aset section{flex:0 1 auto}}@media (min-height:740px){#aset button.tile{width:58px;height:58px}#aset .bd{row-gap:8px}#aset .chip{padding:0 9px}}';document.head.appendChild(st);
  addEventListener('resize',actSize);actNew(1);actSize();aStart(1,!!GO);if(GO==='out')A.p.hp=1;if(GO==='won')A.foes.forEach(f=>f.hp=1);
  window.__a={get A(){return A},AQ,AEN,AW,ARL,ABLD,AVS,LO,ARND,step:(n,dt)=>{for(let i=0;i<n;i++)actStep(dt||1/60)},press:aPress,rel:aRel,start:aStart,set:aSet,wind:aWind,zone:aInZone,r:aR,get camX(){return camX},set camX(v){camX=v},get U(){return U},get GY(){return GY},get VW(){return VW},get dpr(){return dpr}};
  requestAnimationFrame(t=>{aLast=t;actLoop(t)})}
actStart();
