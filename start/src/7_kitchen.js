/* ---- the giant's kitchen ---- He has dug all the way down, and the hole of floor 10 lets him into the same cave he looked into on the first day, right beside the kettle. The last of the soup has gone out through the roof: there is no smell left before the giant's nose, and he wakes.
What happens (docs/ON_PAPER.md, C4 to C8), part by part; KK.p says which one it is, KK.t how long it has been going on:
c he climbs down the old ladder; the cook gets back onto its rim, black with soot, and finds the kettle empty · w it has seen him, and the ladle on his belt: the player holds it out · g the hands meet, the pan goes onto its head, the ladle rings on bare iron ·
s the cook pulls the plug out of the spout, water runs in, and the giant's nose begins to search along the rim · b the crate with the turnips comes down the ladder · t the player throws them in, one with every press, and with each the giant's head sinks ·
y the longest yawn there ever was, and he sleeps
There is one round button and nothing one could do wrong. All of it is drawn by the opening itself (7_view.js, 7_wake.js ask KK.on and take the numbers from here); the game rests meanwhile and gets its things back in kkEnd ---- */
const KLX=16.05,KCX=14.5,KMX=15.62,KMT=15.3,// where the ladder stands, the crate comes to rest, and he does his work
  KKI=(a,b)=>wkIn(KK.t,a,b),KWD=[.05,.32,.68,1.15,1.8,2.7],kkTo=(k,v,r,dt)=>{KK[k]+=(v-KK[k])*(1-Math.exp(-dt*r))},
  // so many turnips there are to throw: just what lies in the crate (a fat one takes the room of three)
  KTN=()=>KK.cr.length,
  kkTu=k=>Math.max(0,GNP.findIndex(q=>q[1]===k)),
  kkNew=()=>Object.assign(KK,{on:0,wm:0,p:'load',t:0,T:0,bk:.4,st:.02,sc:0,wl:0,up:0,sx:0,sn:0,ey:0,gz:[.5,.6],dk:.92,li:0,yw:0,hs:1,gl:1.45,pl:.22,n:0,q:0,thr:null,fly:[],spl:[],dr:[],say:null,m:0,lm:0,sh:-9,dn:0,hd_:null,w:0,wd:undefined,wi:1,wk:0,cz:1,cy:0,lp:[],sp:0,su:undefined,bf:undefined,zt:0,s:0,fin:0,up_:0,pw:0,cr:M.crd?crtK(0).slice():[0,3,1,4]/* (the same that stood up there beside the hole) */,x:KLX,f:-1,h:0,wt:0,c:{x:0,y:0,on:0}}),
  // the cave as it was left on the first day: the wall comes down once more, unseen and unheard, so that every stone lies where that fall has put it
  kkBoot=()=>{kkNew();S.st='gal';S.film=1;S.day=4;galFit();want()},
  kkWarm=()=>{const h=snd,p=galPads;snd=()=>{};KK.wm=1;try{galNew();galGo(0);let n=0;while(!(GA.ph==='v'&&GA.vt>.5)&&n++<3000)galStep(1/60)}finally{snd=h;KK.wm=0}
    galPads(0);galOff();clearTimeout(GA.pdT);S.sh=S.sx=S.sy=0;const G=GA;GCH.length=FSA.length=MOT.length=GPI.length=BITS.length=DUS.length=GST.length=SMO.length=GUS.length=0;Object.assign(G,{vt:60,t:0,T:60,lkk:1,fl:1,bk:0,near:0,lad:null,ldb:null,ql:9,dz:0,set:0,hsh:0,bT:3,br:4,gw:0,look:null,hp:0,mb:0,bg:0});LF.ph='x';LF.k=0;/* (nothing of it lies where the ladder and the cook's scaffold stand) */HEAP.S.forEach((o,i)=>{if(o.c[0]>13.6)GH.st[i]=2});for(let i=FR.length-1;i>=0;i--)if(FR[i].x>12.9)FR.splice(i,1);GH.rc=null;insets();KK.on=1;S.film=1;/* (that run has used up the dark) */kkCam(9);kkGo('c')},
  kkGo=p=>{KK.p=p;KK.t=0;KK.wt=0;KK.q=0;KK.po=null},
/* ---- the picture: eye, nose, kettle and he, and the ladder on the right ---- */
  kkCam=dt=>{const G=GA,W=galW(),gf=W?SH<520?.84:.78:.665,vw=W?Math.max(11.6,SW/(SH*gf/5.4)):Math.max(7.72,SW/(SH*gf/7));/* he sleeps: now it is about those who eat, and the picture moves in on them; and a little more on the one who nods off */kkTo('cz',KK.p==='z'?(KK.zt>WZ.go?1:W?1.38:1.52):KK.p==='u'||KK.p==='e'&&KK.s>1.1?1.26:/* the two hands that meet: that is what one has come down for */KK.p==='g'||KK.p==='s'&&KK.t<.35?(W?1.5:1.72):KK.p==='w'&&KK.t>.4||KK.p==='s'&&KK.t<1.5?1.24:1,KK.p==='z'?1.1:KK.p==='g'?3.2:1.5,Math.min(dt,.1));const cz=Math.max(1,KK.cz);G.z=SW/u/Math.min(vw,18)*cz;G.cy=(SH/2-SH*gf)/u/G.z;const w=SW/u/G.z/2;kkTo('cy',KK.p==='z'&&!(KK.zt>WZ.go)?1:0,1.1,Math.min(dt,.1));KK.cs_=KK.cs_||0;KK.ch=KK.ch||0;kkTo('ch',KK.p==='g'||KK.p==='s'&&KK.t<.35?1:0,KK.p==='g'?3.2:1.8,Math.min(dt,.1));kkTo('cs_',KK.p==='b'&&KK.t>.7&&KK.t<3.2||KK.p==='z'&&KK.zt>WZ.go?1:0,2.2,Math.min(dt,.1));G.cx=Math.min(lerp(W?12.0:12.9+.3*(KK.cs_||0),lerp(13.55,14.0,KK.cy),clamp((cz-1)/.26,0,1))+(W?.35:1.0)*KK.ch,galR()+.6-w)},
