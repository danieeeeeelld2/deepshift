// Plays the controls with real touches, as a thumb does it: the walking arrows, taps on the scenery, the options of the things he stands at.
//   node v2/tools/touch.js [walk|ground|options|all] [P|L|S|D] [html]      (P phone, L phone on its side, S small phone, D a big touch screen)
// Every line begins with ok or BAD; the last one is ALL GOOD or the number of BAD lines. Run it before every push that touches input, panels, the HUD or the camera.
const {chromium}=require('playwright'),path=require('path');
const [what='all',only='',file]=process.argv.slice(2),html=file||path.join(__dirname,'..','index.html');
const VIEWS={P:[390,844],L:[844,390],S:[320,640],D:[1440,810]};let bad=0;
const say=(ok,...a)=>{if(!ok)bad++;console.log(ok?'ok ':'BAD',...a)};
async function open(br,v,go){const [width,height]=VIEWS[v],ctx=await br.newContext({viewport:{width,height},hasTouch:true,isMobile:true,deviceScaleFactor:1}),p=await ctx.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));
  const cdp=await ctx.newCDPSession(p);await p.goto('file://'+html+'?test&go='+go);await p.waitForFunction(()=>window.__t&&__t.scene&&document.fonts.status==='loaded');await p.waitForTimeout(700);
  const X=c=>p.evaluate(c=>__t.X(c),c),T=(type,...pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y,id=0])=>({x,y,id}))}),W=ms=>p.waitForTimeout(ms);
  const mid=s=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return r.width?[r.left+r.width/2,r.top+r.height/2,r.width,r.height]:null},s);
  await X("M.askNx=1e18;TSAY=null;SAY=null;townSay=()=>{};if(scene!=='hall'&&!/museum/.test(location.search))mSay=()=>{};mkWander=()=>{};wake=()=>{};addNoise=()=>{};M.tutF=1;M.said={};hintTick=()=>{};1");
  // where he is at every frame and at every touch the page hears of: judged by the page's own order of things, so a slow machine can't make a good control look bad
  await p.evaluate(()=>{window.__tr=[];window.__ev=[];window.__fr=0;const f=()=>{__fr++;__tr.push([__fr,__t.P.x]);if(__tr.length>4000)__tr.splice(0,2000);requestAnimationFrame(f)};requestAnimationFrame(f);
    for(const k of ['pointerdown','pointerup','pointermove','blur'])addEventListener(k,e=>{__ev.push({k:k.replace('pointer',''),id:e.pointerId,f:__fr,x:__t.P.x})},true)});
  return {p,ctx,X,T,W,mid,errs}}
const px=o=>o.X('P.x'),near=(a,b,e)=>Math.abs(a-b)<=e;
// (touchEnd with points in it lifts just those fingers)
// what happened while fn ran: the touches, each with the steps he took from it to the next one (frame by frame)
async function rec(o,fn){await o.p.evaluate(()=>{__ev.length=0;__tr.length=0});await o.W(40);await fn();const {ev,tr}=await o.p.evaluate(()=>({ev:__ev.slice(),tr:__tr.slice()})),end=tr.length?tr[tr.length-1]:[0,0];
  ev.forEach((e,i)=>{const n=ev[i+1],x1=n?n.x:end[1],fr=tr.filter(q=>q[0]>e.f&&q[0]<=(n?n.f:1e9)).map(q=>q[1]);e.st=[];let x=e.x;for(const q of [...fr,x1]){e.st.push(q-x);x=q}e.d=x1-e.x});return ev}
const go1=(e,s)=>{const i=e.st.findIndex(d=>Math.sign(d)===s&&Math.abs(d)>1e-4);return i<0?99:i+1},still=e=>e.st.every(d=>Math.abs(d)<1e-4),oneWay=(e,s)=>e.st.slice(1).every(d=>Math.sign(d)!==-s||Math.abs(d)<1e-4);

