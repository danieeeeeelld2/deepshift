# Makes a loop ready for the game: python3 music-src/town/loop.py <song.wav, exactly one round of the loop> <out.mp3>
# The file holds .6 s of the loop's end, the whole loop, then .6 s of its beginning, so any stretch of exactly the loop's length inside it closes without a seam.
import sys,subprocess,tempfile,os,numpy as np,soundfile as sf
y,sr=sf.read(sys.argv[1],always_2d=True); k=int(.6*sr); f=tempfile.mktemp('.wav'); sf.write(f,np.vstack([y[-k:],y,y[:k]]),sr,subtype='PCM_16')
subprocess.run(['ffmpeg','-y','-v','error','-i',f,'-c:a','libmp3lame','-q:a',sys.argv[3] if len(sys.argv)>3 else '4','-joint_stereo','1',sys.argv[2]],check=True)
subprocess.run(['ffmpeg','-y','-v','error','-i',sys.argv[2],f],check=True); d,_=sf.read(f); os.remove(f); a=int(.3*sr); L=len(y)
print(f"{sys.argv[2]}: a:.3, len:{L/sr:g}   ({os.path.getsize(sys.argv[2])/1e6:.2f} MB, jump at the seam {np.abs(d[a+L]-d[a+L-1]).max():.4f}, same music at both ends {np.corrcoef(d[a:a+4000,0],d[a+L:a+L+4000,0])[0,1]:.4f})")
