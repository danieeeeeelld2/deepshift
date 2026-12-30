// The breath of the giant, with real fingers and at its own speed (start/?go=breath): one blow, and the King is beaten; he heaves himself up, turns away and digs himself in, his crown rides off, a block of ore stays, the plank with the skulls comes off the sign, and the miner says
// nothing until he is gone; nobody climbs down over him, but an arrow is a walk all the while. Then the lanterns lean toward the open way and swing back, he says once who it is, deeper down they lean further and one hears the pan (a line of its own, once), a heavy blow makes them
// twitch and hang still, up on floor 4 they stir a little, and in the room and on the street nothing of it runs on. V2 without the opening: the King goes the same way, and no lantern moves. Nothing is written into the browser.
//   node start/tools/breath.js [part of a screen's name] [--url http://…/start/]      four screens, two minutes; nothing else should run beside it
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const A=process.argv.slice(2),ui=A.indexOf('--url'),URL_=ui<0?null:A.splice(ui,2)[1],part=A[0]||'',root=process.env.ROOT||path.join(__dirname,'..','..');
const TYPE={html:'text/html',js:'text/javascript',webp:'image/webp',mp3:'audio/mpeg',png:'image/png',woff2:'font/woff2'};
let bad=0;const say=(ok,...a)=>{if(!ok)bad++;console.log(ok?'ok ':'BAD',...a)};
const VIEWS={upright:[390,844,1],lying:[844,390,1],narrow:[320,568,1],computer:[1440,900,0]};
(async()=>{let srv=null,url=URL_;if(!url){srv=http.createServer((q,r)=>{let f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':TYPE[f.split('.').pop()]||'application/octet-stream'});r.end(b)})}).listen(0,'127.0.0.1');await new Promise(s=>srv.once('listening',s));url=`http://127.0.0.1:${srv.address().port}/start/`}
  const br=await chromium.launch({args:['--autoplay-policy=user-gesture-required']}),V2=url.replace(/start\/$/,'v2/');
  const one=async([name,[W,H,touch]])=>{const ctx=await br.newContext({viewport:{width:W,height:H},hasTouch:!!touch,isMobile:!!touch,deviceScaleFactor:1}),p=await ctx.newPage(),errs=[];
    p.on('pageerror',e=>{errs.push(e.message);if(process.env.STK)console.log(name,e.stack.slice(0,900))});p.on('response',r=>{if(r.status()>=400)errs.push(r.status()+' '+r.url().split('/').pop())});
    try{const cdp=await ctx.newCDPSession(p),T=(type,...pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y,id])=>({x,y,id:+id||0}))}),X=c=>p.evaluate(c=>__t.X(c),c),w=ms=>p.waitForTimeout(ms);
      const till=(c,s=20)=>p.evaluate(([c,s])=>new Promise(r=>{const t=performance.now(),f=()=>{let k=0;try{k=__t.X(c)}catch(e){}k?r(1):performance.now()-t>s*1000?r(0):requestAnimationFrame(f)};f()}),[c,s]);
      const mid=s=>p.evaluate(s=>{const e=document.querySelector(s);if(!e||!e.getClientRects().length||getComputedStyle(e).visibility==='hidden'||e.closest('.hide'))return null;const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,e.textContent]},s);
      const tap=async(x,y,ms=60)=>{if(touch){await T('touchStart',[x,y]);await w(ms);await T('touchEnd')}else{await p.mouse.move(x,y);await p.mouse.down();await w(ms);await p.mouse.up()}};
      const strike=async ms=>{if(touch){const q=await mid('#fst');await tap(q[0],q[1],ms)}else{await p.keyboard.down('KeyJ');await w(ms);await p.keyboard.up('KeyJ')}};
      const hold=async d=>{if(touch)await T('touchStart',await mid(d>0?'#mvR':'#mvL'));else await p.keyboard.down(d>0?'ArrowRight':'ArrowLeft')},off=async d=>{if(touch)await T('touchEnd');else await p.keyboard.up(d>0?'ArrowRight':'ArrowLeft')};
      const open=async q=>{await p.goto(q);await p.waitForFunction(()=>window.__t&&__t.X('!!P&&U>9'),null,{timeout:40000});await p.evaluate(()=>{const b=document.getElementById('tst');if(b)b.remove()});
        /* what he says and which sounds there are, noted down */await X('window.__say=[];window.__snd=[];{const a=mSay,b=snd;mSay=(s,...r)=>{__say.push(s);return a(s,...r)};snd=(k,...r)=>{__snd.push(k);return b(k,...r)}};1')};
      const lean=async(s=8.5)=>p.evaluate(s=>new Promise(r=>{const t=performance.now();let lo=9,hi=-9;const f=()=>{const a=__t.X('(b=>b?zgOf(b.lx??b.x):0)(F.beams.find(b=>b.lamp))');lo=Math.min(lo,a);hi=Math.max(hi,a);performance.now()-t>s*1000?r(+(hi-lo).toFixed(3)):requestAnimationFrame(f)};f()}),s);
      const beat=async()=>{await w(700);for(let i=0;i<14&&await X('!!FT&&FT.foes.some(f=>f.k==="king"&&!f.dead)');i++){await strike(50);await w(420)}};
      await open(url+'?test&go=breath');say(await X('scene==="mine"&&F.D===5&&!!FT&&FT.foes[0].k==="king"&&!gdUp(5)'),name,'floor 5: the King stands before him');say(await X('!zgOn()&&zgOf(F.beams[0].x)===0'),name,'no lantern moves yet');
      await beat();say(await till('!!KGO',8),name,'one or a few plain blows, and he is beaten');await X('__say.length=0;1');
      say(await till('KGO&&KGO.t>1&&KGO.t<1.6',4)&&await X('!FT'),name,'he gets up again');
      // a tap on the ladder now: not over him
      await X('ladderTo(1);1');say(await X('!TRP&&F.D===5'),name,'nobody climbs down over him');
      // an arrow is a walk all the while
      {const d=await X('P.x>KGO.f.x?1:-1'),x0=await X('P.x');await hold(d);await w(420);const x1=await X('P.x');await off(d);say(Math.abs(x1-x0)>.35,name,'an arrow is a walk while he goes',(x1-x0).toFixed(2))}
      say(await till('KGO&&KGO.t>KGT.dg+.6',4)&&await X('!!F.chunk'),name,'he has thrown a block of ore out of the ground');say(await X('__say.length===0'),name,'the miner says nothing until he is gone',await X('__say.join(" | ")'));
      say(await till('KGP&&KGP.F===F&&KGP.ph==="l"&&KGP.k===1',5),name,'the plank with the skulls has come down and leans there');say(await till('kgoK()>=1',3)&&await X('gdUp(5)&&!sealed(5)'),name,'the way down is open');
      say(await till('!KGO',14),name,'he and his crown are out of the picture');
      // he breathes
      await X('P.x=F.gate.x+1.2;P.calm=1e9;1');const a5=await lean();say(a5>.12&&a5<.4,name,'the lanterns lean and swing back',a5);say(await X('__snd.includes("kinS")'),name,'and one hears him breathe out');
      say(await till('__say.some(s=>/giant, breathing/.test(s))',26),name,'he says who it is',await X('__say.join(" | ").slice(0,200)'));
      // down to floor 6, with the button that is really there
      let b=null;for(let i=0;i<60&&!b;i++){b=await mid('#panel [data-a=buyfl]');if(!b){if(i===20)await X('P.x=F.gate.x+.9;P.st=1;1');await w(150)}}say(!!b,name,'the button for the way down',b&&b[2]);if(b){await w(450);b=await mid('#panel [data-a=buyfl]')||b;await tap(b[0],b[1])}say(await till('F.D===6&&!TRP',8),name,'floor 6');
      await X('{const q=wdOf(F.D);if(q){q.w=null;q.T=1e9}CR=null}ZG.pt=.2;__snd.length=0;1');const a6=await lean(8.2);say(a6>a5*.95,name,'here they lean at least as far',a6);say(await X('__snd.filter(k=>k==="dpot").length>=4'),name,'and one hears the pan');say(await till('__say.some(s=>/That.s the cook/.test(s))',34),name,'a word about the cook');
      say(await X('__say.filter(s=>/giant, breathing/.test(s)).length===1&&__say.filter(s=>/the cook/.test(s)).length===1'),name,'each line once');
      // a heavy blow: they twitch and hang still, the pan hurries
      if(name!=='narrow'){await X('startFight({k:"brute",c:1,el:0,x:P.x+1.9},0);FT.foes[0].hp=FT.foes[0].max=1e6;FT.p.hp=1e6;1');await w(800);let tw=0;for(let i=0;i<5&&!tw;i++){if(touch){const q=await mid('#fst');await T('touchStart',[q[0],q[1]]);await w(950);await T('touchEnd')}else{await p.keyboard.down('KeyJ');await w(950);await p.keyboard.up('KeyJ')}tw=await till('ZG.tw>0',.9)}say(tw,name,'a heavy blow: he feels it');say(await X('ZG.pan.length>=5'),name,'the pan scrapes in a hurry');await X('FT.foes.forEach(f=>aDmg(f,1e9,{big:1}));1');await till('!FT',8)}
      // up on floor 4 they stir a little; in the lift house nothing of it goes on
      await X('enterFloor(4,1);TRP=null;CR=null;1');await w(300);const a4=await lean(8.2);say(a4>.03&&a4<a5*.75,name,'on floor 4 only a little',a4);
      const ls=await p.evaluate(()=>Object.keys(localStorage));say(!ls.length,name,'nothing is written into the browser',ls.join(' '));
      if(name==='upright'||part){await open(V2+'?test&go=mine&at=king');await X('goSleep("breath");M.ldl=0;M.slp=undefined;1');await w(300);await beat();say(await till('!!KGO',8)&&await till('KGP&&KGP.ph==="l"&&KGP.k===1',9),name,'v2 by itself: the King goes the same way');await till('!KGO',14);const q=await lean(3);say(q===0,name,'and no lantern moves there',q);say(await till('__say.some(s=>/Floor 6 is down there/.test(s))',16),name,'he says that the way is open')}
      say(!errs.length,name,'no errors',errs.slice(0,3).join(' | '))
    }catch(e){say(0,name,e.message.split('\n')[0].slice(0,260),errs.slice(0,2).join(' | '))}await ctx.close()};
  const Q=Object.entries(VIEWS).filter(([n])=>n.includes(part));await Promise.all([0,1].map(async()=>{while(Q.length)await one(Q.shift())}));
  await br.close();if(srv)srv.close();console.log(bad?bad+' BAD':'ALL GOOD');process.exit(bad?1:0)})().catch(e=>{console.log('BAD',e.message);process.exit(1)});
