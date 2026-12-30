/* ---- the picture ---- */
warhammer=function(L){mallet(L)};
const inPx=fn=>{const k=K;g.save();g.scale(1/u,1/u);K=1;try{fn()}finally{K=k;g.restore()}};
// a picture painted once with the brush and then only moved: b its box in units
const own=(id,b,fn)=>{const n='bit_'+id;let c=KEEP[n];if(!c){const k=u*dpr;c=KEEP[n]=document.createElement('canvas');c.width=Math.ceil((b[2]-b[0])*k);c.height=Math.ceil((b[3]-b[1])*k);c.b=[b[0],b[1],b[0]+c.width/k,b[1]+c.height/k];const sg=g,sk=K;g=c.getContext('2d');K=u;g.setTransform(k,0,0,k,-b[0]*k,-b[1]*k);try{fn()}finally{g=sg;K=sk}}return c},
  putOwn=c=>g.drawImage(c,c.b[0],c.b[1],c.b[2]-c.b[0],c.b[3]-c.b[1]),LAMP=[1,.863,.67],poleC=l=>l?tone(LAMP,0,()=>own('pole_l',[-.66,-.12,.66,10.95],poleA)):inDay(0,-.4,()=>own('pole_d',[-.66,-.12,.66,7.5],poleA)),fpC=()=>tone(LAMP,0,()=>own('fpost',[-.24,-.12,.26,2.6],()=>{post(0,1.95,1.95,0);stickB()}));
/* ---- him, as he stands, strikes, kneels or flies at this moment ---- */
const upB=r=>(r>0?.2:.11)*Math.sin(Math.abs(r)),ftA=(x,dy,r)=>[x,-dy-upB(r),r],mix3=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k)),
  // his boots in the air: as he pushes off they trail, stretched; up there he hangs with one knee ahead; coming down they feel for the ground
  LEGS=[[ftA(-.25,.1,.66),ftA(.02,.115,.44)],[ftA(-.31,.015,.86),ftA(.25,.03,-.12)],[ftA(-.16,.1,.1),ftA(.24,.1,-.24)]],
  legsAt=l=>[0,1].map(j=>l<0?mix3(LEGS[0][j],LEGS[1][j],l+1):mix3(LEGS[1][j],LEGS[2][j],l)),
  // a point of the ground or the air (units of the picture) as his body has it, when he leans by L
  inB=(wx,wy,ox,oy,L)=>{const x=(wx-ox)/SZ,y=(wy-oy)/SZ+.22,r=L,c=Math.cos(r),n=Math.sin(r);return[x*c+y*n,-x*n+y*c-.14]},KND=.12,
  // on his knees: how far he sits up (hi), where his fist strikes (c) and where it is lifted to (u), how far it swings out on its way (b), where his hands are when he has had a start (s) and when he has sat up (r)
  KP={hi:.42,c:[-.26,.14],u:[.06,-.36],b:.06,h:.4,n:.1,g:[[-.27,.06],[-.25,.16]],s:[[-.44,-.58],[.58,-.5]],r:[[-.32,-.17],[.42,-.17]]};

