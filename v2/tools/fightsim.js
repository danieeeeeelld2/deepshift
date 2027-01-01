// How hard the fights in the mine are. The bots of active/tools/bots.js play them in the real game: they press the game's own buttons and see what a player sees
// (they start to roll some time after a blow is wound up, miss some, and use Powers and the bottle now and then).
//   FH='D=>({hp,d,w,gap,rd})' tries other numbers than the game's (FHARD) without touching it.
//   AX='AQ.pay=3' runs that in the game's own scope first (other numbers of a fight).
//   IGN=1: a player who pays no attention to the healer (never goes for it, never strikes its wheel, never stops an eater on purpose).
//   AH=1: the giant nearly sneezes in the middle of it as often as in the game (AH=2: in every fight), as in a game that began with the opening.
//   node v2/tools/fightsim.js [part of a name] [fights per line] [shard shards] [--html file]
// Bots: newbie (reacts late, misses half the blows), weak, average, good. A player's stage says what he has by then: Strength and Endurance, sharpening, Powers, a bottle, relics.
const {chromium}=require('playwright');const path=require('path');const av=process.argv.slice(2),hi=av.indexOf('--html'),SRC=path.resolve(hi>=0?av.splice(hi,2)[1]:path.join(__dirname,'..','index.html'));
const ST={// what he has: at the very first fight, then on each floor when he gets there. pw his two Powers, bt his bottle, r his relics (kind, rarity)
  first:{str:0,end:0,h:0,pw:[],bt:null,r:[]},
  f2:{str:1,end:0,h:0,pw:[],bt:'tonic',r:[]},
  f3:{str:3,end:1,h:1,pw:['slam'],bt:'tonic',r:[]},
  f4:{str:4,end:3,h:2,pw:['slam','fire'],bt:'tonic',r:[['toad','c']]},
  k4:{str:4,end:3,h:2,pw:['slam','fire'],bt:'tonic',r:[['oilcan','e']]},
  f5:{str:5,end:4,h:3,pw:['slam','fire'],bt:'tonic',r:[['toad','c']]},
  k5:{str:6,end:6,h:4,pw:['slam','fire'],bt:'tonic',r:[['toad','c'],['tally','c']]},// a few minutes on floor 5: what he usually has when he goes for the King
  f5b:{str:9,end:8,h:5,pw:['slam','fire'],bt:'tonic',r:[['toad','r'],['fork','r'],['bell','r']]},
  f6:{str:8,end:7,h:5,pw:['slam','fire'],bt:'tonic',r:[['toad','c'],['tally','r']]},
  f7:{str:10,end:9,h:6,pw:['slam','fire'],bt:'tonic',r:[['toad','r'],['tally','r']]},
  f8:{str:12,end:11,h:7,pw:['slam','fire'],bt:'tonic',r:[['toad','r'],['tally','r'],['bell','c']]},
  f9:{str:14,end:13,h:8,pw:['det','fire'],bt:'tonic',r:[['toad','r'],['tally','r'],['bell','r']]},
  f10:{str:16,end:15,h:9,pw:['det','fire'],bt:'tonic',r:[['toad','r'],['tally','r'],['bell','r']]}};
