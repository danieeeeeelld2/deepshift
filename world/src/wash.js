// "The Washing": the King's washing across a chasm, lamps behind it, a shadow theatre at night. Evaluated after base.js, kit.js, hollow.js
(()=>{const W=window.W1;
// ---- helpers others could use ----
// a soft edge of light along the side of a layer that looks towards (dx,dy): it lies inside the outline, the ink stays dark
W.rim=(layer,dx,dy,w,c,a)=>{const v=W.view,k=v.u*W.D,o=OLW*W.D*.95,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,t=document.createElement('canvas');t.width=v.W;t.height=v.H;const x=t.getContext('2d');
  x.drawImage(layer,-ux*o,-uy*o);x.globalCompositeOperation='destination-out';x.filter=`blur(${w*k*.35}px)`;x.drawImage(layer,-ux*(o+w*k),-uy*(o+w*k));x.filter='none';x.globalCompositeOperation='source-in';x.fillStyle=c;x.fillRect(0,0,v.W,v.H);
  const d=layer.getContext('2d');d.save();d.setTransform(1,0,0,1,0,0);d.globalCompositeOperation='source-atop';d.globalAlpha=a;d.drawImage(t,0,0);d.restore();return layer};
// a peg cut from one piece of wood: a round head, two legs that ride on the rope. (x,y) is where the rope runs
W.peg=(x,y,s,a,c)=>tf(x,y,s,()=>{c=c||'#c79a66';cel(SP([-.055,-.2,-.075,-.27,-.04,-.33,.03,-.335,.07,-.28,.05,-.2,.075,-.12,.085,.05,.075,.2,.03,.215,.012,.05,0,-.02,-.014,.05,-.035,.21,-.08,.19,-.088,.04,-.075,-.12],.8),c,{sd:.03,lw:.85});stk(SO([-.04,-.16,-.045,-.04]),.4,sh(c,.22))},a);
// cloth with a lamp behind it: it glows like a lampshade. p its outline, lamps [x,y,radius,strength], o.folds [spline, width, dark], o.patch [points, colour], o.shadow fn (paints the shadows, dark), o.k: how bright in all
W.glowCloth=(p,lamps,o)=>{o=o||{};const [x0,y0,x1,y1]=p._bb,v=W.view,q=o.k===undefined?1:o.k,base=o.c||'#a9713f';inkSil(p,1);g.save();g.clip(p);
  fl(p,W.lg(0,y0,0,y1,[[0,sh(base,.1)],[.5,base],[1,sh(base,.04)]]));
  lamps.forEach(([x,y,r,s])=>{const G=g.createRadialGradient(x,y,0,x,y,r);(o.glow||[[0,'#fff6d6',1],[.2,'#ffebb8',.97],[.46,'#fbd48c',.86],[.74,'#e8a962',.5],[1,'#c88448',0]]).forEach(([u,c,a])=>G.addColorStop(u,rgba(c,a*s*q)));g.fillStyle=G;g.fillRect(x0-1,y0-1,x1-x0+2,y1-y0+2)});
  // patches: twice the cloth lets half the light through
  (o.patch||[]).forEach(([a,c,al],i)=>{const z=RPB(a,.06,.03,i*7+3);g.save();g.globalAlpha=al||.5;fl(z,c);g.restore();stitch(z,'#5e3420',.42,.09);stk(z,.45,'rgba(94,52,32,.75)')});
  // folds: each is one soft wedge that starts narrow at its peg or its seam and dies away in the cloth; a light ridge runs beside it
  if(o.folds){const wedge=(a,w,e)=>{const P=sampleSO(a,1),n=P.length/2,A=[],B=[];for(let i=0;i<n;i++){const j=Math.max(0,i-1),k=Math.min(n-1,i+1),dx=P[k*2]-P[j*2],dy=P[k*2+1]-P[j*2+1],l=Math.hypot(dx,dy)||1,u=i/(n-1),h=w/2*(e?.35+.65*Math.sin(Math.PI*Math.min(1,u*.8+.2)):Math.sin(Math.PI*u**.55)**.8);A.push(P[i*2]-dy/l*h*.35,P[i*2+1]+dx/l*h*.35);B.unshift(P[i*2]+dy/l*h*1.5,P[i*2+1]-dx/l*h*1.5)}return PL([...A,...B],1)};
    const sh_=W.layer(()=>o.folds.forEach(([a,w,d,e])=>fl(wedge(a,w,e),`rgba(150,84,44,${d*.92})`))),li=W.layer(()=>o.folds.forEach(([a,w,d,e])=>{g.save();g.translate(w*.72,0);fl(wedge(a,w*.55,e),`rgba(255,238,190,${d*.8})`);g.restore()}));W.put(li,{blur:v.u*.05});W.put(sh_,{blur:v.u*.035,op:'multiply'})}
  if(o.shadow){const L=W.layer(o.shadow);W.tint(L,o.sc||'#26161c',1);
    // the folds bend the shadows a little: thin upright slices, each shifted
    const c=document.createElement('canvas');c.width=v.W;c.height=v.H;const x=c.getContext('2d'),k=v.u*W.D;for(let i=Math.max(0,x0*k|0);i<Math.min(v.W,x1*k);i++){const u=i/k;x.drawImage(L,i,0,1,v.H,i,(Math.sin(u*4.1+1)*.03+Math.sin(u*9.3)*.012)*k,1,v.H)}
    W.put(c,{a:.2,blur:v.u*.05});W.put(c,{a:o.sa||.86,blur:.35})}
  // the hem: turned over and sewn
  if(o.hem){g.lineWidth=.3;g.strokeStyle='rgba(120,62,34,.3)';g.lineCap='butt';g.stroke(SO(o.hem))}
  g.save();g.globalAlpha*=.16;g.fillStyle=brushPat();g.fillRect(x0-1,y0-1,x1-x0+2,y1-y0+2);g.restore();
  (o.lines||[]).forEach(a=>stk(SO(a),.5,'rgba(104,56,34,.8)'));g.restore();ink(p,1)};
// a rat on its hind legs with a cooking pot for a helmet, both paws up: 1.4 high, looks to +x. k: how big its paws are (1 a rat's; nearer to the lamp they grow), o.fear: the face
W.potRat=(o)=>{o=o||{};const fur='#7c6a5c',fur2='#68584c',belly='#b49c84',pink='#c8928a',k=o.k||1;
  const paw=(x,y,a,s)=>tf(x,y,s,()=>{[[-.95,.14],[-.36,.2],[.18,.2],[.72,.15]].forEach(([b,l],i)=>{const c=Math.cos(b),n=Math.sin(b),X=(u,v)=>[c*u-n*v,n*u+c*v],h=.03+.045*k,L=l+.06*k;cel(SP([...X(.0,-.032),...X(L*.6,-.045),...X(L*.95,-.02),...X(L+.05*k,h),...X(L*.86,h*.55),...X(L*.5,.018),...X(.0,.032)]),pink,{sd:0,lw:.75})});cel(EL(0,.005,.075,.068),pink,{sd:.015,lw:.85})},a),
    arm=(a,w,c)=>{const L=limbShape([a[0],a[1]],[a[2],a[3]],[a[4],a[5]],[w,w*.9,w*.72,w*.68,w*.55]);g.lineWidth=OLW*1.42/K;g.strokeStyle=OUT;g.lineJoin='round';g.stroke(L.f);fl(L.f,c)};
  taper([-.2,-.1,-.42,-.03,-.7,-.05,-.92,-.2,-.98,-.42,-.86,-.55],.11,.025,pink,{sd:.01});
  // far arm and leg
  paw(-.7,-1.11,-1.6,1.05*k);arm([-.12,-.7,-.56,-.66,-.68,-1.02],.095,sh(fur,.12));
  cel(SP([-.02,-.0,0,-.06,.14,-.08,.3,-.03,.31,.0,.12,.015]),mix(pink,'#5a3630',.35),{sd:0,lw:.8});
  const B=SP([-.3,-.06,-.37,-.28,-.31,-.56,-.17,-.8,.02,-.9,.17,-.8,.25,-.56,.29,-.32,.22,-.08,.0,-.02]);cel(B,fur,{sd:.09,dx:-.5,sc:fur2});g.save();g.clip(B);fl(SP([.06,-.78,.2,-.7,.32,-.4,.26,-.05,.06,-.04,.02,-.3,.07,-.55]),belly);[[-.26,-.5,-.2,-.43],[-.2,-.7,-.13,-.64],[-.27,-.28,-.2,-.22]].forEach(a=>stk(SO(a),.4,fur2));g.restore();ink(B,1);
  cel(SP([-.27,.0,-.27,-.05,-.12,-.09,.04,-.05,.09,-.01,-.06,.015]),pink,{sd:0,lw:.8});
  // head, the pot over it, an ear pressed out on each side
  tf(-.02,-.93,1.0,()=>{const w=o.wind===undefined?.62:o.wind;ratHead({t:.3,seed:1,wind:w,mild:o.mild?1:0},{fur,fur2,pink,w,l:0,hu:0,wk:0,t:.3,rn:0,ang:0,up_:0,ov:0,dd:0,pr:0});
    tf(.06,-.185,1,()=>{const ir='#646b72';cel(SP([-.2,-.05,-.32,-.09,-.37,-.115,-.42,-.11,-.425,-.165,-.37,-.175,-.31,-.155,-.2,-.12]),ir,{sd:.02,lw:.95});
      cel(SP([-.205,.03,-.215,-.12,-.185,-.255,-.1,-.29,.08,-.29,.17,-.25,.2,-.12,.195,.03,0,.05],.8),ir,{sd:.07,dx:-.4});cel(RPB([-.24,.0,.23,.0,.23,.055,-.24,.06],.025,.02,3),hi(ir,.05),{sd:.01,lw:.95});stk(SO([-.12,-.23,-.14,-.1]),.7,'#a4abb2');stk(SO([.04,-.29,.06,-.2,.02,-.14]),.5,'#3f454b')},.12);
    cel(EL(-.1,-.1,.1,.085,-.7),fur,{sd:.02,lw:.95});fl(EL(-.105,-.1,.06,.05,-.7),pink)},o.up===undefined?-.12:o.up);
  // the near arm, in front of everything
  paw(.6,-1.27,-.85,1.15*k);arm([.05,-.68,.5,-.64,.6,-1.19],.105,fur)};
// the miner with a tool high over his head, both hands on it (feet at x,y; an: how the handle lies, 0 level, more: the iron sinks behind him). o as for W.me
W.meUp=(x,y,s,kind,an,o)=>{o=o||{};const f=o.face<0?-1:1,H=[.06,-1.24],c=Math.cos(an),n=Math.sin(an);tf(x,y,s,()=>{g.scale(f,1);g.rotate(o.rot||0);tf(H[0]+.12,H[1],1,()=>toolArt(kind),Math.PI+an);W.me(0,0,1,Object.assign({},o,{face:1,tool:null,shA:.001,effort:1,hands:[[H[0]-.2*c,H[1]-.2*n],[H[0]+.1*c,H[1]+.1*n]]}))})};
// what the breath carries: one lost sock
W.sock=(x,y,s,a,c)=>tf(x,y,s,()=>{const p=SP([-.17,-.42,.13,-.45,.15,-.2,.17,-.02,.36,.05,.42,.17,.34,.27,.1,.25,-.13,.17,-.17,-.06]);cel(p,c||'#a9584a',{sd:.06});g.save();g.clip(p);fl(SP([-.3,-.52,.3,-.55,.3,-.36,-.3,-.32]),'#d8c7a2');fl(SP([.26,-.02,.5,0,.5,.35,.24,.34]),'#d8c7a2');stk(SO([-.25,-.33,0,-.36,.3,-.37]),.6);stk(SO([.27,.02,.23,.14,.27,.3]),.6);g.restore();ink(p,1);cel(RPB([-.1,-.12,.05,-.14,.07,.0,-.08,.02],.02,.02,4),'#7c8f94',{sd:0,lw:.6})},a);
// the breath itself: broad soft ribbons, thin at both ends
W.breath=(a,w,c,al)=>{const L=W.layer(()=>{const P=sampleSO(a,1),n=P.length/2,A=[],B=[];for(let i=0;i<n;i++){const j=Math.max(0,i-1),k=Math.min(n-1,i+1),dx=P[k*2]-P[j*2],dy=P[k*2+1]-P[j*2+1],l=Math.hypot(dx,dy)||1,h=w/2*Math.sin(Math.PI*i/(n-1))**.8;A.push(P[i*2]-dy/l*h,P[i*2+1]+dx/l*h);B.unshift(P[i*2]+dy/l*h,P[i*2+1]-dx/l*h)}fl(PL([...A,...B],1),c)});W.put(L,{op:'screen',a:al,blur:W.view.u*w*.28})};

W.pic('wash',{w:10,h:15,u:39},()=>{const pl=MPAL[0],rk='#837263';
  W.all(W.lg(0,0,0,15,[[0,'#071a26'],[.3,'#0f3643'],[.6,'#1a565e'],[.85,'#17505a'],[1,'#0d3540']]));
  W.glow(2.6,8.2,5.5,'#66b8ac',.34,1.3);
  // far away: the other pillars, and other people's washing
  W.put(W.tint(W.layer(()=>{[[2.55,16.5,2.3,13,5],[5.2,17,2.2,6.6,9],[7.4,17,2.4,16.6,12]].forEach(a=>W.pillar(...a));W.bridge(3.1,11.75,4.7,11.95,.2,3,{h:.3});W.door(2.62,10.9,.62,.95,'#7a5a44');W.pipe(2.75,4.0,.8,.2);W.ladder(1.93,6.0,8.0,.34,5,.05)}),[[0,'#12404c'],[.6,'#1c5a63'],[1,'#28747a']],.78));W.smoke(2.75,3.1,2.4,.3,'#8fbdb2',.3,3,.45);
  // one more line of washing, small in the distance, with its own small lamp
  {const q=W.sag(1.3,1.72,4.6,1.5,.2);W.glow(2.9,2.15,1.3,'#ffb055',.3);[[.38,.3,.62,'#d9a868'],[.55,.36,.8,'#e6bd7c'],[.7,.2,.42,'#c98a58']].forEach(([u,w,h,c],i)=>{const [x,y]=q.at(u);fl(SP([x-w*.5,y,x,y+.03,x+w*.5,y,x+w*.62,y+h*.6,x+w*.95,y+h*.95,x+w*.2,y+h,x-w*.32,y+h*1.02,x-w*.45,y+h*.5],.8),W.lg(0,y,0,y+h,[[0,rgba(c,.55)],[1,rgba(c,.85)]]))});stk(SO(q.a),.6,'#4c7f7c')}
  [[2.6,5.2,.12],[2.3,6.6,.13],[2.95,8.0,.12],[2.35,9.0,.12],[2.3,11.9,.12],[2.9,13.3,.11],[5.0,11.9,.11],[5.35,13.4,.12],[7.6,12.4,.11],[8.0,13.9,.11]].forEach(([x,y,r])=>W.eye(x,y,r,'#e8b670',.17));
  W.mist(13.4,3.4,'#4a9c97',.42,4,8);
  // the King breathes out, far below: long soft ribbons of warm air, all to one side
  W.breath([-.5,15.2,2.2,12.9,4.6,12.4,7.4,11.2,10.6,8.4],1.5,'#bfe6d4',.2);W.breath([1.6,15.6,4.2,13.9,6.6,13.6,8.8,12.4,10.8,10.6],1.1,'#d6eccf',.2);W.breath([1.2,7.6,2.4,5.2,3.2,3.4,5.4,.9,8.6,-.4],1.0,'#bfe6d4',.12);
  // ---- the upper line, a little further away: the nightshirt ----
  {const back=W.layer(()=>{plank(9.0,4.42,10.3,5.6,.15,'#6b4c36');plank(4.3,4.4,10.4,4.24,.19,'#7c5a40');grainOn(mulb(4),4.5,4.4,8.8,4.28,.1,'#5a3f2c',5);
      // whoever throws that very small shadow has very big feet
      tf(7.0,4.24,1.12,()=>{[[-.62,1],[.22,0]].forEach(([x,n])=>{cel(SP([x-.36,.02,x-.39,-.14,x-.26,-.3,x+.02,-.5,x+.3,-.5,x+.3,-.14,x+.27,.02]),n?'#a87e68':'#c79c80',{sd:.05});[-.3,-.17,-.04].forEach((u,i)=>cel(SP([x+u-.02,-.15,x+u+.05,-.12,x+u+.03,-.01,x+u-.06,.1,x+u-.17,.17,x+u-.14,.05,x+u-.09,-.07]),'#e6dccb',{sd:.01,lw:.8}))})},-.02)});
    W.lit(back,'#204450',[[7.6,3.7,3.8,'#ffcf8c',1.1]]);W.put(back);W.glow(7.2,3.2,3.6,'#ffb055',.45)}
  const A=W.sag(1.0,1.05,10.4,.35,.42);
  {const p=SP([4.55,1.18,5.35,1.46,6.1,1.36,6.85,1.5,7.6,1.12,8.45,1.4,9.02,1.66,9.3,1.98,9.1,2.34,8.72,2.4,8.16,2.2,8.32,2.9,8.7,3.62,7.7,3.72,6.9,3.6,6.1,3.78,5.45,3.62,5.42,2.9,5.2,2.3,5.0,2.75,4.72,2.98,4.36,2.94,4.14,2.6,4.3,1.9],.75);
    cord(SO(A.a),.075,'#b89c6a');
    W.glowCloth(p,[[7.1,3.0,2.9,.92]],{k:.86,c:'#8a5f3c',folds:[[[4.7,1.3,5.05,2.1,5.6,2.9,5.9,3.6],.24,.4],[[6.1,1.5,6.2,2.4,6.1,3.4],.2,.3],[[7.6,1.3,7.6,2.2,7.9,3.0,8.3,3.6],.28,.42],[[7.8,1.35,8.5,1.75,9.2,2.1],.2,.4],[[4.7,1.4,4.6,2.1,4.45,2.8],.18,.4]],patch:[[[5.62,2.55,6.2,2.5,6.26,3.08,5.68,3.12],'#8a4c3a',.5]],
      shadow:()=>W.beast(bruteArt,7.05,3.66,.98,-1,{blow:{k:'swipe',c:1.05}}),lines:[[6.1,1.4,6.16,1.9,6.3,2.3],[5.35,1.5,5.7,1.78,6.12,1.86,6.55,1.78,6.85,1.52]]});
    [1.72,2.08].forEach((y,i)=>cel(CIR(6.24+i*.06,y,.055),'#6d4c33',{sd:0,lw:.7}));
    [[4.72,-.1],[6.1,.1],[7.5,-.04]].forEach(([x,a])=>{const u=(x-1)/9.4;W.peg(x,A.at(u)[1]+.02,1,a+.08)})}
  // ---- the boards behind the great sheet, its lamp, and who is really there ----
  const LX=8.92,FY=10.55;
  {const pf=W.layer(()=>{[[4.3,10.8,1.5,12.5],[8.2,10.8,9.9,12.4]].forEach(a=>plank(...a,.18,'#6b4c36'));plank(2.6,FY+.36,10.4,FY+.39,.17,'#5f4431');
      const R=mulb(8);[[2.7,4.62],[4.66,5.95],[5.99,7.82],[7.86,9.02],[9.06,10.5]].forEach(([a,b],i)=>{const d=(R()-.5)*.05;cel(RPB([a,FY+d,b,FY-d*.6,b-.02,FY+.23,a+.02,FY+.25],.03,.012,a*7),mix('#84603f','#a67c54',R()),{sd:.05});grainOn(R,a+.08,FY+.13,b-.1,FY+.12,.1,'#6b4a30',4);[a+.12,b-.14].forEach(x=>fl(CIR(x,FY+.08,.022),'#4a3526'))})});
    W.lit(pf,'#1b3a44',[[LX-.5,FY,4.6,'#ffcf86',1.15,.75]]);W.put(pf);
    W.glow(LX-.3,FY-.6,3.2,'#ffc46c',.95);
    const L=W.layer(()=>{tf(7.98,FY+.02,.9,()=>{g.scale(-1,1);W.potRat({wind:.3,mild:1})});lantern(LX,FY-.62,1.45,true)});
    W.lit(L,'#d0b49c',[[LX,FY-.4,2.6,'#fff0c4',.7]]);W.rim(L,1,-.2,.05,'#fff0c0',.75);W.put(L);W.glow(LX,FY-.32,1.2,'#ffe3a0',.75)}
  // ---- the great sheet ----
  const Bq=W.sag(.9,4.78,10.4,4.62,.5),y=x=>Bq.at((x-.9)/9.5)[1];cord(SO(Bq.a),.09,'#b89c6a');
  {const p=SP([3.5,y(3.5)-.06,4.2,y(4.2)+.17,4.9,y(4.9)-.03,5.6,y(5.6)+.21,6.3,y(6.3)-.03,7.0,y(7)+.19,7.7,y(7.7)-.03,8.2,y(8.2)+.15,8.62,y(8.62)-.05,8.84,6.2,8.92,7.2,8.99,7.75,9.12,8.08,9.36,8.12,9.2,8.7,8.86,9.02,8.4,9.02,7.5,9.2,6.98,9.85,6.55,10.3,6.0,10.2,5.35,10.36,4.7,10.22,4.0,10.34,3.8,9.2,3.58,7.8,3.46,6.2],.8);
    W.glow(6.3,8.0,6,'#ffb458',.5);
    W.glowCloth(p,[[7.0,8.9,6.6,1],[6,6.5,3.4,.45]],{c:'#b87f49',hem:[3.8,10.2,4.7,10.12,5.35,10.22,6,10.1,6.55,10.17,6.98,9.74,7.42,9.1,8.4,8.88,8.8,8.86,9.08,8.58,9.45,8.0],
      folds:[[[3.55,4.95,3.75,6.4,3.95,8.2,4.25,10.3],.3,.46],[[4.9,4.95,4.6,5.8,4.45,6.8],.17,.34],[[4.92,4.95,5.15,6,5.25,7.2],.15,.26],[[6.3,4.95,6.1,5.7,6.05,6.6],.16,.3],[[6.32,4.95,6.65,6.0,6.95,7.3],.17,.3],[[7.7,4.95,7.5,5.8,7.45,6.8],.16,.3],[[7.72,4.95,7.95,6.4,8.3,7.7,9.1,8.6],.3,.42],[[8.6,4.95,8.5,6.2,8.75,7.4,9.3,8.1,9.8,8.15],.26,.5],[[5.0,10.3,4.9,9.4,4.75,8.6],.2,.3],[[6.55,10.3,6.6,9.5,6.5,8.9],.18,.24]],
      patch:[[[3.98,8.85,4.6,8.8,4.66,9.5,4.05,9.55],'#5f6d62',.45]],
      shadow:()=>tf(6.12,10.22,2.76,()=>{g.scale(-1,1);W.potRat({k:1.25,wind:.8,shadow:1})})});
    [[3.53,.14],[4.9,-.05],[6.3,.1],[7.7,.02],[8.58,.16]].forEach(([x,a])=>W.peg(x,y(x)+.02,1.05,a))}
  // ---- near: the pillar with the ledge he stands on, and the other one ----
  const near=W.layer(()=>{const l=PL(W.rough([-1,-1,1.35,-1,1.05,.6,1.5,1.9,1.15,3.2,1.6,4.6,1.2,5.8,.85,7.2,1.0,8.6,.8,9.7,1.4,10.28,3.0,10.32,3.35,10.45,3.1,11.0,2.3,11.5,1.95,12.6,2.2,13.6,1.8,16,-1,16],.09,5,1.3));l._bb=[-1,-1,3.4,16];W.rock(l,rk,33,{stones:.14});
    const r=PL(W.rough([11,-1,9.75,-1,9.6,1,9.85,2.6,9.55,4.2,9.8,5.6,9.5,7,9.75,8.6,9.45,10.4,9.7,12,9.2,13.4,9.4,16,11,16],.08,8,1.3));r._bb=[9.1,-1,11,16];W.rock(r,rk,52,{stones:.1});});
  W.lit(near,[[0,'#204a57'],[.5,'#26555f'],[1,'#173b46']],[[4.4,8.6,5.2,'#ffc07a',.95],[9.2,10,3,'#ffc07a',.8],[9.4,2.6,2.4,'#ffc07a',.4]]);W.put(near);
  // somebody is watching the play from his window
  W.glow(.5,6.6,1.5,'#ffb055',.3);W.win(.5,6.95,.62,.86,{c0:'#e9b468',c1:'#c98842',frame:'#4f4238',sillc:'#54453a',bare:1,who:(x,y,w,h)=>{const d='#33211f';fl(SP([x-.3,y+.1,x-.24,y-.22,x-.1,y-.36,x+.06,y-.33,x+.2,y-.24,x+.24,y-.2,x+.18,y-.14,x+.06,y-.1,x+.1,y+.1]),d);fl(CIR(x+.24,y-.2,.035),d);fl(SP([x+.05,y+.1,x+.1,y-.05,x+.2,y-.1,x+.24,y+.1]),d)}});
  // the lines are wound round stakes in the rock
  const stake=(q,x,yy)=>{g.save();g.beginPath();g.rect(0,yy-2,2.6,4);g.clip();cord(SO([x,yy-.02,...q.a]),q.w,q.c);g.restore();const L=W.layer(()=>{plank(x-.12,yy-.34,x+.1,yy+.3,.15,'#8f6847');lash(x,yy,.0,.24,.2,3)});W.lit(L,'#8b8f80',[[2.6,yy,1.6,'#ffe0b0',.4]]);W.put(L)};A.w=.075;A.c='#b89c6a';Bq.w=.09;Bq.c='#b89c6a';stake(A,.62,1.12);stake(Bq,.8,4.74);
  const me=W.layer(()=>W.me(2.62,10.34,1.3,{lampA:0,tool:'pick',q:.775,face:1,shA:.001}));W.glow(1.9,9.0,2.2,'#7cc4b8',.35);shadowE(2.6,10.36,.8,.1,.5,'#0a1518');W.lit(me,'#6a848a',[[4.2,8.8,3.8,'#ffdca6',1]]);W.rim(me,1,-.3,.08,'#ffe8b8',.8);W.put(me);
  // ---- the low line, nearest: the King's long johns kick ----
  {const C=W.sag(1.55,11.95,10.4,11.6,.36),yc=x=>C.at((x-1.55)/8.85)[1];cord(SO([5.75,11.0,5.8,12.2]),.03,'#8a7450');W.glow(6.2,13.0,2.8,'#ff9a50',.45);cord(SO(C.a),.08,'#a88c5c');
    const zy=y=>y>12.2?12.2+(y-12.2)*.86:y,Z=a=>a.map((v,i)=>i%2?zy(v):v);
    const p=SP(Z([4.75,yc(4.75)-.03,5.35,yc(5.35)+.13,6.0,yc(6)-.03,6.35,yc(6.35)+.05,6.72,12.68,7.35,13.2,8.15,13.42,8.72,13.44,8.72,13.9,8.6,14.12,7.75,14.12,6.85,13.86,6.35,13.58,6.6,14.0,7.15,14.38,7.2,14.62,6.95,14.82,6.35,14.72,5.75,14.28,5.25,13.6,4.92,12.85]),.8);
    W.glowCloth(p,[[6.0,12.9,3.2,1.1]],{c:'#7a3b32',glow:[[0,'#ffd9a0',1],[.22,'#f8b278',.95],[.5,'#dd7c58',.75],[.78,'#b4513f',.45],[1,'#8c3e34',0]],folds:[[Z([4.8,12.3,5.1,13.0,5.6,13.8,6.6,14.6]),.2,.4],[Z([6.0,12.3,6.25,12.95,6.9,13.4,8.3,13.75]),.22,.4]],patch:[[Z([7.3,13.42,7.75,13.55,7.68,13.9,7.22,13.78]),'#4f5a62',.6]],lines:[Z([5.6,12.32,5.66,12.8,5.9,13.35]),Z([8.45,13.42,8.36,13.75,8.4,14.08]),Z([7.0,14.3,6.8,14.5,6.68,14.76])]});
    [[4.79,.1],[6.0,-.08],[6.32,.14]].forEach(([x,a])=>W.peg(x,yc(x)+.02,1,a));C.w=.08;C.c='#a88c5c';stake(C,1.25,12.0)}
  // what the breath carries
  {const L=W.layer(()=>{W.sock(8.75,12.55,.95,-.75);[[2.9,13.3,.9,-.5],[3.2,12.75,1.1,.3],[7.6,11.6,1,-.9],[9.0,11.45,1.1,-.3],[2.95,7.45,.9,-.8],[3.35,4.0,1,.4],[9.2,6.3,.8,-.7]].forEach(([x,y,s,a],i)=>W.leaf(x,y,s*1.7,a,i%3?'#c0913f':'#a8683a'))});W.lit(L,'#7f8f88',[[7.4,10.6,3.6,'#ffdca0',.7]]);W.put(L)}
  W.dust(46,'#ffe2ac',5,{box:[2,3,9.6,13],a:.5,r:.022});
  W.vig(.55,'#04121a');
});
})();1
