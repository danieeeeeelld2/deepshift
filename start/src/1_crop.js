/* ---- what grows in the front of the picture: turnips and carrots, each with a shape, a skin and leaves of its own.
   y 0 is where the leaves grow out of the root: the root goes down from there (to 1.14 at the most), the leaves go up (to -.5, a carrot's to -.58) ---- */
// a closed line through the points, taken in small steps, so that a bite can be cut out of it; bites are circles [x,y,r] from the upper to the lower one, on the right side
const crLine=(a,B)=>{const n=a.length/2,q=(i,k)=>a[((i+n)%n)*2+k],L=[];for(let i=0;i<n;i++)for(let j=0;j<7;j++){const t=j/7,f=k=>.5*(2*q(i,k)+(q(i+1,k)-q(i-1,k))*t+(2*q(i-1,k)-5*q(i,k)+4*q(i+1,k)-q(i+2,k))*t*t+(3*q(i,k)-q(i-1,k)-3*q(i+1,k)+q(i+2,k))*t*t*t);L.push([f(0),f(1)])}
    if(!B)return L;const inB=(x,y,j)=>B.some(([a,b,r],i)=>i!==j&&(x-a)**2+(y-b)**2<r*r),inL=(x,y)=>{let c=false;for(let i=0,j=L.length-1;i<L.length;j=i++){const[a,b]=L[i],[p,s]=L[j];if((b>y)!==(s>y)&&x<(p-a)*(y-b)/(s-b)+a)c=!c}return c},i0=L.findIndex(([x,y])=>inB(x,y)),R=[],A=[];
    B.forEach(([a,b,r],j)=>{for(let k=0;k<=14;k++){const t=-Math.PI*(.42+k/14*1.16),x=a+Math.cos(t)*r,y=b+Math.sin(t)*r;if(inL(x,y)&&!inB(x,y,j))A.push([x,y])}});L.forEach(([x,y],i)=>{if(i===i0)R.push(...A);if(!inB(x,y))R.push([x,y])});return R},
  crPath=L=>{const p=new Path2D();let a=9,b=9,c=-9,d=-9;L.forEach(([x,y],i)=>{i?p.lineTo(x,y):p.moveTo(x,y);a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y)});p.closePath();p._bb=[a,b,c,d];return p},
  // p its outline, c its skin, v the violet and how far down it runs (from right to left), d how the shade lies, m its scars, h the fine roots at its side, b a bite
  TRN=[
  // squat, wider than high
  {p:[-.1,-.012,0,.014,.1,-.018,.25,.028,.345,.14,.34,.265,.235,.372,.1,.425,.055,.5,.03,.64,-.01,.79,-.06,.91,-.04,.76,-.03,.62,-.045,.5,-.1,.435,-.25,.382,-.352,.26,-.33,.115,-.22,.022],c:'#e6d6b8',v:['#94607f',.4,.17,.27,.215,.15,.185,.02,.235,-.1,.2,-.22,.25,-.4,.19],d:[-.075,-.045],m:[[-.2,.31,-.13,.33],[.13,.36,.19,.335],[-.02,.545,.02,.55]],h:[[.03,.6,.11,.655],[-.03,.7,-.1,.76]]},
  // long and bent
  {p:[-.08,-.01,0,.012,.085,-.015,.165,.05,.2,.2,.19,.38,.2,.55,.24,.72,.31,.88,.395,1.02,.45,1.12,.33,1.0,.21,.86,.11,.7,.04,.54,-.03,.4,-.12,.27,-.175,.15,-.155,.045],c:'#e9d9b2',v:['#9d6678',.3,.33,.17,.27,.1,.35,.0,.24,-.09,.2,-.25,.21],d:[-.06,-.015],m:[[.02,.43,.09,.425],[.12,.6,.18,.585],[.15,.74,.2,.725],[.13,.46,.17,.45]],h:[[.03,.53,-.06,.585],[.2,.86,.13,.95]]},
  // it has grown round a stone: two tails
  {p:[-.09,-.01,0,.012,.09,-.02,.22,.04,.278,.18,.25,.33,.205,.45,.215,.58,.25,.71,.24,.86,.195,.72,.13,.6,.055,.51,-.01,.56,-.065,.7,-.1,.86,-.18,1.03,-.15,.84,-.16,.66,-.175,.5,-.24,.35,-.28,.2,-.23,.05],c:'#e2d1b3',v:['#875a80',.4,.2,.24,.25,.13,.3,.03,.24,-.09,.28,-.2,.235,-.4,.25],d:[-.055,-.03],m:[[-.12,.4,-.05,.425],[.02,.4,.045,.46],[-.15,.63,-.105,.645],[.17,.55,.205,.54]],h:[[-.13,.78,-.2,.82]]},
  // the small one
  {p:[-.07,-.008,0,.012,.07,-.014,.16,.036,.205,.155,.165,.28,.07,.36,.04,.43,.05,.53,.095,.62,.07,.72,.035,.62,.0,.53,-.01,.43,-.06,.37,-.16,.305,-.2,.17,-.155,.04],c:'#ecdcbf',v:['#9a6488',.3,.13,.13,.185,.03,.15,-.06,.2,-.14,.17,-.3,.21],d:[-.05,-.035],m:[[-.09,.29,-.03,.305]],h:[[.04,.5,.11,.5]]},
  // somebody has been at this one
  {p:[-.09,-.01,0,.012,.1,-.02,.23,.045,.29,.17,.265,.32,.19,.44,.105,.53,.07,.63,.09,.77,.06,.92,.0,1.04,.02,.9,.03,.77,-.005,.64,-.06,.55,-.17,.46,-.255,.33,-.275,.18,-.22,.045],c:'#e5d4b3',v:['#8f5c74',.4,.2,.18,.18,.07,.25,-.04,.21,-.15,.265,-.4,.2],d:[-.06,-.04],b:[[.285,.225,.062],[.262,.318,.068],[.21,.405,.056]],m:[[-.15,.37,-.09,.385],[.02,.7,.055,.695]],h:[[.06,.62,.14,.66],[.03,.82,-.05,.86]]},
  // the biggest of the bed
  {p:[-.13,-.015,0,.018,.12,-.02,.29,.02,.405,.15,.425,.32,.37,.49,.26,.62,.155,.7,.1,.79,.085,.9,.05,1.03,.0,1.13,.005,.98,-.005,.86,-.04,.765,-.13,.7,-.27,.61,-.39,.47,-.435,.3,-.4,.13,-.27,.02],c:'#e3d2b2',v:['#895a77',.5,.24,.35,.3,.24,.255,.12,.33,-.02,.27,-.13,.35,-.25,.3,-.36,.37,-.5,.29],d:[-.095,-.06],m:[[-.3,.45,-.2,.5],[-.1,.6,-.02,.615],[.2,.53,.28,.49],[.02,.72,.07,.71],[.04,.42,.09,.45]],h:[[-.27,.61,-.36,.68],[.09,.86,.17,.9]]}],
  turnipP=k=>{const t=TRN[k%6];return crPath(crLine(t.p,t.b))},
  // where one sat: its shape without the dip, and below it the way it went, o how wide that is by now (0 to 1)
  hollow=(k,o)=>{const L=crLine(TRN[k%6].p),n=L.length,w=lerp(.03,.115,o),y1=Math.max(...L.map(q=>q[1]));let H=L.map(([x,y],i)=>{const[a,b]=L[(i+n-2)%n],[c,d]=L[(i+2)%n],l=Math.hypot(c-a,d-b)||1,u=clamp((y/y1-.42)/.25,0,1),e=.006+w*u*u*(3-2*u);if(y<.03&&Math.abs(x)<.13)return[x,-.024];return[x+(d-b)/l*e,y-(c-a)/l*e]});
    for(let q=0;q<6;q++)H=H.map(([x,y],i)=>{const[a,b]=H[(i+n-1)%n],[c,d]=H[(i+1)%n],v=y/y1>.5?1:0;return[lerp(x,(a+c)/2,v),lerp(y,(b+d)/2,v)]});return crPath(H)},
  crRoot=(t,p)=>{const[a,b]=t.d,all=crPath([[-2,-2],[2,-2],[2,2],[-2,2]]),off=(x,y)=>{const q=new Path2D(all);q.addPath(p,new DOMMatrix([1,0,0,1,x,y]));return q};t.h.forEach(([x,y,u,v])=>stk(SO([x,y,(x+u)/2+.012,(y+v)/2-.014,u,v]),.55,'#4d3626'));fl(p,t.c);g.save();g.clip(p);
    const[c,...l]=t.v,A=[];for(let i=0;i<l.length;i+=2)A.push(l[i],l[i+1]);const cap=SO(A);cap.lineTo(-.6,-.3);cap.lineTo(.6,-.3);cap.closePath();fl(cap,c);
    // the skin turns away from the light on one side, and is a little lighter on the other
    g.save();g.clip(cap);fl2(off(.045,.03),hi(c,.06));g.restore();if(t.g)fl(SP(t.g),'#8b9259');fl2(off(a,b),'rgba(74,38,40,.2)');t.m.forEach(([x,y,u,v],i)=>stk(SO([x,y,(x+u)/2,(y+v)/2+(i%2?.008:-.006),u,v]),.42,t.k||'#a98f6b'));
    if(t.b){t.b.forEach(([x,y,r])=>fl(CIR(x,y,r+.034),'#f4ebd3'));t.b.forEach(([x,y,r],i)=>stk(SO([x-r*1.02,y-r*.35,x-r*1.36,y-r*.2+.01*i]),.4,'#c9b48f'))}g.restore();ink(p)},
  fl2=(p,c)=>{g.fillStyle=c;g.fill(p,'evenodd')},
  turnip=k=>{const t=TRN[k%6];crRoot(t,turnipP(k))},
  // one leaf: its rib from the root to the tip (three points after the first), half its width, its green; s how much of it is stalk, f 1 when its darker half is the right one, b where it is bitten [from,to,side], e where it has been bitten off
  crLeaf=(q,w,c,o)=>{o=o||{};const s=o.s===undefined?.36:o.s,E=o.e||1,N=30,at=t=>{const u=1-t;return[0,1].map(k=>u*u*u*q[k]+3*u*u*t*q[2+k]+3*u*t*t*q[4+k]+t*t*t*q[6+k])},wd=(t,d)=>{if(t<s)return .015+.004*t;const u=(t-s)/(1-s);let h=w*Math.pow(Math.sin(Math.PI*Math.pow(u,.78)),.72)*(1+.1*Math.sin(u*13+(o.z||0)+d)+.05*Math.sin(u*27+(o.z||0)*2-d))+.015*(1-u);if(o.b&&o.b[2]===d&&t>o.b[0]&&t<o.b[1])h=Math.min(h,w*(.2+.3*Math.abs(Math.cos((t-o.b[0])/(o.b[1]-o.b[0])*Math.PI*2))));return Math.max(h,.004)},A=[],B=[],M=[];
    for(let i=0;i<=N;i++){const t=i/N*E,[x,y]=at(t),[a,b]=at(Math.max(0,t-.02)),[p,r]=at(Math.min(1,t+.02)),l=Math.hypot(p-a,r-b)||1,nx=-(r-b)/l,ny=(p-a)/l;M.push([x,y]);const h1=wd(t,1),h2=wd(t,-1);A.push([x+nx*h1,y+ny*h1]);B.push([x-nx*h2,y-ny*h2])}
    let T=[];if(E<1){const[a,b]=A[N],[p,r]=B[N],[x,y]=at(E-.13);T=[[lerp(a,x,.55),lerp(b,y,.6)],[lerp(a,x,.8),lerp(b,y,.25)],[lerp(x,p,.35),lerp(y,r,.75)],[lerp(x,p,.6),lerp(y,r,.35)]]}
    const P=crPath([...A,...T,...B.slice().reverse()]),H=crPath([...(o.f?A:B),...M.slice().reverse()]);fl(P,c);g.save();g.clip(P);fl(H,sh(c,.055));g.restore();const V=[];M.forEach(([x,y],i)=>{if(i>N*.2&&i<N*(E<1?.8:.9)&&i%4===0)V.push(x,y)});stk(SO(V),.45,'#5f7038');
    if(w>.075)[.5,.68].forEach((t,i)=>{if(t<E-.15){const[x,y]=at(t),d=i?1:-1,[a,b]=at(t+.13),l=Math.hypot(a-x,b-y)||1,nx=-(b-y)/l*d,ny=(a-x)/l*d;stk(SO([x,y,a+nx*w*.34-(a-x)*.35,b+ny*w*.34-(b-y)*.35,a+nx*w*.62,b+ny*w*.62]),.38,'#66783a')}});cel(P,'rgba(0,0,0,0)',{sd:0,lw:.85})},
  CG1='#8fa24e',CG2='#7f9246',CG3='#9aa853',CG4='#b0a453',
  TOPS=[
  ()=>{crLeaf([.02,.0,.12,-.1,.26,-.16,.33,-.3],.075,CG2,{z:4,f:1});crLeaf([-.03,.0,-.1,-.12,-.26,-.2,-.35,-.31],.09,CG2,{z:1});crLeaf([.0,.005,-.01,-.16,.07,-.34,.05,-.5],.105,CG1,{z:2,f:1})},
  ()=>{crLeaf([.02,.0,.08,-.18,.24,-.32,.34,-.14],.056,CG4,{z:3,f:1,s:.5});crLeaf([-.02,.0,-.04,-.18,-.19,-.33,-.17,-.5],.066,CG2,{z:6});crLeaf([.0,.005,.03,-.17,.03,-.31,.11,-.46],.062,CG1,{z:9,f:1})},
  ()=>{crLeaf([-.03,.0,-.14,-.08,-.22,-.12,-.37,-.13],.062,CG2,{z:8});crLeaf([.03,.0,.12,-.1,.22,-.24,.21,-.4],.075,CG2,{z:5,f:1,b:[.56,.82,1]});crLeaf([-.01,.0,-.05,-.16,-.16,-.3,-.13,-.44],.078,CG1,{z:2});crLeaf([.02,.005,.1,-.05,.2,-.06,.33,-.13],.045,CG3,{z:1,f:1})},
  ()=>{crLeaf([.01,.0,.06,-.1,.16,-.18,.19,-.31],.062,CG2,{z:3,f:1});crLeaf([-.01,.005,-.03,-.12,-.12,-.22,-.09,-.38],.07,CG3,{z:7})},
  ()=>{crLeaf([.02,.0,.1,-.12,.2,-.2,.31,-.34],.08,CG2,{z:2,f:1,e:.7});crLeaf([-.02,.0,-.1,-.16,-.28,-.3,-.37,-.1],.062,CG3,{z:5,s:.44});crLeaf([.0,.005,.0,-.18,-.06,-.3,-.05,-.5],.092,CG1,{z:3,b:[.6,.86,-1]})},
  ()=>{crLeaf([.05,.0,.18,-.12,.37,-.22,.39,-.01],.07,CG4,{z:4,f:1,s:.42});crLeaf([-.05,.0,-.14,-.1,-.3,-.16,-.39,-.28],.092,CG2,{z:1,b:[.52,.78,-1]});crLeaf([.03,.0,.06,-.15,.2,-.26,.21,-.42],.088,CG2,{z:7,f:1});crLeaf([-.01,.008,-.03,-.15,-.1,-.3,-.06,-.49],.1,CG1,{z:9})}],
  tops=k=>TOPS[k%6](),
  /* ---- carrots: the same rules ---- */
  CRT=[
  {p:[-.09,-.01,0,.014,.1,-.015,.165,.05,.172,.17,.14,.36,.095,.55,.045,.74,.0,.9,-.055,1.1,-.055,.92,-.06,.76,-.09,.56,-.13,.36,-.168,.18,-.155,.045],c:'#c9773f',v:['#a9623b',.4,.05,.13,.085,.02,.06,-.1,.1,-.4,.06],d:[-.05,-.01],k:'#94502c',m:[[-.15,.19,-.08,.2],[.06,.27,.15,.255],[-.11,.4,-.06,.415],[.03,.5,.1,.485],[-.06,.68,-.03,.685]],h:[[.07,.62,.14,.66]]},
  // short, with two toes
  {p:[-.11,-.01,0,.014,.11,-.02,.2,.045,.22,.19,.195,.34,.17,.47,.195,.6,.165,.7,.115,.61,.07,.535,.03,.6,.0,.74,-.055,.88,-.075,.73,-.095,.56,-.15,.4,-.205,.22,-.19,.055],c:'#c26c38',v:['#9f5a38',.4,.07,.16,.06,.06,.1,-.06,.075,-.4,.09],d:[-.055,-.02],k:'#8d4a2a',m:[[-.18,.24,-.12,.25],[.1,.19,.2,.18],[-.05,.34,.03,.35],[.1,.42,.16,.41],[-.07,.6,-.03,.61]],h:[[-.13,.42,-.21,.46],[.19,.4,.26,.42]]},
  // it had to find its way
  {p:[-.07,-.01,0,.012,.075,-.012,.132,.05,.13,.18,.075,.32,.035,.44,.065,.56,.115,.68,.105,.82,.045,.94,-.03,1.05,.015,.9,.04,.78,.025,.67,-.035,.56,-.08,.44,-.065,.3,-.105,.17,-.122,.045],c:'#d08446',v:['#b06a3e',.4,.06,.08,.045,-.02,.08,-.4,.05],d:[-.04,-.005],k:'#a05a30',m:[[-.09,.16,-.04,.165],[.03,.24,.09,.235],[-.06,.42,-.01,.43],[.05,.66,.1,.655]],h:[[-.05,.52,-.13,.55]]}],
  carrotV=k=>{const t=CRT[k%3];crRoot(t,crPath(crLine(t.p)))},
  carrotP=k=>crPath(crLine(CRT[k%3].p)),
  // a carrot's leaf: a rib and small ragged sprays along it, closer and smaller towards the tip
  crSpray=(x,y,r,a,z)=>{const L=[];for(let i=0;i<22;i++){const t=i/22*Math.PI*2,q=r*(1+.24*Math.sin(t*5+z)+.1*Math.sin(t*9+z*2)),u=Math.cos(t)*q*1.3,v=Math.sin(t)*q*.72;L.push([x+u*Math.cos(a)-v*Math.sin(a),y+u*Math.sin(a)+v*Math.cos(a)])}return crPath(L)},
  crFrond=(q,r,n,c,z)=>{const at=t=>{const u=1-t;return[0,1].map(k=>u*u*u*q[k]+3*u*u*t*q[2+k]+3*u*t*t*q[4+k]+t*t*t*q[6+k])},H=[];for(let i=0;i<n;i++){const t=.38+.62*i/(n-1),[x,y]=at(t),[a,b]=at(Math.max(0,t-.04)),l=Math.hypot(x-a,y-b)||1,ux=(x-a)/l,uy=(y-b)/l,s=r*(1.4-.55*i/(n-1)),d=i===n-1?0:i%2?1:-1,e=s*.82*d;H.push(crSpray(x-uy*e,y+ux*e,s,Math.atan2(uy,ux)+d*.75,z+i*1.7))}
    const V=[];for(let i=0;i<7;i++)V.push(...at(i/6));cord(SO(V),.022,sh(c,.06));g.lineWidth=OLW/K*1.7;g.strokeStyle=OUT;g.lineJoin='round';H.forEach(p=>g.stroke(p));H.forEach((p,i)=>fl(p,i%3===1?sh(c,.045):c));stk(SO(V.slice(4,12)),.42,sh(c,.16))},
  CTOP=[
  ()=>{crFrond([.02,.0,.1,-.14,.24,-.24,.31,-.4],.052,6,'#7c9048',2);crFrond([-.02,.0,-.08,-.16,-.2,-.24,-.29,-.36],.05,6,'#7c9048',5);crFrond([.0,.005,.0,-.2,-.04,-.38,.02,-.57],.06,7,'#8a9d4d',8)},
  ()=>{crFrond([.03,.0,.12,-.12,.28,-.26,.35,-.08],.045,6,'#a39d52',3);crFrond([-.01,.005,-.06,-.18,-.17,-.34,-.15,-.52],.06,7,'#84974a',6)},
  ()=>{crFrond([-.02,.0,-.12,-.1,-.24,-.12,-.35,-.2],.046,6,'#7c9048',9);crFrond([.01,.0,.06,-.2,.2,-.34,.19,-.54],.055,7,'#8a9d4d',4);crFrond([.0,.005,-.03,-.12,-.1,-.24,-.09,-.35],.042,5,'#7c9048',1)}],
  carrotTop=k=>CTOP[k%3]();
