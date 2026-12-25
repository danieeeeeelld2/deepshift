# the eight looks into the map: windows in units (x0, y0, width), all with the map's own proportions
import sys
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
W,H=33.3,46.5
WIN=dict(crack=(8.0,10.4,9.4),hall=(10.6,13.0,14.0),glow=(7.0,1.9,12.2),nest=(0,4.4,9.6),bakery=(0,15.4,9.4),museum=(21.4,11.0,9.4),queue=(11.9,26.6,12.0),bed=(22.4,27.9,10.9))
if __name__=='__main__':
    src,out,w=sys.argv[1],sys.argv[2],int(sys.argv[3]);a=Image.open(src).convert('RGB');U=a.width/W
    for k,(x,y,ww) in WIN.items():
        hh=ww*H/W;print(k,round(x+ww,2),round(y+hh,2))
        c=a.crop([round(v*U) for v in (x,y,x+ww,y+hh)]).resize((w,round(w*H/W)),Image.LANCZOS)
        c.save(f'{out}/{k}.'+(sys.argv[4] if len(sys.argv)>4 else 'png'),**({'quality':82,'method':6} if len(sys.argv)>4 else {}))
