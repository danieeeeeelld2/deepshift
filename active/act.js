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
  mana0:50,cast:.24,fire:{v:8.5,d:26,burn:3,burnD:3,far:4.6,R:1.1,w:1,h:.52,T:4,boom:.6,B:.84},
  dyn:{T:.15,rel:.09,d:22,r:1.35,x:1.15,B:1,boom:.46},gas:{T:5.2,w:2.1,h:.52,v0:3,v:1.5,slow:.65,cof:.55,cofCd:2.3,d:30,run:9,burn:.6},manaD:.35,wait:.4,manaPerf:25,manaT:.8,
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
const ASP={fire:{m:50,d:'Bursts where it hits, throws small ones back, and leaves the ground burning.'},wall:{m:50,d:'Stones rise in front of you. Creatures stop at them, and they take one blow whole.'},
  cloud:{m:45,d:'Gas that stays on the ground. Whoever breathes it coughs, slows down and fills with venom.'},bolt:{m:75,d:'Strikes every creature and stuns it for a moment.'}};
const APT={tonic:{d:'Heals 30.'},bers:{d:'For 15 seconds you hit 40% harder, and take 15% more.'},skin:{d:'For 15 seconds blows do half damage to you.'},quick:{d:'For 15 seconds you strike a third faster.'}};
POT.quick={n:'Quickdraw',c:'#e8f070'};// only in this fight: v2's shop no longer sells it
// v: [normal (Epic), cursed]
const ARL={toad:{v:[3,5],d:v=>`Every strike adds ${v} venom.`},tally:{v:[8,5],div:1,d:v=>`Every ${v}th strike doubles the venom and Cuts on what it hits.`},
  puff:{v:[160,300],d:v=>`When a poisoned creature dies, ${v}% of its venom jumps to the nearest one.`},fork:{v:[50,100],d:v=>`Perfect rolls are ${v}% easier to time.`},
  bell:{v:[70,140],d:v=>`A Perfect rings it: your last skill casts again, free, at ${v}% strength.`},trumpet:{v:[35,150],d:v=>`Free skills always crit, and hit ${v}% harder.`},
  shackle:{v:[25,50],d:v=>`+${v}% damage for each cursed relic you carry.`},mirror:{v:[80,200],d:v=>`Copies the relic after it, at ${v}% strength.`},
  hglass:{v:[9,15],d:v=>`Once a fight, below 30% health, creatures slow to half speed for ${v} seconds, and every strike crits.`},tooth:{v:[30,60],d:v=>`Crits hit ${v}% harder for each relic you carry.`}};
const ARK=Object.keys(ARL);
// five kits to try quickly, by link only (?go=bench&kit=1 to 5): the game itself never names or suggests a build
const ABLD=[
  {w:'dagger',e:'venom',sk:['smoke','det'],sp:['cloud','fire'],pk:['quick','skin','tonic'],r:['toad','tally','puff']},
  {w:'hammer',e:'sharp',sk:['shield','slam'],sp:['wall','bolt'],pk:['skin','tonic','tonic'],r:['fork','bell','trumpet']},
  {w:'pick',e:'sharp',sk:['slam','smoke'],sp:['fire','bolt'],pk:['bers','tonic','tonic'],r:['mirror','tooth','fork','bell']},
  {w:'hammer',e:'venom',sk:['slam','shield'],sp:['wall','fire'],pk:['bers','skin','tonic'],r:['mirror','shackle','toad!','tally!']},
  {w:'pick',e:'sharp',sk:['slam','smoke'],sp:['fire','bolt'],pk:['bers','quick','bers'],r:['hglass','tooth','fork!','bell']}];
const AVS={duo:{n:'Rat and Brute',d:'A Tunnel Rat, then a Mole Brute.'},pack:{n:'Rat pack',d:'Four rats from both sides. They take turns to bite.'},elite:{n:'Elite Brute',d:'Tougher, and it swipes twice.'},king:{n:'Burrow King',d:'The guardian of World\u00a01. He digs under you and calls rats.'}};
const LDEF={w:'pick',e:'sharp',sk:['slam','shield'],sp:['fire','bolt'],pk:['tonic','bers','skin'],r:[],vs:'duo'};
let LO=JSON.parse(JSON.stringify(LDEF));// a ?go= link (duo, pack, elite, king) starts its fight at once, with this build, and leaves the saved one alone.
// &w=pick, hammer or dagger puts that weapon in his hands. ?go=out starts with one health and ?go=won with creatures of one health: they lead straight to the sign at the end.
// ?go=bench opens the workbench; &kit=1 to 5 lays one of the kits above on it, and works with a fight's link too
if(GO){const Q=new URLSearchParams(location.search),w=Q.get('w'),b=ABLD[Q.get('kit')-1];if(b)LO=JSON.parse(JSON.stringify(b));LO.vs=AVS[GO]?GO:'duo';if(AW[w])LO.w=w;
  // &sp=cloud, &sk=det, &e=venom put that spell, skill or edge first; with a spell he starts with all his mana
  const S=(k,T)=>{const v=(Q.get(k)||'').split(',').filter(q=>T[q]);if(v.length)LO[k]=[...v,...LO[k].filter(q=>!v.includes(q))].slice(0,2);return v.length};S('sk',ASK);if(S('sp',ASP))AQ.mana0=100;if(AEDGE[Q.get('e')])LO.e=Q.get('e')}else try{const q=JSON.parse(localStorage.getItem('deepshift-active-build')||'null');if(q&&AW[q.w]&&AEDGE[q.e]&&AVS[q.vs])LO={w:q.w,e:q.e,vs:q.vs,sk:(q.sk||[]).filter(k=>ASK[k]).slice(0,2),sp:(q.sp||[]).filter(k=>ASP[k]).slice(0,2),pk:(q.pk||[]).filter(k=>APT[k]).slice(0,3),r:(q.r||[]).filter(k=>ARL[k.replace('!','')]).slice(0,5)}}catch(e){}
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
  king:{n:'Burrow King',hp:2100,spd:1.25,r:.8,want:1.5,bar:[2.04,2.72],h:1.92,sp:1.68,poise:2,stag:.09,boss:1,
    atk:[{k:'swipe',atk:'swipe',wind:.75,act:.16,rec:.55,z:[.1,2.05],reach:1.95,d:18,kb:.7,p:.45},
      {k:'double',atk:'swipe',wind:.72,act:.16,rec:.7,n:2,gn:.42,z:[.1,2.05],reach:1.95,d:15,kb:.4,p:.35},
      {k:'pound',atk:'pound',wind:1.1,act:.18,rec:1.35,z:[.1,2.9],reach:2.6,d:28,kb:1.2,p:.3,open:1},
      {k:'dig',dig:1,wind:.5,act:.1,rec:.1,z:[0,0],reach:99,min:2.2,d:0,kb:0,p:.45}],
    erupt:{k:'erupt',atk:'pound',wind:.85,act:.16,rec:1.2,z:[-.95,.95],round:1,reach:9,d:24,kb:.9,open:1}}};
const ALEN=11,eo=k=>1-(1-clamp(k,0,1))**2;
let A=null,aLast=0,aFps=.016,aSlowT=0;

/* ---- the floor: a World 1 chamber with three lamp posts, nothing else in it. AH is its height: actSize fits it to the screen ---- */
let AH=3.2,AFR=1.8;   // AFR: how far the two timber frames stand from the middle
// side tunnels at both ends, where the creatures come from: [x, half width, height]
const ACAVE=[[1.2,.7,2.05],[9.8,.74,2.4]],ADARK=.4;
function arenaFloor(D){const orig=Math.random;Math.random=mulb(D*7919+5);try{const len=ALEN,A0=-4,A1=ALEN+4;
  return {kind:'mine',len,h:AH,caves:ACAVE,veins:[],cart:{x:-99},lift:{x:-99},gate:{x:-99},beams:[-1,1].map(s=>({x:ALEN/2+s*AFR,lamp:true})),lu:clamp((AH-3.2)*.95,0,1.05),sd:2,keep:[[4.5,0,6.5,AH-.62]],
    blot:Array.from({length:Math.round(len*7)},()=>[rand(0,len),rand(.15,3),rand(.15,.5),Math.random()]),
    stal:(()=>{const a=[];for(let s=A0;s<A1;s+=rand(.35,1))a.push([s,rand(.25,.95),rand(.12,.3)]);return a})(),
    motes:Array.from({length:60},()=>[rand(0,len),rand(.2,5),rand(0,7)]),far:farPts(len,.35,.5,1.8,1.1),stones:Array.from({length:Math.round(len*3)},()=>[rand(0,len),rand(.1,.6),rand(.04,.1)]),
    D,quota:1e300,timeMax:1e9,time:1e9,mined:0,done:false}}finally{Math.random=orig}}

// round 1 is a warm-up: weaker creatures, slower wind-ups, longer pauses, and the Brute waits for the rat. Round 3 is full strength, and it climbs from there
const ARND=n=>n===1?{hp:.7,d:.7,w:1.25,gap:1.1}:n===2?{hp:.85,d:.85,w:1.1,gap:.8}:{hp:1+.2*(n-3),d:1+.2*(n-3),w:Math.max(.78,1-.025*(n-3)),gap:Math.max(.25,.55-.04*(n-3))};
function aMkFoe(k,x,face,delay,sc,o){o=o||{};const e=AEN[k],hp=Math.round(e.hp*sc*(o.el?1.8:1)*(o.hpk||1));return Object.assign({k,x,face,hp,max:hp,st:'hide',t:-delay,em:0,seed:Math.random()*9,atk:null,zone:null,hit:0,stun:0,hurt:0,flash:0,burn:0,burnT:0,ven:0,venT:0,venK:0,cut:0,stg:0,stgT:-9,dead:0,deadT:0,walk:0,back:0,open:0,lag:1,kb:0,el:0,sc:1,vn:0,cof:0,cofT:0,windT:1,ph:0},o)}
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
    foes:[],shots:[],fires:[],gas:[],booms:[],dyn:[],spl:[],soot:[],pops:[],parts:[],zaps:[],fx:[],puffs:[],wall:null,in:{L:0,R:0,st:0,stT:0,last:0,lastT:-9,q:null}};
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
function aHitT(x,y){let best=null,bd=1e9;for(const [id,c] of ACTL){const r=$(id).getBoundingClientRect();if(!r.width)continue;const cx=r.left+r.width/2,cy=r.top+r.height/2,rad=r.width/2+10,dy=y-cy,lo=id==='fgd'?14:0/* the charges under the roll are part of its button */,d=(x-cx)**2+(dy>0?Math.max(0,dy-lo):dy)**2;if(d<=rad*rad&&d<bd){bd=d;best=c}}return best}
function aBtn(c,on){const id=(ACTL.find(q=>q[1]===c)||[])[0];if(id)$(id).classList.toggle(c==='L'||c==='R'?'on':'dn',!!on)}
function aPress(c){if(!A||A.phase!=='fight')return;const I=A.in;
  if(c==='L'||c==='R'){I[c]=1;I.last=c==='L'?-1:1}else if(c==='strike'){I.st=1;I.stT=A.t;aStrike()}else{const r=aGo(c);I.q=r===2?{c,t:A.t}:null;aTell(c,r)}aBtn(c,1)}
// what a press comes to: 1 he does it, 0 he can't (not ready, no breath, no mana), 2 he is in the middle of something, 3 nothing to answer.
// A press that comes a moment too early isn't lost: the newest one waits until he is free. A strike has its own place in the line and never pushes it out
const aGo=c=>A.end?3:c==='roll'?aRoll():c[0]==='s'?aSkill(+c[1]):c[0]==='m'?aCast(+c[1]):aDrink(+c[1]);
function aWaited(){const I=A.in,q=I.q;if(!q)return false;const r=A.t-q.t>AQ.wait?3:aGo(q.c);if(r===2)return false;I.q=null;aTell(q.c,r);return r===1}
// the button answers: it lights up when he does it, and shakes its head when he can't
function aTell(c,r){const e=$((ACTL.find(q=>q[1]===c)||[])[0]);if(!e||!e.animate||r>1||c==='roll'&&!r)return;
  if(r)e.animate([{filter:'brightness(1.45)'},{filter:'brightness(1)'}],{duration:240,easing:'ease-out'});else e.animate([{translate:'0'},{translate:'-4px'},{translate:'4px'},{translate:'-2px'},{translate:'0'}],{duration:260})}
function aRel(c){if(!A)return;const I=A.in;if(c==='L'||c==='R'){I[c]=0;I.lastT=A.t}else if(c==='strike'){I.st=0;aLoose()}aBtn(c,0)}
addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('#acard,#wbgo,#abld,#snd,#set'))return;e.stopPropagation();e.preventDefault();if(WB.on){wbDown(e);return}const c=aHitT(e.clientX,e.clientY);aPtr.set(e.pointerId,c);if(c)aPress(c)},true);
// a thumb sliding onto Walk or Strike takes it up; every other button needs its own tap, so a slide across them never fires one
addEventListener('pointermove',e=>{if(SET.on)return;if(WB.on){e.stopPropagation();wbMove(e);return}if(!aPtr.has(e.pointerId))return;e.stopPropagation();const o=aPtr.get(e.pointerId),h=aHitT(e.clientX,e.clientY),c=h==='L'||h==='R'||h==='strike'?h:null;if(c!==o){if(o)aRel(o);aPtr.set(e.pointerId,c);if(c)aPress(c)}},true);
const aUp=e=>{if(SET.on)return;if(WB.on){wbUp(e,e.type==='pointercancel');return}if(!aPtr.has(e.pointerId))return;e.stopPropagation();const o=aPtr.get(e.pointerId);aPtr.delete(e.pointerId);if(o)aRel(o)};
addEventListener('pointerup',aUp,true);addEventListener('pointercancel',aUp,true);
addEventListener('contextmenu',e=>e.preventDefault(),true);
const AK={ArrowLeft:'L',KeyA:'L',ArrowRight:'R',KeyD:'R',KeyJ:'strike',Space:'strike',KeyK:'roll',ShiftLeft:'roll',ShiftRight:'roll',Digit1:'s0',Digit2:'s1',KeyU:'s0',KeyI:'s1',Digit3:'m0',Digit4:'m1',KeyL:'m0',Semicolon:'m1',KeyF:'m0',Digit5:'p0',Digit6:'p1',Digit7:'p2'};
addEventListener('keydown',e=>{e.stopPropagation();if(!A)return;if(A.phase!=='fight'||A.card){if(WB.on&&(e.code==='ArrowLeft'||e.code==='ArrowRight')){e.preventDefault();wbGo(Math.round(WB.to)+(e.code==='ArrowLeft'?-1:1));return}if(e.code==='Enter'||e.code==='Space'){e.preventDefault();const b=WB.on?$('wbgo'):document.querySelector('#acard .go');if(b&&!e.repeat)b.click()}return}
  const c=AK[e.code];if(!c)return;e.preventDefault();if(!e.repeat)aPress(c)},true);
addEventListener('keyup',e=>{e.stopPropagation();const c=AK[e.code];if(c)aRel(c)},true);
const aLetGo=()=>{aPtr.clear();if(A)['L','R','strike'].forEach(aRel)};addEventListener('blur',aLetGo);SET.hook=()=>{aLetGo();if(WB.on&&WB.ptr)wbUp({pointerId:WB.ptr.id},true)};

/* ---- the miner ---- */
const aBusy=()=>A.p.hurt>0||!!A.end;
const aPInv=()=>A.p.inv>0||!!(A.p.roll&&A.p.roll.t<AQ.roll.inv);
const aFast=()=>A.p.quick>0?1.35:1;
const aLock=()=>{const p=A.p;return !!(p.sw&&p.sw.t>=p.sw.W.wu&&p.sw.t<p.sw.W.wu+p.sw.W.act)};
function aStrike(){const p=A.p;if(A.end)return;if(aBusy()||p.cast||p.hop||p.roll||p.sw){p.swQ=1;return}aSwing(A.t-p.swEnd<A.W.chain?p.swN:0)}
// free again: what he was asked for in the meantime
function aFree(){const p=A.p;if(aWaited())return;if(aHold())aCharge();else if(p.swQ)aSwing(A.t-p.swEnd<A.W.chain?p.swN:0)}
function aAim(){const p=A.p,I=A.in,d=I.L&&I.R?I.last:I.R?1:I.L?-1:0;
  if(d)p.face=d;else{const f=aNear();if(f&&Math.sign(f.x-p.x)!==p.face&&Math.abs(f.x-p.x)<1.9&&!A.foes.some(o=>aSolid(o)&&(o.x-p.x)*p.face>0&&Math.abs(o.x-p.x)<1.5))p.face=-p.face}}
