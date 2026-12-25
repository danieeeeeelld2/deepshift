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

## Next

1. Powers instead of skills and spells everywhere in v2 and on the combat page, saves converted (what was learned or bought stays), fewer and bigger buttons.
2. The new creatures live on the floors; a healer; ground one cannot stay on.
3. A dozen relics; the first one early.
4. The build screen: starts with the weapon, grows, shows everything live on a dummy.
5. The bottles.
6. The proof: Part 2, the kid test, and the honest relic test.

Kept in mind from the critics of the first design: the Powers feel like a wizard's and could become a miner's (a tamping bar, a thrown lantern, a blasting whistle); a kid wants to press something big in the first five seconds; nobody likes to chase a thrower that runs for ever.
