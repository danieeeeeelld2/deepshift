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
const PL_=[];ST.forEach(([k,x],i)=>{for(const [a,b,h,h1] of TH[k][2])PL_.push({a:x+a,b:x+b,h,h1:h1??h,i})});
// every thing here is also a hiding place: hp how many blows it takes to go to pieces (0: it holds), gone, lit how much light from above lies on it (0..1)
const HS=ST.map(([k,x],i)=>({k,x,i,hp:k==='c1'?2:k==='c2'?4:0,gone:0,lit:0,jolt:0})),
// the old lanterns on the poles. A blow with the pickaxe makes sparks, and one of them burns
LT=HS.filter(h=>h.k==='pole').map(h=>({x:h.x-.42,i:h.i,y:2.02,on:0,l:0,a:0,v:0})),LTR=2.8;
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
  else if(EV.wl>0){const t=2.4-EV.wl,k=ease(clamp((t-.15)/.3,0,1))*(1-ease(clamp((t-1.85)/.25,0,1)));o.hd=.16*k+.03*Math.sin(t*4)*k;o.lk=[lerp(.2,.7,.5+.5*Math.sin(t*3.1)),1];o.lean=.06*k;o.st='open'}
  else if(EV.un>0&&!p.mv&&!p.sw&&!p.ch&&!p.roll&&p.hurt<=0){// a stranger's shadow at his boots: he looks down at it, and shakes it off his foot
    const t=2.6-EV.un,k=ease(clamp((t-.25)/.3,0,1))*(1-ease(clamp((t-2.3)/.3,0,1))),h=ease(clamp((t-1.15)/.22,0,1))*(1-ease(clamp((t-2.35)/.2,0,1))),w=Math.sin((t-1.15)*17);o.hd=.17*k;o.lk=[.5,1];o.lean=.05*k-.2*h;o.st='open';if(h>.01)o.ft=[[-.16,0,0],[lerp(.17,.44+.07*w,h),.27*h,(-.5+.4*w)*h]]}
  if(EV.prs>0){const k=Math.min(1,EV.prs*1.6);o.kn=(o.kn||0)+.95*k;o.hd=(o.hd||0)+.24*k;o.st='squint'}
  else if(EV.g!==null&&!(EV.un>0)&&EV.gz){const [x,y]=EV.gz;o.lk=[x,y];o.hd=(o.hd||0)+.13*y}
  return o};
// every post and every crate here throws a long shadow. He doesn't: he turns round and looks for it
function evWhere(dt){const p=A.p;if(EV.wl>0){EV.wl-=dt;if(p.mv||p.sw||p.ch||p.roll||EV.g===null||p.hurt>0)EV.wl=0;else if(EV.wl<=.35&&p.face<0)p.face=1;return}
  if(EV.sd.wh||EV.t<1.2||A.end||EV.un>0||SS.some(S=>S.e>.3&&Math.abs(S.x-p.x)<5))return;shSay('wh',"Where's my shadow?",2.1);if(!p.mv&&!p.sw&&!p.ch&&!p.roll&&EV.g===0){EV.wl=2.4;p.face=-1}}
// does this one come down over him at this moment?
const shOver=S=>{const p=A.p,r=(p.x-S.x)*S.f;return EV.y<.9&&S.st==='fall'&&S.lt<.5&&S.lean>.75&&S.lean<SQ.lean-.05&&r>-.1&&r<shReach(S)+.2};
// where he looks: at whoever is nearest in front of him, up into a tall one's face or down at two eyes on the ground
function evGaze(dt){const p=A.p,S=SS.filter(S=>S.e>.3&&S.st!=='gone'&&(S.x-p.x)*p.face>.2&&Math.abs(S.x-p.x)<5).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0],low=S&&(S.up<.5||S.st==='lie'||S.st==='over'||S.st==='spot'||S.lt>.5),t=S?[.9,low?.95:S.pk>0?.5:-1]:[0,0],z=EV.gz||(EV.gz=[0,0]),k=Math.min(1,dt*9);z[0]+=(t[0]-z[0])*k;z[1]+=(t[1]-z[1])*k;
  EV.prs=Math.max(0,(EV.prs||0)-dt*1.5);const u=SS.some(shOver)?1-.6*Math.min(1,lt(p.x)):0;EV.shd=(EV.shd||0)+(u-(EV.shd||0))*Math.min(1,dt*(u?22:7))}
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
function evStep(dt){EV.t+=dt;const p=A.p;let q=dt;aPopsUpd(dt);A.shake=Math.max(0,A.shake-dt*30);A.flash=Math.max(0,A.flash-dt);if(A.stop>0){A.stop-=dt;q=0}if(q&&A.slow>0){A.slow-=q;q*=AQ.slowK}if(!A.end&&EV.dk>0)EV.dk=Math.max(0,EV.dk-dt*1.6);if(q){A.t+=q;aParts(q);A.parts=A.parts.filter(z=>z.t<1.1);shStep(q);shLost(q);evGaze(q);evWhere(q);const f=p.fr;EV.hush=EV.g===null||EV.g&&WR.includes(EV.g);AQ.spd=EV.g===null?3.75:3.55;aPlayer(q);AQ.spd=H0.spd;if(EV.hush)p.fr=f;const n=Math.ceil(q/.0085);for(let i=0;i<n;i++)evBody(q/n);bStep(q);aSoons(q)}actHud();{const w=SS.some(S=>S.e>.3&&Math.abs(S.x-p.x)<8)||p.hp<p.max;EV.pl=w?1.5:Math.max(0,(EV.pl||0)-dt);const e=$('fp'),d=EV.pl>0?'':'none';if(e.style.display!==d)e.style.display=d}dustStep(EV.du,dt);dustStep(EV.dv,dt);
  {const e=clamp((p.x-3)/(LEN-7),0,1);EV.e+=(e-EV.e)*Math.min(1,dt*2.5)}
  // the picture: he stands a little left of the middle, for the light lies to the right; it only rises with him when he goes high
  EV.z=1-(SH>SW?.36:SH<520?.1:.16)*ease(clamp((EV.e-.5)/.5,0,1));VW=SW/U/EV.z;
  let tx;const top=(GY/EV.z-Math.max(60,hudBot?hudBot():60)/EV.z)/U-1.75,ty=Math.max(0,EV.y-top);tx=clamp(p.x-VW*(.5-.09*p.face)+(p.mv||EV.g===null?.85*p.face*Math.min(1,Math.abs(p.vx)/3):0),0,LEN-VW);if(EV.cx===null)EV.cx=tx;{const S=SS.filter(S=>S.st!=='in'&&S.up>.3&&S.st!=='gone'&&S.st!=='spot'&&S.st!=='mine'&&Math.abs(S.x-p.x)<VW-(S.ht||S.st==='toss'?.9:1.3)).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0];EV.cs=(EV.cs||0)+((S?(m=>{const e=clamp((VW-Math.abs(m-p.x))/2,.9,1.5);return clamp(m-tx,e,VW-e)-(m-tx)})(S.x+S.f*Math.sin(S.lean)*shLen(S)*.9):0)-(EV.cs||0))*Math.min(1,dt*4);{const Z=SS.find(S=>S.st==='mine'||S.st==='take');EV.cm=(EV.cm||0)+((Z?clamp(p.x-3-tx,-1.6,0):0)-(EV.cm||0))*Math.min(1,dt*3.2)}tx=clamp(clamp(tx-EV.cs+EV.cm,p.x-VW+1.05,p.x-1.05),0,LEN-VW)}EV.cx+=(tx-EV.cx)*(1-Math.exp(-dt*4.6));EV.cy+=(ty-EV.cy)*(1-Math.exp(-dt*(ty>EV.cy?7:4)));camX=clamp(EV.cx,0,LEN-VW)}
/* ---- the picture ---- */
const tile=(im,w,f,x0,top,s)=>{const W=w*U*(s||1),H=W*im.height/im.width,y=GY+(EV.cy*Math.min(1,f)-top)*U;let x=-(((camX*f+x0)*U)%W);if(x>0)x-=W;for(;x<SW;x+=W)g.drawImage(im,x,y,W+.6,H)};
const thing=(k,x)=>{const [w,h]=TH[k],px=(x-camX)*U;if(px+w*U<0||px-w*U>SW)return;g.drawImage(IM[k],px-w/2*U,GY+(EV.cy+.045-h+.4)*U,w*U,h*U)};
// the outline of a thing, filled with the colour of a shadow: kept small, for it lies on the ground
const sil=k=>{if(SIL[k])return SIL[k];const im=IM[k],c=document.createElement('canvas');c.width=Math.ceil(im.width/2);c.height=Math.ceil(im.height/2);const x=c.getContext('2d');x.drawImage(im,0,0,c.width,c.height);x.globalCompositeOperation='source-in';x.fillStyle=SHC;x.fillRect(0,0,c.width,c.height);return SIL[k]=c};
const sc=document.createElement('canvas'),sx=sc.getContext('2d'),fa=document.createElement('canvas'),fx=fa.getContext('2d'),fb=document.createElement('canvas'),bx=fb.getContext('2d');
// all shadows go into one picture first: where two of them lie over one another it gets no darker
function shades(){const k=dpr*.62*EV.z,W=Math.ceil(SW*k-.01),H=Math.ceil((SH-GY+.4*U)*k);if(sc.width!==W||sc.height!==H){sc.width=W;sc.height=H}sx.setTransform(1,0,0,1,0,0);sx.clearRect(0,0,W,H);const gy=GY+EV.cy*U,y0=GY-.4*U;
  const lay=(im,w,h,x,foot,l)=>{const px=(x-camX)*U;/* (light from above: as short as at noon) */sx.setTransform(k,0,EVS[0]*(1-l)*k,lerp(EVS[1],-.07,l)*k,px*k,(gy+.05*U-y0)*k);sx.drawImage(im,-w/2*U,(-h+foot)*U,w*U,h*U)};
  for(const z of HS){if(z.gone)continue;const x=z.x,[w,h]=TH[z.k];if(x-camX>-w&&x-camX-VW<h*EVS[0]+w)lay(sil(z.k),w,h,x,.4,ease(z.lit))}
  // the wire's own, and the birds' on it
  sx.strokeStyle=SHC;sx.fillStyle=SHC;sx.lineWidth=.035*U;sx.lineCap='round';for(const w of WR){if(w.b-camX<-1||w.a-camX>VW+8)continue;sx.setTransform(k,0,0,k,0,0);sx.beginPath();for(let i=0;i<=14;i++){const x=lerp(w.a,w.b,i/14),h=wrY(w,x);sx.lineTo((x-camX-EVS[0]*h)*U,gy+.05*U-y0-EVS[1]*h*U)}sx.stroke()}
  for(const b of BD){const X=(b.x-camX-EVS[0]*b.y)*U,Y=gy+.05*U-y0-EVS[1]*b.y*U;if(X<-U||X>SW+U)continue;sx.setTransform(k,0,EVS[0]*.5*k,k*.5,X*k,Y*k);sx.beginPath();sx.ellipse(0,-.12*U,.3*U,.2*U,0,0,TAU);sx.fill()}
  g.save();g.globalAlpha=.5;g.drawImage(sc,0,y0,SW,H/k);g.restore()}
