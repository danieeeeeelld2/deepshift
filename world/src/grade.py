# grade.py: turns only the teal of the first region towards the green of moss (degrees), everything warm stays. usage: from grade import grade
import numpy as np
from PIL import Image
def _lin(c):return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
def _gam(c):c=np.clip(c,0,1);return np.where(c<=.0031308,c*12.92,1.055*c**(1/2.4)-.055)
M1=np.array([[.4122214708,.5363325363,.0514459929],[.2119034982,.6806995451,.1073969566],[.0883024619,.2817188376,.6299787005]])
M2=np.array([[.2104542553,.7936177850,-.0040720468],[1.9779984951,-2.4285922050,.4505937099],[.0259040371,.7827717662,-.8086757660]])
def grade(im,deg,lift=0,warm=0,box=None,sat=1.0,lo=150,hi=262,soft=26):
    a=np.asarray(im.convert('RGB'),float)/255
    out=[]
    for part in np.array_split(a,max(1,a.shape[0]//700)):
        L=_lin(part)@M1.T;L=np.cbrt(L);lab=L@M2.T
        h=np.degrees(np.arctan2(lab[...,2],lab[...,1]))%360;c=np.hypot(lab[...,1],lab[...,2])
        up=np.clip((h-(lo-soft))/soft,0,1);dn=np.clip(((hi+soft)-h)/soft,0,1);m=(up*up*(3-2*up))*(dn*dn*(3-2*dn))
        h2=np.radians(h-deg*m);c2=c*(1+(sat-1)*m)
        lab2=np.stack([lab[...,0]+lift*m,c2*np.cos(h2),c2*np.sin(h2)+warm*m],-1)
        l=lab2@np.linalg.inv(M2).T;rgb=_gam((l**3)@np.linalg.inv(M1).T);out.append(rgb)
    o=(np.clip(np.concatenate(out),0,1)*255+.5).astype('uint8');r=Image.fromarray(o)
    if box is not None:
        q=im.convert('RGB').copy();q.paste(r,(0,0),box);return q
    return r
