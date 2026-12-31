/* ---- the first minute: what he does with his mallet, what the post does then, and who is down there.
   S the scene, PO the post, ME the miner, HN the hen, PL what comes up the hole. st says which part runs, t since when:
   (the first time he only wants it level with its neighbours, LEV; when it has come up again behind his back he drives it all the way in, HIN: S.lv is where it stands)
   drive (the post stands there, every touch is a blow) > in (it is in, a moment of peace) > back (it comes up again, how: S.way) > drive ... > tower (taller than he is) > great (the blow that sends it down the hole)
   > look (he kneels at the hole and listens) > knock (whoever knocks gets an answer, one more, and from nearer every time) > hush (it has gone very quiet) > bonk (the post has the last word) > cork (he sits in its place)
   > gone (pulled under, like a turnip) ---- */
const MX=-1.3,GR=[1.3,1.5,1.82,2.2],HIN=.1,LEV=.7,HX_=.92,KX=-.84,CKY=.64,BRY=2.22,
  S={st:'drive',t:0,d:0,T:0,n:0,way:'',used:{},day:0,dA:0,dB:0,dq:1,dT:1,pan:0,panQ:1,up:0,cx:0,sh:0,sa:0,sx:0,sy:0,hs:0,brk:0,film:1,touches:0,zm:1},
  CRHK={on:0,x:0,y:9,k:0,pl:0},PO={},ME={},HN={},KN={},PLE={},AP={},CAP={},FP={},BITS=[];
let FLK=null,BL=null,CH=0,FI=new Set(),FT0=0,QU=0,FLS=null,MAL=null;
const reset=()=>{Object.assign(S,{st:'drive',t:0,d:0,n:0,way:'',used:{},day:0,dA:0,dB:0,dq:1,pan:0,panQ:1,up:0,cx:0,sh:0,hs:0,brk:0,film:1,hits:0,dg:-9,fin:0,ans:0,re:0,idle:0,Tb:-99,zm:1,pit:0,lI:0,lF:9,lb:0,lf:9,tp:0,nB:0,bk:-1,slo:1,tB:-9,lv:LEV,h0:HIN});
  Object.assign(PO,{h:GR[0],to:GR[0],v:0,lean:.03,lv:0,m:.76,pk:[0,0],pv:[0,0],pt:[0,0]});
  Object.assign(ME,{x:MX,y:0,vy:0,face:1,P:CARRY.slice(),rdy:0,shk:0,fly:0,st:'open',lk:null,hd:0,cy:0,cv:0,ko:0,dang:0,lg:0,rot:0,dig:0,tool:1,mw:0,fr:0,coil:0,big:0,ln:0,sq:0,wr:0,kl:0,pk:0,ar:0,a0:0,a1:1,hi:0,kn:0,kh:0,of:0,hit:0,hT:1,dip:0,ball:-1,bu:0,nc:0,trn:null,lau:0,blk:0,brc:0,gd:0,top:0,ea:0,tp:0,lamp:0,smk:0,kn2:0,dg:undefined,dgT:0,bt:0});
  Object.assign(HN,{x:HX_,z:0,vz:0,f:-1,on:0,nk:[0,0,0],N:[0,0,0],wg:0,tl:0,TL:0,bk:0,eye:0,pk:-1,nx:1.4,fl:null,still:0,px:0,hp:null,fly:0,peer:0,ph:0,air:0,hd:0,ff:-1,fd:-1,tn:0,wt:0});Object.assign(KN,{mine:[],ans:null,r:0,idle:0,sat:-9,fr:-9,f0:-9});Object.assign(PLE,{on:0,y:9,b:9,to:9,t:9,l:0,s:1});Object.assign(AP,{st:0,x:0,y:0,vx:0,vy:0,a:0,t:0,hx:0,hh:0,kn:0});CRHK.on=0;CRHK.vy=0;CRHK.k=0;CRHK.pl=0;Object.assign(CAP,{on:0});Object.assign(FP,{on:0,t:0,h:0});
  BITS.length=DUS.length=LUM.length=0;GAP.on=0;plant();BL=null;CH=0;QU=0;FLS=null;MAL=null;FI.clear()};
const go=st=>{S.st=st;S.t=0;S.d=0},/* how deep one sees */botY=()=>SH/u-V.top+V.deep*S.pan+.1,at=x=>S.t>=x&&S.t-S.d<x,pt=(a,b)=>clamp((S.t-a)/(b-a),0,1),hour=(d,T)=>{S.dA=S.day;S.dB=d;S.dq=0;S.dT=T||.7},
  // the sun goes up with the post: k how far it has come on its way
  sunK=k=>{const n=S.n;if(!has(n)||!has(n+1))return;if(k<=0&&S.day>=n)return;S.dq=1;S.day=Math.max(S.day,n+clamp(k,0,1));if(k>=1&&S.dB<n+1){S.dB=n+1;want()}},shake=v=>{S.sh=Math.max(S.sh,v)},to=(o,k,v,r)=>{o[k]+=(v-o[k])*(1-Math.exp(-r*S.d))},low=()=>S.st==='look'||S.st==='knock'||S.st==='hush'||S.st==='bonk'||S.st==='cork'||S.st==='gone';

/* ---- his blow. For every height of the post a swing of its own: the lower face of the mallet lands flat on its head. What his arms can't reach he makes up for with a leap ---- */
const CL={},clipOf=h=>{const i=Math.round(clamp(h,0,2.5)*25);return CL[i]||(CL[i]=(h=>{const c=-(h+.02)/SZ-.31,hop=Math.max(0,-.84-c),cy=c+hop,a=lerp(1,-17,clamp((-.46-cy)/.38,0,1)),A=a*Math.PI/180;
  const C=swingOn([-MX/SZ-(.66+MLN)*Math.cos(A),cy-(.66+MLN)*Math.sin(A),a],[-.13,-.87,-116],{lean:.17,sq:.92,hip:.11,ft:.13,bl:-.1,bh:-.05});C.hop=hop*SZ;return C})(i/25))};
const mixP=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k)),STK=(()=>{const P=CARRY.slice();P[0]=-.36;P[1]=-.78;P[2]=-133;P[6]=.02;return P})();
// no two blows are wound up alike: v (-1 to 1) carries the mallet higher and steeper, or lower and further round
const windP=(C,v)=>{const P=clipAt(C,.7).slice();P[0]+=.07*v;P[1]-=.05*v;P[2]+=17*v;P[6]-=.05*v;P[7]+=.02*v;P[11]-=.05*v;return P};
// pow 0: a quick blow. Above it: a blow he has held back, 1 with everything he has
const lastB=()=>S.way==='answer'&&S.st==='drive'&&S.ans===1;
const strike=pow=>{const h=PO.to,C=clipOf(h),fin=!pow&&lastB(),far=Math.abs(ME.P[2]+116)+(ME.P[14]>.5?40:0),stuckIn=ME.dig>.05;S.nB++;ME.trn=null;ME.face=1;ME.dgT=0;ME.bt=0;
  BL={t:0,h,P0:ME.P.slice(),y0:ME.y,x0:ME.x,C,pow,v:pow?0:[-.6,.7,.1,-1,1,.35][S.nB%6],hi:!pow&&C.hop>.3,Tw:pow?.1+.07*pow:C.hop>.3?.15:far>30?.066:.045,Ts:pow?.085:.07,hop:C.hop,lift:pow?C.hop+.12+.4*pow:C.hop>.03?C.hop*.35:S.nB%3===0?.1:0,hit:0};if(fin){BL.v=1;BL.hi=false;BL.Tw=.17;BL.Ts=.08;BL.lift=C.hop+.34}
  ME.rdy=.12;CH=0;ME.vy=0;ME.sq=C.hop>.03||pow?.1:.03;
  // out of the ground like a cork, and what he leaves is a hole
  if(stuckIn){S.pit=Math.max(S.pit,ME.dig);ME.sq=-.16;crumbs(MX,.12,8,1.5);dustAt(MX,7,1);sfx('pop',.5,.8)}
  const soon=S.T-S.tB<.85;S.tB=S.T;
  // the hen hops over a single blow and sits down again. Blow after blow is more than she puts up with: she flutters off to the path and stays there until it is quiet
  if((HN.on||HN.fl&&HN.fl.top)&&soon){HN.hp=null;henFly(1.02,.27,.34,.46)}
  else if(HN.on||HN.fl&&HN.fl.top){if(HN.fl){const y=henAt()[1];HN.fl=null;HN.on=1;HN.px=0;HN.f=-1;HN.z=Math.max(0,.09-PO.h-y)}HN.hp={t:0,z0:HN.z,h:.86+.12*(S.nB%3)};HN.vz=0;HN.bk=.8;if(S.nB%2)sfx('hen',.4,1.15)}
  if(pow||fin)sfx('swH',fin?.8:.6+.4*pow,.9);else sfx('swL',.55,rand(.95,1.08))};
