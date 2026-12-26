# The sounds of the opening (page start/): an old miner drives a fence post into the ground with a wooden mallet, it keeps coming back up, one huge blow sends it down a deep hole,
# and somebody down there knocks back. Real recordings only, cut and mixed with the helpers of mk.py; sources.md says where each one comes from (heading "The opening").
#   python3 music-src/sfx/opening.py start/sfx.js          builds the file (the clips below, and those of v2 the scene needs too, so that the page loads only this one) and checks all of it
#   python3 music-src/sfx/opening.py start/sfx.js check    only the check
# LV is the volume each clip is meant to be played at (what SV is in v2), HO how often one hears it: with both every take goes through ear.guard(), so nothing grates on the ear.
import sys,os,re,json,base64,subprocess,numpy as np,soundfile as sf
from concurrent.futures import ThreadPoolExecutor
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.ndimage import maximum_filter1d,gaussian_filter1d
from mk import L,o,e,N,mix,gl,later,load,fin,W,SR,big,kick,dirt,chop
from ear import guard,meas,edge,LIMIT
LV=dict(pst=.42,pstB=1,pop=.5,crp=.2,fal=.62,kn=.62,ku=.36,crk=.4,slid=.5,brk=.7,hen=.24,henS=.4,flp=.3,brd=.09,eve=.07)
HO=dict(pst='always',pstB='blow',pop='often',crp='often',fal='rare',kn='now',ku='now',crk='often',slid='now',brk='blow',hen='often',henS='often',flp='often',brd='always',eve='always')
# out of v2/sfx.js as they are: the swings, what falls on the ground (a big creature, a small one, the miner himself with his tool), its last cry, knuckles, a bite, the roll, his voice, and the strings of the harp the buried title is played on
OLD='swL swM swH stomp stR stM thud tock ratD bruD knk munch roll hurt hurtH eff chg note anv pick pickP crack rubble dpot kinS slip lift liftL gate stB'.split()
LOOP=dict(brd=20,eve=16);PRE=.25   # how long each loop is, seconds; the file holds PRE more of it on both sides, so any piece of exactly that length closes on itself, whatever an MP3 puts in front
def near(n,t,w=.05):
    """where the blow near t really begins"""
    y=load(n)[0];a=max(0,int((t-.02)*SR));z=maximum_filter1d(np.abs(y[a:int((t+w)*SR)]),int(.004*SR));k=z.argmax();b=np.where(z[:k+1]<z[k]*.07)[0];return max(0,(a+(b[-1] if len(b) else 0))/SR+.001)
def F(y,hp=0,lp=0,n=2):
    if hp:y=sosfilt(butter(n,hp,'hp',fs=SR,output='sos'),y)
    if lp:y=sosfilt(butter(n,lp,'lp',fs=SR,output='sos'),y)
    return y
g_=lambda y,d:y*10**(d/20)
one=lambda y:y/(np.abs(y).max()+1e-9)
def soft(y,k=3):
    """many crumbs, none of them louder than the rest: what sticks out of the sound is taken down"""
    e=gaussian_filter1d(maximum_filter1d(np.abs(y),int(.006*SR)),int(.003*SR));m=np.sqrt(gaussian_filter1d(y*y,int(.09*SR)))*k+1e-6;return one(y*np.minimum(1,m/(e+1e-9)))
