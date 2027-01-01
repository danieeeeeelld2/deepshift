// From the great view into the game, with real fingers, on four screens and at its own speed (start/?go=lift): the lift comes down, he walks to it with the arrow, a blow at it does him no harm, he stops before it and it takes him up,
// a touch makes the way up short, and in the dark a brand-new game begins in the lift house. Then: is it the very same game as v2/?go=new (sizes, buttons, the engine's own functions, nothing of the opening left over)?
// The lift man's three sentences come one after another, the brass 1 takes him down, he says what he wants down there, he walks, rolls and digs; back in the valley; a phone that is turned; a page that is left and opened again.
// And nothing is written into the browser.
//   python3 start/build.py && node start/tools/up.js [part of a screen's name] [--url http://…/start/]
// It brings its own web server. Every line begins with ok or BAD; the last one is ALL GOOD or the number of BAD lines. A minute and a half; nothing else should run beside it.
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const A=process.argv.slice(2),ui=A.indexOf('--url'),URL_=ui<0?null:A.splice(ui,2)[1],part=A[0]||'',root=path.join(__dirname,'..','..');
const TYPE={html:'text/html',js:'text/javascript',webp:'image/webp',mp3:'audio/mpeg',png:'image/png',woff2:'font/woff2'};
let bad=0;const say=(ok,...a)=>{if(!ok)bad++;console.log(ok?'ok ':'BAD',...a)};
const VIEWS={upright:[390,844,1],narrow:[320,568,1],lying:[844,390,1],computer:[1440,900,0]};
// everything by which one could tell a game that began with the opening from one that did not
const LOOK=`JSON.stringify({size:[SW,SH,K,OLW,U,GY,dpr],scene,room:room&&room.k,A:!!A,FT:!!FT,TRP:!!TRP,save:M.deep+' '+M.gems+' '+(M.fl[1]||[]).length,
  engine:[warhammer,pickaxe,ratHead,aHits,playerLook,shadowE,blowPose].map(f=>String(f).length),SV:Object.keys(SV).map(k=>k+SV[k]).sort().join(),LO:Object.keys(LO).map(k=>k+LO[k]).sort().join(),
  body:document.body.className,title:document.title,
  seen:[...document.querySelectorAll('body *')].filter(e=>!['SCRIPT','STYLE','OPTION'].includes(e.tagName)&&e.id&&!/^d1s?$/.test(e.id)/* how wide the digits of the coins are depends on the seconds he has dug */&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'&&+getComputedStyle(e).opacity>0).map(e=>{const r=e.getBoundingClientRect();return e.id+' '+[r.left,r.top,r.width,r.height].map(Math.round)}),
  inline:[...document.querySelectorAll('#game,#mvL,#mvR,#rl,#mv,#panel,#hud,#fui,#fst,#fgd')].filter(e=>e.getAttribute('style')&&!(e.id==='rl'&&e.style.display==='none')).map(e=>e.id+':'+e.getAttribute('style').replace(/url\\([^)]*\\)/g,'url').replace(/\\s/g,'').slice(0,60)).sort()})`;
