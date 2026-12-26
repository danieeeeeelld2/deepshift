/* ---- the picture ---- */
warhammer=function(L){mallet(L)};
const inPx=fn=>{const k=K;g.save();g.scale(1/u,1/u);K=1;try{fn()}finally{K=k;g.restore()}};
// him, as he stands, strikes, sits or flies at this moment
const manO=()=>{const sit=S.st==='great'||S.st==='sit'||S.st==='knock'||S.st==='gone',busy=BL||CH>0,o={tool:ME.tool?'war':null,q:BL?(BL.hit?0:.9):CH?.9:QR,st:busy&&!ME.fly?'squint':ME.st,lk:busy?null:ME.lk,hd:ME.hd+(CH?-.05*ME.coil:0),face:ME.face,candle:false,shA:0,coil:ME.coil,big:BL&&BL.hit?ME.big:0,mw:ME.mw,mv:ME.mw>0,fr:ME.fr,pace:6,nb:busy?1:0};
  if(ME.tool){o.bp=ME.P.slice();o.bp[6]+=ME.lean}if(ME.cy)o.cp=[.02*ME.cy,ME.cy,.35*ME.cy];if(ME.ln)o.lean=ME.ln;if(ME.wr>0){o.hd+=.12*Math.sin(ME.wr*50);o.lean=.05*Math.sin(ME.wr*50)}if(ME.ko>0){o.ko=ME.ko;o.dang=ME.dang;if(ME.dang>.1)o.sw=[.03*Math.sin(S.T*5),.04*Math.sin(S.T*5+1.3)]}
  const up=Math.max(ME.air,clamp((-ME.y-.05)/.25,0,1));if(up>0&&ME.ko<.5&&!(ME.dang>0)){const w=ME.fly?.03*Math.sin(S.T*38):0,B=ME.tool?ME.P:null;o.ft=[[lerp(-.175,-.25,up),(.12+w)*up,.62*up],[lerp(.185+(B?B[9]:0),.24,up),(.17-w)*up,-.25*up]]}
  // arms thrown up when he flies; on the hole his fist knocks beside him, on the post he holds on to it
  if(!ME.tool){const f=ME.fly,w=.05*Math.sin(S.T*31),k=ME.ko;let N=[lerp(-.105,-.36,k),lerp(-.135,-.07,k)],F=[lerp(.325,.27,k),lerp(-.125,-.09,k)];
    if(ME.dang>0){const d=ME.dang;N=[lerp(N[0],-.2,d),lerp(N[1],-.075,d)];F=[lerp(F[0],.2,d),lerp(F[1],-.1,d)]}else if(S.way==='stool'&&k>0){N=[lerp(N[0],.12,k),lerp(N[1],-.24,k)];F=[lerp(F[0],.36,k),lerp(F[1],-.2,k)]}
    if((S.st==='sit'||S.st==='knock')&&ME.kn<.75){const a=ME.kn,y=a<.045?lerp(-.3,-.02,(a/.045)**2):a<.07?-.02:a<.16?lerp(-.02,-.3,ease((a-.07)/.09)):a<.56?-.3:lerp(-.3,-.07,ease((a-.56)/.19));N=[-.4-.1*(y+.07),y]}
    if(f>0){N=[lerp(N[0],-.4+w*.6,f),lerp(N[1],-.82+w,f)];F=[lerp(F[0],.57,f),lerp(F[1],-.44-w,f)]}o.hands=[N,F]}
  return[o,sit?lerp(.1,.17,ME.ko):.1]};
const man=()=>{const[o,b]=manO(),y=b+ME.y+ME.dig*1.12,x=ME.x+(ME.shk?.007*Math.sin(S.T*190):0);g.save();if(ME.dig>0){g.beginPath();g.rect(-20,-20,40,20.15);g.clip()}
  if(S.st==='gone'){const p=new Path2D();p.rect(-20,-20,40,20.15);p.ellipse(0,.15,.19+.5*S.hole,.056+.085*S.hole,0,0,TAU);g.clip(p)}
  g.translate(x,y);if(ME.rot){g.translate(0,-.6);g.rotate(ME.rot);g.translate(0,.6)}const q=ME.sq*(ME.ko>.5?.7:1);g.scale(1+q*.55,1-q);inPx(()=>MAN.fig(0,0,SZ*u,o));ME.tip=o.tip;g.restore();
  if(ME.dig>.02){mound(ME.x,.115,1.25*Math.min(1,.5+ME.dig),0)}};