# the wood of the post: four knocks on a block of wood (RutgerMuller), an octave down; under it a log that is dropped, earth, and the thump one feels
KN='e:1-103999-A-30';post=lambda i,**k:L(KN,near(KN,(.02,.26,.47,.70)[i%4]),**{**dict(d=.1,r=.5,lp=2400,fi=.0015),**k})
# a knock on a door, dry and close (colo777), and the same hand on the same door with more weight (only knocks that are not cut off at the top in the recording)
KD='e:5-251426-A-30';KB='e:5-251426-B-30';door=lambda i,**k:L(KD,near(KD,(.36,3.56,4.45,4.67)[i%4]),**{**dict(d=.17,r=.9,lp=3200,fi=.001),**k});body=lambda i,**k:L(KB,near(KB,(1.43,1.64,1.86)[i%3]),**{**dict(d=.15,r=.88,lp=620,fi=.001),**k})
# a second door, of thick wood (semccab): what one still hears as deep on a phone's little speaker
KW='e:3-154378-A-30';tonk=lambda i,**k:L(KW,near(KW,(.64,.25)[i%2]),**{**dict(d=.13,r=.9,lp=900,fi=.001),**k})
# knuckles on a door, light and high (ragamuffin): his own, and the bone on top of the knock from below
KR='e:4-186518-A-30';rap=lambda i,**k:L(KR,near(KR,(3.41,3.59,3.93,4.26)[i%4]),**{**dict(d=.1,r=1.3,lp=2700,fi=.001),**k})
DL='o:FEETHmn_ShoeDirtLand_OS_0';clod=lambda i,**k:L(DL+'12'[i%2],near(DL+'12'[i%2],(.015,.14)[i%2],.03),**{**dict(d=.07,r=.8,lp=900,fi=.002,fo=.045),**k})
drop=lambda i,**k:L('e:3-156907-A-15',near('e:3-156907-A-15',(.40,1.38,2.21)[i%3]),**{**dict(d=.1,lp=2600,fi=.001),**k})   # one drop into deep water: a short hollow plop that climbs, as a cork does
# earth and stones: steps on gravel and leaves, on a gravel path
soil=lambda i,**k:e(*[('4-218304-A-25',.48),('4-218304-A-25',1.2),('4-218304-A-25',2.52),('4-218304-A-25',3.28),('4-218304-B-25',.5),('4-117627-A-25',1.38),('4-218304-A-25',3.98),('4-117627-A-25',3.68)][i%8],**{**dict(d=.42,r=.62,hp=130,lp=1900,fi=.03,fo=.2),**k})
trick=lambda a,**k:e('4-218304-B-25',a,**{**dict(d=.6,r=.62,hp=200,lp=1800,fi=.12,fo=.3),**k})   # crumbs that trickle
stone=lambda t,**k:L('e:4-218304-B-25',near('e:4-218304-B-25',t),**{**dict(d=.07,r=.7,hp=220,lp=2300,fi=.001),**k})   # one small stone
# the shaft: the echo of a real hall (what is left of the steps in a factory hall, 1-155858-E, once the step itself is over), and the two walls close by that throw every knock to and fro
def hall(T=1.5):
    a='e:1-155858-E-25';y=load(a)[0];H=np.zeros(int(2.1*SR));at=0;x=int(.08*SR)
    for t in (.40,1.49,2.57,3.64):
        s=near(a,t)+.075;z=F(y[int(s*SR):int((s+.37)*SR)].copy(),150,2600);z/=np.sqrt((z*z).mean())+1e-9;w=np.ones(len(z));w[:x]=np.sin(np.linspace(0,np.pi/2,x));w[-x:]=np.cos(np.linspace(0,np.pi/2,x));H[at:at+len(z)]+=z*w;at+=len(z)-x
    return H[:at]*10**(-3*np.arange(at)/SR/T)
def down(y,far,lp,T,pitch=1):
    """y as it is heard from a depth: far 0 (at the rim) to 1 (all but gone)"""
    if pitch!=1:y=np.interp(np.arange(int(len(y)/pitch))*pitch,np.arange(len(y)),y)
    y=F(y,0,lp);d=int(.0058*SR);z=np.concatenate([y,np.zeros(d*9)]);w=z.copy()
    for k in range(1,9):w[d*k:]+=(z[:-d*k])*(.30+.32*far)**k*(1 if k%2 else -.8)
    r=fftconvolve(F(w,140),HALL(T));r*=np.sqrt((w*w).sum()/(r*r).sum());w=np.concatenate([w,np.zeros(len(r)-len(w))]);return w*np.cos(far*1.25)+r*np.sin(far*1.25+.12)
