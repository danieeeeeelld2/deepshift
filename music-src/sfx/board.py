# Writes sounds/index.html, the page where every sound of the game can be heard by its number, at the level it has in the game.
# python3 music-src/sfx/board.py          (from the repo root; run it again after the levels in v2/index.html change)
# python3 music-src/sfx/board.py 4986f7c  the same, and the page gets a switch between now and that commit, for every sound that was changed since (sounds/old.js)
import re,json,os,sys,subprocess
sv=re.search(r"const SV=\{(.*?)\};",open('v2/index.html',encoding='utf-8').read(),re.S).group(1)
SV={k:float(v) for k,v in re.findall(r"(\w+):([\d.]+)",sv)}
G=[('הליכה',[('stD','בעיירה'),('stS','במוזיאון'),('stM','במכרה'),('stR','חולדה רצה'),('stB','יצור כבד צועד'),('land','ירידה לקומה')]),
('תנועה בקרב',[('roll','גלגול'),('swM','הנפת פיקקס'),('swL','הנפת פגיונות'),('swH','הנפה כבדה'),('eff','הכורה מתאמץ'),('guard','הרמת מגן'),('puff','נגמרה הנשימה'),('chg','מכה כבדה מוכנה')]),
('מכות',[('hit','פיקקס פוגע'),('ham','פטיש פוגע'),('cut','פגיון חותך'),('hitH','מכה כבדה'),('hitC','מכה קריטית'),('glance','על שריון אבן'),('shbrk','שריון נשבר'),('crack','סדק גדול'),('stag','יצור מתנדנד'),('block','חסימה'),('parry','הדיפה מושלמת'),('perf','התחמקות מושלמת'),('hurt','הכורה נפגע'),('hurtH','הכורה נפגע ממכה כבדה')]),
('יצורים',[('ratA','חולדה תוקפת'),('ratH','חולדה נפגעת'),('ratC','חולדה קוראת לעזרה'),('ratD','חולדה נופלת'),('knk','דפיקה על גלגל גבינה'),('munch','יצור אוכל גבינה'),('ahh','חפרפרת התנור לפני עיטוש'),('snz','חפרפרת התנור מתעטשת'),('gulp','העיטוש נבלע'),('sizz','דורכים על גחלת'),('bruA','Mole Brute תוקף'),('bruC','Mole Brute מסתער'),('bruH','Mole Brute נפגע'),('bruD','Mole Brute נופל'),('kinA','Burrow King תוקף'),('kinC','Burrow King מסתער'),('kinH','Burrow King נפגע'),('kinL','Burrow King קורא לחולדות'),('kinD','Burrow King נופל'),('kinS','Burrow King נוחר בשנתו'),('dig','יצור חופר'),('stomp','חבטה ברצפה')]),
('יכולות, לחשים ושיקויים',[('slam','Ground Slam'),('smoke','Smoke Step'),('stoneUp','Rock Shield, Stone Wall'),('boom','פיצוץ'),('fuse','פתיל'),('splat','רעל מתפוצץ'),('zap','ניצוצות'),('heal','Second Wind'),('fire','Fireball יוצא'),('fireL','Fireball פוגע'),('cloud','Venom Cloud'),('bolt','ברק'),('horn','החצוצרה: השאגה של מכה טעונה'),('drink','שתיית שיקוי'),('glass','בקבוק')]),
('כרייה וכסף',[('pick','פיקקס על סלע'),('pickP','מכת כוח'),('slip','מכה שהחליקה'),('rubble','אבנים נופלות'),('rig','מקדחה נבנית'),('rigUp','מקדחה משתדרגת'),('coin','מטבע'),('pay','הרבה מטבעות'),('buy','קנייה'),('gem','אבן חן')]),
('עיירה וחדרים',[('anv','הנפח עובד'),('forge1','הנפח מכין הזמנה'),('doorO','דלת נפתחת'),('doorC','דלת נסגרת'),('lever','ידית המעלית'),('lift','מעלית נוסעת'),('liftL','מעלית נעצרת'),('gate','שער המעלית'),('bell','פעמון הבהלה לזהב'),('page','דף'),('charm','רליק על החגורה'),('equip','ציוד'),('unlock','מנעול נפתח'),('ui','כפתור'),('no','אי אפשר'),('bubble','בועת דיבור')]),
('חיות ועצים',[('cluck','תרנגולת'),('meow','חתול'),('caw','עורב'),('flap','ציפור ממריאה'),('tweet','ציוץ'),('mole','חפרפר'),('mtlk','החפרפר מדבר בשפה שלו'),('rustle','עלים'),('creak','שלט חורק'),('ladr','הסולם נאנק'),('bat','עטלף'),('tock','נקישה על עץ'),('snap','תפוח ניתק'),('thud','תפוח נופל'),('pop','קטיף')]),
('אימונים',[('tic','ספירה לאחור'),('go','יוצאים'),('note','מושלם'),('good','טוב'),('nail','קורה ננעצת'),('dlog','בול העץ בחצר'),('dfall','הבול נופל'),('dsack','שק החצץ על הגלגל'),('dboot','המגף על הגלגל'),('dpot','הסיר על הגלגל'),('dbkt','דלי האבנים באולם'),('rail','עגלה על פסים')]),
('ניגונים קצרים',[('joy','הצלחה'),('lvl','עלייה ברמה'),('won','ניצחון'),('lost','הפסד'),('relic','רליק נדיר')])]
OLD=None
if len(sys.argv)>1:
    sys.path.insert(0,'music-src/sfx');import ear
    was=lambda p:subprocess.run(['git','show',sys.argv[1]+':'+p],capture_output=True,text=True,check=True).stdout
    js=lambda t:json.loads(t[t.index('{'):t.rindex('}')+1])
    SO={k:float(v) for k,v in re.findall(r"(\w+):([\d.]+)",re.search(r"const SV=\{(.*?)\};",was('v2/index.html'),re.S).group(1))};A,B=ear.bank(was('v2/sfx.js')),ear.bank(open('v2/sfx.js').read())
    # what one can hear: a decibel and a half less or more in the sharp part, or in the whole
    lv=lambda L,g:[max(ear.meas(y*g)[q] for y in L) for q in ('loud','harsh','click')]
    CH=[k for k in B if k in A and any(abs(a-b)>1.5 for a,b in zip(lv(A[k],SO[k]),lv(B[k],SV[k])))];J=js(was('v2/sfx.js'))
    OLD={'sv':{k:SO[k] for k in CH},'d':{k:J[k][:3] for k in CH}};open('sounds/old.js','w').write('window.OLD='+json.dumps(OLD,separators=(',',':'))+';\n');print(len(CH),'sounds were changed, %.0f KB'%(os.path.getsize('sounds/old.js')/1024),' '.join(CH))
