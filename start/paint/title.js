// The title of the game, buried. He falls past old things that somebody has lost, one under the other. The S is a worm, the I is the miner himself, stiff as the post he has just been hitting, and the T the pickaxe he takes along: these three are painted by the game itself (start/src/6_title.js).
// title_t, title_w, title_n1, title_n2: the shaft without them (upright, wide, and from close by; it goes on below the last one, into the light), title_l: the things in fields of their own, five and four, lit as they hang there. x 0 is the middle of the shaft, y 0 its top; start/src/6_title.js knows the places (TIY)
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
 // a board with three pegs for coats, out of somebody's hall
 E1:()=>{[[-.6,.6],[.0,.55],[.6,.63]].forEach(([y,L],i)=>{const p=SP([-.42,y-.1,-.22,y-.075,.1,y-.052,L-.27,y-.05,L-.22,y-.115,L-.1,y-.145,L+.01,y-.085,L+.04,y,L+.01,y+.085,L-.1,y+.145,L-.22,y+.115,L-.27,y+.05,.1,y+.052,-.22,y+.075,-.42,y+.1],.72),c=['#c7a06e','#b98f5c','#c39a68'][i];cel(p,c,{sd:.045,lw:1});g.save();g.clip(p);
    // the ring where the lathe has cut in, and what years of coats have rubbed bright
    stk(SO([L-.27,y-.07,L-.24,y,L-.27,y+.07]),.7,'#8a6238');fl(SP([L-.16,y-.1,L-.06,y-.1,L-.03,y-.04,L-.11,y-.055],.8),rgba('#efd6a8',.55));stk(SO([-.2,y-.012,.0,y-.018,.16,y-.01]),.5,'#96713f');g.restore();ink(p,1)});
   const b=SP([-.64,-.66,-.62,-.8,-.55,-.86,-.48,-.94,-.41,-.86,-.34,-.8,-.32,-.66,-.33,.0,-.32,.66,-.34,.8,-.41,.86,-.48,.94,-.55,.86,-.62,.8,-.64,.66,-.63,.0],.7);board(b,'#8f6440');g.save();g.clip(b);grain([[-.55,-.52,-.54,-.35,-.56,-.12],[-.43,.12,-.42,.32,-.44,.46],[-.56,.2,-.555,.36,-.57,.5]],'#6c4a2e');g.restore();nail(-.48,-.76,.036);nail(-.475,.77,.036)},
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
const lit=y=>clamp((y-15.4)/5.2,0,1),FAR=31,GT=-4.3,
// whatever reaches up to the garden reaches as far as its path lies
upT=P=>P.map((v,i)=>i%2&&v<-1?-1+(v+1)*(GT+1)/-1.9:v),
// the edge of the path above, cut open: the garden lies on it (land_x, land_xt of land.js, laid under this picture by title.py), and where the hole is it rises a little
CUT=(()=>{const o=[],q=mulb(5);for(let x=-31;x<=31;x+=.17){const d=Math.abs(x);if(d<.27)continue;o.push(x,GT+.396-.19*ease(clamp((1.0-d)/.77,0,1))+(d<.4?0:(q()-.5)*.04))}return o})(),deep=(x0,x1,ox,oy)=>{const X=0,seed=14;
  g.fillStyle=W.lg(0,0,0,21.6,[[0,'#80503a'],[.08,'#704632'],[.24,'#5a392c'],[.45,'#452d27'],[.65,'#332525'],[.82,'#272120'],[1,'#2c2420']]);g.fillRect(x0-1,GT-.05,x1-x0+2,27.4);
  [[-3.7,.5,'#6e452f',.26],[-3.02,.34,'#96603c',.3],[-2.42,.44,'#a5673f',.34],[-1.75,.4,'#6a402c',.3],[-1.0,.7,'#6e4430',.3],[.9,.5,'#94603f',.3],[2.6,.42,'#45291f',.4],[4.0,.9,'#6a4433',.28],[6.3,.45,'#2e1e1b',.42],[8.4,1.1,'#553a30',.24],[10.7,.5,'#241918',.5],[13.2,1.2,'#453230',.24],[15.6,.5,'#191517',.5],[18.1,1.0,'#46342c',.26],[20.3,.4,'#1c1717',.42]].forEach(([d,t,c,a],i)=>{const w=earthWave(-FAR,FAR,1.5,d,31+i*17,.45,.14,.5),v=earthWave(-FAR,FAR,1.3,d+t,77+i*13,.45,.18,.5);fl(waveBand(w,v),rgba(c,a))});
  const R=mulb(seed);
  // the roots of the tree that stands behind him, and what lies in the earth beside the way: only just to be seen
  W.root(upT([-4.3,-2.8,-3.72,-2.45,-3.3,-1.85,-3.05,-1.1,-3.5,-.2,-3.24,.7,-3.6,1.5,-3.36,2.4,-3.6,3.3]),.24,'#7c5638');W.root([-3.3,.6,-2.76,1.1,-2.6,1.8,-2.2,2.2],.11,'#7c5638');W.root(upT([2.3,-2.8,2.5,-2,2.62,-1.0,2.42,-.1,2.7,.6]),.09,'#7c5638');
  // whoever pulls his turnips away from below has a way of their own for each of them: narrow burrows that wind down from the field, all of them to where the light is
  const G_=[[0,'#5a3a2b'],[.2,'#40291f'],[.5,'#2b1d1b'],[.76,'!#251919'],[.88,'!#54301f'],[1,'!#c07a38']],
   bur=(P,w,seed,room)=>{const Q=mulb(seed),q=sampleSO(upT(P),1),n=q.length/2,L=[],R=[],ph=Q()*9;for(let i=0;i<n;i++){const a=Math.max(0,i-1),b=Math.min(n-1,i+1),dx=q[b*2]-q[a*2],dy=q[b*2+1]-q[a*2+1],l=Math.hypot(dx,dy)||1,y=q[i*2+1],r=room?room[2]*Math.exp(-(((y-room[1])/room[3])**2)):0,W0=w*(1+.16*Math.sin(i*.21+ph)+.09*Math.sin(i*.53+ph*2)),k=W0/2+r;L.push([q[i*2]-dy/l*k*-1,q[i*2+1]-dx/l*W0/2]);R.push([q[i*2]+dy/l*-1*k,q[i*2+1]+dx/l*W0/2])}
    const l=L.filter((_,i)=>!(i%5)||i===n-1),r=R.filter((_,i)=>!(i%5)||i===n-1),p=PL([...sampleSO(l.flat(),1),...sampleSO(r.slice().reverse().flat(),1)],1);p.closePath();return{p,l,r}},
   burs=(L,on)=>{L.forEach(b=>ink(b.p,1.7));L.forEach(b=>fl(b.p,W.lg(0,0,0,21.6,G_)));
    // the side one looks at has a little light on it, the upper one lies in the dark
    L.forEach(b=>{if(b.floor){g.save();g.clip(b.p);const p=PL([...sampleSO(b.floor.flat(),1),b.floor[3][0]+.3,b.floor[3][1]+1,b.floor[0][0]-.3,b.floor[0][1]+1],1);p.closePath();fl(p,rgba('#6c4634',.6));g.restore();return}g.save();g.clip(b.p);const o=b.l.map(([x,y])=>[x-.07,y+.03]),z=b.r.map(([x,y])=>[x+.09,y-.02]);[[b.l,o,'#6c4634','!#d58c46',.55],[b.r,z,'#1d1414','!#3a2218',.5]].forEach(([e,f,c0,c1,a])=>{const p=PL([...sampleSO(e.flat(),1),...sampleSO(f.slice().reverse().flat(),1)],1);p.closePath();g.globalAlpha=a;fl(p,W.lg(0,0,0,21.6,[[0,c0],[.72,c0.startsWith('!')?c0:'!'+c0],[1,c1]]))});g.restore()})};
  const nip=(x,y,r,k,c)=>tf(x,y,k,()=>{[[-.62,-.36,-.26,-.5],[-.66,.02,-.2,.02],[-.6,.34,-.24,.46]].forEach(([a,b,e,f],i)=>{const p=SP([-.14,(i-1)*.03,(a-.14)/2,(b+(i-1)*.03)/2-.05*(i-1),a+.06,b-.1,a-.08,b,a+.04,b+.1,(a-.1)/2,b*.55+.05]);cel(p,['#6f8a48','#7c9a52','#64803f'][i],{sd:.02,lw:.7})});
    cel(SP([-.16,-.1,.0,-.25,.24,-.24,.4,-.1,.62,-.02,.8,.03,.6,.05,.4,.13,.22,.25,.0,.25,-.16,.1],.85),c||'#d9c6b4',{sd:.05,lw:.85});g.save();g.clip(SP([-.16,-.1,.0,-.25,.24,-.24,.4,-.1,.62,-.02,.8,.03,.6,.05,.4,.13,.22,.25,.0,.25,-.16,.1],.85));fl(SP([-.2,-.3,.04,-.3,.12,-.1,.1,.1,.04,.3,-.2,.3],.8),'#9c6a80');stk(SO([.3,-.1,.34,.0,.31,.09]),.45,'#b59f8c');g.restore()},r);
  const den=(x,y,w,h,sd)=>{const Q=mulb(sd),P=[],n=9;for(let i=0;i<n;i++){const a=i/n*TAU,z=.9+Q()*.2;P.push([x+Math.cos(a)*w*z,y+Math.sin(a)*h*z*(Math.sin(a)>0?.8:1)])}const c=P.flat();const p=SP(c,.85);return{p,floor:[[x-w*.8,y+h*.42],[x-w*.3,y+h*.74],[x+w*.3,y+h*.72],[x+w*.8,y+h*.38]]}};
  // the mouths of two of them open in the wall of the shaft: MO
  const BU=[bur([-2.42,-2.9,-2.35,-2,-2.15,-.6,-2.6,.9,-3.35,2.4,-3.3,4.0,-2.75,5.4,-2.55,7.0,-3.1,8.6,-3.85,10.0,-3.7,11.8,-2.8,13.1,-2.5,14.6,-2.75,16.0,-2.3,17.1,-1.5,17.7,-.8,17.98],.42,5),den(-3.3,6.15,.72,.5,3),bur([-2.8,5.5,-3.0,5.9,-3.3,6.1],.36,6),
    bur([3.66,-2.9,3.6,-2,3.5,-.4,2.75,.9,2.55,2.5,3.25,3.9,3.7,5.6,3.05,7.1,2.45,8.4,2.7,10.1,3.6,11.4,3.85,13.2,3.1,14.6,2.55,16.0,2.75,17.2,2.1,18.2,1.1,18.72],.38,11),
    bur([2.7,8.0,3.4,8.8,3.75,9.9,3.55,11.5],.28,17)];
  if(x1>5)BU.push(bur([-7.2,-2.9,-7.4,-2,-7.0,-.2,-7.7,1.9,-7.2,4.1,-6.3,6.0,-6.5,8.3,-5.6,10.6,-5.9,12.6,-4.9,13.9,-3.7,14.4,-2.5,14.7],.4,23),bur([7.0,-2.9,7.2,-2,7.7,.0,7.0,2.3,7.4,4.6,6.6,7.0,5.7,8.7,6.1,11.0,5.4,13.0,4.5,14.2,3.6,14.9,2.9,15.1],.4,29),den(8.0,4.9,.66,.46,8),bur([7.3,4.6,7.7,4.8,8.0,4.9],.34,9),
    bur([-12.8,-2.9,-12.6,-2,-13.1,.2,-12.3,2.4,-11.0,4.4,-11.3,6.9,-10.0,9.0,-8.6,10.3,-7.4,12.2,-5.7,12.7],.4,31),bur([12.2,-2.9,12.0,-2,11.5,-.2,12.4,2.0,11.9,4.4,10.6,6.2,10.9,8.6,9.5,10.4,8.0,11.4,7.0,12.6,5.4,13.1],.4,37),
    bur([-18.0,-2.9,-18.2,-2,-17.8,.4,-18.6,2.8,-17.3,5.0,-15.6,6.4,-15.2,8.7,-13.4,10.2,-11.4,10.9,-9.7,12.3,-7.6,12.4,-6.4,12.7],.38,41),bur([17.2,-2.9,17.4,-2,18.0,.2,17.2,2.6,16.0,4.6,16.2,7.0,14.4,8.8,12.6,9.8,11.2,11.4,8.6,11.2],.38,43),bur([-25.6,-2.9,-25.3,-1.6,-24.7,.2,-25.5,2.4,-24.3,4.6,-22.7,6.2,-22.2,8.2,-20.3,9.4,-18.4,10.5,-16.0,11.6,-13.0,11.9,-11.0,12.1,-9.7,12.35],.38,47),bur([25.0,-2.9,25.3,-1.4,24.5,.6,25.1,2.8,23.8,4.9,22.0,6.4,21.6,8.6,19.4,9.8,17.0,10.3,14.4,10.6,12.4,10.8,11.4,11.0],.38,53));
  burs(BU);
  // some of them have not got there yet
  nip(-3.62,6.32,.5,.42,'#cdb8a6');nip(-3.12,6.38,2.75,.44);nip(-3.4,6.06,-.25,.38,'#d2bda9');nip(3.52,5.3,1.25,.4);nip(-3.72,11.0,1.75,.38,'#cbb6a2');nip(3.4,14.05,2.2,.36,'#c6b19d');
  if(x1>5){nip(-7.4,3.4,1.2,.4);nip(-5.72,11.4,1.8,.38,'#cbb6a2');nip(7.75,5.08,.5,.42);nip(8.25,5.12,2.8,.38,'#cbb6a2');nip(-11.2,5.6,1.7,.4,'#cbb6a2');nip(10.7,7.2,1.5,.4);nip(-18.4,2.1,1.7,.4);nip(16.1,5.9,1.5,.38,'#cbb6a2')}
  // where the earth was full of stones they went round it: a nest of them on each side, none like the next, and quiet earth between
  const ST=[[-4.55,7.7,.46],[-4.2,8.4,.2],[-3.72,8.0,.1],[-4.75,8.75,.3],[4.45,7.6,.44],[4.7,8.35,.3],[4.05,8.2,.12],[-4.5,16.4,.36],[-3.85,15.4,.14],[4.4,16.3,.32],[4.75,16.95,.4],[3.95,16.8,.12],[4.3,1.6,.16],[-4.35,1.9,.2]];
  if(x1>5){const Q=mulb(5);for(const s of[-1,1])for(let x=8.6;x<x1;x+=3.6+Q()*2.4){const y=2.5+Q()*15,r=.26+Q()*.3;ST.push([s*(x+Q()),y,r]);const n=1+Q()*3.4|0;for(let i=0;i<n;i++)ST.push([s*(x+.55+Q()*.6),y+(Q()-.3)*.9,r*(.25+Q()*.35)])}
    W.root([-8.7,-4.1,-9.0,-2,-9.2,-.5,-8.9,1.2,-9.4,2.6,-9.0,3.9],.2,'#7c5638');W.root([-9.0,1.2,-8.3,1.7,-8.1,2.5],.09,'#7c5638');W.root([10.0,-4.1,10.3,-2,10.6,-.6,10.2,.9,10.7,2.2],.15,'#7c5638')}
  ST.forEach(([x,y,r],i)=>flint(x,y,r,200+i*7,['#76695b','#675c53','#5e544c','#6d6050'][(i*5)%4]));
  {const R=mulb(77);for(let i=0;i<2450;i++){const x=(R()*2-1)*30,y=R()*25.7-4.1,r=.012+R()*.024,a=R()*3,l=R()<.6;if(x>x0&&x<x1)fl(EL(x,y,r*1.5,r,a),l?'rgba(30,18,14,.36)':'rgba(190,140,100,.2)')}}
  // the way the post has torn open
  const A=W.TWALL.A.map(([x,y])=>[X+x,y]),B=W.TWALL.B.map(([x,y])=>[X+x,y]).reverse(),tr=PL(A.concat(B).flat(),1);tr.closePath();tr._bb=[-1.46,-4.15,1.54,22.5];
  fl(tr,W.lg(0,0,0,21.6,[[0,'#4e3126'],[.16,'#3a2620'],[.5,'#241a1c'],[.72,'#20171a'],[.78,'!#2c1c19'],[.85,'!#573020'],[.92,'!#a85c2a'],[1,'!#f6b25a']]));g.save();g.clip(tr);
  // layers of the earth at the back, none like the next. Each sticks out a little: up here its upper edge has the light, down there its lower one
  {const Q=mulb(97),lay=(y,h,sl,dn,k,c0,c1)=>{const n=[],m=[];for(let x=-2.6;x<=2.61;x+=.16+Q()*.26){n.push(x,y+sl*x+(Q()-.5)*.13+.05*Math.sin(x*3+y));m.push(x,y+h+sl*x*.6+(Q()-.5)*.15+.06*Math.sin(x*2.3+y*2))}const q=[];for(let i=m.length-2;i>=0;i-=2)q.push(m[i],m[i+1]);const a=sampleSO(n,1),b=sampleSO(q,1),p=PL([...a,...b],1);p.closePath();g.save();g.globalAlpha=k;fl(p,W.lg(0,y-.1,0,y+h+.1,dn?[[0,'!'+c0],[.55,'!'+mix(c0,c1,.35)],[1,'!'+c1]]:[[0,'!'+c1],[.4,'!'+mix(c0,c1,.3)],[1,'!'+c0]]));g.restore()};
   let y=-4.2;while(y<11.5){const h=.3+Q()*.75,k=clamp(1-Math.max(0,y)/11.5,0,1);lay(y,h,(Q()-.5)*.16,0,.18+.42*k,mix('#241a1c','#4a2c22',k),mix('#33252a','#a5603a',k));y+=h+Q()*.5}
   // further down nobody has fallen, somebody has dug, with broad paws and from below: four claws side by side, again and again
   const claw=(x,y,l,r,sc,al,bow)=>tf(x,y,sc,()=>{for(let i=0;i<4;i++){const u=(i-1.5)*(.1+.03*Q()),h=l*(1-.2*Math.abs(i-1.3)-.12*Q()),t=(i-1.5)*.05,y0=.12*Q(),P=[u,h/2+y0,u+t*.4+(bow||0),h*.08,u+t,-h/2+y0],k=lit(y);
      const o=sampleSO(P,1),n=o.length/2,L=[],R=[],w0=.022+.014*Q();for(let j=0;j<n;j++){const q=j/(n-1),w=w0*Math.sin(Math.PI*Math.pow(q,.6))**.8;L.push(o[j*2]-w,o[j*2+1]);R.unshift(o[j*2+1]);R.unshift(o[j*2]+w)}const p=PL([...L,...R],1);p.closePath();
      g.save();g.translate(.014,.014);g.globalAlpha=al*(.2+.5*k);fl(p,'!'+mix('#6a3a24','#ffd590',k));g.restore();g.globalAlpha=al*.8;fl(p,'!'+mix('#1c1214','#6e3a1e',k));g.globalAlpha=1}},r);
   [[-.38,16.9,.5,.3,.8,.6,.03],[.34,17.5,.8,-.2,1,.9,-.03],[-.55,18.1,.62,.55,1,.7,.05],[.72,18.75,.95,.12,1.05,1,.04],[-.12,18.95,.55,-.5,.95,.55,-.04],[-.7,19.55,1.0,-.1,1.15,1,-.05],[.3,20.0,.7,.42,1.15,.8,.05],[1.05,20.35,.6,-.32,1.1,.6,-.03],[-.2,20.85,1.0,.06,1.3,1,.04],[.95,21.3,.8,.3,1.25,.9,.05],[-1.1,21.05,.6,-.4,1.2,.65,-.04]].forEach(a=>claw(...a));
   // a few stones sit in them, and roots hang out
   [[.86,17.55,.11],[-.98,18.75,.12],[.72,20.02,.09]].forEach(([x,y,r],i)=>{const k=lit(y),P=[],n=7;for(let j=0;j<n;j++){const a=j/n*TAU,z=r*(.75+Q()*.45);P.push(X+x+Math.cos(a)*z*1.3,y+Math.sin(a)*z)}const p=SP(P,.6);g.save();g.globalAlpha=.75;fl(p,'!'+mix('#33201b','#8a4c28',k));g.clip(p);g.translate(0,r*.75);fl(p,'!'+mix('#5a3022','#ffd188',k));g.restore()});
   [[.05,16.75,.46],[-.86,17.35,.34]].forEach(([x,y,l],i)=>W.root([X+x,y,X+x+.05,y+l*.4,X+x-.04+i*.05,y+l*.75,X+x+.07,y+l],.05,mix('#4a2c22','#7a4426',lit(y))))}
  // the side of the hole one looks at: near the edge it is lighter, and what looks down down there is lit
  for(const[P,s]of[[A,1],[B.slice().reverse(),-1]]){const W_=mulb(s>0?71:73),o=P.map(([x,y],i)=>[x+s*(.05+.12*W_()+clamp((y-16.2)/2.4,0,1)*(.07+.13*W_())),y+.1*(W_()-.5)]),b=SP([...P.flat(),...o.slice().reverse().flat()],.7);fl(b,W.lg(0,0,0,21.6,[[0,'#86543c'],[.2,'#523429'],[.55,'#33242a'],[.76,'!#281b1b'],[.88,'!#5e3322'],[1,'!#dc9648']]));
    runs(P,s,(d,y)=>d>.3&&y>16).forEach(r=>{g.save();g.globalAlpha=.55*lit(r[0][1]);fl(lens(r,s,.13),'!#46201a');g.restore()});
    runs(P,-s,(d,y)=>d>.2&&y>16.9).forEach(r=>{const y0=r[0][1],y1=r[r.length-1][1],G=(c0,c1,a)=>{const o=[];for(let i=0;i<=5;i++){const y=lerp(y0,y1,i/5),k=lit(y);o.push([i/5,'!'+rgba(mix(c0,c1,k),a*k*Math.min(1,i/2))])}return W.lg(0,y0,0,y1,o)};fl(lens(r,s,.16),G('#8a4a2a','#ffc36a',.95));fl(lens(r,s,.07),G('#b06a3a','#ffeab0',1))})}
  // a stone down there has its light from below, and its shade follows its own outline
  const lump=(x,y,r,s,n)=>{const Q=mulb(61+n*7),P=[],o=Q()*TAU,k=lit(y);for(let i=0;i<8;i++){const a=o+i/8*TAU,z=r*(.88+Q()*.22);P.push(x+Math.cos(a)*z*1.2,y+Math.sin(a)*z)}const p=SP(P),at=(dx,dy,z)=>{const m=[];for(let i=0;i<P.length;i+=2)m.push(x+(P[i]-x)*z+dx*r,y+(P[i+1]-y)*z+dy*r);return SP(m)};
    fl(p,'!'+mix('#33231f','#6e4430',k));g.save();g.clip(p);fl(at(s*.1,.22,1),'!'+mix('#3e2a24','#b57040',k));fl(at(s*.24,.52,.86),'!'+mix('#46302a','#eeb268',k));if(k>.25)fl(at(s*.4,.86,.7),'!'+mix('#7a4c34','#ffe6ae',k));g.restore();ink(p,.8)};
  // what has caught them on their way down: roots out of the wall, each in its own way (they lie behind the things). The pipe comes out of the wall too
  const rt=(a,w)=>W.root(a.map((v,i)=>i%2?v:v+X),w,mix('#835c3c','#41302a',clamp(a[1]/15,0,1)));
  rt([-1.35,Y(0)+.6,-.8,Y(0)+.9,-.2,Y(0)+1.0,.3,Y(0)+.86,.5,Y(0)+.6],.14);rt([-.1,Y(0)+.99,.2,Y(0)+1.12,.42,Y(0)+1.14],.06);
  rt([-1.3,Y(1)-.66,-.8,Y(1)-.4,-.5,Y(1)-.27,-.2,Y(1)-.33],.11);rt([-1.3,Y(1)+.56,-.6,Y(1)+.92,-.12,Y(1)+.84],.09);
  rt([-1.35,Y(2)+.8,-.5,Y(2)+.95,.2,Y(2)+.93,.72,Y(2)+.98,1.6,Y(2)+.66],.13);
  rt([1.7,Y(3)-.5,.95,Y(3)-.16,.66,Y(3)+.16,.3,Y(3)+.3,.02,Y(3)+.22],.12);rt([-1.3,Y(3)+.46,-.7,Y(3)+.84,-.2,Y(3)+1.0,.12,Y(3)+.86],.1);
  rt([-1.35,Y(5)+.5,-.7,Y(5)+.9,-.2,Y(5)+.97,.3,Y(5)+.91,.78,Y(5)+.98,1.6,Y(5)+.6],.14);rt([.34,Y(5)+.93,.5,Y(5)+1.12,.44,Y(5)+1.3],.055);
  // the worm's front door
  cel(EL(X-.88,Y(4)+.56,.2,.14),'#1a1211',{sd:0,lw:.9});
  plank(X-1.6,Y(7)+.36,X-.4,Y(7)+.36,.21,'#5b5c60',{sd:.06,lw:1});plank(X-.86,Y(7)+.36,X-.75,Y(7)+.36,.3,'#505156',{sd:.05,lw:.95});
  W.glow(X,22.3,3.6,'!#ffdc96',.6,.9);g.restore();[[A,17.7,18.24],[B.slice().reverse(),18.47,18.98]].forEach(([P,a,b])=>{ink(SO(P.filter(q=>q[1]<a).flat()),1);ink(SO(P.filter(q=>q[1]>b).flat()),1)});
  {const q=mulb(23);[[-1,-3.36,.15],[1,-3.02,.18],[1,-2.74,.08],[-1,-2.42,.11],[1,-2.16,.12],[-1,2.35,.13],[1,3.0,.2],[1,3.34,.08],[-1,5.6,.09],[1,6.1,.12],[-1,8.0,.17],[-1,8.3,.07],[1,9.7,.1],[1,11.2,.21],[-1,11.7,.1],[-1,13.6,.19],[1,14.3,.09],[-1,17.35,.12],[1,17.9,.17],[-1,18.75,.2],[-1,19.1,.08],[1,19.6,.1],[1,20.7,.21],[-1,20.9,.13]].forEach(([s,y,r],i)=>{const L=s<0?A:B;let x=0,b=9;for(const[X_,Y_]of L)if(Math.abs(Y_-y)<b){b=Math.abs(Y_-y);x=X_}x+=(q()-.5)*r*.5;if(y>15)lump(x,y,r,-s,i+3);else flint(x,y,r,400+i*11,y<-1?['#8d8378','#7f776e'][i%2]:mix('#8a6248','#4e3a38',clamp(y/14,0,1)))})}
  // only a breath of it outside the hole
  W.glow(X,22.6,4.6,'!#ff9c4c',.2,.95);
  // above the edge of the path there is nothing yet: the garden
  if(oy>2){const p=PL([-32,-9,-32,CUT[1],...CUT,32,CUT[CUT.length-1],32,-9],1);p.closePath();g.save();g.globalCompositeOperation='destination-out';g.fillStyle='#000';g.fill(p);g.restore();const h=CUT.findIndex((v,i)=>!(i%2)&&v>0);stk(PL(CUT.slice(0,h),1),1.05);stk(PL(CUT.slice(h),1),1.05)}};