// a figure in the light of this place: painted into a small picture of its own, multiplied with plum on the side away from the sun, and a thin bright edge towards it
function lit(px,py,l,t,r,b,fn,amb,over){const k=dpr*EV.z,W=Math.ceil((l+r)*U*k),H=Math.ceil((t+b)*U*k),X=Math.round((px-l*U)*k),Y=Math.round((py-t*U)*k);for(const c of[fa,fb])if(c.width<W||c.height<H){c.width=Math.max(c.width,W);c.height=Math.max(c.height,H)}
  for(const c of[fx,bx]){c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;c.clearRect(0,0,fa.width,fa.height)}
  fx.setTransform(k,0,0,k,-X,-Y);const g0=g;g=fx;try{fn()}finally{g=g0}fx.setTransform(1,0,0,1,0,0);fx.globalAlpha=1;
  bx.drawImage(fa,0,0);fx.globalCompositeOperation='multiply';const q=fx.createLinearGradient(W*.28,0,W*.72,-H*.12);const sh=(EV.shd||0)*(over?.45:0);q.addColorStop(0,mix(amb||'#8c5a78','#54325c',sh));q.addColorStop(.55,mix('#d99a86','#714468',sh));q.addColorStop(1,mix('#ffdcb0','#86546e',sh));fx.fillStyle=q;fx.fillRect(0,0,W,H);fx.globalCompositeOperation='destination-in';fx.drawImage(fb,0,0);
  const w=Math.max(1.5,.03*U*k);bx.globalCompositeOperation='destination-out';bx.drawImage(fa,-w,w*.16);bx.globalCompositeOperation='source-in';bx.fillStyle='#ffc98a';bx.fillRect(0,0,W,H);fx.globalCompositeOperation='source-atop';fx.globalAlpha=.92*(1-sh);fx.drawImage(fb,0,0);fx.globalAlpha=1;if(over&&sh>.05){fx.globalCompositeOperation='source-atop';fx.setTransform(k,0,0,k,-X,-Y);const g1=g;g=fx;try{over(.62*(EV.shd||0))}finally{g=g1}fx.setTransform(1,0,0,1,0,0);fx.globalAlpha=1}fx.globalCompositeOperation='source-over';
  g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(fa,0,0,W,H,X,Y,W,H);g.restore()}
/* ---- the shadows that were left behind ----
   Each is the outline of a dwarf and nothing else, painted by the very hand that paints him, and then laid on the picture the way a shadow lies: along the ground, away from the sun (up 0), or standing like a board (up 1). L is how long it is: 1 is as tall as he. */
const ca=document.createElement('canvas'),cx2=ca.getContext('2d'),SBX=1.75,SBB=.16;let SBT=3;
const INKS='#22102a';
// what each of them wears: they belonged to different men. In the head's own frame, so a hat nods along (and lies or flies by itself in the very same shape)
const SHH=[()=>{fl(SP([-.44,-.1,-.42,-.34,-.2,-.5,.1,-.51,.36,-.38,.44,-.16,.76,-.1,.78,-.03,.4,-.06,-.1,-.06]),'#000')},// a cap with a peak
  ()=>{fl(RPB([-.27,-.98,.35,-.95,.31,-.16,-.25,-.18],.03,.02,3),INKS);fl(EL(.03,-.17,.56,.075),INKS)},// a stovepipe hat
  ()=>{fl(SP([-.86,-.02,-.55,-.18,-.3,-.22,-.24,-.46,.0,-.56,.26,-.47,.34,-.22,.6,-.17,.94,.02,.5,-.08,.05,-.1,-.45,-.06]),'#000')},// a wide straw hat
  ()=>{fl(SP([-.45,-.1,-.42,-.4,-.18,-.6,.14,-.6,.4,-.38,.47,-.1]),'#000');fl(RPB([-.62,-.17,.68,-.15,.72,-.05,-.66,-.06],.02,.02,5),'#000');fl(RPB([-.08,-.7,.08,-.7,.12,-.55,-.12,-.55],.01,.01,7),'#000')},// a broad iron helmet
  ()=>{fl(SP([-.46,-.06,-.4,-.4,-.3,-.66,-.44,-.84,-.2,-.86,.1,-.6,.34,-.38,.46,-.08]),'#000');fl(CIR(-.46,-.86,.17),'#000');fl(RPB([-.5,-.2,.5,-.18,.5,-.03,-.5,-.04],.03,.02,9),'#000')},// a knitted cap with a bobble
  ()=>{for(const [x,a] of [[-.06,-.5],[.04,-.05],[.14,.42]]){g.save();g.translate(x,-.36);g.rotate(a);fl(SP([-.03,.06,-.02,-.2,.05,-.3,.03,-.1,.04,.06]),'#000');g.restore()}}];// (without his hat: three hairs)
// and the men: nose (round, long or small), beard (how long, how wide), belly, how wide his trousers are, and what he has on (0 a jacket and a satchel, 1 a tailcoat, 2 dungarees, 3 a belt with a hammer, 4 a rucksack with his blanket on top);
// ar how he falls: both arms up, on his belly with his arms spread out, or with his iron helmet first
const SHM_=[{n:0,b:.5,w:.3,be:.1,tr:1,c:0,ar:1},{n:1,b:.42,w:.13,be:-.04,tr:.82,c:1,ar:1},{n:0,b:.66,w:.42,be:.26,tr:1.35,c:2,ar:.56},{n:2,b:.36,w:.36,be:.1,tr:1.1,c:3,ar:.03},{n:2,b:.72,w:.34,be:.04,tr:.95,c:4,ar:1}],shMan=S=>SHM_[S.hat===5?1:S.hat];
// an arm or a leg: one piece, bent at c, with a sleeve of its own width w(t); from t0 on, and e wider
const limb=(x0,y0,cx_,cy_,x1,y1,w,t0,e)=>{const a=[],b=[];for(let i=0;i<=9;i++){const t=lerp(t0||0,1,i/9),u=1-t,x=u*u*x0+2*u*t*cx_+t*t*x1,y=u*u*y0+2*u*t*cy_+t*t*y1,dx=u*(cx_-x0)+t*(x1-cx_),dy=u*(cy_-y0)+t*(y1-cy_),d=Math.hypot(dx,dy)||1,h=w(t)/2+(e?e*Math.min(1,(t-t0)*3.4):0);a.push([x-dy/d*h,y+dx/d*h]);b.unshift([x+dy/d*h,y-dx/d*h])}const p=new Path2D();a.concat(b).forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));p.closePath();return p};
// how a body of this length is divided up: a low sun makes the legs long, the head stays as large as it is; short under a lamp, he is almost only head
const shFig=L=>{const T=1.5*L,hs=lerp(.6,1,clamp((L-.5)/1.1,0,1)),R=Math.max(.16,T-.84*hs),lg=R*.54,bd=R*.46;return{T,hs,lg,sy:-(lg+bd),hy:-(lg+bd)-.33*hs,al:Math.min(.2+.29*T,.06+.62*R),th:lerp(.12,.17,clamp((L-.5)/1.1,0,1))}};
// an eye that glows: warm, with a pupil that looks at something (gx, gy from -1 to 1), e how far it is open
function shEye(x,y,r,e,gx,gy,lid,sd){if(e<.03)return;g.save();g.translate(x,y);g.scale(1,Math.max(.1,e));if(lid!==undefined){const a=lid*sd*.34*r,h=-.5*r;g.beginPath();g.moveTo(-1.3*r,h-a);g.quadraticCurveTo(0,h-.12*r,1.3*r,h+a);g.lineTo(1.3*r,1.5*r);g.lineTo(-1.3*r,1.5*r);g.closePath();g.clip()}const z=g.createRadialGradient(0,0,0,0,0,r*1.15);z.addColorStop(0,'#fff3d0');z.addColorStop(.62,'#ffcb78');z.addColorStop(1,'#ff9a48');g.fillStyle=z;g.beginPath();g.ellipse(0,0,r,r*1.14,0,0,TAU);g.fill();g.fillStyle='#2a1020';g.beginPath();g.ellipse(gx*r*.45,gy*r*.5,r*.42,r*.5,0,0,TAU);g.fill();g.restore()}
// one of them, its feet at 0, looking to the right. L how long, ar how high each arm is (front, back: 0 hangs, 1 over his head), hold where its front hand is instead, hat and who, e eyes, gx gy where they look, bn how far he bends down, mv and fr his walk, tone for the one who stands behind, held: the hat is in that hand, turned by it
function shSil(o,k){const F=shFig(o.L);SBT=F.T+1.15;const W=Math.ceil(2*SBX*k),H=Math.ceil((SBT+SBB)*k);if(ca.width!==W||ca.height!==H){ca.width=W;ca.height=H}const c=cx2,M_=SHM_[o.who||0],w=o.mv||0,sg=clamp(F.lg,.1,1);c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;c.clearRect(0,0,W,H);c.setTransform(k,0,0,k,W/2,SBT*k);c.lineCap=c.lineJoin='round';
  // (what lies over something else is cut free with a thin gap, as one cuts a figure out of paper: an arm before the body, a hat before the legs)
  const gap=(p,lw)=>{c.globalCompositeOperation='destination-out';c.lineWidth=(lw||0)+.07;c.strokeStyle='#000';c.stroke(p);c.globalCompositeOperation='source-over'},line=(p,lw)=>{c.lineWidth=lw;c.strokeStyle='#000';c.stroke(p)};
  const g0=g,c0=camX;g=c;try{
    const sb=clamp(F.lg/.6,.25,1),wd_=Math.sin(EV.t*2.7+(o.ph||0)),cut=p=>{c.globalCompositeOperation='destination-out';c.fillStyle='#000';c.fill(p);c.globalCompositeOperation='source-over'};
    // his legs, in big boots
    for(const i of [1,-1]){const a=(o.fr||0)+(i>0?0:Math.PI),x0=i*.13,x1=i*.2+.34*sg*Math.sin(a)*w+(i>0?.22*(o.stp||0):0),y1=-.2*sg*Math.max(0,Math.cos(a))*w-(i>0?.3*(o.stp||0)*sg:0),W_=F.th*1.25*M_.tr;fl(limb(x0,-F.lg-.1,(x0+x1)/2+.09*sg-y1*.9,-F.lg*.52+y1*.5,x1,y1-.16,t=>W_*(1.18-.28*t+(t>.8?(t-.8)*.9:0))),'#000');c.save();c.translate(x1,y1);c.rotate(-.5*Math.max(0,-Math.sin(a))*w);fl(SP([-.15,0,-.16,-.17,-.11,-.3,.1,-.3,.13,-.18,.32,-.12,.33,0,.1,.012]),'#000');c.restore()}
    c.save();c.translate(0,-F.lg);c.rotate(o.bn||0);c.translate(0,F.lg);
    const sh=F.sy+.1,arm=(i,t,h)=>{const x0=i*.2,y0=sh;let x,y;if(h){const dx=h[0]-x0,dy=h[1]-y0,d=Math.hypot(dx,dy)||1,m=Math.min(1,F.al/d);x=x0+dx*m;y=y0+dy*m}else{const a=lerp(lerp(.85,.22,clamp((o.L-.7)/1,0,1)),Math.PI-(i>0?.3+[.5,.72,.5,.58,.58][M_.c]:.36),t)+/* (the front arm goes up past his nose, never across it) */.05*Math.sin(EV.t*4.6+(o.ph||0)+i);x=x0+i*Math.sin(a)*F.al;y=y0+Math.cos(a)*F.al}
      const d=Math.hypot(x-x0,y-y0),b=Math.sqrt(Math.max(0,F.al*F.al-d*d))*.5+.07,X1=(x0+x)/2+i*b*.9,Y1=(y0+y)/2+b*.55,r=Math.atan2(y-Y1,x-X1),w_=t=>F.th*(1.2-.3*t+(t>.68&&t<.9?.34*Math.sin(Math.PI*(t-.68)/.22*.5):t>=.9?-.35:0));
      const q=new Path2D();for(const [s_,l] of [[-.62,.17],[-.2,.25],[.22,.24],[.95,.16]]){const u=s_*i*(.45+.55*t);q.moveTo(x,y);q.lineTo(x+Math.cos(r+u)*l*(.5+.5*F.hs),y+Math.sin(r+u)*l*(.5+.5*F.hs))}
      if(i>0&&o.L>.85){cut(limb(x0,y0,X1,Y1,x,y,w_,.3,.04));cut(CIR(x+Math.cos(r)*.1*F.hs,y+Math.sin(r)*.1*F.hs,.2*F.hs))}fl(limb(x0,y0,X1,Y1,x,y,w_),'#000');fl(CIR(x0,y0,F.th*.6),'#000');fl(CIR(x,y,.115*(.5+.5*F.hs)),'#000');line(q,.088*(.3+.7*F.hs));return[x,y]};
    const hd=arm(-1,o.ar[1],o.hold);
    // his coat, and what belongs to it
    const by=F.sy*.55-F.lg*.45,be=M_.be;fl(SO([-.24,F.sy+.02,.0,F.sy-.06,.25,F.sy+.03,.36+be*.7,by,.4+be*.5,-F.lg-.02,.1,-F.lg+.05,-.4,-F.lg-.01,-.36,by],1),'#000');
    if(sb>.5){const m=wd_*.05+.1*w*Math.sin((o.fr||0));
      if(M_.c===0){fl(SP([-.2,F.sy+.06,-.36,F.sy-.1,-.1,F.sy-.02]),'#000');fl(RPB([-.64,-F.lg-.2,-.3,-F.lg-.24,-.28,-F.lg+.1,-.6,-F.lg+.12],.05,.03,4),'#000')}
      else if(M_.c===1)for(const u of [0,1])fl(SP([-.36+.2*u,-F.lg-.1,-.34+.2*u,-F.lg*.66,-.52+.22*u-m,-F.lg*.3,-.26+.22*u-m*.6,-F.lg*.5,-.1+.2*u,-F.lg-.06]),'#000');
      else if(M_.c===3){fl(RPB([-.46,-F.lg-.18,.5,-F.lg-.18,.5,-F.lg-.06,-.46,-F.lg-.06],.02,.02,6),'#000');c.save();c.translate(-.46,-F.lg-.1);c.rotate(.12+m);fl(RPB([-.035,-.05,.035,-.05,.03,.5,-.03,.5],.01,.01,2),'#000');fl(RPB([-.17,-.13,.13,-.15,.13,.02,-.17,.02],.02,.02,8),'#000');c.restore()}
      else if(M_.c===4){fl(SO([-.2,F.sy+.06,-.56,F.sy+.02,-.72,F.sy+.3,-.68,F.sy+.66+m*.4,-.44,F.sy+.78+m*.4,-.2,F.sy+.7],1),'#000');fl(RPB([-.74,F.sy-.16,-.3,F.sy-.18,-.28,F.sy+.06,-.72,F.sy+.08],.05,.03,5),'#000')}}
    // his head
    c.save();c.translate(.05,F.hy);c.rotate(o.nod||0);c.scale(F.hs,F.hs);fl(EL(-.02,-.02,.42,.38),'#000');fl(CIR(-.38,.04,.1),'#000');
    fl(M_.n===1?SP([.3,-.1,.56,-.02,.8,.14,.72,.2,.5,.18,.3,.16]):CIR(.45+(M_.n?.0:.05),.06,M_.n?.12:.17),'#000');
    {const b=M_.b,v=M_.w,s_=.05*Math.sin(EV.t*2.3+(o.ph||0));fl(SP([.12-v,.12,.5,.14,.16+v+.06,.14+b*.5,.2+v*.5+s_,.14+b*.72,.24+s_*1.6,.16+b,.12-v*.3+s_,.14+b*.74,.06-v*.8,.14+b*.5]),'#000');fl(SP([.24,.14,.5,.17,.68,.3,.74,.28,.66,.38,.48,.34,.28,.28]),'#000')}
    if(!o.held)SHH[o.hat]();else SHH[5]();
    if(o.e>.02){const g1=clamp(o.gx||0,-1,1),g2=clamp(o.gy||0,-1,1);c.globalCompositeOperation='destination-out';for(const [x,r] of [[.08,.098],[.29,.088]]){c.beginPath();c.ellipse(x,-.05,r*.5,r*.4*Math.max(.1,o.e),0,0,TAU);c.fill()}c.globalCompositeOperation='source-over';o.eye=[c.getTransform(),g1,g2]}
    c.restore();
    arm(1,o.ar[0],o.reach);if(o.held){c.save();c.translate(hd[0],hd[1]);c.rotate(o.held.a||0);c.scale(F.hs*.98,F.hs*.98);c.translate(.42,.17);/* (by its brim) */c.globalCompositeOperation='destination-out';c.lineWidth=.07;c.strokeRect(-.27,-.98,.6,.8);c.beginPath();c.ellipse(.03,-.17,.56,.08,0,0,TAU);c.stroke();c.globalCompositeOperation='source-over';SHH[o.hat]();c.restore()}
    c.restore();
    c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-in';const q=c.createLinearGradient(0,0,0,H),t_=o.tone?['#3b1d45','#432049','#4c2750']:['#1c0c24',INKS,'#33163a'];[0,.7,1].forEach((p,i)=>q.addColorStop(p,t_[i]));c.fillStyle=q;c.fillRect(0,0,W,H);c.globalCompositeOperation='source-over';
    if(o.eye){c.setTransform(o.eye[0]);for(const [x,r,d] of [[.08,.098,1],[.29,.088,-1]])shEye(x,-.06,r,o.e,o.eye[1],o.eye[2],o.lid||0,d)}
  }finally{g=g0;camX=c0}
  return ca}
