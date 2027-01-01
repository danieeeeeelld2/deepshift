// The way into The Long Evening (v2/way.js) on its own page, with real touches on four screens: node v2/tools/way.js [base url]
// Does he stop at the wall, does it take four blows and not one more or less, does the stone that rolls at him go by under whoever jumps or rolls and throw whoever stands there,
// can he pick up his boot and be called away from it, does the floor carry him all the way down into the hall and back up, and is the game the same once it is taken off again?
// Ends with ALL GOOD or the number of things that are wrong
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),ROOT=path.resolve(__dirname,'../..');
(async()=>{let base=process.argv[2],srv;if(!base){srv=http.createServer((q,r)=>{let f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':{html:'text/html',js:'text/javascript',mp3:'audio/mpeg',webp:'image/webp'}[f.split('.').pop()]||'application/octet-stream'});r.end(d)})}).listen(0);base='http://127.0.0.1:'+srv.address().port}
const b=await chromium.launch();let n=0;
const begin=async(p,bad)=>{await p.addInitScript(()=>{localStorage.setItem('deepshift-next','MINE');localStorage.setItem('deepshift-world','MINE')});await p.goto(base+'/new/way/?test');if(!await p.waitForFunction(()=>window.WAY&&WAY.W.st&&window.EVE&&EVE.EV.on&&EVE.EV.way,null,{timeout:40000}).then(()=>1,()=>0)){bad('it does not begin');return 0}
  // (by hand from here on: whole steps, so that a slow machine changes nothing)
  await p.evaluate(()=>{__t.X('window.__u0=update;update=()=>{};1');window.__go=s=>{for(let i=Math.round(s*60);i>0;i--)__t.X('__u0(1/60);1')}});await p.waitForTimeout(500);return 1};
const WALL=-10.6,ROLLS={upright:'jump',small:'roll',lying:'stand',tablet:'walk'};
await Promise.all([['upright',390,844],['small',320,568],['lying',844,390],['tablet',768,1024]].map(async([name,w,h])=>{const bad=m=>{n++;console.log('BAD',name,m)},c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:1,hasTouch:true,isMobile:true}),p=await c.newPage();p.on('pageerror',e=>bad('error: '+e.message.slice(0,200)));if(!await begin(p,bad))return;
  const cdp=await c.newCDPSession(p),J=(f,a)=>p.evaluate(f,a),go=s=>J(s=>__go(s),s),T=(t,...q)=>cdp.send('Input.dispatchTouchEvent',{type:t,touchPoints:q.map(([x,y,id])=>({x,y,id:id||1}))}),
    B=await J(()=>Object.fromEntries(['mvL','mvR','fgd','fst','fju'].map(i=>{const e=document.getElementById(i),r=e.getBoundingClientRect(),q=document.elementFromPoint((r.left+r.right)/2,(r.top+r.bottom)/2);return[i,[r.left,r.top,r.right,r.bottom,!!q&&(q===e||e.contains(q))]]}))),M=i=>[(B[i][0]+B[i][2])/2,(B[i][1]+B[i][3])/2],
    S=()=>J(()=>{const X=__t.X,W=WAY.W,E=EVE.EV;return{x:X('A.p.x'),y:E.y,g:E.g,gh:WAY.gh(X('A.p.x')),n:W.n,op:W.op,hu:W.hu,cov:W.cov,boot:W.boot&&W.boot.st,bx:W.boot&&W.boot.x,sit:E.sit||0,D:W.st.find(s=>s.k==='D').s,cam:X('camX'),vw:X('VW'),say:E.say&&E.say.s}}),
    // a finger on a button for so long
    hold=async(i,s)=>{await T('touchStart',M(i));await go(s);await T('touchEnd')},tap=async i=>{await T('touchStart',M(i));await go(.05);await T('touchEnd')};
  {const ids=Object.keys(B);for(const i of ids){const q=B[i];if(q[0]<0||q[1]<0||q[2]>w||q[3]>h||q[2]-q[0]<44||!q[4])bad('the button '+i+' cannot be pressed: '+q)}ids.forEach((a,i)=>ids.forEach((z,j)=>{if(j>i&&Math.hypot(M(a)[0]-M(z)[0],M(a)[1]-M(z)[1])<(B[a][2]-B[a][0]+B[z][2]-B[z][0])/2+2)bad('two buttons lie over one another: '+a+' '+z)}))}
  // he walks as long as the arrow is held, and the wall stops him: walking, jumping and rolling
  await hold('mvR',.8);await go(.3);let a=await S();await go(.5);let z=await S();if(Math.abs(z.x-a.x)>.05)bad('he walks on without a finger');await hold('mvR',4);a=await S();if(!(a.x<WALL-.3)||a.x<WALL-1.6)bad('he does not stop before the wall: '+a.x);
  await T('touchStart',[...M('mvR'),1]);await T('touchStart',[...M('mvR'),1],[...M('fju'),2]);await go(.7);await T('touchEnd');await go(.5);await tap('fgd');await go(1);z=await S();if(!(z.x<WALL-.2)||z.n)bad('he gets through the wall: '+z.x);if(Math.abs(z.y-z.gh)>.02)bad('he does not stand on the ground: '+z.y+' '+z.gh);
  // the chinks open one after another by themselves, and he looks through one
  await go(8);if(!await J(()=>WAY.W.ch.every(c=>c===1)))bad('the chinks do not all open: '+await J(()=>WAY.W.ch.join()));if(!await J(()=>WAY.W.sd.pk))bad('he never looks through a chink');if(!await J(()=>WAY.W.sd.n1))bad('the notes are not heard before the first blow');
  // the first blow; while the giant holds its breath no second one counts and he does not move off by himself
  await tap('fst');await go(.35);a=await S();if(a.n!==1||!(a.hu>0))bad('the first blow does nothing: '+JSON.stringify(a));await tap('fst');await go(.4);z=await S();if(z.n!==1)bad('a blow counts while nobody breathes');await go(5.5);z=await S();if(z.hu)bad('the giant never snores on');if(!await J(()=>WAY.W.dp))bad('it does not snore deeper than before');
  // the second one: what lay on top comes down, and one of them rolls at him
  await tap('fst');await go(.3);a=await S();if(a.n!==2)bad('the second blow does nothing');const t0=await J(()=>{let t=0;while(WAY.W.st.find(s=>s.k==='D').s!=='tip'&&t<3){__go(1/60);t+=1/60}return t});if(t0>=3)bad('nothing comes down');const how=ROLLS[name];
  if(how==='jump')await tap('fju');if(how==='roll'){await go(.2);await tap('fgd')}if(how==='walk')await T('touchStart',M('mvL'));let sat=0;for(let i=0;i<20;i++){await go(.1);if((await S()).sit>0)sat=1}if(how==='walk')await T('touchEnd');
  if(how==='stand'&&!sat)bad('the stone goes right through him');if((how==='jump'||how==='roll')&&sat)bad('whoever '+how+'s as it tips over is thrown down all the same');await go(2);z=await S();if(!['lie','roll'].includes(z.D))bad('the stone never comes to rest: '+z.D);if(z.sit)bad('he never gets up');
  {const q=await J(()=>WAY.W.st.map(s=>[s.k,s.x,s.y,s.a].join()).join(' '));if(/NaN|undefined/.test(q))bad('a stone is lost: '+q)}
  await hold('mvR',2.5);await go(.4);
  await tap('fst');await go(1.2);z=await S();if(z.n!==3||z.op)bad('the third blow: '+JSON.stringify(z));await tap('fst');await go(.3);z=await S();if(z.n!==4||!z.op)bad('the fourth blow does not open the way: '+JSON.stringify(z));
  // nobody has to wait: he can go at once. Here he waits, for the boot
  await go(4);if(!await J(()=>WAY.W.sd.pi))bad('he never calls for whoever whistles');await go(4.4);z=await S();if(!['take','stand'].includes(z.boot))bad('he does not go to his boot: '+z.boot);
  if(name==='small'||name==='lying'){/* called away from it in the middle */await tap('fju');z=await S();if(z.boot==='take')bad('the jump does not free him from the boot');await go(1);z=await S();if(Math.abs(z.y-z.gh)>.02)bad('he hangs in the air after it')}
  await go(8);z=await S();if(z.boot!=='stand')bad('the boot is never stood up: '+z.boot);if(z.cov>.001)bad('the rock never goes');
  // down the passage, over the ground all the way, without a leap of him or of the picture
  await T('touchStart',M('mvR'));{let q=await S(),worst=0,up=0,cm=0;for(let i=0;i<90&&q.x<4.5;i++){await go(.05);const r=await S();worst=Math.max(worst,Math.abs(r.y-r.gh));up=Math.max(up,r.y-q.y);cm=Math.max(cm,Math.abs(r.cam-q.cam));if(r.x-r.cam<.4||r.x-r.cam>r.vw-.4)bad('he leaves the picture at '+r.x.toFixed(1));q=r}if(worst>.06)bad('he does not keep to the ground: '+worst);if(up>.02)bad('the way down goes up: '+up);if(cm>.5)bad('the picture leaps: '+cm);if(q.x<4.5)bad('he gets stuck on the way down at '+q.x)}await T('touchEnd');
  if(!await J(()=>EVE.EV.sd.st))bad('he never says that it is still burning');
  // and back: a jump and a roll on the slope, then right up to the other end of floor 10
  await T('touchStart',M('mvL'));await go(2.2);await T('touchStart',[...M('mvL'),1],[...M('fju'),2]);await go(.3);z=await S();if(!(z.y>z.gh+.3))bad('he cannot jump on the slope');await T('touchEnd');await go(1);z=await S();if(Math.abs(z.y-z.gh)>.02)bad('he does not land on the slope: '+z.y+' '+z.gh);await tap('fgd');await go(.25);z=await S();if(Math.abs(z.y-z.gh)>.08)bad('he rolls through the air: '+(z.y-z.gh));await go(.6);
  await hold('mvL',7);z=await S();if(z.x>WALL-3)bad('he cannot get back up to floor 10: '+z.x);if(z.x-z.cam<.2)bad('he leaves the picture at the far end');
  // taken off again nothing of it stays, and no save has been touched
  const o=await J(()=>{__t.X('update=__u0;1');EVE.off();WAY.off();return[EVE.EV.way,__t.X('String(snd).length>200'),__t.X('typeof A==="object"&&!A'),__t.X('ZM')]});if(o[0]||!o[2]||o[3])bad('something of it stays: '+o);
  const sv=await J(()=>[localStorage.getItem('deepshift-next'),localStorage.getItem('deepshift-world')].join());if(sv!=='MINE,MINE')bad('a save was touched: '+sv);console.log(name,'done');await c.close()}));
// presses without any sense, and then somebody in earnest: he always gets through
await Promise.all([1,2,3,4].map(async seed=>{const bad=m=>{n++;console.log('BAD wild',seed,m)},c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true}),p=await c.newPage();p.on('pageerror',e=>bad('error: '+e.message.slice(0,200)));if(!await begin(p,bad))return;
  const r=await p.evaluate(seed=>{let q=seed*7919;const rnd=()=>(q=(q*16807)%2147483647)/2147483647,X=__t.X,E=EVE.EV,W=WAY.W,out=[],st={};let px=X('A.p.x');
    for(let i=0;i<2400;i++){for(const k of ['L','R','jump','strike','guard'])if(rnd()<.12){const on=rnd()<(k==='R'?.62:k==='L'?.38:.5);if(on!==!!st[k]){st[k]=on;EVE[on?'dn':'up'](k)}}__go(.05);const x=X('A.p.x');if(!Number.isFinite(x+E.y+X('camX')))return['lost at '+i];if(E.y<WAY.gh(x)-.05)out.push('under the ground at '+x.toFixed(2));if(!W.op&&x>-10.6-.15)out.push('through the wall at '+x.toFixed(2));if(Math.abs(x-px)>1)out.push('he leaps from '+px+' to '+x);px=x;if(out.length>3)break;if(x>3)break}
    for(const k in st)if(st[k])EVE.up(k);
    // in earnest
    let t=0;while(X('A.p.x')<3&&t<90){const x=X('A.p.x');if(!W.op&&x>-11.7){EVE.up('R');EVE.dn('strike');__go(.05);EVE.up('strike');__go(.6);t+=.65}else{EVE.dn('R');__go(.1);t+=.1}}EVE.up('R');if(t>=90)out.push('he never gets through: '+[X('A.p.x'),W.n,W.op]);if(!Number.isFinite(W.st.reduce((a,s)=>a+s.x+s.y+s.a,0)))out.push('a stone is lost');return out},seed);r.forEach(bad);await p.waitForTimeout(200);await c.close()}));console.log('wild done');
await b.close();if(srv)srv.close();console.log(n?n+' things are wrong':'ALL GOOD')})();
