# The build that matters (Part 1 of `V2_NEXT.md`)

His words are in `V2_NEXT.md`. This page says what we make of them, what is built, and what was measured.

## Four kinds of things, one job each

- **Weapon**: how he fights. Its edge belongs to it.
- **Two Powers**: skills and spells become one kind of thing. Two buttons, one blue bar. The bar is full when a fight begins and each Power takes half of it. It fills again when he hits, when he rolls Perfectly, and a little when he is hit; never by waiting.
- **Bottles**: a few, one button.
- **Relics**: odd things on his belt that change what his own moves do.

A thing that is best described as "does damage" is redesigned. No build is ever named, hinted at or recommended.

## The eight Powers, each with a verb of its own (plan)

| Power | What only it can do |
|---|---|
| Ground Slam | throws everybody round him off their feet; what they carry flies off |
| Fireball | reaches the far ones; nothing small crosses the burning ground |
| Stone Wall | stops whoever runs and whatever flies; splits a pack |
| Venom Cloud | creeps round every shell; who breathes it coughs, slows down and cannot be healed |
| Lightning | everybody stands still, however far |
| Smoke Step | he is gone; they strike at the smoke, and hit each other |
| Rock Shield | for a few seconds what hits him flies back |
| Detonate | opens what is closed, and sets off venom, cuts, oil and fire |

## Step 1: one fight where all of it works

`v2/?go=fight&vs=tub` and, with only the pickaxe and the roll, `v2/?go=fight&vs=tub&bare=1`. Floor 4, the same creatures at the same moments, the same stats (Strength 4, Endurance 3, Pickaxe Lv 2). His kit: Ground Slam, Fireball, one Tonic, the Rusty Oil Can.

**Two new creatures** (`tub`, `pack` in `AEN`):

- **Tub Mole**: it has made its home under an upturned ore tub whose back is broken out. From the front a quick strike only rings on the iron (a fifteenth of it gets through, so nobody is ever locked out). Every button he has is an answer: a charged blow tips it on its back ("Bong!"), a roll through it brings him to its bare rump and it turns slowly, after its big drop the rim sticks in the ground, the Slam throws the tub off for good, fire goes under the rim, oil makes it sit down.
- **Pack Rat**: it lays its stolen shovel over a stone, fetches another stone in its teeth, puts it on the blade and leaps onto the handle. The stone can be walked away from, rolled through, or struck back, and then it is the rat that flies. Go to it and it grabs its shovel and runs, but only so far.

**The Rusty Oil Can**: his roll leaves a trail of oil. Whoever steps in it slips and lies open. Fire lights it, so do the sparks of a charged blow on iron. One patch at a time, and it fells two.

Rules: nothing comes from outside the picture without a sign; once felled, a creature cannot be felled again for 4.5 seconds; never more than four at a time.

### Measured (60 fights a cell, `node v2/tools/fightsim.js KIT 60`)

Won of 100, by how good the player is:

| | newbie | weak | average | very good |
|---|---|---|---|---|
| everything | 38 | 68 | 93 | 100 |
| without the relic | 12 | 57 | 93 | 100 |
| without the bottle | 15 | 47 | 82 | 100 |
| without Ground Slam | 28 | 73 | 90 | 100 |
| without Fireball | 13 | 60 | 92 | 100 |
| without both Powers | 12 | 50 | 80 | 100 |
| **pickaxe and roll only** | **0** | **2** | **20** | **90** |

What it says: the build as a whole decides the fight for everybody but a very good player, and none of its parts is a must. Whoever is new to it feels every single part; for the average player one part alone (above all the Slam) hardly shows, because the others take over. Bots don't enjoy a tub flying off either. So this is not proof yet that each part is needed; that is Part 2, over all stages and with people-like players.

### What fresh eyes found (three viewers, frame by frame), and what became of it

They understood every story without a word; what they disliked is cured: the Slam's ring and numbers now start as the pick meets the ground; the shovel is always somewhere (over its head, in the ground, on its back) and the stone under it is pried up out of the earth; the rat holds its stone between its teeth, crouches before the leap, gathers its legs and lands with weight; the pick stops on the tub's iron and bounces off; the ram counts only when it touches; a creature turns round in a few frames instead of flipping; the dazed mole sits in its tub; whoever falls on oil loses his feet first; the health bar goes along with a leap. If he stands where the rat wants to land, it bounces off him.

## Step 2: the choosing screen, Powers, bottles and the first dozen relics on the combat page

`active/?go=bench`; with `&own=1` (only the pickaxe) to `&own=4` it looks the way it does to somebody who has only that much yet. The workbench with its lists of weapons, edges, skills, spells, potions and relics is gone.

- **The screen starts with the weapon and grows.** Nothing is shown before he owns it: no empty lists, no grey rows. A belt with what he wears, one line of plain words, and the tray only when there is something to choose from.
- **It shows instead of explaining.** Tap a thing and he does it in the mine above, against practice creatures the miners knocked together. Another relic, another scene. "Try it" lets the player do it himself against them; nothing can be lost there.
- **Skills and spells are one thing now, Powers:** eight of them, two on the belt, one blue bar.
- **The edge of a weapon is no longer a list of its own.**
- **Twelve relics**, each changes what one of his own moves does, seen in the very next fight:

