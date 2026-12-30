# Kind to the ear (Daniel, 24 December 2026: check the frequencies of every sound and change whatever may grate).
# The ear is most sensitive between 2 and 5.5 kHz: what is loud there, rings on one high pitch or begins like a click grates, all the more
# the oftener it comes back. The old front door, which he called terribly annoying, reached -24 dB there; the soft door that took its place -46 dB.
#   python3 music-src/sfx/ear.py [v2/sfx.js]     every sound as it is really played (its level in the game, a phone's speaker, the ear's own curve) against its limit
# mk.py runs guard() over everything it builds, so a new sound keeps to the limits by itself.
import sys,os,re,json,base64,subprocess,numpy as np
from concurrent.futures import ThreadPoolExecutor
from scipy.signal import butter,sosfilt,sosfiltfilt,firwin,fftconvolve
from scipy.ndimage import minimum_filter1d,uniform_filter1d
SR=44100;ROOT=os.environ.get('GAME',os.path.dirname(os.path.abspath(__file__))+'/../..')+'/'
# how often one hears it, and what it may then reach (dB): the harsh band (2 to 5.6 kHz, over 30 ms), one ringing line above 1.9 kHz, a click's bright edge
LIMIT={'always':(-35,-39,-27),'often':(-33,-37,-25),'blow':(-30.5,-36,-22),'now':(-31.5,-35.5,-24),'rare':(-30,-34,-22.5)}
HOW={'always':'stD stS stM stB stR pick slip anv coin note dig ui bubble',
 'often':'kinS pickP crack rubble land roll swL swM swH guard eff hurt hurtH puff ratA ratH ratD bruA bruC bruH bruD no tic doorO doorC lever lift gate ladr page tock rail good thud perf mole mtlk bat stomp chg equip creak knk munch sizz ahh dlog dfall dsack dboot dpot dbkt',
 'blow':'hit hitH hitC cut ham block glance nail parry shbrk splat fireL slam boom bolt zap horn',
 'rare':'won lost relic unlock bell lvl joy kinD kinL kinC forge1 tweet meow caw'}
OFTEN={k:c for c,l in HOW.items() for k in l.split()}
# ISO 226, 60 phon: how loud a tone has to be to sound as loud as 60 dB at 1 kHz
_f=[20,25,31.5,40,50,63,80,100,125,160,200,250,315,400,500,630,800,1000,1250,1600,2000,2500,3150,4000,5000,6300,8000,10000,12500,20000]
_l=[109.51,104.23,99.08,94.18,89.96,85.94,82.05,78.65,75.56,72.47,69.86,67.53,65.39,63.45,62.05,60.81,59.89,60.01,62.15,63.19,59.96,57.26,56.42,57.57,60.89,66.36,71.66,73.16,68.63,104.92]
def curve(f):
    """the ear's curve, through a phone's little speaker, which gives hardly anything below 420 Hz"""
    f=np.maximum(f,20);return 60-np.interp(np.log(f),np.log(_f),_l)-10*np.log10(1+(420/f)**6)
