# The town's mole speaks his own language (Daniel, 25 December 2026): one short sound for every syllable he can say (TALK is their order; v2/index.html looks them up in MVO).
# Real recordings only. A cat before its dinner gives him most of his voice; a hen, a puppy's whimper and a small dog that asks for something under its breath join in for the lower syllables, the end of a yap
# and the cat he has always squeaked with for the high ones. Pigs by a river give him his r and his snuffles, a breath between lip and tooth his f. As with the miner (hurt.py) the recording is brought to his pitch and to the length of the syllable,
# and every one keeps the little hop an animal's call has: up, and down again. Then comes the mouth, and it is a mole's: a muzzle as small as his has one resonance that counts, low while it is
# shut (m, n, b), higher the wider it opens (u, o, a).
# Nothing of his voice lies under 300 Hz (a low hum sounds like something else) and nothing is loud above 3 kHz.
import numpy as np
from scipy.signal import butter,sosfilt
from scipy.ndimage import gaussian_filter1d
from mk import o,e,mix,load,SR,gl
from hurt import slide,mouth,swell,ends,lay,pk,pts
DA='o:ANMLDog_DogAttention_OS_01';BU='e:2-114587-A-0';YA='e:5-9032-A-0'
# the calls, and the pitch in each of them (seconds, Hz), measured
SRC={'d3':(DA,[(.55,364),(.57,410),(.59,455),(.61,508),(.63,534),(.65,536),(.67,486),(.69,400),(.72,382),(.75,340)],.545,.755),
 'd4':(DA,[(.82,300),(.84,385),(.86,433),(.88,486),(.9,505),(.92,507),(.94,462),(.96,400),(.98,385),(1.,310),(1.04,270)],.82,1.04),
 'c1':('e:4-149940-A-5',[(3.6,390),(3.63,395),(3.66,494),(3.69,451),(3.72,422),(3.75,455),(3.78,453),(3.81,405),(3.84,382),(3.9,383),(3.96,381),(4.02,380),(4.08,390)],3.61,4.095),
 'c2':('e:4-149940-A-5',[(1.28,651),(1.31,618),(1.34,594),(1.37,610),(1.4,598),(1.46,596),(1.52,577),(1.58,561),(1.64,553),(1.67,541),(1.73,562),(1.79,484)],1.29,1.78),
 'b1':(BU,[(2.805,1240),(2.82,1136),(2.84,1070),(2.86,1036),(2.89,996),(2.91,990),(2.925,1170)],2.808,2.925),
 'y2':(YA,[(.81,1250),(.83,1452),(.85,1700),(.87,2000),(.885,2143),(.9,1932),(.91,1712),(.93,1500)],.812,.935),
 'y3':(YA,[(1.82,1180),(1.84,1325),(1.86,1505),(1.88,1720),(1.9,2071),(1.915,2137),(1.93,1521),(1.95,1200)],1.822,1.952),
 'h1':('e:4-232495-A-6',[(1.18,696),(1.2,700),(1.22,712),(1.24,688),(1.26,654),(1.28,634),(1.3,622),(1.32,606),(1.34,596),(1.36,595),(1.38,605),(1.4,624),(1.42,580)],1.18,1.425),
 'w2':('e:4-133047-C-5',[(1.48,573),(1.6,579),(1.72,572),(1.84,559),(1.96,565),(2.08,557),(2.2,588)],1.5,2.2)}
