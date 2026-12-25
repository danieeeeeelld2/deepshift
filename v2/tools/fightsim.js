// How hard the fights in the mine are. The bots of active/tools/bots.js play them in the real game: they press the game's own buttons and see what a player sees
// (they start to roll some time after a blow is wound up, miss some, and use skills, spells and bottles now and then).
//   FH='D=>({hp,d,w,gap,rd})' tries other numbers than the game's (FHARD) without touching it.
//   node v2/tools/fightsim.js [part of a name] [fights per line] [shard shards] [--html file]
// Bots: newbie (reacts late, misses half the blows), weak, average, good. A player's stage says what he has by then: Strength and Endurance, sharpening, moves, spells, bottles.
const {chromium}=require('playwright');const path=require('path');const av=process.argv.slice(2),hi=av.indexOf('--html'),SRC=path.resolve(hi>=0?av.splice(hi,2)[1]:path.join(__dirname,'..','index.html'));
const T3=['tonic','tonic','tonic'];
const ST={// what he has: at the very first fight, then on each floor when he gets there
  first:{str:0,end:0,h:0,sk:[],sp:[],pk:['tonic']},
  f2:{str:1,end:0,h:0,sk:[],sp:[],pk:['tonic']},
  f3:{str:3,end:1,h:1,sk:['slam'],sp:[],pk:T3},
  f4:{str:4,end:3,h:2,sk:['slam'],sp:['fire'],pk:T3},
  k4:{str:4,end:3,h:2,sk:[],sp:[],pk:[]},
  f5:{str:5,end:4,h:3,sk:['slam','shield'],sp:['fire'],pk:T3},
  f5b:{str:9,end:8,h:5,sk:['slam','shield'],sp:['fire','wall'],pk:['tonic','bers','skin']},
  f6:{str:8,end:7,h:5,sk:['slam','det'],sp:['fire','bolt'],pk:['tonic','bers','skin']},
  f8:{str:12,end:11,h:7,sk:['slam','det'],sp:['fire','bolt'],pk:['tonic','bers','skin']},
  f10:{str:16,end:15,h:9,sk:['slam','det'],sp:['fire','bolt'],pk:['tonic','bers','skin']}};
const rat=(c,o)=>({k:'rat',c,el:0,...o}),mole=o=>({k:'brute',c:1,el:0,...o}),el=(k,af,c=1)=>({k,c,el:1,af});
const J=[['first rat','first',1,rat(1,{tut:1})],
  ['F2 one rat','f2',2,rat(1)],['F2 two rats','f2',2,rat(2)],['F2 mole','f2',2,mole()],
  ['F3 two rats','f3',3,rat(2)],['F3 three rats','f3',3,rat(3)],['F3 mole','f3',3,mole()],['F3 elite rat','f3',3,el('rat','shield')],
  ['F4 three rats','f4',4,rat(3)],['F4 mole','f4',4,mole()],['F4 elite mole','f4',4,el('brute','swift')],
  ['F5 three rats','f5',5,rat(3)],['F5 mole','f5',5,mole()],['F5 KING first try','f5',5,{k:'king',c:1,el:0,g:5}],['F5 KING prepared','f5b',5,{k:'king',c:1,el:0,g:5}],
  ['F6 three rats','f6',6,rat(3)],['F6 mole','f6',6,mole()],['F8 three rats','f8',8,rat(3)],['F8 mole','f8',8,mole()],['F8 elite mole','f8',8,el('brute','shield')],
  ['F10 three rats','f10',10,rat(3)],['F10 mole','f10',10,mole()],
  // the first fight in which a build matters (v2/?go=fight&vs=tub), whole and with one part left out at a time
  ...['full','no relic','no bottle','no slam','no fire','no powers','bare'].map(v=>['KIT '+v,'k4',4,{k:'tub',c:1,el:0,kitv:v}])];
