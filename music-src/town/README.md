# The music of Deepshift

## The music in the game (v2), and how to swap it
v2 and the combat page play three files, all of them loops, each a piece of its own:

| File in `v2/music/` | Where it is heard | Piece | Length |
|---|---|---|---|
| `town.mp3` | the valley and its houses | "Morning in the Valley" | 118.7 s |
| `mine.mp3` | the mine | "What the Lantern Finds" | 135 s |
| `fight.mp3` | every fight, from the moment it begins | "Boots in the Dark" | 80.7 s |
| `evening.mp3` and `evening2.mp3` | The Long Evening, section two (`v2/evening.js`, `evMus`): two layers of one piece, played together from the first bar on; the second one is faded in while a shadow stands on its feet, so both files must have exactly the same length | "The Long Evening" | 107.3 s |

One piece goes before the next one comes, so two of them never sound together. To put another piece in:

1. In FL Studio, export **exactly one round of the loop as WAV**, with the tail set to **Wrap remainder**, so that what still rings at the end is laid over the start.
2. Run `python3 music-src/town/loop.py song.wav v2/music/town.mp3` (needs ffmpeg, numpy, soundfile). It writes the file and prints two numbers.
3. In `v2/index.html`, find `const MUS=` and put the numbers in the piece's row: `a` is where the loop begins in the file, `len` how long the loop is, in seconds. `v` is how loud it plays (.26 suits a quiet place and a file of -20 LUFS, .21 a fight). Raise the number after `?v=` by one, so that phones fetch the new file.
4. Only for the fights: `at` lists the places where the music may begin, in seconds from the start of the loop. Each fight takes the next one. Choose beginnings of a part, a hundredth of a second before the first stroke; `at:[0]` always begins at the beginning.
5. Only for the mine: the game plucks single harp strings over it (C D E G A), so C major, G major, F major, A minor and D dorian fit.
6. Only for the fights: `python3 music-src/mask.py v2/music/fight.mp3 .21` tells whether every warning of a creature is still heard clearly over the music. It has to end with ALL GOOD.

Without Python: export an MP3 of the loop followed by its first two bars once more, and set `a` to the length of one bar and `len` to the length of the loop.

The combat page (`active/`) plays the same files; rebuild it with `python3 active/build.py`.

## How the pieces in the game were made
"Morning in the Valley" (`morning.py`), G major, 48 bars, 118.7 s. The harp gives the rolling step, the flute has the tune, a French horn answers from far away; under them short violas and cellos, a plucked bass and a hand drum, all soft. `python3 morning.py town` and `python3 morning.py mine` play its two versions into `out/`, `measure.py` checks what can be measured of them, `loop.py` makes the files for the game.
(Its version for the mine, a harp and a little flute, was heard there until 25 December 2026, when the mine got a piece of its own.)

"What the Lantern Finds" (`lantern.py`), D dorian on the white keys, a slow lilting 6/8, 58 bars. A low clarinet tells it, a bassoon answers, cellos sing in the great hall, plucked cellos go on tiptoe, a softly struck old piano glints in the rock. It goes deeper, finds a hall, listens, finds gold (C major), and walks on with a question.

"Boots in the Dark" (`boots.py`), A minor, 7/8 counted short-short-long, 56 bars: a village dance that has turned dangerous. Everybody's boot comes down on the first beat (low horn, cellos, three big drums), a bold tune for horn, bassoon and clarinet, a dark middle part, and the lift into C major.

"The Long Evening" (`dusk.py`), E minor, a slow shuffle of four beats of three, 32 bars. Somebody whistles three notes up (G A B) and waits for the fourth, the one that goes home (E): nobody ever gives it to them here, for it belongs to the end of the place. A solo violin makes its tune of the three notes, a clarinet answers, cellos open the wide part, a muted horn stands far off. `python3 dusk.py evening` is the evening itself, `python3 dusk.py rising` what lies under it while a shadow stands up (short low strings, a hand drum, held strings, a horn). Two composers read the score as strangers and their cures went in.

Two composers wrote a piece each for the mine and for the fight, a judge chose one of each by its notes, its picture and its measurements, and the winner was finished with the judge's cures. `python3 lantern.py` and `python3 boots.py` play them into `out/`.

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
| What the Lantern Finds (in the game) | clarinet, bassoon, French horn (open and muted), cello section (held and plucked), viola section (held and plucked), plucked double bass, harp, upright piano, marimba |
| Boots in the Dark (in the game) | French horn (open and muted), bassoon, clarinet, violas and cellos (short and plucked), plucked double bass, large hand drum, tumba, conga, tenor drum, shaker |
| The Long Evening (in the game) | solo violin, clarinet, flute, French horn (muted), cello section (held, short and plucked), viola section (held, short and plucked), plucked double bass, harp, large hand drum |
| Market Day | bassoon, plucked violas and cellos, marimba, violin section, cello section, harp, glockenspiel |

### Building
1. Put a partial clone of the library in `vsco/`, and check out the files listed in `samples.txt` (about 520 MB).
2. Copy `music-src/samples` to `mine/` and make an empty `out/` folder.
3. Run `python3 compose.py valley` (needs numpy, scipy, soundfile and ffmpeg), the same for the other names, then `python3 enc.py <folder> [names]`.

Each `.m4a` holds 0.6 s of the loop's end, the loop, then 0.6 s of its start. Loop any window of exactly the loop's length inside it: valley 86.4 s, lamps 109.8 s, market 95.2 s, setout 96.8 s, road 92.0 s, hills 77.44 s.
