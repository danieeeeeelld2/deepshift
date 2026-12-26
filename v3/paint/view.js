// What lies behind the heap of stones: a cave as big as a valley, and in it a hill with a hundred lit windows and a castle on top. The hill is somebody: the King of the moles, asleep, chin on his paw, the castle is his crown.
// A whole village lives on him and does all it can so that he stays asleep: under his nose they cook soup (that is where the turnips go).
// Pictures one behind the other, so that they move against each other as one walks: view_far the air and the walls of the cave, view_mid the sleeper and what is built on him, its windows dark, view_lit the same windows lit and what they light (so they can go out), view_pot the kettle in front of his nose.
// All of them: x 0..15, y -12.4..0.8, the ground the miner stands on is y 0
(()=>{const W=window.W1,OY=12.4,H=13.2,LY=fn=>W.layer(()=>{g.translate(0,OY);fn()}),B={w:15,h:H},on=fn=>{g.save();g.translate(0,OY);fn();g.restore()};
// an outline of fur: it runs along the curve, and here and there a tuft stands off, lying the way the hair lies
const furry=(P,seed,o)=>{o=o||{};const S=sampleSO(P,1),n=S.length/2,R=mulb(seed),L=[];let nx=.1+R()*.4,d=0;const s=o.s||1,dir=o.d||1;for(let i=0;i<n;i++){const x=S[i*2],y=S[i*2+1];if(i){d+=Math.hypot(x-S[i*2-2],y-S[i*2-1])}if(d>=nx&&i<n-3&&i>1){let j=i,q=0;const w=(.13+R()*.12)*s;while(j<n-1&&q<w){j++;q+=Math.hypot(S[j*2]-S[j*2-2],S[j*2+1]-S[j*2-1])}const X=S[j*2],Y=S[j*2+1],tx=X-x,ty=Y-y,l=Math.hypot(tx,ty)||1,h=(.05+R()*.05)*s,ox=ty/l*h,oy=-tx/l*h;
    if(dir>0){L.push([x,y],[x+tx*.45+ox*.75,y+ty*.45+oy*.75],[X+tx*.12+ox*1.15,Y+ty*.12+oy*1.15],[X-tx*.06,Y-ty*.06])}else{L.push([x-tx*.12+ox*1.15,y-ty*.12+oy*1.15],[x+tx*.55+ox*.75,y+ty*.55+oy*.75],[X,Y])}i=j;d=0;nx=(R()<.4?.02:.22+R()*.75)*s;continue}L.push([x,y])}return L.flat()};
// strokes of hair inside: short, few, all following the way it lies
const hair=(p,F,n,seed,c,l)=>{const R=mulb(seed),b=p._bb;g.save();g.clip(p);for(let i=0;i<n;i++){const x=lerp(b[0],b[2],R()),y=lerp(b[1],b[3],R());if(!g.isPointInPath(p,...(()=>{const m=g.getTransform();return[m.a*x+m.e,m.d*y+m.f]})()))continue;const a=F(x,y)+(R()-.5)*.35,L=(l||.2)*(.6+.8*R()),cx=Math.cos(a),cy=Math.sin(a);const m=R()<.55?2:1;for(let k=0;k<m;k++){const u=x-cy*.07*k,v=y+cx*.07*k;stk(SO([u,v,u+cx*L*.55+cy*.02,v+cy*L*.55-cx*.02,u+cx*L*(1-.25*k),v+cy*L*(1-.25*k)+.02]),.62,c)}}g.restore()};
const V=[],LM=[];// every window [x,y,half its width,half its height,kind] and every lantern
const pane=(x,y,w,h,k)=>k===1?EL(x,y,w,h):RPB([x-w,y+h,x-w*1.02,y-h*.3,x-w*.5,y-h,x+w*.5,y-h*1.02,x+w*1.02,y-h*.3,x+w,y+h],w*.7,.015,(x*31+y*17)|0);
// where a thing painted in a frame of its own lies in the picture: [x, y, size, turn]
const wh=(x,y)=>{const m=g.getTransform(),k=W.view.u*W.D;return[(m.a*x+m.c*y+m.e)/k,(m.b*x+m.d*y+m.f)/k-OY,Math.hypot(m.a,m.b)/k,Math.atan2(m.b,m.a)]};
const win=(x,y,w,h,k)=>{{const[X,Y,z,a]=wh(x,y);V.push([X,Y,w*z,(h||w*1.2)*z,k,a])}cel(pane(x,y,w,h||w*1.2,k),'#3a2a28',{sd:0,lw:.8});if(!k&&w>.075)cel(RPB([x-w*1.25,y+(h||w*1.2)*.98,x+w*1.25,y+(h||w*1.2)*.96,x+w*1.2,y+(h||w*1.2)*1.3,x-w*1.2,y+(h||w*1.2)*1.32],.01,.01,x*9),'#8a6444',{sd:.01,lw:.62})};
const lamp=(x,y,h)=>{if(h)cord(SO([x,y,x+.01,y-h*.6,x+.02,y-h]),.022,'#6a4c34');{const q=wh(x+.02,y-h-.04);LM.push([q[0],q[1],q[2]])}cel(RPB([x-.035,y-h-.1,x+.075,y-h-.1,x+.06,y-h+.03,x-.02,y-h+.03],.01,.01,3),'#4a3a30',{sd:0,lw:.6});cel(PL([x-.06,y-h-.09,x+.02,y-h-.16,x+.1,y-h-.09]),'#5d4a3c',{sd:0,lw:.55})};
// a string of small lanterns between two places
const string=(x0,y0,x1,y1,s,n)=>{const q=W.sag(x0,y0,x1,y1,s);stk(SO(q.a),.6,'#4a3528');for(let i=1;i<=n;i++){const [x,y]=q.at(i/(n+1));{const q=wh(x,y+.06);LM.push([q[0],q[1],.6])}cel(EL(x,y+.055,.032,.042),'#4a3a30',{sd:0,lw:.5})}};
// a hut: crooked boards, a roof that hangs over, a chimney. t: how it is roofed
const hut=(x,y,w,h,seed,o)=>{o=o||{};const R=mulb(seed),l=(R()-.5)*.08,c=o.c||['#9a7350','#8d6a4e','#a37f5a'][seed%3],b=RPB([x-w/2,y+.05,x-w/2+l*.4,y-h,x+w/2+l*.6,y-h*(1.02+l),x+w/2,y+.05],.015,.015,seed);b._bb=[x-w/2-.05,y-h-.05,x+w/2+.05,y+.05];cel(b,c,{sd:w*.16});g.save();g.clip(b);const n=Math.max(2,Math.round(w/.13));for(let i=1;i<n;i++){const u=x-w/2+w*i/n+(R()-.5)*.02;stk(PL([u,y+.05,u+l*.4,y-h*1.1],1),.5,sh(c,.3))}g.restore();ink(b);
  if(o.pipe)W.pipe(x+w*o.pipe,y-h-.02,.34+R()*.12,.09);
  const rh=o.rh||w*.42,ov=w*.15,rc=o.r||['#7a4a3c','#6b5a4a','#5f6a5a','#8a5a40'][(seed*5)%4];if(o.t==='lean'){const r=RPB([x-w/2-ov,y-h+.02,x-w/2-ov*.8,y-h-.09,x+w/2+ov*.7,y-h-rh*.75,x+w/2+ov,y-h-rh*.62],.012,.015,seed+1);cel(r,rc,{sd:.03})}
  else if(o.t!=='none'){const px=x+l+(R()-.5)*w*.16,r=PL([x-w/2-ov,y-h+.05,x-w*.27,y-h-rh*.42,px-.03,y-h-rh,px+.04,y-h-rh*.98,x+w*.29+l,y-h-rh*.4,x+w/2+ov+l*.6,y-h+.045,x+w*.2,y-h+.015,x-w*.2,y-h+.02]);r._bb=[x-w/2-ov,y-h-rh,x+w/2+ov,y-h+.06];cel(r,rc,{sd:w*.13});g.save();g.clip(r);for(let k=1;k<3;k++)stk(SO([x-w*.7,y-h+.05-rh*.33*k,x,y-h-.0-rh*.33*k-.01,x+w*.7,y-h+.05-rh*.33*k]),.5,sh(rc,.3));g.restore();ink(r)}
  (o.w||[]).forEach(([a,b2,r,k])=>win(x+a*w,y-b2*h,r,0,k));if(o.d!==undefined)W.door(x+o.d*w,y+.03,w*.27,h*.66,'#6a4a38',{})};
const steps=(P,seed,w0)=>{const S=sampleSO(P,1),R=mulb(seed),n=S.length/2;let L=0;const D=[0];for(let i=1;i<n;i++){L+=Math.hypot(S[i*2]-S[i*2-2],S[i*2+1]-S[i*2-1]);D.push(L)}const m=Math.round(L/.13);for(let k=0;k<=m;k++){const d=L*k/m;let i=1;while(i<n-1&&D[i]<d)i++;const q=(d-D[i-1])/((D[i]-D[i-1])||1),x=lerp(S[i*2-2],S[i*2],q),y=lerp(S[i*2-1],S[i*2+1],q),w=(w0||.1)*(.85+R()*.3);cel(RPB([x-w,y-.022,x+w,y-.026,x+w*.95,y+.034,x-w*.95,y+.04],.008,.012,k+seed),mix('#a8855e','#8a6a4c',R()),{sd:.012,lw:.55})}};
// ---- the sleeper
const BK=[1.05,1.2,1.12,-.4,1.35,-1.9,1.95,-3.55,2.9,-4.95,4.15,-5.95,5.5,-6.35,6.7,-6.05,7.6,-5.3,8.3,-4.3],
 HD=[7.05,-1.5,6.88,-2.65,7.18,-3.68,7.9,-4.4,8.8,-4.66,9.62,-4.42,10.2,-3.88,10.68,-3.42,11.12,-3.14,11.5,-2.98],
 HD2=[11.6,-2.32,11.2,-2.03,10.78,-1.92,10.5,-1.74,10.26,-1.42,9.7,-1.24,8.8,-1.24,7.9,-1.38,7.25,-1.42];
const FUR='#75594e',FUR2='#523c38',flow=(x,y)=>{// away from the nose, over the back and down
  const q=clamp((x-3.5)/4,0,1);return lerp(Math.PI*.62,Math.PI*1.02,q)};
const crown=()=>{const c='#c0914e',c2='#8d6134';// a band and five points: walls and towers with a ball on each
  const T=[[-1.02,-.5,.3,.86,-.14],[-.56,-.62,.34,1.16,-.06],[.0,-.66,.4,1.5,.0],[.57,-.6,.34,1.1,.07],[1.02,-.48,.3,.8,.15]];
  T.forEach(([x,y,w,h,l],i)=>{const p=PL([x-w*.72,y+.2,x-w*.62,y-h*.42,x-w*.3+l*.6,y-h*.68,x+l-.028,y-h,x+l+.03,y-h,x+w*.32+l*.6,y-h*.66,x+w*.62,y-h*.4,x+w*.72,y+.2]);p._bb=[x-w*.8,y-h,x+w*.8,y+.2];cel(p,mix(c,'#ae7f45',i%2*.6),{sd:.1});
    g.save();g.clip(p);stk(SO([x-w*.7,y-h*.34,x,y-h*.3,x+w*.7,y-h*.34]),.55,c2);g.restore();const r=i===2?.115:.09;cel(CIR(x+l,y-h-r*.75,r),'#e0ae5e',{sd:.03,lw:.95});
    win(x+l*.25,y-h*.22,i===2?.085:.068,i===2?.13:.1);if(i!==2&&i%2)win(x+l*.5,y-h*.5,.045,.06)});
  // flags on the two highest
  [[.0,-.66-1.5-.2,.42,'#a8503f'],[-.62,-.62-1.16-.16,.3,'#4f7a72']].forEach(([x,y,l,k],i)=>{cord(PL([x,y+.12,x,y-.3],1),.02,'#6a4c34');cel(SP([x+.01,y-.29,x+l*.5,y-.24+.03*i,x+l,y-.17,x+l*.52,y-.12,x+.01,y-.1],.7),k,{sd:.02,lw:.75})});
  const b=SP([-1.36,-.52,-.7,-.7,.0,-.75,.7,-.7,1.36,-.52,1.33,-.1,.68,.06,.0,.11,-.68,.06,-1.33,-.1],.8);b._bb=[-1.38,-.76,1.38,.12];cel(b,c,{sd:.13});
  // battlements: the upper edge is worn into steps
  for(let i=-6;i<=6;i++){if(i===0)continue;const x=i*.2,y=-.735+.2*(x/1.36)**2;cel(RPB([x-.055,y+.05,x-.052,y-.085,x+.052,y-.085,x+.055,y+.05],.01,.01,i+20),mix(c,'#d8a75c',.35),{sd:.02,lw:.7})}
  g.save();g.clip(b);stk(SO([-1.4,-.2,-.7,-.04,0,.0,.7,-.04,1.4,-.2]),.6,c2);g.restore();
  [-1.08,-.74,.74,1.08].forEach((x,i)=>win(x,-.37+.13*(x/1.36)**2,.062,.085));[-.44,.44].forEach(x=>cel(CIR(x,-.33,.115),x<0?'#a8503f':'#4f8a80',{sd:.035,lw:.9}));
  // the gate
  W.door(0,.075,.34,.52,'#6a4636',{});[-.25,.25].forEach(x=>{const q=wh(x,-.3);LM.push([q[0],q[1],.8])})};
W.pic('view_mid',{...B,u:75},()=>{V.length=LM.length=0;const CR=[8.72,-4.42,.16];
  const L=LY(()=>{
    // his back
    const b=PL([...furry(BK,5,{d:-1}),8.7,-2.6,8.4,1.2]);b._bb=[1,-6.5,8.8,1.2];cel(b,FUR,{sd:.55,sc:FUR2,lw:1.15});hair(b,flow,170,8,FUR2,.3);hair(b,flow,46,19,'#92715f',.26);
    g.save();g.clip(b);{const f=PL(furry([1.3,.9,1.6,-.7,2.4,-1.75,3.5,-2.05,4.5,-1.5,5.05,-.4,5.2,.9],63,{d:-1,s:.8}));stk(f,.9,FUR2);stk(SO([7.05,-5.2,6.75,-4.2,6.72,-3.0,6.95,-1.9]),.9,FUR2)}g.restore();
    // the arm he lies on
    {const a=PL([...furry([5.0,1.2,4.95,-.3,5.5,-1.25,6.6,-1.62,7.7,-1.55],9,{d:-1,s:.9}),8.0,1.2]);a._bb=[4.9,-1.7,8,1.2];cel(a,mix(FUR,'#6b5148',.5),{sd:.3,sc:FUR2,lw:1.1});hair(a,()=>Math.PI*.93,26,12,FUR2,.26)}
    // the rock under his chin, with doors in it
    W.pil([7.2,1.2,7.35,-.2,7.25,-1.0,7.7,-1.2,9.0,-1.06,10.4,-1.06,10.95,-.95,10.8,-.55,11.0,-.05,10.75,1.2],17);
    // his paw, flat on it: a broad pad and thick claws that stick out over the edge
    [[10.55,-1.52,.95,-.05],[10.62,-1.36,1.1,.0],[10.55,-1.2,1.02,.05],[10.3,-1.08,.8,.1]].forEach(([x,y,l,d],i)=>cel(SP([x-.15,y-.1,x+l*.5,y-.105+d*.4,x+l,y+.05+d,x+l*.5,y+.085+d*.5,x-.15,y+.095],.85),'#e9dabf',{sd:.035,lw:.95}));
    {const p=SP([8.55,-.98,8.6,-1.5,9.2,-1.86,10.1,-1.86,10.72,-1.66,10.84,-1.3,10.6,-1.02,9.6,-.94]);p._bb=[8.5,-1.9,10.9,-.9];cel(p,'#b88d7b',{sd:.14,lw:1.1});[[10.18,-1.72,10.42,-1.6,10.5,-1.45],[10.2,-1.02,10.42,-1.1,10.52,-1.2]].forEach(q=>stk(SO(q),.7,'#8a6256'))}
    // the head, heavy: the cheek lies on the paw and spreads
    {const p=PL([...furry(HD,21,{d:-1,s:.9}),...sampleSO(HD2,1)]);p._bb=[6.9,-4.7,11.7,-1.2];cel(p,FUR,{sd:.34,dx:-.35,sc:FUR2,lw:1.15});hair(p,(x,y)=>Math.PI*(x>9.6?.98:.9)+(y+3)*.12,120,31,FUR2,.24);hair(p,(x,y)=>Math.PI*(x>9.6?.98:.9)+(y+3)*.12,40,37,'#9a7866',.2);
      // towards the nose the hair gets short and thin and the skin shows
      g.save();g.clip(p);const q=g.createRadialGradient(11.75,-2.6,.2,11.6,-2.6,1.55);q.addColorStop(0,'#bb9a8a');q.addColorStop(.45,rgba('#ab8878',.8));q.addColorStop(1,rgba('#9a7868',0));g.fillStyle=q;g.fillRect(9.8,-4,2.2,3);
      // the fold where the cheek lies on the paw
      stk(SO([7.9,-1.78,8.6,-1.62,9.4,-1.6]),.75,FUR2);g.restore();ink(p,1.15);
      hair(p,()=>Math.PI*.96,14,77,'#7a5c50',.13);
      // the mouth, gone slack, and a small fold at its end: he sleeps well
      const mo=SP([11.42,-2.21,11.05,-2.24,10.66,-2.24,10.3,-2.3,10.62,-2.12,11.0,-2.05,11.3,-2.08],.9);cel(mo,'#3a1f22',{sd:0,lw:.95});g.save();g.clip(mo);[[11.12,.17,.2],[10.92,.16,.15]].forEach(([x,w,h])=>cel(RPB([x-w/2,-2.3,x+w/2,-2.3,x+w*.42,-2.27+h,x-w*.42,-2.26+h],.02,.01,3),'#e8d8b0',{sd:.02,lw:.8}));g.restore();ink(mo,.95);
      stk(SO([10.34,-2.29,10.14,-2.33,10.0,-2.42]),1.1);stk(SO([9.93,-2.33,9.99,-2.44,10.1,-2.48]),.85)}
    {const n=CIR(11.72,-2.68,.4);cel(n,'#dd9088',{sd:.12,dx:-.4,lw:1.15});fl(EL(11.92,-2.6,.07,.115),'#7a3f3c');g.save();g.clip(n);fl(EL(11.62,-2.88,.13,.075),rgba('#ffe2d8',.75));g.restore();stk(SO([11.3,-2.92,11.24,-2.72,11.27,-2.5]),.7,FUR2)}
    // the eye, shut: small for so big a head, a heavy fold with hair hanging into it
    {g.save();fl(SP([9.12,-3.1,9.3,-3.32,9.62,-3.36,9.9,-3.18,9.96,-3.02,9.6,-2.96,9.3,-2.98],.9),rgba('#8f6d5d',.55));g.restore();stk(SO([9.06,-3.16,9.26,-3.0,9.58,-2.95,9.98,-3.03]),1.7);stk(SO([9.1,-3.34,9.36,-3.46,9.68,-3.45,9.92,-3.32]),.75,FUR2);stk(SO([9.24,-2.83,9.5,-2.77,9.74,-2.81]),.65,FUR2);}
    // what is built on him, from far up to further down
    
    W.deck(2.35,3.4,-3.98,3,{br:[[2.6,1],[3.2,-1]]});W.deck(4.6,6.0,-5.18,5,{br:[[4.8,-1],[5.8,1]]});W.deck(3.6,4.9,-3.02,7,{br:[[3.8,-1],[4.7,1]]});W.deck(5.6,6.75,-3.3,8,{br:[[5.8,-1],[6.6,1]]});W.deck(1.75,2.95,-1.72,11,{br:[[2.0,-1],[2.8,1]]});W.deck(3.35,4.7,-1.1,13,{br:[[3.6,-1],[4.5,1]]});
    hut(2.88,-3.98,.62,.5,4,{w:[[-.2,.5,.075]],d:.22,pipe:-.25});hut(4.98,-5.18,.6,.48,5,{t:'lean',w:[[-.18,.5,.08],[.2,.55,.07]],pipe:.3});if(W.hat)W.hat(5.66,-5.62,.62,.05);hut(5.66,-5.18,.5,.44,7,{t:'none',w:[[0,.5,.085]]});
    hut(3.98,-3.02,.56,.46,8,{w:[[.2,.52,.075]],d:-.2});if(W.teapot)W.teapot(4.62,-2.86,.78,'#b9886a');hut(6.0,-3.3,.54,.46,10,{t:'lean',r:'#6a4a40',w:[[0,.5,.09]],pipe:-.2});hut(6.52,-3.3,.38,.62,12,{w:[[0,.62,.06],[0,.25,.06]]});
    hut(2.15,-1.72,.6,.5,13,{w:[[.18,.5,.08]],d:-.22,pipe:.1});hut(2.72,-1.72,.4,.4,15,{t:'none',w:[[0,.5,.075]]});if(W.umb)W.umb(2.74,-2.02,.62,'#a8604a',-.07);
    hut(3.78,-1.1,.62,.52,16,{w:[[-.22,.5,.08],[.24,.5,.08]],pipe:.28});hut(4.42,-1.1,.46,.44,19,{t:'lean',d:0});
    // burrows dug right into the fur
    [[3.35,-4.72,.085],[4.15,-4.35,.09],[5.2,-4.42,.09],[6.35,-4.6,.09],[6.95,-4.95,.075],[5.0,-3.62,.085],[3.0,-2.95,.09],[2.25,-2.75,.075],[5.35,-2.3,.095],[4.25,-2.02,.09],[6.35,-2.35,.085],[3.2,-.38,.1],[1.72,-.72,.09],[5.75,-.55,.1],[6.5,-1.0,.085],[4.75,-.2,.1],[2.35,-.3,.09]].forEach(([x,y,r],i)=>{cel(EL(x,y,r*1.55,r*1.5),'#5a4038',{sd:0,lw:.75});win(x,y,r,r,1)});
    // the way up: steps from the first huts to the castle gate
    steps([1.5,.1,1.55,-.7,1.95,-1.55],3);steps([2.95,-1.72,3.25,-2.35,3.75,-2.85],5);steps([4.95,-3.02,5.35,-3.05,5.7,-3.22],6);steps([3.5,-3.12,3.0,-3.5,3.05,-3.9],8);steps([3.42,-4.05,4.05,-4.75,4.7,-5.12],9);steps([6.75,-3.35,7.25,-3.85,7.75,-4.35,8.35,-4.52],11);steps([6.0,-5.2,6.6,-5.05,7.2,-4.75,7.75,-4.45],14);
    W.ladder(4.28,-2.02+.9,-3.02+1.92,.13,3,.02);
    g.save();g.clip(PL([...sampleSO(HD,1),11.6,-1.4,7.2,-1.4]));g.translate(CR[0]-.05,CR[1]+.12);g.rotate(CR[2]);fl(SP([-1.42,-.4,-.7,-.5,.7,-.5,1.42,-.4,1.36,.06,.7,.24,0,.3,-.7,.24,-1.36,.06],.8),rgba('#2a1418',.45));g.restore();
    tf(CR[0],CR[1],1,crown,CR[2]);
    // washing hung up between two huts, and on his longest whisker
    W.wash(3.2,-4.52,4.72,-5.42,.2,[['s',.25,.42],['h',.5,.4],['s',.72,.4]],.1);cord(PL([6.3,-6.05,6.34,-7.02],1),.035,'#6a4c34');W.wash(6.34,-6.98,7.72,-6.0,.22,[['h',.2,.44],['s',.4,.42],['p',.58,.42],['s',.8,.4]],.14);
    // (his whiskers are drawn live, they tremble as he breathes out: gView in v3/src/7_gallery.js)
    // somebody lives here: small people in nightcaps, one with a candle
    [[3.22,-3.98,.2,1,1],[5.36,-5.18,.19,-1,0],[7.52,-4.13,.18,1,1],[7.28,-3.9,.17,1,0],[7.05,-3.66,.18,1,0],[4.18,-3.02,.18,-1,1],[2.42,-1.72,.19,1,0],[4.06,-1.1,.18,-1,1],[9.85,-.32,.19,-1,1],[7.52,-.52,.18,1,0]].forEach(([x,y,h,d,c],i)=>{g.save();g.translate(x,y);g.scale(d,1);cel(SP([-h*.3,.01,-h*.33,-h*.4,-h*.2,-h*.72,h*.12,-h*.76,h*.42,-h*.55,h*.3,-h*.42,h*.3,.01]),['#7d6256','#6b564c','#8a7060'][i%3],{sd:.02,lw:.6});cel(SP([-h*.28,-h*.62,-h*.12,-h*.98,h*.02,-h*1.02,-h*.5,-h*.86,-h*.62,-h*.5,-h*.5,-h*.52,-h*.4,-h*.7,h*.2,-h*.72],.7),['#a8503f','#5b7d80','#c8a86a'][i%3],{sd:.01,lw:.6});if(c){const q=wh(h*.62,-h*.52);LM.push([q[0],q[1],.55])}g.restore()});
    lamp(2.4,-3.98,.3);lamp(3.55,-3.02,.32);lamp(5.35,-5.18,.3);lamp(6.8,-3.3,.32);lamp(3.38,-1.1,.32);lamp(1.72,-1.72,.3);lamp(4.86,-1.1,.3);
    string(3.15,-2.42-.15,3.72,-3.42,.12,3);string(6.72,-3.92,7.6,-4.7,.2,5);string(4.7,-1.55,5.6,-3.6,.35,6);
    stk(PL([11.5,-1.36,11.5,-1.08],1),.7);cel(RPB([11.42,-1.08,11.58,-1.08,11.56,-.88,11.44,-.88],.01,.01,3),'#4a3a30',{sd:0,lw:.65});cel(PL([11.38,-1.07,11.5,-1.17,11.62,-1.07]),'#5d4a3c',{sd:0,lw:.6});LM.push([11.5,-.98,1.1]);
    // doors and windows in the rock under his chin
    W.door(7.75,-.55,.32,.5,'#7a5a44',{});W.door(9.6,-.35,.32,.5,'#7a5a44',{});win(8.38,-.68,.095);win(8.88,-.6,.085);win(10.3,-.62,.095);win(9.1,-.02,.1);win(10.5,-.08,.09);lamp(8.05,-.35,.3);lamp(9.3,-.2,.28);
    W.deck(7.4,8.2,-.52,21,{br:[[7.6,-1],[8.0,1]]});W.deck(9.25,10.1,-.32,23,{br:[[9.4,-1],[9.9,1]]});steps([8.2,-.5,8.65,-.3,9.2,-.28],15)});
  W.kingLay=L;
  // one light: the fire under the kettle, low on the right. Everything else he has is dusk
  W.lit(L,'#6f5a66',[[12.9,OY-.2,8.4,'#ffb060',1.0],[11.9,OY-2.4,3.6,'#ffc27a',.7],[9.0,OY-5.3,2.2,'#ffcf90',.45],...V.map(([x,y,w])=>[x,y+OY,w*6.4,'#ffcf8c',.62]),...LM.map(([x,y,z])=>[x,y+OY,.42*z,'#ffcf8c',.5])]);
  W.rim(L,1,.35,.055,'#ffbd72',.8);W.rim(L,.8,-.55,.16,'#e8a468',.22);W.rim(L,.75,-.6,.035,'#ffd9a0',.55);W.rim(L,-1,-.4,.04,'#8fb48c',.4);
  // the far end of him goes off into the haze
  {const c=L.getContext('2d'),v=W.view;c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-atop';const q=c.createLinearGradient(0,0,v.W*.5,0);q.addColorStop(0,'rgba(74,104,84,.55)');q.addColorStop(1,'rgba(74,104,84,0)');c.fillStyle=q;c.fillRect(0,0,v.W,v.H);const r=c.createLinearGradient(0,v.H*.78,0,v.H);r.addColorStop(0,'rgba(226,158,84,0)');r.addColorStop(1,'rgba(226,158,84,.5)');c.fillStyle=r;c.fillRect(0,0,v.W,v.H);c.restore()}
  W.put(L)});
W.pic('view_lit',{...B,u:75},()=>on(()=>{V.forEach(([x,y,w,h,k,a])=>{W.glow(x,y,Math.max(w,.07)*6,'#ffa94a',.42);g.save();g.translate(x,y);g.rotate(a);const p=pane(0,0,w,h,k);fl(p,W.lg(0,-h,0,h,[[0,'!#f6b04e'],[.55,'!#ffe39a'],[1,'!#f8bc62']]));stk(p,.8);if(!k&&w>.075){stk(PL([.004,-h,-.004,h],1),.75,'#5a3a26');stk(PL([-w,0,w,-.004],1),.75,'#5a3a26')}g.restore()});
  LM.forEach(([x,y,s])=>{W.glow(x,y,.36*s,'#ffb04e',.55);fl(EL(x,y,.036*s+.006,.046*s+.006),'!#fff0bc')})}));
W.pic('view_far',{w:19,h:H,u:60},()=>{g.translate(1.2,0);const on=fn=>{g.save();g.translate(0,OY);fn();g.restore()},LY=fn=>W.layer(()=>{g.translate(1.2,OY);fn()});// x -1.2..17.8
  g.save();g.translate(-1.2,0);W.all(W.lg(0,0,0,H,[[0,'#152c30'],[.22,'#244a44'],[.45,'#4d7455'],[.62,'#93934f'],[.78,'#d29a48'],[.92,'#f4b25a'],[1,'#ffcb80']]));g.restore();
  W.glow(12.7,OY-1.2,7.2,'#ffce80',.85,.85);W.glow(12.6,OY-1.0,3.6,'#fff0c4',.75,.9);W.glow(9.6,OY-5.0,4.2,'#e6cf8a',.4);
  const row=(P,c,a,E,er,ea,s,fn)=>{const L=LY(()=>{P.forEach((p,i)=>W.pil(p,s+i*3));if(fn)fn()});W.put(W.tint(L,c,a));on(()=>E.forEach(([x,y],i)=>W.eye(x,y,er*(.8+.4*((i*7)%4)/3),'!#ffeeb8',ea)))};
  const air=[[0,'#17323a'],[.3,'#29504e'],[.5,'#4c7056'],[.66,'#86854e'],[.82,'#c4964a'],[1,'#e8ae5c']];
  // columns that have grown together, far off
  row([[4.3,1,4.45,-2,4.2,-4.4,4.5,-6.6,4.3,-8.6,3.9,-11,5.9,-11,5.4,-8.8,5.35,-6.4,5.6,-4.2,5.4,-2,5.7,1],[10.6,1,10.75,-3,10.5,-5.4,10.8,-7.4,10.5,-9.4,10.1,-11.4,12.0,-11.4,11.5,-9.0,11.5,-7.0,11.7,-5,11.5,-3,11.8,1]],air,.96,[[4.8,-7.2],[5.0,-8.2],[4.75,-9.1],[11.1,-6.4],[11.2,-7.8],[10.95,-8.6],[11.15,-5.2]],.045,.1,61);
  W.mist(OY-4.5,4,'#d8c080',.16,14,7);
  // the walls, full of lights, with paths and small bridges between them
  row([[-1.4,1,-1.4,-9.8,.4,-9.3,1.3,-8.7,1.55,-7.9,2.35,-7.6,2.2,-6.6,1.7,-5.9,2.0,-5.2,2.9,-4.9,2.75,-3.9,2.3,-3.3,2.6,-2.5,3.4,-2.1,3.3,-.9,3.6,1],[13.0,1,13.35,-1.2,13.0,-2.2,12.9,-3.0,13.6,-3.6,13.45,-4.7,13.1,-5.4,13.7,-6.2,13.55,-7.3,14.2,-8.1,14.3,-9.0,16,-9.4,18,-9.0,18,1]],[[0,'#152e36'],[.3,'#22444a'],[.5,'#3c5e50'],[.68,'#6f6f48'],[.84,'#a87f46'],[1,'#cf9650']],.92,
    [[.5,-2.2],[1.1,-3.0],[.75,-3.1],[.7,-4.1],[1.5,-4.3],[1.9,-4.4],[1.0,-5.6],[1.35,-5.7],[1.6,-7.1],[1.9,-7.0],[.8,-7.2],[.7,-8.1],[1.05,-8.2],[1.9,-3.0],[1.7,-2.0],[2.6,-1.6],[2.9,-1.2],[2.3,-4.35],[13.9,-3.0],[14.3,-4.2],[13.95,-4.3],[14.1,-5.4],[14.5,-5.5],[14.4,-6.8],[14.1,-6.9],[14.2,-2.0],[14.6,-2.1],[14.6,-7.9],[13.6,-2.7],[15.4,-2.6],[15.9,-3.6],[16.2,-3.7],[15.5,-4.9],[16.4,-5.6],[15.7,-6.6],[16.6,-7.4],[15.6,-8.1],[16.9,-4.4],[16.8,-2.3]],.052,.13,3,()=>{W.bridge(2.2,-6.55,4.55,-6.9,.3,4,{h:.24});W.deck(1.2,2.2,-7.65,3,{br:[[1.4,1]]});W.deck(1.7,2.75,-4.95,5,{br:[[1.9,1]]});W.ladder(1.75,-7.6,-6.0,.13,2,0);W.ladder(2.3,-4.9,-3.4,.13,4,0);W.deck(13.35,14.2,-3.55,7,{br:[[14.0,-1]]});W.deck(13.5,14.3,-6.15,8,{br:[[14.1,-1]]});W.ladder(13.75,-6.1,-4.7,.13,6,0);W.bridge(11.4,-7.2,13.6,-6.3,.35,9,{h:.24})});
  W.mist(OY-1.2,3,'#ffc870',.3,4,8);
  // the ceiling, with what hangs from it
  row([[-1.4,-13,-1.4,-10.6,.6,-10.3,1.6,-10.8,2.6,-10.4,3.1,-9.5,3.4,-8.6,3.75,-9.6,4.5,-10.6,6.2,-11.0,7.6,-11.2,8.2,-10.5,8.45,-9.6,8.75,-10.4,10.0,-11.2,11.6,-10.9,12.3,-10.0,12.6,-8.9,12.75,-8.2,13.05,-9.2,13.5,-10.2,14.6,-10.5,16,-10.0,18,-10.4,18,-13]],[[0,'#10222a'],[.25,'#1b373c'],[1,'#2f544c']],.92,[[3.3,-9.3],[3.45,-9.9],[8.5,-10.1],[12.72,-9.0],[12.6,-9.7],[12.85,-9.9]],.055,.16,41);
  {const L=LY(()=>{[[5.2,-10.8,5.35,-9.6,5.15,-8.7,5.3,-8.1],[6.4,-10.9,6.3,-10.0,6.45,-9.3],[10.4,-11,10.5,-9.7,10.3,-8.8,10.42,-8.0,10.3,-7.6],[11.2,-10.7,11.1,-9.9,11.22,-9.4],[1.6,-10.3,1.7,-9.2,1.55,-8.5]].forEach((p,i)=>W.root(p,.16+.05*(i%2),'#5a4a40'))});W.put(W.tint(L,'#1a3638',.84))}});
// the kettle under his nose, as big as a house, on three stones; beside it the scaffold for whoever stirs. The fire, the steam and the cook are drawn live
W.pic('view_pot',{w:4.4,h:4.6,u:75},()=>{const T=fn=>()=>{g.translate(-11.6,3.8);fn()};
  const L=W.layer(T(()=>{const c='#565056';
    // the scaffold: two posts, boards, a ladder
    [[14.55,.8,14.62,-1.5],[15.35,.8,15.28,-1.5]].forEach(q=>plank(...q,.085,'#7d5a3e',{sd:.02,lw:.8}));plank(14.58,-.1,15.3,-.75,.05,'#74523a',{sd:.015,lw:.7});W.deck(14.35,15.45,-1.36,4,{br:[]});W.ladder(15.0,-1.36,.8,.2,6,0);
    [[12.55,.42,.3],[13.4,.5,.34],[14.2,.42,.29]].forEach(([x,y,z],i)=>{const q=SP([x-z,y+z*.7,x-z*1.05,y-.0,x-z*.5,y-z*.6,x+z*.4,y-z*.64,x+z,y-.05,x+z*.95,y+z*.7]);q._bb=[x-z*1.1,y-z*.7,x+z*1.1,y+z*.8];cel(q,['#7a6a62','#6d5f5a','#83726a'][i],{sd:.08,lw:.95})});
    [12.62,14.12].forEach((x,i)=>cel(RPB([x-.08,-.35,x+.1,-.35,x+(i?.16:.02),.28,x-(i?.02:.16),.28],.02,.01,i),c,{sd:.03,lw:.95}));
    const b=SP([12.4,-1.45,12.24,-.85,12.42,-.32,12.9,.02,13.38,.1,13.86,.02,14.34,-.32,14.52,-.85,14.36,-1.45]);b._bb=[12.2,-1.5,14.55,.12];cel(b,c,{sd:.28,sc:'#37323a',lw:1.15});
    g.save();g.clip(b);stk(SO([12.2,-1.02,12.8,-.88,13.4,-.85,14.0,-.88,14.6,-1.02]),.7,'#37323a');fl(SP([12.62,-1.2,12.75,-1.25,12.7,-.7,12.86,-.3,12.72,-.36,12.56,-.72]),rgba('#a7a0a0',.55));g.restore();
    {const q=RPB([13.55,-.72,14.0,-.7,13.98,-.34,13.56,-.36],.03,.02,5);cel(q,'#6d5f5a',{sd:.03,lw:.85});[[13.62,-.66],[13.93,-.65],[13.92,-.41],[13.63,-.42]].forEach(([x,y])=>fl(CIR(x,y,.022),'#3b2f2e'))}
    // the rim, the soup in it and what swims there
    const rim=EL(13.38,-1.46,1.06,.2);cel(rim,'#6a636a',{sd:.05,lw:1.1});const so=EL(13.38,-1.47,.9,.135);cel(so,'#c88a48',{sd:0,lw:.85});g.save();g.clip(so);fl(EL(13.3,-1.41,.7,.07),'#dca458');g.restore();ink(so,.85);
    // two turnips swim in it, the leaves still on
    [[13.0,-1.47,.15,-.35],[13.74,-1.44,.17,.3]].forEach(([x,y,z,a])=>{g.save();g.beginPath();g.rect(x-1,y-2,2,2.035);g.clip();g.translate(x,y);g.rotate(a);[[-.09,-.36,-.16],[.0,-.42,.0],[.1,-.35,.17]].forEach(([u,v,w])=>{const p=SP([-.012,-z*.8,u-.05,v*.75,u+w*.2,v,u+.05,v*.72,.014,-z*.8],.7);cel(p,'#7d8f4e',{sd:.02,lw:.65})});const t=EL(0,-z*.2,z,z*.92);cel(t,'#efe2d0',{sd:.03,lw:.85});g.save();g.clip(t);fl(EL(0,-z*.85,z*1.05,z*.62),'#a8648c');g.restore();ink(t,.85);g.restore()});
    [12.36,14.4].forEach((x,i)=>{const e=new Path2D();e.arc(x+(i?.1:-.1),-1.12,.14,0,TAU);g.lineWidth=.05+OLW/K*2;g.strokeStyle=OUT;g.stroke(e);g.lineWidth=.05;g.strokeStyle='#8a8288';g.stroke(e)})}));
  W.lit(L,'#7a6468',[[13.38-11.6,4.0,2.2,'#ff9c4a',1.0],[13.4-11.6,2.1,1.5,'#ffc27a',.5]]);W.rim(L,0,1,.06,'#ff9f4e',.85);W.rim(L,-1,.2,.03,'#ffc07a',.4);W.put(L)});
W.pic('view_look',{...B,u:75},()=>{const im=W.img||{};['view_far','view_mid','view_lit'].forEach(n=>im[n]&&g.drawImage(im[n],0,0,15,H));on(()=>{const p=RPB([-1,0,16,-.02,16,1.2,-1,1.2],.05,.02,3);fl(p,'#2a1a16')})});
})();1
