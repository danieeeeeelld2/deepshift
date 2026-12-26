/* ---- the lift comes for him. The people up there have heard the bang, and the lift man lets the cage down after him on all the rope he has. First the light of its lamp comes wandering down over the crown and the sleeper's face, then the cage sits down on the ledge,
   and its gate swings open. Whoever stops before it steps in; the gate shuts, and it takes him up, close past the sleeper, into the dark, where the game goes on (8_up.js).
   LF.ph: w nobody has let it down yet, d it comes down, o it stands open, i he steps in, u it goes up. h: how high its floor hangs over the ledge; x: how far it has swung to the side; a: how far its lamp has swung ---- */
// where it sets down: right before the sleeper's nose, whose place in the picture hangs on the screen (gLag)
const lfX=()=>galW()?12.95:11.85,LFY=.07,LFK=MLK*GSC,LFT=8.4,LF={ph:'w'},
  lfNew=()=>Object.assign(LF,{ph:'w',t:0,h:0,x:0,vx:0,a:0,va:0,gate:0,k:0,tg:0,sl:0,T:null,skp:0,hx:0,q:0,jp:0,jt:0,br:1,w0:0}),
  lfs=(k,v,r,dl,n)=>{if(window.__log)window.__log.push([+S.T.toFixed(3),k]);snd(k,v===undefined?1:v,r||1,undefined,dl||0,n)},
  // where the picture ends above
  lfTop=()=>GA.cy-SH/2/(u*GA.z),
  lfHere=()=>LF.ph==='i'&&LF.T.t>=LF.T.S.b||LF.ph==='u',lfGone=()=>LF.ph==='i'||LF.ph==='u',
  // the way it hangs in the air: it swings a little, as whatever hangs on a long rope, and the sleeper's breath moves it; its lamp swings by itself
  lfSwing=dt=>{const L=LF,B=gBr(),up=clamp(L.h/2,0,1);L.vx+=(-7*L.x-1.1*L.vx+(up?(2.6*B.o-1.1*B.i)*up*Math.exp(-(((L.h-1.9)/1.3)**2)):0))*dt;L.x+=L.vx*dt;if(L.h<=0){L.x*=Math.exp(-dt*14);L.vx=0}L.va+=(-42*L.a-1.7*L.va)*dt;L.a+=L.va*dt},
  // iron: a blow makes it ring and jump, and that is all
  lfHit=(X,hv,f)=>{const L=LF;if(L.ph!=='o'||Math.abs(X-lfX())>.78)return false;A.stop=hv?.09:.045;shake(hv?.05:.018);lfs('anv',hv?1.6:1,hv?.72:.86);lfs('dpot',hv?.6:.35,.8);L.va+=f*(hv?3.2:1.8);L.jp=hv?.09:.035;L.jt=0;motBurst(X,-.4,.08,hv?12:5);return true},
  lfStep=dt=>{const L=LF,G=GA,p=A&&A.p;if(!p)return;const t0=L.t;L.t+=dt;const d=x=>t0<x&&L.t>=x,go=ph=>{L.ph=ph;L.t=0};L.k+=((L.ph==='w'?0:1)-L.k)*(1-Math.exp(-dt*1.5));lfSwing(dt);
    if(L.ph==='w'){if(G.ph!=='v'||G.vt<(GOQ==='lift'?5.2:LFT))return;L.h0=L.h=LFY-lfTop()+.35;L.Td=2.5+L.h0*.13;go('d');lfs('lift',.55,.92);lfs('lift',.5,.86,1.5);return}
    if(L.ph==='d'){// the crank lets it down hand over hand; close to the ground it is slowed
      const q=clamp(L.t/L.Td,0,1),a=.72,r=.32,c=1/(a+(1-a)*(1+r)/2),f=q<a?c*q:c*a+c*(q-a)*(1-(1-r)*(q-a)/(1-a)/2),w=Math.sin(L.t*15.5);L.h=Math.max(0,L.h0*(1-f)+.03*w*Math.min(1,L.h));L.va+=w*dt*2.6;
      if(q>=1){L.h=0;go('o');lfs('liftL',.75,.95);lfs('thud',.5,.9);shake(.03);L.va+=2.1;for(const s of[-1,1]){gDust(lfX()+s*.6,GLY-.06,4,1.1);for(let i=0;i<3;i++)puff(lfX()+s*(.55+.12*i),GLY-.04,s*rand(.8,1.7),-rand(.05,.25),.13-.02*i,rand(.7,1.1),i*.03)}}return}
    if(L.ph==='o'){L.gate=L.t<.42?0:Math.min(1,ease(clamp((L.t-.42)/.34,0,1))*(1+.05*Math.exp(-(L.t-.76)*6)*Math.sin((L.t-.76)*18)));if(d(.4))lfs('gate',.8,.95,0,1);L.sl=ease(clamp((L.t-.05)/.3,0,1));
      // nobody in it yet? The man up there tugs at the rope: twice, now and then
      L.tg+=dt;const near=Math.abs(p.x-lfX())<.5,y=L.t>2?(L.tg%5.2):9,hop=(a,b)=>y>a&&y<b?Math.sin(Math.PI*(y-a)/(b-a)):0,h=.085*hop(.0,.2)+.06*hop(.34,.52);if(h>0&&!L.hx){L.va+=1.1;lfs('crk',.5,.9)}if(L.hx>.02&&h<=.004){lfs('stB',.9,.8);L.va-=.7}L.hx=h;if(L.jp){L.jt+=dt;if(L.jt>.16)L.jp=0}L.h=(near&&p.idle>.1?0:h)+(L.jp?L.jp*Math.sin(Math.PI*L.jt/.16):0);L.sl=h>0?0:L.sl;
      // whoever stops before the open gate steps in
      if(L.t>.8&&near&&p.idle>.22&&!p.sw&&!p.ch&&!p.roll&&!(p.hurt>0)){const l=Math.abs(p.x-lfX()),f0=p.x<lfX()-.02||l<.02&&p.face>0?1:-1;L.h=0;L.T={lift:1,D:0,t:0,n:9,gx:lfX(),x0:p.x,x2:p.x,f0,fr:p.fr,dir:-1,S:{w:0,a:.05,b:.24,g:.42,e:.93}};L.br=clamp((7.4-(G.bT||0))/2.05,.6,2.2);galPads(0);galOff();go('i')}return}
    if(L.ph==='i'||L.ph==='u'){const e=dt*(L.br-1);G.br-=e;G.bT+=e;if(L.h>1.6)L.br=1}
    if(L.ph==='i'){const T=L.T,D=T.S,s=x=>T.t<x&&T.t+dt>=x;if(s(D.a))lfs('stM',2);if(s(D.b-.02)){lfs('stB',1.2);L.va+=.9}if(s(D.g+.01))lfs('gate',1,1,0,0);T.t=Math.min(D.g+.16,T.t+dt);L.gate=1-clamp((T.t-D.g)/.13,0,1)**1.6;if(L.t>D.g+.42){go('u');L.cy0=G.cy;lfs('lift',.8);lfs('lift',.6,.94,1.45);L.va+=1.2}return}
    // up it goes: the rope tightens, a jerk, and then steadily, turn by turn of the crank
    if(L.ph==='u'){L.sl=Math.max(0,L.sl-dt/.12);const v=2.65*ease(clamp((L.t-.1)/.6,0,1)),w=Math.sin(L.t*15.5);L.h+=v*dt+.03*(w-(L.w0||0))*Math.min(1,L.h);L.w0=w;L.va+=w*dt*2.4;if(L.h>(galW()?5.6:6.9))L.skp=Math.max(L.skp,1);if(L.skp){S.film=Math.min(1,S.film+dt/(L.skp>1?.22:.75));if(S.film>=1&&!UPS.on)upGo()}}},
  // the picture stays as wide as it is, so that one sees all of the sleeper and the small cage with its light going up along him; where the screen is low it goes up with him, never further than the pictures reach
  lfCam=dt=>{const G=GA,L=LF,W=galW(),k=u*G.z,hh=SH/2/k,e=ease(clamp(L.t/1.1,0,1)),y=Math.min(L.cy0,Math.max(LFY-L.h-1.2-hh*.1,-11.35+hh));G.cy+=(y-G.cy)*(1-Math.exp(-dt*2.6))*e;G.cx+=((W?8.3:9.15)-G.cx)*(1-Math.exp(-dt*2.2))*e},
  /* ---- the picture ---- */
  lfCage=(t='')=>own('lfc'+t,[-.68,-2.32,.68,.06],()=>tf(0,0,LFK,()=>cageArt(1,1))),lfPost=(t='')=>own('lfp'+t,[-.68,-2.32,.68,.06],()=>tf(0,0,LFK,cagePosts)),lfOpen=(t='')=>own('lfo'+t,[-.68,-2.32,.68,.06],()=>tf(0,0,LFK,()=>cageGate(1))),
  lfLamp=(t='')=>own('lfl'+t,[-.26,-.14,.26,.66],()=>tf(0,0,LFK,()=>{ropeLamp(0,0,.24,.34,1.15)})),
  // painted ahead, one a picture, while there is time
  lfPrep=()=>{const n=LF.q;if(n<4&&GA.vt>4.5){LF.q++;[lfCage,lfPost,lfOpen,lfLamp][n]()}},
  // how he stands in it: the hop is the one he does in the game's own lift; on the way up he looks at the sleeper he passes
  lfMe=()=>{const L=LF,T=L.T;if(L.ph==='i')return rideAt(T).me();const e=ease(clamp(L.t/.7,0,1)),y=clamp((2.6-L.h)/3,-.35,1);drawBack(lfX()*u,(.1-CGF)*u,GSC*u,{q:-.62*e*(1-.35*ease(clamp((L.h-4.6)/2,0,1)))+.02*Math.sin(L.t*2),v:.02*Math.sin(L.t*9),free:1,tool:'pick',tm:T.f0,r:.015*Math.sin(L.t*15.5)*clamp(L.h,0,1)})},
  lfGlow=(x,y,r,a,c)=>{g.save();g.globalCompositeOperation='screen';const q=g.createRadialGradient(x,y,0,x,y,r);for(const[s,k]of[[0,1],[.2,.72],[.4,.36],[.6,.13],[.8,.03],[1,0]])q.addColorStop(s,`!rgba(${c},${a*k})`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r);g.restore()},
  // three strands, twisted: the rope hangs a little loose while the cage stands, and is straight as soon as it carries it
  lfRope=(x,y)=>{const L=LF,y1=Math.min(lfTop()-.3,y-4.6),x1=lfX(),k=.05*L.sl,at=h=>x+(x1-x)*Math.min(1,h/(k>.002?4.4:y-y1))+k*1.5*Math.sin(Math.PI*clamp(h/4.4,0,1))*(1-.35*h/4.4),p=new Path2D(),t=new Path2D(),w=.062*LFK,q=g.createLinearGradient(0,y,0,y-8);p.moveTo(x,y);
    if(k>.002)for(let h=.2;h<=4.4;h+=.2)p.lineTo(at(h),y-h);p.lineTo(x1,y1);for(let h=.03+(L.h*.5)%.07;h<y-y1;h+=.07){const X=at(h),Y=y-h;t.moveTo(X-w*.42,Y+w*.55);t.lineTo(X+w*.42,Y-w*.55)}
    q.addColorStop(0,'#94744c');q.addColorStop(.35,'#6d5b45');q.addColorStop(1,'#39403f');
    g.save();g.lineJoin='round';g.lineCap='butt';g.strokeStyle=OUT;g.lineWidth=w+OLW*1.7/K;g.stroke(p);g.strokeStyle=q;g.lineWidth=w;g.stroke(p);g.strokeStyle='rgba(43,26,16,.55)';g.lineWidth=OLW*.5/K;g.stroke(t);g.restore()},
  // lamp light on paint: it brightens the colours and leaves the ink dark
  lfWarm=(x,y,r,a)=>{g.save();g.globalCompositeOperation=LITE;const q=g.createRadialGradient(x,y,0,x,y,r);for(const[s,k]of[[0,1],[.25,.74],[.5,.34],[.75,.09],[1,0]])q.addColorStop(s,`!rgba(255,214,150,${a*k})`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r);g.restore()},
  lfDraw=()=>{const L=LF;if(L.ph==='w')return;const h=L.h,X=lfX()+L.x,Y=LFY-h,k=LFK,hi=clamp(h/7,0,1),lx=X+LMPX*k,ly=Y+(-CAGEH+.12)*k,LX=lx-Math.sin(L.a)*.34*k,LY=ly+Math.cos(L.a)*.34*k;
    // the light of its lamp on what lies behind it
    lfGlow(LX,LY+.05,2.4,.34,'255,196,120');
    if(h<2.2){const f=1-h/2.2;gShade(X,LFY+.05,.86,.5*f);gCast(X,.52,.5*f*f)}
    lfRope(X,Y-(CAGEH+.36)*k);
    // its parts are kept in the light it has down here and in the dimmer one high up in its shaft, and go from the one to the other
    const inn=lfHere(),N=HXf('#b1968c'),D=HXf('#756e7e'),Q=Math.round(hi*16)/16,two_=fn=>{if(Q<1)putOwn(tone(N,0,()=>fn('')));if(Q>0){g.save();if(Q<1)g.globalAlpha*=Q;putOwn(tone(D,0,()=>fn('d')));g.restore()}},B=tone(N.map((v,i)=>lerp(v,D[i],hi)),0,()=>onto('lf',X-.86,Y-2.36,X+.86,Y+.12,()=>{g.translate(X,Y);two_(lfCage);g.save();g.translate(LMPX*k,(-CAGEH+.12)*k);g.rotate(L.a);two_(lfLamp);g.restore();
      if(inn){g.save();g.beginPath();g.rect(-.79*k,-3,1.58*k,4);g.clip();g.translate(-lfX(),GLY-.1-LFY);G_NOS(()=>inPx(lfMe));g.restore();two_(lfPost)}
      if(L.gate<1)tf(0,0,k,()=>cageGate(L.gate));else two_(lfOpen)}));
    put(B);sides_(B,gRims(X,1,1-.75*hi));
    lfWarm(LX+.12,LY+.2,1.25,.62+.05*Math.sin(GA.T*5.3));lfGlow(LX,LY+.04,.34,.62+.06*Math.sin(GA.T*5.3),'255,206,132')},
  G_NOS=fn=>{const n=GA.nos;GA.nos=1;try{fn()}finally{GA.nos=n}};
lfNew();
