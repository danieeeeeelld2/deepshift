/* ---- the way into The Long Evening (docs/ON_PAPER.md, "The way into the Long Evening", L1 to L13). The end of floor 10, the wall of fallen stones, the old passage, and with no cut in between the hall.
   It is laid into the game's scope after evening.js and hangs on to it through EV.way: as long as that is set the hall goes on to the left of its beginning. x is counted as in the hall, so everything here is below 0:
     XW the wall's face on his side, XR its back, from there the passage goes down (gh: how high the ground is at x), 0 the beginning of the hall. Floor 10 is painted by the mine's own painter (OFF: what its own x is larger by).
   W is the state: L how much light comes through (0..1), cov how solid the rock still is that hides the passage, st the stones, n how many are out, op the way is open (since when), b the giant's breath (0..1, 7 seconds), hu since when it is quiet,
     ch the chinks that are open, pk he looks through one, boot, wr the stone that rolls at him, pa grains, du dust ---- */
(()=>{
const E=EVE,EV=E.EV,{say}=E.ART,XW=-10.6,XR=-9.3,H0=2.6,OFF=24.4-XW,IW={},BT=6.6,
  gh=x=>{const u=Math.min(1,Math.max(0,(x+10.1)/9.6));return H0*(1-(.5*u+.5*u*u*(3-2*u)))},
  cl=(a,b,x)=>clamp((x-a)/(b-a),0,1),es=(a,b,x)=>ease(cl(a,b,x));
// the stones, from the left edge of the wall and from the ground up: the outline of each, clockwise from its lower left corner. A lies on the ground, C reaches from rock to rock, D and E are wedged under the roof
const SH_={A:[-.12,0,-.17,.3,-.06,.6,.25,.72,.66,.62,1.08,.46,1.38,.3,1.4,0],
  B:[.0,.74,-.09,.92,.08,1.1,.4,1.13,.68,1.0,.78,.78,.66,.7,.32,.8],G:[.87,.6,.84,.82,.78,1.02,1.03,1.13,1.34,1.03,1.42,.72,1.38,.4,1.1,.53],
  C:[-.1,1.18,-.15,1.44,.08,1.64,.5,1.6,.93,1.4,1.34,1.32,1.4,1.14,1.05,1.22,.75,1.09,.42,1.21],
  D:[-.02,1.74,-.06,1.97,.17,2.18,.54,2.2,.68,1.94,.55,1.69,.3,1.71],E:[.65,1.62,.78,1.93,.73,2.17,1.05,2.24,1.36,2.1,1.44,1.7,1.36,1.42,.97,1.49],
  f:[-.17,1.0,-.19,1.1,-.09,1.15,-.04,1.04]},
  ORD=['B','C','E','A'],/* which one each blow sends off: always the one his iron can reach. B pushes G out before it, and what lay on it comes down together (SNK): the long one, C, with its near end onto A, and D and E on C. Above them there is a gap now; with C gone nothing holds D and E any more (xfall) */
  // the chinks: where the light gets through as soon as the sand has run out of them
  CHK=[[-.14,.67,.0,.69,.28,.76,.68,.66,1.08,.5,1.4,.35],[-.12,1.14,.1,1.14,.42,1.17,.74,1.05,1.04,1.18,1.4,1.09],[-.1,1.68,.1,1.7,.5,1.66,.62,1.61,.96,1.45,1.4,1.37],[.57,1.64,.74,1.94,.64,2.2]],
  INF={A:.3,B:.27,G:.3,C:.24,D:.34,E:.34,f:.08},STOP={B:[-6.75,.1],G:[-6.1,.5],E:[-4.35,-.25],C:[-2.75,.28],A:[-.95,.1],f:[-8.1,0]};// where each comes to rest beside the track, and how it lies there
const SNK={C:[.34,.27,.28],D:[.3,.5,.36],E:[-.05,.2,.3]};// how far each turns and sinks then, and how long it takes
const W={};
const mid=k=>{const P=SH_[k];let x0=9,x1=-9,y0=9,y1=-9;for(let i=0;i<P.length;i+=2){x0=Math.min(x0,P[i]);x1=Math.max(x1,P[i]);y0=Math.min(y0,P[i+1]);y1=Math.max(y1,P[i+1])}return[(x0+x1)/2,(y0+y1)/2,(x1-x0)/2,(y1-y0)/2]};
function reset(){for(const k in W)delete W[k];Object.assign(W,{L:0,cov:1,st:Object.keys(SH_).map(k=>{const m=mid(k);return{k,x:m[0],y:m[1],a:0,x0:m[0],y0:m[1],w:m[2],h:m[3],s:'in',t:0,vy:0,vx:0,j:0}}),n:0,op:0,b:.12,bn:0,hu:0,ch:[0,0,0,0],chT:0,pk:0,idle:0,boot:null,wr:null,pa:[],du:[],nt:[],z:[],sd:{},shk:0,t:0,lk:0,fr:0,rest:[]})}
const S_=k=>W.st.find(s=>s.k===k),snore=(v,r)=>{const k=1-es(-10,-2,A.p.x);if(k>.05)snd('kinS',v*k,r||.62,A.p.x-2,0,1)};
/* ---- what happens ---- */
function grit(u,v,n,d){for(let i=0;i<n;i++)W.pa.push({x:XW+u+rand(-.05,.05),y:v+rand(-.03,.03),vx:(d||0)*rand(.5,2.2)+rand(-.15,.15),vy:d?rand(.2,1.9):0,t:0,r:rand(.012,.032),c:Math.random()<.5?'#a99a9c':'#8a7c8e',dl:d?0:i*.03})}
const g0_=q=>gh(XW+q.x)-H0+INF[q.k];
const puff=(u,v,w,n,k,d)=>dustUp(W.du,XW+u,v,w,n,k||.7,d||0);
// a blow: which stone it sends off. While he winds up it is settled how high it lands (hi) and how far he goes into it (lg), so that the iron really meets that stone
const HIT=[[-.05,1],[-.08,1],[.16,1],[-.12,0]];
function aim(){const s_=A.p.sw,p=A.p;if(!s_||s_.wy||W.op||p.face<0||EV.g===null)return;s_.wy=1;if(A.w!=='pick'&&LO.w!=='pick'||XW-p.x>1.75)return;const [x,hi]=HIT[W.n];s_.hi=hi;s_.lg=clamp(XW+x+.04-p.x-lerp(1.09,.82,hi),-.35,.75)}
function struck(s_,w){const p=A.p;if(W.op||p.face<0||XW-p.x>1.75||EV.y-gh(p.x)>.6||s_.hit.has(W))return 0;s_.hit.add(W);blow();if(w.heavy)aSoon(.24,()=>{if(!W.op&&W.n>1)blow()});return 1}
function blow(){const k=ORD[W.n];if(!k||W.hu&&W.hu<1.1||W.xt>0)return;for(let i=0;i<4;i++)W.ch[i]=Math.max(W.ch[i],.02);W.n++;W.pk=0;A.shake=Math.max(A.shake,k==='A'?7:4);snd('crack',.75,.9,XW);snd('rubble',.5,.95,XW,.05);
  const q=S_(k);Object.assign(q,{s:'out',t:0});puff(-.02,Math.min(q.y,.8),.14,5,.55,-1);grit(-.05,Math.min(q.y,.82),12,-1);snd('stoneUp',.6,.8,XW,.05);
  // (one hears it roll away down the slope: farther and farther off)
  for(let i=0;i<7;i++)snd('thud',(k==='A'?.7:.5)*(1-i*.12),.72+.04*i,XW+1+i*.8,.42+i*.27*(1-i*.04));
  if(k==='B'){W.hu=.001;Object.assign(S_('G'),{s:'out',t:.06});S_('f').s='fall';for(const c in SNK)Object.assign(S_(c),{s:'sink',t:c==='C'?-.1:-.14})}
  if(k==='C')W.xt=.27;
  if(k==='A'){W.op=.001;S_('f').s='out';S_('f').t=-.12;W.boot={x:XW+.34,a:1.35,st:'lie',t:0}}}
// what lay on top of them comes down
function xfall(){for(const k of ['D','E'])Object.assign(S_(k),{s:'fall',t:0,vy:0});grit(.1,1.3,10,-1);snd('rubble',.5,.9,XW)}
// what the giant does: breath by breath, and with each of them a little sand runs out of the wall
function breath(dt){const p=A.p,near=camX+VW>XW+.35;
  if(W.hu){/* it has stopped: quiet. The notes, then he turns over and snores on */const u=W.hu,v=W.hu+=dt,at=t=>u<t&&v>=t;if(at(1.15))notes(1);if(at(2.95))say('wk',"I know that whistle!",1.9);if(at(4.5)){snd('kinC',.35,.7,XW-8,0,1);snd('slam',.28,.6,XW-8);W.shk=.8;A.shake=6;for(let i=0;i<14;i++)W.pa.push({x:camX+Math.random()*VW,y:3.05,vx:0,vy:0,t:0,r:rand(.014,.034),c:'#9a90a8',dl:Math.random()*.6});for(const q of W.st)q.j=.5}if(at(5.5)){W.hu=0;W.b=.47;W.dp=1}return}
  const b0=W.b;W.b+=dt/BT;if(b0<.48&&W.b>=.48){W.bn++;snore(W.dp?.34:.26,W.dp?.55:.62);zzz();if(near&&!W.op){for(let i=0;i<CHK.length;i++)if(!W.ch[i]&&W.n===0){W.ch[i]=.001;break}}}
  if(W.b>=.86&&b0<.86&&W.bn)W.np=1;if(W.np&&!W.sd.n1&&!W.n&&!W.pk&&!EV.say&&!(near&&!W.sd.pk&&W.ch[0]>0&&W.idle>0&&W.chT<5)){/* (first he sees, then he hears) */W.sd.n1=1;notes(0);W.lk=2.6}if(W.b>=1)W.b-=1}
const notes=c=>{/* out of the hole or the chink as soon as the wall is in the picture, before that from the right edge */const at=camX+VW>XW+.5;snd('pip',c?.62:.2,1,at?XW:camX+VW-1);const x=at?XW+(c?.75:.5):camX+VW-.95,y=at?c?1.85:1.2:1.75;for(let i=0;i<3;i++)W.nt.push({x:x-(i*.12),y:y+H0,i,t:-i*.3,far:at&&c?1:0,dr:c?.5:.3,c:c?1:.62})},
  zzz=()=>{for(let i=0;i<3;i++)W.z.push({t:-i*.42,i})};
function step(dt){const p=A.p;W.t+=dt;W.rl=p.roll?0:(W.rl??9)+dt;aim();if(W.xt>0&&(W.xt-=dt)<=0)xfall();breath(dt);holeStep(dt);W.shk=Math.max(0,W.shk-dt);if(W.lk>0)W.lk-=dt;
  // sand out of the chinks, then light
  for(let i=0;i<CHK.length;i++){const c=W.ch[i];if(c>0&&c<1){W.ch[i]=Math.min(1,c+dt/(W.n?.25:1.5));const q=CHK[i];if(c<.8&&!W.n)for(let k=0;k<2;k++)W.pa.push({x:XW+q[0]+rand(.0,.07),y:q[1]+rand(-.02,.02),vx:rand(-.3,-.16),vy:0,t:0,r:rand(.01,.02),c:'#c9b0a0',dl:0})}}
  // as soon as the wall is in the picture the first one begins, and the others follow with each breath (never long to wait for)
  if(!W.n&&camX+VW>XW+.5){W.chT+=dt;const k=W.chT<.4?0:W.chT<1.9?1:W.chT<3.3?2:W.chT<4.7?3:4;for(let i=0;i<k;i++)if(!W.ch[i]){W.ch[i]=.001;for(const q of W.st)q.j=.22;snd('dig',.12,1.3,XW)}}
  // he looks through one of them
  const still=!p.mv&&!p.sw&&!p.ch&&!p.roll&&EV.g!==null&&p.hurt<=0&&!A.in.L&&!A.in.R;W.idle=still?W.idle+dt:0;
  if(!W.n&&!W.sd.pk&&W.ch[0]>=1&&still&&W.idle>.3&&XW-p.x<1.05&&p.face>0){W.sd.pk=1;W.pk=.001}if(W.pk){const k0=W.pk;W.pk+=dt;if(k0<1.5&&W.pk>=1.5)say('st',"The coal is STILL burning!",2);if(!still||W.pk>4.2)W.pk=0}
  // the stones
  for(const q of W.st){q.t+=dt;if(q.j>0)q.j-=dt;if(q.s==='out'&&q.t>0){const t=q.t,a=q.k==='A'?6:5.5;q.vx=q.k==='A'?Math.min(3.8,Math.max(0,t-.06)*a):Math.min(4.6,.5+t*a);q.x+=q.vx*dt;if(q.k==='A'){/* (it is broad and heavy: it slides down on its belly, as steep as the ground is there, and rocks a little) */const X=XW+q.x,sl=Math.atan2(gh(X-.5)-gh(X+.5),1);q.a+=(Math.max(.2*es(0,.25,t),sl)+.05*Math.sin(t*11)*es(.3,.7,t)*Math.min(1,q.vx/2)-q.a)*Math.min(1,dt*12)}else q.a+=q.vx*dt*(q.k==='E'?.35:.9);if(q.k==='E'&&q.x<1.3)q.y-=q.vx*dt*.34;const X=XW+q.x;if(q.x>1.3||q.k==='A'&&t>.25){const g0=gh(X)-H0+INF[q.k];q.vy-=14*dt;q.y=Math.max(g0,q.y+q.vy*dt);if(q.y<=g0){if(q.vy<-2)q.vy*=-.3;else q.vy=0}}
      if(q.k==='A'&&t>.12&&t<2.4&&q.y<g0_(q)+.05&&(q.cl=(q.cl||0)-dt)<0){q.cl=.09;puff(q.x-q.w*.8,g0_(q)-INF.A+.03,.16,3,.6*(1-t/3.2),-.6);for(let i=0;i<2;i++)W.pa.push({x:XW+q.x-q.w*rand(.5,1),y:g0_(q)-INF.A+.05,vx:rand(-1,.6),vy:rand(.5,1.6),t:.5,r:rand(.014,.034),c:'#8a6470',dl:0})}
      /* most of them roll out of sight; some come to rest beside the track */const R=STOP[q.k];if(R){/* (the last piece it only slides, and turns over onto its broad side) */const d=R[0]-X;if(d<1.1){q.vx=Math.max(.35,Math.min(q.vx,d*4.2));const t_=R[1]+Math.PI*Math.round((q.a-R[1])/Math.PI);q.a+=(t_-q.a)*Math.min(1,dt*7)}if(d<=.01||d<.03&&Math.abs(q.vx)<.5){q.s='rest';q.x=R[0]-XW;q.vx=0;q.a=R[1]+Math.PI*Math.round((q.a-R[1])/Math.PI)}}}
    else if(q.s==='sink'){if(q.t>0){const N=SNK[q.k],k=Math.min(1,q.t/N[2]),u=k*k;q.a=-N[0]*u;q.y=q.y0-N[1]*u;if(k>=1){q.s='in';snd('thud',q.k==='C'?.8:.55,.9,XW);if(q.k==='C'){puff(-.02,.68,.12,5,.5,-.7);A.shake=Math.max(A.shake,4)}else grit(.1,1.5,6,-1)}}}
    else if(q.s==='fall'){q.vy-=16*dt;q.y+=q.vy*dt;const g0=q.k==='D'?.98:q.k==='E'?.9:q.k==='f'?.07:.9;if(q.k==='D'){q.x-=dt*.5;q.a-=dt*1.1}if(q.y<=g0){const v=-q.vy;q.y=g0;q.vy=0;if(q.k==='f'){q.s='on';q.x-=.1}else{snd('thud',.9,.85,XW);A.shake=Math.max(A.shake,6);q.k==='D'?(puff(-.04,.68,.1,4,.7,-.9),puff(.34,.74,.09,3,.55,.5)):q.k==='E'?(puff(.7,.62,.1,3,.6,-.5),puff(1.2,.42,.1,4,.75,.4)):0;if(q.k==='D'){q.s='tip';q.t=0}else{q.s='on';q.t=0;q.x1=q.x}}}}
    else if(q.s==='on'&&q.k==='E'){/* it slides on to the middle of the lowest one, where there is room now */const u=ease(cl(.12,.5,q.t));q.x=q.x1-.5*u;q.a=.03*u;q.y=lerp(.9,.985,u)}
    else if(q.s==='tip'){/* it comes down on the lowest one, tips over to this side */const k=q.t/.34;q.x=lerp(.14,-.44,ease(Math.min(1,k)));q.y=lerp(.98,.34,k*k);q.a-=dt*3.2;if(k>=1){q.s='roll';q.t=0;q.vx=-3.6;q.y=.34;snd('thud',.8,.95,XW-.5);puff(-.5,.05,.4,6,.7,-.8)}}
    else if(q.s==='roll'){const X=XW+q.x;q.vx*=Math.exp(-dt*(q.bu?4:.62));if(Math.abs(q.vx)<.3){q.vx=0;q.s='lie'}q.x+=q.vx*dt;q.a+=q.vx*dt/.34;if((q.cl=(q.cl||0)-dt)<0&&q.vx){q.cl=.16;snd('knk',.3*Math.min(1,Math.abs(q.vx)/2),.7,X);puff(q.x+.2,.03,.14,2,.5,.3)}
      const d=p.x-X;if(Math.abs(d)<.7&&(EV.g===null||W.rl<.06)&&!q.ok){q.ok=1;if(W.rl<.06&&EV.g!==null){q.hp=1;q.h0=Math.min(.7,Math.abs(d))}}/* (jumped: it goes by under him, however early he was. Rolled: it bumps over his back) */if(q.hp&&q.hp<2){const u=clamp((q.h0-d)/(q.h0+.62),0,1);q.y=.34+.62*Math.sin(Math.PI*u);if(u>=1){q.hp=2;q.y=.34;snd('thud',.7,.95,X);puff(q.x,.03,.2,4,.5,-.4)}}if(!q.bu&&!q.ok&&Math.abs(d)<.5&&q.vx<-.5&&!(EV.sit>0)){q.bu=1;q.vx=4*Math.max(.04,XW-.44-X);EV.sit=.001;p.kb=-.5;snd('thud',.8,1,p.x);snd('hurt',.5,1,p.x,.1);koSnd();A.shake=Math.max(A.shake,5)}}}
  // open: the rock that hid the passage is seen through, and the evening comes in
  const Lt=W.op?1:(W.n===2&&S_('E').s!=='on'?.3:[.08,.2,.42,.54,1][W.n])*Math.max(.02,W.ch.reduce((a,b)=>a+(b>.9?1:0),0)/4);W.L+=(Lt-W.L)*Math.min(1,dt*(W.op?2.2:4));W.gl=(W.gl||0)+([0,.45,.75,1,1][Math.min(4,W.n)]-(W.gl||0))*Math.min(1,dt*3);if(W.op){W.op+=dt;W.cov=Math.max(0,1-es(.56,.74,W.op))}
  if(W.op&&!W.opn&&W.op>.75){W.opn=1;A.hi=E.hi;for(const q of W.st)if(q.s==='on'){q.s='out';q.t=0;q.vy=0}}
  /* (somebody has whistled: now he can see down there, and calls) */if(W.op>2.15&&!W.sd.n2){W.sd.n2=1;if(!W.sd.wk0){snd('pip',.3,1,XW+6);for(let i=0;i<3;i++)W.nt.push({x:Math.min(camX+VW-1.5,XW+4.2)-i*.12,y:1.75+H0-Math.max(0,H0-gh(XW+4)),i,t:-i*.3,far:0,dr:.3,c:.62})}}if(W.op>3.25&&!W.sd.pi&&!EV.say){W.sd.pi=1;if(p.x>XW-2.5&&p.x<-1){W.pi=2.2;say('pi',"Pip?!",1.5)}}if(W.pi>0)W.pi-=dt;
  const B=W.boot;if(B)bootStep(B,dt);if(W.lb2>0)W.lb2=still?W.lb2-dt:0;
  for(const q of W.pa){if(q.dl>0){q.dl-=dt;continue}q.t+=dt;q.vy-=7*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;const g0=gh(q.x)-H0;if(q.y<g0+.01){q.y=g0+.01;q.vx*=.5;q.vy=0;q.t+=dt*5}}W.pa=W.pa.filter(q=>q.t<1.5);dustStep(W.du,dt);
  for(const n of W.nt)n.t+=dt;W.nt=W.nt.filter(n=>n.t<(n.far?1.5:2.6));for(const n of W.z)n.t+=dt;W.z=W.z.filter(n=>n.t<2.6)}
/* ---- the boot he ran out of ---- */
const BQ={dn:.5,up:1.05,kn:1.95,kn2:2.4,ro:2.8,se:4.75,T:5.25},BS=.8;
function bootStep(B,dt){const p=A.p,u=B.t;B.t+=dt;if(B.st==='lie'){if(W.op>5.3&&!W.sd.bt&&Math.abs(p.x-B.x)<2.6&&!EV.say){W.sd.bt=1;say('bt',"My boot...",2.2);W.lb=2.4}if(W.lb>0)W.lb-=dt;
    if(W.sd.bt&&W.op>6.3&&W.idle>.35){const d=B.x-p.x;if(Math.abs(d)<2.2){if(Math.abs(d-.52*Math.sign(d||1))>.07&&Math.abs(d)>.3&&!B.go)B.go=1;B.st='take';B.t=0;B.q=-1;/* (drawn once before its first step) */B.x0=B.x;B.px=p.x;B.tx=B.x-.52*Math.sign(d||1)}}}
  else if(B.st==='take'){if(A.in.L||A.in.R||p.sw||p.ch||p.roll||EV.g===null){/* he has something else to do: it stays where it is, or he sets it down in passing */B.st=B.hd?'stand':'lie';if(B.hd){B.x=p.x+.4*p.face;B.a=0;B.hd=0}B.t=0;W.idle=-1;return}
    // he steps up to it, bends down, knocks the sand out of it, stands it beside the rails
    const w=Math.abs(B.tx-B.px)/1.5;if(B.t<w){p.x=lerp(B.px,B.tx,B.t/w);p.wk=1;p.face=Math.sign(B.x0-p.x)||1;B.q=-1}else{p.x=B.tx;p.wk=0;const q0=B.q<0?0:B.q,q=B.t-w;B.q=q;B.hd=q>BQ.dn&&q<BQ.se?1:0;const at=t=>q0<t&&q>=t;if(at(BQ.dn))snd('tic',.5,.9,p.x);if(at(BQ.kn)||at(BQ.kn2)){snd('dboot',.5,1.2,p.x);for(let i=0;i<9;i++)W.pa.push({x:p.x+.84*p.face+rand(-.05,.05),y:.46,vx:rand(-.3,.3),vy:0,t:0,r:rand(.014,.03),c:i%3?'#94604e':'#6d4658',dl:i*.015})}if(at(BQ.ro))say('ro',"I ran right out of it!",1.8);if(at(BQ.se)){B.x=p.x+.64*p.face;B.a=0;snd('stB',.5,1.2,p.x)}if(q>BQ.T){B.st='stand';B.t=0;W.lb2=2.5;say('sm',"It's so small...",2)}}}}
function bootArt(a){tf(0,0,BS,()=>{g.save();g.rotate(a);const c='#5d8896';cel(SP([-.1,.0,-.115,-.1,-.085,-.2,-.09,-.27,.06,-.28,.065,-.19,.075,-.135,.17,-.1,.215,-.045,.21,.0,.05,.006]),c,{sd:.03,lw:1});cel(RPB([-.105,-.3,.075,-.305,.08,-.245,-.1,-.24],.01,.008,3),hi(c,.1),{sd:.01,lw:.9});stk(SO([-.1,-.03,.05,-.028,.2,-.03]),.7,sh(c,.3));g.restore()})}
/* ---- how he looks at all this ---- */
function look(o){const p=A.p,x=p.x,act=p.sw||p.ch||p.roll||EV.g===null;if(x>-.4||EV.sit>0)return o;if(x<XR+.6&&!W.opn&&!(x>XW-2.2&&(W.n>1||EV.y>H0+.25)))o.lamp0=0;/* (before the open wall nobody sees the light of a lamp) */
  if(W.hu&&W.hu<1.1&&!act){/* somebody sleeps here! */const k=es(0,.09,W.hu)*(1-es(.95,1.1,W.hu));o.kn=.55*k;o.hd=-.1*k;o.st='wide';o.lk=[-.95,0];o.wr=.7*k;o.cp=[0,-.05*k,0];o.mv=false;o.mw=0}
  else if(W.hu>1.1&&W.hu<4.4&&!p.mv&&!act){const k=es(1.2,1.5,W.hu)*(1-es(4.1,4.4,W.hu));o.hd=-.12*k;o.st=W.hu>2.7?'wide':'open';o.lk=[.9,-.4];o.wr=.5*k}
  else if(W.shk>0&&!act){const k=Math.min(1,W.shk*3);o.kn=.5*k;o.st='squint';o.hd=.1*k}
  else if(W.pk&&!act){/* the light falls on his eye: he puts it to the chink */const k=es(0,.4,W.pk)*(1-es(3.8,4.2,W.pk));o.kn=.12*k;o.lean=.13*k;o.lk=[1,0];o.st=W.pk<.55?'squint':W.pk>2.1&&W.pk<2.22?'blink':k>.5?'wide':'open';const b=es(3.3,3.55,W.pk)*(1-es(4,4.2,W.pk));o.lean-=.2*b;o.hd=-.1*b;o.wr=.55*k+.35*b}
  else if(W.lk>0&&!p.mv&&!act){const k=Math.min(1,W.lk*3,(2.6-W.lk)*4);o.hd=-.14*k;o.st='wide';o.lk=[.9,-.5]}
  else if(W.op>.3&&W.op<2.5&&!act&&x<XW+1.2){/* the evening full in his face: a hand over his eyes */const k=es(.3,.6,W.op)*(1-es(2.1,2.45,W.op));o.thr=[lerp(.41,.5,k),lerp(-.19,-.97,k),0,0,0,0];o.st='squint';o.hd=-.05*k;o.lean=-.05*k}
  if(W.pi>0&&!act&&!p.mv){/* he leans forward and listens. Nobody answers */const k=Math.min(1,W.pi*3,(2.2-W.pi)*5);o.lean=(o.lean||0)+.1*k;o.hd=(o.hd||0)-.06*k;o.lk=[1,.1];o.st=W.pi<1&&W.pi>.88?'blink':'wide';o.wr=.8*k;if(W.pi>1.5)o.mo=.5*Math.sin(Math.PI*clamp((2.2-W.pi)/.5,0,1))}
  const B=W.boot;if(B&&B.st==='lie'&&W.lb>0&&!act){const k=Math.min(1,W.lb*3,(2.4-W.lb)*4);o.hd=(o.hd||0)+.17*k;o.lk=[.8,1];o.st='open';o.wr=.5*k}
  if(B&&B.st==='stand'&&W.lb2>0&&!act){const k=Math.min(1,W.lb2*3,(2.4-W.lb2)*4);o.hd=(o.hd||0)+.16*k;o.lk=[.8,1];o.st='open';o.wr=.5*k}
  if(B&&B.st==='take'){if(p.wk){o.mv=true;o.mw=1;o.fr=B.t*7.4}else{const q=B.q,d=es(0,BQ.dn,q)*(1-es(BQ.dn+.05,BQ.up,q)),h=es(BQ.dn,BQ.up,q)*(1-es(BQ.se-.6,BQ.se,q)),s=es(BQ.se-.6,BQ.se,q)*(1-es(BQ.se+.05,BQ.T,q)),kn=Math.max(0,1-Math.abs(q-BQ.kn)*9)+Math.max(0,1-Math.abs(q-BQ.kn2)*9),e=es(0,.2,q)*(1-es(BQ.se+.05,BQ.T,q)),b=Math.max(d,s);o.kn=1*b;o.lean=.22*b;o.hd=.2*b+.14*h;o.lk=[.9,.9];o.st=q>BQ.up&&q<BQ.se?'open':'open';o.wr=.6*h;
      const hx=.56*b+.6*h,hy=-.04*b-.62*h+.1*kn*h;o.thr=[lerp(.41,b+h>.01?hx/(b+h)*Math.min(1,b+h)+.41*(1-Math.min(1,b+h)):.41,e),lerp(-.19,hy-.19*(1-Math.min(1,b+h)),e),0,0,0,0];if(B.hd)o.hh=(x,y)=>{/* (upright he holds it by the back of its shaft; tipped over by its sole, and what is in it runs out) */const v=es(BQ.kn-.28,BQ.kn-.04,q)*(1-es(BQ.kn2+.2,BQ.kn2+.5,q));tf(x+.02+.12-.03*v,y-.02+.13-.15*v,1.08,()=>{g.rotate((2.25-.35*kn)*v);bootArt(0)})}}}
  return o}
/* ---- the light ---- */
const lightAt=x=>x>XW?1:W.L*Math.pow(clamp(1+(x-XW)/(3+5*W.L),0,1),.8),
  mood=x=>{const k=lightAt(x),d=es(-9.5,1,x);return{br:lerp(lerp(.86,.5,k),0,d),rim:lerp(.02,1,Math.min(1,k*1.25))}};
// the open places in the wall, from height to height: [y0, y1, how much]
const HLS={full:[0,2.2],lo:[.72,1.02],top:[1.84,2.14],mid:[.8,1.45],up:[1.5,2.16],c0:[CHK[0][1]-.03,CHK[0][1]+.03],c1:[CHK[1][1]-.03,CHK[1][1]+.03],c2:[CHK[2][1]-.03,CHK[2][1]+.03]};
function holeStep(dt){const n=W.n,o=W.op?0:1,D=S_('D'),k=clamp(D.t/SNK.D[2],0,1),H=W.hk||(W.hk={}),T={full:1-o,lo:n===1?(1-k)*o:0,top:n===1?k*o:n>1&&D.s==='in'?o:0,mid:n>1&&D.s!=='in'?o:0,up:n>1&&D.s!=='in'?o:0};for(let i=0;i<3;i++)T['c'+i]=n?0:cl(.5,1,W.ch[i]);
  for(const c in T)H[c]=(H[c]||0)+(T[c]-(H[c]||0))*Math.min(1,dt*(c==='full'?6:10))}
const holes=()=>{const R=[],H=W.hk||{};for(const c in H)if(H[c]>.02)R.push([...HLS[c],H[c]]);return R};
function warm(X,Y){const L=W.L;if(L<.01)return;g.save();g.globalCompositeOperation=LITE;const x0=X(XW+.05);
  const orb=(x,y,rx,ry,a,c,lo)=>{for(const m of [0,1]){g.save();g.beginPath();m?g.rect(x-rx,y,rx+2*U,3*ry):g.rect(x-rx,y-3*ry,rx+2*U,3*ry);g.clip();g.translate(x,y);g.scale(1,(m?lo:ry)/rx);const q=g.createRadialGradient(0,0,0,0,0,rx);q.addColorStop(0,rgba(c,a));q.addColorStop(.4,rgba(c,a*.55));q.addColorStop(1,rgba(c,0));g.fillStyle=q;const e=W.op?0:.02*U;g.fillRect(-rx,-rx,rx+e,2*rx);/* (into the passage it thins out: there the light is in the paint) */const n=18,w=1.8*U/n;for(let i=0;i<n;i++){g.globalAlpha=(1-(i+.5)/n)**1.3;g.fillRect(e+i*w,-rx,w,2*rx)}g.restore()}};
  orb(x0,Y(1.1),(1.5+6.5*L)*U,(1.4+2.6*L)*U,.3+.34*L,'#ff9a4e',(1.2+.5*L)*U);orb(x0,Y(-.25),(1.2+6.5*L)*U,(.5+1.2*L)*U,.62*L,'#ffa75e',(.5+.3*L)*U);
  // each open place sends a stripe of light over the floor, a little downward: the glow stands higher than they are
  const xr=X(XW-.03);for(const [a,b,k] of holes()){const m=(a+b)/2,sl=(2.3-m)*.055+.02,l=2.1+4.6*L+(b-a),w=(b-a)/2,x1=b-a<.1&&m<1&&A.p.x<XW&&EV.y<H0+.2?Math.max(XW-l,A.p.x+.12):XW-l,ym=m-sl*l,sp=w+(b-a<.1?.1:.16)*l*.5,q=g.createLinearGradient(xr,0,X(x1),0);q.addColorStop(0,`rgba(255,184,112,${.8*k})`);q.addColorStop(.4,`rgba(255,166,98,${.55*k})`);q.addColorStop(.75,`rgba(255,156,92,${.28*k})`);q.addColorStop(1,'rgba(255,150,90,0)');g.fillStyle=q;const p=()=>{g.beginPath();g.moveTo(xr,Y(b));g.lineTo(xr,Y(a));g.lineTo(X(x1),Y(Math.max(-.9,ym-sp)));g.lineTo(X(x1),Y(ym+sp));g.closePath();g.fill()};p();if(b-a<.1)p()}
  g.restore();
  // dust that dances in it
  g.save();for(const m of MT){const x=XW-.1-m[0]*(1.2+4*L),u=(m[1]+W.t*m[3])%1,y=.15+u*2,X1=X(x+.06*Math.sin(W.t*m[2]+m[1]*9)),Y1=Y(y);let k=0;for(const [a,b,c] of holes()){const l=XW-x,mm=(a+b)/2,yy=mm-((2.3-mm)*.055+.02)*l,w=(b-a)/2+.05+.03*l;k=Math.max(k,c*clamp((w-Math.abs(y-yy))/.06,0,1)*(1-l/(2.1+4.6*L)))}if(k<=.02)continue;g.globalAlpha=k*.85*Math.sin(Math.PI*u);g.fillStyle='#ffe6b8';g.beginPath();g.arc(X1,Y1,m[4]*U,0,TAU);g.fill()}g.restore()}
const MT=(()=>{const R=mulb(64);return Array.from({length:64},()=>[R(),R(),.5+R()*1.4,(R()<.5?-1:1)*(.02+R()*.05),.008+R()*.014])})();
// every rock throws a long shadow away from it, along the ground
function cast(X,Y,x,pts,k){if(k<.02)return;const q=new Path2D();pts.forEach(([a,h],i)=>{const u=x+a-1.75*h*(.6+.6*W.L),X1=X(u),Y1=Y(gh(u)-H0-.06-.42*h);i?q.lineTo(X1,Y1):q.moveTo(X1,Y1)});q.closePath();g.save();g.globalAlpha=.5*k;g.fillStyle='#1a0e26';g.fill(q);g.restore()}
/* ---- the painter ---- */
const SPR={};let SK='';
function stonePic(k){const key=U*dpr;if(SK!==key){SK=key;for(const n in SPR)delete SPR[n]}if(SPR[k])return SPR[k];const m=mid(k),pl=mpal(10),s=U*dpr,w=Math.ceil((m[2]*2+.3)*s),h=Math.ceil((m[3]*2+.3)*s),mk=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},a=mk(),b=mk(),x=a.getContext('2d'),
    O=SH_[k].map((v,i)=>i%2?-(v-m[1]):v-m[0]),R=mulb(k.charCodeAt(0)*7),pts=[],g0=g,K0=K,big=m[2]>.15,c=mix(mix(pl.rock2,pl.rock,R()*.5),pl.dark,.2);for(let i=0;i<O.length;i+=2)pts.push([O[i],O[i+1]]);
  // its lit top and its dark side: the outline there, and the same a piece further in
  const inn=(P,f,dx,dy)=>P.map(([x,y])=>[x*f+dx+(R()-.5)*.05,y*f+dy+(R()-.5)*.03]).reverse(),top=pts.filter(q=>q[1]<-.12*m[3]),sd=pts.filter(q=>q[0]>.42*m[2]);
  g=x;K=s;try{x.setTransform(s,0,0,s,w/2,h/2);x.lineJoin='round';
    if(big){boulder(O,[...top,...inn(top,.78,0,m[3]*.42)].flat(),[...sd,...inn(sd,.72,0,0)].flat(),c);const p=PL(O,1);p.closePath();x.save();x.clip(p);for(let i=0;i<4;i++){const X=(R()-.5)*m[2]*1.3,Y=(R()-.2)*m[3];stk(SO([X-.1-R()*.08,Y,X,Y+.05*(R()-.5),X+.08+R()*.1,Y+.03]),.6,rgba(sh(pl.rock2,.3),.75))}for(let i=0;i<9;i++)fl(EL((R()-.5)*m[2]*1.7,(R()-.5)*m[3]*1.6,.014+R()*.022,.012+R()*.012),rgba(i%2?sh(pl.rock2,.24):hi(pl.rock,.1),.45));x.restore()}
    else cel(PL(O,1),c,{sd:.02,lw:.9})}finally{g=g0;K=K0}
  // its edge as the light from behind comes round it
  const y=b.getContext('2d');y.setTransform(s,0,0,s,w/2,h/2);const p=new Path2D();pts.forEach(([X,Y],i)=>i?p.lineTo(X,Y):p.moveTo(X,Y));p.closePath();y.lineJoin='round';for(const [w_,a_] of [[.13,.16],[.07,.34],[.034,.85]]){y.strokeStyle='rgba(255,176,96,'+a_+')';y.lineWidth=w_;y.stroke(p)}y.setTransform(1,0,0,1,0,0);y.globalCompositeOperation='destination-in';y.drawImage(a,0,0);
  // and as it lies in the passage: in the light of the evening from the right, like everything in the hall
  const e=mk(),z=e.getContext('2d'),v=mk(),q=v.getContext('2d'),gr=z.createLinearGradient(w*.25,0,w*.75,-h*.1),d=Math.max(1.5,.03*s);z.drawImage(a,0,0);z.globalCompositeOperation='color-dodge';z.fillStyle='#62584c';z.fillRect(0,0,w,h);z.globalCompositeOperation='multiply';gr.addColorStop(0,'#a8848c');gr.addColorStop(.55,'#dcb496');gr.addColorStop(1,'#ffe8c0');z.fillStyle=gr;z.fillRect(0,0,w,h);z.globalCompositeOperation='destination-in';z.drawImage(a,0,0);const f=mk(),f_=f.getContext('2d');f_.drawImage(a,0,0);f_.globalCompositeOperation='multiply';const fg=f_.createLinearGradient(0,0,0,h);fg.addColorStop(0,'#6d5066');fg.addColorStop(1,'#55405e');f_.fillStyle=fg;f_.fillRect(0,0,w,h);f_.globalCompositeOperation='destination-in';f_.drawImage(a,0,0);return SPR[k]={a,b,e,f,w:w/dpr,h:h/dpr}}
function stone(q,X,Y,sh_,rim){const P=stonePic(q.k),j=q.j>0?.02*Math.sin(q.j*70)*q.j/.5:0;g.save();g.translate(X(XW+q.x+j),Y(q.y));g.rotate(q.a);g.drawImage(P.a,-P.w/2,-P.h/2,P.w,P.h);if(sh_>.01){g.globalAlpha=Math.min(1,sh_);g.drawImage(P.e,-P.w/2,-P.h/2,P.w,P.h)}if(rim>.02){g.globalAlpha=.85*Math.min(1,rim);g.drawImage(P.f,-P.w/2,-P.h/2,P.w,P.h);g.globalAlpha=Math.min(1,rim);g.drawImage(P.b,-P.w/2,-P.h/2,P.w,P.h)}g.restore()}
// the dark that lies on everything up here, laid over what the mine's own light has not reached
const dim=(fn,a,c)=>asOne(1,fn,a,c);
function mine(){// floor 10, painted by the mine itself
  const s0=scene,c0=camX,p=A.p,P0=[P.x,P.face];scene='mine';const dy=Math.round((EV.cy-H0)*U*dpr)/dpr/* (whole points of the screen, or hairlines show where its light ends) */,gk=GY+'|'+U;if(W.gk!==gk){/* (its kept pictures belong to another height of the ground) */W.gk=gk;F.sid=0;ML._F=null}try{camX=c0+OFF;cur=null;P.x=p.x+OFF;P.face=p.face;g.save();g.beginPath();g.rect(-2,-2,(XR+.45-c0)*U+2,SH+4);g.clip();g.translate(0,dy);/* (its kept pictures go along as the view sinks) */ZM={zf:1,ox:0,oy:dy};minePaint(performance.now()/1000,null);ends(c0,dy);
    const k=lightAt(XW-1.4);mineLight([...(p.x<XW+.8?[hisLamp()]:[]),...mineLamps()],mpal(10),lerp(mineDark(),.3,k));mineAir(performance.now()/1000);g.restore()}finally{ZM=null;scene=s0;camX=c0;[P.x,P.face]=P0}}
// its roof comes down to the old frame here, out of the same rock, and its ground goes on below the edge of its picture
function ends(c0,dy){const pl=mpal(10),X=x=>(x-c0)*U,Y=v=>GY-v*U,P=[-11.62,3.3,-11.36,3.1,-11.2,2.86,-11.07,2.6,-10.9,2.42,-10.72,2.3,-10.5,2.16],b=ML.wall.y0+ML.wall.h-1;if(SH-dy>b){const k=clamp((((b-GY)/U)/((SH-GY)/U+1)-.25)/.75,0,1),q=g.createLinearGradient(0,b,0,b+U);q.addColorStop(0,mix(mix(sh(pl.floor,.06),pl.deep,k),'#0a050a',.36));q.addColorStop(1,mix(pl.deep,'#0a050a',.36));g.fillStyle=q;g.fillRect(-2,b,(XR+.6-c0)*U+2,SH-dy-b+2)}
  const q=new Path2D();q.moveTo(X(P[0]),Y(P[1]));for(let i=2;i<P.length-2;i+=2)q.quadraticCurveTo(X(P[i]),Y(P[i+1]),X((P[i]+P[i+2])/2),Y((P[i+1]+P[i+3])/2));q.lineTo(X(P[12]),Y(P[13]));const f=new Path2D(q);f.lineTo(X(XR+.6),Y(2.16));f.lineTo(X(XR+.6),Y(3.42));f.lineTo(X(P[0]),Y(3.42));f.closePath();g.fillStyle=pl.ceil;g.fill(f);g.lineJoin=g.lineCap='round';g.strokeStyle=OUT;g.lineWidth=OLW;g.stroke(q)}
// everything to the left of the hall. Returns from which x on the screen the hall has to be painted (null: not at all)
function back(){const X=x=>(x-camX)*U,Y=v=>GY+(EV.cy-H0-v)*U,L=W.L;if(camX<XR+.45)mine();
  const im=IW.way,iw=15.4*U,ih=12.4*U,ix=X(-11.8),iy=GY+(EV.cy-8.2)*U,x0=X(XW+.06);
  W.X=X;W.Y=Y;
  // the picture of the passage, or only the piece of it that is needed (xa, ya to xb, yb on the screen)
  const pic=(xa=-2,ya=-5,xb=SW+4,yb=SH+5)=>{const k=im.width/iw,l=im.height/ih,a=Math.max(xa-2,ix,-4),b=Math.min(xb+2,ix+iw,SW+4),c=Math.max(ya-2,iy,-4),d=Math.min(yb+2,iy+ih,SH+4);if(b-a<.5)return;const sx=Math.max(0,(a-ix)*k),sw=Math.min(im.width-sx,(b-a)*k);if(iy>0&&ya<iy)g.drawImage(im,sx,3,sw,2,a,0,b-a,iy+2);if(d-c>.5){const sy=Math.max(0,(c-iy)*l);g.drawImage(im,sx,sy,sw,Math.min(im.height-sy,(d-c)*l),a,c,b-a,d-c)}if(iy+ih<SH&&yb>iy+ih)g.drawImage(im,sx,im.height-4,sw,2,a,iy+ih-2,b-a,SH-iy-ih+3)};W.pic=pic;
  // the rock over the wall and the passage are always there; what nobody can see yet lies in the dark (hide)
  g.save();g.beginPath();g.rect(-2,-5,SW+4,Y(2.16)+5);g.clip();pic(-2,-5,SW+4,Y(2.16));g.restore();if(!W.op||W.op<.5){/* (behind the wall it lies in the dark, hide) */g.save();g.beginPath();const m=XR+.12,n=8;g.rect(X(m),Y(2.17),SW+5-X(m),Y(.02)-Y(2.17));g.rect(X(XR+.45),Y(.02),SW+5-X(XR+.45),SH+5-Y(.02));g.clip();pic(X(m),Y(2.17));g.restore();for(let i=0;i<n;i++){g.save();g.beginPath();g.rect(X(XR-.35+i*.1),Y(.02),.1*U+.5,SH+5-Y(.02));g.clip();g.globalAlpha=(i+.5)/n;pic(X(XR-.35+i*.1),Y(.02),X(XR-.25+i*.1)+1);g.restore()}}if(W.op){/* (quickly there, in the glare; what hides it goes more slowly) */g.save();g.globalAlpha=es(.05,.42,W.op);g.beginPath();g.moveTo(x0,Y(2.17));g.lineTo(SW+5,Y(2.17));g.lineTo(SW+5,SH+5);g.lineTo(-5,SH+5);g.lineTo(-5,Y(.03));g.lineTo(x0,Y(.03));g.closePath();g.clip();pic(-5,Y(2.17));g.restore()}}
// what stands before the hall's own things and behind him
// the passage behind the wall, as long as he can't see into it: the tunnel, its roof and its rails run on into the dark. The more stones are out the more of it glimmers behind the gap (W.gl)
function hide(X,Y){const a=W.cov,q=W.gl||0,x1=X(XW+.25),x2=X(XW+1.2),x3=X(XW+3.6);if(x1>SW)return;const c=k=>`rgba(20,11,28,${(a*k).toFixed(3)})`;g.save();
  let z=g.createLinearGradient(x1,0,X(XW+1.5),0);z.addColorStop(0,c(0));z.addColorStop(1,c(.9-.12*q));g.fillStyle=z;g.fillRect(x1,Y(.02),SW-x1+2,SH-Y(.02)+2);
  g.beginPath();g.moveTo(x2,Y(.02));g.lineTo(x2,Y(2.14));for(let x=XW+1.3;x<=1.5;x+=.15)g.lineTo(X(x),Y(roofY(x)-H0+.05));g.lineTo(Math.max(SW,X(1.6))+4,Y(3));g.lineTo(Math.max(SW,X(1.6))+4,SH);g.lineTo(x2,SH);g.closePath();g.clip();z=g.createLinearGradient(x2,0,x3,0);z.addColorStop(0,c(.94-.5*q));z.addColorStop(1,c(.95-.1*q));g.fillStyle=z;g.fillRect(x2,-5,SW-x2+2,Y(.02)+5);g.restore()}
function front(){const X=W.X,Y=W.Y,L=W.L;if(camX<XR+1){
    // seen through the gap: nothing but light
    g.save();g.beginPath();g.rect(x0_(),Y(2.18),X(XW+1.24)-x0_(),2.2*U);g.clip();if(!W.op||W.cov>0){const q=g.createLinearGradient(X(XW),0,X(XR+.4),0);q.addColorStop(0,'#ff9f58');q.addColorStop(.45,'#ffc27e');q.addColorStop(W.op?.6:1,'#ffe9bd');if(W.op)q.addColorStop(.88,'rgba(255,233,189,0)');else{g.fillStyle=W.n||W.ch[0]>0?'#3a2030':'#2a2034';g.fillRect(X(XW-.2),Y(2.3),2*U,2.4*U)}
      if(W.n)W.pic(x0_(),Y(2.18),X(XW+1.24),Y(-.02));g.fillStyle=q;if(W.n){g.globalAlpha=.66*(W.op?W.cov:1);g.fillRect(X(XW-.1),Y(2.3),1.9*U,2.4*U)}if(!W.n){const qc=g.createLinearGradient(X(XW-.06),0,X(XR+.4),0);qc.addColorStop(0,'rgba(255,146,80,0)');qc.addColorStop(.12,'rgba(255,150,84,.55)');qc.addColorStop(.24,'#ffac66');qc.addColorStop(1,'#ffe9bd');CHK.forEach((c,i)=>{const k=cl(.35,1,W.ch[i]);if(k<=0)return;g.globalAlpha=W.cov;g.strokeStyle=qc;g.lineJoin='round';g.lineWidth=.13*U*k;g.beginPath();for(let j=0;j<c.length;j+=2)g.lineTo(X(XW+c[j]),Y(c[j+1]));g.stroke()})}}g.restore();
    if(!W.op)frame(X,Y)/* (with the light in it, it is painted further down, before the glare) */}
  if(W.cov<1)for(const q of W.st)if(q.s==='rest'||q.s==='out'&&W.op){const r=INF[q.k],w=Math.max(r,q.w*.9);if(r>.1)cast(X,Y,XW+q.x,[[w,.0],[w*.7,r*1.1],[0,r*1.7],[-w*.7,r*1.2],[-w,0]],(1-W.cov)*.62*clamp(1-(q.y-r-gh(XW+q.x)+H0)*3,0,1))}
  // the boot lies under the lowest one: it is there before anybody can see it
  const B=W.boot;if(B&&B.st==='lie')boot_(B,X,Y);
  for(const q of W.st)if(q.s==='rest')stone(q,X,Y,1,0);
  if(W.cov>0){/* the stones, and the rock that still hides what is behind them */for(const q of W.st)if(q.s!=='rest'&&q.s!=='roll'&&q.s!=='lie'&&q.s!=='tip'&&!(q.k==='D'&&q.s==='fall'))stone(q,X,Y,1-W.cov,L*1.4*W.cov);hide(X,Y)}else for(const q of W.st)if(q.s==='out')stone(q,X,Y,1,0);
  if(camX<XR+1){glare(1);const q=S_('A'),on=W.op&&W.op<3&&q.s!=='in',A_=()=>{if(on)stone(q,X,Y,es(1,2.5,W.op),1-es(1.2,2.5,W.op))};if(W.op){/* (the last stone goes down into the light, dark before it; the post stands nearer to us once it has gone by) */if(q.x-q.w<.05){frame(X,Y);A_()}else{A_();frame(X,Y)}}post2(X,Y)}
  if(camX<XW+1.9){const k=es(.35,1,L);if(k>0){for(const v of F.veins)cast(X,Y,v.x-OFF,[[.84,0],[.66,.72],[.28,1.0],[-.2,1.02],[-.6,.8],[-.84,0]],k);for(const q of W.st)if(q.s==='lie'||q.s==='roll')cast(X,Y,XW+q.x,[[.34,0],[.3,.5],[0,.68],[-.28,.5],[-.34,0]],k);if(W.boot&&!W.boot.hd)cast(X,Y,W.boot.x,[[.16,0],[.12,.2],[-.02,.34],[-.12,.3],[-.14,0]],k)}
    warm(X,Y);rubble(X,Y)}
  for(const q of W.st)if(q.s==='roll'||q.s==='lie'||q.s==='tip'||q.k==='D'&&q.s==='fall'){/* (the light on it goes over from behind to its side) */const k=q.s==='fall'?0:q.s==='tip'?clamp(q.t/.3,0,1):1;stone(q,X,Y,k*lightAt(Math.min(XW-.3,XW+q.x))*.55,(1-k)*L*1.4)}
  if(B&&!B.hd&&B.st!=='lie')boot_(B,X,Y);
  if(W.du.length){g.save();g.translate(0,(EV.cy-H0)*U);dustDraw(W.du,mix('#5f5672','#d0906c',Math.min(1,L*1.2)));g.restore()}
  for(const q of W.pa){if(q.dl>0||W.cov>.4&&q.x>XR+.1)continue;g.globalAlpha=clamp(3-q.t*2,0,1);g.fillStyle=L>.2?mix(q.c,'#ffc890',.5*L):q.c;g.beginPath();g.arc(X(q.x),Y(q.y),q.r*U,0,TAU);g.fill()}g.globalAlpha=1}
const x0_=()=>W.X(XW-.1),boot_=(B,X,Y)=>{g.save();tf(X(B.x),Y(.03+(B.a?.1:0)),U,()=>bootArt(B.a||0));g.restore()};
// small stones that have lain at its foot all these years
function rubble(X,Y){const R=mulb(9),pl=mpal(10);for(const [u,r] of [[-.3,.085],[-.17,.12],[-.52,.055],[-.05,.07],[-.72,.04]]){const q=sprite('wyr'+u+'|'+ART.fontGen,[-.2,-.2,.2,.2],()=>rockStone(0,0,r,mix(pl.rock2,'#3a2c4a',.35),mulb(r*9999|0),.85));blitR(q,X(XW+u),Y(r*.55-.04),0)}}
// a kept picture in the shade: on a canvas as small as it is, and worked out anew only when the shade has changed (asOne takes the whole screen three times for it)
const DM={};
function tinted(n,q,x,y,k){const d=DM[n]||(DM[n]={c:document.createElement('canvas')}),c=d.c;k=Math.round(k*50)/50;if(d.s!==q.c||d.k!==k){if(c.width!==q.c.width||c.height!==q.c.height){c.width=q.c.width;c.height=q.c.height}const z=c.getContext('2d');z.setTransform(1,0,0,1,0,0);z.globalCompositeOperation='copy';z.globalAlpha=1;z.drawImage(q.c,0,0);z.globalCompositeOperation='source-atop';z.globalAlpha=k;z.fillStyle='rgb(40,16,34)';z.fillRect(0,0,c.width,c.height);z.globalCompositeOperation='source-over';d.s=q.c;d.k=k}blitR({c,ox:q.ox,oy:q.oy},x,y,0)}
// the old frame at its mouth: two posts and the beam they carry (post2); the stones were jammed between them
function frame(X,Y){const q=sprite('wyf|'+ART.fontGen,[-.5,-2.5,1.5,.12],()=>{plank(.1,.04,.06,-2.1,.2,'#7a5236',{sd:.02})});tinted('f',q,X(XW),Y(0),lerp(lerp(.45,.1,Math.min(1,W.L*1.2)),.5,veilA()))}
// its far post and the beam, before everything that is jammed in there; the light comes round the post's near side
function post2(X,Y){const q=sprite('wyf2|'+ART.fontGen,[-.5,-2.5,1.7,.12],()=>{plank(1.25,.04,1.21,-2.1,.2,'#7a5236',{sd:.02});plank(-.32,-2.2,1.5,-2.13,.2,'#82593a',{sd:.02});xLash(.08,-2.19,.2,.2);xLash(1.22,-2.15,.2,.2)}),L=W.L;g.save();tinted('p',q,X(XW),Y(0),Math.max(lerp(.1,lerp(.5,.24,Math.min(1,L*1.2)),W.cov),.5*veilA()));const k=Math.min(1,L*1.5)*.8;if(k>.03){g.globalAlpha=k;g.strokeStyle='#ffc27e';g.lineWidth=.03*U;g.lineCap='round';g.beginPath();g.moveTo(X(XW+1.15),Y(.03));g.lineTo(X(XW+1.115),Y(1.98));g.stroke()}g.restore()}
// as the last stone goes there is nothing but light in the opening for a moment; it runs along the gallery, behind him (and a breath of it over him)
function glare(k,o){if(!W.op||W.op>=2.7)return;const a=k*es(.14,.56,W.op)*(1-es(.8,2.7,W.op));if(a<=.01)return;const X=W.X,Y=W.Y,r=5.4*U,x=X(XR+.1),y=Y(1.0);g.save();if(o){g.beginPath();g.rect(-2,-2,X(XR+.05)+2,SH+4);g.clip()}g.translate(x,y);g.scale(1,.42);g.translate(-x,-y);const q=g.createRadialGradient(x,y,.3*U,x,y,r);q.addColorStop(0,`rgba(255,240,206,${a})`);q.addColorStop(.3,`rgba(255,214,150,${.66*a})`);q.addColorStop(.65,`rgba(255,170,96,${.25*a})`);q.addColorStop(1,'rgba(255,150,80,0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r);g.restore();
  if(!o)veil(X,Y)}
// in the opening one sees nothing else at all for a moment: the light grows out of it, warm at first and then too bright for anybody's eyes, and what hid the passage goes behind it (cov). It has the very shape of the passage (its roof is a hard edge); in the ground it is only a glow. Reckoned on a few points and drawn large
const roofY=x=>gh(x)+(x<-9.6?2.2:2.2+.42*Math.min(1,(x+9.6)/5))+.07*Math.sin(x*2.3)+.05*Math.sin(x*5.1+1);
let VC=null;
const veilA=()=>!W.op?0:cl(.1,.5,W.op)*(1-es(.95,2.7,W.op));
function veil(X,Y){const t=W.op,out=1-es(.95,2.7,t),x0=X(XW-.6),y0=Y(3.3),w=SW-x0,h=SH-y0;if(w<2||out<=.01)return;const nx=40,ny=40;if(!VC){VC=document.createElement('canvas');VC.width=nx;VC.height=ny}const c=VC.getContext('2d'),I=c.createImageData(nx,ny),far=w/U+1.2,fr=far*Math.pow(cl(.08,.5,t),1.4)*1.5;
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const u=(i+.5)/nx*w/U-.6,v=3.3-(j+.5)/ny*h/U+H0-gh(XW+u)/* (it runs down with the passage) */,d=Math.hypot(Math.max(0,u-.5),(v-1)*(v>1?.6:.55)),a=ease(clamp((fr-d)/2.4,0,1))*lerp(ease(clamp((u+.6)/1.8,0,1)),1,clamp(v*3+.4,0,1))*out,k=Math.min(1,a*1.25)*out*(1-.85*ease(clamp((Math.abs(v-1.05)-.9)/2.4,0,1))),n=(j*nx+i)*4;I.data[n]=255;I.data[n+1]=lerp(132,238,k);I.data[n+2]=lerp(72,204,k);I.data[n+3]=255*a}
  c.putImageData(I,0,0);g.save();g.beginPath();g.moveTo(X(XW+.1),Y(.02));g.lineTo(X(XW+.1),Y(2.14));for(let x=XW+.2;x<=1.5;x+=.15)g.lineTo(X(x),Y(roofY(x)-H0+.03));for(const [x,y] of [[1.95,2.55],[2.4,2.95],[2.95,7]])g.lineTo(X(x),Y(y-H0));g.lineTo(Math.max(SW,X(3))+5,Y(7-H0));g.lineTo(Math.max(SW,X(3))+5,SH+5);g.lineTo(x0-5,SH+5);g.lineTo(x0-5,Y(.02));g.closePath();g.clip();g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(VC,x0,y0,w,h);g.restore()}
// over everything: the notes, the giant's breath, and as the last stone goes for a moment nothing but light
function over(){const X=W.X,Y=W.Y;glare(.24,1);
  if(W.nt.length){for(const n of W.nt)n.y_=n.y;g.save();E.ART.notes(W.nt);g.restore()}
  for(const n of W.z){if(n.t<0)continue;const k=Math.min(1,n.t*5)*clamp((2.4-n.t)*2,0,1)*(1-es(-10.2,-8.4,A.p.x))*(W.hu?clamp(1-W.hu*3.5,0,1):1)*(W.op?clamp(1-W.op*3,0,1):1);if(k<=0)continue;g.save();g.globalAlpha=k;const x=(.25+.34*n.i+.3*n.t)*U,y=Y(2.15+.2*n.i+.16*n.t),s=(W.dp?.5:.4)*(1-.14*n.i)*U;g.font='400 '+s.toFixed(1)+'px "Mouse Memoirs",sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=s*.17;g.strokeStyle=OUT;g.strokeText('Z',x,y);g.fillStyle='#efe2c6';g.fillText('Z',x,y);g.restore()}}
/* ---- on and off ---- */
const need=['way'],load=()=>Promise.all(need.map(n=>IW[n]?1:new Promise((ok,no)=>{const m=new Image();m.onload=()=>{IW[n]=m;ok()};m.onerror=()=>no('eve/'+n);m.src='eve/'+n+'.webp'})));
// at: where he stands. o.open: it has been open for a long time (he has been down there before)
function on(o){o=o||{};reset();/* (no stone in the wall right over his head: the tail of a bubble on it makes it the one who speaks) */if(!F.wk_){F.wk_=1;(F.keep=F.keep||[]).push([XW+OFF-2.3,1.05,XW+OFF,2.95]);F.wp=null}if(o.open){W.n=5;W.op=9;W.opn=1;W.L=1;W.cov=0;W.ch=[1,1,1,1];W.gl=1;W.sd={n1:1,n2:1,pi:1,pk:1,wk:1,bt:1};for(const q of W.st){const R=STOP[q.k];if(R){q.s='rest';q.x=R[0]-XW;q.a=R[1];q.y=gh(R[0])-H0+INF[q.k]}else if(q.k==='D'){q.s='lie';q.x=-4.6;q.y=.34}else{q.s='rest';q.x=3;q.y=gh(XW+3)-H0}}W.boot={x:XW-.5,a:0,st:'stand',t:0}}
  EV.way={lo:XW-6.7,gh,cz:x=>gh(x),step,struck,look,mood,back,front,over,/* the corner of rock over the mouth once more, down to y: it hangs before the roof of the hall */rock:(x,y)=>{g.save();g.beginPath();g.rect(x-1,-5,3*U,Math.min(y,GY+(EV.cy-2.5)*U)+5);g.clip();W.pic(x-1,-5,x+3*U,Math.min(y,GY+(EV.cy-2.5)*U));g.restore()},W,roof:x=>roofY(x),keep:a=>{if(!W.op)a(XW+.6,H0,H0+2.25,.8,5)},hold:()=>W.hu>0&&W.hu<1.1,cam:x=>W.opn?x:Math.min(x,XR+2.1-VW)};
  A.lo=EV.way.lo;if(!W.opn)A.hi=XW-.48;const x=o.x??XW-5.2;Object.assign(A.p,{x,face:1});Object.assign(EV,{y:gh(x),cy:gh(x),g:0,cx:null,px:undefined})}
function off(){EV.way=null}
window.WAY={W,on,off,load,step,blow,gh,XW,XR,OFF,reset,S:S_};
})();
