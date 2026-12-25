# grades a picture and saves it as the page needs it
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from PIL import Image
from grade import grade
from dusk import dusk
import numpy as np
O=os.environ.get('OUT','/tmp/world')+'/'
G=dict(hollow=(40,1.06,.006),wash=(40,1.06,.006),wild=(34,1.18,.006),his=(34,1.12,.006),bucket=(36,1.08,.006),minute=(34,1.15,0),play=(40,1.06,.006),water=(-16,1.06,0))
Z={**{f'post{i}':(1170,744) for i in range(1,5)},'post5':(1170,1197),'minute':(1170,666),'night':(1170,1560),'play':(1170,2532)}
for n in sys.argv[1:]:
    a=Image.open(O+n+'.png').convert('RGB')
    if n in G:d,s,w=G[n];a=grade(a,d,sat=s,warm=w)
    if n=='evening':
        a=dusk(a.crop((0,0,1170,810)),.056)
    if n in Z and a.size!=Z[n]:a=a.resize(Z[n],Image.LANCZOS)
    a.save(O+n+'_g.png');a.save(O+n+'.webp',quality=84,method=6);print(n,a.size,os.path.getsize(O+n+'.webp')//1024,'KB')