const blowStep=dt=>{const B=BL,T=B.Tw+B.Ts;B.t+=dt;const t=B.t;ME.coil=B.pow?B.pow*(1-ease(clamp(t/(B.Tw+B.Ts*.5),0,1))):0;ME.big=B.pow;ME.x+=(MX-ME.x)*Math.min(1,dt*20);
  if(!B.hit){if(B.hi&&t<.05){// down into his knees first
      ME.sq+=(.17-ME.sq)*Math.min(1,dt*40);ME.P=mixP(ME.P,windP(B.C,B.v),.12);ME.y=Math.min(0,ME.y+dt*6);ME.lg=0;B.y0=ME.y}
    else if(t<B.Tw){const k=B.hi?eo((t-.05)/(B.Tw-.05)):ease(t/B.Tw);if(B.hi)ME.sq=-.09*Math.sin(Math.PI*k);ME.P=mixP(B.P0,windP(B.C,B.v),k);ME.P[7]-=.06*Math.sin(Math.PI*k);ME.y=B.pow?lerp(B.y0,-B.lift,eo(k)):lerp(B.y0,-B.lift,k);ME.lg=lerp(ME.lg,B.hi?[-1,.95,-.25][S.nB%3]:-1,.4)}
    else{const k=clamp((t-B.Tw)/B.Ts,0,1),q=Math.pow(k,1.2);ME.P=mixP(windP(B.C,B.v),clipAt(B.C,.999),q);ME.P=mixP(ME.P,clipAt(B.C,lerp(.7,.999,q)),Math.min(1,.35+k));ME.y=lerp(-B.lift,-B.hop,B.pow?k:eo(k));ME.lg=lerp(ME.lg,B.hi?[.1,-.7,.6][S.nB%3]:0,.3);if(t>=T){B.hit=1;B.t=0;impact(B)}}if(ME.dig>0)ME.dig=Math.max(0,ME.dig-dt*14);return}
  // the mallet stays on the wood while that goes down, all his weight behind it; then he heaves it up again, slowly at first, and over his shoulder
  const r=t,C=r<.1?clipOf(Math.max(0,PO.h)):B.C2||(B.C2=clipOf(Math.max(0,PO.h)));
  if(r<(B.hi?.065:.1)){ME.P=clipAt(C,0).slice();ME.P[7]-=.04*Math.sin(Math.PI*r/.1);ME.y=-C.hop;ME.vy=0;ME.lg=lerp(ME.lg,.4,.3);return}
  const k=clamp((r-.1)/.36,0,1),q=k*k*(3-2*k);ME.P=mixP(clipAt(C,lerp(.05,.7,q)),windP(C,B.v*.4),q*q);{const w=Math.sin(Math.PI*k);ME.P[6]-=.1*w;ME.P[7]-=.07*Math.sin(Math.PI*Math.min(1,k*1.7));ME.P[8]+=.05*w;ME.P[11]-=.08*w;const b=Math.sin(Math.PI*clamp((k-.28)/.6,0,1));ME.P[0]+=.05*b;ME.P[1]-=.15*b}
  fall(dt,B.pow?30:B.hi?36:24);
  if(k>=1)BL=null};
// whoever is in the air comes down. After a blow on the tall post he goes into the ground like a nail, every time a little further
const land=()=>{const v=ME.vy;ME.vy=0;const d=S.st==='tower'?[0,.3,.52,.68][Math.min(3,S.hits)]:0;ME.lg=0;if(d>ME.dig){/* (he sinks as fast as he has come down) */ME.dgT=d;ME.dig+=.05;ME.sq=.14;sfx('stomp',.75,.9);dustAt(MX,8,1.1);crumbs(MX,.12,9,1.1);shake(.035)}else if(v>2){ME.sq=.11;sfx('stomp',.18+.1*v/6);if(v>4)dustAt(ME.x,3,.6)}},
  fall=(dt,G)=>{if(ME.y<0||ME.vy){ME.vy+=(G||24)*dt;ME.y=Math.min(0,ME.y+ME.vy*dt);ME.lg=lerp(ME.lg,1,.18);if(ME.y===0)land()}},
  // something gives him a start: a small jump back
  start_=v=>{if(ME.y===0&&!BL){ME.vy=-v;ME.y=-.001;ME.sq=-.06}ME.ln=-.16};
// it lands
const impact=B=>{const p=B.pow,fin=!p&&lastB(),big=p>.85||fin;S.hs=big?.09:p?.055:.03;shake(big?.075:p?.045:.02);if(S.st!=='tower'&&Math.abs(PO.h-B.h)<.6)PO.h=B.h;FLS={t:0,k:p,y:.08-B.h};
  if(S.st==='drive'||S.st==='back'){const lv=!MRN.on&&(S.n||p>.85)?HIN:LEV,d=p?lerp(.36,1.6,p*p):S.way==='answer'?.27:[.2,.36,.44][Math.min(2,S.n)],was=PO.to;PO.to=Math.max(lv,PO.to-d);PO.v=-6;PO.lean+=rand(-.02,.02);sfx(big?'pstB':'pst',big?.95:p?.8:.62,big?1:rand(.95,1.06));chips(0,.08-was,p?6:2);crumbs(0,.1,p?10:3,p?1.5:.9);dustAt(0,p?9:4,p?1.5:.8);PO.pv=[-1.2-2*p,1.1+1.8*p];hHop(1.3+1.6*p);ME.last=p;if(!S.n&&PO.to>LEV&&!MRN.on)steal();
    if(S.way==='answer'&&S.st==='drive'&&S.ans>0){S.ans--;S.re=.2;if(!S.ans){S.way='';PO.to=HIN;PO.v=-9}}
    if(PO.to<=lv+.07){PO.to=S.lv=lv;go('in')}else if(PO.to<lv+.1)PO.to=lv+.1}
  else if(S.st==='in')thud(p);
  else if(S.st==='tower')tower(p);
  if(QU){QU=0;if(BL)BL.next=1}};

/* ---- it is in. What his thumb does now decides how it comes back ---- */
const thud=p=>{// he hits what is already in: it stays there, and its two neighbours are pushed up instead
  sfx('pst',.5,.8);crumbs(0,.08,5,.8);dustAt(0,5,1);if(MRN.on)return;if(S.n>=2)return goTower();
  if(S.way==='pickets'){PO.pt=[0,0];sfx('pop',.7,1.05);up(GR[S.n+1],.9);S.way='';start_(2.6);next();return}
  if(!S.used.pickets){if(S.lv===LEV){PO.to=.42;PO.v=-5}S.way='pickets';S.used.pickets=1;S.t=0;PO.pt=[-.34,-.4];PO.pv=[-7,-8];sfx('pop',.55,1.25);sfx('knk',.4,1.2,.05);for(const x of[-.5,.52]){crumbs(x,.06,6,1);dustAt(x,4,.6)}hHop(3);ME.st='wide';ME.lk=[.2,.4]}
  else if(!S.used.answer)back('answer')};
const next=()=>{S.n++;hour(S.n,2.2);go('drive')},up=(h,k)=>{PO.to=h;PO.v=9*k;crumbs(0,.08,10*k|0,1.4*k);dustAt(0,6*k|0,1.1*k);shake(.03*k);PO.m=.76+.14*S.n;hHop(2.6*k)};
const back=w=>{S.way=w;S.used[w]=1;go('back')};
const goTower=()=>{S.n=3;go('tower');ME.rdy=0};
// a touch while it is still on its way: it is up at once, and the blow meets it
const hurry=()=>{const n=S.n+1;if(S.way.startsWith('stool')){ME.dang=ME.ko=ME.fly=ME.vy=ME.mw=0;ME.tool=1;MAL=null;ME.y=0}ME.face=1;ME.trn=null;ME.x=MX;ME.st='open';ME.lk=null;if(PO.to<GR[n])up(GR[n],.8);S.way=S.way==='answer'?'answer':'';if(S.day<n&&S.dB<n)hour(n,1.6);S.n=n;go('drive')};

/* ---- a touch ---- */
const stuck=()=>S.st==='tower'&&S.hits>2;
const down=(id,x,y)=>{if(S.st==='gal')return galDown(id,x,y);if(S.st==='home'||MRN.on&&S.st==='in'/* (the post sits: there is nothing left to strike) */)return mrTap();FI.add(id);FT0=S.T;S.touches++;const s=S.st;if(S.film>.6)return;
  if(s==='look'||s==='knock'){if(s==='knock'||S.t>.75)fist();return}
  if(s==='hush'){if(S.t>.2&&S.bk<0){S.bk=.13;ME.hit=.2;ME.hT=.2;ME.a0=ME.ar}return}
  // while he falls a touch moves things on: what one has to look at goes by faster, and whoever has seen it all before is down at once
  if(s==='fall'){fallTap();return}
  // high up in the air the whole world waits for him to let go
  if(s==='great'){if(S.gr.wait&&S.t>.2)S.gr.hd=1;return}
  if(low())return;
  if(s==='tower'&&S.t<.62)return void(QU=1);
  if(stuck()){if(S.t-S.dg>.9){out();S.gr.hd=1}else{ME.wr=.35;sfx('crp',.3,1.2)}return}
  if(s==='back')hurry();
  if(BL&&!BL.hit){QU=1;return}
  // in the air he can't leap: that one waits until his boots are on the ground
  if(s==='tower'&&ME.gd<.035){if(BL)BL.next=1;else QU=1;return}
  strike(0)};
