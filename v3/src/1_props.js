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
// her wings as she beats them, spread out from the shoulder, four feathers at the end
const WINGN=[-.09,.08,-.14,-.08,-.19,-.24,-.22,-.41,-.14,-.44,-.09,-.4,-.06,-.56,.02,-.6,.06,-.44,.11,-.56,.18,-.53,.17,-.37,.23,-.38,.24,-.26,.18,-.1,.1,.06],WINGF=[-.07,.07,-.11,-.1,-.13,-.27,-.11,-.41,-.04,-.4,-.01,-.52,.06,-.5,.08,-.39,.15,-.43,.17,-.28,.14,-.1,.07,.06];
const hen=(px,py,s,o)=>tf(px,py,s,()=>{o=o||{};if(o.f<0)g.scale(-1,1);const c=o.c||'#e8dcc4',c2=sh(c,.075),c3=sh(c,.035),leg='#c4924c',red='#a8503e',up=o.up||0;
  const toe=(x,y,r)=>tf(x,y,1,()=>{cord(PL([-.075,.005,0,-.025,.085,.005],1),.026,leg);cord(PL([.0,-.02,.05,.018],1),.022,leg)},r||0),lg=(a)=>cord(SO(a),.03,leg);
  if(o.legs==='fly'){lg([-.1,-.22-up,-.2,-.13-up,-.27,-.02-up]);toe(-.28,-.0-up,1.05);lg([.04,-.2-up,-.02,-.1-up,-.06,.03-up]);toe(-.06,.05-up,.75)}
  else if(o.legs==='air'){lg([-.08,-.22-up,-.13,-.12-up,-.1,-.02-up]);toe(-.1,-.0-up,.5);lg([.06,-.22-up,.12,-.13-up,.13,-.02-up]);toe(.13,.0-up,.35)}
  else if(o.legs==='run'){lg([-.08,-.24-up,-.2,-.16-up,-.3,-.1-up]);toe(-.31,-.09-up,1.1);lg([.06,-.24-up,.17,-.16-up,.2,-.03-up]);toe(.2,-.01-up,-.35)}
  else if(o.legs!=='sit'){[-.07,.07].forEach(x=>{lg([x-.004,-.2,x+.006,-.1,x,-.02]);toe(x,0)})}
  tf(0,-up-.36,1,()=>{g.translate(0,.36);
    const wg=o.wing||0,nk=o.neck||[0,0,0],HX=.25+nk[0],HY=-.5+nk[1];
    // the wing on the far side
    const fy=o.fly;if(fy!==undefined)tf(.05,-.46,1,()=>{const p=SP(WINGF,.8);cel(p,c2,{sd:.03,sc:sh(c,.17),lw:.85});stk(SO([.0,-.12,.02,-.3,.0,-.46]),.42,sh(c,.22))},lerp(.42,-1.72,fy));
    else if(wg>.1)tf(.03,-.45,1,()=>cel(SP([-.08,.09,-.12,-.08,-.14,-.24,-.1,-.37,-.05,-.31,.0,-.43,.05,-.35,.12,-.42,.14,-.28,.18,-.27,.16,-.12,.11,.0,.05,.08]),c2,{sd:.03,sc:sh(c,.17),lw:.85}),-.55*wg+.24+(1-wg)*-.8);
    // tail, body and neck are one shape
    const bd=o.legs==='sit'?SP([-.4,-.4,-.41,-.5,-.36,-.62,-.29,-.57,-.2,-.5,.0,-.47,.2,-.48,.33,-.44,.36,-.3,.3,-.17,.12,-.11,-.12,-.1,-.3,-.18]):SP([-.4,-.46,-.43,-.55,-.38,-.67,-.31,-.62,-.24,-.53,-.1,-.5,.1,-.48,.26,-.5,.35,-.42,.34,-.28,.2,-.17,-.02,-.13,-.2,-.18,-.31,-.29]);
    const hr=nk[2]||0,hx=HX+.12*Math.sin(hr),hy=HY-.12*Math.cos(hr),n0=[.13,-.31],[mx,my]=o.bow||[(n0[0]+hx)/2+.05,(n0[1]+hy+.02)/2-.02],NK=[],NP=(()=>{const q=sampleSO([n0[0],n0[1],mx,my,hx,hy+.02],1),n=q.length/2,A=[],B=[];for(let i=0;i<n;i++){const j=Math.max(0,i-1),k=Math.min(n-1,i+1),dx=q[k*2]-q[j*2],dy=q[k*2+1]-q[j*2+1],l=Math.hypot(dx,dy)||1,r=lerp(.15,.112,Math.pow(i/(n-1),.6));NK.push([q[i*2],q[i*2+1],dx/l,dy/l,r]);A.push([q[i*2]-dy/l*r,q[i*2+1]+dx/l*r]);B.unshift([q[i*2]+dy/l*r,q[i*2+1]-dx/l*r])}const p=PL(A.concat(B).flat(),1);p.closePath();return p})();
    const hd=CIR(hx,hy,.128),bb=[-.42,HY-.25,.42,-.12];[bd,NP,hd].forEach(p=>{g.lineWidth=OLW/K*1.42;g.strokeStyle=OUT;g.lineJoin='round';g.stroke(p)});[bd,NP,hd].forEach(p=>{g.fillStyle=celGr([-.42,-.75,.42,-.12],c,{sc:sh(c,.12)});g.fill(p)});g.save();g.globalAlpha*=.28;g.fillStyle=brushPat();[bd,NP,hd].forEach(p=>g.fill(p));g.restore();
    // when she stretches it one sees how the feathers of her neck lie, one over the other, away from the head
    if(Math.hypot(hx-n0[0],hy-n0[1])>.34)[[.24,.35],[.4,-.45],[.56,.4],[.7,-.3],[.82,.3]].forEach(([f,s])=>{const[x,y,a,b,r]=NK[Math.round(f*(NK.length-1))],X=x-b*r*s,Y=y+a*r*s,m=.034;stk(SO([X+b*m+a*.012,Y-a*m+b*.012,X-a*.034,Y-b*.034,X-b*m+a*.012,Y+a*m+b*.012]),.42,sh(c,.2))});
    // tail feathers, and a few on the breast
    stk(SO([-.36,-.6,-.31,-.52,-.25,-.46]),.45,sh(c,.2));stk(SO([-.41,-.52,-.35,-.46,-.27,-.41]),.45,sh(c,.2));[[.19,-.3],[.12,-.23],[.24,-.22]].forEach(([x,y])=>stk(SO([x-.03,y-.012,x,y+.012,x+.03,y-.01]),.42,sh(c,.17)));
    // the near wing
    if(fy!==undefined)tf(-.04,-.45,1,()=>{const p=SP(WINGN,.8);cel(p,c3,{sd:.045,sc:sh(c,.14),lw:.9});[[-.1,-.2,-.09,-.4],[.0,-.22,.02,-.48],[.09,-.2,.13,-.42]].forEach(a=>stk(SO(a),.42,sh(c,.2)))},lerp(.05,-2.06,fy));
    else if(wg>.1)tf(-.02,-.44,1,()=>{const p=SP([-.08,.09,-.13,-.06,-.17,-.22,-.15,-.36,-.09,-.33,-.05,-.47,.01,-.39,.07,-.46,.1,-.33,.15,-.33,.14,-.17,.11,-.02,.06,.08]);cel(p,c3,{sd:.04,sc:sh(c,.14),lw:.9});[[-.09,-.3,-.05,-.12],[-.0,-.36,.01,-.14],[.08,-.3,.05,-.12]].forEach(a=>stk(SO(a),.42,sh(c,.2)))},-.55*wg-.05+(1-wg)*-.9);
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
  // its head: the end of the wood, beaten flat and wider than the rest, and single splinters that stand off where it has split
  [[-.15,.05,-.205,.115,-.13,.15,'#b98a56'],[.14,.04,.2,.085,.125,.17,'#c29560'],[-.1,.07,-.115,.2,-.055,.09,'#c29560'],[.06,.08,.085,.165,.105,.07,'#b98a56']].forEach(([x0,d0,x1,d1,x2,d2,c])=>{const q=SP([x0,D(d0-.02),x1,D(d1),x2,D(d2)],.55);cel(q,c,{sd:.015,lw:.8})});
  const f=SP([-.128,D(.1),-.156,D(.05),-.168,D(.0),-.14,D(-.04),-.07,D(-.062),.02,D(-.07),.1,D(-.056),.16,D(-.024),.172,D(.02),.15,D(.06),.126,D(.1),.04,D(.118),-.05,D(.112)],.75);cel(f,'#bd8b57',{sd:.05,dx:.8,dy:.6,sc:'#9c6d42',lw:.95});
  const e=EL(.002,D(-.014),.152,.046,0);cel(e,'#dcb581',{sd:.012,lw:.8});g.save();g.clip(e);stk(EL(-.012,D(-.016),.1,.029),.42,'#a87848');stk(EL(-.018,D(-.017),.05,.014),.42,'#a87848');stk(SO([-.02,D(-.018),.05,D(-.03),.1,D(-.052)]),.6,'#8a5f3a');stk(SO([-.02,D(-.016),-.07,D(.0),-.11,D(.02)]),.5,'#8a5f3a');g.restore();
  stk(SO([-.08,D(.05),-.078,D(.1)]),.42,'#8a5f3a');stk(SO([.03,D(.055),.034,D(.115)]),.5,'#8a5f3a')},lean||0);
// the earth it has pushed up. m its size, back/front of the post
const mound=(x,y,m,b,nc)=>tf(x,y,m,()=>{if(b){cel(SP([-.33,.03,-.26,-.055,-.13,-.075,.0,-.1,.12,-.07,.27,-.06,.35,.035,.0,.06]),'#7b4c30',{sd:.03,lw:.95});return}
  cel(SP([-.37,.1,-.31,.015,-.2,-.015,-.115,.03,-.06,.07,.02,.085,.1,.055,.16,-.005,.27,.0,.36,.05,.4,.115,.2,.15,.0,.16,-.22,.15]),'#8d5938',{sd:.05,lw:.95});
  [[-.23,.06,.045,.3],[.23,.055,.04,-.2],[.05,.115,.032,.1],[-.09,.12,.026,0]].forEach(([a,c,r,q])=>cel(EL(a,c,r*1.25,r,q),'#a06a45',{sd:.015,lw:.7}));if(!nc)[[-.46,.12,.026],[.5,.1,.03],[.43,.16,.018]].forEach(([a,c,r])=>cel(EL(a,c,r*1.3,r),'#8d5938',{sd:.01,lw:.65}))});
// a crumb of earth in the air
const crumb=(x,y,r,a,i)=>tf(x,y,r,()=>{const q=[[-1.05,.15,-.35,-.85,.95,-.6,.75,.55,-.45,.8],[-.85,-.5,.35,-.95,1.05,.15,.1,.85],[-1.1,-.05,-.1,-.7,1.05,-.45,.5,.75,-.6,.6]][i%3],p=PL(q,1);p.closePath();p._bb=[-1.1,-1,1.05,.85];cel(p,['#8d5938','#7b4c30','#a06a45'][(i*2)%3],{sd:.3,lw:r<.03?.45:.65})},a);
const burst=(x,y,L,c,a)=>{g.save();g.globalAlpha*=a===undefined?1:a;L.forEach(([d,r0,r1,w])=>{const q=d*Math.PI/180,u=Math.cos(q),v=Math.sin(q),m=lerp(r0,r1,.4);fl(PL([x+u*r0,y+v*r0,x+u*m-v*w,y+v*m+u*w,x+u*r1,y+v*r1,x+u*m+v*w,y+v*m-u*w]),c)});g.restore()};
const chip=(x,y,s,a)=>tf(x,y,s,()=>cel(PL([-.09,-.018,.05,-.03,.1,.004,-.02,.03]),'#dcb37c',{sd:.01,lw:.75}),a);

const foot_=(x,y,w,l)=>{const q=w/2,p=OPL([x-q*.96,y-.12,x+l+q*.98,y-.12,x+l*.6+q*.9,y+.2,x+q*.3,y+.42,x-q*.1,y+.46,x-q*.8,y+.26]);p.closePath();p._bb=[x-q,y-.12,x+q,y+.46];cel(p,'#6d4630',{sd:w*.3,sc:'#4d3022',lw:.95});stk(SO([x-q*.35,y-.02,x-q*.3,y+.2]),.45,'#452b1f');stk(SO([x+q*.4,y+.04,x+q*.3,y+.16]),.45,'#452b1f')};
/* what comes up the hole: the post, and tied under it whatever one finds in a kitchen when the post is too short. x 0 its middle, y 0 its upper end, about seven units long */
const besom=(x,y,l)=>tf(x,y,1,()=>{const st=SO([0,0,.012,l*.5,0,l]);cord(st,.066,'#6f8b9c');const T=[-.17,.5,-.12,.47,-.09,.53,-.04,.49,.0,.55,.05,.49,.09,.54,.13,.47,.18,.5],p=SP([-.045,-.02,.045,-.02,.07,.1,.13,.28,.19,.42,...T.slice().reverse().reduce((a,v,i,A)=>i%2?a:[...a,A[i+1],v],[]),-.18,.42,-.12,.26,-.07,.1],.7);tf(0,l-.06,1,()=>{cel(p,'#d0a24e',{sd:.05,sc:'#a27a34',lw:.95});[[-.02,.12,-.07,.42],[.03,.14,.06,.44],[.0,.2,-.01,.48],[.06,.2,.12,.42],[-.06,.2,-.12,.4]].forEach(a=>stk(SO(a),.45,'#87662e'));[.03,.1].forEach(v=>cord(SO([-.058-v*.25,v,0,v+.016,.058+v*.25,v]),.026,'#8c4a3c'))})}),
  // a tin ladle, upside down in nobody's soup
  ladle=(x,y,l)=>tf(x,y,1,()=>{cord(SO([0,0,-.012,l*.5,.0,l]),.05,'#a3a9ab');const b=SP([-.19,l+.0,-.19,l+.1,-.13,l+.22,.0,l+.27,.13,l+.22,.19,l+.1,.19,l+.0],.75);cel(b,'#b4babb',{sd:.06,sc:'#7f878b',lw:.95});const m=EL(.0,l+.0,.19,.05);cel(m,'#6d7478',{sd:.012,lw:.8});fl(EL(-.11,l+.12,.022,.05,.3),'rgba(250,250,244,.75)')}),
  // an umbrella, rolled up, its tip above and its hook below
  brolly=(x,y)=>tf(x,y,1,()=>{cord(SO([.0,1.1,.0,1.68,.012,1.86,.08,1.97,.18,1.975,.245,1.89,.25,1.78]),.075,'#a8683a');cord(SO([0,-.06,0,.1]),.045,'#4a3a32');
    const p=SP([-.028,.06,.028,.06,.07,.3,.105,.62,.12,.94,.155,1.2,.085,1.145,.03,1.23,-.03,1.145,-.09,1.225,-.15,1.15,-.12,.9,-.105,.6,-.065,.28],.75);cel(p,'#5f83a3',{sd:.055,sc:'#446079',lw:.95});stk(SO([.0,.16,.035,.6,.03,1.2]),.55,'#38526a');stk(SO([-.02,.2,-.05,.62,-.085,1.18]),.5,'#38526a');cord(SO([-.112,.66,.0,.7,.113,.655]),.05,'#c9b06a');fl(EL(.05,.685,.017,.017),'#6d5528')}),
  bind=(x,y,w,c,n)=>{for(let i=0;i<n;i++)cord(SO([x-w/2,y+i*.034,x,y+.014+i*.034,x+w/2,y-.004+i*.034]),.034,c)};
const poleA=()=>{brolly(-.02,5.36);ladle(.05,3.62,1.62);bind(.02,5.52,.2,'#d8c7a4',3);bind(.01,5.7,.22,'#d8c7a4',2);besom(-.05,1.52,1.72);
  // the ladle hangs on the broom by a striped stocking: twice round and knotted, and the foot of it dangles
  {const F=SP([.1,3.74,.2,3.7,.29,3.76,.31,3.9,.3,4.04,.4,4.07,.5,4.1,.56,4.17,.53,4.26,.42,4.27,.28,4.24,.17,4.18,.13,4.06,.16,3.92,.14,3.84],.8);cel(F,'#eadfc6',{sd:.035,lw:.95});g.save();g.clip(F);[3.74,3.85,3.96].forEach((y,i)=>fl(PL([.05,y+.03,.4,y-.02,.4,y+.035,.05,y+.085],1),'#b2473c'));fl(SP([.1,4.02,.22,4.04,.27,4.14,.2,4.3,.05,4.3]),'#b2473c');fl(SP([.45,4.0,.44,4.14,.43,4.34,.7,4.34,.7,4.0]),'#b2473c');g.restore();ink(F,.95);
    const p=SP([-.12,3.68,.13,3.64,.16,3.76,.14,3.94,.1,4.0,-.09,4.02,-.12,3.86]);cel(p,'#eadfc6',{sd:.03,lw:.95});g.save();g.clip(p);[3.7,3.81,3.92].forEach(y=>fl(SP([-.2,y+.03,.0,y+.02,.2,y-.02,.2,y+.035,.0,y+.075,-.2,y+.085]),'#b2473c'));g.restore();ink(p,.95);cel(EL(.12,3.76,.06,.055,.3),'#eadfc6',{sd:.015,lw:.85})}
  post(0,1.9,1.9,0);bind(-.012,1.58,.3,'#d8c7a4',3);bind(-.012,1.75,.29,'#d8c7a4',2)};
// an apple, and what is left of it
const appleV=(x,y,r,a)=>tf(x,y,r,()=>{cord(SO([.02,-.72,.1,-1.05,.24,-1.3]),.16,'#6a4a30');cel(SP([-1,-.1,-.75,-.8,-.05,-.7,.75,-.82,1,-.08,.62,.86,.02,.78,-.6,.88]),'#c2463a',{sd:.42,sc:'#8e2f2b',lw:.95});fl(EL(-.42,-.32,.24,.15,-.6),'rgba(255,232,206,.5)')},a||0),
  // a cap of red skin above and below, between them what the teeth have left, two pips
  coreV=(x,y,r,a)=>tf(x,y,r,()=>{cord(SO([.0,-.7,.07,-1.02,.2,-1.26]),.15,'#6a4a30');const p=SP([-.6,-.66,-.36,-.93,-.02,-.78,.34,-.94,.6,-.68,.48,-.42,.24,-.22,.17,.04,.25,.32,.47,.5,.52,.72,.26,.93,.0,.84,-.26,.94,-.52,.72,-.46,.5,-.24,.3,-.17,.02,-.25,-.24,-.48,-.42],.85);cel(p,'#f3e6c2',{sd:.14,sc:'#d3bb87',lw:0});g.save();g.clip(p);fl(SP([-.9,-1.2,.9,-1.2,.9,-.6,.46,-.52,.24,-.62,.0,-.54,-.24,-.63,-.46,-.52,-.9,-.6],.8),'#c2463a');fl(SP([-.9,1.2,.9,1.2,.9,.6,.4,.62,.2,.7,.0,.63,-.2,.71,-.4,.62,-.9,.6],.8),'#b03c32');fl(EL(-.05,.08,.055,.12,.15),'#4a2f20');fl(EL(.07,-.12,.05,.11,-.15),'#4a2f20');g.restore();ink(p,.95)},a||0);