// puts it where it belongs. x, y its feet on the screen; lean how far it tips over (radians, forward is positive). Upright it stands before one like a man cut out of paper; the further it comes down the flatter it gets, until it lies long and flat on the ground like any shadow. o.tk (0 to 1): it turns round its feet until it falls away from the sun, as the shadow of whoever stands there does
const LYA=Math.atan2(-EVS[1],-EVS[0]),LYL=Math.hypot(EVS[0],EVS[1]),turn=(a,b,k)=>a+(((b-a+Math.PI)%TAU+TAU)%TAU-Math.PI)*k;
function shLay(im,x,y,f,o){const q=o.sq||0,u=o.up>=.5?1:0,k=im.width/(2*SBX),le=o.lean||0,s=le<0?-1:1,fl=u*(1-q)*ease(clamp((Math.abs(le)-.62)/.74,0,1)),LB=Math.atan2(.27,.62),LW=Math.hypot(.27,.62);
  let la=u?1.5*Math.PI+(le+s*fl*.2)*f:LYA,ll=u?(1-.5*q)*(1+.2*fl):LYL/o.L*lerp(1,.2,ease(clamp(o.up*2,0,1))),ba=(u?le*f:LB)+(f<0?Math.PI:0),bl=u?(1+.34*q)*lerp(1,.4,fl):LW;
  if(o.tk){const t=o.tk;la=turn(la,LYA,t);ll=lerp(ll,LYL/o.L,t);ba=turn(ba,LB+(f<0?0:Math.PI),t);bl=lerp(bl,LW,t)}
  const wd=(o.w||1)*bl*U,bx=Math.cos(ba),by=Math.sin(ba),vx=Math.cos(la)*ll*U,vy=Math.sin(la)*ll*U;
  // (it sways a little from its feet up, as a tall thin thing does; struck, it swings hard)
  const w=u*(1-fl)*(.006*Math.sin(EV.t*2.1+(o.ph||0))+.05*(o.wob||0)*Math.sin(EV.t*38))*(o.w||1)*U;g.save();g.globalAlpha=(u?1-.12*fl-.14*(o.tk||0):lerp(.74,1,clamp(o.up*2,0,1)))*(o.a===undefined?1:o.a);g.transform(bx*wd/k,by*wd/k,-(vx+w)/k,-vy/k,x+(vx+w)*SBT,y+vy*SBT);g.drawImage(im,-im.width/2,0);g.restore()}
/* ---- hide and seek with them ----
   Nobody has needed them for fifty years, and now a man comes who throws no shadow: each of them wants the free place at his boots, and none wants to be seen before it has it. So they lie where nobody notices a shadow, in the shadows of things. When he comes near two eyes open there. It glides along the ground into the shadow of the next thing until it is near enough, gets up like a board, lifts both arms, leans back and lets itself fall full length, hands first, at his boots. When it misses it lies on its face: that is the moment for him.
   He can take their hiding places away: a crate goes to pieces under his blows, and whoever was in its shadow is thrown out of it and sails down like a sheet of paper; under a burning lantern the shadows of things are gone and every other one is as short as at noon.
   They belonged to different men, and one sees it: whoever wears a stovepipe hat throws it at his legs and then has to fetch it, for he goes nowhere without it (struck back it knocks its owner over); whoever wears a helmet isn't dazed when he falls on his face and comes again at once. Where two shadows lie in one place there is only one, as everywhere: what gets up then has two heads that look both ways and falls to both sides; torn far enough it comes apart into two again.
   SS: one shadow. h its hiding place (HS), x where its feet are, M how much of it is left (SHM..0), st what it does, t since when, up and lean how it lies or stands, e how far its eyes are open, hat whose shadow it was */
const SQ={see:4.9,open:.5,rise:.55,wind:.64,fall:.3,lie:1.05,back:.5,two:.5,star:.6,over:.28,slip:6.2,flut:1,daze:.7,burn:15,lean:1.43,toss:.86,pick:.9},SS=[],SHM=7,SCR=[],BRD=[];
const lt=x=>{let k=0;for(const l of LT)k=Math.max(k,l.l*clamp((LTR-Math.abs(x-l.x))/.6,0,1));return k},
  // how long it is: by what is left of it, and by the light where it stands
  shLen=S=>S.st==='spot'?lerp(S.L0||1,.34,ease(clamp(S.t/.42,0,1))):lerp(.8+.18*Math.min(8,S.Mv??S.M),.52+.03*Math.min(8,S.Mv??S.M),ease(S.lt||0)),shReach=S=>1.5*shLen(S)*Math.sin(SQ.lean),shHatY=S=>{const F=shFig(shLen(S));return-(F.hy-.1*F.hs)},shNew=(h,o)=>Object.assign({h,x:HS[h].x,M:SHM,st:'in',t:0,f:-1,up:0,lean:0,e:0,y:0,rot:0,sm:{},fr:0,hi:0,ph:h*1.7,z:0,ar:0,mv:0,hat:1,wd:1,lt:0,tw:undefined,into:null,ht:null,fl:0},o);
// who waits where: [which hiding place, whose shadow, how broad, and who lies there with it]
const SHO=[[4,0,1],[7,1,.9],[9,2,1.08],[12,3,1],[11,0,1.05],[14,1,.95],[15,4,1.12,2],[16,3,1]];
function shReset(){SS.length=0;SHO.forEach(([h,hat,wd,tw],i)=>{const S=shNew(h,{first:!i,hat,wd});SS.push(S);if(tw!==undefined){S.tw=tw;S.M=2*SHM;SS.push(shNew(h,{hat:tw,wd:1,st:'gone',into:S}))}});for(const h of HS){h.gone=0;h.hp=h.k==='c1'?2:h.k==='c2'?4:0}for(const l of LT)l.on=0;BRD.length=SCR.length=0}
const shJoin=(j,S)=>S.tw===undefined&&!S.ht&&S.M>3&&!SS.some(o=>o.tw!==undefined)&&SS.filter(o=>o!==S&&(o.to??o.h)===j).length===1&&SS.find(o=>o!==S&&o.h===j&&o.st==='in'&&o.M>3&&!o.ht),
  shTaken=(j,S)=>!shJoin(j,S)&&SS.some(o=>o!==S&&o.st!=='gone'&&(o.to??o.h)===j),shDark=(j,S)=>!HS[j].gone&&HS[j].lit<.35&&!shTaken(j,S);
