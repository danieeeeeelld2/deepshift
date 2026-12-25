// region 1, the machine's first minute. The cave of lib_wild.js (same walls, same dice), between "wild" (somebody else's) and "his" (his machine runs):
// he has just set it up, it shakes, its lantern has begun to burn, and everybody who lives here wants it out
(()=>{const W=window.W1,FY=6.02,Z=1.36,VX=5.35,G=FY+.05;
const OLD='#8f7860',RAW='#c28b55';
// the machine as the game draws its first level (rigFrame, rigWorks), with a longer beam for its lantern, and a boiler. a: how far it is pulled over (it stands on its left foot), b: how the boiler leans
const TILT=-.062,BT=.05,PX=VX-.875*Z,H=2.2,WY=.5-H,BX=VX+RIGX*Z;
const rot=(X,Y,o)=>{const dx=VX+X*Z-PX,dy=Y*Z,c=Math.cos(TILT),s=Math.sin(TILT);return[PX+dx*c-dy*s,G+dx*s+dy*c]};
const boi=(X,Y)=>{const c=Math.cos(BT),s=Math.sin(BT);return[BX+(X*c-Y*s)*Z,G+(X*s+Y*c)*Z]};
const machine=v=>{const D=rot(0,WY);
  // wheel, rope, drill, bucket: they hang straight down from the wheel, wherever it is pulled
  tf(D[0],D[1]-WY*Z,Z,()=>rigWorks(v,.4));
  tf(PX,G,1,()=>tf(VX-PX,0,Z,()=>{const c=RAW;
    [-1,1].forEach(d=>{cel(RRc(d*.75-.125,-.045,d*.75+.125,.06,.035),'#9a8872',{sd:.03,lw:.85});
      const k=H-.46;plank(d*postX(-k,H),-k,d*.15,-H+.05,.085,tone(c,-.04,0,0),{lw:.85});plank(d*.74,0,d*.44,-H,.145,c,{lw:1});
      [.32,.72].forEach(f=>{const y=-H*f,x=d*postX(y,H);stk(SO([x-.03,y-.13,x-.012,y,x-.03,y+.12]),.35,sh(c,.2))})});
    plank(-.9,-H,1.0,-H,.17,c,{lw:1});stk(SO([.62,-H-.02,.74,-H+.01,.88,-H-.01]),.35,sh(c,.2));
    [-1,1].forEach(d=>xLash(d*.455,-H,.18,.145,{a:-d*.135,t:.078,w:.09}));
    ibar(0,-H+.04,0,WY+.045,.075,RIGI,{lw:.8});cel(CIR(0,WY,.05),'#8b929f',{sd:.015,lw:.8});
    board(0,-H,.62,.34,'',.21,{c:'#d9a062',nails:false});nugget(0,-H,.105,'cu',5)}),TILT)};
const boiler=v=>{const sd=1,bc='#b9704a',[h]=rigLift(v,.4),a=h*.2/RIGW-2.3,D=rot(0,WY),C=[D[0]+Math.cos(a)*.13*Z,D[1]+Math.sin(a)*.13*Z],J=boi(-.08,-.86),ra=Math.atan2(C[1]-J[1],C[0]-J[0]);
  tf(J[0],J[1],Z,()=>cel(RRc(.02,-.07,.3,.07,.02),RIGB,{sd:.03,lw:.85}),ra);
  tf(BX,G,Z,()=>{
    tf(.05,0,1,()=>{cel(RRc(-.06,-1.22,.06,-.8,.015),RIGI,{sd:.02,lw:.85});cel(RRc(-.095,-1.28,.095,-1.19,.02),'#4d525c',{sd:.015,lw:.8})});
    const b=new Path2D();b.moveTo(-.23,-.04);b.lineTo(-.23,-.7);b.bezierCurveTo(-.23,-.98,.23,-.98,.23,-.7);b.lineTo(.23,-.04);b.closePath();b._bb=[-.23,-.91,.23,-.04];cel(b,bc,{sd:.07,dx:-.6,lw:1});
    [-.2,-.68].forEach(y=>{cel(RRc(-.245,y-.032,.245,y+.032,.012),'#6b717d',{sd:.012,lw:.75});[-.17,0,.17].forEach(x=>fl(CIR(x,y,.014),'#c9d0da'))});
    cel(CIR(0,-.44,.125),'#f2e8d2',{sd:.02,lw:.9});[-2.4,-1.57,-.74].forEach(q=>stk(OPL([Math.cos(q)*.08,-.44+Math.sin(q)*.08,Math.cos(q)*.105,-.44+Math.sin(q)*.105]),.4));
    stk(OPL([0,-.44,.075,-.4]),.7,'#b8402e');fl(CIR(0,-.44,.02),OUT);
    cel(RRc(-.27,-.05,.27,.05,.02),RIGI,{sd:.02,lw:.85})},BT);
  tf(0,0,1,()=>{const x0=J[0]+Math.cos(ra)*.3*Z,y0=J[1]+Math.sin(ra)*.3*Z;ibar(C[0],C[1],x0,y0,.05*Z,'#aab1bc',{lw:.8});cel(CIR(C[0],C[1],.04*Z),'#6b717d',{sd:0,lw:.75})})};
// steam from a seam, drawn edge by edge: a thin hard stream that opens and billows; two tones and no line, as the game draws breath and soot. pts: the way it takes;
// A, B: its two edges, [how far along the way, how far beside it, how much this lump bulges]; H: lumps that stand towards us [u, beside, r]
const steam=(pts,A,B,H,o)=>{o=o||{};const Q=sampleSO(pts,1),n=Q.length/2,L=[0];for(let i=1;i<n;i++)L.push(L[i-1]+Math.hypot(Q[i*2]-Q[i*2-2],Q[i*2+1]-Q[i*2-1]));
  const at=(u,h)=>{const d=clamp(u,0,1)*L[n-1];let i=1;while(i<n-1&&L[i]<d)i++;const k=(d-L[i-1])/(L[i]-L[i-1]||1),dx=Q[i*2]-Q[i*2-2],dy=Q[i*2+1]-Q[i*2-1],l=Math.hypot(dx,dy)||1,e=(u-clamp(u,0,1))*L[n-1];return[lerp(Q[i*2-2],Q[i*2],k)-dy/l*h+dx/l*e,lerp(Q[i*2-1],Q[i*2+1],k)+dx/l*h+dy/l*e]};
  const E=[...A,...B.slice().reverse().map((q,i,a)=>[q[0],q[1],i?a[i-1][2]:A.tip||.3])].map(([u,h,k])=>[...at(u,h),k]),shape=(dx,dy)=>{const p=new Path2D();E.forEach(([x,y,k],i)=>{if(!i){p.moveTo(x+dx,y+dy);return}const [a,b]=E[i-1],X=x-a,Y=y-b;p.quadraticCurveTo((a+x)/2-Y*k*1.3+dx,(b+y)/2+X*k*1.3+dy,x+dx,y+dy)});p.closePath();return p};
  const l=W.layer(()=>{const S=shape(0,0);fl(S,'#bfb2a0');g.save();g.clip(S);fl(shape(-.035,-.045),'#e6dcc9');H.forEach(([u,h,r])=>{const [x,y]=at(u,h);fl(CIR(x+r*.12,y+r*.15,r*1.03),'#c9bdaa');fl(CIR(x,y,r),'#efe7d6');fl(CIR(x-r*.2,y-r*.24,r*.62),'#fdf8ec')});g.restore()});
  const x=l.getContext('2d'),e=at(1,0),q=x.createLinearGradient(pts[0],pts[1],e[0],e[1]);x.save();x.globalCompositeOperation='destination-in';q.addColorStop(0,'rgba(0,0,0,1)');q.addColorStop(.45,'rgba(0,0,0,.92)');q.addColorStop(1,'rgba(0,0,0,.3)');x.fillStyle=q;x.fillRect(-1,-1,16,10);x.restore();return l};
// iron on iron: an uneven star of light behind the pick's point. R_: its rays [angle, length]; every ray is drawn in by hand between two valleys, no two alike
const clang=(x,y,R_,k)=>{const ray=m=>{const p=new Path2D(),n=R_.length,V_=R_.map(([a,l],i)=>{const [b,q]=R_[(i+1)%n],e=(a+(b<a?b+TAU:b))/2,r=(.13+.1*Math.min(l,q))*m;return[Math.cos(e)*r,Math.sin(e)*r]});p.moveTo(...V_[n-1]);R_.forEach(([a,l],i)=>{const c=Math.cos(a)*l*m,d=Math.sin(a)*l*m;p.quadraticCurveTo(c*.3,d*.3,c,d);p.quadraticCurveTo(c*.36,d*.36,...V_[i])});p.closePath();return p};
  W.glow(x,y,1.7*k,'#ffb45a',.6);tf(x,y,k,()=>{fl(ray(1),'#ffae48');fl(ray(.78),'#ffdc90');fl(ray(.52),'#fffaea')})};
// a spark on its way: a drop of light, thick in front, its tail thins out to where it came from. a: its way, l: how long
const spark=(x,y,a,l,w)=>tf(x,y,1,()=>{const p=new Path2D();p.moveTo(-l,0);p.quadraticCurveTo(-l*.3,-w*.9,0,-w);p.arc(0,0,w,-Math.PI/2,Math.PI/2);p.quadraticCurveTo(-l*.3,w*.9,-l,0);p.closePath();fl(p,'#ffbe5c');tf(-w*.1,0,.62,()=>fl(p,'#fff0c4'))},a);
// earth that the shaking throws up at the feet of the machine: a low flat cloud, thinner the further it is from the foot; two tones, no line, as the game draws dust. L: [x, y, half its width, half its height]
const puffs=L=>{const p=(dx,dy,f)=>{const q=new Path2D();L.forEach(([x,y,r,h])=>{q.moveTo(x+dx*r+r*f,y+dy*h);q.ellipse(x+dx*r,y+dy*h,r*f,h*f,0,0,TAU)});return q},A=p(0,0,1);fl(A,'#a08a68');g.save();g.clip(A);fl(p(-.1,-.3,.88),'#c4b088');g.restore()};
// warm air on one figure only: a soft light that stays inside its own outline
const warm=(l,x,y,rad,c,a)=>{const v=W.view,k=v.u*W.D,t=document.createElement('canvas');t.width=v.W;t.height=v.H;const z=t.getContext('2d');z.drawImage(l,0,0);z.globalCompositeOperation='source-in';const q=z.createRadialGradient(x*k,y*k,0,x*k,y*k,rad*k);q.addColorStop(0,rgba(c,a));q.addColorStop(.5,rgba(c,a*.7));q.addColorStop(1,rgba(c,0));z.fillStyle=q;z.fillRect(0,0,v.W,v.H);const d=l.getContext('2d');d.save();d.setTransform(1,0,0,1,0,0);d.globalCompositeOperation='soft-light';d.drawImage(t,0,0);d.restore();return l};
// the very pot of "wild" and "his" (W.pot, kind 2), struck off: (x,y) is the end of its rim, where the pick meets it. The ear on that side is behind the iron and is left out, so that the point stands clear
const flown=(x,y,s,r)=>tf(x,y,s,()=>tf(.2608,.0165,1,()=>{const c='#7f96a0';{const e=new Path2D();e.moveTo(.2,-.17);e.bezierCurveTo(.31,-.2,.31,-.07,.21,-.08);cord(e,.026,sh(c,.12))}
  const b=SP([-.215,-.02,-.205,-.16,-.175,-.29,-.07,-.325,.08,-.32,.18,-.285,.205,-.15,.215,-.02,0,.0],.8);cel(b,c,{sd:.06,dx:-.6,lw:1});
  g.save();g.clip(b);stk(SO([-.19,-.235,-.06,-.262,.08,-.26,.19,-.228]),.4,sh(c,.22));[[.06,-.13,.1,-.18,.15,-.15,.13,-.1],[-.12,-.27,-.09,-.3,-.05,-.29,-.07,-.26]].forEach(q=>fl(SP(q),'#4a4d50'));
  fl(SP([-.15,-.25,-.12,-.28,-.115,-.13,-.145,-.09]),rgba('#fff4dc',.28));g.restore();ink(b,1);
  cel(RPB([-.25,-.035,.25,-.035,.25,.02,-.25,.02],.02,.012,5),hi(c,.05),{sd:.015,lw:.85})}),r);
const LA=(()=>{const p=rot(.8,-H);return[p[0]+.15,p[1]+.56]})();
// his strike: the game's own blow just before it lands, the tool turned back by da degrees round the middle of his hands, his hands a little higher
const strike=(q,da,dx,dy)=>{const p=clipAt(BLOWS.pick,q).slice(),m=(p[3]+p[15])/2,A=a=>[Math.cos(a*Math.PI/180)*m,Math.sin(a*Math.PI/180)*m],u=A(p[2]),w=A(p[2]-da);p[0]+=u[0]-w[0]+dx;p[1]+=u[1]-w[1]+dy;p[2]-=da;BLOWS.minute=[[0,p],[1,p]];return'minute'};
W.pic('minute',{w:13,h:7.4,u:30},()=>{const pl=MPAL[0],v={x:VX,t:0,hs:1.02,lv:1,sd:1,ft:1.0,chips:[]},F0=F;F={D:1,beams:[],veins:[],lift:{x:-9},gate:{x:-9}};try{
  /* ---- behind the two mouths of the cave ---- */
  W.all(W.lg(0,0,0,7.4,[[0,'#0b2632'],[.6,'#184e59'],[1,'#13404c']]));
  W.glow(11.6,4.3,2.6,'#6fc0b8',.5,1.1);
  W.put(W.tint(W.layer(()=>{W.pillar(10.75,6.6,.7,3.1,4);W.pillar(12.2,6.6,.6,2.3,9)}),'#256470',.86));
  W.put(W.tint(W.layer(()=>{W.pillar(12.95,6.9,1.1,3.6,13);const p=PL(W.rough([10,6.05,11.2,5.82,12.2,5.9,13.5,5.7,13.5,7.5,10,7.5],.05,3,1.1));p._bb=[10,5.6,13.5,7.5];W.rock(p,'#7d7468',8,{stones:0})}),'#174653',.72));
  {const S=W.layer(()=>{const p=new Path2D();p.rect(-1,-1,3.4,9);p._bb=[-1,-1,2.4,8];W.rock(p,'#75695f',61,{noink:1,f:.95,stones:.25,st:.8,no:[[1.53,1.55,.3]]})});
    W.lite(S,[[0,'#4a8f99'],[.4,'#2b606c'],[1,'#193f4b']],[]);W.put(S);W.beam(.7,-.3,5.6,.9,1.7,.1,'#bfeee2',.22)}
  /* ---- the back wall, with its two mouths ---- */
  const MR=[10.12,6.2,10.05,5.2,10.3,4.2,10.75,3.45,11.45,3.1,12.15,3.3,12.62,3.95,12.8,4.8,12.72,5.6,12.85,6.2],ML=[-.6,6.2,-.6,-1,1.5,-1,1.72,.6,1.6,1.9,1.98,3.1,1.86,4.3,2.02,5.3,1.94,6.2];
  const back=W.layer(()=>{const p=new Path2D();p.rect(-1,-1,15,9);p._bb=[-1,-1,14,8];W.rock(p,'#87786c',22,{noink:1,stones:.17,f:1.45,st:1.05,no:[[3.15,2.35,.4],[8.92,.95,.4],[9.78,.95,.4],[1.5,1.55,.3]]});
    oreStone(8.45,2.82,.25,'cu',2,1,'#87705c');
    [[MR,31,.1,11.4,4.9],[ML,37,.12,.6,3.2]].forEach(([m,sd,q,cx,cy])=>{const I=W.rough(m,q,sd,.9),R=mulb(sd+2),n=I.length/2,O=[];for(let i=0;i<n;i++){const x=I[i*2],y=I[i*2+1],dx=sd===37?1:x-cx,dy=sd===37?-.12:(y-cy)*.8,l=Math.hypot(dx,dy),t=(y>6?.2:.26)+R()*R()*.42;O.push(x+dx/l*t,y+dy/l*t*(y>6?0:1))}
      const op=PL(O);g.save();g.lineJoin='round';stk(op,1.6);g.clip(op);for(let i=0;i<n;i++){const j=(i+1)%n,z=[O[i*2],O[i*2+1],O[j*2],O[j*2+1],I[j*2],I[j*2+1],I[i*2],I[i*2+1]],mx=(z[6]+z[4]-z[0]-z[2]),my=(z[7]+z[5]-z[1]-z[3]),l=Math.hypot(mx,my)||1,e=clamp(.5-.35*mx/l+.45*my/l*-1+(R()-.5)*.12,0,1),p=PL(z,1);p.closePath();const c=mix('#4d4038','#a08c78',e);fl(p,c);g.lineWidth=.02;g.strokeStyle=c;g.stroke(p);if(R()<.36&&z[1]<6)stk(SO([z[0],z[1],(z[0]+z[6])/2+(R()-.5)*.06,(z[1]+z[7])/2+(R()-.5)*.06,z[6],z[7]]),.55,'#33291f')}g.restore();stk(op,.8);
      const o=PL(I);g.save();g.globalCompositeOperation='destination-out';fl(o,'#000');g.restore();stk(o,1)})});
  /* ---- the light: the lantern and the fire under the boiler make one small island, the rest stays as it was ---- */
  const cold=[[0,'#113f50'],[.35,'#1c667a'],[.75,'#1f6c82'],[1,'#0f394a']],
    L=[[LA[0],LA[1]+.2,3.7,'#ffae5a',1.35],[BX-.1,5.2,2.3,'#ff9f58',.6],[4.6,4.7,2.3,'#ffae58',.62],[8.0,4.6,2.3,'#ffa95c',.45],[11.2,4.6,2.4,'#8fd8cc',.42],[1.2,3.6,2.2,'#7fc4bc',.36]];
  W.lite(back,cold,L);W.put(back);
  /* ---- the old frame, the rock, the machine ---- */
  const mid=W.layer(()=>{
    W.root([8.3,.8,8.5,1.5,8.25,2.0,8.45,2.4],.16);W.root([6.35,.8,6.1,1.4,6.3,1.95],.15);W.root([6.75,.8,6.95,1.3,6.8,1.75],.1);
    const y0=1.78,xl=2.62,R=mulb(4);cel(RPB([xl-.3,FY-.05,xl-.2,FY-.15,xl+.2,FY-.15,xl+.3,FY-.05,xl+.26,FY+.08,xl-.26,FY+.08],.04,.02,xl*9),pl.rock,{sd:.04,lw:.8});
    plank(xl-.05,FY-.1,xl,y0,.3,OLD,{lw:1});grainOn(R,xl,FY-.4,xl,y0+.4,.22,sh(OLD,.16),5);xLash(xl,y0+.02,.34,.3);
    const br=(x0,y0_,x1,y1,w,c)=>{const dx=x1-x0,dy=y1-y0_,l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l,nx=-uy*w/2,ny=ux*w/2,T=[.0,.16,.05,.26,.12],p=[x0-nx,y0_-ny,x1-nx,y1-ny];T.forEach((t,i)=>{const k=1-2*(i+.5)/5;p.push(x1-nx*k+ux*t*(i%2?1.3:-.6),y1-ny*k+uy*t*(i%2?1.3:-.6))});p.push(x1+nx,y1+ny,x0+nx,y0_+ny);const q=PL(p,1);q.closePath();q._bb=bbOf(p);cel(q,c,{sd:.07,lw:1});grainOn(R,x0+ux*.4,y0_+uy*.4,x1-ux*.3,y1-uy*.3,w*.7,sh(c,.16),4)};
    br(xl-.38,y0-.07,5.05,y0+.62,.34,OLD);W.web(xl+.15,y0+.3,[1.25,1.35,1.1,1.15,1.2],.2,1.5,3,.85);
    tf(VX,G,Z,()=>{g.save();g.scale(1,v.hs);outcrop(vForm(v),VROCK[0],'cu',1,54);g.restore()});
    });
  W.lite(mid,cold,L);W.put(mid);
  /* ---- steam from two seams of the boiler: one stream goes behind the frame, the other up behind his back ---- */
  {const a=boi(-.24,-.68),b=boi(.24,-.68),
    l1=steam([a[0],a[1],a[0]-.36,a[1]-.21,a[0]-.74,a[1]-.42,a[0]-1.02,a[1]-.74,a[0]-1.12,a[1]-1.2],
      [[0,.012,0],[.14,.03,.04],[.27,.06,.06],[.36,.17,.3],[.47,.25,.34],[.57,.2,.3],[.66,.3,.36],[.79,.22,.34],[.86,.24,.3],[.97,.12,.34]],
      [[0,-.012,.02],[.16,-.03,.05],[.3,-.07,.24],[.4,-.17,.34],[.5,-.15,.36],[.62,-.26,.3],[.72,-.17,.36],[.84,-.2,.3],[.95,-.09,.3]],[[.46,.05,.13],[.6,-.09,.12],[.72,.07,.13],[.88,-.02,.09]]),
    l2=steam([b[0],b[1],b[0]+.09,b[1]-.33,b[0]+.15,b[1]-.72,b[0]+.12,b[1]-1.2,b[0]-.03,b[1]-1.8],
      [[0,.012,0],[.13,.035,.04],[.25,.07,.06],[.33,.18,.32],[.45,.21,.34],[.53,.17,.36],[.65,.27,.3],[.76,.16,.36],[.87,.2,.32],[.97,.08,.3]],
      [[0,-.012,.02],[.12,-.025,.05],[.27,-.05,.22],[.37,-.15,.36],[.49,-.23,.3],[.6,-.16,.34],[.7,-.24,.36],[.82,-.15,.34],[.93,-.13,.3]],[[.42,.0,.13],[.55,-.08,.14],[.66,.1,.13],[.8,-.03,.12],[.91,.05,.07]]);
    [l1,l2].forEach(l=>W.put(W.lite(l,'#98a0aa',[[LA[0]+.4,LA[1]+.7,2.4,'#ffe2bc',.8]]),{a:.95}))}
  const rig=W.layer(()=>{
    machine(v);
    {const p=rot(.8,-H);tf(p[0],p[1],Z,()=>{cord(OPL([0,.05,0,.142]),.024,TWINE);lantern(0,.25,1,true)},-.27)}
    boiler(v)});
  W.lite(rig,cold,L);W.put(rig);
  W.glow(LA[0],LA[1]+.05,1.4,'#ffbe66',.6);W.mist(5.6,1.3,'#2f94aa',.12,3,8);W.glow(11.35,4.3,2.5,'#58cfe0',.4);
  // the shaking throws dust up at its feet
  {const l=W.layer(()=>{puffs([[4.1,6.0,.17,.15],[3.93,6.02,.15,.12],[3.74,6.05,.15,.085],[3.56,6.07,.12,.05]]);puffs([[7.47,5.98,.18,.17],[7.66,6.01,.16,.13],[7.86,6.05,.15,.08]]);puffs([[6.66,6.01,.13,.1],[6.8,6.05,.12,.06]])});W.put(W.lite(l,'#7f8086',[[LA[0],LA[1]+1.2,3.2,'#ffc488',.85]]),{a:.82})}
  /* ---- the roof of the cave and its floor, nearer to us ---- */
  const near=W.layer(()=>{
    const roof=PL(W.rough([-1,-1,14,-1,14,1.35,13.1,1.45,12.85,1.95,12.7,2.05,12.55,1.6,12.2,1.2,11.6,1.0,11.0,1.05,10.78,1.35,10.7,1.72,10.56,1.86,10.44,1.6,10.36,1.2,10.1,1.0,9.6,.92,8.6,1.1,7.7,.9,7.42,1.05,7.3,1.3,7.14,1.36,7.04,1.12,6.8,.92,5.6,1.0,4.6,.82,3.5,1.06,2.5,.86,2.08,.9,1.9,.4,1.62,-.2,1.5,-1],.05,19,1.0));roof._bb=[-1,-1,14,2.1];W.rock(roof,'#7a6a5c',61,{stones:.12,no:[[8.92,.95,.45],[9.78,.95,.45]]});
    const fl_=PL(W.rough([-1,FY+.04,1.9,FY+.05,4,FY-.02,6.4,FY+.03,8.4,FY-.03,10.2,FY+.03,12.4,FY+.02,14,FY-.06,14,8.4,-1,8.4],.035,12,1.0));fl_._bb=[-1,FY-.1,14,8.4];W.rock(fl_,'#94806c',47,{stones:.12,st:.9,f:1.1});
    [[12.98,.16,8]].forEach(([x,q,k])=>rockStone(x,FY+.06-q*.5,q,'#8a7a6a',mulb(k),.8))});
  W.lite(near,[[0,'#0f303f'],[.2,'#1a4757'],[.8,'#256579'],[1,'#0e2c3a']],[[6.3,6.15,3.1,'#ffb562',.95],[4.6,6.2,2.2,'#ffb25e',.6],[6.2,.9,2.2,'#ffb562',.4],[11.4,6.0,1.9,'#8fd8cc',.35]]);W.put(near);
  {g.save();g.translate(6.0,4.3);g.scale(1,.78);const q=g.createRadialGradient(0,0,2.9,0,0,6.8);q.addColorStop(0,rgba('#052231',0));q.addColorStop(.45,rgba('#04222e',.2));q.addColorStop(1,rgba('#04222e',.42));g.fillStyle=q;g.fillRect(-8,-8,16,16);g.restore()}
  // the colour of the air, before anybody stands in it: gold round the machine, teal where it does not reach
  {const w=(x,y,rad,c,a,sy)=>{g.save();g.globalCompositeOperation='soft-light';g.translate(x,y);g.scale(1,sy);const q=g.createRadialGradient(0,0,0,0,0,rad);q.addColorStop(0,rgba(c,a));q.addColorStop(.55,rgba(c,a*.75));q.addColorStop(1,rgba(c,0));g.fillStyle=q;g.fillRect(-rad,-rad,rad*2,rad*2);g.restore()};
    w(6.0,4.4,3.5,'#ff9016',.85,.85);w(11.6,3.8,3.0,'#0c93b0',.45,1.1);w(1,3.8,2.6,'#0c93b0',.45,1.4)}
  // what he has built it with: the hammer where he let it fall, and the end he sawed off
  {const l=W.layer(()=>{[[5.62,6.5,.42],[4.86,6.55,.26]].forEach(([x,y,r])=>shadowE(x,y,r,.035,.6,'#1a0e08'));
      tf(5.42,6.43,1.06,()=>hammer(.44),.07);
      tf(4.84,6.47,1.1,()=>{const o=RPB([-.19,-.055,.16,-.065,.165,.055,-.18,.06],.012,.01,4);cel(o,RAW,{sd:.03,lw:.9});cel(RPB([.155,-.066,.215,-.045,.22,.05,.16,.056],.01,.01,6),hi(RAW,.16),{sd:.01,lw:.8});stk(SO([-.14,-.012,.0,.008,.11,-.014]),.35,sh(RAW,.2))},-.05);});
    W.put(W.lite(l,[[0,'#566a74'],[1,'#4a5c66']],[[LA[0]-.5,5.8,3.0,'#ffb868',.95]]))}
  W.dust(26,'#ffe0a8',5,{box:[3,2,8.4,6],a:.45,r:.016});W.dust(12,'#bfeadf',8,{box:[9,1.5,12.6,6],a:.4,r:.016});
  // long shadows: the light stands behind him
  shadowE(9.27,6.13,1.15,.075,.55,'#04161e');shadowE(12.36,6.13,1.0,.07,.42,'#04161e');
  /* ---- the rat on the machine's rope: it hangs from the beam's end, its feet against the post, and pulls the whole frame over ---- */
  {const p=rot(-.79,-H),RP=[p[0],p[1]+.1],l=W.layer(()=>{cord(SO([RP[0],RP[1],4.06,3.66,4.01,4.14,3.965,4.47,3.98,4.86],.9),.05,TWINE);
      W.ratX(3.44,4.31,1.24,1,-.25,{hd:[.0,-.13,-.36],H:[[.52,-.05,.5,.05],[.445,.115,.62,.07]],F:[[.565,.708,-1.0],[.516,.87,-.85,.1]],T:[-.12,.68,-.28,.84,-.3,.99,-.44,1.06,-.56,.98],pot:[0,.065,-.175,.12],ang:1,gape:.45,fur:'#8d8078'})});
    W.lite(l,'#5c7c90',[[4.8,4.0,2.5,'#ffbe84',1.1]]);warm(l,4.5,4.4,1.7,'#ff9030',.5);W.rim(l,1,-.2,.05,'#ffe0b0',.45);W.put(l);
    W.put(warm(W.lite(W.layer(()=>tf(PX,G,1,()=>tf(VX-PX,0,Z,()=>ropeWrap(-.79,-H,.21,.1,2)),TILT)),'#6c6a62',[[LA[0]-1.2,LA[1]-.3,2.6,'#ffc27c',.72]]),6.0,4.4,3.3,'#ff9c24',.55))}
  /* ---- the rat that climbs in round the edge of the left hole ---- */
  {const l=W.layer(()=>W.ratX(1.93,3.14,1.3,1,.5,{hd:[.03,-.1,-.4],H:[[.3,-.5,.5,.08],[.53,.05,1.1,-.06]],F:[[.27,.5,-.6],[.43,.67,-.75,.05]],T:[-.12,.66,-.17,.8,-.13,.94,.02,1.04,.12,1.16,.1,1.3],pot:[1,.05,-.17,-.12],gape:0,ang:1,fur:'#96795f'}));
    W.lite(l,'#52788c',[[2.9,3.6,1.9,'#ffb880',.8],[1.1,2.4,1.6,'#9fd8d4',.35]]);W.rim(l,1,.1,.05,'#ffd9a0',.4);W.rim(l,-1,-.25,.06,'#a8e4e0',.34);W.put(l)}
  /* ---- the mole out of the right hole, throwing itself at him, its paw up; under its pot it wore a nightcap ---- */
  const CX=8.42+2.09,CY=FY-2.13;// where the pick's point meets the rim of the pot
  {const mx=11.94,my=FY+.07,P={pose:BPO([228,-98,1.02,1.02,-8,1],[30,10,1.1,1.2,0,.6],[.22,.0,1,-.16,.02,-.05,1,0]),hurt:.3,ang:1};const l=W.layer(()=>{W.beast(bruteArt,mx,my,1.72,-1,P);tf(mx,my,1.72,()=>{g.scale(-1,1);const q=Object.assign({t:1.2,br:.6,no:4,seed:3},P);g.save();g.globalAlpha=0;bruteArt(q);g.restore();W.cap(q.hat[0]-.16,q.hat[1]+.28,1.0,1,-.36)})});
    W.lite(l,[[0,'#6a7f98'],[1,'#566f8a']],[[CX,CY+.2,2.3,'#ffc89c',.85],[8.6,4.6,3.4,'#ffb884',.4],[12.7,4.0,1.7,'#a4dcec',.4]]);W.rim(l,-1,-.2,.06,'#ffdca8',.5);W.rim(l,.8,-.6,.08,'#8fd8e4',.38);W.put(l)}
  clang(CX+.02,CY+.03,[[-2.78,.52],[-2.1,.5],[-1.5,.5],[-.62,.6],[.16,.78],[.72,.46],[1.28,.7],[1.9,.42],[2.42,.62],[3.0,.4]],.92);
  {const l=W.layer(()=>flown(CX+.03,CY-.02,1.9,-.98));W.lite(l,'#8aa0b4',[[CX,CY,1.6,'#ffd8a8',.7]]);W.put(l)}
  /* ---- the miner, his back to his machine ---- */
  {const l=W.layer(()=>W.me(8.42,FY+.06,1.72,{tool:'pick',clip:strike(.93,16,.03,-.06),q:.9,work:1,sm:{},lampA:0}));
    W.lite(l,[[0,'#8a919c'],[1,'#74808e']],[[6.9,4.5,3.5,'#ffc080',1.2],[CX,CY+.1,1.9,'#ffd09c',.7]]);warm(l,7.4,4.7,2.3,'#ff8a24',.62);W.rim(l,-1,-.25,.06,'#ffe2b0',.6);W.put(l)}
  W.glow(9.32,4.05,.55,'#ffcf8c',.5);
  [[-.47,.66,2.2,.2,.03],[.66,-.5,-.65,.19,.028],[.86,-.16,-.18,.12,.02]].forEach(([x,y,a,l,w])=>spark(CX+x,CY+y,a,l,w));
  /* ---- the air ---- */
  W.glow(6.2,4.2,4.2,'#ff9c40',.1,.8);
  W.put(W.layer(()=>{const a=PL(W.rough([-1,8,-1,6.55,.0,6.7,.7,7.05,1.3,7.5,1.5,8],.05,3,.7));fl(a,'#07161d');const b=PL(W.rough([14,8,14,6.3,13,6.62,12.2,7.0,11.6,7.55,11.5,8],.05,6,.7));fl(b,'#07161d');fl(PL(W.rough([14,-1,14,1.9,13.1,1.2,12.5,.5,12.1,-1],.05,6,.7)),'#07161d')}),{blur:1.6,a:.92});
  W.vig(.5,'#06151d');W.glow(CX+.02,CY+.05,.5,'#ffe8b8',.55)
  }finally{F=F0}});
})();1
