// The Forge asleep, with real fingers and at its own speed (start/?go=rock and ?go=smith): the hard rock on floor 3 bends one point of the pickaxe and then the other, he can walk off in the middle of it, with two bent points he puts it on his shoulder, strikes no more and says what it needs,
// up in the lift the lift man says who can fix it, in the valley the smith sleeps with a hen on his hammer and has no Enter button, a touch on the hen only wakes the hen. At the anvil the button brings the pickaxe onto the iron, then it asks for the next knock whenever it is his turn; every touch is one knock, at once, and every knock
// one blow, without a touch it goes on by itself; then the fire, the arrows are his again, the hen comes back to where it is warm, the Forge can be entered and the rock on floor 3 gives way. Nothing is written into the browser. And V2 and V3 by themselves know nothing of all this.
//   node start/tools/smith.js [part of a screen's name] [--url http://…/start/]      five screens, three minutes; nothing else should run beside it
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const A=process.argv.slice(2),ui=A.indexOf('--url'),URL_=ui<0?null:A.splice(ui,2)[1],part=A[0]||'',root=path.join(__dirname,'..','..');
const TYPE={html:'text/html',js:'text/javascript',webp:'image/webp',mp3:'audio/mpeg',png:'image/png',woff2:'font/woff2'};
let bad=0;const say=(ok,...a)=>{if(!ok)bad++;console.log(ok?'ok ':'BAD',...a)};
const VIEWS={upright:[390,844,1],narrow:[320,568,1],lying:[844,390,1],computer:[1440,900,0],v3:[390,844,1]};
(async()=>{let srv=null,url=URL_;if(!url){srv=http.createServer((q,r)=>{let f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':TYPE[f.split('.').pop()]||'application/octet-stream'});r.end(b)})}).listen(0,'127.0.0.1');await new Promise(s=>srv.once('listening',s));url=`http://127.0.0.1:${srv.address().port}/start/`}
  const br=await chromium.launch({args:['--autoplay-policy=user-gesture-required']});
  const one=async([name,[W,H,touch]])=>{const v3=name==='v3',base=v3?url.replace(/start\/$/,'v2/'):url,q0=v3?'?test&v3&go=':'?test&go=',ctx=await br.newContext({viewport:{width:W,height:H},hasTouch:!!touch,isMobile:!!touch,deviceScaleFactor:1}),p=await ctx.newPage(),errs=[];
    p.on('pageerror',e=>errs.push(e.message));p.on('response',r=>{if(r.status()>=400)errs.push(r.status()+' '+r.url().split('/').pop())});
    try{const cdp=await ctx.newCDPSession(p),T=(type,...pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y,id=0])=>({x,y,id}))}),X=c=>p.evaluate(c=>__t.X(c),c),w=ms=>p.waitForTimeout(ms);
      const till=(c,s=20)=>p.evaluate(([c,s])=>new Promise(r=>{const t=performance.now(),f=()=>{let k=0;try{k=__t.X(c)}catch(e){}k?r(1):performance.now()-t>s*1000?r(0):requestAnimationFrame(f)};f()}),[c,s]);
      const mid=s=>p.evaluate(s=>{const e=document.querySelector(s);if(!e||!e.getClientRects().length||getComputedStyle(e).visibility==='hidden'||e.closest('.hide'))return null;const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]},s);
      const tap=async(x,y,ms=70)=>{if(touch){await T('touchStart',[x,y]);await w(ms);await T('touchEnd')}else{await p.mouse.move(x,y);await p.mouse.down();await w(ms);await p.mouse.up()}};
      const hold=async d=>{if(touch)await T('touchStart',await mid(d>0?'#mvR':'#mvL'));else await p.keyboard.down(d>0?'ArrowRight':'ArrowLeft')},off=async d=>{if(touch)await T('touchEnd');else await p.keyboard.up(d>0?'ArrowRight':'ArrowLeft')};
      const go=async(d,c,s=9)=>{await hold(d);const k=await till(c,s);await off(d);return k};
      const open=async q=>{await p.goto(base+q0+q);await p.waitForFunction(()=>window.__t&&__t.X('!!P&&U>9'),null,{timeout:40000});await p.evaluate(()=>{const b=document.getElementById('tst');if(b)b.remove();window.__calm=1});await w(500)};
      // ---- floor 3
      await open('rock');await till('scene==="mine"&&F&&F.D===3&&!TRP',9);say(await X('!!(M.slp&&M.slp.forge)&&!M.bent&&scene==="mine"&&F.D===3'),name,'floor 3, a straight pickaxe, and a smith who sleeps');
      await go(1,'P.x>F.veins[0].x-1.02');say(await till('M.bent===1&&BND',5),name,'the first blow bends the one point');
      if(name==='upright'||name==='computer'||part){await w(700);const x0=await X('P.x');await hold(-1);await w(420);const s=await X('[P.x,!BND,M.bent]');await off(-1);say(x0-s[0]>.5&&s[1]&&s[2]===1,name,`an arrow walks him away in the middle of it (${(x0-s[0]).toFixed(2)})`);await go(1,'P.x>F.veins[0].x-1.02')}
      say(await till('M.bent===2&&BND',7),name,'the other point bends as well');say(await till('!BND',5),name,'and he has had his look');
      const m0=await X(v3?'F.veins[0].rk.hp':'F.mined');await w(600);say(await X('!atWork()&&cur===0'),name,'it lies on his shoulder, he strikes no more');say(await till('SAY&&/needs a smith/.test(SAY.s)',3),name,'he says what it needs');await w(1500);const m1=await X(v3?'F.veins[0].rk.hp':'F.mined'),dents=await X('(F.veins[0].dn||[]).length');say(m1===m0&&!dents,name,'nothing comes out of the rock any more, and there is no dent in it',`${m0} -> ${m1}`);
      if(name==='upright'||part){await till('!SAY',6);await go(1,'P.x>F.veins[1].x-1.02');await w(700);const q=await X('!SAY&&!atWork()&&cur===1');await X('M.said.bent-=18000;1');say(q&&await till('SAY&&/needs a smith/.test(SAY.s)',2.5),name,'at the next rock he does not strike either, and says it again when it was a while ago')}
      // ---- up with the lift
      await go(-1,'P.x<F.lift.x+.5',14);await w(500);const up=await mid('#panel [data-a=lf0]');say(!!up,name,'the lift has a button up into the valley');if(up)await tap(...up);
      say(await till('room&&room.k==="lift"&&/moustache/.test(room.say)',12),name,'the lift man asks what that is');say(await till('room&&/wake him/.test(room.say)',6),name,'and says who can fix it');
      // ---- the valley
      await w(400);const bk=await mid('#back');say(!!bk,name,'there is a way out of the lift house');if(bk)await tap(...bk);await till('scene==="town"&&!room',5);await w(700);
      await go(-1,'P.x<11.6',9);await w(500);const an=await mid('#panel [data-a=anvil]');say(!!an,name,'beside the anvil: "Put it on the anvil"');
      const seen=await X(`(()=>{const x=(10.05-camX)*U,h=(10.05-.62-camX)*U;return[Math.round(x),Math.round(h),Math.round((P.x-camX)*U)]})()`);say(seen[1]>0&&seen[2]<W,name,'the sleeper, his hammer and the miner are all in the picture',seen.join(' '));
      // past the anvil there is no way into a house that sleeps
      await go(-1,'P.x<8.9',5);await w(350);say(!(await mid('#panel [data-a=enter]')),name,'the Forge has no Enter button yet');
      const hen=await X('[(9.75-camX)*U,GY-1.35*U]'),f0=await X('FZP');await tap(...hen);await w(300);say(await X('FZP')>f0&&await X('!room&&!FZ'),name,'a touch on the hen wakes nobody but the hen');
      // ---- the knocks
      await go(1,'P.x>11.5',5);await w(450);const a2=await mid('#panel [data-a=anvil]');if(a2)await tap(...a2);say(await till('FZ&&FZ.ph==="work"',5),name,'the pickaxe stands on the anvil');
      say(!(await mid('#mvL'))&&!(await mid('#panel [data-a=anvil]')),name,'no button stays while he holds it there');
      const t0=Date.now();say(await till('FZ&&FZ.k===1',2)&&await till('FZ&&FZ.n===1',2),name,'the first knock comes by itself, and the first blow after it');
      // the second knock at the very touch, on the button or anywhere beside it; the third touch comes too early and is kept for him
      await till('fzAsk()==="b91"',4);await w(160);const ag=await mid('#panel [data-a=anvil]'),tx=await p.evaluate(()=>{const b=document.querySelector('#panel [data-a=anvil]');return b?b.textContent.trim():''});say(!!ag&&tx==='Again!',name,'now it is his turn, and the button says so',tx);const by=ag&&!/narrow|computer/.test(name),k0=await X('FZ.k');await tap(...(by?ag:[W*.5,H*.62]),40);const kq=await till('FZ&&FZ.k===2',.3);say(k0===1&&kq,name,by?'a touch on it, and he knocks at once':'a touch anywhere, and he knocks at once');await w(120);say(!(await mid('#panel [data-a=anvil]')),name,'and the button is gone');say(await till('FZ&&FZ.n===2',1.2),name,'and the second blow comes down');
      await till('FZ&&FZ.hit>.3',2);const t2=Date.now();await tap(W*.5,H*.8,40);say(await till('FZ&&FZ.n===3',2.6),name,`a touch that comes too early is kept, and there is the third (${((Date.now()-t2)/1000).toFixed(1)} s)`);
      say(await till('FZ&&FZ.fh>.9',4),name,'the straw burns');say(await till('FZ&&FZ.wh',5),name,'and lies in the hearth, where a fire belongs');say(await till('TSAY&&/good work/.test(TSAY.s)',4),name,'the smith asks who did such good work');
      // once he has begun to speak a touch lets the miner go
      if(name==='narrow'){await w(500);await tap(W*.5,H*.8,40);say(await till('FZ&&!FZ.hold',.7),name,'and a touch lets him go')}else say(await till('FZ&&!FZ.hold',5),name,`the arrows are his again (${((Date.now()-t0)/1000).toFixed(1)} s after the first knock)`);
      say(await X('!M.bent&&!M.slp.forge&&M.wlv.pick===1'),name,'the pickaxe is straight, and sharper than it was');
      await w(120);const x1=await X('P.x');await hold(1);await w(500);const x2=await X('P.x');await off(1);say(x2-x1>.5,name,'he walks while the smith still looks at his own hammer');say(await till('!FZ',7),name,'and the smith is at his work');say(await X('FZO>0&&fzBare("forge")&&fzBare("lift")'),name,'the hen is back beside the warm hearth');
      await go(-1,'P.x<9.7',6);await w(450);const en=await mid('#panel [data-a=enter]');say(!!en,name,'now the Forge has its door');if(en){await tap(...en);say(await till('room&&room.k==="forge"',5),name,'and he can go in');say(await X('!FZO&&!fzBare("forge")&&!fzBare("lift")'),name,'tongs, horseshoe and crate are in their places again')}
      // ---- the very rock that bent it
      await X('leaveRoom();1');await w(500);await X('tMine(3);P.x=F.veins[0].x-1;1');await till('F&&F.D===3&&!TRP',5);const h0=await X(v3?'F.veins[0].rk?F.veins[0].rk.hp:0':'F.mined');await w(2600);const h1=await X(v3?'F.veins[0].rk?F.veins[0].rk.hp:0':'F.mined');say(await X('!M.bent&&!BND')&&(v3?h0-h1>0:h1>h0),name,'the rock on floor 3 gives way',`${h0} -> ${h1}`);
      const ls=await p.evaluate(()=>Object.keys(localStorage));say(!ls.length,name,'nothing is written into the browser',ls.join(' '));
      // ---- and once more without a touch; and a touch right on the anvil
      if(name==='upright'||part){await open('smith');await go(-1,'P.x<11.75',9);await w(500);const at=await X('[(10.95-camX)*U,GY-.3*U]');await tap(...at);say(await till('FZ',3),name,'a touch on the anvil itself does it too');const t1=Date.now();say(await till('fzAsk()==="b92"',16),name,'the button asks for one more');say(await till('FZ&&!FZ.hold',16),name,`without a touch it goes on by itself (${((Date.now()-t1)/1000).toFixed(1)} s)`)}
      say(!errs.length,name,'no errors',errs.slice(0,3).join(' | '))
    }catch(e){say(0,name,e.message.split('\n')[0].slice(0,260),errs.slice(0,2).join(' | '))}await ctx.close()};
  const Q=Object.entries(VIEWS).filter(([n])=>n.includes(part));await Promise.all([0,1].map(async()=>{while(Q.length)await one(Q.shift())}));
  // an ordinary game: the smith is awake
  if(!part){const p=await br.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));for(const q of['v2/?test&go=new','v2/?test&v3&go=new','v2/?test&go=town&at=forge']){await p.goto(url.replace(/start\/$/,'')+q);await p.waitForFunction(()=>window.__t&&__t.X('!!P&&U>9'),null,{timeout:30000});await p.waitForTimeout(600);say(await p.evaluate(()=>__t.X('!M.slp&&!M.bent&&!FZ&&!asleep("forge")')),q,'the smith is awake')}say(!errs.length,'no errors there',errs.slice(0,2).join(' | '))}
  await br.close();if(srv)srv.close();console.log(bad?bad+' BAD':'ALL GOOD');process.exit(bad?1:0)})().catch(e=>{console.log('BAD',e.message);process.exit(1)});
