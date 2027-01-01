// Agility with real touches: the old slide (v2/?go=cartrun) and what it is good for in the mine, the stone at an animal's throat.
// node v2/tools/slide.js      ends with ALL GOOD or the number of things that are wrong; about half a minute
const {chromium}=require('playwright'),path=require('path');
const F='file://'+path.resolve(__dirname,'../index.html');
let bad=0;const ok=(c,s)=>{if(!c){bad++;console.log('WRONG',s)}};
(async()=>{const b=await chromium.launch();
  const open=async(q,w,h,init)=>{const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:1,hasTouch:true,isMobile:w<1000}),p=await c.newPage();p.on('pageerror',e=>{bad++;console.log('ERROR',e.message)});if(init)await p.addInitScript(init);await p.goto(F+'?test&'+q);await p.waitForFunction(()=>window.__t&&document.fonts.status==='loaded');await p.waitForTimeout(700);p.X=s=>p.evaluate(s=>__t.X(s),s);p.cdp=await c.newCDPSession(p);p.t=(type,L)=>p.cdp.send('Input.dispatchTouchEvent',{type,touchPoints:L.map(([x,y,id])=>({x,y,id:id||0}))});p.tap=async(x,y)=>{await p.t('touchStart',[[x,y]]);await p.waitForTimeout(30);await p.t('touchEnd',[])};return p};
  // ---- the slide on four screens
  for(const [w,h] of [[390,844],[320,568],[844,390],[1280,800]]){const n=w+'x'+h,p=await open('go=cartrun',w,h);
    await p.waitForFunction(()=>__t.X("!!mg&&mg.k==='agi'"));await p.waitForFunction(()=>__t.X("mg.phase==='play'"),null,{timeout:6000});
    ok(await p.X('mg.game.st===1&&mg.game.l===1'),n+': he begins in the middle hollow with his straw');
    await p.X('mg.game.rows=[];mg.game.nx=99;0');await p.tap(w*.2,h*.6);await p.waitForTimeout(260);ok(await p.X('mg.game.l')===0,n+': a tap on the left takes him left');
    await p.tap(w*.2,h*.6);await p.waitForTimeout(260);ok(await p.X('mg.game.l')===0,n+': at the edge he stays on the slide');
    await p.tap(w*.8,h*.6);await p.waitForTimeout(260);await p.tap(w*.8,h*.6);await p.waitForTimeout(260);ok(await p.X('mg.game.l')===2,n+': two taps on the right take him to the right-hand hollow');
    // two fingers at once: both count, nothing sticks
    await p.t('touchStart',[[w*.2,h*.6,1],[w*.25,h*.7,2]]);await p.waitForTimeout(40);await p.t('touchEnd',[]);await p.waitForTimeout(300);ok((await p.X('mg.game.l'))<2,n+': a tap with two fingers');
    // the bubble of the trainer never lies over him on a screen that lies on its side
    if(w>h)ok(await p.X("(()=>{const L=mg.game.L;return Math.max(120,sldX(L,0)-2.3*L.lw)+130<=sldX(L,0)-.3*L.lw||L.w>=1000})()"),n+': the words beside the slide');
    await p.context().close()}
  // ---- by rule: early, late, in time, both crashes, the King's three
  {const p=await open('go=cartrun',390,844);await p.waitForFunction(()=>__t.X("mg&&mg.phase==='play'"),null,{timeout:9000});
    const R=await p.evaluate(()=>{const X=__t.X;X('window.__raf=requestAnimationFrame;requestAnimationFrame=()=>0;1');return X(`(()=>{const o={};const go=()=>{openMini('agi');mg.phase='play';mg.cd=0;const G=mg.game;G.L=sldLay(MW,MH);G.rows=[];G.nx=1e9;for(let i=0;i<30;i++)G.update(1/60,mg);return G};
      const ride=(k,l,at,side,s)=>{const G=go(),m=mg;G.rows=[{k,l,d:5,ap:1,v:0,s}];let t=0,done=0;while(G.rows.length&&t<6&&G.fin===undefined){const r=G.rows[0],tau=(r.d-SLDP.rc)/Math.max(.5,G.v);if(!done&&tau<=at){done=1;G.tap(m,side<0?0:MW)}G.update(1/60,m);t+=1/60}return[G.n,G.st,G.fin!==undefined]};
      o.t=ride('rat',1,.12,-1);o.e=ride('rat',1,.7,-1);o.l=ride('rat',1,-9,-1);
      const G=go(),m=mg;G.rows=[{k:'rat',l:1,d:3,ap:1,v:0}];let n=0;while(G.st&&n++<300)G.update(1/60,m);o.b1=[G.st,G.fin!==undefined];for(let i=0;i<90;i++)G.update(1/60,m);G.rows=[{k:'mole',l:G.l,d:3,ap:1,v:0}];n=0;while(G.fin===undefined&&n++<300)G.update(1/60,m);o.b2=[G.fin!==undefined,m.phase];return o})()`)});
    ok(R.t[0]===1&&R.t[1]===1,'in the last moment he has the apple: '+R.t);ok(R.e[0]===0&&R.e[1]===1,'too early: safe, no apple: '+R.e);ok(R.l[1]===0,'not at all: the straw is gone: '+R.l);ok(R.b1[0]===0&&!R.b1[1],'the first boulder only costs the straw');ok(R.b2[0],'the second one ends the ride');await p.context().close()}
  // ---- a fresh boulder out of the roof: it lands in time to get out of its way, early in a ride and late, it has nothing on it, and one way is always free
  {const p=await open('go=cartrun',390,844);await p.waitForFunction(()=>__t.X("mg&&mg.phase==='play'"),null,{timeout:9000});
    const R=await p.evaluate(()=>{const X=__t.X;X('requestAnimationFrame=()=>0;1');return X(`(()=>{const o={};const go=(tt,ro)=>{openMini('agi');mg.phase='play';mg.cd=0;const G=mg.game;G.L=sldLay(MW,MH);G.rows=[];G.nx=1e9;G.ro=ro;G.t=1;G.tt=tt;G.sg=1;return G};
      for(const [n,tt] of [['slow',0],['fast',70]]){const G=go(tt,20),m=mg;G.rows=[{k:'mole',l:1,d:G.L.far,ap:0,v:0,raw:2,f:-1}];let t=0,land=0;while(G.rows.length&&G.rows[0].raw===2&&t<6){G.update(1/120,m);t+=1/120}land=(G.rows[0].d-SLDP.rc)/G.v;const q=[t<6,G.st,G.rows[0].raw,+land.toFixed(3)];G.tap(m,0);for(let i=0;i<240;i++)G.update(1/120,m);q.push(G.st,G.fin===undefined);o[n]=q}
      const G=go(0,20),m=mg;G.rows=[{k:'mole',l:1,d:G.L.far,ap:0,v:0,raw:2,f:-1}];for(let i=0;i<900;i++)G.update(1/120,m);o.stay=[G.st,G.fin===undefined];
      // two thousand rows: nothing on a fresh one, and never all three hollows shut at once
      let raw=0,bad=0,ap=0;const H=go(30,4);for(let i=0;i<2000;i++){H.rows=[];H.l=i%3;H.way=99;H.row(9,m);raw+=H.rows.filter(r=>r.raw).length;ap+=H.rows.filter(r=>r.raw&&r.ap).length;if(![0,1,2].some(z=>!H.rows.some(r=>!sldFree(r,z))))bad++}o.many=[raw,ap,bad];return o})()`)});
    for(const n of ['slow','fast']){const q=R[n];ok(q[0]&&q[1]===1&&q[2]===1,'a fresh boulder comes down ('+n+'): '+q);ok(q[3]>.25,'there is time to get out of its way ('+n+'): '+q[3]+' s');ok(q[4]===1&&q[5],'whoever moves when it has landed is safe ('+n+'): '+q)}
    ok(R.stay[0]===0&&R.stay[1],'whoever stays before a fresh boulder loses his straw: '+R.stay);ok(R.many[0]>120&&R.many[1]===0&&R.many[2]===0,'two thousand rows: fresh ones, apples on them, rows without a way: '+R.many);await p.context().close()}
  // ---- an older save: metres become apples, once
  {const p=await open('go=town',390,844);const o=await p.X("(()=>{const f=JSON.parse(JSON.stringify(freshMeta()));return [f.sld,MEDAL.agi.join()]})()");ok(o[0]===1&&o[1]==='5,15,30','a new game counts in apples '+o);await p.context().close()}
  // ---- in the mine: the window by the best ride, toward and away, tired ones, the King, the beard
  {const p=await open('go=fight&vs=rats&bare=1',390,844);
    const R=await p.evaluate(()=>{const X=__t.X;X('window.requestAnimationFrame=()=>0;mSay=()=>{};1');return X(`(()=>{const o={},st=(k,a,best,at,dir,hp=1)=>{fightOff();M.brd=[];M.mgBest.agi=best;startFight({k,c:1,x:P.x+2});const f=FT.foes[0],p=FT.p;FT.hold=0;f.hp=f.max*hp;f.open=f.stun=0;for(let i=0;i<40;i++){FT.hold=1;f.st='walk';f.t=0;f.atk=f.zone=null;f.x=p.x+1.45*p.face;f.gr=0;fightUpd(1/60)}FT.hold=0;p.rc=3;p.roll=null;p.max=p.hp=1e5;const w=[...AEN[k].atk,...(AEN[k].bare||[])].find(q=>q.k===a);f.x=p.x+p.face*(w.min||(w.in?1.5:1.25));f.face=-p.face;aWind(f,w);let t=0,r=0;for(let i=0;i<400&&t<f.windT+1.4;i++){if(!r&&t>=f.windT-at){r=1;p.face=Math.sign(f.x-p.x)*dir;aRoll()}fightUpd(1/200);t+=1/200}return[f.jw,f.jwF||0,(M.brd||[]).length,FT.perfN||0]};
      o.late=st('rat','bite',0,.03,1);o.soon=st('rat','bite',0,.12,1);o.five=st('rat','bite',5,.12,1);o.away=st('rat','bite',30,.03,-1);o.tired=st('rat','bite',30,.03,1,.4);o.mole0=st('brute','swipe',5,.12,1);o.mole=st('brute','swipe',15,.12,1);o.king0=st('king','pound',15,.12,1);o.king=st('king','pound',30,.12,1);o.kingS=st('king','swipe',30,.05,1);o.shiv=jwFor({},'shiver',0);o.first=jwFor({tut:1},'rat',0);
      // in his pocket even after a lost fight
      const g0=M.gems;M.brd=[3,4];fightOff();P.mv=false;P.st=1;for(let i=0;i<240;i++)brdTick(1/60);o.pay=[M.gems-g0,M.brd.length];return o})()`)});
    const eq=(k,v,s)=>ok(JSON.stringify(R[k])===JSON.stringify(v),s+': '+JSON.stringify(R[k]));
    eq('late',[0,1,1,1],'an untrained hand, in the very last moment');eq('soon',[1,0,0,1],'an untrained hand, a little sooner: a tuft');eq('five',[0,1,1,1],'the same after five apples');eq('away',[1,0,0,1],'rolled away: only a perfect roll');eq('tired',[0,0,0,1],'a half beaten one has swallowed its stone');eq('mole0',[1,0,0,1],'a mole after five apples');eq('mole',[0,1,1,1],'a mole after fifteen');eq('king0',[5,0,0,1],'the King after fifteen');eq('king',[4,1,1,1],'the King after thirty: one of five');eq('kingS',[5,0,0,1],'the King only when he comes down with both paws');eq('shiv',0,'the Shiver Mole wears none');eq('first',0,'the very first rat wears none');eq('pay',[7,0],'what is in his beard is his');await p.context().close()}
  // ---- an animal that notices it is losing swallows its stone, once, and the King never does
  {const p=await open('go=fight&vs=rats&bare=1',390,844);
    const R=await p.evaluate(()=>{const X=__t.X;X('window.requestAnimationFrame=()=>0;mSay=()=>{};1');return X(`(()=>{const o={};for(const k of ['rat','pack','cheese','brute','king']){fightOff();startFight({k,c:1,x:P.x+2});const f=FT.foes[0],p=FT.p;FT.hold=1;for(let i=0;i<90;i++)actStep(1/60);p.max=p.hp=1e9;const a=f.jw;for(let i=0;i<120;i++)actStep(1/60);const b=f.jw;f.hp=f.max*.45;f.st='walk';let t=0,g=-1;for(let i=0;i<300;i++){actStep(1/60);t+=1/60;if(g<0&&f.jw<a)g=t}o[k]=[a,b,f.jw,+g.toFixed(2),f.dead?1:0]}return o})()`)});
    for(const k of ['rat','pack','cheese','brute']){const q=R[k];ok(q[0]===1&&q[1]===1&&q[2]===0&&q[3]>.5&&q[3]<3.2,'it swallows its stone once it is losing ('+k+'): '+q)}ok(R.king[0]===5&&R.king[2]===5,'the King keeps his five: '+R.king);await p.context().close()}
  await b.close();console.log(bad?bad+' wrong':'ALL GOOD');process.exit(bad?1:0)})();
