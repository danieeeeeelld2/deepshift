// floor 1 of the mine as one long picture, for the tunnel on the map
const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch(),p=await (await br.newContext({viewport:{width:2688,height:1010},deviceScaleFactor:1})).newPage();
  p.on('pageerror',e=>console.log('PAGE',e.message));
  await p.goto('file://'+require('path').resolve(__dirname,'../../v2/index.html')+'?test');await p.waitForFunction(()=>window.__t&&document.fonts.status==='loaded');await p.waitForTimeout(600);
  await p.evaluate(()=>{window.__hideP=1;window.__lockDpr=1;window.__calm=1;return __t.X(`tMine(1);1`)});
  await p.addStyleTag({content:'body>*:not(canvas){visibility:hidden!important}'});await p.waitForTimeout(900);
  console.log(await p.evaluate(()=>__t.X(`(()=>{const L=[8,14,0,5,20,0,3,0,0,0];F.veins.forEach((v,i)=>{M.fl[1][i][2]=L[i]||0});startRun(1);window.__calm=1;ART.key='';resize();floats.push=()=>0;drawPowerRing=()=>{};SECRETS.length;return F.veins.map(v=>v.x.toFixed(2)+':'+v.lv).join()})()`)));
  await p.evaluate(()=>{window.__camX=0});await p.waitForTimeout(1700);await p.evaluate(()=>__t.X('floats.length=0;P.x=60;1'));await p.waitForTimeout(250);await p.screenshot({path:(process.env.OUT||'/tmp/world')+'/gal.png'});
  await br.close()})();
