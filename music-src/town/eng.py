# Small sampler: plays real recorded notes (VSCO 2 CE, CC0) from a score, with human timing, and writes a seamless loop.
import numpy as np, soundfile as sf, glob, re, os
from scipy.signal import resample_poly, butter, sosfilt, fftconvolve
from fractions import Fraction
from scipy.ndimage import uniform_filter1d as uf
SR=44100; V='vsco/'; M='mine/'
PC={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def midi(n):
    m=re.match(r'([A-G])([#b]?)(-?\d)$',n); return PC[m[1]]+{'#':1,'b':-1,'':0}[m[2]]+12*(int(m[3])+1)
def f0(x,sr,lo,hi):
    """pitch by normalised autocorrelation of a steady window"""
    x=x-x.mean(); n=len(x); F=np.fft.rfft(x*np.hanning(n),2*n); ac=np.fft.irfft(np.abs(F)**2)[:n]
    w=np.fft.irfft(np.abs(np.fft.rfft(np.hanning(n),2*n))**2)[:n]; ac=ac/np.maximum(w,w[0]*1e-3); a,b=int(sr/hi),min(int(sr/lo),int(n*.6))
    seg=ac[a:b]; pk=[i for i in range(1,len(seg)-1) if seg[i]>seg[i-1] and seg[i]>=seg[i+1]]
    if not pk: return None
    mx=max(seg[i] for i in pk); i=next(i for i in pk if seg[i]>.86*mx)+a
    d=(ac[i-1]-ac[i+1])/(2*(ac[i-1]-2*ac[i]+ac[i+1])+1e-12); return sr/(i+d)
class Inst:
    def __init__(s,name,pat,gain=1,sus=False,rel=.25,octave=0,pan=0,layer=None,maxlen=None,lp=None,send=.3,win=(.25,.35),width=.45):
        s.name,s.gain,s.sus,s.rel,s.pan,s.lp,s.send,s.width=name,gain,sus,rel,pan,lp,send,width; s.skipped=[]; s.S=[]; s.lead=.07 if name in('vln','vla','vc') else 0; s.cache={}
        for f in sorted(sum([glob.glob(glob_esc(p)) for p in ([pat] if isinstance(pat,str) else pat)],[])):
            b=os.path.basename(f)
            if layer and not re.search(layer,b): continue
            m=re.search(r'_([A-G]#?)(\d)(?=[_.])',b); 
            if m: nom=PC[m[1][0]]+('#' in m[1])+12*(int(m[2])+1)+12*octave
            else:
                k=int(re.search(r'_(\d{3})\.wav',b)[1]); nom=21+k*2 if name=='piano2' else None
            x,sr=sf.read(f,always_2d=True,dtype='float64'); x=x[:,:2]
            if x.shape[1]==1: x=np.repeat(x,2,1)
            m0=x.mean(1); env=np.abs(m0); pk=env.max()
            st=max(0,int(np.argmax(env>pk*(.03 if sus else .05)))-int((.004 if sus else .012)*sr)); x=x[st:]; m0=m0[st:]
            dd=np.abs(np.diff(m0,3)); q=dd/(np.sqrt(np.maximum(uf(dd**2,2048),0))+1e-7); q[:int(.05*sr)]=0; q[int(1.6*sr):]=0; j=int(q.argmax())
            if q[j]>6.5 and dd[j]>.008*pk: s.skipped.append(b); continue   # a finger or key noise in the recording
            a=int(win[0]*sr); w=m0[a:a+int(win[1]*sr)]
            lo,hi=(440*2**((nom-69-1.4)/12),440*2**((nom-69+1.4)/12))
            # measure around the named pitch class in three octaves, keep the strongest fit
            best=None
            f=None
            if len(w)>800:
                f=f0(w,sr,30,3000 if nom<96 else 5000)
            meas=69+12*np.log2(f/440) if f else nom
            pc=(meas-nom+6)%12-6
            tune=pc if abs(pc)<.6 else 0
            r=np.sqrt((m0[int(.02*sr):int((.8 if sus else .3)*sr)]**2).mean())+1e-9
            s.S.append(dict(b=b,x=x,sr=sr,nom=nom,meas=meas,tune=tune,rms=r,len=len(x)/sr,used=-1))
        s.med=np.median([q['rms'] for q in s.S]); s.k=0
    def info(s):
        for q in s.S: print(f"{s.name:8s}{q['b'][:44]:46s} name {q['nom']:4d} heard {q['meas']:6.2f} tune {q['tune']*100:+5.0f}c len {q['len']:.1f} rms {20*np.log10(q['rms']):.0f}")
    def get(s,mi,rng):
        # nearest recording, preferring one that wasn't just used
        s.k+=1; best=min(s.S,key=lambda q:abs(q['nom']+q['tune']-mi)+(1.6 if s.k-q['used']<=2 else 0)+rng.random()*.6); best['used']=s.k
        key=(best['b'],mi)
        if key not in s.cache:
            ratio=2**((mi-best['nom']-best['tune'])/12)*best['sr']/SR   # >1: higher, so shorter
            fr=Fraction(1/ratio).limit_denominator(400); s.cache[key]=resample_poly(best['x'],fr.numerator,fr.denominator,axis=0)
        return s.cache[key],best
def glob_esc(p): return p
class Drum:
    """unpitched hits: several takes, never the same one twice in a row, played as recorded"""
    def __init__(s,name,pat,gain=1,pan=0,send=.35,lp=None,on=True):
        s.name,s.gain,s.pan,s.send,s.lp=name,gain,pan,send,lp; s.T=[]; s.last=-1
        for f in sorted(sum([glob.glob(p) for p in ([pat] if isinstance(pat,str) else pat)],[])):
            x,sr=sf.read(f,always_2d=True,dtype='float64'); x=np.repeat(x,2,1) if x.shape[1]==1 else x[:,:2]; e=np.abs(x).max(1); st=int(np.argmax(e>e.max()*.05)) if on else 0; x=x[max(0,st-int(.003*sr)):]
            if sr!=SR: x=resample_poly(x,SR,sr,axis=0)
            s.T.append((os.path.basename(f),x/np.sqrt((x[:int((.25 if on else 2)*SR)]**2).mean())*.05))
class Mix:
    def __init__(s,L,tail=6,seed=1): s.L=L; s.n=int((L+tail)*SR); s.dry=np.zeros((s.n,2)); s.wet=np.zeros((s.n,2)); s.rng=np.random.default_rng(seed); s.log=[]; s.st={}; s.ev=[]
    def play(s,I,mi,t,dur,vel,legato=False,jit=.011):
        r=s.rng; x,q=I.get(mi,r); t=max(0,t-I.lead+np.clip(r.normal(0,jit),-2.2*jit,2.2*jit)); vel=vel*(1+r.normal(0,.06))
        skip=int((.045+I.lead if legato else 0)*SR) if I.sus else 0
        d=dur+(.05 if I.sus else 0); rel=I.rel*(.55 if legato else 1); n=min(len(x)-skip,int((d+rel*4)*SR)); y=x[skip:skip+n].copy(); e=np.ones(n)
        i=int(d*SR)
        if i<n: e[i:]=np.exp(-np.arange(n-i)/(rel*SR))
        else: s.log.append((I.name,mi,round(t,1),'short by %.2f'%((i-n)/SR)))
        fo=min(n,int(.06*SR)); e[n-fo:]*=np.linspace(1,0,fo)
        a=int((.05 if legato else .012 if I.sus else .006)*SR)
        if a: e[:a]*=np.sin(np.linspace(0,np.pi/2,a))
        if I.sus: # a held note swells a touch and relaxes
            ph=np.linspace(0,1,max(2,min(i,n))); sw=.86+.2*np.sin(np.pi*np.clip(ph*1.05,0,1))**.8; e[:len(sw)]*=sw; e[len(sw):]*=sw[-1]
        lev=(I.med/q['rms'])**.8*I.gain*vel
        y*=(e*lev)[:,None]
        fc=(I.lp or 16000)*(.72+.28*min(1,vel)); 
        if fc<14500: y=sosfilt(butter(1,fc/(SR/2),output='sos'),y,axis=0)
        mid=y.mean(1); sd=(y[:,0]-y[:,1])/2*I.width; p=(I.pan+1)*np.pi/4; y=np.stack([(mid+sd)*np.cos(p),(mid-sd)*np.sin(p)],1)*1.414
        o=int(t*SR); n=min(n,s.n-o); z=s.st.setdefault(I.name,np.zeros(s.n)); z[o:o+n]+=y[:n].mean(1); s.ev.append((I.name,mi,t,dur,q['b'])); s.dry[o:o+n]+=y[:n]*(1-I.send*.35); s.wet[o:o+n]+=y[:n]*I.send
    def hit(s,D,t,vel,dur=1.6,jit=.006):
        r=s.rng; k=int(r.integers(len(D.T))); k=(k+1)%len(D.T) if k==D.last and len(D.T)>1 else k; D.last=k; b,x=D.T[k]; vel=vel*(1+r.normal(0,.1)); n=min(len(x),int(dur*SR)); y=x[:n].copy(); f=min(n,int(.25*SR)); y[-f:]*=np.linspace(1,0,f)[:,None]
        fc=(D.lp or 15000)*(.6+.4*min(1,vel)); y=sosfilt(butter(1,min(fc,20000)/(SR/2),output='sos'),y,axis=0)*vel*D.gain; p=(D.pan+1)*np.pi/4; y=y*np.array([np.cos(p),np.sin(p)])*1.414
        o=int(max(0,t+np.clip(r.normal(0,jit),-.012,.012))*SR); n=min(n,s.n-o); z=s.st.setdefault(D.name,np.zeros(s.n)); z[o:o+n]+=y[:n].mean(1); s.dry[o:o+n]+=y[:n]*(1-D.send*.35); s.wet[o:o+n]+=y[:n]*D.send
    def render(s,rt=1.7,level=1.0,loud=-20):
        r=np.random.default_rng(7); n=int(rt*1.3*SR); t=np.arange(n)/SR; ir=np.zeros((n,2))
        for c in range(2):
            w=r.normal(0,1,n)
            lo=sosfilt(butter(2,900/(SR/2),output='sos'),w)*np.exp(-6.9*t/rt); md=sosfilt(butter(2,[900/(SR/2),3500/(SR/2)],'band',output='sos'),w)*np.exp(-6.9*t/(rt*.72)); hi=sosfilt(butter(2,3500/(SR/2),'high',output='sos'),w)*np.exp(-6.9*t/(rt*.35))
            b=lo+md*.8+hi*.35; b*=1-np.exp(-t/.02); ir[:,c]=b/np.sqrt((b**2).sum())
            for k in range(7): j=int((.011+.009*k+r.random()*.006)*SR); ir[j,c]+=r.choice([-1,1])*.16*.82**k
        pre=int(.016*SR); wet=np.stack([fftconvolve(s.wet[:,c],ir[:,c])[:s.n] for c in range(2)],1); wet=np.vstack([np.zeros((pre,2)),wet])[:s.n]
        y=s.dry+wet*level; Ln=int(round(s.L*SR)); out=y[:Ln].copy(); rest=y[Ln:]; out[:len(rest)]+=rest   # what still rings at the end carries over the start
        out=sosfilt(butter(2,32/(SR/2),'high',output='sos'),np.vstack([out,out]),axis=0)[Ln:]
        return out
def eq(y,air,mud=-3):
    # a little less boxiness around 300 Hz, a little more air above 2.5 kHz (RBJ filters)
    def pk(f,g,Q): A=10**(g/40); w=2*np.pi*f/SR; al=np.sin(w)/(2*Q); c=np.cos(w); b=[1+al*A,-2*c,1-al*A]; a=[1+al/A,-2*c,1-al/A]; return np.array([b[0],b[1],b[2],a[0],a[1],a[2]])/a[0]
    def hs(f,g): A=10**(g/40); w=2*np.pi*f/SR; c=np.cos(w); al=np.sin(w)/2*np.sqrt(2); q=2*np.sqrt(A)*al; b=[A*((A+1)+(A-1)*c+q),-2*A*((A-1)+(A+1)*c),A*((A+1)+(A-1)*c-q)]; a=[(A+1)-(A-1)*c+q,2*((A-1)-(A+1)*c),(A+1)-(A-1)*c-q]; return np.array(b+a)/a[0]
    n=len(y); return sosfilt(np.array([pk(290,mud,.8),hs(2400,air)]),np.vstack([y,y]),axis=0)[n:]
def finish(out,target=-22.0,peak=-3.0):
    import subprocess,tempfile
    f=tempfile.mktemp('.wav'); sf.write(f,out*.5/np.abs(out).max(),SR,subtype='FLOAT'); r=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
    I=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',r)[-1]); g=10**((target-I)/20)*.5/np.abs(out).max(); y=out*g; p=np.abs(y).max(); lim=10**(peak/20)
    if p>lim: k=.75*lim; a=np.abs(y); y=np.where(a>k,np.sign(y)*(k+(lim-k)*np.tanh((a-k)/(lim-k))),y)
    os.remove(f); return y,I,p
