// Deepshift v2 economy sim: how fast a steady player gets on. It plays with the game's own functions and prices (rigs, strides, floors, steel), so it never has to be brought up to date.
//   node v2/tools/sim.js [hours] [share of the time he digs, .6] [html file] ['{"2":1,"3":4}' minutes to aim at: finds the floors' prices] ['{"6":2.6e6}' prices to try]
// He digs the best vein of the deepest floor for that share of the time with about 60% of his taps on the beat, buys the next floor as soon as he can, and until then the rig that pays back
// soonest. The gems of his fights and new floors go 40% into harder steel, Strength climbs slowly, and the guardian of floor 5 takes him seven minutes. Walking, fights and rooms are not counted.
const {chromium}=require('playwright'),path=require('path');const [,,H='5',share='.6',file='',cal='',tryC='']=process.argv,html=path.resolve(file||path.join(__dirname,'..','index.html'));
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+html+'?test');await p.waitForFunction(()=>window.__t);await p.waitForTimeout(400);
const out=await p.evaluate(a=>{window.__o=a;return __t.X(`(()=>{const O=window.__o,T=O.H*3600,V={},vein=D=>V[D]||(V[D]=(()=>{delete M.fl[D];const f=genFloor(D);return f.veins.map(v=>[v.t,v.rich?1:0])})());
 const gemRate=D=>D<2?0:.6*1.6*1.5*1.27*(1+.35*(D-1)),mul=(t,r)=>VT[t].m*(r?4:1),sc=l=>steelR(l).gems;for(let D=1;D<=10;D++)vein(D);
 const play=(cost,stop,full)=>{const L=[],at={},fl={1:vein(1).map(v=>[v[0],v[1],0])},K=[0,0,0,0,0,0,0,0,0,0,0,0];let t=0,king=0,gem=0,steel=0,coins=100,deep=1,rd=0,hand=0;
  const cm=()=>1+.6*steel,rt=(D,v,l)=>E.rate0*ds(D)*mul(v[0],v[1])*rigInc(l)*cm(),all=()=>{let s=0;for(const D in fl)for(const v of fl[D])s+=v[2]?rt(+D,v,v[2]):0;return s};
  const hy=()=>{const vs=fl[deep],am=vs.reduce((a,v)=>a+Math.sqrt(mul(v[0],v[1])),0)/vs.length,b=vs.reduce((a,v)=>mul(v[0],v[1])>mul(a[0],a[1])?v:a),m=mul(b[0],b[1]),fr=vs.reduce((a,v)=>a+(v[2]?rt(deep,v,v[2]):0),0);return Math.max(E.hand0*4*ds(deep)*m*cm(),fr*E.swing0/3*Math.sqrt(m)/am)*(1+.25*steel)};
  const kc=(D,v)=>v[2]?upCostOf(D,v[0],v[1],v[2]):E.cost0*ds(D)*Math.sqrt(mul(v[0],v[1]));
  for(;t<T;t++){const str=Math.min(12,t/420|0);gem+=gemRate(deep)*.4/60;while(gem>=sc(steel)){gem-=sc(steel);steel++}
   if(t%5===0){rd=all();hand=hy()*(1/E.swing0+.67*.6*5*(1+.1*str)*1.4)*O.share}coins+=rd+hand;const c=deep<10?cost(deep+1):1e99;
   if(deep===5&&!king)king=t+420;if(deep===5&&t<king&&coins>=c)continue;if(deep>=(stop||11))break;
   if(coins>=c&&!(deep===5&&t<king)){coins-=c;gem+=Math.ceil(2*1.2**deep)*.4;deep++;fl[deep]=vein(deep).map(v=>[v[0],v[1],0]);at[deep]=t/60;L.push('F'+deep+' '+(t/60).toFixed(1)+' ('+fmt(all())+'/s, St '+steel+')');rd=all();continue}
   const need=deep<10?(c-coins)/(rd+hand):1e9;if(need>20&&t%2===0){let best=null,bv=1/(need*.8);for(const D in fl)for(const v of fl[D]){const k=kc(+D,v),q=(rt(+D,v,v[2]?nextLv(v[2]):1)-(v[2]?rt(+D,v,v[2]):0))/k;if(q>bv&&k<=coins){bv=q;best=[v,k]}}if(best){coins-=best[1];best[0][2]=best[0][2]?nextLv(best[0][2]):1}}
   if(full&&[1,2,3,5,8,12,20].includes(t/3600)){const lv={};for(const D in fl)for(const v of fl[D])lv[v[2]]=(lv[v[2]]||0)+1;L.push('['+t/3600+' h: '+fmt(all())+'/s, coins '+fmt(coins)+', steel '+steel+', rigs '+JSON.stringify(lv)+']')}}
  return {at,s:L.join('  ')+'  | after '+(t/3600).toFixed(1)+' h: floor '+deep+', income '+fmt(all())+'/s, steel '+steel}};
 const C=Object.assign({},O.tryC),cost=d=>C[d]!==undefined?C[d]:floorCost(d);if(!O.cal)return play(cost,0,1).s;
 for(const D of Object.keys(O.cal).map(Number)){let b=null;for(let i=0;i<=110;i++){const m=2000*Math.pow(10,-0.6+i*.075);C[D]=m;const a=play(cost,D).at[D];if(a!==undefined&&(b===null||Math.abs(a-O.cal[D])<Math.abs(b[1]-O.cal[D])))b=[m,a];if(a!==undefined&&a>O.cal[D]*1.5||a===undefined&&i>20)break}C[D]=nice(b[0])}
 return Object.entries(C).map(([d,c])=>'F'+d+' '+fmt(c)+' (now '+fmt(floorCost(+d))+')').join('  ')+'\\n'+play(cost,0,1).s+'\\n'+JSON.stringify(C)})()`)},{H:+H,cal:cal?JSON.parse(cal):null,tryC:tryC?JSON.parse(tryC):{},share:+share});console.log(out);await b.close()})().catch(e=>{console.log(e.message.slice(0,600));process.exit(1)});
