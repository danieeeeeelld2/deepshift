/* ---- section two: The Long Evening (docs/ON_PAPER.md, E1 to E21). A hall under the mole's mine whose coal has burned for fifty years like a sun just before it goes down.
   The file is fetched when it is needed and runs inside the game's own scope (X(…) in new/evening/, later the way down from the giant's kitchen), so everything of the game can be used here; what it lays over the game's own functions it takes off again in evOff().
   He is the figure of the fights here (aNew, aPlayer): walking, a blow, a held blow and the roll are the very same. What is new is the jump (#fju), and that one can stand on things.
   EV: on · y how high his boots are, vy · g what he stands on (null: in the air) · cx, cy the picture's left edge and how far it has risen · e how far he has come, 0 to 1 · wr the wires · bd the birds · fl ash in the air
   The pictures are painted by world/src/eve.js; the sun always stands at the right and low, so every shadow on the ground is the thing itself laid down to the left (EVS). He throws none. ---- */
(()=>{
const LEN=54,PX=59.6,HX=62.9,END=66.6,EVS=[1.75,-.42],SHC='#3b173a',
// how he jumps: up to JH units; less when the finger lets go early. CO after an edge he can still jump, BF a press that came too early waits
JH=1.55,GU=23,GD=31,V0=Math.sqrt(2*GU*JH),CO=.09,BF=.13,VMAX=12,
// the things on the way: [picture, width and height of it in units, the tops one can stand on: from, to, height (and height at the other end)]
TH={d1:[2.9,2,[[-1.3,1.3,1.2]]],d2:[2.2,3.1,[[-.95,.95,2.35]]],c1:[1.4,1.5,[[-.42,.42,.78]]],c2:[2.3,2.3,[[.05,.83,.74],[-.76,.05,1.5]]],cart:[2.1,1.7,[[-.9,.92,1.08]]],tip:[2.5,1.9,[[-1.05,.5,.66,1.4]]],pole:[1.5,4.3,[]]},
// what stands where, from the dark end to the light
ST=[['c1',5.2],['pole',7.1],['cart',9.3],['d1',12.6],['pole',14.1],['c2',17.3],['d2',19.8],['pole',21.1],['tip',24.6],['c1',26.9],['pole',28.2],['d1',30.6],['d2',33],['pole',35.2],['cart',38.2],['c2',40.6],['pole',42.2]],
WY=3.56,WX=.44,EV={on:0,e:0,y:0,vy:0,g:0,cx:0,cy:0,t:0},IM={},SIL={},R0=mulb(5);
const need=['sun','far','mid','gnd','roof','near','bird','d1','d2','c1','c2','cart','tip','pole','gate','fire','firx','stump'];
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
function evStep(dt){EV.t+=dt;const p=A.p;let q=dt;aPopsUpd(dt);A.shake=Math.max(0,A.shake-dt*30);A.flash=Math.max(0,A.flash-dt);if(A.stop>0){A.stop-=dt;q=0}if(q&&A.slow>0){A.slow-=q;q*=AQ.slowK}if(!A.end&&EV.dk>0)EV.dk=Math.max(0,EV.dk-dt*1.6);if(q){A.t+=q;aParts(q);A.parts=A.parts.filter(z=>z.t<1.1);shStep(q);shLost(q);evGaze(q);evWhere(q);const f=p.fr;EV.hush=EV.g===null||EV.g&&WR.includes(EV.g);AQ.spd=(EV.g===null?3.75:3.55)*enSlow();enBrace();aPlayer(q);AQ.spd=H0.spd;if(EV.hush)p.fr=f;const n=Math.ceil(q/.0085);for(let i=0;i<n;i++)evBody(q/n);bStep(q);enStep(q);aSoons(q)}actHud();{const w=SS.some(S=>S.e>.3&&Math.abs(S.x-p.x)<8)||p.hp<p.max;EV.pl=w?1.5:Math.max(0,(EV.pl||0)-dt);const e=$('fp'),d=EV.pl>0?'':'none';if(e.style.display!==d)e.style.display=d}dustStep(EV.du,dt);dustStep(EV.dv,dt);
  {const e=clamp((p.x-3)/(LEN-7),0,1);EV.e+=(e-EV.e)*Math.min(1,dt*2.5)}
  // the picture: he stands a little left of the middle, for the light lies to the right; it only rises with him when he goes high
  EV.z=(1-(SH>SW?.36:SH<520?.1:.16)*ease(clamp((EV.e-.5)/.5,0,1)))*(1-enZoom());VW=SW/U/EV.z;
  let tx;const top=(GY/EV.z-Math.max(60,hudBot?hudBot():60)/EV.z)/U-1.75,ty=Math.max(0,EV.y-top);tx=clamp(p.x-VW*(.5-.09*p.face)+(p.mv||EV.g===null?.85*p.face*Math.min(1,Math.abs(p.vx)/3):0),0,END-VW);if(EV.cx===null)EV.cx=tx;{const S=SS.filter(S=>S.st!=='in'&&S.up>.3&&S.st!=='gone'&&S.st!=='spot'&&S.st!=='mine'&&Math.abs(S.x-p.x)<VW-(S.ht||S.st==='toss'?.9:1.3)).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0];EV.cs=(EV.cs||0)+((S?(m=>{const e=clamp((VW-Math.abs(m-p.x))/2,.9,1.5);return clamp(m-tx,e,VW-e)-(m-tx)})(S.x+S.f*Math.sin(S.lean)*shLen(S)*.9):0)-(EV.cs||0))*Math.min(1,dt*4);{const Z=SS.find(S=>S.st==='mine'||S.st==='take');EV.cm=(EV.cm||0)+((Z?clamp(p.x-3-tx,-1.6,0):0)-(EV.cm||0))*Math.min(1,dt*3.2)}tx=clamp(clamp(tx-EV.cs+EV.cm,p.x-VW+1.05,p.x-1.05),0,END-VW);if(EN.k>0)tx=lerp(tx,enCam(),EN.k)}EV.cx+=(tx-EV.cx)*(1-Math.exp(-dt*4.6));EV.cy+=(ty-EV.cy)*(1-Math.exp(-dt*(ty>EV.cy?7:4)));camX=clamp(EV.cx,0,END-VW)}
/*EN*//* ---- the end of the hall (docs/ON_PAPER.md, "The end of the hall") ----
   From left to right: the open place, the boy, the scorched ground (from SX on), the post with the cage and Pip (PX), the hollow in the wall from which all the light comes (HX).
   The boy is the miner's own shadow, so he is moved and drawn by the miner's own engine: EN.B is a second fight object with him as its miner, and for as long as he acts it stands in the place of A (enAs). The nearer the light, the bigger he is (enSize), and the bigger the slower.
   EN.st is where the story stands, EN.u its clock: away (not there yet) see (Pip whistles) pff (he tries) go (he walks) flame come mock | fight | knock (his pickaxe flies into the wall) blast | wind brink heavy hand past stand | calm quiet ask four done */
const SX=57.9,BH=56.9,/* over her, between her and the light */GX=PX+.55,
  EQ={hp:460,sm:.42,op:2.8,see:[.7,1.05,1.4],q:[13,13,21],h:41,g:48,rest:[.55,.95],calm:4.6,cmn:.45,warn:1,lift:1.15,lift2:.9,tell:.44,ans:.56,stuck:1.45,lull:1.1,glow:.8,gust:1.35,hold:6,p1:4.4,trem:.85},
  EN={},enReset=()=>{for(const k in EN)delete EN[k];Object.assign(EN,{near:0,k:0,t:0,st:'away',u:0,glow:0,bo:null,B:null,sh:[],own:0,whole:0,dark:0,crack:0,gust:0,pip:{},nt:[],wd:0,best:0,hd:0,zo:0,bigK:0});EN.btn=EN.bd_=EN.bl_=1;enAsk()};
const TEA=46.9,WX0=53.2,/* so far the wind throws him */enZoom=()=>(SH>SW?.05:0)*ease(clamp((EN.near-.3)/.7,0,1))+(EN.zo||0),
  enZo=()=>SH>SW?({fight:EN.gm==='big'?.12:0,knock:EN.u>.25?.34:.12,blast:.34,wind:.26,brink:EN.u<.4?.2:.06,heavy:.02,hand:-.12,past:.04,stand:.16,calm:.16,quiet:.1,ask:.08,four:.16,done:.12})[EN.st]||0:SH<520?({wind:.06,stand:.16,calm:.2,quiet:.2,ask:.16,four:.2,done:.2})[EN.st]||0:0,
  enCam=()=>{const b=EN.bo;let l=A.p.x-VW*(['stand','calm','quiet','ask','four','done'].includes(EN.st)?.62:['knock','blast','wind'].includes(EN.st)?.09:.24);if(EN.st==='blast')l=Math.max(l,WX0-.7);if(EN.st==='knock')l=Math.min(l,EN.tip-.9);/* (the head of the big pickaxe is in the picture when it is torn out) *//* (the place where he strikes the wall behind him has to be seen on a narrow phone too) */if(EN.st==='fight'&&EN.gm==='big')l=Math.max(l,Math.min(HX+1.1-VW,A.p.x-1.05));if(b&&EN.st==='fight')l=Math.max(Math.min(l,b.x-1.15*b.s-.2),A.p.x-VW+1.4);if(['see','pff','go','flame'].includes(EN.st))l=Math.max(l,PX+1.1-VW);return clamp(l,0,END-VW)},
  enBig=()=>SH>SW?.66:.62,enBx=()=>(SH>SW?-.06:.17)*SW,enUp=()=>SH>SW?1.5:.25;
const enGo=st=>{EN.st=st;EN.u=0},enT=(a,b)=>clamp((EN.u-a)/(b-a),0,1),enE=(a,b)=>ease(enT(a,b)),enAt=(a,dt)=>EN.u>=a&&EN.u-dt<a;
// for as long as the boy acts he is the one the engine moves
const enAs=fn=>{const a=A;A=EN.B;EN.dr=1;try{return fn()}finally{EN.B=A;A=a;EN.dr=0}};
const enFight=()=>EN.st==='fight',enHolds=()=>['see','pff','flame','come','mock','knock','blast','hand','calm'].includes(EN.st);
// how big he is where he stands, with the glow as far out as it is
const enMax=()=>clamp((GY/U/(1-(SH>SW?.36:SH<520?.1:.16))-.75)/1.62,2.1,3.3),
  enSize=x=>{const e=lerp(HX-.4,51.5,EN.glow),d=Math.max(0,e-x);return lerp(enMax(),1.1,Math.pow(clamp(d/5.4,0,1),.55))};
function enNew(x){EN.bo={x,f:-1,s:enSize(x),po:'spread',a:.6,y:0,hp:EQ.hp,md:'home',mt:0,row:0,rT:-9,n:0,ho:Array.from({length:12},(_,i)=>i)};EN.B=aNew({phase:'fight',foes:[],lo:46,hi:PX+2,p:{x,face:-1}});EN.B.t=1;EN.B.p.swEnd=-9}
/* ---- Pip's voice, and the note on the button ---- */
function enVoice(){if(EN.vo||!ac||!SB)return;EN.vo=1;for(const k of ['pip','pip4'])fetch('eve/'+k+'.mp3').then(r=>r.arrayBuffer()).then(b=>ac.decodeAudioData(b,q=>{SB[k]=[{b:q,o:0}]})).catch(()=>{})}
const enNote=(x,y,i,d)=>EN.nt.push({x,y,i,t:-(d||0)}),
  enThree=()=>{snd('pip',.5,1,PX);EN.pip.sT=EN.t;for(let i=0;i<3;i++)enNote(PX-.5-(i*.12),1.75,i,i*.3)};
function enAsk(){const a=EN.ask||0,e=$('fst');{/* he holds on by himself the first time, and the button goes down with him: so one knows what it is good for. Afterwards it shines as long as the crack glows */const d=EN.st==='blast'&&EN.br?1:0,l=!EN.br&&(EN.st==='wind'&&EN.wg>.05&&!(EN.gs>1)||EN.st==='stand'&&!EN.rm&&(EN.sn?EN.psh>.9:EN.u>1.3))?1:0;/* (only until he knows it: after that the crack itself is the sign) */if(EN.bd_!==d){EN.bd_=d;e.classList.toggle('prs',!!d)}if(EN.bl_!==l){EN.bl_=l;e.classList.toggle('look',!!l)}const r=(EN.st==='brink'||EN.st==='past')&&!A.in.R&&EN.u>.8?1:0;if(EN.ba_!==r){EN.ba_=r;if(r&&!$('enst')){const q=document.createElement('style');q.id='enst';q.textContent='#mvR.look{animation:flook .8s ease-in-out infinite}';document.head.appendChild(q)}$('mvR').classList.toggle('look',!!r)}}if(EN.btn!==a){EN.btn=a;e.classList.toggle('enn',!!a);let m=$('enn');if(a&&!m){m=document.createElement('i');m.id='enn';m.innerHTML='<svg viewBox="0 0 40 40" width="58%" height="58%"><path d="M16 29.5V9.5l13-3.2v5.4l-10 2.5v16.6" fill="#f6e3b4" stroke="#2b1d16" stroke-width="2.4" stroke-linejoin="round"/><ellipse cx="14.2" cy="30.4" rx="5.4" ry="4.1" transform="rotate(-18 14.2 30.4)" fill="#f6e3b4" stroke="#2b1d16" stroke-width="2.4"/></svg>';m.style.cssText='position:absolute;inset:0;display:none;align-items:center;justify-content:center;pointer-events:none;border-radius:50%;background:radial-gradient(circle at 38% 30%,#d9b45e,#b98a3c)';e.appendChild(m)}if(m)m.style.display=a?'flex':'none'}}
// what a speech bubble leaves free: the boy, and Pip
function enKeep(a){const b=EN.bo;if(b&&b.po!=='gone')a(b.x,0,1.5*b.s,.62*b.s,16);a(PX,.8,1.8,.5,20);if(EN.st==='stand'||EN.st==='calm')a(HX,0,1.6,.8,4)}
// the music: both layers while they fight; as the crack opens it breaks off, and there is only the wind and then the quiet. It comes back with Pip on his cap
const enMus=()=>['knock','blast','wind','brink','heavy','hand','past','stand','calm','quiet','ask','four'].includes(EN.st)||EN.st==='done'&&EN.u<1.6?0:['see','pff'].includes(EN.st)?.4:1;
/* ---- a press on a button: true when the scene takes it for itself ---- */
function enPress(c){if(EN.st==='away')return 0;if(c==='strike')EN.th=1;if(EN.hb&&c!=='L'&&c!=='R')return 1;
  if(c==='strike'&&EN.ask){EN.ask=0;enGo(EN.st==='ask'?'four':'pff');return 1}
  if(c==='strike'&&['wind','brink','heavy','stand','past'].includes(EN.st)){A.in.st=0;if(EN.st!=='heavy'&&EN.st!=='past')EN.br=1;return 1}
  if(enHolds()){if(c==='L'||c==='R'){A.in[c]=1;A.in.last=c==='L'?-1:1}EN.fast=1;return 1}
  if(['brink','heavy','past','stand'].includes(EN.st)&&(c==='roll'||c==='jump'))return 1;
  return 0}
const enRel=c=>{if(c==='strike')EN.th=0;if(c==='strike'&&EN.br){EN.br=0;return 1}return 0};
/* ---- shreds: each is a piece of him. It flies to the boots it belongs to ---- */
function enShred(n,x,y,s){for(let i=0;i<n;i++)EN.sh.push({x0:x+(Math.random()-.5)*.5*s,y0:y+(Math.random()-.5)*.8*s,vx:rand(-.6,1.1)*A.p.face*1.6,vy:rand(.8,2.2),t:-i*.06,r:.13+.07*s,a:rand(0,TAU),va:rand(-7,7),q:R0()*99|0});snd('flap',.5,.85,x)}
function enShreds(dt){for(const q of EN.sh){q.t+=dt;if(q.t<0)continue;const T=q.home?.7:.85,k=clamp((q.t-.22)/(T-.22),0,1),e=k*k*(3-2*k),x=q.x0+q.vx*Math.min(q.t,.5),y=q.y0+q.vy*Math.min(q.t,.5)-2.1*Math.min(q.t,.5)**2,tx=q.home?EN.bo.x:A.p.x-.5,ty=q.home?.8:.04;q.x=lerp(x,tx,e);q.y=Math.max(.03,lerp(y,ty,e));q.a+=q.va*dt*(1-e*.6);if(k>=1){q.out=1;if(!q.home){EN.own=Math.min(11,EN.own+1);snd('puff',.28,1.5,A.p.x)}}}EN.sh=EN.sh.filter(q=>!q.out)}
/* ---- the boy is struck ---- */
function enStruck(s_,W){const b=EN.bo;if(!b||!enFight()||s_.hit.has(b))return 0;const p=A.p,q=EN.B.p,r=(b.x-p.x)*p.face,R=.3+.17*b.s;if(b.stuck>0&&b.md==='tree'){/* (his pickaxe lies across the place, from its point up to his hands, and it is one piece with him) */const lo=EN.tip-.3;if(p.x<lo&&(p.face<0||lo-p.x>W.reach)||EV.y>1.5*b.s)return 0}else if(r<-.45||r-R>W.reach||EV.y>1.5*b.s)return 0;if(q.roll&&q.roll.t<AQ.roll.inv+.1)return 0;
  s_.hit.add(b);const st=b.stuck>0,big=b.s>1.9,hv=!!W.heavy,d=Math.round(W.d*(st&&hv?EQ.op:hv?1.9:EQ.sm));b.hp-=d;b.hitT=EN.t;b.fl=.12;b.flR=EV.t;
  const want=Math.min(10,Math.round(11*(1-Math.max(0,b.hp)/EQ.hp))),n=Math.max(0,want-b.n);b.n+=n;if(n)enShred(n,b.x,(.75+.2*Math.random())*Math.min(b.s,2),Math.min(2.4,b.s));
  /* (where the iron meets him: on the stuck pickaxe, as high as it is there) */const on=st&&b.md==='tree',cx_=on?clamp(p.x+p.face*.6,EN.tip,b.x-.45*b.s):b.x-p.face*.2,cy_=on?lerp(.2,.62*b.s,(cx_-EN.tip)/Math.max(.5,b.x-.45*b.s-EN.tip)):.5;
  for(let i=0;i<(hv&&st?16:7);i++)A.parts.push({x:cx_,y:cy_+rand(0,on?.25:.5*Math.min(2,b.s)),vx:rand(-.6,2.6)*p.face,vy:rand(.3,2.6),t:rand(0,.12),c:i%3?INKS:'#5a2a52',r:rand(.03,.075)});
  A.stop=Math.max(A.stop,st&&hv?.16:W.big||hv?.09:.05);A.shake=Math.max(A.shake,st&&hv?9:W.big||hv?5:2);snd(hv||W.big?'hitH':'hit',1,1.15,b.x);if(st&&hv)snd('boom',.4,1.2,b.x);
  if(b.hp<=0){if(!st||!hv)b.hp=1;/* (only over her, with the whole weight on his pickaxe, can he be beaten) */else{b.hp=0;enKnock();return 1}}
  if(st){if(hv)b.stuck=Math.min(b.stuck,.12)}
  else if(!big){b.row=EN.t-b.rT<1.5?b.row+1:1;b.rT=EN.t;/* (once he has lifted it he strikes, whatever hits him; only a held blow throws him out of it) */const at=b.md==='three'||b.md==='one';if(hv||W.big&&!at){q.hurt=.28;q.sw=q.ch=null;q.kb=.55*p.face;b.md='away';b.mt=0}else if(!at)q.hurt=.1;if(b.row>=3||hv){b.row=0;if(!at||hv){if(b.x<BH-.9)b.roll=.1;else if(EN.gm!=='big'){/* three in a row are enough: he answers with the heavy one */b.md='one';b.mt=0;b.tell=EQ.ans;q.sw=q.ch=null;q.hurt=0;snd('tic',.8,1,b.x)}}}}
  return 1}
// ... and strikes: what his iron reaches, as tall as he is at that moment
function enBites(s_,W){const b=EN.bo,m=EN.me,p=m.p,r=(p.x-b.x)*b.f,S=b.s;if(s_.hit.has(p)||m.end||EN.hb)return;if(b.md==='tree')s_.hit.add(p);/* (it lands once: whoever is rolling at that moment has got under it) */if(r<-.35*S||r>W.reach*(S>1.9?1.02:1)*S+.1||EV.y>.95*S)return;
  const B=A;A=m;EN.dr=0;try{if(!aPInv()){s_.hit.add(p);aHitP({x:b.x,face:b.f,k:'rat'},{d:EN.bo.md==='tree'?EQ.g:W.heavy?EQ.h:EQ.q[s_.i]||10,kb:EN.bo.md==='tree'?1.4:W.big?.8:.35,round:1,k:'boy'});if(A.p.hp>0&&W.big)A.p.kb=b.f*.5;if(A.p.hp<=0)EV.by=SS[0]}}finally{EN.me=A;A=B;EN.dr=1}}
/* ---- what the boy wants to do ---- */
const R0_=b=>.9+.3*b.s;
function enThink(dt){const b=EN.bo,q=EN.B.p,I=EN.B.in,p=A.p,d=b.x-p.x,ad=Math.abs(d);b.mt+=dt;I.L=I.R=0;I.st=0;
  const face=()=>{b.f=q.face=d>0?-1:1};
  // the glow: it comes out of the hollow over the ground, and when it reaches him he shoots up
  EN.gt=(EN.gt||0)+dt;
  if(EN.gm==='big'){EN.glow=Math.min(1,EN.glow+dt*1.5);if(b.md!=='tree'&&b.md!=='guard'&&!q.sw&&!q.roll&&!q.hurt){b.md='guard';b.mt=0;b.k=0;b.roll=0;q.ch=null;b.nb=Math.min(2,1+(EN.gn>1?1:0));snd('swL',.4,1.2,b.x)}}
  else{EN.glow=Math.max(0,EN.glow-dt*1.3);if((EN.gt>(EN.gn?EQ.calm*(1-EQ.cmn*(EN.pc||0)/.42):5.5)||b.hp<=1)&&b.md!=='three'&&b.md!=='one'&&b.md!=='out'&&!q.sw){EN.gm='big';EN.gt=0;EN.gn=(EN.gn||0)+1;snd('fire',.5,.7,HX);snd('chg',.5,.6,b.x)}}
  if(b.md==='guard'){// the fire flares up: he leaves everything and runs back to her, and stands over her with his arms spread, so that it falls on him and not on her. So much light makes him as tall as the roof
    if(b.k===0){I.R=1;b.f=q.face=1;if(b.x>=GX-.07){b.k=1;b.mt=0;b.po='over';b.f=q.face=-1;snd('flap',.6,.6,b.x)}}else if(b.mt>EQ.warn){b.po='fight';b.md='tree';b.k=0;b.mt=.3}
    return}
  if(b.md==='tree'){// and from there he strikes, over her head: he lifts it slowly, it falls like a tree, and its point is stuck
    const RS=EN.B.W.hv.reach*1.02*b.s-.2,to=b.k===1&&b.mt>b.lf-.35||b.k===2||b.k===3?clamp(EN.tx+RS,BH+.6,GX):GX;if(b.x!==to){b.x+=clamp(to-b.x,-dt*3.2,dt*3.2);q.x=b.x}
    if(b.k===0){face();if(b.mt>.35&&b.s>enMax()*.85){b.k=1;b.mt=0;/* (the second one in a row comes sooner) */b.lf=EN.gn>1&&b.nb<2?EQ.lift2:EQ.lift;q.ch={t:0,q0:QR};snd('swL',.8,.45,b.x)}}
    else if(b.k===1){I.st=1;I.stT=-9;/* he swings so far back that the iron strikes the wall behind him, every time in the same place */if(b.mt>=.37*b.lf&&b.mt-dt<.37*b.lf){snd('pick',.9,.6,HX);snd('crack',.6,.8,HX);A.shake=Math.max(A.shake,5);EN.pc=Math.min(.42,(EN.pc||0)+.14);EN.pcT=EN.t;for(let i=0;i<12;i++)A.parts.push({x:WTP[0]+rand(-.1,.3),y:WTP[1]-.25+rand(-.3,.3),vx:rand(-2.6,-.2),vy:rand(-.6,2),t:-rand(0,.12),c:i%3?'#ffc060':'#3a2030',e:rand(.035,.08),g:1})}if(b.mt<b.lf*.72)EN.tx=clamp(p.x,53.4,SX-.5);if(q.ch)q.ch.t=Math.min(EN.B.W.hv.ch*.99,b.mt/b.lf*EN.B.W.hv.ch);if(b.mt-dt<b.lf-.3&&b.mt>=b.lf-.3){b.gl=EN.t;snd('tic',1,.7,b.x)}if(b.mt>=b.lf){const B=EN.B;q.ch=null;q.sw={i:9,W:B.W.hv,t:0,q0:QR,w0:1,k:1,hit:new Set(),g:0};b.k=2;b.mt=0;snd('swH',1,.6,b.x)}}
    else if(b.k===2){if(q.sw&&q.sw.t>=q.sw.W.wu+q.sw.W.act){b.k=3;b.mt=0;b.stuck=EQ.stuck;EN.tip=b.x-RS;A.shake=Math.max(A.shake,9);snd('stomp',1,.9,b.x+b.f*3);for(let i=0;i<4;i++)dustUp(EV.dv,b.x+b.f*(1+.9*i),.04,.35,5,.6,b.f)}}
    else if(b.k===3){b.stuck-=dt;if(q.sw)q.sw.t=Math.min(q.sw.t,q.sw.W.wu+q.sw.W.act+.02);if(b.stuck<=0){b.stuck=0;b.k=4;b.mt=0;snd('slip',.6,.7,b.x)}}
    else if(!q.sw&&b.mt>.2){if(--b.nb>0){b.k=0;b.mt=0}else{b.md='out';b.mt=0;EN.gm='';EN.gt=0}}
    return}
  if(b.md==='out'){b.f=q.face=-1;I.L=1;if(b.x<=BH+.05){b.md='home';b.mt=0;EN.wt=.3}return}
  if(q.hurt>0||q.roll)return;
  if(b.roll>0&&(b.roll-=dt)<=0){if(b.x<BH+.4){EN.B.p.rc=3;I.R=1;I.last=1;aRollAs(1);b.md='away';b.mt=0;return}}
  if(b.md==='three'){face();if(q.ch){q.ch.t=Math.min(.3,q.ch.t);if(b.mt>b.tell){q.ch=null;aSwingAs(0);b.c=1}}else if(b.c<b.cn&&q.sw&&q.sw.t>q.sw.W.wu+q.sw.W.act)q.swQ=1;if(q.sw&&q.sw.i+1>b.c)b.c=q.sw.i+1;if(!q.ch&&!q.sw&&b.mt>b.tell+.2){b.md='away';b.mt=0}return}
  if(b.md==='one'){if(b.mt<.5)face();I.st=b.mt<b.tell?1:0;I.stT=-9;if(!I.st&&q.ch)aLooseAs();if(!q.ch&&!q.sw&&b.mt>b.tell+.1){b.md='away';b.mt=0}return}
  const far=EN.glow>.35||EN.gm==='big';
  if(b.md==='away'){face();if(b.x<BH-.1&&b.mt<2){I.R=1;if(b.x<BH-.1)b.bw=1}if((b.x>=BH-.15||b.mt>1.3)&&b.mt>(b.hp<EQ.hp*.5?EQ.rest[0]:EQ.rest[1])*(.8+.4*(b.sd||.5))&&!far){b.md='home';b.sd=R0()}return}
  // at home before Pip. Whoever comes near has him at his throat; he goes at most a few steps toward him
  face();if(far)return;if(EN.wt>0){EN.wt-=dt;if(ad>R0_(b))return}const R=.72+.3*b.s;if(p.x>45&&!A.end){if(ad<R+.15){b.cn=3;if(R0()<.34){b.md='one';b.tell=.78+.3*R0()}else{b.md='three';b.tell=EQ.tell+.14*R0();q.ch={t:0,q0:QR};b.c=0}b.mt=0;snd('tic',.8,1,b.x)}else if(b.x>51.4&&p.x>48)I[d>0?'L':'R']=1}else if(b.x<BH-.1)I.R=1}
// the engine's own presses, for him
const aRollAs=d=>enAs(()=>{A.in.R=d>0?1:0;A.in.L=d<0?1:0;aRoll();A.in.R=A.in.L=0}),aSwingAs=i=>enAs(()=>aSwing(i)),aLooseAs=()=>enAs(()=>aLoose());
function enFightStep(dt){const b=EN.bo;EN.me=A;const s1=enSize(b.x);b.s+=(s1-b.s)*Math.min(1,dt*(s1>b.s?7:4));enThink(dt);if(!enFight())return;
  // the bigger the slower, but what falls falls as fast as ever
  const q=EN.B.p,fall=q.sw&&b.k===2,tf_=b.s>1.9?(fall?.62:.8):lerp(1,.86,clamp((b.s-1.1)/.7,0,1)),back=b.md==='away'&&!q.roll&&!q.hurt,run=b.md==='guard'||b.md==='out';
  enAs(()=>{A.t+=dt*tf_;AQ.spd=run?5.4:back?2.5:2.9;const x0=A.p.x;aPlayer(dt*tf_);AQ.spd=H0.spd;if(back&&A.p.mv)A.p.face=b.f;A.parts.length=0;A.p.x=clamp(A.p.x,47,run||b.md==='tree'?GX:SX)});A=EN.me;b.x=EN.B.p.x;if(!back&&!q.roll&&b.md!=='tree'&&b.md!=='guard')b.f=q.face;
  // he lets nobody past: only who rolls gets to his other side, and even then not further than the scorched ground
  const p=A.p;if(!p.roll&&b.md!=='guard'&&b.md!=='tree'&&Math.abs(p.x-b.x)<.42&&EV.y<1.2*b.s){const s=Math.sign(p.x-b.x)||-1;p.x=b.x+s*.42}}
/* ---- his last blow strikes the pickaxe out of his hands ---- */
function enKnock(){const b=EN.bo,q=EN.B.p;enGo('knock');b.md='';b.stuck=0;EN.gm='';EN.pk={s:b.s*.63,s0:b.s*.63,bs:b.s,bx:b.x,t:0};q.sw=q.ch=q.roll=null;b.po='off';snd('ham',.9,.8,b.x);snd('ratC',.4,.5,b.x);A.slow=.5;A.stop=.2;A.in.L=A.in.R=A.in.st=0}
// its right point (.56,.5 on the tool) ends up in the wall at WTP, its handle hangs down from there
const b_x=k=>EN.bo?EN.bo.x:k.bx,WTP=[HX-.02,3.5],wtp=()=>{const u=SH>SW;WTP[0]=HX-(u?.02:.5);WTP[1]=u?3.5:2.2},WPA=Math.PI/2-.32,WPC=s=>{const a=WPA,x=.6*s,y=-.5*s;return [WTP[0]-(x*Math.cos(a)-y*Math.sin(a)),WTP[1]+(x*Math.sin(a)+y*Math.cos(a))]},WPK=WTP,/* for a moment he still has hold of it and it swings up round his fists, then it is torn out of them and goes on the same way, over his head and into the wall behind him */PT1=.36,PT2=.88,enGrip=u=>{const e=Math.pow(clamp(u/PT1,0,1),1.5);return [lerp(.66,.7,e),lerp(-.34,-.72,e)]},enHeel=u=>lerp(.16,-.3,ease(clamp((u-.05)/(PT1+.01),0,1))),enFly=()=>{const k=EN.pk,s=k.s;if(k.t>=PT2){const [X,Y]=WPC(s);return [X,Y,WPA]}const at=t=>{const e=Math.pow(clamp(t/PT1,0,1),1.5),a=lerp(3.03-TAU,-1.72,e),[h0,h1]=enGrip(t),l=enHeel(t),hx=h0*Math.cos(l)-h1*Math.sin(l),hy=h0*Math.sin(l)+h1*Math.cos(l),z=.98*k.bs;return [(t<PT1?b_x(k):k.bx+.3)-hx*z+.3*s*Math.cos(a),-hy*z-.3*s*Math.sin(a),a]};if(k.t<PT1)return at(k.t);const u=(k.t-PT1)/(PT2-PT1),[x0,y0,a0]=at(PT1),[X,Y]=WPC(s);return [lerp(x0,X,u),lerp(y0,Y,u)+.9*Math.sin(Math.PI*u),lerp(a0,WPA,Math.pow(u,.92))]};
/* ---- the story ---- */
function enScene(dt){const p=A.p,I=A.in;let b=EN.bo;const P=EN.pip,f=EN.fast&&['see','pff','flame','come','mock'].includes(EN.st)?2.2:1;EN.u+=dt*f;const du=dt*f,u=EN.u;EN.ask=0;
  const stop=()=>{p.vx=0;p.mv=false;I.L=I.L;};
  switch(EN.st){
  case 'away':if(p.x>43)enVoice();if(p.x>(EN.met?50.6:53.1)&&!A.end&&EV.g===0){if(!b){enNew(61.5);b=EN.bo}EN.fast=0;if(EN.met){enGo('fight');Object.assign(EN,{gm:'',gt:0,gn:0,glow:0});b.po='fight';b.md='home';b.a=1;enNewAt(BH)}else enGo('see')}break;
  case 'see':if(enAt(.6,du))enThree();P.hd=.16*enE(1.6,1.9);if(u>2.1){EN.ask=1;if(u>5.2)enGo('pff')}break;
  case 'pff':if(enAt(.35,du)){snd('puff',.6,1.25,p.x);EN.pf={t:0,x:p.x+.5,y:.98}}P.hd=lerp(.16,-.34,enE(.5,.9));if(enAt(1,du))shSay('en1',"Pip! You're still waiting for my note!",2.4);if(u>1.7){EN.fast=0;enGo('go')}break;
  case 'go':P.hd=lerp(P.hd||0,-.1,.05);if(p.x>SX-.75&&EV.g===0){p.x=Math.min(p.x,SX-.5);enGo('flame');EN.fl=1;snd('fireL',.9,1,HX);snd('fire',.7,.8,HX);p.sw=p.ch=p.roll=null;EN.x0=p.x}break;
  case 'flame':p.face=1;if(u>.18){const k=clamp((u-.18)/.95,0,1);p.x=EN.x0-2.3*k;EN.hop=k<1?Math.abs(Math.sin(k*Math.PI*3)):0;for(const a of [1/3,2/3,1])if(k>=a&&k-du/.95<a){snd('land',.35,1.1,p.x);dust(p.x,.5,4,-1)}}if(enAt(.25,du))shSay('en2','Hot! Hot, hot!',1.3);if(u>1.5){enGo('come')}break;
  case 'come':{b.po='walk';b.f=-1;const k=enE(.1,1.7);b.x=lerp(61.5,EN.x0-.35,k);b.mv=k>0&&k<1;if(b.x<PX+.2)b.fr_=1;if(enAt(1.35,du))shSay('en3',"That's MY cap! That's... me!",2.2);if(u>2.3)enGo('mock');break}
  case 'mock':{// he copies him: an arm before his face, the same three hops backwards. Then he looks back at Pip, stands before her with his arms spread, and takes his pickaxe into both hands
    const x0=EN.x0-.35,k=clamp(u/.95,0,1);b.mv=0;if(u<.95){b.po='hop';b.x=x0+1.35*k;b.y=.3*Math.abs(Math.sin(k*Math.PI*3))}else if(u<2.7){b.po='guard';b.y=0;b.x=lerp(x0+1.35,BH,enE(.95,1.35));b.f=u<1.5?1:-1}else{b.po='ready';b.x=BH}if(enAt(1.5,du))snd('swL',.3,1.1,b.x);if(enAt(1.75,du))shSay('en4','Let me through to her!',1.5);P.hd=.1*enE(1,1.3)*(1-enE(1.6,1.9));
    if(enAt(2.7,du))snd('equip',.6,.9,b.x);if(u>3.2){EN.met=1;EN.fast=0;b.po='fight';enNewAt(BH);b.md='three';b.mt=0;b.tell=.5;b.c=0;b.cn=3;b.rush=1;EN.B.p.ch={t:0,q0:QR};b.md='home';EN.gt=0;EN.gn=0;EN.gm='';p.hp=p.max;enGo('fight')}break}
  case 'fight':P.in=clamp((P.in||0)+(EN.glow>.22&&!(b.md==='tree'||b.md==='guard'&&b.k)?dt/.25:-dt/.5),0,1);/* (until he stands over her) */if(EN.glow>.22&&!P.wn){P.wn=1;snd('tweet',.35,1.25,PX)}if(EN.glow<.05)P.wn=0;if(A.end){b.md='home';break}enFightStep(dt);break;
  case 'knock':{EN.pk.t+=dt;/* (he staggers back; and only once it is stuck the fire sinks, and both of them get small) */if(u<.6)b.x=EN.pk.bx+.35*enE(.12,.55);if(EN.pk.in){EN.glow=Math.max(0,EN.glow-dt*1.9);b.s+=(enSize(b.x)-b.s)*Math.min(1,dt*6);EN.pk.s+=(1.1-EN.pk.s)*Math.min(1,dt*6)}if(EN.pk.t>=PT2&&!EN.pk.in){EN.pk.in=1;A.shake=12;snd('ham',1,.7,HX);snd('crack',.9,.8,HX);for(let i=0;i<14;i++)A.parts.push({x:WPK[0],y:WPK[1],vx:rand(-3,.5),vy:rand(-.5,3),t:rand(0,.1),c:i%2?'#ffc060':'#fff0c0',e:rand(.03,.06),g:1})}if(u>1.9){EN.crack=Math.min(1,EN.crack+dt/.9);if(enAt(1.9,dt)||enAt(2.3,dt))snd('crack',.8,.7+.3*R0(),HX)}if(u>3){enGo('blast');EN.sC=EN.own}break}
  case 'blast':// the wind throws him back, until his pickaxe has hold of the ground
    EN.gust=u<.1?u/.1:1-enT(1.5,2.1);if(enAt(.05,dt)){snd('snz',.8,.7,HX);snd('fireL',.8,.7,HX);p.sw=p.ch=p.roll=null;p.tum={t:0,d:-1,D:Math.max(2.2,p.x-WX0),w:1,h:.5};p.face=1;enCoals(9)}
    P.in=enT(.1,.4);b.po='run';b.mv=u<.9;b.f=1;b.a=1;b.x=lerp(EN.bx=EN.bx||b.x,PX+1.5,enE(.05,.95));if(u>.95){b.po='spread';b.f=-1;b.mv=0}b.s+=(enSize(b.x)-b.s)*Math.min(1,dt*5);
    if(u>1.13)EN.br=1;if(u>2.7){EN.br=I.st?1:0;I.st=0;EN.wd=0;EN.best=p.x;EN.w0=p.x;enGo('wind');EN.sd_=0;shSay('en5',"Hold on, Pip!",1.8)}break;
  case 'wind':enWind(dt);if(p.x>=SX-.55){p.x=SX-.55;EN.gust=0;EN.wd=0;EN.tr=0;enGo('brink')}break;
  case 'brink':// the place from which he has always jumped back. He only goes on when one goes on
    EN.gust=.12;p.vx=0;p.mv=false;p.x=SX-.55-.06*Math.sin(Math.PI*enT(0,.3))+.16*clamp(EN.tr/EQ.trem,0,1);if(I.R&&!EN.br)EN.tr+=dt;else EN.tr=Math.max(0,EN.tr-dt*2);if(EN.tr>EQ.trem){EN.cap=EN.t;snd('rustle',.5,.8,p.x);enGo('heavy')}if(I.L){enGo('wind');p.x=SX-.9;EN.wd=0}break;
  case 'heavy':EN.gust=.15;if(u<.5){p.vx=0;p.mv=false}if(p.x>=PX-.62){p.x=PX-.62;enGo('hand')}break;
  case 'hand':P.in=1;EN.gust=.16;EN.wg=0;p.face=1;if(enAt(.75,dt)){snd('tic',.9,1.5,PX);P.pk=EN.t}if(enAt(1.05,dt))b.x1=b.x;if(u>1.2&&b.x1!==undefined)b.x=b.x1+.45*enE(1.2,1.7);if(enAt(1.4,dt))shSay('en6',"This time I'm staying.",1.0);/* (he has said it before he goes) */if(u>2.55)enGo('past');break;
  case 'past':EN.gust=.3+.08*Math.sin(EN.t*5);if(p.x>=PX+1.45){p.x=PX+1.45;snd('chg',.8,.5,HX);EN.sn=EN.psh=0;p.vx=0;EN.hd=0;EN.hv=0;EN.in_=0;EN.rm=1;enGo('stand')}break;
  case 'stand':{// the player holds on, and nothing else
    p.vx=0;p.mv=false;p.x=PX+1.45;EN.wg=1;if(EN.rm){/* his pickaxe into the ground on the side away from the wind */EN.gust=Math.min(.7,EN.gust+dt*.7);p.face=-1;if(u>.5){EN.rm=0;EN.bz=0;p.sw=null;p.face=1;EN.dg=p.x}break}
    /* once more the wind swells and presses his arms down, and he lifts them again at the next press */
    if(EN.br&&!EN.psh&&EN.hd>=EQ.p1&&!EN.sn){EN.sn++;EN.psh=.001;EN.br=0;snd('snz',.7,.8,HX);enCoals(8)}
    if(EN.psh){EN.psh+=dt;if(EN.psh>.35&&(EN.br||EN.th&&EN.psh>1.2)){EN.psh=0;EN.br=1;snd('swL',.5,.7,p.x)}}
    EN.gust+=((EN.psh?1.3:.75)-EN.gust)*Math.min(1,dt*6);EN.cf=lerp(1,.25,clamp(EN.hd/EQ.hold,0,1));p.face=1;const h=EN.br&&!EN.psh?1:0;EN.hv=(EN.hv||0)+(h-(EN.hv||0))*Math.min(1,dt*8);if(h)EN.hd+=dt;
    // the boy bends down, smaller and smaller, and lies down at his boots
    if(EN.hd>1.1&&b.po!=='gone'){if(!EN.in_){snd('flap',.5,.6,b.x);b.s0=b.s;b.x0=b.x}EN.in_+=dt*(h?1.4:.4);const k=EN.in_;b.po='bend';/* (small, he stands beside the old one for a moment and looks up at him) */b.bk=ease(clamp(k/.5,0,1))*(1-ease(clamp((k-.8)/.35,0,1)));b.s=lerp(b.s0,.92,ease(clamp(k/1.05,0,1)));b.up=ease(clamp((k-1)/.3,0,1))*(1-ease(clamp((k-1.7)/.25,0,1)));b.ly=ease(clamp((k-1.75)/.75,0,1));b.x=lerp(lerp(b.x0,p.x+1.2,ease(clamp(k/.9,0,1))),p.x-.2,ease(clamp((k-2)/.9,0,1)));if(k>2.9){b.po='gone';EN.whole=.001;snd('perf',.5,.7,p.x)}}
    if(EN.pk&&EN.in_>1.5){/* (and with him his pickaxe, for it is his shadow too) */if(EN.pk.o===undefined){EN.pk.o=0;snd('slip',.6,.8,WTP[0])}EN.pk.o+=dt;if(EN.pk.o>.62&&!EN.pk.dn){EN.pk.dn=1;snd('flap',.6,.7,p.x+1);snd('stomp',.3,1.2,p.x+1);dustUp(EV.dv,p.x+1,.04,.2,4,.4,-1)}if(EN.pk.o>1.2)EN.pk=null}
    if(EN.whole>0&&h&&EN.sn)EN.whole=Math.min(1,EN.whole+dt/(EQ.hold-EQ.p1));/* (one hole after the other, the last one as the white runs out) */EN.dark=Math.max(EN.dark,lerp(.62,1,clamp(EN.hd/EQ.hold,0,1)));if(h&&Math.random()<dt*9)enCoals(1);if(EN.hd>=EQ.hold)enGo('calm');break}
  case 'calm':EN.gust=Math.max(0,EN.gust-dt*.9);/* (the crack doesn't heal: it has burnt out, and cools till it is black) */EN.cold=Math.min(1,(EN.cold||0)+dt/2.2);EN.dark=1;EN.whole=1;EN.wg=0;EN.pc=0;if(u>.9)EN.br=0;if(enAt(1.75,dt)){/* he turns round and takes his pickaxe out of the ground again */p.face=-1;EN.dg=0;EN.rm=EN.bz=EN.bl=1;const W=Object.assign({},A.W.hv,{wu:.12,act:.07,rec:.34});p.sw={i:9,W,t:W.wu+W.act,q0:QR,k:1,hit:new Set([b]),g:0,brc:1}}if(enAt(2.05,dt)){EN.rm=0;snd('slip',.5,1,p.x)}if(u>2.5)p.face=-1;if(EN.pk){if(EN.pk.o===undefined){EN.pk.o=0;snd('slip',.6,.8,WTP[0])}EN.pk.o+=dt;if(EN.pk.o>.8&&!EN.pk.dn){EN.pk.dn=1;snd('flap',.5,.7,p.x);snd('perf',.35,.8,p.x)}if(EN.pk.o>.9)EN.pk=null}if(u>3){EN.br=0;I.st=0;enGo('quiet')}break;
  case 'quiet':P.in=Math.max(0,1-enT(1.6,2.2));P.ey=enT(2.4,2.7);P.f=p.x>PX?1:-1;if(u>3&&Math.abs(p.x-PX)<2.6&&EV.g===0){enGo('ask')}else if(u>9){/* he has walked away: she calls him */EN.u=4;enThree()}break;
  case 'ask':P.f=p.x>PX?1:-1;P.ey=1;if(enAt(.4,dt))enThree();P.hd=.16*enE(1.6,1.9);if(u>1.7||EN.as)EN.ask=EN.as=1;if(u>6.5)EN.u=.35;break;
  case 'four':if(enAt(.25,dt)){snd('pip4',.6,1,p.x);enNote(p.x+p.face*.4,1.15,3,0);P.hd=0}if(enAt(.25,dt))for(let i=0;i<5;i++)A.parts.push({x:p.x+p.face*.4,y:1,vx:rand(-.3,.9)*p.face,vy:rand(.3,1.2),t:rand(0,.1),c:'#fff0c0',e:rand(.02,.04)});if(u>1.1){P.fl=clamp((u-1.1)/3.6,0,1);if(enAt(1.1,dt)||enAt(2,dt)||enAt(3,dt))snd('tweet',.6,1.1,p.x);if(P.fl>=1){P.cap=1;P.fl=0;enGo('done')}}break;
  case 'done':if(enAt(.5,dt))shSay('en7',"Here I am, Pip.",2.2);/* now and then she asks again, and now he has the answer */if(u>9){EN.ag=(EN.ag??0)-dt;if(EN.ag<=0&&!p.sw&&!p.roll&&EV.g===0){EN.ag=32;snd('pip',.32,1,p.x);P.sT=EN.t;for(let i=0;i<3;i++)enNote(p.x+p.face*.1-.3,1.75,i,i*.3);EN.an=1.75}if(EN.an>0&&(EN.an-=dt)<=0&&!A.end){snd('pip4',.34,1,p.x);enNote(p.x+p.face*.45,1.1,3,0);EN.wh=EN.t}}break}
  // when he rolls or jumps she flies up, and sits down again afterwards
  if(P.cap){const up=p.roll||p.tum||EV.g===null||p.sw&&p.sw.W.big?1:0;P.up=clamp((P.up||0)+(up?dt/.07:-dt/.28),0,1)}
  if(enHolds()||EN.st==='stand'||EN.st==='brink')p.idle=0}
const enNewAt=x=>{const b=EN.bo;b.x=x;b.f=-1;b.y=0;b.s=enSize(x);b.a=1;b.stuck=0;b.row=0;b.roll=0;Object.assign(EN.B.p,{x,face:-1,sw:null,ch:null,roll:null,hurt:0,kb:0,swQ:0,vx:0,rc:3})};
function enCoals(n){for(let i=0;i<n;i++)A.parts.push({x:HX-.9,y:rand(.3,3),vx:-rand(5,11),vy:rand(.5,3.4),t:-rand(0,.3),c:['#ffd27a','#ff9a48','#ff7a3a'][i%3],e:rand(.035,.08),g:1})}
// walk in the lulls, hold on in the gusts. The wall goes dark as far as he has come
function enWind(dt){const p=A.p,I=A.in,T=EQ.lull+EQ.glow+EQ.gust;EN.wd+=dt;const w=EN.wd%T,a=w-EQ.lull,gu=a>EQ.glow;EN.wg=clamp(a/EQ.glow,0,1);
  if(a>=0&&a-dt<0)snd('chg',.8,.6,HX);if(a>=EQ.glow&&a-dt<EQ.glow){snd('snz',.7,.75,HX);enCoals(8);EN.ok=0}
  EN.gust=gu?Math.min(1,(a-EQ.glow)/.1)*(1-clamp((w-T+.25)/.25,0,1)):Math.max(0,EN.gust-dt*3);if(gu&&Math.random()<dt*14)enCoals(1);
  if(EN.br){p.vx=0;p.mv=false;p.face=1}else if(gu&&EN.gust>.5&&!p.tum&&p.hurt<=0){/* never further back than where it began: Pip stays in the picture */const D=Math.max(.7,Math.min(2.6,p.x-WX0));if(p.x>WX0-.6){p.sw=p.ch=p.roll=null;p.tum={t:0,d:-1,D,w:1,h:.45};snd('roll',.5,.8,p.x)}EN.miss=(EN.miss||0)+1}
  if(p.roll&&p.roll.dir>0)p.x-=dt*2.3;/* (against the wind a roll doesn't carry him as far) */
  if(gu&&w>T-.3)EN.best=Math.max(EN.best,p.x);if(w<dt&&EN.wd>dt)EN.gs=(EN.gs||0)+1;/* every gust has blown some of the heat out of it */EN.dark+=(Math.min(.6,.22*(EN.gs||0))-EN.dark)*Math.min(1,dt*1.5)}
function enStep(dt){const p=A.p;EN.t+=dt;EN.zo=(EN.zo||0)+(enZo()-(EN.zo||0))*Math.min(1,dt*2.6);{const b=EN.bo;if(b){const d=Math.abs(b.x-(b.xo??b.x));b.xo=b.x;b.fl=Math.max(0,(b.fl||0)-dt);b.fr=(b.fr||0)+d*5.4/b.s;/* (behind her and far off he is pale, and darker as he comes) */const al=['away','see','pff','go','flame'].includes(EN.st)?1:0;b.al=(b.al??al)+clamp(al-(b.al??al),-dt*2.5,dt*2.5)}}{/* whoever stands between the light and the smoke is the giant up there */const P=EN.pip,/* (at the last stand only once he has turned to the light) */k=(EN.st==='stand'?EN.in_>2.5:['calm','quiet','ask','four','done'].includes(EN.st)&&p.x>PX+.2||P.cap)?1:0;/* (the first time he climbs up there from the boots on) */EN.gr=EN.st==='stand'?k?Math.min(1,(EN.gr||0)+dt/1.25):0:1;EN.bigK=EN.st==='stand'?EN.gr:clamp((EN.bigK||0)+(k?1:-1)*dt/.7,0,1)}{const u=clamp((p.x-44)/9,0,1);EN.near+=(u-EN.near)*Math.min(1,dt*3);if(u>0&&EN.near<.002)EN.near=.002;if(!u&&EN.near<.002)EN.near=0;EN.k=ease(clamp((p.x-48.5)/4,0,1))}
  wtp();
  // just before the end: his tin mug, which he put down here on that day
  if(p.x>TEA-1.5&&p.x<TEA+1&&p.face>0&&EV.g===0&&!A.end)shSay('en0',"My supper! It's still fresh.",2.6);
  if(!EN.near&&EN.st==='away')return;
  enScene(dt);enShreds(dt);enAsk();for(const n of EN.nt)n.t+=dt;EN.nt=EN.nt.filter(n=>n.t<2.6);if(EN.pf&&(EN.pf.t+=dt)>.9)EN.pf=null;EN.fl=Math.max(0,(EN.fl||0)-dt*.9);
  EN.hop=EN.st==='flame'||EN.hb?EN.hop:0;
  /* whoever gets past him comes to the scorched ground, and there the flame shoots up and he jumps back by himself, as on that day */
  if(EN.hb){const h=EN.hb;h.t+=dt;const k=clamp(h.t/.42,0,1);p.sw=p.ch=p.roll=null;p.vx=0;p.mv=false;p.face=1;p.x=h.x-1.15*k;EN.hop=Math.sin(Math.PI*k);if(k>=1){EN.hb=null;EN.hop=0;snd('land',.4,1,p.x);dust(p.x,.5,4,-1)}}
  else if(EN.st==='fight'&&!A.end&&p.x>=SX-.28&&EV.g===0&&p.hurt<=0&&A.in.R&&!p.roll&&!p.sw&&!p.ch&&!(EN.bo.stuck>0)){if((EN.eg=(EN.eg||0)+dt)>.16){EN.eg=0;EN.hb={t:0,x:p.x};EN.fl=1;snd('fireL',.8,1,HX)}}else EN.eg=0;
  // further back than the place itself nobody has to start again
  const hi=EN.st==='fight'||EN.st==='away'?SX-.2:EN.st==='go'?SX:PX+1.5;A.hi=hi+.45;
  if(EN.st==='fight'&&p.x<43.5&&!A.end){EN.bo.md='home'}}
// he has lost: the pieces fly back to the boy, and he starts again a few steps before him
function enLost(){const b=EN.bo;if(!EN.lo&&A.endT>.7){EN.lo=1;const n=EN.own;EN.own=0;for(let i=0;i<n;i++)EN.sh.push({x0:A.p.x-.5,y0:.1,vx:0,vy:rand(1,2.4),t:-i*.05,r:.2,a:0,va:rand(-6,6),q:i,home:1});snd('flap',.6,.7,A.p.x);b.n=0;b.hp=EQ.hp;b.po='spread'}EN.sh.forEach(q=>0)}
function enAgain(){const b=EN.bo;EN.lo=0;EN.sh=[];EN.own=0;EN.gm='';EN.gt=0;EN.gn=0;EN.glow=0;b.n=0;b.hp=EQ.hp;b.po='fight';b.md='home';b.mt=0;enNewAt(BH);EN.wt=1.8;/* (he waits for him, whoever has just sat down may look around first) */enGo('fight')}
const enSlow=()=>enHolds()?0:EN.st==='wind'?(A.in.R?.3:.8)*(1-.5*Math.min(1,EN.gust)):EN.st==='heavy'?.27:EN.st==='past'?.34:1;
// soft things that hang in the air and hardly move are painted small, every few pictures anew, and laid on in one piece
const SOFT={};
function enSoft(key,y0,y1,a,fn){const S=SOFT[key]||(SOFT[key]={c:document.createElement('canvas'),n:0}),k=dpr*EV.z*.22,W=Math.ceil(SW*k),H=Math.ceil((y1-y0)*k);if(H<2)return;if(S.c.width!==W||S.c.height!==H){S.c.width=W;S.c.height=H;S.n=0}
  if(S.n--<=0){S.n=5;const x=S.c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);x.setTransform(k,0,0,k,0,-y0*k);fn(x)}g.globalAlpha=a;g.drawImage(S.c,0,y0,W/k,H/k);g.globalAlpha=1}
