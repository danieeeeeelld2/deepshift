/* ---- the picture ---- */
warhammer=function(L){mallet(L)};
const inPx=fn=>{const k=K;g.save();g.scale(1/u,1/u);K=1;try{fn()}finally{K=k;g.restore()}};
// a picture painted once with the brush and then only moved: b its box in units
const own=(id,b,fn)=>{const n='bit_'+id;let c=KEEP[n];if(!c){const k=u*dpr;c=KEEP[n]=document.createElement('canvas');c.width=Math.ceil((b[2]-b[0])*k);c.height=Math.ceil((b[3]-b[1])*k);c.b=[b[0],b[1],b[0]+c.width/k,b[1]+c.height/k];const sg=g,sk=K;g=c.getContext('2d');K=u;g.setTransform(k,0,0,k,-b[0]*k,-b[1]*k);try{fn()}finally{g=sg;K=sk}}return c},
  putOwn=c=>g.drawImage(c,c.b[0],c.b[1],c.b[2]-c.b[0],c.b[3]-c.b[1]),poleC=()=>own('pole',[-.42,-.12,.42,7.1],poleA),fpC=()=>own('fpost',[-.24,-.12,.24,2.02],()=>post(0,1.95,1.95,0));
/* ---- him, as he stands, strikes, kneels or flies at this moment ---- */
const upB=r=>(r>0?.2:.11)*Math.sin(Math.abs(r)),ftA=(x,dy,r)=>[x,-dy-upB(r),r],mix3=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k)),
  // his boots in the air: as he pushes off they trail, stretched; up there he hangs with one knee ahead; coming down they feel for the ground
  LEGS=[[ftA(-.25,.1,.66),ftA(.02,.115,.44)],[ftA(-.31,.015,.86),ftA(.25,.03,-.12)],[ftA(-.16,.1,.1),ftA(.24,.1,-.24)]],
  legsAt=l=>[0,1].map(j=>l<0?mix3(LEGS[0][j],LEGS[1][j],l+1):mix3(LEGS[1][j],LEGS[2][j],l)),
  // a point of the ground or the air (units of the picture) as his body has it, when he leans by L
  inB=(wx,wy,ox,oy,L)=>{const x=(wx-ox)/SZ,y=(wy-oy)/SZ+.29,r=L*.5,c=Math.cos(r),n=Math.sin(r);return[x*c+y*n,-x*n+y*c-.14]},KND=.12;