function aSwing(i){const p=A.p,L=A.W.sw;i%=L.length;aAim();p.sw={i,W:L[i],t:0,q0:p.lq||QR,hit:new Set()};p.ch=null;p.swQ=0;p.swN=(i+1)%L.length;snd(LO.w==='hammer'||L[i].big?'swH':LO.w==='dagger'?'swL':'swM');if(L[i].big)grunt(.8)}
// letting go of Strike: a full charge swings the heavy, anything less just lowers the arm
function aLoose(){const p=A.p,c=p.ch;if(!c)return;p.ch=null;if(aBusy()||p.roll||c.t<A.W.hv.ch)return;aAim();p.sta-=AQ.heavyCost;p.sw={i:9,W:A.W.hv,t:0,q0:p.lq||QR,hit:new Set()};p.swN=0;p.swQ=0;snd('swH');grunt()}
const aHold=()=>A.in.st&&A.t-A.in.stT>AQ.hold;
function aCharge(){const p=A.p;if(p.ch||p.sta<AQ.heavyCost)return;p.ch={t:0,q0:p.lq||QR}}
// a tap he has no breath or mana for: the word once, and for breath one soft sigh. Then it stays quiet however often he taps, until he stops for a moment
function aNo(w,c){const q=A.noW!==w||A.t-A.noT>1.6;A.noW=w;A.noT=A.t;if(w==='No breath')A.noB=A.t;if(!q)return;aPop(A.p.x,1.36,w,c,.26,1);if(w==='No breath')snd('puff')}
function aRoll(){const p=A.p,I=A.in;if(p.roll&&AQ.roll.T-p.roll.t>.15)return 3;// a second tap in a fright is no second roll, one near the end of the first is
  if(p.rc<1){if((1-p.rc)*AQ.roll.cd<AQ.wait)return 2;if(A.t-(A.noT2??-9)>1.6)snd('puff');A.noT2=A.noR=A.t;return 0}// none left: the three circles shake, with one soft sigh
  if(aBusy()||p.roll||p.cast||p.hop||aLock())return 2;// not out of the blow itself
  const held=I.L&&I.R?I.last:I.R?1:I.L?-1:0,dir=held||(A.t-I.lastT<.3&&I.last?I.last:p.face);
  p.rc-=1;p.sw=null;p.ch=null;p.swQ=0;p.roll={t:0,dir,x0:p.x,perf:0};p.face=dir;aBurst(p.x,.05,'#a89070',5);snd('roll');return 1}
