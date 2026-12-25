// region 1, the way home: the well. Helpers others could use: W.pot, W.ratX, W.fern, W.ivy, W.kibble (all in units, drawn with the game's brushes)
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
// a rat that does not stand on the ground: it hangs, climbs or falls. (0,0) is its neck, its back to -x, its belly to +x, the rump down.
// P: hd [x,y,turn] its head, H [[x,y] far paw,[x,y] near paw], F [[x,y,turn] far, near] its feet, T its tail, pot [k,x,y,turn] or null, sx,sy the body's stretch, and what ratHead takes
W.ratX=(x,y,s,face,rot,P)=>tf(x,y,s,()=>{g.scale(face,1);g.rotate(rot||0);const fur=P.fur||'#7c6a5c',fur2=sh(fur,.12),pink='#c8928a',belly='#b49c84',sy=P.sy||1,sx=P.sx||1,far=sh(fur,.13);
  const paw=(X,Y,a,c)=>tf(X,Y,1,()=>{[[-.035,-.5],[-.012,-.16],[.013,.16],[.036,.5]].forEach(([u,q])=>tf(u,-.012,1,()=>cel(SP([-.013,.012,-.012,-.045,0,-.062,.012,-.045,.013,.012]),c,{sd:0,lw:.6}),q));cel(SP([-.045,-.01,-.03,-.035,.03,-.035,.045,-.01,.034,.035,-.034,.035]),c,{sd:0,lw:.7})},a);
  const foot=(X,Y,a,c)=>tf(X,Y,1,()=>cel(SP([-.035,.02,-.04,-.025,.01,-.045,.09,-.04,.13,-.02,.125,.008,.04,.022]),c,{sd:.008,lw:.75}),a);
  const limb1=(A,B,bend,w0,w1,c)=>{const mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2,dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy)||1;taper([A[0],A[1],mx-dy/l*bend,my+dx/l*bend,B[0],B[1]],w0,w1,c,{lw:.9});return Math.atan2(B[1]-my-dx/l*bend,B[0]-mx+dy/l*bend)},
    soft=(X,Y,r)=>{const q=g.createRadialGradient(X,Y,0,X,Y,r);q.addColorStop(0,fur);q.addColorStop(.6,fur);q.addColorStop(1,rgba(fur,0));g.fillStyle=q;g.fillRect(X-r,Y-r,2*r,2*r)};
  const SH=[.05*sx,.1*sy],HP=[-.02*sx,.56*sy],near=()=>{const [X,Y,t]=P.H[1],a=limb1(SH,[X,Y],P.H[1][3]??.06,.14,.055,mix(fur,fur2,.15));paw(X,Y,t??a+Math.PI/2,pink)};
  if(P.pass===2){near();return}
  taper(P.T,.07,.018,pink,{sd:.01});
  {const [X,Y,t]=P.F[0];limb1([HP[0]+.03,HP[1]],[X,Y],P.F[0][3]??-.06,.17,.05,far);foot(X,Y,t,mix(pink,'#5a3630',.35))}
  {const [X,Y,t]=P.H[0],a=limb1([SH[0]+.02,SH[1]],[X,Y],P.H[0][3]??.05,.11,.05,far);paw(X,Y,t??a+Math.PI/2,mix(pink,'#5a3630',.3))}
  const B=SP([-.08,-.1,-.22,.02,-.32,.22,-.34,.44,-.25,.66,-.06,.74,.12,.68,.2,.48,.19,.24,.15,.04,.06,-.08].map((v,i)=>v*(i%2?sy:sx)));cel(B,fur,{sd:.08,dx:-.5,sc:fur2,lw:1});
  g.save();g.clip(B);fl(SP([.1,-.02,.05,.2,.03,.45,.0,.62,.1,.8,.4,.6,.4,.1].map((v,i)=>v*(i%2?sy:sx))),belly);[[-.24,.2,-.2,.27],[-.27,.42,-.22,.48],[-.14,.08,-.1,.15],[-.15,.36,-.12,.43]].forEach(a=>stk(SO(a.map((v,i)=>v*(i%2?sy:sx))),.4,fur2));g.restore();ink(B,1);
  const hd=()=>tf(P.hd[0],P.hd[1],P.hk||1.08,()=>{ratHead({t:1.2,...P},{fur,fur2,pink,w:P.wind||0,l:0,hu:0,wk:0,t:1.2,rn:0,ang:P.ang??1,up_:0,ov:false,dd:0,pr:0});if(P.pot)W.pot(P.pot[1],P.pot[2],P.pot[4]||.95,P.pot[3],P.pot[0])},P.hd[2]);
  if(!P.headLast)hd();
  {const [X,Y,t]=P.F[1];limb1(HP,[X,Y],P.F[1][3]??-.08,.24,.055,mix(fur,fur2,.3));g.save();g.clip(B);soft(HP[0]-.02,HP[1]-.03,.17);g.restore();foot(X,Y,t,pink)}
  if(P.pass!==1){near();g.save();g.clip(B);soft(SH[0]-.03,SH[1]+.03,.1);g.restore()}
  if(P.headLast)hd()});
