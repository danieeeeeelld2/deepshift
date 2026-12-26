// "The Post": five panels without a word. A post is driven in, comes up again, is stared at, is struck with all he has, and is gone; and in the evening somebody knocks from below
(()=>{const W=window.W1,UU=60.465;
/* ================= the place ================= */
// the very stretch of the valley that is on the photograph W.img.vend (camera at 40), painted plane by plane with the game's own painters, so that air and light can lie between the planes
const CAM=40;
const inU=(x,y,s,fn)=>{const k=[U,GY,SH,K];U=1;GY=0;SH=W.earthTo||2.75;g.save();g.translate(x,y);g.scale(s,s);K*=s;try{fn()}finally{[U,GY,SH,K]=k;g.restore()}};
const noHaze=fn=>{const h=haze;haze=()=>{};try{fn()}finally{haze=h}};
// the mountains: one broad old massif with two unlike heads, a saddle, and lower ones behind it (without a line, like everything far away)
const far=(X,y)=>W.layer(()=>{g.save();g.translate(-X,y);
  const B=SP([-4,-1.1,-3.1,-1.7,-2.3,-1.42,-1.4,-1.5,-.7,-1.86,-.3,-2.02,.0,-2.34,.24,-2.62,.42,-2.5,.6,-2.36,.86,-2.44,1.05,-2.3,1.3,-1.98,1.75,-1.8,2.2,-1.52,2.75,-1.6,3.3,-1.36,3.9,-1.5,4.35,-1.86,4.7,-2.08,4.92,-2.05,5.2,-1.86,5.7,-1.62,6.2,-1.34,7.2,-1.62,8.4,-1.3,9.6,-1.5,11,-1.1,11,.6,-4,.6],.72);
  fl(B,W.lg(0,-2.7,0,-.6,[[0,'#bdbbae'],[1,'#d3cab3']]));g.save();g.clip(B);
  fl(SP([.24,-2.7,.3,-2.34,.2,-2.08,.42,-1.84,.36,-1.5,.62,-1.2,.6,-.7,2.6,-.7,1.6,-1.8,1.1,-2.3,.86,-2.5,.6,-2.4],.7),'rgba(112,104,104,.13)');fl(SP([4.8,-2.16,4.86,-1.86,4.72,-1.66,4.98,-1.4,4.9,-.8,6.4,-.8,5.7,-1.7,5.2,-1.96],.7),'rgba(112,104,104,.12)');fl(SP([-.7,-1.95,-.62,-1.6,-.8,-1.4,-.5,-1.1,.2,-1.0,.0,-1.5,-.25,-1.95],.7),'rgba(112,104,104,.09)');
  const sn='rgba(240,234,220,.78)';fl(SP([.24,-2.7,.42,-2.52,.5,-2.38,.4,-2.3,.36,-2.4,.28,-2.24,.22,-2.32,.12,-2.12,.08,-2.2,-.06,-2.08,-.02,-2.3],.7),sn);fl(SP([.86,-2.52,1.0,-2.36,1.08,-2.24,.96,-2.22,.9,-2.3,.84,-2.2,.76,-2.28,.68,-2.3],.7),sn);fl(SP([4.7,-2.16,4.94,-2.12,5.06,-1.96,4.94,-1.92,4.88,-1.98,4.78,-1.84,4.7,-1.92,4.56,-1.8,4.52,-1.96],.7),sn);g.restore();
  const F=SP([-4,-1.0,-2.6,-1.32,-1.3,-1.08,.0,-1.3,1.1,-1.12,2.3,-1.34,3.4,-1.05,4.7,-1.3,6.0,-1.02,7.4,-1.26,9,-1.0,11,-1.2,11,.6,-4,.6]);fl(F,W.lg(0,-1.4,0,-.3,[[0,'#b3ad98'],[1,'#c9bfa2']]));g.restore()});
const hills=(X,y)=>W.layer(()=>noHaze(()=>{const a=CAM*.3+X;inU(-a,y,1,()=>TL.hills.draw(a-1,a+W.view.w+1))}));
const hedge=(X,y,skip)=>W.layer(()=>{const a=CAM*.6+X,q=cells;cells=(x0,x1,st,fn)=>q(x0,x1,st,(i,cx)=>{if(st===1.05&&skip&&skip.includes(i))return;fn(i,cx)});try{inU(-a,y,1,()=>TL.hedge.draw(a-1,a+W.view.w+1))}finally{cells=q}});
const ground=(X,y,px)=>W.layer(()=>{const a=CAM+X,q=cells;cells=(x0,x1,st,fn)=>q(x0,x1,st,(i,cx)=>{if(st===2.1||st===.17||(st===.23&&(px==='none'||i===242||i===244||px!==undefined&&cx>a+px-.75&&cx<a+px+.6)))return;fn(i,cx)});try{inU(-a,y,1,()=>drawTownGround(a-1,a+W.view.w+1))}finally{cells=q}inU(-a,y,1,()=>{
  for(let i=Math.floor(a/.55)-1;i*.55<a+W.view.w+.7;i++){const x=bankTuft(i);if(x===null)continue;const R=mulb(i*7919+77);R();R();const row=i&1,yy=row?.768+R()*.06:.575+R()*.03,sc=row?.85+R()*.35:.6+R()*.25;tf(x,yy,sc,()=>grassTuft(0,0,1,R()<.5?'#8a9450':'#737e40',i))}})});

/* ================= the miner, free to take any pose ================= */
// his shapes are the game's own (drawDwarf); hands, feet, head and cap are set by hand, in his own units, the ground under him is y 0. An arm has one length (AL): when a hand is further off, the shoulder goes along under the beard
const AL=.42,COAT='#82483a',PANTS='#4e3e30',BOOTC='#6e4e36',GLOVE='#8a6040',GREY='#b4aa9c';
const dw=(px,py,s,o)=>tf(px,py,s,()=>{if(o.f<0)g.scale(-1,1);
  const lean=o.lean||0,hs=o.hs||0,bob=LEG+(o.up||0),[qx,qy]=o.sq||[1,1],c=Math.cos(lean),n=Math.sin(lean),
    B=()=>{g.translate(hs,-bob-.14);g.rotate(lean);g.scale(qx,qy);g.translate(0,.14)},toB=([x,y])=>{x-=hs;y+=bob+.14;return [(x*c+y*n)/qx,(-x*n+y*c)/qy-.14]};
  const legs=()=>[0,1].forEach(i=>{const [x,y,r,kx,ky]=o.feet[i],fr=i===0,h=o.fly?-.13:-.13-bob,hx=(fr?-.09:.09)+(o.fly?0:hs),ax=x+.1*Math.sin(r||0),ay=y-.1*Math.cos(r||0),col=fr?PANTS:sh(PANTS,-.04);
    limb(kx===undefined?[hx,h,ax,ay]:[hx,h,kx,ky,ax,ay],.13,col,sh(PANTS,.15));dwBoot(x,y,BOOTC,fr?1:0,r||0)});
  if(!o.fly)legs();
  B();if(o.fly)legs();
  const reach=(S,[x,y],fr,el)=>{let dx=x-S[0],dy=y-S[1],d=Math.hypot(dx,dy)||1e-6;const mx=fr?.42:.2,go=Math.min(Math.max(0,d-AL),mx);if(d-AL>mx+.012)console.log('W1 arm too long by '+(d-AL-mx).toFixed(3)+(fr?' far':' near')+' '+(o.n||''));
    S=[S[0]+dx/d*go,S[1]+dy/d*go];let nx=-dy/d,ny=dx/d;d-=go;if(nx*(el?-.6:.6)+ny*.8<0){nx=-nx;ny=-ny}const b=(d<AL?Math.sqrt(AL*AL-d*d)*.42+.03:.03)*(o.bend||1),ex=(S[0]+x)/2+nx*b,ey=(S[1]+y)/2+ny*b;
    limb([S[0],S[1],ex,ey,x,y],.15,fr?sh(COAT,.08):COAT,sh(COAT,.16));return Math.atan2(y-ey,x-ex)};
  const SB=[-.24,-.42],SF=[.24,-.42],F=toB(o.far),N=o.near?toB(o.near):null,T=o.tool,ta=T?T.a*Math.PI/180-lean:0,at=T?toB(T.at):null;
  const farArm=()=>reach(SB,F,1,o.farEl===undefined?1:o.farEl),farFist=(a,dk)=>fist(F[0],F[1],.115,o.farA===undefined?a:o.farA-lean,GLOVE,dk),nearArm=()=>{if(!N)return;const a=reach(SF,N,0,o.nearEl||0);fist(N[0],N[1],.12,o.nearA===undefined?a:o.nearA-lean,GLOVE,0)};
  // the fingertips of his far hand close over the wood
  const tips=()=>tf(F[0],F[1],1,()=>{for(const x of [-.053,.004,.061])cel(RRc(x-.028,-.03,x+.028,.066,.026),sh(GLOVE,.08),{sd:.014,lw:.85})},ta);
  if(o.mode==='free'){farFist(farArm(),1)}
  if(T&&T.back){tf(at[0],at[1],1,T.fn,ta);if(o.tips)tips()}
  const TT=SP([-.38,-.06,-.3,-.25,-.24,-.42,-.14,-.55,.02,-.58,.17,-.54,.27,-.4,.36,-.22,.44,-.06,.2,-.018,-.1,-.018]);cel(TT,COAT,{sd:.08,dx:-.6,lw:1.05});g.save();g.clip(TT);stitch(SO([-.02,-.56,.0,-.3,.02,0]),'#e0c8a0',.36,.024);cord(SO([-.45,-.205,-.2,-.222,.02,-.228,.25,-.214,.5,-.19]),.082,'#4e3424');g.restore();ink(TT,1.05);
  if(o.mode==='blow'){const a=farArm();farFist(a,1);tf(at[0],at[1],1,T.fn,ta);tips();nearArm()}
  else if(o.mode==='carry'){const a=farArm();tf(at[0],at[1],1,T.fn,ta);farFist(a,0);nearArm()}
  else if(!o.nearOver)nearArm();
  // the head
  const h=o.head||{},hx=0,hy=-.78,fy=hy+.045;g.save();g.translate((h.x||0),-.5+(h.y||0));g.rotate(h.r||0);g.translate(0,.5);
  const bald=h.cap===null||h.cap;
  const H=SP([hx-.3,hy+.05,hx-.32,hy-.14,hx-.22,hy-.29,hx-.02,hy-.33,hx+.2,hy-.29,hx+.33,hy-.14,hx+.36,hy+.06,hx+.3,hy+.2,hx+.05,hy+.25,hx-.2,hy+.2]);cel(H,SKIN,{sd:.08,dx:-.7,sc:SKSH,lw:1.1});
  if(bald){stk(SO([hx-.02,hy-.262,hx+.06,hy-.272,hx+.15,hy-.26]),.6,'rgba(255,240,220,.55)');
    hairPiece(SP([hx-.105,hy-.13,hx-.165,hy-.2,hx-.25,hy-.24,hx-.325,hy-.2,hx-.362,hy-.09,hx-.35,hy+.04,hx-.3,hy+.15,hx-.2,hy+.15,hx-.11,hy+.1,hx-.092,hy-.02]),GREY,[[hx-.3,hy-.17,hx-.32,hy-.06,hx-.29,hy+.07],[hx-.22,hy-.19,hx-.25,hy-.08,hx-.23,hy-.0],[hx-.15,hy-.14,hx-.16,hy-.07,hx-.14,hy-.02]],{d:.05})}
  cel(SP([hx-.27,hy+.0,hx-.2,hy-.05,hx-.16,hy+.03,hx-.18,hy+.11,hx-.25,hy+.12]),SKIN,{sd:.02,sc:SKSH,lw:.85});stk(SO([hx-.245,hy+.0,hx-.21,hy+.04,hx-.24,hy+.08]),.5,'#94604a');
  fl(EL(hx+.24,fy+.06,.07,.04),`rgba(196,96,86,${h.red||.3})`);
  const ex=hx+.13+(h.ex||0),ey=fy-.056+(h.ey||0);
  if(h.eye==='wide'){const e=new Path2D();e.ellipse(ex,ey,.05,.064,.08,0,TAU);fl(e,EYEC);fl(CIR(ex+.017+(h.gx||0),ey-.026+(h.gy||0),.0135),'#f6ead2');stk(SO([ex-.045,ey+.08,ex,ey+.09,ex+.046,ey+.076]),.5,'#9a6650')}
  else if(h.eye==='proud'){for(let i=0;i<2;i++)stk(SO([ex-.062,ey+.026,ex-.03,ey-.012,ex+.006,ey-.022,ex+.042,ey-.006,ex+.064,ey+.026]),1.3,EYEC);stk(SO([ex-.03,ey+.058,ex+.004,ey+.064,ex+.036,ey+.054]),.5,'#9a6650')}
  else dwarfEye(ex,ey,h.eye||'open',2);
  const bs=o.beard||0;if(bs){g.save();g.transform(1,0,bs,1,-bs*(fy+.06),0)}const BR=o.beardFn?o.beardFn(hx,fy):dwarfBeard({},hx,fy,GREY);if(bs)g.restore();
  if(o.mustR){g.save();g.translate(hx+.33,fy+.14);g.rotate(o.mustR);g.translate(-hx-.33,-fy-.14)}dwarfMust(hx,fy,sh(GREY,.07),BR);if(o.mustR)g.restore();
  const nx=hx+.34,ny=fy+.04;cel(SP([nx-.1,ny-.06,nx+.0,ny-.12,nx+.12,ny-.06,nx+.15,ny+.05,nx+.08,ny+.13,nx-.04,ny+.13,nx-.11,ny+.05]),SKIN,{sd:.04,dx:-.4,sc:SKSH,lw:1});fl(EL(nx+.05,ny+.04,.06,.04),`rgba(190,96,86,${h.nose||.38})`);
  const [bd,br]=h.brow||[0,0];tf(hx+.12,hy-.09+bd,1,()=>cel(SP([-.17,.005,-.06,-.045,.08,-.025,.15,.035,.05,.055,-.04,.035,-.15,.05]),GREY,{sd:.02,lw:.9}),br);
  if(h.cap)tf(hx+h.cap.x,hy-.2+h.cap.y,1,()=>dwarfHat({},0,.2,0),h.cap.r||0);else if(h.cap!==null)dwarfHat({},hx,hy,0);
  if(o.nearOver){g.restore();nearArm()}else g.restore();
  if(o.over)o.over()});

/* ================= the mallet: a turned barrel of plum wood with an iron band at each end, on an ash handle ================= */
// grip at 0,0, handle along +x, the middle of its head at (L,0); it strikes with the end at +y
const LM=1.06,mallet=()=>{const L=LM,wd='#8a4236';const hp=SO([-.12,.006,L*.45,-.014,L+.2,.002]);g.lineCap='round';g.strokeStyle=OUT;g.lineWidth=.08+OLW*1.5/K;g.stroke(hp);g.strokeStyle='#a87848';g.lineWidth=.08;g.stroke(hp);g.save();g.strokeStyle='#84582f';g.lineWidth=.024;g.translate(0,.02);g.stroke(hp);g.restore();
  // where the handle comes out on the far side, a wedge holds it
  cel(RPB([L+.16,-.048,L+.272,-.052,L+.278,.046,L+.16,.05],.012,.02,4),'#a87848',{sd:.01,lw:.85});stk(PL([L+.272,-.022,L+.222,.0],1),.5,'#5e3c22');
  const w=.225,h=.285,bw=y=>w*(1-.10*Math.pow(Math.abs(y)/h,2.2)),bow=.038;
  // the barrel: a little belly, straight ends; one looks down on it, so every ring round it hangs a little
  const band=(y0,y1,o)=>{const a=bw(y0)+(o||0),b=bw(y1)+(o||0),p=new Path2D();p.moveTo(L-a,y0);p.quadraticCurveTo(L,y0+bow*1.9,L+a,y0);p.quadraticCurveTo(L+(a+b)/2+(o?0:.006),(y0+y1)/2,L+b,y1);p.quadraticCurveTo(L,y1+bow*1.9,L-b,y1);p.quadraticCurveTo(L-(a+b)/2-(o?0:.006),(y0+y1)/2,L-a,y0);p.closePath();p._bb=[L-w-.02,y0,L+w+.02,y1+bow];return p};
  const P=new Path2D();P.moveTo(L-bw(h),-h);P.quadraticCurveTo(L-w*1.09,0,L-bw(h),h);P.quadraticCurveTo(L,h+bow*1.9,L+bw(h),h);P.quadraticCurveTo(L+w*1.09,0,L+bw(h),-h);P.closePath();P._bb=[L-w-.02,-h,L+w+.02,h+bow];
  cel(P,wd,{sd:.075,dx:.9,dy:.1,sc:'#6a2f29',lw:1.05});g.save();g.clip(P);
  // the grain runs from face to face, and the turner has left the middle lighter
  fl(SP([L-.125,-.2,L-.06,-.2,L-.05,0,L-.07,.24,L-.135,.23,L-.115,0],.8),rgba('#b86a56',.55));[[-.16,-.12,.1],[.02,-.14,.02],[.1,-.05,.15],[.165,-.1,.04]].forEach(([x,a,b])=>stk(SO([L+x,a,L+x*1.05+.004,(a+b)/2,L+x,b]),.45,sh(wd,.2)));g.restore();ink(P,1.05);
  // two iron bands, one near each face, so that it does not split
  [[-.205,-.125,.075],[.12,.2,-.07]].forEach(([a,b,r],i)=>{const q=band(a,b,.012);cel(q,'#868b96',{sd:.03,dx:.9,dy:.1,lw:.9});stk(SO([L-.17,a+.045,L-.09,a+.06]),.5,'#c3c8d0');fl(CIR(L+r,(a+b)/2+bow*.86,.014),'#3a3d47')});
  // the face that looks up: the rings of the tree
  const E=EL(L,-h+.004,bw(h)-.002,.052,.0);cel(E,'#c98a6a',{sd:.015,lw:.95});stk(EL(L-.01,-h+.004,bw(h)*.6,.029),.4,'#94553e');stk(EL(L-.018,-h+.003,bw(h)*.24,.011),.4,'#94553e')};

/* ================= the hen: the valley's own, but one that can be startled ================= */
// (x,y) between her feet. o.f way she looks, o.tilt of the body, o.neck [x,y,turn] of the head from its usual place, o.wing 0 folded … 1 thrown up, o.legs 'stand' 'sit' 'air' 'run', o.beak open 0…1, o.eye 'wide', o.c tone
const hen=(px,py,s,o)=>tf(px,py,s,()=>{o=o||{};if(o.f<0)g.scale(-1,1);const c=o.c||'#e8dcc4',c2=sh(c,.075),c3=sh(c,.035),leg='#c4924c',red='#a8503e',up=o.up||0;
  const toe=(x,y,r)=>tf(x,y,1,()=>{cord(PL([-.075,.005,0,-.025,.085,.005],1),.026,leg);cord(PL([.0,-.02,.05,.018],1),.022,leg)},r||0),lg=(a)=>cord(SO(a),.03,leg);
  if(o.legs==='air'){lg([-.08,-.22-up,-.13,-.12-up,-.1,-.02-up]);toe(-.1,-.0-up,.5);lg([.06,-.22-up,.12,-.13-up,.13,-.02-up]);toe(.13,.0-up,.35)}
  else if(o.legs==='run'){lg([-.08,-.24-up,-.2,-.16-up,-.3,-.1-up]);toe(-.31,-.09-up,1.1);lg([.06,-.24-up,.17,-.16-up,.2,-.03-up]);toe(.2,-.01-up,-.35)}
  else if(o.legs!=='sit'){[-.07,.07].forEach(x=>{lg([x-.004,-.2,x+.006,-.1,x,-.02]);toe(x,0)})}
  tf(0,-up-.36,1,()=>{g.translate(0,.36);
    const wg=o.wing||0,nk=o.neck||[0,0,0],HX=.25+nk[0],HY=-.5+nk[1];
    // the wing on the far side
    if(wg>.1)tf(.03,-.45,1,()=>cel(SP([-.08,.09,-.12,-.08,-.14,-.24,-.1,-.37,-.05,-.31,.0,-.43,.05,-.35,.12,-.42,.14,-.28,.18,-.27,.16,-.12,.11,.0,.05,.08]),c2,{sd:.03,sc:sh(c,.17),lw:.85}),-.55*wg+.24+(1-wg)*-.8);
    // tail, body and neck are one shape
    const bd=o.legs==='sit'?SP([-.4,-.4,-.41,-.5,-.36,-.62,-.29,-.57,-.2,-.5,.0,-.47,.2,-.48,.33,-.44,.36,-.3,.3,-.17,.12,-.11,-.12,-.1,-.3,-.18]):SP([-.4,-.46,-.43,-.55,-.38,-.67,-.31,-.62,-.24,-.53,-.1,-.5,.1,-.48,.26,-.5,.35,-.42,.34,-.28,.2,-.17,-.02,-.13,-.2,-.18,-.31,-.29]);
    const n0=[.13,-.31],[mx,my]=o.bow||[(n0[0]+HX)/2+.05,(n0[1]+HY-.1)/2-.02],NP=(()=>{const q=sampleSO([n0[0],n0[1],mx,my,HX,HY-.1],1),n=q.length/2,A=[],B=[];for(let i=0;i<n;i++){const j=Math.max(0,i-1),k=Math.min(n-1,i+1),dx=q[k*2]-q[j*2],dy=q[k*2+1]-q[j*2+1],l=Math.hypot(dx,dy)||1,r=lerp(.14,.112,Math.pow(i/(n-1),.6));A.push([q[i*2]-dy/l*r,q[i*2+1]+dx/l*r]);B.unshift([q[i*2]+dy/l*r,q[i*2+1]-dx/l*r])}const p=PL(A.concat(B).flat(),1);p.closePath();return p})();
    const hd=CIR(HX,HY-.12,.128),bb=[-.42,HY-.25,.42,-.12];[bd,NP,hd].forEach(p=>{g.lineWidth=OLW/K*1.42;g.strokeStyle=OUT;g.lineJoin='round';g.stroke(p)});[bd,NP,hd].forEach(p=>{g.fillStyle=celGr([-.42,-.75,.42,-.12],c,{sc:sh(c,.12)});g.fill(p)});g.save();g.globalAlpha*=.28;g.fillStyle=brushPat();[bd,NP,hd].forEach(p=>g.fill(p));g.restore();
    // tail feathers, and a few on the breast
    stk(SO([-.36,-.6,-.31,-.52,-.25,-.46]),.45,sh(c,.2));stk(SO([-.41,-.52,-.35,-.46,-.27,-.41]),.45,sh(c,.2));[[.19,-.3],[.12,-.23],[.24,-.22]].forEach(([x,y])=>stk(SO([x-.03,y-.012,x,y+.012,x+.03,y-.01]),.42,sh(c,.17)));
    // the near wing
    if(wg>.1)tf(-.02,-.44,1,()=>{const p=SP([-.08,.09,-.13,-.06,-.17,-.22,-.15,-.36,-.09,-.33,-.05,-.47,.01,-.39,.07,-.46,.1,-.33,.15,-.33,.14,-.17,.11,-.02,.06,.08]);cel(p,c3,{sd:.04,sc:sh(c,.14),lw:.9});[[-.09,-.3,-.05,-.12],[-.0,-.36,.01,-.14],[.08,-.3,.05,-.12]].forEach(a=>stk(SO(a),.42,sh(c,.2)))},-.55*wg-.05+(1-wg)*-.9);
    else tf(.0,-.42,1,()=>{const p=SP([-.2,.0,-.14,-.06,.02,-.07,.12,.0,.1,.09,-.02,.13,-.14,.11,-.1,.07,-.2,.075]);cel(p,c3,{sd:.03,sc:sh(c,.12),lw:.8});stk(SO([-.1,.03,-.02,.055,.05,.045]),.42,sh(c,.2))},.05);
    // the head
    tf(HX,HY,1,()=>{const bk=o.beak||0;cel(SP([-.07,-.21,-.075,-.29,-.035,-.27,-.005,-.335,.035,-.275,.08,-.32,.09,-.215,.01,-.2]),red,{sd:.015,lw:.8});
      if(bk){cel(SP([.095,-.13,.13,-.155-.05*bk,.235,-.15-.07*bk,.15,-.1-.03*bk]),'#c99a4a',{sd:0,lw:.75});cel(SP([.095,-.095,.14,-.07+.03*bk,.205,-.04+.07*bk,.12,-.045+.04*bk]),'#b98838',{sd:0,lw:.7})}else cel(SP([.098,-.15,.17,-.14,.245,-.092,.17,-.072,.1,-.062],.7),'#c99a4a',{sd:0,lw:.75});
      cel(EL(.085,-.015+.02*bk,.03,.045),red,{sd:0,lw:.6});if(o.eye==='wide'){fl(CIR(.045,-.155,.036),EYEC);fl(CIR(.054,-.168,.009),'#f6ead2');stk(SO([.0,-.215,.05,-.225,.09,-.2]),.4,sh(c,.25))}else if(o.eye==='shut')stk(SO([.015,-.15,.05,-.135,.085,-.152]),.8,EYEC);else fl(EL(.05,-.15,.024,.03),EYEC)},nk[2]||0)})},o.tilt||0);

/* ================= air and light ================= */
const cvs=fn=>{const v=W.view,c=document.createElement('canvas');c.width=v.W;c.height=v.H;fn(c.getContext('2d'),v.u*W.D,v);return c};
// the shadow a layer throws on flat ground: its own outline laid down from the line fy. A point one unit high falls kx to the side and ky towards us
const cast=(L,fy,kx,ky,c,a,blur)=>{const t=cvs((x,k,v)=>{x.setTransform(1,0,-kx,-ky,fy*k*kx,fy*k*(1+ky));x.drawImage(L,0,0);x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-in';x.fillStyle=c;x.fillRect(0,0,v.W,v.H)});W.put(t,{op:'multiply',a,blur})};
// an edge of light on the side that looks towards (dx,dy), inside the outline and never on the ink, w wide, almost as crisp as a brush would lay it; the border of the picture is no edge
const rim=(L,dx,dy,w,c,a)=>{const v=W.view,k=v.u*W.D,o=OLW*W.D*1.1,q=Math.hypot(dx,dy)||1,ux=dx/q,uy=dy/q,m=o+w*k,pad=Math.ceil(m*2+6),mk=()=>{const c=document.createElement('canvas');c.width=v.W+2*pad;c.height=v.H+2*pad;return c};
  const P=mk(),p=P.getContext('2d');p.drawImage(L,pad,pad);p.drawImage(L,0,0,1,v.H,0,pad,pad,v.H);p.drawImage(L,v.W-1,0,1,v.H,pad+v.W,pad,pad,v.H);{const t=mk();t.getContext('2d').drawImage(P,0,0);p.drawImage(t,0,pad,t.width,1,0,0,t.width,pad);p.drawImage(t,0,pad+v.H-1,t.width,1,0,pad+v.H,t.width,pad)}
  const T=mk(),x=T.getContext('2d');x.drawImage(P,-ux*o,-uy*o);x.globalCompositeOperation='destination-out';x.filter=`blur(${w*k*.13}px)`;x.drawImage(P,-ux*m,-uy*m);x.filter='none';x.globalCompositeOperation='destination-in';for(let i=0;i<8;i++)x.drawImage(P,Math.cos(i*Math.PI/4)*OLW*W.D,Math.sin(i*Math.PI/4)*OLW*W.D);x.globalCompositeOperation='source-in';x.fillStyle=c;x.fillRect(0,0,T.width,T.height);
  const d=L.getContext('2d');{const I=d.getImageData(0,0,v.W,v.H).data,J=x.getImageData(pad,pad,v.W,v.H),j=J.data;for(let i=3;i<j.length;i+=4)if(j[i])j[i]*=clamp((I[i-3]*.3+I[i-2]*.59+I[i-1]*.11-44)/26,0,1);x.putImageData(J,pad,pad)}
  d.save();d.setTransform(1,0,0,1,0,0);d.globalCompositeOperation='source-atop';d.globalAlpha=a;d.drawImage(T,-pad,-pad);d.restore();return L};
const only=(L,y0,y1)=>{const x=L.getContext('2d'),k=W.view.u*W.D;x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='destination-in';x.fillRect(0,y0*k,W.view.W,(y1-y0)*k);x.restore();return L};
// a cloud of the valley (cloudSprite), in the colours of the hour: C [its foot, middle, light, crest]
const cloud=(x,y,s,v,C,al)=>{const L=W.layer(()=>tf(x,y,s,()=>{const R=mulb(v*13+2),a=[],[w,n,pk,h]=[[1.05,3,.42,.29],[2.45,6,.64,.22],[1.75,4,.3,.33],[2.15,5,.52,.27],[1.4,3,.7,.25]][v%5],top=u=>Math.sin(Math.PI/2*(.12+.88*(u<pk?u/pk:(1-u)/(1-pk))));
  for(let i=0;i<n;i++){const u=i/(n-1),k=top(u),r=.18+h*k*(.86+R()*.28);a.push([(u-.5)*w,-.02-r*.62-k*h*.25,r])}
  for(let x=-w*.44+R()*.08;x<w*.45;){const k=top(clamp(x/w+.5,0,1)),r=.1+.11*k*R()+.05*k;a.push([x,.05-r*(.5+.5*R()),r]);x+=r*(1.1+R()*.7)}for(let x=-w*.34;x<=w*.35;x+=w*.17)a.push([x,-.13,.2]);
  const P=(dx,dy,f,m)=>{const p=new Path2D();a.slice(0,m).forEach(([x,y,r])=>{const q=r*f;p.moveTo(x+dx+q,y+dy);p.ellipse(x+dx,y+dy,q,q*.92,0,0,TAU)});return p},all=P(0,0,1);
  fl(all,C[0]);g.save();g.clip(all);fl(P(-.015,-.075,.97),C[1]);fl(P(-.045,-.15,.86),C[2]);fl(P(-.06,-.13,.7,n),C[3]);g.restore()}));W.put(L,{a:al===undefined?1:al})};
// fade a layer into the air towards its foot: c the colour of the mist, from y0 (nothing) to y1 (a)
const fog=(L,y0,y1,c,a)=>{const x=L.getContext('2d'),k=W.view.u*W.D,q=x.createLinearGradient(0,y0*k,0,y1*k);q.addColorStop(0,rgba(c,0));q.addColorStop(1,rgba(c,a));x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-atop';x.fillStyle=q;x.fillRect(0,0,W.view.W,W.view.H);x.restore();return L};

/* ================= his garden ================= */
// a picket: x at its foot, h high, w wide, lean of its top, how its top was cut, tone 0…1
const picket=(x,y,h,w,l,top,k)=>{const c=mix('#c99d6a','#a87b4e',k),X=v=>x+l*v,q=w/2,a=[X(0)-q*.98,y,X(.45)-q*1.03,y-h*.45,X(.9)-q*.94,y-h*.9];
  if(top==='p')a.push(X(1)-q*.12,y-h-.075,X(1)+q*.2,y-h-.07,X(.9)+q,y-h*.91);else if(top==='s')a.push(X(1)-q*.9,y-h-.04,X(1)+q*.9,y-h+.03);else if(top==='r')a.push(X(1)-q*.7,y-h-.03,X(1),y-h-.055,X(1)+q*.75,y-h-.02,X(.92)+q,y-h*.92);else a.push(X(1)-q*.7,y-h+.02,X(1)-q*.2,y-h-.05,X(1)+q*.1,y-h+.01,X(1)+q*.6,y-h-.03,X(.92)+q*.96,y-h*.9);
  a.push(X(.45)+q*1.02,y-h*.45,X(0)+q,y+.01);const p=OPL(a);p.closePath();p._bb=bbOf(a);cel(p,c,{sd:w*.3,lw:.95});g.save();g.clip(p);stk(SO([X(.1)-q*.3,y-h*.08,X(.4)-q*.18,y-h*.42,X(.7)-q*.34,y-h*.72]),.42,sh(c,.19));stk(SO([X(.5)+q*.42,y-h*.5,X(.8)+q*.34,y-h*.88]),.42,sh(c,.19));fl(rectP(x-1,y-.09,2,.12),rgba(sh(c,.3),.35));g.restore();return p};
const nail=(x,y)=>{fl(CIR(x,y,.017),'#4a3b34');fl(CIR(x-.004,y-.005,.006),'#a2917f')};
// the fence on both sides of the gap; P: the middle of the gap, y: the ground, to: how far left it goes, bend(x): how far a picket's head leans (after the big blow)
const FL=[[-.5,.62,.135,.012,'p',.2],[-.93,.57,.15,-.025,'r',.55],[-1.4,.64,.13,.02,'p',.1],[-1.82,.55,.145,.0,'s',.7],[-2.3,.61,.14,-.03,'p',.35],[-2.71,.58,.13,.03,'r',.15],[-3.2,.65,.15,.01,'p',.6],[-3.63,.54,.13,-.02,'b',.3],[-4.08,.62,.14,.025,'p',.05],[-4.55,.58,.145,-.01,'r',.5],[-5.0,.63,.13,.02,'p',.25],[-5.44,.56,.15,-.02,'s',.65],[-5.9,.62,.14,.0,'p',.4],[-6.35,.59,.13,.02,'r',.1]],
  FR=[[.52,.6,.14,-.02,'p',.45],[.95,.56,.135,.02,'r',.12],[1.4,.62,.145,-.01,'p',.6]];
const fence=(P,y,to,bend,part)=>{bend=bend||(()=>0);const rail=(x0,x1,v,c,d)=>plank(P+x0,y-v,P+x1,y-v-d,.085,c,{sd:.025,lw:.9});
  if(part!==2){rail(-2.56,-.38,.36,'#b98a56',.012);rail(-6.6,-2.5,.35,'#ad7f4e',.0);rail(-3.5,-.41,.13,'#b2834f',-.012);rail(-6.6,-3.42,.12,'#b98a56',.01);rail(.4,1.7,.35,'#b98a56',-.015);rail(.42,1.7,.12,'#ad7f4e',.012)}
  if(part!==1)FL.concat(FR).forEach(([x,h,w,l,t,k])=>{if(P+x<to)return;picket(P+x,y+.03,h,w,l+bend(x),t,k);const b=l+bend(x);nail(P+x+b*.6-.012,y-.355);nail(P+x+b*.25+.014,y-.125)})};
// the turnips behind it
const bed=(x,y,hop)=>{cel(SP([x-1.1,y+.02,x-.98,y-.11,x-.6,y-.15,x-.2,y-.12,x+.25,y-.16,x+.7,y-.12,x+.95,y-.09,x+1.05,y+.02]),'#7a4d30',{sd:.05,lw:.9});
  [[-.78,1.3,3,0],[-.3,1.5,4,1],[.22,1.34,6,2],[.66,1.12,9,3]].forEach(([a,s,q,i])=>{const u=hop?hop[i]:0;if(u)cel(EL(x+a,y-.12,.12*s,.03*s),'#5d3823',{sd:.01,lw:.7});W.turnip(x+a,y-.13-u,s,q)});
  [[-.9,.045],[-.52,.035],[-.02,.05],[.45,.035],[.84,.03]].forEach(([a,r])=>cel(EL(x+a,y-.045,r*1.3,r),'#8a5a3a',{sd:.012,lw:.65}))};

/* ================= the post ================= */
// h: how much of it stands out of the ground. What is on the wood belongs to the wood: the higher it comes, the more of its buried part one sees (dark with earth below .6, a knot at 1.0)
const PC='#b07f4f',post=(x,y,h,lean,o)=>tf(x,y,1,()=>{o=o||{};const D=d=>-h+d,wl=d=>-.118+.008*Math.sin(d*4.3+.6)+.005*Math.sin(d*11),wr=d=>.12+.009*Math.sin(d*3.7+2)+.005*Math.sin(d*9.4),A=[],B=[],n=12,to=h+.05;
  for(let i=0;i<=n;i++){const d=.03+(to-.03)*i/n;A.push([wl(d),D(d)]);B.unshift([wr(d),D(d)])}const pt=A.concat(B).flat(),p=OPL(pt);p.closePath();p._bb=[-.12,-h,.12,.05];
  cel(p,PC,{sd:.07,dx:1,dy:.1,sc:sh(PC,.2),lw:1.05});g.save();g.clip(p);
  // the part that was in the ground: dark and damp, with a ragged edge
  if(h>.62){const E=[-.2,D(3)];for(let i=0;i<=8;i++)E.push(-.14+i*.035,D(.63+.035*Math.sin(i*2.3)+.02*Math.sin(i*5.1)));E.push(.2,D(3));const q=OPL(E);q.closePath();fl(q,rgba('#4a2c1c',.46));[[-.07,.78,.02],[.05,.74,.014],[.075,1.16,.018],[-.055,1.32,.016],[.02,1.5,.02],[-.08,1.62,.014],[.07,1.7,.016]].forEach(([a,d,r])=>fl(EL(a,D(d),r*1.4,r),'rgba(58,34,22,.75)'))}
  [[-.062,.09,.5],[.052,.16,.42],[-.02,.55,.86],[.07,.62,.95],[-.075,1.05,1.5],[.045,1.2,1.75],[-.02,1.35,1.9]].forEach(([a,d0,d1],i)=>stk(SO([a,D(d0),a+.012*(i%2?1:-1),D((d0+d1)/2),a+.004,D(d1)]),.45,sh(PC,d0>.6?.32:.2)));
  // the knot
  {const y0=D(1.0);const k=EL(.012,y0,.054,.062,.2);fl(k,sh(PC,.3));stk(k,.55,sh(PC,.42));fl(EL(.016,y0+.002,.026,.032),'#3a2318');stk(SO([-.075,y0+.05,-.06,y0-.05,.0,y0-.1,.07,y0-.07,.088,y0+.03]),.42,sh(PC,.38));stk(SO([-.04,y0+.09,.02,y0+.095,.07,y0+.06]),.42,sh(PC,.38))}
  g.restore();ink(p,1.05);
  // a crack from the top, where the blows have begun to split it
  stk(SO([.03,D(.02),.022,D(.14),.038,D(.24)]),.75,sh(PC,.42));
  // its head, beaten flat and frayed
  const f=SP([-.118,D(.085),-.15,D(.06),-.172,D(.005),-.15,D(-.04),-.07,D(-.062),.02,D(-.068),.1,D(-.055),.162,D(-.028),.176,D(.02),.15,D(.075),.122,D(.05),.095,D(.1),.06,D(.055),.02,D(.085),-.02,D(.05),-.06,D(.095),-.09,D(.05)],.75);cel(f,'#d3a872',{sd:.03,lw:.95});g.save();g.clip(f);stk(EL(.0,D(-.022),.1,.018),.42,'#a87848');stk(EL(-.01,D(-.024),.045,.008),.42,'#a87848');[-.1,-.045,.03,.09].forEach((a,i)=>stk(SO([a,D(.01),a*1.12,D(.07)]),.42,'#a87848'));g.restore();ink(f,.9)},lean||0);
// the earth it has pushed up. m its size, back/front of the post
const mound=(x,y,m,b,nc)=>tf(x,y,m,()=>{if(b){cel(SP([-.33,.03,-.26,-.055,-.13,-.075,.0,-.1,.12,-.07,.27,-.06,.35,.035,.0,.06]),'#7b4c30',{sd:.03,lw:.95});return}
  cel(SP([-.37,.1,-.31,.015,-.2,-.015,-.115,.03,-.06,.07,.02,.085,.1,.055,.16,-.005,.27,.0,.36,.05,.4,.115,.2,.15,.0,.16,-.22,.15]),'#8d5938',{sd:.05,lw:.95});
  [[-.23,.06,.045,.3],[.23,.055,.04,-.2],[.05,.115,.032,.1],[-.09,.12,.026,0]].forEach(([a,c,r,q])=>cel(EL(a,c,r*1.25,r,q),'#a06a45',{sd:.015,lw:.7}));if(!nc)[[-.46,.12,.026],[.5,.1,.03],[.43,.16,.018]].forEach(([a,c,r])=>cel(EL(a,c,r*1.3,r),'#8d5938',{sd:.01,lw:.65}))});
// a crumb of earth in the air
const crumb=(x,y,r,a,i)=>tf(x,y,r,()=>cel(RPB([-1,-.35,-.3,-.85,.7,-.6,1,.2,.35,.8,-.6,.7],.25,.05,i*3+1),['#8d5938','#7b4c30','#a06a45'][i%3],{sd:.25,lw:.7}),a);

/* ================= the hours ================= */
const PX=3.95,GL=3.224,STX=10.2;
// long thin veils of cloud: [x,y,length,height,colour,alpha]…
const veils=L=>L.forEach(([x,y,l,h,c,a])=>{g.save();g.translate(x,y);g.scale(1,h/l);const q=g.createRadialGradient(0,0,0,0,0,l);q.addColorStop(0,rgba(c,a));q.addColorStop(.5,rgba(c,a*.55));q.addColorStop(1,rgba(c,0));g.fillStyle=q;g.fillRect(-l,-l,2*l,2*l);g.restore()});
// one hour of the day: o.sky, o.sun [x,y,r of its light,colour,strength,r of the disc], far/hill/hedge [colour of the air, how much], amb the light on the near things, sunL the sun on them, dx how far the camera has moved
const land=(o,Y,X,dx)=>{dx=dx||0;fl(rectP(-1,-1,20,20),W.lg(0,0,0,Y-.75,o.sky));if(o.veils)veils(o.veils);
  if(o.sun){const [x,y,r,c,a,d]=o.sun;W.glow(x,y,r,c,a);W.glow(x,y,r*.42,c,a);if(d){fl(CIR(x,y,d),o.disc||'!#fffaea')}}
  (o.clouds||[]).forEach(q=>cloud(...q));g.save();g.globalAlpha=.1;g.fillStyle=brushPat();g.fillRect(-1,-1,20,20);g.restore();
  let L=far(dx*.12,Y+.12);W.tint(L,o.far[0],o.far[1]);fog(L,Y-2.4,Y-1.2,o.far[2]||o.far[0],o.far[3]||.5);W.put(L);
  L=hills(X+dx*.3,Y+.28);W.lit(L,o.hAmb||'#ffffff',o.hSun||[]);W.tint(L,o.hill[0],o.hill[1]);fog(L,Y-1.3,Y-.5,o.hill[2]||o.hill[0],o.hill[3]||.45);W.put(L);
  if(o.sun)W.glow(o.sun[0],o.sun[1],o.sun[2]*.85,o.sun[3],o.sun[4]*.45);
  if(o.mist)W.mist(Y-.95,.7,o.mist[0],o.mist[1],5,8);
  L=hedge(X+dx*.6,Y,o.skip||[36]);W.lit(L,o.gAmb||'#ffffff',o.gSun||[]);W.tint(L,o.hedge[0],o.hedge[1]);if(o.hRim)rim(L,...o.hRim);W.put(L);
  if(o.mist)W.mist(Y-.36,.42,o.mist[0],o.mist[1]*.8,7,9);
  L=ground(X+dx,Y,o.px===undefined?PX:o.px);if(o.cut)only(L,-9,o.cut);W.lit(L,o.gAmb||'#ffffff',o.gSun||[]);W.put(L)};
const near=(o,fn)=>{const L=W.layer(fn);W.lit(L,o.amb||'#ffffff',o.sunL||[]);if(o.rim)rim(L,...o.rim);return L};
// things that stand one behind the other: each has its own edge of light, and all of them together cast one shadow
const row=(o,...F)=>{const L=F.map(f=>near(o,f)),d=L[0].getContext('2d');d.save();d.setTransform(1,0,0,1,0,0);L.slice(1).forEach(q=>d.drawImage(q,0,0));d.restore();return L[0]};
const hutAt=(Y)=>tf(7.02,Y-.02,1.75,W.hutArt);
// dust that rolls away over the ground: soft heads in three tones, painted like the clouds of the valley, no line. P: [x,y,rx,ry]…, l: where the light comes from
const puffs=(P,c,a,l,M)=>{const [lx,ly]=l||[-.3,-.95],m=M||Math.max(...P.map(p=>p[3]||p[2])),pa=(k,f,lo)=>{const p=new Path2D();P.forEach(([x,y,r,q])=>{q=q||r;if(q<lo)return;const X=x+lx*k,Y=y+ly*k;p.moveTo(X+r*f,Y);p.ellipse(X,Y,r*f,q*f,0,0,TAU)});return p},L=W.layer(()=>{fl(pa(0,1,0),c[0]);g.globalCompositeOperation='source-atop';fl(pa(m*.2,.97,0),c[1]);fl(pa(m*.5,.82,m*.42),c[2])});W.put(L,{a:a===undefined?1:a})};
// strokes that burst away from a point: [angle in degrees, from, to, width]…
const burst=(x,y,L,c,a)=>{g.save();g.globalAlpha*=a===undefined?1:a;L.forEach(([d,r0,r1,w])=>{const q=d*Math.PI/180,u=Math.cos(q),v=Math.sin(q),m=lerp(r0,r1,.4);fl(PL([x+u*r0,y+v*r0,x+u*m-v*w,y+v*m+u*w,x+u*r1,y+v*r1,x+u*m+v*w,y+v*m-u*w]),c)});g.restore()};
// the way the mallet has come: a few streaks round (x,y), each [radius, from angle, to angle, width]; thin where it began, widest shortly before the end
const streaks=(x,y,S,c,a)=>{const L=W.layer(()=>S.forEach(([r,a0,a1,w])=>{const A=[],B=[],n=20,P=(q,h)=>[x+Math.cos(q)*(r+h),y+Math.sin(q)*(r+h)*.98];for(let i=0;i<=n;i++){const u=i/n,q=lerp(a0,a1,u)*Math.PI/180,h=w*.5*Math.pow(Math.sin(Math.PI*Math.pow(u,1.9)),.8);A.push(P(q,h));B.unshift(P(q,-h))}const p=PL(A.concat(B).flat(),1);p.closePath();const e0=P(a0*Math.PI/180,0),e1=P(a1*Math.PI/180,0);fl(p,W.lg(...e0,...e1,[[0,rgba(c,.1)],[.6,rgba(c,.8)],[1,rgba(c,1)]]))}));W.put(L,{a})};
const chip=(x,y,s,a)=>tf(x,y,s,()=>cel(PL([-.09,-.018,.05,-.03,.1,.004,-.02,.03]),'#dcb37c',{sd:.01,lw:.75}),a);
const SH_='#4c4a6c';
// ---- 1: morning. The last blow, he thinks
const DU=['#c4a578','#dfc698','#f3e2bc'];
const H1={sky:[[0,'#7fa2ae'],[.36,'#b4c8bb'],[.7,'#f1d9ae'],[1,'#ffe3a6']],sun:[1.42,1.36,3.6,'#fff0c2',.85,.21],veils:[[3.6,.75,1.9,.09,'#fff3d6',.6],[1.2,.42,1.5,.07,'#ffeccb',.5],[4.6,1.12,1.3,.06,'#fff0d0',.5]],far:['#cbd0bd',.34,'#f6e0b2',.75],hill:['#dcd7ae',.36,'#f8e4b4',.65],hSun:[[1.6,1.7,4,'#ffe6a8',.5]],hAmb:'#dfe3d6',hedge:['#d9dcb6',.22],gAmb:'#c3ccca',gSun:[[.6,2.4,5.4,'#ffdb98',.7]],mist:['#fbeecb',.4],hRim:[-.4,-1,.04,'#fff2c6',.32],amb:'#cfd4d3',sunL:[[.4,1.7,6.2,'#ffd998',.62]],rim:[-1,-.45,.034,'#fff0c4',.6]};
W.pic('post1',{w:6.45,h:4.1,u:UU},()=>{const o=H1,Y=GL;land(o,Y,STX);
  const G=row(o,()=>bed(1.3,Y),()=>hutAt(Y),()=>fence(PX,Y,-.3,null,1),()=>fence(PX,Y,-.3,null,2));cast(G,Y,1.1,.12,SH_,.5,1.4);W.put(G);
  const P=near(o,()=>{mound(PX,Y+.05,.76,1);post(PX,Y+.08,.545,.03);mound(PX,Y+.05,.76,0,1)});
  const M=near(o,()=>{dw(PX-1.98,Y+.1,1.2,{n:'1',mode:'blow',bend:2,lean:.15,hs:.1,feet:[[-.31,-.05,.46],[.22,0,0]],far:[.715,-.701],near:[.93,-.705],tool:{at:[.6,-.699],a:-1,fn:mallet},head:{x:-.1,r:-.1,eye:'squint',brow:[.015,.1]},beard:.15})}),Hn=near(o,()=>hen(5.38,Y+.3,.74,{f:-1,neck:[-.05,.0,-.27]}));
  cast(P,Y+.1,1.5,.16,SH_,.6,.8);cast(M,Y+.1,1.5,.16,SH_,.6,.9);cast(Hn,Y+.3,1.5,.16,SH_,.6,.8);
  W.dust(22,'#fff4d0',11,{box:[.2,1.4,3.6,3.0],r:.011,a:.5});streaks(PX-1.62,Y-.78,[[1.76,-96,-15,.075],[1.62,-112,-15,.1],[1.5,-86,-15,.06]],'#fffaea',.62);W.put(P);W.put(M);
  puffs([[PX-.44,Y+.075,.085],[PX-.56,Y+.1,.05],[PX-.33,Y+.105,.06,.045],[PX-.68,Y+.115,.026],[PX+.42,Y+.1,.06,.045],[PX+.53,Y+.065,.095],[PX+.66,Y+.1,.05],[PX+.6,Y-.02,.04]],DU,1);
  W.put(near(o,()=>{chip(PX-.4,Y-.7,.9,.8);chip(PX+.42,Y-.74,.8,-.5);chip(PX+.6,Y-.44,.65,.5);chip(PX-.62,Y-.42,.6,-.3)}));
  burst(PX,Y-.43,[[176,.27,.46,.02],[201,.3,.54,.024],[152,.3,.44,.018],[4,.27,.46,.02],[-21,.3,.54,.024],[28,.3,.44,.018]],'#fffbe8',.95);W.put(Hn);
  W.beam(1.42,1.36,Y+.7,.2,2.6,.9,'#fff0c4',.18)});
// ---- 2: he walks off, content, and it has come up again
const H2={sky:[[0,'#74a9bb'],[.5,'#a6cbc9'],[.85,'#dfe2c4'],[1,'#f0e6be']],sun:[2.62,.52,2.6,'#fff8de',.75,.21],clouds:[[.95,.92,.72,3,['#c5d0ca','#dfe4d8','#f6f2e2','#fefaee']],[4.15,.98,.42,4,['#c5d0ca','#dfe4d8','#f6f2e2','#fefaee']]],far:['#bccdc6',.4,'#e2e4ca',.7],hill:['#d0d8b8',.24,'#e6e4c0',.42],hAmb:'#f4f4ec',hedge:['#cfdcc2',.13],gAmb:'#f0f1e8',gSun:[],hRim:[-.2,-1,.035,'#fdfbe2',.3],amb:'#f1f0e8',sunL:[],rim:[.3,-1,.03,'#fffbe8',.55]};
W.pic('post2',{w:6.45,h:4.1,u:UU},()=>{const o=H2,Y=GL;land(o,Y,STX);
  const G=row(o,()=>bed(1.3,Y),()=>hutAt(Y),()=>fence(PX,Y,-.3,null,1),()=>fence(PX,Y,-.3,null,2));cast(G,Y,.3,.13,SH_,.42,.9);W.put(G);
  const P=near(o,()=>{mound(PX,Y+.05,1.04,1);post(PX,Y+.08,1.36,.05);mound(PX,Y+.05,1.04,0,1)});
  const M=near(o,()=>dw(1.36,Y+.1,1.2,{n:'2',f:-1,mode:'carry',up:.015,lean:-.09,feet:[[-.3,-.082,.5],[.25,0,0]],far:[-.215,-.25],near:[.45,-.25],nearA:1.0,tool:{at:[-.215,-.25],a:-119,fn:mallet},head:{r:-.2,eye:'proud',brow:[-.045,-.12],cap:{x:-.01,y:-.015,r:-.05}}}));
  const Hn=near(o,()=>hen(3.33,Y+.24,.74,{f:1,wing:1,legs:'air',up:1.27,beak:.6,eye:'wide',neck:[-.06,-.08,-.12],tilt:-.2}));
  cast(P,Y+.1,.3,.15,SH_,.52,.7);cast(M,Y+.1,.3,.15,SH_,.52,.7);cast(Hn,Y+.22,.3,.15,SH_,.4,1.2);
  const D=[[PX-.5,Y+.03,.12],[PX-.66,Y+.07,.075],[PX-.42,Y-.1,.075],[PX-.36,Y+.09,.09,.06],[PX-.79,Y+.105,.036],[PX+.4,Y+.09,.09,.06],[PX+.54,Y+.03,.13],[PX+.72,Y+.07,.08],[PX+.63,Y-.12,.06],[PX+.87,Y+.1,.04]];
  puffs(D,DU,1);W.put(P);
  W.put(near(o,()=>{[[-.36,-.34,.075,.4],[-.26,-.66,.045,1],[.34,-.42,.08,2],[.46,-.78,.042,.3],[.25,-.95,.03,.7],[-.52,-.2,.042,1.4],[.6,-.24,.05,.9],[-.22,-1.02,.028,.2],[-.44,-.5,.03,1.9],[.3,-.18,.036,2.4]].forEach(([x,y,r,a],i)=>crumb(PX+x,Y+y,r,a,i));W.feather(2.72,Y-1.78,.5,.6,1,'#efe6d2');W.feather(3.5,Y-1.94,.4,-.8,1,'#efe6d2')}));
  W.put(Hn);W.put(M)});
// ---- 3: nose to nose, at noon
const H3={sky:[[0,'#93bcc0'],[.5,'#c4d6c2'],[.85,'#eee3b8'],[1,'#f7e9bc']],sun:[3.95,.44,2.8,'#fffbe8',.85,.23],clouds:[],veils:[[1.2,.75,1.5,.07,'#ffffff',.42],[2.2,.5,1.1,.05,'#ffffff',.35]],far:['#d6dcc6',.46,'#efe6c2',.7],hill:['#dedcb4',.3,'#efe4ba',.5],hAmb:'#fff8e8',hedge:['#dfdfb8',.15],gAmb:'#fff6e4',gSun:[],hRim:[0,-1,.035,'#fffce4',.32],amb:'#fdf5e6',sunL:[],rim:[.1,-1,.034,'#fffdf0',.62]};
W.pic('post3',{w:6.45,h:4.1,u:UU},()=>{const o=H3,Y=GL;land(o,Y,STX);
  const G=row(o,()=>bed(1.3,Y),()=>hutAt(Y),()=>fence(PX,Y,-.3,null,1),()=>fence(PX,Y,-.3,null,2));cast(G,Y,.02,.1,SH_,.45,.6);W.put(G);
  const P=near(o,()=>{mound(PX,Y+.05,1.16,1);post(PX,Y+.08,2.02,.0);mound(PX,Y+.05,1.16)});
  const M=near(o,()=>dw(PX-.83,Y+.1,1.2,{n:'3',mode:'free',lean:.24,feet:[[-.17,0,0],[.12,0,0]],far:[-.42,-.285],near:[.13,-.2],nearEl:1,bend:1.3,nearA:2.2,tool:{at:[-.5,-.285],a:180,back:1,fn:()=>{g.scale(1,-1);mallet()}},head:{r:-.17,eye:'open',brow:[-.135,-.3],cap:{x:-.075,y:-.085,r:-.3}}}));
  const Hn=near(o,()=>hen(PX+.965,Y-.527,.74,{f:-1,neck:[.0,.0,.0]}));
  cast(P,Y+.1,.02,.1,SH_,.55,.5);cast(M,Y+.1,.02,.1,SH_,.55,.5);W.put(P);W.put(M);W.put(Hn)});
// ---- 4: with all he has
const H4={sky:[[0,'#7f99a2'],[.38,'#d3bd98'],[.75,'#f8ce86'],[1,'#ffdc92']],sun:[4.5,1.06,3.2,'#ffe0a0',.85,.22],disc:'!#fff6da',clouds:[[1.05,.62,.66,1,['#ab947f','#d3b48c','#f0d09c','#fbe6ba']]],far:['#d3be98',.42,'#f7d190',.72],hill:['#dcc28a',.32,'#f3cf8a',.52],hAmb:'#f6dcb4',hedge:['#dcc286',.16],gAmb:'#ecd4aa',gSun:[[4.6,2,5,'#ffca80',.35]],hRim:[.5,-1,.035,'#ffeab0',.34],amb:'#ecd6b4',sunL:[[5,1,6,'#ffc678',.35]],rim:[.8,-.7,.034,'#fff0c0',.64]};
W.pic('post4',{w:6.45,h:4.1,u:UU},()=>{const o=H4,Y=GL;land(o,Y,STX);
  const lean=x=>.13*Math.sign(x)*Math.max(0,1-Math.abs(x)/2.8);
  const G=row(o,()=>bed(1.3,Y,[.1,.3,.05,.17]),()=>hutAt(Y),()=>fence(PX,Y,-.3,lean,1),()=>fence(PX,Y,-.3,lean,2));cast(G,Y,-.6,.12,SH_,.45,.9);W.put(G);
  const D=['#b8976a','#dcc194','#f3e2b8'],Q=Y+.15,X=v=>PX+v,LI=[.24,-.4];
  // the ring of dust rolls away: high at its two ends, thin in front of the hole and behind it
  const RT=[[.98,-.11,.18],[1.17,-.05,.14],[.8,-.04,.13],[1.1,-.27,.11],[.92,-.25,.085],[1.33,-.02,.09],[.66,.01,.1,.07],[1.27,-.19,.075],[1.47,.025,.045],[1.21,-.36,.05],[1.187,-.19,.06],[.54,.05,.1,.05]].map(([a,b,r,q])=>[X(a),Q+b,r,q]),LT=[[-.94,-.1,.17],[-1.13,-.06,.15],[-1.03,-.27,.115],[-.77,-.01,.12,.1],[-1.31,-.01,.1],[-.86,-.23,.08],[-1.22,-.21,.08],[-1.47,.02,.05],[-1.12,-.38,.05],[-1.143,-.23,.06],[-.63,.035,.11,.06],[-1.38,-.12,.045]].map(([a,b,r,q])=>[X(a),Q+b,r,q]);
  puffs([[X(-.66),Q-.09,.16,.075],[X(-.48),Q-.125,.13,.045],[X(-.31),Q-.145,.11,.024],[X(.27),Q-.145,.11,.022],[X(.44),Q-.13,.12,.04],[X(.62),Q-.09,.16,.07]],D,1,LI,.18);
  // the hole: nothing else is left of the post
  cel(EL(PX,Q,.27,.085),'#8d5938',{sd:.03,lw:.95});fl(ELL(PX,Q-.004,.19,.056),'!#120a08');stk(ELL(PX,Q-.004,.19,.056),.9);
  const M=near(o,()=>dw(PX-2.24,Y-1.12,1.2,{n:'4',mode:'blow',fly:1,lean:1.2,feet:[[-.26,.2,.7],[.2,.17,.25]],far:[.765,-.04],near:[.945,.1],tool:{at:[.74,-.06],a:38,fn:mallet},head:{x:-.09,y:-.01,r:-.56,eye:'wide',brow:[-.07,0],cap:{x:.13,y:-.42,r:.36}},beard:.1}));
  streaks(PX-1.79,Y-.6,[[1.78,-116,-28,.09],[1.6,-128,-26,.12],[1.44,-104,-24,.07]],'#fff8e2',.55);cast(M,Y+.1,-.6,.12,SH_,.42,1);W.put(M);
  puffs([...LT,[X(-.46),Q+.08,.13,.04],[X(-.27),Q+.105,.12,.026],[X(.3),Q+.108,.13,.026],[X(.42),Q+.085,.12,.038],...RT],D,1,LI);
  W.put(near(o,()=>{hen(5.22,Y-.66,.74,{f:1,wing:.95,legs:'air',up:.2,beak:1,eye:'wide',neck:[.03,-.02,.1],tilt:-.3});hen(.66,Y+.34,.74,{f:-1,wing:.75,legs:'run',up:.12,beak:.8,eye:'wide',neck:[.08,.03,.15],tilt:.1});[[3.35,-2.55,.5,.4],[4.72,-1.75,.45,-.6],[5.75,-1.7,.36,.3],[4.02,-2.2,.38,-1.0]].forEach(([x,y,z,a])=>W.feather(x,Y+y,z,a,1,'#efe6d2'));
    [[.5,-.66,.07,1],[.2,-1.0,.045,2],[.74,-.5,.05,.3],[.36,-1.35,.034,1.2],[.58,-1.04,.034,.1],[.08,-.62,.04,.6],[-.02,-1.22,.026,1.6]].forEach(([x,y,r,a],i)=>crumb(PX+x,Y+y,r,a,i))}))});
/* ================= 5: his ear at the hole ================= */
// the same man from the front, the middle of his head at 0,0, upright (own units). o.beard draws the beard (it lies where it falls, so whoever calls it knows how)
const faceF=o=>{const capc='#6e4e34';
  [-1,1].forEach(d=>{cel(SP([d*.28,-.05,d*.345,-.095,d*.4,-.04,d*.385,.05,d*.325,.095,d*.28,.07]),SKIN,{sd:.02,sc:SKSH,lw:.9});stk(SO([d*.33,-.045,d*.362,-.012,d*.335,.04]),.5,'#94604a')});
  cel(SP([-.3,-.18,-.325,.0,-.29,.16,-.14,.27,.14,.27,.29,.16,.325,.0,.3,-.18,.17,-.31,0,-.34,-.17,-.31]),SKIN,{sd:.08,dx:-.5,sc:SKSH,lw:1.1});
  [-1,1].forEach(d=>fl(EL(d*.21,.075,.062,.038),'rgba(196,96,86,.36)'));
  // his eyes: as wide as they go
  [-1,1].forEach((d,i)=>{const x=d*.15,y=-.036,e=new Path2D();e.ellipse(x,y,.05,.067,d*.06,0,TAU);fl(e,EYEC);fl(CIR(x+(o.gx||.016),y-.026+(o.gy||0),.0145),'#f6ead2');stk(SO([x-.045+d*.012,y+.086,x+d*.012,y+.096,x+.045+d*.012,y+.084]),.5,'#9a6650')});
  // the brows have gone up as far as there is forehead
  cel(SP([-.055,-.128,-.085,-.18,-.155,-.206,-.235,-.186,-.282,-.13,-.22,-.146,-.155,-.156,-.1,-.138]),GREY,{sd:.02,lw:.9});cel(SP([.055,-.135,.085,-.192,.16,-.22,.242,-.194,.282,-.134,.22,-.152,.155,-.165,.1,-.146]),GREY,{sd:.02,lw:.9});
  o.beard();
  // a small round mouth between the moustache and the beard
  fl(EL(.0,.236,.05,.042),'#4a2a22');stk(EL(.0,.236,.05,.042),.7);
  const mc=sh(GREY,.07);if(o.low)hairPiece(SP([.0,.115,.07,.112,.135,.13,.182,.16,.196,.2,.172,.262,.132,.325,.088,.37,.076,.335,.1,.29,.096,.25,.05,.22,.0,.2]),mc,[[.05,.14,.105,.175,.11,.23],[.11,.145,.15,.18,.145,.25]],{d:.035});[-1,1].forEach(d=>{if(o.low&&d>0)return;const q=a=>a.map((v,i)=>i%2?v:v*d);hairPiece(SP(q([.0,.115,.07,.11,.15,.14,.215,.185,.265,.23,.312,.235,.3,.272,.24,.292,.165,.282,.095,.25,.045,.215,.0,.2])),mc,[q([.05,.14,.11,.185,.135,.24]),q([.11,.15,.175,.195,.205,.262])],{on:o.on,d:.035})});
  cel(SP([-.125,.034,-.092,-.045,-.01,-.076,.082,-.05,.126,.03,.11,.108,.03,.15,-.07,.142,-.115,.1]),SKIN,{sd:.04,dx:-.4,sc:SKSH,lw:1});fl(EL(.02,.064,.06,.04),'rgba(190,96,86,.42)');
  // the cap has slid back; its peak, and the lamp in the middle of it
  g.save();g.translate(0,-.035);const cap=SP([-.36,-.2,-.385,-.32,-.31,-.47,-.12,-.55,.1,-.552,.3,-.475,.385,-.33,.36,-.2,.19,-.262,0,-.28,-.19,-.262]);cel(cap,capc,{sd:.06,dx:-.6,lw:1.05});g.save();g.clip(cap);stitch(SO([-.27,-.23,-.25,-.39,-.15,-.55]),'#d8c39a',.34,.02);stitch(SO([.27,-.23,.25,-.39,.15,-.55]),'#d8c39a',.34,.02);g.restore();
  cel(SP([-.405,-.17,-.31,-.245,-.12,-.285,.12,-.285,.31,-.245,.405,-.17,.33,-.162,.15,-.212,0,-.222,-.15,-.212,-.33,-.162]),sh(capc,.03),{sd:.03,lw:1.05});
  cel(RPB([-.05,-.255,.05,-.255,.045,-.3,-.045,-.3],.01,.02,2),'#8a5f2e',{sd:.01,lw:.8});cel(CIR(0,-.385,.108),'#b8813c',{sd:.03,dx:-.5,lw:.95});const q=g.createRadialGradient(-.015,-.4,0,0,-.385,.074);q.addColorStop(0,'!#fff8dc');q.addColorStop(.7,'!#ffe6a0');q.addColorStop(1,'!#f6cc74');fl(CIR(0,-.385,.074),q);stk(CIR(0,-.385,.074),.6);g.restore()};
// he lies on his belly, his ear at (x,y)
const lying=(x,y,s,o)=>tf(x,y,s,()=>{o=o||{};const th=o.th||.86,ex=.385,c=Math.cos(th),n=Math.sin(th),C=[-ex*c,-ex*n+.004],W0=(a,b)=>[C[0]+a*c-b*n,C[1]+a*n+b*c];
  // his boots: the near one stands on its toe, the other one has gone up in the air
  limb([-1.3,-.28,-1.56,-.2,-1.62,-.46],.13,PANTS,sh(PANTS,.15));dwBoot(-1.69,-.6,BOOTC,1,2.72);
  limb([-1.28,-.2,-1.46,-.18,-1.58,-.19],.13,sh(PANTS,-.04),sh(PANTS,.15));dwBoot(-1.65,-.212,BOOTC,0,1.5);
  // the coat, lying: broad behind, flat on the ground in front
  const T=SP([-1.395,-.46,-1.37,-.62,-1.26,-.7,-1.06,-.7,-.86,-.67,-.68,-.62,-.5,-.52,-.4,-.3,-.5,-.08,-.7,-.0,-1.0,.004,-1.25,.0,-1.4,-.03,-1.425,-.22]),CG=celGr(T._bb||[-1.42,-.7,-.4,.0],COAT,{});cel(T,COAT,{sd:.08,dx:.3,lw:1.05});g.save();g.clip(T);stitch(SO([-1.46,-.36,-1.16,-.39,-.9,-.385]),'#e0c8a0',.36,.024);cord(SO([-1.23,-.78,-1.205,-.5,-1.21,-.25,-1.235,.04]),.082,'#4e3424');g.restore();ink(T,1.05);
  // the beard falls from his cheeks to the ground and spreads there
  const up=[W0(-.318,-.03),W0(-.265,.055),W0(-.15,.1),W0(0,.115),W0(.15,.1),W0(.265,.055),W0(.318,-.03)],B=SP([...up.flat(),-.03,-.015,-.16,.0,-.3,.002,-.44,.0,-.58,.003,-.555,-.07,-.67,-.1,-.6,-.18,-.7,-.255,-.615,-.31,-.665,-.41,-.56,-.44,-.545,-.535,-.46,-.55],.8);
  const bd=()=>{cel(B,GREY,{sd:.06,dx:-.2,lw:1.05});[[-.485,-.4,-.53,-.366,-.575,-.33],[-.4,-.32,-.5,-.26,-.6,-.22],[-.34,-.19,-.44,-.13,-.56,-.1],[-.24,-.08,-.33,-.045,-.44,-.03]].forEach(a=>stk(SO(a),.5,sh(GREY,.22)))};
  tf(C[0],C[1],1,()=>faceF({gx:-.012,gy:.004,on:null,low:1,beard:()=>{g.save();g.rotate(-th);g.translate(-C[0],-C[1]);bd();g.restore()}}),th);
  // his near arm comes out of the coat; the hand lies on the ground beside the hole, so that he can feel it too
  {const S=[-.9,-.35],N=[-.49,-.08],dx=N[0]-S[0],dy=N[1]-S[1],d=Math.hypot(dx,dy),go=Math.max(0,d-AL),A=[S[0]+dx/d*go,S[1]+dy/d*go];limb([A[0],A[1],A[0]+.115,-.12,N[0],N[1]],.15,COAT,sh(COAT,.16));{const e=EL(A[0]-.012,A[1]-.032,.088,.064,.4);fl(e,CG);g.save();g.globalAlpha*=.28;g.fillStyle=brushPat();g.fill(e);g.restore()}fist(N[0],N[1],.115,.16,GLOVE,0)}
  if(o.over)o.over()});
// ---- the earth, cut open: from the line P (its upper edge) down to the lower edge of the picture. It ends in the colour with which the page goes on
const EARTH='58,42,36';
const section=(P,y0,H)=>{const pt=[...P,7.6,H+1,-1,H+1],p=PL(pt,1);p.closePath();p._bb=[-1,y0,7.6,H+1];g.save();g.clip(p);
  g.fillStyle=W.lg(0,y0,0,H,[[0,'#8f5836'],[.1,'#7d4a30'],[.26,'#65402e'],[.5,'#513529'],[.78,'#412d25'],[1,'#3a2a24']]);g.fillRect(-1,y0-1,9,H-y0+3);
  // layers of unlike earth, each with an edge of its own
  [[.3,.42,.07,'#a5673f',.32],[.86,.3,.12,'#4f2f22',.34],[1.3,.62,.1,'#74492f',.26],[2.1,.34,.15,'#38241d',.4],[2.62,.5,.12,'#5d3d2f',.24]].forEach(([d,t,h,c,a],i)=>{const w=earthWave(-1,8,1.3,y0+d,31+i*17,.4,h,.5),v=earthWave(-1,8,1.1,y0+d+t,77+i*13,.4,h*1.4,.5);fl(waveBand(w,v),rgba(c,a))});
  // roots of the tree that stands behind him
  tf(.82,y0,1,()=>{W.root([.72,.52,1.02,.72,1.42,.78,1.68,1.0],.065,'#8a6242');W.root([.7,.8,.48,1.02,.42,1.36,.26,1.56],.055,'#8a6242');W.root([.62,-.1,.74,.3,.66,.72,.86,1.12,1.12,1.42,1.2,1.86],.12,'#8a6242')});
  // stones as they lie: a few together, some alone, bigger ones deeper
  const R=mulb(14);[[.62,.5,.06],[.36,.86,.1],[2.62,.46,.05],[3.02,.52,.055],[4.86,.5,.07],[5.02,.62,.045],[5.4,1.0,.09],[3.74,1.06,.13],[4.05,1.17,.06],[3.48,1.2,.05],[6.2,.62,.055],[6.24,1.5,.12],[2.6,1.42,.07],[.62,1.7,.15],[.9,1.88,.065],[4.92,1.86,.11],[5.1,2.02,.055],[2.5,2.1,.09],[3.3,2.22,.17],[3.7,2.35,.075],[5.52,2.5,.08],[1.1,2.52,.12],[2.4,2.62,.08],[4.3,2.6,.13],[6.18,2.5,.07],[.16,2.92,.14],[5.1,2.96,.1],[3.0,2.98,.09]].forEach(([x,d,r],i)=>soilStone(x,y0+d,r,R,['#a99a86','#97897b','#8c8075'][(i*5)%3]));
  tf(4.38,y0+.86,.82,()=>soilShell(0,0,2.1));tf(2.92,y0+1.72,.7,()=>fishBones(0,0,mulb(5)),.35);
  for(let i=0;i<120;i++){const x=R()*6.6,y=y0+.1+R()*(H-y0-.4),r=.009+R()*.018;fl(EL(x,y,r*1.5,r,R()*3),R()<.6?'rgba(36,22,16,.38)':'rgba(190,140,100,.25)')}
  g.globalAlpha*=.4;g.fillStyle=brushPat();g.fillRect(-1,y0-1,9,H-y0+3);g.restore();
  // deeper down it gets dark: what lies there is only just to be seen, and at the edge there is nothing but earth
  g.save();g.clip(p);g.fillStyle=W.lg(0,y0+.9,0,H,[[0,`!rgba(${EARTH},0)`],[.5,`!rgba(${EARTH},.42)`],[.86,`!rgba(${EARTH},.9)`],[.985,`!rgba(${EARTH},1)`],[1,`!rgba(${EARTH},1)`]]);g.fillRect(-1,y0,9,H-y0+3);g.restore();return p};
// the hole seen from the side: a thin black line as far as one can see. Its middle is x all the way; where a stone was in the way it is a little narrower
const shaft=(x,y0,y1)=>{const A=[],B=[],n=64,R=mulb(8);let a=0,b=0;for(let i=0;i<=n;i++){const u=i/n,y=y0+(y1-y0)*u,m=.036+(u<.03?(.03-u)*1.3:0);a=a*.55+(R()-.5)*.011;b=b*.55+(R()-.5)*.011;A.push([x-m-a,y]);B.unshift([x+m+b,y])}const p=PL(A.concat(B).flat(),1);p.closePath();g.save();g.lineWidth=.022;g.lineJoin='round';g.strokeStyle='rgba(38,22,16,.55)';g.stroke(p);g.restore();fl(p,'!#120a08');
  g.save();g.lineWidth=.013;g.strokeStyle=W.lg(0,y0,0,y1,[[0,'rgba(232,166,108,.8)'],[.45,'rgba(180,120,84,.35)'],[1,'rgba(150,104,76,0)']]);g.stroke(PL(B.map(([a,b])=>[a+.014,b]).flat(),1));g.restore()};
// one little hop of dust: P its heads [x,y,rx,ry]…, all of them still at the ground, C the crumbs over it [x,y,r]…
const hop=(x,y,P,C)=>{puffs(P.map(([a,b,q,z])=>[x+a,y+b,q,z||q]),['#b07c50','#e9c391','#f8e0b4'],1,0,.1);C.forEach(([a,b,q],i)=>fl(EL(x+a,y+b,q*1.15,q,i),'#5e3420'))};
const H5={sky:[[0,'#66789a'],[.3,'#a78c9c'],[.56,'#e09f80'],[.8,'#f8bf7a'],[1,'#ffdc92']],sun:[4.16,1.12,3.6,'#ffc67c',.95,.25],disc:'!#fff0c4',veils:[[1.6,.8,2.2,.075,'#f3b48e',.6],[5.2,.46,1.8,.06,'#eba890',.5],[2.7,1.16,1.3,.05,'#ffd7a0',.55]],far:['#c99a88',.5,'#f6bd84',.75],hill:['#c98f68',.42,'#f0b070',.6],hAmb:'#e8b494',hSun:[[4.2,1.4,3,'#ffb866',.4]],hedge:['#b98254',.24],gAmb:'#c49a90',gSun:[[4.2,1.8,4.4,'#ffb460',.66]],mist:['#ffd49a',.3],hRim:[.2,-1,.035,'#ffd58c',.42],amb:'#c6a2a0',sunL:[[4.2,1.3,4.6,'#ffb260',.62],[5.7,2.55,1.3,'#ffd9a8',.3]],rim:[-.15,-1,.027,'#ffc684',.62],px:'none'};
const DX=5.89-PX;
W.pic('post5',{w:6.45,h:6.6,u:UU},()=>{const o=H5,Y=2.72,CY=Y+.31,HX=5.89;land(o,Y,STX,-DX);
  // the fence has not forgotten the blow
  const bend=x=>.05*Math.sign(x)*Math.max(0,1-Math.abs(x)/1.6);
  const G=row(o,()=>bed(1.3+DX,Y),()=>fence(HX,Y,-.3,bend,1),()=>fence(HX,Y,-.3,bend,2));cast(G,Y,-.25,.3,'#5a3a5c',.55,.8);W.put(G);
  W.put(near(o,()=>[[.42,.17,.05],[1.12,.2,.035],[1.5,.13,.028],[4.32,.12,.03],[.95,.12,.026]].forEach(([x,d,r],i)=>cel(EL(x,Y+d,r*1.5,r),i%2?'#c9ae88':'#b89b75',{sd:r*.4,lw:.6}))));
  // the mallet leans against the fence: he has given up on it
  const T=near(o,()=>tf(2.31,Y+.1-.262,1.2,()=>{g.rotate(.2);g.rotate(Math.PI/2);g.translate(-LM,0);mallet()}));cast(T,Y+.1,-.28,.26,'#4a2c4c',.5,.8);W.put(T);
  // the cut: the path ends right at the depth of the hole
  const P=[];{const R=mulb(5);for(let x=-1;x<=7.6;x+=.17)P.push(x,CY+(Math.abs(x-HX)<.25?0:(R()-.5)*.035))}
  W.put(W.layer(()=>{section(P,CY,6.6);stk(PL(P,1),1.05)}));
  const M=near(o,()=>{g.beginPath();g.rect(-2,-2,12,CY+2.006);g.clip();lying(HX-.02,CY+.012,1.2)});cast(M,CY,-.3,.12,'#4a2c4c',.36,1);W.put(M);
  W.put(W.layer(()=>{g.beginPath();g.rect(HX-2.1,0,2.04,9);g.clip();stk(PL(P,1),1.05)}));
  shaft(HX,CY-.01,6.7);
  // a thread of light far down in it: there the page goes on
  if(W.postThread!==false){const L=W.layer(()=>{g.strokeStyle=W.lg(0,4.5,0,6.6,[[0,'!rgba(255,222,146,0)'],[.6,'!rgba(255,222,146,.3)'],[1,'!rgba(255,222,146,.62)']]);g.lineWidth=.028;g.stroke(PL([HX,4.4,HX,6.7],1))});W.put(L,{op:'screen',blur:3.5,a:.55});W.put(L)}
  W.put(near(o,()=>hen(HX-1.195,CY-.832,.76,{f:1,tilt:.16,neck:[.2,.2,.5],bow:[.42,-.5],eye:'wide'})));
  hop(HX+.25,CY+.006,[[-.05,-.027,.04],[.03,-.043,.06],[-.02,-.098,.036]],[[.05,-.16,.013],[.1,-.118,.011]]);
  hop(HX+.415,CY+.006,[[-.028,-.017,.027],[.02,-.025,.036],[-.004,-.062,.021]],[[-.012,-.112,.011],[.036,-.096,.01]]);
  hop(HX+.506,CY+.006,[[-.012,-.01,.017],[.012,-.014,.021]],[[.004,-.062,.01]])});
// the planes, the props and the hours of this garden, for whoever paints it again (start/paint/land.js)
W.postKit={far,hills,hedge,ground,land,near,row,only,fog,cast,rim,cloud,picket,fence,bed,hutAt,post,mound,crumb,puffs,section,shaft,veils,hours:[H1,H2,H3,H4,H5],FL,FR,PX,GL,STX};
})();1