function aPlayer(dt){const p=A.p,I=A.in,W0=A.W;
  p.inv=Math.max(0,p.inv-dt);p.hi=Math.max(0,(p.hi||0)-dt);p.crit=Math.max(0,p.crit-dt);p.potCd=Math.max(0,p.potCd-dt);['bers','skin','quick'].forEach(k=>p[k]=Math.max(0,p[k]-dt));p.cd=p.cd.map(c=>Math.max(0,c-dt));
  p.smoke=Math.max(0,p.smoke-dt);if(p.shT>0){p.shT-=dt;if(p.shT<=0)p.sh=0}
  if(p.sta<AQ.sta&&!p.roll&&!p.ch)p.sta=Math.min(AQ.sta,p.sta+dt/AQ.staR);
  if(p.rc<AQ.roll.n&&!p.roll)p.rc=Math.min(AQ.roll.n,p.rc+dt/AQ.roll.cd);
  if(!A.end)p.mana=Math.min(100,p.mana+AQ.manaT*dt);
  if(!A.end&&!A.hgN&&p.hp>0&&p.hp<p.max*.3){const h=aRl('hglass');if(h.length){A.hgN=1;A.half=Math.max(...h.map(q=>q.v));aPop(p.x,1.8,'The dust runs!',ACO.good,.3,1);snd('stag',.9,.7)}}
  if(p.kb){const s=Math.sign(p.kb)*Math.min(Math.abs(p.kb),dt*7);p.x+=s;p.kb-=s;if(Math.abs(p.kb)<1e-3)p.kb=0}
  if(p.hurt>0||A.end){p.hurt=Math.max(0,p.hurt-dt);p.vx=0;p.mv=false;p.mw+=(0-p.mw)*Math.min(1,dt*11);aClampP();if(!p.hurt&&!A.end)aFree();return}
  if(A.in.q)aWaited();
  const dir=I.L&&I.R?I.last:I.R?1:I.L?-1:0;
  if(p.hop){const h=p.hop,k0=eo(h.t/.26);h.t=Math.min(.26,h.t+dt);p.x+=h.d*(eo(h.t/.26)-k0);aClampP(true);p.mv=false;p.mw=0;if(h.t>=.26){p.hop=null;aClampP();aFree()}return}
  if(p.roll){const R=p.roll,T=AQ.roll.T,k0=eo(R.t/T);R.t=Math.min(T,R.t+dt);p.x+=R.dir*AQ.roll.dist*(eo(R.t/T)-k0);aClampP(true);p.mv=false;p.mw=0;
    if(R.t>=T){p.roll=null;aClampP();aFree()}return}
  if(p.cast){p.cast.t+=dt;p.vx=0;p.mv=false;if(p.cast.t>=AQ.cast){const k=p.cast.k;p.cast=null;aSpell(k);aFree()}return}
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
function aRupture(f,k,dl){const n=f.cut,v=f.ven;if(n+v<1)return;const q=Math.round(((n*2.5)+(v*2.1))*(k||1)*aPow());const wet=v*2.1>n*2.5;f.cut=0;f.ven=0;if(wet)snd('splat',clamp(.8+v/90,.8,1.2),1,f.x,dl||0);else snd('crack',.8,1.25,f.x);if(v>=1)A.spl.push({f,x:f.x,y:aBody(f)*.55,t:-(dl||0),n:v,s:Math.random()*999|0});if(n>=1)aBurst(f.x,aBody(f)*.5,'#b8402c',Math.min(14,6+n));aDmg(f,q,{burst:1,big:1,ven:wet,mute:wet});
  if(!k)A.foes.forEach(o=>{if(o!==f&&aSolid(o)&&Math.abs(o.x-f.x)<1.7)aDmg(o,q*.33,{burst:1})})}
function aStun(f,T){if(f.dead)return;aCancel(f);f.stun=Math.max(f.stun,T)}

/* ---- skills: two slots with cooldowns ---- */
function aSkill(i,free,pw){const p=A.p,k=free||LO.sk[i];if(!k||A.end)return 3;
  if(!free){if(p.cd[i]>AQ.wait)return 0;if(p.sta<ASK[k].st){aNo('No breath',ACO.say);return 0}if(aBusy()||p.roll||p.cast||p.hop||p.cd[i]>0||aLock())return 2;p.sta-=ASK[k].st;p.cd[i]=ASK[k].cd;p.sw=null;p.ch=null;A.lastSk=k}
  const crit=!!free&&aRl('trumpet').length>0,m=(pw||1)*(crit?aMul('trumpet')*aCritK():1)*aPow();
  if(k==='slam'){A.foes.forEach(f=>{if(!aSolid(f)||Math.abs(f.x-p.x)>2.5+aR(f)*.5)return;aStag(f,LO.w==='hammer'?.4:0);aDmg(f,25*m,{skill:1,crit,big:1,stopw:1,kb:.6*(Math.sign(f.x-p.x)||1)})});A.shake=Math.max(A.shake,8);A.fx.push({k:'slam',x:p.x,t:-.06});aBurst(p.x,.1,'#b89a78',14);snd('slam');if(!free){p.slam=ASLT;grunt()}}
  else if(k==='smoke'){p.smoke=.85;p.smx=p.x;p.smD=0;p.inv=Math.max(p.inv,.45);if(!free){const room=d=>{const x=p.x+d*2.1;return x<.6||x>ALEN-.6?-1:Math.min(5,...A.foes.filter(aSolid).map(f=>Math.abs(f.x-x)))};const d=room(-p.face)>=room(p.face)?-p.face:p.face;p.hop={t:0,d:d*2.1}}aBurst(p.x,.6,'#a8a098',10);snd('smoke')}
  else if(k==='shield'){p.sh=p.shM=Math.round(25*(pw||1)*(crit?aMul('trumpet'):1));p.shT=6;snd('stoneUp');aBurst(p.x+p.face*.3,.8,'#a8a090',8)}
  else if(k==='det'){A.dyn.push({dir:p.face,t:0,m,crit,pw:pw||1,s:Math.random()*999|0});if(!free){p.thr=p.thrT=ATHX;p.thrK='det'}snd('swH',.6)}
  if(free){aPop(p.x,1.8,SKILL[k].n+'!',ACO.good,.28,1);pluck(.6,2)}return 1}
/* ---- spells: a short gesture, then the spell goes off, and only then the mana is spent: a blow in between costs him the spell, not the mana ---- */
function aCast(i){const p=A.p,k=LO.sp[i];if(!k)return 3;if(p.mana<ASP[k].m){aNo('No mana',ACO.say);return 0}
  if(aBusy()||p.roll||p.cast||p.hop||p.sw&&p.sw.t<p.sw.W.wu+p.sw.W.act)return 2;p.sw=null;p.ch=null;p.cast={t:0,k};p.swQ=0;snd(k==='fire'?'fire':'page');return 1}
function aSpell(k){const p=A.p;p.mana-=ASP[k].m;p.thrK=k;
  if(k==='fire'){const x=p.x+p.face*.92;A.shots.push({x,x0:x,y:.52,d:0,dir:p.face,t:0});p.thr=p.thrT=ATHR;snd('swH',.8)}
  else if(k==='wall'){A.wall={x:clamp(p.x+p.face*.85,.5,ALEN-.5),t:0,side:p.face};A.foes.forEach(f=>{if(aSolid(f)&&Math.abs(f.x-A.wall.x)<aR(f)+.2)f.x=clamp(A.wall.x+p.face*(aR(f)+.22),.4,ALEN-.4)});snd('stoneUp',1.15);aBurst(A.wall.x,.1,'#a59c8e',10)}
  else if(k==='cloud'){p.thr=p.thrT=ATHR;aGasOut(clamp(p.x+p.face*.78,.6,ALEN-.6),p.x+p.face*.96)}
  else{A.foes.forEach(f=>{if(!aSolid(f))return;A.zaps.push({x:f.x,y:aBody(f)*.5,t:0,s:Math.random()*9});aDmg(f,26*aPow(),{spell:1,big:1});if(!f.dead)aStun(f,AEN[f.k].boss?.3:.7);aSpark(f.x)});A.shake=Math.max(A.shake,7);snd('bolt')}}
function aDrink(i){const p=A.p,k=p.pk[i];if(!k)return 3;if(p.potCd>0)return p.potCd<AQ.wait?2:0;if(k==='tonic'&&p.hp>=p.max)return 0;p.pk[i]=null;p.potCd=1;if(k==='tonic'){const h=Math.min(30,p.max-p.hp);p.hp+=h;aPop(p.x,1.4,'+'+Math.ceil(h),ACO.leaf,.34)}else{p[k]=15;aPop(p.x,1.36,POT[k].n+'!',ACO.good,.28,1);aBurst(p.x,.9,POT[k].c,8)}snd('drink');return 1}

/* ---- the creatures ---- */
// what a blow sounds like: the weapon's own hit, a spell's burst, or a stone's knock (a blast and bursting venom have a sound of their own: mute); and the creature cries out now and then
function aHitSnd(f,o){const w=LO.w;if(o.strike){if(o.crit)snd('hitC',1,1,f.x);snd(w==='hammer'?'ham':w==='dagger'?'cut':o.big?'hitH':'hit',o.crit?.7:1,1,f.x)}else if(o.thorn)snd('glance',1,1,f.x);else if(!o.mute&&(o.burst||o.skill))snd('hitH',.7,1,f.x);
  if(f.hp>0)foeSnd(f,'H')}
function aDmg(f,d,o){if(f.dead||f.und)return;const e=AEN[f.k],bar=aBarY(f),tick=o.burn||o.venom;d=Math.max(1,Math.round(d*(tick?1:rand(.92,1.08))));f.lag=Math.max(f.lag,f.hp/f.max);f.hp-=d;if(!tick){f.flash=o.lt?.08:.12;f.hurt=1}else if(o.venom)aBub(f);
  const src=o.venom?'venom':o.burn?'burn':o.burst?'burst':o.skill?'skill':o.spell?'spell':o.thorn?'thorn':o.heavy?'heavy':'strike';A.stat[src]=(A.stat[src]||0)+d;
  if(tick)aTick(f,o.burn?'burn':'ven',d,bar+(f.ven>=1||f.cut>=1?.62:.27));else aPop(f.x,bar+(f.ven>=1||f.cut>=1?.62:.27),String(d),o.crit?ACO.crit:o.burst?(o.ven?ACO.leaf:ACO.hurt):f.open>0?ACO.good:ACO.num,o.burst?clamp(.3+d/600,.33,.46):o.crit?.42:o.lt?.26:.31);
  if(!tick){if(o.strike)A.p.mana=Math.min(100,A.p.mana+Math.min(20,d*AQ.manaD/aPow()));A.stop=Math.max(A.stop,o.lt?.018:o.big||o.crit?.08:AQ.stop);A.shake=Math.max(A.shake,o.lt?1.5:o.big?7:3);if(o.fire)aEmber(f.x,aBody(f)*.5,6);else if(!o.ven)aBurst(f.x,aBody(f)*.5,f.k==='rat'?'#8a7666':'#7e6352',o.lt?3:o.big?10:6);aHitSnd(f,o)}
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
function aWind(f,a){f.st='wind';f.t=0;f.atk=a;f.hit=f.miss=0;f.hn=0;A.lastWind=A.t;f.windT=a.wind*A.R.w;aZone(f);if(!a.round)foeSnd(f,a.k==='pound'?'C':'A');if(a.dig||a.round)snd('dig',1,1,f.x)}
// where the blow will land is fixed as the wind-up starts: [from, length ahead], or both edges for an eruption
function aZone(f){const a=f.atk;f.zone=a.round?[f.x+a.z[0],f.x+a.z[1]]:[f.x+f.face*a.z[0],(a.z[1]-a.z[0])*(f.el?1.1:1)]}
function aPerfect(f){const p=A.p,R=p.roll;if(!R||R.perf||R.t>aPerfT())return;if(!(aInZone(R.x0,f)||aInZone(p.x,f)))return;R.perf=1;f.miss=1;aPerf(f)}
function aPerf(f){const p=A.p;A.perfN=(A.perfN||0)+1;A.slow=AQ.slowT;p.rc=Math.min(AQ.roll.n,p.rc+1);p.mana=Math.min(100,p.mana+AQ.manaPerf);p.crit=AQ.critT;aPop(p.x,1.4,'Perfect!',ACO.good,.34,1);snd('perf');
  aRl('bell').forEach(q=>{const k=A.lastSk||LO.sk[0];if(k&&k!=='smoke')aSkill(0,k,q.v/100);else if(k)A.p.inv=Math.max(A.p.inv,.6)})}
function aHitP(f,a){const p=A.p;f.hit=1;
  // the Stone Wall takes one blow whole, if it stands between them
  if(A.wall&&A.wall.t<6&&!a.round&&(A.wall.x-f.x)*(p.x-A.wall.x)>0){aBurst(A.wall.x,.5,'#a59c8e',16);snd('rubble',1,1,A.wall.x);A.wall=null;A.shake=Math.max(A.shake,6);return}
  let d=a.d*A.dm*(f.el?1.15:1)*(p.bers>0?1.15:1)*(p.skin>0?.5:1)*rand(.92,1.08);d=Math.max(1,Math.round(d));
  if(p.sh>0){const s=Math.min(p.sh,d);p.sh-=s;d-=s;aDmg(f,Math.max(1,s*.5*aPow()),{thorn:1});aPop(p.x,1.36,'Blocked',ACO.say,.26,1);snd('block');if(p.sh<=0){p.shT=0;snd('shbrk',.8);aBurst(p.x,.8,'#a8a090',12)}if(d<=0){p.inv=.35;A.shake=Math.max(A.shake,4);return}}
  if(A.rel.glass)d=Math.max(d,p.max*.4);// a cursed relic: whatever gets through takes at least 40
  A.taken=(A.taken||0)+d;p.hp=Math.max(0,p.hp-d);p.inv=p.hi=.7;p.hurt=.3;p.sw=null;p.ch=null;p.swQ=0;p.cast=null;p.hop=null;p.kb=(Math.sign(p.x-f.x)||f.face)*a.kb;
  A.shake=Math.max(A.shake,a.d>20?10:6);A.flash=.35;aPop(p.x,1.38,'-'+d,ACO.hurt,.33);snd('hurt',a.d>20?1.15:1);if(p.hp<=0)aEnd('lost')}
function aStep(f,v,dt){const p=A.p,r=aR(f);let nx=f.x+v*dt;const mn=r+.28;if(A.wall&&A.wall.t<6){const w=A.wall.x,q=r+.2;if(Math.abs(nx-w)<q&&Math.abs(f.x-w)>=q-1e-3)nx=w+(f.x>w?q:-q)}
  if(!p.roll&&Math.abs(nx-p.x)<mn&&Math.abs(f.x-p.x)>=mn-1e-3)nx=p.x+(f.x>p.x?mn:-mn);
  A.foes.forEach(o=>{if(o===f||!aSolid(o))return;const m2=r+aR(o);if(Math.abs(nx-o.x)<m2&&Math.abs(f.x-o.x)>=m2-1e-3)nx=o.x+(f.x>o.x?m2:-m2)});
  f.x=clamp(nx,.4,ALEN-.4);const w0=f.walk;f.walk+=Math.abs(v)*dt*7;if(footDown(w0,f.walk))snd(f.k==='rat'?'stR':'stB',f.k==='king'?1.4:1,f.k==='king'?.85:1,f.x)}
const pickW=a=>{let r=Math.random()*a.reduce((s,q)=>s+q.p,0);for(const q of a){r-=q.p;if(r<=0)return q}return a[a.length-1]};
// small ones won't set foot in a fire: they run out of it, or wait at its edge. A mole just walks through
function aWalk(f,v,dt){if(f.k==='rat')for(const z of A.fires){if(z.t>AQ.fire.T-.35)continue;const w=AQ.fire.w+aR(f)*.55,d=f.x-z.x,s=Math.sign(d)||-Math.sign(v)||1;if(Math.abs(d)<w-.02){f.face=s;aShove(f,s*AEN.rat.spd*1.35*dt);return}if(v*s<0&&Math.abs(d+v*dt)<w)return}aStep(f,v,dt)}
// it won't be held up: the others move along with it
function aShove(f,dx){const s=Math.sign(dx);let x=clamp(f.x+dx,.4,ALEN-.4),r=aR(f);f.x=x;f.walk+=Math.abs(dx)*7;A.foes.filter(o=>o!==f&&o.k==='rat'&&aSolid(o)&&(o.x-x)*s>=-.05).sort((a,b)=>(a.x-b.x)*s).forEach(o=>{const m=r+aR(o);if((o.x-x)*s<m){o.x=clamp(x+s*m,.4,ALEN-.4);x=o.x;r=aR(o)}else x=1e9*s})}
// thrown: a small one flies over the others in an arc, away from him, and runs on when it lands
const aAir=f=>{if(!f.fly)return 0;const k=Math.min(1,f.fly.t/f.fly.T);return f.fly.h*4*k*(1-k)};
function aFling(f,dx,h){f.fly={t:0,T:.26+.3*h,dx,h};f.kb=0;if(f.dead)return;f.stun=0;f.st='walk';f.t=0;f.zone=f.atk=null;f.hn=0;f.back=.5}
function aFly(f,dt){const q=f.fly,k0=q.t/q.T;q.t+=dt;const k=Math.min(1,q.t/q.T);f.x=clamp(f.x+q.dx*(k-k0),.4,ALEN-.4);f.walk+=dt*24;if(k<1)return;f.fly=null;aBurst(f.x,.06,'#a89070',4);snd('stR',2,.9,f.x);if(!f.dead)aShove(f,Math.sign(q.dx)*.001)}
function aFoe(f,dt){const e=AEN[f.k],p=A.p;if(f.fly)aFly(f,dt);
  if(f.dead){const a=f.deadT;f.deadT+=dt;if(a<.43&&f.deadT>=.43&&f.k!=='rat'){aBurst(f.x-f.face*(f.k==='king'?.5:.3),.06,'#9c7657',f.k==='king'?14:9);A.shake=Math.max(A.shake,f.k==='king'?7:3)}return}
  f.vn+=(clamp(f.ven/22,0,1)-f.vn)*Math.min(1,dt*7);f.hurt=Math.max(0,f.hurt-dt*4);f.flash=Math.max(0,f.flash-dt);f.lag=Math.max(f.hp/f.max,f.lag-dt*.6);
  if(f.kb&&!f.und){const s=Math.sign(f.kb)*Math.min(Math.abs(f.kb),dt*6);aStep(f,s/dt,dt);f.kb-=s;if(Math.abs(f.kb)<1e-3)f.kb=0}
  if(f.burn>0){if(Math.random()<dt*9)aEmber(f.x+rand(-.25,.25),aBody(f)*.7,1);f.burn-=dt;f.burnT+=dt;if(f.burnT>=.5){f.burnT-=.5;aDmg(f,AQ.fire.burnD*aPow(),{burn:1});if(f.dead)return}}
  if(f.ven>0&&!f.und){f.venT-=dt;f.venK+=dt;if(f.venK>=.5){f.venK-=.5;aDmg(f,f.ven*AQ.venD*aPow(),{venom:1});if(f.dead)return;if(f.venT<=0)f.ven=Math.max(0,f.ven-2)}}
  if(f.stg>0&&f.stg<1&&A.t-f.stgT>3)f.stg=Math.max(0,f.stg-dt*.12);
  if(f.st==='hide'){// round 1: the Brute waits for the rat to fall (or for a while to pass)
    if(f.wait&&A.t<14&&A.foes.some(o=>o!==f&&!o.dead))return;f.t+=dt;if(f.t>=0){f.st='emerge';f.t=0}return}
  if(f.st==='emerge'){f.em=Math.min(1,f.em+dt/.8);const w0=f.walk;f.walk+=dt*e.spd*6;if(footDown(w0,f.walk))snd(f.k==='rat'?'stR':'stB',f.k==='king'?1.4:1,f.k==='king'?.85:1,f.x);f.face=Math.sign(p.x-f.x)||f.face;if(f.em>=1){f.st='walk';f.t=0}return}
  if(f.fly)return;
  if(A.half>0)dt*=.5;
  f.open=Math.max(0,f.open-dt);
  // the King calls two rats at 60% and again at 30%
  if(f.k==='king'&&f.hp<f.max*(f.ph?.3:.6)&&f.ph<2&&!f.und&&f.st==='walk'){f.ph++;const s=A.R.hp;A.foes.push(aMkFoe('rat',.9,1,.1,s,{hpk:.6,sc:.85}),aMkFoe('rat',ALEN-.9,-1,.7,s,{hpk:.6,sc:.85}));aPop(f.x,aBarY(f)+.3,'He calls his rats!',ACO.hurt,.28,1);snd('kinL');snd('ratC',1,1,undefined,.5);f.t=-.4}
  if(f.stun>0){f.stun-=dt;return}
  const gas=aGasAt(f.x),spd=e.spd*(gas?AQ.gas.slow:1);if(aCough(f,gas,dt))return;
  if(f.st==='under'){f.t+=dt;const d=p.x-f.x;f.x=clamp(f.x+Math.sign(d)*Math.min(Math.abs(d),3*dt),.8,ALEN-.8);if(f.t>.7&&(Math.abs(d)<.15||f.t>1.8)){aWind(f,e.erupt)}return}
  f.t+=dt;const dx=p.x-f.x,dist=Math.abs(dx),a=f.atk;
  if(f.st==='walk'){
    if(f.back>0){f.back-=dt;aWalk(f,-Math.sign(dx||1)*spd*1.3,dt);return}
    f.face=Math.sign(dx)||f.face;
    // a blow when you are in reach, and never in the same breath as another creature's
    if(!A.end&&A.t-A.lastWind>A.R.gap&&f.t>(f.k==='rat'?.25:.4)*A.R.w){const ok=e.atk.filter(q=>dist<=q.reach*(f.el?1.08:1)&&dist>=(q.min||0)&&(!q.rd||A.round>=q.rd||(q.el&&f.el)));if(ok.length&&!(ok[0].min&&Math.random()>dt*1.5)){aWind(f,pickW(ok));return}}
    if(dist>e.want+.05)aWalk(f,Math.sign(dx)*spd,dt);else if(dist<e.want-.35)aWalk(f,-Math.sign(dx)*spd*.6,dt);else if(f.k==='rat'&&A.fires.length)aWalk(f,0,dt);
    return}
  if(f.st==='wind'){if(f.und&&Math.random()<dt*22){aBurst(f.x+rand(-.45,.45),.12,'#9c7657',2);A.shake=Math.max(A.shake,2.5)}
    if(f.t>=f.windT){f.st='act';f.t=0;f.hit=f.miss=0;if(a.k==='pound'){A.shake=Math.max(A.shake,6);snd('stomp',1,1,f.x);for(let i=0;i<5;i++)aBurst(f.x+f.face*(.7+(a.z[1]-.7)*i/4),.05,'#b09878',3)}if(a.dig){f.und=1;f.st='under';f.zone=null;f.atk=null;f.stun=0;aBurst(f.x,.1,'#9c7657',18);return}
      if(a.round){f.und=0;aBurst(f.x,.1,'#9c7657',22);A.shake=Math.max(A.shake,9);snd('slam',1,1,f.x);aClampP()}aPerfect(f)}return}
  if(f.st==='act'){if(a.lunge&&!f.hit){const nx=f.x+f.face*a.lunge/a.act*dt;f.x=clamp(nx,.4,ALEN-.4);const w=A.wall;if(w&&w.t<6&&(w.x-f.x)*f.face<aR(f)&&(w.x-f.x)*f.face>-.5){f.hit=1;f.x=w.x-f.face*(aR(f)+.2);A.wall=null;aBurst(w.x,.5,'#a59c8e',16);snd('rubble',1,1,w.x)}}
    if(!f.hit&&!f.miss&&f.t<=Math.max(AQ.land,a.lunge?a.act:0)+.06&&aInZone(p.x,f)){if(aPInv())aPerfect(f);else if(p.smoke<=0||p.smD)aHitP(f,a)}
    // a blow that lands in the smoke he left behind is a Perfect, and it readies both skills
    if(p.smoke>0&&!p.smD&&f.st==='act'&&aInZone(p.smx,f)){p.smD=1;p.cd=[0,0];aPerf(f)}
    if(f.st==='act'&&f.t>=a.act){
      f.hn=(f.hn||0)+1;if(f.hn<(a.n||1)){f.face=Math.sign(dx)||f.face;f.st='wind';f.windT=a.wind*A.R.w;f.t=f.windT-a.gn*A.R.w;aZone(f)}else{f.st='rec';f.t=0;if(a.open)f.open=a.rec}
      if(a.lunge){const d=aR(f)+.28;if(!aPInv()&&Math.abs(f.x-p.x)<d)f.x=clamp(p.x-f.face*d,.4,ALEN-.4)}}return}
  if(f.st==='rec'){if(f.t>=a.rec){f.st='walk';f.t=0;f.zone=null;f.atk=null;if(f.k==='rat')f.back=.45}}}

/* ---- the Fireball: bowled low over the ground. It bursts on the first creature it meets, or where it comes down, and the ground there goes on burning ---- */
function aShots(dt){const Q=AQ.fire;A.shots.forEach(s=>{s.t+=dt;s.d+=Q.v*dt;s.x=s.x0+s.dir*s.d;const q=Math.min(1,s.d/Q.far);s.y=.52*(1-q*q)+.34*Math.sin(Math.PI*q);if(Math.random()<dt*40)aEmber(s.x,s.y,1);
  if(q<1&&s.x>.3&&s.x<ALEN-.3&&!A.foes.some(f=>aSolid(f)&&Math.abs(f.x-s.x)<aR(f)+.15))return;s.done=1;aBlaze(clamp(s.x+s.dir*.15,.5,ALEN-.5),s.y,s.dir)});A.shots=A.shots.filter(s=>!s.done)}
function aBlaze(x,y,dir){const Q=AQ.fire,s=Math.random()*999|0;A.booms.push({x,y:Math.max(.62,y),t:0,s});A.fires.push({x,t:0,s});if(A.fires.length>3)A.fires.shift();A.soot.push({x,t:0});A.shake=Math.max(A.shake,9);snd('fireL',1.15,1,x);snd('boom',.6,1.1,x);aEmber(x,y,16);
  A.foes.forEach(f=>{const d=Math.abs(f.x-x),s=Math.sign(f.x-A.p.x)||dir;if(!aSolid(f)||d>Q.R+aR(f)*.5)return;const big=AEN[f.k].poise,n=1-.45*Math.min(1,d/Q.R);aDmg(f,Q.d*aPow(),{fire:1,spell:1,big:1,kb:big?s*.9:0});if(!big)aFling(f,s*1.45*n,.62*n);if(!f.dead)aAlight(f)});A.stop=Math.max(A.stop,.1)}
/* ---- Detonate: a bundle of dynamite with a burning fuse, tossed at their feet. The bang comes a blink after the press, quick enough to stop a blow.
   It sets off all the venom and Cuts in whoever it hits, and gas ---- */
// where the bundle is: in his hand, then in a short arc to the ground in front of him
function aDynAt(z){const p=A.p,Q=AQ.dyn;if(z.t<Q.rel){const [x,y]=clipAt(ATH.det[1],z.t/ATHX);z.x=p.x+x*.98*z.dir;z.y=-(.1+y*.98);z.x1=clamp(p.x+z.dir*Q.x,.4,ALEN-.4);return [z.x,z.y]}const k=Math.min(1,(z.t-Q.rel)/(Q.T-Q.rel));return [lerp(z.x,z.x1,k),lerp(z.y,.2,k)+.34*Math.sin(Math.PI*k)]}
function aBang(z){const Q=AQ.dyn,p=A.p,x=z.x1;A.booms.push({x,y:.5,t:0,s:z.s,R:Q.B,T:Q.boom});A.soot.push({x,t:0});A.shake=Math.max(A.shake,11);A.stop=Math.max(A.stop,.08);snd('boom',1.15,.94,x);aEmber(x,.4,12);aBurst(x,.2,'#8f7860',7);aSpark(x,1.2);
  A.foes.forEach(f=>{const d=Math.abs(f.x-x);if(!aSolid(f)||d>Q.r+aR(f)*.6)return;const s=Math.sign(f.x-p.x)||z.dir,big=AEN[f.k].poise,n=1-.4*Math.min(1,d/Q.r);aDmg(f,Q.d*z.m,{skill:1,fire:1,crit:z.crit,big:1,stopw:1,mute:1,kb:big?.5*s:0});if(!f.dead)aRupture(f,1.15*z.pw,.03+.05*d);if(!big)aFling(f,s*.95*n,.42*n)})}
function aDyns(dt){A.dyn.forEach(z=>{aDynAt(z);z.t+=dt;if(z.t>=AQ.dyn.T){z.done=1;aBang(z)}});A.dyn=A.dyn.filter(z=>!z.done);A.spl.forEach(z=>z.t+=dt);A.spl=A.spl.filter(z=>z.t<.55)}
// is there something in reach that it would set off? Then its fuse burns on the button
function aLoaded(){const Q=AQ.dyn,p=A.p,x=p.x+p.face*Q.x;return A.foes.some(f=>aSolid(f)&&Math.abs(f.x-x)<=Q.r+aR(f)*.6&&f.ven*2.1+f.cut*2.5>=14)}
function aAlight(f){if(!(f.burn>0))f.burnT=.1;f.burn=AQ.fire.burn}
// whoever stands in it burns; a leap goes over it
function aFires(dt){const Q=AQ.fire;A.fires.forEach(z=>{z.t+=dt;if(z.t<Q.T-.3)A.foes.forEach(f=>{if(aSolid(f)&&!(f.st==='act'&&f.atk.lunge)&&Math.abs(f.x-z.x)<Q.w+aR(f)*.35)aAlight(f)})});A.fires=A.fires.filter(z=>z.t<Q.T);
  A.booms.forEach(b=>b.t+=dt);A.booms=A.booms.filter(b=>b.t<(b.T||Q.boom));A.soot.forEach(b=>b.t+=dt);A.soot=A.soot.filter(b=>b.t<9)}
/* ---- the Venom Cloud: he smashes a Glowcap on the ground, and its gas rolls out both ways and lies there for a while. Whoever breathes it fills with venom,
   coughs and slows down. And gas in a mine burns: any flame or spark that reaches it sets all of it off, from there to both ends ---- */
const aGasW=z=>AQ.gas.w*eo(z.t/.55),aGasAt=x=>A.gas.find(z=>!z.lit&&z.t<AQ.gas.T-.6&&Math.abs(x-z.x)<aGasW(z));
function aGasOut(x,cx=x){A.gas.forEach(z=>z.t=Math.max(z.t,AQ.gas.T-.8));A.gas.push({x,t:0,s:Math.random()*999|0});aEmber(cx,.12,13,'#8fe0a8');A.shake=Math.max(A.shake,3);snd('cloud',1.15,1,x)}
function aLight(z,x){const w=aGasW(z);if(z.lit||z.t>AQ.gas.T-.4)return;z.lit=1;z.ft=0;z.W=w;z.fx=clamp(x,z.x-w,z.x+w);z.hit=new Set();A.shake=Math.max(A.shake,10);snd('fireL',1.25,.9,z.fx);snd('boom',.75,.9,z.fx);[-.6,0,.6].forEach(k=>A.soot.push({x:z.x+k*w,t:0}))}
// a flame or a spark at x, that reaches r to both sides
function aSpark(x,r){A.gas.forEach(z=>{if(!z.lit&&Math.abs(x-z.x)<aGasW(z)+(r||0))aLight(z,x)})}
function aGases(dt){const Q=AQ.gas;A.gas.forEach(z=>{z.t+=dt;if(!z.lit){A.fires.forEach(q=>{if(q.t<AQ.fire.T-.4&&Math.abs(q.x-z.x)<aGasW(z)+AQ.fire.w*.8)aLight(z,q.x)});A.foes.forEach(f=>{if(f.burn>0&&aSolid(f)&&!f.fly&&Math.abs(f.x-z.x)<aGasW(z))aLight(z,f.x)})}
    if(!z.lit)return;z.ft+=dt;const r=z.ft*Q.run;if(Math.random()<dt*50)aEmber(z.fx+(Math.random()<.5?-1:1)*Math.min(r,z.W),rand(.1,.7),2);A.puffs=A.puffs.filter(q=>{const b=q.c&&Math.abs(q.x-z.fx)<r&&Math.abs(q.x-z.x)<z.W+.5;if(b)aEmber(q.x,q.y,2);return!b});
    A.foes.forEach(f=>{if(!aSolid(f)||z.hit.has(f)||Math.abs(f.x-z.fx)>r+aR(f)*.4||Math.abs(f.x-z.x)>z.W+aR(f)*.5)return;z.hit.add(f);const s=Math.sign(f.x-A.p.x)||1,big=AEN[f.k].poise;aDmg(f,Q.d*aPow(),{fire:1,spell:1,big:1,kb:big?s*.6:0});if(!big&&!f.fly)aFling(f,s*.9,.7);if(!f.dead)aAlight(f)})});
  A.gas=A.gas.filter(z=>z.lit?z.ft<z.W*2/Q.run+Q.burn:z.t<Q.T)}
// in the gas: a gulp of venom at once and more with every breath. It stops to cough now and then, but never in the middle of a blow; the King coughs only behind his paw
function aCough(f,z,dt){const Q=AQ.gas;f.cofT=Math.max(0,f.cofT-dt);if(z){if(z!==f.gz){f.gz=z;aVenom(f,Q.v0);f.gk=0;f.cofT=Math.min(f.cofT,rand(.05,.5))}f.gk+=dt;if(f.gk>=.5){f.gk-=.5;aVenom(f,Q.v)}
    if(f.st==='walk'&&f.cofT<=0&&!f.back&&!AEN[f.k].boss){f.cof=Q.cof;f.cofT=Q.cofCd*rand(.85,1.2);if(A.t-(A.cfT||-9)>.8){A.cfT=A.t;snd(f.k==='rat'?'ratH':'bruH',.5,f.k==='rat'?1.1:.95,f.x)}}}
  if(f.cof<=0)return false;const k0=f.cof;f.cof-=dt;[.4,.14].forEach(q=>{if(k0>q&&f.cof<=q)A.puffs.push({x:f.x+f.face*(f.k==='rat'?.52:.8),y:f.k==='rat'?.27:.84,t:0,c:f.face})});return f.st==='walk'}
// venom at work: a bubble or two swell on its back and pop
function aBub(f){const n=1+(f.ven>=12)+(f.ven>=26);for(let i=0;i<n;i++)A.parts.push({x:f.x+rand(-.3,.3)*aSz(f),y:aBody(f)*rand(.42,.66),vx:rand(-.08,.08),vy:rand(.35,.6),t:-.09*i,b:rand(.045,.07)+.012*n})}
// two that landed on one spot drift apart; whoever is about to strike stands still
function aApart(dt){const L=A.foes.filter(f=>aSolid(f)&&!f.fly&&f.st!=='act'),wt=f=>f.st==='wind'?0:AEN[f.k].boss?.05:AEN[f.k].poise?.3:1,p=A.p;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j],o=(aR(a)+aR(b))*.94-Math.abs(b.x-a.x),W=wt(a)+wt(b);if(o<=0||!W)continue;const s=Math.sign(b.x-a.x)||(a.x>p.x?1:-1),m=Math.min(o,dt*1.6)/W;
    [[a,-s],[b,s]].forEach(([f,d])=>{const nx=clamp(f.x+d*m*wt(f),.4,ALEN-.4);if(Math.abs(nx-p.x)<aR(f)+.28&&Math.abs(nx-p.x)<Math.abs(f.x-p.x))return;f.x=nx})}}