const manO=()=>{const busy=BL||CH>0||S.st==='great'&&S.t<.68,kl=ME.kl,o={tool:ME.tool?'war':null,q:BL?(BL.hit?0:.9):CH||busy?.9:QR,st:ME.blk>0?'blink':busy?'squint':ME.st,lk:busy?null:ME.lk,hd:ME.hd+(CH?-.05*ME.coil:0),face:ME.face,candle:false,shA:0,coil:ME.coil,big:BL&&BL.hit?ME.big:0,mw:ME.mw,mv:ME.mw>0,fr:ME.fr,pace:6,nb:busy?1:0};
  if(ME.tool){o.bp=ME.P.slice();o.bp[6]+=ME.ln*.8}else if(ME.ln)o.lean=ME.ln;if(ME.cy)o.cp=[.02*ME.cy,ME.cy,.35*ME.cy];if(ME.nc)o.nc=1;if(ME.bu){o.bu=ME.bu;o.bw=.13*Math.sin(S.T*25)}
  if(ME.wr>0){o.hd+=.12*Math.sin(ME.wr*50);o.lean=.05*Math.sin(ME.wr*50)}if(ME.ko>0){o.ko=ME.ko;o.dang=ME.dang;if(ME.dang>.1)o.sw=[.03*Math.sin(S.T*5),.04*Math.sin(S.T*5+1.3)]}
  const up=clamp((-ME.y-.03)/.14,0,1)*(1-kl);if(up>0&&ME.ko<.5&&!(ME.dang>0)){const w=ME.fly?.05*Math.sin(S.T*34):0,B=ME.tool?ME.P:null,[n,f]=legsAt(ME.lg);o.ft=[mix3([-.175,0,0],n,up),mix3([.185+(B?B[9]:0),B?B[10]:0,0],f,up)];o.ft[0][1]+=w;o.ft[1][1]-=w;o.ft[0][2]+=w*2;o.ft[1][2]-=w*2}
  if(S.st==='cork'||S.st==='gone'){// his legs kick in the air below him
    const a=S.T*(S.st==='gone'?21:13),q=ME.kick?1:0;o.ft=[ftA(-.13+.07*Math.sin(a)*q,.07+.05*Math.sin(a+1)*q,.25+.55*Math.sin(a)*q),ftA(.13+.08*Math.sin(a+2.2)*q,.08+.05*Math.sin(a+3.4)*q,.1+.55*Math.sin(a+2.2)*q)]}
  if(!ME.tool){const f=ME.fly,w=.05*Math.sin(S.T*31),k=ME.ko;let N=[lerp(-.105,-.36,k),lerp(-.135,-.07,k)],F=[lerp(.325,.27,k),lerp(-.125,-.09,k)];
    if(ME.dang>0){const d=ME.dang;N=[lerp(N[0],-.2,d),lerp(N[1],-.075,d)];F=[lerp(F[0],.2,d),lerp(F[1],-.1,d)]}else if(S.way==='stool'&&k>0){N=[lerp(N[0],.12,k),lerp(N[1],-.24,k)];F=[lerp(F[0],.36,k),lerp(F[1],-.2,k)]}
    if(S.st==='cork'){const q=1-f;N=mix3(N,inB(-.44,.15,ME.x,.1+ME.y,0),q);F=mix3(F,inB(.44,.13,ME.x,.1+ME.y,0),q)}
    if(kl>0){// on his knees, his hands at the edge of the hole. a: how high his fist is
      const a=ME.ar,L=kl*(1.0+.24*ME.pk-.34*a+.1*ME.dip),oy=.1+KND*SZ;o.lean=L;o.hd=ME.hd+.12*a;o.ft=[mix3(o.ft?o.ft[0]:[-.175,0,0],[-.47,KND-.03,1.5],kl),mix3(o.ft?o.ft[1]:[.185,0,0],[-.3,KND-.02,1.34],kl)];
      const g0=inB(-.37,.17,ME.x,oy,L),g1=inB(-.27,.1,ME.x,oy,L),h=inB(-.5-.1*Math.sin(Math.PI*a),-1.06,ME.x,oy,L);N=mix3(N,mix3(g0,h,a),kl);F=mix3(F,g1,kl)}
    if(f>0){N=[lerp(N[0],-.4+w*.6,f),lerp(N[1],-.82+w,f)];F=[lerp(F[0],.5,f),lerp(F[1],-.62-w,f)]}o.hands=[N,F]}
  return o};
const manAt=()=>[ME.x+(ME.shk?.007*Math.sin(S.T*190):0),.1+ME.y+ME.dig*1.12+ME.kl*KND*SZ],
  manF=()=>{const[x,y]=manAt();g.save();g.translate(x,y);if(ME.rot){g.translate(0,-.6);g.rotate(ME.rot);g.translate(0,.6)}const q=ME.sq*(ME.ko>.5||ME.kl>.5?.7:1);g.scale(1+q*.55,1-q);
    if(ME.ball>=0)inPx(()=>MAN.roll(0,0,SZ*u,{k:ME.ball,D:0,X:0,v:0},{face:1,tool:null,candle:false,shA:.001}));
    else if(ME.trn){const T=ME.trn,k=clamp(T.t/T.T,0,1),q=T.from*Math.cos(Math.PI*k),m=ease(k),hx=lerp(-.52,.52,T.from>0?m:1-m),hy=-.86-.42*Math.sin(Math.PI*k),a=Math.atan2(hy+.36,hx*1.15);const ham=()=>{g.save();g.scale(SZ,SZ);tf(hx-.66*Math.cos(a),hy-.66*Math.sin(a),1,()=>mallet(.66),a);g.restore()};
      ham();inPx(()=>MAN.back(0,0,SZ*u,{q,tool:'none',free:1,L:[-.2+hx*.2,-.62],R:[.2+hx*.2,-.62]}))}
    else{const o=manO();inPx(()=>MAN.fig(0,0,SZ*u,o));ME.tip=o.tip}g.restore()},
  man=()=>{const inG=S.st==='cork'||S.st==='gone';g.save();if(ME.dig>0||inG){g.beginPath();g.rect(-20,-20,40,inG?20.17:20.15);if(inG&&ME.fly<1){const h=.07+.13*(1-ME.fly);g.rect(-20,.1,19.64,h);g.rect(.36,.1,20,h)}g.clip()}manF();g.restore();if(ME.dig>.02)mound(ME.x,.115,1.25*Math.min(1,.5+ME.dig),0)};
