# Deepshift v2: design polish, ore roles and relic depth

> Daniel's message of 2026-12-22, saved word for word. Where it disagrees with earlier messages, this one wins.
> Progress is tracked at the end of this file.

Daniel loves the active combat, and the dodge most of all. **Keep how it feels.**

**First, finish and deliver what you're working on right now.** You're in the middle of something. Don't drop it, and don't mix this message into it. The moment it's done, push it and send Daniel the link, a few lines about what changed, and screenshots. He must be able to play it right away, without waiting for anything in this message.

**Only then start on this message.** You don't need to wait for his reply to begin.

Where this message disagrees with earlier ones, this one wins.

## 0. Where the work goes, and how big it is (READ THIS FIRST)

**There are two separate places. Don't mix them up.**

| Place | What goes there now |
|---|---|
| **Deepshift v2, the game itself** | All the design and polish work: buttons, faces, stretched structures, icons, selection screens, and the grumpy design review's fixes. Also the content changes inside the buildings (§10). Change the real v2 files, not a copy or a demo. |
| **The separate combat page** | Only the current combat: its screen layout (§4), its clipped round buttons (§2), and small fixes. The visual fixes here apply to it too, so it matches v2. |

If something appears in both places, such as the build screen or an icon, draw it once and use the same art in both.

**Don't build the full combat game now.** That means:
- No new floors, stages, waves, enemies, weapons, spells or progression on the combat page. Not 200 levels, and not a complete game from start to finish.
- Don't merge the active combat into v2, and don't change v2's own fights. Daniel will say when.
- Daniel wants to polish the current combat in small rounds: a small change, he plays it, he answers, then the next one.

**Work in small steps.** Daniel once waited 6 hours for one big, mediocre result, and that must not happen again. After every step: push, write a report of a few lines, and send phone and desktop screenshots with the link. If a step grows large, split it and push the part that's ready. Don't add anything that isn't asked for here.

**Links that open right at the change.** When a step changes something Daniel can play or feel, such as a fight, a building or a new screen, send a link that opens **directly there**, ready to try, without walking through the whole game.
- For example: straight into the fight, inside the Forge with enough coins and ores to try everything, or on the new build screen.
- **It must never touch his real save.** Direct links use their own temporary test save.
- It must work with one tap on his iPhone and on desktop. Open each link yourself, on the live site, before sending it.
- Put the link at the top of the report, with one line on what to try.
- Tiny visual fixes don't need their own link; screenshots are enough.

## 1. The grumpy first-timer review (design only)

Start a fresh agent that has never seen the game, its code or these messages. Its role is **a bitter Redditor who has never played this game** and is looking for reasons to tear its visuals apart. It reviews design only, not gameplay.

- Give it screenshots of every screen, room, floor, fight, popup and menu, at phone size and at desktop size. Include close-up crops, because many problems only show when you stare at one detail.
- For every single object it asks: What is this? Why is it here? What holds it up? Does it belong to this place?
- Examples of what Daniel means:
  - A rock that looks fine at a glance, but look longer and it's floating in the air with nothing holding it.
  - A thing on a wall that you can't identify, because it's just filler.
- It writes a list: screen, object, what's wrong, and a crop.
- Fix every valid item. **Everything should look like it's meant to be there.** Redraw the object, support it properly, or remove it. Never cover a problem by adding more decoration.
- Then run a second fresh agent on the result, and fix what it finds.

## 2. Buttons

The dashed line around the text inside buttons (for example the yellow "Try again" button) **stays**. Daniel likes having it, but it's drawn badly in places. Check every button in the game:

- **The dashed line stays fully inside the button.** On some buttons it crosses the edge, which looks like a mistake.
- **The dashed line has the same shape as the button's frame,** with an even gap all the way around, and it looks good.
- **Buttons are clean and perfect.** The natural asymmetry Daniel asked for belongs to the world, not to buttons. Remove the wobble and uneven corners from every button.
- **No cut-off buttons.** On the combat page, the round buttons (dodge roll, strike and fireball) are clipped at their edges, as if something sliced them. Find the cause and fix it, then check every other button for the same problem.

Check them in every state (normal, pressed, disabled, cooldown), with the longest text, at phone and desktop size.

## 3. Stretched structures

Some structures look like another drawing that was squashed and stretched sideways. Find every one. **Don't rescale them: redesign them** at their real proportions, so each looks like an original drawing made for that spot. Outlines keep the same width everywhere, and details such as bricks, planks and bolts keep their natural size.

## 4. The combat screen's layout

Today the bottom half of the screen holds the miner, the tunnel and all the action, while the top half is just plain earth. On desktop it looks especially odd, and the tunnel isn't even centred.

- Centre the tunnel in the space the player sees, and use the screen well: a larger, better framed fight instead of half a screen of dirt.
- Make it look natural and beautiful on desktop and phone. Don't fill the empty area with random decoration.
- On the phone, keep the thumb buttons clear of the fight.

## 5. Faces: one family, different people

Characters have different bodies now, but their faces are all copies of the miner's face.

- **Keep the miner's style, and give each character a face of their own:** a different face shape, nose, brows, mouth, age, hair and expression.
- **The style must be identical across all characters, townspeople and enemies alike.** An eye can be bigger or smaller, but it's drawn the same way. The miner's eyes are a soft, faded brown, so an enemy can't have jet-black, glossy eyes. That looks like two characters from different games.
- **The same goes for colour:** not the same colours, but the same kind of palette, softness and shading.
- **Don't redesign the enemies themselves yet.** Daniel wants to go over them one by one later. For now, only bring their eyes and colour style into the family.