// a mole's nightcap, knitted: (0,0) the middle of its brim, the tip falls to the back. f: the side it looks to
W.cap=(x,y,s,f,r,c)=>tf(x,y,s,()=>{g.scale(f,1);c=c||'#a84a3e';const b=SP([.17,-.02,.12,-.17,-.02,-.27,-.2,-.25,-.34,-.1,-.37,.04,-.31,.06,-.25,-.05,-.17,-.09,-.17,0,0,.03]);cel(b,c,{sd:.04,lw:.95});g.save();g.clip(b);[[-.2,-.3,-.18,-.18,-.24,-.05],[-.04,-.32,-.05,-.18,-.08,0]].forEach(a=>{g.lineWidth=.05;g.strokeStyle='#d8c39a';g.lineCap='butt';g.stroke(SO(a))});g.restore();ink(b,.95);
  cel(RPB([-.19,-.055,.18,-.06,.185,.03,-.185,.045],.035,.02,3),'#d8c39a',{sd:.015,lw:.85});cel(CIR(-.345,.085,.05),'#e6dac0',{sd:.012,lw:.8})},(r||0)*f);
// a fern: soft fronds that arch out of a crack and hang at their tips, small round leaflets in pairs. d: the side it leans to
W.fern=(x,y,s,d,seed,c)=>tf(x,y,s,()=>{const R=mulb(seed),n=4+(R()*2|0);c=c||'#74875a';for(const i of [0,3,1,4,2].filter(i=>i<n)){const u=i/(n-1),a=lerp(-1.15,.3,u)+(R()-.5)*.2,L=.62+.3*Math.sin(Math.PI*u)+R()*.12,dr=.55+.2*R(),X=k=>[d*Math.cos(a)*L*k*(1-.12*k),Math.sin(a)*L*k+dr*L*k*k],cc=[c,sh(c,.07),hi(c,.05)][i%3],N=9,p=new Path2D();
    for(let k=1;k<=N;k++){const t=(k+.6)/(N+1.2),q=X(t),z=X(t+.03),an=Math.atan2(z[1]-q[1],z[0]-q[0]),w=(.03+.135*Math.sin(Math.PI*Math.min(1,.16+t*.86))**1.1)*(.9+R()*.2);[-1,1].forEach(e=>{const b=an+e*(1.12-.35*t);p.addPath(ELL(q[0]+Math.cos(b)*w*.52,q[1]+Math.sin(b)*w*.52,w*.6,.031*(1-.35*t),b))})}
    p.addPath(ELL(...X(1),.04,.02,Math.atan2(X(1)[1]-X(.95)[1],X(1)[0]-X(.95)[0])));const st=SO([0,0,...X(.35),...X(.7),...X(1)]);
    g.lineWidth=OLW*.85/K;g.strokeStyle=OUT;g.lineJoin='round';g.stroke(p);g.lineWidth=.02+OLW*.7/K;g.stroke(st);fl(p,cc);g.lineWidth=.018;g.strokeStyle=sh(cc,.1);g.stroke(st)}});
// ivy: a stem that hangs along the wall, leaves of every size
W.ivy=(pts,seed,c)=>{const R=mulb(seed);c=c||'#5f7a48';cord(SO(pts),.018,'#6a5238');const P=sampleSO(pts,1),n=P.length/2;for(let i=2;i<n;i+=2+(R()*3|0)){const x=P[i*2],y=P[i*2+1],s=.75+R()*.7,d=R()<.5?-1:1;tf(x+d*.05,y,s,()=>{const q=SP([0,-.015,-.05,-.065,-.11,-.04,-.115,.03,-.07,.085,-.03,.12,.005,.175,.035,.115,.075,.08,.115,.025,.105,-.045,.045,-.065],.8);cel(q,R()<.4?hi(c,.07):c,{sd:.02,lw:.7});stk(SO([0,-.01,-.005,.12]),.35,sh(c,.25))},d*(.4+R()*.6))}};

