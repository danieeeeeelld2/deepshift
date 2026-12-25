// "The Long Evening": a seam of coal that has burned for a hundred years stands at the end of a long low hall like a sun just before it sets
(()=>{const W=window.W1;
/* ---- helpers others can use ---- */
// a canvas of the picture's size to work on in device px
W.cv=fn=>{const v=W.view,c=document.createElement('canvas');c.width=v.W;c.height=v.H;const x=c.getContext('2d');fn(x,v.u*W.D,v);return c};
// a thin line of light along every edge of a layer that faces the light: (lx,ly) the way to the light, w its width and d how far inside the outline it runs (units); o.L=[x,y,r] fades it with the distance from the light
W.rim=(layer,lx,ly,c,w,o)=>{o=o||{};const q=Math.hypot(lx,ly)||1,d=o.d===undefined?OLW*.8/W.view.u:o.d;lx/=q;ly/=q;return W.cv((x,k,v)=>{x.drawImage(layer,-lx*d*k,-ly*d*k);x.globalCompositeOperation='destination-in';x.drawImage(layer,0,0);x.globalCompositeOperation='destination-out';x.drawImage(layer,-lx*(d+w)*k,-ly*(d+w)*k);x.globalCompositeOperation='source-in';
  if(o.L){const [a,b,r]=o.L,G=x.createRadialGradient(a*k,b*k,0,a*k,b*k,r*k);G.addColorStop(0,c);G.addColorStop(.6,rgba(c,.7));G.addColorStop(1,rgba(c,0));x.fillStyle=G}else x.fillStyle=c;x.fillRect(0,0,v.W,v.H)})};
// the shadow a thing throws over flat ground: its own outline laid down. (fx,fy) where it stands, D=[x,y] where a point one unit high falls, A=[x,y] what becomes of one unit of width
W.cast=(layer,fx,fy,D,A,c,o)=>{o=o||{};const s=W.cv((x,k,v)=>{x.drawImage(layer,0,0);x.globalCompositeOperation='source-in';x.fillStyle=c;x.fillRect(0,0,v.W,v.H)}),v=W.view,k=v.u*W.D,F=fx*k,G=fy*k;
  const t=W.cv(x=>{x.setTransform(A[0],A[1],-D[0],-D[1],F-A[0]*F+D[0]*G,G-A[1]*F+D[1]*G);x.drawImage(s,0,0)});W.put(t,{op:o.op||'multiply',a:o.a,blur:o.blur})};
// a flat gradient over a whole layer (multiply), only where it is painted
W.wash_=(layer,st,op)=>{const x=layer.getContext('2d'),v=W.view,keep=W.cv(q=>q.drawImage(layer,0,0));x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation=op||'multiply';x.fillStyle=st(x,v.u*W.D);x.fillRect(0,0,v.W,v.H);x.globalCompositeOperation='destination-in';x.drawImage(keep,0,0);x.restore();return layer};
// a small round bird on a wire, its feet at (x,y), about half a unit tall; k how it sits, f the way it looks, c its colour
W.bird=(k,x,y,s,f,c,o)=>{o=o||{};const wg=hi(c,.055),bk=o.beak||'#8a7058',ey=o.eye||'#fff4de',leg='#4a3a3c';tf(x,y,s,()=>{g.scale(f,1);
  const feet=(a,b)=>[a,b].forEach(q=>q!==null&&(stk(SO([q,-.05,q+.012,.0]),.9,OUT),stk(SO([q-.03,.012,q+.012,-.004,q+.05,.014]),.9,OUT)));
  const eye=(ex,ey_,r)=>{fl(CIR(ex,ey_,r||.044),ey);fl(CIR(ex+.01,ey_+.002,(r||.044)*.56),'#181014')};
  const beak=(bx,by,a,z)=>tf(bx,by,z||1,()=>cel(SP([-.02,-.058,.06,-.03,.125,.018,.05,.032,-.02,.052],.7),bk,{sd:.012,lw:.75}),a||0);
  const body=(p,w)=>{cel(SP(p),c,{sd:.07,lw:.95});if(w){cel(SP(w),wg,{sd:.03,lw:.6})}};
  const W0=[-.31,-.0,-.24,-.19,-.08,-.27,.06,-.2,.04,-.09,-.1,-.03];
  if(k==='sit'){feet(-.05,.07);beak(.22,-.35);body([-.46,.13,-.33,-.06,-.25,-.24,-.13,-.41,.05,-.49,.2,-.41,.25,-.25,.22,-.09,.06,-.01,-.13,-.02,-.3,.08,-.4,.17],W0);eye(.13,-.36)}
  if(k==='tall'){feet(-.05,.05);beak(.17,-.5,-.35);body([-.4,.2,-.3,-.02,-.23,-.22,-.13,-.46,.0,-.61,.15,-.58,.2,-.44,.2,-.22,.16,-.06,.03,-.01,-.13,-.02,-.27,.12,-.33,.22],[-.29,.02,-.21,-.2,-.06,-.29,.05,-.2,.02,-.08,-.12,-.02]);eye(.09,-.5)}
  if(k==='down'){feet(-.06,.05);beak(.3,-.07,1.0);body([-.42,-.3,-.3,-.35,-.12,-.42,.1,-.42,.29,-.31,.37,-.16,.3,-.04,.16,-.03,.02,-.0,-.12,-.06,-.27,-.2,-.42,-.22],[-.34,-.24,-.16,-.34,.03,-.3,.08,-.18,-.06,-.12,-.2,-.16]);eye(.26,-.2)}
  if(k==='sleep'){feet(-.02,null);body([-.38,.1,-.29,-.04,-.27,-.23,-.17,-.38,.0,-.43,.18,-.37,.27,-.22,.24,-.07,.08,.0,-.11,-.01,-.25,.05,-.33,.14],[-.28,.02,-.24,-.18,-.06,-.27,.1,-.21,.06,-.09,-.1,-.02]);stk(SO([.07,-.27,.11,-.245,.155,-.27]),.8,'#cdbcae');stk(SO([.0,-.4,.03,-.3,.1,-.18]),.5,sh(c,.12))}
  if(k==='preen'){feet(-.02,.09);beak(-.23,-.26,2.3,.95);body([-.4,.12,-.3,-.03,-.27,-.16,-.25,-.31,-.13,-.44,.03,-.43,.1,-.34,.2,-.24,.24,-.1,.12,-.0,-.08,-.01,-.26,.07,-.34,.16],[-.2,-.05,-.12,-.17,.02,-.23,.13,-.16,.08,-.05,-.06,-.01]);eye(-.12,-.32)}
  if(k==='front'){feet(-.08,.09);body([-.25,-.12,-.24,-.27,-.17,-.42,.0,-.48,.17,-.42,.24,-.27,.25,-.12,.14,-.01,.0,.01,-.14,-.01]);[-1,1].forEach(d=>stk(SO([d*.2,-.27,d*.17,-.12,d*.1,-.04]),.55,sh(c,.14)));cel(SP([-.05,-.31,.05,-.31,.0,-.21],.8),bk,{sd:.01,lw:.7});eye(-.095,-.345);eye(.095,-.345)}
  if(k==='back'){feet(-.09,.08);body([-.24,-.12,-.23,-.29,-.14,-.44,.02,-.48,.17,-.41,.23,-.27,.24,-.11,.12,-.02,-.13,-.02]);cel(SP([-.075,-.08,.07,-.08,.09,.1,.05,.24,-.04,.24,-.09,.1]),wg,{sd:.02,lw:.7});stk(SO([-.0,-.02,.005,.18]),.5,sh(c,.12));[-1,1].forEach(d=>stk(SO([d*.19,-.28,d*.1,-.14,d*.03,-.05]),.6,sh(c,.16)))}
  if(k==='flap'){feet(-.05,.07);cel(SP([-.1,-.26,-.26,-.44,-.42,-.67,-.35,-.68,-.22,-.6,-.12,-.63,-.03,-.46,.03,-.3]),sh(c,.03),{sd:.03,lw:.8});beak(.26,-.33,.12);body([-.46,.02,-.33,-.09,-.24,-.24,-.08,-.38,.1,-.46,.24,-.37,.28,-.22,.21,-.07,.06,-.01,-.13,-.02,-.3,.04,-.42,.08]);cel(SP([-.02,-.26,-.12,-.5,-.23,-.76,-.12,-.72,-.03,-.75,.05,-.58,.13,-.44,.13,-.27,.06,-.2]),wg,{sd:.04,lw:.8});eye(.17,-.34)}
  if(k==='hang'){feet(-.05,.06);g.scale(1,-1);beak(.2,-.36,-.1);body([-.42,.02,-.31,-.1,-.25,-.24,-.14,-.41,.04,-.49,.19,-.41,.24,-.25,.21,-.09,.06,-.01,-.13,-.02,-.28,.0,-.38,.06],W0);eye(.11,-.37);g.scale(1,-1)}
  if(k==='duck'){feet(-.05,.09);beak(.31,-.1,.1);body([-.46,-.02,-.32,-.1,-.2,-.2,-.02,-.25,.16,-.26,.3,-.2,.33,-.1,.26,-.02,.06,.0,-.13,-.0,-.3,.02,-.42,.05],[-.3,-.02,-.18,-.13,.0,-.18,.09,-.11,-.02,-.04,-.16,-.01]);eye(.22,-.17)}
  if(k==='shake'){const P=[-.2,-.05,-.29,-.07,-.275,-.14,-.35,-.2,-.29,-.26,-.32,-.37,-.23,-.39,-.2,-.5,-.09,-.47,-.03,-.6,.04,-.49,.12,-.57,.16,-.45,.25,-.36,.27,-.22,.31,-.13,.25,-.1,.18,-.01,.09,-.02,.0,.015,-.09,-.02,-.15,.01];feet(-.09,.09);cel(SP([-.2,-.1,-.38,.02,-.46,.14,-.36,.16,-.22,.06,-.1,-.02]),c,{sd:.03,lw:.9});beak(.24,-.33,.25,1.05);cel(SP(P,.9),c,{sd:.09,lw:.95});[[-.2,-.13],[-.08,-.09],[-.14,-.25],[-.02,-.2],[.06,-.1]].forEach(([a,b])=>stk(SO([a,b-.035,a-.015,b+.02,a-.06,b+.045]),.55,sh(c,.2)));stk(SO([.07,-.38,.12,-.345,.165,-.375]),1,OUT)}
  // fresh yellow: the same bird as all the others, only that one sees it now: wings half open, a crest that stands on end, the beak wide
  if(k==='fresh'){const dk=mix(c,'#c9822a',.42),lt=mix(c,'#fff3b0',.35);feet(-.06,.08);
    cel(SP([-.14,-.1,-.3,.0,-.44,.13,-.41,.2,-.33,.17,-.28,.2,-.2,.1,-.08,-.02],.8),dk,{sd:.03,lw:.9});
    cel(SP([-.08,-.27,-.2,-.42,-.37,-.55,-.33,-.62,-.24,-.58,-.2,-.66,-.11,-.58,-.03,-.44,.0,-.3],.8),dk,{sd:.03,lw:.85});
    tf(.21,-.37,1.05,()=>{cel(SP([-.03,-.03,.04,-.065,.115,-.066,.06,-.018,-.02,.01],.6),o.beak,{sd:.01,lw:.75});cel(SP([-.03,-.01,.05,.0,.115,.035,.04,.05,-.03,.04],.6),o.beak,{sd:.01,lw:.75})},-.12);
    cel(SP([-.27,-.06,-.29,-.2,-.24,-.33,-.14,-.42,-.09,-.5,-.02,-.555,-.035,-.64,.035,-.585,.075,-.655,.105,-.575,.18,-.53,.25,-.43,.245,-.33,.275,-.22,.25,-.09,.14,-.01,-.02,.01,-.17,-.0],.85),c,{sd:.09,lw:.95});
    fl(SP([.05,-.3,.18,-.29,.22,-.17,.15,-.07,.05,-.1],.9),lt);
    cel(SP([.03,-.25,-.06,-.36,-.24,-.41,-.42,-.38,-.38,-.31,-.3,-.29,-.33,-.21,-.23,-.2,-.22,-.13,-.1,-.12,.01,-.16],.75),mix(c,dk,.35),{sd:.03,lw:.8});stk(SO([-.05,-.26,-.17,-.31,-.29,-.33]),.5,dk);stk(SO([-.05,-.21,-.14,-.23,-.23,-.24]),.5,dk);
    fl(CIR(.13,-.43,.043),'#181014');fl(CIR(.142,-.445,.014),'#fff8e0')}
  },o.r||0)};
/* ---- the picture ---- */
const SUN=[9.05,3.95,1.8],FOOT=[9.2,5.32],HOT='#ffb26a';
const away=(x,y)=>{const dx=x-FOOT[0],dy=y-FOOT[1],l=Math.hypot(dx,dy);return[dx/l,dy/l]};
W.pic('evening',{w:13.1,h:9,u:30},()=>{
  // the air: plum over his head, embers where it ends
  W.all(W.lg(0,0,0,9,[[0,'#4a2340'],[.22,'#87394a'],[.42,'#cf6440'],[.6,'#ee8a48'],[1,'#8a3f48']]));W.glow(SUN[0],SUN[1]+.3,7.5,'!#ff8a3c',.6,.75);
  // the face at the end of the hall: old coal in layers, and in it the seam that burns
  {const R=mulb(12);g.save();const D=new Path2D(rectP(-1,-1,15,7));const Y=[2.2,2.62,2.8,3.5,4.05,4.2,4.8],H=[.16,.07,.24,.1,.05,.3,.14],Q=W.layer(()=>Y.forEach((y,i)=>{const w=earthWave(-1,14,2.4,y,i*77+5,.24,.2,.8),q=earthWave(-1,14,1.9,y+H[i],i*51+9,.2,.16,.7);fl(waveBand(w,q),rgba(i%3?'#a6443a':'#7a3040',.26+.16*R()))}));g.restore();W.put(Q,{blur:2.2,a:.8});
   const L=W.layer(()=>{const [x,y,r]=SUN,q=g.createRadialGradient(x,y+.2,0,x,y,r);q.addColorStop(0,'!#ffe9bf');q.addColorStop(.4,'!#ffd592');q.addColorStop(.76,'!#ffb055');q.addColorStop(1,'!#ff8630');fl(SP([x-r,y+.1,x-r*.93,y-r*.42,x-r*.62,y-r*.8,x-r*.1,y-r,x+r*.48,y-r*.86,x+r*.88,y-r*.46,x+r,y+.05,x+r*.9,y+r*.5,x+r*.5,y+r*.9,x-r*.1,y+r,x-r*.6,y+r*.82,x-r*.93,y+r*.42]),q)});W.wash_(L,(z,k)=>{const q=z.createLinearGradient(0,2.4*k,0,5.5*k);q.addColorStop(0,'!#ffffff');q.addColorStop(.45,'!#fff0dc');q.addColorStop(1,'!#ff9a58');return q});W.put(L,{blur:12,a:.9});W.put(L,{blur:1.8});
   // layers of coal that have not burned yet lie across it like clouds across an evening sun
   const S=W.layer(()=>{[[5.6,3.1,8.75,2.98,.05,3],[6.9,4.02,9.9,4.12,.045,5],[6.0,4.3,8.9,4.4,.1,8],[6.4,4.86,9.9,4.9,.075,11]].forEach(([x0,y0,x1,y1,h,s])=>{const q=mulb(s),n=12,A=[],B=[];for(let i=0;i<=n;i++){const u=i/n,x=lerp(x0,x1,u),y=lerp(y0,y1,u)+(q()-.5)*.03,t=h*Math.sin(Math.PI*u)**.8;A.push(x,y-t*(.5+q()*.8));B.unshift([x,y+t*(.25+q()*.4)])}fl(SP([...A,...B.flat()],.9),W.lg(x0,0,x1,0,[[0,'!rgba(190,66,40,0)'],[.35,'!rgba(190,66,40,.8)'],[.7,'!rgba(214,84,44,.72)'],[1,'!rgba(220,96,50,0)']]))})});W.put(S,{blur:1,a:.8})}
  /* ---- the ground, a road of ash that runs towards the light ---- */
  const grd=PL(W.rough([-1,5.5,3,5.42,6,5.36,9,5.32,12,5.38,14,5.4,14,10,-1,10],.03,3,1.6));
  // she sits before it. At first one takes her for a hill
  const hill=W.layer(()=>{const c='#5a3a40';
    const p=SP([9.12,6,8.98,5.5,9.0,4.95,9.2,4.42,9.46,4.02,9.62,3.74,9.72,3.4,9.86,3.0,10.2,2.62,10.72,2.4,11.3,2.44,11.85,2.72,12.4,3.12,13.0,3.36,13.7,3.46,14.5,3.7,14.5,6],.95);
    cel(SP([9.86,3.2,9.6,3.24,9.3,3.44,9.12,3.62,9.2,3.7,9.45,3.74,9.72,3.8,9.95,3.74],.8),'#5e4040',{sd:.04,lw:.9});stk(SO([9.18,3.63,9.42,3.58,9.66,3.6]),.55,'#3a2028');
    W.rock(p,c,7,{bb:[8.9,2.3,14.5,6],stones:0,peb:.5,f:1.7,top:.03,bot:.1});g.save();g.clip(p);
    // rows of feathers, sooted together: from here they are the folds of a hill
    const R=mulb(5);for(let j=0;j<7;j++)for(let i=0;i<9;i++){const x=9.7+i*.55+(j%2)*.27+(R()-.5)*.2,y=3.95+j*.3+i*.03+(R()-.5)*.12;if(R()<.45)continue;const w=.15+R()*.09;stk(SO([x-w,y-.04,x-w*.4,y+.06,x+w*.5,y+.045,x+w,y-.06]),.5,'#3c232c')}
    stk(SO([10.95,3.72,10.62,4.2,10.7,4.8,11.3,5.2,12.2,5.4]),.7,'#33202a');stk(SO([11.0,3.74,11.7,3.62,12.5,3.86]),.55,'#3c232c');g.restore();
    // ash has settled on her as on everything that does not move
    [[11.0,2.42,12.2,2.98,.07,2],[12.3,3.08,13.6,3.45,.08,4]].forEach(([x0,y0,x1,y1,h,s])=>{const n=6,q=mulb(s),A=[],B=[];for(let i=0;i<=n;i++){const u=i/n,x=lerp(x0,x1,u),y=lerp(y0,y1,u)-.08*Math.sin(Math.PI*u);A.push(x,y);B.unshift([x,y+h*(.5+q()*.9)*Math.sin(Math.PI*clamp(u,.06,.94))])}fl(SP([...A,...B.flat()],.8),'#a07a78')})});
  // the cage she was once carried in
  const cage=W.layer(()=>tf(10.88,2.4,.5,()=>{const wr='#7a5644';const ring=new Path2D();ring.arc(0,-1.17,.085,0,TAU);cord(ring,.035,wr);
    [-.36,-.2,-.03,.15,.31].forEach((a,i)=>{if(i===3)return cord(SO([a,-.0,a*1.05,-.22,a*1.35,-.36]),.028,wr);cord(SO([a,0,a*1.12,-.45,a*.95,-.75,a*.3,-1.05]),.028,wr)});cord(SO([-.41,-.5,0,-.46,.36,-.5]),.03,wr);
    cel(RPB([-.46,-.07,.46,-.07,.44,.07,-.44,.07],.03,.02,3),'#7a5644',{sd:.03,lw:.9})},.17));
  W.wash_(cage,()=>'#7a4450');W.wash_(hill,(x,k)=>{const q=x.createLinearGradient(9.4*k,0,13.4*k,0);q.addColorStop(0,'#9c5650');q.addColorStop(.35,'#7c4650');q.addColorStop(1,'#6a3c50');return q});
  W.tint(hill,'#b0503e',.24);W.put(hill);W.put(cage);W.put(W.rim(cage,-1,.1,HOT,.03,{d:.01}),{a:.8});W.put(W.rim(hill,-1,.12,'#ffb872',.05),{blur:.35});W.put(W.rim(hill,-.7,-1,'#ff9a58',.028),{a:.5,blur:.3});
  // the eye
  tf(10.07,3.14,1,()=>{fl(EL(0,.01,.135,.115),rgba('#2a141c',.5));fl(CIR(0,.01,.092),'#160a10');stk(SO([-.15,.0,-.07,-.075,.03,-.085,.12,-.03,.16,.03]),.85,'#2c161e');fl(EL(-.034,-.022,.026,.022),'#fff0d6');stk(SO([-.02,.074,.04,.062,.075,.02]),.5,'#e08a4c')});
  // at her foot, tiny: the last props of the hall. So big is she
  {const L=W.layer(()=>{const wd='#7a4c44';[[9.75,.5,.03],[10.25,.42,-.04],[11.0,.55,.05],[11.5,.2,.04]].forEach(([x,h,l],i)=>plank(x,5.42,x+l,5.42-h,.055,wd,{sd:.01,lw:.7}));plank(9.62,4.93,10.4,5.03,.05,wd,{sd:.01,lw:.7});plank(10.9,4.86,11.6,5.2,.05,wd,{sd:.01,lw:.7})});W.tint(L,'#6c3440',.62);W.put(L)}
  W.glow(8.6,4.7,3.4,'#ff9e54',.4,.7);
  // ground
  let ash;{const L=ash=W.layer(()=>{const q=g.createRadialGradient(0,0,0,0,0,9.5);[[0,'!#ffd9a2'],[.09,'!#ffb566'],[.25,'!#f08a4a'],[.46,'!#c55f4a'],[.7,'#924852'],[1,'#57304a']].forEach(a=>q.addColorStop(...a));g.save();g.clip(grd);g.save();g.translate(8.6,5.3);g.scale(1,.5);g.fillStyle=q;g.fillRect(-20,-20,40,40);g.restore();
     // drifts of ash: long, flat, each with its bright side to the light and its shade behind it
     const R=mulb(31);for(let i=0;i<54;i++){const v=R()**1.5,y=5.5+v*3.7,z=.18+v*.95,x=-.5+R()*14,w=z*(.55+R()*.9),h=z*(.06+R()*.07);const s=SP([x-w,y+h*.3,x-w*.55,y-h*.5,x-w*.05,y-h*.8,x+w*.5,y-h*.65,x+w,y+h*.1,x+w*.4,y+h*.6,x-w*.4,y+h*.8]);fl(s,rgba(R()<.5?'#ffcf9c':'#f2a884',.1+.12*R()));stk(SO([x-w*.1,y-h*.78,x+w*.5,y-h*.62,x+w,y+h*.12]),.6,rgba('#ffd6a4',.34))}
     // cracks of the floor
     for(let i=0;i<22;i++){const v=R()**1.3,y=5.7+v*3.3,z=.2+v*.8,x=R()*13;stk(SO([x-z*.5,y,x-z*.15,y+z*.05*(R()-.3),x+z*.2,y-z*.04,x+z*(.45+R()*.3),y+z*.08*(R()-.5)]),.55,rgba('#5a2a3c',.45))}
     g.globalAlpha=.3;g.fillStyle=brushPat();g.fillRect(-1,5,15,6);g.restore()});W.put(L)}
  // ash that has blown over a thing: the ground itself comes over it again inside a crooked patch, with a lit lip on the side of the sun
  const drift=(x,y,w,h,sd,lip)=>{const R=mulb(sd),q=()=>1+(R()-.5)*.5,s=SP([x-w,y+h*.2,x-w*.6*q(),y-h*.5*q(),x-w*.1,y-h*.75*q(),x+w*.5*q(),y-h*.6*q(),x+w,y+h*.1,x+w*.6,y+h*.6*q(),x-w*.1,y+h*.55*q(),x-w*.6,y+h*.7*q()]);g.save();g.clip(s);W.put(ash);g.restore();if(lip!==0)stk(SO([x-w*.15,y-h*.72,x+w*.35,y-h*.68,x+w*.75,y-h*.3]),.55,rgba('#ffc89a',lip||.55))};
  // the old track, half under the ash
  const track=W.layer(()=>{const P=v=>{const s=v**1.9;return[lerp(8.72,6.4,s)+.75*Math.sin(v*2.6)*s,lerp(5.5,9.7,s),lerp(.13,1.12,s)]};
    let v=.2,n=0;while(v<1.02){const [x,y,w]=P(v),h=.012+w*.15,R=mulb(n*13+2);if(![4,9].includes(n)){const l=w*(1.75+R()*.25),r=w*(1.7+R()*.35),a=(R()-.5)*.1*w;cel(RPB([x-l,y-h*.4+a,x+r,y-h*.55-a,x+r+h*.25,y+h*.4-a,x-l-h*.25,y+h*.55+a],h*.2,.02,n),mix('#7a5a4c','#95705a',R()),{sd:h*.4,lw:.8});[-.12,.16].forEach((q,k)=>stk(SO([x-l*(.8-k*.3),y+h*q+a*.8,x-l*.1,y+h*q,x+r*(.5+k*.3),y+h*q-a*.7]),.4,'#5a3c38'))}
      const y1=y+.05+w*.42*(.9+R()*.2);while(v<1.05&&P(v)[1]<y1)v+=.004;n++}
    [-1,1].forEach(d=>{const A=[],B=[];for(let i=0;i<=24;i++){const v=.12+i/24*.9,[x,y,w]=P(v),t=.01+w*.042;A.push(x+d*w-t,y-w*.09);B.unshift([x+d*w+t,y-w*.09])}const B2=B.flat(),p=PL([...A,...B2],1);p.closePath();p._bb=bbOf([...A,...B2]);cel(p,'#5c5560',{sd:.02,lw:.85})});});
  W.lit(track,'#7a4a58',[[8.7,5.3,5.5,'#ff9c58',.9,.7]]);W.put(track);W.put(W.rim(track,.9,-1,'#ffc484',.026,{L:[8.7,5.3,6]}));
  [[8.02,5.98,.24,.07,3],[8.9,6.36,.2,.06,4],[7.62,6.98,.42,.12,5],[8.95,7.2,.3,.1,6],[6.75,7.72,.5,.14,7],[8.55,7.95,.45,.16,8],[6.1,8.35,.42,.14,9],[8.15,8.62,.62,.17,10],[5.6,8.98,.5,.16,12]].forEach(a=>drift(...a));
  /* ---- the street: old props and the rock behind them, one behind the other, paler and more golden the nearer they stand to the light ---- */
  const at=t=>({x:lerp(6.45,-2,t),y:lerp(5.35,9.15,t),c:lerp(2.0,-.6,t),z:lerp(.12,.62,t)}),wings=[];
  const wing=(t,sd,o)=>{const {x,y,c,z}=at(t);const L=W.layer(()=>{const R=mulb(sd),j=k=>(R()-.5)*k*z;
      const P=[-3,-2,16,-2,16,c+.1];for(let i=0;i<7;i++)P.push(15-i*(14.4-x)/7,c+j(.8)+(i%2)*.12*z);P.push(x+.62*z,c+.18*z,x+.05*z,c+.9*z,x-.3*z,lerp(c,y,.38),x+.1*z,lerp(c,y,.6),x-.25*z,lerp(c,y,.8),x+.35*z,y-.18*z,x+.7*z,y+.02,-3,y+(x+3)*.46);
      const p=PL(W.rough(P,.13*z,sd,2.2));p._bb=[-3,-2,16,y+1];W.rock(p,'#8c7470',sd*3,{f:1.5*z+.4,stones:.05,peb:.6});g.save();g.clip(p);
      // coal breaks in blocks: each has a side that looks at the light, and a crack behind it
      for(let i=0;i<9;i++){const u=R()**1.3,X=x-.1*z-u*3.4*z,Y=lerp(c+.7*z,y-.3*z,R()),w=z*(.6+R()*.9),h=z*(.5+R()*.8),q=()=>(R()-.5)*.2*z,A=[X-w+q(),Y-h+q()],B=[X+q(),Y-h*.86+q()],C=[X+.06*z+q(),Y+q()*.5],D=[X-w*.9+q(),Y+.08*z+q()],E=[X+.17*z+q()*.4,Y-h*.62+q()],G=[X+.2*z+q()*.4,Y-.1*z+q()];
        fl(RPB([...A,...B,...C,...D],.05*z,.03,i*7+sd),rgba(R()<.5?hi('#8c7470',.07):sh('#8c7470',.09),.5));const e=PL([...B,...E,...G,...C],1);e.closePath();fl(e,rgba('#ffc49a',.42*(1-u*.8)));stk(SO([...B,...G,...C,C[0]-w*.45,C[1]+.05*z],.5),.55,rgba('#3c2430',.7));}g.restore();if(o&&o.more)o.more(x,y,c,z)});
    const F=W.layer(()=>{const w=.52*z,X=x+.75*z,wd='#9a7458',R=mulb(sd+3);// post, beam, knee
      plank(X+.95*z,c+.42*z,X+.06*z,c+1.3*z,w*.55,sh(wd,.05),{lw:.8});plank(X-.05*z,y+.06*z,X+.03*z,c+.2*z,w,wd);[-.18,.14].forEach((a,i)=>stk(SO([X+a*w,y-.2*z,X+a*w+.02,lerp(c,y,.62),X+a*w-.03*z,lerp(c,y,.3)]),.45,sh(wd,.2)));
      plank(x-1.2*z,c+(o&&o.tl||0),14.6,c+.16*z-(o&&o.tl||0)*.6,w*1.05,wd);for(let i=0;i<5;i++){const a=x+1+i*2+R();stk(SO([a,c+.02,a+.5,c+.06*z,a+1.1,c+.03]),.4,sh(wd,.2))}xLash(X+.02,c-w*.5,w*1.05,w*.95);
      if(o&&o.lamp){const ly=lerp(c,y,.3),lx=X-1.0*z,q=2.3*z;plank(X-.1*z,ly,lx-.12*z,ly-.05*z,.13*z,IRON_S,{lw:.8});plank(X-.12*z,ly+.45*z,X-.6*z,ly,.09*z,IRON_S,{lw:.75});lantern(lx,ly+.06*z+.112*q,q,false)}
      cel(RPB([X-w*.95,y+.1*z,X-w*.7,y-.09*z,X+w*.75,y-.1*z,X+w,y+.09*z],.03*z,.02,sd),'#8c7470',{sd:.03,lw:.8})});wings.push({t,x,y,c,z,F});return[L,F]};
  const stand=(t,sd,haze,ha,o)=>{const [L,F]=wing(t,sd,o),a=at(t);[L,F].forEach((q,i)=>{W.lit(q,i?'#7c4a5a':'#5c3650',[[SUN[0],SUN[1]+.6,7.5,'#ff9456',.6],[a.x+.4*a.z,lerp(a.c,a.y,.55),3.2*a.z+.3,'#ff9456',i?.2:.75,2.2]]);W.tint(q,haze,ha);W.put(q);W.put(W.rim(q,1,.12,i?'#ffb36c':'#f58a54',lerp(.028,.05,t)*(i?1:.7),{L:[SUN[0],SUN[1],10.5]}),{a:i?.9:.45,blur:.2})})};
  stand(.205,5,'#c96444',.5);stand(.29,8,'#a04c4c',.36,{tl:.05,lamp:1});
  // a prop's shadow lies along the ground, away from the light, broader and paler the further it goes
  const S=W.layer(()=>{g.save();g.clip(PL([7.4,5.33,3.1,7.08,-1.6,9.3,-1,10,14,10,14,5.3]));[[7.05,5.95,.17]].forEach(([X,y,w])=>{const [dx,dy]=away(X,y);fl(PL([X+w*.5,y-.03,X-w*.5,y+.04,X+dx*9-w*1.3,y+dy*9+w*1.2,X+dx*9+w*.6,y+dy*9-w*.9]),'#7a3e5c')});g.restore()});W.put(S,{op:'multiply',blur:1.1,a:.85});
  stand(.5,14,'#8a4a5c',.3,{tl:-.04,lamp:1});
  /* ---- the cart that went over ---- */
  const cx=10.75,cy=7.75,cart=W.layer(()=>{tf(cx,cy,2.35,()=>oreCart(0),-.42);
    [[cx-1.02,cy+.3,.14,3],[cx-1.36,cy+.38,.09,5],[cx-1.2,cy+.12,.1,9],[cx-1.72,cy+.24,.07,11],[cx-.78,cy+.44,.08,13]].forEach(([x,y,r,s])=>rockStone(x,y,r,'#5a4a50',mulb(s),.85))});
  {const [dx,dy]=away(cx,cy);W.cast(cart,cx,cy+.1,[dx*3.4,dy*3.4*.42],[1,.12],'#7a3e5c',{blur:1.2,a:.85})}
  W.lit(cart,'#5c3850',[[8.6,5.6,5.2,'#ffa060',.95]]);W.put(cart);W.put(W.rim(cart,-.75,-1,'#ffb970',.042),{blur:.2});
  // the ash has drifted against its wheels
  drift(cx+.62,cy+.3,.95,.42,21,.7);
  // stones on the way, each with an evening shadow of its own
  const st=W.layer(()=>{});[[4.3,7.05,.1,2],[12.25,8.45,.15,4],[2.75,8.55,.13,6],[6.6,7.35,.07,7],[3.5,6.75,.06,8],[12.2,6.5,.12,9],[4.9,8.45,.09,12]].forEach(([x,y,r,s])=>{const L=W.layer(()=>rockStone(x,y-r*.7,r,'#8c7470',mulb(s),.85)),[dx,dy]=away(x,y);W.cast(L,x,y,[dx*5,dy*5],[.9,.2],'#7a3e5c',{blur:.8,a:.85});W.lit(L,'#6a4056',[[8.8,5.4,5.5,'#ffa060',.85]]);W.put(L);W.put(W.rim(L,...away(x,y).map(v=>-v),'#ffc080',.03))});
  /* ---- he ---- */
  const mx=5.95,my=6.62,ms=1.0,me=W.layer(()=>W.me(mx,my,ms,{mv:1,fr:1.05,lampA:0,shA:.001})),[ax,ay]=away(mx,my);
  W.cast(me,mx,my-.02,[ax*4,ay*4],[.72,.4],'#5e2c50',{blur:.9,a:.95});
  W.lit(me,'#7a4c5c',[[8.2,5.7,3.6,'#ffb272',1.05]]);W.put(me);W.put(W.rim(me,1,-.06,'#ffc98a',.045,{d:.012}));
  /* ---- the wire and who sits on it ---- */
  const pole=W.layer(()=>{const wd='#8c684e';[[6.86,5.94,.1,3],[7.2,5.98,.075,5]].forEach(([x,y,r,k])=>rockStone(x,y,r,'#8c7470',mulb(k),.85));plank(7.02,6.03,7.1,1.62,.2,wd);[-.05,.045].forEach((a,i)=>stk(SO([7.03+a,5.7,7.06+a,4.2-i*.4,7.08+a,2.3+i]),.45,sh(wd,.2)));plank(6.7,1.92,7.52,1.84,.13,wd,{lw:.9});[[7.09,6.03,.065,8]].forEach(([x,y,r,k])=>rockStone(x,y,r,'#8c7470',mulb(k),.85))});
  W.lit(pole,'#6e4256',[[8.6,4.6,4.2,'#ffa060',.8]]);W.put(pole);W.put(W.rim(pole,1,.05,'#ffbe7c',.04));
  const wA=W.sag(.55,1.28,7.08,1.78,.62),wB=W.sag(7.08,1.78,13.8,.42,.42),soot='#4a3f48';
  const birds=W.layer(()=>{cord(SO([.55,1.28,...wA.a.slice(2)],1),.026,'#5a4048');cord(SO(wB.a),.024,'#5a4048');
    const B=[['sleep',.35,.98,1],['front',.452,.94,1],['tall',.57,.92,1],['hang',.68,.9,1],['preen',.79,.95,1],['flap',.905,.9,-1]];B.forEach(([k,u,s,f])=>{const [x,y]=wA.at(u);W.bird(k,x,y,s,f,soot)});
    [['down',.12,.92,1],['sit',.255,.86,-1],['duck',.47,.86,1],['duck',.6,.8,-1]].forEach(([k,u,s,f])=>{const [x,y]=wB.at(u);W.bird(k,x,y,s,f,soot)})});
  W.lit(birds,'#8a5a66',[[SUN[0],SUN[1],6,'#ffa060',.5]]);W.put(birds);W.put(W.rim(birds,1,.25,'#ffb06a',.036,{L:[SUN[0],SUN[1],11]}),{a:.9});
  /* ---- near and dark: the post the wire is tied to, the roof over our own head ---- */
  const near=W.layer(()=>{const c='#5c4a50';const p=PL(W.rough([-1,-1,14,-1,14,.42,12.4,.34,11,.52,9.4,.22,7.6,.36,5.9,.14,4.2,.4,2.6,.3,1.5,.62,.95,.9,.55,1.7,-1,2.1],.07,41,1.3));p._bb=[-1,-1,14,2];W.rock(p,c,71,{stones:.1,f:1.1});
    plank(.28,10,.5,.6,.5,'#7a5a48');[-.14,-.02,.11].forEach((a,i)=>stk(SO([.3+a,9,.38+a,6.4-i*.7,.36+a,4.2+i*.5,.45+a,1.6]),.5,'#46302c'));plank(-1,.52,3.1,.34,.42,'#7a5a48');xLash(.46,.28,.42,.46);
    const cd=new Path2D();cd.ellipse(.51,1.28,.3,.075,-.12,0,TAU);cord(cd,.04,'#6a5048')});
  W.lit(near,'#38203a',[[SUN[0],SUN[1],8.6,'#e8784a',.55]]);W.put(near);W.put(W.rim(near,1,.55,'#ff9a5c',.045,{L:[SUN[0],SUN[1],11]}),{a:.8,blur:.2});
  /* ---- the air again: ash that drifts sideways, like slow snow ---- */
  W.glow(SUN[0]-.5,SUN[1]+.2,5,'!#ff9440',.34,.8);W.glow(8.75,5.45,1.5,'!#ffd9a0',.6,.35);
  {const R=mulb(19);const a=W.layer(()=>{for(let i=0;i<150;i++){const x=R()*13,y=.6+R()*8.2,r=.012+R()*R()*.034,l=1.3+R()*1.8;g.globalAlpha=.35+.5*R();const d=Math.hypot(x-SUN[0],y-SUN[1]);fl(EL(x,y,r*l,r,.12+(R()-.5)*.4),d<2.6?'#fff0dc':d<5?'#ffcfa6':'#d9a7a4')}});W.put(a);
   const b=W.layer(()=>{for(let i=0;i<7;i++){const x=R()*13,y=2.6+R()*6,r=.035+R()*.035;g.globalAlpha=.3+.25*R();fl(EL(x,y,r*1.9,r,.15),'#eec0b0')}});W.put(b,{blur:1.6})}
  W.vig(.4,'#1c0a1c');
  // the one that has just shaken itself
  {const [x,y]=wA.at(.225),R=mulb(8);const pf=W.layer(()=>{for(let i=0;i<20;i++){const a=-3.05+i/19*2.9+(R()-.5)*.25,d=.42+R()*.36,r=.075+R()*.12;fl(PUFF([x+Math.cos(a)*d*1.25,y-.28+Math.sin(a)*d,r,x+Math.cos(a)*(d+r*.7)*1.25,y-.3+Math.sin(a)*(d+r*.6),r*.7]),rgba('#1a0e18',.5))}});W.put(pf,{blur:.8,a:.9});
   W.glow(x,y-.25,.8,'#ffd85a',.22);{const B=W.layer(()=>W.bird('fresh',x,y,1.18,1,'#ffd92e',{beak:'#e08a3a'}));W.put(W.wash_(B,()=>'!rgba(255,214,20,.36)','overlay'))}
   for(let i=0;i<34;i++){const a=-3.3+R()*3.5,d=.42+R()*.6;fl(EL(x+Math.cos(a)*d*1.2,y-.24+Math.sin(a)*d*.95,.016+R()*.022,.014+R()*.016,a),R()<.75?'#1e121a':'#ffd92e')}}
});
})();1
