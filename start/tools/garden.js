// The garden on the street, with real fingers and at its own speed (start/?go=garden): a ripe turnip has its button when he stands by it, every press is one tug, the second one brings it out, the next press throws it into the crate, he plants a seed and is free again; the fat one needs
// five; an unripe one holds fast and stays; an arrow lets go of it, and is a walk at once; quick presses never do anything twice; the hen comes for the worm and goes home; a full crate takes no more, stands in the lift house at the next homecoming and is empty again in the garden; they grow in the mine and not on
// the street. A door in the middle of it loses nothing. Nothing is written into the browser. And V2 without the opening has the garden, but no button, no crate and no hen.
//   node start/tools/garden.js [part of a screen's name] [--url http://…/start/]      five screens, two minutes; nothing else should run beside it
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const A=process.argv.slice(2),ui=A.indexOf('--url'),URL_=ui<0?null:A.splice(ui,2)[1],part=A[0]||'',root=process.env.ROOT||path.join(__dirname,'..','..');
const TYPE={html:'text/html',js:'text/javascript',webp:'image/webp',mp3:'audio/mpeg',png:'image/png',woff2:'font/woff2'};
let bad=0;const say=(ok,...a)=>{if(!ok)bad++;console.log(ok?'ok ':'BAD',...a)};
const VIEWS={upright:[390,844,1],narrow:[320,568,1],lying:[844,390,1],computer:[1440,900,0],tablet:[768,1024,1]};
(async()=>{let srv=null,url=URL_;if(!url){srv=http.createServer((q,r)=>{let f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':TYPE[f.split('.').pop()]||'application/octet-stream'});r.end(b)})}).listen(0,'127.0.0.1');await new Promise(s=>srv.once('listening',s));url=`http://127.0.0.1:${srv.address().port}/start/`}
  const br=await chromium.launch({args:['--autoplay-policy=user-gesture-required']}),V2=url.replace(/start\/$/,'v2/');
  const one=async([name,[W,H,touch]])=>{const ctx=await br.newContext({viewport:{width:W,height:H},hasTouch:!!touch,isMobile:!!touch,deviceScaleFactor:1}),p=await ctx.newPage(),errs=[];
    p.on('pageerror',e=>{errs.push(e.message);if(process.env.STK)console.log(name,e.stack.slice(0,900))});p.on('response',r=>{if(r.status()>=400)errs.push(r.status()+' '+r.url().split('/').pop())});
    try{const cdp=await ctx.newCDPSession(p),T=(type,...pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y,id])=>({x,y,id:+id||0}))}),X=c=>p.evaluate(c=>__t.X(c),c),w=ms=>p.waitForTimeout(ms);
      const till=(c,s=20)=>p.evaluate(([c,s])=>new Promise(r=>{const t=performance.now(),f=()=>{let k=0;try{k=__t.X(c)}catch(e){}k?r(1):performance.now()-t>s*1000?r(0):requestAnimationFrame(f)};f()}),[c,s]);
      const mid=s=>p.evaluate(s=>{const e=document.querySelector(s);if(!e||!e.getClientRects().length||getComputedStyle(e).visibility==='hidden'||e.closest('.hide'))return null;const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,e.textContent]},s);
      const tap=async(x,y,ms=60)=>{if(touch){await T('touchStart',[x,y]);await w(ms);await T('touchEnd')}else{await p.mouse.move(x,y);await p.mouse.down();await w(ms);await p.mouse.up()}};
      const hold=async d=>{if(touch)await T('touchStart',await mid(d>0?'#mvR':'#mvL'));else await p.keyboard.down(d>0?'ArrowRight':'ArrowLeft')},off=async d=>{if(touch)await T('touchEnd');else await p.keyboard.up(d>0?'ArrowRight':'ArrowLeft')};
      const go=async(d,c,s=9)=>{await hold(d);const k=await till(c,s);await off(d);return k},B='#panel [data-a=turnip]';
      const open=async q=>{await p.goto(q);await p.waitForFunction(()=>window.__t&&__t.X('!!P&&U>9'),null,{timeout:40000});await p.evaluate(()=>{const b=document.getElementById('tst');if(b)b.remove();window.__calm=1});await w(600)};
      const put=async(x,s='')=>{await X(`P.x=GNO+${x};P.face=1;P.target=P.goal=null;${s};1`);await w(500)},btn=async t=>{for(let i=0;i<40;i++){const b=await mid(B);if(b&&b[2]===t){await w(420);return mid(B)}await w(60)}return null};
      await open(url+'?test&go=garden');say(await X('scene==="town"&&!room&&M.ldl===1&&gnU()===3&&gnT()[2]<1'),name,'he stands by the garden, three lie in the crate');
      // ---- the first: walk up, two tugs, the throw, the seed
      await X('M.trp[4]=.9;1');say(await go(1,'gnNear()>=0',6),name,'he comes to a ripe one');await w(120);let b=await btn('Pull it out');say(!!b,name,'and there is its button',b&&b[2]);
      if(name==='upright'){const h=await p.evaluate(()=>{const q=(s)=>{const e=document.querySelector(s);if(!e||!e.getClientRects().length)return null;const r=e.getBoundingClientRect();return[r.left,r.top,r.right,r.bottom]};return[q('#panel [data-a=turnip]'),q('#mvL'),q('#mvR'),q('#rl')]});const[a,...o]=h;say(a&&!o.some(r=>r&&a[0]<r[2]&&r[0]<a[2]&&a[1]<r[3]&&r[1]<a[3]),name,'it lies over no other button')}
      const i=await X('gnNear()');await tap(b[0],b[1]);say(await till('GN&&GN.k==="pull"&&GN.n===1',4),name,'he steps up to it and tugs');await w(150);say(await X('!M.trp||M.trp['+i+']>=1'),name,'the first tug does not bring it out');
      b=await btn('Pull!');say(!!b,name,'the button says Pull!');await tap(b[0],b[1]);say(await till('GN&&GN.k==="out"',1.5),name,'the second one does');say(await till('/worm|grab|tug|gulp/.test(GNH.st)',2.5),name,'the hen is there and takes the worm');
      b=await btn('Throw it in');say(!!b,name,'then: Throw it in');await tap(b[0],b[1]);say(await till('gnU()===4',2.5),name,'it lands in the crate');say(await till('!GN',3),name,'he has planted a seed and is free');say(await X('gnT()['+i+']<.2'),name,'and nothing ripe is left there');
      say(await till('GNH.st==="sit"',9),name,'the hen goes home');
      // ---- the fat one: five tugs, as quick as fingers can
      await put(.45,'M.trp[4]=1');say(await X('gnNear()')===4,name,'beside the hollow stands the fat one');b=await btn('Pull it out');await tap(b[0],b[1]);await till('GN&&GN.k==="pull"',4);await w(450);let n=0;while(await X('GN&&GN.k==="pull"')&&n<30){const q=await mid(B);if(q&&q[2]==='Pull!')await tap(q[0],q[1],30);else await w(30);await w(60);n++}
      say(await X('GN&&GN.T===5&&GN.n===5'),name,'it needs five tugs',await X('GN?GN.n:0'));b=await btn('Throw it in');say(!!b&&await X('gnU()===4'),name,'quick presses never throw it by themselves');if(b){await tap(b[0],b[1]);say(await till('gnU()===7',3),name,'it counts as three')}say(await till('!GN',4),name,'free again');
      // ---- an arrow lets go of it, and is a walk
      await put(1.7);b=await btn('Pull it out');const j=await X('gnNear()');await tap(b[0],b[1]);await till('GN&&GN.k==="pull"&&GN.tg>.2',4);await w(120);const x0=await X('P.x');await hold(1);await w(500);const x1=await X('P.x');await off(1);say(x1-x0>.5&&await X('!GN&&gnT()['+j+']>=1&&gnU()===7'),name,'an arrow lets go of it and walks at once',(x1-x0).toFixed(2));
      // ---- an arrow while he plants: he is free at once, the seeds fall and are covered
      await put(1.7);b=await btn('Pull it out');const sj=await X('gnNear()');await tap(b[0],b[1]);await till('GN&&GN.k==="pull"&&GN.n===1',4);b=await btn('Pull!');await tap(b[0],b[1]);b=await btn('Throw it in');await tap(b[0],b[1]);await till('GN&&GN.k==="seed"&&GN.u>.3',4);const s0=await X('P.x');await hold(1);await w(500);const s1=await X('P.x');await off(1);
      say(s1-s0>.5&&await X('!GN'),name,'an arrow while he plants: he walks at once',(s1-s0).toFixed(2));say(await till('gnU()===8&&gnT()['+sj+']<.05',2),name,'the turnip is in the crate, the seed in the ground');await X('M.crt.pop();1');
      // ---- one that is not ripe
      await put(1.5);const un=await X('gnT().findIndex((q,i)=>q>=.3&&q<1)'),pt=await X(`[(GNO+GNP[${un}][0]-camX)*U,GY-.12*U]`);if(un>=0){await tap(...pt);say(await till('GN&&GN.no',2),name,'a touch on one that is not ripe: he tries it');say(await till('!GN',4)&&await X(`gnT()[${un}]>=.3&&gnU()===7`),name,'it holds fast and stays')}
      // ---- the last one that fits; then the crate is full
      await put(1.45);b=await btn('Pull it out');say(!!b,name,'one more is ripe');if(b){await tap(b[0],b[1]);await till('GN&&GN.k==="pull"&&GN.n===1',4);b=await btn('Pull!');await tap(b[0],b[1]);b=await btn('Throw it in');
        if(name==='narrow'){await X('enterRoom("museum"===0?"":"lift");1');await w(300);say(await X('gnU()===8&&!GN&&!GNA'),name,'a door in the middle of it loses nothing');await X('leaveRoom();1');await w(700)}
        else if(name==='lying'){await hold(-1);await till('GN&&GN.k==="toss"',1);await off(-1);say(await till('gnU()===8',3)&&await till('!GN',4),name,'with it in his arms an arrow throws it at once')}
        else{await tap(b[0],b[1]);say(await till('gnU()===8',3)&&await till('!GN',4),name,'the crate is full')}}
      await X('M.trp=M.trp.map((q,i)=>i===4?0:i===2?q:1);1');await put(.9);say(await X('gnNear()')<0&&!(await mid(B)),name,'a full crate: the ripe ones stay in the ground');
      // ---- down and up again
      await X('M.trp[2]=.2;startRun(1);1');await w(500);await X('for(let i=0;i<60*60*3;i++)gnGrow(1/60);1');say(await X('Math.abs(gnT()[2]-.47)<.03&&gnT()[4]<.15'),name,'three minutes in the mine: they have grown, the fat one is far from done',await X('gnT().map(q=>q.toFixed(2)).join(" ")'));
      await till('!TRP',6);await X('goUp();1');say(await till('/[Ff]ull to the brim/.test(room.say)',8),name,'the lift man has fetched it',await X('room&&room.say'));say(await X('M.crs===1&&gnU()===0&&M.crk&&M.crk[0].length>=4'),name,'one stands beside the cage, an empty one waits in the garden');
      await w(400);const bk=await mid('#back');await tap(bk[0],bk[1]);await till('scene==="town"&&!room',5);const g0=await X('gnT()[2]');await w(1500);say(await X('gnT()[2]')===g0,name,'on the street nothing grows');
      const ls=await p.evaluate(()=>Object.keys(localStorage));say(!ls.length,name,'nothing is written into the browser',ls.join(' '));
      if(name==='upright'||part){await open(V2+'?test&go=town&at=museum');await put(.9);say(await X('!M.ldl&&gnNear()<0&&!GN')&&!(await mid('#panel button')),name,'v2 without the opening: the garden, and no button');const q=await X('[(GNO+.62-camX)*U,GY-.2*U]');await tap(...q);await w(250);say(await X('!GN&&SAY&&/turnips/.test(SAY.s)?1:0'),name,'a touch: whose it is',await X('SAY?SAY.s:""'))}
      say(!errs.length,name,'no errors',errs.slice(0,3).join(' | '))
    }catch(e){say(0,name,e.message.split('\n')[0].slice(0,260),errs.slice(0,2).join(' | '))}await ctx.close()};
  const Q=Object.entries(VIEWS).filter(([n])=>n.includes(part));await Promise.all([0,1].map(async()=>{while(Q.length)await one(Q.shift())}));
  await br.close();if(srv)srv.close();console.log(bad?bad+' BAD':'ALL GOOD');process.exit(bad?1:0)})().catch(e=>{console.log('BAD',e.message);process.exit(1)});
