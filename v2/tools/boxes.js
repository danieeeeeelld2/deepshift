// Every button of the game: is the area that takes the press the same as what the eye sees, is it big enough for a thumb, and do two of them ever lie over each other?
//   node v2/tools/boxes.js [P|L|S|D|all] [part of a state's name] [--pics folder] [--html file]
// The page is stopped, each button is taken away once and what disappears is what one sees of it; elementFromPoint says where it takes a press. In the rooms, where the things are painted, the tapping places (HOT) are checked
// against each other and against the buttons over them, and with --pics they are drawn into a picture, because only the eye can tell whether they fit the drawing.
// (A press may count up to 16 px beside a small thing, for the thumb's sake, as long as it takes nothing from its neighbour.)
// Every line that begins with BAD is something to put right; the last one is ALL GOOD or their number.
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');
const A=process.argv.slice(2),opt=n=>{const i=A.indexOf(n);if(i<0)return null;return A.splice(i,2)[1]},pics=opt('--pics'),file=opt('--html'),[view='all',part='']=A;
const html=file||path.join(__dirname,'..','index.html'),ACT=path.join(__dirname,'..','..','active','index.html');
const VIEWS={P:[390,844],L:[844,390],S:[375,667],D:[1440,810]};let bad=0;if(pics)fs.mkdirSync(pics,{recursive:true});
const say=(ok,...a)=>{if(!ok)bad++;console.log(ok?'ok ':'BAD',...a)};
const mine="M.deep=4;M.gd={5:1};for(let i=1;i<=9;i++)M.fseen[i]=1;R.cash=1e12;M.gems=1e4;",quiet="M.askNx=1e18;TSAY=null;SAY=null;townSay=()=>{};window.__calm=1;M.wd={};CR=null;M.tutF=1;M.pwTold=1;hintTick=()=>{};";
// [name, ?go=, what to run, ms to wait]
const STATES=[...['forge','vault','apoth','train','lift','museum','mole','altar'].map(k=>['valley '+k,'town',`P.x=TOWN.B.find(b=>b.k==='${k}').x;1`,500]),
  ['mine lift','mine',mine+"enterFloor(3,1);TRP=null;P.run=null;P.x=F.lift.x+.55;1",700],['mine lift, all floors','mine',"M.gd={5:1,10:1};M.deep=14;for(let i=1;i<=15;i++)M.fseen[i]=1;enterFloor(3,1);TRP=null;P.run=null;P.x=F.lift.x+.55;1",700],
  ['mine ladder, both ways','mine',mine+"enterFloor(3,1);TRP=null;P.run=null;P.x=F.gate.x+.85;1",900],['mine ladder, next floor for sale','mine',mine+"enterFloor(4,1);TRP=null;P.run=null;P.x=F.gate.x+.85;1",900],['mine elite beside him','mine',mine+"enterFloor(3,1);TRP=null;P.run=null;putCr(3,{k:'rat',c:1,el:1,af:'shield'},F.gate.x+5.3);P.x=F.gate.x+1.7;P.face=1;1",900],['mine King asleep','mine',"M.gd={};M.deep=5;for(let i=1;i<=9;i++)M.fseen[i]=1;enterFloor(5,1);TRP=null;P.run=null;P.x=F.gate.x+2.05;1",900],
  ['mine, its far end','mine',mine+"enterFloor(3,1);TRP=null;P.run=null;P.x=F.len-.5;1",700],['mine rig','mine',mine+"enterFloor(3,1);TRP=null;P.run=null;F.veins[1].lv=7;P.x=F.veins[1].x-1.2;1",700],['mine rig, no money','mine',mine+"enterFloor(3,1);TRP=null;P.run=null;F.veins[1].lv=170;R.cash=3;P.x=F.veins[1].x-1.2;1",700],['mine bare rock','mine',mine+"enterFloor(3,1);TRP=null;P.run=null;F.veins[2].lv=0;P.x=F.veins[2].x-1.2;1",700],
  ['room forge','forge',"for(const k in M.wpns)M.wpns[k]=1;1",900],['room vault','vault',"hallFill();1",900],['room potions','potions',"M.bt='skin';1",900],['room training','training',"M.unl={str:1,agi:1,app:1,end:1};1",900],['room training, shut','training',"M.unl={str:1};1",900],['room lift','lift',"M.gd={5:1,10:1};M.deep=9;1",1200],
  ['hall','museum',"hallFill();P.x=hallLay().ex[3].x-.9;1",900],['choosing screen','kit',"1",1300],['choosing screen, first things','kit&at=first',"1",1300],['practice','kit',"ktTry();1",1500],['settings','settings',"1",1100],...['strike','cartrun','oresort','brace'].map(k=>['game '+k,k,"1",900]),
  ...['rats','king'].map(k=>['fight '+k,'fight&vs='+k,"1",2400]),
  ['combat page, fight','A:duo',"1",1500],['combat page, choosing','A:bench',"1",1500]];