const henA=()=>{const[x,y]=henAt();hen(x,y,.74,{f:HN.f,neck:HN.nk,tilt:HN.tl,wing:HN.air?0:HN.wg,fly:HN.air?HN.fly:undefined,legs:HN.lg,beak:HN.bk,eye:HN.eye>.4?'wide':0,up:0})};
// the mallet by itself: x, y the middle of its head, a the way from the handle's end to the head
const malA=()=>{if(!MAL)return;const a=MAL.set===undefined?MAL.a:lerp(MAL.a+Math.round((RA-MAL.a)/TAU)*TAU,RA+.13*Math.exp(-MAL.set*4)*Math.sin(MAL.set*9),ease(clamp(MAL.set*3,0,1)));tf(MAL.x,MAL.y,SZ,()=>{g.rotate(a);g.translate(-.6,0);mallet(.6)})};
const postA=()=>{if(PO.h<.05)return;mound(0,.13,PO.m,1);post(0,.08,PO.h,PO.lean);mound(0,.13,PO.m,0,1)},
  // what comes out of the hole, as far as it is above the ground
  poleUp=()=>{if(!PLE.on||PLE.y>.17)return;g.save();g.beginPath();g.rect(-3,-9,6,9.17);g.clip();g.translate(0,.17);g.rotate(PLE.l);g.translate(0,PLE.y-.17);putOwn(poleC());g.restore()},
  // where he was driven in, a hole stays
  pitA=()=>{if(S.pit<.2||ME.dig>.05&&Math.abs(ME.x-MX)<.2)return;const k=Math.min(1,.45+.6*S.pit);cel(EL(MX,.14,.43*k,.105*k),'#8d5938',{sd:.03,lw:.95});fl(ELL(MX,.135,.34*k,.07*k),'!#1a0f0b');stk(ELL(MX,.135,.34*k,.07*k),.85);[[-.44,.13,.032],[.4,.17,.036],[.3,.2,.022],[-.2,.225,.028]].forEach(([a,c,r])=>cel(EL(MX+a*k,c,r*1.3,r),'#a06a45',{sd:.01,lw:.65}))},
  capA=()=>{g.save();g.translate(CAP.x-.04,.17+CAP.y);g.scale(SZ*.97,SZ*.97*(1-.25*(CAP.s||0)));g.translate(-.03,.03);g.rotate(-.03);K=u*SZ;inPx2(()=>MAN.cap());K=u;g.restore()},inPx2=fn=>{const k=K;K=k;fn();K=k};
