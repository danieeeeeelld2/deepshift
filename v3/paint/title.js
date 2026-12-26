// The title of the game, buried. He falls past nine old things that somebody has lost, one under the other; the I is the post. The S is a worm and the T the pickaxe he takes along: these two, and the post, are painted by the game itself (v3/src/6_title.js).
// title_t, title_w, title_n1, title_n2: the shaft without them (upright, wide, and from close by; it goes on below the last one, into the light), title_l: the nine things in fields of their own, five and four, lit as they hang there. x 0 is the middle of the shaft, y 0 its top; v3/src/6_title.js knows the places (TIY)
(()=>{const W=window.W1,WD='#a8794c',PALE='#c39a68',IRON='#6f7884';
const board=(p,c,o)=>{cel(p,c,Object.assign({sd:.05,lw:1},o))};
const grain=(L,c)=>L.forEach(a=>stk(SO(a),.5,c));
const rust=(x,y,s,seed,run)=>{const Q=mulb(seed),P=[],n=9;for(let i=0;i<n;i++){const a=i/n*TAU,z=s*(.55+Q()*.75);P.push(x+Math.cos(a)*z,y+Math.sin(a)*z*1.25)}g.save();g.globalAlpha=.8;fl(SP(P,.75),'#8a5236');if(run)fl(SP([x-s*.3,y,x+s*.35,y,x+s*.12,y+run*.7,x+s*.02,y+run,x-s*.14,y+run*.6],.8),'#8a5236');g.globalAlpha=.7;for(let i=0;i<4;i++){const a=Q()*TAU,z=s*(1.3+Q()*.7);fl(EL(x+Math.cos(a)*z,y+Math.sin(a)*z*1.2,s*(.1+Q()*.12),s*(.08+Q()*.1),Q()*3),'#8a5236')}g.restore()};
const nail=(x,y,r)=>cel(CIR(x,y,r||.032),'#5c6068',{sd:.01,lw:.65});
const LET=W.LET={
 // half of a cart wheel, still on its board
 D:()=>{const R0=.8,R1=.585,a0=-1.47,a1=1.47,p=new Path2D();p.arc(-.42,0,R0,a0,a1);p.arc(-.42,0,R1,a1,a0,true);p.closePath();p._bb=[-.4,-.82,.42,.82];
   [[-.62,.1],[.05,.095],[.74,.09]].forEach(([a,w],i)=>{const e=i===2?.36:.6;plank(-.36+.1*Math.cos(a),.12*Math.sin(a),-.42+e*Math.cos(a),e*Math.sin(a),w,'#8f6440',{sd:.025,lw:.9})});
   board(p,WD,{sd:.06});g.save();g.clip(p);[-.95,-.3,.42,1.08].forEach(a=>stk(PL([-.42+R1*Math.cos(a),R1*Math.sin(a),-.42+R0*Math.cos(a+.03),R0*Math.sin(a+.03)],1),.6,'#6c4a2e'));g.restore();ink(p,1);
   const b=RPB([-.62,-.86,-.36,-.84,-.37,.85,-.63,.83],.03,.012,3);board(b,PALE);g.save();g.clip(b);grain([[-.56,-.7,-.55,-.2,-.57,.3],[-.45,-.5,-.46,.1,-.44,.7]],'#96713f');g.restore();
   cel(SP([-.4,-.16,-.24,-.13,-.2,.0,-.24,.13,-.4,.16],.8),'#7c5636',{sd:.03,lw:.95});nail(-.5,-.62);nail(-.49,.63)},
 // a rake that has lost its handle
 E1:()=>{[-.6,.02,.62].forEach((y,i)=>{cel(SP([-.4,y-.1,.1,y-.105,.5+.05*(i!==1),y-.075,.6+.04*(i===0),y+.02,.48,y+.085,.05,y+.1,-.4,y+.1],.85),['#c7a06e','#b98f5c','#c39a68'][i],{sd:.045,lw:1});stk(SO([-.25,y+.01,.05,y+.0,.36,y+.02]),.5,'#96713f')});
   const b=RPB([-.62,-.84,-.34,-.83,-.35,.85,-.61,.86],.07,.02,5);board(b,'#9a6c42');g.save();g.clip(b);grain([[-.54,-.7,-.53,-.3,-.55,.2],[-.43,.0,-.42,.4,-.44,.76]],'#6c4a2e');g.restore();cel(CIR(-.485,-.28,.07),'#4a3222',{sd:0,lw:.8})},
 // a milking stool on its side
 E2:()=>{[[-.56,-.7],[.0,.03],[.58,.72]].forEach(([y,z],i)=>{const p=RPB([-.42,y-.1,.6-.06*(i===1),z-.075,.61-.06*(i===1),z+.075,-.42,y+.1],.03,.01,i+2);board(p,['#ad8050','#a07446','#b0834f'][i],{sd:.045});stk(SO([-.2,y+.01,.2,(y+z)/2+.01,.44,z]),.5,'#7c5636')});
   const b=SP([-.44,-.86,-.36,-.7,-.34,0,-.36,.7,-.44,.87,-.58,.84,-.66,.5,-.67,0,-.66,-.5,-.58,-.83],.9);board(b,'#c0935e',{sd:.06});g.save();g.clip(b);grain([[-.58,-.66,-.6,0,-.57,.6],[-.47,-.55,-.46,0,-.48,.66]],'#8f683c');g.restore();
   // its first owner has cut a heart into it
   fl(SP([-.52,.0,-.56,-.07,-.53,-.11,-.505,-.075,-.48,-.11,-.45,-.07,-.49,.0,-.505,.03],.9),'#6c4a2e')},
 // an axe
 P:()=>{const h=RPB([-.5,-.86,-.26,-.85,-.27,.1,-.23,.5,-.29,.87,-.53,.86,-.49,.45,-.51,.0],.05,.01,4);board(h,'#b98a56');g.save();g.clip(h);grain([[-.42,-.3,-.41,.1,-.38,.55],[-.33,.0,-.32,.4,-.35,.75]],'#8a6238');g.restore();
   const b=SP([-.62,-.72,-.28,-.7,.1,-.8,.42,-.82,.6,-.5,.63,-.2,.5,.12,.34,.2,.12,-.02,-.24,-.12,-.62,-.12],.72);cel(b,IRON,{sd:.08,lw:1.05});g.save();g.clip(b);fl(SP([.4,-.9,.5,-.5,.52,-.2,.36,.3,.8,.3,.8,-.9],.8),'#b9c0c6');stk(SO([.41,-.8,.5,-.5,.51,-.2,.36,.16]),.6,'#8d959e');stk(SO([-.1,-.62,.12,-.68]),.5,'#9aa2ab');rust(-.06,-.24,.055,5);rust(.44,-.02,.05,9,.1);g.restore();ink(b,1.05);
   // it once hung on a nail: a hole right through the iron
   {const h=EL(.2,-.44,.125,.115,.2);g.save();g.globalCompositeOperation='destination-out';g.fillStyle='#000';g.fill(h);g.restore();ink(h,1);g.save();g.clip(h);stk(SO([.08,-.4,.12,-.52,.24,-.555]),1.1,'#4a525c');g.restore()}cel(RPB([-.47,-.94,-.3,-.94,-.31,-.84,-.46,-.84],.015,.01,2),'#8a6238',{sd:0,lw:.8})},
 // what is left of a ladder
 H:()=>{const b=(x,s,c,q)=>{const p=RPB([x-.13,-.84+.05*s,x-.02,-.9+.04*s,x+.05,-.8,x+.13,-.87,x+.12,.84,x+.02,.9,x-.05,.82,x-.13,.87],.02,.01,s+2);board(p,c);g.save();g.clip(p);grain(q,'#7c5636');g.restore()};
   {const r=RPB([-.5,-.12,.52,-.1,.52,.09,-.5,.08],.05,.01,7);board(r,'#c39a68');stk(SO([-.25,-.02,.1,-.01,.3,.0]),.5,'#96713f')}
   b(-.45,1,'#a8794c',[[-.48,-.6,-.46,-.1,-.49,.5]]);b(.46,2,'#9a6c42',[[.44,-.5,.47,.0,.45,.6]]);[[-.45,-.01],[.46,.0]].forEach(([x,y])=>nail(x,y,.04))},
 // the post
 I:()=>{const p=RPB([-.17,-.84,.17,-.84,.18,.62,.02,.98,-.03,.98,-.18,.62],.03,.012,9);board(p,'#b07a48',{sd:.07,lw:1.05});g.save();g.clip(p);grain([[-.1,-.6,-.09,-.1,-.11,.4],[.07,-.4,.08,.1,.06,.55],[-.02,.1,-.01,.5,.0,.85]],'#7c5230');fl(PL([-.3,.6,.3,.6,.3,1.1,-.3,1.1]),rgba('#5a3a28',.45));g.restore();cel(EL(.03,-.22,.055,.075),'#8a5a34',{sd:.01,lw:.75});cel(EL(-.05,.33,.045,.06),'#8a5a34',{sd:.01,lw:.75});
   cel(SP([-.2,-.8,-.27,-.9,-.22,-1.0,-.08,-.96,.02,-1.03,.13,-.97,.24,-1.0,.27,-.89,.2,-.8,.1,-.83,.0,-.78,-.1,-.83],.85),'#e0bd86',{sd:.03,lw:1})},
 // a steam pipe
 F:()=>{const c='#8b8f93',q=(x0,y0,x1,y1,w)=>plank(x0,y0,x1,y1,w,c,{sd:w*.28,lw:1});q(-.36,.86,-.36,-.62,.25);
   {const e=SP([-.485,-.5,-.48,-.74,-.34,-.85,-.1,-.86,-.1,-.6,-.2,-.6,-.235,-.5],.6);cel(e,c,{sd:.06,lw:1})}q(-.12,-.73,.5,-.73,.25);q(-.24,.02,.2,.02,.22);
   const fg=(x,y,w,h,s)=>cel(RPB([x-w,y-h,x+w,y-h,x+w,y+h,x-w,y+h],.025,.01,s),'#7a7e84',{sd:.03,lw:.95});fg(-.36,.86,.2,.055,1);fg(-.36,-.42,.18,.05,2);fg(.5,-.73,.055,.19,3);fg(-.12,-.73,.05,.17,4);
   rust(-.41,.42,.07,3,.2);rust(-.3,.14,.035,8);rust(.12,-.66,.05,12);rust(.36,-.78,.028,21);
   // the tap still has its little wheel
   cel(SP([.18,-.13,.32,-.12,.36,.02,.32,.16,.18,.17],.7),'#7a7e84',{sd:.03,lw:.95});const w=new Path2D();w.ellipse(.47,.02,.07,.235,0,0,TAU);cordF(w,.06,'#a84a3e');cel(CIR(.47,.02,.045),'#a84a3e',{sd:.01,lw:.8})}};
const TX=i=>i%2?.04:-.03,KS=['D','E1','E2','P','S','H','I','F','T'],Y=i=>1.27+i*1.885,TH=21.6,CELL=2.3;W.TITLE={Y,TH,CELL};
// the shaft without the things in it. x0, x1: how far to the left and right one sees; ox, oy: where 0,0 lies in the picture. Every version shows the same earth, so that one can lie on the other
// how much a piece of wall looks down (1) or up (-1), the stretches of it that look one way, and the light on such a stretch: broad in its middle and gone at both ends (as in shaft.js). s: to which side the hole lies
const down=(P,i,s)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)];return s*(b[0]-a[0])/(Math.hypot(b[0]-a[0],b[1]-a[1])||1)},
  runs=(P,s,f)=>{const o=[];let r=null;for(let i=0;i<P.length;i++){if(f(down(P,i,s),P[i][1])){if(!r){r=[];if(i)r.push(P[i-1])}r.push(P[i])}else{if(r&&r.length>1)o.push(r);r=null}}if(r&&r.length>1)o.push(r);return o},
  lens=(r,s,w)=>{const q=sampleSO(r.flat(),1),n=q.length/2,A=[],B=[];for(let i=0;i<n;i++){const t=i/(n-1),k=w*Math.sin(Math.PI*Math.pow(t,.8))**.8;A.push(q[i*2]-s*.01,q[i*2+1]);B.unshift(q[i*2+1]);B.unshift(q[i*2]+s*k)}const p=PL(A.concat(B),1);p.closePath();return p};
