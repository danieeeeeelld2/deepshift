# on a wide screen the last panel of the story goes on to both sides as soft bands of sky, hills and earth (side5.webp); and the five small blurred pictures of the light (l1 to l5)
import os
from PIL import Image,ImageFilter
import numpy as np
D=os.environ.get('OUT','/tmp/world')+'/'
a=np.asarray(Image.open(D+'post5.webp').convert('RGB')).astype(float)[:,20:640]
m=np.median(a,1);k=np.hanning(31);k/=k.sum();p=np.pad(m,((15,15),(0,0)),'edge');s=np.stack([np.convolve(p[:,c],k,'valid') for c in range(3)],1)
Image.fromarray(np.repeat(s[:,None],8,1).round().astype('uint8')).save(D+'side5.webp',quality=90,method=6)
for i,(n,b) in enumerate([('hollow',(130,150,1120,1470)),('water',(300,0,907,810)),('evening',(330,0,937,810)),('eyes',(60,250,1110,1650)),('middle',(330,0,937,810))]):
    Image.open(D+n+'.webp').convert('RGB').crop(b).resize((210,280),Image.LANCZOS).filter(ImageFilter.GaussianBlur(9)).save(D+f'l{i+1}.webp',quality=80,method=6)
