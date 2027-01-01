// the players for the boy: window.mkBot(kind) gives a function that is called before every step. react = how long he needs to see something; slip = how often he misses it
window.mkBot=kind=>{const K={perfect:{r:.18,s:0},wise:{r:.2,s:.1},good:{r:.24,s:.22},kid:{r:.3,s:.38},weak:{r:.38,s:.6},mash:{mash:1},stand:{none:1},roller:{r:.24,s:.2,nohit:1},heavy:{r:.24,s:.22,hv:1}}[kind],E=EVE.EN,V=EVE.EV;let held=null,t=0,seen=null,seenT=0,will=1,cd=0,chg=0,lastRoll=-9,tap=0;
  const go=d=>{if(held===d)return;if(held)EVE.up(held);held=d;if(d)EVE.dn(d)},A=()=>__t.X('A');
  return dt=>{t+=dt;const a=A(),p=a.p,b=E.bo;if(a.end){go(null);return}if(E.st!=='fight'){const hold=v=>{if(v&&!E.br)EVE.dn('strike');if(!v&&E.br)EVE.up('strike')};if(chg){EVE.up('strike');chg=0}
      if(E.st==='wind'){const h=!K.none&&(E.wg>.35+(K.r||.3)||E.gust>.05)&&!p.tum;hold(h);go(h?null:'R');return}
      if(E.st==='brink'||E.st==='heavy'||E.st==='past'){hold(0);go('R');return}if(E.st==='stand'){go(null);hold(1);return}
      if(E.st==='ask'&&E.ask&&E.u>2.6){EVE.dn('strike');EVE.up('strike')}go((E.st==='quiet'||E.st==='ask')&&Math.abs(p.x-59.6)>1.6?p.x<59.6?'R':'L':null);return}if(!b)return;/* while his pickaxe is stuck it is the pickaxe one goes to, and it lies across the place */const tr=b.stuck>0&&b.md==='tree',q=E.B.p,d=tr?Math.max(E.tip-.1,p.x+.01)-p.x:b.x-p.x,ad=Math.abs(d),to=d>0?'R':'L',aw=d>0?'L':'R';cd-=dt;
    if(K.none){go(null);return}if(K.mash){go(ad>.9?to:null);if((tap-=dt)<=0){tap=.17;EVE.dn('strike');EVE.up('strike')}return}
    // what comes at him
    let th=null;if(b.md==='tree'&&(b.k===1&&b.mt>(b.lf||1.15)-.16||b.k===2&&!(q.sw&&q.sw.t>.2)))th='tree'+b.nb;else if(b.md==='three'&&(q.ch&&b.mt>b.tell-.22||q.sw&&q.sw.t<.15))th='three'+b.c;else if(b.md==='one'&&b.mt>b.tell-.16&&q.ch)th='one';
    if(th!==seen){seen=th;seenT=t;will=Math.random()>=K.s}
    const reach=b.md==='tree'?b.x-E.tx+1.2:1.3*b.s+.2;
    if(th&&will&&t-seenT>(b.md==='tree'?K.r*.6:K.r*.5)&&ad<reach&&p.rc>=1&&!p.roll&&t-lastRoll>.3){if(chg){EVE.up('strike');chg=0}go(b.md==='tree'&&p.x<56?to:aw);EVE.dn('roll');EVE.up('roll');lastRoll=t;return}
    if(K.nohit){go(ad<2.5?aw:null);return}
    /* (a press is a quick blow at once, and only then does the held one begin to gather) */const full=()=>p.ch?p.ch.t>=.5+K.r*.3:t-chg>1.4;
    const R=tr?0:.3+.17*b.s;
    if(b.stuck>.3&&!K.mash){if(!chg&&p.sw)return;if(!chg&&b.stuck>.95){if(ad>R+.95){go(to)}else{go(null);if(p.face!==Math.sign(d)){go(to)}EVE.dn('strike');chg=t}}if(chg){if(ad>R+1)go(to);else go(null);if(full()){EVE.up('strike');chg=0;cd=.3}}else if(b.stuck<=.95&&ad>R+.8)go(to);return}
    if(chg&&full()){EVE.up('strike');chg=0;cd=.35;return}
    if(b.md==='tree'||E.gm==='big'){go(p.x>56.2?'L':p.x<54.6?'R':null);return}
    // small: in, a few blows, out again; and never back into a row of blows that isn't over
    if((b.md==='three'||b.md==='one')&&!chg&&will&&ad>.9){go(ad<1.3*b.s+.7?aw:null);return}
    if(ad>R+.75)go(to);else{go(null);if(cd<=0&&(b.md==='home'||b.md==='away'||Math.random()<.3)){if(K.hv){if(!chg){EVE.dn('strike');chg=t}}else{if((tap-=dt)<=0){tap=.2+K.r*.3;if(p.face!==Math.sign(d)){EVE.dn(to);EVE.up(to)}EVE.dn('strike');EVE.up('strike')}}}}}};
