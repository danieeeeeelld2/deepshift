# python3 world/src/eve.py <folder>: the painted pictures of The Long Evening (PNG, from eve.sh) as webp into v2/eve
import sys,glob,os
from PIL import Image
f=sys.argv[1];T=0;os.makedirs('v2/eve',exist_ok=True)
for p in sorted(glob.glob(f+'/ev_*.png')):
    n=os.path.basename(p)[3:-4];im=Image.open(p).convert('RGBA')
    if n in('roof','near'):# they repeat side by side: the thin rim that the painter has laid along their two ends goes
        for x in range(3):im.paste(im.crop((3,0,4,im.height)),(x,0))
        for x in range(1,5):im.paste(im.crop((im.width-5,0,im.width-4,im.height)),(im.width-x,0))
    o='v2/eve/'+n+'.webp';im.save(o,'WEBP',quality=86,alpha_quality=92,method=6);T+=os.path.getsize(o)
print(T//1024,'KB')
