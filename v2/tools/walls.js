// The hiding places in the walls of the mine, with real touches: a stone that is pulled out, an old place full of earth, a stone that sits tight, a false trail and the rat that runs to save its gems, the owner who comes home.
// node v2/tools/walls.js      ends with ALL GOOD or the number of things that are wrong; about a minute
const {chromium}=require('playwright'),path=require('path');
const F='file://'+path.resolve(__dirname,'../index.html');
let bad=0;const ok=(c,s)=>{if(!c){bad++;console.log('WRONG',s)}};
(async()=>{const b=await chromium.launch();
  const open=async(q,w,h)=>{const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:1,hasTouch:true,isMobile:w<1000}),p=await c.newPage();p.on('pageerror',e=>{bad++;console.log('ERROR',w+'x'+h,e.message)});await p.goto(F+'?test&'+q);await p.waitForFunction(()=>window.__t&&document.fonts.status==='loaded');await p.waitForTimeout(700);p.X=s=>p.evaluate(s=>__t.X(s),s);p.cdp=await c.newCDPSession(p);p.t=(type,L)=>p.cdp.send('Input.dispatchTouchEvent',{type,touchPoints:L.map(([x,y,id])=>({x,y,id:id||0}))});p.tap=async(x,y)=>{await p.t('touchStart',[[x,y]]);await p.waitForTimeout(30);await p.t('touchEnd',[])};
    p.until=(s,T=6000)=>p.waitForFunction(s=>__t.X(s),s,{timeout:T}).then(()=>1,()=>0);
    // a floor with nobody on it; L: what is hidden where; he stands dx beside the stone i
    p.floor=async(D,L,i,dx,o='')=>{await p.evaluate(D=>__t.tMine(D),D);await p.waitForTimeout(500);return p.X(`(()=>{window.__calm=1;P.calm=performance.now()+1e9;ASKN=1e18;TSAY=null;TKT=1e18;CR=null;const q=wdOf(F.D);q.w=null;q.T=1e9;F.own=null;F.gst=[];F.grb=[];GLN=null;M.hd[F.D]=${JSON.stringify(L)};const S=wallPlan().gs;P.x=S[${i}][0]+${dx};P.face=${dx>0?-1:1};P.mv=0;M.brd=[];${o};camX=clamp(P.x-VW/2,0,Math.max(0,F.len-VW));return S.length})()`)};
    // where a stone is on the screen now, and whether anything of the page lies over it
    p.at=i=>p.X(`(()=>{const q=wallPlan().gs[${i}],x=(q[0]-camX)*U,y=GY-q[1]*U,e=document.elementFromPoint(x,y);return{x,y,r:q[2]*U,top:!e||e.tagName==='CANVAS',id:e&&(e.id||e.className)}})()`);return p};
  for(const [w,h] of [[390,844],[320,568],[844,390],[1280,800]]){const n=w+'x'+h,p=await open('go=mine',w,h);
    // ---- a handful of gems behind a stone: a tap on it, and he has them
    await p.floor(3,[{i:0,k:'rat',v:1,a:.1,t:.1},{i:2,k:'brute',v:0,a:3,t:.03}],0,.9);await p.waitForTimeout(250);
    let q=await p.at(0),g=await p.X('M.gems');ok(q.top,n+': the stone is free on the screen, and not '+q.id);const e=w>600?0:15;/* a finger lands beside it: the stone is small, the place that takes the press is not */
    await p.tap(q.x-e,q.y+e);ok(await p.until("!!GLN&&GLN.ph==='p'",2500),n+': he steps under it');ok(await p.until("!GLN",7000),n+': and is done with it');
    let s=await p.X("[glnL(3)[0].op,M.gems,P.x]");ok(s[0]===1&&s[1]>g,n+': the place is open and the gems are his: '+s+' before '+g);
    // a second tap on the open hole does nothing
    await p.tap(q.x,q.y);await p.waitForTimeout(250);ok(!(await p.X('!!GLN')),n+': an open hole is no button');
    // ---- an old place: earth, no gems
    await p.floor(3,[{i:0,k:'rat',v:0,a:3,t:.1}],0,-.9);await p.waitForTimeout(250);q=await p.at(0);g=await p.X('M.gems');await p.tap(q.x,q.y);await p.until("!!GLN",1500);ok(await p.until("!GLN",7000),n+': earth, and he is done');s=await p.X("[glnL(3)[0].op,M.gems,(F.gst||[]).some(q=>q.e)]");ok(s[0]===1&&s[1]===g&&s[2],n+': earth on his boots and no gems: '+s);
    // ---- a stone that sits tight
    await p.floor(3,[],0,.9);await p.waitForTimeout(250);q=await p.at(0);await p.tap(q.x,q.y);ok(await p.until("!!GLN&&GLN.no===1",1500),n+': any stone can be tried');ok(await p.until("!GLN",7000),n+': and he gives up');ok((await p.X("M.hd[3].length"))===0,n+': nothing has been opened');
    // ---- an arrow in the middle of it: he walks at once and the gems stay behind the stone
    await p.floor(3,[{i:0,k:'rat',v:1,a:.1,t:.1}],0,.9);await p.waitForTimeout(250);q=await p.at(0);g=await p.X('M.gems');await p.tap(q.x,q.y);await p.until("!!GLN&&GLN.ph==='p'&&GLN.t>.3",2500);
    const a=await p.evaluate(()=>{const r=document.querySelector('#mvR').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]});const x0=await p.X('P.x');await p.t('touchStart',[a]);await p.waitForTimeout(420);const x1=await p.X('P.x');await p.t('touchEnd',[]);ok(x1-x0>.6&&!(await p.X('!!GLN')),n+': an arrow walks him away at once: '+(x1-x0).toFixed(2));s=await p.X("[glnL(3)[0].op|0,M.gems]");ok(!s[0]&&s[1]===g,n+': and the place is still shut: '+s);
    // an arrow after the stone has fallen: the gems are his all the same
    await p.floor(3,[{i:0,k:'rat',v:1,a:.1,t:.1}],0,.9);await p.waitForTimeout(250);q=await p.at(0);g=await p.X('M.gems');await p.tap(q.x,q.y);await p.until("!!GLN&&GLN.ph==='p'&&GLN.t>1.7",4000);await p.t('touchStart',[a]);await p.waitForTimeout(300);await p.t('touchEnd',[]);s=await p.X("[glnL(3)[0].op|0,M.gems,!!GLN]");ok(s[0]===1&&s[1]>g&&!s[2],n+': an arrow after the stone has fallen loses nothing: '+s+' before '+g);
    // ---- a tap on a stone too far away: he stays, the arrow bounces
    await p.floor(3,[{i:1,k:'rat',v:1,a:3.1,t:.1}],1,w>600?-3:-2.1);await p.waitForTimeout(900);q=await p.at(1);const y0=await p.X('P.x');await p.tap(q.x,q.y);await p.waitForTimeout(400);s=await p.X('[P.x,!!GLN,wallPlan().gs[1][0]]');ok(Math.abs(s[0]-y0)<.02&&!s[1],n+': a tap far away never walks him there: '+y0+' '+s);
    await p.context().close()}
  // ---- a knock at the wrong stone is heard: a rat further off has cleared out its place by the time he gets there, a mole takes it in from behind, a rat he can see comes running
  {const p=await open('go=mine',390,844),n='a wrong knock';
    await p.floor(3,[{i:2,k:'rat',v:1,a:.1,t:.1}],0,.9);await p.waitForTimeout(250);let q=await p.at(0);await p.tap(q.x,q.y);ok(await p.until("!!GLN&&GLN.no===1",1500),n+': he tries a tight one');await p.until("!GLN",7000);let s=await p.X("(h=>[h.op|0,h.v,h.wr,F.gst.length])(glnIn(3,2))");ok(s+''==='1,0,2,1',n+': the rat far off has fetched its gems, the stone lies there: '+s);
    await p.X("P.x=wallPlan().gs[2][0]-.5;SAY=null;1");ok(await p.until("!!SAY&&/heard me/.test(JSON.stringify(SAY))",2500),n+': and he says why');
    await p.floor(3,[{i:1,k:'brute',v:1,a:3.1,t:.04}],0,.9);await p.waitForTimeout(250);q=await p.at(0);await p.tap(q.x,q.y);ok(await p.until("glnIn(3,1).v===0",5000),n+': the mole takes its gems in from behind');s=await p.X("(h=>[h.op|0,h.v])(glnIn(3,1))");ok(s+''==='0,0',n+': and the stone stays in its place: '+s);
    await p.floor(3,[{i:1,k:'rat',v:1,a:3.1,t:-.1}],0,.9,'P.calm=0;window.__calm=0');await p.waitForTimeout(250);q=await p.at(0);await p.tap(q.x,q.y);ok(await p.until("!!CR&&!!CR.w.sav",5000),n+': a rat he can see comes running');
    await p.floor(3,[{i:1,k:'rat',v:1,a:3.1,t:.1},{i:0,k:'rat',v:1,a:.1,t:.1}],0,.9);await p.waitForTimeout(250);q=await p.at(0);await p.tap(q.x,q.y);await p.until("!!GLN",1500);await p.until("!GLN",7000);ok((await p.X("glnIn(3,1).v"))===1,n+': the right stone at once, and nobody hears a thing');
    // the boulder over a fight comes down by itself when it is won, never on his head, and its heart is the block of ore
    for(const dx of [.9,0,-.9]){await p.floor(3,[],0,.9);const r=await p.X(`(()=>{window.__frz=0;F.chunk=null;F.rocks=[];P.x=10;CR=null;startFight({k:'rat',c:1,x:11.2},0);let n=0,near=9;for(;FT&&n<1500;n++){if(n===50){FT.p.x=FT.rock.x+${dx};FT.foes.forEach(f=>{f.sh=0;aDmg(f,1e9,{big:1})})}const k=FT.rock;fightUpd(1/60);if(FT&&k.hit)near=Math.min(near,Math.abs(FT.p.x-rockX(k,1)))}return[n,!!FT,!!F.chunk,+near.toFixed(2),F.chunk?+Math.abs(F.chunk.x-P.x).toFixed(2):9]})()`);ok(!r[1]&&r[2]&&r[3]>.75&&r[4]>.5&&r[4]<4,'the boulder after a fight, he stands '+dx+' beside it: '+r)}
    await p.context().close()}
  // ---- the false trail: the rat comes, tears its real place open and is off; or he is there first
  for(const [w,h] of [[390,844],[844,390]]){const n=w+'x'+h,p=await open('go=mine',w,h);
    const trap=async(i,j,o)=>{await p.floor(3,[{i,k:'rat',v:0,a:.1,t:.1,b:1},{i:j,k:'rat',v:1,a:3.1,t:-.1}],i,.8,'window.__calm=0;P.calm=0;M.hp_=0;'+(o||''));await p.waitForTimeout(250);const q=await p.at(i);await p.tap(q.x,q.y)};
    await trap(0,1);ok(await p.until("!!CR&&!!CR.w.sav",6000),n+': the earth comes down and the rat comes running');ok(await p.until("!!CR&&!!CR.w.sav&&CR.w.sav.s===3",9000),n+': it has everything in its cheeks');ok(await p.until("!CR||!CR.w||!CR.w.sav",6000),n+': and is gone');
    let s=await p.X("[glnIn(3,1).op|0,glnIn(3,1).v,(F.grb||[]).length,!!FT,!!GLN]");ok(s[0]===1&&!s[1]&&!s[2]&&!s[3],n+': its place is empty, nothing lies about, no fight: '+s);
    // he runs: whoever gets to it while it stuffs its cheeks has a fight, and what it spits out is his
    await trap(0,1);await p.until("!!CR&&!!CR.w.sav&&CR.w.sav.s===1&&CR.w.sav.t>.6",9000);const a=await p.evaluate(()=>{const r=document.querySelector(__t.X("wallPlan().gs[1][0]>P.x")?'#mvR':'#mvL').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]});await p.t('touchStart',[a]);const f=await p.until("!!FT",3500);await p.t('touchEnd',[]);ok(f,n+': he reaches it in time, and it turns on him');
    if(f){const g=await p.X('M.gems');ok((await p.X("(F.grb||[]).filter(z=>!z.in).length"))===3,n+': it has spat everything out');await p.X("FT.foes.forEach(f=>{f.hp=1});FT.A?0:0;1");for(let k=0;k<40&&await p.X('!!FT');k++){await p.evaluate(()=>{const r=document.querySelector('#fst').getBoundingClientRect();window.__q=[r.left+r.width/2,r.top+r.height/2]});const z=await p.evaluate(()=>window.__q);await p.tap(...z);await p.waitForTimeout(220);await p.X("FT&&FT.foes.forEach(f=>{f.hp=Math.min(f.hp,1)});1")}
      ok(!(await p.X('!!FT')),n+': the rat is beaten');await p.X("(()=>{const L=F.grb||[];if(L.length){const X=L.reduce((a,z)=>a+z.x,0)/L.length;if(Math.abs(X-P.x)>1.1)P.x=X-.7}return 1})()");ok(await p.until("!(F.grb||[]).length&&!GLN",9000),n+': he picks up what it has spat out');ok((await p.X('M.gems'))>g,n+': and it is his')}
    // he finds the real place first: the rat comes too late
    await p.context().close()}
  // ---- by rule: what hides where, over many floors
  {const p=await open('go=mine',390,844);const R=await p.X(`(()=>{const o={bad:0,two:0,trap:0,far:0,full:0,n:0,big:0,low:0};M.deep=10;for(let D=1;D<=10;D++){startRun(D);o.low+=wallPlan().gs.filter(q=>q[1]<1.3||q[1]>1.6).length;for(let k=0;k<300;k++){M.hdT=1e9;glnFill(D);const L=M.hd[D],W=wallPlan().gs;o.n++;const I=L.map(h=>h.i);if(new Set(I).size!==I.length)o.two++;if(L.some(h=>!W[h.i]))o.bad++;const f=L.filter(h=>h.v>0&&!h.op);if(f.length>1)o.full++;if(D===1&&f.length)o.full++;if(f.some(h=>h.v===3))o.big++;const b=L.filter(h=>h.b);if(b.length){o.trap++;if(b.length>1||b[0].v||!f.some(h=>h.k==='rat'&&glnNr(W[h.i],W[b[0].i])))o.far++}if(f.length&&Math.random()<.5)f[0].op=1}}return o})()`);
    ok(!R.bad&&!R.two&&!R.far&&!R.full,'hiding places by rule: '+JSON.stringify(R));ok(R.trap>20,'a false trail now and then: '+R.trap);ok(!R.low,'all of them within reach of his tool: '+R.low);ok(R.big>0&&R.big<R.n*.03,'one as big as his fist is rare: '+R.big+' of '+R.n);
    // up and down the ladder for five minutes: no more than two fresh ones, however quickly he changes floors
    const Q=await p.X(`(()=>{let n=0;M.hdN=0;M.hdT=0;for(let t=0;t<300;t+=6){const D=2+(t/6|0)%8;startRun(D);glnFill(D);M.hdT+=6;const f=M.hd[D].filter(h=>h.v>0&&!h.op);n+=f.length;f.forEach(h=>{h.op=1})}return n})()`);ok(Q<=10,'running up and down the ladder brings nothing: '+Q);
    const V=await p.X(`(()=>{const a=[0,0,0,0];for(let i=0;i<4000;i++)for(let v=1;v<4;v++)a[v]+=glnWorth(v)/glnUnit()/4000;return a.map(x=>+x.toFixed(2))})()`);ok(V[1]>.9&&V[1]<1.3&&V[2]>3&&V[2]<4.5&&V[3]>24&&V[3]<32,'what lies in them, in moles: '+V);
    await p.context().close()}
  await b.close();console.log(bad?bad+' WRONG':'ALL GOOD')})();
