# Builds active/index.html: v2's page (art kit, miner, creatures, World 1 floor) with v2's own game switched off
# and the active-combat prototype (active/act.js, and its build screen active/bench.js) booted in its place. Run from the repo root: python3 active/build.py
import re,sys
src=open('v2/index.html',encoding='utf-8').read()
act=open('active/bench.js',encoding='utf-8').read()+'\n'+open(sys.argv[1] if len(sys.argv)>1 else 'active/act.js',encoding='utf-8').read()
def rep(old,new,count=1):
    global src
    n=src.count(old)
    if n!=count: sys.exit(f'expected {count}x, found {n}x: {old[:80]}')
    src=src.replace(old,new)
rep("const KEY=window.TESTING?'deepshift-testing':'deepshift-next'","const KEY='deepshift-active'")
rep('<title>Deepshift v2</title>','<title>Deepshift: active combat</title>')
rep('<link rel="manifest" href="manifest.webmanifest">\n','')
rep('<meta name="apple-mobile-web-app-title" content="Deepshift v2">','<meta name="apple-mobile-web-app-title" content="Deepshift Active">')
rep("s.src='sfx.js?v=10'","s.src='../v2/sfx.js?v=10'")
rep("{f:'music/","{f:'../v2/music/",3)
# v2's autosave, away-pay and sprite prebuild never run here
line=re.search(r"setInterval\(save,4000\);addEventListener\('pagehide',save\);[^\n]*\n",src).group(0)
rep(line,'')
rep("setTimeout(prebuild,700);addEventListener('resize',()=>setTimeout(prebuild,400));",'')
rep("if(window.TESTING||location.search.includes('test'))tMenu();\n",'')
rep("window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});",act.strip())
open('active/index.html','w',encoding='utf-8').write(src)
print('active/index.html',len(src),'bytes')
