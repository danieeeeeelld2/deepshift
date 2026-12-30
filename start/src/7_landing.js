/* ---- out of the shaft the claws dug, through the roof of the old gallery and down to its floor: one fall, seen by one eye.
   GSM: where that roof is; it is the lower end of the shaft above (21.6 in its units), and one unit here is one and a half up there. As long as any of the shaft is in the picture it is painted by the fall's own hand.
   The boards nailed over the hole have been pushed through from below, by whoever sent the pole up; there is a gap in their middle, wide enough for a pole, and what is left of them breaks under him. The last piece of them takes its time ---- */
const GSM=-9.95,GPT=.62,// (GPT: how long before he lands he goes through the boards, about; it is worked out in galGo)
  GBD=[],GBS=[[-.52,-.07,.1,-.09,.2,-.05,.44,-.06,.5,.02,.36,.04,.47,.09,.1,.07,-.1,.09,-.5,.06],[-.34,-.08,.12,-.07,.36,-.09,.31,-.01,.4,.03,.22,.05,.3,.09,-.05,.07,-.35,.08],[-.26,-.07,-.02,-.06,.22,-.08,.14,.0,.27,.05,-.06,.07,-.18,.05,-.28,.08],[-.42,-.06,-.2,-.09,.3,-.07,.42,-.03,.33,.0,.44,.06,.08,.07,-.3,.05,-.42,.08]],
  // a piece of an old board, broken at both ends
  gBoard=i=>own('gbd'+i,[-.6,-.16,.6,.16],()=>{const p=PL(GBS[i],1);p.closePath();p._bb=[-.5,-.09,.5,.09];cel(p,['#7a5638','#6d4c33','#80603f','#74522f'][i],{sd:.035,lw:1,sc:'#4d3322'});g.save();g.clip(p);stk(SO([-.4,-.02,-.05,.0,.3,-.015]),.45,'#4d3322');stk(SO([-.2,.035,.05,.03,.22,.04]),.4,'#4d3322');g.restore()}),
  // the roof: what is left of it on both sides, and as long as nobody has come through, the broken boards that reach into the hole from both sides, with the light between them
  gRoof=()=>{g.save();g.translate(GLX,GSM);const W=SW/u/GA.z/2+4,x0=GA.cx-GLX-W,x1=GA.cx-GLX+W;
    for(const[d,X,E]of[[-1,-x0,[.98,-.3,.86,-.2,.9,-.08,.8,.02,.88,.12,.86,.2,.97,.26,1.02,.36]],[1,x1,[1.0,-.31,.9,-.22,.95,-.1,.84,-.02,.9,.1,.87,.19,.99,.24,1.03,.36]]]){const p=new Path2D();p.moveTo(d*E[0],E[1]);for(let i=2;i<E.length;i+=2)p.lineTo(d*E[i],E[i+1]);for(let x=1.4;x<X+.7;x+=.7)p.lineTo(d*x,.3+.05*Math.sin(x*1.9)+.03*Math.sin(x*4.3+2));for(let x=X+.7;x>1.1;x-=.7)p.lineTo(d*x,-.3+.05*Math.sin(x*2.3+1)+.03*Math.sin(x*5.1));p.closePath();fl(p,'#1f130e')}
    putOwn(own('groof',[-2.6,-.5,2.6,.62],()=>{const w='#5a3f2a',o={sd:.05,sc:'#37241a',lw:1},L='#d99a52',P=(a,c)=>{const p=PL(a,1);p.closePath();const x=a.filter((v,i)=>!(i%2)),y=a.filter((v,i)=>i%2);p._bb=[Math.min(...x),Math.min(...y),Math.max(...x),Math.max(...y)];cel(p,c||w,o);return p};
      // the beam at the back of the hole: the earth above rests on it, and below it the shaft is narrower
      P([-1.3,-.17,-.4,-.19,.5,-.165,1.3,-.18,1.3,.1,.4,.085,-.5,.11,-1.3,.09],'#4a3121');stk(SO([-.9,-.05,-.3,-.035,.2,-.06]),.45,'#33211a');stk(SO([.3,.03,.6,.02,.9,.035]),.45,'#33211a');
      // the boards that are left, broken off and bent down, then the beams they were nailed on
      P([-1.75,-.3,-1.0,-.27,-.78,-.16,-.6,.02,-.7,.03,-.66,.13,-.86,.03,-1.02,-.1,-1.75,-.14]);P([1.7,-.31,.98,-.28,.8,-.14,.7,.1,.79,.06,.82,.18,.95,.0,1.06,-.12,1.7,-.15],'#64472f');P([-1.6,.13,-1.02,.14,-.84,.24,-.9,.29,-.8,.38,-1.0,.33,-1.12,.27,-1.6,.27],'#4f3725');
      P([-2.6,-.16,-1.04,-.14,-.98,.0,-1.03,.17,-2.6,.16]);P([2.6,-.17,1.05,-.15,1.0,.02,1.06,.17,2.6,.15],'#543a26');stk(SO([-2.4,-.02,-1.8,.01,-1.3,-.02]),.5,'#37241a');stk(SO([1.3,.0,1.8,-.03,2.4,.01]),.5,'#37241a');
      for(const[x,y]of[[-1.3,-.2],[1.28,-.21]]){fl(CIR(x,y,.034),OUT);fl(CIR(x-.008,y-.01,.017),'#8d8478')}
      // the light is below: every lower edge has some of it
      for(const l of[[-.98,.085,-.5,.095,.4,.075,.98,.08],[-1.02,.145,-1.4,.14,-2.0,.14],[1.06,.145,1.5,.135,2.1,.13],[-.86,-.0,-.98,-.1,-1.1,-.15],[.84,.13,.95,-.03,1.05,-.13]])stk(PL(l),1.1,L)}));
    if(!GA.rb)for(const[x,y,a,s,i]of[[-.8,-.24,-.1,.92,0],[.86,-.2,.13,-.84,3],[-.86,-.02,.06,.8,2],[.84,.03,-.05,-.9,1],[-.82,.2,.1,.95,3],[.88,.24,.02,-.8,2]]){g.save();g.translate(x,y);g.rotate(a);g.scale(s,Math.abs(s)>.9?1.25:1.35);putOwn(gBoard(i));g.restore()}
    g.restore()},
  // the outline of the hollow, its shaft open at the top (the roof is drawn over that)
  GCUP=SO(CAVE.map((v,i)=>i%2&&v<-9.5&&CAVE[i-1]<4?v-3:v)),
  // the gold that shone up to him from down here: in the shaft it is strong, and he comes out of it into the dusk
  gGold=a=>{if(a<.015)return;g.save();g.clip(GCLO);g.globalCompositeOperation='screen';const y0=GSM,q=g.createLinearGradient(0,y0,0,-.2);[[0,.86],[.1,.72],[.3,.62],[.5,.5],[.62,.36],[.75,.2],[.88,.07],[1,0]].forEach(([p,v])=>q.addColorStop(p,`!rgba(255,152,68,${v*a})`));g.fillStyle=q;const p=new Path2D();p.moveTo(1.3,y0-.2);p.lineTo(3.7,y0-.2);p.lineTo(3.7,-5.1);p.lineTo(3.87,-4.7);p.lineTo(3.87,.4);p.lineTo(-.4,.4);p.lineTo(-.4,-5.1);p.closePath();g.fill(p);
    // the middle of the shaft has most of it, its sides turn away; and whoever dug it has left his claws all the way down
    {g.save();g.translate(GLX+.03,-8.5);g.scale(.95,4.1);const m=g.createRadialGradient(0,0,0,0,0,1);[[0,.32],[.35,.27],[.7,.12],[1,0]].forEach(([p,v])=>m.addColorStop(p,`!rgba(255,204,120,${v*a})`));g.fillStyle=m;g.fillRect(-1,-1,2,2);g.restore()}
    g.globalCompositeOperation='multiply';g.lineWidth=.56;g.strokeStyle=`rgba(120,54,30,${.42*Math.min(1,a*1.4)})`;g.stroke(GCUP);g.globalCompositeOperation='source-over';
    g.globalAlpha*=Math.min(1,a*1.15);g.translate(GLX,y0);putOwn(own('gclaw',[-.8,0,.8,5.1],()=>{const R=mulb(41);for(const[x,y,l,b,n]of[[-.2,.5,.7,.16,4],[.34,1.05,.62,-.2,3],[-.36,1.75,.74,.1,4],[.2,2.35,.66,-.14,4],[-.24,3.15,.6,.2,3],[.3,3.7,.7,-.1,4]])for(let i=0;i<n;i++){const o=i-(n-1)/2,X=x+o*.105+(R()-.5)*.03,L=l*(1-.2*Math.abs(o-.3)+(R()-.5)*.16),Y=y+.05*o*Math.sign(b)+(R()-.5)*.08,P=[X,Y,X+b*.34,Y+L*.34,X+b*.8,Y+L*.72,X+b,Y+L];stk(SO(P),.9,'#8f4f26');stk(SO(P.map((v,j)=>j%2?v+.008:v+.017)),.45,'#f2b978')}}));g.restore()},
  /* the light down here is a lantern. Whoever pushed the pole up has it standing beside the heap: it shines up the shaft, and it throws the shadow of whoever bends over it. When he comes down on the heap it hops, falls over, comes to lie before the post, and goes out; that is why it is dark here from then on.
     lnF: how well it burns; lnA: where it is and how far it has fallen over */
  LNX=3.06,LNR=5.4,lnF=()=>{const t=GA.rt;if(GA.ph!=='l')return 0;return t<.05?1:t<LNO?lerp(1,.35,(t-.05)/(LNO-.05))*(.72+.28*Math.sin(t*61)*Math.sin(t*23)):0},LNO=.7,
  lnA=()=>{const t=GA.ph==='l'?GA.rt:9,h=t>0&&t<.24?.2*Math.sin(Math.PI*t/.24):0,k=clamp((t-.12)/.3,0,1);return[LNX+.03*ease(clamp((t-.1)/.5,0,1)),GLY+.07-h,1.62*k*k+(t>.42?.1*Math.sin((t-.42)*22)*Math.exp(-(t-.42)*7):0)]},
  gLant=()=>{const[x,y,a]=lnA(),f=lnF(),s=1.12,t0=GA.rt;gShade(x+.1,GLY+.0,.3,.4);if(f>0){g.save();g.globalCompositeOperation='screen';const X=x+.2*Math.sin(a),Y=y-.22,q=g.createRadialGradient(X,Y,0,X,Y,LNR);[[0,.86],[.05,.62],[.16,.42],[.34,.28],[.58,.14],[.8,.05],[1,0]].forEach(([p,v])=>q.addColorStop(p,`!rgba(255,178,92,${v*f})`));g.clip(GCLO);g.fillStyle=q;g.fillRect(X-LNR,Y-LNR,LNR*2,LNR+.8);g.restore()}
    // it turns over the lower edge of its foot
    g.save();g.translate(x+.12*s,y);g.rotate(a);g.translate(-.12*s,-.38*s);if(f>0)putOwn(own('glan1',[-.2,-.16,.2,.42],()=>lantern(0,0,1,1),s));else putOwn(tone(HXf('#7d6864'),0,()=>own('glan0',[-.2,-.16,.2,.42],()=>lantern(0,0,1))));g.restore();
    // the wick smokes for a moment when it has gone out
    const w=GA.ph==='l'&&t0>LNO?ease(clamp((t0-LNO)/.25,0,1))*(1-ease(clamp((t0-LNO-1)/1.1,0,1))):0;if(w>.03){g.save();g.translate(x+.36,y-.24);g.scale(1/U,1/U);smokeThread(0,0,.62*w,GA.T);g.restore()}},
  // what came down here before him: the post, and the umbrella with which he was pulled. They stick in the heap or lie beside it
  gPole=()=>putOwn(tone(HXf('#a58d88'),0,()=>own('gpole',[.4,-1.75,2.6,.45],()=>{const k=GSC/SZ,at=(x,y,a,f)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(k,k);f();g.restore()};
    at(1.98,.12,-.5,()=>{g.translate(0,-1.75);post(0,1.9,1.9,0);bind(-.012,1.2,.3,'#d8c7a4',3)});at(1.74,.02,-.8,()=>{g.scale(1,-1);brolly(0,-.55)})}))),
  // he goes through the boards
  gBreak=()=>{const G=GA;G.rb=1;sfx('brk',.8,.8);sfx('crack',.6,.8);sfx('slip',.4,.9);shake(.05);for(let i=0;i<4;i++)GBD.push({i,x:GLX+[.32,-.5,.42,-.28][i],y:GSM+[0,.1,.2,-.1][i],vx:[0,-.2,.1,.15][i],vy:[-4.5,2.2,3.6,.4][i],a:rand(-.4,.4),va:[7,-6,8,-9][i],n:0,s:[1,.95,1.05,.8][i],fl:GLY+[.0,.12,.2,.04][i],l:i?0:1});for(let i=0;i<9;i++)BITS.push({k:'c',i:(Math.random()*6)|0,x:GLX+rand(-.6,.6),y:GSM+rand(-.2,.3),vx:rand(-1,1),vy:rand(-2,3),r:1,a:rand(0,6),va:rand(-9,9),g:9.5,fl:rand(.1,.34),t:0,T:rand(1.8,2.6)})},
  gBoards=dt=>{const G=GA;for(const q of GBD){if(q.n>3)continue;
      // the last one: it strikes the edge of the shaft, turns over in the air and comes down on a saucepan
      if(q.l===1){const t=G.rt+G.tb,D=1.08+G.tb,k=t/D,yy=lerp(GSM,-.8,0)+q.v0*t+.5*GG*t*t;q.a+=q.va*dt;q.y=yy;const e=D-.33;if(t<e)q.x=lerp(GLX+.32,3.12,t/e);else{if(t-dt<e){sfx('tock',.4,.8);q.va=-9}q.x=lerp(3.12,4.62,(t-e)/.33)}if(G.rt>=1.08){q.l=2;q.y=-.86;q.vx=-1.1;q.vy=-2.6;q.va=-8;q.a=0;gBonk()}continue}
      q.vy+=GG*.9*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.a+=q.va*dt;const w=q.y<-5?1.95:.95,W=q.y<-5?3.1:q.l?4.4:3.6;if(q.x<w||q.x>W){q.x=clamp(q.x,w,W);q.vx*=-.5;q.va*=-.7}
      if(q.y>q.fl-.05&&q.vy>0){q.n++;const v=q.vy;q.y=q.fl-.05;sfx('tock',Math.min(.5,.07*v),rand(.75,1.1));if(v>1.6&&q.n<3){q.vy=-v*.26;q.vx=(q.vx||.2)*.6+rand(-.4,.4);q.va*=.5;gDust(q.x,q.fl,1,.5)}else{q.n=9;q.vy=q.vx=0;q.a=Math.round(q.a/Math.PI)*Math.PI+rand(-.09,.09)}}}},
  gBonk=()=>{const R=GA.R;sfx('dpot',.95,.85);sfx('ratD',.4,1.4);R.pv=0;R.bk=1;R.sq=.24;shake(.014)};