/* ---- the clock ---- */
  kkOn=(t0,dt,x)=>t0<x&&t0+dt>=x,
  kkTr=()=>{KK.pb=[];for(let i=0;i<13;i++){const h=i%3===2;KK.pb.push({x:h?10+.5*(i%4)+rand(0,.3):lerp(14.75,16.85,(i*.41)%1),y:-rand(.4,8.4),vx:rand(-.12,.12),vy:rand(1.5,4),a:rand(0,6),w:rand(-6,6),r:rand(.028,.062),g:rand(0,.1),d:i<7?0:rand(.1,1.1)})}kkDu(10.4,.9,8,1.25);kkDu(15.9,.7,7,1)},
  kkPeb=dt=>{for(const l of KK.pb||[]){if(l.r_||(l.d-=dt)>0)continue;l.vy+=9.5*dt;l.x+=l.vx*dt;l.y+=l.vy*dt;l.a+=l.w*dt;if(l.y>GLY+l.g){l.y=GLY+l.g;if(l.vy>1.2){if(l.r>.045)kkS('tic',.08,.7);l.vy*=-.24;l.vx=rand(-.5,.5);l.w*=.5}else l.r_=1}}},
  kkLump=l=>cel(SP([[-.5,.1],[-.3,-.4],[.25,-.42],[.55,-.02],[.25,.38],[-.3,.34]].flatMap(([a,b])=>{const c=Math.cos(l.a),n=Math.sin(l.a);return[l.x+2*l.r*(a*c-b*n),l.y-l.r+2*l.r*(a*n+b*c)]})),'#4b4450',{sd:.03,lw:.85}),
  // sniff, sniff: written where it is heard, before his nose
  kkSnf=()=>{for(const q of KK.sf||[]){const k=ozE(q.t,0,.12),[x,y]=kkPt(13.62+kkSx(11)+[.0,.36,.02][q.n%3],-3.1+wkHd(11)-[0,.44,.88][q.n%3]-.1*q.t);g.save();g.setTransform(dpr,0,0,dpr,0,0);const k0=K;K=1;g.globalAlpha=1-ozE(q.t,.85,1.15);txt('sniff',x,y,clamp(u*GA.z*.3,13,30)*lerp(.6,1,k),ACO.say,{st:true,stw:clamp(SW/390*2.6,1.8,3)});K=k0;g.restore()}},
  kkS=(k,v,r,dl)=>{if(SB&&SB[k]||!SB)snd(k,v===undefined?1:v,r||1,undefined,dl||0);if(window.__log)window.__log.push([+KK.T.toFixed(2),k,!!(SB&&SB[k])])},
  kkStep=dt=>{if(KK.fs>0&&/[ez]/.test(KK.p)){KK.fs-=dt;dt*=1.7}const G=GA;if(KK.p==='load'){if(galOk()&&hBuild(99))kkWarm();return}
    const t0=KK.t,on=x=>kkOn(t0,dt,x),P=KK.p;KK.T+=dt;KK.t+=dt;const t=KK.t;G.T+=dt;G.t+=dt;G.d=dt;if(A){A.t+=dt;A.p.x=KK.x}S.film=Math.max(0,S.film-dt/.55);
    // the sleeper: sniffing instead of snoring. sn: how hard he sniffs just now
    KK.sn*=Math.exp(-dt*5);kkPeb(dt);if(KK.sf)KK.sf=KK.sf.filter(q=>(q.t+=dt)<1.15);const sniff=(v,r)=>{if(P==='c'||P==='w'||P==='s'&&KK.t<3)(KK.sf=KK.sf||[]).push({t:0,n:KK.fn=((KK.fn??-1)+1)%3});KK.sn=Math.max(KK.sn,v);kkS('snz',.42*v,r||.55);kkS('kinS',.12*v,1.15)};
    for(let i=KK.dr.length-1;i>=0;i--){const d=KK.dr[i];d.t+=dt;d.vy+=9.5*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;if(d.vy>0&&(d.y>KPY+.05&&Math.abs(d.x-KPX-KK.pl)<.9||d.y>GLY+.05))KK.dr.splice(i,1)}for(let i=KK.spl.length-1;i>=0;i--)if((KK.spl[i].t+=dt)>.9)KK.spl.splice(i,1);if(KK.say&&(KK.say.t+=dt)>KK.say.T)KK.say=null;
    if(P==='c'){for(const q of[.35,.8,2.3])if(on(q))sniff(q===.8?1:.8);if(t0<=0&&t>0)kkTr();if(on(.98))kkS('dpot',.1,1.7);if(on(1.72)){kkS('dpot',.16,1.5);kkSoot(9)}for(const q of[1.8,2.0])if(on(q))kkSoot(5);if(on(.12))kkS('ladr',.5);if(on(.2))kkS('roll',.3,.9);if(on(1.18))kkS('land',.35,1);if(on(KQ.cd)){kkS('land',.5,1);kkDu(KMX,.6,7,.9)}if(t>KQ.ce)kkGo('w')}
    else if(P==='w'){KK.wt+=dt;const s=t%1.9;if(s<dt&&t>1)sniff(.8);if(t%2.6<dt&&t>.5)kkS('ratD',.16,1.5);kkTo('up',.35*Math.min(1,t/6),1.5,dt);if(KK.q){KK.q=0;kkGo('g')}}
    else if(P==='g'){if(on(.05)){kkS('swL',.35,1.4);KK.say={s:"It's yours. I'm sorry!",t:0,T:1.75,w:1}}if(on(KQ.gb))kkS('knk',.4,1.4);if(on(KQ.gl))kkS('ratC',.2,1.3);if(on(KQ.gs-.16))kkS('swM',.35,1.2);if(on(KQ.gs)){kkS('dpot',.7,.62);kkS('anv',.28,.7);shake(.035);kkSoot(6,1)}if(t>KQ.ge)kkGo('s')}
    else if(P==='s'){if(on(KQ.sp)){kkS('tock',.5,1.1);kkS('splat',.25,1.3)}KK.w=t>KQ.sp?wkIn(t,KQ.sp,KQ.sp+.1)*(1-wkIn(t,3.0,3.5)):0;if(t>3.45&&KK.wd===undefined)KK.wd=0;KK.wl=.96*wkIn(t,KQ.sp+.2,3.2);for(const q of[1.3,1.9,2.5])if(on(q))kkS('bubble',.35,.8+.1*q);/* (the first of it hisses away on the hot iron) */if(on(KQ.sp+.22))kkS('sizz',.5,.85);if(t>KQ.sp+.2&&t<KQ.sp+.8)for(KK.hs_=(KK.hs_||0)+dt*22;KK.hs_>=1;KK.hs_--)GST.push({x:KSP[0]-rand(.3,.75),y:-1.5+VK,vx:rand(-.25,.12),vy:-rand(.7,1.15),t:0,T:rand(1,1.6),r:rand(.13,.21),h:6});{const z=t>KQ.sp+.22&&t<KQ.sp+.75;kkTo('st',z?.55:t>1.7?.3:.02,z?6:1.2,dt)}kkTo('bk',t>1.4?0:.3,2,dt);
      if(on(1.5)){sniff(1)}if(on(2.1)||on(2.5)||on(2.9)||on(3.95))sniff(.8,.6);if(on(KQ.ey+.06)){kkS('eff',.5,1.25);kkS('ratC',.3,1.35)}if(on(KQ.ey+.36)){kkS('land',.4,1);kkS('dpot',.3,1.5)}kkTo('up',t>1.9?2.2:t>1.5?.5:.35,t>1.9?1.7:3,dt);KK.sx=wkIn(t,1.8,2.2)*(.42*Math.sin((t-1.8)*3.1));kkTo('ey',t>KQ.ey?.24:0,8,dt);if(on(KQ.ey))kkS('thud',.35,.5);if(t>KQ.se)kkGo('b')}
    else if(P==='b')kkB(t0,t,on,sniff);else if(P==='t')kkT(dt,sniff);else if(P==='y')kkY(t,on,dt,sniff);else kkSup(t,on,dt,sniff);
    if(KK.wd!==undefined){const a=KK.wd;KK.wd+=dt;for(const q of KWD)if(a<q+.36&&KK.wd>=q+.36){KK.spl.push({x:.86*(KSP[0]-.12-KPX-KK.pl),t:.25});kkS('tic',.12,1.5)}}
    kkGz(dt);kkWay();kkFx(dt);kkBr(dt);kkCam(dt);kkBtn()},
  // what the eye looks at: nothing at first; then the kettle that smells of nothing, whoever calls, the crate, each turnip. And it is heavy with sleep: now and then the lid goes down over it, and after every turnip
  kkGz=dt=>{const p=KK.p,t=KK.t,T=KK.T;let q=[-.35,-.5],r=5;if(p==='s')q=t<3.5?[-.55,-.45]:t<3.85?[.15,-.65]:[.85,.3];else if(p==='b')q=t<.3?[.85,.3]:t<1.15?[1,.75]:t<KB.cf?[1,-.9]:[1,.8];else if(p==='t'){const h=KK.thr,f=KK.fly[0];q=f?[1,f.t<.25?-.2:.35]:h?[1,.8]:T%4.4<1.7?[1,.75]:T%4.4<3.1?[.75,.35]:[-.3,-.35]}else if(p==='y')q=[.6,.4];KK.gz=KK.gz.map((v,i)=>lerp(v,q[i],Math.min(1,dt*11)));
    if(KK.ey<.02)KK.wk=0;else KK.wk=(KK.wk||0)+dt;const b=(KK.wk-1.5)%3.3,c=p==='t'&&KK.m?KK.lm-.25:9,e_=p==='b'?t-KB.ce-.3:9,f=(u,d)=>u>0&&u<d?Math.sin(Math.PI*u/d)**.7:0;KK.wi=1-(p==='t'?lerp(.9,.5,(KK.m||0)/KTN()):.94)*Math.max(f(p==='b'&&t>2?9:b,.55),f(c,.6),f(e_,.42))},
  /* beside the ladder hangs the rope on which they have always let down to the cook whatever there was for the kettle. He calls (cl), it runs up (ru to rt), three noses come over the edge (no), and the crate comes down on it (cs to cf). He has stepped out of its way (w0 to w1); when it hangs before his knees he gives it a push (pu), it swings over to the kettle and comes down there with a bump (ce), and he goes after it */
  KB={cl:.12,ru:.4,rt:1.15,no:.95,w0:.95,w1:1.45,cs:1.4,cf:2.55,pu:2.72,ce:3.36,f0:2.95,f1:3.6,en:4.05},
  KRX=15.52,KSL=1.5,KHG=.4,// where the rope hangs, how high above the crate's floor its two short ends meet, how high the crate hangs when he takes hold of it
  kkB=(t0,t,on,sniff)=>{const Q=KB,c=KK.c;if(on(Q.cl)){KK.say={s:'Psst! Send down the turnips!',t:0,T:1.7,n:1};kkS('eff',.4,1.2)}
    if(on(Q.ru))kkS('swL',.3,.7);if(on(Q.ru+.25))kkS('swL',.2,.9);if(on(1.0))sniff(.7);if(on(Q.cs-.05))kkS('creak',.4,.9);for(let i=0;i<4;i++)if(on(Q.cs+.2+.28*i))kkS('creak',.16,1.15+.06*(i%2));
    if(t>Q.cs-.1){c.on=1;const k=clamp((t-Q.cs)/(Q.cf-Q.cs),0,1),s=clamp((t-Q.pu-.05)/(Q.ce-Q.pu-.05),0,1),q=t-Q.ce,w=1-ozE(t,Q.pu,Q.pu+.2),sw=Math.sin((t-Q.cs)*4.2)*k;
      /* (they pay it out hand over hand: quick, and slower toward the ground) */const e=eo(k)*.35+ease(k)*.65;c.h=q>=0?0:lerp(lerp(KLH+.25,KHG,e),0,Math.pow(s,2.2));c.x=q>=0?KCX:s>0?lerp(KRX-.08,KCX,1-Math.pow(1-s,1.5)):lerp(KLX-.18,KRX-.08,k)+.035*sw*w*KLS(c.h);
      c.a=q>=0?.1*Math.exp(-q*8)*Math.cos(q*24):s>0?-.12*Math.sin(Math.PI*Math.min(1,s*1.6))+.05*s:.035*sw*w;c.b=q<0?0:.05*Math.abs(Math.sin(q*15))*Math.exp(-q*8);c.sq=q<0?0:.12*Math.exp(-q*16);c.hp=q>=0&&q<.42?q/.42:0}
    if(on(Q.pu+.03)){kkS('eff',.6,.95);kkS('swM',.25,.9)}if(on(Q.ce)){kkS('stomp',.5,1.1);kkS('tock',.6,.6);shake(.045);kkDu(KCX,.5,8,1)}if(on(Q.ce))KK.rf=KK.T+.05;
    if(t>Q.en)kkGo('t')},
  /* the turnips: one with every press. n: taken out, m: in the kettle, thr: the throw he is at (u: since when) */
  KTT={g:.14,r:.31,e:.46,F:.5},
  kkT=(dt,sniff)=>{const Q=KTT,H=KK.thr;KK.wt+=dt;
    if((!H||H.u>Q.e-.08)&&KK.q&&KK.n<KTN()){KK.q=0;const L=KK.cr;KK.thr={u:0,i:kkTu(L[L.length-1-KK.n]),n:KK.n};kkS('swL',.2,1.3)}
    const h=KK.thr;if(h){const u0=h.u;h.u+=dt;if(u0<Q.g&&h.u>=Q.g){KK.n++;KK.wt=0;kkS('pop',.35,1.3);KK.c.b=0}if(u0<Q.r&&h.u>=Q.r){const[x,y,a]=KK.hd_||[KMT-.6,-.72,-1.7];KK.hd_=null;KK.fly.push({i:h.i,t:0,x0:x,y0:y,a0:a,x1:KPX+KK.pl+[-.1,.28,-.42,.1,.42,-.25,.02][h.n%7]});kkS('swM',.35,1.25)}if(h.u>=Q.e&&KK.thr===h)KK.thr=null}
    if(KK.n>=KTN())KK.dn=1;if(KK.m>=KTN()&&KK.lm>.75)return kkGo('y');kkSoup(dt,sniff)},
  // what is in the air, in the kettle and in the giant's nose
  kkSoup=(dt,sniff)=>{const Q=KTT;KK.m=KK.m||0;KK.lm=(KK.lm||0)+dt;for(let i=KK.fly.length-1;i>=0;i--){const f=KK.fly[i];f.t+=dt;if(f.t>=Q.F){KK.fly.splice(i,1);KK.m++;KK.lm=0;KK.spl.push({x:f.x1-KPX-KK.pl,t:0});if(KK.m===1){KK.say={s:'Next time, just ask!',t:-.25,T:2.5,n:1,r:1};KK.sh=KK.T}kkS('splat',.35,.9+.05*(KK.m%3));kkS('bubble',.3,.8,.12);kkDrop(f.x1);KK.bo=1;for(let j=0;j<8;j++)GST.push({x:f.x1-KK.pl+rand(-.2,.2),y:-1.6+VK,vx:rand(-.15,.15),vy:-rand(.6,1.1),t:0,T:rand(1.4,2.2),r:rand(.16,.26)});KK.sq_=.35}}
    if(KK.sq_>0&&(KK.sq_-=dt)<=0)sniff(.95,.5);const m=KK.m/KTN(),id=Math.max(0,KK.wt-1.1);kkTo('sc',m,4,dt);kkTo('st',.32+.75*m,2,dt);KK.wl=Math.min(1,KK.wl+dt*.02);
    // the nose follows the smell and the head goes down with it. Whoever takes his time sees it come up again, but never further than it was
    kkTo('up',Math.min(2.2,lerp(2.2,.25,m)+Math.min(.3,.09*id)),2.4,dt);kkTo('ey',Math.min(.24,lerp(.25,.06,m)+.02*Math.min(1,id)),3,dt);kkTo('sx',.12*Math.sin(KK.T*1.1)*(1-m),3,dt);if(id>0&&(id%2.2)<dt)sniff(.7)},
  kkDrop=x=>{for(let i=0;i<7;i++)KK.dr.push({x:x+rand(-.15,.15),y:KPY,vx:rand(-.9,.9),vy:-rand(1.2,2.5),r:rand(.022,.05),t:0})},
  /* the yawn: he draws it in with the steam (a), the mouth goes open (o), stays so (h), shuts (c), and down goes the head onto the paws (d). A second in which nobody breathes, and then he snores (s) */
  KY={a:.1,o:.7,h:1.75,c:2.75,s0:3.35,d:4.25,s:5.4,en:8},
  kkY=(t,on,dt,sniff)=>{const Q=KY,I=KKI;kkSoup(dt,()=>{});if(on(Q.a))sniff(1,.45);if(on(Q.o-.1))kkS('ahh',.5,.42);if(on(Q.o+.2))kkS('kinS',.55,.42);
    KK.yw=I(Q.o,Q.h)*(1-I(Q.c,Q.s0));KK.yw*=1+.02*Math.sin(t*23)*(t>Q.h&&t<Q.c?1:0);KK.up=lerp(lerp(.25,1.25,I(Q.o-.1,Q.h)),-.12,ease(clamp((t-Q.c-.2)/(Q.d-Q.c-.2),0,1)**1.3))+.1*Math.exp(-Math.max(0,t-Q.d)*7)*Math.sin(Math.max(0,t-Q.d)*16);KK.ey=.08*(1-I(.1,.5));KK.sx*=Math.exp(-dt*2);if(t>Q.o&&t<Q.h)KK.sn=Math.max(KK.sn,.5);
    if(on(Q.d)){kkS('stomp',.45,.5);shake(.03)}
    if(on(Q.s)){KK.hs=0;GA.bT=0;GA.br=7.4;kkS('kinS',.6,.6)}if(t>Q.s+.5)kkLit(dt);if(t>Q.en){KK.s=0;kkGo('e')}},
  // the moments of the parts
  KQ={cd:1.68,ce:2.45, gt:.42,gb:1.0,gl:1.75,gp:2.05,gs:2.85,ge:3.7, sp:1.05,ey:3.12,se:4.45},
  // dust, sparks, soot, steam
  kkFx=dt=>{const G=GA;if(KK.du)dustStep(KK.du,dt);if(DUS.length||GCH.length||BITS.length||MOT.length)gFly(dt);for(let i=BITS.length-1;i>=0;i--){const b=BITS[i];b.t+=dt;if(b.t>b.T)BITS.splice(i,1)}gSteam(dt,kkB_());wkSmoke(dt);if(Math.random()<dt*9){const w=SW/u/G.z/2;MOT.push({x:G.cx+rand(-w,w),y:-rand(.1,1)*rand(.3,5.5),vx:0,vy:0,r:rand(.007,.017),p:rand(0,6),t:0,T:rand(2.6,5),w:1})}},
  // what the steam and the smoke do with his breath: when he sniffs it runs to his nose
  kkB_=()=>{const b=gBr();return{b:b.b,o:b.o,i:Math.max(b.i,.9*KK.sn,KK.p==='t'?.5*KK.sc:0)}},
  kkBr=dt=>{const G=GA;if(KK.hs>.5){G.bT=3;return}G.bT+=dt;if(G.bT>7.4){G.bT=0;kkS('kinS',.42,.6)}},
  // it is black with soot, and shakes it out of its fur
  kkSoot=(n,low)=>{const X=KK.ck?KK.ck.x+KK.pl:13.5;for(let i=0;i<n;i++)SMO.push({x:X-KK.pl+rand(-.45,.55),y:KRM[2]-(low?-.05:rand(.15,.6)),vx:rand(-.7,.7),vy:-rand(.2,low?1.1:.7),r:rand(.05,.1),t:-i*.015,T:rand(.4,.75),a:rand(0,6),k:1})},
  // he snores again, so whoever lives up there dares to light a lamp: first those near the kettle, then more and more
  kkLit=dt=>{KK.li=Math.min(1,KK.li+dt/4.6);KK.dk=lerp(.92,.4,ease(KK.li))},
  kkL=o=>{const k=clamp((KK.li-.9*((o.n*7)%23)/23)/.1,0,1);return(o.t===1?.3:o.off===undefined?.4:.04)+(1-(o.t===1?.3:o.off===undefined?.4:.04))*k},
