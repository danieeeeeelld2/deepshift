# Deepshift Start: the beginning of the game

> Daniel, 26 December 2026, about 15:10 UTC (Hebrew, word for word), after the opening had been built on the page `v3/`:
>
> "שבו כל פעם שאני פותח אותו, תתנגן כל האנימציה של ההתחלה, ואז אחרי זה כל ההצגת מכניקות של המשחק. אתה יודע, כאילו, אם עכשיו מישהו מתקין את המשחק מהאפסטור בפעם הראשונה, זה מה שהוא יראה, הקובץ הזה צריך להיות Deep Shift Start, לא Deep Shift V3."
>
> "כאילו, יש לי את הקובץ Deep Shift Start כבר בטלפון, ועכשיו שאני פותח אותו, זה פשוט פותח לי את המשחק, כאילו, אתה יודע, עם אפס abilities, אפס כלום, אפס זה, ואני רוצה שזה לא רק יהיה זה, אני רוצה שזה גם יתחיל באמת מההתחלה, אתה יודע, את כל האנימציה, טוטוריה, חשיפת מקניקות, הכל."

So `start/` is what somebody sees who has just installed the game: **each time it is opened the whole opening plays, and right after it, in the same page, a brand-new game begins, in which the mechanics and the houses show themselves one after another.** The brief for both is `V2_OPENING.md` (Part B: the opening; its section 6: how mechanics and houses are revealed).

## State

| Step | State |
|---|---|
| 1. The opening: the post that comes back up, the fall past the name of the game, the old gallery and its wall, the great view | done 26 December, plays at every entry |
| 2. The way from there into the game: he rings the bell of the old lift himself, it is answered, the cage comes down and takes him up past the sleeper, and in the dark the new game begins in the lift house, from zero | done 26 December; since 30 December he rings |
| 3. The mechanics and the houses, one after another, each with an arrival of its own | begun: the Forge ✓ 29 December, Potions & Spells ✓, the Museum ✓ and the Vault ✓ 30 December; the Training Hall is built and waits for Daniel's word on its new trainer (`start/?go=log`); the other houses are open as they always were until their turn comes |
| 4. The moment of danger in the great view, and with it the reason why he leaves and why he comes back | done 30 December (below: "Why he leaves and why he comes back") |
| 5. What strangers could not explain in the opening, repaired (the garden, the fall, the landing and the wall) | the garden ✓, the fall ✓, the landing, the wall and the great view ✓ 30 December |
| 6. The end of the way down: the signs of the giant, the three with the empty bowls, the digging together, his kitchen, the morning in the garden, and what is different afterwards | done 31 December (below: "The end of the way down"; the page is C2 to C11 in `ON_PAPER.md`) |
| 7. The regular game begins anew one single time with this opening | only on his word |

