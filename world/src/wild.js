(()=>{const W=window.W1;
// the same as W.lit, pixel by pixel: no pale seam round what lies on a layer of its own
W.lite=(layer,amb,L,o)=>{o=o||{};const v=W.view,c=document.createElement('canvas');c.width=v.W;c.height=v.H;const x=c.getContext('2d',{willReadFrequently:true}),k=v.u*W.D;
  if(Array.isArray(amb)){const q=x.createLinearGradient(0,0,0,v.H);amb.forEach(a=>q.addColorStop(...a));x.fillStyle=q}else x.fillStyle=amb;x.fillRect(0,0,v.W,v.H);if(o.pre)o.pre(x,k);x.globalCompositeOperation='lighter';
  L.forEach(([a,b,r,col,s,sy])=>{x.save();x.translate(a*k,b*k);x.scale(1,sy||1);const q=x.createRadialGradient(0,0,0,0,0,r*k);s=s===undefined?1:s;[[0,1],[.3,.62],[.65,.2],[1,0]].forEach(([u,w])=>q.addColorStop(u,rgba(col,s*w)));x.fillStyle=q;x.fillRect(-r*k,-r*k,2*r*k,2*r*k);x.restore()});
  if(o.paint)o.paint(x,k);const d=layer.getContext('2d'),A=d.getImageData(0,0,v.W,v.H),B=x.getImageData(0,0,v.W,v.H).data,a=A.data;for(let i=0;i<a.length;i+=4)if(a[i+3]){a[i]=a[i]*B[i]/255;a[i+1]=a[i+1]*B[i+1]/255;a[i+2]=a[i+2]*B[i+2]/255}d.putImageData(A,0,0);return layer};
// an old cooking pot worn upside down: (0,0) the middle of its mouth, which looks down; k: 0 iron with two ears, 1 a copper saucepan whose handle sticks out behind, 2 enamel, blue and chipped
W.pot=(x,y,s,r,k,o)=>tf(x,y,s,()=>{o=o||{};k=k||0;const c=o.c||['#6f7276','#b87a4c','#7f96a0'][k];
  if(k===1){const h=OPL([-.2,-.1,-.62,-.17,-.64,-.115,-.2,-.03]);h.closePath();h._bb=[-.64,-.17,-.2,-.03];cel(h,'#5e5a56',{sd:.02,lw:.85});fl(CIR(-.59,-.137,.013),OUT)}
  else [-1,1].forEach(d=>{const e=new Path2D();e.moveTo(d*.2,-.17);e.bezierCurveTo(d*.31,-.2,d*.31,-.07,d*.21,-.08);cord(e,.026,sh(c,.12))});
  const b=SP([-.215,-.02,-.205,-.16,-.175,-.29,-.07,-.325,.08,-.32,.18,-.285,.205,-.15,.215,-.02,0,.0],.8);cel(b,c,{sd:.06,dx:-.6,lw:1});
  g.save();g.clip(b);stk(SO([-.19,-.235,-.06,-.262,.08,-.26,.19,-.228]),.4,sh(c,.22));
  if(k===2){fl(SP([.06,-.13,.1,-.18,.15,-.15,.13,-.1]),'#4a4d50');fl(SP([-.12,-.27,-.09,-.3,-.05,-.29,-.07,-.26]),'#4a4d50')}
  else{stk(SO([.13,-.2,.1,-.13,.125,-.07]),.5,sh(c,.3));stk(SO([-.11,-.1,-.08,-.13]),.4,sh(c,.25))}
  fl(SP([-.15,-.25,-.12,-.28,-.115,-.13,-.145,-.09]),rgba('#fff4dc',.28));g.restore();ink(b,1);
  cel(RPB([-.25,-.035,.25,-.035,.25,.02,-.25,.02],.02,.012,3+k),hi(c,.05),{sd:.015,lw:.85})},r);
// a mole's nightcap, knitted: (0,0) the middle of its brim, the tip falls to the back. f: the side it looks to
W.cap=(x,y,s,f,r,c)=>tf(x,y,s,()=>{g.scale(f,1);c=c||'#a84a3e';const b=SP([.17,-.02,.12,-.17,-.02,-.27,-.2,-.25,-.34,-.1,-.37,.04,-.31,.06,-.25,-.05,-.17,-.09,-.17,0,0,.03]);cel(b,c,{sd:.04,lw:.95});g.save();g.clip(b);[[-.2,-.3,-.18,-.18,-.24,-.05],[-.04,-.32,-.05,-.18,-.08,0]].forEach(a=>{g.lineWidth=.05;g.strokeStyle='#d8c39a';g.lineCap='butt';g.stroke(SO(a))});g.restore();ink(b,.95);
  cel(RPB([-.19,-.055,.18,-.06,.185,.03,-.185,.045],.035,.02,3),'#d8c39a',{sd:.015,lw:.85});cel(CIR(-.345,.085,.05),'#e6dac0',{sd:.012,lw:.8})},(r||0)*f);
})();
// one cave, twice: wild (somebody else's) and his (his machine runs). Everything that is the same in both is painted by the same code with the same dice
(()=>{const W=window.W1,FY=6.02,Z=1.36,VX=5.35;
// a cobweb between two edges: threads from one corner, and short sagging ones from thread to thread. a0..a1 its angle, r how far each thread reaches
W.web=(x,y,rs,a0,a1,seed,a)=>{const R=mulb(seed),n=rs.length,T=rs.map((r,i)=>{const q=lerp(a0,a1,i/(n-1))+(i&&i<n-1?(R()-.5)*.12:0);return u=>[x+Math.cos(q)*r*u,y+Math.sin(q)*r*u+.05*r*u*(1-u)]});g.save();g.globalAlpha=a||.6;g.lineCap='round';g.strokeStyle='#cfe0da';g.lineWidth=.013;T.forEach(t=>g.stroke(SO([...t(0),...t(.5),...t(1)])));g.lineWidth=.01;[.24,.42,.6,.8].forEach((u,k)=>{for(let i=0;i<n-1;i++){if(R()<.16)continue;const e=u+(R()-.5)*.05,A=T[i](e),B=T[i+1](u+(R()-.5)*.05),m=[(A[0]+B[0])/2,(A[1]+B[1])/2],s=.09+.05*k;g.stroke(SO([...A,m[0]+(x-m[0])*s,m[1]+(y-m[1])*s,...B]))}});g.restore()};
// a mole asleep on its belly, its chin on its paw; to +x its nose. (0,0) the ground under it
W.moleNap=(x,y,s,f,cap)=>tf(x,y,s,()=>{g.scale(f,1);const fur='#73594a',fur2='#5a4539',paw='#c79c80',claw='#e6dccb';
  cel(EL(-.5,-.035,.17,.06),sh(paw,.1),{sd:.01,lw:.9});
  const B=SP([-.55,-.02,-.62,-.26,-.5,-.55,-.2,-.72,.12,-.71,.38,-.56,.5,-.34,.5,-.1,.42,-.02]);cel(B,fur,{sd:.12,dx:-.6,sc:fur2,lw:1.05});g.save();g.clip(B);[[-.5,-.28,-.42,-.22],[-.4,-.54,-.3,-.5],[-.12,-.63,-.02,-.61],[-.2,-.36,-.1,-.32],[-.32,-.18,-.24,-.13]].forEach(a=>stk(SO(a),.4,fur2));g.restore();ink(B,1.05);
  const H=SP([.06,-.3,.2,-.49,.44,-.52,.64,-.41,.82,-.25,.86,-.16,.78,-.08,.52,-.05,.24,-.06,.08,-.14]);cel(H,fur,{sd:.06,dx:-.5,sc:fur2,lw:1});g.save();g.clip(H);fl(SP([.5,-.02,.56,-.14,.72,-.17,.9,-.14,.8,.0]),'#a2826c');g.restore();ink(H,1);
  moleNose(.87,-.18,.056);beastEye(.5,-.33,.72,'blink',fur,{sk:.6});stk(SO([.68,-.105,.62,-.1,.575,-.125]),.7,fur2);
  tf(.42,-.045,1,()=>{[[-.05,.03],[-.008,.06],[.034,.045]].forEach(([y,L])=>cel(SP([.08,y-.026,.16+L,y-.026,.23+L,y+.012,.15+L,y+.022,.08,y+.024]),claw,{sd:.012,dx:-.3,lw:.75}));cel(SP([-.17,.03,-.165,-.045,-.09,-.092,.04,-.095,.125,-.06,.15,-.002,.125,.052,.0,.062,-.12,.06]),paw,{sd:.035})});
  if(cap)W.cap(.27,-.485,1.02,1,.16)});
// a rat asleep, rolled up: its tail comes round to its nose
W.ratNap=(x,y,s,f,fur)=>tf(x,y,s,()=>{g.scale(f,1);fur=fur||'#7c6a5c';const fur2=sh(fur,.12),pink='#c8928a';
  const B=SP([-.4,-.02,-.45,-.2,-.34,-.38,-.1,-.45,.14,-.38,.27,-.22,.26,-.04,.05,.0]);cel(B,fur,{sd:.09,dx:-.5,sc:fur2,lw:1});g.save();g.clip(B);[[-.32,-.26,-.26,-.21],[-.18,-.38,-.11,-.35],[-.24,-.13,-.17,-.1]].forEach(a=>stk(SO(a),.4,fur2));g.restore();ink(B,1);
  tf(.12,-.17,1.02,()=>ratHead({t:1.2,fond:1},{fur,fur2,pink,w:0,l:0,hu:0,wk:0,t:1.2,rn:0,ang:0,up_:0,ov:false,dd:0,pr:0}),.3);
  taper([-.38,-.07,-.24,.0,.0,.03,.24,.03,.46,.0,.6,-.05],.065,.018,pink,{sd:.01})});
// a slice of bread, one bite gone
W.toast=(x,y,s,r)=>tf(x,y,s,()=>{const p=SP([-.15,.12,-.155,-.05,-.19,-.12,-.12,-.19,0,-.2,.05,-.17,.07,-.12,.13,-.13,.17,-.08,.14,-.03,.15,.12,0,.13],.8);cel(p,'#a8703e',{sd:0,lw:.95});g.save();g.clip(p);fl(SP([-.115,.085,-.12,-.05,-.145,-.11,-.1,-.15,0,-.16,.02,-.12,.06,-.08,.12,-.085,.125,-.06,.1,-.02,.11,.085,0,.095],.8),'#e2bd82');fl(SP([-.07,.05,-.08,-.06,0,-.09,.05,-.02,.04,.06]),rgba('#c08848',.5));g.restore();ink(p,.95)},r||0);
// an ore cart, heaped: (0,0) the rail under its middle
W.cart=(x,y,s,seed)=>tf(x,y,s,()=>{const R=mulb(seed||3);[[-.3,-.52,.1],[-.12,-.6,.12],[.1,-.58,.105],[.28,-.51,.09],[-.02,-.52,.09],[.19,-.5,.07]].forEach(([a,b,q],i)=>nugget(a,b,q,'cu',i+4));
  const p=RPB([-.5,-.5,.5,-.51,.4,-.13,-.41,-.12],.03,.012,5);cel(p,'#8f6544',{sd:.05,lw:1});g.save();g.clip(p);[-.38,-.25].forEach((q,i)=>stk(SO([-.48,q,0,q+.008,.48,q-.004]),.55,'#5f412b'));[-.27,.24].forEach(q=>{const b=PL([q-.035,-.54,q+.035,-.54,q+.03,-.1,q-.03,-.1]);fl(b,'#62676e');stk(b,.6)});g.restore();ink(p,1);
  cel(RPB([-.54,-.545,.54,-.55,.535,-.475,-.535,-.47],.02,.01,7),'#a57850',{sd:.02,lw:.9});[-.24,.23].forEach(q=>{cel(CIR(q,-.1,.115),'#5a5f66',{sd:.03,lw:.95});cel(CIR(q,-.1,.035),'#9aa0a8',{sd:0,lw:.6})})});
const cave=his=>()=>{const pl=MPAL[0],R0=mulb(5),v={x:VX,t:0,hs:1.02,lv:50,sd:1,ft:.78,chips:[]};F0=F;F={D:1,beams:[],veins:[],lift:{x:-9},gate:{x:-9}};try{
  const WD='#a9713f',OLD='#8f7860';
  const LA=[VX-.8*Z,FY-2.32*Z+.42*Z],LB=[7.75,2.62],LC=[.9,3.9];
  /* ---- behind the two mouths of the cave: left the chimney in the rock (there the lift hangs), right the next gallery ---- */
  W.all(W.lg(0,0,0,7.4,[[0,'#0c2a36'],[.6,'#1c5560'],[1,'#174552']]));
  // the gallery beyond: it goes on, pillar behind pillar, into blue air
  W.glow(11.6,4.3,2.6,'#6fc0b8',his?.28:.55,1.1);
  W.put(W.tint(W.layer(()=>{W.pillar(10.75,6.6,.7,3.1,4);W.pillar(12.2,6.6,.6,2.3,9)}),'#256470',.86));
  W.put(W.tint(W.layer(()=>{W.pillar(12.95,6.9,1.1,3.6,13);const p=PL(W.rough([10,6.05,11.2,5.82,12.2,5.9,13.5,5.7,13.5,7.5,10,7.5],.05,3,1.1));p._bb=[10,5.6,13.5,7.5];W.rock(p,'#7d7468',8,{stones:0})}),'#174653',.72));
  W.eye(11.55,4.6,.09,'#f0c078',.2);
  // the chimney on the left: old rock that goes up out of sight; a breath of day comes down it
  {const S=W.layer(()=>{const p=new Path2D();p.rect(-1,-1,3.4,9);p._bb=[-1,-1,2.4,8];W.rock(p,'#75695f',61,{noink:1,f:.95,stones:.25,st:.8,no:[[1.53,1.55,.3]]});
      if(his){[[-.22],[1.98]].forEach(([x])=>plank(x,6.1,x,-.3,.15,'#7d5a3c',{sd:.03,lw:.9}));[.55,1.75].forEach(y=>plank(-.4,y,1.86,y+.02,.13,'#7d5a3c',{sd:.03,lw:.9}))}});
    W.lite(S,[[0,'#4f97a0'],[.4,'#2f6672'],[1,'#1c4552']],his?[[LC[0],LC[1],2.2,'#ffb562',.75]]:[]);W.put(S);W.beam(.7,-.3,5.6,.9,1.7,.1,'#bfeee2',.2);
    if(his){const C=W.layer(()=>tf(.92,6.07,1.09,()=>{cageRope(-6,0);cageArt(1,1);const H=CAGEH,Y0=-H+.24,Y1=-.21,a=-.75,A=.75,b=-.47,B=.49,T=-H+.62,D=-.5,Q=mulb(6),q4=(p,c)=>{const z=PL(p,1);z.closePath();fl(z,c);stk(z,.65)};
      q4([a,Y0,A,Y0,B,T,b,T],'#2f2119');q4([a,Y0,b,T,b,D,a,Y1],'#5a3f2c');q4([A,Y0,B,T,B,D,A,Y1],'#4e3727');q4([a,Y1,b,D,B,D,A,Y1],'#b0855a');
      [[-.3,-.16],[.02,.02],[.31,.2]].forEach(([x,X])=>stk(SO([x*1.5,Y1,x,D]),.55));[.35,.66].forEach(t=>{const l=a+(b-a)*t,e=A+(B-A)*t;stk(SO([l,Y0+(T-Y0)*t,l+.004,-1.3,l,Y1+(D-Y1)*t]),.5);stk(SO([e,Y0+(T-Y0)*t,e-.004,-1.3,e,Y1+(D-Y1)*t]),.5)});
      const wx=[b,-.25,.03,.24,B];for(let i=0;i<4;i++){const c=['#8a6242','#96704c','#83603f','#8f6846'][i];fl(rectP2(wx[i],T,wx[i+1],D),c);grainOn(Q,(wx[i]+wx[i+1])/2,T+.2,(wx[i]+wx[i+1])/2+.01,D-.2,.16,sh(c,.2),2);if(i)stk(SO([wx[i],T,wx[i]+.01,-1.3,wx[i],D]),.55)}stk(rectP2(b,T,B,D),.8);
      cageGate(1);lantern(.02,Y0+.64,1.05,1);cord(PL([.02,Y0+.13,.02,Y0+.535],1),.03,'#6a6f76')}));W.lite(C,'#7f8a84',[[LC[0]-.4,LC[1]+.3,2.7,'#ffd49a',1]]);W.put(C);W.glow(.9,4.05,1.3,'#ffc070',.6)}}
  /* ---- the back wall, with its two mouths ---- */
  const MR=[10.12,6.2,10.05,5.2,10.3,4.2,10.75,3.45,11.45,3.1,12.15,3.3,12.62,3.95,12.8,4.8,12.72,5.6,12.85,6.2],ML=[-.6,6.2,-.6,-1,1.5,-1,1.72,.6,1.6,1.9,1.98,3.1,1.86,4.3,2.02,5.3,1.94,6.2];
  const inner=(p,dx)=>p;// (the thickness of the wall is painted below)
  const back=W.layer(()=>{const p=new Path2D();p.rect(-1,-1,15,9);p._bb=[-1,-1,14,8];W.rock(p,'#87786c',22,{noink:1,stones:.17,f:1.45,st:1.05,no:[[3.15,2.35,.4],[8.92,.95,.4],[9.78,.95,.4],[1.5,1.55,.3]]});
    // ore stones in the wall: there is more copper about
    oreStone(8.45,2.82,.25,'cu',2,1,'#87705c');oreStone(3.1,4.35,.2,'cu',1,-1,'#87705c');
    [[MR,31,.1,11.4,4.9],[ML,37,.12,.6,3.2]].forEach(([m,sd,q,cx,cy])=>{const I=W.rough(m,q,sd,.9),R=mulb(sd+2),n=I.length/2,O=[];for(let i=0;i<n;i++){const x=I[i*2],y=I[i*2+1],dx=sd===37?1:x-cx,dy=sd===37?-.12:(y-cy)*.8,l=Math.hypot(dx,dy),t=(y>6?.2:.26)+R()*R()*.42;O.push(x+dx/l*t,y+dy/l*t*(y>6?0:1))}
      const op=PL(O);g.save();g.lineJoin='round';stk(op,1.6);g.clip(op);for(let i=0;i<n;i++){const j=(i+1)%n,z=[O[i*2],O[i*2+1],O[j*2],O[j*2+1],I[j*2],I[j*2+1],I[i*2],I[i*2+1]],mx=(z[6]+z[4]-z[0]-z[2]),my=(z[7]+z[5]-z[1]-z[3]),l=Math.hypot(mx,my)||1,e=clamp(.5-.35*mx/l*(sd===37?1:1)+.45*my/l*-1+(R()-.5)*.12,0,1),p=PL(z,1);p.closePath();const c=mix('#4d4038','#a08c78',e);fl(p,c);g.lineWidth=.02;g.strokeStyle=c;g.stroke(p);if(R()<.36&&z[1]<6)stk(SO([z[0],z[1],(z[0]+z[6])/2+(R()-.5)*.06,(z[1]+z[7])/2+(R()-.5)*.06,z[6],z[7]]),.55,'#33291f')}g.restore();stk(op,.8);
      const o=PL(I);g.save();g.globalCompositeOperation='destination-out';fl(o,'#000');g.restore();stk(o,1)})});
  /* ---- light of the two pictures ---- */
  const cold=[[0,'#184e64'],[.35,'#2a869e'],[.75,'#28809a'],[1,'#14425a']],warm=[[0,'#143c4c'],[.4,'#1f4f60'],[.8,'#1d4a5c'],[1,'#102c3a']];
  const L=his?[[LA[0]+.2,LA[1]+.6,4.7,'#ffb562',1],[LB[0],LB[1]+.5,4.6,'#ffb863',1],[LC[0],LC[1],2.3,'#ffb562',.8],[7.3,5.3,2.4,'#ff9f58',.6]]:[[4.7,4.7,2.7,'#ffc880',.85],[5.4,5.2,1.7,'#ffcf90',.7],[11.2,4.6,2.6,'#8fd8cc',.5],[1.2,3.6,2.4,'#7fc4bc',.4]];
  W.lite(back,his?warm:cold,L);W.put(back);
  /* ---- the frame, the rock, the machine ---- */
  const mid=W.layer(()=>{
    // roots of the valley's trees come through the roof
    if(!his){W.root([8.3,.8,8.5,1.5,8.25,2.0,8.45,2.4],.16);W.root([6.35,.8,6.1,1.5,6.42,2.3,6.2,3.1,6.45,3.55],.19);W.root([6.75,.8,6.95,1.3,6.8,1.75],.1)}
    // the old frame. Its left post still stands; the beam broke in the middle
    const y0=1.78,xl=2.62,xr=9.72,foot=x=>cel(RPB([x-.3,FY-.05,x-.2,FY-.15,x+.2,FY-.15,x+.3,FY-.05,x+.26,FY+.08,x-.26,FY+.08],.04,.02,x*9),pl.rock,{sd:.04,lw:.8}),R=mulb(4);foot(xl);foot(xr);
    if(his){[[xl,0],[xr,1]].forEach(([x,i])=>{plank(x+(i?.05:-.05),FY-.1,x,y0,.3,i?'#c08a54':OLD,{lw:1});grainOn(R,x,FY-.4,x,y0+.4,.22,sh(i?'#c08a54':OLD,.16),5)});
      plank(xl+.62,y0+.12,xl+.05,y0+.78,.15,'#b98250',{lw:.9});plank(xr-.62,y0+.12,xr-.05,y0+.78,.15,'#b98250',{lw:.9});
      plank(xl-.38,y0,xr+.38,y0-.02,.34,OLD,{lw:1});grainOn(R,xl+.3,y0,xr-.3,y0,.24,sh(OLD,.16),9);
      // where it had broken there is a new board now, held by two straps
      stk(PL([6.02,y0-.17,6.1,y0-.05,6.0,y0+.04,6.12,y0+.17],1),.9);plank(5.3,y0+.03,6.85,y0+.0,.27,'#c99860',{lw:.95});grainOn(R,5.5,y0+.02,6.7,y0+.0,.18,sh('#c99860',.16),3);[5.52,6.6].forEach((x,i)=>{cel(RRc(x-.07,y0-.215,x+.07,y0+.215,.02),IRON_S,{sd:.025,lw:.85});[-.1,.1].forEach(e=>fl(CIR(x,y0+e+.01*i,.022),'#a9aeb3'))});
      xLash(xl,y0,.34,.3);xLash(xr,y0,.34,.3)}
    else{plank(xl-.05,FY-.1,xl,y0,.3,OLD,{lw:1});grainOn(R,xl,FY-.4,xl,y0+.4,.22,sh(OLD,.16),5);xLash(xl,y0+.02,.34,.3);
      // the left half hangs from its lashing, the right half lies with its end on the ground, against the stump of the other post
      const br=(x0,y0_,x1,y1,w,c)=>{const dx=x1-x0,dy=y1-y0_,l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l,nx=-uy*w/2,ny=ux*w/2,T=[.0,.16,.05,.26,.12],a=[x0+nx,y0_+ny,x0-nx,y0_-ny];const p=[x0-nx,y0_-ny,x1-nx,y1-ny];T.forEach((t,i)=>{const k=1-2*(i+.5)/5;p.push(x1-nx*k+ux*t*(i%2?1.3:-.6),y1-ny*k+uy*t*(i%2?1.3:-.6))});p.push(x1+nx,y1+ny,x0+nx,y0_+ny);const q=PL(p,1);q.closePath();q._bb=bbOf(p);cel(q,c,{sd:.07,lw:1});grainOn(R,x0+ux*.4,y0_+uy*.4,x1-ux*.3,y1-uy*.3,w*.7,sh(c,.16),4)};
      br(xl-.38,y0-.07,5.05,y0+.62,.34,OLD);
      br(xr+.05,FY-.1,xr-.02,4.35,.3,OLD);br(8.16,FY-.13,7.02,FY-.17,.3,sh(OLD,.05));
      W.web(xl+.15,y0+.3,[1.25,1.35,1.1,1.15,1.2],.2,1.5,3,.85);W.web(10.4,1.12,[.95,1.0,.8,.9],2.0,3.05,8,.7)}
    // the vein: the very same rock in both
    tf(VX,FY+.05,Z,()=>{g.save();g.scale(1,v.hs);outcrop(vForm(v),VROCK[0],'cu',1,54);g.restore()});
    if(his){W.toast(VX+RIGX*Z+.25,FY+.05-.985*Z,1.05,.42);const T=3,H=rigH(T),wy=.5-H;tf(VX,FY+.05,Z,()=>{rigWorks(v,.4);rigFrame(v,1);nugget(0,-H,.105,'cu',5);const [h]=rigLift(v,.4),a=h*.2/RIGW-2.3,px=Math.cos(a)*.13,py=wy+Math.sin(a)*.13,ra=rigRod(H,1),cx=RIGX-.08+Math.cos(ra)*.3,cy=-.86+Math.sin(ra)*.3;ibar(px,py,cx,cy,.05,'#aab1bc',{lw:.8});cel(CIR(px,py,.04),'#6b717d',{sd:0,lw:.75});stk(OPL([RIGX,-.44,RIGX-.05,-.51]),.7,'#b8402e');fl(CIR(RIGX,-.44,.02),OUT)});
      ropeLamp(LB[0],y0+.05,.3,LB[1],1.5)}
  });
  W.lite(mid,his?warm:cold,L);W.put(mid);
  if(his){const S=(x,y,H,w,a,sd,l)=>W.smoke(x,y,H,w,'#fff0d4',a,sd,l);S(VX+RIGX*Z+.07,FY-1.75,2.9,.4,.75,3,.4);S(VX+RIGX*Z+.25,FY-1.62,.8,.09,.6,5,.2);W.glow(LA[0],LA[1]+.1,1.5,'#ffbe66',.55);W.glow(LB[0],LB[1]+.2,2,'#ffbe66',.55);W.glow(6.4,3.9,5.2,'#ff9a30',.2,.8)}
  else{W.mist(5.6,1.3,'#2f94aa',.18,3,8);W.glow(11.3,4.4,2.4,'#5fd0d8',.3)}
  /* ---- the roof of the cave and its floor, nearer to us ---- */
  const near=W.layer(()=>{const N=[],R=mulb(71);
    const roof=PL(W.rough([-1,-1,14,-1,14,1.35,13.1,1.45,12.85,1.95,12.7,2.05,12.55,1.6,12.2,1.2,11.6,1.0,11.0,1.05,10.78,1.35,10.7,1.72,10.56,1.86,10.44,1.6,10.36,1.2,10.1,1.0,9.6,.92,8.6,1.1,7.7,.9,7.42,1.05,7.3,1.3,7.14,1.36,7.04,1.12,6.8,.92,5.6,1.0,4.6,.82,3.5,1.06,2.5,.86,2.08,.9,1.9,.4,1.62,-.2,1.5,-1],.05,19,1.0));roof._bb=[-1,-1,14,2.1];W.rock(roof,'#7a6a5c',61,{stones:.12,no:[[8.92,.95,.45],[9.78,.95,.45]]});
    const fl_=PL(W.rough([-1,FY+.04,1.9,FY+.05,4,FY-.02,6.4,FY+.03,8.4,FY-.03,10.2,FY+.03,12.4,FY+.02,14,FY-.06,14,8.4,-1,8.4],.035,12,1.0));fl_._bb=[-1,FY-.1,14,8.4];W.rock(fl_,'#94806c',47,{stones:.12,st:.9,f:1.1,no:[[2.53,6.77,.35]]});
    (his?[[12.86,.16,8]]:[]).forEach(([x,q,k])=>rockStone(x,FY+.06-q*.5,q,'#8a7a6a',mulb(k),.8));
    if(his){// the track: it comes out of the cage, swings round to the front and ends at the machine
      const cy=x=>6.17+.5*ease(clamp((x-1.5)/1.9,0,1)),w=x=>.055+.07*ease(clamp((x-1.5)/1.9,0,1)),X0=.1,X1=6.75;let x=X0;const Q=mulb(9);while(x<X1){const s=.3+.18*ease(clamp((x-1.5)/1.9,0,1))+(Q()-.5)*.05,y=cy(x),h=w(x),a=(cy(x+.1)-cy(x-.1))/.2,j=()=>(Q()-.5)*.03;cel(RPB([x-.09-a*h*.6,y-h*1.8+j(),x+.09-a*h*.6,y-h*1.8+j(),x+.12+a*h*.6,y+h*1.95+j(),x-.11+a*h*.6,y+h*1.95+j()],.02,.012,x*17),['#8a5f3c','#7a5334','#93683f'][Q()*3|0],{sd:.03,lw:.85});x+=s}
      [-1,1].forEach(d=>{const a=[],b=[];for(let i=0;i<=24;i++){const x=lerp(X0,X1-.12,i/24);a.push(x,cy(x)+d*w(x)-.03);b.unshift([x,cy(x)+d*w(x)+.03])}const p=PL([...a,...b.flat()],1);p.closePath();p._bb=bbOf(a);cel(p,'#8f8c88',{sd:.02,lw:.9})});
      plank(X1-.02,FY+.98,X1+.02,FY+.3,.17,'#8a5f3c',{sd:.04,lw:.95});
      W.cart(3.55,6.79,1.12,3)}});
  W.lite(near,his?[[0,'#133544'],[.2,'#1b4354'],[.8,'#214f62'],[1,'#0e2836']]:[[0,'#143c4e'],[.2,'#22596a'],[.8,'#33809a'],[1,'#113446']],his?[[LA[0],6.2,3.4,'#ffb562',.8],[LB[0],6.1,3.4,'#ffb25e',.85],[.9,6.2,1.7,'#ffb562',.6],[LB[0],1.0,2.2,'#ffb562',.45]]:[[4.6,6.1,2.3,'#ffd8a0',.6],[11.4,6.0,1.9,'#8fd8cc',.4]]);W.put(near);
  /* ---- who is here ---- */
  const who=W.layer(()=>{if(his){
      W.moleNap(8.46,FY+.07,1.5,1,1);W.ratNap(8.33,FY-.97,1.1,-1,'#8a7868');W.pot(10.5,FY+.13,1.45,.05,2);
      W.me(11.55,FY+.06,1.72,{mv:1,fr:2.2,lampA:0})}
    else{W.me(2.95,FY+.06,1.72,{mv:1,fr:1.2,lampA:0});
      W.beast(ratArt,11.72,FY+.03,1.5,-1,{ang:1,wind:.3,curl:1,fur:'#9a8674'});tf(11.72,FY+.03,1.5,()=>{g.scale(-1,1);W.pot(.2,-.52,.98,-.3,1)});
      const P={blow:{k:'swipe',c:1,h:.5},ang:1};W.beast(bruteArt,9.55,FY+.07,1.72,-1,P);tf(9.55,FY+.07,1.72,()=>{g.scale(-1,1);const q=Object.assign({t:1.2,br:.6,no:4,seed:3},P);g.save();g.globalAlpha=0;bruteArt(q);g.restore();W.pot(q.hat[0]-.02,q.hat[1]+.27,1.12,.12,2)})}});
  W.lite(who,his?'#56707a':[[0,'#4f8f98'],[1,'#4a8894']],his?[[LB[0]+.2,LB[1]+1.6,3.9,'#ffcf92',1],[10.5,5,1.5,'#ffc48a',.4],[12.2,4.4,1.3,'#a8d8e0',.35]]:[[3.5,4.6,2.2,'#ffdcae',.85],[8.7,4.3,2.1,'#ffcf98',.75],[11.4,4.2,1.9,'#a8f0e8',.6]]);W.put(who);
  if(his){lampBeam(12.3,4.12,3,.14,1);W.glow(12.4,4.15,.8,'#ffd090',.35)}else{lampBeam(3.68,4.12,6.6,.24,1);lampBeam(3.68,4.12,4.2,.32,.9);W.glow(5.2,5.2,1.5,'#ffbe78',.3);[[5.36,5.13,.2],[6.1,4.78,.11]].forEach(([x,y,q])=>twinkle(x,y,q,'#fff2d0'))}
  {const w=(x,y,rad,c,a,sy)=>{g.save();g.globalCompositeOperation='soft-light';g.translate(x,y);g.scale(1,sy);const q=g.createRadialGradient(0,0,0,0,0,rad);q.addColorStop(0,rgba(c,a));q.addColorStop(.55,rgba(c,a*.75));q.addColorStop(1,rgba(c,0));g.fillStyle=q;g.fillRect(-rad,-rad,rad*2,rad*2);g.restore()};
    if(his){w(6.4,4.1,5.0,'#ff9a14',.8,.74);w(.9,4.4,1.5,'#ff9a14',.6,1.1);w(12.2,3.8,3,'#1488b8',.5,1.1)}else{w(8.5,3.6,8,'#0c93b0',.42,.7);w(5.2,5,1.9,'#ff9a20',.6,.8)}}
  W.dust(his?46:30,his?'#ffe0a8':'#bfeadf',5,{box:his?[2,1.8,9.8,6]:[1,1.5,12,6],a:.45,r:.016});
  // something near and dark at the edge
  W.put(W.layer(()=>{const a=PL(W.rough([-1,8,-1,6.55,.0,6.7,.7,7.05,1.3,7.5,1.5,8],.05,3,.7));fl(a,'#07161d');const b=PL(W.rough([14,8,14,6.3,13,6.62,12.2,7.0,11.6,7.55,11.5,8],.05,6,.7));fl(b,'#07161d');fl(PL(W.rough([14,-1,14,1.9,13.1,1.2,12.5,.5,12.1,-1],.05,6,.7)),'#07161d')}),{blur:1.6,a:.92});
  W.vig(his?.42:.5,'#06151d');
  }finally{F=F0}
};
W.pic('wild',{w:13,h:7.4,u:30},cave(0));W.pic('his',{w:13,h:7.4,u:30},cave(1));
})();1