// the smoke under the roof, bright from below: what stands close to the hollow throws its shadow up onto it
function enSmoke(t,hz){const k=ease(clamp((EN.near-.1)/.9,0,1)),x1=(HX-camX)*U;enSoft('s',hz-6.6*U,hz+.6*U,k,g=>{for(let i=0;i<9;i++){const u=i/8,x=SW*(u*1.25-.12)+Math.sin(t*.13+i*2.1)*.5*U,y=hz-(1.9+2.4*((i*.618)%1))*U+Math.sin(t*.17+i)*.15*U,r=(3.1+1.3*((i*.37)%1))*U;g.globalAlpha=.34;g.drawImage(DOT,x-r,y-r*.5,2*r,r)}});
  const r=6.5*U;if(x1-r<SW){g.globalAlpha=.8*k;g.drawImage(DOT,x1-r,GY-.9*U-r*.8,2*r,1.6*r);g.globalAlpha=1}}
// and its foot is lost in the smoke
function enVeil(t,hz){const k=ease(clamp((EN.near-.3)/.7,0,1)),y0=hz-(enUp()-.35)*U;enSoft('v',y0-1.1*U,y0+1.9*U,k,g=>{for(let i=0;i<7;i++){const x=SW*(i/6)+Math.sin(t*.2+i*1.7)*.3*U,r=(2.3+.5*Math.sin(i*2.2))*U;g.globalAlpha=.42;g.drawImage(DOT,x-r,y0-r*.32+.1*U*Math.sin(t*.3+i),2*r,r*.9)}})}
// Pip. Her outline is the giant's (or the other way round): a round head that runs into the back, a long tail; f 1 looks right
function pipArt(x,y,s,f,o){const B=o.br,c=B?'#ffdc46':'#eec03e',lt=B?'#fff3a2':'#f8dc76',dk=B?'#eaa92a':'#c98f2c';/* (br: in the warm light on his cap she would be brown) */tf(x,y,s,()=>{g.scale(f,1);const b=.012*Math.sin(EV.t*3.1),w=o.w;
  [-.03,.08].forEach(a=>stk(SO([a,-.07,a+.01,.0,a+.06,.012]),1,'#8a5a34'));
  if(w!==undefined&&w!==null){const a=w*.5;cel(SP([.02,-.3,-.1,-.42-a*.6,-.3,-.44-a*1.15,-.42,-.38-a*.9,-.36,-.3-a*.5,-.24,-.24-a*.2,-.08,-.2]),dk,{sd:.03,lw:1})}
  cel(SP([.3,-.16,.29,-.3,.3,-.44-b,.24,-.56-b,.12,-.62-b,-.0,-.59-b,-.1,-.49,-.2,-.38,-.36,-.26,-.56,-.17,-.64,-.12,-.6,-.07,-.42,-.1,-.2,-.05,-.02,-.02,.16,-.04,.27,-.1]),c,{sd:.06,lw:1.05});
  fl(SP([.24,-.14,.26,-.28,.16,-.34,.06,-.24,.08,-.1,.17,-.06]),rgba(lt,.55));
  tf(.13,-.46-b,1,()=>{const m=o.sg||0;cel(SP([.14,-.045-.03*m,.29,-.05-.06*m,.3,-.01-.04*m,.15,.0]),'#e2793a',{sd:.01,lw:.9});if(m>.05)cel(SP([.14,.0+.01*m,.26,.02+.06*m,.15,.045+.03*m]),'#c9602e',{sd:.01,lw:.9});
    const e=o.ey===undefined?1:o.ey;if(e>.25){fl(EL(.055,-.03,.036,.04*e),'#1a1016');fl(CIR(.068,-.045,.012),'#fff3dc')}else stk(SO([.015,-.03,.055,-.012,.095,-.032]),1.1,'#3a2418');fl(EL(.07,.035,.04,.024),rgba('#e2793a',.45))},o.hd||0);
  if(w===undefined||w===null){const u=.02*(o.rf||0)*Math.sin(EV.t*40);cel(SP([-.02+u,-.4,-.2,-.3,-.38,-.19,-.46,-.13,-.3,-.12,-.1,-.15,.06,-.24,.09+u,-.33]),mix(c,dk,.35),{sd:.035,lw:.85});stk(SO([-.06,-.22,-.2,-.19,-.32,-.17]),.5,dk)}
  })}
