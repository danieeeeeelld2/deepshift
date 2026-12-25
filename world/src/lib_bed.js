// "The King's Bed": the King has thumped down, his crown has torn a hole into his own ceiling, and it is day. Evaluated after base.js, kit.js, hollow.js (stands on its own; W.rim is the same as in p_wash.js)
(()=>{const W=window.W1;
W.rim=W.rim||((layer,dx,dy,w,c,a)=>{const v=W.view,k=v.u*W.D,o=OLW*W.D*.95,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,t=document.createElement('canvas');t.width=v.W;t.height=v.H;const x=t.getContext('2d');
  x.drawImage(layer,-ux*o,-uy*o);x.globalCompositeOperation='destination-out';x.filter=`blur(${w*k*.35}px)`;x.drawImage(layer,-ux*(o+w*k),-uy*(o+w*k));x.filter='none';x.globalCompositeOperation='source-in';x.fillStyle=c;x.fillRect(0,0,v.W,v.H);
  const d=layer.getContext('2d');d.save();d.setTransform(1,0,0,1,0,0);d.globalCompositeOperation='source-atop';d.globalAlpha=a;d.drawImage(t,0,0);d.restore();return layer});
// a feather: a bent quill, a vane with one or two splits. s its length
W.feather=(x,y,s,a,k,c)=>tf(x,y,s,()=>{const b=[.16,-.12,.2][k%3],q=u=>b*4*u*(1-u),w=u=>.17*Math.sin(Math.PI*u**.8)**.7,U=[.12,.26,.42,.6,.78,.92],T=[],B=[];U.forEach((u,i)=>{T.push(u-.5,q(u)-w(u));B.unshift(q(u)+w(u)*.85);B.unshift(u-.5)});
  const n=k%2?6:4;T.splice(n,0,T[n]+.03,T[n+1]+.075);cel(SP([-.42,q(.08),...T,.5,q(1)-.02,...B],.8),c||'#efe8da',{sd:.05,lw:.8});stk(SO([-.56,q(0)+.03,-.36,q(.14),0,q(.5),.36,q(.86)]),.5,'#8f8272')},a);
// a cabbage from the miner's garden: a round heart, big outer leaves with a wavy edge, thick pale ribs
W.cabbage=(x,y,r,a,seed)=>tf(x,y,r,()=>{const R=mulb(seed),leaf=(an,l,w,c)=>tf(0,0,1,()=>{const p=SP([-.1,-.2,.1,-w*.7,.4,-w,.62,-w*.82,.8,-w*.9,l,-w*.42,l*.97,-.05,l+.05,w*.3,.84,w*.72,.66,w*.72,.45,w,.12,w*.7,-.1,.2],.9);cel(p,c,{sd:.08});stk(SO([-.05,.0,.4,.02,l-.12,-.02]),1,'#c9d2a0');[[.3,-.02,.5,-.3,.62,-.55],[.35,.02,.52,.26,.6,.5],[.62,0,.78,-.2,.86,-.34],[.6,.0,.74,.18,.84,.3]].forEach(q=>stk(SO(q.map((v,i)=>i%2?v*w*1.1:v)),.55,'#b4c088'))},an);
  leaf(2.5+R()*.3,1.12,.8,'#5f7d46');leaf(.75-R()*.2,1.1,.82,'#668549');leaf(-1.6+R()*.3,1.08,.8,'#6f8f4e');leaf(-2.9,1.05,.74,'#69884b');leaf(-.35,1.04,.7,'#7c9a55');
  const H=SP([-.62,.08,-.55,-.4,-.15,-.66,.34,-.58,.64,-.18,.58,.32,.18,.62,-.34,.54]);cel(H,'#a3b970',{sd:.12});g.save();g.clip(H);[[-.55,.3,-.1,.1,.2,-.25,.3,-.66],[-.1,.1,.2,.2,.62,.12],[-.62,-.1,-.3,-.1,-.02,-.3,.05,-.66],[.0,.14,-.08,.4,-.02,.66]].forEach(q=>stk(SO(q),.6,'#d3dcae'));g.restore();ink(H,1);stk(SO([-.42,-.3,-.05,-.12,.3,.22,.42,.46]),.8)},a);
// one mattress: x0 to x1, top(x) its upper line, th how thick, c its cloth, deco paints on it (clipped; Y(x,v) gives a height inside it, v 0 the top, 1 the bottom)
W.mattress=(x0,x1,top,bot,c,o)=>{o=o||{};const n=16,T=[],B=[];for(let i=0;i<=n;i++){const x=x0+.16+(x1-x0-.32)*i/n;T.push([x,top(x)]);B.unshift([x,bot(x)])}const a=(top(x0)+bot(x0))/2,b=(top(x1)+bot(x1))/2,P=[x0,a-.12,...T.flat(),x1,b-.1,x1+.02,b+.14,...B.flat(),x0-.02,a+.13],p=SP(P,.9),Y=(x,v)=>lerp(top(x),bot(x),v);
  cel(p,c,{sd:.12,sc:sh(c,.13)});g.save();g.clip(p);if(o.deco)o.deco(Y);
  // tufts: a button pulls the cloth in, with a few short creases
  (o.but||[]).forEach(x=>{const y=Y(x,.5);[[-.17,-.06],[-.12,.09],[.16,-.07],[.13,.08],[.01,-.13]].forEach(([u,v])=>stk(SO([x+u*.3,y+v*.3,x+u,y+v]),.5,sh(c,.24)));cel(CIR(x,y,.05),sh(c,.12),{sd:0,lw:.7})});g.restore();
  // piping along both seams
  const seam=v=>{const a=[];for(let i=0;i<=n;i++){const x=x0+.1+(x1-x0-.2)*i/n;a.push(x,Y(x,v))}return SO(a)};stk(seam(.14),.6,sh(c,.3));stk(seam(.86),.6,sh(c,.3));ink(p,1)};

W.pic('bed',{w:10,h:15,u:39},()=>{const KX=5.75,KY=11.2,S=4.4;
  // the shaft of day: its four corners, and how it falls on whatever it meets
  const HX=4.35,ray=[HX-.72,-.2,HX+.74,-.2,7.25,13.4,2.85,13.4];
  const sun=(s,o)=>(x,k)=>{x.save();x.scale(k,k);x.filter=`blur(${(o&&o.blur||.035)*k}px)`;const q=x.createLinearGradient(0,0,0,15);[[0,1],[.68,1],[.78,.5],[.9,.12],[1,0]].forEach(([u,a])=>q.addColorStop(u,rgba('#ffe9b4',a*s)));x.fillStyle=q;x.beginPath();x.moveTo(ray[0],ray[1]);x.lineTo(ray[2],ray[3]);x.lineTo(ray[4],ray[5]);x.lineTo(ray[6],ray[7]);x.fill();x.restore()};
  const NIGHT=[[0,'#4a68a6'],[.5,'#5b7dbc'],[.8,'#5270b0'],[1,'#2c3f72']];
  // ---- the back wall of the room, hollowed out by big claws ----
  const wall=W.layer(()=>{const p=PL([-1,-1,11,-1,11,16,-1,16]);p._bb=[-1,-1,11,16];W.rock(p,'#8c8494',71,{noink:1,stones:.03,f:1.7,st:1.6});
    // four claws at a time have scraped it smooth
    const R=mulb(6);[[1.1,3.6,.9],[2.9,4.6,1.2],[7.5,4.2,-.9],[8.9,6.6,-1.1],[.9,7.6,1.0],[7.2,7.4,-1.2],[2.6,7.4,.8]].forEach(([x,y,d])=>{for(let i=0;i<4;i++){const u=i*.2;stk(SO([x+u,y+Math.abs(i-1.5)*.08,x+u+d*.16,y+.5,x+u+d*.5,y+.95+R()*.2]),.8,'rgba(58,50,72,.38)')}})});
  W.lit(wall,[[0,'#1f3560'],[.35,'#315089'],[.7,'#294476'],[1,'#152448']],[[1.7,4.6,3.6,'#6f9cdc',.6],[9.0,7.7,2.4,'#e09a58',.6],[.45,8.6,2.2,'#e09a58',.5],[5,8,5,'#a08a68',.35]]);W.put(wall);
  // ---- on the wall: his portrait, knocked crooked, and a niche with a candle ----
  const deco=W.layer(()=>{stk(SO([7.32,3.02,7.02,3.5]),.8);stk(SO([7.32,3.02,7.77,3.72]),.8);fl(CIR(7.32,3.0,.05),'#2b1d16');
    tf(7.45,4.3,1,()=>{const o=EL(0,0,.62,.76);cel(o,'#a8814a',{sd:.1});stk(EL(0,0,.54,.68),.5,'#6d4e2a');const q=EL(0,0,.47,.6);fl(q,'#6b4a42');g.save();g.clip(q);tf(.1,.98,.92,()=>W.beast(bruteArt,0,0,1,-1,{king:1}));g.restore();ink(q,.9)},.2);
    const n=RPB([8.55,8.55,8.5,7.75,8.95,7.35,9.4,7.7,9.42,8.55],.25,.03,3);fl(n,'#4b3b40');stk(n,.8);plank(8.4,8.62,9.56,8.58,.14,'#7c5a40')});
  W.lit(deco,'#3b507f',[[8.98,8.1,2.0,'#ffc478',1],[6.9,4.3,2,'#f0c890',.6]]);W.put(deco);tf(8.98,8.55,2.1,()=>candle(0,0,.16,.35));W.glow(8.98,7.95,2.0,'#ffae58',.5);
  // ---- the air of the shaft, behind him ----
  const air=(a,b,op)=>{const L=W.layer(()=>{const p=PL(ray,1);p.closePath();fl(p,W.lg(0,0,0,13.4,[[0,rgba('#fff0ae',a)],[.4,rgba('#ffd06c',a*.82)],[.8,rgba('#f0a640',a*.5)],[1,rgba('#f2ab4c',0)]]))});W.put(L,{blur:b,op})};
  W.glow(4.8,6.5,5.8,'#ffb44e',.3,1.4);air(1,1.3);W.beam(HX,0,13.2,1.4,4.2,.7,'#ffe9a8',.32);
  // ---- posts of the bed, cut from mine props ----
  const post=(x,y0,y1,w,s)=>{plank(x,y1,x+.04,y0,w,'#8d6a4a');const R=mulb(s);grainOn(R,x,y1-.2,x+.03,y0+.2,w,'#5f4430',Math.round((y1-y0)*2.2));xLash&&lash(x+.02,y0+.55,0,w*1.25,.22,3)};
  // ---- the mattresses: all of them lost, no two alike. He sits in a hollow ----
  const dip=(x,d,w)=>d*Math.exp(-(((x-5.55)/w)**2)),jolt=(x,s)=>.05*Math.sin(x*1.7+s),t1=x=>10.42+dip(x,.72,2.0)-.3*Math.exp(-(((x-.9)/1.3)**2))-.34*Math.exp(-(((x-9.1)/1.2)**2))+jolt(x,0),t2=x=>11.22+dip(x,.5,2.5)-.16*Math.exp(-(((x-9.2)/1.3)**2))+jolt(x,2),t3=x=>11.98+dip(x,.3,2.9)+jolt(x,4),t4=x=>12.72+dip(x,.17,3)+jolt(x,1),t5=x=>13.42+dip(x,.06,3)+jolt(x,3)*.4;
  {const L=W.layer(()=>post(9.45,5.9,14.4,.34,3));W.lit(L,NIGHT,[[9.1,8.4,2.4,'#ffbf78',.8]]);W.put(L)}
  // the pillow, burst, right under the second thread of light
  const pil=W.layer(()=>{g.translate(0,-.2);const p=SP([7.72,10.55,7.66,10.0,7.92,9.84,8.35,9.92,8.62,9.72,9.02,9.82,9.33,9.7,9.44,10.0,9.36,10.4,9.36,10.8,8.9,10.88,8.2,10.92],.9);cel(p,'#ddd0b8',{sd:.12});stk(SO([7.95,10.2,8.1,10.35,8.05,10.55]),.5,'#8d7f6c');stk(SO([9.2,10.35,9.05,10.5]),.5,'#8d7f6c');
    const h=SP([8.22,9.95,8.4,10.02,8.55,9.9,8.75,9.98,8.95,9.84,8.86,10.14,8.68,10.24,8.5,10.2,8.36,10.26]);cel(h,'#8d7a6c',{sd:0,lw:.9});[[8.42,9.86,.42,-1.9,0],[8.62,9.74,.5,-1.4,1],[8.78,9.88,.4,-.9,2],[8.52,9.98,.36,-1.2,4]].forEach(([x,y,s,a,k])=>W.feather(x,y,s,a,k))});
  W.lit(pil,NIGHT,[[8.55,9.7,1.3,'#fff0c4',.95],[8.9,8.4,2.6,'#ffbf78',.5]]);W.put(pil);
  // ---- the King ----
  const king=W.layer(()=>{W.beast(bruteArt,KX,KY,S,-1,{king:1,stun:1,pose:[62,-13,1.12,1.12,8,1,-76,-24,1.2,1.12,46,.5,-.17,-.04,.92,-.2,0,-.02,.85,0]});
    // he screws his eye up against the day
    fl(EL(4.4,7.0,.17,.1,.1),'#604d44');stk(SO([4.56,6.86,4.4,6.92,4.25,7.0]),1.3,EYEC);stk(SO([4.25,7.0,4.42,7.04,4.58,7.13]),1.3,EYEC);});
  W.lit(king,[[0,'#5f80c0'],[.6,'#7093d4'],[1,'#5673b4']],[[4.6,9.6,2.6,'#e8b070',.4],[8.6,8.6,2.4,'#ffb870',.45]],{paint:sun(1.05)});W.rim(king,1,-.45,.09,'#8fb6f4',.42);W.put(king);
  const bed=W.layer(()=>{shadowE(5,14.35,5.6,.5,.7,'#0a0d1c');
    const fr=(x0,x1,y)=>{plank(x0,y,x1,y+.03,.36,'#7c5a40');grainOn(mulb(9),x0+.3,y,x1-.3,y+.03,.3,'#523a28',9)};[1.2,5.1,8.6].forEach((x,i)=>plank(x,13.6,x+.03,14.4,.3,'#6b4c36'));fr(.35,9.75,13.66);
    W.mattress(.75,9.35,t4,x=>t5(x)+.03,'#6f7a5c',{but:[2.2,3.9,6.9,8.4],deco:Y=>{cel(RPB([4.75,Y(4.75,.2),5.75,Y(5.75,.16),5.8,Y(5.8,.85),4.8,Y(4.8,.88)],.03,.02,4),'#94765a',{sd:.04,lw:.7})}});
    W.mattress(.5,9.05,t3,x=>t4(x)+.03,'#b98a4a',{but:[1.6,3.0,4.6,6.4,8.0],deco:Y=>{for(let i=0;i<22;i++){const x=.7+i*.4+(i%3)*.05,v=[.3,.68,.5][i%3];fl(EL(x,Y(x,v),.05,.035,i),'rgba(110,62,36,.6)')}}});
    W.mattress(.95,9.3,t2,x=>t3(x)+.03,'#8e4a48',{but:[2.0,3.7,7.1,8.6],deco:Y=>{for(let i=0;i<13;i++){const x=1.3+i*.62+(i%2)*.12,y=Y(x,i%2?.66:.34);for(let j=0;j<5;j++){const a=j*TAU/5+i;fl(EL(x+Math.cos(a)*.06,y+Math.sin(a)*.05,.04,.032,a),'rgba(226,190,158,.55)')}}}});
    // straw comes out of a tear
    [[9.2,11.62,9.62,11.5],[9.2,11.68,9.7,11.72],[9.22,11.72,9.55,11.95],[9.2,11.66,9.6,11.6]].forEach(a=>stk(SO(a),.8,'#d0a95c'));
    W.mattress(.62,9.12,t1,x=>t2(x)+.03,'#cfc3a8',{but:[],deco:Y=>{// ticking: pairs of blue threads, each woven in its own distance
      const R=mulb(12);for(let x=.9;x<9.1;x+=.3+R()*.16){const d=(x-5.2)*.02;[0,.07].forEach(e=>stk(SO([x+e,Y(x,-.05),x+e+d*.4,Y(x,.5),x+e+d,Y(x,1.05)]),e?.45:1,'rgba(74,92,128,.62)'))}}});
    post(.42,9.35,14.4,.36,5)});
  W.lit(bed,NIGHT,[[5.2,10.6,4.2,'#ffd08a',.6,.6],[9.1,8.8,2.6,'#ffbf78',.7],[.5,9.0,2.4,'#ffbf78',.7],[8.5,10.2,1.0,'#ffe9b4',.6]],{paint:sun(1.0)});W.put(bed);
  // ---- the quilt: one corner has been thrown up ----
  const quilt=W.layer(()=>{const Q=(u,v)=>{// a net that lies on the bed, hangs over its edge and is thrown up at the left
      const x=1.35+3.2*u-.2*v+.12*Math.sin(v*5+u*3),lift=Math.exp(-((u/.3)**2)),y=t1(1.35+3.2*u)-.12+2.3*v+.1*Math.sin(u*8+v*2)*v;return [x-lift*(.42+.35*Math.sin(v*3.1)),y-lift*(1.55-1.35*v)+.1*Math.sin(v*6)*lift]};
    const C=['#a9584a','#c79a55','#8f9484','#9a6a58','#d8c49c','#a39a62','#8a7c84'],n=6,m=4,bd=[];for(let i=0;i<=24;i++)bd.push(...Q(i/24,0));for(let i=1;i<=16;i++)bd.push(...Q(1,i/16));for(let i=23;i>=0;i--)bd.push(...Q(i/24,1+.03*Math.sin(i)));for(let i=15;i>0;i--)bd.push(...Q(0,i/16));
    const p=SP(bd,.8);inkSil(p,1);g.save();g.clip(p);for(let j=0;j<m;j++)for(let i=0;i<n;i++){const V=v=>v>=m?1.09:v/m,a=[];for(let k=0;k<4;k++)a.push(...Q((i+k/4)/n,V(j)));for(let k=0;k<4;k++)a.push(...Q((i+1)/n,V(j+k/4)));for(let k=4;k>0;k--)a.push(...Q((i+k/4)/n,V(j+1)));for(let k=4;k>0;k--)a.push(...Q(i/n,V(j+k/4)));const q=PL(a,1);q.closePath();q._bb=bbOf(a);const c=C[(i*3+j*5+(i*j)%3)%C.length];fl(q,c);
        g.save();g.clip(q);const [cx,cy]=Q((i+.5)/n,(j+.5)/m),k=(i+j*2)%4;if(k===0)[[-.13,-.1],[.12,-.12],[0,.05],[-.12,.16],[.14,.15]].forEach(([u,v])=>fl(EL(cx+u,cy+v,.035,.03),rgba('#efe0c0',.6)));if(k===2)[-.17,.0,.16].forEach(u=>stk(SO([cx+u,cy-.4,cx+u+.02,cy,cx+u-.02,cy+.4]),.8,rgba(hi(c,.14),.8)));g.restore();stk(q,.55,sh(c,.3))}
      // the folds where it hangs
      const fo=W.layer(()=>[[.27,.2,.1],[.5,.26,.0],[.68,.16,.3],[.86,.2,.15]].forEach(([u,w,v0])=>{const A=[],B=[];for(let i=0;i<=10;i++){const t=i/10,h=w/2*Math.sin(Math.PI*Math.min(1,.05+t*.72)),[x,y]=Q(u+.025*Math.sin(t*4),v0+(1.05-v0)*t);A.push(x-h*.4,y);B.unshift(y);B.unshift(x+h*1.6)}fl(PL([...A,...B],1),'rgba(38,24,44,.34)')}));W.put(fo,{blur:2.2});g.save();g.globalAlpha=.25;g.fillStyle=brushPat();g.fillRect(0,8,6,6);g.restore();g.restore();ink(p,1)});
  W.lit(quilt,NIGHT,[[3.9,10.7,2.6,'#ffd08a',.7],[.5,9.0,2.4,'#ffbf78',.75]],{paint:sun(.8)});W.put(quilt);
  tf(.44,9.36,2.3,()=>candle(0,0,.15,.9));W.glow(.44,8.85,1.8,'#ffae58',.5);
  // ---- the ceiling, with the row of carrots from above and the two holes ----
  // the other carrots of that row have grown right through it
  {const L=W.layer(()=>[[1.22,1.8,5.4,.1],[2.02,1.62,4.6,-.12],[2.8,1.72,5.6,.09],[6.35,1.5,5.8,-.1],[7.32,1.72,4.8,.12]].forEach(([x,y,s,a])=>tf(x,y,s,()=>carrot(0),a)));W.lit(L,'#8f9cc8',[[HX,2.6,3.6,'#ffd898',.8]]);W.put(L)}
  const PX=8.62,roof=W.layer(()=>{
    const a=[-1,-1,HX-.86,-1,HX-.78,.4,HX-1.02,1.3,HX-.8,2.05,HX-1.35,2.4,2.6,2.02,1.7,2.35,.9,2.2,.35,3.0,.15,4.4,-.1,5.6,-1,6],b=[HX+.86,-1,HX+.78,.6,HX+.98,1.5,HX+.76,1.95,HX+1.3,2.3,6.5,1.95,7.4,2.3,PX-.09,2.12,PX-.06,-1],c=[PX+.07,-1,PX+.09,2.16,9.35,2.45,9.7,3.4,9.9,4.8,11,6,11,-1];
    [[a,5,[-1,-1,HX,6]],[b,9,[HX,-1,PX,2.6]],[c,12,[PX,-1,11,6]]].forEach(([q,s,bb])=>{const p=PL(W.rough(q,.05,s,1.1));p._bb=bb;W.rock(p,'#8a6a52',s+30,{stones:.35,f:.9,st:.7})});
    W.root([HX-.8,1.2,HX-.35,1.7,HX-.55,2.3,HX-.3,2.75],.12);W.root([HX+.8,.8,HX+.5,1.4,HX+.72,2.2,HX+.5,2.7,HX+.62,3.1],.13);W.root([HX-.98,2.2,HX-1.05,2.8,HX-.9,3.2],.09);W.root([5.95,2.1,6.0,2.6,5.85,3.0],.08)});
  W.lit(roof,[[0,'#4c66a0'],[.16,'#5673b0'],[.4,'#3a5288']],[[HX,.7,1.9,'#ffe2a0',1],[HX,2.3,1.5,'#ffc878',.7],[PX,1.6,.7,'#ffe2a0',.8]]);W.rim(roof,1,.25,.08,'#ffdf9a',.3);W.put(roof);
  // ---- the thread of light through the hole of the post ----
  {const L=W.layer(()=>{const p=PL([PX-.055,-.2,PX+.06,-.2,PX-.02,9.8,PX-.17,9.8],1);p.closePath();fl(p,W.lg(0,0,0,10,[[0,'rgba(255,240,196,1)'],[.22,'rgba(255,232,170,.8)'],[1,'rgba(255,226,160,.5)']]))});W.put(L,{op:'screen',blur:.5});W.glow(PX-.1,9.75,.8,'#fff0c0',.5)}
  // ---- what comes down from the garden, and what has flown up from the bed ----
  const fly=W.layer(()=>{W.cabbage(4.0,3.45,.46,.4,3);W.cabbage(5.35,4.35,.4,-1.1,8);tf(4.95,2.55,3.7,()=>carrot(1),.75);
    const R=mulb(21);[[4.55,1.6,.13],[3.85,2.45,.1],[4.7,3.3,.15],[5.75,3.3,.09],[3.6,4.3,.12],[3.45,4.75,.08],[5.9,5.2,.12],[3.35,5.2,.07],[4.15,1.2,.08],[5.2,1.5,.07],[6.3,6.0,.07],[3.0,6.2,.08]].forEach(([x,y,r],i)=>cel(RPB([x-r,y-r*.5,x-r*.2,y-r*1.05,x+r*.9,y-r*.6,x+r*1.05,y+r*.4,x+r*.2,y+r,x-r*.9,y+r*.6],r*.3,.03,i),'#8a6248',{sd:.03,lw:.9}));
    // his slipper, his mug
    tf(9.05,6.9,1,()=>{cel(SP([-.42,.12,-.44,-.12,-.3,-.2,-.05,-.12,.12,-.3,.36,-.28,.5,-.06,.48,.13,.1,.17]),'#7f4a56',{sd:.07});cel(SP([-.14,-.12,.06,-.34,.18,-.33,.12,-.2,-.02,-.05]),'#d8c7a2',{sd:.03,lw:.85});stk(SO([-.43,.08,0,.1,.49,.07]),.6,'#4a2a30')},-.6);
    const F=[[2.95,3.75,.44,.4,0],[.65,6.6,.55,-.5,1],[3.25,3.35,.4,1.2,2],[6.6,3.3,.5,-.3,3],[7.2,6.35,.45,.8,4],[6.7,4.6,.38,2.2,5],[9.25,4.4,.45,.3,0],[7.75,8.5,.5,-1,1],[8.25,7.2,.42,.5,2],[9.4,9.3,.4,1.6,3],[1.25,6.95,.42,.9,5],[1.75,7.2,.4,-.8,3],[1.5,8.6,.44,.3,4],[2.2,9.75,.36,2,2],[5.55,5.55,.42,-.6,0],[2.85,6.05,.36,.2,1],[7.3,9.4,.38,-.4,5],[6.05,2.95,.32,1.1,2],[.6,5.2,.35,-1.2,3],[8.9,5.95,.3,1,4],[3.6,9.6,.36,.5,0]];F.forEach(([x,y,s,a,k])=>W.feather(x,y,s,a,k))});
  W.lit(fly,'#7f98cc',[[9,8.4,2.6,'#ffbf78',.5]],{paint:sun(1.1)});W.put(fly);
  // ---- the miner, coming down ----
  W.glow(1.7,4.6,2.6,'#6f9ad8',.34);
  BLOWS.air=BLOWS.air||(()=>{const p=clipAt(BLOWS.war,.77).slice();p[6]=-.16;p[8]=-.02;p[9]=.2;p[10]=.17;p[11]=.05;return [[0,p],[1,p]]})();
  const me=W.layer(()=>tf(1.95,5.6,1,()=>W.me(0,0,1.4,{lampA:0,shA:.001,tool:'war',clip:'air',q:.77,face:1}),.2));W.lit(me,'#a3b8e4',[[3.6,4.8,2.6,'#ffe0a0',.7]]);W.rim(me,1,-.35,.08,'#ffe9b0',.9);W.put(me);
  // ---- in front: the shaft once more, thin, with dust in it; the neighbours in the doorway ----
  air(.2,1.6,'screen');W.dust(110,'#fff2cc',5,{box:[3.2,.5,6.8,11],a:.75,r:.024});W.dust(40,'#cfe0ff',8,{box:[0,3,10,12],a:.35,r:.02});
  const nb=W.layer(()=>{const f=PL(W.rough([-1,14.35,2.4,14.3,5,14.42,8,14.34,11,14.4,11,16,-1,16],.04,6,1.4));f._bb=[-1,14.3,11,16];W.rock(f,'#6c5a54',14,{stones:.4,f:.8});
    W.foe('cheese',2.82,14.72,1);W.beast(bruteArt,1.05,14.85,1.15,1,{hd:.6});tf(1.05+.3*1.15,14.85-1.12*1.15,1.0,()=>{cel(SP([-.17,.06,-.12,-.09,.0,-.16,-.14,-.3,-.3,-.34,-.4,-.24,-.36,-.42,-.18,-.5,.04,-.38,.16,-.14,.2,.04]),'#7d90a6',{sd:.04});cel(CIR(-.4,-.21,.065),'#e6dac0',{sd:.02,lw:.85});cel(RPB([-.2,.03,.2,-.0,.21,.09,-.19,.12],.03,.02,2),'#e6dac0',{sd:.02,lw:.85})},-.22)});
  W.lit(nb,[[0,'#48609c'],[1,'#3a5088']],[[2.02,14.2,2.0,'#ffd08c',1.2],[5,14.2,3,'#d8a868',.3]]);W.put(nb);tf(2.08,14.76,2.2,()=>candle(0,0,.13,.6));W.glow(2.02,14.3,1.3,'#ffae58',.5);
  {const L=W.layer(()=>{W.feather(9.3,12.6,1.9,-.9,1,'#5a72ac');W.feather(.55,11.9,1.5,.5,2,'#536aa4')});0&&W.put(L,{blur:3,a:.8})}
  W.vig(.5,'#060a1a');
});
})();1
