/* ---- the bank breaks open. The ground tears at the post and the tear runs to both sides; behind it one looks into the earth. What comes off are lumps, each a thing of its own with a top and a side:
   plates of the trodden path, cushions of turf with their roots, and clods. GAP.r: how far the tear has come, LUM: the lumps ---- */
const GAP={on:0,t:0,r:0,q:[0,0],J:[],C:[]},LUM=[],
  // how far the tear has come on the left and on the right, and when. The bank goes slab by slab: a whole stretch lets go at once, the next one still holds for a moment
  SCH=[[[0,.04],[.72,.08],[.9,.2],[2.3,.23],[2.45,.43],[4.5,.47],[4.7,.72],[7.3,.77],[7.5,.93],[11.5,1.0]],[[0,.04],[.36,.07],[.52,.15],[1.32,.17],[1.5,.36],[3.4,.4],[3.6,.58],[5.3,.62],[5.5,.86],[11.5,.95]]],
  tAt=(s,d)=>{const L=SCH[s<0?0:1];let i=1;while(i<L.length-1&&d>L[i][0])i++;const[a,b]=L[i-1],[c,e]=L[i];return b+(e-b)*(d-a)/(c-a)},
  rAt=(s,t)=>{const L=SCH[s<0?0:1];if(t<L[0][1])return 0;let i=1;while(i<L.length-1&&t>L[i][1])i++;const[a,b]=L[i-1],[c,e]=L[i];return .06+a+(c-a)*(t-b)/(e-b)};
// a ragged outline as earth breaks: a few big corners, and crumbs missing between them
const clodP=(Q,rx,ry,m,dy)=>{const C=[],o=Q()*TAU,P=[];for(let i=0;i<m;i++){const a=o+(i+(Q()-.5)*.55)/m*TAU,r=.84+.24*Q();C.push([Math.cos(a)*rx*r,Math.sin(a)*ry*r+(dy||0)])}
    C.forEach(([x,y],i)=>{const[X,Y]=C[(i+1)%m],dx=X-x,dy=Y-y,l=Math.hypot(dx,dy),n=Math.max(2,Math.round(l/.09));P.push([x,y]);for(let k=1;k<n;k++){const t=(k+(Q()-.5)*.6)/n,d=(Q()-.4)*.034;P.push([x+dx*t+dy/l*d,y+dy*t-dx/l*d])}});return P},
  clsP=L=>{const p=PL(L.flat(),1);p.closePath();p._bb=bbOf(L.flat());return p},
  // several shapes as one body with one even line round it
  body=(L,c)=>{g.lineJoin='round';L.forEach(p=>{g.lineWidth=2*OLW/K;g.strokeStyle=OUT;g.stroke(p)});L.forEach(p=>fl(p,c))},
  stoneIn=(x,y,r,c,a)=>cel(EL(x,y,r*1.25,r,a||0),c||'#a39a8c',{sd:r*.4,lw:.7}),
  hairs=L=>L.forEach(a=>stk(SO(a),.62,'#5a3a26'));
