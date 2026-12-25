# Can every warning of a creature be heard through the fight's music?   python3 music-src/mask.py v2/music/fight.mp3 .2
# Each creature's voice as loud as the game plays it, against the music at its level (the second number: v in MUS of v2/index.html): in the third of an octave where the voice is
# strongest for the ear, how far does it stand over the music's usual level and over its loudest moments? From 6 dB on a sound stands out by itself; a blow's warning wants 10.
import sys,os,subprocess,numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))+'/sfx');sys.argv,A=[sys.argv[0]],sys.argv[1:]
import ear
SR=ear.SR;f,v=A[0],float(A[1]);y=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ar',str(SR),'-ac','1','pipe:1'],capture_output=True).stdout,'f4').astype(float)*v
E=[400*2**(i/3) for i in range(11)];M=ear.frames(y);mu=[np.percentile(ear.level(M,a,a*2**(1/3)),[50,95]) for a in E]
B=ear.bank(open(ear.ROOT+'v2/sfx.js').read());P=ear.played();bad=0
print('music, by thirds of an octave from 400 Hz (usual / loud):',' '.join('%.0f/%.0f'%tuple(ear.db(np.array(m))) for m in mu))
for k in 'bruA bruC ratA kinA kinC stomp glance'.split():
    if k not in B:continue
    g=P.get(k);g=g[0] if isinstance(g,(tuple,list)) else g
    for i,c in enumerate(B[k]):
        X=ear.frames(c*g);l=[ear.level(X,a,a*2**(1/3)).max() for a in E];j=int(np.argmax(l));u,o=ear.db(l[j])-ear.db(mu[j][0]),ear.db(l[j])-ear.db(mu[j][1]);ok=u>=10 and o>=3;bad+=not ok
        print('ok ' if ok else 'LOW','%-7s%d  at %4.0f Hz: %+.0f dB over the usual, %+.0f over the loud moments'%(k,i,E[j]*1.12,u,o))
print('ALL GOOD' if not bad else '%d too weak'%bad)