// one small palette for all of them: lantern light, ember, moss, brick and parchment
const ACO={good:'#ffe2a2',crit:'#ffb95c',num:'#f6ead0',say:'#ecdcb8',leaf:'#bfd48c',fire:'#f0a050',hurt:'#ef967a'};
// numbers and words: a new one starts right over the bar of its creature (or the miner's cap) and rises, the older ones make room above it (v2's own way, see popsUpd)
const ARISE=.42;
function aPop(x,y,s,c,sz,word){A.pops.push({x,y,s,c,sz,word,f:A.foes.find(o=>o.x===x),t:0,up:0,n:A.popN=(A.popN||0)+1})}
// fire and venom bite twice a second: one number for as long as it lasts, and it counts up
function aTick(f,k,d,y){const q=A.pops.find(p=>p.f===f&&p.tk===k&&p.t<.75);if(q){q.sum+=d;q.s=String(q.sum);q.t=.06;q.w=0;q.sz=Math.min(.34,.24+q.sum*.0016)}else{aPop(f.x,y,String(d),k==='burn'?ACO.fire:ACO.leaf,.25);const p=A.pops[A.pops.length-1];p.tk=k;p.sum=d}}
function aPopsUpd(dt){const L=A.pops,at=p=>p.y+p.up+p.t*ARISE;L.forEach(p=>{p.t+=dt;if(p.tk&&p.f&&!p.f.dead)p.x=p.f.x;if(!p.w){p.w=wordW(p.s,p.sz)+.08;p.h=p.sz*2*capR()+(/[gjpqy]/.test(p.s)?p.sz*.2:0)+.12}p.X=(p.x-camX)*U;const h=p.w/2*U+8,b=A.tab||[0,0];if(p.word||p.X<b[0]+h||p.X>SW-b[1]-h)p.X=clamp(p.X,b[0]+h,SW-b[1]-h)});
  L.sort((a,b)=>b.n-a.n);L.forEach(p=>{const f=p.f;if(!f||f.dead||f.und||!f.top)return;const o=f.top+p.h/2+.04-at(p);if(o>0)p.up+=Math.min(o,dt*9)});
  L.forEach((a,i)=>{for(let j=i+1;j<L.length;j++){const b=L[j];if(Math.abs(a.X-b.X)>=(a.w+b.w)/2*U)continue;const d=at(b)-at(a),need=(a.h+b.h)/2-Math.abs(d);if(need>0)(d>=0?b:a).up+=Math.min(need,dt*14)}});
  A.pops=L.filter(p=>p.t<1.15)}
// sparks (and the spores of a Glowcap, in a colour of their own): they glow, drift up and go out
function aEmber(x,y,n,c){for(let i=0;i<n;i++){const a=rand(.05,.95)*Math.PI,v=n>2?rand(1.2,3.4):rand(.2,.7);A.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v+.4,t:0,c,e:rand(.022,.04)})}}
function aBurst(x,y,c,n){for(let i=0;i<n;i++){const a=rand(.2,.8)*Math.PI,v=rand(1.6,3.6);A.parts.push({x,y,vx:Math.cos(a)*v*(Math.random()<.5?-1:1),vy:Math.sin(a)*v,t:0,c,r:rand(.04,.075)})}if(A.parts.length>120)A.parts.splice(0,A.parts.length-120)}
function aParts(dt){A.parts.forEach(q=>{q.t+=dt;if(q.b){if(q.t>0){q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.t>.55)q.t=9}return}q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.e){q.vx*=1-2.2*dt;q.vy+=(.9-q.vy)*2.2*dt;return}q.vy-=12*dt;if(q.y<0){q.y=0;q.vy*=-.3;q.vx*=.6}});A.parts=A.parts.filter(q=>q.t<.8)}
function aCam(dt){const p=A.p;if(A.card&&A.camE!==undefined){camX+=(A.camE-camX)*Math.min(1,dt*6);return}let tx=p.x+p.face*.4;const th=A.foes.find(f=>aSolid(f)&&(f.st==='wind'||f.st==='act'))||aNear();
  if(th&&Math.abs(th.x-p.x)<VW*.9)tx=lerp(tx,(p.x+th.x)/2,.5);const goal=aCamAt(tx-VW/2);camX+=(goal-camX)*Math.min(1,dt*5)}
function aEnd(k){if(A.end)return;A.end=k;A.endT=0;A.foes.forEach(f=>{f.zone=null;if(f.st==='wind'||f.st==='act'){f.st='walk';f.atk=null;f.und=0}});snd(k==='won'?'won':'lost');if(k==='lost')koSnd()}

/* ---- the loop ---- */
function actStep(rdt){A.shake=Math.max(0,A.shake-rdt*30);A.flash=Math.max(0,A.flash-rdt);aPopsUpd(rdt);
  if(A.stop>0){A.stop-=rdt;return}
  let dt=rdt;if(A.slow>0){A.slow-=rdt;dt*=AQ.slowK}
  if(A.phase==='fight'){A.t+=dt;aPlayer(dt);A.half=Math.max(0,A.half-dt);A.foes.forEach(f=>{aFoe(f,dt);const b=AEN[f.k].bar,up=(f.st==='wind'&&!f.atk.dig)||f.st==='act'?1:0;f.by=(f.by??b[0])+(b[up]-(f.by??b[0]))*Math.min(1,dt*(up?9:6))});aApart(dt);aShots(dt);aDyns(dt);aFires(dt);aGases(dt);if(A.wall&&(A.wall.t+=dt)>6.25)A.wall=null;if(!A.end&&A.foes.every(f=>f.dead))aEnd('won')}
  aParts(dt);aCam(dt);[['zaps',.3],['fx',.6],['puffs',1.1]].forEach(([k,T])=>{A[k].forEach(z=>z.t+=dt);A[k]=A[k].filter(z=>z.t<T)});if(A.p.slam>0)A.p.slam-=dt;if(A.p.thr>0)A.p.thr-=dt;
  if(A.end){A.endT+=rdt;if(A.endT>1.4&&!A.card)aCard(A.end)}}
function actLoop(now){if(SET.on){setTick(now,()=>actRender(performance.now()));requestAnimationFrame(actLoop);return}
  now-=CLK.z;const rdt=Math.min(.05,Math.max(0,(now-aLast)/1000));aLast=now;
  aFps+=(rdt-aFps)*.05;if(aFps>.026&&dprCap>2&&!document.hidden&&!window.__lockDpr){aSlowT+=rdt;if(aSlowT>2){dprCap=2;actSize();aSlowT=0}}else aSlowT=0;
  if(A&&!window.__afrz)actStep(rdt);actRender(now);actHud();musTick(A&&A.phase==='fight'&&!A.end?.3:1);requestAnimationFrame(actLoop)}

/* ---- drawing ---- */
// a blow is read from the body: it winds up, holds there trembling, and its claws or teeth glint just before it lands
const aWK=f=>clamp(f.t/f.windT,0,1);
// whoever is still in a side tunnel stands behind everyone who is already out
function aFoesDraw(t){[...A.foes].sort((a,b)=>(a.st==='emerge'?a.em:2)-(b.st==='emerge'?b.em:2)).forEach(f=>{if(f.st==='hide')return;if(f.dead&&f.deadT>1.6)return;if(f.und)return;const a=f.atk;let wind=0,lunge=0,jx=0;
  if(f.st==='wind'){const k=aWK(f);wind=ease(Math.min(1,k/.7));if(k>.7)jx=Math.sin(t*55)*.012*(1+(f.k==='rat'?0:.6))}
  else if(f.st==='act'){wind=1;lunge=clamp(f.t/Math.min(a.act,.12),0,1)}else if(f.st==='rec'){lunge=a&&a.open?1-clamp((f.t-a.rec+.3)/.3,0,1):Math.max(0,1-f.t/.3)}
  if(a&&a.dig){wind=wind*.6;lunge=0}
  // a mole's blow, from the first gathering to the paw back at rest. The second blow of a double comes from the other arm
  let blow=null;if(f.k!=='rat'&&a&&!a.dig&&!f.dead&&(f.st==='wind'||f.st==='act'||f.st==='rec')){const k=a.atk==='pound'?'pound':'swipe',n=f.st==='rec'?(a.n||1)-1:f.hn||0,act=f.st==='act';
    blow=Object.assign(f.st==='wind'?blowAt(k,{left:Math.max(1e-4,f.windT-f.t),T:n?a.gn*A.R.w:f.windT}):blowAt(k,{since:f.t+(act?0:a.act),rec:a.rec,stuck:a.open?a.rec+(act?a.act:0)-f.t:undefined}),{k,n,far:n%2})}
  if(f.cof>0&&!f.dead){const q=1-f.cof/AQ.gas.cof;f.hurt=Math.max(f.hurt,.85*Math.abs(Math.sin(q*TAU)));jx=.02*Math.sin(q*TAU*2)*f.face}
  const o={blow,dig:!!(a&&a.dig&&f.st==='wind'),wind:a&&a.lunge&&f.st==='act'?Math.max(0,1-lunge*1.5):wind,lunge,hurt:f.hurt,walk:f.walk,dead:f.dead?clamp(f.deadT/.7,0,1):0,air:f.fly?[aAir(f),f.dead?0:.6*Math.sin(Math.PI*Math.min(1,f.fly.t/f.fly.T))]:null,stun:f.stun>0||f.open>0,atk:a&&(a.dig?'pound':a.atk),flash:f.flash};
  const ga=f.dead?1-clamp((f.deadT-1.15)/.35,0,1):1;g.globalAlpha=ga;
  if(f.st==='emerge')aOut(f,o);else drawFoe(f,f.x+jx,f.face,o);f._fr=blow&&!f.dead&&blow.c>1.25&&blow.c<2.7&&!blow.far?o:null;g.globalAlpha=1})}
// it comes out of its side tunnel: small and dark at the far end, on the tunnel's own floor, then out into the light and to its place
function aOut(f,o){const [cx,w,H]=ACAVE.reduce((a,b)=>Math.abs(b[0]-f.x)<Math.abs(a[0]-f.x)?b:a),k=f.em,s=lerp(ADARK,1,k*(.45+.55*k)),m=w*(1-s)*.75,x=cx+clamp((camX+SW/2/U-cx)*(1-s)*.3,-m,m),sc=f.sc,dy=f.dy;
  // as long as it is inside, the stones of the mouth stand in front of it
  const q=1+clamp((k-.36)/.24,0,1);g.save();if(q<2){const c=new Path2D();mouthPts(cx,w,H).I.forEach(([u,v],i)=>c[i?'lineTo':'moveTo']((cx+(u-cx)*q-camX)*U,GY+v*q*U));c.closePath();g.clip(c)}
  f.sc=sc*s;f.dy=(dy||0)-H*.5*(1-s);o.walk=f.walk;asOne(1,()=>drawFoe(f,lerp(x,f.x,ease(clamp((k-.55)/.45,0,1))),f.face,o),clamp((1-s)*1.8,0,.95));f.sc=sc;f.dy=dy;g.restore()}
