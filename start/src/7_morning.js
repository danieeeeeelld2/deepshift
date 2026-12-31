/* ---- the morning after (docs/ON_PAPER.md, C9 and C10) ---- The same garden as in the very first moment of the game, the same post, the same three blows. All of it is drawn by the garden's own painters (5_draw.js); what is new stands here.
MRN.p says which part it is, MRN.t how long it has been going on:
d it is dark: the crate goes up the ladder, the lift winds, he snores · z he sits in the crate beside his fence and sleeps, the post in his arms; the hen pecks at something in its wood, three knocks · w he starts up, sees that it was only the hen, and what it is he has in his arms: his post! (pl he looks at it, pw his eyes grow, pg he hugs it); he climbs out and sets it into the gap ·
then the player strikes as he did on the first day (S.st 'drive' and 'in', 3_scene.js) ·
n he nods, turns away, and spins round out of old habit: it stays where it is, and he has to laugh at himself · a he goes up to it · k he knocks on it as at a neighbour's door (a press; or he does it by himself), says thank you and listens: only a snore comes up · c one long cut through all the marks · h the hen on the post, asleep · x dark, and out into the street ---- */
const MRN={on:0,p:'',t:0,T:0,cx:undefined},
  // where the crate stands, where he comes to stand with the post, where he knocks, where he cuts
  MCX=-2.02,MSX=-.6,MNX=-.87,MCUT=-1.42,
  // where his mallet waits behind him (its handle stands clear of his head), and his arms with his hand on it
  MOF=.3,GR2=(()=>{const P=GRD.slice();P[0]-=MOF-.12;return P})(),
  MRQ={dk:4.1, p1:1.35,p2:1.62,p3:1.89,wk:2.0, hu:0,lh:.52,ok:.98,pl:1.33,pw:1.5,pg:1.98,up:2.35,j0:2.67,j1:3.1,g0:3.25,g1:3.9,li:4.0,ra:4.27,dn:4.35,sh:4.67,b0:5.15,b1:5.9,
    ns:1.12,nb:1.5,ne:3.05, kn:[.14,.38,.62],sy:.74,ls:2.0,sn:3.0,ha:3.9,ke:5.1, kf:.34,kl:.72,kr:1.8,kh:2.2,ku:2.5,kc:2.58,kd:3.55,kp:4.2,hf:4.15,ce:4.85, y0:1.0,y1:1.75,tu:1.95,tk:2.4,en:4.9},
  mrI=(a,b)=>ozE(MRN.t,a,b),mrU=(a,b)=>ozU(MRN.t,a,b),mrGo=p=>{MRN.p=p;MRN.t=0;MRN.q=0},
  // the opening's own sounds (the post, the birds): the kitchen has done without them
  mrSnd=()=>{if(MRN.sq||!SB||SB.pst)return;MRN.sq=1;const s=document.createElement('script');s.async=true;s.src='../start/sfx.js?v=6';s.onload=()=>{const D=window.SFXD;window.SFXD=null;if(!D)return;const q=[];for(const k in D)if(!SB[k])D[k].forEach(b=>q.push([k,b]));const OC=window.OfflineAudioContext||window.webkitOfflineAudioContext;let dc;try{dc=OC?new OC(1,64,44100):ac}catch(e){dc=ac}if(!dc)return;const B=SB;
      const nx=()=>{const j=q.shift();if(!j)return;const bin=atob(j[1]),a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);try{const p=dc.decodeAudioData(a.buffer,b=>{const c=b.getChannelData(0);let i=0;while(i<c.length&&Math.abs(c[i])<.012)i++;(B[j[0]]=B[j[0]]||[]).push({b,o:Math.max(0,i-60)/b.sampleRate});setTimeout(nx,30)},nx);if(p&&p.catch)p.catch(()=>{})}catch(e){nx()}};nx();nx()};s.onerror=()=>{MRN.sq=0};document.head.appendChild(s)},
  // out of the kitchen: what only the cave needed is given back to the phone, and the garden is fetched as it was on the first morning
  mrBoot=()=>{KK.on=0;for(const k in KEEP){KEEP[k].width=KEEP[k].height=1;delete KEEP[k]}for(const k in PICT)if(!PH(0).includes(k))letGo(k);if(GH.c)GH.c.width=1;for(const k of['edge','vs','fkeep'])if(GA[k]){GA[k].width=1;GA[k]=null}$('hzb').style.display='none';galPads(0);
    reset();Object.assign(MRN,{on:1,T:0,cx:-.3,cut:0,st:1,sg:0,wg:0,tr:0,nk:0});mrGo('d');Object.assign(S,{st:'home',film:1,day:0,dA:0,dB:0,dq:1,way:'home',used:{creep:1,stool:1,pickets:1,answer:1}});S.cx=MRN.cx;
    Object.assign(PO,{h:0,to:0,v:0,lean:0,lv:0});Object.assign(ME,{x:MCX,y:-.2,face:1,tool:0,ko:1,dang:.55,st:'blink'});MAL={x:MX-MOF*SZ,y:RY,a:RA};Object.assign(HN,{x:-.7,f:-1,ff:-1,on:0});
    // his bed: nobody has pulled a turnip into the ground this night
    size();want();mrSnd()},
  mrOn=x=>MRN.t>=x&&MRN.t-S.d<x,
  mrTap=()=>{const p=MRN.p;if(p==='k'&&!MRN.nk)MRN.q=1;else if(p==='a')MRN.q=1;else MRN.fs=.7},
  // white steam: it comes up between the stones, more of it when he breathes out down there
  MSM=[],mrPuff=(n,b)=>{MRN.pf=(MRN.pf||0)+n;while(MRN.pf>=1){MRN.pf--;MSM.push({x:b?rand(-.32,-.04):rand(-.3,.3),y:rand(.02,.1),vx:b?rand(-.1,-.02):rand(-.05,.05),vy:-rand(.3,.45)*(b?1.9:1),r:rand(.055,.09)*(b?1.15:1),L:LOB[(Math.random()*3)|0],f:Math.random()<.5?-1:1,t:0,T:rand(1.7,2.5)*(b?.75:1),b})}},
