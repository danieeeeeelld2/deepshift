/* ---- the morning after The Long Evening (docs/ON_PAPER.md, M1 to M16). Runs inside the game's own scope after evening.js, whose painters it uses (EVE.ART); what it lays over the game's functions it takes off again in moOff().
   He comes up into the street with Pip on his cap, his own shadow at his boots, and the shadows of the five men who ran away with him. Each of them finds its man again.
   A shadow is always the very man it belongs to: he is painted once in full colour and once more, in the same pose, as a shade (moShade), so a hat that comes off comes off twice.
   MO: on · t the clock · ph where the scene is (night cloud bell out talk walk all note free), u since when · act the greeting that is going on {m,g} · B the canaries · bl the small ones behind him
   MEN: one of the five; st wait run rise stand greet lie home sleep · x f where he is and which way he looks · sx sf v the same for his shadow (v 1 it stands, 0 it lies at his boots) ---- */
(()=>{
const AR=EVE.ART,INK=AR.INKS,E=ozE,CV=()=>{const c=document.createElement('canvas');return[c,c.getContext('2d')]},[sa,sax]=CV(),R0=Math.random,
// how a shade lies on the path: which way its height runs and which way its breadth (the sun stands low at the left)
LUP=[1.08,.13],LBA=[.42,.3],BX=1.9,BT=2.05,BB=.3,MS=.86,GX=13.35/* the gate of the lift */,AN=10.975/* the anvil */,
MO={on:0,t:0,ph:'night',u:0,B:[],bl:[]},
MEN=[{k:3,n:'keeper',x0:14.9,f0:-1,sd:5,s0:14.2,lx:15.95},{k:2,n:'smith',x0:10.12,f0:1,sd:4,s0:11.83,lx:9.3},{k:1,n:'alch',x0:19.3,f0:-1,sd:4,s0:18.3,lx:19.95},{k:0,n:'warden',x0:4.75,f0:1,sd:5,s0:5.75,lx:0},{k:4,n:'curator',x0:28.85,f0:-1,sd:3,s0:27.85,lx:29.5}],
LN={bird:"Our canaries!",pip:"That's Pip!",wait:"She was still waiting.",ran:"We all ran that day.",slow:"Your shadows were too slow.",clap:"You didn't see that.",two:"Two of us at it! Now we'll get somewhere.",lift:"From now on it's the two of us.",cur:"Lost for ages. And not a scratch!",done:"Now I'm complete.",ward:"I won't wake those two.",miss:"Did I miss something?",food:"Only breakfast."};
/* ---- painting ---- */
const X=x=>(x-camX)*U,Yp=.05;let EY=null;
function moShade(fn,k,op=1){const W=Math.ceil(2*BX*k),H=Math.ceil((BT+BB)*k);if(sa.width!==W||sa.height!==H){sa.width=W;sa.height=H}const c=sax,g0=g,k0=K;c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;c.clearRect(0,0,W,H);EY=null;
  g=c;try{c.save();c.translate(BX*k,BT*k);fn(k);c.restore()}finally{g=g0;K=k0}
  c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-atop';c.globalAlpha=op;c.fillStyle=INK;c.fillRect(0,0,W,H);c.globalAlpha=1;c.globalCompositeOperation='source-over';return sa}
// lays it down: v 1 it stands, 0 it lies on the path. In between it tips over its boots like a board and gets flat as it comes down
function moLay(x,y,k,v,a,gr){const s=ease(1-v),ua=lerp(-Math.PI/2,Math.atan2(LUP[1],LUP[0]),s),ul=lerp(1,Math.hypot(...LUP),s),ba=lerp(0,Math.atan2(LBA[1],LBA[0]),s),bl=lerp(1,Math.hypot(...LBA),s),z=U*MS/k,G=gr||[1,1],bx=Math.cos(ba)*bl*z*G[0],by=Math.sin(ba)*bl*z*G[0],ux=-Math.cos(ua)*ul*z*G[1],uy=-Math.sin(ua)*ul*z*G[1];
  g.save();g.globalAlpha*=a;g.transform(bx,by,ux,uy,x,y);g.drawImage(sa,-BX*k,-BT*k);g.restore()}
// what one of the five looks like in a pose q: hands [far, near], hat 0 on his head to 1 in his hand before him, hd lean kn, est lk, smh the blow at the anvil
function moLook(m,q,f){const o={...NPCS[m.n],face:f,seed:m.sd,nsh:1,fr:q.fr||0,mv:q.mw>.1,mw:q.mw||0,jog:0,est:q.est,lk:q.lk,hd:q.hd||0,lean:q.lean||0,kn:q.kn||0,cp:q.cp,sb:q.est==='happy'?.62:0};if(m.n!=='smith'||q.hands)o.hold=null;if(q.smh!==undefined){o.hold='hammer';o.smh=q.smh;o.anv=0}
  if(q.hands)o.hands=q.hands;if(q.zz)o.zz=1;if(q.hat>0)putHat(o,q.hat,q.hc||0,m.n==='alch',o.glove||NPCS[m.n].glove||'#8a6040');
  if(q.hat>0&&m.n==='alch')o.uh=(hx,hy)=>{const r=q.hat;for(const [x,a,l] of [[-.2,-.5,.17],[-.1,-.2,.22],[.0,.12,.18]])stk(SO([hx+x,hy-.3,hx+x+a*.1*r,hy-.3-l*.6*r,hx+x+a*.3*r+.02*Math.sin(MO.t*7+x*20),hy-.3-l*r]),1.7,m.sh_?'#000':'#8f877b')};
  if(q.hx)o.hh=q.hx;if(q.hf)o.hf=q.hf;if(q.sg&&q.hands)o.hf=()=>{const h=q.hands[1];tagArt(h[0]+.02,h[1]-.04,1,0);fist(h[0],h[1]-.1,.115,-.6,NPCS[m.n].glove||'#8a6040',0)};return o}
// where its eyes are: they are painted over the shade, in the frame of his head
const eyed=(m,o)=>{const u=o.uh;o.uh=(hx,hy)=>{const F=FACE[NPCS[m.n].fc].eye;EY=[g.getTransform(),hx+F[0],hy+F[1]];if(u)u(hx,hy)};return o};
function moEyes(e,gx,gy,k){if(!EY||e<.04)return;const c=sax,g0=g;g=c;c.save();c.setTransform(EY[0]);for(const [d,r,s] of [[-.03,.078,1],[.145,.07,-1]])AR.shEye(EY[1]+d,EY[2],r,e,gx,gy,-.3,s);c.restore();g=g0}
// three sizes of a shade: under his boots (lying), standing, and shooting up
function manShade(m){const q=m.qs||{},k=Math.ceil(U*MS*dpr),v=m.v,f=m.sf;m.sh_=1;moShade(k=>drawChar(0,0,k,eyed(m,moLook(m,q,f))),k,lerp(1,.9,E(v,.5,1)));m.sh_=0;if(v>.4&&m.e>0){const L=q.look||[.8,0];moEyes(m.e*(v>=1?1:clamp((v-.4)/.6,0,1))*((MO.t*1.03+m.k)%3.1<.1?.12:1),L[0],L[1],k)}
  const y=GY+Yp*U-(q.y||0)*U,G=m.gr<1?[lerp(1.15,1,E(m.gr,0,.5))*(1+.16*Math.sin(Math.PI*Math.min(1,m.gr*1.1))*(1-m.gr)),Math.max(.12,E(m.gr,.05,.7)+.16*Math.sin(Math.PI*ozU(m.gr,.5,1)))]:null;
  if(v>=1)tf(X(m.sx),GY+Yp*U,U,()=>shadowE(0,0,.34,.05,.28,'#2a1810'));moLay(X(m.sx),y,k,v,lerp(m.al||.46,.96,E(v,.1,.8)),G)}
// one of them as small as he is without his man (the drawing of evening.js)
const PIC={};function moPic(k,kd){const P=AR.shPic(k,kd),n=k+kd;if(PIC[n]&&PIC[n].of===P)return PIC[n];/* in the light of the day they have no glowing edge */const [c,x]=CV();c.width=P.im.width;c.height=P.im.height;x.drawImage(P.im,0,0);x.globalCompositeOperation='source-atop';x.fillStyle=INK;x.fillRect(0,0,c.width,c.height);return PIC[n]={...P,im:c,of:P}}
function moBall(b){const x=X(b.x);if(x<-U||x>SW+U)return;const P=moPic(b.k,'b'),O=moPic(b.k,'o'),bk=b.k===2,z=U*.95/P.k,q=b.sq||0,j=b.hv||0,y=GY+(Yp-b.y)*U,im=P=>g.drawImage(P.im,-P.W/2,-(P.H-P.k*.35));
  g.save();g.globalAlpha=.3*(1-Math.min(.7,b.y*1.4))*(b.a??1);g.fillStyle='#3a2418';g.beginPath();g.ellipse(x+.1*U,GY+Yp*U,.34*U,.06*U,0,0,TAU);g.fill();g.restore();
  g.save();g.globalAlpha=b.a??1;g.translate(x,y);if(b.rl)g.translate(0,-.2*U),g.rotate(b.rl*b.f),g.translate(0,.2*U);g.scale(b.f*(1+.2*q-.05*j),1-.3*q+.08*j);const wear=()=>{if(b.k===4)return;g.save();if(!bk)g.translate(-.02*U,-.085*U);g.scale(z,z);im(O);g.restore()};if(bk)wear();g.save();g.scale(z,z);im(P);g.restore();
  const s_=.66*.95*U,e=((MO.t+b.k*1.7)%2.9)<.1?.12:1,lk=clamp((b.lx-b.x)*b.f*1.5,-1,1);for(const [ex,r,d] of [[.02,.105,1],[.25,.096,-1]])AR.shEye(ex*s_,-.37*s_,r*s_*1.15,(b.e??1)*e*(1-.5*q),lk,b.ly??-.4);if(!bk)wear();g.restore()}
/* ---- the canaries: black out of the gate, yellow over the roofs ---- */
// where one can sit: [x, height, slope]
const PER=[[2.45,3.09,0],[3.2,3.12,0],[4.1,3.12,0],[4.75,3.09,0],[6.62,2.95,-.76],[7.08,3.3,-.76],[7.52,3.63,-.76],[8.45,3.64,.76],[9.4,2.94,.76],[10.15,2.2,.2],[10.62,2.1,.2],[12.72,1.98,-.5],[13.02,2.15,-.5],[14.05,2.13,.5],[14.72,1.77,0],[15.12,1.76,0],[15.58,1.75,0],[17.46,3.17,-.95],[17.82,3.51,-.95],[18.72,3.48,.95],[19.05,3.17,.95],[19.35,2.88,.95],[19.72,2.43,0],[20.02,2.43,0],[22.42,3.3,-.46],[23.55,3.33,.46],[23.98,3.13,.46],[28.02,2.97,-.35],[28.46,3.12,-.35],[29.55,3.12,.35],[30.0,2.96,.35],[5.42,2.08,0],[16.78,2.08,0],[30.87,2.08,0]];
function birdNew(i){const [px,ph,sl]=PER[i],R=mulb(i*71+5);for(let j=0;j<4;j++)R();const d=.1+.048*((i*13)%PER.length)+R()*.03,a=R()*TAU;return{i,px,ph,sl,d,a,r:.5+.9*R(),k:R(),sh:1.95+.55*R(),sp:5.2+1.2*R(),y:0,st:'in',x:GX,h:.5,f:1,z:.4,w:1,c:0,pf:0}}
const BT_=(b,t)=>{/* out of the gate and up in a swirl over the tower */const u=clamp(t/1.25,0,1),q=ease(u),s=b.a+t*(2.6+.8*b.k);return[GX+(b.k-.5)*.7*Math.sin(Math.PI*Math.min(1,u*1.4))+q*(.25+b.r*Math.cos(s)*1.15),lerp(.35+.6*b.k,Math.min(4.3,(GY-hudBot())/U-1.1)+.42*Math.sin(s*1.3)*b.r,q**1.15)]};
function birdStep(b,dt){const B=b,t=MO.bt;if(B.st==='in'){if(t>B.d){B.st='up';B.t=0}return}B.t+=dt;
  if(B.st==='up'){const p=BT_(B,B.t);B.vx=(p[0]-B.x)/Math.max(.001,dt);B.x=p[0];B.h=p[1];B.z=E(B.t,0,.35);B.f=B.vx<0?-1:1;B.w=1;
    if(B.t>B.sh){if(!B.pf){B.pf=1;if(B.i%4===0)snd('flap',.35,1.3+.3*B.k,B.x);for(let j=0;j<5;j++)MO.so.push({x:B.x+.12*(R0()-.5),y:B.h+.1+.12*(R0()-.5),vx:(R0()-.5)*1.5,vy:.2+.5*R0(),t:0,T:.5+.5*R0(),r:.05+.05*R0()})}B.c=E(B.t,B.sh,B.sh+.22)}
    if(B.t>B.sh+.45){B.st='go';B.t=0;B.x0=B.x;B.h0=B.h;B.T=.55+Math.hypot(B.px-B.x,B.ph-B.h)/B.sp}}
  else if(B.st==='go'){const u=clamp(B.t/B.T,0,1),q=ease(u);B.c=1;B.x=lerp(B.x0,B.px,q);B.h=lerp(B.h0,B.ph,q)+.5*Math.sin(Math.PI*u);B.f=B.px<B.x0?-1:1;if(u>=1){B.st='sit';B.t=0;B.x=B.px;B.h=B.ph;B.f=B.k<.5?-1:1}}
  else if(B.st==='fly'){/* once round over the street */const u=B.t/B.T,a=u*TAU;B.x=B.px+(Math.sin(a)*2.1+(MO.pc-B.px)*.35*Math.sin(Math.PI*u))*(B.k<.5?-1:1);B.h=B.ph+Math.sin(Math.PI*u)*(1.1+.9*B.k)+.15*Math.sin(a*3+B.a);B.f=Math.cos(a)*(B.k<.5?-1:1)<0?-1:1;if(u>=1){B.st='sit';B.t=0;B.x=B.px;B.h=B.ph}}}
function birdDraw(B){if(B.st==='in')return;const x=X(B.x),y=GY-B.h*U;if(x<-U||x>SW+U)return;const s=U*.35*(.35+.65*B.z),sit=B.st==='sit',w=sit?null:Math.sin(MO.t*25+B.a*3),hop=sit?Math.max(0,Math.sin(MO.t*.9+B.a))**24*.05*U:0,sg=MO.sg>0?MO.sg:sit&&Math.sin(MO.t*.7+B.a*5)>.93?Math.abs(Math.sin(MO.t*17)):0;
  if(B.c<1){g.save();if(B.st==='up')g.globalAlpha=E(B.t,0,.16);AR.bird(x,y,s*1.05,B.f,{w,k:B.a});g.restore()}if(B.c>0){g.save();g.globalAlpha=B.c;tf(x,y-hop,s,()=>AR.pipArt(0,0,1,B.f,{w,sg,hd:sit?.2*Math.sin(MO.t*1.1+B.a*4):0}),sit?Math.atan(B.sl):0);g.restore()}}
const soot=()=>{for(const q of MO.so){const u=q.t/q.T;g.globalAlpha=.55*(1-u);g.fillStyle='#3a2c30';g.beginPath();g.arc(X(q.x),GY-q.y*U,q.r*U*(1+1.6*u),0,TAU);g.fill()}g.globalAlpha=1};
/* ---- what he and they say ---- */
const WHO={};for(const m of MEN)WHO[m.n]=m;
const moKeep=()=>{const R=[],a=(x,h0,h1,hw,w)=>{const p=X(x-hw),q=X(x+hw);if(q>0&&p<SW)R.push([p-6,GY-h1*U-6,q+6,GY-h0*U+6,w])};a(P.x,0,1.3,.5,9);if(MO.cap)a(P.x,1.1,1.55,.3,6);for(const m of MEN){a(m.x,.1,1.15,.45,9);if(m.st!=='wait'&&m.st!=='run'&&m.v>.3)a(m.sx,.1,1.2,.5,9)}for(const b of MO.bl)if(b.st!=='cage'&&b.st!=='gone')a(b.x,0,.7,.4,5);else if(b.st==='cage'&&MO.eyes>0)a(GX,.1,1.1,.42,3);return R};
function moSay(w,s,T){MO.q.push({w,s,T:T||2.4})}
function sayStep(dt){const S=MO.say;if(S){S.t+=dt;if(S.t>S.T)MO.say=null}else if(MO.q.length){MO.say={...MO.q.shift(),t:0}}}
function sayPaint(){const S=MO.say;if(S){const me=S.w==='me',m=me?null:WHO[S.w],x=X(me?P.x:m.x),h=(me?1.3+.3*(MO.cap>.5?1:0):(HEADT[S.w]||1.34)*MS+(S.w==='alch'?.5*(1-(m.q.hat||0)):0))+.06;if(x>-U&&x<SW+U){g.save();g.globalAlpha=clamp(Math.min(S.t/.12,(S.T-S.t)/.22),0,1);const px=clamp(x,16,SW-16);sayPut(S,S.w,px,GY-h*U,px,GY-(h-.4)*U,S.s,Math.min(260,SW*.62));g.restore()}}}
/* ---- the lanterns of the night ---- */
function lampArt(m){if(!m.lx)return;const x=X(m.lx);if(x<-U||x>SW+U)return;const y=GY+.1*U,a=m.lamp;tf(x,y,U,()=>{shadowE(0,0,.14,.03,.3,'#2a1810');lantern(0,-.31,.95,a>.5);if(a>.02)lglow(0,-.15,.62,'#ffc060',.5*a*(.88+.12*Math.sin(MO.t*9+m.k)))});if(m.sm>0){g.save();for(let i=0;i<4;i++){const u=m.sm-i*.12;if(u<0||u>1)continue;g.globalAlpha=.3*(1-u);g.fillStyle='#8b8078';g.beginPath();g.arc(x+.05*U*Math.sin(u*7+i),y-(.36+.5*u)*U,(.03+.07*u)*U,0,TAU);g.fill()}g.restore()}}
/* ---- the gate ---- */
function gateArt(){const k=MO.gate;if(k<=0&&!(MO.lit>0))return;const x=X(GX);if(x<-2*U||x>SW+2*U)return;tf(x,GY,U,()=>{const p=rectP(-.44,-1.24,.44,0);g.save();g.clip(p);const q=g.createLinearGradient(0,-1.3,0,0);q.addColorStop(0,'#1a0f0a');q.addColorStop(1,'#3a2416');g.fillStyle=q;g.fillRect(-.5,-1.3,1,1.32);if(MO.lit>0){g.globalAlpha=MO.lit;rglow(0,-.75,.7,'#ffbe62',.5);g.globalAlpha=1}
    // five pairs of eyes in the dark of the cage
    if(MO.eyes>0)MO.bl.forEach((b,i)=>{if(b.st!=='cage')return;const ex=[-.27,.26,.02,-.19,.2][i],ey=[-.25,-.3,-.62,-.66,-.78][i],e=E(MO.eyes,i*.11,i*.11+.25)*((MO.t+i)%2.7<.1?.1:1);for(const d of [-.055,.055])AR.shEye(ex+d,ey,.045,e,clamp((P.x-GX)*.5,-1,1),0,undefined,1)});
    g.translate(0,-1.22*ease(k));for(let i=0;i<5;i++){const x=-.36+i*.18;limb([x,-.02,x+(sfr(i*3.1)-.5)*.03,-.66,x,-1.28],.035,'#7e7a74')}plank(-.48,-.7,.48,-.68,.06,'#6e6a64',{sd:0,lw:.6});g.restore();plank(-.5,-1.3,.5,-1.32,.1,PAL.timber,{lw:.8})})}
/* ---- the sign of the director ---- */
function tagArt(x,y,s,r){tf(x,y,s,()=>{const p=RPB([-.19,0,.19,0,.19,.2,-.19,.2],.012,.008,4);cord(SO([-.13,.03,-.03,-.13,.03,-.13,.13,.03]),.018,'#9a7a48');cel(p,'#eadfbe',{sd:.03,lw:.9});txt('FOUND',0,.105,.108,'#6a3a26',{st:false})},r||0)}
/* ---- poses: the same gesture for him, for the shadow and for the man ---- */
const HAT=(h,c=0,tall)=>{const C=tall?[.27,-.33,-.85]:[.33,-.31,.16],x=lerp(.09*h,C[0],c)+.24*Math.sin(Math.PI*c),y=lerp(-1.03-(tall?.35:.27)*h,C[1],c),r=lerp(.42*h,C[2],c),g_=(a,b)=>[x+a*Math.cos(r)-b*Math.sin(r),y+a*Math.sin(r)+b*Math.cos(r)],A=g_(.47,.13),B=tall?g_(.34,.16):g_(.3,.14);return{x,y,r,hand:[lerp(A[0],B[0],c),lerp(A[1],B[1],c)]}},
putHat=(o,h,c,tall,gl)=>{const H=HAT(h,c,tall),f=o.hf;o.nc=true;o.hf=()=>{if(f)f();tf(H.x,H.y,1,()=>dwarfHat(o,0,.25,0),H.r);fist(H.hand[0],H.hand[1],.12,lerp(-1,-.2,c),gl,0)}},REST=[[-.36,-.195],[.41,-.185]],H_=(a,b,k)=>[a,b].map((h,i)=>[lerp(REST[i][0],h[0],k),lerp(REST[i][1],h[1],k)]),
GES={// u: seconds since it began; returns a pose
  offer:u=>{const k=E(u,0,.28)*(1-E(u,1.2,1.5));return{hands:H_(REST[0],[.62,-.5],k),lean:.07*k,hd:.02*k}},
  wave:u=>{const k=E(u,0,.25)*(1-E(u,1.25,1.5));return{hands:H_(REST[0],[.6+.1*Math.sin(u*13)*k,-.78],k),hd:-.04*k}},
  lift:(u,q_)=>{const k=E(u,.12,.5)*(1-E(u,1.3,1.62)),a=E(u,0,.16)*(1-E(u,1.6,1.8));return{hands:H_(REST[0],HAT(k,0,q_).hand,Math.max(a,k)),hat:k,hd:.06*k,lean:.05*k}},
  bow:u=>{const k=E(u,0,.42)*(1-E(u,1.0,1.4));return{hands:H_([-.3,-.3],[.2,-.34],k),lean:.42*k,hd:.22*k,lk:[.6,.6*k]}},
  pound:u=>{const a=E(u,0,.2),b=E(u,.27,.38),c=E(u,.5,.72);return{hands:H_(REST[0],[lerp(.46,.56,b),lerp(-.86,-.36,b)],a*(1-c)),lean:(-.05*(1-b)+.1*b)*a*(1-c),hd:.08*b*(1-c)}}},
GKEY={keeper:'offer',smith:'pound',alch:'lift',warden:'wave',curator:'bow'},GLEN={offer:1.55,wave:1.55,lift:1.85,bow:1.45,pound:.75};
// one blow at the anvil that lands T seconds after it began
const blowH=(u,T)=>{const h=u<=0?.03:u<T?lerp(.03,.78,u/T):.78+.25*Math.min(1,(u-T)/.28);return h%1};
/* ---- the five meetings. g: seconds since the button; q the man's pose, qs the shadow's ---- */
const ACT={
  keeper(m,g,dt){const q=m.q,s=m.qs,a=E(g,.35,.65)*(1-E(g,2.55,2.8)),b=E(g,1.15,1.45)*(1-E(g,2.55,2.8)),j=g>1.45&&g<2.5?Math.sin((g-1.45)*12)*.055:0;/* the shadow holds out its hand, as the miner has shown it, and after a moment he takes it */
    s.hands=H_(REST[0],[.6,-.5+j],a);q.hands=H_(REST[0],[.6,-.5+j],b);s.lean=.1*a;q.lean=.1*b-.05*E(g,.6,.8)*(1-E(g,1.15,1.4));s.look=[1,g>.6&&g<1.2?.2:0];q.est=g<1.9?'wide':'open';q.lk=g>.6&&g<1.45?[.9,.8]:[1,0];if(m.h<1.45&&g>=1.45)snd('tock',.5,.8,m.x);
    // both bow at once, and their helmets meet
    const u=g-3.02,w=u<0?E(g,2.78,3.02):0,k=u>0?Math.exp(-u*7)*Math.cos(u*17):0;q.lean+=.2*w-.12*k;s.lean+=.2*w-.12*k;q.hd=s.hd=.26*w-.2*k;if(u>0)q.cp=s.cp=[-.03*k,-.07*Math.abs(k),-.16*k];if(u>0)q.est=u<.35?'squint':'happy';if(u>.5&&u<1.3){q.hd=-.05+.04*Math.sin(g*19)}if(m.h<3.02&&g>=3.02){snd('dagH',.3,.7,m.x);snd('thud',.4,1.4,m.x);dustUp(MO.du,(m.x+m.sx)/2,1.0,.1,4,.35,0)}return g>4.3?g-4.3:0},
  smith(m,g){const q=m.q,s=m.qs,L=m.bl_||(m.bl_=[]);m.sx=m.s0;/* each press is a blow of the shadow, and he answers it; after the third they go on by themselves */
    const last=L[L.length-1],hit=(A,T)=>{let h=.03;for(const b of A)if(g>=b[0])h=blowH(g-b[0],b[1]);return h};if(m.pn>=3&&!m.du&&last&&g>last[0]+1.15){m.du=1;m.t2=g+.9;let t=g+.1,D=.42;for(let i=0;i<8;i++){L.push([t,D]);m.an.push([t+D*.92,D]);t+=D*1.84;D*=.93}m.end=t+.2}
    s.smh=hit(L);q.smh=hit(m.an);s.look=[.8,.5];q.est=m.pn===1&&g<L[0][0]+.95?'wide':undefined;
    for(const b of L)if(!b[2]&&g>=b[0]+b[1]){b[2]=1;dustUp(MO.du,AN,.36,.1,3,.28,0);snd('thud',.16,1.7,AN)}for(const b of m.an)if(!b[2]&&g>=b[0]+b[1]){b[2]=1;snd('ham',.62,1+.04*(R0()-.5),AN);MO.sp={t:MO.t,n:(MO.sp?MO.sp.n:0)+1}}
    if(m.du&&!m.ts&&g>m.t2){m.ts=1;moSay('smith',LN.two,2.7)}return m.du&&g>m.end?g-m.end:0},
  alch(m,g){const q=m.q,s=m.qs;Object.assign(s,GES.lift(Math.min(g-.35,3.35>g?1.25:9),1));s.look=g<.9?[-.7,-.2]:[1,0];const up=E(g,1.55,2.05),pop=E(g,3.3,3.42),k=up*(1-pop);q.est=g>.8&&g<1.6||g>2.75&&g<3.5?'wide':'open';q.lk=g>2.75&&g<3.3?[.4,-1.2]:g>3.6?[1,.1]:[1,-.5];
    if(g>1.35)Object.assign(q,{hands:H_(REST[0],HAT(k,0,1).hand,E(g,1.35,1.6)*(1-E(g,3.5,3.75))),hat:k,hd:.06*k,lean:.05*k});if(g>3.3&&g<3.7)s.hands=H_(REST[0],HAT(1-pop,0,1).hand,1-E(g,3.5,3.7)),s.hat=1-pop;if(m.h<3.4&&g>=3.4){snd('puff',.5,1.2,m.x);snd('flap',.4,.8,m.x)}if(m.h<3.85&&g>=3.85)moSay('alch',LN.clap,2.4);return g>5?g-5:0},
  curator(m,g){const q=m.q,s=m.qs,a=GES.bow(g-.85);Object.assign(s,GES.bow(g-.3));s.look=g<.7?[-.7,0]:[1,0];if(g<2.3)Object.assign(q,a);q.est=g<.9?'wide':undefined;const T=m.tg;
    if(g>2.3&&g<3.9){/* the sign comes out of his coat and goes round its neck */const o=E(g,2.35,2.7),c=E(g,2.9,3.35),r=E(g,3.45,3.75);q.hands=H_(REST[0],[lerp(lerp(.2,.44,o),.6,c),lerp(lerp(-.36,-.55,o),-.66,c)],E(g,2.3,2.45)*(1-r));q.lean=.13*c*(1-r);if(g>2.45&&g<3.5)q.sg=1;if(g>=3.5)T.on='sh'}
    if(m.h<3.55&&g>=3.55){snd('equip',.35,1.3,m.x);moSay('curator',LN.cur,2.4)}
    return g>6.1?g-6.1:0},
  warden(m,g){const q=m.q,s=m.qs;if(g<1.8){Object.assign(s,GES.wave(g-.3));s.look=g<.8?[-.7,0]:[1,0]}
    else if(g<3.1){/* it waves right before his eyes */const k=E(g,1.8,2.1)*(1-E(g,2.9,3.1));m.sx=lerp(m.s0,m.s0-.06,k);s.hands=H_(REST[0],[.56+.05*Math.cos(g*15),-.84+.17*Math.sin(g*15)*k],k);s.lean=.12*k;s.look=[1,0]}
    else if(g<4.05){const k=E(g,3.2,3.4)*(1-E(g,3.8,4.0));s.look=[-1,0];s.hd=-.05*k;s.hands=[[lerp(-.34,-.56,k),lerp(-.2,-.5,k)],[lerp(.44,.58,k),lerp(-.3,-.5,k)]];s.y=.04*k}
    else{/* round behind him, and back to back */const w=ozU(g,4.05,5.2);m.sx=lerp(m.s0,m.x-.5,ease(w));m.sf=-1;s.mw=w<1?.9:0;s.fr=g*10;s.look=[1,0];const l=E(g,5.25,5.75);s.lean=-.13*l;s.hd=.16*l;q.lean=-.07*l;m.e=1-E(g,5.75,6.25);}
    if(m.h<6.35&&g>=6.35)moSay('me',LN.ward,2.4);if(g>8.5){m.st='sleep';return 0}return 0}};
// what each of them does while he waits for the morning
function idle(m){const q=m.q={},t=MO.t+m.k*2.1;if(m.n==='warden'){q.zz=1;q.hd=.2+.03*Math.sin(t*2.1);q.lean=.05+.03*Math.sin(t*.8);q.hands=[[-.34,-.2],[.44,-.3]];q.hx=(x,y)=>{if(m.held)tf(x,y+.02,1,()=>{lantern(0,0,.8,m.lamp>.5);if(m.lamp>.02)lglow(0,.14,.5,'#ffc060',.45*m.lamp)})};return q}
  // on a wide screen the others are in the picture too: they look up to where the black cloud comes from
  if(MO.ph==='cloud'&&m.n!=='keeper'){const k=E(MO.u,.35,.6)*(1-E(MO.u,5.2,5.8)),d=Math.sign(GX-m.x);if(k>0){if(m.n!=='smith')m.f=d;q.est=MO.u<3?'wide':'open';q.lk=[.5*d*m.f,-1.1];q.hd=-.1*k}}
  if(m.n==='smith'&&m.st==='home'){const c=smithClock();q.smh=c%1;const n=Math.floor(c-.78);if(MO.sn!==undefined&&n!==MO.sn)MO.sp={t:MO.t,n};MO.sn=n;return q}
  if(m.st==='wait'||m.st==='home'){const d=P.x-m.x;if(MO.ph==='walk'&&Math.abs(d)<3.2&&Math.abs(d)>.3&&m.n!=='smith')m.f=Math.sign(d)}return q}
/* ---- time ---- */
function go(ph){MO.ph=ph;MO.u=0;MO.h=-1}
const at=x=>MO.h<x&&MO.u>=x;
const held=()=>MO.ph==='night'||MO.ph==='cloud'||MO.ph==='bell'||MO.ph==='out'||MO.ph==='talk'||MO.ph==='all'||MO.ph==='note'||MO.gs&&MO.gs.u<GLEN[MO.gs.k]||MO.hpx||MEN.some(m=>m.st==='run'||m.st==='rise'||m.st==='greet'&&m.n==='keeper'&&m.g<4.9);
function hop(b,w,v,dt){const m=Math.abs(w)>.02;if(m||b.hp>0){b.hp=(b.hp||0)+dt*3.6;const k=b.hp%1;if(b.hp>=1){b.hp=m?b.hp%1:0;snd('paw',.08,1.5,b.x)}b.y=.17*Math.sin(Math.PI*(b.hp?k:0))*Math.min(1,v/3);b.hv=b.hp?Math.cos(Math.PI*k):0;b.sq=b.hp&&(k<.14||k>.88)?.5:0}else{b.y*=Math.exp(-dt*12);b.hv=0;b.sq=(b.sq||0)*Math.exp(-dt*10)}b.mv=m;if(m)b.x+=Math.sign(w)*Math.min(Math.abs(w),v*dt)}
const JN=1.02,NQ={end:10.6},BUSY=['run','rise','greet','lie'],row=()=>MO.bl.filter(b=>b.st==='row'||b.st==='come');
function ballStep(b,dt){b.lx=P.x;b.ly=-.5;if(b.st==='cage')return;if(b.a<1)b.a=Math.min(1,b.a+dt*4);if(b.st==='flat'){/* it flows together to a spot, and out of that he grows */b.t+=dt;b.sq=2.9*ease(Math.min(1,b.t/.11));if(b.t>=.11){const m=b.m;b.st='gone';Object.assign(m,{st:'rise',gr:0,v:1,e:0,sx:m.s0,sf:Math.sign(m.x-m.s0)})}return}
  if(b.st==='row'||b.st==='come'){const R=row(),i=R.indexOf(b),t=P.x-(MO.rw+.66*i)*(MO.mf||1),w=t-b.x;if(P.roll&&!b.ro&&MO.rt>.1+.12*i&&MO.rt<.5+.12*i){b.ro=.001}if(b.ro){b.ro+=dt;const u=clamp(b.ro/.42,0,1);b.rl=TAU*ease(u);b.y=.22*Math.sin(Math.PI*u);b.x+=Math.sign(w||1)*Math.min(Math.abs(w),6*dt);if(b.ro>.42){b.ro=0;b.rl=0}return}
    if(Math.abs(w)>(b.mv?.06:.3)){b.f=Math.sign(w);hop(b,w,clamp(Math.abs(w)*3.4,1.4,8),dt)}else{b.f=Math.sign(P.x-b.x)||1;hop(b,0,0,dt)}return}
  if(b.st==='run'){const m=b.m,w=m.s0-b.x;b.lx=m.x;b.ly=.3;b.f=Math.sign(w)||b.f;if(b.t===undefined)b.t=0;b.t+=dt;/* it stops short first: those boots! */if(b.t<.45){hop(b,0,0,dt);b.f=Math.sign(m.x-b.x)||1;b.y=.12*Math.sin(Math.PI*clamp((b.t-.05)/.3,0,1));return}hop(b,w,6.2,dt);if(Math.abs(w)<.03){b.st='flat';b.t=0;b.y=0;b.hv=0;snd('puff',.55,.8,m.s0);snd('swL',.4,.7,m.s0);dustUp(MO.du,m.s0,.03,.3,7,.6,0)}}}
function manStep(m,dt){m.h=m.g;m.q=idle(m);m.qs={look:[1,0]};if(m.sm>0)m.sm+=dt*.8;
  const near=Math.abs(P.x-m.x);
  if(m.st==='wait'){if(MO.ph==='walk'&&P.mv&&near<2.45&&(P.x-m.x)*P.face<0&&!MEN.some(q=>BUSY.includes(q.st))){const b=MO.bl.find(b=>b.m===m);if(b&&b.st==='row'){b.st='run';b.t=0;m.st='run';const d=m.sd_=Math.sign(P.x-m.x)||1;if(m.n!=='smith'){m.f=d;m.s0=m.x+d*1.02}MO.stp=1;P.mv=false;snd('eff',.2,1.7,b.x);
    /* a black man is about to shoot up right before his nose: he hops back from it */const w=m.s0+d*(m.n==='smith'?1.3:.98);if((P.x-w)*d<0)MO.hpx={t:-.42,x0:P.x,x1:w,d:-d}}}return}
  if(m.st==='run'){if(m.n!=='warden'){m.q.est='wide';if(m.n!=='smith')m.q.lk=[1,.5]}return}
  if(m.st==='rise'){m.gr+=dt/.5;m.e=E(m.gr,.6,1);const k=E(m.gr,.1,.45);if(m.n!=='warden'){m.q.est='wide';m.q.lean=-.1*k;m.q.lk=[1,-.2];if(m.n!=='smith')m.q.hands=H_([-.42,-.3],[.5,-.42],k)}if(m.n==='keeper'){const u=E(m.gr,.1,.8);m.x=lerp(m.x0,15.36,u);if(u>0&&u<1){m.q.mw=.8;m.q.fr=-m.gr*6}}if(m.gr>=1){m.gr=1;m.st='stand';m.g=-1;m.t=0;m.xa=m.x}return}
  if(m.st==='stand'){m.t+=dt;const k=1-E(m.t,.2,.6);if(m.n!=='warden'){m.q.est=m.t<1.4?'wide':'open';m.q.lean=-.1*k;if(m.n!=='smith')m.q.hands=H_([-.42,-.3],[.5,-.42],k)}m.qs.look=m.t>1&&(m.t*.5)%1<.35?[-.8,-.1]:[1,0];return}
  if(m.st==='greet'){m.g+=dt;const d=ACT[m.n](m,m.g,dt);if(d>0){m.st='lie';m.l=0;m.x1=m.sx}return}
  // home: it lies down where it stands, slides along the path to his boots, and as it gets there he feels it. From then on it does whatever he does
  if(m.st==='lie'){const l0=m.l,l=m.l+=dt,now=x=>l0<x&&l>=x,q=m.q;m.v=1-ozU(l,0,.58);m.sx=lerp(m.x1,m.x,E(l,.6,1.02));m.e=1-E(l,0,.4);m.al=lerp(.78,.46,E(l,3,4));if(l>JN)m.sf=m.f;if(now(.5)){snd('puff',.4,.7,m.sx);dustUp(MO.du,m.sx+.6,.03,.5,6,.4,0)}
    if(now(JN)){MO.joy=2.6;snd('tock',.55,.75,m.x);snd('land',.2,1.2,m.x);dustUp(MO.du,m.x,.03,.24,6,.45,0)}m.hy=.12*Math.sin(Math.PI*ozU(l,JN,JN+.3));
    if(m.n==='curator'){q.est=l<JN?'open':l<1.5?'wide':undefined;curEnd(m,l-.9,dt);if(l>7.2)home(m)}
    else{const w=E(l,1.45,1.7)*(1-E(l,2.5,2.75)),b=E(l,2.95,3.2)*(1-E(l,3.65,3.95)),s=Math.sign(m.lx-m.x)||1;q.est=l<JN?'open':l<1.7?'wide':l<2.9?'happy':'open';q.lk=l>.5&&l<2.9?[.6,1.1]:[1,0];if(l>JN+.25&&l<4.05)m.f=1;q.hd=.14*E(l,.5,.8)*(1-E(l,2.5,2.8))+.16*b;q.lean=.2*b;q.kn=.9*b;if(m.n==='smith'?l>2.85&&l<4.05:l>3.0&&l<4.05)m.f=s;if(m.n==='smith'&&l<=2.85||l>=4.05)m.f=m.f0;if(l>3.3&&l<3.6)q.est='squint';
      if(m.n==='smith'){if(l<2.85||l>=4.05){const u=l-1.55;q.smh=u>0?blowH(u,.5):.03+0;if(now(2.05)){snd('ham',.6,1,AN);MO.sp={t:MO.t,n:(MO.sp?MO.sp.n:0)+1}}}}else q.hands=H_(REST[0],[.7+.04*Math.sin(l*13)*w,-.44+.085*Math.cos(l*13)*w],w);
      if(l>3.35&&m.lamp>0)blowOut(m);if(m.n==='keeper'&&now(1.75))moSay('keeper',LN.lift,2.3);if(l>4.2)home(m)}m.qs=q;if(m.v<=0&&l>JN)m.sf=m.f;return}
  if(m.st==='home'||m.st==='sleep'){if(m.st==='home'){const w=m.x0-m.x;if(!m.all&&Math.abs(w)>.02){m.x+=Math.sign(w)*Math.min(Math.abs(w),1.7*dt);m.f=Math.sign(w);m.fr=(m.fr||0)+dt*9.5;if(m.n!=='smith'){m.q.mw=.8;m.q.fr=m.fr}}m.qs=m.q;m.sx=m.x;m.sf=m.f;m.v=0;m.al=.46;m.hy=0}else{m.sx=m.x-.5;m.sf=-1;m.qs={lean:-.13,hd:.16+.02*Math.sin(MO.t*2),look:[1,0]};m.q.lean=-.07;m.e=0}}}
const blowOut=m=>{m.lamp=0;m.sm=.01;snd('puff',.35,1.5,m.x)},home=m=>{m.st='home';m.v=0;m.sf=m.f;if(m.lamp>0)blowOut(m)};
// the director: whoever lies on the ground has no neck. The sign drops where it hung, and he hangs it where there is one
function curEnd(m,l,dt){const q=m.q,T=m.tg;if(T.on==='sh'&&m.v<.97)Object.assign(T,{on:'fl',t:0,x:m.s0});if(T.on==='fl'){T.t+=dt;if(T.t>.3){T.on='gr';snd('tock',.5,1,T.x)}}
  const a=E(l,1.75,2.15),z=E(l,4.6,5.0),d=E(l,2.2,2.55)*(1-E(l,2.75,3.1)),h=E(l,3.2,3.6),w=a>0&&a<1||z>0&&z<1,b=E(l,5.25,5.5)*(1-E(l,5.85,6.1)),D=m.sd_||-1;m.x=m.x0+D*.5*(a-z);m.f=l>4.55?1:D;q.mw=w?.8:0;q.fr=l*11;
  if(l>.5&&l<1.7){q.est='wide';q.lk=l<1.15?[.8,1]:[.1,1.2];q.hd=.06+.1*E(l,1.15,1.3)}if(l>1.7&&l<3.3)q.lk=[.8,1];q.lean=.36*d+.2*b;q.kn=1.1*d+.9*b;q.hd=(q.hd||0)+.12*d+.16*b;if(l>5.5&&l<5.9)q.est='squint';
  if(T.on!=='me'&&l>2.2)q.hands=H_(REST[0],[lerp(.5,.16,h),lerp(-.13-.35*E(l,2.75,3.1),-.66,h)],E(l,2.2,2.5));if(l>2.62&&T.on==='gr'){T.on='hand';snd('equip',.3,1.5,m.x)}if(T.on==='hand')q.sg=1;if(l>3.6&&T.on==='hand'){T.on='me';moSay('curator',LN.done,2.2)}if(l>5.65&&m.lamp>0)blowOut(m)}
function moStep(dt){const sp=MO.fast>0?2.4:1;if(MO.fast>0)MO.fast-=dt;dt*=sp;MO.t+=dt;EV_.t=MO.t;MO.h=MO.u;MO.u+=dt;const u=MO.u,L=MEN[0];
  if(P.mv&&!held())MO.mf=P.face;if(P.roll){if(!MO.ro_){MO.ro_=1;MO.rt=0}MO.rt+=dt}else MO.ro_=0;
  SAY=TSAY=null;sayStep(dt);if(MO.bt!==undefined){MO.bt+=dt;MO.B.forEach(b=>birdStep(b,dt))}for(let i=MO.nt.length;i--;)if((MO.nt[i].t+=dt)>1.5)MO.nt.splice(i,1);for(let i=MO.so.length;i--;){const q=MO.so[i];q.t+=dt;if(q.t>q.T){MO.so.splice(i,1);continue}q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=1-2*dt;q.vy-=.9*dt}dustStep(MO.du,dt);
  {const s=MO.mf||1,e=MO.cx===undefined?9:s>0?P.x-MO.cx:MO.cx+VW-P.x;MO.rw=MO.act&&e<1.5+.5*row().length?Math.max(1,e+.55):1}
  for(const m of MEN)manStep(m,dt);{let a=null;for(const m of MEN)if(m.st==='stand'||BUSY.includes(m.st)){const d=Math.abs(P.x-m.x)+(m.st==='stand'?9:0);if(!a||d<a.d)a={m,d}}MO.act=a&&(BUSY.includes(a.m.st)||Math.abs(P.x-a.m.x)<4.2)?a:null}
  {const H=MO.hpx;if(H){H.t+=dt;const u=clamp(H.t/.3,0,1);if(H.t>0){P.x=lerp(H.x0,H.x1,ease(u));P.face=H.d;MO.py=.2*Math.sin(Math.PI*u);if(u>=1){MO.hpx=null;MO.py=0;snd('step',.3,.9,P.x)}}}}for(const b of MO.bl)ballStep(b,dt);if(MO.gs)MO.gs.u+=dt;
  const q=L.q;
  if(MO.joy>0)MO.joy-=dt;
  if(MO.ph==='night'){if(at(1.5))snd('rustle',.5,.6,GX);if(u>1.7){q.lk=[1,0];q.hd=-.05;q.est='wide'}if(u>2.5){go('cloud');MO.bt=0;BIRDS.forEach((b,i)=>{if(b[0]>7&&!TI.bird[i])TI.bird[i]={t0:TI.now()+.35+Math.abs(b[0]-GX)*.09,dir:b[0]<GX?-1:1}});snd('flap',.9,.8,GX);snd('swM',.5,.6,GX)}}
  else if(MO.ph==='cloud'){const k=E(u,.28,.5)*(1-E(u,5.0,5.7)),s=E(u,2.9,3.4);if(u<1.6&&Math.floor(u*9)!==Math.floor(MO.h*9))snd('flap',.5,.8+.5*R0(),GX);q.hands=H_([-.36,-.9],[.38,-.9],k);q.kn=1.5*k*(1-.8*s);q.hd=.2*k*(1-s)-.1*s*k;q.lean=.12*k*(1-s);q.est=u<.5?'wide':u<2.7?'squint':'open';if(u>2.9)q.lk=[.4,-1.1];q.y=0;if(u>2.2&&Math.floor(u*2.2)!==Math.floor(MO.h*2.2))snd('tweet',.3,1.1+.5*R0(),GX+2*(R0()-.5));
    const hb=MO.hb;if(u>3.3&&!hb)MO.hb={t:0};if(hb){hb.t+=dt;hb.u=E(hb.t,0,.9)}if(at(4.5))moSay('keeper',LN.bird,1.8);if(u>6.6)go('bell')}
  else if(MO.ph==='bell'){if(at(.25)||at(.75))snd('bell',.5,1.5);if(MO.hb&&u>.3){MO.hb.o=(MO.hb.o||0)+dt}if(u>.55){L.f=-1;q.est='open'}MO.lit=E(u,1.0,1.5);if(at(1.0))snd('lift',.5,1,GX);if(at(1.65))snd('gate',.6,1,GX);MO.gate=E(u,1.7,2.3);if(u>2.4){go('out');P.x=GX;P.face=-1}}
  else if(MO.ph==='out'){const k=ozU(u,.35,1.35);P.x=lerp(GX,12.55,k);P.face=u<1.5?-1:1;P.mv=k>0&&k<1;P.fr=(P.fr||0)+(P.mv?dt*9:0);MO.lit=1-E(u,.9,1.5);MO.cap=1;if(u>1.7){P.mv=false;go('talk');moSay('keeper',LN.pip,1.5)}}
  else if(MO.ph==='talk'){if(u<1.7){q.est='wide';q.lean=.1;q.hands=H_(REST[0],[.6,-.56],E(u,0,.2)*(1-E(u,1.4,1.7)))}else if(u<3.5)q.est='happy';if(at(1.6))moSay('me',LN.wait,2);if(u>3.5&&u<4.2)q.lk=[1,.7],q.hd=.08;if(u>4.2&&u<6.9){q.lk=[.2,1.2];q.hd=.24}if(at(4.1))moSay('keeper',LN.ran,2.1);
    if(u>6.3){/* he turns round to the cage and shows him */P.face=1}if(at(6.5))moSay('me',LN.slow,2.3);MO.eyes=u>6.9?(u-6.9)/1:0;if(u>7){q.est='wide'}
    if(at(8.5)){const b=MO.bl.find(b=>b.m===L);Object.assign(b,{st:'run',t:-.35,x:GX,y:0,f:1,a:0});L.st='run';go('walk')}}
  else if(MO.ph==='walk'){/* the others come out as soon as he goes */const c=MO.bl.filter(b=>b.st==='cage');if(c.length&&(MEN[0].st==='home'||Math.abs(P.x-GX)>2.3)){/* (also when he leaves those two standing: they go where he goes) */MO.ct=(MO.ct||0)+dt;if(MO.ct>.22){MO.ct=0;Object.assign(c[0],{st:'come',x:GX,y:0,a:0});snd('paw',.2,1.3,GX)}}else if(!c.length&&MO.gate>0&&Math.abs(P.x-GX)>.9)MO.gate=Math.max(0,MO.gate-dt*1.6);for(const b of MO.bl)if(b.st==='come')b.st='row';
    if(!MO.act&&!MO.say&&!MO.q.length&&!P.roll&&MEN.every(m=>m.st==='home'||m.st==='sleep')){MO.w_=(MO.w_||0)+dt;if(MO.w_>1)allHome()}else MO.w_=0}
  else if(MO.ph==='all')allStep(dt);else if(MO.ph==='note')noteStep(dt);else if(MO.ph==='free'){MO.day=E(u,0,2);if(P.mv)MO.gone=1;if(at(2.5)&&!MO.gone){snd('tweet',.4,1.4,P.x);MO.pj=MO.t-.3}}
  /* the street is still; with each of them who is whole again its music comes back */{const n=MEN.filter(m=>m.st==='home'||m.st==='sleep').length,w=MO.ph==='free'?1:MO.ph==='all'||MO.ph==='note'?.22:MO.ph==='walk'&&n?.25+.11*n:0;MO.mu+=(w-MO.mu)*Math.min(1,dt*.9);if(MO.mu<.004&&!w)MO.mu=0}
  street(dt);wall();camStep(dt);btnStep()}
// whoever is meeting his shadow is no gap to walk through: the miner comes up to the two and no further
function wall(){if(MO.ph!=='walk'||MO.hpx)return;for(const m of MEN)if(m.st==='stand'||BUSY.includes(m.st)){const d=m.sd_||(m.n==='keeper'?-1:1),w=m.n==='keeper'?12.6:m.s0+d*(m.n==='smith'?1.3:.98);if((P.x-w)*d<0&&(P.x-m.x)*d>-.3){P.x=w;if(P.mv){P.mv=false;if(P.roll)P.roll=null}}}}
/* ---- what else lives in the street ---- */
// the hens make room for whoever meets there, and for all of them at the end
const HN=[0,0,0];
function street(dt){const L=[],a=MO.act;if(a)L.push([Math.min(P.x,a.m.x0,a.m.s0)-.75,Math.max(P.x,a.m.x0,a.m.s0,a.m.lx||0)+.55]);if(MO.ph==='all'||MO.ph==='note')L.push([P.x-VW/2-.8,P.x+VW/2+.8]);
  HENS.forEach((x,i)=>{const c=x+Math.sin(TI.t*.35+i*2)*.35;for(const [p,q] of L)if(c>p-.3&&c<q+.3){if(!HN[i]){HN[i]=c-p<q-c&&p>1.2?-1:1;TI.ck[i]=TI.now();if(c>camX&&c<camX+VW)snd('cluck',.35,1,c)}HENS[i]=x+HN[i]*1.7*dt;return}HN[i]=0})}
const henW=(px,py,s,t,f,ce)=>{const x=camX+px/U,i=HN.findIndex((d,i)=>d&&Math.abs(HENS[i]-x)<.5);KEEP.chicken(px,py,s,t,i<0?f:HN[i],ce)};
/* ---- all here? ---- */
// [which place on his left (-) or right, how far in front, which way he looks]: on a narrow phone they stand closer, so that all of them are in the picture
const SLO={smith:[-1,0,1],warden:[-2,.1,1],keeper:[1,.07,-1],alch:[2,0,-1],curator:[3,.1,-1]},SLOT={};
function slots(){const k=clamp((VW-4.5)/2,0,1);for(const n in SLO){const [i,y,f]=SLO[n],a=Math.abs(i)-1;SLOT[n]=[Math.sign(i)*(lerp(.84,1.05,k)+a*lerp(.69,.95,k)),y,f]}}
function allHome(){go('all');slots();P.mv=false;P.target=P.goal=null;P.face=1;MO.pc=P.x;const e=VW/2+.6,late={keeper:0,smith:.1,alch:.8,curator:1.6,warden:2.3};for(const m of MEN){const s=SLOT[m.n][0],d=m.x-P.x;if(Math.abs(d)>e||Math.sign(d)!==Math.sign(s))m.x=P.x+Math.sign(s)*(e+late[m.n]);m.to=P.x+s;m.all=1}}
function pipAsk(v){snd('pip',v,1,P.x);MO.ask=MO.t;MO.nt.push(...[0,1,2].map(i=>({t:-i*.26,i,x:P.x+.2,y:1.75})))}
function walkIn(m,dt){const w=m.to-m.x,a=Math.abs(w),q=m.q;m.yo=SLOT[m.n][1];if(a>.02){m.x+=Math.sign(w)*Math.min(a,1.5*dt);m.f=Math.sign(w);m.fr=(m.fr||0)+dt*9.5;if(m.n!=='warden'){q.mw=1;q.fr=m.fr}}else m.f=SLOT[m.n][2];return a<=.02}
function allStep(dt){const u=MO.u;if(at(.15)){MO.pj=MO.t;snd('tweet',.3,1.5,P.x)}if(at(.55))pipAsk(.5);if(at(1.1))snd('pip',.28,.94,P.x+3);if(at(1.25))snd('pip',.22,1.06,P.x-3);MO.sg=u>1.1&&u<2.1?Math.abs(Math.sin(u*14)):0;let ok=true;for(const m of MEN){m.st=m.st==='sleep'?'sleep':'home';m.q=m.n==='warden'?m.q:{};if(u>1.5){const d=walkIn(m,dt);ok=ok&&d}else ok=false;sideShade(m)}if(ok&&u>2.5){MO.ok+=dt;if(MO.ok>.5)go('note')}else MO.ok=0}
// the one who sleeps is pushed along by his shadow
function sideShade(m){if(m.st!=='sleep'){m.qs=m.q;m.sx=m.x;m.sf=m.f;m.v=0;return}m.sx=m.x-m.f*.68;m.sf=m.f;const mv=Math.abs(m.to-m.x)>.02;m.e=1;m.v=1;m.qs={hands:[[.34,-.5],[.5,-.44]],lean:mv?.2:.05,mw:mv?1:0,fr:m.fr,look:[.7,mv?0:-.3]};m.q.lean=mv?-.16:-.06}
function noteStep(dt){const u=MO.u,n=MO.nu;MO.sg=0;const Q=k=>WHO[k].q;for(const m of MEN)if(n===undefined||n<NQ.end){m.q=m.n==='warden'&&!(n>4.3)?idle(m):{};m.f=SLOT[m.n][2];m.yo=SLOT[m.n][1];sideShade(m)}
  if(n===undefined){if(MO.t-MO.ask>3.6)pipAsk(.34);for(const k of ['smith','keeper','alch','curator'])Q(k).lk=[1,-.15];return}
  MO.nu+=dt;const N=MO.nu,be=a=>n<a&&N>=a;if(be(.3)){snd('pip4',.6,1,P.x);MO.nt.push({t:0,i:3,x:P.x-.45,y:1.02})}if(be(1.25)){for(const b of MO.B)if(b.st==='sit'){b.st='fly';b.t=-.5*b.k;b.T=3.4+1.2*b.k}snd('flap',.9,1,P.x);snd('flap',.7,1.2,P.x+1);snd('tweet',.5,1.2,P.x);MO.pj=MO.t}
  // the hats come off before the boy who went back down for them. And he takes off his
  const off=(a,z)=>ozU(N,a,a+.8)*(1-ozU(N,z,z+.7)),pose=(q,k,tall)=>{const h=E(k,.12,.5),c=E(k,.42,1);Object.assign(q,{hands:H_(REST[0],HAT(h,c,tall).hand,E(k,0,.15)),hat:Math.max(.001,h),hc:c,hd:.18*c,lean:.05*c})},h=off(1.9,7.6),ha=off(3.1,7.8);
  if(N<1.9)for(const k of ['smith','keeper','alch','curator'])Q(k).lk=[.4,-1.1],Q(k).est=N>1.2?'wide':'open';if(h>0)pose(Q('keeper'),h);{const q=Q('alch');if(N>1.9&&N<3.1){q.hands=H_(REST[0],[.4,-.88],E(N,2.0,2.3));q.lk=[N<2.6?1:-.6,.1];q.est=N<2.7?'wide':'open'}if(ha>0)pose(q,ha,1)}
  {const k=ease(off(1.95,7.6)),q=Q('curator');q.lean=.34*k;q.hd=.2*k;q.hands=H_([-.3,-.3],[.2,-.34],k)}{const k=ease(off(1.9,7.6)),q=Q('smith');q.hd=.2*k;q.lean=.07*k}
  {const m=WHO.warden,q=m.q,s=m.qs,k=ease(off(2.6,7.4));if(k>0){/* his shadow takes off his cap for him */s.hands=H_([-.3,-.3],[.57,lerp(-.84,-1.06,k)],Math.min(1,k*2.5));s.lean=.1*Math.min(1,k*2);s.look=[1,-.3]}m.capUp=k;m.capA=N>2.5&&N<7.9;if(N>4.3){m.held=0;q.est=N<4.6?'blink':N<7?'wide':'open';q.lk=N<5.1?[.9,0]:N<5.6?[.6,-1.1]:N<6.3?[-1,-.2]:[1,0];if(N>5.6&&N<6.5)q.hd=-.1;if(be(4.3)){blowOut(m);snd('eff',.3,1,m.x)}}
    if(be(5.7))moSay('warden',LN.miss,2.1);if(be(7.9))moSay('smith',LN.food,2.2);if(N>8){const b=E(N,8.3,8.6)*(1-E(N,10,10.4));for(const k of ['smith','keeper','curator','alch','warden']){const z=Q(k);z.est='happy';z.hd=(z.hd||0)-.05*b+.045*b*Math.sin(N*17+k.length*2)}}
    if(N>8){const l=N-8;m.v=1-ozU(l,0,.58);m.e=1-E(l,0,.4);m.sx=lerp(m.x-m.f*.68,m.x,E(l,.6,1.02));m.hy=.1*Math.sin(Math.PI*ozU(l,JN,JN+.3));m.al=.7}}
  if(be(NQ.end)){WHO.warden.st='home';WHO.warden.hy=0;MO.nu=undefined;for(const m of MEN){m.all=0;m.yo=0}go('free');if(MO.onEnd)MO.onEnd()}}
/* ---- he himself ---- */
function myLook(){const o={nsh:1},s=MO.gs,p=MO.pj!==undefined?MO.t-MO.pj:9;let up=P.roll?1:0;if(MO.ph==='talk'&&MO.u>6.4&&MO.u<8.8){const k=E(MO.u,6.4,6.7)*(1-E(MO.u,8.3,8.6));o.hands=H_(REST[0],[.66,-.5],k)}if(MO.ph==='talk'&&MO.u<3.6||MO.joy>0)o.st='happy';
  if(s&&s.u<GLEN[s.k]){const q=GES[s.k](s.u);Object.assign(o,{hands:q.hands,hd:q.hd,lean:q.lean});if(q.hat>0){putHat(o,q.hat,0,0,'#8a6040');up=1}}
  if(MO.nu!==undefined){const N=MO.nu;if(N<1.5){const k=E(N,0,.22)*(1-E(N,1.2,1.5));o.hands=H_(REST[0],[.4,-.66],k);o.st=N>.25&&N<1.1?'squint':'open';o.hd=-.12*k;o.mo=.35*E(N,.2,.3)*(1-E(N,1.05,1.2));o.lk=[.5,-.9*k]}else o.st=N<2.2?'open':'happy';
    if(N>2.9&&N<5.1){const q=GES.lift((N-2.9)*.84);Object.assign(o,{hands:q.hands,hd:q.hd,lean:q.lean});if(q.hat>0){putHat(o,q.hat,0,0,'#8a6040');up=1}}}
  if(MO.ph==='free'&&MO.u>1.1&&MO.u<5&&!P.mv&&!MO.gone){const v=MO.u,k=E(v,1.1,1.5)*(1-E(v,4.3,4.7)),w=E(v,1.9,2.15)*(1-E(v,3.3,3.6));o.lk=[.6,1.1*k];o.hd=.17*k;o.st=v>2?'happy':'open';if(w>0)o.hands=H_(REST[0],[.6+.1*Math.sin(v*13)*w,-.74],w)}
  if(MO.cap){MO.up=(MO.up||0)+((up||p<.35?1:0)-(MO.up||0))*.22;const e=ease(MO.up);if(e<.04)o.hf=()=>{AR.pipArt(.02,-1.2,.5,1,{sg:pipSg(),hd:.1*Math.sin(MO.t*1.3),br:1})}}return o}
const pipSg=()=>MO.ask!==undefined&&MO.t-MO.ask<.85?Math.abs(Math.sin((MO.t-MO.ask)*11)):0;
function notes(){for(const n of MO.nt){if(n.t<0)continue;const a=Math.min(1,n.t*6,(1.5-n.t)*2);if(a<=0)continue;g.save();g.globalAlpha=a;tf(X(n.x+n.i*.3+.1*n.t),GY-(n.y+n.i*.16+.2*n.t)*U,U*(n.i===3?.5:.36),()=>{g.lineJoin='round';const Q=new Path2D('M.1 .3V-.5L.5-.6V-.36L.2-.28V.34'),O=EL(.02,.33,.17,.12);for(const [c,w] of [['#2b1d16',.13],['#ffeec2',0]]){g.strokeStyle=c;g.fillStyle=c;if(w){g.lineWidth=w;g.stroke(Q);g.stroke(O)}g.fill(Q);g.fill(O)}},-.08);g.restore()}}
const me_=mine=>{MO.dm=1;KEEP.drawPlayer(mine);MO.dm=0;MO.ml=null};
function moPaint(mine){const vis=x=>X(x)>-1.6*U&&X(x)<SW+1.6*U;gateArt();for(const m of MEN)lampArt(m);
  // what lies on the ground first: his own shadow and the ones that are home
  const k=Math.ceil(U*.98*dpr),inn=MO.ph==='night'||MO.ph==='cloud'||MO.ph==='bell'?0:MO.ph==='out'?E(MO.u,.5,1.1):1,L=Object.assign(KEEP.playerLook(),myLook(),{face:P.face,fr:P.fr,mv:P.mv,mw:P.mw,jog:true,pack:true,lamp0:1});
  if(inn&&!P.roll){moShade(k=>drawChar(0,0,k,L),k);g.save();const z=U*.98/k;g.globalAlpha=.44*inn;g.transform(LBA[0]*z,LBA[1]*z,-LUP[0]*z,-LUP[1]*z,X(P.x),GY+.09*U);g.drawImage(sa,-BX*k,-BT*k);g.restore()}
  const sh=m=>m.st!=='wait'&&m.st!=='run';for(const m of MEN)if(sh(m)&&m.v<1&&vis(m.sx))manShade(m);
  const T=WHO.curator.tg;if(T.on==='gr'||T.on==='fl'){const u=T.on==='fl'?(T.t/.3)**2:1;tf(X(T.x),GY+lerp(-.43,.12,u)*U,U,()=>tagArt(0,-.08*u,1.05,1.25*u))}
  for(const b of row().reverse())moBall(b);
  for(const m of MEN.slice().sort((a,b)=>(a.yo||0)-(b.yo||0))){if(!vis(m.x)&&!vis(m.sx))continue;const y=GY+(Yp+(m.yo||0)-(m.hy||0))*U,o=moLook(m,m.q,m.f);if(m.capUp>0&&m.n==='warden')o.nc=true;if(m.n==='curator'&&T.on==='me'){const h=o.hf;o.hf=()=>{if(h)h()};}
    tf(X(m.x),y,U,()=>shadowE(0,0,.36,.055,.26,'#2a1810'));if(m.n==='smith'&&o.smh!==undefined&&Math.abs(m.x-m.x0)<.02)tf(X(m.x),y,U*.9,()=>smMetal(o.smh,0));if(sh(m)&&m.v>=1&&m.st==='sleep'&&!m.capA)manShade(m);drawChar(X(m.x),y,U*(m.n==='smith'?.9:MS),o);
    if(m.n==='curator'&&T.on==='me')tagArt(X(m.x)+.06*U*m.f,y-.5*U*MS,U*.9,0);if(sh(m)&&m.v>=1&&m.st!=='sleep')manShade(m);if(m.n==='curator'&&T.on==='sh')tagArt(X(m.sx)+.06*U*m.sf,y-.5*U*MS,U*.9,0);
    if(m.capUp>0){const c=m.capUp;tf(X(m.x)+(lerp(0,-.1,c))*U*m.f,y-(.78+.14+.3*c)*MS*U,U*MS,()=>{g.scale(m.f,1);dwarfHat(NPCS.warden,0,.14,0)},-.25*c*m.f)}
    if(m.capA&&m.v>=1)manShade(m);
    if(m.n==='warden'&&m.q.zz){for(let i=0;i<2;i++){const u=(MO.t*.42+i*.5)%1;g.save();g.globalAlpha=Math.sin(Math.PI*u)*.9;tf(X(m.x)+(.34+.2*u)*U*m.f,y-(1.15+.45*u)*U,U*lerp(.8,1.3,u),()=>txt('z',0,0,.28,ACO.say,{st:true,stw:OLW*1.1}));g.restore()}}}
  if(MO.sp&&MO.t-MO.sp.t<.36)tf(X(WHO.smith.x0),GY+.06*U,U*.9,()=>smSparks(.78+(MO.t-MO.sp.t)/1.25*1,0,MO.sp.n,1));
  if(MO.hb&&MO.hb.u>0&&!(MO.hb.o>1.2)){const m=MEN[0],o=MO.hb.o||0,a=MO.hb.u,w=a<1||o>0?Math.sin(MO.t*25):null,x=m.x+.02-(1-a)*.9+o*1.4,h=1.36*MS+Yp*-1+(1-a)*1.3+o*1.9-.5*.36*(m.q.kn||0)*.2;AR.pipArt(X(x),GY-h*U,U*.4,o>0?1:-1,{w,hd:.15*Math.sin(MO.t*2)})}
  for(const b of MO.bl)if(b.st==='run'||b.st==='flat')moBall(b);
  if(MO.ph==='night'||MO.ph==='cloud'||MO.ph==='bell');else if(MO.ph==='out'&&MO.u<.62){g.save();const q=new Path2D();q.rect(X(GX-.44),GY-1.24*U,.88*U,1.24*U);g.clip(q);me_(mine);g.globalAlpha=1-E(MO.u,.05,.6);g.fillStyle='#22140c';g.fill(q);g.restore()}else{tf(X(P.x),GY+.1*U,U,()=>{if(!P.roll)shadowE(0,0,.4,.06,.28,'#2a1810')});g.save();g.translate(0,-(MO.py||0)*U);me_(mine);g.restore();
    if(MO.cap&&MO.up>=.04){const e=ease(MO.up);AR.pipArt(X(P.x+.02*P.face),GY-(1.2*.98-.1+.35*e+(P.roll?.25:0))*U,U*.5,P.face,{w:Math.sin(MO.t*30),br:1,sg:pipSg()})}}
  if(MO.du.length)dustDraw(MO.du,'#b9986a');for(const B of MO.B)birdDraw(B);soot();notes();sayPaint()}
/* ---- the picture follows him, and whoever meets him is in it ---- */
function camStep(dt){const a=MO.act,len=TOWN.len;let c=P.x;if(['night','cloud','bell','out','talk'].includes(MO.ph))c=MO.ph==='night'||MO.ph==='cloud'&&MO.u<4?14.05:13.4;else if(a){const m=a.m,l=m.st==='lie'||m.st==='greet',lo=Math.min(m.x,m.s0,P.x)-.5,hi=Math.max(m.x+(l?.95:.5),m.s0+.5,P.x+.5),L=Math.min(m.x,m.s0)-.5,H=Math.max(m.x+(l?.95:.5),m.s0+.5);c=hi-lo<=VW?clamp((lo+hi)/2,hi-VW/2,lo+VW/2):clamp(P.x,H-VW/2,L+VW/2)}else if(MO.ph==='all'||MO.ph==='note'){const N=MO.nu,k=clamp((6.4-VW)/1.8,0,1);c=P.x+(MO.ph==='all'?MO.u>2.3&&!(MO.ok>.1)?-.62:0:N===undefined||N<4.1||N>9.9?.27:-.5)*k}else c+=clamp(P.face,-1,1)*-.25;
  const t=clamp(c-VW/2,0,len-VW);if(MO.cx===undefined)MO.cx=t;MO.cx+=(t-MO.cx)*Math.min(1,dt*(MO.ph==='walk'&&!a?lerp(1.8,6,clamp((MO.t-(MO.ca||0))/1.4,0,1)):(MO.ca=MO.t,3.2)));camX=MO.cx}
/* ---- one button: he greets, and at the end the note ---- */
function btnWhat(){if(MO.ph==='note'&&MO.nu===undefined)return'note';const a=MO.act;if(!a||MO.gs&&MO.gs.u<GLEN[MO.gs.k]+.1)return'';const m=a.m;if(m.st==='stand'&&m.t>.55&&Math.abs(P.x-m.x)<4)return m.n;if(m.n==='smith'&&m.st==='greet'&&m.pn<3&&m.an.length&&m.g>m.an[m.an.length-1][0]+m.an[m.an.length-1][1]+.05)return'smith';return''}
const glove=()=>tf(0,-.04,.92,()=>{cel(SP([-.3,.62,-.34,.2,-.46,-.1,-.36,-.2,-.2,-.02,-.16,-.5,-.02,-.58,.02,-.1,.06,-.62,.2,-.62,.18,-.08,.28,-.52,.4,-.46,.34,.05,.3,.34,.26,.62]),'#8a6040',{sd:.1,lw:1.2});cel(RPB([-.36,.5,.34,.5,.36,.78,-.38,.78],.02,.02,5),'#82483a',{sd:.05,lw:1.1})}),
ICN={keeper:glove,warden:glove,curator:glove,alch:()=>tf(-.1,.36,1.28,()=>dwarfHat({},0,0,0),-.12),smith:()=>tf(-.34,.42,1.35,()=>hammer(.62),-.95),note:()=>tf(-.1,.06,.84,()=>{g.lineJoin='round';const Q=new Path2D('M.1 .3V-.5L.5-.6V-.36L.2-.28V.34'),O=EL(.02,.33,.17,.12);for(const [c,w] of [['#2b1d16',.13],['#ffeec2',0]]){g.strokeStyle=c;g.fillStyle=c;if(w){g.lineWidth=w;g.stroke(Q);g.stroke(O)}g.fill(Q);g.fill(O)}})};
function btnStep(){const w=btnWhat(),b=$('mob');if(!b)return;const h=MO.ph!=='walk'&&MO.ph!=='free'?1:0;if(MO.hd!==h){MO.hd=h;document.body.classList.toggle('mohd',!!h)}if(MO.bw!==w){MO.bw=w;b.style.display=w?'flex':'none';if(w){MO.b0=performance.now();const s=b.offsetWidth;round(b,s,'gold');paintIcon(ensureCv('mob'),()=>ICN[w](),Math.round(.9*icoPx(s)))}}}
function press(){const w=MO.bw;if(!w||performance.now()-MO.b0<120)return;if(w==='note'){MO.nu=0;btnStep();return}const m=WHO[w],k=GKEY[w];MO.gs={k,u:0};P.face=Math.sign(m.sx-P.x)||P.face;P.mv=false;P.target=P.goal=null;if(m.st==='stand'){m.st='greet';m.g=0;m.h=-1;m.xa=m.x;m.pn=0;m.an=[];m.bl_=null;m.du=0;m.ts=0}
  if(w==='smith'){m.pn++;const L=m.bl_||(m.bl_=[]),T=.5;L.push([m.g+.12,T]);m.an.push([m.g+.12+T+.12,.46])}btnStep()}
/* ---- on and off ---- */
const KEEP={},EV_=EVE.EV;
const KD=e=>{if((e.code==='Space'||e.code==='KeyJ'||e.code==='Enter')&&MO.bw){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)press()}else if((e.code==='Space'||e.code==='Enter')&&held())MO.fast=.5},PD=e=>{const q=e.target;if(q&&q.closest&&q.closest('#mob')){e.preventDefault();e.stopImmediatePropagation();press()}else if(held()&&(!q.closest||!q.closest('button')))MO.fast=.6};
function moOn(o){if(MO.on)return;Object.assign(KEEP,{hens:HENS.slice(),drawPlayer,playerLook,townFolk,update,nearest,tapWorld,plume,talkTick,askTick,roofCat,townAmbient,chicken,sayKeep,drawMySay,drawTownSay,musTick,drawChar,smMetal,smSparks,smithBeat});EV_.z=1;EV_.cy=0;
  Object.assign(MO,{on:1,t:0,gate:0,lit:0,eyes:0,cap:0,up:0,B:PER.map((_,i)=>birdNew(i)),so:[],du:[],q:[],say:null,act:null,gs:null,bt:undefined,hb:null,cx:undefined,mf:-1,nu:undefined,day:0,ask:undefined,pj:undefined,sp:null,sg:0,bw:'',hpx:null,py:0,joy:0,ok:0,gone:0,mu:0,nt:[],onEnd:o&&o.end});go('night');
  for(const m of MEN)Object.assign(m,{st:'wait',x:m.x0,f:m.f0,sx:m.s0,sf:1,v:1,gr:1,e:0,q:{},qs:{},lamp:1,sm:0,g:-1,h:-1,yo:0,all:0,back:0,pn:0,an:[],bl_:null,du:0,dn:0,capUp:0,held:1,tg:{on:''}});MO.bl=MEN.map(m=>({k:m.k,m,st:'cage',x:GX,y:0,f:1,lx:0,e:1}));
  MO.tm=TMEN[0].x;TMEN[0].x=-99;window.__smX=-99;P.x=11.95;P.face=1;P.mv=false;P.target=P.goal=null;P.roll=null;cur=null;
  if(!$('mob')){const s=document.createElement('style');s.textContent='#mv,#rl{transition:opacity .25s}body.mohd #mv,body.mohd #rl{opacity:0!important;pointer-events:none!important}body.mohd #mv *{pointer-events:none!important}#mob{display:none;position:fixed;left:0;right:0;margin:0 auto;width:88px;height:88px;bottom:calc(env(safe-area-inset-bottom) + 46px);z-index:5}@media (max-width:340px){#mob{bottom:calc(env(safe-area-inset-bottom) + 22px)}}@media (orientation:landscape) and (max-height:520px){#mob{width:66px;height:66px;bottom:calc(env(safe-area-inset-bottom) + 14px)}}';document.head.appendChild(s);const b=document.createElement('button');b.id='mob';b.className='btn gold fsk';b.setAttribute('aria-label','Greet');document.body.appendChild(b)}
  playerLook=()=>{const l=myLook();if(MO.dm)MO.ml=l;return Object.assign(KEEP.playerLook(),l)};drawPlayer=m=>{if(m||scene!=='town'){KEEP.drawPlayer(m);return}moPaint(m)};talkTick=()=>{};askTick=()=>{};chicken=henW;townAmbient=()=>{TI.bf=[]};/* it is too early for the butterflies, and the cat has seen what sits on her roof */roofCat=(x,y,s,t,l,w,e,a)=>KEEP.roofCat(x,y,s,t,l,w,e,MO.bt>.4?1:a);/* the smith of every other day, his iron and his sparks, are not there: he is one of the five today */drawChar=(x,y,s,o)=>{const l=MO.dm&&MO.ml;if(l){MO.ml=null;for(const k of ['st','lk','hd','mo'])if(l[k]!==undefined)o[k]=l[k];if(o.st==='happy')o.wr=.55}if(!o||!(o.anv>50))KEEP.drawChar(x,y,s,o)};smMetal=(h,a)=>{if(!(a>50))KEEP.smMetal(h,a)};smSparks=(h,a,n,b)=>{if(!(a>50))KEEP.smSparks(h,a,n,b)};smithBeat=()=>{if(WHO.smith.st==='home'&&!WHO.smith.all)KEEP.smithBeat()};musTick=(l,h)=>KEEP.musTick((l===undefined?1:l)*MO.mu,h);drawMySay=()=>{SAYR=null};drawTownSay=()=>{};sayKeep=w=>scene==='town'?moKeep():KEEP.sayKeep(w);nearest=()=>scene==='town'?null:KEEP.nearest();tapWorld=()=>{};plume=(...a)=>{if(scene==='town'&&MO.day<1){if(MO.day<=0)return;g.save();g.globalAlpha*=MO.day;KEEP.plume(...a);g.restore();return}KEEP.plume(...a)};
  update=dt=>{if(scene==='town'&&held()){mvUpd();fxTick(dt);rT+=dt}else KEEP.update(dt);moStep(dt)};addEventListener('keydown',KD,true);addEventListener('pointerdown',PD,true)}
function moOff(){if(!MO.on)return;MO.on=0;MO.hpx=null;HENS.splice(0,3,...KEEP.hens);HN.fill(0);({drawPlayer,playerLook,townFolk,update,nearest,tapWorld,plume,talkTick,askTick,roofCat,townAmbient,chicken,sayKeep,drawMySay,drawTownSay,musTick,drawChar,smMetal,smSparks,smithBeat}=KEEP);removeEventListener('keydown',KD,true);removeEventListener('pointerdown',PD,true);TMEN[0].x=MO.tm;window.__smX=undefined;$('mob').style.display='none';document.body.classList.remove('mohd');MO.hd=0}
window.MOR={MO,MEN,WHO,on:moOn,off:moOff,step:moStep,go,press,held,tap(){if(held())MO.fast=.6}};
})();
