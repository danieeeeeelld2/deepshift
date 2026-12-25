# the map in its page size and the eight looks into it
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
import crops
S=os.environ.get('OUT','/tmp/world')+'/'
a=Image.open(S+'map_g.png').convert('RGB');U=a.width/crops.W
for k,(x,y,w) in crops.WIN.items():
    h=w*crops.H/crops.W;c=a.crop([round(v*U) for v in (x,y,x+w,y+h)]).resize((1170,round(1170*crops.H/crops.W)),Image.LANCZOS);c.save(S+f'm_{k}.webp',quality=82,method=6)
m=a.resize((2000,round(2000*crops.H/crops.W)),Image.LANCZOS);m.save(S+'map.webp',quality=80,method=6);print('map',m.size,os.path.getsize(S+'map.webp')//1024,'KB')
