# The music of Deepshift

## The music in the game (v2), and how to swap it
v2 plays two files, both loops: `v2/music/town.mp3` in the valley and its houses, `v2/music/mine.mp3` in the mine. To put another piece in:

1. In FL Studio, export **exactly one round of the loop as WAV**, with the tail set to **Wrap remainder**, so that what still rings at the end is laid over the start.
2. Run `python3 music-src/town/loop.py song.wav v2/music/town.mp3` (needs ffmpeg, numpy, soundfile). It writes the file and prints two numbers.
3. In `v2/index.html`, find `const MUS=` and put the numbers in the `town` row: `a` is where the loop begins in the file, `len` how long the loop is, in seconds. `v` is how loud it plays (.26 suits a file of -20 LUFS). Raise `?v=1` by one, so that phones fetch the new file.
4. The same for the mine. If both loops are equally long, they run in step and the lift fades from one to the other in the middle of a phrase; if not, each simply plays on by itself. The harp strings of the mine's Power taps are C D E G A, so C major, G major, F major and A minor fit them.

Without Python: export an MP3 of the loop followed by its first two bars once more, and set `a` to the length of one bar and `len` to the length of the loop.

The combat page (`active/`) plays the same files; rebuild it with `python3 active/build.py`.

## How the piece in the game was made
"Morning in the Valley" (`morning.py`), G major, 48 bars, 118.7 s. The harp gives the rolling step, the flute has the tune, a French horn answers from far away; under them short violas and cellos, a plucked bass and a hand drum, all soft. `python3 morning.py town` and `python3 morning.py mine` play its two versions into `out/`, `measure.py` checks what can be measured of them, `loop.py` makes the files for the game.

## How the six pitches were made

- `compose.py`: the pieces, written note by note. Round 1: `valley`, `lamps`, `market`. Round 2: `setout`, `road`, `hills`. Daniel liked the sound of `lamps` best but wanted it more adventurous, so round 2 keeps its soft piano and clarinet and adds a French horn, short strings, a hand drum and a brisker step.
- `eng.py`: a small sampler. It plays real recorded notes with small timing and loudness changes, avoids using the same recording twice in a row, skips recordings with finger or key clicks, adds a room and wraps the ringing end over the start, so the loop has no seam.
- `insts.py`: which recordings each instrument uses. `check.py`: measures balance, clicks, the seam, tuning and clashes. `enc.py`: writes the `.m4a` files in `music/`.

### Sources and licence
Every sound is from **VSCO 2 Community Edition** by Versilian Studios, https://github.com/sgossner/VSCO-2-CE, licence **CC0 1.0** (public domain, commercial use allowed). The music itself was written for Deepshift.

| Piece | Instruments |
|---|---|
| The Green Valley | harp, flute, viola section, cello section, plucked double bass, glockenspiel |
| Lamplight Lane | upright piano, clarinet, viola section, cello section, plucked double bass |
| Setting Out (the tune of Lamplight Lane), The Open Road, Over the Hills | upright piano, clarinet, French horn, violins, violas and cellos (held, short and plucked), plucked double bass, a large hand drum, tambourine |
| Morning in the Valley (in the game) | harp, flute, French horn, violins, violas and cellos (held and short), plucked double bass, a large hand drum |
| Market Day | bassoon, plucked violas and cellos, marimba, violin section, cello section, harp, glockenspiel |

### Building
1. Put a partial clone of the library in `vsco/`, and check out the files listed in `samples.txt` (about 390 MB).
2. Copy `music-src/samples` to `mine/` and make an empty `out/` folder.
3. Run `python3 compose.py valley` (needs numpy, scipy, soundfile and ffmpeg), the same for the other names, then `python3 enc.py <folder> [names]`.

Each `.m4a` holds 0.6 s of the loop's end, the loop, then 0.6 s of its start. Loop any window of exactly the loop's length inside it: valley 86.4 s, lamps 109.8 s, market 95.2 s, setout 96.8 s, road 92.0 s, hills 77.44 s.