async function walk(br,v){
  for(const go of ['town','mine','museum']){const o=await open(br,v,go),{X,T,W,mid}=o;
    if(go==='museum')await X("if(scene!=='hall')enterHall();1");await W(400);const B=go==='mine'?4.3:await X('worldLen()*.42');await X(`P.target=null;P.goal=null;P.run=null;P.x=${B};1`);await W(500);
    const R=await mid('#mvR'),L=await mid('#mvL');if(!R||!L){say(0,v,go,'no arrows on the screen');continue}
    // a short press: he is off with it and stands with its end
    for(const ms of [40,90,160]){const e=await rec(o,async()=>{await T('touchStart',[R[0],R[1]]);await W(ms);await T('touchEnd');await W(380)}),[a,b]=[e.find(q=>q.k==='down'),e.find(q=>q.k==='up')];await X(`P.x=${B};1`);
      say(a&&b&&(a.d>0||a.st.length<3)&&(a.d===0||go1(a,1)<=2)&&still(b),v,go,`press of ${ms} ms: off in frame ${a?go1(a,1):'-'}, ${a?a.d.toFixed(2):'-'} units, ${b?b.d.toFixed(3):'-'} after it`)}
    // from one arrow to the other
    await X(`P.x=${B};1`);{const e=await rec(o,async()=>{await T('touchStart',[R[0],R[1]]);await W(350);await T('touchEnd');await T('touchStart',[L[0],L[1]]);await W(300);await T('touchEnd');await W(150)}),d=e.filter(q=>q.k==='down'),u=e.filter(q=>q.k==='up');
      say(d.length===2&&d[0].d>.3&&d[1].d<-.3&&go1(d[1],-1)<=2&&still(u[1]),v,go,`turns round in frame ${d[1]?go1(d[1],-1):'-'} after the other arrow is pressed`)}
    // the second thumb counts while it is down, then the first again; and a finger that slides off lets go until it is back
    await X(`P.x=${B};1`);{const e=await rec(o,async()=>{await T('touchStart',[R[0],R[1],1]);await W(150);await T('touchStart',[R[0],R[1],1],[L[0],L[1],2]);await W(200);await T('touchEnd',[L[0],L[1],2]);await W(200);await T('touchMove',[R[0]-30,R[1]-60,1]);await W(150);await T('touchMove',[R[0]-60,R[1]-140,1]);await W(200);await T('touchMove',[R[0],R[1],1]);await W(150);await T('touchEnd');await W(150)});
      const want=[1,-1,1,1,0,1,0];say(e.length===7&&e.every((q,i)=>want[i]?go1(q,want[i])<=2&&oneWay(q,want[i]):still(q)),v,go,`two thumbs, and one that slides off and comes back: ${e.map(q=>q.k+' '+q.d.toFixed(2)).join(', ')}`)}
    // a press a little beside the arrow is one on it
    for(const [n,dx,dy] of [['above',0,-1],['beside',-1,0]]){const r=R[2]/2+11;await X(`P.x=${B};1`);const e=await rec(o,async()=>{await T('touchStart',[R[0]+dx*r,R[1]+dy*r]);await W(150);await T('touchEnd');await W(200)}),[a,b]=[e.find(q=>q.k==='down'),e.find(q=>q.k==='up')];say(a&&b&&a.d>.05&&still(b),v,go,`11 px ${n} the arrow walks too, and only while held (${a?a.d.toFixed(2):'-'}, then ${b?b.d.toFixed(3):'-'})`)}
    // the page loses the finger
    {const e=await rec(o,async()=>{await T('touchStart',[R[0],R[1]]);await W(100);await o.p.evaluate(()=>dispatchEvent(new Event('blur')));await W(250)}),b=e.find(q=>q.k==='blur');say(b&&still(b),v,go,'stands still when the page loses the finger');await T('touchEnd')}
    if(o.errs.length)say(0,v,go,o.errs[0]);await o.ctx.close()}
  // the ladder and the lift: an arrow only tapped on the way moves nothing, one still held walks on
  const o=await open(br,v,'mine'),{X,T,W,mid}=o;await X("M.deep=4;M.gd={5:1};for(let i=1;i<=6;i++)M.fseen[i]=1;R.cash=1e9;enterFloor(2,1);TRP=null;P.run=null;1");await W(400);
  for(const [n,go] of [['ladder down','P.x=F.gate.x+.85;P.face=-1;cur=300;ladderTo(1)'],['ladder up','P.x=F.gate.x+.85;P.face=-1;cur=300;ladderTo(-1)'],['lift','rideTo(3)']])for(const held of [0,1]){
    await X("enterFloor(2,1);TRP=null;P.run=null;1");await W(350);await X(go+';1');await W(420);const R=await mid('#mvR');let a,b;
    const e=await rec(o,async()=>{await T('touchStart',[R[0],R[1]]);if(!held){await W(50);await T('touchEnd')}let k=0;while((await X('!!TRP'))&&k++<300)await W(15);a=await px(o);await W(500);b=await px(o);if(held)await T('touchEnd');await W(300)}),u=e.filter(q=>q.k==='up').pop();
    say(held?b>a+.5&&u&&still(u):near(a,b,1e-3),v,n+(held?', arrow held':', arrow tapped')+':',`${(b-a).toFixed(2)} units after the landing${held?`, ${u?u.d.toFixed(3):'-'} after the arrow is let go`:''}`)}
  if(o.errs.length)say(0,v,'trips',o.errs[0]);await o.ctx.close()}