# the mouth: how high its one resonance lies, a second far above it, how far it is shut (dB)
A,O,U,I=(1250,2700,3900,5200,0),(930,2500,3700,5000,-3),(680,2300,3500,5000,-7),(1500,2900,4100,5300,-2)
M,N,R_=(430,1900,3300,4800,-20),(470,2100,3300,4800,-17),(760,2200,3500,5000,-7)
HOP=[(0,.8),(.38,1.13),(1,.72)];DOWN=[(0,1.02),(.2,1.1),(1,.68)];LIFT=[(0,.84),(.5,1.1),(1,.96)];ASK=[(0,.9),(.3,.94),(1,1.5)]
# how loud: OP a syllable that opens at once, HUM one that begins with his mouth shut, SH one that ends with it
OP=[(0,-24),(.1,-3),(.2,0),(.6,-2),(1,-28)];HUM=[(0,-22),(.12,-9),(.32,0),(.65,-2),(1,-28)];SH=[(0,-24),(.12,-3),(.24,0),(.58,-2),(.74,-10),(1,-30)]
def roll(y,a,b,rate=27,deep=.85,seed=1):
    """rr: between a and b the voice comes in beats, none quite like the one before"""
    n=len(y);t=np.arange(n)/SR;r=np.random.RandomState(seed);w=rate*(1+.09*np.interp(t,np.linspace(0,n/SR,9),r.randn(9)));ph=2*np.pi*np.cumsum(w)/SR
    g=(.5-.5*np.cos(ph))**1.3;k=np.clip((t-a)/.02,0,1)*np.clip((b-t)/.025,0,1);return y*(1-deep*k*(1-g))
def say(k,dur,f0,arc,vow,amp,at=0,g=0,own=.5,hop=1.,wob=.03,br=-99,lev=(0,-13,-24,-34),B=(330,520,700,900)):
    """k: whose call · f0: how high, Hz · arc [(how far through, times f0)] · vow [(how far through, mouth)] · amp [(how far through, dB)] · own: how much of the caller's own colour stays"""
    f,src,a0,b0=SRC[k];T=np.arange(0,dur+.002,.002);r=np.random.RandomState(int(f0*7+dur*999)%9999)
    F=list(zip(T,f0*np.exp(gaussian_filter1d(np.log(1+(pts(arc,T/dur)-1)*hop),dur*55,mode='nearest')+wob*3*gaussian_filter1d(r.randn(len(T)),3.2))))
    b=b0 if k[0] in 'dyb' else min(b0,a0+max(.09,dur*f0/np.mean([p[1] for p in src])*1.05))
    y=slide(load(f)[0],src,F,a0,b,dur);y=mouth(y,[(t*dur,*v) for t,v in vow],f0,lev,B,own,up=14,air=-30);y=pk(swell(y,[(t*dur,d) for t,d in amp]))
    if br>-40:n=len(y);w=load('e:4-205526-A-23')[0];i=int((.88+.13*r.rand())*SR);w=mouth(np.tile(w[i:i+int(.3*SR)],8)[:n],[(t*dur,*v) for t,v in vow],300,(-3,-3,-8,-14),(500,700,900,1100),.35,air=-16);w=pk(swell(w,[(t*dur,d) for t,d in amp]));y=y+w*np.sqrt((y*y).mean()/(w*w).mean())*10**(br/20)
    y=sosfilt(butter(3,3200,'lp',fs=SR,output='sos'),y);y=sosfilt(butter(2,280,'hp',fs=SR,output='sos'),y);return lay(ends(y,.005,.012),at,g)
