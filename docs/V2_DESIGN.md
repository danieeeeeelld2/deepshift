# Deepshift v2: design

This is Daniel's updated plan for v2 (21 Dec 2026), saved word for word, followed by his relic update, which wins where the two disagree. It replaces the first v2 brief, which is still in git history (commit 89065f6). The build status, what carries over from the first build, and the decisions made while building are at the end, under "Build log".

---

Deepshift v2: UPDATED plan (this replaces the earlier v2 message)
You may already have started v2 from the first message. Don't throw work away: where something you built already meets the intent below, keep it. Markers: [NEW] means added in this revision and [CHANGED] means revised.

## 0. What to keep, change and drop
Keep: the /v2 copy with its own save, the art rules, Worlds 1–2, semi-active combat built on a timing ring, enemy telegraphs, elites and guardians, "losing costs only time", the 4 weapons, Shock and Venom, the 6 skill names, the relics and sets shown in the Museum, 3 saved loadouts, the test menu and V2_BALANCE.md.

Change:
1. The save key (a bug to fix now). `deepshift-v2` is the root game's old key: the root game imports from it whenever it has no v3 save. Use `deepshift-next`, and remove the old-key import from the v2 copy.
2. The flow rules (§2) apply to everything. [NEW]
3. Creatures wake from mining noise instead of on a timer, and groups follow an attack-token rule (§4). [CHANGED]
4. The controls: two thumb pads instead of gestures (§4).
5. Signals are in-world. Lift-button lanterns, NPC lines and physical cues replace the goal chip, banners and badges (§9). [CHANGED]
6. Gem sources: fights are the main repeatable source, but floors and secrets still give gems (§6).
7. Guardians replace the current Miner Lv and stat gates (§3).
8. Slice A now has 3 weapons and 12 relics, and Bombs move to Slice B (§11). [CHANGED]
9. Smaller changes:
   * Ores are tied to worlds.
   * Skills also come from training medals.
   * A brew is whatever sits in the potion slot.
   * The Armory is a rack in the Forge.
   * Miner's Greed and the Pickaxe perk are redefined.
   * Relics now come in 6 rarities (Daniel removed Uncommon), plus Cursed relics and relic Shards (§5).