// a finger the phone takes away strikes no blow
const drop=id=>{if(S.st==='gal')return galUp(id);FI.delete(id);if(!FI.size){CH=0;ME.rdy=.3;if(S.gr)S.gr.hd=0}};
const lift=id=>{if(S.st==='gal')return galUp(id);FI.delete(id);if(FI.size)return;if(S.st==='great'){if(S.gr.wait&&S.gr.hd)S.gr.go=1;return}if(CH>0){const k=clamp((CH-.12)/.62,0,1);CH=0;if(S.st==='tower'&&k>.55)return great();if(k>.12&&!stuck()&&(S.st==='drive'||S.st==='tower'||S.st==='in'))strike(Math.max(.2,k));else ME.rdy=.4}};

/* ---- the clock of everything ---- */
const step=dt=>{S.T+=dt;if(S.hs>0){S.hs-=dt;return}S.d=dt;S.t+=dt;if(S.st==='fall'){S.sh*=Math.exp(-dt*13);S.sa+=dt*61;S.sx=S.sh*Math.sin(S.sa);S.sy=S.sh*.8*Math.sin(S.sa*1.31+1);return fallStep(dt)}if(S.st==='gal'){S.sh*=Math.exp(-dt*13);S.sa+=dt*61;S.sx=S.sh*Math.sin(S.sa);S.sy=S.sh*.8*Math.sin(S.sa*1.31+1);return galStep(dt)}
  // while he hangs up there everything else nearly stands still
  {const w=S.st==='great'&&S.gr.wait&&S.t>=.3;S.slo+=((w?.07:1)-S.slo)*Math.min(1,dt*(w?22:40))}const ds=dt*S.slo;
  if(S.dq<1&&has(Math.floor(S.day))&&has(Math.min(4,Math.floor(S.day)+1))&&has(Math.ceil(S.dB))){S.dq=Math.min(1,S.dq+dt/S.dT);S.day=lerp(S.dA,S.dB,ease(S.dq));if(S.dq===1)want()}
  if(S.panQ<1){S.panQ=Math.min(1,S.panQ+dt/1.35);S.pan=ease(S.panQ)}
  S.sh*=Math.exp(-dt*13);S.sa+=dt*61;S.sx=S.sh*Math.sin(S.sa);S.sy=S.sh*.8*Math.sin(S.sa*1.31+1);if(FLS&&(FLS.t+=dt)>.13)FLS=null;
  // the post: it follows where it has been struck to, dips a little too far and settles; its neighbours too
  for(let i=0;i<4;i++){const h=ds/4,w=S.way==='creep'||S.way==='stool'?0:1;if(w){PO.v+=(-3400*(PO.h-PO.to)-62*PO.v)*h;PO.h+=PO.v*h}[0,1].forEach(j=>{PO.pv[j]+=(-900*(PO.pk[j]-PO.pt[j])-17*PO.pv[j])*h;PO.pk[j]+=PO.pv[j]*h});PO.lv+=(-(PO.h>1.7?2600:420)*(PO.lean-.03)-6*PO.lv)*h;PO.lean+=PO.lv*h}
  if(S.re>0&&(S.re-=dt)<=0&&S.ans>0){PO.to=Math.min(1.9,PO.to+.42);PO.v=8;hour(S.n-1+Math.min(1,(7-S.ans)/6),.3);sfx('pop',.5,1.2+.05*(6-S.ans));crumbs(0,.08,6,1);if(HN.on&&!HN.hp)hHop(1.6)}
  // it has been quiet for a moment: she comes and sits on it
  if(S.way==='answer'&&S.ans>0&&PO.h>.4&&!HN.on&&!HN.fl&&S.T-S.tB>.5)henUp();
  // his arms
  const held=FI.size>0;ME.big=0;if(ME.bt>0)ME.bt-=dt;if(ME.dgT){ME.dig=Math.min(ME.dgT,ME.dig+dt*7);if(ME.dig>=ME.dgT){S.pit=Math.max(S.pit,ME.dgT*.8);ME.dgT=0}}
  if(BL)blowStep(dt);else if(ME.tool&&S.st!=='great'&&!low()){const a=ME.rdy>0;ME.rdy-=dt;if(!a){const br=Math.sin(S.T*2.3),P=CARRY.slice();P[1]+=br*.006;P[2]+=br*1.2;P[13]=1-ME.mw;
      // he laughs from his belly: shoulders, cap and mallet go along
      if(ME.lau>.02){const h=Math.abs(Math.sin(S.T*15)),l=ME.lau;P[7]*=1+(.05*h-.025)*l;P[6]-=(.05+.03*h)*l;P[1]-=.03*h*l;P[2]-=4*h*l;P[11]-=.08*h*l}ME.P=mixP(ME.P,ME.dig>.4?mixP(P,STK,clamp((ME.dig-.4)/.36,0,1)):P,1-Math.exp(-dt*(ME.lau>.02?24:9)))}else ME.P=mixP(ME.P,windP(clipOf(PO.to),0),1-Math.exp(-dt*16))}
  to(ME,'lau',ME.st==='happy'&&ME.tool&&!BL&&!CH?1:0,7);
  if(!BL&&(S.st==='drive'||S.st==='tower'||S.st==='in'))fall(dt);
  ME.gd=ME.y===0?ME.gd+dt:0;if(BL&&BL.hit&&BL.next&&BL.t>.06&&(!BL.hi||ME.gd>.035)&&!stuck())strike(0);
  // he holds a blow back: further and further
  if(held&&!stuck()&&S.T-FT0>.24&&(!BL||BL.hit&&BL.t>.12)&&(S.st==='drive'||S.st==='tower'||S.st==='in'&&!MRN.on)&&S.film<.3){if(BL)BL=null;if(!CH)CH=.001;CH+=dt;ME.rdy=.4;S.t=S.st==='in'?Math.min(S.t,.3):S.t;const k=clamp((CH-.12)/.62,0,1);to(ME,'coil',ease(k),18);/* he presses himself down like a spring: his cap goes over his brow, the ground gives under him, crumbs jump */if(ME.y===0){ME.sq=Math.max(ME.sq,.085*ease(k));if(Math.floor(CH/.17)!==Math.floor((CH-dt)/.17)&&k>.1){crumbs(ME.x,.12,2+(k*3|0),.45+.55*k);if(k>.6)dustAt(ME.x,2,.45);sfx('crp',.12+.16*k,.9+.5*k)}}if(k>=1){ME.shk=1;PO.lv+=rand(-1.6,1.6)*(S.st==='tower'?.8:.5)}}else{if(S.st!=='great')ME.shk=0;if(!BL&&S.st!=='great')to(ME,'coil',0,14);if(!held||MRN.on&&S.st==='in')CH=0}
  {const l=low()||S.st==='great'&&S.t>.7;to(S,'cx',MRN.on&&MRN.cx!==undefined?MRN.cx:l?.5:S.st==='back'&&S.way.startsWith('stool')?.24:-.16*ME.coil,l?2.2:S.st==='back'?5:8)}to(S,'up',S.st==='tower'?.35:S.st==='great'&&S.t<.62?.8:S.st==='bonk'?S.t<1.68?1.55:.2:0,S.st==='bonk'?(S.t<1.68?13:6):S.st==='great'?7:4);
  ME.sq*=Math.exp(-dt*12);if(!low())to(ME,'ln',0,6);const Q=PARTS[S.st];if(Q)Q(dt);
  if(ME.blk>0)ME.blk-=dt;
  // his cap: it leaps when he is thrown, and lands on his head again
  if(ME.cy||ME.cv){ME.cv+=15*dt;ME.cy+=ME.cv*dt;if(ME.cy>=0&&ME.cv>0){ME.cv=ME.cv>1.2?-.22*ME.cv:0;ME.cy=0}}
  if(ME.trn){const T=ME.trn;T.t+=dt;if(T.t<T.p){const k=ease(T.t/T.p);ME.hd=T.h0*(1-k);ME.ln=T.l0*(1-k);ME.lau=0;if(ME.tool)ME.P=mixP(T.P0,CARRY,k)}else{ME.hd=ME.ln=ME.lau=0;ME.P=CARRY.slice();if(T.t>=T.T){ME.face=T.to;ME.trn=null}}}
  {const A=AP;A.wv=(A.wv||0)+(-70*(A.w||0)-2.2*(A.wv||0))*dt;A.w=(A.w||0)+A.wv*dt;if(ME.y<-.5&&ME.x<-1&&A.st<1&&S.T-(A.wt||-9)>.4){A.wt=S.T;A.wv+=3.2*(Math.sin(S.T*9)>0?1:-1)}}
  underStep(dt);henStep(ds);bitStep(ds);cropStep(ds);dusStep(ds)};

