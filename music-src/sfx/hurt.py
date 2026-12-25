# The miner is hit: four takes for an ordinary blow (oof, ugh, ow, egh), two for a heavy one. (Daniel, 25 December 2026: a better sound when he gets hurt.)
# One old man, made of the recorded voice of one man (Male01 of the pack): the low groans and single syllables of his laugh, which lie at 110 to 310 Hz.
# (His cries of pain lie at 400 to 580 Hz: brought down to an old man's pitch they sound worked on. His one effort grunt breaks up into falsetto at the end.) Nothing is synthesised: every sample comes from a recording.
#  0 the blow: fist, boot leather and coat, one round thump; it comes first, and the air it knocks out of him comes 30 to 50 ms later
#  1 the pitch: the recording runs slower or faster from moment to moment, until its own pitch (SRC, measured) lies where the old man's is (f0)
#  2 the length: whole periods are left out or repeated where it is too long or too short (overlap and add, at the place that fits best), so the roughness stays real
#  3 the mouth: the shape of the spectrum is taken off and the shape of the word he says is put on (F1 to F4, moving), like a mouth of another size
#  4 the breath of the blow: how fast it comes and how it dies away
# mk.py calls ordinary() and heavy(), levels them and holds them to the ear's limits like every other sound.
import numpy as np
from scipy.signal import butter,sosfilt
from scipy.ndimage import uniform_filter1d,gaussian_filter1d
from mk import o,N,mix,load,SR
def pts(P,x,log=0):
    """a curve through a few points (x, value)"""
    P=sorted(P);X=np.array([p[0] for p in P],float);Y=np.array([p[1] for p in P],float);r=np.interp(x,X,np.log(Y) if log else Y);return np.exp(r) if log else r
def slide(y,src,f0,a,b,dur):
    """1 and 2: y from a to b, its pitch src [(seconds in the recording, Hz)] becomes f0 [(seconds in the take, Hz)], and it lasts dur"""
    n=int((b-a)*SR);s=np.arange(n)/SR;r=pts(f0,s/(b-a)*dur,1)/pts(src,a+s,1)      # r: how much slower it runs at each place
    z=np.concatenate([[0],np.cumsum(1/r)[:-1]]);m=int(z[-1]);x=np.interp(a*SR+np.interp(np.arange(m),z,np.arange(n)),np.arange(len(y)),y)
    M=int(dur*SR);H=int(.011*SR);w=2*H;win=np.hanning(w+1)[:w];S=int(.0065*SR);out=np.zeros(M+4*w);x=np.concatenate([np.zeros(w),x,np.zeros(4*w+S)]);k=0;p=None
    while k*H<M:
        want=int(np.interp(k*H/SR/dur*n,np.arange(n),z))+w//2          # where in the slowed recording this moment lies
        if p is None:c=want
        else:
            ref=x[p+H:p+H+w];lo=max(0,want-S);cand=x[lo:lo+2*S+w];cc=np.correlate(cand,ref,'valid');en=np.sqrt(np.convolve(cand**2,np.ones(w),'valid')+1e-9);c=lo+int(np.argmax(cc/en))
        g=x[c:c+w];out[k*H:k*H+len(g)]+=g*win[:len(g)];p=c;k+=1
    return out[H:H+M]
def firm(y,f0,k):
    """how much gravel: where only every second beat of the voice is strong he sounds an octave too low, like an orc; each beat is averaged with the one before and the one after it (k: how much)"""
    n=len(y);H=int(.004*SR);t=np.arange(0,n,H);T0=SR/pts(f0,t/SR,1);w=int(.02*SR);z=np.concatenate([np.zeros(3*w),y,np.zeros(4*w)]);Q=[]
    for c,b in zip(t,T0):
        a=c+3*w-w//2;r=z[a:a+w];L=np.arange(int(b*.85),int(b*1.18));s=np.array([r@z[a-l:a-l+w]+r@z[a+l:a+l+w] for l in L])/((r@r)*2+1e-6)-.6*np.abs(np.log(L/b));Q.append(L[int(np.argmax(s))])
    q=np.interp(np.arange(n),t,gaussian_filter1d(np.array(Q,float),2.5));i=np.arange(n);return (1-k)*y+k*(.5*y+.25*np.interp(i-q,i,y,0,0)+.25*np.interp(i+q,i,y,0,0))