// the little old cage on the high splinter of the post, its door open
const cageA=()=>{const wr='#8a6848';const ring=new Path2D();ring.arc(0,-1.17,.085,0,TAU);cord(ring,.045,wr);for(const a of [-.36,-.23,.23,.35])cord(SO([a,0,a*1.12,-.45,a*.95,-.75,a*.3,-1.05]),.036,wr);cord(SO([0,-.5,0,-1.05]),.036,wr);/* its little door stands open */cord(OPL([.27,-.05,.58,.04,.6,-.5,.27,-.47]),.036,wr);cord(SO([.43,0,.44,-.48]),.03,wr);cord(SO([-.41,-.5,0,-.46,.36,-.5]),.038,wr);cel(RPB([-.46,-.07,.46,-.07,.44,.07,-.44,.07],.03,.02,3),wr,{sd:.03,lw:.95})};
// a blow on him flashes for a tenth of a second, also while everything stands still for the blow
const enFl=b=>b.fl>0&&EV.t-(b.flR??-9)<.11;
/* ---- how all of it looks ---- */
const ec=document.createElement('canvas'),ex=ec.getContext('2d'),es=document.createElement('canvas'),sx2=es.getContext('2d'),em=document.createElement('canvas'),mx=em.getContext('2d');
// what the boy has on: no beard yet, and a cap that is much too big for him. The same hook says where his head is, for the eyes and the holes
const enHf=()=>{EN.hm=g.getTransform();fl(SP([-.5,-.74,-.53,-.98,-.38,-1.24,-.04,-1.34,.3,-1.25,.46,-1.02,.48,-.86,.8,-.78,.82,-.7,.42,-.74,0,-.76]),INKS)},
  enLook=()=>({pv:2,candle:false,eyeOpt:2,lamp0:1,nsh:1,beardS:'none',hf:enHf}),
  /* where he is torn: x, y, how large, how long, how it lies. No two alike, some of them bites out of his edge, small ones beside a large one */
  HOL=[[-.27,-.12,.07,1.5,.2],[.12,-.31,.08,1.35,-.5],[-.14,-.3,.055,1.2,1.1],[.27,-.14,.055,1.4,.2],[-.03,-.12,.05,1.6,.1],[-.27,-.4,.07,1.3,1.2],[.0,-.46,.06,1.7,.1],[.29,-.43,.05,1.3,1.3],[-.12,-1.07,.075,1.4,.5],[-.13,-.19,.045,1.3,-.6],[.25,-.98,.05,1.3,-.4]]/* (his face, his eyes and his arms stay whole, or one doesn't see what he does) */;
