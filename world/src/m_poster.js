// the poster: the valley on top, and under every house the place it does not know about. 33.3 x 46.5 units
(()=>{const W=window.W1;
W.H=W.H||{};const FL=(pts)=>pts;// a hole is a list of corners; rough() breaks its edges, the floors stay level because their corners lie on one height and carry a mark
// rough outline: every edge that is not level is broken into short crooked bits; a level edge (a floor) stays as it is
W.cave=(P,seed,am)=>{const R=mulb(seed),o=[];for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];o.push(a[0],a[1]);const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy);if(Math.abs(dy)<.012&&a[2]!==0){continue}const n=Math.max(1,Math.round(L/.55));for(let k=1;k<n;k++){const u=k/n,q=(R()-.5)*2*(am===undefined?.09:am);o.push(a[0]+dx*u-dy/L*q,a[1]+dy*u+dx/L*q)}}
  const p=RPB(o,.09,.012,seed);p._bb=bbOf(o);p._pts=o;return p};
// every place is a hole of its own; together they are one, because all of them turn the same way round
W.turn=P=>{let a=0;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];a+=p[0]*q[1]-q[0]*p[1]}return a<0?P.slice().reverse():P};
W.HOLES={
  nest:[[.72,13.2],[.6,12.2],[.55,11],[.72,9.9],[1.2,9.1],[2.2,8.8],[3.3,8.75],[4.2,9.0],[4.8,9.7],[5.02,10.6],[5.05,11.7],[5.05,13.2]],
  pass:[[4.8,11.6],[5.5,11.62],[6.15,12.0],[6.7,12.9],[6.95,13.8],[7.5,13.84],[7.7,16.3],[6.78,16.3],[6.75,15.25],[6.08,15.25],[6.05,14.2],[5.33,14.2],[5.3,13.2],[4.8,13.2]],
  hall:[[7.3,16.3],[7.35,13.84],[8.95,13.82],[9.2,14.0],[11.2,13.98],[12.3,13.96],[12.95,13.7],[14.2,13.5],[15.55,13.45],[17,13.62],[18.6,13.42],[20.2,13.7],[21.5,14.2],[22.25,15.2],[22.42,16.6],[22.5,18.95],[22.3,19.8],[22.45,21],[22.2,22.6],[22.4,24.4],[22.15,25.8],[22.2,26.96],[12.6,26.96],[12.62,25.8],[12.45,24.7],[12.5,22.6],[12.36,20.6],[12.5,18.8],[12.95,17.6],[13.5,16.85],[13.62,16.3]],
  glow:[[10.62,13.0],[10.5,12],[10.42,10.6],[10.62,9.4],[11.1,8.6],[11.9,8.25],[12.9,8.3],[13.5,8.6],[13.85,9.2],[14.08,10.4],[14.02,11.7],[13.86,12.7],[13.95,13.8],[12.95,13.95],[12.98,13.0]],
  well:[[14.55,13.8],[14.6,12],[14.58,9],[14.6,5.3],[15.5,5.3],[15.52,9],[15.5,12],[15.55,13.8]],
  bakery:[[1.0,23.95],[.92,22.4],[1.0,20.8],[1.3,19.6],[2.2,18.9],[3.6,18.75],[5.4,18.7],[6.6,18.95],[7.2,19.8],[7.32,21.2],[7.5,22.2],[8.9,22.3],[10.4,22.15],[11.6,22.3],[12.8,22.5],[12.8,24.1],[12.75,23.95]],
  museum:[[22.2,18.8],[22.25,16.8],[22.7,16.72],[23.14,16.68],[23.08,15.3],[23.36,14.3],[24.4,13.78],[26.2,13.62],[27.8,13.7],[29.1,14.0],[29.6,14.8],[29.66,16.4],[29.6,17.8],[29.62,18.8]],
  bed:[[23.62,37.7],[23.5,36.2],[23.62,34],[23.5,32],[23.75,30.3],[24.4,29.1],[25.4,28.75],[27,28.62],[29,28.66],[31,28.8],[32.4,29.4],[33.0,30.6],[33.1,32.6],[33.0,35],[33.06,36.6],[33.05,37.7]],
  queue:(()=>{const Q=k=>[12.5+k*1.25,30.35+k*1.05],st=[];for(let k=6;k>=0;k--){const [x]=Q(k+1),[,y2]=Q(k+1),[,y]=Q(k);st.push([x,y2],[x,y])}
    return [[12.62,26.8],[13.78,26.8],[13.76,27.5],[14.4,28.0],[15.4,28.5],[16.4,29.1],[17.5,29.9],[18.7,30.9],[19.9,31.9],[21.0,32.9],[22.0,33.8],[22.75,34.6],[22.98,35.8],[23.0,37.7],...st,[12.5,30.35],[12.46,29.4],[12.58,28.2]]})()};