// how he wedges himself in: g how deep a fist lies on the wall, b the sole; n, f how high his hands are, r, k how far below him the two boots, ra, ka how they are turned
const BRC={L:-.36,x:.1,g:.07,b:.015,n:.42,f:.62,r:.02,k:.26,ra:-1.5,ka:-1.35};
const HKF=[.15,.1],crookC=()=>own('crook',[-.25,-.2,.35,7.4],crookA),manO=()=>{const busy=BL||CH>0||S.st==='great'&&S.t<.68,kl=ME.kl,o={tool:ME.tool?'war':null,q:BL?(BL.hit?0:.9):CH||busy?.9:QR,st:ME.blk>0?'blink':busy?'squint':ME.st,lk:busy?null:ME.lk,hd:ME.hd+(CH?-.05*ME.coil:0),face:ME.face,lamp0:1,nsh:1,ez:1,coil:ME.coil,big:BL&&BL.hit?ME.big:0,mw:ME.mw,mv:ME.mw>0,fr:ME.fr,pace:6,nb:busy?1:0};
  if(ME.tool){o.bp=ME.P.slice();o.bp[6]+=ME.ln*.8}else if(ME.ln)o.lean=ME.ln;if(S.st==='in'&&S.lv===LEV&&ME.kn2>0){o.kn=2.2*ME.kn2;o.lx=.2*ME.kn2}if(ME.cy)o.cp=[.02*ME.cy,ME.cy,.35*ME.cy];if(ME.nc)o.nc=1;if(ME.bu){o.bu=ME.bu;o.bw=.13*Math.sin(S.T*25)}
  if(ME.wr>0){o.hd+=.12*Math.sin(ME.wr*50);o.lean=.05*Math.sin(ME.wr*50)}if(ME.ko>0){o.ko=ME.ko;o.dang=ME.dang;if(ME.dang>.1)o.sw=[.03*Math.sin(S.T*5),.04*Math.sin(S.T*5+1.3)]}
  const up=clamp((-ME.y-.03)/.14,0,1)*(1-kl);if(up>0&&ME.ko<.5&&!(ME.dang>0)){const w=ME.fly?.05*Math.sin(S.T*34):0,B=ME.tool?ME.P:null,[n,f]=legsAt(ME.lg);o.ft=[mix3([-.1-(B?.03:0),0,0],n,up),mix3([.14+(B?.01+B[9]:0),B?B[10]:0,0],f,up)];o.ft[0][1]+=w;o.ft[1][1]-=w;o.ft[0][2]+=w*2;o.ft[1][2]-=w*2}
  if(S.st==='cork'||S.st==='gone'){// his legs kick in the air below him
    const a=S.T*(S.st==='gone'?21:13),q=ME.kick?1:0;o.ft=[ftA(-.13+.07*Math.sin(a)*q,.07+.05*Math.sin(a+1)*q,.25+.55*Math.sin(a)*q),ftA(.13+.08*Math.sin(a+2.2)*q,.08+.05*Math.sin(a+3.4)*q,.1+.55*Math.sin(a+2.2)*q)];if(CRHK.k>0&&(S.st==='cork'||S.t<.22))o.ft[1]=mix3(o.ft[1],[HKF[0],-HKF[1]-.05*(CRHK.pl||0),.16],CRHK.k)}
  if(!ME.tool){const f=ME.fly,w=.05*Math.sin(S.T*31),k=ME.ko;let N=[lerp(-.36,-.41,k),lerp(-.195+.012*Math.sin(S.T*2.3-1),-.085,k)],F=[lerp(.41,.27,k),lerp(-.185+.012*Math.sin(S.T*2.3-.6),-.09,k)];
    if(ME.dang>0){const d=ME.dang;N=[lerp(N[0],-.2,d),lerp(N[1],-.075,d)];F=[lerp(F[0],.2,d),lerp(F[1],-.1,d)]}else if(S.way==='stool'&&k>0){N=[lerp(N[0],.12,k),lerp(N[1],-.24,k)];F=[lerp(F[0],.36,k),lerp(F[1],-.2,k)]}
    // his hands hold on to the rim, as far as his arms reach
    if(S.st==='cork'||S.st==='gone'&&S.t<.18){const q=S.st==='cork'?1-f:1-ease(S.t/.18),d=.05*clamp((ME.y-CKY)/.4,0,1),far=(H,x,m)=>{const a=H[0]-x,b=H[1]+.42,r=Math.hypot(a,b);return r>m?[x+a/r*m,-.42+b/r*m]:H};N=mix3(N,far(inB(-.54+d,-.03,ME.x,.1+ME.y,0),-.24,.8),q);F=mix3(F,far(inB(.56-d,-.045,ME.x,.1+ME.y,0),.24,.57),q)}
    if(kl>0){// on his knees, his hands at the edge of the hole. a: how high his fist is
      const a=ME.ar,n=ME.kn,hi=ME.hi+KP.h*a*n,L=kl*(.5+.13*ME.pk*(1-hi)-KP.hi*hi+.05*ME.dip),oy=.1+KND*SZ;o.lean=L;o.hd=ME.hd+.18*kl*(1-Math.min(1,hi))-KP.n*a*n;o.ft=[mix3(o.ft?o.ft[0]:[-.1,0,0],[-.42,KND-.03,1.5],kl),mix3(o.ft?o.ft[1]:[.14,0,0],[-.24,KND-.02,1.36],kl)];
      const w2=(p,q,k)=>[lerp(p[0],q[0],k),lerp(p[1],q[1],k)],g0=w2(inB(KP.g[1][0],KP.g[1][1],ME.x,oy,L),KP.r[1],hi*(1-n)),f=[lerp(KP.c[0],KP.u[0],a)+KP.b*Math.sin(Math.PI*a),lerp(KP.c[1],KP.u[1],a)],h=inB(f[0],f[1],ME.x,oy,L),g1=w2(inB(KP.g[0][0],KP.g[0][1],ME.x,oy,L),KP.r[0],Math.min(1,hi));
      F=mix3(F,w2(w2(w2(g0,h,n),KP.s[1],ME.of),[.6-.05*Math.max(0,1-(S.T-(ME.tq||-9))*8),-.9],ME.tp),kl);N=mix3(N,w2(w2(g1,KP.s[0],ME.of),[-.31,-.66],ME.ea),kl)}
    if(ME.top>0){const m=ME.top,w=.06*Math.sin(S.T*38);N=mix3(N,[.27,-.6+w],m);F=mix3(F,[.36,-.44-w],m);const z=o.ft||[[-.1,0,0],[.14,0,0]];o.ft=[mix3(z[0],[.2+w,-.24,-.55],m),mix3(z[1],[.34-w,-.2,-.8],m)]/* (his legs hang down beside the post) */}
    if(ME.brc>0){// wedged between the two walls the way a climber does it: the boot behind him flat against the wall at his back, toes down, the one in front against the wall before him, toes up, and a hand on either side
      const b=ME.brc,Y=.1+ME.y,L=BRC.L*b,h=(s,y)=>inB(wallX(s,Y-y)-s*BRC.g,Y-y,ME.x,Y,L),c=(s,y)=>(wallX(s,Y+y)-s*BRC.b-ME.x)/SZ;o.lean=L;N=mix3(N,h(-1,BRC.n),b);F=mix3(F,h(1,BRC.f),b);const z=o.ft||[[-.1,0,0],[.14,0,0]];o.ft=[mix3(z[0],[c(1,BRC.r),-BRC.r/SZ,BRC.ra],b),mix3(z[1],[c(1,BRC.k),-BRC.k/SZ,BRC.ka],b)]}
    if(ME.pose){const p=ME.pose;o.lean=p.lean;N=p.hands[0];F=p.hands[1];if(p.ft)o.ft=p.ft}
    if(f>0&&S.st==='great'){const q=S.T*13;N=[lerp(N[0],-.3+.2*Math.cos(q),f),lerp(N[1],-.72+.24*Math.sin(q),f)];F=[lerp(F[0],.44+.1*Math.cos(q+2.2),f),lerp(F[1],-.6+.26*Math.sin(q+2.2),f)]}
    else if(f>0){const h=S.st==='gone';N=[lerp(N[0],(h?-.3:-.4)+w*.6,f),lerp(N[1],(h?-.92:-.82)+w,f)];F=[lerp(F[0],h?.42:.5,f),lerp(F[1],(h?-.9:-.62)-w,f)]}o.hands=[N,F]}
  return o};