// clods. Each has something in it
const CLOD=[
  (Q)=>{const L=clodP(Q,.33,.27,6),p=clsP(L);cel(p,'#87492e',{sd:.085,dx:.6,dy:1,sc:'#5a3022',lw:1});g.save();g.clip(p);fl(PL([-.4,-.3,.16,-.32,.06,-.1,-.12,-.03,-.3,.03,-.42,.0],1),rgba('#ad6f4a',.55));g.restore();stoneIn(.13,.05,.062,'#a89e90',.4);[[-.13,.1],[-.02,.16],[-.2,-.02]].forEach(([x,y])=>fl(EL(x,y,.016,.011),'#5e3423'));ink(p,1)},
  (Q)=>{hairs([[-.16,.2,-.2,.33,-.15,.42],[-.02,.22,.02,.36,-.03,.46],[.13,.2,.2,.3,.18,.38]]);const L=clodP(Q,.3,.25,5),p=clsP(L);cel(p,'#7c442d',{sd:.08,dx:.7,dy:1,sc:'#522c1f',lw:1});g.save();g.clip(p);fl(PL([-.34,-.26,.1,-.28,.16,-.13,-.05,-.06,-.32,-.04],1),rgba('#a0653f',.55));stk(PL([-.05,-.06,.02,.05,-.03,.13],1),.6,'#5e3423');g.restore();ink(p,1)},
  // somebody lived in this one
  (Q)=>{const L=clodP(Q,.38,.25,7),p=clsP(L);{const w=[.2,.12,.34,.2,.36,.33,.29,.38];cord(SO(w),.062,'#d08a7c');[[.29,.17],[.35,.25],[.35,.32]].forEach(([x,y])=>stk(PL([x-.028,y+.004,x+.026,y-.012],1),.45,'#a85f57'))}cel(p,'#8d5135',{sd:.085,dx:.7,dy:1,sc:'#5f3425',lw:1});g.save();g.clip(p);fl(PL([-.42,-.3,.24,-.3,.18,-.12,-.08,-.07,-.24,.04,-.42,.02],1),rgba('#b27850',.5));g.restore();stoneIn(-.2,.09,.04,'#8f8577',-.3);ink(p,1)},
  (Q)=>{const L=clodP(Q,.24,.21,6),p=clsP(L);cel(p,'#74402b',{sd:.065,dx:.7,dy:1,sc:'#4c291d',lw:1});g.save();g.clip(p);fl(PL([-.3,-.24,.1,-.24,.03,-.06,-.14,-.0,-.3,-.02],1),rgba('#97603f',.55));g.restore();stk(PL([.04,-.05,.1,.05],1),.55,'#552e20');ink(p,1)},
  (Q)=>{hairs([[-.24,.16,-.33,.28,-.3,.4],[.22,.2,.27,.32,.22,.44]]);const L=clodP(Q,.4,.31,8),p=clsP(L);cel(p,'#814930',{sd:.1,dx:.6,dy:1,sc:'#562e21',lw:1});g.save();g.clip(p);fl(PL([-.44,-.34,.2,-.36,.24,-.18,.02,-.1,-.1,-.13,-.26,.0,-.44,.02],1),rgba('#a86d47',.5));[[.12,.05],[-.06,.14],[.2,.15]].forEach(([x,y])=>fl(EL(x,y,.017,.012),'#5e3423'));g.restore();stoneIn(-.14,.06,.055,'#9c9284',.2);stoneIn(.02,-.0,.03,'#867b6e',0);ink(p,1)}];
// a broken plate of the path: one stands a little above it and sees how thick it is
const PLATE=(Q,rx,ry,d,o)=>{o=o||{};const T=clodP(Q,rx,ry,7),U=[];for(let k=0;k<=5;k++)U.push(clsP(T.map(([x,y],i)=>[x*(1-.035*k),y+d*k/5+(k===5?.02*Math.sin(i*2.3):0)])));if(o.h)hairs(o.h);
  body(U,'#7d4730');g.save();U.forEach(()=>0);{const q=new Path2D();U.forEach(p=>q.addPath(p));g.clip(q)}fl(rectP(-rx*1.2,ry*.35+d*.55,rx*2.4,d+ry),rgba('#5f3425',.6));(o.s||[]).forEach(([x,y,r])=>stoneIn(x,y,r,'#a0968a',.2));g.restore();
  const p=U[0];cel(p,'#d3a972',{sd:.03,dx:.5,dy:.8,sc:'#b5854f',lw:.85});(o.p||[]).forEach(([x,y,r])=>fl(EL(x,y,r*1.4,r*.7),'#a87c4e'));if(o.l)o.l.forEach(a=>stk(PL(a,1),.6,'#8a5f3b'))};