_H={}
def HALL(T):return _H.setdefault(T,hall(T))
# the hen: one bird, close by (Oculus): she mutters, and once she is startled
HN='o:BIRDFowl_Chicken_OS_01';buk=lambda i,**k:L(HN,near(HN,(.36,.585,.80,1.46,1.75,2.38,2.68)[i%7],.05),**{**dict(d=.085,r=.9,hp=170,lp=2600,fi=.004,fo=.04),**k})
squawk=lambda a,d,r,g0,g1,**k:gl(L(HN,a,**{**dict(d=d,r=r,hp=240,lp=2300,fi=.012,fo=.09),**k}),g0,g1)
flap=lambda a,**k:o('CLOTHFlp_FlagFlapping_LOOP_01',a,**{**dict(d=.1,r=1.08,hp=110,lp=2100,fi=.02,fo=.05),**k})
def S():
    s={}
    # the mallet on the post: a round, dull tock with a bit of earth under it. Heard up to six times a second, so it is short and dark, and no two are alike
    s['pst']=[mix(post(i,r=r,d=.1,lp=1100),big(r=q,d=.13,lp=760,g=-3,fi=.002),kick(i,r=.8,d=.09,lp=420,g=-6),clod(i,r=.8+.05*i,g=-9,at=.003),*([soil(i,d=.12,r=.8,g=-25,at=.05,fi=.01,fo=.1)] if i in (1,3) else [])) for i,r,q in ((0,.44,.84),(1,.387,.74),(2,.48,.915),(3,.418,.79))]
    # the huge one: the wood first, then the ground under it gives, and crumbs run after. No long rumble, or it is a gun
    s['pstB']=[mix(post(0,r=.34,d=.12,lp=2400),post(2,r=.26,d=.1,lp=1100,g=-3),big(r=.62,d=.4,lp=800,g=-1,fi=.002),big(r=.44,d=.4,lp=420,g=-5,at=.012),chop(0,r=.42,d=.14,lp=1200,g=-8),kick(0,r=.42,d=.2,lp=300,g=-2,at=.018),clod(0,r=.44,d=.12,lp=700,g=-2,at=.02),dirt(1,r=.5,d=.4,lp=700,g=-10,at=.06),soil(0,d=.4,r=.55,g=-15,at=.16),soil(5,d=.3,r=.6,g=-19,at=.38),trick(.66,d=.3,r=.62,g=-22,at=.42))]
    # it shoots back up: a cork out of a bottle, only that the bottle is the ground
    s['pop']=[mix(gl(drop(d,r=r,d=.1),a,b),post(d,r=.8,d=.05,lp=1500,g=-9),clod(d,r=1,lp=1300,g=-9),kick(d,r=1.1,d=.07,lp=500,g=-8),soil(s1,d=.24,r=.8,g=-18,at=.07,fi=.02,fo=.18),stone(s2,g=-19,at=.2)) for d,r,a,b,s1,s2 in ((2,.8,.95,1.15,0,1.46),(0,.68,.8,1.5,5,2.35),(1,.92,.8,1.55,2,2.77))]
    # it creeps up: the earth trickles and shifts
    s['crp']=[mix(soft(trick(a,d=.62,r=.56,lp=1150,fi=.3,fo=.4)),later(.34,g_(soft(soil(b,d=.4,r=.55,lp=1100,fi=.12,fo=.4)),-3)),o(N('FEETHmn_ShoeGrassWalk',i),d=.4,r=.42,lp=420,g=-7,at=.05,fi=.25,fo=.4),stone(c,g=-13,at=.5,lp=1300),stone(f,g=-15,at=.78,r=.8,lp=1300)) for a,b,i,c,f in ((.42,0,1,2.35,2.77),(.9,3,3,2.77,2.35))]
    # down the hole: from wall to wall, sooner each time, each time further away, until nothing is left
    w=lambda i,r:mix(post(i,r=r,d=.1,lp=2400),big(r=r*1.75,d=.14,lp=900,g=-5),kick(i,r=.9,d=.08,lp=500,g=-9));y=np.zeros(int(5.4*SR))
    for t,i,r,far,g,lp,T,sec in ((0,0,.58,.0,-7,1500,.5,0),(.24,2,.56,.08,-1,2300,.6,.07),(.61,1,.55,.2,-2.5,1900,.8,0),(.93,3,.54,.32,-5,1550,.9,.06),(1.23,0,.53,.44,-8,1250,1.1,0),(1.5,2,.53,.55,-11.5,1000,1.25,.05),(1.74,1,.52,.65,-15,840,1.4,0),(1.96,3,.52,.74,-18.5,720,1.5,.04),(2.16,0,.51,.83,-22,620,1.6,0),(2.35,2,.5,.91,-26,540,1.7,0),(2.53,1,.5,1,-30,470,1.7,0)):
        z=g_(one(down(w(i,r),far,lp,T,1-.05*far)),g);a=int(t*SR);k=min(len(z),len(y)-a);y[a:a+k]+=z[:k]
        if sec:z=g_(one(down(w(i+1,r*1.12),far,lp,T)),g-7);a=int((t+sec)*SR);k=min(len(z),len(y)-a);y[a:a+k]+=z[:k]
    y=mix(y,soil(1,d=.4,r=.6,g=-16,at=.04),down(soil(3,d=.4,r=.6,g=-24),.3,1300,.9)[:int(1*SR)]);n=int(1*SR);y=y[:int(3.9*SR)];y[-n:]*=np.linspace(1,0,n)**1.5;s['fal']=[y]
    # KNOCK. Knuckles on wood, right below: dry, near, a little deep. No room, no echo
    s['kn']=[mix(door(i,r=r,lp=4200),body(i,r=r*.97,g=-5),tonk(i,r=r*q,g=-4),rap(i,r=r*1.056,d=.045,hp=1000,lp=3800,g=-6)) for i,r,q in ((0,.9,1),(1,.88,.98),(2,.91,.99),(3,.89,1.01))]
    # his own knuckles on the trodden ground: lighter, higher, shorter, with a little dust in it
    s['ku']=[mix(rap(i,r=r,d=.17,hp=420),clod(0,r=1.4+.1*j,d=.05,hp=420,lp=2200,g=-7),soil(j,d=.1,r=1,hp=420,lp=2200,g=-19,at=.02,fi=.004,fo=.08)) for i,j,r in ((0,0,1.44),(1,1,1.54),(2,2,1.48))]
    # a crack runs through hard earth
    s['crk']=[mix(o(N('GOREBone_BonesBreaking',b),a,d=.15,r=r,hp=380,lp=2300,fo=.08),chop(i,r=.8,d=.05,hp=250,lp=1500,g=-8),e('5-263491-A-25',c,d=.13,r=.85,hp=380,lp=2300,g=-4,at=.035,fi=.004,fo=.08)) for i,b,a,r,c in ((0,3,.23,.86,.33),(1,2,.29,.9,1.88),(2,3,.23,.78,4.78))]
    # a piece of the bank breaks off: the roots tear, the sod drops, earth runs after it and a few stones
    s['slid']=[mix(o(N('FEETHmn_ShoeGrassRun',2),d=.37,r=.66,hp=120,lp=1900,fi=.02,g=-3),o(N('FEETHmn_ShoeGrassLand',1),d=.4,r=.62,lp=1300,at=.12),dirt(0,r=.6,d=.4,lp=700,g=-3,at=.14),soil(0,r=.56,at=.2,g=-5),soil(4,r=.6,at=.38,g=-7),soil(3,r=.6,at=.56,g=-10),trick(.42,d=.5,r=.7,at=.5,g=-13),*[stone(t,at=a,g=g,r=r) for t,a,g,r in ((1.46,.36,-9,.66),(2.35,.58,-11,.76),(2.77,.86,-13,.7),(1.46,1.1,-16,.8),(2.35,1.24,-20,.72))])]
    # the rim gives way: a crack, and earth and stones go down
    s['brk']=[mix(o(N('GOREBone_SkullCracking',1),d=.4,r=.55,lp=1700,g=-2),o(N('GOREBone_BonesBreaking',2),.29,d=.2,r=.6,lp=1900,g=-6,at=.05),big(r=.7,d=.36,lp=800,g=-3,at=.03),kick(0,r=.5,d=.24,lp=360,g=-3,at=.09),dirt(0,r=.5,d=.5,lp=900,g=-2,at=.12),soil(1,r=.5,d=.42,at=.2,g=-4),soil(5,r=.52,at=.34,g=-5),soil(2,r=.56,at=.55,g=-7),soil(6,r=.54,at=.78,g=-9),
        *[g_(later(a,one(down(stone(t,r=r),f,lp,1.1))),g) for t,a,g,r,f,lp in ((1.46,.42,-10,.5,.1,1900),(2.35,.66,-11,.56,.25,1600),(2.77,.92,-14,.52,.4,1300),(3.48,1.13,-17,.58,.5,1100),(1.46,1.34,-21,.55,.6,950))],trick(.42,d=.5,r=.6,at=.7,g=-16))[:int(1.95*SR)]]
    # the hen: she mutters to herself; startled she says it once out loud
    s['hen']=[mix(buk(0),buk(1,r=.86,g=-3,at=.13)),buk(3,r=.84,d=.11),mix(buk(4,r=.92,g=-4),buk(5,r=.87,at=.12)),mix(buk(2,r=.88),buk(6,r=.94,g=-5,at=.15))]
    s['henS']=[mix(buk(6,r=.95,g=-9,lp=2300),later(.1,squawk(2.752,.3,.86,1.02,.86))),mix(later(.0,squawk(2.752,.2,.94,1,.9,fo=.05)),buk(3,r=.95,g=-8,at=.24),buk(4,r=.9,g=-10,at=.35))]
    s['flp']=[mix(*[flap(a,g=-1.6*k,at=.108*k*(1+.03*k)) for k,a in enumerate(l)]) for l in ((1.545,.225,.66,8.42,1.545),(.225,1.545,8.42,.66,.225))]
    return s
