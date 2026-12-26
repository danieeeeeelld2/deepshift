/* ---- the first minute: what he does with his mallet, what the post does then, and who is down there.
   S the scene, PO the post, ME the miner, HN the hen. st says which part runs, t since when:
   drive (the post stands there, every touch is a blow) > in (it is in, a moment of peace) > back (it comes up again, how: S.way) > drive ... > tower (taller than he is) > great (the blow that sends it down the hole)
   > sit (he sits on the hole and listens) > knock (whoever knocks gets an answer, and one more) > gone (the rim breaks) ---- */
const MX=-1.3,GR=[.8,1.14,1.52,2.2],HIN=.1,HX_=.92,
  S={st:'drive',t:0,d:0,T:0,n:0,way:'',used:{},day:0,dA:0,dB:0,dq:1,dT:1,pan:0,panQ:1,up:0,cx:0,sh:0,sa:0,sx:0,sy:0,hs:0,brk:0,lt:0,cr:0,hole:0,film:1,dead:0,touches:0},
  PO={},ME={},HN={},KN={},BITS=[],CHK=[];
let BL=null,CH=0,FI=new Set(),FT0=0,QU=0,FLS=null,MAL=null;
const reset=()=>{Object.assign(S,{st:'drive',t:0,d:0,n:0,way:'',used:{},day:0,dA:0,dB:0,dq:1,pan:0,panQ:1,up:0,cx:0,sh:0,hs:0,brk:0,lt:0,cr:0,hole:0,film:1,hits:0,dg:-9,fin:0,ans:0,re:0,idle:0,Tb:-99});
  Object.assign(PO,{h:GR[0],to:GR[0],v:0,lean:.03,lv:0,m:.76,pk:[0,0],pv:[0,0],pt:[0,0],stiff:1});
  Object.assign(ME,{x:MX,y:0,vy:0,face:1,P:CARRY.slice(),rdy:0,digTo:0,shk:0,fly:0,st:'open',lk:null,hd:0,cy:0,cv:0,ko:0,dang:0,air:0,hN:null,hF:null,rot:0,dig:0,tool:1,mw:0,fr:0,kn:9,coil:0,big:0,lean:0,sq:0,ln:0,wr:0});
  Object.assign(HN,{x:HX_,z:0,vz:0,f:-1,on:0,nk:[0,0,0],N:[0,0,0],wg:0,tl:0,TL:0,bk:0,eye:0,sit:0,pk:-1,nx:1.4,fl:null,still:0,px:0});Object.assign(KN,{mine:[],ans:null,tot:0,ex:0,idle:0,auto:0});
  BITS.length=CHK.length=DUS.length=LMP.length=0;plant();BL=null;CH=0;QU=0;FLS=null;MAL=null;FI.clear()};
const go=st=>{S.st=st;S.t=0;S.d=0},at=x=>S.t>=x&&S.t-S.d<x,pt=(a,b)=>clamp((S.t-a)/(b-a),0,1),hour=(d,T)=>{S.dA=S.day;S.dB=d;S.dq=0;S.dT=T||1.2},shake=v=>{S.sh=Math.max(S.sh,v)},to=(o,k,v,r)=>{o[k]+=(v-o[k])*(1-Math.exp(-r*S.d))};

/* ---- his blow. For every height of the post a swing of its own: the lower face of the mallet lands flat on its head. What his arms can't reach he makes up for with a leap ---- */
const CL={},clipOf=h=>{const i=Math.round(clamp(h,0,2.5)*25);return CL[i]||(CL[i]=(h=>{const c=-(h+.02)/SZ-.31,hop=Math.max(0,-.84-c),cy=c+hop,a=lerp(1,-17,clamp((-.46-cy)/.38,0,1)),A=a*Math.PI/180;
  const C=swingOn([-MX/SZ-.66*Math.cos(A),cy-.66*Math.sin(A),a],[-.13,-.87,-116],{lean:.17,sq:.92,hip:.11,ft:.13,bl:-.1,bh:-.05});C.hop=hop*SZ;return C})(i/25))};
