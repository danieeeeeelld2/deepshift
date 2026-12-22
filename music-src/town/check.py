import sys,subprocess,re; from compose import *; from scipy.signal import welch; from scipy.ndimage import uniform_filter1d as uf
n=sys.argv[1]; p=PIECES[n](); m=p.m
kw=lambda x: sosfilt(butter(1,200/(SR/2),'high',output='sos'),x)
print('==',n)
bg=None; T=None
for k,z in m.st.items():
    a=kw(z); w=int(.4*SR); e=np.sqrt(np.maximum(uf(a**2,w),0)[::w//2]); on=e>e.max()*.12; print(f"  {k:8s} playing {on.mean()*100:3.0f}%  level {20*np.log10(np.sqrt((e[on]**2).mean())):.1f} dB  max {20*np.log10(e.max()):.1f}")
y,sr=sf.read(f'out/{n}.wav'); mo=y.mean(1)
# seam: compare the jump and local energy across the loop point with the rest of the piece
two=np.concatenate([y[-SR:],y[:SR]]); d=np.abs(np.diff(two,axis=0)).max(1); allj=np.abs(np.diff(y,axis=0)).max(1)
print('  seam jump %.5f, largest jump nearby %.5f, 99.99 pct in piece %.5f'%(d[SR-1],d[SR-300:SR+300].max(),np.percentile(allj,99.99)))
# clicks: second difference spikes against the local level
dd=np.abs(np.diff(mo,3)); w=1024; loc=np.sqrt(np.maximum(uf(dd**2,w),0))+1e-6; r=dd/loc; i=np.argsort(r)[-3:][::-1]; print('  spikiest moments',[(round(j/SR,2),round(float(r[j]),1)) for j in i])
f,P=welch(mo,SR,nperseg=8192); tot=P.sum(); 
jj=np.sort(np.abs(np.diff(mo)))[-20:].mean(); print('  sharpest edge %.3f, peak to loudness %.1f dB'%(jj,20*np.log10(np.abs(y).max()/np.sqrt((y**2).mean())))); print('  energy <150Hz %.0f%%  150-500 %.0f%%  .5-2k %.0f%%  2-6k %.1f%%  >6k %.2f%%'%tuple(100*P[(f>=a)&(f<b)].sum()/tot for a,b in[(0,150),(150,500),(500,2000),(2000,6000),(6000,22050)]))
c=np.corrcoef(y[:,0],y[:,1])[0,1]; print('  stereo match %.2f'%c,' DC %.5f'%abs(y.mean()))
w=int(3*SR); e=[20*np.log10(np.sqrt((kw(mo)[i:i+w]**2).mean())) for i in range(0,len(mo)-w,w)]; print('  loudness every 3 s:',' '.join('%.0f'%x for x in e))
# clashes: a sustained tune note a semitone from a chord note sounding with it
T=TUNE[n]
for a in m.ev:
    if a[0] in T and a[3]>.45:
        c=[(b[0],b[1]) for b in m.ev if b[0]!=a[0] and b[0]!='glock' and b[2]<a[2]+a[3]*.6 and b[2]+min(b[3],1.2)>a[2]+.15 and abs(a[1]-b[1])%12 in(1,11) and abs(a[1]-b[1])<14]
        if c: print('   clash %.1fs bar %d'%(a[2],a[2]//p.bs+1),a[0],a[1],c[:4])

h=sosfilt(butter(4,4000/(SR/2),'high',output='sos'),mo); w=int(.1*SR); q=np.sqrt(np.maximum(uf(h**2,w),0))[::w]; print('  hiss: quietest above 4 kHz %.0f dB, typical %.0f, loudest %.0f'%tuple(20*np.log10(np.percentile(q,[2,50,99.5]))))

er=[]
for a in m.ev:
    if a[0] in T and a[3]>.55:
        i=int((a[2]+.18)*SR); g=m.st[a[0]][i:i+int(.3*SR)]; fr=440*2**((a[1]-69)/12); q=f0(g,SR,fr*.75,fr*1.4)
        if q: er.append((round(1200*np.log2(q/fr)),round(a[2],1),a[1]))
er.sort(key=lambda x:-abs(x[0])); print('  tune notes checked %d, median error %.0f cents, worst'%(len(er),np.median([abs(x[0]) for x in er])),er[:4])
st=[I for I in m.st]; print('  a recording used twice within 2 notes of the same instrument:',sum(1 for k in st for L in [[x for x in m.ev if x[0]==k]] for i in range(1,len(L)) if L[i][4]==L[i-1][4] and L[i][1]==L[i-1][1]),'of',len(m.ev))
