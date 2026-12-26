// The title of the game, buried. He falls past nine old things that somebody has lost, one under the other; the I is the post, and the T his own pickaxe.
// title_t, title_w, title_n1, title_n2: the shaft without them (upright, wide, and from close by; it goes on below the last one, into the light), title_l: the nine things in fields of their own, five and four, lit as they hang there. x 0 is the middle of the shaft, y 0 its top; v3/src/6_title.js knows the places (TIY)
(()=>{const W=window.W1,WD='#a8794c',PALE='#c39a68',IRON='#6f7884';
const board=(p,c,o)=>{cel(p,c,Object.assign({sd:.05,lw:1},o))};
const grain=(L,c)=>L.forEach(a=>stk(SO(a),.5,c));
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
   const b=SP([-.62,-.72,-.28,-.7,.1,-.8,.42,-.82,.6,-.5,.63,-.2,.5,.12,.34,.2,.12,-.02,-.24,-.12,-.62,-.12],.72);cel(b,IRON,{sd:.08,lw:1.05});g.save();g.clip(b);fl(SP([.4,-.9,.5,-.5,.52,-.2,.36,.3,.8,.3,.8,-.9],.8),'#b9c0c6');stk(SO([.41,-.8,.5,-.5,.51,-.2,.36,.16]),.6,'#8d959e');stk(SO([-.1,-.62,.12,-.68]),.5,'#9aa2ab');[[-.02,-.3,.05],[.16,-.44,.035]].forEach(([x,y,r])=>fl(EL(x,y,r*1.4,r),'#8a5a40'));g.restore();ink(b,1.05);cel(RPB([-.47,-.94,-.3,-.94,-.31,-.84,-.46,-.84],.015,.01,2),'#8a6238',{sd:0,lw:.8})},
 // somebody who lives here, and who doesn't move out of the way for anybody
 S:()=>{const pts=[.5,-.52,.36,-.76,-.02,-.84,-.36,-.68,-.4,-.36,-.12,-.12,.24,.08,.42,.36,.3,.68,-.06,.82,-.42,.76,-.62,.62,-.8,.56],c='#cf8f86';taper(pts,.2,.13,c,{sd:.05,lw:1.05});const P=sampleSO(pts,1),n=P.length/2;for(let i=3;i<n-3;i+=2){if(i%4===1)continue;const x=P[i*2],y=P[i*2+1],dx=P[i*2+2]-P[i*2-2],dy=P[i*2+3]-P[i*2-1],l=Math.hypot(dx,dy),nx=-dy/l,ny=dx/l,w=.092*(1-.36*i/n);stk(SO([x+nx*w,y+ny*w,x+dx/l*.03,y+dy/l*.03,x-nx*w,y-ny*w]),.45,'#a8685f')}
   // the thick ring every worm wears
   {const i=Math.round(n*.3),x=P[i*2],y=P[i*2+1],a=Math.atan2(P[i*2+3]-P[i*2-1],P[i*2+2]-P[i*2-2]);tf(x,y,1,()=>{cel(SP([-.13,-.1,-.07,-.15,.07,-.152,.13,-.1,.145,0,.13,.1,.07,.152,-.07,.15,-.13,.1,-.145,0],.9),'#dba79a',{sd:.045,lw:.95});stk(SO([-.05,-.1,-.035,0,-.05,.1]),.45,'#b97a6e');stk(SO([.05,-.1,.065,0,.05,.1]),.45,'#b97a6e')},a)}
   fl(EL(.52,-.56,.035,.045),EYEC);stk(SO([.44,-.66,.52,-.63,.58,-.65]),.9,'#7c463f')},
 // what is left of a ladder
 H:()=>{const b=(x,s,c,q)=>{const p=RPB([x-.13,-.84+.05*s,x-.02,-.9+.04*s,x+.05,-.8,x+.13,-.87,x+.12,.84,x+.02,.9,x-.05,.82,x-.13,.87],.02,.01,s+2);board(p,c);g.save();g.clip(p);grain(q,'#7c5636');g.restore()};
   {const r=RPB([-.5,-.12,.52,-.1,.52,.09,-.5,.08],.05,.01,7);board(r,'#c39a68');stk(SO([-.25,-.02,.1,-.01,.3,.0]),.5,'#96713f')}cel(PL([.3,.46,.1,.44,.16,.5,.04,.53,.14,.6,.3,.6]),'#b98f5c',{sd:.03,lw:.9});
   b(-.45,1,'#a8794c',[[-.48,-.6,-.46,-.1,-.49,.5]]);b(.46,2,'#9a6c42',[[.44,-.5,.47,.0,.45,.6]]);[[-.45,-.01],[.46,.0]].forEach(([x,y])=>nail(x,y,.04))},
 // the post
 I:()=>{const p=RPB([-.17,-.84,.17,-.84,.18,.62,.02,.98,-.03,.98,-.18,.62],.03,.012,9);board(p,'#b07a48',{sd:.07,lw:1.05});g.save();g.clip(p);grain([[-.1,-.6,-.09,-.1,-.11,.4],[.07,-.4,.08,.1,.06,.55],[-.02,.1,-.01,.5,.0,.85]],'#7c5230');fl(PL([-.3,.6,.3,.6,.3,1.1,-.3,1.1]),rgba('#5a3a28',.45));g.restore();cel(EL(.03,-.22,.055,.075),'#8a5a34',{sd:.01,lw:.75});cel(EL(-.05,.33,.045,.06),'#8a5a34',{sd:.01,lw:.75});
   cel(SP([-.2,-.8,-.27,-.9,-.22,-1.0,-.08,-.96,.02,-1.03,.13,-.97,.24,-1.0,.27,-.89,.2,-.8,.1,-.83,.0,-.78,-.1,-.83],.85),'#e0bd86',{sd:.03,lw:1})},
 // a steam pipe
 F:()=>{const c='#8b8f93',q=(x0,y0,x1,y1,w)=>plank(x0,y0,x1,y1,w,c,{sd:w*.28,lw:1});q(-.36,.86,-.36,-.62,.25);
   {const e=SP([-.485,-.5,-.48,-.74,-.34,-.85,-.1,-.86,-.1,-.6,-.2,-.6,-.235,-.5],.6);cel(e,c,{sd:.06,lw:1})}q(-.12,-.73,.5,-.73,.25);q(-.24,.02,.2,.02,.22);
   const fg=(x,y,w,h,s)=>cel(RPB([x-w,y-h,x+w,y-h,x+w,y+h,x-w,y+h],.025,.01,s),'#7a7e84',{sd:.03,lw:.95});fg(-.36,.86,.2,.055,1);fg(-.36,-.42,.18,.05,2);fg(.5,-.73,.055,.19,3);fg(-.12,-.73,.05,.17,4);
   [[-.42,.5,.09],[-.32,.24,.05],[.14,-.68,.06]].forEach(([x,y,r])=>fl(EL(x,y,r,r*1.5),'#9a6446'));
   // the tap still has its little wheel
   cel(SP([.18,-.13,.32,-.12,.36,.02,.32,.16,.18,.17],.7),'#7a7e84',{sd:.03,lw:.95});const w=new Path2D();w.ellipse(.47,.02,.07,.235,0,0,TAU);cordF(w,.06,'#a84a3e');cel(CIR(.47,.02,.045),'#a84a3e',{sd:.01,lw:.8})},
 // his own pickaxe, where he left it on the last day
 T:()=>{const h=RPB([-.1,-.62,.1,-.62,.105,.86,-.1,.87],.05,.014,6);board(h,'#b9803f');g.save();g.clip(h);grain([[-.04,-.3,-.03,.2,-.05,.6],[.05,.0,.05,.4,.04,.75]],'#8a5a2c');g.restore();
   const b=SP([-.86,-.36,-.6,-.68,-.26,-.86,.0,-.9,.26,-.86,.6,-.68,.86,-.36,.6,-.5,.3,-.6,.0,-.62,-.3,-.6,-.6,-.5],.8);cel(b,'#7d8894',{sd:.06,lw:1.05});stk(SO([-.6,-.62,-.3,-.77,-.05,-.82]),.55,'#c3ccd4');
   cel(RPB([-.17,-.95,.17,-.95,.17,-.53,-.17,-.53],.05,.02,3),'#c8a468',{sd:.05,lw:1});[-.86,-.76,-.66].forEach((y,i)=>stk(SO([-.15,y+.02,.0,y-.01,.15,y+.03]),.55,'#8a6a3a'))}};
