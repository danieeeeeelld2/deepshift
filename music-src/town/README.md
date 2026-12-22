# Town music: how the three pitches were made

- `compose.py`: the three pieces (`valley`, `lamps`, `market`), written note by note.
- `eng.py`: a small sampler. It plays real recorded notes with small timing and loudness changes, avoids using the same recording twice in a row, skips recordings with finger or key clicks, adds a room and wraps the ringing end over the start, so the loop has no seam.
- `insts.py`: which recordings each instrument uses. `check.py`: measures balance, clicks, the seam, tuning and clashes. `enc.py`: writes the `.m4a` files in `music/`.

## Sources and licence
Every sound is from **VSCO 2 Community Edition** by Versilian Studios, https://github.com/sgossner/VSCO-2-CE, licence **CC0 1.0** (public domain, commercial use allowed). The music itself was written for Deepshift.

| Piece | Instruments |
|---|---|
| The Green Valley | harp, flute, viola section, cello section, plucked double bass, glockenspiel |
| Lamplight Lane | upright piano, clarinet, viola section, cello section, plucked double bass |
| Market Day | bassoon, plucked violas and cellos, marimba, violin section, cello section, harp, glockenspiel |

## Building
1. Put a partial clone of the library in `vsco/`, and check out the files listed in `samples.txt` (about 390 MB).
2. Copy `music-src/samples` to `mine/` and make an empty `out/` folder.
3. Run `python3 compose.py valley` (needs numpy, scipy, soundfile and ffmpeg), the same for `lamps` and `market`, then `python3 enc.py <folder>`.

Each `.m4a` holds 0.6 s of the loop's end, the loop, then 0.6 s of its start. Loop any window of exactly the loop's length inside it: 86.4 s, 109.8 s and 95.2 s.