const UP=1.6,MID=10,TOP=7.3;
W.pic('title_t',{w:15.6,h:TH+TOP,u:55},()=>{g.translate(7.8,TOP);deep(-7.8,7.8,7.8,TOP)});
W.pic('title_w',{w:60,h:TH+TOP,u:36},()=>{g.translate(30,TOP);deep(-30,30,30,TOP)});
// the shaft as one sees it from close by, in two pictures, thinning out at the sides
for(const[i,y0,y1]of[[1,-UP,MID],[2,MID,TH]])W.pic('title_n'+i,{w:4.4,h:y1-y0,u:100},()=>{g.save();g.translate(2.2,-y0);deep(-7,7,2.2,-y0);g.restore();g.globalCompositeOperation='destination-in';g.fillStyle=W.lg(0,0,4.4,0,[[0,'rgba(0,0,0,0)'],[.1,'#000'],[.9,'#000'],[1,'rgba(0,0,0,0)']]);g.fillRect(-.1,-.1,4.6,y1-y0+.2);g.globalCompositeOperation='source-over'});
// the nine things, each in a field of its own, with the light of the place where it hangs
W.pic('title_l',{w:CELL*5,h:CELL*2,u:100},()=>{KS.forEach((k,i)=>{if('SIT'.includes(k))return;const x=CELL*(i%5+.5),y0=CELL*(i/5|0),L=W.layer(()=>{g.translate(x,y0+CELL/2);LET[k]()}),y=Y(i),s=t=>(t-y+CELL/2+y0),a=clamp((y-.3)/17.3,0,1),am=['#cdbfae','#b3a294','#9a8980','#a08e7a','#a8967a'],n=a*4,j=Math.min(3,n|0),c=mix(am[j],am[j+1],n-j);
  W.lite(L,[[0,c],[1,c]],[[x-.6,s(.2),4.6,'#fff2d8',.55],[x,s(22),6.2,'#ffcf80',.9],[x,s(Y(6)),1.7,'#fff0cc',.35]].filter(l=>Math.abs(l[1]-y0-CELL/2)<l[2]+2));W.rim(L,.1,1,.035,'#ffcf80',.35*clamp(a*1.6-.2,0,1)+.05);W.put(L)})});
})();1