const henA=()=>{const[x,y]=henAt();hen(x,y,.74,{f:HN.f,neck:HN.nk,tilt:HN.tl,wing:HN.wg,legs:HN.lg,beak:HN.bk,eye:HN.eye>.4?'wide':0,up:0})};
// the mallet by itself: x, y the middle of its head, a the way from the handle's end to the head
const malA=()=>{if(!MAL)return;const a=MAL.set===undefined?MAL.a:lerp(MAL.a+Math.round((RA-MAL.a)/TAU)*TAU,RA+.13*Math.exp(-MAL.set*4)*Math.sin(MAL.set*9),ease(clamp(MAL.set*3,0,1)));tf(MAL.x,MAL.y,SZ,()=>{g.rotate(a);g.translate(-.6,0);mallet(.6)})};
const postA=()=>{if(PO.h<.05)return;mound(0,.13,PO.m,1);post(0,.08,PO.h,PO.lean);mound(0,.13,PO.m,0,1)};
const actors=()=>{postA();if(HN.on||HN.fl&&HN.fl.top)henA();if(MAL&&!MAL.fly)malA();man();if(!(HN.on||HN.fl&&HN.fl.top))henA();if(MAL&&MAL.fly)malA()};
// how much of the picture they need at this moment
const boxA=()=>{const[hx,hy]=henAt(),L=V.cx+S.cx-SW/u/2-.1,R=V.cx+S.cx+SW/u/2+.1;let x0=Math.min(ME.x-1.2,hx-.5,-.5),x1=Math.max(ME.x+1.25,hx+.5,.55),y0=Math.min(ME.y-2.35,-PO.h-.3,hy-.75),y1=.5+Math.max(0,S.st==='gone'?0:ME.dig*0);if(MAL){x0=Math.min(x0,MAL.x-1);x1=Math.max(x1,MAL.x+1);y0=Math.min(y0,MAL.y-1.1)}return[Math.max(L,x0),Math.max(-V.top-1.2,y0),Math.min(R,x1),y1]};
// the plain shapes of their shades: him standing or sitting, his mallet, the post, the hen
const SHM=SP([-.36,.02,-.4,-.3,-.36,-.62,-.34,-.95,-.14,-1.2,.12,-1.18,.36,-.98,.3,-.7,.38,-.35,.34,.02,.0,.05]),SHS=SP([-.36,.02,-.38,-.4,-.3,-.8,-.08,-1.0,.2,-.95,.32,-.7,.34,-.4,.78,-.3,.8,.0,.3,.05]),SHB=SP([-.3,-.02,-.3,-.42,-.18,-.56,.02,-.42,.24,-.62,.36,-.52,.3,-.3,.14,-.14,.0,-.02]),SHT=SP([-.24,.3,-.27,0,-.24,-.3,0,-.33,.24,-.3,.27,0,.24,.3,0,.33]);
const shades=()=>{const L=[],m=ME.ko>.5?SHS:SHM,b=.1+.06*ME.ko;if(ME.dig<.7&&S.st!=='gone')L.push([m,ME.x,b,SZ,-ME.y-ME.dig*1.1]);if(ME.tool&&ME.tip&&!ME.dig){L.push([SHT,ME.x+ME.tip[0]*SZ*ME.face,b,SZ*.95,-ME.y-ME.tip[1]*SZ])}
  if(PO.h>.1){const p=new Path2D();p.rect(-.13,-PO.h,.26,PO.h+.02);L.push([p,0,.11])}const[x,y]=henAt();if(HN.f)L.push([SHB,x,HN.on||HN.fl?.2:.27,.74*1.0,HN.on?PO.h:HN.fl?Math.max(0,.25-y):HN.z]);if(MAL)L.push([SHT,MAL.x,.15,SZ*.95,MAL.fly?Math.max(.3,-MAL.y):.3]);return L};