(async()=>{const br=await chromium.launch(),lab=await (await br.newContext()).newPage();
  // what is different in two pictures, as a mask of 1 px cells
  const diff=(a,b)=>lab.evaluate(async([a,b])=>{const im=async s=>{const i=new Image();i.src='data:image/png;base64,'+s;await i.decode();const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d');x.drawImage(i,0,0);return x.getImageData(0,0,i.width,i.height)};const p=await im(a),q=await im(b),m=[];
    for(let y=0;y<p.height;y++){let r='';for(let x=0;x<p.width;x++){const o=4*(y*p.width+x);r+=Math.abs(p.data[o]-q.data[o])+Math.abs(p.data[o+1]-q.data[o+1])+Math.abs(p.data[o+2]-q.data[o+2])>70?'1':'0'}m.push(r)}return m},[a,b]);
  for(const v of view==='all'?Object.keys(VIEWS):[view]){const [W,H]=VIEWS[v];
    for(const [name,go,js,ms] of STATES){if(part&&!name.includes(part))continue;const act=go.startsWith('A:'),ctx=await br.newContext({viewport:{width:W,height:H},hasTouch:true,isMobile:true,deviceScaleFactor:1}),p=await ctx.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));
      try{await p.goto('file://'+(act?ACT:html)+'?test&go='+go.replace('A:',''));await p.waitForFunction(()=>(window.__t||window.__a)&&document.fonts.status==='loaded');await p.waitForTimeout(450);
        if(!act){await p.evaluate(c=>__t.X(c),quiet+'1').catch(()=>0);await p.evaluate(c=>__t.X(c),js)}await p.waitForTimeout(ms);
        // a finger was there: the arrows show
        await p.evaluate(()=>{const t=document.getElementById('tst');if(t)t.style.display='none';/* the notches of the Tally Stick lie on the button and are no part of it */document.querySelectorAll('.tl').forEach(e=>e.style.display='none')});
        const R=await p.evaluate(()=>{/* in a fight the page itself says which button a press belongs to */const HIT=window.__a&&__a.hit?__a.hit:window.__t&&__t.X('!!(FT||KT.tr)')?__t.X('(x,y,id)=>{const c=aHitT(x,y),q=ACTL.find(q=>q[1]===c);return !!q&&q[0]===id}'):null;window.__freeze=1;window.__frz=1;window.__afrz=1;const s=document.createElement('style');s.textContent='*,*::before,*::after{animation-play-state:paused!important;transition:none!important;filter:none!important;box-shadow:none!important}';document.head.appendChild(s);
          const vis=e=>{for(let q=e;q&&q!==document.body;q=q.parentElement){const c=getComputedStyle(q);if(c.display==='none'||c.visibility==='hidden'||+c.opacity<.2)return false}const r=e.getBoundingClientRect();return r.width>3&&r.height>3&&getComputedStyle(e).pointerEvents!=='none'};
          const E=[...document.querySelectorAll('button,a[href],[role=slider],[data-a],.sl,input')].filter(vis).filter((e,i,a)=>!a.some(o=>o!==e&&o.contains(e)&&o.matches('button,[data-a]')));window.__E=E;
          // (the combat page gives a finger to the nearest of its round buttons by itself)
          const own=(e,pts)=>pts.map(([x,y])=>{const t=document.elementFromPoint(x,y);if(HIT&&!(t&&t.closest('#acard,#wbgo,#kttry,#abld,#snd,#set')))return HIT(x,y,e.id);return !!t&&(t===e||e.contains(t))});const out=[];
          for(const e of E){const r=e.getBoundingClientRect(),b=[Math.floor(r.left)-12,Math.floor(r.top)-12,Math.ceil(r.right)+12,Math.ceil(r.bottom)+12],pts=[];for(let y=b[1];y<b[3];y+=2)for(let x=b[0];x<b[2];x+=2)pts.push([x,y]);
            const real=own(e,pts),st=E.map(o=>o.style.pointerEvents);E.forEach(o=>{if(o!==e&&!o.contains(e))o.style.setProperty('pointer-events','none','important')});const alone=own(e,pts),both=[];
            E.slice(0,out.length).forEach(q=>{const a=q.getBoundingClientRect();if(a.right<b[0]||a.left>b[2]||a.bottom<b[1]||a.top>b[3]||HIT)return;const was=q.style.pointerEvents;E.forEach(o=>{if(o!==q&&!o.contains(q))o.style.setProperty('pointer-events','none','important')});q.style.pointerEvents='';const m=own(q,pts).filter((h,i)=>h&&alone[i]).length;q.style.pointerEvents=was;if(m>2)both.push([out[E.indexOf(q)].n,m*4])});E.forEach((o,i)=>o.style.pointerEvents=st[i]);
            out.push({n:(e.id||e.dataset.a||e.className||e.tagName)+(e.textContent.trim()?' "'+e.textContent.trim().replace(/\s+/g,' ').slice(0,22)+'"':''),b,cols:Math.ceil((b[2]-b[0])/2),real,both,pk:e.classList.contains('pk'),off:!!e.disabled,r:[r.left,r.top,r.right,r.bottom]})}
          // a tapping place: its box, and how much of it is really its own once its neighbours have theirs
          let hot=[];try{hot=__t.X(`room&&!mg?HOT.map(h=>{let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(let y=h.y+1;y<h.y+h.h;y+=3)for(let x=h.x+1;x<h.x+h.w;x+=3)if(x>0&&x<SW&&y>0&&y<SH&&hotAt(x,y)===h){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}return [h.x,h.y,h.w,h.h,x1-x0+3,y1-y0+3]}):[]`)}catch(_){}return {out,hot}});
        const probs=[];
        for(let i=0;i<R.out.length;i++){const o=R.out[i],clip={x:Math.max(0,o.b[0]),y:Math.max(0,o.b[1])};clip.width=Math.min(W,o.b[2])-clip.x;clip.height=Math.min(H,o.b[3])-clip.y;if(clip.width<4||clip.height<4){probs.push(o.n+' lies outside the picture');continue}
          if(o.r[0]<-1||o.r[1]<-1||o.r[2]>W+1||o.r[3]>H+1)probs.push(o.n+' sticks out of the picture');
          const a=(await p.screenshot({clip})).toString('base64');await p.evaluate(i=>{const e=__E[i];e.style.setProperty('visibility','hidden','important');e.querySelectorAll('*').forEach(q=>{q.dataset.v0=q.style.visibility;q.style.setProperty('visibility','hidden','important')})},i);const b=(await p.screenshot({clip})).toString('base64');
          await p.evaluate(i=>{const e=__E[i];e.style.visibility='';e.querySelectorAll('*').forEach(q=>{q.style.visibility=q.dataset.v0||''})},i);
          const m=await diff(a,b),rows=o.real.length/o.cols;let dead=0,ghost=0,seen=0,hit=0,x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;const at=(x,y)=>{const q=m[y-clip.y];return !!q&&q[x-clip.x]==='1'},real=(cx,cy)=>cx>=0&&cy>=0&&cx<o.cols&&cy<rows&&o.real[cy*o.cols+cx];
          // how deep the seen part goes where a press is lost, and how far a press counts beside what is seen
          const ring=(cx,cy,f)=>{for(let d=1;d<9;d++){for(let q=-d;q<=d;q++)if(f(cx+q,cy-d)||f(cx+q,cy+d)||f(cx-d,cy+q)||f(cx+d,cy+q))return d*2}return 18},seenC=(cx,cy)=>{const x=o.b[0]+cx*2,y=o.b[1]+cy*2;return at(x,y)||at(x+1,y+1)||inside(cx,cy)};
          // what is closed in by the seen part belongs to it, even where its colour is close to that of the ground behind it
          const out=new Uint8Array(o.real.length),raw=(cx,cy)=>{const x=o.b[0]+cx*2,y=o.b[1]+cy*2;return at(x,y)||at(x+1,y)||at(x,y+1)||at(x+1,y+1)},st=[];for(let cy=0;cy<rows;cy++)for(let cx=0;cx<o.cols;cx++)if(!cx||!cy||cx===o.cols-1||cy===rows-1)st.push([cx,cy]);while(st.length){const [cx,cy]=st.pop(),i=cy*o.cols+cx;if(cx<0||cy<0||cx>=o.cols||cy>=rows||out[i]||raw(cx,cy))continue;out[i]=1;st.push([cx+1,cy],[cx-1,cy],[cx,cy+1],[cx,cy-1])}
          function inside(cx,cy){return cx>=0&&cy>=0&&cx<o.cols&&cy<rows&&!out[cy*o.cols+cx]}
          for(let cy=0;cy<rows;cy++)for(let cx=0;cx<o.cols;cx++){const s=seenC(cx,cy),h=real(cx,cy);if(h){hit++;x0=Math.min(x0,cx);x1=Math.max(x1,cx);y0=Math.min(y0,cy);y1=Math.max(y1,cy)}if(s)seen++;if(s&&!h)dead=Math.max(dead,ring(cx,cy,real));if(h&&!s)ghost=Math.max(ghost,ring(cx,cy,seenC))}
          o.w=(x1-x0+1)*2;o.h=(y1-y0+1)*2;if(!hit){if(seen)probs.push(o.n+' takes no press at all');continue}
          if(dead>6)probs.push(`${o.n} is seen ${dead} px beyond where it takes a press`);if(ghost>16&&!o.off&&!o.pk)probs.push(`${o.n} takes a press ${ghost>=18?'far':ghost+' px'} beside what is seen`);if(Math.min(o.w,o.h)<38)probs.push(`${o.n} is small for a thumb: ${o.w}x${o.h}`);
          o.both.forEach(([n,q])=>probs.push(`${o.n} and ${n} lie over each other (${q} px²)`))}
        const ov=(a,b)=>Math.max(0,Math.min(a[0]+a[2],b[0]+b[2])-Math.max(a[0],b[0]))*Math.max(0,Math.min(a[1]+a[3],b[1]+b[3])-Math.max(a[1],b[1]));
        // the whole room lies under its places: a press beside them only puts away what was picked
        const bg=h=>h[2]*h[3]>W*H*.6;
        R.hot.forEach((h,i)=>{if(bg(h)||h[0]+h[2]<4||h[0]>W-4||h[1]>H-4)return;if(Math.min(h[4],h[5])<34)probs.push(`tapping place ${i} is small: ${h[4].toFixed(0)}x${h[5].toFixed(0)} at ${h[0].toFixed(0)},${h[1].toFixed(0)}`);
          for(let j=0;j<i;j++){const q=bg(R.hot[j])?0:ov(h,R.hot[j]),m=Math.min(h[2]*h[3],R.hot[j][2]*R.hot[j][3]);if(q>.3*m&&q<.9*m)probs.push(`tapping places ${i} and ${j} lie over each other (${(100*q/m).toFixed(0)}% of the smaller) at ${h[0].toFixed(0)},${h[1].toFixed(0)}`)}
          for(const o of R.out){const q=ov(h,[o.r[0],o.r[1],o.r[2]-o.r[0],o.r[3]-o.r[1]]);if(q>40)probs.push(`tapping place ${i} lies under ${o.n} (${q.toFixed(0)} px²)`)}});
        if(pics){await p.evaluate(({out,hot})=>{const add=(l,t,w,h,c,r,n)=>{const d=document.createElement('div');d.style.cssText=`position:fixed;left:${l}px;top:${t}px;width:${w}px;height:${h}px;box-sizing:border-box;border:2px solid ${c};border-radius:${r};z-index:99;pointer-events:none;font:700 11px sans-serif;color:${c}`;if(n!==undefined)d.textContent=n;document.body.appendChild(d)};hot.forEach((h,i)=>add(h[0],h[1],h[2],h[3],'#0af','0',i));out.forEach((o,i)=>{const e=__E[i];add(o.r[0],o.r[1],o.r[2]-o.r[0],o.r[3]-o.r[1],'#f0f',getComputedStyle(e).borderRadius)})},R);await p.screenshot({path:path.join(pics,v+'_'+name.replace(/[^a-z0-9]+/gi,'_')+'.png')})}
        if(errs.length)probs.push('page error: '+errs[0]);
        if(!probs.length)say(1,v,name+':',`${R.out.length} buttons${R.hot.length?', '+R.hot.length+' tapping places':''}`);else probs.forEach(q=>say(0,v,name+':',q))}
      catch(e){say(0,v,name+': the test broke:',e.message.slice(0,260))}await ctx.close()}}
  await br.close();console.log(bad?bad+' BAD':'ALL GOOD');process.exit(bad?1:0)})();
