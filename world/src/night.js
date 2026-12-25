// "Night": the valley on the other side of the world, where it is night when it is day here. An old miner finds a post among her turnips, again.
// Evaluated after base.js, kit.js, hollow.js, lib_wash.js. Painted the right way up; on the page it hangs upside down.
(()=>{const W=window.W1;
// ---------- her things ----------
W.fryPan=(o)=>{o=o||{};const ir='#4b515d',H=.47,R=.28,cx=H+R-.015,ry=R*(o.t||.5),d=.085;
  const h=RPB([-.12,-.036,H*.45,-.026,H+.05,-.05,H+.05,.05,H*.45,.028,-.12,.04],.022,.01,3);cel(h,'#626975',{sd:.02,dx:-.4,lw:.95});stk(SO([-.02,-.006,H*.4,-.004,H-.03,.0]),.4,'#3b404a');fl(CIR(-.078,.002,.015),OUT);
  const p=new Path2D();p.moveTo(cx-R,-.035);p.bezierCurveTo(cx-R*.97,-.035+d+ry*.35,cx-R*.62,-.035+d+ry*.86,cx,-.035+d+ry*.9);p.bezierCurveTo(cx+R*.62,-.035+d+ry*.86,cx+R*.97,-.035+d+ry*.35,cx+R,-.035);p.ellipse(cx,-.035,R,ry,0,0,Math.PI,true);p.closePath();p._bb=[cx-R,-.035-ry,cx+R,-.035+d+ry*.9];
  cel(p,ir,{sd:.06,dx:-.5,dy:.8,sc:'#2f343e'});
  const e=ELL(cx,-.035,R,ry);fl(e,'#6b7380');ink(e,.8);const q=ELL(cx,-.032,R*.89,ry*.86);fl(q,'#2d323c');g.save();g.clip(q);fl(ELL(cx+.01,.035,R*.8,ry*.74),'#434a57');g.restore();stk(q,.55);
  cel(RPB([H-.045,-.045,H+.035,-.055,H+.035,.05,H-.045,.04],.02,.01,5),'#565c68',{sd:.012,lw:.8});fl(CIR(H-.012,-.02,.0135),'#a9b0ba');fl(CIR(H-.01,.02,.0135),'#a9b0ba')};
// a plait along pts, w0 to w1 thick: n strands that cross over each other from side to side. One outline round all of it, finer lines where a strand goes under the next
W.plait=(pts,w0,w1,n,c)=>{const A=sampleSO(pts,1),m=A.length/2,L=[0];for(let i=1;i<m;i++)L.push(L[i-1]+Math.hypot(A[i*2]-A[i*2-2],A[i*2+1]-A[i*2-1]));const T=L[m-1],at=u=>{const d=clamp(u,0,1)*T;let i=1;while(i<m-1&&L[i]<d)i++;const t=(d-L[i-1])/(L[i]-L[i-1]||1);return [lerp(A[i*2-2],A[i*2],t),lerp(A[i*2-1],A[i*2+1],t),Math.atan2(A[i*2+1]-A[i*2-1],A[i*2]-A[i*2-2])]};
  const lob=(i,fn)=>{const u=(i+.3)/n,[x,y,a]=at(u),w=lerp(w0,w1,u**.8),l=T/n,d=i%2?1:-1;tf(x,y,1,()=>fn(SP([-l*.62,d*w*.02,-l*.4,d*w*.34,l*.12,d*w*.55,l*.72,d*w*.44,l*1.28,d*w*.02,l*1.2,-d*w*.2,l*.55,-d*w*.16,-l*.2,-d*w*.2],.95),l,w,d,i),a)};
  for(let i=n-1;i>=0;i--)lob(i,p=>{g.lineWidth=OLW/K*1.42*1.05;g.strokeStyle=OUT;g.lineJoin='round';g.stroke(p)});
  for(let i=n-1;i>=0;i--)lob(i,(p,l,w,d)=>{cel(p,i%2?sh(c,.05):c,{sd:w*.16,dx:-.3,lw:.55});stk(SO([-l*.15,d*w*.12,l*.3,d*w*.27,l*.82,d*w*.14]),.38,sh(c,.22))});return at};
// her pointing hand: an old finger, a little bent
W.point=(x,y,s,a,c)=>tf(x,y,s,()=>{cel(SP([-.02,-.07,.08,-.075,.17,-.07,.235,-.045,.25,-.015,.225,.012,.15,.0,.07,.0]),c,{sd:.018,dx:-.4,lw:.95});stk(SO([.15,-.068,.158,-.035]),.4,sh(c,.3));
  cel(SP([-.12,-.04,-.07,-.09,.02,-.085,.085,-.045,.105,.015,.08,.075,.0,.1,-.09,.085,-.125,.03]),c,{sd:.03,dx:-.4,lw:1});stk(SO([.1,.012,.045,.018]),.5,sh(c,.35));stk(SO([.088,.055,.035,.055]),.5,sh(c,.35));
  cel(SP([-.05,-.035,.02,-.055,.075,-.03,.07,.0,.0,.005,-.045,.01]),hi(c,.03),{sd:.012,lw:.7});cel(RPB([-.155,-.075,-.085,-.09,-.08,.095,-.15,.085],.02,.02,2),sh(c,.12),{sd:.015,lw:.85})},a);
// ---------- the old miner on the other side: everybody's body, a head of her own ----------
W.granny=(x,y,s,o)=>tf(x,y,s,()=>{o=o||{};g.scale(o.f||1,1);const Q=Object.assign({lean:.03,sx:.985,sy:1.02,hs:.02,ax:.29,al:.02,ar:-.06,bx:-.17,hx:.1,hy:.0,nod:.04,N:[-.5,-.88],a:-104,sh:[-.2,-.46],H:[.64,-.36],ha:-.04,br:[-.25,-.62,-.43,-.575,-.535,-.45,-.53,-.33,-.58,-.23]},o.P);
  const coat='#b8893e',pants='#5b4c46',boots='#6e4e36',glove='#8a6040',hair='#c3bcb0',sc='#a5483a',ap='#d9cfba';
  if(!o.nosh)shadowE(0,.01,.6,.08,.34,'#1a1420');
  const bob=LEG,hip=-.13-bob,hs=Q.hs;
  limb([-.09+hs,hip,Q.bx,-.1],.13,pants,sh(pants,.15));dwBoot(Q.bx,0,boots,1,0);limb([.09+hs,hip,Q.ax-.02,-Q.al-.12],.13,sh(pants,-.04),sh(pants,.15));dwBoot(Q.ax,-Q.al,boots,0,Q.ar);
  g.save();g.translate(hs,-bob);g.translate(0,-.14);g.rotate(Q.lean);g.scale(Q.sx,Q.sy);g.translate(0,.14);
  const AL=.42,reach=(S,X,Y,back,el,mx)=>{let dx=X-S[0],dy=Y-S[1],d=Math.hypot(dx,dy)||1e-6;const go=Math.min(Math.max(0,d-AL),mx);S=[S[0]+dx/d*go,S[1]+dy/d*go];let nx=-dy/d,ny=dx/d;d-=go;if(el<0){nx=-nx;ny=-ny}const b=d<AL?Math.sqrt(AL*AL-d*d)*.42+.03:.03,ex=(S[0]+X)/2+nx*b,ey=(S[1]+Y)/2+ny*b;limb([S[0],S[1],ex,ey,X,Y],.15,back?sh(coat,.08):coat,sh(coat,.16));return Math.atan2(Y-ey,X-ex)};
  const th=Q.a*Math.PI/180,D=[Math.cos(th),Math.sin(th)],N=Q.N,G=[N[0]-D[0]*.02,N[1]-D[1]*.02];
  // the far arm points at the thing
  const aF=reach([.16,-.43],Q.H[0],Q.H[1],1,1,.42);W.point(Q.H[0]+.03,Q.H[1],1.08,Q.ha===undefined?aF*.5:Q.ha,glove);
  // her coat, wide at the hem, and the apron over it
  const T=SP([-.45,-.035,-.35,-.22,-.26,-.4,-.15,-.55,.02,-.58,.17,-.54,.27,-.4,.36,-.22,.46,-.05,.3,.0,.12,-.03,-.06,.005,-.26,-.03]);cel(T,coat,{sd:.08,dx:-.6,lw:1.05});g.save();g.clip(T);[[-.22,-.3,-.29,-.14,-.31,.0],[-.12,-.31,-.15,-.16,-.13,.0]].forEach(a=>stk(SO(a),.5,sh(coat,.2)));
  const A=SP([.0,-.56,.2,-.56,.31,-.38,.42,-.18,.5,-.02,.3,-.03,.12,-.06,-.04,-.03,-.06,-.2,-.05,-.36]);cel(A,ap,{sd:.05,lw:.95});stk(SO([.12,-.31,.16,-.2,.15,-.06]),.45,sh(ap,.2));stk(SO([.3,-.31,.35,-.2,.37,-.05]),.45,sh(ap,.2));cel(RPB([.05,-.24,.25,-.24,.26,-.11,.06,-.1],.03,.02,3),hi(ap,.02),{sd:.015,lw:.6});cord(SO([-.5,-.325,-.24,-.335,.02,-.34,.4,-.32]),.045,ap);g.restore();ink(T,1.05);
  const head=fn=>{g.save();g.translate(Q.hx,Q.hy);g.translate(0,-.5);g.rotate(Q.nod);g.translate(0,.5);fn();g.restore()},hx=0,hy=-.78,P=a=>a.map((v,i)=>v+(i%2?hy:hx));
  // the plait swings behind her
  head(()=>{const at=W.plait(Q.br,.18,.1,7,hair),[bx,by,ba]=at(1);tf(bx,by,1,()=>{cel(SP([.0,-.04,.08,-.075,.17,-.05,.24,-.055,.19,-.005,.24,.05,.15,.045,.09,.07,.0,.045]),hair,{sd:.02,lw:.85});stk(SO([.05,-.02,.13,-.02]),.4,sh(hair,.22));cel(RPB([-.035,-.058,.035,-.062,.04,.062,-.03,.058],.015,.02,3),sc,{sd:.012,lw:.8})},ba)});
  // the near arm lifts the pan; its shoulder is behind her big head, like everybody's
  tf(G[0],G[1],1,()=>W.fryPan(),th);const aN=reach(Q.sh,N[0],N[1],0,-1,.2);fist(N[0],N[1],.12,aN,glove,0);
  // ---- the head
  head(()=>{
  const H=SP(P([-.28,.06,-.31,-.13,-.21,-.29,-.02,-.33,.2,-.29,.32,-.15,.335,-.02,.33,.1,.355,.18,.4,.27,.39,.35,.3,.4,.14,.385,-.04,.33,-.2,.21]));cel(H,SKIN,{sd:.08,dx:-.7,sc:SKSH,lw:1.1});
  // she shouts: the mouth is cut into the one shape of her head
  g.save();g.clip(H);const M=SP(P([.13,.2,.2,.165,.3,.155,.4,.15,.45,.22,.4,.29,.3,.32,.19,.31,.13,.27]));fl(M,'#5e2a26');g.save();g.clip(M);fl(SP(P([.2,.3,.3,.26,.42,.28,.42,.36,.2,.36])),'#b4615a');cel(RRc(hx+.3,hy+.235,hx+.352,hy+.33,.014),'#efe4cc',{sd:0,lw:.6});g.restore();stk(M,.9);g.restore();
  fl(EL(hx+.17,hy+.11,.075,.045),'rgba(196,84,74,.42)');[[.105,.06,.085,.13,.11,.2],[-.005,-.015,-.045,-.04],[-.005,.02,-.05,.03]].forEach(a=>stk(SO(P(a)),.5,'#a9694f'));
  dwarfEye(hx+.145,hy-.0,'open',2);
  const nx=hx+.335,ny=hy+.075;cel(SP([nx-.1,ny-.06,nx,ny-.12,nx+.12,ny-.06,nx+.15,ny+.05,nx+.08,ny+.12,nx-.04,ny+.12,nx-.11,ny+.05]),SKIN,{sd:.04,dx:-.4,sc:SKSH,lw:1});fl(EL(nx+.05,ny+.03,.065,.045),'rgba(196,84,74,.5)');
  cel(SP(P([-.02,-.13,.05,-.175,.17,-.125,.285,-.02,.26,.005,.17,-.05,.08,-.085,.0,-.09])),hi(hair,.03),{sd:.02,lw:.9});
  // the scarf: over the crown, down the cheek, knotted under the chin
  const S=SP(P([.31,-.2,.27,-.34,.08,-.45,-.17,-.42,-.36,-.27,-.41,-.03,-.35,.18,-.2,.34,.02,.43,.12,.42,.09,.36,.0,.25,-.05,.08,-.03,-.07,.06,-.18,.18,-.215]));cel(S,sc,{sd:.07,dx:-.7,lw:1.05});g.save();g.clip(S);
  stk(SO(P([.27,-.235,.1,-.235,-.02,-.16,-.095,-.02,-.1,.12,-.05,.27,.06,.4])),.8,'#e0c794');[[-.13,.3,-.26,.12,-.3,-.03],[-.12,.24,-.2,.05,-.19,-.1]].forEach(a=>stk(SO(P(a)),.5,sh(sc,.2)));[[.04,-.36],[-.13,-.335],[-.29,-.235],[-.345,.03],[-.235,.02],[-.27,.17],[-.14,-.12]].forEach(([a,b],i)=>fl(EL(hx+a,hy+b,.019,.017,i),'#e4cfa0'));g.restore();ink(S,1.05);
  cel(SP(P([.08,.42,.2,.5,.3,.6,.18,.6,.08,.52])),sc,{sd:.02,lw:.9});cel(SP(P([.04,.44,.06,.58,-.02,.68,-.05,.55,-.0,.46])),sh(sc,.05),{sd:.02,lw:.9});cel(EL(hx+.065,hy+.44,.055,.05),sc,{sd:.02,lw:.9});
  // her lamp: a strap, a small brass pot, a shallow round dish with a flame in it
  g.save();g.clip(S);cel(SP(P([.4,-.3,.2,-.335,-.1,-.27,-.42,-.1,-.44,-.03,-.1,-.2,.2,-.275,.4,-.23])),'#6b4a30',{sd:.01,lw:.8});g.restore();
  tf(hx+.27,hy-.285,1,()=>{const br='#b8863e';cel(RPB([-.085,-.075,.02,-.085,.025,.075,-.08,.07],.025,.01,2),br,{sd:.025,dx:-.5,lw:.9});cel(RRc(-.055,-.115,-.005,-.075,.012),br,{sd:.008,lw:.75});
    const B=SP([.015,-.03,.03,-.1,.075,-.142,.092,-.1,.1,0,.092,.1,.075,.142,.03,.1,.015,.03]);cel(B,'#a8703c',{sd:.03,dx:-.5,lw:.9});cel(ELL(.082,0,.026,.142),'#ecd29a',{sd:0,lw:.85})},.1);
  if(o.lampAt)o.lampAt(g.getTransform().transformPoint(new DOMPoint(hx+.365,hy-.275)))});
  g.restore()});
// ---------- the goose: neck out, beak open, as cross as she is ----------
W.goose=(x,y,s,f)=>tf(x,y,s,()=>{g.scale(f,1);const wh='#e6ddcb',sd='#b9ad9c',og='#cf8a42';shadowE(-.05,.01,.42,.06,.32,'#141222');
  [[-.1,.0],[.12,-.0]].forEach(([u],i)=>{cord(SO([u-.02,-.2,u+.01,-.1,u,-.02]),.05,sh(og,i?0:.1));cel(SP([u-.05,.0,u-.01,-.045,.06+u,-.03,.17+u,-.005,.16+u,.02,.05+u,.015]),sh(og,i?0:.1),{sd:.01,lw:.8})});
  // tail and body are one shape, the neck grows out of it
  const B=SP([-.62,-.62,-.5,-.56,-.38,-.57,-.2,-.6,.0,-.61,.13,-.67,.18,-.8,.2,-.97,.27,-1.1,.39,-1.13,.455,-1.05,.41,-.965,.325,-.92,.32,-.76,.36,-.52,.3,-.28,.12,-.15,-.12,-.14,-.34,-.22,-.47,-.38,-.57,-.5]);cel(B,wh,{sd:.08,dx:-.4,sc:sd,lw:1});
  g.save();g.clip(B);stk(SO([.19,-.66,.26,-.6,.31,-.52]),.45,sh(wh,.22));g.restore();
  // the wing, lifted: three feathers behind each other
  cel(SP([.12,-.52,.0,-.62,-.2,-.72,-.42,-.86,-.58,-.9,-.52,-.78,-.58,-.74,-.47,-.66,-.5,-.6,-.34,-.5,-.16,-.36,.04,-.34]),hi(wh,.02),{sd:.05,sc:sd,lw:.95});stk(SO([-.5,-.78,-.32,-.66,-.16,-.58]),.5,sh(wh,.25));stk(SO([-.46,-.66,-.3,-.56,-.14,-.5]),.5,sh(wh,.25));
  // the beak, open, a tongue in it; the eye under a frown
  cel(SP([.4,-.99,.46,-.985,.53,-.945,.575,-.9,.5,-.905,.41,-.94]),sh(og,.08),{sd:.01,lw:.85});cel(SP([.43,-1.0,.5,-1.0,.57,-.975,.55,-.96,.48,-.975]),'#b4615a',{sd:0,lw:.55});cel(SP([.425,-1.11,.51,-1.095,.6,-1.045,.625,-1.01,.54,-1.01,.44,-1.02]),og,{sd:.015,lw:.9});stk(SO([.5,-1.065,.53,-1.055]),.45,sh(og,.35));
  fl(EL(.35,-1.045,.022,.026),EYEC);stk(SO([.29,-1.09,.35,-1.09,.4,-1.062]),.95)});
// ---------- what grows and stands there ----------
// turnips: broad lobed leaves, never blades; no two roots alike (kx, ky: how round, how long)
const tleaf=(x,y,l,w,a,c)=>tf(x,y,1,()=>{const p=SP([-.012,.01,-w*.28,-l*.3,-w*.2,-l*.42,-w*.5,-l*.62,-w*.42,-l*.86,0,-l,w*.44,-l*.84,w*.5,-l*.58,w*.2,-l*.4,w*.26,-l*.26,.014,.01]);cel(p,c,{sd:w*.16,dx:-.4,lw:.8});stk(SO([0,-.01,w*.04,-l*.45,0,-l*.86]),.5,hi(c,.14))},a);
const troot=(x,y,s,a,c,kx,ky)=>tf(x,y,s,()=>{kx=kx||1;ky=ky||1;const M=P=>P.map((v,i)=>i%2?v*(v>0?ky:1):v*kx),b=SP(M([-.12,-.02,-.105,-.1,-.05,-.135,.045,-.135,.108,-.1,.12,-.02,.09,.06,.035,.11,.02,.16,.03,.23,.015,.25,-.005,.17,-.025,.115,-.085,.065]));cel(b,'#e4d8c6',{sd:.035,sc:'#b7a08f',lw:.95});
  g.save();g.clip(b);fl(SP(M([-.16,-.06,-.12,-.18,0,-.2,.12,-.18,.16,-.05,.1,-.045,.05,-.06,.0,-.04,-.06,-.055,-.11,-.035])),c||'#99566f');fl(EL(-.055*kx,-.1,.03,.018,-.5),rgba('#ffffff',.25));stk(SO([-.06*kx,.045*ky,-.01,.055*ky]),.45,'#a48c7a');stk(SO([.02,.085*ky,.045*kx,.08*ky]),.45,'#a48c7a');g.restore();ink(b,.95)},a);
// a field stone: flat broken faces, no two alike
const fstone=(x,y,rx,ry,seed,c,m)=>{const R=mulb(seed),n=7,P=[],a0=R()*TAU;for(let i=0;i<n;i++){const a=a0+(i+(R()-.5)*.55)/n*TAU,q=.84+R()*.24;P.push(x+Math.cos(a)*rx*q,y+Math.sin(a)*ry*q)}const p=RPB(P,Math.min(rx,ry)*.45,.02,seed);cel(p,c,{sd:ry*.34,dx:-.5,lw:.9});g.save();g.clip(p);fl(SP([x-rx*.7,y-ry*.5,x-rx*.1,y-ry*.95,x+rx*.6,y-ry*.6,x+rx*.1,y-ry*.25,x-rx*.45,y-ry*.1]),rgba(hi(c,.12),.5));const q=m===undefined?seed%3:m,z=R()*.2;if(q===1)stk(OPL([x-rx*(.5-z),y-ry*1.0,x-rx*(.28-z),y-ry*.2,x+rx*(.15+z),y+ry*.12]),.5,sh(c,.25));else if(q===3)stk(OPL([x-rx*.1,y+ry*1.05,x+rx*z,y+ry*.45,x-rx*(.4-z),y+ry*.1]),.5,sh(c,.25));else if(q===2)stk(OPL([x+rx*1.05,y-ry*(.35-z),x+rx*(.5-z),y-ry*.05,x+rx*(.42+z),y+ry*.4]),.5,sh(c,.25));g.restore();ink(p,.9);return p};
// a pan that has met the post before: it hangs by its handle. k 0: the point went right through; k 1: it took a piece of the rim along
const oldPan=(x,y,s,a,k,hole)=>tf(x,y,s,()=>{const ir='#4d525c',L=.3+.05*k,R=.21-.01*k,cy=L+R-.01;cel(RPB([-.024,-.03,.024,-.03,.034,L,-.034,L],.012,.01,k+3),'#616772',{sd:.012,lw:.85});cel(CIR(0,.0,.017),'#a9a49a',{sd:0,lw:.7});
  if(k){const at=(r,t)=>[Math.cos(t)*r,cy+Math.sin(t)*r],p=new Path2D(),t0=.7,t1=1.42;p.arc(0,cy,R,t1,t0+TAU);[[.72,.78],[.56,.98],[.68,1.14],[.62,1.32]].forEach(([r,t])=>p.lineTo(...at(R*r,t)));p.closePath();p._bb=[-R,cy-R,R,cy+R];cel(p,'#6a717c',{sd:.03,lw:.95});g.save();g.clip(p);fl(CIR(0,cy,R*.87),ir);stk(CIR(0,cy,R*.87),.5);g.restore();ink(p,.95);stk(SO([...at(R*.56,.98),...at(R*.34,.86),...at(R*.2,1.5)]),.6);return}
  const c=CIR(0,cy,R);cel(c,'#6a717c',{sd:.03,lw:.95});const q=CIR(0,cy,R*.87);fl(q,ir);stk(q,.5);
  tf(-.015,cy+.01,1,()=>{const h=RPB([-.06,-.035,-.012,-.07,.05,-.048,.072,.012,.028,.066,-.04,.05,-.075,.012],.01,.012,2);cel(h,hole||'#e2dccd',{sd:0,lw:.85});[[-.055,-.035,-.085,-.07,-.092,-.105],[.052,-.045,.09,-.058],[.026,.064,.034,.098,.062,.128]].forEach(z=>stk(z.length>4?SO(z):OPL(z),.6))})},a);
// a crown of the flat trees that grow there: uneven lobes above, almost flat below
const crown=(x,y,w,h,seed)=>{const R=mulb(seed),p=new Path2D(),n=5+(R()*2|0),T=[0];for(let i=0;i<n;i++)T.push(T[i]+.55+R()*.9);const P=T.map(t=>{const a=Math.PI*(1+t/T[n]);return [x+Math.cos(a)*w/2,y+Math.sin(a)*h]}),lob=(a,b,k)=>{const dx=b[0]-a[0],dy=b[1]-a[1],nx=dy*k,ny=-dx*k;p.bezierCurveTo(a[0]+nx+dx*.02,a[1]+ny+dy*.02,b[0]+nx-dx*.02,b[1]+ny-dy*.02,b[0],b[1])};
  p.moveTo(...P[0]);for(let i=0;i<n;i++)lob(P[i],P[i+1],.42+R()*.16);const m=3+(R()*2|0),Q=[P[n]];let u=0;const U=[];for(let i=0;i<m;i++){u+=.6+R()*.8;U.push(u)}U.forEach((q,i)=>Q.push([x+w/2-w*q/u,y+(i===m-1?0:h*(.02+R()*.1))]));for(let i=0;i<m;i++)lob(Q[i],Q[i+1],.2+R()*.1);p.closePath();p._bb=[x-w*.6,y-h*1.4,x+w*.6,y+h*.4];return p};
// a worm that has put its nose out into the light. x,y: the tip of its nose; it looks to the left
const worm=(x,y,s)=>tf(x,y,s,()=>{const P=[.02,.0,.13,-.035,.25,.01,.36,.075,.49,.07,.6,.0,.72,-.03,.83,.02],A=sampleSO(P,1),n=A.length/2,c='#c98d84',L=[],Q=[];
  g.save();g.lineCap='round';g.lineJoin='round';g.lineWidth=.14;g.strokeStyle=W.lg(.1,0,1.15,0,[[0,'rgba(28,18,22,.5)'],[.62,'rgba(28,18,22,.5)'],[1,'rgba(28,18,22,0)']]);g.stroke(SO([.1,-.02,...P.slice(4),.96,.09,1.1,.13]));g.restore();
  for(let i=0;i<n;i++){const j=Math.max(1,Math.min(n-2,i)),dx=A[j*2+2]-A[j*2-2],dy=A[j*2+3]-A[j*2-1],d=Math.hypot(dx,dy),u=i/(n-1),w=.043*Math.min(1,.55+u*5)*Math.min(1,(1-u)*3.2+.22);L.push(A[i*2]-dy/d*w,A[i*2+1]+dx/d*w);Q.unshift([A[i*2]+dy/d*w,A[i*2+1]-dx/d*w])}
  const p=SP([...L.filter((_,i)=>(i>>1)%4===0),...Q.filter((_,i)=>i%4===0).flat()],.8);cel(p,c,{sd:.028,sc:'#9c6262',lw:.8});g.save();g.clip(p);fl(SP([.24,-.08,.35,-.06,.37,.16,.22,.12]),'rgba(240,196,176,.6)');
  for(let i=6;i<n-4;i+=5){const dx=A[i*2+2]-A[i*2-2],dy=A[i*2+3]-A[i*2-1],d=Math.hypot(dx,dy);stk(SO([A[i*2]-dy/d*.045,A[i*2+1]+dx/d*.045,A[i*2]+dx/d*.008,A[i*2+1]+dy/d*.008,A[i*2]+dy/d*.045,A[i*2+1]-dx/d*.045]),.35,'rgba(120,66,66,.55)')}g.restore();ink(p,.8);fl(CIR(.062,-.024,.0125),EYEC)});
// light on a layer, without the pale seam a multiplied edge gets: the ground under the paint is ink
const lit=(layer,amb,L,o)=>{const v=W.view,x=layer.getContext('2d'),k=document.createElement('canvas');k.width=v.W;k.height=v.H;k.getContext('2d').drawImage(layer,0,0);x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='destination-over';x.fillStyle=(o&&o.under)||OUT;x.fillRect(0,0,v.W,v.H);x.restore();W.lit(layer,amb,L||[],o);x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='destination-in';x.drawImage(k,0,0);x.restore();return layer};
// ---------- the picture ----------
const scene=()=>{const PX=.56,MX=3.2,MY=3.3,MR=1.4,GX=2.68,GYY=6.5,GS=1.75,B=W.view.u/60.465;
  const put=(L,o)=>{o=Object.assign({},o);if(o.blur)o.blur*=B;W.put(L,o)};
  // ===== the sky =====
  W.all(W.lg(0,0,0,5.6,[[0,'#101b3f'],[.3,'#1a3162'],[.62,'#30598c'],[.86,'#6595b8'],[1,'#8fb8cc']]));
  W.glow(MX,MY,5.2,'#a8cbe0',.5);W.glow(MX,MY,2.7,'#dfeef0',.5);
  const CL=[[.2,2.2,2.5,.3,3,'#31598c','#6792b8',-.08,.045,.7],[.62,2.5,1.5,.13,16,'#3a6596','#749fc0',-.05,.03,.62],[5.75,1.5,2.7,.3,5,'#2a4f82','#5f8cb4',.08,.045,.8],[4.55,1.74,1.35,.12,9,'#335c8f','#6f9bc0',.05,.03,.7]];
  {const R=mulb(11),t=document.createElement('canvas').getContext('2d'),C=CL.map(c=>crown(c[0],c[1],c[2]+.12,c[3]+.06,c[4]));for(let i=0;i<120;i++){const x=R()*6.5,y=R()**1.35*4.4,d=Math.hypot(x-MX,y-MY),r=.006+R()**3*.017,a=clamp((d-1.5)/1.4,0,1)*(1-y/5.2)*(.45+R()*.55);if(a<.05||C.some(p=>t.isPointInPath(p,x,y))||(x>5.62&&x<6.18&&y<2.4))continue;fl(CIR(x,y,r),rgba('#eef4f2',a));if(r>.017)W.glow(x,y,r*7,'#cfe2f0',.28*a)}}
  // long clouds: the moon lights the edge that looks at it
  CL.forEach(([x,y,w,h,seed,c,l,dx,dy,a])=>{const p=crown(x,y,w,h,seed),L=W.layer(()=>{fl(p,l);g.save();g.clip(p);g.translate(dx,dy);g.filter=`blur(${4*B}px)`;fl(p,c);g.filter='none';g.restore()});put(L,{a,blur:1.1})});
  // ===== the moon =====
  const moon=CIR(MX,MY,MR);{const q=g.createRadialGradient(MX-.2,MY-.2,.1,MX,MY,MR);q.addColorStop(0,'!#fbf6e0');q.addColorStop(.72,'!#f5edcc');q.addColorStop(1,'!#e6dab2');g.fillStyle=q;g.fill(moon)}
  g.save();g.clip(moon);{const X=(a)=>a.map((v,i)=>(i%2?MY:MX)+v*MR);// its seas, the other way up than we know them
    const sea=W.layer(()=>{const s='#bcae8c';fl(SP(X([.62,.62,.3,.72,-.02,.6,-.1,.38,.12,.24,.42,.28,.66,.4])),s);fl(SP(X([.0,.62,-.2,.7,-.38,.56,-.34,.38,-.14,.34,.02,.44])),s);fl(SP(X([-.3,.42,-.52,.44,-.66,.22,-.52,.04,-.3,.12,-.22,.28])),s);fl(SP(X([-.6,.02,-.74,-.06,-.72,-.26,-.56,-.24,-.5,-.08])),s);fl(SP(X([.92,.3,.7,.42,.52,.18,.56,-.12,.78,-.24,.96,-.02])),s);fl(SP(X([.42,-.12,.6,-.3,.48,-.46,.24,-.4,.22,-.2])),s);fl(EL(MX-.84*MR,MY+.38*MR,.13*MR,.09*MR,.9),s)});put(sea,{a:.38,blur:6});put(sea,{a:.16,blur:2})}g.restore();
  // ===== the hills =====
  const loaf=(L,m)=>x=>{let y=9;L.forEach(([c,w,h,b])=>{const d=(x-c)/w;if(Math.abs(d)<1)y=Math.min(y,b-h*(1-Math.abs(d)**2.4)**.62)});return Math.min(y,m)};
  const ridge=(f,c0,c1,H,lc)=>{const a=[];for(let x=-.3;x<=6.8;x+=.06)a.push(x,f(x));const p=PL([...a,7,9,-1,9],1);p.closePath();let t=9;for(let i=1;i<a.length;i+=2)t=Math.min(t,a[i]);fl(p,W.lg(0,t,0,t+H,[[0,c0],[1,c1]]));
    // the face of light: the slopes that look at the moon
    g.save();g.clip(p);const l=W.layer(()=>{for(let i=0;i<a.length-4;i+=2){const x=a[i],y=a[i+1],s=(a[i+3]-y)/.06,k=clamp((x<MX?-s:s)*1.1+.35,0,1)*clamp(1-Math.abs(x-MX)/4.2,0,1);if(k>.02)fl(EL(x,y+.12,.1,.22),rgba(lc,k*.5))}});put(l,{blur:5});g.restore()};
  const h1=loaf([[-.3,1.7,1.0,5.5],[1.55,1.35,.78,5.5],[3.5,1.75,1.12,5.5],[5.7,1.7,1.3,5.5]],5.5),h2=loaf([[.35,1.4,.62,5.66],[2.6,1.5,.5,5.66],[4.55,1.5,.62,5.68],[6.4,1.2,.7,5.7]],5.6);
  // far trees and houses: only shapes and one light each
  const umb=(x,y,s,c,c2)=>tf(x,y,s,()=>{taper([-.02,.05,.0,-.24,.12,-.48,.2,-.62],.085,.045,c,{lw:0});taper([.01,-.24,-.12,-.42,-.27,-.55],.05,.03,c,{lw:0});taper([.1,-.44,.02,-.56,-.02,-.66],.04,.025,c,{lw:0});fl(crown(-.3,-.54,.44,.13,4),c);fl(crown(.12,-.63,.72,.2,9),c);g.save();g.translate(-.02,-.03);g.scale(.94,.8);fl(crown(.13,-.73,.7,.2,9),rgba(c2,.55));g.restore()});
  const hut=(x,y,s,k,c,r,rl,wx)=>tf(x,y,s,()=>{const wl=[SP([-.3,.2,-.31,-.2,-.27,-.36,.26,-.36,.32,-.2,.3,.2]),SP([-.36,.22,-.37,-.14,-.32,-.28,.32,-.28,.38,-.12,.36,.22]),SP([-.26,.2,-.28,-.22,-.24,-.4,.24,-.4,.28,-.24,.27,.2])][k],rf=[SP([-.38,-.25,-.33,-.42,-.2,-.62,-.03,-.74,.05,-.75,.2,-.64,.34,-.42,.39,-.25,.2,-.29,.0,-.3,-.2,-.29]),SP([-.45,-.17,-.4,-.32,-.24,-.5,-.04,-.6,.1,-.58,.3,-.44,.43,-.27,.46,-.15,.2,-.2,.0,-.22,-.22,-.2]),SP([-.36,-.28,-.32,-.48,-.2,-.72,-.04,-.86,.06,-.85,.2,-.7,.31,-.48,.36,-.27,.2,-.33,.0,-.34,-.2,-.33])][k],tp=[[.12,-.68],[.2,-.5],[.13,-.76]][k];
    fl(RPB([tp[0]-.045,tp[1]+.06,tp[0]-.04,tp[1]-.12,tp[0]+.04,tp[1]-.13,tp[0]+.05,tp[1]+.06],.01,.01,2),r);fl(wl,c);fl(rf,r);g.save();g.clip(rf);g.translate(x<MX?-.05:.05,.06);fl(rf,rl);g.restore();W.eye(wx,-.13,.05,'!#ffd27a',.5)});
  // each stands behind the crest of its own hill
  const on=(h,x,w)=>Math.max(h(x-w),h(x),h(x+w))+.012;
  {const x=.4,y=h1(.4)-.03,sx=x+.108,sy=y-.33,L=W.layer(()=>{const a=[],b=[];for(let i=0;i<=24;i++){const u=i/24,cx=sx+.028*Math.sin(u*6+.4)+.1*u*u,w=.013+.036*u;a.push(cx-w,sy-.55*u);b.unshift([cx+w,sy-.55*u])}const p=PL([...a,...b.flat()],1);p.closePath();fl(p,W.lg(0,sy-.55,0,sy,[[0,'rgba(214,228,234,0)'],[1,'rgba(214,228,234,.6)']]))});put(L,{blur:1.2});hut(x,y,.54,1,'#8fb2c9','#93b8ce','#5580a6',-.06)}
  ridge(h1,'#7fa9c4','#6b98ba',1.2,'#d5e6e6');
  W.mist(5.12,.5,'#a9c9d8',.32,4,7);
  umb(1.12,on(h2,1.12,.05),.84,'#3a5f88','#5c88ac');hut(4.06,on(h2,4.06,.2),.72,2,'#7fa3bd','#86adc6','#416489',-.02);
  ridge(h2,'#5b87ad','#456d94',.9,'#bcd6de');
  W.mist(5.55,.35,'#9fc0d4',.28,9,8);
  // ===== the fence, woven of twigs; the bed begins behind it =====
  {const L=W.layer(()=>{const w=earthWave(-.5,7,.7,5.86,3,.05,.03,.3);fl(waveBand(w,6.3),'#5f493a')});lit(L,'#5f7fb2',[]);put(L)}
  const fence=W.layer(()=>{const X=[-.25,.2,.86,1.3,1.8,2.3,2.86,3.36,3.8,4.34,4.8],R=mulb(23);X.forEach((x,i)=>{const h=.54+R()*.17;tf(x,5.98,1,()=>cel(SP([-.045,.02,-.05,-h*.5,-.04,-h,.0,-h-.025,.045,-h+.01,.05,-h*.5,.045,.02]),'#7d6248',{sd:.02,lw:.8}),(R()-.5)*.09)});
    for(let r=0;r<5;r++){const y=5.86-r*.085;for(let i=(r%2);i<X.length;i+=2){const a=X[i-1]===undefined?X[i]-.4:X[i-1],b=X[i+1]===undefined?X[i]+.4:X[i+1],j=(R()-.5)*.03;cel(SP([a+.03,y+j,a+.12,y-.03+j,X[i],y-.045,b-.12,y-.028+j,b-.03,y+j,b-.12,y+.032,X[i],y+.035,a+.12,y+.034]),mix('#8d6f4e','#6f583f',R()),{sd:.012,lw:.7})}}});
  lit(fence,'#6584b6',[[5.3,5.6,1.5,'#ffb060',.7],[PX,5.6,.9,'#ffc070',.5]]);W.rim(fence,.1,-1,.035,'#b9d3e6',.5);put(fence);
  // ===== her house =====
  const WX=5.92,WY=5.44,Wh=.52,Ww=.5;
  const dome=(()=>{const L=sampleSO([4.44,4.7,4.45,4.42,4.56,4.02,4.78,3.6,5.1,3.2,5.5,2.92,5.9,2.8],1),Q=sampleSO([7.9,4.6,7.85,4.2,7.6,3.62,7.2,3.18,6.7,2.88,6.2,2.78],1),p=(a,v)=>{const n=a.length/2-1,i=clamp(v,0,1)*n,j=Math.min(n-1,i|0),t=i-j;const e=v<0?v:0;return [lerp(a[j*2],a[j*2+2],t),lerp(a[j*2+1],a[j*2+3],t)-e*1.9]};return (u,v)=>{u=clamp(u,0,1);const l=p(L,v),r=p(Q,v),c=Math.cos(Math.PI*u);return [(l[0]+r[0])/2-(r[0]-l[0])/2*c,lerp(l[1],r[1],u)-Math.sin(Math.PI*u)*(.2*(1-clamp(v,0,1))+.02)]}})();
  const house=W.layer(()=>{const wall=SP([4.9,6.06,4.83,5.6,4.88,5.0,5.05,4.5,5.5,4.3,6.6,4.2,7.2,4.6,7.3,6.1,6.0,6.1]);cel(wall,'#d6cfc0',{sd:.14,sc:'#a59c92'});
    g.save();g.clip(wall);const q=W.lg(0,4.3,0,5.05,[[0,'rgba(34,30,46,.8)'],[1,'rgba(34,30,46,0)']]);g.fillStyle=q;g.fillRect(4,4,3,1.2);g.globalAlpha*=.25;g.fillStyle=brushPat();g.fillRect(4,4,3,2.4);g.restore();
    // field stones at its foot
    [[4.98,5.98,.13,.1],[5.22,5.99,.12,.12],[5.48,5.97,.15,.13],[5.77,6.0,.15,.1],[6.03,5.97,.13,.13],[6.3,5.99,.15,.11],[6.55,5.97,.12,.13]].forEach(([x,y,a,b],i)=>fstone(x,y,a,b,i*7+3,['#a39179','#94846f','#aa997f'][i%3]));
    // the frame of the window, a rough beam over it, the sill
    cel(RPB([WX-Ww/2-.07,WY+.03,WX-Ww/2-.06,WY-Wh-.05,WX+Ww/2+.06,WY-Wh-.05,WX+Ww/2+.07,WY+.03],.02,.02,3),'#8a6444',{sd:.03,lw:.9});plank(WX-.39,WY-Wh-.06,WX+.42,WY-Wh-.09,.13,'#7d5a3e',{sd:.03,lw:.9});plank(WX-.35,WY+.07,WX+.38,WY+.06,.09,'#8f694a',{sd:.02,lw:.9});
    // pans she no longer cooks with
    oldPan(5.1,5.03,.75,.06,0);oldPan(5.37,4.88,.63,-.05,1)});
  lit(house,[[0,'#7f9cc8'],[.5,'#7290c0'],[.72,'#6785b6'],[1,'#50699c']],[[WX,WY-.1,1.35,'#ffb457',1],[WX,WY+.5,1.1,'#ffae50',.6]]);put(house);
  // the window itself: supper stands on the sill and grows cold
  {const p=RPB([WX-Ww/2,WY,WX-Ww/2+.01,WY-Wh,WX+Ww/2-.01,WY-Wh+.01,WX+Ww/2,WY],.02,.015,5);fl(p,W.lg(0,WY-Wh,0,WY,[[0,'!#f0a94e'],[.55,'!#ffd98a'],[1,'!#ffe6a6']]));g.save();g.clip(p);
    [[-1],[1]].forEach(([d])=>{const x=WX+d*Ww/2;fl(SP([x,WY-Wh-.03,x-d*.24,WY-Wh-.03,x-d*.2,WY-Wh+.16,x-d*.06,WY-Wh+.28,x-d*.05,WY-.1,x+d*.02,WY-.1]),'!rgba(196,104,52,.62)')});g.restore();ink(p,.8);
    g.lineCap='butt';plank(WX-.005,WY,WX+.005,WY-Wh,.035,'#6e4c34',{sd:0,lw:.5});plank(WX-Ww/2,WY-Wh*.52,WX+Ww/2,WY-Wh*.53,.032,'#6e4c34',{sd:0,lw:.5});
    cord(SO([WX-.05,WY-.08,WX+.05,WY-.2]),.02,'#b08a5c');cel(SP([WX-.2,WY-.1,WX-.09,WY-.115,WX+.01,WY-.105,WX-.0,WY-.02,WX-.05,WY+.025,WX-.14,WY+.025,WX-.19,WY-.02]),'#96705a',{sd:.02,lw:.75});
    [[-.16,0,.022,.2],[-.075,.02,.018,.14]].forEach(([d,q,k,l])=>stk(SO([WX+d,WY-.14-q,WX+d-k,WY-.14-l*.33-q,WX+d+k,WY-.14-l*.68-q,WX+d-k*.4,WY-.14-l-q]),.8,'rgba(255,250,232,.7)'))}
  // the thatch: bundles of straw, laid in rows from the eaves up, every bundle over the ones below it
  const thatch=W.layer(()=>{const R=mulb(47),base='#c2a56c',dk='#5a4530';
    const q=(u,v,w,l)=>(a,b)=>dome(u+a*w,v+b*l),low=(f)=>{const r=()=>R()*.3,k=R();return k<.4?[...f(-.56,.5),...f(-.44,.06-r()),...f(-.22,.16),...f(-.04,.0-r()),...f(.16,.14),...f(.38,.04-r()),...f(.58,.5)]:k<.75?[...f(-.56,.5),...f(-.42,.12),...f(-.2,-.06-r()),...f(.04,.16),...f(.32,.04-r()),...f(.48,.16),...f(.58,.5)]:[...f(-.56,.5),...f(-.46,.14),...f(-.3,.02-r()*.6),...f(-.08,.02),...f(.12,-.1-r()*.5),...f(.34,.04),...f(.48,.12),...f(.58,.5)]};
    // the roof as one mass: its outline runs along the ends of the lowest bundles
    const E=[];{let u=-.0;while(u<1){const w=.045+R()*.075;E.push(E.length?[u+w*.5,-.02+R()*.035,w*1.14,.12+R()*.03]:[u+w*.5,.025,w*1.14,.09]);u+=w}}const EP=E.map(([u,v,w,l])=>{const f=q(u,v,w,l),lo=low(f);return {f,lo,p:SP([...f(-.5,1),...lo,...f(.5,1)],.85)}});
    const body=[];for(let u=0;u<=1.001;u+=.05)body.push(...dome(u,.03));for(let v=.1;v<=1;v+=.1)body.push(...dome(1,v));for(let u=.9;u>=0;u-=.1)body.push(...dome(u,1));for(let v=.95;v>.03;v-=.1)body.push(...dome(0,v));
    // the clay pipe stands in the top
    tf(6.05,2.78,1,()=>{cel(SP([-.12,.1,-.115,-.4,-.1,-.54,.1,-.54,.12,-.4,.13,.1]),'#a86d4c',{sd:.05,lw:1});cel(RPB([-.145,-.53,.145,-.545,.15,-.45,-.14,-.435],.025,.02,4),'#b97e58',{sd:.02,lw:.95});stk(SO([.05,-.43,.03,-.34,.06,-.27]),.5,'#6e4430')},-.07);
    const A=new Path2D();const bp=PL(body,1);bp.closePath();A.addPath(bp);EP.forEach(e=>A.addPath(e.p));g.lineWidth=OLW/K*1.42*1.05;g.strokeStyle=OUT;g.lineJoin='round';g.stroke(A);fl(bp,sh(base,.1));
    const bun=(u,v,w,l,c)=>{const f=q(u,v,w,l),lo=low(f),p=SP([...f(-.5,1),...lo,...f(.5,1)],.85);g.save();g.translate(.012,.05);fl(p,rgba(dk,.3));g.restore();fl(p,c);stk(SO(lo),.5,rgba(dk,.85));
      for(let k=0;k<4;k++){const a=-.4+k*.26+(R()-.5)*.12,b=.12+R()*.3;stk(SO([...f(a,b),...f(a*.96,b+.25),...f(a*.92,b+.45+R()*.25)]),.42,R()<.6?rgba(dk,.55):hi(c,.1))}};
    const col=()=>{const k=R();return k<.25?sh(base,.05):k<.5?hi(base,.05):k<.62?mix(base,'#a9a06a',.5):base};
    EP.forEach(e=>{const c=col();fl(e.p,c);for(let k=0;k<4;k++){const a=-.38+k*.25+(R()-.5)*.1,b=.15+R()*.2;stk(SO([...e.f(a,b),...e.f(a,b+.3),...e.f(a,b+.6)]),.42,rgba(dk,.55))}});
    [.13,.27,.41,.55,.69,.82].forEach((v,r)=>{let u=-.02-R()*.05;while(u<1){const w=.06+R()*.085;bun(u+w*.5,v+(R()-.5)*.05,w*1.15,.2+R()*.04,col());u+=w*(.92+R()*.12)}});
    // the last straw is gathered round the pipe and tied
    const nk=SP([5.83,2.84,5.91,2.74,5.945,2.6,5.95,2.49,6.0,2.475,6.05,2.5,6.11,2.47,6.16,2.49,6.2,2.475,6.205,2.6,6.24,2.74,6.33,2.84,6.27,3.02,6.19,2.95,6.1,3.06,6.0,2.96,5.93,3.03,5.86,2.94],.85);fl(nk,hi(base,.02));stk(SO([5.8,2.835,5.9,2.76,5.945,2.6,5.95,2.49,6.0,2.475,6.05,2.5,6.11,2.47,6.16,2.49,6.2,2.475,6.205,2.6,6.25,2.755,6.36,2.815]),.95);stk(SO([5.84,2.9,5.93,3.03,6.0,2.96,6.1,3.06,6.19,2.95,6.27,3.02,6.32,2.9]),.5,rgba(dk,.85));[[6.0,2.66,5.96,2.8,5.92,2.94],[6.06,2.66,6.06,2.8,6.06,2.96],[6.13,2.66,6.16,2.8,6.21,2.92]].forEach(a=>stk(SO(a),.45,rgba(dk,.6)));
    // the shade of night on the side that turns away from the moon
    const T=new Path2D();T.addPath(bp);EP.forEach(e=>T.addPath(e.p));g.save();g.clip(T);g.fillStyle=W.lg(4.4,2.9,6.6,4.9,[[0,'rgba(255,240,205,.18)'],[.35,'rgba(60,44,50,0)'],[1,'rgba(40,28,44,.42)']]);g.fillRect(4,2.4,4,2.7);g.restore();
    lash(6.07,2.62,-.03,.33,.07,6)});
  lit(thatch,[[0,'#8c9cc4'],[.35,'#8496c0'],[.55,'#6e84b2'],[1,'#50699c']],[[WX,WY-.45,1.15,'#ffae50',.7]]);W.rim(thatch,-1,-.55,.055,'#d2e2ea',.36);
  // its smoke goes up into the still night and is lost in it
  {const s=(c,k,a,b,dx)=>{const L=W.layer(()=>{const R=mulb(6);for(let i=0;i<=30;i++){const u=i/30,r=(.05+.2*u**1.1)*(.8+R()*.4)*k;fl(CIR(6.0+dx-.12*Math.sin(u*5.4)*(.35+u)-.3*u*u,2.2-u*2.0,r),rgba(c,(1-u)**1.5))}});put(L,{a,blur:b})};s('#9db4c8',1,.42,2.6,0);s('#e2ecee',.55,.3,2.4,-.04)}
  put(thatch);
  W.glow(WX,WY-.25,1.9,'#ffb24e',.4);
  // ===== the garden =====
  // front row: place, size, lean, how round, how long, colour
  const TU=[[1.38,.95,.16,1.05,.9,[[-.85,.31,0],[.78,.27,0],[-.24,.41,1],[.36,.32,2]]],[4.16,.72,.12,.92,1.25,[[.66,.25,1],[-.34,.37,2]]],[5.42,1.0,-.1,1.12,.84,[[-.98,.26,0],[.74,.31,0],[-.4,.34,2],[.12,.42,1]]],[6.03,1.22,.05,1.02,1.08,[[-.78,.34,0],[.98,.26,0],[.5,.33,2],[-.22,.43,1]]]],
    // the soil: heaped round every root, burst open where the post came up
    cut=x=>{let y=6.74+.03*Math.sin(x*1.7+.5)+.011*Math.sin(x*9.1+1)+.007*Math.sin(x*21.7);TU.forEach(([a,s])=>y-=.09*s*Math.exp(-(((x-a)/.22)**2)));const d=x-PX;y-=.2*Math.exp(-((Math.abs(d)/(d<0?.27:.34))**2.2))+.035*Math.exp(-(((d-.27)/.07)**2))-.03*Math.exp(-(((d+.24)/.05)**2));return y};
  const gr=W.layer(()=>{const a=[];for(let x=-.3;x<=6.8;x+=.08)a.push([x,cut(x)+.02]);const p=PL([-.3,5.98,...[.4,1.1,1.9,2.7,3.5,4.3,5.1,5.9,6.8].flatMap((x,i)=>[x,5.95+.02*Math.sin(i*2.1)]),6.8,7.2,...a.reverse().flat()],1);p.closePath();p._bb=[-.3,5.9,6.8,7];fl(p,'#5f493a');g.save();g.clip(p);
    // heaped earth: the moon on its backs, shade in the furrows; every furrow begins and ends somewhere
    fl(rectP(-1,5.8,9,7.2),W.lg(0,5.92,0,6.75,[[0,'#a08068'],[.4,'#b89478'],[1,'#b48f70']]));
    // rows of heaped earth. The moon stands behind them: their crests are light, the side they turn to us lies in the shade
    const row=(x0,x1,y,h,seed)=>{const L=W.layer(()=>{const R=mulb(seed),U=[],n=Math.max(4,Math.round((x1-x0)/.15)),low=x=>y+.022*Math.sin(x*2.3+seed);for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n+(R()-.5)*.06;U.push(x,low(x)-h*(.05+R()*.55))}
      const A=sampleSO(U,1),m=A.length/2,D=[],T=[];for(let i=0;i<m;i+=5){const x=A[i*2];D.unshift([x,low(x)+h*1.25]);T.unshift([x,low(x)-h*1.35])}
      const up=PL([...A,...T.flat()],1),dn=PL([...A,...D.flat()],1);up.closePath();dn.closePath();
      fl(up,W.lg(0,y-h*1.3,0,y-h*.1,[[0,'rgba(240,214,190,0)'],[1,'rgba(240,214,190,.42)']]));fl(dn,W.lg(0,y-h*.5,0,y+h*1.2,[[0,'rgba(58,40,46,.66)'],[.4,'rgba(58,40,46,.36)'],[1,'rgba(58,40,46,0)']]));
      g.globalCompositeOperation='destination-in';g.fillStyle=W.lg(x0,0,x1,0,[[0,'rgba(0,0,0,0)'],[Math.min(.4,.55/(x1-x0)),'rgba(0,0,0,1)'],[1-Math.min(.4,.55/(x1-x0)),'rgba(0,0,0,1)'],[1,'rgba(0,0,0,0)']]);g.fillRect(-1,5,9,3)});g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(L,0,0);g.restore()};
    row(-.7,1.5,6.1,.05,3);row(1.0,4.1,6.07,.045,8);row(3.5,7.2,6.1,.05,13);row(-.8,.8,6.3,.075,31);row(.6,3.4,6.29,.075,19);row(2.8,5.5,6.32,.08,23);row(4.9,7.3,6.3,.08,37);row(1.5,4.3,6.6,.1,43);row(4.0,7.3,6.61,.1,47);
    // lumps the hoe has left
    const R=mulb(8);for(let i=0;i<30;i++){const r=.014+R()*R()*.03,x=R()*6.6,y=6.0+R()*.68;fl(EL(x+.003,y+r*.6,r*1.6,r*.9),'rgba(50,34,38,.5)');fl(EL(x,y-r*.1,r*1.35,r*.8),'rgba(196,164,138,.85)')}
    // the bed has cracked round the post
    [[PX+.12,6.5,PX+.3,6.46,PX+.42,6.4],[PX+.12,6.58,PX+.36,6.6],[PX-.12,6.52,PX-.26,6.44,PX-.44,6.45]].forEach((z,i)=>taper(z.length>4?z:[z[0],z[1],(z[0]+z[2])/2,(z[1]+z[3])/2-.02,z[2],z[3]],.035,.008,'#4a3428',{lw:0}));
    g.globalAlpha*=.3;g.fillStyle=brushPat();g.fillRect(-1,5.8,9,1.2);g.restore()});
  lit(gr,'#8aa5d6',[[WX,6.2,1.8,'#ffae54',.75,.4],[.75,6.55,1.0,'#ffc070',.5,.6]]);put(gr);
  // the row behind: only the shoulders of the roots look out of the earth
  const back=W.layer(()=>{[[1.05,6.13,.8,.06,[[-.8,.2,0],[.25,.22,1]]],[5.7,6.12,.82,.06,[[.7,.22,0],[-.62,.24,0],[.02,.3,1]]],[6.47,6.17,.84,-.04,[[-.6,.22,0],[.12,.29,1]]]].forEach(([x,y,s,a,LV],i)=>{const lf=k=>LV.forEach(([t,l,z])=>{if(!z===k)tleaf(x+.05*Math.sin(t),y-(k?.04:.085),l*s*1.12,l*.72*s,t+a,z?'#6f8d44':'#5f7d3c')});lf(true);g.save();g.beginPath();g.rect(x-1,y-1,2,1+.035);g.clip();troot(x,y,s,a,0,.95+i*.05,.5);g.restore();lf(false)})});lit(back,'#8aa5d6',[[WX,6.2,1.8,'#ffae54',.75,.4],[.75,6.55,1.0,'#ffc070',.5,.6]]);put(back);
  {const H=[[1.05,6.13,.8,3],[5.7,6.12,.82,5],[6.47,6.17,.84,9]].map(([x,y,s,k])=>{const R=mulb(k*7+2),j=()=>(R()-.5)*.03;return [x-.27*s,y+.085,x-.2*s,y+.03+j(),x-.09*s,y+.01+j()*.5,x+.04*s,y+.022,x+.16*s,y+.005+j(),x+.24*s,y+.04+j(),x+.3*s,y+.085]});
   const L=W.layer(()=>H.forEach(U=>{const y=U[1],p=SP([...U,(U[0]+U[12])/2,y+.05]);fl(p,W.lg(0,y-.085,0,y+.03,[[0,'#c9a88c'],[.45,'#b89478'],[1,'rgba(184,148,120,0)']]))}));lit(L,'#8aa5d6',[[WX,6.2,1.8,'#ffae54',.75,.4],[.75,6.55,1.0,'#ffc070',.5,.6]],{under:'#b89478'});put(L);H.forEach(U=>stk(SO(U.slice(2,12)),.6,'#3f302c'))}
  // ===== the earth, cut open =====
  const sec=W.layer(()=>{const a=[];for(let x=-.3;x<=6.8;x+=.06)a.push(x,cut(x));const p=PL([...a,6.8,9,-.3,9],1);p.closePath();p._bb=[-.3,6.5,6.8,9];inkSil(p,1);g.save();g.clip(p);fl(p,W.lg(0,6.6,0,7.4,[[0,'#4c3528'],[1,'#5a4030']]));
    const w1=earthWave(-.5,7,.9,7.32,21,.2,.1,.45),w2=earthWave(-.5,7,1.1,7.84,33,.24,.12,.55),w3=earthWave(-.5,7,1.3,8.3,41,.18,.1,.6);fl(waveBand(w1,9.2),'#75553f');fl(waveBand(w2,9.2),'#63483a');fl(waveBand(w3,9.2),'#56433f');
    const R=mulb(19);for(let i=0;i<170;i++)fl(EL(R()*6.6,6.75+R()*1.9,.015+R()*.03,.01+R()*.018),R()<.55?'rgba(40,26,22,.35)':'rgba(196,154,118,.24)');
    [[3.17,7.74,.13,.1,0],[2.86,7.66,.27,.17,1],[1.72,7.42,.1,.065,0],[4.3,7.4,.17,.075,0],[5.36,7.92,.21,.14,3],[5.95,7.46,.085,.07,0],[2.2,8.26,.16,.09,0],[4.12,8.34,.12,.1,1]].forEach(([x,y,a,b,m],i)=>fstone(x,y,a,b,i*11+4,['#8d7a68','#9a8570','#7f6d5e'][i%3],m));
    worm(.665,8.02,1);
    g.globalAlpha*=.35;g.fillStyle=brushPat();g.fillRect(-1,6,9,3);g.restore();ink(p,1.25)});
  lit(sec,[[0,'#8fa9d2'],[.78,'#86a0cc'],[.88,'#6c85b8'],[1,'#5668a0']],[[PX,7.0,1.0,'#ffc070',.45],[PX+.08,8.04,.62,'#ffdf9a',.75]]);put(sec);
  // ===== the post, its hole and the turnip it has brought along =====
  {const hole=W.layer(()=>{const L=[],Q=[],R=mulb(4);for(let y=7.3;y<=8.8;y+=.09){const k=clamp((y-7.42)/.3,0,1),h=lerp(.125,.036,k*k*(3-2*k))+(R()-.5)*.008;L.push(PX-h,y);Q.unshift([PX+h,y])}const p=PL([...L,...Q.flat()],1);p.closePath();fl(p,'#17121d');stk(p,.7)});put(hole);
   const core=W.layer(()=>{g.lineCap='butt';g.lineWidth=.017;g.strokeStyle=W.lg(0,7.55,0,8.6,[[0,'rgba(255,226,150,0)'],[.5,'!rgba(255,226,150,.5)'],[1,'!rgba(255,232,170,.95)']]);g.beginPath();g.moveTo(PX,7.5);g.lineTo(PX,8.8);g.stroke()});put(core);put(core,{op:'screen',blur:2,a:.9})}
  const wood='#a9774a',post=()=>tf(PX,0,1,()=>{const p=OPL([-.02,5.18,.022,5.17,.07,5.33,.122,5.5,.118,6.2,.125,7.0,.12,7.36,-.12,7.37,-.126,6.7,-.118,6.0,-.124,5.51,-.075,5.34]);p.closePath();p._bb=[-.13,5.17,.13,7.37];cel(p,wood,{sd:.05,lw:1});g.save();g.clip(p);
      // three cuts of the axe made its point
      fl(OPL([-.02,5.16,-.14,5.5,-.05,5.53,.0,5.18]),hi(wood,.1));fl(OPL([.022,5.16,.14,5.5,.05,5.55,.0,5.18]),sh(wood,.12));stk(SO([-.004,5.19,-.03,5.38,-.05,5.53]),.45,sh(wood,.26));stk(SO([.004,5.19,.03,5.4,.052,5.55]),.45,sh(wood,.26));
      stk(SO([-.05,5.62,-.06,6.1,-.045,6.7]),.45,sh(wood,.24));stk(SO([.045,5.75,.055,6.25]),.45,sh(wood,.24));stk(SO([.02,6.45,.05,6.9,.04,7.2]),.45,sh(wood,.24));fl(EL(.035,6.36,.026,.036),sh(wood,.26));stk(EL(.035,6.36,.045,.06),.4,sh(wood,.26));g.restore();ink(p,1);
      // the frayed head, down here
      cel(SP([-.135,7.3,-.155,7.42,-.1,7.45,-.07,7.5,-.03,7.44,.03,7.5,.07,7.445,.13,7.47,.155,7.4,.135,7.3,.0,7.27]),'#c79a68',{sd:.02,lw:.9});[[-.08,7.34,-.095,7.42],[.0,7.33,.0,7.42],[.08,7.34,.095,7.42]].forEach(a=>stk(SO(a),.5,'#8a6440'))});
  const clod=(x,y,a,b,seed,c)=>{const R=mulb(seed),P=[],n=6;for(let i=0;i<n;i++){const t=(i+(R()-.5)*.5)/n*TAU,q=.82+R()*.3;P.push(x+Math.cos(t)*a*q,y+Math.sin(t)*b*q)}const p=RPB(P,Math.min(a,b)*.25,.01,seed);cel(p,c,{sd:b*.5,dx:-.4,lw:.8});return p};
  const pl=W.layer(()=>{const tx=PX,ty=5.68,s=1.75;tleaf(tx-.06,ty-.15,.42,.27,-1.02,'#64843c');tleaf(tx+.06,ty-.17,.28,.2,.92,'#64843c');post();troot(tx,ty,s,.1);// the skin has burst where the wood came through
      stk(SO([tx-.03,ty-.2,tx-.06,ty-.1,tx-.02,ty-.02,tx-.05,ty+.06]),.7);tleaf(tx-.08,ty-.17,.32,.22,-2.0,'#7a9848');tleaf(tx+.08,ty-.15,.31,.21,2.75,'#7a9848');
      // clods it has pushed out of its way
      [[.2,-.03,.12,.09,0],[-.36,-.03,.075,.05,1],[.47,-.02,.045,.032,3]].forEach(([x,d,a,b,i])=>clod(PX+x,cut(PX+x)+d,a,b,i*3+2,['#b08a68','#a37c58','#a37c58','#96714f'][i]))});
  lit(pl,[[0,'#7f9ccc'],[.75,'#86a2d0'],[.9,'#6076aa'],[1,'#3a4874']],[[PX+.1,5.55,1.4,'#ffd694',1.15],[PX,7.6,.5,'#ffd890',.5]]);put(pl);
  // ===== the goose and she =====
  {const h=W.layer(()=>{fl(ELL(GX-.12,6.56,.92,.1),'#120c1a');fl(ELL(4.64,6.55,.42,.055),'#120c1a')});put(h,{a:.5,blur:3.5})}
  const goose=W.layer(()=>W.goose(4.7,6.52,.82,-1));lit(goose,'#8ea9d6',[[WX,5.6,2.2,'#ffb45c',.7]]);W.rim(goose,1,-.2,.05,'#ffd08a',.7);put(goose);
  let lp=null;const me=W.layer(()=>W.granny(GX,GYY,GS,{f:-1,lampAt:p=>{const k=W.view.u*W.D;lp=[p.x/k,p.y/k]}}));
  lit(me,[[0,'#6f8dc2'],[.6,'#84a0d2'],[1,'#7d98ca']],[[1.45,5.7,1.6,'#ffc27a',.62],[3.8,6.2,1.7,'#ffb45c',.45]]);W.rim(me,1,-.7,.055,'#dfeaf0',.55);put(me);
  // the front row, half in the earth: nearer to us than she is
  const front=W.layer(()=>{TU.forEach(([x,s,a,kx,ky,LV],i)=>{const y=cut(x)+.05,q=s*1.75;const c=['#6f8f42','#7c9a4a','#68873e'][i%3];const lf=(k)=>LV.forEach(([t,l,z])=>{if(!z===k)tleaf(x+.07*s*Math.sin(t)+(k?0:.02*t),y-(k?.1:.195)*s,l*s,l*.66*s,t+a,z?z>1?hi(c,.03):c:sh(c,.05))});lf(true);troot(x,y,q,a,['#99566f','#a4627a','#8d5270'][i%3],kx,ky);lf(false)})});
  {const s=W.layer(()=>TU.forEach(([x,q,a,kx,ky])=>fl(SP([x-.24*q*kx,cut(x)+.06,x-.2*q,cut(x)+.24*q,x,cut(x)+.42*q*ky,x+.2*q,cut(x)+.24*q,x+.24*q*kx,cut(x)+.06]),'#0e0a12')));put(s,{a:.45,blur:4})}
  lit(front,[[0,'#7f9ccc'],[.75,'#86a2d0'],[.85,'#6c84b6'],[1,'#3a4874']],[[PX,6.3,1.5,'#ffc880',.6],[WX,6.3,1.6,'#ffb45c',.65]]);W.rim(front,.2,-1,.035,'#cfe2ee',.4);put(front);
  // the light of her lamp on the thing
  {const [x,y]=lp;W.glow(x,y,.62,'!#ffc868',.7);const b=W.layer(()=>{const p=PL([x+.02,y-.12,PX-.45,5.12,PX-.45,6.2,x+.02,y+.13],1);p.closePath();fl(p,W.lg(x,0,PX-.45,0,[[0,'!rgba(255,200,104,.62)'],[1,'!rgba(255,200,104,.1)']]))});put(b,{op:'screen',blur:5});
   const f=SP([x+.03,y-.035,x-.03,y-.04,x-.085,y-.012,x-.1,y+.012,x-.05,y+.03,x+.03,y+.04]);fl(f,'!#ffc65e');fl(SP([x+.025,y-.016,x-.02,y-.02,x-.06,y+.004,x-.02,y+.02,x+.025,y+.02]),'!#fff6d0')}
  // crumbs of earth it has thrown up
  {const c=W.layer(()=>{[[.17,6.31,.042,.032],[.25,6.05,.028,.022],[.9,6.3,.04,.03]].forEach(([x,y,a,b],i)=>clod(x,y,a,b,i*5+1,'#96714f'))});lit(c,'#8aa4d0',[[PX,5.8,1.2,'#ffd08a',.7]]);put(c)}
  // glow-worms over the beds
  [[3.72,5.42,.022],[4.42,5.34,.015],[4.62,6.62,.015],[.24,4.95,.013]].forEach(([x,y,r])=>{W.glow(x,y,r*9,'!#e6f08a',.55);fl(CIR(x,y,r),'!#fbffc8')});
  // ===== near: a branch of the tree in her garden =====
  const near=W.layer(()=>{const lf='#5f8768',wd='#7a604a',pad=(x,y,w,h,s)=>{const p=crown(x,y,w,h,s);silU(p,sh(lf,.06));g.save();g.clip(p);fl(crown(x-.06,y-.07,w*.96,h,s),lf);fl(crown(x-w*.12,y-h*.45,w*.5,h*.42,s+3),rgba(hi(lf,.07),.6));g.restore()};
    taper([.02,1.52,.0,1.2,.16,.86],.1,.05,wd,{});taper([.98,1.12,1.4,1.02,1.74,.94],.075,.04,wd,{});taper([-.4,1.66,.1,1.52,.62,1.34,1.1,1.02,1.34,.62],.21,.06,wd,{});taper([.5,1.4,.74,1.12,.72,.72],.09,.045,wd,{});
    pad(-.02,.92,1.0,.34,21);pad(1.76,1.0,.7,.2,8);pad(.98,.78,1.34,.38,5)});
  lit(near,[[0,'#33497c'],[1,'#3a5288']],[]);W.rim(near,1,.75,.035,'#a9c8dc',.3);put(near);
  W.vig(.3,'#0a1230');
};
W.pic('night',{w:6.45,h:8.6,u:60.465},scene);
})();1