const LMP={},ballPick=k=>{const[deg,,x,y]=keyAt(RK,k),a=(deg-149)*Math.PI/180,e=ease(clamp((k-.13)/.31,0,1)),d=1.41*(1-e);tf(0,0,SCF()*u,()=>tf(x-d*Math.cos(a),y-d*Math.sin(a),lerp(1.265,1,e),()=>pickaxe(lerp(.62,.38,e)),a))};
const manAt=()=>[ME.x+(ME.shk?.007*Math.sin(S.T*190):0),.1+ME.y+ME.dig*1.12+ME.kl*KND*SZ],
  manF=()=>{const[x,y]=manAt();if(ME.lamp>0||ME.smk>0)LMP.m=g.getTransform();g.save();g.translate(x,y);if(ME.rot){const c=.6*SCF()/SZ;g.translate(0,-c);g.rotate(ME.rot);g.translate(0,c)}const q=ME.sq*(ME.ko>.5||ME.kl>.5?.7:1);g.scale(1+q*.55,1-q);
    if(ME.ball>=0)inPx(()=>{const w=S.st==='gal'&&ME.ball<.46;if(w)ballPick(ME.ball);rollFig(0,0,SCF()*u,{k:ME.ball,D:0,X:0,v:0},{face:1,tool:S.st==='gal'&&!w?'pick':null,lamp0:1,nsh:1,nc:S.st==='fall'&&ME.nc})});
    else if(ME.trn){const T=ME.trn,k=clamp(T.t/T.T,0,1),q=T.from*Math.cos(Math.PI*k),m=ease(k),z=T.from>0?m:1-m,hx=lerp(-.52,.52,z),hy=-.84-.05*Math.sin(Math.PI*k),a=lerp(-117,-63,z)*Math.PI/180;const ham=()=>{g.save();g.scale(SZ,SZ);tf(hx-(.66+MLN)*Math.cos(a),hy-(.66+MLN)*Math.sin(a),1,()=>mallet(.66),a);g.restore()};
      ham();inPx(()=>drawBack(0,0,SZ*u,{q,tool:'none',free:1,L:[-.12+hx*.2,-.5],R:[.12+hx*.2,-.5]}));g.save();g.beginPath();g.rect(-3,-4,6,4-.6*SZ);g.clip();ham();g.restore()}
    else{const o=manO();if(ME.lamp>0||ME.smk>0){const M0=LMP.m;o.lm=(m,x,y)=>{const I=M0.inverse().multiply(m);LMP.x=I.a*x+I.c*y+I.e;LMP.y=I.b*x+I.d*y+I.f;LMP.a=Math.atan2(I.b,I.a)}}if(S.st==='fall'||S.st==='gal'){o.lm=(m,x,y)=>{TT.lm=[m,x,y]}}inPx(()=>drawDwarf(0,0,SCF()*u,o));ME.tip=o.tip}g.restore()},
  man=()=>{const inG=S.st==='cork'||S.st==='gone';g.save();if(ME.dig>0||inG){g.beginPath();g.rect(-20,-20,40,inG?20.17:20.15);if(inG&&ME.fly<1){const h=.07+.13*(1-ME.fly);g.rect(-20,.1,19.64,h);g.rect(.36,.1,20,h)}g.clip()}manF();g.restore();if(ME.dig>.02)mound(ME.x,.115,1.25*Math.min(1,.5+ME.dig),0)};
const henA=()=>{const[x,y]=henAt();hen(x,y,.74,{f:HN.f,neck:HN.nk,tilt:HN.tl,wing:HN.air?0:HN.wg,fly:HN.air?HN.fly:undefined,legs:HN.lg,beak:HN.bk,eye:HN.eye>.4?'wide':0,up:0})};
// the mallet by itself: x, y the middle of its head, a the way from the handle's end to the head
const malA=()=>{if(!MAL)return;const a=MAL.set===undefined?MAL.a:lerp(MAL.a+Math.round((RA-MAL.a)/TAU)*TAU,RA+.13*Math.exp(-MAL.set*4)*Math.sin(MAL.set*9),ease(clamp(MAL.set*3,0,1)));tf(MAL.x,MAL.y,SZ,()=>{g.rotate(a);g.translate(-.6-MLN,0);mallet(.6)})};
const postA=()=>{if(PO.h<.05)return;mound(0,.13,PO.m,1);post(0,.08,PO.h,PO.lean);mound(0,.13,PO.m,0,1)},
  // what comes out of the hole, as far as it is above the ground
  poleUp=()=>{if(!PLE.on||PLE.y>.17)return;g.save();g.beginPath();g.rect(-3,-9,6,9.17);g.clip();g.translate(0,.17);g.rotate(PLE.l);g.translate(0,PLE.y-.17);putOwn(poleC());g.restore()},
  // the rope at the end of it. y1: how far down one sees
  // where he was driven in, a hole stays
  pitA=()=>{if(S.pit<.2||ME.dig>.05&&Math.abs(ME.x-MX)<.2)return;const k=Math.min(1,.45+.6*S.pit);cel(EL(MX,.14,.43*k,.105*k),'#8d5938',{sd:.03,lw:.95});fl(ELL(MX,.135,.34*k,.07*k),'!#1a0f0b');stk(ELL(MX,.135,.34*k,.07*k),.85);[[-.44,.13,.032],[.4,.17,.036],[.3,.2,.022],[-.2,.225,.028]].forEach(([a,c,r])=>cel(EL(MX+a*k,c,r*1.3,r),'#a06a45',{sd:.01,lw:.65}))},
  capA=()=>{g.save();g.translate(CAP.x-.04,.17+CAP.y);if(CAP.on===4){g.translate(0,-.25);g.rotate(CAP.a);g.translate(0,.25)}g.scale(SZ*.97,SZ*.97*(1-.25*(CAP.s||0)));g.translate(-.03,.03);g.rotate(-.03);K=u*SZ;inPx2(()=>dwarfHat({lamp0:1},0,.1,0));K=u;g.restore()},inPx2=fn=>{const k=K;K=k;fn();K=k};
