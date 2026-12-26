/* ---- what flies, falls and is heard ---- */
const crumbs=(x,y,n,k)=>{for(let i=0;i<n;i++)BITS.push({k:'c',i:(Math.random()*6)|0,x:x+rand(-.12,.12),y,vx:rand(-1,1)*k*1.1,vy:-rand(.7,2.3)*Math.sqrt(k),r:1,a:rand(0,6),va:rand(-9,9),g:9.5,fl:y>.3?9:rand(.12,.34),t:0,T:rand(.8,1.5)})},
  chips=(x,y,n)=>{for(let i=0;i<n;i++)BITS.push({k:'h',i:(Math.random()*3)|0,x:x+rand(-.1,.1),y,vx:rand(-1.7,1.7),vy:-rand(.8,2.4),r:1,a:rand(0,6),va:rand(-14,14),g:9.5,fl:rand(.12,.3),t:0,T:rand(.8,1.3)})},
  feathers=(x,y,n)=>{for(let i=0;i<n;i++)BITS.push({k:'f',i:i%3,x:x+rand(-.15,.15),y:y+rand(-.15,.1),vx:rand(-.9,.9),vy:-rand(.3,1.1),r:1,a:rand(0,6),va:rand(-2,2),g:1.6,fl:rand(.14,.3),t:0,T:rand(1.8,2.8),ph:rand(0,6)})},
  // dust comes in small low clouds, each of a few lobes: n how strong, k how big. It rolls away from where it was struck
  LOB=[[[0,0,1],[.95,.22,.66],[-.8,.28,.6],[.3,-.55,.6],[1.6,.42,.36]],[[0,0,1],[-.9,.18,.72],[.75,.3,.55],[-.35,-.6,.56],[-1.55,.4,.4]],[[0,0,1],[.7,-.35,.62],[-.75,.25,.7],[1.35,.3,.46],[-.1,-.68,.42]]],
  puff=(x,y,vx,vy,r,T,dl)=>DUS.push({x,y,vx,vy,r,T,t:-(dl||0),L:LOB[(Math.random()*3)|0],f:vx<0?-1:1}),
  dustAt=(x,n,k)=>{const m=n>6?3:n>3?2:1;for(const s of[-1,1])for(let i=0;i<m;i++)puff(x+s*(.24+.1*i)*Math.min(1.3,k),.15+rand(-.02,.03),s*rand(.7,1.1)*k*(1+.55*i),-rand(.08,.3)*k,(.05+.012*n)*k*(1-.24*i)*rand(.85,1.1),rand(.42,.62)+.08*k,i*.03)},
  ring=()=>{for(const s of[-1,1]){[[.3,3.1,.2,.17],[.36,2.5,.55,.14],[.3,3.9,.12,.12],[.26,1.7,.3,.13],[.3,4.5,.3,.075]].forEach(([x,v,w,r],i)=>puff(s*x,.12,s*v,-w,r*rand(.9,1.1),rand(1,1.3),i*.015));for(let i=0;i<3;i++)puff(s*(.1+.2*i),.26+.02*i,s*(.7+1.1*i),.05,.07-.008*i,rand(.7,.9),.01*i)}};
const DUS=[],dusStep=dt=>{for(let i=DUS.length-1;i>=0;i--){const q=DUS[i];q.t+=dt;if(q.t<0)continue;q.x+=q.vx*dt;q.y+=q.vy*dt;const f=Math.exp(-dt*3.6);q.vx*=f;q.vy*=f;if(q.t>q.T)DUS.splice(i,1)}},
  dusDraw=()=>{const path=(k,dx,dy)=>{const p=new Path2D();for(const q of DUS){if(q.t<0)continue;const a=q.t/q.T,s=q.r*(.55+.75*eo(Math.min(1,a*2.2)))*Math.min(1,(1-a)*2.1);if(s<.008)continue;for(const[x,y,r]of q.L){const R=r*s*k,X=q.x+x*s*q.f+dx*s,Y=q.y+y*s*.8-s*.5+dy*s;if(R>.004){p.moveTo(X+R,Y);p.arc(X,Y,R,0,TAU)}}}return p};fl(path(1,0,0),'#c4a578');fl(path(.86,-.05,-.13),'#dfc698');fl(path(.56,-.13,-.3),'#f3e2bc')};
