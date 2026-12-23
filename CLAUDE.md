# Deepshift: guide for Claude Code

## What this is
Deepshift is a 2D side-view mining tycoon game made by Daniel. The whole game is one self-contained HTML/Canvas2D file, `index.html` (~625 KB), with no build step: open it in a browser to play.

He plays it mostly on a phone in portrait, so the main target is 390x844 at dpr 3. To let him play on his phone, host the file, for example on GitHub Pages, and redeploy after each change.

Daniel writes or speaks in Hebrew, sometimes in English. Reply in the language of his latest message. Voice messages arrive as speech-to-text and can be garbled, so ask when a sentence doesn't make sense. All text inside the game is English.

## Working rules (Daniel's preferences, learned the hard way)
- **Ask when unclear.** When a request is unclear, ask before building. If he says "spy me", ask every question that would make the result better before you start.
- **No bolted-on extras.** Never add elements just to fill a gap. Design every visual as one natural, "well rounded" whole, with no copy-pasted look, no glitchy edges and no random extra lines.
- **Art style:** the muted, hand-drawn look of the original Swords & Souls (`art/swords-and-souls-reference.jpg`). That means:
  - soft earthy colours;
  - uniform dark outlines of the same width everywhere, based on `OLW`, and in `v2/` and `active/` all in the one colour `OUT`: no faded or tinted outlines (Daniel, 2026-12-22). The far distance in town has no outline at all;
  - side-profile characters;
  - one shared body for every character: a short, wide dwarf with a big head and beard.
  - an arm is one drawn shape from shoulder to hand, never two jointed pieces, and a blow is a real animation: wind-up, a swing along an arc, contact, follow-through (Daniel, 2026-12-22). Check it as a strip of frames. The mole's key poses are `BCLIP`, its arm `limbShape` (in `bruteArt`, `arm()` works the pose out first and its `dr()` draws it, behind the head or, when the paw or an elbow is higher than the jaw, in front of it); the miner's are `BLOWS` (drawn by `blowPose`), the smith's `SMKEY`. The miner's hands go back behind his head and come forward close over the cap and lamp, never across them. An empty hand hangs beside the beard and is drawn before it, so the sleeve comes out from under the beard.
  - every dwarf stands in boots (`dwBoot`): `LEG` is how high the coat hangs above the ground, so a pose that belongs to the body moves with it.
- **Round things must be truly round.** For the sun, markers and knobs, use `CIR()` or `Path2D.ellipse`. `EL()` is deliberately wobbly.
- **Grass:**
  - Never invent new grass, and never redraw the path-edge grass in `drawTownGround`. He hated it when new spiky blades appeared everywhere.
  - Grass tufts that grow next to a building or prop must be drawn in FRONT of its base. Fix that by changing the drawing order only.
- **Hanging things must look attached.** Chains are real iron chains that reach a hook, bolt or bracket. When a hung sign swings, the chains' top ends stay fixed; see the hammer sign in `bldAnim`. Nailed signs, such as MINE, never swing.
- **Animations must really connect.** For example, the smith's hammer must truly hit the anvil. Verify contact in screenshots, don't assume it.
- **Check before you claim.** Verify every visual fix at phone size, zoomed in, and measure it where you can. Never say something works without looking.
- **Reverting:** when he dislikes a change, revert exactly that change and keep the unrelated fixes made with it.
- **Main character:** the old prospector, with a leather cap, a brass head lamp and a natural warm-brown eye. In `v2/` and `active/` his eye, and everyone else's, is the rat's old near-black (`EYEC`), Daniel's pick of 2026-12-22.
- **Fonts and text:**
  - Crimson Text Bold, except the VAULT and TRAINING HALL signs, which use Cardo Bold.
  - In `v2/` the text font is Mouse Memoirs (hand-lettered, chosen by Daniel; see `v2/CREDITS.md`). The VAULT and TRAINING signs keep Cardo Bold there too. The root game keeps Crimson Text.
  - In `v2/` a speech bubble always comes from the character who speaks, never from a building.
  - In `v2/` the MUSEUM sign has its own fancier face (Cinzel Decorative).
  - Every sign, plate, button and HUD plaque needs clear, equal space between its text and the outline above and below. Measure it in a zoomed screenshot.
  - Text is dark, carved or painted, never white on black.