/* ---- the giant. His snout goes to and fro along the rim (sx), he sniffs (sn), his head comes up (up, see wkHd), and he yawns (yw): then the picture of his head is cut along his mouth, the upper half goes up round the corner of his mouth, the jaw goes down ---- */
  kkSx=v=>KK.sx*ease(clamp((v-9.5)/2.3,0,1)),kkJw=v=>KK.yw*.4*Math.max(0,v-9.74)**1.08,
  kkNs=v=>-(.055*KK.sn*(.4+.6*Math.abs(Math.sin(GA.T*17))))*clamp((v-10.5)/1,0,1),
  // the line of his mouth, and the lower edge of his jaw
  KLP=[9.74,-1.8,9.84,-1.765,9.97,-1.75,10.16,-1.775,10.36,-1.825,10.62,-1.885,10.86,-1.925,11.02,-1.96,14,-1.96],KJW=[9.42,-1.16,9.74,-1.22,10.02,-1.33,10.24,-1.455,10.5,-1.535,10.72,-1.63,10.88,-1.74,10.955,-1.85,10.975,-1.93,11.02,-1.955,11.05,-1.76,14,-1.7],
  kkLn=(L,v)=>{if(v<=L[0])return L[1];for(let i=2;i<L.length;i+=2)if(v<L[i])return lerp(L[i-1],L[i+1],(v-L[i-2])/(L[i]-L[i-2]));return L[L.length-1]},kkMy=v=>kkLn(KLP,v),kkJb=v=>kkLn(KJW,v),kkJd=v=>-KK.yw*.42*Math.max(0,v-9.74)**1.2,/* how much fuller his chin hangs while his mouth is open */kkCh=v=>KK.yw*.085*Math.sin(Math.PI*clamp((v-9.74)/1.28,0,1)),
  kkKing=(im,b,k,h,s,A_,m,l,e,st,q)=>{const D=.12,x0=(l-m.e)/A_-s-.6,x1=(e-m.e)/A_-s+.6,ih=im.naturalHeight||im.height,ov=1.2/A_,open=KK.yw>.01;g.save();
    const F=v=>[v+s+kkSx(v),wkNose(v)+wkHd(v)],strip=(a,ya,yb,J,C)=>{const c=a+D,[X,Y]=F(a),[X2,Y2]=F(c),U=J?J(a):0,U2=J?J(c):0,z=1+gRise(a+D/2)*q,rx=(X2-X)/D,sl=(Y2-U2-Y+U)/D,sx=Math.max(0,(a-b[0])*k),sw=Math.min(imW(im)-sx,(D+ov)*k),sy=(ya-b[1])*k,sh_=(yb-ya)*k;if(sw<=0||sh_<=0)return;const e_=C?1+C(a+D/2)/(yb-ya):1;g.setTransform(m.a*rx,m.a*sl,0,m.d*z*e_,m.a*X+m.e,m.d*(b[3]*(1-z)+Y-U+ya*z*(1-e_))+m.f);g.drawImage(im,sx,sy,sw,sh_,0,ya,sw/k,yb-ya)},H0=9.72,o0=Math.floor(H0/D)*D;
    for(let a=Math.max(b[0],Math.floor(x0/D)*D);a<Math.min(b[2],x1);a+=D)strip(a,open&&a>=o0?a<10.2?Math.min(kkMy(a),kkMy(a+D)):Math.max(kkJb(a),kkJb(a+D))+.03:b[1],b[3],0);
    if(open){const L=(P,J,i0,i1,C)=>{const r=[];for(let i=i0;i<i1;i+=2){const v=P[i],[X,Y]=F(v),z=v>11&&J===kkJd?Math.min(1,KK.yw*4):0;/* (the tip of his jaw is round once it hangs free) */r.push([X-.055*z,P[i+1]+Y-J(v)+(C?C(v):0)+.03*z])}return r},up=L(KLP,kkJw,0,16),lo=L(KLP,kkJd,0,16),jb=L(KJW,kkJd,2,20,kkCh),T=up[7],B=lo[7],y=KK.yw,line=(P,w)=>stk(SO(P.flat()),w);g.setTransform(m.a,0,0,m.d,m.e,m.f);
      // inside: the far cheek, stretched from lip to lip, dark toward the throat; a tongue that curls up over the jaw
      {const p=new Path2D(),cx=T[0]-1.02*y,cy=lerp(T[1],B[1],.55);up.forEach((q,i)=>i?p.lineTo(q[0],q[1]-.03):p.moveTo(...q));const e=new Path2D();e.moveTo(...T);e.quadraticCurveTo(cx,cy,...B);p.quadraticCurveTo(cx,cy,...B);[...lo].reverse().forEach((q,i)=>p.lineTo(q[0],q[1]+(i<2?0:.05)));p.closePath();const c=g.createLinearGradient(9.85+s,0,10.9+s,0);c.addColorStop(0,'!#260d12');c.addColorStop(1,'!#7a3334');fl(p,c);stk(e,1);
        const a=lo[2],d=lo[5],f=lo[6],n=y*.8+.2,t=SP([a[0],a[1]+.12,lerp(a[0],d[0],.5),lerp(a[1],d[1],.5)-.13*n,d[0],d[1]-.115*n,lerp(d[0],f[0],.6),lerp(d[1],f[1],.6)-.125*n,f[0]-.0,f[1]-.105*n,f[0]+.035,f[1]-.03*n,f[0]-.04,f[1]+.05,d[0],d[1]+.13]);cel(t,'#c9676c',{sd:.03,lw:.95});stk(SO([lerp(a[0],d[0],.55),lerp(a[1],d[1],.55)-.035*n,d[0],d[1]-.05*n,lerp(d[0],f[0],.62),lerp(d[1],f[1],.62)-.065*n]),.6,'#8d3f48')}
      // the jaw, bent down from the corner of his mouth, and over it all his snout
      {const p=new Path2D(),A=sampleSO(lo.flat(),1),Z=sampleSO(L(KJW,kkJd,0,20,kkCh).flat(),1);for(let i=0;i<A.length;i+=2)i?p.lineTo(A[i],A[i+1]):p.moveTo(A[0],A[1]);for(let i=Z.length-2;i>=0;i-=2)p.lineTo(Z[i],Z[i+1]);p.closePath();g.save();g.clip(p);for(let a=o0;a<11.02;a+=D)strip(a,Math.min(kkMy(a),kkMy(a+D))-.05,Math.max(kkJb(a),kkJb(a+D))+.03,kkJd,kkCh);g.restore()}g.setTransform(m.a,0,0,m.d,m.e,m.f);line(jb,1.1);line(lo,1.05);
      for(let a=o0;a<Math.min(b[2],x1);a+=D)strip(a,b[1],kkMy(a+D/2)+.012,kkJw);g.setTransform(m.a,0,0,m.d,m.e,m.f);line(up,1.15)}g.restore()},
