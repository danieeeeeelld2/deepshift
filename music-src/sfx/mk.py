# Builds the game's sound effects from real recordings. Each take is one or more recorded layers (a cut of a file, its pitch, its
# filter, its level and its start), mixed, trimmed, levelled and written as a small mono MP3 inside sfx.js.
# python3 music-src/sfx/mk.py v2/sfx.js   (the recordings are not in the repo: sources.md says where each one comes from)
import numpy as np,soundfile as sf,json,base64,subprocess,os,sys,functools
from concurrent.futures import ThreadPoolExecutor
from scipy.signal import resample,butter,sosfilt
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
glock=lambda n,**k:v(Q+f'Glock/glock_medium_{n}',**{**dict(d=1.1,fo=.7),**k})
mar=lambda n,**k:v(Q+f'Marimba/Marimba_hit_Outrigger_{n}_loud_01',**{**dict(d=.6,fo=.35),**k})
# creatures: each has the voice of what it is, whatever its strength. A rat squeaks; a mole sniffs, snuffles and squeaks lower
snort=lambda i,r=1.5,**k:e('3-257858-A-2',[.246,.75,2.775,3.48,4.473][i%5],**{**dict(d=.2,r=r,hp=320,lp=4600,fi=.008,fo=.09),**k})
sniff=lambda i,r=1.2,**k:e(['5-234335-A-23','5-234335-A-23','3-112557-B-23','3-112557-B-23'][i%4],[2.484,.296,1.469,1.033][i%4],**{**dict(d=.25,r=r,hp=600,lp=6000,fi=.03,fo=.1),**k})
eep=lambda r=1.75,**k:e('4-232495-A-6',1.10,**{**dict(d=.36,r=r,hp=420,lp=5600,fi=.008,fo=.14),**k})
wee=lambda r=2.1,**k:e('4-133047-C-5',2.9,**{**dict(d=.4,r=r,hp=420,lp=5000,fi=.01,fo=.15),**k})
def charge(q):
    """a mole about to charge: it snorts faster and higher while its claws scrape the dirt, then a squeak"""
    t=[0,.21,.40,.57,.72];return mix(*[sniff(i,(1.0+.12*i)*q,at=t[i]/q,g=-4+i) for i in range(5)],*[snort(i,(1.1+.13*i)*q,at=t[i]/q,g=-11+i) for i in range(5)],*[gravel(i,d=.17,r=1.1*q,hp=700,lp=3600,at=(t[i]+.07)/q,g=-15,fo=.1) for i in (0,1,2,3)],wee(2*q,at=.86/q,g=-1))
