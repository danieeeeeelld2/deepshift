// The keepers' houses with real touches: what his gloves do in the Vault, the lift man at his lever, and that whoever walks out in the middle of it loses nothing.
// One touch hangs a charm on the belt, one more puts it back on its own hook; a finger carries it; before a full belt the glove holds it up and waits. A second quick touch on the same one changes nothing.
//   node v2/tools/houses.js [part of a screen's name]      four screens, half a minute
const {chromium}=require('playwright'),path=require('path');const part=process.argv[2]||'';
let bad=0;const say=(ok,...a)=>{if(!ok)bad++;console.log(ok?'ok ':'BAD',...a)};
const VIEWS={upright:[390,844],small:[320,568],lying:[844,390],computer:[1440,900]};
(async()=>{const br=await chromium.launch(),url='file://'+path.join(__dirname,'..','index.html');
  for(const[name,[W,H]]of Object.entries(VIEWS)){if(part&&!name.includes(part))continue;const touch=name!=='computer',ctx=await br.newContext({viewport:{width:W,height:H},hasTouch:touch,isMobile:touch}),p=await ctx.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));
    const X=c=>p.evaluate(c=>__t.X(c),c),w=ms=>p.waitForTimeout(ms),cdp=await ctx.newCDPSession(p),T=(type,...q)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:q.map(([x,y])=>({x,y}))});
    const down=(x,y)=>touch?T('touchStart',[x,y]):(p.mouse.move(x,y),p.mouse.down()),move=(x,y)=>touch?T('touchMove',[x,y]):p.mouse.move(x,y),up=()=>touch?T('touchEnd'):p.mouse.up(),tap=async([x,y])=>{if(!touch)await p.mouse.move(x,y);await down(x,y);await w(50);await up()};
    const till=(c,s=4)=>p.evaluate(([c,s])=>new Promise(r=>{const t=performance.now(),f=()=>{let k=0;try{k=__t.X(c)}catch(e){}k?r(1):performance.now()-t>s*1000?r(0):requestAnimationFrame(f)};f()}),[c,s]);
    const open=async q=>{await p.goto(url+'?test&go='+q);await p.waitForFunction(()=>window.__t&&__t.X('!!P&&!!room'),null,{timeout:30000});await p.evaluate(()=>{const b=document.getElementById('tst');if(b)b.remove()});await w(900)};
    // where a charm is seen, as the player sees it: the middle of its picture
    const at=id=>X(`(()=>{const L=vaultLay(...roomCam("vault")),q=vdAt(L,room.v,${id},room.v.at[${id}]);return [q[0],q[1]+1.1*q[2]]})()`),belt=()=>X('M.carry.slice()'),ids=()=>X('vdAll().filter(r=>!M.carry.includes(r.id)).map(r=>r.id)'),idle='!room.v.act&&!room.v.q.length',seen=()=>X('M.carry.every(i=>room.v.at[i]===room.v.rg[i])&&Object.keys(room.v.at).length===M.carry.length');
    await open('vault');
    let b0=await belt(),h=await ids();await tap(await at(h[0]));await w(60);say((await belt()).includes(h[0]),name,'one touch, and it is his to carry');say(await till(idle,2)&&await seen(),name,'and a moment later it hangs on the belt');say(await X('room.say.includes(RELIC[invOf('+h[0]+').k].n)'),name,'the keeper says what it does');
    await tap(await at(h[0]));await w(40);const q=await at(h[0]);await tap(q);await w(60);say(!(await belt()).includes(h[0]),name,'a touch puts it back, and a quick second one changes nothing');say(await till(idle,2)&&await seen(),name,'back on its own hook');
    say(JSON.stringify(await ids())===JSON.stringify(h),name,'every other charm still hangs where it hung');
    // three quick touches on three different ones
    b0=await belt();h=await ids();const P=[];for(const i of h.slice(0,2))P.push(await at(i));for(const z of P){await tap(z);await w(40)}say((await belt()).length===b0.length+2,name,'two quick touches on two charms: both are his');say(await till(idle,3)&&await seen(),name,'and both hang on the belt');
    // a full belt
    while((await X('slotsUsed()'))<5){await X('vdOn(vdAll().find(r=>!M.carry.includes(r.id)).id,-1)');await till(idle,2)}
    h=await ids();const full=await belt();await tap(await at(h[0]));await w(400);say(await X('!!room.v.w')&&JSON.stringify(await belt())===JSON.stringify(full),name,'a full belt: his glove holds it up and waits');
    await tap(await at(full[1]));await w(60);const nb=await belt();say(nb.includes(h[0])&&!nb.includes(full[1])&&nb.length===full.length&&nb.indexOf(h[0])===1,name,'a touch on the belt: the two change places');say(await till(idle,2)&&await seen(),name,'and one sees it so');
    h=await ids();await tap(await at(h[0]));await w(400);await tap([W/2,Math.min(H-90,(await X('vaultLay(...roomCam("vault")).low'))+14)]);await w(80);say(await X('!room.v.w')&&JSON.stringify(await belt())===JSON.stringify(nb),name,'a touch beside the belt: it goes back to its hook');await till(idle,2);
    // a finger carries it
    const drag=async(a,b,n=8)=>{await down(...a);await w(40);for(let i=1;i<=n;i++){await move(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n);await w(16)}await w(40);await up();await w(60)};
    const c=await belt();await drag(await at(c[0]),[(await at(h[h.length-1]))[0],await X('vaultLay(...roomCam("vault")).y(0)+10')]);say(!(await belt()).includes(c[0]),name,'drawn up to the rack it is off the belt');say(await till(idle,2)&&await seen(),name,'and on its own hook');
    const to=await X('(()=>{const L=vaultLay(...roomCam("vault"));return [L.belt.ring[0],L.belt.y+40*L.q]})()');await drag(await at(c[0]),[to[0],to[1]+(touch?0:0)]);say((await belt())[0]===c[0],name,'drawn to the first ring it hangs there');await till(idle,2);say(await seen(),name,'and is seen there');
    const e=await belt();await drag(await at(e[0]),await at(e[2]));const g=await belt();say(g[2]===e[0]&&g[0]===e[2]&&g[1]===e[1],name,'drawn along the belt the two change places',g.join(' '));await till(idle,2);say(await seen(),name,'and are seen so');
    // whoever walks out in the middle loses nothing
    h=await ids();const u=await belt();await tap(await at(u[1]));await w(30);const bk=await p.evaluate(()=>{const r=document.getElementById('back').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]});await tap(bk);say(await till('!room',2)&&(await belt()).length===u.length-1,name,'out of the door in the middle of it: it stays as he touched it');
    await w(500);await X('enterRoom("vault")');await w(500);say(await seen()&&await X('M.inv.length===new Set(M.inv.map(r=>r.id)).size'),name,'and in again: everything hangs where it belongs');
    // a charm that is bound doesn't come off
    await X('(()=>{const r=invOf(M.carry[0]);r.cu="bound";r.bd=1;r.bw=3})()');const o=await belt();await tap(await at(o[0]));await w(80);say((await belt()).includes(o[0])&&await X('/won.t come off/.test(room.say)'),name,'a bound one stays where it is');await drag(await at(o[0]),[W*.7,await X('vaultLay(...roomCam("vault")).y(0)+10')]);await till(idle,2);say((await belt()).includes(o[0])&&await seen(),name,'not even drawn away');
    // ---- the lift man
    await open('lift');await X('room.say="";room.lm.su=0');say(await till('room.hum>0',2),name,'he sneezes, and the rope hums');say(await till('room.lm.su<0',3),name,'and has done');
    const k=await X('(()=>{const r=HOT.find(r=>/liftGo\\(/.test(r.fn+"")&&1);return r?[r.x+r.w/2,r.y+r.h/2]:null})()');say(!!k,name,'a key for a floor');if(k){const t=Date.now();await tap(k);say(await till('room&&room.drop>0',1),name,'pressed: the cage is off');say(await till('!room&&scene==="mine"',3),name,`and he is down there (${Date.now()-t} ms)`)}
    await till('!TRP',6);await w(300);await X('goUp()');await till('room&&room.k==="lift"&&!room.rise',4);say(await till('room.lm.tk>=0',2),name,'back up: he takes his pencil');say(await till('room.lm.tk<0',3),name,'and has his hand on the lever again');
    say(!errs.length,name,'no errors',errs.join(' | '));await ctx.close()}
  await br.close();console.log(bad?bad+' BAD':'ALL GOOD');process.exit(bad?1:0)})();