const mixP=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k));
// pow 0: a quick blow. Above it: a blow he has held back, 1 with everything he has
const strike=pow=>{const h=Math.max(PO.to,S.st==='tower'?0:0),C=clipOf(h),far=Math.abs(ME.P[2]+116)+(ME.P[14]>.5?40:0);
  BL={t:0,h,P0:ME.P.slice(),y0:ME.y,C,pow,Tw:pow?.1+.07*pow:far>30?.066:.04,Ts:pow?.085:.07,hop:C.hop,lift:pow?C.hop+.12+.4*pow:0,hit:0};ME.rdy=1.3;CH=0;ME.vy=0;if(S.st==='tower'){if(HN.fl&&HN.fl.top){const y=henAt()[1];HN.fl=null;HN.on=1;HN.px=0;HN.f=-1;HN.z=Math.max(0,.09-PO.h-y);HN.vz=0}if(HN.on)HN.vz=Math.max(HN.vz,HN.z>.8?1.2:HN.z>.35?3:6.4)}if(pow)sfx('swH',.6+.4*pow,.9);else sfx('swL',.55,rand(.95,1.08))};
const blowStep=dt=>{const B=BL,T=B.Tw+B.Ts;B.t+=dt;const t=B.t;ME.coil=B.pow?B.pow*(1-ease(clamp(t/(B.Tw+B.Ts*.5),0,1))):0;ME.big=B.pow;
  if(!B.hit){if(t<B.Tw){const k=ease(t/B.Tw);ME.P=mixP(B.P0,clipAt(B.C,.7),k);ME.P[7]-=.06*Math.sin(Math.PI*k);ME.y=B.pow?lerp(B.y0,-B.lift,eo(k)):lerp(B.y0,-B.hop*.35,k)}
    else{const k=clamp((t-B.Tw)/B.Ts,0,1);ME.P=clipAt(B.C,lerp(.7,.999,Math.pow(k,1.2)));ME.y=lerp(B.pow?-B.lift:-B.hop*.35,-B.hop,B.pow?k:eo(k));if(t>=T){B.hit=1;B.t=0;impact(B)}}if(ME.dig>0)ME.dig=Math.max(0,ME.dig-dt*14);return}
  const r=t;ME.P=clipAt(B.C,r<.08?lerp(0,.1,r/.08):lerp(.1,.7,ease(clamp((r-.08)/.27,0,1))));
  // he comes down again with whatever he has struck
  fall(dt,B.pow?30:24);
  if(r>.36)BL=null};
// whoever is in the air comes down. After a blow on the tall post he goes into the ground like a nail, every time a little further
const land=()=>{const v=ME.vy;ME.vy=0;const d=S.st==='tower'?[0,.33,.62,.92][Math.min(3,S.hits)]:0;if(d>ME.dig){ME.dig=d;ME.sq=.12;sfx('stomp',.75,.9);dustAt(MX,8,1.1);crumbs(MX,.12,9,1.1);shake(.035)}else if(v>2){ME.sq=.1;sfx('stomp',.18+.1*v/6)}},
  fall=(dt,G)=>{if(ME.y<0||ME.vy){ME.vy+=(G||24)*dt;ME.y=Math.min(0,ME.y+ME.vy*dt);if(ME.y===0)land()}};
// it lands
const impact=B=>{const p=B.pow,big=p>.85;S.hs=big?.09:p?.055:.03;shake(big?.075:p?.045:.02);if(S.st!=='tower'&&Math.abs(PO.h-B.h)<.6)PO.h=B.h;FLS={t:0,k:p,y:.08-B.h};
  if(S.st==='drive'||S.st==='back'){const d=p?lerp(.36,1.6,p*p):.27,was=PO.to;PO.to=Math.max(HIN,PO.to-d);PO.v=-6;PO.lean+=rand(-.02,.02);sfx(big?'pstB':'pst',big?.95:p?.8:.62,big?1:rand(.95,1.06));chips(0,.08-was,p?6:2);crumbs(0,.1,p?10:3,p?1.5:.9);dustAt(0,p?9:4,p?1.5:.8);PO.pv=[-1.2-2*p,1.1+1.8*p];hHop(1.3+1.6*p);ME.last=p;
    if(S.way==='answer'&&S.st==='drive'&&S.ans>0){S.ans--;S.re=.17;if(!S.ans){S.way='';PO.to=HIN;PO.v=-9}}
    if(PO.to<=HIN+.07){PO.to=HIN;go('in')}else if(PO.to<.2)PO.to=.2}
  else if(S.st==='in')thud(p);
  else if(S.st==='tower')tower(p);
  if(QU){QU=0;if(BL)BL.next=1}};