**The miner's moustache: a small upgrade, not a new one.** Today it looks like a slice of pepperoni stuck on his face.
- Keep its size, colour, position and overall character. He must still look like the same miner at a glance.
- Make it look like hair that grows from under his nose: a slight parting in the middle, softly tapered ends, a hint of strands, and shading that follows his face.
- **Don't** make it big, long, curly or a fancy Italian style. If the first thing you notice is "he has a new moustache", it's too much.
- Check that it sits right when he walks, mines and fights, and in every place he's drawn.
- Send Daniel a close-up before/after of the face.

## 6. Ores (HUGE EMPHASIS)

**The ores are not a ladder.** You must never climb from one to the next while the previous one stops being useful.

The model is Minecraft's iron. Even in full Netherite armour you still need iron for a great many things. Not one recipe: a whole range of uses across the game. Every material has its own dynamic, and none is simply better or worse than another.

- **Every ore gets a broad role of its own,** with several uses in different parts of the game that fit its character, from the first hour to the endgame.
- **No ore replaces another.** If a player could stop caring about an ore at some point, the design has failed.
- **All ores matter equally,** each in its own way. A rarer ore is not a better version of a common one.
- Today there are four: Copper, Silver, Gold and Crystal. Diamond is a candidate fifth, as the rare one that's exciting to find, but only if it has a role of its own and isn't just "the most expensive".

**Design first, don't build yet.** Send Daniel a short proposal: each ore's character, at least 4 uses in different systems, and why a late-game player still needs it. Wait for his approval.

## 7. Relic depth: builds the players discover (HUGE EMPHASIS)

**This is one of the most important things in the game to Daniel.** Over time, players should discover very specific synergies by themselves. Out of all the relics, someone finds that these particular five work incredibly well together, and it becomes "the Snake build". Someone else finds another. If Deepshift had a community, people would name builds, share them and argue about them, and now and then one would turn out to be broken.

- **Builds are never part of the game.** No build names, set bonuses, tags, recommended combinations or hints. The names belong to the players.
- **The best builds are not obvious.** "Five Venom relics" is the obvious build, and it should be decent, not the best. The great builds join relics that look unrelated, and make you say "wait, those work together?"
- **Some builds come out broken, and that's good.** Don't flatten a combination because it's strong. Fix only what crashes the game, loops forever, or makes every other build pointless.
- **One relic can belong to many builds,** with a different job in each. A relic that looks weak alone may be the missing piece of something great.

**The problem to solve.** Slay the Spire's relics work because there are hundreds of cards for them to act on. Active combat has only a few verbs, so relics would soon run out of things to change. **Our "cards" are everything the player can do and everything that can happen:**

- **Combat actions:** strike, charged strike, dodge, perfect dodge, spells, potions, weapon moves and Forge traits. Every new spell, potion, weapon or trait is a new card, so build up this pool on purpose. It's what makes about 400 relics possible.
- **Combat events and states:** a kill, a hit taken, low HP, position and distance, elements on an enemy, enemies hitting each other, mana spent, a cooldown ending.
- **Outside combat:** mining, ores, rigs, coins, potions, curses, the town. Relics can hook into these too, and can link them to combat.

**Daniel's best example: Overwatch's Stadium mode.** It proves this works in active combat, with no cards. A hero has only a handful of abilities, but between rounds you pick Powers that change how those abilities behave, plus items that support them. The same hero can end up playing in completely different ways, and the community finds, names and shares the builds. Take that lesson: a few actions that feel great, and many relics that transform them. Don't copy its actual powers, names or look.

**How to design relics for this:**
- **A relic changes what an action does, not just a number.** For example, a perfect dodge leaves a trail of fire. Now you have a reason to dodge *through* enemies, and a new play style.
- **Let relics feed each other.** What one relic produces, another can use, copy, convert or repeat. Effects made by relics count as real events that can trigger other relics, with a safe limit on endless loops.
- **Rework the 20 relics for active combat.** Several were written for the old timing ring and guard. Keep the object, name and look, and rewrite any ability that no longer fits.

**Test it.** Simulate many random groups of five relics and look for combinations far stronger than the sum of their parts. If the only strong ones are obvious, the pool isn't deep enough. Then have a fresh agent, given only the relic texts, try to find the best builds. The best ones should take it real effort to find.

**Design first, don't build yet.** Send Daniel the list of actions and events, the reworked 20 relics, and a private list of at least 5 non-obvious five-relic builds you found. That list is for Daniel only and never appears in the game.

## 8. Icons: bring them up to the valley's level

The icons on the build screen (Weapon, Edge, Spells, Skills, Relics) are far below the rest of the game. **The spell and skill icons are the worst:** next to the rich, detailed valley they look like a small child's game.

