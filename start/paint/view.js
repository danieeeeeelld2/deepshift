// What lies behind the heap of stones: a cave as big as a valley, and in it a hill with a hundred lit windows and a castle on top. The hill is somebody: the King of the moles, asleep, chin on his paw, the castle is his crown.
// A whole village lives on him and does all it can so that he stays asleep: under his nose they cook soup (that is where the turnips go).
// Pictures one behind the other, so that they move against each other as one walks: view_far the air and the walls of the cave, view_mid the sleeper and what is built on him, its windows dark, view_pot the kettle in front of his nose.
// One light rules all of it: the fire under the kettle. The windows and lanterns are lit by the game, each by itself (so they can go out): where they are is printed as W1LITS and W1EYES, and lits.py writes it down.
// All of them: x 0..15, y -12.4..0.8, the ground the miner stands on is y 0
(()=>{const W=window.W1,OY=12.4,H=13.2,LY=fn=>W.layer(()=>{g.translate(0,OY);fn()}),B={w:15,h:H},on=fn=>{g.save();g.translate(0,OY);fn();g.restore()};
// ---- fur. It grows in clumps: along an edge a few locks stand off side by side, then there is a calm stretch.
// at: a place along a sampled curve, with the way it runs
const along=P=>{const S=sampleSO(P,1),n=S.length/2,D=[0];for(let i=1;i<n;i++)D.push(D[i-1]+Math.hypot(S[i*2]-S[i*2-2],S[i*2+1]-S[i*2-1]));const T=D[n-1];return{T,at:d=>{d=clamp(d,0,T);let i=1;while(i<n-1&&D[i]<d)i++;const q=(d-D[i-1])/((D[i]-D[i-1])||1),l=Math.hypot(S[i*2]-S[i*2-2],S[i*2+1]-S[i*2-1])||1;return[lerp(S[i*2-2],S[i*2],q),lerp(S[i*2-1],S[i*2+1],q),(S[i*2]-S[i*2-2])/l,(S[i*2+1]-S[i*2-1])/l]}}};
// a curve with locks along it. o.z(x,y): how big they are there (0 none), o.dir: 1 they lie the way the curve runs, -1 against it, o.side: 1 left of the way it runs, o.p: how often, o.gap: how long the calm stretches are
const locks=(P,seed,o)=>{o=o||{};const{T,at}=along(P),R=mulb(seed),dir=o.dir||1,sd=o.side||1,out=[],add=(d,h)=>{const q=at(dir<0?T-d:d);out.push([q[0]+q[3]*h*sd,q[1]-q[2]*h*sd])};let d=0;
  while(d<T-.02){const q=at(dir<0?T-d:d),z=o.z?o.z(q[0],q[1]):1;if(z>0&&R()<(o.p===undefined?.6:o.p)){const m=2+Math.floor(R()*3);for(let k=0;k<m&&d<T-.05;k++){const w=.19*z*(.65+R()*.75),h=.075*z*(.6+R()*.8)*(k===m-1?.75:1);[0,.3,.6,.85].forEach(u=>add(d+u*w,h*Math.pow(u,1.7)*.95));add(d+w*1.07,h);add(d+w*.93,h*.08);d+=w*.93}}
    const c=z>0?(.1+R()*.5)*(o.gap===undefined?1:o.gap):.09;for(let e=.04;e<c&&d+e<T;e+=.07)add(d+e,0);d+=c}
  add(T,0);if(dir<0)out.reverse();return out.flat()};
const POLY=a=>{const p=new Path2D();for(let i=0;i<a.length;i+=2)i?p.lineTo(a[i],a[i+1]):p.moveTo(a[i],a[i+1]);p.closePath();p._bb=bbOf(a);return p};
// a clump: n locks side by side, their roots lost in the coat, their tips laid over it. (x,y) the middle of its roots, a the way it lies, L how long
const clump=(x,y,a,L,n,c,o)=>{o=o||{};const R=mulb(((x*131+y*77)*13)|0),cw=(o.w||.3)*L,ca=Math.cos(a),sa=Math.sin(a),P=(u,v)=>[x+ca*u-sa*v,y+sa*u+ca*v],b=(o.b===undefined?.1:o.b)*L,p=new Path2D(),e=new Path2D();let v=-n*cw/2,u0=L*(.2+R()*.12);p.moveTo(...P(-L*.12,v+cw*.15));p.lineTo(...P(u0,v));e.moveTo(...P(u0,v));
  for(let i=0;i<n;i++){const m=Math.sin(Math.PI*(i+.6)/(n+.2)),l=L*(.6+.4*m)*(.86+.28*R()),v1=v+cw,t=v+cw*.62+b,u1=L*(.22+R()*.2);[p,e].forEach(q=>{q.quadraticCurveTo(...P(l*.62,v-cw*.1+b*.2),...P(l,t));q.quadraticCurveTo(...P(l*.6,v1+cw*.02+b*.3),...P(u1,v1))});v=v1}
  p.lineTo(...P(-L*.12,v-cw*.15));p.closePath();const q=g.createLinearGradient(...P(-L*.05,0),...P(L*.62,0));const A1=o.al===undefined?1:o.al;q.addColorStop(0,rgba(c,o.rev?A1:0));q.addColorStop(1,rgba(c,o.rev?0:A1));g.fillStyle=q;g.fill(p);if(o.e!==0)stk(e,o.e||.66,o.ec||sh(c,.12))};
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
const steps=(P,seed,w0)=>{const S=sampleSO(P,1),R=mulb(seed),n=S.length/2,D=[0];let L=0;for(let i=1;i<n;i++){L+=Math.hypot(S[i*2]-S[i*2-2],S[i*2+1]-S[i*2-1]);D.push(L)}const at=d=>{let i=1;while(i<n-1&&D[i]<d)i++;const q=(d-D[i-1])/((D[i]-D[i-1])||1);return[lerp(S[i*2-2],S[i*2],q),lerp(S[i*2-1],S[i*2+1],q),Math.abs(S[i*2+1]-S[i*2-1])/((D[i]-D[i-1])||1)]};
  const W0=w0||.1,Z=[];for(let d=0;d<=L;){const[x,y,m]=at(d);Z.push([x,y]);d+=Math.min(.13,.082/Math.max(.2,m))}
  // the furrow they lie in
  g.save();g.lineCap='round';g.lineJoin='round';g.strokeStyle=rgba('#1f161d',.62);g.lineWidth=W0*3.1;g.stroke(SO(P));g.restore();
  Z.sort((a,b)=>a[1]-b[1]).forEach(([x,y],k)=>{const w=W0*(.88+R()*.24),x0=x-w,x1=x+w;cel(RPB([x0+.012,y,x1-.012,y,x1-.014,y+.1,x0+.014,y+.1],.006,.008,k+seed+40),'#5b4434',{sd:0,lw:.5});cel(RPB([x0-.012,y-.022,x1+.012,y-.026,x1+.006,y+.03,x0-.006,y+.034],.008,.01,k+seed),mix('#b08c62','#957350',R()),{sd:.012,lw:.55})})};
// lit from the fire, down on the right: every tower is round, with its dark side to the left
const crown=()=>{const c='#d6a652',c2='#96682f',DK='#4c2c36',LT='#ffd694';// a band and five points: walls and towers with a ball on each
  const T=[[-1.02,-.5,.3,.86,-.14],[-.56,-.62,.34,1.16,-.06],[.0,-.66,.4,1.5,.0],[.57,-.6,.34,1.1,.07],[1.02,-.48,.3,.8,.15]];
  T.forEach(([x,y,w,h,l],i)=>{const p=PL([x-w*.72,y+.2,x-w*.62,y-h*.42,x-w*.3+l*.6,y-h*.68,x+l-.028,y-h,x+l+.03,y-h,x+w*.32+l*.6,y-h*.66,x+w*.62,y-h*.4,x+w*.72,y+.2]);p._bb=[x-w*.8,y-h,x+w*.8,y+.2];cel(p,mix(c,'#c08d44',i%2*.6),{sd:0});
    g.save();g.clip(p);{const d=[.62,.5,.44,.4,.34][i];fl(SP([x-w*1.1,y+.3,x-w*1.1,y-h*.4,x-w*.7+l*.6,y-h*.8,x+l-.1,y-h*1.05,x+l-.012,y-h*1.02,x-w*.04+l*.6,y-h*.68,x-w*.2+l*.2,y-h*.36,x-w*.14,y-h*.1,x-w*.2,y+.3],.7),rgba(DK,d));fl(SP([x-w*1.1,y+.3,x-w*1.1,y-h*.4,x-w*.7+l*.6,y-h*.8,x+l-.12,y-h,x+l-.03,y-h*.96,x-w*.24+l*.6,y-h*.64,x-w*.44+l*.1,y-h*.34,x-w*.42,y+.3],.7),rgba(DK,d*.6));
      fl(SP([x+w*.36,y+.3,x+w*.38,y-h*.3,x+w*.12+l*.62,y-h*.64,x+l+.012,y-h*.97,x+l+.12,y-h,x+w*.9,y-h*.4,x+w*.95,y+.3],.7),rgba(LT,[.3,.4,.5,.55,.62][i]))}stk(SO([x-w*.7,y-h*.34,x,y-h*.3,x+w*.7,y-h*.34]),.55,c2);g.restore();const r=i===2?.115:.09,bl=CIR(x+l,y-h-r*.75,r);cel(bl,'#e6b660',{sd:0,lw:.95});g.save();g.clip(bl);fl(CIR(x+l-r*1.05,y-h-r*1.2,r*1.15),rgba(DK,.42));fl(CIR(x+l+r*.42,y-h-r*.42,r*.3),rgba('#fff0c4',.75));g.restore();
    win(x+l*.25,y-h*.22,i===2?.085:.068,i===2?.13:.1);if(i!==2&&i%2)win(x+l*.5,y-h*.5,.045,.06)});
  // flags on the two highest
  [[.0,-.66-1.5-.2,.42,'#a8503f'],[-.62,-.62-1.16-.16,.3,'#4f7a72']].forEach(([x,y,l,k],i)=>{cord(PL([x,y+.12,x,y-.3],1),.02,'#6a4c34');cel(SP([x+.01,y-.29,x+l*.5,y-.24+.03*i,x+l,y-.17,x+l*.52,y-.12,x+.01,y-.1],.7),k,{sd:.02,lw:.75})});
  const b=SP([-1.36,-.52,-.7,-.7,.0,-.75,.7,-.7,1.36,-.52,1.33,-.1,.68,.06,.0,.11,-.68,.06,-1.33,-.1],.8);b._bb=[-1.38,-.76,1.38,.12];cel(b,c,{sd:0});
  g.save();g.clip(b);{const q=g.createLinearGradient(-1.38,0,1.38,0);[[0,.74],[.16,.56],[.38,.24],[.58,0]].forEach(([p,a])=>q.addColorStop(p,rgba(DK,a)));q.addColorStop(1,rgba(DK,0));g.fillStyle=q;g.fillRect(-1.5,-1,3,1.3)}
    {const q=g.createLinearGradient(-1.38,0,1.38,0);[[0,0],[.6,0],[.8,.42],[.93,.62],[1,.3]].forEach(([p,a])=>q.addColorStop(p,rgba(LT,a)));g.fillStyle=q;g.fillRect(-1.5,-1,3,1.3)}
    // the shadow of the battlements, and the thick lower rim that has the fire below it
    fl(SP([-1.4,-.6,-.7,-.72,0,-.78,.7,-.72,1.4,-.6,1.4,-.5,.7,-.58,0,-.63,-.7,-.58,-1.4,-.48],.8),rgba(DK,.3));
    {const q=g.createLinearGradient(-1.38,0,1.38,0);[[0,.02],[.4,.2],[.8,.5],[1,.6]].forEach(([p,a])=>q.addColorStop(p,rgba(LT,a)));fl(SP([-1.4,-.2,-.7,-.04,0,.0,.7,-.04,1.4,-.2,1.4,.3,0,.4,-1.4,.3],.8),q)}g.restore();ink(b);
  // battlements: the upper edge is worn into steps
  for(let i=-6;i<=6;i++){if(i===0)continue;const x=i*.2,y=-.735+.2*(x/1.36)**2;cel(RPB([x-.055,y+.05,x-.052,y-.085,x+.052,y-.085,x+.055,y+.05],.01,.01,i+20),mix(mix(c,'#d8a75c',.35),x<.1?DK:LT,x<.1?clamp((.3-x)*.36,0,.5):clamp((x-.3)*.4,0,.4)),{sd:0,lw:.7})}
  g.save();g.clip(b);stk(SO([-1.4,-.2,-.7,-.04,0,.0,.7,-.04,1.4,-.2]),.6,c2);g.restore();
  [-1.08,-.74,.74,1.08].forEach((x,i)=>win(x,-.37+.13*(x/1.36)**2,.062,.085));[-.44,.44].forEach(x=>cel(CIR(x,-.33,.115),x<0?'#a8503f':'#4f8a80',{sd:.035,lw:.9}));
  // the gate
  W.door(0,.075,.34,.52,'#6a4636',{});[-.25,.25].forEach(x=>{const q=wh(x,-.3);LM.push([q[0],q[1],.8])})};
// ---- the sleeper. ONE animal, one fur, one outline: from the haunch over the back and the nape (the crown sits there), brow, snout, round the mouth to chin, cheek and the fur that falls over his wrist
// The light is the fire under the kettle, low on the right (13.4, 0): what looks down and to the right glows, what looks up is dusk
const TOP=[1.0,1.2,1.04,-.2,1.2,-1.6,1.6,-3.0,2.32,-4.3,3.28,-5.36,4.4,-6.1,5.5,-6.4,6.5,-6.24,7.3,-5.8,7.95,-5.25,8.6,-4.82,9.35,-4.62,10.02,-4.26,10.36,-3.82,10.68,-3.45,10.98,-3.19,11.26,-3.05,11.46,-2.99],
 NOSE=[11.46,-2.99,11.56,-2.975,11.7,-2.99,11.88,-2.94,12.02,-2.79,12.06,-2.62,12.0,-2.45,11.87,-2.33,11.71,-2.285,11.57,-2.295,11.45,-2.26,11.3,-2.17,11.14,-2.06,11.02,-1.96],
 LIP=[11.02,-1.96,10.86,-1.925,10.62,-1.885,10.36,-1.825,10.16,-1.775,9.97,-1.75,9.84,-1.765,9.74,-1.8],// the mouth, shut: one line that sets back under the snout
 JAW=[11.02,-1.96,10.975,-1.93,10.955,-1.85,10.88,-1.74,10.72,-1.63,10.5,-1.535,10.24,-1.455],// the lower jaw of a mole is short: a round chin tucked beneath the snout, one flesh and one fur with the cheek (7_kitchen.js, KJW, knows this line too)
 CHEEK=[10.24,-1.455,10.02,-1.33,9.74,-1.22,9.42,-1.16],CUFF=[9.42,-1.16,9.34,-.98,9.2,-.74,9.02,-.5,8.86,-.28,8.7,0,8.55,.5,8.5,1.2];
// fur that falls over something: tufts of every length side by side, all of them lying the way a says
const fringe=(P,seed,a,L,w)=>{const{T,at}=along(P),R=mulb(seed),out=[];let d=0;while(d<T-.02){const b=Math.min(T,d+w*(.7+R()*.75)),p=at(d),q=at(b),aa=a+(R()-.5)*.34,l=L*(R()<.35?.45+R()*.25:.8+R()*.5),m=[(p[0]+q[0])/2+Math.cos(aa)*l,(p[1]+q[1])/2+Math.sin(aa)*l+.02],c0=[p[0]+Math.cos(aa)*l*.62-Math.sin(aa)*-.02,p[1]+Math.sin(aa)*l*.5-.035],c1=[q[0]+Math.cos(aa)*l*.42,q[1]+Math.sin(aa)*l*.42+.0];
  for(let i=0;i<=5;i++){const t=i/6,u=1-t;out.push([u*u*p[0]+2*u*t*c0[0]+t*t*m[0],u*u*p[1]+2*u*t*c0[1]+t*t*m[1]])}for(let i=0;i<=5;i++){const t=i/6,u=1-t;out.push([u*u*m[0]+2*u*t*c1[0]+t*t*q[0],u*u*m[1]+2*u*t*c1[1]+t*t*q[1]])}d=b}out.push([at(T)[0],at(T)[1]]);return out.flat()};
const zTop=(x,y)=>x<1.15?.6:x<2.6?.95:x<6.8?1.25:x<8?1.2:x<10.05?.8:x<10.45?.5:0;
const BODY=()=>POLY([...locks(TOP,5,{dir:-1,z:zTop,p:.4,gap:2.4}),...sampleSO(NOSE,1),...sampleSO(JAW,1),...sampleSO(CHEEK,1),...fringe(CUFF,23,.32,.3,.17),8.4,1.3,1,1.3]);
// which way the hair lies
const HAIR=[[11.3,-2.7,1.08],[10.3,-3.5,1.22],[9.6,-2.4,.98],[10.6,-2.1,.94],[9.0,-1.9,.84],[10.7,-1.6,.9],[9.3,-3.9,1.14],[8.3,-3.4,.94],[8.1,-2.4,.76],[8.3,-.8,.6],[7.5,-4.9,1.08],[5.5,-6.1,1],[3.1,-4.8,.8],[1.6,-2.5,.6],[6.6,-3.5,.74],[6.5,-1.5,.6],[4.2,-3.2,.72],[4,-1,.62],[2.2,-1,.56],[5.6,-4.8,.9]];
const lie=(x,y)=>{let a=0,b=0;HAIR.forEach(([u,v,q])=>{const w=1/((u-x)**2+(v-y)**2+.02)**1.6;a+=w*Math.cos(q*Math.PI);b+=w*Math.sin(q*Math.PI)});return Math.atan2(b,a)};
// light is laid on in flat tones, like gouache; where one tone goes over into the next, the edge is broken by clumps of hair. F: how much of the fire a place gets, D: how much of the dusk (.5 plain, less: shade, more: the pale air above him), N: the clumps
const paintBy=(bb,F,D,N,amp,pal)=>{const v=W.view,k=v.u*W.D,x0=Math.max(0,Math.floor(bb[0]*k)),y0=Math.max(0,Math.floor((bb[1]+OY)*k)),w=Math.min(v.W,Math.ceil(bb[2]*k))-x0,h=Math.min(v.H,Math.ceil((bb[3]+OY)*k))-y0,gd=c=>c&&c.getContext('2d').getImageData(x0,y0,w,h).data,f=gd(F),d=gd(D),n=gd(N),c=document.createElement('canvas');c.width=v.W;c.height=v.H;const x=c.getContext('2d'),I=x.createImageData(w,h),o=I.data,rgb=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),B0=pal.dusk.map(([t,s,q])=>[t,s,rgb(q)]),B1=pal.fire.map(([t,s,q])=>[t,s,rgb(q)]),st=(t,s,q)=>{const u=(q-t+s)/(2*s);return u<=0?0:u>=1?1:u*u*(3-2*u)};
  for(let i=0,m=w*h*4;i<m;i+=4){const j=n?(n[i]-128)/127*amp:0,a=(d?d[i]/255:.5)+j*.9,b=f[i]/255+j*(f[i]>10?1:f[i]/10);let r=B0[0][2][0],gg=B0[0][2][1],bl=B0[0][2][2];for(let q=1;q<B0.length;q++){const z=st(B0[q][0],B0[q][1],a),e=B0[q][2];if(z){r+=(e[0]-r)*z;gg+=(e[1]-gg)*z;bl+=(e[2]-bl)*z}}
    for(let q=0;q<B1.length;q++){const z=st(B1[q][0],B1[q][1],b),e=B1[q][2];if(!z)break;r+=(e[0]-r)*z;gg+=(e[1]-gg)*z;bl+=(e[2]-bl)*z}o[i]=r;o[i+1]=gg;o[i+2]=bl;o[i+3]=255}
  x.putImageData(I,x0,y0);return c};
const raw=c=>{g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(c,0,0);g.restore()};
// a band of light along the side of a shape that looks to (dx,dy), w wide and soft inwards; f: [x,y,r] where it comes from and how far it reaches. It is added to a field of light
const band=(p,dx,dy,w,a,f,op)=>{const k=W.view.u*W.D,m=LY(()=>fl(p,'!#ffffff')),t=LY(()=>fl(p,'!#ffffff')),x=t.getContext('2d'),l=Math.hypot(dx,dy);x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='destination-out';x.filter=`blur(${w*k*.4}px)`;x.drawImage(m,-dx/l*w*k,-dy/l*w*k);x.filter='none';if(f){x.globalCompositeOperation='destination-in';const q=x.createRadialGradient(f[0]*k,(f[1]+OY)*k,0,f[0]*k,(f[1]+OY)*k,f[2]*k);q.addColorStop(0,'!rgba(255,255,255,1)');q.addColorStop(.45,'!rgba(255,255,255,.8)');q.addColorStop(1,'!rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,t.width,t.height)}
  if(op==='dark'){x.globalCompositeOperation='source-in';x.fillStyle='!#000000';x.fillRect(0,0,t.width,t.height)}
  g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=a;g.globalCompositeOperation=op==='dark'?'source-over':op||'lighter';g.drawImage(t,0,0);g.restore()};
const soft=(p,c,a,b)=>{const t=LY(()=>fl(p,c));g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=a;g.filter=`blur(${b*W.view.u*W.D}px)`;g.drawImage(t,0,0);g.restore()};
const SLIT=[9.13,-2.93,9.27,-2.835,9.47,-2.785,9.68,-2.8,9.87,-2.9],
 BALLP=()=>SP([9.08,-2.99,9.17,-3.2,9.38,-3.34,9.63,-3.34,9.85,-3.2,9.94,-2.97,9.86,-2.78,9.66,-2.67,9.38,-2.67,9.16,-2.8],1),
 LIDP=()=>POLY(sampleSO([...SLIT,9.94,-3.0,9.85,-3.2,9.63,-3.34,9.38,-3.34,9.17,-3.2,9.08,-3.0,9.13,-2.93],1));
const inside=(p,fn)=>{g.save();g.clip(p);fn();g.restore()};
const bow=(a,w,c)=>{const S=sampleSO(a,1),n=S.length/2,A=[],Z=[];for(let i=0;i<n;i++){const j0=Math.max(0,i-1),j1=Math.min(n-1,i+1);let dx=S[j1*2]-S[j0*2],dy=S[j1*2+1]-S[j0*2+1];const l=Math.hypot(dx,dy)||1,h=w/2*Math.pow(Math.sin(Math.PI*clamp(i/(n-1),.03,.97)),.6);dx/=l;dy/=l;A.push(S[i*2]-dy*h,S[i*2+1]+dx*h);Z.unshift([S[i*2]+dy*h,S[i*2+1]-dx*h])}fl(POLY([...A,...Z.flat()]),c||OUT)};
W.pic('view_mid',{...B,u:75},()=>{V.length=LM.length=0;const CR=[8.72,-4.42,.16];
  // the masses the light falls on: skull with snout and cheek, lower jaw, the fur over the wrist
  const HEADP=POLY([...sampleSO([7.4,-4.6,8.6,-4.9,9.35,-4.62,9.95,-4.2,10.32,-3.78,10.66,-3.43,10.98,-3.18,11.26,-3.05,11.46,-2.99],1),...sampleSO(NOSE,1),...sampleSO(LIP.slice(0,12),1),...sampleSO([9.97,-1.735,9.98,-1.55,9.94,-1.36,9.7,-1.2,9.42,-1.14,8.7,-1.25,8.0,-1.75,7.55,-2.5,7.35,-3.5,7.4,-4.6],1)]),
    FACEP=POLY([...sampleSO([7.4,-4.6,8.6,-4.9,9.35,-4.62,9.95,-4.2,10.32,-3.78,10.66,-3.43,10.98,-3.18,11.26,-3.05,11.46,-2.99],1),...sampleSO(NOSE,1),...sampleSO(JAW,1),...sampleSO([10.24,-1.455,10.02,-1.33,9.74,-1.22,9.42,-1.14,8.7,-1.25,8.0,-1.75,7.55,-2.5,7.35,-3.5,7.4,-4.6],1)]),
    JAWP=POLY([...sampleSO(LIP,1),9.6,-1.3,10.02,-1.33,...sampleSO(JAW,1).reduce((a,v,i,A)=>(i%2||a.unshift(v,A[i+1]),a),[])]),
    CUFFP=POLY([...sampleSO(CUFF,1),6.2,1.2,6.4,-1,7.4,-2.4,9.35,-2.4]),BOD=BODY(),LID=LIDP(),BALL=BALLP(),
    PALM=SP([8.5,-1.25,9.4,-1.4,10.0,-1.42,10.44,-1.36,10.74,-1.16,10.84,-.9,10.76,-.68,10.5,-.55,9.9,-.47,9.1,-.46,8.5,-.6],.95);
  const FI=[13.4,0];
  const F=LY(()=>{g.fillStyle='!#000000';g.fillRect(0,-12.4,15,13.4);
    band(CUFFP,1,.15,1.0,.5,[11.4,-.4,4.6]);soft(SP([9.0,-1.35,9.5,-1.35,9.95,-1.1,9.9,-.6,9.4,.3,8.9,.6,8.7,0,9.0,-.6]),'!#5c5c5c',1,.13);fl(HEADP,'!#000000');
    // the fire lights the whole face from below, chin and cheek as one; the snout has its own bright edge along the mouth, which loses itself in the cheek
    band(FACEP,.45,.9,1.35,.44,[12.6,-1.2,5.0]);band(FACEP,.5,.86,.62,.3,[12.3,-1.4,3.9]);band(FACEP,.5,.86,.2,.34,[12.1,-1.3,3.0]);
    soft(SP([8.5,-1.45,9.0,-1.4,9.36,-1.3,9.42,-1.02,9.1,-.8,8.5,-.8]),'!#000000',.5,.12);// where the cheek goes over into the fur at his wrist it is dusk again
    {const t=LY(()=>{g.fillStyle='!#000000';g.fillRect(8,-5,5,5);band(HEADP,.45,.9,1.35,.44,[12.6,-1.2,5.0]);band(HEADP,.5,.86,.62,.46,[12.3,-1.4,3.9]);band(HEADP,.5,.86,.2,.3,[12.2,-1.6,3.2])}),x=t.getContext('2d'),k=W.view.u*W.D,m=LY(()=>fl(POLY([...sampleSO(LIP,1),9.2,-2.1,8.6,-5,13,-5,13,-2]),'!#ffffff'));x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='destination-in';x.drawImage(m,0,0);const q=x.createLinearGradient(9.75*k,0,10.5*k,0);q.addColorStop(0,'!rgba(255,255,255,0)');q.addColorStop(1,'!rgba(255,255,255,1)');x.fillStyle=q;x.fillRect(0,0,t.width,t.height);g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='lighten';g.drawImage(t,0,0);g.restore()}
    // the ball of the eye under its lids
    {const t=LY(()=>{g.fillStyle='!#000000';g.fillRect(8,-4,3,2);band(BALL,.6,.8,.42,.2,[11.7,-1.3,4.2]);band(LID,.3,.95,.1,.2,[11.4,-1.7,3.5])}),x=t.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='destination-in';const m=LY(()=>soft(BALL,'!#ffffff',1,.035));x.drawImage(m,0,0);raw(t)}
    // what stands off over an edge is lit like the edge
    {const c=document.createElement('canvas'),k=W.view.u*W.D;c.width=W.view.W;c.height=W.view.H;c.getContext('2d').drawImage(g.canvas,0,0);g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='lighten';[[.05,.06],[-.03,.08]].forEach(([a,b])=>g.drawImage(c,a*k,b*k));g.restore()}
    // the lower lip lies in the shade of the upper one: deepest at the corner of his mouth, and it runs out softly on the chin
    inside(JAWP,()=>soft(POLY([...sampleSO(LIP,1),9.86,-1.7,10.0,-1.66,10.36,-1.72,10.62,-1.785,10.86,-1.85,11.02,-1.9]),'!#000000',.6,.05))});
  const D=LY(()=>{g.fillStyle='!#808080';g.fillRect(0,-12.4,15,13.4);
    band(BOD,-.25,-1,1.5,.34,[4.6,-7.2,7]);band(HEADP,.2,-1,.7,.16,[10,-4.5,3]);
    soft(SP([7.35,-4.5,7.12,-3.7,7.1,-2.6,7.5,-1.7,8.3,-1.05,8.9,-.95,8.2,-1.6,7.72,-2.5,7.5,-3.5,7.6,-4.4]),'!#000000',.33,.2);soft(BALL,'!#ffffff',.17,.05);
    soft(SP([.8,.0,3,-.35,5.4,-.5,6.6,-.9,7.6,-.7,8.2,.2,8,1.6,.6,1.6]),'!#000000',.4,.35);
    soft(SP([5.15,-3.9,6.2,-4.5,7.0,-4.1,7.1,-3.1,6.6,-2.5,5.6,-2.6]),'!#ffffff',.2,.4);// the shoulder
    soft(SP([5.0,-3.2,5.1,-1.8,5.7,-.7,6.4,-.2,5.4,.2,4.5,-1.0,4.5,-2.4]),'!#000000',.34,.25);
    soft(SP([1.5,-1.4,2.5,-2.3,3.6,-2.3,4.2,-1.4,3.4,-.9,2.2,-.8]),'!#ffffff',.2,.35);
    soft(SP([7.35,-4.5,8.2,-4.3,8.8,-4.2,9.5,-4.15,10.4,-4.2,10.3,-3.95,9.4,-3.92,8.6,-4.0,7.6,-4.2]),'!#000000',.3,.13)});// under the crown
  const N=LY(()=>{g.fillStyle='!#808080';g.fillRect(0,-12.4,15,13.4);const R=mulb(71);
    // clusters of clumps, calm places between them
    for(let i=0;i<250;i++){const X=1+R()*10.2,Y=-6.4+R()*7.2,ed=X<7.3&&(X-5.4)**2/19+(Y+.2)**2/36<.74,sh=(X-5.95)**2/.9+(Y+3.5)**2/2.6<1;if(ed&&!sh&&(i%7)||(X>7.9&&Y<-2.7)||!g.isPointInPath(BOD,...(()=>{const m=g.getTransform();return[m.a*X+m.e,m.d*Y+m.f]})()))continue;const s=X>10.5?.17:X>9.2?.27:X>8.2?.4:.55,m=3+Math.floor(R()*5),a0=lie(X,Y);
      for(let j=0;j<m;j++){const u=(j-(m-1)/2)*s*.42+(R()-.5)*s*.2,w=(R()-.5)*s*.9,x=X-Math.sin(a0)*u+Math.cos(a0)*w,y=Y+Math.cos(a0)*u+Math.sin(a0)*w;clump(x,y,lie(x,y)+(R()-.5)*.2,s*(.8+R()*.6),1+Math.floor(R()*2.4),(R()<.5||(x>9.3&&y<-1.1))?'#ffffff':'#000000',{al:.45+R()*.5,e:0,w:.26,b:(R()-.4)*.2})}}
    soft(BALL,'!#808080',1,.03);soft(SP([10.05,-3.4,10.9,-3.2,11.4,-2.9,11.3,-2.3,10.7,-2.1,10.2,-2.45]),'!#808080',.75,.12);soft(SP([10.9,-3.2,12.2,-3.2,12.2,-1.9,11.2,-1.9]),'!#808080',.9,.12)});
  const FUR={dusk:[[0,.1,'#291c24'],[.36,.026,'#3a2a32'],[.62,.026,'#4a383f'],[.8,.026,'#5b4a48']],fire:[[.12,.026,'#543334'],[.25,.026,'#7d4433'],[.42,.03,'#b4663a'],[.61,.034,'#e0964e'],[.82,.04,'#ffcf8a']]},
   SKIN={dusk:[[0,.1,'#3f272c'],[.36,.03,'#5c3836']],fire:[[.14,.025,'#7a4839'],[.34,.025,'#a3614a'],[.6,.03,'#cf8b60']]};
  const coat=paintBy([.8,-6.8,12.3,1.2],F,D,N,.2,FUR);
  const ROCK=LY(()=>{W.pil([8.2,1.2,8.3,-.2,8.55,-.55,9.2,-.62,10.1,-.56,10.62,-.5,10.54,-.16,10.8,.22,10.66,1.2],17);
    W.door(9.42,.02,.22,.32,'#7a5a44',{});W.door(10.2,.02,.2,.29,'#7a5a44',{});win(9.76,-.2,.055,.07);win(9.98,-.24,.045,.055);win(10.46,-.16,.05,.06)});
  W.lit(ROCK,'#88746f',[[13.0,OY-.1,4.6,'#ff9e54',1]]);
  const L=LY(()=>{
    raw(ROCK);
    // his paw, flat on it: a broad digging hand, bare skin, five thick claws of horn over the edge of the rock
    inkSil(PALM,1.1);
    [[10.3,-1.28,-.13,.66,.2],[10.5,-1.09,.0,.84,.225],[10.56,-.88,.13,.88,.235],[10.46,-.68,.29,.8,.225],[10.2,-.54,.5,.62,.2]].forEach(([x,y,a,l,w],i)=>{const c=Math.cos(a),s=Math.sin(a),P=(u,v)=>[x+c*u-s*v,y+s*u+c*v],Q=(u,v)=>P(.27+u,v);
      w*=1.12;const p=SP([...Q(-.2,-w*.44),...Q(l*.2,-w*.6),...Q(l*.55,-w*.5),...Q(l*.86,-w*.1),...Q(l,w*.34),...Q(l*.88,w*.42),...Q(l*.55,w*.4),...Q(l*.2,w*.5),...Q(-.2,w*.46)],.9);cel(p,'#c4955a',{sd:0,lw:1.05});inside(p,()=>{fl(SP([...Q(-.3,.04*w),...Q(l*.35,-.02*w),...Q(l*.75,.1*w),...Q(l*1.1,.24*w),...Q(l*.9,w),...Q(-.3,w)],.9),'#f0c986')});ink(p,1.05);
      const t=SP([...P(-.3,-.13),...P(.02,-.145),...P(.24,-.12),...P(.32,0),...P(.25,.115),...P(.0,.14),...P(-.3,.13)],.95);cel(t,'#7a4839',{sd:0,lw:1});inside(t,()=>{fl(SP([...P(-.4,.05),...P(0,-.01),...P(.2,-.07),...P(.4,-.14),...P(.4,.3),...P(-.4,.3)],.9),'#ad694e');fl(SP([...P(-.1,.1),...P(.12,.04),...P(.27,-.03),...P(.45,-.05),...P(.4,.3),...P(-.1,.3)],.9),'#e8a873')});ink(t,1)});
    inside(PALM,()=>{fl(PALM,'#7a4839');fl(SP([8.2,-.2,8.9,-.62,9.5,-.86,10.1,-1.0,10.5,-1.16,10.8,-1.28,11.2,-1.0,10.9,-.2],.9),'#96583f');fl(SP([9.5,-.3,9.9,-.62,10.3,-.8,10.62,-1.0,11.0,-1.0,10.9,-.2],.9),'#b87350');fl(SP([8.2,-1.6,8.4,-.5,9.0,-.84,9.5,-1.06,10.0,-1.18,10.36,-1.27,10.5,-1.6],.9),'#54302f')});
    [[10.7,-1.16,10.46,-1.17,10.26,-1.21],[10.78,-.96,10.5,-.98,10.24,-1.04],[10.74,-.77,10.46,-.8,10.22,-.88],[10.54,-.6,10.26,-.65,10.06,-.74]].forEach(q=>bow(q,.032,'#4d2c2c'));
    // he himself
    inkSil(BOD,1.1);inside(BOD,()=>{raw(coat);
      // towards the tip of the snout the fur ends and the skin begins; it runs over into the nose
      const q=g.createRadialGradient(11.78,-2.66,.1,11.7,-2.66,1.0);q.addColorStop(0,'rgba(226,120,116,.72)');q.addColorStop(.36,'rgba(214,116,108,.6)');q.addColorStop(.6,'rgba(196,116,100,.3)');q.addColorStop(1,'rgba(190,110,96,0)');g.fillStyle=q;g.fillRect(10.6,-3.4,2,1.5);
      bow([11.53,-2.98,11.45,-2.85,11.43,-2.68,11.48,-2.5],.032,'#7d4346');bow([11.85,-2.76,11.92,-2.69,11.93,-2.58,11.87,-2.52],.075,'#46202a');bow([11.99,-2.72,12.02,-2.66,12.01,-2.58],.04,'#46202a');
      // the mouth, shut: the upper lip lies over the lower one
      bow(LIP,.052);
      // the eye, shut: a big ball under a heavy lid, and one strong line where the lids meet
      bow(SLIT,.07);});
    ink(BOD,1.1)});
  // the village that has grown on him. Its streets run round his body as the hair does, so that at night they tell its form
  const nap=(x,y,L,n,c)=>clump(x,y,lie(x,y),L,n,c||'#503c43',{e:.45,ec:'#2b1e26',w:.32,b:.05}),
    // fur in front of a foot or over a roof: whatever stands there has sunk into it
    tufts=(x0,x1,y,z,sd)=>{const R=mulb(sd);for(let x=x0;x<x1;x+=z*(.42+R()*.3)){const yy=y+(R()-.5)*.05;nap(x+z*.2,yy-z*.18,z*(.75+R()*.45),2+Math.floor(R()*2),R()<.5?'#503c43':'#47353c')}},
    // a burrow in the fur: a dark hollow, the window in it, a thatch of hair over it
    den=(x,y,w,k)=>{const h=k?w:w*1.25;fl(SP([x-w*1.7,y+h*1.5,x-w*1.9,y-h*.2,x-w*1.0,y-h*1.7,x+w*.9,y-h*1.8,x+w*1.9,y-h*.3,x+w*1.6,y+h*1.4],.9),'#261a21');win(x,y,w,k?w:0,k);const a=lie(x,y),z=w*3.3;[[1.3,-1.5],[.1,-1.75]].forEach(([u,v],i)=>clump(x+w*u,y+h*v,a+.12-(i*.2),z*(1-.15*i),2,i?'#554148':'#4c3a41',{e:.6,ec:'#271a21',w:.34,b:.12}))};
  const TOWN=LY(()=>{
    // one way, from the doors under his chin up behind the cheek to the houses at his shoulder and over the nape to the door of the castle
    steps([8.98,-.3,8.8,-.78,8.54,-1.24,8.24,-1.66,7.94,-2.08,7.68,-2.48,7.42,-2.84,7.24,-3.04],11,.085);steps([7.26,-3.12,7.44,-3.38,7.6,-3.64,7.8,-3.88,8.08,-4.07,8.4,-4.19,8.7,-4.27],12,.085);
    // and one round his back: from the umbrella past the teapot to the same houses, and from there up to the ridge
    steps([2.66,-1.6,3.0,-1.72,3.4,-2.02,3.74,-2.38,3.98,-2.56],7,.07);steps([5.14,-2.56,5.42,-2.68,5.7,-2.86,5.94,-3.04],5,.07);steps([6.28,-3.84,6.2,-4.14,6.04,-4.5,5.88,-4.86,5.74,-5.2],14,.065);
    // the houses at the shoulder stand on boards with struts, a second row above them
    W.deck(6.02,6.78,-3.76,22,{br:[[6.24,-1],[6.6,1]]});hut(6.28,-3.8,.36,.32,5,{t:'lean',c:'#8a7460',r:'#50645f',w:[[0,.52,.066]]});hut(6.6,-3.8,.3,.46,19,{c:'#a5805a',r:'#7c4336',w:[[0,.62,.06]],pipe:.0});
    W.deck(5.86,7.34,-3.0,21,{br:[[6.12,-1],[6.6,1],[7.08,1]]});W.ladder(6.88,-3.72,-3.04,.12,4,0);
    hut(6.12,-3.04,.42,.36,10,{t:'lean',c:'#9a7350',r:'#5f4a42',w:[[0,.52,.075]]});hut(6.56,-3.04,.46,.42,8,{c:'#86756a',r:'#7c4336',w:[[.2,.56,.07]],d:-.2,pipe:-.3});hut(7.12,-3.04,.34,.6,16,{c:'#a5805a',r:'#50645f',w:[[0,.68,.055],[0,.32,.06]]});
    // on the ridge
    hut(4.62,-5.24,.36,.6,12,{c:'#8f7257',r:'#50645f',w:[[0,.64,.06],[0,.28,.052]]});hut(5.06,-5.28,.52,.42,4,{c:'#a07a54',r:'#7c4336',w:[[-.2,.52,.075]],d:.22,pipe:-.25});if(W.hat)W.hat(5.5,-5.6,.46,.05);hut(5.5,-5.28,.36,.34,7,{t:'none',w:[[0,.5,.07]]});
    // the teapot and the umbrella
    W.deck(3.92,5.24,-2.54,24,{br:[[4.2,-1],[4.96,1]]});hut(4.26,-2.58,.5,.42,13,{c:'#9a7350',r:'#5f4a42',w:[[.18,.52,.075]],d:-.22,pipe:.1});if(W.teapot){W.teapot(4.88,-2.44,.68,'#b9886a');win(4.86,-2.64,.05,0,1)}
    W.deck(1.98,2.7,-1.56,25,{br:[[2.2,-1],[2.5,1]]});hut(2.34,-1.6,.42,.36,19,{t:'none',c:'#8f7257',w:[[0,.5,.072]]});if(W.umb)W.umb(2.36,-1.88,.56,'#a8604a',-.07);
    // a few burrows in the fur, near the houses; the rest of him lies in the dark
    [[6.3,-2.42,.074],[6.6,-2.3,.047,1],[7.42,-2.1,.055,1],[8.42,-2.56,.066],[8.68,-2.36,.044,1],[4.5,-4.62,.047,1],[4.84,-4.7,.07],[6.7,-5.06,.05,1],[3.42,-3.12,.068],[3.1,-2.94,.046,1],[4.5,-1.98,.052,1],[3.86,-4.3,.05,1],[2.5,-3.5,.062],[1.92,-2.62,.045,1]].forEach(a=>den(...a));
    lamp(8.74,-1.34,.3);lamp(8.1,-2.34,.3);lamp(7.44,-2.98,.32);lamp(7.66,-4.0,.3);lamp(3.24,-2.1,.28);lamp(5.52,-2.86,.28);lamp(6.18,-4.62,.27);
    string(6.8,-4.18,7.64,-4.42,.14,3);string(5.9,-2.94,7.3,-2.94,.2,5)});
  W.lit(TOWN,[[0,'#7f7a70'],[.55,'#806e6a'],[1,'#8a6c62']],[[13.2,OY-.3,6.4,'#ff9e54',.75]]);
  const sink=(P,sd,z)=>{const n=P.length;inside(POLY([...locks(P,sd,{dir:-1,z:()=>z||1.2,p:1,gap:.12}),P[n-2]-.05,P[n-1]+.22,P[0]+.1,P[1]+.24]),()=>raw(coat))};
  // somebody lives here: small people in nightcaps, some with a candle
  const FOLK=LY(()=>[[7.86,-3.93,.24,1,1],[7.52,-3.5,.21,1,0],[8.42,-1.42,.23,1,1],[5.7,-2.86,.22,1,1],[5.8,-5.12,.2,-1,1],[3.66,-2.3,.21,-1,1],[2.96,-1.71,.2,1,0],[9.66,.0,.2,-1,1]].forEach(([x,y,h,d,c],i)=>{g.save();g.translate(x,y);g.scale(d,1);const f=['#8d6f60','#7a6258','#957868'][i%3],q=['#b4553f','#64898a','#d0ab66'][i%3];
    cel(SP([-h*.36,.01,-h*.42,-h*.34,-h*.32,-h*.68,-h*.06,-h*.84,h*.2,-h*.76,h*.36,-h*.62,h*.58,-h*.54,h*.44,-h*.42,h*.4,-h*.2,h*.36,.01]),f,{sd:0,lw:.7});fl(EL(h*.57,-h*.54,h*.1,h*.09),'#e29384');fl(CIR(h*.2,-h*.6,h*.035),'#2b1d16');cel(SP([h*.16,-h*.74,-h*.02,-h*1.0,-h*.26,-h*1.12,-h*.52,-h*1.0,-h*.66,-h*.74,-h*.54,-h*.78,-h*.4,-h*.86,-h*.32,-h*.62,-h*.06,-h*.72],.7),q,{sd:0,lw:.7});fl(CIR(-h*.66,-h*.7,h*.08),'#e8dcc0');if(c){const e=wh(h*.62,-h*.3);LM.push([e[0],e[1],.55])}g.restore()}));
  W.lit(FOLK,'#a08c84',[[13.2,OY-.3,6.4,'#ff9e54',.8]]);
  const FRONT=LY(()=>{sink([4.36,-5.2,4.8,-5.24,5.3,-5.24,5.74,-5.18],7,1.2);
    // the fur closes over the ends of the steps
    {const R=mulb(77);[[8.98,-.3,8.8,-.78,8.54,-1.24,8.24,-1.66,7.94,-2.08,7.68,-2.48,7.42,-2.84,7.24,-3.04],[7.26,-3.12,7.44,-3.38,7.6,-3.64,7.8,-3.88,8.08,-4.07,8.4,-4.19],[2.66,-1.6,3.0,-1.72,3.4,-2.02,3.74,-2.38],[6.28,-3.84,6.2,-4.14,6.04,-4.5,5.88,-4.86]].forEach((P,j)=>{const{T,at}=along(P);for(let d=.1;d<T-.12;d+=.17+R()*.16){const q=at(d),sd=R()<.5?-1:1,w=.135,x=q[0]+q[3]*w*sd*1.1+.03,y=q[1]-q[2]*w*sd*1.1+.05,a=lie(x,y)+(R()-.5)*.4;if(x<1.5||(j===0&&d<1.0))continue;clump(x-Math.cos(a)*.05,y-Math.sin(a)*.05,a,.2+R()*.14,1+Math.floor(R()*2),R()<.5?'#44323b':'#3b2a33',{e:.4,ec:'#271a21',w:.36,b:.08})}})}
    // thick fur at the nape and where the cheek leans against the shoulder: it falls over the ways
    [[7.98,-2.9,.46,3],[7.02,-4.62,.5,2],[5.3,-3.7,.6,3],[4.2,-3.5,.55,2],[6.9,-1.6,.55,3]].forEach(([x,y,l,n],i)=>nap(x,y,l,n,['#42313a','#382830'][i%2]));
    [[9.98,-3.3,.44,3,.86],[9.74,-3.46,.42,3,.8],[9.42,-3.46,.36,3,.74],[9.16,-3.3,.32,2,.68]].forEach(([x,y,l,n,a],i)=>clump(x,y,a*Math.PI,l,n,['#3c2c34','#40303a','#3a2a33','#3e2e37'][i],{e:.5,ec:'#291c25',w:.3,b:.12}))});
  {const c=L.getContext('2d');c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(TOWN,0,0);c.drawImage(FRONT,0,0);c.drawImage(FOLK,0,0);c.restore()}
  // washing between the castle and a post on his back
  const AIR=LY(()=>{cord(PL([6.1,-6.1,6.14,-7.0],1),.035,'#6a4c34');W.wash(6.14,-6.96,7.72,-6.0,.13,[['h',.2,.44],['s',.4,.42],['s',.56,.4],['s',.8,.4]],.14);
});W.lit(AIR,'#d8ccb4',[[13.2,OY-.3,7,'#ff9e54',.7]]);
  {const c=L.getContext('2d');c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='destination-over';c.drawImage(AIR,0,0);c.globalCompositeOperation='source-over';c.restore()}
  W.kingLay=L;
  {const Q=LY(()=>{stk(PL([11.62,-.72,11.6,-.4],1),.7);cel(RPB([11.52,-.4,11.68,-.4,11.66,-.2,11.54,-.2],.01,.01,3),'#4a3a30',{sd:0,lw:.65});cel(PL([11.48,-.39,11.6,-.49,11.72,-.39]),'#5d4a3c',{sd:0,lw:.6});LM.push([11.6,-.3,1.0])}),c=L.getContext('2d');c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(Q,0,0);c.restore()}
  W.rim(L,1,.9,.045,'#ffce86',.6);W.rim(L,.8,-.7,.035,'#ffe9b8',.5);W.rim(L,-.6,-.9,.045,'#a8d0b8',.55);
  {const c=L.getContext('2d'),v=W.view,k=v.u*W.D;c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-atop';let q=c.createLinearGradient(0,0,7*k,0);q.addColorStop(0,'rgba(30,46,52,.62)');q.addColorStop(.45,'rgba(30,42,50,.34)');q.addColorStop(1,'rgba(30,38,46,0)');c.fillStyle=q;c.fillRect(0,0,v.W,v.H);c.save();c.translate(3.6*k,(OY+.9)*k);c.scale(1,.52);q=c.createRadialGradient(0,0,0,0,0,5.6*k);q.addColorStop(0,'rgba(24,24,34,.6)');q.addColorStop(.6,'rgba(24,24,34,.36)');q.addColorStop(1,'rgba(24,24,34,0)');c.fillStyle=q;c.fillRect(-9*k,-9*k,18*k,18*k);c.restore();c.restore()}
  const C=LY(()=>tf(CR[0],CR[1],1,crown,CR[2]));W.lit(C,[[0,'#b6b492'],[.42,'#b89f78'],[.62,'#b4875e'],[1,'#b4875e']],[[13.4,OY,8.8,'#ffae58',1.05]]);{const c=C.getContext('2d'),k=W.view.u*W.D;c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-atop';const q=c.createLinearGradient(7.5*k,(OY-6.4)*k,10.0*k,(OY-4.2)*k);q.addColorStop(0,'rgba(46,34,52,.62)');q.addColorStop(.5,'rgba(54,34,44,.26)');q.addColorStop(1,'rgba(60,36,40,0)');c.fillStyle=q;c.fillRect(0,0,W.view.W,W.view.H);c.restore()}W.rim(C,.8,.7,.04,'#ffe0a8',.75);
  // the crown has sunk into his fur: locks, long and short, lie over its rim. They are cut out of the gold, so what one sees there is his very coat; round them their outline and a little shadow on the gold
  // [x along the rim, how wide, how high, how far its tip leans back]; none before the door
  {const RIM=[[7.42,-4.73],[8.04,-4.47],[8.7,-4.31],[9.38,-4.25],[10.05,-4.31]],ry=x=>{let k=1;while(k<4&&RIM[k][0]<x)k++;const a=RIM[k-1],b=RIM[k],q=(x-a[0])/(b[0]-a[0]);return lerp(a[1],b[1],q)+.03*Math.sin(Math.PI*clamp(q,0,1))},T=[],U=new Path2D(),HAIR=[],cut=(A,B,op)=>{const c=A.getContext('2d');c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation=op;c.drawImage(B,0,0);c.restore()};
    [[[7.34,.4,.24,.14],[7.54,.3,.1,.1],[7.68,.38,.27,.2],[7.9,.3,.12,.13],[8.03,.34,.19,.17],[8.2,.24,.08,.1],[8.31,.18,.04,.06]],[[9.02,.18,.05,.05],[9.14,.28,.15,.13],[9.34,.3,.08,.1],[9.47,.4,.24,.2],[9.72,.26,.09,.1],[9.86,.36,.17,.15]]].forEach(L=>L.forEach(([x,w,h,l],k)=>{
      const a=x-w/2,b=x+w/2,ya=ry(a)+.05,yb=ry(b)+.05,yt=ry(x)-h,p=new Path2D();p.moveTo(a,ya+.3);p.lineTo(a,ya);p.bezierCurveTo(a-.01,ya-h*.45,x-l*.95,yt+h*.42,x-l,yt);p.bezierCurveTo(x-l*.1,yt+h*.12,b-.02,yb-h*.55,b,yb);p.lineTo(b,yb+.3);p.closePath();T.push(p);U.addPath(p);if(k%2)HAIR.push([x+w*.12,ry(x)+.02,x-l*.12,ry(x)-h*.34,x-l*.62,ry(x)-h*.72])}));
    const M=LY(()=>inside(BOD,()=>T.forEach(p=>fl(p,'#000000')))),E=LY(()=>inside(BOD,()=>{g.save();g.translate(.035,-.05);fl(U,rgba('#3a1c26',.36));g.restore();g.lineJoin='round';g.strokeStyle=OUT;g.lineWidth=2*.84*OLW/K;T.forEach(p=>g.stroke(p))}));
    cut(E,C,'destination-in');cut(E,M,'destination-out');cut(C,M,'destination-out');W.put(L);W.put(C);W.put(E);W.put(LY(()=>inside(BOD,()=>HAIR.forEach(q=>stk(SO(q),.55,'#2c1e27')))))}
  console.log('W1LITS '+JSON.stringify({w:V.map(a=>a.map((v,i)=>v===undefined?0:+(+v).toFixed(3))),l:LM.map(a=>a.map(v=>+v.toFixed(3)))}));
});
W.pic('view_far',{w:19,h:H,u:60},()=>{g.translate(1.2,0);const on=fn=>{g.save();g.translate(0,OY);fn();g.restore()},LY=fn=>W.layer(()=>{g.translate(1.2,OY);fn()});// x -1.2..17.8
  g.save();g.translate(-1.2,0);W.all(W.lg(0,0,0,H,[[0,'#122a38'],[.22,'#1f4850'],[.45,'#3d7068'],[.62,'#7f8c62'],[.78,'#cd9a52'],[.92,'#f4b25a'],[1,'#ffcb80']]));g.restore();
  W.glow(12.7,OY-1.2,7.2,'#ffce80',.85,.85);W.glow(12.6,OY-1.0,3.6,'#fff0c4',.75,.9);W.glow(9.6,OY-5.0,4.2,'#e6cf8a',.4);
  const EY=[],row=(P,c,a,E,er,ea,s,fn)=>{const L=LY(()=>{P.forEach((p,i)=>W.pil(p,s+i*3));if(fn)fn()});W.put(W.tint(L,c,a));E.forEach(([x,y],i)=>EY.push([x,y,er*(.8+.4*((i*7)%4)/3),ea]))};
  const air=[[0,'#153040'],[.3,'#254e58'],[.5,'#3e6c66'],[.66,'#74805c'],[.82,'#bd9450'],[1,'#e8ae5c']];
  // columns that have grown together, far off
  row([[4.3,1,4.45,-2,4.2,-4.4,4.5,-6.6,4.3,-8.6,3.9,-11,5.9,-11,5.4,-8.8,5.35,-6.4,5.6,-4.2,5.4,-2,5.7,1]],air,.96,[[4.8,-7.2],[5.0,-8.2],[4.75,-9.1]],.045,.1,61);
  W.mist(OY-4.5,4,'#d8c080',.16,14,7);
  // the walls, full of lights, with paths and small bridges between them
  row([[-1.4,1,-1.4,-9.8,.4,-9.3,1.3,-8.7,1.55,-7.9,2.35,-7.6,2.2,-6.6,1.7,-5.9,2.0,-5.2,2.9,-4.9,2.75,-3.9,2.3,-3.3,2.6,-2.5,3.4,-2.1,3.3,-.9,3.6,1],[13.0,1,13.35,-1.2,13.0,-2.2,12.9,-3.0,13.6,-3.6,13.45,-4.7,13.1,-5.4,13.7,-6.2,13.55,-7.3,14.2,-8.1,14.3,-9.0,16,-9.4,18,-9.0,18,1]],[[0,'#132c3a'],[.3,'#1f4250'],[.5,'#335a5c'],[.68,'#626c52'],[.84,'#a27e4a'],[1,'#cf9650']],.92,
    [[.5,-2.2],[1.1,-3.0],[.75,-3.1],[.7,-4.1],[1.5,-4.3],[1.9,-4.4],[1.0,-5.6],[1.35,-5.7],[1.6,-7.1],[1.9,-7.0],[.8,-7.2],[.7,-8.1],[1.05,-8.2],[1.9,-3.0],[1.7,-2.0],[2.6,-1.6],[2.9,-1.2],[2.3,-4.35],[13.9,-3.0],[14.3,-4.2],[13.95,-4.3],[14.1,-5.4],[14.5,-5.5],[14.4,-6.8],[14.1,-6.9],[14.2,-2.0],[14.6,-2.1],[14.6,-7.9],[13.6,-2.7],[15.4,-2.6],[15.9,-3.6],[16.2,-3.7],[15.5,-4.9],[16.4,-5.6],[15.7,-6.6],[16.6,-7.4],[15.6,-8.1],[16.9,-4.4],[16.8,-2.3]],.052,.13,3,()=>{W.bridge(2.2,-6.55,4.55,-6.9,.3,4,{h:.24});W.deck(1.2,2.2,-7.65,3,{br:[[1.4,1]]});W.deck(1.7,2.75,-4.95,5,{br:[[1.9,1]]});W.ladder(1.75,-7.6,-6.0,.13,2,0);W.ladder(2.3,-4.9,-3.4,.13,4,0);W.deck(13.35,14.2,-3.55,7,{br:[[14.0,-1]]});W.deck(13.5,14.3,-6.15,8,{br:[[14.1,-1]]});W.ladder(13.75,-6.1,-4.7,.13,6,0);W.bridge(11.4,-7.2,13.6,-6.3,.35,9,{h:.24})});
  W.mist(OY-1.2,3,'#ffc870',.3,4,8);
  // the ceiling, with what hangs from it
  row([[-1.4,-13,-1.4,-10.6,.6,-10.3,1.6,-10.8,2.6,-10.4,3.1,-9.5,3.4,-8.6,3.75,-9.6,4.5,-10.6,6.2,-11.0,7.6,-11.2,8.2,-10.5,8.45,-9.6,8.75,-10.4,10.0,-11.2,11.6,-10.9,12.3,-10.0,12.6,-8.9,12.75,-8.2,13.05,-9.2,13.5,-10.2,14.6,-10.5,16,-10.0,18,-10.4,18,-13]],[[0,'#10222a'],[.25,'#1b373c'],[1,'#2f544c']],.92,[[3.3,-9.3],[3.45,-9.9],[8.5,-10.1],[12.72,-9.0],[12.6,-9.7],[12.85,-9.9]],.055,.16,41);
  {const L=LY(()=>{[[5.2,-10.8,5.35,-9.6,5.15,-8.7,5.3,-8.1],[6.4,-10.9,6.3,-10.0,6.45,-9.3],[10.4,-11,10.5,-9.7,10.3,-8.8,10.42,-8.0,10.3,-7.6],[11.2,-10.7,11.1,-9.9,11.22,-9.4],[1.6,-10.3,1.7,-9.2,1.55,-8.5]].forEach((p,i)=>W.root(p,.16+.05*(i%2),'#5a4a40'))});W.put(W.tint(L,'#1a3638',.84))}
  // one light: the fire under the kettle. What is far from it goes off into dusk
  {const T=W.layer(()=>{g.fillStyle='!#4c6a80';g.fillRect(0,0,20,H);const q=(x,y,r,sy,S)=>{g.save();g.translate(x,y);g.scale(1,sy);const z=g.createRadialGradient(0,0,0,0,0,r);S.forEach(a=>z.addColorStop(...a));g.fillStyle=z;g.fillRect(-r,-r,2*r,2*r);g.restore()};
    q(1.2+13.0,OY-.9,9.6,.86,[[0,'!rgba(255,246,226,1)'],[.2,'!rgba(255,232,196,.92)'],[.45,'!rgba(226,190,150,.55)'],[.75,'!rgba(150,140,130,.18)'],[1,'!rgba(120,130,130,0)']])});W.put(T,{op:'multiply',a:0.9})}
  on(()=>{W.glow(13.2,-1.0,4.4,'#ffb45a',.55,.8);W.glow(13.2,-.6,2.0,'#fff0c0',.5,.8);if(W.withEyes)EY.forEach(a=>W.eye(a[0],a[1],a[2],'!#ffeeb8',a[3]))});
  // where the far windows are: the game lights them itself
  console.log('W1EYES '+JSON.stringify(EY.map(a=>a.map(v=>+v.toFixed(3)))))});
// the kettle under his nose, as big as a house, on three stones; beside it the scaffold for whoever stirs. The fire, the steam and the cook are drawn live
// (kit_p: the very same kettle when the soup has gone out through the roof: nothing in it but black iron)
for(const bare of[0,1])W.pic(bare?'kit_p':'view_pot',{w:4.4,h:4.6,u:75},()=>{const T=fn=>()=>{g.translate(-11.6,3.8);fn()};
  const L=W.layer(T(()=>{const c='#5a5058';
    // the scaffold: two posts, boards, a ladder
    [[14.55,.8,14.62,-1.5],[15.35,.8,15.28,-1.5]].forEach(q=>plank(...q,.085,'#7d5a3e',{sd:.02,lw:.8}));plank(14.58,-.1,15.3,-.75,.05,'#74523a',{sd:.015,lw:.7});W.deck(14.35,15.45,-1.36,4,{br:[]});W.ladder(15.0,-1.36,.8,.2,6,0);
    [[12.55,.42,.3],[13.4,.5,.34],[14.2,.42,.29]].forEach(([x,y,z],i)=>{const q=SP([x-z,y+z*.7,x-z*1.05,y-.0,x-z*.5,y-z*.6,x+z*.4,y-z*.64,x+z,y-.05,x+z*.95,y+z*.7]);q._bb=[x-z*1.1,y-z*.7,x+z*1.1,y+z*.8];cel(q,['#7a6a62','#6d5f5a','#83726a'][i],{sd:.08,lw:.95})});
    [[12.72,.33,13.52,.14,.085],[13.24,.12,14.1,.34,.09],[12.98,.37,13.86,.34,.08]].forEach(([x0,y0,x1,y1,w],i)=>{const a=Math.atan2(y1-y0,x1-x0),n=[-Math.sin(a)*w,Math.cos(a)*w],q=RPB([x0-n[0],y0-n[1],x1-n[0],y1-n[1],x1+n[0],y1+n[1],x0+n[0],y0+n[1]],.02,.012,i+4);q._bb=[x0-.1,Math.min(y0,y1)-.12,x1+.1,Math.max(y0,y1)+.12];cel(q,['#5d4438','#54403a','#664a3a'][i],{sd:.04,lw:.9});
      stk(PL([lerp(x0,x1,.24),lerp(y0,y1,.24)-.02,lerp(x0,x1,.5),lerp(y0,y1,.5)+.015],1),.6,'#3a2822');stk(PL([lerp(x0,x1,.6),lerp(y0,y1,.6)-.03,lerp(x0,x1,.8),lerp(y0,y1,.8)-.02],1),.6,'#3a2822');const e=i===1?[x1,y1]:[x0,y0];cel(EL(e[0],e[1],w*.55,w*.98),'#8a6a4e',{sd:.01,lw:.8})});
    [12.62,14.12].forEach((x,i)=>cel(RPB([x-.08,-.35,x+.1,-.35,x+(i?.16:.02),.28,x-(i?.02:.16),.28],.02,.01,i),c,{sd:.03,lw:.95}));
    const b=SP([12.4,-1.45,12.24,-.85,12.42,-.32,12.9,.02,13.38,.1,13.86,.02,14.34,-.32,14.52,-.85,14.36,-1.45]);b._bb=[12.2,-1.5,14.55,.12];cel(b,c,{sd:.28,sc:'#37323a',lw:1.15});
    g.save();g.clip(b);stk(SO([12.2,-1.02,12.8,-.88,13.4,-.85,14.0,-.88,14.6,-1.02]),.7,'#37323a');fl(SP([12.62,-1.2,12.75,-1.25,12.7,-.7,12.86,-.3,12.72,-.36,12.56,-.72]),rgba('#a7a0a0',.55));g.restore();
    {const q=RPB([13.55,-.72,14.0,-.7,13.98,-.34,13.56,-.36],.03,.02,5);cel(q,'#6d5f5a',{sd:.03,lw:.85});[[13.62,-.66],[13.93,-.65],[13.92,-.41],[13.63,-.42]].forEach(([x,y])=>fl(CIR(x,y,.022),'#3b2f2e'))}
    // the rim, the soup in it and what swims there
    const rim=EL(13.38,-1.46,1.06,.2);cel(rim,'#6a636a',{sd:.05,lw:1.1});const so=EL(13.38,-1.47,.9,.135);if(bare){fl(so,'#2b2329');g.save();g.clip(so);fl(EL(13.38,-1.29,.96,.2),'#3b3036');/* what has burnt on */for(const[x,y,w,h,c]of[[12.86,-1.42,.2,.05,'#1b1417'],[13.3,-1.38,.34,.045,'#1f1719'],[13.86,-1.43,.22,.05,'#1b1417']])fl(EL(x,y,w,h),c);g.restore();ink(so,.85)}else{cel(so,'#c88a48',{sd:0,lw:.85});g.save();g.clip(so);fl(EL(13.3,-1.41,.7,.07),'#dca458');g.restore();ink(so,.85)}
    // two turnips swim in it, the leaves still on
    if(!bare)[[13.0,-1.47,.15,-.35],[13.74,-1.44,.17,.3]].forEach(([x,y,z,a])=>{g.save();g.beginPath();g.rect(x-1,y-2,2,2.035);g.clip();g.translate(x,y);g.rotate(a);[[-.09,-.36,-.16],[.0,-.42,.0],[.1,-.35,.17]].forEach(([u,v,w])=>{const p=SP([-.012,-z*.8,u-.05,v*.75,u+w*.2,v,u+.05,v*.72,.014,-z*.8],.7);cel(p,'#7d8f4e',{sd:.02,lw:.65})});const t=EL(0,-z*.2,z,z*.92);cel(t,'#efe2d0',{sd:.03,lw:.85});g.save();g.clip(t);fl(EL(0,-z*.85,z*1.05,z*.62),'#a8648c');g.restore();ink(t,.85);g.restore()});
    [12.36,14.4].forEach((x,i)=>{const e=new Path2D();e.arc(x+(i?.1:-.1),-1.12,.14,0,TAU);g.lineWidth=.05+OLW/K*2;g.strokeStyle=OUT;g.stroke(e);g.lineWidth=.05;g.strokeStyle='#8a8288';g.stroke(e)})}));
  W.lit(L,'#6a5a66',[[13.38-11.6,4.25,1.9,'#ff8f3c',1.25],[13.38-11.6,3.7,3.0,'#c8683a',.5],[13.4-11.6,2.1,1.4,'#ffc27a',.55]]);W.rim(L,0,1,.06,'#ff9f4e',.85);W.rim(L,-1,.2,.03,'#ffc07a',.4);W.put(L)});
W.pic('view_look',{...B,u:75},()=>{const im=W.img||{};['view_far','view_mid'].forEach(n=>im[n]&&g.drawImage(im[n],0,0,15,H));on(()=>{const p=RPB([-1,0,16,-.02,16,1.2,-1,1.2],.05,.02,3);fl(p,'#2a1a16')})});
})();1
