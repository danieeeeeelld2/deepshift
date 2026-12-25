// Balance bots for the active-combat page: plays hundreds of fights through the page's own update, without drawing.
// NODE_PATH=$(npm root -g) node active/tools/balance.js <wpn|vs|climb|mix> <shard> <shards> <fights per cell>
//   wpn: every weapon with and without the kit; pow: each Power alone; rel: each relic with the plain kit; kit: the five kits of the links
//   VS=duo,pack,elite,king and R=3 choose the opponents and the round. The four numbers: fights won of a hundred by a beginner, a weak, an average and a good player
// Run 4 shards side by side (0 4, 1 4, 2 4, 3 4) to finish in under a minute.
const {chromium}=require('playwright');const path=require('path');const [mode,sh,ns,N0]=[process.argv[2],+process.argv[3],+process.argv[4],+process.argv[5]||12];
const base={w:'pick',e:'',sk:[],sp:['slam','fire'],pk:['tonic'],r:[],vs:'duo'};
(async()=>{const br=await chromium.launch(),p=await (await br.newContext({viewport:{width:390,height:844}})).newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+(process.env.SRC||path.join(__dirname,'../index.html')));await p.waitForFunction(()=>window.__a);const h={ev:(f,a)=>p.evaluate(f,a),errs};await h.ev(()=>{window.__afrz=1});await p.addScriptTag({path:path.join(__dirname,'bots.js')});await p.evaluate(()=>{window.GAME={start(lo,round){Object.assign(__a.LO,JSON.parse(JSON.stringify(lo)));__a.start(round,true)},get A(){return __a.A},get LO(){return __a.LO},get AQ(){return __a.AQ},get AW(){return __a.AW},get SPELL(){return {}},cost:()=>50,press:c=>__a.press(c),rel:c=>__a.rel(c),step:(n,dt)=>__a.step(n,dt),zone:(x,f)=>__a.zone(x,f),r:f=>__a.r(f)}});await h.ev(()=>{window.requestAnimationFrame=()=>0});
const jobs=[],BB=['newbie','weak','average','good'],vsL=(process.env.VS||'duo,pack').split(','),R=+process.env.R||3,PW=['slam','fire','wall','cloud','bolt','smoke','shield','det'],RE=['toad','tally','puff','fork','bell','trumpet','shackle','hglass','tooth','canary','oilcan','mirror'];
const add=(n,lo,r=R)=>vsL.forEach(vs=>jobs.push([n+' '+vs,{...base,vs,...lo},r]));
if(mode==='wpn')for(const w of ['pick','hammer','dagger']){add(w+' kit',{w});add(w+' bare',{w,sp:[],pk:[],r:[]})}
// each Power beside none, with weapon only
if(mode==='pow'){add('none',{sp:[]});PW.forEach(k=>add(k,{sp:[k]}))}
// each relic beside none, with the plain kit
if(mode==='rel'){add('none',{r:[]});RE.forEach(k=>add(k,{r:[k]}))}
if(mode==='kit'){const bl=await h.ev(()=>__a.ABLD);bl.forEach((q,i)=>add('kit '+(i+1),{w:q.w,sp:q.sp,pk:q.pk,r:q.r}))}
if(process.env.ONLY){const q=new RegExp(process.env.ONLY);jobs.splice(0,jobs.length,...jobs.filter(j=>q.test(j[0])))}
for(let i=sh;i<jobs.length;i+=ns){const [n,lo,r]=jobs[i],L=[];for(const b of BB){const o=await h.ev(([b,lo,r,N])=>cell(b,lo,r,N),[b,lo,r,N0]);L.push(o.win+(o.stall?'s'+o.stall:''));if(b==='average')L.t=o.t+'s '+o.hp+'hp sp'+o.sp+' pf'+o.perf}console.log(String(i).padStart(3),n.padEnd(18),L.map(q=>String(q).padStart(5)).join(''),'  ',L.t)}
if(h.errs.length)console.log('ERR',h.errs[0]);await br.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,400));process.exit(1)})