const actors=()=>{pitA();postA();const hb=HN.on||HN.fl&&HN.fl.top||S.st==='bonk';if(MAL&&!MAL.fly)malA();if(hb)henA();poleUp();if(!(S.st==='gone'&&S.t>.4))man();if(CAP.on===2)capA();if(!hb)henA();if(MAL&&MAL.fly)malA()};
// how much of the picture they need at this moment
const boxA=()=>{const[hx,hy]=henAt(),w=SW/u/2+.1,L=V.cx+S.cx-w,R=V.cx+S.cx+w;let x0=Math.min(ME.x-1.25,hx-.65,-.5),x1=Math.max(ME.x+1.25,hx+.65,.55),y0=Math.min(ME.y-2.35,-PO.h-.3,hy-.95),y1=.5;if(MAL){x0=Math.min(x0,MAL.x-1);x1=Math.max(x1,MAL.x+1);y0=Math.min(y0,MAL.y-1.1)}if(S.pit>0)x0=Math.min(x0,MX-.6);if(PLE.on)y0=Math.min(y0,PLE.y-.2);return[Math.max(L,x0),Math.max(-V.top-1.2,y0),Math.min(R,x1),y1]};
// the plain shapes of their shades: him standing, sitting or on his knees, his mallet, the post, the hen
const SHM=SP([-.36,.02,-.4,-.3,-.36,-.62,-.34,-.95,-.14,-1.2,.12,-1.18,.36,-.98,.3,-.7,.38,-.35,.34,.02,.0,.05]),SHS=SP([-.36,.02,-.38,-.4,-.3,-.8,-.08,-1.0,.2,-.95,.32,-.7,.34,-.4,.78,-.3,.8,.0,.3,.05]),SHK=SP([-.5,.04,-.5,-.3,-.28,-.56,.1,-.66,.5,-.7,.7,-.46,.56,-.16,.3,.05]),SHB=SP([-.3,-.02,-.3,-.42,-.18,-.56,.02,-.42,.24,-.62,.36,-.52,.3,-.3,.14,-.14,.0,-.02]),SHT=SP([-.24,.3,-.27,0,-.24,-.3,0,-.33,.24,-.3,.27,0,.24,.3,0,.33]);
const shades=()=>{const L=[],m=ME.kl>.5?SHK:ME.ko>.5?SHS:SHM,b=.1+.06*Math.max(ME.ko,ME.kl);if(ME.dig<.7&&!(S.st==='gone'||S.st==='cork'))L.push([m,ME.x,b,SZ,-ME.y-ME.dig*1.1]);if(ME.tool&&ME.tip&&!ME.dig&&!ME.trn){L.push([SHT,ME.x+ME.tip[0]*SZ*ME.face,b,SZ*.95,-ME.y-ME.tip[1]*SZ])}
  if(PO.h>.1){const p=new Path2D();p.rect(-.13,-PO.h,.26,PO.h+.02);L.push([p,0,.11])}const[x,y]=henAt();if(HN.f)L.push([SHB,x,HN.on||HN.fl?.2:.27,.74*1.0,HN.on?PO.h+HN.z:HN.fl?Math.max(0,.25-y):HN.z]);if(MAL)L.push([SHT,MAL.x,.15,SZ*.95,MAL.fly?Math.max(.3,-MAL.y):.3]);return L};