- **The quality bar is the valley.** Put each icon next to a crop of the town. If it looks like it comes from a cheaper game, it isn't done.
- **Redraw them from scratch, don't touch them up.** Each is a small finished illustration in the house style: a clear silhouette, real volume, cel shading and highlights, rich colour, material texture, and one or two details that give it character.
- **Each icon shows what the thing does.** A fireball should look hot and in motion, a dodge should feel quick, and Ground Slam should look heavy. No generic symbols, flat shapes or emoji-like drawings.
- **One family:** the same light direction, outline, level of detail and palette style across all icons, yet no two can be confused.
- **They must read at their real size** on the phone, including on the round combat buttons. Draw them for that size, with no tiny detail that turns to mush.
- Do the spells and skills first, then Weapon, Edge and Relics, then every other icon that fails the valley test.

## 9. Selection screens: replace the pale beige panel everywhere

The same selection screen keeps coming back throughout the game: a washed-out, off-white beige panel with plain buttons on it. Daniel finds it ugly, empty, boring and dead. It looks AI-made, and it kills the excitement of choosing something.

**Design a new selection screen that belongs to Deepshift's world:** mining, medieval, wood and iron, warm and charming. The screen itself must be lovely, not just the icons on it.

- **It's a real place or object, not a panel with a texture.** For example, the build screen could be the miner's workbench by lantern light, with his weapon lying on it, spell scrolls pinned to the wood, and relics set in carved hollows. You pick up things, not press rows of buttons.
- **Each screen fits where you are.** They share one family of materials (timber, forged iron, leather, rope, stone, lantern light), but the Forge, the Vault and the build screen each have their own character. Don't paste one background everywhere.
- **Rich, but clear.** Warm depth, light and shadow, and worn details that make sense. What you can choose must stand out at once, and text must be easy to read. No random props as filler.
- **It feels alive:** a flickering lantern, a small reaction when you pick something, a satisfying moment when you equip it. Keep it quick, and never make the player wait.
- **Keep it easy to use:** thumb-sized targets, clear selected, locked and empty states, and a layout designed for both phone and desktop. Real buttons follow §2.

**Work in this order:** list every screen that uses the beige panel. Fully design **one** of them, the build screen with its new spell and skill icons, and send Daniel phone and desktop screenshots. **Wait for his approval,** then bring the rest into the same family.

## 10. The grumpy content review: what's inside the buildings (v2)

This is a second review, separate from §1. Start another fresh agent as the same bitter Redditor who has never played. **This time it ignores the visuals and judges only the content:** what you can actually do in each building, and whether it means anything.

**Scope:** every town building you can enter (the Forge, Training Hall, Vault, Museum and the rest), **except the Mine**, which stays as it is.

For everything inside, such as each upgrade, item, button and choice, it questions the thing's very essence:
- What is this really for? What changes in how I play after I get it?
- **Is it the same thing as its neighbour in a different costume?** The old Forge upgrades are the perfect example: Pickaxe, Drill, Fund and Lamp looked like four upgrades, but all four had one purpose, more coins. The way each got there seemed different but wasn't. That's one upgrade with four names.
- Is there a real choice here, or do I just buy everything in order of price?
- If this vanished, would anyone notice?
- Does this building have a purpose no other building has?

It writes a list per building: each thing, its true purpose in one short sentence, and what it's parallel to. **Things that share the same sentence are duplicates.**

**Then change the content based on that list:**
- Merge duplicates into one, remove them, or redesign them so each has a purpose of its own that changes how you play. A new name, a new icon or different numbers don't count as a fix.
- Don't add things just to fill the space a duplicate leaves. Fewer meaningful choices beat many empty ones.
- Every building ends with its own clear reason to visit.
- Respect Daniel's earlier decisions, such as endless training, relics at risk, and the Forge's weapon tiers and reforging. Anything that depends on the ores or relics waits for his approval of §6 and §7.
- Existing saves must keep working. If a removed upgrade was already bought, give the player fair value for it.

**One building at a time, starting with the Forge.** Push each one with a short report: what was parallel, what you changed, and why each remaining thing deserves to exist. Then have a fresh agent repeat the review on the result.

## Order of work and reporting

1. Buttons (§2) and the combat layout (§4).
2. The moustache and faces (§5), and stretched structures (§3).
3. The new icons (§8) and the build screen (§9). Stop for Daniel's approval before redoing the other screens, and carry on with the next steps meanwhile.
4. The grumpy review (§1), after the design work, so it judges the improved version.
5. The grumpy content review (§10), one building at a time.
6. The ore proposal (§6) and the relic proposal (§7) in writing. Build neither before Daniel approves.

After each step, push and report as described in §0, with before and after screenshots. Steps that wait for Daniel's approval don't block the others.

---

## Added by Daniel while the work was running (2026-12-22, typed in Hebrew)

- **Sounds.** A sound must fit who makes it, not how strong they are: the mole had an orc's or a troll's voice. It should sound like a mole, and the strong one may get a twist, for example a sound as it charges. A fight as a whole must never overwhelm the ear. The miner's hurt sound was a young knight's; it should fit the old miner and be gentler. The "No breath" sound was loud and annoying when the roll button is tapped again and again: remove it, or make it something very gentle (Claude chooses what sits most naturally).
- **Fonts.** Remember to change the font on things, also on the pages he is given.
- **For the design review (§1).** Look in the whole game for places where two lines sit too close to each other and look cramped, or where things almost run over one another, and fix them. His example: on the new Museum front, the door's outline is tight against the outlines of the pillars on both sides.

Later the same day, after playing the combat page (typed or spoken in Hebrew):