const PLT=[Q=>PLATE(Q,.42,.135,.16,{p:[[-.16,-.03,.02],[.14,.03,.026],[.0,.06,.014]],s:[[-.18,.2,.034]],h:[[.1,.24,.14,.34,.1,.42]]}),Q=>PLATE(Q,.34,.12,.19,{p:[[.08,-.02,.02],[-.1,.04,.016]],s:[[.14,.22,.04]],l:[[-.06,-.11,.02,-.02,-.02,.06]]}),Q=>PLATE(Q,.5,.15,.14,{p:[[-.24,.0,.022],[.2,-.05,.018],[.08,.05,.024]],l:[[.14,-.13,.1,-.03,.2,.06]],h:[[-.2,.2,-.25,.31,-.2,.38]]})];
// a cushion of turf: the grass hangs over its edge, the roots hang out of it below
const TURF=(Q,rx,ry,d,n,R)=>{hairs(R);const T=clodP(Q,rx,ry,7),U=[];for(let k=0;k<=5;k++)U.push(clsP(T.map(([x,y],i)=>[x*(1-.05*k),y+d*k/5+(k===5?.035*Math.sin(i*2.9+1):0)])));
  // on its top a few blades still stand
  [[-.4,.0],[.3,-.3],[.02,.5]].slice(0,n).forEach(([a,b],j)=>{const x=a*rx,y=b*ry;[[-.05,-.12,-.09],[.0,-.2,.01],[.045,-.13,.08]].forEach(([q,h,e])=>fl(PL([x+q*.6-.014,y,x+e*1.1,y+h*(.8+.15*j),x+q*.6+.016,y],1),OUT))});
  body(U,'#74402b');g.save();{const q=new Path2D();U.forEach(p=>q.addPath(p));g.clip(q)}fl(rectP(-rx*1.2,ry*.4+d*.5,rx*2.4,d+ry),rgba('#54301f',.55));stoneIn(rx*.35,ry+d*.45,.032,'#93897c',.1);g.restore();
  // the fringe: blades of different length, over the edge
  const F=T.filter(([x,y])=>y>-ry*.15).sort((a,b)=>a[0]-b[0]),A=[];F.forEach(([x,y],i)=>{A.push([x,y+.01]);if(i<F.length-1){const[X,Y]=F[i+1];A.push([(x+X)/2+(Q()-.5)*.03,(y+Y)/2+.055+.075*Q()])}});const fr=PL(A.concat([[rx*.9,-ry*.2],[-rx*.9,-ry*.2]]).flat(),1);fr.closePath();fl(fr,'#56622f');stk(PL(A.flat(),1),.8);
  cel(U[0],'#7c883f',{sd:.03,dx:.4,dy:.8,sc:'#616d35',lw:0});stk(PL(T.filter(([x,y])=>y<=-ry*.1).sort((a,b)=>a[0]-b[0]).flat(),1),1);
  [[-.4,.0],[.3,-.3],[.02,.5]].slice(0,n).forEach(([a,b],j)=>{const x=a*rx,y=b*ry;[[-.05,-.12,-.09],[.0,-.2,.01],[.045,-.13,.08]].forEach(([q,h,e])=>fl(PL([x+q*.6-.006,y-.004,x+e*1.1,y+h*(.8+.15*j)+.022,x+q*.6+.008,y-.004],1),'#717e3a'))})};
