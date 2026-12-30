# Builds the game's sound effects from real recordings. Each take is one or more recorded layers (a cut of a file, its pitch, its
# filter, its level and its start), mixed, trimmed, levelled and written as a small mono MP3 inside sfx.js.
# python3 music-src/sfx/mk.py v2/sfx.js   (the recordings are not in the repo: sources.md says where each one comes from)
# Last of all every take goes through ear.guard(): what would grate on the ear at the level the game plays it (2 to 5.6 kHz, a ringing
# line, a click) is taken down to the limits in ear.py. A recipe should come close to them by itself, or little of the sound is left.
import numpy as np,soundfile as sf,json,base64,subprocess,os,sys,functools
from concurrent.futures import ThreadPoolExecutor
from scipy.signal import resample,butter,sosfilt
from ear import guard,played,OFTEN
HERE=os.path.dirname(os.path.abspath(__file__))
OGG=os.environ.get('OGG',HERE+'/ogg/')
ESC=os.environ.get('ESC',HERE+'/esc/')
VS=os.environ.get('VS',HERE+'/vsco/')
SR=44100
@functools.lru_cache(None)
def load(n):
    k,f=n.split(':',1);p={'o':OGG+f+'.ogg','e':ESC+f+'.wav','v':VS+f+'.wav'}[k]
    y,sr=sf.read(p);y=y.mean(1) if y.ndim>1 else y
    if sr!=SR:y=resample(y,int(len(y)*SR/sr))
    on=np.where(np.abs(y)>np.abs(y).max()*.02)[0]
    return y,on[0]/SR
def L(n,a=None,d=9,g=0,r=1,hp=0,lp=0,at=0,fi=.001,fo=None):
    """a: start in seconds (None: where the sound begins) · d: length · g: dB · r: pitch and speed · at: when it enters"""
    y,on=load(n);a=max(0,on-.002) if a is None else a;y=y[int(a*SR):int((a+d)*SR)].copy();y/=np.abs(y).max()+1e-9
    fo=min(.09,len(y)/SR*.35) if fo is None else fo
    i=max(2,int(fi*SR));y[:i]*=np.linspace(0,1,i);j=max(2,min(len(y),int(fo*SR)));y[-j:]*=np.linspace(1,0,j)**1.5
    if r!=1:y=resample(y,max(8,int(len(y)/r)))
    if hp:y=sosfilt(butter(2,hp,'hp',fs=SR,output='sos'),y)
    if lp:y=sosfilt(butter(2,lp,'lp',fs=SR,output='sos'),y)
    y=y/(np.abs(y).max()+1e-9)*10**(g/20);return np.concatenate([np.zeros(int(at*SR)),y])
def gl(y,a,b):
    """the pitch slides from a to b across the sound"""
    n=len(y);p=np.cumsum(np.linspace(a,b,int(n/((a+b)/2))+1));p=p[p<n-1];return np.interp(p,np.arange(n),y)
def mix(*ls):
    n=max(len(x) for x in ls);y=np.zeros(n)
    for x in ls:y[:len(x)]+=x
    return y
def W(y):
    """how loud it sounds: half as on headphones, half as on a phone's little speaker (nothing much under 350 Hz)"""
    a=sosfilt(butter(2,110,'hp',fs=SR,output='sos'),y);b=sosfilt(butter(3,380,'hp',fs=SR,output='sos'),y);w=int(.06*SR)
    f=lambda z:np.sqrt(np.convolve(z*z,np.ones(w)/w,'same').max())
    return (f(a)+f(b))/2
