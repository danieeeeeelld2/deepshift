// Fight simulator for v2 (N1 tuning). A bot plays fights in the real game code, synchronously at 60 steps per second of fight time,
// so hundreds of fights take a minute or two. It decides like a player: guard the telegraphed blows (how often, and how many
// of them perfectly, depends on the bot), strike on the ring, spend breath on heavies when they pay off (the Pickaxe's chain,
// the Warhammer's full Stagger bar, the Daggers' stacks, a brace, a squeak, an open creature), cast skills when they help.
//   node v2/tools/fightsim.js [filter]        (needs Playwright's Chromium; filter keeps encounters whose name contains it)
// Bots: masher (never guards), casual (guards 55%, a quarter of them perfect), good (85%, half perfect), pro (95%, 3/4 perfect).
// Stats: new 0/0/0/0, early Str 3 Agi 2 App 1 End 2, mid 6/4/2/5, late 10/6/4/8 (Str/Agi/App/End).
const {chromium}=require('playwright');const path=require('path');
const SRC=path.resolve(__dirname,'..','index.html');
const LO=Object.assign({},{
  Z:{n:'bare Pickaxe',wpn:'pick',hone:0,inf:{},skE:[null,null],belt:[]},
  Z0:{n:'bare Pickaxe, empty pockets',wpn:'pick',hone:0,inf:{},skE:[null,null],belt:[],pk:[]},
  Zt3:{n:'bare Pickaxe, 3 Tonics',wpn:'pick',hone:0,inf:{},skE:[null,null],belt:[],pk:['tonic','tonic','tonic']},
  WPt3:{n:'pick 3h slam, 3 Tonics',wpn:'pick',hone:3,inf:{},skE:['slam',null],belt:[],pk:['tonic','tonic','tonic']},
  WPbst:{n:'pick 3h slam, Berserker+Stoneskin+Tonic',wpn:'pick',hone:3,inf:{},skE:['slam',null],belt:[],pk:['bers','skin','tonic']},
  WHt3:{n:'hammer 3h slam, 3 Tonics',wpn:'hammer',hone:3,inf:{},skE:['slam',null],belt:[],pk:['tonic','tonic','tonic']},
  WHbst:{n:'hammer 3h slam, Berserker+Stoneskin+Tonic',wpn:'hammer',hone:3,inf:{},skE:['slam',null],belt:[],pk:['bers','skin','tonic']},
  WDt3:{n:'daggers venom 3h slam, 3 Tonics',wpn:'dagger',hone:3,inf:{dagger:'venom'},skE:['slam',null],belt:[],pk:['tonic','tonic','tonic']},
  WDbst:{n:'daggers venom 3h slam, Berserker+Stoneskin+Tonic',wpn:'dagger',hone:3,inf:{dagger:'venom'},skE:['slam',null],belt:[],pk:['bers','skin','tonic']},
  WPsp:{n:'pick 3h slam, Tonic, Fireball+Stone Wall',wpn:'pick',hone:3,inf:{},skE:['slam',null],belt:[],pk:['tonic'],sp:['fire','wall']},
  WPall:{n:'pick 3h slam, Bers+Skin+Tonic, Fireball+Wall',wpn:'pick',hone:3,inf:{},skE:['slam',null],belt:[],pk:['bers','skin','tonic'],sp:['fire','wall']},
  WHsp:{n:'hammer 3h slam, Tonic, Fireball+Stone Wall',wpn:'hammer',hone:3,inf:{},skE:['slam',null],belt:[],pk:['tonic'],sp:['fire','wall']},
  WDsp:{n:'daggers venom 3h slam, Tonic, Venom Cloud+Fireball',wpn:'dagger',hone:3,inf:{dagger:'venom'},skE:['slam',null],belt:[],pk:['tonic'],sp:['cloud','fire']},
  Dsp:{n:'Daggers+Venom h2+Slam, Tonic, Venom Cloud+Fireball',wpn:'dagger',hone:2,inf:{dagger:'venom'},skE:['slam',null],belt:[],pk:['tonic'],sp:['cloud','fire']},
  Psp:{n:'Pickaxe h2+Slam, Tonic, Fireball',wpn:'pick',hone:2,inf:{},skE:['slam',null],belt:[],pk:['tonic'],sp:['fire']},
  WPfb:{n:'pick 3h slam, Tonic, Fireball+Lightning',wpn:'pick',hone:3,inf:{},skE:['slam',null],belt:[],pk:['tonic'],sp:['fire','bolt']},
  Pfb:{n:'Pickaxe h2+Slam, Tonic, Fireball+Lightning',wpn:'pick',hone:2,inf:{},skE:['slam',null],belt:[],pk:['tonic'],sp:['fire','bolt']},
  K1x:{n:'King: Pick 4 hones, Slam+Shield, Toad Fork Tooth, Bers+Skin+Tonic, Fireball+Wall',wpn:'pick',hone:4,inf:{},skE:['slam','shield'],belt:[['toad','r'],['fork','r'],['tooth','r']],pk:['bers','skin','tonic'],sp:['fire','wall']},
  P:{n:'Pickaxe+Slam',wpn:'pick',hone:2,inf:{},skE:['slam',null],belt:[]},
  H:{n:'Hammer+Slam',wpn:'hammer',hone:2,inf:{},skE:['slam',null],belt:[]},
  D:{n:'Daggers+Venom+Slam',wpn:'dagger',hone:2,inf:{dagger:'venom'},skE:['slam',null],belt:[]},
  Dn:{n:'Daggers(Cuts)+Slam',wpn:'dagger',hone:2,inf:{},skE:['slam',null],belt:[]},
  P1:{n:'Pickaxe h1+Slam',wpn:'pick',hone:1,inf:{},skE:['slam',null],belt:[]},
  H1:{n:'Hammer h1+Slam',wpn:'hammer',hone:1,inf:{},skE:['slam',null],belt:[]},
  D1:{n:'Daggers h1+Slam',wpn:'dagger',hone:1,inf:{},skE:['slam',null],belt:[]},
  P0:{n:'Pickaxe h2',wpn:'pick',hone:2,inf:{},skE:[null,null],belt:[]},
  H0:{n:'Hammer h2',wpn:'hammer',hone:2,inf:{},skE:[null,null],belt:[]},
  D0:{n:'Daggers+Venom h2',wpn:'dagger',hone:2,inf:{dagger:'venom'},skE:[null,null],belt:[]},
  A:{n:'Pick+Slam+Toad',wpn:'pick',hone:2,inf:{},skE:['slam',null],belt:[['toad','r']]},
  B:{n:'Hammer+Shield+Fork',wpn:'hammer',hone:2,inf:{},skE:['shield',null],belt:[['fork','r']]},
  C:{n:'Daggers+Venom+Smoke+Toad',wpn:'dagger',hone:2,inf:{dagger:'venom'},skE:['smoke',null],belt:[['toad','r']]},
  K1:{n:'King: Pick 4 hones, Slam+Shield, Toad Fork Tooth',wpn:'pick',hone:4,inf:{},skE:['slam','shield'],belt:[['toad','r'],['fork','r'],['tooth','r']]},
  K2:{n:'King: Hammer 4 hones, Slam+Shield, Fork Bell Trumpet',wpn:'hammer',hone:4,inf:{},skE:['shield','slam'],belt:[['fork','r'],['bell','r'],['trumpet','r']]},
  K3:{n:'King: Daggers Venom 4 hones, Smoke+Slam, Toad Tally Puff',wpn:'dagger',hone:4,inf:{dagger:'venom'},skE:['smoke','slam'],belt:[['toad','r'],['tally','r'],['puff','r']]},
  K0:{n:'King: Pick 3 hones, Slam, no relics',wpn:'pick',hone:3,inf:{},skE:['slam',null],belt:[]}},{"WP": {"n": "pick 3h slam", "wpn": "pick", "hone": 3, "inf": {}, "skE": ["slam", null], "belt": []}, "WH": {"n": "hammer 3h slam", "wpn": "hammer", "hone": 3, "inf": {}, "skE": ["slam", null], "belt": []}, "WDc": {"n": "dagger cuts 3h slam", "wpn": "dagger", "hone": 3, "inf": {}, "skE": ["slam", null], "belt": []}, "WDv": {"n": "dagger venom 3h slam", "wpn": "dagger", "hone": 3, "inf": {"dagger": "venom"}, "skE": ["slam", null], "belt": []}});