// a well bucket. (0,0) the middle of its rim, w half its width there, h its depth; tilt it from outside
W.kibble=(w,h,seed)=>{const R=mulb(seed),b=w*.8,n=8,X=(u,v)=>[lerp(-w,w,u)*lerp(1,b/w,v)+Math.sin(v*Math.PI)*.05*(u*2-1),v*h-.07*Math.sin(Math.PI*u)*(1-v)-.03*Math.sin(Math.PI*u)*v],side=[];for(let v=0;v<=1;v+=.25)side.push(X(0,v));
  const o=[];for(let i=0;i<=8;i++)o.push(X(0,1-i/8));for(let i=1;i<=8;i++)o.push(X(i/8,0));for(let i=1;i<=8;i++)o.push(X(1,i/8));for(let i=1;i<8;i++)o.push(X(1-i/8,1));const p=PL(o.flat(),1);p.closePath();p._bb=bbOf(o.flat());
  const cut=[0];for(let i=1;i<n;i++)cut.push(i/n+(R()-.5)*.045);cut.push(1);inkSil(p,1.3);g.save();g.clip(p);
  for(let i=0;i<n;i++){const c=mix('#8a6040','#a67a4e',R()),q=[];for(let v=0;v<=1.001;v+=.25)q.push(...X(cut[i],v));for(let v=1;v>=-.001;v-=.25)q.push(...X(cut[i+1],v));const z=PL(q,1);z.closePath();z._bb=bbOf(q);cel(z,c,{sd:.07,dx:.8,dy:.1,lw:.85});
    const m=(cut[i]+cut[i+1])/2;for(let k=0;k<2;k++){const u=m+(k-.5)*.045+(R()-.5)*.02,v=.12+R()*.5,l=.14+R()*.2;stk(SO([...X(u,v),...X(u+.006,v+l/2),...X(u,v+l)]),.4,sh(c,.2))}if(R()<.35){const [x,y]=X(m,.35+R()*.4);fl(ELL(x,y,.028,.04),sh(c,.28))}}
  fl(p,W.lg(-w,0,w,0,[[0,rgba('#2a1a14',.4)],[.22,rgba('#2a1a14',0)],[.7,rgba('#2a1a14',0)],[1,rgba('#2a1a14',.5)]]));g.restore();ink(p,1.2);
  // two iron hoops, their rivets not evenly placed
  [[.34,.1],[.8,.1]].forEach(([v,t],j)=>{const A=[],B=[];for(let i=0;i<=8;i++){const [x,y]=X(i/8,v),e=(i/8-.5)*.05;A.push(x+e,y-t/2*h);B.unshift(x+e,y+t/2*h)}const C=[];for(let i=0;i<B.length;i+=2)C.push(B[i+0],B[i+1]);const D=[];for(let i=8;i>=0;i--){const [x,y]=X(i/8,v),e=(i/8-.5)*.05;D.push(x+e,y+t/2*h)}const q=PL([...A,...D],1);q.closePath();q._bb=bbOf([...A,...D]);cel(q,'#62676e',{sd:.04,lw:1});g.save();g.clip(q);stk(PL(A.map((z,i)=>i%2?z+.035:z),1),.6,'#8d939b');fl(EL(lerp(-w,w,.3+j*.4),v*h,.16,.09),rgba('#8a5236',.45));g.restore();[.09,.52,.9].forEach((u,i)=>{const [x,y]=X(u+(j?.03:-.02)*(i-1),v);cel(CIR(x,y,.028),'#9aa0a8',{sd:0,lw:.55})})})};