// a round way: a smooth middle line with a width, its walls a little uneven
W.way=(L,w,seed)=>{const R=mulb(seed),S=[],m=L.length/2,V=i=>{const k=clamp(i,0,m-1);return [L[k*2],L[k*2+1]]};for(let i=0;i<m-1;i++)for(let k=0;k<6;k++){const u=k/6,a=V(i-1),b=V(i),c=V(i+1),d=V(i+2),q=j=>.5*(2*b[j]+(c[j]-a[j])*u+(2*a[j]-5*b[j]+4*c[j]-d[j])*u*u+(3*b[j]-a[j]-3*c[j]+d[j])*u*u*u);S.push([q(0),q(1)])}S.push(V(m-1));const n=S.length,A=[],B=[];for(let i=0;i<n;i+=2){const a=S[Math.max(0,i-1)],b=S[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,h=w/2*(1+(R()-.5)*.22);A.push([S[i][0]-dy/l*h,S[i][1]+dx/l*h]);B.unshift([S[i][0]+dy/l*h,S[i][1]-dx/l*h])}const P=W.turn([...A,...B]),f=P.flat(),p=PL(f,1);p.closePath();p._bb=bbOf(f);return p};
W.WAYS={slide:[[28.95,18.5,28.98,19.6,28.5,20.6,27.2,21.4,26.2,22.2,25.95,23.2,26.4,24.2,27.15,24.9,27.4,25.7,26.95,26.5,25.9,27.2,25.2,27.9,25.05,29.2],.66],
  mole:[[28.22,5.2,28.12,6.4,28.45,7.6,28.55,8.8,28.1,9.9,27.68,11.0,27.75,12.0,28.05,12.9,28.08,14.0],.62],
  tree:[[13.5,5.2,13.38,6.1,13.1,6.8,13.12,7.6,13.2,8.75],.6],
  rats:[[4.76,12.9,4.7,14.2,4.8,15.6,4.72,17.0,4.78,19.0],.62]};
W.union=()=>{const u=new Path2D(),L={};let i=0;for(const k in W.HOLES){const p=W.cave(W.turn(W.HOLES[k]),7+i*13);L[k]=p;u.addPath(p);i++}for(const k in W.WAYS){const p=W.way(...W.WAYS[k],i*7);L[k]=p;u.addPath(p);i++}u._bb=[0,5,33.3,38];return [u,L]};
W.pic('poster',{w:33.3,h:46.5,u:50,olw:.89},()=>{const IM=W.img,H=46.5,WW=33.3;
  /* ---- the earth: the valley's own soil goes on downwards, browner, then bluer ---- */
  const E=[[5.2,'#583b2d'],[7.9,'#50382f'],[10.6,'#493538'],[14.2,'#42323d'],[18.4,'#3a2f42'],[22.8,'#322c46'],[27.4,'#2b2b48'],[32.2,'#252a47'],[37,'#1f2743'],[41,'#19233c']];
  fl(rectP(0,0,WW,H),'#583b2d');E.forEach(([y,c],i)=>{if(!i)return;const w=earthWave(0,WW,1.3,y,40+i*17,.34,0,.6);fl(waveBand(w,H+1),c);if(i<9){const w2=earthWave(0,WW,1.9,y+1.5,90+i*13,.5,.1,.8),w3=earthWave(0,WW,1.7,y+2.3,190+i*13,.5,.1,.8);fl(waveBand(w2,w3),rgba(i%2?'#000':'#fff',i%2?.05:.022))}});
  {const R=mulb(2024);const L=W.layer(()=>{for(let i=0;i<900;i++){const x=R()*WW,y=5.6+R()*37,l=.5+R()*2.2,a=(R()-.5)*.16;stk(SO([x-l,y+a,x-l*.3,y-a*.6+(R()-.5)*.08,x+l*.4,y+a*.4,x+l,y-a]),1.5+R()*6,rgba(R()<.5?'#000':'#fff',.02+R()*.035))}});W.put(L,{blur:.8})}
  // the valley's own soil lies on it and goes over into it
  {const c=document.createElement('canvas');c.width=3330;c.height=694;const q=c.getContext('2d');q.drawImage(IM.m_top,0,0);q.globalCompositeOperation='destination-in';const e=q.createLinearGradient(0,600,0,694);e.addColorStop(0,'rgba(0,0,0,1)');e.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=e;q.fillRect(0,0,3330,694);g.drawImage(c,0,0,33.3,6.94)}
  const [HO,HL]=W.union();
  // the river
  const RV=(()=>{const R=mulb(77),a=[-1,43.2];for(let x=-.2;x<=34.4;x+=.62)a.push(x,41.9-1.0*Math.exp(-(((x-16)/9)**2))+(R()-.5)*.34);a.push(34.5,43.2,34.5,47.5,-1,47.5);const p=RPB(a,.1,.012,9);p._bb=bbOf(a);p._pts=a;return p})();
  /* ---- the old floors: a quiet tower of small lights beside the lift ---- */
  const SX=8.19,ROOMS=[[8.75,17.5,2.7],[8.75,19.6,1.9],[6.4,17.0,1.2],[8.75,25.1,3.0],[8.75,27.3,2.0],[5.6,25.6,1.95],[8.75,29.3,2.9],[8.75,31.2,1.7],[8.75,33.4,2.6],[5.3,34.6,2.25],[8.75,35.7,2.1],[8.75,37.9,2.9],[5.9,37.2,1.65]],HH=[1.12,.95,1.05,1.2,1.0,1.1,1.05,.95,1.22,1.1,1.0,1.15,1.0],roomP=ROOMS.map(([x,y,w],i)=>{const lf=x<8,h=HH[i],a=lf?[[x,y+1.12],[x-.03,y+.5],[x+.15,y+1.12-h],[x+w*.5,y+1.06-h],[x+w-.05,y+1.12-h],[7.9,y+1.2-h],[7.9,y+1.12]]:[[8.48,y+1.12],[8.48,y+1.2-h],[x+.05,y+1.14-h],[x+w*.45,y+1.06-h],[x+w-.15,y+1.16-h],[x+w+.03,y+.5],[x+w,y+1.12]];return W.cave(W.turn(a),60+i,.05)});
  const SH=[RPB([SX-.42,5.2,SX+.42,5.2,SX+.42,14.1,SX-.42,14.1],.02,.012,3),RPB([SX-.42,16.2,SX+.42,16.2,SX+.42,42.3,SX-.42,42.3],.02,.012,5)];
  const BON=W.cave([[.9,33.6],[.7,32.2],[.85,30.6],[1.5,29.2],[2.8,28.2],[4.4,27.9],[5.9,28.4],[6.9,29.6],[7.15,31.2],[7.05,32.6],[7.1,33.6]],33,.12);
  /* ---- what lies in the earth ---- */
  const holes=[HO,RV,BON,...SH,...roomP],hit=(x,y,r)=>{const t=[[0,0],[r,0],[-r,0],[0,r],[0,-r],[r*.7,r*.7],[-r*.7,r*.7],[r*.7,-r*.7],[-r*.7,-r*.7]];g.save();g.setTransform(1,0,0,1,0,0);const h=t.some(([a,b])=>holes.some(p=>g.isPointInPath(p,x+a,y+b)));g.restore();return h};
  const deep=y=>clamp((y-6)/34,0,1),EC=y=>{let c=E[0][1];for(let i=1;i<E.length;i++)if(y>E[i][0])c=E[i][1];return c};
  {const R=mulb(314),L=[],ok=(x,y,r)=>!(x<.1||x>WW-.1||y>41.2)&&!hit(x,y,r+.16)&&!L.some(q=>Math.hypot(q[0]-x,(q[1]-y)*1.25)<q[2]+r+.05)&&!(Math.abs(x-1.53)<1.35+r&&y<10.2)&&!(Math.abs(x-5.75)<.42+r&&y<19)&&!(Math.abs(x-30.4)<.14+r);
    const st=(x,y,r,t)=>{const c=mix(mix('#7d6a5e','#94826f',R()),EC(y),.4+.3*deep(y)),v=[],m=r>.2?8:6+(R()*2|0),fl2=.62+R()*.2,ro=(R()-.5)*.5;for(let i=0;i<m;i++){const a=i/m*TAU+(R()-.5)*.45,q=.84+R()*.26,u=Math.cos(a)*q*1.2*r,w=Math.sin(a)*q*fl2*r*1.15;v.push(x+u*Math.cos(ro)-w*Math.sin(ro),y+u*Math.sin(ro)+w*Math.cos(ro))}
      const p=RPB(v,r*.32,.006,t);cel(p,c,{sd:r*.24,lw:r<.1?.6:r<.2?.75:.9});if(r>.24)stk(SO([lerp(x,v[2],.7),lerp(y,v[3],.7),x+r*.1,y+r*.05,lerp(x,v[8],.45),lerp(y,v[9],.45)]),.5,sh(c,.22))};
    // families along the borders of the layers
    E.slice(1).forEach(([y0],k)=>{let x=R()*2;while(x<WW){const n=2+(R()*5|0);let cx=x;for(let q=0;q<n;q++){const r=R()<.22?.2+R()*.16:.06+R()*.1,y=y0+(R()-.62)*.55+r*.2;cx+=r+.06;if(ok(cx,y,r)){L.push([cx,y,r]);st(cx,y,r,k*91+q)}cx+=r+R()*.22}x=cx+1.6+R()*3.6}});
    // and a few great ones, half forgotten, each by itself
    [[19.2,10.9,.5],[31.6,20.6,.46],[2.6,24.9,.42],[16.4,38.9,.52],[24.4,39.6,.44],[31.6,26.4,.36],[11.6,40.0,.4],[18.1,28.2,.36],[1.2,35.3,.4],[12.9,33.4,.44],[24.9,11.4,.38],[32.2,9.4,.4],[3.3,17.3,.0],[21.0,40.6,.3]].forEach(([x,y,r],i)=>{if(r&&ok(x,y,r)){L.push([x,y,r]);st(x,y,r,i*7+3);[[1.25,.3,.3],[-1.15,.45,.22]].slice(0,1+i%2).forEach(([a,b,q],k)=>{const X=x+a*r,Y=y+b*r;if(ok(X,Y,q*r)){L.push([X,Y,q*r]);st(X,Y,q*r,i*9+k)}})}});
    for(let t=0;t<700&&t<90;t++){const x=.2+R()*(WW-.4),y=7.1+R()*34,r=.05+R()*.07;if(ok(x,y,r+.5)){L.push([x,y,r]);st(x,y,r,t+500)}}
    // shells from when all this was the bottom of a sea; a bell, a gem, a wheel that fell down a well
    W.ammo=(x,y,r,a0,c,f)=>tf(x,y,1,()=>{g.scale(f||1,1);const b=.155,R0=t=>r*Math.exp(-b*t),P=t=>[Math.cos(t+a0)*R0(t),Math.sin(t+a0)*R0(t)*.96],T=TAU*2.55,out=[];for(let t=0;t<=TAU;t+=.2)out.push(...P(t));const [mx,my]=P(TAU);out.push(mx,my);const p=PL(out,1);p.closePath();p._bb=[-r,-r,r,r];cel(p,c,{sd:r*.16,lw:.95});
      const s=[];for(let t=0;t<T;t+=.16)s.push(...P(t));stk(SO(s),.75,sh(c,.42));const n=r>.5?1:.0;for(let t=.12;t<TAU*(r>.5?1.75:.95);t+=(r>.5?.2:.36)){const [ax,ay]=P(t),[bx,by]=P(t+TAU),k=.14,[cx,cy]=P(t+TAU*.5-.0);stk(SO([lerp(ax,bx,k),lerp(ay,by,k),lerp(ax,bx,.5)+Math.sin(t+a0)*r*.03,lerp(ay,by,.5)-Math.cos(t+a0)*r*.03,lerp(ax,bx,.84),lerp(ay,by,.84)]),.5,sh(c,.24))}});
    [[19.6,8.4,.3,.4,1],[31.8,12.6,.36,2.1,-1],[24.6,9.1,.24,1,1],[16.9,10.4,.26,3.3,-1],[31.9,24.2,.44,.2,1],[1.1,16.2,.3,2.6,1],[3.0,37.6,1.15,2.5,-1],[28.6,40.3,.42,1.2,1],[18.9,39.9,.46,.6,-1],[13.4,38.0,.3,2,1]].forEach(([x,y,r,a,f])=>W.ammo(x,y,r,a,mix('#cbb68e',EC(y),.34+.26*deep(y)),f));
    [[21.6,10.6,.2],[4.0,26.2,.18],[31.3,21.9,.17],[6.4,40.2,.2],[25.6,40.6,.16]].forEach(([x,y,r],i)=>{W.glow(x,y,r*3.4,'#8fd0e8',.18);tf(x,y,r,()=>cel(PL([0,-1.1,.8,-.45,.55,.7,-.2,1.05,-.85,.2,-.62,-.72]),mix('#8cc4d8',EC(y),.25),{sd:.22,lw:.85}))});
    // roots of the trees above
    [[[13.9,5.7,14.2,6.6,13.95,7.5,14.25,8.2],.1],[[12.6,5.8,12.2,6.5,12.3,7.2,11.9,7.7],.09],[[22.4,5.7,22.7,6.8,22.4,7.9,22.9,9.0],.11],[[21.7,5.7,21.5,6.6,20.9,7.3],.08],[[33.0,5.7,32.6,7.0,32.9,8.3],.1],[[26.9,5.8,26.6,6.7,26.0,7.3],.08]].forEach(([p,w])=>{const L=W.layer(()=>W.root([p[0],p[1]-.15,...p.slice(2)],w));const c=L.getContext('2d');c.save();c.globalCompositeOperation='destination-in';const q=c.createLinearGradient(0,5.65,0,6.3);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'#000');c.fillStyle=q;c.fillRect(-1,-1,40,50);c.restore();W.put(L)})}
  /* ---- all of the holes at once: first their edge, then what is in them ---- */
  const all=[SH[0],SH[1],...roomP,BON,RV,...Object.values(HL)];all.forEach(p=>inkSil(p,1.15));
  // the rooms: whatever he has built long ago goes on working. No two alike
  {const ROCK=(cx,F,s,c,o)=>{const p=SP([-.36,.0,-.33,-.17,-.12,-.3,.13,-.27,.33,-.14,.37,.0]);tf(cx,F,s,()=>{cel(p,c,{sd:.05,lw:.75});[[-.13,-.11,.05],[.1,-.1,.055],[-.0,-.2,.035],[.22,-.07,.03]].forEach(([a,b,r])=>{fl(EL(a,b,r*1.2,r),o);stk(EL(a,b,r*1.2,r),.45)})})};
   const RIG=(cx,F,s,c,o,k)=>{ROCK(cx,F,s,c,o);tf(cx,F,s,()=>{const w=k%2?'#a87a4c':'#bc8d5c',H=.76+.1*(k%3);plank(-.34,.0,-.13-.02*(k%2),-H,.06,w,{lw:.65});plank(.34,.0,.13,-H,.06,w,{lw:.65});plank(-.24,-H,.24,-H-.01,.07,w,{lw:.65});cel(CIR(0,-H+.16,.095),k%3?'#8a5a3a':'#7d848c',{sd:.02,lw:.65});stk(PL([.09,-H+.17,.1,-.3],1),.5,'#d0b880');if(k%3===1){cel(RPB([.42,0,.42,-.42,.68,-.42,.68,0],.03,.01,k),'#6f767e',{sd:.03,lw:.7});cel(RPB([.5,-.42,.5,-.68,.6,-.68,.6,-.42],.01,.005,k),'#59606a',{sd:.02,lw:.65});fl(CIR(.55,-.2,.05),'#ffb050');stk(CIR(.55,-.2,.05),.5)}})};
   const CART=(cx,F,s,o)=>tf(cx,F,s,()=>{fl(PUFF([-.2,-.44,.1,.0,-.48,.12,.19,-.43,.1]),o);stk(PUFF([-.2,-.44,.1,.0,-.48,.12,.19,-.43,.1]),.7);cel(RPB([-.36,-.42,.36,-.42,.27,-.13,-.27,-.13],.02,.01,3),'#8a6a48',{sd:.03,lw:.75});[-.17,.17].forEach(x=>cel(CIR(x,-.09,.085),'#6f767e',{sd:.02,lw:.65}))});
   const O=['#d8874a','#c8ced4','#e0b04a'],C=['#8d7a6c','#96806a','#7f7470'];
   const IN=[(x,F)=>{RIG(x+.75,F,.95,C[0],O[0],1);RIG(x+1.85,F,.88,C[1],O[1],3)},(x,F)=>{RIG(x+.75,F,.86,C[2],O[1],2);barrel(x+1.4,F,.5)},(x,F)=>{CART(x+.72,F,.9,O[0])},(x,F)=>{CART(x+.45,F,.85,O[2]);RIG(x+1.3,F,.98,C[1],O[2],1);RIG(x+2.4,F,.84,C[0],O[0],0)},(x,F)=>{ROCK(x+.8,F,1.15,C[0],O[1]);crate(x+1.55,F,.45)},(x,F)=>{RIG(x+.72,F,.98,C[1],O[0],4)},
     (x,F)=>{RIG(x+.65,F,.84,C[2],O[2],5);W.cap2(x+1.35,F,.3,.3,'#d8d8c0','#6fd0b4');W.cap2(x+1.55,F,.22,.2,'#d8d8c0','#6fd0b4');RIG(x+2.2,F,.9,C[0],O[1],2)},(x,F)=>{sack(x+.45,F,.5);RIG(x+1.08,F,.82,C[1],O[1],2)},(x,F)=>{RIG(x+.7,F,1.05,C[0],O[2],3);CART(x+1.75,F,.9,O[1])},(x,F)=>{RIG(x+.7,F,.9,C[2],O[0],1);barrel(x+1.62,F,.52)},(x,F)=>{RIG(x+.85,F,.94,C[1],O[0],0)},(x,F)=>{RIG(x+.6,F,.88,C[0],O[1],2);ROCK(x+1.55,F,.95,C[2],O[2]);RIG(x+2.35,F,.92,C[1],O[0],3)},(x,F)=>{CART(x+.5,F,.8,O[2]);sack(x+1.05,F,.45)}];
   ROOMS.forEach(([x,y,w],i)=>{const p=roomP[i],F=y+1.12,h=HH[i],T=F-h+.1,lx=x+w*[.62,.8,.75,.5,.28,.7,.52,.72,.55,.42,.2,.36,.8][i];g.save();g.clip(p);fl(p,'#3e2a28');W.glow(lx,F-.5,w*.75,'#e8984c',.75);W.glow(lx,T+.3,.75,'#ffd48a',.6);
    const px=[x+.14,x+w-.36];px.forEach((q,k)=>plank(q,F,q+(k?.02:-.02),T,.08,'#a5764e',{lw:.7}));if(w>2.6)plank(x+w*.5+.12,F,x+w*.5+.1,T,.075,'#9a6e48',{lw:.7});plank(x-.05,T+.02,x+w-.18,T,.09,'#b07f52',{lw:.7});IN[i](x,F);
    cord(PL([lx,T,lx,T+.12],1),.02,'#c9b083');tf(lx,T+.25,.42,()=>{lantern(0,0,1,true)});g.restore()})}
  // the lift's shaft
  SH.forEach((p,i)=>{g.save();g.clip(p);fl(p,W.lg(0,5,0,42,[[0,'#3a2a26'],[.3,'#2a2030'],[1,'#1a2238']]));for(let y=i?17.2:6.6;y<42;y+=1.6){plank(SX-.46,y,SX+.46,y+.01,.1,mix('#7d5a3e',EC(y),.35),{lw:.7})}[-.36,.36].forEach(d=>plank(SX+d,5,SX+d,42.4,.1,mix('#7d5a3e','#2b2b48',.35),{lw:.7}));cord(PL([SX,5,SX,42.4],1),.04,'#b59a68');g.restore()});
  // bones, and nobody says whose
  {g.save();g.clip(BON);fl(BON,W.lg(0,27.9,0,33.7,[[0,'#161a30'],[.6,'#242a48'],[1,'#1c2138']]));W.glow(4.0,32.2,3.0,'#6a7ab8',.34);
    const L=W.layer(()=>{const c='#cfc4a6',rib=(x,h,l,w,cut)=>{const f=cut||1,P=t=>{const a=[[x+.2,29.3-h],[x-.3*l,30.4-h*.3],[x-.52*l-.1,31.9],[x-.3*l-.06,33.0],[x+.1*l,34.0]],n=a.length-1,q=Math.min(n-1e-4,t*n),i=q|0,u=q-i,p0=a[Math.max(0,i-1)],p1=a[i],p2=a[i+1],p3=a[Math.min(n,i+2)],F=(A,B,C,D)=>.5*(2*B+(C-A)*u+(2*A-5*B+4*C-D)*u*u+(3*B-A-3*C+D)*u*u*u);return [F(p0[0],p1[0],p2[0],p3[0]),F(p0[1],p1[1],p2[1],p3[1])]},A=[],B=[],N=16;
          for(let i=0;i<=N;i++){const t=i/N*f,[a,b]=P(t),[a2,b2]=P(Math.min(1,t+.02)),[a1,b1]=P(Math.max(0,t-.02)),dx=a2-a1,dy=b2-b1,d=Math.hypot(dx,dy)||1,h2=w/2*(.62+.75*Math.sin(Math.PI*clamp(t*.86+.1,0,1)))*(1+.05*Math.sin(i*2.3+x*5));A.push([a-dy/d*h2,b+dx/d*h2]);B.unshift([a+dy/d*h2,b-dx/d*h2])}
          if(cut){const e=A.pop(),q=B.shift();A.push(e,[lerp(e[0],q[0],.35),lerp(e[1],q[1],.35)+.12],[lerp(e[0],q[0],.6),lerp(e[1],q[1],.6)-.1],q)}const v=[...A,...B].flat(),p=cut?PL(v,1):SP(v,.7);if(cut)p.closePath();p._bb=bbOf(v);cel(p,c,{sd:w*.3,lw:.95});const [m0,m1]=P(.4*f),[n0,n1]=P(.55*f);stk(SO([m0-w*.12,m1,(m0+n0)/2+.02,(m1+n1)/2,n0-w*.1,n1]),.5,'#9a8d6c')};
      [[1.9,.05,.75],[2.85,.18,.95],[3.85,.22,1.05],[4.9,.18,1.0,.52],[5.85,.02,.85]].forEach(([x,h,l,u])=>rib(x,h,l,.3,u));
      // the piece that has come down
      tf(4.9,33.42,1,()=>{const p=SP([-.55,.1,-.3,-.1,.1,-.14,.5,.02,.62,.16,.44,.18,.1,.04,-.26,.08,-.46,.22]);cel(p,c,{sd:.06,lw:.95})},.06);
      // the spine: every bone sits on the next one, with its spur
      for(let i=0;i<12;i++){const u=i/11,x=.95+u*5.9,y=29.42-Math.sin(Math.PI*(u*.92+.06))*.86,a=-(Math.cos(Math.PI*(u*.92+.06)))*.42;tf(x,y,1+.12*Math.sin(Math.PI*u),()=>{cel(SP([-.09,-.12,-.12,-.36,.02,-.52,.12,-.34,.09,-.12]),c,{sd:.04,lw:.85});cel(SP([-.26,-.1,-.2,-.17,.2,-.17,.26,-.1,.21,.0,.25,.12,.18,.17,-.18,.17,-.25,.11,-.21,.0]),c,{sd:.06,lw:.9});stk(SO([-.12,.03,.02,.07,.13,.02]),.5,'#9a8d6c')},a)}});
    W.lit(L,[[0,'#5a6aa4'],[1,'#7282bc']],[[4.05,32.9,2.0,'#ffd890',.8]]);W.put(L);
    // one small light inside
    tf(4.1,33.6,1,()=>{fl(RPB([-.04,0,.04,0,.035,-.2,-.035,-.2],.01,.01,2),'#eadfc4');stk(RPB([-.04,0,.04,0,.035,-.2,-.035,-.2],.01,.01,2),.6);fl(SP([-.035,-.23,0,-.4,.035,-.23,0,-.2]),'#ffe08a')});W.glow(4.1,33.25,1.5,'#ffc868',.6);W.mist(33.6,.9,'#5a6aa8',.3,3,7);g.restore()}
  // the river: light from below, as if somebody down there were still up
  {g.save();g.clip(RV);fl(RV,W.lg(0,41,0,46.5,[[0,'#0c1a30'],[.42,'#10304a'],[.5,'#1f7f8c'],[.7,'#37b8b0'],[1,'#176a7c']]));W.glow(16,44.2,11,'#5fe8d0',.55,.32);W.glow(27.5,44.4,6,'#5fe8d0',.4,.4);W.glow(4.5,44.5,6,'#5fe8d0',.35,.4);
    const R=mulb(41);for(let i=0;i<46;i++){const x=R()*33.3,y=43.85+R()*R()*2.3,w=.35+R()*1.2;stk(SO([x-w,y,x,y-.03-R()*.04,x+w,y+.01]),.5+R()*.5,rgba('#d0fff0',.22+R()*.3))}
    [[5.6,45.1,.2],[13.4,45.5,.24],[19.8,45.0,.18],[23.6,45.7,.26],[31.2,45.2,.2]].forEach(([x,y,r])=>{W.glow(x,y,r*5,'#fff0a8',.55);fl(EL(x,y,r*.55,r*.7),'#fff6cc')});W.mist(43.6,.9,'#6fd8cc',.32,5,10);
    // a small landing under the lift: a post holds the lantern, and a washtub is tied up there
    {const L=W.layer(()=>{const Y=43.5;[-.85,.2,1.2].forEach((d,i)=>{plank(SX+d,Y+.02,SX+d+.02,Y+1.15,.13,'#6a5240',{lw:.85})});plank(SX+1.32,Y+.06,SX+1.3,Y-1.12,.11,'#7a6048',{lw:.85});plank(SX+1.36,Y-1.03,SX+.86,Y-1.06,.08,'#7a6048',{lw:.8});cord(PL([SX+.93,Y-1.04,SX+.93,Y-.9],1),.022,'#5a5f68');lantern(SX+.93,Y-.74,.62,true);
        for(let i=0;i<7;i++)cel(RPB([SX-1.05+i*.36,Y-.05+(i%3-1)*.012,SX-.72+i*.36,Y-.05+(i%3-1)*.012,SX-.725+i*.36,Y+.07,SX-1.045+i*.36,Y+.07],.015,.008,i+3),mix('#8a6a4c','#a37e58',(i*5%7)/6),{sd:.02,lw:.8});
        // the lift's hook, for the day the shaft is dug to its end
        cord(PL([SX-.1,41.4,SX-.1,42.72],1),.04,'#b59a68');cord(SO([SX-.1,42.7,SX-.1,42.86,SX-.2,42.96,SX-.29,42.86]),.045,'#7d848c')});
      W.lit(L,[[0,'#4a6a80'],[.94,'#5a9a9c'],[1,'#6ac0b8']],[[SX+.9,42.8,1.7,'#ffd898',.95]]);W.put(L);
      const T=W.layer(()=>tf(SX+2.35,43.92,1,()=>{cel(SP([-.62,-.4,.0,-.33,.62,-.4,.0,-.48]),'#5a4436',{sd:.02,lw:.8});cel(RPB([-.62,-.4,.62,-.4,.52,.14,-.52,.14],.03,.012,4),'#9a7450',{sd:.1,lw:1});[-.36,-.12,.12,.36].forEach(x=>stk(PL([x*1.05,-.36,x*.92,.1],1),.5,'#6e5036'));[-.28,.0].forEach(y=>stk(SO([-.6+(y+.4)*.18,y,0,y+.06,.6-(y+.4)*.18,y]),1.6,'#6f767e'));plank(.1,-.42,.66,-1.0,.05,'#b98a5a',{lw:.75})},.05));W.lit(T,'#5aa4a4',[[SX+1.6,43.2,1.6,'#ffd898',.8]]);{const tc=T.getContext('2d');tc.setTransform(100,0,0,100,0,0);tc.globalCompositeOperation='destination-out';tc.fillStyle='#000';tc.beginPath();tc.moveTo(SX+1.4,43.99);tc.quadraticCurveTo(SX+2.35,44.05,SX+3.2,43.98);tc.lineTo(SX+3.2,44.6);tc.lineTo(SX+1.4,44.6);tc.fill()}W.put(T);stk(SO([SX+1.62,44.0,SX+2.35,44.06,SX+3.05,43.99]),1.1,'rgba(214,255,240,.75)');stk(SO([SX+1.4,44.14,SX+2.4,44.2,SX+3.3,44.12]),.7,'rgba(214,255,240,.4)');cord(SO([SX+1.42,43.5,SX+1.6,43.72,SX+1.8,43.62]),.026,'#c9b083');
      W.glow(SX+.93,42.85,1.4,'#ffc060',.5)}W.mist(44.25,.5,'#7fe0d4',.35,9,8);g.restore()}
  // the places themselves. Each picture fades out at its own border, so that no straight edge shows
  g.save();g.clip(HO);fl(HO,W.lg(0,5,0,38,[[0,'#2a2028'],[.35,'#1c2834'],[.75,'#141c34'],[1,'#10162e']]));
  {const L=W.layer(()=>W.rock(rectP(-.3,5,33.6,38.2),'#8a7d78',55,{no:[[13.45,29.3,.5],[4.82,17,.5]],bb:[-.3,5,33.6,38.2],noink:1,stones:.1,st:.9,f:.8}));W.lit(L,[[0,'#3c2c30'],[.3,'#2a3444'],[.7,'#1e2948'],[1,'#1a2344']],[[5.2,12.6,1.6,'#ffd080',.7],[5.8,13.6,1.3,'#ff9048',.8],[7.2,15.2,1.5,'#ffc080',.9],[4.75,13.6,1.2,'#ffc870',.6],[4.75,18.2,1.6,'#ff8a40',.9],[4.75,15.8,.9,'#b87848',.3],[8.0,23.2,1.6,'#ff8a40',.95],[10.0,23.3,1.5,'#c07858',.4],[12.4,23.2,1.8,'#58c8c0',.9],[13.2,6.9,1.8,'#b080f0',.7],[13.4,13.4,1.2,'#a088e0',.7],[23.3,17.6,2.0,'#d88a80',.6],[22.3,17.6,1.3,'#58b8b8',.5],[28.0,13.0,1.6,'#e8a088',.7],[28.35,8.9,1.4,'#ffc880',.8],[28.0,6.2,1.2,'#e0b080',.6],[27.7,11.2,1.1,'#ffc080',.5],[28.9,19.4,1.3,'#e08a80',.8],[26.1,22.9,1.4,'#7a90e8',.55],[27.3,25.6,1.4,'#7a90e8',.55],[25.0,28.2,1.5,'#7a90f0',.8],[13.2,27.6,1.9,'#58b8c8',.8]]);W.put(L)}
  // the well: masonry, and the day falling into it
  {const L=W.layer(()=>{fl(rectP(14.5,5,15.6,13.9),W.lg(0,5,0,14,[[0,'#e8dca0'],[.18,'#c9c89a'],[.6,'#7fb09a'],[1,'#4f8f8c']]));const R=mulb(15);[[14.56,.17],[15.54,-.17]].forEach(([x,d])=>{let y=5.1;while(y<13.4){const h=.27+R()*.14;cel(RPB([x-.05*Math.sign(d),y+.02,x+d*(.9+R()*.3),y+.03,x+d*(.9+R()*.3),y+h-.03,x-.05*Math.sign(d),y+h-.02],.04,.012,y*9|0),mix(mix('#a89c88','#8d8474',R()),'#5a6a68',clamp((y-5)/9,0,.7)),{sd:.03,lw:.75});y+=h}});cord(PL([15.05,5,15.05,13.9],1),.035,'#c9b083')});W.put(L);W.beam(15.05,5,13.9,.3,.42,0,'#fff2c0',.4)}
  // the way up into the hollow tree: three small caps for steps, and light
  {W.glow(13.2,7.4,1.3,'#9a70d8',.5);[[12.98,7.9,.34,'#e08ac0'],[13.1,7.05,.3,'#6fd0b4'],[13.42,6.2,.28,'#f0c060']].forEach(([x,y,w,c])=>{const L=W.layer(()=>{cel(SP([x-w*.6,y,x-w*.5,y-w*.35,x,y-w*.55,x+w*.5,y-w*.35,x+w*.6,y,x,y+w*.12]),c,{sd:.03,lw:.8})});W.put(L);W.glow(x,y,.55,c,.5)})}
  // the town mole's tunnel, freshly dug; his little lantern hangs in it
  W.glow(28.1,8.6,1.0,'#ffc070',.45);W.glow(27.7,11.2,1.0,'#ffc070',.4);tf(28.35,9.0,.42,()=>lantern(0,0,1,true));
  // the slide behind the drawer
  W.glow(26.2,22.8,1.3,'#7a86d8',.35);W.glow(27.2,25.6,1.3,'#7a86d8',.3);
  const QD=50*(W.D||2),M=(im,x,y,w,h,f,o)=>{o=o||{};const c=document.createElement('canvas');c.width=Math.round(w*QD);c.height=Math.round(h*QD);const q=c.getContext('2d');q.imageSmoothingQuality='high';if(o.src)q.drawImage(im,...o.src,0,0,c.width,c.height);else q.drawImage(im,0,0,c.width,c.height);q.globalCompositeOperation='destination-in';const fd=(a,b,cx,cy)=>{};
      // feather: l,t,r,b in units
      const [l,t,r,b]=f;const G=(x0,y0,x1,y1)=>{const e=q.createLinearGradient(x0*QD,y0*QD,x1*QD,y1*QD);e.addColorStop(0,'rgba(0,0,0,0)');e.addColorStop(1,'rgba(0,0,0,1)');q.fillStyle=e;q.fillRect(0,0,c.width,c.height)};if(l)G(0,0,l,0);if(r)G(w,0,w-r,0);if(t)G(0,0,0,t);if(b)G(0,h,0,h-b);g.drawImage(c,x,y,w,h)};
  M(IM.m_queue,12.4,27.95,10.7,10.4,[0,.9,0,0]);M(IM.m_bed,23.2,28.4,10.3,10.2,[0,.7,0,0]);
  M(IM.m_museum,23.3,13.5,6.4,5.32,[.22,.3,0,0],{src:[0,0,640,532].map(v=>v*QD/100)});M(IM.m_glow,10.3,8,3.9,5.4,[0,.5,0,.5]);M(IM.m_bakery,.8,18.6,6.6,6,[0,.35,.5,0]);
  // the hall is higher than everything: its light goes before the others
  M(IM.m_hall,12.2,13.2,10.4,14.4,[.5,.25,.3,.62]);
  // his own tunnel, as it is today
  M(IM.gal,7.36,13.8,1.42,2.56,[.3,0,0,0],{src:[0,327,224,407]});M(IM.gal,8.78,13.8,3.42,2.56,[0,0,.5,0],{src:[668,327,544,407]});
  M(IM.m_nest,.4,8.6,4.8,4.75,[0,.25,.75,.16],{src:[0,0,480,475].map(v=>v*QD/100)});
  // the passage from the nest to his tunnel: three steps, and embers from the broken flue
  W.glow(5.8,13.2,1.4,'#ff9a48',.5);W.glow(6.9,15,1.4,'#ffb060',.35);
  // depth: the walls of every hole throw their shadow inwards
  {const L=W.layer(()=>{fl(rectP(-1,-1,35,48),'#0b0d1c');g.globalCompositeOperation='destination-out';g.filter='blur(13px)';for(const k in HL)fl(HL[k],'#000');g.filter='none'});W.put(L,{a:.62})}
  g.restore();
  // the lift passes through here
  [-.36,.36].forEach(d=>plank(SX+d,22.0,SX+d,24.0,.1,'#5d4840',{lw:.7}));plank(SX-.46,22.55,SX+.46,22.56,.1,'#5d4840',{lw:.7});cord(PL([SX,22,SX,24.05],1),.04,'#b59a68');
  // the ladder down to the queue
  W.ladder(13.2,26.7,30.3,.36,5);
  // the rope on which the rats go down to the bread
  {const L=W.layer(()=>cord(SO([4.8,12.9,4.76,15,4.83,17,4.8,18.95,4.8,20.6]),.035,'#c9b083'));W.lit(L,[[0,'#ffffff'],[.36,'#ffffff'],[.4,'#b08058'],[.445,'#8a5434'],[1,'#7a4428']],[]);W.put(L)}cord(PL([4.5,13.12,5.12,13.1],1),.07,'#8a6a48');
  // the wall that he has broken through
  [[12.62,16.24,.13],[12.05,16.22,.1]].forEach(([x,y,r],k)=>{const R=mulb(k+5),v=[];for(let i=0;i<7;i++){const a=i/7*TAU+R()*.4,q=.82+R()*.3;v.push(x+Math.cos(a)*q*r*1.15,y+Math.sin(a)*q*r)}cel(RPB(v,r*.2,.01,k),mix('#8a6a54','#5a7a7c',clamp((x-12)/1.2,0,.6)),{sd:r*.25,lw:.8})});
  W.me(13.05,16.3,.66,{lampA:1});lampBeam(13.36,15.42,3.2,.1,.5);
  // the Vault's iron belly: it goes down much further than anybody up there thinks
  {const B=new Path2D();B.moveTo(.5,5.3);B.lineTo(.5,8.7);B.bezierCurveTo(.52,10.15,2.54,10.15,2.56,8.7);B.lineTo(2.56,5.3);B.closePath();B._bb=[.5,5.3,2.56,9.8];cel(B,'#717982',{sd:.22,lw:1.15});g.save();g.clip(B);
    const G=W.layer(()=>{});[[6.35,.17],[7.5,.17],[8.62,.17]].forEach(([y,h])=>{const p=PL([.4,y,2.7,y,2.7,y+h,.4,y+h]);p._bb=[.4,y,2.7,y+h];cel(p,'#858d95',{sd:.04,lw:.75});for(let i=0;i<8;i++)cel(CIR(.62+i*.262,y+h/2,.034),'#a2a9ae',{sd:.01,lw:.5})});
    [[1.02,5.3,6.35],[2.04,5.3,6.35],[1.53,6.52,7.5],[.98,7.67,8.62],[2.1,7.67,8.62],[1.5,8.79,9.9]].forEach(([x,y0,y1])=>stk(PL([x,y0,x,y1],1),.6,'#474d56'));
    fl(PL([.5,5.3,.8,5.3,.8,9.9,.5,9.9]),'rgba(255,255,255,.10)');
    // teeth: pairs of short bright scratches, the longer the lower
    [[.78,8.98,.5],[1.12,9.3,.2],[1.86,9.02,-.3],[1.3,8.95,.0],[2.3,8.9,-.5],[1.75,9.5,.1]].forEach(([x,y,a])=>tf(x,y,1,()=>[-.03,.03].forEach(d=>stk(PL([d,-.09,d+.01,.1],1),.8,'#c9d0d4')),a));g.restore();W.glow(1.6,9.7,1.2,'#ffc858',.4);ink(B,1.15);
    // the hole they have gnawed, and what trickles out of it
    {const h=PL([1.95,9.62,1.9,9.4,2.05,9.24,2.24,9.22,2.36,9.36,2.3,9.55,2.12,9.72]);h._bb=[1.9,9.2,2.4,9.7];fl(h,'#5a3c1c');g.save();g.clip(h);[[2.0,9.6,.3],[2.12,9.64,-.4],[2.24,9.55,.2],[2.05,9.5,-.2],[2.18,9.47,.5],[2.3,9.44,-.3],[2.1,9.4,.1]].forEach(([x,y,a])=>tf(x,y,1,()=>cel(ELL(0,0,.085,.052,a),'#e0b148',{sd:.018,lw:.55})));g.restore();stk(h,.95)}
    [[2.15,9.95],[2.19,10.35],[2.13,10.72],[2.2,11.02]].forEach(([x,y],i)=>tf(x,y,1,()=>{const c=ELL(0,0,.075,.045,i*.8);cel(c,'#e0b148',{sd:.015,lw:.6})}))}
  // the flue of the Forge: every blow up there lets it rain embers
  {const FLU=(y0,y1)=>{fl(rectP(5.52,y0,5.98,y1),W.lg(0,y0,0,y1,[[0,'#5a2418'],[1,'#7a3018']]));W.glow(5.75,(y0+y1)/2,(y1-y0)*.45,'#ff8a30',.45,1.6);const R=mulb(y0*7|0);[[5.46,-1],[6.04,1]].forEach(([x,d])=>{let y=y0;while(y<y1-.05){const h=Math.min(.2+R()*.06,y1-y),w=.17+R()*.05;cel(RPB([x-w/2,y+.012,x+w/2,y+.012,x+w/2,y+h-.012,x-w/2,y+h-.012],.02,.008,y*20|0),mix('#9a5a44','#7d4a3c',R()),{sd:.025,lw:.7});y+=h}})};FLU(5.62,11.78);FLU(14.2,18.86);
    const R=mulb(12);for(let i=0;i<34;i++){const y=5.9+R()*13;W.ember(5.75+(R()-.5)*(y>11.8&&y<14.2?.6:.26),y,.022+R()*.02)}}
  // the pipe of the potion shop
  {const P=PL([11.22,5.55,11.22,8.55],1);cord(P,.22,'#6f8a5c');[6.5,7.7].forEach(y=>cel(RPB([11.06,y,11.38,y,11.38,y+.15,11.06,y+.15],.03,.01,y|0),'#5e7650',{sd:.02,lw:.8}));stk(PL([11.17,5.6,11.17,8.5],1),.7,'#9ab482')}
  // somebody on the slide, with a pillow
  {const L=W.layer(()=>tf(26.05,22.75,1,()=>{W.mole(0,.3,.5,{cap:'#c08a48',sh:'#cdbf9f',it:'pillow',awake:1})},-.35));W.lit(L,'#6a78b8',[[26,22.4,1,'#ffe0b0',.5]]);W.put(L)}
  // the post, and the one thread of daylight that goes through everything
  {const T=(y0,y1,a)=>{stk(PL([30.4,y0,30.4,y1],1),2.1*2.4,'#241c28');stk(PL([30.4,y0,30.4,y1],1),2.6,rgba('#fff0b8',a))};T(5.62,28.86,.95);T(37.7,42.3,.8);W.glow(30.4,28.9,.6,'#fff0b0',.5);W.glow(30.4,43.9,1.2,'#fff4c0',.6);W.beam(30.4,41.9,45.5,.05,.12,0,'#fff4c8',.8)}
  // the valley's grass hangs over all of the openings
  g.save();g.beginPath();g.rect(0,0,33.3,5.66);g.clip();g.drawImage(IM.m_top,0,0,33.3,6.94);g.restore();
  W.kept=HO});
})();1