// (each of them in the light of the place where he is)
const actors=()=>{const[hx,hy]=henAt(),hen_=()=>inDay(hx,hy-.35,henA),mal=()=>inDay(MAL.x,MAL.y,malA),hb=HN.on||HN.fl&&HN.fl.top||S.st==='bonk';inDay(MX,.14,pitA);inDay(0,-PO.h*.5,postA);if(MAL&&!MAL.fly)mal();if(hb)hen_();poleUp();if(!SQZ()&&S.st!=='gone')inDay(ME.x,ME.y-.6,man);if(!hb)hen_();if(MAL&&MAL.fly)mal()};
// how much of the picture they need at this moment
const boxA=()=>{const[hx,hy]=henAt(),w=SW/u/2+.1,L=V.cx+S.cx-w,R=V.cx+S.cx+w;let x0=Math.min(ME.x-1.9,hx-.65,-.5),x1=Math.max(ME.x+1.6,hx+.65,.55),y0=Math.min(ME.y-2.35,-PO.h-.3,hy-.95),y1=HN.peer>.2||S.brk?1.05:.5;if(MAL){x0=Math.min(x0,MAL.x-1);x1=Math.max(x1,MAL.x+1);y0=Math.min(y0,MAL.y-1.1)}if(S.pit>0)x0=Math.min(x0,MX-.6);if(PLE.on)y0=Math.min(y0,PLE.y-.2);return[Math.max(L,x0),Math.max(-V.top-1.2,y0),Math.min(R,x1),y1]};
// the plain shapes of their shades: him standing, sitting or on his knees, his mallet, the post, the hen
const SHM=SP([-.36,.02,-.4,-.3,-.36,-.62,-.34,-.95,-.14,-1.2,.12,-1.18,.36,-.98,.3,-.7,.38,-.35,.34,.02,.0,.05]),SHS=SP([-.36,.02,-.38,-.4,-.3,-.8,-.08,-1.0,.2,-.95,.32,-.7,.34,-.4,.78,-.3,.8,.0,.3,.05]),SHK=SP([-.5,.04,-.5,-.3,-.28,-.56,.1,-.66,.5,-.7,.7,-.46,.56,-.16,.3,.05]),SHB=SP([-.3,-.02,-.3,-.42,-.18,-.56,.02,-.42,.24,-.62,.36,-.52,.3,-.3,.14,-.14,.0,-.02]),SHT=SP([-.24,.3,-.27,0,-.24,-.3,0,-.33,.24,-.3,.27,0,.24,.3,0,.33]);
const shades=()=>{const L=[],m=ME.kl>.5?SHK:ME.ko>.5?SHS:SHM,b=.1+.06*Math.max(ME.ko,ME.kl);if(ME.dig<.7&&!(S.st==='gone'||S.st==='cork'))L.push([m,ME.x,b,SZ,-ME.y-ME.dig*1.1]);if(ME.tool&&ME.tip&&!ME.dig&&!ME.trn){L.push([SHT,ME.x+ME.tip[0]*SZ*ME.face,b,SZ*.95,-ME.y-ME.tip[1]*SZ])}
  if(PO.h>.1){const p=new Path2D();p.rect(-.13,-PO.h,.26,PO.h+.02);L.push([p,0,.11])}const[x,y]=henAt();if(HN.f)L.push([SHB,x,HN.on||HN.fl?.2:.27,.74*1.0,HN.on?PO.h+HN.z:HN.fl?Math.max(0,.25-y):HN.z]);if(MAL)L.push([SHT,MAL.x,.15,SZ*.95,MAL.fly?Math.max(.3,-MAL.y):.3]);return L};
// light that comes up out of the hole
const beams=()=>{const l=litAt(.35);if(l<=.02)return;const w=.2,H=1.5;g.save();g.beginPath();g.rect(-3,-3,6,3.17);g.clip();const q=g.createLinearGradient(0,.15,0,.15-H);q.addColorStop(0,`!rgba(255,196,104,${.16*l})`);q.addColorStop(.4,`!rgba(255,186,98,${.07*l})`);q.addColorStop(1,'!rgba(255,180,90,0)');g.fillStyle=q;for(let i=0;i<6;i++){const a=w*(1.12-.13*i),b=w*(2.9-.4*i);fl0([-a,.15,-b,.15-H,b,.15-H,a,.15])}const r=g.createRadialGradient(0,.12,0,0,.12,1.1);r.addColorStop(0,`!rgba(255,190,100,${.36*l})`);r.addColorStop(1,'!rgba(255,170,80,0)');g.fillStyle=r;g.fillRect(-1.3,-1.1,2.6,1.5);g.restore()},fl0=a=>{g.beginPath();g.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);g.closePath();g.fill()};
/* ---- the hole, cut open ---- */
const HOLE=SP([...SHG.L.flat(),...SHG.R.slice().reverse().flat(),...SHG.T.flat()],.7),PLUG=[[SHG.PL,-1],[SHG.PR,1]].map(([Q,s])=>{const p=SO(Q.flat()),n=Q[Q.length-1];p.lineTo(s*1.0,n[1]);p.lineTo(s*1.0,.02);p.lineTo(Q[0][0],.02);p.closePath();return[p,SO(Q.slice(0,-1).flat())]});
// whatever is in there has the light of its depth: dusk at the mouth, dark further down, and warm where the lamp gets to. It is painted as if a lamp stood beside it, and then it gets a veil that is thicker the deeper it is
const hole_=L=>{const st=[],y1=L.y0+L.h/L.k;for(let i=0;i<=10;i++){const y=lerp(L.y0,y1,i/10);st.push([y,lerp(.2,S.lI>.05?.72:.45,ease(clamp((y-.1)/1.1,0,1)))*(1-Math.min(1,litAt(y)*.95))])}return veil(L,st)},
  // him too, but he stays easier to see
  dimU=L=>{const st=[],y1=L.y0+L.h/L.k;for(let i=0;i<=10;i++){const y=lerp(L.y0,y1,i/10);st.push([y,(S.lI>.05?.22:.52)*ease(clamp((y-.05)/1.5,0,1))*(1-Math.min(1,litAt(y)*.8))])}return veil(L,st)},
  // through the neck of the hole he goes only squeezed: every slice of him is as wide as there is room for it
  // (it begins behind the ring of earth, so above the ground he keeps his shape; hands and sleeves just move closer; the share of his width that gets through is NCK)
  SQZ=()=>S.st==='cork'||S.st==='gone'&&ME.y<2.2,NCK=.42,ROOM=y=>y<.03?1:y<.2?lerp(1,NCK,ease((y-.03)/.17)):y<.42?NCK:y<.98?lerp(NCK,1,ease((y-.42)/.56)):1,
  squeeze=()=>{const top=V.top-V.deep*S.pan+S.up,y0=Math.max(-top-.1,ME.y-1.85),y1=Math.min(ME.y+.85,SH/u-top+.1);if(y1-y0<.05)return;/* (he is out of the picture) */const L=edge_(dimU(inDay(ME.x,Math.min(-.5,ME.y-.6),()=>onto('sqz',-1.05,y0,1.05,y1,manF))),{on:1,deep:1,up:litAt(Math.max(.3,ME.y-.3))*.7,uy:Math.max(.3,ME.y+.1)}),k=L.k,M=g.getTransform(),z=M.a/k,X0=M.e,Y0=M.f+L.y0*M.d,c=-L.x0*k,core=.32*k;
    // what is still up there of his head is inside the cap that lies on the hole
    g.save();if(CAP.on===2){g.beginPath();g.rect(-3,-.05,6,99);g.rect(-3,-3,2.58,2.95);g.rect(.44,-3,2.56,2.95);g.clip()}g.setTransform(1,0,0,1,0,0);const row=(r,n)=>{const Y=L.y0+(r+n/2)/k,s=ROOM(Y),dy=Y0+r*z,dh=n*z+(n<9?.5:0);if(s>.998)g.drawImage(L.c,0,r,L.w,n,X0-c*z,dy,L.w*z,dh);
      else if(Y>.2)g.drawImage(L.c,0,r,L.w,n,X0-c*s*z,dy,L.w*s*z,dh);
      else{const h=core*s*z;g.drawImage(L.c,c-core,r,2*core,n,X0-h,dy,2*h,dh);g.drawImage(L.c,0,r,c-core,n,X0-h-(c-core)*z,dy,(c-core)*z,dh);g.drawImage(L.c,c+core,r,L.w-c-core,n,X0+h,dy,(L.w-c-core)*z,dh)}};
    // (slices of two or three rows where he gets narrower, one piece where he doesn't)
    for(let r=0;r<L.h;){const s=ROOM(L.y0+(r+.5)/k);let n=1;if(s>.998||s===NCK)while(r+n<L.h&&ROOM(L.y0+(r+n+.5)/k)===s)n++;else n=Math.min(L.h-r,L.y0+r/k<.2?2:3);row(r,n);r+=n}g.restore()};