// where its eyes are on the ground while it lies in the shadow of its thing
const shEyeH=S=>({pole:1.5,d2:1.5,d1:.85,c2:.9})[HS[S.h].k]||.55;
// the dark place nearest to him (for him: 1), or nearest to itself
function shNext(S,him){let b=-1,bd=9e9;const p=A.p;HS.forEach((h,j)=>{if(j===S.h&&him||!shDark(j,S))return;const d=him?Math.abs(h.x-p.x):Math.abs(h.x-S.x)+(Math.abs(h.x-p.x)<1?4:0);if(d<bd){bd=d;b=j}});return b}
// one after the other; further on a second one begins while the first still leans back
const shBusy=S=>{const L=SS.filter(o=>o!==S&&(o.st==='rise'||o.st==='wind'||o.st==='fall'||o.st==='toss'));return A.p.x<20?L.length:L.length>1||L.some(o=>o.st==='rise'||o.st==='wind'&&o.t<.3||o.st==='toss'&&o.t<.3)};
function shGo(S,st){S.st=st;S.t=S.pk=0;S.rc_=0}
function shSlip(S,j){S.to=j;S.x0=S.x;S.x1=HS[j].x;S.T=Math.max(.2,Math.abs(S.x1-S.x0)/SQ.slip);S.f=Math.sign(S.x1-S.x0)||1;shGo(S,'slip');snd('puff',.5,.7,S.x)}
// on its feet: at him (nothing else to do), or back into the dark
function shWalk(S,dark){if(S.ht){S.h=-1;S.to=undefined;shGo(S,'bald');return}const j=dark?shNext(S):-1;S.to=j>=0&&Math.abs(HS[j].x-S.x)<5?j:undefined;if(S.to===undefined)S.h=-1;shGo(S,'walk')}
// its hiding place is gone, or stands in the light: it is thrown out (v: with a blow), or it jumps up and sees that it can be seen
function shOut(S,v){S.y=.1;S.vx=v*1.5;S.up=1;S.lean=0;S.e=1;S.h=-1;shGo(S,v?'flut':'bare');snd('flap',.6,.8,S.x);if(v)snd('eff',.3,1.5,S.x)}
const shSay=(k,s_,T)=>{if(EV.sd[k])return;EV.sd[k]=1;EV.say={s:s_,t:0,T:T||2.6}};
function shStep(dt){const p=A.p,end=!!A.end;if(EV.say&&(EV.say.t+=dt)>EV.say.T+.25)EV.say=null;
  for(const l of LT){if(l.on>0&&(l.on-=dt)<=0){l.on=0;snd('puff',.5,1.3,l.x)}const low=l.on>0&&l.on<3?.72+.28*Math.sin(l.on*17)*Math.sin(l.on*5.3):1;l.l+=((l.on>0?low:0)-l.l)*Math.min(1,dt*(l.on>0?10:6));l.v+=(-l.a*46-l.v*2.2)*dt;l.a+=l.v*dt;l.pop=Math.max(0,(l.pop||0)-dt)}
  for(const h of HS){h.lit+=(lt(h.x)-h.lit)*Math.min(1,dt*9);if(h.jolt>0)h.jolt-=dt}
  for(const S of SS){const d=p.x-S.x,ad=Math.abs(d),H=S.h>=0?HS[S.h]:null;S.t+=dt;S.mw=(S.mw||0)+((S.mv?1:0)-(S.mw||0))*Math.min(1,dt*11);if(S.mv)S.fr+=Math.min(.42,Math.abs(S.x-(S.xo??S.x))*4.62/clamp(shFig(shLen(S)).lg,.1,1));S.xo=S.x;if(S.hi>0)S.hi-=dt;S.Mv=(S.Mv??S.M)+(S.M-(S.Mv??S.M))*Math.min(1,dt*13);S.z=Math.max(0,S.z-dt);{const l=lt(S.x);/* it shrinks at once in the light, and grows again slowly enough to be seen */S.lt+=(l-S.lt)*Math.min(1,dt*(l>S.lt?10:2.6))};if(S.lt>=.5&&!(S.lw>=.5)&&(S.st==='wind'||S.st==='toss'||S.st==='rise'&&S.up>.5||S.st==='fall'&&S.t<SQ.fall*.5&&!S.b1)){S.gl=S.o_=0;S.wT=0;S.jx=S.l2=S.a2=undefined;S.up=1;shGo(S,'star');snd('eff',.3,1.4,S.x)}S.lw=S.lt;const R=shReach(S);S.mv=0;
    switch(S.st){
    case 'gone':if(S.into)break;if(S.t>28){const j=HS.findIndex((h,i)=>shDark(i,S)&&Math.abs(h.x-p.x)>8);if(j>=0)Object.assign(S,shNew(j,{hat:S.hat===5?1:S.hat,wd:S.wd}))}break;
    case 'in':{S.up=S.lean=S.ar=0;S.gk=Math.min(1,(S.gk??1)+dt*2.8);S.y=0;S.x=H.x;if(H.gone){shOut(S,p.face);break}if(H.lit>.5){shOut(S,0);break}
      if(S.off>0&&(S.off-=dt)<=0){const j=HS.map((h,i)=>i).filter(i=>i!==S.h&&shDark(i,S)&&Math.abs(HS[i].x-S.x)<6.5).sort((a,b)=>Math.abs(HS[a].x-S.x)-Math.abs(HS[b].x-S.x))[0];if(j!==undefined){shSlip(S,j);break}}
      const see=ad<SQ.see&&!end&&S.z<=0;if(see&&S.e<.05&&S.t>.1){S.t=0;snd('tic',.5,.6,S.x)}S.e+=((see?1:0)-S.e)*Math.min(1,dt*(see?11:5));if(!see||S.e<.8||S.t<SQ.open*(S.first?2:1))break;
      if(ad>.5&&ad<(S.hat===1?4.4:R-.1)&&EV.y<1.7&&!shBusy(S)){S.f=Math.sign(d);S.first=0;shGo(S,'rise');snd('swM',.5,.6,S.x);break}
      // not near enough, or he stands right on it: on to a better place, or out into the open
      if(S.t>SQ.open+.3+.2*(S.ph%1)){const j=shNext(S,1);if(j>=0&&(Math.abs(HS[j].x-p.x)<ad-.4||ad<=.5)&&Math.abs(HS[j].x-S.x)<7)shSlip(S,j);else if(S.t>1.5&&ad<SQ.see-.6&&!shBusy(S)){S.up=0;S.f=Math.sign(d)||1;shGo(S,'rise')}}break}
    case 'slip':{const k=clamp(S.t/S.T,0,1);S.up=0;S.e=1;S.mv=1;S.x=lerp(S.x0,S.x1,ease(k));if(k>=1){const o=shJoin(S.to,S);S.h=S.to;S.to=undefined;if(o){/* two in one place are one */o.tw=S.hat;o.M+=S.M;o.t=.1;o.e=1;S.into=o;S.h=-1;shGo(S,'gone');snd('gulp',.35,.7,o.x);break}shGo(S,'in');S.t=.22;S.gk=0}break}
    case 'rise':if(S.t<=dt*1.5){shBirds(S.x);S.x0=S.x;S.x1=S.x;for(const l of LT)if(Math.abs(S.x-l.x)<.9)S.x1=l.x+(Math.sign(S.x-p.x)||1)*.98}/* (beside a lantern, never with his face behind it) */S.x=lerp(S.x0,S.x1,ease(clamp(S.t/SQ.rise*2,0,1)));S.up=ease(clamp(S.t/SQ.rise,0,1));S.e=1;if(S.up>.5)S.f=Math.sign(d)||S.f;if(S.t>=SQ.rise){S.h=-1;if(S.hat===1&&S.tw===undefined&&ad>1.5&&ad<VW-2)shGo(S,'toss');else if(ad<R-.05&&ad>.4)shGo(S,'wind');else shWalk(S)}break;
    // both arms up, a little back, and its eyes on his boots
    case 'wind':{if(!S.wT)S.wT=S.fl?SQ.wind*(.78+.62*R0()):SQ.wind+.22;/* (no two of them lean back for the same time) */const T=lerp(S.wT,.46,S.lt),k=S.t/T;S.up=1;S.ar=shMan(S).ar*ease(clamp(k*1.9,0,1));S.lean=(S.hat===3?-.27:-.2)*ease(clamp(k*1.2,0,1));/* (the pack pulls at him: he has trouble to stay on his feet) */if(S.hat===4&&S.tw===undefined)S.lean-=(.07+.05*Math.sin(S.t*9))*ease(clamp(k*1.6-.3,0,1))*(1-ease(clamp(k*5-4,0,1)));if(S.hat===3&&S.t-dt<.3*T&&S.t>=.3*T||S.hat===3&&S.t-dt<.5*T&&S.t>=.5*T)snd('knk',.4,1.5,S.x);if(S.tw!==undefined){const j=clamp((S.t-.16)/T,0,1);S.a2=ease(clamp(j*1.9,0,1));S.l2=-.2*ease(clamp(j*1.2,0,1))}if(k<.6)S.f=Math.sign(d)||S.f;if(!S.gl&&k>.6){S.gl=1;snd('tic',.8,1,S.x)}if(k>=1){S.gl=0;S.wT=0;shGo(S,'fall');snd('swH',.7,.7,S.x)}break}
    case 'fall':{const T=lerp(SQ.fall,.2,S.lt),k=clamp(S.t/T,0,1),bk=S.hat===3?-.27:-.2;if(S.jx===undefined)S.jx=S.tw===undefined&&ad<R+.25?clamp(ad-R*.56,0,.75)*(1-.6*S.lt):0;if(k<1)S.x+=S.f*S.jx*dt/T;S.ar=shMan(S).ar;S.lean=lerp(bk,SQ.lean,k*k*(1.4-.4*k));
      // two of them: the one behind comes down after the one in front, when he has just got up again
      if(S.tw!==undefined){if(k>=1&&!S.b1){S.b1=1;shBite(S);if(A.end)break}const k2=clamp((S.t-T-SQ.two)/T,0,1);S.a2=1;S.l2=lerp(-.2,SQ.lean,k2*k2*(1.4-.4*k2));if(k2>=1){S.b1=0;S.jx=undefined;shGo(S,'lie');shBite(S,.6)}break}
      if(k>=1){S.jx=undefined;shGo(S,'lie');shBite(S)}break}
    case 'lie':{const u=S.t;S.ar=lerp(shMan(S).ar,.56,S.lt);S.lean=SQ.lean-.05*Math.abs(Math.sin(u*11))*Math.max(0,1-u*3.4)-.05*Math.max(0,Math.sin((u-.55)*13))*(u>.55?1:0);if(S.tw!==undefined){S.l2=S.lean;S.a2=S.ar}S.e=u<.5&&S.hat!==3?.25:1;/* (the carter is the heaviest and needs the longest to get up) */if(u>(S.hat===3&&!(S.fl%2)&&S.tw===undefined?.34:S.hat===2?SQ.lie*1.45:SQ.lie)){S.fl++;shGo(S,'back')}break}
    case 'over':{const k=clamp(S.t/SQ.over,0,1);S.ar=.9-k*.66;S.lean=lerp(S.l0,-SQ.lean,k*k);if(!S.ov&&k>=1){S.ov=1;snd('thud',.5,1,S.x);dustUp(EV.dv,S.x-S.f*R*.6,.04,.4,6,.6,-S.f)}S.e=S.t<1?.2:1;if(S.t>SQ.over+1.15){S.ov=0;shGo(S,'back')}break}
    case 'back':{const k=clamp(S.t/SQ.back,0,1);if(S.lb===undefined)S.lb=S.lean;S.lean=lerp(S.lb,0,ease(k));S.ar=shMan(S).ar*(1-ease(k));S.e=1;if(S.tw!==undefined){S.l2=S.lean;S.a2=S.ar}if(k>=1){S.l2=S.a2=undefined;S.lb=undefined;if(S.hat===3&&S.fl%2&&!end){S.z=0;shWalk(S)}else{S.z=.5;shWalk(S,1)}}break}
    case 'flut':{const k=clamp(S.t/SQ.flut,0,1);S.y=.15+1.25*Math.sin(Math.PI*Math.min(1,k*1.02))*(1-.25*k);S.x+=S.vx*(1-k)*dt+.9*Math.sin(S.t*7)*dt;S.rot=.6*Math.sin(S.t*7+.6)*(1-k*k);S.e=1;S.ar=.6*(1-k);if(k>=1){S.y=S.rot=0;shGo(S,'daze');snd('puff',.5,1.1,S.x)}break}
    case 'star':S.up=1;S.e=1;S.lean*=Math.exp(-dt*10);S.ar=Math.max(0,S.ar-dt*6);if(S.t>SQ.star){S.z=.5;shWalk(S)}break;
    case 'daze':S.e=S.t<.45?.25:1;if(S.t>SQ.daze)shWalk(S,S.M<3);break;
    case 'bare':S.up=1;S.e=1;S.y=.2*Math.max(0,Math.sin(Math.PI*clamp(S.t/.24,0,1)));S.f=Math.sign(d)||1;if(S.t>.45)shWalk(S);break;
    case 'walk':{const j=S.to,w=j===undefined?d:HS[j].x-S.x,v=lerp(1.55,2.7,S.lt)*dt;S.up=1;S.e=1;S.ar=Math.max(0,S.ar-dt*5);S.lean*=Math.exp(-dt*9);if(end&&j===undefined)break;
      if(j!==undefined&&!shDark(j,S)){shWalk(S,1);break}if(j===undefined&&S.t>5&&S.lt<.3){shWalk(S,1);if(S.to!==undefined)break}S.f=Math.sign(w)||S.f;
      if(S.lt>.45){/* it stands in the light: out of it, by the shortest way, past him if he is not in it */const L_=LT.reduce((a,l)=>l.l>.3&&(!a||Math.abs(l.x-S.x)<Math.abs(a.x-S.x))?l:a,null),o=L_?Math.sign(S.x-L_.x)||1:S.f;if(ad<R-.1&&ad>.3&&Math.sign(d)===o&&S.z<=0&&EV.y<1&&!shBusy(S)){S.f=o;shGo(S,'wind');break}S.f=o;S.mv=1;S.x+=o*v;break}
      if(lt(S.x+S.f*.35)>.3){/* it stays at the edge: from there its hands reach in */if(j===undefined&&ad<R-.05&&ad>.5&&!shBusy(S)&&S.z<=0&&EV.y<1.7)shGo(S,'wind');else if(j!==undefined)S.to=undefined;else{const u=(S.t+S.ph)%1.9;S.rc_=u<.7?ease(u/.7):u<.82?1-(u-.7)/.12:0;if(u>=.7&&u<.7+dt)snd('tic',.3,.7,S.x)}break}
      if(j===undefined&&ad<R-.18){if(ad<.5){S.f=Math.sign(d)||1;S.x-=S.f*v;S.mv=1;break}if(!shBusy(S)&&S.z<=0&&EV.y<1.7)shGo(S,'wind');break}
      if(S.hat===1&&S.tw===undefined&&j===undefined&&ad>1.7&&ad<Math.min(5,VW-2)&&S.z<=0&&S.lt<.4&&!shBusy(S)){S.f=Math.sign(d)||1;shGo(S,'toss');break}
      S.mv=1;if(j!==undefined&&Math.abs(w)<=v){S.x+=w;S.h=j;S.to=undefined;shGo(S,'dive')}else S.x+=Math.sign(w)*v;break}
    // it takes its hat off and throws it at his legs ...
    case 'toss':{const k=S.t/SQ.toss;S.f=k<.7?Math.sign(d)||S.f:S.f;S.ar=0;S.lean=-.12*ease(clamp((k-.3)*2.6,0,1))+.3*ease(clamp((k-.84)/.16,0,1));if(!S.gl&&k>.62){S.gl=1;snd('tic',.8,1.1,S.x)}if(k>.2&&!S.o_){S.o_=1;snd('flap',.35,1.2,S.x)}if(k>=1){S.gl=S.o_=0;S.ht={x:S.x+S.f*1.05,y:-shFig(shLen(S)).sy-.35,v:S.f*6.4,a:0,t:0,st:'fly'};S.hat=5;shGo(S,'bald');snd('swM',.7,1.2,S.x)}break}
    // ... and goes after it
    case 'bald':{const h=S.ht;S.lean=lerp(S.lean,0,Math.min(1,dt*6));S.e=1;S.up=1;if(!h){S.hat=1;shWalk(S,1);break}if(S.pk>0){S.pk+=dt;const u=S.pk/SQ.pick,v=clamp((u-.3)/.56,0,1);if(h.x0===undefined)h.x0=h.x;if(v>0&&!S.o_){S.o_=1;snd('tic',.7,.8,S.x);snd('flap',.4,1.2,S.x)}h.v=1;h.x=lerp(h.x0,S.x,ease(v));h.y=v>0?lerp(0,shHatY(S),v)+2.6*v*(1-v):0;h.a=-S.f*TAU*v;S.y=u<.3?.16*Math.sin(Math.PI*clamp(u/.3,0,1)):0;if(u>=.86&&S.hat===5){S.hat=1;h.on=1;snd('puff',.5,1.2,S.x)}if(u>=1){S.ht=null;S.pk=0;S.z=1.2;shWalk(S,1)}break}if(h.st!=='lie'){S.f=Math.sign(h.x-S.x)||S.f;break}
      const c=Math.sign(h.x-S.x)||S.f,w=h.x-c*.6*S.wd-S.x;S.f=c;if(Math.abs(w)<.06){S.pk=dt;S.o_=0}else{S.mv=1;S.x+=Math.sign(w)*Math.min(Math.abs(w),2.2*dt)}break}
    case 'dive':{const k=clamp(S.t/.34,0,1);S.up=1-ease(k);if(k>=1){shGo(S,'in');S.gk=0;S.z=.9}break}
    case 'take':{/* (flat as it lies it turns round his boots until it falls away from the sun, like the shadow of anybody) */const k=clamp(S.t/1.15,0,1),e=ease(k);if(S.l0===undefined||S.t<=dt*1.5){S.l0=S.lean;S.x0=S.x;S.u0=S.up;S.fl_=S.up>.9&&Math.abs(S.lean)>1.1;S.tf=S.f*(S.fl_?1:-1)}if(S.fl_){S.up=1;S.tk=e;S.x=lerp(S.x0,p.x,e)}else{S.up=S.u0*(1-e);S.lean=S.l0*(1-e);S.x=lerp(S.x0,p.x,e)}S.e=1;S.ar=lerp(S.ar,.3,Math.min(1,dt*3));if(k>=1){S.tk=0;shGo(S,'mine')}break}
    // it has him: it lies at his boots as if it had always been his
    case 'mine':S.up=S.lean=0;S.tk=0;/* (it hangs on to the boot he shakes) */S.x=p.x+p.face*(EV.un>0&&EV.un<1.45&&EV.un>.25?.3+.12*Math.sin((1.45-EV.un)*17):0);S.f=S.tf?-S.tf:p.face;S.e=1;{const w=.32+.2*Math.sin(S.t*5.7);S.ar+=(w-S.ar)*Math.min(1,dt*8)}if(EV.un>0&&p.mv)EV.un=Math.min(EV.un,.02);if(EV.un>0){const w0=EV.un;EV.un-=dt;if(w0>.5&&EV.un<=.5&&!p.mv&&EV.g!==null){EV.g=null;EV.vy=3.1;EV.air=9;EV.hold=0;EV.cut=1;snd('tic',.4,.6,p.x)}}if(EV.un<=0&&S.un!==1&&!(EV.g===null&&EV.y>.02)){S.un=1;snd('thud',.5,1.2,p.x);dustUp(EV.dv,p.x,.04,.35,7,.7,0);const j=shNext(S);if(j>=0)shSlip(S,j);else shWalk(S)}break;
    case 'spot':{const u=S.t-.5;S.up=1;S.e=1;S.lean*=Math.exp(-dt*12);if(u>0){S.x+=dt*(1.2+3.4*Math.min(1,u));S.y=.5*Math.abs(Math.sin(u*6))*Math.max(0,1-u*.45)}}if(S.x-camX>VW+2)shGo(S,'gone');break}}
  for(const S of SS){const h=S.ht;if(!h||h.st==='lie')continue;h.t+=dt;h.x+=h.v*dt;if(h.st==='fly'){h.y+=(.3-h.y)*Math.min(1,dt*9);h.a=.12*Math.sin(h.t*16);if(!h.hit&&Math.abs(h.x-p.x)<.42&&EV.y<.55&&!end){if(aPInv()){const q_=p.roll;if(q_&&!q_.perf&&q_.t<=AQ.roll.perf+.1){q_.perf=1;aPerf({x:S.x,face:S.f})}h.hit=1}else{h.hit=1;h.v*=-.4;aHitP({x:S.x,face:Math.sign(h.v)||1,k:'shade'},{d:10,kb:.5,round:1});snd('thud',.5,1.3,h.x)}}if(h.hit&&h.v*S.f<0&&(h.x-S.x)*S.f<1)h.v*=.25,h.st='fall',h.vy=.6;/* (off his belly it comes to lie before its owner's feet) */if(h.st==='fly'&&(h.t>1.05||Math.abs(h.v)<2))h.st='fall',h.vy=.6}
    else if(h.st==='bat'){h.a+=dt*14*Math.sign(h.v);h.y+=(.9-h.y)*Math.min(1,dt*7);if(Math.abs(h.x-S.x)<.4){h.v*=-.15;h.st='fall';h.vy=2.4;S.M-=1;S.hi=.22;S.l0=S.lean;S.f=-Math.sign(S.x-p.x)||S.f;S.ov=0;S.pk=0;snd('hitH',.8,.9,S.x);if(S.M<=.01){S.M=.1}shGo(S,'over')}else if(h.t>1.4)h.st='fall',h.vy=0}
    else{h.vy-=9*dt;h.y+=h.vy*dt;h.v*=1-2*dt;h.a*=1-4*dt;if(h.y<=0){h.y=0;h.a=0;h.st='lie';snd('puff',.4,1.2,h.x)}}}
  for(const q_ of SCR){q_.t+=dt;q_.vx*=1-1.8*dt;q_.vy-=3.2*dt;if(q_.vy<-.9)q_.vy=-.9;q_.x+=(q_.vx+.5*Math.sin(q_.t*8+q_.p))*dt;q_.y=Math.max(0,q_.y+q_.vy*dt);q_.a+=q_.w*dt}for(let i=SCR.length;i--;)if(SCR[i].t>SCR[i].T)SCR.splice(i,1);
  for(const b of BRD){b.t+=dt;if(b.r)continue;b.vy-=15*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.w*dt;if(b.y<=b.h){b.y=b.h;if(b.vy<-2.4){b.vy*=-.32;b.vx*=.55;b.w*=-.5;if(b.k<3)snd('knk',.14,1.1,b.x);b.k++}else{b.r=1;b.a=b.a0}}}}
