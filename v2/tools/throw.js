// What the trainer's log is good for in the mine: a held blow that lands in the last moment before a creature's own blow throws it on its back (aTopple, fPush, HEFT, PRUNG in v2/index.html). Steps the fight itself, no real time.
// node v2/tools/throw.js
const {chromium}=require('playwright'),path=require('path'),SRC='file://'+path.resolve(__dirname,'../index.html');
(async()=>{const br=await chromium.launch(),p=await(await br.newContext({viewport:{width:390,height:844}})).newPage(),er=[];let wrong=0;const say=(ok,...a)=>{if(!ok)wrong++;console.log(ok?'ok ':'BAD',...a)};p.on('pageerror',e=>er.push(e.message));
  await p.goto(SRC+'?test&go=mine');await p.waitForFunction(()=>window.__t);await p.waitForTimeout(700);
  const X=c=>p.evaluate(c=>__t.X(c),c);await X('window.requestAnimationFrame=()=>0;snd=()=>{};save=()=>{};1');
  // one fight: he waits with the tool drawn, creature k begins its blow n, and he lets go so that his own lands l seconds before it. d: the one behind it
  await X(`window.__thr=(lv,k,n,l,o)=>{o=o||{};if(FT)fightOff();CR=null;M.mgBest.str=lv;M.st.str.lv=0;M.wpn=o.w||'pick';M.wpns={pick:1,hammer:1,dagger:1};M.tutF=1;M.pe=[];M.carry=[];M.bt=null;KGO=null;AHM=null;P.x=F.len*.5;P.roll=null;startFight({k,c:1,el:o.el||0,x:P.x+1.4});const p=FT.p,f=FT.foes[0],W=AW[M.wpn].hv;FT.rel=[];FT.lump=null;
    f.gr=0;f.go=-9;f.want=1;f.hp=f.max=o.hp||1e6;p.hp=p.max=FT.max=1e6;p.x=F.len*.5;const calm=()=>FT.foes.forEach(q=>{if(q.st!=='wind'&&q.st!=='act')q.st='walk';q.wait=1e9;q.want=1});__t.press('strike');for(let i=0;i<60;i++){calm();f.x=p.x+1.4;f.face=-1;__t.step(1)}if(!p.ch)return 'he does not hold';
    const a=[...AEN[k].atk,...(AEN[k].bare||[])].find(a=>a.k===n);if(!a)return 'no such blow';if(o.d){const q=aMkFoe(o.d,f.x+(o.g||1.1),-1,0,1,{st:'walk'});q.hp=q.max=1e6;FT.foes.push(q)}
    f.stun=f.open=0;f.x=p.x+1.4;aWind(f,a);const lead=l+W.wu+W.act*AQ.hitAt;let r=0,h=f.hp,hit=0,left=0,x0=f.x,mv=0,thr=0,dn=0,th=0,two=0,hi=0,bit=0;for(let i=0;i<220&&FT;i++){if(!r&&f.windT-f.t<=lead){__t.rel('strike');r=1}const L=f.windT-f.t,s=f.st;calm();__t.step(1);if(!hit&&f.hp>h-60)h=f.hp;if(!hit&&f.hp<h){hi=i;hit=Math.round(h-f.hp);left=s==='wind'?Math.round(L*100)/100:-1;if(!FT)break;thr=FT.thr|0;th=f.totT&&!thr?1:0}if(p.hp<1e6&&!(hit&&i>hi+40))bit=1;if(hit){mv=Math.max(mv,Math.abs(f.x-x0));if(f.open>0||f.st==='down')dn++;const q=FT&&FT.foes[1];if(q&&i<hi+60&&(q.open>0||q.fly||q.down))two=1}}
    return JSON.stringify({hit,left,thr,tot:th,mv:Math.round(mv*100)/100,dn:Math.round(dn/60*100)/100,two,bit})};1`);
  const one=async(lv,k,n,l,o)=>{const s=await X(`__thr(${lv},'${k}','${n}',${l},${JSON.stringify(o||{})})`);try{return JSON.parse(s)}catch(e){say(false,'level',lv,k,n,s);return {}}};
  if(process.argv[2]){const [lv,k,n,l,o]=JSON.parse(process.argv[2]);console.log(await one(lv,k,n,l,o));await br.close();return}
  // every creature, in the last moment and much too early
  for(const [k,n] of [['rat','bite'],['rat','pounce'],['pack','bite'],['pack','leap'],['shiver','shove'],['brute','swipe'],['brute','double'],['brute','pound'],['tub','drop'],['king','swipe'],['king','double'],['king','pound']]){
    const l=await one(30,k,n,.12),e=await one(30,k,n,.5);say(l.thr===1&&l.dn>=1.2&&!l.bit&&l.mv>=(k==='king'?.1:k==='brute'?.35:.5),k,n,'late: on its back',l.dn,'s,',l.mv,'further away');say(!e.thr&&!e.tot&&e.hit<l.hit*.75,k,n,'early: only hurt',e.hit,'instead of',l.hit)}
  // those that carry something between him and them keep their own answer
  for(const [k,n] of [['cheese','bite'],['shiver','sneeze'],['tub','ram'],['tub','swipe']]){const l=await one(30,k,n,.12);say(!l.thr&&!l.tot&&l.dn>=1.2,k,n,'its own way down',l.dn)}
  // how heavy they are: the rings on the heaviest log he has thrown, creature, what comes of it
  for(const [lv,k,n,w,o] of [[0,'rat','bite',1],[0,'pack','bite',0],[1,'pack','bite',1],[0,'brute','swipe',0],[4,'brute','swipe',0],[5,'brute','swipe',1],[4,'brute','swipe',0,{el:1}],[5,'brute','swipe',1,{el:1}],[5,'brute','pound',1,{w:'hammer'}],[0,'brute','pound',0,{w:'hammer'}],[5,'brute','swipe',1,{w:'dagger'}],[10,'king','pound',1]]){
    const r=await one(lv,k,n,.12,o);say(r.thr===w&&r.tot===1-w&&!r.bit,'rings',lv,o&&o.el?'big one that guards:':'',k,o&&o.w||'pick',w?'goes over':'totters, too heavy',JSON.stringify(r))}
  {const r=await one(9,'king','pound',.12);say(!r.thr&&!r.tot,'nine rings: the King does not even totter')}
  {const r=await one(4,'rat','bite',.12,{d:'rat'});say(r.thr===1&&r.two===1,'the one behind it is bowled over')}
  {const r=await one(4,'rat','bite',.12,{d:'rat',g:.7});say(r.thr===1&&r.two===1,'also when it stands right behind it')}
  {const r=await one(1,'rat','bite',.12,{d:'rat',g:.7});say(r.thr===1&&!r.two,'before the third ring it only flops over')}
  {const r=await one(0,'rat','bite',.12,{d:'brute'});say(r.thr===1&&!r.two,'a mole behind it stays on its feet')}
  {const r=await one(9,'brute','pound',.12,{d:'rat',g:1.2});say(r.thr===1&&r.two===1,'a mole that goes over comes down on the rat behind it')}
  {const r=await one(4,'rat','bite',.12,{hp:300,d:'brute'});say(r.hit>=300&&r.mv>.4,'one that dies of it slides away all the same',r.mv)}
  // the trainer's words, each rung once, and the miner's after the fight
  const ln=[];for(const lv of [0,2,3,4,5,7,8,9,10,12]){const l=await X(`M.mgBest.str=${lv};M.st.str.lv=0;M.puT=${lv?'M.puT':0};pushLine()`);ln.push(l?1:0)}say(ln.join('')==='0010100010',"the trainer's rungs, each once",ln.join(''));
  if(er.length)say(false,er[0]);{const l=await X("M.mgBest.str=2;M.st.str.lv=20;M.puT=1;[fPush(),pushLine()]");say(l[0]===5&&/throw a mole/.test(l[1]),'whoever has trained for long is strong enough as well',JSON.stringify(l))}
  console.log(wrong?wrong+' WRONG':'ALL GOOD');await br.close()})();