const W=[['pick',''],['hammer',' hammer'],['dagger',' daggers']];
(async()=>{const br=await chromium.launch(),p=await (await br.newContext({viewport:{width:390,height:844}})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
  await p.goto('file://'+SRC+'?test&go=mine');await p.waitForFunction(()=>window.__t);await p.waitForTimeout(600);await p.addScriptTag({path:path.join(__dirname,'../../active/tools/bots.js')});
  await p.evaluate(FH=>{window.requestAnimationFrame=()=>0;const X=__t.X;if(FH)X('window.__fh='+FH+';FHARD=D=>window.__fh(D);1');X('snd=()=>{};mSay=()=>{};sayQ=()=>{};save=()=>{};dropChunk=()=>{};1');
    window.GAME={get A(){return __t.FT},get LO(){return X('LO')},get AQ(){return X('AQ')},get AW(){return X('AW')},get SPELL(){return X('SPELL')},press:c=>__t.press(c),rel:c=>__t.rel(c),step:(n,dt)=>__t.step(n,dt),cost:k=>X('aCost')(k),zone:(x,f)=>X('aInZone')(x,f),r:f=>X('aR')(f),
      start(S,q){const M=__t.M;X('FT&&fightOff();0');M.wpn=q.w||'pick';M.wpns={pick:1,hammer:1,dagger:1};M.wlv={[M.wpn]:S.h};M.inf={};M.st.str={lv:S.str,xp:0};M.st.end={lv:S.end,xp:0};M.sk=S.sk.slice();M.skE=[S.sk[0]||null,S.sk[1]||null];S.sp.forEach(k=>M.spl[k]=1);M.spE=[S.sp[0]||null,S.sp[1]||null];M.pk=[0,1,2].map(i=>S.pk[i]?{k:S.pk[i],p:0}:null);M.carry=[];M.gd={};M.gt={};M.tutF=1;M.wd={};M.tipH=9;
        X('RA=null;1');if(!__t.F||__t.F.D!==q.D){M.deep=Math.max(M.deep,q.D);X(`mkR();enterFloor(${q.D},1);TRP=null;P.run=null;M.wd={};1`)}X('F.veins.forEach(v=>v.lv=0);1');const w={...q.f},F=__t.F,kv=w.kitv;if(kv){const o=X('KITF()');if(kv==='bare')Object.assign(o,X('KITF(1)'));const K=o.kit;if(kv==='no relic')K.rel=[];if(kv==='no bottle')K.pk=[];if(kv==='no slam')K.pw=['fire'];if(kv==='no fire')K.pw=['slam'];if(kv==='no powers')K.pw=[];Object.assign(w,o)}const P=__t.P;P.x=w.g?F.gate.x+1.2:F.len*.45;P.face=1;w.x=w.g?F.gate.x-.08:P.x+3.2;
        X('window.__w=null;1');window.__w=w;if(!w.g){X(`M.wd[${q.D}]={w:window.__w,x:${w.x},fl:F.len};CR=null;1`)}__t.startFight(w,!w.g)},
      done(){X('FT&&fightOff();0')}}},process.env.FH||'');
  const jobs=[];for(const [n,st,D,f] of J)for(const [w,wn] of W){if(w!=='pick'&&(D<3||n.startsWith('KIT')))continue;for(const b of ['newbie','weak','average','good']){const nm=n+wn;if((av[0]||'')!=='all'&&av[0]&&!nm.includes(av[0]))continue;if(!av[0]&&w!=='pick')continue;jobs.push([nm,b,ST[st],{D,f,w}])}}
  const N=+av[1]||12,sh=+av[2]||0,ns=+av[3]||1;for(let i=sh;i<jobs.length;i+=ns){const [n,b,S,q]=jobs[i];const t0=Date.now(),o=await p.evaluate(([b,S,q,N])=>cell(b,S,q,N),[b,S,q,N]);console.log(String(i).padStart(3),n.padEnd(26),b.padEnd(8),`won ${String(o.win).padStart(3)}%  ${String(o.t??'-').padStart(3)} s  health left ${String(o.hp??'-').padStart(3)}%  rolls ${o.rolls} perfect ${o.perf} heavy ${o.heav} skills ${o.sk} spells ${o.sp}  ${o.stall?'STALLED '+o.stall:''}  ${o.mix}`)}
  if(er.length)console.log('ERRORS',er.slice(0,3));await br.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,500));process.exit(1)});
