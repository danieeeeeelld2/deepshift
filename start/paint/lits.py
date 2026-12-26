# What the game has to know of the great view's lights: view.sh prints them, this writes them down.
#   bash start/paint/view.sh <folder> 2 view_far view_mid view_pot | tee <folder>/view.log && python3 start/paint/lits.py <folder>/view.log
import sys,json,re
t=open(sys.argv[1]).read();L=json.loads(re.search(r'^W1LITS (.*)$',t,re.M).group(1));E=json.loads(re.search(r'^W1EYES (.*)$',t,re.M).group(1))
n=lambda v:('%.3f'%v).rstrip('0').rstrip('.').replace('-0.','-.').lstrip('0') or '0'
row=lambda a:'['+','.join(n(v) for v in a)+']'
o="/* the lights of the great view, one by one, as start/paint/view.js has placed them (made by start/paint/lits.py). w: windows [x, y, half width, half height, 1 when round, turn], l: lanterns [x, y, size], e: lights far off [x, y, size] */\nconst LITS={w:["+','.join(map(row,L['w']))+"],\n  l:["+','.join(map(row,L['l']))+"],\n  e:["+','.join(row(a[:3]) for a in E)+"]};\n"
open('start/src/0_lits.js','w').write(o);print(len(L['w']),'windows',len(L['l']),'lanterns',len(E),'far off',len(o),'bytes')
