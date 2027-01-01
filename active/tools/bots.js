// Runs inside the page: one fight played by a bot through the game's own presses and its own update (no rendering).
// The same bots play the combat page (active/tools/balance.js) and the mine (v2/tools/fightsim.js): window.GAME is the way in. It has
//   start(loadout, what) a new fight · A the fight · AQ AW the tables · LO what he carries · press rel step zone r
window.BOT={
  good:{react:.18,th:.15,sd:.045,miss:.05,use:1,tap:.13,lq:1,kw:1},
  average:{react:.26,th:.21,sd:.09,miss:.17,use:.75,tap:.17,lq:1,kw:1},
  weak:{react:.33,th:.25,sd:.14,miss:.33,use:.4,tap:.22},
  newbie:{react:.42,th:.3,sd:.2,miss:.48,use:.25,tap:.27},
  masher:{react:9,th:0,sd:0,miss:1,use:0,tap:.12,mash:1}};
window.fight=(bn,lo,round)=>{const __a=window.GAME,B=typeof bn==='string'?BOT[bn]:bn;__a.start(lo,round);const A=__a.A,LO=__a.LO,Q=__a.AQ,W=__a.AW[LO.w],K=A.k,X0=A.lo+.4,X1=A.hi-.4;
  const G=()=>{let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(6.283*v)};
  const pfd=new Set();let hs=0,held=null,st=0,hold=0,next=0,plan=new Map(),decide=new Map(),n=0,rolls=0,perf=0,heav=0,sp=0;const mv=d=>{const w=d<0?'L':d>0?'R':null;if(w!==held){if(held)__a.rel(held);if(w)__a.press(w);held=w}},P=c=>{__a.press(c);__a.rel(c)};
  // whom he could throw over, if only he waits for it to rear up (B.late: for how long he does)
  const ripe=f=>B.late>0&&A.push>0&&A.push>=__a.heft(f)&&A.t-(f.felT??-9)>Q.againT&&!f.down&&f.st!=='rec';
  const dirTo=x=>Math.sign(x-A.p.x)||1;
  for(let i=0;i<60*170&&!A.end;i++){const p=A.p,live=A.foes.filter(f=>!f.dead&&f.st!=='hide'&&f.st!=='emerge');
    let th=null,tl=9;live.forEach(f=>{if(f.st==='wind'&&f.zone&&!f.atk.dig){const key=f.hn||0;let pl=plan.get(f);if(!pl||pl.a!==f.atk||pl.key!==key){pl={a:f.atk,key,react:B.react*(.8+.4*Math.random()),miss:Math.random()<B.miss,th:Math.max(.02,B.th+G()*B.sd)};plan.set(f,pl)}
      const lf=f.windT-f.t;if(!pl.miss&&f.t>=Math.min(pl.react,f.windT*.8)&&__a.zone(p.x,f)&&lf<tl){tl=lf;th=f;th.pl=pl}}else plan.delete(f)});
    // a stone in the air that will come down on him: he rolls, unless he is about to strike it back
    (A.rocks||[]).forEach(z=>{if(z.back)return;let pl=plan.get(z);if(!pl){pl={miss:Math.random()<B.miss,th:Math.max(.05,B.th+G()*B.sd)};plan.set(z,pl)}const lf=z.T-z.t;if(!pl.miss&&z.t>=Math.min(B.react,z.T*.8)&&Math.abs(z.x1-p.x)<.55&&lf<tl&&!(st===0&&p.sw)){tl=lf;th={x:z.f.x,rock:z,pl}}});
    // a wheel of cheese that rolls at him, or past him to somebody: he strikes it back, or rolls through it
    let wh=null;A.foes.forEach(f=>{const w=f.wh;if(!w||w.st!=='roll'||w.hp||(p.x-w.x)*w.d<.2)return;let pl=plan.get(w);if(!pl||w.t<pl.t){pl={t:0,miss:Math.random()<B.miss,ret:!B.ign&&Math.random()<B.use*.7,th:Math.max(.05,B.th+G()*B.sd)};plan.set(w,pl)}pl.t=w.t;const d=Math.abs(p.x-w.x),lf=(d-.46)/w.v;
      if(pl.miss||w.t<Math.min(B.react,.4))return;if(pl.ret&&!live.some(o=>o!==f&&(o.x-p.x)*-w.d>0&&Math.abs(o.x-p.x)<d)){if(d<W.sw[0].reach+.3+w.v*W.sw[0].wu)wh=w}else if(lf<tl){tl=lf;th={x:w.x,rock:{x1:p.x},pl}}});
    // hot coals: a volley on its way to him, and the ground he stands on afterwards
    const cl=A.coals||[];cl.forEach(z=>{if(z.st!=='roll'||z.v.hit||z.t<0)return;let pl=plan.get(z.v);if(!pl){pl={miss:Math.random()<B.miss,t0:A.t,th:Math.max(.05,B.th+G()*B.sd)};plan.set(z.v,pl)}const q=Math.abs(p.x-z.x0)/Math.max(.1,Math.abs(z.x1-z.x0)),lf=q>1?9:z.T*(1-Math.pow(1-q,1/1.5))-z.t;if(!pl.miss&&A.t-pl.t0>B.react*.6&&lf>-.02&&lf<tl){tl=lf;th={x:z.v.f.x,rock:{x1:p.x},pl}}});
    const hot=cl.filter(z=>z.st==='lie'&&z.t<4.2),onH=hot.some(z=>Math.abs(z.x-p.x)<.36);hs=onH?hs+1/60:0;
    // whom he goes for: the nearest one. Somebody who shoots from behind the others is worth a few steps to a player who looks
    let near=null,nd=99,nw=99;live.forEach(f=>{if(f.und||f.fly&&f.fly.h>1.5)return;const d=Math.abs(f.x-p.x),w=d-(B.ign&&f.k==='cheese'?-50:B.use>.6?f.k==='pack'&&f.saw?1.6:f.k==='cheese'?1.1:f.eat&&!B.ign?1:0:0);if(w<nw){nw=w;nd=d;near=f}});
    const busy=p.roll||p.cast||p.hop||p.hurt>0;
    // hold: a player who keeps his thumb down while something strikes him that he can bear, waits for it and gives it back
    const bear=B.hold&&p.ch&&th&&th.atk&&!th.rock&&(p.ch.g||0)+th.atk.d*(th.el?1.2:1)<=A.grit&&p.hp>p.max*B.hold;
    // late: a player who waits with the blow drawn until the last moment of its wind-up, and only then lets go: whoever is not too heavy for him goes over
    const wt=B.late&&A.push&&p.ch&&p.ch.t>=W.hv.ch-Math.max(0,tl-.2)&&th&&th.atk&&!th.rock&&!th.atk.coal&&A.push>=__a.heft(th)&&A.t-(th.felT??-9)>Q.againT&&dirTo(th.x)===p.face&&Math.abs(th.x-p.x)<W.hv.reach+__a.r(th)-.05;if(wt&&th.pl.lt===undefined)th.pl.lt=Math.max(.01,W.hv.wu+W.hv.act*Q.hitAt+.09+G()*B.sd*.8);
    const fk=th&&!th.rock&&A.rel.find(q=>q.k==='fork');if(fk&&th.pl.pf===undefined){th.pl.pf=Math.random()<B.use*.9;th.pl.pt=.08+fk.v*.5+G()*B.sd}
    if(fk&&th.pl.pf&&!th.pl.dn&&st===1e9&&A.t-hold+tl>fk.v-.03)th.pl.pf=0;// he has held it for too long already: he rolls
    // he has just rolled out from under a big blow that will leave somebody stuck: his thumb is on Strike before he is on his feet again
    if(p.roll&&p.roll.from&&!st&&!B.quick&&!B.mash&&!pfd.has(p.roll)){pfd.add(p.roll);if(Math.random()<B.use){__a.press('strike');st=1e9;hold=A.t}}
    if(wh&&!busy&&!st){mv(dirTo(wh.x)!==p.face?dirTo(wh.x):0);if(!p.sw)P('strike')}
    else if(fk&&th.pl.pf&&tl<.95&&!busy){if(st&&st<1e9&&A.t>=st+.05){__a.rel('strike');st=0;hold=0}mv(dirTo(th.x)!==p.face?dirTo(th.x):0);if(tl<=Math.max(.12,th.pl.pt)&&!th.pl.dn){th.pl.dn=1;if(st)__a.rel('strike');__a.press('strike');st=1e9;hold=A.t}}
    else if(wt){mv(0);if(tl<=th.pl.lt&&p.ch.t>=W.hv.ch){__a.rel('strike');st=0;hold=0;heav++}}
    else if(bear&&p.ch.t>=W.hv.ch-tl&&tl<(p.ch.g?.3:.6)){mv(0)}
    else if(th&&tl<th.pl.th&&!busy&&!B.noroll){// dodge: through the creature or away, whichever ends out of reach
      if(st){__a.rel('strike');st=0;hold=0}
      if(p.rc>=1){const ok=d=>{const x=p.x+d*Q.roll.dist;return x>X0&&x<X1&&(th.rock?Math.abs(x-th.rock.x1)>.5:!__a.zone(x,th))};const a=dirTo(th.x),d=ok(a)?a:ok(-a)?-a:a;mv(d);P('roll');rolls++;if(p.roll&&th.atk&&th.atk.open)p.roll.from=th}}
    else if(!busy&&onH&&hs>B.react&&!B.mash){// off the coals, by the shorter way that nobody blocks
      if(st){__a.rel('strike');st=0;hold=0}const a=Math.min(...hot.map(z=>z.x))-.42,b=Math.max(...hot.map(z=>z.x))+.42,bl=d=>live.some(f=>(f.x-p.x)*d>0&&Math.abs(f.x-p.x)<Math.abs((d<0?a:b)-p.x)+.8),d=a<X0?1:b>X1?-1:bl(-1)!==bl(1)?(bl(-1)?1:-1):p.x-a<b-p.x?-1:1;mv(d);if(p.rc>=2&&B.use>.5&&Math.abs((d<0?a:b)-p.x)>.5){P('roll');rolls++}}
    else if(!busy&&near&&nd>1.5&&B.use>.5&&!th&&hot.some(z=>(z.x-p.x)*dirTo(near.x)>0&&Math.abs(z.x-p.x)<.75)){// coals between him and them: over them in a roll, or he strikes them away
      if(st){__a.rel('strike');st=0;hold=0}const d=dirTo(near.x);if(p.rc>=2){mv(d);P('roll');rolls++}else{mv(p.face===d?0:d);if(!p.sw&&A.t>=next){P('strike');next=A.t+B.tap}}}
    else if(!busy&&A.nug&&A.nug.t>.4&&Math.abs(A.nug.x-p.x)<2.6&&B.use>.3&&(!th||tl>.45)){if(st){__a.rel('strike');st=0;hold=0}mv(dirTo(A.nug.x))}
    else if(!busy&&near){const r=__a.r(near),reach=W.sw[0].reach+r-.04,face=dirTo(near.x);
      const use=k=>{let q=decide.get(k);if(!q||A.t>q.t){q={t:A.t+.5,v:Math.random()<B.use};decide.set(k,q)}return q.v};
      // the bottle and the Powers
      const rec=!p.sw||p.sw.t>p.sw.W.wu+p.sw.W.act;if(rec&&!B.mash&&!(p.ch&&near.open>W.hv.ch-p.ch.t+.1)){
        const pi=k=>p.pk.indexOf(k);
        if(p.hp<p.max*.55&&pi('tonic')>=0&&p.potCd<=0&&use('pt'))P('p'+pi('tonic'));
        else if(nd<2&&A.t>2.5&&p.potCd<=0&&use('pb'))for(const k of ['bers','skin'])if(pi(k)>=0&&!p[k]&&(k!=='skin'||p.hp<p.max*.75)){P('p'+pi(k));break}
        if(!th||tl>.5||tl>.3&&LO.sp.some(k=>k==='shield'||k==='smoke'||k==='wall')){
          if(!(p.slam>0))LO.sp.forEach((k,j)=>{if(p.pw[j]<1||p.cast||!use(k))return;if(k==='slam'){const n=live.filter(f=>!f.fly&&Math.abs(f.x-p.x)<2.3).length;if(n<2&&!(near.tub&&nd<2.2&&!(near.aside>0))&&!(!__a.small(near)&&nd<2.2&&!(near.stun>0||near.open>0)&&A.t-(near.felT??-9)>Q.fellCd))return}if(k==='fire'&&(face!==p.face||nd>5||near.hp<15*K))return;if(k==='wall'&&(nd>2.6||face!==p.face||A.wall))return;if(k==='shield'&&(p.sh>0||!th&&!live.some(f=>f.st==='wind'&&Math.abs(f.x-p.x)<2.4)))return;if(k==='smoke'&&(p.smoke>0||live.filter(f=>Math.abs(f.x-p.x)<1.9).length<2&&p.hp>p.max*.45))return;if(k==='bolt'&&live.length<2&&!(th||p.hp<p.max*.5))return;if(k==='det'&&(nd>1.9||face!==p.face||A.dyn&&A.dyn.length))return;if(k==='cloud'&&(nd>2.6||A.gas&&A.gas.some(z=>!z.lit&&z.t<4)))return;P('m'+j);sp++})}}
      const dead=th&&tl<th.pl.th+.12;if(p.rc>=Math.max(2,A.rn)&&!th&&nd<2&&nd>.3&&rec&&!(near.open>.3)&&A.rel.some(q=>q.k==='toad'||q.k==='oilcan')&&use('rl')){const d=dirTo(near.x),x=p.x+d*Q.roll.dist;if(x>X0&&x<X1){mv(d);P('roll');rolls++;__a.step(1,1/60);continue}}
      // the heavy, by weapon
      const tr=A.rel.some(q=>q.k==='trumpet')&&!B.quick;let want=0;if(!B.mash&&near.st!=='under'){const wl=near.st==='wind'?near.windT-near.t:0,T=W.hv.ch+W.hv.wu+.08;
        const op=near.open,q0=W.sw[0],one=q0.wu+q0.act+q0.rec+.06,fit=op>T+Q.hold-.02&&!(B.lq&&!B.charged&&op>T+Q.hold+one);// one more quick blow while there is time for it, then the big one
        if(LO.w==='pick')want=fit||(wl>T+.05&&wl<T+.6&&(B.kw||near.k!=='king'));
        else if(LO.w==='hammer')want=fit||near.stg>=.95||(near.stg>.55&&wl>T&&(B.kw||near.k!=='king'));
        else want=fit||near.cut*2.5+near.ven*2.1>=Math.min(near.hp/K,42);
        // iron in front of him: only a charged blow tips it over
        if(near.tub&&LO.w!=='hammer'&&!(near.aside>0)&&!near.down&&(p.x-near.x)*near.face>0)want=1;
        // somebody big with his mouth full: a charged blow knocks it out again
        if(near.eat&&near.eat.t<.45&&near.k!=='rat'&&!B.ign)want=1;
        // before the King he holds the blow by habit (from there he can still roll) and slips quick ones into the short gap after a swipe
        if(B.kw&&near.k==='king'){const left=near.st==='rec'&&near.atk?near.atk.rec-near.t:0;want=!op&&left>.3?0:1}
        if(ripe(near)&&!op)want=1;if(want&&!use('hv'))want=0;if(B.quick)want=0;if(B.charged)want=1}
      if(p.ch||hold){// charging
        if(!st){hold=0}else if(p.ch&&p.ch.t>=W.hv.ch&&p.ch.t<W.hv.ch+B.late&&ripe(near)&&!(near.open>0)&&nd<W.hv.reach+r-.05&&face===p.face)mv(0);else if(p.ch&&p.ch.t>=W.hv.ch){if(nd<(tr?4.4:W.hv.reach+r-.05)&&face===p.face){mv(0);__a.rel('strike');st=0;hold=0;heav++}else mv(face)}
        else if(nd>reach)mv(face);else mv(0);
        if(hold&&!p.ch&&A.t-hold>1.6){__a.rel('strike');st=0;hold=0}}
      else if(nd<reach){if(face!==p.face&&!p.sw)mv(face);else mv(0);
        if(st&&A.t>=st+.05){__a.rel('strike');st=0}
        if(!st&&want){__a.press('strike');st=1e9;hold=A.t}
        else if(!st&&A.t>=next&&!B.charged){__a.press('strike');st=A.t;next=A.t+B.tap*(.8+.5*Math.random())}}
      else{if(st){__a.rel('strike');st=0}/* he walks up to them with the blow already drawn */if((B.charged||!B.quick&&!B.mash&&!p.pw.slice(0,LO.sp.length).some(v=>v>=1)&&use('ap'))&&nd<(tr?5.5:2.6)&&!th){__a.press('strike');st=1e9;hold=A.t}mv(face)}
      if(th&&!B.mash&&tl<.45&&Math.random()<.0)mv(-face)}
    else if(!near)mv(0);
    __a.step(1,1/60)}
  if(held)__a.rel(held);if(st)__a.rel('strike');
  const R={won:A.end==='won'?1:0,stall:A.end?0:1,t:A.t,hp:100*A.p.hp/A.p.max,perf:A.perfN||0,pk:A.p.pk[0]?1:0,rolls,heav,sp,thr:A.thr||0,stat:A.stat,left:A.foes.reduce((s,f)=>s+Math.max(0,f.hp),0)/A.foes.reduce((s,f)=>s+f.max,0)};if(__a.done)__a.done();return R};