/* the hole he sits on, and what shines out of it */
const CRK=(()=>{const R=mulb(23),A=[];[[.16,.62],[2.72,.7],[.62,.42],[2.2,.5],[-.12,.45],[3.32,.55],[1.35,.3],[1.8,.34]].forEach(([a,l],i)=>{const p=[];for(let j=0;j<=4;j++){const r=.2+l*j/4,b=a+(R()-.5)*.24*(j>0);p.push(Math.cos(b)*r,.15+Math.sin(b)*r*.3)}A.push([p,i/8*.85])});return A})();
const holeA=()=>{if(PO.h>-.5||S.st==='great'&&S.t<.66)return;const h=S.hole,rx=.19+.5*h,ry=.056+.085*h,l=S.lt;put(light(onto('hole',-1.05,-.1,1.05,S.brk?.3:.5,()=>{cel(EL(0,.15,rx+.08,ry+.029),'#8d5938',{sd:.03,lw:.95});CRK.forEach(([p,a])=>{const k=clamp((S.cr-a)/.16,0,1);if(k<=0)return;const n=2+Math.ceil(k*4)*2,q=p.slice(0,Math.max(4,n));stk(SO(q),1.5,OUT)})}),{dull:1}));
  fl(ELL(0,.146,rx,ry),'!#120a08');if(l>0){g.save();g.clip(ELL(0,.146,rx,ry));g.globalCompositeOperation='lighter';const q=g.createRadialGradient(0,.2,0,0,.17,rx*1.15);q.addColorStop(0,ember(l*1.1));q.addColorStop(.6,ember(l*.85));q.addColorStop(1,ember(l*.5));g.fillStyle=q;g.fillRect(-1,-.2,2,.8);g.restore();
    CRK.forEach(([p,a])=>{const k=clamp((S.cr-a)/.16,0,1);if(k<=0)return;const n=2+Math.ceil(k*4)*2;g.save();g.beginPath();g.rect(-3,-1,6,1.3);g.clip();stk(SO(p.slice(0,Math.max(4,n))),.62,ember(Math.min(1,.3+l)));g.restore()})}stk(ELL(0,.146,rx,ry),.9)};
const beams=()=>{const l=S.lt;if(l<=.02||PO.h>-.5)return;const w=.2+.5*S.hole,H=1.5;g.save();g.beginPath();g.rect(-3,-3,6,S.brk?3.3:3.6);g.clip();g.globalCompositeOperation='screen';const q=g.createLinearGradient(0,.15,0,.15-H);q.addColorStop(0,`!rgba(255,206,120,${.17*l})`);q.addColorStop(.35,`!rgba(255,188,96,${.07*l})`);q.addColorStop(1,'!rgba(255,180,90,0)');g.fillStyle=q;for(let i=0;i<6;i++){const a=w*(1.12-.13*i),b=w*(2.9-.4*i);fl0([-a,.15,-b,.15-H,b,.15-H,a,.15])}const r=g.createRadialGradient(0,.12,0,0,.12,1.2);r.addColorStop(0,`!rgba(255,190,100,${.5*l})`);r.addColorStop(1,'!rgba(255,170,80,0)');g.fillStyle=r;g.fillRect(-1.3,-1.1,2.6,1.5);g.restore()},fl0=a=>{g.beginPath();g.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);g.closePath();g.fill()};
/* the bank breaks away in front of the hole, and one looks into the ground */
const RG=(()=>{const R=mulb(8);return Array.from({length:40},()=>(R()-.5)*.24)})();
const breakOff=()=>{CHK.length=0;const R=mulb(4),bot=BOX[V.nm][3]+.05,XS=V.nm==='w'?[-8.6,-7.1,-6.0,-4.7,-3.9,-2.7,-1.9,-.95,-.3,.52,1.4,2.1,3.3,4.1,5.5,6.4,7.4,8.6]:[-2.8,-1.95,-1.05,-.36,.44,1.2,2.8],
    // a crack from above to below, the same line for both its neighbours
    C=XS.map(x=>{const L=[];for(let i=0;i<=9;i++)L.push([x+(R()-.5)*(i?.26:.1),.3+(bot-.3)*i/9]);return L});
  for(let i=0;i+1<XS.length;i++){const A=C[i],B=C[i+1],m=2+((R()*3)|0),x=(XS[i]+XS[i+1])/2,mid=[];for(let k=1;k<4;k++)mid.push([lerp(A[m][0],B[m][0],k/4),A[m][1]+(R()-.3)*.34]);
    const up=[...A.slice(0,m+1),...mid,...B.slice(0,m+1).reverse()].flat(),lo=[...B.slice(m),...A.slice(m).reverse(),...mid].flat(),d=Math.abs(x);
    [[lo,0,(A[m][1]+bot)/2],[up,.07+.05*R(),(A[m][1]+.3)/2]].forEach(([p,w,cy])=>CHK.push({p,x:0,y:0,cx:x,cy,vx:x*.12,vy:0,a:0,va:(R()-.5)*(w?1.1:.5),t:-d*(V.nm==='w'?.075:.15)-w}))}};