// light that comes up out of the hole
const beams=()=>{const l=litAt(.35);if(l<=.02)return;const w=.2,H=1.5;g.save();g.beginPath();g.rect(-3,-3,6,3.17);g.clip();const q=g.createLinearGradient(0,.15,0,.15-H);q.addColorStop(0,`!rgba(255,196,104,${.16*l})`);q.addColorStop(.4,`!rgba(255,186,98,${.07*l})`);q.addColorStop(1,'!rgba(255,180,90,0)');g.fillStyle=q;for(let i=0;i<6;i++){const a=w*(1.12-.13*i),b=w*(2.9-.4*i);fl0([-a,.15,-b,.15-H,b,.15-H,a,.15])}const r=g.createRadialGradient(0,.12,0,0,.12,1.1);r.addColorStop(0,`!rgba(255,190,100,${.36*l})`);r.addColorStop(1,'!rgba(255,170,80,0)');g.fillStyle=r;g.fillRect(-1.3,-1.1,2.6,1.5);g.restore()},fl0=a=>{g.beginPath();g.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);g.closePath();g.fill()};
/* ---- the bank breaks away where the post has split it, and one looks into the ground: lumps of earth with turf on them, thick, none like the other ---- */
const breakOff=()=>{CHK.length=0;const src=KEEP['land_'+V.nm+'_4'];if(!src)return;const R=mulb(9),wide=V.nm==='w',x0=src.b[0]-.1,x1=src.b[2]+.1,bot=Math.min(BOX[V.nm][3]+.1,SH/u-V.top+S.up+.3),T0=.12,XS=[0];
  for(let x=0;x<x1;)XS.push(x+=.62+R()*(wide?1.15:.75));for(let x=0;x>x0;)XS.unshift(x-=.62+R()*(wide?1.15:.75));
  // a crack from above to below, leaning and crooked; the same line for both its neighbours
  const C=XS.map(x=>{const L=[],s=x?(R()-.5)*.5:.06,a=R()*6,n=12;for(let i=0;i<=n;i++){const t=i/n;L.push([x+s*(t-.3)+(i?.075*Math.sin(a+i*1.3)+(R()-.5)*.15:0),T0+(bot-T0)*t])}return L}),
    at_=(L,y)=>{const n=L.length-1,f=clamp((y-L[0][1])/(L[n][1]-L[0][1])*n,0,n),i=Math.min(n-1,f|0);return[lerp(L[i][0],L[i+1][0],f-i),lerp(L[i][1],L[i+1][1],f-i)]};
  for(let i=0;i+1<XS.length;i++){const A=C[i],B=C[i+1],m=(XS[i]+XS[i+1])/2,cuts=[T0],nC=R()<.35?1:2;for(let k=1;k<=nC;k++)cuts.push(lerp(T0+.55,bot,(k-.4+R()*.4)/(nC+.35)));cuts.push(bot);
    // the lines across: they climb or fall, and bulge
    const H=cuts.map((y,k)=>{if(!k||k===cuts.length-1)return[at_(A,y),at_(B,y)];const a=at_(A,y+(R()-.5)*.36),b=at_(B,y+(R()-.5)*.36),o=[a];for(let j=1;j<5;j++)o.push([lerp(a[0],b[0],j/5),lerp(a[1],b[1],j/5)+(R()-.5)*.16]);o.push(b);return o});
    for(let k=0;k+1<H.length;k++){const u0=H[k],l0=H[k+1],side=(L,ya,yb)=>L.filter(p=>p[1]>ya+.05&&p[1]<yb-.05),a0=u0[0],b0=u0[u0.length-1],a1=l0[0],b1=l0[l0.length-1],P=[...u0,...side(B,b0[1],b1[1]),...l0.slice().reverse(),...side(A,a0[1],a1[1]).reverse()],xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),bb=[Math.min(...xs)-.12,Math.min(...ys)-.16,Math.max(...xs)+.12,Math.max(...ys)+.12],cx=(bb[0]+bb[2])/2,cy=(bb[1]+bb[3])/2,d=Math.abs(m);
      // no lump has a sharp corner; behind it one sees how thick it is
      const p=SP(P.flat(),.55),c=onto('chk',...bb,()=>{const q=new Path2D();q.addPath(p,new DOMMatrix([1,0,0,1,m<0?.075:-.075,-.085]));g.lineJoin='round';fl(q,'#4a2c1f');stk(q,1);const e=new Path2D();e.addPath(p,new DOMMatrix([1,0,0,1,m<0?.04:-.04,-.045]));fl(e,'#6d4129');g.save();g.clip(p);g.drawImage(src,src.b[0],src.b[1],src.b[2]-src.b[0],src.b[3]-src.b[1]);g.restore();stk(p,1)}),im=document.createElement('canvas');im.width=c.w;im.height=c.h;im.getContext('2d').drawImage(c.c,0,0,c.w,c.h,0,0,c.w,c.h);
      CHK.push({im,x0:c.x0,y0:c.y0,w:c.w/c.k,h:c.h/c.k,cx,cy,x:0,y:0,a:0,vx:(m<0?-1:1)*(.1+.35*R()),vy:0,va:(m<0?1:-1)*(.25+.9*R())*(k?1:1.5),t:-d*(wide?.07:.13)-(cuts.length-2-k)*.07-.04-.05*R()})}}},
  chunks=()=>{for(const q of CHK){if(q.y>8)continue;g.save();g.translate(q.cx+q.x,q.cy+q.y);g.rotate(q.a);const s=1+Math.min(.12,.05*q.y);g.scale(s,s);g.drawImage(q.im,q.x0-q.cx,q.y0-q.cy,q.w,q.h);g.restore()}};