const flint=(x,y,r,seed,c)=>{const Q=mulb(seed),n=6+(Q()*3|0),P=[],st=1+Q()*.95,a0=Q()*3,cs=Math.cos(a0),sn=Math.sin(a0);for(let i=0;i<n;i++){const a=(i+Q()*.5)/n*TAU,z=r*(.84+Q()*.24),X=Math.cos(a)*z*st,Y=Math.sin(a)*z/Math.sqrt(st);P.push(x+X*cs-Y*sn,y+X*sn+Y*cs)}const p=SP(P,.38+Q()*.3);p._bb=[x-r*1.8,y-r*1.4,x+r*1.8,y+r*1.4];cel(p,c,{sd:r*.42,lw:.8,dx:-.5,dy:.8});g.save();g.clip(p);const i=Q()*n|0,j=(i+(n>>1))%n;if(r>.12)stk(PL([P[i*2],P[i*2+1],lerp(P[i*2],x,.7),lerp(P[i*2+1],y,.75),lerp(P[j*2],x,.55),lerp(P[j*2+1],y,.5)],1),.5,sh(c,.22));g.restore();ink(p,.8)};
// how much of the light down there reaches this depth
const lit=y=>clamp((y-15.4)/5.2,0,1),FAR=21.5,deep=(x0,x1,ox,oy)=>{const X=0,seed=14;
  g.fillStyle=W.lg(0,0,0,21.6,[[0,'#80503a'],[.08,'#704632'],[.24,'#5a392c'],[.45,'#452d27'],[.65,'#332525'],[.82,'#272120'],[1,'#2c2420']]);g.fillRect(x0-1,-2.6,x1-x0+2,25.6);
  [[-1.0,.7,'#6e4430',.3],[.9,.5,'#94603f',.3],[2.6,.42,'#45291f',.4],[4.0,.9,'#6a4433',.28],[6.3,.45,'#2e1e1b',.42],[8.4,1.1,'#553a30',.24],[10.7,.5,'#241918',.5],[13.2,1.2,'#453230',.24],[15.6,.5,'#191517',.5],[18.1,1.0,'#46342c',.26],[20.3,.4,'#1c1717',.42]].forEach(([d,t,c,a],i)=>{const w=earthWave(-FAR,FAR,1.5,d,31+i*17,.45,.14,.5),v=earthWave(-FAR,FAR,1.3,d+t,77+i*13,.45,.18,.5);fl(waveBand(w,v),rgba(c,a))});
  const R=mulb(seed);
  // the roots of the tree that stands behind him, and what lies in the earth beside the way: only just to be seen
  W.root([-3.2,-2,-3.05,-1.1,-3.46,-.2,-3.26,.7,-3.61,1.5,-3.31,2.4,-3.56,3.2],.24,'#7c5638');W.root([-3.31,.6,-2.81,1.1,-2.61,1.7,-2.16,2.1],.11,'#7c5638');W.root([3.0,-2,3.3,-1.2,3.34,-.3,3.14,.5,3.44,1.3,3.19,2.1],.16,'#7c5638');W.root([3.19,.5,2.74,.95,2.69,1.5],.08,'#7c5638');
  const ST=[[-3.0,4.05,.2],[-2.62,4.4,.07],[-2.78,4.62,.05],[3.02,5.5,.26],[-3.62,6.3,.3],[-3.05,6.72,.09],[-3.2,6.95,.06],[2.5,8.2,.08],[3.5,8.5,.17],[3.72,8.86,.07],[-2.5,9.0,.06],[-3.4,12.7,.24],[-2.92,13.05,.1],[-2.7,13.3,.05],[3.5,12.3,.1],[3.2,14.6,.3],[2.72,15.05,.08],[-2.6,15.7,.07],[-3.3,18.4,.22],[-2.95,18.8,.09],[2.9,18.6,.12],[3.45,20.4,.24],[-2.7,20.8,.1]];
  // further out on a wide screen: groups of them, and quiet stretches between
  if(x1>5){const Q=mulb(5);for(const s of[-1,1])for(let x=5.4;x<x1;x+=2.8+Q()*3){const y=1.4+Q()*18.6,r=.12+Q()*.22;ST.push([s*(x+Q()),y,r]);const n=Q()*3.4|0;for(let i=0;i<n;i++)ST.push([s*(x+.45+Q()*.7),y+(Q()-.3)*.8,r*(.22+Q()*.25)])}
    W.root([-9.0,-2,-9.2,-.5,-8.9,1.2,-9.4,2.6,-9.0,3.9],.2,'#7c5638');W.root([-9.0,1.2,-8.3,1.7,-8.1,2.5],.09,'#7c5638');W.root([10.3,-2,10.6,-.6,10.2,.9,10.7,2.2],.15,'#7c5638')}
  ST.forEach(([x,y,r],i)=>flint(x,y,r,200+i*7,['#a0917e','#8c7f72','#7f7268','#94846f'][(i*5)%4]));
  // what else has been lost: a horseshoe, a fork, a boot, a bottle, a teapot
  tf(2.95,3.1,.95,()=>{const o=[-.17,.4,-.3,.16,-.34,-.1,-.24,-.33,0,-.42,.24,-.33,.34,-.1,.3,.16,.17,.4],n=[.07,.35,.16,.12,.185,-.09,.13,-.21,0,-.26,-.13,-.21,-.185,-.09,-.16,.12,-.07,.35],p=PL([...sampleSO(o,1),...sampleSO(n,1)],1);p.closePath();p._bb=[-.36,-.44,.36,.42];cel(p,'#7d7f86',{sd:.05,lw:.95});[[-.22,.14,.2],[-.26,-.08,0],[-.17,-.26,-.8],[.17,-.26,.8],[.26,-.08,0],[.22,.14,-.2]].forEach(([x,y,a])=>fl(EL(x,y,.02,.034,a),'#33302f'));g.save();g.clip(p);rust(-.27,.02,.045,31,.09);rust(.13,-.33,.035,35);g.restore();ink(p,.95)},.75);
  tf(-2.75,8.0,1,()=>{cord(PL([0,.42,0,-.1],1),.055,'#8f9198');cord(SO([-.1,-.42,-.1,-.2,0,-.1,.1,-.2,.1,-.42]),.04,'#8f9198');cord(PL([0,-.1,0,-.42],1),.04,'#8f9198');cel(SP([-.035,.2,.035,.2,.06,.44,0,.5,-.06,.44],.8),'#8f9198',{sd:.02,lw:.9})},-.75);
  tf(2.89,6.75,.9,()=>dwBoot(0,0,'#6e4e36',0,2.5));
  tf(-2.86,11.1,.95,()=>{cel(SP([-.1,-.55,.1,-.55,.13,-.3,.24,-.12,.25,.4,.0,.45,-.25,.4,-.24,-.12,-.13,-.3],.8),'#6f8a76',{sd:.07,lw:.95});cel(RPB([-.09,-.66,.09,-.66,.08,-.5,-.08,-.5],.02,.01,2),'#a8794c',{sd:.02,lw:.8});stk(SO([-.14,-.02,-.15,.24]),.6,'#a9c0ac')},.7);
  tf(2.94,10.1,1,()=>W.teapot?W.teapot(0,.3,.75,'#8f7f74'):0,-.5);
  {const R=mulb(77);for(let i=0;i<1500;i++){const x=(R()*2-1)*20.5,y=R()*23.2-1.6,r=.012+R()*.024,a=R()*3,l=R()<.6;if(x>x0&&x<x1)fl(EL(x,y,r*1.5,r,a),l?'rgba(30,18,14,.36)':'rgba(190,140,100,.2)')}}
  // the way the post has torn open
  // on the left it runs close behind the things, on the right there is room to fall; where the pickaxe hangs it is so narrow that both its points hold
  const pin=y=>Math.exp(-(((y-Y(8)+.34)/.42)**2)),E=(d,s)=>{const q=mulb(s),a=[];for(let y=-2.5;y<=22.2;y+=.42){const w=d<0?.82+.09*Math.sin(y*1.7+s):1.12+.15*Math.sin(y*1.7+s),k=pin(y);a.push([X+d*(lerp(w+.12*(q()-.5),.73,k)+(y<.6?Math.min(.14,(.6-y)*.2):0)+Math.max(0,y-17)*.16),y+(q()-.5)*.12])}return a},A=E(-1,3),B=E(1,8).reverse(),tr=PL(A.concat(B).flat(),1);tr.closePath();tr._bb=[-1.46,-2.6,1.54,22.5];
  fl(tr,W.lg(0,0,0,21.6,[[0,'#4e3126'],[.16,'#3a2620'],[.5,'#241a1c'],[.73,'#20171a'],[.79,'!#33201a'],[.87,'!#6a3a20'],[.94,'!#b8682c'],[1,'!#f6b25a']]));g.save();g.clip(tr);
  // layers of the earth at the back, none like the next. Each sticks out a little: up here its upper edge has the light, down there its lower one
  {const Q=mulb(97),lay=(y,h,sl,dn,k,c0,c1)=>{const n=[],m=[];for(let x=-2.6;x<=2.61;x+=.16+Q()*.26){n.push(x,y+sl*x+(Q()-.5)*.13+.05*Math.sin(x*3+y));m.push(x,y+h+sl*x*.6+(Q()-.5)*.15+.06*Math.sin(x*2.3+y*2))}const q=[];for(let i=m.length-2;i>=0;i-=2)q.push(m[i],m[i+1]);const a=sampleSO(n,1),b=sampleSO(q,1),p=PL([...a,...b],1);p.closePath();g.save();g.globalAlpha=k;fl(p,W.lg(0,y-.1,0,y+h+.1,dn?[[0,'!'+c0],[.55,'!'+mix(c0,c1,.35)],[1,'!'+c1]]:[[0,'!'+c1],[.4,'!'+mix(c0,c1,.3)],[1,'!'+c0]]));g.restore()};
   let y=-1.7;while(y<11.5){const h=.3+Q()*.75,k=clamp(1-Math.max(0,y)/11.5,0,1);lay(y,h,(Q()-.5)*.16,0,.18+.42*k,mix('#241a1c','#4a2c22',k),mix('#33252a','#a5603a',k));y+=h+Q()*.5}
   y=16.3;while(y<21.7){const h=.26+Q()*.62,k=lit(y+h);lay(y,h,(Q()-.5)*.22,1,.4+.45*k,mix('#2a1917','#7a3e20',k),mix('#5c301f','#ffc672',k));y+=h+Q()*.12}
   // a few stones sit in them, and roots hang out
   [[-.5,17.7,.1],[.62,18.35,.15],[.3,18.62,.07],[-.36,19.5,.18],[-.02,19.72,.08],[.78,20.4,.13],[-.8,20.7,.1]].forEach(([x,y,r],i)=>{const k=lit(y),P=[],n=7;for(let j=0;j<n;j++){const a=j/n*TAU,z=r*(.75+Q()*.45);P.push(X+x+Math.cos(a)*z*1.3,y+Math.sin(a)*z)}const p=SP(P,.6);g.save();g.globalAlpha=.75;fl(p,'!'+mix('#33201b','#8a4c28',k));g.clip(p);g.translate(0,r*.75);fl(p,'!'+mix('#5a3022','#ffd188',k));g.restore()});
   [[-.62,16.9,.5],[.55,17.3,.42],[.1,18.9,.36]].forEach(([x,y,l],i)=>W.root([X+x,y,X+x+.05,y+l*.4,X+x-.04+i*.05,y+l*.75,X+x+.07,y+l],.05,mix('#4a2c22','#7a4426',lit(y))))}
  // the side of the hole one looks at: near the edge it is lighter, and what looks down down there is lit
  for(const[P,s]of[[A,1],[B.slice().reverse(),-1]]){const W_=mulb(s>0?71:73),o=P.map(([x,y],i)=>[x+s*(.05+.12*W_()),y+.1*(W_()-.5)]),b=SP([...P.flat(),...o.slice().reverse().flat()],.7);fl(b,W.lg(0,0,0,21.6,[[0,'#86543c'],[.2,'#523429'],[.55,'#33242a'],[.74,'!#2f2020'],[.86,'!#7a4326'],[1,'!#eda653']]));
    runs(P,s,(d,y)=>d>.3&&y>16).forEach(r=>{g.save();g.globalAlpha=.55*lit(r[0][1]);fl(lens(r,s,.13),'!#46201a');g.restore()});
    runs(P,-s,(d,y)=>d>.2&&y>15.8).forEach(r=>{const k=lit(r[0][1]);g.save();g.globalAlpha=.3+.55*k;fl(lens(r,s,.14),'!'+mix('#8a4a2a','#ffc36a',k));g.globalAlpha=.2+.7*k;fl(lens(r,s,.06),'!'+mix('#b06a3a','#ffeab0',k));g.restore()})}
  // a stone down there has its light from below, and its shade follows its own outline
  const lump=(x,y,r,s,n)=>{const Q=mulb(61+n*7),P=[],o=Q()*TAU,k=lit(y);for(let i=0;i<8;i++){const a=o+i/8*TAU,z=r*(.88+Q()*.22);P.push(x+Math.cos(a)*z*1.2,y+Math.sin(a)*z)}const p=SP(P),at=(dx,dy,z)=>{const m=[];for(let i=0;i<P.length;i+=2)m.push(x+(P[i]-x)*z+dx*r,y+(P[i+1]-y)*z+dy*r);return SP(m)};
    fl(p,'!'+mix('#33231f','#6e4430',k));g.save();g.clip(p);fl(at(s*.1,.22,1),'!'+mix('#3e2a24','#b57040',k));fl(at(s*.24,.52,.86),'!'+mix('#46302a','#eeb268',k));if(k>.25)fl(at(s*.4,.86,.7),'!'+mix('#7a4c34','#ffe6ae',k));g.restore();ink(p,.8)};
  // daylight from above (a layer of its own: it counts from the picture's corner)
  W.beam(ox-.05,oy-2.4,oy+6.6,1.0,1.8,.1,'#ff9a58',.5);W.beam(ox-.05,oy-2.4,oy+2.6,.7,1.15,.05,'#ffd8a0',.34);
  // what has caught them on their way down: roots out of the wall, each in its own way (they lie behind the things). The pipe comes out of the wall too, and the post stands on it
  const rt=(a,w)=>W.root(a.map((v,i)=>i%2?v:v+X),w,mix('#835c3c','#41302a',clamp(a[1]/15,0,1)));
  rt([-1.35,Y(0)+.6,-.8,Y(0)+.9,-.2,Y(0)+1.0,.3,Y(0)+.86,.5,Y(0)+.6],.14);rt([-.1,Y(0)+.99,.2,Y(0)+1.12,.42,Y(0)+1.14],.06);
  rt([-1.3,Y(1)-.66,-.8,Y(1)-.4,-.5,Y(1)-.27,-.2,Y(1)-.33],.11);rt([-1.3,Y(1)+.56,-.6,Y(1)+.92,-.12,Y(1)+.84],.09);
  rt([-1.35,Y(2)+.8,-.5,Y(2)+.95,.2,Y(2)+.93,.72,Y(2)+.98,1.6,Y(2)+.66],.13);
  rt([1.7,Y(3)-.5,.95,Y(3)-.16,.66,Y(3)+.16,.3,Y(3)+.3,.02,Y(3)+.22],.12);rt([-1.3,Y(3)+.46,-.7,Y(3)+.84,-.2,Y(3)+1.0,.12,Y(3)+.86],.1);
  rt([-1.35,Y(5)+.5,-.7,Y(5)+.9,-.2,Y(5)+.97,.3,Y(5)+.91,.78,Y(5)+.98,1.6,Y(5)+.6],.14);rt([.34,Y(5)+.93,.5,Y(5)+1.12,.44,Y(5)+1.3],.055);
  // the worm's front door
  cel(EL(X-.88,Y(4)+.56,.2,.14),'#1a1211',{sd:0,lw:.9});
  plank(X-1.6,Y(7)+.36,X-.4,Y(7)+.36,.21,'#5b5c60',{sd:.06,lw:1});plank(X-.86,Y(7)+.36,X-.75,Y(7)+.36,.3,'#505156',{sd:.05,lw:.95});
  W.glow(X,22.3,3.6,'!#ffdc96',.6,.9);g.restore();ink(SO(A.flat()),1);ink(SO(B.flat()),1);
  {const q=mulb(23);[[-1,2.35,.13],[1,3.0,.2],[1,3.34,.08],[-1,5.6,.09],[1,6.1,.12],[-1,8.0,.17],[-1,8.3,.07],[1,9.7,.1],[1,11.2,.21],[-1,11.7,.1],[-1,13.6,.19],[1,14.3,.09],[-1,17.35,.12],[1,17.9,.17],[-1,18.75,.2],[-1,19.1,.08],[1,19.6,.1],[1,20.7,.21],[-1,20.9,.13]].forEach(([s,y,r],i)=>{const L=s<0?A:B;let x=0,b=9;for(const[X_,Y_]of L)if(Math.abs(Y_-y)<b){b=Math.abs(Y_-y);x=X_}x+=(q()-.5)*r*.5;if(y>15)lump(x,y,r,-s,i+3);else flint(x,y,r,400+i*11,mix('#8a6248','#4e3a38',clamp(y/14,0,1)))})}
  // only a breath of it outside the hole
  W.glow(X,22.6,4.6,'!#ff9c4c',.2,.95)};