const chunks=()=>{const c=KEEP['land_'+V.nm+'_4'];if(!c)return;for(const q of CHK){if(q.y>7)continue;g.save();g.translate(q.cx+q.x,q.cy+q.y);g.rotate(q.a);g.translate(-q.cx,-q.cy);const p=PL(q.p,1);p.closePath();g.save();g.clip(p);g.drawImage(c,c.b[0],c.b[1],c.b[2]-c.b[0],c.b[3]-c.b[1]);g.restore();stk(p,1);g.restore()}};
// the wall of the shaft: side, node, how wide it is open
const wallP=(s,i,h)=>[s*(.105+.62*h)+RG[(s<0?i:i+7)%19]*.09*(1+3*h),.31+i*.34],LMP=[];
const breakRim=()=>{LMP.length=0;const R=mulb(12);for(const s of[-1,1]){let i=0,top=null;while(i<21){const j=Math.min(21,i+2+((R()*2.2)|0)),a=wallP(s,j,0),b=wallP(s,j,1),bot=j>=21?[]:[lerp(a[0],b[0],.35),a[1]+(R()-.5)*.3,lerp(a[0],b[0],.7),a[1]+(R()-.5)*.3],p=[],c=()=>.07+.13*R(),O=[];for(let n=j;n>=i;n--)O.push(...wallP(s,n,1));for(let n=i;n<=j;n++)p.push(...wallP(s,n,0));
    // no lump has a square corner
    p[1]+=c()*.7;p[p.length-1]-=c();O[1]-=c();O[O.length-1]+=c();p.push(...bot,...O);if(top)p.push(top[2],top[3],top[0],top[1]);
    LMP.push({p,cx:s*.42,cy:.31+(i+j)*.17,x:0,y:0,a:0,vx:-s*(.1+.25*R()),vy:0,va:-s*(.3+1.1*R()),t:-.27*(1-i/21)-.05*R()});top=bot;i=j}}};