const enRag=(q,r)=>{const n=8,a=[];for(let i=0;i<n;i++){const t=i/n*TAU,w=r*(.72+.5*(((q*7+i*5)*.618)%1));a.push(Math.cos(t)*w,Math.sin(t)*w*.9)}return PL(a)};
/* a torn place: long and short teeth, never round */
/* (a tear runs along the cloth: a few long edges, here and there a notch or a corner that sticks out; spikes all round would be a star) */const enTorn=(q,r)=>{let z=q*7919+13;const R=()=>(z=(z*16807+7)%2147483647)/2147483647;R();R();const n=9,a=[];for(let i=0;i<n;i++){const t=(i+.55*(R()-.5))/n*TAU,e=R(),w=r*(e<.2?.58:e>.82?1.42:.82+.34*R());a.push(Math.cos(t)*w,Math.sin(t)*w)}return OPL(a,1)};
function enPose(b){const t=EN.t,o={tool:null,pack:EN.pk?null:'pick',mw:b.mv?1:0,mv:!!b.mv,fr:b.fr||0};
  if(b.po==='spread'){const w=.03*Math.sin(t*2.1);o.hands=[[-.73,-.5+w],[.76,-.5-w]];/* (wide, and below his cap: hands beside the peak made a hat with two brims, and a bear under it) *//* (no further: an arm has one length, and its sleeve has to begin in the coat) */o.lean=-.04;if(EN.st==='stand'||EN.st==='past')o.hd=.1}
  else if(b.po==='walk')o.hands=null;
  else if(b.po==='run'){o.hands=[[-.5,-.72],[.62,-.74]];o.lean=.12}
  else if(b.po==='hop'){const w=.03*Math.sin(t*26);o.hands=[[-.5,-.62+w],[.51,-.85-w]];o.lean=-.16;o.hd=-.12;o.mw=.6;o.mv=true;o.fr=t*16}
  else if(b.po==='guard'){const k=enE(1.5,1.85);o.hands=[[lerp(-.34,-.73,k),lerp(-.2,-.5,k)],[lerp(.41,.76,k),lerp(-.19,-.5,k)]];o.lean=-.04*k}
  else if(b.po==='out'){const u=EN.u,k=enE(1.05,1.3)*(1-enE(2.2,2.45)),j=.05*Math.max(0,Math.sin((u-1.3)*13))*(u<1.95?1:0);o.hands=[[-.34,-.2],[lerp(.41,.7+j,k),lerp(-.19,-.64,k)]];o.hd=.1*Math.sin((u-1)*15)*(u>1&&u<1.5?1:0);o.lean=.07*k}
  else if(b.po==='over'){/* over her, against the light; then he takes his pickaxe again */const k=ease(clamp(b.mt/.22,0,1))*(1-ease(clamp((b.mt-EQ.warn+.2)/.2,0,1))),w=.03*Math.sin(t*9);if(b.mt<.08||b.mt>EQ.warn-.08){o.pack=null;o.tool='pick';o.q=QR}o.hands=[[lerp(-.34,-.73,k),lerp(-.2,-.5+w,k)],[lerp(.41,.76,k),lerp(-.19,-.5-w,k)]];o.hd=.12*k}
  else if(b.po==='ready'){const k=enE(2.7,3.1);o.pack=k<.5?'pick':null;if(k>=.5){o.tool='pick';o.q=QR}}
  else if(b.po==='bend'){const k=b.bk||0;o.hands=[[lerp(-.73,-.38,k),lerp(-.5,-.2,k)],[lerp(.76,.46,k),lerp(-.5,-.18,k)]];o.lean=.34*k*(1-(b.ly||0));o.kn=.9*k*(1-(b.ly||0));o.hd=.2*k-.2*(b.up||0)}
  if(b.po==='off'||EN.st==='knock'){/* both fists on the handle, and it pulls them up; then they are empty, and he stands on his heels */const u=EN.u,[gx_,gy_]=enGrip(u),r=enE(PT1,PT1+.14),k=enE(1.05,1.5),l=ease(clamp((u-.05)/(PT1+.01),0,1)),j=.02*Math.sin(t*40)*r*(1-k);o.pack=null;o.hands=[[lerp(lerp(gx_-.16,-.62,r),-.36,k),lerp(lerp(gy_-.02,-.84+j,r),-.2,k)],[lerp(lerp(gx_,.72,r),.42,k),lerp(lerp(gy_,-.7-j,r),-.2,k)]];o.lean=enHeel(u)*(1-k);o.hd=-.12*l*(1-k);o.kn=.16*(1-l)+.1*r*(1-k)}
  return o}
