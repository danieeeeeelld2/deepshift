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
/* ---- the relics as they work here: two strengths each, no labels ---- */
POT.quick={n:'Quickdraw',c:'#e8f070',d:'For 15 seconds you strike a third faster.'};// only in this fight: v2's shop no longer sells it
const ASK=SKILL,ASP=SPELL,APT=POT;// the workbench's names for the game's own tables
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
LO=JSON.parse(JSON.stringify(LDEF));// a ?go= link (duo, pack, elite, king) starts its fight at once, with this build, and leaves the saved one alone.
// &w=pick, hammer or dagger puts that weapon in his hands. ?go=out starts with one health and ?go=won with creatures of one health: they lead straight to the sign at the end.
// ?go=bench opens the workbench; &kit=1 to 5 lays one of the kits above on it, and works with a fight's link too
if(GO){const Q=new URLSearchParams(location.search),w=Q.get('w'),b=ABLD[Q.get('kit')-1];if(b)LO=JSON.parse(JSON.stringify(b));LO.vs=AVS[GO]?GO:'duo';if(AW[w])LO.w=w;
  // &sp=cloud, &sk=det, &e=venom put that spell, skill or edge first; with a spell he starts with all his mana
  const S=(k,T)=>{const v=(Q.get(k)||'').split(',').filter(q=>T[q]);if(v.length)LO[k]=[...v,...LO[k].filter(q=>!v.includes(q))].slice(0,2);return v.length};S('sk',ASK);if(S('sp',ASP))AQ.mana0=100;if(AEDGE[Q.get('e')])LO.e=Q.get('e')}else try{const q=JSON.parse(localStorage.getItem('deepshift-active-build')||'null');if(q&&AW[q.w]&&AEDGE[q.e]&&AVS[q.vs])LO={w:q.w,e:q.e,vs:q.vs,sk:(q.sk||[]).filter(k=>ASK[k]).slice(0,2),sp:(q.sp||[]).filter(k=>ASP[k]).slice(0,2),pk:(q.pk||[]).filter(k=>APT[k]).slice(0,3),r:(q.r||[]).filter(k=>ARL[k.replace('!','')]).slice(0,5)}}catch(e){}
const aSave=()=>{if(!GO)try{localStorage.setItem('deepshift-active-build',JSON.stringify(LO))}catch(e){}};
const ALEN=11;
let aLast=0,aFps=.016,aSlowT=0;

/* ---- the floor: a World 1 chamber with three lamp posts, nothing else in it. AH is its height: actSize fits it to the screen ---- */
let AH=3.2,AFR=1.8;   // AFR: how far the two timber frames stand from the middle
// side tunnels at both ends, where the creatures come from: [x, half width, height]
const ACAVE=[[1.2,.7,2.05],[9.8,.74,2.4]],ADARK=.4;
function arenaFloor(D){const orig=Math.random;Math.random=mulb(D*7919+5);try{const len=ALEN,A0=-4,A1=ALEN+4;
  return {kind:'mine',len,h:AH,caves:ACAVE,veins:[],lift:{x:-99},gate:{x:-99},beams:[-1,1].map(s=>({x:ALEN/2+s*AFR,lamp:true})),lu:clamp((AH-3.2)*.95,0,1.05),sd:2,keep:[[4.5,0,6.5,AH-.62]],
    blot:Array.from({length:Math.round(len*7)},()=>[rand(0,len),rand(.15,3),rand(.15,.5),Math.random()]),
    stal:(()=>{const a=[];for(let s=A0;s<A1;s+=rand(.35,1))a.push([s,rand(.25,.95),rand(.12,.3)]);return a})(),
    motes:Array.from({length:60},()=>[rand(0,len),rand(.2,5),rand(0,7)]),far:farPts(len,.35,.5,1.8,1.1),stones:Array.from({length:Math.round(len*3)},()=>[rand(0,len),rand(.1,.6),rand(.04,.1)]),
    D,quota:1e300,timeMax:1e9,time:1e9,mined:0,done:false}}finally{Math.random=orig}}