// taps all over the picture: none of them sends him walking
async function ground(br,v){for(const go of ['town','mine','museum']){const o=await open(br,v,go),{X,T,W,p}=o;if(go==='museum')await X("if(scene!=='hall')enterHall();1");
    if(go==='mine')await X("M.deep=4;M.gd={5:1};for(let i=1;i<=6;i++)M.fseen[i]=1;R.cash=1e9;enterFloor(2,1);TRP=null;P.run=null;1");await W(500);
    const [w,h]=VIEWS[v],B={town:'worldLen()*.36',mine:'F.veins[2].x-.7',museum:'worldLen()*.4'}[go],home=await X(B);let n=0,away=[],did=[];await X(`P.x=${home};P.target=null;1`);await W(200);
    for(let y=40;y<h-20;y+=v==='L'?42:58)for(let x=22;x<w;x+=v==='D'?118:v==='L'?82:58){const on=await p.evaluate(([x,y])=>{const e=document.elementFromPoint(x,y);return e&&e.id==='game'&&!['mvL','mvR'].some(i=>{const r=document.getElementById(i).getBoundingClientRect();return Math.hypot(x-r.left-r.width/2,y-r.top-r.height/2)<r.width/2+20})},[x,y]);if(!on)continue;n++;
      await T('touchStart',[x,y]);await W(16);await T('touchEnd');await W(34);const s=JSON.parse(await X("JSON.stringify({x:P.x,t:P.target,mv:P.mv,s:scene,r:room&&room.k,trp:!!TRP,ft:!!FT})"));
      if(s.r||s.trp||s.ft||s.s!==(go==='museum'?'hall':go)){did.push(s.r||(s.trp?'trip':s.ft?'fight':s.s));await X("if(FT){FT=null}TRP=null;if(room)leaveRoom(1);1");if(go==='museum')await X("if(scene!=='hall')enterHall();1");else if(go==='mine')await X("if(scene!=='mine'||F.D!==2)enterFloor(2,1);TRP=null;P.run=null;1");await X(`P.x=${home};P.target=null;1`);await W(60);continue}
      if(s.mv||s.t!==null||Math.abs(s.x-home)>.02){away.push([x,y]);await X(`P.x=${home};P.target=null;P.goal=null;1`)}}
    say(!away.length,v,go,`${n} taps on the scenery, ${away.length} sent him walking${away.length?' '+JSON.stringify(away.slice(0,6)):''}${did.length?', opened: '+[...new Set(did)].join(' '):''}`);if(o.errs.length)say(0,v,go,o.errs[0]);await o.ctx.close()}}

