# what can be measured of a piece: balance, the tune over the rest, clashes, clicks, the seam, brightness, loudness over time. python3 measure.py <name> [tune instruments]
import sys,pickle; from eng import *; from scipy.signal import welch
n=sys.argv[1]; T=(sys.argv[2] if len(sys.argv)>2 else 'flute,fluteX,horn').split(','); d=pickle.load(open(f'out/{n}.pkl','rb')); y,sr=sf.read(f'out/{n}.wav'); mo=y.mean(1); st=d['st']; ev=d['ev']; bt=d['bt']; L=len(y); B=min(48,len(bt)-1)   # the bars that are looked at
bar=lambda t:int(np.searchsorted(bt,t,side='right'))
kw=lambda x:sosfilt(butter(1,200/(SR/2),'high',output='sos'),x)
print('==',n,'%.1f s, %d notes, %.1f a second'%(L/SR,len(ev),len(ev)/(L/SR)))
E={}
for k,z in st.items():
    a=kw(z.astype('float64')); w=int(.4*SR); e=np.sqrt(np.maximum(uf(a**2,w),0)[::w//2]); E[k]=e; on=e>e.max()*.12; print(f"  {k:7s} playing {on.mean()*100:3.0f}%  level {20*np.log10(np.sqrt((e[on]**2).mean())):.1f}  max {20*np.log10(e.max()):.1f}")
# the tune against everything else, section by section, in the ear's most sensitive band
bp=butter(2,[400/(SR/2),3500/(SR/2)],'band',output='sos'); tot=sum(z for z in st.values()); q={k:sosfilt(bp,z.astype('float64')) for k,z in st.items()}; al=sum(q.values())
for k in T:
    if k not in q: continue
    o=[]
    for b0 in range(0,B,4):
        i,j=int(bt[b0]*SR),int(bt[min(B,b0+4)]*SR); a=q[k][i:j]; r=(al-q[k])[i:j]; w=int(.1*SR); ea=np.sqrt(np.maximum(uf(a**2,w),0)); on=ea>ea.max()*.25
        o.append('%+4.0f'%(20*np.log10(np.sqrt((a[on]**2).mean())/np.sqrt((r[on]**2).mean()+1e-20))) if ea.max()>np.sqrt((q[k]**2).max())*.04 else '   .')
    print(f'  {k:7s} over the rest, every 4 bars:',' '.join(o))
two=np.concatenate([y[-SR:],y[:SR]]); dj=np.abs(np.diff(two,axis=0)).max(1); print('  seam jump %.5f, largest nearby %.5f'%(dj[SR-1],dj[SR-300:SR+300].max()))
dd=np.abs(np.diff(mo,3)); loc=np.sqrt(np.maximum(uf(dd**2,1024),0))+1e-6; r=dd/loc; i=np.argsort(r)[-300:][::-1]; pk=[]
for j in i:
    if all(abs(j-x)>4000 for x in pk): pk.append(j)
print('  spikiest moments',[(round(j/SR,2),round(float(r[j]),1)) for j in pk[:5]])
f,P=welch(mo,SR,nperseg=8192); tt=P.sum(); print('  energy <150 %.0f%% 150-500 %.0f%% .5-2k %.0f%% 2-6k %.1f%% >6k %.2f%%'%tuple(100*P[(f>=a)&(f<b)].sum()/tt for a,b in[(0,150),(150,500),(500,2000),(2000,6000),(6000,22050)]),' peak to loudness %.1f dB'%(20*np.log10(np.abs(y).max()/np.sqrt((y**2).mean()))),'stereo match %.2f'%np.corrcoef(y[:,0],y[:,1])[0,1])
print('  loudness by 2 bars:',' '.join('%.0f'%(20*np.log10(np.sqrt((kw(mo[int(bt[b]*SR):int(bt[b+2]*SR)])**2).mean()))) for b in range(0,B,2)))
# clashes: notes a semitone (or its octaves) apart that sound together for a while
ring=dict(harp=1.3,cb=.5,vlasp=.15,vcsp=.2); out=[]
for a in ev:
    if a[0] not in T+['sing'] or a[3]<.45: continue
    for b in ev:
        if b is a or b[0] in('cb',): continue
        lb=min(b[3],ring.get(b[0],9)); s=max(a[2]+.12,b[2]); e=min(a[2]+a[3],b[2]+lb)
        if e-s>.3 and abs(a[1]-b[1])%12 in(1,11) and abs(a[1]-b[1])<26: out.append((round(e-s,1),a[0],a[1],b[0],b[1],'bar %d'%(bar(a[2])-1)))
out.sort(key=lambda x:-x[0]); print('  semitone clashes',len(out),out[:14])
