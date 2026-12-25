# "What the Lantern Finds": the music of the mine. D dorian on the white keys, a slow lilting 6/8, 58 bars, then it closes into its own beginning.
# A low clarinet tells it, a bassoon answers, cellos sing in the great hall, plucked cellos go on tiptoe, a softly struck old piano glints in the rock.
# The game plucks harp strings of its own (C D E G A) at any moment: every bar goes with those five, and nothing here sounds like a single high harp string.
import sys,re,copy; from compose import *
BARS,SEC=58,2.3
# 0 the step | 4 first verse | 12 deeper, then air | 18 the hall | 26 he listens | 32 second verse, two old fellows | 40 gold | 44 the gallery, nobody sings | 50 and on he goes
# where the step leans back a little: ends of phrases, the doors between two parts, the moment the lantern is held up, the silence at the end of the gallery
LEAN={3:1.01,7:1.02,11:1.045,15:1.01,17:1.045,21:1.02,25:1.06,27:1.03,29:1.03,31:1.03,35:1.015,37:1.01,39:1.05,42:1.015,43:1.07,46:1.01,48:1.03,49:1.09,52:1.02,55:1.05,57:1.02}
# the harmony, one a bar (used to know which strings have to be stopped before the next bar)
SEQ=('Dm G Dm Em  Dm G F Am C Dm G Dm  Am G Am C Dm Em  F C Dm Am F G/F Em Am  Dm C Dm Dm F G  Dm G F C Dm F G G  C F C C  Dm C G F G Em  Am G F G Dm G Dm Am').split()
PC_={'Dm':'DFAC','G':'GBDF','Em':'EGBD','F':'FACEG','Am':'ACEG','C':'CEGA','G/F':'FGBD'}; PCS={k:{PC[x] for x in v} for k,v in PC_.items()}
# the tunnel answers some notes more than others (dB, measured in mono): a player hears that and gives those a little less
ROOM=dict(zip((57,59,60,62,64,65,67,69,71,72,74,76,77,79),(-.9,4.3,-1.5,2.4,2.4,-1.8,3.3,.8,1.9,-1.2,-1.1,-1.1,-4.2,-2.6)))
class Song(Piece):
    """a piece whose steps breathe"""
    def __init__(s,seed):
        super().__init__(BARS,6,SEC,seed,swing=0)
        w=np.ones(BARS)
        for b,k in LEAN.items(): w[b]=k
        g=np.random.default_rng(12); d=np.convolve(g.normal(0,.008,BARS+4),np.ones(3)/3,'valid')[:BARS]; w=w+d-d.mean()   # the walk itself is never quite even
        s.bt=np.concatenate([[0],np.cumsum(w*SEC)]); s.L=round(float(s.bt[-1]),1); s.bt*=s.L/s.bt[-1]; s.m.L=s.L; s.m.n=int((s.L+7)*SR); s.m.dry=np.zeros((s.m.n,2)); s.m.wet=np.zeros((s.m.n,2)); s.said=[]
    def t(s,b,u=0):
        """seconds at bar b, unit u; the lilt: the short note of long-short comes a breath late"""
        p=b*6+u; k=int(np.floor(p)); x=p-k
        if k%3==2: p+=.06*(1-x)
        elif k%3==1: p+=.03*(1-x)
        i=int(p//6); f=(p-i*6)/6
        return s.bt[i]+f*(s.bt[i+1]-s.bt[i])+.02 if i<BARS else s.L+(p-BARS*6)*SEC/6+.02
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
            assert abs(q-6)<1e-6,(b0,b,q); p+=6
        nb=p//6+1; dyn=list(dyn or [1]); dyn+=[dyn[-1]]*(nb+1-len(dyn)); G=[]   # G: one breath each
        for k,x in enumerate(ns):
            if k and x[0]-(ns[k-1][0]+ns[k-1][2])<.3: G[-1].append(k)
            else: G.append([k])
        for g in G:
            q0=ns[g[0]][0]; q1=ns[g[-1]][0]+ns[g[-1]][2]; tip=0
            for k in g:
                q,n,l,mk=ns[k]; last=k==g[-1]; pv=ns[k-1] if k!=g[0] else None; short="'" in mk; after=pv is not None and "'" in pv[3]
                leg=pv is not None and not after and not short
                a=s.t(b0,q)+(behind if leg else behind-early if pv is None else behind-early*.7); z=s.t(b0,q+l)+behind; d=(z-a)*(.6 if short else end if last else 1)
                i=int(q//6); f=q/6-i; v=vel*(dyn[i]*(1-f)+dyn[i+1]*f)
                x=(q+l*.3-q0)/max(1e-6,q1-q0); v*=.88+.23*np.sin(np.pi*min(1,x*1.05))                         # one breath: it grows, and lets go
                if short: v*=(1.02,.95,.89)[min(2,tip)]; tip+=1                                                 # the three tiptoe steps go away from us
                else: v*=(.95 if after else 1.04 if q%6==0 else 1.01 if q%3==0 else .93 if l<=1 else 1); tip=0
                v*=10**(-.55*getattr(I,'room',ROOM).get(n,ROOM.get(n,0))/20)
                v*=1.12 if '>' in mk else .84 if '<' in mk else 1
                hi=getattr(I,'hi',None); lp=I.lp
                if hi and n>hi[0]: I.lp=hi[1]; v*=hi[2]
                s.m.play(I,n,a,d,v,legato=leg,jit=.008); I.lp=lp; s.said.append((I.name,b0+q/6,n,s.t(b0,q),pv is None))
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
            assert abs(q-6)<1e-6,(b0+k,b,q)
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
def mine():
    CL=tight(solid(P['clar']()),hi=84); CL.gain=.3; CL.pan=.1; CL.send=.5; CL.lp=11000; CL.room={65:-5}
    BN=tight(solid(P['bassoon']())); BN.gain=.24; BN.pan=-.26; BN.send=.5; BN.lp=9000
    HN=tight(solid(Inst('horn',['vsco/Brass/F Horn/sus/*_v2_*.wav'],sus=True,rel=.3,octave=1)),-9,.035,even=.3); HN.gain=.2; HN.pan=.42; HN.send=1.; HN.lp=3200; HN.room={57:-6}
    HM=tight(solid(Inst('hmute',V+'Brass/F Horn/mute/*_v1_*.wav',sus=True,rel=.28,octave=1)),-9,.04,even=.3); HM.gain=.17; HM.pan=.4; HM.send=1.05; HM.lp=4200
    VC=tight(solid(P['vc']()),-8,.06,lp=4200); VC.gain=.3; VC.pan=-.14; VC.send=.52; VC.lp=6500; VC.hi=(67,2800,.9)
    VD=soft(solid(P['vc']()),1800); VD.name='low'; VD.gain=.3; VD.pan=-.14; VD.send=.6
    VA=soft(solid(P['vla']()),2300); VA.gain=.27; VA.pan=.36; VA.send=.7; VA.lp=6000
    CP=solid(P['vcp']()); CP.S=[quiet(q) for q in CP.S]; CP.gain=.8; CP.pan=-.12; CP.send=.42; CP.lp=8000
    CB=solid(P['cb']()); CB.gain=.8; CB.pan=.05; CB.send=.3; CB.lp=4200
    VP=Inst('vlap',V+'Strings/Viola Section/pizz/*_v1_*.wav',rel=.4,octave=1); VP.S=[q for q in VP.S if 'A3_v1_rr1' not in q['b']]; VP=solid(VP); VP.gain=.62; VP.pan=.34; VP.send=.5; VP.lp=4600
    K=level(solid(P['piano']())); K.gain=.3; K.pan=.28; K.send=.7; K.lp=6500; K.width=.4; KE=copy.copy(K); KE.pan=-.55; KE.send=1.2; KE.lp=2600   # and what the tunnel gives back of it
    MR=soft(solid(P['mar']()),2300,2,.006); MR.gain=.4; MR.pan=.3; MR.send=.8; MR.lp=2400; ME=copy.copy(MR); ME.pan=-.55; ME.send=1.2; ME.lp=1300
    H=solid(P['harp']()); H.gain=.62; H.pan=-.36; H.send=.5; H.lp=9000
    p=Song(29); m=p.m; glint=(KE,.62,.36); drip=(ME,.62,.4)
    # ======== 0-3  the step: he goes in on tiptoe =========
    p.pluck(CP,0,'D3!:3 A3:2 B3,:1 | C4:2 B3,:1 G3:3 | D3!:4 A3,:1 F3,:1 | E3:2 F3,:1 G3:3',.9,dyn=[.96,.94,1.12,.96])
    p.bed(VA,0,['A3 G3 A3 G3','D4 D4 F4 E4'],.64,[.95,.95,1,.8])
    p.pluck(K,0,'r:4 E5:1 B4,:1',.5,ring=1.8,echo=glint); p.pluck(MR,2,'r:2 D4:1 r:3',.5,ring=1.4,echo=drip)
    # ======== 4-11  the first verse: the clarinet looks round a corner, and round the next =========
    p.say(CL,4,"A3:2 D4:1 E4:2 F4:1 | E4':1 D4':1 C4':1 B3:2.6 r:.4 | A3:2 D4:1 F4:2 G4:1 | A4:4 r:2 | C5:2 A4:1 G4:2 E4:1 | F4:1 E4:1 D4:1 A3:2.5 r:.5 | B3:2 D4:1 C4:2 E4:1 | D4:4 r:2",.86,
          dyn=[.92,.95,.95,1.03,1.08,1.,1.,.97,.8],turns=[(24,'D5',.5)])
    p.pluck(CP,4,'D3!:3 A3,:3 | G2:4 D3,:2 | F2:3 C3,:2 F3,,:1 | A2:2 E3,:1 A3,:3 | C3:3 G3,:2 E3,,:1 | D3:6 | G2:3 D3,:2 F3,,:1 | D3:2 r:1 F3:1 E3,:1 D3,:1',.68,dyn=[.9,.92,.95,1,1,.97,.94,1.])
    p.pluck(VP,5,'E4,:1 D4,:1 C4,:1 r:3',.5,ring=.3)   # the tiptoe steps of the tune: somebody goes along
    p.pluck(K,7,'r:4 E5:1 r:1',.45,ring=1.6,echo=glint)
    p.say(BN,8,'E3:5.6 r:.4 | D3:3 F3:3 | G3:6 | F3:2.6 r:3.4',.17,dyn=[.8,.9,.95,.85,.7])
    # ======== 12-17  deeper: the floor goes down step by step, a bassoon mutters once; then nobody says anything, and the roof lifts =========
    p.pluck(CP,12,'C3!:4 G3,:2 | B2:2 r:1 D3,:3 | A2!:3 E3,:2 A3,,:1 | G2:4 E3,:1 C3,:1 | D3!:2 r:3 A3,:1 | E3:3 G3,:1 B3:2',.84,dyn=[.95,.92,.92,1.1,1.08,1.05])
    p.say(BN,13,"r:3 D4':1 C4':1 B3':1 | A3:3.5 r:2.5",.94,dyn=[.95,.9,.8])
    p.pluck(K,12,'r:3 E5:1 A4,:2',.48,ring=1.6,echo=glint); p.pluck(MR,14,'r:4 E4:1 C4,:1',.5,ring=1.4,echo=drip); p.pluck(K,16,'r:2 F5:1 C5,:3',.5,ring=1.8,echo=glint)
    p.bed(VA,12,['E3 D3 E3 G3 A3 G3','A3 G3 A3 C4 C4 D4'],.58,[.8,.8,.85,1.05,1.1,1.15])
    m.play(CB,N('A1'),p.t(14),1.8,.46); m.play(CB,N('G1'),p.t(15),1.8,.42)
    # ======== 18-25  the hall: the walls step back, the light does not reach the roof. Cellos sing, the harp opens; the clarinet only looks up =========
    p.say(VC,18,'C4:3 F4:2 G4:1 | E4:4 G4:1.6 r:.4 | A4:2 F4:1 D4:3 | E4:2 C4:1 A3:2.4 r:.6 | C4:3 F4:2 A4:1 | B4:3 A4:2 G4:1 | G4:2 E4:1 B3:3 | C4:2 B3:1 A3:2.6 r:.4',.95,dyn=[.88,.95,1,.93,.94,1.,1.,.92,.72],end=.95)
    p.pluck(H,18,'F2!:1 C3,:1 A3:1 C4:1 A3,:2 | E2!:1 C3,:1 G3:1 C4:3 | D2!:1 A2,:1 F3:1 C4:2 A3,:1 | A2!:1 E3,:1 C4:1 G3,:3 | F2!:1 C3,:1 A3:1 C4:1 A3,:2 | F2!:1 D3,:1 G3:1 D4,:1 G4:2 | E2!:1 B2,:1 G3:1 D4:1 B3,:2 | A2!:1 E3,:1 A3:1 C4,:1 E4:2',.5,ring=1.7,dyn=[.95,.92,.95,.88,.82,.8,.78,.76])
    p.say(CL,21,'r:3 E4:1 F4:1 G4:1 | A4:3 C5:3 | D5:3 C5:3 | B4:3 G4:3 | E4:4.5 r:1.5',.31,dyn=[.8,.9,1,1,.9,.7])
    p.bed(VA,18,['A3 G3 A3 G3 A3 G3 G3 E3','C4 C4 C4 C4 C4 D4 B3 A3'],.36)
    p.say(BN,18,'F3:6 | E3:6 | D3:6 | C3:5 r:1 | F3:6 | F3:6 | E3:6 | A2:5 r:1',.15,dyn=[.8,.9,.9,.8,.9,.95,.9,.8,.7])
    for b,n in ((18,'F1'),(20,'D2'),(22,'F1'),(24,'E1')): m.play(CB,N(n),p.t(b),2,.42)
    # ======== 26-31  he stands still and listens. Far down somebody calls; or was it the tunnel? =========
    p.bed(VD,26,['D2 D2 D2 D2 F2 .'],.32)
    p.pluck(CP,26,'D3!:4 A3,:2 | C3:3 r:3 | D3!:2 r:1 A2,:1 B2,:1 C3:1 | D3:3 r:3 | F3!:4 E3,:1 C3,:1 | B2:2 r:1 D3,:1 G3,:2',.84,dyn=[1.1,.94,.88,.84,.92,.94])
    p.pluck(CB,26,'D2:6 | r:6 | D2,:6 | r:6 | F1:6 | G1,:6',.44)
    p.say(HN,27,'r:3 A3:2 D4:1 | E4:4.6 r:1.4 | r:3 C4:2 F4:1 | G4:4 r:2',.8,dyn=[1.12,1,.92,.95,.85,.7],end=1.)
    p.pluck(MR,27,'r:1 E4:1 r:4',.5,ring=1.4,echo=drip); p.pluck(K,28,'r:5 B4:1',.42,ring=.75,echo=glint); p.pluck(K,31,'r:2 D5,:1 r:1 B4:2',.42,ring=1.6,echo=glint)
    p.bed(VA,26,['A3 G3 D3 D3 C3 D3','E4 C4 A3 A3 A3 G3'],.5,[1.15,1.1,1,1,1,1])
    # ======== 32-39  the second verse: two old fellows talk about it. The bassoon begins, the clarinet knows better =========
    p.say(BN,32,"A2:2 D3:1 E3:2 F3:1 | E3':1 D3':1 C3':1 B2:2.6 r:.4",.72,dyn=[.98,.98,.9])
    p.say(BN,35,'E3:3 G3:1 A3:1 C4:1 | D4:3 F3:3 | A3:3 A3:2.5 r:.5 | G3:2 B3:1 A3:2 C4:1 | B3:3 G3:2.5 r:.5',.25,dyn=[.9,1,.8,.75,.78,.72])
    p.say(CL,33,"r:4 G4':1 F4':1 | A3:2 D4:1 F4:2 G4:1 | A4:2 B4:1 C5:2.5 r:.5 | D5:2 C5:1 A4:2 G4:1 | F4:1 E4:1 D4:1 C4:2.5 r:.5 | B3:2 D4:1 C4:2 E4:1 | D4:2.6 r:.4 D4:1 E4:1 F4:1",.81,dyn=[.78,.9,.98,1.08,1.1,1,1.08,1.2],turns=[(18,'E5',.45),(12,'B4',.4)])
    p.pluck(CP,32,'D2!:4 A2,:2 | G2:3 D3,:3 | F2!:3 C3,:2 A2,,:1 | C3:4 G3,:2 | D3!:3 A3,:2 D3,,:1 | A2:2 r:3 C3,:1 | G2!:3 D3,:2 G3,,:1 | G2:2 B2,:1 D3:3',.62,dyn=[.88,.9,1.06,1.08,1,.98,.88,.86])
    p.pluck(VP,32,'r:2 F4:1 r:2 A4,:1 | r:2 G4:1 r:3 | r:6 | r:2 E4,:1 r:3 | r:2 F4,:1 r:2 F4,,:1 | r:2 C4,:1 A3,,:3 | r:2 G4,:1 r:2 G4,,:1 | r:2 G4,:1 B4,:3',.6,ring=.5,dyn=[1,1,1,1,1,1,.9,.8])
    p.bed(VA,32,['A3 G3 . . A3 A3 D3 D3','D4 D4 . . D4 C4 G3 F3'],.34,[.9,.8,1,1,1,1,.9,.8])
    p.pluck(CB,34,'F1:6 | r:6 | D2:6 | r:6 | G1:6 | r:6',.44)
    # ======== 40-43  the lantern goes up: gold in the wall. The same tune, in the major, wide open =========
    p.say(CL,40,"G4:2 C5:1 D5:2 E5:1 | D5':1 C5':1 B4':1 A4:2.6 r:.4 | G4:2 C5:1 E5:2 F5:1 | G5:4 E5:1.6 r:.4",.84,dyn=[.92,.98,.98,1.,.74],turns=[(18,'A5',.33)])
    p.say(VC,40,"G3:2 C4:1 D4:2 E4:1 | D4':1 C4':1 B3':1 A3:2.6 r:.4 | G3:2 C4:1 E4:2 F4:1 | G4:3 E4:2.6 r:.4",.5,dyn=[.9,1,1,1.05,.7],end=.95)
    p.bed(VA,40,['C4 A3 C4 C4','G4 F4 G4 E4'],.34)
    p.say(BN,40,'C3:6 | F3:6 | G3:6 | C3:4.6 r:1.4',.19,dyn=[.9,1,.95,.9,.7])
    p.pluck(H,40,'C2!:1 G2,:1 E3:1 G3:1 C4:1 E4:1 | F2!:1 C3,:1 A3:1 C4:1 F4:1 A4:1 | G2!:1 E3,:1 G3:1 C4:1 E4:1 G4:1 | C3!:.5 G3:.5 C4:.5 E4:.5 G4:.5 A4:.5 C5:1 G4,:1 E4,:1',.47,ring=1.9,dyn=[.95,1,1,1.05])
    p.pluck(K,41,'r:4 F5:1 A5,:1 | r:6 | r:4 D5,:1 G5:1',.44,ring=1.7,echo=glint)
    p.pluck(CB,40,'C2:6 | F1:6 | G1:6 | C2:6',.44)
    # ======== 44-49  the gallery: he lowers the lantern, the bass walks down into the dark. A horn sighs twice, a glitter runs up the rock, and then he stops =========
    p.pluck(CP,44,'D3!:2 F3,:1 A3:3 | C3:3 r:1 E3,:1 G3,:1 | B2:3 G3,:2 D3,,:1 | A2:4 F3,:1 C3,:1 | G2:2 D3,:1 r:3 | E3:6',.72,dyn=[1.1,.9,.92,.92,.95,1.05])
    p.bed(VA,44,['D3 E3 D3 F3 D3 E3','A3 G3 G3 A3 G3 G3'],.52,[1.05,1,1,1,.85,.7])
    p.say(HM,45,'r:3 E4:3 | D4<:4.6 r:1.4 | r:3 C4:3 | B3<:4.6 r:1.4',1.06,dyn=[1.14,.96,.95,.92,.85],end=1.)
    p.pluck(K,48,'r:2 D5,:1 G5:1 A5,:1 B5,:1',.42,ring=2.2,dyn=[1],echo=glint)
    m.play(CB,N('D2'),p.t(44),1.9,.44); m.play(CB,N('A1'),p.t(47),1.8,.4)
    # ======== 50-57  and on he goes: the tune breaks up behind him, and the last word is a question =========
    p.pluck(CP,50,'A2!:3 E3:2 C3,:1 | G2:4 B2,:1 D3,:1 | F2!:2 C3,:1 F3,:3 | G2:2 D3:1 r:2 E3,:1 | D3!:3 A3,:2 B3,,:1 | G3:6 | D3!:4 F3,:1 C3,:1 | A2:2 C3,:1 E3:3',.8,dyn=[1.05,.92,.92,1.05,.82,.84,1.1,1.1])
    p.say(CL,51,'r:3 B4:1 C5:1 D5:1 | C5:2 A4:2.5 r:1.5 | r:6 | r:3 E4:1 D4:1 C4:1 | B3:5 r:1',.82,dyn=[.95,.95,.8,1.02,1.12,.85],end=1.)
    p.pluck(MR,53,'r:3 D4:1 r:2',.6,ring=1.4,echo=drip); p.pluck(K,56,'r:2 A4,:1 E5:3',.48,ring=1.8,echo=glint)
    p.bed(VA,50,['E3 G3 A3 G3 D3 D3 A3 A3','C4 B3 C4 B3 A3 G3 D4 C4'],.54,[1.05,.9,.9,1,.8,.8,1.12,1.12])
    m.play(CB,N('A1'),p.t(50),1.8,.42); m.play(CB,N('F1'),p.t(52),1.8,.4)
    return p
# who carries the tune, and where (for the measurements)
LEADS=[('clar',4,12),('bassoon',13,15),('vc',18,26),('horn',27,31),('bassoon',32,34),('clar',34,40),('clar+vc',40,44),('hmute',45,49),('clar',51,53),('clar',54,56)]
SONGS=dict(mine=(mine,2.5,1.15,5.5,-22.))
def wrap(z,n): y=z[:n].copy(); t=z[n:2*n]; y[:len(t)]+=t; return y
if __name__=='__main__':
    n=sys.argv[1] if len(sys.argv)>1 else 'mine'; f,rt,wet,air,loud=SONGS[n]; p=f(); y=p.m.render(rt=rt,level=wet); y=tone(eq(y,air,-4.5)); y,I,pk_=finish(y,loud,-3.0); sf.write(f'out/{n}.wav',y,SR,subtype='PCM_24')
    import pickle; pickle.dump(dict(L=p.L,ev=p.m.ev,bt=p.bt,seq=SEQ,leads=LEADS,said=p.said,st={k:wrap(z,int(p.L*SR)).astype('float32') for k,z in p.m.st.items()},n=len(y)),open(f'out/{n}.pkl','wb')); print(n,'%.2f s'%p.L,len(y),'raw %.1f LUFS, peak %.2f'%(I,pk_),'notes',len(p.m.ev),'short:',[l for l in p.m.log if l[0] in('clar','bassoon','horn','hmute','vla','vc','low')])
