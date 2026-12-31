/* ---- what flies, falls and is heard ---- */
const crumbs=(x,y,n,k)=>{for(let i=0;i<n;i++)BITS.push({k:'c',i:(Math.random()*6)|0,x:x+rand(-.12,.12),y,vx:rand(-1,1)*k*1.1,vy:-rand(.7,2.3)*Math.sqrt(k),r:1,a:rand(0,6),va:rand(-9,9),g:9.5,fl:y>.3?9:rand(.12,.34),t:0,T:rand(.8,1.5)})},
  chips=(x,y,n)=>{for(let i=0;i<n;i++)BITS.push({k:'h',i:(Math.random()*3)|0,x:x+rand(-.1,.1),y,vx:rand(-1.7,1.7),vy:-rand(.8,2.4),r:1,a:rand(0,6),va:rand(-14,14),g:9.5,fl:rand(.12,.3),t:0,T:rand(.8,1.3)})},
  feathers=(x,y,n)=>{for(let i=0;i<n;i++)BITS.push({k:'f',i:i%3,x:x+rand(-.15,.15),y:y+rand(-.15,.1),vx:rand(-.9,.9),vy:-rand(.3,1.1),r:1,a:rand(0,6),va:rand(-2,2),g:1.6,fl:rand(.14,.3),t:0,T:rand(1.8,2.8),ph:rand(0,6)})},
  // dust comes in small low clouds, each of a few lobes: n how strong, k how big. It rolls away from where it was struck
  LOB=[[[0,0,1],[.95,.22,.66],[-.8,.28,.6],[.3,-.55,.6],[1.6,.42,.36]],[[0,0,1],[-.9,.18,.72],[.75,.3,.55],[-.35,-.6,.56],[-1.55,.4,.4]],[[0,0,1],[.7,-.35,.62],[-.75,.25,.7],[1.35,.3,.46],[-.1,-.68,.42]]],
  puff=(x,y,vx,vy,r,T,dl)=>DUS.push({x,y,vx,vy,r,T,t:-(dl||0),L:LOB[(Math.random()*3)|0],f:vx<0?-1:1}),
  dustAt=(x,n,k)=>{const m=n>6?3:n>3?2:1;for(const s of[-1,1])for(let i=0;i<m;i++)puff(x+s*(.24+.1*i)*Math.min(1.3,k),.15+rand(-.02,.03),s*rand(.7,1.1)*k*(1+.55*i),-rand(.08,.3)*k,(.05+.012*n)*k*(1-.24*i)*rand(.85,1.1),rand(.42,.62)+.08*k,i*.03)},
  ring=()=>{for(const s of[-1,1]){[[.3,3.1,.2,.17],[.36,2.5,.55,.14],[.3,3.9,.12,.12],[.26,1.7,.3,.13],[.3,4.5,.3,.075]].forEach(([x,v,w,r],i)=>puff(s*x,.12,s*v,-w,r*rand(.9,1.1),rand(1,1.3),i*.015));for(let i=0;i<3;i++)puff(s*(.1+.2*i),.26+.02*i,s*(.7+1.1*i),.05,.07-.008*i,rand(.7,.9),.01*i)}};