const lumps=c=>{if(!c)return;for(const q of LMP){if(q.y>8)continue;g.save();g.translate(q.cx+q.x,q.cy+q.y);g.rotate(q.a);g.translate(-q.cx,-q.cy);const p=PL(q.p,1);p.closePath();g.save();g.clip(p);g.drawImage(c,c.b[0],c.b[1],c.b[2]-c.b[0],c.b[3]-c.b[1]);g.restore();stk(p,1);g.restore()}};
const underA=()=>{const e='earth_'+V.nm;if(S.brk<=0||!keep(e))return;g.save();lay(e);
  // the shaft the post has driven: a thin black line that has no end
  const h=S.st==='gone'?1:0,P=[];for(let i=0;i<22;i++)P.push(...wallP(-1,i,h));for(let i=21;i>=0;i--)P.push(...wallP(1,i,h));const q=PL(P,1);q.closePath();{const G=g.createLinearGradient(0,.3,0,1.5);G.addColorStop(0,'!#5a3524');G.addColorStop(.35,'!#2a1812');G.addColorStop(1,'!#140c0a');fl(q,G)}
  if(S.lt>0){const l=S.lt;g.save();g.clip(q);g.globalCompositeOperation='lighter';const G=g.createLinearGradient(0,7.4,0,.3);G.addColorStop(0,ember(l*1.05));G.addColorStop(.55,ember(l*.86));G.addColorStop(1,ember(l*.62));g.fillStyle=G;g.fillRect(-1.2,.3,2.4,8);
    if(h){g.globalCompositeOperation='multiply';for(const s of[-1,1]){const E=g.createLinearGradient(s*.8,0,s*.42,0);E.addColorStop(0,'!rgba(150,70,34,.75)');E.addColorStop(1,'!rgba(255,240,220,0)');g.fillStyle=E;g.fillRect(s<0?-1.2:.3,.3,.9,8)}}g.restore();
    g.save();g.globalCompositeOperation='screen';const H=g.createLinearGradient(-1.1,0,1.1,0),e=ember(l*.42);[[0,0],[.3,.22],[.5,1],[.7,.22],[1,0]].forEach(([a,b])=>H.addColorStop(a,e.replace(/[\d.]+\)$/,b+')')));g.fillStyle=H;g.fillRect(-1.1,.32,2.2,8);g.restore()}
  stk(q,.95);if(S.st==='gone'){g.save();g.clip(q);lumps(keep(e));const[o,b]=manO();g.translate(ME.x,b+ME.y);inPx(()=>MAN.fig(0,0,SZ*u,o));g.restore()}g.restore()};
// the turnips in front: those that are still there, and the hollows of the others
const cropA=()=>{for(const q of CROP){const k=q.k,pic=(n,r,fn)=>bit(n+k+'_'+q.i,r,()=>tf(0,n==='tp'?.24:-.4,q.s,fn)),B=pic('tr',.75,()=>turnip(k)),T=pic('tp',.42,()=>tops(k)),
    root=()=>putBit(B,q.x+q.dx,q.y+.4+q.dy,q.a||0),leaf=()=>putBit(T,q.x+q.dx*2.2,q.y+.01-.24+q.dy,(q.a||0)+q.dx*4);
  if(q.fall){if(!q.gone){root();leaf()}continue}
  if(q.t>0||q.gone){const M=new DOMMatrix([q.s,0,0,q.s,q.x,q.y]),p=new Path2D(),h=hollow(k,q.gone?1:ease(clamp((q.t-.5)/.3,0,1)));p.addPath(h,M);fl(p,'#38211a');g.save();g.clip(p);g.fillStyle='rgba(124,74,48,.5)';const w=new Path2D();w.addPath(h,M.translate(.03,.045));w.addPath(p);g.fill(w,'evenodd');if(!q.gone){root();leaf()}g.restore();stk(p,.95);
    if(!q.gone){g.save();g.beginPath();g.rect(q.x-1,-1,2,q.y+.98);g.clip();leaf();g.restore()}}
  else{root();leaf()}}};
