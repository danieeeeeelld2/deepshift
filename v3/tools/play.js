// Deepshift V3 with real fingers, on the very page he opens (v3/): the opening comes the first time and only then, and from there on it is an ordinary game that goes on where he left it.
// He comes up with the lift, takes the brass 1, walks, breaks a rock, clears the way down, goes down, meets the first rat, goes up again, has his Pickaxe sharpened, buys a Power, closes the page and opens it again.
//   python3 start/build.py && node v3/tools/play.js [part of a screen's name] [--url http://…/v3/]
// It brings its own web server. Every line begins with ok or BAD; the last one is ALL GOOD or the number of BAD lines. Two minutes for all four screens; nothing else should run beside it.
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const A=process.argv.slice(2),ui=A.indexOf('--url'),URL_=ui<0?null:A.splice(ui,2)[1],part=A[0]||'',root=path.join(__dirname,'..','..');
const TYPE={html:'text/html',js:'text/javascript',webp:'image/webp',mp3:'audio/mpeg',png:'image/png',woff2:'font/woff2',webmanifest:'application/manifest+json'};
let bad=0;const say=(ok,...a)=>{if(!ok)bad++;console.log(ok?'ok ':'BAD',...a)};
const VIEWS={upright:[390,844],narrow:[320,568],lying:[844,390],tablet:[1024,768]};
(async()=>{let srv=null,url=URL_;if(!url){srv=http.createServer((q,r)=>{let f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':TYPE[f.split('.').pop()]||'application/octet-stream'});r.end(b)})}).listen(0,'127.0.0.1');await new Promise(s=>srv.once('listening',s));url=`http://127.0.0.1:${srv.address().port}/v3/`}
  const br=await chromium.launch({args:['--autoplay-policy=user-gesture-required']});
  const one=async([name,[W,H]])=>{const ctx=await br.newContext({viewport:{width:W,height:H},hasTouch:true,isMobile:true,deviceScaleFactor:1}),errs=[];let p,cdp;
    try{const w=ms=>p.waitForTimeout(ms),X=c=>p.evaluate(c=>__t.X(c),c),O=c=>p.evaluate(c=>__op.X(c),c),T=(type,...pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y,id=0])=>({x,y,id}))});
      const open=async()=>{if(p)await p.close();p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('requestfailed',r=>errs.push('not loaded: '+r.url().split('/').pop()));p.on('response',r=>{if(r.status()>=400)errs.push(r.status()+' '+r.url().split('/').pop())});cdp=await ctx.newCDPSession(p);await p.goto(url+'?test')};
      const till=(c,s=12,h='__t')=>p.evaluate(([c,s,h])=>new Promise(r=>{const t=performance.now(),f=()=>{let k=0;try{k=window[h].X(c)}catch(e){}k?r(1):performance.now()-t>s*1000?r(0):requestAnimationFrame(f)};f()}),[c,s,h]);
      const mid=s=>p.evaluate(s=>{const e=document.querySelector(s);if(!e||!e.getClientRects().length)return null;const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,o=document.elementFromPoint(x,y);return e===o||e.contains(o)?[x,y]:null},s);
      const tap=async(x,y,ms=60)=>{await T('touchStart',[x,y]);await w(ms);await T('touchEnd')},press=async s=>{const m=await mid(s);if(m)await tap(...m);return !!m};
      const ls=()=>p.evaluate(()=>Object.keys(localStorage).sort().join(' ')),plate=()=>p.evaluate(()=>[document.getElementById('c1').textContent,document.getElementById('c1s').textContent,document.getElementById('d1').textContent,document.getElementById('d1s').textContent].join('|'));
      // he walks with the arrow until he is there
      const walk=async(x,s=9)=>{const r=await X(`P.x<${x}`),m=await mid(r?'#mvR':'#mvL');if(!m)return 0;await T('touchStart',m);const k=await till(r?`P.x>=${x}-.06`:`P.x<=${x}+.06`,s);await T('touchEnd');return k};
      const calm=()=>p.evaluate(()=>{const b=document.getElementById('tst');if(b)b.remove()});
      // the first time: the opening
      await open();await p.waitForFunction(()=>window.__op,null,{timeout:30000});await w(1500);say(await p.evaluate(()=>window.OPENING===1)&&!/deepshift-world\b(?!-)/.test(await ls()),name,'the first time the opening plays, and there is no save yet',await ls());
      // closed in the middle of it, and opened again
      await O('S.day=4;fallGo();1');await w(1500);await open();await p.waitForFunction(()=>window.__op,null,{timeout:30000});await w(500);say(await p.evaluate(()=>window.OPENING===1)&&await O('GOQ')==='fall',name,'closed while he falls: it goes on with the fall');
      await p.evaluate(()=>localStorage.setItem('deepshift-world-opening','lift'));await open();await p.waitForFunction(()=>window.__op&&__op.X('GA.ph')==='v',null,{timeout:30000});await w(2500);await O('A.p.x=lfB()-1.6;A.p.face=1;1');{const m=await mid('#mvR');await T('touchStart',m);await till('A.p.x>lfB()-.9',5,'__op');await T('touchEnd')}say(await till('LF.ph==="b"&&LF.rg===1',5,'__op'),name,'he rings the bell of the old lift');await till('LF.ph==="o"&&LF.t>.9',30,'__op');
      {const m=await mid('#mvR');await T('touchStart',m);await till('A.p.x>lfX()-.2',5,'__op');await T('touchEnd')}const g=await p.waitForFunction(()=>window.OPENING===0,null,{timeout:30000}).then(()=>1,()=>0);await calm();await w(900);
      say(g&&await X('V3&&scene==="town"&&room&&room.k==="lift"&&M.deep===1')&&/^0\|Copper\|0\|gems$/.test(await plate()),name,'the lift brings him up into a new game of V3',await plate());
      // the brass 1
      await X('M.said={};1');await till('room&&!room.rise',8);await w(500);const k1=await press('.lk[data-a=lf1]')||await (async()=>{const h=await X('JSON.stringify(HOT.map(r=>[r.x+r.w/2,r.y+r.h/2,String(r.fn||r.f||r.cb)]))');const L=JSON.parse(h).filter(r=>/liftGo/.test(r[2]));if(L[0])await tap(L[0][0],L[0][1]);return L.length})();
      say(await till('scene==="mine"&&!TRP&&!P.run',14),name,'the brass 1 takes him down');
      // a rock: he stands before it and digs by himself, no button
      await X('window.__calm=1;1');await walk(await X('F.veins[0].x-.8'));const t0=Date.now(),br1=await till('rkB(F.veins[0])',14),ore=await X('M.ore[0]');say(br1&&ore>=80,name,`the first rock breaks after ${((Date.now()-t0)/1000).toFixed(1)} s and gives ${ore} copper`);
      await till('HUO.n===M.ore[0]',4);await w(80);say((await plate()).startsWith(await X('num(M.ore[0])')+'|Copper|'),name,'the plate counts it',await plate());
      // taps in time with the ring: quicker
      {await walk(await X('F.veins[1].x-.8'));await till('atWork()',3);const t1=Date.now();let ok=0,n=0;while(!await X('rkB(F.veins[1])')&&Date.now()-t1<12e3){const h=await till('RG.ph>.74&&RG.ph<.84&&RG.tap!==RG.n',2.2);if(!h)break;const q=JSON.parse(await X('JSON.stringify([(F.veins[1].x-camX)*U,GY-.55*U])'));await tap(q[0],q[1],20);n++;ok+=await X('RG.ok?1:0')}
        say(await X('rkB(F.veins[1])'),name,`the second one with ${n} taps at the ring: ${((Date.now()-t1)/1000).toFixed(1)} s`)}
      // the way down
      await walk(await X('F.gate.x+.9'),14);const gm=await X('M.gems'),t2=Date.now(),op=await till('M.deep===2',22);say(op&&await X('M.gems')>gm,name,`he clears the way down in ${((Date.now()-t2)/1000).toFixed(1)} s and finds ${await X('M.gems')-gm} gems`);
      await X('window.__calm=0;1');const b=await till('pk==="lad"',3);say(b&&await press('[data-a=buyfl]'),name,'then there is a button to go down');say(await till('F&&F.D===2&&!TRP',12),name,'the ladder takes him to floor 2');
      // the first creature comes by itself
      await walk(await X('F.gate.x+3.2'));const f=await till('!!FT&&!!A&&A.phase==="fight"',30);say(f,name,'somebody comes to him, without a button');
      if(f){await w(900);const t3=Date.now();while(await X('!!FT')&&Date.now()-t3<45e3){const s=await mid('#fst');if(!s){await w(120);continue}const d=await X('(()=>{const f=A&&A.foes&&A.foes.filter(f=>f.hp>0)[0];return f?f.x-A.p.x:0})()');if(Math.abs(d)>1.5){const m=await mid(d>0?'#mvR':'#mvL');if(m){await T('touchStart',m);await w(130);await T('touchEnd')}}else{await tap(...s,40);await w(170)}}
        say(await X('!FT&&scene==="mine"&&(M.wins>0||M.deep>0)'),name,`the fight is over after ${((Date.now()-t3)/1000).toFixed(1)} s, wins ${await X('M.wins||0')}`)}
      // back up in the lift, over to the Forge
      await X('window.__calm=1;M.wd={};CR=null;1');await till('!FT&&!TRP&&!P.run&&scene==="mine"',6);await w(900);await walk(await X('F.lift.x+.2'),12);await till('pk==="lift"',4);await w(200);await press('.lk[data-a=lf0]');say(await till('room&&room.k==="lift"&&!room.rise',14),name,'the lift brings him back up');
      await X("M.ore[0]+=900;M.gems+=40;M.ing.glow=12;SAY=null;M.askNx=1e18;1");await w(500);{const q=JSON.parse(await X('JSON.stringify(typeof bkRect==="function"?bkRect():null)')||'null');if(!await press('#back')&&q)await tap(q.x!==undefined?q.x+q.w/2:q[0]+(q[2]-q[0])/2,q.y!==undefined?q.y+q.h/2:q[1]+(q[3]-q[1])/2)}
      say(await till('scene==="town"&&!room',4),name,'out of the lift house');await w(500);await walk(8.7,14);await till('pk==="b1"',3);await w(450);say(await press('[data-a=enter]')&&await till('room&&room.k==="forge"',4),name,'into the Forge');await w(800);
      const rack=async i=>{const q=JSON.parse(await X('JSON.stringify(HOT.filter(r=>/rackTap/.test(String(r.fn||r.f||r.cb))).map(r=>[r.x+r.w/2,r.y+r.h*.8]))'));if(q[i])await tap(...q[i],40);return q.length};
      const o0=await X('M.ore[0]'),n3=await rack(0);await w(60);await rack(0);await w(250);say(n3===3&&await X('M.wlv.pick')===1&&o0-await X('M.ore[0]')===500,name,'the smith sharpens the Pickaxe once, two quick taps or not',`Lv ${await X('(M.wlv.pick||0)+1')}, ${o0-await X('M.ore[0]')} copper`);
      // a Power out of the book, and one recipe
      await X('leaveRoom();enterRoom("apoth");SAY=null;1');await till('room&&room.k==="apoth"',4);await w(900);{const g0=await X('M.gems');await X("apSeal(M.pg||'fire');1");await w(800);await X("apSeal(M.pg||'fire');1");await w(200);say(await X('M.gems')===g0-25&&await X('!!M.spl.fire'),name,'the book sells him the Fireball for 25 gems',`${g0-await X('M.gems')}`)}
      // closed, and opened again
      const was=await X('save(),JSON.stringify([M.deep,M.ore,M.gems,M.wlv,Object.keys(M.spl),M.rec.rocks])');await w(200);await open();await p.waitForFunction(()=>window.__t,null,{timeout:30000});await w(1500);say(await p.evaluate(()=>!window.OPENING&&!window.__op)&&await X('JSON.stringify([M.deep,M.ore,M.gems,M.wlv,Object.keys(M.spl),M.rec.rocks])')===was,name,'closed and opened again: no opening, and everything is still his',was);
      const L=await ls();say(/(^| )deepshift-world( |$)/.test(L)&&!/deepshift-(v3|v2|next|testing|active)|deepshift-world-opening/.test(L),name,'only its own save is written',L);say(await p.title()==='Deepshift V3',name,'its name',await p.title());
    }catch(e){say(0,name,e.message.split('\n')[0])}say(!errs.length,name,'no errors',[...new Set(errs)].join(' | ').slice(0,400));await ctx.close()};
  const Q=Object.entries(VIEWS).filter(([n])=>n.includes(part));await Promise.all([0,1].map(async()=>{while(Q.length)await one(Q.shift())}));
  await br.close();if(srv)srv.close();console.log(bad?bad+' BAD':'ALL GOOD');process.exit(bad?1:0)})().catch(e=>{console.error(e);process.exit(1)});