/* ---- the kettle: how full it is (wl), and how much of it is soup (sc) ---- */
  KPX=13.38,KPY=-1.87,
  kkPot=()=>{const w=KK.wl;if(w>.02){const o=EL(KPX,KPY,.895,.133),d=.2*(1-w),c=mix('#7f9c9c','#cf8f4a',KK.sc),c2=mix('#a4bcb8','#e6b266',KK.sc);g.save();g.clip(o);const s=EL(KPX,KPY+d,.9,.135);fl(s,c);g.save();g.clip(s);fl(EL(KPX-.08,KPY+d+.06,.7,.07),c2);
      // rings run out from where something fell in, and from where the water comes in
      const R=KK.spl.map(q=>[q.x,q.t]);if(KK.w>.1)for(let i=0;i<3;i++)R.push([.5,(KK.T*1.3+i/3)%1*.8]);for(const[x,t]of R){const r=.08+t*.75,a=clamp(1-t/.8,0,1);if(a>0){g.globalAlpha=a;stk(EL(KPX+x,KPY+d+.01,r,r*.17),.6,mix('#dfeae4','#ffe0a6',KK.sc));g.globalAlpha=1}}g.restore();
      // the pieces it has brought up
      for(let i=0,n=(KK.m||0)-(KK.lm<.45?1:0);i<Math.min(9,n*2-1);i++){const x=KPX+.68*Math.cos(i*2.4+.4),y=KPY+.02+.075*Math.sin(i*2.4+.4)+.008*Math.sin(KK.T*2+i),r=.055+.012*(i%3);const q=SP([x-r,y,x-r*.4,y-r*.7,x+r*.7,y-r*.6,x+r,y+.004]);cel(q,i%3?'#efe2d0':'#c58aa6',{sd:.01,lw:.6})}
      if(w>.5)for(let i=0;i<5;i++){const s=(GA.T*(.8+.13*i)+i*.37)%1,r=.05*Math.sin(Math.PI*s)*clamp(KK.st*2,0,1);if(r>.01){const b=CIR(KPX-.6+i*.3+.07*Math.sin(i*9),KPY+.02+.05*(i%2),r);fl(b,c2);stk(b,.55)}}
      g.restore();stk(o,.85)}
    // the ladle, when it has let go of it: it stands in the kettle, its handle against the rim
    if(KK.p==='s'&&KK.ck&&!KK.ck.ld)tone(HXf('#8f7369'),0,()=>kkIn_(()=>{const X=KRM[0]+.44;tf(X,KRM[2]+.06+krY(X),RZ*.86,()=>{g.translate(-.12,0);g.rotate(.3);g.translate(.12,0);g.translate(MTH[0],MTH[1]+.05);g.rotate(.9);g.translate(-.3,-.03);ladR()})}))},
  // whatever hangs into the kettle is not seen under the water, or behind the front of its rim
  kkIn_=fn=>{const C=Y=>{const c=new Path2D();c.moveTo(KPX-4,Y-6);c.lineTo(KPX+4,Y-6);c.lineTo(KPX+4,Y);c.lineTo(KPX+.88,Y);c.ellipse(KPX,Y,.88,.125,0,0,Math.PI);c.lineTo(KPX-4,Y);c.closePath();g.clip(c)};g.save();C(KPY+.03);if(KK.wl>.02)C(KPY+.2*(1-KK.wl));fn();g.restore()},