def S():
    s={}
    # --- feet ---
    s['stD']=[mix(o(N('FEETHmn_ShoeDirtWalk',i),d=.27,r=.9,lp=5200),o(N('FEETHmn_ShoeConcreteWalk',i),d=.1,r=.8,g=-9)) for i in range(1,6)]
    s['stS']=[o(N('FEETHmn_ShoeConcreteWalk',i),d=.18,r=[1,.96,1.04,.93,1.02][i-1]) for i in range(1,6)]
    s['stM']=[mix(o(N('FEETHmn_ShoeDirtRun',i),d=.26,r=.78,lp=3000),o(N('FEETHmn_ShoeConcreteWalk',i),d=.12,r=.72,g=-4)) for i in range(1,6)]
    s['stB']=[mix(o(N('FEETHmn_ShoeDirtRun',i),d=.3,r=.6,lp=1800),o(N('FGHTImpt_Kick',i),d=.18,r=.8,g=-5,lp=900)) for i in range(1,4)]
    s['stR']=[mix(o(N('FEETHmn_ShoeDirtRun',i),d=.12,r=1.7,hp=500),o(N('FEETHmn_ShoeDirtRun',i+1),d=.1,r=1.9,hp=600,g=-3,at=.075)) for i in range(1,5)]
    s['land']=[mix(o(N('FEETHmn_ShoeDirtLand',i),d=.34,r=.9,lp=4500),o(N('FGHTImpt_Kick',i),d=.14,g=-8,lp=1200)) for i in (1,2)]
    # --- air ---
    s['roll']=[mix(o(N('SWSH_Swoosh',a),d=.42,r=.8,fi=.01),o(N('WHSH_WhooshMedium',b),d=.24,r=.72,g=-3,fi=.01,at=.03),o(N('CLOTHMvmt_ClothingMovement',c),d=.4,g=-9,at=.05),o(N('FEETHmn_ShoeDirtLand',1+b%2),d=.26,g=-11,lp=3500,at=.27)) for a,b,c in ((1,1,1),(3,2,4),(6,3,2))]
    s['swL']=[o(N('WHSH_WhooshSmall',1),d=.2,r=1.05,fi=.008),o(N('WHSH_WhooshSmall',2),d=.2,r=.95,fi=.008),o(N('WHSH_WhooshSmall',3),d=.24,r=1.08,fi=.008),o(N('WHSH_WhooshMedium',1),d=.22,r=1.35,fi=.008)]
    s['swM']=[o(N('SWSH_Swoosh',i),d=.32,r=q,fi=.008) for i,q in ((1,1.05),(3,1),(4,1.08),(6,.98))]
    s['swH']=[mix(o(N('SWSH_Swoosh',i),d=.4,r=.66,fi=.01),o(N('WHSH_WhooshMedium',j),d=.26,r=.6,g=-4,fi=.01)) for i,j in ((2,1),(5,2),(6,3))]
    # --- the pick on rock: iron, a knock of stone, a little grit ---
    s['pick']=[mix(o(N('METLImpt_MetalHitSurface',a),d=.17,r=q,hp=500,g=-3),chop(b,r=.82,lp=3600),o(N('FGHTImpt_PunchRegular',c),d=.12,lp=1200,g=-5),gravel(b,g=-13,at=.03,d=.22)) for a,b,c,q in ((3,0,1,1),(5,1,2,1.04),(3,2,3,.93),(5,3,4,.97),(2,1,5,1.1),(1,0,6,1.2))]
    s['pickP']=[mix(o(N('METLImpt_MetalHitSurface',a),d=.34,r=.92,hp=400,g=-3),chop(b,r=.66,lp=3000),o(N('FGHTImpt_PunchHarder',c),d=.2,g=-3),o(N('GOREBone_SkullCracking',1+c%2),d=.4,r=.8,hp=300,g=-9,at=.02),gravel(b,g=-9,at=.05,d=.36)) for a,b,c in ((3,0,1),(5,1,2),(2,2,3))]
    s['glance']=[mix(o(N('METLImpt_MetalHitSurface',a),d=.16,r=q,hp=900),chop(b,r=1.1,g=-9)) for a,b,q in ((4,0,1.15),(5,1,1.3))]
    s['crack']=[mix(o(N('GOREBone_SkullCracking',i),d=.52,r=.68),o(N('GOREBone_BonesBreaking',i),d=.45,r=.6,g=-6),gravel(i,d=.46,r=.8,g=-6,at=.1),o(N('FGHTImpt_PunchHarder',i),d=.2,g=-6)) for i in (1,2)]
    s['rubble']=[mix(o(N('FGHTImpt_Kick',i),d=.2,r=.7,g=-2),o('WOODImpt_LargeWoodDrop_OS_01',d=.34,r=.75,lp=1600,g=-3),gravel(i,d=.5,r=.7,at=.04),gravel(i+2,d=.42,r=.85,g=-4,at=.2),o(N('FEETHmn_ShoeDirtLand',1+i%2),d=.45,r=.6,at=.02,g=-3)) for i in (1,2,3)]
    s['dig']=[mix(o(N('FEETHmn_ShoeDirtLand',1+i%2),d=.5,r=.62),gravel(i,d=.5,r=.72,at=.08),gravel(i+3,d=.45,r=.8,at=.3,g=-2),o('WOODFric_LargeWoodMetalDrag_OS_01',.3+i*.5,d=.6,r=.75,lp=1300,g=-7,fi=.05,fo=.3)) for i in range(3)]
    # --- blows on flesh ---
    slap=lambda i,**k:o(['OBJBag_CanvasCaseDrop_OS_01','FGHTImpt_PunchHarder_OS_01'][i%2],**{**dict(d=.13,lp=4200),**k})
    s['hit']=[mix(o(N('FGHTImpt_PunchRegular',i),d=.22,g=-1),slap(i,r=[1,1.12,.94,1.06,1.18,.9][i-1],g=-4),v(P+f'varWood/slapstick_quiet{1+i%2}',d=.07,r=.7,lp=3200,g=-10)) for i in range(1,7)]
    s['hitH']=[mix(o(N('FGHTImpt_PunchHarder',i),d=.3),o(N('FGHTImpt_Kick',i),d=.24,r=.82,g=-2),slap(1,r=.8,g=-3,d=.2),o('WOODImpt_LargeWoodDrop_OS_01',d=.2,r=1.1,lp=1800,g=-7)) for i in range(1,5)]
    s['hitC']=[mix(o('FGHTImpt_PunchHardest_OS_01',d=.32,lp=2600),slap(1,r=.86,g=-3,d=.2,lp=3400),o(N('FGHTImpt_Kick',1+i),d=.22,r=.8,g=-4),o(N('WEAPSwrd_Sword',1+i%2),d=.34,r=q,g=-19,lp=4200,fo=.24)) for i,q in ((0,.92),(1,1.05),(2,1.1))]
    s['cut']=[mix(o(N('WHSH_WhooshSmall',b),d=.18,r=1.12,g=-3,fi=.006),slap(1,d=.09,r=q,g=-3,lp=3600,at=.015),o(N('FGHTImpt_PunchRegular',c),d=.12,g=-4,lp=1800,at=.015),o(N('WEAPSwrd_Sword',a),d=.12,r=q,hp=600,lp=4400,g=-17)) for a,b,c,q in ((1,1,1,1.05),(1,2,3,1.18),(2,3,4,1.25),(1,1,5,.95))]
    s['ham']=[mix(o(N('FGHTImpt_PunchHarder',i),d=.32,r=.85),o(N('FGHTImpt_Kick',i),d=.3,r=.66),o('METLImpt_BucketDrop_OS_01',d=.3,r=.8+.06*i,lp=2600,g=-6),slap(1,d=.2,r=.7,g=-3)) for i in (1,2,3)]
    s['block']=[mix(o(N('METLImpt_MetalHitSurface',a),d=.36,r=q,g=-2,fo=.22),chop(b,r=.8,g=-3),o(N('FGHTImpt_Kick',c),d=.16,g=-4)) for a,b,c,q in ((2,0,1,.9),(4,1,2,.82),(5,2,3,.88))]
    s['parry']=[mix(o('WEAPSwrd_SwordClash_OS_01',d=.75,r=q,fo=.5),o(N('METLImpt_MetalHitSurface',2),d=.5,r=1.1,g=-7,fo=.35),o(N('FGHTImpt_PunchHarder',2),d=.12,g=-7)) for q in (1.02,1.12)]
    s['guard']=[mix(o(N('CLOTHMvmt_MovementWithGear',i),d=.4),o(N('METLImpt_MetalObjDrop',1),d=.1,r=1.3,g=-14,at=.05)) for i in (1,2)]
    s['shbrk']=[mix(o(N('GOREBone_SkullCracking',i),d=.55,r=.75),o(N('METLImpt_MetalObjDrop',2+i),d=.4,r=.9,g=-7,at=.03),gravel(i,d=.5,r=.8,g=-3,at=.08),o(N('FGHTImpt_PunchHarder',i),d=.25,g=-3)) for i in (1,2)]
    s['chg']=[mix(o('WEAPSwrd_SwordScrape_OS_02',.12,d=.4,r=1.1,fi=.02),v(Q+'Triangle6-Hit_v1_rr1_Sum',d=.5,r=.8,g=-11,fo=.4,at=.05))]
    s['stag']=[mix(v(Q+'gongHit_p',d=.8,r=1.5,g=-2,fo=.6),o(N('GOREBone_SkullCracking',1),.13,d=.3,r=.9,g=-5))]
    s['perf']=[mix(o(N('WHSH_WhooshMedium',2),d=.24,r=1.1,g=-4,fi=.008),glock('G6',g=-3,at=.02,d=.9),glock('C7',g=-7,at=.09,d=.9),v(Q+'Triangle6-Hit_v2_rr1_Sum',d=.8,g=-11,fo=.6,at=.02))]
    # --- the miner's voice: an old man's low grunt, into his beard ---
    s['hurt']=[mix(o('VOXMale_'+q,a,d=.29,r=.8,lp=1800,fi=.018,fo=.15),o('OBJBag_CanvasCaseDrop_OS_01',d=.13,r=.8,lp=900,g=-9)) for q,a in (('Male01Death_OS_02',.05),('Male02Death_OS_03',.38),('Male01Death_OS_03',.04))]
    s['eff']=[o('VOXMale_Male02Hurt_OS_03',.03,d=.2,r=.74,lp=1900,fi=.014,fo=.1),o('VOXMale_Male02Hurt_OS_03',.03,d=.24,r=.68,lp=1700,fi=.02,fo=.13)]
    s['puff']=[e('5-238492-A-23',0,d=.6,r=.9,hp=250,lp=3000,fi=.09,fo=.3),e('5-234335-A-23',.29,d=.42,r=.85,hp=250,lp=3000,fi=.09,fo=.22)]
    # --- creatures ---
    s['ratA']=[wee(2.7,d=.42),eep(2.35),mix(eep(2.3,d=.24),wee(2.8,d=.36,at=.12))]
    s['ratH']=[eep(2.5,d=.32),wee(2.9,d=.36),eep(2.25,d=.3)]
    s['ratD']=[gl(wee(2.6,d=.56),1.1,.62),gl(eep(2.2,d=.4),1.1,.6)]
    s['ratC']=[mix(eep(2.3,d=.28),eep(2.45,d=.28,at=.18),wee(2.7,d=.5,at=.36))]
    s['bruA']=[mix(sniff(0,1.15,g=-5),sniff(1,1.25,g=-4,at=.15),eep(1.75,at=.27)),mix(snort(1,1.35,g=-7),sniff(2,1.2,g=-4),wee(2.1,at=.17)),mix(sniff(3,1.2,g=-5),eep(1.6,d=.2,at=.17),eep(1.95,at=.31))]
    s['bruC']=[charge(1)]
    s['bruH']=[eep(1.95,d=.24),wee(2.3,d=.3),mix(eep(1.75,d=.2),sniff(1,1.3,d=.2,g=-8,at=.08))]
    s['bruD']=[mix(gl(eep(1.7,d=.4),1.12,.6),sniff(0,.95,d=.3,g=-8,at=.4)),mix(gl(wee(2,d=.5),1.1,.62),sniff(1,.9,d=.34,g=-9,at=.4))]
    # the Burrow King is the same animal, only bigger, and he calls his rats with three squeaks
    s['kinA']=[mix(snort(2,1.2,g=-7,hp=240),sniff(0,.95,d=.3,g=-4),wee(1.62,d=.5,at=.24,lp=4000)),mix(sniff(3,.95,d=.3,g=-4),snort(1,1.25,g=-10,hp=240),wee(1.7,d=.28,at=.2,lp=4200),wee(1.85,d=.4,at=.38,lp=4200))]
    s['kinC']=[charge(.84)]
    s['kinH']=[mix(wee(1.75,d=.4,lp=4200),sniff(1,1.05,d=.24,g=-6,at=.12)),mix(sniff(2,1,d=.2,g=-5),wee(1.9,d=.34,at=.09,lp=4400)),wee(1.68,d=.36,lp=4000)]
    s['kinD']=[mix(gl(wee(1.9,d=.5,lp=4200),1.05,.6),gl(eep(1.75,d=.36),1,.6)*.6,sniff(0,.85,d=.34,g=-7,at=.42),sniff(1,.8,d=.34,g=-10,at=.68))]
    s['kinL']=[mix(wee(1.9,d=.36),wee(2,d=.36,at=.24),wee(1.75,d=.6,at=.48))]
    s['stomp']=[mix(o(N('FGHTImpt_Kick',i),d=.3,r=.6),o('WOODImpt_LargeWoodDrop_OS_01',d=.36,r=.8,lp=2200),o(N('FEETHmn_ShoeDirtLand',i),d=.5,r=.6,g=-2),gravel(i,d=.45,r=.75,g=-6,at=.06)) for i in (1,2)]
    # --- blasts, skills, spells ---
    s['boom']=[mix(o('FGHTImpt_PunchHardest_OS_01',d=.4,r=.6),e('5-156999-A-19',1.18,d=1,r=q,g=-1,fi=.004,fo=.8),o(N('FGHTImpt_Kick',1),d=.3,r=.5),gravel(1,d=.5,r=.7,g=-8,at=.14)) for q in (1.15,1.35)]
    s['fuse']=[o('VEGELeaf_MovementThroughBushes_OS_01',3.64,d=.46,r=1.7,hp=2500,fi=.02),o('VEGELeaf_MovementThroughBushes_OS_01',4.97,d=.42,r=1.8,hp=2500,fi=.02)]
    s['slam']=[mix(o('FGHTImpt_PunchHardest_OS_01',d=.4,r=.66),o(N('FGHTImpt_Kick',2),d=.34,r=.52),o('METLImpt_BucketDrop_OS_01',d=.34,r=.62,lp=1800,g=-6),gravel(3,d=.5,r=.65,g=-1,at=.05),gravel(4,d=.45,r=.8,g=-5,at=.24),o(N('GOREBone_SkullCracking',2),d=.4,r=.6,g=-6,at=.03))]
    s['smoke']=[mix(o('CLOTHFlp_FlagFlapping_LOOP_01',.03,d=.34,r=.8,fi=.01),o('HMNBrth_MaleBreathing_OS_01',1.09,d=.4,r=.7,g=-5,fi=.02),o(N('SWSH_Swoosh',2),d=.36,r=.75,g=-3))]
    s['stoneUp']=[mix(o('WOODFric_LargeWoodMetalDrag_OS_01',.5,d=.5,r=.8,lp=1800,fi=.02,fo=.2),o(N('FGHTImpt_Kick',4),d=.24,r=.7,at=.3),gravel(2,d=.42,r=.75,at=.05,g=-3),chop(1,r=.6,at=.32,g=-2))]
    s['fire']=[mix(o('CLOTHFlp_FlagFlapping_LOOP_01',2.77,d=.36,r=.72,fi=.01),o(N('SWSH_Swoosh',5),d=.4,r=.7),e('4-181563-A-12',.62,d=.24,r=.9,hp=600,g=-4,at=.08)),mix(o('CLOTHFlp_FlagFlapping_LOOP_01',1.56,d=.24,r=.66,fi=.01),o(N('SWSH_Swoosh',2),d=.4,r=.74),e('4-181563-A-12',1.28,d=.28,r=.9,hp=600,g=-4,at=.06))]
    s['fireL']=[mix(o('FGHTImpt_PunchHarder_OS_01',d=.3,r=.7),o('CLOTHFlp_FlagFlapping_LOOP_01',.03,d=.34,r=.6,g=-1),e('4-181563-A-12',1.69,d=.3,hp=500,g=-5,at=.08),o(N('FGHTImpt_Kick',3),d=.24,r=.6,g=-2))]
    s['cloud']=[mix(o('WATRBubl_WaterBubbles_LOOP_01',1.13,d=.62,r=.8,fi=.02,fo=.3),o('HMNBrth_MaleBreathing_OS_01',1.09,d=.4,r=.62,g=-4,fi=.03))]
    s['bolt']=[mix(e('4-156993-A-19',.75,d=1.4,r=1.15,fo=1),o('GLASBrk_WindowPaneSmallBreak_OS_01',d=.2,r=1.3,g=-8),o(N('GOREBone_BonesBreaking',1),d=.3,r=1.3,g=-7),o('FGHTImpt_PunchHardest_OS_01',d=.3,r=.7,g=-3))]
    s['zap']=[mix(o(N('GOREBone_BonesBreaking',3),.23,d=.16,r=1.5,hp=1200),o('UIClick_MetalClose_OS_01',d=.14,r=1.5,g=-8)),mix(o(N('GOREBone_BonesBreaking',2),.29,d=.16,r=1.6,hp=1200),o('UIClick_MetalClose_OS_01',d=.14,r=1.7,g=-8))]
    s['heal']=[mix(o('HMNBrth_MaleBreathing_OS_01',.04,d=.7,r=.9,g=-3,fi=.08),glock('G5',at=.12,g=-4),glock('C6',at=.24,g=-5),mar('C6',at=.12,g=-6))]
    s['drink']=[mix(o('GLASImpt_GlassBottleDrop_OS_01',d=.06,r=.8,g=-4),e('1-87565-A-29',2.79,d=.24,r=1.1,at=.08),e('1-87565-A-29',4.16,d=.26,r=1.12,at=.36)),mix(o('GLASImpt_GlassBottleDrop_OS_01',.19,d=.09,r=.85,g=-4),e('1-87565-A-29',1.39,d=.22,r=1.1,at=.09),e('1-87565-A-29',2.79,d=.24,r=1.2,at=.34))]
    s['glass']=[o('GLASImpt_GlassBottleDrop_OS_01',d=.1,r=1.05),o('GLASImpt_GlassBottleDrop_OS_01',.19,d=.12,r=.95)]
    # --- hands and things ---
    s['ui']=[o('UIClick_WoodConfirm_OS_01',d=.2),o('UIClick_WoodBack_OS_01',d=.16,r=1.1)]
    s['no']=[o('UIAlert_WoodError_OS_01',d=.36)]
    s['coin']=[o('OBJCoin_CoinsUI_LOOP_01',a,d=.2,fo=.12) for a in (.41,1.40,2.70)]
    s['buy']=[mix(o('OBJCoin_CoinDrop_OS_01',d=.5,fo=.2),o('OBJCoin_CoinsUI_LOOP_01',2.95,d=.2,g=-4,at=.03),chop(0,g=-9)),mix(o('OBJCoin_CoinsUI_LOOP_01',1.90,d=.24,g=-1),o('OBJCoin_CoinDrop_OS_01',d=.4,r=.94,at=.07,g=-3,fo=.2),chop(1,g=-9))]
    s['pay']=[mix(*[o('OBJCoin_CoinsUI_LOOP_01',a,d=.22,at=.11*i,g=-i) for i,a in enumerate((1.92,.41,2.95,1.40))],o('OBJCoin_CoinDrop_OS_01',d=.5,at=.36,g=-2,fo=.2))]
    s['equip']=[mix(o('OBJBag_KnapsackLeatherClose_OS_01',.12,d=.5),o(N('METLImpt_MetalObjDrop',1),d=.16,r=1.2,g=-9,at=.12)),mix(o('OBJBag_KnapsackLeatherOpen_OS_01',.12,d=.45),o(N('METLImpt_MetalObjDrop',1),d=.14,r=1.35,g=-10,at=.2))]
    s['charm']=[o('OBJKey_KeyDrop_OS_01',d=.36,r=1.02),o('OBJKey_KeyDrop_OS_02',d=.4,r=.9)]
    s['page']=[o('PAPRHndl_BookPageTurns_OS_01',a,d=d,fi=.01) for a,d in ((.32,.22),(2.02,.46),(.73,.5))]
    s['unlock']=[mix(o('MECHLock_DoorUnlockKey_OS_02',.2,d=1.15),o('DOORMetl_HatchClose_OS_01',.09,d=.4,r=1.2,g=-9,at=.75))]
    s['doorO']=[o('DOORWood_FrontDoorOpen_OS_01',d=.5),mix(o('DOORWood_FrontDoorOpen_OS_01',d=.42,r=.92),e('1-51805-C-33',.1,d=.5,r=1.1,g=-10,at=.12,fi=.05,fo=.25))]
    s['doorC']=[o('DOORWood_FrontDoorClose_OS_01',d=.4),o('DOORWood_OfficeDoorClose_OS_01',d=.48,r=.92)]
    s['lever']=[o('MECHLvr_LeverPull_OS_03',.2,d=.5),o('MECHLvr_LeverPull_OS_06',d=.36)]
    s['lift']=[mix(o('CHAINMvmt_ChainsCreepy_OS_02',.6,d=1.15,r=.9,fi=.06,fo=.45,g=-2),o('WOODFric_LargeWoodMetalDrag_OS_01',.4,d=1.1,r=.85,lp=1500,fi=.06,fo=.5,g=-3))]
    s['liftL']=[mix(o('DOORMetl_HatchClose_OS_01',.09,d=.5,r=.85),o('WOODImpt_LargeWoodDrop_OS_01',d=.4,r=.8,g=-3),o('CHAINMvmt_ChainsCreepy_OS_02',2.2,d=.5,g=-9,at=.12,fi=.03,fo=.3))]
    s['anv']=[anvil(i,r=q) for i,q in ((0,1),(3,.98),(4,1.02),(6,1),(7,.97))]
    s['forge1']=[mix(anvil(i,r=q,d=.46),o('METLImpt_HammerAnvil_OS_01',d=.9,r=p,g=-2,fo=.6),o(N('FGHTImpt_Kick',1),d=.16,g=-8)) for i,q,p in ((0,.86,.95),(4,.9,1.02),(6,.84,.9))]
    s['tweet']=[e('tw1',d=2),e('tw2',d=2)]
    s['rig']=[mix(o(N('METLImpt_MetalObjDrop',2),d=.34,g=-3),chop(2,r=.8),o(N('MECHLvr_LeverPull',6),d=.36,at=.14),anvil(1,at=.3,g=-5)),mix(o(N('METLImpt_MetalObjDrop',3),d=.36,g=-3),chop(3,r=.8),o(N('MECHLvr_LeverPull',3),.2,d=.4,at=.12),anvil(2,at=.32,g=-5))]
    s['rigUp']=[mix(v(Q+f'Ratchet1-Crank_v1_rr{i}_Sum',d=.19,r=.8),v(Q+f'Ratchet1-Crank_v1_rr{3-i}_Sum',d=.19,r=.9,at=.13),o(N('METLImpt_MetalObjDrop',1),d=.2,at=.26,g=-2)) for i in (1,2)]
    # --- wood, leaves, birds ---
    s['bubble']=[o('UIClick_CasualPopsConfirm_OS_01',d=.16,r=q) for q in (1,1.12,.9)]
    s['rustle']=[o('VEGELeaf_MovementThroughBushes_OS_01',a,d=d,fi=.02) for a,d in ((.28,.52),(3.64,.5),(4.97,.45))]
    s['creak']=[o('WOODFric_CreaksCreepy_OS_01',.24,d=.62,r=1.2,fi=.02,fo=.25),e('1-51805-C-33',.1,d=.6,r=.95,fi=.03,fo=.25),o('WOODFric_CreaksCreepy_OS_02',.1,d=.55,r=1.15,fi=.02,fo=.25)]
    s['tock']=[v(P+'varWood/wood_click_mp',d=.14),v(P+'varWood/wood_click3',d=.15),chop(3,d=.14)]
    s['snap']=[mix(o(N('GOREBone_BonesBreaking',2),d=.5,r=.85),o('VEGELeaf_MovementThroughBushes_OS_01',1.81,d=.6,g=-6,at=.05,fi=.02))]
    s['thud']=[mix(o('OBJBag_CanvasCaseDrop_OS_01',d=.3),o('WOODImpt_LargeWoodDrop_OS_01',d=.24,g=-5,lp=1500)),mix(o('OBJBag_ToolBagDrop_OS_01',d=.32),o(N('FEETHmn_ShoeDirtLand',1),d=.3,g=-6))]
    s['flap']=[mix(*[o(N('CLOTHMvmt_ClothingMovement',1+(i+j)%4),d=.09,r=1.5,hp=300,at=.07*i,g=-i*1.4) for i in range(7)]) for j in (0,1)]
    s['mole']=[mix(sniff(1,1.5,d=.2,g=-7),eep(2.2,at=.12)),wee(2.5,d=.34),mix(eep(2.1,d=.18),eep(2.4,d=.24,at=.13))]
    s['pop']=[mix(o(N('FEETHmn_ShoeDirtRun',i),d=.2,r=1.1),o('UIClick_CasualPopsConfirm_OS_01',d=.14,r=.7,g=-4)) for i in (1,3)]
    s['cluck']=[e('3-187549-A-6',a,d=d,fi=.006,hp=300) for a,d in ((.72,.15),(.94,.19),(.49,.11))]
    s['meow']=[e('5-256452-A-5',d=.82,hp=250),e('2-110010-A-5',d=.55,hp=250),e('5-214759-A-5',d=.75,hp=250)]
    s['bell']=[mix(e('5-219044-A-46',1.56,d=2.6,hp=200,fo=1.6))]
    # --- little tunes ---
    s['tic']=[o('CLOCKTick_ClockCreepy_OS_01',.585,d=.12),o('CLOCKTick_ClockCreepy_OS_01',1.115,d=.18)]
    s['note']=[mix(glock('C6',d=.9),mar('C6',g=-5,d=.4))]
    s['good']=[mix(mar('G4',d=.45),mar('C6',r=.75,d=.3,g=-9))]
    s['go']=[mix(mar('C6',d=.5),glock('C6',g=-4),mar('C4',d=.5,g=-3))]
    s['gem']=[mix(glock('G6',g=-1),glock('C7',at=.08),v(Q+'BellTree_Stroke2_v1_Sum',d=.9,g=-14,at=.04,fo=.6))]
    s['joy']=[mix(mar('C4',d=.5,g=-4),mar('G4',at=.09,d=.5,g=-2),mar('C6',at=.18,d=.6,g=-2),glock('C6',at=.18,g=-5),glock('G6',at=.29,g=-6))]
    s['lvl']=[o('MUSCStngr_LevelUpMallet_OS_01',d=2.3,fo=.9)]
    s['won']=[o('MUSCStngr_VictoryMallet_OS_01',d=2.9,fo=1)]
    s['lost']=[o('MUSCStngr_LossMallet_OS_01',d=3.1,fo=1)]
    s['relic']=[mix(o('UIMisc_BelltreeUp_OS_01',d=2.2,fo=1.2,g=-5),o('MUSCStngr_LevelUpOrchestral_OS_02',d=2.4,fo=1,at=.5))]
    s['rail']=[mix(o(N('METLImpt_MetalHitSurface',4),d=.12,r=.7),o(N('METLImpt_MetalHitSurface',1),d=.12,r=.75,at=.09,g=-3)),mix(o(N('METLImpt_MetalHitSurface',4),d=.12,r=.66),o(N('METLImpt_MetalHitSurface',1),d=.12,r=.7,at=.1,g=-3))]
    s['nail']=[mix(chop(i,r=q),o(N('METLImpt_MetalHitSurface',5),d=.1,r=1.3,g=-9)) for i,q in ((0,1),(1,.94),(2,1.05))]
    return s