def fin(y,tail=-48):
    y=sosfilt(butter(2,55,'hp',fs=SR,output='sos'),y);pk=np.abs(y).max();w=int(.008*SR);e=np.sqrt(np.convolve(y*y,np.ones(w)/w,'same'))
    on=np.where(e>pk*10**(tail/20))[0];st=np.where(np.abs(y)>pk*.012)[0][0];y=y[max(0,st-40):on[-1]+1].copy();j=min(len(y)//3,int(.02*SR));y[-j:]*=np.linspace(1,0,j);y[:20]*=np.linspace(0,1,20)
    y*=.11/W(y);pk=np.abs(y).max()
    if pk>.9:y=np.tanh(y/pk*1.6)/np.tanh(1.6);y*=min(.93,pk*.8)/np.abs(y).max();
    return y
o=lambda s,*a,**k:L('o:'+s,*a,**k);e=lambda s,*a,**k:L('e:'+s,*a,**k);v=lambda s,*a,**k:L('v:'+s,*a,**k)
N=lambda b,i:f'{b}_OS_{i:02d}'
gravel=lambda i,**k:e('3-94344-A-25',[.48,1.23,1.96,3.44,4.04,2.59][i%6],**{**dict(d=.3,hp=700,fi=.004),**k})
anvil=lambda i,**k:o('METLImpt_HammerAnvilAmbient_OS_01',[0,.49,.97,1.99,3.01,4.01,5.01,5.52][i%8],**{**dict(d=.42,fo=.2),**k})
chop=lambda i,**k:o('WEAPAxe_WoodCutAxe_OS_01',[1.85,3.19,5.04,4.17,1.40][i%5],**{**dict(d=.16),**k})
P='VSCO 1 Percussion/';Q='Percussion/'
# soft layers for everything that is heard all the time in the mine: packed earth, a dull thump, crumbs, a knock of wood, a leather pouch
dirt=lambda i,**k:o(N('FEETHmn_ShoeDirtLand',1+i%2),**{**dict(d=.18,r=.8,lp=1100,fi=.003),**k})
kick=lambda i,**k:o(N('FGHTImpt_Kick',1+i%5),**{**dict(d=.1,r=.85,lp=650),**k})
crumbs=lambda i,**k:gravel(i,**{**dict(d=.34,r=.72,hp=300,lp=1900,fi=.03,fo=.2),**k})
wood=lambda n,**k:v(P+'varWood/'+n,**{**dict(d=.12,r=.5,lp=1600),**k})
big=lambda **k:o('WOODImpt_LargeWoodDrop_OS_01',**{**dict(d=.34,lp=1500),**k})
pouch=lambda **k:o('OBJBag_KnapsackLeatherClose_OS_01',**{**dict(d=.3,lp=1800,fi=.01,fo=.15),**k})
purse=lambda a,**k:o('OBJCoin_CoinsUI_LOOP_01',a,**{**dict(d=.2,r=.56,lp=1500,fo=.14,fi=.006),**k})
# one string of the harp that also plays in the town's music (music-src/samples, VSCO 2 CE), from the nearest recorded note
HARP=HERE+'/../samples/'
def harp(m,d=1.2,g=0,at=0,lp=4600):
    c=min((x for x in json.load(open(HARP+'index.json'))['files'] if x['instrument']=='harp'),key=lambda x:abs(x['midi']-m));y,sr=sf.read(HARP+c['path']);y=y.mean(1) if y.ndim>1 else y
    if sr!=SR:y=resample(y,int(len(y)*SR/sr))
    a=np.where(np.abs(y)>np.abs(y).max()*.02)[0][0];y=y[max(0,a-60):];r=2**((m-c['midi'])/12);y=np.interp(np.arange(int(len(y)/r))*r,np.arange(len(y)),y)[:int(d*SR)].copy()
    n=int(d*.6*SR);y[-n:]*=np.linspace(1,0,n)**1.6;y=sosfilt(butter(2,lp,'lp',fs=SR,output='sos'),y);return np.concatenate([np.zeros(int(at*SR)),y/(np.abs(y).max()+1e-9)*10**(g/20)])
glock=lambda n,**k:v(Q+f'Glock/glock_medium_{n}',**{**dict(d=1.1,fo=.7),**k})
mar=lambda n,**k:v(Q+f'Marimba/Marimba_hit_Outrigger_{n}_loud_01',**{**dict(d=.6,fo=.35),**k})
# creatures: each has the voice of what it is, whatever its strength. A rat squeaks; a mole squeaks lower and scrapes the dirt with its claws.
# None of them breathes: Daniel heard the old charge as fast blowing, in and out
paw=lambda q=1,at=0,g=-5:o(N('FEETHmn_ShoeDirtLand',1),d=.34,r=.72*q,lp=2600,g=g,at=at)
claw=lambda i,q=1,at=0,g=-9,**k:gravel(i,**{**dict(d=.3,r=.9*q,hp=500,lp=3600,fi=.01,fo=.16,at=at,g=g),**k})
eep=lambda r=1.45,**k:e('4-232495-A-6',1.10,**{**dict(d=.36,r=r,hp=380,lp=3800,fi=.012,fo=.14),**k})
wee=lambda r=1.7,**k:e('4-133047-C-5',2.9,**{**dict(d=.4,r=r,hp=380,lp=3400,fi=.014,fo=.15),**k})
def later(t,y):return np.concatenate([np.zeros(int(t*SR)),y])
def climb(q,a=1.34,d=.86,r=1.62,g0=.85,g1=1.35,g=0):
    """one long squeal that climbs"""
    return gl(e('4-133047-C-5',a,d=d,r=r*q,hp=380,lp=3600,fi=.05,fo=.1,g=g),g0,g1)
def charge(q,k=0):
    """a mole about to strike hard: the paws come down, the claws scrape the dirt, two short squeaks, then one long squeal that climbs until the blow"""
    a,b=((1.28,1.5),(1.4,1.58))[k];return mix(paw(q),claw(0+k,q,.03),eep(a*q,d=.26,at=.1/q,g=-6),eep(b*q,d=.26,at=.31/q,g=-4),claw(2+k,q,.42/q,-12),later(.5/q,climb(q,g1=1.35+.07*k)))
def S():
    s={}
    # --- feet ---
    s['stD']=[mix(o(N('FEETHmn_ShoeDirtWalk',i),d=.27,r=.9,lp=5200),o(N('FEETHmn_ShoeConcreteWalk',i),d=.1,r=.8,g=-9)) for i in range(1,6)]
    s['stS']=[o(N('FEETHmn_ShoeConcreteWalk',i),d=.18,r=[1,.96,1.04,.93,1.02][i-1]) for i in range(1,6)]
    s['stM']=[mix(o(N('FEETHmn_ShoeDirtRun',i),d=.26,r=.72,lp=1500,fi=.004),o(N('FEETHmn_ShoeConcreteWalk',i),d=.12,r=.62,lp=1300,g=-6)) for i in range(1,6)]
    s['stB']=[mix(o(N('FEETHmn_ShoeDirtRun',i),d=.3,r=.6,lp=1800),o(N('FGHTImpt_Kick',i),d=.18,r=.8,g=-5,lp=900)) for i in range(1,4)]
    s['stR']=[mix(o(N('FEETHmn_ShoeDirtRun',i),d=.12,r=1.7,hp=500),o(N('FEETHmn_ShoeDirtRun',i+1),d=.1,r=1.9,hp=600,g=-3,at=.075)) for i in range(1,5)]
    s['land']=[mix(o(N('FEETHmn_ShoeDirtLand',i),d=.34,r=.9,lp=4500),o(N('FGHTImpt_Kick',i),d=.14,g=-8,lp=1200)) for i in (1,2)]
    # --- air ---
    s['roll']=[mix(o(N('SWSH_Swoosh',a),d=.42,r=.8,fi=.01),o(N('WHSH_WhooshMedium',b),d=.24,r=.72,g=-3,fi=.01,at=.03),o(N('CLOTHMvmt_ClothingMovement',c),d=.4,g=-9,at=.05),o(N('FEETHmn_ShoeDirtLand',1+b%2),d=.26,g=-11,lp=3500,at=.27)) for a,b,c in ((1,1,1),(3,2,4),(6,3,2))]
    s['swL']=[o(N('WHSH_WhooshSmall',1),d=.2,r=1.05,fi=.008),o(N('WHSH_WhooshSmall',2),d=.2,r=.95,fi=.008),o(N('WHSH_WhooshSmall',3),d=.24,r=1.08,fi=.008),o(N('WHSH_WhooshMedium',1),d=.22,r=1.35,fi=.008)]
    s['swM']=[o(N('SWSH_Swoosh',i),d=.32,r=q,fi=.008) for i,q in ((1,1.05),(3,1),(4,1.08),(6,.98))]
    s['swH']=[mix(o(N('SWSH_Swoosh',i),d=.4,r=.66,fi=.01),o(N('WHSH_WhooshMedium',j),d=.26,r=.6,g=-4,fi=.01)) for i,j in ((2,1),(5,2),(6,3))]
    # --- the pick in the rock face: a short, warm knock of wood and earth, nothing that rings. It is heard two or three times a second, so it is the softest sound of all;
    # eight takes, and in two of them a few crumbs fall ---
    s['pick']=[mix(chop(i,r=q,lp=1500,fi=.002,d=.16),dirt(i,g=-5),kick(i,g=-7),*([crumbs(i,g=-17,at=.06)] if i in (2,5) else [])) for i,q in enumerate((.6,.55,.64,.58,.66,.53,.62,.57))]
    # a perfect tap: the same knock, deeper and rounder, and the rock gives a little
    s['pickP']=[mix(chop(i,r=q,lp=1300,fi=.002,d=.2),big(r=q+.42,g=-5,lp=1000),dirt(i,r=.62,d=.3,g=-3),crumbs(i+1,g=-13,at=.07),crumbs(i+3,g=-17,at=.2)) for i,q in enumerate((.48,.45,.51,.47))]
    # a badly timed one slips off: earth rubs, nothing rings
    s['slip']=[mix(crumbs(i,d=.24,r=.85,g=-3,fi=.012),dirt(i,g=-4,r=.95,d=.14)) for i in (0,2,4)]
    # (only in a fight: a blow glances off stone armour)
    s['glance']=[mix(o(N('METLImpt_MetalHitSurface',a),d=.16,r=q,hp=600,lp=2600,g=-3),chop(b,r=.9,g=-5,lp=3000),kick(b,g=-7)) for a,b,q in ((4,0,.95),(5,1,1.05))]
    s['crack']=[mix(o(N('GOREBone_SkullCracking',i),d=.5,r=.52,lp=1700,g=-3),big(r=.8,lp=1000,g=-3),dirt(i,r=.55,d=.4),crumbs(i,at=.12,g=-8),crumbs(i+2,at=.3,g=-12)) for i in (1,2)]
    s['rubble']=[mix(dirt(i,r=.55,d=.45),kick(i,r=.6,d=.22,g=-3),crumbs(i,d=.5,r=.6,g=-3,at=.05),crumbs(i+2,d=.45,r=.7,g=-7,at=.24)) for i in (1,2,3)]
    s['dig']=[mix(crumbs(i,d=.42,r=.72,lp=1200,fi=.05,fo=.25),crumbs(i+3,d=.4,r=.8,lp=1200,at=.2,g=-3,fi=.05),dirt(i,r=.66,d=.34,g=-4,at=.04)) for i in range(3)]
    # --- blows on flesh ---
    slap=lambda i,**k:o(['OBJBag_CanvasCaseDrop_OS_01','FGHTImpt_PunchHarder_OS_01'][i%2],**{**dict(d=.13,lp=4200),**k})
    s['hit']=[mix(o(N('FGHTImpt_PunchRegular',i),d=.22,g=-1),slap(i,r=[1,1.12,.94,1.06,1.18,.9][i-1],g=-4),v(P+f'varWood/slapstick_quiet{1+i%2}',d=.07,r=.7,lp=3200,g=-10)) for i in range(1,7)]
    s['hitH']=[mix(o(N('FGHTImpt_PunchHarder',i),d=.3),o(N('FGHTImpt_Kick',i),d=.24,r=.82,g=-2),slap(1,r=.8,g=-3,d=.2),o('WOODImpt_LargeWoodDrop_OS_01',d=.2,r=1.1,lp=1800,g=-7)) for i in range(1,5)]
    s['hitC']=[mix(o('FGHTImpt_PunchHardest_OS_01',d=.32,lp=2600),slap(1,r=.86,g=-3,d=.2,lp=3400),o(N('FGHTImpt_Kick',1+i),d=.22,r=.8,g=-4),o(N('WEAPSwrd_Sword',1+i%2),d=.34,r=q,g=-19,lp=4200,fo=.24)) for i,q in ((0,.92),(1,1.05),(2,1.1))]
    s['cut']=[mix(o(N('WHSH_WhooshSmall',b),d=.18,r=1.12,g=-3,fi=.006),slap(1,d=.09,r=q,g=-3,lp=3600,at=.015),o(N('FGHTImpt_PunchRegular',c),d=.12,g=-4,lp=1800,at=.015),o(N('WEAPSwrd_Sword',a),d=.12,r=q,hp=600,lp=4400,g=-17)) for a,b,c,q in ((1,1,1,1.05),(1,2,3,1.18),(2,3,4,1.25),(1,1,5,.95))]
    s['ham']=[mix(o(N('FGHTImpt_PunchHarder',i),d=.32,r=.82,lp=3000),o(N('FGHTImpt_Kick',i),d=.3,r=.66),o('METLImpt_BucketDrop_OS_01',d=.3,r=.72+.05*i,lp=1700,g=-7),slap(1,d=.2,r=.66,g=-5,lp=3000)) for i in (1,2,3)]
    s['block']=[mix(o(N('METLImpt_MetalHitSurface',a),d=.36,r=q,g=-5,fo=.22,lp=2600),chop(b,r=.72,g=-2,lp=3000),o(N('FGHTImpt_Kick',c),d=.18,r=.85,g=-2)) for a,b,c,q in ((2,0,1,.8),(4,1,2,.74),(5,2,3,.78))]
    s['parry']=[mix(o('WEAPSwrd_SwordClash_OS_01',d=.75,r=q,lp=3000,fo=.5),o(N('METLImpt_MetalHitSurface',2),d=.5,r=.9,g=-7,lp=2600,fo=.35),o(N('FGHTImpt_PunchHarder',2),d=.16,r=.8,g=-3)) for q in (.8,.86)]
    s['guard']=[mix(o(N('CLOTHMvmt_MovementWithGear',i),d=.4,r=.85,lp=3000),o(N('METLImpt_MetalObjDrop',1),d=.1,r=1,lp=2600,g=-14,at=.05)) for i in (1,2)]
    s['shbrk']=[mix(o(N('GOREBone_SkullCracking',i),d=.55,r=.62,lp=2600),o(N('METLImpt_MetalObjDrop',2+i),d=.4,r=.75,g=-10,lp=2400,at=.03),crumbs(i,d=.5,r=.7,g=-3,at=.08),big(r=.8,g=-3,at=.02),o(N('FGHTImpt_PunchHarder',i),d=.25,r=.8,g=-2)) for i in (1,2)]
    s['chg']=[mix(harp(67,d=.8,lp=2600),harp(74,at=.06,d=.8,g=-2,lp=2600),o(N('WHSH_WhooshMedium',1),d=.3,r=.6,g=-9,fi=.08,lp=1600))]
    s['stag']=[mix(v(Q+'gongHit_p',d=.8,r=1.5,g=-2,fo=.6),o(N('GOREBone_SkullCracking',1),.13,d=.3,r=.9,g=-5))]
    s['perf']=[mix(o(N('WHSH_WhooshMedium',2),d=.24,r=.95,g=-6,fi=.01,lp=2600),harp(79,g=-1,at=.02,d=1),harp(86,at=.09,g=-2,d=1),glock('G6',g=-17,at=.02,d=.8,lp=5000))]
    # --- the miner's voice: an old man's low grunt, into his beard ---
    import hurt;s['hurt']=hurt.ordinary();s['hurtH']=hurt.heavy()   # a recipe of its own, hurt.py: one old man, and the blow comes first
    s['eff']=[o('VOXMale_Male02Hurt_OS_03',.03,d=.2,r=.74,lp=1900,fi=.014,fo=.1),o('VOXMale_Male02Hurt_OS_03',.03,d=.24,r=.68,lp=1700,fi=.02,fo=.13)]
    s['puff']=[e('5-238492-A-23',0,d=.6,r=.9,hp=250,lp=3000,fi=.09,fo=.3),e('5-234335-A-23',.29,d=.42,r=.85,hp=250,lp=3000,fi=.09,fo=.22)]
    # --- creatures ---
    s['ratA']=[wee(2.3,d=.42),eep(2.05),mix(eep(2,d=.24),wee(2.35,d=.36,at=.12))]
    # a bat startled by a finger: two or three thin, short chirps, far softer than a rat
    s['bat']=[mix(eep(3.5,d=.1,fo=.06),eep(3.75,d=.12,at=.09,g=-2,fo=.07)),mix(eep(3.7,d=.09,fo=.06),eep(3.4,d=.09,at=.08,g=-3,fo=.06),eep(3.85,d=.13,at=.17,g=-4,fo=.08))]
    s['ratH']=[eep(2.15,d=.32),wee(2.4,d=.36),eep(1.95,d=.3)]
    s['ratD']=[gl(wee(2.2,d=.56),1.1,.62),gl(eep(1.9,d=.4),1.1,.6)]
    s['ratC']=[mix(eep(2,d=.28),eep(2.15,d=.28,at=.18),wee(2.3,d=.5,at=.36))]
    s['bruA']=[mix(claw(0),eep(1.45,at=.12)),mix(claw(1),wee(1.7,at=.1)),mix(claw(3),eep(1.34,d=.2,at=.06),eep(1.6,at=.2))]
    s['bruC']=[charge(1),charge(1,1)]
    s['bruH']=[eep(1.6,d=.24),wee(1.85,d=.3),eep(1.45,d=.24)]
    s['bruD']=[mix(gl(eep(1.42,d=.4),1.12,.6),paw(.9,.22,-6)),mix(gl(wee(1.65,d=.5),1.1,.62),paw(.85,.24,-6))]
    # the Burrow King is the same animal, only bigger, and he calls his rats with three squeaks
    s['kinA']=[mix(claw(2,.8,g=-7),paw(.7,.02,-6),wee(1.26,d=.5,at=.14,lp=3000)),mix(claw(4,.8,g=-7),paw(.7,.02,-6),wee(1.3,d=.28,at=.1,lp=3000),wee(1.42,d=.4,at=.28,lp=3000))]
    s['kinC']=[charge(.8),charge(.8,1)]
    s['kinH']=[wee(1.36,d=.4,lp=3000),wee(1.46,d=.34,lp=3200),wee(1.3,d=.36,lp=3000)]
    s['kinD']=[mix(gl(wee(1.5,d=.5,lp=3000),1.05,.6),gl(eep(1.4,d=.36),1,.6)*.6,paw(.7,.34,-4))]
    # the King asleep: a long breath in that flutters in his throat, a rest, and a soft one out. Take 1 stands in his tunnel, take 2 comes through the rock
    sn=lambda lp,g:mix(e('5-234145-A-28',2.27,d=.93,r=.8,hp=90,lp=lp,fi=.3,fo=.16),e('5-234145-A-28',3.42,d=.75,r=.72,hp=120,lp=lp*1.5,g=g,at=1.5,fi=.22,fo=.6))
    s['kinS']=[sn(1500,-9),sn(560,-13)]
    s['kinL']=[mix(wee(1.5,d=.36,lp=3000),wee(1.58,d=.36,at=.24,lp=3000),wee(1.36,d=.6,at=.48,lp=3000))]
    s['stomp']=[mix(o(N('FGHTImpt_Kick',i),d=.3,r=.6),o('WOODImpt_LargeWoodDrop_OS_01',d=.36,r=.8,lp=2200),o(N('FEETHmn_ShoeDirtLand',i),d=.5,r=.6,g=-2),gravel(i,d=.45,r=.75,g=-6,at=.06)) for i in (1,2)]
    # --- blasts, skills, spells ---
    s['boom']=[mix(o('FGHTImpt_PunchHardest_OS_01',d=.4,r=.6),e('5-156999-A-19',1.18,d=1,r=q,g=-1,fi=.004,fo=.8),o(N('FGHTImpt_Kick',1),d=.3,r=.5),gravel(1,d=.5,r=.7,g=-8,at=.14)) for q in (1.15,1.35)]
    s['fuse']=[o('VEGELeaf_MovementThroughBushes_OS_01',3.64,d=.42,r=1.4,hp=1700,lp=4800,fi=.03),o('VEGELeaf_MovementThroughBushes_OS_01',4.97,d=.38,r=1.45,hp=1700,lp=4800,fi=.03)]
    s['slam']=[mix(o('FGHTImpt_PunchHardest_OS_01',d=.4,r=.66),o(N('FGHTImpt_Kick',2),d=.34,r=.52),o('METLImpt_BucketDrop_OS_01',d=.34,r=.62,lp=1800,g=-6),gravel(3,d=.5,r=.65,g=-1,at=.05),gravel(4,d=.45,r=.8,g=-5,at=.24),o(N('GOREBone_SkullCracking',2),d=.4,r=.6,g=-6,at=.03))]
    s['smoke']=[mix(o('CLOTHFlp_FlagFlapping_LOOP_01',.03,d=.34,r=.8,fi=.01),o('HMNBrth_MaleBreathing_OS_01',1.09,d=.4,r=.7,g=-5,fi=.02),o(N('SWSH_Swoosh',2),d=.36,r=.75,g=-3))]
    s['stoneUp']=[mix(o('WOODFric_LargeWoodMetalDrag_OS_01',.5,d=.5,r=.8,lp=1800,fi=.02,fo=.2),o(N('FGHTImpt_Kick',4),d=.24,r=.7,at=.3),gravel(2,d=.42,r=.75,at=.05,g=-3),chop(1,r=.6,at=.32,g=-2))]
    s['fire']=[mix(o('CLOTHFlp_FlagFlapping_LOOP_01',2.77,d=.36,r=.72,fi=.01),o(N('SWSH_Swoosh',5),d=.4,r=.7),e('4-181563-A-12',.62,d=.24,r=.9,hp=600,g=-4,at=.08)),mix(o('CLOTHFlp_FlagFlapping_LOOP_01',1.56,d=.24,r=.66,fi=.01),o(N('SWSH_Swoosh',2),d=.4,r=.74),e('4-181563-A-12',1.28,d=.28,r=.9,hp=600,g=-4,at=.06))]
    s['fireL']=[mix(o('FGHTImpt_PunchHarder_OS_01',d=.34,r=.62,lp=1800),o('CLOTHFlp_FlagFlapping_LOOP_01',.03,d=.34,r=.52,g=-1,lp=1700),e('4-181563-A-12',1.69,d=.34,r=.85,hp=380,lp=2400,g=-7,at=.08,fi=.01),o(N('FGHTImpt_Kick',3),d=.28,r=.55,g=-1),big(r=.66,d=.4,g=-4))]
    s['cloud']=[mix(o('WATRBubl_WaterBubbles_LOOP_01',1.13,d=.62,r=.8,fi=.02,fo=.3),o('HMNBrth_MaleBreathing_OS_01',1.09,d=.4,r=.62,g=-4,fi=.03))]
    # venom bursts out of a creature: a deep bubble gives way, and something thick splashes
    s['splat']=[mix(o('UIClick_CasualPopsConfirm_OS_01',d=.18,r=.5,lp=1500,g=-1),o('GORESqsh_BloodSquishSlimy_OS_0'+f,a,d=.42,r=q,lp=3000,g=-4,at=.02,fi=.006,fo=.3),o(N('FGHTImpt_Kick',2),d=.16,r=.75,lp=900,g=-9)) for f,a,q in (('1',.06,.86),('3',.1,.92),('2',.18,.82))]
    s['bolt']=[mix(e('4-156993-A-19',.75,d=1.4,r=1.15,fo=1),o('GLASBrk_WindowPaneSmallBreak_OS_01',d=.2,r=1.3,g=-8),o(N('GOREBone_BonesBreaking',1),d=.3,r=1.3,g=-7),o('FGHTImpt_PunchHardest_OS_01',d=.3,r=.7,g=-3))]
    s['zap']=[mix(o(N('GOREBone_BonesBreaking',3),.23,d=.16,r=1.15,hp=700,lp=3600),wood('wood_click_mp',r=.8,g=-4),kick(1,g=-6)),mix(o(N('GOREBone_BonesBreaking',2),.29,d=.16,r=1.2,hp=700,lp=3600),wood('wood_click3',r=.85,g=-4),kick(3,g=-6))]
    s['heal']=[mix(o('HMNBrth_MaleBreathing_OS_01',.04,d=.7,r=.8,g=-6,fi=.12,lp=1500),harp(67,at=.1,g=-2,d=1.1,lp=3000),harp(72,at=.2,g=-2,d=1.2,lp=3000),harp(76,at=.31,g=-3,d=1.3,lp=3000))]
    s['drink']=[mix(o('GLASImpt_GlassBottleDrop_OS_01',d=.06,r=.8,g=-4),e('1-87565-A-29',2.79,d=.24,r=1.1,at=.08),e('1-87565-A-29',4.16,d=.26,r=1.12,at=.36)),mix(o('GLASImpt_GlassBottleDrop_OS_01',.19,d=.09,r=.85,g=-4),e('1-87565-A-29',1.39,d=.22,r=1.1,at=.09),e('1-87565-A-29',2.79,d=.24,r=1.2,at=.34))]
    s['glass']=[o('GLASImpt_GlassBottleDrop_OS_01',d=.12,r=.74,lp=3000,fi=.002),o('GLASImpt_GlassBottleDrop_OS_01',.19,d=.14,r=.68,lp=3000,fi=.002)]
    # --- hands and things ---
    s['ui']=[mix(o('UIClick_WoodConfirm_OS_01',d=.2,r=.72,lp=1900,fi=.002),wood('wood_click_mp',r=.62,g=-6)),mix(o('UIClick_WoodBack_OS_01',d=.18,r=.78,lp=1900,fi=.002),wood('wood_click3',r=.58,g=-6))]
    s['no']=[o('UIAlert_WoodError_OS_01',d=.36)]
    # coins fall into a leather pouch
    s['coin']=[mix(purse(a,g=-5),pouch(g=-1),kick(i,r=.9,g=-10)) for i,a in enumerate((.41,1.40,2.70))]
    s['buy']=[mix(purse(1.90,d=.24,g=-5),purse(2.95,at=.09,g=-7),pouch(at=.03),dirt(0,g=-7)),mix(purse(1.40,d=.24,g=-5),purse(.41,at=.1,g=-7),pouch(at=.02),dirt(1,g=-7))]
    s['pay']=[mix(*[purse(a,d=.22,at=.1*i,g=-4-1.5*i) for i,a in enumerate((1.92,.41,2.95,1.40))],pouch(at=.3),dirt(1,g=-6,at=.3))]
    s['equip']=[mix(o('OBJBag_KnapsackLeatherClose_OS_01',.12,d=.5,r=.88,lp=3200),o(N('METLImpt_MetalObjDrop',1),d=.16,r=.95,lp=2600,g=-11,at=.12)),mix(o('OBJBag_KnapsackLeatherOpen_OS_01',.12,d=.45,r=.88,lp=3200),o(N('METLImpt_MetalObjDrop',1),d=.14,r=1.02,lp=2600,g=-12,at=.2))]
    s['charm']=[mix(o('OBJKey_KeyDrop_OS_01',d=.36,r=.74,lp=2800,fi=.003),pouch(d=.2,g=-6)),mix(o('OBJKey_KeyDrop_OS_02',d=.4,r=.68,lp=2800,fi=.003),pouch(d=.2,g=-6))]
    s['page']=[o('PAPRHndl_BookPageTurns_OS_01',a,d=d,fi=.01) for a,d in ((.32,.22),(2.02,.46),(.73,.5))]
    s['unlock']=[mix(o('MECHLock_DoorUnlockKey_OS_02',.2,d=1.15,r=.8,lp=2200,fi=.004),o('DOORMetl_HatchClose_OS_01',.09,d=.4,r=.85,lp=1800,g=-4,at=.92),kick(1,r=.6,d=.2,g=-6,at=.93))]
    # a house's door: the wooden latch lifts and the heavy leaf gives way; going out it falls softly into its frame. It is heard at every house, so nothing in it squeaks or rattles
    # (Daniel, 24 December: the old one, a bright front door with a creak over it, was terribly annoying)
    leaf=lambda f='Office',**k:o(f'DOORWood_{f}DoorClose_OS_01',**{**dict(d=.4,lp=850,fi=.03,fo=.26),**k})
    s['doorO']=[mix(wood(w,r=q,g=-2),leaf(d=.25,r=q+.12,g=-9,at=.06,fi=.04,fo=.16),kick(i,r=.7,d=.14,g=-8,at=.05)) for w,q,i in (('wood_click_mp',.6,0),('wood_click3',.54,2),('wood_click_mp',.55,1))]
    s['doorC']=[mix(leaf('Front',d=.34,r=.7,fi=.01,fo=.2),big(r=.8,d=.3,lp=700,g=-4,at=.03),wood('wood_click_mp',r=.55,g=-6,at=.12)),mix(leaf(d=.36,r=.68,fi=.01,fo=.2),big(r=.75,d=.3,lp=700,g=-4,at=.04),wood('wood_click3',r=.5,g=-7,at=.13))]
    s['lever']=[mix(o('MECHLvr_LeverPull_OS_03',.2,d=.5,r=.8,lp=1700),wood('wood_click_mp',g=-6,at=.3))]
    s['lift']=[mix(o('CHAINMvmt_ChainsCreepy_OS_02',.6,d=1.15,r=.7,lp=1700,fi=.08,fo=.5,g=-5),o('WOODFric_LargeWoodMetalDrag_OS_01',.4,d=1.1,r=.75,lp=1100,fi=.08,fo=.5))]
    s['liftL']=[mix(big(r=.74,d=.45),dirt(0,r=.6,d=.4,g=-2),kick(1,r=.6,d=.2,g=-4),o('CHAINMvmt_ChainsCreepy_OS_02',2.2,d=.5,r=.7,lp=1500,g=-15,at=.14,fi=.04,fo=.3))]
    # the gate of the lift's cage: iron, but heavy and soft; first it shuts, then it opens
    s['gate']=[mix(o('DOORMetl_HatchClose_OS_01',.1,d=.4,r=.72,lp=1900,fo=.2),o('VEHMech_CarShiftStick_OS_01',d=.26,r=.8,lp=2400,g=-5,at=.03)),mix(o('DOORMetl_HatchOpen_OS_01',d=.32,r=.78,lp=2100,fo=.16),o('VEHMech_CarShiftStick_OS_01',d=.14,r=.95,lp=2600,g=-7))]
    s['anv']=[anvil(i,r=q,lp=3600) for i,q in ((0,.94),(3,.92),(4,.96),(6,.94),(7,.91))]
    s['forge1']=[mix(anvil(i,r=q,d=.46,lp=2400),o('METLImpt_HammerAnvil_OS_01',d=.9,r=p,g=-3,lp=2400,fo=.6),o(N('FGHTImpt_Kick',1),d=.2,r=.8,g=-3)) for i,q,p in ((0,.7,.76),(4,.74,.8),(6,.68,.72))]
    s['tweet']=[e('tw1',d=2),e('tw2',d=2)]
    # timber is set in place, two knocks with a mallet, and the rope takes the weight
    s['rig']=[mix(big(r=q,d=.4),dirt(i,r=.7,g=-5),wood('wood_click_f',r=.45,g=-4,at=.24),wood('wood_click_f2',r=.42,g=-5,at=.42),o('WOODFric_LargeWoodMetalDrag_OS_01',.5,d=.5,r=.7,lp=900,g=-12,at=.5,fi=.08,fo=.3)) for i,q in ((0,.9),(1,.82))]
    s['rigUp']=[mix(wood(a,r=q,g=-3),wood(b,r=q-.02,g=-3,at=.12),big(r=q+.38,d=.3,g=-2,at=.25)) for a,b,q in (('wood_click_mp','wood_click3',.62),('wood_click3','wood_click_mp',.56))]
    # --- wood, leaves, birds ---
    s['bubble']=[o('UIClick_CasualPopsConfirm_OS_01',d=.16,r=q) for q in (1,1.12,.9)]
    s['rustle']=[o('VEGELeaf_MovementThroughBushes_OS_01',a,d=d,r=.72,lp=2600,hp=250,fi=.05,fo=.2) for a,d in ((.28,.4),(3.64,.38),(4.97,.36))]
    s['creak']=[o('WOODFric_CreaksCreepy_OS_01',.24,d=.62,r=.66,lp=1400,fi=.05,fo=.25),o('WOODFric_CreaksCreepy_OS_01',.24,d=.5,r=.58,lp=1300,fi=.05,fo=.22),o('WOODFric_CreaksCreepy_OS_01',.24,d=.56,r=.62,lp=1350,fi=.05,fo=.24)]
    # the ladder takes his weight: one soft knock of the rung, then the old timber gives, like a heavy door on dry hinges. Two recordings that creak slowly by nature: one hears every tick
    # (35 to 50 a second) and a dry pause after it, and the wood's body lies between 500 and 2000 Hz. A quick creak that is only pitched down and dulled becomes a hum of 100 to 250 Hz, and
    # that sounds like a fart (Daniel, 24 December)
    door=lambda n,a,d,r:gl(e(n,a,d=d,r=r,hp=260,lp=2100,fi=.04,fo=d*.55),1.1,.84)
    s['ladr']=[mix(wood(w,r=q,g=-12),door(n,a,d,r)) for w,q,n,a,d,r in (('wood_click_mp',.5,'3-94355-A-33',.3,.4,.62),('wood_click3',.46,'4-132839-A-33',.9,.38,.64),('wood_click_mp',.46,'3-94355-A-33',.84,.38,.6))]
    s['tock']=[wood('wood_click_mp',r=.78,lp=2400,d=.16),wood('wood_click3',r=.76,lp=2400,d=.17),chop(3,d=.16,r=.78,lp=2400)]
    s['snap']=[mix(o(N('GOREBone_BonesBreaking',2),d=.5,r=.62,lp=2400),big(r=1.05,d=.2,g=-5),o('VEGELeaf_MovementThroughBushes_OS_01',1.81,d=.5,r=.75,lp=2400,g=-9,at=.05,fi=.03))]
    # the Cheese Rat: knuckles on a wheel of cheese (a real door, a little lower and duller), and a bite with a crust: a step in crisp snow, short
    # the Shiver Mole: two little squeaks that climb, "ah... ah...", as long as it winds up; the sneeze, with the stove's door and a heap of coals; the sneeze it swallows; a boot on a hot coal
    s['ahh']=[mix(gl(eep(1.3,d=.26,lp=2900),.94,1.1),later(.5,gl(eep(1.5,d=.36,lp=2900),.92,1.16))),mix(gl(wee(1.5,d=.26,lp=2800),.94,1.1),later(.52,gl(wee(1.74,d=.36,lp=2800),.92,1.15)))]
    s['snz']=[mix(e('5-234335-A-23',a,d=.2,r=1.5,hp=420,lp=3000,fi=.004,fo=.14),gl(eep(1.75,d=.24,lp=3000,g=-3),1.2,.72),o('FGHTImpt_PunchHarder_OS_01',d=.2,r=.8,lp=1300,g=-3),o('DOORMetl_HatchClose_OS_01',d=.22,r=1.1,lp=1700,g=-8,at=.03),crumbs(i,at=.09,g=-6)) for i,a in ((0,.33),(3,.36))]
    s['gulp']=[mix(e('1-87565-A-29',2.79,d=.26,r=.86,lp=2200),e('1-87565-A-29',4.16,d=.24,r=.74,lp=1800,at=.2,g=-3),o(N('FGHTImpt_Kick',2),d=.12,r=.7,lp=700,g=-8))]
    s['sizz']=[mix(e('4-181563-A-12',a,d=.26,r=1.05,hp=500,lp=2800,fi=.01,fo=.18),o(N('FEETHmn_ShoeSnowWalk',i),d=.1,r=1.2,lp=2200,g=-6)) for i,a in ((1,.62),(3,1.28),(5,1.69))]
    s['knk']=[mix(o('DOORKnck_OfficeDoorKnock_OS_01',t,d=.17,r=.86,lp=1900),kick(i,d=.09,g=-9)) for i,t in enumerate((.0,.25,.51,.79))]
    s['munch']=[mix(o(N('FEETHmn_ShoeSnowWalk',i),d=.15,r=q,lp=2300,hp=160),o(N('FEETHmn_ShoeSnowWalk',j),d=.12,r=q*.92,lp=1700,g=-7,at=.21),dirt(i,d=.1,g=-9)) for i,j,q in ((1,3,1.04),(3,5,.98),(4,1,1.1))]
    s['thud']=[mix(o('OBJBag_CanvasCaseDrop_OS_01',d=.3),o('WOODImpt_LargeWoodDrop_OS_01',d=.24,g=-5,lp=1500)),mix(o('OBJBag_ToolBagDrop_OS_01',d=.32),o(N('FEETHmn_ShoeDirtLand',1),d=.3,g=-6))]
    # the yard of the Training Hall and the bucket in the hall: a heavy log is knocked, it falls flat on the earth; what hangs on the wheel: a sack of gravel, a boot, an enamel pot;
    # and an iron bucket full of stones. All of them dull: nothing rings after a blow, they are heavy or hang on a rope
    s['dlog']=[mix(big(r=q,d=.26,lp=1200),wood('wood_click_f',r=q*.5,lp=1200,g=-3),kick(i,r=.66,d=.14,g=-4),dirt(i,r=.6,d=.24,g=-9,at=.01),chop(i,r=.62,lp=1700,g=-9)) for i,q in ((0,.86),(1,.94),(2,.8))]
    s['dfall']=[mix(dirt(i,r=.52,d=.46),kick(i,r=.5,d=.26,g=-1),big(r=q,d=.36,lp=900,g=-4),crumbs(i+2,d=.42,r=.6,at=.06,g=-10)) for i,q in ((0,.64),(1,.7))]
    s['dsack']=[mix(o('OBJBag_ToolBagDrop_OS_01',d=.2,r=q,lp=1500,fo=.1),kick(i,r=.74,d=.14,g=-3),crumbs(i,d=.24,r=.86,fi=.006,g=-7,at=.015)) for i,q in ((0,.92),(2,1),(4,.86))]
    s['dboot']=[mix(o(N('FEETHmn_ShoeWoodLand',1+i),d=.15,r=q,lp=1700),slap(1,d=.1,r=.72,lp=1500,g=-6),kick(i+1,g=-6)) for i,q in ((0,.8),(1,.86))]
    s['dpot']=[mix(o('METLImpt_CanDrop_OS_01',d=.15,r=q,lp=1700,fo=.1),kick(i,g=-5),wood('wood_click3',r=.6,g=-7)) for i,q in ((0,.5),(3,.54))]
    s['dbkt']=[mix(o('METLImpt_BucketDrop_OS_01',.255,d=.24,r=q,lp=2600,fo=.14),wood('wood_click3',r=.7,lp=1900,g=-7),kick(i,r=.7,d=.16,g=-4),crumbs(i,d=.3,r=.72,at=.05,g=-8),dirt(i,r=.6,d=.2,g=-8)) for i,q in ((0,.82),(2,.9),(3,.78))]
    s['flap']=[mix(*[o(N('CLOTHMvmt_ClothingMovement',1+(i+j)%4),d=.11,r=1.1,hp=200,lp=2400,fi=.006,at=.075*i,g=-i*1.4) for i in range(7)]) for j in (0,1)]
    # (the town's mole: soft and low, she is met all day long. Daniel, 26 December 2026: her sounds must not nag the ear)
    s['mole']=[eep(1.25,lp=2100,fi=.03),wee(1.35,d=.4,lp=2000,fi=.03),mix(eep(1.2,d=.2,lp=2100,fi=.03),eep(1.36,d=.27,at=.16,lp=2100,fi=.03,g=-3))]
    import mole;s['mtlk']=list(mole.TALK().values())   # the town's mole speaks a language of her own, a recipe of its own, mole.py: one take for every syllable
    s['pop']=[mix(o(N('FEETHmn_ShoeDirtRun',i),d=.2,r=.9,lp=2400),o('UIClick_CasualPopsConfirm_OS_01',d=.16,r=.6,g=-3)) for i in (1,3)]
    s['cluck']=[e('3-187549-A-6',a,d=d,fi=.006,hp=300) for a,d in ((.72,.15),(.94,.19),(.49,.11))]
    s['meow']=[e('5-256452-A-5',d=.82,hp=250),e('2-110010-A-5',d=.55,hp=250),e('5-214759-A-5',d=.75,hp=250)]
    # the crow of the valley: one short call each, a little lower and softer than the bird on the recording
    s['caw']=[e('4-188287-A-9',a,d=d,fi=.012,hp=220,r=.9,lp=3200) for a,d in ((.05,.24),(.65,.22),(2.53,.23))]
    s['bell']=[mix(e('5-219044-A-46',1.56,d=2.6,r=.8,hp=160,lp=1500,fi=.004,fo=1.8))]
    # the ear trumpet's roar: a real horn, short and low, on top of the thump of the blow
    s['horn']=[mix(v('Brass/F Horn/sus/MOHorn_sus_'+n,d=.5,lp=1500,fi=.012,fo=.3),kick(i,g=-5),dirt(i,g=-9)) for i,n in ((1,'A#1_v3_1'),(2,'D#1_v3_1'),(3,'A#1_v2_1'))]
    # --- little tunes ---
    s['tic']=[mix(o('CLOCKTick_ClockCreepy_OS_01',.585,d=.12,r=.78,lp=2200),wood('wood_click_mp',r=.7,g=-7)),mix(o('CLOCKTick_ClockCreepy_OS_01',1.115,d=.18,r=.78,lp=2200),wood('wood_click3',r=.7,g=-7))]
    # what goes well is plucked on the harp: a run of perfects climbs its strings, take by take (C major without its fourth and seventh)
    s['note']=[harp(m,d=1.1) for m in (67,69,72,74,76,79,81,84,86)]
    s['good']=[mix(mar('G4',d=.45),mar('C6',r=.75,d=.3,g=-9))]
    s['go']=[mix(mar('C4',d=.6),mar('G4',d=.6,at=.03,g=-1),mar('B4',r=1.0595,d=.6,at=.06,g=-1))]
    s['gem']=[mix(harp(79,d=1,g=-1),harp(84,at=.09,d=1.2,g=-1),glock('C7',at=.09,g=-19,lp=6000))]
    s['joy']=[mix(harp(60,g=-3,d=1),harp(67,at=.08,g=-2,d=1),harp(72,at=.16,d=1.2),harp(76,at=.25,g=-1,d=1.4))]
    s['lvl']=[mix(*[harp(m,at=.085*i,g=-3+.4*i,d=1.5) for i,m in enumerate((55,60,64,67,72,76))])]
    s['won']=[o('MUSCStngr_VictoryMallet_OS_01',d=2.9,fo=1)]
    s['lost']=[o('MUSCStngr_LossMallet_OS_01',d=3.1,fo=1)]
    s['relic']=[mix(o('UIMisc_BelltreeUp_OS_01',d=2.2,r=.8,lp=2800,fo=1.2,g=-9),o('MUSCStngr_LevelUpOrchestral_OS_02',d=2.4,fo=1,at=.5))]
    s['rail']=[mix(o(N('METLImpt_MetalHitSurface',4),d=.12,r=.6,lp=1900),o(N('METLImpt_MetalHitSurface',1),d=.12,r=.64,at=.09,g=-3,lp=1900)),mix(o(N('METLImpt_MetalHitSurface',4),d=.12,r=.56,lp=1900),o(N('METLImpt_MetalHitSurface',1),d=.12,r=.6,at=.1,g=-3,lp=1900))]
    s['nail']=[mix(chop(i,r=q,lp=3000,fi=.002),kick(i,g=-6),o(N('METLImpt_MetalHitSurface',5),d=.1,r=1,lp=2600,g=-10)) for i,q in ((0,.84),(1,.78),(2,.88))]
    return s
def enc(y):
    r=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-ar','32000','-c:a','libmp3lame','-q:a','6','-write_xing','0','-id3v2_version','0','-f','mp3','-'],input=y.astype('<f4').tobytes(),capture_output=True,check=True);return r.stdout
if __name__=='__main__':
    out=sys.argv[1];only=set(sys.argv[2:]);s=S();PL=played();T=[(k,i,fin(y)) for k,l in s.items() if not only or k in only for i,y in enumerate(l)]
    with ThreadPoolExecutor(4) as X:T=list(X.map(lambda t:(t[0],t[1],guard(t[2],PL.get(t[0],.4),OFTEN.get(t[0],'now'))),T))
    wav=os.environ.get('WAV');wav and os.makedirs(wav,exist_ok=True)
    with ThreadPoolExecutor(8) as X:B=list(X.map(lambda t:enc(t[2]),T))
    d={}
    for (k,i,y),b in zip(T,B):
        d.setdefault(k,[]).append(base64.b64encode(b).decode());wav and sf.write(f'{wav}/{k}_{i+1}.wav',y,SR)
        m=np.abs(y).max();print(f'{k}_{i+1:<2d} {len(y)/SR:5.2f}s peak {m:.2f} weight {W(y):.3f} {len(b)/1024:5.1f} KB')
    head='// Deepshift sound effects: small MP3s made from real recordings (see CREDITS.md). Built by music-src/sfx/mk.py: do not edit by hand.\n'
    open(out,'w').write(head+'window.SFXD='+json.dumps(d,separators=(',',':'))+';\n');print(len(d),'sounds',len(T),'takes %.1f s'%sum(len(t[2])/SR for t in T),'%.0f KB'%(os.path.getsize(out)/1024))
