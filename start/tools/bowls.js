// The meeting on floor 9 and what lies under it, with real fingers and at its own speed (start/?go=bowls, start/?go=lid). He climbs down among a mole and two rats with empty soup bowls: they jump up and nobody strikes, the mole comes and smells at the ladle,
// "Show the ladle" is there and lies on nothing; he shows it, says his line, is pulled a step to the ladder, and all three are down the hole with their bowls between their teeth; from then on nobody comes at him down there. Whoever walks past them instead finds them
// coming down the ladder after him. On floor 10 the smoke climbs the shaft and the stones breathe. V2 without the opening knows nothing of any of it; V3 waits until he has cleared the stones off that way down.
//   node start/tools/bowls.js [part of a screen's name] [--url http://…/start/]      four screens, two minutes; nothing else should run beside it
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
      const box=sel=>p.evaluate(s=>{const e=document.querySelector(s);if(!e||e.closest('.hide'))return null;const r=e.getBoundingClientRect();return r.width?[r.left,r.top,r.right,r.bottom]:null},sel),press=async sel=>{const q=await mid(sel);if(!q)return 0;if(touch)await tap(q[0],q[1]);else await p.mouse.click(q[0],q[1]);return 1},down=()=>press('#panel [data-a=buyfl]'),ST='SUP.st+" "+SUP.t.toFixed(1)';
      await open(url+'?test&go=bowls');say(await till('F.D===8&&cur===300&&!TRP',8),name,'floor 8: he stands at the ladder');await w(900);await down();say(await till('F.D===9&&!TRP',9),name,'he climbs down to floor 9');
      say(await X('!!CR&&CR.w.sup===9&&CR.m.length===3'),name,'a mole and two rats sit there with their bowls');say(await till('SUP.st==="up"',2),name,'they jump up');await w(500);say(!await X('!!FT'),name,'and nobody strikes');
      say(await till('SUP.st==="ask"',7),name,'the mole has come, smelt at the ladle and looks at him',await X(ST));await w(500);
      const L=await box('#panel [data-a=ladle]'),G2=await box('#panel [data-a=buyfl]');say(!!L,name,'the button "Show the ladle" is there');say(!!G2,name,'and beside it the way down, for whoever wants to walk on');
      if(touch){const all=await Promise.all(['#mvL','#mvR','#rl'].map(box)),hit=(a,b)=>a&&b&&a[0]<b[2]&&b[0]<a[2]&&a[1]<b[3]&&b[1]<a[3];say(!all.some(b=>hit(L,b)||hit(G2,b))&&!hit(L,G2)&&L[3]<=H&&L[0]>=0&&G2[2]<=W,name,'no two buttons lie on one another')}
      // an arrow that is held walks him off as always, and he can come back to it
      {const x0=await X('P.x');await hold(-1);await w(350);await off(-1);await w(200);say(await X('P.x')<x0-.25||x0<1.6,name,'an arrow walks him off',(await X('P.x')-x0).toFixed(2));await till('SUP.st==="ask"&&cur===300&&!P.mv',4);if(!await X('cur===300')){await hold(1);await till('cur===300',3);await off(1)}await w(700)}
      await press('#panel [data-a=ladle]');
      say(await till('SUP.st==="show"',1.5),name,'he takes it out');say(await till('__say.some(s=>/cook.s ladle/.test(s))',3),name,'and says so',await X('__say.join(" | ")'));
      say(await till('SUP.st==="nose"',4),name,'the mole sniffs at it');say(await till('SUP.st==="tug"||SUP.st==="go"',4),name,'and pulls him to the ladder');say(await till('SUP.st==="go"&&CR.m.some(m=>m.bwh)',5),name,'they take their bowls between their teeth');
      say(await till('SUP.st==="out"&&!CR',14),name,'all three are down the hole');say(await X('M.pax===1&&!FT&&!wdOf(9).w&&Math.abs(P.x-F.gate.x)<2'),name,'they know who comes there; he stands at the ladder, on his feet');
      await till('cur===300',2);await w(500);say(!!await box('#panel [data-a=buyfl]')&&!await box('#panel [data-a=ladle]'),name,'only the way down is asked now');
      await X('moveIn(9);1');say(await X('!wdOf(9).w'),name,'nobody moves in there who would come at him');
      // floor 10
      await down();say(await till('F.D===10&&!TRP',10),name,'floor 10');say(await X('!!CR&&CR.w.sup===10&&CR.m.every(m=>!m.off)&&fumOn()&&lidOn()'),name,'they are there before him, the smoke climbs the shaft, the stones lie on the hole');
      {const a=await X('lidSt.toString().length&&JSON.stringify([ZG.u.toFixed(2)])');await w(1200);say(a!==await X('JSON.stringify([ZG.u.toFixed(2)])'),name,'and all of it breathes')}await w(1500);say(!await X('!!FT'),name,'nobody strikes down there either');
      // whoever walks past them
      if(name!=='narrow'){await X('delete M.pax;SUP.w=null;SUP.late=0;tMine(9);CR=null;1');await X('{const w=wdOf(9);w.w=null;w.T=1e9;moveIn(9,1);P.x=F.gate.x-.9;P.face=1;snapC_()}1').catch(()=>{});await till('SUP.st==="ask"',9);await w(700);say(!!await box('#panel [data-a=ladle]'),name,'once more, and he comes by the lift');
        await down();say(await till('F.D===10&&!TRP',10),name,'he climbs down without a word');say(await till('!!CR&&CR.w.sup===10&&CR.m.some(m=>m.hop&&m.hop.dn)',4),name,'and they come down the shaft after him');say(await till('CR.m.every(m=>!m.off&&!m.q.length&&!m.bwh)',9),name,'put their bowls down and settle',await X('CR?CR.m.map(m=>m.q.length+" "+m.bwh).join():""'))}
      const ls=await p.evaluate(()=>Object.keys(localStorage));say(!ls.length,name,'nothing is written into the browser',ls.join(' '));
      if(name==='upright'||part){await open(V2+'?test&go=mine&at=way');await X('M.deep=10;M.ldl=0;M.slp=undefined;tMine(9);CR=null;moveIn(9,1);1');await w(300);say(await X('!(wdOf(9).w&&wdOf(9).w.sup)&&!fumOn()&&!lidOn()'),name,'v2 by itself knows nothing of it');
        // Deepshift V3: there the way down is full of stones that he has to strike away first; whoever wants down waits for it
        await open(V2+'?test&v3&go=mine&at=way');await X('goBowls();M.deep=9;tMine(9);CR=null;for(const k in WAYS)delete WAYS[k];M.wy=null;wdOf(9).w=null;moveIn(9,1);P.x=F.gate.x-.9;P.face=1;1');
        say(await till('SUP.st==="ask"',9)&&await X('wayBl(9)'),name,'V3: they sit there too, and stones lie on the way down');await w(700);say(!!await box('#panel [data-a=ladle]'),name,'V3: "Show the ladle" is there');await press('#panel [data-a=ladle]');
        say(await till('SUP.st==="wait"',14),name,'V3: then they wait beside the stones',await X(ST));await w(1500);say(await X('CR.m.length===3&&CR.m.every(m=>!m.off)&&!FT'),name,'V3: nobody goes through the stones, nobody strikes');
        say(await till('!wayBl(9)||!!(WAYS[9]&&WAYS[9].ph)',25),name,'V3: he strikes the stones away',await X('JSON.stringify(M.wy)'));say(await till('SUP.st==="go"||SUP.st==="out"',6),name,'V3: now they take their bowls');say(await till('SUP.st==="out"&&!CR',14),name,'V3: and are down the hole before him');
        await till('cur===300',5);await w(700);await down();say(await till('F.D===10&&!TRP',10)&&await X('CR&&CR.w.sup===10'),name,'V3: floor 10, there they are')}
      say(!errs.length,name,'no errors',errs.slice(0,3).join(' | '))
    }catch(e){say(0,name,e.message.split('\n')[0].slice(0,260),errs.slice(0,2).join(' | '))}await ctx.close()};
  const Q=Object.entries(VIEWS).filter(([n])=>n.includes(part));await Promise.all([0,1].map(async()=>{while(Q.length)await one(Q.shift())}));
  await br.close();if(srv)srv.close();console.log(bad?bad+' BAD':'ALL GOOD');process.exit(bad?1:0)})().catch(e=>{console.log('BAD',e.message);process.exit(1)});