const DUS=[],dusStep=dt=>{for(let i=DUS.length-1;i>=0;i--){const q=DUS[i];q.t+=dt;if(q.t<0)continue;q.x+=q.vx*dt;q.y+=q.vy*dt;const f=Math.exp(-dt*3.6);q.vx*=f;q.vy*=f;if(q.c===3)q.vy+=dt*1.3;if(q.t>q.T)DUS.splice(i,1)}},
  // a great deal of dust is one bank and no heap of balls: one silhouette, light along its upper edge, darker toward its foot. It is painted small and laid over the picture; each lump of it gets smaller until it is gone
  // what stands higher has a broad foot down to the ground, so nothing hangs in the air; and when nothing falls any more (GA.dz) all of it sinks
  FOOT={L:[[0,0,1]],f:1},
  dusBank=(w,C,A)=>{const Q=[],z=w===3&&GA.dz!==undefined?lerp(.08,1,GA.dz):1;let x0=99,y0=99,x1=-99,y1=-99;const hw=SW/u/GA.z/2+.3;for(const q of DUS)if(q.t>=0&&(q.c||0)===w){const a=q.t/q.T,s=q.r*(.5+.7*eo(Math.min(1,a*2.6)))*(1+.4*a)*(a<.45||w===3&&GA.ph!=='p'?1:Math.sqrt(Math.max(0,(1-a)/.55)));if(s<.015||Math.abs(q.x-GA.cx)>hw+2*s)continue;let Y=q.y-s*.5;if(z<1&&Y<.12)Y=.12-(.12-Y)*z;Q.push([q,s*(.7+.3*z),q.x,Y]);if(w===3&&Y<.12-s)for(let H=.12-Y,i=1;i<5;i++)Q.push([FOOT,(s*1.15+H*.3*i/4)*(.7+.3*z),q.x+q.f*s*.2*(i%2?1:-1),Y+H*i/4]);x0=Math.min(x0,q.x-2*s);x1=Math.max(x1,q.x+2*s);y0=Math.min(y0,Y-1.5*s);y1=Math.max(y1,Y+1.2*s)}if(!Q.length)return;
    x0=Math.max(x0,GA.cx-hw);x1=Math.min(x1,GA.cx+hw);if(x1<=x0)return;const k=u*GA.z*dpr*.55,W=Math.ceil((x1-x0)*k),H=Math.ceil((y1-y0)*k);if(W<2||H<2)return;const c=pool('dus',W,H),d=c.x;d.setTransform(1,0,0,1,0,0);d.globalCompositeOperation='source-over';d.clearRect(0,0,W,H);d.setTransform(k,0,0,k,-x0*k,-y0*k);
    [[0,0,1],[.05,.2,1.03],[.09,.62,1.06]].forEach(([dx,dy,m],i)=>{d.fillStyle=C[2-i];d.globalCompositeOperation=i?'source-atop':'source-over';d.beginPath();for(const[q,s,X,Y]of Q)for(const[x,y,r]of q.L){const n=r*s*m,a=X+x*s*q.f+dx*s,b=Y+y*s*.8+dy*s;d.moveTo(a+n,b);d.arc(a,b,n,0,TAU)}d.fill()});
    g.save();g.globalAlpha*=A;g.drawImage(c,0,0,W,H,x0,y0,W/k,H/k);g.restore()},
  // it spreads and gets thinner until one sees through it; the bright side goes first
  // how much of the picture there is dust in
  dusBox=(w,y0,y1)=>{const h=SW/u/2+.1,X=V.cx+S.cx;let a=X+h,b=y1,c=X-h,d=y0;for(const q of DUS)if(q.t>=0&&(q.c||0)===w){const r=2.9*q.r;a=Math.min(a,q.x-r);b=Math.min(b,q.y-r);c=Math.max(c,q.x+r);d=Math.max(d,q.y+r)}a=Math.max(a,X-h);b=Math.max(b,y0);c=Math.min(c,X+h);d=Math.min(d,y1);return c>a&&d>b?[a,b,c,d]:null},
  dusDraw=w=>{if(w>1)return dusBank(w,w===3?['#c08a58','#dcaa70','#f6d69c']:GA.fl>.05?['#a8704a','#d29a62','#f6cd8e']:['#7a604d','#977a61','#bb9b7a'],w===3?.92*(1-ease(clamp(((GA.ql||0)-.95)/1.25,0,1))):GA.fl>.05?.86:.66);const C=w?['#6f4230','#8a563c','#a06a4a']:['#c4a578','#dfc698','#f3e2bc'];for(const q of DUS){if(q.t<0||(q.c||0)!==(w||0))continue;const a=q.t/q.T,s=q.r*(.5+.7*eo(Math.min(1,a*2.2)))*(1+.45*a),A=Math.min(1,(1-a)*1.55)**1.25;if(A<.02)continue;
    [[1,0,0,1],[.86,-.05,-.13,1],[.56,-.13,-.3,1-a]].forEach(([k,dx,dy,m],i)=>{const p=new Path2D();for(const[x,y,r]of q.L){const n=r*s*k,X=q.x+x*s*q.f+dx*s,Y=q.y+y*s*.8-s*.5+dy*s;p.moveTo(X+n,Y);p.arc(X,Y,n,0,TAU)}g.save();g.globalAlpha=A*m;fl(p,C[i]);g.restore()})}};