/* ---- the cook on the rim. x is counted as the kettle is painted (the picture adds pl); mt: what it has in its teeth (0, 'pan', 'ladle', 'plug'), on: the pan sits on its head ---- */
  kkRat=()=>{const p=KK.p,t=KK.t,I=KKI,A0=KRM[0]+.32,A1=KRM[1]-.55,R={x:A0+.5,y:0,f:1,run:0,tn:0,hd:0,sn:0,gp:0,mt:'pan',pa:.35,on:0,ld:1,so:1,bk:0,pf:null};const go=(a,b,k,f)=>{R.x=lerp(a,b,k);if(k<1&&k>0){R.run=2.6;R.f=f||Math.sign(b-a)}};
    /* it has held on tight, as he called down to it: flat on the rim, the pan over its head. Then it dares to look up, shakes the soot out of its fur, and sticks its nose into the kettle: nothing left */R.on=1;R.mt=0;
    if(p==='c'){const u=I(.95,1.2),l=1-I(1.4,1.62),s=I(1.68,1.78)*(1-I(2.1,2.2)),n=I(2.18,2.4);R.sq=.36*l+.012*l*Math.sin(t*41)*(1-u);R.oy=.05*(1-u);R.oa=.06*(1-u)+.1*Math.sin(t*34)*s;R.eq=u<.5?1:0;R.hd=lerp(.1,-.25+.16*Math.sin((t-1.1)*9)*l,u)*(1-n)+.3*Math.sin(t*32)*s;R.tn=.05*Math.sin(t*29)*s+.24*n;R.sn=n;return R}
    if(p==='w'){const k=I(.14,.52);go(A0+.5,A1+.42,k);if(k<=0){R.tn=.24*(1-I(0,.14));R.sn=1-I(0,.14)}const s=(t-.7)%2.6;R.hd=.35*(1-k)+.28*k;if(t>.7){const h=s<.3?Math.sin(Math.PI*s/.3):0;R.y=.13*h;R.oy=-.1*(s>.06&&s<.42?Math.sin(Math.PI*(s-.06)/.36):0);R.tn=.1+.06*Math.sin(t*2);R.sn=s>.8&&s<1.9?.7*Math.sin(Math.PI*(s-.8)/1.1):0}return R}
    if(p==='g'){const X=A1+.42;R.x=X;const Q=KQ,d=I(Q.gt,Q.gb-.02)*(1-I(Q.gl+.04,Q.gl+.4));R.tn=lerp(.1,1.22,d);R.y=-.12*d;R.hd=.28*(1-d);/* its mouth wide open, down to the ladle, and then its teeth close round the handle: his hand and its teeth have hold of it together for a moment */R.gp=t<Q.gb?.75*I(Q.gt+.1,Q.gt+.3):0;R.mt=t<Q.gb?0:'ladle';
      if(t>Q.gp){const k=I(Q.gp+.05,Q.gs-.35);if(k>0)go(X,A0+.12,k,1);/* it backs away with it, as a rat does that drags something heavy home: so the ladle stays where it is, before its nose, and nobody has to turn round */const w=I(Q.gs-.33,Q.gs-.14),h=I(Q.gs-.12,Q.gs),j=t>Q.gs?Math.exp(-(t-Q.gs)*5):0;R.la=lerp(.1,.72,h);R.tn=lerp(lerp(R.tn,-.42,w),.16,h)+.09*j*Math.sin((t-Q.gs)*48);R.y+=.05*w*(1-h);R.in=t>Q.gs-.12?1:0;/* into the kettle, not over its front */if(t>Q.gs+.45){R.tn=lerp(.16,.12,I(Q.gs+.45,Q.gs+.6));R.sn=.6*Math.sin(Math.PI*clamp((t-Q.gs-.45)/.45,0,1))}}return R}
    if(p==='s'){const Q=KQ;R.on=1;R.mt='ladle';/* it bows down, opens its mouth and leaves the ladle standing in the kettle, right where it will take it up again */if(t<.2){R.x=A0+.12;R.tn=lerp(.12,.3,I(0,.16));R.la=lerp(.72,.9,I(0,.16));R.in=1;R.gp=.5*I(.12,.19);R.f=1;return R}if(t<1.95){R.ld=0;R.mt=0;const X=A1+.34;if(t<.66){go(A0+.12,X,I(.28,.64));R.f=1;R.tn=lerp(.3,0,I(.2,.32));R.gp=.5*(1-I(.2,.32));return R}const b=I(.64,.82);R.x=X;R.f=1;R.tn=-.5*b;R.gp=t<.84?.8*b:0;if(t>=.84&&t<1.35){R.mt='plug';const j=.05*Math.sin((t-.84)*44)*(1-I(Q.sp-.05,Q.sp));const o=I(Q.sp-.04,Q.sp+.14);R.x=X-.05*I(.84,1.0)+j*.4-.24*o;R.tn=-.5+.22*o;R.y=.1*Math.sin(Math.PI*clamp((t-Q.sp)/.2,0,1));return R}R.x=X-.29;R.tn=lerp(-.28,0,I(1.35,1.45));const k=I(1.45,1.85);if(k>0){go(X-.29,A0+.12,k,-1);R.tn=.3*I(1.75,1.95);if(k>=1)R.f=1}return R}
      R.x=A0+.12;R.f=1;const up=I(2.2,2.5)*(1-I(2.9,3.1)),k=I(1.95,2.2);R.tn=lerp(.3,.1,k)-.12*up;R.hd=.4*up;R.la=lerp(.9,.62,k);const fr=I(KQ.ey+.03,KQ.ey+.12),J=clamp((t-KQ.ey-.05)/.3,0,1),la=I(KQ.ey+.33,KQ.ey+.4);R.px=k*Math.sin(t*7)*(1-up)*(1-fr);R.in=1;/* it jumps, and the pan comes down later than it does, and deeper: over its eyes */R.y=.24*Math.sin(Math.PI*J);R.oy=J<1?-.34*Math.sin(Math.PI*clamp(J*.92,0,1)):.055*la;R.oa=.1*Math.sin(Math.PI*J)+.05*la;R.sq=.24*la;R.hd=lerp(R.hd,.62,fr);R.tn+=.02*fr;return R}
    if(p==='e'||p==='u'||p==='z')return kkRatS(R,A0);R.x=A0+.12;R.on=1;R.mt='ladle';R.tn=.1+.03*Math.sin(KK.T*5+.5);R.la=.62;R.in=1;R.px=Math.sin(KK.T*5);
    // (it knows very well whose turnips they are: it stops stirring, makes itself small, and then stirs all the more busily)
    const q=KK.T-KK.sh;if(q>.05&&q<3.2){const a=ozE(q,.1,.3)*(1-ozE(q,1.15,1.4)),b=ozE(q,1.25,1.45)*(1-ozE(q,2.35,2.6));R.px=R.px*(1-Math.max(a,b));R.tn=lerp(R.tn,.16,a)+b*.16*Math.max(0,Math.sin((q-1.35)*12));R.sq=.24*a;R.hd=-.2*a+.1*b;R.fd=q>1.3&&q<2.7?1:0}
    if(p==='b'){const f=1-I(.25,.6);R.px*=1-f;R.sq=.24*f;R.hd=.62*f;R.oy=.055*f;R.oa=.05*f}
    if(p==='y'){const Q=KY,f=I(Q.o+.05,Q.o+.3)*(1-I(Q.s+.2,Q.s+.6)),g_=I(Q.c,Q.d);R.px*=1-f;R.sq=.34*f*(1-.5*g_);R.hd=lerp(0,.7*(1-g_)-.1,f);R.tn=lerp(R.tn,-.02,f);R.x-=0}return R},
  // where the end of the pan's handle is: between its teeth
  PNM=[.46,-.43],
  kkCook=(x0,x1,back)=>{const R=back&&KK.cp===KK.T?KK.ck:KK.ck=kkRat();KK.cp=KK.T;if(!R||!!R.bk!==!!back)return;const z=RZ*.86,x=R.x+KK.pl,y=KRM[2]+.06+(R.bk?0:krY(R.x))-R.y,T=GA.T,wk=R.run?R.x*R.f*stepsPer({k:'rat',sc:z},2.6):0,turn=a=>{if(a){g.translate(-.12,0);g.rotate(a);g.translate(.12,0)}},
      L=tone(HXf(R.so?'#8f7369':'#b08a80'),0,()=>onto('pk',x-1.7,y-2.2,x+1.7,y+1.4,()=>{
        // what it holds into the kettle: the ladle's bowl, or the pan by the end of its handle
        const body=()=>tf(x,y,z,()=>{g.scale(R.f,1);turn(R.tn);ratArt({fur:R.so?'#6d5a4c':'#8d7563',walk:wk,t:T,br:T*4,seed:3,wind:0,lunge:0,sq:R.sq||0,hd:R.hd,sn:R.sn,ang:0,mild:1,stun:R.eq||0,fond:R.fd||0,gape:R.gp,pot:{l:0,x:0,y:R.oy||0,a:R.oa||0,f:0,on:R.on},gt:gaitOf({k:'rat',sc:z},x,wk,T,z,.125),zz:R.zz})}),
          held=()=>tf(x,y,z,()=>{g.scale(R.f,1);turn(R.tn);if(R.mt==='ladle'){g.translate(MTH[0],MTH[1]+.05);g.rotate((R.la||.1)+.16*(R.px||0));g.translate(-.3,-.03);ladR();if(R.full)fl(EL(.96,-.05,.145,.028),'#d99a50')}else if(R.mt==='pan'){g.translate(PNM[0],PNM[1]);g.rotate(R.pa);g.translate(.74,.06);potR()}});
        if(R.mt&&R.mt!=='plug'){if(R.in||R.tn>.2&&R.tn<.8&&R.mt==='ladle')g.translate(KK.pl,0),kkIn_(()=>{g.translate(-KK.pl,0);held()}),g.translate(-KK.pl,0);else held()}if(KK.p!=='s')kkTip();body();
}));put(L);sides_(L,[[.5,.7,.035,'!#ffb45e',.7]])},
/* ---- what stands there: the wooden spout, the old ladder, and what has come down of the lift's shaft ---- */
  // the ladder leans toward us: up there it is further away. h: how high; the picture is KLS as large there as on the ground
  KLH=9.65,KLS=h=>lerp(1,.6,clamp(h/KLH,0,1)),KFY=.13,
  kkLad=()=>own('klad',[-.62,-KLH-.55,.62,KFY+.1],()=>{const W=h=>.4*KLS(h),wo='#8f6540',N=33,Y=i=>KFY-KLH*(1-Math.pow(1-i/N,1.0))*1,up=s=>{const p=[];for(let i=0;i<=8;i++){const h=KLH*i/8+.0;p.push(s*(W(h)+.035)+.012*Math.sin(h*2.1+s),KFY-h)}for(let i=8;i>=0;i--){const h=KLH*i/8;p.push(s*(W(h)-.035*KLS(h))+.012*Math.sin(h*2.1+s),KFY-h)}return OPL2(p)};
    const rg=[],r=new Path2D();let h=.2,i=0;while(h<KLH-.05){const k=KLS(h),t=.035*k*(i%5===3?.8:1),d=.018*Math.sin(i*2.3)*k;rg.push([h,k,t,d]);r.addPath(OPL2([-W(h)-.1*k,KFY-h-t+d,W(h)+.1*k,KFY-h-t-d,W(h)+.1*k,KFY-h+t-d,-W(h)-.1*k,KFY-h+t+d]));h+=.29*k;i++}
    silU(r,wo);for(const[h,k,t,d]of rg)fl(OPL2([-W(h)-.08*k,KFY-h+t*.25+d,W(h)+.08*k,KFY-h+t*.25-d,W(h)+.08*k,KFY-h+t-.004-d,-W(h)-.08*k,KFY-h+t-.004+d]),sh(wo,.24));
    // worn in the middle by all the feet that have gone to supper over it
    for(const[h,k,t]of rg)fl(EL(0,KFY-h-t*.35,.15*k,t*.42),hi(wo,.2));
    for(const s of[-1,1]){const p=up(s);cel(p,hi(wo,.06),{sd:.022,lw:1})}}),
  // the spout: a hollowed trunk that comes out of the rock, held up by a forked branch that stands on the cook's scaffold
  KSP=[14.66,-2.56,17.4,-3.32],
  kkSp=()=>own('kspt',[14.1,-3.75,17.5,-1.75],()=>{const[x0,y0,x1,y1]=KSP,a=Math.atan2(y1-y0,x1-x0),wo='#7d5a3c';
    // the branch
    {const X=15.42,b=OPL2([X-.05,-1.84,X-.045,-2.5,X-.16,-2.72,X-.09,-2.77,X+.005,-2.6,X+.1,-2.86,X+.17,-2.83,X+.06,-2.5,X+.055,-1.84]);cel(b,'#8a6540',{sd:.025,lw:.95})}
    tf(x0,y0,1,()=>{const L=Math.hypot(x1-x0,y1-y0),t=SP([0,-.13,.5,-.15,1.2,-.14,2,-.165,L,-.17,L,.18,2.1,.165,1.3,.15,.6,.155,0,.13],.3);cel(t,wo,{sd:.07,lw:1.05});g.save();g.clip(t);for(const[a,b,c,d]of[[.25,-.05,1.0,-.065],[.7,.04,1.7,.05],[1.5,-.04,2.4,-.05]])stk(SO([a,b,(a+c)/2,(b+d)/2+.015,c,d]),.5,sh(wo,.3));g.restore();
      for(const X of[.2,1.72]){const b=RRc(X-.035,-.17,X+.035,.17,.02);cel(b,'#6c6f74',{sd:.02,lw:.8})}
      cel(EL(0,0,.05,.13),'#e0b47c',{sd:0,lw:1});fl(EL(-.004,0,.028,.085),'#241410')},a);
    // the lip of the rock it comes out of is painted by the frame
  }),
  // the plug: a cork of wood on a cord, so that nobody has to look for it in the soup
  kkPlug=(x,y,a)=>{tf(x,y,1,()=>{const p=OPL2([-.1,-.075,.05,-.055,.05,.055,-.1,.075]);cel(p,'#c79a5e',{sd:.02,lw:.9});stk(SO([-.06,-.05,-.055,0,-.06,.05]),.5,'#7a5530')},a)},
  kkPlugs=()=>{const p=KK.p,t=KK.t,Q=KQ,X=15.13,Y=-2.53,a0=Math.atan2(KSP[3]-KSP[1],KSP[2]-KSP[0]);let x=KSP[0]-.03,y=KSP[1]+.005,a=a0,sw=0;
    if(p==='s'&&t>.98&&t<1.35){const R=KK.ck,[mx,my]=wkMth(R.tn),z=RZ*.86;x=R.x+KK.pl+z*mx-.02;y=KRM[2]+.06+krY(R.x)-R.y+z*my;a=a0+R.tn+.5}
    else if(p!=='c'&&p!=='w'&&p!=='g'&&!(p==='s'&&t<=.98)){const q=p==='s'?t-1.35:9,s=.95*Math.exp(-q*1.5)*Math.cos(q*6.2);x=X+.3*Math.sin(-s);y=Y+.3*Math.cos(s)+.05;a=.35-s*.8}
    {const d=Math.hypot(x-X,y-Y),sg_=Math.max(0,.36-d)*.8;cord(SO([X,Y,(x+X)/2+.02,(y+Y)/2+sg_,x-.05*Math.cos(a)+.05*Math.sin(a),y-.05*Math.cos(a)]),.022,'#c9a86c')}kkPlug(x,y,a)},
  // the water: it has stood in the trunk for a long time, so it comes in a gush, and less and less of it
  kkWater=()=>{const w=KK.w;/* and then it only drips: that was all that had stood in it */if(KK.wd!==undefined)for(const q of KWD){const u=KK.wd-q;if(u>-.2&&u<.36){const k=u<0?0:u/.36,s=u<0?1+u*4:1;cel(ELL(KSP[0]-.05-.03*k,lerp(KSP[1]+.12,KPY+.02,k*k),.032*s,(.038+.02*k)*s),'#a9c6c6',{sd:.006,lw:.75})}}if(w<.03)return;const x0=KSP[0]-.04,y0=KSP[1]+.02,Y=KPY+.22*(1-KK.wl)+.05,X=t=>x0-.52*t*(.5+.5*w),Yy=t=>lerp(y0,Y,t*t),r=t=>(.03+.055*w)*(1-.25*t)+.008*Math.sin(t*16-KK.T*22),A=[],B=[];for(let i=0;i<=8;i++){const t=i/8;A.push(X(t)-r(t),Yy(t));B.unshift(X(t)+r(t),Yy(t))}
    g.save();g.translate(0,0);const c=new Path2D();c.rect(12,-5,5,5+KPY-.0);c.ellipse(KPX+KK.pl,KPY,.88,.125,0,0,TAU);g.clip(c);cel(SP([...A,...B.reduce((a,v,i)=>(i%2?a[a.length-1].push(v):a.push([v]),a),[]).flat()],.8),'#a9c6c6',{sd:.015,lw:.9});for(let i=0;i<3;i++){const t=(KK.T*2.1+i/3)%1;stk(SO([X(t),Yy(t),X(Math.min(1,t+.14)),Yy(Math.min(1,t+.14))]),.7,'#e4efe9')}g.restore()},
  // what the sneeze has left of the lift: its gate, bent, with stones up to the top, and the board; and out of them sticks something he knows
  KHX=10.2,
  KHS=[[46,-.74,-.18,.4,.8],[55,.62,-.16,-.3,.66],[35,.0,-.3,1.9,.92],[45,-.36,-.78,.7,.6],[36,.42,-.6,-.6,.5],[36,-1.12,-.06,.2,.42],[55,1.12,-.03,.9,.34]],
  kkGate=()=>own('kgat',[-.85,-2.45,.85,.12],()=>tf(0,0,LFK*.95,()=>{cagePosts();cageGate(0)})),
  kkPost=()=>own('kpos',[-.3,-2.6,.42,.2],()=>{post(0,0,1.95,0);stickB2()}),
  stickB2=()=>{bind(.012,-.39,.31,'#d8c7a4',3);bind(.012,-.2,.3,'#d8c7a4',2)},
  kkHeap=()=>{const X=KHX,Y=GLY+.02;gShade(X,Y,1.6,.5);
    g.save();g.translate(X-.12,Y+.02);g.rotate(-.1);putOwn(kkGate());g.restore();
    if(!KK.up_)kkPst(...(KK.mo&&KK.mo.post===1&&KK.s>KW.gr?KK.mo.P:[KPT[0]+(KK.ps||0),KPT[1]-.19*(KK.ps||0),KPT[2]+(KK.pw||0)]));
    for(const q of KHS)shOne([q[0],0,0,q[3],q[4]],[X+q[1],Y+q[2],q[3]]);
    g.save();g.translate(X-.3,Y-1.42);g.rotate(-.22);putOwn(lfTag());g.restore()},
  kkPst=(x,y,a)=>{g.save();g.translate(x,y);g.rotate(a);putOwn(tone(HXf('#e8c0a0'),0,kkPost));g.restore()},