// the arm that strikes passes in front of the miner, the rest of the creature stays behind him. Only the part that crosses him is painted again: past his lamp it already lies in the light
function aArmsFront(){const p=A.p;A.foes.forEach(f=>{if(f._fr&&!f.und&&(f.st==='wind'||f.st==='act'||f.st==='rec')){const d=Math.sign(f.x-p.x)||1,x0=(p.x-camX)*U;f._fr.front=1;g.save();g.beginPath();g.rect(d>0?x0-2*U:x0-.56*U,-1e4,2.56*U,2e4);g.clip();drawFoe(f,f.x,f.face,f._fr);g.restore()}})}
// where the glint sits: a mole's raised claws, a rat's eye
function aGlint(f){if(f.st!=='wind'||f.und||f.atk.dig)return;const left=f.windT-f.t,T=.3;if(left>T)return;const k=1-left/T,e=AEN[f.k],m=(EN[f.k].sc||1)*(f.el?1.18:1)*f.sc,sz=f.k==='rat'?.15:.2,pt=f.k==='rat'?(f.atk.k==='pounce'?[.47,.3]:[.29,.6]):(tp=>[tp[0],-tp[1]-.06/m])((f._tip||[[-.1,-1.5],[-.1,-1.5]])[f.atk.atk!=='pound'&&(f.hn||0)%2?0:1]);
  const x=(f.x+pt[0]*m*f.face-camX)*U,y=GY-pt[1]*m*U,q=Math.sin(Math.min(1,k*1.15)*Math.PI*.62);g.save();g.globalCompositeOperation='lighter';rglow(x,y,.34*U*q,'#fff2c8',.5);tf(x,y,U,()=>{g.rotate(k*.9);twinkle(0,0,sz*q,'#fffdf0');twinkle(0,0,sz*q,'#fffdf0')});g.restore()}
// the ground that heaves over the digging King lifts him too
function aMiner(t){const up=Math.max(0,...A.foes.map(f=>f.und&&!f.dead?moundUp(f,A.p.x):0));A.up=lerp(A.up||0,up,.35);if(A.up<.003){aMinerAt(t);return}g.save();g.translate(0,-A.up*U);aMinerAt(t);g.restore()}
// the Ground Slam as one sees it: over his cap and down, his weight on it, then back up on his shoulder (seconds)
const ASLT=.46;
function aMinerAt(t){const p=A.p,px=(p.x-camX)*U,base=Object.assign(playerLook(),{tool:A.W.tool,face:p.face,fr:p.fr,mv:p.mv,mw:p.mw,sm:1,lampA:.9,lampC:ELC[LO.e]||null,glow:1,shc:'#080402',shA:.5});PKF=0;
  if(p.roll){const k=clamp(p.roll.t/AQ.roll.T,0,1),cy=GY-.48*U;tf(px,GY+.06*U,U,()=>shadowE(0,0,.42,.08,.4,'#080402'));
    g.save();g.translate(px,cy);g.rotate(p.roll.dir*TAU*eo(k));g.scale(1,.92);g.translate(-px,-cy);drawChar(px,GY+.1*U,U*.98,Object.assign(base,{shA:0,mv:false,mw:0,q:QR,lean:.12}));g.restore();
    if(p.roll.perf){g.save();g.globalCompositeOperation='lighter';rglow(px,cy,.9*U,'#ffd27a',.35*(1-k));g.restore()}return}
  // the blow (v2's own key poses): he winds up from wherever he is, the tool comes over his head and lands at the very moment that counts, then he brings it back to his shoulder
  const o={};const s=p.sw;
  if(A.end==='lost')Object.assign(o,koPose(A.endT,LO.w));
  else if(p.hurt>0){o.q=QR;o.lean=-.28}
  else if(p.slam>ASLT-.2||p.slam>0&&!s&&!p.ch&&!p.cast&&!(p.thr>0)&&!p.mv){const u=ASLT-p.slam;o.snap=u<.08;o.q=u<.08?lerp(.89,.999,(u/.08)**2):u<.2?lerp(0,.09,(u-.08)/.12):lerp(.09,QR,ease((u-.2)/(ASLT-.2)));o.effort=u<.22}
  else if(p.cast&&ATH[p.cast.k]||p.thr>0&&!p.cast&&!p.ch&&!s&&!p.hop){o.q=QR;o.thr=aThrow();o.effort=p.cast?p.cast.t>.1:p.thr>.1}
  else if(p.cast)o.gpa=1;
  else if(p.ch){const k=clamp(p.ch.t/A.W.hv.ch,0,1);o.q=QW;o.q0=p.ch.q0;o.wk=ease(Math.min(1,k*1.5));o.dn=2;o.lean=-.04*ease(k)+(k>=1?Math.sin(t*46)*.006:0);o.effort=1}
  else if(s){const W=s.W,Tp=W.wu+W.act*AQ.hitAt,Ts=Math.min(.13,Tp*.62),Tw=Tp-Ts,r=(s.t-Tp)/(W.wu+W.act+W.rec-Tp),h=W.big?.34:.22;o.quick=!W.big;o.dn=W.heavy?2:s.i;
    if(s.t<Tw){o.q=QW;o.q0=s.q0;o.wk=ease(s.t/Tw);if(W.big)o.effort=1}else if(s.t<Tp)o.q=lerp(QW,.999,Math.pow((s.t-Tw)/Ts,1.15));else o.q=r<h?lerp(0,.12,r/h):lerp(.12,QR,clamp((r-h)/(1-h),0,1))}
  else o.q=QR;
  p.lq=s||p.ch?o.q:QR;
  const me=q=>drawChar(px,GY+.1*U,U*.98,Object.assign(base,o,q));asOne(p.smoke>.3?.3:1,me);if(p.hi>0&&!A.end&&Math.sin(p.hi*42)>0)asOne(1,()=>me({lampA:0,shA:0}),.4,'214,74,44');p.tip=base.tip;
  if(A.end==='lost'&&A.endT>.4){const cx=px+p.face*.08*U,cy=GY-1.42*U;for(let i=0;i<3;i++){const a=t*3+i*TAU/3;tf(cx+Math.cos(a)*.25*U,cy+Math.sin(a)*.06*U,U,()=>twinkle(0,0,.08,'#ffe6a0'))}}}
/* ---- the throw: he takes the flame from his lamp, swings it down and back, bowls it, and the arm goes on after it. A key is [time, [hand x, y, lean, hips, front foot, head]] ---- */
const ATHR=.28,ATHK=[[0,[.5,-.88,-.01,0,0,-.03]],[.2,[.42,-.56,-.05,-.01,0,.01]],[.5,[-.04,-.17,-.12,-.05,.02,.03]],[.66,[-.12,-.19,-.13,-.06,.06,.03]],[.84,[.4,-.14,.04,.05,.13,.02]],[1,[.94,-.5,.17,.11,.17,-.02]]],
  ATHF=[[0,[.94,-.5,.17,.11,.17,-.02]],[.26,[.93,-.82,.2,.12,.17,-.05]],[.55,[.84,-.8,.14,.09,.15,-.03]],[1,[.5,-.34,.02,0,.04,0]]];
// the Glowcap: lifted before his lamp, then smashed on the ground at his feet
const ATHC=[[0,[.42,-.5,-.01,0,0,-.02]],[.3,[.62,-.74,-.07,-.03,0,-.04]],[.52,[.6,-.88,-.12,-.05,.02,-.06]],[.66,[.7,-.8,-.04,-.01,.06,-.03]],[1,[.76,-.1,.25,.1,.17,.07]]],
  ATHD=[[0,[.76,-.1,.25,.1,.17,.07]],[.35,[.74,-.15,.23,.09,.16,.05]],[1,[.46,-.36,.02,0,.04,0]]],ATHX=.38,
  ATHT=[[0,[.44,-.44,0,0,0,0]],[.09,[.16,-.24,-.07,-.03,.01,.02]],[.24,[.84,-.42,.15,.08,.13,-.01]],[.42,[.9,-.7,.17,.09,.13,-.03]],[.68,[.78,-.6,.09,.05,.1,-.02]],[1,[.5,-.34,.02,0,.04,0]]],ATH={fire:[ATHK,ATHF],cloud:[ATHC,ATHD],det:[ATHT,ATHT]};
// ago: the same a moment earlier
const aThrow=ago=>{const p=A.p,q=ATH[p.cast?p.cast.k:p.thrK]||ATH.fire;return p.cast?clipAt(q[0],clamp((p.cast.t-(ago||0))/AQ.cast,0,1)):clipAt(q[1],clamp(1-p.thr/(p.thrT||ATHR),0,1))};
/* ---- fire, in the hand of the hearth's: tongues of three tones that stand on round feet, so that no line runs along the ground ---- */
const AFC=['!#dd7430','!#f0a940','!#fbe3a0'],aP3=()=>[0,1,2].map(()=>new Path2D());
function aTongue(P,x,y,w,h,ln){[[1,1],[.64,.66],[.34,.38]].forEach(([a,b],i)=>{const p=P[i],W=w*a/2,H=h*b,L=ln*H,q=y-i*.03*h;p.moveTo(x,q);p.bezierCurveTo(x-W*.85,q,x-W*1.3,q-H*.28,x-W*.66+L*.15,q-H*.56);p.bezierCurveTo(x-W*.36+L*.4,q-H*.72,x+L*.75-W*.1,q-H*.82,x+L,q-H);p.bezierCurveTo(x+L*.85+W*.3,q-H*.78,x+W*1.02+L*.25,q-H*.62,x+W,q-H*.3);p.bezierCurveTo(x+W*.98,q-H*.04,x+W*.6,q,x,q);p.closePath()})}
const aTongues=P=>{silU(P[0],AFC[0]);fl(P[1],AFC[1]);fl(P[2],AFC[2])};
// the burning ground: it spreads from where the ball burst and dies from its ends inwards. The low row stands in front of everyone's feet
function aGround(z,t,front){const Q=AQ.fire,R=mulb(z.s*7+(front?53:1)),n=front?4:7,P=aP3();for(let i=0;i<n;i++){const a=R(),b=R(),c=R(),u=(i+.5)/n*2-1+(a-.5)*.22,k=clamp((z.t/.26*1.3-Math.abs(u))/.3,0,1)*clamp((Q.T-z.t)/.9*1.5-Math.abs(u)*.5,0,1);if(k<.05)continue;
    aTongue(P,u*Q.w*(front?.84:.96),(front?.07:.015)+.04*c,(front?.25:.33)*(.75+.5*a)*(.55+.45*k),Q.h*(front?.5:1)*(1-.45*u*u)*(.6+.62*b)*(1+.16*Math.sin(t*(7+3*c)+i*2.1)+.08*Math.sin(t*13.7+i))*k,.17*Math.sin(t*4.6+i*1.7)+.06*Math.sin(t*9+i))}
  tf((z.x-camX)*U,GY,U,()=>aTongues(P))}
// the ball itself, flying along +x: a round head and three tongues behind it
function aBall(r,t){const s=(a,b)=>r*.2*Math.sin(t*a+b),B=k=>{const q=r*k,p=new Path2D(),T=[[-1.75,-.98+s(23,0)/r],[-2.75,.02+s(19,2)/r],[-1.5,.92+s(21,4)/r]],N=[[-.98,-.4],[-.92,.42]];p.arc(0,0,q,Math.PI*.55,-Math.PI*.55,true);
    p.bezierCurveTo(-q*.55,-q*1.12,-q*1.2,-q*1.12,q*T[0][0],q*T[0][1]);p.quadraticCurveTo(-q*1.05,-q*.72,q*N[0][0],q*N[0][1]);p.bezierCurveTo(-q*1.5,-q*.42,-q*2.1,-q*.2,q*T[1][0],q*T[1][1]);p.bezierCurveTo(-q*2,q*.26,-q*1.4,q*.4,q*N[1][0],q*N[1][1]);p.quadraticCurveTo(-q*1.02,q*.72,q*T[2][0],q*T[2][1]);p.bezierCurveTo(-q*1.1,q*1.1,-q*.5,q*1.1,-q*.16,q*.99);p.closePath();return p};
  const O=B(1);fl(O,AFC[0]);g.save();g.clip(O);tf(r*.1,0,1,()=>fl(B(.7),AFC[1]));fl(CIR(r*.2,0,r*.46),AFC[2]);g.restore();inkSil(O,1.2)}
// the bundle of dynamite, turning in its short flight; the same one as on the button
function aDynDraw(z,t){const [x,y]=aDynAt(z),px=(x-camX)*U,py=GY-y*U,k=Math.max(0,(z.t-AQ.dyn.rel)/(AQ.dyn.T-AQ.dyn.rel));lglow(px,py-.1*U,.5*U,'#ffd27a',.5);tf(px,py-.05*U,U*.42,()=>{g.scale(z.dir,1);g.rotate(k*2.6-.5);ICO.dyn(1+((t*24|0)%3))})}
// venom that bursts out of a creature: a splash in one shape, round lobes on thin necks; then the necks snap and every lobe flies on as a drop. b.n: how much was in there
function aSplash(b){const k=b.t,Ts=.1;if(k<=0)return;if(b.f&&!b.f.dead&&k<Ts){b.x=b.f.x;b.y=aBody(b.f)*.55+aAir(b.f)}
  const q=mulb(b.s*17+3),R=.15+.0062*b.n,n=7+Math.min(4,Math.round(b.n/11)),m=R*eo(Math.min(1,k/.06)),a0=q()*TAU,L=[],LT='#d5e8a2';
  for(let i=0;i<n;i++){const a=a0+(i+(q()-.5)*.36)/n*TAU,c=Math.cos(a),z=-Math.sin(a),v=(i%2?1.9+q():3.1+1.5*q())*(.8+.011*b.n)*(z>0?.66:1),r=(.05+.045*q())*(.85+.014*b.n),d=m*.75+v*(k<.05?k*1.25:.0125+k);L.push([c*d,z*d+4.2*k*k,c,z,r,c*v,z*v+8.4*k,a])}
  // one shape under one line, a little darker at its foot
  const body=(p,D)=>{silU(p,'#9cc258');g.save();g.clip(p);const G=g.createLinearGradient(0,-D,0,D);G.addColorStop(.45,'rgba(104,140,58,0)');G.addColorStop(1,'rgba(104,140,58,.55)');g.fillStyle=G;g.fillRect(-2*D,-2*D,4*D,4*D);g.restore()};
  tf((b.x-camX)*U,GY-b.y*U,U,()=>{
    if(k<.03){const p=CIR(0,0,m*.98);L.forEach(([x,y,,,r])=>{p.moveTo(x+r,y);p.arc(x,y,r,0,TAU)});body(p,m*1.6);fl(ELL(-m*.3,-m*.36,m*.34,m*.2,-.5),LT);return}
    if(k<Ts){const p=new Path2D();
      for(let i=0;i<n;i++){const [x,y,c,z,r,,,a]=L[i],a1=(a+L[(i+1)%n][7]+(i===n-1?TAU:0))/2,pa=(a+L[(i+n-1)%n][7]-(i?0:TAU))/2,V=an=>[Math.cos(an)*m*.94,-Math.sin(an)*m*.94],V0=V(pa),V1=V(a1),e=r*(.5+.3*(1-k/Ts)),ux=x-c*r*.75,uy=y-z*r*.75,w=r*.72,s1=c*V0[1]-z*V0[0]<0?-1:1,px=-z*s1,py=c*s1;
        // from the valley up the neck, round the lobe, and down again
        if(!i)p.moveTo(V0[0],V0[1]);p.quadraticCurveTo(c*m*1.08+px*e,z*m*1.08+py*e,ux+px*w,uy+py*w);p.arc(x,y,r,Math.atan2(uy+py*w-y,ux+px*w-x),Math.atan2(uy-py*w-y,ux-px*w-x),s1>0);p.quadraticCurveTo(c*m*1.08-px*e,z*m*1.08-py*e,V1[0],V1[1])}
      p.closePath();body(p,m*1.7);fl(ELL(-m*.3,-m*.36,m*.34,m*.2,-.5),LT);L.forEach(([x,y,,,r])=>fl(CIR(x-r*.25,y-r*.3,r*.34),LT));return}
    // what is left in the middle draws its stumps in and is gone
    const j=1-ease(clamp((k-Ts)/.12,0,1)),out=1-clamp((k-.34)/.2,0,1),fall=4.2*k*k*.5;if(j>.08){const A_=[];for(let i=0;i<9;i++){const a=a0+i/9*TAU,r1=m*j*(.98+.13*(L[i%n][4]/.1-.7)*j);A_.push(Math.cos(a)*r1,fall-Math.sin(a)*r1)}body(SP(A_,1),m*1.4);fl(ELL(-m*j*.28,fall-m*j*.32,m*j*.3,m*j*.18,-.5),LT)}
    L.forEach(([x,y,,,r0,vx,vy])=>{const r=r0*out*1.08;if(r<.012||y>b.y-r*.5)return;
      const w=Math.hypot(vx,vy),c=vx/w,z=vy/w,l=r*(1.5+Math.min(1.1,w*.2)),tx=x-c*l,ty=y-z*l,p=new Path2D();p.moveTo(tx,ty);p.quadraticCurveTo(x-c*r*.75-z*r*.95,y-z*r*.75+c*r*.95,x-z*r,y+c*r);p.arc(x,y,r,Math.atan2(c,-z),Math.atan2(-c,z),true);p.quadraticCurveTo(x-c*r*.75+z*r*.95,y-z*r*.75-c*r*.95,tx,ty);p.closePath();inkSil(p,1);fl(p,'#9cc258');fl(CIR(x-r*.25,y-r*.3,r*.34),LT)})})}