const UP=1.6,MID=10;
W.pic('title_t',{w:14,h:TH+UP,u:48},()=>{g.translate(7,UP);deep(-7,7,7,UP)});
W.pic('title_w',{w:41,h:TH+UP,u:48},()=>{g.translate(20.5,UP);deep(-20.5,20.5,20.5,UP)});
// the shaft as one sees it from close by, in two pictures, thinning out at the sides
for(const[i,y0,y1]of[[1,-UP,MID],[2,MID,TH]])W.pic('title_n'+i,{w:4.4,h:y1-y0,u:100},()=>{g.save();g.translate(2.2,-y0);deep(-7,7,2.2,-y0);g.restore();g.globalCompositeOperation='destination-in';g.fillStyle=W.lg(0,0,4.4,0,[[0,'rgba(0,0,0,0)'],[.1,'#000'],[.9,'#000'],[1,'rgba(0,0,0,0)']]);g.fillRect(-.1,-.1,4.6,y1-y0+.2);g.globalCompositeOperation='source-over'});
// the nine things, each in a field of its own, with the light of the place where it hangs
W.pic('title_l',{w:CELL*5,h:CELL*2,u:100},()=>{KS.forEach((k,i)=>{if('SIT'.includes(k))return;const x=CELL*(i%5+.5),y0=CELL*(i/5|0),L=W.layer(()=>{g.translate(x,y0+CELL/2);LET[k]()}),y=Y(i),s=t=>(t-y+CELL/2+y0),a=clamp((y-.3)/17.3,0,1),am=['#cdbfae','#b3a294','#9a8980','#a08e7a','#a8967a'],n=a*4,j=Math.min(3,n|0),c=mix(am[j],am[j+1],n-j);
  W.lite(L,[[0,c],[1,c]],[[x-.6,s(.2),4.6,'#fff2d8',.55],[x,s(22),6.2,'#ffcf80',.9],[x,s(Y(6)),1.7,'#fff0cc',.35]].filter(l=>Math.abs(l[1]-y0-CELL/2)<l[2]+2));W.rim(L,.1,1,.035,'#ffcf80',.35*clamp(a*1.6-.2,0,1)+.05);W.put(L)})});
})();1