**Links for the work on it** (they play on from there): `start/?go=fall`, `?go=gallery` (he lands), `?go=lift` (the wall comes down at once and the lift soon after), `?go=house` (straight into the lift house), `?go=rock` (floor 3, two steps before the first hard rock), `?go=smith` (in the valley, the bent pickaxe on his back), `?go=bump` (he comes up in the lift with a bump on his head), `?go=clink` (he comes up in the lift with his first find), `?go=garden` (in the valley, before his garden with ripe turnips), `?go=breath` (floor 5: one more blow, and the King is beaten; then the lanterns begin to breathe), `?go=ah` (floor 8, a fight: the cook nods off, and the giant nearly sneezes), `?go=bowls` (floor 9: the three with the empty bowls), `?go=lid` (floor 9, and the way down beside him leads to the stones of floor 10), `?go=cook` (straight into the giant's kitchen, and on from there to the morning in the garden), `?go=crow` (the same, and the Museum is awake already).

## It has to run smoothly on his phone (26 December)

> Daniel, 26 December 2026, about 16:05 UTC (Hebrew, word for word): "בהתחלה בטלפון וזה די לאגי. זה כאילו לא חלק כמו שאני רוצה שזה יהיה."

**What it was.** The light. It was laid over every finished figure in a dozen passes back and forth between two canvases, for every picture; and the phone stood still for a moment whenever a big painting was unpacked just as a new place came. `start/tools/cost.js` counts how many million points a scene paints for one picture (390x844). Measured the same way, the game itself, which runs smoothly there, asks for 11 in the valley, 13 in the mine and 22 in a fight.

| Scene | before | now |
|---|---|---|
| the garden, at the post | 22 | 7 |
| the great blow and what he sees after it | 26 to 28 | 8 |
| the hole, the knock, he is driven in | 32 to 46 | 6 to 10 |
| the fall | 12 to 41 | 4 to 9 |
| he lands in the gallery | 52 to 94 | 8 to 12 |
| the wall | 39 | 7 |
| it comes down, the great view | 35 to 38 | 6 to 10 |

The longest single stops (on this computer, against the pictures beside them): garden into the fall 203 against 23 ms, now 74 against 44; fall into the gallery 481 against 115, now 85 against 86; three in the great view of up to 185, now none.

**How it is done now** (the rules stand in CLAUDE.md under "Deepshift Start"): every figure is painted in the light of the place it stands in, instead of having the light laid over it; one thin bright edge goes round it; what stands still is one kept picture; a worker unpacks the big paintings; what a new place needs is painted ahead in a quiet moment. It looks the same: 27 moments compared side by side, before and after.

**Bare spots** (30 December): the canvas keeps what was painted before, so a spot that a picture leaves out shows the picture before. Two strangers saw it in the title, and `start/tools/bare.js`, written for it, found three more in the garden that had been live: a strip at the bottom during the great blow on every upright phone, the left edge on a tablet, both edges on a very wide phone. It paints each picture over black and over white and compares.

**Found on the way:** an iPhone draws nothing at all when the piece cut out of a bitmap reaches a thousandth of a point beyond its edge. In a test with the engine of Safari the garden had no ground. So whatever changes how pictures are loaded or cut is looked at in that engine before it goes out (`start/tools/wk.py`).

**Not known:** how it feels on his own phone. If it is still not smooth, the next step is a small plate with the time each scene takes, so that one screenshot says where.

## How the great view hands over to the game

One sentence: the falling wall has uncovered the rope of the bell with which the miners used to call the lift, a board on it says LIFT, and it still swings from the stones that have knocked it; when he stops at it he pulls it twice, far above a bell rings, somebody up there tugs twice at the rope in answer, and then the cage comes down beside him.

- **Nothing comes by itself any more** (30 December): a lift that arrives because the scene needs it was the first thing both strangers and readers marked. Whoever does something else before the first pull lets go of the rope again; after it, it counts. A blow at the rope rings it too.
- Up there the lift man says: "The bell from the very bottom! Nobody has rung it in years." and "And look at my rope! Once it has a knot in it, it won't reach that far again." The rope over the cage is seen to be torn (two of its strands have sprung), and the next time he comes in there is a knot in it. The brass 1 takes him down. On floor 1 the miner says what he wants: "A whole village, under my garden! I'll dig my way back down there."
- The cage waits for as long as he likes. A blow at it makes it ring. If he stands where it wants to set down, he steps aside. A touch on the way up makes the way short.
- Open question for Daniel, later: should Start go on into v2 as it is, or into V3 without the tycoon, which stands since the evening of 26 December? (It is one word in `start/index.html`: `window.V3GAME=1` beside `STARTING`.) Until he says so: v2 from zero.

## The mechanics and the houses, one after another (step 3)

**The idea.** Since the mine went quiet the whole street has fallen asleep in the middle of what it was doing. Everybody is seen asleep where they stood; nothing is locked, nothing has a question mark on it. The lift man is awake, because his rope moved. Each of them sleeps through any noise, but not through the one small thing that is theirs, so whatever wakes them says what their house is for: the smith wakes over iron on his anvil, whoever makes the potions over somebody who says "Ouch!", the keeper of the Vault over a hand on his wheel. Which house comes first depends on what the player does, never on a clock or a list, and at most one house arrives each time he comes up.

It is built one house at a time, each with a push of its own; a house whose turn has not come yet is open as it always was.

| When, after the opening | What happens | What is new |
|---|---|---|
| 0:00 | The lift man, two lines; the brass 1 takes him down. | the lift |
| from 0:30 | Floor 1: he digs, the ring, the first machine. | digging |
| about 1:30 to 4:00 | Floor 2; there the first rat comes to him by itself. | the ladder, a fight |
| after the first fight that hurt him, whichever that is | **The gem he has won comes down on his head**, and a bump lifts his cap like a lid. Up in the lift: "My, how you have grown!" On his way past the shop he runs into its bell; the bell wakes nobody, his "Ouch!" does. | **Potions & Spells**, the bottle on his belt |
| about 4:00 to 8:00 | **Floor 3: the rock is harder than his pickaxe.** First one point curls up, then the other. | something he can't do yet |
| right after it | Up with the lift, a moustache of iron under his nose. The lift man says who can help, "if you can wake him". In the valley one hears the snoring first. | **the Forge** |
| then | Down again: the same rock gives way. | sharpening is worth something |
| when he comes up with his first odd old thing (the third creature he meets guards one) | It clinks on his back at every step, and **the white statue beside the Museum leaps after it**, sneezes, and is the director. | **the Museum**, and what a find is |
| the same moment, if he goes left; else the next time he comes up with a find on his pickaxe | **A crow steals it** and carries it home to its nest, on the cap of somebody who sleeps before a round iron door, locks the find in without waking up, and then calls the miner a thief. | **the Vault**: carry it and risk it, or leave it and be sure of it |

(The minutes are those of `v2/tools/sim.js` for a player who digs most of the time.)

### The Forge (29 December)

One sentence: the smith has fallen asleep on his feet in the middle of a blow, because nobody has brought him iron since the mine went quiet, and a hen nests on his hammer; when the miner knocks on the anvil with his bent pickaxe, the blow that has been waiting comes down, and so the two of them get it straight, one knock and one blow at a time, until the sparks set fire to the straw that fell off the hammer; that wakes the smith, he puts the fire where it belongs, into his hearth, and finds a pickaxe that somebody has done very well.

- **On floor 3** (`BND` in `v2/index.html`): each point curls while it stands on the rock, in full view; he looks at it, tosses the pickaxe round, uses the other one, and that one goes the same way. He sighs, lays it on his shoulder and says "This pickaxe needs a smith." From then on he strikes no rock with it. No dead end: he can walk off in the middle of it, he can still fight with it, the lift is free and so is the mending.
- **In the lift house** he holds it upright before him, and it lies right under his nose: "Is that a pickaxe, or a moustache?"
- **At the anvil** (`FZ`, the block between `/*SLEEP*/` and `/*SLEEPEND*/`): "Put it on the anvil" begins it. The first knock comes by itself; whenever it is his turn again the button says so ("Again!", "Once more!"), and a touch anywhere is a knock at that very moment (without a touch he goes on after four and a half seconds). First blow: the hen is off, her nest slides after her, one point is straight. Second: the other one is flat, but as he lifts it off the anvil it springs up again; he shakes his head over it, and a spark hops off the bald head into the straw. Third: straight, and the straw burns. The miner shrinks back from it, the smith wakes with a start. "Who did this? That's good work!", and he looks at the hammer in his own hand. The whole of it takes twelve to thirteen seconds with an ordinary player.
- **What stays:** the first sharpening is his present, so the very rock that bent the pickaxe gives way now. The hen sits by the warm hearth until he goes into a house. From then on the Forge is the ordinary Forge.
- Links: `start/?go=rock` (two steps before the first hard rock) and `start/?go=smith` (in the valley, the bent pickaxe on his back). Test: `node start/tools/smith.js`.
- v2 and V3 by themselves know nothing of it: there the smith is awake (`M.slp` is only set while `window.STARTING`).

**What strangers said** (new people each time, strips of pictures without a word; out of 10):

| | understood without a word | drawing | fun |
|---|---|---|---|
| The hard rock, first round (three) | 7, 6, 6 | 7, 7, 6 | 6, 5, 4 |
| second round (three) | 9, 9, 9 | 8, 8, 8 | 7, 7, 7 |
| third round (two) | 9, 9 | 7, 7 | 7, 6 |
| The smith, first round (three) | 9, 8, 8 | 8, 8, 8 | 9, 8, 8 |
| second round (three) | 8, 8, 8 | 8, 8, 8 | 8, 9, 9 |
| third round (two) | 8, 8 | 8, 8 | 9, 8 |

After the third round three things both of them had stumbled over were put right: the second point springs back in full view (before, it looked finished and nobody knew why there was a third blow), the hen hops at the sparks and nobody loses sight of her as the straw catches fire, and at the hard rock both fists stay clear of his nose.

Told right without a word by everybody from the second round on; creepy to nobody; "for everybody", not for small children. Best, leave alone: the nest as the one thing that carries the whole story, the smith who does perfect work in his sleep with a hen on his hammer, the moustache. What they taught, for the next houses:

- A reason for every blow has to be SEEN: with half the iron behind a beard and only a slight kink left nobody knew why there was a third one. A shape that is not quite right is not seen on a phone, a movement is: so the iron springs back.
- In a scene about a sleeper every shut or squeezed eye reads as sleep. Surprise, pride and a grin need open eyes.
- A joke in words needs its picture at the very same moment: the bent iron right under his nose.
- What promises something has to keep it or go: a crate of dynamite beside flying sparks, a pale sack behind a white hen that looked like a giant egg.
- Whoever could notice something, notices it: the miner shrinks back from the fire, the cat on the roof raises its head.
- When it is the player's turn the game has to say so.

### Potions & Spells (30 December)

One sentence: whoever makes the potions has fallen asleep on their feet, the nose flat on the shop window, because nobody has been hurt for so long; the bell beside the door may ring as it likes, but at an "Ouch!" the eyes open, and before the miner can say a word he has a bottle in his mouth.

- **Down in the mine** (`ozHurt`, `ozTock`, `ozGem`, `ozStung`): after a fight that hurt him (he has less than half of his health left; with every fight he wins the measure gets easier, up to 85 of 100, so a very good player gets his bump as well) the gem he has won flies up, he looks after it, it comes down on his cap, he catches it as it hops off, and then a bump pushes the cap up from below (`M.bmp`). After a lost fight he wakes with the bump. No dead end and no hurry: he digs, climbs and fights with it as always.
- **Up in the lift:** "My, how you have grown!" and "Next door they have something for bumps. If anybody is awake!" (When his pickaxe is bent as well, the lift man speaks of that; both houses stay possible, and the way he walks decides which comes first.)
- **At the shop** (`OZ`, in the same block as the Forge, from `/*SLEEP*/` to `/*SLEEPEND*/`): the bell hangs just high enough that he has always passed under it. With the bump he runs into it, from either side; in a roll he goes under it. The bell rings for a second and the sleeper sleeps on, the breath comes and goes on the pane. "Ouch!": one eye, the other eye, the head goes back, the nose sticks to the glass, grows long and pops off. A look at the bump, down under the sill, up again with a red bottle; a hand pushes the window up, an arm puts the bottle to his mouth, he takes it himself and drinks. The red rises in his face, the bump holds out for a moment and gives way, the cap comes down. The empty bottle fills up again in his hand, and what it is for one is told: "Keep it! Good for bumps and bites." 8 seconds; a touch makes it go faster.
- **What stays:** the window is open from now on, and two eyes follow him past it. The Tonic hangs on his belt for everybody to see; in a fight it is missing once he has drunk it, and after the first such fight he finds it full again and says so. The house has its door, and nothing is given to him twice.
- Link: `start/?go=bump` (up in the lift with the bump). Test: `node start/tools/potions.js`.
- v2 and V3 by themselves know nothing of it.

**What strangers said** (new people each time, strips of pictures without a word; out of 10):

| | understood without a word | drawing | fun |
|---|---|---|---|
| first round (three) | 7, 7, 7 | 7, 8, 7 | 7, 7, 7 |
| second round (three) | 8, 8, 8 | 8, 8, 8 | 7, 8, 8 |
| third round (two), after which the last things were put right | 8, 8 | 8, 8 | 8, 7 |

Creepy to nobody, "for everybody". Best, leave alone: the bump as the one thing that causes everything that follows; "My, how you have grown!" word for word; the red that rises like juice in a glass until the cap drops. What they taught, for the next houses:

- A cause has to be SEEN and nothing may lie over it: with a "+1 Glowcap" in front of the falling gem nobody knew where the bump came from. What hits him comes first, everything else that he has won a moment later.
- A joke about something that does NOT work needs a second of its own: with the bell and the "Ouch!" .4 seconds apart the bell seemed to have woken the sleeper.
- What is at somebody's mouth needs a hand that holds it and a mouth one can see.
- Glass is only seen when it shines, when something sticks to it or when it moves.
- A small thing in a small window needs one clear movement, straight at us, with nothing crossing the face, held for a good quarter of a second. The nose that was pulled away sideways read as a hand rubbing the eyes; pulled straight back everybody sees a long nose.
- Words and picture have to say the same thing: "full again after every fight" while the bottle fills up in his hand, without a fight, was the one sentence all three of them stumbled over. And words are for what the picture can't show: that the bottle fills up again one sees, what it is good for one doesn't.
- Two gloves of one colour at one place are one muddle: the hand that gives holds the foot of the bottle, the hand that takes comes from below, and both are on it for a quarter of a second.
- What sets everything off must not play on top of a lettering, and a bell has to be seen ringing (two short bows of sound on the side where the clapper strikes), until just before the "Ouch!".
- A bubble that cuts off a hen's head is seen by everybody.

### The Museum (30 December)

One sentence: the director has fallen asleep on his feet on an empty stand, white with his own plaster dust, so that everybody takes him for a statue; the first odd old thing the miner brings up clinks on his back at every step, and that is the one sound the sleeper cannot resist: he leaps after it with his eyes shut until it touches his nose, and sneezes.

- **Before that** (`MZS`): a white statue with a sparrow on its bald head stands beside the Museum, a pail of plaster at its foot; windows and lamps are dark, the house has no Enter button. The first time the miner stops near it without a find he puts his head back: "Fine statue. Could do with a dusting." A knock on it gives dust, and wakes nobody.
- **Up in the lift** he holds his first find up by its cord, it swings against the cage and clinks: "You rattle so loud, you could wake a statue." In the valley it hangs from the pickaxe on his back. (While his pickaxe is bent or he has the bump it stays on his belt and is quiet, and for 45 seconds after another house has woken as well: one house at a time.)
- **At the stand:** only once he has passed does the statue start, bend its knees and leap after him, nose first, in full view behind him. It works from both sides, walking, rolling, and wherever he stops; whoever runs on is followed as far as the plot goes, and then the sleeper hops home.
- **The scene** (`MZ`, its moments in `MZQ`): the thing knocks twice against the nose, his own white goes up it with a long breath, he leans far back, and the sneeze throws him forward. One cloud, and when it is gone the director stands there in colour and the miner is white, the sparrow on his cap. A white arm out of the cloud has caught the thing. He shakes himself clean. "Oh! A Toad in a Jar!" The director has it, presses it into the plaster in his pail, gives it back; the miner throws it over his shoulder onto the pickaxe as if it were nothing, and the director reaches after it with both hands.
- **From here on the miner is the player's again** (`mzOn()` is false, 7.2 seconds after the scene began; a touch makes it go faster): he may stay and watch, or go. The director goes on by himself: he turns the pail so that one sees the hollow, fills it with a handful of white, turns it over onto his own stand, two knocks, up; a white block, he taps it with his knuckles, it cracks, and there stands a white copy, on which the sparrow settles. "There. Now it can't get lost." Then he passes in front of the miner, climbs his own steps, opens his door and makes light, and only now does the Museum have its Enter button. Whoever walks off in the middle of it loses nothing: when he comes back the copy stands there and the house is open.
- **What stays:** stand, copy, sparrow and a few crumbs. The Museum is the ordinary Museum from then on. The thing hangs on the pickaxe until the next door he goes through, then on his belt.
- Link: `start/?go=clink` (up in the lift with the first find). Test: `node start/tools/museum.js`.
- v2 and V3 by themselves know nothing of it. One thing changed for all three: the valley's hens stand nearer to us than he walks, so he passes behind them.

**What strangers said.** Four readers chose this story out of three before a line was drawn (all four the same one). Then new people each time, strips of pictures without a word; out of 10:

| | understood without a word | drawing | fun |
|---|---|---|---|
| first round (three) | 7, 7, 7 | 8, 8, 8 | 8, 8, 8 |
| second round (three) | 8, 7, 7 | 8, 8, 8 | 8, 8, 8 |
| third round (three) | 7, 7, 8 | 8, 8, 8 | 8, 8, 8 |
| fourth round (two) | 8, 7 | 8, 8 | 8, 8 |
| fifth round (two), after which the last things were put right | 8, 8 | 8, 8 | 8, 8 |

Creepy to nobody, "a great-looking game for everybody". Best in every round, leave alone: the sneeze that swaps the two, the hand out of the cloud, the sparrow that always sits on whatever is the statue. Still open: that the whole village has fallen asleep is not seen, nor why he stands there white, nor that only OLD things reach him; and in front of the statue it is crowded (trainer, wheel, hen). What they taught, for the next houses:

- What a whole scene leads to (here the door) has to stand free of the main figure.
- The payoff needs more time than the preparations, and a mould has to be filled before a solid thing can come out of it.
- As soon as the player's own part is over he has to be free. Everything after that is a thing he may watch, never one he has to wait for.
- The strongest pose of a movement has to be seen before anything covers it: a sneeze needs its snap before the cloud, a leap its crouch and its push.
- Whoever sets off lets his words end first, and passes in front of the main figure.
- A thing that changes hands needs half a second alone in clean air.
- An Enter button that comes before the door is open spoils the opening of the door.

### The Vault (30 December)

One sentence: a crow that has its nest on the cap of the sleeping keeper steals the miner's find and carries it home, the thing dangles against the sleeper's nose, and the keeper does his duty without waking up: he takes it from both of them, locks it into the Vault beside his lunch and sits down again; only when the miner's own hand turns his wheel does he wake, and calls him a thief.

- **Before that** (`VAC`, `vaKeep`): the keeper sits asleep on a stool beside his round iron door, snoring, a z over him with every breath, his moustache rising and falling, and on his cap sits a crow in a nest of twigs with a spoon and a brass ring in it. No Enter button. Who comes by without a find hears about a guard who sleeps on guard; a touch shakes him, and wakes nobody.
- **The theft:** when the miner comes up with a find on his pickaxe the crow sits on the beam of the lift house and looks down on it. It strikes as he sets off (with the Museum still asleep only when he goes left: right is the Museum, left the crow, so his way decides which of the two comes first). It takes half a second, and a held arrow is never dropped. "Hey! Give that back!" It flees before him, always in the picture, over the FORGE sign and on, and home to its nest. Whoever turns back or goes down again loses nothing: it waits for him there.
- **The catch** (`VA.k==='c'`, its moments in `VQC`): the thing swings twice against the sleeper's nose; the miner reaches for it, and the sleeper's hand is quicker and shuts round the string. Two tugs, the crow lets go. The miner pulls too, the string is taut between them, the sleeper pulls it back and hugs it. He slides off his stool and walks straight into the miner, who lands on his seat: that is why he can only look on while the sleeper opens the door as thick as a man, hangs the thing on the hook beside a bitten slice of bread, goes home and pushes. He scrambles up, and the door slams right before his fingers. **7.6 seconds after the catch began the miner is the player's again.** "He locked it up. In his sleep!", and the crow pecks at the iron.
- **His hand on the wheel** ("Open the door", `VQO`): it creaks and clicks, and that is what wakes the keeper: eyes first, then one leap onto the step, the nest flies off his cap and lands on the stool. "Stop, thief!" The miner starts back, spreads his arms, hops and points up: there sits the crow on the golden key of the tower. "Oh. The crow?" He opens, and sees what hangs there: "A Toad in a Jar? Next to my lunch?" A moment later: "Yours? Carry it, or leave it?", and only with that question come the two buttons (`VQW`).
- **The choice** says what each answer gives before it is pressed: "Carry it", what the thing does in a few words (`VRL`) and "Lose a fight, lose it."; "Leave it", "It is safe here. It can't help you." Carried, he throws it over his shoulder onto the pickaxe, the crow leans down for it, "Shoo!", and "Hang on to it! Whoever beats you takes it." Left behind, he waves it goodbye while the door closes, and the crow scolds from its key. Whoever walks away from the question has left it there. Then the Vault has its Enter button and is the ordinary Vault.
- Not together with others: while his pickaxe is bent, he has the bump, or for 45 seconds after another house has woken, the find stays on his belt and the crow at home.
- Link: `start/?go=crow` (the Museum is awake already; he comes up in the lift with a find). Test: `node start/tools/vault.js`.
- v2 and V3 by themselves know nothing of it. The crow's voice (`caw`) is a real one.

**What strangers said.** Four readers chose the story out of three before a line was drawn (three of them this one; the best joke of the runner-up, the lunch in the big Vault, went into it). Then new people each time, strips of pictures; out of 10:

| | understood | drawing | fun |
|---|---|---|---|
| first round (three) | 7, 6.5, 6 | 8, 8.5, 8 | 7, 7, 6 |
| second round (three) | 7, 7, 6 | 8, 8, 8 | 7, 7, 7 |
| third round (two) | 7, 7 | 8, 7.5 | 7, 6.5 |
| fourth round (two), after which the last three things were put right: he reaches instead of shaking a fist, he is knocked down instead of standing by, the buttons come with the question | 7, 7 | 8, 8 | 8, 7 |

Creepy to nobody; "simply a good-looking game". Best in every round, leave alone: that he does it all perfectly in his sleep and then calls the owner a thief, the crow on the golden key, the nest that flies onto the stool, the lunch, the toss over the shoulder, two short lines on each button. Still open: the keeper and the miner are built alike (the keeper's own shape is for Daniel to see as a picture first), and the miner has one face for most of it. What they taught, for the next houses:

- Somebody whose thing hangs within reach has to be seen to try, and to fail for a reason one can see.
- A line about somebody far away needs a hand that points there, with free air round it, and a face that looks there.
- Whoever carries a thing off needs a reason to go just there (the nest).
- Sleep has to be staged: a z that goes along with him, a snore, a slack brow. Shut eyes alone are not enough once he walks.
- Hanging a thing up is done from beside, with the hand under it, or the head covers the one deed the house exists for.
- What wakes somebody has to be alone in the picture for that moment.
- Both answers to a question need something to happen, or one of them feels like the wrong one.
- A figure that could step in and doesn't looks switched off: give him a reason one can see (he sits on the ground).
- A raised fist in front of a wheel reads as a knock on it.
- A question and its buttons come together.
- A scene that lasts half a second must not drop a held arrow (found by the test with real touches, not by any film).

### The Training Hall (30 December, waits for Daniel's word on the new trainer)

One sentence: **the log in the yard knocks the miner down however hard he strikes it, because an old champion who has fallen asleep with his flat hand held out stops it; once the miner stands with his boots apart the log no longer moves him, and the same blow on the same hand sends the old man sliding along his own door and pulls it open.** Same log, same hand, same blow: only his feet have changed, and the player has changed them.

**Where it is to be seen:** only at `start/?go=log`, until Daniel has said yes to the new trainer (his picture was shown on 30 December). `M.trn` is the switch: without it the old trainer stands in the yard and the Training Hall is open from the beginning, in Start as well. When he says yes: `train:1` into `M.slp` and `trn:1` into `freshMeta`, and the new trainer into v2 and V3 too.

- **Before that:** he sits on a broken piece of the main beam before his red door, head back, snoring, and holds out one bandaged hand as one does for a pupil's blows; a forked stick holds the arm up. No Enter button. The house wakes once the miner has won a fight (or the potion shop is awake), and not while his pickaxe is bent, he has the bump or a find on his pickaxe. The lift man then says "Go and hit something that can't hit back."
- **"Hit the log"** (or a tap on it): 110 over the log, as in a fight; it goes over and comes back, and he sits on the ground.
- **"Harder!":** 160; the log stops dead in the sleeper's hand. One more snore, then one eye opens, one finger pushes, and the miner is down again, his cap over his eyes. The old man catches the log, points: "Feet."
- **No button now:** the two walking arrows show a boot each, and are his two boots. Each press puts one out with a thud, and that arrow stays pressed down. "Apart." comes after a moment, and after five seconds a button "Feet apart" for whoever finds nothing. An arrow that is held walks him off, as always.
- **The same push:** he stays on his feet. "Better." Health 1,000 becomes 1,140, over his own head.
- **"Hit it!":** 176. The hand holds, but the old man goes: he catches the handle of the door, is dragged off on his beam, the stick falls over, and the door rolls on by itself to its stop. The log comes back, and the miner stands that too. "Good!", Strength 110 becomes 121, "In here." The miner is the player's again 2.95 seconds after that press.
- What he has won is two levels each of Endurance and Strength, his for good.

All names with `kr…`/`KR…`; `TRM` is the drawing of the trainer (`TRM.draw(x,y,s,{_P:pose,face,t})`, poses in `KRP`), `KRQ` holds the moments of the four parts, `krPose` what he does, `krMine` what the miner does, `krDoor` the door that really rolls and `krRoom` what stands behind it, `krBoots` the arrows, `krHall` he inside his hall. Test: `node start/tools/train.js`.

**What strangers said.** Three stories, four readers; then two endings of the winner, three readers. Turned down: a log that flies through the door (the door faces us, the blow goes along the street, and the best toy of the yard would be gone), a trainer who limps round and puts the miner's back straight (the player only watches), "hands apart" as a sign (can't be seen from the side). Then new people each time, strips of pictures; out of 10:

| | understood | drawing | fun |
|---|---|---|---|
| first round (three) | 7.5, 7, 7 | 8, 8, 8 | 6.5, 7, 7 |
| second round (three) | 7, 7, 7 | 8, 8, 8 | 7, 7, 6 |
| third round (two), after which the last six things were put right | 8, 7.5 | 8, 8 | 7, 7 |

Creepy to nobody. Leave alone: the log that always comes back, the hand held up in his sleep and the long pause before one eye opens, the single finger, one word at a time, the same push twice, his own blow that opens the house. What they taught:

- What the player has won stands over his own head; over the log it reads as the health of the log. Old number, then new number: "+140" says nothing.
- An arm that stays up in sleep needs something that holds it.
- When a button does something else for a moment, its picture has to say so, and a press has to leave its mark on it.
- Two orders one after the other ("Again!", "In here.") contradict each other.
- The figure at the end of a movement has to be inside the picture: an upright phone shows 4.4 units.
- What opens a house must be seen to do it: first he slides, then the door rolls on out of his hand.
- The new thing one is to be curious about (the bucket behind the door) must not be covered by a hand or a bubble.

For later, inside the hall: his flat hand as the yardstick, which gives a hair, then a foot, and one day he sits down.

## The first thirty minutes, as they were drawn up on 26 December

This timeline was written for a game without the rigs, whose first region lies behind the great view. Up to the great view it stands as it is in `start/`. What follows after it in Start is the game of today, so the later lines are a store of ideas for how things arrive, not a list of what is built.

The times are for somebody who plays without hurry. Up to about 4:00 everybody sees the same, from there on what he does decides what comes first. One new thing at a time; the next one never comes because time is up, and what is only nice waits until the last new thing has been used.

| When | What happens | What is new | What one feels |
|---|---|---|---|
| 0:00 | A garden, an old man, a fence post that sticks out. A touch, and he hits it. It is in; he turns away, and it comes up again behind his back. Meanwhile somebody pulls his turnips down into the ground. | the blow | "Ha. Again!" |
| 0:15 | It comes back higher every time, in another way. In the end it is taller than he is, with the hen on top. | the big blow, held back | "Now I'll show it." |
| 0:25 | The post is gone, down a hole without end. Silence. The ground in front has broken off, one sees into the earth. Then it knocks from below, and light comes out of the hole. | the knock | the hair stands up a little, and one grins |
| 0:35 | He knocks, it answers in the same rhythm, and once more. Cracks full of light run through the ground. He can go on knocking, get up and look about the street, or look into the hole. | walking | "Who IS that?" |
| 1:00 | Something pulls him down like a turnip. He falls past old lost things, each of them rings as he bumps into it, and together they spell the name of the game; he is the only one who doesn't notice. The last one catches him: his own old pickaxe, stuck in the wall. It gives way too. | | "Oh no. Oh yes." |
| 1:20 | He comes down standing on it, it rams itself into the ground, quivers, tips over like a felled tree, and he rolls off it onto his feet. A place at last where he can go where he likes: an old gallery whose roof came down one night years ago. Behind the heap of stones there is light, and somebody with a saucepan on its head has just got away through the lowest hole. | walking, the roll, the pickaxe, all at once and with nobody explaining | curious |
| 1:30 | Whoever it is does on the other side whatever he does: walks along, stops, rolls, knocks back, and always once more. Every stone he strikes out shows a little more of what is behind it. | the wall that is struck from both sides | "It's copying me!" |
| 2:00 | The heap has had enough and comes down. Dust, and in the dust first only lights, a hundred windows. Then the hill they belong to, with a castle on top. Then the hill breathes. | the great view | wide eyes |
| 2:40 | A last stone falls: BONG. The snore stops in the middle of a breath. The windows go out in a wave, and one enormous eye opens in the dark, looks for what made the noise and finds him. It closes. The windows come back one by one. | the danger | cold |
| 3:30 | Ledges, ways up, ways down. | the jump | free |
| 4:30 | The first one who comes: a rat with a saucepan on its head. BONG. Under the pan is a nightcap. It yawns in the middle of its blow. | a fight; wait, roll, the big one | "It only wants to sleep!" |
| 6:00 | The kitchen under his own post: holes in ceiling, bowl and floor in one line, everybody looks up at him, then everybody looks down. | it wasn't them | the question grows |
| 8:00 | The first odd thing on his cord, and at once somebody to try it on. | a thing that changes how he plays | "What if I..." |
| 9:00 | He is beaten (most people, the first time by a Mole Brute). It puts his thing round its neck. He wakes up in a bed that is much too short, back to back with a rat. | the thief | "That is MINE." |
| 10:00 | Home in the bucket of the well. The first house wakes up: which one depends on what happened to him. | the street | warm |
| 11:00 to 20:00 | Down again, other rooms, the thief. The Washing: shadows on sheets, a small rat looks like a monster, each breath lifts the cloth. A second weapon out of somebody's hands. | one place that changes the fight; the first choice of what to carry | "Mine again." |
| 20:00 to 27:00 | A second house. A short cut opens from below. A page of an old journal says how somebody can be beaten. | a way of his own | he knows his way about |
| 27:00 | A long line of neighbours in pyjamas with candles, and at its end the nose he saw from far away in the first minutes, as big as a house. They all turn round and look at him. | how near he has come | a lump in the throat |

### The sleeper (26 December)

The first picture of the great view was a town of towers with a castle on top. From a little further away it was a Christmas tree. What came instead is no picture to look at but the reason for everything in the first region:

- The hill with the hundred windows **is somebody**: the King of the moles, as big as a hill, asleep with his chin on his paw. A whole village has been built on him over the years, and the castle on top is his crown.
- One sees it in this order: lights in golden clouds; a castle that stands on them; the hill under it, full of houses; and when the hill breathes out for the first time it blows the last clouds from its own face, and the castle is a crown. On an upright phone the picture opens once more at that moment, so that crown, nose and kettle are in it together.
- Under his nose the village cooks soup in a kettle as big as a house, day and night. As long as he smells it he sleeps. That is where the turnips go. When he breathes in, the steam goes up his nose; when he breathes out, it is blown away.
- So the neighbours below knocked with a broom because somebody up there was hammering: be quiet! They walk in nightcaps because he snores and nobody has slept for years, and nobody dares wake him. It was them, and then again it wasn't: the knock that answers in his own rhythm comes from further down, and they all look at the floor.
- It is never a rule of the game (no noise meter, nothing one must not do). It is what everybody down there does, and one day he will wake: the crown tears the ceiling open, daylight and cabbages fall in, and the village slides off his back.

**Open for Daniel:** could he be the boss with the two yellow eyes in the dark?

### What strangers said about it

Three people each time who had never seen anything of the game, out of 10.

| | drawing | motion | fun | clear | "I'd go on" |
|---|---|---|---|---|---|
| The first minute, first round (four people) | 6 to 6.5 | 5.5 to 6.5 | 7 to 7.5 | 7 to 8 | 7 to 8 |
| second round | 7, 7, 6.5 | 6.5, 6, 6 | 7, 8, 7 | 8, 8, 8 | 8, 8, 8 |
| third round (two answers) | 7.5, 6.5 | 7, 6 | 7.5, 7.5 | 8, 7.5 | 8, 8 |
| The fall, first version | 6.5, 6, 6.5 | 5.5, 5, 4.5 | 6.5, 6, 6 | 8, 7, 8 | 7, 7, 7 |
| second version | 7, 7, 6.5 | 7, 6.5, 7 | 7, 7, 6.5 | 7, 7, 7.5 | 7, 8, 8 |
| The whole way down: fall, gallery, wall, great view (three people, 26 December) | 7, 7, 7 | 6, 6.5, 5.5 | 7, 7, 7 | 6, 7, 7 | 7, 8, 8 |

**The way down, second round** (three new people, the old and the new film side by side without a word which is which, in changing order): all three took the new one in all four moments. How natural it looks, old / new: the fall into the gallery 5, 5, 5 / 7, 7, 6; the wall that comes down 3, 3, 4 / 7, 6.5, 6; the blows 5, 5, 6 / 6, 6.5, 7; the name of the game 6, 6, 6 / 7, 6.5, 6. Nothing about it was creepy to any of them. What they still missed is in as well by now: a heap of stones that stays, stones that let go one after another, dust that settles as one, a miner who braces himself against it, and the picture near him and the rat for as long as the two stare at each other. Left as it is: the wind-up of the blow (it is the very blow of the fights), and that his I in DEEPSHIFT is a small one.

**Which giant** (four people, today's painting and two new ones, 26 December): all four took the same one, the animal with the dark violet back and the face in the light of the fire: "the only one that is an animal first and a joke second". Beauty 7.5, 7.5, 8, 8 (today's: 4, 4, 4.5, 4), awe 7.5, 7.5, 8, 8 (3, 4, 4, 4), childish 3, 3, 3, 3 (8, 8, 8, 8). What all four wanted better: the mouth shut and a narrow jaw, a smaller eye without a ring round it, a calm back with the lights gathered round the houses and dark fur between them, one way that leads from the ground to the door of the castle, a clear paw. And next to The Long Evening it still lost: "one light, long shadows and plenty of rest" against "a hundred small equal lights before an even gradient".

**The great view, painted anew** (three new people, the old and the new film side by side in changing order, 26 December): all three took the new one. Old / new: beauty 5, 5, 5 / 8, 8, 7.5; awe 4, 4, 4.5 / 8, 8, 8; clear 5, 6, 6 / 8, 8.5, 8; childish 7, 7, 6.5 / 3.5, 4, 3.5; creepy 3, 2, 2.5 / 1.5, 2, 1.5; The Long Evening beside it 8.5, 8, 8. "That order, castle, then village, then eye, then nose, is the best thing here." What they wanted better is in as well by now: crown, nose and kettle in one picture on a phone, clouds that are drawn and not blurred, no wait before an empty fog, a ladle that comes flying from somewhere, a crown that is lit by the fire and has sunk into his fur, one plain shade under the stones. Still open: his reaction from behind could be larger, and nothing answers at the kettle yet; both belong to the moment of danger. As players all three would go to the kettle first, two would tap the claw to see whether it wakes, and all three would try the stairs up to the castle.

What they liked best and what has to stay: the pole of everything somebody down there owns, "now he is the post", the hen that pecks the cap, the core that lands on his hat, the silence after the fall, that he hammers himself into the ground, the things he bumps into that spell the name while he is the only one who hasn't noticed. Nobody called it a game for small children ("the jokes are dry"); only the very first look "could be any kids' app". What they warned of: "if another little film comes now, I get impatient". That is why he has his buttons a second after he has landed.

**What the three who saw the whole way down want better** (how bad it is out of 5; they watched it with the miner drawn anew, who is gone since, so what they said about his looks counts for nothing). Needed? The fall and the view yes from all three; the wall "a curtain", "a door with six knocks". Best of all: the junk that spells the name, and the view that changes its meaning twice, castle and then crown.

1. **(done, 26 December)** The wall falls without weight (4, 4, 4): the stones drift apart evenly, none of them touches or lands on another, the floor is swept clean, and he neither ducks nor steps back.
2. **(done)** Whoever wears the saucepan has its only entrance behind the post, at the edge, in the dark, for less than a second (4, 4, 3). It wants light and one full second in which the two stare at each other; then it runs.
3. **(done)** The change from the shaft into the gallery (4, 4, 4): a cross-fade with two miners in it and a straight dark bar, the light from below is gone at once, and his lamp is out from there on (3).
4. **(done)** The giant is two drawings (4, 4): a dark red-brown head cut out on a pale hill. One animal: the same fur and light from the cheek over the neck to the shoulder, windows in that fur; the closed eye clearer, no glossy clown nose, no two square teeth, the breath of a mountain that one really sees.
5. **(done)** Windows in the haze hang there like stickers with outlines (4, 3): mist lets light through, not lines, and things come out of it one after another, not all at one rate.
6. **(done)** The picture's edge (3, 3, 3): on an upright phone the nose is cut off for two seconds, on a wide screen the crown's towers while he walks.
7. **(done, still small)** From behind he is a skittle for three to six seconds (4): his head should go slowly back as the towers come out, until the cap slips, the pick sinks, half a step back.
8. **(done)** The blow at the wall (3, 3): the arm works and the back hardly does, and in the end he strikes empty air a man's width from the next stone.
9. **(done with the moment of danger: he catches it and takes it along)** All three are annoyed that he walks right over the ladle and nothing happens; all three want to strike the kettle and find a way up.
10. **(done)** The name of the game (3): the whole picture is small, its lower half dark, and the F, a grey pipe on black, is not read.
11. **(done)** The shaft of light on the ground reads as a mound (3), dust as popcorn (3, 3), the flames under the kettle as orange paper that lights nothing, the same even line of light round every stone as an effect that is switched on, the claw marks as one stamp. Dull: bobbing on the pickaxe for a second and a half, six times the same blow.

**The other characters of today's game** (three strangers, drawing / motion, the weakest first): vault keeper 5, 5, 5 / 2.5, 3, 3.5; young worker 5.5, 6, 5 / 2.5, 3, 2.5; trainer 6, 6, 5.5 / 2.5, 3, 2.5; Tub Mole 4.5, 4, 4.5 / 5.5, 4, 4; lift man 8, 8, 7 / 3, 3, 3; cat 7, 7, 7 / 4, 5, 4; potion maker 7, 8, 7.5 / 3, 5, 4; Mole King 6, 6, 7 / 5.5, 5, 5.5; hen 6.5, 6, 6.5 / 6.5, 6, 6; shovel rat 6.5, 6, 6.5 / 7, 7, 7.5; cheese rat 7.5, 7, 7 / 7, 6, 6; rat 7.5, 7, 7 / 7.5, 7, 6.5; mole of the street 7.5, 7, 7.5 / 7, 7, 7.5; Shiver Mole 8, 7, 7.5 / 7.5, 6, 7.5; smith 8, 8, 8 / 6.5, 7, 7. In one of them's words: "Where somebody hits, jumps or sneezes this is real animation; where somebody only stands and talks it is cardboard." So each of them gets a body, hands and a habit of his own when V3 needs him, the trainer first.

Before anything of it counts as done, three people who know nothing play it with a diary (one line for every new thing, with its minute). If the lines crowd in one place or stop in another, the order changes, not the drawings.

## What makes no sense yet in the opening (26 December)

Daniel, 26 December 2026, about 14:40 UTC: "all the animations have to not just look good but also make sense." Six people who had never seen the game watched the whole opening as strips of pictures, without a word of explanation, and said what happens and why. This is what they could not explain, or explained in another way than it is meant (how bad it is from 1 to 5, and how many said it). What is repaired is struck off here.

**The garden** (repaired 30 December; two rounds of strangers after it, three and then two of them: sense 7.5 and 7.5 of 10, drawing 8.5, fun 8.5, nobody finds it creepy or childish)
- *Why he hammers:* the post stands higher than its neighbours; three blows bring it level, he sights along the tops, nods and turns away. Only when it comes up behind his back does he drive it into the ground.
- *The sun* follows what happens, never the instant of a blow: it rises with the post that creeps up, and it sets while he sits stuck in the ground. There he nods off and the hen with him; three knocks from below wake him and lift him by a hand each, the fourth throws him out on a clod of earth.
- *The tall post* gives by a hand under each blow and comes straight back: somebody holds against it. Its two neighbours twitch.
- *The great blow:* the mallet tears at the branch, so the apple falls at the first bump from below; a slab of the path tips under him like a see-saw and throws him up; the bank breaks through the thieves' tunnels and slides toward the hole.
- *His lamp* shines down to the first stones, flickers, dies and smokes; two more knocks on it are in vain, so he knocks on the ground.
- *The answer from below* is seen before anybody jumps: a light at the bottom, the blow runs up the walls and shakes stones loose, dust shoots out of the hole, and only then he and the hen start. Then he listens, a hand behind his ear.
- *The umbrella's crook* takes hold of his boot and pulls him through; below he holds himself with his back against one wall and both boots against the other, slips twice, and his own cap is the last straw.
- Left as it is on purpose (one voice each): the hand behind his ear is half hidden by his cap; the post meets his face before it carries him up; the hammered-down neighbours have no explanation of their own.

**The fall** (repaired 30 December; three rounds of strangers, three and twice two of them: sense 6.5 to 7.5 of 10, drawing 8.5 to 9, fun 8 to 8.5, nobody finds it creepy; "best idea of the whole intro": that the things are the name of the game and he is one of its letters)
- *The things ARE the pole.* What had come up through the hole (broom, stocking, half a wheel, coat rack, stool …) comes apart on its way down and wedges itself, all of it tied with one and the same pale twine. The shaft under the garden is the narrow slot with grey stones one knows from there; only below it does it open.
- *The title is a poster with the evening garden on top of it.* It is dark because the hen has sat down on the hole. He looks up, his lamp shines at her from below, she jumps up, the day falls in and runs down the letters one after another. She pecks at the core of the apple, it falls past every letter (the picture goes along with it), taps him on the cap, and that is too much for the pipe he stands on: it bends, he slides off, it springs back.
- *Two lights, two causes.* Pale day from above, for as long as nothing lies on the hole (his cap, then the hen). Warm light from below: the lantern of the rat that lives there. It goes down together with the umbrella, sways when somebody comes along with it, throws the rat's own shadow on the wall (saucepan with its long handle, ladle), and it falls over, goes out and smokes when he lands beside it.
- *Why he falls each time:* his weight tips every thing; the pipe has had enough; he looks after the shadow and pulls at the pickaxe twice; the boards are the broken ones the pole has come through; he looks after the rat that runs, leans, and over he goes.
- Left as it is on purpose: the last board that comes sailing after him; that the worm is a worm; that he holds himself in the hole with his back and boots, which one sees better large than small.

**Landing, wall, great view** (repaired 30 December; two rounds of two strangers: sense 7 to 7.5 of 10, drawing 9, fun 7 to 8.5; then two others who saw the new strips: 6, drawing 8, fun 7, because then the last big question stood alone, see "Why he leaves and why he comes back")
- *What has pushed and pulled him:* a lever, a long plank over a stone with a tin cup at its short end. The handle of his pickaxe comes down in the cup, the plank throws the rat up, its pan flies off and lands on its head again.
- *The roof of boards* has the gap the pole has made, its boards bent upwards; he breaks what is left. *The lantern* hangs on a nail, swings, falls, goes out and smokes, so the light behind the wall becomes the way.
- *The rat* bangs its pan twice against the stone before it gets through the gap. He looks after it, leans, tips over with the pickaxe and rolls against the wall; that bump shakes the stone loose which drops into the gap, and it puts out the lamp on his cap.
- *Blow and stone:* the point lands where the stone breaks. Each stone leaves three lumps. The rat's ladle pokes through the gap; when its stone goes, the rat lets go of it, and it falls down on his side.
- *The wall:* the stones that come down burst into lumps, a heap of blocks and a bank of rubble stay. The last one lands on the end of the ladle's handle.
- *The steam* streams from the first moment to one place on the right, before one sees that a nose is there. *The village has heard the crash:* its windows light up one after another. *The rat* runs to its kettle and looks out from behind it.
- Left as it is: the rows of the clouds are rather regular; he walks past in front of the heap; on a very wide screen the gallery's floor ends at the left in a straight corner.

### Why he leaves and why he comes back (30 December)

Two readers of the page (`ON_PAPER.md`) and two strangers before the pictures asked the same: he finds the thief, his turnips and a whole village on a sleeping giant, and goes home; and a minute later he wants to dig his way back down, although there is a hole in his garden. One chain of causes answers all of it, and it brings the moment of danger that Daniel missed down there:

1. **The old shaft falls in** where he stood a moment ago (`7_shaft.js`): crumbs on his cap, he looks up, throws himself aside. No way back up, only on, toward the light. A board with an arrow says LIFT and points at the wall.
2. **The last stone throws the ladle up, he catches it** and sticks it into his belt: my turnips, your ladle.
3. **The soup burns** (`7_wake.js`): nobody has stirred it since the pole broke. The steam turns into black smoke, the snoring stops, a little mole looks up, blows out its lantern and runs home, the windows go dark one after another, and **one eye opens** and looks at him.
4. **He tries to give the ladle back, twice.** He holds it up to the cook; the giant catches his breath, and everybody freezes. From the cage he pushes it out between the bars, the rat bites on to it, and the cage doesn't stop: it lifts the rat off its feet, over its own boiling soup, so he can't let go of it now. **The giant sneezes.** That tears the two apart, and the shaft falls in below the cage. The rat stirs with its pan, which only half helps: the eye gets heavy and doesn't shut.
5. **In the lift house** he says what he has in his hand, and the lift man understands why the mine was closed. He digs his way down, floor by floor, the ladle in his belt, and the lift follows him with turnips for the pot.

Seen by strangers in seven rounds (table in `ON_PAPER.md`); the last two who watched it without a word gave 7 of 10 for sense, 8.5 and 9 for the drawing, 8 for the fun, and asked for three things, which are in: why the ladle doesn't leave the cage, his face while the soup burns, a sneeze that takes its time. The best of it for all of them: the castle that turns out to be a crown, and the lights that go out before the one eye opens.

- Rules it keeps: nothing can fail, there is no meter and no text; everything is understood without sound; the cage never comes before the eye is open.
- Left as it is: the second lean over the edge; the ladle is hidden behind the post in the first moment after the landing; the last stone that flips the ladle is a stroke of luck; in the cage one sees more of his cap than of his face; on a phone on its side he has to take one step into the cage himself.

## Every single picture of it (30 December, evening)

Daniel, about 19:00 UTC: "ואתה תעבור על כל ממש פריים, לראות שהכל נראה שם הגיוני". So the whole opening was filmed at 60 pictures a second on an upright phone (390x844, somebody who plays the usual way), 6,275 pictures on 82 sheets. I went through all of them in order, and nine people who had never seen the game went through the same sheets, each a part. What they and I found was enlarged and looked at picture by picture, then repaired and filmed again. On a phone on its side only the falling wall was gone through picture by picture; of the way into the gallery and of the ride in the cage I looked at strips. How it is done stands in `CLAUDE.md` under "Every single frame".

What was wrong and is right now, though strangers had judged it in seven rounds from strips of chosen moments:

- **In the garden:** he stands up straight before he turns, and then his back comes past; the mallet is behind him all the way when he puts it down or picks it up; he sinks into the ground instead of being in it at once; the hen turns, opens her wings before she lands and leaves the post before the big blow meets it; the slab under his boots lifts from flat; the core and the crook of the umbrella come up from below the picture; he drops into the hole and doesn't change into a head; his cap keeps its colour as it falls in.
- **In the fall:** a torn string springs back from its middle; each letter takes five pictures to light up; the picture sets off gently; the beam of his lamp turns with his head.
- **In the gallery:** the lantern's glass flickers with its light; his head doesn't jerk before he throws himself aside; stones come out of the dark of the shaft and aren't there all at once; **the blow that takes the third stone out brings the wall down** (before, one more blow at nothing was needed); a split stone topples over and goes to pieces instead of sinking into the ground.
- **In the view and the lift:** the little mole climbs up from behind the paw and goes back there; the night comes slowly; **the kettle stays as solid as it is when the cage with its lamp hangs before it** (it used to melt away and come back); the stones of the sneeze fall clear of the giant's nose and of the cage; the plates of the game come in with the light of the lift house.

Wanted, and left: the lamp that fails twice before it goes out, the hanging in the air before the big blow (the game waits for the finger there), the sky that follows the post.

**What must stay exactly as it is, said by all six:** the post that creeps up while his eyes are shut, the nap on the stump, one down and two up, he is driven in like a nail and his hole stays, the hen on the tall post, apple down, core up, nose, hen, the pole of household things, he plugs the hole ("now he is the post"), the cap as a lid, the hen that pecks at the lamp, the last straw, his weight that turns the things into letters, the rung that stays broken, how he tugs at the pickaxe he stands on, the pan that jumps, plank and pan and rat and how he leans, tips and rolls to the wall, the bottom stones that go first, the castle that turns out to be a crown, the steam that goes with the giant's breath.

**Repaired already:** he really wedges himself between the walls of the hole; his cap leaves his head later; the hen has had enough after blow upon blow.

## The King goes, and the lanterns begin to breathe (30 December)

Its page is C2, S2 and S3, in `ON_PAPER.md`. Seven rounds of readers before it was built, then every picture of it from both sides and on a phone on its side, then two rounds of people who don't know the game (sense 6, 6.5, 6.5, then 6.5 and 7 of 10; the second time all of them told the story right).

- **What they did not understand the first time and what became of it:** the skulls on the sign turned into "Floor 6" by themselves → a plank is nailed over the line, and his digging shakes it loose. He got up like a roly-poly toy → a first try that fails, then he heaves himself up, and pants before it. His paw looked as if he held it out for a handshake → he steps back while he rises. The crown went under and came up again → it goes down with his head as far as the earth over him and rides on from there. "That's him, breathing" → everybody took it for the King; now the line says who it is not and who it is. The miner stood there like a statue → he hops back, looks up, bends over, starts at the block of ore, reads the sign and is pleased. The far eye of a mole that turns round hung in the air beside its head for a picture → it stays on the head (every mole).
- **Left as it is:** what he drops floats to the miner by itself, as everywhere in v2 (in V3 he picks things up); the tuning fork, jar or whatever relic it is gets its name a moment later, in the miner's own words.
- Only a game that began with the opening breathes (`M.ldl`); the King leaves the same way in every version.

## The giant nearly sneezes (31 December)

Its page is C2, S4 to S8, in `ON_PAPER.md`; the link is `start/?go=ah`, where one need not wait for it. Seven rounds of three people each who had never seen the game looked at three strips: a fight in which he sneezes, one in which the miner frightens him, and the same outside a fight. In the first round one of three guessed what it was about; in the last all three told the whole story by themselves (sense 8 8 8, 6 5 6 and 7 7 6 of 10): "If the miner bangs on the ground and shouts BOO at the right moment, the giant gets a fright and swallows the sneeze."

- **What they did not understand, and what became of it:**
  - Nobody knew whose "Ah" it was → the words come out of the way down, or stand at the edge of the picture on its side, and stay where they have begun; all the fine dust streams there, and so do the lanterns, the tag with the price and his beard.
  - The giant's start, a wave in the ground, the pickaxe and the shout all seemed to throw the animals over → there is one cause only: they brace themselves against the pull, it stops at once, they fall over backwards. He staggers as well.
  - A heavy blow far away from the giant that he is to have felt → one sees it run along the floor and in at the hole, and "Gulp!" comes out where the "Aaaah..." was.
  - What the blow was for → he shouts "BOO, giant!" (since 1 January "Wake up, cook!": the blow wakes the cook who has nodded off; readers of the page asked three times why one frightens a giant who has to stay asleep). One short shout explained what no picture could.
  - He looked on calmly → he turns round to the sound, leans against the pull harder and harder, is worried, and runs for it when the giant sneezes. The gust is faster.
  - A mole on its back looked like a cardboard figure that has been tipped over → it has a pose of its own (`BBACK`), rolls over its back on the ground, lies there with its paws in the air and rocks. This holds for every mole that is felled in any fight. A rat turns over close to the ground, tucked in, and its tail whips after it.
  - The bar and the numbers of a rat on its back stood over the mole behind it → they are where one sees it lie.
  - The block of ore fell out of nowhere → at first crumbs trickled from its place and he looked up at it; then both readers of a later round marked it once more (a reward that comes exactly once, for the maker's sake), and it is gone. That there is no gust is reward enough.
- **Then two people read only the page (6 and 6 of 10) and marked the same lines of his:** he spoke of the hiccups as if he had just found it out, though he had already shouted BOO; after a sneeze he knew at once that a fright helps; he heard the tired cook and never thought of the ladle in his own belt; "Hold it, then let go!" is not what somebody says to himself; and nothing led to "They think my pickaxe will wake him!". So he now says "It worked, just like with hiccups! One good fright and it's gone.", "A good fright cures my hiccups. Maybe his sneezes too?", "That's the cook, still stirring! Hold on, I've got your ladle!", "Too soft! I have to wind up longer." and "So that's why they go for me: they're afraid I'll wake the giant!"
- **Left as it is:** the first thing a press on the Strike button does is a quick blow, so there is always one before the big one; going on to strike somebody who lies on their back is "a bit mean", but it is what a chance in a fight is; the pickaxe stands over his cap for a moment without an arm in sight (that is his blow, everywhere).

## The last signs of the giant: the noses, the smoke, the bowls and the stones (31 December)

Their page is C2, S1 and S9 to S11, in `ON_PAPER.md`; the links are `start/?go=bowls` (floor 9: a mole and two rats with empty soup bowls recognise the ladle) and `start/?go=lid` (floor 10: the stones that lie on the way down). Two or three people who had never seen the game looked at both strips in every round, and two read only the page.

- **What they did not understand on floor 9, and what became of it:**
  - Why three animals that are about to strike suddenly don't → for three rounds the ladle knocked against the bottle at his belt as he spun round ("clink!"), and nobody ever saw what had made that sound. Now it is something one sees: the ladle flies out of his belt right before the mole's nose, flashes, and swings there to and fro; the nose follows it, the paw stays in the air and only then sinks.
  - The bowls looked like coins, slices of a log, or full of soup → they stand upright on the ground, bare wood inside with the marks of the turning.
  - Two recognitions, one after the other, and a second way past them with a price that was torn off → one recognition, one button, and floor 10 costs nothing.
  - The heavy mole flew through the air like a cardboard figure and slipped into the hole like a loaf of bread → then it let itself in backwards and sat fast with its belly, and that looked like a lift that sinks. There is a ladder, so it uses it: it turns its back on us and climbs down hand under hand. The rats dive.
  - The bowl disappeared behind the back of the climbing mole, and a paw came up from behind its head before it had turned (marked by both in the eighth round) → it turns first, beside the hole, and holds its head up, so one sees the bowl over it until it is gone.
- **And on floor 10:**
  - A man with a pickaxe who stands before stones and doesn't strike (marked by everybody, in three rounds) → he does, once, and hears where the pieces go: "clonk!". The reason is his own and one has seen it.
  - The mole waved its paws before the stone without touching it, then it scraped, then it pushed, although it knows who is below → it only pulls, out onto the gallery, both paws behind the stone's edge, and one sees the stone come, a hand's breadth. The next "Ah" draws it back in. (And still two of two read it as scratching, because of the scratches on the stone, the chips and the trembling → those are gone, the stone comes in slow heaves, more than half of it, and the one above it settles.)
  - After a sneeze that bowls over a grown man the heap looked as before → for a while the big stones flew up and landed wedged as before, which nobody believed. Now they rattle in their places, black smoke shoots out of every crack, and only the small loose ones fly off, for good. (In the eighth round both still saw nothing move → the rattle is twice as strong, the heap lies a little differently after each sneeze, what lies loose on the ground rolls away, and the smoke comes out of the whole heap instead of one point.)
  - The rat on top sat there for nothing → it shoves the loose stones over the edge, so that nothing more falls onto the cook, and as soon as the smoke turns black it turns round and gets down in time. When nothing is loose any more it comes down by itself; tugging at stones that don't move was marked by both.
  - The three looked on while he lifted his pickaxe over the heap, although they know what lies under it → the mole lets go of its stone and throws itself over the heap, too late.
  - "Whatever I break lands on the cook's head" could be solved by calling the cook away (the ninth round) → it is the kettle that lies under there, and the soup is all that keeps the giant asleep.
  - The turnips he speaks of were nowhere to be seen, and a crate that stays up in the lift house while the lift goes all the way down made no sense (tenth round) → the lift man has sent it down, it stands beside the lift, and he looks round at it. A gap through which a stone falls onto the kettle would do for a turnip, too → it shuts behind the stone. That the soup runs out needed a cause → every sneeze throws some of it out.
  - The eleventh round (readers only) marked almost nothing of floors 9 and 10 any more, only the end that comes after them; what was changed there stands in `ON_PAPER.md` over C3.
  - White slips of paper where the lanterns had been → a flame that has gone out leaves dusky glass; it comes back as a spark, a small flame, the whole one.
- **Found by looking at every single picture:** whoever pressed "Go down" while the mole sat in the hole was simply standing on the next floor, in the middle of digging. Now he waits until the hole is free. And the rats he overtook were down there before him; now they come down the ladder after him. With two daggers in his hands one of them vanished before he knocked; now it goes into his belt first.

## The end of the way down: the digging together, the giant's kitchen, the morning (31 December)

The page is S12 and C3 to C11 in `ON_PAPER.md`. Links: `start/?go=lid` (floor 9, and the way down beside him leads to the stones, then on to the end) and `start/?go=cook` (straight into the kitchen, and on to the morning in the garden). It belongs to every game that began with the opening, so to V3 as well. Tests: `cook.js`, `away.js`.

**In a few sentences:** the mole pulls the stones out of the hole and the miner splits them, one after another, with the held blow of a fight. The last one is round and sits in the hole like a cork, and a sneeze of the giant is what gets it out: the one time one lets the "Ah" come. With the sneeze the last of the soup is gone too, and the giant begins to wake. Down in the kitchen the miner gives the cook its ladle back and says he is sorry, throws his turnips into the kettle one by one, and with each of them the giant's head sinks, until he yawns and snores. Then they all eat. The miner falls asleep over his third gulp, and the mole sends him home in the empty crate, with his fence post in his arms. In the morning he sets it back into the gap where the whole story began, three blows as in the very first moment, and draws one long cut through all the marks in his fence.

**What strangers marked in the finished pictures, and what became of it** (rounds 13 to 15, two of them each time, and one or two who read only the page):

- The smoke stopped while the last stone was still on its way → it stops when the stone sits in the hole, and that is what gives him his idea.
- The pickaxe came down beside the mole's paws → the half that is struck lies clear of them, and he stands a little further back for it.
- He called "Quick, down to the cook!" and stood still → he runs round the crate to the ladder himself.
- A sneeze on purpose, without a word to the cook who sits right under it → "Hold on tight down there!"
- The apology came when the ladle had long changed hands → he says it as he holds the ladle out, and the bubble leaves the hands free.
- The cook was simply back on its rim → one sees the pan's handle, then the pan, then the cook climb over it.
- The giant's open eye stared and nobody minded → it wanders, blinks sleepily, the cook lies flat under it, and at the yawn the miner starts back: it could have been a sneeze.
- The post lay as if the giant held it in his fist → it lies in the rubble beside the fire.
- A bowl was in two places at once; turnips changed their size in the air; the mole ate first and did the heavy work afterwards → found and put right.
- **The long cut through the marks, the end of the whole story, was over before anybody had seen it** → the picture moves in on the fence, he takes the knife out, holds it up, and draws it down slowly while the chips fly.
- "They have it all in hand down there. I'd only be in the way" shut the door on his new friends → "Shh! Let them sleep."

**Every single picture of the kitchen, the supper and the morning looked at** (60 a second on the phone, the key moments on three other screens). Nobody had marked any of this, and it was wrong all the same:

- The ladle got as thin as a line as it flew from the cook to the rat, and was gone for one picture → it stands in the soup between the two, and its handle tips over from one mouth to the other.
- The pan jumped as it landed on the cook's head → it lands exactly where it sits.
- Dust lay like a lump of sand on his lap and at the crate's foot → see-through dust, behind the bodies.
- He hopped onto the crate as high as his own cap → only as high as the crate.
- The soup bowl lit up and slid under the mole's paws in one picture as it was put down → one light, and the paws stay on the ground.
- The post changed its colour as he took it into his arms → the fire lights it from the moment it comes out of the rubble.
- The knife was simply there in his fist → he takes it from his belt behind his beard, and puts it away there.
- The steam that makes the hen yawn stood in the air like a small white fir tree → it rises from between the stones, right after a breath one hears.
