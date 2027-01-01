// The Long Evening as a place one walks through (section two; docs/ON_PAPER.md): the layers from far to near, and the things that stand in it. The sun always stands at the right and low.
//   bash world/src/eve.sh <folder> [names…]     then python3 world/src/eve.py <folder> writes them to v2/eve
(()=>{const W=window.W1,T=TAU,HOT='#ffb872';
// a line of dunes that comes round again after w units; n how many humps, s its seed. Returns y for an x
const dune=(w,s,h,n)=>{const R=mulb(s),A=[];for(let i=0;i<(n||6);i++)A.push([1+Math.floor(R()*(4+i*2)),R()*T,(1-i*.13)/(1+i*.55)]);const q=A.reduce((a,b)=>a+b[2],0);return x=>h*A.reduce((a,[k,p,z])=>a+z*Math.sin(x/w*T*k+p),0)/q};
const shape=(w,y,H)=>{const P=[];for(let x=-1;x<=w+1;x+=.12)P.push(x,y(x));P.push(w+1,H+1,-1,H+1);const p=PL(P);p._bb=[-1,0,w+1,H];return p};
const grad=(x0,y0,x1,y1,st)=>W.lg(x0,y0,x1,y1,st);
// the same thing three times side by side, so that nothing is cut where the picture begins again
const round=(w,fn)=>[-w,0,w].forEach(d=>{g.save();g.translate(d,0);fn();g.restore()});
// a thin light along the edge of a dune
const crest=(w,y,c,a,l)=>{const P=[];for(let x=-1;x<=w+1;x+=.12)P.push(x,y(x)+.01);const q=new Path2D();for(let i=0;i<P.length;i+=2)q.lineTo(P[i],P[i+1]);stk(q,l||1,rgba(c,a))};
/* ---- the sun: a seam of coal that burns, with coal that has not burned yet lying across it like clouds ---- */
W.pic('ev_sun',{w:7,h:7,u:38},()=>{const x=3.5,y=3.5,r=2.1;W.glow(x,y,3.5,'!#ff8a3c',.55);
  const L=W.layer(()=>{const q=g.createRadialGradient(x,y+.2,0,x,y,r);q.addColorStop(0,'!#ffefcb');q.addColorStop(.42,'!#ffdb9c');q.addColorStop(.78,'!#ffb55c');q.addColorStop(1,'!#ff8a34');fl(CIR(x,y,r),q)});
  W.wash_(L,(z,k)=>{const q=z.createLinearGradient(0,(y-r)*k,0,(y+r)*k);q.addColorStop(0,'!#ffffff');q.addColorStop(.45,'!#fff0dc');q.addColorStop(1,'!#ff9a58');return q});W.put(L,{blur:10,a:.9});W.put(L,{blur:1.2});
  const S=W.layer(()=>{[[.9,2.5,4.6,2.38,.06,3],[2.2,3.55,6.4,3.66,.055,5],[1.2,3.95,4.4,4.06,.12,8],[1.8,4.6,5.9,4.66,.09,11],[2.9,5.02,5.2,5.0,.05,12]].forEach(([x0,y0,x1,y1,h,s])=>{const q=mulb(s),n=12,A=[],B=[];for(let i=0;i<=n;i++){const u=i/n,X=lerp(x0,x1,u),Y=lerp(y0,y1,u)+(q()-.5)*.03,t=h*Math.sin(Math.PI*u)**.8;A.push(X,Y-t*(.5+q()*.8));B.unshift([X,Y+t*(.25+q()*.4)])}fl(SP([...A,...B.flat()],.9),W.lg(x0,0,x1,0,[[0,'!rgba(190,66,40,0)'],[.35,'!rgba(190,66,40,.8)'],[.7,'!rgba(214,84,44,.72)'],[1,'!rgba(220,96,50,0)']]))})});W.put(S,{blur:.8,a:.8})});
/* ---- far off: dunes of ash, and what is left of the old mine on them. Nothing out there has an outline ---- */
W.pic('ev_far',{w:20,h:3.4,u:44},()=>{const w=20,H=3.4,a=dune(w,5,.24),b=dune(w,9,.16),ya=x=>1.75+a(x),yb=x=>2.35+b(x);
  const old=(c)=>{const P=(x0,y0,x1,y1,t)=>{const q=new Path2D();q.moveTo(x0,y0);q.lineTo(x1,y1);g.strokeStyle=c;g.lineWidth=t;g.lineCap='round';g.stroke(q)};
    // a headframe with its two wheels
    {const x=4.4,y=ya(4.4)+.1;P(x-.3,y,x-.08,y-1.25,.06);P(x+.3,y,x+.08,y-1.25,.06);P(x+.95,y,x+.08,y-1.18,.05);P(x-.22,y-.45,x+.22,y-.45,.04);P(x-.17,y-.8,x+.17,y-.8,.04);P(x-.3,y,x+.2,y-.45,.03);P(x-.3,y-1.25,x+.34,y-1.25,.05);g.lineWidth=.045;for(const d of[-.12,.2]){const q=new Path2D();q.arc(x+d,y-1.4,.15,0,T);g.stroke(q)}}
    // pit props that hold nothing any more
    [[8.2,.5,.03],[8.75,.42,-.05],[9.4,.55,.02],[12.6,.34,.06],[13.3,.5,-.02],[17.2,.6,.03],[17.9,.4,-.04]].forEach(([x,h,l])=>{const y=ya(x)+.1;P(x,y,x+l,y-h,.05)});P(8.1,ya(8.2)-.38,9.5,ya(9.3)-.44,.045);P(17.1,ya(17.2)-.48,17.95,ya(17.9)-.28,.045);
    // a house without a roof
    {const x=15,y=ya(15)+.12;g.fillStyle=c;const q=new Path2D();q.moveTo(x-.42,y);q.lineTo(x-.42,y-.5);q.lineTo(x-.2,y-.72);q.lineTo(x-.05,y-.55);q.lineTo(x+.16,y-.62);q.lineTo(x+.4,y-.42);q.lineTo(x+.4,y);q.closePath();g.fill(q)}};
  round(w,()=>old(muteRGB?'#b4523f':'#b4523f'));
  fl(shape(w,ya,H),grad(0,1.5,0,2.6,[[0,'#d8754a'],[1,'#c05a48']]));crest(w,ya,'#ffcf94',.75,1.1);
  round(w,()=>{const P=(x0,y0,x1,y1,t)=>{const q=new Path2D();q.moveTo(x0,y0);q.lineTo(x1,y1);g.strokeStyle='#9c4746';g.lineWidth=t;g.lineCap='round';g.stroke(q)};[[2.2,.5],[6.6,.62],[11,.55],[15.9,.6]].forEach(([x,h],i,A)=>{const y=yb(x)+.05;P(x,y,x+.02,y-h,.045);P(x-.09,y-h+.06,x+.11,y-h+.05,.03)})});
  {const P=[[2.2,.5],[6.6,.62],[11,.55],[15.9,.6],[22.2,.5]];round(w,()=>{for(let i=0;i<4;i++){const [x0,h0]=P[i],[x1,h1]=P[i+1],y0=yb(x0)+.06-h0+.04,y1=yb(x1)+.06-h1+.04,q=new Path2D();q.moveTo(x0,y0);q.quadraticCurveTo((x0+x1)/2,(y0+y1)/2+.3,x1,y1);g.strokeStyle='#9c4746';g.lineWidth=.016;g.stroke(q)}})}
  fl(shape(w,yb,H),grad(0,2.2,0,3.4,[[0,'#c4603f'],[1,'#a04a4c']]));crest(w,yb,'#ffc488',.7,1.1)});
/* ---- nearer: a slope of ash with old props, and the next one before it ---- */
const post=(x,y,h,l,t,c)=>plank(x,y,x+l,y-h,t,c,{sd:.02,lw:.75});
W.pic('ev_mid',{w:24,h:6.4,u:64},()=>{const w=24,H=6.4,a=dune(w,21,.26),y=x=>4.9+a(x),wd='#8a6450';
  const L=W.layer(()=>round(w,()=>{
    // frames that once held the roof: two posts and a beam, each leaning a way of its own
    [[9.6,3.5,2.7,-.05,1],[16.2,2.5,1.9,.1,2]].forEach(([x,h,q,l,k],i)=>{const a0=y(x)+.12,b0=y(x+q)+.12;post(x,a0,h,l,.17,wd);if(k!==2)post(x+q,b0,h-(i*.1),-l,.16,wd);plank(x-.3,a0-h+.02,x+q+(k===2?-.6:.35),b0-h+(k===2?.75:.06),.17,sh(wd,.04),{sd:.02,lw:.75});plank(x+l*.7+.05,a0-h*.72,x+.62,a0-h+.06,.1,sh(wd,.08),{sd:.02,lw:.7});if(k===1){cord(SO([x+1.45,a0-h+.06,x+1.46,a0-h+.5]),.018,'#5a4048');lantern(x+1.46,a0-h+.5+.112,1,false)}});
    // a cart that nobody has emptied
    tf(13.6,y(13.6)+.02,1.15,()=>oreCart(0),.1);
    [[3.4,.8,-.08],[4.1,1.0,.05],[4.75,.5,.12],[7.2,.5,.05],[21.3,1.1,-.1],[21.9,.6,.14]].forEach(([x,h,l])=>post(x,y(x)+.1,h,l,.13,wd))}));
  W.tint(L,'#a04a4c',.5);W.put(L);W.put(W.rim(L,1,-.1,'#ffb872',.03),{a:.9,blur:.2});
  const D=W.layer(()=>{fl(shape(w,y,H),grad(0,4.6,0,6.4,[[0,'#b05646'],[1,'#7c3d4c']]));const R=mulb(3);round(w,()=>{const q=mulb(7);for(let i=0;i<40;i++){const x=q()*w,v=q(),Y=y(x)+.12+v*1.2,z=.3+q()*.8;stk(SO([x-z,Y+.03,x-z*.2,Y-.02,x+z,Y+.02]),.6,rgba(q()<.5?'#e08a5c':'#8a4450',.35))}})});W.put(D);crest(w,y,'#ffc084',.85,1.3)});
/* ---- the ground he walks on: y .5 is where his boots stand ---- */
W.pic('ev_gnd',{w:20,h:5.6,u:92},()=>{const w=20,H=5.6,a=dune(w,33,.035),y=x=>.34+a(x);
  const L=W.layer(()=>{const p=shape(w,y,H);fl(p,grad(0,.3,0,H,[[0,'#d98a58'],[.07,'#c87050'],[.2,'#a95650'],[.45,'#7f4154'],[1,'#46284a']]));g.save();g.clip(p);
    round(w,()=>{const R=mulb(31);
      // drifts of ash: long and flat, each with its bright side to the light
      for(let i=0;i<86;i++){const v=R()**1.4,Y=.5+v*4.9,z=.3+v*.9,x=R()*w,W_=z*(.5+R()*.9),h=z*(.05+R()*.06);fl(SP([x-W_,Y+h*.3,x-W_*.55,Y-h*.5,x-W_*.05,Y-h*.8,x+W_*.5,Y-h*.65,x+W_,Y+h*.1,x+W_*.4,Y+h*.6,x-W_*.4,Y+h*.8]),rgba(R()<.5?'#ffcf9c':'#f2a884',(.07+.1*R())*(1-v*.5)));stk(SO([x-W_*.1,Y-h*.78,x+W_*.5,Y-h*.62,x+W_,Y+h*.12]),.7,rgba('#ffd6a4',.32*(1-v*.6)))}
      // cracks in the ash, and small stones with a lit side
      for(let i=0;i<26;i++){const v=R()**1.2,Y=.75+v*4.3,z=.25+v*.7,x=R()*w;stk(SO([x-z*.5,Y,x-z*.15,Y+z*.05*(R()-.3),x+z*.2,Y-z*.04,x+z*(.45+R()*.3),Y+z*.08*(R()-.5)]),.6,rgba('#3f2036',.45))}})
    g.restore()});W.put(L);
  const S=W.layer(()=>round(w,()=>{const R=mulb(12);for(let i=0;i<22;i++){const v=R()**1.3,Y=.62+v*4.4,r=.035+R()*.05+v*.03;rockStone(R()*w,Y,r,'#8c7470',R,.85)}}));W.tint(S,'#6a3a4e',.5);W.put(S);W.put(W.rim(S,1,-.35,'#ffc080',.022));
  crest(w,y,'#ffe0b0',.95,1.6)});
/* ---- what hangs over everything: the edge of the roof, dark, with the light from below on it ---- */
W.pic('ev_roof',{w:20,h:3,u:54},()=>{const w=20,a=dune(w,51,.3,8),y=x=>1.2+a(x)+.14*Math.sin(x/w*T*17)+.07*Math.sin(x/w*T*31+1);
  const L=W.layer(()=>{const P=[-1,-1];for(let x=-1;x<=w+1;x+=.14)P.push(x,y(x));P.push(w+1,-1);const p=PL(P);p._bb=[-1,-1,w+1,2];inkSil(p,1);fl(p,grad(0,0,0,1.8,[[0,'#1c0e20'],[1,'#3a1e36']]));g.save();g.clip(p);round(w,()=>{const R=mulb(8);for(let i=0;i<26;i++){const x=R()*w,Y=R()*1.1;stk(SO([x-.4,Y,x-.1,Y+.1*(R()-.3),x+.35,Y+.05]),.7,rgba('#120812',.6))}});g.restore();
    round(w,()=>{[[3.2,.62],[8.9,.9],[14.6,.5]].forEach(([x,l])=>{cord(SO([x,y(x)-.05,x+.02,y(x)+l*.5,x,y(x)+l]),.03,'#3c2430')})})});W.put(L);W.put(W.rim(L,.7,1,'#d4674e',.04),{a:.75,blur:.3})});
/* ---- close to us, dark: one sees only its edge ---- */
W.pic('ev_near',{w:22,h:2.6,u:50},()=>{const w=22,a=dune(w,71,.3,5),y=x=>.95+a(x);const L=W.layer(()=>{fl(shape(w,y,3),grad(0,.6,0,2.6,[[0,'#3a1c38'],[1,'#22102a']]))});W.put(L,{blur:1});crest(w,y,'#b0584e',.5,1.4)});
/* ---- what sits before the sun ---- */
W.pic('ev_bird',{w:11.6,h:5.9,u:80},()=>{const p=SP([1.12,5.6,.98,4.7,1.0,4.15,1.2,3.6,1.46,3.2,1.62,2.92,1.72,2.58,1.86,2.18,2.2,1.8,2.72,1.58,3.3,1.62,3.85,1.9,4.4,2.3,5.0,2.54,5.7,2.68,6.5,2.98,7.3,3.44,8.1,3.9,9.0,4.2,10.0,4.36,10.9,4.52,11.2,4.7,11.0,4.95,11.0,5.6],.95),c='#5a3a40';
  const hill=W.layer(()=>{cel(SP([1.86,2.38,1.6,2.42,1.3,2.62,1.08,2.82,1.2,2.9,1.45,2.94,1.72,3.0,1.95,2.94],.8),'#5e4040',{sd:.04,lw:1});stk(SO([1.17,2.83,1.42,2.78,1.66,2.8]),.6,'#3a2028');
    W.rock(p,c,7,{bb:[.9,1.5,11.4,5.6],stones:0,peb:.4,f:1.7,top:.03,bot:.1});g.save();g.clip(p);
    const R=mulb(5);for(let j=0;j<7;j++)for(let i=0;i<14;i++){const x=1.8+i*.58+(j%2)*.28+(R()-.5)*.22,y=3.15+j*.32+i*.035+(R()-.5)*.13;if(R()<.5)continue;const w=.15+R()*.09;stk(SO([x-w,y-.04,x-w*.4,y+.06,x+w*.5,y+.045,x+w,y-.06]),.5,'#3c232c')}
    stk(SO([2.95,2.9,2.62,3.38,2.7,3.98,3.3,4.4,4.4,4.62,5.8,4.66]),.7,'#33202a');stk(SO([3.0,2.92,3.8,2.8,4.7,3.06]),.55,'#3c232c');g.restore();
    [[3.0,1.6,4.2,2.16,.07,2],[4.5,2.34,5.9,2.73,.08,4],[7.0,3.28,8.6,4.05,.07,6]].forEach(([x0,y0,x1,y1,h,s])=>{const n=6,q=mulb(s),A=[],B=[];for(let i=0;i<=n;i++){const u=i/n,x=lerp(x0,x1,u),y=lerp(y0,y1,u)-.08*Math.sin(Math.PI*u);A.push(x,y);B.unshift([x,y+h*(.5+q()*.9)*Math.sin(Math.PI*clamp(u,.06,.94))])}fl(SP([...A,...B.flat()],.8),'#a07a78')})});
  const cage=W.layer(()=>tf(2.88,1.58,.5,()=>{const wr='#7a5644';const ring=new Path2D();ring.arc(0,-1.17,.085,0,TAU);cord(ring,.04,wr);
    [-.36,-.2,-.03,.15,.31].forEach((a,i)=>{if(i===3)return cord(SO([a,-.0,a*1.05,-.22,a*1.35,-.36]),.034,wr);cord(SO([a,0,a*1.12,-.45,a*.95,-.75,a*.3,-1.05]),.034,wr)});cord(SO([-.41,-.5,0,-.46,.36,-.5]),.036,wr);
    cel(RPB([-.46,-.07,.46,-.07,.44,.07,-.44,.07],.03,.02,3),'#7a5644',{sd:.03,lw:.9})},.1));
  W.wash_(cage,()=>'#7a4450');W.wash_(hill,(x,k)=>{const q=x.createLinearGradient(1.2*k,0,8*k,0);q.addColorStop(0,'#9c5650');q.addColorStop(.3,'#7c4650');q.addColorStop(1,'#643850');return q});
  W.tint(hill,'#b0503e',.2);W.put(hill);W.put(cage);W.put(W.rim(cage,-1,.1,'#ffb872',.03,{d:.01}),{a:.8});W.put(W.rim(hill,-1,.12,'#ffb872',.055),{blur:.35});W.put(W.rim(hill,-.7,-1,'#ff9a58',.032),{a:.55,blur:.3})});
/* ---- the things on the way. Each stands with its foot at y = H-.3, in the middle; lit from the right ---- */
const WD='#96704e',thing=(n,w,h,fn,o)=>W.pic(n,{w,h:h+.4,u:(o&&o.u)||156},()=>{const X=w/2,Y=h,L=W.layer(()=>fn(X,Y));
  W.lit(L,'#7a4a62',[[w+.9,Y-h*.45,Math.max(w,h)*1.25,'#ffae66',1.15]]);W.put(L);W.put(W.rim(L,1,-.22,'#ffc98a',.034,{d:.008}))});
// two posts, a floor of boards and a brace: what ore used to be loaded from. Its boards are at y = H-h
const deck=(w,h,seed,bare)=>(X,Y)=>{const a=X-w/2,b=X+w/2,R=mulb(seed);
  plank(a+.26,Y-.12,b-.34,Y-h+.2,.1,sh(WD,.16),{lw:.8});[a+.24,b-.24].forEach((x,i)=>{plank(x+(i?-.03:.04),Y+.05,x,Y-h+.1,.17,sh(WD,.03));[-.04,.045].forEach((q,k)=>stk(SO([x+q,Y-.1,x+q+.01,Y-h*.5,x+q*.6,Y-h+.24]),.5,sh(WD,.22)))});
  plank(a-.02,Y-h+.17,b+.02,Y-h+.15,.13,sh(WD,.1));[[a+.24,0],[b-.24,1]].forEach(([x])=>xLash(x,Y-h+.16,.15,.17));
  const n=Math.round(w/.34);for(let i=0;i<n;i++){const x0=a-.06+(w+.12)*i/n,x1=a-.06+(w+.12)*(i+1)/n,d=(R()-.5)*.018;cel(RPB([x0+.006,Y-h+.0+d,x1-.006,Y-h+.0-d,x1-.008,Y-h+.085,x0+.008,Y-h+.085],.01,.008,seed+i),mix(WD,'#a98560',R()*.5),{sd:.02,lw:.8})}
  if(!bare){for(let i=0;i<7;i++){const x=a+.1+R()*(w-.2),q=.1+R()*.2;fl(SP([x-q,Y-h+.012,x-q*.3,Y-h-.028,x+q*.5,Y-h-.022,x+q,Y-h+.012]),'#c9a08c')}}};
thing('ev_d1',2.9,1.6,deck(2.5,1.2,4));thing('ev_d2',2.2,2.7,deck(1.8,2.35,9));
const crate=(x,y,s,seed,a)=>tf(x,y,1,()=>{const c='#a47c50',R=mulb(seed);cel(RPB([-s/2,0,s/2,0,s/2,-s,-s/2,-s],.012,.01,seed),sh(c,.06),{sd:.05,lw:1});const n=4;for(let i=0;i<n;i++){const y0=-s+.03+(s-.06)*i/n,y1=-s+.03+(s-.06)*(i+1)/n;fl(RPB([-s/2+.03,y0+.006,s/2-.03,y0+.006,s/2-.03,y1-.006,-s/2+.03,y1-.006],.006,.006,seed+i),mix(c,'#b98f5e',R()));if(i)stk(SO([-s/2+.03,y0,0,y0+.006*(R()-.5),s/2-.03,y0]),.6,sh(c,.3))}
  [-1,1].forEach(d=>cel(RPB([d*(s/2-.07)-.055,-.01,d*(s/2-.07)+.055,-.01,d*(s/2-.07)+.055,-s+.01,d*(s/2-.07)-.055,-s+.01],.008,.006,seed+20+d),sh(c,.02),{sd:.02,lw:.75}));cel(RPB([-s/2+.12,-.1,-s/2+.22,-.03,s/2-.12,-s+.1,s/2-.22,-s+.03],.01,.006,seed+30),sh(c,.04),{sd:.02,lw:.75});
  [[-1,-.07],[1,-.07],[-1,-s+.07],[1,-s+.07]].forEach(([d,Y])=>fl(CIR(d*(s/2-.07),Y,.014),'#3c2a24'))},a||0);
thing('ev_c1',1.4,1.1,(X,Y)=>crate(X,Y,.78,3));
thing('ev_c2',2.3,1.9,(X,Y)=>{crate(X-.42,Y,.8,5);crate(X+.44,Y,.74,8,0);crate(X-.34,Y-.8,.7,11,-.04)});
// an ore cart, upright and empty: one stands on its rim as on a board
thing('ev_cart',2.1,1.3,(X,Y)=>tf(X,Y-.02,2.2,()=>oreCart(0)));
thing('ev_tip',2.5,1.5,(X,Y)=>{tf(X+.1,Y-.06,2.2,()=>oreCart(0),-.46);[[X-.86,Y-.02,.12,3],[X-1.06,Y+.02,.08,5],[X-.98,Y-.12,.08,9],[X-.66,Y+.03,.07,13]].forEach(([x,y,r,s])=>rockStone(x,y-r*.6,r,'#5a4a50',mulb(s),.85))});
// a pole of the bell line: its wire runs over the little roller at the top (x = the middle, y = H-3.45)
thing('ev_pole',1.5,3.9,(X,Y)=>{[[X-.16,Y+.02,.1,3],[X+.15,Y+.03,.075,5]].forEach(([x,y,r,k])=>rockStone(x,y-r*.5,r,'#8c7470',mulb(k),.85));plank(X-.02,Y+.06,X+.02,Y-3.5,.17,WD);[-.045,.04].forEach((a,i)=>stk(SO([X+a-.01,Y-.2,X+a,Y-1.6-i*.3,X+a+.01,Y-3.1]),.5,sh(WD,.24)));
  plank(X+.02,Y-2.95,X+.42,Y-3.36,.085,sh(WD,.06),{lw:.8});plank(X-.16,Y-3.42,X+.52,Y-3.45,.11,WD,{lw:.9});xLash(X+.01,Y-3.42,.12,.17);cel(CIR(X+.44,Y-3.56,.085),'#6e6068',{sd:.03,lw:.9});fl(CIR(X+.44,Y-3.56,.026),'#2b1d16')});
/* ---- the end of the hall: the seam itself, seen from the side. Lumps of coal as they break, large and small, black outside; the heat shows in the joints between them, and the nearer to the hollow at its foot the wider and whiter these are. That hollow is the one bright spot: all light of the place comes out of it, to the left ---- */
const MX=2.9,MY=9.55;// (the middle of the hollow in the picture; the ground is at y = 10.4)
[['ev_fire',1],['ev_firx',0]].forEach(([name,hot])=>W.pic(name,{w:9.6,h:11.2,u:78},()=>{const Y=10.4,R=mulb(77);
  const edge=[2.5,Y+.2,2.35,9.9,2.05,9.3,2.2,8.75,1.75,8.1,1.95,7.3,2.55,6.6,2.3,5.7,2.9,4.9,2.75,4.0,3.5,3.2,3.4,2.3,4.3,1.6,4.6,.7,5.6,-.4,11,-.4,11,Y+.3],p=PL(W.rough(edge,.09,14,2.2));p._bb=[1.5,-.5,11,Y+.3];
  const h0=(x,y)=>clamp(1.12-Math.hypot((x-MX-.5)*.8,(y-MY)*.62)/4.6,0,1),ht=(x,y)=>h0(x,y)*(hot?1:.3);
  const L=W.layer(()=>{const q=g.createRadialGradient(MX+.3,MY,.2,MX+1,MY-1.2,8.4);(hot?[[0,'!#fff6dc'],[.12,'!#ffe3a4'],[.3,'!#ffb052'],[.52,'!#f0752e'],[.78,'!#a8392c'],[1,'!#4c1c2c']]:[[0,'!#e0743a'],[.14,'!#b84a30'],[.34,'!#84302c'],[.6,'!#4e1e2a'],[1,'!#341422']]).forEach(a=>q.addColorStop(...a));fl(p,q)});W.put(L);
  // the lumps: a net of joints over the whole face, finer near the heat
  const P=[];for(let t=0;t<5200&&P.length<260;t++){const x=1.2+R()*9.2,y=-.6+R()*11.4,d=lerp(1.25,.56,h0(x,y))*(.42+1.0*R()**1.3);if(P.every(([a,b,e])=>Math.hypot(a-x,(b-y)*1.3)>(d+e)*.5))P.push([x,y,d])}
  // (each joint has a width of its own: some gape, some are only a hair, so it is broken coal and no net)
  const jw=(i,j)=>{const a=Math.min(i,j),b=Math.max(i,j),v=mulb(a*977+b*31)();return v<.3?.006:v<.62?.03+.05*v:.05+.16*(v-.5)}
  const cell=i=>{const [x,y]=P[i];let C=[[x-2,y-2],[x+2,y-2],[x+2,y+2],[x-2,y+2]];P.forEach(([a,b],j)=>{if(j===i||Math.hypot(a-x,b-y)>3.2)return;const mx=(a+x)/2,my=(b+y)/2,nx=a-x,ny=(b-y)*1.35,nl=Math.hypot(nx,ny),gw=jw(i,j)*lerp(.35,1.25,h0(mx,my)),f=([u,v])=>((u-mx)*nx+(v-my)*ny)/nl+gw,o=[];for(let k=0;k<C.length;k++){const u=C[k],v=C[(k+1)%C.length],fu=f(u),fv=f(v);if(fu<=0)o.push(u);if(fu*fv<0){const t=fu/(fu-fv);o.push([lerp(u[0],v[0],t),lerp(u[1],v[1],t)])}}C=o});return C};
  const B=W.layer(()=>{g.save();g.clip(p);P.forEach(([x,y],i)=>{const C=cell(i);if(C.length<3)return;const h=ht(x,y);if(Math.hypot(x-MX,(y-MY)*1.1)<.62)return;
    const cx=C.reduce((a,c)=>a+c[0],0)/C.length,cy=C.reduce((a,c)=>a+c[1],0)/C.length,r=C.reduce((a,c)=>a+Math.hypot(c[0]-cx,c[1]-cy),0)/C.length,Q=[];C.forEach(([a,b],k)=>{const [c,d]=C[(k+1)%C.length];Q.push(a,b);/* (a bite out of the longer edges) */const l=Math.hypot(c-a,d-b);if(l>.45){const t=.3+.4*R(),e=.05*l*(.3+R());Q.push(lerp(a,c,t)+(cx-a)/r*e,lerp(b,d,t)+(cy-b)/r*e)}});const q=PL(Q);
    fl(q,mix(mix('#2a1422','#52222a',h),'#44233a',R()*.7));g.save();g.clip(q);
    // broken faces: one that looks at the heat, one turned away from it
    const a=Math.atan2(MY-cy,MX-cx)+(R()-.5)*1.1,ux=Math.cos(a),uy=Math.sin(a),m=r*(.05+.3*R());fl(PL([cx+ux*m-uy*3,cy+uy*m+ux*3,cx+ux*m+uy*3,cy+uy*m-ux*3,cx+ux*4+uy*3,cy+uy*4-ux*3,cx+ux*4-uy*3,cy+uy*4+ux*3]),rgba(mix('#7a3340','#e0703c',h),.3+.32*h));
    const b=a+1.5+R()*1.6;fl(PL([cx+Math.cos(b)*r*.3-Math.sin(b)*3,cy+Math.sin(b)*r*.3+Math.cos(b)*3,cx+Math.cos(b)*r*.3+Math.sin(b)*3,cy+Math.sin(b)*r*.3-Math.cos(b)*3,cx+Math.cos(b)*4,cy+Math.sin(b)*4]),rgba('#140810',.35));
    stk(q,1.6+2.2*h,rgba('#ffa04a',.1+.62*h));g.restore();stk(q,.8,rgba(h>.55?'#7a2c20':OUT,h>.55?.5:.9))});
    // the hollow itself
    const q=g.createRadialGradient(MX-.25,MY+.05,.05,MX,MY,1.25);(hot?[[0,'!#fffbee'],[.4,'!#fff0c4'],[.72,rgba('!#ffcf74',.9)],[1,rgba('!#ffa23e',0)]]:[[0,'!#5a2026'],[.45,'!#3a1420'],[.8,rgba('!#2a0e1a',.9)],[1,rgba('!#2a0e1a',0)]]).forEach(a=>q.addColorStop(...a));g.fillStyle=q;g.fillRect(MX-1.4,MY-1.3,2.8,2.3);
    g.restore()});W.put(B);
  const C=W.layer(()=>{g.save();g.clip(p);let q=grad(0,-.4,0,6.2,[[0,rgba('#1e0c1e',.93)],[.5,rgba('#2a1024',.5)],[1,rgba('#2a1024',0)]]);g.fillStyle=q;g.fillRect(0,-.5,11,7);q=grad(5.2,0,10,0,[[0,rgba('#2a1024',0)],[1,rgba('#2a1024',.5)]]);g.fillStyle=q;g.fillRect(5,-.5,6,11.7);g.restore();inkSil(p,1)});W.put(C);
  // broken coal at its foot, and embers in it
  const lump=(x,y,r,k)=>{const q=mulb(k),n=6+Math.floor(q()*3),A=[];for(let i=0;i<n;i++){const a=i/n*T+q()*.5,l=r*(.78+.4*q());A.push(x+Math.cos(a)*l*1.15,y+Math.sin(a)*l*.85)}const o=PL(A);inkSil(o,1);fl(o,mix('#3a1e2e','#54262c',q()));g.save();g.clip(o);const a=Math.PI*(x<MX?-.1:1.1)+q()*.5;fl(PL([x+Math.cos(a)*r*.15-Math.sin(a)*3,y+Math.sin(a)*r*.15+Math.cos(a)*3,x+Math.cos(a)*r*.15+Math.sin(a)*3,y+Math.sin(a)*r*.15-Math.cos(a)*3,x+Math.cos(a)*4+Math.sin(a)*3,y+Math.sin(a)*4-Math.cos(a)*3,x+Math.cos(a)*4-Math.sin(a)*3,y+Math.sin(a)*4+Math.cos(a)*3]),rgba('#c8623a',.5));g.restore()};
  const F=W.layer(()=>{const q=mulb(19);// the pieces that have come down
    for(let i=0;i<9;i++){const x=4.2+i*.72+(q()-.5)*.3,r=.2+q()*.26;lump(x,Y-.12-r*.3-q()*.2,r,i+60)}
    for(let i=0;i<14;i++){const x=3.5+q()*6.4,r=.06+q()*.14;lump(x,Y-.02-q()*.08,r,i+90)}[[1.62,.1,1],[1.98,.14,2],[2.24,.08,3],[1.3,.06,4]].forEach(([x,r,k])=>lump(x,Y+.12-r*.5,r,k+40))});W.put(F);W.put(W.rim(F,-.9,-.5,hot?'#ffae5e':'#b8553c',.03),{a:hot?.8:.5});
  const H=W.layer(()=>{const q=mulb(31);for(let i=0;i<13;i++)fl(CIR(2.1+q()*7,Y+.04-q()*.12,.02+q()*.035),q()<.5?'!#ffd27a':'!#ff8c3a')});W.put(H,{blur:.4});
  if(hot)W.glow(MX-.2,MY,2.6,'!#ffd08a',.5)}));
// the stump of the last lamp post, on which she sits (the middle, its top at y = H-1.0)
thing('ev_stump',1.2,1.5,(X,Y)=>{[[X-.2,Y+.02,.12,3],[X+.2,Y+.03,.09,5],[X+.02,Y+.05,.07,8]].forEach(([x,y,r,k])=>rockStone(x,y-r*.5,r,'#8c7470',mulb(k),.85));
  const p=PL([X-.12,Y+.05,X-.115,Y-.5,X-.1,Y-.98,X-.045,Y-1.1,X-.02,Y-1.0,X+.03,Y-1.02,X+.06,Y-1.16,X+.1,Y-1.0,X+.11,Y-.5,X+.13,Y+.05]);cel(p,sh(WD,.05),{sd:.05,lw:1});[-.05,.035].forEach((a,i)=>stk(SO([X+a,Y-.06,X+a+.012,Y-.5-i*.1,X+a*.8,Y-.92]),.5,sh(WD,.24)));xLash(X,Y-.34,.1,.24)});
// the hole he comes out of, at the dark end
W.pic('ev_gate',{w:4.6,h:6.6,u:96},()=>{const Y=6.2,c='#5c4450';const L=W.layer(()=>{const p=PL(W.rough([-1,-1,3.5,-1,3.3,.9,3.55,2,2.95,2.9,2.7,3.2,2.35,3.6,2.2,4.3,2.25,5.2,2.1,5.8,2.3,Y-.05,2.2,Y+.02,-1,Y+.06],.09,5,1.5));p._bb=[-1,-1,4,7];W.rock(p,c,9,{f:1.2,stones:.1,peb:.6});
    plank(1.62,Y+.05,1.55,3.5,.26,WD);plank(-.4,3.62,2.5,3.44,.26,WD);xLash(1.56,3.52,.27,.27);plank(1.6,4.25,2.1,3.6,.12,sh(WD,.06))});
  const H=W.layer(()=>{fl(PL([-1,3.72,1.48,3.68,1.5,Y-.02,-1,Y]),grad(1.5,0,-.6,0,[[0,'#2a1526'],[.5,'#170b16'],[1,'#0e070e']]));const R=mulb(4);for(let i=0;i<9;i++){const x=-.2+R()*1.5,y=4+R()*1.9;stk(SO([x-.3,y,x,y+.05*(R()-.4),x+.3,y+.02]),.8,rgba('#4a2638',.5))}});
  const D=W.layer(()=>{const q=(x,w,h,c)=>fl(SP([x-w,Y+.09,x-w*.6,Y-h*.4,x-w*.05,Y-h,x+w*.5,Y-h*.6,x+w,Y+.07,x+w*.3,Y+.12,x-w*.5,Y+.13]),c);q(.5,1.7,.1,'#b0644e');q(2.25,.62,.2,'#c87050');q(1.55,.4,.12,'#b9664e');stk(SO([1.75,Y-.02,2.2,Y-.2,2.55,Y-.12,2.85,Y+.06]),1,'#ffd6a4')});
  W.lit(L,'#4a2c48',[[5.4,4.6,4.2,'#ff9a5c',1]]);W.put(H);W.put(L);W.put(W.rim(L,1,.15,'#ffb06a',.05),{a:.9,blur:.3});W.put(D)});
/* ---- the way down into the hall: the old passage from the end of floor 10 (v2/way.js). x is counted as in the hall (0 is its beginning), y from the hall's ground up; gh is the path, cz the roof over it ----
   ev_way the passage with the rock round it, as one sees it when its front is cut away; ev_wayc the solid rock that hides it until the wall has come down */
const WA=11.8,WB=8.2,gh=x=>{const u=Math.min(1,Math.max(0,(x+10.1)/9.6));return 2.6*(1-(.5*u+.5*u*u*(3-2*u)))},cz=x=>gh(x)+(x<-9.6?2.2:2.2+.42*Math.min(1,(x+9.6)/5))+.07*Math.sin(x*2.3)+.05*Math.sin(x*5.1+1);
const line=(f,a,b,st)=>{const P=[];for(let x=a;a<b?x<=b+1e-6:x>=b-1e-6;x+=a<b?st:-st)P.push(x+WA,WB-f(x));return P};
const MOUTH=[3.5,7.1,3.3,5.2,3.55,4.1,2.95,3.2,2.7,2.9,2.35,2.5];// (the hall's side of the rock: the very outline of ev_gate)
// takes a layer away softly between two places (from a, where all of it is there, to b, where nothing is left)
const fade=(L,a,b)=>{const x=L.getContext('2d'),k=W.view.u*W.D;x.setTransform(k,0,0,k,0,0);x.globalCompositeOperation='destination-out';const q=x.createLinearGradient(a+WA,0,b+WA,0);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'#000');x.fillStyle=q;x.fillRect(Math.min(a,b>a?a:-WA-1)+WA,-1,b>a?30:a+WA+1,14);x.globalCompositeOperation='source-over'};
W.pic('ev_way',{w:15.4,h:12.4,u:96},()=>{const H=12.4,mx=MOUTH.map((v,i)=>i%2?WB-v:v-.55+WA);
  // inside: the back wall, with the light of the hall coming up it
  const I=W.layer(()=>{const p=PL([...line(x=>cz(x)+.25,-10.58,1.5,.3),1.62+WA,WB-2.4,1.5+WA,WB-1.9,1.66+WA,WB-1.3,1.56+WA,WB-.7,1.7+WA,WB+.2,...line(x=>gh(x)-.2,1.5,-10.58,.3)]);p._bb=[.4,2,13.9,8.6];W.rock(p,'#e2b494',23,{noink:1,stones:.16,f:1.5,st:1.2});
    g.save();g.clip(p);const R=mulb(91);// (layers that run down with the path)
    for(let k=0;k<5;k++){const o=.35+k*.42,q=new Path2D();for(let x=-11.2;x<=2;x+=.25)q.lineTo(x+WA,WB-gh(x)-o-.05*Math.sin(x*3+k*2));stk(q,.7,rgba('#4a2638',.4))}g.restore()});
  W.lit(I,'#7a3f58',[[14.4,7.3,5.5,'#ffd894',1],[12.5,6.9,8,'#ffb474',.95],[8,5.4,7,'#ffae84',.9],[2.5,4.4,6,'#f0a084',.8]]);W.put(I);W.put(W.rim(I,1,.1,'#ffe0b0',.05),{a:.9,blur:.3});
  // what holds the roof: three old frames. The first one has given way under the stones
  const F=W.layer(()=>{const post=(x,l,t)=>plank(x+WA,WB-gh(x)+.04,x+l+WA,WB-cz(x)+.12,t,WD),beam=(a,b,c)=>plank(a+WA,WB-cz(a)+.14,b+WA,WB-cz(b)+.16,.22,sh(WD,.04));
    [[-5.35,-3.95],[-1.75,-.35]].forEach(([a,b],i)=>{post(a,.02,.2);post(b,-.02,.2);beam(a-.26,b+.26);xLash(a+.02+WA,WB-cz(a)+.15,.22,.2);xLash(b-.02+WA,WB-cz(b)+.15,.22,.2)});
    // (a broken beam leans against the back wall)
    plank(-8.35+WA,WB-gh(-8.35)+.03,-7.55+WA,WB-gh(-7.55)-1.72,.2,sh(WD,.05));plank(-8.75+WA,WB-gh(-8.75)+.05,-7.9+WA,WB-gh(-7.9)-.1,.19,sh(WD,.1))});
  W.tint(F,'#7a3c48',.35);W.lit(F,'#6a3850',[[14.2,7.3,8,'#ffb46a',1],[7.5,5.2,6,'#e8785e',.6]]);W.put(F);W.put(W.rim(F,1,-.1,'#ffc98a',.04),{a:.85});
  // the path, in front of it: the same ground as in the hall, and up here the same as in the mine
  const G=W.layer(()=>{const p=PL([...line(x=>gh(x)+.012*Math.sin(x*7)+.01*Math.sin(x*3.1),-11.6,1.75,.14),1.95+WA,WB+.12,2.0+WA,H+1,.2,H+1]);p._bb=[0,5,14,H];
    g.save();g.clip(p);for(let x=-11.8;x<2.2;x+=.12){const Y=WB-gh(x),q=grad(0,Y,0,Y+5.2,[[0,'#d98a58'],[.07,'#c87050'],[.2,'#a95650'],[.45,'#7f4154'],[1,'#46284a']]);g.fillStyle=q;g.fillRect(x+WA-.01,Y-.1,.15,7)}
    const R=mulb(36);for(let i=0;i<74;i++){const v=R()**1.4,x=-11.6+R()*13.4,Y=WB-gh(x)+.12+v*4.2,z=.3+v*.9,W_=z*(.35+R()*.6),h=z*(.04+R()*.05),a=-.27*(1-Math.min(1,v*1.4))*(x>-10&&x<-.6?1:0);tf(x+WA,Y,1,()=>{fl(SP([-W_,h*.3,-W_*.55,-h*.5,-W_*.05,-h*.8,W_*.5,-h*.65,W_,h*.1,W_*.4,h*.6,-W_*.4,h*.8]),rgba(R()<.5?'#ffcf9c':'#f2a884',(.07+.08*R())*(1-v*.5)))},-a)}
    g.restore()});
  W.lit(G,'#54325c',[[14,8.2,7,'#fff0dc',1],[13,10.4,5.5,'#ffe0c8',.9],[10.5,7.4,7,'#ffd2b4',.85],[6,6,6,'#ffd0c0',.85],[1.5,5.6,4.5,'#d4b8d6',.85]]);fade(G,.35,1.9);fade(G,-9.6,-11.6);W.put(G);
  {const q=new Path2D();for(let x=-11.4;x<=1.2;x+=.14)q.lineTo(x+WA,WB-gh(x)-.012*Math.sin(x*7)-.01*Math.sin(x*3.1));stk(q,1.5,grad(1,0,14,0,[[0,'rgba(120,70,90,0)'],[.15,'rgba(160,90,100,.6)'],[.45,'rgba(255,170,120,.8)'],[1,'#ffe0b0']]))}
  // the track goes on down it, until the ash of fifty years lies over it
  const T_=W.layer(()=>{const R=mulb(52);g.save();g.beginPath();g.rect(0,0,WA-.1,H);g.clip();for(let x=-11.5;x<-.3;x+=.5){const a=Math.atan2(gh(x+.1)-gh(x-.1),.2);tf(x+WA,WB-gh(x),1,()=>{const j=(R()-.5)*.03;cel(RPB([-.1,.36+j,.1,.36+j,.13,.8+j,-.13,.8+j],.025,.006,(x*31|0)&15),['#8a5a34','#7f5230','#93633b'][R()*3|0],{sd:.03,dx:1,dy:.4,lw:.8})},-a)}
    [[.475,.07],[.675,.084]].forEach(([y,h])=>{const q=new Path2D();for(let x=-11.7;x<=.1;x+=.1)q.lineTo(x+WA,WB-gh(x)+y);g.lineCap='butt';g.lineJoin='round';for(const [w,c,o] of [[h+.035,OUT,0],[h,'#8b8884',0],[h*.38,'#c9c0b0',-h*.26]]){g.save();g.translate(0,o);g.strokeStyle=c;g.lineWidth=w;g.stroke(q);g.restore()}});g.restore()});
  W.lit(T_,'#6a4260',[[14.3,8.4,8.5,'#ffd8a4',1],[8,7,7,'#ffba94',.85],[2,5.4,5,'#e8a898',.75]]);fade(T_,-2.2,-.35);fade(T_,-10.6,-11.3);W.put(T_);
  {const A_=W.layer(()=>{[[-1.55,.42,.5,.05],[-1.0,.66,.62,.07],[-.5,.5,.55,.07]].forEach(([x,y,w,h])=>fl(SP([x+WA-w,WB-gh(x-w)+y+h,x+WA-w*.5,WB-gh(x-w*.5)+y-h*.3,x+WA,WB-gh(x)+y-h*.8,x+WA+w*.5,WB-gh(x+w*.5)+y-h*.5,x+WA+w,WB-gh(x+w)+y+h*.9,x+WA,WB-gh(x)+y+h*1.5]),'#cf7a55'))});W.put(A_,{blur:.4});W.put(W.rim(A_,.2,-1,'#ffcf9c',.02),{a:.45})}
  // the rock over it and behind it, cut open
  const K_=W.layer(()=>{const a=[...line(cz,1.5,-10.5,.28)],p=PL(W.rough([...mx,1.72+WA,WB-2.62,...a,.98,WB-4.95,.72,WB-5.5,.4,WB-5.9,.4,-1,15.0,-1],.06,15,1.2));p._bb=[0,-1,15.4,6];W.rock(p,'#5c4450',29,{f:1.3,stones:.12,peb:.5})});
  W.lit(K_,'#3c2340',[[15.6,6.4,4.6,'#ff9a5c',1],[11,5.4,3.4,'#d9605a',.5]]);/* (up in the roof it goes over into the rock of floor 10 without an edge; only its face, over the stones, is seen) */const RM=W.rim(K_,.35,1,'#ffb06a',.045);for(const [L,a,b] of [[K_,3.1,.1],[RM,3.4,1.0]]){const x=L.getContext('2d'),k=W.view.u*W.D;x.setTransform(k,0,0,k,0,0);x.globalCompositeOperation='destination-out';const q=x.createLinearGradient(a,0,b,0);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'#000');x.fillStyle=q;x.fillRect(-1,-1,a+1,L===RM?14:WB-5.74+1);x.globalCompositeOperation='source-over'}W.put(K_);W.put(RM,{a:.8,blur:.3});
  // (the frame of the mouth: the same one as on the hall's side)
  {const M_=W.layer(()=>{const Y=WB+.1;plank(1.07+WA,Y+.05,1.0+WA,Y-2.7,.26,WD);plank(-.1+WA,Y-2.58,1.95+WA,Y-2.76,.26,WD);xLash(1.01+WA,Y-2.68,.27,.27)});W.lit(M_,'#5a2c48',[[15.2,6.4,4.2,'#ffb46a',1]]);W.put(M_);W.put(W.rim(M_,1,-.1,'#ffd6a4',.05),{a:.9})}});
W.pic('ev_wayc',{w:15.4,h:12.4,u:60},()=>{const p=PL(W.rough([...line(x=>x<-9?cz(x)+.3:5.3,-9.35,2.2,.5),2.2+WA,13.4,-9.95+WA,13.4,-9.85+WA,11,-9.75+WA,WB-gh(-9.7)+1.1,-9.45+WA,WB-gh(-9.5)+.45,-9.22+WA,WB-gh(-9.4)-.3,-9.38+WA,WB-gh(-9.4)-1.1,-9.24+WA,WB-gh(-9.4)-1.7],.07,19,1.1));p._bb=[2,2,14.2,11.6];const L=W.layer(()=>W.rock(p,'#5c4450',29,{f:1.3,stones:.12,peb:.5}));W.lit(L,'#3c2340',[[2,5,1,'#3c2340',0]]);W.put(L)});
})();1
