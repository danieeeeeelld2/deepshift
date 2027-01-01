// The end of the way down with real fingers and at its own speed (start/?go=lid, docs/ON_PAPER.md S12 and C3 to C11). On floor 10 the mole pulls, he splits: three big stones, a tap is too weak; then the round one sits in the hole like a cork, he has an idea, the three fetch his crate, the giant sneezes the stone out, and "to the cook" stands on the button.
// Down in the kitchen: the ladle, seven turnips (as slowly as he likes; the phone may be turned), the supper with three gulps. Then the morning in his garden: three blows on the post, a knock, and nobody pushes it up again, however long he waits. Afterwards the street and floor 10 are what the page says, the game goes on, and every press belongs to the game again.
//   node start/tools/cook.js [part of a screen's name] [--url http://…/start/]      four screens and V3 (the same story after its own opening), about eight minutes; nothing else should run beside it
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const A=process.argv.slice(2),ui=A.indexOf('--url'),URL_=ui<0?null:A.splice(ui,2)[1],part=A[0]||'',root=process.env.ROOT||path.join(__dirname,'..','..');
const TYPE={html:'text/html',js:'text/javascript',webp:'image/webp',mp3:'audio/mpeg',png:'image/png',woff2:'font/woff2'};
let bad=0;const say=(ok,...a)=>{if(!ok)bad++;console.log(ok?'ok ':'BAD',...a)};
const VIEWS={upright:[390,844,1],lying:[844,390,1],narrow:[320,568,1],computer:[1440,900,0],v3:[390,844,1]},HURRY='lying',IDLE='narrow',TURN='upright';
(async()=>{let srv=null,url=URL_;if(!url){srv=http.createServer((q,r)=>{let f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':TYPE[f.split('.').pop()]||'application/octet-stream'});r.end(b)})}).listen(0,'127.0.0.1');await new Promise(s=>srv.once('listening',s));url=`http://127.0.0.1:${srv.address().port}/start/`}
  const br=await chromium.launch({args:['--autoplay-policy=user-gesture-required']}),V2=url.replace(/start\/$/,'v2/');
  const one=async([name,[W,H,touch]])=>{const ctx=await br.newContext({viewport:{width:W,height:H},hasTouch:!!touch,isMobile:!!touch,deviceScaleFactor:1}),p=await ctx.newPage(),errs=[];
    p.on('pageerror',e=>{errs.push(e.message);if(process.env.STK)console.log(name,e.stack.slice(0,900))});p.on('response',r=>{if(r.status()>=400)errs.push(r.status()+' '+r.url().split('/').pop())});
    try{const cdp=await ctx.newCDPSession(p),T=(type,...pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y,id])=>({x,y,id:+id||0}))}),X=c=>p.evaluate(c=>__t.X(c),c),O=c=>p.evaluate(c=>__op.X(c),c),w=ms=>p.waitForTimeout(ms);
      // c: in the game's own scope, o: in the kitchen's and the garden's
      /* without a graphics card a picture of this size takes a quarter of a second, and the game never goes on by more than a tenth: there everything lasts two to three times as long */const wait_=(c,s,k)=>p.evaluate(([c,s,k,k2])=>new Promise(r=>{const t=performance.now(),f=()=>{let v=0;try{v=window[k].X(c)}catch(e){}v?r(1):performance.now()-t>s*k2*1000?r(0):setTimeout(f,16)};f()}),[c,s,k,name==='computer'?3:1]),till=(c,s=20)=>wait_(c,s,'__t'),tillO=(c,s=20)=>wait_(c,s,'__op');
      const mid=s=>p.evaluate(s=>{const e=document.querySelector(s);if(!e||!e.getClientRects().length||getComputedStyle(e).visibility==='hidden'||e.closest('.hide'))return null;const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,e.textContent,r.width]},s);
      const tap=async(x,y,ms=60)=>{if(touch){await T('touchStart',[x,y]);await w(ms);await T('touchEnd')}else{await p.mouse.move(x,y);await p.mouse.down();await w(ms);await p.mouse.up()}};
      const hold=async d=>{if(touch)await T('touchStart',await mid(d>0?'#mvR':'#mvL'));else await p.keyboard.down(d>0?'ArrowRight':'ArrowLeft')},off=async d=>{if(touch)await T('touchEnd');else await p.keyboard.up(d>0?'ArrowRight':'ArrowLeft')};
      const box=sel=>p.evaluate(s=>{const e=document.querySelector(s);if(!e||e.closest('.hide')||getComputedStyle(e).display==='none')return null;const r=e.getBoundingClientRect();return r.width?[r.left,r.top,r.right,r.bottom]:null},sel),press=async sel=>{const q=await mid(sel);if(!q)return 0;await tap(q[0],q[1]);return 1},down=()=>press('#panel [data-a=buyfl]');
      const blow=async ms=>{const q=await mid('#hzb');if(touch&&q)await tap(q[0],q[1],ms);else{await p.keyboard.down('KeyJ');await w(ms);await p.keyboard.up('KeyJ')}};
      const clear=async()=>{if(!touch)return true;const b=await box('#hzb'),all=await Promise.all(['#mvL','#mvR','#rl'].map(box)),hit=(a,b)=>a&&b&&a[0]<b[2]&&b[0]<a[2]&&a[1]<b[3]&&b[1]<a[3];return !!b&&!all.some(q=>hit(b,q))&&b[0]>=0&&b[1]>=0&&b[2]<=W&&b[3]<=H};
      const open=async q=>{await p.goto(q);await p.waitForFunction(()=>window.__t&&__t.X('!!P&&U>9'),null,{timeout:40000});await p.evaluate(()=>{const b=document.getElementById('tst');if(b)b.remove()});await X('window.__say=[];{const a=mSay;mSay=(s,...r)=>{__say.push(s);return a(s,...r)}};1')};
      /* ---------- floor 10 ---------- */
      await open(name==='v3'?V2+'?test&v3&go=lid':url+'?test&go=lid');if(name==='v3')say(await X('V3&&!!M.ldl'),name,'this is Deepshift V3, after its opening');await X('M.pax=1;M.hz1=M.hzf=M.hzs=M.hzk=M.hzh=1;M.zg3=1;M.hzl=1;M.ldf=1;M.lds=0;M.crs=1;M.crd=0;M.crk=[[0,3,4,1,0,4,3]];1');
      await till('F.D===9&&!TRP',8);{const d=await X('P.x<F.gate.x?1:-1');await hold(d);await till('Math.abs(P.x-F.gate.x)<1.1',6);await off(d)}say(await till('F.D===9&&cur===300&&!TRP',8),name,'floor 9, beside the ladder');await w(700);await down();say(await till('F.D===10&&!TRP',10),name,'floor 10');
      for(let i=0;i<3;i++){say(await till('dgHeld()&&hzUp()&&!HZ.ph',30),name,`the mole holds stone ${i+1} out, the Strike button is there`);await w(400);
        if(!i){if(touch)say(await clear(),name,'the button lies on nothing');await blow(70);say(await till('__say.some(s=>/Too soft/.test(s))',3)&&await X('M.lds===0'),name,'a tap is too weak, and he says so');await till('!HZ.k&&dgHeld()',5);await w(300)}
        await blow(900);if(!await till(`M.lds===${i+1}`,3)){await till('!HZ.k&&!HZ.ph&&dgHeld()',25);await blow(900)}say(await till(`M.lds===${i+1}`,3),name,`with all his weight: stone ${i+1} is in two`)}
      say(await till('dgCork()&&DGS.c',9),name,'the round one slips and sits in the hole like a cork');say(await till('__say.some(s=>/One.sneeze/.test(s))',25),name,'he has an idea');say(await till('M.crp===1',14),name,'the three have fetched his crate');
      say(await till('HZ.ph==="s"',22),name,'the giant sneezes');say(await till('M.lds===4',3),name,'the stone is out',await X('[HZ.ph,HZ.t.toFixed(1),M.lds,DGS.v,DGS.st,(P.x-F.gate.x).toFixed(1),FT?1:0].join(" ")'));say(await till('__say.some(s=>/waking up/.test(s))',9),name,'"He\'s waking up!"');
      if(!await till('cur===300&&!P.tum',4)){const d=await X('P.x<F.gate.x?1:-1');await hold(d);await till('Math.abs(P.x-F.gate.x)<1.1',5);await off(d)}await till('cur===300',3);await w(800);
      say(/to the cook/.test((await mid('#panel [data-a=buyfl]')||[])[2]||''),name,'"to the cook" stands on the button');await down();
      /* ---------- the kitchen ---------- */
      say(await till('OPQ.on===1',14),name,'down the ladder, and there is the kitchen');say(await tillO('kkAsk()==="ladle"',14),name,'he holds the ladle in his hand and is asked');await w(450);
      {const q=await mid('#hzb');say(!!q&&q[0]-q[3]/2>=0&&q[0]+q[3]/2<=W&&q[1]+q[3]/2<=H,name,'the button is in the picture');say(!await box('#mvL')&&!await box('#panel')&&!await box('#hud .pill'),name,'and nothing else')}
      if(name===IDLE){await w(6500);say(await O('KK.p==="w"&&KK.up<.6'),name,'who takes his time: they wait')}
      await blow(80);say(await tillO('KK.p==="g"',2),name,'the hands meet');say(await tillO('KK.p==="b"',name==='computer'?30:12)&&await O('KK.wl>.8'),name,'water runs into the bare kettle, and it smells of nothing');say(await tillO('kkAsk()==="turnip"',9),name,'the crate has come down');await w(400);
      for(let i=0;i<7;i++){await blow(60);if(!await tillO(`KK.n>=${i+1}`,2)){await w(350);await blow(60)}say(await tillO(`KK.n===${i+1}`,2.5),name,`turnip ${i+1}`);
        if(i===1&&name===IDLE){await w(1500);const u=await O('KK.up');await w(5000);say(await O('KK.up')>=u-.05&&await O('KK.up<=2.2')&&await O('KK.p==="t"&&KK.ey<.5'),name,'he dawdles: the head comes up a little, the eye stays a crack',await O('[KK.up.toFixed(2),KK.ey.toFixed(2)].join(" ")'))}
        if(i===2&&name===TURN){await p.setViewportSize({width:H,height:W});await w(900);const q=await mid('#hzb');say(!!q&&q[0]<H&&q[1]<W&&await O('SW===844&&SH===390'),name,'the phone is turned: the button is in the picture');await p.setViewportSize({width:W,height:H});await w(900);say(await O('SW===390&&SH===844'),name,'and back')}
        await w(330)}
      say(await tillO('KK.p==="y"',6),name,'the giant yawns');say(await tillO('KK.p==="u"||KK.p==="e"',14),name,'and the supper begins');
      for(let i=0;i<3;i++){say(await tillO('kkAsk()==="bowl"',14),name,`gulp ${i+1}`);await w(380);await blow(60);await tillO(`KK.sp===${i+1}`,2.5)}
      /* ---------- the morning ---------- */
      say(await tillO('MRN.on&&MRN.p==="d"',34),name,'it gets dark');say(await tillO('MRN.p==="z"&&S.film<.2',12),name,'a morning in his garden');say(await tillO('S.st==="drive"&&MRN.p==="-"',16),name,'the post is back, the mallet in his hands');
      if(name===IDLE){let h=await O('PO.to'),up=0;for(let i=0;i<40;i++){await w(200);const q=await O('PO.to');if(q>h+.001)up=q-h;h=q}say(!up,name,'nobody pushes the post up from below any more',up||'')/* (he strikes by himself meanwhile: that is allowed) */}
      if(name===TURN){await p.setViewportSize({width:H,height:W});await w(700);await p.setViewportSize({width:W,height:H});await w(700);say(await O('S.st==="drive"'),name,'turned and back: he still stands there')}
      for(let i=0;i<9&&await O('S.st==="drive"');i++){await tap(W*.55,H*.72,240);await w(900)}say(await tillO('S.st==="home"||S.st==="in"',4),name,'the post is level with its neighbours');
      say(await tillO('MRN.p==="k"',14),name,'he goes back up to it');if(name!==HURRY){await w(150);await tap(W*.5,H*.7)}say(await tillO('MRN.nk||MRN.t>1&&MRN.p==="k"',4),name,'he knocks');if(name===HURRY){for(let i=0;i<30&&await X('OPQ.on');i++){await tap(W*.5,H*.7);await w(260)}}
      /* ---------- what remains ---------- */
      say(await till('!OPQ.on&&!window.OPENING&&scene==="town"&&M.lds===5',40),name,'and out into the street');await w(1600);
      say(await X('gnDone()&&GNH.st==="nap"&&GNZ&&Math.abs(P.x-GNO)<1.5'),name,'he stands beside his garden, the hen sleeps on the post');say(!await X('playerLook().ldl'),name,'the ladle is the cook\'s again');
      say(await X('Math.abs(cv.width-innerWidth*dpr)<2&&U>9'),name,'the picture has its size again');if(touch)say(!!await box('#mvL')&&!!await box('#mvR'),name,'the arrows are there');
      {const x=await X('P.x');await hold(-1);await w(700);await off(-1);await w(150);say(await X('P.x')<x-.6,name,'and every press is the game\'s again',(await X('P.x')-x).toFixed(2));await w(300);const y=await X('P.x');await w(500);say(await X('P.x')===y,name,'he stands when it is let go')}
      say(!await X('__say.some(s=>/Off to the Forge|Next up/.test(s))'),name,'nobody sends him anywhere yet');
      // floor 10 again
      await X('M.said={};tMine(10);P.x=F.gate.x-1;P.face=1;1');await w(2600);say(await X('!!CR&&CR.w.sup===10&&CR.m.length===2&&CR.m.every(m=>m.zz)'),name,'floor 10: a mole and a rat lie there and sleep');say(await till('__say.some(s=>/Let them sleep/.test(s))',4),name,'"Shh! Let them sleep."');await w(500);
      say(!await box('#panel [data-a=buyfl]')&&!!await box('#panel [data-a=ladup]'),name,'the button leads up and nowhere else');if(!touch){await p.keyboard.press('ArrowDown');await w(900);say(await X('F.D===10&&!TRP'),name,'nor does the key')}
      await press('#panel [data-a=ladup]');say(await till('F.D===9&&!TRP',10),name,'and up he goes');
      const ls=await p.evaluate(()=>Object.keys(localStorage));say(!ls.length,name,'nothing is written into the browser',ls.join(' '));
      if(name==='upright'||part){await open(V2+'?test&go=mine&at=way');await X('M.deep=11;M.ldl=0;M.slp=undefined;tMine(10);1');await w(500);say(await X('!gnDone()&&!dgOn()&&!lidOn()&&!kitOff()'),name,'v2 by itself knows nothing of it')}
      say(!errs.length,name,'no errors',errs.slice(0,3).join(' | '))
    }catch(e){say(0,name,e.message.split('\n')[0].slice(0,260),errs.slice(0,2).join(' | '))}await ctx.close()};
  const Q=Object.entries(VIEWS).filter(([n])=>n.includes(part));await Promise.all([0,1].map(async()=>{while(Q.length)await one(Q.shift())}));
  await br.close();if(srv)srv.close();console.log(bad?bad+' BAD':'ALL GOOD');process.exit(bad?1:0)})().catch(e=>{console.log('BAD',e.message);process.exit(1)});