# --- the two loops ---
def ring(y,n,x):
    """n samples of an even sound that close on themselves: the last x melt into the first"""
    y=y[:n+x].copy();q=np.linspace(0,np.pi/2,x);z=y[:n].copy();z[:x]=y[:x]*np.sin(q)+y[n:n+x]*np.cos(q);return z
def put(R,y,t,g=0):
    """y into the ring R from second t on, round the end if need be"""
    i=(int(t*SR)+np.arange(len(y)))%len(R);np.add.at(R,i,g_(y,g))
def cut(f,a,d,r=1):y=load('e:'+f)[0][int(a*SR):int((a+d)*SR)];return np.interp(np.arange(int(len(y)/r))*r,np.arange(len(y)),y)
def loops():
    ends=lambda y,a,b:y*np.minimum(1,np.arange(len(y))/max(1,int(a*SR)))*np.minimum(1,np.arange(len(y))[::-1]/max(1,int(b*SR)))
    # morning: light wind in trees with a bird far off (20 seconds of it as they were), and four short phrases of garden birds, far apart
    n=LOOP['brd']*SR;w=load('o:WINDVege_WindTreesBirdsFlies_LOOP_01')[0];b=ring(F(w[int(21*SR):int(43*SR)],380,3900),n,int(1.6*SR));b/=np.sqrt((b*b).mean());R=g_(b,-41)
    def far(f,a,d,lp,r=1):y=ends(one(F(cut(f,a,d,r),1700,lp,3)),.12,.3);return mix(y,.45*one(fftconvolve(y,HALL(1.1))))
    put(R,far('3-181132-A-14',.3,1.1,4200),1.5,-15);put(R,far('4-182795-A-14',.35,2.1,3400,.94),6.6,-22);put(R,far('3-181132-A-14',3.1,1.4,4000,.97),11.8,-17);put(R,far('4-187769-B-14',2.55,2.4,3300,.9),16.2,-23)
    # evening: soft crickets somewhere in the meadow (rayjensen), and two single ones that sing for a while and rest
    m=LOOP['eve']*SR;c=load('e:4-202749-A-13')[0];x=int(1.1*SR);even=lambda y:y/np.sqrt(gaussian_filter1d(y*y,int(.25*SR),mode='nearest'));p=even(F(c,170,1100,3))+.28*even(F(c,2600,4300,3));E=np.zeros(m);step=m//4
    for k in range(4):z=p[[0,int(.55*SR),int(.2*SR),int(.35*SR)][k]:][:step+x].copy();q=np.linspace(0,np.pi/2,x);z[:x]*=np.sin(q);z[-x:]*=np.cos(q);put(E,z,k*step/SR)
    E/=np.sqrt((E*E).mean());E=g_(E,-40);sing=lambda f,a,d,r,lp:ends(one(F(cut(f,a,d,r),1500,lp,3)),.9,1.2)
    put(E,sing('3-146033-A-13',.62,4.2,.72,3600),.8,-25);put(E,sing('4-195805-A-13',.0,4.9,.4,4200),5.2,-30);put(E,sing('3-146033-A-13',1.9,3.0,.69,3300),11.2,-28)
    return dict(brd=R,eve=E)