/* ---- the hole, cut open ---- */
const HOLE=SP([...SHG.L.flat(),...SHG.R.slice().reverse().flat(),...SHG.T.flat()],.7),PLUG=[[SHG.PL,-1],[SHG.PR,1]].map(([Q,s])=>{const p=SO(Q.flat()),n=Q[Q.length-1];p.lineTo(s*1.0,n[1]);p.lineTo(s*1.0,.02);p.lineTo(Q[0][0],.02);p.closePath();return[p,SO(Q.slice(0,-1).flat())]});
// whatever is in there has the light of its depth: dusk at the mouth, dark further down, and warm where the lamp gets to
const tintU=L=>{const d=L.c.x,{w,h,y0,k}=L;d.save();d.setTransform(1,0,0,1,0,0);const G=d.createLinearGradient(0,0,0,h);for(let i=0;i<=10;i++){const y=y0+h/k*i/10,m=clamp((y-.1)/1.1,0,1),a=litAt(y);G.addColorStop(i/10,'!'+mix(mix('#c2a49b',S.lI>.05?'#4a3833':'#8a6f66',ease(m)),'#ffdcab',Math.min(1,a*.95)))}d.globalCompositeOperation='source-atop';d.globalCompositeOperation='multiply';const T=pool('tint',w,h),x=T.x;x.save();x.setTransform(1,0,0,1,0,0);x.beginPath();x.rect(0,0,w,h);x.clip();x.globalCompositeOperation='copy';x.fillStyle=G;x.fillRect(0,0,w,h);x.globalCompositeOperation='destination-in';x.drawImage(L.c,0,0,w,h,0,0,w,h);x.restore();d.drawImage(T,0,0,w,h,0,0,w,h);d.restore();return L};
const underA=()=>{const e='earth_'+V.nm;if(!S.brk||!keep(e))return;const bot=SH/u-V.top+V.deep+.1;g.save();lay(e);lay('shaft_d');
  if(S.lI>.02&&S.lF<bot+1&&ready('shaft_l')){const L=onto('shl',-1.2,.05,1.2,Math.min(7.4,bot),()=>{lay('shaft_l');g.globalCompositeOperation='destination-in';const G=g.createLinearGradient(0,.05,0,7.4);for(let i=0;i<=14;i++)G.addColorStop(i/14,`!rgba(0,0,0,${Math.min(1,litAt(.05+7.35*i/14)).toFixed(3)})`);g.fillStyle=G;g.fillRect(-1.3,0,2.6,8)});put(L)}
  g.save();g.clip(HOLE);
  if(FP.on){const f=fpAt(FP.t);if(f.y<bot+.2)put(tintU(onto('fpo',-.75,Math.max(.1,f.y-.3),.75,Math.max(.4,Math.min(bot,f.y+2.3)),()=>{g.translate(f.x,f.y+.95);g.rotate(f.l);g.translate(0,-.95);putOwn(fpC())})))}
  if(PLE.on&&PLE.y<bot)put(tintU(onto('plo',-.6,Math.max(.12,PLE.y-.2),.6,bot,()=>{const y=Math.max(PLE.y,.17);g.translate(0,y+.9);g.rotate(PLE.l);g.translate(0,PLE.y-y-.9);putOwn(poleC())})));
  if((AP.st===3||AP.st===5)&&AP.y<bot)putBit(bit(AP.st===3?'ap':'co',.22,()=>(AP.st===3?appleV:coreV)(0,0,.125)),AP.x,AP.y,AP.a);
  if((S.st==='cork'||S.st==='gone')&&ME.y-1.6<bot)put(tintU(onto('mau',-.8,.12,.8,Math.min(bot,Math.max(1.6,ME.y+.8)),manF)));
  if(CAP.on===3&&CAP.y<bot)put(tintU(onto('cau',-.7,Math.max(.12,CAP.y-.6),.7,Math.min(bot,CAP.y+.5)+.01,capA)));
  g.restore();
  for(const[p,l]of PLUG){g.save();g.clip(p);lay(e);g.restore();stk(l,1)}
  // its glow on the earth round it
  {const a=litAt(2.6)*.16;if(a>.01){g.save();g.globalCompositeOperation='screen';const H=g.createLinearGradient(-1.5,0,1.5,0);[[0,0],[.33,1],[.67,1],[1,0]].forEach(([q,b])=>H.addColorStop(q,`!rgba(255,170,90,${(a*b).toFixed(3)})`));g.fillStyle=H;const n=14,h=1.5/n;for(let i=0;i<n;i++){g.globalAlpha=(i+1)/(n+1);g.fillRect(-1.5,.5+i*h,3,h+.002)}g.globalAlpha=1;g.fillRect(-1.5,2,3,bot);g.restore()}}
  g.restore()};