db=lambda p:10*np.log10(np.maximum(p,1e-14))
WIN,HOP,K=1024,256,5   # K hops are about 30 ms: the ear takes that long to feel how loud something is
_w=np.hanning(WIN);_q=np.fft.rfftfreq(WIN,1/SR);_g=10**(curve(_q)/10)
def frames(y):
    y=np.concatenate([np.zeros(WIN//2),y,np.zeros(WIN)]);X=np.lib.stride_tricks.sliding_window_view(y,WIN)[::HOP]*_w;return np.abs(np.fft.rfft(X,axis=1))**2/(_w**2).sum()/WIN*2*_g
def level(F,a,b):return np.convolve(F[:,(_q>=a)&(_q<b)].sum(1),np.ones(K)/K,'same')
def lines(y,n=4096):
    """the strongest single line above 1.9 kHz in each tenth of a second: (dB, how far it stands out of what is round it, Hz)"""
    out=[];w=np.hanning(n);yy=np.concatenate([y,np.zeros(n)]);q=np.fft.rfftfreq(n,1/SR);g=10**(curve(q)/10);m=np.where((q>1900)&(q<8000))[0]
    for a in range(0,max(1,len(y)-n//4),n//4):
        P=np.abs(np.fft.rfft(yy[a:a+n]*w))**2/(w**2).sum()/n*2*g;i=m[P[m].argmax()];d=np.abs(q-q[i]);line=P[d<=q[i]*.02].sum();near=P[(q>q[i]*.794)&(q<q[i]*1.26)&(d>q[i]*.03)].sum();out.append((db(line),db(line)-db(near),q[i]))
    return out
_hs=butter(3,1800,'hp',fs=SR,output='sos')
def edge(y):b=np.abs(sosfilt(_hs,y));w=int(.0008*SR);return np.convolve(b,np.ones(w)/w,'same')
def meas(y):
    F=frames(y);T=lines(y);r=[t for t in T if t[1]>3] or [(-99,0,0)];t=max(r)
    return dict(loud=db(level(F,60,16000).max()),harsh=db(level(F,2000,5600).max()),hiss=db(level(F,5600,12000).max()),line=t[0],at=t[2],click=20*np.log10(edge(y).max()+1e-9),share=db(level(F,2000,5600).sum()/level(F,60,16000).sum()))
# --- how a sound is brought within its limits: only what is over them is taken down, and only while it is over them ---
_hp=firwin(511,1650,fs=SR,pass_zero=False)
def split(y):h=fftconvolve(y,_hp,'same');return y-h,h
def ease(g,up=.002,down=.03):
    """a gain that comes down just before it is needed and goes back slowly"""
    a=max(1,int(up*SR));g=minimum_filter1d(g,2*a+1);b=max(3,int(down*SR));g=minimum_filter1d(g,b);return uniform_filter1d(uniform_filter1d(g,b),max(3,b//2))
def notch(y,over):
    """takes down single lines (Hz, dB), a sixth of an octave wide"""
    n=len(y)+8192;Y=np.fft.rfft(y,n);q=np.maximum(np.fft.rfftfreq(n,1/SR),1);G=np.zeros(len(q))
    for f,d in over:G=np.minimum(G,-d*np.exp(-.5*(np.log2(q/f)/.085)**2))
    return np.fft.irfft(Y*10**(G/20),n)[:len(y)]
def guard(y,gain,how='now'):
    """y as it lies in sfx.js, gain: how loud the game plays it at most"""
    H,L,C=LIMIT[how];y=np.asarray(y,float)*gain
    for _ in range(4):
        o={}
        for d,p,f in lines(y):
            if p>3 and d>L:k=round(np.log2(f)*8);o[k]=max(o.get(k,(0,0)),(d-L+.4,f))
        if not o:break
        y=notch(y,[(f,min(d,9)) for d,f in o.values()])
    for _ in range(3):
        lo,hi=split(y);F=frames(y);h=level(F,2000,12000);t=np.arange(len(h))*HOP;lv=np.interp(np.arange(len(y)),t,h);g=np.minimum(1,np.sqrt(10**((H-.3)/10)/np.maximum(lv,1e-14)));g=ease(g,.012,.03)
        e=edge(y);c=np.minimum(1,10**((C-.3)/20)/np.maximum(e,1e-9));g=np.minimum(g,ease(c,.0012,.008))
        if g.min()>.985:break
        y=lo+hi*g
    return y/gain
def played():
    """every sound's level in the game, times the loudest it is ever asked for"""
    t=[open(ROOT+p,encoding='utf-8').read() for p in ('v2/index.html','active/act.js')];sv={k:float(v) for k,v in re.findall(r'(\w+):([\d.]+)',re.search(r'const SV=\{(.*?)\};',t[0],re.S).group(1))};V={}
    for s in t:
        for k,v in re.findall(r"\bsnd\('(\w+)',([\d.]+)",s):V[k]=max(V.get(k,0),float(v))
        for k in re.findall(r"\bsnd\('(\w+)'\)",s):V[k]=max(V.get(k,0),1)
    # (what is played through a variable: at full level)
    return {k:v*min(1.25,V.get(k,1) if k!='anv' else .5) for k,v in sv.items()}
def bank(js):
    D=json.loads(js[js.index('{'):js.rindex('}')+1])
    def dec(t):
        r=subprocess.run(['ffmpeg','-v','error','-i','pipe:0','-f','f32le','-ar',str(SR),'-ac','1','pipe:1'],input=base64.b64decode(t[1]),capture_output=True).stdout;y=np.frombuffer(r,'f4').astype(float);i=np.argmax(np.abs(y)>.012);return t[0],y[max(0,i-60):]
    B={}
    with ThreadPoolExecutor(8) as X:
        for k,y in X.map(dec,[(k,b) for k in D for b in D[k]]):B.setdefault(k,[]).append(y)
    return B
if __name__=='__main__':
    js=open(sys.argv[1] if len(sys.argv)>1 else ROOT+'v2/sfx.js').read();B=bank(js);P=played();bad=0;rows=[]
    for k,L in B.items():
        how=OFTEN.get(k,'now');H,N,C=LIMIT[how];M=[meas(y*P.get(k,.4)) for y in L];m={q:max(r[q] for r in M) for q in ('loud','harsh','line','click')};at=max(M,key=lambda r:r['line'])['at']
        over=[n for n,q,l in (('harsh','harsh',H),('rings','line',N),('clicks','click',C)) if m[q]>l+1.2];bad+=bool(over);rows.append((m['harsh']-H,f"{'BAD' if over else 'ok ':3s} {k:7s}{how:7s} loud {m['loud']:6.1f}  harsh {m['harsh']:6.1f} (to {H})  line {m['line']:6.1f} at {at:5.0f} Hz (to {N})  click {m['click']:6.1f} (to {C}) {' '.join(over)}"))
    for _,s in sorted(rows,reverse=True):print(s)
    print('ALL GOOD' if not bad else f'{bad} BAD')
