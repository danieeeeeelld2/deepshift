# Morning in the Valley, the music of v2: one tune in two clothes. `town` is the whole band, `mine` the same bars with little more than a harp.
# Both have the same length and the same bars, so the game can fade from one to the other in the middle of a phrase.
import sys; from compose import *
BARS,SEC=48,2.46; TR=-5   # written in C, played in G: there the flute is at its warmest, and the harp strings of the mine (C D E G A) still fit every bar
class Song(Piece):
    """a piece whose steps breathe: the last bar of a phrase leans back a little, the next one picks the walk up again"""
    def __init__(s,seed):
        super().__init__(BARS,8,SEC,seed,swing=.07)
        w=np.ones(BARS)
        for b,k in ((3,1.02),(11,1.03),(19,1.015),(27,1.035),(34,1.02),(35,1.06),(43,1.02),(46,1.02),(47,1.05)): w[b]=k
        g=np.random.default_rng(5); d=g.normal(0,.004,BARS); w=w+d-d.mean(); s.bt=np.concatenate([[0],np.cumsum(w*SEC)]); s.L=round(float(s.bt[-1]),1); s.bt*=s.L/s.bt[-1]; s.m.L=s.L; s.m.n=int((s.L+6)*SR); s.m.dry=np.zeros((s.m.n,2)); s.m.wet=np.zeros((s.m.n,2)); pl=s.m.play; s.m.play=lambda I,mi,*a,**k: pl(I,mi+TR,*a,**k)
    def t(s,b,u=0):
        p=b*8+u; k=np.floor(p); 
        if int(k)%2==1: p=p+s.swing*(1-(p-k))
        i=int(p//8); f=(p-i*8)/8
        return s.bt[i]+f*(s.bt[i+1]-s.bt[i])+.02 if i<BARS else s.L+(p-BARS*8)*SEC/8+.02
#        the chords: bass, then the hand's notes from low to high
V=dict(C='C3 G3 C4 E4 G4 C5',CE='E3 G3 C4 E4 G4 C5',Am='A2 E3 A3 C4 E4 G4',Dm='D3 A3 C4 D4 F4 A4',G='G2 D3 G3 B3 D4 G4',Gs='G2 D3 G3 C4 D4 G4',F='F2 C3 F3 A3 C4 F4',Bb='A#2 F3 A#3 D4 F4 A#4',FA='A2 F3 A3 C4 F4 A4',Em='E3 B3 D4 E4 G4 B4',CG='G2 G3 C4 E4 G4 C5')
V={k:[N(x) for x in v.split()] for k,v in V.items()}
A1=['C','Am','Dm','G','CE','F','Dm','G']; A2=['C','Am','F','CE','Am','Bb','G','C']; B=['F','CE','Dm','G','F','CE','Bb','G']; C=['Am','Em','F','CE','Dm','Am','Bb','Gs']
SEQ=['C','Bb','FA','Gs']+A1+A2+B+C+A2+['Bb','FA','CG','Gs']
SEC_OF=lambda b:'I' if b<4 else 'A1' if b<12 else 'A2' if b<20 else 'B' if b<28 else 'C' if b<36 else 'A3' if b<44 else 'O'
a1='E5:3 D5:1 C5:2 G5:2 | A5:3 G5:1 E5:3.5 r:.5 | F5:3 E5:1 D5:2 A5:2 | G5:5 r:1 A5:1 B5:1 | C6:3 B5:1 G5:2 E5:2 | A5:3 G5:1 F5:2 C5:1.6 r:.4 | D5:2 E5:2 F5:2 A5:2 | G5:5 r:3'
a2='E5:3 D5:1 C5:2 G5:2 | A5:3 G5:1 E5:3.5 r:.5 | F5:3 E5:1 D5:2 A5:2 | G5:4 r:1 G5:1 A5:1 B5:1 | C6:3 B5:1 A5:2 E5:1.6 r:.4 | F5:2 D5:2 A#5:3 A5:1 | G5:3 F5:1 D5:2 B4:2 | C5:5 r:3'
a3='E5:3 D5:1 C5:2 G5:2 | A5:3 B5:1 C6:2 A5:1.6 r:.4 | F5:3 E5:1 D5:2 A5:2 | G5:4 r:1 G5:1 A5:1 B5:1 | C6:3 D6:1 C6:2 A5:1.6 r:.4 | A#5:3 A5:1 F5:2 D5:2 | G5:3 F5:1 E5:2 D5:2 | C5:6 r:2'
c1='E5:3 D5:1 C5:4 | B4:3 A4:1 G4:4 | A4:2 C5:2 F5:3 E5:1 | E5:3 D5:1 C5:4'
c2='F5:4 E5:1 D5:3 | E5:4 C5:4 | D5:2 F5:2 A#5:4 | A5:3 G5:4 r:1'
def players():
    H=P['harp'](); H.gain=1.; H.pan=-.2; H.send=.34; H.lp=15000
    F=P['flute'](); F.gain=.235; F.pan=.14; F.send=.5; F.lp=12000
    return H,F
def harp(p,H,b,u,n,dur,vel,jit=.006):
    nx=SEQ[(b+1)%BARS]; rub=any((n-x)%12 in(1,11) for x in V[nx]); t=p.t(b,u); I=H
    if rub: 
        dur=min(dur,p.t(b+1)-t+.04)
        if not hasattr(H,'stop'): import copy; H.stop=copy.copy(H); H.stop.rel=.13
        H.stop.k=H.k; I=H.stop
    p.m.play(I,n,t,dur,vel,jit=jit)
def flute(p,F,b0,txt,vel,oct=0,turns=()):
    """the tune, with the small turns a player adds: here and there a quick note from above, into a long one"""
    p.tune(F,b0,txt,vel,oct=oct)
    for q,n,g in turns: p.m.play(F,g+12*oct,p.t(b0,q)-.075,.085,vel*.62,jit=.003)
def town():
    H,F=players()
    HN=Inst('horn',['vsco/Brass/F Horn/sus/*_v2_*.wav','vsco/Brass/F Horn/sus/*D4_v1_*.wav'],sus=True,rel=.22,octave=1); HN.gain=.28; HN.pan=-.34; HN.send=.72; HN.lp=4600
    SP=P['vlasp'](); SP.gain=.86; SP.pan=.4; SP.send=.45; SP.lp=7600
    CS=P['vcsp'](); CS.gain=.7; CS.pan=-.36; CS.send=.42; CS.lp=5600
    VA=P['vla'](); VA.gain=.36; VA.pan=.34; VA.send=.6; VA.lp=6800
    VC=P['vc'](); VC.gain=.38; VC.pan=-.26; VC.send=.52; VC.lp=6400
    VN=P['vln'](); VN.gain=.6; VN.pan=.12; VN.send=.66; VN.lp=7600
    CB=P['cb'](); CB.gain=1.3; CB.pan=.03; CB.send=.24; CB.lp=4800
    HD=DR['hand'](); HD.gain=.225; HD.pan=-.06; HD.send=.46; HD.lp=4600
    TP=DR['tap'](); TP.gain=.19; TP.pan=.2; TP.send=.52; TP.lp=3000
    p=Song(71); m=p.m; r=m.rng
    # ---- the harp: a rolling step of 3+3+2, never the same figure twice running
    W1=[(0,0),(1,1),(2,2),(3,4),(4,3),(5,2),(6,5),(7,3)]; W2=[(0,0),(1,2),(2,3),(3,5),(4,4),(5,3),(6,4),(7,2)]; W3=[(0,0),(1,1),(2,3),(3,4),(4,2),(5,3),(6,5),(7,4)]
    REST=[(0,0),(1,1),(2,2),(3,4),(5,3),(6,2)]; UP=[(0,0),(1,1),(2,2),(3,3),(4,2),(5,3),(6,4),(7,5)]
    OPEN=[(0,0),(.5,1),(1,2),(1.5,3),(2,4),(3,5),(4,4),(5,3),(6,4),(7,2)]; OPEN2=[(0,0),(1,1),(2,2),(3,5),(4,4),(5,3),(6,4),(7,3)]
    CALM=[(0,0),(2,2),(4,3),(6,2)]; CALM2=[(0,0),(3,2),(5,3)]
    PLAN=dict(I=[W1,W2,W1,UP],A1=[W1,W2,W1,UP,W3,W2,W1,REST],A2=[W1,W3,W2,UP,W1,W3,W2,UP],B=[OPEN,OPEN2,W1,UP,OPEN,OPEN2,OPEN,REST],C=[CALM,CALM2,CALM,CALM2,CALM,W1,W2,REST],A3=[W1,W3,W2,UP,OPEN,W3,W2,UP],O=[W1,W2,REST,[(0,0),(1,1),(2,2),(3,3),(4,4)]])
    LV=dict(I=.58,A1=.6,A2=.62,B=.64,C=.5,A3=.66,O=.54); FIRST=dict(I=0,A1=4,A2=12,B=20,C=28,A3=36,O=44); ARC=[.93,.96,1.,.98,1.04,1.07,1.,.92]
    for b,c in enumerate(SEQ):
        v=V[c]; s=SEC_OF(b); k=b-FIRST[s]; lv=LV[s]*(ARC[k] if s not in('I','O') else 1-.04*(s=='O')*k)
        for u,i in PLAN[s][k]:
            ac=1.08 if u==0 else .92 if u in(3,6) else .7
            harp(p,H,b,u,v[i],3.2 if i==0 else 2.1,lv*ac*(1-.03*max(0,i-3)))
    # runs that carry one phrase into the next
    for b,u0,ns,v in [(11,6,'B4 D5 G5 B5',.36),(27,6,'D5 G5 B5',.34),(35,4,'G4 A4 B4 D5 E5 G5 A5 B5',.4),(47,5,'G4 B4 D5 G5 A5 B5',.3)]:
        ns=ns.split(); st=(8-u0)/len(ns)
        for k,n in enumerate(ns): m.play(H,N(n),p.t(b,u0+k*st),2.4,v*(.85+.3*k/len(ns)),jit=.004)
    # ---- the flute has the tune
    flute(p,F,4,a1,.76); flute(p,F,12,a2,.8,turns=[(8,81,N('B5')),(32,84,N('D6'))]); flute(p,F,36,a3,.86,turns=[(16,77,N('G5')),(56,72,N('D5'))])
    flute(p,F,22,'r:2 D5:2 F5:2 A5:2 | B5:3 A5:1 G5:3 r:1',.68); flute(p,F,26,'F5:2 A#5:2 D6:3 C6:1 | B5:5 r:3',.7); flute(p,F,32,c2,.7)
    # ---- the harp sings where the flute rests
    sing(p,H,28,c1,.86)
    # ---- the horn, far off: a call, answers in the gaps, the view over the valley
    p.tune(HN,0,'r:4 G3:2 C4:2 | D4:6 C4:2 | C4:3 A3:1 F3:4 | G3:6 r:2',.6)
    p.tune(HN,12,'r:8 | r:4 G3:2 A3:2 | C4:5 r:3 | r:2 G3:2 C4:3 r:1 | E4:6 r:2 | D4:6 r:2 | r:8 | r:2 G3:2 C4:4',.5)
    p.tune(HN,20,'F3:3 A3:1 C4:4 | E4:3 D4:1 C4:4 | A3:7 r:1 | r:8 | A3:3 C4:1 F4:4 | E4:3 C4:1 G3:4 | D4:4 F4:4 | D4:5 r:3',.84)
    p.tune(HN,36,'r:4 C4:2 E4:2 | C4:6 r:2 | A3:4 C4:4 | C4:3 D4:1 E4:3 r:1 | E4:4 C4:4 | D4:6 r:2 | D4:4 B3:4 | C4:3 D4:1 E4:4',.62)
    p.tune(HN,44,'r:4 F3:2 A#3:2 | C4:5 A3:3 | G3:3 C4:1 E4:4 | D4:5 r:3',.55)
    # ---- plucked bass
    low=lambda n:n-12 if n+TR>46 else n
    for b,c in enumerate(SEQ):
        s=SEC_OF(b); 
        if s in('I','O'): 
            if b in(45,46): m.play(CB,low(V[c][0]),p.t(b),1.6,.42)
            continue
        lo=low(V[c][0]); fi=lo+7 if lo+7+TR<=47 else lo-5
        if s=='A1' and b<8: m.play(CB,lo,p.t(b),1.5,.46); continue
        if s=='C': m.play(CB,lo,p.t(b),2.1,.42); continue
        lv=dict(A1=.5,A2=.56,B=.54,A3=.6)[s]
        m.play(CB,lo,p.t(b),1.1,lv); m.play(CB,fi,p.t(b,3),.8,lv*.66); m.play(CB,lo if b%2 else fi,p.t(b,6),.6,lv*.7)
    # ---- short strings: a light step under the second and the last verse
    for b,c in enumerate(SEQ):
        s=SEC_OF(b)
        if s not in('A2','A3') and not(s=='B' and b>=24): continue
        v=[x for x in V[c][1:] if 57<=x<=71] or V[c][2:5]; k=1. if s=='A3' else .86 if s=='A2' else .72
        for u in ([0,2,3,5,6] if b%2 else [0,2,3,4,6,7]): m.play(SP,v[(int(u)+b)%len(v)],p.t(b,u),.3,(.46 if u in(0,3,6) else .3)*k,jit=.007)
        if s=='A3':
            for u in (0,3,6): m.play(CS,V[c][0]+(12 if V[c][0]<43 else 0),p.t(b,u),.42,.44 if u==0 else .33)
    # ---- held strings: only behind the view, the quiet middle and the last verse
    PD=dict(C='G3 E4',CE='G3 C4',Am='A3 E4',Dm='A3 D4',G='B3 D4',Gs='C4 D4',F='A3 C4',Bb='A#3 D4',FA='A3 C4',Em='G3 B3',CG='G3 C4'); PD={k:v.split() for k,v in PD.items()}
    p.pad(VA,20,[PD[c] for c in B],.56); p.pad(VA,28,[PD[c] for c in C],.5); p.pad(VA,36,[PD[c] for c in A2],.44); p.pad(VA,44,[PD['Bb'],PD['FA'],PD['CG']],.36)
    p.tune(VC,20,'F3:8 | E3:8 | D3:8 | G3:7 r:1 | F3:8 | E3:8 | A#2:8 | B2:6 r:2',.66)
    p.tune(VC,28,'A3:4 E3:4 | G3:8 | F3:8 | E3:7 r:1 | D3:4 F3:4 | E3:4 C3:4 | D3:4 F3:4 | G3:6 r:2',.8)
    p.tune(VC,36,'C3:8 | A2:8 | F3:8 | E3:7 r:1 | A2:8 | A#2:8 | G2:8 | C3:6 r:2',.52)
    p.tune(VN,24,'C5:8 | C5:8 | D5:8 | D5:6 r:2',.38); p.tune(VN,36,'G4:8 | E4:8 | A4:8 | G4:7 r:1 | E4:8 | F4:8 | F4:4 D4:4 | E4:6 r:2',.42)
    # ---- a hand on a drum, as light as a step
    for b in range(BARS):
        s=SEC_OF(b); v=.34 if s=='A1' and b>=8 else .46 if s=='A2' else .42 if s=='B' else .52 if s=='A3' else .3 if b==44 else 0
        if not v: continue
        m.hit(HD,p.t(b),v); 
        if s!='A1' or b%2: m.hit(HD,p.t(b,3),v*.5)
        m.hit(HD,p.t(b,6),v*.68)
        if s in('A2','A3'):
            for u in (2,4,7):
                if r.random()<.7: m.hit(TP,p.t(b,u),.34)
    return p
def sing(p,H,b0,txt,vel,oct=0,double=0):
    """a tune on harp strings: each note rings on into the next"""
    for q,n,l in mel(txt):
        t=p.t(b0,q); p.m.play(H,n+12*oct,t+.008,min(3.2,l*p.u+1.1),vel*(1+.05*(q%8==0))*(.9+.1*(n-60)/12),jit=.006)
        if double: p.m.play(H,n+12*oct-12,t,min(3.2,l*p.u+1.1),vel*double,jit=.006)
def mine():
    H,F=players(); H.lp=11500; H.send=.5; H.gain=1.; F.gain=.2; F.send=.8; F.lp=7800; F.pan=.3
    X=Inst('fluteX',['vsco/Woodwinds/Flute/expvib/*.wav'],sus=True,rel=.3,octave=1,win=(1.2,.4)); X.gain=.2; X.pan=.3; X.send=.85; X.lp=7600
    p=Song(71); m=p.m; r=np.random.default_rng(19)
    # a low string and two or three notes over it, with air between them
    SP_=[[(0,0),(3,2),(6,3)],[(0,0),(2,1),(5,3)],[(0,0),(3,3),(5,2)],[(0,0),(4,2),(6,4)]]; last=-1
    for b,c in enumerate(SEQ):
        v=V[c]; s=SEC_OF(b); lv=dict(I=.5,A1=.42,A2=.5,B=.42,C=.4,A3=.42,O=.46)[s]
        k=int(r.choice([i for i in range(4) if i!=last])); last=k; fig=SP_[k]
        if s in('A1','A3','C') : fig=[q for q in fig if q[1]<=2][:2]     # under the tune only the low strings
        for u,i in fig: harp(p,H,b,u,v[i],3.6 if i==0 else 2.8,lv*(1.08 if i==0 else .8),jit=.009)
    sing(p,H,4,a1,.56); sing(p,H,28,c1,.58); sing(p,H,36,a3,.55)
    # what the horn calls in town, two strings an octave apart say here
    sing(p,H,20,'F4:3 A4:1 C5:4 | E5:3 D5:1 C5:4 | r:8 | r:8 | A4:3 C5:1 F5:4 | E5:3 C5:1 G4:4 | D5:4 F5:4 | D5:6 r:2',.5)
    for b,u,n,v in [(1,4,'F5',.3),(3,4,'G5',.28),(13,5,'E5',.26),(16,4,'E5',.28),(17,5,'F5',.26),(22,2,'D5',.34),(22,4,'F5',.32),(22,6,'A5',.32),(23,0,'B5',.34),(23,4,'G5',.28),(45,4,'F5',.28),(47,4,'G5',.26)]: m.play(H,N(n),p.t(b,u),3,v,jit=.009)
    # a little flute, from far down the tunnel
    p.tune(F,14,'F5:3 E5:1 D5:2 A5:2 | G5:6 r:2',.62); p.tune(F,18,'G5:3 F5:1 D5:2 B4:2 | C5:6 r:2',.58)
    p.tune(X,32,'F5:8 | E5:7 r:1 | D5:8 | D5:6 r:2',.6); p.tune(X,44,'r:8 | r:4 C5:4 | E5:7 r:1 | D5:5 r:3',.46)
    return p
SONGS=dict(town=(town,1.8,1.0,5,-20.),mine=(mine,2.6,1.25,3,-24.))
if __name__=='__main__':
    n=sys.argv[1]; f,rt,wet,air,loud=SONGS[n]; p=f(); y=p.m.render(rt=rt,level=wet); y=eq(y,air); y,I,pk_=finish(y,loud,-2.0); sf.write(f'out/{n}.wav',y,SR,subtype='PCM_24')
    import pickle; pickle.dump(dict(L=p.L,ev=p.m.ev,bt=p.bt,st={k:z[:int(p.L*SR)].astype('float32') for k,z in p.m.st.items()},n=len(y)),open(f'out/{n}.pkl','wb')); print(n,'%.2f s'%p.L,len(y),'raw %.1f LUFS, peak %.2f'%(I,pk_),'notes',len(p.m.ev),'short:',[l for l in p.m.log if l[0] in('flute','fluteX','horn','vla','vc','vln')][:6])