// his turnips. Whoever lives down there helps himself while he looks the other way: a quiver, two tugs, gone
const CROP=[],plant=()=>{CROP.length=0;[[-1.94,1.05,.8,1],[-1.2,1.03,.92,5],[-.62,1.07,.8,3],[.46,1.04,.86,4],[1.05,1.06,.68,2],[-7.6,1.05,.9,4],[-6.75,1.04,.8,3],[-5.0,1.07,.84,2],[-4.1,1.04,.98,0],[-2.78,1.06,.74,4],[1.86,1.03,.96,0],[3.3,1.04,.84,3],[4.05,1.03,.94,1],[5.75,1.06,.86,5],[7.3,1.04,.95,2]].forEach(([x,y,s,k],i)=>CROP.push({x,y,s,k,i,t:0,on:0,dx:0,dy:0,vy:0,gone:0,fall:0}))},
  // as long as the post isn't in the way, one turnip after another is fetched from below while he hammers and thinks nothing of it. Afterwards the hook finds the post instead, and comes back empty
  steal=()=>{const q=[3,2,4].map(i=>CROP[i]).find(q=>!q.on&&!q.gone&&!q.fall);if(q)q.on=1},
  cropStep=dt=>{for(const q of CROP){if(q.fall){q.w-=dt;if(q.w<0){q.vy+=9*dt;q.dy+=q.vy*dt;q.dx+=q.vx*dt;q.a+=q.va*dt}continue}if(!q.on||q.gone)continue;q.t+=dt;const t=q.t,b=t-dt;if(t<.5){q.dx=.011*Math.sin(t*62)*Math.min(1,t*6);if(b<=0)sfx('crp',.28,1.3)}else if(t<.8){q.dx=0;q.dy=.1*ease(clamp((t-.5)/.07,0,1))-.045*ease(clamp((t-.6)/.18,0,1));if(b<.5)crumbs(q.x,q.y+.02,2,.22)}else{q.dy=.055+((t-.8)/.2)**2*.95;if(b<.8){sfx('pop',.28,.72);crumbs(q.x,q.y+.04,4,.3)}if(t>1){q.gone=1;q.on=0}}}};
