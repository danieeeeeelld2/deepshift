# What to do with the pictures of start/tools/frames.js: look at every one of them, and let the computer say where something leaps.
#   python3 start/tools/frames.py sheet <folder> <out prefix> [step=2] [x0,y0,x1,y1] [cell width=130] [columns=12] [rows=6]   every picture in order, the time on each
#   python3 start/tools/frames.py jump  <folder> [n=24]    where a spot changes far more than in the pictures before and after it: something appears, vanishes or leaps. Worst first
#   python3 start/tools/frames.py light <folder> [n=14]    where the whole picture gets lighter or darker in one step
#   python3 start/tools/frames.py near  <out.jpg> <cell width> <folder:first picture:how many:step:x0,y0,x1,y1> ...   a few pictures side by side, large, one row for each
import os,sys
from PIL import Image,ImageDraw
A=sys.argv[1:]
def pics(d):return sorted(int(f[:6]) for f in os.listdir(d) if f.endswith('.jpg'))
def strip(d,F,box,cw,cols):
    ch=round(cw*(box[3]-box[1])/(box[2]-box[0]));o=Image.new('RGB',(cols*(cw+4)-4,((len(F)+cols-1)//cols)*(ch+4)-4),'white');dr=ImageDraw.Draw(o)
    for i,f in enumerate(F):
        p=f'{d}/{f:06d}.jpg'
        if not os.path.exists(p):continue
        x,y=(i%cols)*(cw+4),(i//cols)*(ch+4);o.paste(Image.open(p).convert('RGB').crop(box).resize((cw,ch),Image.LANCZOS),(x,y));dr.rectangle([x,y,x+36,y+11],fill='white');dr.text((x+2,y),f'{f/60:.2f}',fill='black')
    return o
def sheet(d,out,st='2',box='',cw='130',cols='12',rows='6'):
    P=pics(d);st,cw,cols,rows=int(st),int(cw),int(cols),int(rows);box=[int(v) for v in box.split(',')] if box else [0,0,*Image.open(f'{d}/{P[0]:06d}.jpg').size];F=P[::st];n=cols*rows
    for k in range(0,len(F),n):o=strip(d,F[k:k+n],box,cw,cols);p=f'{out}{k//n+1:02d}.jpg';o.save(p,quality=86);print(p,o.size,f'{F[k]/60:.2f}-{F[min(k+n,len(F))-1]/60:.2f}')
def near(out,cw,*R):
    L=[]
    for r in R:d,a,n,st,b=r.split(':');L.append(strip(d,[int(a)+i*int(st) for i in range(int(n))],[int(v) for v in b.split(',')],int(cw),int(n)))
    o=Image.new('RGB',(max(l.width for l in L),sum(l.height+4 for l in L)),'white');y=0
    for l in L:o.paste(l,(0,y));y+=l.height+4
    o.save(out,quality=90);print(out,o.size)
def small(d,F,w,h,how):
    import numpy as np
    return np.array([np.asarray(Image.open(f'{d}/{f:06d}.jpg').convert('L').resize((w,h),how),dtype=np.float32) for f in F])
def jump(d,n='24'):
    import numpy as np
    F=pics(d);W,H=Image.open(f'{d}/{F[0]:06d}.jpg').size;w,h=W//2//6*6,H//2//6*6;log=open(d+'/log.txt').read().split('\n');X=small(d,F,w,h,Image.BILINEAR);D=np.abs(np.diff(X,axis=0)).reshape(len(F)-1,h//6,6,w//6,6).mean((2,4));S=[]
    for i in range(len(D)):
        nb=np.concatenate([D[max(0,i-4):i],D[i+1:i+5]]);e=np.clip(D[i]-2.2*np.max(np.sort(nb,0)[:-1],0)-5,0,None);S.append((float(e.sum()),i+1,np.unravel_index(int(np.argmax(e)),e.shape),int((e>0).sum())))
    S.sort(reverse=True);out=[]
    for s,i,(y,x),c in S:
        if s<=0 or len(out)>=int(n):break
        if any(abs(i-o)<3 for o in out):continue
        out.append(i);print(f'{F[i]/60:6.2f}s  picture {F[i]:5d}  {s:8.1f}  spots {c:4d}  at x {x*12:4d} y {y*12:4d}   {log[i] if i<len(log) else ""}')
def light(d,n='14'):
    import numpy as np
    F=pics(d);G=small(d,F,13,28,Image.BOX);M=np.median(np.diff(G,axis=0).reshape(len(F)-1,-1),1)
    for i in np.argsort(-np.abs(M))[:int(n)]:print(f'{F[i+1]/60:6.2f}s  picture {F[i+1]:5d}  {M[i]:+.1f}   round it {" ".join(f"{v:+.1f}" for v in M[max(0,i-3):i+4])}')
{'sheet':sheet,'jump':jump,'light':light,'near':near}[A[0]](*A[1:])