def lvl(R,w=.11):
    """a loop at the loudness every clip has, never near the ceiling"""
    y=np.concatenate([R[-SR:],R,R[:SR]]);k=w/W(y);return R*min(k,.8/np.abs(R).max())
def roll(R):p=int(PRE*SR);return np.concatenate([R[-p:],R,R[:p]])
def mp3(y,*how):return subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-',*how,'-c:a','libmp3lame','-write_xing','0','-id3v2_version','0','-f','mp3','-'],input=y.astype('<f4').tobytes(),capture_output=True,check=True).stdout
# 30 ms of silence come before a clip: an MP3 smears a knock that stands at its very beginning, up to 20 ms forwards, and the game, which looks for the first thing one hears, would play it that much late
enc3=lambda y:mp3(np.concatenate([np.zeros(int(.03*SR)),y]),'-ar','32000','-q:a','4')
encL=lambda y:mp3(y,'-ar','24000','-b:a','40k')
def dec(b):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','pipe:0','-f','f32le','-ar',str(SR),'-ac','1','pipe:1'],input=base64.b64decode(b),capture_output=True).stdout,'f4').astype(float)
def check(js):
    """every new clip as a browser gets it: how soon it begins, its ends, its peak, a loop's seam, and the ear's limits at the volume it is played at"""
    D=json.loads(re.search(r'\|\|\{\},(\{.*\})\);',js,re.S)[1]);bad=0;gone=[k for k in list(LV)+OLD if k not in D]
    for k in LV:
        for i,b in enumerate(D.get(k,[])):
            y=dec(b);a=max(0,np.argmax(np.abs(y)>.012)-60);z=y[a:];pk=np.abs(z).max();t0=np.argmax(np.abs(z)>pk*.3)/SR*1000;end=20*np.log10(np.abs(z[-int(.004*SR):]).max()/pk+1e-9);H,NL,C=LIMIT[HO[k]];m=meas(z*LV[k]);w=[]
            if k in LOOP:
                n=LOOP[k]*SR;p=int(.2*SR);q=y[p:p+n];r=edge(np.concatenate([q,q]))[2000:-2000];s=r[n-2000-90:n-2000+90].max()/np.percentile(r,99);e_=lambda u:np.sqrt((u*u).mean());st=20*np.log10(e_(q[-4410:])/e_(q[:4410]))
                w+=['seam'] if s>1.5 or abs(st)>4 else [];x=f'at the seam: click {s:.2f} of what is there anyway, step {st:+.1f} dB'
            else:x=f'in {t0:4.1f} ms, ends at {end:4.0f} dB';w+=(['late'] if t0>9 and k not in('crp','slid','hen','henS','flp') else [])+(['end'] if end>-34 else [])
            w+=(['clips'] if pk>.985 else [])+[n_ for n_,q_,l_ in (('harsh',m['harsh'],H),('rings',m['line'],NL),('clicks',m['click'],C)) if q_>l_+1.2];bad+=bool(w)
            print(f"{'BAD' if w else 'ok '} {k+'_'+str(i+1):7s}{len(z)/SR:6.2f}s at {LV[k]:.3f} peak {pk:.2f} {x} | loud {m['loud']:5.1f} harsh {m['harsh']:5.1f} (to {H}) line {m['line']:5.1f} at {m['at']:4.0f} Hz (to {NL}) click {m['click']:5.1f} (to {C}) {len(b)*3/4/1024:4.0f} KB {' '.join(w)}")
    if gone:print('missing:',*gone)
    print('ALL GOOD' if not bad and not gone else f'{bad+len(gone)} BAD');return bad+len(gone)