/* ---- the parts ---- */
// he turns round: his back comes past, the mallet goes over his head to the other shoulder
const turn=(f,T)=>{if(ME.face!==f&&!ME.trn){ME.trn={t:0,T:T||.24,p:.05,from:ME.face,to:f,h0:ME.hd,l0:ME.ln,P0:ME.P.slice()}}};
const PARTS={
  drive(dt){if(BL||CH)return void(S.idle=0);S.idle=(S.idle||0)+dt;ME.st=PO.h>1.25&&S.t<1.1||S.t<.4&&S.n?'wide':'open';const hi=PO.h>1.2;to(ME,'hd',hi?-.12:0,8);ME.lk=hi?[.5,-.9]:S.idle>1&&S.idle%5<3?[.6,.3]:null;
    // (in the morning after he does it himself, if nobody else does: he knows by now how it goes)
    if(MRN.on&&S.idle>2.6&&S.film<.3)return strike(0);
    // he waits and never strikes by himself; the post does: a finger higher, and he looks at it sideways
    if(!MRN.on/* (nobody is down there any more) */&&!S.way&&S.idle>3.2&&(S.fin||0)<3&&PO.to<GR[S.n]+.16){S.idle=.6;S.fin=(S.fin||0)+1;PO.to+=.055;sfx('crp',.45);crumbs(0,.1,3,.5);PO.lv+=1;HN.N=[-.04,-.02,-.2];HN.still=1.2}},
  in(dt){const t=S.t;if(S.way==='pickets'){// he looks from one to the other and doesn't believe it
      ME.st='wide';const l=t<.66;to(ME,'kn2',0,30);if(at(.09)&&!BL&&!CH){start_(1.7);ME.cy=-.05;ME.cv=-1.4}ME.lk=l?[.75,-.95]:[1,-.55];to(ME,'hd',l?-.3:-.06,14);ME.ln=l?-.2:.17;HN.f=-1;HN.eye=1;HN.still=1;HN.N=[-.05,-.12,-.4];if(t>1.25&&!BL){sfx('pop',.7,1.05);PO.pt=[0,0];up(GR[S.n+1],.9);S.way='';start_(2.6);next()}return}
    // level with its neighbours: he bends down, shuts an eye and looks along their tops. That will do. He nods and turns to nicer things
    if(S.lv===LEV){const s=ease(pt(.3,.5))*(1-ease(pt(1.12,1.3)));ME.st=t<.3?'open':t<1.12?'squint':t<1.62?'happy':'open';ME.lk=t<.3?[.7,.5]:t<1.12?[1,.1]:null;ME.ln=.26*s;ME.kn2=s;to(ME,'hd',t>1.24&&t<1.38||t>1.5&&t<1.6?.2:t<.3?.08:.05*s,16);HN.still=1;if(t>.35&&t<1.1)HN.N=[.05,.05,.12];if(CH||BL)return;if(t>1.72){if(MRN.on){go('home');mrGo('n')}else back('creep')}return}
    ME.st=t>.35&&t<1.1?'happy':'open';ME.lk=t<.35?[.7,.7]:null;to(ME,'hd',t<.35?.1:0,10);if(CH||BL)return;
    if(S.n===2){if(t>.75)goTower();return}
    if(ME.last>.85&&!S.used.stool&&t>.5)return back('stool');
    if(t>1.0)back(!S.used.creep?'creep':!S.used.stool?'stool':'creep')},
  home(dt){mrStep(dt)},
  back(dt){WAYS[S.way](dt)},
  tower(dt){const t=S.t;if(t<.4){if(at(.02)){sfx('crp',.7)}if(at(.12)||at(.24)){crumbs(0,.08,4,.7);hHop(1.2)}shake(.012);ME.lk=[.7,.8];ME.st='open';to(ME,'hd',.1,12);return}
    if(at(.4)){up(GR[3],1.35);PO.v=17;sfx('pop',1,.82);sfx('knk',.5,.8,.12);shake(.05);ME.cv=-2.8;start_(3.2);PO.pv=[-5,-5.5];henUp(.55)}
    if(ME.wr>0)ME.wr-=dt;if(BL||CH)return;ME.st='wide';ME.lk=[.4,-1];to(ME,'hd',-.26,9);if(QU&&t>.62&&ME.gd>.035&&!stuck()){QU=0;strike(0);return}
    // he is driven in like a nail, up to his beard: then somebody below has had enough
    // (three times he tries to get out by himself, and each time he sinks back; the hen looks on, and the afternoon goes by. He is sitting in the very hole they need down there: three knocks from below, each lifts him by a hand's breadth, the fourth throws him out, and a touch calls it at once)
    if(stuck()&&!ME.y){const w=t-S.dg,K=2.12,tg=x=>w>x&&w<x+.42?Math.sin(Math.PI*Math.min(1,(w-x)/.42)**.7):0,z=Math.max(tg(.5),tg(1.02),tg(1.54));
      if(w<K){ME.lk=z>.05?null:w<.5?[.4,-1]:[-.5,.6];ME.st=w<.5?'wide':z>.05?'squint':w>1.96?'blink':'open';to(ME,'hd',w<.5?-.26:z>.05?-.12:.1,w<.5?9:14);ME.shk=z>.35;if(ME.dw===undefined&&!ME.dgT)ME.dw=ME.dig;if(ME.dw!==undefined)ME.dig=ME.dw-.085*z;HN.N=[.05*z,.02+.06*z,.24+.2*z];HN.f=-1;HN.still=1;[.5,1.02,1.54].forEach((x,i)=>{if(at(S.dg+x)){sfx('crp',.45,.8+.06*i);sfx('stR',.3,.8);crumbs(MX,.1,4,.7);dustAt(MX,2,.5)}if(at(S.dg+x+.4)){sfx('thud',.22,.9);ME.sq=.07}});if(at(S.dg+1.98))for(let i=0;i<2;i++)puff(ME.x+.52+.05*i,-.04,.5+.25*i,-.12,.055+.03*i,.5,.05*i)}
      else{ME.shk=0;if(ME.dw!==undefined){ME.dig=ME.dw;ME.dw=undefined}ME.st='wide';ME.lk=[.1,1];to(ME,'hd',.16,18)}
      [K,K+.46,K+.92].forEach((q,i)=>{if(at(S.dg+q)){sfx('kn',.6+.12*i,1.05-.04*i);ME.dg=ME.dig-.17;ME.sq=-.12;ME.cv=-1.6-.35*i;crumbs(MX,.1,7+2*i,1.1+.2*i);dustAt(MX,3+i,.7);shake(.022+.007*i);PO.pv=[-1.5,-1.7];hHop(1.1);HN.N=[.06,.12,.3];HN.still=1}});if(ME.dg!==undefined&&w>K-.05)ME.dig+=(ME.dg-ME.dig)*Math.min(1,dt*30);/* then a pause, as if somebody took a run-up */if(at(S.dg+K+1.72)){out();return}}
    if(t>3.4&&(t-3.4)%2.6<dt){PO.lv+=5;sfx('crp',.4);HN.N=[.06,.1,.2];HN.still=.8}},
  great(dt){const t=S.t,G=S.gr,C=clipOf(1.6),W=windP(C,.3);
    // what threw him out: a plug of earth, under his boots for as long as he goes up
    if(G.plug){const p=G.plug;if(t<.2){p.x=ME.x+.02;p.y=.34+ME.y}else{if(!p.vy)p.vy=-3.2;p.vy+=15*dt;p.y+=p.vy*dt;p.x-=.35*dt;p.a-=2.6*dt;if(p.vy>0&&p.y>.06){G.plug=null;crumbs(p.x,.1,9,1.2);dustAt(p.x,5,.9);sfx('stomp',.35,1.15);shake(.015)}}}
    if(t<.3){const k=eo(t/.3);ME.y=lerp(G.y0,-2.05,k);ME.dig=Math.max(0,ME.dig-dt*11);ME.x=lerp(ME.x,MX+.1,k*.2);ME.P=mixP(G.P0,W,ease(Math.min(1,t/.14)));ME.coil=lerp(G.c0,.7,k);ME.st='squint';ME.lk=null;ME.hd=0;ME.lg=lerp(-1,0,k)}
    else if(t<.5){ME.y=-2.05-.07*Math.sin(Math.PI*Math.min(1,(t-.3)/.2));ME.P=W;ME.coil=lerp(.7,1,(t-.3)/.2);ME.lg=0;
      // the hen has seen enough: she is off the post before he comes down on it, and hangs in the air like everything else for as long as he does
      if(at(.3)){henFly(1.24,.27,1.3,.95);HN.fl.q=1;HN.eye=1;HN.bk=.8;sfx('henS',.7)}
      // thrown out of the ground he hangs up there, wound up as far as he goes, until a finger lets him
      if(G.wait&&t>=.4&&!G.go){S.t=.4;G.w=(G.w||0)+dt;ME.shk=1;ME.y+=.06*G.w;if(G.w>(G.hd?2.6:1.7))G.go=1;return}if(at(.42))ME.shk=0}
    else if(t<.565){const k=(t-.5)/.065;ME.shk=0;ME.coil=1-k;ME.P=mixP(W,clipAt(clipOf(2.2),.999),Math.pow(k,1.2));ME.y=lerp(-2.05,-clipOf(2.2).hop,k);if(at(.5)){sfx('swH',1,.8);if(!AP.st){AP.wt=S.T+9;AP.wv=11;sfx('crp',.45,1.5);for(let i=0;i<5;i++)BITS.push({k:'f',i:3+i%2,x:-1.7+rand(-.35,.3),y:-2.85+rand(-.2,.15),vx:rand(-.2,.7),vy:-rand(.1,.7),r:1,a:rand(0,6),va:rand(-3,3),g:1.9,fl:rand(.14,.3),t:0,T:rand(1.8,2.6),ph:rand(0,6)})}}}
    else if(t<.68){// the post and the mallet go down together, and he behind them
      const q=(t-.565)/.115,h=lerp(2.2,-.02,q*(.55+.45*q));if(at(.565)){S.hs=.06;shake(.06);sfx('pst',1,.8);FLS={t:0,k:1,y:.08-2.2};chips(0,-2.1,4)}PO.h=PO.to=h;PO.v=0;ME.P=clipAt(clipOf(Math.max(0,h)),0);ME.y=-clipOf(Math.max(0,h)).hop;ME.lg=-.6;if(Math.random()<.5)crumbs(0,.1,2,1.3)}
    else{if(at(.68)){boom();S.hs=.08;return}if(ME.tool){// the mallet jumps away under him, turns once and stays standing on its head
        ME.tool=0;MAL={x:-.02,y:-.24,a:.02,vx:-2.9,vy:-4.3,va:-7.5,fly:1}}
      // thrown up at the end of his own mallet, and down on hands and knees beside the hole
      const a=t-.7,k=clamp(a/1.0,0,1);ME.y=-(4*1.5*k*(1-k));ME.x=lerp(MX+.12,KX,ease(k));ME.st='wide';ME.lk=k>.45?[.45,1]:[.4,-.3];ME.coil=0;ME.rot=k<.4?-.62*Math.sin(Math.PI*k/.8):lerp(-.62,.3,ease((k-.4)/.5));ME.fly=1-ease(clamp((k-.88)/.12,0,1));ME.hd=lerp(-.25,.18,k);ME.lg=clamp(1.5*Math.sin(a*15),-1,1);ME.kl=.75*ease(clamp((k-.87)/.13,0,1));ME.pk=0;if(k>.5)ME.cy=-.16*ease(clamp((k-.5)/.3,0,1));
      if(k>=1){ME.y=0;ME.rot=0;ME.fly=0;ME.sq=.2;ME.vy=0;ME.cv=1.5;sfx('stomp',.7,.85);dustAt(KX,8,1.1);shake(.03);hHop(1.6);go('look')}}},
  look(dt){const t=S.t;bounce(dt);to(ME,'kl',1.001,24);if(ME.kl>.995)ME.kl=1;if(at(.22))henFly(.6,.25,.3,.4);
    // every time the post hits a wall down there he flinches, and a crumb goes after it. The hen listens too
    for(const b of FALL){const a=S.Tb+.2+b;if(S.T>=a&&S.T-dt<a){const k=1-b/5;ME.hd+=.16*k;ME.vy=-.55*k;HN.nk[1]+=.06*k;inHole(1);shake(.012*k)}}
    const q=t<.45?0:t<3.1?.35+.25*pt(.45,2.8):.6+.3*pt(3.1,4.2);to(ME,'pk',q,6);ME.st=t<.4||t>4.2?'wide':'open';ME.lk=t<.4?[.6,0]:[.35,1];to(ME,'hd',t>1.15&&t<1.55?-.5:t>.45?.1:-.35,t<.5?16:9);if(t>1.15&&t<1.55)ME.lk=[1,0];
    // it is dark in there. He sits up and knocks on his lamp: once, twice, and there is light. He bends down with it, it flickers, and it is out
    if(!KN.mine.length){const T0=1.7,b=t-T0,up=ease(clamp(b/.2,0,1))*(1-ease(clamp((b-.86)/.24,0,1)));ME.tp=ease(clamp(b/.2,0,1))*(1-ease(clamp((b-.72)/.16,0,1)));to(ME,'hi',b>0&&b<.84?.95:0,b<.84?15:11);
      if(b>0&&b<1.75){ME.pk*=1-.8*up;ME.st=b<.62?'squint':b<.86?'happy':b<1.42?'open':'wide';ME.lk=b<.86?[1,-.9]:b<1.42?[.35,1]:[.8,-1];to(ME,'hd',b<.84?.2:b<1.42?.12:-.02,16)}
      {const k2=ease(clamp((b-1.72)/.14,0,1))*(1-ease(clamp((b-2.12)/.16,0,1)));if(k2>0){ME.tp=k2;ME.pk*=1-.7*k2;to(ME,'hi',.95,15);ME.st='squint';ME.lk=[1,-.9];to(ME,'hd',.2,16)}}
      for(const q of[.3,.56,1.9,2.02])if(at(T0+q)){sfx('tock',.45,q>1?1.3:1.5);ME.tq=S.T;ME.cy=-.03;ME.cv=1.2}
      const f=b-.58;ME.lamp=f<=0||f>1.08?0:f<.05?.7:f<.09?.1:f<.5?1:f<.6?.12:f<.74?.95:f<.86?.08:f<.98?.7:.7*(1.08-f)/.1;if(at(T0+1.08)||at(T0+1.32)||at(T0+1.62))sfx('tock',.13,2.1);if(b>1.62&&b<2.7&&LMP.x!==undefined)ME.smk=Math.sin(Math.PI*clamp((b-1.62)/1.08,0,1));else ME.smk=0}else{ME.tp=0;ME.lamp=0;ME.smk=0}
    if(t>.7&&!HN.fl){HN.peer=lerp(.55,1,pt(.7,3.6));HN.eye=t>4.2?1:0}to(S,'zm',t>2.9?1.075:1,1.6);
    // somebody down there goes for a lamp
    if(at(3.95)){S.lb=.4;S.lf=5.3;sfx('knk',.1,.55)}
    if(at(4.55)){PLE.on=1;PLE.b=PLE.to=5.6;knockUp(4.35,1.15)}
    if(at(4.62))go('knock');
    if(KN.mine.length&&(S.T-KN.mine[KN.mine.length-1]>.52||KN.mine.length>3)){PLE.on=1;PLE.b=PLE.to=5.6;S.lb=.4;S.lf=5;go('knock')}
    if(S.T-KN.sat<.7)act_(dt)},
  knock(dt){const t=S.t,m=KN.mine,A=KN.ans;bounce(dt);KN.idle+=dt;to(S,'zm',1.05,1.5);{const f=S.T-KN.f0,q=f<1.05&&KN.r===0;HN.peer=q?f<.07?.8:.02:A?1:.8;HN.eye=q||S.lI>.6?1:0}
    const rush=m.length>4&&S.T-m[m.length-1]<=.5,nag=!m.length&&KN.idle>(KN.r?2.6:2.9);
    // the same again, in the same rhythm, and then one more, and from nearer. Whoever never stops knocking is answered in the middle of it; whoever doesn't knock at all is knocked at
    if(!A&&(nag||m.length&&(rush||S.T-m[m.length-1]>.5))){const q=[0];for(let i=1;i<Math.min(8,m.length);i++)q.push(q[i-1]+(rush?.18:clamp(m[i]-m[i-1],.12,.55)));q.push(q[q.length-1]+(rush?.42:.62));KN.ans={q,t:KN.r?-.2:-.36,i:0,a:PLE.to,b:[2.5,.92][Math.min(1,KN.r)]};KN.mine=[]}
    if(A){A.t+=dt;KN.idle=0;if(A.t<0)runUp(A.t,KN.r?.2:.36,dt);while(A.i<A.q.length&&A.t>=A.q[A.i]){A.i++;const e=A.i===A.q.length;knockUp(lerp(A.a,A.b,A.i/A.q.length),e?1.5:1,e)}if(A.t>A.q[A.q.length-1]+.4){KN.ans=null;KN.idle=0;KN.r++;if(KN.r>1)return go('hush')}}
    act_(dt)},
  // the post stands right under his nose, and nothing happens
  hush(dt){const t=S.t,cu=AP.st===5?clamp((.05-AP.y)/.9,0,1):0;bounce(dt);to(S,'zm',1.13,1.4);PLE.to=.74;if(at(.02)){ME.vy=-2;ME.sq=-.05;HN.eye=1;hHop(1.6)}ME.st=t<.5||t>1.5?'wide':'open';const l=t>1.05&&t<1.5;ME.lk=cu>.1?[.5,-1]:l?[1,0]:[.3,1];to(ME,'hd',cu>.1?-.95*cu:l?-.5:t<.3?-.34:.14,cu>.1?18:t<.3?22:10);to(ME,'pk',cu>.1?.1:l?.8:t<.34?.15:1,cu>.1?9:t<.34?16:5);HN.peer=AP.hh>0?-.45:cu>.1?-.7*cu:t<.3?.2:1;HN.eye=cu>.1||AP.hh>0?1:0;if(at(.5))inHole(1);
    // and up it comes, faster and faster, the last bit too quick for him
    {const q=Math.min(S.bk>=0?S.bk:9,2.1-t);if(q<.06)PLE.b=PLE.to=lerp(.74,-.3,(1-q/.06)**2)}
    if(S.bk>=0)S.bk-=dt;if(S.bk>=0&&S.bk<=dt||t>2.1){S.bk=-1;go('bonk');bonk()}},
  bonk(dt){const t=S.t,T=2.36,TF=.46,YP=-2.62;to(S,'zm',1,5);
    // up it comes with him on top of it, bent over it like a coat over a rail. At the end of its way it stops with a jerk, and he doesn't
    if(t<TF){const k=clamp(t/.36,0,1),y=lerp(-.36,YP,1-(1-k)**2.2);PLE.b=PLE.to=PLE.y=y;PLE.f=1;const m=ease(clamp((t-.02)/.12,0,1));ME.top=m;ME.kl=1-m;ME.pk=0;ME.x=lerp(KX+.06,-.06,m);ME.y=lerp(0,y+.44,m);ME.rot=lerp(0,1.12,m);ME.fly=0;ME.st=t<.1?'ko':'wide';ME.lk=[.5,.5];ME.hd=lerp(-.62,-.5,m);ME.ball=-1;ME.lg=0}
    else{const a=t-TF,D=T-TF,y0=YP+.44;if(at(TF)){S.hs=.05;shake(.05);sfx('knk',1,.8);sfx('swH',.6,.75);crumbs(0,.12,6,1.2);chips(0,YP,3)}ME.top=0;ME.kl=0;ME.y=y0+(-y0-6*D*D)/D*a+6*a*a;ME.x=lerp(-.06,0,clamp(a/.3,0,1));ME.lk=null;ME.fly=ease(clamp(a/.1,0,1));ME.lg=-1;
      if(t<1.2){ME.st='ko';ME.hd=0;ME.rot=0;ME.ball=lerp(.5,.03,clamp(a/.34,0,1))}
      else{ME.st='wide';ME.hd=.12;ME.rot=0;ME.ball=-1;ME.lk=[.4,1];ME.bu=.3;ME.cy=-.26;ME.cv=0}
      if(at(TF+.04)){PLE.to=-6.56;PLE.f=8.5}}
    if(t>.5&&t<.72)shake(.01);if(at(1.0)){sfx('crp',.5,1.3);shake(.02);PLE.q=.05}
    // pulled in again, hand over hand
    [[1.12,-4.75],[1.34,-2.75],[1.56,-.75]].forEach(([x,y],i)=>{if(at(x)){PLE.to=y;PLE.f=17;sfx('swL',.3,.72+.05*i);sfx('crp',.55,1+.1*i);crumbs(.05,.1,3,.7);PLE.s=-PLE.s;PLE.q=.05;shake(.012)}if(t>=x&&t<x+.3)PLE.f=lerp(7,18,clamp((t-x)/.05,0,1))});if(at(1.76)){PLE.vd=5;sfx('slid',.25,1.5)}if(t>1.76){/* (faster and faster) */PLE.vd+=34*dt;PLE.b+=PLE.vd*dt;PLE.to=PLE.b}
    HN.eye=t<1.0||t>2.0?1:0;HN.peer=t<.34?0:t<1.1?-.6:t<1.86?lerp(-.3,.75,pt(1.1,1.64)):t<2.0?.85:-.7;if(at(2.14)){hHop(1.8);sfx('hen',.5,1.2)}
    if(at(1.96))sfx('swH',.6,.75);S.lb=t<1.74?1:.85;
    if(t>=T){const y=Math.max(0,ME.y);go('cork');ME.y=S.y0=y;ME.bu=0;ME.ball=-1;ME.cy=0}},
  // now he sits in the ground where the post was
  cork(dt){const t=S.t;PLE.on=0;ME.x=0;if(at(.05)){ME.sq=.2;ME.cv=-1.6;sfx('stomp',.8,.8);sfx('pop',.7,.6);dustAt(-.1,7,1);crumbs(0,.1,10,1.2);shake(.06);hHop(2.4);pebHop(1.6)}ME.kick=t>.35?1:0;S.lb=.9;S.lf=.6;ME.fly=t<.2?1-t/.2:0;HN.peer=t<.4?0:t<1.2?.35:0;HN.eye=t<.5||t>1.3?1:0;
    ME.st=t<.4?'wide':t<.5||t>.62&&t<.7?'blink':t<1.3?'open':'wide';ME.lk=t<.4?[.6,.1]:t<1?[.35,.9]:t<1.72?[1,.25]:[.6,-.6];to(ME,'hd',t>1.7?-.34:t>.7&&t<1?.12:t>1?.03:0,t>1.7?30:12);
    // a quiver, two tugs. One has seen that before
    if(at(1.3))sfx('crp',.5,1.2);ME.x=t>1.3&&t<1.72?.018*Math.sin(t*62):0;
    if(at(1.72)||at(2.14)){sfx('pst',.6,.75);sfx('crp',.4);crumbs(0,.12,6,.9);dustAt(0,4,.6);shake(.02);hHop(1.6)}
    ME.y=t<.05?lerp(S.y0,CKY,t/.05):t<1.72?CKY:t<2.14?CKY+.22*eo(clamp((t-1.72)/.07,0,1))-.05*ease(clamp((t-1.8)/.2,0,1)):CKY+.17+.26*eo(clamp((t-2.14)/.07,0,1))-.05*ease(clamp((t-2.22)/.2,0,1));
    // somebody has the umbrella now: its crook comes up, feels for his boot, and has it. Then he pulls
    {const pl=t>1.72&&t<2.14?1-pt(1.8,2.05):t>2.14?1-.5*pt(2.22,2.5):0;CRHK.pl=pl;const X=HKF[0]*SZ+.065,Y=.1+ME.y+(HKF[1]+.05*pl)*SZ-.135;if(t>.62){const YB=Math.max(3.2,botY()+.25);if(!CRHK.on){CRHK.on=1;CRHK.y=YB}const a=ease(pt(.62,1.04)),b=ease(pt(1.1,1.26)),c=ease(pt(1.26,1.36));CRHK.k=ease(pt(1.02,1.2));CRHK.x=lerp(-.02+.05*Math.sin(t*9),X,b);CRHK.y=t<1.04?lerp(YB,Y+.1,a):lerp(Y+.1-.12*b,Y,c)-(t<1.26?.02*b:0);if(at(1.04))sfx('tock',.2,1.3);if(at(1.32))sfx('tock',.3,1)}}
    if(t>2.6)go('gone')},
  gone(dt){const t=S.t,T1=.22,T2=1.44;if(at(.001)){sfx('pop',1,.62);sfx('swH',.5,.7);crumbs(0,.12,12,1.4);dustAt(0,7,1);shake(.04);ME.y0=ME.y;ME.h0=ME.hd;ME.bu=0;S.hat=1}
    ME.kick=0;if(CRHK.on){if(t<T1){CRHK.pl=1;CRHK.x=HKF[0]*SZ+.065;CRHK.y=.1+ME.y+(HKF[1]+.05)*SZ-.135}else{CRHK.k=0;CRHK.vy=(CRHK.vy||0)+9*dt;CRHK.y+=CRHK.vy*dt;if(at(T1)){CRHK.vy=1.5;sfx('tock',.25,.9)}if(CRHK.y>7)CRHK.on=0}}
    if(t<T1){const k=t/T1;ME.y=lerp(ME.y0,BRY,k*k*.55+k*.45);ME.fly=k;ME.sq=-.2*k;ME.brc=0;ME.kick=1;ME.st='wide';ME.lk=[.4,-.6];ME.hd=lerp(ME.h0,-.2,k);ME.bu=.25*k}
    // he takes his cap along as far as the rim, there it stays
    if(S.hat&&(ME.y>1.24||t>=T1)){S.hat=0;ME.nc=1;CAP.on=2;CAP.x=0;CAP.y=.02;CAP.a=0;CAP.s=1}
    if(t<T1);else if(t<T2){// hands and boots against the walls. He looks up to where he has just been
      if(at(T1)){ME.sq=.17;sfx('stomp',.6,.8);sfx('knk',.4,.8);shake(.03);for(const s of[-1,1])for(let i=0;i<4;i++)BITS.push({k:'c',i:1+i,x:wallX(s,BRY-.7)-s*.05,y:BRY-.75*(i%2),vx:-s*rand(.2,1),vy:-rand(.1,1),r:1,a:rand(0,6),va:rand(-9,9),g:12,fl:99,t:0,T:1.4})}
      const u1=ease(clamp((t-.74)/.07,0,1)),u2=ease(clamp((t-1.08)/.07,0,1));ME.brc=Math.min(1,(t-T1)/.07);ME.x=BRC.x*ME.brc;ME.shk=t>.62?1:0;ME.fly=0;ME.y=BRY+.07*u1+.09*u2;if(Math.floor(t/.07)!==Math.floor((t-dt)/.07)){const s=(t/.07|0)%3?1:-1;BITS.push({k:'c',i:(t*20|0)%6,x:wallX(s,ME.y-(s<0?.75:0))-s*.05,y:s<0?ME.y-.72:ME.y+rand(-.05,.3),vx:-s*rand(.05,.5),vy:rand(0,.4),r:1,a:0,va:rand(-7,7),g:12,fl:99,t:0,T:1.4})}if(at(.74)||at(1.08)){sfx('crp',.5,1.2);ME.sq=.06;for(const s of[-1,1])BITS.push({k:'c',i:3,x:wallX(s,ME.y-.1)-s*.05,y:ME.y-.1,vx:-s*.4,vy:-.2,r:1,a:0,va:7,g:12,fl:99,t:0,T:1.4})}
      const dn=t>.8&&t<1.06;ME.st=t>.58&&t<.66?'blink':dn||t<.42||t>1.2?'wide':'open';ME.lk=dn?[.3,1]:[.45,-1];to(ME,'hd',dn?.16:-.4,14);to(ME,'bu',.0,9)}
    else{ME.shk=0;ME.x*=Math.exp(-dt*9);if(at(T2)){ME.vy=.3;sfx('swH',.4,.7);sfx('crp',.6,1.1)}ME.brc=Math.max(0,ME.brc-dt*14);ME.vy+=12*dt;ME.y+=ME.vy*dt;ME.fly=1-ME.brc;ME.kick=1;ME.st='wide';ME.lk=[.45,-1];to(ME,'hd',-.3,9);to(ME,'bu',.32,6);if(!ME.nc)ME.cy=-.2*(1-ME.brc)-.03}
    // his cap lies on the hole like a lid. The hen comes and has a look at it, and pecks it: that was one too many
    HN.still=1;if(t>.42)to(HN,'x',.7,5);if(at(.46)||at(.74))hHop(1.0);HN.peer=t<.35?0:t<1.13?.42*ease(pt(.35,.7)):t<1.23?.62:t<1.62?0:1;HN.eye=t<.4||t>1.23&&t<1.7?1:0;if(at(1.12))sfx('knk',.16,1.7);
    if(at(1.22)){CAP.on=3;CAP.vy=6.5;sfx('pop',.75,1.15);crumbs(0,.12,4,.6);hHop(2.4)}
    if(CAP.on===3&&CAP.y>.1+ME.y-1.28*SZ){CAP.on=0;ME.nc=0;ME.cy=-.05;ME.cv=0;ME.sq=.12;ME.hd+=.42;ME.st='blink';sfx('stomp',.16,1.7)}
    // down he goes, quicker than a cap can fall: it comes after him, and in the fall it finds him again (6_title.js)
    if(t>T2+.1&&!ME.nc&&!CAP.on){ME.nc=1;CAP.on=4;CAP.x=ME.x;CAP.y=.1+ME.y-1.28*SZ+ME.cy*SZ;CAP.vy=.5;CAP.a=0;CAP.va=2.1;sfx('swL',.25,1.5)}
    // whoever has the umbrella takes the light along with it
    S.lf=t<T1?.6:S.lF=Math.min(9,Math.max(S.lF,CRHK.on?CRHK.y-2:S.lF+5*dt));if(at(.4)){sfx('knk',.26,.62);sfx('tock',.2,.7,.09);sfx('knk',.14,.5,.2)}if(at(1.3))S.lb=0;
    S.tp+=((t>1.24?1-.35*HN.peer:0)-S.tp)*(1-Math.exp(-dt*9));if(t>2.8)S.film=Math.min(1,(t-2.8)/.5);if(t>3.4&&titleOk())fallGo();else if(t>7){reset();S.film=1}}
};
/* ---- the ways it comes back, each of them once. GRD: he holds the mallet that stands on its head behind him; RA, RY how it stands there ---- */
const RA=1.43,RY=.13-.29*SZ,GRD=(()=>{const P=CARRY.slice(),a=RA-TAU;P[0]=-.12-(.66+MLN)*Math.cos(a);P[1]=(RY-.1)/SZ-(.66+MLN)*Math.sin(a);P[2]=a*180/Math.PI;return P})();
const rise=(a,b,h0,h1)=>{if(S.t>=a&&S.t<=b+.05){PO.h=PO.to=lerp(h0,h1,ease(pt(a,b)));PO.v=0}},WAYS={
  // nobody touches it: he turns his back on it, content. It creeps up behind him, stops when he looks, and goes on
  creep(dt){const t=S.t,H=GR[S.n+1];ME.rdy=0;if(at(.001)){ME.st='open';turn(-1,.26)}to(ME,'x',t<3.05?MX+.02:MX,5);if(at(.001))S.h0=S.lv;const h0=S.h0,h1=h0+.3;/* up there hangs an apple */ME.st=t<.95?'open':t<1.35?'happy':t<2.05?'open':t<2.5?'open':t<3.05?'happy':'wide';ME.lk=t>1.4&&t<2.05?[-1.5,.1]:t<3.05?[.45,-1]:null;to(ME,'hd',t>1.4&&t<2.05?-.05:t<3.05?-.3:0,9);
    rise(.55,1.35,h0,h1);rise(2.2,2.95,h1,H);sunK((PO.h-h0)/(H-h0));if(at(.55)||at(2.2))sfx('crp',.6);if(at(.8)||at(1.1)||at(2.4)||at(2.7))crumbs(0,.08,3,.5);
    HN.still=1;HN.N=t<.6?[0,0,0]:t<1.4?[-.02,.1,.1]:t<2.2?[.0,.02,-.1]:[-.03,-.04-.05*pt(2.2,2.95),-.3*pt(2.2,2.95)];if(at(1.0)||at(2.6))hHop(.8);if(t>1.6&&t<2.2){HN.N=[.07,.3,.55];HN.f=-1}
    if(at(3.05)){turn(1,.2);sfx('hen',.6);PO.v=0}if(at(3.26))start_(2.4);if(t>3.45){PO.v=0;S.way='';S.n++;if(S.day<S.n)hour(S.n);go('drive')}},
  // he sits down on it for a rest, and it goes up with him
  stool(dt){const t=S.t,H=GR[S.n+1];ME.rdy=0;
    // first the mallet goes down behind him, on its head
    if(t<.3){if(at(.001))S.p0=ME.P.slice();ME.bt=.1;ME.P=mixP(S.p0,GRD,ease(pt(0,.27)));ME.st='happy';return}if(at(.3)){MAL={x:MX-.12*SZ,y:RY,a:RA};ME.tool=0;sfx('knk',.3,.7);dustAt(MAL.x,3,.5)}
    if(at(.5))henFly(1.2,.27,.3,.36);
    if(t<.86){const k=ease(pt(.36,.78));ME.x=lerp(MX,-.02,k);ME.mw=Math.sin(Math.PI*pt(.32,.82));ME.fr+=dt*Math.PI*3.2;ME.st='happy'}
    else if(t<1.08){ME.mw=0;ME.ko=ease(pt(.86,1.06));ME.dang=.8*ME.ko;ME.y=-HIN*ME.ko*.6}else ME.ko=1;
    if(at(1.06)){ME.sq=.08;sfx('stomp',.25);dustAt(0,3,.5)}
    rise(1.55,3,HIN,H*.8);if(at(1.55)||at(2.3))sfx('crp',.6);sunK((PO.h-HIN)/(H*.8-HIN));if(t>1.08){ME.y=-(PO.h-.04);ME.dang=lerp(.8,1,ease(clamp((PO.h-.18)/.3,0,1)))}
    ME.st=t<2.35?'happy':'wide';ME.lk=t>2.35?[.3,1]:null;to(ME,'hd',t>2.35&&t<3.1?.14:0,9);HN.still=1;HN.N=[0,-.02-.12*pt(1.6,3),-.45*pt(1.6,3)];
    if(at(3.25)){sfx('pop',.8);PO.h=PO.to=H*.8;PO.to=H;S.way='stool!';PO.v=6;crumbs(0,.08,8,1.2);S.fl={t:0,y:ME.y};henFly(HX_,.27,.5,.55)}},
  'stool!'(dt){const k=clamp((S.fl.t+=dt)/.62,0,1);ME.x=lerp(-.02,MX,k);ME.y=lerp(S.fl.y,0,k)-4*.42*k*(1-k);ME.ko=1-ease(clamp(k/.4,0,1));ME.dang=ME.ko;ME.fly=Math.sin(Math.PI*Math.min(1,k*1.1));ME.lg=lerp(-.8,1,k);ME.st='wide';ME.lk=null;if(k>=1){ME.y=0;ME.fly=0;ME.ko=0;ME.sq=.13;ME.tool=1;ME.bt=.34;ME.P=GRD.slice();MAL=null;sfx('stomp',.45);dustAt(MX,5,.8);S.way='';S.n++;if(S.day<S.n)hour(S.n);ME.face=1;go('drive')}},
  // he goes on hammering: it answers every blow, always a little higher, and the hen rides on it
  answer(dt){S.ans=6;S.re=.12;S.n++;PO.to=HIN;go('drive')}
};
/* ---- taller than he is. A quick blow drives nobody in but himself ---- */
const tower=p=>{sfx('pst',1,1.2);sfx('knk',.35,.8,.03);PO.lv+=p?6.5:4.2;/* it gives by a hand and comes straight back up: somebody holds against it */PO.v=p?-34:-27;PO.pv=[-2.6,-3];crumbs(0,.08,5,.9);dustAt(0,3,.7);S.dg=S.t;S.hits++;/* he sits in the ground until the evening */if(S.hits>2&&S.dB<3)hour(3,2.2)};
const out=()=>{HN.nap=0;ME.shk=0;ME.dw=undefined;sfx('kn',1,.9);sfx('pop',.8,.7);S.pit=1;ME.dg=undefined;great(1);S.gr.plug={x:MX,y:.4,vy:0,a:.2}};
const great=self=>{HN.nap=0;ME.shk=0;ME.dw=undefined;ME.dgT=0;S.gr={y0:ME.y,P0:ME.P.slice(),c0:ME.coil,wait:self?1:0,go:0,hd:0,w:0};BL=null;CH=0;QU=0;ME.tool=1;sfx('swH',.7,.7);dustAt(MX,8,1.2);crumbs(MX,.1,self?14:5,1.4);shake(.03);ME.sq=-.14;go('great')};
// when the post hits a wall on its way down: the times of the recording (music-src/sfx/opening.py, 'fal')
const FALL=[.24,.61,.93,1.23,1.5,1.74,1.96,2.16,2.35,2.53];
const boom=()=>{S.Tb=S.T;shake(.15);FLS={t:-.03,k:2,y:0};PO.h=PO.to=-1;FP.on=1;FP.t=0;FP.h=0;breakOff();S.brk=1;S.panQ=0;sfx('pstB',1);sfx('stomp',.7,.6);sfx('fal',.85,1,.2);sfx('brk',.75,1,.05);sfx('flp',.7,1,.05);sfx('slid',.6,1,.35);ring();crumbs(0,.1,22,2.2);PO.pv=[-9,-9.5];hour(4,2.7);
  CROP.forEach(q=>{q.fall=1;q.w=tAt(q.x,Math.max(0,Math.abs(q.x)-.1))+.04;q.vx=-Math.sign(q.x)*(rand(.2,.5)+.85*Math.min(3.4,Math.abs(q.x)));q.va=-Math.sign(q.x)*rand(1.6,3.6);q.a=0;q.on=0})};