// what he stands at: its options are there as long as he is, a button does what it says, a press right beside it does nothing
async function options(br,v){const o=await open(br,v,'mine'),{X,T,W,mid,p}=o;await X("M.deep=4;M.gd={5:1};for(let i=1;i<=6;i++)M.fseen[i]=1;R.cash=1e12;M.gems=1e4;enterFloor(3,1);TRP=null;P.run=null;F.veins[0].lv=5;M.fl[3][0][2]=5;F.veins[2].lv=0;M.fl[3][2][2]=0;pwTold=1;M.pwTold=1;1");await W(300);
  const R=await mid('#mvR'),L=await mid('#mvL'),st=async()=>JSON.parse(await X("JSON.stringify({x:P.x,cur,pk,hid:panel.classList.contains('hide'),mv:P.mv})"));
  const places=[['lift','F.lift.x+.55',200],['ladder','F.gate.x+.85',300],['cart','F.cart.x-CSIDE',100],['cart, its near end','F.cart.x-2.2',100],['rig','F.veins[0].x-1.2',0],['bare rock','F.veins[2].x-1.2',2]];
  for(const [n,x,c] of places){let miss=0,steps=0,out=0;await X(`P.x=${x};P.target=null;P.st=0;1`);await W(320);
    for(const [b,ms] of [[R,30],[L,30],[L,45],[R,45],[R,60],[L,60],[L,30],[R,30]]){const home=await X(x);await T('touchStart',[b[0],b[1]]);await W(ms);await T('touchEnd');await W(110);const s=await st();steps++;if(s.cur!==c){out++;await X(`P.x=${home};1`);await W(320)}else if(s.hid)miss++}
    say(!miss&&out<3,v,n+':',`${steps} small steps, options gone ${miss} times, led out of reach ${out} times`)}
  // every button of the supply cart, right after a small step, in its middle and near its corners
  let hit=0,all=0,far=0;const lost=[];for(let i=0;i<4;i++)for(const [fx,fy] of [[.5,.5],[.08,.12],[.92,.88]]){await X("P.x=F.cart.x-CSIDE;1");await W(330);await T('touchStart',[L[0],L[1]]);await W(35);await T('touchEnd');await W(30);if(await X('cur')!==100){far++;continue}const r=await p.evaluate(i=>{const e=document.getElementById('rb'+i);if(!e)return null;const r=e.getBoundingClientRect();return [r.left,r.top,r.width,r.height]},i);if(!r)continue;const a=await X('Object.values(M.ups).join()+R.over'),x0=await px(o);all++;
    await T('touchStart',[r[0]+r[2]*fx,r[1]+r[3]*fy]);await W(30);await T('touchEnd');await W(60);if(await X('Object.values(M.ups).join()+R.over')!==a&&near(await px(o),x0,.02))hit++;else lost.push([i,fx,fy,...r.map(Math.round),+(await px(o)-x0).toFixed(2),await X('panel.classList.contains("hide")')])}
  say(all+far>=9&&all>3&&hit===all,v,`upgrades at the cart: ${hit} of ${all} presses bought what they were on${far?`, ${far} steps led him away from it`:''}${lost.length?' '+JSON.stringify(lost):''}`);
  // round a plate, 4 to 12 px away: nothing at all. Round buttons that stand on their own (the ladder): nothing, or the very button one is beside
  for(const [n,deep] of [['the plate',3],['the two buttons',4]]){await X(`M.deep=${deep};TRP=null;if(F.D!==3)enterFloor(3,1);TRP=null;P.run=null;P.target=null;P.x=F.gate.x+.85;P.face=-1;1`);await W(650);
    const q=await p.evaluate(()=>{const R=e=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom]},a=document.getElementById('panel');return {r:R(a),b:[...a.querySelectorAll('button')].map(R)}}),r=q.r;let ev=0,all=0,own=0;const dist=(b,x,y)=>Math.hypot(Math.max(b[0]-x,0,x-b[2]),Math.max(b[1]-y,0,y-b[3]));
    for(const d of [4,12])for(let k=0;k<=8;k++)for(const [x,y] of [[r[0]+(r[2]-r[0])*k/8,r[1]-d],[r[0]-d,r[1]+(r[3]-r[1])*k/8],[r[2]+d,r[1]+(r[3]-r[1])*k/8]]){if(x<2||x>VIEWS[v][0]-2)continue;const on=await p.evaluate(([x,y])=>{const e=document.elementFromPoint(x,y);return e&&e.id==='game'},[x,y]);if(!on)continue;all++;await T('touchStart',[x,y]);await W(12);await T('touchEnd');await W(20);
      const w=await X("TRP?(TRP.asc?'up':'down'):P.target!==null||P.mv?'walk':''");if(!w)continue;const near=q.b.length>1&&deep===4?(dist(q.b[0],x,y)<=dist(q.b[1],x,y)?'up':'down'):'';if(w===near)own++;else ev++;await X("TRP=null;if(F.D!==3)enterFloor(3,1);TRP=null;P.run=null;P.target=null;P.x=F.gate.x+.85;1");await W(500)}
    say(!ev,v,`${all} presses just beside ${n}: ${ev} did something else${own?`, ${own} counted for the button they were beside`:''}`)}
  if(o.errs.length)say(0,v,'options',o.errs[0]);await o.ctx.close()}

(async()=>{const br=await chromium.launch(),V=only?[only]:['P','L'],J={walk,ground,options};
  for(const v of V)for(const k of what==='all'?Object.keys(J):[what])await J[k](br,v).catch(e=>say(0,v,k,'the test broke:',e.message.slice(0,300)));
  await br.close();console.log(bad?bad+' BAD':'ALL GOOD');process.exit(bad?1:0)})();
