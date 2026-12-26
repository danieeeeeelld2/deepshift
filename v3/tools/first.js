// The first minute of V3 with real fingers, on five screens at once and at its own speed: every touch is answered at once, a held blow is a held blow, two fingers, a finger the phone takes away,
// a phone that is turned in the middle, and the whole way from the first blow to the fall and on to the next round. Nothing of v2's page may show, and no touch is left to the browser.
//   python3 v3/build.py && node v3/tools/first.js [part of a screen's name] [--url http://…/v3/]
// It needs a web server for the pictures and brings its own. Every line begins with ok or BAD; the last one is ALL GOOD or the number of BAD lines.
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const A=process.argv.slice(2),ui=A.indexOf('--url'),URL_=ui<0?null:A.splice(ui,2)[1],part=A[0]||'',root=path.join(__dirname,'..','..');
const TYPE={html:'text/html',js:'text/javascript',webp:'image/webp',mp3:'audio/mpeg',png:'image/png',woff2:'font/woff2'};
let bad=0;const say=(ok,...a)=>{if(!ok)bad++;console.log(ok?'ok ':'BAD',...a)};
const VIEWS={upright:[390,844,1],small:[320,568,1],lying:[844,390,1],tablet:[768,1024,1],computer:[1440,900,0]};
(async()=>{let srv=null,url=URL_;if(!url){srv=http.createServer((q,r)=>{let f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':TYPE[f.split('.').pop()]||'application/octet-stream'});r.end(b)})}).listen(0,'127.0.0.1');await new Promise(s=>srv.once('listening',s));url=`http://127.0.0.1:${srv.address().port}/v3/`}
  const br=await chromium.launch({args:['--autoplay-policy=user-gesture-required']});
  await Promise.all(Object.entries(VIEWS).filter(([n])=>n.includes(part)).map(async([name,[W,H,touch]])=>{const ctx=await br.newContext({viewport:{width:W,height:H},hasTouch:!!touch,isMobile:!!touch,deviceScaleFactor:1}),p=await ctx.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('requestfailed',r=>errs.push('not loaded: '+r.url().split('/').pop()));p.on('response',r=>{if(r.status()>=400)errs.push(r.status()+' '+r.url().split('/').pop())});
    try{await p.goto(url);await p.waitForFunction(()=>window.__v3&&__v3.S.film===0&&__v3.S.T>.3,null,{timeout:30000});
      const cdp=await ctx.newCDPSession(p),T=(type,...pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y,id=0])=>({x,y,id}))}),w=ms=>p.waitForTimeout(ms),ev=f=>p.evaluate(f),x=W*.5,y=H*.6;
      const press=touch?()=>T('touchStart',[x,y]):()=>p.mouse.down(),free=touch?()=>T('touchEnd'):()=>p.mouse.up();if(!touch)await p.mouse.move(x,y);
      await ev(()=>{const v=__v3;window.__N={t0:0,first:[],hits:0,seq:[],kept:0,all:0,menu:0,blank:0};addEventListener('touchstart',e=>{__N.all++;if(e.defaultPrevented)__N.kept++});addEventListener('contextmenu',()=>__N.menu++);
        // when a touch comes and when the figure answers it
        for(const k of['pointerdown'])window.addEventListener(k,()=>{},true);let was=null,st='';const f=()=>{requestAnimationFrame(f);const b=v.BL;if(b&&b!==was){__N.first.push(performance.now())}was=b;if(v.S.st!==st){st=v.S.st;__N.seq.push(st)}};f()});
      // nothing of the page underneath shows
      const seen=await ev(()=>[...document.querySelectorAll('body *')].filter(e=>e.id!=='game'&&!['SCRIPT','STYLE','OPTION'].includes(e.tagName)&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'&&+getComputedStyle(e).opacity>0).map(e=>e.id||e.className||e.tagName).slice(0,5));
      say(!seen.length,name,'nothing but the picture shows',seen.join(' '));
      // one short touch: a blow, at once
      let lag=[];for(let i=0;i<2;i++){const t=await ev(()=>{__N.first.length=0;return performance.now()});await press();const t1=await ev(()=>performance.now());await w(30);await free();await w(320);const a=await ev(()=>__N.first[0]||0);lag.push(a?Math.max(0,a-t1):999)}
      say(lag.every(v=>v<60),name,`a touch is answered after ${lag.map(v=>Math.round(v)).join(' and ')} ms`);
      // held: it winds up, and letting go is one big blow
      await ev(()=>{__v3.reset();__v3.S.film=0});await w(120);await press();await w(950);const c=await ev(()=>[__v3.CH,__v3.ME.coil]);await free();await w(60);const b=await ev(()=>__v3.BL?__v3.BL.pow:0);say(c[0]>.6&&c[1]>.9&&b>.95,name,`held for .95 s: wound up to ${c[1].toFixed(2)}, the blow has ${(+b).toFixed(2)} of his strength`);await w(500);
      if(touch){// two fingers: the second one neither strikes again and again nor leaves anything hanging
        await ev(()=>{__v3.reset();__v3.S.film=0});await w(100);await T('touchStart',[x,y,1]);await w(300);await T('touchStart',[x,y,1],[x*.4,y,2]);await w(300);await T('touchEnd',[x*.4,y,2]);await w(100);const one=await ev(()=>__v3.X('FI.size'));await T('touchEnd');await w(700);const r=await ev(()=>[__v3.X('FI.size'),__v3.CH]);say(one===1&&r[0]===0&&r[1]===0,name,'two fingers: one after the other let go, nothing stays pressed');
        // the phone takes the finger away in the middle of it (a call, a swipe from the edge): no blow
        await ev(()=>{__v3.reset();__v3.S.film=0});await w(100);await T('touchStart',[x,y]);await w(700);await ev(()=>{__N.first.length=0});await T('touchCancel');await w(300);const q=await ev(()=>[__v3.X('FI.size'),__N.first.length,__v3.PO.to,__v3.CH]);say(q[0]===0&&q[1]===0&&q[3]===0,name,'a finger the phone takes away strikes no blow')}
      // the whole way, with quick touches; the phone is turned twice on the way
      await ev(()=>{__v3.reset();__v3.S.film=0;__N.seq.length=0});const T0=Date.now();let turned=0,round=0,n=0;
      while(Date.now()-T0<70000){await press();await w(25);await free();n++;await w(330);const s=await ev(()=>[__v3.S.st,__N.seq.length,__v3.S.t]);
        if(touch&&(turned===0&&s[0]==='tower'||turned===2&&s[0]==='knock')){await p.setViewportSize({width:H,height:W});await w(500);turned++;await press();await w(700);await p.setViewportSize({width:W,height:H});await w(400);await free();turned++;const l=await ev(()=>{const c=document.getElementById('game'),r=c.getBoundingClientRect();return[Math.round(r.width),Math.round(r.height),innerWidth,innerHeight,__v3.X('FI.size')]});if(l[0]!==l[2]||l[1]!==l[3]||l[4])say(0,name,'turned in the middle, the picture has another size than the screen or a finger hangs',l.join(' '))}
        if(await ev(()=>__N.seq.includes('gone')&&__N.seq[__N.seq.length-1]!=='gone')){round=1;break}}
      const seq=await ev(()=>__N.seq),want=['tower','great','sit','knock','gone'];say(round&&want.every((s,i)=>seq.indexOf(s)>=0&&(!i||seq.indexOf(s)>seq.indexOf(want[i-1]))),name,`from the first blow to the fall in ${((Date.now()-T0)/1000).toFixed(0)} s with ${n} touches${turned?', turned '+turned+' times':''}: ${seq.join(' > ')}`);
      // the picture is there, no bare spot
      const px=await ev(async()=>{for(let i=0;i<60&&(__v3.S.film>0);i++)await new Promise(r=>setTimeout(r,60));__v3.draw();const c=document.getElementById('game'),x=c.getContext('2d');let e=0,N=0;for(let j=0;j<12;j++)for(let i=0;i<8;i++){const d=x.getImageData(c.width*(i+.5)/8|0,c.height*(j+.5)/12|0,1,1).data;N++;if(d[3]<250||d[0]+d[1]+d[2]<30)e++}return[e,N]});say(px[0]===0,name,`the picture covers the screen (${px[0]} of ${px[1]} spots bare)`);
      const k=await ev(()=>[__N.kept,__N.all,__N.menu,String(getSelection())]);if(touch)say(k[0]===k[1]&&!k[2]&&!k[3],name,`${k[1]} touches, ${k[1]-k[0]} left to the browser`);
      say(!errs.length,name,'no errors',errs.slice(0,3).join(' | '))
    }catch(e){say(0,name,e.message.split('\n')[0].slice(0,220),errs.slice(0,2).join(' | '))}await ctx.close()}));
  await br.close();if(srv)srv.close();console.log(bad?bad+' BAD':'ALL GOOD');process.exit(bad?1:0)})().catch(e=>{console.log('BAD',e.message);process.exit(1)});