/* ---- the crate. c: where it is (h: how high on the ladder; x), l: what lies in it ---- */
  kkCrate=()=>{const c=KK.c;if(!c.on)return;const s=kkCs(c),l=KK.cr.slice(0,Math.max(0,KK.cr.length-KK.n)),C=own('kcr'+l.length,[-.5,-1.05,.5,.15],()=>{g.translate(-GNX.cr,-.07);gnCrate(l)});kkSling(0);if(c.h<.3)gShade(c.x,GLY+.05,.5,.5*(1-c.h/.3));g.save();g.translate(c.x,kkCy(c));g.rotate(c.a||0);g.scale(s*1.0,s*(1-(c.sq||0)));/* (it comes down with a bump: the one on top hops up and falls back among the others) */if(c.hp>0&&l.length>1){const L=l.slice(0,-1),k=l[l.length-1],q=c.hp,a=k===5?gnSlot(l.filter(v=>v!==5).length,1,0):gnSlot(L.filter(v=>v!==5).length);g.save();gnTurn(kkTu(k),a[2]+.5*Math.sin(Math.PI*q),a[0],a[1]+.03-.62*4*q*(1-q));g.restore();putOwn(own('kcr'+L.length,[-.5,-1.05,.5,.15],()=>{g.translate(-GNX.cr,-.07);gnCrate(L)}))}else putOwn(C);g.restore();kkSling(1)},
/* ---- the rope that hangs out of the hole beside the ladder, and the two short ends with which it is tied to the crate. KK.ry: where its lower end is while nothing hangs on it (how high); kkRp(): how much weight it carries, 1 taut, 0 it hangs slack. Up there it is made fast and stays so, as it always was: nobody throws it down (KK.rf: when the crate has come to stand) ---- */
  kkRp=()=>{const p=KK.p,t=KK.t,Q=KB;return p==='b'&&KK.rf===undefined?1:p==='b'||p==='t'?1-ozE(KK.T-(KK.rf??-9),0,.5):p==='z'&&KK.zt!==undefined&&KK.pz?KK.pz:0},
  // the point where the short ends meet
  kkCs=c=>c.h>0&&KK.p!=='z'?KLS(c.h):1,kkCy=c=>lerp(GLY+.04,KFY,clamp(c.h/1.2,0,1))-c.h-(c.b||0),
  kkAp=()=>{const c=KK.c,s=kkCs(c),r=kkRp(),y0=kkCy(c),a=c.a||0,L=KSL*s;return[lerp(c.x+.63,c.x+L*Math.sin(a),r),lerp(GLY-.0,y0-L*Math.cos(a),r)-.35*Math.sin(Math.PI*r)*(KK.p==='b'?1:0)*0,r]},
  kkSling=n=>{const c=KK.c;if(!c.on)return;const s=kkCs(c),[ax,ay,r]=kkAp(),y0=kkCy(c),a=c.a||0,P=d=>{const x=d*.29*s,y=-.43*s;return[c.x+x*Math.cos(a)-y*Math.sin(a),y0+x*Math.sin(a)+y*Math.cos(a)]},w=.028*s,col='#c9a86c';
    // behind what lies in it when it carries; let down, it falls over its right end
    const leg=d=>{const[x,y]=P(d),l=1-r;return SO([x,y,lerp(lerp(x,ax,.35),d>0?x+.13:c.x+.18,l),lerp(lerp(y,ay,.35),d>0?y-.06:y-.02,l),lerp(lerp(x,ax,.7),d>0?x+.22:c.x+.44,l),lerp(lerp(y,ay,.7),d>0?y+.22:y+.1,l),ax,ay])};
    if(!n){if(r>.5){for(const d of[-1,1])cord(leg(d),w,col)}return}
    if(r<=.5)for(const d of[-1,1])cord(leg(d),w,col);for(const d of[-1,1]){const[x,y]=P(d);cord(SO([x-.035*s,y+.03*s,x,y+.045*s,x+.035*s,y+.03*s]),w,col)}},
  kkRope=()=>{const p=KK.p,t=KK.t,Q=KB,c=KK.c,w=.032,col='#c9a86c',Y=KTY+.06,fr=(x,y,a,z=1)=>tf(x,y,z,()=>{for(const d of[-.5,0,.45])cord(SO([0,0,d*.05,.05,d*.09,.1]),.012,col);cel(EL(0,-.012,.042,.036),col,{sd:.01,lw:.8})},a);
    if(!c.on){const k=p==='b'?clamp((t-Q.ru)/(Q.rt-Q.ru),0,1):0,h=lerp(.42,KLH+.4,k*k*(3-2*k)*.5+k*k*.5);if(k>=1)return;const n=KK.T,f=x=>.02*Math.sin(n*1.1+x)+.05*k*Math.sin(n*13+x*2),y1=KFY-h,L=(y1-Y);if(L<.05)return;const X=v=>KRX+f(v*3)*v;cord(SO([lerp(KRX+.12,KRX,Math.min(1,L/3)),Y,X(.3),Y+.3*L,X(.6),Y+.6*L,X(.85),Y+.85*L,X(1),y1]),w,col);fr(X(1),y1,.1*Math.sin(n*1.1+2),KLS(h));return}
    // from the crate to the hole: in one straight line while it carries. Once the crate stands, it comes down slack: from the hole to the foot of the ladder, and along the ground over to the crate
    const[ax,ay,r]=kkAp(),z=p==='z',up=lerp(KRX,z?KLX-.2:p==='b'?lerp(KLX-.18,KRX+.1,clamp((t-Q.cs)/(Q.cf-Q.cs),0,1)):KRX,r),l=1-r,n=KK.T,f=KRX+.03,sw=v=>.022*Math.sin(n*1.1+v*3)*v,
      q=(k,x,y)=>[lerp(lerp(ax,up,k),x,l),lerp(lerp(ay,Y,k),y,l)];
    cord(SO([ax,ay,...q(.03,ax+.13,GLY+.05),...q(.06,lerp(ax,f,.55),GLY+.035),...q(.09,f-.22,GLY+.07),...q(.13,f-.05,GLY+.045),...q(.17,f+.02,GLY-.14),...q(.36,f-.03+sw(.7),lerp(GLY,Y,.3)),...q(.6,f-.01+sw(1),lerp(GLY,Y,.58)),...q(.84,KRX+sw(.5),lerp(GLY,Y,.84)),up,Y]),w*(c.h>0?lerp(1,.75,c.h/KLH):1),col);
    tf(ax,ay,c.h>0?KLS(c.h):1,()=>{cel(EL(0,0,.05,.042),col,{sd:.012,lw:.85});stk(SO([-.03,.01,0,-.012,.032,.008]),.5,'#8a6a3c')},r>.5?0:.5)},
/* ---- the hole up there: the bottom of floor 10. One looks up into it, so whatever climbs into it goes out of sight behind its nearer edge. (Only an upright phone shows that much of the cave) ---- */
  KTY=-KLH-.12,kkHi=()=>GA.cy-SH/2/(u*GA.z)<KTY+1.2,
  kkRoof=()=>own('kroof',[13.2,-12.2,18.2,-8.6],()=>{const Y=KTY,r=SO([13.0,-12.6,13.5,-11.5,14.0,-10.95,14.45,-10.75,14.75,-10.3,15.2,-9.98,15.5,-9.62,16.05,-9.5,16.6,-9.56,17.0,-9.3,17.5,-9.15,18.4,-8.4]),p=new Path2D(r);p.lineTo(18.4,-12.6);p.closePath();p._bb=[13,-12.6,18.4,-8.4];
    g.save();g.fillStyle='#2b1c1a';g.fill(p);g.clip(p);for(const[x,y,a,b]of[[14.6,-10.9,1.0,.05],[15.6,-10.6,1.3,.06],[16.9,-10.2,1.2,.05]])fl(EL(x,y,a,b),'#33221f');for(const[x,y,q,s]of[[14.95,-10.45,.2,.34],[17.05,-9.95,-.3,.42],[16.0,-11.1,.6,.5]])tf(x,y,s,()=>cel(SP([-.5,.1,-.3,-.35,.2,-.4,.55,-.05,.3,.3,-.25,.34]),'#463230',{sd:.08,lw:.6}),q);
    g.strokeStyle='#5a3a2c';g.lineWidth=.16;g.stroke(r);g.restore();stk(r,1.05);
    // the hole itself, and the light of their lantern in it
    const h=EL(KLX,Y,.56,.17);fl(h,'!#120a08');g.save();g.clip(h);const q=g.createRadialGradient(KLX+.1,Y-.12,.02,KLX,Y-.05,.6);q.addColorStop(0,'!rgba(255,196,110,.75)');q.addColorStop(1,'!rgba(255,170,80,0)');g.fillStyle=q;g.fillRect(KLX-1,Y-1,2,2);g.restore();stk(h,1)}),
  kkTop=()=>{if(kkHi())tone(HXf('#8f86a0'),0,()=>putOwn(kkRoof()))},
  kkUnder=fn=>{if(!kkHi())return fn();const c=new Path2D(),X=KLX,Y=KTY;c.moveTo(X-6,Y);c.lineTo(X-.54,Y);c.ellipse(X,Y,.54,.155,0,Math.PI,TAU);c.lineTo(X+6,Y);c.lineTo(X+6,3);c.lineTo(X-6,3);c.closePath();g.save();g.clip(c);fn();g.restore()},
  // the three who look down over its edge: nose first, as they do everything
  kkFoe=(m,o,z)=>inPx(()=>{const c=camX;camX=m.x-1;g.translate((m.x-1)*u,0);try{drawFoe(m,m.x,m.face,o||{})}finally{camX=c}}),
  KTH=[{k:'brute',i:0,seed:3.7,x:0,face:1,sc:.62},{k:'rat',i:1,seed:9,x:0,face:1,sc:.62},{k:'rat',i:2,seed:14.3,x:0,face:-1,sc:.62}],
  kkNoses=()=>{const p=KK.p,t=KK.t,k=p==='b'?KKI(KB.no,KB.no+.3):/[tyeuz]/.test(p)?1:0,gone=[p==='y'?KKI(KY.en-.6,KY.en-.25):/[euz]/.test(p)?1:0,/[euz]/.test(p)?kkWi(.45,.75):0,/[uz]/.test(p)?kkWi(8.1,8.4):0];if(k<.02||!kkHi())return;const cl=new Path2D();cl.ellipse(KLX,KTY,.54,.155,0,Math.PI,TAU);cl.lineTo(KLX+.54,KTY+2);cl.lineTo(KLX-.62,KTY+2);cl.lineTo(KLX-.62,KTY);cl.closePath();g.save();g.clip(cl);const o=p==='b'?Math.max(0,1-Math.abs(t-KB.cs-.1)/.35):0;KTH.forEach((m,i)=>{if(gone[i]>.98)return;const X=KLX+[-.2,.2,.42][i],d=[1,1,-1][i];g.save();g.translate(X,KTY+[-.1,-.13,-.12][i]-.55*(1-k)-.6*gone[i]+[.03,.02,.02][i]*Math.sin(KK.T*2+i*2));g.rotate(d*[1.0,1.15,1.2][i]);g.translate([-.38,-.3,-.3][i],[.36,.18,.18][i]);m.face=d;m.x=0;kkFoe(m,{hd:0,sn:.5+.5*Math.sin(KK.T*3+i)});g.restore()});g.restore()},