const enInk=(c,oy,h,fl)=>{const q=c.createLinearGradient(0,oy-1.7*h,0,oy);q.addColorStop(0,fl?'#4a2450':'#1c0c24');q.addColorStop(.7,fl?'#56305a':INKS);q.addColorStop(1,fl?'#6a3c62':'#3a1a3e');return q};
/* a shadow that turns round or goes over into another pose does it in a few pictures: the old one goes as the new one comes */
const ep=document.createElement('canvas'),gp=document.createElement('canvas'),gp_=ep.getContext('2d'),enKeepPic=(c,to)=>{if(to.width!==c.width||to.height!==c.height){to.width=c.width;to.height=c.height}const q=to.getContext('2d');q.clearRect(0,0,to.width,to.height);q.drawImage(c,0,0)},enOver=(X,T)=>X?clamp((EN.t-X.t)/T,0,1):1;
function enBoyPaint(t){const b=EN.bo;{const ky=b?b.po+b.f:'';if(b&&b.ky!==undefined&&b.ky!==ky&&EN.bd&&b.po!=='off'&&b.ky.replace(/-?1$/,'')+'|'+b.po!=='fight|fight'&&!(b.ky.startsWith('spread')&&b.po==='bend')){enKeepPic(ec,ep);/* (he shuts his eyes as he turns: two pairs of them never stand in one face) */const D=EN.bd;if(EN.hm){gp_.setTransform(EN.hm);gp_.beginPath();for(const [x,r] of [[.07,.086],[.27,.078]]){gp_.moveTo(x+r*1.5,-.665);gp_.ellipse(x,-.665,r*1.5,r*1.6,0,0,TAU)}gp_.setTransform(1,0,0,1,0,0);gp_.globalCompositeOperation='source-atop';gp_.fillStyle=enInk(gp_,D.oy,D.s*U*D.k,D.fl);gp_.fill();gp_.globalCompositeOperation='source-over'}EN.xf={t:EN.t,D}}if(b)b.ky=ky}EN.bd=0;if(!b||b.po==='gone')return;const X=(b.x-camX)*U;if(X<-4*U*b.s||X>SW+4*U*b.s)return;
  const s=b.s,k=dpr*EV.z*(s>1.8?.58:1),W=Math.ceil(4.1*s*U*k),H=Math.ceil(2.9*s*U*k),oy=H-.34*s*U*k;if(ec.width<W||ec.height<H){ec.width=Math.max(ec.width,W);ec.height=Math.max(ec.height,H)}
  ex.setTransform(1,0,0,1,0,0);ex.globalCompositeOperation='source-over';ex.globalAlpha=1;ex.clearRect(0,0,ec.width,ec.height);
  const g0=g,c0=camX,y0=GY,a0=A,n0=EV.nos,m0=dwarfMust,b0=dwarfBeard;EN.hm=null;/* (the engine eases him from pose to pose, and has one memory for that: his own goes in, the miner's comes back) */const ps=Object.assign({},BPS),sw_=m=>{for(const k in BPS)delete BPS[k];Object.assign(BPS,m)};sw_(EN.ps||{});ex.setTransform(k*s,0,0,k*s,W/2,oy);g=ex;camX=b.x;GY=-.1*U;EN.dr=1;EV.nos=1;dwarfMust=dwarfBeard=()=>{};
  try{if(b.po==='fight'){A=EN.B;const r=A.p;r.x=b.x;r.hi=0;const f=r.face;r.face=b.f;aMinerAt(t);r.face=f}else drawChar(0,0,U*.98,Object.assign(enLook(),{face:b.f,sm:1},enPose(b)))}finally{EN.ps=Object.assign({},BPS);sw_(ps);g=g0;camX=c0;GY=y0;A=a0;EN.dr=0;EV.nos=n0;dwarfMust=m0;dwarfBeard=b0}
  ex.setTransform(1,0,0,1,0,0);ex.globalCompositeOperation='source-in';const xf=EN.xf,kx=enOver(xf,.13);ex.fillStyle=enInk(ex,oy,s*U*k,enFl(b));ex.fillRect(0,0,W,H);
  if(EN.hm){ex.setTransform(EN.hm);ex.globalCompositeOperation='destination-out';for(let i=0;i<b.n&&i<HOL.length;i++){const [x,y,z,l,a]=HOL[i],r=z*(b.po==='bend'?lerp(1,.66,clamp((EN.in_||0)/1,0,1)):1)*(1+.09*Math.min(3,b.n-i-1))*(1+.035*Math.sin(t*3+i*2));ex.save();ex.translate(x,y);ex.rotate(a);ex.scale(l,1);ex.fill(enTorn(i+3,r));ex.restore()}ex.globalCompositeOperation='source-over';
    const gl=b.gl!==undefined&&EN.t-b.gl<.3;const sq=b.hitT!==undefined&&EN.t-b.hitT<.22,e=sq||kx<1?.14:((EN.t+.4)%3.1)<.1?.15:b.po==='bend'?.8:1,lk=EN.st==='blast'&&EN.u>1||EN.st==='wind'?1:.7;const g1=g;g=ex;for(const [x,r,d] of [[.07,.086,1],[.27,.078,-1]])shEye(x,-.665,r*(gl?1.25:1),e,lk,0,b.stuck>0?-.3:b.po==='fight'?.5:0,d);g=g1}
  ex.setTransform(1,0,0,1,0,0);ex.globalCompositeOperation='source-over';if(kx<1){const d=xf.D,q=k/d.k;ex.fillStyle='#000';if(kx<.5){ex.globalCompositeOperation='destination-in';ex.globalAlpha=2*kx;ex.fillRect(0,0,W,H)}ex.globalCompositeOperation='destination-over';ex.globalAlpha=Math.min(1,2-2*kx);ex.drawImage(ep,0,0,d.W,d.H,W/2-d.W/2*q,oy-d.oy*q,d.W*q,d.H*q);ex.globalAlpha=1;ex.globalCompositeOperation='source-over'}EN.bd={k,W,H,oy,s,fl:enFl(b)}}
const enNear_=()=>{/* (in his own light she would be brown on his cap: she is painted once more over him, as yellow as she is) */if(EN.cm){const m=EN.cm[0];tf(m.e,m.f,Math.hypot(m.c,m.d),()=>{g.scale(m.a*m.d-m.b*m.c<0?-1:1,1);pipArt(0,0,.6,1,EN.cm[1])},Math.atan2(-m.c,m.d))}};
function enBoyDraw(a){const b=EN.bo,D=EN.bd;if(!D)return;const x=(b.x-camX)*U,y=GY+(EV.cy+.05-b.y)*U,l=b.ly||0;enRays(x,y);/* (the rays lie behind him, so that his face and his arms stay whole) */g.save();g.globalAlpha=a*(l>.6?lerp(1,.55,(l-.6)/.4):1);g.translate(x,y);
  if(l>0){const u=lerp(-Math.PI/2,-Math.PI-.236,l),v=lerp(0,-Math.PI+.5,l),lu=lerp(1,1.7,l),lv=lerp(1,.62,l);g.transform(Math.cos(v)*lv,Math.sin(v)*lv,-Math.cos(u)*lu,-Math.sin(u)*lu,0,0)}
  const j=enFl(b)?.03*U*Math.sin(EN.t*90):0;g.drawImage(ec,0,0,D.W,D.H,-D.W/2/D.k+j,-D.oy/D.k,D.W/D.k,D.H/D.k);g.restore()}
/* the light falls through every place where he is torn, away from the hollow */
function enRays(x,y){const b=EN.bo;if(!b.n||!(EN.st==='blast'&&b.po==='spread'||['wind','brink','heavy','hand','past','stand'].includes(EN.st))||b.po==='gone')return;const sx_=(HX-.2-camX)*U,sy_=GY+(EV.cy-.75)*U,A_=(.13+.34*Math.min(1,EN.gust))*(b.po==='bend'?1-(b.bk||0):1)*(EN.st==='blast'?enT(1,1.35):1);if(A_<.02)return;g.save();g.globalCompositeOperation='lighter';for(let i=0;i<b.n&&i<HOL.length;i++){const [hx,hy,z,l]=HOL[i],px=x+b.f*hx*b.s*U,py=y+hy*b.s*U,dx=px-sx_,dy=py-sy_,d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d,r=z*1.1*b.s*U,L=2.6*U;if(ux>-.2)continue;const q=g.createLinearGradient(px,py,px+ux*L,py+uy*L);q.addColorStop(0,`rgba(255,226,168,${(A_*(.8+.2*Math.sin(EN.t*5+i))).toFixed(3)})`);q.addColorStop(1,'rgba(255,226,168,0)');g.fillStyle=q;g.beginPath();g.moveTo(px-uy*r,py+ux*r);g.lineTo(px+uy*r,py-ux*r);g.lineTo(px+ux*L+uy*r*1.7,py+uy*L-ux*r*1.7);g.lineTo(px+ux*L-uy*r*1.7,py+uy*L+ux*r*1.7);g.closePath();g.fill()}g.restore()}
/* ---- his own shadow on the ground: the outline he had a moment ago, and of that only the pieces he has got back. As long as they are loose each of them trails after him in its own way ---- */
function enSil(l,t_,r,b){// taken from the small picture he has just been painted into
  const k=dpr*EV.z,W=Math.ceil((l+r)*U*k),H=Math.ceil((t_+b)*U*k),w=Math.ceil(W/2),h=Math.ceil(H/2);for(const c of [es,em])if(c.width!==w||c.height!==h){c.width=w;c.height=h}
  sx2.globalCompositeOperation='source-over';sx2.clearRect(0,0,w,h);sx2.drawImage(fa,0,0,W,H,0,0,w,h);sx2.globalCompositeOperation='source-in';sx2.fillStyle=SHC;sx2.fillRect(0,0,w,h);
  const wh=EN.whole||0,u=w/(l+r),ox=l*u,oy=(t_+.1)*u;mx.setTransform(1,0,0,1,0,0);mx.clearRect(0,0,w,h);if(wh>=1){mx.drawImage(es,0,0);return}
  const t=EN.t,v=A.p.vx||0;for(let i=0;i<EN.own;i++){const c=i%3,q=(i/3)|0,J=(a,b_)=>.11*(((a*13+b_*29+7)*.618%1)-.5),x0=-.66+.44*c,y0=-.4*q+.06,P=[[x0+J(c,q),y0+J(q,c+9)],[x0+.44+J(c+1,q),y0+J(q,c+10)],[x0+.44+J(c+1,q+1),y0-.4+J(q+1,c+10)],[x0+J(c,q+1),y0-.4+J(q+1,c+9)]],e=.93+.07*wh,cx=x0+.22,cy=y0-.2,lg=(1-wh)*(-v*.028*(1+i%3)),fl_=(1-wh)*.016;
    mx.save();mx.translate((lg+fl_*Math.sin(t*5+i*2))*u,fl_*Math.sin(t*6.3+i)*u);mx.beginPath();P.forEach(([x,y],j)=>{const X=ox+(cx+(x-cx)*e)*u,Y=oy+(cy+(y-cy)*e)*u;j?mx.lineTo(X,Y):mx.moveTo(X,Y)});mx.closePath();mx.clip();mx.drawImage(es,0,0);mx.restore()}
  if(wh>0){mx.globalAlpha=wh;mx.drawImage(es,0,0);mx.globalAlpha=1}}
function enOwn(k,gy,y0){if(!EN.own&&!EN.whole||!em.width)return;const p=A.p,y=EV.y+(EN.hop||0)*.28,x=(p.x-camX-EVS[0]*y)*U;sx.setTransform(k,0,EVS[0]*k,EVS[1]*k,x*k,(gy+.05*U-y0-EVS[1]*y*U)*k);sx.imageSmoothingQuality='high';sx.drawImage(em,-1.5*U,-2*U,3*U,2.25*U)}
// the shade the boy throws before him when the glow is out: it lies just where his pickaxe will come down
/* (always away from the light, whichever way he looks) */function enShade(){const b=EN.bo,D=EN.bd;if(!D||EN.glow<.1||!enFight())return;const x=(b.x-camX)*U,y=GY+(EV.cy+.08)*U,L=1.25*b.s/(1.95*b.s);g.save();g.globalAlpha=.34*EN.glow;g.translate(x,y);g.transform(.5*-1,.16,L,-.1,0,0);g.drawImage(ec,0,0,D.W,D.H,-D.W/2/D.k,-D.oy/D.k,D.W/D.k,D.H/D.k);g.restore()}
/* ---- the giant on the smoke: what stands before the light ---- */
let BH0=null,BH1=null,BHF=null;
// its foot and the end of its tail go out into the smoke: as long as it stands low the hills hide them, up here they would be a straight cut
function enBirdSoft(){const im=IM.bird,c=document.createElement('canvas'),w=c.width=im.width,h=c.height=im.height,x=c.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='destination-in';for(const q of[x.createLinearGradient(0,h*.52,0,h*.93),x.createLinearGradient(w*.84,0,w*.985,0)]){q.addColorStop(0,'#000');q.addColorStop(.5,'rgba(0,0,0,.62)');q.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=q;x.fillRect(0,0,w,h)}BHF=c}
function enBirdCut(){const im=BHF,w=Math.min(900,im.width),h=Math.round(w*im.height/im.width),u=w/11.6,mk=(inv,a,b)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(im,0,0,w,h);x.globalCompositeOperation=inv?'destination-out':'destination-in';const q=x.createRadialGradient(2*u,1.5*u,a*u,2*u,1.5*u,b*u);q.addColorStop(0,'#000');q.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=q;x.fillRect(0,0,w,h);return c};BH0=mk(1,2,2.25);BH1=mk(0,2.5,2.95)}
function enGiant(x,y,z,w,h,eye){const P=EN.pip,b=EN.bigK||0,a=(1-ease(b))*(P.fl>0||P.cap?0:1);
  if(a>.01){if(!BHF)enBirdSoft();g.save();g.globalAlpha=a;const d=(P.hd||0)*.9;if(Math.abs(d)<.004){g.drawImage(EN.near>.01?BHF:IM.bird,x,y,w,h);eye()}else{if(!BH0)enBirdCut();g.drawImage(BH0,x,y,w,h);g.save();g.translate(x+3.3*z,y+3.5*z);g.rotate(-d);g.translate(-x-3.3*z,-y-3.5*z);g.drawImage(BH1,x,y,w,h);eye();g.restore()}g.restore()}
  if(b>.01||P.fl>0)enGiants(b)}
/* he himself up there, as big as a hill, and Pip as she flies round him. Both are one shade on the same smoke, so they are painted into one small picture and laid on together. As long as he is torn the light comes through him there too */
const gc=document.createElement('canvas'),gx=gc.getContext('2d');
/* (his tears: one here, one there; in a row they were a row of skulls) */const GHO=[[-.1,-.98,.085,1.5,.4],[.16,-.2,.08,1.5,-.5],[-.2,-.42,.1,1.4,1.1],[.14,-.5,.07,1.7,.3],[-.22,-.14,.06,1.3,.1]];
// where Pip is as she flies round him: [beside him, above the ground, where she looks]
const enOrb=()=>{const P=EN.pip,u=P.fl,p=A.p,a=-.6+u*TAU*2.5,k=Math.min(1,u*5),e=ease(clamp((u-.86)/.14,0,1));return [lerp(PX-.1-p.x,1.15*Math.cos(a)*(1-e),k),lerp(1,lerp(1.25+.32*Math.sin(a*1.5)*(1-e),1.28,e)+EV.y,k),-Math.sin(a)>0?1:-1]};
function enGiants(b){const P=EN.pip,p=A.p,t=EN.t,low=SH*EV.z<520,tp=.95,/* on a low screen he stands behind the hills: one sees him from the belly up */S=low?(GY/U-.75-tp)*1.1/1.87:Math.min((GY/U-(SH>SW?2.45:1.5))/1.87,SH>SW?3.4:2.5),cx=SW*(SH>SW?.33:.36),gy=low?(tp+1.87*S)*U:GY+(EV.cy*.2-(SH>SW?.75:.4))*U,top=Math.max(0,gy-2.7*S*U),k=dpr*EV.z*.55,W=Math.ceil(SW*k),H=Math.ceil((gy+.25*S*U-top)*k);if(H<4)return;/* (before the canvas gets its new size, which empties it) */{const ky=p.face+(EN.dg?'d':'')+(p.sw&&p.sw.brc?'b':'');if(EN.gk!==undefined&&EN.gk!==ky&&b>.3&&EN.gd){enKeepPic(gc,gp);EN.gf=Object.assign({t:EN.t},EN.gd)}EN.gk=ky}EN.gd={W,H,top,k};if(gc.width!==W||gc.height<H){gc.width=W;gc.height=H}
  gx.setTransform(1,0,0,1,0,0);gx.globalCompositeOperation='source-over';gx.globalAlpha=1;gx.clearRect(0,0,W,gc.height);const g0=g,c0=camX,y0=GY,n0=EV.nos,X=cx,Y=gy-top;
  if(b>.01){gx.setTransform(k*S,0,0,k*S,X*k,Y*k);g=gx;camX=p.x;GY=-.1*U;EN.dr=2;EV.nos=1;const pr=A.parts;try{enMan(t)}finally{g=g0;camX=c0;GY=y0;EN.dr=0;EV.nos=n0}
    const w_=EN.whole||0;if(w_<1){gx.setTransform(k*S*U,0,0,k*S*U,X*k,Y*k);gx.globalCompositeOperation='destination-out';gx.fillStyle='#000';for(let i=0;i<GHO.length;i++){const w=1-ease(clamp(w_*GHO.length-i,0,1));if(w<.02)continue;const [x,y,z,l,a]=GHO[i];gx.save();gx.translate(-x*p.face,y*.93+.04);gx.rotate(a);gx.scale(l,1);gx.fill(enTorn(i+21,z*.95*w*(1+.05*Math.sin(t*3+i))));gx.restore()}gx.globalCompositeOperation='source-over'}}
  if(P.fl>0){/* (her shadow goes where she goes) */const u=P.fl,[ox,oy,f]=enOrb(),bx=X+ox*S*U,by=Y-oy*S*U;gx.setTransform(k,0,0,k,0,0);g=gx;gx.globalAlpha=Math.min(1,u*9);try{pipArt(bx,by,S*U*.6,f,{w:Math.sin(t*15)})}finally{g=g0;gx.globalAlpha=1}}
  if(P.cap&&P.up>.02){gx.setTransform(k,0,0,k,0,0);g=gx;try{pipArt(X,Y-(1.2+EV.y*.9+.3*ease(P.up))*S*U,S*U*.6,p.face,{w:Math.sin(t*15)})}finally{g=g0}}
  gx.setTransform(1,0,0,1,0,0);gx.globalCompositeOperation='source-in';const q=gx.createLinearGradient(0,0,0,H);q.addColorStop(0,'#4a1a26');q.addColorStop(1,'#6b302e');gx.fillStyle=q;gx.fillRect(0,0,W,H);gx.globalCompositeOperation='source-over';
  if(EN.gr<1){/* he rises from the ground up, like a shade that somebody's feet are pushing up a wall */const h=H*(1-1.12*ease(EN.gr||0)),q=gx.createLinearGradient(0,h-.02*H,0,h+.12*H);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'#000');gx.globalCompositeOperation='destination-in';gx.fillStyle=q;gx.fillRect(0,0,W,H);gx.globalCompositeOperation='source-over'}
  const gf=EN.gf,kx=enOver(gf,.2);if(kx<1){const q=k/gf.k;if(kx<.5){gx.globalCompositeOperation='destination-in';gx.globalAlpha=2*kx;gx.fillRect(0,0,W,H)}gx.globalCompositeOperation='destination-over';gx.globalAlpha=Math.min(1,2-2*kx);gx.drawImage(gp,0,0,gf.W,gf.H,0,(gf.top-top)*k,gf.W*q,gf.H*q);gx.globalAlpha=1;gx.globalCompositeOperation='source-over'}g.save();g.globalAlpha=.92*(P.fl>0||EN.gr<1?1:b);g.drawImage(gc,0,0,W,H,0,top,W/k,H/k);g.restore()}