Drop: swipe gestures in combat, and every "SOON" sign. Keep every town building, because Daniel likes their art (the Mole Den's peeking mole included). Here is what each unfinished one does in v2:
* Sacrifice Machine (Slice B): the relic fuser. Feed it 3 relics of the same rarity for a chance at one relic of the next rarity up.
* Vault (Slice A): it becomes real. It's where relics are kept safe (see "Risk: carried relics" in §4).
* Mole Den: stays as a decorated, closed building until it gets its own feature. Tapping it gives a short line from the mole. Never show a placeholder sign.

## 1. Daniel's standing decisions
* Combat is semi-active, like Swords & Souls, not twitch.
* Enemies appear on floors you already own, and rare ones drop more.
* Builds go deep, and some are broken on purpose.
* Floors you buy are kept forever. No reset may wipe them unless Daniel approves it.
* Rejected: bosses attacking rigs or floors, and a lift-ride animation.
* Art: the hand-drawn Swords & Souls look, uniform outlines, nothing bolted on, and every new visual designed as one natural whole. Portrait phone, played with one thumb.
* [NEW] Great game flow. One activity leads into the next on its own. Every system makes sense inside the world, and there's no dead time.

## 2. [NEW] Flow rules (apply them to every feature)
1. Rewards land where they're used, and you see them arrive.
   * Ore piles up at the Forge.
   * Relics appear on Museum pedestals.
   * Gems drop from the creatures you beat.
   * Away-time coins fill the ore cart by the lift (today's best moment: keep it).
2. Every gate is something in the world. It's a guardian at a sealed shaft or a cracked anvil, never a rule in a toast.
3. Characters talk, the interface doesn't. Hints, goals and events come as one-line speech bubbles from the miner, the smith, the trainer or the lift operator, only when relevant. Toasts and the hint bar are a last resort.
4. No commute. Walking is for work (veins, creatures, secrets), never for getting somewhere. Any trip with nothing to do along the way should take about 3 seconds at most.
5. Every ending points to the next thing.
   * A results card, a guardian win or a Forge purchase each ends with one natural next step: a line, a glowing lift button, or the door you walk out of.
   * "Done" never leads to an empty menu.
6. One verb, one visual language.
   * The gold ring is your timing, in mining, training and combat.
   * The red ring is danger.
   * A gold glint means something to find.
   * The same sounds are used everywhere.
7. Every upgrade shows on the miner or the mine. A new tool in his hand, a new part on a rig, a heavier swing, a lantern lit on a lift button. Never only a silent +% number.

## 3. Worlds (the reason to go deeper)
Floors come in worlds of 5. Each world has its own palette, ore, ingredient and 2 enemies, and a Guardian on floor 5 seals the way down.
* W1 Topsoil Tunnels (F1–5): Copper and Glowcap. Tunnel Rat and Mole Brute. Guardian: Burrow King.
* W2 Crystal Caverns (F6–10): Silver, Crystal (the same ore as today's) and Echo Moss. Crystal Crawler and Shard Bat. Guardian: Prism Golem.
* Later, design only: W3 Magma Veins (Gold) and W4 Sunken Hold (Mithril).
* Remap `veinType` so each world brings its own ore. Today silver appears from F3, gold from F7 and crystal from F14. A rare vein of the next world's ore on floors 4–5 can serve as a teaser.
* Guardians replace `floorGate`. [CHANGED] The guardian waits, asleep, in the sealed shaft. Its plaque shows 1–3 skulls by how strong it is compared with you, instead of a "Power X" number.
* Entering a new world is an event: the palette changes and the town gains a fully designed building (W2 opens the Alchemist).
* Rebalance the cost curve. Today each floor costs about 2.7× the last while ore value grows about 1.45×. Make it flatter inside a world, add a jump at each world, and make guardians the main wall. Re-run the balance sim.
* [NEW] Journal pages. The floor-5 geode of each world holds one page about the lost dwarf city. It's shown in the Museum as text on parchment.

## 4. Combat (portrait, one thumb)
Fights happen in place on the floor and last 15–40 seconds. The camera eases in. The panel and arrows hide during a fight and a combat bar takes the bottom third.

Controls:
* Strike pad (large, right): tap to strike, and hold to use the weapon's heavy attack.
* Guard pad (left of it): press to guard. A press just before a hit lands is a perfect parry and counters. Judge it on pointer-down, so there's no gesture delay.
* Above the pads: 2 skills with cooldowns and 1 potion. Add a left-handed mirror toggle in settings.
* Rings: a gold ring is your timing (the same ring as the mine's Power tap and Pickaxe Strike; a perfect tap is a crit). A red ring is an enemy's wind-up closing on the miner, meaning "guard now".
* Keep combat numbers small (HP in the tens to thousands) and separate from coin math.

[NEW] The mine fights with you. This is what makes the combat Deepshift's own and not a Swords & Souls arena. The fight happens inside the mine, and the mine takes part:
* Rubble: a strike on a vein or on loose ceiling rock during a fight drops rubble on the enemy below it.
* Ore loot: a fallen creature leaves an ore chunk that you mine on the spot.
* Lamp: your lamp can dazzle a creature for a moment.

[NEW] Rigs fight with you. Bosses never attack rigs, but rigs help: each Lv 10+ rig within reach of a fight gives one assist per fight, such as a steam burst or a thrown ore chunk. A Blast Rig's assist is bigger.

Each enemy has a job, so builds have a home and a weakness:
* Tunnel Rat: packs of 3 with low HP. Favours Bombs and Shock; slow for the Warhammer.
* Mole Brute: armoured until staggered or parried, with a big telegraphed slam. Favours the Warhammer and parry builds.
* Crystal Crawler: heavy armour and slow. Venom (% of max HP) ignores the armour.
* Shard Bat: comes in pairs, flies erratically and dodges charges. Favours Daggers and Shock.
* Guardians: 2 phases in the slice. Burrow King burrows and calls rats. Prism Golem splits into shards.

[NEW] More than one enemy (groups):
* One encounter, not one creature. "At most one waiting per floor" means one encounter, which can be a group (3 rats, 2 bats). Slice A allows at most 3 in a group.
* Positions:
  * The group lines up side by side on one side of the miner: the side of the crack it crawled out of. It never surrounds him, so one thumb is enough.
  * He auto-targets the nearest one. Tapping another enemy in the scene switches target.
* Attack token: only one enemy winds up at a time, so there is only ever one red ring and guarding never becomes chaos.
  * The others shuffle, wait or reposition, and their wind-ups queue with a short gap.
  * The gap shrinks a little as the group grows, so groups feel busier but stay readable.
  * A parry counters whoever holds the token.
  * Guardian adds follow the same rule, and never wind up during the guardian's own wind-up.
* Builds and groups: groups are where area builds shine, and single brutes are where focused builds shine.
  * Warhammer: its heavy cleaves the first two.
  * Shock: chains to the next enemy.
  * Venom: spreads on death, with a relic.
  * Daggers: strongest against a single target.
  * Bombs (Slice B): hit the whole line.
  * Rig assists: hit the target the miner has picked.
* Rewards: each creature drops its gems where it falls, and the drops fly to the miner when the last one goes down. If you lose, you keep what has already dropped.

[CHANGED] Where fights come from: mining noise.
* Working a floor makes noise. Power-tap streaks and hand mining fill it fast; rigs fill it slowly, also while you're away.
* There is no bar: dust falls, the wall trembles, a crack spreads. When the noise is full, eyes glint in the crack and an encounter waits there.
* At most one encounter waits per floor. It never interrupts a streak and never touches rigs. Tap it to fight.
* Elites: about 1 in 15 encounters has a glowing elite, with one affix (Shielded, Swift or Splitting).

[NEW] Guardian rematches (the day-30 loop). A beaten guardian can be fought again at higher Depth Heat for better relic drops, racing your own best time. Each week one Heat mutator rolls from the unused CURSES list (Flooded, Cave-in, …). Nothing is wiped.

[NEW] Risk: carried relics (Daniel's decision: losing must really cost something).
* Carried relics are active. The miner carries up to 5 relics (Daniel's choice), all of them active. Five slots leave room for real synergies: for example, a full 3-piece set plus 2 rule-benders that twist it. Your build and set bonuses come from what you carry.
* Relics in the Vault are safe but do nothing. You choose what to carry in town, at the Vault, before going down. You can't swap relics in the mine.
* Losing a fight loses every relic you carry, forever. There's no dropped bag and no second chance to win it back. (Daniel was clear: a second chance means you'd just fetch your strongest build from the Vault and recover everything, so there'd be no real risk.) The miner is knocked out and wakes at the lift. The fight's loot is lost and the creature waits.
* Coins, rigs, floors and gems are never at risk. The stake is the build itself.
* The Museum keeps the record. It shows every relic you've ever found, as a sketch or a replica, even after you've lost one. So the collection is never wiped, only the power.
* Never a surprise: before a guardian or elite fight, the miner names what he's carrying ("I've got the Echoing Bell on me... sure about this?"). During any fight, the carried relics show as small charms on his belt.
* This makes every trip down a real choice: carry your best relics and be strong but risk them, or leave them in the Vault and play it safe.

Losing and the first fight:
* Losing: you lose your carried relics as above, and the creature waits for a rematch.
* First fight: a single scripted creature on F2 that teaches strike, then guard, then parry, one line at a time. The first group comes after that.

## 5. The build
Weapons are forged at the Forge. Each one changes the rhythm of the ring, in combat and on the mine's Power tap:
* Pickaxe: the standard ring. Its Power-tap streak cap is +5. (This replaces "mines faster", because hand mining is already too strong.)
* Warhammer: a slow, wide ring that builds Stagger; a full bar stuns. Its heavy cleaves 2 targets. In the mine, a perfect tap cracks the vein for one big burst.
* Twin Daggers: a fast, small ring, and every hit adds element stacks. In the mine, the Power streak builds twice as fast.
* Bomb Satchel (Slice B): tap plants a charge that resolves 2 seconds later; hold throws it. In the mine, a charge pays out the floor's rigs for 3 seconds.

Elements: Venom (Glowcap, W1) deals % of max HP over time. Shock (Crystal, W2) chains, and its stacks speed up your next skill. Burn and Soul come later.

Skills (2 slots):
* A Gold medal teaches a skill: Pickaxe Strike gives Ground Slam, Cart Run gives Smoke Step, and Beam Brace gives Rock Shield. Ore Sort's Gold raises loot luck. [CHANGED] The trainer teaches it in person, as a move.
* Burrow King teaches Detonate, Prism Golem teaches Spark Chain, and elites drop Second Wind.

Potion slot = your brew. Slice A has one basic tonic. In Slice B the Alchemist brews Berserker, Stoneskin, Quickdraw and Volatile Tonic from ingredient sets.

Relics (Museum pedestals):
* 20 relic types in all (12 in Slice A, 8 in Slice B):
  * 4 sets of 3 (Plaguebearer, Bulwark, Stormcaller, plus one more of your design), each with a set bonus at 3 pieces;
  * 4 standalone rule-benders;
  * 2 Cursed relics;
  * 2 Shard relics. With 5 slots, a build is roughly one set plus two twists, or two half-sets chasing a cross-set synergy.
* [NEW] Rarity (Daniel's decision: many sources, hard to get, and great relics are VERY rare).
  * Every relic drop rolls a rarity, which scales its effect. The rarities, with their frame and glow colours:
    1. Common: grey.
    2. Rare: blue.
    3. Epic: purple.
    4. Legendary: gold. Adds one extra rule-bending line to the relic.
    5. Mythic: red. Adds a second extra line.
    6. Celestial: the top rarity, almost mythical. The charm shimmers through every colour, slowly cycling like a rainbow. It has a unique twist found nowhere else.
  * The same relic at a higher rarity is a real upgrade, so finding your favourite relic again at a better rarity is exciting, especially after losing one.
  * [NEW] Cursed relics: a different kind of relic, not a rarity. They're hugely powerful but come with a real drawback. Examples:
    * double damage, but you take 50% more;
    * triple mining speed, but creatures wake twice as fast. They have a dark, cracked frame. Some builds will be built entirely around cancelling a curse, and that's intended.
  * [NEW] Shards: broken relics.
    * Each Shard relic is split into 3–4 fragments, hidden at different depths (secrets, elites, guardian rematches, rare mining strikes).
    * The Museum shows the empty outline filling in as you collect them.
    * When all the fragments are found, the smith forges them together. The result rolls Legendary or Mythic, with a small chance of Celestial. That's a moment of tension: the smith hammers, sparks fly, and the frame colour is revealed last.
  * Sources, all of them hard:
    * Elites: the main source.
    * Guardians: the first kill is always Rare or better, and rematches at higher Heat improve the odds.
    * Secrets: one-time named relics.
    * Mining: a tiny chance when you crack a vein during a Power streak ("You struck something!").
    * Town asks: an occasional relic as the reward.
    * Shards: see above.
    * The Sacrifice Machine: fusing (Slice B).
  * Starting drop table for elites (tune with the balance sim):
    * Common 58%, Rare 28%, Epic 11%, Legendary 2.5%, Mythic 0.5%.
    * Celestial never drops from normal sources. It comes only from Shard forging, or as a tiny chance from guardians at max Heat.
  * Pacing targets:
    * first Rare in about a day;
    * first Epic in about a week;
    * first Legendary after weeks;
    * Mythic is rare even for veterans;
    * Celestial is a story people tell.
  * A Legendary or better drop is an event: the screen dims, the relic rises out of the rock in its colour, and the town bell rings next time you're up. Since a lost fight destroys carried relics, choosing to carry a Mythic or Celestial is the biggest decision in the game.

Armory: a weapon rack in the Forge, with free respec and 3 saved loadouts. Switching loadouts happens in town, because relics come from the Vault.

[NEW] The miner carries his build:
* His weapon is in his hand.
* His lamp glows in his element's colour.
* Relic charms hang on his belt.
* Later, a shareable Build Card shows the loadout, a generated build name and his best guardian time.

Target builds:
* Slice A: Thousand Cuts (Daggers + Venom), Bell Wall (Warhammer + parry), and Greedy Pick, which is overpowered on purpose but needs your rarest relics carried, so it's high risk.
* Slice B: Storm Bomber.

## 6. Economy (the reason to go back up)
* Rigs are the main income.
  * Today the auto-swing beats rigs: on F2, after 52 seconds of Strength training, swings paid about 20 coins/s while a new rig paid 1.4/s.
  * Target: at matching investment, a floor's rigs earn about 3× the auto-swing.
  * Strength should boost Power taps and combat damage, not raw auto-swing yield.
* The HUD shows total income (rigs plus your average mining).
* Gems: fights are the main repeatable source. Buying a floor still gives its one-time gems, and secrets still give gems.
* Ore stockpile: rigs still pay coins, and each rig also trickles its ore into a stock that piles up visibly at the Forge. Forge recipes use ores from several depths.
* Ingredients grow as nodes on owned floors and drop from creatures.
* Slice B: the Blast Rig (pays in bursts) and the Conveyor (boosts its neighbours).

## 7. Training (stakes and mastery)
* Runs stay endless (Daniel's choice). A run still ends on a miss, but instead of restarting at once it shows a results card: score, medal (Bronze, Silver or Gold), XP gained and best score, with "Again" and "Done" buttons.
* Even out XP per minute across the four games. Today Strength reaches Lv 16 in 52 seconds while Cart Run reaches Lv 5 in 45.
* Medal gates: a stat can't pass Lv 10 without Bronze, Lv 20 without Silver, or Lv 30 without Gold in its game. The trainer explains this once.
* Stats keep today's economy effects and gain combat ones:
  * Strength: damage.
  * Agility: speed and the parry window.
  * Endurance: HP, and rigs +5% as today.
  * Appraisal: crit and loot, and ore +6% as today.
* Ore Sort uses the ores the player has found.
* [NEW] On "Done", the trainer names what changed and where to try it, for example: "Your swing hits harder now. Go test it on that Brute."

## 8. [NEW] Town life
* Asks, not quests. One NPC at a time asks one thing in a speech bubble, with a reason. For example, the smith: "My anvil cracked. Bring me 50 Crystal." The reward is in-world: the smith forges you something, or the trainer teaches a move. There's no quest log, no list and no timer.
* Why go back up: a speech bubble over a building (the smith has a new recipe ready, the trainer wants you) shows from the lift, so the trip has a reason before you take it.

## 9. [CHANGED] Flow and playtest fixes
These are the breaks seen while playing the current game, each with its fix.

Going down and up:
* Today: going down takes four steps (the "Enter the Mine Lift" button, then the lift room, then a brass button, then the cage). Coming up lands you inside the lift room and needs "Back to town".
* Fix: tap the lift to go in, and tap a brass button to ride (a cut). Riding up still arrives in the lift room with the rising cage (Daniel asked for this, so keep it); from there one tap on the door takes you to town. Each floor's cage has the same brass panel, so you can go floor to floor directly.

Commuting in the mine:
* Today: the shaft down is at the far right, the lift at the far left, and every new floor starts you at the lift. Buying floors means walking the whole corridor each time (about 15 seconds on F1, longer deeper down).
* Fix: the sealed shaft to the next floor sits beside the lift cage, so the floor stretches out from the lift and you walk only to work. Tapping an arrow walks to the next stop and holding walks freely (since 2026-12-24 an arrow walks only while it is held, everywhere). Base speed goes up 50%. The lift returns you to the vein you were working.

Town errands:
* Today: a lift → Forge → Training → lift round trip is about 20 seconds of walking plus 4 room changes.
* Fix: one tap on a building walks you there and goes in. Leaving a room puts you outside its door. In town the miner jogs.

Gates: "Floor 10 needs Agility Lv 2" in a toast becomes the guardian at the sealed shaft (§3).

Silent upgrades:
* Today: a Forge drill upgrade changed only the HUD (+19/s to +26/s), and 844 XP of Strength showed nowhere.
* Fix: the smith hands you the item. On your next visit the new part is fitted on each rig with the existing milestone fanfare. The first swing after training hits visibly harder.

Events in a HUD corner:
* Today: the gold rush and the floor number take turns in the gem box.
* Fix: gems stay fixed on the right. The floor number goes on a plaque by the lift. For a gold rush, the town bell rings, the lift operator calls out the floor, its brass button glows gold, and the vein sparkles on arrival (+70 per swing against 2.4 normally).

The tutorial voice:
* Today: the parchment hint bar ("Walk right to the shaft…").
* Fix: the miner says it once, in a bubble, only when you hesitate. The goal chip is dropped. The next goal is chalked on the lift room's board, which already shows "Deepest floor / Rigs per second", and the miner mentions it when idle.

Power ring:
* Today: the game's best active moment is never introduced.
* Fix: on F1 the first rings are slow and the miner says "Tap when the ring meets the circle" once. Tapping fast should not silently reset the streak without feedback.

Vein hidden: the miner settles beside a vein, facing it, never in front of it. Arrow-walking stops there too.

Secrets, floor progress and creatures on the lift buttons:
* Secrets: the crystal and geode glint every few seconds.
* Floor progress: each brass lift button has 3 lantern pips (rigs at Lv 10, secrets found, elite beaten).
* Creatures: a button rattles when an encounter waits on that floor.

Supply cart:
* Today: the cart shop is invisible until you stand on it, and its sign isn't tappable.
* Fix: the newest affordable tool sits on top of the cart and glints, and tapping the cart or its sign walks you there.

Repeated ceremony: the big "Floor N" title shows only on first arrival. Revisits get just the plaque.

## 10. Art budget (one hand-drawn HTML file)
* Draw each creature as one whole, but share motion skeletons: crawler (Rat, Crawler), brute (Mole Brute, Burrow King, Prism Golem) and flyer (Bat).
* Each creature has 6 states: idle, wind-up, attack, hit, stagger and death, plus a shuffle step for waiting in a group.
* Weapons reuse the miner's swing, with a wind-up for heavy attacks.
* Skill effects are shapes in the house style.
* Elites get a glow plus an affix mark.
* Noise is shown with dust and cracks, not a bar.
* Keep a steady 60 fps on a mid-range phone at DPR 3, with up to 3 enemies plus effects, and cap particles.

## 11. Build order and "done"
Slice A (World 1, playtest before moving on): [CHANGED]
* the save-key fix
* the flow rules (§2) and every fix in §9
* training (§7)
* town asks (§8)
* the combat core with pads, rings, groups with the attack token, and rig assists
* the Pickaxe, Warhammer and Daggers, done deeply, plus Venom
* Ground Slam, Smoke Step, Rock Shield and Detonate
* 12 relic types: the Plaguebearer and Bulwark sets (3 each, with their idle bonuses), 4 rule-benders (Thousand Cuts, Echoing Bell, Clockwork Heart and Miner's Greed), 1 Cursed relic and 1 Shard relic with its fragments in World 1. Plus all 6 rarities and 5 carried slots.
* mining noise and elites
* Tunnel Rat, Mole Brute and Burrow King
* the Museum, the Armory rack, and the Vault with the carried-relic risk
* the miner carrying his build
* the gem changes and the ore stockpile

Done means playing a fresh save to Burrow King with two loadouts that feel different, including one rat group and one lone Brute, with no step that feels like dead time.

Slice B (World 2):
* the Bomb Satchel and Shock
* Spark Chain and Second Wind
* 8 more relic types: the Stormcaller set (with Fuse Charm as one of its pieces), the fourth set, 1 more Cursed relic and 1 more Shard relic (fragments in World 2), to make 20
* Crystal Crawler, Shard Bat and Prism Golem
* the Alchemist and brews
* the Sacrifice Machine fuser
* the Blast Rig and Conveyor
* guardian rematches with Heat
* the Build Card

Done means playing a fresh save to Prism Golem with two builds, then tuning.

Throughout:
* The old tests pass on the root game.
* Keep `?test`, and add a test menu that unlocks everything.
* Write V2_BALANCE.md.
* Push, and report the v2 link with a short guide to the builds.

## OPTIONAL: The Shift (delete this whole section if Daniel says no)
**Dropped (Daniel, 21 Dec 2026): The Shift is out. Kept here only as a record.**

This is a long-term loop that keeps every floor and rig:
* A Shift lasts 3–5 days. It sets a coin quota across all your owned floors, plus 1–2 rolled modifiers from the CURSES list that pay extra.
* The lift operator announces it, and his chalkboard tracks the quota.
* Meeting the quota pays a relic roll, or a missing fragment of a Shard relic.
* When the Shift ends, only the quota and the modifiers reset. Owned floors, rigs, gems, training and relics all stay. The unused quota and timer fields in the floor state can be reused.
* A floor-wiping prestige is not part of this. Build it only if Daniel explicitly approves it.

---

## Relic update (follow-up to the updated plan, 21 Dec 2026)
Daniel's message, saved word for word. Where it disagrees with the plan above, this wins.

---

Deepshift v2: relic update (follow-up to the "UPDATED plan" you already have)
This follows the "Deepshift v2: UPDATED plan" message. It changes only the relics: §0, "Risk: carried relics" in §4, "Relics" in §5, the relic lines in §11, and one line in The Shift. Everything else in that plan stands. Where the two disagree, this message wins. If you already built sets, Shard relics or the separate Cursed relics, convert that work instead of throwing it away.

### 1. Removed (Daniel's decisions)
* Sets and set bonuses are gone. That includes the Plaguebearer, Bulwark and Stormcaller sets, the fourth set and their idle bonuses. No group of relics gives a bonus for being carried together.
* There's no synergy system. No tags, no bonuses for carrying several relics with the same tag, and no hidden combo list. Synergy comes only from each relic's own mechanic (§8 below).
* Cursed and Shard relics are no longer separate kinds of relic. Cursed and Broken are now labels that any relic can drop with (§3). Drop the old split of 4 sets, 4 rule-benders, 2 Cursed and 2 Shard relics.

### 2. The relic pool
* 20 relic types in v2 (12 in Slice A, 8 in Slice B), all standalone.
* Daniel plans to grow this to about 400 types later. Build relics as data: one table row per relic with its effect hooks, so adding a relic means adding a row, not a new system.
* Every relic reads in one line and is fun on its own.
* Mix the roles across the pool: producers, payoffs, converters, copiers and rule-benders (§8).
* A few relics act on the economy instead of combat, for example faster ingredient regrowth or stronger rig assists. That makes a build an economy choice too.
* Carried slots stay at 5. Daniel considered 7 and kept 5, so every choice hurts.

### 3. Labels instead of a rarity ladder
Every relic drop rolls one label, and the relic shows it as a single label with its own frame and glow. There's no rarity-list screen: you see the relic and its label.
* Common: grey.
* Rare: blue.
* Epic: purple.
* Legendary: gold, with one extra rule-bending line.
* Mythic: red, with a second extra line.
* Celestial: almost mythical. The charm shimmers through every colour, slowly cycling like a rainbow, and it has a unique twist found nowhere else.
* Cursed: a dark, cracked frame (§4).
* Broken: a fragment with a cracked outline frame (§5).

Any relic type can drop with any label, so every relic has a Cursed version and can be found in pieces. The same relic at a better rarity is a stronger version, so finding a favourite again is exciting, especially after losing it.

### 4. Cursed: the curse must really hurt
This replaces the old mild examples (double damage but you take 50% more). A curse is never a small minus you can shrug off. It's a real problem that changes how you play every minute you carry the relic.
* Upside: the relic's effect is about 3× its normal value, or becomes unique.
* Downside: one harsh curse, rolled from a pool and shown in red under the relic's name. Starting pool:
   * Glass Bones: every hit that lands takes 40% of your max HP.
   * Severed Guard: you can't guard or parry at all, and the Guard pad is chained shut.
   * Bankrupt Hands: while you carry it, rigs on every floor earn nothing.
   * Restless Dark: creatures wake 3× faster on every floor you own, and every encounter is a group.
   * Doom Pact: if you lose a fight while carrying it, one random relic in your Vault is destroyed too.
   * Shatter: after every fight there's a 1-in-15 chance it destroys itself.
   * Glutton: it takes 2 of your 5 slots.
   * Bound: once you carry it down, you can't put it back in the Vault until you've won 10 fights in a row.
* Cleansing is possible but very expensive. At the Sacrifice Machine (Slice B), sacrificing two Epic or better relics turns a Cursed relic into its normal version at a random rarity. Most players will either live with the curse or build around it.
* Builds made entirely around a curse (a no-guard build for Severed Guard, for example) are intended, and they should be hard.

### 5. Broken: fragments the smith forges
This replaces the Shard relics with 3–4 fragments hidden at set depths.
* A Broken fragment does nothing on its own and takes no carried slot.
* It takes 3 Broken fragments of the same relic to make it whole. The Museum shows its outline filling in as you collect them.
* Fragments drop at random anywhere: from elites, secrets, guardian rematches and rare mining strikes.
* The smith forges them together, and the result rolls Legendary or Mythic, with a small chance of Celestial. Keep the moment of tension: the smith hammers, sparks fly, and the frame colour is revealed last.

### 6. Pure luck, no progression gating (Daniel's decision)
* Every relic type and every label can drop from the very first elite on floor 2, with the same odds everywhere.
* Depth, Miner level and play time never unlock relics or improve the odds. A brand-new player can get lucky and pull a relic that veterans envy, and that's the point.
* Going deeper or fighting harder gives more relic rolls (more elites, rematches), never better odds per roll. So guardian rematches at higher Heat give more rolls, not better odds; this replaces "rematches improve the odds".
* Broken fragments drop anywhere too, so a lucky new player can even forge a Celestial.
* A relic stays great whatever your level. Don't scale it down for new players.

### 7. Drop table (elites; a starting point, tune it with the balance sim)
* Common 55%, Rare 26%, Epic 11%, Cursed 3%, Broken 2.5%, Legendary 2%, Mythic 0.5%.
* Celestial never drops directly. It comes only from forging Broken fragments, or as a tiny chance on any guardian kill (not only at max Heat).
* The pacing targets stay the same.

### 8. Synergy, Balatro-style (Daniel's decision)
Like Balatro's jokers, each relic is a clear, standalone mechanic that's fun on its own. Synergy appears because relics read and write the same game events and resources, so the right three relics feed each other's point. There's no combo code.

The shared vocabulary every relic is written in:
* Events: strike, crit (perfect tap), heavy, guard, perfect parry, hit taken, kill, group cleared, skill cast, potion drunk, stack applied, Power streak, vein cracked, below 30% HP, fight start and fight end.
* Resources: Venom stacks, Shock stacks, Stagger, bomb charges, HP, skill cooldowns, the Power streak, rig income and the number of curses carried.

Relic roles:
* Producers make a resource or trigger an event.
* Payoffs scale with a resource or event.
* Converters turn one thing into another.
* Retriggers and copiers repeat or copy another relic, like Balatro's Blueprint. For example, Twin Lens copies the relic to its right on the belt, so belt order matters.
* Rule-benders change one rule.

Example trios that combine with no combo code:
* Plague: Venom Gland (every hit adds a Venom stack), Thousand Cuts (every 10th hit repeats all stacks on the target) and Rot Bloom (when a poisoned creature dies, its stacks jump to the next one). Together they melt whole groups.
* Bell engine: Tuning Fork (the parry window is 50% wider), Echoing Bell (a perfect parry casts your last skill for free) and Brass Knuckle (free skills count as crits). Together, every parry becomes a crit skill.
* Martyr: Martyr's Chain (+30% damage for each Cursed relic you carry), Twin Lens placed to its left (copies it) and two Cursed relics. Double the risk, huge payoff.

Design rules:
* Before building each slice, list at least 5 strong emergent trios from its pool, and make sure at least one of them is broken on purpose.
* As the pool grows toward 400, new relics are new producers, payoffs and converters on the same vocabulary, so combinations keep multiplying without new systems.

### 9. Updated relic lines in §11
* Slice A: 12 standalone relic types, including Thousand Cuts, Echoing Bell, Clockwork Heart, Miner's Greed, Venom Gland, Rot Bloom, Tuning Fork, Brass Knuckle, Twin Lens and Martyr's Chain, plus 2 economy relics. Also every label, including Cursed versions and Broken fragments, and 5 carried slots.
* Slice B: 8 more standalone relic types built around Shock and Bombs (including Fuse Charm), to make 20. The Sacrifice Machine both fuses relics and cleanses curses.

### 10. Small text fixes in the plan
* §0 Keep: "the relics shown in the Museum" (no sets).
* §0 Change 9, last bullet: every relic drop shows one label: Common, Rare, Epic, Legendary, Mythic, Celestial, Cursed or Broken.
* §0 Sacrifice Machine: it fuses relics and also cleanses curses (§4).
* §4 Risk, first bullet: "Five slots force hard choices, and the right 3–5 relics feed each other. Your build comes from what you carry." (no set bonuses)
* §5 sources: "Shards" becomes "Broken fragments".
* The Shift (optional): meeting the quota pays a relic roll or a missing Broken fragment.

### Unchanged
* Losing a fight destroys every carried relic forever, with no second chance.
* Vault relics are safe but inactive, and you swap relics only in town.
* The Museum keeps a record of every relic ever found.
* The miner warns you before guardian and elite fights, and carried relics hang as charms on his belt.

---

## Relic identity (follow-up to the relic update, 21 Dec 2026)
Saved as Daniel sent it. Where it disagrees with earlier messages, this one wins. The relic names in the earlier messages were placeholders.

> You're in the middle of the earlier messages. Don't stop or restart that work. Apply this when you reach the relics, or right away if you're already on them. It covers how relics look, what they're called, and the 20 relics themselves.

**The idea (Daniel's reference: Slay the Spire's relics).** In Slay the Spire, you remember every relic you've ever found: Burning Blood, Snecko Eye, Dead Branch, Ice Cream, Kunai, Shuriken. Three things make them work:
- **Each relic is one specific, odd object, never an idea or a stat.** Think "Bag of Marbles", not "Greed". Finding one feels like digging up a strange little treasure with a story, not like getting a stat boost.
- **Each icon is the object alone, with no frame around it.** It's so distinct that you can't confuse it with any other relic, even at a glance. A potion with an X on it is that relic and no other.
- **The name, the drawing and the ability all say the same thing.** Ice Cream keeps your leftover energy, because ice cream keeps things cold. Once you know the object, you know what it does.

That's why players talk about relics by name, and why a rare find becomes a story. Deepshift's relics should work the same way. Take the idea, not the look: draw ours in Deepshift's own hand-drawn style.

### 1. How a relic looks
- **The object itself, with no frame.** No plate, disc, border, badge or background shape behind it. On a Museum pedestal it just sits there. On the belt it hangs as a tiny version of the same drawing.
- **Silhouette test:** each relic must be recognisable from its silhouette alone, filled solid black, at belt size (about 28 px on the phone). No two relics may share a silhouette.
- **Name test:** someone who sees the icon could roughly guess the name, and someone who hears the name could picture the icon.
- **A detail with a story:** a dent, rust, moss, a crack or a bite mark. That detail is what makes it a find and not a stock icon.
- **House style:** uniform outline width, cel shading, the game's palette, one clear idea per icon. Nothing bolted on: draw each relic as one natural whole.

**Labels without frames.** This replaces "frame and glow" from the relic update.
- **Rarity:** shows as the coloured label text in the relic's card when you tap it. Legendary and up also get a soft light behind the object, never a shape.
- **Celestial:** a slow rainbow shimmer runs across the object's own highlights.
- **Cursed:** dark smoke curls off the object itself, and its name and curse show in red.
- **Broken:** the relic's own drawing, cut to a jagged third with a crack line. The Museum outline fills in piece by piece.

### 2. How a relic is named
- A concrete object, 1–3 words, about 20 characters at most so it fits the card.
- Specific and a little odd: who owned it, or what's wrong with it ("Rusty Oil Can", "Suspicious Lunchbox", "Penitent's Shackle").
- Never an abstract word or a stat ("Greed", "Power", "Heart of X", "Bloom").
- The world is underground, but everyday odd objects are welcome.
- **The ability follows from the object.** A tuning fork sharpens timing, a tally stick counts hits, an oil can keeps machines running.
- Every ability is a unique mechanic. No relic is just "+X% damage".
- Every ability reads in one line.

Every future relic, up to the planned 400, must pass these rules and the art rules in §1.

### 3. The 20 relics
The numbers below are Common values. Rarity scales the numbers. Extra Legendary and Mythic lines should also follow from the object.

*(Note of 2026-12-23: a rewrite of all 20 for the active combat is proposed in `V2_RELICS.md` and waits for Daniel. Until then this table holds.)*

**Slice A (12):**

| Relic | Icon | Ability | Role |
|---|---|---|---|
| Toad in a Jar | a fat green toad in a corked glass jar | Every strike adds 1 Venom stack. | producer |
| Tally Stick | a carved stick with rows of notches | Every 10th strike doubles all stacks on the target. | payoff |
| Old Puffball | a round, cracked puffball mushroom with a spore puff | When a poisoned creature dies, it bursts and its Venom stacks jump to the nearest creature. | converter |
| Tuning Fork | a brass tuning fork, mid-ring | The perfect-parry window is 50% wider. | rule-bender |
| Foreman's Handbell | a brass handbell with a worn wooden handle | A perfect parry rings it: your last skill casts again, for free. | producer |
| Brass Ear Trumpet | a dented brass ear trumpet | Free skill casts count as crits. | converter |
| Penitent's Shackle | an iron shackle with a snapped chain | +30% damage for each Cursed relic you carry. | payoff |
| Shaving Mirror | a small round mirror on a folding stand | Copies the relic to its right on your belt, curse included. | copier |
| Coal-Dust Hourglass | an hourglass running black dust | Once per fight, when you drop below 30% HP, every ring slows to half speed for 5 seconds. | rule-bender |
| Gold Tooth | a single gold tooth | Crits, in fights and in the mine, are 20% stronger for each Epic-or-better relic you carry. | payoff |
| Canary in a Cage | a yellow canary in a little brass cage | While no encounter waits on a floor, its rigs earn +50%. | economy |
| Rusty Oil Can | an oil can with a long, bent spout | Rigs that assist in a fight earn double for 2 minutes. | economy |

**Slice B (8), built around Shock and Bombs:**

| Relic | Icon | Ability | Role |
|---|---|---|---|
| Lightning Rod | an iron spike with a glass insulator | Whenever a creature hits you, it gets 3 Shock stacks. | producer |
| Frayed Copper Wire | a spool of copper wire, its end frayed and sparking | Shock chains jump one extra time, and every jump counts as a strike. | converter |
| Key on a Kite String | a brass key tied to a string | When a Shock chain runs out of targets, it jumps back to the first one once more. | rule-bender |
| Suspicious Lunchbox | a dented tin lunchbox with a fuse poking out | Every heavy attack also plants a free charge. | producer |
| Burnt Matchstick | one burnt match, still smoking | A planted charge goes off the instant a spark touches it: a crit, a perfect parry or a Shock jump. Replaces Fuse Charm. | converter |
| Dented Hard Hat | a miner's hard hat with a deep dent | Every explosion brings down ceiling rubble on the whole enemy line, and rubble never hits you. | payoff |
| Cave Parrot | a grey parrot with one sooty wing | 2 seconds after each skill, it repeats that skill at half power, as a free cast. | retrigger |
| Crooked Ledger | a fat ledger with a bent spine | Rigs earn +5% for each relic you carry, and +25% for each Cursed one. | economy |

**Old name → new relic:**
- Venom Gland → Toad in a Jar
- Thousand Cuts → Tally Stick
- Rot Bloom → Old Puffball
- Echoing Bell → Foreman's Handbell
- Brass Knuckle → Brass Ear Trumpet
- Martyr's Chain → Penitent's Shackle
- Twin Lens → Shaving Mirror
- Clockwork Heart → Coal-Dust Hourglass
- Miner's Greed → Gold Tooth
- Fuse Charm → Burnt Matchstick
- Tuning Fork stays.

The build names in §5 (Thousand Cuts, Bell Wall, Greedy Pick, Storm Bomber) stay as build names.

### 4. Emergent trios (no combo code; check them in the sim)
**Slice A:**
- **Plague:** Toad in a Jar + Tally Stick + Old Puffball melt whole groups.
- **Bell Wall:** Tuning Fork + Foreman's Handbell + Brass Ear Trumpet make every parry a crit skill.
- **Martyr:** Shaving Mirror placed left of Penitent's Shackle, plus two Cursed relics. Double the risk, huge damage.
- **Greedy Pick (broken on purpose):** Gold Tooth + Shaving Mirror copying it + your rarest relics make huge crits in fights and in the mine. One loss wipes the lot.
- **Last Stand:** Coal-Dust Hourglass + a Glass Bones Cursed relic + Gold Tooth. Two hits put you below 30%, the rings slow, and every tap is a big crit.
- **Busy Mine:** Canary in a Cage + Rusty Oil Can + Shaving Mirror copying the Oil Can. Clear encounters fast and every floor pays big.

**Slice B:**
- **Storm Bomber:** Suspicious Lunchbox + Burnt Matchstick + Dented Hard Hat. Charges chain-detonate and bury the whole line.
- **Endless Chain (broken on purpose):** Frayed Copper Wire + Key on a Kite String + Tally Stick. Every chain jump is a strike, so the Tally fills from Shock alone.
- **Parrot Choir:** Foreman's Handbell + Cave Parrot + Brass Ear Trumpet. Every parry casts two crit skills.
- **Lightning Martyr:** Lightning Rod + a Severed Guard Cursed relic + Frayed Copper Wire. You can't guard, so every hit you take fires Shock back.
- **Cursed Ledger:** Crooked Ledger + Penitent's Shackle + Cursed relics. Rich and strong for as long as you dare to carry curses.

## A Museum you walk through (follow-up to the relic messages, 21 Dec 2026)
Do this after the work you're on now. It belongs to Slice A's Museum, in v2. Don't stop or restart anything.

### The change
Today every building interior is a single screen with buttons: you go in, and the miner can't walk. Daniel wants the Museum to be different. Inside the Museum, the miner walks around a real room. He sees his achievements hanging on the wall and his relics standing on pedestals, and he can walk up to any of them.

Only the Museum changes for now. The Forge, Training Hall, lift room and the other buildings stay as they are: you go there to do something fast, and walking would only add a commute (flow rule 4). The Museum is the place you visit to look around and feel proud, so walking fits there.

### The room
* A side-view hall, like a mine floor or the town, drawn to match the Museum's outside: warm limestone, columns, lamps and a polished floor. It's about 2 screens wide, so there's something to walk past but no long trip.
* Controls are the same as in town and in the mine. Tap an arrow to walk to the next exhibit, and hold to walk freely. Tapping an exhibit walks the miner to it and shows its card. (Since 2026-12-24: an arrow walks only while it is held; the exhibit he stops at opens its card, and a tap on one opens it from where he stands.)
* The card is small and never covers the miner (the popup rule). It closes when he walks away.
* Leaving: walk to the door, or tap it, and you're outside the Museum's door in town.
* New since your last visit: an exhibit that's new gets the gold glint (flow rule 6), and the miner says a one-line reaction the first time he stops by it, such as "Found you in a Mole Brute, didn't I."

### Relics on pedestals
* Every relic type has its own pedestal. A relic you've found stands on it as the object itself, with no frame (see the relic identity message). The brass plate on the pedestal shows its name.
* Labels:
   * The best rarity you've ever found for it shows as the coloured label on its card.
   * Legendary and up get a soft light from above.
   * Celestial shimmers.
   * A Cursed one gives off dark smoke.
* Where it is now: the card says whether the relic is on your belt, in the Vault, or lost. A lost relic stays on its pedestal as a pale plaster replica, so the record is never wiped (as the plan says).
* Not found yet: an empty pedestal with a blank brass plate. No silhouette and no name, so every find is a surprise.
* Broken fragments: each relic you have fragments of gets its own stand, where its outline fills in piece by piece until the smith forges it.
* Journal pages from the World 1 and World 2 geodes lie as parchment in a glass case.
* Room to grow: v2 has 20 pedestals. Don't build hundreds of empty ones for the planned 400. When the collection outgrows the hall, a new wing opens through an arch at the end, with its own theme, such as one wing per world.

### Achievements on the wall
Daniel wants to see what he's achieved so far hanging on the wall. Each achievement is a real object on the back wall, never a list or a badge grid:
* a framed certificate;
* a mounted trophy, such as Burrow King's crown on a plaque;
* a frame of training medals;
* a painting of your first Legendary find;
* a chalk tally of guardians beaten.

An unearned achievement is an empty nail with a pale rectangle on the wallpaper where its frame will hang, plus a small brass plate with a one-line hint. Extreme-luck achievements are hidden: a cloth covers the frame until you earn one, and then the cloth falls.
Tapping an achievement walks to it and shows its card: the name, what it took, and the date you earned it.
Starting list (add more, from basic up to extreme luck):
* Basic: first coin, first floor bought, first rig at Lv 10, first fight won, first Gold medal.
* Progress: deepest floor (it updates), every rig on a floor at Lv 10, Burrow King beaten, Prism Golem beaten, all four Gold medals.
* Relics: first Rare, Epic, Legendary, Mythic and Celestial; first time carrying a Cursed relic down; first Broken relic forged; 10 relic types found.
* Risk: winning a guardian fight while carrying 5 relics; losing a Mythic or better in a fight (a "tragedy" plaque, framed in black).
* Extreme luck (hidden): a Legendary or better from your very first elite; two Legendaries on the same day; forging a Celestial; a Celestial in the first week.

### Art and checks
* Draw the hall, pedestals, frames and trophies as one natural whole in the house style: uniform outlines, nothing bolted on, the same palette as the Museum's outside.
* Cache each relic and each wall object as a sprite, so the hall stays at 60 fps on a phone.
* Check it at phone size, in portrait: the miner is never hidden behind a pedestal or a card, the plates are readable, and nothing overlaps.
* Add test-menu buttons that fill the Museum (every relic at a random rarity, plus some achievements earned) and empty it again, so both states can be checked.

## Daniel's playtest notes and the next design decisions (21 Dec 2026)

Daniel played Slice A and talked through the next steps with Claude. This message collects all of it. Where it disagrees with earlier messages, this one wins. Read it all before starting, then work in the order of §10.

### 1. Combat: make it hard, and make it about decisions (TOP PRIORITY)
What Daniel saw on floor 2: fights feel forced. An enemy comes out of a wall now and then, and it's far too easy to kill. When the game wants a certain move, the enemy simply can't lose HP until you do that move. That's a quiz, not a fight.
Fix:

* No locks. Never make an enemy immune until the "right" move. A move is good at a given moment because it pays off then, never because nothing else works.
* Real difficulty. Combat must be genuinely challenging and faster. The start is medium-easy, never trivial, and difficulty climbs steadily through the game.
* Decisions, not reflexes. At any moment you should have several options, each good at different moments, and choosing the right one is the skill. Keep it general, not "this enemy needs that move."
* Depth that grows. There's always a way to play better with the mechanics you already have (a skill ceiling), and the game also keeps revealing new mechanics as you go. Layer the complexity in gradually: each layer is simple, and together they create many decisions.

Directions Daniel liked (design them properly, test them, and keep what's fun):

* Enemy intents: you can see what an enemy is about to do: a heavy blow, a shield, calling rats.
* One shared combat resource (for example stamina) that you split between guarding, heavy attacks, skills and potions.
* Element reactions: two elements on one enemy react, for example Venom plus Shock explodes but clears both stacks. Detonate now, or keep stacking?
* Sequences: the order of actions matters. Guard then strike is a counter; three strikes then a heavy is a finisher. Each action opens or closes options for the next.
* Enemies that change mid-fight: the Brute is armoured until you break the armour, and then it becomes fast and dangerous. When to break it is a decision in itself.
* Vulnerability windows: after a big attack an enemy is open for a moment. Spend resources to punish it, or save them.
* Relics should plug into exactly these systems (a relic that changes a reaction, adds a sequence, and so on). That's what makes room for about 400 relics.

### 2. Weapons: different decisions, all balanced (STRONG EMPHASIS)

* Ring speed is not an identity. Everyone gets used to the ring. Each weapon must differ in the decisions it creates:
   * Warhammer: build Stagger and choose when to break the enemy.
   * Twin Daggers: stack an element and choose when to cash in the whole stack.
   * Bombs: plant now, explode later, so you plan ahead.
* No weapon quiz. Every weapon can beat every enemy and every stage. Never design a fight or enemy that needs a specific weapon. The difference is play style, how you like to play, not what the level forces on you.
* Balanced on its own and against the others. No weapon is always the best. Real power comes from how the weapon combines with your relics. Check this in the balance sim and in V2_BALANCE.md.
* You carry one weapon at a time (unchanged).
* A bow came up as an idea (it would choose its target, including the back row) but isn't decided. Don't build it.

### 3. Active-combat prototype (a separate page)
Daniel is tempted by fully active combat: you really use all your resources in real time, and skill wins. Before deciding, build a small prototype on its own page (like v2), after the current work:

* One floor. The miner moves left and right, strikes, dodges and has one spell, against two enemies. Portrait phone, one thumb.
* Don't touch v2's combat for this. If active combat wins, relics, weapons, elements, the Vault and the worlds carry over as they are.
* Report its link so Daniel can play both on his phone and compare.

### 4. The Forge
What Daniel sees now: the Forge only shows the old upgrades (Pickaxe, Drill, Fund, Lamp). They're the same upgrade four times, since all of them just add coins. Next to them is the weapon shelf (pickaxe, hammer, spears), which Daniel loves.
Changes:

* Lower the weapon shelf. It hangs far too high.
* Replace the old upgrade list with a real forge:
   * One weapon tier per world. Each world (5 floors, a guardian at the end) has its own visual theme. That theme is design only: no "tier material" exists as an item. The weapons of that tier simply look like that world.
   * A tier upgrades power and looks, never the weapon type or the build. A late-world hammer is still a hammer, just stronger and much cooler to look at. Avoid tiers that feel like "just another number."
   * A tier costs resources worth about the progress of that world: ores plus some coins.
   * Reforge rolls a new trait on your weapon, for example a hammer whose heavy adds Venom.
* Daniel wants many worlds over the whole game.

### 5. Ores (STRONG EMPHASIS)
This replaces "each world brings its own ore."

* There are only a few real ores, and the player discovers all of them early, well before the middle of the game, around the start.
* Every ore has its own use, and every ore is essential to the game in its own unique way. Each ore is worth as much as the others. No ore may ever become useless, worthless or "old". Never let ores pile up in the bag with nothing to do.
* Coins are the town's money: buildings and rigs, potions, spells, and cleansing curses. Ores are for the Forge.
* Design the ores and their uses, then show them to Daniel before building.

### 6. New building: Potions and Spells

* A new town building, designed as a whole like the others. It replaces the Alchemist from the plan and sells both potions and spells.
* Potions are single-use. You carry them in a few pockets on your belt (about 3), so choosing what to take down is a decision.
* Spells are learned forever. They're magic, separate from the trainer's skills (Ground Slam and the rest). They cost mana, which fills up during a fight. Spend it now on a small spell, or save it for a big one? Examples: a fireball that hits from range and sets the enemy alight, a stone wall that blocks one blow, lightning that hits the whole line. A Venom spell feeds a Venom build.

### 7. Elements

* Today: Venom and Shock. Fire and Soul are planned but not yet defined. Frost (slows the enemy, so its red ring closes more slowly) was suggested.
* To reach about 400 relics, add mechanics before adding relics: more elements first, then more weapons and potions. Each of these opens about 20–30 relics that feel new.
* Add more relics only after Daniel has played Slice A and the core feels fun.

### 8. Museum fixes

* It's cramped, long and narrow, and walls stop it from filling the screen. Make the inside full-screen, and let it continue to the right beyond the screen so you walk through it.
* Space the pedestals out much more.
* Reduce its height, especially on desktop.
* Keep its cute design.
* A pedestal of a relic you haven't found shows "???" as its name. This replaces the blank plate.
* New achievement: pet every animal in town: the cat, the chickens, the birds and the mole, not the butterfly.

### 9. Controls and interface

* Down arrow leaves a building. Up enters a building you stand in front of, so down inside a building takes you out.
* On desktop, the HUD is too small. Make the Miner level and coin icons bigger.
* The level circle is too small next to the XP bar. Make the white circle bigger relative to the bar.

### 10. Order of work

1. Combat difficulty and decisions (§1), with weapons differing by decisions and balanced (§2).
2. The Forge (§4) and ores (§5). Show Daniel the ore design first.
3. Museum, controls and HUD fixes (§8, §9).
4. The Potions and Spells building (§6).
5. The active-combat prototype on its own page (§3).

Push after each step, and report what changed in a few lines plus the link.

### 11. The Shift is out
The Shift (the optional section above) is dropped. Don't build it.

## Proposal for Daniel: ores and the Forge (N2, waiting for your OK)
Nothing here is built yet: §5 asks to show the ore design first. The one N2 change already made is the rack's height (see the N2 build-log entry).

**The idea:** three ores, all found in World 1, plus gems, which only creatures drop. Each one pays for a different layer of your build, so all four stay worth having, and your weapon is made of what you mined and what you fought for. Coins stay the town's money.

| Material | Where it comes from | Its own job at the Forge | How it shows |
|---|---|---|---|
| **Iron** | every floor; the first vein is on floor 1 | **The weapon itself:** forging a new weapon, and the bulk of every tier | the head and the blade |
| **Copper** | every floor; the first vein is on floor 1 | **The element:** a copper inlay along the weapon that carries Venom (Shock in Slice B; Frost, Fire and Soul later). A new tier or a new element needs a new inlay. | a copper line, tinted by the element |
| **Gold** | every floor; the first vein is on floor 3 | **The relics:** mending a Broken relic with gold seams (like kintsugi), and **gilding** a relic one label up, as far as Legendary. Mythic and Celestial stay luck only. | gold seams on the mended relic, a gold rim on a gilded one |
| **Gems** | creatures only: wanderers, elites and guardians, plus a few floor and secret rewards | **The trait:** Reforge rolls a new trait on the weapon in hand | the trait's mark on the weapon |

**Why no material goes stale**
- There are no "better" ores later. Every floor has all three ores, and deeper veins just hold more.
- Each floor favours one ore (floor 1 iron, floor 2 copper, floor 3 gold, and the same pattern in each world), so there's a reason to ride back up to a particular floor.
- Every job is endless:
  - every world adds a new tier for every weapon you own;
  - inlays grow with the tier;
  - gilding and Reforge can always go one more step.
- Every tier needs all three ores, so whatever you don't spend on an ore's own job goes into the next tier. The Forge shows what each crate is saving toward. Nothing piles up with nothing to do.

**The Forge with this design**

| Job | Cost | When |
|---|---|---|
| Forge a weapon you don't have | iron + coins | once per weapon |
| **Tier up** the weapon in hand: that world's look and about +40% power. The weapon type and your build stay the same. | about one world's worth of all three ores + coins | once per world, from the moment you reach that world |
| Inlay or change the element | copper | any time |
| **Reforge** the trait | gems (a little more each tier) | any time |
| Mend a Broken relic | gold | when all its pieces are found |
| Gild a relic one label up | gold, steeply more each step | any time, up to Legendary |

- **Tiers in the slice:**
  - the plain weapon you start with;
  - the **Topsoil** tier (roots and bands, an earthy look), forged in World 1 before the Burrow King;
  - the **Crystal** tier (quartz studs, a cool blue-white look), forged in World 2.
- **Traits** are written in the same events as relics. Examples:
  - a hammer whose heavy adds Venom (your example);
  - a pickaxe whose finisher also knocks gems loose;
  - daggers whose burst heals you a little.
  - The full list comes after your OK.

**What goes away**
- The four old cards (Pickaxe, Drill, Fund, Lamp) and the hones. Their power moves into tiers:
  - a higher-tier Pickaxe also mines harder by hand;
  - rigs grow with their own coin levels;
  - gems now go to Reforge.
- Silver goes away as a separate ore. Its vein art becomes Iron (grey with rust).
- The economy and fight numbers get retuned after this lands.

**Ingredients (Glowcap and the World 2 one)** aren't ores. My suggestion: they become the ingredients of the new Potions & Spells building's potions (with coins), so they're used up all the time. The Venom inlay then needs only copper.

**Questions for you**
1. Iron, Copper and Gold, plus gems from fights. Or would you rather have a fourth ore for the traits, instead of gems?
2. Gold can **gild** a relic up to Legendary: yes or no?
3. Do the hones go, with their power moving into the tiers?
4. Ingredients become potion ingredients: yes or no?

## Build log

### Slice A status
| Item | Status |
|---|---|
| Save key `deepshift-next`, no import from any older key | done (checked in a browser: v2 starts fresh and leaves `deepshift-v2` and `deepshift-v3` untouched) |
| Flow rules (§2) and the §9 fixes | built (A7): faster walking and a town jog, arrow taps step to the next stop, the miner works a vein from beside it, the lift returns you to your vein, the same brass floor keys at every cage with lamp pips and rattles, the gold-rush bell, the miner's voice instead of the hint bar, the next goal chalked on the lift board, a gentle Power ring intro, the supply cart's tool on top, upgrades that show (handover, rig collars, pick ferrules, the harder first swing) |
| Training (§7) | built (A6): results card on a miss, medals that land mid-run, medal gates at Lv 10, 20 and 30, XP evened out across the four games (bot-measured), Gold teaches a move in person, the trainer's line on Done, Ore Sort sorts the ores you've found |
| Town asks (§8) | built (A7): four asks from the smith, the lift man and the trainer, one at a time, each with an in-world reward |
| Combat core: pads, rings, groups with the attack token, rig assists | reworked in N1 (no locks, intents, Breath, chain, finisher, counter, the Brute's hide and rage, brace, squeak, open windows); first built as: strike and guard pads in a combat bar (bottom third), skills and potion above them, left-hand mirror in settings, tap a creature to target it, one wind-up at a time with a gap that shrinks as the group grows, idle shuffling. Rig assists built (A5): Lv 10+ rigs near the fight throw an ore chunk each; the loose rock, the lamp flash and the ore chunk loot are built too |
| Pickaxe, Warhammer, Daggers, Venom | built: combat side, each weapon's own Power ring in the mine (A5), forged at the Armory rack, Venom from Glowcap at the Forge |
| Ground Slam, Smoke Step, Rock Shield, Detonate | built; Detonate comes from the Burrow King (A4); Ground Slam, Smoke Step and Rock Shield from Gold in Pickaxe Strike, Cart Run and Beam Brace (A6) |
| 12 relic types, every label (incl. Cursed and Broken), 5 carried slots | built (A3), renamed and redrawn (A5r): the 12 relics of the relic-identity message, each a frameless object, labels shown as light, rainbow, smoke or broken pieces, 8 curses, 5 belt slots |
| Mining noise and elites with affixes | built: noise from hand swings, Power taps and rigs (also while away); a crack grows on the wall, dust sifts, stones tremble, then eyes glint; one encounter per floor; elites 1 in 15 with Shielded, Swift or Splitting; the scripted first fight on floor 2 |
| Tunnel Rat, Mole Brute, Burrow King | built (A4): the Burrow King sleeps across the sealed shaft on floor 5, two phases, burrows and calls rats |
| Museum, Armory rack, Vault with carried-relic risk | built: the Vault (A3; losing destroys the belt), the Armory rack (A5), and the walk-through Museum hall with pedestals and achievements on the wall (A5m) |
| The miner carrying his build | done: weapon in hand, belt charms, and the head lamp in the element's colour (A5) |
| Gem changes and ore stockpile | built: gems come from fights, new floors and secrets only; rigs trickle ore into crates at the Forge; ore chunks from fights (A5) |
| Worlds, ores, guardians, cost curve, journal pages (§3) | built (A4): world palettes, ores per world with a teaser vein, guardians replace the stat gates, a new floor-price curve, the World 2 entry, journal pages in the floor-5 and floor-10 geodes, read in a glass case in the Museum hall (A5m) |

### Carried over from the first build (commits af36bb6, 02bfd43, 54f2f61)
- Combat core: the timing ring around the target (perfect = crit), heavy on hold, guard and perfect parry with a counter, red wind-up ring, one wind-up at a time, zoom-to-fit camera, creatures crawling out of a burrow, knock-out back to the lift.
- Tunnel Rat (packs of 1-3) and Mole Brute art and attacks.
- The four weapons with art in the miner's hands; Stagger bar for the Warhammer; Bomb Satchel charges (kept for Slice B, not offered in Slice A).
- Shock and Venom stacks, Shock jumps (Shock is kept for Slice B).
- The six skills with painted icons in round buttons and cooldown sweeps.
- Ten relics with icons and three sets; the Museum room with the curator. (Replaced in A3: no sets, 12 new standalone relics, the Vault.)

### Decisions made while building
- **Save key.** (Superseded by the updated plan.) v2 now saves under `deepshift-next` as `{v2:1,d:{...}}` and reads no other key.
- **Home-screen name.** v2 has its own `v2/manifest.webmanifest` (start_url `.` opens v2, not the original), the title "Deepshift v2" and the same icons, so the two can sit side by side on the phone.
- **Strike timing.** A tap is judged when the finger goes down (perfect = the closing ring meets the gold circle) and the swing lands when it lifts. Holding past 0.7 s turns it into a heavy attack (x3 damage).
- **One wind-up at a time.** In a pack only one creature winds up at once, so every attack can be read and parried.
- **Camera.** The fight zooms in (up to x1.3 in portrait, x1.4 in landscape) and fits the miner and the whole pack, centred on the arena.
- **Wanderers.** One per owned floor at a time, placed away from veins. The first appears on floor 1 about 40 s into a new save, then every 2.5-4.5 minutes per floor. They rise out of a burrow in the wall. From floor 2, 42% are Mole Brutes; the rest are packs of 1-3 Tunnel Rats.
- **Losing.** A knockout fades to the lift; gems already earned in the fight are kept, and the creature stays.
- **Lighting.** During a fight the mine's darkness lifts a little and the miner's lamp beam dims, so the creatures read clearly.
- **Weapons.** Pickaxe: 10 damage every 0.6 s, heavy x3, and hand mining +25% while it is equipped. Warhammer: 21 damage every 1.08 s; each hit fills a Stagger bar under the creature's health (heavy and counter hits fill it fastest), a full bar stuns for 2 s, and a heavy hit interrupts any wind-up. Twin Daggers: 4.6 damage every 0.3 s; weak alone, built for element stacks (step 3). Bomb Satchel: a tap plants a charge in front and the miner hops back a step (at most three steps from where the fight began); a hold throws the charge onto the farthest creature; every charge blows 2 s after it is set, hitting everything within about one body length for 17 damage; a parry with the satchel is a point-blank blast. A perfect tap makes a critical charge. At most 5 charges at once.
- **Creature health.** Raised to Tunnel Rat 60 and Mole Brute 250 (x1.3 per floor), so fights last 15-40 s for a person; a perfect bot clears a 3-rat pack in 5-9 s.
- **Element stacks.** Twin Daggers add 1 stack per hit (2 on a crit); other weapons add 1 on crits, heavies and counters; charges add 2 only with the Fuse Charm. Venom: 0.6% of max HP per stack per second, ticking twice a second, stacks last 6 s and cap at 30; guardians take half. Shock: every hit jumps to the nearest other creature for 35% of its damage, stacks cap at 10 and last 4 s, and each Shock stack cuts 0.3 s off both skill cooldowns.
- **Skills.** Ground Slam 9 s, Smoke Step 8 s, Rock Shield 12 s, Detonate 6 s, Spark Chain 10 s, Second Wind 25 s (numbers in V2_BALANCE.md). Echoing Bell repeats the skill you cast last (or your first slot if you have not cast one yet).
- ~~Relic sets. The brief names five relics; the other five were added so each set has a theme. Stormcaller: Fuse Charm, Storm Coil, Clockwork Heart. Plaguebearer: Thousand Cuts, Rotting Fang, Spore Sac. Bulwark: Echoing Bell, Iron Hide, Anvil Heart, Miner's Greed. A set bonus lights at 3 equipped relics of that set.~~ (superseded by the relic update; see A3 below)
- ~~Miner's Greed quota. v1 floors have no quota, so the "floor quota" is the floor's base quota from the economy formula (`quotaFor(D,1)`, 126 coins on floor 1, about 3,300 on floor 5). Hand-mined coins since you came down count; it has no cap.~~ (superseded by the relic update; see A3 below)
- ~~Loot. The first elite gives Ground Slam and a relic. Every elite gives a relic you don't have (gems once you have all ten), and has a 45% chance to also give one of Rock Shield, Second Wind or Detonate until you own them. Smoke Step and Spark Chain come from the guardians (step 5).~~ (superseded by the relic update; see A3 below)
- ~~Museum. Open now (the scaffold sign reads RELICS). Inside: socket niches at the top (2 to start; the 3rd costs 25 gems, the 4th 80, the 5th 200), the three set plaques, and the ten relics on cushions. Tap a relic to socket or unsocket it; the curator reads it out.~~ (superseded by the relic update; see A3 below)
- ~~Overpowered on purpose: Thousand Cuts (Twin Daggers + Venom + the Plaguebearer set) kills an elite Mole Brute in about 4 s with a bot, and Storm Bomber wipes an elite rat pack in about 3 s.~~ (superseded by the relic update; see A3 below)

- **Pads.** The strike pad (right, gold) is judged on finger-down like before; hold it for the heavy. The guard pad (left of it) guards while held and parries on finger-down. Settings (the sound button) has Sound and a Left hand toggle that mirrors the bar.
- **Groups.** After a wind-up resolves, the next creature waits 0.6 s alone, 0.53 s in a pair and 0.46 s in a three. Waiting creatures shuffle a little so a group never stands frozen.
- **Mole Brute armour.** While armoured, hits do 35% damage, never crit, and show grey numbers; an iron-plate pip sits over its health bar and the creature says so once in a while. A parry stuns it for 1.5 s (others 0.75 s) and a full Stagger bar stuns it for 2 s; while stunned the armour is open.
- **Warhammer heavy** also cleaves the nearest other creature within reach for 80%.
- **Gems drop where creatures fall** and bounce there; when the fight is won they fly to the miner one by one. If you lose, the gems already dropped are still yours.
- **Fight calls.** Words such as "Parry!" and "Staggered!" take turns in one spot over the target instead of piling up; numbers start above the health bars.
- **Mining noise.** Each owned floor has a hidden noise level. An auto-swing adds 0.3%, a perfect Power tap 1.2% (more on a streak, up to 2.4%), and each built rig 0.05% a second, also while you are away. About 2.5 minutes of plain hand mining, or about a minute of good Power tapping, wakes a floor; four rigs alone take about 8 minutes. At 12% a crack starts at the foot of the wall between the veins and creeps up; at 35% dust sifts down from above it; at 50% its foot splits open; at 60% the loose stones at its foot tremble. At 100% the foot opens into a hole and eyes glint inside, one pair per creature (gold for an elite). The crack never sits on a vein, the cart or a support post.
- **Fights start at the crack.** Tap the crack and the miner walks up to it; the creatures climb out one after another and line up on the crack's side. A won fight closes the crack and the next one opens somewhere else on that floor; a lost fight leaves it waiting.
- **The miner talks.** Lines appear in a speech bubble over his head (beside him in a landscape fight, when the creature's name plate takes the space above). Fight lines vanish when the fight ends. The fight hint card is gone.
- **First fight.** Until it is won, only floor 2 makes noise, and floor 2 starts at 62% the first time you reach it, so it wakes after about a minute of work. It is one Tunnel Rat at half damage that cannot drop below 30% health until the lessons are done: three strikes ("Tap the strike pad when the ring meets the gold circle"), then a slow wind-up ("It's winding up! Hold the guard pad"), then, once you have blocked, a parry ("Now press guard just as the red ring closes!"). After a parry: "Ha! Now finish it." Winning turns noise on for every floor.
- **Elites.** 1 encounter in 15 (a little more with Appraisal). Only the leader is elite (a rat group with an elite has at most 2 rats). Each elite has one affix, named on its plate and marked beside its health bar: **Shielded** (a pale glass barrier soaks 40% of its health first; Venom slips through), **Swift** (wind-ups 35% shorter, rests 40% shorter, moves faster), **Splitting** (on death it breaks into two small copies with 20% of its health each).
- **Rock Shield** shows as a crescent of five stones between you and the creature. (Since 23 Dec it throws them back, see "What the buildings are for".)

### A3: relics, the Vault and the Museum (21 Dec 2026)
- **Relics are rows.** `RELIC` in v2/index.html holds one row per relic: its name, its one line with `{v}`, its value at each label, a Legendary line (x1), a Mythic line (x2), a Celestial twist, and its hooks. Hooks are event handlers (hit, crit via the hit's flag, parry, block, hitTaken, kill, skill, start, end, streak, swing) and modifiers (dmg, parryW, cdRate, spd, crit, hp, block, rig, nz, assist, away, freeSk). Adding a relic means adding a row and, if it needs one, an icon in `relicIcon`.
- **The 12 Slice A relics** (Common value first): Venom Gland (every hit adds 1 Venom stack), Thousand Cuts (every 10th hit repeats all the stacks on the target), Rot Bloom (100% of a dying creature's Venom jumps to the next), Tuning Fork (parry window 50% wider), Echoing Bell (a perfect parry casts your last skill free at 60%), Brass Knuckle (free casts are crits and deal 10% more), Clockwork Heart (below 30% HP, cooldowns run 2x), Miner's Greed (each perfect Power tap banks +1% damage for the next fight, up to 150%), Twin Lens (copies the relic to its right at 60%), Martyr's Chain (+30% damage per Cursed relic carried), and two economy relics: Lucky Lode (rigs earn 15% more) and Foreman's Whistle (rig assists hit 50% harder; assists arrive in A5).
- **Miner's Greed, redefined.** It now banks from perfect Power taps (the tycoon side) and spends the bank in the next fight, since floors no longer have a quota.
- **Labels.** Values rise from Common to Celestial (for example Venom Gland 1, 1.5, 2, 2.5, 3, 3.5 stacks). Legendary adds its x1 line, Mythic x1 and x2, Celestial all three plus its twist. A Cursed relic gets about 3x the Common value and one curse, shown in dark red: Glass Bones, Severed Guard (the guard pad shows two chains and a padlock), Bankrupt Hands, Restless Dark, Doom Pact, Shatter, Glutton (takes two belt rings), Bound (locks onto the belt once you go down with it, until 10 wins in a row). A Twin Lens copy does not copy a curse.
- **Drops.** Each elite rolls one relic with the table from the relic update (Common 55, Rare 26, Epic 11, Cursed 3, Broken 2.5, Legendary 2, Mythic 0.5), any type, same odds everywhere. The relic rises out of the ground where the elite fell and hangs there in its label's light until the fight ends; a Legendary or better dims the mine. Then it flies to the miner, and he names it.
- **Broken pieces** don't take a slot. Three pieces of the same relic hang under the mantel at the Forge, glinting; tap them and they go into the fire, the smith works them (three spark bursts), and the rim's colour shows last: Legendary 70%, Mythic 27%, Celestial 3%. The Museum shows the pieces as a cracked outline filling in.
- **The Vault** (the building is open now; its SOON board is gone). Inside, a warden stands by a lamp. Every relic you own hangs on hooks along three rails (two in landscape), best label first, with page arrows past 12. Your belt hangs below on two pegs with five brass rings. Tap a charm and the warden reads it out (label and name, its lines, the curse in red, and for a Twin Lens what it copies right now); tap it again to put it on your belt or back on the rail. With a rail charm picked, tap a belt charm to swap them; with a belt charm picked, tap another to swap their places (order matters for the Twin Lens) or an empty ring to move it to the end.
- **Risk.** Losing a fight destroys everything on the belt; the miner names what was lost (and the Vault relic a Doom Pact took). Before an elite fight with charms on the belt, the first tap makes the miner say what is at stake, and a second tap within 6 s starts the fight.
- **The miner carries his build.** Up to five small charms hang from his belt either side of the buckle, in belt order, in their label colours; a Glutton charm hangs bigger across two places.
- **Museum** is now the record of every relic ever found: 12 cards with the best label you have found (Cursed counts as found), a faint sketch for ones you haven't, and Broken pieces as an outline. The curator reads a card out and counts how many you have found. Sockets, sets and socket prices are gone.
- **Win calls.** A won fight now says "Victory!" or "Elite down!" as a fight call over the arena instead of a banner, and a level-up from the fight follows as its own call, so nothing overlaps. The fight waits for those calls before it ends.
- **Closed buildings.** The Sacrifice Machine and the Mole Den have no SOON boards now; their panel just says "Cold and silent. Nobody in town knows how to work it yet." and "Something snores inside." (the Mole Den's own line comes in A7).
- **Strong trios in the Slice A pool** (no combo code; each relic just reads the same events):
  1. **Plague** (broken on purpose): Venom Gland + Thousand Cuts + Rot Bloom, best on Twin Daggers with Venom. Stacks pile up, get repeated, and jump on every kill. A bot with Rare copies clears an elite rat group in about 9 s and an elite Mole Brute in about 7 s.
  2. **Bell engine:** Tuning Fork + Echoing Bell + Brass Knuckle. Every parry casts your last skill for free, as a crit.
  3. **Martyr:** Twin Lens to the left of Martyr's Chain, plus two Cursed relics. Each curse is +30% damage twice over, with two curses to live with.
  4. **Echo lens:** Twin Lens to the left of Echoing Bell, plus Tuning Fork. Each parry rings two free casts.
  5. **Last stand:** Clockwork Heart + Twin Lens copying it + Echoing Bell. Below 30% HP, cooldowns run about 3x and every parry still casts.
  6. **Greedy foreman:** Miner's Greed + Lucky Lode + Foreman's Whistle. Power-tap the veins to bank damage while the rigs earn more and hit harder in fights (once rig assists land in A5).
- **Build bot (A3).** Five belts against an elite 3-rat group on floor 4 and an elite Mole Brute on floor 5. No relics: 22.9 s / not won in 66 s (the bare Pickaxe can't open an armoured elite; tune in A8). Bell engine: 79.4 s / 31.9 s (slow against rats; tune in A8). Plague: 9.3 s / 6.6 s. Martyr: 6.1 s / 25.5 s. Greed with a +100% bank: 8.1 s / 37.3 s.

### A4: worlds, guardians and the Burrow King (21 Dec 2026)
- **Guardians replace the stat gates.** `floorGate` and its "needs Agility Lv 2" toasts are gone. The last floor of each world ends in a sealed shaft; on floor 5 the Burrow King sleeps across its mouth (a low, breathing loaf of a mole with a grey muzzle and a copper crown, snoring dust). Tap him and the miner walks up and says one line; tap again (or "Wake him" in the panel) to fight. Floor 10's shaft is caved in with rubble until the Prism Golem arrives in Slice B. Beat the guardian once and the shaft opens for good: the sign then sells the next floor.
- **Skulls instead of a power number.** The plaque over the shaft shows 1-3 painted skulls from a quick estimate of your damage and health against his (1: you should win, 3: you will very likely lose).
- **The Burrow King fight.** 1100 HP, 16 damage (1,500 and 18 since A8), slow wind-ups: a swipe, a double swipe and a two-handed pound. At 55% and 25% health he digs down (the hole stays), two Tunnel Rats climb out of it, and a mound of earth creeps under the floor toward the miner; once the rats are down (or after 9 s) the mound heaves and he erupts out of it under a red ring (parry it: a 2.2 s stun). In the second phase his wind-ups are 15% quicker. The rats follow the attack-token rule and never wind up during his own wind-up. He drops 20 gems, one normal relic roll (pure luck, like any elite) plus a 1% Celestial chance, and teaches Detonate the first time ("He was sleeping on old blasting powder. Detonate is mine now!").
- **Dropped: "the first guardian kill is always Rare or better".** The relic update says every roll has the same odds everywhere, so a guardian gets an ordinary roll plus the tiny Celestial chance.
- **Tuning (bots).** A perfect-parry bot with Strength 5, Agility 3, Endurance 3 wins in 26-39 s. A human-like bot (45% perfect strikes, guards 85% of wind-ups, no relics, bare Pickaxe) with the same stats wins 2 of 2 in 41-47 s with 6-19 HP left; untrained (Strength 1) it loses. So he is a wall until you have trained, and a close win once you have. Skull thresholds: that trained player sees 2 skulls, an untrained one 3.
- **The shaft moved beside the lift (§9).** Floors now run: lift at the left, the shaft down right beside it, then the veins from x 6.3, with the supply cart at the far right. You arrive between the shaft and the first vein, so buying the next floor is never a walk down the corridor.
- **Fix: a stuck fight.** A double attack parried on its first blow left a stale red ring behind, so the Burrow King could stay underground forever. Both rats and the King now clear the ring when the attacker is stunned or killed mid-combo, and the fight clears any ring whose owner is no longer winding up.
- **Worlds.** Floors 1-5 use the earth palette (Topsoil Tunnels), floors 6-10 the purple crystal palette (Crystal Caverns); Magma Veins and Sunken Hold have their palettes waiting.
- **Ores belong to worlds.** World 1 is copper, with an 8% silver vein on floors 4-5 as a taste of World 2. World 2 is silver with crystal (18% on floor 6, rising 4% a floor), and a 6% gold vein on floors 9-10 as a taste of World 3. Crystal's value multiplier drops from 15 to 4 so it sits between silver (2.5) and gold (6); depth still raises every ore's value 1.45x a floor.
- **Floor prices.** The economy sim (`v2/tools/sim.js`) showed the old curve was far too cheap for a game without stat gates: a steady player reached floor 10 in about 15 minutes. The new curve is x5 a floor inside a world and x8 at the step into a new world: floor 2 costs 4,000, floor 5 500,000, floor 6 4M, floor 10 2.5B. In the sim a steady player buys floor 5 at about 11 minutes, floor 6 at about 35 (the King itself is the wall there), and floor 10 at about 2 h 45 min. This is provisional: A5 changes how hand mining and rigs earn, and the sim is re-run then.
- **World 2 arrives as an event.** Buying floor 6 shows "Crystal Caverns!" over "World 2 · Floor 6 · +gems", and once the title fades the miner says "Crystal Caverns! The walls glitter all the way down. Silver and crystal here." (The Alchemist building comes with World 2 in Slice B.) World 2 creatures also come in Slice B; until then its cracks wake the World 1 mix.
- **Journal pages.** The geode moved to the last floor of each world, in the wall between two veins and clear of the timber posts. Cracking it still gives 15 gems, and a folded page of Brannoc's journal; the miner says the curator will want it. In the Museum the curator mentions it, and a lectern now stands on the right (between the curator and the cards in landscape) with the journal lying open and a red ribbon; it glints until you've read every page. Tap it to read the page on parchment over the room; tap again for the next page. Page 1 (floor 5) is about Hollowmere, the stones that never go dark and something with a crown snoring in the shaft; page 2 (floor 10) is about the crystal caves and a shape of glass that watches without eyes.
- **Early elite.** The third creature you meet is always an elite (`M.wn===3`), so the first relic comes early; after that it's 1 in 15 again.

### A5: economy, the Forge and the mine joining fights (21 Dec 2026)
- **Rigs are the main income.** The auto-swing now earns a third of what the current floor's rigs earn (or the floor's base rate while it has no rigs), shared so a rich vein pays a little more than a plain one. So a floor's rigs earn about 3x the auto-swing. The Sharper pick (x1.5 a level) and the Forge's Master pickaxe still raise hand mining. Strength no longer raises the auto-swing: it raises every Power tap by 10% a level (and fight damage, as before).
- **The HUD shows total income:** rigs plus a running 10-second average of what you mine by hand. In town the hand part fades out and it shows the rigs alone.
- **Each weapon has its own Power ring in the mine** (§5), and the miner mines with the weapon he carries:
  - Pickaxe: a ring every 1.5 s, 0.11 s window, a perfect tap pays 5 swings, and the streak adds 10% a hit up to +150% (x15; the cap is 5 higher than the old one).
  - Warhammer: a slow ring every 2.1 s with a wide 0.21 s window; a perfect tap cracks the vein (cracks run from its crown down the far side for a moment, "Crack!") and pays 14 swings at once, with no streak.
  - Twin Daggers: a fast ring every second with a 0.075 s window (drawn thinner); a perfect tap pays 4 swings, and the streak builds twice as fast (20% a hit, up to +100%).
  - With a full streak the three pay about the same per second; the hammer pays from the first tap, the pickaxe rewards long streaks.
- **Floor prices, retuned for the new income:** x4 a floor inside a world and x12 into a new world. Floor 2 costs 3,000, floor 5 192,000, floor 6 2.3M, floor 10 590M. The sim's steady player buys floor 5 at about 14 minutes, floor 6 at about 47 and floor 10 at about 2 h 40 min, before training and the guardians' own walls.
- **Ore stockpile.** Every rig also trickles its ore into a stock (a Lv 10 rig sends about 2 a minute, a rich vein twice that), also while you're away. World 1 floors grow a Glowcap patch between two veins: tap it for up to 3 caps, and it regrows one every 2.5 minutes. World 1 creatures drop Glowcap too (a rat 1 in 4, a Brute 1 in 2, an elite 2, the King 3).
- **The Armory rack (Forge).** The upgrade cards now sit in one row along the top, and a weapon rack stands on the wall below them:
  - Weapons stand in it heads up. Tap an empty bay to forge that weapon (Warhammer: 140 Copper and 30 gems; Twin Daggers: 100 Copper and 40 gems; the price sits under the bay). Tap a weapon to take it; the one in hand has a warm light behind it.
  - Tap the weapon in your hand to hone it: +12% damage a hone, up to 10. Hones cost Copper, and from the 5th hone a little Silver (World 1's teaser veins). The hone count shows as the red number on its bay, like the upgrade cards.
  - The rack's bottom board holds two round move tokens (tap one to swap in your next move; the smith reads it out) and three loadout plaques. Tap a plaque, then Wear or Save. A loadout is the weapon, the two moves and the charms; Wear puts the saved charms back on the belt while they fit, keeps any Bound charm on, and says if a saved charm has since been lost.
  - On the floor in front: a crate for each ore you have, heaped by how much is in it with the count on a paper label, and a wicker basket of Glowcap. Tap the basket to work Venom into the weapon in your hand (10 Glowcap, 40 Copper and 15 gems). A Venom weapon drips green on the rack, and the miner's head lamp glows green.
  - The smith's line points at the next thing: a weapon you can now afford, then the Venom basket.
- **The potion slot** holds the miner's tonic: one corked bottle a fight, heals 35%. Used, the bottle shows empty.
- **The mine fights with you** (§4):
  - Every Lv 10+ rig within 5 steps of the fight throws one ore chunk at your target during the fight (2.2x a hit and some Stagger). The first one calls "Your rig joins in!".
  - A loose rock overhang hangs over the creatures (kept clear of the timber posts). Tap it and it falls: 2.5x a hit on every creature under it, and a 1.1 s stun (0.6 s on a guardian). Once a fight.
  - Tap the miner to flash his lamp: the creature winding up (or your target) is dazzled for 0.9 s. The lamp needs 14 s to warm up again.
  - A beaten creature leaves an ore chunk where it fell. Three swings break it: about 12 seconds of the floor's rig income in coins and 3 + 2 per floor of the world's ore (x3 from an elite, x5 from a guardian).
  - The miner names the lamp and the rock once each, in a fight where they'd help.

### A5r: relic identity (21 Dec 2026)
- **The 12 Slice A relics now are the 12 of the relic-identity message**, with their names and abilities: Toad in a Jar, Tally Stick, Old Puffball, Tuning Fork, Foreman's Handbell, Brass Ear Trumpet, Penitent's Shackle, Shaving Mirror, Coal-Dust Hourglass, Gold Tooth, Canary in a Cage and Rusty Oil Can. Each is still one table row; the Legendary, Mythic and Celestial lines follow from the object (the toad's venom numbs, the tally stick's notches bite, the canary keeps singing).
- **Saves keep their relics.** A save from before this change loads its relics, its Museum record and its Broken pieces under the new names (Venom Gland becomes Toad in a Jar, Twin Lens becomes Shaving Mirror, and so on). Relics of a type that no longer exists are dropped.
- **New mechanics:**
  - Coal-Dust Hourglass: the first time you drop below 30% HP in a fight, the creatures and your gold ring run at half speed for 5 s (Common), and the perfect window doubles with them.
  - Gold Tooth: every crit is stronger for each Epic-or-better relic you carry: strikes, skills, bombs, and the perfect Power tap in the mine. **Decision: a Cursed relic counts as Epic-or-better**, because a curse makes a relic about 3× its value. Without that, the Last Stand trio could not work.
  - Canary in a Cage: a floor's rigs earn +50% while no encounter waits on it.
  - Rusty Oil Can: rigs that threw ore in a fight earn double for 2 minutes. Each active Oil Can doubles them again, so a Shaving Mirror copy makes it ×4 (Busy Mine).
  - Shaving Mirror: its copy now carries the curse of the relic it copies, and counts for Penitent's Shackle.
- **How they look.** Each relic is the object alone, hand-drawn with the house kit and uniform outlines, hanging from its own loop (a twine loop, a ring, the tally stick's leather thong, the oil can's tied neck). On the Vault rails the hooks take the loops; on the belt the belt rings link through them. The miner's belt carries tiny copies of the same drawings. Each object is drawn once into a cached sprite.
  - Labels: Legendary and Mythic get a soft light behind in the label's colour, plus a glint. Celestial gets a slow rainbow band that runs across the object. Cursed relics are darkened, and soft dark smoke curls off them. Broken pieces are jagged thirds of the drawing with crack lines; what's missing shows as a faint outline of the whole.
  - The relic card opens with the label in its colour, as dark ink; a Cursed relic's name and curse are red.
  - Silhouette test at 28 px (filled black): all 12 are distinct.
- **Trios, checked with a bot** (3 rats on floor 4 and a lone Mole Brute on floor 5; the plain Pickaxe takes 27 s for the Brute):
  - Plague (Twin Daggers with Venom, Rare relics): the Brute in 6 s; the Tally doubles the stacks and the Puffball passes them on.
  - Bell Wall (Warhammer, Rare): the Brute in 14 s; parries ring the Handbell for free crit skills.
  - Martyr (Mirror left of the Shackle, two Cursed relics): the Brute in 9 s.
  - Greedy Pick (Mirror copying the Gold Tooth, three Epic-or-better relics): the Brute in 4 s. Broken on purpose, as planned.
  - Last Stand (Rare): the hourglass turns when you drop low; a sloppy guard still loses to the Brute, since each hit takes 40%.
  - Busy Mine: floor 2's rigs go from 87/s to 144/s with the Canary, and to 431/s while two oiled rigs run under the Oil Can and its Mirror copy.

### A5m: the Museum you walk through (21 Dec 2026)
- **The Museum is a hall now.** Tapping the Museum in town walks you in through an arched door at the left end (you can see the town through it). The hall is warm limestone: pilasters with brass sconces, painted wallpaper over a dark panelled wainscot, a polished slab floor and a red runner. The old one-screen Museum room, its curator and the lectern are gone; the miner does the talking.
- **Walking.** Since 2026-12-24 an arrow walks only while it is held. The exhibit he stops at opens its card, and a tap on an exhibit or a frame opens it from where he stands. Walk out through the door, or tap it, and you come out at the Museum's door in town.
- **Cards.** Each exhibit opens a small parchment card. It goes above the exhibit if there's room, else below it, else beside it (in landscape), and never over the miner or his speech bubble. His bubble, in turn, moves down to his beard, or to his other side, if the card is in its way. The card closes when he walks off.
- **Pedestals:** one per relic type (12), each with a velvet cushion and a brass plate.
  - A found relic stands on the cushion as the object itself. Legendary and up get a soft beam of light from above, Celestial shimmers, and Cursed smokes. The card gives the best label you've found, its first ability line, and where it is now: on your belt, in the Vault, or lost.
  - A lost relic stays on its pedestal as a pale plaster copy.
  - An unfound relic is an empty cushion with a blank plate. Its card says only "An empty pedestal".
  - Broken pieces get their own easel at the end of the hall. The outline of the whole relic fills in, piece by piece.
- **The journal** lies under the glass of a wooden case by the door. Walk to it, then tap it again to read. Unread pages open first. Since 23 Dec 2026 a page also tells how to beat the guardian of its world (see "What the buildings are for").
- **New things** glint gold. The first time he stops at one he says a line: "Found you in a Tunnel Rat, didn't I.", "Took you off the Burrow King himself.", "Gold this time! Better than the last one.", and so on. From outside, while anything new waits inside, the pot on the Museum's plinth in town glints.
- **25 achievements hang on the back wall as objects**, never a list:
  - The kinds: framed certificates with a wax seal; the Burrow King's crown on a wooden shield; a crystal for the Prism Golem; medal frames on green velvet; gilt paintings of the relic behind each first (first Rare, Epic, Legendary, Mythic, Celestial, the first curse carried down); a brass depth gauge that shows your deepest floor; a chalk slate tallying guardian wins; a black "In memory" frame with a plaster copy of the Mythic-or-better relic you lost.
  - The groups: 5 basic, 6 progress, 8 relic, 2 risk, and 4 hidden luck ones (Beginner's luck, Twice in a day, a forged Celestial, a Celestial in the first week).
  - An unearned one is a nail, a pale patch on the wallpaper and a brass hint plate ("Win a fight"); its card says what it takes and "Not earned yet." A hidden one hangs under a cloth that slides off the day you earn it.
  - Each earned card gives the name, what it took, the relic involved where there is one, and the date.
- **Size.** Portrait fits 3 rows of frames, so the hall is about 14 units long: about 3 portrait screens, a bit more than the "about 2" in the brief, because 25 frames need the wall. Landscape fits 1 row and is about 29 units: about 2 landscape screens.
- **Speed.** The hall is one cached strip plus one sprite per pedestal, relic and frame; a frame takes under 1 ms to draw once the sprites exist. The town costs the same as before.
- **Test hooks:** `__t.hallFill()` fills the Museum: every relic at a spread of labels with two of them lost, Broken pieces of two relics, a journal page and about half the achievements. `__t.hallEmpty()` empties it. The test menu (A8) will get buttons for both.

### A8: test menu, smoke test, balance (21 Dec 2026)
- **Test menu (only with `?test`).** A Test button under the sound button opens a parchment menu:
  - Unlock all: the three weapons with 4 hones and Venom, the four skills, every training station at Lv 12, floors 1-5 with Lv 12 rigs on floors 1-4, 5,000 gems, 10M coins, Copper, Silver and Glowcap.
  - The six example builds, one tap each: weapon, both skills and the belt in order (Plague, Bell Wall, Greedy Pick, Martyr, Last Stand, Busy Mine). The miner reads the build out.
  - Fights: jump to the Burrow King, or wake a rat group, a lone Brute or an elite on the floor you're on.
  - Museum: fill it (every relic at a mix of labels, broken pieces, a journal page and achievements) or empty it. Filling no longer changes your progress or your belt.
  - A fresh save.
- **`v2_smoke.py`** (repo root, next to `e2e2.py`) plays a short path in portrait and landscape and prints JSON whose `errors` must be `[]`.
- **Balance (bot playtest).** Training and one build piece had made World 1's creatures and the Burrow King far too easy (a rat group in 4 s, the King in 14 s). Creatures now grow faster from floor 3 down (HP another ×1.1 a floor, damage another ×1.03), floor 2 is unchanged, and the Burrow King has 1,500 HP and 18 damage (was 1,100 and 16). Numbers and results are in `docs/V2_BALANCE.md`.
- **Fresh-save check.** Playing the first minute of a new save with real taps found one dead spot: on floor 1 the miner landed between the lift and the first vein, with no ring and nothing to do for about 12 seconds. The first visit to any floor now starts beside its first vein, so the ring and its one-line intro start within 3 seconds of arriving. The first rig (80 coins) can be built about 4 seconds later.
- **Finding a waiting creature (Daniel's choice).** In portrait the tunnel is about 5 screens long and the crack is placed at random, so a creature usually woke off screen. Now, when one wakes out of view, the camera glides to its crack (eyes and a thud), holds, and glides back to the miner (about 2.6 s, cut short if you walk). The first time, the miner says which way it is. One arrow tap toward it walks straight to it, past the veins. While the noise builds, the dust falls over the miner when the crack is off screen. The first creature stays on floor 2.

### A7: flow and town life (21 Dec 2026)
**Walking and arriving**
- Walking is 50% faster (3.6 units a second), and in town the miner jogs (another 30%, with a bigger bob, lean and stride).
- (Until 2026-12-24 a tap on an arrow walked to the next stop. Now an arrow walks only while it is held, everywhere, and a tap on the ground walks nowhere.)
- The miner works a vein from beside it (1.2 units to the side, facing it), never standing in front of it. If he stops on top of one, he steps to its side.
- The lift brings you back to the vein you were last working on that floor. The big "Floor N" title shows only the first time you reach a floor.

**The lift**
- Every cage carries the same brass panel of floor keys as the lift room, so you can ride floor to floor without going up. Going up from the mine is two taps: the cage, then the up key.
- Each key has three lamp pips: every rig on the floor at Lv 10, the floor's secrets found, and its elite beaten.
- A key rattles while a creature waits on its floor.
- A gold rush rings the town bell. The lift man calls out the floor (in town his bubble points to the lift), and the floor's key glows gold.
- The floor number moved off the gem box onto a plaque on the cage; the gem box always shows gems.

**The miner's voice**
- The parchment hint bar and the goal chip are gone. When you hesitate (7 seconds, 3.5 on a new save), the miner says the one thing that matters, once, or at most every 4 minutes.
- The lift room's chalkboard has a third line: "Next: ..." with the current goal.
- On floor 1 the first Power rings are slower, and the miner says "Tap when the ring meets the circle" once. A miss now says why under the ring ("Too early", "Too late", "Streak lost") with a red flash.
- The away-coins line is said by the miner instead of a toast.

**Upgrades you can see**
- **The smith hands you what you buy:** it flies from its card onto the anvil, glows hot through the blow, then hops down in front of you with a glint.
- **Drill blueprints are fitted on your rigs the next time you reach each floor:** every rig does the milestone fanfare with a "Fitted!" stamp, and the miner says so. Brass collars on every drill shaft show the level (one from Lv 1, two from Lv 3, three from Lv 6).
- **The Master pickaxe** gets a brass ferrule on its handle at Lv 1 and a second at Lv 3. (A gilded edge for Lv 6 was tried and dropped: it read as a stray line.)
- **The first swing after training hits visibly harder:** a burst, a shake and "Harder!".
- **The supply cart** is a peddler's hand cart with the three things it sells on show (a pickaxe, a steam drill, rolled maps). The best one you can afford glints in the lamp light. Tapping the cart or its SUPPLY sign walks you there.

**Town life**
- **Asks, not quests.** One person at a time asks for one thing, with a reason, in a bubble over their building. It shows each time you come back to town; if the building is off screen, the bubble sits at the screen's edge with its tail pointing the way. In the mine, the miner says once that he has what they wanted. Walking into their room settles it there and then; walking in before you have it, they ask again.

  | Who | Asks | When it starts | Reward |
  |---|---|---|---|
  | The smith | 60 Copper for his leaking bellows | after your first run, once you have some Copper | a free Master pickaxe level, handed over |
  | The lift man | deal with whatever chews his cables on floor 2 (win a fight there) | after the first fight, with floor 2 owned | a relic from his cable drum, rolled like an elite's drop |
  | The smith | 12 Silver for a new drill bit | after his first ask, with floor 4 owned | a free drill blueprint level, fitted on your next visit |

  After each one there is a 90-second pause before the next person asks.
- **The Mole Den** answers a tap with a short line from the mole (it peeks out and squeaks). The Sacrifice Machine gets a line from the miner. Neither opens an empty panel any more.

### A6: training (21 Dec 2026)
- **A run ends on a miss with a results card.** The game dims behind it. The card shows:
  - the title: the medal you just won, "New best!" or "Run over";
  - the medal itself, drawn, if this run reached one;
  - the next medal to chase ("Silver is 35 hits");
  - this run, your best, the XP from this run, and the stat's level with its bar;
  - **Done** and **Again**. Again starts a fresh run after a short breath. Done goes back to the hall, where the trainer speaks. The header's Done hides while the card is up, so there is only one.
- **Medals land the moment a run passes the mark** (a pop and a burst), not when the run ends, so the rest of that run's XP counts.
- **Medal gates.** A stat can't pass Lv 10 without Bronze in its game, Lv 20 without Silver, or Lv 30 without Gold. At the gate the bar stays full, a pop says what opens it, and the card says so too. The first time, the trainer explains the whole rule; after that he just names the next medal. Winning the medal lets the held level through at once.
- **One XP rule for all four games.** A catch is worth the game's base, ×1.5 when perfect, times the streak (+10% a catch, at most ×3). Before this, the streak bonus had no cap, so long runs paid quadratically.
- **XP evened out, measured with a bot.** The bot plays each game for 5 minutes at a decent human's timing (45–50 ms spread, a 2.5% chance of a lapse on each action), and a good human's (35 ms, 1%). The bases are set so a decent player earns about 300 XP a minute in every game:

  | | Pickaxe Strike | Cart Run | Ore Sort | Beam Brace |
  |---|---|---|---|---|
  | Before: XP a minute (all bases equal) | 430 | 330 | 530 | 865 |
  | After: XP a minute | 310 | 315 | 325 | 270–295 |
  | Decent runs: median / 90th pct / best | 31 / 44 / 61 hits | 440 / 694 / 829 m | 28 / 60 / 131 | 59 / 109 / 121 |
  | Medals: Bronze / Silver / Gold | 15 / 35 / 60 hits | 200 / 500 / 800 m | 15 / 50 / 120 | 25 / 70 / 150 |

  - XP per level tripled (36 × 1.17^level), so the numbers on screen are bigger. Lv 10 takes about 4 minutes of one game, Lv 20 about 16, Lv 30 about 80.
  - Bronze is about a beginner's run. Silver is a decent player's good run. Gold needs a practised hand: a decent player gets it once in 15 minutes at best.
- **Beam Brace keeps getting faster after 25 s, and a fourth crack opens after 50 s.** Before this, a steady player could brace forever. (Replaced on 2026-12-24: no ring any more, beams drawn across the cracks. See V2_BALANCE.md, section 6.)
- **Gold teaches a move, in person.** Back in the hall, the trainer shows it:
  - Pickaxe Strike's Gold: Ground Slam. He hops and thumps, and a dust ring spreads around his feet.
  - Cart Run's Gold: Smoke Step. A puff of smoke, and he hops back.
  - Beam Brace's Gold: Rock Shield. Stones rise in front of him.
  - Then the move is in your first free skill slot. Ore Sort's Gold gives the eye instead (since 23 Dec; it used to be +15% loot): a tap on a waiting elite, and the miner says which relic it carries.
- **The trainer's line on Done** names what changed and where to feel it ("Your hits land harder now. Go try them on a Mole Brute."). With nothing new, he names the next medal.
- **Ore Sort sorts what you've found:** Copper on the left, and on the right the richest other ore you've found (plain stone before you find any).
- **Stat lines** now name their fight effects: Strength, fight hits and Power taps; Agility, faster swings and a wider parry window; Appraisal, gems, elites and crits; Endurance, health. (Their coin halves went into harder steel on 23 Dec.)
- **Fixed:** the Training Hall room was broken by A5m, because the Museum's background function had the same name as the Training Hall's. The Museum's is renamed, and no function name is declared twice now.

### N1: combat rework (21 Dec 2026)
This answers §1 and §2 of the playtest notes. Daniel was asleep, so these decisions were made without asking. Numbers are in V2_BALANCE.md §4, and the simulator that tuned them is in §9 there. This entry replaces the older decision lines about the first fight's lessons, Brute armour, the Warhammer's cleave and stun, group timing, elite numbers and Venom.

**No locks**
- No creature is ever immune any more. The tutorial lock (the first rat couldn't drop below 30% until the lessons were done) is gone.
- The first fight is now gentler instead: one rat that only bites, winds up 35% slower and hits at half strength. The miner explains each thing the first time it happens.
- Two automatic effects are gone: a full Stagger bar no longer stuns by itself, and a parry no longer counters by itself. Both are now your move (a heavy breaks the bar; your next strike after a parry is the counter).

**"Faster" was read as tempo, not as shorter fights.** Creatures act more often: shorter gaps, and a pack takes turns 0.7 s apart. They also have about four times the HP, so a fight lasts long enough for decisions: about 10 s for a lone rat, 15-20 s for a pack or a Brute, and 55-70 s for the Burrow King with a build.

**What each direction from §1 became**
- **Enemy intents:** a parchment tag over each creature with its next move: an attack (claw marks) with how hard it will hit, a heavy blow (a fist, the number in red), a brace (a shield) or a call (sound rings). The creature whose turn it is pulses. In a pack, the waiting ones show only the icon, so the tags never overlap.
- **One shared resource:** Breath, 5 brass pips on the miner's card. Guard, heavy, skills and the potion all spend it (cost dots sit under each button). A perfect parry and perfect strikes give some back.
- **Sequences:**
  - The **chain** counts strikes in a row on the strike pad.
  - A heavy at 3 or more is a **Finisher** (the badge turns gold).
  - The strike right after a block or a parry is a **Counter**: a sure crit, ×1.6. The strike pad glows while it's ready.
- **A creature that changes mid-fight:** the Mole Brute's stone hide (slate plates on its back, a grey bar under its health). While the hide holds, blows deal 60%. When it cracks, the Brute rages: red glowing eyes, snorts of dust, quicker wind-ups and a three-hit flurry. Every blow wears the hide down, so the decision is when to land the cracking blow: with breath and a skill ready.
- **Vulnerability windows:** after a big move (a pound, a pounce, the King's pound) the creature is stuck **Open!** for about a second. It's also open after your parry, a Break or a broken brace.
- **More choices on the creatures' side:**
  - From floor 3 a Brute can **brace** behind its paws: strikes glance off and it swipes back, but a heavy breaks through.
  - A rat can **squeak** for help: hit it hard, or slam it, to hush it, or another rat climbs out.
- **Element reactions:** Venom + Shock on one creature makes a Blight Burst, which clears both stacks. Shock comes in Slice B, so in Slice A the reaction can only be tried from the test menu.
- **Relics can plug in:** the new moments fire events that future relics can listen to: finisher, counter, open, breath spent and burst.

**What sets each weapon apart (§2): its decision, not its ring speed**
- **Pickaxe:** keep the chain alive (a perfect strike adds 2), then cash it in as a finisher at the right moment.
- **Warhammer:** fill the Stagger bar, then choose when to break it with a heavy. The fuller the bar, the longer the stun; at full it Shatters.
- **Twin Daggers:** stack Cuts (or Venom), then choose when to burst them all with a heavy (Rupture), which also sprays 30% onto the creatures beside the target. Venom keeps ticking until you burst it: burst now, or keep stacking?
- **Balance:** a bot played hundreds of fights per weapon (V2_BALANCE.md §9).
  - On a training dummy the three deal about the same damage.
  - In real fights they win about equally, with one difference in feel. The Warhammer is the safest for a careless player, because its Breaks stop creatures from attacking. The Daggers are the riskiest, and the fastest in good hands.
  - No fight needs a particular weapon.
- **Venom** now grows with the miner's own power (Strength, hones, relics) instead of a share of the creature's HP. It used to melt guardians: 9% of the King's HP a second at full stacks.
- **Not built:** the bow (not decided).

**Elites**
- ×1.5 HP and ×1.15 damage, down from ×3.2 and ×1.45; Brutes get ×1.2 and ×1.1.
- Swift is quicker but no longer frantic.
- A Brute never rolls Shielded, since it already has its hide.
- The first elite (it brings your first skill) is always a lone Shielded rat.
- Brutes make up 25% of floor-2 encounters (from 42%), because the miner is still green there.

**Test hook:** `window.__frz=1` freezes a fight (for screenshots of poses).

### N2, part 1: the rack's height (21 Dec 2026)
- In landscape and on desktop the weapon rack hung 72 px from the top of the screen whatever its height, so on a big screen it floated near the ceiling. It now hangs low on the wall, with its Wear and Save pegs just above the floor, and on a big screen it grows a little (up to ×1.45).
- The quench barrel stands just left of the rack in landscape, clear of its posts.
- In portrait the rack already sits right above the hearth, and the smith's speech bubble needs the space under it, so it can only come lower once the old card row is gone. That happens with the rest of N2, after the ore proposal above is approved.

### N3: Museum, controls and the top bar (22 Dec 2026)
**Museum hall**
- The pedestals stand 2.1 units apart instead of 0.76, so the hall is about 30 units long (7 phone screens in portrait, 2 in landscape) and you walk through it.
- Fewer, longer rows of frames: at most 2 rows in portrait and 1 in landscape and on desktop (it was 3). The columns spread along the longer wall.
- On a big screen held sideways (desktop, tablet), the hall has its own closer view: the floor-to-top-bar height is 3.7 units, up to U = 165. The hall fills the screen edge to edge with no outer stone walls showing, and it runs on to the right. A phone keeps the town's scale, so its cached art is never rebuilt.
- A pedestal whose relic you haven't found shows "???" on its plate (it was blank).
- The cloth over a hidden achievement now drapes to just under its frame; its hem used to cover the top of the brass plate.
- Plate text always stays on the plate: it may now go below the 6 px minimum used elsewhere. Before, long hints ("Beat the Prism Golem") ran past the plate's edges in landscape.
- New achievement, **Friend of the Town** (plate "Pet them all"): pet the cat, a chicken, a bird and the mole. Butterflies don't count. Its certificate shows the town cat's face. The pets are saved in `M.pet`.

**Controls (keyboard)**
- Down arrow or S leaves any building (Forge, Training Hall, lift room, Vault) and the Museum hall. Up, W, E or Enter enters the building you stand in front of (unchanged).

**Top bar on desktop**
- The whole top bar (coins, Miner Lv card, gems, sound, Test) scales with the screen: ×1 on a phone, up to ×1.75 on a big screen (×1.6 at 1440×900). It uses CSS `zoom` on `#hud`.
- The Forge's card row now hangs below the top bar, wherever its bottom is, so the bigger bar never covers a card.

**Open question for Daniel:** "the white level circle next to the XP bar". The game has no circle there: the Miner Lv card holds only the title and the bar. Which screen did you mean? A screenshot would settle it.

### N4: the Potions & Spells shop (22 Dec 2026)
**In town**
- A new building, **Potions & Spells**, stands just right of the lamp past the lift. The town is 3.4 units longer, and every building to its right moved with it.
- It's a timber-framed shop with a jettied plaster upper floor, a round window, a slate roof with a crooked stone chimney that smokes, a painted shopfront on a stone plinth, and a teal door with a porthole. A flask sign hangs from iron chains on a bracket and swings, and the windows glow.
- Inside stands the alchemist, a new townsperson: a pointed felt hat with its tip bent back, a white braided beard, spectacles and a green coat.

**Inside the shop** (one screen, like the other buildings)
- Three bottles stand on a shelf, each with a price tag. Your belt hangs below it, with 3 pockets and 2 scroll loops. The spell book lies open on a lectern to the right.
- **Potions:** tap a bottle to hear what it does, then tap it again to buy it. It flies into the first free pocket. Tap a bottle in a pocket to hand it back for what you paid.
- **Spells:** turn the book's pages with the turned-up corners or the dots. Tap the seal to learn the spell (a second tap confirms). Its scroll goes on a free loop of your belt, which readies it. Tap the ribbon to put it away or ready it again. With both loops full, a new spell takes the second loop.
- **Prices:** a potion costs a fixed price or a few seconds of your income, whichever is more, so it never becomes free:
  - Tonic: 40 coins or 20 s of income;
  - Berserker: 120 or 45 s;
  - Stoneskin: 90 or 35 s.
- A spell costs half the price of a floor:
  - Fireball: 6K, half of floor 3;
  - Stone Wall and Venom Cloud: 24K, half of floor 4;
  - Lightning: 96K, half of floor 5.

**In a fight**
- **Pockets:** a leather strap holds your three pockets, and the old potion button is gone. Tap a pocket to drink.
  - A sip costs 1 breath, shown as a brass dot like the skills'.
  - The pockets share a 6-second cooldown, so you can't gulp three at once.
  - A drunk potion is gone: buy more in town.
- **Brews:**
  - Tonic: heals 25% of your health. It used to be a free 35% each fight.
  - Berserker Brew: for 15 s you strike a third faster and a third harder, but blows hurt a quarter more.
  - Stoneskin Draught: for 10 s every guard is a perfect parry.
  - A brew shows as a soft glow around the miner, which blinks in its last 2 seconds.
- **Mana:** two spell buttons fill with blue, and a mana bar sits under your health. Mana fills as you fight, up to 100, and what you don't spend stays for the next fight (since 23 Dec; before, every fight started empty):
  - +1 a hit, +2 for a crit, counter or heavy;
  - +4 a perfect parry, +2 a block, +4 a kill;
  - a slow trickle of 0.5 a second.
- Skills and potions spend breath, and spells spend mana, so a spell never competes with a guard.
- **Spells:**
  - Fireball (30 mana): flies to the creature in front. It hits for 1.6× a strike, then the creature burns for 4 s (another 1.2×).
  - Stone Wall (40): a stack of stones rises in front of you and takes the next blow whole. It stands for 6 s, and behind it your breath comes back three times as fast (since 23 Dec 2026).
  - Venom Cloud (45): doubles the Venom on every creature, for a Venom build. A clean creature gets 4.
  - Lightning (75): bolts from the ceiling hit every creature for four strikes at once (until 23 Dec: 2.4× and a short stun).
- **The decision:** Fireball is the best value on one creature, and Lightning on two or more. Saving for Lightning means skipping Fireballs.
- **Layout:**
  - Portrait: the strap sits left of the skill pair, above the pads, and the two spells sit at the bottom left.
  - Landscape: one row of You card, strap, spells, skills, Guard and Strike.

**Elsewhere**
- A fresh save starts with one Tonic in a pocket.
- The Forge's saved loadouts remember the two readied spells too.
- Test menu:
  - Unlock all also learns the 4 spells and fills empty pockets;
  - a new **Potions & Spells** section has Learn all spells and Fill pockets.
- The fight simulator's bot drinks and casts (its rules are in `v2/tools/fightsim.js`). See V2_BALANCE.md §10.

### N5: the active-combat prototype (22 Dec 2026)
**Where:** `active/index.html`, at .../deepshift/active/. It's v2's page with v2's own game switched off, so it has the same art kit, the same miner, the Tunnel Rat and the Mole Brute, and a World 1 floor. Nothing is saved, and it never touches v2's save. v2's combat is unchanged.

**How it's built:** `python3 active/build.py` (from the repo root) copies `v2/index.html`, switches off v2's boot, autosave and test menu, and inlines `active/act.js`, which holds the prototype. Rebuild after v2's art changes.

**The fight**
- One short tunnel with three lamp posts. The rat comes out of a burrow on the right, and the Brute out of one on the left.
- **Controls:** one row at the bottom for one thumb: ◀ ▶, Roll and Strike, with the Fireball above Strike.
  - A thumb can slide between Walk and Strike. Roll and the Fireball need their own tap, so a slide never fires one by accident.
  - Keys: A/D or the arrows, J or Space, K or Shift, L or F.
- **Strike:** a three-hit chain: two quick hits (11 each), then a big one (22) that knocks back. Hold Strike to keep swinging. A swing turns to a creature right behind you if nothing is in front.
- **Roll:** costs 1 of 3 breath (each refills in 1.2 s). It goes the way you face and passes through creatures, and nothing hits you for its first 0.3 s.
  - **Perfect:** roll in the last 0.17 s before a blow lands. Time slows for half a second, you get a breath back and 30 mana, and your next hit within 1.8 s crits for double.
- **Fireball:** 50 of 100 mana. Hits fill mana (+7 each, plus a slow trickle). It flies along the floor, hits for 26, burns for 3 s and stops any wind-up.
- **Telegraphs:** every blow shows as a red strip on the floor where it will land. The strip fills from the creature's side as the wind-up runs out. A creature off screen shows as a small chevron at the screen's edge, red while it winds up.
- **Creatures:**
  - Tunnel Rat: 85 health. It bites with a long lunge (12), then hops back out of reach.
  - Mole Brute: 280 health. A swipe (18) or a wide pound (30), and blows don't make it flinch. After a pound it's stuck and open for 1.3 s, and takes 1.5× damage.
  - No flinch-lock: a walking creature flinches from a blow, then shrugs blows off for a second. A wind-up breaks only for a Fireball, or for a crit on the rat.
  - Their blows never start within 0.55 s of each other, so two creatures make a rhythm to read.
- **Rounds:** each round won adds 15% to the creatures' health and damage. The card shows the time, the health left and the Perfects.

**Bot check:** a headless bot played 24–30 fights in each style (health left is an average over the wins).

| Style | Round 1 | Round 3 |
|---|---|---|
| Good: reacts in 0.16 s, rarely misses a blow | wins all, 98 health left | wins all, 96 |
| Average: reacts in 0.24 s, misses 18% of blows | wins all, 88 | wins all, 76 |
| Sloppy: reacts in 0.3 s, misses 35%, no Fireball | wins all, 59 | wins 83%, 50 |
| Holds Strike and never rolls | wins 62%, 12 left | never wins |
| Does nothing | loses in about 10 s | loses in about 9 s |

So round 1 is medium-easy, and from round 2 on you have to roll and read the strips.

### N5b: the combat page after Daniel's playtest (22 Dec 2026)
Still only in `active/`; v2's own combat is unchanged until Daniel says so. He loves the mechanic and its challenge, and asked for:

- **The red strips on the floor are gone.** A blow is read from the creature's body: it winds up, holds there trembling, and its raised claws (or a rat's eye) glint just before it lands. The King digs a mound that follows you, shakes and spits dirt before he bursts out.
- **The 1-2-3 chain is the Pickaxe's alone.** Holding Strike charges a heavy blow on every weapon (one breath, the tool's head heats up); it stops a wind-up, then the creature braces for 3 seconds so it can't be held for ever.
  - Pickaxe: 11, 11, 22. Heavy 32.
  - Warhammer: 17 a blow, slow and wide, no chain. Every hit fills the Stagger bar. A heavy breaks it: up to about three times the damage and a 2.5 s reel at a full bar (Shatter). You choose when.
  - Twin Daggers: 6.8 a stab, on the move, no chain. Every hit leaves a Cut (or venom). A heavy bursts them all, 2.5 damage a Cut and 2.1 a venom, and a third of it sprays onto whatever stands close. You choose when.
- **Bug: the Mole Brute hit you behind its back.** Its reach started behind it, so hugging its back was inside the blow. Now every blow reaches only forward (the King's burst from the ground reaches both ways). Checked for every blow of every creature, both sides, at three distances: 66 cases, the back is never hit and the front always is.
- **A blow now counts when the tool is down on the creature**, not while it is still in the air.
- **Round 1 is easier:** 70% creature health and damage, wind-ups 25% slower, longer pauses, and the Brute stays out until the rat falls (or 14 s pass). Round 2 is in between, round 3 is full strength, then +20% health and damage a round and slightly faster wind-ups.
- **Everything is open from the start.** A build screen comes first: 3 weapons, sharp or venom edge, 2 of 4 skills, 2 of 4 spells, 3 potions, up to 5 of the 10 combat relics (tap again for the cursed version), 5 quick builds, and what to fight: Rat and Brute, a pack of four rats, an elite Brute, or the Burrow King. The last build is remembered on the device.

**What had to change for active fights** (v2 has a timing ring and a guard; this page has neither):
- A Perfect roll stands in for a perfect parry: Tuning Fork widens it, Foreman's Handbell rings on it.
- Coal-Dust Hourglass: creatures slow, and every strike crits while the dust runs. In v2 slow rings made crits easy; here crits come only from a Perfect.
- Smoke Step hops back; a blow that lands in the smoke counts as a Perfect and readies both skills.
- One curse for now: whatever gets through to you takes at least 40 health.
- Numbers differ from v2: Tuning Fork 50%, Bell 70%, Shackle 25%, Toad 3 venom, Rock Shield 25, Stone Wall 50 mana, venom up to 45.

**The roll has its own three charges (22 Dec 2026, Daniel's wish).** Three circles under the roll button: full is a roll you have, an empty one fills up again from the bottom, one after the other, 1.5 s each. A Perfect gives its roll back at once. With none left the circles shake red and there is one soft sigh, no word. Breath (the four circles beside "You") is now only for heavy blows and skills, so it returns more slowly, 1.9 s each instead of 1.2.

**The end of a fight is a wooden sign (22 Dec 2026, Daniel's wish).** The white card is gone. Planks in a frame of logs, tied with rope, come down on two ropes with a small bounce (0.6 s, a creak and a knock), and go back up as the next fight starts. `aSign` paints it at one natural size for every screen; the wood grain keeps clear of the words. On a low, wide screen the words stand on the left and the buttons on the right.

**Tools:** `active/tools/balance.js` runs the bots. Results in V2_BALANCE.md.

### N6: Daniel's town and general fixes (22 Dec 2026)

From his playtest notes. These are in `v2/` only. The combat page (`active/`) and the root game are unchanged.

- **Font.** Mouse Memoirs (OFL), the closest free match to the hand lettering in Swords & Souls. Licences are in `v2/CREDITS.md`.
- **Speech bubbles.** They come from the character who speaks (smith, lift man, coach, mole, alchemist), never from a building. The text size follows the screen (`sayPx`), a line pops in with a sound, and a bubble keeps clear of the sound button.
- **Rooms.** The Forge and Potions & Spells have a closer camera (`roomCam`), and their layouts (`forgeLay`, `apothLay`) are sized from the wall that is really there. On a wide screen the four Forge upgrades hang 2 by 2 beside the smith. The Training Hall's stations grow with the screen.
- **Museum hall.** A soft light falls on every exhibit, empty pedestals too (`hallLight`). A Legendary or better has a taller, brighter light in its own colour. The journal's glass case is now a whole showcase, clear of the pilaster. A framed achievement opens where the miner stands: a tap opens it and a second tap closes it, or a mouse rests on it for half a second (`hallHover`).
- **Mole Den.** Redrawn as one hill in which every piece has its own place (`bMole`, layout in `MDN`). The mole (`moleNow` is his state, `drawMole` his art) looks at the miner, waves and stays up while he talks. Tapped, he giggles, ducks and pops up elsewhere: burrow, carrot bed, window. Found three times running, he gives in.
- **Sweeper.** He walks in front of the lamp post.
- **Hanging signs.** The hammer sign and the flask sign hang from a thicker iron bracket (`signArm`).
- **Lift cart.** Empty by default. It fills with gems as away-time coins build up. The old look is the full cart: one hour of income (`cartFill`).
- **Birds.** A tapped bird sings one time in three (a real CC0 recording).

- **Museum outside.** Daniel picked sketch A, the small temple (sketches kept in `docs/sketches/`). `bMuseum` draws it: three worn steps, four fluted columns, a paneled oak door under a fanlight, two show windows, a row of dentils and carved laurels. The clock in the gable is real: its hands show the player's own time (`museumClock`). The name is cut into the frieze in its own, fancier face (Cinzel Decorative), used only there.
- **Space around text.** Every sign, plate, tag, button and HUD plaque keeps the same gap above and below its text, and text keeps clear of the frame. Canvas text is centred by its real capital height (`capR`), so it looks the same in every browser. New signs must follow this rule.

### Daniel's answers (21 Dec 2026)
These answer the first brief. Where the updated plan says otherwise, the plan wins: the Alchemist now gets its own spot because the Vault becomes real, and the first skills come from training medals.
- **Alchemist:** on the Vault's plot, at the left end next to the Forge. Before World 2 it stands boarded up.
- **Pacing:** a fresh save should reach and beat the Prism Golem (floor 10) in about 4 hours, with idle rig income playing a part.
- **First skill:** the 3rd wanderer you meet is always an elite, and it drops your first skill. After that, elites are about 1 in 15.
- **Distance in fights:** automatic. You stand still and enemies walk in. Planting a charge makes you hop back a step by itself, and Smoke Step also moves you. The controls stay tap, hold and swipe down.

### Sound effects (2026-12-22)

Every action has a sound made from real recordings; nothing is synthesised any more. The player is `snd(key,volume,pitch,x,delay)` in the "sound" block of `v2/index.html`, and the clips are in `v2/sfx.js` (built by `music-src/sfx/mk.py`), which loads by itself after the first frame so it never slows the start.

- All clips are equally loud; the table `SV` sets how loud each one is in the game. Footsteps sit about 18 dB under a fight.
- Untuned sounds vary a little in pitch and loudness and never repeat the same take twice in a row.
- A sound with a place in the world fades and moves aside with distance.
- A run of perfect hits climbs a five-note scale (`pent`).
- The combat page uses the same clips and the same player.
- `sounds/` lists every sound by number at its in-game loudness. `music-src/sfx/board.py` rebuilds that page after a level changes.

### What the buildings are for (content review, §10 of the polish brief, 23 Dec 2026)

A fresh reviewer who had never played wrote down what each thing in each building is really for, in one sentence. Things with the same sentence are duplicates. The buildings are changed one at a time.

**The Forge** (done). Its reason to visit: the only place where the gems you won in fights make the mine richer, and the place where your weapon and kit are made.
- **Gone:** the four boards on the wall (Master pickaxe, Drill blueprints, Coin purse, Lucky lamp). They were one sentence, "more coins", four times.
- **Instead, one upgrade: harder steel, bought at the anvil** (`steelBuy`, price `steelC`, tag `steelTag` tied to the anvil's horn). It goes into your pick and into every drill, and both show it: rings on the pick's handle, new bits on the rigs at your next visit. The smith says what the mine earns now.
- **The smith's two requests** (Copper for a pickaxe level, Silver for a drill level) were discounts on the boards. One stays, with a purpose of its own: when you own a second weapon he casts the three kit plates for the rack (`M.plq`). Until then the rack has no plates, because there is nothing to swap.
- **The rack** is larger and hangs low on the wall, as Daniel asked. Tapping a crate says where that ore comes from instead of repeating its number.
- **Old saves** (`oldForge`): every gem spent on the boards becomes steel, never less income than before, and what is left over comes back as gems.
- **Kept as they are:** forging and picking a weapon, honing, Venom, the two move sockets, the plates, Broken relics. Weapon tiers, Reforge and what replaces honing wait for the ore design (`V2_ORES.md`).
- **Second look** by another fresh reviewer: the weapons, the sockets, the plates, the Broken relics and the crates stand. It still finds steel, honing and Venom plain ("nobody says no to them"); that is the ore design's job. Two things it stumbled over are fixed: the smith now says before you pay that harder steel means more coins, and the Glowcap basket, which has no price tag, names its price on the first tap and is paid on the second.

**Potions & Spells** (done). Its reason to visit: here you get ready for one fight, and it is the only place that sells something you use up.
- **Three potions instead of four, each for a moment of its own.** Tonic: I survive one more mistake. Berserker Brew: I strike much faster and harder and pay for it in blood, so I drink it when the creature can't hit back. Stoneskin Draught: every guard is a perfect parry, so I drink it when a flurry is coming.
- **Gone:** Quickdraw. It and the Berserker were one sentence, "I deal more for a while"; the Berserker now does both. A Quickdraw in an old save's pocket is a Berserker Brew.
- **Redesigned:** the old Stoneskin halved blows, which Stone Wall and Rock Shield already do. The Venom Cloud put 4 Venom on everyone, which the poisoned edge does by itself; now it doubles what you have built up, so it is a reason to build Venom (Daniel: "A Venom spell feeds a Venom build").
- **Kept as they are:** Tonic, Fireball, the pockets, the loops, the prices. (Lightning and Stone Wall got a purpose of their own later, see below.)

**The Training Hall** (done). Its reason to visit: it is the only place where the miner himself gets better, and where he learns moves.
- **One purpose for each station.** Strength: I hit harder. Agility: I am quicker. Appraisal: fights bring me more. Endurance: I last longer. The coach says it at the first tap on a closed station; the second tap pays.
- **Gone:** the coin halves of Appraisal (+6% ore) and Endurance (+5% rigs). They were the sentence the smith already sells, "more coins". Harder steel took them over (+60% a level), and a save from before keeps what it had trained (`oldTrain`).
- **Redesigned:** Ore Sort's Gold was a percentage where the other three Golds teach a move. Now it gives the eye (`apprEye`): the first tap on a waiting elite tells which relic it carries, before you risk your belt. The relic is rolled when the elite wakes (`w.rl`), by the same pure luck as ever, and it waits there if you lose or leave.
- **Gone:** the coach's request (a Silver medal opens the next station free). It was a coupon for something on sale. A Silver he still owed a station for is settled when the save is opened.
- **Kept as they are:** the four games, endless levels (Daniel's choice), the medals and their gates, the moves Gold teaches, the entrance prices.
- **Found on the way:** on an upright phone lower than 600 px (a small iPhone in Safari) the hall stayed black, because its layout found no room. Such a phone now has a layout of its own (`low` in `hallLayout`): the first two stations stand right in front of the wall.

**The trainer's two moves and Lightning** (done, 23 Dec). A fresh reviewer looked at the shop and the hall again and found two pairs that still said one sentence: Ground Slam and Lightning ("I hit everyone and they are stunned for a moment"), and Rock Shield and Stone Wall ("the next blow doesn't hurt").
- **Ground Slam: everything stops.** Whatever a creature is doing ends: a wind-up, a call for help, a brace, even the King's digging. It stands open for a moment. The Slam itself does hardly any harm; what you do with the moment is up to you. It costs 2 breaths instead of 3.
- **Lightning: four swings at once, on the whole line.** Pure harm, no stun. It takes three quarters of your mana, so you save up for it. What you don't spend stays for the next fight: that makes saving a real choice ("Spend it now on a small spell, or save it for a big one?", Daniel). Before, a pack was dead before the mana was there, and the simulator's players never cast it.
- **Rock Shield: drop your guard.** For 6 s blows do a quarter of their harm and don't break your swing, and each blow you let through throws a stone back at whoever struck: the harder the blow, the harder the stone. So it turns the guard question around: with the shield up you want to be hit, best by the heaviest blow. The five stones are its clock (one sinks every 1.2 s) and what it throws.
- **Stone Wall: a moment to breathe.** It takes the next blow whole, as before, and behind it your breath comes back three times as fast (`WBR`). Two fresh reviewers in a row had said that a wall which only stops one blow is a perfect parry you pay for. Now it is what you cast when you have no breath left: about three breaths later you are back, and a move you could not pay for is ready.
- The coach says after a Silver what Gold would teach (`goldFor`), and his two demonstrations show the new moves.
- The fight simulator plays the new moves (`v2/tools/fightsim.js`); the balance page has the new table and the moves side by side.

**The Vault** (nothing to change). Its reason to visit: here you decide which relics you risk. Every thing in it earned a "keep": the five loops on the belt, the shelves, the Broken pieces.

**The Museum** (done). Its reason to visit: to look around and feel proud, and to find out how to beat what sleeps in the shaft.
- **What was missing:** one thing that changes how you play. Everything in the hall told you what you had already done.
- **Redesigned: the old journal's page.** It was only a story. Now a page tells what the old miners learned about the guardian of its world, and the game says it nowhere else. Page 1 is about the Burrow King: while one of his rats still lives he waits below, so you can catch your breath, and a guard raised just as the ground breaks open leaves him stunned (`JOURNAL`, true to `kingAI` and `foeHit`; if those change, the page changes with them).
- **The way there:** the miner knows what the page is about when he finds it in the geode on floor 5, and after a lost fight with the King he remembers it, as long as he has not read it. Whoever read the old words and still has the King ahead finds the page new again, once (`M.jpv`).
- **Kept as they are:** the pedestals with their gaps, the plaster copies, the frames on the wall.
- **Second look** by another fresh reviewer: everything earned a "keep" except two things on the wall that say again what stands elsewhere in the hall: the five paintings of the first Rare to Celestial, and the chalk tally of guardians, which has one mark until there are rematches. Both are on Daniel's own list, so they stay; he knows. It also asked what the card says when the best relic of a kind is lost and a lesser one is left. It said "In the Vault.", which was not true of the one on show. Now it says "That one is lost. Your Rare one is in the Vault." (`relWhere`).
- **Found on the way:** a creature that was stunned while it came out of the ground stayed there: the King after exactly this parry, and rats hit by Lightning while they climbed out. You could not see what you were hitting, and the rats went on biting unseen. Now whatever stops a creature on its way up, it comes all the way out (`f.rise` in `foeAI`), and the parry throws the King back out of his hole.
- `v2/?go=museum&at=journal` stands him beside the glass case.

**The Mine Lift** is not touched: the Mine stays as it is (Daniel). The Mole Den and the Sacrifice Machine have no inside yet.
