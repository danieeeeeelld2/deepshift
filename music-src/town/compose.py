import sys; from eng import *; from insts import P,DR
def N(s): return midi(s)
def mel(txt):
    """'D5:2 E5:1 r:3 | ...' -> [(unit position, midi, length)]; bars are checked"""
    out=[];p=0
    for b in txt.split('|'):
        b=b.split()
        if not b: continue
        q=0
        for w in b:
            n,l=w.split(':'); l=float(l)
            if n!='r': out.append((p+q,N(n),l))
            q+=l
        assert abs(q-mel.bar)<1e-6,(b,q); p+=q
    return out
class Piece:
    def __init__(s,bars,bar,sec,seed,swing=0):
        s.bar=bar; s.u=sec/bar; s.bs=sec; s.swing=swing; s.L=bars*sec; s.m=Mix(s.L,seed=seed); mel.bar=bar; r=s.m.rng
        s.dr=np.cumsum(r.normal(0,1,bars+1)); s.dr=(s.dr-np.linspace(s.dr[0],s.dr[-1],bars+1)); s.dr*=.022/max(1e-9,np.abs(s.dr).max())   # the whole band leans a little, together
    def t(s,b,u=0):
        """seconds at bar b, unit u (bars count from 0)"""
        p=b*s.bar+u; i=int(p//s.bar); f=(p-i*s.bar)/s.bar
        if s.swing: k=np.floor(p); o=p-k; 
        if s.swing and int(np.floor(p))%2==1: p=p+s.swing*(1-(p-np.floor(p)))
        w=s.dr[min(i,len(s.dr)-1)]*(1-f)+s.dr[min(i+1,len(s.dr)-1)]*f
        return p*s.u+w*(1 if 0<p<s.L/s.u else 0)+.02
    def tune(s,I,b0,txt,vel,oct=0,end=.93,behind=.012,shape=True):
        ns=mel(txt) if isinstance(txt,str) else txt; pr=None
        for k,(p,m,l) in enumerate(ns):
            nx=ns[k+1] if k+1<len(ns) else None; leg=nx is not None and abs(nx[0]-(p+l))<1e-6 
            a=s.t(b0,p)+behind; z=s.t(b0,p+l)+behind; d=(z-a)*(1.0 if leg else end)
            prev=k>0 and abs(ns[k-1][0]+ns[k-1][2]-p)<1e-6
            v=vel*(.9+.1*(m-60)/12+(.06 if p%s.bar==0 else 0)-(.1 if not leg else 0)) if shape else vel
            s.m.play(I,m+12*oct,a,d,v,legato=prev and I.sus)
    def pad(s,I,b0,chs,vel):
        """held chords; a voice that keeps its note keeps ringing across the bar line (up to 3 bars)"""
        nv=len(chs[0])
        for v in range(nv):
            i=0
            while i<len(chs):
                j=i+1
                while j<len(chs) and chs[j][v]==chs[i][v] and (j-i+1)*s.bs<7.2: j+=1
                a=s.t(b0+i)-.06; s.m.play(I,N(chs[i][v]),a,s.t(b0+j)-a+.12,vel*(1-.06*v),jit=.03); i=j
    def roll(s,I,b,u,notes,vel,gap=.03,dur=3):
        for k,n in enumerate(notes): s.m.play(I,N(n) if isinstance(n,str) else n,s.t(b,u)+k*gap*(1+s.m.rng.random()*.5),dur,vel*(.85+.05*k),jit=.004)

def valley():
    # 1. The Green Valley: harp, flute, low strings. D major, 6/8, a slow rocking step.
    H=P['harp'](); H.gain=1.0; H.pan=-.22; H.send=.34; H.lp=15900
    F=P['flute'](); F.gain=.24; F.pan=.16; F.send=.5; F.lp=13650
    VA=P['vla'](); VA.gain=.4; VA.pan=.3; VA.send=.55; VA.lp=7980
    VC=P['vc'](); VC.gain=.4; VC.pan=-.05; VC.send=.5; VC.lp=7560
    CB=P['cb'](); CB.gain=1.1; CB.pan=.05; CB.send=.25; CB.lp=5250
    G=P['glock'](); G.gain=.95; G.pan=.35; G.send=.6; G.lp=14700
    p=Piece(36,6,2.4,11); m=p.m; r=m.rng
    A=['D','A/C#','Bm','G','D/F#','Em','Asus','A']; A2=A[:6]+['A','D']; B=['Bm','F#m','G','D/F#','Em','Bm/D','G','Asus']
    ch=dict(D=['D3','A3','D4','F#4','A4'])
    ch.update({'A/C#':['C#3','A3','C#4','E4','A4'],'Bm':['B2','F#3','B3','D4','F#4'],'G':['G2','D3','B3','D4','G4'],'D/F#':['F#2','D3','A3','D4','F#4'],'Em':['E2','B2','G3','D4','G4'],
      'Asus':['A2','E3','A3','D4','E4'],'A':['A2','E3','G3','C#4','E4'],'F#m':['F#2','C#3','A3','C#4','F#4'],'Bm/D':['D3','F#3','B3','D4','F#4'],'G/D':['D3','G3','B3','D4','G4']})
    seq=A+A2+B+A2+['D','G/D','D','Asus']
    pats=[[(0,0),(1,1),(2,2),(3,3),(4,2),(5,1)],[(0,0),(1,1),(2,3),(3,2),(4,4),(5,2)],[(0,0),(1,2),(2,3),(3,4),(4,3),(5,2)],[(0,0),(2,2),(3,3),(4,4)],[(0,0),(1,1),(2,2),(3,4)]]
    last=-1
    for b,c in enumerate(seq):
        c=[N(x) for x in ch[c]]; sec=b//8
        opts=[i for i in ([0,1,3,4] if sec in(0,1) else [3,4,0] if sec==2 else [0,1,2] if sec==3 else [2,1]) if i!=last]; last=int(r.choice(opts)); lv=[.62,.66,.52,.7,.66][min(4,sec)]
        for u,k in pats[last]: m.play(H,c[k],p.t(b,u),2.4 if k else 3.4,lv*(1.05 if u==0 else .92 if u==3 else .74)*(1+.05*k/4))
        if sec>0 and sec<4 and b!=35: 
            lo=min(c); lo=lo-12 if lo>=45 else lo; m.play(CB,lo,p.t(b)+.01,1.7,.55 if sec!=2 else .45)
    a1='D5:2 E5:1 F#5:2 E5:1 | E5:2 C#5:1 A4:3 | B4:2 D5:1 F#5:2 E5:1 | D5:5 r:1 | D5:2 E5:1 F#5:2 A5:1 | G5:3 E5:2 G5:1 | F#5:2 D5:1 E5:3 | E5:4 r:2'
    a2='D5:2 E5:1 F#5:2 E5:1 | E5:2 C#5:1 A4:3 | B4:2 D5:1 G5:3 | D5:5 r:1 | F#5:2 G5:1 A5:3 | G5:2 F#5:1 E5:3 | C#5:2 E5:1 D5:1 C#5:2 | D5:5 r:1'
    a3='F#5:2 E5:1 D5:2 E5:1 | E5:2 C#5:1 A4:3 | B4:2 D5:1 F#5:2 A5:1 | B5:3 A5:1 r:2 | A5:2 F#5:1 D5:2 F#5:1 | G5:2 F#5:1 E5:3 | E5:2 C#5:1 B4:1 C#5:2 | D5:5 r:1'
    p.tune(F,0,a1,.72); p.tune(F,8,a2,.78)
    p.tune(VC,16,'F#4:3 E4:1 D4:2 | C#4:5 r:1 | B3:2 D4:1 G4:3 | F#4:5 r:1',1.2)
    p.tune(F,20,'G5:3 F#5:1 E5:2 | F#5:2 D5:1 B4:3 | B4:2 D5:1 E5:3 | E5:4 r:2',.66); p.tune(F,24,a3,.82)
    PD={'D':['F#3','A3','D4'],'A/C#':['E3','A3','C#4'],'Bm':['F#3','B3','D4'],'G':['G3','B3','D4'],'D/F#':['F#3','A3','D4'],'Em':['G3','B3','D4'],'Asus':['E3','A3','D4'],'A':['E3','G3','C#4'],'F#m':['F#3','A3','C#4'],'Bm/D':['F#3','B3','D4'],'G/D':['G3','B3','D4']}
    p.pad(VA,8,[PD[c] for c in A2],.5); p.pad(VA,16,[PD[c] for c in B],.62); p.pad(VA,24,[PD[c] for c in A2],.66); p.pad(VA,32,[PD[c] for c in ['D','G/D','D']],.45)
    p.tune(VC,20,'E3:6 | D3:6 | G3:6 | A3:5 r:1',.8); p.tune(VC,24,'D3:6 | C#3:6 | B2:6 | G2:5 r:1 | F#3:6 | E3:6 | A2:6 | D3:5 r:1',.75)
    for b,u,n in [(27,4,'D6'),(27,5,'B6'),(32,1,'F#6'),(32,2,'A6'),(33,3,'G6'),(33,4,'B6'),(34,1,'A6'),(34,3,'F#6')]: m.play(G,N(n),p.t(b,u),2.5,.5)
    p.roll(H,35,3,['E4','A4','D5','E5','A5'],.5,gap=.085)
    return p
def lamps():
    # 2. Lamplight Lane: soft upright piano, clarinet, plucked bass, cellos. F major, an easy lilting walk.
    K=P['piano'](); K.gain=2.0; K.pan=-.15; K.send=.32; K.lp=10920; K.width=.4
    C=P['clar'](); C.gain=.2; C.pan=.2; C.send=.45; C.lp=10500
    VC=P['vc'](); VC.gain=.42; VC.pan=-.3; VC.send=.5; VC.lp=7140
    CB=P['cb'](); CB.gain=1.25; CB.pan=.02; CB.send=.22; CB.lp=5040
    VA=P['vla'](); VA.gain=.38; VA.pan=.35; VA.send=.55; VA.lp=7560
    p=Piece(36,8,3.05,23,swing=.24); m=p.m; r=m.rng
    A=['F','Am','Bb','F/A','Gm','C7','F','Csus']; A2=['F','Am','Bb','F/A','Gm','C7','F','F']; B=['Dm','Am','Bb','F/A','Gm','Bbm','F/C','C7']
    V={'F':('F2','C3',['A3','C4','F4']),'Am':('A2','E3',['G3','C4','E4']),'Bb':('A#2','F3',['A#3','D4','F4']),'F/A':('A2','F3',['A3','C4','F4']),'Gm':('G2','D3',['A#3','D4','F4']),'C7':('C3','G2',['A#3','C4','E4']),
       'Csus':('C3','G2',['A#3','D4','F4']),'Dm':('D3','A2',['A3','D4','F4']),'Bbm':('A#2','F3',['A#3','C#4','G4']),'F/C':('C3','F3',['A3','C4','F4']),'Bb/F':('F2','C3',['A#3','D4','F4'])}
    seq=A+A2+B+A2+['F','Bb/F','F','Csus']; last=-1
    for b,c in enumerate(seq):
        lo,fi,up=V[c]; sec=b//8; lv=[.62,.66,.58,.7,.62][min(4,sec)]
        k=int(r.choice([i for i in range(4) if i!=last])); last=k
        m.play(K,N(lo),p.t(b),2.2,lv*.95)
        ups=[N(x) for x in up]
        if k==0: hits=[(2,ups),(4,[N(fi)]),(6,ups)]
        elif k==1: hits=[(2,ups[:2]),(3,ups[2:]),(4,[N(fi)]),(6,ups[1:])]
        elif k==2: hits=[(2,ups),(4,[N(fi)]),(5,ups[:1]),(6,ups[1:])]
        else: hits=[(2,ups[1:]),(4,[N(fi)]),(6,ups[:2]),(7,ups[2:])]
        if sec==2: hits=[(1,[N(fi)]),(2,ups[:1]),(3,ups[1:2]),(4,ups[2:]),(6,ups[1:2])]
        for u,ns in hits:
            for q,n in enumerate(ns): m.play(K,n,p.t(b,u)+q*.008,1.15 if u in(2,6) and sec!=2 else 1.7,lv*(.66 if u!=4 else .74)*(1-.04*q),jit=.007)
        if sec in(1,3) or b in(32,33,34):
            m.play(CB,N(lo)-(12 if N(lo)>=43 else 0),p.t(b),1.3,.6); 
            if sec==3 and b%2: m.play(CB,N(fi)-(12 if N(fi)>=47 else 0),p.t(b,4),1.1,.45)
        elif sec==2: m.play(CB,N(lo)-(12 if N(lo)>=43 else 0),p.t(b),2.0,.5)
    a1='A4:3 G4:1 F4:2 A4:2 | C5:6 r:2 | D5:3 C5:1 A#4:2 F4:2 | A4:6 r:2 | A#4:3 A4:1 G4:2 D4:2 | G4:3 F4:1 E4:2 C4:2 | F4:2 G4:2 A4:4 | G4:5 r:3'
    a2='A4:3 G4:1 F4:2 A4:2 | C5:5 r:3 | D5:3 C5:1 A#4:2 D5:2 | C5:6 r:2 | A#4:3 C5:1 D5:4 | C5:2 A#4:2 G4:4 | A4:3 G4:1 F4:4 | F4:4 r:4'
    b1='D4:2 F4:2 A4:4 | G4:2 E4:4 r:2 | D4:2 F4:2 A#4:4 | A4:2 F4:4 r:2 | G4:2 A#4:2 D5:3 C5:1 | C#5:3 A#4:1 G4:4 | A4:3 C5:1 A4:4 | G4:5 r:3'
    a3='A4:3 G4:1 F4:2 A4:2 | C5:4 E5:2 r:2 | D5:3 C5:1 A#4:2 F4:2 | A4:6 r:2 | A#4:3 C5:1 D5:2 F5:2 | E5:3 D5:1 C5:2 A#4:2 | A4:3 G4:1 F4:4 | F4:5 r:3'
    p.tune(C,0,a1,.78); p.tune(C,8,a2,.82); p.tune(C,16,b1,.72); p.tune(C,24,a3,.86)
    p.tune(VC,8,'A3:8 | G3:8 | F3:8 | F3:6 r:2 | D3:8 | E3:8 | F3:8 | F3:5 r:3',.6)
    p.tune(VC,16,'F3:8 | E3:6 r:2 | D3:8 | C3:6 r:2 | A#3:8 | A#3:4 G3:4 | F3:8 | E3:6 r:2',.85)
    p.tune(VC,24,'F3:4 A3:4 | G3:6 r:2 | F3:4 A#3:4 | C4:6 r:2 | A#3:8 | G3:4 E3:4 | F3:8 | A3:5 r:3',.85)
    PD={'Dm':['A3','D4'],'Am':['G3','C4'],'Bb':['A#3','D4'],'F/A':['A3','C4'],'Gm':['A#3','D4'],'Bbm':['A#3','C#4'],'F/C':['A3','C4'],'C7':['A#3','C4'],'F':['A3','C4']}
    p.pad(VA,16,[PD[c] for c in B],.5); p.pad(VA,24,[PD[c] for c in A2],.45)
    for b,u,n,v in [(1,6,'E5',.4),(1,7,'G5',.4),(3,6,'C5',.4),(3,7,'F5',.42),(7,6,'D5',.4),(7,7,'E5',.38),(11,6,'F5',.4),(11,7,'A5',.42),(15,4,'A5',.42),(15,5,'G5',.36),(15,6,'F5',.4),(27,6,'F5',.42),(27,7,'A5',.42),
        (32,2,'C5',.44),(32,3,'D5',.4),(32,4,'F5',.46),(33,2,'D5',.42),(33,3,'F5',.4),(33,4,'A#5',.44),(34,2,'C5',.44),(34,3,'F5',.4),(34,4,'A5',.46),(34,6,'G5',.38),(35,0,'F5',.42),(35,4,'D5',.36)]: m.play(K,N(n),p.t(b,u),1.7,v*1.25)
    return p
def market():
    # 3. Market Day: plucked strings and marimba, a bassoon that hums, bells that answer, violins in the middle. G major waltz.
    BN=P['bassoon'](); BN.gain=.19; BN.pan=-.12; BN.send=.42; BN.lp=7560
    VP=P['vlap'](); VP.gain=.3; VP.pan=.28; VP.send=.4; VP.lp=10500
    CP=P['vcp'](); CP.gain=.78; CP.pan=-.2; CP.send=.35; CP.lp=7350
    MR=P['mar'](); MR.gain=.42; MR.pan=.4; MR.send=.42; MR.lp=8820
    VN=P['vln'](); VN.gain=.62; VN.pan=.1; VN.send=.6; VN.lp=8820
    VC=P['vc'](); VC.gain=.36; VC.pan=-.3; VC.send=.5; VC.lp=6720
    H=P['harp'](); H.gain=.75; H.pan=-.38; H.send=.4; H.lp=15750
    G=P['glock'](); G.gain=.85; G.pan=.34; G.send=.6; G.lp=15900
    p=Piece(56,3,1.7,37); m=p.m; r=m.rng
    A=['G','G','C','G','Em','Am','D7','D7','G','G/B','C','Cm','G/D','D7','G','G']; B=['Em','Bm','C','G','Am','Em','C','D7','Em','Bm','Am','G/B','Am','Cm','G/D','D7']; T=['G','C/G','G','D7','G','C/G','G','D7']
    V={'G':('G2',['B3','D4','G4']),'C':('C3',['C4','E4','G4']),'Em':('E2',['B3','E4','G4']),'Am':('A2',['C4','E4','A4']),'D7':('D3',['C4','D4','F#4']),'G/B':('B2',['D4','G4','B4']),'Cm':('C3',['C4','D#4','G4']),'G/D':('D3',['B3','D4','G4']),'Bm':('B2',['B3','D4','F#4']),'C/G':('G2',['C4','E4','G4'])}
    seq=A+B+A+T
    for b,c in enumerate(seq):
        lo,up=V[c]; up=[N(x) for x in up]; lo=N(lo); s=0 if b<16 else 1 if b<32 else 2 if b<48 else 3
        if s!=1:
            alt=lo+7 if (b%2 and seq[b-1]==c and lo+7<=52) else lo
            m.play(CP,alt,p.t(b),1.4,.74)
            for u in (1,2):
                if u==2 and r.random()<.22 and s!=2: continue
                for q,n in enumerate(up if u==1 else up[1:]): m.play(VP,n,p.t(b,u)+q*.006,.7,(.62 if u==1 else .5)*(1-.05*q),jit=.008)
            if s in(2,3): 
                for u,k in [[(0,0),(1,2),(2,1)],[(0,2),(1,1),(1.5,2),(2,0)],[(.5,0),(1,1),(2,2)]][int(r.integers(3))]: m.play(MR,up[k]+(0 if s==2 else 12 if up[k]<67 else 0),p.t(b,u),1.2,.42)
        else:
            m.play(CP,lo,p.t(b),1.6,.5)
            for u,k in [[(0,0),(1,1),(2,2)],[(0,0),(.5,1),(1,2),(2,1)],[(0,0),(1,2),(2,1)]][int(r.integers(3))]: m.play(H,up[k],p.t(b,u),2,.55*(1 if u==0 else .8))
            m.play(H,lo+(12 if lo<45 else 0),p.t(b),2.4,.5)
    a='D4:1.5 E4:.5 D4:1 | B3:2 r:1 | E4:1.5 F#4:.5 E4:1 | D4:2 r:1 | G4:2 F#4:1 | E4:2 C4:1 | A3:1 B3:1 C4:1 | A3:2 r:1 | D4:1.5 E4:.5 D4:1 | G4:2 r:1 | E4:1 G4:1 E4:1 | D#4:2 C4:1 | B3:1 D4:1 G4:1 | C4:1 B3:1 A3:1 | G3:2 r:1 | r:3'
    a2='D4:1.5 E4:.5 D4:1 | B3:1 D4:1 r:1 | E4:1.5 F#4:.5 G4:1 | D4:2 r:1 | G4:1 F#4:1 E4:1 | E4:2 C4:1 | C4:1 B3:1 A3:1 | D4:2 r:1 | D4:1.5 E4:.5 D4:1 | G4:2 r:1 | G4:1 E4:1 C4:1 | D#4:2 C4:1 | B3:1 D4:1 B3:1 | C4:1 A3:1 F#3:1 | G3:2 r:1 | r:3'
    p.tune(BN,0,a,.85); p.tune(BN,32,a2,.92)
    p.tune(VN,16,'B4:2 G4:1 | F#4:2 r:1 | G4:1 A4:1 B4:1 | D5:2 r:1 | C5:2 B4:1 | B4:2 G4:1 | A4:1 G4:1 E4:1 | F#4:2 r:1 | B4:2 E5:1 | D5:2 B4:1 | C5:1 B4:1 A4:1 | B4:2 r:1 | A4:1 C5:1 E5:1 | D#5:2 C5:1 | B4:2 G4:1 | A4:2 r:1',.95)
    p.tune(VN,32,'G4:6 | E4:3 | G4:3 | B4:6 | A4:5 r:1'.replace('G4:6','G4:3 | G4:3').replace('B4:6','B4:3 | C5:3').replace('A4:5 r:1','A4:3 | F#4:2 r:1'),.45)
    p.tune(VN,40,'B4:3 | D5:3 | E5:3 | D#5:3 | D5:3 | C5:3 | B4:3 | B4:2 r:1',.5)
    p.tune(VC,16,'E3:3 | D3:3 | C3:3 | G3:2 r:1 | A3:3 | G3:3 | E3:3 | D3:2 r:1 | E3:3 | F#3:3 | A3:3 | G3:2 r:1 | A3:3 | G3:3 | G3:3 | F#3:2 r:1',.8)
    for b,u,n in [(1,2,'G5'),(1,2.5,'B5'),(3,2,'B5'),(3,2.5,'D6'),(7,1,'F#5'),(7,2,'A5'),(9,2,'D6'),(9,2.5,'B5'),(14,2,'B5'),(15,0,'D6'),(15,1,'G6'),(33,2,'G5'),(33,2.5,'B5'),(35,2,'D6'),(35,2.5,'B5'),(39,2,'A5'),(41,2,'D6'),(41,2.5,'G6'),(46,2,'D6'),(47,0,'B5'),(47,1,'G5'),
        (48,1,'D6'),(48,2,'B5'),(49,1,'C6'),(49,2,'E6'),(50,0,'D6'),(52,1,'B5'),(52,2,'D6'),(53,1,'E6'),(53,2,'C6'),(54,0,'B5'),(55,0,'A5')]: m.play(G,N(n),p.t(b,u),2.2,.62)
    p.tune(BN,50,'r:3 | A3:1 B3:1 C4:1 | B3:2 r:1 | r:3 | D4:1.5 B3:.5 G3:1 | A3:2 r:1',.7)
    return p

# ---------- round 2: the soft piano and clarinet of Lamplight Lane, now on the move ----------
def band(piano=2.0):
    """the players of round 2, already balanced against each other"""
    K=P['piano'](); K.gain=piano; K.pan=-.15; K.send=.3; K.lp=11200; K.width=.4
    C=P['clar'](); C.gain=.21; C.pan=.18; C.send=.45; C.lp=10500
    HN=P['horn2'](); HN.gain=.2; HN.pan=-.28; HN.send=.62; HN.lp=5600
    VC=P['vc'](); VC.gain=.4; VC.pan=-.3; VC.send=.5; VC.lp=7140
    VA=P['vla'](); VA.gain=.36; VA.pan=.35; VA.send=.55; VA.lp=7560
    VN=P['vln'](); VN.gain=.72; VN.pan=.12; VN.send=.62; VN.lp=8800
    CB=P['cb'](); CB.gain=1.2; CB.pan=.02; CB.send=.22; CB.lp=5040
    SP=P['vlasp'](); SP.gain=.62; SP.pan=.4; SP.send=.42; SP.lp=8600
    CS=P['vcsp'](); CS.gain=.68; CS.pan=-.36; CS.send=.4; CS.lp=6200
    CP=P['vcp'](); CP.gain=.78; CP.pan=-.2; CP.send=.35; CP.lp=7350
    HD=DR['hand'](); HD.gain=.2; HD.pan=-.05; HD.send=.42; HD.lp=5200
    TP=DR['tap'](); TP.gain=.17; TP.pan=.22; TP.send=.5; TP.lp=3200
    TB=DR['tamb'](); TB.gain=.13; TB.pan=.42; TB.send=.6; TB.lp=6000
    return K,C,HN,VC,VA,VN,CB,SP,CS,CP,HD,TP,TB
low=lambda n,top=42: n-12 if n>top else n
def pk(p,I,n,t,dur,vel,jit=.011):
    end=(np.floor((t+.06)/p.bs)+1)*p.bs-t+.03; p.m.play(I,n,t,max(.18,min(dur,end)),vel,jit=jit)
def setout():
    # 2A. Setting Out: the tune of Lamplight Lane with its boots on. F major, brisk walk, short strings, a hand drum, a horn that answers.
    K,C,HN,VC,VA,VN,CB,SP,CS,CP,HD,TP,TB=band()
    p=Piece(40,8,2.42,41,swing=.1); m=p.m; r=m.rng
    A=['F','Am','Bb','F/A','Gm','C7','F','Csus']; A2=['F','Am','Bb','F/A','Gm','C7','F','F']; B=['Dm','Am','Bb','F/A','Gm','Bbm','F/C','C7']
    V={'F':('F2','C3',['A3','C4','F4']),'Am':('A2','E3',['G3','C4','E4']),'Bb':('A#2','F3',['A#3','D4','F4']),'F/A':('A2','F3',['A3','C4','F4']),'Gm':('G2','D3',['A#3','D4','F4']),'C7':('C3','G2',['A#3','C4','E4']),
       'Csus':('C3','G2',['A#3','D4','F4']),'Dm':('D3','A2',['A3','D4','F4']),'Bbm':('A#2','F3',['A#3','C#4','G4']),'F/C':('C3','F3',['A3','C4','F4']),'Eb':('D#3','A#2',['G3','A#3','D#4']),'Bb/F':('F2','C3',['A#3','D4','F4'])}
    seq=['F','Eb','Bb','C7']+A+A2+B+A2+['F','Eb','Bb','Csus']
    for b,c in enumerate(seq):
        lo,fi,up=V[c]; sec=(b-4)//8 if b>=4 else -1; ups=[N(x) for x in up]; lo=N(lo); fi=N(fi); quiet=sec in(-1,4); mid=sec==2
        lv={-1:.6,0:.62,1:.66,2:.56,3:.72,4:.6}[sec]
        # piano: 3+3+2, the step of someone who has somewhere to be
        pk(p,K,lo,p.t(b),1.5,lv*.95)
        if mid:
            for u,k in [(1,-1),(2,0),(3,1),(4,2),(5,1),(6,0),(7,1)]: pk(p,K,fi if k<0 else ups[k],p.t(b,u),1.5,lv*(.72 if u in(1,4) else .6))
        else:
            pat=[[(2,1),(3,3),(4,0),(6,3),(7,1)],[(2,2),(3,3),(5,0),(6,3)],[(1,0),(3,3),(4,1),(6,3),(7,2)]][int(r.integers(3))]
            for u,k in pat:
                for q,n in enumerate(ups if k==3 else [ups[k]]): pk(p,K,n,p.t(b,u)+q*.007,.9 if k==3 else 1.2,lv*(.7 if k==3 else .54)*(1-.04*q),jit=.007)
        # plucked bass
        if sec>=0 and not (sec==4 and b%2): 
            m.play(CB,low(lo),p.t(b),1.2,.6); 
            if not mid: m.play(CB,low(fi),p.t(b,3 if b%2 else 4),.9,.42)
        # short violas: a light gallop under the tune
        if sec in(1,3) or b in(38,39) and False:
            for u in ([0,2,3,4,6,7] if b%2 else [0,2,3,5,6]):
                m.play(SP,ups[(u+b)%3]+(12 if ups[(u+b)%3]<57 else 0),p.t(b,u),.35,(.5 if u in(0,3,6) else .34)*(1.1 if sec==3 else 1),jit=.008)
        if sec==3:
            for u in (0,3,6): m.play(CS,fi if fi>47 else fi+12,p.t(b,u),.5,.5 if u==0 else .38)
        # drum
        if sec in(0,1,3) or b in(2,3,36,37):
            m.hit(HD,p.t(b),.62 if sec!=0 else .46); m.hit(HD,p.t(b,3),.3 if sec!=0 else .2); m.hit(HD,p.t(b,6),.42 if sec!=0 else .28)
            if sec in(1,3): 
                for u in (2,4,7): 
                    if r.random()<.8: m.hit(TP,p.t(b,u),.4)
            if sec==3 and b%2: m.hit(TB,p.t(b,4),.45)
    a1='A4:3 G4:1 F4:2 A4:2 | C5:6 r:2 | D5:3 C5:1 A#4:2 F4:2 | A4:6 r:2 | A#4:3 A4:1 G4:2 D4:2 | G4:3 F4:1 E4:2 C4:2 | F4:2 G4:2 A4:4 | G4:5 r:3'
    a2='A4:3 G4:1 F4:2 A4:2 | C5:4 r:2 E5:2 | D5:3 C5:1 A#4:2 D5:2 | C5:6 r:2 | A#4:3 C5:1 D5:4 | C5:2 A#4:2 G4:4 | A4:3 G4:1 F4:4 | F4:4 r:4'
    b1='D4:2 F4:2 A4:4 | C5:2 E4:4 r:2 | D4:2 F4:2 A#4:4 | C5:2 A4:4 r:2 | G4:2 A#4:2 D5:3 F5:1 | C#5:3 A#4:1 G4:4 | A4:3 C5:1 F5:4 | E5:5 r:3'
    a3='A4:3 G4:1 F4:2 A4:2 | C5:4 E5:2 r:2 | F5:3 D5:1 A#4:2 F4:2 | A4:6 r:2 | A#4:3 C5:1 D5:2 F5:2 | E5:3 D5:1 C5:2 A#4:2 | A4:3 G4:1 F4:4 | F4:5 r:3'
    p.tune(C,4,a1,.8); p.tune(C,12,a2,.85); p.tune(C,28,a3,.92)
    # the horn: a call at the start, answers in the gaps, the wistful tune, and a line under the last verse
    p.tune(HN,0,'C4:3 F4:1 A4:4 | A#4:3 G4:1 D#4:4 | F4:3 D4:1 A#3:4 | C4:6 r:2',.62)
    p.tune(HN,12,'r:8 | r:4 G3:2 C4:2 | D4:5 r:3 | r:4 A3:2 C4:2 | D4:6 r:2 | r:8 | r:8 | r:2 C4:1 D4:1 F4:4',.55)
    p.tune(HN,20,b1.replace('4:','3:').replace('5:','4:'),.9)
    p.tune(HN,28,'F3:4 A3:4 | G3:6 r:2 | F3:4 A#3:4 | C4:6 r:2 | A#3:8 | G3:4 C4:4 | C4:3 A#3:1 A3:4 | A3:5 r:3',.62)
    p.tune(HN,36,'r:4 C4:2 F4:2 | G4:3 F4:1 D#4:4 | D4:3 F4:1 A#3:4 | C4:5 r:3',.52)
    p.tune(C,20,'r:8 | r:4 G4:2 C5:2 | D5:6 r:2 | r:4 C5:2 A4:2 | A#4:6 r:2 | r:4 E4:2 G4:2 | F4:6 r:2 | r:3 G4:1 A#4:2 E5:2',.55)
    PD={'Dm':['A3','D4'],'Am':['G3','C4'],'Bb':['A#3','D4'],'F/A':['A3','C4'],'Gm':['A#3','D4'],'Bbm':['A#3','C#4'],'F/C':['A3','C4'],'C7':['A#3','C4'],'F':['A3','C4'],'Eb':['G3','A#3']}
    p.pad(VA,20,[PD[c] for c in B],.55); p.tune(VC,20,'D3:8 | C3:8 | A#2:8 | C3:8 | G3:8 | A#3:4 G3:4 | F3:8 | E3:6 r:2',.75)
    p.tune(VN,28,'C5:8 | C5:6 r:2 | D5:8 | C5:6 r:2 | D5:8 | C5:8 | C5:8 | A4:6 r:2',.42); p.pad(VA,36,[PD['F'],PD['Eb'],PD['Bb']],.42)
    return p
def road():
    # 2B. The Open Road: D major with the flat seventh of old songs, 4/4, a rolling piano, a tune that leaps, the horn takes it over at the end.
    K,C,HN,VC,VA,VN,CB,SP,CS,CP,HD,TP,TB=band(1.9)
    p=Piece(40,8,2.3,53); m=p.m; r=m.rng
    A=['D','C','G','D','Bm','G','Em','A']; A2=['D','C','G','D','Bm','G','Em/A','D']; B=['Bm','F#m','G','D/F#','Em','Bm','C','A']
    V={'D':('D3','A3',['D4','F#4','A4']),'C':('C3','G3',['C4','E4','G4']),'G':('G2','D3',['B3','D4','G4']),'Bm':('B2','F#3',['B3','D4','F#4']),'Em':('E3','B3',['E4','G4','B4']),'A':('A2','E3',['A3','C#4','E4']),
       'F#m':('F#2','C#3',['A3','C#4','F#4']),'D/F#':('F#2','D3',['A3','D4','F#4']),'Em/A':('E3','B3',['D4','E4','G4'])}
    seq=['D','D','C','G']+A+A2+B+A2+['D','C','G','A']
    for b,c in enumerate(seq):
        lo,fi,up=V[c]; ups=[N(x) for x in up]; lo=N(lo); fi=N(fi); sec=(b-4)//8 if b>=4 else -1; mid=sec==2; lv={-1:.58,0:.6,1:.64,2:.52,3:.7,4:.56}[sec]
        rl=[lo,fi,ups[0],ups[1],fi,ups[2],ups[1],ups[0]] if not mid else [lo,fi,ups[0],ups[1],ups[2],ups[1],ups[0],fi]
        if b%4==3 and not mid: rl=[lo,fi,ups[0],ups[2],ups[1],ups[0],fi,ups[1]]
        ac=(0,3,6) if not mid else (0,4)
        for u,n in enumerate(rl):
            if not mid and u in(4,7) and r.random()<.3: continue
            pk(p,K,n,p.t(b,u),1.7 if u==0 else 1.1,lv*(1. if u==0 else .82 if u in ac else .58),jit=.007)
        if sec>=0 and sec!=4 or b in(36,38): m.play(CB,low(lo),p.t(b),1.4,.6); 
        if sec in(1,3): m.play(CB,low(fi),p.t(b,3),.8,.38); m.play(CB,low(lo),p.t(b,6),.7,.42)
        if sec in(1,3):
            for u in range(8):
                if u in(1,5): continue
                m.play(SP,ups[[0,1,2,1][u%4]] if ups[0]>=59 else ups[u%3],p.t(b,u),.32,(.48 if u in(0,3,6) else .3)*(1.12 if sec==3 else 1),jit=.008)
        if sec==3:
            for u in (0,3,6): m.play(CS,lo+(12 if lo<45 else 0),p.t(b,u),.45,.46 if u==0 else .36)
        if sec in(0,1,3) or b in(1,2,3,36):
            v=.4 if sec<1 else .55 if sec==1 else .66 if sec==3 else .4
            m.hit(HD,p.t(b),v); m.hit(HD,p.t(b,3),v*.55); m.hit(HD,p.t(b,6),v*.7)
            if b%4==3 and sec>0: m.hit(HD,p.t(b,7),v*.5)
            if sec in(1,3):
                for u in (2,4): m.hit(TP,p.t(b,u),.36)
            if sec==3: m.hit(TB,p.t(b,4),.42)
    a1='A4:2 D5:3 E5:1 F#5:2 | G5:3 E5:1 C5:2 E5:2 | D5:3 B4:1 G4:2 B4:2 | A4:6 r:2 | B4:2 D5:3 E5:1 F#5:2 | G5:3 F#5:1 D5:4 | E5:3 F#5:1 G5:2 E5:2 | C#5:3 B4:1 A4:2 r:2'
    a2='A4:2 D5:3 E5:1 F#5:2 | G5:3 E5:1 C5:2 E5:2 | D5:3 B4:1 G4:2 B4:2 | A4:5 r:3 | B4:2 D5:3 E5:1 F#5:2 | G5:3 F#5:1 D5:2 B4:2 | E5:3 D5:1 B4:2 E5:2 | D5:6 r:2'
    p.tune(C,4,a1,.8); p.tune(C,12,a2,.86)
    p.tune(C,20,'F#5:3 E5:1 D5:4 | C#5:3 B4:1 A4:4 | B4:2 D5:2 G5:3 F#5:1 | F#5:4 D5:2 r:2 | G5:3 F#5:1 E5:2 B4:2 | D5:3 C#5:1 B4:4 | C5:2 E5:2 G5:3 E5:1 | E5:3 F#5:1 E5:3 r:1',.74)
    d1='A3:2 D4:3 E4:1 F#4:2 | G4:3 E4:1 C4:2 E4:2 | D4:3 B3:1 G3:2 B3:2 | A3:5 r:3 | B3:2 D4:3 E4:1 F#4:2 | G4:3 F#4:1 D4:2 B3:2 | E4:3 D4:1 B3:2 E4:2 | D4:6 r:2'
    p.tune(HN,0,'r:8 | r:4 A3:2 D4:2 | E4:5 r:3 | D4:3 B3:1 D4:4',.55)
    p.tune(HN,12,'r:8 | r:8 | r:8 | r:2 A3:2 D4:3 E4:1 | F#4:6 r:2 | D4:6 r:2 | G4:6 r:2 | r:2 A3:1 B3:1 D4:4',.55)
    p.tune(HN,28,d1,.95); p.tune(C,28,'F#5:6 r:2 | E5:3 G5:1 E5:4 | B4:3 D5:1 B4:4 | r:2 D5:2 F#5:3 E5:1 | D5:6 r:2 | B4:3 D5:1 G5:4 | G5:3 F#5:1 E5:2 G5:2 | F#5:6 r:2',.66)
    p.tune(HN,36,'r:4 A3:2 D4:2 | E4:3 D4:1 C4:4 | D4:3 B3:1 G3:4 | A3:5 r:3',.5); p.tune(C,37,'r:8 | r:4 G4:2 B4:2 | E5:5 r:3',.5)
    PD={'Bm':['F#3','D4'],'F#m':['F#3','C#4'],'G':['G3','D4'],'D/F#':['A3','D4'],'Em':['G3','B3'],'C':['G3','C4'],'A':['A3','C#4'],'D':['A3','D4'],'Em/A':['G3','B3']}
    p.pad(VA,20,[PD[c] for c in B],.55); p.pad(VA,12,[PD[c] for c in A2],.38); p.pad(VA,28,[PD[c] for c in A2],.42)
    p.tune(VC,20,'B2:8 | C#3:8 | G3:4 D3:4 | F#3:6 r:2 | E3:8 | F#3:8 | G3:4 E3:4 | A3:6 r:2',.85); p.tune(VC,28,'D3:8 | C3:8 | G2:8 | D3:6 r:2 | B2:8 | G2:8 | E3:8 | D3:6 r:2',.55)
    p.tune(VN,28,'A4:8 | G4:8 | G4:8 | A4:6 r:2 | F#4:8 | G4:8 | B4:8 | A4:6 r:2',.4)
    return p
def hills():
    # 2C. Over the Hills: 6/8 at a trot. A low clarinet in the old dorian mode, then the view opens into F major with horn and strings.
    K,C,HN,VC,VA,VN,CB,SP,CS,CP,HD,TP,TB=band(1.9)
    p=Piece(44,6,1.76,67); m=p.m; r=m.rng
    V1=['Dm','Dm','C','Dm','F','C','G','Am']; V2=['Dm','Dm','C','Dm','F','C','G','Dm']; CH=['F','C','Bb','F','Gm','F/A','Bb','C']; CE=['F','C','Bb','F','Gm','F/A','Bb','F']
    V={'Dm':('D3','A3',['D4','F4','A4']),'C':('C3','G3',['C4','E4','G4']),'F':('F2','C3',['A3','C4','F4']),'G':('G2','D3',['B3','D4','G4']),'Am':('A2','E3',['A3','C4','E4']),'Bb':('A#2','F3',['A#3','D4','F4']),'Gm':('G2','D3',['A#3','D4','G4']),'F/A':('A2','F3',['A3','C4','F4'])}
    seq=['Dm','C','Dm','C']+V1+CH+V2+CE+['Dm','C','Dm','C','Dm','C','G','Am']; seq=seq[:44]
    for b,c in enumerate(seq):
        lo,fi,up=V[c]; ups=[N(x) for x in up]; lo=N(lo); fi=N(fi); s=-1 if b<4 else (b-4)//8; ch=s in(1,3); lv={-1:.56,0:.56,1:.66,2:.62,3:.72,4:.55}[s]
        # piano: low note, then the trot (long-short, long-short)
        pk(p,K,lo,p.t(b),1.3,lv)
        if ch:
            for u,k in [(1,0),(2,1),(3,2),(4,1),(5,0)]: pk(p,K,ups[k],p.t(b,u),1.1,lv*(.74 if u==3 else .55),jit=.007)
        else:
            for u,ns in [(2,ups[:2] if b%2 else ups[1:]),(3,[fi]),(5,ups[1:] if b%2 else ups[:2])]:
                for q,n in enumerate(ns): pk(p,K,n,p.t(b,u)+q*.007,.6 if u!=3 else .9,lv*(.66 if u==3 else .56),jit=.007)
        # plucked cellos and bass
        if s>=0: m.play(CB,low(lo),p.t(b),1.1,.58); 
        if s in(0,2,4,-1): 
            for u,n in [(0,lo+(12 if lo<45 else 0)),(3,fi if fi>47 else fi+12),(5,ups[0])][:3 if b%2 else 2]: pk(p,CP,n,p.t(b,u),.8,.5 if u==0 else .4)
        if ch or s==2:
            for u in (0,2,3,5): m.play(SP,ups[(u+b)%3],p.t(b,u),.3,(.5 if u in(0,3) else .34)*(1.1 if ch else .8),jit=.007)
        if ch: 
            for u in (0,3): m.play(CS,lo+(12 if lo<45 else 0),p.t(b,u),.4,.46 if u==0 else .36)
        v={-1:.42,0:.44,1:.62,2:.5,3:.68,4:.4}[s]
        if b>=2 and b<42: m.hit(HD,p.t(b),v); m.hit(HD,p.t(b,3),v*.62); m.hit(HD,p.t(b,5),v*.42)
        if s in(1,2,3) and b%2: m.hit(TP,p.t(b,2),.34); m.hit(TP,p.t(b,5),.3)
        if s==3 or (s==1 and b%2): m.hit(TB,p.t(b,3),.4)
    v1='D4:2 E4:1 F4:2 G4:1 | A4:3 D5:2 C5:1 | G4:3 E4:2 C4:1 | F4:2 E4:1 D4:2 r:1 | F4:2 G4:1 A4:2 C5:1 | G4:3 C5:2 E5:1 | D5:2 B4:1 G4:2 B4:1 | A4:5 r:1'
    v2='D4:2 E4:1 F4:2 G4:1 | A4:3 D5:2 C5:1 | G4:3 E4:2 G4:1 | F4:2 E4:1 D4:2 r:1 | F4:2 G4:1 A4:2 C5:1 | E5:3 D5:2 C5:1 | B4:2 A4:1 G4:2 E4:1 | D4:4 r:2'
    c1='A4:2 C5:1 F5:3 | E5:2 D5:1 C5:2 G4:1 | A#4:2 D5:1 F5:2 G5:1 | A5:3 F5:2 r:1 | G5:2 F5:1 D5:2 A#4:1 | C5:3 A4:2 C5:1 | D5:2 C5:1 A#4:2 D5:1 | C5:5 r:1'
    c2='A4:2 C5:1 F5:3 | E5:2 D5:1 C5:2 G4:1 | A#4:2 D5:1 F5:2 G5:1 | A5:3 F5:2 r:1 | G5:2 F5:1 D5:2 A#4:1 | C5:3 F5:2 A4:1 | A#4:2 D5:1 F5:2 D5:1 | F5:5 r:1'
    dn=lambda t: re.sub(r'([A-G]#?)(\d):',lambda q:q[1]+str(int(q[2])-1)+':',t)
    p.tune(C,4,v1,.86); p.tune(HN,12,dn(c1),.85); p.tune(C,12,'r:6 | G4:3 E4:3 | D5:3 A#4:3 | C5:5 r:1 | A#4:3 G4:3 | A4:3 F4:3 | F4:3 A#4:3 | E5:3 G4:2 r:1',.5)
    p.tune(C,20,v2,.9); p.tune(C,28,c2,.82); p.tune(HN,28,'F3:3 A3:3 | G3:5 r:1 | A#3:3 D4:3 | C4:5 r:1 | D4:3 A#3:3 | A3:3 C4:3 | D4:3 A#3:3 | A3:5 r:1',.72)
    p.tune(HN,20,'r:6 | r:6 | r:6 | r:3 A3:2 D4:1 | C4:5 r:1 | r:6 | D4:5 r:1 | r:3 A3:2 C4:1',.5)
    p.tune(VN,12,'C5:6 | C5:6 | D5:6 | C5:5 r:1 | D5:6 | C5:6 | D5:6 | C5:5 r:1',.4); p.tune(VN,28,'C5:6 | C5:6 | D5:6 | C5:5 r:1 | A#4:6 | A4:6 | A#4:6 | A4:5 r:1',.46)
    PD={'F':['A3','C4'],'C':['G3','C4'],'Bb':['A#3','D4'],'Gm':['A#3','D4'],'F/A':['A3','C4']}
    p.pad(VA,12,[PD[c] for c in CH],.45); p.pad(VA,28,[PD[c] for c in CE],.5); p.tune(VC,12,'F3:6 | E3:6 | D3:6 | F3:5 r:1 | G3:6 | A3:6 | A#3:6 | G3:5 r:1',.6); p.tune(VC,28,'F3:6 | E3:6 | D3:6 | F3:5 r:1 | G3:6 | A3:6 | A#3:6 | F3:5 r:1',.65)
    p.tune(C,36,'r:3 A4:2 D5:1 | E5:3 C5:2 G4:1 | A4:5 r:1 | r:6 | r:3 F4:2 A4:1 | G4:3 E4:2 C4:1 | D4:5 r:1 | r:6',.55); p.tune(HN,38,'r:3 A3:2 D4:1 | E4:3 C4:3 | D4:5 r:1 | r:6 | r:3 G3:2 B3:1 | C4:5 r:1',.45)
    return p
PIECES=dict(valley=valley,lamps=lamps,market=market,setout=setout,road=road,hills=hills); AIR=dict(valley=6,lamps=8,market=5,setout=7,road=7,hills=7); TUNE=dict(valley=('flute',),lamps=('clar',),market=('bassoon','vln'),setout=('clar','horn2'),road=('clar','horn2'),hills=('clar','horn2'))
if __name__=='__main__':
    n=sys.argv[1]; p=PIECES[n](); y=p.m.render(rt=1.9,level=1.0); y=eq(y,AIR[n]); y,I,pk=finish(y,-20.0,-2.0)
    sf.write(f'out/{n}.wav',y,SR,subtype='PCM_24'); print(n,'length %.1f s, raw LUFS %.1f, peak before limit %.2f'%(len(y)/SR,I,pk)); print(' short notes:',[l for l in p.m.log if l[0] in('flute','clar','bassoon','vla','vln','vc','horn2')][:8])