// it has come down full length: whoever's boots are under it or under its hands goes down with them, unless he rolls or is in the air
function shBite(S,o){const p=A.p,r=(p.x-S.x)*S.f+(o||0),R=shReach(S),tx=S.x+S.f*R*.8,k=lerp(1,.4,S.lt);snd('thud',.7*k+.1,.9,tx);snd('puff',.5,.6,tx);for(const u of [.3,.75,1.1])dustUp(EV.dv,S.x+S.f*R*u,.04,.3*k+.1,Math.round(5*k)+2,.55,S.f);A.shake=Math.max(A.shake,5*k);
  if(r>.3&&r<R+.25&&EV.y<.4&&!A.end){if(aPInv()){const q_=p.roll;if(q_&&!q_.perf&&q_.t<=AQ.roll.perf+.1){q_.perf=1;aPerf({x:S.x,face:S.f})}}else{aHitP({x:S.x,face:S.f,k:'shade'},{d:S.lt>.5?9:18,kb:.5,round:1});EV.prs=S.lt>.5?.3:1;if(!A.end)aSoon(.6,()=>{if(!A.end)shSay('tk',"That's my shadow's place!",1.35)});if(A.end==='lost'){for(const o of SS)if(o!==S&&(o.st==='wind'||o.st==='rise')){o.ar=0;o.lean=0;shWalk(o,1)}EV.by=S}}}}
