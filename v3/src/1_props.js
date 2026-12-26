/* ---- what stands and flies in the garden: the painters of the five panels (world/src/post.js), for a picture that moves ---- */
const mallet=L=>{const wd='#8a4236';const hp=SO([-.12,.006,L*.45,-.014,L+.2,.002]);g.lineCap='round';g.strokeStyle=OUT;g.lineWidth=.085+OLW*1.5/K;g.stroke(hp);g.strokeStyle='#8f6238';g.lineWidth=.085;g.stroke(hp);g.save();g.strokeStyle='#704a2a';g.lineWidth=.026;g.translate(0,.02);g.stroke(hp);g.restore();
  // where the handle comes out on the far side, a wedge holds it
  cel(RPB([L+.16,-.048,L+.272,-.052,L+.278,.046,L+.16,.05],.012,.02,4),'#8f6238',{sd:.01,lw:.85});stk(PL([L+.272,-.022,L+.222,.0],1),.5,'#5e3c22');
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
const picket=(x,y,h,w,l,top,k)=>{const c=mix('#c99d6a','#a87b4e',k),X=v=>x+l*v,q=w/2,a=[X(0)-q*.98,y,X(.45)-q*1.03,y-h*.45,X(.9)-q*.94,y-h*.9];
  if(top==='p')a.push(X(1)-q*.12,y-h-.075,X(1)+q*.2,y-h-.07,X(.9)+q,y-h*.91);else if(top==='s')a.push(X(1)-q*.9,y-h-.04,X(1)+q*.9,y-h+.03);else if(top==='r')a.push(X(1)-q*.7,y-h-.03,X(1),y-h-.055,X(1)+q*.75,y-h-.02,X(.92)+q,y-h*.92);else a.push(X(1)-q*.7,y-h+.02,X(1)-q*.2,y-h-.05,X(1)+q*.1,y-h+.01,X(1)+q*.6,y-h-.03,X(.92)+q*.96,y-h*.9);
  a.push(X(.45)+q*1.02,y-h*.45,X(0)+q,y+.01);const p=OPL(a);p.closePath();p._bb=bbOf(a);cel(p,c,{sd:w*.3,lw:.95});g.save();g.clip(p);stk(SO([X(.1)-q*.3,y-h*.08,X(.4)-q*.18,y-h*.42,X(.7)-q*.34,y-h*.72]),.42,sh(c,.19));stk(SO([X(.5)+q*.42,y-h*.5,X(.8)+q*.34,y-h*.88]),.42,sh(c,.19));fl(rectP(x-1,y-.09,2,.12),rgba(sh(c,.3),.35));g.restore();return p};
const nail=(x,y)=>{fl(CIR(x,y,.017),'#4a3b34');fl(CIR(x-.004,y-.005,.006),'#a2917f')};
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
const crumb=(x,y,r,a,i)=>tf(x,y,r,()=>{const q=[[-1.05,.15,-.35,-.85,.95,-.6,.75,.55,-.45,.8],[-.85,-.5,.35,-.95,1.05,.15,.1,.85],[-1.1,-.05,-.1,-.7,1.05,-.45,.5,.75,-.6,.6]][i%3],p=PL(q,1);p.closePath();p._bb=[-1.1,-1,1.05,.85];cel(p,['#8d5938','#7b4c30','#a06a45'][(i*2)%3],{sd:.3,lw:r<.03?.45:.65})},a);
// a turnip as it sits in the ground, k its shape, and the leaves over it. y 0 is where the leaves grow out of it
const TRN=[[1,1,.1],[.88,1.12,-.17],[1.12,.9,.16],[.94,1.05,-.08],[1.04,1.16,.13]],turnipP=k=>{const[a,b,c]=TRN[k%5];return SP([-.2*a,.055,-.1*a,-.015,0,.012,.11*a,-.02,.21*a,.065,.28*a,.22*b,.25*a,.39*b,.14*a,.53*b,.05+c*.25,.63*b,.024+c*.75,.84*b,c*1.5,1.04*b,-.008+c*.7,.84*b,-.04+c*.15,.63*b,-.13*a,.53*b,-.25*a,.39*b,-.28*a,.21*b])},
  // where one sat: its shape without the dip, and below it the way it went, o how wide that is by now (0 to 1)
  hollow=(k,o)=>{const[a,b,c]=TRN[k%5],w=lerp(.03,.115,o);return SP([-.2*a,.05,-.11*a,-.02,0,-.035,.12*a,-.025,.215*a,.06,.28*a,.22*b,.25*a,.39*b,.17*a,.52*b,.05+w+c*.2,.66*b,w+c*.75,.86*b,w*.8+c*1.4,1.06*b,c*1.5,1.06*b+w*.9,-w*.8+c*1.4,1.05*b,-w+c*.7,.84*b,-.05-w+c*.15,.65*b,-.16*a,.52*b,-.25*a,.39*b,-.28*a,.21*b])},
  turnip=k=>{const[a,b,c]=TRN[k%5],p=turnipP(k);cel(p,'#e7d8bb',{sd:.05});g.save();g.clip(p);cel(SP([-.4,-.2,.4,-.2,.36*a,.2*b,.2*a,.26*b,.08*a,.215*b,-.06*a,.285*b,-.2*a,.23*b,-.36*a,.25*b]),'#94607f',{sd:0,lw:0});fl(SP([.1*a,-.1,.4,-.1,.4,.6*b,.1*a,.62*b,.2*a,.4*b,.2*a,.16*b]),'rgba(74,34,44,.2)');fl(EL(-.13*a,.12*b,.055,.028,-.5),'rgba(255,236,226,.42)');stk(SO([-.13*a,.44*b,-.03,.47*b,.06*a,.455*b]),.42,'#b89f7c');stk(SO([.06*a,.53*b,.1*a,.525*b]),.42,'#b89f7c');stk(SO([-.02+c*.2,.62*b,.02+c*.24,.635*b]),.42,'#b89f7c');g.restore();ink(p)},
  tops=k=>{const v=[[-.17,-.24,-.6],[.03,-.32,.05],[.19,-.22,.62]];v.forEach(([a,b],i)=>{const s=.9+.16*((k*7+i*3)%4)/3;a*=s;b*=s;const n=Math.hypot(a,b),ux=a/n,uy=b/n,P=(t,w)=>[a*t-uy*w,b*t+ux*w],p=SP([...P(0,.016),...P(.42,.02),...P(.5,.07),...P(.74,.085),...P(.94,.06),...P(1.06,.0),...P(.92,-.065),...P(.7,-.08),...P(.5,-.06),...P(.42,-.02),...P(0,-.016)],.85);cel(p,i===1?'#8fa24e':'#7e9145',{sd:.025,lw:.8});stk(SO([...P(.3,0),...P(.6,.006),...P(.88,0)]),.45,'#66783a')})};
const burst=(x,y,L,c,a)=>{g.save();g.globalAlpha*=a===undefined?1:a;L.forEach(([d,r0,r1,w])=>{const q=d*Math.PI/180,u=Math.cos(q),v=Math.sin(q),m=lerp(r0,r1,.4);fl(PL([x+u*r0,y+v*r0,x+u*m-v*w,y+v*m+u*w,x+u*r1,y+v*r1,x+u*m+v*w,y+v*m-u*w]),c)});g.restore()};
const chip=(x,y,s,a)=>tf(x,y,s,()=>cel(PL([-.09,-.018,.05,-.03,.1,.004,-.02,.03]),'#dcb37c',{sd:.01,lw:.75}),a);
