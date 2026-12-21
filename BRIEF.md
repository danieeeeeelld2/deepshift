# Contest: how every town building meets the ground

## The game
Deepshift is a 2D side-view mining tycoon game. It is one self-contained HTML/Canvas2D file. Your copy is `/home/claude/ground/<YOUR LETTER>/index.html`. Edit only your own copy.

Art direction is the hand-drawn look of the original Swords & Souls (`/home/claude/ground/reference.jpg`):
- muted earthy colours
- uniform dark outlines
- soft, rounded, organic shapes

Daniel, the owner, hates bolted-on, unnatural add-ons. Every element must be designed as one natural whole. He wants everything to look "well rounded".

## The problem
Daniel asked for a thorough review of how each building sits on the ground. Each building should look like it truly stands there, with no copy-pasted look and nothing glitchy.

Look at `/home/claude/ground/bases_before.png` and the single crops `bases_before_<key>.png`. The rows are, in order: vault, forge, lift (mine), train (training hall), museum, altar (sacrifice machine), mole.

Things he already pointed out, or that we noticed:
- The same white stone slab foundation strip appears under several buildings (vault, mine, museum, altar). It looks copy-pasted, and on the mole den it looked glitchy. That foundation was just removed from the mole den.
- Some bases just end in a straight line on the path, with no contact shadow, no dirt or grass meeting them, and no wear.
- The grass near buildings should feel natural, not spiky or random.

## Your job
1. **Audit every building one by one**: vault, forge, lift/mine, training hall, museum, altar and mole den. Also check the props standing next to them, such as barrels, crates, the anvil, the cart, the lamp posts and the dummies. For each, write down what looks wrong in how it meets the ground.
2. **Make your version.** Give each building a base that fits that particular building and its materials. A stone building might get a sunken plinth with a worn step. A timber barn might stand on a few flat stones with dirt piled against it. A machine might sit on an iron skid or a stone pad. The mole den is an earth mound. Add soft contact shadows, and let the dirt path or grass meet each base naturally. Each building's base must be different and believable, not one shared slab.
3. **Keep the style and keep everything else the same:**
   - Use the existing helpers: `cel`, `ink`, `stk`, `fl`, `plank`, `stones`, `RPB`, `SP`, `EL` and `PAL`.
   - Keep the uniform outline width (`OLW`).
   - Do not redraw the buildings themselves above their base.
   - Do not move buildings or change gameplay.
4. **Check at phone size** (390x844, dpr 3) and look at your result closely. Make sure nothing overlaps oddly, nothing floats, and nothing is clipped by a sprite's bounding box. Building sprites are cached with the bounding box `[-b.w/2-1.35, -max(h,3)-1.1, b.w/2+1.35, .35]`, so any base that goes deeper than y=.35 needs that box changed.

## Where things are in the code
Line numbers are approximate.

| What | Where |
|---|---|
| `bldSprite(b)` | ~1877. Draws the shadow, applies the lean transform, then calls the painter. |
| `bForge` | ~1891 |
| `bLift` (mine) | ~1932 |
| `bTrain` | ~1974 |
| `bSoon` | ~2009. Covers the vault, museum, altar and mole. It draws the shared slab `fd` at the start, except for the mole. |
| `stones()` | ~1435 |
| `PAL` | ~1424 |
| Town render (`renderTown`) | ~2103. It draws strip layers (`TL.ground` is the path and ground strip), then trees, buildings (`blit(bldSprite(b))`), `bldAnim`, lamps, `townLife`, the player, grass tufts and the foreground. |
| Town layout (`TOWN`) | ~2411 |

- `GY` is the ground line in screen px. Building-local y is in units of U, and y=0 is the ground line (negative is up).

## Tools
- `python3 /home/claude/ground/bases.py <your index.html> <out.png>` makes the same 7-row contact sheet with the player hidden and the camera centred on each building. Use it for before/after. Write the output into your own folder.
- Syntax check: `python3 -c "import re;s=open('index.html').read();open('/tmp/X.js','w').write(re.findall(r'<script>(.*?)</script>',s,re.S)[-1])" && node --check /tmp/X.js`
- Use your own temp file names; two other contestants run at the same time.

## Deliverables (in /home/claude/ground/<LETTER>/)
- `index.html`: loads with no console errors.
- `bases_after.png`, plus the per-building crops made by `bases.py`.
- `REPORT.md`, short, containing:
  - your audit list, building by building
  - what you changed for each building and why
  - a unified diff against `/home/claude/ground/base_index.html` (the starting file)