/* ---- the wall ---- */
const WTOP='#2e1725';
// the crack, from the point of the pickaxe up and down; it stays inside the wall
const CRK=[[[0,0],[-.05,.42],[.2,.95],[.12,1.55],[.44,2.15],[.32,2.8],[.82,3.45],[.72,4.1],[1.1,4.9]],[[0,0],[-.2,-.5],[.02,-.95],[-.3,-1.5],[-.18,-1.95],[-.4,-2.4]]];
function enWall(){const w=9.6*U,h=11.2*U,x=(HX-2.9-camX)*U,y=GY+(EV.cy+.1)*U-10.4*U,t=EN.t;if(x>SW)return;const D=EN.dark;
  /* (in the wider picture one sees higher up than it is painted: there it is only dark rock) */if(y>-.1*U){const P=OPL([(HX+2.32-camX)*U,y+.05*U,(HX+2.7-camX)*U,y-.7*U,(HX+2.6-camX)*U,y-1.8*U,(HX+4-camX)*U,y-4*U,(HX+9-camX)*U,y-4*U,(HX+9-camX)*U,y+.05*U]);g.strokeStyle='#2b1d16';g.lineWidth=OLW*2;g.lineJoin='round';g.stroke(P);g.fillStyle=WTOP;g.fill(P)}
  if(D<1)g.drawImage(IM.fire,x,y,w,h);if(D>0){const n=44,H=IM.firx.height,W=IM.firx.width;if(D>=1)g.drawImage(IM.firx,x,y,w,h);else for(let i=0;i<n;i++){const a=clamp((D*1.35-i/n)/.35,0,1);if(a<=0)continue;g.globalAlpha=a;g.drawImage(IM.firx,0,H*i/n,W,H/n,x,y+h*i/n,w,h/n+.5)}g.globalAlpha=1}
  const hx=(HX-.2-camX)*U,hy=GY+(EV.cy-.75)*U;
  // what is left when it has burnt itself out: calm and golden
  if(D>.6){const a=clamp((D-.6)/.4,0,1);g.save();g.globalAlpha=.9*a;const r=2.3*U*(1+.02*Math.sin(t*2));g.drawImage(DOT,hx-r,hy-r,2*r,2*r);g.restore();const R=5.5*U;g.globalAlpha=.55*a;g.drawImage(DOT,hx-R,hy-R*.8,2*R,1.6*R);g.globalAlpha=1;/* a round, quiet evening sun lies in the hollow */const s_=1.12*U*(1+.008*Math.sin(t*1.7));g.globalAlpha=a;g.drawImage(IM.sun,hx-s_,hy+.1*U-s_,2*s_,2*s_);g.globalAlpha=1;lglow(hx,hy+.1*U,2.1*U,'#ffd98a',.8*a)}
  if(EN.glow>.02||EN.gust>.02)lglow(hx,hy,(1.8+1.6*Math.max(EN.glow,EN.gust))*U,'#fff0cc',.75*Math.max(EN.glow,Math.min(1,EN.gust)));
  // the pickaxe that flew out of his hands, and the crack that runs from it
  const wx=v=>(v-camX)*U,wy=v=>GY+(EV.cy-v)*U;if(EN.pc>0&&EN.crack<.3){/* (already a fine crack there, from his giant blows) */const k=EN.t-(EN.pcT||0);g.save();g.globalAlpha=clamp(1-EN.crack*4,0,1)*(.75+.25*Math.max(0,1-k));enCrack(wx,wy,EN.pc,(.028+.03*Math.max(0,1-k*1.4))*U);g.restore()}if(EN.crack>0){const c=EN.crack,G=Math.min(1,EN.gust),W=(.07+.1*G+.05*(EN.wg||0)*(EN.st==='wind'?1:0))*U*Math.min(1,c*2)*(EN.st==='stand'||EN.st==='calm'||EN.cold?.45+.55*(EN.cf??1):1)*(1-.12*Math.min(3,EN.gs||0));enCrack(wx,wy,c,W);lglow(wx(WPK[0]),wy(2.2),(2+1.6*G)*U,'#ffe2b0',.5*c*(.4+.6*G)*(1-(EN.cold||0)))}
  if(EN.pk){let [X,Y,a]=enFly(),s=EN.pk.s,al=1;const o=EN.pk.o;if(o!==undefined){/* it comes loose again and drops to where it belongs: into his shadow */const v=clamp((o-.18)/.44,0,1),h=ease(clamp((o-.66)/.5,0,1)),w=Math.sin(Math.min(1,o/.18)*Math.PI*2)*.05;X=lerp(lerp(X,A.p.x+.95,v),A.p.x-.7,h);Y=lerp(Y,-.02,v*v);a+=w+1.9*v;s=lerp(s,.9,v);EN.pkF=[X,Y,a,s,1-clamp((o-.95)/.25,0,1),v]}else EN.pkF=null;if(!EN.pkF||EN.pkF[5]<1)enLieT(wx(X),wy(Y),s,a,EN.pkF?EN.pkF[5]:0,1)}else EN.pkF=null
  // a flame out of the hollow
  if(EN.fl>0){const k=Math.sin(Math.PI*Math.min(1,(1-EN.fl)*1.25+.08)),P=[new Path2D(),new Path2D(),new Path2D()],b=GY+(EV.cy+.02)*U;for(const [d,w_,h_,l] of [[-.9,1,1.5,-.5],[-.2,1.3,2.6,-.55],[.5,1,1.7,-.4],[-1.5,.7,.8,-.6]])aTongue(P,hx+d*U,b,w_*U,h_*U*k*(1+.08*Math.sin(t*23+d*5)),l*(1+.2*Math.sin(t*17+d)));if(k>.05)aTongues(P)}}
// it runs out from the point up and down, widest there and thin as a hair at its ends; three short ones turn off into the joints
function enCrack(wx,wy,c,W){const arm=(C,L,w0,x0,y0)=>{const m=C.length-1,A_=[],n=C.length;for(let i=0;i<=m;i++){const k=i-L*m;if(k>=1)break;const a=C[i],b=C[Math.max(0,i-1)],e=k>0?1-k:1;A_.push([x0+lerp(b[0],a[0],e),y0+lerp(b[1],a[1],e),w0*Math.pow(Math.max(0,1-(i-Math.max(0,k))/(L*m+.001)),.6)*(i%2?1:.72)+.006])}return A_},
    fillA=(A_,k,col)=>{if(A_.length<2)return;const l=[],r=[];A_.forEach(([x,y,w],i)=>{const p=A_[Math.max(0,i-1)],q=A_[Math.min(A_.length-1,i+1)],dx=q[0]-p[0],dy=q[1]-p[1],d=Math.hypot(dx,dy)||1,nx=-dy/d*w*k,ny=dx/d*w*k;l.push([x+nx,y+ny]);r.unshift([x-nx,y-ny])});const P=new Path2D();[...l,...r].forEach(([x,y],i)=>i?P.lineTo(wx(x),wy(y)):P.moveTo(wx(x),wy(y)));P.closePath();g.fillStyle=col;g.fill(P)};
  const w=W/U,[tx,ty]=WTP,up=arm(CRK[0],Math.min(1,c*1.1),w,tx,ty),dn=arm(CRK[1],Math.min(1,c*1.3),w,tx,ty),S=c>.55?[[CRK[0][2],[[0,0],[.28,.16],[.5,.05]]],[CRK[0][4],[[0,0],[.2,.3],[.52,.36]]],[CRK[1][2],[[0,0],[.3,-.1],[.42,-.34]]]].map(([a,C])=>arm(C,Math.min(1,(c-.55)/.4),w*.45,tx+a[0],ty+a[1])):[];
  /* (as the heat goes out of it its light goes from white to red) */const cd=EN.cold||0,c_=EN.st==='stand'||EN.st==='calm'||cd?1-(EN.cf??1):0,K=['#fff4d8','#ffc060','#e0602a'],col=mix(mix(K[c_<.4?0:1],K[c_<.4?1:2],c_<.4?c_/.4:(c_-.4)/.6),'#2a0f1c',cd);for(const A_ of [up,dn,...S])fillA(A_,2.1,EN.st==='fight'||EN.st==='knock'?'rgba(52,20,38,.85)'/* (as long as it is a fine one it needs a dark edge to be seen on the glowing wall) */:`rgba(255,140,60,${(.5*(1-cd)).toFixed(3)})`);for(const A_ of [up,dn,...S])fillA(A_,1,col)}
// the pickaxe as a shadow: nothing but its outline
function enTool(){const c=INKS;fl(OPL([-.56,-.05,0,-.04,.5,-.045,.5,.045,0,.04,-.56,.055],1),c);fl(SP([.42,-.06,.56,-.07,.62,-.3,.56,-.52,.72,-.3,.76,0,.7,.32,.54,.56,.62,.3,.54,.08,.42,.06]),c)}
/* ---- on the ground: scorched from SX on, and the glow that creeps out over it ---- */
// the boy's pickaxe as it comes down: at the end it lies flat on the ground, a shadow like him
const enLieT=(x,y,s,a,v,al)=>{g.save();g.globalAlpha=al;g.translate(x,y);g.scale(1,lerp(1,.34,clamp((v-.6)/.4,0,1)));tf(0,0,U*s,enTool,a);g.restore()};
function enGround(){const X=v=>(v-camX)*U,y=GY+(EV.cy+.2)*U;if(X(SX)>SW+U)return;g.save();g.globalAlpha=.5;const q=g.createLinearGradient(X(SX-.5),0,X(SX+.7),0);q.addColorStop(0,'rgba(44,18,28,0)');q.addColorStop(1,'rgba(44,18,28,.85)');g.fillStyle=q;const P=new Path2D();P.moveTo(X(SX-.5),y+.02*U);for(let i=0;i<=8;i++)P.lineTo(X(SX-.4+i*1.5),y-.17*U);for(let i=8;i>=0;i--)P.lineTo(X(SX-.45+i*1.5),y+(.26+.16*((i*.618)%1))*U);P.closePath();g.fill(P);g.restore();
  for(let i=0;i<9;i++){const u=(i*.618)%1,x=X(SX+.2+u*3.6),a=(.35+.3*Math.sin(EN.t*2+i*2))*(1-EN.dark*.7);g.globalAlpha=a;g.fillStyle='#ff9a48';g.beginPath();g.ellipse(x,y+(.28*((i*.37)%1)-.08)*U,.05*U,.018*U,0,0,TAU);g.fill()}g.globalAlpha=1;
  const G=Math.max(EN.glow,Math.min(1,EN.gust)*.8),e=lerp(HX-1.6,51.5,EN.glow);g.save();g.translate(X(HX-.4),GY+(EV.cy+.14)*U);const R=(HX-.4-e+1.2)*U;g.scale(1,.13);lglow(0,0,Math.max(R,2.6*U),'#ffdca0',.55+.4*G);g.restore();enShade()}
/* ---- Pip, her post, and everything that is not stone ---- */
function enTea(t){const x=(TEA-camX)*U,y=GY+(EV.cy+.015)*U;if(x<-U||x>SW+U)return;const s=.86*U;g.save();g.globalAlpha=.3;g.fillStyle='#3a1a3e';g.beginPath();g.moveTo(x-.3*U,y-.03*U);g.lineTo(x+.3*U,y-.03*U);g.lineTo(x-.35*U,y+.13*U);g.lineTo(x-1.1*U,y+.13*U);g.closePath();g.fill();g.restore();g.drawImage(IM.c1,x-.7*s,y-1.0*s,1.4*s,1.1*s);const my=y-.735*s;
  lit(x+.1*U,my,.35,.42,.3,.08,()=>tf(x+.1*U,my,U*.5,()=>{const c='#b9a79a';cord(SO([.17,-.3,.31,-.3,.32,-.13,.18,-.1]),.045,c);cel(RPB([-.2,-.4,.2,-.4,.185,0,-.185,0],.02,.02,3),c,{sd:.04,lw:1});fl(EL(0,-.4,.19,.045),'#6a3a22');stk(EL(0,-.4,.2,.05),.9)}));
  // and a sandwich with one bite out of it: two slices, the cheese between them
  lit(x-.24*U,my,.4,.3,.34,.08,()=>tf(x-.25*U,my-.005*U,U*.62,()=>{const bt=(y,h,c)=>cel(SP([-.33,y,-.34,y-h*.7,-.26,y-h,.02,y-h*1.06,.12,y-h*.82,.17,y-h*.98,.2,y-h*.3,.27,y-h*.25,.25,y]),c,{sd:.03,lw:.9});bt(0,.11,'#c89458');fl(PL([-.37,-.1,-.36,-.155,.14,-.15,.17,-.1,.1,-.07,-.05,-.1,-.16,-.055,-.26,-.1],1),'#f0bc4a');stk(OPL([-.37,-.1,-.36,-.155,.14,-.15,.17,-.1,.1,-.07,-.05,-.1,-.16,-.055,-.26,-.1],1),.8);bt(-.145,.15,'#d8a568')}));
  // it still steams: two thin threads that climb, lean away from the heat and come apart
  g.save();g.lineCap='round';for(let j=0;j<2;j++){const k=((t/2.9+j*.5)%1),a=.42*Math.min(1,k*5)*(1-k),h=.12+.55*k,x0=x+(.07+.06*j)*U;g.globalAlpha=a;g.strokeStyle='#f7e6cf';g.lineWidth=(.022+.03*k)*U;g.beginPath();g.moveTo(x0-.06*k*U,my-(.2+.3*k)*U);g.quadraticCurveTo(x0+(.07-.1*k)*U,my-(.2+.3*k+h*.5)*U,x0-(.05+.16*k)*U,my-(.2+.3*k+h)*U);g.stroke()}g.restore()}