/* ---- what happens in the hole ---- */
const inHole=n=>{for(let i=0;i<n;i++)BITS.push({k:'c',i:(Math.random()*4)|0,x:rand(-.13,.13),y:.24,vx:rand(-.12,.12),vy:0,a:0,va:rand(-9,9),g:9.5,fl:99,t:-.04*i,T:1.5})},
  // a few pebbles lie round its mouth: when somebody knocks they leap
  PEB=[[-.66,.2,3],[-.5,.27,1],[-.3,.12,2],[.31,.13,1],[.38,.25,4],[.86,.17,2],[1.02,.26,3],[-1.5,.2,2]].map(([x,y,i])=>({x,y,i,z:0,vz:0,a:x*9})),pebHop=k=>{for(const p of PEB)if(p.z<.02)p.vz=(1.9+.7*Math.sin(p.x*31))*k*Math.max(.35,1-Math.abs(p.x)*.5)},
  wallX=(s,y)=>{const P=s<0?SHG.L:SHG.R;let i=1;while(i<P.length-1&&y>P[i][1])i++;const[a,b]=P[i-1],[c,d]=P[i];return lerp(a,c,clamp((y-b)/(d-b),0,1))},
  // the post as it falls: faster and faster, its foot against one wall and its head against the other, and then the other way round. [when, how deep its head is, on which side its foot strikes]
  FPK=[[0,.2,0],[.36,1.02,-1],[.69,2.16,1],[.98,3.5,-1],[1.24,5.1,1],[1.48,7.4,-1]].map(([t,y,s])=>{if(!s)return{t,y,x:0,l:0,s};const h=1.95,f=wallX(s,y+h)-s*.16,k=wallX(-s,y+.08)+s*.19,l=-s*Math.asin(clamp(Math.abs(k-f)/h,0,.29));return{t,y,x:f+Math.sin(l)*h/2,l,s}}),
  fpAt=t=>{let i=0;while(i<FPK.length-2&&t>FPK[i+1].t)i++;const A=FPK[i],B=FPK[i+1],k=clamp((t-A.t)/(B.t-A.t),0,1),q=k*(.24+.76*k);return{y:lerp(A.y,B.y,q),l:lerp(A.l,B.l,k),x:lerp(A.x,B.x,k)}},
  // how bright it is at a depth: the light comes from far below and gets as far as S.lF
  litAt=y=>S.lI*ease(clamp((y-S.lF+.9)/2.6,0,1)),
  underStep=dt=>{if(S.kq)for(let i=S.kq.length-1;i>=0;i--){const q=S.kq[i];if((q.t-=dt)<=0){S.kq.splice(i,1);if(S.st==='knock'||S.st==='look')below(q.k,q.last,q.a)}}
    S.lI+=((low()?S.lb*(1+.035*Math.sin(S.T*13)+.03*Math.sin(S.T*7.3)):0)-S.lI)*(1-Math.exp(-dt*4.5));S.lF+=((S.lb>.01?S.lf:8)-S.lF)*(1-Math.exp(-dt*3.2));
    if(FP.on){if(FP.h>0)FP.h-=dt;else{const a=FP.t;FP.t+=dt;FPK.forEach((q,i)=>{if(i&&a<q.t&&FP.t>=q.t){// it strikes: for a moment it stands, stones come off the wall
          FP.t=q.t;FP.h=.035;shake(.03/i);const y=q.y+1.9;for(let j=0;j<6-i;j++)BITS.push({k:'c',i:2+(j%4),x:wallX(q.s,y)-q.s*.06,y:y-.05*j,vx:-q.s*rand(.3,1.4),vy:-rand(.2,1.6),r:1,a:rand(0,6),va:rand(-9,9),g:12,fl:99,t:0,T:1.5});if(y<6)puffB(wallX(q.s,y)-q.s*.08,y,-q.s*.3,-.25,.13,.55);if(q.y<5)puffB(wallX(-q.s,q.y)+q.s*.08,q.y,q.s*.3,-.25,.1,.5)}})}if(FP.t>1.47)FP.on=0}
    if(PLE.on){PLE.t+=dt;const t=PLE.t,p=t<.045?t/.045:t<.24?1-ease((t-.045)/.195):0;PLE.b+=(PLE.to-PLE.b)*(1-Math.exp(-dt*(PLE.f||(t<.05?0:7))));PLE.y=PLE.b-.48*(PLE.k||0)*p;PLE.l=PLE.y<-.2?.05*Math.sin(S.T*34)*Math.exp(-S.t*5):PLE.s*.05*p+.012*Math.sin(S.T*2.1)}
    for(const p of PEB)if(p.vz||p.z){p.z+=p.vz*dt;p.vz-=15*dt;p.a+=p.vz*dt*2;if(p.z<=0){p.z=0;p.vz=p.vz<-1.4?-.3*p.vz:0}}
    // the apple that has been hanging over him all day
    const A=AP;if(A.st){A.t+=dt;if(A.st===1&&A.t>0){A.st=2;A.x=-1.72;A.y=-2.62;A.vx=.12;A.vy=0;A.a=0;sfx('knk',.12,1.7)}
      else if(A.st===2){A.vy+=13*dt;A.x+=A.vx*dt;A.y+=A.vy*dt;const f=.155;if(A.y>f&&A.vy>0&&A.x<-.1){A.y=f;if(A.vy>1){sfx('stomp',.12+.03*A.vy,1.6);A.vy*=-.34;A.vx=1.25}else A.vy=0}A.a+=A.vx/.125*dt;if(A.x>-.06){A.st=3;A.vx=.1;A.vy=.6}}
      else if(A.st===3){if(!A.kn&&PLE.on&&A.y>PLE.y-.14&&PLE.y>.3){A.kn=1;A.y=PLE.y-.14;A.vy=-1.5;A.vx=1.25;sfx('knk',.22,1.5);PLE.t=.03;PLE.k=.12}if(A.kn&&A.x>.34){A.x=.34;A.vx=0}A.vy+=10*dt;A.y+=A.vy*dt;A.x+=A.vx*dt;A.a+=5*dt;if(A.y>6){A.st=4;A.t=0}}
      else if(A.st===4){if(A.t>.55&&A.t-dt<=.55)sfx('munch',.5,.8);if(A.t>.95&&A.t-dt<=.95)sfx('munch',.45,.74);if(A.t>1.36&&A.t-dt<=1.36&&(S.st==='knock'||S.st==='hush'))sfx('knk',.5,.62);if(A.t>1.5){if(S.st==='knock'||S.st==='hush'){A.st=5;A.x=.02;/* (thrown up from where nobody sees, just as high as ever) */A.y=Math.max(2.2,botY()+.25);A.vx=-.03;A.vy=-Math.sqrt(19.2*(A.y+1.39));A.a=0;sfx('swL',.35,1.3)}else A.st=0}}
      else if(A.st===5||A.st===6){A.vy+=(A.st===5?9.6:12)*dt;if(A.st===5&&A.y<.2){A.vx=A.vy<0?-.12:-.62;}A.x+=A.vx*dt;A.y+=A.vy*dt;A.a+=(A.st===5?6:5)*dt*(A.vx<0?-1:1);if(A.st===5&&A.vy>0&&A.y>-.66-.1*(1-ME.pk)&&low()&&ME.kl>.8){A.st=6;A.vx=1.15;A.vy=-3.2;ME.hd-=.35;ME.blk=.22;sfx('stomp',.16,1.9);A.hh=0}else if(A.st===5&&A.vy>0&&A.y>-.3)A.st=6;if(A.hh>0)A.hh-=dt;
        // it comes down on the hen, of all people: she jumps, and then she looks at him
        if(A.st===6&&A.vy>0&&!A.hx&&!HN.fl&&Math.abs(A.x-HN.x)<.2&&A.y>-.42){A.hx=1;A.hh=1.1;A.vy=-1.9;A.vx=1.1;HN.sq=1;HN.f=-1;hHop(1.5);sfx('hen',.55,1.25);feathers(HN.x,-.4,1)}
        if(A.y>.2&&A.vy>0&&(A.st===6)){if(Math.abs(A.x)<.17&&A.y<1){}else{A.y=.2;if(A.vy>1.5){A.vy*=-.35;A.vx*=.5}else{A.vy=0;A.vx=0;A.st=7}}}}}
    // his cap, when it has lost him: it lies on the hole until somebody pulls it in
    if(CAP.on===2)CAP.s+=(0-CAP.s)*(1-Math.exp(-dt*14));else if(CAP.on===3){CAP.vy+=16*dt;CAP.y+=CAP.vy*dt;if(CAP.y>6)CAP.on=0}else if(CAP.on===4){CAP.vy+=6.2*dt;CAP.y+=CAP.vy*dt;CAP.a+=CAP.va*dt;CAP.va*=Math.exp(-dt*1.2);if(CAP.y>7)CAP.on=0}};