// a part of a kept picture
const layR=(n,x0,y0,x1,y1)=>{const c=keep(n);if(!c)return;const k=c.width/(c.b[2]-c.b[0]);x0=Math.max(x0,c.b[0]);y0=Math.max(y0,c.b[1]);x1=Math.min(x1,c.b[2]);y1=Math.min(y1,c.b[3]);if(x1>x0&&y1>y0)g.drawImage(c,(x0-c.b[0])*k,(y0-c.b[1])*k,(x1-x0)*k,(y1-y0)*k,x0,y0,x1-x0,y1-y0)},
  // the rock of the hole as the lamp shows it, only as far up as its light gets: painted anew when that changes, and laid on as strongly as it shines
  shaftL=()=>{const f=Math.round(S.lF*12)/12;let c=KEEP.bit_shl;if(!c||c.f!==f){const a=keep('shaft_l');if(!a)return null;if(!c){c=KEEP.bit_shl=document.createElement('canvas');c.width=a.width;c.height=a.height;c.b=a.b}c.f=f;const x=c.getContext('2d'),h=c.height,G=x.createLinearGradient(0,0,0,h);x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='copy';x.drawImage(a,0,0);x.globalCompositeOperation='destination-in';for(let i=0;i<=14;i++)G.addColorStop(i/14,`!rgba(0,0,0,${ease(clamp((lerp(a.b[1],a.b[3],i/14)-f+.9)/2.6,0,1)).toFixed(3)})`);x.fillStyle=G;x.fillRect(0,0,c.width,h)}return c},
  // its glow on the earth round it
  holeG=()=>own('glo',[-1.5,.45,1.5,7.4],()=>{const H=g.createLinearGradient(-1.5,0,1.5,0);[[0,0],[.33,1],[.67,1],[1,0]].forEach(([q,b])=>H.addColorStop(q,`!rgba(255,170,90,${b})`));g.fillStyle=H;g.fillRect(-1.5,.4,3,8);g.globalCompositeOperation='destination-in';const V_=g.createLinearGradient(0,.5,0,2);V_.addColorStop(0,'!rgba(0,0,0,0)');V_.addColorStop(1,'#000');g.fillStyle=V_;g.fillRect(-1.5,.4,3,8);g.globalCompositeOperation='destination-out';g.fillStyle='#000';g.fill(HOLE)}),
  PLB=PLUG.map(([p,l],i)=>{const Q=i?SHG.PR:SHG.PL,X=Q.map(q=>q[0]).concat(i?1:-1),Y=Q.map(q=>q[1]).concat(.02);return[Math.min(...X)-.03,Math.min(...Y)-.03,Math.max(...X)+.03,Math.max(...Y)+.03]});
