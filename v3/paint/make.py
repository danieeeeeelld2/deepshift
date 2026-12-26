# The painted garden for the page: takes the pictures of land.js (PNG, painted by look.sh) and writes them as webp into v3/art
#   bash v3/paint/look.sh <folder> 3 'land_t_*' 'land_w_*' 'sky_*' 'tree_*' 'pick_*' earth_t earth_w && python3 v3/paint/make.py <folder>
import sys,glob,os
from PIL import Image
f=sys.argv[1];q=int(sys.argv[2]) if len(sys.argv)>2 else 80;os.makedirs('v3/art',exist_ok=True);T=0
for p in sorted(glob.glob(f+'/*.png')):
    n=os.path.basename(p)[:-4];im=Image.open(p).convert('RGBA')
    sky=n.startswith('sky');im=im.convert('RGB') if sky else im
    o='v3/art/'+n+'.webp';im.save(o,'WEBP',**(dict(lossless=True) if sky else dict(quality=min(q,78),alpha_quality=70) if n=='view_lit' else dict(quality=q,alpha_quality=85)),method=6);T+=os.path.getsize(o);print(n,im.size,os.path.getsize(o)//1024,'KB')
print('all',T//1024,'KB')
