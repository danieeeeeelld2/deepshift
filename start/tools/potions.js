// The potion shop asleep, with real fingers and at its own speed (start/?go=bump and ?go=smith): whoever makes the potions sleeps behind the window with the nose on the pane, the shop has no Enter button, a touch on the pane wakes nobody, and without a bump the miner passes under the bell. After a fight that hurt
// him the gem he has won comes down on his head and leaves a bump, after one that didn't nothing happens. Up in the lift the lift man says who has something for it; on his way past the shop he runs into the bell, from either side, and "Ouch!" wakes the sleeper; a touch makes it go faster; afterwards the bump is gone, the Tonic hangs on his belt, the arrows are his,
// the shop has its door and gives nothing twice. In a roll he goes under the bell. Nothing is written into the browser. And V2 and V3 by themselves know nothing of all this.
//   node start/tools/potions.js [part of a screen's name] [--url http://…/start/]      five screens, two minutes; nothing else should run beside it
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const A=process.argv.slice(2),ui=A.indexOf('--url'),URL_=ui<0?null:A.splice(ui,2)[1],part=A[0]||'',root=path.join(__dirname,'..','..');
const TYPE={html:'text/html',js:'text/javascript',webp:'image/webp',mp3:'audio/mpeg',png:'image/png',woff2:'font/woff2'};
let bad=0;const say=(ok,...a)=>{if(!ok)bad++;console.log(ok?'ok ':'BAD',...a)};
const VIEWS={upright:[390,844,1],narrow:[320,568,1],lying:[844,390,1],computer:[1440,900,0],v3:[390,844,1]};
(async()=>{let srv=null,url=URL_;if(!url){srv=http.createServer((q,r)=>{let f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':TYPE[f.split('.').pop()]||'application/octet-stream'});r.end(b)})}).listen(0,'127.0.0.1');await new Promise(s=>srv.once('listening',s));url=`http://127.0.0.1:${srv.address().port}/start/`}
  const br=await chromium.launch({args:['--autoplay-policy=user-gesture-required']}),V2=url.replace(/start\/$/,'v2/');
  const one=async([name,[W,H,touch]])=>{const v3=name==='v3',base=v3?V2:url,q0=v3?'?test&v3&go=':'?test&go=',ctx=await br.newContext({viewport:{width:W,height:H},hasTouch:!!touch,isMobile:!!touch,deviceScaleFactor:1}),p=await ctx.newPage(),errs=[];
    p.on('pageerror',e=>errs.push(e.message));p.on('response',r=>{if(r.status()>=400)errs.push(r.status()+' '+r.url().split('/').pop())});
    try{const cdp=await ctx.newCDPSession(p),T=(type,...pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y,id=0])=>({x,y,id}))}),X=c=>p.evaluate(c=>__t.X(c),c),w=ms=>p.waitForTimeout(ms);
      const till=(c,s=20)=>p.evaluate(([c,s])=>new Promise(r=>{const t=performance.now(),f=()=>{let k=0;try{k=__t.X(c)}catch(e){}k?r(1):performance.now()-t>s*1000?r(0):requestAnimationFrame(f)};f()}),[c,s]);
      const mid=s=>p.evaluate(s=>{const e=document.querySelector(s);if(!e||!e.getClientRects().length||getComputedStyle(e).visibility==='hidden'||e.closest('.hide'))return null;const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]},s);
      const tap=async(x,y,ms=70)=>{if(touch){await T('touchStart',[x,y]);await w(ms);await T('touchEnd')}else{await p.mouse.move(x,y);await p.mouse.down();await w(ms);await p.mouse.up()}};
      const hold=async d=>{if(touch)await T('touchStart',await mid(d>0?'#mvR':'#mvL'));else await p.keyboard.down(d>0?'ArrowRight':'ArrowLeft')},off=async d=>{if(touch)await T('touchEnd');else await p.keyboard.up(d>0?'ArrowRight':'ArrowLeft')};
      const go=async(d,c,s=9)=>{await hold(d);const k=await till(c,s);await off(d);return k};
      const open=async(q,b=base+q0)=>{await p.goto(b+q);await p.waitForFunction(()=>window.__t&&__t.X('!!P&&U>9'),null,{timeout:40000});await p.evaluate(()=>{const b=document.getElementById('tst');if(b)b.remove();window.__calm=1});await w(500)};
      const door=()=>mid('#panel [data-a=enter]');
      // ---- up in the lift, with the bump
      await open('bump');say(await X('room&&room.k==="lift"&&M.bmp===1&&asleep("apoth")'),name,'he comes up with a bump, and the shop sleeps');
      say(await till('/how you have grown/.test(room.say)',9),name,'the lift man sees it');say(await till('/something for bumps/.test(room.say)',6),name,'and says who has something for it');
      await w(300);const bk=await mid('#back');say(!!bk,name,'there is a way out of the lift house');if(bk)await tap(...bk);await till('scene==="town"&&!room',5);await w(500);
      // ---- the bell
      const x0=await X('P.x');say(await go(1,'OZ',9),name,`on his way past the shop he runs into the bell (from ${x0.toFixed(1)})`);const t0=Date.now();
      await w(120);say(!(await mid('#mvL'))&&!(await mid('#mvR'))&&!(await door()),name,'the buttons step back');say(await X('OZ.t<OZQ.ou&&!SAY&&asleep("apoth")?1:0')&&await till('SAY&&/Ouch/.test(SAY.s)&&OZ&&OZ.t<OZQ.e1+.3',2.4),name,'the bell alone wakes nobody; "Ouch!"');
      await till('OZ&&OZ.t>OZQ.pl',4);const at=await X(`[Math.round((18.66-camX)*U),Math.round((P.x-.4-camX)*U)]`);say(at[1]>0&&at[0]<W,name,'the miner and the window are both in the picture',at.join(' '));
      if(name==='narrow'){await tap(W*.5,H*.8,40);say(await till('!OZ',4),name,`a touch makes it go faster (${((Date.now()-t0)/1000).toFixed(1)} s)`)}else say(await till('!OZ',9),name,`he drinks, and is free again (${((Date.now()-t0)/1000).toFixed(1)} s after the bell)`);
      say(await X('!M.bmp&&M.bt==="tonic"&&!asleep("apoth")&&!!playerLook().wb'),name,'the bump is gone, and the Tonic hangs on his belt');
      await w(150);const x1=await X('P.x');await hold(-1);await w(450);const x2=await X('P.x');await off(-1);say(x1-x2>.4,name,'the arrows are his again');
      const again=await go(1,'P.x>18.2',6);await w(450);say(again&&await X('!OZ'),name,'the bell hangs above him again');const en=await door();say(!!en,name,'now the shop has its door');
      if(en){await tap(...en);say(await till('room&&room.k==="apoth"',5),name,'and he can go in');await w(700);say(await X('!(room.ap&&room.ap.fly&&room.ap.fly.length)&&!OZO'),name,'nothing is given to him twice')}
      const ls=await p.evaluate(()=>Object.keys(localStorage));say(!ls.length,name,'nothing is written into the browser',ls.join(' '));
      // ---- without a bump: under the bell, no door, and a touch on the pane
      if(name==='upright'||name==='computer'||part){await open('smith');say(await go(1,'P.x>18.45',9)&&await X('!OZ'),name,'without a bump he passes under the bell');await w(450);say(!(await door())&&await X('asleep("apoth")'),name,'a shop that sleeps has no Enter button');
        await go(-1,'P.x<17.1',5);await w(300);const pn=await X('[(18.66-camX)*U,GY-.82*U]'),n0=await X('OZN');if(pn[0]<W){await tap(...pn);await w(200);say(await X('OZN')>n0&&await X('!room&&!OZ&&asleep("apoth")'),name,'a touch on the pane knocks, and wakes nobody')}}
      // ---- in a roll under it, and from the other side
      if(name==='upright'||part){await open('bump');await X('leaveRoom();1');await till('scene==="town"&&!room',5);await X('P.x=17.1;P.face=1;1');await w(400);const rl=await mid('#rl');if(rl)await tap(...rl,40);await till('P.x>18.3',2);await w(300);say(await X('P.x>18.3&&!OZ&&M.bmp===1'),name,'in a roll he goes under the bell, bump and all');
        await X('P.x=20.1;1');await w(300);say(await go(-1,'OZ',6),name,'from the right he runs into it as well');say(await till('!OZ',10)&&await X('P.face===1&&!M.bmp'),name,'and stands before the window like anybody else');
        // the fight that leaves the bump
        for(const[hp,b]of[[.35,1],[.97,0]]){await open('fight&vs=first',V2+'?test&go=');await X('M.slp={forge:1,apoth:1};M.wins=0;keys.ArrowRight=1;1');await till('FT',12);await X('keys.ArrowRight=0;1');await till('FT&&FT.t>.8',4);await X(`A.p.hp=A.p.max*${hp};A.foes.forEach(q=>aDmg(q,1e6,{}));1`);await till('!FT',9);await w(900);say(await X('M.bmp||0')===b,name,b?'after a fight that hurt him the gem comes down on his head':'one that did not leaves none',await X('SAY?SAY.s:""'))}}
      say(!errs.length,name,'no errors',errs.slice(0,3).join(' | '))
    }catch(e){say(0,name,e.message.split('\n')[0].slice(0,260),errs.slice(0,2).join(' | '))}await ctx.close()};
  const Q=Object.entries(VIEWS).filter(([n])=>n.includes(part));await Promise.all([0,1].map(async()=>{while(Q.length)await one(Q.shift())}));
  // an ordinary game: the shop is open, and there is no bump
  if(!part){const p=await br.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));for(const q of['?test&go=new','?test&v3&go=new','?test&go=town&at=apoth']){await p.goto(V2+q);await p.waitForFunction(()=>window.__t&&__t.X('!!P&&U>9'),null,{timeout:30000});await p.waitForTimeout(600);say(await p.evaluate(()=>__t.X('!M.slp&&!M.bmp&&!OZ&&!asleep("apoth")&&!playerLook().wb')),q,'the shop is open')}say(!errs.length,'no errors there',errs.slice(0,2).join(' | '))}
  await br.close();if(srv)srv.close();console.log(bad?bad+' BAD':'ALL GOOD');process.exit(bad?1:0)})().catch(e=>{console.log('BAD',e.message);process.exit(1)});
