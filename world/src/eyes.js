// "It has been here all along": the moment the two eyes light up behind him
(()=>{const W=window.W1;
/* ---- the same small helpers as in p_evening.js, so that this file stands alone ---- */
const cv=(fn=>{const v=W.view,c=document.createElement('canvas');c.width=v.W;c.height=v.H;const x=c.getContext('2d');fn(x,v.u*W.D,v);return c});
const rim=((layer,lx,ly,c,w,o)=>{o=o||{};const q=Math.hypot(lx,ly)||1,d=o.d===undefined?OLW*.8/W.view.u:o.d;lx/=q;ly/=q;return cv((x,k,v)=>{x.drawImage(layer,-lx*d*k,-ly*d*k);x.globalCompositeOperation='destination-in';x.drawImage(layer,0,0);x.globalCompositeOperation='destination-out';x.drawImage(layer,-lx*(d+w)*k,-ly*(d+w)*k);x.globalCompositeOperation='source-in';
  if(o.L){const [a,b,r]=o.L,G=x.createRadialGradient(a*k,b*k,0,a*k,b*k,r*k);G.addColorStop(0,c);G.addColorStop(.6,rgba(c,.7));G.addColorStop(1,rgba(c,0));x.fillStyle=G}else x.fillStyle=c;x.fillRect(0,0,v.W,v.H)})});
// a piece of broken floor: flat above, torn below. (x,y) the middle of its top, w how wide, h how deep; a how far it has turned
W.shard=(x,y,w,h,sd)=>{const R=mulb(sd),q=(a,b)=>a+R()*(b-a),m=R()<.5?-1:1,P=[-.5,q(-.02,.03)/h,-q(.15,.25),q(-.03,.02)/h,q(.1,.25),q(-.02,.03)/h,.5,q(-.03,.02)/h,q(.5,.56),q(.14,.22),q(.45,.5),q(.34,.44)];
  // one side breaks off early, the other hangs down in one lump
  P.push(q(.3,.38),q(.44,.52),q(.27,.34),q(.68,.78),q(.08,.16),q(.72,.84),q(-.02,.04),q(.98,1.08),-q(.24,.32),q(.92,1.02),-q(.42,.48),q(.72,.84),-q(.4,.45),q(.5,.6),-q(.53,.6),q(.3,.4),-q(.5,.56),q(.12,.2));for(let i=0;i<P.length;i+=2){P[i]*=w*m;P[i+1]*=h}
  const Q=W.rough(P,.05,sd,.8);for(let i=0;i<Q.length;i+=2){Q[i]+=x;Q[i+1]+=y}const p=PL(Q,1);p.closePath();p._bb=[x-w*.62,y-.12,x+w*.62,y+h];return p};
// the end of a board that was torn off: splinters of different lengths. (x0,y0) sound end, (x1,y1) torn end
W.torn=(x0,y0,x1,y1,w,c,sd)=>{const R=mulb(sd),L=Math.hypot(x1-x0,y1-y0);tf(x0,y0,1,()=>{const n=4,P=[0,-w/2,L*.5,-w/2+.01];for(let i=0;i<n;i++){const y=-w/2+w*(i+.12)/n;P.push(L*(.93+R()*.07)+(i%2?.1:.24)*w*(1+R()*2.2),y+w*.03,L*(.8+R()*.1)-(i%2)*.03,y+w*.75/n)}P.push(L*.5,w/2,0,w/2);const p=RPB(P,.008,.01,sd);cel(p,c,{sd:w*.25,lw:.9});stk(SO([.04,-w*.15,L*.4,-w*.1,L*.78,-w*.18]),.42,sh(c,.2));stk(SO([.1,w*.2,L*.5,w*.24,L*.85,w*.14]),.42,sh(c,.2))},Math.atan2(y1-y0,x1-x0))};
// the miner with weak knees: his body wants to go to the right, his face is turned back over his shoulder. (x,y) his feet
W.scared=(x,y,s)=>{let lamp;tf(x,y,s,()=>{const coat='#82483a',pants='#4e3e30',boots='#6e4e36',glove='#8a6040',bc='#b4aa9c';
  // knees together, toes turned in
  limb([-.1,-.42,.0,-.25,-.23,-.1],.135,sh(pants,-.02),sh(pants,.15));dwBoot(-.27,0,boots,1,.06);
  limb([.12,-.42,.03,-.24,.22,-.1],.135,sh(pants,-.04),sh(pants,.15));g.save();g.translate(.27,0);g.scale(-1,1);dwBoot(0,0,boots,0,.1);g.restore();
  g.save();g.translate(0,-.25);g.rotate(.08);g.scale(1.03,.95);
  const tool=[.5,-.5];
  // the far arm goes across to the handle
  limb([-.2,-.42,-.1,-.25,.3,-.4],.15,sh(coat,.08),sh(coat,.16));
  const T=SP([-.38,-.06,-.3,-.25,-.24,-.42,-.14,-.55,.02,-.58,.17,-.54,.27,-.4,.36,-.22,.44,-.06,.2,-.018,-.1,-.018]);cel(T,coat,{sd:.08,dx:-.6,lw:1.05});g.save();g.clip(T);cord(SO([-.45,-.205,-.2,-.222,.02,-.228,.25,-.214,.5,-.19]),.082,'#4e3424');g.restore();ink(T,1.05);g.restore();
  // the pickaxe stands on its iron and he holds on to it as to a railing
  tf(.55,-.8,1,()=>pickaxe(.76),H90+.09);
  {const c=coat;limb([.0,-.6,.14,-.47,.4,-.6],.15,sh(c,.06),sh(c,.17));fist(.5,-.585,.115,-.1,glove,1);limb([.24,-.66,.33,-.55,.44,-.73],.15,c,sh(c,.17));fist(.54,-.765,.12,-.35,glove,0)}
  // his head, turned back and up
  const hx=0,hy=-1.03,fy=hy+.045;g.save();g.translate(.0,-.0);g.scale(-1,1);g.translate(0,hy+.2);g.rotate(-.3);g.translate(0,-hy-.2);
  const H=SP([hx-.3,hy+.05,hx-.32,hy-.14,hx-.22,hy-.29,hx-.02,hy-.33,hx+.2,hy-.29,hx+.33,hy-.14,hx+.36,hy+.06,hx+.3,hy+.2,hx+.05,hy+.25,hx-.2,hy+.2]);cel(H,SKIN,{sd:.08,dx:-.7,sc:SKSH,lw:1.1});
  cel(SP([hx-.27,hy+.0,hx-.2,hy-.05,hx-.16,hy+.03,hx-.18,hy+.11,hx-.25,hy+.12]),SKIN,{sd:.02,sc:SKSH,lw:.85});
  // an eye wide open: the white all round it, the pupil small
  const ex=hx+.13,ey=fy-.035;cel(EL(ex,ey,.058,.07,.1),'#efe6d4',{sd:.0,lw:.55});fl(EL(ex+.013,ey-.01,.036,.043),EYEC);fl(CIR(ex+.024,ey-.03,.011),'#fff6da');
  g.save();g.translate(hx,fy+.1);g.rotate(.2);g.translate(-hx,-fy-.1);dwarfBeard({seed:1},hx,fy,bc);g.restore();
  dwarfMust(hx,fy,sh(bc,.07),null);
  const nx=hx+.34,ny=fy+.04;cel(SP([nx-.1,ny-.06,nx+.0,ny-.12,nx+.12,ny-.06,nx+.15,ny+.05,nx+.08,ny+.13,nx-.04,ny+.13,nx-.11,ny+.05]),SKIN,{sd:.04,dx:-.4,sc:SKSH,lw:1});
  // the brow has jumped up under the cap
  cel(SP([hx+.0,hy-.14,hx+.07,hy-.195,hx+.2,hy-.19,hx+.29,hy-.13,hx+.19,hy-.135,hx+.1,hy-.145,hx+.02,hy-.1]),bc,{sd:.02,lw:.9});
  g.translate(-.02,-.05);g.translate(hx,hy);g.rotate(-.05);g.translate(-hx,-hy);dwarfHat({},hx,hy,0);
  const m=g.getTransform(),q=m.transformPoint({x:hx+.45,y:hy-.33}),k=W.view.u*W.D;lamp=[q.x/k,q.y/k];g.restore()});return lamp};
// one of the two eyes: (cx,cy) its middle, w half its width, a its slant, f 1 the inner corner is on the left (-1 on the right), sh how far the lid hangs, look [x,y] where it looks
W.monEye=(cx,cy,w,a,f,o)=>tf(cx,cy,w,()=>{g.scale(f,1);const R=mulb(o.sd),l=o.lid||0,k=W.view.u*W.D*w,E=SP([-1.14,.47,-1.0,.36+l*.4,-.78,.17+l*.8,-.42,.0+l,.0,-.15+l,.42,-.24+l*.9,.78,-.2+l*.5,1.08,-.02,.92,.17,.62,.38,.2,.53,-.24,.585,-.64,.56,-.94,.5],.95),[ix,iy]=o.look,ir=.6;
  const soft=(q,fn)=>{g.save();g.filter=`blur(${q*k}px)`;fn();g.restore()};
  // the hole it lies in
  soft(.05,()=>{g.lineWidth=.2;g.lineJoin='round';g.strokeStyle='!rgba(5,2,8,.9)';g.stroke(E)});
  g.save();g.clip(E);
  fl(rectP(-1.4,-.7,1.5,.8),W.lg(-1.14,0,1.08,0,[[0,'!#200a06'],[.2,'!#5a2808'],[.5,'!#8a4a0c'],[.8,'!#5e2a08'],[1,'!#1c0906']]));
  {const q=g.createRadialGradient(ix,iy+.06,.02,ix,iy,ir);[[0,'!#fff3a0'],[.26,'!#ffe04a'],[.52,'!#ffbc1a'],[.76,'!#ee860c'],[.92,'!#a84c08'],[1,'!#4a1c06']].forEach(z=>q.addColorStop(...z));soft(.008,()=>fl(CIR(ix,iy,ir),q))}
  // threads of the iris, no two alike: dark ones from its rim, light ones from the pupil, and between them the crooked ring where they meet
  for(let i=0;i<150;i++){const t=R()*TAU,out=i%2,r0=ir*(out?.98:.2+R()*.1),r1=ir*(out?.5+R()*.3:.45+R()*.4),b=(R()-.5)*.14,P=(r,z)=>[ix+Math.cos(t+z)*r,iy+Math.sin(t+z)*r];g.globalAlpha=(out?.22:.3)+.35*R();stk(SO([...P(r0,0),...P((r0+r1)/2,b),...P(r1,b*.4)]),.35+R()*.45,out?'!#a04a08':'!#fff4b0')}
  g.globalAlpha=.5;{const P=[];for(let i=0;i<26;i++){const t=i/26*TAU,q=ir*(.4+(R()-.5)*.1);P.push(ix+Math.cos(t)*q*.86,iy+Math.sin(t)*q*1.1)}stk(SP(P),.8,'!#d87a0c')}g.globalAlpha=1;
  soft(.02,()=>{g.lineWidth=.06;g.strokeStyle='!rgba(50,16,4,.85)';g.stroke(CIR(ix,iy,ir))});
  // light gathers at the bottom of the ball
  soft(.05,()=>fl(SP([ix-.5,iy+.16,ix-.24,iy+.32,ix+.08,iy+.36,ix+.46,iy+.2,ix+.3,iy+.44,ix-.05,iy+.52,ix-.36,iy+.42]),'!rgba(255,244,170,.6)'));
  // the slit
  const S=q=>SP([ix+.0,iy-.56,ix+.04*q,iy-.3,ix+.074*q,iy-.03,ix+.052*q,iy+.24,ix-.01,iy+.47,ix-.05*q,iy+.22,ix-.07*q,iy+.0,ix-.044*q,iy-.3]);soft(.03,()=>fl(S(1.7),'!rgba(120,48,4,.75)'));fl(S(1),'!#070206');
  // the shade of the heavy lid
  [[.3,.55],[.16,.7],[.05,.75]].forEach(([d,q])=>soft(d*.38,()=>fl(SP([-1.5,-.9,1.5,-.9,1.35,.0,.78,-.24+l*.5+d,.42,-.28+l*.9+d,.0,-.19+l+d,-.42,-.04+l+d,-.78,.13+l*.8+d*.8,-1.3,.42]),`!rgba(26,5,8,${q})`)));
  // it is wet: a line of light along the lower lid, broken where the ball turns away
  soft(.006,()=>{stk(SO([-.74,.515,-.5,.545,-.22,.552,.06,.528]),1.3,'!rgba(255,240,180,.85)');stk(SO([.2,.496,.36,.44,.5,.37]),1,'!rgba(255,236,170,.6)');stk(SO([-1.06,.45,-.98,.44,-.9,.47]),1,'!rgba(255,200,130,.6)')});
  // a pale sheen of the cave above
  soft(.03,()=>fl(SP([ix-.36,iy-.13,ix-.2,iy-.2,ix-.13,iy-.12,ix-.17,iy+.0,ix-.32,iy+.03]),'!rgba(255,240,200,.13)'));g.restore();
  // and in it, very small: his lamp
  const lx=ix+o.gl[0],ly=iy+o.gl[1];soft(.015,()=>fl(EL(lx,ly,.036,.042),'!rgba(255,240,200,.6)'));fl(CIR(lx,ly,.017),'!#fffdf0');
  g.lineWidth=.042;g.strokeStyle='!#0c0508';g.lineJoin='round';g.stroke(E);
  // the rim of the lower lid, thick and lit from within
  soft(.006,()=>{stk(SO([-.98,.555,-.64,.635,-.24,.665,.22,.6,.66,.43,.98,.2]),1.6,'!rgba(176,96,22,.55)')});
  // the lid above hangs over it in one heavy fold
  soft(.012,()=>stk(SO([-.92,.05+l,-.5,-.16+l,.0,-.34+l,.46,-.43+l,.86,-.36+l*.5,1.14,-.16]),1.5,'!rgba(166,92,22,.4)'));
  },a);
const PAINT=()=>{const VB='#0a0712',rk='#857a8c',fy=11.35;
  // the dark: not black, violet, with a little more air at the top, so that the thing before it can be darker than the dark
  W.all(W.lg(0,0,0,15,[[0,'!#1a1230'],[.2,'!#18102e'],[.5,'!#120b24'],[.75,'!#0c0719'],[1,'!#06030d']]));
  W.glow(5.6,.6,7,'!#33245c',.42,.55);
  // the guess of something enormous: a dark that is a little darker than the dark, and nobody can say where it ends
  {const M=W.layer(()=>{fl(SP([-1.5,4.6,-.6,3.7,.2,3.3,.9,2.6,1.6,2.55,2.4,1.9,3.3,1.85,4.1,1.3,5.0,1.45,5.9,.95,7.0,1.0,7.7,.45,8.6,.7,9.5,.35,10.4,.6,12,.4,12,13,-1.5,13]),W.lg(0,.4,0,11,[[0,'!#0b0716'],[.6,'!#0a0614'],[1,'!rgba(8,5,14,0)']]))});W.put(M,{blur:11,a:.9})}
  const EL_=[2.35,5.1,1.4,.15,-1],ER=[7.3,4.55,1.86,-.08,1];
  W.glow(EL_[0],EL_[1]+.1,3.0,'!#c87408',.36,.6);W.glow(ER[0],ER[1]+.1,3.9,'!#c87408',.42,.6);
  // what their light touches: something rough, bark or hide or stone, for a hand's breadth round each eye and no further
  {const crease=(pts,w,c)=>{const P=sampleSO(pts,1),n=P.length/2,A=[],B=[];for(let i=0;i<n;i++){const a=Math.max(0,i-1),b=Math.min(n-1,i+1),dx=P[b*2]-P[a*2],dy=P[b*2+1]-P[a*2+1],L=Math.hypot(dx,dy)||1,h=w*Math.sin(Math.PI*clamp(i/(n-1),.01,.99))**.7;A.push(P[i*2]-dy/L*h,P[i*2+1]+dx/L*h);B.unshift([P[i*2]+dy/L*h*.5,P[i*2+1]-dx/L*h*.5])}const p=PL([...A,...B.flat()],1);p.closePath();fl(p,c)};
   const L=W.layer(()=>{const R=mulb(26);[EL_,ER].forEach(([cx,cy,w,a,f])=>tf(cx,cy,w,()=>{g.scale(f,1);for(let i=0;i<40;i++){const t=R()*TAU,d=1.24+R()**1.2*.95,l=.12+R()*R()*.5,sk=(R()-.5)*.22,pt=z=>{const q=t+z,D=d+sk*z*2,ax=Math.cos(q),ay=Math.sin(q);return[ax*1.14*D,.16+ay*.56*D*(ay<0?1.2:1)+(ax<0?.14*-ax:-.12*ax)*D]},q=[];for(let k=-3;k<=3;k++){const v=pt(l*k/3);q.push(v[0]+(R()-.5)*.045,v[1]+(R()-.5)*.045)}
       g.globalAlpha=clamp(1.2-(d-1.2)*1.15,0,1)*(.35+.65*R());crease(q.map((v,n)=>n%2?v-.03:v),.034,'!#050208');crease(q,.012+R()*.016,'!#a8641a')}g.globalAlpha=1},a))});W.put(L,{blur:.8,a:.5})}
  W.monEye(...EL_,{sd:4,lid:.1,look:[-.1,.25],gl:[.05,-.0]});W.monEye(...ER,{sd:9,lid:0,look:[-.14,.2],gl:[.055,-.06]});
  W.glow(EL_[0],EL_[1]+.1,1.9,'!#ffc22a',.26,.6);W.glow(ER[0]-.1,ER[1]+.1,2.4,'!#ffc22a',.28,.6);
  /* ---- between it and him: pieces of floor that still hang on old chains and roots ---- */
  const hang=(list,tint,ta,rimA,ch)=>{const L=W.layer(()=>list.forEach(([x,y,w,h,sd,kind,l])=>{const p=W.shard(x,y,w,h,sd);if(kind!==2){[[-.36,-.2],[.34,.14]].forEach(([u,q])=>chainTo(x+u*w,y+.02,x+u*w+q*.7+(l||0),-1,ch))}else{W.root([x-w*.3,-1,x-w*.2,y*.35,x-w*.42,y*.7,x-w*.3,y+.3],.17,'#6a5a58');W.root([x+w*.36,-1,x+w*.2,y*.4,x+w*.4,y*.75,x+w*.28,y+.3],.14,'#6a5a58');W.root([x-w*.24,y*.3,x-w*.02,y*.42,x-w*.06,y*.55,x+w*.04,y*.63],.07,'#6a5a58');W.root([x+w*.25,y*.5,x+w*.04,y*.6,x+w*.1,y*.7],.055,'#6a5a58');W.root([x-w*.4,y*.66,x-w*.56,y*.76,x-w*.5,y*.86],.055,'#6a5a58')}
      W.rock(p,rk,sd*5,{f:.8,stones:0});if(kind===1){W.torn(x-.1,y-.04,x+w*.62,y-.1,.12,'#8d6442',sd);plank(x-w*.22,y+.04,x-w*.26,y-.62,.12,'#8d6442')}
      if(kind===3){W.torn(x+w*.1,y-.05,x-w*.66,y-.0,.11,'#8d6442',sd)}}));
    W.wash_&&0;W.lit(L,'#4a3c66',[[EL_[0],EL_[1],2.6,'#a87a30',.3],[ER[0],ER[1],3,'#a87a30',.35]]);W.tint(L,tint,ta);W.put(L);W.put(rim(L,0,-1,'!#e0a030',.035,{L:[5,5.5,6]}),{a:rimA,blur:.4})};
  hang([[4.72,7.5,1.0,.6,6,0,.04]],'!#1c1434',.8,.4,.07);W.mist(8.2,2.2,'!#1e1438',.22,4,6);
  hang([[.93,8.35,1.36,.75,11,3,-.06],[9.02,8.15,1.42,.8,17,2]],'!#150e28',.62,.55,.095);W.mist(10,2.4,'!#1a1130',.2,7,6);
  /* ---- the ground that is giving way ---- */
  const px=4.85,lampAt=[4.2,9.7],amb=[[0,'!#2a2146'],[.72,'!#221a3a'],[.86,'!#150f28'],[1,'!#080512']];
  // a falling block: painted upright, turned as a whole. deep: how far the dark has swallowed it
  const fall=(x,y,w,h,sd,a,deep,ex)=>{const L=W.layer(()=>tf(x,y,1,()=>{const p=W.shard(0,0,w,h,sd);if(ex)ex(w,h,0);W.rock(p,rk,sd*3,{f:.85,stones:.12,top:.08});if(ex)ex(w,h,1)},a));
    W.lit(L,amb,[[lampAt[0],lampAt[1]+1,5.6,'#e8b884',1.15*(1-deep)],[5,fy-3,7,'#8a6a5a',.3*(1-deep)]]);W.tint(L,'!#0a0616',deep);W.put(L);W.put(rim(L,px-x,fy-1.4-y,'#ffc88a',.04,{L:[px,fy-1,5.2]}),{a:.75*(1-deep)**1.6});if(deep<.5)W.put(rim(L,0,-1,'!#d89a30',.03),{a:.4*(1-deep),blur:.3})};
  const wd='#96694a';
  // far down first
  fall(2.75,14.35,.75,.6,41,.9,.72);fall(6.45,14.5,.6,.55,43,-1.2,.78);if(!W.noFar)fall(8.85,14.0,1.0,.8,47,.55,.62,(w,h,k)=>{if(!k)W.torn(-.2,-.03,.85,-.12,.13,wd,5)});
  W.mist(14.7,1.3,'!#140c26',.4,3,6);
  fall(.85,13.3,1.25,.95,51,-.62,.42,(w,h,k)=>{if(k)W.torn(.25,-.06,-.95,-.02,.14,wd,8)});
  W.rightSide({fall,amb,lampAt,rk,wd,fy,px,rim,cv});
  fall(1.7,12.0,1.6,1.05,61,-.3,.08,(w,h,k)=>{if(k){W.torn(-.3,-.06,.98,-.04,.15,wd,13)}});
  // the dust that rises out of the gaps
  {const L=W.layer(()=>{const R=mulb(33);[[2.75,11.7,2.4,13.6],[6.85,11.5,7.2,13.6],[1.5,10.7,1.4,11.7],[8.6,10.3,8.3,11.4],[.7,12.2,.8,13.0],[8.8,12.9,8.8,13.7]].forEach(([x0,y0,x1,y1],n)=>{for(let i=0;i<9;i++){const u=i/8,x=lerp(x0,x1,u)+(R()-.5)*.5,y=lerp(y0,y1,u),q=.14+R()*.22+.12*(1-u);fl(PUFF([x,y,q,x+q*.8,y-q*.5,q*.6]),rgba('!#5c4a70',.05+.05*u))}})});W.put(L,{blur:14,a:.9})}
  // the last piece
  const base=W.layer(()=>{const P=[3.3,fy+.03,4.2,fy-.02,5.4,fy+.02,6.28,fy-.03,6.4,fy+.32,6.02,fy+.6,6.12,fy+1.0,5.7,fy+1.2,5.55,fy+1.7,5.66,fy+2.15,5.3,fy+2.5,5.42,fy+3.1,5.7,fy+3.5,5.8,16,3.7,16,3.95,fy+3.3,4.16,fy+2.9,3.98,fy+2.4,4.22,fy+1.95,3.86,fy+1.6,3.94,fy+1.15,3.45,fy+.9,3.52,fy+.55,3.14,fy+.34],p=PL(W.rough(P,.05,23,.9));p._bb=[3.1,fy-.1,6.5,16];
    // what is left of the floor and of what held the roof
    W.torn(4.4,fy+.13,2.72,fy+.2,.17,wd,3);W.torn(5.2,fy+.12,6.98,fy+.2,.17,wd,6);
    W.rock(p,rk,67,{f:.9,stones:.1,top:.1});
    // it will not hold for long
    [[5.05,fy+.0,4.94,fy+.3,5.12,fy+.55,4.96,fy+.95,5.14,fy+1.3,5.02,fy+1.75],[5.12,fy+.55,5.42,fy+.72,5.58,fy+.98],[4.96,fy+.95,4.62,fy+1.12,4.5,fy+1.42],[3.62,fy+.42,3.92,fy+.5,4.1,fy+.76]].forEach((a,i)=>stk(SO(a,.4),i?.8:1.1));
    plank(5.98,fy+.12,6.1,fy-1.35,.23,wd);W.torn(6.09,fy-1.2,6.13,fy-1.66,.23,wd,15);cel(RPB([5.72,fy+.05,5.78,fy-.09,6.18,fy-.1,6.25,fy+.04,6.2,fy+.1,5.76,fy+.11],.03,.02,4),rk,{sd:.03,lw:.85});W.torn(5.93,fy-1.2,7.0,fy-.72,.17,wd,19);xLash(6.06,fy-1.21,.2,.23);cord(SO([6.2,fy-1.02,6.3,fy-.8,6.22,fy-.56,6.31,fy-.36]),.03,'#a08a60');
    [[3.62,fy-.05,.08,3],[5.42,fy-.05,.07,5],[3.86,fy-.04,.05,6]].forEach(([x,y,r,k])=>rockStone(x,y,r,rk,mulb(k),.8))});
  let lamp;const me=W.layer(()=>{shadowE(px-.2,fy+.03,.7,.09,.5,'#1a0f1c');lamp=W.scared(px-.35,fy+.01,1.04)});
  W.lit(base,amb,[[px-.4,fy-.5,2.3,'#ffcf96',1,.85],[px,fy+.2,3.2,'#a87a5a',.5]]);W.put(base);W.put(rim(base,-.35,-1,'#ffd39a',.045,{L:[px-.4,fy-.8,2.6]}),{a:.85});
  // his lamp: the only warm light, and it does not reach
  const an=-Math.PI+.72;g.save();g.beginPath();g.restore();
  W.put(W.layer(()=>{const q=g.createRadialGradient(lamp[0],lamp[1],.05,lamp[0],lamp[1],5.2);q.addColorStop(0,'!rgba(255,224,170,.5)');q.addColorStop(.35,'!rgba(240,196,140,.2)');q.addColorStop(1,'rgba(200,150,120,0)');g.fillStyle=q;const n=[[-.2,.5],[-.12,.7],[-.04,1]];n.forEach(([d,a])=>{g.globalAlpha=a*.6;const p=new Path2D();p.moveTo(...lamp);p.arc(lamp[0],lamp[1],5.2,an+d*1.3,an-d*1.3);p.closePath();g.fill(p)})}),{op:'screen',blur:5});
  {const R=mulb(77);g.save();g.globalCompositeOperation='screen';for(let i=0;i<90;i++){const d=.35+R()**.8*4,b=(R()+R()-1)*.27,x=lamp[0]+Math.cos(an+b)*d,y=lamp[1]+Math.sin(an+b)*d,r=.011+R()*R()*.026;g.globalAlpha=(1-d/4.7)*(.4+.6*R());fl(EL(x,y,r*1.2,r,R()*3),'#ffe2b4')}g.restore()}
  W.lit(me,'#2c2444',[[lamp[0]-.1,lamp[1]+.5,1.9,'#ffd6a2',1.05],[px-.3,fy-.6,2.2,'#d8a47c',.5]]);W.put(me);W.put(rim(me,.55,-.8,'!#caa040',.03,{L:[px,fy-1.3,2.4]}),{a:.32});W.glow(lamp[0],lamp[1],.75,'!#ffe0a8',.6);
  // crumbs, still in the air
  {const L=W.layer(()=>{const R=mulb(15);for(let i=0;i<64;i++){const l=R()<.5,x=l?1.5+R()*1.9:6.35+R()*2.1,y=fy-.75+R()**.8*4,r=.022+R()**3*.12;if(x<2.72&&x>.8&&y>11.2&&y<13||x>6.6&&y>10.2&&y<13)continue;const t=R()*TAU,P=[];for(let k=0;k<5;k++){const b=t+k/5*TAU+(R()-.5)*.7,q=r*(.75+R()*.55);P.push(x+Math.cos(b)*q*1.2,y+Math.sin(b)*q*.9)}cel(RPB(P,r*.12,.03,i),rk,{sd:r*.4,lw:.75})}[[2.65,fy+.75,-.8,.42],[7.0,fy+1.75,.5,.3]].forEach(([x,y,a,l],i)=>tf(x,y,1,()=>W.torn(-l/2,0,l/2,0,.07,wd,i+20),a))});W.lit(L,amb,[[px-.4,fy-.3,5,'#ffcf96',1.1]]);W.put(L);W.put(rim(L,0,-1,'#ffc88a',.025,{L:[px,fy-.8,3.2]}),{a:.5})}
  W.dust(40,'#c8a8a0',9,{box:[1.2,fy-.8,8.8,15],a:.3,r:.018});
  W.vig(.5,'!#04020a');
};
(W.names||['eyes']).forEach(n=>W.pic(n,{w:10,h:15,u:39},()=>{W.VAR=n;PAINT()}));
})();1