// bg: the earth and the dark rock are in the picture already
const underA=bg=>{const e='earth_'+V.nm;if(!S.brk||!keep(e))return;const bot=SH/u-V.top+V.deep+.1;g.save();if(!bg){lay(e);lay('shaft_d')}
  if(S.lI>.02&&S.lF<bot+1){const c=shaftL();if(c){g.save();g.globalAlpha=Math.min(1,S.lI);g.drawImage(c,c.b[0],c.b[1],c.b[2]-c.b[0],c.b[3]-c.b[1]);g.restore()}}
  g.save();g.clip(HOLE);
  if(FP.on){const f=fpAt(FP.t);if(f.y<bot+.2)put(hole_(onto('fpo',-.75,Math.max(.1,f.y-.3),.75,Math.max(.4,Math.min(bot,f.y+2.75)),()=>{g.translate(f.x,f.y+.95);g.rotate(f.l);g.translate(0,-.95);putOwn(fpC())})))}
  // the cap has gone from the hole: the evening falls in
  if(S.tp>.02&&S.st==='gone'){const G=g.createLinearGradient(0,.1,0,4.4);[[0,.2],[.25,.15],[.6,.07],[1,0]].forEach(([p,v])=>G.addColorStop(p,`!rgba(255,196,142,${v*S.tp})`));g.save();g.clip(HOLE);g.globalCompositeOperation='screen';g.fillStyle=G;for(const m of[1,.78,.56,.34]){g.beginPath();g.moveTo(-.24*m,0);g.lineTo(.27*m,0);g.lineTo(.56*m,4.5);g.lineTo(-.46*m,4.5);g.closePath();g.fill()}g.restore()}
  if(PLE.on&&PLE.y<bot)put(hole_(onto('plo',-.72,Math.max(.12,PLE.y-.2),.72,bot,()=>{const y=Math.max(PLE.y,.17);g.translate(0,y+.9);g.rotate(PLE.l);g.translate(0,PLE.y-y-.9);putOwn(poleC(1))})));
  if((AP.st===3||AP.st===5)&&AP.y<bot)putBit(AP.st===3?bit('ap',.22,()=>appleV(0,0,.125)):bit('co',.3,()=>coreV(0,0,.16)),AP.x,AP.y,AP.a);
  if(CAP.on>2&&CAP.y<bot+.6)put(hole_(tone(LAMP,0,()=>onto('cau',-.8,Math.max(.12,CAP.y-.75),.8,Math.max(CAP.y-.5,Math.min(bot,CAP.y+.65))+.01,capA))));
  g.restore();
  PLUG.forEach(([p,l],i)=>{g.save();g.clip(p);layR(e,...PLB[i]);g.restore();g.save();g.clip(HOLE);stk(l,1);g.restore()});
  {const a=litAt(2.6)*.16;if(a>.01){g.save();g.globalCompositeOperation='screen';g.globalAlpha=a;putOwn(holeG());g.restore()}}
  g.restore()};
/* As long as the hour stands still, everything that stands still with it is ONE kept picture: sky, sun, land, tree and the opened ground. It is put together when the hour has come or the ground has opened */
const still_=()=>{const h=S.day|0,b=S.brk&&GAP.on!==1?1:0;if(S.day>h||GAP.on===1||b&&!(keep('earth_'+V.nm)&&keep('shaft_d'))||!has(h))return null;const id=V.nm+h+b;let c=KEEP.bit_bg;if(c&&c.id===id)return c;const w=SW/u/2+.75,B=BOX['sky_'+V.nm],D=b?BOX['earth_'+V.nm]:BOX[V.nm],k=u*dpr,x0=Math.max(B[0],V.cx-w),x1=Math.min(B[2],V.cx+w),y0=Math.max(B[1],-V.top-1.8),y1=Math.min(D[3],SH/u-V.top+(b?V.deep:0)+.5),W=Math.ceil((x1-x0)*k),H=Math.ceil((y1-y0)*k);
  if(!c)c=KEEP.bit_bg=document.createElement('canvas');if(c.width!==W||c.height!==H){c.width=W;c.height=H}c.id=id;c.b=[x0,y0,x0+W/k,y0+H/k];const sg=g,sk=K;g=c.getContext('2d');K=u;try{g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='!#180e08';g.fillRect(0,0,W,H);g.setTransform(k,0,0,k,-x0*k,-y0*k);lay('sky_'+V.nm+'_'+(h+1));sunA();lay('land_'+V.nm+'_'+(h+1));if(b){lay('earth_'+V.nm);lay('shaft_d')}lay('tree_'+(h+1))}finally{g=sg;K=sk}return c};
// the turnips in front: those that are still there, and the hollows of the others
const cropA=way=>{const w=SW/u/2+.6;for(const q of CROP){if(Math.abs(q.x+q.dx-V.cx-S.cx)>w)continue;const k=q.k,pic=(n,r,fn)=>bit(n+k+'_'+q.i,r,()=>tf(0,n==='tp'?.24:-.4,q.s,fn)),B=pic('tr',.75,()=>turnip(k)),T=pic('tp',.42,()=>tops(k)),
    root=()=>putBit(B,q.x+q.dx,q.y+.4+q.dy,q.a||0),leaf=()=>putBit(T,q.x+q.dx*2.2,q.y+.01-.24+q.dy,(q.a||0)+q.dx*4);
  if(way?!q.gone:q.fall){if(!way&&!q.gone){root();leaf()}continue}
  if(q.t>0||q.gone){const n=q.gone?1:ease(clamp(q.t/.5,0,1)),x1=q.x*.3,p0=sampleSO([x1,4.3,lerp(x1,q.x,.32)+.07*Math.sin(q.x*5),3.25,lerp(x1,q.x,.72)-.06*Math.sin(q.x*9),2.4,q.x+.02,q.y+.42*q.s],1),m=p0.length/2,e=Math.max(2,Math.round(m*n)),A=[],B=[];for(let i=0;i<e;i++){const a=Math.max(0,i-1),b=Math.min(m-1,i+1),dx=p0[b*2]-p0[a*2],dy=p0[b*2+1]-p0[a*2+1],l=Math.hypot(dx,dy)||1,r=.074+.016*Math.sin(i*1.7+q.i)+.01*Math.sin(i*4.1),X=p0[i*2],Y=p0[i*2+1];A.push([X-dy/l*r,Y+dx/l*r]);B.unshift([X+dy/l*r,Y-dx/l*r])}const wy=SP(A.concat(B).flat(),.9);const M=new DOMMatrix([q.s,0,0,q.s,q.x,q.y]),p=new Path2D(),h=hollow(k,q.gone?1:ease(clamp((q.t-.5)/.3,0,1)));p.addPath(h,M);g.lineJoin='round';g.lineWidth=2*OLW*.95/K;g.strokeStyle=OUT;g.stroke(wy);g.stroke(p);fl(wy,'#38211a');fl(p,'#38211a');g.save();g.clip(p);g.fillStyle='rgba(124,74,48,.5)';const w=new Path2D();w.addPath(h,M.translate(.03,.045));w.addPath(p);g.fill(w,'evenodd');if(!q.gone){root();leaf()}g.restore();if(!q.gone&&q.t<.8)stk(p,.95);
    if(!q.gone){g.save();g.beginPath();g.rect(q.x-1,-1,2,q.y+.98);g.clip();leaf();g.restore()}}
  else{root();leaf()}}};
