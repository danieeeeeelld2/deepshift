# Builds v3/index.html: v2's page as a library (brush, miner, sounds) with v2's own game switched off, and the V3 of v3/src/*.js booted in its place.
# Run from the repo root: python3 v3/build.py
import re,sys,glob
src=open('v2/index.html',encoding='utf-8').read()
own='(()=>{\n'+'\n'.join(open(f,encoding='utf-8').read().strip() for f in sorted(glob.glob('v3/src/*.js')))+'\n})();'
def rep(old,new,count=1):
    global src
    n=src.count(old)
    if n!=count: sys.exit(f'expected {count}x, found {n}x: {old[:80]}')
    src=src.replace(old,new)
rep("const KEY=window.TESTING?'deepshift-testing':'deepshift-next'","const KEY='deepshift-world'")
rep('<title>Deepshift v2</title>','<title>Deepshift V3</title>')
rep('<link rel="manifest" href="manifest.webmanifest">\n','')
rep('<meta name="apple-mobile-web-app-title" content="Deepshift v2">','<meta name="apple-mobile-web-app-title" content="Deepshift V3">')
rep("s.src='sfx.js?v=18'","s.src='sfx.js?v=3'")
rep("{f:'music/","{f:'../v2/music/",3)
line=re.search(r"setInterval\(save,4000\);addEventListener\('pagehide',save\);[^\n]*\n",src).group(0)
rep(line,'')
rep("addEventListener('resize',resize);\n",'')
rep("setTimeout(prebuild,700);addEventListener('resize',()=>setTimeout(prebuild,400));",'')
rep("if(window.TESTING||location.search.includes('test'))tMenu();\n",'')
# the miner: something that stands between his body and his head (o.mid), where his lamp is on the picture (o.lm), and a ball without the cap (o.nc)
rep("else{head(all);arm(0,front?.12:.3);lockOver(","else{if(o.mid)o.mid();head(all);arm(0,front?.12:.3);lockOver(")
rep("if(o.candle!==false&&!o.nc&&!q){lglow(","if(o.lm&&!q)o.lm(g.getTransform(),LX,LY);if(o.candle!==false&&!o.nc&&!q){lglow(")
rep("PT('face'+bc+st,[-.24,-.28,.4,.28],()=>faceArt(bc,st))},\n    front=()=>{if(ball)","PT('face'+bc+st,[-.24,-.28,.4,.28],()=>faceArt(bc,st));if(o.nc)PT('dome',[-.3,-.54,.36,.02],domeArt)},\n    front=()=>{if(ball)")
rep("ear();\n      g.save();g.translate(CAPX,CAPY);g.rotate(CAPR);PT('cap'+cap+lg","ear();if(o.nc){if(cap_>=.5)hand('tips',.03,-.425,.12,gl,1);return}\n      g.save();g.translate(CAPX,CAPY);g.rotate(CAPR);PT('cap'+cap+lg")
rep("window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});",own)
open('v3/index.html','w',encoding='utf-8').write(src)
print('v3/index.html',len(src),'bytes')
