# Puts the opening together: start/src/*.js, in the order of their numbers, become start/opening.js.
# Run it from the repo root after every change in start/src: python3 start/build.py
# start/index.html fetches it together with the newest v2/index.html and lays it into that page, in the place where the game would begin (see there). So a change in v2 needs no build here.
import glob
own='\n'.join(open(f,encoding='utf-8').read().strip() for f in sorted(glob.glob('start/src/*.js')))
out='// The opening of Deepshift, built by start/build.py out of start/src: do not edit by hand\n(()=>{\n'+own+'\n})();\n'
assert '</script' not in out.lower()
open('start/opening.js','w',encoding='utf-8').write(out)
print('start/opening.js',len(out.encode()),'bytes')