W.kibbleRim=(w,R0)=>{const A=[],B=[];for(let i=0;i<=10;i++){const u=i/10,x=lerp(-w-.09,w+.09,u),y=-.07*Math.sin(Math.PI*u);A.push(x,y-.085);B.unshift([x,y+.085])}const q=PL([...A,...B.flat()],1);q.closePath();q._bb=bbOf([...A,...B.flat()]);cel(q,'#9b7048',{sd:.045,lw:1.05});[[-.95,-.5],[-.3,.35],[.55,1.0]].forEach(([a,b],i)=>stk(SO([a*w,-.075+.02*(i%2),(a+b)/2*w,-.085,b*w,-.07]),.4,sh('#9b7048',.2)))};
const CX=4,YE=10.2,Y0=1.56,KD=.74,RX=y=>1.56+1.2*Math.pow(Math.max(0,(y-Y0)/7.6),.62),KY=y=>(YE-y)/(YE-Y0)*KD;
// one place on the round back wall: a from 0 (left) to 1 (right)
const at=(a,y)=>{const t=Math.PI*a,r=RX(y);return[CX-r*Math.cos(t),y+r*KY(y)*Math.sin(t)]};
W.pic('bucket',{w:8,h:15,u:42},()=>{
  W.all('#1b2c2e');
  /* ---- the sky, the roof over the well, the hen ---- */
  const disc=()=>{const p=new Path2D();p.ellipse(CX,Y0,RX(Y0),RX(Y0)*KD,0,0,TAU);p.closePath();p._bb=[CX-1.6,Y0-1.2,CX+1.6,Y0+1.2];return p};
  // the round wall behind, course upon course, smaller and flatter toward the light
  const back=W.layer(()=>{W.all('#4d4a44');const R=mulb(77),rows=[];let y=16.2;while(y>Y0+.02){const h=.6*(RX(y)/2.72)**1.15*(.76+R()*.5)*(y<5?.86:1);rows.push([y,Math.max(Y0,y-h)]);y-=h}
    let off=.3;rows.forEach(([b,t],r)=>{const n=7,cut=[0];off=(off+.37+R()*.2)%1;for(let i=0;i<n;i++)cut.push((i+off+(R()-.5)*.62)/n);cut.push(1);for(let i=1;i<cut.length;i++){const a0=cut[i-1],a1=cut[i];if(a1-a0<.035)continue;const m=.0055,gp=.026*RX(b)/2.7,pt=[];for(let k=0;k<=3;k++)pt.push(...at(lerp(a0+m,a1-m,k/3),b-gp));for(let k=3;k>=0;k--)pt.push(...at(lerp(a0+m,a1-m,k/3),t+gp));
        const cols=['#a89c88','#988d7c','#b0a48e','#8f8a78','#a3937c'],c=mix(cols[R()*5|0],'#6f8064',clamp((b-6)/9,0,.5)*R()),w=Math.abs(pt[0]-pt[6]);if(w<.05)continue;const jj=.05*RX(b)/2.7*clamp((b-1.8)/3,0,1);for(let k=0;k<pt.length;k++)pt[k]+=(R()-.5)*jj*(k%2?1.5:1);const p=RPB(pt,Math.min(.07,w*.25)*RX(b)/2.7,.02,r*31+i,.5);
        cel(p,c,{sd:.055*RX(b)/2.7,dx:.3,lw:lerp(.55,.95,clamp((b-1.5)/7,0,1))});
        g.save();g.clip(p);if(R()<.5)fl(EL(lerp(pt[8],pt[14],.4),pt[9]+.07,w*.24,.025),rgba('#fff6e0',.2));
        const e0=R(),e1=R();if(e0<.12&&w>.45)stk(SO([lerp(pt[0],pt[6],.2+.6*e1),pt[1]-.01,lerp(pt[0],pt[6],.26+.55*e1),lerp(pt[1],pt[9],.4),lerp(pt[0],pt[6],.2+.62*e1),lerp(pt[1],pt[9],.66+.3*e1)]),.45,sh(c,.28));
        // moss in the damp joints
        if(R()<.3&&b<8.5&&w>.25)fl(SP([pt[0],pt[1]+.02,pt[2],pt[3]-.05,pt[4],pt[5]-.03,pt[6],pt[7]+.02]),rgba('#6d7a50',.4));g.restore()}})});
  // where the wall has fallen in: one looks out into the village
  const HO=PL(W.rough([1.62,12.7,1.5,12.2,1.75,11.75,1.7,11.35,2.15,11.05,2.6,11.2,2.78,11.5,3.05,11.7,2.98,12.2,3.12,12.5,2.8,12.85,2.3,12.8,2.1,12.98],.04,8,1.1));
  W.lite(back,[[0,'#fff2d2'],[.14,'#f3e6bd'],[.32,'#aebd9c'],[.52,'#5a918a'],[.72,'#27545a'],[.88,'#123039'],[1,'#081a22']],[[4,1.8,3.6,'#fff0c8',.5],[2.3,6.2,2.6,'#8fae90',.22]],{paint:(x,k)=>{// round: the sides lie in shade
    const q=x.createLinearGradient(CX*k-3*k,0,CX*k+3*k,0);x.globalCompositeOperation='multiply';q.addColorStop(0,'#5f7478');q.addColorStop(.3,'#d8e0d8');q.addColorStop(.46,'#ffffff');q.addColorStop(.72,'#b9c4bd');q.addColorStop(1,'#475a60');x.fillStyle=q;x.fillRect(0,0,9*k,16*k)}});
  W.put(back);
  /* the village behind the hole */
  g.save();g.clip(HO);fl(HO,W.lg(0,11,0,13,[[0,'#1f5662'],[1,'#3a7f80']]));W.put(W.tint(W.layer(()=>{W.pillar(1.95,14,.9,2.2,5);W.pillar(2.75,14.2,.8,2.75,9)}),'#22525e',.8));W.eye(2.72,11.78,.13,'#f8cb7c',.4);W.glow(2.12,12.2,1,'#ffb458',.5);W.win(2.12,12.52,.5,.66,{bare:1,who:(x,y)=>{W.beast(bruteArt,x-.2,y+.4,.68,1,{});W.cap(x-.02,y-.33,.72,1,-.12)}});g.restore();
  {const L=W.layer(()=>{g.lineJoin='round';g.lineWidth=.34;g.strokeStyle='#5a5a52';g.stroke(HO);const R=mulb(12),P=[[1.62,12.7],[1.5,12.2],[1.75,11.75],[1.7,11.35],[2.15,11.05],[2.6,11.2],[2.78,11.5],[3.05,11.7],[2.98,12.2],[3.12,12.5],[2.8,12.85],[2.3,12.8],[2.1,12.98]];
      // the inside of the wall: broken stones, one beside the other, none like the next; two have slid down onto the sill
      P.forEach(([x,y],i)=>{const n=P[(i+1)%P.length],mx=(x+n[0])/2,my=(y+n[1])/2,a=Math.atan2(n[1]-y,n[0]-x),l=Math.hypot(n[0]-x,n[1]-y);const ox=(mx-2.35),oy=(my-12),oo=.07/Math.hypot(ox,oy);tf(mx+ox*oo,my+oy*oo,1,()=>{const w=l*[.5,.58,.47,.55,.6,.5,.56,.62,.5,.55,.5,.6,.52][i],j=()=>(R()-.5)*.07,t=(.1+R()*.08)*[1,1.5,1,.8,1.25,.75,1.4,1,1.2,.8,1,1.35,1][i];cel(RPB([-w+j(),-t,0,-t*1.25+j(),w+j(),-t,w*.9,t*.9+j(),.02,t*1.5+j(),-w*.92,t],.035,.02,i*13),mix('#a89c88','#7f8f78',R()),{sd:.04,lw:.95})},a+(R()-.5)*.35)});
      [[2.2,12.7,.13,3],[2.43,12.73,.09,5]].forEach(([x,y,q,k])=>rockStone(x,y,q,'#9a8f7e',mulb(k),.9))});
    W.lite(L,'#3b6a70',[[2.4,12.1,1.1,'#f2c080',.75]]);W.put(L);W.glow(2.4,12.2,1.9,'#f0b468',.2)}
  /* sky */
  const dp=disc();g.save();g.clip(dp);fl(dp,W.lg(0,.6,0,2.7,[[0,'#a9d3dc'],[.6,'#dcecdc'],[1,'#fff4d6']]));
  fl(PUFF([2.95,2.0,.2,3.2,1.92,.24,3.48,2.02,.17]),rgba('#ffffff',.8));fl(PUFF([4.35,1.98,.1,4.5,1.93,.13,4.64,1.99,.1]),rgba('#ffffff',.75));g.restore();
  /* daylight in the damp air */
  W.beam(4.05,1.1,12.5,2.2,4.6,.1,'#ffeebc',.46);W.glow(4,2.3,3.8,'#ffe9b0',.5,1);W.mist(12.6,2.6,'#2f6a70',.3,6,7);
  /* the roof of the well, its windlass and the hen */
  const top=W.layer(()=>{g.save();g.clip(dp);
[[2.98,3.06],[5.02,4.95]].forEach(([a,b])=>plank(a,2.6,b,1.0,.14,'#7d5a3e',{sd:.03,lw:.85}));
    // the little roof: two slopes of boards seen from below, the ridge between them
    [[2.38,1.42,4.02,.52,-1],[5.66,1.38,3.98,.52,1]].forEach(([x0,y0,x1,y1,d])=>{for(let i=0;i<5;i++){const u=i/5,v=(i+1.08)/5,X=(t,o)=>[lerp(x1,x0,t)+d*o*.04,lerp(y1,y0,t)-o];const p=RPB([...X(u,0),...X(v,-.02),...X(v,.17),...X(u,.17)],.015,.02,i*7+x0);cel(p,['#8f5b46','#a0684e','#875341','#9a6349','#8f5b46'][(i+(d>0?2:0))%5],{sd:.03,lw:.8})}});
    cel(RPB([3.88,.62,4.12,.62,4.1,.36,3.9,.36],.03,.02,3),'#7d4c3a',{sd:.03,lw:.85});g.restore();
    plank(3.02,1.6,5.0,1.57,.15,'#a67a52',{sd:.03,lw:.9});for(let i=0;i<5;i++)cord(SO([3.83+i*.08,1.51,3.85+i*.08,1.59,3.84+i*.08,1.67]),.046,'#d0b680');
    cord(SO([5.0,1.57,5.16,1.57,5.18,1.8,5.29,1.81]),.03,'#6f747b')});
  W.lite(top,'#cbb894',[[4,1.9,1.7,'#fff0cc',.6]]);W.put(top);
  const hen=W.layer(()=>chicken(4.7,2.655,.88,.72,-1));W.lite(hen,'#c9b795',[[4.6,2.1,1.2,'#fff4d8',.6]]);
  /* ---- what the well is cut out of: earth, and the stones that stand along the cut ---- */
  const OUTL=[];for(let y=15.4;y>Y0+.01;y-=.2)OUTL.push([CX-RX(y),y]);for(let i=0;i<=20;i++){const a=Math.PI*(1-i/20);OUTL.push([CX+RX(Y0)*Math.cos(a),Y0-RX(Y0)*KD*Math.sin(a)])}for(let y=Y0+.2;y<=15.5;y+=.2)OUTL.push([CX+RX(y),y]);
  const front=W.layer(()=>{const p=PL([...OUTL.flat(),9,15.5,9,-1,-1,-1,-1,15.5],1);p.closePath();p._bb=[-1,-1,9,15.5];W.rock(p,'#7b6450',18,{stones:.22,noink:1,st:1});
    const R=mulb(31),L=[0];for(let i=1;i<OUTL.length;i++)L.push(L[i-1]+Math.hypot(OUTL[i][0]-OUTL[i-1][0],OUTL[i][1]-OUTL[i-1][1]));const T=L[L.length-1],pos=l=>{l=clamp(l,0,T-.001);let i=1;while(L[i]<l)i++;const u=(l-L[i-1])/(L[i]-L[i-1]),a=OUTL[i-1],b=OUTL[i],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy);return[lerp(a[0],b[0],u),lerp(a[1],b[1],u),dy/d,-dx/d]};
    const BD=[],BE=[];let l=.0;const S=[];while(l<T){const y=pos(l)[1],k=RX(Math.max(y,Y0))/2.72,big=R(),s=(big<.25?.3+R()*.12:big>.75?.72+R()*.3:.44+R()*.24)*k;S.push([l,Math.min(T,l+s),(big>.75?.34+R()*.1:.38+R()*.34)*k,k]);l+=s}
    // the mortar behind them
    const Q=[];for(let i=0;i<=120;i++){const q=pos(T*i/120),k=RX(Math.max(q[1],Y0))/2.72;Q.push(q[0]+q[2]*.66*k,q[1]+q[3]*.66*k)}const mt=PL([...OUTL.flat(),...Q.reduce((a,v,i)=>{if(i%2===0)a.unshift(v,Q[i+1]);return a},[])],1);mt.closePath();fl(mt,'#4c443c');
    S.forEach(([a,b,t,k],i)=>{const m=.022*k,A=pos(a+m),C=pos((a+b)/2),B=pos(b-m),j=()=>(R()-.5)*.05*k,o=(q,d)=>[q[0]+q[2]*d+j(),q[1]+q[3]*d+j()],pt=[...o(A,-.02),...o(C,-.035*k),...o(B,-.02),...o(B,t),...o(C,t+.03),...o(A,t*(.85+R()*.2))],c=mix(['#a89c88','#988d7c','#b0a48e','#8f8a78'][R()*4|0],'#6f8064',R()*.35);cel(RPB(pt,.07*k,.02,i*17,.5),c,{sd:.06*k,lw:.95});if(R()<.13)stk(SO([C[0]-C[2]*.03,C[1]-C[3]*.03,C[0]+C[2]*t*.3-C[3]*.035,C[1]+C[3]*t*.3+C[2]*.035,C[0]+C[2]*t*.62-C[3]*.02,C[1]+C[3]*t*.62+C[2]*.02]),.45,sh(c,.28))});
    // ferns and ivy, only where the day still reaches
    W.ivy([5.62,1.9,5.72,2.5,5.6,3.1,5.78,3.7,5.68,4.4],9);W.ivy([5.5,1.7,5.42,2.3,5.52,2.75],14);W.fern(2.12,3.9,1.0,1,3);W.fern(6.05,5.15,.85,-1,8);W.fern(1.74,5.95,.7,1,15);W.fern(2.42,2.25,.55,1,21);
  });
  W.lite(front,[[0,'#8f7656'],[.12,'#84795a'],[.34,'#5a675c'],[.58,'#28505a'],[.8,'#153641'],[1,'#0a2029']],[[4,1.7,2.5,'#fff0c8',.8],[2.2,4.6,1.4,'#a8b890',.4],[5.9,4.4,1.4,'#b8c098',.4]]);
  /* ---- the bucket and everybody in it ---- */
  const RX0=4.03,RY=5.3,TL=-.13,W0=1.36;
  let LX=[3.5,6.1];const act=W.layer(()=>{
    // the rope: from the windlass, thicker as it comes nearer
    {const y0=1.64,y1=RY-.1,p=PL([3.985,y0,4.03,y0,RX0+.052,y1,RX0-.052,y1],1);p.closePath();p._bb=[3.95,y0,4.1,y1];cel(p,'#c2a874',{sd:.02,lw:.9});let y=y0+.1;while(y<y1){const w=lerp(.018,.05,(y-y0)/(y1-y0)),x=lerp(4.007,RX0,(y-y0)/(y1-y0));stk(PL([x-w,y+w*.9,x+w,y-w*.9],1),.4,'#8a6a40');y+=w*3.1}}
    // it hangs crooked: whoever hangs on it pulls its left side down
    tf(RX0,RY,1,()=>{const H=2.5;// from the ring down to the rim
      tf(0,H,1,()=>{const f=[.12,.3];
        const b=new Path2D();b.moveTo(-W0,.02);b.bezierCurveTo(-W0-.04,-1.35,-.75,-H+.18,0,-H+.13);b.bezierCurveTo(.75,-H+.18,W0+.04,-1.35,W0,.02);cord(b,.062,'#747a82');
        tf(0,-H+.03,1,()=>{cel(RING(.12,.06),'#747a82',{sd:.02,lw:.9});lash(0,-.2,Math.PI/2,.22,.15,4)});
        W.me(f[0],f[1],1.72,{face:-1,q:.262,lampA:0,sm:{}})});
      },TL);
    const T=(x,y)=>{const c=Math.cos(TL),n=Math.sin(TL),Y=y+2.5;return[RX0+x*c-Y*n,RY+x*n+Y*c]};
    // the loose end under it, and who comes up by it
    const e=T(0,1.55);{const p=SO([e[0],e[1]-.1,e[0]+.02,e[1]+.7,e[0]+.13,e[1]+1.7,e[0]+.02,e[1]+2.6,e[0]+.1,e[1]+3.1]);cord(p,.09,'#ffbe8c');const P=sampleSO([e[0],e[1]-.1,e[0]+.02,e[1]+.7,e[0]+.13,e[1]+1.7,e[0]+.02,e[1]+2.6,e[0]+.1,e[1]+3.1],1);for(let i=2;i<P.length/2-1;i+=2){const x=P[i*2],y=P[i*2+1];stk(PL([x-.04,y+.035,x+.04,y-.035],1),.4,'#8a6a40')}}
    W.ratX(e[0]-.27,e[1]+.8,1.36,1,.06,{hd:[.0,-.13,-.95],H:[[.2,-.42,.2],[.24,.1,.5]],F:[[.23,.62,-.5],[.24,.92,-.3,.1]],T:[-.12,.68,-.3,.86,-.36,1.1,-.24,1.32,-.32,1.5],pot:[2,.03,-.17,-.2],ang:1,gape:.12,fur:'#8d8078'});
    const L={hd:[.03,-.1,-.12],H:[[.52,-.12,.1],[.36,-.05,.15]],F:[[.32,.62,-.9],[.02,1.05,.9,.05]],T:[-.12,.66,-.32,.8,-.5,.74,-.64,.88,-.8,.82],pot:[1,.05,-.17,-.12],gape:.5,ang:1,fur:'#96795f'};
    const q=T(-W0-.55,.08);W.ratX(q[0],q[1],1.46,1,TL+.02,{...L,pass:1});
    tf(RX0,RY,1,()=>tf(0,2.5,1,()=>{W.kibble(W0,1.55,5);W.kibbleRim(W0)}),TL);
    W.ratX(q[0],q[1],1.46,1,TL+.02,{...L,pass:2});
    // the one he has just hit: off it goes, and its pot goes its own way
    W.ratX(5.62,10.42,1.36,1,-.98,{hd:[.03,-.12,-.1],fur:'#a08a70',H:[[.34,-.5,.6],[.6,.14,1.5]],F:[[.5,.42,-1.1],[.42,.92,-.5,.02]],T:[-.12,.68,-.3,.84,-.52,.86,-.66,1.04,-.86,1.02],gape:.6,ang:0,mild:1,sy:.92});
    W.pot(6.15,8.6,1.35,.95,0);
  });
  W.lite(act,[[0,'#d8c8a0'],[.35,'#b9b594'],[.52,'#a3ac98'],[.7,'#6f9490'],[.85,'#33616a'],[1,'#12313c']],[[4,6.0,3.4,'#fff0cc',.8],[2.7,7.0,1.9,'#ffd9a0',.5],[5.9,9.3,2,'#e8e4c0',.45],[4,10,1.6,'#d8dcc0',.3]]);
  W.put(front);W.put(hen);
  W.mist(9.6,5.5,'#4f8f8c',.13,12,6);W.glow(4,7.2,3,'#d8ecc8',.2);
  W.put(act);W.beam(4.1,2,9.5,1.4,3.6,-.1,'#fff2cc',.13);lampBeam(LX[0],LX[1],3.0,Math.PI-.55,.7);
  /* ---- the bottom: black water, and in it, very small, the sky ---- */
  const wy=14.28,wt=new Path2D();wt.ellipse(CX,15.35,3.25,1.08,0,0,TAU);
  g.save();g.clip(wt);fl(wt,W.lg(0,wy,0,15,[[0,'#123a44'],[.35,'#08222b'],[1,'#030d13']]));
  {const R=mulb(8);const sl=(x,y,w,h,c,a)=>{g.save();g.globalAlpha=a;fl(SP([x-w,y,x-w*.4,y-h,x+w*.3,y-h*.8,x+w,y+.004,x+w*.45,y+h*.9,x-w*.35,y+h]),c);g.restore()};
    sl(4.02,14.62,.5,.075,'#e9f3dc',.95);sl(4.16,14.76,.36,.035,'#cfe6d4',.8);sl(3.86,14.86,.24,.026,'#bcd8cc',.65);sl(4.1,14.5,.22,.022,'#cfe6d4',.6);
    for(let i=0;i<15;i++){const y=wy+.12+R()*.6,x=1.4+R()*5.2;sl(x,y,.12+R()*.28,.01+R()*.008,'#7fb5b0',.16+.2*R())}
    // the light of the windows lies on it too
    sl(2.35,14.6,.2,.024,'#f0b868',.6);sl(2.5,14.7,.13,.018,'#f0b868',.45)}
  g.restore();
  // somebody was knocked off before: only his pot is left, and it swims
  g.save();g.beginPath();g.rect(0,0,9,14.53);g.clip();tf(5.4,14.2,1,()=>{g.rotate(-.13);g.scale(1,-1);W.pot(0,0,1.0,0,2,{c:'#3f6470'})});g.restore();stk(SO([5.1,14.52,5.3,14.545,5.52,14.54,5.76,14.51]),.7,'#7fb5b0');stk(SO([4.95,14.6,5.4,14.63,5.9,14.6]),.5,'#5f979a');
  W.glow(4.05,14.62,1.3,'#a8e0d0',.34,.4);
  W.dust(50,'#fff2cc',5,{box:[2.4,1.6,5.8,9],a:.45,r:.018});W.vig(.45,'#04121a');
});
})();1
