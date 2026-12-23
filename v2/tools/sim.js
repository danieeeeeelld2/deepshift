// Deepshift v2 economy sim: how long a steady player takes to buy each floor.
// It copies the income formulas from v2/index.html (rigs, hand mining, Power taps, floor costs). Run: node v2/tools/sim.js
// The player hand-mines the best vein on the deepest floor with ~60% perfect Power taps, buys the floor as soon as it
// can, and otherwise puts coins into whichever rig upgrade pays back fastest. Training (Strength only: nothing else trained
// pays coins) climbs slowly, the guardian is a fixed time. It prints the median of 12 runs, and where 20% and 80% of them stand.
// The gems of its fights and new floors go 40% to the smith's anvil: harder steel, for the rigs and the hand (steelC, coinMult, pickMult).
const E={depthG:1.45,hand0:.6,swing0:.45,rate0:1,cost0:80,up0:50,upG:1.25};
const ds=D=>E.depthG**(D-1);
const VTm=[1,2.5,6,4];                    // Copper, Silver, Gold, Crystal (v2 values)
const ms=L=>[10,25,50,100,200].filter(m=>L>=m).length;
const W=D=>Math.ceil(D/5);
function mulb(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function veinType(D,r){const w=W(D),q=r();if(w===1)return D>=4&&q<.08?1:0;if(w===2)return D>=9&&q<.06?2:q<.18+.04*(D-6)?3:1;return 2}
const CURVE={
  old:D=>D<=1?0:500*2.4**(D-2)*(1+.004*(D-2))**(D-2),
  v2:D=>{if(D<=1)return 0;const w=W(D);return FC2.c0*FC2.gIn**(D-2-(w-1))*FC2.jump**(w-1)}};
let FC2={c0:3000,gIn:4,jump:12};   // the curve in v2/index.html (FC)
const steelC=l=>Math.round(12*1.5**l),SHARE=.4;
// gems a minute from fights on floor D: one fight every 100 s, 1.6 creatures of base 1.5, x1.27 for elites
const gemRate=D=>D<2?0:.6*1.6*1.5*1.27*(1+.35*(D-1));
function run(curve,seed,o={}){const r=mulb(seed);const S={t:0,coins:100,deep:1,fl:{},str:0,steel:0,gem:0,log:{}};
  const mkF=D=>{const n=Math.min(10,5+Math.floor((D-1)/5));S.fl[D]=Array.from({length:n},()=>({m:VTm[veinType(D,r)]*(r()<.1?4:1),lv:0}))};mkF(1);
  const coinMult=()=>1+.6*S.steel,drill=coinMult;
  const rate=(D,v,L)=>L?E.rate0*ds(D)*v.m*L*2**ms(L)*drill():0;
  const allRate=()=>{let s=0;for(const D in S.fl)for(const v of S.fl[D])s+=rate(+D,v,v.lv);return s};
  const cost=(D,v)=>v.lv?E.up0*ds(D)*Math.sqrt(v.m)*E.upG**(v.lv-1):E.cost0*ds(D)*Math.sqrt(v.m);
  // v2 hand model: the auto-swing earns max(the floor's base rate, a third of this floor's rigs); Strength raises Power taps only
  const floorRate=D=>S.fl[D].reduce((a,v)=>a+rate(D,v,v.lv),0);
  const hy=()=>{const D=S.deep,best=Math.max(...S.fl[D].map(v=>v.m));const early=E.hand0*4*ds(D)*best*coinMult(),prop=floorRate(D)*E.swing0/3;return Math.max(early,prop)};
  const handRate=()=>(1+.25*S.steel)*hy()*(1/E.swing0+.67*.6*5*(1+.1*S.str)*1.4);
  const gate=o.gate||{5:[5,3,3]};const train=o.train||720;let trained=0;
  for(S.t=0;S.t<5*3600;S.t+=1){
    S.str=Math.min(12,S.t/420);S.gem+=gemRate(S.deep)*SHARE/60;while(S.gem>=steelC(S.steel))S.gem-=steelC(S.steel++);
    S.coins+=allRate()+handRate();
    const D=S.deep+1,c=curve(D);
    if(gate[S.deep]&&!S.log['g'+S.deep]){S.t+=o.gdT||420;S.log['g'+S.deep]=Math.round(S.t/60);continue}
    if(S.coins>=c){S.coins-=c;S.gem+=Math.ceil(2*1.2**(D-1))*SHARE;S.deep=D;mkF(D);S.log[D]=Math.round(S.t/60);S.sec=S.sec||{};S.sec[D]=S.t;S.inc=S.inc||{};S.inc[D]=Math.round(allRate()+handRate());if(D>=11||o.stop===D)break;continue}
    const need=(c-S.coins)/(allRate()+handRate());
    if(need>40){let best=null,bv=0;for(const F in S.fl)for(const v of S.fl[F]){const k=cost(+F,v);if(k>S.coins)continue;const gain=rate(+F,v,v.lv+1)-rate(+F,v,v.lv),val=gain/k;if(val>bv){bv=val;best=[+F,v,k]}}
      if(best){S.coins-=best[2];best[1].lv++}}}
  S.log.inc=S.inc;S.log.sec=S.sec||{};return S.log}
const which=process.argv[2]||'both';
if(process.argv[3])FC2=Object.assign(FC2,JSON.parse(process.argv[3]));
if(which!=='cal')for(const k of which==='both'?['old','v2']:[which]){const runs=Array.from({length:12},(_,i)=>run(CURVE[k],(i+1)*977)),keys=['2','3','4','5','g5','6','7','8','9','10'],q=(a,p)=>{a=a.slice().sort((x,y)=>x-y);return a[Math.min(a.length-1,Math.floor(p*a.length))]},m=x=>x>300?'over 300':x;
  // a floor that a run did not reach in 5 hours counts as 301 minutes
  console.log(k.padEnd(4),keys.map(x=>{const a=runs.map(r=>r[x]||301);return `${x}: ${m(q(a,.5))} (${m(q(a,.2))}-${m(q(a,.8))})`}).join('  '));
  console.log('     inc/s',keys.filter(x=>x!=='g5').map(x=>`F${x} ${q(runs.map(r=>(r.inc||{})[x]||0),.5)}`).join(' '));
  console.log('     costs',[2,3,4,5,6,7,8,9,10].map(D=>`F${D} ${Math.round(CURVE[k](D))}`).join(' '))}
// calibrate: find each floor's cost so a steady player buys it at the target minute (one floor at a time)
if(which==='cal'){const T={2:2,3:5,4:9,5:15,6:50,7:75,8:105,9:140,10:180};const C={};const cv=D=>C[D]!==undefined?C[D]:1e30;
  for(let D=2;D<=10;D++){let lo=1,hi=1e14;for(let i=0;i<26;i++){const m=Math.sqrt(lo*hi);C[D]=m;const r=[1,2,3].map(s=>{const q=run(cv,s*977,{stop:D}).sec[D];return q===undefined?1e9:q});const avg=r.reduce((a,b)=>a+b)/3;if(avg>T[D]*60)hi=m;else lo=m}C[D]=Math.sqrt(lo*hi)}
  console.log('cal',Object.entries(C).map(([d,c])=>`F${d} ${Math.round(c)}`).join(' '));
  console.log('ratios',[3,4,5,6,7,8,9,10].map(D=>`F${D}/F${D-1} ${(C[D]/C[D-1]).toFixed(2)}`).join(' '))}
