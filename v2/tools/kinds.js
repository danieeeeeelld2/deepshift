// Every kind of creature: at home, coming for him, in a fight, beaten. Does each picture of it hold together, and does nothing throw?   node v2/tools/kinds.js [letters] [html]
// (on 31 December a pair of brackets was missing in drawFoe for half a day: the Tub Mole came out as an endless plank and the whole picture stood still. No other test ever met one.)
// Each creature is painted once more on a small canvas of its own, just as the game asks for it: there has to be something, and nothing of it may lie further off than a creature is large. Ends with ALL GOOD or the number of things that are wrong.
const {chromium}=require('playwright');const path=require('path');const [which='rbptcsek',html]=process.argv.slice(2),SRC=path.resolve(html||path.join(__dirname,'..','index.html'));
const KIND={r:['rat',4],b:['brute',4],p:['pack',4],t:['tub',4],c:['cheese',5],s:['shiver',6],e:['brute',4,1],k:['king',5]};let bad=0;const say=(ok,...a)=>{if(!ok)bad++;console.log(ok?'ok ':'BAD',...a)};
const HOOK=`(()=>{const c=document.createElement('canvas');c.width=520;c.height=360;const x=c.getContext('2d',{willReadFrequently:true}),d0=drawFoe,Q=window.kq={n:0,seen:{},bad:{}};let k=0,busy=0;
  drawFoe=(f,X,face,o)=>{d0(f,X,face,o);if(busy||k++%4||f.dum)return;busy=1;const s=[g,U,GY,camX,SW,dpr],an=JSON.stringify([f._fc,f._ft]);try{x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,520,360);g=x;U=60;GY=270;SW=520;camX=X-260/60;x.save();d0(f,X,face,o);x.restore()}finally{[g,U,GY,camX,SW]=s;busy=0}
    const D=x.getImageData(0,0,520,360).data;let a=999,b=-1,t=999,u=-1,n=0;for(let i=3;i<D.length;i+=4)if(D[i]>60){const p=i>>2,X=p%520,Y=p/520|0;n++;if(X<a)a=X;if(X>b)b=X;if(Y<t)t=Y;if(Y>u)u=Y}
    const st=(FT?'fight ':'home ')+(o.dead?'dead':f.st||'walk');Q.n++;Q.seen[st]=(Q.seen[st]||0)+1;const w=(b-a)/60;if((n<500&&!(o.dead>.3)&&!o.dig&&!(o.call)&&f.st!=='dig')||w>${'${LIM}'}||a<=1||b>=518)Q.bad[st]=[n,+w.toFixed(1)]}})();1`;
(async()=>{const br=await chromium.launch();await Promise.all([...which].map(async L=>{const [k,D,el=0]=KIND[L],c=await br.newContext({viewport:{width:390,height:844},deviceScaleFactor:1}),p=await c.newPage(),er=[];p.on('pageerror',e=>er.push(e.message.slice(0,120)));
  await p.goto('file://'+SRC+'?test&go=mine');await p.waitForFunction(()=>window.__t&&document.fonts.status==='loaded');const X=s=>p.evaluate(s=>__t.X(s),s),W=ms=>p.waitForTimeout(ms);
  await X(HOOK.replace('${LIM}',k==='king'?7:5.2));
  if(k==='king'){await X(`mkR();enterFloor(5,1);TRP=null;P.run=null;P.x=F.len*.4;P.calm=0;M.st.str.lv=40;M.st.end.lv=60;window.fw={k:'king',c:1,el:0,x:P.x+3};startFight(fw,0);1`)}
  else{await X(`mkR();M.deep=9;M.wd={};enterFloor(${D},1);TRP=null;P.run=null;P.x=F.len*.4;P.face=1;M.st.str.lv=40;M.st.end.lv=60;P.calm=performance.now()+1e9;putCr(${D},{k:'${k}',c:1,el:${el},tut:0,af:null},P.x+3.1);1`);await W(4500);
    // now he may be seen
    await X('P.calm=0;1');const t=Date.now();while(Date.now()-t<9000&&!await X('!!FT'))await W(100);if(!await X('!!FT'))await X('{const w=CR&&CR.w;w&&startFight(w,0)}1')}
  say(await X('!!FT'),L,k,'is there and fights');
  for(let i=0;i<16;i++){await p.keyboard.down('KeyJ');await W(i%4===3?900:90);await p.keyboard.up('KeyJ');await W(330)}
  await X('FT&&FT.foes.forEach(f=>{f.hp=1});1');for(let i=0;i<14&&await X('!!FT&&FT.foes.some(f=>!f.dead)');i++){await X('{const f=FT.foes.find(f=>!f.dead);if(f&&Math.abs(f.x-FT.p.x)>1.5)FT.p.x=clamp(f.x-1.2,FT.lo+.5,FT.hi-.5)}1');await p.keyboard.press('KeyJ');await W(420)}
  await W(1200);const q=await X('kq');say(!er.length,L,k,'nothing throws',er[0]||'');say(q.n>40&&!Object.keys(q.bad).length,L,k,'every picture of it holds together',q.n,'looked at',JSON.stringify(q.bad),Object.keys(q.seen).join(', '));await c.close()}));
  await br.close();console.log(bad?bad+' WRONG':'ALL GOOD')})();