const rat=(c,o)=>({k:'rat',c,el:0,...o}),mole=o=>({k:'brute',c:1,el:0,...o}),el=(k,af,c=1)=>({k,c,el:1,af});
// a group in the letters of the game's own table (GRP, LIVE)
const GR={r:'rat',b:'brute',p:'pack',t:'tub',c:'cheese',s:'shiver'},grp=s=>{const ks=[...s].map(c=>GR[c]);return {k:ks[0],c:ks.length,el:0,...(new Set(ks).size>1?{ks}:{})}};
const J=[['first rat','first',1,rat(1,{tut:1})],
  ['F2 one rat','f2',2,rat(1)],['F2 two rats','f2',2,rat(2)],['F2 mole','f2',2,mole()],
  ['F3 two rats','f3',3,rat(2)],['F3 three rats','f3',3,rat(3)],['F3 mole','f3',3,mole()],['F3 elite rat','f3',3,el('rat','shield')],
  ['F4 three rats','f4',4,rat(3)],['F4 mole','f4',4,mole()],['F4 elite mole','f4',4,el('brute','swift')],
  ['F5 three rats','f5',5,rat(3)],['F5 mole','f5',5,mole()],['F5 KING at once','f5',5,{k:'king',c:1,el:0,g:5}],['F5 KING usual gear','k5',5,{k:'king',c:1,el:0,g:5}],['F5 KING prepared','f5b',5,{k:'king',c:1,el:0,g:5}],
  ['F6 three rats','f6',6,rat(3)],['F6 mole','f6',6,mole()],['F8 three rats','f8',8,rat(3)],['F8 mole','f8',8,mole()],['F8 elite mole','f8',8,el('brute','shield')],
  ['F10 three rats','f10',10,rat(3)],['F10 mole','f10',10,mole()],
  // whoever lives on the floors below (LIVE in the game)
  ...[[3,'p','t','br'],[4,'bc','tp','prr','brr'],[5,'rrc','trr','s'],[6,'bt','brc','srr'],[7,'tc','tpr','sb'],[8,'bpr','brc','sc'],[9,'tcr','btc','srr'],[10,'tpc','btp','prr','sb']].flatMap(([D,...L])=>L.map(s=>[`G${D} ${s}`,'f'+D,D,grp(s)])),
  // the same floors with one part of what he carries left out ("N6 bt bare"): deep down the pickaxe and the roll alone must not be enough
  ...[[4,'brr'],[4,'bc'],[6,'bt'],[6,'brc'],[7,'tpr'],[7,'sb'],[8,'bpr'],[9,'btc'],[10,'btp']].flatMap(([D,g])=>['no relic','no bottle','no powers','bare'].map(no=>[`N${D} ${g} ${no}`,'f'+D,D,{...grp(g),no}])),
  // the first fight in which a build matters (v2/?go=fight&vs=tub), whole and with one part left out at a time
  ...['full','no relic','no bottle','no slam','no fire','no powers','bare'].map(v=>['KIT '+v,'k4',4,{k:'tub',c:1,el:0,kitv:v}])];
// Part 2 of docs/V2_NEXT.md: every feature of a fight against everything without it, at four stages (the middle one a floor deeper than what he has was made for, so that a missing part can show). "P boss: no roll", "P late: +mirror" (that one relic alone, against "no relics"),
// "P middle: power wall" (that Power beside the Fireball, against "power fire"), "P boss: only charged". Run it with fightsim.js "P middle" 60
const STG={early:['f4',4,grp('brr')],boss:['f5b',5,{k:'king',c:1,el:0,g:5}],middle:['f8',9,grp('bpr')],late:['f10',10,grp('btp')]},PJ=[];
// how he strikes, with nothing but his weapon (no Powers, bottle or relic), against one big one and against a group: trained so that he wins about half
for(const [nm,D,f,tr] of [['one mole',5,grp('b'),1],['two rats',5,grp('rr'),1],['King',5,{k:'king',c:1,el:0,g:5},3],['group',8,grp('bpr'),2.2],['mole',8,grp('br'),1.6]])for(const w of ['pick','hammer','dagger'])for(const o of [{},{quick:1},{charged:1},{late:1.2}]){const S=ST[nm==='King'?'f5b':'f8'];PJ.push([`S ${nm} ${w} ${o.quick?'quick':o.charged?'charged':o.late?'waits':'mixed'}`,{...S,pw:[],bt:null,r:[],str:S.str*tr,end:S.end*tr,bm:o},D,f,w])}
for(const s in STG){const [st,D,f]=STG[s],S=ST[st],add=(n,o={},w)=>PJ.push([`P ${s}: ${n}`,{...S,...o},D,f,w]),RR=s==='early'?'c':'r',KD=['toad','tally','puff','fork','bell','trumpet','shackle','mirror','hglass','tooth','canary','oilcan'];
  add('full');add('hammer',{},'hammer');add('daggers',{},'dagger');add('venom edge',{inf:'venom'});add('no steel',{h:0});add('no training',{str:0,end:0});
  add('no powers',{pw:[]});add('no bottle',{bt:null});add('no relics',{r:[]});add('bare',{pw:[],bt:null,r:[]});add('bare, trained x1.5',{pw:[],bt:null,r:[],str:S.str*1.5,end:S.end*1.5});add('bare, trained x2',{pw:[],bt:null,r:[],str:S.str*2,end:S.end*2});add('bare, trained x2, sharper',{pw:[],bt:null,r:[],str:S.str*2,end:S.end*2,h:S.h+3});add('full, half the training',{str:S.str>>1,end:S.end>>1});
  add('no roll',{bm:{noroll:1}});add('only quick',{bm:{quick:1}});add('only charged',{bm:{charged:1}});add('mashing',{bm:{mash:1,miss:.9,use:0,tap:.1}});add('holds on',{bm:{hold:.4}});add('waits',{bm:{late:1.2}});add('waits, half the training',{str:S.str>>1,end:S.end>>1,bm:{late:1.2}});add('only charged, waits',{bm:{charged:1,late:1.2}});add('only stands and holds',{bm:{hold:.02,charged:1,noroll:1}});add('holds on, half the training',{str:S.str>>1,end:S.end>>1,bm:{hold:.4}});
  [['hammer','hammer'],['daggers','dagger']].forEach(([n,w])=>{add(n+', only quick',{bm:{quick:1}},w);add(n+', only charged',{bm:{charged:1}},w);add(n+', mashing',{bm:{mash:1,miss:.9,use:0,tap:.1}},w)});
  ['fire','slam','wall','cloud','bolt','smoke','shield','det'].forEach(k=>add('power '+(k==='fire'?'fire':k+' and fire'),{pw:k==='fire'?['fire']:[k,'fire']}));
  ['tonic','bers','skin'].forEach(k=>add('bottle '+k,{bt:k}));
  KD.forEach(k=>add('+'+k,{r:[[k,RR]]}));add('all cursed',{r:S.r.map(([k],i)=>[k,'cu',['glass','sever','bankrupt'][i]])});add('all cursed, harmless curses',{r:S.r.map(([k],i)=>[k,'cu',['bankrupt','doom','shatter'][i]])});
  add('one cursed: glass',{r:S.r.map(([k,l],i)=>i?[k,l]:[k,'cu','glass'])});add('one cursed: sever',{r:S.r.map(([k,l],i)=>i?[k,l]:[k,'cu','sever'])})}
