/* ---- section two: The Long Evening (docs/ON_PAPER.md, E1 to E21). A hall under the mole's mine whose coal has burned for fifty years like a sun just before it goes down.
   The file is fetched when it is needed and runs inside the game's own scope (X(…) in new/evening/, later the way down from the giant's kitchen), so everything of the game can be used here; what it lays over the game's own functions it takes off again in evOff().
   He is the figure of the fights here (aNew, aPlayer): walking, a blow, a held blow and the roll are the very same. What is new is the jump (#fju), and that one can stand on things.
   EV: on · y how high his boots are, vy · g what he stands on (null: in the air) · cx, cy the picture's left edge and how far it has risen · e how far he has come, 0 to 1 · wr the wires · bd the birds · fl ash in the air
   The pictures are painted by world/src/eve.js; the sun always stands at the right and low, so every shadow on the ground is the thing itself laid down to the left (EVS). He throws none. ---- */
(()=>{
const LEN=54,EVS=[1.75,-.42],SHC='#3b173a',
// how he jumps: up to JH units; less when the finger lets go early. CO after an edge he can still jump, BF a press that came too early waits
JH=1.55,GU=23,GD=31,V0=Math.sqrt(2*GU*JH),CO=.09,BF=.13,VMAX=12,
// the things on the way: [picture, width and height of it in units, the tops one can stand on: from, to, height (and height at the other end)]
TH={d1:[2.9,2,[[-1.3,1.3,1.2]]],d2:[2.2,3.1,[[-.95,.95,2.35]]],c1:[1.4,1.5,[[-.42,.42,.78]]],c2:[2.3,2.3,[[.05,.83,.74],[-.76,.05,1.5]]],cart:[2.1,1.7,[[-.9,.92,1.08]]],tip:[2.5,1.9,[[-1.05,.5,.66,1.4]]],pole:[1.5,4.3,[]]},
// what stands where, from the dark end to the light
ST=[['c1',5.2],['pole',7.1],['cart',9.3],['d1',12.6],['pole',14.1],['c2',17.3],['d2',19.8],['pole',21.1],['tip',24.6],['c1',26.9],['pole',28.2],['d1',30.6],['d2',33],['pole',35.2],['cart',38.2],['c2',40.6],['pole',42.2]],
WY=3.56,WX=.44,EV={on:0,e:0,y:0,vy:0,g:0,cx:0,cy:0,t:0},IM={},SIL={},R0=mulb(5);
const need=['sun','far','mid','gnd','roof','near','bird','d1','d2','c1','c2','cart','tip','pole','gate'];
const evLoad=()=>Promise.all(need.map(n=>IM[n]?1:new Promise((ok,no)=>{const m=new Image();m.onload=()=>{IM[n]=m;ok()};m.onerror=()=>no('eve/'+n);m.src='eve/'+n+'.webp'})));
/* ---- what one can stand on ---- */
const PL_=[];for(const [k,x] of ST)for(const [a,b,h,h1] of TH[k][2])PL_.push({a:x+a,b:x+b,h,h1:h1??h});
const PO=ST.filter(q=>q[0]==='pole').map(q=>q[1]),WR=PO.slice(1).map((x,i)=>({a:PO[i]+WX,b:x+WX,s:.14*(x-PO[i]),d:0,v:0,at:.5,n:0}));
const plY=(p,x)=>lerp(p.h,p.h1,clamp((x-p.a)/(p.b-p.a),0,1)),
  // the wire: where it hangs at x; somebody who stands on it pulls it down, and afterwards it swings
  wrY=(w,x)=>{const u=(x-w.a)/(w.b-w.a);return WY-4*w.s*u*(1-u)-w.d*(u<w.at?u/w.at:(1-u)/(1-w.at))};
/* ---- the birds on the wire ---- */
const BD=[];{const R=mulb(77);WR.forEach((w,i)=>{const n=[2,3,2,3,3][i]||2;for(let k=0;k<n;k++)BD.push({w:i,u:clamp((k+.7+R()*.5)/(n+.5),.12,.9),f:R()<.5?1:-1,s:.9+R()*.25,k:R()*9,st:'sit',t:0,x:0,y:0,hd:0,fl:R()*6})})}
const bSit=b=>{const w=WR[b.w],x=lerp(w.a,w.b,b.u);return [x,wrY(w,x)]};
function bUp(b,dir){if(b.st==='fly')return;const [x,y]=bSit(b);Object.assign(b,{st:'fly',t:0,x0:x,y0:y,x,y,dir,T:2.6+R0()*1.8,h:1+R0()*.9,sp:2.2+R0()*1.2});
  // it comes down again where there is room, on this wire or the next one
  const ws=[b.w,b.w,clamp(b.w+(R0()<.5?1:-1),0,WR.length-1)];for(let i=0;i<12;i++){const w=ws[i%3],u=.1+.8*R0();if(!BD.some(q=>q!==b&&q.w===w&&Math.abs(q.u-u)*(WR[w].b-WR[w].a)<.55)){b.w=w;b.u=u;break}}}
function bStep(dt){for(const b of BD){b.t+=dt;if(b.st==='sit'){const [x,y]=bSit(b);b.x=x;b.y=y;const d=A.p.x-x;/* they look after him: a bird turns round with a small hop, each in its own time */
    if(b.hp>0){const h=b.hp;b.hp=Math.max(0,h-dt);if(h>.1&&b.hp<=.1){b.f=-b.f}if(!b.hp)WR[b.w].v+=.12}else if(Math.abs(d)>.45&&Math.abs(d)<7&&Math.sign(d)!==b.f){b.hw=(b.hw===undefined||b.hw<=0?.12+.5*((b.k*7.3)%1):b.hw)-dt;if(b.hw<=0){b.hp=.2;b.hw=undefined}}else b.hw=undefined;if(Math.hypot(d,EV.y+.5-y)<.95||EV.g===null&&EV.vy<0&&Math.abs(d)<1.1&&EV.y>y-.3&&EV.y<y+2.4)bUp(b,d<0?1:-1)}
  else{const k=clamp(b.t/b.T,0,1),[x1,y1]=bSit(b),e=ease(clamp((k-.35)/.65,0,1)),ox=b.x,ax=b.x0+b.dir*b.sp*Math.sin(Math.min(1,k*1.3)*Math.PI*.5)+.25*Math.sin(b.t*2.3),ay=b.y0+b.h*Math.sin(Math.PI*Math.min(1,k*1.15))*.9+.3;b.x=lerp(ax,x1,e);b.y=lerp(ay,y1,e);const v=(b.x-ox)/Math.max(dt,1e-3);if(Math.abs(v)>.5)b.f=Math.sign(v);b.fl+=dt*(k<.8?24:30);if(k>=1){b.st='sit';b.t=0;WR[b.w].v+=.35}}}}
// one bird, its feet at 0: body, tail, wing, head; w how the wing stands (-1 down, 1 up, null folded)
function bird(x,y,s,f,o){const c=o.c||'#33202f',dk=sh(c,.06),lt=hi(c,.06);tf(x,y,s,()=>{g.scale(f,1);const w=o.w,bb=.012*Math.sin(EV.t*2.1+(o.k||0)*3);
  if(w===null)[-.05,.07].forEach(a=>stk(SO([a,-.06,a+.012,0]),.9,OUT));
  g.save();if(w!==null)g.rotate(-.18);cel(SP([-.5,.12,-.36,-.06,-.26,-.22,-.14,-.4,.04,-.47-bb,.18,-.4,.25,-.24,.22,-.09,.06,-.01,-.13,-.02,-.3,.07,-.43,.16]),c,{sd:.07,lw:1});
  const hx=.14,hy=-.44-bb;tf(hx,hy,1,()=>{cel(SP([.15,-.06,.24,-.045,.3,0,.23,.03,.14,.045],.7),o.bk||'#a8734a',{sd:.012,lw:.8});cel(EL(.03,-.01,.165,.155),c,{sd:.05,lw:1});fl(CIR(.085,-.035,.042),o.ey||'#ffdca6');fl(CIR(.096,-.032,.024),'#140c12')},o.hd||0);
  if(w===null)cel(SP([-.34,.0,-.26,-.18,-.1,-.28,.06,-.22,.05,-.1,-.1,-.03]),lt,{sd:.03,lw:.75});else{const a=w*.62;cel(SP([.06,-.3,-.02,-.3-a*.5,-.16,-.32-a,-.36,-.3-a*1.12,-.3,-.26-a*.7,-.34,-.22-a*.5,-.22,-.2-a*.25,-.1,-.18]),lt,{sd:.04,lw:.85})}g.restore()})}
/* ---- he ---- */
const H0={};
const evLook=()=>{const p=A.p,o={};if(EV.g===null&&!p.roll){// in the air. Up: the rear leg has just pushed off, the knee before him is drawn up and his free arm swings up with it; at the top both boots are under him; down: they reach for the ground and the arm goes up
    const u=clamp(EV.vy/V0,-1,1),k=ease(clamp(EV.air>5?1:EV.air/.1,0,1)),r=Math.max(0,u),d=Math.max(0,-u),m=1-Math.abs(u),z=(a,b,c)=>a*r+b*m+c*d;
    o.ft=[[z(-.25,-.2,-.15),z(-.1,.02,-.09),z(.95,.6,-.05)],[z(.15,.17,.17),z(.11,.07,-.1),z(-.1,-.3,-.34)]];if(!p.sw&&!p.ch){const c=EV.h0||(EV.h0=[.16,-.2]);o.thr=[lerp(c[0],z(.6,.57,.56),k),lerp(c[1],z(-.34,-.42,-.72),k),0,0,0,0]}o.lean=z(.13,.05,-.07);o.hd=z(-.12,-.02,.14);o.lk=[.9,z(-.6,.2,.9)];if(d>.2)o.cp=[-.01,-.05*d,-.05*d];o.mv=false;o.mw=0;if(d>.95)o.st='wide'}
  else if(EV.ld>0){const k=Math.sin(Math.PI*Math.min(1,EV.ld/.22)*.75+.2)*EV.lk;o.kn=.72*k;o.lean=.12*k;o.hd=.08*k}
  return o};
const evJump=()=>{const p=A.p;if(p.roll||p.hurt>0||p.cast)return 0;if(EV.g===null&&EV.air>CO)return 0;EV.vy=V0;EV.g=null;EV.air=9;EV.jb=0;EV.hold=EV.jd;EV.cut=0;EV.pf=p.fr;snd('swL',.5,.78);snd('stS',.55,.9);if(EV.y<.05)dust(p.x-.12*p.face,.5,4,-p.face);return 1};
const dust=(x,w,n,d)=>dustUp(EV.du,x,EV.y+.03,w*.5,Math.round(n),.55,d||0);
function evWire(w){w.at=clamp((A.p.x-w.a)/(w.b-w.a),.06,.94);EV.g=w;EV.wt=0;EV.wv=Math.max(4,-EV.vy);EV.vy=0;w.v=0;snd('knk',.3,.7);
  const i=WR.indexOf(w);for(const b of BD)if(b.st==='sit'&&b.w===i)setTimeout(()=>EV.on&&bUp(b,b.x<A.p.x?-1:1),60+90*Math.abs(b.x-A.p.x))}
function evBody(dt){const p=A.p,x0=EV.px,y0=EV.y;EV.px=p.x;if(EV.ld>0)EV.ld=Math.max(0,EV.ld-dt);
  if(EV.jb>0){EV.jb-=dt;if(evJump())EV.jb=0}
  for(const w of WR)if(EV.g!==w){const a=-w.d*150-w.v*5;w.v+=a*dt;w.d+=w.v*dt;if(Math.abs(w.d)<.002&&Math.abs(w.v)<.02)w.d=w.v=0}
  if(EV.g&&WR.includes(EV.g)){// it takes him down and gives him back: harder when he lets himself fall from higher
    const w=EV.g;EV.wt+=dt;const T=.26,k=EV.wt/T,D=clamp(EV.wv*.06,.3,.62);w.d=D*Math.sin(Math.PI*Math.min(1,k));w.at=clamp((p.x-w.a)/(w.b-w.a),.06,.94);EV.y=wrY(w,p.x);if(k>=.96){EV.g=null;EV.air=9;EV.vy=Math.sqrt(2*GU*(EV.jd?2.25:1.6));EV.hold=0;EV.cut=1;w.v=6;snd('swL',.4,.9);snd('bell',.34,1);EV.bell=EV.t}return}
  if(EV.g!==null){// on the ground or on something: is it still under him?
    const q=EV.g;if(q&&(p.x<q.a-.12||p.x>q.b+.12)){EV.g=null;EV.air=0;EV.vy=0}else{EV.y=q?plY(q,p.x):0;return}}
  EV.air+=dt;if(EV.hold&&!EV.jd&&!EV.cut&&EV.vy>0){EV.cut=1;EV.vy*=.45}
  EV.vy=Math.max(-VMAX,EV.vy-(EV.vy>0?GU:GD)*dt*(p.roll?.45:1));if(p.roll&&EV.vy<-2.4)EV.vy=-2.4;const y=EV.y+EV.vy*dt;
  if(EV.vy<=0){let b=null,bh=-1;for(const q of PL_){if(p.x<q.a-.1||p.x>q.b+.1)continue;const h=plY(q,p.x),h0=plY(q,x0??p.x);if(y0>=h0-.02&&y<=h&&h>bh){b=q;bh=h}}
    for(const w of WR){if(p.x<w.a+.1||p.x>w.b-.1)continue;const h=wrY(w,p.x);if(y0>=h-.02&&y<=h&&h>bh){b=w;bh=h}}
    if(b&&WR.includes(b)){EV.y=bh;evWire(b);return}
    if(b||y<=0){const v=-EV.vy;EV.y=b?bh:0;EV.g=b||0;EV.vy=0;EV.ld=.22;EV.lk=clamp(v/9,.25,1);snd(b?'stS':'land',b?.5:clamp(v/16,.18,.5),b?.8:1.05);if(!b)dust(p.x,.8,4+v*.5);else if(v>5)snd('knk',.18,.8);return}}
  EV.y=y}
/* ---- the clock ---- */
function evStep(dt){EV.t+=dt;const p=A.p;let q=dt;if(A.stop>0){A.stop-=dt;q=0}if(q){A.t+=q;const f=p.fr;EV.hush=EV.g===null||EV.g&&WR.includes(EV.g);AQ.spd=EV.g===null?3.75:3.55;aPlayer(q);AQ.spd=H0.spd;if(EV.hush)p.fr=f;const n=Math.ceil(q/.0085);for(let i=0;i<n;i++)evBody(q/n);bStep(q);aSoons(q)}actHud();dustStep(EV.du,dt);
  {const e=clamp((p.x-3)/(LEN-7),0,1);EV.e+=(e-EV.e)*Math.min(1,dt*2.5)}
  // the picture: he stands a little left of the middle, for the light lies to the right; it only rises with him when he goes high
  EV.z=1-(SH>SW?.36:SH<520?.1:.16)*ease(clamp((EV.e-.5)/.5,0,1));VW=SW/U/EV.z;
  const top=(GY/EV.z-Math.max(60,hudBot?hudBot():60)/EV.z)/U-1.75,tx=clamp(p.x-VW*(.5-.09*p.face)+(p.mv||EV.g===null?.85*p.face*Math.min(1,Math.abs(p.vx)/3):0),0,LEN-VW),ty=Math.max(0,EV.y-top);if(EV.cx===null)EV.cx=tx;EV.cx+=(tx-EV.cx)*(1-Math.exp(-dt*4.6));EV.cy+=(ty-EV.cy)*(1-Math.exp(-dt*(ty>EV.cy?7:4)));camX=clamp(EV.cx,0,LEN-VW)}
/* ---- the picture ---- */
const tile=(im,w,f,x0,top,s)=>{const W=w*U*(s||1),H=W*im.height/im.width,y=GY+(EV.cy*Math.min(1,f)-top)*U;let x=-(((camX*f+x0)*U)%W);if(x>0)x-=W;for(;x<SW;x+=W)g.drawImage(im,x,y,W+.6,H)};
const thing=(k,x)=>{const [w,h]=TH[k],px=(x-camX)*U;if(px+w*U<0||px-w*U>SW)return;g.drawImage(IM[k],px-w/2*U,GY+(EV.cy+.045-h+.4)*U,w*U,h*U)};
// the outline of a thing, filled with the colour of a shadow: kept small, for it lies on the ground
const sil=k=>{if(SIL[k])return SIL[k];const im=IM[k],c=document.createElement('canvas');c.width=Math.ceil(im.width/2);c.height=Math.ceil(im.height/2);const x=c.getContext('2d');x.drawImage(im,0,0,c.width,c.height);x.globalCompositeOperation='source-in';x.fillStyle=SHC;x.fillRect(0,0,c.width,c.height);return SIL[k]=c};
const sc=document.createElement('canvas'),sx=sc.getContext('2d'),fa=document.createElement('canvas'),fx=fa.getContext('2d'),fb=document.createElement('canvas'),bx=fb.getContext('2d');
// all shadows go into one picture first: where two of them lie over one another it gets no darker
function shades(){const k=dpr*.62*EV.z,W=Math.ceil(SW*k-.01),H=Math.ceil((SH-GY+.4*U)*k);if(sc.width!==W||sc.height!==H){sc.width=W;sc.height=H}sx.setTransform(1,0,0,1,0,0);sx.clearRect(0,0,W,H);const gy=GY+EV.cy*U,y0=GY-.4*U;
  const lay=(im,w,h,x,foot)=>{const px=(x-camX)*U;sx.setTransform(k,0,EVS[0]*k,EVS[1]*k,px*k,(gy+.05*U-y0)*k);sx.drawImage(im,-w/2*U,(-h+foot)*U,w*U,h*U)};
  for(const [n,x] of ST){const [w,h]=TH[n];if(x-camX>-w&&x-camX-VW<h*EVS[0]+w)lay(sil(n),w,h,x,.4)}
  // the wire's own, and the birds' on it
  sx.strokeStyle=SHC;sx.fillStyle=SHC;sx.lineWidth=.035*U;sx.lineCap='round';for(const w of WR){if(w.b-camX<-1||w.a-camX>VW+8)continue;sx.setTransform(k,0,0,k,0,0);sx.beginPath();for(let i=0;i<=14;i++){const x=lerp(w.a,w.b,i/14),h=wrY(w,x);sx.lineTo((x-camX-EVS[0]*h)*U,gy+.05*U-y0-EVS[1]*h*U)}sx.stroke()}
  for(const b of BD){const X=(b.x-camX-EVS[0]*b.y)*U,Y=gy+.05*U-y0-EVS[1]*b.y*U;if(X<-U||X>SW+U)continue;sx.setTransform(k,0,EVS[0]*.5*k,k*.5,X*k,Y*k);sx.beginPath();sx.ellipse(0,-.12*U,.3*U,.2*U,0,0,TAU);sx.fill()}
  g.save();g.globalAlpha=.5;g.drawImage(sc,0,y0,SW,H/k);g.restore()}
// a figure in the light of this place: painted into a small picture of its own, multiplied with plum on the side away from the sun, and a thin bright edge towards it
function lit(px,py,l,t,r,b,fn,amb){const k=dpr*EV.z,W=Math.ceil((l+r)*U*k),H=Math.ceil((t+b)*U*k),X=Math.round((px-l*U)*k),Y=Math.round((py-t*U)*k);for(const c of[fa,fb])if(c.width<W||c.height<H){c.width=Math.max(c.width,W);c.height=Math.max(c.height,H)}
  for(const c of[fx,bx]){c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;c.clearRect(0,0,fa.width,fa.height)}
  fx.setTransform(k,0,0,k,-X,-Y);const g0=g;g=fx;try{fn()}finally{g=g0}fx.setTransform(1,0,0,1,0,0);fx.globalAlpha=1;
  bx.drawImage(fa,0,0);fx.globalCompositeOperation='multiply';const q=fx.createLinearGradient(W*.28,0,W*.72,-H*.12);q.addColorStop(0,amb||'#8c5a78');q.addColorStop(.55,'#d99a86');q.addColorStop(1,'#ffdcb0');fx.fillStyle=q;fx.fillRect(0,0,W,H);fx.globalCompositeOperation='destination-in';fx.drawImage(fb,0,0);
  const w=Math.max(1.5,.03*U*k);bx.globalCompositeOperation='destination-out';bx.drawImage(fa,-w,w*.16);bx.globalCompositeOperation='source-in';bx.fillStyle='#ffc98a';bx.fillRect(0,0,W,H);fx.globalCompositeOperation='source-atop';fx.globalAlpha=.92;fx.drawImage(fb,0,0);fx.globalAlpha=1;fx.globalCompositeOperation='source-over';
  g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(fa,0,0,W,H,X,Y,W,H);g.restore()}
// where the sun stands on the screen, and how large it is
// (hi: how much room there is between the ground and the rock above; on a phone on its side sun and bird are as large as fits)
const hiOf=()=>clamp((GY/U-1.5)/5.2,.5,1),sunAt=()=>{const e=EV.e,port=SH>SW,h=lerp(1,hiOf(),e);return [SW*lerp(port?.9:.86,port?.46:.5,e),GY+(EV.cy*.05-lerp(1.75,2.15*h,e))*U,lerp(1.1,2.15,e)*h*U]};
const DOT=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),q=x.createRadialGradient(64,64,0,64,64,64);[[0,1],[.2,.62],[.45,.26],[.75,.06],[1,0]].forEach(([a,b])=>q.addColorStop(a,`rgba(255,150,70,${b})`));x.fillStyle=q;x.fillRect(0,0,128,128);return c})();
function evDraw(){const S=[SW,SH,GY],z=EV.z;SW/=z;SH/=z;GY/=z;try{evPaint()}finally{[SW,SH,GY]=S;g.setTransform(dpr,0,0,dpr,0,0)}}
function evPaint(){const e=EV.e,[sX,sY,sR]=sunAt(),t=EV.t,hz=GY+(EV.cy-1.1)*U;g.setTransform(dpr*EV.z,0,0,dpr*EV.z,0,0);g.globalAlpha=1;
  // the air: plum over his head, embers where it ends
  {const q=g.createLinearGradient(0,0,0,hz);[[0,'#2c1634','#45203c'],[.3,'#54294a','#7c3446'],[.62,'#9a4547','#c85e40'],[1,'#d06a42','#f0904c']].forEach(([p,a,b])=>q.addColorStop(p,mix(a,b,e)));g.fillStyle=q;g.fillRect(0,0,SW,hz+2);g.globalAlpha=.55+.3*e;const r=sR*3.6;g.drawImage(DOT,sX-r,sY-r*.85,2*r,1.7*r);g.globalAlpha=1}
  {const s=sR*7/4.2*(1+.006*Math.sin(t*1.7));g.drawImage(IM.sun,sX-s,sY-s,2*s,2*s)}
  // before it, as large as a hill. Her eye follows whoever comes, and now and then it closes
  {const z=lerp(.86,1,e)*hiOf()*U,w=11.6*z,h=5.9*z,x=SW*(SH>SW?.43:.53)+(1-e)*9*U;if(x<SW){const y=GY+(EV.cy*.2-.5)*U-h*.95,c=(t*.19)%1,b=ease(c>.965?Math.min(1,Math.abs(c-.9825)/.0125):1),l=clamp(((A.p.x-camX)*U-x-2*z)/(6*U),-1,0);g.drawImage(IM.bird,x,y,w,h);
    tf(x+2.07*z,y+2.34*z,z,()=>{fl(EL(0,.01,.135,.115),'!rgba(42,20,28,.5)');if(b>.12){g.save();g.scale(1,b);fl(CIR(0,.01,.092),'!#160a10');g.restore();if(b>.6)fl(EL(-.034+l*.02,-.022,.026,.022),'!#fff0d6')}stk(SO([-.15,.0,-.07,lerp(.05,-.075,b),.03,lerp(.055,-.085,b),.12,lerp(.02,-.03,b),.16,.03]),.85,'!#2c161e');stk(SO([-.02,.082,.04,.07,.075,.03]),.5,'!#e08a4c')})}}
  tile(IM.far,20,.14,2,2.95);tile(IM.mid,24,.42,-1.2,5.28);
  {g.globalAlpha=.5;const r=sR*2.1;g.drawImage(DOT,sX-r,hz-r*.5,2*r,r);g.globalAlpha=1}
  tile(IM.gnd,20,1,0,.5);{const y=GY+(EV.cy+5.05)*U;if(y<SH){g.fillStyle='#46284a';g.fillRect(0,y,SW,SH-y)}}
  shades();
  if(camX<4){const w=4.6*U,h=6.6*U;g.drawImage(IM.gate,(-.55-camX)*U,GY+(EV.cy+.5)*U-h,w,h)}
  for(const [k,x] of ST)if(k==='pole')thing(k,x);
  for(const w of WR){if(w.b-camX<-1||w.a-camX>VW+1)continue;const q=new Path2D();for(let i=0;i<=22;i++){const u=i/22,x=lerp(w.a,w.b,u),b=EV.g===w||w.d?wrY(w,x):wrY(w,x);q.lineTo((x-camX)*U,GY+(EV.cy-b)*U)}g.lineCap=g.lineJoin='round';g.strokeStyle=OUT;g.lineWidth=.05*U;g.stroke(q);g.strokeStyle='#a5604c';g.lineWidth=.022*U;g.stroke(q)}
  for(const [k,x] of ST)if(k!=='pole')thing(k,x);
  for(const b of BD){const X=(b.x-camX)*U;if(X<-U||X>SW+U)continue;const fl_=b.st==='fly';bird(X,GY+(EV.cy-b.y-(b.hp>0?.1*Math.sin(Math.PI*b.hp/.2):0))*U,U*.62*b.s,b.f,{w:fl_?Math.sin(b.fl*1):null,k:b.k,hd:fl_?0:clamp((EV.y+.6-b.y)*-.14,-.2,.42)})}
  if(EV.du.length){g.save();g.translate(0,EV.cy*U);dustDraw(EV.du,'#c98a6c');g.restore()}
  {const p=A.p,px=(p.x-camX)*U,gy=GY;EV.nos=1;EV.up=(EV.up||0)+((EV.g===null&&!p.roll?.08:0)-(EV.up||0))*.3;const Y=EV.cy-EV.y-EV.up;lit(px,gy+Y*U,1.5,1.9,1.5,.35,()=>{g.translate(0,Y*U);aMinerAt(t)});EV.nos=0}
  /* (its crest lies behind the lowest buttons, on every screen) */tile(IM.near,22,1.25,6,-((SH-GY)/U-(SH>SW?1.75:.85))+.95);{const y=SH-((SH>SW?1.75:.85)-1.6)*U;if(y<SH){g.fillStyle='#22102a';g.fillRect(0,y,SW,SH-y)}}
  tile(IM.roof,20,.72,0,(GY/U)+EV.cy*.5+.35);
  // ash, as slow as snow; near the light it glows
  {const W=SW/U+2;for(const f of EV.fl){const x=((f.x-camX*f.z-t*f.v)%W+W)%W-1,y=((f.y+t*f.w)%1)*(SH/U+.6)-.3,X=x*U+Math.sin(t*f.q+f.x)*.1*U,Y=y*U,d=Math.hypot(X-sX,Y-sY)/U;g.globalAlpha=f.a;g.fillStyle=d<2.2?'#fff0dc':d<4.4?'#ffcfa6':'#d9a7a4';g.beginPath();g.ellipse(X,Y,f.r*U*1.7,f.r*U,.3*Math.sin(t*f.q),0,TAU);g.fill()}g.globalAlpha=1}}
