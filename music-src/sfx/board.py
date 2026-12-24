# Writes sounds/index.html, the page where every sound of the game can be heard by its number, at the level it has in the game.
# python3 music-src/sfx/board.py   (from the repo root; run it again after the levels in v2/index.html change)
import re,json,os
sv=re.search(r"const SV=\{(.*?)\};",open('v2/index.html',encoding='utf-8').read(),re.S).group(1)
SV={k:float(v) for k,v in re.findall(r"(\w+):([\d.]+)",sv)}
G=[('הליכה',[('stD','בעיירה'),('stS','במוזיאון'),('stM','במכרה'),('stR','חולדה רצה'),('stB','יצור כבד צועד'),('land','ירידה לקומה')]),
('תנועה בקרב',[('roll','גלגול'),('swM','הנפת פיקקס'),('swL','הנפת פגיונות'),('swH','הנפה כבדה'),('eff','הכורה מתאמץ'),('guard','הרמת מגן'),('puff','נגמרה הנשימה'),('chg','מכה כבדה מוכנה')]),
('מכות',[('hit','פיקקס פוגע'),('ham','פטיש פוגע'),('cut','פגיון חותך'),('hitH','מכה כבדה'),('hitC','מכה קריטית'),('glance','על שריון אבן'),('shbrk','שריון נשבר'),('crack','סדק גדול'),('stag','יצור מתנדנד'),('block','חסימה'),('parry','הדיפה מושלמת'),('perf','התחמקות מושלמת'),('hurt','הכורה נפגע')]),
('יצורים',[('ratA','חולדה תוקפת'),('ratH','חולדה נפגעת'),('ratC','חולדה קוראת לעזרה'),('ratD','חולדה נופלת'),('bruA','Mole Brute תוקף'),('bruC','Mole Brute מסתער'),('bruH','Mole Brute נפגע'),('bruD','Mole Brute נופל'),('kinA','Burrow King תוקף'),('kinC','Burrow King מסתער'),('kinH','Burrow King נפגע'),('kinL','Burrow King קורא לחולדות'),('kinD','Burrow King נופל'),('dig','יצור חופר'),('stomp','חבטה ברצפה')]),
('יכולות, לחשים ושיקויים',[('slam','Ground Slam'),('smoke','Smoke Step'),('stoneUp','Rock Shield, Stone Wall'),('boom','פיצוץ'),('fuse','פתיל'),('splat','רעל מתפוצץ'),('zap','ניצוצות'),('heal','Second Wind'),('fire','Fireball יוצא'),('fireL','Fireball פוגע'),('cloud','Venom Cloud'),('bolt','ברק'),('drink','שתיית שיקוי'),('glass','בקבוק')]),
('כרייה וכסף',[('pick','פיקקס על סלע'),('pickP','מכת כוח'),('slip','מכה שהחליקה'),('rubble','אבנים נופלות'),('rig','מקדחה נבנית'),('rigUp','מקדחה משתדרגת'),('coin','מטבע'),('pay','הרבה מטבעות'),('buy','קנייה'),('gem','אבן חן')]),
('עיירה וחדרים',[('anv','הנפח עובד'),('forge1','הנפח מכין הזמנה'),('doorO','דלת נפתחת'),('doorC','דלת נסגרת'),('lever','ידית המעלית'),('lift','מעלית נוסעת'),('liftL','מעלית נעצרת'),('gate','שער המעלית'),('bell','פעמון הבהלה לזהב'),('page','דף'),('charm','רליק על החגורה'),('equip','ציוד'),('unlock','מנעול נפתח'),('ui','כפתור'),('no','אי אפשר'),('bubble','בועת דיבור')]),
('חיות ועצים',[('cluck','תרנגולת'),('meow','חתול'),('flap','ציפור ממריאה'),('tweet','ציוץ'),('mole','חפרפר'),('rustle','עלים'),('creak','שלט חורק'),('ladr','הסולם נאנק'),('bat','עטלף'),('tock','נקישה על עץ'),('snap','תפוח ניתק'),('thud','תפוח נופל'),('pop','קטיף')]),
('אימונים',[('tic','ספירה לאחור'),('go','יוצאים'),('note','מושלם'),('good','טוב'),('nail','קורה ננעצת'),('rail','עגלה על פסים')]),
('ניגונים קצרים',[('joy','הצלחה'),('lvl','עלייה ברמה'),('won','ניצחון'),('lost','הפסד'),('relic','רליק נדיר')])]
n=0;h='';LATE=['bruC','kinC','slip','splat','gate'];tot=sum(len(l) for _,l in G)-len(LATE)# sounds added later are numbered after all the others, so a number never changes its sound
for t,l in G:
    h+=f'<h2>{t}</h2><div class="g">'
    for k,s in l:
        late=k in LATE;n+=not late;h+=f'<button data-k="{k}"><b>{tot+1+LATE.index(k) if late else n}</b><span>{s}</span></button>'
    h+='</div>'