/* with his pickaxe in the ground he has both hands free: the fight's painter always gives him his tool, so he gets a weapon without one */
const enMan=t=>{const W=A.W,p=A.p,s=p.sw,G=enGrab();if(EN.dg&&!s||G)A.W=Object.create(W,{tool:{value:null}});if(G)p.sw=null;EN.cm=null;EN.T0=EN.dr===2?null:g.getTransform();try{aMinerAt(t)}finally{A.W=W;p.sw=s}};
/* the earth round a point that is stuck in it */
function enHole(x){const X=(x-camX)*U,y=GY+(EV.cy+.1)*U;tf(X,y,U,()=>{const P=SP([-.2,.05,-.17,-.03,-.09,-.055,-.02,-.02,.06,-.06,.15,-.035,.2,.04,.1,.07,-.1,.072],1);fl(P,'#8c4038');stk(P,.8)})}
// his pickaxe in the ground behind his heels, just as it went in
// his pickaxe with its point in the ground: behind him in the last stand, before him in the gusts
function enPick(x0,f){const x=(x0+f*.44-camX)*U,y=GY+(EV.cy+.05-.3)*U;lit(x,y,f>0?.3:1.2,.5,f>0?1.2:.3,.6,()=>tf(x,y,U*.97,()=>pickaxe(.6),f>0?.12:Math.PI-.12));enHole(x0+f*1.02)}
function enDug(){if(EN.dg)enPick(EN.dg,-1);else if(enGrab())enPick(A.p.x,A.p.face)}
// he hangs on to it: from the moment the point is in the ground until he lets go
const enGrab=()=>EN.bz&&EN.bl&&!EN.dg&&!A.p.tum;
/* he has only half a shadow yet: through each of its holes a ray of light gets past him to Pip, and they go out one after the other as the holes close */
function enSpots(){if(EN.st!=='stand'||EN.rm||EN.whole>=1)return;const p=A.p,X=v=>(v-camX)*U,Y=v=>GY+(EV.cy-v)*U,sx_=X(HX-.3),sy_=Y(.75),k0=clamp(EN.in_/1.2,0,1)*Math.min(1,EN.gust);if(k0<=0)return;g.save();g.globalCompositeOperation='lighter';[[.28,.62,.06],[-.1,1.12,.075],[.2,.32,.05],[-.25,.86,.065]].forEach(([dx,h,r],i)=>{const a=k0*(1-clamp(EN.whole*4-i,0,1))*(.34+.05*Math.sin(EN.t*6+i*2));if(a<.02)return;const x0=X(p.x+dx),y0=Y(h),ex_=X(PX-.35),d0=x0-sx_,y1=y0+(y0-sy_)/d0*(ex_-x0)*.55+(Y(1.05)-y0)*.45,w0=r*U,w1=r*2.1*U,q=g.createLinearGradient(x0,0,ex_,0);q.addColorStop(0,`rgba(255,228,170,${a.toFixed(3)})`);q.addColorStop(.75,`rgba(255,228,170,${(a*.9).toFixed(3)})`);q.addColorStop(1,'rgba(255,228,170,0)');g.fillStyle=q;g.beginPath();g.moveTo(x0,y0-w0);g.lineTo(ex_,y1-w1);g.lineTo(ex_,y1+w1);g.lineTo(x0,y0+w0);g.closePath();g.fill()});g.restore()}
/* (over her he is behind her, whoever fights in front is in front) */const enBehind=()=>1;/* (always behind her post: whoever changes sides in the middle of it leaps) */
function enThings(t){if(EN.pkF&&EN.pkF[5]>=1){const q=EN.pkF;enLieT((q[0]-camX)*U,GY+(EV.cy+.06)*U,q[3],q[2],1,.62*q[4])}enTea(t);const X=x=>(x-camX)*U,gy=GY+(EV.cy+.045)*U,P=EN.pip,b=EN.bo;if(b&&enBehind())enBoyDraw(lerp(lerp(.94,.91,clamp((b.x-57.5)/1.5,0,1)),.5,b.al??1));enDug();if(X(PX)>SW+2*U)return;const x=X(PX),sk=P.sk!==undefined&&EN.t-P.sk<.35?Math.sin((EN.t-P.sk)*48)*.05*(1-(EN.t-P.sk)/.35):0,
  sh=Math.max(EN.whole,(EN.st==='stand'?.4*(EN.gr||0):0))*(A.p.x>PX+.2&&EN.st!=='done'&&!(P.fl>0)?['quiet','ask','four'].includes(EN.st)?.3:1:0);P.sh=(P.sh||0)+(sh-(P.sh||0))*.08;
  g.save();g.translate(x,gy);g.rotate(sk);g.translate(-x,-gy);{const w=1.2*U,h=1.9*U;g.drawImage(IM.stump,x-w/2,gy-1.5*U,w,h)}
  const cg=()=>tf(x+.05*U,gy-1.1*U,U*.52,cageA,.05),pip=(px,py,f,o,s)=>lit(px,py,.8,1,.8,.4,()=>pipArt(px,py,U*(s||.56),f,Object.assign({},P,o)),mix('#e0a080','#6a4468',P.sh),0,.62*(1-P.sh)),
    sq=EN.dark>=1&&P.ey?P.ey:(EN.t%3.4)<.25&&!P.in?.5:0,w_=P.in>.5?.02*Math.sin(EN.t*31)*Math.min(1,EN.gust*1.6):0,n_=P.sT!==undefined?EN.t-P.sT:9,sg=n_<1?Math.max(0,Math.sin(n_*10))*(n_<.62?1:1-(n_-.62)/.4):0,pk=P.pk!==undefined&&EN.t-P.pk<.22?Math.sin(Math.PI*(EN.t-P.pk)/.22):0;
  lit(x,gy,1,2.1,1,.3,cg,mix('#9a5a5c','#54325c',P.sh));
  if(!P.cap&&!(P.fl>0))pip(x+(lerp(-.14,.05,P.in||0)+w_-.14*pk)*U,gy-(1.0+.1*(P.in||0))*U,P.f||-1,{sg,ey:sq,hd:(P.hd||0)+.3*pk,rf:P.in},lerp(.6,.5,P.in||0));
  g.restore();
  if(P.cap&&P.up>.02){const p=A.p,e=ease(P.up);pip(X(p.x-.05*p.face),GY+(EV.cy+.1-(1.24+EV.y+.3*e))*U,p.face,{w:Math.sin(EN.t*38),ey:1,hd:-.1,br:1},.56)}
  // she flies round and round him
  if(P.fl>0){const [ox,oy,f]=enOrb();pip(X(A.p.x+ox),GY+(EV.cy+.1-oy)*U,f,{w:Math.sin(EN.t*38),ey:1,hd:-.1,br:1},.56)}}
function enFront(t){enSpots();const X=v=>(v-camX)*U,Y=v=>GY+(EV.cy-v)*U,b=EN.bo;if(b&&!enBehind())enBoyDraw(.94);
  for(const q of EN.sh){if(q.t<0)continue;tf(X(q.x),Y(q.y),U,()=>{g.scale(1,.75+.25*Math.sin(EN.t*9+q.q));fl(enTorn(q.q,q.r*.95),INKS)},q.a)}
  // three small notes, and after them an empty place
  for(const n of EN.nt){if(n.t<0)continue;const a=Math.min(1,n.t*6,n.i===3?(1.5-n.t)*3:(2.6-n.t)*2);if(a<=0)continue;const x=X(n.x+(n.i===3?.5*n.t*.5:n.i*.42-.2*n.t)),y=Y(n.y+n.i*(n.i===3?0:.17)+(n.i===3?.3:.12)*n.t+.04*Math.sin(n.t*4+n.i));g.save();g.globalAlpha=a;tf(x,y,U*(n.i===3?.5:.4),()=>{g.lineJoin='round';const P=new Path2D('M.1 .3V-.5L.5-.6V-.36L.2-.28V.34');const E=EL(.02,.33,.17,.12);for(const [c,w] of [['#2b1d16',.13],['#ffeec2',0]]){g.strokeStyle=c;g.fillStyle=c;if(w){g.lineWidth=w;g.stroke(P);g.stroke(E)}g.fill(P);g.fill(E)}},-.08);g.restore()}
  if(EN.pf){const u=EN.pf.t/.9;g.save();g.globalAlpha=.85*(1-u*u);g.fillStyle='#fbe6cc';for(const [d,r] of [[.08,.1],[.26,.15],[.45,.11]]){g.beginPath();g.arc(X(EN.pf.x+d+.5*u),Y(EN.pf.y+.12*u),r*U*(.5+u),0,TAU);g.fill()}g.restore()}
  // the hot wind: long strokes that stream away from the crack
  const G=Math.min(1,EN.gust);if(G>.35){/* and broad torn sheets of hot dust, low over the ground */const k=(G-.35)/.65;g.save();for(let i=0;i<9;i++){const u=((t*(1.25+.5*((i*.41)%1))+i*.618)%1),x=SW*(1.25-1.75*u),h=(.1+.16*((i*.57)%1))*U,l=(2.4+2.2*((i*.29)%1))*U,y=GY+(EV.cy+.12-(i<5?.1+.5*((i*.733)%1):.9+2.6*((i*.733)%1)))*U+.05*U*Math.sin(t*5+i*2);const q=g.createLinearGradient(x,0,x+l,0);q.addColorStop(0,'rgba(255,226,180,0)');q.addColorStop(.22,`rgba(255,226,180,${(.34*k).toFixed(3)})`);q.addColorStop(1,'rgba(255,214,160,0)');g.fillStyle=q;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+l*.12,y-h,x+l*.5,y-h*.9,x+l,y-h*.2);g.bezierCurveTo(x+l*.6,y+h*.25,x+l*.25,y+h*.7,x,y);g.fill()}g.restore()}
  if(G>.08){g.save();g.lineCap='round';for(let i=0;i<22;i++){const u=((t*(1.1+.5*((i*.37)%1))+i*.618)%1),x=SW*(1.1-1.4*u),y=GY+(EV.cy-.15-3.2*((i*.733)%1))*U,l=(1.2+1.6*((i*.51)%1))*U*G;const q=g.createLinearGradient(x,0,x+l,0);q.addColorStop(0,'rgba(255,236,200,0)');q.addColorStop(.3,`rgba(255,236,200,${(.5*G).toFixed(2)})`);q.addColorStop(1,'rgba(255,236,200,0)');g.strokeStyle=q;g.lineWidth=(.022+.035*((i*.29)%1))*U;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l*.5,y+.06*U*Math.sin(t*3+i),x+l,y);g.stroke()}g.restore()}}
const enTeaLook=o=>{const d=TEA-A.p.x;if(EV.g===0&&d>-.3&&d<1.5&&A.p.face>0){o.lk=[.9,.35];o.hd=(o.hd||0)+.05}return o};
/* ---- what the miner does in it, on top of whatever his body does by itself ---- */
function enMe(o){const p=A.p,u=EN.u,P=EN.pip,t=EN.t,G=Math.min(1.2,EN.gust);
  if(G>.05&&EN.st!=='quiet'){const b=p.face>0?-1:1;o.bs=b*(.46*G+.02*Math.sin(t*23)+.014*Math.sin(t*37));if(EN.br&&EN.st!=='stand')o.st='squint'}
  if(enGrab()){/* both fists on the handle, his head low, his whole body against the wind, and his back boot slides and finds hold again */const k=p.face>0?Math.min(1,.35+G):.6,j=.012*Math.min(1,G)*Math.sin(t*31),l=.2*k+j,c=Math.cos(l),n=Math.sin(l),h=(x,y)=>[x*c+y*n,-x*n+y*c],sl=.05*Math.max(0,Math.sin(t*7))*Math.min(1,G);o.tool=null;o.pack=null;o.lean=l;o.kn=.2*k;o.hd=.12*k;o.ft=[[-.36-sl,0,0],[.14,0,0]];o.hands=[h(.385,-.31),h(.6,-.285)];if(G>.3)o.cp=[.01,.03,.05]}
  switch(EN.st){
  case 'see':case 'go':o.lk=[.9,-.3];o.hd=-.05;break;
  case 'pff':{const k=enT(.1,.3)*(1-enT(.6,.85));o.mo=.34*k;o.hd=-.1*k;o.lk=[.9,-.2];if(u>1.1)o.st='happy';break}
  case 'flame':{const k=enT(.1,.25)*(1-enE(1.05,1.45));if(k>0){o.thr=[lerp(.41,.5,k),lerp(-.19,-.86,k),-.16*k,0,0,-.06*k];o.st='squint'}o.lk=[.9,0];break}
  case 'come':case 'mock':o.lk=[.95,lerp(-.9,0,enE(.4,1.7)*(EN.st==='come'?1:1))];o.st=EN.st==='come'&&u<1.2?'wide':'open';o.hd=EN.st==='come'?-.12*(1-enE(.6,1.7)):0;break;
  case 'knock':o.lk=[.9,-.9];o.hd=-.14*enT(.1,.4);o.st='wide';break;
  case 'fight':if(EN.hb){const k=clamp(EN.hb.t/.1,0,1)*(1-clamp((EN.hb.t-.3)/.12,0,1));o.thr=[lerp(.41,.5,k),lerp(-.19,-.86,k),-.16*k,0,0,-.06*k];o.st='squint'}else if(EN.glow>.5&&p.face>0&&!p.sw)o.st='squint';break;
  case 'brink':{const k=clamp(EN.tr/EQ.trem,0,1),j=.016*Math.sin(t*43);o.lean=-.1*(1-k)+j;o.hd=-.06+j;o.st=k>.5?'squint':'wide';o.wr=1-k;const h=ease(clamp((k-.35)/.5,0,1));if(h>0){o.thr=[lerp(.41,.33,h),lerp(-.19,-1.0,h),0,0,0,0];o.cp=[.03*h,.07*h,.1*h]}break}
  case 'heavy':case 'hand':case 'past':case 'stand':case 'calm':{/* (before the light he pushes it up again: this time he looks at it) */if(EN.st==='stand')EN.cu=Math.max(EN.cu||0,ease(EN.hv||0));const k=1-(EN.cu||0);o.cp=[.03*k,.07*k,.1*k];if(EN.st==='heavy'){o.lean=.2;if(u<.45){const h=1-enE(.05,.4);o.thr=[lerp(.41,.33,h),lerp(-.19,-1,h),0,0,0,0]}}
    if(EN.st==='past')o.lean=.16;
    if(EN.st==='hand'){const a=enE(.25,.65)*(1-enE(.78,.9));if(a>.01)o.thr=[lerp(.41,.6,a),lerp(-.19,-.9,a),.1*a,.04,.05,-.03];o.st=u>.76&&u<1.05?'squint':u>1.1&&u<1.55?'wide':'open';o.hd=u>1.1&&u<1.55?-.13:-.05;o.lk=u>1.1&&u<1.55?[.95,-.9]:[.9,-.35]}
    /* he spreads his arms, just as the boy has done all this time: as long as one holds on he keeps them up */if(EN.dg){const h=EN.st==='calm'?1-enE(.5,1.2):ease(EN.hv||0),j=.018*Math.min(1,G)*(Math.sin(t*37)+.6*Math.sin(t*53));o.tool=null;o.pack=null;/* (it stands in the ground behind him, and his back leans on it) */o.hands=[[lerp(-.34,-.68,h)+j,lerp(-.2,-.74,h)],[lerp(.4,.79,h)+j,lerp(-.19,-.5,h)]]/* (wide open, and no hand before his face: that was the other time) */;o.lean=lerp(EN.st==='calm'?0:-.12*Math.min(1,G),-.05,h)+j*.6;o.kn=.1*(1-h)+.05*Math.min(1,G);o.st=EN.psh?'squint':'open';o.lk=[1,-.15]}
    break}
  case 'ask':o.lk=[.9,-.2];o.hd=-.04;break;
  case 'four':{const k=enT(.1,.3)*(1-enT(1.3,1.6));o.mo=.4*k;o.hd=-.13*k;o.st=u>1.6?'happy':'open';o.lk=[.6,-.8];break}
  case 'done':{o.st=u<3?'happy':undefined;const k=EN.wh!==undefined?(x=>clamp(x/.15,0,1)*clamp((1.1-x)/.3,0,1))(t-EN.wh):0;if(k>0){o.mo=.34*k;o.hd=-.1*k}break}}
  if(EN.dr===2){/* (up on the smoke one has only his outline: a cap with a long peak, a big round nose, a moustache, a beard; no lamp, which looks like a snout up there) */o.candle=false;const h=o.hf,c=(o.cp||[0,0])[1]||0;o.hf=()=>{if(h)h();fl(SP([-.3,-1.02+c,-.1,-1.24+c,.16,-1.22+c,.33,-1.04+c,.56,-.93+c,.55,-.87+c,.34,-.86+c,-.3,-.86+c]),INKS);fl(CIR(.49,-.67,.155),INKS);fl(SP([.3,-.62,.52,-.6,.66,-.5,.5,-.5,.3,-.5]),INKS);fl(SP([.1,-.6,.46,-.52,.5,-.34,.4,-.14,.16,-.06,-.06,-.2]),INKS)}}
  if(P.cap&&!(P.up>.02)){const h=o.hf;o.hf=()=>{if(h)h();const b=.01*Math.sin(t*3),n=P.sT!==undefined?t-P.sT:9;const q={ey:(t%3.1)<.12?0:1,hd:.08*Math.sin(t*.9),sg:n<1?Math.max(0,Math.sin(n*10)):0};tf(-.04,-1.2+b,1,()=>{pipArt(0,0,.6,1,q);if(EN.dr!==2&&EN.T0)EN.cm=[EN.T0.inverse().multiply(g.getTransform()),q]})}}
  return o}
// while he holds on his point is in the ground: one hard blow into it, and there it stays until he lets go
function enBrace(){const p=A.p;if(EN.rm||EN.br&&!p.tum&&EN.st!=='stand'&&EN.st!=='calm'){if(!EN.bz){EN.bz=1;EN.bl=0;p.ch=null;p.sw={i:9,W:Object.assign({},A.W.hv,{wu:.12,act:.07,rec:.34}),t:0,q0:p.lq||QR,k:1,hit:new Set([EN.bo]),g:0,brc:1};snd('swH',.45,1.15,p.x)}
    const s=p.sw,T=s?s.W.wu+s.W.act:0;if(s&&s.brc&&s.t>=T){s.t=T;if(!EN.bl){EN.bl=1;snd('pick',.8,.75,p.x);snd('stomp',.3,1.2,p.x);dustUp(EV.dv,p.x+p.face*.8,.04,.22,4,.4,p.face)}}A.in.st=0;p.swQ=0;p.vx=0}
  else if(EN.bz){EN.bz=0;if(p.tum)p.sw=null}}
/*ENEND*/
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
  if(EN.near>0)enOwn(k,gy,y0);
  g.save();g.globalAlpha=.5;g.drawImage(sc,0,y0,SW,H/k);g.restore()}
