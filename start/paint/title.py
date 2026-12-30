# The title with the garden on top of it: lays the evening garden (land_x, land_xt, sky_x of land.js) under the opened earth (title_t, title_w of title.js) and writes start/art/title_*.webp
#   bash start/paint/look.sh <folder> 2 land_x land_xt sky_x && bash start/paint/title.sh <folder> 2 title_t title_w title_n1 title_n2 title_l && python3 start/paint/title.py <folder>
import sys,os
import numpy as np
from PIL import Image
f=sys.argv[1];q=int(sys.argv[2]) if len(sys.argv)>2 else 82
GT,Z=-4.3,1.278            # where the garden's path lies, and how much larger things are here
BOX={'title_t':(-7.8,-7.3,7.8,21.6),'title_w':(-30,-7.3,30,21.6)}
def load(n):return Image.open(f+'/'+n+'.png').convert('RGBA')
def lay(im,src,box,b,k):
    x0,y0,x1,y1=box;s=src.resize((round((x1-x0)*Z*k),round((y1-y0)*Z*k)),Image.LANCZOS);im.paste(s,(round((x0*Z-b[0])*k),round((y0*Z+GT-b[1])*k)),s)
for n,l in (('title_t','land_xt'),('title_w','land_x')):
    t=load(n);b=BOX[n];k=t.width/(b[2]-b[0]);im=Image.new('RGBA',t.size,(24,14,8,255))
    lay(im,load('sky_x'),(-24,-5,24,0),b,k)
    # the sun, as the garden draws it (SUN, sunA in 5_draw.js)
    sx,sy=(1.0*Z-b[0])*k,(-1.74*Z+GT-b[1])*k;r=.33*Z*k;A=np.asarray(im).astype(float);yy,xx=np.mgrid[0:t.height,0:t.width];d=np.hypot(xx-sx,yy-sy)
    a=np.interp(d,[r*.6,r*.6+.4*2.8*r,r*3.4],[.6,.22,0]);a=np.maximum(a,np.clip(r-d+.5,0,1));c=np.array([255,226,160.]);A[...,:3]=A[...,:3]*(1-a[...,None])+c*a[...,None]
    im=Image.fromarray(A.astype('uint8'),'RGBA')
    lay(im,load(l),{'land_xt':(-6.4,-2.6,6.4,.5),'land_x':(-24,-2.6,24,.5)}[l],b,k)
    im.alpha_composite(t);o='start/art/'+n+'.webp';im.convert('RGB').save(o,'WEBP',quality=q,method=6);print(n,im.size,os.path.getsize(o)//1024,'KB')
for n in('title_n1','title_n2','title_l'):
    o='start/art/'+n+'.webp';im=load(n);im.save(o,'WEBP',quality=80,alpha_quality=85,method=6);print(n,im.size,os.path.getsize(o)//1024,'KB')