// round 1 is a warm-up: weaker creatures, slower wind-ups, longer pauses, and the Brute waits for the rat. Round 3 is full strength, and it climbs from there
const ARND=n=>n===1?{hp:.7,d:.7,w:1.25,gap:1.1}:n===2?{hp:.85,d:.85,w:1.1,gap:.8}:{hp:1+.2*(n-3),d:1+.2*(n-3),w:Math.max(.78,1-.025*(n-3)),gap:Math.max(.25,.55-.04*(n-3))};
function aFoeSet(R){const s=R.hp,v=LO.vs,a=ALEN;
  if(v==='pack')return [.5,1.4,3,5].map((t,i)=>i%2?aMkFoe('rat',1.6,1,t,s):aMkFoe('rat',a-1.6,-1,t,s));
  if(v==='elite')return [aMkFoe('brute',a-1.9,-1,.6,s,{el:1})];
  if(v==='king')return [aMkFoe('king',a-2.1,-1,.6,s)];
  return [aMkFoe('rat',a-1.6,-1,.5,s),aMkFoe('brute',1.6,1,1.9,s)]}
function actNew(round){F=arenaFloor(2);WD=F;scene='mine';const R=ARND(round);
  A=aNew({round,R,vs:LO.vs,dm:R.d,hi:ALEN,vary:1,cam:aCamAt,out:aOut,call:()=>[.9,ALEN-.9],rel:aBelt(),p:{x:ALEN/2}});
  A.foes=aFoeSet(R);if(round===1&&LO.vs==='duo')A.foes[1].wait=1;
  camX=aCamAt(A.p.x-VW/2)}
// the view shows a little past both ends, so he is never cut off at the edge; a screen wider than the chamber shows it whole and centred
const aCamAt=x=>VW<ALEN+.7?clamp(x,-.35,ALEN+.35-VW):(ALEN-VW)/2;
/* ---- the belt: each relic's strength, with a Shaving Mirror standing in for the one after it ---- */
function aBelt(){const L=LO.r.map(q=>({k:q.replace('!',''),cu:q.endsWith('!')})),val=(q,s)=>{const R=ARL[q.k],v=R.v[q.cu?1:0];return s===undefined?v:R.div?Math.max(2,Math.round(v/s)):v*s};
  const out=[];L.forEach((q,i)=>{if(q.k!=='mirror'){out.push({k:q.k,v:val(q),cu:q.cu,n:0});return}const r=L[i+1];if(r&&r.k!=='mirror')out.push({k:r.k,v:val(r,ARL.mirror.v[q.cu?1:0]/100),cu:q.cu||r.cu,n:0,copy:1})});
  out.curses=out.filter(q=>q.cu).length+L.filter((q,i)=>q.cu&&q.k==='mirror'&&!L[i+1]).length;out.count=L.length;out.tooth=out.filter(q=>q.k==='tooth').reduce((m,q)=>m*(1+q.v/100*L.length),1);out.glass=L.some(q=>q.cu);return out}
addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('#acard,#wbgo,#abld,#snd,#set'))return;e.stopPropagation();e.preventDefault();if(WB.on){wbDown(e);return}const c=aHitT(e.clientX,e.clientY);aPtr.set(e.pointerId,c);if(c)aPress(c)},true);
// a thumb sliding onto Walk or Strike takes it up; every other button needs its own tap, so a slide across them never fires one
addEventListener('pointermove',e=>{if(SET.on)return;if(WB.on){e.stopPropagation();wbMove(e);return}if(!aPtr.has(e.pointerId))return;e.stopPropagation();const o=aPtr.get(e.pointerId),h=aHitT(e.clientX,e.clientY),c=h==='L'||h==='R'||h==='strike'?h:null;if(c!==o){if(o)aRel(o);aPtr.set(e.pointerId,c);if(c)aPress(c)}},true);
const aUp=e=>{if(SET.on)return;if(WB.on){wbUp(e,e.type==='pointercancel');return}if(!aPtr.has(e.pointerId))return;e.stopPropagation();const o=aPtr.get(e.pointerId);aPtr.delete(e.pointerId);if(o)aRel(o)};
addEventListener('pointerup',aUp,true);addEventListener('pointercancel',aUp,true);
addEventListener('contextmenu',e=>e.preventDefault(),true);
addEventListener('keydown',e=>{e.stopPropagation();if(!A)return;if(A.phase!=='fight'||A.card){if(WB.on&&(e.code==='ArrowLeft'||e.code==='ArrowRight')){e.preventDefault();wbGo(Math.round(WB.to)+(e.code==='ArrowLeft'?-1:1));return}if(e.code==='Enter'||e.code==='Space'){e.preventDefault();const b=WB.on?$('wbgo'):document.querySelector('#acard .go');if(b&&!e.repeat)b.click()}return}
  const c=AK[e.code];if(!c)return;e.preventDefault();if(!e.repeat)aPress(c)},true);
addEventListener('keyup',e=>{e.stopPropagation();const c=AK[e.code];if(c)aRel(c)},true);
addEventListener('blur',aLetGo);SET.hook=()=>{aLetGo();if(WB.on&&WB.ptr)wbUp({pointerId:WB.ptr.id},true)};
// one step of the fight; a while after its end the sign comes down
function pageStep(dt){actStep(dt);if(A.end&&A.endT>1.4&&!A.card)aCard(A.end)}
function pageLay(){AV.ct=INS.t+10;AV.card=Math.round(GY+aFl*U);actLayout();aHang()}
function actLoop(now){if(SET.on){setTick(now,()=>actRender(performance.now()));requestAnimationFrame(actLoop);return}
  now-=CLK.z;const rdt=Math.min(.05,Math.max(0,(now-aLast)/1000));aLast=now;
  aFps+=(rdt-aFps)*.05;if(aFps>.026&&dprCap>2&&!document.hidden&&!window.__lockDpr){aSlowT+=rdt;if(aSlowT>2){dprCap=2;actSize();aSlowT=0}}else aSlowT=0;
  if(A&&!window.__afrz)pageStep(rdt);actRender(now);actHud();musTick(1,A&&A.phase==='fight'&&!A.end?'fight':undefined);requestAnimationFrame(actLoop)}
// it comes out of its side tunnel: small and dark at the far end, on the tunnel's own floor, then out into the light and to its place
function aOut(f,o){const [cx,w,H]=ACAVE.reduce((a,b)=>Math.abs(b[0]-f.x)<Math.abs(a[0]-f.x)?b:a),k=f.em,s=lerp(ADARK,1,k*(.45+.55*k)),m=w*(1-s)*.75,x=cx+clamp((camX+SW/2/U-cx)*(1-s)*.3,-m,m),sc=f.sc,dy=f.dy;
  // as long as it is inside, the stones of the mouth stand in front of it
  const q=1+clamp((k-.36)/.24,0,1);g.save();if(q<2){const c=new Path2D();mouthPts(cx,w,H).I.forEach(([u,v],i)=>c[i?'lineTo':'moveTo']((cx+(u-cx)*q-camX)*U,GY+v*q*U));c.closePath();g.clip(c)}
  f.sc=sc*s;f.dy=(dy||0)-H*.5*(1-s);o.walk=f.walk;asOne(1,()=>drawFoe(f,lerp(x,f.x,ease(clamp((k-.55)/.45,0,1))),f.face,o),clamp((1-s)*1.8,0,.95));f.sc=sc;f.dy=dy;g.restore()}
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
  const lights=[];F.beams.forEach(b=>lights.push([(b.x-camX)*U,GY-(2.45+F.lu*.5)*U,(2.9+F.lu*.4)*U*(1-.3*lo),1-.6*lo,1-.7*lo]));const p=A.p;
  aLights(t,lights);
  mineLight(lights,pl,.5+.24*lo);
  g.save();g.globalCompositeOperation='lighter';F.motes.forEach(([x,y,q])=>{const px=(x-camX+Math.sin(t*.3+q)*.3)*U,py=GY-((y+t*.05+q)%F.h)*U;if(px<0||px>w)return;if(!F.beams.some(b=>Math.abs(b.x-x)<1.6)&&Math.abs(x-p.x)>1.8)return;g.fillStyle=`rgba(255,220,160,${.25+.2*Math.sin(t*3+q)})`;g.beginPath();g.arc(px,py,1.6,0,7);g.fill()});g.restore();
  aOver(t);g.setTransform(dpr,0,0,dpr,0,0);finish()}
