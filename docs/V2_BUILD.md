# The build that matters (Part 1 of `V2_NEXT.md`)

His words are in `V2_NEXT.md`. This page says what we make of them, what is built, and what was measured.

## Four kinds of things, one job each

- **Weapon**: how he fights. Its edge belongs to it.
- **Two Powers**: skills and spells become one kind of thing. Two buttons, and each fills by itself, right there on the button (since step 7; before that they shared one blue bar). Both are full when a fight begins. They fill again when he hits with quick blows, when he rolls Perfectly, and a little when he is hit; never by waiting and never by a held blow.
- **Bottles**: a few, one button.
- **Relics**: odd things on his belt that change what his own moves do.

A thing that is best described as "does damage" is redesigned. No build is ever named, hinted at or recommended.

## The eight Powers, each with a verb of its own (plan)

| Power | What only it can do |
|---|---|
| Ground Slam | throws everybody round him off their feet; what they carry flies off |
| Fireball | reaches the far ones; nothing small crosses the burning ground |
| Stone Wall | stops whoever runs and whatever flies; splits a pack |
| Venom Cloud | creeps round every shell; who breathes it coughs and slows down |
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
- **Skills and spells are one thing now, Powers:** eight of them, two on the belt.
- **The edge of a weapon is no longer a list of its own.**
- **Twelve relics**, each changes what one of his own moves does, seen in the very next fight:

| Relic | What it does |
|---|---|
| Toad in a Jar | he rolls, and the toad spits venom at the nearest one |
| Tally Stick | every so-manyth hit sends its creature flying, into everybody behind it |
| Old Puffball | whoever dies bursts over its friends |
| Tuning Fork | he holds his blow just as a creature's comes, and knocks it aside; it counts as a Perfect |
| Foreman's Handbell | a Perfect roll works his last Power once more, weaker |
| Brass Ear Trumpet | a held blow roars ahead, through everybody in its way |
| Penitent's Shackle | what he loses, every creature loses several times over |
| Shaving Mirror | he rolls, and his reflection stays behind and strikes when he does |
| Coal-Dust Hourglass | while he is badly hurt, creatures move at half speed |
| Gold Tooth | a crit knocks a nugget loose; fetch it, and for some seconds everything is a crit |
| Canary in a Cage | a while without a scratch and it sings; that fills his Powers |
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
- **Skills and spells are Powers** everywhere: two on the belt, full at the start. Four came from training, four are in the book of the potion shop.
- **A station's first medal teaches its move** (it was the third). A move one gets after thirty runs is a move most never see.
- **One bottle** instead of three pockets, full again after every fight. The Tonic is a present at the first visit to the potion shop, which has the same belt on the wall.
- **Relics work in the fight and nowhere else**, one of a kind at a time. The third creature he meets always guards one of the three that show at once (toad, oil can, mirror).
- **Old saves lose nothing:** moves, spells, recipes and relics stay; the belt is filled from what was on it; what the Canary and the Gold Tooth used to earn outside of fights is paid out as a lasting bonus; the ore of the plates comes back.
- Found on the way: a fight could end as if he had walked away, only because it had moved from its place. Now only somebody who turns his back and walks leaves.

### Measured on 25 December (32 fights a cell, the King 92; the pick; won of 100 by a newbie, a weak, an average and a very good player)

| | before step 3 | now |
|---|---|---|
| first rat | 100 100 100 100 | 100 100 100 100 |
| floor 3, mole | 97 100 97 100 | 78 100 100 100 |
| floor 4, elite mole | 60 93 100 100 | 38 78 97 100 |
| floor 5, three rats | 80 100 90 97 | 88 100 100 100 |
| Burrow King, usual gear | 0 0 27 83 | 0 2 34 92 |
| Burrow King, well prepared | 7 23 83 97 | 1 33 87 100 |
| floor 8, elite mole | 30 70 100 100 | 22 59 88 100 |
| floor 10, mole | 73 100 100 100 | 88 91 100 100 |

One bottle instead of three makes big fights harder, so the King was eased (`FHD.g`). With the usual gear the average player now beats him about 34 times in 100 with the pick, 37 with the hammer and 24 with the daggers (the goal of Part 4 is about 40). **What the table also says:** with rats and Mole Brutes alone the floors behind the King are no harder than the ones before him. That is what the new creatures are for.

## Step 4: creatures that ask for more live on the floors

- **The Tub Mole and the Pack Rat live in the mine like the others** and notice him from afar. Each has a day of its own: the Tub Mole lets its tub down over itself and sleeps, and one takes it for an old tub; the Pack Rat goes to its favourite stone, sniffs at it and rubs its cheek on it with its eyes shut.
- **Who lives where is dealt like cards** (`LIVE`, `dealt`): each floor has a small shuffled pack of groups, never the same one twice in a row, so nobody meets the same thing five times by chance. A kind he has never met comes alone the first time. Deeper floors deal groups that belong together: rats in front of a Pack Rat, a Tub Mole that keeps him busy while stones fly.
- **The King's crown sticks out of the ground while he digs.** It goes under just before the miner's boots, so one knows where he comes up.
- Three fresh agents watched strips of all this, and a fourth weighed what they said. The loudest fault was a shovel that somersaulted through the air by itself. It stays on the rat's back now, and in a fight the rat's teeth hold it from the first moment to the last.
- Found on the way: creatures jumped back to their places when he came near the way down; rats got stuck behind a Pack Rat at its shovel; a Pack Rat could stand just outside the picture and do nothing.

## Step 5: somebody who heals the others

`v2/?go=fight&vs=bc&d=4` (a Mole Brute and a Cheese Rat), `v2/?go=mine&at=bc` (they live there and notice him), `v2/?go=fight&vs=brc&d=8` (deeper, with a rat).