/* ---- he ---- */
  KTL=()=>M.wpn==='hammer'?'war':M.wpn==='dagger'?'dagger':'pick',
  // the ladle as he holds it: by its bowl, the handle ahead; the very one the cook will have between its teeth
  kkLdl=(x,y,a,z,fl_=1)=>{g.save();g.translate(x,y);g.rotate(a+Math.PI);g.scale(z,-z*fl_);const k=K;K*=z;g.translate(-.96,0);ladR();K=k;g.restore()},
  // where the bowl of the ladle hangs that the cook has in its teeth (in the world), and which way its handle points
  kkBowl=R=>kkBowl2(R),
  kkTo_=(p,q,k)=>p.map((v,i)=>[lerp(v[0],q[i][0],k),lerp(v[1],q[i][1],k)]),
  kkMan=()=>{const p=KK.p,t=KK.t,I=KKI,Q=KQ,X=KK.x,B0=[-.36,-.195],N0=[.41,-.185];GA.lm=null;GA.ldl=p==='c'||p==='w'||p==='g'&&t<.12;
    if(p==='e'||p==='u'||p==='z'){const c=kkSeat();if(c)g.clip(c,'evenodd')}g.translate(0,GLY-.1-KK.h-(p==='z'?KK.c.h||0:0));const U_=GSC*u,tool=KTL();
    if(KK.bq!==undefined){const b=KK.bq;inPx(()=>drawBack(X*u,.1*u,U_*b.s,{tool,ldl:GA.ldl,tm:-1,...b}));return}
    const o={...playerLook(),face:KK.f,fr:KK.fr||0,mv:false,mw:KK.mw||0,sm:1,lampA:.45,tool:false,pack:tool,shc:'#2a1810',shA:.001,ez:1},bl=KK.T%3.1>2.95;let st=bl?'blink':'open',lk=[.75,-1],hd=-.2,lean=0,kn=0,H=null,cp=null,hh=null,nh=null,ft=null;
    if(p==='c'){const k=I(KQ.cd,KQ.cd+.3);hd=lerp(.1,-.2,k);lk=[.9,lerp(.2,-1,k)]}
    if(p==='w'){const f=I(.3,.65);o.ldf=f;o.ldg=f>.9?Math.max(0,Math.sin((t-.7)*2.4))**6:0;o.lds=.1*Math.sin(t*3.2)*Math.exp(-Math.max(0,t-.6)*1.2);nh=[lerp(.41,.3,f),lerp(-.185,-.5,f),f*I(.45,.8)]}
    if(p==='g'){const R=KK.ck,up=I(.1,.62),dn=I(Q.gl+.02,Q.gl+.4);o.ldf=1;const C=t>=Q.gb-.12&&t<=Q.gl+.1&&R?kkBowl(R):[15.16,-.52,1.32],q=[(X-C[0])/GSC,(C[1]-.1)/GSC+KK.h/GSC],a=-C[2];const hx=lerp(.33,q[0],up),hy=lerp(-.42,q[1],up);nh=[lerp(hx,.41,dn),lerp(hy,-.185,dn),1];if(t>.1&&t<Q.gl)hh=(x,y)=>kkLdl(x,y,lerp(-3.9,a,up),lerp(.78,RZ*.86/GSC,up));
      const cl=I(Q.gs,Q.gs+.08);lean=.08*up*(1-dn)-.1*cl;hd=-.24+.06*dn-.05*cl;lk=[.8,-1];st=cl>.5?'wide':t>Q.gl&&t<Q.gs?'happy':st;cp=[0,-.1*Math.sin(Math.PI*clamp((t-Q.gs)/.24,0,1)),0]}
    if(p==='s'||p==='w2'){const w=p==='w2'?1:I(1.85,2.05);st=w>.5?'wide':bl?'blink':'open';lk=[lerp(.8,1,w),lerp(-1,-.95,w)];hd=-.2-.04*w;lean=-.12*w;kn=.25*w;o.wr=w;cp=[0,-.08*Math.sin(Math.PI*clamp((t-1.85)/.26,0,1))*(p==='s'?1:0),0];if(w>0)H=kkTo_([B0,N0],[[-.4,-.23],[.47,-.3]],w);/* the eye: he starts back, both boots off the ground, his cap a moment longer in the air than he is */if(p==='s'&&t>KQ.ey){const J=clamp((t-KQ.ey-.06)/.28,0,1),a=Math.sin(Math.PI*J),h=I(KQ.ey+.02,KQ.ey+.14),d=I(KQ.ey+.75,KQ.ey+1.1);H=kkTo_(H,[[-.5,-.52],[.52,-.62]],h*(1-.75*d));cp=[0,-.2*Math.sin(Math.PI*clamp((t-KQ.ey-.06)/.38,0,1)),0];lean-=.12*h;kn=lerp(kn,.6*(J>=1?Math.exp(-(t-KQ.ey-.34)*6):0),h)+.12*h;if(J>0&&J<1)ft=[[-.15,-.1*a,-.25*a],[.17,-.13*a,.22*a]];hd-=.05*h}}
    if(p==='b'){const Q=KB,sh_=I(.06,.2)*(1-I(1.0,1.2)),up=I(Q.cs+.1,Q.cs+.35),lo=I(Q.cf-.45,Q.cf-.05),re=I(Q.cf-.3,Q.cf+.02),pu=I(Q.pu-.02,Q.pu+.12)*(1-I(Q.pu+.24,Q.pu+.46)),wd=I(Q.cf+.02,Q.pu-.03)*(1-I(Q.pu-.02,Q.pu+.1)),rl=I(Q.pu+.26,Q.pu+.5),dn=I(0,.3);
      o.mo=t<.95&&t>.12?.75*Math.abs(Math.sin((t-.12)*7.5)):0;st=t<.12?'wide':rl>.5?'happy':bl?'blink':'open';lk=t<Q.cs?[.45,-1.1]:[.9,lerp(-1.1,.5,lo)];/* (his hand beside his mouth, so that it goes up there and nowhere else) */hd=lerp(-.32,.1,lo)*(t<Q.cs+.1?1:1);
      /* he watches it come, holds both hands out for it, leans back, and then his weight goes into it */
      lean=-.12*Math.max(sh_,(1-lo)*up)-.1*wd+.26*pu;kn=.12*(1-dn)+.22*re*(1-rl)+.2*pu;
      H=kkTo_([B0,N0],[[-.42,-.36],[.52,-.58]],(1-dn));H=kkTo_(H,[[-.36,-.2],[.4,-.66]],sh_);H=kkTo_(H,[[.42,-.46],[.62,-.5]],re*(1-rl));H=kkTo_(H,[[.34,-.44],[.54,-.48]],wd);H=kkTo_(H,[[.58,-.44],[.76,-.48]],pu);
      if(pu>.02||wd>.02)ft=[[lerp(-.12,-.24,Math.max(pu,wd*.6)),0,0],[lerp(.14,.26,Math.max(pu,wd*.6)),0,0]];if(KK.mw>0)ft=null;
      /* that was louder than he wanted: he pulls in his head and looks up at the eye. It only blinks */const wi=I(Q.ce+.04,Q.ce+.14);if(wi>0){st='wide';lk=[1,-1];hd=lerp(hd,-.12,wi);kn=Math.max(kn,.3*wi);o.wr=wi;H=kkTo_(H,[[-.42,-.36],[.5,-.42]],wi)}}
    if(p==='t'){const h=KK.thr,Q=KTT;st=bl?'blink':'open';const w=clamp((KK.up-1.2)/1,0,1);if(!h){lk=KK.T%4.2<2.7?[1,-1]:[.8,.5];hd=lk[1]<0?-.18:.08;o.wr=lk[1]<0?w:0;lean=.02;H=[B0,N0]}
      else{const u=h.u,b=ozE(u,0,Q.g),r=clamp((u-Q.g)/(Q.r-Q.g),0,1),f=ozE(u,Q.r+.02,Q.e),R=Math.pow(r,1.4);H=kkTo_(kkTo_(kkTo_([B0,N0],[[.44,-.36],[.62,-.38]],b),[[.5,-.7],[.64,-.68]],R),[B0,N0],f);lean=lerp(lerp(.0,.32,b),-.14,r)*(1-f);kn=lerp(.55*b,0,r);hd=lerp(lerp(0,.12,b),-.2,r)*(1-f)-.1*f;lk=u<Q.g?[.8,.7]:[1,-.9];st=u<Q.r?'open':'happy';ft=[[lerp(-.12,-.18,b),0,0],[lerp(.14,.24,b),0,0]];
        const an=lerp(-.3,1.7,R),B=g.getTransform();if(u>=Q.g&&u<Q.r)hh=(x,y)=>{const m=GA.Mw.inverse().multiply(g.getTransform()),z=1/GSC;gnTurn(h.i,an,x-.06,y-.12,z);const q=m.transformPoint(new DOMPoint(x-.06,y-.12));KK.hd_=[q.x,q.y,-an]}}}
    if(p==='y'){const Q=KY,o1=I(Q.o,Q.h)*(1-I(Q.c,Q.s0)),dn=I(Q.c,Q.d),ho=I(Q.d,Q.d+.1)*(1-I(Q.s+.1,Q.s+.35)),jy=I(Q.s+.15,Q.s+.5);const f=I(Q.o+.05,Q.o+.28),e=f*(1-I(Q.c+.15,Q.d-.1));lk=[1,lerp(-1,-.45,dn)];hd=-.2-.05*e+.1*dn;lean=-.2*e-.05*ho;st=ho>.5||e>.3?'wide':jy>.5?'happy':bl?'blink':'open';o.wr=Math.max(e,.6*ho)*(1-jy);kn=.95*e+.3*ho;cp=[0,-.1*Math.sin(Math.PI*clamp((t-Q.o-.05)/.3,0,1)),0];H=kkTo_(kkTo_([B0,N0],[[-.4,-.24],[.45,-.28]],ho),[[-.2,-.5],[.5,-.62]],e);if(jy>0)kn=.3*Math.sin(Math.PI*clamp((t-Q.s-.15)/.45,0,1))}
    if(p==='e'||p==='u'||p==='z'){const S={o,st,lk,hd:0,lean:0,kn:0,cp:null,hh:null,nh:null,ft:null,H:null,mo:0};kkSupMan(S);({st,lk,hd,lean,kn,cp,hh,nh,ft,H}=S);o.mo=S.mo;if(S.hf)o.hf=S.hf;if(S.hug)o.hug=true;if(o.ko)ft=null}
    if(KK.po)KK.po({o,t,I,H,set:q=>{({st,lk,hd,lean,kn,cp,hh,nh,ft,H}=Object.assign({st,lk,hd,lean,kn,cp,hh,nh,ft,H},q))}});
    if(H)o.hands=H;if(nh&&nh[2]>.01)o.nh=nh;if(ft)o.ft=ft;if(hh)o.hh=hh;o.st=st;o.lk=lk;o.hd=hd;o.lean=lean;o.kn=kn;if(cp)o.cp=cp;inPx(()=>drawChar(X*u,.1*u,U_,o))},
  // how he gets there: down the ladder with his boots on the uprights, as everywhere in the mine, and a hop to the side
  kkWay=()=>{const p=KK.p,t=KK.t,I=KKI,cl=(a,b)=>clamp((t-a)/(b-a),0,1),G=LDW/GSC;KK.bq=undefined;if(p==='e'||p==='u'||p==='z')return kkSupWay();if(p==='s'){const J=cl(KQ.ey+.06,KQ.ey+.34);KK.x=KMX+.14*J;KK.h=.15*4*J*(1-J);return}if(p==='b'){const Q=KB,a=cl(Q.w0,Q.w1),b=cl(Q.f0,Q.f1),X0=KMX+.14,X1=16.34;KK.h=0;KK.f=t<.08?-1:t<Q.w1+.12?1:-1;KK.x=lerp(lerp(X0,X1,ease(a)*.4+a*.6),KMT,ease(b)*.4+b*.6)-.1*ozE(t,Q.pu-.02,Q.pu+.12)*(1-b);const m=a>0&&a<1?Math.min(1,a*6,(1-a)*6):b>0&&b<1?Math.min(1,b*6,(1-b)*6):0;KK.mw=m;KK.fr=(a<1?KK.x-X0:X1-KK.x)*3.9;return}if(p==='y'){const Q=KY,k=I(Q.o+.05,Q.o+.32)*(1-I(Q.s+.1,Q.s+.5));KK.x=KMT+.2*k;return}if(p==='t'){const h=KK.thr,Q=KTT;KK.x=KMT-(h?.2*ozE(h.u,0,Q.g)*(1-ozE(h.u,Q.r+.04,Q.e)):0);return}if(p!=='c')return;const T0=.1,T1=1.2,T2=1.32,T3=KQ.cd;
    if(t<T1){const k=cl(T0,T1),v=slideV(k-.02);KK.x=KLX;KK.h=lerp(KLH+.9,.02,slideK(k));KK.f=-1;KK.bq={s:KLS(KK.h),q:-.72*I(T1-.2,T1),v,sy:1.03,sp:.45+.08*Math.sin(t*38)*v,L:[-G,-.9],R:[G,-.78]};return}
    if(t<T2){const k=cl(T1,T2);KK.x=KLX;KK.h=.02;KK.bq={s:1,q:-.72,v:-.35*Math.sin(Math.PI*k),sy:lerp(1.03,.86,Math.sin(Math.PI*.5*k)),sx:1+.05*k,sp:.45+.5*k,L:[-G,-.9-.04*k],R:[G,-.78-.04*k]};return}
    if(t<T3){const k=cl(T2,T3),kt=.4;KK.x=lerp(KLX,KMX,k);KK.h=.75*k*(1-k)+.02*(1-k);if(k<kt){const j=k/kt;KK.bq={s:1,q:lerp(-.72,-1,j),sx:1.03-.15*j,sy:lerp(.86,1.03,j),sp:.9*(1-j),r:-.1*ease(j),free:j,L:[lerp(-G,-.6,ease(j)),lerp(-.94,-.62,ease(j))],R:[lerp(G,.5,ease(j)),lerp(-.8,-.42,ease(j))]};return}
      const j=(k-kt)/(1-kt);KK.f=-1;KK.mw=1-j;KK.fr=1.3+.9*j;KK.po=q=>q.set({H:kkTo_([[-.43,-.27],[.6,-.56]],[[-.36,-.195],[.41,-.185]],ease(j)),hd:.05,lk:[.9,.1],lean:.1*(1-j)});return}
    KK.x=KMX;KK.h=0;KK.mw=0;KK.po=t<T3+.3?q=>q.set({kn:.8*Math.sin(Math.PI*cl(T3,T3+.3))}):null},