// his turnips. Whoever lives down there helps himself while he looks the other way: a quiver, two tugs, gone
const CROP=[],plant=()=>{CROP.length=0;[[-1.94,1.15,.8,1],[-1.2,1.13,1,0],[-.63,1.17,.72,3],[.46,1.14,.86,4],[1.05,1.16,.68,2]].concat(V.nm==='w'?[[-7.6,1.15,.9,2],[-6.75,1.14,.74,0],[-5.0,1.17,.84,1],[-4.1,1.14,.98,3],[-2.78,1.16,.7,0],[1.86,1.13,.96,1],[3.3,1.14,.76,0],[4.05,1.13,.94,4],[5.75,1.16,.8,3],[7.3,1.14,.95,2]]:[]).forEach(([x,y,s,k],i)=>CROP.push({x,y,s,k,i,t:0,on:0,dx:0,dy:0,vy:0,gone:0,fall:0}))},
  steal=n=>{const q=CROP[[4,3,2][n]];if(q&&!q.on&&!q.gone&&!q.fall)q.on=1},
  cropStep=dt=>{for(const q of CROP){if(q.fall){q.w-=dt;if(q.w<0){q.vy+=9*dt;q.dy+=q.vy*dt;q.dx+=q.vx*dt;q.a+=q.va*dt}continue}if(!q.on||q.gone)continue;q.t+=dt;const t=q.t,b=t-dt;if(t<.5){q.dx=.011*Math.sin(t*62)*Math.min(1,t*6);if(b<=0)sfx('crp',.28,1.3)}else if(t<.8){q.dx=0;q.dy=.1*ease(clamp((t-.5)/.07,0,1))-.045*ease(clamp((t-.6)/.18,0,1));if(b<.5)crumbs(q.x,q.y+.02,2,.22)}else{q.dy=.055+((t-.8)/.2)**2*.95;if(b<.8){sfx('pop',.28,.72);crumbs(q.x,q.y+.04,4,.3)}if(t>1){q.gone=1;q.on=0}}}};
const bitStep=dt=>{for(let i=BITS.length-1;i>=0;i--){const b=BITS[i];b.t+=dt;if(b.t>b.T){BITS.splice(i,1);continue}if(b.on)continue;
    if(b.k==='f'){b.vy=Math.min(b.vy+b.g*dt,.78);b.x+=(b.vx+.5*Math.sin(b.t*3.4+b.ph))*dt;b.vx*=1-dt*.9;b.a+=(b.va+1.4*Math.cos(b.t*3.4+b.ph))*dt}else{b.vy+=b.g*dt;b.x+=b.vx*dt;b.a+=b.va*dt}b.y+=b.vy*dt;
    if(b.y>b.fl&&b.vy>0){b.y=b.fl;if(b.k==='f'||b.vy<1.4){b.on=1;b.T=Math.max(b.T,b.t+.7)}else{b.vy*=-.32;b.vx*=.55;b.va*=.5}}}
  if(MAL&&MAL.fly){MAL.vy+=13*dt;MAL.x+=MAL.vx*dt;MAL.y+=MAL.vy*dt;MAL.a+=MAL.va*dt;if(MAL.y>RY&&MAL.vy>0){// it comes down on its head and stays there, the handle up
    MAL.fly=0;MAL.y=RY;MAL.set=0;sfx('stomp',.5,1.1);sfx('knk',.4,.7,.02);dustAt(MAL.x,5,.8);shake(.02)}}else if(MAL&&MAL.set!==undefined)MAL.set=Math.min(1,MAL.set+dt*5);
  for(const A of[CHK,LMP])for(const c of A){c.t+=dt;if(c.t<0)continue;c.vy+=(A===LMP?15:9)*dt;c.y+=c.vy*dt;c.x+=c.vx*dt;c.a+=c.va*dt}};
/* the hen. She takes it personally */
const hHop=v=>{if(!HN.fl)HN.vz=Math.max(HN.vz,v)},henAt=()=>{if(HN.fl){const f=HN.fl,k=clamp(f.t/f.T,0,1),y1=f.top?.09-PO.h:f.y1;return[lerp(f.x0,f.x1,k),lerp(f.y0,y1,k)-4*f.h*k*(1-k)]}return HN.on?[HN.px,.09-PO.h*Math.cos(PO.lean)-HN.z]:[HN.x,.27-HN.z]},
  henFly=(x,y,h,T,top)=>{const[a,b]=henAt();HN.fl={x0:a,y0:b,x1:x,y1:y,h,T,t:0,top};HN.on=0;HN.z=HN.vz=0;if(Math.abs(x-a)>.2)HN.f=x>a?1:-1;sfx('flp',.6);feathers(a,b-.3,h>.8?2:1)},henUp=T=>henFly(0,0,.55,T||.42,1);