const bitStep=dt=>{{let n=0;for(let i=BITS.length-1;i>=0;i--){const b=BITS[i];if(b.on&&b.k!=='f'&&++n>13&&b.T>b.t+.5)b.T=b.t+.5}}if(BITS.length>110){const i=BITS.findIndex(b=>b.on);if(i>=0)BITS.splice(i,1)}for(let i=BITS.length-1;i>=0;i--){const b=BITS[i];b.t+=dt;if(b.t<0)continue;if(b.t>b.T){BITS.splice(i,1);continue}if(S.brk&&b.fl<9&&(b.y>.3||Math.abs(b.x)<.19)){b.fl=99;b.on=0;b.T=b.t+1.6}if(b.on)continue;
    if(b.k==='f'){b.vy=Math.min(b.vy+b.g*dt,.78);b.x+=(b.vx+.5*Math.sin(b.t*3.4+b.ph))*dt;b.vx*=1-dt*.9;b.a+=(b.va+1.4*Math.cos(b.t*3.4+b.ph))*dt;if(b.y>b.fl-.35){const w=Math.round(b.a/Math.PI)*Math.PI;b.a+=(w-b.a)*Math.min(1,dt*7);b.va*=1-dt*5}}else{b.vy+=b.g*dt;b.x+=b.vx*dt;b.a+=b.va*dt}b.y+=b.vy*dt;
    if(b.y>b.fl&&b.vy>0){b.y=b.fl;if(b.k==='f'){b.on=1;b.T=b.t+rand(2.2,3.6);b.a=(Math.round(b.a/Math.PI)*Math.PI)+rand(-.16,.16)}else if(b.vy<1.4){b.on=1;b.T=b.t+rand(3.5,7)}else{b.vy*=-.32;b.vx*=.55;b.va*=.5}}}
  if(MAL&&MAL.fly){MAL.vy+=13*dt;MAL.x+=MAL.vx*dt;MAL.y+=MAL.vy*dt;MAL.a+=MAL.va*dt;if(MAL.y>RY&&MAL.vy>0){// it comes down on its head and stays there, the handle up
    MAL.fly=0;MAL.y=RY;MAL.set=0;MAL.x=Math.max(MAL.x,-1.98);sfx('stomp',.5,1.1);sfx('knk',.4,.7,.02);dustAt(MAL.x,5,.8);shake(.02)}}else if(MAL&&MAL.set!==undefined)MAL.set=Math.min(1,MAL.set+dt*5);
  gapStep(dt)};
