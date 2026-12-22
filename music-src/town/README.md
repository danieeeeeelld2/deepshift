# Town music: how the pitches were made

- `compose.py`: the pieces, written note by note. Round 1: `valley`, `lamps`, `market`. Round 2: `setout`, `road`, `hills`. Daniel liked the sound of `lamps` best but wanted it more adventurous, so round 2 keeps its soft piano and clarinet and adds a French horn, short strings, a hand drum and a brisker step.
- `eng.py`: a small sampler. It plays real recorded notes with small timing and loudness changes, avoids using the same recording twice in a row, skips recordings with finger or key clicks, adds a room and wraps the ringing end over the start, so the loop has no seam.
- `insts.py`: which recordings each instrument uses. `check.py`: measures balance, clicks, the seam, tuning and clashes. `enc.py`: writes the `.m4a` files in `music/`.

## Sources and licence
Every sound is from **VSCO 2 Community Edition** by Versilian Studios, https://github.com/sgossner/VSCO-2-CE, licence **CC0 1.0** (public domain, commercial use allowed). The music itself was written for Deepshift.

| Piece | Instruments |
|---|---|
| The Green Valley | harp, flute, viola section, cello section, plucked double bass, glockenspiel |
| Lamplight Lane | upright piano, clarinet, viola section, cello section, plucked double bass |
| Setting Out (the tune of Lamplight Lane), The Open Road, Over the Hills | upright piano, clarinet, French horn, violins, violas and cellos (held, short and plucked), plucked double bass, a large hand drum, tambourine |
| Market Day | bassoon, plucked violas and cellos, marimba, violin section, cello section, harp, glockenspiel |

## Building
1. Put a partial clone of the library in `vsco/`, and check out the files listed in `samples.txt` (about 390 MB).
2. Copy `music-src/samples` to `mine/` and make an empty `out/` folder.
3. Run `python3 compose.py valley` (needs numpy, scipy, soundfile and ffmpeg), the same for the other names, then `python3 enc.py <folder> [names]`.

Each `.m4a` holds 0.6 s of the loop's end, the loop, then 0.6 s of its start. Loop any window of exactly the loop's length inside it: valley 86.4 s, lamps 109.8 s, market 95.2 s, setout 96.8 s, road 92.0 s, hills 77.44 s.