// a blow of his: what it finds in front of him, from his boots up to where the iron reaches
const shBirds=x=>{for(const b of BD)if(b.st==='sit'&&Math.abs(b.x-x)<1.7)aSoon(.04+.11*Math.abs(b.x-x),()=>EV.on&&b.st==='sit'&&bUp(b,b.x<x?-1:1))};
const shBody=S=>!(S.st==='slip'||S.st==='in'||S.st==='spot'||S.st==='gone'||S.st==='dive'||S.st==='mine'||S.st==='flut'&&S.y>1.5||S.up<.6);
function shStruck(s_,W){const p=A.p,y0=EV.y-.15,y1=EV.y+1.35,at=(x,m)=>{const r=(x-p.x)*p.face;return r>-.38&&r<W.reach+m};let any=0;
  for(const S of SS){if(s_.hit.has(S)||!shBody(S))continue;const l=shLen(S)*1.5;let hit=0;for(let u=0;u<=1;u+=.1){const x=S.x+S.f*Math.sin(S.lean)*l*u,y=S.y+Math.cos(S.lean)*l*u;if(y>=y0&&y<=y1&&at(x,.3))hit=1}if(!hit)continue;s_.hit.add(S);any=1;shHurt(S,W)}
  for(const S of SS){const h=S.ht;if(h&&h.st==='fly'&&!s_.hit.has(h)&&at(h.x,.45)&&h.y>y0&&h.y<Math.min(y1,.95)){s_.hit.add(h);any=1;h.st='bat';h.t=0;h.x=p.x+p.face*Math.max(.75,Math.min(1.15,(h.x-p.x)*p.face));h.y=Math.min(.55,h.y);for(let i=0;i<9;i++)A.parts.push({x:h.x-p.face*.25,y:h.y+.3,vx:rand(-1.5,2.5)*p.face,vy:rand(.2,2.4),t:rand(0,.08),c:i%3?'#ffc060':'#fff0c0',e:rand(.022,.045),g:1});h.v=Math.sign(S.x-p.x||p.face)*9;snd('ham',.5,1.1,h.x);p.crit=Math.max(p.crit||0,0);A.stop=.12}}
  // a shadow on the ground can't be struck: the iron throws up coal dust, the two eyes shut, and it is off to another place
  for(const S of SS)if(S.st==='in'&&S.e>.3&&EV.y<.5&&!s_.hit.has(S)&&at(S.x-EVS[0]*.8,.35)){s_.hit.add(S);any=1;S.e=0;S.z=1;S.off=.16;dustUp(EV.du,p.x+p.face*.85,.05,.3,6,.6,p.face);snd('puff',.5,1,p.x);snd('knk',.2,.8,p.x)}
  // the crates, and whoever lies in their shadow
  for(const h of HS)if(h.hp>0&&!h.gone&&!s_.hit.has(h)&&EV.y<.9&&at(h.x+(h.k==='c2'?-.1:0),h.k==='c2'?.75:.4)){s_.hit.add(h);any=1;h.hp-=W.heavy||W.big?2:1;h.jolt=.25;snd('dlog',.7,1,h.x);aBurst(h.x-p.face*.3,.5,'#a47c50',5);if(h.hp<=0)shBreak(h,p.face)}
  for(const l of LT)if(!s_.hit.has(l)&&at(l.x,.3)&&(W.heavy?EV.y<1.9:EV.y>l.y-1.2&&EV.y<l.y+.2)){s_.hit.add(l);any=1;l.v+=p.face*5;snd('glance',.5,1.1,l.x);for(let i=0;i<18;i++)A.parts.push({x:l.x-p.face*.12,y:l.y-.2,vx:rand(-2.2,2.2)+p.face,vy:rand(.2,3),t:rand(0,.1),c:i%3?'#ffc060':'#fff0c0',e:rand(.026,.055),g:1});if(l.on<=0)snd('fireL',.5,1.3,l.x);l.on=SQ.burn;l.pop=.3;A.stop=Math.max(A.stop,.09)}
  if(any)A.stop=Math.max(A.stop,W.heavy?.08:.045)}
function shHurt(S,W){const p=A.p,open=S.st==='lie'||S.st==='over'||S.st==='daze',/* on its face, on its back or dazed it can't hold itself together: twice as much comes off */n=(W.heavy?3:W.big?1.5:1)*(open?2:S.lt>.5?1.7:1),l=shLen(S)*1.4,L0=shLen(S);S.M-=n;S.hi=.22;snd(W.heavy||W.big?'hitH':'hit',.8,.8,S.x);snd('cut',.6,.8,S.x);
  for(let i=0;i<5+Math.min(4,n)*4;i++){const u=.15+.8*R0(),y=S.y+Math.cos(S.lean)*l*u;SCR.push({x:S.x+S.f*Math.sin(S.lean)*l*u,y:Math.min(y,EV.y+1.5),vx:p.face*(1+R0()*2.4),vy:.4+R0()*2,a:R0()*6,w:(R0()-.5)*9,s:.07+.1*R0(),t:0,T:.7+.7*R0(),p:R0()*6})}
  if(S.M<=.01){if(S.tw!==undefined)shSplit(S);S.ht=null;S.h=-1;S.to=undefined;S.M=0;S.L0=L0;S.y=0;S.lean*=.4;S.rot=0;S.ar=.4;S.lb=S.jx=undefined;S.gl=0;shGo(S,'spot');snd('pop',.7,.7,S.x);snd('eff',.3,1.6,S.x);A.stop=Math.max(A.stop,.09);return}
  // a heavy blow while it leans back: over it goes, the other way
  if((W.heavy&&(S.st==='rise'||S.st==='wind'||S.st==='walk')||S.hat===4&&S.tw===undefined&&S.st==='wind')&&S.up>.9){/* (the one with the pack on his back goes over at any blow while he leans back) */if(S.tw!==undefined)shSplit(S);else{S.l0=S.lean;S.f=-p.face;S.gl=0;S.ov=0;shGo(S,'over')}}
  else if(S.tw!==undefined&&S.M<=8)shSplit(S)}
// two again: each goes its own way
function shSplit(S){const o=SS.find(z=>z.into===S),m=Math.max(1.5,S.M/2);S.tw=S.l2=S.a2=undefined;S.b1=0;S.M=m;S.gl=0;S.lb=undefined;S.h=-1;S.lean=0;if(o){Object.assign(o,shNew(0,{h:-1,x:S.x-S.f*.3,M:m,st:'flut',t:.35,vx:-S.f*2.2,f:-S.f,up:1,e:1,hat:o.hat,wd:o.wd}))}S.vx=S.f*2.2;S.t=.35;S.st='flut';snd('cut',.8,.7,S.x);snd('flap',.7,.7,S.x)}
function shBreak(h,d){h.gone=1;for(let i=PL_.length;i--;)if(PL_[i].i===h.i){if(EV.g===PL_[i]){EV.g=null;EV.air=0;EV.vy=0}PL_.splice(i,1)}snd('dfall',.8,1,h.x);snd('crack',.7,1,h.x);dustUp(EV.du,h.x,.1,.5,9,.8,d);
  const C=h.k==='c2'?[[-.42,.4],[.44,.37],[-.34,1.15]]:[[0,.39]];for(const [cx,cy] of C)for(let i=0;i<7;i++){const v=i<4;BRD.push({x:h.x+cx+(v?(i-1.5)*.19:(i-5)*.05),y:cy+(v?0:(i-5)*.3),vx:d*(.5+R0()*2)+(R0()-.5)*1.4,vy:1.2+R0()*2.6,a:v?1.57:0,a0:(R0()-.5)*.3+(R0()<.25?1.2*(R0()-.5):0),w:(R0()-.5)*10,l:.5+.24*R0(),h:.04+.05*(i%3),t:0,k:0,c:mix('#a47c50',R0()<.5?'#b98f5e':'#8a6444',R0()*.7)})}}