const W=[['pick',''],['hammer',' hammer'],['dagger',' daggers']];
(async()=>{const br=await chromium.launch(),ctx=await br.newContext({viewport:{width:390,height:844}}),er=[];
  // a page of its own for every few cells: nothing is ever shown there, so whatever it draws would pile up until the memory is full
  let p,left=0;const fresh=async()=>{if(p)await p.close();p=await ctx.newPage();p.on('pageerror',e=>er.push(e.message));left=1200;
  await p.goto('file://'+SRC+'?test&go=mine');await p.waitForFunction(()=>window.__t);await p.waitForTimeout(600);await p.addScriptTag({path:path.join(__dirname,'../../active/tools/bots.js')});
  await p.evaluate(([FH,AX])=>{window.requestAnimationFrame=()=>0;const X=__t.X;if(AX)X(AX+';1');if(FH)X('window.__fh='+FH+';FHARD=D=>window.__fh(D);1');X('snd=()=>{};mSay=()=>{};sayQ=()=>{};save=()=>{};dropChunk=()=>{};1');X('insets();insets=()=>INS;hudBot=()=>70;mvPlace=()=>{};wordW=(s,z)=>String(s).length*z*.42;actHud=()=>{};1');
    window.GAME={get A(){return __t.FT},get LO(){return X('LO')},get AQ(){return X('AQ')},get AW(){return X('AW')},press:c=>__t.press(c),rel:c=>__t.rel(c),step:(n,dt)=>__t.step(n,dt),zone:(x,f)=>X('aInZone')(x,f),r:f=>X('aR')(f),heft:f=>X('aHeft')(f),small:f=>X('aSmall')(f),
      start(S,q){const M=__t.M,kv=q.f.kitv||q.f.no||'full',no=kv==='bare'?['powers','bottle','relic']:kv.replace('no ','').split(' ');X('FT&&fightOff();0');M.wpn=q.w||'pick';M.wpns={pick:1,hammer:1,dagger:1};M.wlv={[M.wpn]:S.h};M.inf=S.inf?{[M.wpn]:S.inf}:{};M.st.str={lv:S.str,xp:0};M.mgBest.str=Math.min(10,Math.round(2*Math.sqrt(S.str)))/* the rings he has thrown by then */;M.st.end={lv:S.end,xp:0};M.sk=['slam','smoke','shield','det'];M.spl={fire:1,wall:1,cloud:1,bolt:1};M.pe=S.pw.filter(k=>!no.includes(k)&&!no.includes('powers'));M.bt=no.includes('bottle')?null:S.bt;M.inv=[];M.carry=[];if(!no.includes('relic'))(window.__rel&&S.r.length>1?window.__rel:S.r).forEach(([k,lb,cu],i)=>{M.inv.push({k,lb,id:900+i,...(cu?{cu}:{})});M.carry.push(900+i)});M.gd=window.__ah?{5:1}:{};if(window.__ah)Object.assign(M,{ldl:1,hz1:1,hzf:1,hzs:1,hzk:1,zg1:1,zg2:1,deep:Math.max(M.deep,8)});M.gt={};M.tutF=1;M.wd={};M.tipH=9;
        X('RA=null;1');if(!__t.F||__t.F.D!==q.D){M.deep=Math.max(M.deep,q.D);X(`mkR();enterFloor(${q.D},1);TRP=null;P.run=null;M.wd={};1`)}X('F.veins.forEach(v=>v.lv=0);1');const w={...q.f},F=__t.F;if(q.f.kitv)Object.assign(w,{k:'tub',own:1.2,more:[['pack',4,1],['rat',12,-1],['rat',12.6,-1],['rat',24,1],['rat',24.5,-1]]});const P=__t.P;P.x=w.g?F.gate.x+1.2:F.len*.45;P.face=1;w.x=w.g?F.gate.x-.08:P.x+3.2;
        X('window.__w=null;1');window.__w=w;if(!w.g){X(`M.wd[${q.D}]={w:window.__w,x:${w.x},fl:F.len};CR=null;1`)}__t.startFight(w,!w.g);if(window.__ah)X(`hzEnd(${window.__ah>1?6:'hzW()*Math.random()'});1`)},
      done(){X('FT&&fightOff();0')}}},[process.env.FH||'',process.env.AX||'']);
  if(process.env.AH)await p.evaluate(a=>{window.__ah=a},+process.env.AH);
  if(process.env.IGN)await p.evaluate(()=>{for(const k in BOT)BOT[k].ign=1});};
  const jobs=[];for(const [n,st,D,f] of J)for(const [w,wn] of W){if(w!=='pick'&&(process.env.PICK||D<3||/^(KIT|N)/.test(n)))continue;for(const b of ['newbie','weak','average','good']){const nm=n+wn;if((av[0]||'')!=='all'&&av[0]&&!av[0].split('|').some(q=>nm.includes(q)))continue;if(!av[0]&&w!=='pick')continue;jobs.push([nm,b,ST[st],{D,f,w}])}}
  for(const [n,S,D,f,w] of PJ)for(const b of (process.env.BOTS||'weak,average,good').split(','))if((av[0]||'').split('|').some(q=>q&&n.includes(q)))jobs.push([n,b,S,{D,f,w:w||'pick'}]);
  const N=+av[1]||12,sh=+av[2]||0,ns=+av[3]||1;for(let i=sh;i<jobs.length;i+=ns){const [n,b,S,q]=jobs[i];if(left<N)await fresh();left-=N;const o=await p.evaluate(([b,S,q,N])=>cell(S.bm?{...BOT[b],...S.bm}:b,S,q,N),[b,S,q,N]);console.log(String(i).padStart(3),n.padEnd(n[0]==='P'?44:26),b.padEnd(8),`won ${String(o.win).padStart(3)}%  ${String(o.t??'-').padStart(3)} s  health left ${String(o.hp??'-').padStart(3)}%  score ${o.sc}~${o.se}  rolls ${o.rolls} perfect ${o.perf} heavy ${o.heav} Powers ${o.sp} thrown ${o.thr}  ${o.full===null?'':'lost with a full bottle '+o.full+'%  '}${o.stall?'STALLED '+o.stall:''}  ${o.mix}`)}
  if(process.env.CNT)console.log('COUNT',await p.evaluate(()=>JSON.stringify(window.__n||{})+' '+JSON.stringify(window.__s||{})));
  if(er.length)console.log('ERRORS',er.slice(0,3));await br.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,500));process.exit(1)});
