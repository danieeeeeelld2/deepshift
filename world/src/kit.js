// the painter's box for places: rock, windows, light, mist, leaves. Evaluated in the game's scope, after base.js
(()=>{const W=window.W1;
W.lg=(x0,y0,x1,y1,st)=>{const q=g.createLinearGradient(x0,y0,x1,y1);st.forEach(v=>q.addColorStop(...v));return q};
W.all=c=>{const v=W.view;g.fillStyle=c;g.fillRect(-1,-1,v.w+2,v.h+2)};
// a line of points made uneven by hand: pts [x,y,…], a: how far a point may leave its place, m: points between two given ones
W.rough=(pts,a,seed,m)=>{const R=mulb(seed),o=[],n=pts.length/2;m=m||3;for(let i=0;i<n;i++){const j=(i+1)%n,x0=pts[i*2],y0=pts[i*2+1],x1=pts[j*2],y1=pts[j*2+1],L=Math.hypot(x1-x0,y1-y0),k=Math.max(1,Math.round(L/(m*.5)));for(let q=0;q<k;q++){const t=q/k;o.push(x0+(x1-x0)*t+(R()-.5)*2*a*(q?1:.35),y0+(y1-y0)*t+(R()-.5)*2*a*(q?1:.35))}}return o};
// a mass of rock: big broken faces, a few layers, stones, the brush, its outline. c its colour, o.f the size of its faces
W.rock=(p,c,seed,o)=>{o=o||{};const [x0,y0,x1,y1]=o.bb||p._bb,R=mulb(seed),sz=o.f||1.25;if(!o.noink)inkSil(p,1);g.save();g.clip(p);
  g.fillStyle=W.lg(0,y0,0,y1,[[0,hi(c,o.top===undefined?.05:o.top)],[.35,c],[1,sh(c,o.bot===undefined?.13:o.bot)]]);g.fillRect(x0-1,y0-1,x1-x0+2,y1-y0+2);
  // the layers: only a breath of colour, long and slanting
  const st=o.st||1.15,n=Math.ceil((y1-y0)/st)+2,sl=(R()-.5)*.12,V=[];for(let i=0;i<=n;i++)V.push(earthWave(x0,x1,1.1,y0+(i-.8)*st+(R()-.5)*.3,seed*7+i*131,.34,.14,.5));
  g.save();g.translate((x0+x1)/2,(y0+y1)/2);g.rotate(sl);g.translate(-(x0+x1)/2,-(y0+y1)/2);V.forEach((w,i)=>{if(i<n&&i%2)fl(waveBand(w,V[i+1]),i%4===1?rgba(sh(c,.1),.42):rgba(hi(c,.08),.26))});g.restore();
  // here and there a block has broken off: a flat place that catches the light, the crack that runs under it, and its shade
  const nx=Math.ceil((x1-x0)/sz)+1,ny=Math.ceil((y1-y0)/(sz*.9))+1;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){if(R()<.34)continue;const cx=x0+(i+(j%2)*.5+(R()-.5)*.5)*sz,cy=y0+(j+(R()-.5)*.6)*sz*.9,w=sz*(.3+R()*.42),h=sz*(.13+R()*.2),d=R()<.5?-1:1,t=(R()-.35)*.3*d,X=(u,v)=>[cx+d*(u*w),cy+v*h+u*w*t],J=()=>(R()-.5)*.16;
    const L=[X(-.95+J(),-.1+J()),X(-.5+J(),-.8+J()),X(.25+J(),-1+J()),X(.9+J(),-.45+J()),X(1+J(),.2+J()),X(.3+J(),.42+J()),X(-.45+J(),.5+J())];
    fl(RPB(L.flat(),h*.35,.03,i*7+j),rgba(hi(c,.15),.16+.16*R()));
    const S1=[X(-1.02,.06),X(-.45,.62),X(.3,.5),X(1.04,.3),X(.9,1.25+J()),X(.1,1.7+J()),X(-.62,1.45+J())];const q=SP(S1.flat(),.8);fl(q,rgba(sh(c,.16),.2+.16*R()));
    const u=R()*.25,v=.7+R()*.3,ed=[X(-1.02+u,.02),X(-.45,.56),X(.3,.45),X(v+.06,.24)];stk(SO(ed.flat()),.55,rgba(sh(c,.3),.7));
    if(R()<.4)stk(SO([...X(-.45,.56),...X(-.6+J(),1.1),...X(-.4+J(),1.7+R())]),.45,rgba(sh(c,.28),.55))}
  const A=(x1-x0)*(y1-y0),N=Math.min(420,A*(o.peb||1.5));for(let i=0;i<N;i++){const r=.02+R()*.04;fl(EL(x0+R()*(x1-x0),y0+R()*(y1-y0),r*1.6,r),R()<.6?rgba(sh(c,.2),.26):rgba(hi(c,.16),.22))}
  const M=Math.min(60,A*(o.stones===undefined?.1:o.stones));for(let i=0;i<M;i++){const r=.09+R()*R()*.2,px=x0+R()*(x1-x0),py=y0+.2+R()*(y1-y0),cc=mix(c,R()<.5?hi(c,.08):sh(c,.08),.8),no=(o.no||[]).some(q=>Math.hypot(px-q[0],py-q[1])<(q[2]||.35));/* o.no: places that stay clear of stones */if(no){g.save();g.globalAlpha=0}rockStone(px,py,r,cc,R,.6);if(no)g.restore()}
  g.globalAlpha*=.3;g.fillStyle=brushPat();g.fillRect(x0-1,y0-1,x1-x0+2,y1-y0+2);g.restore();if(!o.noink)ink(p,1)};
// the lit lip along the top of a ledge: a strip of the line's own shape, brighter, so that one sees at once where he can stand
W.lip=(pts,d,c,seed)=>{const R=mulb(seed),n=pts.length/2,p=new Path2D(),B=[];p.moveTo(pts[0],pts[1]);for(let i=1;i<n;i++)p.lineTo(pts[i*2],pts[i*2+1]);for(let i=n-1;i>=0;i--)p.lineTo(pts[i*2],pts[i*2+1]+d*(.55+R()*.75)*(i===0||i===n-1?.4:1));p.closePath();fl(p,c)};
// light: everything painted on a layer is multiplied by the colour of the air (amb), and every light gives its own colour back. L: [x,y,r,colour,strength]
W.lit=(layer,amb,L,o)=>{o=o||{};const v=W.view,c=document.createElement('canvas');c.width=v.W;c.height=v.H;const x=c.getContext('2d'),k=v.u*W.D;
  if(Array.isArray(amb)){const q=x.createLinearGradient(0,0,0,v.H);amb.forEach(a=>q.addColorStop(...a));x.fillStyle=q}else x.fillStyle=amb;x.fillRect(0,0,v.W,v.H);x.globalCompositeOperation='lighter';
  L.forEach(([a,b,r,col,s,sy])=>{x.save();x.translate(a*k,b*k);x.scale(1,sy||1);const q=x.createRadialGradient(0,0,0,0,0,r*k);s=s===undefined?1:s;q.addColorStop(0,rgba(col,s));q.addColorStop(.3,rgba(col,s*.62));q.addColorStop(.65,rgba(col,s*.2));q.addColorStop(1,rgba(col,0));x.fillStyle=q;x.fillRect(-r*k,-r*k,2*r*k,2*r*k);x.restore()});
  if(o.paint)o.paint(x,k);
  const d=layer.getContext('2d');const keep=document.createElement('canvas');keep.width=v.W;keep.height=v.H;keep.getContext('2d').drawImage(layer,0,0);
  d.save();d.setTransform(1,0,0,1,0,0);d.globalCompositeOperation='multiply';d.drawImage(c,0,0);d.globalCompositeOperation='destination-in';d.drawImage(keep,0,0);d.restore();return layer};
// a soft glow in the air (light that one sees in the mist, not on the paint)
W.glow=(x,y,r,c,a,sy)=>{g.save();g.globalCompositeOperation='screen';g.translate(x,y);g.scale(1,sy||1);const q=g.createRadialGradient(0,0,0,0,0,r);q.addColorStop(0,rgba(c,a));q.addColorStop(.25,rgba(c,a*.5));q.addColorStop(.6,rgba(c,a*.14));q.addColorStop(1,rgba(c,0));g.fillStyle=q;g.fillRect(-r,-r,2*r,2*r);g.restore()};
// mist: long soft banks. y its middle, h its height
W.mist=(y,h,c,a,seed,n)=>{const R=mulb(seed),v=W.view;n=n||9;g.save();for(let i=0;i<n;i++){const x=-1+(v.w+2)*(i+R()*.8)/n,r=v.w*(.16+R()*.2),yy=y+(R()-.5)*h*.5,hh=h*(.35+R()*.4);g.save();g.translate(x,yy);g.scale(1,hh/r);const q=g.createRadialGradient(0,0,0,0,0,r);q.addColorStop(0,rgba(c,a));q.addColorStop(.55,rgba(c,a*.45));q.addColorStop(1,rgba(c,0));g.fillStyle=q;g.fillRect(-r,-r,2*r,2*r);g.restore()}g.restore()};
// a shaft of light from (x,y) down to y1, w0 wide above, w1 below, leaning by dx
W.beam=(x,y,y1,w0,w1,dx,c,a)=>{const v=W.view,L=W.layer(()=>{const n=9,R=mulb(x*31+7|0);for(let i=0;i<n;i++){const u=(i+.5)/n-.5+(R()-.5)*.06,f=(1-Math.abs(u)*1.7)*(.45+R()*.75);if(f<=0)continue;const ww=.085+R()*.06,p=PL([x+(u-ww)*w0,y,x+(u+ww)*w0,y,x+dx+(u+ww)*w1,y1,x+dx+(u-ww)*w1,y1],1);p.closePath();fl(p,W.lg(0,y,0,y1,[[0,rgba(c,a*f)],[.55,rgba(c,a*f*.55)],[1,rgba(c,0)]]))}});W.put(L,{op:'screen',blur:v.u*.09})};
// a window as a mole builds it: round-topped, a wooden frame, a crossbar; behind it a lamp burns. d: its door instead
W.win=(x,y,w,h,o)=>{o=o||{};const lit=o.lit!==false,R=mulb((x*97+y*31)*7|0),t=o.t||w*.17,arc=(m,b)=>{const p=new Path2D();p.moveTo(x-w/2-m,y+b);p.lineTo(x-w/2-m,y-h*.55);p.bezierCurveTo(x-w/2-m,y-h-m*1.1,x+w/2+m,y-h-m*1.1,x+w/2+m,y-h*.55);p.lineTo(x+w/2+m,y+b);p.closePath();p._bb=[x-w/2-m,y-h-m,x+w/2+m,y+b];return p};
  cel(arc(t,t*.6),o.frame||'#8a6040',{sd:t*.5,lw:.9});const q=arc(0,0);
  if(lit){fl(q,W.lg(0,y-h,0,y,[[0,o.c1||'#f2b45e'],[.55,o.c0||'#ffdf94'],[1,o.c1||'#f0b060']]))}else fl(q,o.dark||'#2c3138');
  g.save();g.clip(q);if(o.who)o.who(x,y,w,h);g.restore();
  stk(q,.6);if(!o.bare){g.lineWidth=Math.max(w*.09,OLW*.6/K);g.strokeStyle=o.frame||'#7a5438';g.lineCap='butt';g.beginPath();g.moveTo(x+(R()-.5)*w*.05,y);g.lineTo(x+(R()-.5)*w*.05,y-h);g.moveTo(x-w/2,y-h*.48);g.lineTo(x+w/2,y-h*.48);g.stroke();stk(q,.6)}
  if(o.sill!==false){const s=RPB([x-w/2-t*1.5,y+t*.35,x+w/2+t*1.5,y+t*.3,x+w/2+t*1.4,y+t*1.25,x-w/2-t*1.4,y+t*1.3],.01,.02,x*9);cel(s,o.sillc||'#9a6c48',{sd:t*.3,lw:.8})}};
W.door=(x,y,w,h,c,o)=>{o=o||{};const t=w*.14,arc=m=>{const p=new Path2D();p.moveTo(x-w/2-m,y);p.lineTo(x-w/2-m,y-h*.5);p.bezierCurveTo(x-w/2-m,y-h-m*1.15,x+w/2+m,y-h-m*1.15,x+w/2+m,y-h*.5);p.lineTo(x+w/2+m,y);p.closePath();p._bb=[x-w/2-m,y-h-m,x+w/2+m,y];return p};
  cel(arc(t),'#7d6a58',{sd:t*.5,lw:.9});const q=arc(0);if(o.open){fl(q,W.lg(0,y-h,0,y,[[0,'#e8a452'],[1,'#ffd88c']]));stk(q,.7);return}cel(q,c,{sd:w*.08,lw:.8});g.save();g.clip(q);[-.26,.02,.27].forEach((u,i)=>stk(SO([x+u*w,y+.01,x+u*w+.01*(i-1),y-h*.5,x+u*w,y-h*1.1]),.4,sh(c,.2)));g.restore();cel(CIR(x+w*.27,y-h*.42,w*.07),'#d0a050',{sd:0,lw:.6})};
// a leaf from the valley's trees, on its way down or lying
W.leaf=(x,y,s,a,c)=>tf(x,y,s,()=>{const p=SP([-.1,0,-.04,-.045,.04,-.045,.11,0,.04,.04,-.04,.04]);cel(p,c||'#a8823e',{sd:.01,lw:.55});stk(SO([-.13,.012,-.04,.002,.07,-.002]),.35,sh(c||'#a8823e',.2))},a);
// roots of the valley's trees hanging into the cave
W.root=(pts,w,c)=>{const P=sampleSO(pts,1),n=P.length/2,A=[],B=[];for(let i=0;i<n;i++){const j0=Math.max(0,i-1),j1=Math.min(n-1,i+1);let dx=P[j1*2]-P[j0*2],dy=P[j1*2+1]-P[j0*2+1];const L=Math.hypot(dx,dy)||1;dx/=L;dy/=L;const h=w/2*(1-.86*(i/(n-1))**1.2);A.push([P[i*2]-dy*h,P[i*2+1]+dx*h]);B.unshift([P[i*2]+dy*h,P[i*2+1]-dx*h])}const p=PL([...A,...B].flat(),1);p.closePath();p._bb=bbOf([...A,...B].flat());cel(p,c||'#7a5a40',{sd:w*.25,lw:.85})};
W.dust=(n,c,seed,o)=>{o=o||{};const R=mulb(seed),v=W.view,b=o.box||[0,0,v.w,v.h];g.save();g.globalCompositeOperation='screen';for(let i=0;i<n;i++){const x=b[0]+R()*(b[2]-b[0]),y=b[1]+R()*(b[3]-b[1]),r=(o.r||.02)*(.5+R()*1.2);g.globalAlpha=(o.a||.5)*(.3+R()*.7);fl(CIR(x,y,r),c)}g.restore()};
// the dark edges of a picture: near things out of focus
W.vig=(a,c)=>{const v=W.view,q=g.createRadialGradient(v.w/2,v.h*.48,Math.min(v.w,v.h)*.35,v.w/2,v.h*.5,Math.hypot(v.w,v.h)*.62);q.addColorStop(0,rgba(c,0));q.addColorStop(1,rgba(c,a));g.fillStyle=q;g.fillRect(-1,-1,v.w+2,v.h+2)};
})();
(()=>{const W=window.W1;
// paint a whole layer over with the colour of the distance: a 0 nothing, 1 only the shape is left
W.tint=(layer,c,a)=>{const v=W.view,x=layer.getContext('2d');x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=a;if(Array.isArray(c)){const q=x.createLinearGradient(0,0,0,v.H);c.forEach(s=>q.addColorStop(...s));x.fillStyle=q}else x.fillStyle=c;x.fillRect(0,0,v.W,v.H);x.restore();return layer};
// a hanging line between two points: gives the y at u and the path
W.sag=(x0,y0,x1,y1,s)=>{const at=u=>[x0+(x1-x0)*u,y0+(y1-y0)*u+s*4*u*(1-u)],a=[];for(let i=0;i<=10;i++)a.push(...at(i/10));return {at,a}};
// a rope bridge: boards of every width on two ropes, a hand rope over them
W.bridge=(x0,y0,x1,y1,s,seed,o)=>{o=o||{};const R=mulb(seed),q=W.sag(x0,y0,x1,y1,s),L=Math.hypot(x1-x0,y1-y0),n=Math.max(4,Math.round(L/.24)),h=o.h||.62,rope='#a88c5c';
  const top=W.sag(x0,y0-h,x1,y1-h,s*1.15);for(let i=1;i<n;i+=3){const u=i/n,a=q.at(u),b=top.at(u);cord(SO([a[0],a[1],b[0],b[1]]),.022,rope)}cord(SO(top.a),.032,rope);
  for(let i=0;i<n;i++){if(o.gone&&o.gone.includes(i))continue;const u=(i+.5)/n,a=q.at(u),b=q.at(Math.min(1,u+.02)),an=Math.atan2(b[1]-a[1],b[0]-a[0]),w=L/n*.42;tf(a[0],a[1],1,()=>cel(RPB([-w,-.05,w,-.055,w*.96,.045,-w,.05],.015,.01,i*7+seed),mix('#8d6442','#a87e56',R()),{sd:.02,lw:.75}),an+(R()-.5)*.09)}
  cord(SO(q.a.map((v,i)=>i%2?v+.055:v)),.03,rope)};
W.ladder=(x,y0,y1,w,seed,lean)=>{const R=mulb(seed),n=Math.round((y1-y0)/.3);lean=lean||0;const X=y=>x+lean*(y1-y)/(y1-y0);[-1,1].forEach(d=>plank(X(y1)+d*w/2,y1,X(y0)+d*w/2,y0,.075,'#8f6847',{sd:.02,lw:.8}));for(let i=0;i<n;i++){const y=y0+.16+i*.3;if(y>y1-.05)break;plank(X(y)-w*.64,y+(R()-.5)*.03,X(y)+w*.64,y+(R()-.5)*.03,.06,'#a37a54',{sd:.015,lw:.7})}};
// the washing of the moles: k s sock, h nightshirt, c nightcap, p patched trousers, b blanket
W.wash=(x0,y0,x1,y1,s,list,wind)=>{const q=W.sag(x0,y0,x1,y1,s);wind=wind||0;const C={s:['#b0584a','#d8c39a','#7c8f94'],h:['#cdbf9f','#a9b3a6'],c:['#a84a3e'],p:['#6f7d86'],b:['#b98a54','#8c6a78']};
  list.forEach(([k,u,z,ci],i)=>{const [x,y]=q.at(u);z=z||1;const c=(C[k]||C.s)[(ci||0)%(C[k]||C.s).length];tf(x,y,z,()=>{const w=wind*.5;
    if(k==='s'){cel(SP([-.055,0,.055,0,.06+w*.12,.15,.075+w*.2,.23,.16+w*.24,.26,.165+w*.25,.33,.03+w*.24,.335,-.045+w*.2,.27,-.05+w*.1,.13]),c,{sd:.02,lw:.75});fl(PL([-.054,.0,.054,.0,.055,.045,-.053,.045]),rgba('#f0e4c8',.55))}
    if(k==='c'){cel(SP([-.13,0,.13,0,.1+w*.2,.16,.05+w*.5,.33,.02+w*.6,.36,-.02+w*.45,.26,-.1+w*.15,.13]),c,{sd:.03,lw:.8});cel(CIR(.03+w*.62,.39,.045),'#e6dac0',{sd:.01,lw:.65})}
    if(k==='h'){cel(SP([-.2,0,-.12,-.02,.12,-.02,.2,0,.33+w*.1,.16,.26+w*.12,.22,.17+w*.1,.17,.2+w*.35,.52,.0+w*.35,.56,-.19+w*.32,.52,-.16+w*.08,.17,-.27+w*.08,.21,-.33+w*.06,.14]),c,{sd:.05,lw:.85});stk(SO([0+w*.02,.02,.01+w*.1,.18]),.4,sh(c,.25));fl(CIR(.02+w*.12,.24,.014),sh(c,.35))}
    if(k==='p'){cel(SP([-.15,0,.15,0,.17+w*.1,.2,.18+w*.35,.46,.05+w*.33,.47,.0+w*.12,.22,-.05+w*.3,.46,-.18+w*.3,.45,-.17+w*.08,.2]),c,{sd:.04,lw:.85});cel(RPB([.06+w*.18,.27,.13+w*.18,.26,.135+w*.2,.34,.065+w*.2,.35],.01,.01,3),'#b98a54',{sd:0,lw:.5})}
    if(k==='b'){cel(SP([-.32,0,.32,0,.33+w*.2,.25,.31+w*.35,.46,.0+w*.33,.49,-.32+w*.3,.45,-.33+w*.1,.22]),c,{sd:.06,lw:.85});[-.16,.0,.17].forEach(a=>stk(SO([a,.01,a+w*.12,.24,a+w*.32,.47]),.45,sh(c,.18)))}
    [[-.05],[.05]].forEach(([a])=>cel(RPB([a*z*(k==='s'?.6:2)-.012,-.04,a*z*(k==='s'?.6:2)+.012,-.04,a*z*(k==='s'?.6:2)+.012,.03,a*z*(k==='s'?.6:2)-.012,.03],.004,.01,1),'#c9a878',{sd:0,lw:.5}))})});cord(SO(q.a),.02,'#b89c6a')};
// a stove pipe through a roof, with its little hat; smoke is painted by hand: a few soft puffs that lean with the wind
W.pipe=(x,y,h,w,o)=>{o=o||{};const c='#5d5752';cel(RPB([x-w/2,y+.1,x-w/2,y-h,x+w/2,y-h,x+w/2,y+.1],.01,.01,x*5),c,{sd:w*.3,lw:.85});cel(RPB([x-w*.75,y-h*.5-.03,x+w*.75,y-h*.5-.03,x+w*.75,y-h*.5+.03,x-w*.75,y-h*.5+.03],.01,.01,x),c,{sd:0,lw:.7});[-1,1].forEach(d=>stk(SO([x+d*w*.35,y-h,x+d*w*.35,y-h-.1]),.7));cel(PL([x-w*.95,y-h-.08,x,y-h-.24,x+w*.95,y-h-.08]),c,{sd:.03,lw:.85})};
W.smoke=(x,y,H,w,c,a,seed,lean)=>{const R=mulb(seed),n=9;for(let i=n-1;i>=0;i--){const u=i/(n-1),r=w*(.3+1.3*u);g.save();g.globalAlpha=a*(1-u)**1.2;const X=x+(lean||.5)*H*u*u+Math.sin(u*6+seed)*w*.35,Y=y-H*u;const q=g.createRadialGradient(X,Y,0,X,Y,r);q.addColorStop(0,c);q.addColorStop(.55,rgba(c,.6));q.addColorStop(1,rgba(c,0));g.fillStyle=q;g.fillRect(X-r,Y-r,2*r,2*r);g.restore()}};
// a helmet some miner lost, now a lampshade: it hangs from its own chin strap
W.hatLamp=(x,y,s,L)=>tf(x,y,s,()=>{cord(SO([0,-(L||.4),0,-.2]),.02,'#6a5038');fl(CIR(0,.05,.06),'#ffe49a');cel(SP([-.2,.02,-.21,-.06,-.15,-.17,0,-.21,.15,-.17,.21,-.06,.2,.02]),'#7d5637',{sd:.04,lw:.9});cel(RPB([-.26,-.01,.26,-.015,.25,.045,-.25,.05],.02,.01,3),'#6b4a30',{sd:.01,lw:.8});cel(CIR(-.06,-.1,.045),'#c89a48',{sd:0,lw:.6})});
})();1
