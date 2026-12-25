// the map: the Moles' Museum, the queue and the King's bedroom
(()=>{const W=window.W1;
/* ---- what moles paint: badly, and never to his advantage. (0,0) the middle, 1.5 x 1.1 ---- */
const PAPER='#e6d8b4',ln=(a,w,c)=>stk(SO(a),w||1.1,c||'#3a2a24');
W.daub=k=>{const me=(x,y,s)=>tf(x,y,s,()=>{fl(SP([-.2,.3,-.24,.02,-.1,-.12,.12,-.1,.22,.05,.2,.3]),'#b0483a');ln([-.2,.3,-.24,.02,-.1,-.12,.12,-.1,.22,.05,.2,.3],1);fl(EL(0,-.26,.2,.18),'#e0a078');ln([-.2,-.26,-.12,-.42,.1,-.43,.2,-.27,.1,-.1,-.12,-.1,-.2,-.26],1);fl(EL(.3,-.22,.17,.12),'#e07060');ln([.16,-.2,.3,-.35,.46,-.24,.34,-.1,.18,-.15],1);ln([-.24,-.36,.0,-.52,.26,-.38],2.2,'#6a4430');ln([.02,-.36,.13,-.3],1.6);fl(CIR(.1,-.27,.022),'#2a1c18')});
  fl(RPB([-.75,-.55,.75,-.55,.75,.55,-.75,.55],.01,.01,k+2),PAPER);
  if(k===0){fl(SP([-.75,.2,-.3,.16,.3,.24,.75,.18,.75,.55,-.75,.55]),'#9aa05a');// stuck in a hole, the wrong way up
    fl(EL(.02,.22,.26,.08),'#3a2a24');[[-.1,-.12],[.12,.1]].forEach(([x,d])=>{ln([x,.2,x+d*.3,-.12],3.4,'#5a3e30');ln([x+d*.3,-.12,x+d*.3+.02,-.24,x+d*.3+.18,-.24],4.2,'#3f2a22')});ln([-.35,-.02,-.42,-.14],1);ln([.4,-.04,.5,-.14],1);fl(CIR(-.52,-.34,.1),'#e0b048');[0,1,2,3,4,5].forEach(i=>ln([-.52+Math.cos(i)*.14,-.34+Math.sin(i)*.14,-.52+Math.cos(i)*.2,-.34+Math.sin(i)*.2],.9,'#d09a38'))}
  if(k===1){me(-.36,.16,.95);ln([-.18,.1,.02,-.12,.02,-.3],1.6);ln([-.16,-.28,.0,-.36,.16,-.28],2.2,'#7a8088');// the poor little angel he hits
    fl(SP([.14,.4,.18,.22,.36,.16,.52,.26,.54,.42]),'#9a8a7c');ln([.14,.42,.18,.22,.36,.16,.52,.26,.54,.42],1);fl(CIR(.2,.16,.09),'#9a8a7c');ln([.11,.16,.2,.07,.29,.16,.2,.25,.11,.16],1);ln([.12,-.06,.2,-.1,.3,-.06,.2,-.02,.12,-.06],1.2,'#d8a838');ln([.15,.14,.18,.17],.9);ln([.18,.14,.15,.17],.9);fl(EL(.1,.3,.02,.04),'#7fb0c8');fl(EL(.08,.42,.02,.04),'#7fb0c8')}
  if(k===2){me(-.34,.14,.8);ln([-.46,.38,-.6,.5],2.4,'#3f2a22');ln([-.26,.38,-.1,.48],2.4,'#3f2a22');// and the hen that chases him
    fl(SP([.06,.12,.02,-.16,.2,-.4,.34,-.34,.4,-.08,.66,-.22,.68,.14,.46,.32,.2,.3]),'#f2ead6');ln([.06,.12,.02,-.16,.2,-.4,.34,-.34,.4,-.08,.66,-.22,.68,.14,.46,.32,.2,.3,.06,.12],1.1);fl(PL([.06,-.26,-.12,-.2,.05,-.14]),'#e0a038');ln([.14,-.42,.2,-.5,.26,-.42,.32,-.48],2,'#c84a3a');fl(CIR(.17,-.24,.028),'#2a1c18');ln([.08,-.34,.2,-.29],1.5);ln([.28,.3,.26,.48],1.2,'#d0903a');ln([.44,.3,.46,.48],1.2,'#d0903a')}};
W.frame2=(x,y,s,a,k,c)=>{cord(PL([x-.02,y-.98*s,x-.3*s,y-.62*s],1),.018,'#b8a27a');cord(PL([x-.02,y-.98*s,x+.32*s,y-.62*s],1),.018,'#b8a27a');fl(CIR(x-.02,y-1.0*s,.03),'#5a5f68');stk(CIR(x-.02,y-1.0*s,.03),.6);
  tf(x,y,s,()=>{cel(RPB([-.88,-.68,.88,-.68,.88,.68,-.88,.68],.03,.015,k*5+3),c,{sd:.05,lw:1});g.save();g.beginPath();g.rect(-.75,-.55,1.5,1.1);g.clip();W.daub(k);g.restore();stk(RPB([-.75,-.55,.75,-.55,.75,.55,-.75,.55],.01,.01,k+2),.7)},a)};
W.pic('m_museum',{w:6.4,h:5.9,u:50,olw:.89},()=>{const F=5.3;W.all('#3a2434');
  const back=W.layer(()=>{W.all('#8a6470');g.save();for(let i=0;i<12;i++)fl(rectP(i*.6-.1,-.2,i*.6+.2,F-1.2),'rgba(255,236,220,.10)');g.restore();fl(rectP(-.2,F-1.15,6.8,F+.1),'#7a5140');for(let i=0;i<13;i++)stk(PL([i*.52,F-1.12,i*.52,F],1),.5,'#5a3a30');plank(-.2,F-1.17,6.8,F-1.18,.1,'#97694c',{lw:.8});fl(rectP(-.2,F,6.8,6.2),'#6a4a3e')});
  W.lit(back,[[0,'#4a2c42'],[1,'#5a3640']],[[1.7,2.3,2.7,'#ffd49a',.75],[4.6,2.0,2.2,'#ffcf9a',.5]]);W.put(back);
  const L=W.layer(()=>{W.frame2(1.05,1.75,.98,-.05,0,'#b88a42');W.frame2(2.95,1.45,.9,.06,1,'#9a6a3c');W.frame2(2.35,3.1,.72,-.03,2,'#8a5a46');
    // the chest of drawers in which the children sleep
    const X0=4.15,X1=6.15,Y0=1.75;cel(RPB([X0-.1,Y0-.12,X1+.1,Y0-.14,X1+.1,Y0+.04,X0-.1,Y0+.05],.02,.01,2),'#8a5c40',{sd:.03,lw:.95});cel(RPB([X0,Y0,X1,Y0,X1,F-.05,X0,F-.05],.02,.01,5),'#7a5038',{sd:.08,lw:1});plank(X0+.12,F+.03,X0+.12,F-.1,.12,'#6a4530',{lw:.8});plank(X1-.12,F+.03,X1-.12,F-.1,.12,'#6a4530',{lw:.8});
    const rows=5,cols=2,cw=(X1-X0-.14)/cols,ch=(F-.05-Y0-.12)/rows,open={'0,1':'#a84a3e','1,0':'#5d7a8c','2,1':'#7a8a4e','3,0':'#c08a48','4,1':null};
    for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const x=X0+.07+c*cw,y=Y0+.06+r*ch,k=r+','+c;if(!(k in open)){cel(RPB([x+.03,y+.03,x+cw-.03,y+.03,x+cw-.03,y+ch-.03,x+.03,y+ch-.03],.02,.01,r*5+c),mix('#9a6a48','#a87650',(r*3+c)%4/3),{sd:.025,lw:.8});cel(CIR(x+cw/2,y+ch*.55,.035),'#d0a858',{sd:.01,lw:.65})}
      else{fl(RPB([x+.03,y+.03,x+cw-.03,y+.03,x+cw-.03,y+ch-.03,x+.03,y+ch-.03],.02,.01,r),'#2a1a1e');stk(RPB([x+.03,y+.03,x+cw-.03,y+.03,x+cw-.03,y+ch-.03,x+.03,y+ch-.03],.02,.01,r),.8);if(open[k]){W.head(x+cw*.42,y+ch*.62,.5,c?-1:1,open[k]);cel(SP([x+.08,y+ch*.62,x+.3,y+ch*.4,x+cw-.3,y+ch*.42,x+cw-.08,y+ch*.62]),'#cdbf9f',{sd:.02,lw:.6});W.head(x+cw*.42,y+ch*.62,.5,c?-1:1,open[k])}
        cel(RPB([x-.03,y+ch*.6,x+cw+.03,y+ch*.6,x+cw+.0,y+ch*1.06,x+.0,y+ch*1.06],.02,.01,r*3+c),'#b08058',{sd:.03,lw:.95});cel(CIR(x+cw/2,y+ch*.84,.038),'#d0a858',{sd:.01,lw:.65})}}
    // the guide and two who listen
    W.mole(.75,F,.98,{it:'stick',tip:[.79,-1.61],sh:'#6d5a78',awake:1,look:-.22});W.mole(2.5,F+.02,.6,{f:-1,cap:'#c08a48',sh:'#cdbf9f',awake:1,look:-.25});W.mole(3.36,F+.04,.8,{f:-1,cap:'#5d7a8c',sh:'#b9c0b4',it:'candle',yawn:1})});
  W.lit(L,[[0,'#6a4458'],[1,'#6e4850']],[[1.8,2.2,2.5,'#ffe2b8',.95],[4.9,2.8,2.0,'#ffd8a8',.6],[2.9,4.6,1.3,'#ffd8a0',.7],[.9,4.5,1.3,'#ffd8a8',.6]]);W.put(L);W.glow(3.04,4.55,.8,'#ffd080',.4);W.vig(.4,'#1c0f1c')});
/* ---- the queue: down the stairs, everyone with a candle ---- */
W.QS=k=>[.1+k*1.25,2.4+k*1.05];// the foot of step k
W.pic('m_queue',{w:10.7,h:10.4,u:50,olw:.89},()=>{W.all('#141b34');
  const back=W.layer(()=>W.rock(rectP(-.3,-.3,11,10.7),'#6d7088',91,{no:[[1.05,1.35,.5]],bb:[-.3,-.3,11,10.7],noink:1,stones:.12,st:1}));const LL=[];for(let k=0;k<8;k++){const [x,y]=W.QS(k);LL.push([x+.75,y-.75,1.5,'#ffc070',.55])}LL.push([9.9,9.6,1.1,'#ffd890',.7]);W.lit(back,[[0,'#26365a'],[1,'#1d2a4c']],LL);W.put(back);
  const L=W.layer(()=>{// every one of them different
    const Q=[{it:'candle',cap:'#a84a3e',sh:'#b9c0b4'},{it:'pillow',cap:'#5d7a8c',sh:'#cdbf9f',stripe:'#8c6a5a',fat:1.18},{it:'candle',cap:'#7a8a4e',sh:'#b98a8a',tall:1.16,yawn:1},{it:'clock',cap:'#c08a48',sh:'#a9b3a6',fat:.94},{it:'candle',cap:'#5d7a8c',sh:'#d8cba8',tall:.92,fat:1.12,patch:'#a84a3e'},{it:'pillow',cap:'#a84a3e',sh:'#9aa8b0',tall:1.08,yawn:1},{it:'candle',cap:'#8c6a78',sh:'#cdbf9f',stripe:'#5d7a8c'}];
    Q.forEach((o,k)=>{if(!k)return;const [x,y]=W.QS(k);W.mole(x+.52,y,.92,o)});
    // a child holds on to a shirt; a rat has come too, its pot under its arm, a cap on its head
    {const [x,y]=W.QS(2);W.mole(x+1.02,y,.5,{cap:'#c08a48',sh:'#d8cba8'})}{const [x,y]=W.QS(4);W.mole(x+1.05,y,.48,{cap:'#7a8a4e',sh:'#b98a8a',it:null,awake:1})}
    {const [x,y]=W.QS(5);}
    // the King's door, and light under it. The first one has his hand up already, and does not dare
    {const [x,y]=W.QS(7),dx=x+1.08;tf(dx,y,1,()=>{cel(RPB([-.78,0,-.8,-2.0,-.5,-2.5,0,-2.66,.5,-2.5,.8,-2.0,.78,0],.12,.02,4),'#8a7a78',{sd:.06,lw:1});const d=RPB([-.6,-.05,-.6,-1.95,-.36,-2.32,0,-2.44,.36,-2.32,.6,-1.95,.6,-.05],.1,.01,5);cel(d,'#8a5638',{sd:.05,lw:.95});g.save();g.clip(d);[-.36,-.12,.12,.36].forEach(u=>stk(PL([u,-2.5,u+.01,0],1),.55,'#5e3826'));g.restore();[-1.75,-.5].forEach(v=>plank(-.58,v,.3,v-.01,.09,'#5a6068',{lw:.7}));cel(CIR(.44,-1.05,.07),'#d0a858',{sd:.015,lw:.75});tf(0,-2.02,.85,kingCrown)});W.mole(x+.36,y,.98,{cap:'#a84a3e',sh:'#b9c0b4',it:'candle',awake:1,look:-.1,fat:1.05})}});
  W.lit(L,'#4a5a86',LL.map(([x,y,r])=>[x+.05,y+.1,1.25,'#ffdca0',.95]));W.put(L);
  [2,4,6].forEach(k=>{const [x,y]=W.QS(k);W.glow(x+.9,y-.62,1.0,'#ffc868',.55)});{const [x,y]=W.QS(7);W.glow(x+.98,y-.66,1.0,'#ffc868',.55)}W.vig(.25,'#080c1c')});
/* ---- the King's bedroom ---- */
W.wardrobe=(x,y,s)=>tf(x,y,s,()=>{cel(RPB([-1.08,-4.0,1.08,-4.02,1.16,-3.72,-1.16,-3.7],.04,.02,3),'#7a4f3a',{sd:.05,lw:1});cel(RPB([-1,-3.72,1,-3.72,1,-.12,-1,-.12],.02,.01,5),'#8a5c42',{sd:.1,lw:1});[[-.94,-.04],[.04,.94]].forEach(([a,b],i)=>{const p=RPB([a,-3.6,b,-3.6,b,-.3,a,-.3],.02,.01,i+7);cel(p,'#97684a',{sd:.05,lw:.9});stk(RPB([a+.14,-3.4,b-.14,-3.4,b-.14,-2.0,a+.14,-2.0],.03,.01,i),.6,'#6a4430');stk(RPB([a+.14,-1.8,b-.14,-1.8,b-.14,-.5,a+.14,-.5],.03,.01,i),.6,'#6a4430');cel(CIR(i?.16:-.16,-1.9,.05),'#d0a858',{sd:.01,lw:.7})});
  // a king-size sleeve is caught in the door
  plank(-.8,.0,-.8,-.14,.16,'#6a4430',{lw:.8});plank(.8,.0,.8,-.14,.16,'#6a4430',{lw:.8});
  cel(SP([-.75,-4.02,-.8,-4.22,-.4,-4.34,.05,-4.3,.1,-4.02]),'#9a7a52',{sd:.03,lw:.9});stk(SO([-.72,-4.16,.02,-4.18]),.5,'#6e5434')});
W.pic('m_bed',{w:10.3,h:10.2,u:50,olw:.89},()=>{const F=9.3,LX=7.2;W.all('#131a3e');
  const back=W.layer(()=>{W.rock(rectP(-.3,-.3,10.7,10.5),'#7b7a98',97,{bb:[-.3,-.3,10.7,10.5],noink:1,stones:.12,st:1.1})});W.lit(back,[[0,'#1c2656'],[.6,'#2b3a78'],[1,'#22305f']],[[LX,1.5,2.6,'#ffe8a8',.35],[2.6,6.5,2.2,'#ffb868',.4],[9.6,6.2,1.6,'#ffb868',.5]]);W.put(back);W.glow(5,5,5,'#5a70d0',.35);
  const L=W.layer(()=>{W.wardrobe(1.55,F,1.02);
    // his own portrait
    cord(PL([4.2,1.5,3.7,2.1],1),.02,'#b8a27a');cord(PL([4.2,1.5,4.72,2.15],1),.02,'#b8a27a');tf(4.2,2.75,1,()=>{cel(ELL(0,0,.72,.86),'#b8863e',{sd:.06,lw:1});cel(ELL(0,0,.56,.7),'#4a3a4e',{sd:0,lw:.8});g.save();g.clip(ELL(0,0,.56,.7));tf(-.12,.72,.92,()=>{cel(SP([-.5,.1,-.42,-.4,-.1,-.62,.2,-.56,.36,-.2,.4,.1]),'#6d574c',{sd:.05,lw:.8});cel(SP([-.2,-.6,-.12,-.86,.12,-.94,.4,-.8,.56,-.66,.4,-.54,.1,-.5]),'#6d574c',{sd:.04,lw:.8});moleNose(.56,-.68,.06);fl(CIR(.2,-.76,.03),OUT);tf(.06,-.9,1.2,kingCrown,-.1)});g.restore();stk(ELL(0,0,.56,.7),.8)},.07);
    // the bed: mattresses that somebody up there once threw away, none like the others
    const post2=(x,y0,w,s)=>{plank(x,F+.02,x+.03,y0,w,'#7f5c42',{lw:1});grainOn(mulb(s),x,F-.2,x+.03,y0+.2,w,'#5a4130',7)};post2(9.72,F-3.7,.28,3);
    const dip=x=>.1*Math.exp(-(((x-5)/1.6)**2)),t1=x=>F-2.5+dip(x)-.1*Math.exp(-(((x-9.3)/1)**2)),t2=x=>F-1.98+dip(x)*.6,t3=x=>F-1.46+dip(x)*.3,t4=x=>F-.96;
    // the pillow, the King
    cel(SP([6.5,F-2.4,6.42,F-2.95,6.62,F-3.2,7.4,F-3.12,8.5,F-3.2,9.35,F-3.12,9.52,F-2.9,9.46,F-2.36,8.4,F-2.3],.9),'#d8cfba',{sd:.12,lw:1});stk(SO([9.28,F-2.95,9.05,F-2.78]),.5,'#8d8272');stk(SO([9.3,F-2.55,9.08,F-2.66]),.5,'#8d8272');
    // the bump that the post has given him, with a plaster on it
    tf(7.32,F-4.02,1,()=>{const b=SP([-.27,.16,-.24,-.1,-.05,-.27,.17,-.16,.25,.14],.9);fl(b,'#b06c5c');g.save();g.clip(b);fl(EL(-.04,-.1,.12,.1),'#c98573');g.restore();stk(SO([-.27,.13,-.24,-.1,-.05,-.27,.17,-.16,.25,.13]),1);[.55,-.75].forEach(a=>tf(-.02,-.08,1,()=>cel(RPB([-.16,-.045,.16,-.045,.16,.045,-.16,.045],.035,.004,3),'#e8d2ac',{sd:.01,lw:.65}),a))},.42);
    tf(5.15,F-2.36,3.55,()=>kingNap(.35,null));
    // his quilt: scraps of everything
    const hump=u=>{const k=[[0,3.3],[.06,3.95],[.15,4.52],[.28,4.94],[.45,5.14],[.62,5.12],[.8,4.96],[.92,4.66],[1,4.3]];let i=0;while(i<k.length-2&&u>k[i+1][0])i++;const t=(u-k[i][0])/(k[i+1][0]-k[i][0]),q=t*t*(3-2*t);return F-(k[i][1]+(k[i+1][1]-k[i][1])*q)};
    const Q=(u,v)=>{const xt=2.2+3.38*u,xb=2.28+3.3*u,bu=u<.5?-.16*(1-2*u):.62*Math.pow((u-.5)*2,2),y0=hump(u),y1=F-1.24+.09*Math.sin(u*10+1);return [lerp(xt,xb,v)+bu*Math.sin(Math.PI*Math.pow(v,.8)),lerp(y0,y1,Math.pow(v,.94))-.12*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)]};
    const QC=['#a9584a','#c79a55','#8f9484','#9a6a58','#d8c49c','#a39a62','#8a7c84','#6f8a92'],qn=6,qm=5,bd=[];for(let i=0;i<=24;i++)bd.push(...Q(i/24,0));for(let i=1;i<=16;i++)bd.push(...Q(1,i/16));for(let i=23;i>=0;i--)bd.push(...Q(i/24,1));for(let i=15;i>0;i--)bd.push(...Q(0,i/16));
    W.mattress(3.3,9.55,t4,x=>F-.5,'#6f7a5c',{but:[4.6,6.1,7.6,8.9]});W.mattress(3.12,9.5,t3,x=>t4(x)+.03,'#b98a4a',{but:[4.1,5.4,6.8,8.2],deco:Y=>{for(let i=0;i<17;i++){const x=3.4+i*.38+(i%3)*.05,v=[.3,.68,.5][i%3];fl(EL(x,Y(x,v),.045,.03,i),'rgba(110,62,36,.6)')}}});
    W.mattress(3.32,9.58,t2,x=>t3(x)+.03,'#8e4a48',{but:[4.4,5.9,7.4,8.8],deco:Y=>{for(let i=0;i<10;i++){const x=3.6+i*.62+(i%2)*.12,y=Y(x,i%2?.66:.34);for(let j=0;j<5;j++){const a=j*TAU/5+i;fl(EL(x+Math.cos(a)*.05,y+Math.sin(a)*.045,.035,.028,a),'rgba(226,190,158,.6)')}}}});
    W.mattress(3.14,9.5,t1,x=>t2(x)+.03,'#cfc3a8',{but:[],deco:Y=>{const R=mulb(12);for(let x=3.3;x<9.5;x+=.3+R()*.16)[0,.07].forEach(e=>stk(SO([x+e,Y(x,-.05),x+e,Y(x,.5),x+e,Y(x,1.05)]),e?.45:1,'rgba(74,92,128,.62)'))}});
    plank(3.0,F-.42,9.75,F-.4,.26,'#7f5c42',{lw:1});post2(3.0,F-2.75,.26,5);cel(CIR(3.0,F-2.86,.19),'#8a5c42',{sd:.04,lw:.95});cel(CIR(9.75,F-3.82,.2),'#8a5c42',{sd:.04,lw:.95});
    // his great paw lies on the sheet: it is drawn with him, so the quilt only comes up to it
    const qp=SP(bd,.8);inkSil(qp,1);g.save();g.clip(qp);for(let j=0;j<qm;j++)for(let i=0;i<qn;i++){const V=v=>v>=qm?1.05:v/qm,a=[];for(let k=0;k<4;k++)a.push(...Q((i+k/4)/qn,V(j)));for(let k=0;k<4;k++)a.push(...Q((i+1)/qn,V(j+k/4)));for(let k=4;k>0;k--)a.push(...Q((i+k/4)/qn,V(j+1)));for(let k=4;k>0;k--)a.push(...Q(i/qn,V(j+k/4)));const q=PL(a,1);q.closePath();q._bb=bbOf(a);const c=QC[(i*3+j*5+(i*j)%3)%QC.length];fl(q,c);
      g.save();g.clip(q);const [cx,cy]=Q((i+.5)/qn,(j+.5)/qm),k=(i+j*2)%4;if(k===0)[[-.13,-.1],[.12,-.12],[0,.05],[-.12,.16],[.14,.15]].forEach(([u,v])=>fl(EL(cx+u,cy+v,.03,.026),rgba('#efe0c0',.6)));if(k===2)[-.16,.0,.15].forEach(u=>stk(SO([cx+u,cy-.4,cx+u+.02,cy,cx+u-.02,cy+.4]),.8,rgba(hi(c,.14),.8)));g.restore();stk(q,.5,sh(c,.3))}
    const fo=W.layer(()=>[[.2,.16],[.44,.2],[.66,.14],[.86,.16]].forEach(([u,w])=>{const A=[],B=[];for(let i=0;i<=10;i++){const t=i/10,h=w/2*Math.sin(Math.PI*Math.min(1,.05+t*.72)),[x,y]=Q(u+.02*Math.sin(t*4),.35+.7*t);A.push(x-h*.4,y);B.unshift(y);B.unshift(x+h*1.4)}fl(PL([...A,...B],1),'rgba(38,24,44,.34)')}));W.put(fo,{blur:1.6});g.restore();ink(qp,1.05);
    // the sheet, turned back over its edge
    {const A=[],B=[];for(let i=0;i<=14;i++){const v=i/14*.8,[x,y]=Q(1,v);A.push([x+.05,y-.02]);B.unshift([x-.2-.05*Math.sin(v*9),y+.1])}const f=SP([...A.flat(),...B.flat()],.8);cel(f,'#d8cfba',{sd:.05,lw:.95})}
    // slippers, a glass with nothing in it, neighbours at the door
    [[6.2,F+.02,-1],[7.0,F+.05,-1]].forEach(([a,b],i)=>cel(SP([a-.5,b,a-.52,b-.16,a-.2,b-.3,a+.1,b-.2,a+.5,b-.14,a+.52,b,a,b+.03]),'#7a4a68',{sd:.05,lw:.95}));0});
  W.lit(L,[[0,'#3f4c8e'],[1,'#47569a']],[[LX,F-3.9,1.7,'#fff0c0',.95],[LX,3,1.3,'#ffe8b0',.45],[2.8,F-1.5,1.9,'#ffc880',.55],[9.7,F-3.6,1.5,'#ffc880',.55],[5,F-3,3.2,'#9aa8e0',.4]]);W.put(L);
  // a candle at the head of the bed
  tf(9.75,F-3.98,1,()=>{fl(RPB([-.06,0,.06,0,.05,-.32,-.05,-.32],.01,.01,2),'#eadfc4');stk(RPB([-.06,0,.06,0,.05,-.32,-.05,-.32],.01,.01,2),.7);fl(SP([-.05,-.38,0,-.62,.05,-.38,0,-.33]),'#ffe08a');stk(SP([-.05,-.38,0,-.62,.05,-.38,0,-.33]),.5,'#b3702c')});W.glow(9.75,F-4.4,1.6,'#ffc868',.6);
  // one thread of daylight, through the hole of the post
  W.beam(LX,-.2,F-4.1,.12,.3,.02,'#ffd884',1);W.beam(LX,-.2,F-4.1,.045,.13,.02,'#fff2c4',.95);W.glow(LX+.05,F-4.1,1.0,'#ffdc8c',.6);
  // his breath
  W.mist(F-.1,1.0,'#5a6ab8',.3,3,7);W.dust(26,'#fff2cc',5,{box:[LX-.5,.3,LX+.5,5.5],a:.6,r:.018});W.vig(.35,'#070a22')});
})();1