/* the view: the chamber fills what the player sees. Its ceiling sits just under the top of the screen, its floor and rails just above
   your card and the thumb buttons. The frames below go from roomy to tight ([rock above, floor shown under the ground line]); the first that fits wins */
const AIN=INS;
let aFl=.9;
function actSize(){resize();insets();const {port,m}=aPads(),V=aFrame(),u=V.u;aFl=V.fl;GY=V.gy;AH=V.h;
  U=u;AFR=port?1.8:clamp((SW/2-Math.max(m,AIN.l)-aPlateW()-8)/u-1.08,1.45,1.8);if(F)F=WD=arenaFloor(F.D);VW=SW/U;if(A)camX=aCamAt(camX);pageLay()}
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
function aStart(round,go){aPtr.clear();ACTL.forEach(q=>aBtn(q[1],0));actNew(round);pageLay();aUnhang();if(go){snd('guard');A.phase='fight';A.card=0;if(WB.on)wbShut();$('fui').style.visibility=$('mv').style.visibility='';$('abld').style.display=$('snd').style.display=''}else aSet()}
function actStart(){M=freshMeta();M.wpn='pick';M.tutF=1;
  [...document.body.children].forEach(el=>{if(el.tagName==='SCRIPT'||el.tagName==='STYLE'||['game','fui','mv','set'].includes(el.id))return;el.style.display='none'});
  $('fui').classList.remove('hide');['fe','fch'].forEach(id=>{const e=$(id);if(e)e.style.display='none'});$('mv').style.display='block';$('fpk').classList.remove('hide');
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
#mv{display:block!important;top:0!important;bottom:0!important;height:auto!important}
#abld,#snd{position:fixed;z-index:5;top:calc(env(safe-area-inset-top) + 10px)}#abld{right:calc(max(12px,env(safe-area-inset-right)) + 52px);min-height:44px;font-size:17px}#snd{right:max(12px,env(safe-area-inset-right));width:44px;height:44px;background-size:33px,auto}
#wbgo{position:fixed;z-index:7;margin:0;padding:0;line-height:1;min-width:0;min-height:0}`;document.head.appendChild(st);
  addEventListener('resize',()=>{actSize();if(WB.on)wbSize()});actNew(1);actSize();aStart(1,!!GO&&GO!=='bench');if(GO==='out')A.p.hp=1;if(GO==='won')A.foes.forEach(f=>f.hp=1);
  window.__a={ASP,ASK,MUS,get A(){return A},AQ,AEN,AW,ARL,ABLD,AVS,LO,ARND,step:(n,dt)=>{for(let i=0;i<n;i++)pageStep(dt||1/60)},press:aPress,rel:aRel,hit:(x,y,id)=>{const c=aHitT(x,y);return !!c&&ACTL.some(q=>q[0]===id&&q[1]===c)},start:aStart,set:aSet,WB,wbIn,wbFrom,wind:aWind,zone:aInZone,r:aR,get camX(){return camX},set camX(v){camX=v},get U(){return U},get GY(){return GY},get VW(){return VW},get dpr(){return dpr}};
  requestAnimationFrame(t=>{aLast=t;actLoop(t)})}
actStart();