// the burst: a white flash, then one ball of fire that swells, darkens to smoke and thins out upwards. k: 0 to 1
function aBoom(b,k){const R=b.R||AQ.fire.B,q=mulb(b.s*31+9),L=Array.from({length:10},()=>[q(),q(),q(),q()]);tf((b.x-camX)*U,GY-b.y*U,U,()=>{
    if(k<.1){const n=9,A_=[];for(let i=0;i<n*2;i++){const a=(i+(i%2?0:(L[i/2|0][1]-.5)*.5))/n*Math.PI+b.s,r=R*(i%2?.44:.66+.26*L[i/2|0][0]);A_.push(Math.cos(a)*r,Math.sin(a)*r*.92)}const S=SP(A_,.6);fl(S,'!#fff3cf');inkSil(S);return}
    const e=eo((k-.08)/.34),up=eo(clamp((k-.34)/.66,0,1)),C=[[0,-R*(.08*e+.46*up),R*(.36+.16*e)*Math.pow(1-clamp((k-.5)/.42,0,1),.7)]];L.forEach(([a,b,c,d],i)=>{const an=(i+a*.8)/10*TAU,uy=-Math.sin(an),r=R*(.22+.12*e)*(.62+.8*b)*(1+.24*uy)*Math.pow(1-clamp((k-.42-.16*c)/(.42-.1*c),0,1),.8);if(r>.02)C.push([Math.cos(an)*R*(.27+.34*e)*(.8+.4*d)*(1+.18*up),Math.sin(an)*R*(.23+.29*e)*(.8+.4*d)*(1+.2*uy)-R*(.08*e+.72*up*(.45+.6*c)),r])});
    const cy=C[0][1],lobes=(m,dx,dy,in_)=>{const p=new Path2D(),w=in_||1,ca=in_?Math.cos(1.9):1,sa=in_?Math.sin(1.9):0;C.forEach(([x,y,r])=>{const s=r*m,X=(x*ca-(y-cy)*sa)*w+dx*r,Y=cy+(x*sa+(y-cy)*ca)*w+dy*r;if(s<.01)return;p.moveTo(X+s,Y);p.arc(X,Y,s,0,TAU)});return p},O=lobes(1,0,0),sm=clamp((k-.3)/.22,0,1);
    silU(O,'!'+mix('#dd7430','#8a7462',sm));g.save();g.clip(O);if(sm>0)fl(lobes(.8,-.1,-.16),`rgba(163,142,122,${sm.toFixed(2)})`);const y1=1-ease(clamp((k-.22)/.3,0,1)),y2=1-ease(clamp((k-.14)/.24,0,1));if(sm<1){const G=g.createRadialGradient(-.1*R,cy-.12*R,.1*R,0,cy,R);G.addColorStop(0,`rgba(255,206,110,${.5*(1-sm)})`);G.addColorStop(.6,'rgba(255,170,70,0)');G.addColorStop(1,`rgba(150,44,20,${.34*(1-sm)})`);fl(O,G)}if(y1>.03)fl(lobes(.86*y1,0,.03,.84*y1),AFC[1]);if(y2>.03)fl(lobes(.7*y2,0,.05,.62*y2),AFC[2]);g.restore()})}
function aFireBack(t){A.soot.forEach(b=>{const k=Math.min(1,b.t/.12)*clamp((9-b.t)/3,0,1);tf((b.x-camX)*U,GY+.045*U,U,()=>{shadowE(0,0,AQ.fire.w*.95,.13,.62*k,'#160b06');shadowE(.1,.01,AQ.fire.w*.5,.08,.5*k,'#0e0704')})});A.fires.forEach(z=>aGround(z,t,0));A.gas.forEach(z=>aGasDraw(z,t,0))}
function aFireFront(t){A.fires.forEach(z=>aGround(z,t,1));A.gas.forEach(z=>aGasDraw(z,t,1))}
/* ---- the gas: one low bank of billows. Its line runs over their tops from end to end, none runs along the ground. The billows breathe, and at the end each one sinks away on its own.
   Where the flame has passed there is no gas any more, only fire ---- */
function aGasDraw(z,t,front){const Q=AQ.gas,R=mulb(z.s*13+(front?41:7)),n=front?17:12,W=z.lit?z.W:aGasW(z),a0=Math.min(1,z.t/.45),roll=1-clamp(z.t/.8,0,1),H=Q.h*(front?.62:1),L=[];
  // the billows always overlap: their size follows the room each one has, and toward both ends they stand closer and get smaller
  for(let i=0;i<n;i++){const a=R(),b=R(),c=R(),d=R(),v=((i+.5)/n*2-1+(a-.5)*.5/n)*1.45,e=Math.cos(v),out=clamp((Q.T-z.t)/.8-c*.6,0,1),r=2.9*W/n*e*(.6+(front?.3:.36)*b)*(1+.05*Math.sin(t*1.7+i*2.3+c*5))*(.4+.6*a0)*Math.pow(out,.6);if(r>.012)L.push([Math.sin(v)*W+.04*Math.sin(t*.7+i*1.9),(H*(front?.02+.2*d*d:.04+.5*d*d)*e+.016*Math.sin(t*1.2+i*1.7))*(.5+.5*a0)*(.3+.7*out),r])}
  // while it rolls out, a curl runs ahead of it at both ends
  if(roll>0)[-1,1].forEach(q=>L.push([q*(W-.04),H*.3,H*(.24+.42*roll)*a0]));
  if(!L.length)return;const base=H*(front?.1:.25)*a0*clamp((Q.T-z.t)/.9-.35,0,1),r0=z.lit?z.ft*Q.run:-1,seg=[];let s=null;const x0=-W-.4,x1=W+.4,st=2/U;
  for(let x=x0;x<=x1;x+=st){let y=Math.abs(x)<W?base*Math.sqrt(1-(x/W)**2):0;for(const [cx,cy,r] of L){const d=x-cx;if(d>-r&&d<r)y=Math.max(y,cy+Math.sqrt(r*r-d*d))}if(r0>=0)y*=clamp((Math.abs(z.x+x-z.fx)-r0)/.5,0,1);if(y>.012){if(!s)seg.push(s=[]);s.push(x,-y)}else s=null}
  const B=new Path2D(),T=new Path2D(),yb=front?.1:.04;seg.forEach(s=>{if(s.length<6)return;B.moveTo(s[0],yb);for(let i=0;i<s.length;i+=2){B.lineTo(s[i],s[i+1]);T[i?'lineTo':'moveTo'](s[i],s[i+1])}B.lineTo(s[s.length-2],yb);B.closePath()});
  tf((z.x-camX)*U,GY+(front?.04:0)*U,U,()=>{const q=g.createLinearGradient(0,-H*1.05,0,yb),c=front?'#93b356':'#7c9c48',l=front?'#cfe0a0':'#b2cb7e';q.addColorStop(0,rgba(c,front?.86:.95));q.addColorStop(.55,rgba(c,front?.6:.8));q.addColorStop(1,rgba(c,0));
    g.save();g.clip(B);g.fillStyle=q;g.fillRect(x0,-2,x1-x0,2.2);L.forEach(([x,y,r])=>{const w=g.createRadialGradient(x-.22*r,-y-.42*r,0,x-.1*r,-y-.2*r,r);w.addColorStop(0,rgba(l,.75));w.addColorStop(.55,rgba(l,.28));w.addColorStop(1,rgba(l,0));g.fillStyle=w;g.fillRect(x-r*1.2,-y-r*1.3,r*2.4,r*2.4)});g.restore();
    g.lineWidth=OLW/K*.71;g.strokeStyle=OUT;g.lineJoin='round';g.lineCap='round';g.stroke(T)});
  if(z.lit)aGasFire(z,t,front)}
// the flame that runs through it: tall tongues where the gas has just been, gone again in a moment
function aGasFire(z,t,front){const Q=AQ.gas,R=mulb(z.s*17+(front?5:3)),n=front?9:11,P=aP3();let any=0;for(let i=0;i<n;i++){const a=R(),b=R(),c=R(),x=((i+.5)/n*2-1+(a-.5)*.14)*z.W,q=(z.ft-Math.abs(z.x+x-z.fx)/Q.run)/Q.burn;if(q<=0||q>=1)continue;any=1;const k=Math.min(1,q/.16)*Math.pow(1-q,.75);aTongue(P,x,(front?.07:0)+.04*c,(front?.34:.5)*(.75+.5*a)*(.6+.4*k),(front?.62:1.25)*(.7+.5*b)*k,.16*Math.sin(t*9+i*1.7))}
  if(any)tf((z.x-camX)*U,GY,U,()=>aTongues(P))}
/* ---- the Stone Wall, the green cloud, the slam's ring and the blast: v2's own effects ---- */
function aWorldFx(t){const p=A.p,w=A.wall;aFireBack(t);
  if(w){const up=Math.min(1,w.t/.22),fd=clamp((6.25-w.t)/.25,0,1);g.save();g.globalAlpha=fd;g.beginPath();g.rect(-1e4,-1e4,2e4,1e4+GY+.02*U);g.clip();tf((w.x-camX)*U,GY+(1-up)*1.1*U,U,()=>{g.scale(w.side,1);[[-.05,-.11,.17,.11],[.14,-.1,.11,.1],[.02,-.31,.18,.1],[-.08,-.51,.12,.1],[.11,-.51,.11,.1],[.01,-.71,.16,.1],[-.03,-.89,.12,.085]].forEach(([x,y,rx,ry],i)=>
    cel(RPB([x-rx,y-ry*.8,x+rx,y-ry,x+rx*.95,y+ry*.9,x-rx*.95,y+ry],.04,.012,i+2),['#a59c8e','#9a9184','#aca395'][i%3],{sd:.03,dx:.5,lw:1}))});g.restore()}
  A.puffs.forEach(z=>{if(z.c)return;const k=z.t/1.1;tf((z.x-camX)*U,GY-(z.y+.42-.26*k)*U,U*(.85+.2*k),()=>{g.globalAlpha=Math.max(0,1-k*k)*.85;cel(PUFF([-.26,0,.21,.05,-.08,.23,.28,-.02,.19,.08,.1,.19]),'#9ac25c',{sd:.07,dx:-.5,lw:1});g.globalAlpha=1})});
  A.fx.forEach(z=>{const k=z.t/.6,sx=(z.x-camX)*U;g.save();if(z.k==='slam'){g.beginPath();g.rect(-1e4,GY+.02*U,3e4,2*U);g.clip();g.globalAlpha=1-k;g.lineWidth=OLW*2.4;g.strokeStyle=INK;g.beginPath();g.ellipse(sx,GY+.05*U,(.4+2.2*k)*U,(.06+.15*k)*U,0,0,TAU);g.stroke();g.lineWidth=OLW*1.2;g.strokeStyle='#d8c4a0';g.stroke()}g.restore()})}
