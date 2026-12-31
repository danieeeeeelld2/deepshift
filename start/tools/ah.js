// The giant who nearly sneezes, with real fingers and at its own speed (start/?go=ah). In a fight: the scraping stops, he draws breath, both creatures stop in the middle of whatever they do and hold their breath, and nobody strikes.
// A held Strike is the fright: they are thrown over, and he calms down. Nobody frightens him: they lie flat, he sneezes, the gust rolls the miner along and does him no harm; who rolls into it himself stays on his feet. Outside a fight the same,
// with the round Strike button where the panel was: a tap is too weak, held and let go it is the fright, and a block of ore comes down beside him; no creature of the floor starts a fight meanwhile. V2 without the opening knows nothing of it.
//   node start/tools/ah.js [part of a screen's name] [--url http://…/start/]      four screens, two and a half minutes; nothing else should run beside it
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
      const btn=async(sel,ms)=>{/* ms: how long the finger stays; a text: until that is so, and a moment longer */const wt=async()=>{if(typeof ms==='string'){await till(ms,4);await w(70)}else await w(ms)};if(touch){const q=await mid(sel);if(!q)return 0;await T('touchStart',[q[0],q[1]]);await wt();await T('touchEnd')}else{await p.keyboard.down('KeyJ');await wt();await p.keyboard.up('KeyJ')}return 1},UP='FT?!!FT.p.ch&&FT.p.ch.t>=AW[M.wpn].hv.ch:!!HZ.k&&HZ.k.m==="c"&&HZ.k.t>=AW[M.wpn].hv.ch';
      await open(url+'?test&go=ah');say(await till('!!FT&&FT.foes.length===2',6)&&await X('F.D===8'),name,'floor 8: a rat and a mole stand before him');await X('FT.foes.forEach(f=>{f.hp=f.max=1e6});FT.p.hp=FT.p.max=1e6;1');
      say(await till('HZ.ph==="n"',8),name,'the scraping gets slower and stops');say(await till('HZ.ph==="a"',8)&&await X('HZ.T>5'),name,'he draws breath, the first time in two goes');
      await w(900);say(await X('FT.foes.every(f=>f.held&&f.hb>.6)'),name,'both hold their breath',await X('FT.foes.map(f=>f.k+" "+f.st+" "+(f.hb||0).toFixed(2)).join(", ")'));
      {const x0=await X('FT.foes.map(f=>f.x.toFixed(3)).join()'),hp=await X('FT.p.hp');await w(1100);say(x0===await X('FT.foes.map(f=>f.x.toFixed(3)).join()')&&hp===await X('FT.p.hp'),name,'neither moves nor strikes')}
      // the fright
      await btn('#fst',UP);say(await till('HZ.ph==="f"',1.5),name,'a held blow is the fright');say(await till('FT.foes.every(f=>f.down||f.fly||f.tpT>0)',1.5),name,'his start throws both of them over',await X('FT.foes.map(f=>f.k+" "+!!f.down+" "+!!f.fly).join(", ")'));
      say(await till('HZ.ph===""',5)&&await X('!!HZ.sy&&/hiccups/.test(HZ.sy[0])&&!__say.some(s=>/hiccups/.test(s))'),name,'and it is over; what he thinks of it he keeps for a quiet moment',await X('__say.join(" | ")'));
      // the sneeze, standing
      await X('FT.p.hp=FT.p.max;FT.foes.forEach(f=>{f.st="walk";f.t=0});HZ.w=.05;1');say(await till('HZ.ph==="a"',10)&&await X('HZ.T===3'),name,'the next time it takes him one go');
      say(await till('FT.foes.every(f=>f.flat>.8)',5),name,'they throw themselves flat');say(await till('HZ.ph==="s"',3),name,'he sneezes');const hp0=await X('FT.p.hp'),px=await X('FT.p.x');
      say(await till('!!FT.p.tum',2.5),name,'the gust rolls him along');say(await till('!FT.p.tum',2.5),name,'he is on his feet again');say(await X('FT.p.hp')>=hp0&&Math.abs(await X('FT.p.x')-px)>1,name,'it carried him off and did him no harm',(await X('FT.p.x')-px).toFixed(2));
      say(await till('!!HZ.sy&&/sneeze/.test(HZ.sy[0])&&HZ.ph===""',5)&&await X('!__say.some(s=>/sneeze/.test(s))'),name,'and nobody chats in the middle of a fight');
      // rolling into it himself
      if(name!=='narrow'){await X('FT.p.hp=FT.p.max;FT.p.rc=3;HZ.w=.05;1');await till('HZ.ph==="s"',12);const go=await till('HZ.t>hzAt(FT.p.x)-.13||HZ.hu',2);if(touch){const q=await mid('#fgd');await tap(q[0],q[1],40)}else await p.keyboard.press('KeyK');await w(500);say(await X('!FT.p.tum'),name,'who rolls into the gust stays on his feet');await till('HZ.ph===""',5)}
      // outside a fight
      await X('FT.foes.forEach(f=>{f.hp=1;aDmg(f,99,{})});1');say(await till('!FT',14),name,'the fight is won');say(await till('__say.filter(s=>/frightened his sneeze/.test(s)).length===1&&M.hzf===1&&!HZ.sy',12),name,'now he says it, once',await X('__say.join(" | ")'));await X('window.__calm=1;P.x=F.veins[1].x+1.1;P.face=-1;P.st=0;F.chunk=null;HZ.w=1e9;1');await w(900);
      const pan=()=>p.evaluate(()=>{const e=document.getElementById('panel');return !e.classList.contains('hide')});say(await pan(),name,'he works at a rock, and the panel is up');
      await X('__say.length=0;M.hzh=0;HZ.w=.05;1');say(await till('HZ.ph==="a"',10),name,'and he hears it again');await w(500);const hz=async()=>touch?!!await mid('#hzb'):X('hzUp()');say(await hz()&&!await pan(),name,'the Strike button stands where the panel was');
      if(touch)say(await p.evaluate(()=>{const R=id=>document.getElementById(id).getBoundingClientRect(),a=R('hzb');return ['mvL','mvR','rl'].every(k=>{const b=R(k);return !b.width||a.right<=b.left-4||b.right<=a.left-4||a.bottom<=b.top-4||b.bottom<=a.top-4})&&a.bottom<=innerHeight&&a.width>=60}),name,'it lies on no other button');
      await btn('#hzb',60);await w(450);say(await X('HZ.ph==="a"')&&await X('__say.some(s=>/Too soft/.test(s))'),name,'a tap is too weak, and he says so',await X('HZ.ph+" "+HZ.t.toFixed(2)+" "+__say.join(" | ")'));
      await btn('#hzb',UP);say(await till('HZ.ph==="f"',1.2),name,'held and let go it is the fright',await X('HZ.ph+" "+HZ.t.toFixed(2)'));
      say(await till('HZ.ph===""&&!HZ.k',6),name,'it is over');say(await X('!F.chunk'),name,'and nothing falls out of the roof');await till('cur!==null&&cur<100&&!P.mv&&!AFT',6);await w(300);say(await pan()&&!(touch&&await mid('#hzb')),name,'the panel is back and the button gone');
      // a creature of the floor, and the gust
      await X('F.chunk=null;window.__calm=0;{const s=P.x<F.len/2?1:-1;putCr(8,{k:"rat",c:1,ks:undefined,el:0,tut:0,af:null},P.x+s*3.1);crKeep()}P.calm=performance.now()+9e3;/* at once: once the rat has noticed him the cook stays awake, and on a slow picture it is the quicker one */hzGo();1');say(await till('HZ.ph==="a"',10),name,'once more, and a rat is near');
      await w(900);say(await X('!FT&&CR&&CR.m.every(m=>m.hb>.5)'),name,'it holds its breath as well',await X('FT?"fight":CR?CR.m.map(m=>(m.hb||0).toFixed(2)).join():"nobody"'));
      say(await till('HZ.ph==="s"',5),name,'nobody frightens him');const x1=await X('P.x');say(await till('!!P.tum',3),name,'the gust rolls him along');const dir=await X('P.tum?P.tum.d:1');await hold(dir);say(await till('!P.tum',3),name,'he gets up');const x2=await X('P.x');await w(500);await off(dir);const x3=await X('P.x');
      say(Math.abs(x2-x1)>1.2||x2<.9||await X('P.x>F.len-.9'),name,'a good way off',(x2-x1).toFixed(2));say(await X('!!FT')||(x3-x2)*dir>.25||x3<1||await X('P.x>F.len-1'),name,'an arrow that is held walks on',(x3-x2).toFixed(2));
      const ls=await p.evaluate(()=>Object.keys(localStorage));say(!ls.length,name,'nothing is written into the browser',ls.join(' '));
      if(name==='upright'||part){await open(V2+'?test&go=mine&at=way');await X('M.deep=10;M.ldl=0;M.slp=undefined;1');await w(300);await X('HZ.w=.01;HZ.s=1e6;1');await w(5200);say(await X('HZ.ph===""'),name,'v2 by itself knows nothing of it')}
      say(!errs.length,name,'no errors',errs.slice(0,3).join(' | '))
    }catch(e){say(0,name,e.message.split('\n')[0].slice(0,260),errs.slice(0,2).join(' | '))}await ctx.close()};
  const Q=Object.entries(VIEWS).filter(([n])=>n.includes(part));await Promise.all([0,1].map(async()=>{while(Q.length)await one(Q.shift())}));
  await br.close();if(srv)srv.close();console.log(bad?bad+' BAD':'ALL GOOD');process.exit(bad?1:0)})().catch(e=>{console.log('BAD',e.message);process.exit(1)});
