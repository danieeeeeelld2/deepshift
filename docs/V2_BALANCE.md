# Deepshift v2: balance table (Slice A)

Every number here is read from `v2/index.html`, as of 23 Dec 2026. Where a number was measured (the economy sim or the fight bot), the section says how.

## 1. Pacing

**Economy sim** (`node v2/tools/sim.js [hours] [share of digging]`). Since 24 December 2026 it plays with the game's own functions and prices. A steady player digs the best vein on the deepest floor for 60% of the time, with about 60% of his taps on the beat, buys each floor as soon as he can, and until then the rig that pays back soonest. 40% of the gems of his fights and new floors go into harder steel, Strength climbs slowly, and the guardian of floor 5 takes him seven minutes.

| Floor opened | 2 | 3 | 4 | 5 | 6 (after the King) | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| Minutes, digging 60% of the time | 1.3 | 3.7 | 7.8 | 13 | 22 | 29 | 45 | 74 | 115 |
| Minutes, digging 20% of the time | 2.5 | 5 | 9 | 14 | 24 | 34 | 53 | 84 | 138 |
| Income when opened (60%) | 19/s | 114/s | 336/s | 925/s | 6.9K/s | 31K/s | 121K/s | 429K/s | 1.07M/s |

- After that there is still something to want: steel level 11 after two hours, 17 after five, 20 after eight, and the rigs double seven or eight times.
- Walking, the length of a fight, the houses and the Museum are not counted, so a real first run takes longer.

## 2. Floors and the economy

| | Rule |
|---|---|
| Floor price | Coins and nothing else: 3K, 15K, 60K, 250K for floors 2 to 5, then 3M, 20M, 120M, 700M and 4B for floors 6 to 10. |
| Guardians | The last floor of each world is sealed until you beat its guardian; then the next floor can be bought. |
| Depth | Every ore is worth ×1.45 more on each floor down. |
| Ores | Copper ×1, Silver ×2.5, Gold ×6, Crystal ×4. World 1 is Copper, with an 8% Silver vein on floors 4-5. World 2 is Silver with Crystal (18% on floor 6, +4% a floor) and a 6% Gold vein on floors 9-10. A rich vein pays ×4. |
| Rigs | A rig grows a level at a time up to Lv 10, then in strides: 25, 50, 100, 200, 400 and so on, and every stride doubles what it earns. The first stride pays itself back in 5 minutes, each later one takes four times as long (`upMin`), so there is always one worth waiting for and none that has to be bought at once. Ore: up to Lv 10 a rig sends up a little, from there on 2 a minute at Lv 10 and as much again with every stride (`oreOf`), a rich vein twice that, also while you're away. |
| Hand mining | The auto-swing earns a third of what the current floor's rigs earn, or those of the best floor above it, so that a new floor never makes his blow weaker (or the floor's base rate while there are no rigs at all). A perfect Power tap pays 5 swings with the Pickaxe, 14 with the Warhammer (a cracked vein) and 4 with the Daggers. |
| Power ring | Pickaxe: a ring every 1.5 s, a 0.11 s window, the streak adds +10% a hit up to +150%. Warhammer: every 2.1 s, a 0.21 s window, no streak. Daggers: every 1 s, a 0.075 s window, +20% a hit up to +100%. On floor 1 the first 6 rings are 1.8× slower. |
| Supply cart | Gone since 2026-12-24 (Daniel: an upgrade one has to buy as soon as the money is there is no choice, and it turned thousands a second into millions). Nothing sells what it sold, and the prices stay as they are: without it a player who digs steadily and buys sensibly reaches floor 2 after about 1 minute, floor 3 after 3, 4 after 6, 5 after 10, 6 after 20 (the King costs most of that), 7 after 25, 8 after 35, 9 after 50 and 10 after 65 to 80 minutes. With the cart the same player had billions after ten minutes. |
| Gems | Only from fights, new floors and secrets. A new floor gives ⌈2 × 1.2^(floor−1)⌉ gems (3 for floor 2, 5 for floor 5). The floor-5 and floor-10 geodes give 15 gems and a journal page. Creatures: see §4. |

## 3. The miner

