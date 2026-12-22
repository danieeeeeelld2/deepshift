# loop file = last .6 s + the loop + first .6 s, so any window of the loop's length inside it is seamless
import soundfile as sf,numpy as np,subprocess,sys,json
o={}
for n in (sys.argv[2:] or ('valley','lamps','market','setout','road','hills')):
    y,sr=sf.read(f'out/{n}.wav'); k=int(.6*sr); sf.write(f'out/{n}_p.wav',np.vstack([y[-k:],y,y[:k]]),sr,subtype='PCM_16'); subprocess.run(['ffmpeg','-y','-v','error','-i',f'out/{n}_p.wav','-c:a','aac','-b:a','144k','-movflags','+faststart',f'{sys.argv[1]}/{n}.m4a'],check=True); o[n]=len(y)/sr
    d,_=sf.read(f'out/{n}_p.wav'); subprocess.run(['ffmpeg','-y','-v','error','-i',f'{sys.argv[1]}/{n}.m4a',f'out/{n}_d.wav'],check=True); d,_=sf.read(f'out/{n}_d.wav'); a=int(.3*sr); L=len(y); print(n,L,o[n],'peak %.2f'%np.abs(d).max(),'seam jump %.4f'%np.abs(d[a+L]-d[a+L-1]).max(),'same music at both loop points: %.4f'%np.corrcoef(d[a:a+4000,0],d[a+L:a+L+4000,0])[0,1])
print(json.dumps(o))