/* ---- whoever stands there and looks up: its fright. rt: seconds since he landed. The blow lifts it and its saucepan off the ground, and the two of them stare at each other. Then the last board comes down on it, the saucepan is over its eyes, and blind as it is it runs for the hole and into its edge, twice ---- */
const GRT=[[-9,4.9],[1.12,4.9],[1.17,4.78],[1.25,5.03],[1.31,5.06],[1.44,5.7],[1.66,6.6]],
  potIn=()=>{Object.assign(GA.R={},{x:4.9,v:0,f:-1,fw:1,walk:0,wd:0,lu:0,sq:0,hd:1,sn:0,h:0,pa:0,px:0,py:0,pf:0,rl:-1,po:null,in:0,H:[],to:null,sl:0,kn:null,pend:0,tp:-9,idle:0,ans:0,dr:0,p0:0,bl:0,bk:0})},
  potRun=dt=>{const R=GA.R,t=GA.rt,d=x=>t>=x&&t-dt<x,x0=R.x,E=(a,b)=>ease(clamp((t-a)/(b-a),0,1));if(GA.ph==='l'){if(d(.42)){sfx('dpot',.4,1.9);sfx('tock',.35,1.5)}if(d(LNO))sfx('slid',.12,2)}R.x=kf_(GRT.map(([a,b])=>[a,[b]]),t)[0]+(t>.4&&t<1.08?.004*Math.sin(t*70):0);R.walk+=Math.abs(R.x-x0)*stepsPer({k:'rat',sc:RZ},4);
    // it looks up into the shaft from where the noise comes, sees what is coming, and ducks; then its head stays where he stands on his handle
    R.hd=t<-.3?1:t<.05?lerp(1,.1,E(-.3,-.05)):t<1.08?lerp(.1,.62,E(.3,.5))+.25*E(1.0,1.08):0;R.sq=t<0?.16*E(-.24,-.04):R.sq*Math.exp(-dt*9);R.h=t>0&&t<.27?.24*Math.sin(Math.PI*t/.27):t>1.1&&t<1.24?.12*Math.sin(Math.PI*(t-1.1)/.14):0;
    if(d(0)){R.sq=0;R.pv=5}if(d(.27))R.sq=.14;
    R.py=t>.02&&t<.44?-.42*Math.sin(Math.PI*(t-.02)/.42):R.bk?lerp(.075,0,E(1.56,1.68)):0;if(d(.44)){sfx('tock',.4,1.2);sfx('dpot',.22,1.3);R.pv=4;R.p0=-.34}
    R.bl=t>.8&&t<.9?1:0;
    R.fw=t>1.12&&t<1.2?Math.max(.12,Math.abs(1-2*(t-1.12)/.08)):1;R.f=t<1.16?-1:1;R.px=-.075*E(.3,.44)*(1-E(1.02,1.08));if(R.bk||t>1.2)R.p0=0;R.gp=.34*E(.42,.52)*(1-E(1.06,1.1));
    for(const x of[1.34,1.52])if(d(x)){sfx('dpot',x>1.4?.7:.95,x>1.4?1.2:1);R.pv=x>1.4?7:10;R.sq=.16;shake(.012);gDust(5.3,-.86,2,.6);gChips(5.3,-.86,2,.6)}if(d(1.62))sfx('pop',.5,.9);
    R.pv=(R.pv||0)+(-190*(R.pa-R.p0+(t>1.5&&t<1.64?.4:0))-9*(R.pv||0))*dt;R.pa=clamp(R.pa+R.pv*dt,-.9,.6);
    if(t>1.34&&t<1.62)R.walk+=24*dt;R.in=t>1.34?1:0;if(t>1.95&&GA.ph==='p'){R.ph='c';R.v=0;R.in=2;R.py=0;R.bk=0;R.bl=0}};