used={k for _,l in G for k,_ in l};print('not on the page:',sorted(set(SV)-used),'· unknown:',sorted(used-set(SV)))
page='''<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Deepshift: כל הצלילים</title>
<style>
@font-face{font-family:DSH;src:url(../fonts/ds-hand.woff)}
@font-face{font-family:HEB;src:url(../fonts/karantina-hebrew-bold.woff)}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
body{margin:0;background:#cdb98f;color:#2e2419;font-family:DSH,HEB,sans-serif}
main{max-width:760px;margin:auto;padding:24px 14px 48px}
h1{font-weight:400;font-size:37px;margin:0 0 6px;text-align:center}
p{margin:0 0 8px;font-size:21px;line-height:1.35;text-align:center}
h2{font-weight:400;font-size:28px;margin:24px 0 10px}
.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(158px,1fr));gap:10px}
button{display:flex;align-items:center;gap:10px;min-height:56px;padding:8px 12px;border:3px solid #3a2c1e;border-radius:14px;background:#ead9b2;color:inherit;font:inherit;font-size:22px;line-height:1.1;text-align:right;cursor:pointer;touch-action:manipulation}
button b{flex:none;min-width:34px;font-weight:400;font-size:27px;color:#7a4a1e;text-align:center}
button.on{background:#f6e6b4}
</style>
</head>
<body>
<main><h1>כל הצלילים של Deepshift</h1><p>לחיצה משמיעה את הצליל בעוצמה שלו במשחק. לא מתאים? כתוב לי את המספר.</p><p id="s">טוען...</p>'''+h+'''</main>
<script src="../v2/sfx.js?v=8"></script>
<script>
const SV='''+json.dumps(SV,separators=(',',':'))+''',B={},last={};let ac=null,bus=null;
const OC=window.OfflineAudioContext||window.webkitOfflineAudioContext,dc=new OC(1,64,44100),q=[];let left=0;
for(const k in SFXD)SFXD[k].forEach(b=>q.push([k,b]));left=q.length;
const fin=()=>{if(--left<=0)document.getElementById('s').textContent='הצעדים שקטים בכוונה.'};
function nx(){const j=q.shift();if(!j)return;const s=atob(j[1]),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);
 const p=dc.decodeAudioData(a.buffer,b=>{const c=b.getChannelData(0);let i=0;while(i<c.length&&Math.abs(c[i])<.012)i++;(B[j[0]]=B[j[0]]||[]).push({b,o:Math.max(0,i-60)/b.sampleRate});fin();nx()},()=>{fin();nx()});if(p&&p.catch)p.catch(()=>{})}
for(let i=0;i<5;i++)nx();
document.querySelectorAll('button').forEach(e=>e.onclick=()=>{
 if(navigator.audioSession)try{navigator.audioSession.type='playback'}catch(_){}
 if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();const c=ac.createDynamicsCompressor();c.threshold.value=-14;c.knee.value=10;c.ratio.value=5;c.attack.value=.003;c.release.value=.16;bus=ac.createGain();bus.connect(c).connect(ac.destination)}
 if(ac.state!=='running')ac.resume();const k=e.dataset.k,L=B[k];if(!L)return;const i=((last[k]??-1)+1)%L.length;last[k]=i;
 const s=ac.createBufferSource(),g=ac.createGain();s.buffer=L[i].b;g.gain.value=SV[k];s.connect(g).connect(bus);s.start(0,L[i].o);e.classList.add('on');s.onended=()=>e.classList.remove('on')});
</script>
</body>
</html>
'''
os.makedirs('sounds',exist_ok=True);open('sounds/index.html','w',encoding='utf-8').write(page);print(n+len(LATE),'sounds on the page')