puff=lambda d=.07,r=1.25,g=-13,at=0,a=.36,**k:e('5-234335-A-23',a,**{**dict(d=d*r,r=r,hp=1100,lp=4600,fi=.02,fo=d*.5,g=g,at=at),**k})         # f: air between his lip and his one tooth
PIG={'a':('4-147240-B-2',2.8,.26),'b':('4-147240-A-2',4.18,.3),'c':('5-127990-A-2',3.48,.35),'d':('4-147240-B-2',1.78,.16),'f':('5-127990-A-2',2.34,.21),'g':('4-147240-B-2',1.5,.22)}
pig=lambda k,r=1.4,d=.2,g=0,at=0,hp=380,lp=3000,**q:e(PIG[k][0],PIG[k][1],**{**dict(d=min(PIG[k][2],d*r),r=r,hp=hp,lp=lp,g=g,at=at,fi=.012*r,fo=.05*r),**q})      # the rattle in a small snout
AIR={'a':('2-95567-A-23',.62),'b':('3-108160-A-23',.2),'d':('5-234335-A-23',1.67)}
sniff=lambda k,r=1.15,d=.1,g=0,at=0:e(*AIR[k],d=d*r,r=r,hp=600,lp=4200,fi=.025*r,fo=.05*r,g=g,at=at)            # a short breath in through his nose
# every syllable: whose call, how long, how high, its hop, what the mouth does, how loud · f: a breath of f before it · rr: from, to, how fast, how deep the voice flutters · pg: the snout's rattle with it
SY={'mim':dict(k='y3',dur=.15,f0=880,arc=LIFT,hop=1.2,wob=.035,own=.4,br=-16,vow=[(0,M),(.2,M),(.36,I),(.62,I),(.8,M),(1,M)],amp=HUM),
 'mu':dict(k='h1',dur=.132,f0=396,arc=LIFT,hop=.6,wob=.035,own=.65,vow=[(0,M),(.18,M),(.4,U),(1,U)],amp=HUM,pg=('a',1.4,.15,-6,.06)),
 'bur':dict(k='c2',dur=.18,f0=470,arc=DOWN,hop=.9,wob=.035,own=.65,vow=[(0,M),(.08,U),(.45,U),(.65,R_),(1,R_)],amp=OP,rr=(.08,.19,31,.85),pg=('c',1.7,.16,-9,.06)),
 'bo':dict(k='h1',dur=.17,f0=410,arc=DOWN,hop=.6,wob=.02,own=.65,vow=[(0,M),(.1,O),(.6,O),(1,U)],amp=OP,pg=('a',1.7,.08,-6,0)),
 'grub':dict(k='b1',dur=.17,f0=740,arc=DOWN,hop=.9,wob=.035,own=.65,vow=[(0,R_),(.25,R_),(.45,U),(.75,U),(.95,M)],amp=SH,rr=(0,.08,28,.55),pg=('b',1.4,.13,2,0)),
 'ba':dict(k='c2',dur=.116,f0=440,arc=LIFT,hop=.6,wob=.02,own=.7,vow=[(0,M),(.1,A),(.65,A),(1,O)],amp=OP,pg=('a',1.1,.15,-6,.03)),
 'bi':dict(k='y2',dur=.157,f0=1070,arc=LIFT,hop=1.2,wob=.035,own=.65,vow=[(0,M),(.12,I),(1,I)],amp=OP),
 'mi':dict(k='y3',dur=.136,f0=900,arc=LIFT,hop=1.2,wob=.02,own=.25,br=-16,vow=[(0,M),(.18,M),(.4,I),(1,I)],amp=HUM),
 'rum':dict(k='h1',dur=.196,f0=440,arc=DOWN,hop=.9,wob=.02,own=.7,vow=[(0,R_),(.2,R_),(.36,U),(.58,U),(.76,M),(1,M)],amp=SH,rr=(0,.08,28,.3),pg=('f',1.1,.13,-9,0)),
 'ur':dict(k='c2',dur=.136,f0=476,arc=HOP,hop=.6,wob=.02,own=.4,vow=[(0,U),(.35,U),(.6,R_),(1,R_)],amp=OP,rr=(.06,.17,24,.85),pg=('a',1.1,.16,-5,.04)),
 'ro':dict(k='c2',dur=.2,f0=396,arc=HOP,hop=1.2,wob=.02,own=.6,vow=[(0,R_),(.22,R_),(.4,O),(.7,O),(1,U)],amp=OP,rr=(0,.075,28,.85)),
 'frimm':dict(k='w2',dur=.2,f0=1140,arc=HOP,hop=.6,wob=.035,own=.7,br=-20,vow=[(0,R_),(.18,R_),(.32,I),(.56,I),(.74,M),(1,M)],amp=SH,f=(.065,1.3,-9,.04),rr=(.04,.1,24,.3)),
 'fum':dict(k='c2',dur=.16,f0=396,arc=HOP,hop=.6,wob=.02,own=.65,vow=[(0,U),(.48,U),(.7,M),(1,M)],amp=SH,f=(.065,1.2,-9,.045)),
 'mur':dict(k='c2',dur=.19,f0=360,arc=DOWN,hop=1.2,wob=.03,own=.65,vow=[(0,M),(.16,M),(.34,U),(.55,U),(.72,R_),(1,R_)],amp=HUM,rr=(.1,.2,28,.3)),
 'nom':dict(k='c2',dur=.178,f0=430,arc=HOP,own=.65,vow=[(0,N),(.14,N),(.32,O),(.56,O),(.74,M),(1,M)],amp=[(0,-22),(.12,-8),(.3,0),(.55,-1),(.74,-9),(1,-30)]),
 'fa':dict(k='c2',dur=.149,f0=442,arc=DOWN,hop=.6,wob=.02,own=.7,vow=[(0,O),(.15,A),(.7,A),(1,O)],amp=OP,f=(.065,1.25,-9,.045)),
 'fi':dict(k='y2',dur=.13,f0=940,arc=HOP,wob=.035,br=-16,vow=[(0,I),(1,I)],amp=OP,f=(.055,1.35,-9,.04)),
 'ib':dict(k='c2',dur=.115,f0=940,arc=DOWN,hop=.6,wob=.035,own=.65,br=-16,vow=[(0,I),(.6,I),(.8,M),(1,M)],amp=SH),
 'ub':dict(k='c2',dur=.125,f0=414,arc=LIFT,hop=1.2,wob=.02,own=.7,vow=[(0,O),(.55,U),(.78,M),(1,M)],amp=SH,pg=('c',1.7,.12,-12,.06)),
 'nurr':dict(k='b1',dur=.176,f0=762,arc=DOWN,hop=.6,wob=.035,own=.65,vow=[(0,N),(.12,N),(.28,U),(.45,U),(.6,R_),(1,R_)],amp=[(0,-20),(.1,-7),(.26,0),(.65,-1),(1,-26)],rr=(.1,.23,31,.3),pg=('c',1.1,.18,-9,.08)),
 'fipp':dict(k='c2',dur=.09,f0=920,arc=LIFT,hop=.6,wob=.035,own=.7,br=-16,vow=[(0,I),(.7,I),(.92,M),(1,M)],amp=SH,f=(.05,1.4,-8,.035)),
 # he grumbles, with his mouth nearly shut; he shivers, and his lips flutter; -mub? up it goes at the end; -grrf! he growls, small as he is
 'mrf':dict(k='c1',dur=.18,f0=432,arc=DOWN,hop=.9,wob=.02,own=.7,br=-16,vow=[(0,M),(.2,(560,2000,3300,4800,-12)),(.7,(560,2000,3300,4800,-12)),(1,M)],amp=[(0,-20),(.15,0),(.6,-2),(1,-26)],rr=(.03,.21,24,.85),pg=('d',1.1,.23,2,.01),f2=(.06,1.1,-14,.175)),
 'mrf2':dict(k='c1',dur=.176,f0=396,arc=HOP,hop=.6,own=.4,br=-16,vow=[(0,M),(.3,(620,2000,3300,4800,-10)),(1,M)],amp=[(0,-20),(.15,-1),(.5,0),(1,-26)],rr=(.03,.21,31,.85),pg=('d',1.4,.2,2,0),f2=(.06,1.1,-14,.18)),
 'brrr':dict(k='d4',dur=.48,f0=454,arc=[(0,.95),(.16,1.05),(.6,1),(1,.82)],hop=.9,wob=.05,own=.65,br=-20,vow=[(0,M),(.06,U),(1,U)],amp=[(0,-20),(.07,0),(.7,-2),(1,-26)],rr=(0,.48,24,.85),pg=('g',1.4,.24,2,0)),
 'mub':dict(k='c2',dur=.178,f0=396,arc=ASK,hop=.6,wob=.035,own=.65,vow=[(0,M),(.12,M),(.3,U),(.7,O),(.88,U),(1,M)],amp=[(0,-22),(.1,-8),(.27,-1),(.62,0),(.84,-2),(1,-26)]),
 'grrf':dict(k='d3',dur=.25,f0=414,arc=DOWN,hop=.6,wob=.02,own=.7,vow=[(0,R_),(.25,(900,2200,3500,5000,-3)),(.75,R_),(1,M)],amp=[(0,-16),(.08,0),(.65,-1),(1,-24)],rr=(0,.25,31,.85),pg=('a',1.1,.24,2,0),f2=(.06,1.1,-13,.22)),
 # the bit he stumbles over when he stutters
 'bu':dict(k='c2',dur=.09,f0=455,arc=LIFT,hop=.6,wob=.03,own=.65,vow=[(0,M),(.2,U),(1,U)],amp=OP)}