def lips(q,F,B,lev,air):
    """the shape a mouth gives (dB): one resonance for each formant (B: how wide, lev: how strong, dB), the chest under them and a little air over them"""
    P=10**-.6/(1+((q-170)/170)**2)+10**((lev[3]+air)/10)/(1+((q-4300)/900)**2)
    for f,b,l in zip(F,B,lev):P=P+10**(l/10)/(1+((q-f)/(b/2))**2)
    return 10*np.log10(P)-6*np.log2(1+(75/np.maximum(q,20))**2)
def mouth(y,vow,f0=150,lev=(0,-3,-11,-17),B=(100,125,210,320),own=.2,up=26,air=-12):
    """3: vow [(seconds, F1, F2, F3, F4, how far the mouth is shut: dB off F2 to F4)]; own: how much of the recording's own colour stays"""
    n=1024;h=128;w=np.hanning(n+1)[:n];pad=np.concatenate([np.zeros(n),y,np.zeros(n*2)]);q=np.fft.rfftfreq(n*2,1/SR);out=np.zeros(len(pad)+n);nor=np.zeros(len(pad)+n);bw=q[1];K=range(0,len(pad)-n,h)
    X=np.array([np.fft.rfft(pad[k:k+n]*w,n*2) for k in K]);t=np.clip([(k+n/2-n)/SR for k in K],vow[0][0],vow[-1][0])
    P=gaussian_filter1d(np.abs(X)**2,2.2,axis=0);sm=max(3,int(f0*1.15/bw)|1);E=uniform_filter1d(uniform_filter1d(P,sm,axis=1),max(3,sm//2|1),axis=1);E=10*np.log10(E+1e-12);E=np.maximum(E,E.max(1,keepdims=True)-46)      # its own shape, without the single overtones
    FF=np.array([pts([(p[0],p[i]) for p in vow],t,1) for i in range(1,5)]).T;shut=pts([(p[0],p[5] if len(p)>5 else 0) for p in vow],t)
    M=np.array([lips(q,f,B,(lev[0],lev[1]+s,lev[2]+s,lev[3]+s),air) for f,s in zip(FF,shut)]);G=(M-E)*(1-own)
    b=(q>200)&(q<3000);G-=(10*np.log10((P[:,b]*10**(G[:,b]/10)).sum(1)+1e-14)-10*np.log10(P[:,b].sum(1)+1e-14))[:,None];G=np.minimum(G,up)      # as loud after it as before, in every moment
    for i,k in enumerate(K):g=np.fft.irfft(X[i]*10**(G[i]/20))[:n]*w;out[k:k+n]+=g;nor[k:k+n]+=w*w
    return (out/np.maximum(nor,1e-3))[n:n+len(y)]
def swell(y,amp):
    """4: amp [(seconds, dB)]: the slow rise and fall is his, the fast flutter of the recording stays"""
    s=int(.03*SR);w=np.hanning(s);e=np.sqrt(np.convolve(y*y,w/w.sum(),'same'))+1e-5*np.abs(y).max();e=np.maximum(e,e.max()*.03);return y*e.max()/e*10**(pts(amp,np.arange(len(y))/SR)/20)
def ends(y,a=.004,b=.004):i,j=int(a*SR),int(b*SR);y[:i]*=np.linspace(0,1,i);y[-j:]*=np.linspace(1,0,j);return y
def pk(y):return y/(np.abs(y).max()+1e-9)
def lay(y,at,g):return np.concatenate([np.zeros(int(at*SR)),pk(y)*10**(g/20)])
# the recordings, and the pitch in each of them (seconds, Hz), measured
SRC={'hah':('VOXLaff_Male01Laugh_OS_01',[(.5,215),(.51,257),(.52,281),(.54,302),(.57,317),(.59,300),(.6,286),(.61,280),(.62,262),(.63,245),(.64,220)]),
 'aah':('VOXLaff_Male01Laugh_OS_01',[(.71,180),(.73,241),(.75,256),(.79,270),(.86,276),(.90,263),(.94,254),(.98,234),(1.04,217),(1.08,202),(1.12,186),(1.16,169),(1.18,159),(1.2,146),(1.22,133)]),
 'ha':('VOXLaff_Male01Laugh_OS_02',[(.41,190),(.42,236),(.43,258),(.45,272),(.48,268),(.5,245),(.51,213),(.52,175),(.55,180),(.57,178),(.59,193),(.61,217),(.63,220),(.65,212),(.66,201),(.67,175),(.69,156)]),
 'aw':('VOXMale_Male01Death_OS_01',[(0,132),(.05,137),(.1,137),(.14,133),(.2,121),(.27,110),(.33,102),(.42,87)]),
 'ah':('VOXMale_Male01Death_OS_02',[(0,131),(.1,127),(.17,122),(.27,114),(.36,111),(.42,105),(.5,98)])}
def voice(k,a,b,dur,f0,vow,amp,at=0,g=0,lev=(0,-3,-12,-19),fm=.5,**kw):
    f,src=SRC[k];y=firm(slide(load('o:'+f)[0],src,f0,a,b,dur),f0,fm);y=pk(swell(mouth(y,vow,np.mean([p[1] for p in f0]),lev,**kw),amp))
    return lay(ends(sosfilt(butter(1,3400,'lp',fs=SR,output='sos'),y)),at,g)
def breath(a,dur,vow,amp,at=0,g=0,lev=(-2,0,-4,-7),hp=350,lp=3600,air=-12):
    y=load('o:HMNBrth_MaleBreathing_OS_01')[0][int(a*SR):int((a+dur)*SR)];y=swell(mouth(y,vow,300,lev,(260,300,400,500),.35,air=air),amp)
    for f,t in ((hp,'hp'),(lp,'lp')):y=sosfilt(butter(2,f,t,fs=SR,output='sos'),y)
    return lay(ends(y,.008,.008),at,g)
def loud(y,lo,hi=0,w=.03):
    y=sosfilt(butter(2,lo,'hp',fs=SR,output='sos'),y);y=sosfilt(butter(2,hi,'lp',fs=SR,output='sos'),y) if hi else y;w=int(w*SR);return np.sqrt(np.convolve(y*y,np.ones(w)/w,'same').max())
def hit(v,deep,coat,gd,gc,*rest):
    """v: his voice and breath · deep: the round part of the thump, gd dB against the voice on headphones · coat: the struck coat, gc dB against it on a phone's speaker · rest: laid in as they are"""
    D=mix(*deep);C=mix(*coat);C=sosfilt(butter(2,300,'hp',fs=SR,output='sos'),C);return mix(v,D*loud(v,90)/loud(D,60,300)*10**(gd/20),C*loud(v,380)/loud(C,380)*10**(gc/20),*rest)
canvas=lambda r=.8,g=0,**k:o('OBJBag_CanvasCaseDrop_OS_01',**{**dict(d=.13,r=r,lp=2200,g=g,fo=.07),**k})                     # the coat that is struck: the part of the blow a phone can play
fist=lambda i,r=.95,g=0,h='Regular',**k:o(N('FGHTImpt_Punch'+h,i),**{**dict(d=.12,r=r,lp=900,g=g,fo=.06),**k})
kick=lambda i,r=.78,g=0,**k:o(N('FGHTImpt_Kick',i),**{**dict(d=.15,r=r,lp=420,g=g,fo=.08),**k})                              # the round, deep part
rustle=lambda i,a,g,**k:o(N('CLOTHMvmt_ClothingMovement',i),a,**{**dict(d=.16,r=.8,lp=2200,hp=250,g=g,fi=.01,fo=.1),**k})     # and the coat settles
F_=[(0,430,1200,2300,3400),(.4,420,1300,2400,3400)];FF=dict(lev=(-14,-6,0,0),hp=900,lp=7000,air=0)      # the f of an oof: air between lip and beard, the same all the way up
def ordinary():
    t={}
    # Oof! the lips close round the o, the pitch drops, the last air goes out through the beard
    t['1_oof']=hit(mix(voice('aah',.895,1.165,.265,[(0,162),(.045,182),(.11,160),(.19,122),(.265,102)],[(0,490,1040,2280,3250),(.07,470,970,2260,3250),(.14,420,890,2230,3200),(.22,365,820,2200,3200)],[(0,-20),(.03,-2),(.055,0),(.13,-1.5),(.18,-6),(.225,-15),(.265,-30)],at=.012,lev=(0,-6,-15,-21),fm=.5),
        breath(.62,.17,F_,[(0,-22),(.04,0),(.09,-2),(.17,-28)],at=.2,g=-12,**FF)),[fist(2),kick(1)],[canvas()],-3.5,-5)
    # Ugh! low and hoarse, open, cut off in the throat
    t['2_ugh']=hit(mix(voice('aw',.005,.235,.235,[(0,136),(.05,158),(.12,136),(.235,98)],[(0,640,1230,2400,3300),(.08,680,1220,2400,3300),(.15,640,1240,2300,3300),(.21,480,1480,2080,3250)],[(0,-20),(.028,-1),(.05,0),(.14,-2),(.19,-6),(.23,-30)],at=.01,lev=(0,-1,-12,-20),fm=.6),
        breath(.70,.1,[(0,520,1450,2150,3300),(.1,480,1400,2200,3300)],[(0,-20),(.018,0),(.05,-6),(.1,-28)],at=.232,g=-16)),[fist(3,.9),kick(2,.84)],[canvas(.72)],-2,-5)
    # Ow! up and down again, wide open and then shut: indignant
    t['4_ow']=hit(voice('hah',.512,.632,.305,[(0,146),(.09,194),(.145,182),(.215,132),(.305,98)],[(0,710,1400,2420,3300),(.09,750,1330,2400,3300),(.175,620,1040,2300,3250),(.255,430,830,2250,3200)],[(0,-20),(.035,-2),(.065,0),(.165,-1),(.23,-5),(.275,-13),(.305,-30)],at=.012,fm=.6),
        [fist(4),kick(4,.8)],[canvas(.76)],-2,-5)
    # Egh! the shortest: teeth nearly shut, spat out
    t['5_egh']=hit(mix(voice('ha',.412,.525,.165,[(0,152),(.035,170),(.085,152),(.165,114)],[(0,530,1620,2400,3350),(.07,540,1640,2400,3350),(.12,500,1660,2350,3300),(.16,420,1790,2250,3300)],[(0,-18),(.022,-1),(.04,0),(.09,-2),(.13,-8),(.16,-30)],at=.01,fm=.7),
        breath(.72,.09,[(0,480,1600,2250,3300),(.09,460,1500,2300,3300)],[(0,-20),(.018,0),(.05,-6),(.09,-28)],at=.16,g=-15)),[fist(5,.9),kick(5,.9)],[canvas(.9)],-3.5,-6)
    return list(t.values())
def heavy():
    t={}
    # heavy: Ooof-fff, all the air is knocked out of him
    t['H1_ooof']=hit(mix(voice('aah',.735,1.215,.43,[(0,136),(.055,176),(.12,164),(.25,118),(.36,98),(.43,88)],[(0,590,1130,2300,3250),(.09,570,1070,2300,3250),(.2,460,920,2250,3200),(.32,410,850,2200,3200),(.43,390,830,2200,3200)],[(0,-20),(.035,-2),(.08,0),(.21,-2),(.3,-6),(.36,-14),(.43,-30)],at=.02,lev=(0,-4.5,-14,-20),fm=.7),
        breath(.60,.34,F_,[(0,-24),(.07,0),(.15,-3),(.34,-30)],at=.31,g=-11,lev=(-10,-4,0,-1),hp=700,lp=6000,air=0)),
        [fist(2,.8,h='Harder',d=.24,lp=1500,fo=.14),kick(1,.6,d=.24,fo=.14)],[canvas(.62,d=.2)],1.5,-3.5,rustle(1,.2,-13,at=.03))
    # heavy: Uugh ... uh: the blow, and then the weight of him settling after it
    t['H2_uugh']=hit(mix(voice('ah',.035,.37,.33,[(0,124),(.05,150),(.11,138),(.21,108),(.33,86)],[(0,650,1200,2350,3300),(.1,690,1190,2300,3300),(.24,630,1230,2250,3300),(.31,490,1450,2080,3250)],[(0,-20),(.03,-1),(.06,0),(.18,-2),(.26,-7),(.32,-30)],at=.018,lev=(0,-1,-13,-20),fm=.5),
        breath(.62,.1,[(0,560,1350,2200,3300),(.1,560,1250,2300,3300)],[(0,-20),(.03,0),(.1,-26)],at=.33,g=-14),
        voice('ha',.565,.692,.17,[(0,102),(.04,116),(.1,104),(.17,92)],[(0,520,1180,2300,3300),(.17,440,1080,2200,3300)],[(0,-20),(.04,0),(.09,-3),(.165,-28)],at=.415,g=-9)),
        [fist(3,.76,h='Harder',d=.24,lp=1500,fo=.14),kick(2,.6,d=.24,fo=.14)],[canvas(.58,d=.2)],1.5,-3.5,rustle(3,.2,-13,at=.03))
    return list(t.values())