/* ---- it is in. What his thumb does now decides how it comes back ---- */
const thud=p=>{// he hits what is already in: it stays there, and its two neighbours jump up instead
  sfx('pst',.5,.8);crumbs(0,.08,5,.8);dustAt(0,5,1);if(S.n>=2)return goTower();
  if(S.way==='pickets'){PO.pt=[0,0];sfx('pop',.7,1.05);up(GR[S.n+1],.9);S.way='';next();return}
  if(!S.used.pickets){S.way='pickets';S.used.pickets=1;S.t=0;PO.pt=[-.36,-.42];steal(S.n);PO.pv=[-7,-8];sfx('pop',.55,1.25);sfx('knk',.4,1.2,.05);hHop(3);ME.st='wide';ME.lk=[.2,.4]}
  else if(!S.used.answer)back('answer')};
const next=()=>{S.n++;hour(S.n,1.15);go('drive')},up=(h,k)=>{PO.to=h;PO.v=9*k;crumbs(0,.08,10*k|0,1.4*k);dustAt(0,6*k|0,1.1*k);shake(.03*k);PO.m=.76+.14*S.n;hHop(2.6*k)};
const back=w=>{S.way=w;S.used[w]=1;go('back')};
const goTower=()=>{hour(3,1.3);S.n=3;go('tower');S.up_=0;ME.rdy=0};
// a touch while it is still on its way: it is up at once, and the blow meets it
const hurry=()=>{const n=S.n+1;if(S.way.startsWith('stool')){ME.dang=ME.ko=ME.air=ME.fly=ME.vy=ME.mw=0;ME.tool=1;MAL=null;ME.y=0}ME.face=1;ME.x=MX;ME.st='open';ME.lk=null;if(PO.to<GR[n])up(GR[n],.8);S.way=S.way==='answer'?'answer':'';if(S.day<n&&S.dB<n)hour(n,.9);S.n=n;go('drive')};

/* ---- a touch ---- */
const stuck=()=>S.st==='tower'&&S.hits>2;
const down=id=>{FI.add(id);FT0=S.T;S.touches++;const s=S.st;
  if(s==='sit'||s==='knock'){fist();return}
  if(s==='great'||s==='gone'||s==='load'||S.film>.6)return;
  if(s==='tower'&&S.t<.62)return void(QU=1);
  if(stuck()){ME.wr=.35;sfx('crp',.3,1.2);return}
  if(s==='back')hurry();
  if(BL&&!BL.hit){QU=1;return}
  strike(0)};
// a finger the phone takes away strikes no blow
const drop=id=>{FI.delete(id);if(!FI.size){CH=0;ME.rdy=.3}};
const lift=id=>{FI.delete(id);if(FI.size)return;if(CH>0){const k=clamp((CH-.12)/.62,0,1);CH=0;if(S.st==='tower'&&k>.8)return great();if(k>.12&&!stuck()&&(S.st==='drive'||S.st==='tower'||S.st==='in'))strike(Math.max(.2,k));else ME.rdy=.5}};