// the turnips in front: those that are still there, and the hollows of the others
const cropA=()=>{const w=SW/u/2+.6;for(const q of CROP){if(Math.abs(q.x+q.dx-V.cx-S.cx)>w)continue;const k=q.k,pic=(n,r,fn)=>bit(n+k+'_'+q.i,r,()=>tf(0,n==='tp'?.24:-.4,q.s,fn)),B=pic('tr',.75,()=>turnip(k)),T=pic('tp',.42,()=>tops(k)),
    root=()=>putBit(B,q.x+q.dx,q.y+.4+q.dy,q.a||0),leaf=()=>putBit(T,q.x+q.dx*2.2,q.y+.01-.24+q.dy,(q.a||0)+q.dx*4);
  if(q.fall){if(!q.gone){root();leaf()}continue}
  if(q.t>0||q.gone){const M=new DOMMatrix([q.s,0,0,q.s,q.x,q.y]),p=new Path2D(),h=hollow(k,q.gone?1:ease(clamp((q.t-.5)/.3,0,1)));p.addPath(h,M);fl(p,'#38211a');g.save();g.clip(p);g.fillStyle='rgba(124,74,48,.5)';const w=new Path2D();w.addPath(h,M.translate(.03,.045));w.addPath(p);g.fill(w,'evenodd');if(!q.gone){root();leaf()}g.restore();stk(p,.95);
    if(!q.gone){g.save();g.beginPath();g.rect(q.x-1,-1,2,q.y+.98);g.clip();leaf();g.restore()}}
  else{root();leaf()}}};