/* the hen. She takes it personally */
const hHop=v=>{if(!HN.fl)HN.vz=Math.max(HN.vz,v)},henAt=()=>{if(HN.fl){const f=HN.fl,k=clamp(f.t/f.T,0,1),y1=f.top?.09-PO.h:f.y1;return[lerp(f.x0,f.x1,f.q?eo(k):k),lerp(f.y0,y1,k)-4*f.h*k*(1-k)]}return HN.on?[HN.px,.09-PO.h*Math.cos(PO.lean)-HN.z]:[HN.x,.27-HN.z+.1*(HN.nap||0)]},
  henFly=(x,y,h,T,top)=>{const[a,b]=henAt();HN.fl={x0:a,y0:b,x1:x,y1:y,h,T,t:0,top};HN.on=0;HN.z=HN.vz=0;if(Math.abs(x-a)>.2)HN.f=x>a?1:-1;sfx('flp',.6);feathers(a,b-.3,h>.8?2:1)},henUp=T=>henFly(0,0,.7,T||.42,1);
const henStep=dt=>{const h=HN,s=S.T;h.ph=(h.ph||0)+dt*58;h.fly=.5+.5*Math.sin(h.ph);h.air=0;if(h.fl){h.fl.t+=dt;h.air=1;h.wg=0;h.lg='fly';h.eye=1;h.tl=lerp(h.tl,h.f*-.24,.2);h.N=[.03,-.05,-.1];if(h.fl.t>=h.fl.T){const f=h.fl;h.fl=null;if(f.top){h.on=1;h.f=-1;h.px=0}else{h.x=f.x1;h.f=-1}h.sq=1;h.bk=0;h.wg=.95;sfx('hen',.5)}}
  // the mallet comes down on what she is sitting on: she is out of the way in time, every time
  else if(h.hp){const p=h.hp;p.t+=dt;const t=p.t;h.air=1;h.lg='fly';h.eye=1;h.wg=0;h.px+=(PO.h*Math.sin(PO.lean)+.46*Math.sin(Math.PI*clamp((t-.05)/.44,0,1))-h.px)*Math.min(1,dt*16);h.z=t<.1?lerp(p.z0,p.h,ease(t/.1)):t<.26?p.h+.07*Math.sin(Math.PI*(t-.1)/.16):p.h*(1-((t-.26)/.24)**2);h.tl=lerp(h.tl,h.f*-.3,.3);h.N=[.02,-.07,-.2];if(t>=.5){h.hp=null;h.z=0;h.vz=0;h.bk=0;h.wg=.95;if(!h.on)h.z=0}}
  else{h.bk*=Math.exp(-dt*9);if(h.on)h.px+=(PO.h*Math.sin(PO.lean)-h.px)*Math.min(1,dt*(h.z>.04?5:45));if(h.z>0||h.vz>0){h.vz=Math.max(-2.6,h.vz-15*dt);h.z=Math.max(0,h.z+h.vz*dt);if(h.z===0&&h.vz<0)h.vz=0}const up=h.z>.03;h.air=h.z>.1?1:0;h.wg=up?.4+.4*Math.sin(s*46):h.wg*Math.exp(-dt*16);h.lg=h.air?'fly':up?'air':h.on||h.nap>.35?'sit':'stand';h.eye=up?1:h.eye*Math.exp(-dt*3);h.tl+=(h.TL-h.tl)*Math.min(1,dt*9);
    // left alone she pecks: down, up, a look, and again
    if(h.still>0)h.still-=dt;else if(!h.on&&S.st==='drive'&&!BL&&!CH){h.nx-=dt;if(h.nx<0){if(h.pk<0)h.pk=0;h.pk+=dt;const c=h.pk%.34;h.N=c<.17?[.1,.37,.55]:[.1,.2,.35];if(h.pk>.66+.34*((s*7|0)%2)){h.pk=-1;h.nx=rand(1.4,3.2);h.N=[0,0,0]}}else h.N=[0,0,Math.sin(s*.9)>.75?.18:0]}else if(!h.on){h.pk=-1;h.N=PO.h>1.2?[-.02,-.05,-.35]:[-.02,0,-.12]}
    if(h.on&&!MRN.on)h.N=ME.y<-.2||S.st==='tower'?[-.08,.05,.35]:[0,0,.1];
    // she looks into the hole, with all the neck she has
    if(low()){const p=h.peer||0;h.N=[.27*p,-.02+.43*p,-.12+1.05*p];h.TL=-.42*p}}
  // she turns round within four pictures, her wings out for a moment
  if(h.f!==h.ff){h.ff=h.f;h.tn=.075}if(h.tn>0){h.tn-=dt;const k=clamp(1-h.tn/.075,0,1);h.fd=k<.5?-h.f*(1-.9*k):h.f*(.1+.9*k);h.wt=Math.sin(Math.PI*k)}else{h.fd=h.f;h.wt=0}
  for(let i=0;i<3;i++)h.nk[i]+=(h.N[i]-h.nk[i])*Math.min(1,dt*(h.pk>=0?26:13))};