/* ---- the clock of everything ---- */
const step=dt=>{S.T+=dt;if(S.hs>0){S.hs-=dt;return}S.d=dt;S.t+=dt;
  if(S.dq<1&&has(Math.floor(S.day))&&has(Math.min(4,Math.floor(S.day)+1))&&has(Math.ceil(S.dB))){S.dq=Math.min(1,S.dq+dt/S.dT);S.day=lerp(S.dA,S.dB,ease(S.dq));if(S.dq===1)want()}
  if(S.panQ<1){S.panQ=Math.min(1,S.panQ+dt/1.3);S.pan=ease(S.panQ)}
  S.sh*=Math.exp(-dt*13);S.sa+=dt*61;S.sx=S.sh*Math.sin(S.sa);S.sy=S.sh*.8*Math.sin(S.sa*1.31+1);if(S.lt>0)S.lt=Math.max(S.st==='knock'?.16+.3*S.cr:0,S.lt-dt*1.6);if(FLS&&(FLS.t+=dt)>.13)FLS=null;
  // the post: it follows where it has been struck to, dips a little too far and settles; its neighbours too
  for(let i=0;i<4;i++){const h=dt/4,w=S.way==='creep'||S.way==='stool'?0:1;if(w){PO.v+=(-3400*(PO.h-PO.to)-62*PO.v)*h;PO.h+=PO.v*h}[0,1].forEach(j=>{PO.pv[j]+=(-900*(PO.pk[j]-PO.pt[j])-17*PO.pv[j])*h;PO.pk[j]+=PO.pv[j]*h});PO.lv+=(-(PO.h>1.7?2600:420)*(PO.lean-.03)-6*PO.lv)*h;PO.lean+=PO.lv*h}
  if(S.re>0&&(S.re-=dt)<=0&&S.ans>0){PO.to=Math.min(1.9,PO.to+.42);PO.v=8;sfx('pop',.5,1.2+.05*(6-S.ans));crumbs(0,.08,6,1);if(!HN.on)henUp();else hHop(1.6)}
  // his arms
  const held=FI.size>0;ME.big=0;
  if(BL)blowStep(dt);else if(ME.tool&&S.st!=='great'){const a=ME.rdy>0;ME.rdy-=dt;if(!a){const br=Math.sin(S.T*2.3),P=CARRY.slice();P[1]+=br*.006;P[2]+=br*1.2;P[13]=1-ME.mw;ME.P=mixP(ME.P,P,1-Math.exp(-dt*11))}else ME.P=mixP(ME.P,clipAt(clipOf(PO.to),.7),1-Math.exp(-dt*16))}
  if(!BL&&(S.st==='drive'||S.st==='tower'||S.st==='in'))fall(dt);
  if(BL&&BL.hit&&BL.next&&BL.t>.045&&!stuck())strike(0);
  // he holds a blow back: further and further
  if(held&&!stuck()&&S.T-FT0>.24&&(!BL||BL.hit&&BL.t>.1)&&(S.st==='drive'||S.st==='tower'||S.st==='in')&&S.film<.3){if(BL)BL=null;if(!CH)CH=.001;CH+=dt;ME.rdy=1;S.t=S.st==='in'?Math.min(S.t,.3):S.t;const k=clamp((CH-.12)/.62,0,1);to(ME,'coil',ease(k),18);if(k>=1){ME.shk=1;PO.lv+=rand(-1.6,1.6)*(S.st==='tower'?.8:.5)}}else{ME.shk=0;if(!BL)to(ME,'coil',0,14);if(!held)CH=0}
  {const low=S.st==='sit'||S.st==='knock'||S.st==='gone'||S.st==='great'&&S.t>.7;to(S,'cx',low?.5:-.16*ME.coil,low?2.6:8)}to(S,'up',S.st==='tower'?.35:S.st==='great'&&S.t<.62?.8:0,S.st==='great'?7:4);
  ME.sq*=Math.exp(-dt*12);ME.kn+=dt;const Q=PARTS[S.st];if(Q)Q(dt);
  // his cap: it leaps when he is thrown, and lands on his head again
  if(ME.cy||ME.cv){ME.cv+=15*dt;ME.cy+=ME.cv*dt;if(ME.cy>=0&&ME.cv>0){ME.cv=ME.cv>1.2?-.22*ME.cv:0;ME.cy=0}}
  henStep(dt);bitStep(dt);cropStep(dt);dusStep(dt)};