CH=set(OLD['d']) if OLD else set()
n=0;h='';LATE=['bruC','kinC','slip','splat','gate','hurtH','knk','munch','ahh','snz','gulp','sizz','horn','kinS','dlog','dfall','dsack','dboot','dpot','dbkt','mtlk'];tot=sum(len(l) for _,l in G)-len(LATE)# sounds added later are numbered after all the others, so a number never changes its sound
for t,l in G:
    h+=f'<h2>{t}</h2><div class="g">'
    for k,s in l:
        late=k in LATE;n+=not late;h+=f'<button{" class=ch" if k in CH else ""} data-k="{k}"><b>{tot+1+LATE.index(k) if late else n}</b><span>{s}</span></button>'
    h+='</div>'
used={k for _,l in G for k,_ in l};print('not on the page:',sorted(set(SV)-used),'· unknown:',sorted(used-set(SV)))
# sounds/hurt.js: other versions of the miner's voice, for Daniel to choose from (25 December 2026); without that file the page goes without them
HU=os.path.exists('sounds/hurt.js')
PICK='<h2 id="hurt">הקול כשהכורה נפגע</h2><p>כל לחיצה משמיעה את הבא בתור.</p><div class="g">'+''.join(f'<button data-h="{k}">{"<b>"+b+"</b>" if b else ""}<span>{t}</span></button>' for k,b,t in (('now','א','עכשיו במשחק'),('heavy','א','עכשיו, מכה כבדה'),('before','','איך שזה היה קודם'),('b','ב','גרסה אחרת: יותר מכה, פחות קול'),('c','ג','גרסה אחרת: נמוכה יותר'),('g','ד','רוטן לתוך הזקן (לא במשחק)')))+'</div>' if HU else ''
# the mole's button says a whole line, another one every time, with the game's own language, rhythm and moods
_v=open('v2/index.html',encoding='utf-8').read();_c=lambda a,b:_v[_v.index(a):_v.index(b,_v.index(a))]
MOLE='const TI={},pick=a=>a[Math.random()*a.length|0];'+_c('const MLG={','/* What she means, acted out')+'const '+re.search(r'const (MMD=\{.*?\}),\n',_v,re.S).group(1)+';'+_c('const MVO={}','let MVL=-1')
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
button.ch:after{content:"";flex:none;margin-inline-start:auto;width:14px;height:14px;border-radius:50%;background:#6f8a4a;border:2px solid #3a2c1e}
.sw{position:sticky;top:0;z-index:2;display:flex;gap:10px;justify-content:center;padding:10px 0;background:#cdb98f}
.sw button{justify-content:center;min-width:132px;min-height:48px}
.sw button.on{background:#c9a24f}
</style>
</head>
<body>
<main><h1>כל הצלילים של Deepshift</h1><p>לחיצה משמיעה את הצליל בעוצמה שלו במשחק. לא מתאים? כתוב לי את המספר.</p><p id="s">טוען...</p>'''+('<p>נקודה ירוקה: צליל שהשתנה בבדיקת התדרים. עם שני הכפתורים אפשר להשוות.</p><div class="sw"><button data-w="0" class="on">עכשיו</button><button data-w="1">קודם</button></div>' if OLD else '')+PICK+h+'''</main>
<script src="../v2/sfx.js?v=19"></script>
'''+('<script src="hurt.js?v=1"></script>\n' if HU else '')+'''<script>
const SV='''+json.dumps(SV,separators=(',',':'))+''',B={},last={};let ac=null,bus=null;
const OC=window.OfflineAudioContext||window.webkitOfflineAudioContext,dc=new OC(1,64,44100),q=[];let left=0;
for(const k in SFXD)SFXD[k].forEach(b=>q.push([k,b]));left=q.length;
let was=0;const W={},wl=(k,L,g)=>{if(W[k])return g();let m=L.length;W[k]=[];L.forEach((t,i)=>{const s=atob(t),a=new Uint8Array(s.length);for(let j=0;j<s.length;j++)a[j]=s.charCodeAt(j);const e=()=>{if(!--m)g()};dc.decodeAudioData(a.buffer,b=>{const c=b.getChannelData(0);let j=0;while(j<c.length&&Math.abs(c[j])<.012)j++;W[k][i]={b,o:Math.max(0,j-60)/b.sampleRate};e()},e)})};
const fin=()=>{if(--left<=0)document.getElementById('s').textContent='הצעדים שקטים בכוונה.'};
function nx(){const j=q.shift();if(!j)return;const s=atob(j[1]),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);
 const p=dc.decodeAudioData(a.buffer,b=>{const c=b.getChannelData(0);let i=0;while(i<c.length&&Math.abs(c[i])<.012)i++;(B[j[0]]=B[j[0]]||[]).push({b,o:Math.max(0,i-60)/b.sampleRate});fin();nx()},()=>{fin();nx()});if(p&&p.catch)p.catch(()=>{})}
for(let i=0;i<5;i++)nx();
document.querySelectorAll('.sw button').forEach(e=>e.onclick=()=>{was=+e.dataset.w;document.querySelectorAll('.sw button').forEach(o=>o.classList.toggle('on',o===e));if(was&&!window.OLD){const s=document.createElement('script');s.src='old.js?v=1';document.head.appendChild(s)}});
const wake=()=>{
 if(navigator.audioSession)try{navigator.audioSession.type='playback'}catch(_){}
 if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();const c=ac.createDynamicsCompressor();c.threshold.value=-14;c.knee.value=10;c.ratio.value=5;c.attack.value=.003;c.release.value=.16;bus=ac.createGain();bus.connect(c).connect(ac.destination)}
 if(ac.state!=='running')ac.resume()},
say=(e,k,L,v)=>{if(!L)return;const i=((last[k]??-1)+1)%L.length;last[k]=i;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=L[i].b;g.gain.value=v;s.connect(g).connect(bus);s.start(0,L[i].o);e.classList.add('on');s.onended=()=>e.classList.remove('on')};
'''+MOLE+'''let mk=-1,ms=[];
const mole=e=>{const L=B.mtlk;if(!L)return;const K=Object.keys(MLG),k=K[mk=(mk+1)%K.length],Y=moleSyl(moleLine(k),MMD[k],.03),t=ac.currentTime;let l=-1;ms.forEach(s=>{try{s.stop()}catch(_){}});ms=[];
 Y.sy.forEach(y=>{const o=MVO[y.q];if(!o)return;const i=l=pick(o.length>1?o.filter(q=>q!==l):o);if(!L[i])return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=L[i].b;s.playbackRate.value=y.p*(.95+Math.random()*.1);g.gain.value=SV.mtlk*MMD[k][2]*(.6+.4*y.st)*(MVV[y.q]||1);s.connect(g).connect(bus);s.start(t+y.t,L[i].o);ms.push(s)});
 e.classList.add('on');clearTimeout(e.t);e.t=setTimeout(()=>e.classList.remove('on'),Y.e*1000)};
document.querySelectorAll('[data-k]').forEach(e=>e.onclick=()=>{wake();const k=e.dataset.k;if(k==='mtlk')mole(e);else if(was&&window.OLD&&OLD.d[k])wl(k,OLD.d[k],()=>say(e,k,W[k],OLD.sv[k]));else say(e,k,B[k],SV[k])});
document.querySelectorAll('[data-h]').forEach(e=>e.onclick=()=>{wake();const h=e.dataset.h,k={now:'hurt',heavy:'hurtH'}[h];if(k)say(e,k,B[k],SV[k]);else wl('h_'+h,HURT[h].d,()=>say(e,'h_'+h,W['h_'+h],HURT[h].v))});
</script>
</body>
</html>
'''
os.makedirs('sounds',exist_ok=True);open('sounds/index.html','w',encoding='utf-8').write(page);print(n+len(LATE),'sounds on the page')