- **The fight's zoom.** Now it is a little too zoomed in; before it was far too little. Some empty tunnel and earth may stay, but not half the screen.
- **The roll.** He did not like the single circle that fills up every second or so. He wants three circles under the roll button that show how many rolls are left.
- **The knock-out screens.** A white rectangle with "Knocked out", Try again and Build. It needs a small entrance animation so that it doesn't just pop up, and a completely new design: a wooden sign with logs around it, in the game's own style, the style of the village. This one doesn't wait for the build screen's approval.
- **The characters' "vortexes"** (a garbled word; understood as their text bubbles): the outline is far too thick, they are too far from the characters, and their colour doesn't suit the game, as if it came from nowhere.
- **The mole's charge sound.** He doesn't like it: it sounds as if the mole just blows, breathing in and out fast, fast, fast.
- **A picture only, not for the game:** the miner with the rat's old eyes (round, black, glossy, a point of light). Sent to him.
- **The bubbles' text a tiny bit more faded.** Done: a softer brown instead of near-black.
- **The rat's old eyes come back** (his own second thought about §5; only the rat, the other creatures keep theirs). Done in both places.
- **A picture only, not for the game:** the miner with his own eye, coloured in the black of the rat's old one. Sent to him. He then picked it: that black is now the colour of every character's eye, in v2 and on the combat page.
- **The rat's jaw is very weird.** Done: a short lower jaw tucked under the snout; it opens from the cheek for a bite, with a real mouth inside.
- **All the black outlines in the game must be one colour**, not some faded and some black, a colour that fits everything. Done: the ink is the warm near-black the game already used most (`OUT`, #2b1d16). Two things made lines look faded: lamp light was painted over the drawing and washed the ink out (now it brightens the colours and leaves the ink alone), and some 45 lines had a dark colour of their own, the town's trees and bushes in the middle distance among them.
- **Arms that strike must be one arm** (2026-12-22): the mole's arm looked like two Lego parts joined at the elbow that simply fold. Every arm is one drawn shape from shoulder to hand, and a blow is a real animation of it, in v2 and on the combat page.
- **The hammer's blow** (2026-12-22): it looks like pulling the cord of a train's whistle. The hand is pulled up instead of swinging. It needs a real hammer movement, a swing.
- **The keepers inside the buildings** (2026-12-22): on entering any building, the character who runs it looks very small for the room. Fix it in every building.
- **The Vault seen from the valley** (2026-12-22): it looks terrible now. Redesign its outside completely.
- **The moles' nose** (2026-12-22): it looks like a flower. Only the pink circle stays.

## Screens that use the beige panel (§9)

1. The combat page's build screen: redesigned as the workbench (row 3b below).
2. v2, in the mine: the panel over a rig (upgrade it, or choose which rig to build on a bare vein).
3. v2, at the shaft: buy the next floor, go down, or wake the guardian.
4. v2, at the supply cart: take what gathered while away.
5. v2, in the Mine Lift: the floor keys.
6. v2, in town: "Enter the ..." in front of a building.
7. v2, in the Training Hall: the results after a game.
8. v2: Settings.

The HUD plates, the tutorial line, the fight's health cards and the test menu share the same paper but are not places to choose something.

## Progress

| Step | State |
|---|---|
| Sound effects (the work that was running when this message arrived) | pushed |
| Daniel's notes on the sounds, and the fonts on the pages | pushed: a mole's and a rat's own voices, a charge before the mole's heavy blow, an old man's low grunt, one soft breath instead of the "No breath" sound, fights 3 to 5 dB quieter |
| 1a Buttons (§2) | pushed: every frame clean, one even stitched line inside each button, whole round buttons on both pages, HUD plates one height |
| 1b Combat layout (§4) | pushed: a tall chamber centred in the space above the card and the thumb buttons, the whole arena in view on a computer, characters 8% larger on the phone and about a third larger on a computer; both pages keep clear of a phone's notch, and v2's fight no longer hides his boots behind the health plate |
| 2a Moustache and faces (§5) | pushed: the miner's moustache parts under his nose and thins out to its tips, with a few strands and the nose's shadow; every townsperson has a face of their own (head, nose, brows, mouth, age, hair, skin), all drawn with the miner's eye, light and outline; rat, Brute, King, town mole, birds and hens have his soft brown eyes instead of glossy black ones. The enemies' bodies are unchanged |
| Combat page: zoom, three rolls, words over the fighters | pushed: the camera stands halfway between the first page and the last one; the roll has three charges of its own (1.5 s each, a Perfect gives one back) under its button; words and health bars sit close to their owner with the drawing's own outline and lantern colours |
| Knock-out screens as a wooden sign | pushed: planks in a frame of round logs lashed with rope, let down on two ropes from above with a small bounce; it goes back up when the next fight starts. The same sign tells a won round. On a phone held sideways it is low and wide, so the miner stays in view. `active/?go=out` and `?go=won` lead straight to it. v2 has no such screen: there the miner says it himself |
| The moles' voices without breath | pushed: before a heavy blow the paws come down, the claws scrape the dirt, two short squeaks, then one squeal that climbs until the blow. No mole breathes any more, in fights or in town |
| Speech bubbles in v2 | pushed: warm parchment like the plates of the HUD, the same thin outline as the rest of the game, a tail that bends to the speaker's head and a box right over it. Lines are equally long. In town one person speaks at a time, and in a fight the miner's words stay on his own side, clear of the creature's intent |
| 2b Stretched structures (§3) | done, pushed: the mini-games' sign, Pickaxe Strike's bar and boulder, the Training Hall's boulder and the smith's anvil are redrawn. the Vault's relic rack is built from parts that keep their size on every screen. The rock above the mine tunnel has real stones instead of flattened ovals, its layers are wavy, and the stalactites and crystals grow out of the ceiling. Potions & Spells has a turned lectern on three carved feet and a thick old spell book with brass corners; both keep their proportions on every screen. The side tunnels in the mine and the combat chamber are hewn openings with a broken rock edge, down to the floor, and stand clear of the timber frames; the frames are real pit props (on stones, with knots, joined with iron straps where they are tall, knees let in, the lantern's rope tied round the beam). The Forge's weapon rack is a plank board in an oak frame: weapons hang on forged pegs or in a leather strap, tiers are brass plates on the beam, prices are paper tags on strings, an unforged weapon is its shape burnt into the planks, and the Wear and Save buttons sit on the board where the bubble never covers them. The shed beside the Mine is a small plank store under its own tiled roof, and a real trough on a strut comes out of its side wall and empties over the ore cart (the two long planks across its front are gone) |
| One-piece arms and real blows (the moles and the King) | pushed: each arm is one drawn shape that grows out of the shoulder, and every blow has key poses: weight back, paw behind the head, over the top in an arc, claws raking down to the floor, a short recovery. The heavy blow rears up with both paws overhead and slams them into the ground, where they stay while the mole is open. The arm that strikes passes in front of the miner. No timing or damage changed |
| The hammer's blow | pushed: a real two-handed swing. He leans back with the hammer behind his head, the hips go first, the head of the hammer lags, whips over the top and lands on the floor with his weight on it, then he brings it back to his shoulder. The same for the Pickaxe (short quick strikes, a big third one), stabs with either hand for the Daggers, steady work at a vein, the Pickaxe Strike game, and the smith, who now swings from behind his head onto the bar. Timings, reach and damage are unchanged. `active/?go=elite&w=hammer` opens a fight with the hammer in hand |
| The moles' nose | pushed: the eight petals are gone; the Mole Brute and the King, awake and asleep, have one round pink nose |
| Bigger keepers in every room | pushed: in the Forge, the potion shop, the Vault, the Training Hall and the lift the character stands in front, about a quarter of a phone's height and up to two fifths of a wide screen, with his things around him; checked on 16 screen sizes, short ones too. The smith rests his hammer while he talks, so his words never cover the blow |
| The Vault's outside | pushed: drawn anew as a stout round stone keep bound in iron, with a truly round forged door (hinges, three bolts that run into the stone, a brass handwheel with the keyhole), its name cut into the parapet over a row of small arches, and a weathered copper dome with a brass key for a weathervane. Gone: the flat box, the rope-like chains, the padlock, the sack and the coins. Direct link: `v2/?go=town&at=vault` |
| 3a Icons (§8) | done, pushed: all ten spells and skills, the roll and the guard are new drawings (`ICO`), used on the round buttons, the build screen, the spell book, the belt, the Forge's rack and for the fireball in flight. A button that can't be used keeps a full drawing in duller colours instead of a see-through one. The three weapons and the two edges are new drawings too, on both strike buttons and the build screen. The 12 relics are redrawn from scratch as well (`ICO.relic`): the same objects and names, now with real volume, wear and one telling detail each, in the Vault, the Museum, the Forge, the fights and the build screen. A lost relic's plaster cast keeps the dark outline, the Vault's hooks are longer so nothing is squeezed against a board, and `?go=vault` and `?go=museum` open filled with relics. The four potions, the coin, the gem and the mana drop are new as well (`ICO`), one drawing each for the shelf, the belt, the fight buttons, the HUD and every price; the shop's price labels hang on two strings. The last round: every framed achievement in the Museum is a small picture of the deed itself (a plastered rat, a shaft with its ladder, a rig, a full ore cart…), medals carry the stamp of their game, the enemy's intent signs, the horn on the sound button, the smith's hanging sign, the training hall's emblem and a floor's price tag are redrawn too. Left on purpose: the Forge's four upgrade pictures (their content changes in §10) and the build screen's Against tiles (they go with §9) |
| 3b Build screen (§9) | pushed, waits for Daniel's approval before the other screens: the miner's workbench by lantern light (`active/bench.js`). Boards of gear hang on rollers from an iron rail (Weapon and Edge, Skills, Spells, Potions, Relics, Against); what he takes flies down and lies on the bench: the weapon with its edge on the steel, a belt with two skill tokens, two spell sheets and three bottles, a carved tray with five hollows for relics, and the poster of the opponent. Tap to take or put back, or drag; a relic can be turned to its cursed side. A phone shows one board at a time, a computer all six. The five named quick builds are off the screen (no build names or recommendations in the game); `active/?go=bench&kit=1` to `5` lays one on the bench |
| 4 Grumpy design review (§1) | running. Four fresh reviewers looked at 231 pictures of the whole game (valley 111 items, rooms and Museum 124, fights 91, mine and training games to come). Part 1, the valley, pushed: roofs, beams, chains, ropes and chimneys that end somewhere; smoke, clouds, snow and tree light redrawn; stains, loose moss, brick patches and the dark shapes in front of the soil removed; soil with proper roots and stones that never overlap; the three secret gems lie in the earth; a cover sheet over the Sacrifice Machine that shows a machine; the mole never comes up behind the miner; a townsperson's words only while he is on the screen. Part 2, the rest of the valley, pushed: the Forge as a stone house with a real hearth, its smith with a proper braid; the Training Hall's door hangs from its rail, its sign is nailed to a fence; the Potions house, the Vault and the Museum's gable, door and windows drawn again where lines were tight; the Mole Den with a clear gap to its mailbox, flowers with stems and a tilled carrot bed; apples and blossom on twigs; trees far away with real trunks; caps, beards, shovel and head lamp of the townspeople; rope that is really wound; the same outline width on trees, bushes and flowers. Part 3, the keepers and the Forge room: arms and legs with the same outline as the body, no smudge on the smith's apron, his hammer goes up over his head and lands on the bar, brass wire glasses, the miner's own head lamp on every helmet, belts that go all the way round; the Forge has a stone hearth with a real arch and a chimney, a flagged floor, four boards with a picture of what they do and a price tag on a string, a rack whose tags are tied to the weapons, bins of ore and a basket; the Venom shows as a green sheen on the metal and a drop. Part 4, the Vault room (dressed stone and flagged floor like the outside, the charms' loops lie in the bend of their hooks, forged bands with the belt running behind them, the Celestial rainbow keeps its dark outline, the canary's face is free of bars, long relic texts fit between the belt and the warden): pushed. Part 5, the Training Hall (a whole window with the valley outside and soft daylight, everything on the wall evenly spaced and hung, the dummy on a wooden foot, the cart on a straight track, scales whose strings reach their pans, a sagging pit frame under boulders for Endurance, real medals on the signs, a locked station shows its price on its sign; plank walls everywhere have one line to a joint): pushed. Part 6, the Potions shop (the bottles stand on a thick shelf with two brackets and a paper price tag nailed under each; the belt hangs by its buckle and by a hole in the strap; the spell book lies on a carved console, on a wide screen on a turned lectern; clean wainscot and a board floor; the wax seal carries a pressed drop; long lines of the alchemist stay under the book): pushed. Part 7, the lift room (the inside of the lift house: a plank wall and a board floor, an open shaft behind two posts and a beam bound with rope, a cage of timber and iron that hangs from its rope and sinks behind the floor's edge, the slate on its peg, the floor plate screwed to the wall with clear lamps over every key, one lantern on the post), and Settings: pushed. Part 8, the Museum's inside (a new hall that fills the screen: even bays between fluted columns with lit lanterns, one stone band under the plaques, striped wallpaper, a panelled lower wall, a red runner on a slab floor in perspective, a closed oak door to leave by; every relic stands on its cushion without its hanging loop, under a small lamp; the journal in a proper glass case; every award a real object with a wire, a nail and a readable plate; dust sheets that slip off; easels for Broken relics; cards and words that never cover the exhibit or the miner; two quick arrow taps walk two exhibits): pushed. Part 9, the mine's rigs (every ore lies in broken-open hollows of a faceted rock; the drill rig is one machine: a frame with braces, a wheel, one rope with the drill on one end and the bucket on the other, a boiler with a piston at Lv 50; the drill goes into its hole and the bucket comes up in the same stroke; the level plate is nailed to the beam; a better frame at Lv 10, 25, 50, 100, 200, with a short change-over; the timber frames of the tunnel stand between the rigs and carry their lantern on a rope; numbers push each other up and never pile; the camera's zoom in a fight now moves the wall and the rigs together with the fighters): pushed. Part 10, the lift and the way down in the mine (the same cage as in the lift house, its gate open and its lamp lit, on a rope in a real shaft that climbs through the rock; the floor's plate nailed to the beam and the way up hanging under it on two chains; the way down is a pit with a timber curb and a ladder, lit from below once it is open; the price on a paper tag that hangs from the plate; floor 10 is packed with broken rock; the first frame and the first rig moved so that lift and way down both fit a phone's screen): pushed. Part 11, the mine's wall (one plan per floor gives every stalactite, stone, ore stone, crystal and pebble a place of its own, clear of everything else; stones lie in the wall instead of on it, ore sits in broken stones like the outcrops', crystals only hang from the ceiling, side tunnels run on into the dark, the geode is a real geode, the track has straight steel rails on sleepers that stick out; the green ovals, scratches, black humps, sawn-off crystals and roots across things are gone; the combat page has the same wall): pushed. Part 12, the supply cart (a peddler's hand cart: corner posts in iron staples carry the sign, the lantern hangs from the sign, and the three things it sells are on show, the best one you can afford glints; the three cards of its panel line up; the level plaque shows the percent beside the level, the bar under it is clean): pushed. Part 13, the miner himself (every dwarf stands in real boots with a toe cap and a sole, and lifts them when he walks; both hands of a blow pass clear above his cap and lamp, so the arm can be seen the whole way; one clean squint; the sleeping Burrow King rests on one broad paw instead of a tangle of claws; the bats are real bats; the floor's name stands in the rock above the tunnel, clear of beam and lantern): pushed. Part 14, the training games' shared frame and Pickaxe Strike (one line of instruction on one strip of paper that never covers anything and goes once you know; "Ready" and all news stand clear of the faces; the sign over the game lies lower on a phone held sideways; its bar is clean; chips of stone instead of see-through bubbles. Pickaxe Strike now happens in a real chamber of the mine, held up by the mine's own timber and lit by its lanterns; the pick lands on the boulder and the chips fly from there; the gauge is an enamel scale let into a plank, and its pointer never leaves the scale): pushed. Part 15, Cart Run (everything is seen from one angle now, from above and behind the cart: the ground, the rock on both sides and the rails roll together; lanterns stand on posts and give the light; the cart has a tail board and wheels that sit on the rails, hops from rail to rail with its shadow left on the ground, and is hit where its front is drawn; barrels, crates and sacks stand clear of the sleepers; silver is a cut stone all over the game, and the crystals in the Forge's bin lie on each other): pushed. Part 16, Ore Sort (a sorting shed: the ore comes through a hatch in the wall and slides down a board towards you, the last stretch of the board is painted for the bonus, a crate stands on the floor on either side, and what nobody sorts drops into a tub; two lanterns on pegs give the light, the pick, rope and sacks that hung on nothing are gone, a sorted lump hops in an arc into its crate): pushed. Part 17, Beam Brace (instead of nine floating squares, one lining of timber stands on the ground and holds back one face of rock: real cracks that fork and grow as the ring closes, a brace that is knocked in from corner to corner and breaks when the rock pushes again, rings that are truly round with even dashes, the key letters cut into the beams, two lanterns on the floor): pushed. All four training games are done. Part 18, the fights in v2 (a camera that keeps every creature and the miner in view on every screen, one plate over a creature instead of loose bars, numbers and words that never cover each other or the plates, a boulder that hangs in the ceiling, falls and leaves a hollow, beaten creatures that really fall over, real flames on a burning one, even dark over the whole picture): pushed. Part 19, the combat page (two frames with an open stage between them instead of a fence of posts, creatures walk out of the side tunnels instead of black holes in the floor, a knocked-out miner who sits on the ground beside his dropped tool, a creature outside the picture shows as a paper tab with its head at the edge, numbers and words keep off each other, a hit flashes red instead of making him see-through, the lanterns burn low behind the end sign; an ore stone in the wall holds one lump and no longer looks like a face): pushed. Part 20, the build screen (the straps of the boards end in a forged eye round the wheel's bolt, the lantern and the grindstone are seen from above like the table they stand on and throw their shadow away from the light, bottles stand on the shelf and no longer float over it, every relic has its name under it and ten relics hang on ten hooks, a brass plate says what the tray is for, a taken edge leaves its picture on the shelf, names on empty places are as dark as the others and no grain runs through a name, the posters carry portraits instead of small blobs, and the Shaving Mirror is a wall mirror with a ledge and the brush on it instead of a table mirror on a hook): pushed. Part 21, the last single items (the block of ore a beaten creature leaves is a broken stone with the ore standing out of it, it hops onto the path in front of the wall instead of sinking into a vein; the King's and the Brute's second arm reaches out as a whole arm while the first one is raised; the ribbon of the training medals has no smudge; on a phone on its side ×1 and Upgrade have one height and one line, lone titles sit in the middle; "Victory!" is no longer crowded by the last call): pushed. The second round, with four fresh reviewers and 276 new pictures, is written (valley 56 items, mine and training games 42, rooms and Museum 44, fights, arena and build screen 36); its items are fixed in small parts too. Part 22, the creatures (arms and rats' legs grow out of the body without circles, the fur ends in an edge on the paw, two feet, a paw passes cleanly before or behind the head; the ground itself heaves over the digging King and lifts the miner with it; rats still inside a tunnel stand behind those outside; the sign of a heavy blow is the claws in a red burst; heads on tabs and posters are never cut; the shielded rat sits under a round glass bell): pushed. Part 23, the plates and buttons of the fights (the camera on an upright phone frames everything from the ceiling beam to the whole track between the two plates, so no plate runs along a rail; the ring on the target lies on the creature and goes along with it; a creature's plate no longer cuts the skulls over the shaft, and a rig's board under a plate loses its letters for that time; the block of ore lies out on the path instead of before rock that looks like it, and always in the picture; the blue of the mana stays inside the rim, under the stitches; the counter hangs on the rim of the strike button, off the weapon; in the arena the three roll charges follow the curve of their button, the lamp has the colour of the weapon's edge as in v2, and no post of the mine stands where it looks like a leg of the end sign): pushed. Part 24, the mine itself (every lantern hangs by a wire handle over a real hook, peg, arm or rope; a beam is tied to its post by two crossed ropes and two turns round the post, no more plasters, also in the lift room and on the arena's end sign; a side tunnel has a floor that runs into the dark and always a gap of its own, clear of posts and steam boilers; the ore stones are broken blocks with a seam of ore running through; the rock of a vein is broken into crags instead of washed smooth; the Up sign hangs on two chains under the floor's sign; the ladder of the way down is one piece and ends clear of the price tag; the supply cart stands farther off, so its shafts no longer end in his beard; a loose boulder shows above and below the beam it hangs behind and falls out from behind it; the burrow of a creature lies in the wall, behind a rig's leg; also a real bug: when the picture's sharpness dropped during a training game, the gauge and the lining grew by half and ran out of the screen): pushed. Part 24b, the phone on its side and the speech bubbles (one low row of plates at the top with the middle left free, a low panel between the two walking buttons, which stand in the bottom corners, so nothing covers the miner's feet, a rig or the supply cart any more; the panels of the lift and of a building are as wide as their buttons; every price on the cart shows a coin; in a fight the creature's plate is one row; the lift room's slate and the Forge's rack stand clear of the plates; in the arena the left timber frame stands clear of your plate; a bubble keeps off signs, arrows, lanterns, the vein he works on and other people's faces, moves to the speaker's side or takes fewer or more lines for that, and stays where it is while you read): pushed. Part 25, the training games (his hands go back behind his head and come forward close over the cap, so no sleeve grows out of the crown; the result card stands beside the scene on a computer and the sign is pulled up out of its way on a phone on its side; Strike's gauge goes when the run is over, its pointer is one piece of iron; Done hangs from the sign on a chain on an upright phone; in Cart Run the lantern posts are seen from above like the ground and throw their light on it, every boulder lies over both rails and never comes twice in a row in the same shape, the walls run into the dark without a straight edge; the slide's joints in Ore Sort run between the letters of BONUS and never behind a lantern; the rock of Beam Brace is broader than its frame on every side, stands on the ground, and a crack ends where the rock ends; no dents in round lumps of ore): pushed. Part 26a, the Museum (a true arch and clean leaves for the door inside and outside, columns that carry the band and stand on the floor, broad blocks instead of the zip, the journal as an open book in its case, rings that hang on their nails, sheets that fall from the nail and the frame's corners, softer lamps, the tuning fork on its sounding box and the tally stick on its side, the canary with room in its cage, sketches on the easels, one letter size on all plates, "plaster copy" on a lost relic's plate, the sound button in the row on a computer, hands beside the beard, the level's letters no longer cut at the top): pushed. Part 26b, the other rooms (on a phone on its side every keeper stands in front at the left, as big as upright, and "Back to town" is in the middle at the bottom, where the "Enter" button was; the Forge's chimney runs up to the ceiling and its price tags hang on strings; floor boards and flagstones get wider toward the viewer and no joint runs beside a table leg, a sign or a button; the Vault's belt hangs from both iron bands with its buckle free, and hooks and rings have the full outline; the lift room's lantern hangs on an iron hook in the frame, the slate's cord runs to two knots; the spell book lies on a board with two brackets or on its lectern, its page corner is folded paper, the bear claw hangs on its string and the round flask stands on a flat foot; ears drawn over the whiskers and the arm of the glasses, the foreman's nose clear of his brim; the horn on the sound button is whole): pushed. Part 27, the valley: 27a, the smith and the Forge from outside (the smith's hammer comes up past his face, goes behind his head and swings over and down, the arm never grows out of his face, and the raised hammer is whole on every screen of the Forge; a straight chimney with one course and a clay pot, clear mortar along every wall's edge, an ivy with a woody stem that stands on the wall and in the earth, fire light behind iron bars, the hammer sign's strut and ball clear of its chains, earth banked against a wall without an ink line that stops in the air, crows with real legs that hold on to ridge, slope, beam and ball): pushed; 27b, the Mine's tower and the Potions house (one hoist rope from the wheel's rim down to the ore store, a flag pole that stands on the crown beam and shows only where there is sky for it, no beam or lashing half hidden behind the roof's tip, a coil of rope that hangs on its peg, the man beside the Mine is the operator from the lift room; a straight chimney with a clay pot, a door of four boards clear of its frame, the crescent whole on its ball, the flask sign clear of its bracket; a townsman's bubble that the screen's edge would push over his face goes above his head): pushed. 27c, the barn (its posts stand on a sill, the door's rail is bolted to the wall, the washing hangs on one real rope, the banner's bar is lashed to its pole, the fence starts at the barn, a readable badge, the coach's grin clear of his beard): pushed. 27d, the rest of the valley (the Museum's wall has no joint beside a column or the door and its top step carries the columns with an edge to spare, the covered machine's porthole, rope and slipped sheet each have their own room, fruit hangs from under cushions of leaves and blossom sits in bunches along them instead of on stuck-on twigs, the flowers and toadstools of the bank come out of the ground, a buried gem moved off the carrots to clear ground by the Vault, the miner's buckle that only showed as scraps through his beard is gone): pushed. The workbench (the lantern's handle turns on two bolts, its guard runs round the glass and stands in the burner's ring; the table's boards grow wider toward the viewer and no joint runs along the belt, the tray, the note or a handle any more): pushed. With that every item of the second review is done, apart from what waits for Daniel (the blades of grass at the hedge's foot, the look of the enemies) and what is meant to be so. Open question for Daniel: the small green triangular blades at the foot of the hedge |
| 5 Grumpy content review (§10) | the review is written: 60 things in seven buildings, 40 of them fine, 3 worth keeping by half, 17 duplicates or things without a purpose. The changes come one building at a time, the Forge first |
| 6a Ore proposal (§6) | written, waits for Daniel: `V2_ORES.md`, five ores with a verb each (Copper joins, Silver cleanses, Gold tempts, Crystal remembers, Diamond goes through), four uses in different places for every one. Nothing is built |
| 6b Relic proposal (§7) | in work: the 20 abilities are rewritten for the active combat and run in a simulator (thousands of belts of five); build only after approval |
