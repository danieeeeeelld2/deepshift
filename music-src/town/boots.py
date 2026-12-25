# Boots in the Dark, the music of the fights in Deepshift: a village dance in seven, short, short, long, that has turned dangerous (A minor, 7/8 as 2+2+3, a step of two eighths at 146 a minute, 56 bars, 80.7 s).
# A stubborn riff in short cellos, hand drums tuned to the key, a bold tune for low horn, bassoon and clarinet. Makes out/fight.wav, one round of the loop: python3 boots.py, then python3 loop.py out/fight.wav out/fight.mp3
from compose import *; from scipy.ndimage import minimum_filter1d
U7=7; BARS=56; EI=60/146/2; SEC=EI*7
TEN,TUM,CON=.6,.45,.54      # how hard the three big drums are struck
# ---------------------------------------------------------------- the players
def onset(x,sr,win=.13,lev=.55):
    """when a recording really speaks: the first moment at more than half of its first strong level"""
    m=x.mean(1); e=np.sqrt(np.maximum(uf(m**2,int(.007*sr)),0)); return int(np.argmax(e>=lev*e[:int(win*sr)].max()))
def tight(I,at=.024,win=.13,lev=.55):
    """every recording of an instrument speaks at the same moment: `at` seconds after its beginning (the band has to be together at this speed)"""
    for q in I.S:
        sr=q['sr']; o=onset(q['x'],sr,win,lev); k=o-int(at*sr); x=q['x']; q['x']=x[k:] if k>0 else np.vstack([np.zeros((-k,2)),x])
        a=int(.008*sr); q['x']=q['x'].copy(); q['x'][:a]*=np.linspace(0,1,a)[:,None] if k>0 else 1
    I.lead=at; return I
def tune_short(I,L):
    """a plucked or bouncing string settles only after it has stopped: tune it by what is heard, the first L seconds, on its strongest partials"""
    for q in I.S:
        sr=q['sr']; g=q['x'].mean(1)[int((I.lead+.005)*sr):int((I.lead+L)*sr)]; n=2**18; F=np.abs(np.fft.rfft(g*np.hanning(len(g)),n)); fr=np.fft.rfftfreq(n,1/sr); f=440*2**((q['nom']-69)/12); c=[]
        for h in (1,2,3,4):
            k=np.where((fr>f*h*.962)&(fr<f*h*1.04))[0]; i=k[F[k].argmax()]; c.append((F[i]**2,1200*np.log2(fr[i]/(f*h))))
        a=np.array(c); m=a[a[:,0].argmax(),1]; near=np.abs(a[:,1]-m)<25; q['tune']=float((a[near,0]*a[near,1]).sum()/a[near,0].sum())/100
    return I
def tune_ear(I,L,drop=(),by={}):
    """the same for strings heard mostly by their overtones: the weighted middle of six partials, each as loud as a small speaker gives it back, so one crooked partial never pulls a note away. drop: takes whose partials do not agree, by: a last touch by hand"""
    I.S=[q for q in I.S if not any(d in q['b'] for d in drop)]
    for q in I.S:
        sr=q['sr']; c=[]; f=440*2**((q['nom']-69)/12)
        for a,b in ((.004,L),(.044,L+.06)):
            g=q['x'].mean(1)[int((I.lead+a)*sr):int((I.lead+b)*sr)]; n=2**18; F=np.abs(np.fft.rfft(g*np.hanning(len(g)),n)); fr=np.fft.rfftfreq(n,1/sr)
            for h in range(1,7):
                k=np.where((fr>f*h*.96)&(fr<f*h*1.042))[0]; i=k[F[k].argmax()]
                if i not in(k[0],k[-1]): c.append((1200*np.log2(fr[i]/(f*h)),F[i]/(1+(260/(f*h))**2)*(1 if h<6 else .6)))
        c=np.array(sorted(c)); q['tune']=float(c[np.searchsorted(np.cumsum(c[:,1])/c[:,1].sum(),.5),0])/100+sum(v for k,v in by.items() if k in q['b'])
    I.med=np.median([q['rms'] for q in I.S]); return I
def shelf(f,g,hi):
    A=10**(g/40); w=2*np.pi*f/SR; c=np.cos(w); q=2*np.sqrt(A)*np.sin(w)/2*np.sqrt(2); s=1 if hi else -1
    b=[A*((A+1)+s*(A-1)*c+q),-s*2*A*((A-1)+s*(A+1)*c),A*((A+1)+s*(A-1)*c-q)]; a=[(A+1)-s*(A-1)*c+q,s*2*((A-1)-s*(A+1)*c),(A+1)-s*(A-1)*c-q]; return np.array(b+a)/a[0]
def skin(D,slap,low=0):
    """more of the hand on the skin and a little less of the room under it, each take as loud as it was: a phone has no voice below 300 Hz, and there the stomp has to live as well"""
    D.T=[(b,y/np.sqrt((y[:int(.25*SR)]**2).mean())*.05) for b,y in ((b,sosfilt(np.array([shelf(520,slap,True),shelf(105,low,False)]),x,axis=0)) for b,x in D.T)]; return D
def tuned(D,semi):
    """a drum tuned to the key, as a drummer does before he plays"""
    for b,x in D.T: k=int(.0022*SR); x[:k]*=np.linspace(0,1,k)[:,None]**2      # no edge at the very start of a stroke
    if semi:
        fr=Fraction(2**(-semi/12)).limit_denominator(300); D.T=[(b,resample_poly(x,fr.numerator,fr.denominator,axis=0)) for b,x in D.T]
    return D
