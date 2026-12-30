// The garden with the post, painted beforehand hour by hour (dawn, morning, noon, evening, dusk), so that a phone has nothing but pictures to lay down. Second hand: an old man's private war with a post.
// A place is counted from the post: x 0 is its middle, y 0 the line where the path begins. Two shapes: t for an upright phone, w for a wide screen. BOX says what each picture shows.
//   sky_<shape>_<hour>    the sky with its strokes and the light of the sun round the page's own disc, small, because there is no edge in it
//   land_<shape>_<hour>   clouds, hills, tangle, path, bank, fence, bed, hut. Hour 5 ends where the path is cut off
//   earth_<shape>         the earth cut open, under hour 5
//   tree_<hour>           the old apple tree in front of the fence, on its own, so that it can sway round its foot (TX, 0). The apple at (-1.72,-2.62) is drawn by the page
//   pick_<hour>           the two pickets beside the post, which can jump
(()=>{const W=window.W1,P=W.postKit,{only,cast,rim,picket}=P,PI=Math.PI;
const BOX=W.BOX={t:[-2.6,-3.2,2.6,4],w:[-8.4,-4.9,8.4,3.2],tree:[-5.75,-4.25,-1.05,.3],pick:[-.75,-.95,.75,.15],earth_t:[-2.6,.1,2.6,7.4],earth_w:[-8.4,.1,8.4,5.2],sky_t:[-2.6,-5.4,2.6,0],sky_w:[-8.4,-5,8.4,0],x:[-24,-2.6,24,.5],xt:[-6.4,-2.6,6.4,.5],sky_x:[-24,-5,24,0]},U_={t:100,w:60,tree:90,pick:100,x:36,xt:60};
// (x, xt: the same evening seen from very far away, as wide as the title of the game under it needs it: start/paint/title.js. EX: how far the hills and the hedge reach)
let EX=9.4;const FAR_=nm=>nm[0]==='x',WIDE=nm=>nm!=='t';
const TX=-3.6,ROOTX=-3.05;
/* ================= the hours =================
   sun: where the page draws the disc. sky: [y, colour]. r1 r2 r3: far ridge, hills, near slope [colour above, below], t2 t3 the trees on them. amb: the light in the shade, sl: the sun on things [how far, colour, how much], fr: how much deeper the front is,
   dr: how much the light of the leaves comes from the disc itself and not from above, lf: the leaves in the light and how strongly. sh: a shade on the path [to the side, to the front, how strong, how soft, colour] */
const HRS=[
  {sun:[-2.55,-1.86],sky:[[-4.9,'#7d93b2'],[-3.9,'#9aa9bc'],[-3.1,'#c6bcb4'],[-2.4,'#efc6a0'],[-1.7,'#ffd592'],[-.9,'#ffe9b8']],gl:[4.4,'#ffdf9e',1],
   cl:[[1.2,-2.66,1.5,.09,3,.6],[2.7,-2.42,2.1,.09,5,.6],[-6.2,-2.75,2.2,.1,6,.6],[5.9,-2.75,2.3,.1,9,.6]],cc:['#dfb09c','#f8d3aa'],
   r1:['#b3aab0','#f4cfa2'],r2:['#a39c94','#f1cfa0'],r3:['#8b8d76','#dec090'],t2:'#968f8c',t3:'#76796a',mist:['#ffe2b4',.7],
   amb:'#a3abc0',sl:[5.2,'#ffc985',1],fr:.95,dr:.92,lf:['#c3b257',1.2,3.8],rim:['#ffe9b8',.6],sh:[1.1,.12,.5,1.4,'#4c4a6c']},
  {sun:[-1.33,-2.72],sky:[[-4.9,'#6b9fc0'],[-3.7,'#8dbcd2'],[-2.7,'#bfd8dc'],[-1.9,'#e4e8d6'],[-1.0,'#f5efd2']],gl:[2.6,'#fff8de',.72],
   cl:[[1.05,-2.9,1.3,.17,3,.85],[2.9,-3.3,1.5,.19,5,.8],[-5.9,-3.35,1.9,.2,6,.85],[6.2,-2.9,1.8,.2,9,.85],[.4,-2.2,.9,.08,8,.6]],cc:['#d3dcd3','#f7f4e2'],
   r1:['#a5bdbf','#d9e2d0'],r2:['#9cb193','#d2dab6'],r3:['#849c68','#b3be86'],t2:'#8aa181',t3:'#6b8456',mist:['#f3f3dc',.24],
   amb:'#eef0ea',sl:[4,'#fff0cc',.12],fr:.95,dr:.55,lf:['#b9c06a',1,9],rim:['#fffbe2',.5],sh:[.34,.13,.4,.9,'#4c4a6c']},
  {sun:[0,-3.05],sky:[[-4.9,'#6fb0d0'],[-3.7,'#94cade'],[-2.7,'#c3e0e2'],[-1.9,'#e4eedd'],[-1.0,'#f6f3da']],gl:[2.8,'#fffbe8',.82],
   cl:[[1.9,-2.75,1.7,.12,3,.7],[-5.7,-3.0,1.9,.15,6,.75],[5.8,-3.3,2.0,.16,9,.75]],cc:['#dfe3d2','#fbf8e6'],
   r1:['#a9c6cb','#dfe9d6'],r2:['#a5bd8c','#dde3b4'],r3:['#8fab62','#c4ce86'],t2:'#97aa80',t3:'#788f56',mist:['#fbf6dc',.22],
   amb:'#fbf5e8',sl:[4,'#fff4d8',.04],fr:.96,dr:.35,lf:['#bcc268',1,9],rim:['#fffdf0',.5],sh:[.02,.1,.42,.6,'#4c4a6c']},
  {sun:[1.0,-2.42],sky:[[-4.9,'#7391b4'],[-3.9,'#a9b0b8'],[-3.1,'#e0c3a0'],[-2.4,'#fbcd84'],[-1.6,'#ffd685'],[-.9,'#ffe19c']],gl:[3.3,'#ffd98f',.62],
   cl:[[-.9,-2.75,1.5,.09,3,.65],[2.7,-2.95,2.0,.12,5,.7],[-6.0,-3.0,2.2,.12,6,.7],[6.0,-2.5,2.2,.1,9,.7]],cc:['#c79f78','#f8d69a'],
   r1:['#c3a694','#f6cc92'],r2:['#b99c6c','#f0c67f'],r3:['#9b8d4e','#d6b266'],t2:'#a08c5e',t3:'#7d7543',mist:['#ffdf9e',.3],
   amb:'#e2cab0',sl:[5,'#ffc470',.62],fr:.93,dr:.8,lf:['#d3b356',1.1,5],rim:['#fff0c0',.55],sh:[-.6,.12,.45,.9,'#4c4a6c']},
  {sun:[1.0,-1.74],sky:[[-4.9,'#5a6890'],[-3.9,'#76749a'],[-3.2,'#a07f96'],[-2.5,'#d58f80'],[-1.9,'#f3ac70'],[-1.4,'#ffca7e'],[-.9,'#ffd994']],gl:[3.7,'#ffc47a',.86],
   cl:[[-.9,-2.72,1.9,.09,3,.8],[2.5,-2.62,2.1,.1,5,.8],[.2,-3.25,1.3,.06,8,.5],[-6.0,-2.9,2.5,.12,6,.8],[5.9,-3.05,2.4,.12,9,.8],[-10.8,-2.6,2.0,.1,11,.8],[-15.6,-2.86,2.6,.12,12,.8],[-20.9,-2.55,2.0,.09,13,.8],[10.7,-2.66,2.2,.1,14,.8],[15.4,-2.9,2.6,.12,15,.8],[20.8,-2.62,2.1,.1,16,.8]],cc:['#a86f80','#f2a274'],
   r1:['#a5808a','#eaa67a'],r2:['#8a6a74','#d88f68'],r3:['#6d5661','#aa7058'],t2:'#7b606c',t3:'#584754',mist:['#ffc58a',.3],
   amb:'#b0909c',sl:[4.6,'#ffae62',.8],fr:.95,dr:.92,lf:['#d99a4e',1.2,4.2],rim:['#ffc684',.6],sh:[-.25,.3,.55,.8,'#5a3a5c']}];
/* ================= the hand ================= */
const spl=(A,N)=>{const n=A.length,o=[];for(let i=0;i<n-1;i++){const a=A[Math.max(0,i-1)],b=A[i],c=A[i+1],d=A[Math.min(n-1,i+2)];for(let k=0;k<N;k++){const t=k/N;o.push(b.map((_,j)=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t)))}}o.push(A[n-1].slice());return o};
// a limb, a pole, a stem: its middle line with its thickness at every place [x,y,r]…, uneven as wood is
const tube=(A,seed,ro)=>{const Q=spl(A,6),R=mulb(seed),L=[],B=[];let wa=0,wb=0;Q.forEach(([x,y,r],i)=>{const a=Q[Math.max(0,i-1)],b=Q[Math.min(Q.length-1,i+1)];let dx=b[0]-a[0],dy=b[1]-a[1];const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;wa=wa*.55+(R()-.5)*ro;wb=wb*.55+(R()-.5)*ro;L.push(x-dy*r*(1+wa),y+dx*r*(1+wa));B.unshift(x+dy*r*(1+wb),y-dx*r*(1+wb))});return SP(L.concat(B),.9)};
// several limbs as one piece of wood: one outline, three plain tones that turn away from the light. T: [middle line, seed, roughness]…
const wood=(T,c,dir)=>{const ro=v=>v===undefined?.16:v,ps=T.map(([A,s,r])=>tube(A,s,ro(r))),U=new Path2D(),[lx,ly]=dir,off=k=>T.map(([A,s,r])=>tube(A.map(([x,y,q])=>[x-lx*q*k,y-ly*q*k,q]),s,ro(r)));ps.forEach(p=>U.addPath(p));
  g.save();g.lineJoin=g.lineCap='round';g.strokeStyle=OUT;g.lineWidth=OLW/K*1.42;ps.forEach(p=>g.stroke(p));ps.forEach(p=>fl(p,hi(c,.06)));g.clip(U);off(.22).forEach(p=>fl(p,c));off(1.02).forEach(p=>fl(p,sh(c,.1)));g.globalAlpha*=.3;g.fillStyle=brushPat();g.fill(U);g.restore();return U};
// the grain runs along the limb
const grain=(A,seed,n,c,m)=>{const Q=spl(A,6),N=Q.length-1,R=mulb(seed);for(let i=0;i<n;i++){const f=-.62+1.24*((i*.618+R()*.2)%1),a=R()*.8,b=Math.min(.97,a+.1+R()*.2),pt=[];for(let k=0;k<=3;k++){const u=lerp(a,b,k/3)*N,j=Math.min(N-1,u|0),q=u-j,E=Q[j],F=Q[j+1],r=lerp(E[2],F[2],q),dx=F[0]-E[0],dy=F[1]-E[1],l=Math.hypot(dx,dy)||1,v=f+(R()-.5)*.14;pt.push(lerp(E[0],F[0],q)-dy/l*r*v,lerp(E[1],F[1],q)+dx/l*r*v)}stk(SO(pt),m||.42,c)}};
const knot=(x,y,rx,ry,a,c)=>tf(x,y,1,()=>{fl(EL(0,0,rx*1.45,ry*1.35),rgba(sh(c,.16),.75));fl(EL(0,0,rx,ry),sh(c,.34));stk(SO([-rx*1.7,ry*.5,-rx*1.5,-ry*.8,0,-ry*1.6,rx*1.5,-ry*.8,rx*1.75,ry*.4]),.45,sh(c,.3));stk(SO([-rx*.9,ry*1.45,0,ry*1.7,rx,ry*1.35]),.45,sh(c,.3))},a);
// a bunch of leaves: uneven lobes, each a leaf or two that point away from the middle and a little downwards
const OPL2=a=>{const p=OPL(a);p.closePath();p._bb=bbOf(a);return p};
const lobes=(x,y,rx,ry,seed,sz)=>{const R=mulb(seed),A=[],a0=R()*TAU,m=(rx+ry)/2;let a=a0;while(a<a0+TAU-sz/m*.45){A.push(a);a+=sz/m*(.6+R()*.85)}const p=new Path2D(),n=A.length,pt=(q,f)=>[x+Math.cos(q)*rx*f,y+Math.sin(q)*ry*f],N=A.map(q=>pt(q,.84+R()*.1));p.moveTo(...N[0]);
  for(let i=0;i<n;i++){const q=A[i],r=i+1<n?A[i+1]:A[0]+TAU,w=r-q,s=Math.cos((q+r)/2)>0?1:-1,k=1.03+R()*.13;p.quadraticCurveTo(...pt(q+w*(s>0?.25:-.02),k+.03),...pt((q+r)/2+w*.22*s,k));p.quadraticCurveTo(...pt(r-w*(s>0?-.02:.25),k+.03),...N[(i+1)%n])}p.closePath();p._bb=[x-rx*1.15,y-ry*1.15,x+rx*1.15,y+ry*1.15];return p};
const leafP=s=>SP([-.55*s,0,-.2*s,-.21*s,.22*s,-.17*s,.62*s,.02*s,.2*s,.2*s,-.22*s,.2*s],.9);
// C: d the shade, m the middle, l the leaves in the light; at(x,y): where the light comes from there and how strong it is. A bunch is a few heaps of unlike size with one outline round them; single leaves stand out of it
const bunch=(x,y,rx,ry,seed,C)=>{const sz=C.sz||.14,[lx,ly,s]=C.at(x,y),R=mulb(seed*13+7),k=rx>.34?5:rx>.22?4:rx>.14?3:2,S=[],a0=R()*TAU;for(let i=0;i<k;i++){const a=a0+(i+R()*.55)/k*TAU,q=.5+R()*.2;S.push([x+Math.cos(a)*rx*q,y+Math.sin(a)*ry*q,rx*(.42+R()*.26),ry*(.46+R()*.3),seed*5+i])}
  for(let i=0;i<2+k;i++){const a=a0+R()*TAU,e=S[i%k],q=1.02+R()*.12;leaf(e[0]+Math.cos(a)*e[2]*q,e[1]+Math.sin(a)*e[3]*q,(Math.cos(a)>0?.45:PI-.45)+(R()-.5)*1.1,sz*(.6+R()*.3),Math.cos(a)*lx+Math.sin(a)*ly>.1?C.m:C.d)}
  const ps=S.map(e=>lobes(...e,sz)),U=new Path2D(),L=mix(C.m,C.l,clamp(s*.75,0,1));ps.forEach(p=>U.addPath(p));g.lineWidth=OLW/K*1.42;g.strokeStyle=OUT;g.lineJoin='round';ps.forEach(p=>g.stroke(p));ps.forEach(p=>fl(p,C.m));g.save();g.clip(U);g.fillStyle=C.d;g.fill(U);
  S.forEach(([a,b,p,q,z])=>fl(lobes(a+lx*p*.34,b+ly*q*.42,p*.98,q*.95,z+50,sz),C.m));
  if(s>.04)S.forEach(([a,b,p,q,z])=>{if((a-x)/rx*lx+(b-y)/ry*ly>-.12)fl(lobes(a+lx*p*.78,b+ly*q*.85,p*.62,q*.56,z+90,sz*.85),L)});
  const n=Math.round(6+rx*ry*150);for(let i=0;i<n;i++){const e=S[i%k],a=R()*TAU,q=.15+R()*.85,X=e[0]+Math.cos(a)*e[2]*q,Y=e[1]+Math.sin(a)*e[3]*q,t=(X-x)/rx*lx+(Y-y)/ry*ly,v=R(),c=t>.18?(v<.6?L:v<.8?mix(L,C.l,.35*s):C.m):t<-.18?(v<.45?sh(C.d,.035):v<.8?C.d:C.m):v<.5?C.d:v<.75?L:C.m;tf(X,Y,1,()=>fl(leafP(sz*(.46+R()*.3)),c),(X>x?.5:PI-.5)+(R()-.5)*1.6)}
  g.globalAlpha*=.24;g.fillStyle=brushPat();g.fill(U);g.restore()};
const leaf=(x,y,a,s,c)=>tf(x,y,1,()=>cel(leafP(s),c,{sd:0,lw:.8}),a);
// a long uneven mass: its upper edge follows f(x) in lobes of every size
const edge=(x0,x1,f,seed,sz)=>{const R=mulb(seed),p=new Path2D();let x=x0,y=f(x0);p.moveTo(x0,.3);p.lineTo(x,y);while(x<x1){const v=R(),w=sz*(.38+1.35*v*v),nx=x+w,ny=f(nx)+(R()-.5)*sz*.55,h=sz*(.2+R()*.55),d=R()<.5?-1:1,t=(x+nx)/2+w*.24*d*R(),ty=Math.min(y,ny)-h;if(R()<.4&&Math.abs(nx)>.5){// a leaf stands out, but none right behind the post
    p.quadraticCurveTo(x+w*(d>0?.3:.0),ty+h*.35,(x+nx)/2+w*.34*d,ty-h*.12);p.quadraticCurveTo(nx-w*(d>0?-.02:.3),ty+h*.45,nx,ny)}else{p.quadraticCurveTo(x+w*.04,ty+h*.12,t,ty);p.quadraticCurveTo(nx-w*.04,ty+h*.2,nx,ny)}x=nx;y=ny}p.lineTo(x1,.3);p.closePath();p._bb=[x0,-2,x1,.3];return p};
const nz=seed=>{const R=mulb(seed),V=Array.from({length:97},()=>R());return x=>{const i=Math.floor(x),f=x-i,s=f*f*(3-2*f),q=j=>V[((j%97)+97)%97];return lerp(q(i),q(i+1),s)}};
const along=H=>x=>{let i=0;while(i<H.length-2&&x>H[i+1][0])i++;const [a,b]=H[i],[c,d]=H[i+1],t=clamp((x-a)/(c-a),0,1);return lerp(b,d,t*t*(3-2*t))};
/* ================= far away: no line, only shapes in the air ================= */
const land=(L,c0,c1,y0,y1)=>{const a=sampleSO(L,1),p=new Path2D();for(let i=0;i<a.length;i+=2)i?p.lineTo(a[i],a[i+1]):p.moveTo(a[i],a[i+1]);p.lineTo(a[a.length-2],.3);p.lineTo(a[0],.3);p.closePath();fl(p,W.lg(0,y0,0,y1,[[0,c0],[1,c1]]));return p};
const yOn=(L,x)=>{const a=sampleSO(L,1);for(let i=2;i<a.length;i+=2)if(a[i]>=x){const t=(x-a[i-2])/(a[i]-a[i-2]);return lerp(a[i-1],a[i+1],t)}return a[a.length-1]};
// a long flat cloud: flat below, uneven above, thin at both ends
const streak=(x,y,w,h,seed,c,a)=>{const R=mulb(seed),A=[],B=[],n=11;for(let i=0;i<=n;i++){const t=i/n,e=Math.pow(Math.sin(PI*t),.7);A.push(x+(t-.5)*w,y-h*e*(.45+R()*.75));if(i&&i<n)B.unshift(x+(t-.5)*w,y+h*.22*e*(.3+R()))}fl(SP(A.concat(B),.9),rgba(c,a))};
const cloudA=(q,C)=>{const [x,y,w,h,s,a]=q;streak(x,y,w,h,s,C[0],a);streak(x-w*.03,y-h*.16,w*.86,h*.72,s,C[1],a)};
const oakF=(x,y,s,seed,c,l)=>{fl(tube([[x,y+.05*s,.06*s],[x-.02*s,y-.2*s,.045*s],[x+.02*s,y-.45*s,.04*s]],seed,.2),c);[[-.02,-.66,.42,.32],[-.3,-.5,.24,.18],[.32,-.52,.22,.17]].forEach(([a,b,p,q],i)=>fl(lobes(x+a*s,y+b*s,p*s,q*s,seed+i,.17*s),c));fl(lobes(x-.08*s,y-.76*s,.27*s,.17*s,seed+7,.15*s),l)};
const poplar=(x,y,s,seed,c,l)=>{const R=mulb(seed),b=(R()-.5)*.08*s;fl(SP([x-.02*s,y+.04*s,x-.09*s,y-.2*s,x-.12*s+b*.3,y-.5*s,x-.07*s+b*.7,y-.82*s,x+b,y-1.04*s,x+.06*s+b*.7,y-.78*s,x+.11*s+b*.3,y-.45*s,x+.08*s,y-.17*s,x+.03*s,y+.04*s]),c);fl(SP([x-.07*s,y-.22*s,x-.09*s+b*.3,y-.5*s,x-.04*s+b*.7,y-.8*s,x-.02*s+b*.4,y-.5*s]),l)};
const pineF=(x,y,s,seed,c,l)=>{const R=mulb(seed),A=[],B=[],T=[],b=(R()-.5)*.1*s;fl(tube([[x,y+.05*s,.04*s],[x,y-.2*s,.03*s]],seed,.2),c);for(let i=0;i<6;i++){const v=-.84+i*.142,w=(.075+.047*i)*s,p=w*(.78+R()*.42),q=w*(.78+R()*.42),X=x+b*(1-i/6);A.push(X-p,y+(v+.03*R())*s,X-p*.46,y+(v-.012)*s);B.unshift(X+q*.46,y+(v-.012)*s,X+q,y+(v+.03*R())*s);if(i<5)T.push([X-p*.9,y+v*s,X-p*.3,y+(v-.1)*s,X-p*.38,y+(v-.005)*s])}fl(SP([x+b,y-1.0*s,...A,...B],.45),c);T.forEach(t=>fl(OPL2(t),l))};
const bareF=(x,y,s,seed,c)=>{[[[0,.05,.05],[.03,-.25,.038],[-.04,-.52,.028],[.02,-.8,.012]],[[.02,-.28,.026],[.16,-.44,.018],[.2,-.66,.008]],[[-.02,-.42,.02],[-.18,-.56,.014],[-.2,-.74,.006]],[[.16,-.46,.014],[.3,-.52,.006]],[[-.03,-.6,.014],[.1,-.74,.006]],[[-.16,-.55,.01],[-.3,-.58,.005]]].forEach((A,i)=>fl(tube(A.map(([a,b,r])=>[x+a*s,y+b*s,r*s]),seed+i,.15),c))};
const thornF=(x,y,s,seed,c,l)=>{fl(tube([[x,y+.05*s,.055*s],[x+.03*s,y-.16*s,.045*s],[x+.1*s,y-.36*s,.03*s]],seed,.2),c);[[.12,-.56,.27,.26],[-.14,-.4,.17,.13],[.36,-.4,.17,.13],[.2,-.74,.16,.13]].forEach(([a,b,p,q],i)=>fl(lobes(x+a*s,y+b*s,p*s,q*s,seed+i,.13*s),c));[[.06,-.66,.17,.12],[-.17,-.44,.1,.05]].forEach(([a,b,p,q],i)=>fl(lobes(x+a*s,y+b*s,p*s,q*s,seed+7+i,.11*s),l))};
const bushF=(x,y,s,seed,c)=>fl(lobes(x,y-.1*s,.32*s,.17*s,seed,.13*s),c);
/* ================= the tangle behind the fence, and what stands out of it ================= */
const RID1=[-25,-1.9,-23.4,-2.14,-22.6,-2.4,-21.9,-2.2,-20.4,-1.86,-19.2,-1.98,-18.1,-2.3,-17.5,-2.52,-17.0,-2.36,-16.1,-2.02,-14.6,-1.84,-13.4,-2.0,-12.5,-2.2,-11.9,-2.12,-10.8,-1.86,-9.5,-1.95,-8.3,-2.12,-7.7,-2.34,-7.3,-2.2,-6.6,-1.98,-6.0,-2.16,-5.55,-2.42,-5.3,-2.38,-4.9,-2.12,-4.2,-2.02,-3.5,-1.93,-2.95,-1.82,-2.35,-1.7,-1.9,-1.75,-1.5,-1.88,-1.16,-2.08,-.92,-2.2,-.72,-2.16,-.5,-2.02,-.26,-2.04,.02,-1.93,.36,-1.74,.8,-1.6,1.25,-1.55,1.7,-1.66,2.2,-1.92,2.7,-2.02,3.3,-1.9,4.2,-1.84,4.9,-1.9,5.45,-2.06,5.9,-2.1,6.35,-2.24,6.7,-2.21,7.2,-2.0,7.9,-1.94,8.6,-2.1,9.5,-1.95,10.6,-1.8,11.7,-1.98,12.5,-2.3,13.0,-2.5,13.5,-2.34,14.4,-2.02,15.8,-1.82,17.2,-1.96,18.2,-2.2,18.9,-2.12,20.2,-1.84,21.6,-2.06,22.5,-2.34,23.2,-2.2,25,-1.9],
  RID2=[-25,-1.4,-22.8,-1.2,-20.9,-1.5,-18.8,-1.26,-16.7,-1.18,-15.0,-1.46,-13.1,-1.34,-11.2,-1.5,-9.5,-1.3,-7.6,-1.52,-6.1,-1.3,-4.9,-1.54,-3.8,-1.42,-2.9,-1.2,-2.1,-1.18,-1.2,-1.36,-.4,-1.3,.4,-1.14,1.2,-1.2,2.1,-1.46,3.3,-1.4,4.6,-1.2,5.8,-1.44,7.2,-1.26,9.5,-1.5,11.3,-1.24,13.2,-1.38,15.4,-1.54,17.3,-1.2,19.4,-1.3,21.4,-1.5,23.2,-1.28,25,-1.42],
  RID3=[-25,-1.0,-22.4,-1.12,-20.1,-.94,-17.8,-1.02,-15.6,-1.16,-13.4,-.96,-11.4,-1.08,-9.5,-1.0,-7.4,-.98,-5.6,-1.14,-4.0,-.94,-2.9,-.98,-2.0,-.86,-1.0,-.98,.0,-.86,1.0,-.98,2.0,-1.08,3.5,-.98,5.2,-1.14,7.0,-.96,9.5,-1.1,11.6,-.94,13.8,-1.06,16.2,-1.16,18.4,-.96,20.8,-1.1,23.0,-.98,25,-1.06];
// cow parsley: from one point many rays, and a shallow, broken roof of tiny flowers over them; a smaller one stands beside it
const umbel=(x,y,h,ln,s,c,st)=>{const one=(X,Y,w,k,a)=>tf(X,Y,1,()=>{const n=w>.14?7:5,q=[];for(let i=0;i<n;i++){const u=i/(n-1)*2-1;q.push([u*w,-.095*k-.05*k*(1-u*u)+.007*((i*5)%3-1)])}q.forEach(([a,b])=>stk(SO([0,.0,a*.35,b*.6,a,b]),.6));const H=q.map(([a,b],i)=>lobes(a,b-.012*k,w/n*1.62,(.028+.008*((i*3)%2))*k,i*13+(x*31|0)+60,.05*k));g.lineWidth=OLW/K*1.42;g.strokeStyle=OUT;g.lineJoin='round';H.forEach(p=>g.stroke(p));H.forEach(p=>fl(p,sh(c,.05)));q.forEach(([a,b],i)=>fl(lobes(a-.004,b-.021*k,w/n*1.3,.017*k,i*17+5,.045*k),hi(c,.03)))},a);
  const tx=x+ln,ty=y-h;cord(SO([x+ln*.42,y-h*.55,x+ln*.6+.13*s,y-h*.72,x+ln*.6+.19*s,y-h*.84]),.013,st);cord(SO([x,y,x+ln*.3,y-h*.45,tx,ty+.1*s]),.021,st);one(x+ln*.6+.19*s,y-h*.84,.085*s,.72*s,.16);one(tx,ty+.1*s,.165*s,s,ln*.8)};
// nettle: pair over pair of leaves that hang a little
const nettle=(x,y,h,ln,s,c,st)=>{const at=u=>[x+ln*u*u,y-h*u];cord(SO([x,y,...at(.35),...at(.7),...at(1)]),.02,st);for(let i=0;i<6;i++){const u=1-.075-i*.105,[a,b]=at(u),z=s*(.075+.026*i-.002*i*i);[1,-1].forEach(d=>leaf(a+d*z*.62,b+.012+z*.2,(d>0?.5:PI-.5)+(i%2?.1:-.08),z,d*((i%2)*2-1)>0?c:sh(c,.04)))}leaf(...at(1.0),-1.5+ln,.07*s,c)};
/* ================= his war: worn mallets, marks, mended wood ================= */
// the head of an old mallet of his: middle at 0,0, its barrel along y. c wood, b iron, hole: the handle is gone, stub: how much of it is left, split: cracked from face to face, up: seen from the other face
const barrel=o=>{const wd=o.c||'#7f4a3e',ir=o.b||'#7f746d',w=.225,h=.285,bow=.038,bw=y=>w*(1-.10*Math.pow(Math.abs(y)/h,2.2));
  if(o.stub){const s=o.stub,p=OPL([-w+.03,-.044,-w-s*.6,-.05,-w-s,-.036,-w-s-.07,-.022,-w-s+.01,-.008,-w-s-.1,.012,-w-s-.01,.02,-w-s-.045,.04,-w-s*.5,.046,-w+.03,.042]);p.closePath();p._bb=[-w-s-.1,-.05,-w,.05];cel(p,'#8c7050',{sd:.02,lw:.95});stk(SO([-w-.02,.004,-w-s*.5,-.008,-w-s+.02,.004]),.42,'#66503a')}
  const band=(y0,y1,d)=>{const a=bw(y0)+d,b=bw(y1)+d,p=new Path2D();p.moveTo(-a,y0);p.quadraticCurveTo(0,y0+bow*1.9,a,y0);p.lineTo(b,y1);p.quadraticCurveTo(0,y1+bow*1.9,-b,y1);p.closePath();p._bb=[-a,y0,a,y1+bow];return p};
  const B=new Path2D();B.moveTo(-bw(h),-h);B.quadraticCurveTo(-w*1.09,0,-bw(h),h);B.quadraticCurveTo(0,h+bow*1.9,bw(h),h);B.quadraticCurveTo(w*1.09,0,bw(h),-h);B.closePath();B._bb=[-w-.02,-h,w+.02,h+bow];
  cel(B,wd,{sd:.06,dx:.9,dy:.1,sc:sh(wd,.12),lw:1});g.save();g.clip(B);fl(SP([-.13,-.2,-.07,-.2,-.05,0,-.08,.24,-.14,.23,-.12,0],.8),rgba(hi(wd,.09),.5));[[-.16,-.12,.1],[.03,-.14,.02],[.1,-.05,.15],[.165,-.1,.04],[-.05,.0,.12]].forEach(([x,a,b])=>stk(SO([x,a,x*1.05+.004,(a+b)/2,x,b]),.42,sh(wd,.2)));g.restore();
  [[-.205,-.125],[.12,.2]].forEach(([a,b],i)=>{if(o.lost===i){fl(band(a,b,-.004),rgba(sh(wd,.16),.8));return}cel(band(a,b,.012),i?ir:mix(ir,'#8a6a52',.4),{sd:.03,dx:.9,dy:.1,lw:.9});stk(SO([-.12,a+.05,-.02,a+.062]),.42,sh(ir,.16));stk(SO([.06,b+.022,.13,b+.01]),.42,sh(ir,.16))});
  if(o.hole){const q=RPB([-.05,-.05,.048,-.046,.05,.05,-.048,.048],.012,.02,2);fl(q,'#2a1713');stk(q,.8);stk(PL([-.05,-.05,-.03,-.03],1),.42,sh(wd,.25))}
  const E=EL(0,-h+.004,bw(h)-.002,.052);cel(E,o.f||'#b98a6c',{sd:.015,lw:.95});stk(EL(-.01,-h+.004,bw(h)*.6,.029),.4,'#8a5a45');stk(EL(-.018,-h+.003,bw(h)*.24,.011),.4,'#8a5a45');
  if(o.split){const q=OPL([.0,-h-.035,.075,-h-.045,.055,-.17,.075,-.09,.03,.02,.045,.1,.012,.2,.0,.09,-.018,.0,.012,-.1,-.012,-.19]);q.closePath();fl(q,'#2a1713');stk(q,.8)}};
// marks he has cut with his knife, five to a bundle: k 0 old and grey … 1 fresh and light
const tally=(x,y,h,n,seed,k,ln)=>{const R=mulb(seed),cut=(a,b,c,d)=>{const m=[(a+c)/2+(R()-.5)*.006,(b+d)/2];g.save();g.lineCap='round';g.lineJoin='round';const p=SO([a,b,...m,c,d]);g.strokeStyle=k>.45?mix('#7b5530','#5a3820',k):'#55463a';g.lineWidth=k>.45?.0175:.0125;g.stroke(p);if(k>.45){g.strokeStyle=mix('#dcb983','#fae8bd',k);g.lineWidth=.0085;g.translate(.0025,0);g.stroke(p)}g.restore()};
  for(let i=0;i<Math.min(4,n);i++){const X=x+(i-1.5)*.0225+(R()-.5)*.006,q=h*(.44+R()*.12);cut(X+(ln||0)*q-(R()-.5)*.008,y-q,X-(ln||0)*q,y+q*(.9+R()*.2))}if(n>4)cut(x-.05,y+h*(.2+R()*.15),x+.05,y-h*(.2+R()*.18))};
const MARKS={'-0.5':[[-.52,5,.55],[-.425,5,.7],[-.275,5,.85],[-.19,3,1]],'-0.93':[[-.47,5,.3],[-.275,5,.4],[-.19,5,.5]],'-1.4':[[-.52,5,.2],[-.43,5,.22],[-.28,5,.25],[-.19,5,.3]],'-1.82':[[-.45,5,.12],[-.27,5,.15],[-.185,4,.15]],'-2.3':[[-.49,5,0],[-.28,5,.05],[-.19,5,.1]],'-2.71':[[-.46,5,0],[-.27,5,0]],'-3.2':[[-.5,5,0],[-.41,5,0]]};
const marks=(x,h,l)=>(MARKS[x]||[]).forEach(([y,n,k],i)=>tally(x+l*(-y/h)+.004*((i*7)%3-1),y,.066,n,Math.round(-x*100)+i*17,k,.08*((i*5)%3-1)));
const nail2=(x,y)=>{fl(CIR(x,y,.017),'#4a3b34');fl(CIR(x-.004,y-.005,.006),'#a2917f')};
// a picket as the fence has them, but the older ones have gone grey
const pkt=(x,y,h,w,l,top,k,gr)=>{const c=mix(mix('#c99d6a','#a87b4e',k),'#a39781',gr),X=v=>x+l*v,q=w/2,a=[X(0)-q*.98,y,X(.45)-q*1.03,y-h*.45,X(.9)-q*.94,y-h*.9];
  if(top==='p')a.push(X(1)-q*.12,y-h-.075,X(1)+q*.2,y-h-.07,X(.9)+q,y-h*.91);else if(top==='s')a.push(X(1)-q*.9,y-h-.04,X(1)+q*.9,y-h+.03);else if(top==='r')a.push(X(1)-q*.7,y-h-.03,X(1),y-h-.055,X(1)+q*.75,y-h-.02,X(.92)+q,y-h*.92);else a.push(X(1)-q*.7,y-h+.02,X(1)-q*.2,y-h-.05,X(1)+q*.1,y-h+.01,X(1)+q*.6,y-h-.03,X(.92)+q*.96,y-h*.9);
  a.push(X(.45)+q*1.02,y-h*.45,X(0)+q,y+.01);const p=OPL(a);p.closePath();p._bb=bbOf(a);cel(p,c,{sd:w*.3,lw:.95});g.save();g.clip(p);stk(SO([X(.1)-q*.3,y-h*.08,X(.4)-q*.18,y-h*.42,X(.7)-q*.34,y-h*.72]),.42,sh(c,.17));stk(SO([X(.5)+q*.42,y-h*.5,X(.8)+q*.34,y-h*.88]),.42,sh(c,.17));fl(rectP(x-1,y-.09,x+1,y+.03),rgba(sh(c,.3),.35));g.restore()};
const RIGHT=[[1.88,.58,.14,.03,'s',.35],[2.3,.61,.13,-.02,'p',.55],[2.74,.55,.14,.02,'r',.3]];
const rails=nm=>{const rail=(x0,x1,v,c,d)=>plank(x0,-v,x1,-v-d,.085,c,{sd:.025,lw:.9}),e=WIDE(nm)?2.04:2.9;if(FAR_(nm)){rail(-13.4,-8.7,.36,'#a5865f',.0);rail(-13.1,-8.6,.125,'#a98a66',.012);rail(-19.0,-13.2,.35,'#a08463',.01);rail(-18.7,-12.9,.12,'#a5865f',.0);rail(-25,-18.8,.36,'#a98a66',-.01);rail(-25,-18.5,.13,'#a08463',.0);rail(9.2,13.6,.35,'#a5865f',.012);rail(9.3,13.4,.12,'#a08463',.0);rail(13.3,19.4,.35,'#a98a66',-.012);rail(13.1,18.9,.13,'#a5865f',.01);rail(19.2,25,.34,'#a5865f',.01);rail(18.7,25,.13,'#a08463',-.012)}rail(-2.56,-.38,.36,'#b98a56',.012);rail(-8.9,-2.5,.35,'#a98a66',.0);rail(-3.5,-.41,.13,'#b2834f',-.012);rail(-8.9,-3.42,.12,'#a08463',.01);rail(1.6,e,.365,'#a98459',.01);rail(.4,1.7,.35,'#b98a56',-.015);rail(1.58,e,.115,'#b2834f',-.01);rail(.42,1.7,.12,'#ad7f4e',.012)};
const fenceA=(nm,bend)=>{rails(nm);const more=FAR_(nm)?[[-6.8,.61,.14,.03,'p',.3],[-7.24,.55,.135,-.02,'s',.6],[-7.7,.63,.15,.01,'r',.2],[-8.15,.57,.13,-.03,'p',.5],...(()=>{const q=mulb(77),L=[];for(const[a,b]of[[-24.8,-8.5],[9.3,24.8]])for(let x=a;x<b;x+=.43+.07*q())if(q()>.07)L.push([x,.54+.11*q(),.13+.02*q(),(q()-.5)*.07,'psrpb'[q()*5|0],q()*.7]);return L})()]:nm==='w'?[[-6.8,.61,.14,.03,'p',.3],[-7.24,.55,.135,-.02,'s',.6],[-7.7,.63,.15,.01,'r',.2],[-8.15,.57,.13,-.03,'p',.5]]:RIGHT;
  P.FL.concat(P.FR,more).forEach(([x,h,w,l,t,k])=>{if(!FAR_(nm)&&(x===-.5||x===.52))return;const b=l+(bend?bend(x):0),gr=x<0?clamp((-x-.9)/3.4,0,.8):clamp((x-1)*.18,0,.3);
    if(x===.95){// this one broke long ago. What was left of a handle holds it together
      const c=mix(mix('#c99d6a','#a87b4e',k),'#a39781',.12),lo=[-.066,.03,-.068,-.24,-.05,-.29,-.03,-.255,-.012,-.315,.012,-.27,.034,-.3,.066,-.25,.066,.035],up=[-.062,-.03,-.036,.01,-.014,-.04,.014,.0,.036,-.03,.066,.004,.062,-.17,.054,-.24,.004,-.3,-.05,-.25],P2=(a,X,Y,r)=>tf(X,Y,1,()=>{const p=OPL2(a);cel(p,c,{sd:.04,lw:.95})},r);
      P2(lo,x,.0,0);P2(up,x+.03,-.335,.13);const H=[[x+.006,-.03,.026],[x+.026,-.3,.028],[x+.05,-.575,.027]];wood([[H,9,.08]],'#94703f',[-.8,-.5]);[-.11,-.2,-.42,-.5].forEach((v,i)=>{const X=x+.016+(-v)*.05;cord(SO([X-.084,v+.012,X,v+.03,X+.084,v-.008]),.021,'#c0a878')});return}
    pkt(x,.03,h,w,b,t,k,gr);marks(x,h,b);nail2(x+b*.6-.012,-.355);nail2(x+b*.25+.014,-.125)})};
/* ================= the old apple tree ================= */
const TRUNK=[[-3.6,.06,.24],[-3.64,-.16,.2],[-3.78,-.54,.18],[-3.77,-.98,.2],[-3.58,-1.42,.2],[-3.27,-1.82,.168],[-2.98,-2.2,.145],[-2.68,-2.4,.122],[-2.36,-2.68,.102],[-2.08,-2.82,.078],[-1.82,-2.83,.055],[-1.52,-2.95,.026]],
  LIMB1=[[-3.74,-1.04,.12],[-3.92,-1.48,.15],[-4.24,-1.84,.125],[-4.44,-2.24,.1],[-4.42,-2.7,.07],[-4.56,-3.05,.03]],LIMB2=[[-3.34,-1.7,.1],[-3.38,-2.12,.105],[-3.24,-2.52,.085],[-3.36,-2.92,.06],[-3.3,-3.3,.025]];
const treeB=C=>[[-3.52,-3.34,.44,.28,31],[-4.1,-3.06,.4,.28,32],[-2.74,-3.16,.36,.24,33],[-4.72,-2.72,.32,.25,34],[-2.3,-3.08,.26,.17,35],[-3.96,-3.46,.2,.12,36]].forEach(q=>bunch(...q,C)),
  treeF=C=>[[-3.02,-3.42,.44,.26,41],[-3.76,-2.9,.26,.17,42],[-4.52,-3.24,.42,.28,43],[-4.98,-2.44,.26,.2,44],[-4.14,-2.42,.2,.13,45],[-1.94,-3.12,.4,.22,46],[-1.47,-2.95,.23,.14,47],[-2.36,-3.38,.24,.15,52],[-2.98,-2.86,.18,.12,48],[-4.6,-2.3,.13,.09,49],[-2.54,-2.86,.15,.1,50],[-3.36,-2.98,.14,.1,51]].forEach(q=>bunch(...q,C));
const appleA=(x,y,r,c,k)=>{cord(SO([x,y,x+.008,y+r*.35,x-.004,y+r*.8]),.013,'#5f4430');const Y=y+r*1.5,a=[-1,-.1,-.8,-.7,-.3,-.86,0,-.64,.34,-.88,.86,-.66,1,-.05,.76,.6,.3,.9,-.2,.88,-.74,.62].map((v,i)=>v*r*(1+.09*Math.sin(i*2.1+k*3)));const p=SP(a.map((v,i)=>i%2?Y+v:x+v));cel(p,c,{sd:0,lw:.85});g.save();g.clip(p);fl(SP(a.map((v,i)=>i%2?Y+v*.9-r*.22:x+v*.86-r*.26)),hi(c,.045));g.restore();stk(SO([x-r*.3,Y-r*.66,x,Y-r*.52,x+r*.3,Y-r*.68]),.42,sh(c,.2))};
const woodT=dir=>{const c='#7d654f',R=[[[[-3.7,-.2,.12],[-3.88,-.02,.085],[-4.08,.055,.05],[-4.32,.075,.012]],11],[[[-3.55,-.2,.11],[-3.38,-.02,.08],[-3.2,.05,.045],[-2.98,.07,.012]],12],[[[-3.66,-.08,.12],[-3.72,.08,.07],[-3.84,.145,.012]],13],[[[-3.56,-.06,.12],[-3.48,.09,.065],[-3.3,.15,.012]],14]],
    tw=[[[[-4.36,-2.02,.06],[-4.68,-2.18,.045],[-4.92,-2.44,.02]],21],[[[-3.27,-2.44,.05],[-3.0,-2.78,.04],[-2.86,-3.1,.02]],22],[[[-2.42,-2.6,.05],[-2.36,-2.86,.035],[-2.44,-3.05,.02]],23],[[[-3.32,-2.62,.045],[-3.62,-2.86,.035],[-3.8,-3.1,.018]],24],[[[-4.28,-1.9,.05],[-4.22,-2.2,.035],[-4.14,-2.44,.018]],25],[[[-2.06,-2.82,.03],[-2.0,-3.0,.022],[-2.04,-3.14,.012]],26]];
  // a limb that was sawn off, long ago
  const st=[[-3.72,-.62,.11],[-3.5,-.74,.092],[-3.36,-.79,.088]];
  wood([...tw,[LIMB2,3],[LIMB1,2],[st,7,.05],[TRUNK,1],...R],c,dir);
  grain(TRUNK,5,22,sh(c,.2));grain(LIMB1,6,9,sh(c,.2));grain(LIMB2,8,7,sh(c,.2));
  const e=EL(-3.355,-.792,.04,.088,.24);cel(e,'#b0926e',{sd:0,lw:.9});stk(EL(-3.352,-.79,.023,.053,.24),.42,'#8d6e4e');stk(EL(-3.351,-.788,.009,.02,.24),.42,'#8d6e4e');
  knot(-3.79,-.36,.038,.055,.2,c);knot(-3.3,-1.7,.045,.06,-.6,c);knot(-2.52,-2.56,.034,.044,-.9,c);knot(-4.3,-1.92,.036,.05,.5,c);
  // the hole an owl once had
  const h=SP([-3.74,-1.3,-3.81,-1.24,-3.83,-1.12,-3.78,-1.02,-3.72,-1.03,-3.68,-1.13,-3.69,-1.25]);fl(SP([-3.74,-1.35,-3.86,-1.26,-3.88,-1.1,-3.79,-.96,-3.68,-.98,-3.63,-1.13,-3.65,-1.28]),rgba(sh(c,.12),.8));fl(h,'#2b1c18');stk(h,.8);
  // the twig of the one apple that will fall
  cord(SO([-1.86,-2.8,-1.78,-2.815,-1.725,-2.79,-1.72,-2.74]),.017,c)};
// the forked pole that carries the heavy limb, and the old sack he has laid between them so that the bark does not chafe
const POLE=[[-3.02,.12,.052],[-2.99,-.7,.046],[-2.98,-1.5,.047],[-2.965,-1.96,.056]];
const poleB=dir=>wood([[[[-2.965,-1.9,.045],[-2.83,-2.16,.038],[-2.77,-2.46,.032],[-2.78,-2.62,.026]],4]],'#8f7252',dir),poleF=dir=>{const c='#96785a';
  wood([[[[-2.965,-1.84,.05],[-3.09,-2.06,.042],[-3.15,-2.34,.034],[-3.13,-2.52,.027]],5],[POLE,6]],c,dir);grain(POLE,9,8,sh(c,.2));knot(-2.985,-1.02,.02,.028,.2,c)};
/* ================= the hut: low, tired, mended so often that hardly a shingle is the first one ================= */
const cr=(A,t)=>{const n=A.length-1,f=clamp(t,0,1)*n,i=Math.min(n-1,f|0),q=f-i,a=A[Math.max(0,i-1)],b=A[i],c=A[i+1],d=A[Math.min(n,i+2)];return .5*(2*b+(c-a)*q+(2*a-5*b+4*c-d)*q*q+(3*b-a-3*c+d)*q*q*q)};
const EAV=[-1.36,-1.46,-1.5,-1.46,-1.52,-1.42],RDG=[-2.52,-2.41,-2.35,-2.42,-2.57,-2.72],RX=[1.72,2.12,4.7,4.3],onR=(t,u)=>[lerp(lerp(RX[0],RX[1],u),lerp(RX[2],RX[3],u),t),lerp(cr(EAV,t),cr(RDG,t),u)];
const HX=-.2,hut=()=>tf(HX,0,1,hutP),hutP=()=>{const wd='#8b6a4c',rc='#77594a';
  // the stove pipe, as bent as he is
  cord(SO([4.0,-2.2,4.02,-2.72,3.9,-2.98,3.97,-3.28]),.125,'#626469');cel(RPB([3.94,-2.62,4.09,-2.6,4.08,-2.52,3.93,-2.54],.012,.01,3),'#55575d',{sd:0,lw:.8});[-.045,.05].forEach(d=>stk(PL([3.98+d,-3.27,3.985+d,-3.38],1),.8));cel(OPL2([3.83,-3.35,3.99,-3.47,4.15,-3.38,4.12,-3.33,3.86,-3.31]),'#626469',{sd:.02,lw:.95});
  // the wall has sunk to the left
  stoneRows(2.2,-.15,4.34,.05,31,{rows:1,w:.44});
  const wall=OPL2([2.27,-.12,2.13,-1.62,4.28,-1.7,4.24,-.12]);inkSil(wall,1);g.save();g.clip(wall);planksFit(2.08,-1.8,4.4,-.06,wd,17,10);
  // one board is newer than the others
  const nb=OPL2([2.5,-.1,2.44,-1.6,2.66,-1.6,2.71,-.1]);cel(nb,'#a88257',{sd:.03,lw:.7});nail2(2.62,-.3);nail2(2.58,-1.1);
  // the roof throws its shade on it
  {const p=new Path2D();p.moveTo(1.6,-2);for(let i=0;i<=20;i++){const [x,y]=onR(i/20,0);p.lineTo(x,y+.26+.02*Math.sin(i*1.9))}p.lineTo(5,-2);p.closePath();fl(p,'rgba(58,36,48,.36)')}g.restore();ink(wall,1);
  plank(2.27,-.06,2.14,-1.6,.13,'#97724e',{lw:.95});plank(4.23,-.06,4.27,-1.66,.13,'#8d6a48',{lw:.95});
  // the window: one pane was replaced by a board
  {const X=3.86,Y=-1.0;cel(OPL2([X-.25,Y+.21,X-.26,Y-.2,X+.235,Y-.22,X+.24,Y+.2]),'#7a5a41',{sd:.02,lw:.95});const q=OPL2([X-.19,Y+.15,X-.195,Y-.145,X+.175,Y-.16,X+.18,Y+.14]);fl(q,'#33393d');g.save();g.clip(q);fl(PL([X-.3,Y+.02,X-.02,Y-.2,X+.06,Y-.2,X-.24,Y+.16],1),'rgba(196,206,198,.2)');g.restore();stk(q,.7);cel(OPL2([X+.0,Y+.145,X-.005,Y-.0,X+.185,Y-.015,X+.185,Y+.14]),'#a88257',{sd:.01,lw:.7});plank(X-.005,Y+.16,X-.012,Y-.16,.036,'#7a5a41',{sd:.01,lw:.7});plank(X-.2,Y,X+.19,Y-.012,.034,'#7a5a41',{sd:.01,lw:.7});cel(RPB([X-.3,Y+.2,X+.29,Y+.185,X+.28,Y+.26,X-.29,Y+.27],.012,.01,4),'#8b6a4c',{sd:.015,lw:.9})}
  // the door hangs a little
  {const d=OPL2([2.92,-.06,2.87,-1.38,3.42,-1.42,3.44,-.06]);inkSil(d,1);g.save();g.clip(d);planksFit(2.84,-1.46,3.48,-.02,'#74473a',23,4);plank(2.86,-1.16,3.45,-1.18,.085,'#643c32',{lw:.7});plank(2.88,-.36,3.46,-.34,.085,'#643c32',{lw:.7});plank(2.95,-.42,3.38,-1.1,.075,'#643c32',{lw:.7});g.restore();ink(d,1);cel(EL(3.34,-.74,.03,.036),'#8d8577',{sd:0,lw:.8})}
  cel(RPB([2.74,-.09,3.56,-.1,3.62,.06,2.7,.07],.03,.01,12),'#94897a',{sd:.03,lw:.95});
  // the roof: rows of shingles from below to above, every row as uneven as the next; the light ones are the last repairs
  const NEW={'0:3':1,'1:9':1,'2:5':1,'2:6':1,'3:2':1,'1:1':1},n=5,rows=[];{const R=mulb(12);for(let k=0;k<n;k++){const S=[];let t=0;while(t<1){let w=.062+R()*.05;if(t+w>.965)w=1-t;S.push([t,t+w,R(),R()]);t+=w}rows.push(S)}}
  const lowE=(k,s,q)=>{const u=k/n-(k?.035:.0);return onR(q?s[1]:s[0],u+(q?s[3]:s[2])*.045-.02)};
  {const p=new Path2D();rows[0].forEach((s,i)=>{const a=lowE(0,s,0),b=lowE(0,s,1);i?p.lineTo(...a):p.moveTo(...a);p.lineTo(...b)});for(let i=12;i>=0;i--){const [x,y]=onR(i/12,1);p.lineTo(x,y-.012*((i*5)%3))}p.closePath();inkSil(p,1);fl(p,rc);g.save();g.lineWidth=OLW/K*1.42;g.lineJoin='round';g.strokeStyle=OUT;g.stroke(p);g.restore();fl(p,rc)}
  rows.forEach((S,k)=>{const U1=Math.min(1,(k+1)/n+.01),R=mulb(k*31+7);
    // each row lies over the one below it
    if(k){const A=[],B=[];S.forEach(s=>{const a=lowE(k,s,0),b=lowE(k,s,1);A.push(a[0],a[1]+.03,b[0],b[1]+.03);B.unshift(a[0],a[1]-.03,b[0],b[1]-.03)});const p=new Path2D();for(let i=0;i<A.length;i+=2)i?p.lineTo(A[i],A[i+1]):p.moveTo(A[i],A[i+1]);S.slice().reverse().forEach(s=>{const a=lowE(k,s,0),b=lowE(k,s,1);p.lineTo(b[0],b[1]-.03);p.lineTo(a[0],a[1]-.03)});p.closePath();fl(p,rgba(sh(rc,.16),.75))}
    S.forEach((s,i)=>{const a=lowE(k,s,0),b=lowE(k,s,1),c=onR(s[1],U1),d=onR(s[0],U1),nw=NEW[k+':'+i],q=R(),co=nw?mix('#a88257','#96744f',q):mix(rc,q<.5?'#866752':'#6a4f43',.3+.7*Math.abs(q-.5)*1.2),p=new Path2D();p.moveTo(...a);p.lineTo(...b);p.lineTo(...c);p.lineTo(...d);p.closePath();fl(p,co);if(nw)nail2((a[0]+b[0])/2,lerp(a[1],d[1],.55))});
    S.forEach((s,i)=>{const a=lowE(k,s,0),b=lowE(k,s,1),d=onR(s[0],U1);if(k)stk(PL([...a,...b],1),.55,sh(rc,.24));if(i){const e=lowE(k,S[i-1],1);stk(PL([a[0],Math.max(a[1],e[1]),d[0],d[1]],1),.5,sh(rc,.24))}})});
  // moss, where the rain stands longest
  [[.06,.05,.2,.05],[.17,.02,.14,.035],[.62,.23,.13,.04],[.9,.03,.12,.04]].forEach(([t,u,w,h],i)=>{const [x,y]=onR(t,u);fl(lobes(x,y-.03,w,h,i+61,.07),'#77784c')});
  // the ridge board
  {const A=[],B=[];for(let i=0;i<=8;i++){const [x,y]=onR(i/8,1);A.push(x+(i?i===8?.05:0:-.05),y-.045-.008*((i*3)%2));B.unshift(x+(i?i===8?.05:0:-.05),y+.04)}const p=OPL2(A.concat(B));cel(p,'#6a4f43',{sd:.02,lw:.95})}
  // he has propped it up as well
  plank(4.78,.07,4.33,-1.2,.1,'#97785a',{lw:.95})};
// what is left of the mallets he has worn out: one without its handle stands there like a stool, one lies where it fell
const oldMallets=()=>{tf(4.2+HX,-.215,1.15,()=>barrel({c:'#75503f',b:'#86725f',stub:.2,lost:0}),1.36);tf(3.7+HX,-.275,1.15,()=>barrel({c:'#84503f',b:'#7f7a76',hole:1}),-.04)};
/* ================= the ground ================= */
const VX=54.15,inU=fn=>{const k=[U,GY,SH];U=1;GY=0;SH=W.earthTo||2.75;g.save();g.translate(-VX,0);try{fn()}finally{[U,GY,SH]=k;g.restore()}};
const BANK=()=>W.lg(0,.5,0,.95,[[0,'#8f9650'],[.35,'#76803f'],[1,'#5a6232']]);
// a tuft of the valley's own grass (grassTuft), but all its blades have one outline between them, so that it stays as green as the lawn
const tuft=(x,y,s,seed)=>tf(x,y,s,()=>{const R=mulb((seed*7919+13)|0),n=6+((R()*4)|0),wd=.2+R()*.12,A=new Path2D(),B=new Path2D();fl(EL(0,.006,wd*.8,.03),'rgba(58,64,28,.4)');for(let i=0;i<n;i++){const b=(i/(n-1)-.5)*wd+(R()-.5)*.03,h=.09+R()*.15+(Math.abs(b)<wd*.25?.05:0),l=(R()-.5)*.14+b*.6,w=.024+R()*.012,p=i%2?A:B;p.moveTo(b-w,0);p.quadraticCurveTo(b-w*.3+l*.3,-h*.55,b+l,-h);p.quadraticCurveTo(b+w*.5+l*.5,-h*.48,b+w,0);p.closePath()}
  g.lineJoin='round';g.lineWidth=OLW/K*.8;g.strokeStyle=OUT;g.stroke(A);g.stroke(B);fl(A,'#6a7439');fl(B,W.lg(0,0,0,-.26,[[0,'#6f7a3c'],[1,'#8f9a52']]));fl(EL(0,.016,wd*.7,.028),'#737d3e')});
const TUFTS={t:[[-1.62,.6,.9,3],[.36,.79,.95,8],[1.42,.62,.85,5],[-2.34,.8,1,11]],w:[[-7.3,.62,1,21],[-5.35,.8,1.05,4],[-3.05,.62,.9,14],[2.2,.8,1,17],[3.55,.6,.9,9],[5.6,.78,1.05,6],[7.6,.6,.95,12]]};
// what lies in the ground since long ago. None of it twice
const shoe=(x,y,a)=>tf(x,y,1,()=>{const p=SO([-.075,.1,-.115,.02,-.1,-.08,0,-.13,.1,-.08,.115,.02,.075,.1]);cord(p,.045,'#7a685b');[[-.108,.03],[-.09,-.075],[.09,-.075],[.108,.03]].forEach(([a,b])=>fl(CIR(a*.99,b,.009),'#33231d'))},a);
const spoon=(x,y,a)=>tf(x,y,1,()=>{cord(SO([.03,0,.16,.012,.3,-.004]),.022,'#8b7f6d');cel(EL(.31,-.004,.03,.021),'#8b7f6d',{sd:0,lw:.8});cel(SP([-.11,0,-.07,-.05,0,-.055,.05,-.01,.05,.014,0,.052,-.07,.05]),'#8b7f6d',{sd:0,lw:.9});stk(SO([-.07,-.018,-.02,-.03,.02,-.012]),.42,'#6b604f')},a);
const flask=(x,y,a)=>tf(x,y,1,()=>{const p=SP([-.1,.17,-.115,.0,-.09,-.09,-.04,-.14,-.035,-.23,-.045,-.27,.045,-.27,.035,-.23,.04,-.14,.09,-.09,.115,.0,.1,.17,0,.185],.7);cel(p,'#5f6f60',{sd:.03,lw:.95});stk(SO([-.04,-.225,0,-.215,.04,-.225]),.5,'#3f4d42');stk(SO([-.07,-.04,-.075,.05,-.065,.12]),.42,'#7d8b78')},a);
const front=(nm,X0)=>{const [x0,,x1,y1]=BOX[nm],R=mulb(nm==='t'?21:22),w0=X0+x0-1,w1=X0+x1+1,H=y1+.4;
  g.fillStyle=W.lg(0,.84,0,4.2,[[0,'#ad6d45'],[.22,'#9a5c3b'],[.5,'#7f4a32'],[.78,'#623a29'],[1,'#4c2e23']]);g.fillRect(w0,.8,w1-w0,H);
  [[1.34,.3,.1,'#c07e50',.2],[1.86,.46,.14,'#6d3f2b',.26],[2.5,.34,.12,'#a4694a',.16],[3.1,.6,.16,'#452a20',.26]].forEach(([d,t,q,c,a],i)=>{const u=earthWave(w0,w1,1.2,d,41+i*19,.4,q,.5),v=earthWave(w0,w1,1.0,d+t,87+i*11,.4,q*1.4,.5);fl(waveBand(u,v),rgba(c,a))});
  const X=v=>X0+v,ST=[[-2.3,1.72,.07],[-1.62,2.02,.1],[-1.44,2.13,.05],[-.86,1.98,.055],[-.3,1.62,.05],[.2,1.34,.035],[.26,2.2,.09],[.82,2.06,.045],[.98,2.52,.13],[1.24,2.62,.06],[1.86,1.9,.09],[2.2,2.4,.07],[-2.1,2.72,.13],[-1.86,2.86,.06],[-.66,2.86,.12],[-1.2,3.3,.07],[.42,3.12,.08],[1.5,3.3,.12],[-2.3,3.5,.09],[-.2,3.6,.1]],
    LOST=nm==='w'?[[-1.2,2.5,.2,0],[-4.72,1.98,.36,0],[3.42,2.1,.34,0]]:[[-1.2,2.5,.2,0]];
  if(nm==='w')for(let i=0,n=0;i<400&&n<58;i++){const x=(R()-.5)*(x1-x0),d=1.75+R()*(H-1.9),r=.045+R()*.05+.07*R()*Math.min(1,d/3);if(Math.abs(x)<2.5||ST.concat(LOST).some(q=>Math.hypot(q[0]-x,q[1]-d)<q[2]+r+.13))continue;n++;ST.push([x,d,r])}
  tf(X(ROOTX),.55,1,()=>{W.root([.5,.1,.72,.5,.96,.82,1.2,1.3,1.16,1.8],.085,'#8f6644');W.root([.78,.62,.6,1.1,.68,1.7,.5,2.3],.06,'#8f6644');if(nm==='w'){W.root([-.4,.1,-.8,.6,-.9,1.2,-1.4,1.6],.09,'#8f6644');W.root([.1,.1,.1,.9,-.1,1.4,.0,2.2],.1,'#8f6644')}});
  ST.forEach(([x,d,r],i)=>{if(x>x0-.3&&x<x1+.3)soilStone(X(x),d,r,R,['#b3a28c','#a39580','#958878'][(i*5)%3])});
  shoe(X(-1.2),2.5,2.5);if(nm==='w'){spoon(X(-4.72),1.98,.42);flask(X(3.42),2.1,1.15)}
  for(let i=0;i<(x1-x0)*52;i++){const x=R()*(x1-x0)+x0,y=1.0+R()*(H-1.1),r=.009+R()*.018;fl(EL(X(x),y,r*1.5,r,R()*3),R()<.6?'rgba(52,28,18,.34)':'rgba(222,168,120,.26)')}
  g.save();g.globalAlpha*=.4;g.fillStyle=brushPat();g.fillRect(w0,.8,w1-w0,H);g.restore()};
// the split mallet lies in the bank since years: the grass has half swallowed it
const SUNK=[-.75,.7,1.0];
const sunk=()=>{const [x,y,z]=SUNK;g.save();const p=new Path2D();p.moveTo(x-1,y-1);p.lineTo(x+1,y-1);p.lineTo(x+1,y+.04);p.quadraticCurveTo(x+.2,y+.12,x-.02,y+.085);p.quadraticCurveTo(x-.24,y+.1,x-1,y+.05);p.closePath();fl(EL(x,y+.075,.44,.085),'rgba(58,64,28,.42)');g.clip(p);tf(x,y,z,()=>barrel({c:'#80493d',b:'#86776c',split:1,stub:.1}),1.3);g.restore();
  // the swell of the bank's own grass in front of it
  g.save();g.beginPath();g.rect(x-.6,y+.03,1.2,.3);g.clip();const q=new Path2D();q.moveTo(x-.52,y+.17);q.quadraticCurveTo(x-.4,y+.03,x-.24,y+.085);q.quadraticCurveTo(x-.02,y+.05,x+.2,y+.1);q.quadraticCurveTo(x+.4,y+.05,x+.52,y+.17);q.closePath();fl(q,BANK());g.restore();tuft(x+.3,y+.15,.72,31);tuft(x-.33,y+.14,.6,33)};
const ground=(nm,last)=>{const q=cells,x0=BOX[nm][0],x1=BOX[nm][2],k=SOILT;SOILT=[{x:VX,y:0,r:0,d(){front(nm,VX)}}];W.earthTo=BOX[nm][3]+.4;cells=(a,b,st,fn)=>q(a,b,st,(i,cx)=>{const x=cx-VX;if(st===2.1||st===.17||st===.32||st===.23&&(last||i===242||i===244||x>-.75&&x<.6||Math.abs(x-SUNK[0])<.62||(i*7)%3===0)||st===.5&&(Math.abs(x-SUNK[0])<.55||(i*5)%3===0||(q=>{const R=mulb(i*31+6);return R()>=.6})()))return;fn(i,cx)});
  try{inU(()=>drawTownGround(VX+x0-1,VX+x1+1))}finally{cells=q;SOILT=k;W.earthTo=0}if(!last){TUFTS.t.concat(nm==='w'?TUFTS.w:[]).forEach(a=>tuft(...a));sunk()}};
/* ================= the pictures ================= */
const shot=(nm,i)=>{const b=BOX[nm],o=HRS[i],[x0,y0,x1,y1]=b,h=y1-y0,[sx,sy]=o.sun,lay=fn=>W.layer(()=>{g.save();g.translate(-x0,-y0);try{fn()}finally{g.restore()}}),
  // where the light comes from at a place, and how strong it is there: a low sun is seen among the leaves, a high one stands far away
  at=(x,y)=>{const dx=sx-x,dy=sy-y,l=Math.hypot(dx,dy)||1,ux=dx/l*o.dr,uy=dy/l*o.dr-(1-o.dr),m=Math.hypot(ux,uy)||1;return [ux/m,uy/m,clamp(o.lf[1]*(1-l/(o.lf[2]*1.9)),.1,1)]},
  // the colour of the air on near things: a little deeper towards the front, and the sun gives its own colour back
  Y=v=>clamp((v-y0)/h,0,1),amb=FAR_(nm)?[[0,o.amb],[1,mix(o.amb,mix('#000000',o.amb,o.fr),.5)]]:[[0,o.amb],[Y(.2),o.amb],[Y(.8),mix('#000000',o.amb,o.fr)],[Y(1.5),mix(o.amb,'#e6dcd2',.6)],[1,mix(o.amb,'#f2e8de',.7)]],sun=[[sx-x0,sy+.35-y0,...o.sl]],
  lit=L=>W.lit(L,amb,sun),near=(fn,rm,cx,cy)=>{const L=lit(lay(fn));if(rm!==0){const [a,c]=at(cx||0,cy===undefined?-.5:cy);rim(L,a,c,.028,o.rim[0],o.rim[1])}return L};
  return{b,o,lay,at,near,lit,dir:(x,y)=>at(x,y).slice(0,2)}};
const mixY=(S,y)=>{let i=0;while(i<S.length-2&&y>S[i+1][0])i++;const [a,c]=S[i],[b,d]=S[i+1];return mix(c,d,clamp((y-a)/(b-a),0,1))};
const sky=(nm,i)=>{const [x0,y0,x1,y1]=BOX['sky_'+nm],o=HRS[i],R=mulb(i*7+3),w=x1-x0,h=y1-y0;g.save();g.translate(-x0,-y0);
  fl(rectP(x0-1,y0-1,x1+1,y1+1),W.lg(0,y0,0,y1,o.sky.map(([y,c])=>[clamp((y-y0)/h,0,1),c])));
  // the strokes of a broad brush: every one takes its colour from a place a little higher or lower
  for(let k=0;k<w*22;k++){const y=-5+R()*4.4,x=x0-1+R()*(w+2),l=.7+R()*2.2,t=.03+R()*.07;fl(SP([x-l/2,y,x-l*.2,y-t*.6,x+l*.25,y-t*.5,x+l/2,y+.01,x+l*.2,y+t*.5,x-l*.25,y+t*.45]),rgba(mixY(o.sky,y+(R()-.5)*.8),.3))}
  const [gx,gy]=o.sun,[r,c,a]=o.gl;W.glow(gx,gy,r,c,a);W.glow(gx,gy,r*.42,c,a*.8);g.restore()};
// the tangle: two masses of one family of green, the farther one paler, and a few tall weeds
const TANG={b:[[-25,1.2],[-23,1.34],[-21.2,1.06],[-19.4,1.3],[-17.8,1.0],[-16.2,1.22],[-14.6,1.42],[-13,1.1],[-11.4,1.28],[-10.1,1.02],[-9,1.1],[-7.2,1.3],[-6,1.04],[-5,1.26],[-4.1,1.02],[-3.4,.74],[-2.7,.58],[-1.6,.56],[-.9,.62],[-.3,.58],[.25,.66],[.62,.96],[1.05,1.2],[1.55,1.24],[2.2,1.16],[4.5,1.2],[5.6,1.5],[7,1.2],[9,1.3],[10.6,1.08],[12.2,1.36],[13.8,1.5],[15.4,1.14],[17.2,1.0],[18.8,1.32],[20.6,1.2],[22.4,1.44],[25,1.16]],f:[[-25,.9],[-22.6,1.0],[-20.4,.76],[-18.4,.94],[-16.4,.7],[-14.2,.98],[-12.2,.82],[-10.6,.72],[-9,.8],[-6.5,.94],[-4.8,.74],[-3,.5],[-2.2,.45],[-1.2,.48],[-.3,.5],[.45,.68],[1.15,.86],[2.2,.82],[4.5,.78],[6,.98],[9,.84],[11,.76],[13.2,1.04],[15.2,.86],[17.4,.72],[19.4,.98],[21.6,.8],[25,.94]]};
const N1=nz(5),N2=nz(9),N3=nz(21),N4=nz(33),topB=(q=>x=>-(q(x)+.2*(N1(x/.62)-.5)+.1*(N2(x/.27)-.5)))(along(TANG.b)),topF=(q=>x=>-(q(x)+.17*(N3(x/.52)-.5)+.09*(N4(x/.24)-.5)))(along(TANG.f));
const mass=(f,seed,sz,C,o)=>{const p=edge(-EX,EX,f,seed,sz),[sx]=o.sun,q=W.lg(sx-3.4,0,sx+3.4,0,[[0,C.m],[.5,mix(C.m,o.lf[0],clamp(o.lf[1]*.62,0,.8))],[1,C.m]]);silU(p,C.m);g.save();g.clip(p);fl(p,q);
  fl(edge(-EX,EX,x=>f(x)+.055+.05*N2(x/.4+seed),seed+3,sz*.9),C.m);fl(edge(-EX,EX,x=>f(x)+.2+.14*N1(x/.5+seed),seed+5,sz*1.05),C.d);fl(edge(-EX,EX,x=>f(x)+.42+.12*N3(x/.45+seed),seed+7,sz),C.e);
  const R=mulb(seed+1);for(let i=0,n=EX>10?940:360;i<n;i++){const x=(EX-.4)*(2*R()-1),d=.05+R()*.42,y=f(x)+d,c=d<.16?(R()<.5?C.d:C.m):d<.3?(R()<.5?C.m:C.e):R()<.5?C.d:C.e;tf(x,y,1,()=>fl(leafP(sz*(.45+R()*.4)),c),R()*TAU)}g.globalAlpha*=.24;g.fillStyle=brushPat();g.fillRect(-EX-.6,-2,2*EX+1.2,2.4);g.restore()};
const weeds=(nm,k)=>{const S='#747a48',D='#66713e',U='#c4b88f',L=[
  // behind: they stand in the light. In front: nearer ones, darker
  [[umbel,.56,0,1.4,.05,.95,U,S],[umbel,-5.02,0,1.72,.09,1.1,U,S],[nettle,-6.0,0,1.5,-.05,1.1,'#7c8850',S],[umbel,5.2,0,1.78,.08,1.15,U,S],[nettle,6.6,0,1.62,.05,1.1,'#7c8850',S],[umbel,-7.5,0,1.6,-.07,1,U,S],...(EX>10?[[umbel,-11.7,0,1.66,.06,1.1,U,S],[nettle,-13.4,0,1.56,-.05,1.1,'#7c8850',S],[umbel,-16.0,0,1.6,-.05,1,U,S],[umbel,-20.6,0,1.62,.07,1.1,U,S],[nettle,9.6,0,1.58,.05,1.1,'#7c8850',S],[umbel,11.9,0,1.78,-.06,1.1,U,S],[umbel,16.5,0,1.5,.08,1,U,S],[nettle,19.9,0,1.62,-.05,1.1,'#7c8850',S],[umbel,21.7,0,1.7,.05,1.05,U,S]]:[])],
  [[nettle,1.02,0,1.16,-.05,.9,'#6f7b42',D],[nettle,-4.6,0,1.14,.05,1,'#6f7b42',D],[nettle,5.72,0,1.3,-.05,1.05,'#6f7b42',D]]][k];L.forEach(([fn,...a])=>{if(a[0]>BOX[nm][0]-.6&&a[0]<BOX[nm][2]+.6)fn(...a)})};
// the bed behind the fence: a low ridge of earth and what grows on it
const bedA=()=>{cel(SP([-3.72,.04,-3.6,-.1,-3.2,-.15,-2.8,-.12,-2.3,-.17,-1.9,-.12,-1.68,-.08,-1.6,.04]),'#7a4d30',{sd:.05,lw:.9});[[-3.36,.92,2],[-2.92,1.1,0],[-2.5,.85,3],[-1.99,1.02,1]].forEach(([x,s,k])=>W.topsV&&tf(x,-.11,s,()=>W.topsV(k)))};
const paint=(nm,i)=>{EX=FAR_(nm)?25:9.4;const q=shot(nm,i),{b,o,lay,near,lit}=q,[x0,y0,x1,y1]=b,last=i===4,w=x1-x0,[sx,sy]=o.sun,OX=x=>x>x0-1&&x<x1+1,
    air=a=>{const [r,c,s]=o.gl,G=W.layer(()=>W.glow(sx-x0,sy-y0,r*.9,c,s*a));g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';g.drawImage(G,0,0);g.restore()},
    haze=(L,c,y,yy,a)=>{const x=L.getContext('2d'),k=W.view.u*W.D,G=x.createLinearGradient(0,(y-y0)*k,0,(yy-y0)*k);G.addColorStop(0,rgba(c,0));G.addColorStop(1,rgba(c,a));x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-atop';x.fillStyle=G;x.fillRect(0,0,W.view.W,W.view.H);x.restore();return L};
  W.put(lay(()=>o.cl.forEach(c=>OX(c[0])&&cloudA(c,o.cc))));
  // the far ridge, then the hills with trees of every kind on them, none twice
  W.put(lay(()=>{const p=land(RID1,o.r1[0],o.r1[1],-2.3,-1.15);g.save();g.clip(p);[[-.92,-2.24,1.9,1],[-5.52,-2.46,1.5,1],[-7.7,-2.38,1.0,.9],[2.62,-2.06,1.3,.8],[6.36,-2.28,1.2,.9]].forEach(([x,y,w,k],j)=>{const e=sx>.5?-1:1,R=mulb(j+4),A=[x-.02*e,y-.1];let X=x,Y=y;while(Y<-1.1){Y+=.07+R()*.09;X+=(R()-.42)*.16*e;A.push(X,Y)}const f=x+w*.75*e,p=OPL2([...A,x+w*1.2*e,-1.1,f,yOn(RID1,f)+.01,f,-2.8,x-.02*e,-2.8]);fl(p,rgba(sh(o.r1[0],.07),.34*k))});g.restore()}));air(.6);
  W.put(haze(lay(()=>{const T=(x,s,fn,k)=>fn(x,yOn(RID2,x)+.03,s,k,o.t2,mix(o.t2,o.r2[1],.4));
    T(-7.9,.6,oakF,3);T(-6.75,.62,poplar,4);T(-6.58,.5,poplar,8);T(-5.4,.55,pineF,5);T(-4.75,.45,oakF,9);T(-2.2,.42,thornF,6);T(.36,.5,poplar,12);T(.5,.63,poplar,15);T(.63,.42,poplar,19);T(1.7,.5,oakF,23);T(4.9,.52,pineF,25);T(5.5,.6,oakF,27);T(6.7,.5,poplar,29);if(EX>10){T(-10.9,.55,pineF,61);T(-12.3,.6,poplar,62);T(-12.5,.46,poplar,63);T(-14.8,.58,oakF,64);T(-17.6,.5,thornF,65);T(-19.0,.6,pineF,66);T(-19.35,.45,pineF,67);T(-21.9,.56,oakF,68);T(9.4,.6,oakF,71);T(11.0,.5,poplar,72);T(11.2,.62,poplar,73);T(13.9,.5,pineF,74);T(16.1,.56,oakF,75);T(18.5,.5,poplar,76);T(20.9,.6,oakF,77);T(22.6,.5,pineF,78)}
    const p=land(RID2,o.r2[0],o.r2[1],-1.5,-.8);g.save();g.clip(p);[[-6.4,-1.1,1.5],[-3.4,-1.05,1.2],[-.5,-1.12,1.0],[1.6,-1.1,1.1],[5.4,-1.12,1.4]].forEach(([x,y,l],j)=>{fl(SP([x-l*.6,y+.03,x-l*.2,y-.08,x+l*.4,y-.05,x+l*.7,y+.05,x+l*.1,y+.1]),rgba(j%2?o.r3[0]:o.r2[1],.3))});g.restore()}),o.r2[1],-1.25,-.85,.55));air(.42);
  {g.save();W.mist(-1.02-y0,.34,...o.mist,5,8);g.restore()}
  W.put(haze(lay(()=>{const T=(x,s,fn,k)=>fn(x,yOn(RID3,x)+.03,s,k,o.t3,mix(o.t3,o.r3[1],.42));
    T(-8.0,.7,thornF,33);T(-6.1,.75,oakF,31);T(-5.7,.3,bushF,32);T(-2.62,.3,bushF,35);T(-.62,.34,bushF,38);T(1.0,.72,oakF,41);T(1.42,.3,bushF,43);T(1.95,.7,bareF,44);T(5.05,.66,bareF,45);T(6.3,.8,oakF,47);if(EX>10){T(-10.0,.3,bushF,81);T(-11.2,.74,oakF,82);T(-14.0,.7,bareF,83);T(-15.9,.8,oakF,84);T(-18.1,.32,bushF,85);T(-20.3,.7,thornF,86);T(-23.0,.76,oakF,87);T(8.9,.3,bushF,91);T(10.2,.74,thornF,92);T(12.7,.66,bareF,93);T(14.9,.8,oakF,94);T(17.6,.3,bushF,95);T(19.2,.72,oakF,96);T(21.9,.66,bareF,97)}
    land(RID3,o.r3[0],o.r3[1],-1.15,-.55)}),o.r3[1],-1.0,-.6,.5));air(.3);
  // the tangle
  const G1={m:'#7f8a50',d:'#687442',e:'#5a6539',l:o.lf[0]},G2={m:'#717d42',d:'#5b6735',e:'#4d582f',l:o.lf[0]};
  W.put(lit(lay(()=>weeds(nm,0))));{const L=lit(lay(()=>mass(topB,71,.13,G1,o)));W.tint(L,o.r3[1],.16);W.put(L)}
  W.put(lit(lay(()=>weeds(nm,1))));W.put(lit(lay(()=>mass(topF,83,.15,G2,o))));
  {const L=lit(lay(()=>ground(nm,last)));if(last)only(L,-9,.31-y0);W.put(L)}
  // the shades first, all of them as one, then what stands there
  const bend=last?x=>.05*Math.sign(x)*Math.max(0,1-Math.abs(x)/1.6):null,[kx,ky,sa,bl,sc]=o.sh,wide=WIDE(nm),FN=()=>fenceA(nm,bend),
    C=[()=>{if(wide)treeAll(q)},()=>{bedA();FN();[P.FL[0],P.FR[0]].forEach(([x,h,w,l,t,k])=>picket(x,.03,h,w,l+(bend?bend(x):0),t,k))}];if(wide)C.push(()=>{hut();oldMallets()});
  {const L=lay(()=>C.forEach(f=>f()));g.save();const t=L;cast(t,.03-y0,kx,ky,sc,sa,bl);g.restore()}
  W.put(near(bedA,0));if(wide){W.put(near(hut,1,3.2,-1.2));W.put(near(oldMallets,1,4,-.3))}W.put(near(FN,1,sx<-2?0:sx>.5?-1:-.6,-.3));if(FAR_(nm))W.put(near(()=>treeAll(q),0));
  if(last){g.save();g.globalCompositeOperation='destination-out';fl(rectP(-1,.312-y0,w+2,y1-y0+2),'!#000');g.restore()}};
// the tree in its layers
const treeAll=q=>{const c={m:'#76833f',d:'#5f6c36',sz:.135,at:q.at,l:q.o.lf[0]},cb=Object.assign({},c,{m:'#68763a',d:'#55622f'}),d=q.dir(-3.2,-1.7);treeB(cb);poleB(d);woodT(d);poleF(d);
  [[-2.36,-2.86,2.0,.12],[-4.52,-2.92,.9,.13],[-3.36,-3.0,1.2,.12],[-1.98,-2.98,.5,.11]].forEach(([x,y,a,s])=>leaf(x,y,a,s,c.m));treeF(c);
  [[-4.7,-2.27,.1,'#a2443a',1],[-4.1,-2.34,.09,'#ab5a3c',2],[-4.8,-2.95,.094,'#a2443a',3],[-3.62,-2.76,.086,'#a87a40',4]].forEach(a=>appleA(...a));
  [[-1.27,-2.84,.75,.11],[-1.78,-2.93,1.9,.11],[-2.28,-2.96,1.6,.12],[-5.2,-2.42,2.5,.12],[-4.86,-2.24,1.5,.12],[-3.98,-2.38,1.0,.11],[-3.5,-2.82,.8,.11],[-2.8,-2.74,.9,.1]].forEach(([x,y,a,s],i)=>leaf(x,y,a,s,i%2?c.m:c.d))};
for(const nm of['t','w']){const [x0,y0,x1,y1]=BOX[nm];for(let i=0;i<5;i++){W.pic('land_'+nm+'_'+(i+1),{w:x1-x0,h:y1-y0,u:U_[nm]},()=>paint(nm,i));const q=BOX['sky_'+nm];W.pic('sky_'+nm+'_'+(i+1),{w:q[2]-q[0],h:q[3]-q[1],u:14},()=>sky(nm,i))}}
for(let i=0;i<5;i++){{const b=BOX.tree;W.pic('tree_'+(i+1),{w:b[2]-b[0],h:b[3]-b[1],u:U_.tree},()=>{const q=shot('tree',i);W.put(q.near(()=>treeAll(q),0))})}
  {const b=BOX.pick;W.pic('pick_'+(i+1),{w:b[2]-b[0],h:b[3]-b[1],u:U_.pick},()=>{const q=shot('pick',i);W.put(q.near(()=>[P.FL[0],P.FR[0]].forEach(([x,h,w,l,t,k])=>{const e=i===4?l+.05*Math.sign(x)*Math.max(0,1-Math.abs(x)/1.6):l;picket(x,.03,h,w,e,t,k);marks(x,h,e);nail2(x+e*.6-.012,-.355);nail2(x+e*.25+.014,-.125)}),1,q.o.sun[0]<-2?0:q.o.sun[0]>.5?-1:-.6,-.3))})}}
// the last hour once more, as far to both sides as one sees it when the whole title is in the picture; its sky with it, for the light round the sun
for(const nm of['x','xt'])W.pic('land_'+nm,{w:BOX[nm][2]-BOX[nm][0],h:BOX[nm][3]-BOX[nm][1],u:U_[nm]},()=>paint(nm,4));
W.pic('sky_x',{w:48,h:5,u:14},()=>sky('x',4));
/* ---- the earth cut open. The hole itself is drawn live, a free strip stays for it in the middle ---- */
const EARTH='58,42,36';
const earth=nm=>{const [x0,y0,x1,y1]=BOX['earth_'+nm],w=x1-x0,h=y1-y0,PX=-x0,CY=.31-y0,X=v=>PX+v,D=v=>CY+v,R=mulb(14),E=[];{const q=mulb(5);for(let x=-1;x<=w+1;x+=.13){const d=Math.abs(x-PX);E.push(x,CY-.15*ease(clamp((.78-d)/.6,0,1))+(d<.3?0:(q()-.5)*.03))}}
  const pt=[...E,w+1,h+1,-1,h+1],p=PL(pt,1);p.closePath();p._bb=[-1,CY,w+1,h+1];g.save();g.clip(p);
  g.fillStyle=W.lg(0,CY,0,CY+5.2,[[0,'#8f5836'],[.09,'#7d4a30'],[.24,'#65402e'],[.5,'#513529'],[.8,'#412d25'],[1,'#382822']]);g.fillRect(-1,0,w+2,h+1);
  [[.3,.42,.07,'#a5673f',.32],[.86,.3,.12,'#4f2f22',.34],[1.3,.62,.1,'#74492f',.26],[2.1,.34,.15,'#38241d',.4],[2.62,.5,.12,'#5d3d2f',.24],[3.5,.4,.14,'#33221c',.4],[4.15,.6,.12,'#5a3c2e',.2],[5.2,.45,.14,'#2e1f1a',.4],[6.0,.5,.12,'#4d342a',.2]].forEach(([d,t,q,c,a],i)=>{const u=earthWave(-1,w+1,1.3,D(d),31+i*17,.4,q,.5),v=earthWave(-1,w+1,1.1,D(d+t),77+i*13,.4,q*1.4,.5);fl(waveBand(u,v),rgba(c,a))});
  // the roots of the apple tree come down on the left
  tf(X(ROOTX),D(-.05),1,()=>{[[[.16,-.42,.52,.06,.86,.5,1.0,1.0,1.42,1.36,1.5,1.9],.115],[[.86,.62,1.2,.7,1.55,.62,1.86,.8],.055],[[1.02,1.05,.8,1.5,.92,2.0,.7,2.5],.06],[[-.06,-.5,.1,.1,.2,.8,-.05,1.4,.12,2.1],.135],[[-.02,-.42,-.42,.08,-.8,.6,-.9,1.2,-1.4,1.6],.115],[[1.36,1.42,1.7,1.5,1.9,1.8],.035]].forEach(([a,r])=>W.root(a,r,'#8a6242'))});
  // what has been lying there for a long time: big things deep, small ones above; the middle stays free
  const free=[],put=(x,d,r)=>{free.push([x,d,r])},ok=(x,d,r)=>Math.abs(x)>.3+r&&free.every(q=>Math.hypot(q[0]-x,q[1]-d)>q[2]+r+.1);
  // stones lie as they came to lie: a big one with little ones beside it, and then for a while none
  [[-1.05,.56,.1],[-.86,.67,.045],[-.98,.74,.03],[1.42,.7,.055],[1.54,.64,.03],[1.76,1.8,.2],[1.48,1.96,.065],[1.62,1.52,.035],[-1.86,2.35,.22],[-1.56,2.52,.08],[-1.6,2.2,.04],[.8,2.6,.05],[1.04,3.32,.13],[1.25,3.2,.055],[-.88,3.0,.06],[-1.3,3.85,.18],[-1.05,4.0,.06],[-1.54,4.02,.035],[1.8,4.3,.1],[.84,4.95,.045],[1.35,5.5,.24],[1.04,5.68,.08],[1.68,5.32,.05],[-.86,5.3,.05],[-1.65,6.1,.14],[-1.42,6.24,.06]].forEach(([x,d,r],i)=>{put(x,d,r*1.2);soilStone(X(x),D(d),r,R,['#a99a86','#97897b','#8c8075'][(i*5)%3])});
  put(1.12,1.32,.17);tf(X(1.12),D(1.32),.82,()=>soilShell(0,0,2.1));put(-1.28,1.62,.34);tf(X(-1.28),D(1.66),.7,()=>fishBones(0,0,mulb(5)),.35);
  if(nm==='w'){const c=i=>['#a99a86','#97897b','#8c8075'][i%3];for(let i=0,n=0;i<260&&n<34;i++){const x=(R()-.5)*w,d=.4+R()*(h-CY-.7),r=.04+.2*R()*R()*Math.min(1,.4+d/3);if(Math.abs(x)<2.4||!ok(x,d,r*1.5)||x>-4.8&&x<-1.6&&d<2.4)continue;n++;put(x,d,r*1.3);soilStone(X(x),D(d),r,R,c(i));if(r>.09)for(let j=0,m=R()<.7?2:1;j<m;j++){const a=R()*TAU,q=.03+R()*.035,l=r*1.3+q+.05,x2=x+Math.cos(a)*l*1.15,d2=d+Math.sin(a)*l;if(d2<.35||free.some(f=>Math.hypot(f[0]-x2,f[1]-d2)<q+.04+(f[0]===x&&f[1]===d?r:f[2])))continue;free.push([x2,d2,q]);soilStone(X(x2),D(d2),q,R,c(i+j+1))}}}
  for(let i=0;i<w*46;i++){const x=R()*w,y=CY+.08+R()*(h-CY-.1),r=.009+R()*.018;fl(EL(x,y,r*1.5,r,R()*3),R()<.6?'rgba(36,22,16,.38)':'rgba(190,140,100,.25)')}
  g.globalAlpha*=.24;g.fillStyle=brushPat();g.fillRect(-1,0,w+2,h+1);g.restore();
  // deeper down it gets dark: what lies there is only just to be seen
  g.save();g.clip(p);g.fillStyle=W.lg(0,D(1.6),0,D(7),[[0,`!rgba(${EARTH},0)`],[.5,`!rgba(44,31,27,.5)`],[1,`!rgba(28,20,19,.93)`]]);g.fillRect(-1,0,w+2,h+1);g.restore();
  stk(PL(E,1),1.05)};
for(const nm of['t','w']){const b=BOX['earth_'+nm];W.pic('earth_'+nm,{w:b[2]-b[0],h:b[3]-b[1],u:U_[nm]},()=>earth(nm))}
})();1