- **Keepers are big in their rooms** (Daniel, 2026-12-22): in `v2/` the character who runs a building stands in front, about a quarter of a phone's height. The layouts are `forgeLay`, `apothLay`, `vaultLay`, `hallLayout` and `liftLay`; check short screens too (390x664, 750x342).
- **Minimal text:** no menu-heavy popups. Tapping a building drops you into an interactive scene.
- **Core feeling:** constant tension and bragging-rights moments, with huge comparable numbers and rare finds ("one more run, beat my record").

## Code map
Line numbers are approximate.

| Area | Where |
|---|---|
| Design numbers `E` (tuned economy), `RUPS`, `FORGE`, `STATS`, ore types `VT` (Copper, Silver, Gold, Crystal) | ~400–470 |
| Income: `ds()`, `rateFor`/`allRate` (rigs). `handYield` is hand mining tied to rig income (0.5x–3x via `handF`). | ~431–470 |
| Drawing helpers: `cel`, `ink`, `inkSil`, `stk`, `fl`, `plank`, `tf`, `SP`, `SO`, `RPB`, `RP`, `EL`, `CIR` (~1748). `K` is px per unit and `OLW` is the outline width. | ~530–1750 |
| Smith at the forge: `smAnvil`, `smMetal`, `smSparks`, pose `smh` (tongs and a hot bar) | ~766 |
| Characters: `drawChar`, NPC looks in `NPCS` | ~1233 |
| Buildings: `bldSprite` (cached, `LEAN` skew), painters `bForge`, `bLift`, `bTrain`, `bSoon`, … (in `v2/` also `bMuseum`, `bVault`) | ~1877 |
| Live building layer `bldAnim`: swinging signs (`SIGNT`, `sgSw`), the mole's burrow and peek, forge fire | ~2069 |
| Town render: `renderTown` with cached strips `TL`, ground `drawTownGround` | ~2123 |
| Mine render `renderMine`, the lift sprite `liftSprite` (in `v2/` with the Up sign in it, and the way down is `gateSprite`), `drawLiftCue` (root game) | ~2376, ~2621 |
| Town layout `TOWN.B` | ~2453 |
| Town life: `TI` state, `tapLife` (chickens, apples `APL`, birds `BIRDS`, cat, butterflies, signs), `lifeSfx`; animal voices are base64 WAVs in `VOX` | ~2502–2600 |
| Floors: `startRun`, `enterFloor`, `nextFloor`, `goUp` (opens the lift room with a rising-cage animation) | ~2589–2600 |
| Rooms: `enterRoom`/`leaveRoom`, `drawForgeRoom`, `drawTrainRoom`, `drawLiftRoom` | ~2700–2950 |
| Mini-games `MINI`: `str` Pickaxe Strike (every tap in the yellow or green zone counts), `agi` Cart Run, `app` Ore Sort (tap or swipe), `end` Beam Brace | ~3319 |
| Save: key `deepshift-v3` in localStorage, `save()` | ~3431 |
| Test hook `window.__t`, only with `?test` | ~3467 |