/* what one hears. The sounds are recordings (music-src/sfx/opening.py), volumes in SV as in the game; birds and crickets go round */
Object.assign(SV,{pst:.42,pstB:1,pop:.5,crp:.2,fal:.62,kn:.62,ku:.36,crk:.4,slid:.5,brk:.7,hen:.24,henS:.4,flp:.3});
const sfx=(k,v,r,dl)=>{if(window.__log)window.__log.push([+(S.T).toFixed(3),k]);if(S.film<.9||k==='brk')snd(k,v===undefined?1:v,r||1,undefined,dl||0)};
const AMB={brd:{v:.09,e:20.2},eve:{v:.07,e:16.2}},amb=()=>{if(!ac||!SB||!SBUS||ac.state!=='running')return;const day=S.st!=='fall'&&S.st!=='gal'&&!low()&&!(S.st==='great'&&S.t>.6),W={brd:day&&S.film<.8?1:0,eve:low()&&(S.st!=='look'||S.t>2)&&S.film<.8?1:0};
  for(const k in AMB){const a=AMB[k];if(!a.n){if(!SB[k]||!W[k])continue;const s=ac.createBufferSource(),G=ac.createGain();s.buffer=SB[k][0].b;s.loop=true;s.loopStart=.2;s.loopEnd=a.e;G.gain.value=0;s.connect(G).connect(SBUS);s.start(0,.2);a.n=G;a.w=-1}
    if(a.w!==W[k]){a.w=W[k];const t=ac.currentTime;a.n.gain.cancelScheduledValues(t);a.n.gain.setTargetAtTime(W[k]*a.v,t,W[k]?1.1:k==='brd'&&S.st==='great'?.05:.4)}}};