def syl(p,i=1):
    q=dict(p);f=q.pop('f',0);rr=q.pop('rr',0);pg=q.pop('pg',0);f2=q.pop('f2',0);y=say(at=f[3] if f else 0,**q);y=roll(y,*rr,i) if rr else y
    return mix(y,*([puff(*f[:3])] if f else []),*([puff(*f2)] if f2 else []),*([pig(pg[0],pg[1],pg[2],pg[3],pg[4],330,2800)] if pg else []))
def TALK():
    s={k:syl(p,i+2) for i,(k,p) in enumerate(SY.items())}
    # he sniffs, four ways: a short breath in through the nose, once or twice, and it rattles in his snout
    s['snrrf']=mix(sniff('a',1.4,.14),pig('a',1.4,.14,3,.14));s['snrrf2']=mix(sniff('b',1.15,.1),pig('b',1.4,.2,3,.1))
    s['snrrf3']=mix(sniff('d',1.15,.14),pig('c',1.1,.2,-3,.14));s['snrrf4']=mix(sniff('b',1.4,.08),sniff('a',1.15,.1,-3,.08),pig('a',1.4,.2,3,.18))
    s['fff']=e('4-205526-A-23',.9,d=.46,r=1.12,hp=900,lp=4300,fi=.07,fo=.24)
    # a yawn that won't end: he swallows, draws the air in, and out it comes with a sigh, from high up to the bottom of his belly
    s['uwaaa']=mix(say('c2',.17,360,LIFT,[(0,M),(.2,U),(1,O)],[(0,-22),(.35,-5),(.7,-8),(1,-28)],own=.6),e('4-205526-A-23',.88,d=.42,r=.95,hp=420,lp=2800,fi=.2,fo=.16,g=-12,at=.12),
        say('c1',.75,400,[(0,.95),(.16,1.2),(.4,1.02),(.7,.8),(1,.58)],[(0,O),(.12,A),(.45,A),(.7,O),(.9,U),(1,M)],[(0,-24),(.13,-3),(.24,0),(.5,-4),(.76,-10),(1,-30)],at=.48,own=.5,br=-4,hop=1.4))
    # he giggles
    s['hihi']=mix(*[mix(puff(.035,1.3,-12-i,at=.125*i),say(('c1','c2')[i%2],.11,q,HOP if i<4 else DOWN,[(0,I),(.8,I),(1,O)],[(0,-22),(.18,-1),(.35,0),(1,-28)],at=.125*i+.018,g=-1.2*i,own=.4,wob=.04)) for i,q in enumerate((770,800,730,650,590))])
    return s
if __name__=='__main__':
    import os,sys,soundfile as sf
    from mk import fin
    d=sys.argv[1];os.makedirs(d,exist_ok=True)
    for i,(k,y) in enumerate(TALK().items()):y=fin(y);sf.write(f'{d}/{i:02d}_{k}.wav',y,SR);print(i,k,'%.2f'%(len(y)/SR),end=' · ')