const TX=i=>i%2?.04:-.03,KS=['D','E1','E2','P','S','H','I','F','T'],Y=i=>1.27+i*1.885,TH=21.6,CELL=2.3;W.TITLE={Y,TH,CELL};
// the shaft without the things in it. x0, x1: how far to the left and right one sees; ox, oy: where 0,0 lies in the picture. Every version shows the same earth, so that one can lie on the other
const FAR=21.5,deep=(x0,x1,ox,oy)=>{const X=0,seed=14;
  g.fillStyle=W.lg(0,0,0,21.6,[[0,'#80503a'],[.08,'#704632'],[.24,'#5a392c'],[.45,'#452d27'],[.65,'#332525'],[.82,'#272120'],[1,'#2c2420']]);g.fillRect(x0-1,-1,x1-x0+2,24);
  [[.9,.5,'#94603f',.3],[2.6,.42,'#45291f',.4],[4.0,.9,'#6a4433',.28],[6.3,.45,'#2e1e1b',.42],[8.4,1.1,'#553a30',.24],[10.7,.5,'#241918',.5],[13.2,1.2,'#453230',.24],[15.6,.5,'#191517',.5],[18.1,1.0,'#46342c',.26],[20.3,.4,'#1c1717',.42]].forEach(([d,t,c,a],i)=>{const w=earthWave(-FAR,FAR,1.5,d,31+i*17,.45,.14,.5),v=earthWave(-FAR,FAR,1.3,d+t,77+i*13,.45,.18,.5);fl(waveBand(w,v),rgba(c,a))});
  const R=mulb(seed);
  // the roots of the tree that stands behind him, and what lies in the earth beside the way: only just to be seen
  W.root([-3.46,-.3,-3.26,.7,-3.61,1.5,-3.31,2.4,-3.56,3.2],.24,'#7c5638');W.root([-3.31,.6,-2.81,1.1,-2.61,1.7,-2.16,2.1],.11,'#7c5638');W.root([3.34,-.3,3.14,.5,3.44,1.3,3.19,2.1],.16,'#7c5638');W.root([3.19,.5,2.74,.95,2.69,1.5],.08,'#7c5638');
  const ST=[[-2.96,4.1,.16],[-2.64,4.35,.08],[2.89,3.5,.2],[3.24,3.85,.09],[-3.51,6.1,.24],[3.59,5.6,.14],[-2.56,7.3,.1],[2.69,7.9,.12],[3.44,8.3,.26],[-3.31,9.4,.17],[-3.01,9.8,.08],[2.84,11.3,.18],[-3.56,12.5,.22],[-2.61,13.4,.11],[3.54,12.9,.12],[3.04,14.8,.24],[-3.11,15.9,.2],[2.54,16.6,.11],[-2.74,18.2,.14],[3.29,18.9,.22],[-3.39,20.2,.18],[2.66,20.7,.1]];
  // further out on a wide screen: more of it, in groups, and quiet stretches between
  if(x1>5){const Q=mulb(5);for(const s of[-1,1])for(let x=5.2;x<x1;x+=2.3+Q()*2.2){const y=1+Q()*19.4,r=.1+Q()*.2;ST.push([s*(x+Q()),y,r]);if(Q()<.6)ST.push([s*(x+.4+Q()*.3),y+.2+Q()*.3,r*.5])}
    W.root([-9.2,-.3,-8.9,1.2,-9.4,2.6,-9.0,3.9],.2,'#7c5638');W.root([-9.0,1.2,-8.3,1.7,-8.1,2.5],.09,'#7c5638');W.root([10.6,-.3,10.2,.9,10.7,2.2],.15,'#7c5638')}
  ST.forEach(([x,y,r],i)=>soilStone(x,y,r,R,['#a99a86','#97897b','#8c8075'][(i*5)%3]));
  tf(3.04,2.75,.9,()=>soilShell(0,0,2.1));tf(-2.71,5.6,1.05,()=>fishBones(0,0,mulb(5)),.5);
  tf(2.89,6.75,.9,()=>dwBoot(0,0,'#6e4e36',0,2.5));
  tf(-2.86,11.1,.95,()=>{cel(SP([-.1,-.55,.1,-.55,.13,-.3,.24,-.12,.25,.4,.0,.45,-.25,.4,-.24,-.12,-.13,-.3],.8),'#6f8a76',{sd:.07,lw:.95});cel(RPB([-.09,-.66,.09,-.66,.08,-.5,-.08,-.5],.02,.01,2),'#a8794c',{sd:.02,lw:.8});stk(SO([-.14,-.02,-.15,.24]),.6,'#a9c0ac')},.7);
  tf(2.94,9.75,1,()=>W.teapot?W.teapot(0,.3,.75,'#8f7f74'):0,-.5);
  {const R=mulb(77);for(let i=0;i<1500;i++){const x=(R()*2-1)*20.5,y=R()*21.6,r=.012+R()*.024,a=R()*3,l=R()<.6;if(x>x0&&x<x1)fl(EL(x,y,r*1.5,r,a),l?'rgba(30,18,14,.36)':'rgba(190,140,100,.2)')}}
  // the way the post has torn open
  // on the left it runs close behind the things, on the right there is room to fall; where the pickaxe hangs it is so narrow that both its points hold
  const pin=y=>Math.exp(-(((y-Y(8)+.36)/.42)**2)),E=(d,s)=>{const q=mulb(s),a=[];for(let y=-.4;y<=22.2;y+=.42){const w=d<0?.82+.09*Math.sin(y*1.7+s):1.12+.15*Math.sin(y*1.7+s),k=pin(y);a.push([X+d*(lerp(w+.12*(q()-.5),.84,k)+(y<.6?(.6-y)*.25:0)+Math.max(0,y-17)*.16),y+(q()-.5)*.12])}return a},A=E(-1,3),B=E(1,8).reverse(),tr=PL(A.concat(B).flat(),1);tr.closePath();tr._bb=[-1.46,-1,1.54,22.5];
  fl(tr,W.lg(0,0,0,21.6,[[0,'#4e3126'],[.16,'#3a2620'],[.5,'#241a19'],[.72,'#1c1717'],[1,'#241c18']]));g.save();g.clip(tr);
  // stones in its walls: a few big ones, most of it earth
  const q=mulb(21);[...A,...B].forEach(([x,y])=>{const d=x<X?1:-1,r=q()<.18?.12+q()*.08:.04+q()*.05;if(q()<.5)cel(EL(x+d*q()*.08,y,r*1.25,r,q()*3),mix('#7c5038','#3e2a24',clamp(y/18,0,1)),{sd:r*.4,lw:.75})});  // daylight from above (a layer of its own: it counts from the picture's corner)
  W.beam(ox-.1,oy-.6,oy+8.2,1.3,1.9,.1,'#ffe9c0',.5);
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
  g.restore();ink(SO(A.flat()),1);ink(SO(B.flat()),1);
  // and from below the light of somebody's lamps
  W.glow(X,22.6,6.6,'#ffc86a',.9,.95);W.glow(X,22.2,2.8,'#ffe2a0',.6,.8)};
