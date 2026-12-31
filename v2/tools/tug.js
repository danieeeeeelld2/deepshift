// Tug of War with real touches, upright, small, sideways and on a computer (keys): a finger that is down before the start, held and lifted, the loose rope after a plop, two fingers, a finger the phone takes away, a turned phone,
// the stone, the fall, the whole rope, Again, Done in the middle of a run, what the kilos are worth, and what becomes of an older save.
// usage: node v2/tools/tug.js [html]   (needs playwright for node; ends with ALL GOOD or the number of things that are wrong)
const {chromium}=require('playwright');const html=require('path').resolve(process.argv[2]||__dirname+'/../index.html');
(async()=>{const b=await chromium.launch();let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log((v?'ok  ':'BAD ')+n+(v?'':' '+x))};
await Promise.all([['upright',390,844],['small',320,568],['lying',844,390],['computer',1280,800]].map(async([T,w,h])=>{T+=': ';const pc=w>1000,cx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:pc?1:2,hasTouch:!pc,isMobile:!pc}),p=await cx.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file://'+html+'?test&go=tug');await p.waitForFunction(()=>window.__t);await p.waitForTimeout(500);
const X=j=>p.evaluate(j=>__t.X(j),j),W=ms=>p.waitForTimeout(ms),cdp=pc?null:await cx.newCDPSession(p),tch=(type,pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y,id=0])=>({x,y,id}))}),at=[w*.7,h*.86];
const dn=()=>pc?p.keyboard.down('Space'):tch('touchStart',[at]),up=()=>pc?p.keyboard.up('Space'):tch('touchEnd',[]),st=()=>X("({dn:mg.game.dn,E:mg.game.E,G:mg.game.G,q:mg.game.q+mg.game.p,run:mg.run,ph:mg.phase,no:mg.game.no,u2:mg.game.u2,n:mg.game.L.length})"),till=async(j,s=8)=>{for(let i=0;i<s*20;i++){if(await X(j))return true;await W(50)}return false};
// one of a kind in front, q of it out already
const front=(k,q=0,more='')=>X(`(()=>{const G=mg.game,l=Object.assign(G.mk(),{k:'${k}',T:TUGT['${k}'].T,r:[1],g:TUGP.ga+TUGP.gb*TUGs(TUGT['${k}'].T),S:TUGs(TUGT['${k}'].T),s:undefined,kg:TUGT['${k}'].kg,bt:TUGT['${k}'].bt,bk:TUGT['${k}'].bk||1,e:0,c:0,w:TUGT['${k}'].w||1});G.L[0]=l;G.q=${q};G.p=0;G.nk=0;G.hang=0;G.M=0;${more};return 1})()`);
const fresh=async(more='')=>{await up().catch(()=>{});await X(`mgAgain();mg.hold=0;${more};1`);await W(60)};
let s=await st();
// the finger is down while it still says "Ready": it counts from the start on
if(s.ph==='count'){await dn();ok(T+'pressed before the start: he pulls as it begins',await till("mg.phase==='play'&&mg.game.dn===1&&(mg.game.q>0||mg.game.no>0)",4),JSON.stringify(await st()))}else{await dn();await W(200)}
await up();await W(60);ok(T+'lifted: he lets go',(await st()).dn===0);
await fresh();await front('mole');const E0=(await st()).E;await dn();await W(700);s=await st();ok(T+'held: the thief comes up and it costs strength',s.q>.05&&s.E<E0,JSON.stringify(s));await up();const E1=(await st()).E;await W(900);s=await st();ok(T+'let go: breath comes back, and they drag him nearer',s.E>E1&&s.G<4.5,JSON.stringify(s));
// a plop, and the two things he can do with the loose rope
await fresh();await front('rat',.9,'G.G=2;G.E=1');await dn();ok(T+'plop: it is out',await till('mg.game.no===1',3));await up();const g0=(await st()).G;await W(500);ok(T+'thumb up after it: he walks back from the edge',(await st()).G>g0+.5,JSON.stringify(await st()));ok(T+'its kilos count once it lies in the straw',await till('mg.run===4',4),String(await X('mg.run')));
await fresh();await front('mole',.93,'G.G=2;G.E=1');await dn();await till('mg.game.no===1',3);const g1=(await st()).G;await till("mg.game.hang<=0",2);s=await st();ok(T+'thumb down after it: the next one is well on its way, and he stands where he was',s.q>.3&&Math.abs(s.G-g1)<.3,JSON.stringify(s));await up();
// how long it takes until its turnip is gone, and that the old one eats nothing
await fresh();await front('rat',0,'G.L[0].e=3;G.E=1');ok(T+'left alone it eats its turnip up and goes home',await till("mg.game.home&&mg.game.home.length>0",3));await fresh();await front('old',0,'G.G=5');await W(1500);ok(T+'the old one sleeps and eats nothing',await X("mg.game.L[0].k==='old'&&mg.game.L[0].e===0"));
if(!pc){// two fingers, one that is taken away, a slide
 await fresh();await front('mole');await tch('touchStart',[[...at,0]]);await tch('touchStart',[[...at,0],[at[0]-90,at[1]-40,1]]);await W(80);ok(T+'two fingers: he pulls',(await st()).dn===1);await tch('touchEnd',[]);await W(60);ok(T+'both gone: he lets go',(await st()).dn===0);
 await tch('touchStart',[at]);await W(60);await tch('touchCancel',[]);await W(60);ok(T+'a finger the phone takes away lets go',(await st()).dn===0);
 await tch('touchStart',[at]);for(let i=1;i<6;i++){await tch('touchMove',[[at[0]-i*22,at[1]-i*30]]);await W(16)}ok(T+'a finger that slides still holds',(await st()).dn===1);await tch('touchEnd',[]);await W(50);
 // turned with the finger down
 await fresh();await front('mole');await tch('touchStart',[at]);await W(80);await p.setViewportSize({width:h,height:w});await W(400);s=await st();ok(T+'turned while he pulls: the run goes on',s.ph==='play',JSON.stringify(s));await tch('touchEnd',[]);await W(80);ok(T+'and the finger can still let go',(await st()).dn===0);await p.setViewportSize({width:w,height:h});await W(400)}
