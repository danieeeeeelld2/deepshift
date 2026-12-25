// the map, its middle: the hall of the Hundred Windows (10.4 x 14.4 units). Its hole is cut by the map; here the picture fills its whole box
(()=>{const W=window.W1;
// a level floor of boards on two brackets, fixed to a house
W.deck=(x0,x1,y,seed,o)=>{o=o||{};const R=mulb(seed),n=Math.max(2,Math.round((x1-x0)/.42));(o.br||[]).forEach(([x,d])=>plank(x,y+.5,x+d*.42,y+.06,.07,'#7d5a3e',{sd:.02,lw:.75}));plank(x0+.04,y+.1,x1-.04,y+.1,.06,'#74523a',{sd:.015,lw:.7});
  let x=x0;const v=[];for(let i=0;i<n;i++)v.push(.8+R()*.4);const s=(x1-x0)/v.reduce((a,b)=>a+b,0);for(let i=0;i<n;i++){const w=v[i]*s;cel(RPB([x+.01,y-.05+(R()-.5)*.02,x+w-.01,y-.05+(R()-.5)*.02,x+w-.015,y+.05,x+.015,y+.05],.015,.008,i*7+seed),mix('#96704c','#b98c5e',R()),{sd:.02,lw:.75});x+=w}};
// a lit sheet with somebody's shadow in it
W.sheet=(pts,lamp,sha,c,o)=>{o=o||{};const p=SP(pts,.55),[x0,y0,x1,y1]=p._bb;inkSil(p,1);g.save();g.clip(p);const q=g.createRadialGradient(lamp[0],lamp[1],0,lamp[0],lamp[1],lamp[2]);q.addColorStop(0,'#fff0bc');q.addColorStop(.4,'#f3cf8a');q.addColorStop(1,c||'#c08a50');g.fillStyle=q;g.fillRect(x0-1,y0-1,x1-x0+2,y1-y0+2);
  (o.folds||[]).forEach(a=>{const L=W.layer(()=>stk(SO(a),7,'rgba(140,82,44,.6)'));W.put(L,{blur:2,op:'multiply'})});if(sha){const L=W.layer(sha);W.tint(L,'#3a2024',1);W.put(L,{a:.9,blur:.35})}g.restore();ink(p,1)};
W.umb=(x,y,s,c,a)=>tf(x,y,s,()=>{cord(SO([0,-.05,.01,.34,.05,.42,.12,.4]),.03,'#8a6a48');const p=SP([-.62,.0,-.5,-.26,-.2,-.46,.02,-.5,.24,-.45,.52,-.24,.62,.0,.42,-.07,.2,-.0,.0,-.07,-.21,.0,-.42,-.06],.9);cel(p,c,{sd:.06,lw:.95});[[-.21,-.02,-.14,-.3,.01,-.49],[.2,-.02,.16,-.3,.03,-.49]].forEach(q=>stk(SO(q),.55,sh(c,.28)));cord(PL([.01,-.5,.01,-.6],1),.025,'#8a6a48')},a||0);
// a creature of the game, smaller, its outline as wide as everybody's
W.foeS=(k,x,y,s,face,o,f)=>{const so=OLW;OLW=so/s;try{tf(x,y,s,()=>W.foe(k,0,0,face,o,f))}finally{OLW=so}};
W.hat=(x,y,s,a)=>tf(x,y,s,()=>{cel(SP([-.62,.02,-.45,-.08,.0,-.11,.45,-.08,.62,.03,.3,.1,-.3,.1]),'#d9b878',{sd:.035,lw:.95});cel(SP([-.32,-.06,-.32,-.3,-.18,-.44,.1,-.46,.3,-.32,.33,-.06,.0,.0]),'#dfc083',{sd:.05,lw:.95});cel(RPB([-.335,-.17,.335,-.18,.34,-.06,.0,-.01,-.335,-.06],.03,.01,3),'#a84a3e',{sd:.015,lw:.75})},a||0);
W.pic('m_hall',{w:10.4,h:14.4,u:50,olw:.89},()=>{const T='#7d7468';
  W.all(W.lg(0,0,0,14.4,[[0,'#0f3340'],[.3,'#1f5b67'],[.65,'#35807f'],[.9,'#2c6f74'],[1,'#1d4f59']]));W.glow(3,1.2,6,'#a6e6d2',.55,1.5);
  // far away: more of the village than one can count
  W.put(W.tint(W.layer(()=>{[[.6,15,1.5,5,3],[3.3,15,1.5,9.4,8],[6.8,15,1.3,12.2,14],[10,15,1.6,10.2,17]].forEach(a=>W.pillar(...a));W.bridge(3.7,8.1,6.3,7.4,.3,3,{h:.3});W.bridge(7.2,5.2,9.6,5.9,.35,4,{h:.3})}),[[0,'#1f5764'],[.6,'#2f767c'],[1,'#3d8a86']],.87));
  {const R=mulb(12);[[3.2,6.4],[3.55,7.2],[3.1,8.5],[3.5,9.6],[3.15,10.7],[6.7,3.6],[6.95,4.6],[6.6,5.7],[6.9,6.7],[6.65,8.2],[9.7,5.4],[10.1,6.3],[9.75,7.3],[10.05,8.4],[.55,11],[.8,12.2],[.35,12.6]].forEach(([x,y])=>W.eye(x,y,.075+R()*.035,'#eec07a',.15))}
  W.mist(9.5,4,'#5aa89f',.32,4,8);W.beam(2.85,-.2,13.4,.95,2.7,-.15,'#d8f6de',.46);
  // the two big houses: rock pillars in which people have carved their rooms
  const mid=W.layer(()=>{
    W.pillar(5.35,14.8,2.5,8.0,41,T);W.pillar(8.55,14.8,2.9,10.9,36,T);
    W.hat(5.35+.06,6.97,1.12,-.08);W.umb(8.55+.1,4.05,1.35,'#c05a56',.06);
    // pipes: all of the smoke leans one way
    W.pipe(4.75,8.25,.62,.13);W.pipe(9.25,6.35,.75,.14);
  });
  const L0=[[2.8,1.5,5.2,'#d6f0da',.55]],WN=[[5.0,12.2,.34,.44],[5.75,11.2,.36,.46],[4.95,10.3,.34,.44],[5.6,9.25,.36,.46],[5.2,8.2,.3,.4],[8.0,12.1,.36,.48],[9.1,11.6,.4,.5],[8.3,10.7,.36,.46],[9.0,9.6,.36,.48],[8.25,8.9,.34,.44],[8.75,7.75,.38,.48],[8.4,6.6,.34,.44],[8.75,5.6,.32,.42]];
  WN.forEach(([x,y])=>L0.push([x,y-.2,1.15,'#ffcf8c',.62]));L0.push([5.6,6.7,1.5,'#ffe0b0',.55],[8.7,3.9,1.7,'#ffd8b0',.75]);L0.push([5.4,13.3,1.4,'#ffcf8c',.5],[8.6,13.2,1.5,'#ffcf8c',.5],[6.9,8.6,1.9,'#ffc678',.8]);
  W.lit(mid,[[0,'#2e6a74'],[.5,'#347078'],[1,'#2b6068']],L0);W.put(mid);
  WN.forEach(([x,y,w,h],i)=>{W.glow(x,y-h*.5,.95,'#ffb458',.3);W.win(x,y,w,h,i===3?{who:()=>W.head(x-.03,y-.02,.4,1,'#a84a3e')}:i===6?{who:()=>W.head(x+.03,y-.02,.42,-1,'#5d7a8c',{yawn:1})}:i===10?{lit:true,c0:'#e9a85c',c1:'#c98548',bare:1,who:()=>{for(let k=0;k<4;k++)stk(SO([x-.16+k*.11,y-.5,x-.17+k*.11,y]),.6,'#a86a3c')}}:{})});
  const wood=W.layer(()=>{
    // level floors
    W.deck(2.75,4.6,11.55,3,{br:[[4.55,-1]]});W.deck(.1,1.75,10.75,17,{br:[[.35,1]]});W.deck(9.45,10.6,5.6,19);W.ladder(9.85,5.65,7.95,.28,4);W.deck(6.05,7.75,9.75,5,{br:[[6.0,1],[7.8,-1]]});W.deck(9.0,10.7,8.0,9,{br:[[8.95,1]]});W.deck(6.35,7.5,12.35,13,{br:[[6.3,1],[7.55,-1]]});
    // what the valley has lost hangs here as steps: a shutter, an old door
    [[1.66,1.0],[2.26,1.2]].forEach(([x,t])=>cord(PL([x,-.3,x+.02,5.2],1),.026,'#a88c5c'));W.deck(1.54,2.4,5.25,21);cord(PL([3.72,-.3,3.74,4.3],1),.026,'#a88c5c');cord(PL([4.7,-.3,4.68,4.3],1),.026,'#a88c5c');
    {const d=RPB([3.55,4.28,4.88,4.26,4.88,4.42,3.55,4.44],.02,.01,4);cel(d,'#8a5a44',{sd:.03,lw:.9});[3.85,4.2,4.55].forEach(x=>stk(PL([x,4.28,x+.01,4.43],1),.5,'#5e3a2c'));cel(CIR(4.7,4.25,.04),'#d0a050',{sd:0,lw:.6})}
    W.ladder(7.05,9.8,12.3,.3,6);W.ladder(3.95,11.6,13.75,.3,8);
    W.door(5.25,13.75,.52,.86,'#7a5a44');W.door(8.6,13.75,.56,.92,'#5f6d74');
  });
  W.lit(wood,[[0,'#5f979a'],[.5,'#649a98'],[1,'#4f8a8c']],[[2.8,1.5,5.2,'#e6f4da',.6],[6.9,8.6,2.2,'#ffcf88',.8],[5.4,13.3,1.4,'#ffcf8c',.6],[8.6,13.2,1.5,'#ffcf8c',.6],[9.8,7.6,1.5,'#ffcf8c',.5]]);W.put(wood);
  // the washing between the two houses, lamps behind it, and whoever stands there
  cord(SO([5.95,6.9,6.9,7.12,8.05,6.75]),.028,'#c9b083');W.glow(6.9,8.7,1.7,'#ffc070',.5);
  const shR=(x,y,s,f)=>tf(x,y,s,()=>{g.scale(f,1);W.potRat({mild:1})});
  W.sheet([6.22,6.99,6.6,7.06,6.95,7.1,7.35,7.07,7.32,8.1,7.38,9.2,7.0,9.45,6.6,9.32,6.2,9.42,6.25,8.2],[6.85,9.0,1.9],()=>shR(6.62,9.55,1.28,-1),'#b9824a',{folds:[[6.48,7.05,6.43,7.9,6.52,8.8],[7.1,7.1,7.15,7.9,7.05,8.7]]});
  W.sheet([7.45,7.03,7.75,6.95,8.0,6.8,8.02,7.7,7.96,8.5,7.7,8.62,7.45,8.55,7.43,7.8],[7.5,8.8,1.6],null,'#a9784c',{folds:[[7.7,7.0,7.72,7.8,7.68,8.4]]});
  [[6.27,6.98],[6.76,7.08],[7.3,7.07],[7.48,7.02],[7.98,6.8]].forEach(([x,y],i)=>W.peg?W.peg(x,y+.02,.42,(i%3-1)*.12):0);
  // the lamp and the little fellow the big shadow belongs to
  const act=W.layer(()=>{lantern(7.5,9.3,.8,true);tf(7.78,9.7,.52,()=>{g.scale(-1,1);W.potRat({mild:1})});
    // rats who have seen him: over the roofs and down the ladder
    W.foeS('rat',4.1,11.5,.74,-1,{walk:1.2});W.pot(3.8,11.07,.62,-.08,1);W.foeS('rat',9.5,7.95,.7,-1,{walk:2.6});W.pot(9.22,7.54,.6,-.1,2);
    // the bucket of the well, and the hen in it
    cord(PL([2.85,-.2,2.85,6.45],1),.035,'#c9b083');tf(2.85,7.1,.46,()=>{const b=new Path2D();b.moveTo(-.95,.05);b.bezierCurveTo(-.95,-1.0,-.5,-1.4,0,-1.42);b.bezierCurveTo(.5,-1.4,.95,-1.0,.95,.05);cord(b,.07,'#747a82');W.kibble(.95,1.15,5);W.kibbleRim(.95)});
    tf(2.8,6.98,1,()=>{g.save();g.beginPath();g.rect(-1,-1,2,1.03);g.clip();chicken(0,.2,.66,.7,1);g.restore()});
    // the street below: a basket that catches whoever falls, barrels, a neighbour on his way to complain
    // a big washing basket: whoever falls lands in it
    tf(2.55,13.8,1.12,()=>{
      // one crumpled heap of washing, its pieces told apart by their folds
      const h=RPB([-.5,-.3,-.47,-.52,-.36,-.6,-.27,-.56,-.16,-.72,-.02,-.78,.08,-.69,.19,-.74,.33,-.62,.42,-.6,.5,-.43,.49,-.3],.05,.01,6);inkSil(h,.95);fl(h,'#e6dcc4');g.save();g.clip(h);
      fl(PL([-.02,-.85,.08,-.69,.0,-.5,.14,-.38,.1,-.2,-.24,-.2,-.2,-.42,-.1,-.6]),'#b85e4c');fl(PL([.19,-.8,.6,-.7,.6,-.2,.3,-.2,.34,-.42,.22,-.56]),'#7d9cb0');
      [[-.02,-.8,-.1,-.6,-.21,-.42,-.24,-.24],[.08,-.7,.0,-.5,.14,-.38,.1,-.22],[.2,-.76,.22,-.56,.34,-.42,.3,-.24]].forEach(a=>stk(SO(a),.8));[[-.38,-.56,-.32,-.44,-.36,-.32],[-.27,-.54,-.24,-.46],[.4,-.58,.42,-.44],[-.06,-.62,-.1,-.44]].forEach(a=>stk(SO(a),.5,'rgba(60,44,34,.55)'));g.restore();
      const b=SP([-.56,-.4,-.5,-.06,-.34,.02,.34,.02,.5,-.06,.56,-.4,.0,-.32]);cel(b,'#b48d58',{sd:.07,lw:1});g.save();g.clip(b);[[-.42,-.34],[-.24,-.2],[-.06,-.05],[.13,.1],[.32,.27],[.48,.4]].forEach(([a,c])=>stk(SO([a,-.42,c,.04]),.5,'#83623a'));[-.24,-.1].forEach(y=>stk(SO([-.56,y,.0,y+.07,.56,y]),.5,'#83623a'));g.restore();ink(b,1);
      cel(SP([-.6,-.42,-.3,-.35,.0,-.33,.3,-.35,.6,-.42,.6,-.34,.3,-.27,.0,-.25,-.3,-.27,-.6,-.34]),'#c79f66',{sd:.02,lw:.85});
      // one sock has got away
      tf(-.44,-.34,1,()=>{cel(SP([-.06,-.04,.05,-.05,.05,.12,.13,.2,.08,.27,-.04,.24,-.07,.14]),'#d8c48c',{sd:.02,lw:.75});stk(PL([-.06,.0,.05,-.01],1),.5,'#a34c3e')},.12)});
    barrel(6.35,13.76,.95);sack(6.8,13.78,.8);W.mole(7.35,13.76,.62,{it:'candle',cap:'#7a8a4e',sh:'#b9c0b4'});W.mole(4.6,13.76,.62,{it:'pillow',cap:'#b8523e',sh:'#e0d2ae'})});
  W.lit(act,[[0,'#4a8a8e'],[.6,'#3f7a80'],[1,'#356a72']],[[2.8,3,4.2,'#e8f6d8',.75],[2.8,7,1.8,'#e8f6d8',.6],[7.5,9.2,1.6,'#ffd898',.95],[7.4,13.3,1.2,'#ffcf8c',.7],[4.3,11.2,1.4,'#d8c9a0',.4],[9.9,7.6,1.3,'#ffcf8c',.6],[2.5,13.3,1.5,'#d8e6c8',.6]]);W.put(act);
  W.glow(7.5,9.12,.8,'#ffd080',.5);W.glow(7.6,13.45,.5,'#ffd080',.4);
  W.smoke(4.75,7.5,2.4,.24,'#9cc8bc',.36,3,.5);W.smoke(9.25,5.45,2.6,.26,'#9cc8bc',.34,5,.5);
  W.mist(13.9,1.6,'#5fb0a6',.34,9,8);
  [[3.1,3.6,.9,.6],[2.5,5.1,1,-.5],[3.35,9.2,.8,1.9],[2.6,10.6,.9,.2],[2.9,12.6,.8,-1.1]].forEach(([x,y,s,a])=>W.leaf(x,y,s*.95,a,'#c89a48'));W.dust(50,'#e0f6e0',5,{box:[1.7,.5,4.2,13],a:.5,r:.016})});
})();1
