# The canary's three notes and the miner's fourth one, whistled by the same recorded flute as in the piece (dusk.py), each in a small file of its own for the game.
#   python3 pip.py <folder>      pip.mp3 (G A B, upward, short short long) and pip4.mp3 (the E above them, clear and long)
import sys,os,subprocess,numpy as np
sys.path.insert(0,'.')
from dusk import *
def clip(txt,T,vel,**k):
    p=Song(7); FL=band()['FL']; FL.pan=0; FL.gain=.34; FL.lp=5200; FL.send=.9
    p.say(FL,0,txt,vel,**k); y=p.m.render(rt=1.5,level=.9); a=np.abs(y).max(1); i=int(np.argmax(a>a.max()*.02)); y=y[max(0,i-200):i+int(T*SR)].mean(1); n=int(.35*SR); y[-n:]*=np.linspace(1,0,n)**2
    return y/np.abs(y).max()*.7
for n,t,T,d in (('pip','G5:1 A5:1 B5:4 r:6',2.1,[.95,1]),('pip4','E6:9 r:3',3.0,[1,.95])):
    y=clip(t,T,.62,dyn=d,end=1.); sf.write(f'out/{n}.wav',y,SR)
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'out/{n}.wav','-c:a','libmp3lame','-ar','32000','-q:a','4',f'{sys.argv[1]}/{n}.mp3'],check=True)
    w=np.abs(np.fft.rfft(y*np.hanning(len(y)))); f=np.fft.rfftfreq(len(y),1/SR); print(n,len(y)/SR,'loudest',round(f[w.argmax()],1),'2-6k %.1f%%'%(100*(w[(f>2000)&(f<6000)]**2).sum()/(w**2).sum()))