// what they look like: first those that lie, on the ground and under everything else; then those that stand, before the things
// what it does with its hands and its hat, and where it looks
function shPose(S,k){const gr=S.up>=.5&&S.up<1?ease(clamp(S.up*2-1,0,1)):1,L=lerp(.34,shLen(S)*(k?.94:1),gr),F=shFig(L),f=S.f,px=A.p.x-S.x,o={L,a:S.oa,who:k?S.tw:S.hat===5?1:S.hat,hat:k?S.tw:S.hat,e:S.oa===undefined?S.e:0,fr:S.fr,mv:S.mw||0,ar:k&&S.a2!==undefined?[S.a2,S.a2]:[S.ar,S.ar],ph:S.ph+k*2,tone:k?1:0,gx:clamp(px*f*.8,-1,1),gy:S.up>.5?.55:0,bn:0,nod:0,lid:S.st==='wind'||S.st==='toss'||S.st==='fall'?1:S.st==='bald'||S.st==='mine'||S.st==='take'?-1.1:-.5};
  if(S.st==='wind'||S.st==='rise'||S.st==='walk')o.nod=.16*(S.up>.9?1:0)*(S.mk=(S.mk||0)+(1-(S.mk||0))*.1);else S.mk=0;
  if(S.st==='toss'&&!k){/* off the head, back, and forward with the whole arm *//* with the hand behind him, so that it never goes across his face */const u=S.t/SQ.toss,a=ease(clamp((u-.08)/.22,0,1)),b=ease(clamp((u-.34)/.2,0,1)),e=clamp((u-.84)/.16,0,1);o.hold=[lerp(lerp(lerp(-.55,-.42,a),-.72,b),1.05,e*e),lerp(lerp(lerp(F.sy+F.al*.8,F.hy-.19*F.hs,a),F.hy-.5,b),F.sy+.1,e*e)];o.ar=[.34*b*(1-e),0];o.hat=1;if(u>.32)o.held={a:lerp(-.7*b,.1,e)}}
  if(S.hi>0&&S.st!=='lie'&&S.st!=='over'&&S.st!=='spot'){/* struck: it squeezes its eyes shut and holds its arms before it */const h=S.hi/.22;o.e=Math.min(o.e,.3);o.nod=-.18*h;o.reach=[.95,lerp(F.sy+F.al*.8,F.sy+.3,h)]}
  if(S.hat===3&&(S.st==='wind'||S.st==='fall'||S.st==='lie')&&!k){/* he pulls his helmet down with both hands and comes head first */const h=S.st==='wind'?ease(clamp(S.t/(S.wT||.8)*2.4,0,1)):1;o.hold=[lerp(-.45,-.44,h),lerp(F.sy+F.al*.9,F.hy-.24*F.hs,h)];o.reach=[lerp(.45,.52,h),lerp(F.sy+F.al*.9,F.hy-.24*F.hs,h)];o.nod=.3*h;o.hd_=h}
  if(S.st==='star'){const h=ease(clamp(S.t/.12,0,1))*(1-ease(clamp((S.t-SQ.star+.14)/.14,0,1)));o.reach=[lerp(.5,.3,h),lerp(F.sy+F.al*.9,F.hy+.02*F.hs,h)];o.hold=[lerp(-.5,-.16,h),lerp(F.sy+F.al*.9,F.hy+.02*F.hs,h)];o.nod=.3*h;o.e=Math.min(o.e,1-.9*h)}
  if(S.rc_>0&&!k){o.reach=[lerp(.5,1.25,S.rc_),lerp(F.sy+F.al,F.sy+.35,S.rc_)];o.nod=.1*S.rc_}
  if(S.st==='bald'){/* he steps on the brim, the hat turns over in the air and lands on his head */const u=S.pk>0?S.pk/SQ.pick:0;o.hat=S.hat;o.held=null;o.ar=[.12+.3*ease(clamp(u*5-1,0,1))*(1-ease(clamp(u*4-3,0,1))),.12];o.stp=Math.sin(Math.PI*clamp(u/.3,0,1));o.nod=u>.3?-.32*(1-ease(clamp((u-.72)/.14,0,1)))+.16*Math.sin(Math.PI*clamp((u-.84)/.16,0,1)):.25*Math.min(1,u*8);o.gy=u>.3?-.7:.9}
  return o}
function shDraw(S){const u=S.lt,two=S.tw!==undefined;for(const k of two?[1,0]:[0]){const o=shPose(S,k),f=S.f,im=shSil(o,U*dpr*EV.z*lerp(1,.9,u)),le=(k&&S.l2!==undefined?S.l2:S.lean)+S.rot*f,sq=S.up>=1?u*clamp((Math.abs(le)-.35)/.9,0,1):0;/* (a short one doesn't lie there full length: it lands flat on its belly like a pancake, its arms to both sides) */
    shLay(im,(S.x+(two?f*(k?-.42:.22):0)-camX)*U,GY+(EV.cy+.03-S.y)*U,f,{up:S.up,a:o.a,L:o.L,w:lerp(1,.86,u)*S.wd,lean:le*(1-.93*sq),sq,tk:S.tk||0,ph:S.ph+k,wob:S.hi>0?S.hi/.22:0})}}
const shHats=()=>{for(const S of SS){const h=S.ht;if(!h||h.on)continue;const z=U*.95;g.save();g.translate((h.x-camX)*U,GY+(EV.cy+.02-h.y)*U);g.rotate(h.a*(h.v<0?-1:1));g.scale(z,z);g.translate(-.03,.13);/* (a thin edge of the evening round it, or it would melt into whoever stands behind it) */g.strokeStyle='#c8664a';g.lineWidth=.075;g.lineJoin='round';g.stroke(RPB([-.27,-.98,.35,-.95,.31,-.16,-.25,-.18],.03,.02,3));g.stroke(EL(.03,-.17,.56,.075));SHH[1]();g.restore()}};
const shSeen=S=>S.x-camX>-4&&S.x-camX<VW+5;
function shLie(){const gy=GY+(EV.cy+.05)*U;for(const S of SS){if(!shSeen(S))continue;if(S.st==='in'){if(S.e>.03){S.oa=.4*S.e*ease(S.gk??1);shDraw(S);S.oa=undefined}if(S.e>.03)for(const w of S.tw!==undefined?[0,1]:[0]){// two eyes in the shadow of the thing: they look at him and close now and then (and where two of them lie there are two pairs)
      const h=lerp(1.2,clamp((S.x-camX-.35)/EVS[0],.3,shEyeH(S))*(w?.5:1),ease(S.gk??1)),x=(S.x-camX-EVS[0]*h)*U,y=gy-EVS[1]*h*U,b=((EV.t+S.ph+w*1.1)%2.7)<.1?.15:1,lx=clamp((A.p.x-S.x+EVS[0]*h)*.02,-.035,.035)*U;for(const q_ of [-.11,.11]){const r=.095*U;g.save();g.translate(x+q_*U,y);g.scale(1,Math.max(.1,S.e*b)*.72);const z=g.createRadialGradient(lx,0,0,0,0,r);z.addColorStop(0,'#fff4d2');z.addColorStop(.55,'#ffc76c');z.addColorStop(1,'#ff9440');g.fillStyle=z;g.beginPath();g.ellipse(0,0,r,r*1.1,0,0,TAU);g.fill();g.restore()}}}
    else if(S.st!=='gone'&&S.up<.5)shDraw(S)}}
function shStand(){for(const S of SS){if(!shSeen(S)||S.st==='in'||S.st==='gone'||S.up<.5||S.st==='spot'&&S.t>=.42)continue;
    shDraw(S)}shHats()}
function shSpots(){for(const S of SS){if(S.st!=='spot'||S.t<.42||!shSeen(S))continue;{const r=(.2+.04*Math.sin(S.t*9))*U,x=(S.x-camX)*U,y=GY+(EV.cy-S.y)*U-r*.8;g.save();g.translate(x,y);g.scale(1+.12*Math.cos(S.t*13),1-.12*Math.cos(S.t*13));fl(SO([-r,0,-r*.72,-r*.74,0,-r,r*.74,-r*.7,r,.02*r,r*.7,r*.76,0,r*.98,-r*.74,r*.7],1),INKS);for(const q_ of [-.3,.34])shEye(q_*r+.12*r,-.12*r,.26*r,1,.6,.1);g.restore()}}}
// beaten: one of them has his boots. It gets dark, and he is at the entrance again with a stranger's shadow, which doesn't fit
function shLost(dt){if(A.end!=='lost')return;A.endT+=dt;const S=EV.by||SS.find(o=>o.st!=='gone')||SS[0];if(A.endT>.55&&S.st!=='mine'&&S.st!=='take'&&A.endT<2.6){S.h=-1;S.to=undefined;S.lb=undefined;S.gl=0;S.ht=null;shGo(S,'take');snd('puff',.5,.6,S.x)}EV.dk=clamp((A.endT-2.1)/.6,0,1);
  if(A.endT>2.9){const p=A.p,hat=S.hat===5?1:S.hat;A.end=null;A.endT=0;Object.assign(p,{hp:p.max,x:5.2,face:-1,hurt:0,inv:1.2,sw:null,ch:null,roll:null,kb:0,mv:false});Object.assign(EV,{y:0,vy:0,g:0,cx:null,e:0,px:undefined,by:null,un:2.6});shReset();const Z=SS.find(o=>o.hat===hat);Z.h=-1;Z.x=p.x;shGo(Z,'mine');EV.sd.ft=0;aSoon(.7,()=>shSay('ft',"That's not mine!",1.9))}}
// what his words leave free: the faces and lifted hands of the strangers, the lanterns, the hat in the air
function evKeep(){const R=[],z=EV.z,Y=GY+EV.cy*U*z,a=(x,y0,y1,hw,w)=>{const p=(x-hw-camX)*U*z,q=(x+hw-camX)*U*z;if(q>0&&p<SW)R.push([p-6,Y-y1*U*z-6,q+6,Y-y0*U*z+6,w])};
  for(const S of SS)if(S.up>.5&&S.st!=='gone'&&S.st!=='in'&&S.st!=='mine'){const l=shLen(S)*1.5,c=Math.cos(S.lean),x=S.x+S.f*Math.sin(S.lean)*l*.8;if(c>.3)a(x,S.y+l*c*.35,S.y+l*c*1.15,.6,8)}
  for(const l of LT)a(l.x,l.y-.3,l.y+.3,.22,4);for(const S of SS)if(S.ht&&S.ht.st!=='lie')a(S.ht.x,S.ht.y-.1,S.ht.y+.6,.4,4);return R}
function shSpeak(){const S=EV.say;if(S){const p=A.p,z=EV.z,x=(p.x-camX)*U*z,y=GY*1;g.save();g.globalAlpha=clamp(Math.min(S.t/.12,(S.T+.25-S.t)/.25),0,1);const Y=GY*1+(EV.cy-EV.y)*U*z;sayPut(S,'me',x,Y-1.42*U*z,x,Y-1.05*U*z,S.s,Math.min(270,SW*.66));g.restore()}sayGone()}
function scraps(){for(const q_ of SCR){const x=(q_.x-camX)*U,y=GY+(EV.cy-q_.y)*U,s_=q_.s*U,k=1-q_.t/q_.T;g.save();g.globalAlpha=Math.min(1,k*2);g.translate(x,y);g.rotate(q_.a);g.fillStyle=INKS;g.beginPath();g.moveTo(-s_,0);g.quadraticCurveTo(-s_*.2,-s_*.8,s_,-s_*.1);g.quadraticCurveTo(s_*.1,s_*.5,-s_,0);g.fill();g.restore()}}
function boards(){for(const b of BRD){const x=(b.x-camX)*U,y=GY+(EV.cy+.02-b.y)*U;if(x<-U||x>SW+U)continue;tf(x,y,U,()=>cel(RPB([-b.l/2,-.055,b.l/2,-.05,b.l/2-.02,.055,-b.l/2+.03,.05],.012,.01,(b.l*99)|0),mix(b.c,'#7a4a62',.45),{sd:.03,lw:.85}),-b.a)}}
function lamps(top){for(const l of LT){const x=(l.x-camX)*U,y=GY+(EV.cy-l.y)*U;if(x<-3*U||x>SW+3*U)continue;
    if(!top){const px=x+.36*U;g.lineCap='round';for(const [w,c] of [[.075,OUT],[.035,'#6b4a44']]){g.strokeStyle=c;g.lineWidth=w*U;g.beginPath();g.moveTo(px,y-.46*U);g.quadraticCurveTo(x+.1*U,y-.52*U,x,y-.36*U);g.stroke()}
      g.save();g.translate(x,y-.36*U);g.rotate(l.a);if(l.l>.02)lglow(0,.42*U,(.95+2.4*(l.pop||0))*U,'#ffe2a0',.8*Math.max(l.l,(l.pop||0)*3));lantern(0,.16*U,1.25*U,l.l>.4);g.restore()}
    else if(l.l>.02){const f=1+.03*Math.sin(EV.t*9+l.x)+.02*Math.sin(EV.t*23);g.save();g.globalCompositeOperation=LITE;g.globalAlpha=.34*l.l*f;const gy=GY+(EV.cy+.12)*U,q_=g.createLinearGradient(0,y,0,gy);q_.addColorStop(0,'rgba(255,226,160,.9)');q_.addColorStop(1,'rgba(255,214,140,.12)');g.fillStyle=q_;g.beginPath();g.moveTo(x-.16*U,y);g.lineTo(x-1.75*U,gy);g.quadraticCurveTo(x,gy+.5*U,x+1.75*U,gy);g.lineTo(x+.16*U,y);g.fill();g.restore();g.save();g.translate(x,gy);g.scale(1,.24);lglow(0,0,2.1*U,'#ffe2a0',.75*l.l*f);g.restore()}}}