class Band(Mix):
    def note(s,I,mi,t,dur,vel,kind='',slur_in=False,slur_out=False,jit=.006,fit=()):
        """one note of a wind player's tune: tongued or slurred, struck and let go, or growing"""
        r=s.rng; x,q=I.get(mi,r); on=I.lead; skip=int((on+.03)*SR) if slur_in else 0; t0=max(0,t-(.018 if slur_in else on)+np.clip(r.normal(0,jit),-2*jit,2*jit)); vel=vel*(1+r.normal(0,.035))
        rel=.05 if slur_out else .045 if '.' in kind else .075; d=dur+(0 if slur_in else on)+(.03 if slur_out else 0); n=min(len(x)-skip,int((d+rel*5)*SR)); y=x[skip:skip+n].copy(); i=int(d*SR); tt=np.arange(n)/SR
        if i>n: s.log.append((I.name,mi,round(t,1),'short by %.2f'%((i-n)/SR)))
        ph=np.clip(tt/max(d,.05),0,1); e=np.ones(n)
        if '<' in kind: e*=.78+.3*ph**1.2
        elif d>.3: e*=1.06-(.4 if '_' in kind else .52)*np.clip((tt-.07)/.38,0,1)**.8     # struck like a boot, then it steps back and leaves the room to whoever growls
        if '>' in kind: e*=1+.22*np.exp(-np.maximum(0,tt-on)/.09)
        if i<n: e[i:]*=np.exp(-np.arange(n-i)/(rel*SR))
        f=min(n,int(.03*SR)); e[n-f:]*=np.linspace(1,0,f); a=int((.035 if slur_in else .006)*SR); e[:a]*=np.sin(np.linspace(0,np.pi/2,a))
        y=y*(e*(I.med/q['rms'])**.85*I.gain*vel)[:,None]
        if fit: t0+=s.agree(I,mi,y.mean(1),t0,min(dur,.2),fit)
        s._put(I,mi,t,dur,y,None,vel,t0,q)
    def agree(s,I,mi,y,t0,d,fit):
        """two winds on one tune: the second comes in a hair earlier or later (never more than one swing of the note) so that the waves carry each other and no accent is lost"""
        P=SR/(440*2**((mi-69)/12)); o=int((t0+.02)*SR); w=int(d*SR); k=int(P)+2; lead=sum((s.st[n][max(0,o-k):o+w+k] for n in fit if n in s.st),np.zeros(1)); a=int(.02*SR); z=y[a:a+w]
        if len(z)<400 or len(lead)<len(z)+2*k or np.abs(lead).max()<1e-6: return 0
        h=butter(1,220/(SR/2),'high',output='sos'); lead=sosfilt(h,lead)[:len(z)+2*k]; z=sosfilt(h,z); c=np.correlate(lead,z,'valid'); e=np.sqrt(np.convolve(lead**2,np.ones(len(z)),'valid')*(z**2).sum())+1e-12; r=c/e; j=np.arange(len(r))-k; q=np.abs(r-min(.45,r.max()))+.12*np.abs(j)/P; return int(j[q.argmin()])/SR
    def short(s,I,mi,t,dur,vel,jit=.006,rel=None):
        """a short string or a plucked one: it speaks exactly on its place and is damped by the hand"""
        r=s.rng; x,q=I.get(mi,r); t0=max(0,t-I.lead+np.clip(r.normal(0,jit),-2*jit,2*jit)); vel=vel*(1+r.normal(0,.07)); rel=rel or I.rel; d=dur+I.lead; n=min(len(x),int((d+rel*5)*SR)); y=x[:n].copy(); e=np.ones(n); i=int(d*SR)
        if i<n: e[i:]=np.exp(-np.arange(n-i)/(rel*SR))
        f=min(n,int(.03*SR)); e[n-f:]*=np.linspace(1,0,f); s._put(I,mi,t,dur,y,e*(I.med/q['rms'])**.85*I.gain*vel,vel,t0,q)
    def _put(s,I,mi,t,dur,y,e,vel,t0,q):
        y=y if e is None else y*e[:,None]; fc=(I.lp or 16000)*(.66+.34*min(1,vel)); y=sosfilt(butter(1,min(fc,20000)/(SR/2),output='sos'),y,axis=0)
        mid=y.mean(1); sd=(y[:,0]-y[:,1])/2*I.width; p=(I.pan+1)*np.pi/4; y=np.stack([(mid+sd)*np.cos(p),(mid-sd)*np.sin(p)],1)*1.414
        o=int(t0*SR); n=min(len(y),s.n-o); z=s.st.setdefault(I.name,np.zeros(s.n)); z[o:o+n]+=y[:n].mean(1); s.ev.append((I.name,mi,t,dur,q['b'])); s.dry[o:o+n]+=y[:n]*(1-I.send*.35); s.wet[o:o+n]+=y[:n]*I.send
