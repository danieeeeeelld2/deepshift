// The first minute of V3 with real fingers, on five screens and at its own speed: every touch is answered at once, a held blow is a held blow, two fingers, a finger the phone takes away,
// a phone that is turned in the middle, and the whole way from the first blow until he has fallen down to the gallery, stands on his feet and has his four buttons (what he can do there: gallery.js). Nothing of v2's page may show, and no touch is left to the browser.
//   python3 start/build.py && node start/tools/first.js [part of a screen's name] [--url http://…/start/]
// It needs a web server for the pictures and brings its own. Every line begins with ok or BAD; the last one is ALL GOOD or the number of BAD lines. About a minute and a half; nothing else should run beside it.
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const A=process.argv.slice(2),ui=A.indexOf('--url'),URL_=ui<0?null:A.splice(ui,2)[1],part=A[0]||'',root=path.join(__dirname,'..','..');
const TYPE={html:'text/html',js:'text/javascript',webp:'image/webp',mp3:'audio/mpeg',png:'image/png',woff2:'font/woff2'};
let bad=0;const say=(ok,...a)=>{if(!ok)bad++;console.log(ok?'ok ':'BAD',...a)};
const VIEWS={upright:[390,844,1],small:[320,568,1],lying:[844,390,1],tablet:[768,1024,1],computer:[1440,900,0]},WAY=['tower','great','look','knock','hush','bonk','cork','gone','fall','gal'],FALL='fhrdto';
(async()=>{let srv=null,url=URL_;if(!url){srv=http.createServer((q,r)=>{let f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':TYPE[f.split('.').pop()]||'application/octet-stream'});r.end(b)})}).listen(0,'127.0.0.1');await new Promise(s=>srv.once('listening',s));url=`http://127.0.0.1:${srv.address().port}/start/`}
  const br=await chromium.launch({args:['--autoplay-policy=user-gesture-required']});
  const one=async([name,[W,H,touch]])=>{const ctx=await br.newContext({viewport:{width:W,height:H},hasTouch:!!touch,isMobile:!!touch,deviceScaleFactor:1}),p=await ctx.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('requestfailed',r=>errs.push('not loaded: '+r.url().split('/').pop()));p.on('response',r=>{if(r.status()>=400)errs.push(r.status()+' '+r.url().split('/').pop())});
    try{await p.goto(url);await p.waitForFunction(()=>window.__op&&__op.S.film===0&&__op.S.T>.3,null,{timeout:30000});
      const cdp=await ctx.newCDPSession(p),T=(type,...pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y,id=0])=>({x,y,id}))}),w=ms=>p.waitForTimeout(ms),ev=(f,a)=>p.evaluate(f,a),x=W*.5,y=H*.6;
      // waits on the game's own clock: a slow computer plays it slower, not otherwise
      const g=s=>ev(s=>new Promise(r=>{const t=__op.S.T+s,f=()=>__op.S.T>=t?r():requestAnimationFrame(f);f()}),s);
      const press=touch?()=>T('touchStart',[x,y]):()=>p.mouse.down(),free=touch?()=>T('touchEnd'):()=>p.mouse.up(),fresh=()=>ev(()=>{__op.reset();__op.S.film=0;__N.first.length=0});if(!touch)await p.mouse.move(x,y);
      await ev(ty=>{const v=__op;window.__N={fall:'',lit:0,first:[],seq:[],kept:0,all:0,menu:0,ty};addEventListener('touchstart',e=>{__N.all++;if(e.defaultPrevented||!e.cancelable)__N.kept++});// (one that comes while the screen is being turned can't be kept by any page)
       addEventListener('contextmenu',()=>__N.menu++);
        // when the figure answers a touch, and the parts one after the other
        let was=null,st='';__N.pic=0;const f=()=>{requestAnimationFrame(f);__N.pic++;const b=v.BL;if(b&&b!==was)__N.first.push([performance.now(),v.S.T,__N.pic]);was=b;if(v.S.st!==st){st=v.S.st;__N.seq.push(st)}if(st==='fall'){const q=v.X('TT.ph');if(!__N.fall.endsWith(q))__N.fall+=q;__N.lit=Math.max(__N.lit,v.X('TT.L.filter(l=>l.pk).length'))}};f()},touch?'touchstart':'pointerdown');
      // nothing of the page underneath shows
      const seen=await ev(()=>[...document.querySelectorAll('body *')].filter(e=>e.id!=='game'&&!['SCRIPT','STYLE','OPTION'].includes(e.tagName)&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'&&+getComputedStyle(e).opacity>0).map(e=>e.id||e.className||e.tagName).slice(0,5));
      say(!seen.length,name,'nothing but the picture shows',seen.join(' '));
      // one short touch: a blow, with the next picture
      const lag=[],pic=[];for(let i=0;i<2;i++){await ev(()=>{__N.first.length=0;__N.at=null;addEventListener(__N.ty,()=>{__N.at=[__op.S.T,__N.pic]},{once:true,capture:true})});await press();await g(.1);await free();await g(.45);const a=await ev(()=>[__N.first[0],__N.at]);lag.push(a[0]&&a[1]?a[0][1]-a[1][0]:9);pic.push(a[0]&&a[1]?a[0][2]-a[1][1]:99)}
      say(lag.every((v,i)=>v<.12||pic[i]<2),name,`a touch is answered after ${lag.map(v=>v.toFixed(2)).join(' and ')} s of the game (${pic.join(' and ')} pictures later)`);
      // held: it winds up, and letting go is one big blow
      await fresh();await g(.1);await press();await g(1.35);const c=await ev(()=>[__op.CH,__op.ME.coil]);await free();await ev(()=>new Promise(r=>requestAnimationFrame(r)));const b=await ev(()=>__op.BL?__op.BL.pow:0);say(c[0]>.6&&c[1]>.9&&b>.95,name,`held for 1.35 s: wound up to ${c[1].toFixed(2)}, the blow has ${(+b).toFixed(2)} of his strength`);await g(.5);
      if(touch){// two fingers: the second one neither strikes again and again nor leaves anything hanging
        await fresh();await g(.1);await T('touchStart',[x,y,1]);await g(.3);await T('touchStart',[x,y,1],[x*.4,y,2]);await g(.3);await T('touchEnd',[x*.4,y,2]);await g(.1);const n1=await ev(()=>__op.X('FI.size'));await T('touchEnd');await g(.7);const r=await ev(()=>[__op.X('FI.size'),__op.CH]);say(n1===1&&r[0]===0&&r[1]===0,name,'two fingers: one after the other let go, nothing stays pressed');
        // the phone takes the finger away in the middle of it (a call, a swipe from the edge): no blow
        await fresh();await g(.1);await T('touchStart',[x,y]);await g(.7);await ev(()=>{__N.first.length=0});await T('touchCancel');await g(.3);const q=await ev(()=>[__op.X('FI.size'),__N.first.length,__op.CH]);say(!q[0]&&!q[1]&&!q[2],name,'a finger the phone takes away strikes no blow')}
      // the whole way, with quick touches; the phone is turned twice on the way
      await fresh();await ev(()=>{__N.seq.length=0});const T0=Date.now(),G0=await ev(()=>__op.S.T);let turned=0,round=0,n=0,fists=0;
      while(Date.now()-T0<110000){await press();await g(.06);await free();n++;await g(.38);const s=await ev(()=>[__op.S.st,__op.KN.ans?1:0]);if(s[1])fists++;
        if(touch&&(turned===0&&s[0]==='tower'||turned===2&&s[0]==='knock')){await p.setViewportSize({width:H,height:W});await w(400);turned++;await press();await g(.5);await p.setViewportSize({width:W,height:H});await w(300);await free();turned++;const l=await ev(()=>{const c=document.getElementById('game'),r=c.getBoundingClientRect();return[Math.round(r.width),Math.round(r.height),innerWidth,innerHeight,__op.X('FI.size')]});if(l[0]!==l[2]||l[1]!==l[3]||l[4])say(0,name,'turned in the middle, the picture has another size than the screen or a finger hangs',l.join(' '))}
        if(await ev(()=>__N.seq.includes('fall')&&__N.seq[__N.seq.length-1]!=='fall')){round=1;break}}
      const seq=await ev(()=>__N.seq);say(round&&WAY.every((s,i)=>seq.indexOf(s)>=0&&(!i||seq.indexOf(s)>seq.indexOf(WAY[i-1])))&&fists>0,name,`from the first blow until he has fallen into the light, ${((await ev(()=>__op.S.T))-G0).toFixed(0)} s of the game with ${n} touches${turned?', turned '+turned+' times':''}: ${seq.join(' > ')}`);const fa=await ev(()=>[__N.fall,__N.lit]);say(fa[0]===FALL&&fa[1]>=8,name,`the fall goes through all its parts (${fa[0]}), ${fa[1]} of the nine things have shone`);
      {const l=await ev(()=>new Promise(r=>{const t=performance.now(),f=()=>{const q=__op.X('[GA.ph,GA.pads||0,A?A.p.x:0]');q[1]?r(q):performance.now()-t>15000?r(0):requestAnimationFrame(f)};f()}));say(l&&l[2]>4,name,`he lands, is on his feet and has his four buttons`)}
      // the picture is there, no bare spot
      const px=await ev(async()=>{for(let i=0;i<60&&(__op.S.film>0);i++)await new Promise(r=>setTimeout(r,60));__op.draw();const c=document.getElementById('game'),x=c.getContext('2d');let e=0,N=0;for(let j=0;j<12;j++)for(let i=0;i<8;i++){const d=x.getImageData((c.width*(i+.5)/8|0)-3,(c.height*(j+.5)/12|0)-3,7,7).data;N++;let q=0;for(let z=0;z<196;z+=4)if(d[z+3]<250||d[z]+d[z+1]+d[z+2]<30)q++;if(q>40)e++}return[e,N]});/* a bare spot is one all over: a single line of ink on the dark rock of the gallery is as dark */say(px[0]===0,name,`the picture covers the screen (${px[0]} of ${px[1]} spots bare)`);
      const k=await ev(()=>[__N.kept,__N.all,__N.menu,String(getSelection())]);if(touch)say(k[0]===k[1]&&!k[2]&&!k[3],name,`${k[1]} touches, ${k[1]-k[0]} left to the browser`);
      say(!errs.length,name,'no errors',errs.slice(0,3).join(' | '))
    }catch(e){say(0,name,e.message.split('\n')[0].slice(0,220),errs.slice(0,2).join(' | '))}await ctx.close()};
  const Q=Object.entries(VIEWS).filter(([n])=>n.includes(part));await Promise.all([0,1].map(async()=>{while(Q.length)await one(Q.shift())}));
  await br.close();if(srv)srv.close();console.log(bad?bad+' BAD':'ALL GOOD');process.exit(bad?1:0)})().catch(e=>{console.log('BAD',e.message);process.exit(1)});
