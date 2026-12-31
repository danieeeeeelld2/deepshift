// The place he lands in: a stretch of the old mine whose roof came down years ago. Behind the heap of stones there is light.
// gst_d, gst_l: every stone of the heap in a field of its own (as it lies there with the light behind it, and as the lamp shows it). W1.HEAP comes from start/src/0_heap.js
(()=>{const W=window.W1,H=W.HEAP;
// a layer of its own that counts from the same place as the picture (W.view.ox, oy: where 0,0 lies in it)
const LY=fn=>W.layer(()=>{g.translate(W.view.ox||0,W.view.oy||0);fn()});
// the light behind the heap: warm where the windows are, green further up, where the air of the great cave begins
const LC=y=>{const u=clamp(-y/6,0,1);return u<.3?mix('#ffd58a','#f3b45e',u/.3):u<.62?mix('#f3b45e','#a8a866',(u-.3)/.32):mix('#a8a866','#4f7f66',(u-.62)/.38)};W.LC=LC;
const R0=['#8a7462','#7d6c62','#93795f','#776a66','#857264','#8c7d6e'];
// one stone as it is, without any light on it
const plain=W.plainStone=(o,i)=>{const R=mulb(900+i*37),P=o.p,n=P.length/2,[cx,cy]=o.c,s=o.s,p=SP(P,.72);p._bb=bbOf(P);const c=mix(R0[i%6],'#7a6b66',R()*.5),bb=p._bb,w=bb[2]-bb[0],h=bb[3]-bb[1];
  inkSil(p,1.05);g.save();g.clip(p);fl(p,c);
  // its own round mass: lighter towards the upper left, darker below
  {const q=g.createRadialGradient(cx-w*.22,cy-h*.3,s*.05,cx-w*.1,cy-h*.12,Math.max(w,h)*.78);q.addColorStop(0,rgba(hi(c,.12),.95));q.addColorStop(.45,rgba(c,.6));q.addColorStop(1,rgba(sh(c,.24),.95));g.fillStyle=q;g.fillRect(bb[0]-.2,bb[1]-.2,w+.4,h+.4)}
  // its flat top, where dust and light come to lie: follows its own outline
  const at=a=>{let b=0,bd=-9;for(let k=0;k<n;k++){const d=(P[k*2]-cx)*Math.cos(a)/w+(P[k*2+1]-cy)*Math.sin(a)/h;if(d>bd){bd=d;b=k}}return[P[b*2],P[b*2+1]]};
  const a0=Math.PI+.12+R()*.4,a1=-.35-R()*.55,A=at(a0),B=at(a1),M=[lerp(A[0],B[0],.32+R()*.1),lerp(A[1],B[1],.35)+h*(.02+R()*.1)],N=[lerp(A[0],B[0],.72),lerp(A[1],B[1],.7)+h*(.0+R()*.12)];
  if(s>.34){fl(PL([A[0]-.1,A[1],M[0],M[1],N[0],N[1],B[0]+.1,B[1],B[0]+.2,bb[1]-.3,A[0]-.3,bb[1]-.3],1),rgba(hi(c,.16),.42));
    stk(SO([lerp(A[0],M[0],.12),lerp(A[1],M[1],.12),M[0],M[1],N[0],N[1],lerp(N[0],B[0],.8),lerp(N[1],B[1],.8)]),.5,rgba(sh(c,.3),.6))}
  // a side that has broken off
  if(s>.62&&R()<.8){const d=R()<.6?1:-1,E=at(d>0?.55+R()*.4:Math.PI-.55-R()*.4),F=d>0?N:M;fl(PL([F[0],F[1],F[0]+d*w*.03,lerp(F[1],E[1],.5),E[0]-d*w*.16,E[1],E[0]+d*.3,E[1]+.2,d>0?bb[2]+.2:bb[0]-.2,F[1]-.1],1),rgba(sh(c,.2),.34));stk(SO([F[0],F[1],F[0]+d*w*.04,lerp(F[1],E[1],.45),lerp(F[0]+d*w*.03,E[0]-d*w*.16,.8),lerp(F[1],E[1],.86)]),.5,rgba(sh(c,.32),.6))}
  // a crack in one stone out of three: it begins at the edge, breaks off in corners and is gone further in
  if(s>.42&&R()<.36){const e=at(R()*TAU),dx=cx-e[0],dy=cy-e[1],l=.5+R()*.5,k=(R()-.5)*.5,X=(u,v)=>[e[0]+dx*l*u-dy*l*v*k,e[1]+dy*l*u+dx*l*v*k],q=[X(0,0),X(.3,.5),X(.46,.3),X(.8,.9),X(1,.75)],z=[.017,.012,.012,.007,.001],m=.75+.5*Math.min(1.2,s),L=[],T=[];
    q.forEach(([x,y],a)=>{const b=q[Math.max(0,a-1)],c_=q[Math.min(4,a+1)],tx=c_[0]-b[0],ty=c_[1]-b[1],tl=Math.hypot(tx,ty)||1;L.push(x-ty/tl*z[a]*m,y+tx/tl*z[a]*m);T.unshift(y-tx/tl*z[a]*m);T.unshift(x+ty/tl*z[a]*m)});
    const f=PL([...L,...T],1);f.closePath();g.save();g.translate(.012,.017);fl(f,rgba(hi(c,.18),.42));g.restore();fl(f,rgba(sh(c,.42),.9))}
  // small chips and grains, never in rows
  const m=Math.round(s*s*13);for(let k=0;k<m;k++){const a=R()*TAU,z=Math.sqrt(R())*.46,x=cx+Math.cos(a)*z*w,y=cy+Math.sin(a)*z*h,r=.009+R()*R()*.034;fl(EL(x,y,r*(1.2+R()),r,R()*3),R()<.62?rgba(sh(c,.26),.4):rgba(hi(c,.2),.42))}
  // moss on the shoulders of a few, thin and patchy, hanging over the edge a little
  if(o.m){const K=[];for(let k=0;k<n;k++){const x=P[k*2],y=P[k*2+1];if(y<cy-h*.2&&x>bb[0]+w*o.m[0]&&x<bb[0]+w*o.m[1])K.push([x,y])}K.sort((a,b)=>a[0]-b[0]);if(K.length>3){const q=[],L=[];K.forEach(([x,y],k)=>{q.push(x,y-.06);const e=Math.sin(Math.PI*k/(K.length-1))**.6;L.push([x+(R()-.5)*.05,y+(.05+R()*.13)*e])});const f=[...q];for(let k=L.length-1;k>=0;k--)f.push(...L[k]);const b=SP(f,.8);fl(b,'#66704a');g.save();g.clip(b);for(let k=0;k<K.length*2;k++){const[x,y]=K[R()*K.length|0];fl(EL(x+(R()-.5)*.1,y+R()*.09,.02+R()*.03,.014+R()*.016,R()),R()<.5?'#7d8757':'#525b3e')}g.restore()}}
  g.save();g.globalAlpha=.3;g.fillStyle=brushPat();g.fillRect(bb[0]-.2,bb[1]-.2,w+.4,h+.4);g.restore();g.restore();ink(p,1.05);return p};
// the light that comes round its edges out of the gaps beside it
const rim=(o,V,k)=>{const P=o.p,near=V.filter(v=>{for(let i=0;i<P.length;i+=2)if(Math.hypot(P[i]-v[0],P[i+1]-v[1])<v[2]+.34)return 1;return 0});if(!near.length)return;const p=SP(P,.72);
  const L=(w,b,a,fn)=>{const c=LY(()=>{g.save();g.clip(p);g.lineWidth=w*2;g.lineJoin='round';near.forEach(v=>{const q=g.createRadialGradient(v[0],v[1],v[2]*.5,v[0],v[1],v[2]+fn);q.addColorStop(0,rgba(hi(LC(v[1]),.12),a));q.addColorStop(.55,rgba(LC(v[1]),a*.7));q.addColorStop(1,rgba(LC(v[1]),0));g.strokeStyle=q;g.stroke(p)});g.restore()});W.put(c,{op:'screen',blur:b*W.view.u});if(b){}};
  L(.13,.03,.24*k,.5);L(.06,.01,.6*k,.42);L(.026,0,.95*k,.36)};W.rimStone=rim;
// the whole heap, for a look at it. lit: with the lamp on it
const heap=W.heapAll=(lit)=>{const V=H.v,A=W.view;H.S.forEach((o,i)=>{const L=LY(()=>{plain(o,i)});if(lit)W.lit(L,'#ffffff',[]);else W.lit(L,lit?'#fff':'#4a3748',V.map(v=>[v[0]+A.ox,v[1]+A.oy,v[2]*2.2+.45,LC(v[1]),.3]));g.save();
  // it throws its shade on the ones behind it
  {const S=LY(()=>{const p=SP(o.p,.72);fl(p,'#140a10')});g.save();g.globalCompositeOperation='source-atop';W.put(S,{op:'source-atop',a:.55,blur:.06*A.u,x:.035,y:.06});g.restore()}
  W.put(L);if(!lit)rim(o,V,1);g.restore()})};
// ---- the stones one by one, each in a field of its own; where the fields lie is worked out the same way in the game (heapCells in start/src/7_gallery.js)
const cells=low=>{const W0=10,L=H.S.map((o,i)=>{const b=bbOf(o.p);return{i,b,w:b[2]-b[0]+.2,h:b[3]-b[1]+.2,l:o.c[1]>-3.2}}).filter(c=>c.l===low).sort((a,b)=>b.h-a.h||a.i-b.i),o={};let x=0,y=0,r=0;L.forEach(c=>{if(x+c.w>W0){x=0;y+=r;r=0}o[c.i]=[x,y,c.w,c.h,c.b[0]-.1,c.b[1]-.1];x+=c.w;r=Math.max(r,c.h)});o.H=Math.ceil((y+r)*100)/100;return o},CL_={heap_a:cells(true),heap_b:cells(false)};
// heap_a: the ones he can reach and those round them, sharp; heap_b: the big ones high up in the dark
for(const n in CL_)W.pic(n,{w:10,h:CL_[n].H,u:80},()=>{const v=W.view,C=CL_[n];H.S.forEach((o,i)=>{if(!C[i])return;const[x,y,w,h,a,b]=C[i];v.ox=x-a;v.oy=y-b;
  const L=LY(()=>{plain(o,i)});W.lit(L,'#4c3a4a',H.v.map(q=>[q[0]+v.ox,q[1]+v.oy,q[2]*2.2+.45,LC(q[1]),.3]));g.save();g.beginPath();g.rect(x,y,w,h);g.clip();W.put(L);rim(o,H.v,1);g.restore()})});
// ---- the rest of the place, cut open like the earth he has just fallen through. CAV: the edge of the hollow, from the ground on the left over the shaft and the roof to the rock on the right
// (KIT: the same place once more, for the kitchen: the rock on the right stands KIT further off, so that there is room beside the kettle)
const KIT=+(W.KIT||0),CAV=KIT?W.CAVE.map((v,i)=>i%2||W.CAVE[i]<10?v:v+KIT):W.CAVE;
const FL_=.52,VB=[-1.6,-9.8,17.6,4.8];
const edgeAt=(P,k)=>{const n=P.length/2,o=[];for(let i=0;i<n;i++){const a=Math.max(0,i-1),b=Math.min(n-1,i+1),dx=P[b*2]-P[a*2],dy=P[b*2+1]-P[a*2+1],l=Math.hypot(dx,dy)||1,z=k(P[i*2],P[i*2+1],i);o.push(P[i*2]-dy/l*z,P[i*2+1]+dx/l*z)}return o};
// behind him on the left the roof has held: the old wall, and the shaft that goes up in it
const back=()=>{const p=rectP(-1.4,-11.6,6.4,.2);p._bb=[-1.4,-11.6,6.4,.2];W.rock(p,'#84705f',41,{f:1.4,noink:1,stones:.05,peb:1.1})};
// the ground: trodden earth with flat stones in it, a little brighter at its front edge
const ground=()=>{// its back edge is where the rock broke off: once the stones are gone one sees that he stands on a ledge
  const RB=mulb(23),E=[];for(let x=3.2;x<=16.4;x+=.16+RB()*.42)E.push(x,-.03+(RB()-.55)*.085);const q=new Path2D();q.moveTo(-1.6,-.02);q.lineTo(3.2,-.02);{const s=E;for(let k=0;k<s.length;k+=2)q.lineTo(s[k],s[k+1])}q.lineTo(17.8,-.02);q.lineTo(17.8,FL_+.3);q.lineTo(-1.6,FL_+.3);q.closePath();q._bb=[-1.6,-.1,17.8,.82];
  fl(q,W.lg(0,-.05,0,FL_,[[0,'#6a554c'],[.12,'#5d4a45'],[.45,'#75604f'],[1,'#93796a']]));g.save();g.clip(q);const R=mulb(12);
  for(let i=0;i<34;i++){const y=.08+R()*.4,x=-1+R()*18,w=.16+R()*.34,h=w*(.16+.1*R()),P=[];for(let k=0;k<8;k++){const a=k/8*TAU,z=.8+R()*.3;P.push(x+Math.cos(a)*w*z,y+Math.sin(a)*h*z)}const f=SP(P);fl(f,R()<.5?rgba('#a08876',.5):rgba('#4c3c38',.42));if(R()<.5)stk(SO([x-w*.7,y+h*.5,x,y+h*.95,x+w*.7,y+h*.45]),.45,rgba('#3a2a28',.6))}
  for(let i=0;i<260;i++){const r=.008+R()*.02;fl(EL(-1.2+R()*18.4,.02+R()*.48,r*2,r),R()<.6?'rgba(48,34,32,.45)':'rgba(196,168,142,.35)')}
  // cracks that run in from the broken edge
  [[4.6,.13,.05],[6.9,-.1,.09],[8.3,.12,.07],[10.6,.16,.06],[12.4,-.14,.08],[13.9,.1,.05]].forEach(([x,a,b])=>stk(PL([x,-.05,x+a*.5,.03,x+a*.3,.09,x+a,.09+b],1),.6,'#3a2a28'));
  g.globalAlpha=.3;g.fillStyle=brushPat();g.fillRect(-1.6,-.1,19.4,.95);g.restore();
  g.save();g.beginPath();g.rect(3.2,-.3,13.2,.4);g.clip();ink(PL(E,1),1.05);g.restore()};
// what came down with him: earth, a few pieces of the garden, and what was left of the hammer
const mound=()=>{const R=mulb(4),P=[1.25,.2,1.42,.02,1.72,-.13,2.05,-.27,2.42,-.33,2.85,-.3,3.2,-.17,3.5,-.03,3.72,.12,3.78,.22,2.5,.3];const p=SP(P,.7);p._bb=[1.2,-.36,3.8,.32];cel(p,'#6b4c39',{sd:.1,lw:1});g.save();g.clip(p);for(let i=0;i<46;i++){const x=1.3+R()*2.5,y=-.3+R()*.55,r=.012+R()*.03;fl(EL(x,y,r*1.4,r,R()*3),R()<.55?'rgba(58,38,28,.6)':'rgba(158,122,92,.6)')}g.restore();ink(p,1);
  // pieces of turf, each with its own blades
  [[1.62,-.02,.2,-.3],[3.2,-.06,.24,.34],[2.72,.16,.17,.1]].forEach(([x,y,r,a],i)=>tf(x,y,1,()=>{const q=SP([-r*1.2,-.02,-r*.6,-r*.5,r*.5,-r*.52,r*1.2,-.03,r*.8,r*.5,-r*.2,r*.6,-r*.95,r*.36]);cel(q,'#6b4c39',{sd:.04,lw:.95});const R=mulb(60+i),L=[];for(let k=0;k<9;k++){const u=k/8,X=lerp(-r*1.12,r*1.12,u),h=.09+R()*.1,d=(u-.5)*.16+(R()-.5)*.08,Y=-r*.5*Math.sin(Math.PI*clamp(u,.08,.92))-.0;L.push([X,Y,X+d,Y-h])}
    const G=new Path2D();G.moveTo(-r*1.24,.03);L.forEach(([X,Y,x1,y1],k)=>{G.lineTo(X-.035,Y+.01);G.quadraticCurveTo(X-.02+(x1-X)*.3,Y-(Y-y1)*.6,x1,y1);G.quadraticCurveTo(X+.03+(x1-X)*.4,Y-(Y-y1)*.45,X+.035,Y+.012)});G.lineTo(r*1.24,.03);G.quadraticCurveTo(0,-r*.1,-r*1.24,.03);G.closePath();cel(G,'#7f9a4e',{sd:.03,lw:.85})},a));
  tf(3.32,-.24,1,()=>{cord(SO([0,.05,.03,-.09,.01,-.2]),.02,'#6f8a44');for(let k=0;k<5;k++)cel(tfP(EL(0,-.055,.034,.05),.01,-.22,k/5*TAU+.3),'#e9e2cf',{sd:0,lw:.6});fl(CIR(.01,-.22,.03),'#e0b04c')},.2);
  tf(1.98,-.26,1,()=>{cord(PL([-.05,.12,.33,-.2],1),.062,'#a9774a');cel(cornerP2([.3,-.3,.5,-.13,.44,-.02,.36,-.1,.3,-.02,.24,-.12,.18,-.14]),'#8f5a3e',{sd:.04,lw:.95})},-.3)};
const tfP=(p,x,y,a)=>{const q=new Path2D();q.addPath(p,new DOMMatrix().translate(x,y).rotate(a*57.3));return q},cornerP2=L=>{const p=PL(L,1);p.closePath();return p};
// the last prop of the old gallery that still stands: it holds the corner where the roof has not come down
const prop=()=>{const L=[[3.86,.5],[3.88,-1.2],[3.84,-2.6],[3.87,-4.62]],q=cornerP2([3.72,.5,3.735,-.9,3.71,-1.5,3.74,-2.6,3.725,-3.7,3.74,-4.62,4.03,-4.62,4.02,-3.4,4.05,-2.5,4.03,-1.3,4.06,-.4,4.05,.5]);q._bb=[3.7,-4.7,4.1,.55];cel(q,'#8d6446',{sd:.09,lw:1.05});g.save();g.clip(q);
  stk(SO([3.8,.4,3.81,-.6,3.79,-1.4]),.5,'#5f3f2a');stk(SO([3.95,-.2,3.96,-1.5,3.93,-2.4,3.95,-3.1]),.5,'#5f3f2a');stk(SO([3.83,-2.1,3.82,-3.0,3.84,-4.1]),.5,'#5f3f2a');fl(EL(3.88,-1.85,.035,.07),'#5f3f2a');stk(SO([3.84,-1.7,3.8,-1.85,3.83,-2.02]),.45,'#5f3f2a');
  // where it has begun to give under the weight: splinters along a long crack
  fl(PL([4.06,-3.0,3.96,-2.86,3.9,-2.72,3.94,-2.7,4.0,-2.78,4.07,-2.86],1),'#3b2518');g.restore();ink(q,1.05);
  // the piece of beam between it and the roof
  const h=cornerP2([3.3,-4.93,3.32,-4.63,3.9,-4.58,4.46,-4.62,4.5,-4.78,4.42,-4.96,3.9,-4.9]);cel(h,'#96704c',{sd:.05,lw:1.05});g.save();g.clip(h);stk(SO([3.38,-4.76,3.9,-4.72,4.4,-4.76]),.5,'#6a4730');g.restore();
  cel(cornerP2([3.6,.42,4.18,.44,4.14,.58,3.64,.57]),'#7d583c',{sd:.03,lw:.95})};
const GLIT=v=>[[2.5+v.ox,-.1+v.oy,2.2,'#eef0da',.62,.8],[9.5+v.ox,.1+v.oy,7.6,'#ffb860',.42,.2]];
W.pic('gal_w',{w:7.2,h:11.6,u:60},()=>{const v=W.view;v.ox=1.6;v.oy=11.5;const L=LY(back);W.lite(L,[[0,'#6a4a3a'],[.38,'#5c4240'],[.6,'#4c3a46'],[1,'#4a3844']],[[2.5+v.ox,-6.2+v.oy,2.6,'#e8a060',.5],[2.5+v.ox,.1+v.oy,2.8,'#dfe0c8',.5,1.1]]);const c=L.getContext('2d');c.save();c.globalCompositeOperation='destination-out';const gp=new Path2D(),P=sampleSO([4.2,.2,4.05,-.8,4.3,-1.6,4.1,-2.6,4.4,-3.6,4.15,-4.6,4.4,-5.4,4.7,-7,4.7,-9,4.7,-11.7],1);gp.moveTo(P[0],P[1]);for(let i=2;i<P.length;i+=2)gp.lineTo(P[i],P[i+1]);gp.lineTo(18,-11.7);gp.lineTo(18,.2);gp.closePath();c.fill(gp);c.restore();W.put(L)});
W.pic('gal_g',{w:19.2,h:1.7,u:70},()=>{const v=W.view;v.ox=1.6;v.oy=.75;const L=LY(()=>{ground();mound()});W.lit(L,'#54424e',GLIT(v));W.put(L)});
// in front: the rock one sees cut through, with the hollow left open
const lipP=()=>{const R=mulb(77),o=[];for(let x=-1.6;x<=17.8+KIT;x+=.3+R()*.35)o.push(x,FL_+(R()-.5)*.045);return o};
const hollowP=()=>{const S=sampleSO(CAV,1),p=PL(S,1),LP=lipP();p.lineTo(15.14+KIT,FL_+.02);for(let i=LP.length-2;i>=0;i-=2)if(LP[i]>.7&&LP[i]<15.1+KIT)p.lineTo(LP[i],LP[i+1]);p.lineTo(.6,FL_+.02);p.closePath();return p};
const cut=()=>{g.fillStyle=W.lg(0,-9.6,0,5.2,[[0,'#5a4236'],[.3,'#4a3836'],[.64,'#5c4438'],[.74,'#54403a'],[1,'#382a2e']]);g.fillRect(-1.7,-11.6,21+KIT,17.6);
  [[-8.6,.8,'#7a5842',.3],[-6.9,.5,'#33262a',.4],[-4.6,1.0,'#6d5040',.3],[-2.3,.5,'#33262a',.36],[.9,.42,'#7c5a42',.36],[1.8,.7,'#2f2428',.42],[3.1,.8,'#6a4c3e',.3]].forEach(([y,t,c,a],i)=>{const w=earthWave(-2,19.8+KIT,1.5,y,131+i*17,.45,.14,.5),v=earthWave(-2,19.8+KIT,1.3,y+t,177+i*13,.45,.18,.5);fl(waveBand(w,v),rgba(c,a))});
  const R=mulb(5);for(let i=0;i<1060;i++){const r=.01+R()*.026;fl(EL(-1.4+R()*(18.8+KIT),-11.3+R()*17,r*1.6,r,R()*3),R()<.6?'rgba(26,18,22,.4)':'rgba(190,150,124,.22)')}
  for(let i=0;i<92;i++){const r=.01+R()*.026;fl(EL(17.4+KIT+R()*1.8,-11.3+R()*17,r*1.6,r,R()*3),R()<.6?'rgba(26,18,22,.4)':'rgba(190,150,124,.22)')}
  // stones that sit in the earth, few and none near the edge: broken ones like those of the heap, each with a hollow of its own
  [[-.45,-6.2,.44],[-.72,-2.4,.32],[4.22,-7.55,.36],[4.36,-9.8,.3],[2.7,1.75,.4],[6.6,2.5,.52],[9.7,1.42,.3],[12.4,2.7,.56],[15.5,1.45,.4],[.9,3.1,.52],[8.7,3.75,.4],[16.7,-2.6,.4],[16.6,-6.2,.5],[14.5,3.8,.36],[18.35,-4.3,.34],[18.0,.7,.46],[18.2,-8.7,.4]].forEach(([x,y,r],i)=>{if(KIT&&x>16)x+=KIT*(y===-6.2?1.1:.8);if(KIT&&x===15.5){x=16.3;y=1.7}const R=mulb(340+i*7),n=6+(R()*2|0),a0=R()*TAU,P=[],w=1.18+R()*.3,h=.74+R()*.2,k=(R()-.5)*.7;for(let j=0;j<n;j++){const a=a0+(j+(R()-.5)*.45)/n*TAU,q=r*(.86+R()*.3),X=Math.cos(a)*q*w,Y=Math.sin(a)*q*h;P.push([X,Y])}
    // sharp corners stay corners: every point is cut off a little and nothing between them is rounded
    const Q=[];P.forEach(([X,Y],j)=>{const A=P[(j+n-1)%n],B=P[(j+1)%n],z=.12+R()*.1;Q.push(x+(X+(A[0]-X)*z)*Math.cos(k)-(Y+(A[1]-Y)*z)*Math.sin(k),y+(X+(A[0]-X)*z)*Math.sin(k)+(Y+(A[1]-Y)*z)*Math.cos(k),x+(X+(B[0]-X)*z)*Math.cos(k)-(Y+(B[1]-Y)*z)*Math.sin(k),y+(X+(B[0]-X)*z)*Math.sin(k)+(Y+(B[1]-Y)*z)*Math.cos(k))});
    W.plainStone({p:Q,c:[x,y],s:r*1.5},i+3)});
  g.globalAlpha=.28;g.fillStyle=brushPat();g.fillRect(-1.7,-11.6,21+KIT,17.6);g.globalAlpha=1};
// the thickness of the rock along the edge: the side one looks at
const cheek=()=>{const R=mulb(31),o=edgeAt(CAV,(x,y,i)=>-(.13+.14*R())),q=[];for(let i=o.length-2;i>=0;i-=2)q.push(o[i],o[i+1]);const b=SP([...CAV,...q],.7);fl(b,W.lg(0,-9.6,0,.4,[[0,'#8a644c'],[.45,'#74564a'],[1,'#8a6650']]))};
W.pic(KIT?'kit_f':'gal_f',{w:20.8+KIT,h:17.2,u:60},()=>{const v=W.view;v.ox=1.6;v.oy=11.4;
  const M=LY(()=>{cut();cheek()});W.lite(M,[[0,'#5e4640'],[.6,'#4e3c42'],[.69,'#5a444a'],[.82,'#40323c'],[1,'#33282f']],[[9+v.ox,-1+v.oy,7.4,'#ffbf70',.4],[2.5+v.ox,-6.4+v.oy,2.6,'#e8a860',.42],[9+v.ox,.7+v.oy,7,'#ffbf70',.35,.12]]);
  const c=M.getContext('2d');c.save();c.globalCompositeOperation='destination-out';{const h=hollowP();c.fill(h)}c.restore();
  W.put(M);g.translate(v.ox,v.oy);
  // a thin warm edge where the light of the gaps reaches the rock
  g.save();g.globalCompositeOperation='source-atop';g.globalCompositeOperation='screen';[[.05,.22],[.02,.4]].forEach(([w,a])=>{g.lineWidth=w;g.lineJoin='round';const q=g.createRadialGradient(9,-1.5,1,9,-1.5,9);q.addColorStop(0,rgba('#ffc878',a));q.addColorStop(.7,rgba('#ffb860',a*.6));q.addColorStop(1,rgba('#ffb860',0));g.strokeStyle=q;g.stroke(SO(edgeAt(CAV,()=>-.045)))});g.restore();g.translate(-v.ox,-v.oy);
  {const L=LY(prop);W.lit(L,'#4e3a42',[[4.9+v.ox,-1+v.oy,2.4,'#ffc878',.62],[2.6+v.ox,-2+v.oy,1.8,'#dfe6cf',.2]]);W.rim(L,1,0,.05,'#ffd58c',.8);W.put(L)}});
W.pic('gal_look',{w:5.55,h:12,u:70},()=>{const v=W.view,im=W.img,cx=+(W.CX||0),GY_=8.3,D=(n,x,y,w,h,f)=>{const o=f===undefined?-cx:-(cx+2.775)*f-8*(1-f)+2.775+.5;im[n]&&g.drawImage(im[n],x+o,y+GY_,w,h)};
  D('view_far',0,-10.4,15,11.2,.25);D('view_mid',0,-10.4,15,11.2,.5);D('gal_w',-1.6,-11.5,7.2,11.6);D('gal_g',-1.6,-.75,19.2,1.7);
  g.save();g.translate(-cx,GY_);if(im.heap_a){H.S.forEach((o,i)=>{const n=CL_.heap_a[i]?'heap_a':'heap_b',[x,y,w,h,a,b]=CL_[n][i],q=im[n],k=q.naturalWidth/10;g.save();g.globalCompositeOperation='source-atop';g.shadowColor='rgba(18,9,14,.8)';g.shadowBlur=.07*70*W.D;g.shadowOffsetX=4000+.03*70*W.D;g.shadowOffsetY=.06*70*W.D;g.drawImage(q,x*k,y*k,w*k,h*k,a-4000/70/W.D,b,w,h);g.restore();g.drawImage(q,x*k,y*k,w*k,h*k,a,b,w,h)})}g.restore();
  D('gal_f',-1.6,-11.4,20.8,17.2);g.save();g.translate(-cx,GY_);W.me(+(W.MX||3.4),.1,.98,{tool:'pick'});g.restore()});
W.pic('heap_look',{w:10.6,h:8.4,u:110},()=>{W.view.ox=-3.7;W.view.oy=7.6;g.translate(-3.7,7.6);heap(0);g.globalCompositeOperation='destination-over';g.fillStyle=W.lg(0,-7.6,0,.8,Array.from({length:12},(_,i)=>[i/11,'!'+LC(-7.6+8.4*i/11)]));g.fillRect(3,-8,12,9);g.globalCompositeOperation='source-over'});
})();1