const TRF=[Q=>TURF(Q,.38,.11,.24,2,[[-.2,.26,-.26,.38,-.2,.5],[.04,.3,.02,.42,.08,.52],[.2,.26,.27,.37,.24,.45]]),Q=>TURF(Q,.3,.1,.27,1,[[-.1,.3,-.15,.42,-.09,.5],[.12,.3,.14,.4,.1,.48]]),Q=>TURF(Q,.44,.12,.2,3,[[-.26,.24,-.34,.36,-.3,.47],[-.02,.27,-.05,.4,.0,.52],[.24,.24,.3,.35,.26,.42]])];
const lumB=(k,i)=>bit('lu'+k+i,.62,()=>k==='w'?wreck():({c:CLOD,p:PLT,t:TRF})[k][i](mulb({c:31,p:57,t:83}[k]+i*7)));
// the cracks of the first moment: gaps in the ground, wide at the post and running out into nothing. [points, width at its beginning]
const CRK=[[[0,.13,-.05,.42,.06,.7,-.07,1.1,.05,1.5,-.06,1.95,.02,2.5],.075],[[-.03,.2,-.36,.27,-.55,.5,-.98,.56,-1.2,.86,-1.62,.92,-1.9,1.2],.062],[[.03,.2,.3,.34,.62,.4,.84,.7,1.05,1.06,1.36,1.4],.062],[[-.04,.8,-.32,.9,-.62,1.07,-.7,1.5,-1.02,1.78,-1.1,2.3],.05],[[.03,.78,.24,.9,.46,1.04,.6,1.5,.94,1.86,1.04,2.4],.05],
  [[-.55,.5,-.6,.8,-.86,1.05,-.88,1.4],.032],[[.62,.4,.72,.2,1.02,.17],.03],[[.84,.7,.8,1.02,1.02,1.32],.032],[[-.98,.56,-1.2,.42,-1.5,.44],.028],[[-.36,.27,-.5,.16,-.78,.15],.026]];
const crackA=k=>CRK.forEach(([a,w],j)=>{const n=a.length/2,q=clamp(k*1.25-(j>4?.3:0),0,1);if(q<=0)return;const A=[],B=[],E=[],m=(n-1)*4;for(let i=0;i<=m;i++){const t=i/m;if(t>q)break;const f=t*(n-1),c=Math.min(n-2,f|0),u=f-c,x=lerp(a[c*2],a[c*2+2],u),y=lerp(a[c*2+1],a[c*2+3],u),dx=a[c*2+2]-a[c*2],dy=a[c*2+3]-a[c*2+1],l=Math.hypot(dx,dy)||1,h=w*Math.pow(1-t/q,.75)*(.8+.45*Math.sin(i*2.7+j)),o=.012*Math.sin(i*4.1+j*2);A.push([x-dy/l*(h/2+o),y+dx/l*(h/2+o)]);B.unshift([x+dy/l*(h/2-o),y-dx/l*(h/2-o)]);E.push([x-dy/l*(h/2+o)+.012,y+dx/l*(h/2+o)+.014])}
    if(A.length<2)return;g.save();g.globalAlpha=.75;stk(PL(E.flat(),1),.9,'#e0b582');g.restore();const p=PL(A.concat(B).flat(),1);p.closePath();fl(p,'!#1c0f0a')});
// the tear: its edge on side s at depth y
const gapX=(s,y)=>{const J=GAP.J[s<0?0:1],R=GAP.q[s<0?0:1],f=clamp(y/.2,0,J.length-1.01),i=f|0;return s*(R+Math.min(1,R*3)*lerp(J[i],J[i+1],f-i)+Math.min(1,R*2)*.2*Math.max(0,y-.4)+(y>BOX[V.nm][3]-.25?9:0))},
  edgeL=s=>{const o=[];for(let y=.1;y<8;y+=.1)o.push([gapX(s,y),y]);return o},
  gapP=()=>{const p=PL(edgeL(1).concat(edgeL(-1).reverse()).flat(),1);p.closePath();return p},
  // the broken edge of what still stands: one sees how thick the bank is, and it crumbles
  rimA=()=>{for(const s of[-1,1]){const E=edgeL(s).filter(p=>p[1]<BOX[V.nm][3]-.3),n=E.length,off=(a,b)=>E.map(([x,y],i)=>[x-s*(a+b*Math.sin(i*1.9+s)),y+.03]),band=(a,b,c)=>{const p=PL(E.concat(off(a,b).reverse()).flat(),1);p.closePath();fl(p,c)};
      const q=PL(off(.15,.03).flat(),1);band(.15,.03,'#4c2a1d');stk(q,1);band(.075,.02,'#7b4630');stk(PL(E.flat(),1),.8)}};