/* ---- the button: one round one, whose picture says what he has in his hand ---- */
  KIC={ladle:()=>tf(-.62,.62,1.55,()=>ladleArt(.76),-.82),turnip:()=>gnTurn(3,.35,.02,.3,1.75),bowl:()=>tf(0,.45,2.6,()=>bowlArt(0,.5))},
  kkBtn=()=>{const b=$('hzb'),k=kkAsk();if(KK.bk_===k&&KK.bw===b.offsetWidth)return;b.style.display=k?'flex':'none';KK.bk_=k;KK.bw=b.offsetWidth;b.classList.remove('ch');if(!k)return;if(KK.bn!==k)KK.bs=performance.now();KK.bn=k;const w=b.offsetWidth;round(b,w,'gold');const s=[g,K];paintIcon(ensureCv('hzb'),()=>KIC[k](),Math.round(.9*icoPx(w)));[g,K]=s},
  // what the player can do just now
  kkAsk=()=>KK.on&&S.film<.3?KK.p==='w'&&KK.t>.55?'ladle':KK.p==='t'&&!KK.dn?'turnip':KK.p==='u'&&KK.sp<3&&(KK.su===undefined||KK.su>.8)?'bowl':'':'',
  kkPress=()=>{const k=kkAsk();if(!k||performance.now()-(KK.bs||0)<(k==='turnip'&&KK.n?0:300))return;KK.q=1},
  kkDown=(id,x,y)=>{if(x===undefined)return;const b=$('hzb'),r=b.getBoundingClientRect();if(b.style.display==='none'){KK.fs=.7;return}if(Math.hypot(x-r.left-r.width/2,y-r.top-r.height/2)<r.width/2+10){KK.fg=id;b.classList.add('prs');kkPress()}},
  kkUpF=id=>{if(KK.fg===id||id===undefined){KK.fg=null;$('hzb').classList.remove('prs')}},
  kkKey=(e,on)=>{const k=AK[e.code]==='strike'||e.key===' '||e.key==='Enter';if(k&&on&&!e.repeat){if(kkAsk())kkPress();else KK.fs=.7}return k},
/* ---- in which order. kkMid: behind him, kkFront: before him ---- */
  kkMid=(x0,x1)=>{const N=HXf('#b1968c');kkTop();tone(N,0,()=>{if(x0<KHX+1.8)kkHeap();for(const l of KK.pb||[])if(!(l.d>0))kkLump(l);putOwn(kkSp());kkPlugs();kkWater();kkUnder(()=>{g.save();g.translate(KLX,0);putOwn(kkLad());g.restore();/* (what hauls him up hangs in front of the scaffold, as he does) */const hl=KK.p==='z'&&KK.zt>=WZ.ta;if(!hl)kkRope();kkNoses();kkSupMid();if(hl)kkRope();kkSupMid2();kkCrate()})})},
  kkFront=(x0,x1)=>{const Q=KTT,Y1=KPY+.02;
    // a turnip on its way: up out of his hands, over the rim, and in
    for(const f of KK.fly){const k=f.t/Q.F,top=.62,b=2*((f.y0-Y1)+top)+0,x=lerp(f.x0,f.x1,k),h0=-f.y0,h1=-Y1,tp=Math.max(h0,h1)+top,B=2*(tp-h0+Math.sqrt((tp-h0)*(tp-h1))),y=-(h0+B*k-(B-(h1-h0))*k*k),D=()=>gnTurn(f.i,f.a0-k*2.4,x,y,1);if(k>.6){g.save();g.translate(KK.pl,0);const c=new Path2D(),yy=KPY+.03;c.rect(KPX-6,yy-9,12,9);c.ellipse(KPX,yy,.88,.12,0,0,Math.PI);g.clip(c);g.translate(-KK.pl,0);D();g.restore()}else D()}
    kkSupFront();for(const d of KK.dr)cel(CIR(d.x,d.y,d.r),KK.sc>.12?'#d99a50':'#a9c6c6',{sd:.008,lw:.7})},
  // where a point of the cave is on the screen; what he calls up
  kkPt=(x,y)=>{const k=u*GA.z;return[SW/2+(x-GA.cx)*k,SH/2+(y-GA.cy)*k]},
  kkTalk=()=>{kkSnf();const q=KK.say;if(!q||q.t<0)return;const[x,y]=kkPt(KK.x,GLY-1.22);const r=room;g.save();g.setTransform(dpr,0,0,dpr,0,0);K=1;const w=OLW,k=u*GA.z;OLW=clamp(SW/390*2,1.4,2.4);g.globalAlpha=1-ozE(q.t,q.T-.24,q.T);try{/* (to the cook he speaks from beside his nose, over the belly of the kettle: so nothing lies over the cook, their hands, or what flies) */bubble(q.w?x-1.32*k+12:x,q.w?y+.62*k:y,q.s,Math.min(230,SW*.5)*(q.w?.58:q.n?.62:1),q.w?{xMax:x-1.32*k+9}:q.r?{xMin:x-30}:q.l?{xMax:x+34}:{})}finally{OLW=w;K=u;g.restore()}};