class Song(Piece):
    """a band that pushes: steady, with a hair of forward lean into each new part and one held breath before the tune comes back"""
    def __init__(s,seed):
        super().__init__(BARS,U7,SEC,seed); w=np.ones(BARS)
        for b,k in ((7,1.012),(15,1.01),(23,1.015),(24,1.01),(32,.992),(33,.99),(34,.988),(35,1.03),(43,1.012),(51,1.012),(54,.992),(55,1.012)): w[b]=k
        g=np.random.default_rng(8); d=g.normal(0,.0025,BARS); w=w+d-d.mean(); s.bt=np.concatenate([[0],np.cumsum(w*SEC)]); s.L=round(float(s.bt[-1]),1); s.bt*=s.L/s.bt[-1]
        s.m=Band(s.L,seed=seed,tail=5)
    def t(s,b,u=0):
        p=b*7+u; i=int(p//7); f=(p-i*7)/7
        return s.bt[i]+f*(s.bt[i+1]-s.bt[i])+.03 if i<BARS else s.L+(p-BARS*7)*EI+.03
TK=re.compile(r'(r|[A-G]#?\d):([\d.]+)([.>~_^<]*)$')
def parse(txt):
    out=[]; p=0
    for bar in txt.split('|'):
        q=0
        for w in bar.split():
            m=TK.match(w); assert m,w; l=float(m[2]) if m[2][-1]!='.' else float(m[2][:-1]); mk=m[3]+('.' if m[2][-1]=='.' else '')
            if m[1]!='r': out.append((p+q,N(m[1]),l,mk))
            q+=l
        assert abs(q-7)<1e-6,(bar,q); p+=7
    return out
def line(p,I,b0,txt,vel,oct=0,late=.004,soft=None,fit=()):
    """a tune. marks: . short  > struck  ~ slurred into the next  _ held full  ^ a crushed note from a semitone below  < growing.  soft: the player's lighter recordings, for the notes between the accents"""
    ns=parse(txt); prev=False
    for k,(q,n,l,mk) in enumerate(ns):
        t=p.t(b0,q)+late; full=p.t(b0,q+l)+late-t; so='~' in mk and k+1<len(ns); beat=q%7 in(0,2,4)
        d=full if so else full*.98 if '_' in mk else full*(.6 if l<1.5 else .5) if '.' in mk else full*(.8 if l<1.5 else .82)
        v=vel*(1.05 if '>' in mk else .97 if beat else .88)*(.94+.06*(n-57)/7); J=soft if soft is not None and '>' not in mk and l<1.5 else I
        if '^' in mk: p.m.note(I,n-1+12*oct,t-.062,.05,v*.62,'.',slur_out=True,jit=.002)
        p.m.note(J,n+12*oct,t,d,v,mk,slur_in=prev,slur_out=so,fit=fit); prev=so
def row(p,I,b,txt,vel,dur=.15,acc=1.28,ghost=.62,oct=0,rel=None,jit=.006):
    """one bar of short notes, seven places: a note, '-' for silence, '>' struck, ',' light, 'x/y' two sixteenths, 'x+y' two strings together"""
    w=txt.split(); assert len(w)==7,(b,txt)
    for u,c in enumerate(w):
        if c=='-': continue
        parts=c.split('/')
        for h,q in enumerate(parts):
            if q=='-': continue
            v=vel*(acc if '>' in q else ghost if ',' in q else 1)*(1.04 if u==0 else 1); ds=dur if len(parts)==1 else min(dur,.085)
            for g,n in enumerate(q.strip('>,').split('+')): p.m.short(I,N(n)+12*oct,p.t(b,u+h/len(parts))+g*.007,ds,v*(1 if g==0 else .85),rel=rel,jit=jit)
def beat(p,kit,b,txt,vel=1.):
    """one bar of drums: seven places, letters are drums, a capital is a struck one, a small one a light one, 'cc' in one place are two sixteenths"""
    w=txt.split(); assert len(w)==7,(b,txt)
    for u,c in enumerate(w):
        if c=='-': continue
        for lay in c.split('+'):
            for h,k in enumerate(lay):
                if k=='-': continue
                D,g=kit[k.lower()]; D=D[0] if k.isupper() else D[-1]; p.m.hit(D,p.t(b,u+h/len(lay)),g*vel*(1. if k.isupper() else .5),dur=.55,jit=.004)
def players():
    B=V+'Brass/F Horn/'; W=V+'Woodwinds/'; S=V+'Strings/'; Q=V+'Percussion/'; G=V+'VSCO 1 Percussion/'; E=G+'drums/other/ethnic/giant/hand/EthnicLargeHand_hit_'
    I=lambda n,pat,**k: tight(Inst(n,pat,**{'octave':1,**k}),win=.35 if k.get('sus') else .13,lev=.5)
    w=dict(sus=True)
    pl=dict(
     HN=I('horn',[B+'sus/*[ACG#D][#12]*_v3_*.wav',B+'sus/*C3_v3_*.wav',B+'sus/*F2_v2_*.wav',B+'sus/*D4_v1_*.wav',B+'sus/*F4_v1_*.wav'],gain=.46,pan=-.16,send=.36,lp=5200,**w),
     HS=I('horn',[B+'sus/*_v2_*.wav',B+'sus/*D4_v1_*.wav'],gain=.6,pan=-.16,send=.36,lp=4600,**w),
     H2=I('horn2',[B+'sus/*_v2_*.wav',B+'sus/*D4_v1_*.wav'],gain=.5,pan=-.42,send=.42,lp=4000,**w),
     HM=I('muted',B+'mute/*_v2_*.wav',gain=.4,pan=-.34,send=.34,lp=1650,**w),
     BN=I('bassoon',W+'Bassoon/vib/*_v2_*.wav',gain=.17,pan=.1,send=.28,lp=5200,**w),
     CL=I('clar',W+'Clarinet/susLong/*_v2_*.wav',gain=.42,pan=.2,send=.32,lp=5600,**w),
     CS=tune_ear(I('cello',S+'Cello Section/spic/*_v1_*.wav',gain=1.0,pan=-.3,send=.2,lp=8200,rel=.05),.18,drop=('G1_v1_RR1',),by={'F2_v1_RR2':-.07}),
     VS=tune_ear(I('viola',S+'Viola Section/spic/*_v1_*.wav',gain=1.5,pan=.36,send=.22,lp=7600,rel=.05),.17),
     CP=tune_ear(I('cpizz',S+'Cello Section/pizzT/*_v1_*.wav',gain=.8,pan=-.22,send=.2,lp=4800,rel=.12),.27,drop=('G1_v1_RR2','D2_v1_RR2','E1_v1_RR2','E3_v1_RR1')),
     VP=tune_ear(I('vpizz',S+'Viola Section/pizz/*_v1_*.wav',gain=.7,pan=.4,send=.26,lp=5600,rel=.1),.2,drop=('G2_v1_rr2',)),
     CB=tune_short(I('bass',S+'Solo Contrabass/Pizz/*[ACDEBF][#012]*_v1_*.wav',gain=1.0,pan=.02,send=.1,lp=5600,rel=.1),.27))
    for q in pl['CB'].S: q['tune']-=.08*('A1' in q['b'])      # its overtones lie lower than its ground note: the middle of both
    def D(n,hard,semi,slap,low=0,soft=None,**k): return [skin(tuned(Drum(n,q,**k),semi),slap,low) for q in (hard,soft) if q]
    c=Q+'Conga-HitN_'; u=Q+'Tumba-HitN_'; lo=Q+'LogDrumLo_MedM_'; hi=Q+'LogDrumHi_MedM_'; tn=G+'drums/tenor/tenor_lower/tenor_'
    kit=dict(     # struck, then light strokes: other recordings, not the same ones turned down
     t=(D('tenor',[tn+'mf_[234].wav'],-.6,7.5,-3.5,pan=-.05,send=.16,lp=6000),TEN),        # the stomp
     u=(D('tumba',[u+'v3*.wav',u+'v2_rr2*.wav'],-4.1,9,-3.5,[u+'v2*.wav',u+'v1_rr2*.wav'],pan=.12,send=.16,lp=6500),TUM),    # tuned to A
     c=(D('conga',[c+'v3*.wav',c+'v2_rr2*.wav'],0,9,-1,[c+'v2_rr1*.wav',c+'v1*.wav'],pan=.3,send=.2,lp=6800),CON),        # E, as it stands
     h=(D('hand',G+'drums/other/ethnic/giant/hand/EthnicLargeHand_hit_mp_*.wav',0,4,-2,pan=-.12,send=.22,lp=5600),.28),
     l=(D('logl',[lo+'v3*.wav',lo+'v2_rr1*.wav'],.2,4,0,[lo+'v2*.wav',lo+'v1*.wav'],pan=-.4,send=.24,lp=6000),.32),
     i=(D('logh',[hi+'v3*.wav',hi+'v2_rr2*.wav'],.95,4,0,[hi+'v2*.wav',hi+'v1*.wav'],pan=.42,send=.24,lp=6000),.32),
     s=(D('tock',Q+'Snare2-HitNS_v1*.wav',.2,2,pan=.2,send=.2,lp=5200),.32),
     p=(D('tap',[E+'ppp_2.wav',E+'pp_1.wav',E+'pp_3.wav',E+'pp_4.wav'],5,3,pan=.24,send=.22,lp=4600),.26),
     z=(D('shaker',["vsco/VSCO 1 Percussion/varWood/Camo's Shaker/shake%d.wav"%k for k in (1,3,4,5)],0,0,pan=.36,send=.12,lp=6500),.09))
    return pl,kit

# ---------------------------------------------------------------- the tunes: one motif, "hup-a-HUP-HAA" (a note, a dip, the note again, a leap), that climbs while the bass walks down
A1='A3:1.> E3:1. A3:2 C4:3> | B3:1.> G3:1. B3:2 D4:3> | C4:1.> A3:1. C4:2 F4:3^> | E4:1~> D4:1 C4:1~ A3:1 B3:2.4 r:.6 | A3:1.> E3:1. A3:1~ B3:1 C4:3> | B3:1.> G3:1. B3:1~ C4:1 D4:3> | E4:1~> D4:1 C4:2 B3:1~ A3:1 G3:1. | A3:2.> E3:2.> A3:2.> r:1'
# the second time round the steps between the notes are filled and the players throw the climb to one another
A2a='A3:1.> E3:1. A3:2 C4:3> | B3:1~> C4:1 B3:1. G3:1. D4:3> | C4:1.> A3:1. C4:1~ D4:1 F4:3^> | E4:1~> F4:1 E4:1~ C4:1 B3:2.4 r:.6'
A2h='D4:1.> A3:1. D4:2 F4:3>'; A2c='E4:1.> C4:1. E4:1~ F4:1 G4:3^>'; A2z='F4:2> G4:2> A4:2.8<_ r:.2 | E4:2.> E4:2.> E4:2.> r:1'
A3='A3:1.> E3:1. A3:2 C4:3> | B3:1.> G3:1. B3:2 D4:3> | C4:1.> A3:1. C4:2 F4:3^> | E4:1~> D4:1 C4:1~ A3:1 B3:2.4 r:.6 | D4:1.> A3:1. D4:2 F4:3> | E4:1.> C4:1. E4:2 G4:3> | F4:1.> D4:1. F4:2 A4:3> | G4:2> D4:2> G4:2.6< r:.4'
H3='A4:1. E4:1. A4:1~ B4:1 C5:1~ B4:1 C5:1. | B4:1. G4:1. B4:1~ C5:1 D5:1~ C5:1 D5:1. | C5:1. A4:1. C5:1~ D5:1 F5:1~ E5:1 F5:1. | E5:1~ D5:1 C5:1~ A4:1 B4:2.4 r:.6 | D5:1. A4:1. D5:1~ E5:1 F5:1~ E5:1 F5:1. | E5:1. C5:1. E5:1~ F5:1 G5:1~ F5:1 G5:1. | F5:1. D5:1. F5:1~ G5:1 A5:2.4> r:.6 | G5:2 D5:2 B4:2.4 r:.6'
B1='C4:2> F4:2> A4:2.7>_ r:.3 | G4:4~ E4:2.4 r:.6 | B3:2> D4:2> F4:2.7>_ r:.3 | E4:3~ D4:1~ C4:2.4 r:.6 | C4:2> F4:2> A4:2.7>_ r:.3 | B4:4~ G4:2.4 r:.6 | D5:2> C5:2 A#4:3 | B4:2> G#4:2 E4:2.6 r:.4'
CALL='r:7 | r:2 C4:1.> G3:1. C4:2.4> r:.6 | r:7 | r:2 A3:1.> E3:1. A3:2.4> r:.6 | r:7 | r:2 B3:1.> G3:1. D4:2.4> r:.6 | r:7 | E3:2.> E3:2.> E3:2.> r:1'
L1='E4:2> G4:2> C5:2.7> r:.3 | B4:1~ A4:1 G4:2 D4:2.6 r:.4 | C4:2> E4:2> A4:2.7> r:.3 | G4:1~ F4:1 E4:2 B3:2.6 r:.4 | A4:2> C5:2> F5:2.7>_ r:.3 | D5:1~ C5:1 B4:2 G4:2.6 r:.4 | C5:1.> A4:1. C5:2 E5:2.6^> r:.4 | D5:2> B4:2> G#4:2.4 r:.6'
dn=lambda t: re.sub(r'([A-G]#?)(\d):',lambda q:q[1]+str(int(q[2])-1)+':',t)

def score():
    pl,kit=players(); HN,HS,H2,HM,BN,CL,CS,VS,CP,VP,CB=[pl[k] for k in 'HN HS H2 HM BN CL CS VS CP VP CB'.split()]
    p=Song(23)
    # ---- the tune. first the horn in front with the bassoon at its side, then the clarinet comes in over them
    h=('horn',); hb=('horn','bassoon'); stab='%s:1.7> r:5.3'
    line(p,HN,0,A1,1.06,soft=HS); line(p,BN,0,A1,.62,late=.006,fit=h); line(p,CL,4,A1.split(' | ',4)[4],.46,oct=1,late=.002,fit=hb)
    line(p,H2,0,stab%'A2',.85,fit=h)                                               # everybody's boot on the very first beat
    line(p,HN,8,A2a,.98,soft=HS); line(p,BN,8,A2a,.7,late=.006,fit=h); line(p,CL,8,A2a,.6,oct=1,late=.003,fit=hb)
    line(p,HN,12,A2h,1.,soft=HS); line(p,BN,12,A2h,.78,late=.006,fit=h)            # the horn dares,
    line(p,CL,13,A2c,.92,oct=1,late=.002); line(p,BN,13,A2c,.86,late=.006,fit=('clar',))   # the clarinet answers back,
    line(p,HN,14,A2z,.98,soft=HS); line(p,BN,14,A2z,.74,late=.006,fit=h); line(p,CL,14,A2z,.62,oct=1,late=.003,fit=hb)     # and all of them go for it
    line(p,CL,16,B1,1.08,late=.0); line(p,BN,16,dn(B1),.78,late=.008,fit=('clar',)); line(p,HS,16,CALL,.8)
    line(p,HN,36,A3,1.05,soft=HS); line(p,BN,36,A3,.72,late=.006,fit=h); line(p,CL,36,H3,.66,late=.002,fit=hb); line(p,H2,36,stab%'A2',.95,fit=h)
    line(p,CL,44,L1,.78,late=.002); line(p,HN,44,dn(L1),.94,soft=HS,fit=('clar',)); line(p,BN,44,dn(L1),.66,late=.007,fit=h)
    line(p,H2,44,'r:4 G3:2.7 r:.3 | r:7 | r:4 E3:2.7 r:.3 | r:7 | r:4 A3:2.7 r:.3 | r:4 B3:2.5 r:.5 | r:4 C4:2.6 r:.4 | B3:2 G#3:2 E3:2.4 r:.6',.8,late=.01,fit=h)      # a second horn, only where the tune stands still
    # ---- the middle: the same motif creeps about with a crooked leap, the muted horn makes faces at it
    line(p,BN,24,'A2:1. G#2:1. A2:2 D#3:3> | D3:1 C3:1 A#2:2 A2:2.2 r:.8',1.84); line(p,BN,28,'C3:1. B2:1. C3:2 F#3:3> | F3:1 D#3:1 C#3:2 C3:2.2 r:.8',1.66); line(p,CL,28,'C4:1. B3:1. C4:2 F#4:3> | F4:1 D#4:1 C#4:2 C4:2.2 r:.8',.96,fit=('bassoon',))
    line(p,HM,26,'r:3 E4:1.> D#4:1. E4:1.4> r:.6 | r:3 E4:1. F4:1. E4:1.4> r:.6',1.4); line(p,HM,30,'r:3 G4:1.> F#4:1. G4:1.4> r:.6 | r:3 G4:1. G#4:1. G4:1.4> r:.6',1.4)
    # the climb: twice the whole leap, then only its first half, again and again, until it jumps
    X='D3:1.> C#3:1. D3:2> G#3:3>_ | E3:1.> D#3:1. E3:2> A#3:3> | F3:1.> E3:1. F3:1.> E3:1. F3:1.> B3:2>_ | E3:2.> E3:2.> E3:1 F#3:1 G#3:1'
    line(p,HN,33,X.split(' | ',1)[1],.98,soft=HS); line(p,BN,32,X,1.1,fit=h); line(p,CL,32,X,.82,oct=1,fit=hb)
    # ---- the way back to the beginning: boot down, a grin, the whole band tumbles down the crooked stairs, three steps up to the door
    Z='A3:1. E3:1. A3:2 C4:2.4> r:.6'; Y='F4:1~> E4:1 D4:1~> C4:1 A#3:2.7> r:.3 | E3:2.> G#3:2.> B3:2.2> r:.8'
    line(p,HN,52,stab%'A3',1.05); line(p,H2,52,stab%'E3',.95,fit=h); line(p,BN,52,stab%'A2',.8,fit=h); line(p,CL,52,stab%'A4',.6,fit=h)
    line(p,HM,53,Z,1.12); line(p,BN,53,Z,.74,late=.006,fit=('muted',)); line(p,HN,54,Y,.94,soft=HS); line(p,BN,54,Y,.7,late=.006,fit=h); line(p,CL,54,Y,.56,oct=1,fit=hb)
    # ---- the riff
    R={0:'A2+E3> - E3 E3 A2> C3 A2',1:'G2> - D3 D3 G2> B2 G2',2:'F2> - C3 C3 F2> A2 F2',3:'E2> - E3 B2 E2> - -',4:'A2> - E3 E3 A2> C3 A2',5:'B2> - G3 D3 B2> - D3',6:'C3> - G3 E3 G2> A2 B2',7:'A2> - E3> - A2> - -',
       8:'A2> - E3 E3 A2> C3 A2',9:'G2> D3 - D3 G2> - A2',10:'F2> - C3 F3 F2> A2 F2',11:'E2> - E3 B2 E2> - E3/E3,',12:'D3> - A2 D3 D3> F3 D3',13:'E3 - G3, C3 E3, - G3,',14:'F3> - D3 A2 F3> A3 F3',15:'E3> - E3> - E3> - -',
       19:'- - - - - A2, C3',21:'- - G3, G3, - A3, B3,',23:'E3> - E3> - E3> - -',
       24:'A2> - - - A2 - -',25:'A2> - - - A2, - A2/A2,',26:'A2> A2/A2, A2, E3 - A#2 -',27:'A2> A2/A2, A2, D#3 - E3 -',28:'C3> - - C3, C3 - -',29:'C3> - - - C3, - C3/C3,',30:'C3> C3/C3, C3, G3 - C#3 -',31:'C3> C3/C3, C3, F#3 - G3 G3/G3,',
       32:'D3> - D3, A2 D3> - D3/D3,',33:'E3> - E3, B2 E3> - E3/E3,',34:'F3> - C3, - F3> - F3/F3',35:'E3> - E3> - E3 F#3 G#3',
       36:'A2+E3> - E3 E3 A2> C3 A2',37:'G2> G2, D3 D3 G2> B2 G2',38:'F2> - C3 C3 F2> A2 F2',39:'E2> - E3 B2 E2> E2/E2, G#2',40:'D3> - A2 D3 D3> F3 D3',41:'E3> - G3 C3 E3> C3 E3',42:'F3> - D3 A2 F3> A3, -',43:'G3> - D3> - G2> - B2',
       44:'C3> - G3 G3 C3> C3, G3',45:'B2> - G3 D3 B2> - -',46:'A2> - E3 A3 A2> A2, E3',47:'G2> - E3 B2 G2> - G2/G2,',48:'F2> - C3 F3 F2> A2 F2',49:'G2> - D3 G3 G2> B2 G2',50:'A2> - E3 A3 A2> C3 A2',51:'E3> - E3> - E3 D3 B2',
       52:'A2+E3> - E3 E3 A2> C3 A2/A2',53:'A2> - E3 E3 A2> - A2/A2',54:'A#2> - F3 F3 A#2> D3 A#2',55:'E3> - E3> - E3+B2> - -'}
    lv={0:.9,1:.94,3:1.32,4:1.02,5:1.02,6:1.12}
    for b,t in R.items():
        s=b//8 if b<24 else 3 if b<36 else 4 if b<44 else 5 if b<52 else 6; v=lv.get(s,.6)*(1+.05*(b-32) if 32<=b<36 else 1); row(p,CS,b,t,v)
    # ---- violas: the grit between the riff's feet
    K={0:'- - - A3+C4 - E4 A3,',1:'- - - G3+B3 - D4 B3,',2:'- - - A3+C4 - A3 C4,',3:'- - E4, - G3+B3 - -',4:'- - - A3+E4 - E4 A3,',5:'- - - G3+D4 - G3 B3,',6:'- - E4 G3+C4 - - D4/D4,',7:'C4+E4> - B3+E4> - C4+E4> - -',
       8:'A3+E4> - - A3+C4 - E4 C4/A3,',9:'G3+B3 - - - - D4 G3',10:'- - A3+C4 - - A3 C4/C4,',11:'- - G#3+B3 - - E4 D4',12:'- - - A3+D4 - D4 A3',13:'G3+C4 - - - - E4 C4/C4,',14:'- A3, - A3+D4 - D4/D4, F4',15:'G#3+E4> - G#3+E4> - G#3+E4> - -',
       16:'F3 - A3 C4 F3 - C4',17:'E3 G3 C4 G3 E3 G3, C4',18:'F3 - B3 D4 F3 - B3',19:'E3 A3 C4 A3 E3 A3, C4',20:'F3 - A3 C4 F3 A3 C4',21:'G3 B3 D4 B3 G3 B3, D4',22:'A#3> - D4 F4 A#3> D4 F4',23:'G#3+E4> - G#3+E4> - G#3+E4> - -',
       32:'- A3/A3, - F3 - F3/F3, -',33:'- B3/B3, - G3 - G3/G3, E3',34:'- C4, - C4 - D4 D4/D4',35:'G#3+E4> - G#3+E4> - - - -',
       36:'A3+E4> - - A3+C4 - E4 A3,',37:'- - - G3+B3 - D4, B3/B3,',38:'- - - A3+C4 - - C4',39:'- - E4, - G#3+B3 - D4/D4,',40:'- - - A3+D4 - D4, A3',41:'- - - G3+C4 - - C4/C4,',42:'- - - A3+D4 - - -',43:'B3+D4> - B3+D4> - - - D4/F4',
       44:'- - - G3+C4 - E4 C4',45:'- - - B3+D4 - - D4',46:'- - - A3+C4 - E4 -',47:'- - - G3+B3 - - B3/B3,',48:'- - - A3+C4 - C4 -',49:'- - - B3+D4 - - D4/D4,',50:'- - - C4+E4 - E4 -',51:'G#3+E4> - G#3+E4> - - D4 E4/E4,',
       52:'A3+E4> - E4 E4 A3> C4 A3',53:'- - - E4 - C4, E4,',54:'- - - A#3+D4 - D4 F4,',55:'G#3+E4> - G#3+E4> - B3+E4> - -'}
    lv={0:.8,1:.84,2:.74,3:.74,4:.82,5:.74,6:.92}
    for b,t in K.items():
        s=b//8 if b<24 else 3 if b<36 else 4 if b<44 else 5 if b<52 else 6; row(p,VS,b,t,lv[s]*(1+.06*(b-32) if 32<=b<36 else 1),dur=.13)
    # ---- plucked bass: where the feet come down
    bass={0:'A2> - - - A2 - -',1:'G2> - - - G2 - -',2:'F2> - - - F2 - -',3:'E2> - - - E2 - G2',4:'A2> - - - A2 - -',5:'B2> - - - B2 - -',6:'C3> - - - G2> - -',7:'A2> - E2> - A2> - -',
          8:'A2> - - E2 A2 - -',9:'G2> - - - G2 - -',10:'F2> - - C3 F2 - -',11:'E2> - - - E2 - E2',12:'D3> - - A2 D3 - -',13:'E3 - - - C3, - -',14:'F2> - - - F2 - F2',15:'E2> - E2> - E2> - -',
          16:'F2> - - C3 F2 - -',17:'E2> - - - E2 - G2',18:'D3> - - A2 D3 - -',19:'C3> - - - C3 - E2',20:'F2> - - C3 F2 - -',21:'G2> - - - G2 - A2',22:'A#2> - - F2 A#2 - -',23:'E2> - E2> - E2> - -',
          24:'A2> - - - A2, - -',25:'A2> - - - - - -',26:'A2> - - E2 - A#2 -',27:'A2> - - D#3 - E2 -',28:'C3> - - - C3, - -',29:'C3> - - - C3 - -',30:'C3> - - G2 - C#3 -',31:'C3> - - F#2 - G2 -',
          32:'D3> - - - D3 - -',33:'E2> - - - E2 - -',34:'F2> - F2, - F2> - F2',35:'E2> - E2> - - - -',
          36:'A2> - - E2 A2 - -',37:'G2> - - - G2 - -',38:'F2> - - C3 F2 - -',39:'E2> - - B2 E2> - -',40:'D3> - - A2 D3 - -',41:'E3> - - - C3 - -',42:'F2> - - C3 F2 - F2',43:'G2> - G2> - G2 A2 B2',
          44:'C3> - - G2 C3 - -',45:'B2> - - - B2 - -',46:'A2> - - E2 A2 - -',47:'G2> - - - G2 - -',48:'F2> - - C3 F2 - -',49:'G2> - - - G2 - -',50:'A2> - - E2 A2 - -',51:'E2> - E2> - E2 - -',
          52:'A2> - - - A2 - -',53:'A2> - - E2 A2 - -',54:'A#2> - - F2 A#2 - -',55:'E2> - E2> - E2> - -'}
    for b,t in bass.items(): row(p,CB,b,t,.8 if b not in range(24,32) else .9,dur=.26)
    # ---- plucked cellos under the second tune and in the dark, plucked violas with the muted horn
    cp={16:'F2> - C3 - F3 - C3',17:'E2> - - G3 E3 - -',18:'D3> - A3 - F3 - -',19:'C3> - - E3 A3 - -',20:'F2> - C3 - F3 - C3',21:'G2> - - D3 G3 - -',22:'A#2> - F3 - D3 - A#2',24:'A3 G#3 A3 - D#4 - -',25:'D4 C4 A#3 - A3 - -',28:'- - - - - - C3,',29:'- - - - - G3, -'}
    for b,t in cp.items(): row(p,CP,b,t,.9 if b<24 else .64,dur=.26)
    for b,t in {26:'- - - C4+E4 F4, E4 -',27:'- - - C4+E4 D#4, E4 -',30:'- - - D#4+G4 G#4, G4 -',31:'- - - D#4+G4 F#4, G4 -',17:'- - - - - E4, G4,',19:'- - - - - C4, E4,',21:'- - - - - D4, G4,'}.items(): row(p,VP,b,t,.4 if b>23 else .6,dur=.2)
    # ---- the drums
    dr={0:'T+U+H - u C T+U - c',1:'T+U p U c T+U p cc',2:'T+U - u C T+U - c',3:'T+U p U c T+U C c',4:'T+U+H - u C T+U - c',5:'T+U p U - T+U p cc',6:'T+U - u C T+U c C',7:'T+U+H - T+U - T+U+H - cc',
        8:'T+U+H p u C+z T+U - I+z',9:'T+U p U c+z T+U p ii+z',10:'T+U p u C+z T+U - I+z',11:'T+U p U c+z T+U C c+z',12:'T+U+H p u C+z T+U - I+z',13:'H+U p u c+z H+u C c',14:'T+U p u C+z T+U I C+z',15:'T+U+H - T+U - T+U+H - s',
        16:'H+U - c p H+u c p',17:'H+U p c S u p c',18:'H+U - c p H+u c p',19:'H+U p c S u cc p',20:'H+U - c p H+u c p',21:'H+U p c S u p c',22:'T+U - U c T+U c cc',23:'T+U+H - T+U - T+U+H - -',
        24:'H+L - - p l - p',25:'H+L - p i - p -',26:'H+U pp p L - I -',27:'H+U pp p L - I ii',28:'H+L - p p l - i',29:'H+L - p i l p cc',30:'H+U pp p L - I c',31:'H+U pp p L c I ii',
        32:'T+U - p L u - ii',33:'T+U - p L u c ii',34:'T+U c U cc T+U c cc',35:'T+U+H - T+U+H - - - -',
        36:'T+U+H p u C+z T+U p c+z',37:'T+U p U c+z T+U p cc+z',38:'T+U p u C+z T+U p I+z',39:'T+U p U c+z T+U C ii+z',40:'T+U+H p u C+z T+U p c+z',41:'T+U p U c+z T+U i cc+z',42:'T+U p u C+z T+U p I+z',43:'T+U+H - T+U+H - T+U c cc+z',
        44:'T+U+H - U+z C T+U+z S c+z',45:'T+U p U+z c T+U+z - cc+z',46:'T+U - U+z C T+U+z S c+z',47:'T+U p U+z c T+U+z C ii+z',48:'T+U+H - U+z C T+U+z S c+z',49:'T+U p U+z c T+U+z s cc+z',50:'T+U c U+z C T+U+z C c+z',51:'T+U+H - T+U+H - u c cc',
        52:'T+U+H - u c T+U+C cc C',53:'T+U p U c T+U C cc',54:'T+U p u C T+U I ii',55:'T+U+H - T+U+H - T+U+H - cc'}
    for b in range(BARS):
        v=1.14 if 44<=b<52 else 1.04 if b>=36 else 1. if b<16 else .96 if b<24 else 1.42 if b<32 else 1.+.03*(b-32); beat(p,kit,b,dr[b],v)
    return p
def master(y):
    """the desk: less weight where a phone has no voice, a little more wood and bow between 1 and 2 kHz, never an edge above it"""
    def pk(f,g,Q): A=10**(g/40); w=2*np.pi*f/SR; al=np.sin(w)/(2*Q); c=np.cos(w); b=[1+al*A,-2*c,1-al*A]; a=[1+al/A,-2*c,1-al/A]; return np.array([b[0],b[1],b[2],a[0],a[1],a[2]])/a[0]
    def sh(f,g,lo): A=10**(g/40); w=2*np.pi*f/SR; c=np.cos(w)*(1 if not lo else -1); al=np.sin(w)/2*np.sqrt(2); q=2*np.sqrt(A)*al; k=1 if not lo else -1; b=[A*((A+1)+(A-1)*c+q),-2*A*((A-1)+(A+1)*c)*k,A*((A+1)+(A-1)*c-q)]; a=[(A+1)-(A-1)*c+q,2*((A-1)-(A+1)*c)*k,(A+1)-(A-1)*c-q]; return np.array(b+a)/a[0]
    n=len(y); return hold(sosfilt(np.array([sh(125,-3.5,1),pk(290,-1.5,.8),pk(1500,3.5,.7),sh(2600,4,0)]),np.vstack([y,y]),axis=0)[n:])
def hold(y,over=16.5):
    """a careful hand on the loudest strokes: it eases them down a few thousandths of a second ahead and lets go slowly, so nothing is ever rounded off"""
    lim=np.sqrt((y**2).mean())*10**(over/20); a=np.abs(np.vstack([y,y,y])).max(1); g=np.minimum(1,lim/np.maximum(a,1e-9)); w=int(.004*SR); g=minimum_filter1d(g,2*w+1); r=int(.05*SR); g=np.minimum(g,uf(minimum_filter1d(g,r),r)); g=uf(g,w); n=len(y); return y*g[n:2*n,None]
SONGS=dict(fight=(score,1.05,.8,0,-20.))
if __name__=='__main__':
    n='fight'; f,rt,wet,air,loud=SONGS[n]; p=f(); y=p.m.render(rt=rt,level=wet); y=master(y); y,I,pk_=finish(y,loud,-2.0); sf.write(f'out/{n}.wav',y,SR,subtype='PCM_24')
    import pickle; pickle.dump(dict(L=p.L,ev=p.m.ev,bt=p.bt,st={k:z[:int(p.L*SR)].astype('float32') for k,z in p.m.st.items()},n=len(y)),open(f'out/{n}.pkl','wb')); print(n,'%.2f s'%p.L,len(y),'raw %.1f LUFS, peak %.2f'%(I,pk_),'notes',len(p.m.ev),'short:',p.m.log[:8])