def enc(y):
    r=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-ar','32000','-c:a','libmp3lame','-q:a','6','-write_xing','0','-id3v2_version','0','-f','mp3','-'],input=y.astype('<f4').tobytes(),capture_output=True,check=True);return r.stdout
if __name__=='__main__':
    out=sys.argv[1];only=set(sys.argv[2:]);s=S();T=[(k,i,fin(y)) for k,l in s.items() if not only or k in only for i,y in enumerate(l)]
    wav=os.environ.get('WAV');wav and os.makedirs(wav,exist_ok=True)
    with ThreadPoolExecutor(8) as X:B=list(X.map(lambda t:enc(t[2]),T))
    d={}
    for (k,i,y),b in zip(T,B):
        d.setdefault(k,[]).append(base64.b64encode(b).decode());wav and sf.write(f'{wav}/{k}_{i+1}.wav',y,SR)
        m=np.abs(y).max();print(f'{k}_{i+1:<2d} {len(y)/SR:5.2f}s peak {m:.2f} weight {W(y):.3f} {len(b)/1024:5.1f} KB')
    head='// Deepshift sound effects: small MP3s made from real recordings (see CREDITS.md). Built by music-src/sfx/mk.py: do not edit by hand.\n'
    open(out,'w').write(head+'window.SFXD='+json.dumps(d,separators=(',',':'))+';\n');print(len(d),'sounds',len(T),'takes %.1f s'%sum(len(t[2])/SR for t in T),'%.0f KB'%(os.path.getsize(out)/1024))