- **The Cheese Rat** (floor 4 on) pushes a wheel of cheese along. It does not heal by magic: it rolls the wheel to a friend who is hurt, the friend bites into it, and only when the mouthful is swallowed does the health come back. So everybody can see what happens and there is time to do something.
- **Many answers, none of them needed:** be there first and stand in the way; strike the wheel back, and it knocks over whoever it meets; strike the eater before it swallows (a small one stops at any blow, a big one at a charged one, a Power, fire, a burst); melt the cheese with fire; stop it with the Stone Wall; go for the rat first; or hit so hard that a bite is not enough. The wheel has four bites, then it is eaten up.
- Without a friend in need the rat bowls the wheel at him, and he can strike it back.
- **At home** it gnaws at its own cheese, listens, and rolls the wheel until the nibble is underneath.
- Measured (60 fights a cell): with a build it makes no difference whether one minds the rat; with the bare pickaxe an average player who ignores it wins 57 instead of 82 of 100 on floor 4, a good one 57 instead of 85 on floor 6. So it asks, and it is no lock. A mouthful was made bigger, so that one sees what the cheese does.
- Three fresh agents judged it, two animators each brought a version of the four animations, a fourth agent chose. The moles and the King now really turn round instead of being mirrored through a thin line.
- **The floors behind the King are harder** (`FHD`), as announced in step 3.

## Step 6: ground one cannot stay on

`v2/?go=fight&vs=s&d=5` (the Shiver Mole alone), `v2/?go=mine&at=s` (it lives there and notices him), `v2/?go=fight&vs=sb&d=7` (with a Mole Brute, the hardest pair it comes in).

- **The Shiver Mole** (floor 5 on) is always cold. It wears a stolen sock as its cap and hugs a little iron stove. It puts its nose up, "ah... ah...", and sneezes into the stove: four hot coals fly out and roll to where he stands, and for five seconds nobody can stay there. One sees by their flames how long they still burn.
- **Many answers, none of them needed:** go off to the side or roll through; strike the coals like anything else in the mine (a quick blow bats the nearest one, a charged blow all of them) and it gets them back; hit it hard while it says "ah... ah...", and it swallows the sneeze and has a black face; the Stone Wall stops them, the Smoke Step hops over them, the Ground Slam and a blast throw them off to all sides. Small creatures won't cross the coals and big ones burn on them, so with company they are a wall for both sides.
- Who comes too close is shoved away with the whole stove.
- **At home** it warms itself, shifts from one cold foot to the other, tends its fire and sleeps with its cheek on the warm lid.
- With it came one rule for every creature: once beaten it is gone in a low puff of dust in the colour of the floor, and what it leaves lies in front of it. The Shiver Mole's stove stays standing and grows cold.
- Two fresh agents, a young player and an animator, judged its animations twice; what they named was changed (a mouth that is a cut in one skull, both arms round the stove in the turn, a warning star that sits on what will hit him, coals that burn down in front of one's eyes).

## Step 7: the tests of Part 2, and what they changed

`v2/?go=fight&vs=king` (the Burrow King with what a well prepared miner has by then) and `v2/?go=fight&vs=king&bare=1` (twice the training and a sharper pick, but nothing else).

Bots that press the game's own buttons played every feature against everything except it, at four places: floor 4, the Burrow King, floor 9, floor 10. All the numbers, before and after, are in `V2_BALANCE.md`.

**What made no difference, or the wrong one, before:**

- With twice the training and nothing but the pickaxe he won more than with everything on his belt (83, 97 and 100 of 100). So training made the build pointless.
- Some Powers beside the Fireball, the Tuning Fork, the Handbell, the Trumpet and the Gold Tooth changed next to nothing.
- One curse (Bad Knee) was as good as a sure loss, and so were three Cursed relics.
- Quick blows, held blows or a mix: nearly the same, and with the daggers deep down only quick blows worked.

**What changed:**

- **Training adds the same step every level** (Strength and Endurance; it used to grow on top of itself). No old save lost anything: whatever a level gave, it still gives.
- **A held blow is the big moment.** On somebody who is stuck (its big blow has missed, it lies, sits or stands dazed) it does many times its harm, once for every opening. The Strike button lights up when it is time, and he says so the first times.
- **Quick blows fill the Powers, held blows don't.** That is the reason to mix them, and it lies in the fight, not in a bonus for switching.
- **Each Power fills by itself, on its own button.** The blue bar and the four small circles over it are gone. Each Power is a bigger moment.
- **Bottles:** the Tonic heals to the brim, under Berserker every tap is worth a held blow, under Stoneskin nothing knocks him back or out of his swing.
- **Relics:** the Tuning Fork knocks a blow aside when he holds Strike just as it comes; through the Ear Trumpet a held blow roars ahead (with a real horn); the Handbell, the Gold Tooth, the Puffball, the Oil Can, the Toad and the Tally Stick were made stronger.
- **Two curses are a price now and no sentence:** Bad Knee leaves two rolls instead of three, Glass Bones makes every blow half as bad again.
- **The big creatures show that they are stuck:** a pound that misses drives the claws into the ground, and one sees it tug at them.

**Two fresh viewers**, an animator and an eleven-year-old, watched the new moments frame by frame. They named: a clang hidden behind the word and a paw that went on through him, claws stuck in nothing, a huge blow that looked like a small one, a cloud of smoke that fell into circles, a roar that looked like tusks. All of it was drawn anew.

## Next

1. The proof by people who have never seen it: the kid test, and the honest relic test.

Kept in mind from the critics of the first design: the Powers feel like a wizard's and could become a miner's (a tamping bar, a thrown lantern, a blasting whistle); a kid wants to press something big in the first five seconds; nobody likes to chase a thrower that runs for ever.