/* the sun goes over the sky while he fights with a post */
const SUN=[[.24,'#fff1c8'],[.185,'#fffbe6'],[.18,'#fffef4'],[.21,'#fffbe4'],[.33,'#ffe2a0']];
const sunA=()=>{const H=hourL(),i=Math.min(3,S.day|0),f=S.day-i,r=lerp(SUN[i][0],SUN[i+1][0],f),[x,y]=H.sun,c=mix(SUN[i][1],SUN[i+1][1],f);const q=g.createRadialGradient(x,y,r*.6,x,y,r*3.4);q.addColorStop(0,'!'+rgba(c,.6));q.addColorStop(.4,'!'+rgba(c,.22));q.addColorStop(1,rgba(c,0));g.fillStyle=q;g.fillRect(x-r*3.4,y-r*3.4,r*6.8,r*6.8);g.fillStyle='!'+c;g.fill(CIR(x,y,r))};
const CR_=[.018,.024,.03,.037,.045,.056];
const draw=()=>{const d=S.day,i=Math.min(4,d|0),f=d-i,nm=V.nm,ok=has(i);g=cx0;K=u;g.setTransform(dpr,0,0,dpr,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';if(!ok){g.fillStyle='#180e08';g.fillRect(0,0,SW,SH);return}
  // where one stands: the ground line slides up once the ground has opened; when it gets quiet one leans in
  const top=V.top-V.deep*S.pan+S.up;g.save();g.translate(SW/2+S.sx*u,(top+S.sy)*u);g.scale(u,u);g.translate(-V.cx-S.cx,0);if(S.zm!==1){g.translate(-.2,.1);g.scale(S.zm,S.zm);g.translate(.2,-.1)}
  const two=(k,w)=>{const a=lay(k+(w?nm+'_':'')+(i+1));if(f>0)lay(k+(w?nm+'_':'')+(i+2),f);return a};
  two('sky_',1);sunA();two('land_',1);
  underA();two('tree_');if(AP.st<2)putBit(bit('ap',.22,()=>appleV(0,0,.125)),-1.72,-2.62,.05*Math.sin(S.T*1.3)+(AP.st===1?.3*Math.sin(S.T*60):0)+S.sx*3);if(!S.brk)cropA();
  // the two pickets beside the post: when it goes down they are pushed up, and one sees what they had in the ground
  [0,1].forEach(j=>{const y=PO.pk[j],a=y*(j?-.12:.1),x=j?.52:-.5;g.save();g.beginPath();g.rect(j?0:-3,-3,3,3.05);g.clip();g.translate(x,0);g.rotate(a);g.translate(-x,y);if(y<-.02){g.save();const L=own('foot'+j,[x-.2,-.2,x+.2,.55],()=>foot_(x+(j?.0:.01),.08,j?.14:.135,0));g.drawImage(L,L.b[0],L.b[1],L.b[2]-L.b[0],L.b[3]-L.b[1]);g.restore()}two('pick_');g.restore();if(y<-.06){const m=bit('pm'+j,.36,()=>mound(0,.0,.5,0,1));putBit(m,x,.02,0,Math.min(1,-y*3.4))}});
  shade(shades());const b=boxA(),L=onto('act',...b,actors);light(L,{up:litAt(.3)*.95});beams();put(L);chunks();if(S.brk)cropA();
  const small=(n,r,fn,x,y,a,s)=>putBit(bit(n,r,fn),x,y,a,s);if(S.brk)for(const p of PEB)small('c'+p.i,.09,()=>crumb(0,0,CR_[p.i],0,p.i),p.x,p.y-p.z,p.a);
  if(AP.st===2)small('ap',.22,()=>appleV(0,0,.125),AP.x,AP.y,AP.a);if(AP.st>5)small('co',.22,()=>coreV(0,0,.125),AP.x,AP.y,AP.a);
  if(DUS.length){const D=onto('dust',V.cx+S.cx-SW/u/2-.1,-1.1,V.cx+S.cx+SW/u/2+.1,.6,dusDraw);light(D,{dull:1});put(D,.92)}
  for(const q of BITS){if(q.t<0)continue;g.save();g.globalAlpha=clamp((q.T-q.t)/.5,0,1);if(q.k==='c'){if(q.y>.4&&Math.abs(q.x)<.6)g.globalAlpha*=clamp(1.05-.35*(q.y-.4)+litAt(q.y)*.6,.22,1);small('c'+q.i,.09,()=>crumb(0,0,CR_[q.i],0,q.i),q.x,q.y,q.a)}else if(q.k==='h')small('h'+q.i,.13,()=>chip(0,0,[.6,.8,1][q.i],0),q.x,q.y,q.a);else small('f'+q.i,.2,()=>tf(0,0,[.14,.17,.12][q.i],()=>plume_(q.i)),q.x,q.y,q.a);g.restore()}
  if(FLS&&FLS.t>=0){const k=FLS.k,p=FLS.t/.13,s=k>1?2.1:.62+.5*k;burst(0,FLS.y+.02,[[178,.26,.5,.022],[203,.3,.58,.026],[154,.3,.44,.018],[2,.26,.5,.022],[-23,.3,.58,.026],[26,.3,.44,.018]].concat(k>.5?[[228,.34,.62,.024],[-48,.34,.62,.024]]:[]).map(([a,r0,r1,w])=>[a,lerp(r0*s*.7,r1*s,p),r1*s*(1+.25*p),w*(1-p)*s*1.2]),'#fffbe8',.95)}
  g.restore();
  if(S.film>0){g.fillStyle=`rgba(24,14,8,${Math.min(1,S.film)})`;g.fillRect(-1,-1,SW+2,SH+2)}};
// a feather of hers
const plume_=k=>{const b=[.26,-.2,.3][k%3],s=k===1?-1:1,q=t=>b*4*t*(1-t),P=[[-.3,.01],[-.1,-.07],[.14,-.17],[.42,-.2],[.7,-.16],[.92,-.06],[1.02,.01],[.88,.1],[.62,.17],[.5,.08],[.42,.17],[.16,.14],[-.08,.05]].map(([t,v])=>[t-.42,q(clamp(t,0,1))+v*s]).flat(),p=SP(P,.8);
  cel(p,'#efe6d2',{sd:.05,lw:.62});stk(SO([-.5,q(0)+.01*s,-.1,q(.32),.2,q(.62),.4,q(.82)]),.4,'#b5a588')};
