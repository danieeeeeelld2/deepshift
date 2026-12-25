# dusk.py: the shadow side of an evening is cool. Split toning: whatever is dark and far from the sun leans towards blue violet, the light keeps its gold
import numpy as np
from PIL import Image
from grade import _lin,_gam,M1,M2
def dusk(im,s,sun=(815,360),r0=230,r1=760,da=-.12,db=-1.0,lift=.0):
    a=np.asarray(im.convert('RGB'),float)/255;h,w,_=a.shape
    lab=np.cbrt(_lin(a)@M1.T)@M2.T;L=lab[...,0]
    y,x=np.mgrid[0:h,0:w];d=np.hypot(x-sun[0]*w/1170,(y-sun[1]*h/810)*1.0)*1170/w
    far=np.clip((d-r0)/(r1-r0),0,1);far=far*far*(3-2*far)
    dark=np.clip((.70-L)/(.70-.36),0,1);dark=dark*dark*(3-2*dark);ink=np.clip((L-.13)/.14,0,1)
    m=far*(.25+.75*dark)*(.35+.65*ink)
    # a yellow bird stays yellow
    hue=np.degrees(np.arctan2(lab[...,2],lab[...,1]));c=np.hypot(lab[...,1],lab[...,2]);yel=np.clip((hue-70)/20,0,1)*np.clip((c-.09)/.05,0,1);m=m*(1-yel)
    lab=lab.copy();lab[...,1]+=da*s*m;lab[...,2]+=db*s*m;lab[...,0]+=lift*m
    rgb=_gam(((lab@np.linalg.inv(M2).T)**3)@np.linalg.inv(M1).T)
    return Image.fromarray((np.clip(rgb,0,1)*255+.5).astype('uint8'))
