// What the tug of war is good for in the mine: whoever has trained Endurance keeps his held blow although they strike him (aHolds, fGrit, GRUNG in v2/index.html). Steps the fight itself, no real time.
// node v2/tools/hold.js
const {chromium}=require('playwright'),path=require('path'),SRC='file://'+path.resolve(__dirname,'../index.html');
(async()=>{const br=await chromium.launch(),p=await(await br.newContext({viewport:{width:390,height:844}})).newPage(),er=[];let wrong=0;const say=(ok,...a)=>{if(!ok)wrong++;console.log(ok?'ok ':'BAD',...a)};p.on('pageerror',e=>er.push(e.message));
  await p.goto(SRC+'?test&go=mine');await p.waitForFunction(()=>window.__t);await p.waitForTimeout(700);
  const X=c=>p.evaluate(c=>__t.X(c),c);await X('window.requestAnimationFrame=()=>0;snd=()=>{};save=()=>{};1');
  // one fight: he stands with the tool over his head, and the blows of the list strike him one after the other
  await X(`window.__one=(lv,L,o)=>{o=o||{};if(FT)fightOff();CR=null;M.st.end={lv,xp:0};M.wpn=o.w||'pick';M.wpns={pick:1,hammer:1,dagger:1};M.tutF=1;M.pe=[];M.carry=[];M.bt=null;KGO=null;P.x=F.len*.5;P.roll=null;startFight({k:L[0][0],c:1,el:0,x:P.x+1.4});const p=FT.p,r=[];FT.foes.forEach(f=>{f.gr=0;f.go=-9;f.wait=1e9;f.want=1});
    FT.max=p.hp=p.max=1e6;__t.press('strike');for(let i=0;i<60;i++){FT.foes.forEach(f=>{f.st='walk';f.x=p.x+1.4;f.wait=1e9});__t.step(1)}if(!p.ch)return 'he does not hold';
    for(const [k,n] of L){const a=[...AEN[k].atk,...(AEN[k].bare||[]),...(AEN[k].erupt?[AEN[k].erupt]:[])].find(a=>a.k===n),h0=p.hp,x0=p.x,f=aMkFoe(k,p.x+1.4,-1,0,100,{el:o.el||0,st:'walk',em:1});p.inv=0;aHitP(f,a);r.push([p.ch?1:0,Math.round(h0-p.hp),Math.round((p.x+p.kb-x0)*100)/100]);for(let i=0;i<50;i++){FT.foes.forEach(f=>{f.st='walk';f.x=p.x+1.4;f.zone=f.atk=null});__t.step(1)}if(r[r.length-1][0]&&!p.ch)r[r.length-1][0]=2}
    const c=!!p.ch;__t.rel('strike');__t.step(2);return JSON.stringify({r,c,sw:!!(p.sw&&p.sw.W.heavy),red:Math.round((p.rd||0)*100)/100})};1`);
  const one=async(lv,L,o)=>{const s=await X(`__one(${lv},${JSON.stringify(L)},${JSON.stringify(o||{})})`);try{return JSON.parse(s)}catch(e){say(false,'level',lv,L.join(' '),s);return {r:[],c:0}}};
  for(const [L,lv,k,n] of [['a bite',4,'rat','bite'],["a mole's paw",9,'brute','swipe'],["both a mole's fists",19,'brute','pound'],['the King with both fists',20,'king','pound']]){const a=await one(lv-1,[[k,n]]),b=await one(lv,[[k,n]]);
    say(a.r[0]&&!a.r[0][0],L,'takes the held blow from him at level',lv-1);say(b.r[0]&&b.r[0][0]===1&&b.c&&b.sw,L,'does not any more at level',lv,'and the blow comes as he lets go');
    say(a.r[0]&&b.r[0]&&Math.abs(a.r[0][1]/b.r[0][1]-1)<.2,L,'hurts as much as before:',a.r[0]&&a.r[0][1],b.r[0]&&b.r[0][1]);say(b.r[0]&&Math.abs(b.r[0][2])<Math.abs(a.r[0][2])&&Math.abs(b.r[0][2])>.05,L,'his boots slide back a little:',b.r[0]&&b.r[0][2])}
  const two=[['rat','bite'],['rat','bite']];let a=await one(15,two);say(a.r[0][0]&&!a.r[1][0],'two bites in one hold: the second one is too much at level 15');a=await one(16,two);say(a.r[0][0]&&a.r[1][0]&&a.c&&a.sw,'and not at level 16');
  a=await one(4,[['rat','bite']],{el:1});say(!a.r[0][0],'an elite bites harder: not at level 4');a=await one(7,[['rat','bite']],{el:1});say(a.r[0][0],'at level 7 he can bear it');
  for(const w of ['hammer','dagger']){a=await one(9,[['brute','swipe']],{w});say(a.r[0][0]&&a.c&&a.sw,'the same with the',w)}
  // his breath is back with the next hold
  await one(4,[['rat','bite']]);const g=await X(`(()=>{const p=FT.p;for(let i=0;i<90;i++){FT.foes.forEach(f=>{f.st='walk';f.x=p.x+1.4;f.zone=f.atk=null});__t.step(1)}__t.press('strike');for(let i=0;i<40;i++){FT.foes.forEach(f=>{f.st='walk';f.x=p.x+1.4;f.zone=f.atk=null});__t.step(1)}const f=aMkFoe('rat',p.x+1.4,-1,0,100,{});p.inv=0;aHitP(f,AEN.rat.atk[0]);const r=!!p.ch;__t.rel('strike');return r})()`);say(g,'the next hold begins with a full breath');
  // he falls although he holds
  const f=await X(`(()=>{__one(30,[['rat','bite']]);const p=FT.p;p.sw=null;__t.press('strike');for(let i=0;i<30;i++)__t.step(1);p.hp=1;p.inv=0;aHitP(aMkFoe('rat',p.x+1.4,-1,0,100,{}),AEN.rat.atk[0]);return FT.end+' '+!!p.ch})()`);say(f==='lost false','without health he falls all the same:',f);
  // what the trainer says: each rung once
  const t=await X(`(()=>{if(FT)fightOff();const r=[];delete M.grT;for(const l of [2,4,5,9,12,16,20,30,36,40]){M.st.end={lv:l,xp:0};r.push(gritLine()?1:0)}return r.join('')})()`);say(t==='0101011010','the trainer tells each rung once:',t);
  const n=await X(`(()=>{M.grS=1;M.unl.end=1;M.unlN=[];M.teach=[];M.st.end={lv:0,xp:0};const a=roomLine('train');M.st.end={lv:6,xp:0};const b=roomLine('train');return [/rope/.test(a),/rope/.test(b)].join()})()`);say(n==='true,false','whoever has lost a blow is told of the rope, as long as it can help him:',n);
  say(!er.length,'nothing throws',er[0]||'');await br.close();console.log(wrong?wrong+' WRONG':'ALL GOOD');process.exit(wrong?1:0)})().catch(e=>{console.error(e);process.exit(1)});
