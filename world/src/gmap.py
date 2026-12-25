# the map in its colours: the hall and its well go to moss green, the river to a colder blue, all the rest stays
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from grade import grade
from PIL import Image,ImageFilter,ImageDraw
import numpy as np
Image.MAX_IMAGE_PIXELS=None
src,dst=sys.argv[1],sys.argv[2]
a=Image.open(src).convert('RGB');U=a.width/33.3
def mask(boxes,soft):
    w,h=a.width//8,a.height//8;m=Image.new('L',(w,h),0);d=ImageDraw.Draw(m)
    for x0,y0,x1,y1 in boxes:d.rectangle([x0*U/8,y0*U/8,x1*U/8,y1*U/8],fill=255)
    return m.filter(ImageFilter.GaussianBlur(soft*U/8)).resize(a.size,Image.BILINEAR)
def part(im,box,fn,boxes,soft):
    b=[int(v*U) for v in box];c=im.crop(b);n=fn(c);m=mask(boxes,soft).crop(b);im.paste(Image.composite(n,c,m),b[:2])
hall=[(7.0,13.2,22.9,27.6),(14.2,5.5,15.9,14),(9.6,4.0,12.0,13.6)]
part(a,(6,3.6,24,31),lambda c:grade(c,40,sat=1.06,warm=.006,lo=150,hi=258,soft=24),hall,.22)
part(a,(0,38.5,33.3,46.5),lambda c:grade(c,-14,sat=1.05,lo=150,hi=258,soft=24),[(-2,40.4,36,50)],.4)
a.save(dst);print(a.size)