/* the sun goes over the sky while he fights with a post */
const SUN=[[.24,'#fff1c8'],[.185,'#fffbe6'],[.18,'#fffef4'],[.22,'#fff2c6'],[.33,'#ffe2a0']];
const sunA=()=>{const H=hourL(),i=Math.min(3,S.day|0),f=S.day-i,r=lerp(SUN[i][0],SUN[i+1][0],f),[x,y]=H.sun,c=mix(SUN[i][1],SUN[i+1][1],f);const q=g.createRadialGradient(x,y,r*.6,x,y,r*3.4);q.addColorStop(0,'!'+rgba(c,.6));q.addColorStop(.4,'!'+rgba(c,.22));q.addColorStop(1,rgba(c,0));g.fillStyle=q;g.fillRect(x-r*3.4,y-r*3.4,r*6.8,r*6.8);g.fillStyle='!'+c;g.fill(CIR(x,y,r))};
const draw=()=>{const d=S.day,i=Math.min(4,d|0),f=d-i,nm=V.nm,ok=has(i);g=cx0;K=u;g.setTransform(dpr,0,0,dpr,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';if(!ok){g.fillStyle='#180e08';g.fillRect(0,0,SW,SH);return}
  // where one stands: the ground line slides up once the ground has opened
  const top=V.top-V.deep*S.pan+S.up;g.save();g.translate(SW/2+S.sx*u,(top+S.sy)*u);g.scale(u,u);g.translate(-V.cx-S.cx,0);
  const two=(k,w)=>{const A=k+(nm==='x'?'':'')+(w||''),a=lay(k+(w?nm+'_':'')+(i+1));if(f>0)lay(k+(w?nm+'_':'')+(i+2),f);return a};
  two('sky_',1);sunA();two('land_',1);
  // what lies under the picture on a very tall screen
  underA();two('tree_');if(!S.brk)cropA();
  [0,1].forEach(j=>{g.save();g.beginPath();g.rect(j?0:-3,-3,3,6);g.clip();const y=PO.pk[j],a=y*(j?-.12:.1),x=j?.52:-.5;g.translate(x,0);g.rotate(a);g.translate(-x,y);two('pick_');g.restore()});
  holeA();shade(shades());const b=boxA(),L=onto('act',...b,actors);light(L,{up:S.lt*(S.st==='gone'?1-clamp(ME.y/.2,0,1):1)});beams();put(L);chunks();if(S.brk)cropA();
  if(DUS.length){const D=onto('dust',V.cx+S.cx-SW/u/2-.1,-1.1,V.cx+S.cx+SW/u/2+.1,.6,dusDraw);light(D,{dull:1});put(D,.92)}
  for(const q of BITS){const a=clamp((q.T-q.t)/.35,0,1);g.save();g.globalAlpha=a;if(q.k==='c')putBit(bit('c'+q.i,.09,()=>crumb(0,0,[.018,.024,.03,.037,.045,.056][q.i],0,q.i)),q.x,q.y,q.a);else if(q.k==='h')putBit(bit('h'+q.i,.13,()=>chip(0,0,[.6,.8,1][q.i],0)),q.x,q.y,q.a);else putBit(bit('f'+q.i,.2,()=>tf(0,0,[.2,.25,.17][q.i],()=>plume_(q.i))),q.x,q.y,q.a);g.restore()}
  if(FLS&&FLS.t>=0){const k=FLS.k,p=FLS.t/.13,s=k>1?2.1:.62+.5*k;burst(0,FLS.y+.02,[[178,.26,.5,.022],[203,.3,.58,.026],[154,.3,.44,.018],[2,.26,.5,.022],[-23,.3,.58,.026],[26,.3,.44,.018]].concat(k>.5?[[228,.34,.62,.024],[-48,.34,.62,.024]]:[]).map(([a,r0,r1,w])=>[a,lerp(r0*s*.7,r1*s,p),r1*s*(1+.25*p),w*(1-p)*s*1.2]),'#fffbe8',.95)}
  g.restore();
  if(S.film>0){g.fillStyle=`rgba(24,14,8,${Math.min(1,S.film)})`;g.fillRect(-1,-1,SW+2,SH+2)}};
// a feather of hers
const plume_=k=>{const b=[.26,-.2,.3][k%3],s=k===1?-1:1,q=t=>b*4*t*(1-t),P=[[-.3,.01],[-.1,-.07],[.14,-.17],[.42,-.2],[.7,-.16],[.92,-.06],[1.02,.01],[.88,.1],[.62,.17],[.5,.08],[.42,.17],[.16,.14],[-.08,.05]].map(([t,v])=>[t-.42,q(clamp(t,0,1))+v*s]).flat(),p=SP(P,.8);
  cel(p,'#efe6d2',{sd:.05,lw:.62});stk(SO([-.5,q(0)+.01*s,-.1,q(.32),.2,q(.62),.4,q(.82)]),.4,'#b5a588')};