const henStep=dt=>{const h=HN,s=S.T;if(h.fl){h.fl.t+=dt;h.wg=.55+.45*Math.sin(s*44);h.lg='air';h.eye=1;h.tl=lerp(h.tl,-.2,.2);h.N=[.03,-.03,.05];if(h.fl.t>=h.fl.T){const f=h.fl;h.fl=null;if(f.top){h.on=1;h.f=-1;h.px=0}else{h.x=f.x1;h.f=-1}h.sq=1;h.bk=0;sfx('hen',.5)}}
  else{if(h.on)h.px+=(PO.h*Math.sin(PO.lean)-h.px)*Math.min(1,dt*(h.z>.04?5:45));if(h.z>0||h.vz>0){h.vz=Math.max(-2.6,h.vz-15*dt);h.z=Math.max(0,h.z+h.vz*dt);if(h.z===0&&h.vz<0)h.vz=0}const up=h.z>.03;h.wg=up?.4+.4*Math.sin(s*46):h.wg*Math.exp(-dt*16);h.lg=up?'air':h.on?'sit':'stand';h.eye=up?1:h.eye*Math.exp(-dt*3);h.tl+=(h.TL-h.tl)*Math.min(1,dt*9);
    // left alone she pecks: down, up, a look, and again
    if(h.still>0)h.still-=dt;else if(!h.on&&S.st==='drive'&&!BL&&!CH){h.nx-=dt;if(h.nx<0){if(h.pk<0)h.pk=0;h.pk+=dt;const c=h.pk%.34;h.N=c<.17?[.1,.37,.55]:[.1,.2,.35];if(h.pk>.66+.34*((s*7|0)%2)){h.pk=-1;h.nx=rand(1.4,3.2);h.N=[0,0,0]}}else h.N=[0,0,Math.sin(s*.9)>.75?.18:0]}else if(!h.on){h.pk=-1;h.N=PO.h>1.2?[-.02,-.05,-.35]:[-.02,0,-.12]}
    if(h.on)h.N=ME.y<-.2||S.st==='tower'?[-.08,.05,.35]:[0,0,.1]}
  for(let i=0;i<3;i++)h.nk[i]+=(h.N[i]-h.nk[i])*Math.min(1,dt*(h.pk>=0?26:13))};
/* what one hears. The sounds are recordings (music-src/sfx/v3.py), volumes in SV as in the game; birds and crickets go round */
Object.assign(SV,{pst:.42,pstB:1,pop:.5,crp:.2,fal:.62,kn:.62,ku:.36,crk:.4,slid:.5,brk:.7,hen:.24,henS:.4,flp:.3});
const sfx=(k,v,r,dl)=>{if(window.__log)window.__log.push([+(S.T).toFixed(3),k]);if(S.film<.9||k==='brk')snd(k,v===undefined?1:v,r||1,undefined,dl||0)};
const AMB={brd:{v:.09,e:20.2},eve:{v:.07,e:16.2}},amb=()=>{if(!ac||!SB||!SBUS||ac.state!=='running')return;const day=S.st!=='sit'&&S.st!=='knock'&&S.st!=='gone'&&!(S.st==='great'&&S.t>.6),W={brd:day&&S.film<.8?1:0,eve:S.st==='knock'||S.st==='sit'&&S.t>2?1:0};
  for(const k in AMB){const a=AMB[k];if(!a.n){if(!SB[k]||!W[k])continue;const s=ac.createBufferSource(),G=ac.createGain();s.buffer=SB[k][0].b;s.loop=true;s.loopStart=.2;s.loopEnd=a.e;G.gain.value=0;s.connect(G).connect(SBUS);s.start(0,.2);a.n=G;a.w=-1}
    if(a.w!==W[k]){a.w=W[k];const t=ac.currentTime;a.n.gain.cancelScheduledValues(t);a.n.gain.setTargetAtTime(W[k]*a.v,t,W[k]?1.1:k==='brd'&&S.st==='great'?.05:.4)}}};
