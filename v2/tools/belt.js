// His belt in v2 with real touches: the board in the lift house, the choosing screen in the game, the potion shop, and what is kept when the page closes in the middle of it.
// NODE_PATH=$(npm root -g) node v2/tools/belt.js [P S L M D ...] [--html file]   ends with ALL GOOD or the number of BAD lines
const {chromium}=require('playwright');const path=require('path');const av=process.argv.slice(2),hi=av.indexOf('--html'),SRC=path.resolve(hi>=0?av.splice(hi,2)[1]:path.join(__dirname,'..','index.html'));
const V={P:[390,844],S:[390,664],X:[320,568],L:[844,390],M:[667,331],D:[1440,900]};let bad=0;const say=(ok,...a)=>{if(!ok)bad++;console.log(ok?'ok ':'BAD',...a)};
(async()=>{const br=await chromium.launch();
  const run=async v=>{const [w,h]=V[v],c=await br.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:v!=='D',deviceScaleFactor:1}),p=await c.newPage(),er=[];p.on('pageerror',e=>er.push(e.message+(e.stack||'').split('\n')[1]));
    const open=async q=>{await p.goto('file://'+SRC+'?test'+q);await p.waitForFunction(()=>window.__t);await p.waitForTimeout(700)},X=s=>p.evaluate(s=>__t.X(s),s),W=ms=>p.waitForTimeout(ms),tap=async(x,y)=>{await p.touchscreen.tap(x,y);await W(120)};
    const mid=id=>p.evaluate(id=>{const r=document.getElementById(id).getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]},id),J=async s=>JSON.parse(await X('JSON.stringify('+s+')'));
    // the board on the wall: on the screen, clear of the HUD, the slate, the floor panel, the cage and his words
    await open('&go=lift');await W(700);
    const hot=await J("HOT.map(h=>({x:h.x,y:h.y,w:h.w,h:h.h,k:/ktKit/.test(h.fn+'')}))"),b=hot.find(q=>q.k);say(!!b&&b.x>=0&&b.y>=0&&b.x+b.w<=w&&b.y+b.h<=h,v,'the belt hangs in the lift house',JSON.stringify(b));
    if(b){const over=hot.filter(q=>q!==b&&!q.k&&Math.min(q.x+q.w,b.x+b.w)-Math.max(q.x,b.x)>2&&Math.min(q.y+q.h,b.y+b.h)-Math.max(q.y,b.y)>2);say(!over.length,v,'and lies over no other place',JSON.stringify(over));
      const hud=await p.evaluate(b=>[...document.querySelectorAll('#hl,#hr1,#snd,#back')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&Math.min(r.right,b.x+b.w)-Math.max(r.left,b.x)>1&&Math.min(r.bottom,b.y+b.h)-Math.max(r.top,b.y)>1}).map(e=>e.id),b);say(!hud.length,v,'nor under a button',hud.join());
      say(b.w>=120&&b.h>=40,v,'and is large enough for a finger',Math.round(b.w),Math.round(b.h));
      await tap(b.x+b.w/2,b.y+b.h/2);await W(400);say(await X('!!KT.on&&KT.pads!==1'),v,'a tap on it opens the choosing screen')}
    // a weapon, a Power, a relic by one tap each; Done; all of it is his and saved
    const at=async(k,key)=>{const q=await J(`KT.L.${key?'T':'P'}.map(q=>({k:q.k,key:q.key,i:q.i,x:q.x,y:q.y}))`);return q.find(z=>z.k===k&&(key?z.key===key:!z.i))};
    let q=await at('w','hammer');await tap(q.x,q.y);q=await at('pw');await tap(q.x,q.y);q=await at('pw','wall');await tap(q.x,q.y);const h0=await X('getComputedStyle(document.getElementById("hl")).display');say(h0==='none',v,'the money steps aside while he chooses',h0);
    await X('keys.ArrowRight=1;1');await W(200);say(await X('P.x===P.x&&!!KT.on&&scene==="mine"'),v,'an arrow key moves nobody behind it');await X('keys.ArrowRight=0;1');
    // Try it and back, Done
    await tap(...await mid('kttry'));await W(350);say(await X('!!KT.tr&&!!A.pr&&A.foes.length===2'),v,'Try it: two practice animals');const st=await mid('fst');await p.touchscreen.tap(...st);await W(120);say(await X('!!A.p.sw||A.p.swN>0'),v,'his blow answers in there');
    await tap(...await mid('snd'));await W(700);say(await X('!!SET.on'),v,'the gear opens there too');await X('setShut();1');await W(800);
    await tap(...await mid('abld'));await W(350);say(await X('!!KT.on&&!KT.tr'),v,'Back leads back to the belt');
    await p.setViewportSize({width:h,height:w});await W(350);const in1=await p.evaluate(()=>['wbgo','kttry'].every(i=>{const r=document.getElementById(i).getBoundingClientRect();return r.width>40&&r.left>=0&&r.top>=0&&r.right<=innerWidth&&r.bottom<=innerHeight}));say(in1,v,'a turned phone keeps both buttons on the screen');await p.setViewportSize({width:w,height:h});await W(350);
    await tap(...await mid('wbgo'));await W(450);const r=await J("({kt:KT.on,h:KT.home,sc:scene,room:room&&room.k,w:M.wpn,pe:M.pe,cls:document.body.className,ft:!!FT,A:!!A,mv:getComputedStyle(document.getElementById('fui')).visibility})");
    say(!r.kt&&!r.h&&r.sc==='town'&&r.room==='lift'&&r.w==='hammer'&&r.pe.includes('wall')&&!/kit|try|fgt|fin/.test(r.cls)&&!r.A,v,'Done: back in the lift house with a hammer and a wall',JSON.stringify(r));
    // straight into the mine from there: the fight has just that
    await X("startRun(2);TRP=null;P.run=null;P.x=F.len*.45;window.fw={k:'rat',c:1,el:0,x:P.x+2};M.wd[2]={w:fw,x:fw.x,fl:F.len};CR=null;startFight(fw,0);1");await W(500);say(await X("!!FT&&LO.w==='hammer'&&LO.sp.includes('wall')&&FT.p.pw.every(v=>v===1)"),v,'the next fight has what he chose');await X("FT.foes.forEach(f=>aDmg(f,1e9,{big:1}));1");await W(1500);
    // the potion shop: a bottle goes onto the belt, a page's ribbon too, and a tap on the belt opens the choosing screen at that very place
    await open('&go=potions');await W(500);await X("M.bt='tonic';M.pe=['slam'];1");await W(100);const ho=async re=>(await J(`HOT.map(h=>({x:h.x+h.w/2,y:h.y+h.h/2,f:h.fn+''}))`)).filter(q=>re.test(q.f));
    const pots=await ho(/apTapPot/);await tap(pots[1].x,pots[1].y);await W(600);say(await X("M.bt==='bers'"),v,'a tap on a bottle hangs it on the belt');await tap(pots[1].x,pots[1].y);say(await X("M.bt==='bers'"),v,'another tap leaves it there');
    const seal=(await ho(/apSeal/))[0];await tap(seal.x,seal.y);await W(600);say(await X("M.pe.join()==='slam,fire'"),v,'"Take it" puts the spell on the belt');
    const bl=await ho(/ktKit/);await tap(bl[bl.length-1].x,bl[bl.length-1].y);await W(400);say(await X("KT.on&&KT.k==='pk'"),v,'a tap on the belt opens it at the bottle');
    // the page is closed in the middle of choosing: nothing is lost and nothing of the chamber is saved
    const snap=await J("(s=>({w:s.M.wpn,bt:s.M.bt,pe:s.M.pe,sc:s.scene}))(JSON.parse(JSON.stringify(snap())))");say(snap.bt==='bers'&&snap.pe.length===2&&snap.sc==="town",v,'a save in the middle of it is a good save',JSON.stringify(snap));await tap(...await mid('wbgo'));await W(400);say(await X("room&&room.k==='apoth'&&!KT.home"),v,'Done leads back to the shop');
    if(er.length)say(0,v,'page error',er[0]);await c.close()};
  const L=av.length?av:Object.keys(V),Q=[...L];await Promise.all([0,1].map(async()=>{while(Q.length){const v=Q.shift();try{await run(v)}catch(e){say(0,v,e.message.split('\n')[0])}}}));
  console.log(bad?bad+' BAD':'ALL GOOD');await br.close()})();