/* ---- the clock ---- */
  mrStep=dt=>{const Q=MRQ,at=mrOn;MRN.T+=dt;/* (who presses while there is nothing to press makes it go a little faster) */if(MRN.fs>0){MRN.fs-=dt;dt*=1.7;S.d=dt}MRN.t+=dt;if(MRN.say&&(MRN.say.t+=dt)>MRN.say.T)MRN.say=null;const t=MRN.t,p=MRN.p;ME.rdy=0;mrPuff(p==='d'?0:dt*1.7,0);for(let i=MSM.length-1;i>=0;i--){const q=MSM[i];q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx+=dt*.05;q.vy*=Math.exp(-dt*.5);if(q.t>q.T)MSM.splice(i,1)}
    if(MRN.st&&p!=='d')MRN.sg+=dt;to(MRN,'cxk',0,1);HN.still=1;
    if(p==='d'){S.film=1;
      for(const q of[.05,.65,1.25])if(at(q)){snd('creak',.34,.8);snd('ladr',.12,.8,undefined,.2)}if(at(1.7))snd('dsack',.3,.85);if(at(1.85)||at(2.15))snd('bell',.35);if(at(2.45))snd('lift',.5);for(const q of[.45,2.8])if(at(q))snd('kinS',.13,1.9);if(at(3.85))snd('gate',.35);if(at(3.95))snd('dsack',.25,.9);
      if(t>Q.dk&&has(0))mrGo('z');return}
    if(p==='z'){MRN.cx=-.3;ME.x=MCX;ME.ko=1;ME.dang=.55;ME.st='blink';if(at(.2))snd('kinS',.13,1.9);
      // she comes by, looks at the thing in his arms, and there is something in the wood
      {const k=mrI(.1,.8);HN.x=lerp(-.7,-1.24,k);HN.f=-1;if(k>0&&k<1){HN.N=[.05,.0,.12*Math.sin(t*22)];if(HN.z<=0)HN.vz=.55}else if(t<1.2)HN.N=[-.05,-.1,-.45];}
      for(const q of[Q.p1,Q.p2,Q.p3]){if(t>q-.13&&t<q-.02)HN.N=[-.1,-.02,-.35];else if(t>=q-.02&&t<q+.06)HN.N=[.17,.02,.2];if(at(q)){HN.nk=[.15,.02,.18];snd('tock',.5,1.05);MRN.pk=.02;BITS.push({k:'h',i:0,x:MCX+.56,y:-.5,vx:rand(.3,.7),vy:-rand(.5,.9),r:1,a:rand(0,6),va:rand(-9,9),g:7,fl:.26,t:0,T:.7})}}
      if(t>Q.wk)mrGo('w');return}
    if(p==='w'){
      if(at(.001)){ME.sq=-.05;ME.cy=-.04;ME.cv=-2.3;snd('eff',.7,1.15)}
      ME.st=t<Q.lh?'wide':t<Q.ok+.35?(t<Q.ok?'open':'happy'):t<Q.pw?'open':t<Q.pg?'wide':t<Q.up+.12?'happy':t<Q.li?'open':t<Q.dn+.1?'squint':t<Q.sh+.35?'open':'happy';ME.lk=t<.24?[.5,-.9]:t<Q.lh?[.3,1]:t<Q.ok+.35?[1,.55]:t<Q.up?[.75,-.75]:t<Q.b0?[.9,.2]:null;ME.hd=lerp(ME.hd,t<.24?-.26:t<Q.lh?.2:t<Q.ok?.12:t<Q.ok+.35?.05+.05*Math.sin((t-Q.ok)*18):t<Q.pg?-.27:t<Q.up?.03+.05*Math.sin((t-Q.pg)*18):0,Math.min(1,dt*(t>Q.ok+.35&&t<Q.pg?11:18)));if(at(Q.pg)){MRN.pk=.024;snd('eff',.35,1.3)}
      if(t<Q.up){HN.f=-1;HN.N=t<.3?[-.05,-.1,-.4]:t<Q.ok?[-.02,-.02,.15]:[.04,.04,.2];if(at(.02))hHop(1.5);if(at(Q.ok-.1)){HN.bk=.7;snd('cluck',.4,1.1)}}else if(at(Q.up+.05))henFly(HX_,.27,.55,.6);
      // up, out over the edge of the crate, the post in both arms
      ME.ko=1-mrI(Q.up,Q.j0-.04);ME.dang=.55*(1-mrU(Q.up,Q.up+.16));const j=mrU(Q.j0,Q.j1);if(j>0&&j<1){ME.x=lerp(MCX,-1.22,j);ME.y=-(.5*(1-j)+4*.24*j*(1-j));ME.lg=lerp(-.6,.9,j)}else if(j>=1&&t<Q.g0){ME.x=-1.22;ME.y=0}else if(j<=0){ME.x=MCX;ME.y=-lerp(.2,.5,mrI(Q.up+.05,Q.j0))}
      if(at(Q.up)){snd('eff',.6,.95);snd('creak',.35,1)}if(at(Q.j0))snd('swL',.3,.9);if(at(Q.j1)){ME.sq=.14;ME.vy=0;ME.y=0;snd('land',.7,.85);dustAt(-1.22,5,.9);shake(.012);HN.sq=1}
      if(t>=Q.j1&&t<Q.b0){const g_=mrU(Q.g0,Q.g1);ME.x=lerp(-1.22,MSX,ease(g_));ME.mw=g_>0&&g_<1?Math.min(1,g_*6,(1-g_)*6):0;ME.fr+=dt*9*ME.mw}MRN.cx=t>Q.up?lerp(-.3,0,mrI(Q.up,Q.g1)):-.3;
      // he lifts it and rams it down between the stones
      if(at(Q.li))snd('eff',.6,.9);if(at(Q.dn)){MRN.st=0;PO.h=GR[0]+.05;PO.to=GR[0];PO.v=-3;PO.lean=.05;PO.lv=.8;S.hs=.045;shake(.035);sfx('pst',.8,.8);sfx('stomp',.4,.9);crumbs(0,.1,9,1.2);dustAt(0,6,1.1);pebHop(1);hHop(1.3);ME.sq=.09}
      // does it sit fast? It does
      if(at(Q.sh)||at(Q.sh+.17)){PO.lv+=at(Q.sh)?1.1:-1.1;snd('creak',.25,1.2)}
      // back to where he stood on the first day, and there is his mallet
      const b=mrU(Q.b0,Q.b1);if(b>0){ME.x=lerp(MSX,MX,ease(b));ME.mw=b<1?Math.min(1,b*6,(1-b)*6):0;ME.fr-=dt*8*ME.mw}
      // on the last steps his hand goes back for the handle; then the head comes off the ground heavily, and only after that quickly
      ME.rg=mrI(Q.b1-.24,Q.b1);const u=(t-Q.b1)/.16;
      if(b>=1){if(!ME.tool){ME.tool=1;MAL=null;ME.ko=ME.dang=0;ME.mw=0;ME.x=MX;ME.st='open';ME.lk=null;snd('knk',.3,.8)}ME.rg=0;ME.bt=.34;ME.P=mixP(GR2,CARRY,.35*clamp(u,0,1)**2);if(u>=1){MRN.cx=0;S.lv=LEV;S.idle=0;go('drive');MRN.p='-'}}return}
    if(p==='n'){// he turns to nicer things, as he did then
      if(at(.001)){ME.st='open';turn(-1,.26)}ME.x=lerp(ME.x,MX+.02,Math.min(1,dt*5));ME.st=t<.25?'open':t<Q.ns-.12?'happy':t<Q.nb?'open':t<Q.nb+.72?'wide':t<Q.nb+.82?'blink':'happy';ME.lk=t<Q.ns-.12?[.45,-1]:t<Q.nb?[-1.4,.1]:[.8,.55];to(ME,'hd',t<Q.ns-.12?-.3:t<Q.nb?-.04:t<Q.nb+.72?-.08:t<Q.ne-.2?.02+.07*Math.sin((t-Q.nb-.72)*16):.02,t>Q.nb+.72?20:9);if(t>Q.nb+.75)ME.lau=lerp(ME.lau,.5,Math.min(1,dt*6));
      if(t>.3&&t<Q.ns-.15)ME.lau=lerp(ME.lau,.5,Math.min(1,dt*6));
      if(at(Q.nb))turn(1,.16);if(at(Q.nb+.17)){start_(2.7);snd('eff',.7,1.2);hHop(1.1)}if(t>Q.nb+.3)ME.ln=.13*mrI(Q.nb+.3,Q.nb+.55)*(1-mrI(Q.nb+.75,Q.nb+1.05));HN.N=t<Q.nb?[0,0,0]:t<Q.nb+.8?[-.05,-.1,-.4]:[-.02,-.02,.1];HN.f=-1;fall(dt);
      if(t>Q.ne)mrGo('a');return}
    if(p==='a'){const k=mrU(0,.62);ME.x=lerp(MX+.02,MNX,ease(k));ME.mw=k<1?Math.min(1,k*6,(1-k)*6):0;ME.fr+=dt*9*ME.mw;ME.st=t<.3?'happy':'open';ME.lk=[.9,.4];ME.ln=.1*ease(k);to(ME,'hd',.06,9);if(k>=1){const q=MRN.q;mrGo('k');MRN.q=q;MRN.nk=0;MRN.wt=0}return}
    if(p==='k'){ME.x=MNX;ME.mw=0;
      // he waits for the player; and who waits too long sees him do it by himself
      if(!MRN.nk){MRN.t=0;MRN.wt+=dt;ME.st=MRN.wt%2.3>2.2?'blink':'open';ME.lk=[.9,.4];ME.ln=.1;if(MRN.q||MRN.wt>1.7){MRN.nk=1;MRN.q=0}return}
      for(const q of Q.kn)if(at(q)){snd('tock',.55,.85);PO.lv+=.5;sfx('ku',.25,1.3);hHop(.6)}
      if(at(Q.sy)){MRN.say={s:'Thanks for my fence post!',t:0,T:1.8};snd('eff',.35,1.25)}
      const l=mrI(Q.ls-.2,Q.ls+.1)*(1-mrI(Q.ha-.35,Q.ha));ME.ln=.1+.2*l;to(ME,'hd',t<Q.ls-.2?.06:t<Q.sn+.2?.16:t<Q.ha?-.12:.0,11);ME.st=t<Q.sy?'open':t<Q.ls-.2?'happy':t<Q.sn+.12?(t%.9<.06?'blink':'squint'):t<Q.ha-.1?'wide':'happy';ME.lk=t<Q.ls?[.9,.3]:t<Q.sn+.12?[.6,1]:[.4,1];HN.N=t<Q.ls?[-.05,-.08,-.3]:t<Q.sn?[.02,.02,.45]:[-.04,-.1,-.4];HN.f=-1;
      // one long, deep breath from down there, and a puff of steam between the stones
      if(at(Q.sn)){snd('kinS',.6,.6);pebHop(.8)}
      if(t>Q.sn&&t<Q.ha+.4){MRN.tr=Math.sin(Math.PI*mrU(Q.sn,Q.ha+.4));mrPuff(dt*5*MRN.tr,1);if(MRN.tr>.3)shake(.004)}else MRN.tr=0;
      if(t>Q.ha){const n=t-Q.ha;ME.hd=.2*Math.max(0,Math.sin(n*8.5))*(n<.75?1:0)}
      if(t>Q.ke-.4){mrGo('c')}return}
    // the picture leans in on the picket with the marks, and back again when the account is settled
    {const z=V.nm==='t'?1.5:1.4;to(S,'zm',p==='c'&&t>.2&&t<Q.kp-.15?z:1,p==='c'&&t<1?4.5:3.2);if(p==='c'||p==='h')MRN.cx=lerp(0,-.65*z-.2-V.cx,(S.zm-1)/(z-1))}
    if(p==='c'){const b=mrI(0,Q.kf);ME.x=lerp(MNX,MCUT,b);ME.mw=b>0&&b<1?.8:0;ME.fr-=dt*8*ME.mw;
      // the post stands, so the mallet has done its work: he puts it down behind him, on its head, as he did on the first day
      if(at(Q.kf))MRN.p0=ME.P.slice();if(t>=Q.kf&&t<Q.kf+.3&&ME.tool){ME.bt=.1;ME.P=mixP(MRN.p0||CARRY,GR2,ease(mrU(Q.kf,Q.kf+.28)))}else if(t>=Q.kf+.3&&ME.tool){MAL={x:ME.x-MOF*SZ,y:RY,a:RA};ME.tool=0;ME.bt=0;snd('knk',.35,.75);snd('land',.3,.8);dustAt(MAL.x,3,.5)}ME.rg=ME.tool?0:1-mrI(Q.kf+.34,Q.kf+.62);
      /* all those turnips! He goes down the row with his eyes, and smiles into his beard */const sm=t>Q.kl+.62&&t<Q.kr+.05;ME.st=t<Q.kd+.1?(sm?'happy':'open'):'happy';ME.lk=t<Q.kr?[.9,lerp(-.1,.6,mrU(Q.kl,Q.kl+.6))]:t<Q.kh?[.9,-.2]:[.9,lerp(.1,.7,mrU(Q.kc,Q.kd))];to(ME,'hd',t<Q.kl+.6?.02+.1*mrU(Q.kl,Q.kl+.6):sm?.08+.05*Math.sin((t-Q.kl-.62)*15):t<Q.kh?-.05:.02+.1*mrU(Q.kc,Q.kd)*(t<Q.kd+.2?1:0),11);ME.ln=.06*mrI(Q.kh,Q.ku)*(1-mrI(Q.kd+.2,Q.kp));
      MRN.cut=mrU(Q.kc,Q.kd);if(at(Q.kr-.12))snd('slip',.25,1.4);for(let i=0;i<5;i++)if(at(Q.kc+.02+.18*i)){sfx('crp',.5,1.45+.06*i);BITS.push({k:'h',i:i%3,x:-.5,y:lerp(-.6,-.2,i/4),vx:rand(.15,.7),vy:-rand(.2,.8),r:1,a:rand(0,6),va:rand(-9,9),g:7,fl:rand(.14,.24),t:0,T:2.2})}if(at(Q.kd))snd('tic',.3,.9);
      if(at(Q.hf)){PO.lean=.02;henUp(.5);OPQ.mu='town'}HN.N=t<Q.kc?[-.02,-.05,-.3]:HN.N;
      if(t>Q.ce)mrGo('h');return}
    if(p==='h'){ME.st=t<Q.y0+.2?'happy':t%2.7<.08?'blink':'happy';ME.lk=[.7,.1];to(ME,'hd',.03*Math.sin(t*1.6),5);HN.still=1;
      // the steam goes past her beak: she yawns, turns round once, and that was that
      const y=mrI(Q.y0,Q.y0+.25)*(1-mrI(Q.y1-.22,Q.y1));if(y>.02){HN.bk=1.5*y;HN.N=[-.03,-.09,-.55*y]}else if(t<Q.y0)HN.N=[.05,.02,.12];if(at(Q.y0-1.45))snd('kinS',.32,.6);if(t>Q.y0-1.4&&t<Q.y0-.8){MRN.ph=(MRN.ph||0)+dt*17;while(MRN.ph>=1){MRN.ph--;MSM.push({x:rand(-.32,-.17),y:rand(.03,.09),vx:rand(-.1,-.02),vy:-rand(.88,1.18),r:rand(.045,.085),L:LOB[(Math.random()*3)|0],f:Math.random()<.5?-1:1,t:0,T:rand(1.7,2.2),b:1,h:1})}}if(at(Q.y0+.1))snd('ahh',.16,2.1);
      if(at(Q.tu)||at(Q.tu+.2)){HN.f=-HN.f;hHop(.7)}if(t>Q.tu+.3){HN.f=-1;HN.nap=mrI(Q.tk,Q.tk+.35);HN.N=[-.13*HN.nap,.15*HN.nap,.42*HN.nap];HN.eye=0}
      if(t>Q.en)mrGo('x');return}
    if(p==='x'){S.film=Math.min(1,S.film+dt/.9+dt/.7);if(S.film>=1&&!MRN.fin){MRN.fin=1;mrEnd()}}},
  mrEnd=()=>{MRN.on=0;giveBack();opDone();
    // the plates at the top come with the light, not before it
    for(const id of['hud','mv'])$(id).animate?.([{opacity:0},{opacity:0,offset:.3},{opacity:1}],{duration:900,easing:'ease-out'})},