// a cough: a small green cloud out of its mouth
function aCoughs(){A.puffs.forEach(z=>{if(!z.c)return;const k=z.t/1.1;tf((z.x+z.c*.24*eo(k)-camX)*U,GY-(z.y+.06*k)*U,U*(.2+.34*eo(k)),()=>{g.globalAlpha=Math.max(0,1-k*k*k);silU(new Path2D('M.22 0A.22 .22 0 1 1 -.22 0A.22 .22 0 1 1 .22 0M.4 .06A.15 .15 0 1 1 .1 .06A.15 .15 0 1 1 .4 .06M-.06 .1A.15 .15 0 1 1 -.36 .1A.15 .15 0 1 1 -.06 .1'),'#a3c26a');g.globalAlpha=1})})}
function aSmoke(t){const p=A.p;aCoughs();if(p.smoke<=0)return;const k=Math.min(1,p.smoke/.5),cx=(p.smx-camX)*U;for(let i=0;i<7;i++){const a=i*1.7+t*.8;tf(cx+Math.cos(a)*.42*U,GY-(.6+.45*Math.sin(a*1.3))*U,U,()=>{g.globalAlpha=.8*k;cel(CIR(0,0,.2+.06*Math.sin(t*3+i)),'#d0cabe',{sd:.04,lw:.8});g.globalAlpha=1})}}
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
  A.dyn.forEach(z=>aDynDraw(z,t));
  if(p.cast&&p.cast.k==='fire'){const k=clamp(p.cast.t/AQ.cast,0,1),[x,y]=aThrow(),hx=px0+x*.98*p.face*U,hy=GY+(.1+y*.98)*U;lglow(hx,hy,(.35+.4*k)*U,'#ffa040',.6);const P=aP3();aTongue(P,0,.04,.17+.13*k,.3+.2*k,clamp((aThrow(.025)[0]-x)*p.face*2.2,-.55,.55));tf(hx,hy,U,()=>aTongues(P))}
  else if(p.cast&&p.cast.k==='cloud'){const fly=ease(clamp((p.cast.t/AQ.cast-.8)/.2,0,1)),h=aThrow(.2*AQ.cast*fly),q=aThrow(.03),x=lerp(h[0],.98,fly),y=lerp(h[1],-.06,fly),hx=px0+x*.98*p.face*U,hy=GY+(.1+y*.98)*U;lglow(hx,hy-.16*U,.6*U,'#7ee8b8',.55);tf(hx,hy-.02*U,U,()=>{g.scale(p.face,1);g.rotate(clamp((h[0]-q[0])*-1.5+(h[1]-q[1])*2.2,-.7,1.1)+fly*.9);capShroom(0,.2,.13,t,-1)})}
  else if(p.cast){const k=clamp(p.cast.t/AQ.cast,0,1),hx=(p.x+p.face*.42-camX)*U,hy=GY-1.0*U;g.save();g.globalCompositeOperation='lighter';rglow(hx,hy,(.3+.4*k)*U,SPELL[p.cast.k].c,.5);g.restore();tf(hx,hy,U*(.25+.25*k),()=>{g.scale(p.face,1);spellArt(p.cast.k)})}
  A.shots.forEach(s=>{const sx=(s.x-camX)*U,sy=GY-s.y*U;g.save();g.globalCompositeOperation='lighter';rglow(sx,sy,.8*U,'#ffa040',.5);g.restore();tf(sx,sy,U,()=>{g.scale(s.dir,1);aBall(.17,t+s.t)})});
  if(p.crit>0&&!p.roll){const px=(p.x-camX)*U;lglow(px+p.face*.3*U,GY-.8*U,.8*U,'#ffd27a',.18+.08*Math.sin(t*12))}
  A.parts.forEach((q,i)=>{if(q.b){if(q.t<0||q.t>.55)return;const k=q.t/.55,r=q.b*U*(k<.82?.45+.55*eo(k/.82):1.15),x=(q.x-camX)*U,y=GY-q.y*U;g.globalAlpha=k<.82?1:.5;g.lineWidth=OLW*.8;g.strokeStyle=OUT;const c=CIR(x,y,r);g.stroke(c);fl(c,'#a6c95e');fl(CIR(x-r*.3,y-r*.35,r*.3),'#e6f3b8');g.globalAlpha=1;return}
    const a=1-q.t/.8;if(a<.2)return;if(q.e){const x=(q.x-camX)*U,y=GY-q.y*U;const r=q.e*U*(.5+.5*a);g.globalAlpha=.4*a;fl(CIR(x,y,r*2.2),q.c?'!'+q.c:'!#ff9a3c');g.globalAlpha=1;fl(CIR(x,y,r),q.c?'!#e4f8d4':'!#ffd88a');return}tf((q.x-camX)*U,GY-q.y*U,U*q.r*1.3*Math.min(1,a*2.2),()=>{g.rotate(q.t*9+i);cel(CHIP[i%3],q.c,{sd:0,lw:.7})})});
  // creature health: a small bar over each one, with a pale lag where the last blows landed
  const bars=[];A.foes.forEach(f=>{if(!aSolid(f))return;const w=Math.round((f.k==='king'?1.6:f.k==='brute'?1.05:.78)*U),h=Math.max(8,Math.round(U*.085)),x=Math.round((f.x-camX)*U-w/2);let y=Math.round(GY-(aBarY(f)+aAir(f))*U-6);if(x+w<0||x>SW)return;
    // two creatures side by side: the second bar steps up, so they never run into each other
    let up=0;for(let i=0;i<4&&bars.some(q=>x<q[0]+q[1]+8&&x+w+8>q[0]&&Math.abs(y-up-q[2])<h+8);i++)up+=h+9;bars.push([x,w,y-up]);f.lift=f.lift===undefined?up:f.lift+(up-f.lift)*.22;y=Math.round(y-f.lift);
    const bar=(xx,ww,c)=>{if(ww<=0)return;g.fillStyle=c;g.beginPath();g.roundRect(xx,y,ww,h,3);g.fill()};
    g.fillStyle=OUT;g.beginPath();g.roundRect(x-2,y-2,w+4,h+4,5);g.fill();bar(x,w,'#5a3a2a');bar(x,w*clamp(f.lag,0,1),'#f0dcb0');bar(x,w*clamp(f.hp/f.max,0,1),f.open>0?'#e8b040':'#cf5a3e');
    // the Warhammer's Stagger under it, pulsing when it's full
    if(LO.w==='hammer'){const h2=Math.max(5,Math.round(h*.6)),y2=y+h+4,q=f.stg,full=q>=1;g.fillStyle=OUT;g.beginPath();g.roundRect(x-2,y2-2,w+4,h2+4,4);g.fill();g.fillStyle='#4a3826';g.beginPath();g.roundRect(x,y2,w,h2,2);g.fill();if(q>0){g.fillStyle=full?(Math.sin(t*12)>0?'#fff0b0':'#ffd36a'):'#d9a93a';g.beginPath();g.roundRect(x,y2,w*q,h2,2);g.fill()}}
    aMarks(f,x+w/2,y-.24*U);f.top=(GY-y+3)/U+(f.ven>=1||f.cut>=1?.42:0);
    if(f.open>0){g.save();g.globalCompositeOperation='lighter';rglow(x+w/2,y+h/2,w*.6,'#ffd27a',.25+.1*Math.sin(t*10));g.restore()}});
  A.tab=[0,0];[-1,1].forEach(d=>{let n=0;A.foes.filter(f=>{const sx=(f.x-camX)*U;return aSolid(f)&&(d<0?sx<-.1*U:sx>SW+.1*U)}).sort((a,b)=>Math.abs(a.x-A.p.x)-Math.abs(b.x-A.p.x)).forEach(f=>{const wd=f.st==='wind'||f.st==='act',h=clamp(U*.5,32,44),w=h*1.02,pu=wd?1+.07*Math.sin(t*18):1,y=GY-1.95*U-n++*(h+8);A.tab[d<0?0:1]=h*1.32+12;
    tf(d<0?8:SW-8,y,pu,()=>{const e=h*.3,q=new Path2D();q.moveTo(-d*(e+w/2),-h/2);[[e+w,-h/2,e+w,0,5],[e+w,h/2,e,h/2,5],[e,h/2,0,0,5],[0,0,e,-h/2,3],[e,-h/2,e+w/2,-h/2,5]].forEach(([a,b,c,f,r])=>q.arcTo(-d*a,b,-d*c,f,r));q.closePath();q._bb=[-(e+w),-h/2,e+w,h/2];cel(q,wd?'#dd6a4c':'#e6d0a4',{sd:0,lw:1});const s=h*.8;g.save();g.translate(-d*(e+w/2-1),h*.02);g.scale(-d,1);pic('edge'+f.k,0,0,s*1.3,()=>f.k==='rat'?tf(-.02,.02,.77,()=>ICO('rat',1)):f.k==='king'?tf(-.02,.075,.68,()=>ICO('mole',1)):tf(-.02,.02,.75,()=>ICO('mole')));g.restore()})})});
  A.booms.forEach(b=>aBoom(b,b.t/(b.T||AQ.fire.boom)));A.spl.forEach(aSplash);
  A.pops.forEach(q=>{const pp=q.t<.12?1+.5*(1-q.t/.12):q.t>.85?Math.max(0,1-(q.t-.85)/.25):1;if(pp<=0)return;tf(q.X??(q.x-camX)*U,GY-(q.y+q.up+q.t*ARISE)*U,U*pp,()=>txt(q.s,0,0,q.sz,q.c,{st:true,stw:OLW*1.6}))});
  if(A.flash>0){g.fillStyle=`rgba(200,40,20,${(A.flash*.35).toFixed(3)})`;g.fillRect(0,0,SW,SH)}}
function actRender(now){if(WB.on){benchRender(now);return}const t=now/1000,w=SW,h=SH;g.setTransform(dpr,0,0,dpr,0,0);K=1;ART.built=0;artCheck();
  if(!F||!A)return;const pl=mpal(F.D);
  if(ML._F!==F){ML._F=F;wallPlan();ART.strips.delete('mwall')}
  const sk=A.shake;if(sk>0)g.setTransform(dpr,0,0,dpr,dpr*(Math.random()-.5)*sk,dpr*(Math.random()-.5)*sk);
  const cam=camX*U;
  ML.wall.y0=0;ML.wall.h=SH;ML.wall.maxX=F.len*U+SW;
  g.fillStyle=pl.far;g.fillRect(-20,-20,w+40,h+40);tunnels();strip(ML.wall,cam);
  // when the sign comes down the lanterns burn low, so that the frames behind it stay behind it
  const lo=A.end?ease(clamp((A.endT-1)/.8,0,1)):0;
  F.beams.forEach((bm,i)=>{const px=(bm.x-camX)*U;if(px<-U*2||px>w+U*2)return;tf(px,GY,U,()=>{lglow(0,-2.42-F.lu,.5,'#ffd070',(.5+.1*Math.sin(t*7+i))*(1-.5*lo))})});
  F.gl.forEach(([x,y,k,p])=>{const px=(x-camX)*U;if(px<-20||px>w+20)return;const tw=Math.sin(t*2+p);if(tw>.85)tf(px,GY,U,()=>twinkle(0,-y-.12,.07*(tw-.85)/.15*1.4,'#fffbe0'))});
  aWorldFx(t);A.foes.forEach(f=>{if(f.und&&!f.dead)drawMound(f,t)});aFoesDraw(t);aMiner(t);aArmsFront();aSmoke(t);aFireFront(t);
  // lantern light (as on a mine floor): a low-res darkness map with warm pools
  const lights=[];F.beams.forEach(b=>lights.push([(b.x-camX)*U,GY-(2.45+F.lu*.5)*U,(2.9+F.lu*.4)*U*(1-.3*lo),1-.6*lo,1-.7*lo]));const p=A.p;lights.push([(p.x-camX+.22*p.face)*U,GY-1.33*U,2.3*U,.95,.6]);
  A.foes.forEach(f=>{if(f.st!=='hide'&&!(f.dead&&f.deadT>1.2))lights.push([(f.x-camX)*U,GY-.6*U,(f.k==='king'?2.1:1.6)*U,.88*(f.st==='emerge'?f.em*f.em:1),f.burn>0?.3:0])});
  A.shots.forEach(s=>lights.push([(s.x-camX)*U,GY-s.y*U,1.6*U,1,1.4]));if(p.cast){const h=ATH[p.cast.k]?aThrow():[.42,-1.1];lights.push([(p.x-camX+h[0]*p.face)*U,GY+(h[1]+.1)*U,1.3*U,.8,p.cast.k==='cloud'?0:1])}
  A.fires.forEach(z=>{const k=Math.min(1,z.t/.2)*clamp((AQ.fire.T-z.t)/.9,0,1);lights.push([(z.x-camX)*U,GY-.35*U,(2.1+.12*Math.sin(t*11+z.s))*U,k,1.1*k])});A.booms.forEach(b=>{const k=1-b.t/AQ.fire.boom;lights.push([(b.x-camX)*U,GY-b.y*U,3.4*U,Math.min(1,k*1.6),1.3*k*k])});
  A.gas.forEach(z=>{if(z.lit){const k=Math.max(0,1-z.ft/(z.W*2/AQ.gas.run+AQ.gas.burn));[-.6,0,.6].forEach(q=>lights.push([(z.x+q*z.W-camX)*U,GY-.5*U,2.3*U,.85*k,.7*k]))}else{const k=clamp((AQ.gas.T-z.t)/1.2,0,1)*Math.min(1,z.t/.4);[-.55,.05,.6].forEach((q,i)=>lglow((z.x+q*aGasW(z)-camX)*U,GY-.12*U,.95*U,'#b4e86a',(.2+.05*Math.sin(t*1.7+i*2))*k))}});
  mineLight(lights,pl,.5+.24*lo);
  g.save();g.globalCompositeOperation='lighter';F.motes.forEach(([x,y,q])=>{const px=(x-camX+Math.sin(t*.3+q)*.3)*U,py=GY-((y+t*.05+q)%F.h)*U;if(px<0||px>w)return;if(!F.beams.some(b=>Math.abs(b.x-x)<1.6)&&Math.abs(x-p.x)>1.8)return;g.fillStyle=`rgba(255,220,160,${.25+.2*Math.sin(t*3+q)})`;g.beginPath();g.arc(px,py,1.6,0,7);g.fill()});g.restore();
  aOver(t);g.setTransform(dpr,0,0,dpr,0,0);finish()}

/* ---- the controls and your card: v2's own fight buttons, laid out for one thumb ---- */
const aSlots=()=>[...LO.sk.map((k,i)=>'sk'+i),...LO.sp.map((k,i)=>'sp'+i)];
function aRolls(b,d,gap){let e=b.querySelector('.rc');if(!e){e=document.createElement('span');e.className='rc';e.innerHTML='<i><b></b></i>'.repeat(AQ.roll.n);b.appendChild(e)}const sp=Math.round(d*.34),R=b.offsetWidth/2+gap+d/2,m=(AQ.roll.n-1)/2;e.style.top=`calc(100% + ${gap}px)`;e.style.gap=sp+'px';[...e.children].forEach((q,i)=>{q.style.width=q.style.height=d+'px';q.style.top=(Math.sqrt(Math.max(0,R*R-((i-m)*(d+sp))**2))-R).toFixed(1)+'px'})}
function actLayout(){const {port,m,S}=aPads(),land=!port,Gd=Math.round(S*.8),dk=land?60:66,sl=aSlots(),nP=LO.pk.length;
  // on its side, a phone's notch and rounded corners push the edge in
  const IL=Math.max(0,AIN.l-m),IR=Math.max(0,AIN.r-m);
  const pos=(id,side,b,w,left)=>{const e=$(id);side+=left?IL:IR;e.style.width=e.style.height=w+'px';e.style.top='auto';e.style.bottom=`calc(env(safe-area-inset-bottom) + ${b}px)`;e.style[left?'right':'left']='auto';e.style[left?'left':'right']=side+'px';e.style.display='';round(e,w,/^s[kt]|^fst|^mv/.test(id)?'gold':'wood')};
  const rc=Math.round(clamp(Gd*.2,15,18)),rg=6;pos('fst',m,m,S);pos('fgd',m+S+10,Math.round(m+(S-Gd-rg-rc)/2)+rg+rc,Gd);aRolls($('fgd'),rc,rg);pos('mvL',m,m+(S-dk)/2,dk,1);pos('mvR',m+dk+10,m+(S-dk)/2,dk,1);
  ['sk0','sk1','sp0','sp1'].forEach(id=>$(id).style.display='none');const st=$('fpk'),fp=$('fp'),n=Math.max(1,sl.length),row=sl.slice().reverse();let sw;
  const strap=(l,b,w,h)=>{st.style.display=nP?'':'none';if(nP)Object.assign(st.style,{width:w+'px',height:h+'px',left:l+IL+'px',right:'auto',top:'auto',bottom:`calc(env(safe-area-inset-bottom) + ${b}px)`})};
  if(land){// on its side everything sits under the floor line, so no button ever covers the fight; your health goes to the top left
    const l=m+2*dk+22,pw=nP*42+12,r=m+S+Gd+20;strap(l,m+(S-48)/2,pw,48);sw=Math.round(clamp((SW-IL-IR-r-l-(nP?pw+12:0)-6)/n-6,38,54));row.forEach((id,i)=>pos(id,r+i*(sw+6),m+(S-sw)/2,sw));
    Object.assign(fp.style,{left:m+IL+'px',right:'auto',width:aPlateW()+'px',top:AIN.t+10+'px',bottom:'auto'})}
  else{// upright: skills and spells over Strike, the pockets over Walk
    sw=Math.min(56,Math.floor((SW-2*m-(nP?nP*42+18:0)-10)/n-6));const b1=m+S+10;row.forEach((id,i)=>pos(id,m+i*(sw+6),b1,sw));strap(m,b1+(sw-48)/2,nP*42+12,48);
    Object.assign(fp.style,{left:m+'px',right:'auto',width:(SW-2*m)+'px',bottom:'auto',top:Math.round(GY+aFl*U)+'px'})}
  paintIcon(ensureCv('fst'),()=>ICO(LO.w),Math.round(.9*icoPx(S)));
  paintIcon(ensureCv('fgd'),()=>ICO('roll'),icoPx(Gd));
  LO.sk.forEach((k,i)=>{const b=$('sk'+i);paintIcon(ensureCv2(b),()=>skIcon(k),icoPx(sw));b._lit=0;costDots(b,ASK[k].st);b.setAttribute('aria-label',SKILL[k].n)});
  LO.sp.forEach((k,i)=>{const b=$('sp'+i);paintIcon(ensureCv2(b),()=>spellArt(k),icoPx(sw));b.setAttribute('aria-label',SPELL[k].n)});
  [0,1,2].forEach(i=>{const b=$('pk'+i),k=LO.pk[i];b.style.display=k?'':'none';if(k){paintIcon(ensureCv2(b),()=>tf(0,.045,.98,()=>potArt(k)),38);b.setAttribute('aria-label',POT[k].n)}});
  $('fgd').setAttribute('aria-label',`Roll, ${AQ.roll.n} charges`);$('fst').setAttribute('aria-label','Strike: tap, hold for a heavy');
  aHang()}
/* the view: the chamber fills what the player sees. Its ceiling sits just under the top of the screen, its floor and rails just above
   your card and the thumb buttons. The frames below go from roomy to tight ([rock above, floor shown under the ground line]); the first that fits wins */
const AIN=INS,ACDH=66;
// your plate is short on a phone on its side (no "/ 100"), so that the timber frame beside it stands free
const aLow=()=>SW>SH&&SH<=520,aPlateW=()=>aLow()?172:clamp(Math.round((SW-350)/2-20),212,236);
const aPads=()=>{const port=SH>SW,m=port?14:10;return {port,m,S:port?Math.min(112,Math.round(SW*.29)):84,sw:56}};
let aFl=.9;
function actSize(){resize();insets();const {port,m,S,sw}=aPads(),pads=SH-AIN.b-m-S-(port?10+sw:0)-10-(port?ACDH+12:0);
  let u=port?clamp(SW/5.55,54,112):clamp(SW/13,48,132),h;const FR=port?[[92,.9],[92,.3],[56,.3],[18,.3]]:[[120,.88],[84,.88],[84,.34],[34,.34],[12,.34]];
  // floor shown: the whole track with some room under it, or nothing of it, so that no edge of a card or button runs along a rail
  for(const fr of FR){const top=AIN.t+fr[0],fl=aFl=fr[1];let room=pads-fl*u-top;if(room<3.2*u){if(fr===FR[FR.length-1]){u=(pads-top)/(3.2+fl);room=3.2*u}else continue}
    h=clamp(room/u,3.2,port?4.3:3.8);GY=Math.round(top+(room-h*u)/2+h*u);break}
  U=u;AH=h;AFR=port?1.8:clamp((SW/2-Math.max(m,AIN.l)-aPlateW()-8)/u-1.08,1.45,1.8);if(F)F=WD=arenaFloor(F.D);VW=SW/U;if(A)camX=aCamAt(camX);actLayout()}
