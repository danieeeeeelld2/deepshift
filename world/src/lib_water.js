(()=>{const W=window.W1;
// ---- helpers others can use
// slices of a layer, each shifted a little: things seen through water. a: css px, y0: from where on, len: length of a wave in px
W.wobble=(layer,a,y0,seed,o)=>{o=o||{};const v=W.view,k=v.u*W.D,c=document.createElement('canvas');c.width=v.W;c.height=v.H;const x=c.getContext('2d'),s=seed||1,r0=Math.max(0,Math.round((y0||0)*k));if(r0)x.drawImage(layer,0,0,v.W,r0,0,0,v.W,r0);
  for(let r=r0;r<v.H;r+=1){const d=Math.min(1,(r-r0)/(k*.6)),t=r/k,sx=(Math.sin(t*(o.f||7)+Math.sin(t*2.3+s)*1.7+s*3)+.5*Math.sin(t*(o.f||7)*2.3+s))*a*W.D*(.35+.65*d);const m=3*a*W.D;x.drawImage(layer,0,r,v.W,1,sx-m,r,v.W+2*m,1)}return c};
// upside down along y=m, as calm water shows it; a its strength at the line, fading out after len units
W.reflect=(layer,m,a,len,o)=>{o=o||{};const v=W.view,k=v.u*W.D,c=document.createElement('canvas');c.width=v.W;c.height=v.H;const x=c.getContext('2d');x.save();x.beginPath();x.rect(0,m*k,v.W,v.H);x.clip();x.translate(0,m*k);x.scale(1,-(o.sq||1));x.translate(0,-m*k);x.filter=`blur(${(o.blur||.5)*W.D}px)`;x.drawImage(layer,0,0);x.restore();
  const w=W.wobble(c,o.a===undefined?1.6:o.a,m,o.seed||2,{f:o.f||9}),q=w.getContext('2d');q.globalCompositeOperation='destination-in';const z=q.createLinearGradient(0,m*k,0,(m+len)*k);z.addColorStop(0,`rgba(0,0,0,${a})`);z.addColorStop(.5,`rgba(0,0,0,${a*.6})`);z.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=z;q.fillRect(0,0,v.W,v.H);W.put(w)};
// the net of light that water throws on a ceiling: cells between soft bright lines, drawn in perspective towards the horizon hy. Gives a canvas; lay it over a rock with 'screen' and clip
W.net=(hy,o)=>{o=o||{};const v=W.view,q=2,w=Math.round(v.W/q),h=Math.round(v.H/q),k=v.u*W.D/q,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),im=x.createImageData(w,h),s=o.seed||3,H2=(i,j,n)=>{const t=Math.sin(i*127.1+j*311.7+n*74.7+s*13.3)*43758.5453;return t-Math.floor(t)},C=o.c||[190,244,255],cx=o.cx===undefined?v.w/2:o.cx,z0=o.z||4.2,hH=o.H||3.6;
  for(let j=0,p=0;j<h;j++)for(let i=0;i<w;i++,p+=4){const X=i/k,Y=j/k,d=1/Math.max(.35,Math.abs(hy-Y)+.5);let a=(X-cx)*d*z0,b=d*hH*z0;const a0=a,b0=b;a+=.34*Math.sin(b0*2.4+s)+.17*Math.sin(b0*5.3+a0*1.7);b+=.34*Math.sin(a0*2.2+s*2)+.17*Math.sin(a0*4.9-b0*2.2);
    const ia=Math.floor(a),ib=Math.floor(b);let f1=9,f2=9;for(let n=-1;n<=1;n++)for(let m=-1;m<=1;m++){const u=ia+m+.12+.76*H2(ia+m,ib+n,1)-a,t=ib+n+.12+.76*H2(ia+m,ib+n,2)-b,e=Math.sqrt(u*u+t*t);if(e<f1){f2=f1;f1=e}else if(e<f2)f2=e}
    const g0=f2-f1,lo=.5+.5*Math.sin(a0*.9+1.3*Math.sin(b0*.7+s)+s),I=(Math.exp(-((g0/.085)**1.4))*(.3+.7*lo)+.34*Math.exp(-g0/.22)*(.25+.75*lo)+.35*Math.exp(-(((f1-.62)/.12)**2))*Math.exp(-g0/.12));im.data[p]=C[0];im.data[p+1]=C[1];im.data[p+2]=C[2];im.data[p+3]=255*Math.min(1,I*(o.fade?o.fade(X,Y):1))}
  x.putImageData(im,0,0);const r=document.createElement('canvas');r.width=v.W;r.height=v.H;const y=r.getContext('2d');y.imageSmoothingQuality='high';y.filter=`blur(${o.blur===undefined?1.2:o.blur}px)`;y.drawImage(c,0,0,v.W,v.H);return r};
// a ring on the water: a line that swells and thins, drawn as two arcs so that it never looks like a hoop
W.ring=(x,y,rx,ry,c,a,seed,w,half)=>{const R=mulb(seed),ph=R()*TAU,n=90,t0=half==='b'?Math.PI:0,t1=half==='f'?Math.PI:TAU,O=[],I=[];w=w||.045;for(let i=0;i<=n;i++){const t=t0+(t1-t0)*i/n,m=clamp(.42+.5*Math.sin(t*2+ph)+.3*Math.sin(t*3+ph*2),0,1),e=half?Math.min(1,i/9,(n-i)/9):1,h=w*m*e*(.75+.25*Math.sin(t)),q=1+.012*Math.sin(t*3+ph)+.007*Math.sin(t*7+ph),C=Math.cos(t),S=Math.sin(t);O.push(x+C*(rx*q+h),y+S*(ry*q+h*.55));I.unshift(y+S*(ry*q-h*.55));I.unshift(x+C*(rx*q-h))}
  g.save();g.globalCompositeOperation='screen';g.globalAlpha=a;const p=PL([...O,...I],1);p.closePath();fl(p,c);g.restore()};
// ---- the drowned village
const RF=['#5d6f86','#6b7892','#53687c','#74829a'],WL=['#93a5b4','#8698ab','#a3b2bd'];
// rows of slates on a roof between its ridge (a) and its eaves (b), each a point list of two ends; short crooked strokes, some slates gone
const slates=(p,x0,y0,x1,y1,dn,seed,c)=>{const R=mulb(seed);g.save();g.clip(p);const n=Math.max(3,Math.round(dn[1]/.17));for(let j=1;j<n;j++){const v=j/n,L=Math.hypot(x1-x0,y1-y0)*1.5,ax=x0+dn[0]*v-.25*(x1-x0),ay=y0+dn[1]*v-.25*(y1-y0);let u=R()*.1;while(u<1){const l=.09+R()*.12,X=ax+(x1-x0)*1.5*u,Y=ay+(y1-y0)*1.5*u,w=L*l;if(R()<.8)stk(SO([X,Y+(R()-.5)*.025,X+w*.5,Y+.028+R()*.015,X+w*.94,Y+(R()-.5)*.025]),.45,rgba(sh(c,.26),.85));if(R()<.62)stk(SO([X+w,Y,X+w+dn[0]/n*.7,Y+dn[1]/n*(.55+R()*.35)]),.4,rgba(sh(c,.24),.7));if(R()<.13)fl(RPB([X+w*.1,Y+.02,X+w*.9,Y+.02,X+w*.86,Y+.13,X+w*.14,Y+.14],.01,.01,j*9),rgba(R()<.5?hi(c,.14):sh(c,.2),.55));u+=l}}g.restore()};
const wW=(x,y,w,h,o)=>W.win(x,y,w,h,Object.assign({c0:'#f4ffff',c1:'#a6ecf6',frame:'#4c5f74',sillc:'#5f7288'},o));
const stack=(x,y,w,h,seed)=>{const c='#76889a';cel(RPB([x-w/2,y,x-w*.47,y-h,x+w*.5,y-h*1.02,x+w/2,y+.02],.02,.015,seed),c,{sd:w*.25,lw:.9});stk(SO([x-w*.4,y-h*.62,x-.02,y-h*.6]),.45,sh(c,.25));stk(SO([x,y-h*.33,x+w*.42,y-h*.35]),.45,sh(c,.25));cel(RPB([x-w*.66,y-h*.98,x-w*.64,y-h*1.16,x+w*.66,y-h*1.19,x+w*.68,y-h*1.0],.015,.01,seed+1),hi(c,.05),{sd:.02,lw:.85});cel(PL([x-w*.26,y-h*1.17,x-w*.2,y-h*1.42,x+w*.2,y-h*1.43,x+w*.26,y-h*1.17]),'#8a7d86',{sd:.03,lw:.8})};
// a: its gable looks at us, its roof runs back to the right (d=-1: to the left). One looks down on it, so the roof is what one sees most
const houseA=(x,y,s,d,k,o)=>{o=o||{};const c=RF[k%4],w=WL[k%3];tf(x,y,s,()=>{g.save();g.scale(d,1);
  if(o.st)stack(.72,-.86,.24,.62,k*3);
  const roof=PL([.0,-.98,.42,-1.1,.92,-1.16,1.12,-.8,1.42,-.26,1.02,-.12,.62,.1,.3,-.42]);cel(roof,c,{sd:.1,lw:1});slates(roof,.0,-1,.92,-1.16,[.55,1.05],k*17+3,c);ink(roof,1);
  const wall=PL([-.5,1.6,-.47,.02,-.24,-.4,.0,-.84,.26,-.42,.52,.06,.54,1.6]);cel(wall,w,{sd:.08,lw:1});g.save();g.clip(wall);stk(SO([-.46,.12,-.1,.09,.5,.13]),.55,sh(w,.24));const R=mulb(k*5+1);for(let i=0;i<5;i++){const X=-.4+R()*.7,Y=.2+R()*.9;stk(SO([X,Y,X+.07+R()*.08,Y+.01]),.45,sh(w,.2))}g.restore();
  cel(PL([.0,-1.02,-.34,-.46,-.66,.1,-.56,.17,-.26,-.35,.01,-.8,.28,-.38,.56,.2,.66,.12,.36,-.48]),hi(c,.05),{sd:.03,lw:.95});g.restore();
  wW(-.0*d,-.16,.2,.26,{sill:false,frame:'#55687c'});if(o.w1!==0)wW(-.2*d,.62,.25,.36,{});if(o.w2!==0)wW(.24*d,.65,.23,.33,{who:o.who})})};
// b: broadside, a long tired roof with a dormer
const houseB=(x,y,s,k,o)=>{o=o||{};const c=RF[k%4],w=WL[k%3];tf(x,y,s,()=>{const wall=PL([-1.0,-.1,-.98,1.5,1.02,1.5,1.0,-.1]);cel(wall,w,{sd:.1,lw:1});stack(o.sx===undefined?-.55:o.sx,-.86,.25,.55,k*3+1);
  const roof=PL([-.82,-1.0,-.4,-.93,.1,-.9,.5,-.97,.86,-1.05,1.02,-.5,1.22,.08,.6,.16,.0,.12,-.6,.2,-1.2,.1,-1.0,-.45]);cel(roof,c,{sd:.12,lw:1});slates(roof,-.95,-.98,.95,-1.02,[0,1.15],k*13+5,c);ink(roof,1);
  cel(PL([-.86,-1.04,-.4,-.985,.1,-.955,.5,-1.02,.9,-1.1,.9,-1.0,.5,-.92,.1,-.85,-.4,-.88,-.86,-.94]),hi(c,.06),{sd:.02,lw:.85});
  const dx=o.dx===undefined?.28:o.dx;tf(dx,-.12,o.who?1.55:1,()=>{cel(PL([-.22,.06,-.22,-.28,.0,-.5,.22,-.29,.23,.06]),w,{sd:.03,lw:.95});wW(0,.0,.24,.3,{bare:o.who?1:0,c1:o.who?'#c4f4fa':undefined});cel(PL([-.32,-.22,.0,-.58,.33,-.23,.27,-.16,.0,-.44,-.26,-.15]),hi(c,.06),{sd:.02,lw:.9});if(o.who)o.who(0,0)});
  wW(-.55,.72,.27,.38,{});if(o.w2!==0)wW(.1,.74,.26,.36,{});if(o.w3)wW(.66,.72,.24,.36,{})})};
// the church tower: its fish still turns in the wind, above the water
const tower=(x,yt,yb,w)=>{const c='#64768e',wl='#9aabba';cel(PL([x-w*.5,yb,x-w*.46,yt+1.05,x+w*.44,yt+1.03,x+w*.52,yb]),wl,{sd:.1,lw:1});const R=mulb(8);for(let i=0;i<9;i++){const X=x-w*.36+R()*w*.6,Y=yt+1.3+R()*2;stk(SO([X,Y,X+.08+R()*.07,Y+.01]),.45,sh(wl,.2))}
  const p=PL([x+.0,yt,x+.05,yt+.02,x+.15,yt+.45,x+.32,yt+.82,x+w*.66,yt+1.1,x+.1,yt+1.2,x-w*.64,yt+1.12,x-.3,yt+.85,x-.14,yt+.46,x-.05,yt+.02]);cel(p,c,{sd:.07,lw:1});slates(p,x-.5,yt+.1,x+.5,yt+.1,[0,1.1],77,c);ink(p,1);wW(x-.02,yt+1.86,.3,.46,{bare:1});cel(SP([x-.1,yt+1.79,x-.075,yt+1.62,x-.02,yt+1.55,x+.04,yt+1.62,x+.065,yt+1.79]),'#53687c',{sd:.02,lw:.7});stk(SO([x-.02,yt+1.4,x-.02,yt+1.56]),.7)};
const vane=(x,y0,y1)=>{cord(PL([x,y0,x+.015,y1],1),.035,'#5a6b7c');tf(x+.01,y1+.13,1,()=>{const f=SP([-.3,-.02,-.2,-.1,-.02,-.115,.14,-.03,.28,-.12,.25,.0,.29,.1,.14,.03,-.02,.08,-.2,.06]);cel(f,'#6e8191',{sd:.03,lw:.9});stk(SO([-.17,-.08,-.14,-.01,-.17,.05]),.5);fl(CIR(-.225,-.035,.013),OUT)},-.07);cel(CIR(x,y1-.0+.3,.04),'#7f92a2',{sd:.01,lw:.7})};
// a small white newt that lives here (only its upper half: it leans on its sill)
const newt=(x,y,s,d)=>tf(x,y,s,()=>{g.save();g.scale(d,1);const c='#dfeef4';cel(SP([-.13,.1,-.12,-.1,-.06,-.2,.06,-.2,.12,-.08,.13,.1]),c,{sd:.03,lw:.85});
  [[-.13,-.36,-.26,-.44],[-.15,-.31,-.29,-.33],[-.13,-.26,-.25,-.21]].forEach(([a,b,e,f])=>cel(SP([a+.05,b-.025,(a+e)/2,(b+f)/2-.03,e,f,(a+e)/2,(b+f)/2+.025,a+.05,b+.025]),'#9cc6dc',{sd:0,lw:.7}));
  cel(SP([-.14,-.3,-.09,-.42,.04,-.46,.17,-.42,.24,-.34,.2,-.26,.06,-.2,-.09,-.22]),c,{sd:.04,lw:.9});fl(EL(.08,-.36,.02,.026),EYEC);stk(SO([.11,-.265,.17,-.28,.225,-.315]),.5);
  cel(SP([.02,-.08,.12,-.05,.2,-.02,.21,.03,.1,.03,.0,.01]),c,{sd:.015,lw:.8});g.restore()});
// ---- the King on his back: (0,0) is where the water stands at the middle of his body; about five units long, his head to the left
const FUR='#66534a',FUR2='#4c3d35',PAW='#c09a80',CLAW='#efe7d8';
const strokes=(p,L,c)=>{g.save();g.clip(p);L.forEach(a=>stk(SO(a),.5,c||FUR2));g.restore()};
const paw=(x,y,s,a,f)=>tf(x,y,s,()=>{g.save();g.scale(1,f||1);[[-.2,.0,.55],[-.07,.05,.66],[.07,.05,.64],[.2,-.02,.5]].forEach(([y,b,l],i)=>{const t=(i-1.5)*.13;tf(.18,y,1,()=>cel(SP([0,-.065,l*.55,-.06,l,.035,l*.6,.075,0,.07]),CLAW,{sd:.02,lw:.9}),t)});cel(SP([-.34,-.2,-.1,-.3,.16,-.28,.3,-.14,.31,.1,.18,.27,-.1,.29,-.34,.17]),PAW,{sd:.09,lw:1});stk(SO([.02,-.1,.14,-.12,.22,-.09]),.5,sh(PAW,.2));stk(SO([.02,.07,.14,.09,.22,.07]),.5,sh(PAW,.2));g.restore()},a);
const kingBack=()=>{
  const foot=(x,y,s,a,c)=>tf(x,y,s,()=>{const lg=SP([-.62,.55,-.6,.2,-.34,.0,-.12,-.06,.08,.06,.1,.34,-.1,.6]);cel(lg,sh(FUR,c?.08:.02),{sd:.08,sc:FUR2,lw:1});const f=SP([-.2,.2,-.24,-.06,-.2,-.34,-.1,-.44,.02,-.42,.12,-.3,.16,-.06,.14,.16,.0,.25]),q=c?sh(PAW,.1):PAW;[[-.17,-.42,-.35],[-.06,-.49,-.1],[.05,-.45,.2]].forEach(([u,v,r])=>tf(u,v,1,()=>cel(SP([-.035,.06,-.03,-.06,.01,-.13,.04,-.05,.04,.06]),CLAW,{sd:.01,lw:.8}),r));cel(f,q,{sd:.07,lw:1});fl(EL(-.03,-.06,.085,.12,.1),rgba(sh(q,.16),.45));[[-.12,-.3],[-.02,-.34],[.07,-.27]].forEach(([u,v])=>fl(EL(u,v,.035,.03),rgba(sh(q,.18),.5)))},a);
  foot(2.0,-.52,.98,.1,1);
  // the far arm comes over the top of the belly
  cel(SP([-1.0,-1.0,-.7,-1.36,-.35,-1.6,.0,-1.62,.1,-1.4,-.2,-1.2]),sh(FUR,.08),{sd:.07,sc:FUR2,lw:1});
  const B=SP([-2.05,.3,-2.0,-.2,-1.78,-.6,-1.36,-.86,-.82,-1.16,-.2,-1.42,.45,-1.47,1.05,-1.26,1.5,-.86,1.78,-.36,1.86,.2,1.6,.62,.9,.88,0,.95,-.9,.84,-1.6,.62]);
  cel(B,FUR,{sd:.22,dx:-.4,sc:FUR2,lw:1.05});g.save();g.clip(B);
  const bl=SP([-.5,-1.5,-.6,-1.0,-.45,-.7,.1,-.54,.75,-.58,1.24,-.78,1.46,-1.1,.9,-1.8,-.2,-1.8]);fl(bl,'#a8928c');[[-.7,-.76,-.62,-.68],[-.3,-.64,-.24,-.55],[.2,-.56,.24,-.46],[.62,-.6,.7,-.51],[1.05,-.72,1.15,-.65]].forEach(a=>stk(SO(a),.5,FUR2));
  stk(SO([.3,-.93,.36,-.88,.42,-.94]),.7,'#6e5a4c');g.restore();
  strokes(B,[[-1.0,-.35,-.86,-.27],[-.1,-.28,.05,-.22],[.7,-.32,.84,-.26],[1.3,-.45,1.42,-.36],[-.55,-.06,-.42,.0],[1.5,-.1,1.6,0],[-1.3,.02,-1.2,.1],[.3,-.02,.45,.03]]);ink(B,1.05);
  paw(.16,-1.4,.72,.12,1);
  foot(2.36,-.3,1.05,.3,0);
  // his head lies back on the water like an otter's: chin on his chest, fast asleep
  tf(-2.72,-.24,1.66,()=>{const H=SP([.1,.02,.05,-.2,.13,-.42,.34,-.54,.56,-.49,.74,-.36,.9,-.25,.97,-.17,.93,-.08,.78,-.02,.64,.05,.62,.3,.4,.5,.16,.34]);cel(H,FUR,{sd:.08,dx:-.4,sc:FUR2,lw:1.05});
    g.save();g.clip(H);fl(SP([.74,.1,.72,-.1,.75,-.26,.86,-.36,1.05,-.2,.9,0]),'#8e847c');g.restore();
    stk(SO([.94,-.085,.84,-.09,.76,-.055,.715,-.08]),.75,FUR2);[[.17,-.12,.24,-.05],[.3,.03,.38,.08],[.22,-.32,.29,-.27],[.44,-.02,.51,.02]].forEach(a=>stk(SO(a),.5,FUR2));ink(H,1.05);
    moleNose(.975,-.185,.062);[[.85,-.15,.76,-.17],[.84,-.125,.77,-.115]].forEach(([a,b,c,d])=>stk(SO([a,b,(a+c)/2,(b+d)/2-.012,c,d]),.4));
    beastEye(.64,-.16,1.25,'blink',FUR,{sk:.5});tf(.57,-.405,1.4,kingCrown,.72)},-.46);
  // the near arm, one piece from the shoulder to the paw on his belly; its root is the body's own fur
  {const A=SP([-1.42,-.2,-1.36,-.58,-1.12,-.9,-.78,-1.1,-.42,-1.24,-.24,-1.12,-.3,-.92,-.6,-.82,-.82,-.62,-.92,-.32,-1.12,-.1]);g.save();const cl=new Path2D();cl.rect(-3,-3,6,6);cl.addPath(EL(-1.2,-.12,.42,.32));g.clip(cl,'evenodd');inkSil(A,1);g.restore();
    fl(A,W.lg(0,-1.2,0,-.05,[[0,hi(FUR,.03)],[.5,FUR],[1,rgba(FUR,0)]]));strokes(A,[[-1.1,-.6,-1.0,-.53],[-.95,-.84,-.86,-.78],[-.66,-1.04,-.57,-.99],[-.74,-.8,-.66,-.76]]);g.save();g.clip(cl,'evenodd');ink(A,1.05);g.restore()}
  paw(-.22,-1.1,.82,.1,1)};
W.kingBack=kingBack;W.newt=newt;
W.pic('water',{w:13,h:9,u:30},()=>{const hz=3.75,wl=5.35,kx=4.85;
  // the air over the water, the water itself: bright where the village lies
  W.all(W.lg(0,0,0,9,[[0,'#041019'],[.2,'#08283a'],[.34,'#1d6680'],[.41,'#7fd3df'],[.42,'#8fdde6'],[.47,'#3fb8d2'],[.6,'#0f97bb'],[.75,'#17b2cf'],[.9,'#48d6e4'],[1,'#70e8ee']]));
  W.glow(9.6,hz-.1,5.4,'#a4eff8',.55,.42);
  // the far end of the hall: rock that comes down into the mist, stones that stand in it
  let FC;const far=W.layer(()=>{const c='#6a7d8c';{const p=FC=SP([.6,-1,.9,1.6,1.2,2.5,1.65,3.05,1.95,2.5,2.6,1.9,3.3,1.85,3.75,2.3,4.05,1.7,4.8,1.35,5.7,1.45,6.5,1.1,7.3,1.3,7.75,1.95,8.05,2.05,8.25,1.4,9.2,1.05,10.2,1.3,11.1,1.35,11.7,1.9,12.0,2.6,12.5,3.1,13.2,3.2,14,-1],.8);W.rock(p,c,8,{f:1.1,stones:0})}[[1.35,2.0,1.1,4],[7.35,.9,.62,6],[12.6,1.4,1.0,9]].forEach(([x,w,l,s])=>W.stal2(x,hz+.05,w,l,s,-1,c))});
  W.tint(far,[[0,'#071c2a'],[.14,'#0c3246'],[.24,'#1b6078'],[.33,'#4aa0b4'],[.4,'#86d2dc'],[.42,'#86d2dc'],[1,'#86d2dc']],.93);W.put(far);g.save();g.clip(FC);W.put(W.net(hz+.1,{seed:9,z:6.5,H:3,fade:(x,y)=>clamp((2.7-y)/1.2,0,1)*.2}),{op:'screen'});g.restore();W.reflect(far,hz,.5,1.6,{blur:.7,a:1.2});
  // the island: a low white back, and three red trees on it (nobody has seen it from near)
  const isl=W.layer(()=>{const x=10.35,y=hz+.02;const tr=(X,h,s,lean)=>{const R=mulb(s),B=[];const br=(x0,y0,a,l,w,n)=>{const x1=x0+Math.cos(a)*l,y1=y0+Math.sin(a)*l,b=(R()-.5)*l*.22;B.push([x0,y0,(x0+x1)/2-Math.sin(a)*b,(y0+y1)/2+Math.cos(a)*b,x1,y1,w,n]);if(n>0){const k=n===4?4:n>1?3:2;for(let i=0;i<k;i++){const v=k>1?i/(k-1):.5,t=.62+.38*(1-Math.abs(v-.5)*1.4);br(x0+(x1-x0)*t,y0+(y1-y0)*t,a+(v-.5)*(n===4?2.3:1.35)+(R()-.5)*.2-(a+1.57)*.12,l*(n===4?.62:.66)*(.85+R()*.3),w*.6,n-1)}}};br(X,y-.1,-1.57+lean,h*.44,.1,4);
      const c=B.filter(q=>q[7]===1);c.forEach(q=>fl(EL(q[0],q[1],h*.1,h*.085),'rgba(190,44,58,.3)'));B.forEach(([a,b,c,d,e,f,w])=>{const p=SO([a,b,c,d,e,f]);g.lineCap='round';g.lineWidth=w+.035;g.strokeStyle='#7c1f2c';g.stroke(p)});B.forEach(([a,b,c,d,e,f,w,n])=>{const p=SO([a,b,c,d,e,f]);g.lineWidth=w;g.strokeStyle=n>2?'#a3303a':n>0?'#c43a44':'#e2545a';g.stroke(p)})};
    tr(x-.62,1.0,3,-.16);tr(x+.66,.84,11,.2);tr(x+.03,1.42,7,.04);cel(SP([x-1.15,y+.04,x-.8,y-.1,x-.3,y-.2,x+.25,y-.21,x+.75,y-.12,x+1.2,y+.04]),'#d6eef4',{sd:.05,lw:.4,oc:'#6fb3c2'})});
  W.put(isl,{a:.9});W.reflect(isl,hz+.05,.55,1.4,{blur:.5,a:1});
  W.beam(8.55,4.6,.9,1.1,2.2,.15,'#c4f6ff',.2);W.beam(2.6,4.7,1.2,.8,1.7,-.1,'#c4f6ff',.16);
  W.mist(hz+.02,.55,'#bdf2f8',.4,5,8);
  // ---- under the water
  const v1=W.layer(()=>{houseA(1.45,6.6,.62,1,1,{});houseA(8.25,6.45,.6,-1,3,{st:1});houseB(12.3,6.3,.62,0,{});houseB(9.75,6.55,.5,2,{})});
  W.tint(v1,[[0,'#2a90ac'],[.72,'#2c97b2'],[.85,'#4dbccc'],[1,'#4dbccc']],.62);W.put(W.wobble(v1,.9,5,4));
  const gl=(L,r,a)=>L.forEach(([x,y,k])=>W.glow(x,y,r*(k||1),'#d8fbff',a));
  gl([[1.45,6.5],[1.35,6.98],[1.6,6.98],[8.25,6.35],[8.35,6.82],[8.1,6.82],[12.47,6.2],[12,6.7],[12.4,6.7],[9.9,6.45]],.42,.8);
  const v2=W.layer(()=>{tower(11.1,6.05,9.6,1.0);houseB(7.45,7.95,1.02,1,{who:(x,y)=>newt(x-.0,y+.04,.62,-1),dx:.3,sx:-.55});houseA(2.95,8.4,1.12,1,3,{st:1});houseA(9.55,8.55,.95,-1,2,{st:1});houseB(.75,8.35,1.0,0,{dx:-.2,sx:.5});houseA(12.75,8.6,1.0,1,1,{});
    // washing that hangs upwards, because it floats
    const q=[8.72,7.42,10.62,7.7];cord(SO([q[0],q[1],9.6,7.38,q[2],q[3]]),.02,'#a9bccb');[[9.0,7.4,.8,'s'],[9.35,7.385,.85,'h'],[9.78,7.4,.8,'p'],[10.18,7.5,.8,'s']].forEach(([x,y,z,k],i)=>tf(x,y,z,()=>{const c=['#b7c7d6','#dbe8ee','#8ea6bd','#c9dbe6'][i];if(k==='s')cel(SP([-.06,0,.06,0,.05,-.15,.03,-.24,.1,-.31,.08,-.38,-.05,-.35,-.09,-.25,-.07,-.13]),c,{sd:.02,lw:.8});if(k==='h')cel(SP([-.2,0,.2,0,.22,-.2,.2,-.38,.33,-.46,.28,-.55,.13,-.5,-.11,-.52,-.27,-.6,-.32,-.51,-.19,-.4,-.21,-.2]),c,{sd:.05,lw:.85});if(k==='p')cel(SP([-.16,0,.16,0,.18,-.22,.13,-.48,.02,-.46,.01,-.2,-.04,-.47,-.16,-.46,-.18,-.2]),c,{sd:.04,lw:.85})}))});
  ;
  W.lit(v2,[[0,'#4c8fb4'],[.75,'#4a94b8'],[1,'#62b8d2']],[[7.8,7.75,1.2,'#e8ffff',.9],[7.2,8.6,1.2,'#d8fbff',.6],[3.05,9,1.3,'#d8fbff',.75],[2.95,8.1,.7,'#d8fbff',.6],[.6,9,1.4,'#d8fbff',.7],[.55,8.15,.8,'#d8fbff',.6],[9.6,9,1.2,'#d8fbff',.7],[9.55,8.35,.6,'#d8fbff',.6],[11.08,7.75,1,'#d8fbff',.7],[12.8,8.6,1.2,'#d8fbff',.7]]);W.tint(v2,'#1c7896',.14);W.put(W.wobble(v2,.55,5,7,{f:5}));
  gl([[7.77,7.7,1.3],[6.9,8.55],[7.55,8.6],[2.95,8.1],[2.7,8.95,1.1],[3.25,8.95,1.1],[9.55,8.35,.8],[9.75,9,1],[.55,8.15,1],[.2,8.95],[.85,8.95],[11.08,7.75,1.1],[12.75,8.35,.8]],.8,.8);gl([[7.77,7.72,1.5],[6.88,8.58],[7.54,8.6],[2.95,8.13,.8],[2.72,8.97,1.1],[3.23,9,1.1],[9.55,8.38,.8],[9.75,9,1],[.55,8.18,.9],[.2,8.95],[.85,8.95],[11.08,7.75,1.1],[12.75,8.38,.8]],.42,.95);W.glow(6,9.8,6,'#d2fbff',.45,.35);
  // bubbles instead of smoke
  {const R=mulb(12);[[6.9,6.75,6.05],[3.75,6.6,6.25],[1.27,7.0,6.0],[8.85,7.1,5.9]].forEach(([x,y0,y1],i)=>{let y=y0,n=0;while(y>y1){const r=.035+.045*R(),X=x+Math.sin(y*5+i)*.08;g.save();g.globalAlpha=.85;fl(CIR(X,y,r),'rgba(214,247,252,.35)');g.lineWidth=.016;g.strokeStyle='#dffaff';g.stroke(CIR(X,y,r));fl(CIR(X-r*.35,y-r*.35,r*.25),'#ffffff');g.restore();y-=.13+R()*.14;n++}W.ring(x,y1-.08,.2,.05,'#e8fdff',.7,i+30,.03);W.ring(x+.02,y1-.07,.36,.09,'#e8fdff',.4,i+40,.025)})}
  // the light of the windows on its way up
  // ---- the King and the miner
  const RG=[[3.05,.56,.5],[3.6,.74,.55],[4.4,1.02,.38],[5.4,1.36,.25]];RG.forEach(([a,b,c],i)=>W.ring(kx-.05,wl+.1,a,b,'#e6fdff',c*.8,i+3,.05,'b'));
  const king=W.layer(()=>tf(kx,wl,1,kingBack,-.015));
  
  W.reflect(king,wl+.2,.32,2.1,{blur:1.1,a:1.7,sq:.9,seed:5});W.reflect(W.layer(()=>W.me(kx+.78,wl-1.4,1.12,{lampA:0,tool:'pick'})),wl+.2,.75,4.2,{blur:.55,a:1.6,sq:.84,seed:5});
  const wp=()=>{const p=new Path2D();p.moveTo(-1,-1);p.lineTo(14,-1);p.lineTo(14,wl);p.lineTo(kx+2.7,wl-.12);p.bezierCurveTo(kx+2.3,wl+.02,kx+1.2,wl+.17,kx+.1,wl+.19);p.bezierCurveTo(kx-1.2,wl+.19,kx-2.2,wl+.12,kx-2.8,wl-.05);p.lineTo(-1,wl);p.closePath();return p};
  // what of him is under the water
  const und=W.layer(()=>W.put(king));W.tint(und,[[0,'#1d6f8c'],[.62,'#1d6f8c'],[.7,'#2c9ab4'],[1,'#2c9ab4']],.6);g.save();{const p=new Path2D();p.addPath(wp());p.rect(-2,-2,18,14);g.clip(p,'evenodd')}g.globalAlpha=.8;W.put(W.wobble(und,.7,wl,3),{a:.92});g.restore();
  const air=W.layer(()=>{g.save();g.clip(wp());W.put(king);g.restore();
    W.me(kx+.78,wl-1.4,1.12,{lampA:0,tool:'pick'})});
  W.tint(air,'#4a7f9a',.16);
  W.lit(air,[[0,'#7fa9c4'],[.42,'#86b2cb'],[.6,'#a6e2f2'],[1,'#a6e2f2']],[[kx+.9,wl-2.5,1.7,'#fff4ea',.6],[kx-.4,wl+.5,3.4,'#7fdcf4',.55,.5],[kx+3,wl-.6,2.2,'#d8f8ff',.35]]);W.put(air);
  // the water stands round him: a bright line where it touches
  g.save();g.globalCompositeOperation='screen';g.lineCap='round';[[wl,.05,.85],[wl+.09,.022,.22]].forEach(([y,w,a])=>{g.globalAlpha=a;g.lineWidth=w;g.strokeStyle='#e6fdff';const p=new Path2D();p.moveTo(kx+2.45,y-.05);p.bezierCurveTo(kx+2.1,y+.05,kx+1.2,y+.17,kx+.1,y+.19);p.bezierCurveTo(kx-1.2,y+.19,kx-2.1,y+.13,kx-2.5,y+.03);g.stroke(p)});g.restore();
  RG.forEach(([a,b,c],i)=>W.ring(kx-.05,wl+.1,a,b,'#e6fdff',c,i+3,.05,'f'));
  // the fish of the church tower stands out of the water
  const va=W.layer(()=>vane(11.12,6.1,5.0));W.reflect(va,6.02,.4,.9,{a:1.3});W.lit(va,'#7fb0c6',[]);W.put(va);W.ring(11.13,6.05,.24,.06,'#e6fdff',.8,51,.03);W.ring(11.13,6.06,.46,.12,'#e6fdff',.45,52,.03);
  // a bubble at his nose
  {const nx=kx-1.17,ny=wl-1.45;g.save();fl(CIR(nx,ny,.2),W.lg(0,ny-.2,0,ny+.2,[[0,'rgba(220,248,255,.25)'],[1,'rgba(220,248,255,.6)']]));stk(CIR(nx,ny,.2),.7,'#24485f');fl(EL(nx-.07,ny-.08,.05,.03,-.6),'rgba(255,255,255,.95)');g.restore()}
  // ---- the ceiling: nearly black, and the light of the water on it
  const cp=SP([-1,-1,14,-1,14,4.6,13.2,4.3,12.85,3.7,12.75,2.9,12.45,2.15,11.95,1.75,11.55,1.15,10.6,.8,9.7,.95,9.25,1.35,8.95,1.0,8.1,.55,7.1,.62,6.2,.95,5.5,.85,4.7,.6,3.9,.85,3.45,1.5,3.1,1.75,2.75,1.35,2.15,1.45,1.7,2.0,1.55,2.7,1.0,3.3,.8,4.2,.35,4.9,.4,5.9,.05,6.6,.1,7.3,-1,7.8],.85);cp._bb=[-1,-1,14,7];
  const ce=W.layer(()=>W.rock(cp,'#5d6b7a',29,{stones:.1,f:1.1}));W.lit(ce,[[0,'#101a26'],[.2,'#1b3344'],[.5,'#1e4a60'],[1,'#17465c']],[[9.5,3.6,3.4,'#8adcee',.5],[4.6,3.4,3,'#5fb0c8',.4],[1.1,5.6,2.2,'#7fd2e6',.55]]);W.put(ce);
  g.save();g.clip(cp);W.put(W.net(hz,{seed:3,z:4.6,H:3.4,fade:(x,y)=>(.35+.65*Math.exp(-(((x-6.5)/5)**2)))*clamp(.4+y*.5,0,1)*clamp((2.3-y)/1.3,0,1)*clamp((6.6-Math.abs(x-6.5))/2.2,0,1)*.95}),{op:'screen'});g.restore();ink(cp,1);
  // his lamp looks ahead
  {const x=kx+1.28,y=wl-2.75,B=W.layer(()=>{const p=PL([x,y-.05,13.5,y-.75,13.5,y+1.5,x,y+.06],1);p.closePath();fl(p,W.lg(x,0,13,0,[[0,'rgba(240,252,255,.62)'],[.3,'rgba(225,248,255,.3)'],[1,'rgba(220,248,255,0)']]))});W.put(B,{op:'screen',blur:3.5});W.glow(x,y,.9,'#ffffff',.75)}
  W.dust(26,'#e8fdff',5,{box:[2,1.5,12.5,5],a:.4,r:.018});
  W.vig(.34,'#021825')});
W.stal2=(x,y,w,l,seed,d,c)=>{const R=mulb(seed),j=k=>(R()-.5)*w*(k||.18),p=SP([x-w*.62,y-d*.3,x-w*.45+j(),y+d*l*.16,x-w*.36+j(),y+d*l*.38,x-w*.24+j(),y+d*l*.6,x-w*.17+j(.1),y+d*l*.85,x+j()*.6,y+d*l,x+w*.14+j(.1),y+d*l*.9,x+w*.2+j(),y+d*l*.62,x+w*.35+j(),y+d*l*.42,x+w*.42+j(),y+d*l*.17,x+w*.62,y-d*.3],.9);W.rock(p,c,seed+3,{f:.9,stones:0})};
})();1