| Relic | What it does |
|---|---|
| Toad in a Jar | he rolls, and the toad spits venom at the nearest one |
| Tally Stick | every so-manyth hit sends its creature flying, into everybody behind it |
| Old Puffball | whoever dies bursts over its friends |
| Tuning Fork | a strike a blink before a creature's blow turns it aside and counts as a Perfect |
| Foreman's Handbell | a Perfect roll works his last Power once more, weaker |
| Brass Ear Trumpet | his backswing hits whoever stands behind him |
| Penitent's Shackle | what he loses, every creature loses several times over |
| Shaving Mirror | he rolls, and his reflection stays behind and strikes when he does |
| Coal-Dust Hourglass | while he is badly hurt, creatures move at half speed |
| Gold Tooth | a crit knocks a nugget loose; fetch it, and for some seconds everything is a crit |
| Canary in a Cage | a while without a scratch and it sings; that fills the bar |
| Rusty Oil Can | his roll leaves oil; they slip, and fire lights it |

- **Bottles are drunk**, and what they do is seen on him: stone-grey under Stoneskin, red under Berserker.

### Measured (combat page, round 9, two creatures | a pack of four; won of 100)

20 to 30 fights a cell, so ten points more or less mean nothing.

| | newbie | weak | average | very good |
|---|---|---|---|---|
| plain kit, no relic | 5 / 15 | 15–20 / 40–45 | 75–80 / 60–80 | 100 / 100 |
| Toad | 30 / 35 | 55 / 60 | 95 / 85 | 100 / 100 |
| Tally Stick | 5 / 10 | 40 / 45 | 70 / 95 | 100 / 100 |
| Puffball | 5 / 15 | 15 / 65 | 70 / 75 | 100 / 100 |
| Tuning Fork | 0 / 10 | 40 / 15 | 90 / 75 | 100 / 100 |
| Handbell | 10 / 20 | 40 / 70 | 70 / 95 | 100 / 100 |
| Ear Trumpet | 10 / 5 | 20 / 30 | 85 / 85 | 100 / 100 |
| Shackle | 10 / 70 | 55 / 90 | 95 / 100 | 100 / 100 |
| Mirror | 0 / 15 | 40 / 45 | 90 / 95 | 100 / 100 |
| Hourglass | 10 / 25 | 40 / 45 | 85 / 70 | 100 / 100 |
| Gold Tooth | 5 / 5 | 25 / 70 | 85 / 85 | 100 / 100 |
| Canary | 0 / 0 | 29 / 57 | 86 / 93 | 100 / 100 |
| Oil Can | 0 / 29 | 21 / 50 | 86 / 86 | 100 / 100 |

Still to look at in Part 2: the Shackle is far too strong against a pack for a beginner, and against two creatures the Puffball, and for a beginner the Fork and the Canary, hardly show.

### What fresh eyes found, and what became of it

A child's eye, an artist's and an animator's saw the screen for the first time. A second tap took a thing off the belt: now a tap never takes anything away. In the scene two relics worked at once and nobody knew which did what: only the tapped one works. Practice began before the player had looked: now it waits for his first blow. The animator had 25 notes on the scenes (figures inside each other, blows into the air, rounds that differed, a black curtain between them): the scenes were laid out anew, one by one. A second animator saw the effects themselves and found what came of a thing before the thing: he was stone before he drank, the rats were hurt before the chain had left him, the far creature was poisoned while the cloud was still small. Now each waits for its cause (`aSoon`). Kept for later because they belong to the fight itself: Smoke Step as a low streak of smoke instead of a gliding figure, and gas that leaves his own boots clear.

## Step 3: the same in v2

- **One place for choosing: his belt in the lift house**, on a board on the wall, with everything he really takes along on it. A tap opens the choosing screen of the combat page, with only what he owns. The Forge lost its three kit plates (they did the same job).
- **Skills and spells are Powers** everywhere: two on the belt, one blue bar that is full at the start. Four came from training, four are in the book of the potion shop.
- **A station's first medal teaches its move** (it was the third). A move one gets after thirty runs is a move most never see.
- **One bottle** instead of three pockets, full again after every fight. The Tonic is a present at the first visit to the potion shop, which has the same belt on the wall.
- **Relics work in the fight and nowhere else**, one of a kind at a time. The third creature he meets always guards one of the three that show at once (toad, oil can, mirror).
- **Old saves lose nothing:** moves, spells, recipes and relics stay; the belt is filled from what was on it; what the Canary and the Gold Tooth used to earn outside of fights is paid out as a lasting bonus; the ore of the plates comes back.
- Found on the way: a fight could end as if he had walked away, only because it had moved from its place. Now only somebody who turns his back and walks leaves.

### Measured (16 to 32 fights a cell; won of 100 by a newbie, a weak, an average and a very good player; before -> now)

| | before | now |
|---|---|---|
| first rat | 100 100 100 100 | 100 100 100 100 |
| floor 3, mole | 97 100 97 100 | 81 100 100 100 |
| floor 4, elite mole | 60 93 100 100 | 38 69 100 100 |
| floor 5, three rats | 80 100 90 97 | 94 100 94 100 |
| Burrow King, usual gear | 0 0 27 83 | 0 3 40 90 |
| Burrow King, well prepared | 7 23 83 97 | 0 17 82 100 |
| floor 8, elite mole | 30 70 100 100 | 31 44 94 100 |

One bottle instead of three makes big fights harder, so the King was eased (`FHD.g`) until the usual gear wins about 40 of 100 for the average player. The whole table comes with Part 4.

## Next

1. The new creatures live on the floors; a healer; ground one cannot stay on.
2. The proof: Part 2, the kid test, and the honest relic test.

Kept in mind from the critics of the first design: the Powers feel like a wizard's and could become a miner's (a tamping bar, a thrown lantern, a blasting whistle); a kid wants to press something big in the first five seconds; nobody likes to chase a thrower that runs for ever.