**Notes**
- **Rendering:** dpr goes up to 3 and drops to 2 if frames are slow.
- **Test-only globals:** `window.__lockDpr=1` disables the dpr drop, `window.__camX=<x>` forces the camera, and `window.__hideP=1` hides the player.
- **Cached art:** building art is cached as sprites, so a change to a building painter shows after a reload.
- **Skill and spell pictures in `v2/` and `active/`:** `ICO(k)` draws one into a unit circle (`slam`, `fire`, `roll`, `guard`, …); `ICO.mini(k)` is the version for very small places. Size on a round button: `icoPx(width)`. `ICO.relic(k)` draws a relic's object, hanging from its own loop; to put one on screen use `relicCharm(k,label)`, which adds the label's light, curse or broken parts. The potions (`tonic`, `bers`, `skin`, `quick`), `coin`, `gem`, `mana`, the Museum's achievement pictures (`shaft`, `rat`, `belt`, …), `ICO('medal',1-3,<training game>)` and the enemy's signs (`iatk`, `iheavy`, `ibrace`, `icall`) are `ICO(k)` too; in a room that is drawn every frame use `pic(id,x,y,size,fn)`, which paints a picture once and keeps it.
- **The Museum's hall in `v2/`** is laid out by `hallLay()` (bays between columns, everything in units of `U`); the wall is a kept strip (`musBg`, with the lamps' light in it), the floor is drawn live in perspective (`hallFloor`). On a wide screen the hall has its own closer view: `enterHall`/`leaveHall` call `resize()`, and `artCheck` keeps the art of the view before, so the town is not painted again. A relic stands on a pedestal without its hanging loop: `relicCharm(k,lb,{st:1})`. On a cushion the tuning fork then stands on its sounding box and the tally stick lies on its side; on an easel the missing part of a Broken relic is a sepia drawing. A lost relic's plate also says "plaster copy" (`pedSpr(k,1)`). All brass plates of one kind are lettered in one size (`plateSize`), so one long text makes every plate's letters smaller: keep `pl` and `h` in `ACH` short. The columns stand a little in front of the wall and the band under the ceiling rests on them. `archC` is a true arch (door, windows, glass); `archP` is lopsided on purpose.
- **The build screen in `active/`** is a place, the miner's workbench, all of it in `active/bench.js` (`active/build.py` inlines it before `act.js`). It is drawn in its own px (`wbLay`, `q` css px each); `wbAt` is where a thing hangs on its board, `wbIn` where it lies on the bench, `wbSpr`/`wbThing` its picture. While nothing moves the whole bench is one kept picture (`WB.snap`): anything new that changes the look must be part of its signature in `benchRender` or of `wbBusy`. The table is seen from above and a little from the front (its boards grow wider toward the viewer; `wbJoints` places the joints so that none runs along an edge of what always lies there, so give it the edges of anything new), and the boards on the wall from the front: what stands on the bench shows its top a little and throws its shadow away from the lantern. `wbNh`/`wbLab` give the room for the names of a kind (one or two lines), `wbNmB` keeps the grain of the wood clear of them. The game never names or recommends a build.
- **The arena in `active/`** (`active/act.js`): `arenaFloor` sets its two timber frames, the two side tunnels (`ACAVE`) and what stays clear of stones (`F.keep`); `F.lu` is how much higher its lanterns hang. Creatures walk out of the nearest tunnel (`aOut`: small and dark inside, behind the stones of the mouth). `aPop` makes a number or word, `aPopsUpd` keeps them off each other, off the health bars and off the tabs at the edge that show a creature outside the picture. When the end sign comes down the lanterns burn low (`lo`) and the view moves a little (`aCamEnd`), so that no post of the mine looks like a leg of the sign.
- **A beaten miner in both pages** is `koPose(seconds,weapon)`: he drops onto his seat with the tool behind him. `asOne(alpha,fn,strength,'r,g,b')` draws a whole figure as one picture, see-through or tinted, so no line shows through another.
- **A vein and its rig in `v2/`:** `veinSprite` is the rock (`outcrop`, ore in hollows), `rigWorks` the moving wheel, rope, drill and bucket (drawn behind the rock), `rigFrame` the kept frame of the tier (`rigSprite`), `drawRig` what moves in front. `minePlan(F)` decides once what stands in which gap between two rigs (side tunnel, frame, geode, glowcaps, a free gap for creatures), so nothing lands on anything; `F.beams` holds the timber frames as `{x,w,lx,lamp}`, `v.sd` the side of a rig's boiler. In a fight the camera moves in (`ZM`); `blit` and `strip` follow it by themselves, so draw kept pictures with them.
- **The training games in `v2/`** (`MINI`, drawn by `mgDraw` on their own canvas in css px): the sign over a game is `mgHeader`/`mgBd` (lower and wider on a phone on its side), the one line of instruction is `mgTag` at the game's own `tagY`, `rdy` says where "Ready" stands, `news` where a medal or a level shows, `at` where chips fly from. A game with lamps has `light` (`mineLight` over the scene) and draws its controls after it in `ui`. `pitRoom(w,h,{u,gy,F})` paints a stretch of the real mine wall for a game (`F.beams`, `F.keep` = rectangles that stay clear of stones, `F.bare` = no rails). Cart Run is drawn from above and behind the cart, in units of `lw` (`runLay`): `runGround` paints two screens of ground, rock and rails that close on themselves and roll by, `RUNP` holds what stands beside the tracks, `crag` one block of the rock. Ore Sort is a shed seen from the front (`sortLay`, `sortBg`): a lump's way runs from 0 (hidden behind the hatch) to 1 (the end of the board), `pos` says where it is drawn, also in flight, and `cmb` is where a game wants its combo line. Beam Brace (`braceLay`, in units of one bay `cs`): `braceBg` paints the mine and the face of rock, the cracks (`braceCrack`, `drawBraceCrack`) and braces (`braceArt`, `braceHalf`) are drawn on it, and the lining (`braceTimber`, a kept picture) over them, so their ends lie behind the timber. `braceSil(n)` is the rock's outline (the cracks are clipped to it); the lowest beam covers its foot line. On a low screen the sign is pulled up while the result card shows; `mgHang` hangs Done from the sign's right strap on an upright phone. Everything that stands in Cart Run shows its top a little, and its light and shadow lie on the ground at its foot.
- **The sound button in `v2/`** hangs under the gems on an upright phone; sideways, and from 760x521 up, it stands in the HUD's row, so rooms have to ask `hudBot()` as well as `sndBot()`.
- **A phone on its side in `v2/`** (`@media (orientation:landscape) and (max-height:520px)` at the end of the styles): the HUD is one low row (coins and gems left, level and sound right, the middle free), the panel a low row at `--pb` between the two walking buttons, which `mvPlace` puts in the bottom corners. `#panel` carries what it is about in `data-k` (`b` a building, `lift`, `gate`, `cart`, `v` a vein), and the lift's and a building's panel are only as wide as their buttons. An iPhone on its side pushes the edges in (47 px left and right, 21 px at the bottom; `INS` holds them), and a normal test browser does not: test with a copy of the page in which every `env(safe-area-inset-*)` is replaced by those numbers, at 844x390, 844x342, and also 667x331 without them.
- **The rooms in `v2/` on a phone on its side** (`bkLow()`): "Back to town" hangs in the middle at the bottom, on the spot of the "Enter" button; `bkBox()`/`bkRect()` say where it is. The keeper stands in front at the left edge, his feet on `keepY()`, which gives the right line on every screen. Each `…Lay` has its own branch for such a screen; look at it with the safe areas of an iPhone (see above) at 844x390, 844x342 and 750x342.
- **The Forge in `v2/`** has one upgrade: harder steel, bought at the anvil (`steelBuy`, price `steelC`, tag `steelTag` tied to the horn, effects `coinMult` and `pickMult`; it shows as rings on the pick, `PKF`, and as new bits on the rigs, `M.dfit`). `forgeLay` places the rack low on the wall; the three kit plates are there only once `M.plq` is set (the smith's request). `oldForge` turns a save with the four old boards into steel. Two things in a building that can be described with the same sentence are duplicates (Daniel, §10): never add a second one. What has no price tag (the Glowcap basket) names its price on the first tap and is paid on the second.
- **Room floors in `v2/`:** `flagFloor(...,feet)` and `boardFloor(y0,u,c,seed,feet,bad)` make the rows wider toward the viewer by where the keeper's feet stand (`floorRows`); `bad` is a list of px boxes `[x0,y0,x1,y1]` beside whose edges no board may end (signs, legs, `bkRect()`). `cordF(path,w,colour)` is a hook, ring or cord with the full outline (`cord` has a thin one). In `FACE` an ear with a 4th value 1 is drawn over the whiskers and the arm of the glasses. The potion shop's shelf spreads as many bottles as `POTK` lists; the combat page keeps its own four potions (`APT`, with Quickdraw's name in `active/act.js`). In the potion shop the book lies on its lectern or, where there is no room for one, on the board `L.led`, fixed to the rail of the wainscot at `L.wy`; `bkLeaf` draws a page with its folded corner.
- **Where a speech bubble goes in `v2/`:** `sayPut` finds the place, `sayKeep` lists what it should leave free, with a weight each: signs, arrows, lanterns, the vein he works on, faces, in the hall the frames and plates. A new sign, keeper or exhibit goes into `sayKeep`. The rooms (`bubble`, `sideBubble`) and v2's fights place theirs by themselves.
- **What lies in the rock of a floor in `v2/` and `active/`:** `wallPlan()` decides once per floor (`F.wp`) where every stalactite, stone, ore stone, crystal and pebble sits, clear of frames, rigs, tunnels, lanterns, the lift, the cart, the places creatures break out of, and each other; `drawMineWall` only draws it. An ore stone holds one lump in one hollow: two spots side by side look like eyes. A stone lies in the wall, not on it (`stoneBed` under it), crystals only hang from the ceiling (`crystals`), and behind a mouth the tunnel runs on into the dark (`tunnels()`, drawn before the wall's strip).
- **Building blocks of the icons:** `ICO.tool('pick'|'hammer'|'dag',turn,extraHaft)` draws a tool to be turned later, lit as if already turned; `ICO.kit` has the small helpers (`wire`, `BL`, `V`, …) for new drawings in the same hand.
- **Painters to use again in `v2/`** (one hand for the whole valley): `stoneRows(x0,y0,x1,y1,seed,{rows,w,hole,edge})` a wall of fitted stones (`edge`: the mortar along the wall's own edge is wider, so no stone's outline runs beside the wall's), `chimney(x,w,yb,yt,rows,seed,pw,ph)` a stack with its course and clay pot (smoke starts at `chimTop(yt,ph)`), `planksFit(...)` boards that fill a wall exactly, one line to a joint (they stick out a little above and below, so clip them or cover both ends; `plankJoints` says where the joints fall, so none runs beside a frame), `boulder(outline,top,side)` one stone of a stack, `hearthFire(...)` a fire on coals, `tightRows(...)` dressed stones laid tight with one line to a joint (`Y` gives the rows' edges one by one, so a joint never runs beside a board), `flagFloor(y0,u,{cols,seed,w})` a flagged floor in perspective, `boardFloor(y0,u,colour,seed)` a floor of broad boards, `grainOn(R,x0,y0,x1,y1,w,colour,n)` a few strokes of grain along a beam, `cageArt()` the lift's cage with `cageRope(top)`, `still(id,x,y,s,box,fn)` a room thing that only moves: painted once with the brush, then shifted, `hangTag`/`costPill` a paper tag on one string (nailed through its hole when no string height is given), `headLamp(x,y)` the brass lamp on every cap and helmet, `lash`/`ropeWrap` a tight rope binding, `cord(path,w,colour)` any rope, wire, twig or pipe with its own outline, `plume(...)` smoke, `lampBeam(...)` the miner's head lamp, `shovelBlade()`. Clean shapes: `RRc(x0,y0,x1,y1,r)` a rounded rectangle, `OPL([...])` a line with sharp corners (`RPB`, `RR` and `EL` wobble on purpose). Things in the soil: `soilThings()`. A bush, a crown or a puff is one outline: `silU`. The town lamps are `[x, direction of the arm]` in `TD.lamps`.
- **A grass tuft or flower on the front bank** stands where `bankTuft(i)` says; flowers keep clear of a tuft's foot. A plant on the bank is drawn inside `foot(x,y,w,fn)` (in `drawTownGround`), which gives it a small hollow and hides its lower end.
- **The trees of the valley:** `CROWN[v]` lists a crown's cushions of leaves (`L`, rows of lobes), its apples (`ap`) and its bunches of blossom (`bl`). `leafFold` paints a cushion only as a shade in the crown's own dark tone, with no ink inside the crown; fruit hangs from the cushion's lower edge (`foldY`), blossom sits along it. Never put twigs on a crown.
- **Lanterns, lashings and the floor plan of the mine:** `lantern(x,y,s,lit)` has a wire handle whose top is at `y-.112*s`: whatever holds it (a hook, a peg, the arm of a lamp post) is drawn after it and ends right there; `ropeLamp(x,yb,h,y,s)` hangs one on a rope wound round a beam. `xLash(x,y,h,pw,{w,t,a,d})` ties a beam `h` high to a post `pw` wide (`d:-1` when the post stands on the beam); the Mine's own front keeps its old ties and rings. `genFloor` asks `minePlan` first where the side tunnels are and gives such a gap enough room (3.55 units), turns boilers away from a tunnel, and puts the post of a wide frame half behind a boiler's chimney. `CARTD` is how far the supply cart stands behind the last vein, `CSIDE` where he stops before it. `stoneBed(path,r)` takes the outline of the stone itself. A loose boulder and the hollow it leaves are drawn with the wall (`drawRocks(t,1)`), before the lamps light it.
- **A training game never runs `render()`:** `mgDraw` calls `artCheck()` itself, so that pictures kept by `still`, `sprite` and the like are painted again when the screen's size or sharpness changes in the middle of a game (test: `dprCap=2;resize()`).
- **Lamp light in `v2/` and `active/`:** use `lglow()` or the blend mode `LITE`, and `mineLight()` for a whole floor. They brighten the paint and leave the ink dark. `'lighter'` and plain warm washes turn the outlines brown, so keep `'lighter'` for sparks and flashes that last a moment.

- **The fights in `v2/`:** `fightCam()` is the one camera (`ZM`): the drawing, the taps and the numbers all read it; `fightUpd` eases it so that every creature that still stands is in view. On an upright phone it frames everything from the ceiling beam to the whole track (`TRK`) between the two plates; where there is no room, the plate covers all of the track. The ring on the target sits at `AIM[kind]` and follows the drawing (`f._go`, set by `ratArt`/`bruteArt`). What hangs over a creature is one plate, drawn by `foeTags` (health and its other bars, the next move as a tab on top, what it suffers from over that). Numbers and words are `fnum`, `pop`, `tick` (poison, fire), `gain` (what you pick up) and `popTop` ("Victory!"); `popsUpd` keeps them off each other, off the tags and under the plates (`popLim`), so never draw a number by hand. A plate steps aside for the board over the way down, and a rig's board under a plate goes blank (`v.mt`, `rigSprite(v,1)`). `fuiLayout` places the plates and pads; on a low screen (`body.flow`) the creature's plate stands in for the coins and the level. `fallK` is how a beaten creature falls, `burnFire` the fire on its back. The block of ore it leaves is `chunkArt`; `chunkSpot` finds its place on the path, inside the picture as seen from where he will stand. The loose boulder: `rockSpot` finds a free place for it, `F.notch` with `notchEdge` is the hollow it leaves in the ceiling. For a still picture of a fight set `window.__frz=1`.

**Sounds in `v2/`:** real recordings only, never synthesised. The player is `snd()`; the clips are in `v2/sfx.js`, built by `music-src/sfx/mk.py`. Footsteps stay very quiet, those of the creatures too (`paws`, in step with their legs). A creature sounds like what it is (a mole snuffles and squeaks), never like something scaled to its strength, and a whole fight stays easy on the ear. `sounds/` lets Daniel hear every sound by number.

**Links that open right at one thing:** `v2/?go=mine|mole|town|forge|vault|potions|training|lift|museum`, and the training games `v2/?go=strike|cartrun|oresort|brace` (all in `GOTO`; `v2/?go=town&at=<building key>` stands the miner in the valley beside that building, e.g. `at=vault`; `v2/?go=mine&at=lift|way|cart` beside the lift, the way down or the supply cart, `&at=elite` beside a waiting elite whose relic the miner can name; `v2/?go=museum&at=journal` beside the glass case with the journal's page unread; `v2/?go=fight&vs=rats|mole|elite|king` right into a fight with one of each potion, `&w=hammer|dagger` for another weapon, `&sp=wall|cloud|bolt` for another spell) and `active/?go=duo|pack|elite|king` (add `&w=hammer` or `&w=dagger` for another weapon) or `active/?go=bench`, the build screen; `&kit=1` to `5` puts a ready kit in either. They play on a throwaway game: nothing is read from or written to the saves.

## Testing
Install Playwright once:

```
pip install playwright pillow
playwright install chromium
```

Run the checks:

```
python3 tools/e2e2.py index.html /tmp/e2e     # full gameplay flow; prints JSON, "errors" must be []
python3 tools/features.py index.html          # extra features; "errors" must be []
python3 tools/capture.py index.html /tmp/cap --quick   # screenshots, movement tests, fps
python3 tools/bases.py index.html /tmp/bases.png       # contact sheet of all 7 building bases
python3 tools/minez.py index.html /tmp/m.png "<js>" [ms]  # screenshot on mine floor 1 after running js
```

Check the syntax:

```
python3 -c "import re;s=open('index.html').read();open('/tmp/g.js','w').write(re.findall(r'<script>(.*?)</script>',s,re.S)[-1])" && node --check /tmp/g.js
```

For visual work:
1. Screenshot at 390x844 dpr 3 with `?test`.
2. Frame the shot with `__t.P.x=...; __t.snapCam()` or `window.__camX`.
3. Crop and zoom on the part you changed, and look at it before you report.

## Git
Commit after every working change with a clear message, so that any change can be undone.

## Design notes and open work
See `docs/DESIGN.md`. It covers the game systems, the ideas under discussion, what was done just before handoff, and the open work.
