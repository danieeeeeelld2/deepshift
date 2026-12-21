import numpy as np, wave, base64, io
SR=22050
def interp(knots,t):
    ts=[k[0] for k in knots];vs=[k[1] for k in knots];return np.interp(t,ts,vs)
def voice(dur,f0k,formk,ampk,bw=(110,170,260),tilt=1.15,noise=.04,jitter=.004,vib=(0,0),rough=0.0,seed=1):
    rng=np.random.default_rng(seed);n=int(dur*SR);t=np.arange(n)/SR
    f0=interp(f0k,t)*(1+vib[1]*np.sin(2*np.pi*vib[0]*t))
    # slow random jitter
    jit=np.cumsum(rng.normal(0,1,n));jit=jit-np.convolve(jit,np.ones(400)/400,'same');jit=jit/ (np.abs(jit).max()+1e-9)*jitter
    f0=f0*(1+jit);ph=2*np.pi*np.cumsum(f0)/SR
    F=[interp([(k[0],k[1][j]) for k in formk],t) for j in range(3)];G=[1.0,.75,.35]
    out=np.zeros(n)
    K=int(5500/ f0.min())
    for k in range(1,K+1):
        fk=k*f0;mask=fk<SR/2-500
        env=np.zeros(n)
        for j in range(3):env+=G[j]/(1+((fk-F[j])/bw[j])**2)
        a=env/(k**tilt)*mask
        out+=a*np.sin(k*ph+rng.uniform(0,6.28))
    if rough>0: out*=1+rough*np.sin(ph/2)
    # breath noise shaped by the same formants (cheap: bandpass via FFT per chunk)
    nz=rng.normal(0,1,n);spec=np.fft.rfft(nz);fr=np.fft.rfftfreq(n,1/SR);mF=[f.mean() for f in F]
    h=sum(G[j]/(1+((fr-mF[j])/(bw[j]*2))**2) for j in range(3));nz=np.fft.irfft(spec*h,n);nz/=np.abs(nz).max()+1e-9
    out=out/(np.abs(out).max()+1e-9)+noise*nz
    out*=interp(ampk,t)
    return out
def lowpass(x,fc):
    s=np.fft.rfft(x);fr=np.fft.rfftfreq(len(x),1/SR);s*=1/(1+(fr/fc)**4);return np.fft.irfft(s,len(x))
def wav(x):
    x=x/ (np.abs(x).max()+1e-9)*.85;b=io.BytesIO();w=wave.open(b,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes());w.close();return b.getvalue()
# ---- cat: m-eee-ow : nasal murmur, rising "e" to open "a", gliding to rounded "ow"
cat=voice(.78,[(0,430),(.08,560),(.24,740),(.42,700),(.62,560),(.78,470)],
  [(0,(300,1000,2600)),(.07,(420,2100,3000)),(.2,(800,1750,2900)),(.42,(880,1450,2700)),(.62,(620,1050,2500)),(.78,(420,850,2400))],
  [(0,0),(.03,.25),(.08,.55),(.14,1),(.5,.95),(.66,.6),(.78,0)],bw=(120,180,280),tilt=1.05,noise=.05,jitter=.006,vib=(5.5,.012),seed=3)
cat=lowpass(cat,5200)
# ---- chicken: buk-buk-buk-BAWK
def cluck(dur,f0a,f0b,F,seed,amp=1.0):
    x=voice(dur,[(0,f0a),(dur,f0b)],[(0,F),(dur,F)],[(0,0),(.004,1),(dur*.45,.75),(dur,0)],bw=(220,300,380),tilt=.85,noise=.18,jitter=.02,rough=.35,seed=seed)
    # 'b' plosive click at the start
    n=len(x);c=np.zeros(n);m=int(.006*SR);c[:m]=np.random.default_rng(seed).normal(0,1,m)*np.linspace(1,0,m)*.8;return (x+c)*amp
parts=[(0,cluck(.075,420,330,(850,1750,2800),11,.8)),(.13,cluck(.07,440,340,(820,1700,2750),12,.75)),(.25,cluck(.075,430,330,(860,1800,2800),13,.8)),
       (.37,voice(.26,[(0,430),(.06,560),(.16,520),(.26,380)],[(0,(700,1500,2600)),(.08,(950,1650,2700)),(.26,(700,1300,2500))],[(0,0),(.006,1),(.12,.9),(.26,0)],bw=(200,280,360),tilt=.9,noise=.14,jitter=.02,rough=.3,seed=14))]
ck=np.zeros(int(.66*SR))
for st,p in parts:
    i=int(st*SR);ck[i:i+len(p)]+=p[:len(ck)-i]
ck=lowpass(ck,6000)
open('cat.wav','wb').write(wav(cat));open('ck.wav','wb').write(wav(ck))
open('b64.txt','w').write(base64.b64encode(wav(cat)).decode()+'\n'+base64.b64encode(wav(ck)).decode())
print(len(wav(cat)),len(wav(ck)))