Since 24 December 2026 everything in a fight is counted in tens (health, a hit, a creature's blow), so that every training run moves the number by whole steps. The measurements from before, in the later sections, are in the old, ten times smaller numbers.

| Stat | Formula |
|---|---|
| HP | 1,000 × 1.07^Endurance |
| Damage per hit | weapon damage × 1.05^Strength × (1 + 0.12 × hones). A plain blow has no luck in it: it is the number on the station. |
| Time between hits | weapon cycle ÷ 1.15, never under 0.18 s; the same for everybody |
| Perfect-parry window | 0.2 s (relics can widen it, at most 0.55 s); the same for everybody. A guard lasts 0.55 s + the window; a hit inside the window is a perfect parry (no damage, the breath back, the creature reels open, and your next strike is a counter); later in the guard it's a block (a third of the blow, half of a heavy one). |
| Breath | 5 pips; see §4. |
| Crit chance | 10% for everybody, relics add to it, at most 60%. A perfect tap on the ring and a counter are always crits. Crits deal ×2.2. |
| Loot | Gems from creatures × 1.05^Appraisal; what is left over from a whole gem is kept for the next creature. The chance that a creature is an elite is 1 in 12 for everybody. |
| Medals | Each medal in a stat's game adds 2% to that stat's level everywhere. |
| Potions | Three pockets. A potion costs 1 breath, and 6 s pass before the next one (see §10). |

## 4. Weapons, skills and creatures

Rebuilt in N1 (Daniel's playtest: "too easy, and it feels forced"). There are no locks: no creature is ever immune until you make the "right" move. A move is good when it pays off at that moment. See §9 for the simulator that tuned these numbers.

**Breath** is the miner's one fighting resource: 5 brass pips on his card.
- **What it costs:** a guard 1 pip, a heavy 2, a skill 1-3 (the dots under its icon), the potion 1.
- **Refills:** 0.62 a second, after a 0.45 s pause from the last spend.
- **Gives breath back:** a perfect parry (+1) and a perfect strike (+0.2 for the Pickaxe, +0.33 for the Warhammer, +0.1 for the Daggers).
- **When you run out:** the action fails with "Out of breath!" and the pips shake red.

**Sequences**
- **Chain:** every strike adds 1 to the chain (a perfect Pickaxe strike adds 2), up to 10. It shows on the strike pad. It fades 2.5 s after your last strike. A heavy spends it; a block or a hit taken breaks it.
- **Finisher:** a heavy at chain 3 or more (the badge turns gold). The Pickaxe swings ×(1 + 0.1 × chain); other weapons ×1.5.
- **Counter:** the first strike after a block (within 0.8 s) or a perfect parry (within the creature's stun) always crits and hits ×1.6.

**Weapons.** All three are balanced against each other (§9). What sets them apart is the decision each one asks for, not ring speed.

| Weapon | Damage | Cycle | Heavy (hold) | Its decision |
|---|---|---|---|---|
| Pickaxe | 105 | 0.6 s | ×2.6 (0.6 s) | Keep the chain alive (perfect strikes add 2), then spend it on a finisher at the right moment. Also mines faster. |
| Warhammer | 160 | 1.0 s | ×2.8 (0.8 s) | Each hit adds Stagger: tap 14%, crit 22%, counter 30% (half on guardians, ¾ on elites; Ground Slam +40%). The bar never stuns on its own. A heavy **breaks** it: a stun of 0.3 + 1.5 × the bar's fill. At a full bar it **Shatters**: a 2 s stun, ×1.5 damage, and it bites the stone hide ×3. Guardians reel half as long. The heavy cleaves 35% into the creature behind. |
| Twin Daggers | 54 | 0.3 s | ×2 (0.45 s) | Every hit adds a Cut (2 on a crit), up to 24. With Venom, it adds Venom stacks instead, up to 30. A heavy **bursts** them all (Rupture): 1.3 × damage per Cut, or 4 × power per Venom stack, ×1.5 as a finisher. 30% sprays onto every creature within reach. Cuts fade 6 s after the last one. Venom ticks until you burst it: burst now, or keep stacking? |
| Bomb Satchel (Slice B) | 170 | 0.72 s | throw | a charge blows 2 s after it's planted |

- **Power** (for Venom, reactions and Rupture's Venom part): 10 × 1.05^Strength × hones × relics, the same for every weapon. Venom deals 0.7 × power per stack per second, and never scales with the creature's size, so it doesn't melt guardians.
- **Element reaction:** Venom + Shock (3+ of each) on one creature makes a **Blight Burst** whenever a heavy, Detonate or the next stack sets it off: (Venom + Shock) × 4 × power, and half of it to up to 3 creatures nearby. It clears both stacks.
- **Hones:** +12% damage each, up to 10. A hone costs 20 × 1.55^level Copper, plus 4 × (level − 3) Silver from the 5th hone on.

**Skills**

| Skill | Breath | Cooldown | Effect | Where from |
|---|---|---|---|---|
| Ground Slam | 2 | 8 s | Whatever a creature is doing stops: a wind-up, a call, a brace, the King's digging. It stands open for 1.3 s (a guardian 0.6 s). Only 1× a strike to each; +40% Stagger (half on a guardian). | Gold in Pickaxe Strike |
| Smoke Step | 1 | 6 s | Vanish and hop back. A blow that lands in the smoke is a perfect dodge and resets every cooldown. | Gold in Cart Run |
| Rock Shield | 2 | 10 s | For 6 s a blow does a quarter of its harm and doesn't break your chain or your heavy. A blow you let through, with no guard up, throws one stone back: 24 × power × the strength of that blow. | Gold in Beam Brace |
| Detonate | 2 | 5 s | Blows every charge now, 30% harder. With no charges, a blast in front of you. It sets off reactions. | the Burrow King, the first time |
| Spark Chain (Slice B) | 2 | 9 s | Lightning through up to 4 creatures: 1.8× damage and 3 element stacks each. | the Prism Golem |
| Second Wind (Slice B) | 2 | 22 s | Heal 35% and strike 30% faster for 5 s. | elites |

**Creatures.** A creature's next move shows over its head as soon as it picks it (its **intent**): an icon, plus how hard it will hit, in red for a heavy blow. In a pack, only the creature whose turn it is shows the number; the others show just the icon.

HP grows ×1.3 a floor, and from floor 3 another ×1.1 a floor. Damage grows ×1.12 a floor, and from floor 3 another ×1.03. New moves arrive with depth (the "From" floors below).

| | Floor 1 | Floor 2 | Floor 3 | Floor 4 | Floor 5 |
|---|---|---|---|---|---|
| Tunnel Rat: HP / damage | 2,600 / 135 | 3,380 / 151 | 4,830 / 174 | 6,910 / 201 | 9,880 / 232 |
| Mole Brute: HP / damage | 5,200 / 135 | 6,760 / 151 | 9,670 / 174 | 13,820 / 201 | 19,770 / 232 |

- **Tunnel Rat**
  - **Bite:** 0.58 s wind-up.
  - **Double bite:** from floor 2.
  - **Pounce:** from floor 3. A heavy leap, ×1.7, with a 0.95 s crouch. A block only halves it. Afterwards the rat is stuck **open** for 1 s.
  - **Squeak:** from floor 3. A 2.2 s call for help. 35% of its HP in damage, any heavy, or Ground Slam hushes it. Otherwise another rat climbs out. At most 2 calls a fight.
  - **Packs:** rats come alone or in packs of 2 or 3. In a pack, each rat has ×0.65 HP (pair) or ×0.55 HP (trio), and so does a rat its squeak brings. Pack rats take turns: the next attacks 0.7 s after the last blow (the attack token).
- **Mole Brute**
  - **Stone hide:** plates worth 40% of its HP. While the hide holds, blows deal 60%. The hide wears down with every blow, at a rate set by the kind of blow and by the weapon's bite (Pickaxe 1.3, Warhammer 1.6, Daggers 0.6). Venom, Rupture and reactions slip between the plates, and a stunned Brute can't brace its hide.
  - **When the hide cracks** it rages: a 0.7 s stun, then wind-ups ×0.75, gaps ×0.6, and a three-hit flurry. *When* to crack it is the decision.
  - **Moves:** a swipe; a pound (×1.9, open 1.2 s afterwards); from floor 3 a **brace** (2 s). Against a brace, a strike glances off (×0.3) and it swipes back fast, while a heavy breaks through (a 1.4 s stun). While braced, its hide regrows 7% a second.
  - **How often:** 25% of encounters on floor 2, 42% from floor 3.
- **Elites:** ×1.5 HP (Brutes ×1.2), ×1.15 damage (Brutes ×1.1), 10% quicker wind-ups and 15% shorter gaps, and one affix:
  - **Shielded:** a barrier of 25% of its HP. Never on a Brute, which already has its hide.
  - **Swift:** wind-ups ×0.8, gaps ×0.7, and it walks faster.
  - **Splitting:** when it dies it splits into two halves, each with 15% of its HP.
  - **The first elite** (the 3rd creature you meet) is always a lone Shielded rat.
- **Burrow King** (floor 5): **65,000 HP** and **180 damage**, fixed. His moves are a swipe, a double swipe and a pound (×2, open 1.1 s). From his second phase he also braces (a heavy breaks it, and while braced he heals 1.2% a second). At 55% and 25% HP he digs down, two rats (×0.6 HP) climb out, and he erupts under you behind a red ring. Parry the eruption and he reels for 2.2 s.
- **Perfect parry:** the creature reels open: 1.1 s for a rat, 1.5 s for a Brute, 1.2 s for the King, plus half of the move's own open time.
- **Gems from a kill:** the creature's base (rat 1, Brute 3, King 20) × (1 + 0.35 × (floor − 1)), ×5 for an elite, × loot.
- **Away:** the rigs work on at half speed for two hours and at a quarter from then to the eighth hour: a lunch break is worth half an hour, a night two and a half. It lies in the ore cart by the lift, which shows how full it is; the miner says what came in.
- **Fights per floor:** one encounter at a time, woken by noise from hand swings, Power taps and rigs (also while you're away).

## 5. Relics

Each relic's number by label. Common, Rare, Epic, Legendary, Mythic and Celestial are stronger versions of the same relic; the Cursed version is about 3× Common with a curse. Legendary, Mythic and Celestial also add the extra lines shown in the relic's card.

| Relic | What the number is | Common | Rare | Epic | Legendary | Mythic | Celestial | Cursed |
|---|---|---|---|---|---|---|---|---|
| Toad in a Jar | Venom stacks per strike | 1 | 1.5 | 2 | 2.5 | 3 | 3.5 | 3 |
| Tally Stick | every Nth strike doubles the stacks | 10 | 9 | 8 | 7 | 6 | 5 | 4 |
| Old Puffball | % of Venom that jumps on a kill | 100 | 130 | 160 | 200 | 240 | 300 | 300 |
| Tuning Fork | % wider parry window | 50 | 65 | 80 | 100 | 120 | 150 | 150 |
| Foreman's Handbell | % strength of the free skill | 60 | 75 | 90 | 110 | 130 | 160 | 180 |
| Brass Ear Trumpet | % more on free casts (which crit) | 10 | 20 | 35 | 50 | 75 | 100 | 150 |
| Penitent's Shackle | % damage per Cursed relic carried | 30 | 40 | 50 | 65 | 80 | 100 | 90 |
| Shaving Mirror | % strength of the copied relic | 60 | 70 | 80 | 100 | 115 | 135 | 200 |
| Coal-Dust Hourglass | seconds of half-speed rings | 5 | 6 | 7 | 8 | 10 | 12 | 15 |
| Gold Tooth | % stronger crits per Epic+ or Cursed relic | 20 | 25 | 30 | 40 | 50 | 65 | 60 |
| Canary in a Cage | % more from a quiet floor's rigs | 50 | 65 | 80 | 100 | 125 | 160 | 150 |
| Rusty Oil Can | minutes of double pay for assisting rigs | 2 | 2.5 | 3 | 4 | 5 | 7 | 6 |

**Drop table (every elite, guardian and ask roll; the same odds on every floor):** Common 55%, Rare 26%, Epic 11%, Cursed 3%, Broken 2.5%, Legendary 2%, Mythic 0.5%. Celestial never drops directly: it comes from forging 3 Broken pieces (Legendary or Mythic, with a small chance of Celestial) or from a 1% roll on a guardian kill.

**Curses (one per Cursed relic):** Glass Bones (every hit that lands takes 40% of your max HP), Severed Guard (no guard or parry), Bankrupt Hands (no rig income while carried), Restless Dark (creatures wake 3× faster, always in groups), Doom Pact (losing a fight also destroys a Vault relic), Shatter (1 in 15 after each fight that it breaks), Glutton (takes 2 belt slots), Bound (can't go back to the Vault until 10 wins in a row).

**Belt:** 5 slots. Losing a fight destroys everything on the belt; the Vault is safe.

## 6. Training

| | Pickaxe Strike | Cart Run | Ore Sort | Beam Brace |
|---|---|---|---|---|
| Raises | Strength: every blow in a fight, ×1.05 a level | Agility: the coins of every blow at the rock, ×1.04 a level | Appraisal: the gems of beaten creatures, ×1.05 a level | Endurance: health, ×1.07 a level |
| XP a minute (a decent player) | 310 | 315 | 325 | 300-330 |
| Bronze / Silver / Gold | 15 / 35 / 60 hits | 200 / 500 / 800 m | 15 / 50 / 120 | 25 / 70 / 150 points |
| Gold teaches | Ground Slam | Smoke Step | the eye: tap a waiting elite and the miner says which relic it carries | Rock Shield |
| Opens by itself on | floor 1 | floor 2 | floor 5 | floor 3 |

- **Beam Brace** (since 2026-12-24 without a ring): cracks open in the rock and grow; one that bursts ends the run. He has four beams, each stays up 4.6 s. Points: 1 for a crack, 3 for two on one beam, 6 for three, 10 for four. The first two open close together right at the start; after that 0.8 new cracks a second, 0.045 more every second, at most 4.5; a crack takes 6.2 s to burst at the start and never less than 3.6 s; every 9 to 13 s (first after 15 s) the mountain pushes and 3 to 5 open at once. XP is 1.5 a point, so the numbers on the board go together. Measured with bots (median points): someone slow who covers one crack at a time 40, a beginner about 55, a decent player 143, one who waits for three 152, a very good one about 180, and someone very fast who covers every crack the moment it opens only 39: speed alone doesn't do it, joining cracks does.
- **Why these four, and why they never run out** (Daniel, 24 December 2026: nobody wants to walk ever faster). Speed, chances and time windows end, so none of them is trained any more; every blow, every dig, every gem and every bit of health is worth a share more with each level, as creatures grow by a share with each floor. Endurance rises faster than Strength, or it would never be the right choice (a harder blow also ends the fight sooner); Agility rises slower, or his hands would leave the rigs behind. Three designers and two judges who had not seen the game worked on it.
- XP for the next level: 36 × 1.17^level up to Lv 20 (832), and from there the same 832 for ever. Part of a level counts, so every run moves the number. A decent player makes about 300 XP a minute: after 10 good runs Lv 17 (hit ×2.3, health ×3.2, dig ×2, gems ×2.3), after 100 about Lv 50 (×11, ×29, ×7, ×11); from Lv 20 on every run adds the same share, about 1.5 to 2.5%.
- Medals are for the pride of it. The gates of before (no level past 10, 20 and 30 without Bronze, Silver and Gold) and the hidden +2% a medal are gone: whoever couldn't win Gold got nothing for any later run.
- The first dig after a run of Cart Run that moved the number shows it ("More coins!").
- An older save is taken over once (`oldTrain`): whatever its levels gave in a fight, at the rock, in gems and in health, it has at least that now. What was trained when training still sold coins stays in `M.tc` and `M.tr`, the drills' old extra for hand digging in `M.tp`.
- An elite's relic is rolled when it wakes (the odds of §5), and a lost fight leaves it there: with the eye you can go up, hang other relics, brew, or leave it.

## 7. The Forge (gems and ore)

| What | What it brings | Price |
|---|---|---|
| Better drills (tap the anvil or the tag beside it) | all coins +60% a level (his own digging follows the rigs) | gems 12, 14, 16, 18, 21, 24 ... (15% more each time, so that Appraisal always has something to pay for), and 100, 200, 300 ... of every ore he has reached so far; the very first one costs gems only |
| Sharpen the weapon in his hand, up to ten times | +12% a hit | copper 50, 100, 150 ...; silver from the fifth time on; crystal from the eighth |
| Warhammer, Twin Daggers | another way to fight | 30 gems and 140 copper; 40 gems and 100 copper |

- Ore is the brake on purpose: it comes from the rigs, so better drills, a sharper weapon and a second weapon want the same crates, and he has to choose.
- What a tag says: what a tap does, the number before and after, the price. Warm paper means he can have it now, grey paper not yet, and exactly what is missing is red. It is the same on every tag in the game; a button in the mine is green when he can pay and otherwise fills up from the left as the coins come in.
- An old save got steel for every gem it had spent on the four boards of before, never less income than it had (`oldForge`).

## 8. Town asks

One at a time, 90 seconds apart, never on a timer.

| Who | Asks | Reward |
|---|---|---|
| The smith | 60 Copper (once you own a second weapon) | the three kit plates on the rack: a whole kit saved, and put on in one tap |
| The lift man | win a fight on floor 2 (after the first fight) | one relic roll, as an elite's |

## The fights in the mine since 25 December 2026 (the live combat)

`node v2/tools/fightsim.js` plays the real fights with bots that press the game's own buttons: 24 fights a cell (the King 60), Pickaxe, with what a player usually has on that floor: a weapon sharpened as far as he can pay for it, two Powers, a bottle, a relic or two. How often he wins, how long it takes, how much health is left. The curve is `FHD` in `v2/index.html`. **Sections 4, 5, 9 and 10 below describe the old standing fights and are history.**

| Fight | newbie | weak | average | good |
|---|---|---|---|---|
| first rat | 100% · 4 s · 97% left | 100% · 4 s · 100% left | 100% · 3 s · 100% left | 100% · 3 s · 100% left |
| F2 one rat | 100% · 6 s · 85% left | 100% · 6 s · 89% left | 100% · 6 s · 95% left | 100% · 6 s · 97% left |
| F2 two rats | 100% · 12 s · 76% left | 100% · 11 s · 79% left | 100% · 10 s · 91% left | 100% · 10 s · 94% left |
| F2 mole | 96% · 17 s · 67% left | 100% · 17 s · 75% left | 100% · 17 s · 87% left | 100% · 16 s · 97% left |
| F3 two rats | 100% · 12 s · 67% left | 100% · 12 s · 77% left | 100% · 12 s · 84% left | 100% · 11 s · 97% left |
| F3 three rats | 96% · 13 s · 69% left | 100% · 13 s · 73% left | 100% · 13 s · 85% left | 100% · 12 s · 83% left |
| F3 mole | 88% · 19 s · 51% left | 83% · 18 s · 66% left | 100% · 18 s · 80% left | 100% · 18 s · 94% left |
| F3 elite rat | 83% · 18 s · 48% left | 100% · 17 s · 75% left | 100% · 17 s · 82% left | 100% · 15 s · 94% left |
| F4 three rats | 88% · 12 s · 65% left | 100% · 12 s · 67% left | 100% · 11 s · 80% left | 100% · 11 s · 95% left |
| F4 mole | 83% · 15 s · 65% left | 100% · 15 s · 63% left | 100% · 14 s · 89% left | 100% · 14 s · 95% left |
| F5 KING first try | 0% | 2% · 51 s · 30% left | 35% · 51 s · 51% left | 95% · 50 s · 72% left |
| F5 KING prepared | 2% · 36 s · 36% left | 23% · 36 s · 33% left | 78% · 35 s · 61% left | 100% · 36 s · 79% left |
| F6 three rats | 79% · 14 s · 44% left | 88% · 14 s · 64% left | 96% · 14 s · 73% left | 100% · 12 s · 91% left |
| F6 mole | 54% · 19 s · 54% left | 88% · 19 s · 65% left | 100% · 18 s · 80% left | 100% · 17 s · 90% left |
| F8 three rats | 67% · 13 s · 52% left | 88% · 12 s · 68% left | 100% · 13 s · 79% left | 100% · 13 s · 94% left |
| F8 mole | 29% · 20 s · 33% left | 88% · 18 s · 76% left | 96% · 18 s · 68% left | 100% · 18 s · 90% left |
| F10 three rats | 63% · 12 s · 61% left | 83% · 12 s · 70% left | 96% · 12 s · 80% left | 100% · 12 s · 87% left |
| F10 mole | 58% · 18 s · 50% left | 71% · 18 s · 47% left | 92% · 17 s · 69% left | 100% · 16 s · 86% left |
| F3 Pack Rat | 100% · 6 s · 83% left | 100% · 6 s · 88% left | 100% · 5 s · 95% left | 100% · 5 s · 99% left |
| F3 Tub Mole | 100% · 13 s · 69% left | 100% · 12 s · 77% left | 100% · 12 s · 86% left | 100% · 12 s · 98% left |
| F3 Mole Brute, rat | 63% · 19 s · 54% left | 83% · 19 s · 61% left | 100% · 18 s · 81% left | 100% · 17 s · 90% left |
| F4 Mole Brute, Cheese Rat | 75% · 20 s · 59% left | 100% · 18 s · 66% left | 100% · 18 s · 77% left | 100% · 18 s · 85% left |
| F4 Tub Mole, Pack Rat | 92% · 16 s · 64% left | 100% · 14 s · 78% left | 100% · 14 s · 86% left | 100% · 13 s · 92% left |
| F4 Pack Rat, 2 rats | 92% · 12 s · 68% left | 100% · 12 s · 77% left | 100% · 12 s · 85% left | 100% · 9 s · 91% left |
| F4 Mole Brute, 2 rats | 21% · 18 s · 30% left | 71% · 17 s · 49% left | 88% · 17 s · 71% left | 96% · 16 s · 85% left |
| F5 2 rats, Cheese Rat | 100% · 13 s · 71% left | 96% · 12 s · 76% left | 100% · 13 s · 76% left | 100% · 13 s · 77% left |
| F5 Tub Mole, 2 rats | 58% · 16 s · 55% left | 75% · 17 s · 64% left | 100% · 16 s · 68% left | 100% · 16 s · 77% left |
| F6 Mole Brute, Tub Mole | 29% · 26 s · 29% left | 46% · 25 s · 60% left | 88% · 24 s · 75% left | 100% · 24 s · 78% left |
| F6 Mole Brute, rat, Cheese Rat | 25% · 22 s · 44% left | 58% · 21 s · 63% left | 88% · 25 s · 60% left | 100% · 24 s · 85% left |
| F7 Tub Mole, Cheese Rat | 79% · 19 s · 58% left | 92% · 18 s · 66% left | 100% · 20 s · 79% left | 100% · 17 s · 84% left |
| F7 Tub Mole, Pack Rat, rat | 25% · 18 s · 44% left | 79% · 19 s · 60% left | 100% · 18 s · 68% left | 100% · 18 s · 88% left |
| F8 Mole Brute, Pack Rat, rat | 21% · 21 s · 34% left | 54% · 21 s · 46% left | 83% · 21 s · 78% left | 100% · 21 s · 82% left |
| F8 Mole Brute, rat, Cheese Rat | 33% · 22 s · 56% left | 67% · 22 s · 55% left | 92% · 22 s · 67% left | 100% · 21 s · 80% left |
| F9 Tub Mole, Cheese Rat, rat | 42% · 19 s · 42% left | 75% · 20 s · 61% left | 88% · 20 s · 60% left | 100% · 17 s · 82% left |
| F9 Mole Brute, Tub Mole, Cheese Rat | 4% · 27 s · 66% left | 33% · 28 s · 40% left | 75% · 27 s · 56% left | 92% · 26 s · 79% left |
| F10 Tub Mole, Pack Rat, Cheese Rat | 63% · 20 s · 41% left | 83% · 19 s · 49% left | 88% · 20 s · 79% left | 100% · 18 s · 85% left |
| F10 Mole Brute, Tub Mole, Pack Rat | 0% | 42% · 24 s · 50% left | 67% · 25 s · 68% left | 88% · 24 s · 78% left |
| F10 Pack Rat, 2 rats | 63% · 13 s · 58% left | 71% · 12 s · 64% left | 100% · 12 s · 74% left | 100% · 12 s · 93% left |
| Fight | newbie | weak | average | good |
| F5 Shiver Mole | 88% · 12 s · 64% left | 75% · 11 s · 72% left | 100% · 11 s · 93% left | 100% · 10 s · 100% left |
| F6 Shiver Mole, 2 rats | 79% · 17 s · 43% left | 58% · 17 s · 53% left | 100% · 17 s · 71% left | 100% · 16 s · 80% left |
| F7 Shiver Mole, Mole Brute | 17% · 24 s · 81% left | 71% · 24 s · 59% left | 88% · 24 s · 57% left | 100% · 23 s · 85% left |
| F8 Shiver Mole, Cheese Rat | 71% · 16 s · 50% left | 96% · 18 s · 66% left | 100% · 18 s · 78% left | 100% · 17 s · 82% left |
| F9 Shiver Mole, 2 rats | 13% · 16 s · 29% left | 67% · 16 s · 40% left | 92% · 15 s · 68% left | 100% · 15 s · 79% left |
| F10 Shiver Mole, Mole Brute | 13% · 22 s · 47% left | 46% · 22 s · 54% left | 92% · 23 s · 65% left | 100% · 21 s · 88% left |

The same fights with one part missing at a time. "Bare" is the pickaxe and the roll with the same stats: enough at the beginning, nearly always too little from floor 8 on, whatever the stats.

| One part missing | newbie | weak | average | good |
|---|---|---|---|---|
| F4 Mole Brute, 2 rats, no relic | 42% · 19 s · 28% left | 50% · 20 s · 51% left | 83% · 22 s · 57% left | 100% · 19 s · 82% left |
| F4 Mole Brute, 2 rats, no bottle | 29% · 17 s · 32% left | 63% · 16 s · 35% left | 83% · 17 s · 53% left | 100% · 16 s · 82% left |
| F4 Mole Brute, 2 rats, no powers | 13% · 22 s · 48% left | 42% · 22 s · 41% left | 96% · 21 s · 61% left | 100% · 20 s · 82% left |
| F4 Mole Brute, 2 rats, bare | 0% | 4% · 28 s · 10% left | 54% · 27 s · 58% left | 96% · 28 s · 77% left |
| F6 Mole Brute, Tub Mole, no relic | 0% | 33% · 28 s · 37% left | 83% · 28 s · 60% left | 100% · 28 s · 87% left |
| F6 Mole Brute, Tub Mole, no bottle | 8% · 25 s · 14% left | 38% · 25 s · 57% left | 75% · 25 s · 64% left | 100% · 24 s · 65% left |
| F6 Mole Brute, Tub Mole, no powers | 4% · 28 s · 84% left | 29% · 30 s · 36% left | 88% · 29 s · 53% left | 100% · 27 s · 73% left |
| F6 Mole Brute, Tub Mole, bare | 0% | 4% · 34 s · 100% left | 33% · 40 s · 29% left | 100% · 38 s · 62% left |
| F7 Tub Mole, Pack Rat, rat, no relic | 13% · 23 s · 39% left | 67% · 21 s · 50% left | 67% · 23 s · 56% left | 100% · 23 s · 72% left |
| F7 Tub Mole, Pack Rat, rat, no bottle | 21% · 20 s · 33% left | 54% · 19 s · 41% left | 96% · 18 s · 65% left | 92% · 18 s · 70% left |
| F7 Tub Mole, Pack Rat, rat, no powers | 29% · 22 s · 42% left | 71% · 22 s · 55% left | 88% · 22 s · 69% left | 100% · 21 s · 86% left |
| F7 Tub Mole, Pack Rat, rat, bare | 4% · 34 s · 9% left | 8% · 27 s · 19% left | 46% · 29 s · 39% left | 96% · 28 s · 72% left |
| F8 Mole Brute, Pack Rat, rat, no relic | 4% · 25 s · 52% left | 25% · 24 s · 53% left | 50% · 27 s · 41% left | 96% · 25 s · 79% left |
| F8 Mole Brute, Pack Rat, rat, no bottle | 13% · 21 s · 52% left | 50% · 21 s · 51% left | 88% · 21 s · 51% left | 96% · 20 s · 88% left |
| F8 Mole Brute, Pack Rat, rat, no powers | 13% · 26 s · 32% left | 33% · 25 s · 53% left | 67% · 25 s · 57% left | 100% · 25 s · 76% left |
| F8 Mole Brute, Pack Rat, rat, bare | 0% | 0% | 17% · 35 s · 20% left | 79% · 36 s · 57% left |
| F9 Mole Brute, Tub Mole, Cheese Rat, no relic | 0% | 0% | 46% · 35 s · 58% left | 88% · 34 s · 65% left |
| F9 Mole Brute, Tub Mole, Cheese Rat, no bottle | 0% | 17% · 29 s · 46% left | 58% · 28 s · 57% left | 83% · 26 s · 72% left |
| F9 Mole Brute, Tub Mole, Cheese Rat, no powers | 0% | 13% · 37 s · 36% left | 54% · 39 s · 61% left | – |
| F9 Mole Brute, Tub Mole, Cheese Rat, bare | 0% | 0% | 4% · 55 s · 18% left | – |
| F10 Mole Brute, Tub Mole, Pack Rat, no relic | 0% | 13% · 32 s · 17% left | 38% · 30 s · 60% left | – |
| F10 Mole Brute, Tub Mole, Pack Rat, no bottle | 4% · 21 s · 32% left | 21% · 24 s · 38% left | 50% · 26 s · 59% left | – |
| F10 Mole Brute, Tub Mole, Pack Rat, no powers | 4% · 31 s · 73% left | 17% · 30 s · 40% left | 33% · 33 s · 70% left | – |
| F10 Mole Brute, Tub Mole, Pack Rat, bare | 0% | 0% | 21% · 46 s · 48% left | – |
| F7 Shiver Mole, Mole Brute, no relic | 4% · 32 s · 36% left | 8% · 29 s · 15% left | 46% · 29 s · 57% left | 96% · 27 s · 80% left |
| F7 Shiver Mole, Mole Brute, no bottle | 8% · 25 s · 52% left | 29% · 22 s · 49% left | 58% · 24 s · 56% left | 96% · 23 s · 71% left |
| F7 Shiver Mole, Mole Brute, no powers | 8% · 26 s · 61% left | 33% · 29 s · 48% left | 88% · 27 s · 60% left | 92% · 26 s · 78% left |
| F7 Shiver Mole, Mole Brute, bare | 0% | 0% | 21% · 36 s · 40% left | 79% · 37 s · 60% left |

The healer, 60 fights a cell: somebody who minds it (strikes the wheel back, goes for the rat, stops an eater) against somebody who pays no attention to it (`IGN=1`). Won by newbie, weak, average, good:

| Fight | minds it | ignores it |
|---|---|---|
| F6 Mole Brute, rat, Cheese Rat | 42 72 87 100 | 25 72 93 100 |
| F4 Mole Brute, Cheese Rat, bare | 5 17 82 98 | 5 33 57 95 |
| F6 Mole Brute, rat, Cheese Rat, bare | 0 0 25 85 | 0 0 15 57 |

So with the pickaxe and the roll alone the rat asks for an answer: a player who has the skill to give one loses about a quarter of his fights more if he doesn't. With two Powers, a bottle and relics the fight is over before the cheese counts: the build is one of the answers. A mouthful gives back about half of a rat and two fifths of a Mole Brute (80 and 240 health at the base numbers, 55 and 150 before); that is what one sees, the wins hardly move with it, because whoever eats does not strike.

The King's goals (`docs/V2_NEXT.md`, Part 4) are about 40 of 100 for the average player on the first try and 65 prepared. He is at about 35 and 78, and gets his last tuning with Part 4.

## 9. Fight simulator (N1)

`v2/tools/fightsim.js` runs fights in the game's own code, 60 steps a second of fight time, many at once. Run `node v2/tools/fightsim.js` (or add a filter such as `King`).

**The bot plays like a person would.** It strikes on the ring, guards telegraphed blows, and spends breath when a heavy pays off: the Pickaxe's chain, the Warhammer's full bar, the Daggers' stacks, a brace, a squeak, an open creature. It casts skills when they help. Four bot skill levels:
- **Masher:** never guards.
- **Casual:** guards 55% of blows, a quarter of them perfectly.
- **Good:** guards 85%, half perfectly.
- **Pro:** guards 95%, three quarters perfectly.

**Miner stats** (Strength / Agility / Appraisal / Endurance): new 0/0/0/0, early 3/2/1/2, mid 6/4/2/5, late 10/6/4/8. Each row is 16 fights, or 40 for a careful player against the King, so a row can swing about ±10% between runs. Measured again on 23 Dec 2026, with the new Ground Slam, Rock Shield and Lightning.

**Pockets and spells (N4):** unless a row says otherwise, the miner carries one Tonic (25%) and no spells. The last column is the average number of potions drunk and spells cast per fight.

**Targets**
- **The first fights** are medium-easy, never trivial: a careless player ends a lone-rat fight with about 60% HP, and a masher barely wins.
- **Floor 3:** packs and Brutes are real fights. A masher loses, a careless player wins most, and a careful one wins them all.
- **Elites** are an optional risk: a careless player wins about a third to half, a careful one nearly always.
- **The Burrow King** is a wall for a careless miner. For a careful one with one Tonic, no relics and no Rock Shield he is a coin toss at best (15-65%). Preparation (three potions, two spells or the Rock Shield) lifts that to 45-95%. With a relic build a careful player wins nearly every time in 45-70 s, and a careless one now and then with the defensive Bell Wall.
- **Weapons** are close, and no fight needs a particular one.

**Dummy test.** On a training dummy that never hurts (floor 2, mid stats, 2 hones, careful bot), the three weapons deal about the same damage: about 100 a second on a lone target and 80-90 in a pack.

| Encounter | Miner | Loadout | Bot | Won | Time (won) | HP left (won) | Sips / casts |
|---|---|---|---|---|---|---|---|
| F2 first fight (tutorial) | new | bare Pickaxe | casual | 100% | 9 s | 86% | 0.0 / 0.0 |
| F2 rat | new | bare Pickaxe | masher | 88% | 13 s | 31% | 0.8 / 0.0 |
| F2 rat | new | bare Pickaxe | casual | 100% | 9 s | 62% | 0.1 / 0.0 |
| F2 2 rats | new | bare Pickaxe | casual | 94% | 12 s | 50% | 0.6 / 0.0 |
| F2 Brute | new | bare Pickaxe | casual | 81% | 19 s | 33% | 0.6 / 0.0 |
| F2 Brute | new | bare Pickaxe | good | 100% | 12 s | 78% | 0.0 / 0.0 |
| F2 first elite (shielded rat) | new | bare Pickaxe | casual | 63% | 17 s | 43% | 0.7 / 0.0 |
| F3 3 rats | early | Pickaxe+1 hone+Slam | masher | 13% | 17 s | 36% | 1.0 / 0.0 |
| F3 3 rats | early | Pickaxe+1 hone+Slam | casual | 75% | 17 s | 39% | 0.7 / 0.0 |
| F3 3 rats | early | Warhammer+1 hone+Slam | casual | 100% | 15 s | 52% | 0.3 / 0.0 |
| F3 3 rats | early | Daggers (Cuts)+1 hone+Slam | casual | 81% | 19 s | 22% | 0.8 / 0.0 |
| F3 3 rats | early | Pickaxe+1 hone+Slam | good | 100% | 13 s | 66% | 0.0 / 0.0 |
| F3 Brute | early | Pickaxe+1 hone+Slam | casual | 75% | 20 s | 32% | 0.8 / 0.0 |
| F3 Brute | early | Warhammer+1 hone+Slam | casual | 94% | 16 s | 55% | 0.3 / 0.0 |
| F3 Brute | early | Daggers (Cuts)+1 hone+Slam | casual | 100% | 18 s | 52% | 0.5 / 0.0 |
| F3 elite Swift rat + rat | early | Pickaxe+1 hone+Slam | casual | 56% | 21 s | 31% | 0.8 / 0.0 |
| F3 elite Splitting Brute | early | Pickaxe+1 hone+Slam | casual | 31% | 32 s | 26% | 1.0 / 0.0 |
| F3 elite Splitting Brute | early | Pickaxe+1 hone+Slam | good | 100% | 25 s | 61% | 0.3 / 0.0 |
| F4 3 rats | mid | Daggers+Venom+2 hones+Slam | casual | 94% | 19 s | 51% | 0.6 / 0.0 |
| F4 Brute | mid | Warhammer+2 hones+Slam | casual | 100% | 17 s | 62% | 0.2 / 0.0 |
| F4 elite Splitting rat + rat | mid | Pickaxe+2 hones+Slam | casual | 88% | 29 s | 29% | 0.9 / 0.0 |
| F4 elite Splitting rat + rat | mid | Pickaxe+2 hones+Slam | good | 100% | 22 s | 52% | 0.2 / 0.0 |
| King | late | Pickaxe+3 hones+Slam, no relics | casual | 0% | - | - | 1.0 / 0.0 |
| King | late | Pickaxe+3 hones+Slam, no relics | good | 33% | 65 s | 25% | 1.0 / 0.0 |
| King | late | Warhammer+3 hones+Slam, no relics | good | 45% | 79 s | 20% | 1.0 / 0.0 |
| King | late | Daggers (Cuts)+3 hones+Slam, no relics | good | 55% | 62 s | 26% | 1.0 / 0.0 |
| King | late | Daggers+Venom+3 hones+Slam, no relics | good | 65% | 64 s | 22% | 1.0 / 0.0 |
| King | late | A: Pickaxe 4 hones, Slam+Shield, Toad+Fork+Tooth | casual | 0% | - | - | 1.0 / 0.0 |
| King | late | A: Pickaxe 4 hones, Slam+Shield, Toad+Fork+Tooth | good | 95% | 56 s | 43% | 0.7 / 0.0 |
| King | late | Bell Wall: Warhammer 4 hones, Shield+Slam, Fork+Bell+Trumpet | casual | 30% | 76 s | 33% | 1.0 / 0.0 |
| King | late | Bell Wall: Warhammer 4 hones, Shield+Slam, Fork+Bell+Trumpet | good | 100% | 69 s | 50% | 0.3 / 0.0 |
| King | late | Plague: Daggers+Venom 4 hones, Smoke+Slam, Toad+Tally+Puffball | casual | 10% | 51 s | 29% | 1.0 / 0.0 |
| King | late | Plague: Daggers+Venom 4 hones, Smoke+Slam, Toad+Tally+Puffball | good | 88% | 51 s | 37% | 0.8 / 0.0 |
| F2 Brute | new | bare Pickaxe, empty pockets | casual | 56% | 18 s | 53% | 0.0 / 0.0 |
| F2 Brute | new | bare Pickaxe, 3 Tonics | casual | 81% | 20 s | 43% | 1.1 / 0.0 |
| F4 3 rats | mid | Daggers+Venom h2+Slam, Venom Cloud+Fireball | casual | 94% | 17 s | 53% | 0.5 / 2.9 |
| F4 elite Splitting rat + rat | mid | Pickaxe h2+Slam, Fireball | casual | 56% | 29 s | 26% | 0.9 / 3.1 |
| King | late | Pickaxe+3 hones+Slam, 3 Tonics | casual | 0% | - | - | 2.9 / 0.0 |
| King | late | Pickaxe+3 hones+Slam, 3 Tonics | good | 80% | 71 s | 35% | 2.6 / 0.0 |
| King | late | Pickaxe+3 hones+Slam, Berserker+Stoneskin+Tonic | casual | 0% | - | - | 3.0 / 0.0 |
| King | late | Pickaxe+3 hones+Slam, Berserker+Stoneskin+Tonic | good | 70% | 60 s | 33% | 2.8 / 0.0 |
| King | late | Warhammer+3 hones+Slam, 3 Tonics | good | 88% | 81 s | 38% | 2.5 / 0.0 |
| King | late | Warhammer+3 hones+Slam, Berserker+Stoneskin+Tonic | good | 70% | 68 s | 32% | 2.9 / 0.0 |
| King | late | Daggers+Venom+3 hones+Slam, 3 Tonics | good | 93% | 65 s | 42% | 2.3 / 0.0 |
| King | late | Daggers+Venom+3 hones+Slam, Berserker+Stoneskin+Tonic | good | 73% | 57 s | 37% | 2.9 / 0.0 |
| King | late | Pickaxe+3 hones+Slam, Fireball+Stone Wall | casual | 0% | - | - | 1.0 / 4.0 |
| King | late | Pickaxe+3 hones+Slam, Fireball+Stone Wall | good | 45% | 62 s | 36% | 0.9 / 8.3 |
| King | late | Pickaxe+3 hones+Slam, all brews and spells | good | 78% | 57 s | 34% | 2.8 / 8.2 |
| King | late | Warhammer+3 hones+Slam, Fireball+Stone Wall | good | 55% | 71 s | 28% | 0.9 / 7.6 |
| King | late | Daggers+Venom+3 hones+Slam, Venom Cloud+Fireball | good | 68% | 62 s | 24% | 1.0 / 11.3 |
| King | late | Pickaxe+3 hones+Slam, Fireball+Lightning | good | 58% | 64 s | 23% | 0.9 / 8.3 |
| F4 3 rats | mid | Pickaxe h2+Slam, Fireball+Lightning | casual | 94% | 18 s | 54% | 0.3 / 2.1 |
| King | late | A: Pickaxe 4 hones, relics, Bers+Skin+Tonic, Fireball+Wall | good | 98% | 47 s | 49% | 2.5 / 6.6 |

What it shows:
- **Tempo:** a lone rat takes about 9 s, a pack or a Brute 12-20 s, an elite 17-32 s, and the King 45-90 s.
- **Feel:** a careless player loses a third to half of their HP in an ordinary fight. A careful player finishes the same fights twice as fast with most of their HP. That gap is the skill ceiling: guarding well and spending breath well.
- **Weapons:**
  - The **Warhammer** is the most forgiving: its Breaks stop creatures from attacking, and its heavy cleaves a pack.
  - The **Daggers** are the least forgiving in packs, but in good hands they kill the King fastest (the Plague build, 49 s).
  - The **Pickaxe** sits between them.
- **Builds change the King fight more than the weapon does:** with Ground Slam, one Tonic and no relics a careful player wins 33-65%, with three Tonics or two spells 45-93%, and with a relic build 88-100%. The defensive Bell Wall is the only build a careless player has a fair chance with (about 1 in 3).
- **The moves against the King** (3 hones, one Tonic, no relics, a careful player, 40 fights a cell; in brackets the moves before 23 Dec 2026):

| | No move | Ground Slam | Smoke Step | Rock Shield | Slam + Shield |
|---|---|---|---|---|---|
| Pickaxe | 28% (28) | 35% (18) | 23% (28) | 73% (83) | 85% (85) |
| Warhammer | 15% (18) | 35% (20) | 43% (55) | 95% (98) | 93% (83) |
| Daggers + Venom | 38% (43) | 53% (33) | 70% (53) | 93% (95) | 93% (80) |

  The creatures themselves did not change ("No move" is the same). The old Ground Slam was worse than nothing here, because it took three breaths. Rock Shield is the strongest answer to a single hard hitter, as it was before.
- **Not modelled:** the relic trios beyond these three builds, curses, and Second Wind. They're for Daniel to try from the test menu.

## 10. Potions and spells (N4)

**Potions** sit in 3 pockets. A recipe is paid for once; from then on the bottle is his, and every pocket is full again after every fight (24 December 2026: a price for every bottle was a chore and no choice). So the choice is which three he carries. A sip costs 1 breath, and the pockets share a 6 s cooldown.

| Potion | Effect | The recipe, once |
|---|---|---|
| Tonic | Heals 25% of your health | his from the start; on his first visit all three pockets are filled with it |
| Stoneskin Draught | 10 s: every guard is a perfect parry, however early it is | 8K coins, 10 Glowcap |
| Berserker Brew | 15 s: you strike a third faster and a third harder, and blows hurt a quarter more | 30K coins, 10 Glowcap |

Each has a moment of its own: the Tonic undoes a mistake, the Berserker is for when a creature cannot hit back, the Stoneskin turns the next few blows into openings.

**Spells** are bought once and kept. Two can be readied. A spell costs half the price of a floor and spends mana.

| Spell | Mana | Effect | Price |
|---|---|---|---|
| Fireball | 30 | 1.6× a strike on the creature in front, then it burns for 4 s (8 ticks of 0.15×) | 6K (half of floor 3) |
| Stone Wall | 40 | Takes the next blow whole; stands 6 s, and behind it breath comes back 3× as fast (1.86 a second) | 24K (half of floor 4) |
| Venom Cloud | 45 | Doubles the Venom on every creature (at most 30); a clean one gets 4 | 24K (half of floor 4) |
| Lightning | 75 | 4× a strike on every creature at once, nothing else | 96K (half of floor 5) |

**Mana** fills up to 100 during a fight. What you don't spend stays for the next one (since 23 Dec 2026; before, every fight started empty):

| Source | Mana |
|---|---|
| A hit | +1 (+2 for a crit, counter or heavy) |
| A perfect parry | +4 |
| A block | +2 |
| A kill | +4 |
| Time | +0.5 a second |

A careful player earns about 4 mana a second against the King, so a spell about every 8 s: about 8 casts in a King fight, 1-3 in an ordinary one.

**Per mana**, Fireball deals 0.093× a strike. Lightning deals 0.053× on one creature, 0.107× on two and 0.16× on three, all in one moment. So Fireball is for one creature, now, and Lightning for a pack, if you saved up. The Venom Cloud is worth what you have already put on the creatures.

A careless player with Ground Slam against 4 rats on floor 5 (60 fights a cell):

| | No spell | Fireball | Venom Cloud | Lightning |
|---|---|---|---|---|
| Daggers + Venom | 83% | 85% | 88% | 90% |
| Pickaxe | 50% | 75% | 60% | 82% |

What the Stone Wall is worth (floor 5, three hones, Ground Slam and Rock Shield, one Tonic; rats and moles: a careless player, 60 fights; the King: a careful one, 40 fights). Won, and health left of those won:

| | No spell | Fireball | Stone Wall before | Stone Wall now |
|---|---|---|---|---|
| Two moles, Pickaxe | 90%, 35% | 95%, 37% | 92%, 45% | 98%, 44% |
| Two moles, Daggers + Venom | 98%, 51% | 98%, 52% | 100%, 62% | 100%, 72% |
| King, Pickaxe | 71%, 30% | 82%, 31% | 93%, 41% | 98%, 50% |
| King, Warhammer | 91%, 39% | 100%, 43% | 100%, 48% | 98%, 52% |
| King, Daggers + Venom | 99%, 36% | 99%, 38% | 100%, 57% | 100%, 57% |

The Fireball ends a fight sooner, the Wall ends it healthier. Against four rats the Wall changes little: one of them breaks it at once.

**What the sim shows** (§9, rows with pockets or spells):
- **Three Tonics** lift a careful player against the King from 33-65% (by weapon) to 80-93%. They don't help a careless one at all: they only delay the loss.
- **Berserker + Stoneskin + Tonic** wins less often than three Tonics for the bot (70-73%), but about 10 s faster. The bot drinks the Berserker early and the Stoneskin at the next blow. A player who saves the Berserker for a creature that can't hit back (a Warhammer break, a Ground Slam) and the Stoneskin for a flurry should do better.
- **Two spells** bring a careful player to 45-68% against the King, and they cost nothing per fight once bought.
- **Every row stays within reach of the others.** No potion or spell is required, and no single choice wins everything.
- **The relic build is still what makes the King safe:** 95-100% with or without potions. Potions and spells make it faster (45 s against 56 s).

## 11. Things to watch in a real playtest

- Whether the pockets get used, or sit full because each sip costs breath. If players never drink, lower the breath cost to 0 for the Tonic.
- Whether players save mana for Lightning or spend it on Fireballs as it comes. Both should feel right at different moments.
- Whether a real thumb plays like the careful bot (85% of blows guarded, half of them perfectly) or the casual one (55%, a quarter). The fights are tuned so the careful bot wins almost everything and the casual one loses a fair share. If real play sits closer to the casual bot, creature damage (§4) is the first number to lower.
- Whether breath feels tight in a good way: enough to guard most blows, never enough to guard everything and also spend heavies and skills.
- Gold medals are where skills come from, and Gold needs a practised hand. A player without a skill relies on relics and hones (the "typical" row).
- The economy sim has no walking and no time for fights or rooms, so real times will be longer than its 9 minutes to floor 5.

## The active-combat page (`active/`), 22 Dec 2026
Bots play the page's own fights: `good` reacts in 0.18 s and misses 5% of blows, `average` 0.26 s and 17%, `weak` 0.33 s and 33%, `newbie` 0.42 s and 48%, `masher` only runs in and taps Strike. **Bots overrate real players:** they never panic, so read the differences between rows, not the absolute numbers.

Rat and Brute, with Ground Slam, Rock Shield, Fireball, Lightning, 3 potions and no relics. 40 fights a cell: fights won, time, health left.

| Weapon | Round 1, weak | Round 1, newbie | Round 1, masher | Round 3, average | Round 3, newbie | Round 3, masher |
|---|---|---|---|---|---|---|
| Pickaxe, sharp | 100%, 14 s, 93 left | 100%, 14 s, 88 left | 100%, 21 s, 25 left | 100%, 13 s, 93 left | 100%, 14 s, 81 left | 0% |
| Pickaxe, venom | 100%, 14 s, 90 left | 100%, 15 s, 89 left | 100%, 21 s, 29 left | 100%, 13 s, 95 left | 100%, 15 s, 73 left | 0% |
| Warhammer, sharp | 100%, 14 s, 92 left | 100%, 15 s, 86 left | 100%, 24 s, 18 left | 100%, 13 s, 92 left | 100%, 14 s, 81 left | 0% |
| Warhammer, venom | 100%, 14 s, 94 left | 100%, 15 s, 89 left | 100%, 23 s, 23 left | 100%, 13 s, 95 left | 100%, 14 s, 79 left | 0% |
| Twin Daggers, sharp | 100%, 16 s, 89 left | 100%, 17 s, 84 left | 100%, 23 s, 22 left | 100%, 15 s, 90 left | 100%, 18 s, 65 left | 0% |
| Twin Daggers, venom | 100%, 17 s, 89 left | 100%, 18 s, 83 left | 100%, 21 s, 24 left | 100%, 14 s, 87 left | 100%, 18 s, 69 left | 0% |

How many rounds in a row before the first loss (24 climbs a cell; the first six rows have no relics):

| Build | good | average | weak |
|---|---|---|---|
| Pickaxe, sharp | 17.4 | 12 | 9.7 |
| Pickaxe, venom | 17.2 | 13 | 9.9 |
| Warhammer, sharp | 18.3 | 12.7 | 10.5 |
| Warhammer, venom | 19.2 | 13.9 | 11.4 |
| Twin Daggers, sharp | 16.7 | 11.6 | 8 |
| Twin Daggers, venom | 17.4 | 11.3 | 8.3 |
| Plague | 17.3 | 12 | 8.1 |
| Bell Wall | 20.7 | 17.8 | 13.5 |
| Greedy Pick | 17.5 | 11.5 | 8.5 |
| Martyr | 22.1 | 19.1 | 12.4 |
| Last Stand | 17.7 | 12 | 9 |

- For a good player the weakest and strongest weapon rows are within about 15% of each other. Twin Daggers ask the most (the shortest reach), so weak players get about 2 rounds less from them.
- Only mashing Strike wins round 1 and never round 3.
- Bell Wall is the safe build and Martyr the risky, very strong one: a cursed relic makes every hit that gets through take 40, but bots rarely get hit, so it looks safer here than it is.

**After the roll got three charges of its own (22 Dec 2026).** Rolls no longer cost breath (3 rolls, 1.5 s each; breath 4, 1.9 s each). Rounds won in a row, sharp edge, 12 climbs a cell, before and after:

| Weapon | good | average | weak |
|---|---|---|---|
| Pickaxe | 17.5, 17.8 | 11.3, 12.6 | 9.9, 9.1 |
| Warhammer | 17.8, 16.6 | 13.8, 13.1 | 10.6, 10 |
| Twin Daggers | 15.7, 16.7 | 11.3, 11.8 | 7.7, 8.3 |

The differences are within the noise of 12 climbs, so the fights are as hard as they were.

**The new build, first fight** (25 Dec 2026, `node v2/tools/fightsim.js KIT 60`, floor 4, Tub Mole, Pack Rat and rats, same stats in every row). Won of 100:

| His kit | newbie | weak | average | very good |
|---|---|---|---|---|
| Ground Slam, Fireball, Tonic, Rusty Oil Can | 38 | 68 | 93 | 100 |
| without the relic | 12 | 57 | 93 | 100 |
| without the bottle | 15 | 47 | 82 | 100 |
| without both Powers | 12 | 50 | 80 | 100 |
| pickaxe and roll only | 0 | 2 | 20 | 90 |