/* ---- fingers and keys: the fight's own, and the jump ---- */
const PT=new Map(),btn=(c,on)=>{const e=$('fju');if(c==='jump'&&e)e.classList.toggle('dn',!!on)},
  dn=c=>{if(c==='jump'){EV.jd=1;EV.jb=BF;btn(c,1);if(evJump())EV.jb=0}else aPress(c)},up=c=>{if(c==='jump'){EV.jd=0;btn(c,0)}else aRel(c)},
  hit=(x,y)=>{const r=$('fju').getBoundingClientRect(),d=Math.hypot(x-r.left-r.width/2,y-r.top-r.height/2);const c=aHitT(x,y);if(d<r.width/2+10){if(!c)return 'jump';const q=$(ACTL.find(a=>a[1]===c)[0]).getBoundingClientRect();return d-r.width/2<Math.hypot(x-q.left-q.width/2,y-q.top-q.height/2)-q.width/2?'jump':c}return c},
  KY={Space:'jump',ArrowUp:'jump',KeyW:'jump'},
  LS=[['pointerdown',e=>{if(e.target.closest&&e.target.closest('#only button'))return;const c=hit(e.clientX,e.clientY);if(!c)return;PT.set(e.pointerId,c);dn(c);e.stopImmediatePropagation()}],
    ['pointermove',e=>{if(!PT.has(e.pointerId))return;const o=PT.get(e.pointerId),h=hit(e.clientX,e.clientY),c=h==='L'||h==='R'?h:o==='L'||o==='R'?null:o;if(o===c||o&&o!=='L'&&o!=='R')return;if(o)up(o);PT.set(e.pointerId,c);if(c)dn(c)}],
    ['pointerup',e=>{const c=PT.get(e.pointerId);PT.delete(e.pointerId);if(c)up(c)}],['pointercancel',e=>{const c=PT.get(e.pointerId);PT.delete(e.pointerId);if(c)up(c)}],
    ['keydown',e=>{const c=KY[e.code]||AK[e.code];if(!c)return;e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)dn(c)}],['keyup',e=>{const c=KY[e.code]||AK[e.code];if(c){e.stopImmediatePropagation();up(c)}}],['blur',()=>{for(const c of PT.values())if(c)up(c);PT.clear();['L','R','strike','jump'].forEach(up)}]];
