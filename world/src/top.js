// the strip on top of the map: the real valley (a photograph of the game), and what is new in it: the hollow tree, the well, the miner's hut with his garden and the post. Everything in the valley's own units, feet at y 0
(()=>{const W=window.W1;
W.turnip=(x,y,s,seed)=>tf(x,y,s,()=>{const R=mulb(seed);[[-.09,-.24,-.5],[.02,-.3,.02],[.12,-.22,.5]].forEach(([a,b,q],i)=>{const p=SP([0,-.05,a*.5-.035,b*.55,a-.03,b-.03,a+.04,b,a*.6+.05,b*.45]);cel(p,i===1?'#7c9a4a':'#6c8a40',{sd:.02,lw:.7})});
  const b=SP([-.1,.02,-.115,-.05,-.05,-.1,.05,-.1,.115,-.05,.1,.02,0,.05]);cel(b,'#e6d9c4',{sd:.03,lw:.8});g.save();g.clip(b);fl(SP([-.13,-.04,-.06,-.12,.06,-.12,.13,-.04,.05,-.055,-.05,-.05]),'#a8627c');g.restore();ink(b,.8)});
W.post=(x,y,h,a,o)=>tf(x,y,1,()=>{o=o||{};const p=OPL([-.085,.0,-.09,-h*.5,-.082,-h+.04,-.05,-h-.02,.05,-h-.03,.088,-h+.03,.085,-h*.45,.09,.0]);p.closePath();p._bb=[-.09,-h-.03,.09,0];cel(p,'#a9774a',{sd:.045,lw:1});stk(SO([-.02,-.06,-.03,-h*.42,-.01,-h*.8]),.4,sh('#a9774a',.2));stk(SO([.035,-h*.2,.03,-h*.55]),.4,sh('#a9774a',.2));
    // its head, frayed by all the blows
    cel(SP([-.1,-h+.05,-.115,-h-.02,-.05,-h-.055,.04,-h-.06,.11,-h-.03,.1,-h+.045,.0,-h+.06]),'#c79a68',{sd:.015,lw:.85})},a);
W.hutArt=()=>{const wd='#96683f',R=mulb(4);
  // the stove pipe, bent, behind the roof
  cord(SO([.62,-1.75,.64,-2.32]),.12,'#6d7486');cel(RPB([.53,-2.42,.76,-2.43,.75,-2.33,.54,-2.32],.015,.004,3),'#4d5566',{sd:.01,lw:.8});
  // the wall, on a row of stones
  stoneRows(-.92,-.2,.96,.02,31,{rows:1,w:.4});
  const wall=OPL([-.86,-.18,-.9,-1.3,.93,-1.32,.9,-.18]);wall.closePath();wall._bb=[-.9,-1.32,.93,-.18];inkSil(wall,1);g.save();g.clip(wall);planksFit(-.92,-1.36,.95,-.14,wd,17,8);g.restore();ink(wall,1);
  // gable: boards, and an old cart wheel for a window
  const gab=OPL([-1.02,-1.28,.03,-2.12,1.06,-1.31]);gab.closePath();gab._bb=[-1.02,-2.12,1.06,-1.28];inkSil(gab,1);g.save();g.clip(gab);planksFit(-1.1,-2.2,1.1,-1.2,'#a87848',9,9);g.restore();ink(gab,1);
  // the old frame of a gallery stands before it: that is how a miner builds
  plank(-.8,-.12,-.76,-1.36,.17,'#b07b48',{lw:1});plank(.82,-.12,.78,-1.38,.17,'#a9743f',{lw:1});plank(-1.0,-1.3,1.04,-1.34,.17,'#b9834c',{lw:1});lash(-.77,-1.31,.7,.22,.13,3);lash(.79,-1.33,-.7,.22,.13,3);
  tf(.03,-1.66,1,()=>{cel(CIR(0,0,.2),'#6d7280',{sd:.03,lw:1});fl(CIR(0,0,.15),'#ffd98c');stk(CIR(0,0,.15),.7);for(let i=0;i<3;i++)tf(0,0,1,()=>plank(0,-.16,0,.16,.036,'#6d7280',{sd:.01,lw:.6}),i*Math.PI/3+.2);cel(CIR(0,0,.045),'#8a8f9b',{sd:.01,lw:.7})});
  // the roof: two slopes of old shingles, one patched with a board
  [[-1]].forEach(()=>{const L=OPL([-1.28,-1.15,-1.2,-1.33,.02,-2.33,.03,-2.12,-1.12,-1.13]);L.closePath();L._bb=[-1.28,-2.33,.03,-1.13];cel(L,'#7d5238',{sd:.05,lw:1});const Q=OPL([1.32,-1.18,1.22,-1.36,.02,-2.33,.03,-2.12,1.15,-1.15]);Q.closePath();Q._bb=[.02,-2.33,1.32,-1.15];cel(Q,'#6f4731',{sd:.05,lw:1});
    [.22,.43,.65,.85].forEach((u,i)=>{const X=lerp(.02,-1.22,u),Y=lerp(-2.33,-1.31,u);stk(PL([X,Y,X+.07,Y+.17],1),.6,sh('#7d5238',.28))});[.2,.38,.62,.83].forEach((u,i)=>{const X=lerp(.02,1.24,u),Y=lerp(-2.33,-1.35,u);stk(PL([X,Y,X-.06,Y+.17],1),.6,sh('#6f4731',.28))});
    tf(-.66,-1.68,1,()=>{cel(RPB([-.19,-.07,.19,-.08,.18,.06,-.18,.07],.015,.01,5),'#b98a56',{sd:.02,lw:.8});[-.13,.13].forEach(x=>fl(CIR(x,0,.014),OUT))},-.69)});
  // the door, and a lantern that burns for whoever comes home late
  const d=OPL([-.42,-.16,-.43,-1.02,.18,-1.03,.17,-.16]);d.closePath();d._bb=[-.43,-1.03,.18,-.16];inkSil(d,.95);g.save();g.clip(d);planksFit(-.45,-1.06,.2,-.12,'#7f4a34',23,4);plank(-.44,-.86,.2,-.85,.09,'#6d3f2c',{lw:.7});plank(-.44,-.36,.2,-.35,.09,'#6d3f2c',{lw:.7});g.restore();ink(d,.95);cel(CIR(.08,-.6,.035),'#d0a050',{sd:.01,lw:.7});
  cel(RPB([-.52,-.16,.27,-.17,.31,-.0,-.56,.01],.03,.01,12),'#9c8f7c',{sd:.03,lw:.9});
  cord(PL([.42,-1.2,.42,-1.05],1),.025,'#6d7280');lantern(.42,-.93,.72,true);
  // firewood under the roof's edge
  [[.5,-.24],[.66,-.235],[.58,-.36],[.52,-.09],[.68,-.1]].forEach(([x,y],i)=>{cel(CIR(x,y-.02,.076-.006*(i%2)),['#c79a68','#b98a5a','#d0a673'][i%3],{sd:.02,lw:.75});stk(CIR(x+.005,y-.018,.033),.4,sh('#c79a68',.2))})};
W.wellArt=()=>{
  // posts and roof
  plank(-.56,-.5,-.52,-1.62,.12,'#a9774a',{lw:.95});plank(.56,-.5,.52,-1.62,.12,'#9d6c42',{lw:.95});
  plank(-.62,-1.27,.7,-1.28,.1,'#b98a56',{lw:.9});for(let i=0;i<5;i++)cord(SO([-.13+i*.065,-1.34,-.115+i*.065,-1.27,-.12+i*.065,-1.21]),.045,'#c2a874');
  cord(SO([.7,-1.28,.84,-1.28,.86,-1.1,.96,-1.09]),.034,'#6f747b');cord(PL([-.02,-1.22,-.02,-.62],1),.034,'#c2a874');
  // the bucket hangs in its mouth
  const rim=(y,ry)=>{const p=new Path2D();p.ellipse(0,y,.66,ry,0,0,TAU);p.closePath();p._bb=[-.66,y-ry,.66,y+ry];return p};
  cel(rim(-.56,.15),'#a3967f',{sd:.02,lw:1});const h=new Path2D();h.ellipse(0,-.555,.5,.1,0,0,TAU);h.closePath();fl(h,'#1f2a2c');stk(h,.8);g.save();g.beginPath();g.rect(-1,-2,2,1.47);g.clip();tf(-.02,-.42,1,()=>{cord(SO([-.13,-.12,-.1,-.26,.0,-.3,.1,-.26,.13,-.12]),.022,'#747a82');cel(RPB([-.17,-.14,.17,-.14,.14,.14,-.14,.14],.02,.01,3),'#9b7048',{sd:.03,lw:.85})});g.restore();
  // its wall of fitted stones, in front
  const w=OPL([-.66,-.55,-.64,.02,.64,.02,.66,-.55]);const P=new Path2D();P.moveTo(-.66,-.56);P.bezierCurveTo(-.6,-.37,.6,-.37,.66,-.56);P.lineTo(.64,.0);P.quadraticCurveTo(0,.06,-.64,.0);P.closePath();P._bb=[-.66,-.56,.66,.06];inkSil(P,1);g.save();g.clip(P);fl(P,'#5b5044');stoneRows(-.68,-.46,.68,.05,57,{rows:3,w:.3});g.restore();ink(P,1);
  // the little roof
  const rf=OPL([-.86,-1.52,-.52,-2.02,.5,-2.04,.88,-1.55]);rf.closePath();rf._bb=[-.86,-2.04,.88,-1.52];tiles(rf,'#8a5642',-.9,-2.05,.9,-1.5,.17,.24,7);ink(rf,1);plank(-.9,-1.51,.92,-1.54,.06,'#6f4a30',{lw:.8})};
W.pic('m_top',{w:33.3,h:6.94,u:50,olw:.89},()=>{const S=.807,Y=4.87;g.drawImage(W.img.valley,0,0,33.3,6.94);
  // the hollow in the apple tree: something down there glows, and a cap looks out
  tf(13.52,Y-.02,S,()=>{const h=SP([-.13,-.62,-.16,-.86,-.06,-1.05,.08,-1.03,.15,-.84,.12,-.63,0,-.57]);fl(h,'#1c2a2c');g.save();g.clip(h);const q=g.createRadialGradient(0,-.55,0,0,-.6,.42);q.addColorStop(0,'rgba(150,240,210,.95)');q.addColorStop(1,'rgba(120,220,200,0)');g.fillStyle=q;g.fillRect(-.4,-1.2,.8,.8);tf(.0,-.52,.62,()=>mushroom(0,0,1));g.restore();stk(h,1)});
  tf(15.02,Y,S*.98,W.wellArt);
  // the garden: a row of turnips, a fence, one gap in it, and in the gap the post that will not stay down
  tf(30.4,Y,S,()=>{const F=(x,h,s)=>plank(x,.03,x+(s||0),-h,.13,mix('#c79a68','#b3824f',(x*7%1+1)%1),{lw:.9});
    const bed=SP([-1.62,.05,-1.5,-.08,-1.0,-.12,-.4,-.08,-.3,.06]);cel(bed,'#7a4d30',{sd:.04,lw:.85});[[-1.36,.96],[-1.03,1.12],[-.68,.98]].forEach(([x,s],i)=>W.turnip(x,-.1,s,i+3));
    // the fence behind the bed
    plank(-1.72,-.3,-.3,-.32,.08,'#b98a56',{lw:.8});plank(.3,-.33,.78,-.31,.08,'#b98a56',{lw:.8});F(-1.62,.52,.02);F(-1.18,.56,-.02);F(-.76,.5,.01);F(-.34,.57,.02);F(.42,.55,-.02);F(.74,.5,.01);
    // the post: half out again, the earth still flying
    const hole=ELL(.03,.03,.2,.055);fl(hole,'#2a1a14');stk(hole,.7);W.post(.03,.04,.98,.07);
    cel(SP([-.32,.09,-.26,.0,-.12,-.03,-.06,.04,.02,.075,.12,.04,.2,-.02,.33,.03,.36,.1]),'#8a5636',{sd:.03,lw:.85});[[-.24,-.3,.035],[.3,-.38,.045],[-.16,-.5,.028],[.36,-.16,.03]].forEach(([x,y,r])=>cel(EL(x,y,r*1.2,r),'#8a5636',{sd:.01,lw:.65}))});
  tf(32.13,Y,S,W.hutArt);W.smoke(32.68,Y-1.98,1.5,.12,'#d8d2c0',.5,3,.35);
  chicken(29.6,Y+.17,.62,.7,1);
});
})();1
