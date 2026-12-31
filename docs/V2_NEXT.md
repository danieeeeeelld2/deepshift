# The big message of 25 December 2026 (night of the 24th, UTC)

> **A newer message stands over this one:** `V2_WORLD.md` (25 December, 13:50 UTC). It opens Part 1 (the build) again and lets relics and curses rest, the new section 2 of Part 2 included. Parts 3 to 6 stay as they are here.

Daniel's words, complete and unchanged. He sent the message twice, at night and again on 25 December at 13:16 UTC; the second one differs from the first in one place only, section 2 of Part 2 (the curses), and it is the second one that stands here. **It wins over every older message and document where they disagree** (`V2_ORES.md` and the materials table of `V2_LOOP.md` are out; the plan for the mole's blanket in `V2_LOOP.md` is replaced; the price of a lost fight and the Beam Brace game are open again). What becomes of each part is kept in the table right below.

| Part | State |
|---|---|
| The step in hand first: the live combat in the mine | see `V2_REVIEW.md`, group E |
| 1. The build: Powers, bottles, a dozen relics, a build screen that shows | in work, see `V2_BUILD.md`. Step 1, one fight with two Powers, one bottle and one relic, and the same fight without: built. Step 2, the choosing screen that shows things live, eight Powers and twelve relics, on the combat page: built. Step 3, the same in v2: built. Step 4, the Tub Mole and the Pack Rat live on the floors: built. Step 5, the Cheese Rat heals the others with its wheel: built. Step 6, the Shiver Mole and its hot coals, ground one can't stay on: built. Step 7, what the tests of Part 2 changed: built. Next: the proof by people who have never seen it |
| 2. Every feature against everything without it | first full round done, 25 December: what it changed is step 7 in `V2_BUILD.md`, the numbers before and after are in `V2_BALANCE.md`. Again after every later change. **His second message (13:16 UTC) has a new section 2, the curses: similar chances of winning, very different fights. In work, before everything after it** |
| 3. The ores: Copper, Iron, Gold, Crystal, Diamond | after that |
| 4. The bosses: win rates that fall, gear and skill both needed | a rule from now on; the Burrow King measured again with Part 1 |
| 5. The Training Hall, then "could I do without it?" for the whole game | in work: the dummies ✓ 25 December; the new trainer built, waits for his word (`start/?go=log`); the new game of endurance, the Tug of War ✓ 31 December (`new/tug/`); next a point in the mine for every training |
| 6. The mole's expeditions | last |
| Music (Daniel, the same night, in Hebrew: "תעשה גם שבmine זה מוזיקה שונה ובקרב גם שונה."): the mine has a piece of its own, "What the Lantern Finds", and the fights another one, "Boots in the Dark" | done, 25 December |

## Notes of 25 December (Daniel, in Hebrew, word for word)

> תעשה שהמפלצות רואות אותך מרחוק.
> גם שהסאונד שהדמות נפגעת שהוא יהיה יותר טוב.
> להילחם לא צריך להיות בחירה עם כפתור, בעיקר לא בשלבים הראשונים של המשחק.
> וואי וואי, אני רואה שרטוטים, אתה עושה דברים שדמות עם אאוטליין תוקפת דמות בלי אאוטליין, זה לא אמור להיות ככה. אם אני רואה את זה נכון, אם לא, אז הכל טוב. אבל אתה, מה רציתי להגיד? ש... שבוא אחר כך נתפקס על איך לשווק את המשחק הזה לעומק, כאילו, לשווק אותו אחוז שילינג, אבל שיתאים לסגנון של המשחק, אתה יודע, להישען עדיין על הווייב הנוסטלגי והסוד אנד סול, שלא ירגיש מסחרי מדי באמת, אבל שכן יהיה מפורסם.