const ST={new:{str:0,agi:0,app:0,end:0},early:{str:3,agi:2,app:1,end:2},mid:{str:6,agi:4,app:2,end:5},late:{str:10,agi:6,app:4,end:8},king:{str:12,agi:8,app:5,end:10}};
const BOTS={masher:{gp:0,pp:0,acc:.3,keep:0,chain:3,cash:8},casual:{gp:.55,pp:.25,acc:.4,keep:1,chain:4,cash:16},good:{gp:.85,pp:.5,acc:.65,keep:1,chain:6,cash:22},pro:{gp:.95,pp:.75,acc:.85,keep:1,chain:7,cash:26}};
const BOT=`window.__simBot=function(){const ft=FT;if(!ft||ft.end)return;const B=window.__B,W=wpn(),r=ft.ring,f=r&&r.f;B.n=(B.n||0);
  if(r&&!r.seen){r.seen=1;const a=f.atk,dm=f.dmg*(a.hit||0)*(a.n||1);const must=a.heavy||dm>ft.hp*.2;r.ok=Math.random()<B.gp&&(must||ft.sta>=2.5||ft.skin>0||Math.random()<.5);if(ft.skin>0&&Math.random()<.95)r.ok=B.gp>0;r.pf=Math.random()<B.pp;r.early=pParry()*1.6+.08+Math.random()*.18}
  // behind the Rock Shield a blow may land while there is health to spare; after a Slam there is time to use up the breath
  const soak=ft.shT>0&&ft.hp>ft.max*.35&&!(r&&r.pf),keep=B.open>ft.t?0:B.keep,gnow=!soak&&r&&r.ok&&ft.gd===null&&ft.gcd<=0&&ft.sta>=1&&(r.T-r.t)<(r.pf?pParry()*.6:r.early);
  if(B.hold!=null){if(!ft.ptr||ft.ptr.used){B.hold=null;if(ft.ptr)fUp(0,0,true)}else if(gnow&&ft.ch<1){fUp(0,0,false);B.hold=null}else if(ft.ch>=1){fUp(0,0,true);B.hold=null;B.hv++;return}else return}
  if(gnow){fGuard();return}
  for(let i=0;i<2;i++){const k=M.skE[i];if(!k||ft.cd[i]>0)continue;const st=SKILL[k].st||0;if(ft.sta<st+keep)continue;
    if(k==='shield'&&(!(r&&r.T-r.t<.5)||r.pf&&r.ok))continue;if(k==='smoke'&&!(r&&r.T-r.t<.3&&f.atk.heavy))continue;
    // the Slam cuts off a call, a brace, or a blow he would not guard (a heavy one, or one of a pack's)
    if(k==='slam'){const c=ft.tok&&(ft.tok.st==='call'||ft.tok.st==='brace'),cut=r&&!f.und&&r.T-r.t<.45&&(B.pp<.4&&f.atk.heavy||!r.ok)&&(f.atk.heavy||liveFoes().length>1);if(!c&&!cut)continue;B.open=ft.t+1.6}
    castSkill(i);B.sk++;return}
  // pockets: a Tonic when low; the Berserker while healthy; Stoneskin when a blow is coming and there is breath to guard it
  if(ft.pk0&&ft.potCd<=0&&ft.sta>=1){const i=M.pk.findIndex((p,n)=>pkLeft(n)&&(p.k==='tonic'?ft.hp<ft.max*.35:p.k==='bers'?ft.t>1&&ft.hp>ft.max*.5&&!ft.bers&&!ft.skin:p.k==='skin'?!ft.skin&&r&&B.gp>0&&ft.sta>=2:false));if(i>=0){drinkPk(i);B.pot=(B.pot||0)+1;return}}
  // spells: the Wall just before a heavy blow, or when he is out of breath; Lightning and the Cloud on a group (or the King); Fireball whenever it is up, unless saving for Lightning
  if(ft.spl){const lf2=liveFoes().filter(o=>!o.und),hasB=M.spE.includes('bolt');for(let j=0;j<2;j++){const k=M.spE[j];if(!k||ft.mana<SPELL[k].mana)continue;
    if(k==='wall'&&!(r&&!ft.wall&&(f.atk.heavy&&r.T-r.t<.9||ft.sta<1.5)))continue;if(k==='bolt'&&lf2.length<2)continue;if(k==='fire'&&hasB&&lf2.length>=2&&ft.mana<75)continue;if(k==='cloud'&&(M.inf[ft.wpn]==='venom'?Math.max(...lf2.map(o=>o.ven||0))<8:lf2.length<2))continue;if(castSpell(j)){B.spl=(B.spl||0)+1;return}}}
  const lf=liveFoes().filter(o=>!o.und);if(!lf.length)return;const caller=lf.find(o=>o.st==='call');const tg=caller||lf.reduce((a,b)=>a.hp<b.hp?a:b);ft.tgt=tg;
  if(!ready(ft.t)||ft.hitF||ft.gd!==null)return;
  let hv=false;if(ft.sta>=2+keep&&B.gp>0||ft.sta>=2&&B.gp===0){if(tg.st==='brace'||caller)hv=true;else if(tg.stun>W.charge+.35)hv=true;else if(W.stag&&(tg.stg||0)>=.95)hv=true;
    else if(W.stk){const sv=(tg.ven||0)+(tg.cut||0),val=(tg.cut||0)*pDmg()*1.3+(tg.ven||0)*elDmg()*4;if(sv>=Math.min(B.cash,(tg.ven?28:22))||B.gp>=.8&&sv>=4&&val>=tg.hp)hv=true}else if(W.tool==='pick'&&ft.chain>=B.chain)hv=true}
  if(tg.st==='brace'&&!hv)return;
  if(hv){fDown(0,0);B.hold=ft.t;return}
  if(B.off==null)B.off=Math.random()<B.acc?(Math.random()-.5)*.1:.12+Math.random()*.25;
  if(ft.t-ft.sw-pCyc()>=B.off){B.off=null;fDown(0,0);fUp(0,0,true)}};
window.__simOne=function(spec){const {lo,st,enc,bot}=spec,[k,c,D,el]=enc;
  M.tutF=enc[4]==='tut'?0:1;M.deep=Math.max(M.deep,5);M.wn=9;M.wpns={pick:1,hammer:1,dagger:1};M.wpn=lo.wpn;M.wlv={[lo.wpn]:lo.hone};M.inf=JSON.parse(JSON.stringify(lo.inf));M.sk=lo.skE.filter(x=>x);M.skE=lo.skE.slice();
  M.pk=[0,1,2].map(i=>{const k=(lo.pk||['tonic'])[i];return k?{k,p:0}:null});M.spl={};(lo.sp||[]).forEach(k=>M.spl[k]=1);M.spE=[(lo.sp||[])[0]||null,(lo.sp||[])[1]||null];
  Object.entries(st).forEach(([q,v])=>{M.st[q].lv=v;M.st[q].xp=0});M.gd={};M.inv=[];M.carry=[];lo.belt.forEach(([kk,lb,cu])=>{const r=gainRel(kk,lb,cu||null);M.carry.push(r.id)});RA=null;
  if(k==='king'){P.x=F.gate.x+1.8;wakeGd()}else{window.__calm=1;M.wd={};M.wd[D]={w:enc[4]==='tut'?{k:'rat',c:1,el:0,tut:1}:{k,c,el:el||0,af:el?(enc[5]||'swift'):null}};CR=null;const w=curW();w.x=Math.min(P.x+2,F.len-4);P.x=w.x-EN[w.k].range;startFight()}
  window.__B=Object.assign({hold:null,off:null,hv:0,sk:0,open:-1},bot);const dt=1/60;let n=0;const ft=FT;
  while(FT===ft&&!ft.end&&n<60*300){__simBot();fightUpd(dt);n++}
  const out={res:ft.end||'timeout',pot:__B.pot||0,spl:__B.spl||0,t:+ft.t.toFixed(1),hp:Math.round(ft.hp),max:ft.max,par:ft.parries,taps:ft.taps,hv:__B.hv,sk:__B.sk,left:ft.foes.filter(o=>!o.dead).map(o=>Math.round(100*o.hp/o.max))};
  if(FT===ft){ft.end=ft.end||'lost';endFight()}return out};`;