const aPartsIn=()=>{for(const q_ of A.parts){const x=(q_.x-camX)*U,y=GY+(EV.cy-q_.y)*U,k=clamp(1.6-q_.t*1.6,0,1);if(k<=0)continue;g.globalAlpha=k;if(q_.e){g.fillStyle=q_.c;g.beginPath();g.arc(x,y,q_.e*U*(.5+.5*k),0,TAU);g.fill()}else{const r=(q_.r||.05)*U;cel(PL([x-r,y-r*.3,x-r*.1,y-r,x+r,y-r*.2,x+r*.3,y+r*.9]),mix(q_.c,'#7a4a62',.4),{sd:.01,lw:.7})}}g.globalAlpha=1},
shPops=()=>{if(!A.pops.length)return;g.save();g.translate(0,EV.cy*U);A.pops.forEach(aPopDraw);g.restore()};
// where the sun stands on the screen, and how large it is
// (hi: how much room there is between the ground and the rock above; on a phone on its side sun and bird are as large as fits)
const hiOf=()=>clamp((GY/U-1.5)/5.2,.5,1),sunAt=()=>{const e=EV.e,port=SH>SW,h=lerp(1,hiOf(),e);return [SW*lerp(port?.9:.86,port?.46:.5,e),GY+(EV.cy*.05-lerp(1.75,2.15*h,e))*U,lerp(1.1,2.15,e)*h*U]};
const DOT=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),q=x.createRadialGradient(64,64,0,64,64,64);[[0,1],[.2,.62],[.45,.26],[.75,.06],[1,0]].forEach(([a,b])=>q.addColorStop(a,`rgba(255,150,70,${b})`));x.fillStyle=q;x.fillRect(0,0,128,128);return c})();
function evDraw(){const S=[SW,SH,GY],z=EV.z;SW/=z;SH/=z;GY/=z;try{evPaint()}finally{[SW,SH,GY]=S;g.setTransform(dpr,0,0,dpr,0,0)}if(A.flash>0){g.fillStyle=`rgba(200,40,20,${(A.flash*.35).toFixed(3)})`;g.fillRect(0,0,SW,SH)}shSpeak();if(EV.dk>0){g.globalAlpha=EV.dk;g.fillStyle='#1c0c24';g.fillRect(0,0,SW,SH);g.globalAlpha=1}}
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
  shades();shLie();
  if(camX<4){const w=4.6*U,h=6.6*U;g.drawImage(IM.gate,(-.55-camX)*U,GY+(EV.cy+.5)*U-h,w,h)}
  for(const z of HS)if(z.k==='pole')thing(z.k,z.x);
  for(const w of WR){if(w.b-camX<-1||w.a-camX>VW+1)continue;const q=new Path2D();for(let i=0;i<=22;i++){const u=i/22,x=lerp(w.a,w.b,u),b=EV.g===w||w.d?wrY(w,x):wrY(w,x);q.lineTo((x-camX)*U,GY+(EV.cy-b)*U)}g.lineCap=g.lineJoin='round';g.strokeStyle=OUT;g.lineWidth=.05*U;g.stroke(q);g.strokeStyle='#a5604c';g.lineWidth=.022*U;g.stroke(q)}
  for(const z of HS)if(z.k!=='pole'&&!z.gone)thing(z.k,z.x+(z.jolt>0?.03*Math.sin(z.jolt*70)*z.jolt/.25:0));boards();if(EV.dv.length){g.save();g.translate(0,EV.cy*U);dustDraw(EV.dv,'#c98a6c');g.restore()}shStand();lamps(0);
  for(const b of BD){const X=(b.x-camX)*U;if(X<-U||X>SW+U)continue;const fl_=b.st==='fly';bird(X,GY+(EV.cy-b.y-(b.hp>0?.1*Math.sin(Math.PI*b.hp/.2):0))*U,U*.62*b.s,b.f,{w:fl_?Math.sin(b.fl*1):null,k:b.k,hd:fl_?0:clamp((EV.y+.6-b.y)*-.14,-.2,.42)})}
  if(EV.du.length){g.save();g.translate(0,EV.cy*U);dustDraw(EV.du,'#c98a6c');g.restore()}
  {const p=A.p,px=(p.x-camX)*U,gy=GY;EV.nos=1;EV.up=(EV.up||0)+((EV.g===null&&!p.roll?.08:0)-(EV.up||0))*.3;const Y=EV.cy-EV.y-EV.up;lit(px,gy+Y*U,1.5,1.9,1.5,.35,()=>{g.translate(0,Y*U);const k=(EV.prs||0)>.55?1:ease((EV.prs||0)/.55);if(k>0){g.translate(px,GY+.1*U);g.scale(1+.06*k,1-.12*k);g.translate(-px,-GY-.1*U)}aMinerAt(t)},0,a=>{for(const S of SS)if(shOver(S)){S.oa=a;shDraw(S);S.oa=undefined}});EV.nos=0}
  shSpots();scraps();lamps(1);if(A.parts.length)aPartsIn();shPops();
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
// ---- the music: one piece in two layers of exactly the same length, played together from the first bar on. The evening itself is always there; what rises while a shadow stands on its feet lies under it, so no other piece begins when a fight does
const MU={lv:0,hold:0};
function evMus(){if(!ac||!SBUS)return;const now=ac.currentTime,run=ac.state==='running',vol=musVol(),a=MUS.dusk||(MUS.dusk={f:'music/evening.mp3?v=1',a:.3,len:107.3,v:.25}),b=MUS.dusk2||(MUS.dusk2={f:'music/evening2.mp3?v=1',a:.3,len:107.3,v:.2});
  if(vol>0&&run){musLoad('dusk');if(a.b)musLoad('dusk2')}
  const near=A&&!A.end&&SS.some(S=>S.up>.3&&!['in','slip','gone','spot','mine','dive'].includes(S.st)&&Math.abs(S.x-A.p.x)<Math.max(6.5,VW));if(near)MU.hold=now+2.2;
  const up=near||now<MU.hold&&A&&!A.end?1:0,low=A&&A.end?.45:1;
  for(const [m,w] of [[a,a.v*vol*low],[b,b.v*vol*up]]){if(!m.b||!run)continue;
    if(!m.s){if(!w&&m===a)continue;if(!MBUS){MBUS=ac.createGain();MBUS.connect(sndOut())}const s=m.s=ac.createBufferSource(),g=m.g=ac.createGain(),t=now+.06;if(!MU.t0)MU.t0=t;s.buffer=m.b;s.loop=true;s.loopStart=m.a;s.loopEnd=m.a+m.len;g.gain.value=0;s.connect(g);g.connect(MBUS);s.start(t,m.a+((t-MU.t0)%m.len+m.len)%m.len);g.gain.setValueAtTime(0,t);m.w=0}
    if(Math.abs(w-m.w)>1e-4){const tau=m===a?(w<m.w?.5:1.1):w>m.w?.55:1.5;m.w=w;m.g.gain.cancelScheduledValues(now);m.g.gain.setTargetAtTime(w,now,tau)}}
  MU.lv=up}
function evMusOff(){for(const k of ['dusk','dusk2']){const m=MUS[k];if(m&&m.s){try{m.g.gain.setTargetAtTime(0,ac.currentTime,.3);m.s.stop(ac.currentTime+2)}catch(e){}m.s=m.g=null}}MU.t0=0;MU.hold=0}
function evOn(){if(EV.on)return;Object.assign(KEEP,{update,render,hud,mvPlace,resize,playerLook,shadowE,snd,scene,LO});H0.spd=AQ.spd;KEEP.aHits=aHits;aHits=(s_,W)=>shStruck(s_,W);KEEP.sayKeep=sayKeep;sayKeep=evKeep;KEEP.musTick=musTick;musTick=evMus;EV.sd={};EV.say=null;EV.by=null;shReset();
  if(!$('fju')){const b=document.createElement('button');b.id='fju';b.className='btn dark fsk';b.setAttribute('aria-label','Jump');b.innerHTML='<svg viewBox="0 0 40 40" width="62%" height="62%" style="display:block;margin:auto;pointer-events:none"><path d="M20 5.5 31.5 18.5 25.5 18.2 25 27 15 27 14.6 18.2 8.5 18.5Z" fill="#f0dcae" stroke="#2b1d16" stroke-width="2.6" stroke-linejoin="round"/><path d="M12 33.2Q20 30.6 28 33.2" fill="none" stroke="#2b1d16" stroke-width="5.4" stroke-linecap="round"/><path d="M12 33.2Q20 30.6 28 33.2" fill="none" stroke="#d9b98a" stroke-width="2.2" stroke-linecap="round"/></svg>';$('fui').appendChild(b)}
  LO={w:'pick',e:'',sp:[],pk:[],r:[]};A=aNew({phase:'fight',foes:[],lo:.9,hi:LEN-1.2,p:{x:2.4,face:1}});A.t=1;A.p.swEnd=-9;
  Object.assign(EV,{on:1,z:1,t:0,y:0,vy:0,g:0,air:0,cx:null,cy:0,e:0,ld:0,lk:0,jb:0,jd:0,du:[],dv:[],px:undefined,bell:-9,fl:Array.from({length:SH>SW?46:60},()=>({x:R0()*20,y:R0(),z:.3+.9*R0(),v:.12+.25*R0(),w:.014+.02*R0(),q:.5+R0(),r:.012+.03*R0()*R0(),a:.35+.5*R0()}))});
  update=dt=>{if(SW!==EV.lw||SH!==EV.lh||U!==EV.lu||dpr!==EV.ld_)evLay();evStep(dt)};render=()=>evDraw();hud=()=>{};mvPlace=()=>{};resize=()=>{KEEP.resize();evLay()};
  {const h=KEEP.playerLook,s=KEEP.shadowE,n=KEEP.snd;playerLook=()=>Object.assign(h(),{lamp0:1},evLook());shadowE=(...a)=>{if(!EV.nos)s(...a)};snd=(k,...a)=>{if(EV.hush&&k==='stM')return;return n(k,...a)}}
  const b=document.body.classList;b.add('fgt','fin');$('fui').classList.remove('hide');$('mv').style.display='';LS.forEach(([n,f])=>addEventListener(n,f,true));resize();bStep(0)}
function evOff(){if(!EV.on)return;EV.on=0;LS.forEach(([n,f])=>removeEventListener(n,f,true));({update,render,hud,mvPlace,resize,playerLook,shadowE,snd,LO,aHits,sayKeep,musTick}=KEEP);evMusOff();AQ.spd=H0.spd;A=null;document.body.classList.remove('fgt','fin');$('fui').classList.add('hide');$('fju').style.visibility='hidden';resize()}
window.EVE={load:evLoad,on:evOn,off:evOff,step:evStep,EV,BD,WR,PL:PL_,ST,SS,HS,LT,BRD,SCR,MU,shReset,shGo};
})();