| Note | State |
|---|---|
| The creatures see him from afar | They notice him at 4.7 to 6.6 units (a screen's width on an upright phone, elsewhere about the edge of the picture): the head comes up, they turn, bare their teeth, crouch and run at him, angry all the way and with feet that hold the ground; a tab at the edge shows who is coming and from where; at about 4 units the fight's view opens, on an upright phone at once, so that one sees them threaten. They move in out of sight of where he stands. Measured with somebody who digs and walks on: a fight about every 3 minutes (before: every 5 to 8), none of them at an arrival |
| Fighting is no choice with a button | No plate and no "Fight it" any more. Who guards something (an elite, or whoever wears his things) growls and stays; the miner says what is at stake; who stays on its ground has the fight, and until he strikes it he can walk away. The Burrow King is still woken at the way down with a press, because he sleeps right beside the lift and the ladder: he gets a place of his own with World 1 |
| Everybody has the same outline | Checked close up: rat, Pack Rat, Mole Brute, Tub Mole, Burrow King and an elite, each of them standing, hurt, poisoned and stunned. One was wrong: the glass over a shielded elite lay on top of it and bleached its outline. The glass now has a far wall behind the creature and a near one that leaves the ink dark |
| A better sound when the miner is hit | Pushed. The old one had no blow in it, swelled in late and held one vowel. Now the blow comes first (fist, boot, coat), and 40 ms later the air it knocks out of him: "oof", "ugh", "ow", "egh", with a pitch that falls; a heavy blow has two longer ones of its own (`hurtH`). One man's recorded voice throughout, measured to stand clear of a fight on a phone. The recipe is `music-src/sfx/hurt.py`. Nobody but Daniel can judge it by ear: `sounds/#hurt` lets him compare it with the old one and two other versions |
| How to market the game, in depth, in its own nostalgic style | afterwards, as he says |

## Exploring, and bosses that each break the rules in their own way (Daniel, 25 December, noon)

Daniel typed: "אז תעשה את זה. ובשלב שאתה מגיע לזה, כאילו אתה יכול גם לשאול אותי שאלות, כאילו, לקח את הזמן." What "it" is, he had just said aloud on a voice call. What follows is a summary of the call's transcript, which nobody checked, so ask him about whatever matters before building on it:

- A great many enemies and a great many bosses, special ones among them, that don't all follow one principle: one of them suddenly enormous, and it doesn't move at all. Each should be really exciting and new to fight.
- Elites and bosses are two things; a boss is something above an elite.
- He explores: not only in the area of the mine with its rigs, but in areas where he can really explore, jump, and climb about on platforms, as in Dead Cells.
- A boss has a place dedicated to it, a whole area; in some of them one can't leave. Not every boss is like that: each has something special of its own, and one of them is really a chase.
- It need not all be moles and rats. That is the beginning; the deeper he gets, the more bizarre it becomes, little by little.
- Turned down on the same call, as a gimmick: a giant golem of the ores he has mined, which steals from his store and grows while he breaks pieces off it.

**When:** with World 1 as a living place and the fights that come after it, in the order of the parts above (Part 4 still says: no new bosses yet). **Before building it, ask him questions**; he offered that himself and said to take the time.


---

# Deepshift v2: the next big message, everything in one

Finish and deliver the step you're on first. Then read all of this before you start.

If you've already received some of these parts as separate messages, **this version counts.** Where it disagrees with older messages, this one wins.

**The order:**
1. **Part 1, the build,** together with the active combat in the mine.
2. **Part 2, the combat tests,** right after it and again after every later change.
3. **Part 3, the ores.**
4. **Part 4, the bosses:** a rule from now on. Don't build new bosses because of it.
5. **Part 5, the Training Hall,** and the check of the whole game.
6. **Part 6, the mole's expeditions.**

Work in small steps. After each one: push, a few lines on what changed, and a link that opens right there. Don't wait until everything is done.

---

# Part 1: make the build matter

Do this **together with bringing the active combat into the mine** (group E of your review). The two belong together, and it's more urgent than new relics, spells, creatures or bosses.

**Daniel's words, in short:** "I open the build screen and see relics, potions, spells and skills. To a kid, all of that looks useless. If I have good stats, a pickaxe and the roll, I couldn't care less about the rest." Everything there has to be needed, or at least really help.

**He leaves the solution to us.** What follows is the direction. The details are yours, and you may change this whole system from A to Z. The feel of the striking and the roll is the one thing that stays exactly as it is.

### 1. Why it feels useless

- **The fights never ask for it.** Strike and roll already answer every question, so everything else is extra.
- **It's all the same thing.** Your own six judges said it: the slam, the Fireball, the Lightning and Detonate all say "about 25, Stopped!". A chain of three free strikes did more than a Fireball.
- **Stats can replace it.** Whoever has big enough numbers doesn't need to think.
- **Too many lists at once:** weapon, edge, skills, spells, potions, relics. A kid sees a wall of small pictures and no reason to touch any of them.

### 2. Fewer kinds of things, each with its own job

| Part | Its one job | What it is in one sentence |
|---|---|---|
| **Weapon** | how I fight | It changes the rhythm and the decisions of every blow. |
| **Powers** | what my weapon and my roll can't do | Two big moves that change the situation in one press. |
| **Potions** | my plan for *this* fight | A few precious bottles that save me or turn the fight around. |
| **Relics** | the rules I play by | They change what my own moves do, and make my build mine. |

- **Merge skills and spells into one: Powers.** You choose two, they sit on the two buttons already planned, and they run on one resource. To a kid, a "skill" and a "spell" are the same thing: a button that does something cool. Where you learn them can still differ (the trainer, a boss, Potions & Spells), and what's been learned or bought stays.
- **The weapon's edge belongs to the weapon,** not to a list of its own.
- If two things have the same sentence, one of them goes or changes. Ten things you love beat thirty you ignore.

### 3. Fights that make you want them

- **From the first world on, creatures and places ask questions that strike and roll answer badly:** a pack that surrounds you, someone who hits from far away or from above, a thick shell, one who heals the others, ground you can't stay on.
- **Never a lock and never a quiz.** Every question has several good answers, from different powers, potions, relics or weapons, or from very good play. No creature needs one particular thing.
- **The need grows step by step.** Pickaxe and roll are enough for the first fights. By the first boss, a power and a bottle make a big difference. In the middle of the game, someone who uses only pickaxe and roll loses nearly always, whatever his stats.
- **Stats support the build and never replace it.** They make you stronger in what you do. They don't answer a creature's question.
- **Every power does something you can't do otherwise,** and you see it at once: throws them back, builds a wall, freezes the ground, pulls them together, opens a shell. If the best description is "does damage", redesign it.

### 4. Relics: they stay, but they have to earn it

Daniel isn't sure whether to remove them. **Our decision: keep them and give them one real chance,** because no other part can make one player's game so different from another's. The Vault, the risk, the Museum, the Broken pieces and the mole's finds all live from them too.

What's in the game today was written for the old fights, so it can't be judged fairly yet.
- **Start from the rewritten relics in `V2_RELICS.md`** and use the direction there: a relic changes what one of your own actions does. Your roll leaves oil that creatures slip on. A dying creature bursts over its friends.
- **Take only the best dozen first.** Leave the others out until this works, and don't build toward 400 yet.
- **Even a Common relic changes how you play.** You notice it in the very next fight, without reading a number. Rarity makes it stronger or stranger, and never turns a boring relic into an interesting one.
- **The first relic comes early and changes something you do all the time,** such as the roll, so that everybody understands what relics are.
- Building stays the player's own discovery: no tags, no set bonuses, no recommended builds.

**The honest test:** let fresh judges play the new version with relics and without them. If they still say "I could do without these", tell Daniel so, with your suggestion of what to do instead. Then he decides whether they go.

### 5. A build screen a kid understands

- **Nothing appears before you own it.** The screen starts with your weapon and grows with you: first a power, then a bottle, then the first relic. No empty lists and no grey rows.
- **It shows instead of explaining.** Tap something, and the miner does it right there against a training dummy, in a short live scene. One short line of plain words beside it, and no wall of numbers.
- **You feel the change:** put on a relic, and the little scene changes with it.
- Everything is chosen in a few taps, and you can try it on a dummy right away.

### 6. Prove it

- **Take one part away at a time** in the simulator and in real play: no powers, no potions, no relics, and finally pickaxe and roll only. At the first boss each part that's missing is clearly felt. From the middle of the game on, each missing part costs a big share of the wins.
- **High stats without a build** lose to **normal stats with a good build,** from the first boss on.
- **No single item is a must,** and no single build is best everywhere. A rare, broken combination may be, and that's welcome.
- **The kid test:** fresh judges play as a 10-year-old who skips all text. After an hour, ask: what do you use, what do you ignore, what would you miss? Whatever is ignored gets redesigned or removed.
- The win rates of Part 4 still hold. The build is how a player reaches them, so measure everything again afterwards.

Start small: one fight in the mine where all of this already works, with two powers, one bottle and one relic. Send Daniel a link that opens right there, and one to the same fight with only the pickaxe and the roll, so he can feel the difference himself. Go on from there.

---

# Part 2: test every feature of the combat

Run these tests in the simulator **with the real active combat**, at every stage: early, first boss, middle, late. Use the player of Part 4 (a kid who plays a lot), plus a weaker and a very good one, and enough fights to trust the numbers.

### 1. Everything, against everything except one

For **every feature of the combat, one at a time:** each weapon, edge, power, potion and relic, the charged blow, the roll, and every kind of thing as a whole. Compare:
- someone who plays with everything, and
- someone who plays with everything **except this one feature.**

Look at how often they win, how long it takes, how much health is left, and whether the fight is played differently.

**If the difference is too small, change that feature.** Repeat until leaving out any one of them is clearly felt.
- Give it something worth having that nothing else does. More damage alone is the lazy answer.
- Don't get there by weakening everything else, and don't turn it into a must. Missing one should hurt, and good play or another choice can still make up for it.
- Early fights may be won with little. The difference should be clear at the first boss and big from the middle of the game on.
- If a feature still makes no difference after an honest try, merge it or remove it.

*A first quick look at the combat page (30 fights each, an average computer player):* against the stronger King, pickaxe and roll alone never won, and full builds won most of the time. In the ordinary fights there was hardly any difference. So start there.

### 2. Normal relics, cursed relics, and every curse

Run the same builds five ways: no relics, normal relics, one cursed relic, **all of them cursed with a different curse on each,** and each curse alone.

**Daniel's rule: similar chances of winning, very different fights.** Both halves count, and one without the other is a failure.
- **Similar chances.** Normal relics, one cursed relic and all cursed should win about equally often with the same build and player, within about 10 points. The same goes for the curses among themselves. If they don't, adjust towards that. Playing without relics stays clearly weaker, as in section 1.
- **Each one changes how you play.** Don't get to equal numbers by making things small. A curse or relic that hardly does anything is balanced by itself, and it's worth nothing. Each needs a role big enough that you fight differently because of it: where you stand, when you roll, when you strike, what you save for later.
- **Check both.** Next to the win rate, measure how differently the fight was played: rolls, charged blows, powers used, time, health lost. If the win rate is equal and the fight looks the same too, make that thing bigger first, and only then balance it again.
- A cursed relic keeps its great moments. What pays for them is a real problem in the fight, so the total comes out even.
- One cursed relic in a normal build should be a tempting, difficult choice.

*A first run on the combat page, before your new relics* (5 example builds against the King in rounds 6 to 11, an average computer player, 40 fights per build in each row, so give or take 5 points or so):

| The belt | Wins out of 100 |
|---|---|
| No relics | about 12 |
| Normal relics | about 56 |
| All cursed, all with Glass Bones (the only curse on the page) | about 77 |
| All cursed, a different one of the eight planned curses on each | about 80 |
| All cursed, a different curse on each, and all of them felt in the fight | about 68 |
| One cursed relic, with a planned curse | about 68 |
| One cursed relic, with a curse felt in the fight | about 51 |

What it shows:
- **Different curses alone don't fix it.** Of the eight planned ones, only Glass Bones and Leaden Boots do anything during this fight. The other six are free strength in it. A price paid outside the fight is fine, but then the relic can't be a free win inside.
- **One cursed relic with a curse you feel is already about even.** The trouble starts when they pile up, because the strength multiplies and the prices don't.
- **The strength itself is part of the problem.** Two cursed builds beat the King in 10 to 18 seconds, before any curse had time to matter. With normal relics, the same builds took 41 and 86 seconds. So look at the cursed Shaving Mirror and Penitent's Shackle first: cursed should mean a wilder rule, not a much bigger number.
- **It's uneven between builds.** With curses that are all felt in the fight, the venom daggers won only 20 of 100 and the hammer builds more than 85. The average hides that, so balance each build, not only the average.
- **Leaden Boots (one roll instead of three) hardly hurt** the computer player. Check with real play whether it does.

For the row "felt in the fight" I used Glass Bones, Leaden Boots and three quick inventions: healing potions don't work, creatures attack faster, and mana comes half as fast. They were only for the test. Don't build them because they're written here: find better ones.

### 3. Charged blows and quick blows

Compare four ways to play: only quick blows, only charged blows, pressing without thinking, and **mixing both well.**
- **Only charged blows is a real way to play,** not a worse one.
- **Mixing both at the right moments is better than either alone,** and clearly better than spamming the button.
- The reason is in the fight: there are moments that ask for a quick blow and moments that reward a charged one. It's never a hidden bonus for switching.
- Check it for each weapon. The balance may differ, but the rule holds for all.
- The feel of the striking and the roll stays as it is.

Send Daniel the results in short, simple Hebrew: what made no difference, what you changed, and the numbers before and after.

---

# Part 3: what the ores mean

**This replaces `V2_ORES.md` completely** (the five verbs) and the materials table in `V2_LOOP.md`. Daniel turned the verbs down: invented magic powers felt forced.

He gave us the direction and trusts us with the rest. **This message sets the idea and the limits. The design is yours:** the exact uses, recipes, amounts, places and creatures. Think it through properly, and don't just build the examples.

### The idea

**Things are made of what they'd really be made of.** No ore has a special power. Each one is a material with a character that everybody already understands, like iron in Minecraft. Nobody needs to be told what it's for, and you see it in the finished thing.

**And ores are part of the world,** not only a price for better tools. You find them where they'd really be, you learn to read the mine by them, and what you dig changes the valley and the mine you walk through every day.

### The materials

- **Copper,** the working metal: soft, warm, easy to shape. It keeps the mine running.
- **Iron,** the hard metal: heavy and tough. It takes the place of Silver, which had no job a player would guess. Existing Silver turns into Iron, one for one.
- **Gold,** the precious metal: beautiful, wanted by everybody, too soft for tools.
- **Crystal,** the living stone: it glows, and magic flows through it. Gems and Crystal become one material, because they were two shiny stones for nearly the same thing.
  **A machine can't dig it.** It's too delicate and only comes out whole by hand. If somebody builds a rig on a crystal vein anyway, the rig shakes, the crystal bursts and the whole thing blows up in one beautiful, funny animation. **Then he gets everything back that he paid.** He learns it by himself, without a warning text, and loses nothing.
- **Diamond** isn't an ore you collect. It's the jackpot: it can turn up in any vein from the first minute, and hardly ever does. What it's for is up to you, as long as it's worth dreaming about and nothing ever requires it.

If you find a better set while designing, propose it to Daniel before you build it.

### The limits

- **Not a ladder.** No ore is a better version of another. All are found early, in every world, and all are still wanted after 20 hours.
- **Equally important, each in its own way.** Without any one of them, a whole part of the game would be missing.
- **Many natural uses across the game, plus a few special ones.** Never only one corner, and never only tools.
- **No neat tables.** One ore may have ten uses and another five. A use exists because it's natural, not because a row was empty.
- **When you need an ore, you dig it yourself.** Rigs, the mole and creatures help, but never replace that.
- **Coins pay for people's work, ore is what things are made of.**
- **No gimmicks:** no mini-game for each ore, and no rule that needs explaining.
- Existing saves lose nothing.

### One picture of how it could feel

You need a way across a gap deep in the mine. On your last trip you saw green streaks on a wall, so you know where the copper is. You dig it, build the crossing, and from then on it's simply there, every time you walk past. Nobody gave you a quest. That's the feeling, everywhere.

### How to get there

1. Come up with several different designs, and let fresh judges pull them apart with the usual question: natural, or put there on purpose?
2. **The kid test:** show someone new the materials and ten things from the game, and ask what each is made of. If most guesses are wrong, the design is wrong.
3. Build one small piece where all of them can be dug and used, and send Daniel a link that opens right there. Then go on, a little at a time.

---

# Part 4: real distance between the bosses

This adds to the difficulty message. It's a rule for how the whole progression is built, so **don't start building new bosses because of it.** Use it from now on for anything that changes the player's power, and for every boss when its time comes.

**The heart of it (HUGE EMPHASIS): the win rates must be balanced on purpose, and fall from boss to boss. And skill alone never makes up for missing gear.**

### 1. Balanced win rates that fall with every boss

**Who the numbers are for:** many of the players will be kids. Be realistic about them: kids who play a lot are good at games, often better than adults. So the measure is **a kid of about 10 to 14 who plays games regularly.** Not a beginner who has never held a game, and not an expert.

"Win rate" means how many out of 100 single attempts he wins, once he has seen the boss a time or two and knows roughly what's coming. The very first attempt is lower, and should be. Daniel leaves the exact balance to you. Start from this and tune it:

| This player arrives... | First boss | Middle of the game | Last boss |
|---|---|---|---|
| **with the usual gear for that point** | about 40 of 100 | about 20 | about 8 |
| **as well prepared as he can be by then** | about 65 | about 40 | about 20 |
| **What that feels like** (usual gear) | beaten on about the 3rd try | about the 5th | about the 12th, the fight of his life |

**This is not a nerf.** Kids being among the players softens **the way in, and nothing else.** Don't conclude from it that the game should become easier. The bosses stay truly hard and frightening, the middle and the end stay as demanding as planned, and the distance between the bosses (§2) doesn't move. Don't lower the damage, health or speed of anything beyond the start because of this note.

**Hard, but not exhausting at the start:**
- **The way in is gentle.** The first ordinary fights are won nearly every time, and the difficulty grows from there in small steps. Nobody should think "this is impossible" in the first hour.
- **The first boss is a real boss, not a wall.** He's scary and he beats you, but already on the first try you hurt him badly, and you leave thinking "I nearly had him! Again!"
- **Every try gets you further.** You learn something each time and see it: he had half his health left, and now a quarter. If someone is stuck after about five tries, the game has shown him by itself what would help, such as training, better steel or a potion.
- **A loss costs little time.** You're back in the fight quickly, with no long walk and no chore first. Look at what a loss takes, too: a kid who loses his favourite relics several times in a row stops playing. At the first boss especially, the price must fit the number of tries we expect.
- **A less skilled kid gets there as well.** He needs more preparation and more tries, but there's always a way forward.
- **Make it fair and clear, not easy.** Kids notice at once when a game lets them win. The victory has to be earned.

- **Every boss is a little lower than the one before,** in both rows, with no jumps and no exceptions. A very skilled player does better and a careless one worse, but for each of them the line falls too.
- **No ordinary build makes a boss safe.** A strong relic build should help a lot and still leave a real chance of losing. Only a very rare, broken combination may go beyond these numbers. That's the dream, so don't take it away.
- **No weapon falls behind:** at the same boss, the weapons end up close to each other.
- The way to get there is in how a boss fights, not only in his health and damage. A lower number must feel like a greater challenge, not like bad luck. Every loss is still one the player can learn from.

### 2. Skill isn't the only thing between the bosses

Even the most skilled player in the world **doesn't have the gear** for a boss beyond his point in the game. Gear here means everything he has gathered: steel, training, moves, spells, potions and relics.

| His progress compared with the boss | Result, even with perfect play |
|---|---|
| **Right for this boss** | Hard and fair, as in the table above |
| **One boss behind** | He loses. Skill alone is never enough. The only exception is a dream relic **and** a nearly perfect fight: less than 1 in 1,000. That's a legend, not a plan. |
| **Two or more behind** (early gear against a mid-game boss) | **Impossible, no matter what** |
| **Early gear against the last boss** | **Impossible, no matter what,** not even with the luckiest relics in the game |

It works the other way too: the right gear without skill isn't enough either. **You need both.**

### 3. It has to come from the game, not from a lock

- **Whoever reaches a boss can always fight him.** No closed door, no "level required", no hidden condition, no immunity. He really does take damage from every hit.
- **He's simply out of your league,** and you feel it. Your blade barely marks him, he outlasts everything you carry, one of his blows is nearly the end of you, and his later attacks are built for things you haven't learned yet.
- **Perfect dodging alone must not beat a boss you're not ready for.** So it can't rest only on how hard he hits. He also needs a natural reason why a weak player can't wear him down in time, one that belongs to him and his place. A bare countdown or a sudden kill is not a reason.
- **You understand it quickly and honestly.** Within the first moments it's clear that you came too early, and what kind of strength is missing. Ideally you knew it before you went in.

### 4. What closes the distance

- **Several things together,** so that no single purchase opens the next boss: better steel, training, new moves and spells, potions, a build that works, and what the player himself has learned.
- **Beating a boss takes you a real step forward.** Afterwards you feel clearly stronger, and there's a stretch of game before the next one where you grow into it. Not a long grind: new places, new creatures and new tools.
- **Relics stay pure luck.** A brand-new player can still find one that veterans envy, and it must feel amazing. But relics **strengthen and change what you already have.** They don't replace the way there. A dream find may, once in a very long while, make the next boss possible. It never makes the ones after him possible.
- **Power doesn't replace skill.** At the right strength, someone who plays badly still loses. And going back to an old boss with everything you've gained since should feel wonderfully easy.
- Don't fall into the old trap: enemies that grow exactly as fast as you do.

### 5. Check it

Build a table in the simulator: every stage of the player's progress against every boss that exists. Use the player from the first table, a less skilled one and a very skilled one, plus one that **dodges perfectly and carries the best possible relics,** since that's the real test of "no matter what". Run enough fights per cell to trust the number: hundreds for ordinary ones, many thousands where the answer should be "never".

It passes when:
- the win rates fall from every boss to the next, for every kind of player;
- the perfect player loses every fight against a boss two or more ahead of him, and practically every fight one ahead;
- the best ordinary build stays within the first table;
- the first hour has no fight where the less skilled player gets stuck;
- the weapons stay close to each other.

A computer player isn't a real one. Use the simulator to find what's wrong, then check the feel with Daniel: send him links to a fight with the right gear, one with gear that's one boss behind, and one that's far behind.

The numbers are a starting point. Tune them until it feels right, and keep the tables in `V2_BALANCE.md`. Run it again after every change to weapons, relics, training or bosses. For bosses that don't exist yet, write down the strength each one will expect, so today's upgrades leave enough room for them.

**Look at the first boss again.** `V2_BALANCE.md` says a careful player with a relic build beats the Burrow King in 88–100% of fights. Part of those numbers may come from the old combat, so measure him again as he is today, with the gear a player really has when he first gets there. If he's still that safe, he isn't a boss anyone will fear.

---

# Part 5: the Training Hall, and nothing you could do without

Do section A together with the redesign of the Training Hall's building, so the building, the trainer, the dummies and the games are designed as one. Section B covers the whole game.

## Section A: the Training Hall

### 1. The trainer

Daniel doesn't like him. He doesn't look like a trainer. He looks like just some guy, with a strange grin.

**What's wrong:** he wears nearly the same cap and coat as the miner, his body says nothing about strength, and the wide, toothy smile is fixed on his face for no reason. Without the room around him, nobody would guess what he does.

- **Design a new character, not a new outfit.** You should see from his shape and the way he stands that this is someone who has trained miners all his life. Give him a history: maybe an old champion of the mine, thick arms, one bad knee, a towel over his shoulder, someone who has seen it all.
- **A face with character.** Tough and warm at once: he pushes you, and he's proud when you do well. Replacing the grin with an angry scowl isn't the answer either. His expression follows what happens: he watches closely, winces at a miss, nods at a good run, and really lights up at a record.
- **The same family as everyone else:** the same eyes, drawing style and colours, but his own face, clothes and outline.
- **He trains you.** During a game he reacts, shows the move and calls out something short and useful. He isn't a picture beside a menu.

### 2. The dummies

Replace all of them, outside and inside. They're pale snowmen with top hats, bow ties and monocles, which has nothing to do with this mine. Your list already has this waiting (2r in `V2_HARMONY.md`), so now is the time.

- **Our own design, from this world:** something miners would build with what they have lying around, meant to be hit all day. It has dents, patches and repairs in the places where blows land.
- Each one is a little different, with no copies side by side. They're funny because of how they're made, not because of a costume.
- They must not look like scarecrows or snowmen, or like the dummies of any other game.
- They move properly when hit: weight, wobble, and a different answer to a weak and a strong blow.

### 3. Endurance: the Beam Brace game is bad

You rebuilt it on 24 December, and Daniel says it's still bad. **So don't patch it again. Start from the idea.**

What stands out when you look at it:
- **It isn't about endurance.** You drag beams over cracks as fast as you can. That's quick reactions and tidying up, with nothing about lasting, holding on or managing your strength.
- **The miner isn't in it.** Who's getting tougher here?
- It's over within seconds if you hesitate, and until then every moment feels the same.

**Design a new game** where you can feel in your thumb that you're holding on. The heart of it could be a choice between giving everything now and keeping enough to last, with pressure that builds, short moments to breathe, and that "just a little longer" pull at the end. The miner is there, and you see him strain.
- One thumb, clear within two seconds without instructions, fun on the first try, and still interesting on the fiftieth.
- An endless run that gets harder, with a best score, as Daniel decided for all the training games.
- Clearly different from the other three games.
- Build **three small, really different playable versions,** let fresh judges play all of them, and develop the best one. Send Daniel a link to the winner. If none is truly fun, go back to the idea.

### 4. Every training has a real point

Today the four trainings are four numbers that go up: hit, dig, gems, health. **Each one needs a point that's clear, meaningful and different from the others.**

- **Before you train** you know why you'd want it. **Afterwards you feel it** the next time you go down, without looking at a number.
- **It changes what you can do or how you play,** not only how much. The number may stay, but it can't be the whole point.
- **The test:** a player skips this one training for the whole game. What does he miss, in one sentence? If the answer is "his number is lower", or if two trainings get the same sentence, it isn't good enough.
- It fits the skill you just practised: what you do in the game is what gets better in the mine.
- Keep it in balance with Part 4: training is one part of the gear, never the only one.

## Section B: could we do without it? (the whole game)

**Nothing in the game may make you think: "Honestly, I could have done without this."** Every single thing needs a point that's clear and meaningful.

Do this after the fixes from the current review, so the two don't get in each other's way.

1. **Write a complete list** of everything in the game: every building, room, button, upgrade, training, material, currency, weapon, move, spell, potion, relic, creature, reward, screen, line of text and decoration that asks for attention.
2. **Bring in several fresh agents** who don't know the game. They go through the list one by one, with a straight face and no mercy, and ask about each thing: **"Could I do without this?"**
3. **They really try it.** Where possible, turn the thing off and play without it. Did the game get worse? Did anyone notice? Did it even get better?
4. **Each thing gets one of three answers:**
   - **No, I need it:** say in one sentence what would be lost. Two things with the same sentence are doing the same job.
   - **I'd hardly notice:** give it a real point, or merge it with something that has one.
   - **Yes, gladly:** remove it, or rethink it from the start.
5. **The agents argue about the unclear ones,** agree on one list, and you make the changes.
6. **Then fresh agents repeat it** on the new version, until nothing gets "I could do without it".

**Three things to keep in mind:**
- **"A point" isn't only power.** Petting the cat, the mole's gibberish or a beautiful view have a point too: they make you smile. Small, charming things stay if somebody would miss them.
- **Don't invent a use just to save something.** A point that's stuck on is worse than no point. Removing is a good answer.
- What Daniel loves or decided himself isn't removed without asking him. Tell him what the agents said about it.

Send Daniel the list in short, simple Hebrew: what goes, what merges, what gets a new point, and why. Then carry on, one group at a time, with links.

---

# Part 6: the mole goes on expeditions

This gives the mole's house its real purpose. It replaces the plan in `V2_LOOP.md` that his blanket simply fills up every night: from now on, what lies there is what **you** sent him out for. Keep it one feature, not two.

**The idea (Daniel):** like Gamatoto in The Battle Cats. You send the mole on an expedition, he digs on his own while you're playing or away, and he comes back with what he found. Take the idea, and don't copy its look, characters, numbers or menus.

### How it works

- **You send him yourself.** He never leaves on his own. Choose how long he goes, and off he digs. When he's home, his finds are laid out in front of him.
- **It takes almost no effort:** one tap to collect, one more to send him on the same trip again.
- **Longer trips open up as you progress:** first short ones, then longer, **up to 24 hours. That's the longest there will ever be.** Reaching it shouldn't take long; it belongs to the earlier part of the game.
- **After that he keeps getting better, all through the game,** just not longer. The same 24 hours bring more, better and more surprising things: he digs deeper, carries more, finds places he couldn't reach before. There's always a next step to look forward to, but it doesn't take years like in The Battle Cats.
- **You can see his progress on him:** a better helmet lamp, a bigger sack, sturdier claws, mud from a new depth. Not only a level number.
- **Short trips stay worth it** for someone who plays a lot. The 24 hours suit someone who comes back tomorrow. Neither should be the only right choice.

### What he brings

- Things a mole would really find: ore, Glowcaps, gems, pieces of Broken relics, odd little objects. **Very rarely, something amazing.** That's the moment you open the game for.
- **It helps you, but the game doesn't depend on it.** Nothing necessary comes only from him, and playing yourself always brings more than sending him.
- **He isn't another rig.** The rigs work steadily. The mole brings surprises.
- Relics from him follow the same rule as everywhere: pure luck, the same odds for everyone. Progress gives him more finds, not better odds on each one.
- Fit him in with the materials and the trade already planned, so that everything he brings has a use.

### How it feels

- **He's the same funny mole.** He speaks only his gibberish, and you understand him from what he does: he salutes and dives into the hole, and later pops up dusty and proud, holding up his best find.
- While he's away you see it: an empty chair, fresh earth, a small sign he scratched showing roughly when he'll be back. Now and then the miner may run into one of his tunnels or see him in the mine.
- The return is a small event, and a rare find a big one.
- **No pressure:** nothing spoils or gets lost if you come back late, there's no paying to make him faster, and no nagging.
- His house needs an inside, or a scene in front of it, drawn as richly as the rest of the valley.

Put it through the forced-feature test, together with the rigs and the materials. Check that changing the phone's clock can't break it or lose anything. Add a test link where he has just come home, and one with a 24-hour trip about to end.