// a figure in the light of this place: painted into a small picture of its own, multiplied with plum on the side away from the sun, and a thin bright edge towards it
function lit(px,py,l,t,r,b,fn,amb,over,br){br=br||0;const k=dpr*EV.z,W=Math.ceil((l+r)*U*k),H=Math.ceil((t+b)*U*k),X=Math.round((px-l*U)*k),Y=Math.round((py-t*U)*k);for(const c of[fa,fb])if(c.width<W||c.height<H){c.width=Math.max(c.width,W);c.height=Math.max(c.height,H)}
  for(const c of[fx,bx]){c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;c.clearRect(0,0,fa.width,fa.height)}
  fx.setTransform(k,0,0,k,-X,-Y);const g0=g;g=fx;try{fn()}finally{g=g0}fx.setTransform(1,0,0,1,0,0);fx.globalAlpha=1;
  bx.drawImage(fa,0,0);fx.globalCompositeOperation='multiply';const q=fx.createLinearGradient(W*.28,0,W*.72,-H*.12);const sh=(EV.shd||0)*(over?.45:0);q.addColorStop(0,mix(mix(amb||'#8c5a78','#54325c',sh),'#fff4e4',br));q.addColorStop(.55,mix(mix('#d99a86','#714468',sh),'#fff4e4',br));q.addColorStop(1,mix(mix('#ffdcb0','#86546e',sh),'#fff4e4',br));fx.fillStyle=q;fx.fillRect(0,0,W,H);fx.globalCompositeOperation='destination-in';fx.drawImage(fb,0,0);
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
function shStruck(s_,W){const p=A.p,y0=EV.y-.15,y1=EV.y+1.35,at=(x,m)=>{const r=(x-p.x)*p.face;return r>-.38&&r<W.reach+m};let any=enStruck(s_,W)||0;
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
function shLost(dt){if(A.end!=='lost')return;A.endT+=dt;if(EN.st==='fight'){enLost();EV.dk=clamp((A.endT-2.1)/.6,0,1);if(A.endT>2.9){enAgain();Object.assign(A,{end:null,endT:0});Object.assign(A.p,{hp:A.p.max,x:52.2,face:1,vx:0,kb:0,hurt:0,inv:1,sw:null,ch:null,roll:null,rc:A.rn});EV.y=0;EV.g=0;EV.cx=null}return}const S=EV.by||SS.find(o=>o.st!=='gone')||SS[0];if(A.endT>.55&&S.st!=='mine'&&S.st!=='take'&&A.endT<2.6){S.h=-1;S.to=undefined;S.lb=undefined;S.gl=0;S.ht=null;shGo(S,'take');snd('puff',.5,.6,S.x)}EV.dk=clamp((A.endT-2.1)/.6,0,1);
  if(A.endT>2.9){const p=A.p,hat=S.hat===5?1:S.hat;A.end=null;A.endT=0;Object.assign(p,{hp:p.max,x:5.2,face:-1,hurt:0,inv:1.2,sw:null,ch:null,roll:null,kb:0,mv:false});Object.assign(EV,{y:0,vy:0,g:0,cx:null,e:0,px:undefined,by:null,un:2.6});shReset();const Z=SS.find(o=>o.hat===hat);Z.h=-1;Z.x=p.x;shGo(Z,'mine');EV.sd.ft=0;aSoon(.7,()=>shSay('ft',"That's not mine!",1.9))}}
// what his words leave free: the faces and lifted hands of the strangers, the lanterns, the hat in the air
function evKeep(){const R=[],z=EV.z,Y=GY+EV.cy*U*z,a=(x,y0,y1,hw,w)=>{const p=(x-hw-camX)*U*z,q=(x+hw-camX)*U*z;if(q>0&&p<SW)R.push([p-6,Y-y1*U*z-6,q+6,Y-y0*U*z+6,w])};if(EN.near>0)enKeep(a);
  for(const S of SS)if(S.up>.5&&S.st!=='gone'&&S.st!=='in'&&S.st!=='mine'){const l=shLen(S)*1.5,c=Math.cos(S.lean),x=S.x+S.f*Math.sin(S.lean)*l*.8;if(c>.3)a(x,S.y+l*c*.35,S.y+l*c*1.15,.6,8)}
  for(const l of LT)a(l.x,l.y-.3,l.y+.3,.22,4);for(const S of SS)if(S.ht&&S.ht.st!=='lie')a(S.ht.x,S.ht.y-.1,S.ht.y+.6,.4,4);return R}
function shSpeak(){const S=EV.say;if(S){const p=A.p,z=EV.z,x=(p.x-camX-(EN.st==='hand'?.3:0))*U*z,y=GY*1;g.save();g.globalAlpha=clamp(Math.min(S.t/.12,(S.T+.25-S.t)/.25),0,1);const Y=GY*1+(EV.cy-EV.y)*U*z;sayPut(S,'me',x,Y-(1.42+(EN.pip.cap?.32:0))*U*z,x,Y-(1.05+(EN.pip.cap?.32:0))*U*z,S.s,Math.min(270,SW*.66));g.restore()}sayGone()}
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
  {const s=sR*7/4.2*(1+.006*Math.sin(t*1.7)),a=1-ease(clamp((EN.near-.25)/.5,0,1));if(a>0){g.globalAlpha=a;g.drawImage(IM.sun,sX-s,sY-s,2*s,2*s);g.globalAlpha=1}}
  if(EN.near>0)enSmoke(t,hz);
  // before it, as large as a hill. Her eye follows whoever comes, and now and then it closes
  {const n_=ease(EN.near),z=lerp(lerp(.86,1,e)*hiOf()*U,enBig()*U,n_),w=11.6*z,h=5.9*z,x=lerp(SW*(SH>SW?.43:.53)+(1-e)*9*U,enBx(),n_);if(x<SW){const y=GY+(EV.cy*.2-.5-n_*enUp())*U-h*.95,c=(t*.19)%1,b=ease(c>.965?Math.min(1,Math.abs(c-.9825)/.0125):1),l=clamp(((A.p.x-camX)*U-x-2*z)/(6*U),-1,0);const eye=()=>
    tf(x+2.07*z,y+2.34*z,z,()=>{fl(EL(0,.01,.135,.115),'!rgba(42,20,28,.5)');if(b>.12){g.save();g.scale(1,b);fl(CIR(0,.01,.092),'!#160a10');g.restore();if(b>.6)fl(EL(-.034+l*.02,-.022,.026,.022),'!#fff0d6')}stk(SO([-.15,.0,-.07,lerp(.05,-.075,b),.03,lerp(.055,-.085,b),.12,lerp(.02,-.03,b),.16,.03]),.85,'!#2c161e');stk(SO([-.02,.082,.04,.07,.075,.03]),.5,'!#e08a4c')});enGiant(x,y,z,w,h,eye)}if(EN.near>0)enVeil(t,hz)}
  tile(IM.far,20,.14,2,2.95);tile(IM.mid,24,.42,-1.2,5.28);
  {g.globalAlpha=.5;const r=sR*2.1;g.drawImage(DOT,sX-r,hz-r*.5,2*r,r);g.globalAlpha=1}
  if(EN.near>0){enBoyPaint(t);enWall()}
  tile(IM.gnd,20,1,0,.5);{const y=GY+(EV.cy+5.05)*U;if(y<SH){g.fillStyle='#46284a';g.fillRect(0,y,SW,SH-y)}}
  if(EN.near>0)enGround();
  shades();shLie();
  if(camX<4){const w=4.6*U,h=6.6*U;g.drawImage(IM.gate,(-.55-camX)*U,GY+(EV.cy+.5)*U-h,w,h)}
  for(const z of HS)if(z.k==='pole')thing(z.k,z.x);
  for(const w of WR){if(w.b-camX<-1||w.a-camX>VW+1)continue;const q=new Path2D();for(let i=0;i<=22;i++){const u=i/22,x=lerp(w.a,w.b,u),b=EV.g===w||w.d?wrY(w,x):wrY(w,x);q.lineTo((x-camX)*U,GY+(EV.cy-b)*U)}g.lineCap=g.lineJoin='round';g.strokeStyle=OUT;g.lineWidth=.05*U;g.stroke(q);g.strokeStyle='#a5604c';g.lineWidth=.022*U;g.stroke(q)}
  for(const z of HS)if(z.k!=='pole'&&!z.gone)thing(z.k,z.x+(z.jolt>0?.03*Math.sin(z.jolt*70)*z.jolt/.25:0));boards();if(EN.near>0){enThings(t);enFront(t)}if(EV.dv.length){g.save();g.translate(0,EV.cy*U);dustDraw(EV.dv,'#c98a6c');g.restore()}shStand();lamps(0);
  for(const b of BD){const X=(b.x-camX)*U;if(X<-U||X>SW+U)continue;const fl_=b.st==='fly';bird(X,GY+(EV.cy-b.y-(b.hp>0?.1*Math.sin(Math.PI*b.hp/.2):0))*U,U*.62*b.s,b.f,{w:fl_?Math.sin(b.fl*1):null,k:b.k,hd:fl_?0:clamp((EV.y+.6-b.y)*-.14,-.2,.42)})}
  if(EV.du.length){g.save();g.translate(0,EV.cy*U);dustDraw(EV.du,'#c98a6c');g.restore()}
  {const p=A.p,px=(p.x-camX)*U,gy=GY;EV.nos=1;EV.up=(EV.up||0)+((EV.g===null&&!p.roll?.08:0)-(EV.up||0))*.3;const Y=EV.cy-EV.y-EV.up-(EN.hop||0)*.28;lit(px,gy+Y*U,1.5,1.9,1.5,.35,()=>{g.translate(0,Y*U);const k=(EV.prs||0)>.55?1:ease((EV.prs||0)/.55);if(k>0){g.translate(px,GY+.1*U);g.scale(1+.06*k,1-.12*k);g.translate(-px,-GY-.1*U)}enMan(t)},0,a=>{for(const S of SS)if(shOver(S)){S.oa=a;shDraw(S);S.oa=undefined}});EV.nos=0;if(EN.own||EN.whole)enSil(1.5,1.9,1.5,.35);enNear_()}
  shSpots();scraps();lamps(1);if(A.parts.length)aPartsIn();shPops();
  /* (its crest lies behind the lowest buttons, on every screen) */tile(IM.near,22,1.25,6,-((SH-GY)/U-(SH>SW?1.75:.85))+.95);{const y=SH-((SH>SW?1.75:.85)-1.6)*U;if(y<SH){g.fillStyle='#22102a';g.fillRect(0,y,SW,SH-y)}}
  tile(IM.roof,20,.72,0,(GY/U)+EV.cy*.5+.35);
  // ash, as slow as snow; near the light it glows
  {const W=SW/U+2;for(const f of EV.fl){const x=((f.x-camX*f.z-t*f.v)%W+W)%W-1,y=((f.y+t*f.w)%1)*(SH/U+.6)-.3,X=x*U+Math.sin(t*f.q+f.x)*.1*U,Y=y*U,d=Math.hypot(X-sX,Y-sY)/U;g.globalAlpha=f.a;g.fillStyle=d<2.2?'#fff0dc':d<4.4?'#ffcfa6':'#d9a7a4';g.beginPath();g.ellipse(X,Y,f.r*U*1.7,f.r*U,.3*Math.sin(t*f.q),0,TAU);g.fill()}g.globalAlpha=1}}
/* ---- fingers and keys: the fight's own, and the jump ---- */
const PT=new Map(),btn=(c,on)=>{const e=$('fju');if(c==='jump'&&e)e.classList.toggle('dn',!!on)},
  dn=c=>{if(EN.near>0&&enPress(c)){aBtn(c,1);return}if(c==='jump'){EV.jd=1;EV.jb=BF;btn(c,1);if(evJump())EV.jb=0}else aPress(c)},up=c=>{if(enRel(c)){aBtn(c,0);return}if(c==='jump'){EV.jd=0;btn(c,0)}else aRel(c)},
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
  const near=A&&!A.end&&SS.some(S=>S.up>.3&&!['in','slip','gone','spot','mine','dive'].includes(S.st)&&Math.abs(S.x-A.p.x)<Math.max(6.5,VW))||EN.st==='fight';if(near)MU.hold=now+2.2;
  const up=(near||now<MU.hold&&A&&!A.end)&&enMus()>.5?1:0,low=(A&&A.end?.45:1)*enMus();
  for(const [m,w] of [[a,a.v*vol*low],[b,b.v*vol*up]]){if(!m.b||!run)continue;
    if(!m.s){if(!w&&m===a)continue;if(!MBUS){MBUS=ac.createGain();MBUS.connect(sndOut())}const s=m.s=ac.createBufferSource(),g=m.g=ac.createGain(),t=now+.06;if(!MU.t0)MU.t0=t;s.buffer=m.b;s.loop=true;s.loopStart=m.a;s.loopEnd=m.a+m.len;g.gain.value=0;s.connect(g);g.connect(MBUS);s.start(t,m.a+((t-MU.t0)%m.len+m.len)%m.len);g.gain.setValueAtTime(0,t);m.w=0}
    if(Math.abs(w-m.w)>1e-4){const tau=m===a?(w<m.w?.5:1.1):w>m.w?.55:1.5;m.w=w;m.g.gain.cancelScheduledValues(now);m.g.gain.setTargetAtTime(w,now,tau)}}
  MU.lv=up}
function evMusOff(){for(const k of ['dusk','dusk2']){const m=MUS[k];if(m&&m.s){try{m.g.gain.setTargetAtTime(0,ac.currentTime,.3);m.s.stop(ac.currentTime+2)}catch(e){}m.s=m.g=null}}MU.t0=0;MU.hold=0}
function evOn(){if(EV.on)return;Object.assign(KEEP,{update,render,hud,mvPlace,resize,playerLook,shadowE,snd,scene,LO});H0.spd=AQ.spd;KEEP.aHits=aHits;aHits=(s_,W)=>EN.dr?enBites(s_,W):shStruck(s_,W);KEEP.sayKeep=sayKeep;sayKeep=evKeep;KEEP.musTick=musTick;musTick=evMus;EV.sd={};EV.say=null;EV.by=null;shReset();enReset();
  if(!$('fju')){const b=document.createElement('button');b.id='fju';b.className='btn dark fsk';b.setAttribute('aria-label','Jump');b.innerHTML='<svg viewBox="0 0 40 40" width="62%" height="62%" style="display:block;margin:auto;pointer-events:none"><path d="M20 5.5 31.5 18.5 25.5 18.2 25 27 15 27 14.6 18.2 8.5 18.5Z" fill="#f0dcae" stroke="#2b1d16" stroke-width="2.6" stroke-linejoin="round"/><path d="M12 33.2Q20 30.6 28 33.2" fill="none" stroke="#2b1d16" stroke-width="5.4" stroke-linecap="round"/><path d="M12 33.2Q20 30.6 28 33.2" fill="none" stroke="#d9b98a" stroke-width="2.2" stroke-linecap="round"/></svg>';$('fui').appendChild(b)}
  LO={w:'pick',e:'',sp:[],pk:[],r:[]};A=aNew({phase:'fight',foes:[],lo:.9,hi:SX+.25,p:{x:2.4,face:1}});A.t=1;A.p.swEnd=-9;
  Object.assign(EV,{on:1,z:1,t:0,y:0,vy:0,g:0,air:0,cx:null,cy:0,e:0,ld:0,lk:0,jb:0,jd:0,du:[],dv:[],px:undefined,bell:-9,fl:Array.from({length:SH>SW?46:60},()=>({x:R0()*20,y:R0(),z:.3+.9*R0(),v:.12+.25*R0(),w:.014+.02*R0(),q:.5+R0(),r:.012+.03*R0()*R0(),a:.35+.5*R0()}))});
  update=dt=>{if(SW!==EV.lw||SH!==EV.lh||U!==EV.lu||dpr!==EV.ld_)evLay();evStep(dt)};render=()=>evDraw();hud=()=>{};mvPlace=()=>{};resize=()=>{KEEP.resize();evLay()};
  {const h=KEEP.playerLook,s=KEEP.shadowE,n=KEEP.snd;playerLook=()=>EN.dr===1?enLook():Object.assign(h(),{lamp0:1},EN.near>0&&EN.st!=='away'?enMe(evLook()):enTeaLook(evLook()),EN.dr?{nsh:1}:null);shadowE=(...a)=>{if(!EV.nos)s(...a)};snd=(k,...a)=>{if(EV.hush&&k==='stM'||EN.dr&&(k==='eff'||k==='stM'||k==='chg'))return;return n(k,...a)}}
  const b=document.body.classList;b.add('fgt','fin');$('fui').classList.remove('hide');$('mv').style.display='';LS.forEach(([n,f])=>addEventListener(n,f,true));resize();bStep(0)}
function evOff(){if(!EV.on)return;EV.on=0;LS.forEach(([n,f])=>removeEventListener(n,f,true));({update,render,hud,mvPlace,resize,playerLook,shadowE,snd,LO,aHits,sayKeep,musTick}=KEEP);evMusOff();AQ.spd=H0.spd;A=null;document.body.classList.remove('fgt','fin');$('fui').classList.add('hide');$('fju').style.visibility='hidden';resize()}
window.EVE={EN,EQ,enReset,enGo,enNew,enAgain,dn:c=>dn(c),up:c=>up(c),load:evLoad,on:evOn,off:evOff,step:evStep,EV,BD,WR,PL:PL_,ST,SS,HS,LT,BRD,SCR,MU,shReset,shGo};
})();