W.pic('title_t',{w:14,h:TH,u:48},()=>{g.translate(7,0);deep(-7,7,7,0)});
W.pic('title_w',{w:41,h:TH,u:48},()=>{g.translate(20.5,0);deep(-20.5,20.5,20.5,0)});
// the shaft as one sees it from close by, in two pictures, thinning out at the sides
for(const i of[0,1])W.pic('title_n'+(i+1),{w:4.4,h:TH/2,u:100},()=>{g.save();g.translate(2.2,-i*TH/2);deep(-7,7,2.2,-i*TH/2);g.restore();g.globalCompositeOperation='destination-in';g.fillStyle=W.lg(0,0,4.4,0,[[0,'rgba(0,0,0,0)'],[.1,'#000'],[.9,'#000'],[1,'rgba(0,0,0,0)']]);g.fillRect(-.1,-.1,4.6,TH/2+.2);g.globalCompositeOperation='source-over'});
// the nine things, each in a field of its own, with the light of the place where it hangs
W.pic('title_l',{w:CELL*5,h:CELL*2,u:100},()=>{KS.forEach((k,i)=>{const x=CELL*(i%5+.5),y0=CELL*(i/5|0),L=W.layer(()=>{g.translate(x,y0+CELL/2);LET[k]()}),y=Y(i),s=t=>(t-y+CELL/2+y0),a=clamp((y-.3)/17.3,0,1),am=['#cdbfae','#b3a294','#9a8980','#a08e7a','#a8967a'],n=a*4,j=Math.min(3,n|0),c=mix(am[j],am[j+1],n-j);
  W.lite(L,[[0,c],[1,c]],[[x-.6,s(.2),4.6,'#fff2d8',.55],[x,s(22),6.2,'#ffcf80',.9],[x,s(Y(6)),1.7,'#fff0cc',.35]].filter(l=>Math.abs(l[1]-y0-CELL/2)<l[2]+2));W.rim(L,.1,1,.035,'#ffcf80',.35*clamp(a*1.6-.2,0,1)+.05);W.put(L)})});
})();1