if __name__=='__main__':
    out=sys.argv[1]
    if 'check' in sys.argv[2:]:sys.exit(bool(check(open(out).read())))
    T=[(k,i,fin(y,-58 if k in('fal','brk','crp','slid','pstB') else -48)) for k,l in S().items() for i,y in enumerate(l)]
    with ThreadPoolExecutor(4) as X:T=list(X.map(lambda t:(t[0],t[1],guard(t[2],LV[t[0]],HO[t[0]])),T))
    A={k:roll(guard(lvl(R),LV[k],HO[k])) for k,R in loops().items()}
    d={}
    with ThreadPoolExecutor(8) as X:
        for (k,i,y),b in zip(T,X.map(lambda t:enc3(t[2]),T)):d.setdefault(k,[]).append(base64.b64encode(b).decode())
    for k,y in A.items():d[k]=[base64.b64encode(encL(y)).decode()]
    V=open(os.path.dirname(os.path.abspath(__file__))+'/../../v2/sfx.js').read();V=json.loads(V[V.index('{'):V.rindex('}')+1])
    for k in OLD:d[k]=V[k]
    head='// Deepshift, the opening: small MP3s made from real recordings (music-src/sfx/sources.md, "The opening"). Built by music-src/sfx/opening.py: do not edit by hand.\n'
    head+='// Loops: '+', '.join(f'{k} from .2 s, {n} s long (loopStart=.2, loopEnd={n}.2)' for k,n in LOOP.items())+'\n'
    os.makedirs(os.path.dirname(os.path.abspath(out)),exist_ok=True);open(out,'w').write(head+'window.SFXD=Object.assign(window.SFXD||{},'+json.dumps(d,separators=(',',':'))+');\n')
    wav=os.environ.get('WAV')
    if wav:
        os.makedirs(wav,exist_ok=True)
        for k in d:
            for i,b in enumerate(d[k]):y=dec(b);sf.write(f'{wav}/{k}_{i+1}.wav',y[max(0,np.argmax(np.abs(y)>.012)-60):],SR)
    check(open(out).read());print(len(d),'sounds, %.0f KB'%(os.path.getsize(out)/1024))
