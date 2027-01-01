# "The Long Evening": the music of the hall where the coal burns like a sun that never goes down. E minor, a slow walking shuffle (four beats of three), 32 bars, then it closes into its own beginning.
# Somebody whistles three notes up (G A B) and waits for the fourth, the one that goes home (E). A solo violin takes the three notes for its tune, a clarinet gives them an answer, cellos open the wide part, a muted horn stands far off.
# The fourth note is never played where one waits for it: only his own shadow knows it. Two layers of exactly the same length: the evening itself, and what rises under it while a shadow stands up (low drum, short low strings, a horn).
# The game plucks harp strings of its own (C D E G A) now and then: every bar goes with those five.
import sys,re,copy; from compose import *
BARS,SEC=32,3.32
# 0 he walks in, somebody whistles | 4 the violin | 12 the clarinet, and the violin answers | 20 wide open | 28 it grows quiet, and the whistle again
LEAN={3:1.02,7:1.015,11:1.05,15:1.02,19:1.05,23:1.02,27:1.06,29:1.03,31:1.05}
SEQ='Em Em C D  Em G Am Em C G Am D  Em G C Em Am Em C Em  C D Em G C Am D D  Em Am C D'.split()
PC.update({'F#':6})
PC_={'Em':'E G B D','G':'G B D','Am':'A C E G','C':'C E G','D':'D F# A'}; PCS={k:{PC[x] for x in v.split()} for k,v in PC_.items()}
ROOM={}
class Song(Piece):
    """a piece whose steps breathe"""
    def __init__(s,seed):
        super().__init__(BARS,12,SEC,seed,swing=0)
        w=np.ones(BARS)
        for b,k in LEAN.items(): w[b]=k
        g=np.random.default_rng(12); d=np.convolve(g.normal(0,.008,BARS+4),np.ones(3)/3,'valid')[:BARS]; w=w+d-d.mean()   # the walk itself is never quite even
        s.bt=np.concatenate([[0],np.cumsum(w*SEC)]); s.L=round(float(s.bt[-1]),1); s.bt*=s.L/s.bt[-1]; s.m.L=s.L; s.m.n=int((s.L+7)*SR); s.m.dry=np.zeros((s.m.n,2)); s.m.wet=np.zeros((s.m.n,2)); s.said=[]
    def t(s,b,u=0):
        """seconds at bar b, unit u; the lilt: the short note of long-short comes a breath late"""
        p=b*12+u; k=int(np.floor(p)); x=p-k
        if k%3==2: p+=.06*(1-x)
        elif k%3==1: p+=.03*(1-x)
        i=int(p//12); f=(p-i*12)/12
        return s.bt[i]+f*(s.bt[i+1]-s.bt[i])+.02 if i<BARS else s.L+(p-BARS*12)*SEC/12+.02
    # ---- winds and bows: a line with a breath in it. dyn: one level a bar, the notes between slide from one to the next.
    #      "E4':1" is on tiptoe (short), ">" leans, "<" lets go
    def say(s,I,b0,txt,vel,dyn=None,end=.9,turns=(),behind=.012,early=.03):
        ns=[]; p=0
        for b in txt.split('|'):
            q=0
            for w in b.split():
                n,l=w.split(':'); l=float(l); mk=''.join(c for c in n if c in "'<>"); n=n.strip("'<>")
                if n!='r': ns.append((p+q,N(n),l,mk))
                q+=l
            assert abs(q-12)<1e-6,(b0,b,q); p+=12
        nb=p//12+1; dyn=list(dyn or [1]); dyn+=[dyn[-1]]*(nb+1-len(dyn)); G=[]   # G: one breath each
        for k,x in enumerate(ns):
            if k and x[0]-(ns[k-1][0]+ns[k-1][2])<.3: G[-1].append(k)
            else: G.append([k])
        for g in G:
            q0=ns[g[0]][0]; q1=ns[g[-1]][0]+ns[g[-1]][2]; tip=0
            for k in g:
                q,n,l,mk=ns[k]; last=k==g[-1]; pv=ns[k-1] if k!=g[0] else None; short="'" in mk; after=pv is not None and "'" in pv[3]
                leg=pv is not None and not after and not short
                a=s.t(b0,q)+(behind if leg else behind-early if pv is None else behind-early*.7); z=s.t(b0,q+l)+behind; d=(z-a)*(.6 if short else end if last else 1)
                i=int(q//12); f=q/12-i; v=vel*(dyn[i]*(1-f)+dyn[i+1]*f)
                x=(q+l*.3-q0)/max(1e-6,q1-q0); v*=.88+.23*np.sin(np.pi*min(1,x*1.05))                         # one breath: it grows, and lets go
                if short: v*=(1.02,.95,.89)[min(2,tip)]; tip+=1                                                 # the three tiptoe steps go away from us
                else: v*=(.95 if after else 1.04 if q%12==0 else 1.02 if q%6==0 else 1. if q%3==0 else .93 if l<=1 else 1); tip=0
                v*=10**(-.55*getattr(I,'room',ROOM).get(n,ROOM.get(n,0))/20)
                v*=1.12 if '>' in mk else .84 if '<' in mk else 1
                hi=getattr(I,'hi',None); lp=I.lp
                if hi and n>hi[0]: I.lp=hi[1]; v*=hi[2]
                s.m.play(I,n,a,d,v,legato=leg,jit=.008); I.lp=lp; s.said.append((I.name,b0+q/12,n,s.t(b0,q),pv is None))
        for q,g,v in turns: s.m.play(I,N(g),s.t(b0,q)-.095,.1,vel*v,jit=.003)
    # ---- held strings, one row a voice, one note a bar; a voice that keeps its note keeps its bow
    def bed(s,I,b0,rows,vel,dyn=None):
        for r,row in enumerate(rows):
            c=row.split(); i=0
            while i<len(c):
                j=i+1
                while j<len(c) and c[j]==c[i] and (j-i+1)*SEC<4.8: j+=1
                if c[i]!='.': a=s.t(b0+i)-.06; s.m.play(I,N(c[i]),a+(s.L if b0+i==0 else 0),s.t(b0+j)-a+.12,vel*(1-.06*r)*(dyn[i] if dyn else 1),jit=.03)
                i=j
    # ---- plucked and struck things: "D3!:2" is leaned on, "D3,:1" is light, "D3,,:1" barely there. A string that would rub against the next bar is stopped at the bar line
    def pluck(s,I,b0,txt,vel,ring=1.1,dyn=None,echo=None,jit=.009):
        bars=txt.split('|'); dyn=dyn or [1]*len(bars); allw=' '.join(bars).split(); j=-1
        for k,b in enumerate(bars):
            q=0
            for w in b.split():
                j+=1
                n,l=w.split(':'); l=float(l); ac=1.18 if '!' in n else .5 if ',,' in n else .74 if ',' in n else 1; n=n.strip('!,')
                if n!='r':
                    mi=N(n); t=s.t(b0+k,q); d=l*s.u+ring; nxt=PCS[SEQ[(b0+k+1)%BARS]]
                    if any((mi-x)%12 in(1,11) for x in nxt): d=min(d,s.t(b0+k+1)-t+.05)
                    fol=[re.sub('[!,]','',x.split(':')[0]) for x in allw[j+1:j+2]]
                    if fol and fol[0]!='r' and abs(N(fol[0])-mi)==1: d=min(d,l*s.u+.05)   # the finger that plays the neighbour note stops this one
                    v=vel*ac*dyn[k]*(1-.022*max(0,50-mi) if I.name=='vcp' else 1); s.m.play(I,mi,t,d,v,jit=jit)
                    if echo: J,de,g=echo; s.m.play(J,mi,t+de,d,v*g,jit=.004)
                q+=l
            assert abs(q-12)<1e-6,(b0+k,b,q)
# ---- the recordings, made ready
def solid(I):
    """some were made with two microphones that cancel each other on a small speaker: of those only one is used"""
    for q in I.S:
        x=q['x']; c=np.corrcoef(x[:int(1.5*q['sr']),0],x[:int(1.5*q['sr']),1])[0,1]
        if c<.5: ch=int((x[:,1]**2).sum()>(x[:,0]**2).sum()); q['x']=np.repeat(x[:,ch:ch+1],2,1); m=q['x'].mean(1); sr=q['sr']; q['rms']=np.sqrt((m[int(.02*sr):int((.8 if I.sus else .3)*sr)]**2).mean())+1e-9
    I.med=np.median([q['rms'] for q in I.S]); I.cache={}; return I
def tight(I,db=-7,fade=.045,lp=None,lead=.02,even=.5,hi=200):
    """a held recording often swells for a second before it speaks: begin it where it speaks, take most of the swell out, give all of them one loudness to the ear, so that a tune is in time and even"""
    out=[]; hp=lambda x,sr:sosfilt(butter(1,250/(sr/2),'high',output='sos'),x)
    for q in I.S:
        if q['nom']>hi: continue
        x,sr=q['x'],q['sr']
        if lp: x=sosfilt(butter(1,lp/(sr/2),output='sos'),x,axis=0)
        m=hp(x.mean(1),sr); w=int(.05*sr); e=np.sqrt(np.maximum(uf(m**2,w),0)); ref=np.median(e[int(.3*sr):int(3*sr)]); j=int(np.argmax(e>ref*10**(db/20))); j=max(0,j-int(.02*sr)); x=x[j:].copy(); m=m[j:]
        w=int(.22*sr); e=np.sqrt(np.maximum(uf(m**2,w),1e-14)); g=np.clip((ref/e)**even,.4,2.8); x*=uf(g,int(.12*sr))[:,None]; f=int(fade*sr); x[:f]*=(np.sin(np.linspace(0,np.pi/2,f))**2)[:,None]
        m=hp(x.mean(1),sr); x*=.02/(np.sqrt((m[int(.04*sr):int(1.2*sr)]**2).mean())+1e-9); out.append(dict(q,x=x,len=len(x)/sr,rms=.02))
    I.S=out; I.med=.02; I.lead=lead; I.cache={}; return I
def level(I):
    """every key of the piano equally loud, half by its whole sound and half by what a small speaker plays of it"""
    for q in I.S:
        m=q['x'].mean(1); sr=q['sr']; a,b=int(.01*sr),int(.6*sr); h=sosfilt(butter(1,300/(sr/2),'high',output='sos'),m); g=np.sqrt(np.sqrt((m[a:b]**2).mean())*np.sqrt((h[a:b]**2).mean()))+1e-9; q['x']=q['x']*(.02/g); q['rms']=.02
    I.med=.02; I.cache={}; return I
def quiet(q):
    """the tick of a fingernail in a pluck (a few of the recordings have one) goes, the string stays"""
    m=q['x'].mean(1); sr=q['sr']; a=np.abs(np.diff(m,3)); k=int(a[:int(.3*sr)].argmax())
    if a[k]>5.2*np.sqrt((a[max(0,k-512):k+512]**2).mean()): n=int(.12*sr); w=np.concatenate([np.ones(n),np.linspace(1,0,n)]); w=np.pad(w,(0,max(0,len(m)-2*n)))[:len(m),None]; q['x']=q['x']*(1-w)+w*sosfilt(butter(2,2200/(sr/2),output='sos'),q['x'],axis=0)
    return q
def soft(I,fc,order=3,at=0):
    """nothing left above fc: held strings without the air of their room, a mallet wrapped in wool (at: seconds in which the blow comes up)"""
    for q in I.S:
        q['x']=sosfilt(butter(order,fc/(q['sr']/2),output='sos'),q['x'],axis=0)
        if at: f=int(at*q['sr']); q['x'][:f]*=(np.sin(np.linspace(0,np.pi/2,f))**2)[:,None]
    I.cache={}; return I
def tone(y):
    """the band plays low, and most people hear it from a phone: a little less weight at the bottom, a little more of what carries the tune"""
    def pk(f,g,Q): A=10**(g/40); w=2*np.pi*f/SR; al=np.sin(w)/(2*Q); c=np.cos(w); return np.array([1+al*A,-2*c,1-al*A,1+al/A,-2*c,1-al/A])/(1+al/A)
    def ls(f,g): A=10**(g/40); w=2*np.pi*f/SR; c=np.cos(w); q=2*np.sqrt(A)*np.sin(w)/2*np.sqrt(2); a0=(A+1)+(A-1)*c+q; return np.array([A*((A+1)-(A-1)*c+q),2*A*((A-1)-(A+1)*c),A*((A+1)-(A-1)*c-q),a0,-2*((A-1)+(A+1)*c),(A+1)+(A-1)*c-q])/a0
    n=len(y); return sosfilt(np.array([ls(165,-3.5),pk(900,3.2,.55),pk(3400,-1.5,.9)]),np.vstack([y,y]),axis=0)[n:]
def band():
    V1=tight(solid(P['fid']()),-8,.05,lp=7000,even=.45); V1.gain=.3; V1.pan=-.08; V1.send=.75; V1.lp=5200; V1.hi=(76,3800,.86)
    CL=tight(solid(P['clar']()),hi=84); CL.gain=.3; CL.pan=.2; CL.send=.55; CL.lp=9000; CL.room={65:-5}
    FL=tight(solid(P['flute']()),-8,.05,lp=5000); FL.gain=.2; FL.pan=.5; FL.send=1.7; FL.lp=3400
    HM=tight(solid(Inst('hmute',V+'Brass/F Horn/mute/*_v1_*.wav',sus=True,rel=.28,octave=1)),-9,.04,even=.3); HM.gain=.25; HM.pan=.45; HM.send=1.15; HM.lp=3800
    VC=tight(solid(P['vc']()),-8,.06,lp=4200); VC.gain=.3; VC.pan=-.2; VC.send=.55; VC.lp=6000; VC.hi=(67,2800,.9)
    VA=soft(solid(P['vla']()),2300); VA.gain=.27; VA.pan=.34; VA.send=.75; VA.lp=6000
    VD=soft(solid(P['vc']()),1700); VD.name='low'; VD.gain=.3; VD.pan=-.1; VD.send=.6
    CP=solid(P['vcp']()); CP.S=[quiet(q) for q in CP.S]; CP.gain=.8; CP.pan=-.1; CP.send=.4; CP.lp=7000
    CB=solid(P['cb']()); CB.gain=.8; CB.pan=.04; CB.send=.3; CB.lp=4200
    VP=Inst('vlap',V+'Strings/Viola Section/pizz/*_v1_*.wav',rel=.4,octave=1); VP.S=[q for q in VP.S if 'A3_v1_rr1' not in q['b']]; VP=solid(VP); VP.gain=.62; VP.pan=.36; VP.send=.5; VP.lp=4200
    H=solid(P['harp']()); H.gain=.6; H.pan=-.38; H.send=.55; H.lp=8000
    TP=DR['tap'](); TP.gain=.5; TP.pan=.16; TP.send=.5; TP.lp=2600
    return dict(V1=V1,CL=CL,FL=FL,HM=HM,VC=VC,VA=VA,VD=VD,CP=CP,CB=CB,VP=VP,H=H,TP=TP)
def walk(p,CP,CB,VP,TP,b0,bars,v=.8,tap=.0,up=True,line=None):
    """the step: root, and the fifth lifts the foot; the violas answer behind the beat"""
    R=dict(Em=('E2','B2','E3','D3'),G=('G2','D3','G2','B2'),Am=('A2','E3','A2','C3'),C=('C2','G2','C3','G2'),D=('D2','A2','D3','C3'))
    U=dict(Em='G3 B3',G='B3 D4',Am='C4 E4',C='G3 C4',D='A3 D4')
    for k,c in enumerate(SEQ[b0:b0+bars]):
        r=R[c]; b=b0+k
        if not line: p.pluck(CP,b,f'{r[0]}!:3 r:2 {r[1]},:1 {r[2]}:3 r:2 {r[3]},,:1' if k%2==0 else f'{r[0]}!:3 r:3 {r[2]}:2 {r[1]},,:1 {r[3]},:3',v)
        if k%2==0: p.m.play(CB,N(r[0]),p.t(b),2.2,.4*v)
        if up and k%4!=3:
            x,y=U[c].split()
            for u,w in ((3,.44),(9,.36)):
                for n in (x,y): p.m.play(VP,N(n),p.t(b,u)+.012*(n==y),.3,w*v,jit=.006)
        if tap:
            for u,w in ((3,.8),(5,.3),(9,.7),(11,.36)): p.m.hit(TP,p.t(b,u)+.01,w*tap)
    if line: p.pluck(CP,b0,line,v)
def evening():
    I=band(); V1,CL,FL,HM,VC,VA,VD,CP,CB,VP,H,TP=(I[k] for k in 'V1 CL FL HM VC VA VD CP CB VP H TP'.split())
    p=Song(41); m=p.m
    # ======== 0-3  he walks in, and somebody whistles: three notes, and then nothing =========
    walk(p,CP,CB,VP,TP,0,4,.98,.3)
    p.bed(VA,0,['B3 B3 G3 A3','E4 D4 E4 D4'],.46,[.8,.9,1,.9]); p.bed(VD,0,['E2 . C2 D2'],.2)
    p.say(FL,1,'r:9 G5:2 A5:1 | B5:8 r:4',.62,dyn=[.9,1,.7],end=1.)
    # ======== 4-11  the violin takes the three notes and makes a tune of them =========
    p.say(V1,4,'G4:2 A4:1 B4:5.5 r:.5 D5:2 B4:1 | A4:3 G4:2 E4:1 D4:5.4 r:.6 | E4:2 G4:1 A4:5.5 r:.5 C5:3 | B4:2 A4:1 G4:3 E4:5.2 r:.8 | G4:2 A4:1 B4:3 C5:5.5 r:.5 | D5:6 B4:2 A4:1 G4:2.6 r:.4 | A4:2 B4:1 C5:5.5 r:.5 B4:2 G4:1 | A4:9 r:3',.84,
          dyn=[.86,.92,.94,.9,1.,1.04,1.06,.98,.7],turns=[(24,'F#4',.3)],end=.97)
    walk(p,CP,CB,VP,TP,4,8,.7,.2)
    p.bed(VA,4,['G3 G3 A3 G3 G3 G3 A3 A3','B3 B3 C4 B3 C4 B3 C4 D4'],.27,[.8,.85,.9,.85,.95,1,1,.9])
    p.pluck(H,7,'r:6 E3,:1 G3,:1 B3,:1 E4:3',.36,ring=1.9); p.pluck(H,11,'r:3 D3,:1 A3,:1 D4:1 A4:6',.36,ring=2.)
    # ======== 12-19  the clarinet has heard it too, and the violin answers it from higher up =========
    p.say(CL,12,'B4:2 A4:1 G4:5.5 r:.5 A4:2 B4:1 | D5:3 B4:2 G4:1 D4:5.4 r:.6 | E4:2 G4:1 C5:5.6 r:.4 B4:2 A4:1 | G4:3 E4:3 B3:5.2 r:.8 | C4:2 E4:1 A4:3 B4:2 C5:1 D5:3 | B4:5.5 r:.5 G4:2 A4:1 B4:2.6 r:.4 | C5:3 B4:2 A4:1 G4:3 E4:3 | D4:7 r:5',.86,
          dyn=[.86,.94,.98,.9,1.02,1.04,1.,.9,.6],end=.95)
    p.say(V1,13,'r:9 B4:1 D5:1 E5:1 | G5:5 r:7 | r:6 G5:2 E5:1 D5:3 | r:12 | r:11 D5:1 | G5:6 D5:5.4 r:.6 | B4:4 r:2 G4:2 A4:1 B4:3',.5,dyn=[.9,1,.9,.9,1,1.,.9,.8],end=.98)
    W2='E2!:3 r:2 B2,:1 E3:3 B2,:2 A2,:1 | G2!:3 r:3 D3:2 B2,:1 D3,:3 | C3!:3 r:2 G2,:1 C3:3 r:2 D3,:1 | E3!:3 r:3 B2:2 A2,:1 G2,:3 | A2!:3 r:2 E3,:1 C3:3 r:2 D3,:1 | E3!:3 r:3 E3:2 B2,:1 D3,:3 | C3!:3 r:2 G2,:1 C3:3 A2,:2 G2,:1 | E2!:3 r:3 B2:2 G2,:1 D2,:3'.split(' | ')
    walk(p,CP,CB,VP,TP,12,4,.72,.0,up=False,line=' | '.join(W2[:4])); walk(p,CP,CB,VP,TP,16,4,.74,.22,line=' | '.join(W2[4:]))
    p.bed(VA,12,['G3 G3 G3 G3 A3 G3 G3 G3','B3 B3 C4 B3 C4 B3 C4 B3'],.28,[.85,.9,.95,.9,1,1,.95,.8]); p.bed(VD,12,['E2 G2 C2 E2 A2 E2 C2 E2'],.2)
    p.pluck(H,15,'r:6 E3,:1 G3,:1 B3,:1 E4:3',.36,ring=1.9); p.pluck(H,19,'r:3 E3,:1 B3,:1 E4:7',.38,ring=2.1)
    # ======== 20-27  the hall opens, and he sees how far it goes: cellos sing, then the violin an octave above them =========
    p.say(VC,20,'G3:3 C4:2 D4:1 E4:5.6 r:.4 | D4:3 B3:2 G3:1 A3:5.4 r:.6 | G3:3 B3:2 D4:1 E4:6 | D4:3 B3:2 D4:1 G4:5.4 r:.6 | E4:3 D4:2 C4:1 G3:3 C4:2 D4:1 | E4:4 C4:2 A3:5.6 r:.4 | A3:2 D4:1 E4:3 D4:3 A3:2 B3:1 | A3:10 r:2',.84,dyn=[.9,1,1.,1.06,1.08,1.08,1.02,.96,.7],end=.97)
    p.say(V1,24,'G5:6 E5:2 D5:1 C5:3 | E5:3 D5:2 E5:1 A5:5.5 r:.5 | G5:3 E5:2 D5:1 D5:3 B4:2 G4:1 | A4:9 r:3',.7,dyn=[1.0,1.08,1.,.9,.62],end=.98)
    walk(p,CP,CB,VP,TP,20,7,.74,.24,up=False)
    p.pluck(CP,27,'D2!:6 A2,:3 D3,:3',.74)
    A=dict(C='C3!:1 G3,:1 C4:1 E4:3 G3,:1 C4,:1 E4:1 G4:3',D='D3!:1 A3,:1 D4:1 A4:3 A3,:1 D4,:1 A4:4',Em='E3!:1 B3,:1 E4:1 G4:3 B3,:1 E4,:1 G4:1 B4:3',G='G3!:1 D4,:1 G4:1 B4:3 D4,:1 G4,:1 B4:1 D5:3',Am='A3!:1 E4,:1 A4:1 C5:3 E4,:1 A4,:1 C5:4')
    B=dict(C='C3!:6 G3,:1 C4,:1 E4:1 G4:3',D='D3!:6 A3,:1 D4,:1 A4:4',Em='E3!:6 B3,:1 E4,:1 G4:1 B4:3',G='G3!:6 D4,:1 G4,:1 B4:1 D5:3')
    for b in range(20,27): p.pluck(H,b,(B if b<24 else A)[SEQ[b]],.42,ring=1.9,dyn=[1 if b<24 else 1.06])
    p.pluck(H,27,'D3!:1 A3,:1 D4:1 A4:9',.4,ring=2.4)
    p.bed(VA,20,['G3 A3 G3 G3 G3 A3 A3 A3','C4 D4 B3 B3 C4 C4 D4 D4','. . . . E4 E4 . .'],.3,[.85,.9,.95,1.,1.05,1.05,1.,.85]); p.bed(VD,20,['C2 D2 E2 G2 C2 A2 D2 D2'],.26)
    # ======== 28-31  it grows quiet. Far off a horn, and then the whistle again: three notes, and then nothing =========
    walk(p,CP,CB,VP,TP,28,4,.9,.0,up=False)
    p.say(HM,28,'r:3 B3:3 D4:5.6 r:.4 | D4:3 C4:3 A3:4.4 r:1.6',.66,dyn=[.95,1,.75],end=1.)
    p.bed(VA,28,['G3 A3 G3 A3','B3 C4 E4 D4'],.46,[.9,.9,.85,.85]); p.bed(VD,28,['E2 A2 C2 D2'],.22)
    p.pluck(H,28,'r:9 G4,:1 B4:2 | r:12 | r:12',.34,ring=2.)
    p.say(FL,30,'r:9 G5:2 A5:1 | B5:8 r:4',.66,dyn=[.95,1,.7],end=1.)
    return p
def rising():
    """what rises while a shadow stands up: nothing in it is a tune, all of it goes with the evening above"""
    I=band(); HM,VD,CB=I['HM'],I['VD'],I['CB']
    VS=Inst('vcsp',V+'Strings/Cello Section/spic/*_v1_*.wav',rel=.2,octave=1); VS=solid(VS); VS.gain=.8; VS.pan=-.24; VS.send=.4; VS.lp=4600
    AS=Inst('vlasp',V+'Strings/Viola Section/spic/*_v1_*.wav',rel=.2,octave=1); AS=solid(AS); AS.gain=.95; AS.pan=.3; AS.send=.45; AS.lp=3400
    HD=DR['hand'](); HD.gain=.5; HD.pan=.05; HD.send=.45; HD.lp=2600
    p=Song(43); m=p.m
    R=dict(Em=('E2','B2','E3'),G=('G2','D3','G3'),Am=('A2','E3','A3'),C=('C2','G2','C3'),D=('D2','A2','D3')); W=dict(Em='B3 G3',G='B3 D4',Am='C4 A3',C='C4 G3',D='D4 A3')
    for b,c in enumerate(SEQ):
        r=R[c]; x,y=W[c].split(); g=1+.06*(b%4)
        # a breath of four bars: full, thinner, full, and then a run that opens a hole for the horn
        k=b%4
        low=[((0,0,1.),(2,0,.42),(3,1,.66),(5,1,.36),(6,0,.9),(8,0,.4),(9,2,.7),(11,1,.46)),((0,0,1.),(3,1,.6),(5,1,.36),(6,0,.9),(9,1,.66)),((0,0,1.),(3,1,.6),(6,0,.9),(8,0,.5),(9,2,.6),(10,1,.7),(11,2,.85)),((0,0,1.),(2,0,.5),(3,0,.7),(11,1,.5))][k]
        mid=[((0,x,.6),(3,y,.5),(6,x,.56),(8,y,.3),(9,x,.5)),((3,y,.5),(5,x,.3),(9,x,.5)),((0,x,.6),(3,y,.5),(6,x,.56),(9,x,.5),(11,y,.4)),((0,x,.6),(3,y,.5))][k]
        drum=[((0,1.),(5,.34),(6,.72),(11,.5)),((0,1.),(6,.72),(9,.3)),((0,1.),(6,.72),(9,.45),(10,.55),(11,.75)),((0,1.),(9,.4),(11,.6))][k]
        for u,n,v in low: m.play(VS,N(r[n]),p.t(b,u),.2,v*.86*g,jit=.007)
        for u,n,v in mid: m.play(AS,N(n),p.t(b,u)+.006,.18,v*.8*g,jit=.007)
        for u,v in drum: m.hit(HD,p.t(b,u),v*.8*g)
        if b%2==0: m.play(CB,N(r[0]),p.t(b),2.,.3)
    p.bed(VD,0,[' '.join(R[c][0] for c in SEQ),' '.join(R[c][1] for c in SEQ)],.2); p.bed(I['VA'],0,[' '.join(W[c].split()[0] for c in SEQ),' '.join(W[c].split()[1] for c in SEQ)],.34)
    # in that hole the horn rises by a fifth
    for b in range(0,BARS,4):
        lo,hi={'D':('D3','A3'),'Em':('E3','B3'),'G':('G3','D4')}[SEQ[b+3]]; p.say(HM,b+3,f'r:3 {lo}:3 {hi}:5.4 r:.6',.62,dyn=[.9,1.05],end=1.)
    return p
SONGS=dict(evening=(evening,3.0,1.25,4.,-22.),rising=(rising,2.2,1.05,3.,-22.))
LEADS=[('fid',4,12),('clar',12,20),('vc',20,24),('fid',24,28),('hmute',28,30)]
def wrap(z,n): y=z[:n].copy(); t=z[n:2*n]; y[:len(t)]+=t; return y
if __name__=='__main__':
    n=sys.argv[1] if len(sys.argv)>1 else 'evening'; f,rt,wet,air,loud=SONGS[n]; p=f(); y=p.m.render(rt=rt,level=wet); y=tone(eq(y,air,-4.5)); y,I,pk_=finish(y,loud,-3.0); sf.write(f'out/{n}.wav',y,SR,subtype='PCM_24')
    import pickle; pickle.dump(dict(L=p.L,ev=p.m.ev,bt=p.bt,seq=SEQ,leads=LEADS,said=p.said,st={k:wrap(z,int(p.L*SR)).astype('float32') for k,z in p.m.st.items()},n=len(y)),open(f'out/{n}.pkl','wb')); print(n,'%.2f s'%p.L,len(y),'raw %.1f LUFS, peak %.2f'%(I,pk_))