window.cell=(bn,lo,round,N)=>{const R={lost:0,full:0,won:0,t:0,hp:0,sc:0,sq:0,perf:0,rolls:0,heav:0,sp:0,thr:0,stall:0,left:0,stat:{}};for(let i=0;i<N;i++){const r=fight(bn,lo,round);r.sc=r.won?r.hp:-100*r.left;r.lost=r.won?0:1;r.full=r.won?0:r.pk;r.sq=r.sc*r.sc;for(const k in R)if(k!=='stat'&&k!=='hp'&&k!=='t')R[k]+=r[k];if(r.won){R.t+=r.t;R.hp+=r.hp}for(const k in r.stat)R.stat[k]=(R.stat[k]||0)+r.stat[k]}
  const o={win:Math.round(100*R.won/N),t:R.won?+(R.t/R.won).toFixed(0):null,hp:R.won?Math.round(R.hp/R.won):null,perf:+(R.perf/N).toFixed(1),rolls:+(R.rolls/N).toFixed(1),heav:+(R.heav/N).toFixed(1),sp:+(R.sp/N).toFixed(1),thr:+(R.thr/N).toFixed(1),stall:R.stall,full:R.lost?Math.round(100*R.full/R.lost):null,sc:Math.round(R.sc/N),se:Math.round(Math.sqrt(Math.max(0,R.sq/N-(R.sc/N)**2)/N))};const T=Object.values(R.stat).reduce((a,b)=>a+b,0);o.mix=Object.entries(R.stat).sort((a,b)=>b[1]-a[1]).slice(0,4).map(([k,v])=>k+' '+Math.round(100*v/T)).join(', ');return o};
// how many rounds in a row before the first loss
window.climb=(bn,lo,N,mx)=>{let s=0;for(let i=0;i<N;i++){let r=1;while(r<=mx&&fight(bn,lo,r).won)r++;s+=r-1}return +(s/N).toFixed(1)};
