// "play": what he sees on his phone while he plays, in the hall of the Hundred Windows. 5.57 x 12.06 units, u 70.
// Evaluated after base.js, kit.js, hollow.js, lib_wash.js, lib_bucket.js, lib_wild.js, lib_bed.js, folk.js, top.js, m_hall.js
(()=>{const W=window.W1;
const COAT='#82483a',PANTS='#4e3e30',BOOTS='#6e4e36',GLOVE='#8a6040',BC='#b4aa9c',AL=.42;
// an open mitten that reaches for something; its frame is that of the game's fist (ang: from the elbow to the hand)
W.openHand=(x,y,r,ang,c)=>tf(x,y,r,()=>{const cf=sh(c,.13);
  const cuff=SP([-1.22,-.6,-.86,-.74,-.6,-.68,-.56,0,-.62,.7,-.88,.76,-1.2,.62,-1.3,0]);cel(cuff,cf,{sd:.12,lw:.95});stk(SO([-.9,-.6,-.86,0,-.9,.6]),.32,sh(cf,.18));
  const th=SP([-.42,-.42,-.3,-.86,-.02,-1.22,.28,-1.24,.36,-.98,.16,-.72,.12,-.36]);cel(th,c,{sd:.14,dx:.3,lw:.9});
  const hp=SP([-.74,-.56,-.2,-.72,.36,-.66,.86,-.56,1.26,-.3,1.34,.06,1.12,.36,.66,.58,.1,.74,-.58,.62,-.8,0]);cel(hp,c,{sd:.24,dx:.35,lw:.95});g.save();g.clip(hp);
  stk(SO([1.36,-.12,.96,-.12,.66,-.06]),.4,sh(c,.24));stk(SO([1.24,.2,.9,.2,.62,.2]),.4,sh(c,.24));stk(SO([-.24,-.44,.0,-.3,.12,-.08]),.34,sh(c,.2));g.restore();ink(hp,.95)},ang);
// the miner in the air. (0,0) is the ground he would stand on, s his size. v: the pose
W.leap=(x,y,s,v)=>tf(x,y,s,()=>{const {L,SX,SY,nod,B,ta,N,near:nl,far:fl2,sw}=v;
  const body=fn=>{g.save();g.translate(0,-.14);g.rotate(L);g.scale(SX,SY);g.translate(0,.14);fn();g.restore()};
  // the game's own arm: one length, one piece; when the hand is further off, the shoulder goes along
  const reach=(S,X,Y,back,el)=>{let dx=X-S[0],dy=Y-S[1],d=Math.hypot(dx,dy)||1e-6;const go=Math.min(Math.max(0,d-AL),back?.42:.16);S=[S[0]+dx/d*go,S[1]+dy/d*go];let nx=-dy/d,ny=dx/d;d-=go;if(nx*(el?-.6:.6)+ny*.8<0){nx=-nx;ny=-ny}const b=d<AL?Math.sqrt(AL*AL-d*d)*.42+.03:.03,ex=(S[0]+X)/2+nx*b,ey=(S[1]+Y)/2+ny*b;limb([S[0],S[1],ex,ey,X,Y],.15,back?sh(COAT,.08):COAT,sh(COAT,.16));return Math.atan2(Y-ey,X-ex)};
  // the arm behind him, with the pick
  body(()=>{const a=reach([-.24,-.42],B[0],B[1],1,1);tf(B[0]+Math.cos(ta)*(v.gr||0),B[1]+Math.sin(ta)*(v.gr||0),1,()=>toolArt('pick'),ta);fist(B[0],B[1],.118,a+(v.fa||0),GLOVE,0)});
  // the dark lining of the coat, seen from below
  body(()=>cel(SP(v.lin),'#4a2a26',{sd:0,lw:1}));
  // the leg that has just pushed off, stretched out behind; the knee he draws up
  {const [hx,hy,kx,ky,ax,ay,bx,by,r]=fl2;limb([hx,hy,kx,ky,ax,ay],.135,PANTS,sh(PANTS,.15));dwBoot(bx,by,BOOTS,1,r)}
  {const [hx,hy,kx,ky,ax,ay,bx,by,r]=nl,P=sh(PANTS,-.05);limb([hx,hy,(hx+kx)/2,(hy+ky)/2-.01,kx,ky,ax,ay],.17,P,sh(PANTS,.12));dwBoot(bx,by,BOOTS,0,r)}
  body(()=>{const T=SP(v.coat);cel(T,COAT,{sd:.08,dx:-.6,lw:1.05});g.save();g.clip(T);stitch(SO(v.seam),'#e0c8a0',.36,.024);cord(SO(v.belt),.082,'#4e3424');(v.folds||[]).forEach(a=>stk(SO(a),.5,sh(COAT,.2)));g.restore();ink(T,1.05);
    // the arm that reaches for the ledge
    const a=reach([.24,-.42],N[0],N[1],0,0);if(v.open!==undefined)W.openHand(N[0],N[1],.115,a+v.open,GLOVE);else fist(N[0],N[1],.12,a,GLOVE,0);
    // his head, thrown back a little: he looks where he wants to go
    g.save();g.translate(0,-.5);g.rotate(nod);g.translate(0,.5);const hx=0,hy=-.78,fy=hy+.045;
    const H=SP([hx-.3,hy+.05,hx-.32,hy-.14,hx-.22,hy-.29,hx-.02,hy-.33,hx+.2,hy-.29,hx+.33,hy-.14,hx+.36,hy+.06,hx+.3,hy+.2,hx+.05,hy+.25,hx-.2,hy+.2]);cel(H,SKIN,{sd:.08,dx:-.7,sc:SKSH,lw:1.1});
    cel(SP([hx-.27,hy+.0,hx-.2,hy-.05,hx-.16,hy+.03,hx-.18,hy+.11,hx-.25,hy+.12]),SKIN,{sd:.02,sc:SKSH,lw:.85});stk(SO([hx-.245,hy+.0,hx-.21,hy+.04,hx-.24,hy+.08]),.5,'#94604a');
    fl(EL(hx+.24,fy+.06,.07,.04),'rgba(196,96,86,.3)');dwarfEye(hx+.13,fy-.056,v.eye||'open',2);
    // the beard lags behind him
    const bend=(X,Y)=>{const t=Math.max(0,Y-(fy+.1))/.5;return[X+sw*t**1.35,Y-.12*Math.abs(sw)*t*t]},Lb=.58,bd=[hx-.26,fy+.02,hx+.02,fy+.1,hx+.3,fy+.04,hx+.43,fy+.15,hx+.41,fy+Lb*.5,hx+.376,fy+Lb*.8,hx+.3,fy+Lb*.94-.008,hx+.23,fy+Lb*.83,hx+.16,fy+Lb+.004,hx+.07,fy+Lb*.86,hx-.01,fy+Lb*.97-.006,hx-.08,fy+Lb*.82,hx-.152,fy+Lb*.88,hx-.23,fy+Lb*.68,hx-.28,fy+Lb*.42],bq=[];for(let i=0;i<bd.length;i+=2)bq.push(...bend(bd[i],bd[i+1]));
    const BD=SP(bq);cel(BD,BC,{sd:.06,dx:-.6,lw:1.05});[[-.1,.16,-.12,.5,-.1,.7],[.06,.2,.09,.5,.075,.74],[.22,.2,.25,.5,.22,.7]].forEach(([a,b2,c2,d2,e2,f2])=>stk(SO([...bend(hx+a,fy+b2),...bend(hx+c2,fy+d2*Lb),...bend(hx+e2,fy+f2*Lb)]),.5,sh(BC,.22)));
    dwarfMust(hx,fy,sh(BC,.07),BD);const nx=hx+.34,ny=fy+.04;cel(SP([nx-.1,ny-.06,nx+.0,ny-.12,nx+.12,ny-.06,nx+.15,ny+.05,nx+.08,ny+.13,nx-.04,ny+.13,nx-.11,ny+.05]),SKIN,{sd:.04,dx:-.4,sc:SKSH,lw:1});fl(EL(nx+.05,ny+.04,.06,.04),'rgba(190,96,86,.38)');
    cel(SP([hx-.05,hy-.085,hx+.06,hy-.135,hx+.2,hy-.115,hx+.27,hy-.055,hx+.17,hy-.035,hx+.08,hy-.055,hx-.03,hy-.04]),BC,{sd:.02,lw:.9});
    if(v.at){const m=g.getTransform().transformPoint(new DOMPoint(hx+.42,hy-.33)),b=v.at;b.x=m.x/(W.view.u*W.D);b.y=m.y/(W.view.u*W.D)}
    dwarfHat({},hx,hy,0);g.restore()})});
W.leapPose={L:.24,SX:.97,SY:1.04,nod:-.33,B:[-.55,-.53],ta:-2.34,gr:.1,N:[.75,-.62],open:-.25,sw:-.18,
   lin:[-.64,-.1,-.4,-.14,-.1,-.2,.1,-.22,.3,-.26,.34,-.2,.16,-.03,-.02,.045,-.2,.06,-.36,.035,-.5,.05,-.6,.035,-.64,-.02],
   coat:[-.71,-.13,-.56,-.18,-.4,-.25,-.27,-.4,-.14,-.55,.02,-.58,.17,-.54,.27,-.43,.35,-.35,.43,-.28,.33,-.2,.15,-.09,-.05,-.02,-.2,.005,-.31,-.035,-.43,-.03,-.52,.02,-.62,.0,-.7,-.05,-.735,-.11],
   seam:[-.02,-.56,.0,-.3,.05,-.02],belt:[-.42,-.27,-.3,-.225,-.14,-.215,.02,-.228,.25,-.27,.5,-.34],folds:[[.3,-.31,.22,-.23,.17,-.14],[-.3,-.17,-.42,-.12,-.52,-.03],[-.22,-.16,-.27,-.09,-.27,-.035]],
   near:[.08,-.1,.44,-.14,.43,-.05,.47,.14,-.18],far:[-.08,-.1,-.16,.07,-.25,.2,-.42,.32,1.2]};
// the game's rat with a pot on its head: P.pot [kind, x, y, turn, size, colour] sits in the head's own frame, whatever the pose
W.pRat=(x,y,s,face,P)=>{const h0=ratHead;ratHead=(Q,c)=>{h0(Q,c);if(P.pot)W.pot(P.pot[1],P.pot[2],P.pot[4]||1,P.pot[3],P.pot[0],{c:P.pot[5]});if(P.on)P.on()};try{W.beast(ratArt,x,y,s,face,P)}finally{ratHead=h0}};
// somebody ducks behind his window sill: the head goes first, the cap comes after it. (x,y) the sill's edge under his chin, f where he looks, k how far he is down already
W.duck=(x,y,s,f,cap,k)=>tf(x,y+(k||0)*s,s,()=>{g.scale(f,1);const fur='#75604f',fur2=sh(fur,.12),B='#e4dac2';
  // the tail of his cap is still up where his head has been
  const stripe=(p,Q)=>{g.save();g.clip(p);Q.forEach(q=>{g.lineWidth=.058;g.strokeStyle='#d3c7a8';g.lineCap='butt';g.stroke(SO(q))});g.restore()};
  const tail=SP([-.21,-.27,-.21,-.44,-.13,-.62,-.01,-.76,.13,-.815,.24,-.775,.27,-.715,.18,-.7,.1,-.645,.055,-.55,.07,-.43,.14,-.3]);cel(tail,cap,{sd:.05,dx:.4,lw:1});stripe(tail,[[-.24,-.47,-.08,-.46,.1,-.4],[-.17,-.64,-.04,-.58,.08,-.55],[-.02,-.82,.06,-.72,.14,-.65],[.17,-.85,.19,-.76,.18,-.68]]);
  const Hd=SP([-.2,.05,-.26,-.1,-.17,-.24,.02,-.27,.2,-.2,.36,-.11,.44,-.09,.45,-.02,.3,.05,.08,.12,-.08,.12]);cel(Hd,fur,{sd:.05,dx:-.4,sc:fur2,lw:1});g.save();g.clip(Hd);fl(SP([.24,-.3,.52,-.2,.52,.05,.27,.1,.2,-.04]),'#a58f82');[[-.16,-.06,-.12,-.01],[-.08,-.13,-.04,-.08]].forEach(a=>stk(SO(a),.4,fur2));g.restore();ink(Hd,1);moleNose(.445,-.07,.055);
  fl(CIR(.135,-.115,.034),OUT);fl(CIR(.147,-.127,.0115),'#efe3cb');stk(SO([.07,-.185,.125,-.21,.185,-.19]),.7);
  g.save();g.clip(tail);stk(SO([-.12,-.38,-.07,-.52,.01,-.64]),.5,sh(cap,.24));g.restore();ink(tail,1);
  cel(RPB([-.255,-.21,-.11,-.31,.03,-.345,.175,-.315,.165,-.235,.03,-.265,-.09,-.235,-.225,-.135],.025,.01,3),B,{sd:.012,lw:.85});cel(CIR(.285,-.7,.06),B,{sd:.015,lw:.8})});
// a paw of a mole over an edge: three claws hang down in front
W.sillPaw=(x,y,s,a)=>tf(x,y,s,()=>{[-.5,0,.5].forEach((q,i)=>tf(q*.085,.03,1,()=>cel(SP([-.02,-.01,-.017,.07,.0,.105+.01*(i===1),.017,.07,.02,-.01]),'#e6dcc8',{sd:0,lw:.6}),-q*.3));cel(SP([-.09,.0,-.075,-.05,.0,-.07,.075,-.05,.09,.0,.075,.045,.0,.055,-.075,.045]),'#cf9a88',{sd:.015,lw:.85})},a);
// a level ledge of boards, seen from the front and a little from above: one sees their ends. (x0..x1) at y; o.beam [x0,x1] what carries them, o.br [[x wall, y wall, x beam]] its props
W.ledge=(x0,x1,y,seed,o)=>{o=o||{};const R=mulb(seed),h=o.h||.13,c='#9a7450',bm=o.beam||[x0+.08,x1-.08];
  (o.br||[]).forEach(([wx,wy,bx,w])=>plank(wx,wy,bx,y+h+.13,w||.13,'#7d5a3e',{sd:.03,lw:.9}));
  const by=y+h+.075;cel(RPB([bm[0],by-.075,bm[1],by-.08,bm[1],by+.07,bm[0],by+.075],.02,.012,seed),'#7a573c',{sd:.045,lw:.95});g.save();g.clip(rectP(bm[0],by-.06,bm[1]-bm[0],.12));for(let i=0;i<3+(bm[1]-bm[0])*1.2;i++){const a=bm[0]+R()*(bm[1]-bm[0]),l=.2+R()*.35,q=by-.035+R()*.06;stk(SO([a,q,a+l*.5,q+.008,a+l,q-.004]),.4,'#5d402b')}g.restore();
  // the boards: every one of its own width, a little longer or shorter than its neighbour
  const n=Math.max(2,Math.round((x1-x0)/(o.w||.27))),v=[];for(let i=0;i<n;i++)v.push(.72+R()*.56);const s=(x1-x0)/v.reduce((a,b)=>a+b,0);let x=x0;
  for(let i=0;i<n;i++){const w=v[i]*s,d=(R()-.5)*.03,t=mix('#8f6b49','#b48a5e',R()),a=x+.006,b=x+w-.006;
    // its top, a narrow strip that catches the light, and its sawn end with two or three rings
    cel(RPB([a+.012,y-.075,b-.012,y-.075,b,y+.012,a,y+.012],.008,.004,i*3+seed),hi(t,.09),{sd:0,lw:.8});
    const e=RPB([a,y,b,y,b-.006,y+h+d,a+.006,y+h+d],.022,.008,i*7+seed);cel(e,t,{sd:.03,lw:.9});g.save();g.clip(e);const cx=(a+b)/2+(R()-.5)*w*.3,cy=y+h*(.7+R()*.9);[.05,.09,.135].slice(0,2+(R()*2|0)).forEach(r=>stk(EL(cx,cy,r*1.25,r*.8),.4,sh(t,.17)));if(R()<.4)stk(SO([cx,cy-.02,cx+(R()-.5)*.06,y+.01]),.5,sh(t,.24));g.restore();x+=w}};

// ---- washing at the size of the phone. Every piece hangs from (0,0), the middle of its upper edge on the rope; w: how far the breath pushes its lower end
const DAY=[[0,'#fffdf4',1],[.3,'#f4f1e4',.92],[.62,'#d2d6cb',.6],[1,'#a9b6af',0]],LAMP=[[0,'#fff0c4',1],[.35,'#f6cf8c',.85],[.7,'#d99c5c',.45],[1,'#c08448',0]];
W.WL={DAY,LAMP};
// cloth with the daylight behind it: cool folds with one crisp side, a light ridge beside each. o: c the cloth, glow, k, folds [[spline, width, strength]], patch [points, colour], lines [splines] of its seams
W.dayCloth=(p,L,o)=>{const [x0,y0,x1,y1]=p._bb,box=[x0-1,y0-1,x1-x0+2,y1-y0+2];inkSil(p,1);g.save();g.clip(p);fl(p,o.c);
  L.forEach(([x,y,r,s])=>{const G=g.createRadialGradient(x,y,0,x,y,r);o.glow.forEach(([u,c,a])=>G.addColorStop(u,rgba(c,a*s*(o.k||1))));g.fillStyle=G;g.fillRect(...box)});
  // a fold: narrow at its peg, broad at the hem; its left side is the edge, its right side fades
  (o.folds||[]).forEach(([a,w,d])=>{const P=sampleSO(a,1),n=P.length/2,E=[],B=[],R=[];for(let i=0;i<n;i++){const u=i/(n-1),h=w*(.12+.88*u**.8);E.push(P[i*2],P[i*2+1]);B.unshift(P[i*2]+h,P[i*2+1]);R.unshift(P[i*2]-h*.55,P[i*2+1])}
    const q=PL([...E,...rev(B)],1),z=PL([...E,...rev(R)],1);q.closePath();z.closePath();const xm=Math.min(...E.filter((_,i)=>!(i%2))),xM=Math.max(...E.filter((_,i)=>!(i%2)));
    const G=g.createLinearGradient(xm,y0,xM+w,y0);g.save();g.globalCompositeOperation='multiply';fl(q,rgba('#7fa0a2',d));g.restore();fl(z,rgba('#fffdf0',d*.5))});
  (o.patch||[]).forEach(([a,c],i)=>{const z=RPB(a,.05,.02,i*7+3);g.save();g.globalAlpha=.75;fl(z,c);g.restore();stitch(z,'#5e4634',.42,.09);stk(z,.5,'rgba(80,58,42,.8)')});
  g.save();g.globalAlpha*=.14;g.fillStyle=brushPat();g.fillRect(...box);g.restore();(o.lines||[]).forEach(a=>stk(SO(a),.5,'rgba(92,72,58,.75)'));g.restore();ink(p,1)};
const rev=B=>B;
// (x,y,s) says where a piece hangs; glowCloth wants the picture's own coordinates for its folds, so every point is moved there
const AB=(x,y,s)=>a=>a.map((v,i)=>i%2?y+v*s:x+v*s),FO=(m,s)=>L=>L.map(([a,w,d])=>[m(a),w*s,d]);
// a small nightgown, hung by its shoulders: a long A-line gown whose sleeves the breath takes along
W.gown=(x,y,s,c,L,gl,k)=>{const m=AB(x,y,s),f=FO(m,s);
  // the far sleeve blows out behind it
  W.dayCloth(SP(m([.14,.0,.28,-.005,.42,.08,.56,.24,.61,.36,.55,.45,.43,.41,.33,.3,.24,.24]),.92),L,{c,k:k*.82,glow:gl,folds:f([[[.25,.05,.37,.19,.44,.38],.07,.5]]),lines:[m([.585,.29,.51,.35,.45,.43])]});
  const p=SP(m([-.25,.0,-.13,-.02,-.05,.05,.06,.05,.14,-.015,.26,.0,.31,.15,.33,.32,.41,.55,.56,.78,.64,.9,.47,.93,.31,.9,.14,.99,-.03,.955,-.19,1.02,-.3,.99,-.27,.72,-.29,.42,-.26,.18]),.94);
  W.dayCloth(p,L,{c,k,glow:gl,folds:f([[[-.09,.1,-.13,.5,-.13,.97],.13,.5],[[.1,.2,.13,.55,.2,.96],.12,.4],[[.23,.1,.28,.45,.42,.92],.13,.5]]),patch:[[m([.08,.62,.24,.6,.27,.75,.1,.78]),'#c79a62']],lines:[m([-.15,-.03,-.06,.09,.07,.09,.16,-.03]),m([-.29,.93,-.18,.95,-.03,.89,.14,.92,.31,.835,.46,.865,.59,.83])]});
  fl(CIR(x+.01*s,y+.15*s,.017*s),'rgba(70,50,40,.7)');fl(CIR(x+.02*s,y+.26*s,.017*s),'rgba(70,50,40,.7)');
  // the near one hangs, its cuff already lifted
  W.dayCloth(SP(m([-.25,.0,-.35,.13,-.36,.33,-.29,.52,-.14,.6,-.07,.5,-.18,.38,-.2,.2,-.15,.06]),.92),L,{c,k,glow:gl,folds:f([[[-.28,.1,-.3,.3,-.22,.52],.08,.45]]),lines:[m([-.24,.55,-.15,.44])]})};
// a towel with two woven bands; one lower corner flies up
W.towel=(x,y,s,w,c,b,L,gl,k)=>{const m=AB(x,y,s),f=FO(m,s),p=SP(m([-.4,.0,-.2,.035,.0,.045,.2,.03,.4,-.01,.41+w*.12,.3,.47+w*.45,.62,.6+w*.8,.82,.44+w*.85,.95,.24+w*.75,.97,.05+w*.7,1.06,-.16+w*.66,1.0,-.35+w*.6,1.05,-.37+w*.3,.66,-.41+w*.08,.3]),.92);
  W.dayCloth(p,L,{c,k,glow:gl,folds:f([[[-.36,.02,-.28+w*.15,.4,-.24+w*.55,1.05],.13,.5],[[-.08,.06,-.08+w*.2,.5,.02+w*.62,1.05],.12,.36],[[.36,.01,.2+w*.2,.4,.27+w*.65,1.0],.15,.5]])});
  g.save();g.clip(p);g.globalCompositeOperation='multiply';[[.7,.062],[.83,.03]].forEach(([v,h])=>{g.lineWidth=h*s;g.strokeStyle=b;g.lineCap='butt';g.stroke(SO(m([-.5+w*.3,v+.02,-.2+w*.5,v-.01,.1+w*.45,v+.03,.36+w*.5,v-.03,.62+w*.5,v-.12])))});g.restore();
  stk(SO(m([-.36+w*.58,.985,-.16+w*.64,.945,.05+w*.67,1.0,.24+w*.72,.915,.43+w*.8,.89,.56+w*.78,.78])),.45,'rgba(70,60,50,.55)');ink(p,1)};
// one sock: long, its foot goes with the breath. r: the colours of its rings, n of them (0: plain with a darned heel)
W.sock1=(x,y,s,w,c,r,n,L)=>tf(x,y,s,()=>{const p=SP([-.085,.0,.085,-.005,.095+w*.1,.3,.13+w*.24,.56*L,.21+w*.34,.62*L,.36+w*.5,.6*L-w*.06,.42+w*.52,.68*L-w*.06,.33+w*.5,.77*L-w*.03,.13+w*.36,.79*L,.0+w*.28,.72*L,-.05+w*.16,.45*L,-.085+w*.04,.22],.95);cel(p,c,{sd:.035,lw:1});g.save();g.clip(p);
  if(n)for(let i=0;i<n;i++){const v=.1+i*(.56*L/n),X=w*.24*(v/(.56*L))**1.5;g.lineWidth=.045;g.strokeStyle=r;g.lineCap='butt';g.stroke(SO([X-.13,v+.01,X,v+.025,X+.14,v]))}
  else{const hx=.02+w*.3,hy=.73*L;fl(EL(hx,hy,.085,.075,.4),r);stk(EL(hx,hy,.085,.075,.4),.5,sh(r,.25))}
  fl(SP([.3+w*.46,.54*L,.5+w*.5,.55*L,.5+w*.5,.85*L,.29+w*.45,.83*L]),r);stk(SO([.3+w*.46,.56*L,.27+w*.46,.68*L,.3+w*.45,.82*L]),.6,sh(r,.3));fl(RPB([-.12,-.04,.12,-.045,.12,.055,-.12,.06],.01,.005,2),n?r:hi(c,.1));stk(SO([-.12,.058,.0,.068,.12,.053]),.5,sh(c,.3));g.restore();ink(p,1)});
// a nightcap on the line, its tail with the bobble hangs and flies
W.lineCap=(x,y,s,w,c)=>tf(x,y,s,()=>{const p=SP([-.2,.05,.2,.045,.2+w*.1,.2,.17+w*.45,.38,.2+w*.8,.55,.14+w*.84,.61,.02+w*.62,.5,-.09+w*.3,.36,-.18+w*.05,.2],.95);cel(p,c,{sd:.04,lw:1});g.save();g.clip(p);stk(SO([-.06,.1,-.02+w*.3,.3,.06+w*.6,.46]),.5,sh(c,.24));stk(SO([.1,.1,.1+w*.2,.24]),.5,sh(c,.24));g.restore();
  cel(RPB([-.225,-.02,.225,-.03,.225,.085,-.22,.09],.03,.012,4),'#e0d6bd',{sd:.015,lw:.9});cel(CIR(.215+w*.86,.63,.062),'#e0d6bd',{sd:.015,lw:.8})});

// a wooden peg in the rock with the rope wound round it. (x,y): where the rope leaves it, d: the side it leaves to
W.stake=(x,y,d)=>{plank(x-.05*d,y-.2,x+.045*d,y+.2,.1,'#8f6847',{sd:.02,lw:.85});lash(x,y,.0,.17,.13,3)};
// a teapot somebody up in the valley has been looking for: now it is a roof, somebody sleeps in it, and the stove smokes through its spout
W.teapot=(x,y,s,c)=>tf(x,y,s,()=>{const e=new Path2D();e.moveTo(-.33,-.41);e.bezierCurveTo(-.66,-.56,-.76,-.1,-.36,-.13);cordF(e,.06,c);
  cel(SP([.3,-.12,.45,-.2,.53,-.36,.6,-.5,.74,-.56,.73,-.47,.68,-.3,.58,-.12,.38,-.02]),c,{sd:.04,lw:.95});
  const b=SP([-.27,.0,-.41,-.15,-.41,-.34,-.27,-.48,.0,-.52,.27,-.48,.41,-.34,.41,-.15,.27,.0,.0,.02]);cel(b,c,{sd:.09,dx:-.5,lw:1});g.save();g.clip(b);stk(SO([-.42,-.31,-.2,-.35,.05,-.36,.42,-.31]),.6,sh(c,.25));stk(SO([-.42,-.09,.0,-.05,.42,-.09]),.6,sh(c,.25));g.restore();
  cel(SP([-.2,-.47,-.13,-.56,.0,-.59,.13,-.56,.2,-.47,.0,-.445]),c,{sd:.03,lw:.95});cel(CIR(0,-.635,.05),c,{sd:.015,lw:.85})});
// the big basket of washing: whoever falls lands in it (0,0: the middle of its foot)
W.bigBasket=(x,y,s)=>tf(x,y,s,()=>{const h=RPB([-.5,-.3,-.47,-.52,-.36,-.6,-.27,-.56,-.16,-.72,-.02,-.78,.08,-.69,.19,-.74,.33,-.62,.42,-.6,.5,-.43,.49,-.3],.05,.01,6);inkSil(h,.95);fl(h,'#e6dcc4');g.save();g.clip(h);
  fl(PL([-.02,-.85,.08,-.69,.0,-.5,.14,-.38,.1,-.2,-.24,-.2,-.2,-.42,-.1,-.6]),'#b85e4c');fl(PL([.19,-.8,.6,-.7,.6,-.2,.3,-.2,.34,-.42,.22,-.56]),'#7d9cb0');
  [[-.02,-.8,-.1,-.6,-.21,-.42,-.24,-.24],[.08,-.7,.0,-.5,.14,-.38,.1,-.22],[.2,-.76,.22,-.56,.34,-.42,.3,-.24]].forEach(a=>stk(SO(a),.8));[[-.38,-.56,-.32,-.44,-.36,-.32],[-.27,-.54,-.24,-.46],[.4,-.58,.42,-.44],[-.06,-.62,-.1,-.44]].forEach(a=>stk(SO(a),.5,'rgba(60,44,34,.55)'));g.restore();
  const b=SP([-.56,-.4,-.5,-.06,-.34,.02,.34,.02,.5,-.06,.56,-.4,.0,-.32]);cel(b,'#b48d58',{sd:.07,lw:1});g.save();g.clip(b);[[-.42,-.34],[-.24,-.2],[-.06,-.05],[.13,.1],[.32,.27],[.48,.4]].forEach(([a,c])=>stk(SO([a,-.42,c,.04]),.5,'#83623a'));[-.24,-.1].forEach(y=>stk(SO([-.56,y,.0,y+.07,.56,y]),.5,'#83623a'));g.restore();ink(b,1);
  cel(SP([-.6,-.42,-.3,-.35,.0,-.33,.3,-.35,.6,-.42,.6,-.34,.3,-.27,.0,-.25,-.3,-.27,-.6,-.34]),'#c79f66',{sd:.02,lw:.85});
  cel(SP([-.5,-.38,-.39,-.39,-.39,-.22,-.31,-.14,-.36,-.07,-.48,-.1,-.51,-.2]),'#d8c48c',{sd:.02,lw:.75})});
// the light of his lamp in the damp air: warm, over the game's own beam
W.lampAir=(x,y,L,an,a)=>{lampBeam(x,y,L,an,a);g.save();g.globalCompositeOperation='screen';g.globalAlpha*=a*.38;g.translate(x,y);g.rotate(an);g.drawImage(BEAM,0,-L*.5,L*1.1,L);g.restore()};

// where a wall of rock turns towards the light: broken faces along its edge, every one set by hand. E: the points of the edge from top to bottom, d: 1 the rock lies to the right of it, c the rock's colour,
// L: [y0, y1, depth, where it is deepest (0..1), what] for each: 0 a face with its shaded under side, 1 only a crack that runs in from the edge
W.faces=(E,d,c,seed,L)=>{const R=mulb(seed),P=sampleSO(E,1),n=P.length/2,at=y=>{let i=1;while(i<n-1&&P[i*2+1]<y)i++;const u=clamp((y-P[i*2-1])/((P[i*2+1]-P[i*2-1])||1),0,1);return[lerp(P[i*2-2],P[i*2],u),y]},J=k=>(R()-.5)*k;
  L.forEach(([y0,y1,w,m,k])=>{
    if(k===1){const p=at(y0),A=[p[0]-d*.03,y0,p[0]+d*w*.4,y0+(y1-y0)*.25+J(.03),p[0]+d*w*.7,y0+(y1-y0)*.45+J(.05),p[0]+d*w,y1];stk(SO(A),.6,rgba(sh(c,.34),.8));if(m)stk(SO([A[2],A[3],A[2]+d*w*.22,A[3]-m*.5,A[2]+d*w*.5,A[3]-m]),.45,rgba(sh(c,.3),.7));return}
    const h=y1-y0,e=[0,.25,.5,.75,1].map(t=>at(y0+h*t)),ym=y0+h*m,a=[at(y0+h*.06)[0]+d*w*(.42+J(.16)),y0+h*.05],b=[at(ym)[0]+d*w,ym],q=[at(y1)[0]+d*w*(.3+J(.14)),y1-h*.05],ab=[(a[0]+b[0])/2+d*w*J(.24),(a[1]+b[1])/2],bq=[(b[0]+q[0])/2+d*w*J(.24),(b[1]+q[1])/2];
    fl(RPB([...e.flat(),...q,...bq,...b,...ab,...a],.03,.004,seed+y0*7|0),rgba(hi(c,.16),.8));
    // its under side looks down and stays dark
    fl(RPB([...at(ym+h*.12),...at(y0+h*.75),...at(y1),...q,...bq,...b],.03,.004,seed+y1*5|0),rgba(sh(c,.16),.42));
    stk(SO([...a,...ab,...b]),.6,rgba(sh(c,.34),.8));if(w>.13)stk(SO([...b,...bq,...q]),.45,rgba(sh(c,.32),.7));
    if(w>.2)stk(SO([...b,b[0]+d*(.1+R()*.1),b[1]+J(.08),b[0]+d*(.24+R()*.2),b[1]+.08+J(.12)]),.5,rgba(sh(c,.3),.7))})};
// a gallows bracket: a post on the rock, a strut from its foot out to the beam. (x,y0) the top of the post, h its height, (bx) where the strut meets the beam
W.gallows=(x,y0,h,bx)=>{plank(x-.02,y0+h*.86,bx,y0+.02,.115,'#7d5a3e',{sd:.03,lw:.9});plank(x+.03,y0-.02,x+.05,y0+h,.135,'#85613f',{sd:.03,lw:.9});[[.03,.13],[.045,h-.12]].forEach(([a,b])=>{cel(CIR(x+a,y0+b,.027),'#5d6166',{sd:.008,lw:.7})})};
// dust and steam: all lumps are ONE shape with one lobed edge, light from the upper left, a rim of shade at its lower right. L: [x, y, r]; o.d how broad the rim is, o.fade [y where it has thinned out, y where it is still full], o.floor the ground it lies on, from o.base[0] to o.base[1]
W.puffs=(L,c2,c1,a,o)=>{o=o||{};const d=o.d||.02,P=(dx,dy)=>{const p=new Path2D();L.forEach(([x,y,r])=>{p.moveTo(x+dx+r,y+dy);p.arc(x+dx,y+dy,r,0,TAU)});if(o.base)p.rect(o.base[0],o.floor-.05,o.base[1]-o.base[0],.06);return p},l=W.layer(()=>{const p=P(0,0);g.save();if(o.floor){g.beginPath();g.rect(-1,-1,W.view.w+2,o.floor+1);g.clip()}fl(p,c2);g.clip(p);fl(P(-d,-d*1.2),c1);g.restore();
  if(o.fade){g.globalCompositeOperation='destination-out';fl(rectP(-1,-1,W.view.w+2,W.view.h+2),W.lg(0,o.fade[0],0,o.fade[1],[[0,'rgba(0,0,0,1)'],[1,'rgba(0,0,0,0)']]))}});W.put(l,{a})};
// a plume from a small chimney: narrow where it comes out, it swells and leans with the breath of the hall
W.steam=(x,y,H,w,c2,c1,a,seed)=>{const L=[],R=mulb(seed),n=20;for(let i=0;i<=n;i++){const p=i/n,q=p**1.2;L.push([x+q*q*H*.42+Math.sin(q*6.2+.4)*w*.5*q+(i%2?1:-1)*w*(.1+.26*R())*q,y-q*H,w*(.24+1.0*q)*(.8+R()*.42)])}W.puffs(L,c2,c1,a,{d:.016,fade:[y-H*1.08,y-H*.35]})};
// a shaft of daylight that comes from far above the picture: soft everywhere but never with an end at the top
W.shaft=(x,y1,w0,w1,dx,c,a,seed)=>{const v=W.view,k=v.u*W.D,pad=Math.round(k*1.2),cv=document.createElement('canvas');cv.width=v.W;cv.height=v.H+pad;const G=cv.getContext('2d'),sg=g;g=G;G.setTransform(k,0,0,k,0,pad);
  try{const R=mulb(seed),n=9,y=-1.2;for(let i=0;i<n;i++){const u=(i+.5)/n-.5+(R()-.5)*.06,f=(1-Math.abs(u)*1.7)*(.45+R()*.75);if(f<=0)continue;const ww=.085+R()*.06,p=PL([x+(u-ww)*w0,y,x+(u+ww)*w0,y,x+dx+(u+ww)*w1,y1,x+dx+(u-ww)*w1,y1],1);p.closePath();fl(p,W.lg(0,y,0,y1,[[0,rgba(c,a*f*.62)],[.2,rgba(c,a*f*.72)],[.42,rgba(c,a*f*.84)],[.62,rgba(c,a*f*.5)],[1,rgba(c,0)]]))}}finally{g=sg}
  g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='screen';g.filter=`blur(${v.u*.09*W.D}px)`;g.beginPath();g.rect(0,-pad,v.W,v.H+pad*2);g.drawImage(cv,0,-pad);g.restore()};

// a pillar of the village, its outline set by hand: Q the points from its left foot over the top to its right foot
W.pil=(Q,seed)=>{const p=PL(W.rough(Q,.026,seed,.8)),X=Q.filter((_,i)=>!(i%2)),Y=Q.filter((_,i)=>i%2);p._bb=[Math.min(...X)-.05,Math.min(...Y)-.05,Math.max(...X)+.05,Math.max(...Y)+.05];W.rock(p,'#7d7468',seed,{stones:0,peb:.5,st:.8});return p};


// ---- the picture ----
{const {DAY}=W.WL;
W.pic('play',{w:5.57,h:12.06,u:70},()=>{const T='#7d7468';
  // the air of the hall: dark above, palest where he flies, dark again in the deep
  W.all(W.lg(0,0,0,12.06,[[0,'#0d2c38'],[.13,'#184c58'],[.36,'#2b7074'],[.55,'#307a7a'],[.7,'#235f67'],[.85,'#143f4b'],[1,'#0a2530']]));
  W.glow(1.75,4.8,4.4,'#a6e6d2',.42,1.35);W.glow(1.95,5.3,2.1,'#c8f0dc',.2,1.15);
  // far away: more pillars than one can count, and somebody still up in each
  W.put(W.tint(W.layer(()=>{W.pil([1.4,13.4,1.6,11.2,1.55,10,1.72,9.2,1.7,8.75,1.84,8.42,2.04,8.36,2.18,8.6,2.2,9.05,2.34,9.6,2.28,10.5,2.42,11.4,2.5,13.4],94);W.pil([2.3,13.4,2.44,10.8,2.38,9.5,2.52,8.7,2.46,8.05,2.56,7.62,2.6,7.32,2.78,7.26,2.88,7.5,2.86,8.1,3.0,8.8,2.98,10.2,3.2,13.4],157)}),[[0,'#357f80'],[.65,'#3a8583'],[.8,'#28666e'],[1,'#123a46']],.93));
  [[2.0,8.75,.03],[1.86,9.3,.034],[2.1,9.85,.03],[2.74,7.75,.03],[2.6,8.25,.034]].forEach(([x,y,r])=>W.eye(x,y,r,'#e0bd80',.1));
  W.put(W.tint(W.layer(()=>{W.pil([2.78,13.4,2.98,11,2.9,9.5,3.04,8.3,2.94,7.1,3.05,6.1,2.98,5.35,3.08,4.85,3.06,4.35,3.17,4.02,3.4,3.96,3.53,4.2,3.52,4.72,3.66,5.05,3.62,5.8,3.78,6.7,3.72,7.8,3.88,9.1,3.8,10.6,4.0,13.4],25);W.pil([.2,13.4,.42,11,.36,9.6,.5,8.4,.46,7.5,.64,7.0,.62,6.55,.78,6.22,1.02,6.16,1.17,6.36,1.18,6.82,1.36,7.25,1.33,8.2,1.48,9.3,1.4,10.6,1.6,13.4],10)}),[[0,'#2a6d73'],[.5,'#357f7f'],[.75,'#2a6b72'],[1,'#123a46']],.9));
  [[3.28,6.35,.055],[3.55,6.95,.05],[.9,7.0,.05],[.72,7.85,.055],[1.12,8.55,.05]].forEach(([x,y,r])=>W.eye(x,y,r,'#e9c07e',.13));
  W.shaft(1.6,11.4,.95,1.95,.25,'#d8f6de',.5,48);
  W.mist(8.6,2.2,'#5aa89f',.3,4,7);
  // the village below, already in the mist. A teapot from the valley has become a roof
  {let tp;W.put(W.tint(W.layer(()=>{W.pil([2.02,14.4,2.3,12.7,2.22,11.7,2.4,10.75,2.36,10.05,2.6,9.2,2.66,8.5,2.8,8.2,3.02,8.12,3.28,8.16,3.42,8.48,3.38,9.3,3.56,10.3,3.5,11.2,3.7,12.2,3.62,14.4],109);tp=[3.06,8.2];W.teapot(...tp,.74,'#b9886a');W.pil([.1,14.4,.4,12.5,.34,11.4,.52,10.6,.56,10.05,.74,9.74,1.0,9.68,1.18,9.92,1.2,10.5,1.4,11.3,1.34,12.3,1.6,14.4],133)}),[[0,'#1f5a65'],[.7,'#1f5863'],[.85,'#164753'],[1,'#0c2c37']],.76));
  [[tp[0]-.07,tp[1]-.13,.058],[2.98,8.82,.065],[3.2,10.12,.07],[2.78,10.62,.065],[.9,10.25,.06],[1.1,10.95,.06],[3.17,11.05,.055]].forEach(([x,y,r])=>W.eye(x,y,r,'#f0c077',.2));
  W.steam(tp[0]+.518,tp[1]-.39,1.1,.082,'#69a19e','#82b6ae',.8,5)}
  W.mist(11.1,1.5,'#3f8c88',.28,9,7);
  W.mist(11.0,1.8,'#3f8c88',.26,9,7);
  W.mist(12.15,.8,'#2a6b71',.5,3,7);
  // the two walls he jumps between: rock that people live in
  const LY=7.45,RY=5.4,WIN=[4.72,3.78];
  const Lf=W.layer(()=>{const l=[-1,-1,.72,-1,.62,.6,.46,1.8,.55,3.0,.36,4.3,.42,5.6,.34,6.6,.46,7.2,.62,LY,1.42,LY,1.46,LY+.16,1.2,7.86,.86,8.2,.6,8.8,.54,9.7,.68,10.8,.5,13,-1,13],p=PL(W.rough(l,.045,5,1));p._bb=[-1,-1,1.5,13];W.rock(p,T,13,{stones:0});g.save();g.clip(p);W.faces([.72,-1,.62,.6,.46,1.8,.55,3.0,.36,4.3,.42,5.6,.34,6.6,.46,7.2,.6,LY-.02],-1,T,5,[[.25,1.12,.27,.4],[1.42,1.55,.5,.12,1],[2.3,2.52,.1,.5],[2.72,4.0,.2,.62],[4.22,4.62,.42,0,1],[4.95,5.55,.3,.34],[5.95,6.05,.22,0,1],[6.4,7.05,.15,.6]]);W.faces([1.46,LY+.12,1.2,7.86,.86,8.2,.6,8.8,.54,9.7,.68,10.8,.5,12.6],-1,T,12,[[7.64,7.98,.2,.5],[8.5,9.0,.2,.4],[9.4,9.75,.38,.14,1],[10.1,11.3,.24,.55]]);W.lip([.66,LY-.01,.85,LY,1.15,LY-.01,1.46,LY],.075,hi(T,.24),4);g.restore();ink(p,1)});
  const Rt=W.layer(()=>{const h=[6.6,-1,3.6,-1,3.72,.5,3.92,1.6,3.98,2.6,3.84,3.6,3.86,4.6,3.98,5.5,3.92,6.4,4.08,7.3,3.96,8.4,4.2,9.6,4.08,10.8,4.3,13,6.6,13],q=PL(W.rough(h,.05,8,1));q._bb=[3.5,-1,6.6,13];W.rock(q,T,27,{stones:0});g.save();g.clip(q);W.faces([3.6,-1,3.72,.5,3.92,1.6,3.98,2.6,3.84,3.6,3.86,4.6,3.98,5.5,3.92,6.4,4.08,7.3,3.96,8.4,4.2,9.6,4.08,10.8,4.3,12.8],1,T,21,[[.35,1.3,.32,.55],[1.5,1.72,.12,.5],[2.42,2.6,.4,.14,1],[2.85,3.35,.13,.45],[3.72,3.9,.14,0,1],[4.25,4.95,.28,.36],[6.0,6.2,.3,0,1],[6.62,6.86,.12,.5],[7.15,8.25,.26,.42],[8.7,8.95,.45,.16,1],[9.2,9.7,.16,.6],[10.3,11.5,.3,.4]]);g.restore();ink(q,1)});
  const A=[[0,'#173b46'],[.25,'#285a63'],[.6,'#2c626a'],[.75,'#204c56'],[1,'#0c2731']],SH=[[1.6,1.6,2.5,'#d6f0da',.42],[1.65,4.6,2.7,'#d6f0da',.5],[1.7,7.4,2.0,'#d6f0da',.55],[1.8,9.6,1.7,'#bfe0cc',.25]];
  // what flew up where he pushed off; the edge of the ledge closes it off below
  W.puffs([[.82,7.45,.036],[.89,7.43,.06],[.98,7.405,.085],[1.09,7.385,.095],[1.2,7.41,.074],[1.28,7.44,.05],[1.335,7.455,.03],[1.375,7.31,.034],[1.42,7.272,.025]],'#86aaa3','#b4cfc0',.72,{d:.016});
  W.lite(Lf,A,SH);W.put(Lf);
  W.lite(Rt,A,[...SH,[WIN[0],WIN[1]-.4,1.9,'#ffcf8c',.85],[4.4,5.2,1.3,'#ffcf8c',.4],[4.86,7.0,.95,'#ffcf8c',.55],[4.0,4.75,.95,'#fff0cc',.5,.7]]);W.put(Rt);
  W.glow(WIN[0],WIN[1]-.5,1.35,'#ffb458',.3);W.glow(4.86,7.05,.7,'#ffb458',.22);
  {const w=W.layer(()=>{W.win(WIN[0],WIN[1],.98,1.15,{bare:1,t:.155,c0:'#ffdf9c',c1:'#eaa858',who:(x,y)=>{fl(SP([x+.6,y+.1,x+.24,y+.1,x+.35,y-.4,x+.2,y-1.3,x+.6,y-1.3]),rgba('#a8603a',.55));stk(SO([x+.38,y,x+.43,y-.5,x+.34,y-1.1]),.5,'rgba(110,56,34,.6)');W.duck(x+.07,y,1.02,-1,'#5d7a8c',.01)}});W.sillPaw(WIN[0]-.13,WIN[1],1.04,.05);W.sillPaw(WIN[0]+.26,WIN[1],1.04,-.06)});W.lite(w,'#9a9484',[[WIN[0],WIN[1]-.45,1,'#ffe6b8',.8]]);W.put(w)}
  {const w=W.layer(()=>W.win(4.86,7.3,.46,.56,{}));W.lite(w,'#9a9484',[[4.86,7.05,.6,'#ffe6b8',.7]]);W.put(w)}
  // the washing between the two walls
  const q=W.sag(.3,1.72,4.12,2.0,.27),at=(u,fn)=>fn(...q.at(u));
  const wash=W.layer(()=>{const L=[[1.7,2.6,1.9,1]],c='#8d9c90';
    at(.17,(x,y)=>W.gown(x,y,.92,c,L,DAY,.95));at(.449,(x,y)=>W.towel(x,y,.86,.25,c,'#6f95ac',L,DAY,1));
    at(.668,(x,y)=>W.sock1(x,y,.96,.27,'#d8c7a0','#a84a3e',6,1.25));at(.812,(x,y)=>W.lineCap(x,y,.84,.32,'#6f8a5a'));
    cord(SO(q.a),.03,'#c9a76e');W.stake(...q.at(.012),1);W.stake(...q.at(.985),-1);
    [[.12,.05],[.223,-.08],[.364,.06],[.532,-.05],[.668,.05],[.772,-.08],[.849,.06],[.914,-.04]].forEach(([u,a])=>at(u,(x,y)=>W.peg(x,y,.5,a)))});
  W.lite(wash,[[0,'#93a3a0'],[1,'#93a3a0']],[[1.6,2.4,2.1,'#fff2dc',.5],[4.4,3.2,1.9,'#ffcf8c',.6]]);W.put(wash);
  // the ledge he wants to reach
  const wood=W.layer(()=>{W.gallows(4.2,RY+.2,.98,3.86);W.ledge(3.62,6.2,RY,5,{beam:[3.73,6.2]})});
  W.lite(wood,[[0,'#8d958c'],[1,'#7c8a86']],[[1.6,5,2.6,'#f4f0da',.3],[WIN[0],WIN[1]+.6,2.2,'#ffcf96',.7]]);W.put(wood);
  // the one who waits for him
  const fig=W.layer(()=>{W.pRat(4.62,RY-.01,1.3,-1,{ang:1,wind:.85,atk:'pounce',curl:1,hd:.3,pot:[0,.055,-.16,-.1,1.02,'#b87a4c'],on:()=>tf(.055,-.16,1.02,()=>fl(SP([.1,-.27,.13,-.265,.165,-.13,.135,-.08,.12,-.15]),rgba('#fff0cc',.6)),-.1)})});
  W.lite(fig,[[0,'#739a96'],[1,'#5c8584']],[[3.4,4.7,1.9,'#fff0c8',.85],[WIN[0],WIN[1]+.3,1.8,'#ffcf88',.8]]);W.rim(fig,.1,-1,.03,'#ffd9a0',.5);W.put(fig);
  // he
  const lamp={},me=W.layer(()=>W.leap(2.2,6.17,1.2,Object.assign({at:lamp},W.leapPose)));
  W.lite(me,[[0,'#a3b4ab'],[1,'#98aca4']],[[1.2,4.6,2.2,'#fbfbe8',.4],[3.9,4.7,2.6,'#ffcf96',.85]]);W.rim(me,-.7,-1,.024,'#f4fbe8',.45);W.put(me);
  W.lampAir(lamp.x,lamp.y,1.75,.02,.75);
  // two pebbles and two leaves of the valley's trees
  {const s=W.layer(()=>{const R=mulb(4);rockStone(1.6,7.72,.05,T,R,.7);rockStone(1.5,8.02,.036,T,R,.7)});W.lite(s,'#6d9a9a',[[1.6,7.6,1,'#e6f4da',.5]]);W.put(s)}
  {const l=W.layer(()=>[[3.0,3.74,1.05,.6],[1.98,7.9,1,-.5]].forEach(([x,y,s,a])=>W.leaf(x,y,s,a,'#b8904c')));W.lite(l,'#a8b8a4',[]);W.put(l)}
  W.dust(34,'#e6f8e4',5,{box:[.7,.4,3.4,10],a:.45,r:.011});
  W.vig(.5,'#05131a');
});
}
})();1
