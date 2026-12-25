// The yard of the Training Hall and the bucket in the hall, with real touches: what is tapped answers, and nothing else does.
//   node v2/tools/yard.js [P|L|S|D] [--html file]      (P phone, L phone on its side, S low phone, D a big touch screen)
// Every line begins with ok or BAD; the last one is ALL GOOD or the number of BAD lines.
const {chromium}=require('playwright'),path=require('path');
const A=process.argv.slice(2),i=A.indexOf('--html'),html=i<0?path.join(__dirname,'..','index.html'):path.resolve(A.splice(i,2)[1]),only=A[0]||'',VIEWS={P:[390,844],L:[844,390],S:[390,664],D:[1280,800]};
let bad=0;const say=(ok,...a)=>{if(!ok)bad++;console.log(ok?'ok ':'BAD',...a)};
(async()=>{const br=await chromium.launch();await Promise.all(Object.entries(VIEWS).filter(([v])=>!only||v===only).map(async([v,[width,height]])=>{
  const ctx=await br.newContext({viewport:{width,height},hasTouch:true,isMobile:true,deviceScaleFactor:1}),p=await ctx.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));const cdp=await ctx.newCDPSession(p);
  const X=c=>p.evaluate(c=>__t.X(c),c),J=async c=>JSON.parse(await X(`JSON.stringify(${c})`)),W=ms=>p.waitForTimeout(ms),T=(type,...pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y,id=0])=>({x,y,id}))});
  const tap=async(x,y,ms=40)=>{await T('touchStart',[x,y]);await W(ms);await T('touchEnd');await W(60)},mid=s=>p.evaluate(s=>{const e=document.querySelector(s),r=e&&e.getBoundingClientRect();return r&&r.width?[r.left+r.width/2,r.top+r.height/2]:null},s);
  await p.addInitScript(()=>{window.__calm=1});await p.goto('file://'+html+'?test&go=town&at=train');await p.waitForFunction(()=>window.__t&&__t.scene&&document.fonts.status==='loaded');await W(900);await X("TSAY=null;SAY=null;townSay=()=>{};talkTick=()=>{};hintTick=()=>{};townAmbient=()=>{};TI.bf=[];1");// (a butterfly takes a tap for itself: none here)
  const calm=()=>X("for(const q of YARD){q.o=dmNew(q.o.k)}1"),st=()=>J("YARD.map(q=>[q.o.v,q.o.a])"),at=async(k,dx,h)=>J(`[(TOWN.B[4].x+YARD[${k}].x+${dx}-camX)*U,GY-${h}*U]`);
  // --- a tap on each of them, from both sides of it: it goes away from the finger, he stays where he is, the other one does not move ---
  for(const [k,n,x0,hs] of [[0,'log',22.6,[.12,.5,1.1]],[1,'wheel',25,[.45,.85,1.1]]]){await X(`P.x=${x0};P.target=P.goal=null;1`);await W(700);
    for(const h of hs)for(const s of [-1,1]){await calm();const rest=await st(),[x,y]=await at(k,.16*s,h),px=await X('P.x');if(x<4||x>width-4){say(0,v,n,'is not in the picture');continue}
      const top=await p.evaluate(([x,y])=>{const e=document.elementFromPoint(x,y);return e&&e.id||e&&e.tagName},[x,y]);if(await p.evaluate(([x,y])=>!!document.elementFromPoint(x,y)?.closest('button,#panel'),[x,y])){console.log('   ',v,n,`${h} up on the ${s<0?'left':'right'}: a button lies there (${top})`);continue}
      await tap(x,y);const q=await st(),mv=q[k][1]-rest[k][1],o=1-k;
      say(Math.hypot(q[k][0],mv)>.03&&(k||mv*s<0)&&q[o][0]===rest[o][0]&&Math.abs(await X('P.x')-px)<1e-6&&!(await X('!!room')),v,n,`tapped ${h} up on the ${s<0?'left':'right'}: speed ${q[k][0].toFixed(2)}, moved ${mv.toFixed(3)}`)}
    // beside it nothing happens
    for(const s of [k?1:-1]){await calm();const [x,y]=await at(k,s*(k?.98:.62),.62);if(x<4||x>width-4||await p.evaluate(([x,y])=>!!document.elementFromPoint(x,y)?.closest('button,#panel'),[x,y]))continue;const b=await st();await tap(x,y);const q=await st();say(q[k][0]===b[k][0]&&q[k][1]===b[k][1],v,n,`a tap beside it on the ${s<0?'left':'right'} leaves it alone`)}
    // many quick taps never break it, and it comes to rest again
    await calm();const [x,y]=await at(k,k?-.1:.24,k?.8:.7);for(let i=0;i<9;i++){await T('touchStart',[x,y]);await W(20);await T('touchEnd');await W(110)}say(!(await X('!!room')),v,n,'nine quick taps on one spot: he is still outside');if(await X('!!room'))await X('leaveRoom(true);1');const q=await J(`(()=>{const o=dmNew('${k?'ring':'log'}');for(let i=0;i<40;i++){dmHit(o,1,1);dmStep(o,.05)}let t=0;while(!dmRest(o)&&t<60){dmStep(o,.016);t+=.016}return [o.a,o.v,t]})()`);say(q.every(Number.isFinite)&&q[2]<25,v,n,`forty blows, then at rest after ${q[2].toFixed(1)} s`)}
  // --- a roll into them is the strong blow: the log lies flat and gets up again, the wheel spins; walking past does nothing ---
  const roll=await mid('#rl');if(!roll)say(0,v,'no roll button');else{
    for(const [k,n,x0,f] of [[0,'log',22.0,-1],[0,'log',20.2,1],[1,'wheel',24.8,1],[1,'wheel',26.7,-1]]){await calm();await X(`P.roll=null;P.x=${x0};P.face=${f};P.target=P.goal=P.set=P.run=null;1`);await W(500);await tap(roll[0],roll[1]);let m=0;for(let i=0;i<14;i++){const q=(await st())[k];m=Math.max(m,k?Math.abs(q[0]):-q[1]*-f);await W(35)}
      say(m>(k?3:1.4),v,n,`a roll to the ${f>0?'right':'left'} into it: ${k?'speed':'it leans'} ${m.toFixed(2)}`)}
    await calm();const b=await st(),R=await mid('#mvR');await X('P.roll=null;P.x=20.2;P.face=1;1');await W(400);await T('touchStart',[R[0],R[1]]);await W(900);await T('touchEnd');await W(200);const q=await st();say(await X('P.x')>21.4&&q[0][0]===b[0][0],v,'log',`walking past leaves it alone (he came to ${(await X('P.x')).toFixed(2)})`)}
  // --- the button to the hall is a button and no blow ---
  await calm();await X('P.x=23.8;P.face=1;1');await W(700);const e=await mid('#panel button');if(e){const b=await st();await tap(e[0],e[1]);await W(700);const q=await st();say((await X("room&&room.k"))==='train'&&q[0][0]===b[0][0]&&q[1][0]===b[1][0],v,'the way in is a door, not a blow')}else say(0,v,'no way in');
  // --- a press on the sky over a house opens nothing: each house takes a press where it is drawn ---
  if(await X('!!room')){await X('leaveRoom(true);1');await W(700)}for(const [k,dx,h] of [['train',-.84,4.1],['train',1.2,1.7],['lift',0,4.6],['mole',0,2.4],['altar',0,2.6],['vault',0,4.1]]){await X(`P.x=TOWN.B.find(b=>b.k==='${k}').x+(TOWN.B.find(b=>b.k==='${k}').hx||0);P.target=P.goal=null;1`);await W(520);const [x,y]=await J(`[(TOWN.B.find(b=>b.k==='${k}').x+${dx}-camX)*U,GY-${h}*U]`);
    if(y<8||x<4||x>width-4||await p.evaluate(([x,y])=>!!document.elementFromPoint(x,y)?.closest('button,#panel'),[x,y]))continue;await tap(x,y);await W(120);const r=await X('room?room.k:0');say(!r,v,k,`a press ${h} units up, ${dx} beside its middle, opens nothing`);if(r){await X('leaveRoom(true);1');await W(700)}}
  await X("enterRoom('train');1");await W(900);
  // --- the bucket in the hall ---
  await X("M.unl={str:1,agi:1,app:1,end:1};1");await W(900);const D=await J("HLL&&HLL.dum||null");
  if(!D)say(v==='L',v,'no bucket in the hall (only a low screen has none)');else{const hot=()=>J("HOT.map(h=>({x:h.x,y:h.y,w:h.w,h:h.h,b:/BUCKET|dmHit/.test(h.fn+'')}))"),H=await hot(),b=H.find(h=>h.b);
    say(!!b&&!H.some(h=>!h.b&&h.x<b.x+b.w&&h.x+h.w>b.x&&h.y<b.y+b.h&&h.y+h.h>b.y),v,'bucket','no other tapping place lies over it');
    const cover=await p.evaluate(b=>[[.1,.1],[.9,.1],[.5,.5],[.1,.9],[.9,.9]].filter(([u,w])=>document.elementFromPoint(b.x+u*b.w,b.y+w*b.h)?.closest('button')).length,b);say(!cover,v,'bucket','no button lies over it');
    for(const s of [-1,1]){await X("Object.assign(BUCKET,dmNew('bell'));1");await W(60);await tap(b.x+b.w*(.5+.3*s),b.y+b.h*.5);const q=await J('[BUCKET.a,BUCKET.v,!!mg]');say(q[0]*s>.004&&!q[2],v,'bucket',`tapped on the ${s<0?'left':'right'} it swings the other way (${q[0].toFixed(3)})`)}
    // it can be tapped where it is, not where it hung
    await X("Object.assign(BUCKET,dmNew('bell'));dmHit(BUCKET,1,1);1");await W(260);const m=(await hot()).find(h=>h.b),v0=await X('BUCKET.v');say(Math.abs(m.x-b.x)>4,v,'bucket',`its place goes along with it (${(m.x-b.x).toFixed(0)} px)`);
    const S=await X("HLL.S");await X("Object.assign(BUCKET,dmNew('bell'));1");await tap(b.x-S*.5,b.y+b.h*.2);say((await X('BUCKET.v'))===0&&!(await X('!!mg')),v,'bucket','a tap beside it leaves it alone')}
  if(errs.length)say(0,v,errs[0]);await ctx.close()}));
  await br.close();console.log(bad?bad+' BAD':'ALL GOOD')})().catch(e=>{console.error(e);process.exit(1)});
