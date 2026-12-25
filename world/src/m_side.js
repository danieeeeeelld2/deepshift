// the map: the places round the hall. Each fills its box; the map cuts its hole
(()=>{const W=window.W1;
const coin=(x,y,r,a,c)=>tf(x,y,1,()=>{const p=new Path2D();p.ellipse(0,0,r,r*.55,0,0,TAU);p.closePath();p._bb=[-r,-r,r,r];cel(p,c||'#d8a83e',{sd:r*.25,lw:.6});stk(ELL(0,-r*.03,r*.62,r*.32),.35,'#8a6420')},a);
/* ---- the rats' nest under the Vault ---- */
W.pic('m_nest',{w:4.8,h:5,u:50,olw:.89},()=>{W.all(W.lg(0,0,0,5,[[0,'#241d1c'],[.5,'#4a3a26'],[1,'#5c4526']]));
  const back=W.layer(()=>{W.rock(rectP(-.2,-.2,5.2,5.4),'#8a7458',71,{bb:[-.2,-.2,5.2,5.4],noink:1,stones:.25,st:.9});W.root([3.4,-.1,3.5,.6,3.3,1.1],.1);W.root([4.2,-.1,4.1,.5],.08)});W.lit(back,[[0,'#3a3030'],[1,'#5a4630']],[[2.4,3.4,2.9,'#ffd27a',.75],[4.0,2.4,1.5,'#ffc070',.6]]);W.put(back);
  const L=W.layer(()=>{const R=mulb(6),F=4.55;
    // the heap: everything the rats have carried here in a hundred years
    const top=x=>F-.15-1.25*Math.exp(-(((x-1.9)/1.15)**2))-.35*Math.exp(-(((x-3.5)/.5)**2))+Math.max(0,x-3.75)*.75;const M=[];for(let x=-.2;x<=5;x+=.2)M.push(x,top(x)+(R()-.5)*.05);const hp=PL([...M,5,5.4,-.2,5.4],1);hp.closePath();hp._bb=[-.2,2.8,5,5.4];cel(hp,'#b98a34',{sd:.12,lw:1});
    g.save();g.clip(hp);for(let i=0;i<250;i++){const x=R()*5,y=top(x)+.04+R()*R()*1.6;coin(x,y,.075+R()*.04,(R()-.5)*1.2,['#e0b148','#cf9c38','#e8c264','#c98f34'][R()*4|0])}g.restore();ink(hp,1);
    // what sticks out of it
    tf(.62,top(.62)+.1,1,()=>{cord(PL([0,0,-.12,-.72],1),.05,'#c9a24a');[-.2,.0,.18].forEach((d,i)=>{cord(SO([-.12,-.66,-.12+d*.6,-.6,-.12+d,-.78]),.035,'#c9a24a');fl(RPB([-.145+d,-.78,-.095+d,-.78,-.1+d,-.95,-.14+d,-.95],.01,.01,i),'#eadfc4');fl(EL(-.12+d,-1.02,.025,.055),'#ffe08a')})});
    tf(3.0,top(3.0)+.12,1,()=>{const p=RPB([-.3,-.62,.26,-.7,.32,-.12,-.24,-.04],.02,.02,3);cel(p,'#a0713c',{sd:.04,lw:.95});fl(RPB([-.21,-.54,.19,-.6,.23,-.2,-.17,-.13],.01,.01,4),'#6f8f8a');stk(RPB([-.21,-.54,.19,-.6,.23,-.2,-.17,-.13],.01,.01,4),.6);fl(CIR(.0,-.36,.07),'#d8b48c')},.12);
    0&&tf(4.15,F-.02,1,()=>{cel(SP([-.14,.0,-.15,-.34,-.13,-.5,.1,-.5,.1,-.24,.3,-.16,.34,-.02,.2,.02]),'#6d4a34',{sd:.04,lw:.9});stk(SO([-.02,-.42,.09,-.4]),.5,'#c9a878');stk(SO([-.02,-.33,.09,-.31]),.5,'#c9a878')});
    cord(SO([2.32,top(2.3)+.05,2.42,top(2.3)-.42]),.03,'#b9bec4');cel(EL(2.45,top(2.3)-.5,.07,.1,.25),'#b9bec4',{sd:.015,lw:.75});
    // the family, asleep on it in one heap
    W.ratNap(1.45,top(1.45)+.12,.78,1);W.ratNap(2.12,top(2.1)+.1,.74,-1,{fur:'#8a7450'});W.ratNap(1.78,top(1.8)-.2,.7,1,{fur:'#6d6258',pot:0});W.ratNap(3.52,top(3.5)+.08,.7,-1,{fur:'#75685c'});
    // the one who should be on guard
    tf(4.3,F-.42,.001,()=>{});
  });
  W.lit(L,'#5e4c3a',[[.5,2.8,2.0,'#ffd88c',.9],[2.2,3.2,2.4,'#ffe0a0',.75],[4.0,3.2,1.7,'#ffc880',.6]]);W.put(L);W.glow(.5,3.0,1.1,'#ffc868',.45);W.glow(2.4,3.6,2.4,'#ffb84a',.16);
  [[1.0,3.75],[2.75,3.6],[2.1,4.2],[3.4,4.25]].forEach(([x,y],i)=>{const r=.1+.03*(i%2);fl(PL([x,y-r,x+r*.18,y-r*.18,x+r,y,x+r*.18,y+r*.18,x,y+r,x-r*.18,y+r*.18,x-r,y,x-r*.18,y-r*.18]),'#fff2c0')});
  // z z, a rat's own way
  W.dust(18,'#ffe0a0',4,{box:[.2,.6,4.6,3.4],a:.45,r:.016})});
/* ---- the bakery under the Forge ---- */
W.ember=(x,y,r)=>{W.glow(x,y,r*4,'#ff8a30',.5);fl(EL(x,y,r,r*.85),'#ffd070');stk(EL(x,y,r,r*.85),.4,'#8a3418')};
W.loaf=(x,y,s,k)=>tf(x,y,s,()=>{k=k||0;const c=['#c98f4e','#b87a3e','#d6a35e'][k%3];if(k%3===1){cel(SP([-.13,.0,-.15,-.09,-.06,-.16,.06,-.16,.15,-.09,.13,.0]),c,{sd:.025,lw:.8});stk(SO([-.05,-.13,.03,-.06]),.5,'#7a4a24');stk(SO([.03,-.14,.09,-.07]),.5,'#7a4a24')}else{cel(SP([-.24,.0,-.25,-.08,-.12,-.15,.12,-.15,.25,-.08,.24,.0]),c,{sd:.03,lw:.8});[-.11,.01,.13].forEach(a=>stk(SO([a-.03,-.13,a+.03,-.04]),.5,'#7a4a24'))}});
W.pic('m_bakery',{w:6.6,h:6,u:50,olw:.89},()=>{const F=5.35;W.all('#2a1512');
  const back=W.layer(()=>{W.all('#6d5a52');stoneRows(-.2,-.2,6.8,F+.2,19,{rows:11,w:.62,cols:['#8d7468','#7f685e','#97806f']});fl(rectP(-.2,F,6.8,6.4),'#5a473c')});W.lit(back,[[0,'#2a1614'],[.7,'#4a2418'],[1,'#3a1c14']],[[1.55,3.9,3.6,'#ff9a48',1],[4.9,2.2,2.5,'#ff8a3c',.55],[5.6,4.6,1.8,'#ffb060',.35]]);W.put(back);
  const L=W.layer(()=>{
    // the oven: a dome of clay with a mouth full of fire
    const D=SP([.1,F,.05,F-1.5,.5,F-2.5,1.55,F-2.95,2.6,F-2.5,3.05,F-1.5,3.0,F]);cel(D,'#a8694a',{sd:.16,dx:-.3,lw:1.05});g.save();g.clip(D);[[.35,F-1.9,.9,F-2.4],[2.3,F-2.45,2.75,F-1.8],[.25,F-.6,.5,F-.55],[2.6,F-.75,2.85,F-.7]].forEach(a=>stk(SO(a),.5,'#7a4632'));g.restore();
    const mo=(m)=>{const p=new Path2D();p.moveTo(.78-m,F-.62);p.lineTo(.78-m,F-1.25);p.bezierCurveTo(.78-m,F-2.05-m,2.32+m,F-2.05-m,2.32+m,F-1.25);p.lineTo(2.32+m,F-.62);p.closePath();p._bb=[.78-m,F-2.05-m,2.32+m,F-.62];return p};cel(mo(.15),'#8d7468',{sd:.05,lw:1});for(let i=0;i<9;i++){const a=Math.PI*(1-(i+.5)/9),x=1.55+Math.cos(a)*.86,y=F-1.22-Math.sin(a)*.72;stk(PL([x-Math.cos(a)*.08,y+Math.sin(a)*.08,x+Math.cos(a)*.07,y-Math.sin(a)*.07],1),.6)}
    plank(.55,F-.55,2.55,F-.56,.14,'#8f8478',{lw:.95});
    // a table with what is done
    plank(3.66,F-.06,3.61,F-.72,.09,'#7d5a3e',{lw:.85});plank(4.36,F-.06,4.41,F-.72,.09,'#7d5a3e',{lw:.85});plank(3.45,F-.74,4.58,F-.76,.12,'#a5764e',{lw:.95});W.loaf(3.74,F-.8,.9,0);W.loaf(4.24,F-.8,1,1);W.loaf(3.98,F-.94,.9,2);
    // shelves on the wall
    [[5.35,2.75,1.0],[2.25,1.5,1.15]].forEach(([x,y,w],j)=>{plank(x,y,x+w,y-.01,.08,'#8f6a48',{lw:.85});for(let i=0;i<4-j;i++)W.loaf(x+.2+i*.3,y-.05,.62,i+j)});
    cord(SO([4.0,-.3,4.02,1.6,3.98,2.9]),.035,'#c9b083');tf(4.0,2.75,1,()=>{g.rotate(Math.PI/2);W.foeS('rat',.0,.2,.62,1,{walk:1.1})});W.loaf(4.03,3.42,.8,1);sack(6.4,F,1.1);
    // the bakers
    W.mole(5.66,F,.86,{f:-1,cap:'paper',apron:1,sh:null,it:'pan',awake:1,look:-.18});W.mole(2.95,F+.02,.78,{f:-1,cap:'#a84a3e',sh:'#cdbf9f',apron:1,awake:1,it:null,hx:.42,hy:-.5});
    cord(PL([2.75,F-.42,1.75,F-.86],1),.035,'#b98a56');cel(SP([1.86,F-.83,1.72,F-.96,1.42,F-1.0,1.36,F-.9,1.5,F-.8,1.74,F-.76]),'#b98a56',{sd:.02,lw:.85});W.loaf(1.58,F-.93,.85,0)});
  W.lit(L,[[0,'#4a2a22'],[1,'#5c3524']],[[1.55,F-1.1,2.5,'#ffb060',1.1],[4.9,2.6,1.9,'#ffa050',.65],[5.1,F-1,1.5,'#ffc890',.55],[3.9,F-.9,1.3,'#ffd098',.5]]);W.put(L);
  {const p=new Path2D(),Y=F-.62;p.moveTo(.78,Y);p.lineTo(.78,Y-.63);p.bezierCurveTo(.78,Y-1.43,2.32,Y-1.43,2.32,Y-.63);p.lineTo(2.32,Y);p.closePath();g.save();g.clip(p);fl(p,W.lg(0,Y-1.4,0,Y,[[0,'#8a2c14'],[.5,'#f07a2c'],[1,'#ffd070']]));const R=mulb(3);for(let i=0;i<9;i++){const x=.85+i*.17+R()*.05,h=.35+R()*.45;fl(SP([x-.1,Y+.02,x-.09,Y-h*.4,x+(R()-.5)*.08,Y-h,x+.09,Y-h*.45,x+.1,Y+.02]),i%2?'#ffb84a':'#ff9a38')}W.loaf(1.2,Y-.02,.9,1);W.loaf(1.95,Y-.02,.95,0);g.restore();stk(p,1)}
  W.glow(1.55,F-1.1,2.6,'#ff8a34',.5);
  // the smith strikes, and it rains embers
  W.beam(4.95,-.1,3.9,.5,1.3,0,'#ff9a48',.28);const R=mulb(9);for(let i=0;i<17;i++){const u=i/16,x=4.95+(R()-.5)*(.4+.9*u);W.ember(x,.15+u*3.5,.022+R()*.022)}W.ember(4.72,3.9,.035);W.ember(4.85,3.98,.03);
  W.vig(.35,'#160806')});
/* ---- the Glowcaps under the potion shop ---- */
W.cap2=(x,y,w,h,st,c,o)=>{o=o||{};const l=o.lean||0;// (x,y) its foot; w its cap's width; h its height
  const s0=w*.13,P=SP([x-s0*1.5,y,x-s0*.9,y-h*.4,x-s0*.8+l*.7,y-h*.86,x+s0*.8+l*.7,y-h*.86,x+s0*.9,y-h*.4,x+s0*1.6,y]);cel(P,st,{sd:w*.05,lw:.95});g.save();g.clip(P);[-.4,.3].forEach(u=>stk(SO([x+s0*u,y,x+s0*u*.7+l*.4,y-h*.5,x+s0*u*.7+l*.7,y-h*.86]),.45,sh(st,.18)));g.restore();
  const X=x+l,Y=y-h,q=o.sq===undefined?1:o.sq,C=SP([X-w*.5,Y+w*.12*q,X-w*.47,Y-w*.1*q,X-w*.26,Y-w*.33*q,X+w*.02,Y-w*.38*q,X+w*.28,Y-w*.31*q,X+w*.48,Y-w*.08*q,X+w*.5,Y+w*.12*q,X+w*.25,Y+w*.17*q,X,Y+w*.14*q,X-w*.25,Y+w*.18*q]);
  const un=SP([X-w*.46,Y+w*.1*q,X-w*.2,Y+w*.21*q,X+w*.2,Y+w*.21*q,X+w*.46,Y+w*.1*q,X,Y+w*.05*q]);cel(un,'#e8f0d0',{sd:0,lw:.8});[-.32,-.19,-.06,.07,.2,.32].forEach(u=>stk(PL([X+u*w,Y+w*.17*q,X+u*w*.5,Y+w*.06*q],1),.45,'#8fb8a4'));cel(C,c,{sd:w*.07,dx:-.2,lw:1.05});[[-.22,-.18,.05],[.06,-.27,.06],[.28,-.12,.045],[-.02,-.06,.04]].forEach(([a,b,r])=>{const e=EL(X+a*w,Y+b*w*q,r*w*1.25,r*w*q);fl(e,'#f0ffe8');stk(e,.55)})};
W.pic('m_glow',{w:3.9,h:5.4,u:50,olw:.89},()=>{W.all(W.lg(0,0,0,5.4,[[0,'#241a38'],[.5,'#43306a'],[1,'#3a2a5c']]));W.glow(2,3.4,3.4,'#a070d8',.5);
  const back=W.layer(()=>W.rock(rectP(-.2,-.2,4.2,5.8),'#8a7a92',83,{bb:[-.2,-.2,4.2,5.8],noink:1,stones:.2,st:.9}));W.lit(back,[[0,'#2e2248'],[1,'#4a3674']],[[1.0,3.2,2.0,'#8ff0d0',.55],[2.7,2.2,1.6,'#f0a0e0',.5]]);W.put(back,{a:.75});
  W.put(W.tint(W.layer(()=>{W.cap2(3.4,5.3,1.0,2.0,'#b8a8c8','#c890d0',{lean:-.1});W.cap2(.35,5.3,.9,2.5,'#b8a8c8','#90b8d0',{lean:.1})}),'#5a4488',.6));
  const L=W.layer(()=>{W.cap2(1.15,5.0,1.75,1.45,'#d8d8c0','#6fd0b4',{sq:.75});W.cap2(2.75,5.0,1.5,2.75,'#d8d0c8','#e08ac0',{lean:-.1});W.cap2(3.35,5.0,.6,.6,'#d8d8c0','#f0c060');W.cap2(.3,5.0,.5,.75,'#d8d8c0','#e08ac0');mushroom(2.0,5.0,.8);
    // the pipe of the shop above, and what drips from it
    cord(PL([.92,-.3,.92,.62],1),.22,'#6f8a5c');cel(RPB([.75,.52,1.09,.52,1.09,.66,.75,.66],.03,.01,3),'#5e7650',{sd:.02,lw:.85})});
  W.lit(L,'#8a78b0',[[1.15,3.6,1.7,'#c8fff0',.75],[2.7,2.2,1.6,'#ffd0f0',.75],[3.3,4.5,.9,'#ffe8a0',.6],[1,.6,1,'#c0f0a0',.6]]);W.put(L);
  W.glow(1.15,3.4,1.6,'#80ffd8',.45);W.glow(2.65,2.1,1.5,'#ff90e0',.4);W.glow(3.35,4.4,.6,'#ffd870',.4);
  [[.92,.82,.06],[.92,1.35,.075],[.93,2.35,.065]].forEach(([x,y,r],i)=>{const p=SP([x-r,y+r*.2,x-r*.5,y-r*.8,x,y-r*1.9,x+r*.5,y-r*.8,x+r,y+r*.2,x,y+r*1.1]);W.glow(x,y,.3,i%2?'#ff90e0':'#a0ff90',.5);cel(p,i%2?'#e890d0':'#a8e070',{sd:.01,lw:.7})});
  // somebody rides: a rat, up, up
  W.foeS&&tf(0,0,1,()=>{const T=W.layer(()=>W.foeS('rat',1.2,3.02,.66,1,{walk:.4}));W.lit(T,'#a898c0',[[1.2,3,1,'#d0fff0',.6]]);W.put(T)});
  const R=mulb(5);for(let i=0;i<26;i++){const x=.3+R()*3.3,y=.4+R()*4,r=.012+R()*.02;W.glow(x,y,r*6,R()<.5?'#a0ffe0':'#ffb0f0',.4);fl(CIR(x,y,r),'#f4fff0')}});
})();1
