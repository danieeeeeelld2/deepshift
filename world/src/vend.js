// the valley's last stretch as an empty stage for the story of the post: no house, nobody; css size 1500x520, dpr 2
const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch(),p=await (await br.newContext({viewport:{width:1500,height:520},deviceScaleFactor:3})).newPage();p.on('pageerror',e=>console.log('PAGE',e.message));
  await p.goto('file://'+require('path').resolve(__dirname,'../../v2/index.html')+'?test');await p.waitForFunction(()=>window.__t&&document.fonts.status==='loaded');await p.waitForTimeout(600);
  console.log(await p.evaluate(()=>{window.__hideP=1;window.__lockDpr=1;window.__camX=40;return __t.X(`(()=>{const B=TOWN.B;TOWN.len=80;B.forEach((b,i)=>b.x=-60-i*9);
    TD.lamps.length=0;TMEN.forEach(t=>t.x=-60);drawCartCoins=function(){};BIRDS.forEach((b,i)=>b[0]=-60);SAY=null;say=function(){};TOWN.lv3=null;ART.key='';try{for(const k in TL)TL[k].id+='m'}catch(e){}resize();P.x=80;SAY=null;return JSON.stringify({U,GY,SW,SH,OLW,len:TOWN.len,vw:VW,trees:TD.trees.slice(0,14)})})()`)}));
  await p.addStyleTag({content:'body>*:not(canvas){visibility:hidden!important}'});await p.waitForTimeout(2600);await p.evaluate(()=>__t.X('SAY=null;1'));await p.waitForTimeout(150);await p.screenshot({path:(process.env.OUT||'/tmp/world')+'/vend.png'});await br.close()})();