/* ---- the parts ---- */
const PARTS={
  drive(dt){if(BL||CH)return void(S.idle=0);S.idle=(S.idle||0)+dt;ME.st=PO.h>1.25&&S.t<1.1?'wide':'open';const hi=PO.h>1.2;to(ME,'hd',hi?-.12:0,8);ME.lk=hi?[.5,-.9]:S.idle>1&&S.idle%5<3?[.6,.3]:null;
    // he waits and never strikes by himself; the post does: a finger higher, and he looks at it sideways
    if(!S.way&&S.idle>3.2&&(S.fin||0)<3&&PO.to<GR[S.n]+.16){S.idle=.6;S.fin=(S.fin||0)+1;PO.to+=.055;sfx('crp',.45);crumbs(0,.1,3,.5);PO.lv+=1;HN.N=[-.04,-.02,-.2];HN.still=1.2}},
  in(dt){const t=S.t;ME.hd+=0;if(S.way==='pickets'){ME.lk=[Math.sin(S.t*7)>0?.9:-.9,.3];if(t>1.25&&!BL){sfx('pop',.7,1.05);PO.pt=[0,0];up(GR[S.n+1],.9);S.way='';ME.st='wide';next()}return}
    ME.st=t>.3&&t<1?'happy':'open';ME.lk=t<.3?[.7,.7]:null;to(ME,'hd',t<.3?.1:0,10);if(CH||BL)return;
    if(S.n===2){if(t>.75)goTower();return}
    if(ME.last>.85&&!S.used.stool&&t>.5)return back('stool');
    if(t>1.0)back(!S.used.creep?'creep':!S.used.stool?'stool':'creep')},
  back(dt){WAYS[S.way](dt)},
  tower(dt){const t=S.t;if(at(.02))steal(2);if(t<.4){if(at(.02)){sfx('crp',.7)}if(at(.12)||at(.24)){crumbs(0,.08,4,.7);hHop(1.2)}shake(.012);ME.lk=[.7,.8];ME.st='open';to(ME,'hd',.1,12);return}
    if(at(.4)){up(GR[3],1.35);PO.v=17;sfx('pop',1,.82);sfx('knk',.5,.8,.12);shake(.05);ME.cv=-2.6;ME.sq=.08;PO.pv=[-5,-5.5];henUp(.55)}
    if(ME.wr>0)ME.wr-=dt;if(BL||CH)return;ME.st='wide';ME.lk=[.4,-1];to(ME,'hd',-.26,9);if(QU&&t>.62&&!stuck()){QU=0;strike(0);return}
    // he is driven in like a nail, up to his beard: then somebody below has had enough
    if(stuck()&&!ME.y){ME.lk=t-S.dg>.75?[.1,1]:[.4,-1];if(at(S.dg+.78)){sfx('kn',.6,1.05);ME.sq=-.07;ME.cv=-1.2;crumbs(MX,.1,6,1);shake(.02);HN.N=[.06,.12,.3];HN.still=1}if(at(S.dg+1.35)){sfx('kn',1,.9);sfx('pop',.8,.7);great(1);return}}
    if(t>3.4&&(t-3.4)%2.6<dt){PO.lv+=5;sfx('crp',.4);HN.N=[.06,.1,.2];HN.still=.8}},
  great(dt){const t=S.t,G=S.gr;
    if(t<.36){const k=eo(t/.36);ME.y=lerp(G.y0,-2.0,k);ME.dig=Math.max(0,ME.dig-dt*9);ME.x=lerp(ME.x,MX+.12,k*.2);ME.P=mixP(G.P0,clipAt(clipOf(1.6),.7),ease(Math.min(1,t/.12)));ME.coil=lerp(G.c0,.6,k);ME.st='squint';ME.air=Math.min(1,t/.1);ME.lk=null;ME.hd=0}
    else if(t<.54){ME.y=-2.0-.1*Math.sin(Math.PI*(t-.36)/.18);ME.coil=lerp(.6,1,(t-.36)/.18);if(at(.4)){HN.f=-1;HN.eye=1;HN.bk=.7;sfx('henS',.7)}if(at(.47))henFly(1.24,.27,1.15,1.05)}
    else if(t<.66){const k=(t-.54)/.12;ME.coil=1-k;const C=clipOf(PO.h>.05?clamp(PO.h,0,2.2):0);if(k<.5){ME.P=clipAt(C,lerp(.7,1,Math.pow(k*2,1.3)));ME.y=lerp(-2.0,-clipOf(2.2).hop,k*2);if(at(.54))sfx('swH',1,.8)}else{const q=(k-.5)*2;PO.h=PO.to=lerp(2.2,-.4,q);PO.v=0;ME.y=-lerp(clipOf(2.2).hop,0,q);ME.P=clipAt(clipOf(.0),0)}}
    else{if(at(.66)){boom();S.hs=.13;PO.h=PO.to=-1;return}if(ME.tool){// the mallet jumps away under him, turns once and stays standing on its head where he stood
        ME.tool=0;MAL={x:-.02,y:-.24,a:.02,vx:-1.85,vy:-4.2,va:-7.5,fly:1}}
      // thrown up at the end of his own mallet, and down onto the hole
      const a=t-.68,k=clamp(a/1.02,0,1);ME.y=-(4*1.55*k*(1-k));ME.x=lerp(MX+.12,.02,ease(k));ME.air=1;ME.tool=0;ME.st='wide';ME.lk=null;ME.coil=0;ME.ko=ease(clamp((k-.55)/.4,0,1));ME.rot=-.5*Math.sin(Math.PI*k);ME.fly=1-ease(clamp((k-.6)/.35,0,1));ME.hd=-.2*(1-k);
      if(k>=1){ME.y=0;ME.rot=0;ME.air=0;ME.fly=0;ME.ko=1;ME.sq=.16;ME.vy=0;ME.cv=-2.2;sfx('stomp',.7,.85);dustAt(0,7,1.1);shake(.03);hHop(1.6);go('sit')}}},
  sit(dt){const t=S.t;if(at(.16)){breakOff();S.brk=1;CROP.forEach(q=>{q.fall=1;q.w=Math.abs(q.x)*(V.nm==='w'?.075:.15)+.05;q.vx=q.x*.12+rand(-.2,.2);q.va=rand(-2.4,2.4);q.a=0;q.on=0});sfx('brk',.8);shake(.03);dustAt(0,7,1)}if(at(.5))sfx('slid',.6);if(at(.42))S.panQ=0;to(ME,'ln',t<.85?-.3:t<3.3?.05:-.24,t<1?14:4);
    // every time the post hits a wall down there, he nods, and a crumb goes after it
    for(const b of FALL){const a=S.Tb+.2+b;if(S.T>=a&&S.T-dt<a&&t>.4){const k=1-b/5;ME.hd+=.1*k;BITS.push({k:'c',i:(Math.random()*3)|0,x:rand(-.08,.08),y:.34,vx:rand(-.15,.15),vy:0,r:1,a:0,va:rand(-9,9),g:9.5,fl:9,t:0,T:1.2});ME.sq=Math.max(ME.sq,.03*k)}}ME.y=Math.min(0,ME.y+ME.vy*dt);ME.vy+=20*dt;if(ME.y===0)ME.vy=0;
    ME.st=t<.8||t>3.3&&t<3.95?'wide':'open';ME.lk=t<.7?[.6,0]:t<3.3?[.2,1]:t<4.15?[.4,.7]:[1,-.05];to(ME,'hd',t>.7&&t<3.3?.15:t<4.1?.05:0,5);
    // the hen listens too: her head follows it down, further and further, until all of her follows
    if(t>.9&&!HN.fl){const k=clamp((t-.9)/1.9,0,1);HN.still=1;HN.N=[.02+.12*k,-.02+.42*k,-.1+.75*k];HN.TL=t>2.8&&t<3.45?1.25:.12*k;HN.eye=t>2.8&&t<3.9?1:0;if(at(2.85))hHop(1.2);if(t>3.5){HN.N=[0,0,-.1];HN.TL=0}}
    if(at(3.35)){sfx('stomp',.25,.6);S.lt=0;dustAt(0,4,.5);ME.vy=-.5;KN.mine=[]}
    if(t>3.8&&KN.mine.length&&(S.T-KN.mine[KN.mine.length-1]>.55||KN.mine.length>2)||t>5.4){if(!KN.mine.length)below(1.25);go('knock')}},
  knock(dt){const t=S.t;to(ME,'ln',KN.ans?-.02:-.24,6);ME.y+=ME.vy*dt;ME.vy+=17*dt;if(ME.y>0){ME.y=0;if(ME.vy>1.2)ME.sq=.07;ME.vy=0}
    const m=KN.mine,A=KN.ans;KN.idle+=dt;
    const rush=m.length>4&&S.T-m[m.length-1]<=.52;if(!A&&m.length&&(rush||S.T-m[m.length-1]>.52)){// the same again, in the same rhythm, and then one more. Whoever never stops knocking is answered in the middle of it, faster than he can
      const g_=[0];for(let i=1;i<m.length;i++)g_.push(g_[i-1]+(rush?.19:clamp(m[i]-m[i-1],.1,.6)));if(g_.length>9)g_.length=9;KN.ans={q:g_,t:rush?-.02:-.1,i:0,last:g_[g_.length-1]+(rush?.55:.72)};KN.mine=[];KN.ex++}
    if(A){A.t+=dt;KN.idle=0;while(A.i<A.q.length&&A.t>=A.q[A.i]){A.i++;below(1)}if(A.t>=A.last){KN.ans=null;KN.idle=0;below(1.55,1);if(S.cr>=1)return go('gone')}}
    ME.st=S.lt>.45?'wide':'open';ME.lk=S.lt>.3?[.3,1]:KN.idle>1.4&&KN.idle%4<1.6?[1,-.05]:[.2,.9];to(ME,'hd',A?.16:.02,8);HN.still=1;HN.N=A?[.1,.3,.45]:KN.idle<1.2?[0,-.03,-.2]:[.02,.0,0];HN.eye=S.lt>.55?1:0;
    // nobody knocks: then he drums with his fingers, and gets his answer too
    if(KN.idle>6.5&&!m.length){KN.auto=3;KN.idle=0}if(KN.auto&&ME.kn>.17){KN.auto--;fist(1)}},
  gone(dt){const t=S.t;if(at(.001)){sfx('brk',1);S.lt=1;breakRim();shake(.05)}
    // for a moment he hangs there. Then not
    S.hole=ease(clamp((t-.2)/.16,0,1));S.lt=1;to(ME,'x',-.13,5);if(t<.42){to(ME,'y',-.34,14);ME.st='wide';ME.lk=[1,0];ME.hd=0;ME.fly=0}else{ME.vy+=(at(.42)?0:15)*dt;if(at(.42)){ME.vy=0;ME.cv=-3.4}ME.y+=ME.vy*dt;ME.fly=ease(clamp((t-.42)/.2,0,1));ME.lk=[.2,-1];ME.st='wide'}
    HN.still=1;HN.N=t>.6?[.16,.42,.7]:[0,0,-.2];HN.eye=1;if(t>1.15)S.film=Math.min(1,(t-1.15)/.5);if(t>2.5){reset();S.film=1}}
};
/* ---- the ways it comes back, each of them once. GRD: he holds the mallet that stands on its head behind him; RA, RY how it stands there ---- */
const RA=1.43,RY=.13-.29*SZ,GRD=(()=>{const P=CARRY.slice(),a=RA-TAU;P[0]=-.12-.66*Math.cos(a);P[1]=(RY-.1)/SZ-.66*Math.sin(a);P[2]=a*180/Math.PI;return P})();
const rise=(a,b,h0,h1)=>{if(S.t>=a&&S.t<=b+.05){PO.h=PO.to=lerp(h0,h1,ease(pt(a,b)));PO.v=0}},WAYS={
  // nobody touches it: he turns his back on it, content. It creeps up behind him, stops when he looks, and goes on
  creep(dt){const t=S.t,H=GR[S.n+1];ME.rdy=0;if(at(.001)){ME.st='open';ME.sq=.05}if(t<3.05)ME.face=-1;to(ME,'x',t<3.05?MX+.02:MX,5);ME.st=t<1.35?'happy':t<2.05?'open':t<3.05?'happy':'wide';ME.lk=t>1.4&&t<2.05?[-1.5,.1]:null;to(ME,'hd',t>1.4&&t<2.05?-.05:0,9);
    rise(.55,1.35,HIN,.4);rise(2.2,2.95,.4,H);if(at(.55)||at(2.2))sfx('crp',.6);if(at(.8)||at(1.1)||at(2.4)||at(2.7))crumbs(0,.08,3,.5);if(at(2.2)){hour(S.n+1,1.4)}
    HN.still=1;HN.N=t<.6?[0,0,0]:t<1.4?[-.02,.1,.1]:t<2.2?[.0,.02,-.1]:[-.03,-.04-.05*pt(2.2,2.95),-.3*pt(2.2,2.95)];if(at(1.0)||at(2.6))hHop(.8);if(at(1.45))steal(S.n);if(t>1.6&&t<2.2){HN.N=[.07,.3,.55];HN.f=-1}
    if(at(3.05)){ME.face=1;ME.cv=-2.4;ME.sq=.08;sfx('hen',.6);PO.v=0}if(t>3.4){PO.v=0;S.way='';S.n++;go('drive')}},
  // he sits down on it for a rest, and it goes up with him
  stool(dt){const t=S.t,H=GR[S.n+1];ME.rdy=0;if(at(1.0))steal(S.n);
    // first the mallet goes down behind him, on its head
    if(t<.3){if(at(.001))S.p0=ME.P.slice();ME.P=mixP(S.p0,GRD,ease(pt(0,.27)));ME.st='happy';return}if(at(.3)){MAL={x:MX-.12*SZ,y:RY,a:RA};ME.tool=0;sfx('knk',.3,.7);dustAt(MAL.x,3,.5)}
    if(t<.86){const k=ease(pt(.36,.78));ME.x=lerp(MX,-.02,k);ME.mw=Math.sin(Math.PI*pt(.32,.82));ME.fr+=dt*Math.PI*3.2;ME.st='happy'}
    else if(t<1.08){ME.mw=0;ME.ko=ease(pt(.86,1.06));ME.y=-HIN*ME.ko*.6}else ME.ko=1;
    if(at(1.06)){ME.sq=.08;sfx('stomp',.25);dustAt(0,3,.5)}
    rise(1.55,3,HIN,H*.8);if(at(1.55)||at(2.3))sfx('crp',.6);if(at(1.55))hour(S.n+1,1.5);if(t>1.08)ME.y=-(PO.h-.04);ME.dang=ease(clamp((PO.h-.18)/.3,0,1));
    ME.st=t<2.35?'happy':'wide';ME.lk=t>2.35?[.3,1]:null;to(ME,'hd',t>2.35&&t<3.1?.14:0,9);HN.still=1;HN.N=[0,-.02-.12*pt(1.6,3),-.45*pt(1.6,3)];
    if(at(3.25)){sfx('pop',.8);PO.h=PO.to=H*.8;PO.to=H;S.way='stool!';PO.v=6;crumbs(0,.08,8,1.2);S.fl={t:0,y:ME.y};hHop(2.4)}},
  'stool!'(dt){const k=clamp((S.fl.t+=dt)/.62,0,1);ME.x=lerp(-.02,MX,k);ME.y=lerp(S.fl.y,0,k)-4*.42*k*(1-k);ME.ko=1-ease(clamp(k/.4,0,1));ME.dang=ME.ko;ME.fly=Math.sin(Math.PI*Math.min(1,k*1.1));ME.air=1;ME.st='wide';ME.lk=null;if(k>=1){ME.y=0;ME.air=0;ME.fly=0;ME.ko=0;ME.sq=.13;ME.cv=-2;ME.tool=1;ME.P=GRD.slice();MAL=null;sfx('stomp',.45);dustAt(MX,5,.8);S.way='';S.n++;ME.face=1;go('drive')}},
  // he goes on hammering: it answers every blow, always a little higher, and the hen rides on it
  answer(dt){steal(S.n);S.ans=6;S.re=.12;S.n++;hour(S.n,2.2);PO.to=HIN;go('drive')}
};
/* ---- taller than he is. A quick blow drives nobody in but himself ---- */
const tower=p=>{sfx('pst',1,1.2);sfx('knk',.35,.8,.03);PO.lv+=p?6.5:4.2;S.dg=S.t;S.hits++};
const great=self=>{S.gr={y0:ME.y,P0:ME.P.slice(),c0:ME.coil};BL=null;CH=0;QU=0;ME.tool=1;ME.dgT=0;sfx('swH',.7,.7);dustAt(MX,8,1.2);crumbs(MX,.1,self?14:5,1.4);shake(.03);go('great')};
// when the post hits a wall on its way down: the times of the recording (music-src/sfx/v3.py, 'fal')
const FALL=[.86,1.53,2.07,2.53,2.93,3.28,3.59,3.87];
const boom=()=>{S.Tb=S.T;shake(.15);FLS={t:-.03,k:2,y:0};sfx('pstB',1);sfx('stomp',.7,.6);sfx('fal',.85,1,.2);sfx('flp',.7,1,.05);ring();crumbs(0,.1,22,2.2);chips(0,-.1,8);feathers(1,-1.2,3);PO.pv=[-9,-9.5];hour(4,1.9);ME.cv=-4.2};
/* ---- the knocks ---- */
const fist=a=>{ME.kn=0;sfx('ku',a?.5:.75,rand(.96,1.05),.055);crumbs(-.46,.16,2,.4);KN.mine.push(S.T);KN.idle=0;if(!a)KN.auto=0},
  below=(k,last)=>{KN.tot++;S.cr=clamp(S.cr+(last?.11:.05),0,1.2);S.lt=1;ME.vy=-1.35*k;ME.cv=-1.5*k;sfx('kn',k>1.2?1:.72,k>1.2?.86:rand(.97,1.04));shake(.02*k);crumbs(0,.14,last?7:3,.8*k);hHop(.9*k);if(S.pan<.5&&S.panQ>=1)S.panQ=0;if(S.cr>.35)sfx('crk',.35)};