/* ---- the knocks ---- */
const bounce=dt=>{ME.y+=ME.vy*dt;ME.vy+=17*dt;if(ME.y>0){ME.y=0;if(ME.vy>1.2)ME.sq=.06;ME.vy=0}ME.dip*=Math.exp(-dt*9);
    // his fist: up beside his ear and down on the ground, with all of his arm. There it stays for a moment, so that one sees it land, and while he is at it it waits right above the ground
    const m=KN.mine,u=m.length&&S.T-m[m.length-1]<.55;
    if(ME.hit>0){ME.hit-=dt;const k=clamp(1-ME.hit/ME.hT,0,1);ME.kn+=(1-ME.kn)*Math.min(1,dt*60);ME.ar=k<.5?lerp(ME.a0,ME.a1,eo(k/.5)):ME.a1*(1-((k-.5)/.5)**2);if(ME.hit<=0&&S.st!=='bonk'){ME.ar=0;ME.kh=.13;ME.dip=1;sfx('ku',.8,rand(.95,1.04));crumbs(KP.c[0],.14,5,.75);FLK={t:0,x:KP.c[0]+.03,y:KP.c[1]+.1};hHop(.7)}}
    else if(ME.kh>0)ME.kh-=dt;else{to(ME,'ar',u?.12:0,12);to(ME,'kn',u?1:0,u?20:5)}
    if(FLK&&(FLK.t+=dt)>.12)FLK=null},
  fist=()=>{ME.a0=ME.ar;ME.a1=ME.hit>0||ME.kh>0||ME.ar>.05?.8:1.12;ME.hT=.1;ME.hit=.1;ME.of=0;KN.mine.push(S.T);KN.idle=0;KN.sat=S.T;sfx('swL',.16,1.3)},
  // it comes up another stretch and strikes against the wall. b where it stands afterwards, k how hard
  knockUp=(b,k,last)=>{PLE.to=b;PLE.t=0;PLE.k=k;PLE.s=-PLE.s;S.kq=S.kq||[];S.kq.push({t:.045,k,last,a:1},{t:.12,k,last,a:2});S.lb=[.42,.62,.92][Math.min(2,KN.r+(KN.ans?1:0))];S.lf=Math.min(S.lf,b-.4)},
  // somebody strikes down there: a light at the bottom, and the blow runs up the walls and shakes a stone or two loose on its way
  runUp=(t,T,dt)=>{const y=k=>lerp(5.2,.5,k),a=clamp(1+(t-dt)/T,0,1),b=clamp(1+t/T,0,1);S.lI=Math.max(S.lI,.5*Math.sin(Math.PI*Math.min(1,b*1.1)));S.lF=Math.min(S.lF,y(b)+.3);
    for(let i=0;i<11;i++){const q=(i+.5)/11;if(q>a&&q<=b||!i&&a===0&&b>0){const s=i%2?1:-1,Y=y(q);for(let j=0;j<2;j++)BITS.push({k:'c',i:(i+j*3)%6,x:wallX(s,Y)-s*.04,y:Y-.1*j,vx:-s*rand(.5,1.1),vy:-rand(.7,1.5),r:1,a:rand(0,6),va:rand(-9,9),g:12,fl:99,t:0,T:1.3});if(i%4===1)sfx('tock',.1+.02*i,.7+.03*i)}}},
  below=(k,last,a)=>{if(a===1){// the ground gives a jolt, dust and crumbs shoot up out of the hole, and deep down there is light for a moment
      const f=KN.r===0&&S.T-KN.fr>1.2,m=last||f?1:.6;S.lI=Math.min(1.25,S.lI+.4*k);S.lF=Math.min(S.lF,PLE.to+.1);sfx('kn',k>1.2?1:.72,k>1.2?.86:rand(.97,1.04));shake((f?.034:.02)*k);inHole(last?3:2);pebHop(k*(f?1.3:1));crumbs(PLE.s*.33,PLE.y+.12,last?5:3,.5);
      for(let i=0;i<(f?9:last?7:4);i++)BITS.push({k:'c',i:(i*2+1)%6,x:rand(-.13,.13),y:.1,vx:rand(-.55,.55)*m,vy:-rand(1.9,3.7)*m*Math.sqrt(k),r:1,a:rand(0,6),va:rand(-9,9),g:9.5,fl:rand(.12,.32),t:0,T:rand(1,1.6)});
      puff(-.05,.14,-.22,-1.5*m,.13*m,.6);puff(.07,.12,.26,-1.1*m,.11*m,.55,.03);if(f){puff(0,.05,.03,-2.3,.12,.7,.05);dustAt(0,4,.8)}return}
    ME.vy=-1.3*k;if(S.T-KN.fr>1.2)KN.f0=S.T;KN.fr=S.T;ME.cv=Math.min(ME.cv,-1.5*k);hHop(1.05*k);
    if(!AP.st&&KN.r===0){AP.st=1;AP.t=-.12}},
  // what one sees of him down on his knees. He knocks: he has sat up, his eyes are on his fist. He listens: slowly down again with his ear to the hole.
  // Somebody answers: up he goes, both hands off the ground, he looks at the hen (did you hear that?), and only then does he dare to go near it again
  act_=dt=>{const T=S.T,a=T-KN.sat,f=T-KN.f0,q=T-KN.fr,sc=q<.75+(KN.r?.25:0);
    if(sc&&f>.36){// he listens: a hand behind his ear, the other on the rim, his eyes go to the hole and then to the hen
      const h=q>.34;to(ME,'of',0,20);to(ME,'ea',ME.hit>0||ME.kn>.5?0:1,16);to(ME,'hi',.62,9);to(ME,'pk',.2,8);ME.st=q>.5&&q<.57?'blink':KN.r?'squint':'open';ME.lk=h?[1,.05]:[.4,1];to(ME,'hd',h?.04:.2,12)}
    else if(sc){to(ME,'ea',0,20);to(ME,'of',ME.hit>0||ME.kn>.5?0:1,34);to(ME,'hi',f<.16?1.5:1.15,f<.16?34:9);ME.pk=lerp(ME.pk,0,Math.min(1,dt*20));const h=q>.3;ME.st=f<.5?'wide':q>.42&&q<.5?'blink':KN.r?'squint':'wide';if(h&&KN.r)ME.st=q<.6?'open':'squint';ME.lk=h?[1,.05]:[.3,1];to(ME,'hd',h?.02:f<.16?-.22:.16,h?12:18)}
    else if(a<.62){to(ME,'ea',0,30);to(ME,'of',0,30);to(ME,'hi',.55,26);ME.st='open';ME.lk=[.1,1];to(ME,'hd',.26,16);ME.pk=lerp(ME.pk,.3,Math.min(1,dt*9))}
    else{const w=KN.idle>1.5&&KN.idle<2.2;to(ME,'ea',0,9);to(ME,'of',0,9);to(ME,'hi',w?.42:0,w?9:4.2);to(ME,'pk',w?.3:.85,4);ME.st=(T*.37)%1<.03?'blink':'open';ME.lk=w?[1,0]:[.35,1];to(ME,'hd',w?.05:.12,9)}},
  bonk=()=>{S.hs=.12;shake(.09);PLE.y=PLE.b=PLE.to=-.36;PLE.f=1;PLE.k=0;ME.of=ME.kn=ME.ar=ME.hit=ME.ea=ME.tp=0;ME.hi=0;ME.x=KX+.06;ME.hd=-.62;ME.st='ko';ME.cy=-.16;ME.cv=-2.2;ME.sq=.1;ME.top=0;sfx('pop',1,.72);sfx('knk',.9,.7);sfx('stomp',.6,1.1);FLS={t:-.02,k:1,y:-.5};S.lI=1.3;S.lb=1;S.lf=-.5;pebHop(2.2);crumbs(0,.1,14,1.9);chips(0,-.4,4);ME.nc=0;ME.vy=0;henFly(1.2,.27,1.0,.95);feathers(.7,-.4,2)};