/* the sun goes over the sky while he fights with a post */
const SUN=[[.24,'#fff1c8'],[.185,'#fffbe6'],[.18,'#fffef4'],[.21,'#fffbe4'],[.33,'#ffe2a0']];
const sunA=()=>{const H=hourL(),i=Math.min(3,S.day|0),f=S.day-i,r=lerp(SUN[i][0],SUN[i+1][0],f),[x,y]=H.sun,c=mix(SUN[i][1],SUN[i+1][1],f);const q=g.createRadialGradient(x,y,r*.6,x,y,r*3.4);q.addColorStop(0,'!'+rgba(c,.6));q.addColorStop(.4,'!'+rgba(c,.22));q.addColorStop(1,rgba(c,0));g.fillStyle=q;g.fillRect(x-r*3.4,y-r*3.4,r*6.8,r*6.8);g.fillStyle='!'+c;g.fill(CIR(x,y,r))};
const CR_=[.018,.024,.03,.037,.045,.056];
const draw=()=>{if(S.st==='fall')return fallDraw();if(S.st==='gal')return galDraw();const d=S.day,i=Math.min(4,d|0),f=d-i,nm=V.nm,ok=has(i);g=cx0;K=u;g.setTransform(dpr,0,0,dpr,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';if(!ok){g.fillStyle='#180e08';g.fillRect(0,0,SW,SH);return}
  // where one stands: the ground line slides up once the ground has opened; when it gets quiet one leans in
  const top=V.top-V.deep*S.pan+S.up;g.save();g.translate(SW/2+S.sx*u,(top+S.sy)*u);g.scale(u,u);{const B=BOX[nm],w=SW/u/2/Math.min(1,S.zm)+Math.abs(S.sx),c=V.cx+S.cx;g.translate(-(B[2]-B[0]>2*w?clamp(c,B[0]+w,B[2]-w):c),0)}if(S.zm!==1){g.translate(-.2,.1);g.scale(S.zm,S.zm);g.translate(.2,-.1)}
  const two=(k,w)=>{const a=lay(k+(w?nm+'_':'')+(i+1));if(f>0)lay(k+(w?nm+'_':'')+(i+2),f);return a};
  const bg=still_();if(bg)putOwn(bg);else{two('sky_',1);sunA();two('land_',1)}
  // while the ground opens the picture already slides down, deeper than the garden's own earth reaches
  if(GAP.on===1&&SH/u-top>BOX[nm][3]-.1&&keep('earth_'+nm)){g.save();g.beginPath();g.rect(-9,BOX[nm][3]-.06,18,5);g.clip();lay('earth_'+nm);g.restore()}
  if(GAP.on===1){cropA(1);crackA(clamp(.55+GAP.t/.05*.45,0,1));if(GAP.r>0){g.save();g.clip(gapP());underA();g.restore();rimA()}}else underA(bg);
  if(!bg)two('tree_');if(AP.st<2){const w=.05*Math.sin(S.T*1.3)+(AP.st===1?.3*Math.sin(S.T*60):0)+S.sx*3+(AP.w||0);putBit(bit('ap',.22,()=>appleV(0,0,.125)),-1.72-.17*Math.sin(w),-2.79+.17*Math.cos(w),w)}if(!S.brk)cropA();
  // the two pickets beside the post: when it goes down they are pushed up, and one sees what they had in the ground
  [0,1].forEach(j=>{const y=PO.pk[j],a=y*(j?-.12:.1),x=j?.52:-.5;g.save();g.beginPath();g.rect(j?0:-3,-3,3,3.05);g.clip();g.translate(x,0);g.rotate(a);g.translate(-x,y);if(y<-.02){g.save();const L=own('foot'+j,[x-.2,-.2,x+.2,.55],()=>foot_(x+(j?.0:.01),.08,j?.14:.135,0));g.drawImage(L,L.b[0],L.b[1],L.b[2]-L.b[0],L.b[3]-L.b[1]);g.restore()}two('pick_');g.restore();if(y<-.06){const m=bit('pm'+j,.36,()=>mound(0,.0,.5,0,1));putBit(m,x,.02,0,Math.min(1,-y*3.4))}});
  const small=(n,r,fn,x,y,a,s)=>putBit(bit(n,r,fn),x,y,a,s),
    bitsA=w=>{for(const q of BITS){if(q.t<0||w!==undefined&&!q.on===!w)continue;g.save();g.globalAlpha=clamp((q.T-q.t)/.5,0,1);if(q.k==='c'){if(q.y>.4&&Math.abs(q.x)<.6)g.globalAlpha*=clamp(1.05-.35*(q.y-.4)+litAt(q.y)*.6,.22,1);small('c'+q.i,.09,()=>crumb(0,0,CR_[q.i],0,q.i),q.x,q.y,q.a)}else if(q.k==='h')small('h'+q.i,.13,()=>chip(0,0,[.6,.8,1][q.i],0),q.x,q.y,q.a);else small('f'+q.i,.2,()=>q.i>2?leaf_(q.i):tf(0,0,[.14,.17,.12][q.i],()=>plume_(q.i)),q.x,q.y,q.a);g.restore()}},inH=S.st==='cork'||S.st==='gone',
    dusA=()=>{let B=dusBox(0,-1.1,.6);if(B)put(inDay(0,-.2,()=>onto('dust',...B,()=>dusDraw(0))),.92);if(B=dusBox(1,.1,SH/u-V.top+V.deep+.2))put(inDay(0,.6,()=>onto('dusb',...B,()=>dusDraw(1))),.82)};
  shade(shades());if(!inH)bitsA(0);if(S.brk)for(const p of PEB)small('c'+p.i,.09,()=>crumb(0,0,CR_[p.i],0,p.i),p.x,p.y-p.z,p.a);if(AP.st>5&&AP.y>-.05)small('co',.3,()=>coreV(0,0,.16),AP.x,AP.y-.02,AP.a);
  const b=boxA(),L=onto('act',...b,actors),putA=()=>{put(L);edge_(L,{up:litAt(.3)*.95})};if(inH){bitsA();dusA()}beams();if(S.st==='great'&&S.gr.plug){const p=S.gr.plug,c=lumB('c',3);g.save();g.translate(p.x,p.y);g.rotate(p.a);g.drawImage(c,-c.r,-c.r,2*c.r,2*c.r);g.restore()}if(S.st!=='gone')putA();if(inH){// (the tip of the hook goes behind his foot, the rest of it lies before it)
    const bt=SH/u-V.top+V.deep+.1,hook=w=>{if(!CRHK.on||CRHK.y>bt)return;const x=CRHK.x,y=CRHK.y;put(hole_(onto('cro',x-.3,Math.max(.12,y-.2),x+.4,w?Math.min(bt,y+1):bt,()=>{g.save();g.clip(HOLE);g.translate(x,y);if(w){g.beginPath();g.rect(-.02,-.3,1,1.2);g.clip()}putOwn(crookC());g.restore()})))};hook(0);squeeze();if(CRHK.k>.4)hook(1);if(S.st==='cork'||S.t<.3)putOwn(inDay(0,.1,()=>own('mou',[-.8,-.1,.8,.4],()=>mound(0,.13,1.12,0))))}if(CAP.on===2){const C=inDay(0,-.2,()=>onto('cap',-.75,-.62,.75,.36,capA));put(C);edge_(C)}if(S.st==='gone')putA();if(S.brk){lumps();cropA()}
  // the light of his lamp, for as long as it lasts: on the glass, round it, and a little way down
  if(ME.lamp>.02&&LMP.x!==undefined&&S.st==='look'){const a=ME.lamp,[x,y]=[LMP.x,LMP.y];vGlow(x,y,.62,1,.85*a,'255,214,130');vGlow(x,y,.2,1,a,'255,246,214');g.save();g.globalCompositeOperation='screen';const D=Math.atan2(1.95-y,-.04-x),L=Math.hypot(1.95-y,-.04-x),c=Math.cos(D),n=Math.sin(D),q=g.createLinearGradient(x,y,x+c*L,y+n*L);q.addColorStop(0,`!rgba(255,214,130,${.38*a})`);q.addColorStop(.42,`!rgba(255,206,122,${.2*a})`);q.addColorStop(.72,`!rgba(255,200,112,${.1*a})`);q.addColorStop(1,'!rgba(255,196,104,0)');g.fillStyle=q;/* under the ground it only shines where there is a hole */{const C=new Path2D();C.rect(-9,-9,18,9.1);C.moveTo(wallX(-1,.1),.09);for(let Y=.1;Y<2.2;Y+=.1)C.lineTo(wallX(-1,Y),Y);for(let Y=2.2;Y>.05;Y-=.1)C.lineTo(wallX(1,Y),Y);C.closePath();g.clip(C)}for(const w of[.34,.24,.13])fl0([x-n*.05,y+c*.05,x+c*L-n*w,y+n*L+c*w,x+c*L+n*w,y+n*L-c*w,x+n*.05,y-c*.05]);g.restore()}
  if(ME.smk>.03&&LMP.x!==undefined&&S.st==='look'){const a=ME.smk,n=14,H=.62*Math.min(1,.3+a),L=[],R=[],t=S.T;for(let i=0;i<=n;i++){const q=i/n,X=.07*q*Math.sin(t*2.6-q*6.5)+.03*Math.sin(t*1.7-q*3.5)*q+.05*q*q,w=.013+.045*q*Math.sin(Math.PI*Math.min(1,.25+q*.75));L.push([X-w,-H*q]);R.unshift([X+w,-H*q])}g.save();g.translate(LMP.x+.02,LMP.y-.05);const G=g.createLinearGradient(0,0,0,-H);G.addColorStop(0,`rgba(240,232,220,${(.9*a).toFixed(3)})`);G.addColorStop(.55,`rgba(232,223,210,${(.6*a).toFixed(3)})`);G.addColorStop(1,'rgba(226,216,203,0)');const p=PL(L.concat(R).flat(),1);p.closePath();g.fillStyle=G;g.fill(p);g.restore()}
  if(AP.st===2)small('ap',.22,()=>appleV(0,0,.125),AP.x,AP.y,AP.a);if(AP.st>5&&AP.y<=-.05)small('co',.3,()=>coreV(0,0,.16),AP.x,AP.y-.02,AP.a);
  if(!inH)dusA();
  if(!inH)bitsA(1);
  if(FLS&&FLS.t>=0){const k=FLS.k,p=FLS.t/.13,s=k>1?2.1:.62+.5*k;burst(0,FLS.y+.02,[[178,.26,.5,.022],[203,.3,.58,.026],[154,.3,.44,.018],[2,.26,.5,.022],[-23,.3,.58,.026],[26,.3,.44,.018]].concat(k>.5?[[228,.34,.62,.024],[-48,.34,.62,.024]]:[]).map(([a,r0,r1,w])=>[a,lerp(r0*s*.7,r1*s,p),r1*s*(1+.25*p),w*(1-p)*s*1.2]),'#fffbe8',.95)}
  g.restore();
  if(S.film>0){g.fillStyle=`rgba(24,14,8,${Math.min(1,S.film)})`;g.fillRect(-1,-1,SW+2,SH+2)}};
// a leaf from the apple tree
const leaf_=k=>{const s=k>3?.8:1,p=SP([-.095*s,0,-.03*s,-.046*s,.05*s,-.034*s,.1*s,.006,.03*s,.04*s,-.05*s,.034*s],.8);cel(p,k>3?'#7f9a45':'#6f8a3c',{sd:.015,lw:.75});stk(SO([-.12*s,.004,.0,-.004,.07*s,.004]),.4,'#4d6229')};
// a feather of hers
const plume_=k=>{const b=[.26,-.2,.3][k%3],s=k===1?-1:1,q=t=>b*4*t*(1-t),P=[[-.3,.01],[-.1,-.07],[.14,-.17],[.42,-.2],[.7,-.16],[.92,-.06],[1.02,.01],[.88,.1],[.62,.17],[.5,.08],[.42,.17],[.16,.14],[-.08,.05]].map(([t,v])=>[t-.42,q(clamp(t,0,1))+v*s]).flat(),p=SP(P,.8);
  cel(p,'#efe6d2',{sd:.05,lw:.62});stk(SO([-.5,q(0)+.01*s,-.1,q(.32),.2,q(.62),.4,q(.82)]),.4,'#b5a588')};