function actHud(){if(!A)return;const p=A.p;setH($('fph'),Math.ceil(p.hp)+(aLow()?'':' / '+p.max));$('fpf').style.width=(100*p.hp/p.max).toFixed(1)+'%';$('fp').classList.toggle('low',p.hp<p.max*.3);
  const sb=$('fsta');sb.classList.toggle('out',A.t-(A.noB??-9)<.32);if(sb.childElementCount!==AQ.sta)sb.innerHTML='<i><b></b></i>'.repeat(AQ.sta);[...sb.children].forEach((q,i)=>{const h=(100*clamp(p.sta-i,0,1)).toFixed(0)+'%';if(q.firstChild.style.height!==h)q.firstChild.style.height=h});
  $('fmb').style.display=LO.sp.length?'':'none';$('fmf').style.width=p.mana.toFixed(1)+'%';LO.sp.forEach((k,i)=>{const b=$('sp'+i),q=clamp(p.mana/ASP[k].m,0,1);b.querySelector('.mf').style.setProperty('--m',(100*q).toFixed(1)+'%');b.classList.toggle('rdy',q>=1)});
  LO.sk.forEach((k,i)=>{const b=$('sk'+i),q=p.cd[i]/ASK[k].cd;b.querySelector('.cd').style.setProperty('--p',(100*q).toFixed(1)+'%');b.classList.toggle('cool',q>0);b.classList.toggle('poor',p.sta<ASK[k].st);
    if(k==='det'){const l=q<=0&&!A.end&&aLoaded()?1+((A.t*9|0)%3):0,c=b.querySelector('canvas');if(b._lit!==l&&c&&c.width){b._lit=l;paintIcon(c,()=>skIcon(k,l),c.width/Math.min(3,window.devicePixelRatio||1))}}});
  LO.pk.forEach((k,i)=>{$('pk'+i).disabled=!p.pk[i]});
  const rb=$('fgd').querySelector('.rc');rb.classList.toggle('out',A.t-(A.noR??-9)<.32);[...rb.children].forEach((q,i)=>{const v=clamp(p.rc-i,0,1),h=Math.floor(100*v)+'%';if(q.firstChild.style.height!==h)q.firstChild.style.height=h;q.classList.toggle('on',v>=1)});
  $('fgd').classList.toggle('poor',p.rc<1);$('fst').classList.toggle('ch',p.crit>0||!!(p.ch&&p.ch.t>=A.W.hv.ch))}
/* ---- choosing a build: everything is open. Tap to take or leave; the last thing you tapped is explained at the bottom ---- */
// who waits for you, as portraits: w x h is the frame they are cut off by
const icoV=(k,w,h)=>{const f=(n,q,x,y,s)=>tf(Math.min(x*w,w*.5-Math.max(3.2,w*.06)-s*(n==='rat'?.5:.53)),h/2-s*y,s,()=>ICO(n,q)),s=Math.min(w,h*1.1);// no nose touches the frame
  if(k==='duo'){f('mole',0,.07,.42,s*.84);f('rat',1,-.23,.4,s*.56)}else if(k==='pack'){f('rat',1,-.23,.62,s*.6);f('rat',1,.2,.74,s*.56);f('rat',1,.06,.34,s*.74)}
  else if(k==='elite'){g.save();g.globalCompositeOperation='lighter';rglow(0,0,s*.66,'#e8a020',.6);g.restore();f('mole',0,-.02,.4,s*.95)}else f('mole',1,-.02,.36,s*.88)};
/* ---- the sign at the end of a fight: planks in a frame of logs, lashed with rope, let down on two ropes from the dark above.
   Everything is drawn in units of 100 css px around the text and buttons, so logs, planks, nails and rope keep their natural size ---- */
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
    g.save();g.translate(xl,0);g.rotate(Math.PI/2);logBar(yt,yb,0,r*.92,5,1);g.restore();g.save();g.translate(xr,0);g.rotate(Math.PI/2);logBar(yt,yb,0,r*.92,8,1);g.restore();
    const o=.12;logBar(-o,w+o,yb,r,3);logBar(-o,w+o,yt,r,2);
    [[xl,yt],[xr,yt],[xl,yb],[xr,yb]].forEach(([a,b],i)=>xLash(a,b,2*r,r*1.84,{t:.076,w:.076,d:i<2?1:-1}));
    // the two ropes it hangs on, each wound round the top beam
    [w*.24,w*.76].forEach(a=>{ropeBar(a,-up/100-.1,yt-r*.9,.052);ropeWrap(a,yt,2*r+.03,.06,3)});
    letterHand(title,tx/100,ty/100,ts/100,'#3a2414')})}finally{g=sg;K=sk;PAINT=sp;OLW=so}}
function aCard(k){A.card=1;const c=$('acard'),p=A.p,s=Math.round(A.t);let h='',tt;
  if(k==='won'){tt=`Round ${A.round} won`;h=`<p>${s} s, ${Math.ceil(p.hp)} health left${A.perfN?`, ${A.perfN} Perfect${A.perfN>1?'s':''}`:''}.</p><div class="bb"><button class="btn gold go">Round ${A.round+1}</button><button class="btn dark again">Again</button><button class="btn dark bld">Build</button></div>`}
  else{const L=A.foes.filter(f=>!f.dead),n=L.reduce((a,f)=>a+Math.ceil(f.hp),0);tt='Knocked out';h=`<p>Round ${A.round}: ${L.length===1?`the ${AEN[L[0].k].n} had ${n} health left`:`they had ${n} health left`}.</p><div class="bb"><button class="btn gold go">Try again</button><button class="btn dark bld">Build</button></div>`}
  c.innerHTML=`<canvas></canvas><div class="tx"><div class="tt">${tt}</div>`+h.replace('<div class="bb">','</div><div class="bb">');c._t=tt;c.className='';c.style.display='';document.body.classList.add('aend');aHang();void c.offsetWidth;c.classList.add('in');snd('creak',.7);setTimeout(()=>{if(A.card&&c.classList.contains('in'))snd('tock',.8)},300);
  const ag=c.querySelector('.again');c.querySelector('.go').onclick=()=>aStart(k==='won'?A.round+1:A.round,true);c.querySelector('.bld').onclick=aSet;if(ag)ag.onclick=()=>aStart(A.round,true)}
// hang the sign over the fighters, clear of his head. On a low, wide screen the sign is low and wide too: words on the left, buttons on the right
// where the view rests under a sign of this width: every post of the mine clear of the sign's own posts, so that none looks like its leg, and the miner in the picture
function aCamEnd(W){const L=(SW-W)/2/U,R=VW-L,ps=F.beams.flatMap(b=>[-1,1].map(d=>b.x+d*(b.w||.75))),o=.42,n=26/U+.24,bad=(x,e,d)=>{const q=(x-e)*d;return q>-o&&q<n?1+Math.min(q+o,n-q):0};let best=camX,bc=1e9;
  for(let i=-60;i<=60;i++){const c=aCamAt(camX+i*.025),m=A.p.x-c;let k=Math.abs(c-camX)*.4+Math.max(0,.8-m,m-VW+.8)*20;ps.forEach(q=>{const x=q-c;if(x>-.2&&x<VW+.2)k+=(bad(x,L,1)+bad(x,R,-1))*4});if(k<bc-1e-6){bc=k;best=c}}return best}
function aHang(){const c=$('acard');if(!c||c.style.display==='none'||!c._t)return;const low=SW>SH&&SH<500,W=low?Math.min(SW-60,630):Math.min(SW-44,SH>SW?350:430);A.camE=aCamEnd(W);c.classList.toggle('low',low);c.style.width=W+'px';
  const H=c.offsetHeight,lo=AIN.t+(low?14:16),hi=Math.max(lo,GY-1.32*U-H),by=GY-(F.h-.1)*U;let top=lerp(lo,hi,.7);
  // its top log never runs on in one line with the beams of the frames behind it
  const d=top+10-by;if(Math.abs(d)<34){const a=by-44,b=by+24;top=(d<0&&a>=lo)||b>hi?Math.max(lo,a):b}top=Math.round(top);c.style.top=top+'px';c.style.setProperty('--up',top+'px');
  const o=c.getBoundingClientRect(),sc=c.offsetWidth/Math.max(1,o.width),bx=e=>{const q=e.getBoundingClientRect();return[(q.left-o.left)*sc,(q.top-o.top)*sc,(q.right-o.left)*sc,(q.bottom-o.top)*sc]},t=bx(c.querySelector('.tt')),pe=c.querySelector('p'),rg=document.createRange();rg.selectNodeContents(pe);const q=bx(rg),b=[...c.querySelectorAll('.btn')].map(bx);
  const mx=(t[0]+t[2])/2,tw=t[2]-t[0],w1=letterPx(c._t,40),ts=Math.min(low||SH<600?33:40,40*(tw-8)/Math.max(1,w1)),hw=w1*ts/80,mid=(t[3]+q[1])/2,my=(26+mid)/2-.5;
  aSign(c.querySelector('canvas'),W,H,top+60,low?[mid]:[mid,(q[3]+b[0][1])/2],[[mx-hw,my-ts*.42,mx+hw,my+ts*.42],q,...b],c._t,mx,my,ts)}
function letterPx(t,s){const k=K;K=1;try{return letterW(t,s)}finally{K=k}}
// it goes back up as the next round starts
function aUnhang(){const c=$('acard');document.body.classList.remove('aend');if(!c.classList.contains('in')){c.style.display='none';return}c.classList.remove('in');c.classList.add('out');setTimeout(()=>{if(c.classList.contains('out'))c.style.display='none'},260)}
function aStart(round,go){aPtr.clear();ACTL.forEach(q=>aBtn(q[1],0));actNew(round);actLayout();aUnhang();if(go){snd('guard');A.phase='fight';A.card=0;if(WB.on)wbShut();$('fui').style.visibility=$('mv').style.visibility='';$('abld').style.display=$('snd').style.display=''}else aSet()}
function actStart(){M=freshMeta();M.wpn='pick';M.tutF=1;
  [...document.body.children].forEach(el=>{if(el.tagName==='SCRIPT'||el.tagName==='STYLE'||['game','fui','mv','set'].includes(el.id))return;el.style.display='none'});
  $('fui').classList.remove('hide');['fe','fch'].forEach(id=>{const e=$(id);if(e)e.style.display='none'});$('mv').style.display='block';$('fpk').classList.remove('hide');[...$('fpk').querySelectorAll('.pk')].forEach((b,i)=>b.id='pk'+i);
  const c=document.createElement('div');c.id='acard';c.style.display='none';document.body.appendChild(c);
  const b=document.createElement('button');b.id='abld';b.className='btn dark';b.textContent='Build';b.onclick=()=>{if(A.phase==='fight')aSet()};document.body.append(b,$('snd'));
  const q=document.createElement('button');q.id='wbgo';q.className='btn gold';q.textContent='Fight';q.style.display='none';q.onclick=aSetGo;document.body.appendChild(q);
  const st=document.createElement('style');st.textContent=`#acard{position:fixed;z-index:6;left:0;right:0;margin:0 auto;box-sizing:border-box;padding:32px 34px 38px;text-align:center;font:600 18px/1.25 var(--tf);color:var(--ink);transform-origin:50% calc(var(--up,0px)*-1)}
#acard canvas{position:absolute}#acard .tt{height:46px;font-size:1px;color:transparent}#acard p{margin:8px 0 0;text-wrap:balance}#acard .bb{display:flex;gap:9px;justify-content:center;margin-top:16px}#acard .btn{flex:1 1 0;max-width:122px;font-size:19px;padding:7px 4px;white-space:nowrap}
@media (max-height:700px) and (orientation:portrait){#acard{padding:30px 34px 35px}#acard .tt{height:43px}#acard p{margin-top:6px}#acard .bb{margin-top:13px}}@media (max-height:600px) and (orientation:portrait){#acard{padding:27px 32px 30px}#acard .tt{height:36px}#acard p{margin-top:4px;font-size:17px}#acard .bb{margin-top:10px}#acard .btn{padding:5px 4px;font-size:18px}}@media (max-width:350px){#acard{padding-left:30px;padding-right:30px}#acard .bb{gap:6px}#acard .btn{font-size:17px}}
#acard.low{display:flex;align-items:center;gap:20px;padding:30px 47px 33px 40px}#acard.low .tx{flex:1 1 0}#acard.low .tt{height:36px}#acard.low p{margin-top:7px}#acard.low .bb{margin:0}#acard.low .btn{flex:none;max-width:none;min-width:90px;padding:7px 17px}
#acard.in{animation:sgin .62s both}@keyframes sgin{0%{transform:translateY(calc(-100% - var(--up,0px) - 20px));animation-timing-function:cubic-bezier(.3,.1,.6,1)}52%{transform:translateY(7px) rotate(.55deg);animation-timing-function:ease-in-out}76%{transform:translateY(-2px) rotate(-.3deg);animation-timing-function:ease-in-out}100%{transform:none}}
#acard.out{pointer-events:none;animation:sgout .24s ease-in both}@keyframes sgout{to{transform:translateY(calc(-100% - var(--up,0px) - 20px))}}
#abld,#fp{transition:opacity .18s}.aend #abld{opacity:0;pointer-events:none}@media (orientation:landscape) and (max-height:500px){.aend #fp{opacity:0}}
/* the roll's charges */
#fgd .rc{position:absolute;left:50%;transform:translateX(-50%);display:flex;pointer-events:none}#fgd .rc i{display:block;border-radius:50%;border:2.5px solid var(--ink);background:#714b2f;position:relative;overflow:hidden}
#fgd .rc b{position:absolute;left:0;right:0;bottom:0;height:0;background:#d3ba84}#fgd .rc .on b{background:radial-gradient(circle at 38% 30%,#fffbea,#f4e2ae 62%,#e4c986)}#fgd .rc .on{animation:rcon .22s ease-out}@keyframes rcon{0%{transform:scale(.8)}60%{transform:scale(1.18)}}
#fgd .rc.out{animation:rcno .3s}#fgd .rc.out i{background:#a03c23}@keyframes rcno{25%{margin-left:-3px}75%{margin-left:3px}}
#mv{display:block!important;top:0!important;bottom:0!important;height:auto!important}
#abld,#snd{position:fixed;z-index:5;top:calc(env(safe-area-inset-top) + 10px)}#abld{right:calc(max(12px,env(safe-area-inset-right)) + 52px);min-height:44px;font-size:17px}#snd{right:max(12px,env(safe-area-inset-right));width:44px;height:44px;background-size:33px,auto}
#wbgo{position:fixed;z-index:7;margin:0;padding:0;line-height:1;min-width:0;min-height:0}`;document.head.appendChild(st);
  addEventListener('resize',()=>{actSize();if(WB.on)wbSize()});actNew(1);actSize();aStart(1,!!GO&&GO!=='bench');if(GO==='out')A.p.hp=1;if(GO==='won')A.foes.forEach(f=>f.hp=1);
  window.__a={ASP,ASK,get A(){return A},AQ,AEN,AW,ARL,ABLD,AVS,LO,ARND,step:(n,dt)=>{for(let i=0;i<n;i++)actStep(dt||1/60)},press:aPress,rel:aRel,hit:(x,y,id)=>{const c=aHitT(x,y);return !!c&&ACTL.some(q=>q[0]===id&&q[1]===c)},start:aStart,set:aSet,WB,wbIn,wbFrom,wind:aWind,zone:aInZone,r:aR,get camX(){return camX},set camX(v){camX=v},get U(){return U},get GY(){return GY},get VW(){return VW},get dpr(){return dpr}};
  requestAnimationFrame(t=>{aLast=t;actLoop(t)})}
actStart();