/* ---- the picture ---- */
  // the crate as the kitchen had it, empty but for him
  mrCrate=()=>{g.save();g.translate(MCX,.05);g.scale(1.16,1.16);putOwn(inDay(MCX,-.2,()=>own('mcr',[-.5,-.62,.5,.15],()=>{g.translate(-GNX.cr,-.07);gnCrate([])})));putOwn(inDay(MCX,-.2,()=>own('mcp',[-.5,-.62,1.1,.2],()=>{const c='#c9a86c',w=.027;cord(SO([.285,-.42,.36,-.5,.44,-.36,.45,-.12,.53,.015,.7,.035,.84,.005]),w,c);for(const d of[-1,1]){const x=d*.285;cord(SO([x-.035,-.4,x,-.385,x+.035,-.4]),w,c)}tf(.84,.005,1,()=>{for(const d of[-1,-.3,.4,1])stk(SO([d*.009,-.01,d*.013,.03,d*.03,.075+.012*(d*7%1)]),.75,'#8a6a3c');stk(PL([-.016,-.012,.016,-.008]),1.1,OUT)},-1.5)})));g.restore()},
  mrSeat=()=>{const c=new Path2D(),X=MCX,Y=.05;c.rect(X-6,Y-8,14,16);c.moveTo(X-.34,Y+.2);c.lineTo(X+.34,Y+.2);c.lineTo(X+.385,Y-.51);c.lineTo(X-.385,Y-.51);c.closePath();return c},
  // the hollow where the shaft fell in: its far half with the stones, and the near rim, which lies over the foot of the post
  mrHolB=()=>putOwn(inDay(0,.1,()=>own('mhb',[-.75,-.32,.75,.36],()=>{const E=ELL(0,.13,.46,.125);cel(E,'#4a2f20',{sd:0});g.save();g.clip(E);fl(ELL(.02,.17,.4,.09),'#2f1d13');g.restore();ink(E);
    g.save();{const c=new Path2D();c.rect(-1,-1,2,1.13);c.ellipse(0,.13,.46,.125,0,0,TAU);g.clip(c)}
    const bd=(a,b,l,w,r,c,n)=>tf(a,b,1,()=>{const p=OPL([-w,.04,-w*.92,-l*.6,-w,-l,-w*.45,-l-.045,-w*.2,-l+.02,w*.2,-l-.07,w*.55,-l+.005,w,-l+.04,w*.94,-l*.4,w,.04]);p.closePath();p._bb=[-w,-l-.07,w,.04];cel(p,c,{sd:.025,lw:.95});g.save();g.clip(p);stk(SO([-w*.3,-l*.1,-w*.2,-l*.5,-w*.35,-l*.86]),.5,sh(c,.2));g.restore();fl(CIR(n,-l*.72,.016),'#4a3b34')},r);bd(-.33,.16,.3,.065,-.5,'#8a6e52',.012);bd(.36,.17,.22,.06,.62,'#97795a',-.01);
    const st=(a,b,k,c,P)=>tf(a,b,1,()=>cel(SP(P.map(v=>v*k)),c,{sd:.035*k,lw:.95}));st(-.25,.15,1.25,'#a8967f',[-.105,.03,-.09,-.045,-.02,-.075,.06,-.05,.085,.02,.05,.06,-.05,.062]);st(.24,.15,1.3,'#b9a88f',[-.09,.04,-.085,-.04,-.01,-.082,.085,-.05,.115,.015,.07,.062,-.03,.066]);g.restore()}))),
  mrHolF=()=>putOwn(inDay(0,.1,()=>own('mhf',[-.75,-.12,.75,.42],()=>{const st=(a,b,k,c,P)=>tf(a,b,1,()=>cel(SP(P.map(v=>v*k)),c,{sd:.035*k,lw:.95}));g.save();{const c=new Path2D();c.rect(-1,-1,2,1.13);c.ellipse(0,.13,.46,.125,0,0,TAU);g.clip(c)}st(-.12,.185,1.05,'#c4b399',[-.1,.045,-.085,-.05,-.025,-.095,.06,-.07,.1,-.01,.085,.05,0,.068]);st(.13,.19,.95,'#ab9a82',[-.105,.03,-.09,-.045,-.02,-.075,.06,-.05,.085,.02,.05,.06,-.05,.062]);g.restore();
    const p=new Path2D();p.moveTo(-.48,.15);p.quadraticCurveTo(-.36,.215,-.06,.232);p.quadraticCurveTo(.34,.235,.48,.15);p.quadraticCurveTo(.46,.3,.02,.31);p.quadraticCurveTo(-.45,.3,-.48,.15);p.closePath();fl(p,'#d8b27c');stk(SO([-.46,.155,-.33,.21,-.05,.235,.32,.218,.46,.155]),1,OUT);stk(SO([-.46,.115,-.55,.1,-.6,.13]),.7,'#4d3323');stk(SO([.45,.18,.54,.19,.6,.22]),.7,'#4d3323')}))),
  mrPst=(x,y,a)=>{g.save();g.translate(x,y);g.rotate(a);putOwn(inDay(0,-1,()=>own('mpo',[-.3,-2.6,.42,.2],()=>{post(0,0,1.95,0);stickB2()})));g.restore()},
  // where the post is while he has it: its foot and how it leans
  mrPo=()=>{const p=MRN.p,t=MRN.t,Q=MRQ;if(!MRN.st)return null;const A=[MCX+.36,.0,.1],pk=(MRN.pk||0);if(p==='d'||p==='z')return[A[0],A[1],A[2]+pk*Math.sin(MRN.T*60)];
    const u=mrI(Q.up,Q.j0),c=[ME.x+.56,.06+ME.y-.14-.32*(1-mrU(Q.j0,Q.j1))*u,.03];let P=[lerp(A[0],c[0],u),lerp(A[1],c[1],u),lerp(A[2],c[2],u)];if(t>Q.j1)P=[ME.x+.56,-.08+.03*Math.sin(ME.fr*2),.03];
    const li=mrI(Q.li,Q.ra-.04),d=mrU(Q.ra,Q.dn);if(t>Q.g1){const X=lerp(ME.x+.56,0,mrI(Q.g1,Q.li+.12));P=[X,lerp(-.08-.34*li,.08+.65,d*d),lerp(.03,0,li)]}return P},
  mrKnife=(x,y,a)=>tf(x,y,1.3,()=>{cel(OPL2([-.03,-.026,.1,-.028,.1,.026,-.03,.024]),'#7a4c30',{sd:.012,lw:.8});cel(OPL2([.1,-.022,.22,-.016,.275,.012,.1,.022]),'#c6ccd4',{sd:.012,lw:.8})},a),
  mrOx=o=>{const p=MRN.p,t=MRN.t,Q=MRQ,I=mrI;if(!MRN.on||p==='-')return o;o.lamp0=1;
    if(p==='d'||p==='z'||p==='w'){const br=.5+.5*Math.sin(MRN.T*2.1),as=p==='w'?0:1,N=[.41,-.185],F=[-.36,-.195],hug=[[.52,-.34],[.56,-.6]],b=I(Q.sh+.34,Q.b0+.1);let H=hug;
      if(p==='w'){const li=I(Q.li,Q.ra-.04)*(1-mrU(Q.ra,Q.dn));H=[[.5,-.34-.2*li],[.58,-.6-.2*li]];const d=mrU(Q.ra,Q.dn)*(1-b);H=kkTo_(H,[[.42,-.3],[.52,-.46]],d);/* (he presses it to himself) */{const q=I(Q.pg,Q.pg+.1)*(1-I(Q.up-.1,Q.up));if(q>0)H=kkTo_(H,[[.45,-.36],[.5,-.62]],q)}if(b>0)H=kkTo_(H,[F,N],b);if(ME.rg>0)H=[[lerp(H[0][0],GR2[0],ME.rg),lerp(H[0][1],GR2[1],ME.rg)],H[1]];/* (his head comes up, it isn't simply up) */{const u=1-I(0,.12);o.hd=(o.hd||0)*(1-u)+.24*u;o.cp=[0,.05*u,0]}o.lean=.04-.13*I(Q.pl,Q.pw+.05)*(1-I(Q.pg-.05,Q.pg+.12))-.12*li+.16*d*(1-I(Q.dn+.1,Q.sh))+(t>Q.sh&&t<Q.sh+.34?.035*Math.sin((t-Q.sh)*36):0);o.kn=.6*mrU(Q.ra,Q.dn)*(1-I(Q.dn+.1,Q.sh))}else{o.lean=.02+.02*br;o.hd=.24-.03*br;o.cp=[0,.05,0]}
      o.hands=H;if(MRN.st&&mrPo()){o.hug=true;o.hh=()=>{const k=K;g.save();g.setTransform(MRN.M);K=u;/* (what goes into the ground is not seen any more) */if(p==='w'&&t>Q.ra){g.beginPath();g.rect(-9,-9,18,9.15);g.clip()}mrPst(...mrPo());K=k;g.restore()}}if(o.ko>0&&as){o.sw=[.03*Math.sin(MRN.T*2.1),-.03*Math.sin(MRN.T*2.1)]}return o}
    // the knock: with the hand that is free, the mallet stays on his shoulder
    if(p==='k'&&MRN.nk){/* knuckles on the wood, as on a door; then the hand stays on the head of the post while he listens */let h=0;const r=I(0,.1)*(1-I(Q.ha+.5,Q.ha+.8)),e=I(Q.ls-.4,Q.ls);for(const q of Q.kn)h=Math.max(h,1-Math.min(1,Math.abs(t-q)/.1));const X=lerp(lerp(.5,.6,h),.62,e),Y=lerp(lerp(-.52,-.5,h),-.6,e);o.nh=[lerp(.41,X,r),lerp(-.185,Y,r),1]}
    // the knife from his belt, behind the beard (there it is taken in hand and put away again, unseen), up to the first mark, and down through all of them
    if(p==='c'){const a=I(Q.kr-.3,Q.kr-.06),s=I(Q.kr,Q.kr+.22),r=I(Q.kh,Q.ku),c=mrU(Q.kc,Q.kd),z=I(Q.kd+.25,Q.kp-.05);const T0=[(-.512-MCUT)/SZ-.265,-.61/SZ+.03],T1=[(-.442-MCUT)/SZ-.25,-.13/SZ-.1];let h=[lerp(.41,.08,a),lerp(-.185,-.4,a)];h=[lerp(h[0],.6,s),lerp(h[1],-.52,s)];h=[lerp(h[0],T0[0],r),lerp(h[1],T0[1],r)];h=[lerp(h[0],T1[0],c),lerp(h[1],T1[1],c)];h=[lerp(h[0],.08,z),lerp(h[1],-.4,z)];const e=I(Q.kp,Q.kp+.25);h=[lerp(h[0],.41,e),lerp(h[1],-.185,e)];if(ME.tool)o.nh=[h[0],h[1],1];else{/* his far hand comes back from the handle of the mallet */const F=[-.36,-.195],r_=ME.rg||0;o.hands=[[lerp(F[0],GR2[0],r_),lerp(F[1],GR2[1],r_)],[h[0],h[1]]]}if(t>Q.kr-.04&&t<Q.kp)o.hh=(x,y)=>mrKnife(x,y,lerp(lerp(lerp(-2,-1.0,s),-.12,r)+.5*c,-2,z))}
    // she has made him yawn as well; but he has slept enough
    if(p==='h'){const y=I(2.75,3.05)*(1-I(3.4,3.65));if(y>.01){o.mo=.9*y;o.hd=(o.hd||0)-.26*y;o.st='blink';o.cp=[0,-.03*y,0]}}
    return o},
  // the long cut: fresh wood, across the last bundles, on the picket beside the post, as one draws a line under a bill
  mrCut=()=>{const k=MRN.cut;if(!(k>0))return;const x0=-.512,y0=-.61,x1=-.442,y1=-.13,p=SO([x0,y0,lerp(x0,x1,.5*k)+.006,lerp(y0,y1,.5*k),lerp(x0,x1,k),lerp(y0,y1,k)]);g.save();g.lineCap='round';g.lineWidth=.042;g.strokeStyle='#5a3820';g.stroke(p);g.lineWidth=.022;g.strokeStyle='#fae8bd';g.translate(.004,0);g.stroke(p);g.restore()},
  mrSteam=h=>{for(const q of MSM){if(!q.h!==!h)continue;const a=q.t/q.T,s=q.r*(.55+.65*eo(Math.min(1,a*2)))*(1+.6*a),A=(q.b?.62:.5)*Math.min(1,q.t*5)*Math.min(1,(1-a)*1.7);if(A<.02)continue;
    [[1,0,0,'#e4ded0'],[.84,-.05,-.12,'#f3efe5'],[.55,-.13,-.28,'#fffdf7']].forEach(([k,dx,dy,c])=>{const p=new Path2D();for(const[x,y,r]of q.L){const n=r*s*k,X=q.x+x*s*q.f+dx*s,Y=q.y+y*s*.85-s*.5+dy*s;p.moveTo(X+n,Y);p.arc(X,Y,n,0,TAU)}g.save();g.globalAlpha=A;fl(p,c);g.restore()})}},
  mrTool=()=>{if(M.wpn&&M.wpn!=='pick')return;tf(MCX-.44,-.02,1,()=>{g.scale(SZ,SZ);g.rotate(-1.32);pickaxe(.62)})},
  mrActors=()=>{MRN.M=g.getTransform();MRN.pk=Math.max(0,(MRN.pk||0)-S.d*.12);const[hx,hy]=henAt(),hen_=()=>inDay(hx,hy-.35,henA),p=MRN.p,In=p==='d'||p==='z'||p==='w'&&MRN.t<MRQ.j0+.12;mrHolB();if(PO.h>.05)inDay(0,-PO.h*.5,()=>post(0,.13,PO.h+.05,PO.lean));mrHolF();mrSteam(1);if(HN.on||HN.fl&&HN.fl.top)hen_();
    inDay(MCX,-.4,mrTool);mrCrate();if(MAL)inDay(MAL.x,MAL.y,malA);const b=ME.bt>0&&ME.tool&&!ME.trn;if(b){inDay(ME.x,ME.y-.6,backM);MHK=2}g.save();if(In)g.clip(mrSeat());inDay(ME.x,ME.y-.6,man);g.restore();MHK=0;if(!(HN.on||HN.fl&&HN.fl.top))hen_()},
  // his breath from down there, so that one sees it as well: he sleeps
  mrZz=()=>{if(MRN.p!=='k'&&MRN.p!=='c'||!MRN.nk)return;const t=MRN.p==='k'?MRN.t:MRN.t+MRQ.ke-.4;for(let i=0;i<3;i++){const q=(t-MRQ.sn-.08-.42*i)/1.9;if(q<=0||q>=1)continue;g.save();g.globalAlpha=Math.min(1,q*7)*Math.min(1,(1-q)*3.5);tf(.27+.42*q+.05*Math.sin(q*7+i),-.12-1.45*q,lerp(.7,1.75,eo(q)),()=>txt('z',0,0,.4,'!#fff6df',{st:true,stw:OLW*1.5}),.12);g.restore()}},
  // what he says down to them (the bubble of the game, over his head)
  mrTalk=()=>{const q=MRN.say;if(!q)return;const m=g.getTransform(),X=ME.x+.06,Y=ME.y-1.32*SZ,x=(m.a*X+m.c*Y+m.e)/dpr,y=(m.b*X+m.d*Y+m.f)/dpr;g.save();g.setTransform(dpr,0,0,dpr,0,0);const w=OLW,k0=K;K=1;OLW=clamp(SW/390*2,1.4,2.4);g.globalAlpha=Math.min(1,q.t*12)*(1-ozE(q.t,q.T-.24,q.T));try{bubble(x,y,q.s,Math.min(230,SW*.5),{})}finally{OLW=w;K=k0;g.restore()}},
  // in the dark: that he sleeps is all one sees of it
  mrDark=()=>{if(MRN.p!=='d')return;const t=MRN.t,c=Math.min(SW,SH);g.save();g.setTransform(dpr,0,0,dpr,0,0);const k0=K;K=1;for(let i=0;i<5;i++){const a=t-.35-i*.72,q=a/1.9;if(q<=0||q>=1)continue;g.globalAlpha=Math.sin(Math.PI*q)*.85*(1-ozE(t,MRQ.dk-.35,MRQ.dk));txt('z',SW/2-c*.03+c*.13*q+6*Math.sin(a*3),SH*.5-c*.2*q,c*lerp(.07,.13,q),'#cbb590',{st:false})}for(const[a,x,y]of[[1.85,-.2,-.24],[2.15,.02,-.3]]){const q=(t-a)/1.0;if(q<=0||q>=1)continue;g.globalAlpha=Math.min(1,q*9)*Math.min(1,(1-q)*3);txt('ding!',SW/2+c*x,SH*.5+c*(y-.03*q),c*.075*lerp(.8,1,eo(Math.min(1,q*4))),'#cbb590',{st:false})}K=k0;g.restore()};