(async()=>{let srv=null,url=URL_;if(!url){srv=http.createServer((q,r)=>{let f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':TYPE[f.split('.').pop()]||'application/octet-stream'});r.end(b)})}).listen(0,'127.0.0.1');await new Promise(s=>srv.once('listening',s));url=`http://127.0.0.1:${srv.address().port}/start/`}
  const br=await chromium.launch({args:['--autoplay-policy=user-gesture-required']});
  const one=async([name,[W,H,touch]])=>{const opt={viewport:{width:W,height:H},hasTouch:!!touch,isMobile:!!touch,deviceScaleFactor:1},ctx=await br.newContext(opt),p=await ctx.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('requestfailed',r=>errs.push('not loaded: '+r.url().split('/').pop()));p.on('response',r=>{if(r.status()>=400)errs.push(r.status()+' '+r.url().split('/').pop())});
    try{const cdp=await ctx.newCDPSession(p),T=(type,...pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y,id=0])=>({x,y,id}))}),X=c=>p.evaluate(c=>__op.X(c),c),w=ms=>p.waitForTimeout(ms);
      const till=(c,s=20)=>p.evaluate(([c,s])=>new Promise(r=>{const t=performance.now(),f=()=>{let k=0;try{k=__op.X(c)}catch(e){}k?r(1):performance.now()-t>s*1000?r(0):requestAnimationFrame(f)};f()}),[c,s]);
      const mid=id=>p.evaluate(id=>{const r=document.getElementById(id).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]},id);
      const tap=async(x,y,ms=70)=>{if(touch){await T('touchStart',[x,y]);await w(ms);await T('touchEnd')}else{await p.mouse.move(x,y);await p.mouse.down();await w(ms);await p.mouse.up()}};
      const hold=async(id,key)=>{if(touch){await T('touchStart',await mid(id))}else await p.keyboard.down(key)},let_=async key=>{if(touch)await T('touchEnd');else await p.keyboard.up(key)};
      // the way up, once in full and once cut short by a touch
      const ride=async skip=>{await p.goto(url+'?test&go=lift');await p.waitForFunction(()=>window.__op&&__op.X('GA.ph')==='v',null,{timeout:name==='computer'?90000:30000});/* the big screen is slow without a graphics card, slower still beside other checks */
        await p.evaluate(()=>{window.__said=[];const b=document.getElementById('tst');if(b)b.remove();const f=()=>{requestAnimationFrame(f);if(window.OPENING===0){const s=__op.X('room?room.say:""');if(s&&__said[__said.length-1]!==s)__said.push(s)}};f()});const o=await till('LF.ph==="o"&&LF.t>.9',30);if(!skip){say(o,name,'the lift comes down and opens its gate');
          await X('A.p.x=lfX()-1.2;A.p.face=1;1');await hold('fst','KeyJ');await w(60);await let_('KeyJ');await w(700);say(await X('LF.ph==="o"&&A.p.hp===A.p.max&&(A.p.hp>0)'),name,'a blow at the cage: it stands there still, and he is unharmed');
          await X('A.p.x=lfX()-2.2;A.p.face=1;1');await w(1500);say(await X('LF.ph==="o"'),name,'it waits for him as long as he stands somewhere else')}
        else await X('A.p.x=lfX()-2.2;A.p.face=1;1');
        await hold('mvR','KeyD');await till('A.p.x>lfX()-.2',6);await let_('KeyD');const i=await till('LF.ph==="i"||LF.ph==="u"',4);if(!skip)say(i,name,'he stops before it and steps in');
        await w(450);const off=await p.evaluate(()=>['mvL','mvR','fgd','fst'].filter(i=>{const e=document.getElementById(i);return e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'&&!e.closest('.hide')}));if(!skip)say(!off.length,name,'no button stays while he is in it',off.join(' '));
        await till('LF.ph==="u"&&LF.h>.8',8);const t0=Date.now();if(skip)await tap(W*.4,H*.3);const g=await p.waitForFunction(()=>window.OPENING===0,null,{timeout:30000}).then(()=>1,()=>0);return[g,(Date.now()-t0)/1000]};
      // beside it a new game that begins without the opening, taken to the same places
      const q=await ctx.newPage();await q.goto(url.replace(/start\/$/,'v2/')+'?test&go=new');await q.waitForFunction(()=>window.__t,null,{timeout:30000});await q.evaluate(()=>{document.getElementById('tst').remove();window.__calm=1;__t.X('goUp(1);1')});await p.bringToFront();
      const cmp=async(where,ms)=>{const [y,x]=await Promise.all([w(ms).then(()=>p.evaluate(l=>__t.X(l),LOOK)),q.waitForTimeout(ms).then(()=>q.evaluate(l=>__t.X(l),LOOK))]).then(r=>r.map(v=>JSON.parse(v)));x.title=y.title;y.body=y.body.replace(/\bkb\b ?/,'').trim();x.body=x.body.replace(/\bkb\b ?/,'').trim();
        const df=[];for(const k in x){const a=JSON.stringify(x[k]),b=JSON.stringify(y[k]);if(a!==b)df.push(Array.isArray(x[k])?k+': '+y[k].filter(v=>!x[k].includes(v)).join(' ; ')+' INSTEAD OF '+x[k].filter(v=>!y[k].includes(v)).join(' ; '):k+' '+b.slice(0,120)+' instead of '+a.slice(0,120))}
        say(!df.length&&y.title==='Deepshift Start',name,where+': the very same as in a new game without the opening',df.join(' || ').slice(0,700))};
      const a=await ride(0);say(a[0],name,`it takes him up into the dark, and the game begins (${a[1].toFixed(1)} s from the ground)`);
      await cmp('the lift house',1500);
      if(name==='upright'||name==='lying'||part){await p.waitForFunction(()=>__said.length>6,null,{timeout:60000}).catch(()=>0);const d=await p.evaluate(()=>__said);say(d.length===7&&[/bell/,/in your hand/,/cloud of soup/,/asleep/,/needs its ladle/,/Dig the way free/,/brass 1/].every((r,i)=>r.test(d[i])),name,'the lift man says seven things, one after another',d.join(' / '));say(await till('M.ldl===1&&!room.tk&&!!playerLook().ldl',9),name,'the ladle he has brought up is in his belt')}
      // the brass 1, and down he goes
      const P1=await X('(()=>{const L=liftLay(U,GY),z=L.ts,b=room.fbox;return [b.x+12+z/2,b.y+12+Math.max(22,.4*z)-4+L.rp*.6]})()');
      if(P1){await tap(P1[0],P1[1]);const m=await till('scene==="mine"&&F&&F.D===1&&!TRP',14);say(m,name,'the brass 1 takes him down to floor 1');await q.evaluate(()=>__t.X('liftGo(1);1'));await q.waitForFunction(()=>__t.X('scene==="mine"&&!!F&&!TRP'),null,{timeout:15000});
        const v=await till('SAY&&/ladle/.test(SAY.t||SAY.s||SAY.text||JSON.stringify(SAY))',9);say(v,name,'down there he says what he wants');
        const x0=await X('P.x');await hold('mvR','ArrowRight');await w(500);await let_('ArrowRight');const x1=await X('P.x');say(x1>x0+.5,name,`he walks (${(x1-x0).toFixed(2)})`)}
      if(touch){const s0=await X('JSON.stringify([SW,SH])');await p.setViewportSize({width:H,height:W});await w(700);const s1=await X('JSON.stringify([SW,SH,scene])');await p.setViewportSize({width:W,height:H});await w(700);const s2=await X('JSON.stringify([SW,SH])');say(s1===JSON.stringify([H,W,'mine'])&&s2===s0,name,'a phone that is turned: the picture turns with it, and back',s1)}
      // and the valley, where the walking buttons stand at another place
      for(const e of[p,q])await e.evaluate(()=>__t.X('goUp(1);1'));await w(900);for(const e of[p,q])await e.evaluate(()=>{__t.X('leaveRoom();P.x=16.2;P.face=1;1');__t.snapCam()});await cmp('the valley',1300);await q.close();
      const ls=await p.evaluate(()=>Object.keys(localStorage));say(!ls.length,name,'nothing is written into the browser',ls.join(' '));
      if(name==='upright'||part){const b=await ride(1);say(b[0]&&b[1]<1.6&&b[1]<a[1]-1.5,name,`a touch on the way up: the game begins at once (${b[1].toFixed(1)} s)`);
        // he leaves it and comes back: everything from the first moment
        await p.evaluate(()=>{Object.defineProperty(document,'hidden',{get:()=>true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))});await w(300);
        await Promise.all([p.waitForNavigation({timeout:15000}),p.evaluate(()=>{Object.defineProperty(document,'hidden',{get:()=>false,configurable:true});document.dispatchEvent(new Event('visibilitychange'))})]);await p.waitForFunction(()=>window.__op&&window.OPENING===1,null,{timeout:30000});say(1,name,'left and opened again: it begins from the first moment')}
      say(!errs.length,name,'no errors',errs.slice(0,3).join(' | '))
    }catch(e){say(0,name,e.message.split('\n')[0].slice(0,260),errs.slice(0,2).join(' | '))}await ctx.close()};
  const Q=Object.entries(VIEWS).filter(([n])=>n.includes(part));await Promise.all([0,1].map(async()=>{while(Q.length)await one(Q.shift())}));
  await br.close();if(srv)srv.close();console.log(bad?bad+' BAD':'ALL GOOD');process.exit(bad?1:0)})().catch(e=>{console.log('BAD',e.message);process.exit(1)});