function evLay(){const F=aFrame();U=F.u;GY=Math.round(F.gy);VW=SW/U;K=1;OLW=Math.min(3.4,U*.022);insets();actLayout();$('fp').style.display='none';
  // the jump stands over the strike, as large as the roll: the thumb rolls up to it
  const r=$('fst').getBoundingClientRect(),q=$('fgd').getBoundingClientRect(),e=$('fju'),w=Math.round(q.width),port=SH>SW;/* (never cssText: it would take away the picture that round() has laid on the button) */Object.assign(e.style,{position:'fixed',width:w+'px',height:w+'px',left:Math.round(port?r.left+(r.width-w)/2:q.left-w-12)+'px',top:Math.round(port?r.top-w-16:q.top)+'px',right:'auto',bottom:'auto'});round(e,w,'wood');e.style.visibility='visible';Object.assign(EV,{lw:SW,lh:SH,lu:U,ld_:dpr})}
/* ---- on and off ---- */
const KEEP={};
function evOn(){if(EV.on)return;Object.assign(KEEP,{update,render,hud,mvPlace,resize,playerLook,shadowE,snd,scene,LO});H0.spd=AQ.spd;
  if(!$('fju')){const b=document.createElement('button');b.id='fju';b.className='btn dark fsk';b.setAttribute('aria-label','Jump');b.innerHTML='<svg viewBox="0 0 40 40" width="62%" height="62%" style="display:block;margin:auto;pointer-events:none"><path d="M20 5.5 31.5 18.5 25.5 18.2 25 27 15 27 14.6 18.2 8.5 18.5Z" fill="#f0dcae" stroke="#2b1d16" stroke-width="2.6" stroke-linejoin="round"/><path d="M12 33.2Q20 30.6 28 33.2" fill="none" stroke="#2b1d16" stroke-width="5.4" stroke-linecap="round"/><path d="M12 33.2Q20 30.6 28 33.2" fill="none" stroke="#d9b98a" stroke-width="2.2" stroke-linecap="round"/></svg>';$('fui').appendChild(b)}
  LO={w:'pick',e:'',sp:[],pk:[],r:[]};A=aNew({phase:'fight',foes:[],lo:.9,hi:LEN-1.2,p:{x:2.4,face:1}});A.t=1;A.p.swEnd=-9;
  Object.assign(EV,{on:1,z:1,t:0,y:0,vy:0,g:0,air:0,cx:null,cy:0,e:0,ld:0,lk:0,jb:0,jd:0,du:[],px:undefined,bell:-9,fl:Array.from({length:SH>SW?46:60},()=>({x:R0()*20,y:R0(),z:.3+.9*R0(),v:.12+.25*R0(),w:.014+.02*R0(),q:.5+R0(),r:.012+.03*R0()*R0(),a:.35+.5*R0()}))});
  update=dt=>{if(SW!==EV.lw||SH!==EV.lh||U!==EV.lu||dpr!==EV.ld_)evLay();evStep(dt)};render=()=>evDraw();hud=()=>{};mvPlace=()=>{};resize=()=>{KEEP.resize();evLay()};
  {const h=KEEP.playerLook,s=KEEP.shadowE,n=KEEP.snd;playerLook=()=>Object.assign(h(),{lamp0:1},evLook());shadowE=(...a)=>{if(!EV.nos)s(...a)};snd=(k,...a)=>{if(EV.hush&&k==='stM')return;return n(k,...a)}}
  const b=document.body.classList;b.add('fgt','fin');$('fui').classList.remove('hide');$('mv').style.display='';LS.forEach(([n,f])=>addEventListener(n,f,true));resize();bStep(0)}
function evOff(){if(!EV.on)return;EV.on=0;LS.forEach(([n,f])=>removeEventListener(n,f,true));({update,render,hud,mvPlace,resize,playerLook,shadowE,snd,LO}=KEEP);AQ.spd=H0.spd;A=null;document.body.classList.remove('fgt','fin');$('fui').classList.add('hide');$('fju').style.visibility='hidden';resize()}
window.EVE={load:evLoad,on:evOn,off:evOff,EV,BD,WR,PL:PL_,ST};
})();