const RUNS=[
{
"id": "F2 first fight (tutorial) | new | bare Pickaxe | casual",
"lo": "Z",
"st": "new",
"bot": "casual",
"enc": [
"rat",
1,
2,
0,
"tut"
],
"n": 16
},
{
"id": "F2 rat | new | bare Pickaxe | masher",
"lo": "Z",
"st": "new",
"bot": "masher",
"enc": [
"rat",
1,
2
],
"n": 16
},
{
"id": "F2 rat | new | bare Pickaxe | casual",
"lo": "Z",
"st": "new",
"bot": "casual",
"enc": [
"rat",
1,
2
],
"n": 16
},
{
"id": "F2 2 rats | new | bare Pickaxe | casual",
"lo": "Z",
"st": "new",
"bot": "casual",
"enc": [
"rat",
2,
2
],
"n": 16
},
{
"id": "F2 Brute | new | bare Pickaxe | casual",
"lo": "Z",
"st": "new",
"bot": "casual",
"enc": [
"brute",
1,
2
],
"n": 16
},
{
"id": "F2 Brute | new | bare Pickaxe | good",
"lo": "Z",
"st": "new",
"bot": "good",
"enc": [
"brute",
1,
2
],
"n": 16
},
{
"id": "F2 first elite (shielded rat) | new | bare Pickaxe | casual",
"lo": "Z",
"st": "new",
"bot": "casual",
"enc": [
"rat",
1,
2,
1,
null,
"shield"
],
"n": 16
},
{
"id": "F3 3 rats | early | Pickaxe+1 hone+Slam | masher",
"lo": "P1",
"st": "early",
"bot": "masher",
"enc": [
"rat",
3,
3
],
"n": 16
},
{
"id": "F3 3 rats | early | Pickaxe+1 hone+Slam | casual",
"lo": "P1",
"st": "early",
"bot": "casual",
"enc": [
"rat",
3,
3
],
"n": 16
},
{
"id": "F3 3 rats | early | Warhammer+1 hone+Slam | casual",
"lo": "H1",
"st": "early",
"bot": "casual",
"enc": [
"rat",
3,
3
],
"n": 16
},
{
"id": "F3 3 rats | early | Daggers (Cuts)+1 hone+Slam | casual",
"lo": "D1",
"st": "early",
"bot": "casual",
"enc": [
"rat",
3,
3
],
"n": 16
},
{
"id": "F3 3 rats | early | Pickaxe+1 hone+Slam | good",
"lo": "P1",
"st": "early",
"bot": "good",
"enc": [
"rat",
3,
3
],
"n": 16
},
{
"id": "F3 Brute | early | Pickaxe+1 hone+Slam | casual",
"lo": "P1",
"st": "early",
"bot": "casual",
"enc": [
"brute",
1,
3
],
"n": 16
},
{
"id": "F3 Brute | early | Warhammer+1 hone+Slam | casual",
"lo": "H1",
"st": "early",
"bot": "casual",
"enc": [
"brute",
1,
3
],
"n": 16
},
{
"id": "F3 Brute | early | Daggers (Cuts)+1 hone+Slam | casual",
"lo": "D1",
"st": "early",
"bot": "casual",
"enc": [
"brute",
1,
3
],
"n": 16
},
{
"id": "F3 elite Swift rat + rat | early | Pickaxe+1 hone+Slam | casual",
"lo": "P1",
"st": "early",
"bot": "casual",
"enc": [
"rat",
2,
3,
1,
null,
"swift"
],
"n": 16
},
{
"id": "F3 elite Splitting Brute | early | Pickaxe+1 hone+Slam | casual",
"lo": "P1",
"st": "early",
"bot": "casual",
"enc": [
"brute",
1,
3,
1,
null,
"split"
],
"n": 16
},
{
"id": "F3 elite Splitting Brute | early | Pickaxe+1 hone+Slam | good",
"lo": "P1",
"st": "early",
"bot": "good",
"enc": [
"brute",
1,
3,
1,
null,
"split"
],
"n": 16
},
{
"id": "F4 3 rats | mid | Daggers+Venom+2 hones+Slam | casual",
"lo": "D",
"st": "mid",
"bot": "casual",
"enc": [
"rat",
3,
4
],
"n": 16
},
{
"id": "F4 Brute | mid | Warhammer+2 hones+Slam | casual",
"lo": "H",
"st": "mid",
"bot": "casual",
"enc": [
"brute",
1,
4
],
"n": 16
},
{
"id": "F4 elite Splitting rat + rat | mid | Pickaxe+2 hones+Slam | casual",
"lo": "P",
"st": "mid",
"bot": "casual",
"enc": [
"rat",
2,
4,
1,
null,
"split"
],
"n": 16
},
{
"id": "F4 elite Splitting rat + rat | mid | Pickaxe+2 hones+Slam | good",
"lo": "P",
"st": "mid",
"bot": "good",
"enc": [
"rat",
2,
4,
1,
null,
"split"
],
"n": 16
},
{
"id": "King | late | Pickaxe+3 hones+Slam, no relics | casual",
"lo": "WP",
"st": "late",
"bot": "casual",
"enc": [
"king",
1,
5
],
"n": 10
},
{
"id": "King | late | Pickaxe+3 hones+Slam, no relics | good",
"lo": "WP",
"st": "late",
"bot": "good",
"enc": [
"king",
1,
5
],
"n": 40
},
{
"id": "King | late | Warhammer+3 hones+Slam, no relics | good",
"lo": "WH",
"st": "late",
"bot": "good",
"enc": [
"king",
1,
5
],
"n": 40
},
{
"id": "King | late | Daggers (Cuts)+3 hones+Slam, no relics | good",
"lo": "WDc",
"st": "late",
"bot": "good",
"enc": [
"king",
1,
5
],
"n": 40
},
{
"id": "King | late | Daggers+Venom+3 hones+Slam, no relics | good",
"lo": "WDv",
"st": "late",
"bot": "good",
"enc": [
"king",
1,
5
],
"n": 40
},
{
"id": "King | late | A: Pickaxe 4 hones, Slam+Shield, Toad+Fork+Tooth | casual",
"lo": "K1",
"st": "late",
"bot": "casual",
"enc": [
"king",
1,
5
],
"n": 10
},
{
"id": "King | late | A: Pickaxe 4 hones, Slam+Shield, Toad+Fork+Tooth | good",
"lo": "K1",
"st": "late",
"bot": "good",
"enc": [
"king",
1,
5
],
"n": 40
},
{
"id": "King | late | Bell Wall: Warhammer 4 hones, Shield+Slam, Fork+Bell+Trumpet | casual",
"lo": "K2",
"st": "late",
"bot": "casual",
"enc": [
"king",
1,
5
],
"n": 10
},
{
"id": "King | late | Bell Wall: Warhammer 4 hones, Shield+Slam, Fork+Bell+Trumpet | good",
"lo": "K2",
"st": "late",
"bot": "good",
"enc": [
"king",
1,
5
],
"n": 40
},
{
"id": "King | late | Plague: Daggers+Venom 4 hones, Smoke+Slam, Toad+Tally+Puffball | casual",
"lo": "K3",
"st": "late",
"bot": "casual",
"enc": [
"king",
1,
5
],
"n": 10
},
{
"id": "King | late | Plague: Daggers+Venom 4 hones, Smoke+Slam, Toad+Tally+Puffball | good",
"lo": "K3",
"st": "late",
"bot": "good",
"enc": [
"king",
1,
5
],
"n": 40
},
{
"id": "F2 Brute | new | bare Pickaxe, empty pockets | casual",
"lo": "Z0",
"st": "new",
"bot": "casual",
"enc": [
"brute",
1,
2,
0
],
"n": 16
},
{
"id": "F2 Brute | new | bare Pickaxe, 3 Tonics | casual",
"lo": "Zt3",
"st": "new",
"bot": "casual",
"enc": [
"brute",
1,
2,
0
],
"n": 16
},
{
"id": "F4 3 rats | mid | Daggers+Venom h2+Slam, Venom Cloud+Fireball | casual",
"lo": "Dsp",
"st": "mid",
"bot": "casual",
"enc": [
"rat",
3,
4,
0
],
"n": 16
},
{
"id": "F4 elite Splitting rat + rat | mid | Pickaxe h2+Slam, Fireball | casual",
"lo": "Psp",
"st": "mid",
"bot": "casual",
"enc": [
"rat",
2,
4,
1,
null,
"split"
],
"n": 16
},
{
"id": "King | late | Pickaxe+3 hones+Slam, 3 Tonics | casual",
"lo": "WPt3",
"st": "late",
"bot": "casual",
"enc": [
"king",
1,
5,
0
],
"n": 10
},
{
"id": "King | late | Pickaxe+3 hones+Slam, 3 Tonics | good",
"lo": "WPt3",
"st": "late",
"bot": "good",
"enc": [
"king",
1,
5,
0
],
"n": 40
},
{
"id": "King | late | Pickaxe+3 hones+Slam, Berserker+Stoneskin+Tonic | casual",
"lo": "WPbst",
"st": "late",
"bot": "casual",
"enc": [
"king",
1,
5,
0
],
"n": 10
},
{
"id": "King | late | Pickaxe+3 hones+Slam, Berserker+Stoneskin+Tonic | good",
"lo": "WPbst",
"st": "late",
"bot": "good",
"enc": [
"king",
1,
5,
0
],
"n": 40
},
{
"id": "King | late | Warhammer+3 hones+Slam, 3 Tonics | good",
"lo": "WHt3",
"st": "late",
"bot": "good",
"enc": [
"king",
1,
5,
0
],
"n": 40
},
{
"id": "King | late | Warhammer+3 hones+Slam, Berserker+Stoneskin+Tonic | good",
"lo": "WHbst",
"st": "late",
"bot": "good",
"enc": [
"king",
1,
5,
0
],
"n": 40
},
{
"id": "King | late | Daggers+Venom+3 hones+Slam, 3 Tonics | good",
"lo": "WDt3",
"st": "late",
"bot": "good",
"enc": [
"king",
1,
5,
0
],
"n": 40
},
{
"id": "King | late | Daggers+Venom+3 hones+Slam, Berserker+Stoneskin+Tonic | good",
"lo": "WDbst",
"st": "late",
"bot": "good",
"enc": [
"king",
1,
5,
0
],
"n": 40
},
{
"id": "King | late | Pickaxe+3 hones+Slam, Fireball+Stone Wall | casual",
"lo": "WPsp",
"st": "late",
"bot": "casual",
"enc": [
"king",
1,
5,
0
],
"n": 10
},
{
"id": "King | late | Pickaxe+3 hones+Slam, Fireball+Stone Wall | good",
"lo": "WPsp",
"st": "late",
"bot": "good",
"enc": [
"king",
1,
5,
0
],
"n": 40
},
{
"id": "King | late | Pickaxe+3 hones+Slam, all brews and spells | good",
"lo": "WPall",
"st": "late",
"bot": "good",
"enc": [
"king",
1,
5,
0
],
"n": 40
},
{
"id": "King | late | Warhammer+3 hones+Slam, Fireball+Stone Wall | good",
"lo": "WHsp",
"st": "late",
"bot": "good",
"enc": [
"king",
1,
5,
0
],
"n": 40
},
{
"id": "King | late | Daggers+Venom+3 hones+Slam, Venom Cloud+Fireball | good",
"lo": "WDsp",
"st": "late",
"bot": "good",
"enc": [
"king",
1,
5,
0
],
"n": 40
},
{
"id": "King | late | Pickaxe+3 hones+Slam, Fireball+Lightning | good",
"lo": "WPfb",
"st": "late",
"bot": "good",
"enc": [
"king",
1,
5,
0
],
"n": 40
},
{
"id": "F4 3 rats | mid | Pickaxe h2+Slam, Fireball+Lightning | casual",
"lo": "Pfb",
"st": "mid",
"bot": "casual",
"enc": [
"rat",
3,
4,
0
],
"n": 16
},
{
"id": "King | late | A: Pickaxe 4 hones, relics, Bers+Skin+Tonic, Fireball+Wall | good",
"lo": "K1x",
"st": "late",
"bot": "good",
"enc": [
"king",
1,
5,
0
],
"n": 40
}
];
(async()=>{const f=process.argv[2]||'';const br=await chromium.launch();const ctx=await br.newContext({viewport:{width:390,height:844}});
  await ctx.addInitScript('window.__lockDpr=1;localStorage.clear()');const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file://'+SRC+'?test');await p.waitForTimeout(1500);const X=c=>p.evaluate(c=>__t.X(c),c);await X('M.snd=0;'+BOT);
  console.log('| Encounter | Miner | Loadout | Bot | Won | Time (won) | HP left (won) | Sips / casts |\n|---|---|---|---|---|---|---|---|');
  for(const run of RUNS.filter(r=>r.id.includes(f))){const enc=run.enc;await X(`tUnlock();M.snd=0;M.mana=0;tMine(${enc[2]})`);await p.waitForTimeout(700);
    const rs=[];for(let i=0;i<run.n;i++)rs.push(await X(`__simOne(${JSON.stringify({lo:LO[run.lo],st:ST[run.st],enc,bot:BOTS[run.bot]})})`));
    const W=rs.filter(r=>r.res==='won'),avg=xs=>xs.length?xs.reduce((a,b)=>a+b,0)/xs.length:0,[e,m,l,b]=run.id.split(' | ');
    console.log(`| ${e} | ${m} | ${l} | ${b} | ${Math.round(100*W.length/rs.length)}% | ${W.length?avg(W.map(r=>r.t)).toFixed(0)+' s':'-'} | ${W.length?Math.round(100*avg(W.map(r=>r.hp/r.max)))+'%':'-'} | ${avg(rs.map(r=>r.pot)).toFixed(1)} / ${avg(rs.map(r=>r.spl)).toFixed(1)} |`);
    await X(`FT&&endFight();room&&leaveRoom();if(scene==='mine')goUp();`);await p.waitForTimeout(900);await X('room&&leaveRoom()');await p.waitForTimeout(300)}
  if(errs.length)console.log('errors',errs);await br.close()})();