else{await fresh();await front('mole');await dn();await W(100);await p.evaluate(()=>dispatchEvent(new Event('blur')));await W(60);ok(T+'the window loses the keys: he lets go',(await st()).dn===0);await up();await p.mouse.move(...at);await p.mouse.down();await W(80);ok(T+'the mouse pulls as well',(await st()).dn===1);await p.mouse.up();await W(60);ok(T+'and lets go',(await st()).dn===0)}
// the edge: the first time the stone, then the fall
await fresh();await front('mole',0,'G.G=-1.3;G.E=.6;G.no=20');ok(T+'at the edge the stone falls and he gets away',await till('mg.game.u2===1&&!mg.game.w2&&mg.game.G>1',5),JSON.stringify(await st()));await X('mg.game.G=-1.3;1');ok(T+'the second time he goes in, and the run is over',await till("mg.phase!=='play'",7),JSON.stringify(await st()));
ok(T+'the card with the result comes',await (async()=>{for(let i=0;i<90;i++){if(await p.evaluate(()=>{const r=document.getElementById('mgres');return !r.classList.contains('hide')&&r.getBoundingClientRect().height>40}))return true;await W(50)}return false})());
{const r=await p.evaluate(()=>{const r=document.querySelector('#mgres [data-a=again]').getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]});await W(500);if(pc)await p.mouse.click(...r);else await p.touchscreen.tap(...r);await W(250);s=await st();ok(T+'Again starts a fresh run',s.ph==='play'&&s.run===0&&s.u2===0,JSON.stringify(s))}
// what he saved is what he trains
await fresh();const x0=await X('M.st.end.lv*1e6+M.st.end.xp');await front('tub',.95,'G.E=1');await dn();await till('mg.run>=12',6);await up();ok(T+'twelve kilos are worth what they should be',Math.abs(await X('mg.rxp')-12*await X('XB.end'))<.01&&await X('M.st.end.lv*1e6+M.st.end.xp')!==x0,String(await X('mg.rxp')));
// the whole rope
await fresh();await front('tub',.9,'G.L=[l];G.n=TUGN_;G.E=1');await dn();ok(T+'the last turnip: the whole rope',await till("mg.phase!=='play'&&mg.game.glad",8),JSON.stringify(await st()));await up();await W(300);
// Done in the middle of a run
await fresh();await dn();await W(300);await up();const d=await p.evaluate(()=>{const r=document.getElementById('mgx').getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]});await W(700);if(pc)await p.mouse.click(...d);else await p.touchscreen.tap(...d);await W(400);ok(T+'Done leaves',await X('mg===null'));
ok(T+'no errors',!er.length,er.join(' | '));await cx.close()}));
// an older save: the medals of the game that stood here before stay, and the record begins at the last of them
{const p=await b.newPage();await p.goto('file://'+html+'?test');await p.waitForFunction(()=>window.__t);for(const [o,n] of [[0,0],[24,0],[31,25],[74,75],[150,150],[400,150]]){const r=await p.evaluate(([o])=>__t.X(`(()=>{const s=JSON.parse(JSON.stringify(M));delete s.tug;s.mgBest={end:${o}};start({M:s});const a=M.mgBest.end||0;M.mgBest.end=a+7;const t=JSON.parse(JSON.stringify(M));start({M:t});return [a,M.mgBest.end-a]})()`),[o]);ok('an older save with '+o+' points begins at '+n+' kg, once',r[0]===n&&r[1]===7,JSON.stringify(r))}await p.close()}
console.log(bad?bad+' BAD':'ALL GOOD');await b.close()})().catch(e=>{console.log('BAD '+e.message.slice(0,900));process.exit(1)});
