// A sharp eye with real touches: Find the Cheese (v2/?go=oresort), and what it is good for in the mine, the hiding places in the walls.
// node v2/tools/cheese.js      ends with ALL GOOD or the number of things that are wrong; about half a minute
const {chromium}=require('playwright'),path=require('path');
const F='file://'+path.resolve(__dirname,'../index.html');
let bad=0;const ok=(c,s)=>{if(!c){bad++;console.log('WRONG',s)}};
(async()=>{const b=await chromium.launch();
  const open=async(q,w,h)=>{const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:1,hasTouch:true,isMobile:w<1000}),p=await c.newPage();p.on('pageerror',e=>{bad++;console.log('ERROR',e.message)});await p.goto(F+'?test&'+q);await p.waitForFunction(()=>window.__t&&document.fonts.status==='loaded');await p.waitForTimeout(700);p.X=s=>p.evaluate(s=>__t.X(s),s);p.cdp=await c.newCDPSession(p);p.t=(type,L)=>p.cdp.send('Input.dispatchTouchEvent',{type,touchPoints:L.map(([x,y,id])=>({x,y,id:id||0}))});p.tap=async(x,y)=>{await p.t('touchStart',[[x,y]]);await p.waitForTimeout(30);await p.t('touchEnd',[])};return p};
  // ---- the cellar on six screens: enough slabs, all of them free of the sign, of Done and of the three at the table; a tap finds it, a wrong one costs a third
  for(const [w,h] of [[390,844],[320,568],[375,667],[844,390],[667,331],[1280,800]]){const n=w+'x'+h,p=await open('go=oresort',w,h);
    await p.waitForFunction(()=>__t.X("!!mg&&mg.k==='app'&&mg.phase==='play'"),null,{timeout:9000});
    await p.waitForFunction(()=>__t.X("mg.game.ph==='lit'&&!mg.game.hand"),null,{timeout:9000});
    const q=await p.X("(()=>{const G=mg.game,S=G.S.filter(s=>s.ok),c=G.S[G.c],D=document.querySelector('#mgx')||{getBoundingClientRect:()=>({left:0,right:0,top:0,bottom:0})},r=D.getBoundingClientRect();return{n:S.length,small:Math.min(...S.map(s=>2*Math.min(s.w,s.h)))|0,done:S.filter(s=>s.x+s.w>r.left+6&&s.x-s.w<r.right-6&&s.y+s.h>r.top+6&&s.y-s.h<r.bottom-6).length,in:c.ok,x:c.x,y:c.y,on:G.on}})()");
    ok(q.n>=8,n+': slabs it can hide behind: '+q.n);ok(q.small>=36,n+': no slab is too small for a finger: '+q.small);ok(!q.done,n+': slabs under Done: '+q.done);ok(q.in&&!q.on,n+': it is behind one of them');
    await p.tap(q.x,q.y);await p.waitForFunction(()=>__t.X("mg.run>0"),null,{timeout:3000}).catch(()=>{});ok(await p.X('mg.run')>0,n+': found, and he eats');
    await p.waitForFunction(()=>__t.X("mg.game.ph==='lit'&&!mg.game.hand"),null,{timeout:9000});const z=await p.X("(()=>{const G=mg.game,s=G.S.find(s=>s.ok&&s.i!==G.c);return[s.x,s.y,G.b]})()");
    await p.tap(z[0],z[1]);await p.waitForTimeout(160);ok(await p.X("mg.game.ph")==='laugh',n+': behind the wrong one is nothing, and the rat laughs');await p.waitForFunction(()=>__t.X("mg.game.b===1"),null,{timeout:4000}).catch(()=>{});ok(await p.X('mg.game.b')===1,n+': then it is her turn');
    // a turned phone: what was hidden is still hidden
    if(w<h){await p.waitForFunction(()=>__t.X("mg.game.ph==='lit'&&!mg.game.hand"),null,{timeout:9000});await p.setViewportSize({width:h,height:w});await p.waitForTimeout(260);ok(await p.X("(()=>{const G=mg.game;return G.ph!=='lit'||G.S[G.c].ok&&G.S[G.c].gp>0})()"),n+': after the phone is turned the cheese is still behind a slab')}
    await p.context().close()}
  // ---- by rule
  {const p=await open('go=oresort',390,844);await p.waitForFunction(()=>__t.X("mg&&mg.phase==='play'"),null,{timeout:9000});
    const R=await p.evaluate(()=>{const X=__t.X;X('requestAnimationFrame=()=>0;1');return X(`(()=>{const o={},go=()=>{openMini('app');mg.phase='play';mg.cd=0;return mg.game},till=(G,f,T=30)=>{let t=0;while(!f()&&t<T){G.update(1/60,mg);t+=1/60}return t<T};
      const find=(at)=>{const G=go();till(G,()=>G.ph==='lit'&&G.lt_>.06);let n=0;while(G.ck<at&&n++<2000)G.update(1/60,mg);const q=G.S[G.c];G.tap(mg,q.x,q.y);till(G,()=>G.ph==='dark');return G.n};o.bites=[find(0),find(.5),find(.9)];
      // nobody looks: three bites of the rat and breakfast is over
      {const G=go();let d=0;till(G,()=>mg.phase==='over',90);o.none=[G.b,G.n,mg.phase]}
      // the last bite is his: a new cheese
      {const G=go();till(G,()=>G.ph==='lit'&&G.lt_>.06);G.nc=CHZP.C-1;const q=G.S[G.c];G.tap(mg,q.x,q.y);till(G,()=>G.ph==='new');const a=G.n;till(G,()=>G.ph==='dark');o.last=[a,G.nc,G.b,mg.phase]}
      // the last bite is hers although she has had only one: over
      {const G=go();till(G,()=>G.ph==='lit');G.nc=32;till(G,()=>mg.phase==='over',30);o.hers=[G.b,mg.phase]}
      // a tap on nothing, on the table, in the dark: nothing happens
      {const G=go();G.tap(mg,10,10);till(G,()=>G.ph==='dark');G.tap(mg,200,400);till(G,()=>G.ph==='lit');G.update(1/20,mg);G.tap(mg,MW/2,MH-20);o.idle=[G.ph,G.b,!!G.hand]}
      // a hundred finds: never twice running behind the same slab, always behind one that is free, the chink always wide enough to be seen, the breath never too short
      {const G=go();let same=0,out=0,g0=9,T0=9,straight=0;till(G,()=>G.ph==='lit'&&G.lt_>.06);let c=G.c;for(let i=0;i<100;i++){const q=G.S[G.c];if(!q.ok)out++;g0=Math.min(g0,q.gp*G.L.s);T0=Math.min(T0,G.Tb);G.tap(mg,q.x,q.y);till(G,()=>G.ph==='dark');till(G,()=>G.ph==='lit'&&G.lt_>.06);if(G.c===c)same++;c=G.c;G.b=0;}
        o.many=[same,out,+g0.toFixed(2),+T0.toFixed(2),G.f,G.S.filter(q=>q.gp>0).length]}
      return o})()`)});
    ok(R.bites.join()==='3,2,1','early three bites, later two, late one: '+R.bites);ok(R.none[0]===3&&R.none[1]===0&&R.none[2]==='over','whoever does not look: '+R.none);ok(R.last[0]===1&&R.last[1]===0&&R.last[2]===0&&R.last[3]==='play','his last bite brings a new cheese: '+R.last);ok(R.hers[0]===1&&R.hers[1]==='over','her last bite ends it: '+R.hers);ok(R.idle[0]==='lit'&&!R.idle[1]&&!R.idle[2],'a tap on nothing does nothing: '+R.idle);ok(!R.many[0]&&!R.many[1]&&R.many[2]>=1.7&&R.many[3]>=2,'a hundred finds: '+R.many);await p.context().close()}
  // ---- an older save: sorted ores become bites, once
  {const p=await open('go=town',390,844);const o=await p.X("(()=>{const f=JSON.parse(JSON.stringify(freshMeta()));return [f.chz,MEDAL.app.join()]})()");ok(o[0]===1&&o[1]==='15,35,60','a new game counts in bites '+o);await p.context().close()}
  await b.close();console.log(bad?bad+' wrong':'ALL GOOD');process.exit(bad?1:0)})();
