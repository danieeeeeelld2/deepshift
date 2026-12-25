// the people of the village under the village, for the map and the page. All face +x, feet at y 0, about 1.2 units high
(()=>{const W=window.W1;
// a mole on its hind legs. o: f face, sh its shirt's colour or null, cap its nightcap's colour (or 'paper': a baker's), it what it holds (candle, pillow, clock, pan, stick, null), fat, tall, yawn, awake, look
W.mole=(x,y,s,o)=>tf(x,y,s,()=>{o=o||{};const f=o.f||1;g.scale(f,1);const fat=o.fat||1,h=o.tall||1,fur=o.fur||'#6d574c',fur2=sh(fur,.12),pink='#cf9a88',Y=v=>v*h,X=v=>v*fat,R=mulb((x*13+y*7+3)*9|0);
  // the far foot and the far arm
  cel(SP([X(.02),.0,X(.0),-.07,X(.12),-.09,X(.27),-.05,X(.31),-.01,X(.14),.015]),mix(pink,'#5a3630',.35),{sd:0,lw:.8});
  const S=[X(.03),Y(-.62)],arm=(H,w,c,far)=>{const mx=(S[0]+H[0])/2,my=(S[1]+H[1])/2+.09;taper([S[0]+(far?.06:0),S[1],mx+.02,my,H[0],H[1]],w,w*.62,c,{lw:.9})},claws=(H,a,c)=>tf(H[0],H[1],1,()=>{[-.45,0,.45].forEach(q=>tf(0,0,1,()=>cel(SP([-.018,0,-.012,-.085,.0,-.115,.014,-.085,.018,0]),'#e6dcc8',{sd:0,lw:.55}),q));cel(EL(0,.02,.058,.05),c,{sd:.012,lw:.8})},a);
  if(o.it==='pan'){const H=[X(.3),Y(-.93)];arm(H,.12,sh(fur,.14),1);claws(H,.4,mix(pink,'#5a3630',.25))}
  if(o.it==='pillow'){cel(SP([X(.02),Y(-.7),X(.12),Y(-.8),X(.34),Y(-.76),X(.42),Y(-.6),X(.44),Y(-.34),X(.36),Y(-.2),X(.12),Y(-.22),X(.02),Y(-.36)]),'#dccfb2',{sd:.05,lw:.9});stk(SO([X(.3),Y(-.7),X(.33),Y(-.5),X(.29),Y(-.3)]),.45,'#a8967a')}
  // the body in its shirt
  const c=o.sh===null?fur:(o.sh||'#b9c0b4'),B=SP([X(-.27),Y(-.1),X(-.33),Y(-.36),X(-.27),Y(-.66),X(-.1),Y(-.82),X(.12),Y(-.8),X(.25),Y(-.58),X(.3),Y(-.3),X(.29),Y(-.1),X(.12),Y(-.065),X(-.1),Y(-.075)]);cel(B,c,{sd:.08,dx:-.5,lw:1});
  g.save();g.clip(B);if(o.sh!==null){stk(SO([X(-.2),Y(-.4),X(-.22),Y(-.08)]),.45,sh(c,.22));stk(SO([X(.06),Y(-.3),X(.08),Y(-.07)]),.45,sh(c,.22));if(o.stripe)for(let i=-3;i<5;i++)fl(PL([X(i*.09),0,X(i*.09+.035),0,X(i*.085+.03),Y(-.9),X(i*.085),Y(-.9)]),rgba(o.stripe,.5));if(o.patch)cel(RPB([X(-.18),Y(-.3),X(-.06),Y(-.31),X(-.05),Y(-.19),X(-.17),Y(-.18)],.01,.01,5),o.patch,{sd:0,lw:.55})}else fl(SP([X(.06),Y(-.78),X(.26),Y(-.6),X(.32),Y(-.2),X(.1),Y(-.04),X(.02),Y(-.4)]),'#a98f7a');g.restore();ink(B,1);
  if(o.apron){const A=SP([X(.02),Y(-.66),X(.2),Y(-.66),X(.3),Y(-.4),X(.33),Y(-.12),X(.18),Y(-.09),X(.02),Y(-.12),X(-.03),Y(-.4)]);cel(A,'#d9cdb4',{sd:.03,lw:.85});cord(SO([X(-.29),Y(-.45),X(-.1),Y(-.42),X(.02),Y(-.44)]),.03,'#d9cdb4');fl(EL(X(.16),Y(-.3),.045,.03,.5),rgba('#8a6a4a',.5))}
  cel(SP([X(-.2),.01,X(-.2),-.07,X(-.06),-.1,X(.08),-.06,X(.12),-.01,X(-.04),.025]),pink,{sd:0,lw:.8});
  // the head: low on the shoulders, the snout forward
  tf(X(.02),Y(-.8),1,()=>{const y=o.yawn?1:0,Hd=SP(y?[-.2,.04,-.25,-.14,-.12,-.3,.08,-.31,.24,-.24,.38,-.2,.4,-.13,.28,-.09,.2,-.03,.3,.05,.24,.1,.08,.12,-.08,.11]:[-.2,.03,-.25,-.14,-.12,-.29,.08,-.29,.25,-.2,.42,-.1,.42,-.03,.28,.05,.08,.1,-.08,.1]);
    if(y){fl(SP([.1,-.05,.3,-.12,.3,.06,.1,.06]),'#6a2f30')}cel(Hd,fur,{sd:.05,dx:-.4,sc:fur2,lw:1});g.save();g.clip(Hd);fl(y?SP([.24,-.3,.45,-.24,.45,-.08,.24,-.1]):SP([.24,-.3,.5,-.2,.5,.05,.26,.1,.2,-.06]),'#a58f82');g.restore();ink(Hd,1);moleNose(y?.41:.44,y?-.175:-.07,.052);
    if(o.awake){fl(CIR(.13,-.14,.03),OUT);fl(CIR(.14,-.15,.01),'#e8dcc8')}else{stk(SO([.07,-.125,.12,-.1,.18,-.125]),.95);stk(SO([.075,-.075,.125,-.055,.17,-.075]),.45,sh(fur,.25))}
    // the cap: over the crown, its tail falls behind
    if(o.cap==='paper'){const p=OPL([-.2,-.2,-.24,-.4,-.05,-.52,.1,-.42,.13,-.24]);p.closePath();p._bb=[-.24,-.52,.13,-.2];cel(p,'#e2d8c2',{sd:.03,lw:.9});stk(PL([-.05,-.51,-.06,-.25],1),.45,'#a8987c')}
    else if(o.cap){const w=o.wind||0,p=SP([-.23,-.1,-.25,-.26,-.16,-.42,.0,-.47,-.12-w*.2,-.5,-.3-w*.25,-.44+w*.05,-.42-w*.2,-.25+w*.12,-.4-w*.2,-.12+w*.16,-.34-w*.1,-.18+w*.1,-.3,-.28,-.26,-.3].slice(0,0).concat([-.24,-.12,-.24,-.28,-.12,-.42,.04,-.4,.15,-.24,.0,-.22,-.12,-.17]));
      const tail=SP([-.2,-.34,-.06,-.46,-.2-w*.2,-.5,-.38-w*.25,-.38,-.44-w*.2,-.16+w*.18,-.38-w*.18,-.14+w*.18,-.32-w*.1,-.28]);cel(tail,sh(o.cap,.06),{sd:.02,lw:.9});cel(p,o.cap,{sd:.03,lw:.95});cel(RPB([-.27,-.16,-.1,-.24,.02,-.28,.17,-.27,.17,-.2,.02,-.21,-.1,-.17,-.26,-.09],.02,.01,3),'#e4dac2',{sd:.01,lw:.75});cel(CIR(-.41-w*.2,-.1+w*.18,.05),'#e4dac2',{sd:.012,lw:.75})}
  },o.look||0);
  // the near arm and what it carries
  const fc=o.sh===null?fur:c;if(o.it==='candle'){const H=[X(.4),Y(-.44)];arm(H,.14,fc);cel(SP([H[0]-.1,H[1]-.05,H[0]+.1,H[1]-.05,H[0]+.07,H[1],H[0]-.07,H[1]]),'#a8874a',{sd:.01,lw:.75});cel(OPL([H[0]-.028,H[1]-.05,H[0]-.026,H[1]-.18,H[0]+.026,H[1]-.18,H[0]+.028,H[1]-.05]),'#eadfc4',{sd:0,lw:.7});fl(SP([H[0]-.026,H[1]-.21,H[0]+(o.wind||0)*.05,H[1]-.33,H[0]+.026,H[1]-.21,H[0],H[1]-.185]),'#ffe08a');stk(SP([H[0]-.026,H[1]-.21,H[0]+(o.wind||0)*.05,H[1]-.33,H[0]+.026,H[1]-.21,H[0],H[1]-.185]),.45,'#b3702c');claws([H[0]-.02,H[1]+.02],1.4,pink)}
  else if(o.it==='pillow'){const H=[X(.3),Y(-.42)];arm(H,.14,fc);claws(H,1.5,pink)}
  else if(o.it==='clock'){const H=[X(.33),Y(-.42)];arm(H,.14,fc);tf(H[0]+.07,H[1]-.05,1,()=>{[[-.07,-.1],[.07,-.1]].forEach(([a,b])=>cel(CIR(a,b,.04),'#c9a24a',{sd:.01,lw:.65}));cel(CIR(0,0,.12),'#b0584a',{sd:.02,lw:.85});fl(CIR(0,0,.085),'#efe6cf');stk(CIR(0,0,.085),.5);stk(PL([0,0,0,-.06],1),.6);stk(PL([0,0,.045,.02],1),.6)});claws(H,1.2,pink)}
  else if(o.it==='pan'){const H=[X(.38),Y(-.9)];arm(H,.14,fc);cord(PL([H[0]-.02,H[1],H[0]+.2,H[1]-.06],1),.035,'#6d7280');cel(SP([H[0]+.16,H[1]-.13,H[0]+.56,H[1]-.16,H[0]+.52,H[1]-.03,H[0]+.36,H[1]-.0,H[0]+.2,H[1]-.02]),'#565b66',{sd:.02,lw:.9});claws(H,.6,pink)}
  else if(o.it==='stick'){const H=[X(.36),Y(-.66)];arm(H,.14,fc);cord(PL(o.tip?[H[0]-.05,H[1]+.09,...o.tip]:[H[0]-.06,H[1]+.06,H[0]+.5,H[1]-.5],1),.03,'#a9774a');claws(H,.8,pink)}
  else{const H=[X(o.hx===undefined?.2:o.hx),Y(o.hy===undefined?-.34:o.hy)];arm(H,.14,fc);claws(H,2.4,pink)}
});
// a rat asleep, rolled up: the tail goes round it, the nose lies on the tail
W.ratNap=(x,y,s,f,o)=>tf(x,y,s,()=>{g.scale(f,1);o=o||{};const fur=o.fur||'#7c6a5c',f2=sh(fur,.12),pink='#c8928a';const B=SP([-.42,-.02,-.5,-.2,-.38,-.42,-.1,-.5,.18,-.42,.36,-.24,.36,-.06,.2,.01,-.1,.02]);cel(B,fur,{sd:.09,dx:-.5,sc:f2,lw:1});g.save();g.clip(B);[[-.34,-.3,-.27,-.24],[-.14,-.42,-.06,-.38],[-.3,-.14,-.22,-.1]].forEach(a=>stk(SO(a),.4,f2));g.restore();
  const Hd=SP([.02,-.06,.04,-.24,.18,-.32,.32,-.25,.5,-.12,.56,-.05,.48,.0,.26,.01]);cel(Hd,hi(fur,.03),{sd:.04,dx:-.4,sc:f2,lw:.95});cel(EL(.13,-.3,.085,.08,-.4),fur,{sd:.015,lw:.9});fl(EL(.13,-.295,.05,.045,-.4),pink);fl(CIR(.555,-.06,.03),pink);stk(CIR(.555,-.06,.03),.6);stk(SO([.28,-.14,.33,-.12,.38,-.135]),.8);
  taper([-.4,-.04,-.1,.05,.3,.045,.62,.03,.7,-.06],.075,.02,pink,{sd:.01,lw:.8});if(o.pot!==undefined&&W.pot)W.pot(.16,-.24,.9,-.35,o.pot)});
// a face at a window: only a head with its cap, the sill hides the rest
W.head=(x,y,s,f,cap,o)=>{g.save();g.beginPath();g.rect(x-s*.7,y-s*1.2,s*1.4,s*1.2);g.clip();W.mole(x,y+s*.72,s,Object.assign({f,cap,sh:'#c9c0a8'},o));g.restore()};
W.pic('t_folk',{w:15,h:5,u:70},()=>{W.all('#4a6a70');const Y=2.2;W.mole(.8,Y,1.3,{it:'candle',cap:'#a84a3e'});W.mole(2.3,Y,1.3,{it:'pillow',cap:'#5d7a8c',sh:'#cdbf9f',stripe:'#8c6a5a',fat:1.15});W.mole(3.8,Y,1.2,{it:'clock',cap:'#7a8a4e',sh:'#b98a8a',tall:1.12,yawn:1});W.mole(5.3,Y,.9,{cap:'#a84a3e',sh:'#d8cba8',it:null,fat:.9});W.mole(6.7,Y,1.3,{cap:'paper',apron:1,sh:null,it:'pan',awake:1});W.mole(8.5,Y,1.3,{cap:null,sh:'#8c6a78',it:'stick',awake:1});W.ratNap(10.6,Y,1.3,1);W.ratNap(12.2,Y,1.2,-1,{fur:'#8a7450',pot:0});W.head(13.8,1.6,1,1,'#a84a3e');
  if(W.potRat){tf(1.2,4.6,1.1,()=>W.potRat({}))}W.foe('rat',4,4.6,-1,{walk:1.4});W.foe('shiver',6,4.6,1);W.me(8,4.6,.8,{})});
})();1