const breakOff=()=>{const R=mulb(19),wide=V.nm==='w',w=SW/u/2+.7,x0=V.cx-w,x1=V.cx+w+.5,bot=Math.min(BOX[V.nm][3]+.1,SH/u-V.top+S.up+.6);LUM.length=0;Object.assign(GAP,{on:1,t:0,r:0,q:[0,0],J:[0,1].map(()=>Array.from({length:44},(_,i)=>.13*Math.sin(i*.9+R()*2)+(R()-.5)*.17))});
  const put_=(k,i,x,y,s,row)=>{const d=Math.abs(x),sd=x<0?-1:1,near=d<.55;LUM.push({k,i,x,y,s,m:R()<.5?-1:1,a:(R()-.5)*(k==='c'?1.2:.16),vx:near?sd*(.5+R()*1.1):-sd*(.15+R()*.4+.85*Math.min(d,3.4)),vy:near&&row<4?-(.7+1.5*R()):0,va:(near?sd:-sd)*(.9+R()*2.4)*(k==='c'?1:.8),w:tAt(sd,Math.max(0,d-.1))+R()*.05-row*.008,o:row})};
  let n=0;for(let x=x0+R()*.3;x<x1;x+=.6+R()*.2)put_('p',n++%3,x,.3+R()*.12,.92+R()*.2,0);for(let x=x0+.2+R()*.3;x<x1;x+=.58+R()*.2)put_('t',(n++*2)%3,x,.76+R()*.1,.95+R()*.2,1);
  for(let y=1.3,r=2;y<bot;y+=.46,r++)for(let x=x0+R()*.5;x<x1;){const big=R()<.42;put_('c',(n+++r)%5,x,y+(R()-.5)*.26,big?.78+R()*.42:.34+R()*.26,r);x+=big?.5+R()*.12:.24+R()*.12}LUM.push({k:'p',i:2,x:-1.08,y:.2,s:1.2,m:1,a:.06,vx:.15,vy:-2.9,va:2.7,w:.02,o:-2,sl:1});LUM.push({k:'w',i:0,x:-.75,y:.7,s:1,m:1,a:1.3,vx:.25,vy:-1.1,va:2.6,w:tAt(-1,.65),o:-1});LUM.sort((a,b)=>b.o-a.o||a.s-b.s)},
  gapStep=dt=>{if(!GAP.on)return;GAP.t+=dt;const t=GAP.t,was=GAP.r;if(GAP.on===1){GAP.q=[rAt(-1,t),rAt(1,t)];GAP.r=Math.min(...GAP.q);if(GAP.r>SW/u/2+2.6)GAP.on=2}
    for(const q of LUM){q.w-=dt;if(q.w>0||q.y>9)continue;if(!q.z){q.z=1;crumbs(q.x,q.y,q.k==='c'?1:2,.7);BITS.slice(-2).forEach(b=>{b.fl=99});if(R1()<.13)puffB(q.x,q.y+.1,rand(-.3,.3),-.2,.13+.05*R1(),.7)}q.vy+=15*dt;q.y+=q.vy*dt;q.x+=q.vx*dt;q.a+=q.va*Math.min(1,-q.w*7)*dt}},
  R1=Math.random,puffB=(x,y,vx,vy,r,T,dl)=>{puff(x,y,vx,vy,r,T,dl);DUS[DUS.length-1].c=1},
  lumps=()=>{for(const q of LUM){if(q.w>0||q.y>8.5||!q.z)continue;const c=lumB(q.k,q.i);g.save();g.translate(q.x,q.y);g.rotate(q.a);const s=q.s*(1+Math.min(.14,.05*Math.max(0,-q.w*3)));g.scale(s*q.m,s*(q.sl?lerp(.45,1,ease(clamp(-q.w/.09,0,1))):1));g.drawImage(c,-c.r,-c.r,2*c.r,2*c.r);g.restore()}};
