/* ---- the way home. The old mine had a lift down here once, and the rope of its bell still hangs where it stopped: the wall had hidden it. The falling stones have knocked it, so it swings, and the sleeper's breath keeps it swinging. Whoever stops beside it pulls it. Far above a bell rings, somebody up there tugs back twice, and then he lets the cage down.
   First the light of its lamp comes wandering down over the crown and the sleeper's face, then the cage sits down on the ledge, and its gate swings open. Whoever stops before it steps in; the gate shuts, and it takes him up, close past the sleeper, into the dark, where the game goes on (8_up.js).
   LF.ph: w nobody has rung yet (it waits as long as he likes), b he rings, and is answered, d it comes down, o it stands open, i he steps in, u it goes up. h: how high its floor hangs over the ledge; x: how far it has swung to the side; a: how far its lamp has swung ---- */
// where it sets down: right before the sleeper's nose, whose place in the picture hangs on the screen (gLag)
const lfX=()=>galW()?12.95:11.85,LFY=.07,LFK=MLK*GSC,LF={ph:'w'},
  LFQ=/[?&]go=lift\b/.test(location.search),
  // the bell's rope: where it hangs, how high its handle is, and how far from it he stands when he pulls. It hangs on this side of the cage, so he comes to it first
  lfB=()=>lfX()-1.0,LBT=-3.75,LBY=-.94,LBG=.4,LBS=.62,
  lfNew=()=>Object.assign(LF,{ph:'w',t:0,h:0,x:0,vx:0,a:0,va:0,gate:0,k:0,tg:0,sl:0,T:null,skp:0,hx:0,bx:.55,bv:0,by:0,rg:0,no:0,q:0,jp:0,jt:0,br:1,w0:0}),
  lfs=(k,v,r,dl,n)=>{if(window.__log)window.__log.push([+S.T.toFixed(3),k]);snd(k,v===undefined?1:v,r||1,undefined,dl||0,n)},
  // where the picture ends above
  lfTop=()=>GA.cy-SH/2/(u*GA.z),
  lfHere=()=>LF.ph==='i'&&LF.T.t>=LF.T.S.b||LF.ph==='u',lfGone=()=>LF.ph==='i'||LF.ph==='u',
  // the way it hangs in the air: it swings a little, as whatever hangs on a long rope, and the sleeper's breath moves it; its lamp swings by itself
  lfSwing=dt=>{const L=LF,B=gBr(),up=clamp(L.h/2,0,1);L.vx+=(-7*L.x-1.1*L.vx+(up?(2.6*B.o-1.1*B.i)*up*Math.exp(-(((L.h-1.9)/1.3)**2)):0))*dt;L.x+=L.vx*dt;if(L.h<=0){L.x*=Math.exp(-dt*14);L.vx=0}L.va+=(-42*L.a-1.7*L.va)*dt;L.a+=L.va*dt},
  /* he rings. b: since when; S: a pace to the rope, the hand goes up, two pulls, and it lets go; then the answer from above, two tugs that make the handle jump; and then the cage comes.
     Whoever does something else before the first ring lets go of it, and nothing has happened; after the first ring it has been heard */
  LBQ={h:.1,g:.28,p:[.32,.8],r:.13,l:1.2,a:[1.75,2.12],z:2.6},
  lfRing=v=>{if(UPS.sb&&UPS.sb.bell)SB.bell=UPS.sb.bell;lfs(SB&&SB.bell?'bell':'anv',v*(SB&&SB.bell?.5:.25),SB&&SB.bell?1.12:1.5,.12)},
  lfBell=dt=>{const L=LF,p=A.p,B=gBr(),R=lfB(),b=L.b,busy=p.sw||p.ch||p.roll||p.hurt>0||p.mv;let y=0;
    if(L.ph==='w'){L.no=Math.max(0,L.no-dt);if(!(GA.vt>1.2)||L.no||busy||!(p.idle>.25)||Math.abs(p.x-R)>.98)return L.by*=Math.exp(-dt*14);const f=p.x<R?1:-1,x=R-f*LBS;L.b={t:0,f,x0:p.x,x,w:Math.min(.42,Math.abs(p.x-x)/2.6)};L.ph='b';L.t=0;L.rg=0;return}
    if(L.ph!=='b')return L.by*=Math.exp(-dt*14);
    const Q=LBQ;/* (the man up there needs a while until he has found the other end of that old rope) */if(b.t-b.w<Q.a[0]-.1&&b.t-b.w+dt>=Q.a[0]-.1&&GA.vt<WKQ.ey-.9&&!LFQ)b.t-=dt;const t0=b.t-b.w,t=(b.t+=dt)-b.w,d=x=>t0<x&&t>=x;
    if(!L.rg&&!b.hit&&busy){L.ph='w';L.t=0;L.no=.5;L.b=null;return}
    if(!b.hit&&!busy&&t<Q.l){if(t<0){const k=ease(clamp(b.t/b.w,0,1));p.x=lerp(b.x0,b.x,k);p.walk=(p.walk||0)+dt*9;GA.hp=Math.max(GA.hp||0,.07*Math.abs(Math.sin(b.t/b.w*Math.PI*2)))}else p.x=b.x;p.face=t<0&&Math.abs(b.x-b.x0)>.05?Math.sign(b.x-b.x0):b.f}
    if(!b.hit)Q.p.forEach((q,i)=>{if(d(q+Q.r)){L.rg=1;lfRing(1);lfs('crp',.35,1.2)}y=Math.max(y,t<q?0:t<q+Q.r?ease((t-q)/Q.r):1-ease(clamp((t-q-Q.r-.05)/.2,0,1)))});
    if(b.hit&&d(.02)){L.rg=1;lfRing(1)}
    if(d(Q.a[0])||d(Q.a[1])){L.bv+=1.1*(d(Q.a[0])?1:-1);lfs('crk',.45,1)}Q.a.forEach(q=>{if(t>q&&t<q+.24)y=-.8*Math.sin(Math.PI*(t-q)/.24)});L.by=y;
    if(t>=Q.z){L.h0=L.h=LFY-lfTop()+.35;L.Td=2.5+L.h0*.13;L.ph='d';L.t=0;lfs('lift',.55,.92);lfs('lift',.5,.86,1.5)}},
  // where its handle is now
  lfBH=()=>[lfB()+LF.bx,LBY+LBG*LF.by],
  // what he does with it: his free hand goes up to the handle, comes down with it, twice
  lfLook=()=>{const L=LF,b=L.b;if(L.ph!=='b'||!b||b.hit)return null;const Q=LBQ,t=b.t-b.w,p=A.p;if(t<Q.h||t>Q.l+.2||p.mv||p.sw||p.ch||p.roll)return t<Q.z&&t>Q.l?{lk:[.4,-1],hd:-.2}:{lk:[1,-.5]};const k=ease(clamp((t-Q.h)/(Q.g-Q.h),0,1))*(1-ease(clamp((t-Q.l)/.2,0,1))),[X,Y]=lfBH(),x=(X-p.x)*p.face/GSC,y=(Y-GLY+.1)/GSC,u=Math.max(0,L.by);GA.hp=Math.max(GA.hp||0,.07*k*(1-u)*(t<Q.l-.1?1:0));return{nh:[x,y,k],lk:[.5,-.8],hd:-.16*k+.16*u,lean:-.02+.16*u*k,duck:.62*u*k}},
  lfSway=dt=>{const L=LF,B=gBr(),h=L.ph==='b'&&L.b&&!L.b.hit&&L.b.t-L.b.w>LBQ.g&&L.b.t-L.b.w<LBQ.l;if(h){L.bx*=Math.exp(-dt*9);L.bv=0;return}L.bv+=(-6.5*L.bx-.42*L.bv+(GA.ph==='v'?1.5*B.o-.8*B.i:0))*dt;L.bx+=L.bv*dt},
  // it hangs just behind the edge of the ledge: a long rope, a board on it, and a grip of turned wood
  lfPull=()=>{const L=LF,y1=lfTop()-.3,[X,Y]=lfBH(),X0=lfB(),H=9,at=y=>X0+(X-X0)*Math.pow(clamp(1-(Y-y)/H,0,1),1.25),w=.045,p=new Path2D(),t=new Path2D();p.moveTo(X,Y);for(let y=Y-.25;y>y1;y-=.25)p.lineTo(at(y),y);p.lineTo(at(y1),y1);for(let y=Y-.06-(L.by*LBG+9)%.075;y>y1;y-=.075){const x=at(y);t.moveTo(x-w*.42,y+w*.55);t.lineTo(x+w*.42,y-w*.55)}
    const a=Math.atan2(at(Y-1)-X,1)*-1;tone(HXf('#c7aea0'),0,()=>{g.save();g.lineJoin='round';g.strokeStyle=OUT;g.lineWidth=w+OLW*1.7/K;g.stroke(p);const q=g.createLinearGradient(0,Y,0,Y-8);q.addColorStop(0,'#c9a86c');q.addColorStop(.45,'#8f7550');q.addColorStop(1,'#39403f');g.strokeStyle=q;g.lineWidth=w;g.stroke(p);g.strokeStyle='rgba(43,26,16,.55)';g.lineWidth=OLW*.5/K;g.stroke(t);
      g.save();{const y=LBT+LBG*L.by;g.translate(at(y),y)}g.rotate(-a*1.0+.035);putOwn(lfTag());g.restore();g.translate(X,Y);g.rotate(-a);putOwn(lfGrip());g.restore()})},
  lfGrip=()=>own('lfgr',[-.24,-.2,.24,.14],()=>{const b=RRc(-.17,-.05,.17,.05,.045);cel(b,'#b77f45',{sd:.03,lw:1});fl(RRc(-.075,-.052,-.045,.052,.004),'#8d3f31');fl(RRc(.045,-.052,.075,.052,.004),'#8d3f31');ink(b,1);cord(SO([-.03,-.16,-.034,-.06,0,.07,.034,-.06,.03,-.16]),.034,'#c9a86c');cel(CIR(0,-.145,.036),'#c9a86c',{sd:.01,lw:.8})}),
  lfTag=()=>own('lfbt',[-.46,-.24,.46,.24],()=>{const b=OPL2([-.39,-.15,-.36,-.17,.37,-.16,.4,-.13,.39,.14,.36,.17,-.37,.16,-.4,.13]);cel(b,'#c49a5c',{sd:.035,lw:1});txt('LIFT',0,.03,.27,'#3a2416',{st:false})}),
  // iron: a blow makes it ring and jump, and that is all
  lfHit=(X,hv,f)=>{const L=LF;if(L.ph==='w'&&GA.ph==='v'&&Math.abs(X-lfB()-L.bx)<.42){L.bv+=f*(hv?5:3);sfx('knk',.5,1.1);L.ph='b';L.t=0;L.rg=0;L.b={t:0,w:0,hit:1};return true}if(L.ph!=='o'||Math.abs(X-lfX())>.78)return false;A.stop=hv?.09:.045;shake(hv?.05:.018);lfs('anv',hv?1.6:1,hv?.72:.86);lfs('dpot',hv?.6:.35,.8);L.va+=f*(hv?3.2:1.8);L.jp=hv?.09:.035;L.jt=0;motBurst(X,-.4,.08,hv?12:5);return true},
  lfStep=dt=>{const L=LF,G=GA,p=A&&A.p;if(!p)return;if(L.ph==='w')G.bg=G.mb=0;else if(L.ph==='b'&&L.rg||L.ph==='d'||L.ph==='o'){G.bg=(G.bg||0)+dt;if(G.bg>.9&&G.vt>WKQ.me+1.5&&G.ldl)G.mb=(G.mb||0)+dt}const t0=L.t;L.t+=dt;const d=x=>t0<x&&L.t>=x,go=ph=>{L.ph=ph;L.t=0};L.k+=((L.ph==='w'||L.ph==='b'&&!L.rg?0:1)-L.k)*(1-Math.exp(-dt*1.5));lfSwing(dt);if(L.ph==='w'||L.ph==='b')lfBell(dt);else L.by*=Math.exp(-dt*14);
    if(L.ph==='w'){/* (the link that opens right at the lift) */if(LFQ&&G.vt>5.2&&p.idle>1){L.h0=L.h=LFY-lfTop()+.35;L.Td=2.5+L.h0*.13;go('d');lfs('lift',.55,.92);lfs('lift',.5,.86,1.5)}return}if(L.ph==='b')return;
    // nobody stands where it comes down: he steps aside
    if(L.ph==='d'&&L.h<2.6&&!lfHere()){const s=p.x-lfX(),k=s<0||lfX()+1.45>A.hi?-1:1,X=lfX()+.98*k;if(Math.abs(s)<.96){const m=dt*3.2;p.x+=clamp(X-p.x,-m,m);if(p.idle>.1)G.hp=Math.max(G.hp||0,.06*Math.abs(Math.sin(p.x*9)))}}
    if(L.ph==='d'){// the crank lets it down hand over hand; close to the ground it is slowed
      const q=clamp(L.t/L.Td,0,1),a=.72,r=.32,c=1/(a+(1-a)*(1+r)/2),f=q<a?c*q:c*a+c*(q-a)*(1-(1-r)*(q-a)/(1-a)/2),w=Math.sin(L.t*15.5);L.h=Math.max(0,L.h0*(1-f)+.03*w*Math.min(1,L.h));L.va+=w*dt*2.6;
      if(q>=1){L.h=0;go('o');lfs('liftL',.75,.95);lfs('thud',.5,.9);shake(.03);L.va+=2.1;for(const s of[-1,1]){gDust(lfX()+s*.6,GLY-.06,4,1.1);for(let i=0;i<3;i++)puff(lfX()+s*(.55+.12*i),GLY-.04,s*rand(.8,1.7),-rand(.05,.25),.13-.02*i,rand(.7,1.1),i*.03)}}return}
    if(L.ph==='o'){L.gate=L.t<.42?0:L.t>1.7?1:ease(clamp((L.t-.42)/.42,0,1))-(L.t>.84?.07*Math.exp(-(L.t-.84)*5)*Math.sin((L.t-.84)*13):0);if(d(.4))lfs('gate',.8,.95,0,1);L.sl=ease(clamp((L.t-.05)/.3,0,1));
      // nobody in it yet? The man up there tugs at the rope: twice, now and then
      L.tg+=dt;const near=Math.abs(p.x-lfX())<1.05,y=L.t>2?(L.tg%5.2):9,hop=(a,b)=>y>a&&y<b?Math.sin(Math.PI*(y-a)/(b-a)):0,h=.085*hop(.0,.2)+.06*hop(.34,.52);if(h>0&&!L.hx){L.va+=1.1;lfs('crk',.5,.9)}if(L.hx>.02&&h<=.004){lfs('stB',.9,.8);L.va-=.7}L.hx=h;if(L.jp){L.jt+=dt;if(L.jt>.16)L.jp=0}L.h=(near&&p.idle>.1?0:h)+(L.jp?L.jp*Math.sin(Math.PI*L.jt/.16):0);L.sl=h>0?0:L.sl;
      // whoever stops before the open gate steps in
      if(L.t>.95&&(near&&p.idle>.22||p.mv&&Math.abs(p.x-lfX())<.12)&&!p.sw&&!p.ch&&!p.roll&&!(p.hurt>0)){const l=Math.abs(p.x-lfX()),f0=p.x<lfX()-.02||l<.02&&p.face>0?1:-1;L.h=0;const w=Math.max(0,l-.5)/4;L.T={lift:1,D:0,t:0,n:9,gx:lfX(),x0:p.x,x2:lfX()-f0*Math.min(l,.5),f0,fr:p.fr,dir:-1,S:{w,a:w+.05,b:w+.24,g:w+.42,e:w+.93}};L.br=clamp((7.4-(G.bT||0))/2.05,.6,2.2);galPads(0,1);galOff();go('i')}return}
    if(L.ph==='i'||L.ph==='u'){const e=dt*(L.br-1);G.br-=e;G.bT+=e;if(L.h>1.6)L.br=1}
    if(L.ph==='i'){const T=L.T,D=T.S,s=x=>T.t<x&&T.t+dt>=x;if(s(D.a))lfs('stM',2);if(s(D.b-.02)){lfs('stB',1.2);L.va+=.9}if(s(D.g+.01))lfs('gate',1,1,0,0);T.t=Math.min(D.g+.16,T.t+dt);L.gate=1-clamp((L.t-D.g+.12)/.25,0,1)**1.7;if(L.t>D.g+.42){go('u');L.cy0=G.cy;lfs('lift',.8);lfs('lift',.6,.94,1.45);L.va+=1.2}return}
    // up it goes: the rope tightens, a jerk, and then steadily, turn by turn of the crank
    if(L.ph==='u'){L.sl=Math.max(0,L.sl-dt/.12);const v=lerp(lerp(1.35,.72,wkIn(L.t,WKU.bt-.1,WKU.bt+.3)),2.6,wkIn(L.t,WKU.sg+.05,WKU.sg+.6))*ease(clamp((L.t-.1)/.6,0,1)),w=Math.sin(L.t*15.5);L.h+=v*dt+.03*(w-(L.w0||0))*Math.min(1,L.h);L.w0=w;L.va+=w*dt*2.4;if(L.t>WKU.en-.75)L.skp=Math.max(L.skp,1);if(L.skp){S.film=Math.min(1,S.film+dt/(L.skp>1?.22:.75));if(S.film>=1&&!UPS.on)upGo()}}},
  // the picture stays as wide as it is, so that one sees all of the sleeper and the small cage with its light going up along him; where the screen is low it goes up with him, never further than the pictures reach
  lfCam=dt=>{const G=GA,L=LF,W=galW(),k=u*G.z,hh=SH/2/k,e=ease(clamp(L.t/1.1,0,1)),y=Math.min(L.cy0,Math.max(LFY-L.h-1.2-hh*.1,-11.35+hh));G.cy+=(y-G.cy)*(1-Math.exp(-dt*2.6))*e;G.cx+=((W?8.3:9.15)-G.cx)*(1-Math.exp(-dt*2.2))*e},
  /* ---- the picture ---- */
  lfCage=(t='')=>own('lfc'+t,[-.68,-2.32,.68,.06],()=>tf(0,0,LFK,()=>cageArt(1,1))),lfPost=(t='')=>own('lfp'+t,[-.68,-2.32,.68,.06],()=>tf(0,0,LFK,cagePosts)),// its gate stands wide open, a wing to each side, like the doors of a cupboard: one has to see from afar that there is a way in (LFG)
  LFG=1.72,lfOpen=(t='')=>own('lfo'+t,[-1.12,-2.4,1.12,.12],()=>tf(0,0,LFK,()=>cageGate(LFG))),
  lfLamp=(t='')=>own('lfl'+t,[-.26,-.14,.26,.66],()=>tf(0,0,LFK,()=>{ropeLamp(0,0,.24,.34,1.15)})),
  // painted ahead, one a picture, while there is time
  lfPrep=()=>{const n=LF.q;if(n<4&&GA.vt>4.5){LF.q++;[lfCage,lfPost,lfOpen,lfLamp][n]()}},
  // how he stands in it: the hop is the one he does in the game's own lift; on the way up he looks at the sleeper he passes
  lfMe=()=>{const L=LF,T=L.T,w=wkU();if(L.ph==='i')return rideAt(T).me();const e=ease(clamp(L.t/.7,0,1)),I=(a,b)=>wkIn(w,a,b),s=Math.sign(13.4+pLag()-lfX())||-1,H=wkHand(),
      // to the cook that wants its ladle, a look at the giant who draws his breath, to the cook again; and once it has happened down to the kettle, and to the eye
      q=lerp(lerp(lerp(lerp(.55*s*e,-.6,I(WKU.ah+.65,WKU.ah+.8)),.62*s,I(WKU.ah+1.05,WKU.ah+1.15)),-.6,I(WKU.sg+.05,WKU.sg+.2)),.5*s,I(WKU.pn-.3,WKU.pn))-.55*(s+.3)*I(WKU.pn+1.3,WKU.pn+1.6),x=lerp(.41,.7,H.k),y=lerp(-.24,-.5,H.k),hand=H.n>.01?[s*lerp(.41,x,H.n),lerp(-.2,y,H.n)]:null;
    drawBack(lfX()*u,(.1-CGF)*u,GSC*u,{q:q+.02*Math.sin(L.t*2),v:.02*Math.sin(L.t*9)+.1*Math.sin(L.t*31)*I(WKU.sg,WKU.sg+.1)*(1-.7*I(WKU.sg+1,WKU.sg+2)),free:1,tool:'pick',tm:-s,ldl:GA.ldl&&H.n<.5,L:s<0?hand:null,R:s>0?hand:null,r:.015*Math.sin(L.t*15.5)*clamp(L.h,0,1)});
    // he holds it by the bowl, the end of its handle out through the bars; after the sneeze he has it before his chest
    if(H.n>=.5&&GA.ldl){const k=GSC*u;g.save();g.translate(lfX()*u,(.1-CGF)*u);g.scale(k,k);const K0=K;K=k;tf(hand[0],hand[1]-.02,1,()=>{g.scale(s,1);g.translate(wkTug(),0);g.rotate(lerp(-1.25,LDU,H.k)+Math.PI);g.translate(-.42,0);ladleArt(.46)});fist(hand[0]-s*.2*H.k,hand[1]+.08*H.k,.105,Math.PI/2-s*.5,'#8a6040',0);K=K0;g.restore()}},
  lfGlow=(x,y,r,a,c)=>{g.save();g.globalCompositeOperation='screen';const q=g.createRadialGradient(x,y,0,x,y,r);for(const[s,k]of[[0,1],[.2,.72],[.4,.36],[.6,.13],[.8,.03],[1,0]])q.addColorStop(s,`!rgba(${c},${a*k})`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r);g.restore()},
  // three strands, twisted: the rope hangs a little loose while the cage stands, and is straight as soon as it carries it
  lfRope=(x,y)=>{const L=LF,y1=Math.min(lfTop()-.3,y-4.6),x1=lfX(),k=.05*L.sl,at=h=>x+(x1-x)*Math.min(1,h/(k>.002?4.4:y-y1))+k*1.5*Math.sin(Math.PI*clamp(h/4.4,0,1))*(1-.35*h/4.4),p=new Path2D(),t=new Path2D(),w=.062*LFK,q=g.createLinearGradient(0,y,0,y-8);p.moveTo(x,y);
    if(k>.002)for(let h=.2;h<=4.4;h+=.2)p.lineTo(at(h),y-h);p.lineTo(x1,y1);for(let h=.03+(L.h*.5)%.07;h<y-y1;h+=.07){const X=at(h),Y=y-h;t.moveTo(X-w*.42,Y+w*.55);t.lineTo(X+w*.42,Y-w*.55)}
    q.addColorStop(0,'#94744c');q.addColorStop(.35,'#6d5b45');q.addColorStop(1,'#39403f');
    g.save();g.lineJoin='round';g.lineCap='butt';g.strokeStyle=OUT;g.lineWidth=w+OLW*1.7/K;g.stroke(p);g.strokeStyle=q;g.lineWidth=w;g.stroke(p);g.strokeStyle='rgba(43,26,16,.55)';g.lineWidth=OLW*.5/K;g.stroke(t);g.restore()},
  // lamp light on paint: it brightens the colours and leaves the ink dark
  lfWarm=(x,y,r,a)=>{g.save();g.globalCompositeOperation=LITE;const q=g.createRadialGradient(x,y,0,x,y,r);for(const[s,k]of[[0,1],[.25,.74],[.5,.34],[.75,.09],[1,0]])q.addColorStop(s,`!rgba(255,214,150,${a*k})`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r);g.restore()},
  lfDraw=()=>{const L=LF;if(L.ph==='w'||L.ph==='b')return;const h=L.h,X=lfX()+L.x,Y=LFY-h,k=LFK,hi=clamp(h/7,0,1),lx=X+LMPX*k,ly=Y+(-CAGEH+.12)*k,LX=lx-Math.sin(L.a)*.34*k,LY=ly+Math.cos(L.a)*.34*k;
    // the light of its lamp on what lies behind it
    // (as light on paint: whatever stands there gets brighter and stays as solid as it was. A pale haze over it made the kettle melt away and come back)
    lfWarm(LX,LY+.05,2.4,.64);
    if(h<2.2){const f=1-h/2.2;gShade(X,LFY+.05,.86,.5*f);gCast(X,.52,.5*f*f)}
    lfRope(X,Y-(CAGEH+.36)*k);
    // its parts are kept in the light it has down here and in the dimmer one high up in its shaft, and go from the one to the other
    const inn=lfHere(),N=HXf('#b1968c'),D=HXf('#756e7e'),Q=Math.round(hi*16)/16,two_=fn=>{if(Q<1)putOwn(tone(N,0,()=>fn('')));if(Q>0){g.save();if(Q<1)g.globalAlpha*=Q;putOwn(tone(D,0,()=>fn('d')));g.restore()}},B=tone(N.map((v,i)=>lerp(v,D[i],hi)),0,()=>onto('lf',X-(wkHand().n>.4?1.6:1.16),Y-2.42,X+(wkHand().n>.4?1.6:1.16),Y+.14,()=>{g.translate(X,Y);two_(lfCage);g.save();g.translate(LMPX*k,(-CAGEH+.12)*k);g.rotate(L.a);two_(lfLamp);g.restore();
      if(inn){g.save();g.beginPath();{const m=wkHand().n>.4?.75:0;g.rect(-.79*k-m,-3,1.58*k+2*m,2.93)}g.clip();g.translate(-lfX(),GLY-.1-LFY);G_NOS(()=>inPx(lfMe));g.restore()}
      two_(lfPost)
      if(L.gate!==1)tf(0,0,k,()=>cageGate(L.gate*LFG));else two_(lfOpen)}));
    put(B);sides_(B,gRims(X,1,1-.75*hi));
    lfWarm(LX+.12,LY+.2,1.25,.62+.05*Math.sin(GA.T*5.3));lfGlow(LX,LY+.04,.34,.62+.06*Math.sin(GA.T*5.3),'255,206,132')},
  G_NOS=fn=>{const n=GA.nos;GA.nos=1;try{fn()}finally{GA.nos=n}};
lfNew();
