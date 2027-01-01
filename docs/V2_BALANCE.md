# Deepshift v2: balance table (Slice A)

Every number here is read from `v2/index.html`. Where a number was measured (the economy sim or the fight bot), the section says how. **What holds for the fights of today stands in "The fights in the mine since 25 December 2026" and in what follows it.** Sections 4, 9, 10 and 11 describe the fights before that day (breath, guard and parry, the chain, mana, three pockets); they are kept as history, nothing in them is in the game any more.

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
| HP | 1,000 × (1 + 0.07 × Endurance); the same step every level since 25 December 2026 (it was 1.07^Endurance) |
| Damage per hit | weapon damage × (1 + 0.05 × Strength) × (1 + 0.12 × hones) (it was 1.05^Strength). A plain blow has no luck in it: it is the number on the station. The Forge's tags say the same number for each weapon (`hitT`), and one word for how fast it strikes. |
| Crit | never by luck: the blow after a Perfect (a roll in the last instant, a blow knocked aside), and every blow while the Gold Tooth's light lasts, deals ×2. A held blow on somebody who is stuck, and the blow out of the Smoke Step, deal ×9 (the Pickaxe's held blow ×14) |
| Loot | Gems from creatures × 1.05^Appraisal; what is left over from a whole gem is kept for the next creature. The chance that a creature is an elite is 1 in 12 for everybody. |
| Bottle | One on his belt, full again after every fight |

## 4. Weapons, skills and creatures (history: the fights before 25 December 2026)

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
| Smoke Step | 1 | 6 s | Vanish and hop back. A blow that lands in the smoke is a perfect dodge and resets every cooldown. | Gold on the old slide |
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

Each relic's number by label. Common, Rare, Epic, Legendary, Mythic and Celestial are stronger versions of the same relic; the Cursed one is stronger than all of them and carries a curse. They work in a fight and nowhere else.

| Relic | What the number is | Common | Rare | Epic | Legendary | Mythic | Celestial | Cursed |
|---|---|---|---|---|---|---|---|---|
| Toad in a Jar | how much venom it leaves (0 to 100) | 14 | 18 | 22 | 27 | 33 | 41 | 60 |
| Tally Stick | every how-manyth hit | 11 | 10 | 9 | 8 | 7 | 6 | 5 |
| Old Puffball | % of the beaten one's health, to each friend near it | 34 | 40 | 47 | 56 | 67 | 82 | 115 |
| Tuning Fork | seconds the held press may come before the blow | .42 | .47 | .52 | .58 | .66 | .76 | 1.1 |
| Foreman's Handbell | % strength of the free Power | 100 | 110 | 120 | 135 | 150 | 170 | 220 |
| Brass Ear Trumpet | % strength of the roar | 60 | 70 | 80 | 92 | 106 | 125 | 190 |
| Penitent's Shackle | how many times the harm he took | 1.6 | 1.9 | 2.2 | 2.5 | 2.9 | 3.6 | 5.2 |
| Shaving Mirror | % of the blow the reflection deals | 35 | 40 | 46 | 52 | 60 | 72 | 110 |
| Coal-Dust Hourglass | below this % of health | 40 | 45 | 50 | 55 | 60 | 65 | 85 |
| Gold Tooth | seconds of gold | 6 | 7 | 8 | 9 | 10 | 12 | 16 |
| Canary in a Cage | % of a Power it fills a second, after 4 s without a hit | 5 | 6 | 7 | 8.5 | 10 | 13 | 20 |
| Rusty Oil Can | seconds they lie on the ground | 1.3 | 1.45 | 1.6 | 1.8 | 2 | 2.3 | 3 |

**Drop table (every elite and guardian; the same odds on every floor):** Common 55%, Rare 26%, Epic 11%, Cursed 3%, Broken 2.5%, Legendary 2%, Mythic 0.5%. Celestial never drops directly: it comes from forging 3 Broken pieces (Legendary or Mythic, with a small chance of Celestial) or from a 1% roll on a guardian. The third creature he ever meets is an elite with one of the three relics that change his roll (Toad, Oil Can, Mirror).

**Curses (one per Cursed relic):** Glass Bones (a blow hurts half as much again), Bad Knee (two rolls instead of three), Bankrupt Hands (no rig income while he carries it), Restless Dark (creatures move in 3x faster, always in groups), Doom Pact (whoever beats him gets a relic from the Vault too), Shatter (1 in 15 after each fight that it breaks), Glutton (takes 2 belt slots), Bound (can't go back to the Vault until 10 wins in a row).

**Belt:** 5 slots, one relic of a kind. Whoever beats him wears what he carried; he can win it back once, and lose it for good the second time. The Vault is safe.

## 6. Training

| | The Last Moment | The old slide | Find the Cheese | Tug of War |
|---|---|---|---|---|
| Raises | Strength: how heavy a creature he can throw over in the last moment (`fPush`, in rings of the log: a rat 0, a Mole Brute 5, the King 10), and every blow in a fight, +5% of a new miner's blow a level | Agility: how soon he may roll and still snatch an animal's stone (`jwWin`, by his best ride: rats from 5 apples on, moles from 15, the King from 30), and the coins of every blow at the rock, ×1.04 a level | Appraisal: how narrow a chink he glances up at as he walks past (`M.eye`, the thinnest behind which he has found the cheese: .085 a rat's, .05 a mole's), and the gems of every creature he beats, ×1.04 a level | Endurance: how much he can bear while he holds a blow (`fGrit`: 8 and one more a level, against the weight of a blow: a bite 12, a mole's paw 17, both its paws 27, an elite's a fifth more; what he bears costs him half and makes his blow harder: × (1 + what he has borne / 12)), and health, +7% of a new miner's health a level |
| XP a minute (a decent player) | about 300 (worked out from simulated rounds) | about 300 (simulated) | about 320 (worked out from simulated breakfasts) | 315 |
| Bronze / Silver / Gold | 3 / 5 / 8 rings | 5 / 15 / 30 apples | 20 / 45 / 90 bites | 25 / 75 / 150 kg |
| The first medal teaches | Ground Slam | Smoke Step | the eye: tap a waiting elite and the miner says which relic it carries | Rock Shield |
| Opens by itself on | floor 1 | floor 2 | floor 5 | floor 3 |

- **The Last Moment** (since 2027-01-01, in the place of Pickaxe Strike): the log in the yard, which he has to strike in the last moment before it comes down on him. 18 × (1 + .35 × rings) XP a throw. Measured with simulated players (rings at 10, 50 and 90 of 100 rounds), a new miner: a beginner 1/2/5, average 3/5/7, good 5/5/7, the best 5/7/7, one who waits too long 2/5/7, one who only hammers on the button 0/0/1. With Strength 40: 2/5/7, 4/5/8, 5/7/8, 7/8/10 (the most was 14). A round lasts 20 to 37 seconds. An older save: 15 strikes are 3 rings, 35 five, 60 eight.
- **The old slide** (since 2027-01-01, in the place of Cart Run): an apple is 4.5 XP times his row of catches. Measured with simulated riders, 120 rides each (apples at 10, 50 and 90 of 100 rides, upright phone; seconds of a middling ride): taps without looking 0/0/1, 6 s; never leaves his hollow unless he must 2/8/20, 59 s; a beginner 1/5/14, 25 s; like a child 3/11/25, 34 s; average 10/26/38, 55 s; good 33/44/58, 66 s; the best over 70. An older save: 200 m are 5 apples, 500 m 15, 800 m 30 (flag `sld`).
- **Snatching a stone brings gems and no victories** (1 January 2027, 60 fights a cell, won in %, for a hand that has never tried / with 0 / 5 / 15 / 30 apples; weak, average, good player). The King, mixed gear: 3/2/2/0/2, 77/70/82/67/75, 98/100/98/100/100. A group: 22/22/38/28/30, 73/70/72/75/72, 98/100/100/98/100. A mole and a rat: 18/18/13/17/18, 68/72/67/72/57, 98/98/95/93/100. First boss with full gear: 43/32/33/37/28, 88/93/88/95/88, 100/100/100/100/98. In the middle: 50/40/40/43/47, 82/73/80/80/73, 90/95/93/93/95. Stones a fight with a hand of 30 apples (weak/average/good): a mole and a rat .95/1.3/1.7, a group 1.2/1.9/2.4, the King .6/1.3/3.0 of his five. A stone is worth twice the gems its animal drops, never less than 2, an elite's twice that again; one of the King's .36 of what he drops, a little more than a mole's (`jwV`).
- **Find the Cheese** (since 2027-01-01, in the place of Ore Sort): 8.5 XP a bite. Found within a third of the rat's breath five bites, within two thirds three, later one (and one more out of the candle); too late costs one big mouthful of the cheese, a wrong slab three. Worked out with a simple model of people who look (bites at 10, 50 and 90 of 100 breakfasts, seconds of a middling one): a beginner 16/23/32, 51 s; like a child 18/27/39, 55 s; average 25/39/59, 65 s; careful and slow 27/38/53, 95 s; good 35/70/97, 98 s; the best 68/113/163, 154 s; one who taps without looking 0/0/5. The trainer's own number is 57.
- **The hiding places in the walls** (`GLNT`, `glnWorth`; `node v2/tools/walls.js` counts them): one full place at most on a floor, a fresh one only after 210 seconds in the mine and then with a chance of 80 in 100, so running up and down the ladder brings nothing. A handful is worth about what one mole leaves (.8 to 1.4), one big gem 3 to 4.5, and one place in a hundred hides one as big as a fist (24 to 32). Fights bring about .6 moles' worth of gems a minute, the hiding places at the very most .34: whoever never misses one has about half as many gems again, most people half of that.
- **Tug of War** (since 2026-12-31, in the place of Beam Brace): he pulls the thieves out of the turnip pit one after another and saves what they have in their teeth. 3.4 XP a kilo. The numbers stand in `TUGP` and `TUGT` in `v2/index.html`. Measured with simulated players, 24 runs each (median kilos, best kilos): never pulls 0; always holds 31, 40; a fixed rhythm 35, 53; lets them eat until they go 36, 52; breathes whenever half his strength is gone 40, 58; tiny sips 44, 62; like a child who has just understood it 54, 67; never steps back 58, 106; rests until he is quite fresh 66, 145; hauls in after every plop 88, 154; somebody who looks at the first thief only 122, 165; somebody wise 134, 203; the best 161, 284. No habit without looking comes near them. A run of a good player lasts about a minute and a half, the longest was three minutes. Older saves keep their medals (the record begins at the last medal he had).
- **Why these four, and why they never run out** (Daniel, 24 December 2026: nobody wants to walk ever faster). Speed, chances and time windows end, so none of them is trained any more; every blow, every dig, every gem and every bit of health is worth a share more with each level, as creatures grow by a share with each floor. Endurance rises faster than Strength, or it would never be the right choice (a harder blow also ends the fight sooner); Agility rises slower, or his hands would leave the rigs behind. Three designers and two judges who had not seen the game worked on it.
- XP for the next level: 36 × 1.17^level up to Lv 20 (832), and from there the same 832 for ever. Part of a level counts, so every run moves the number. A decent player makes about 300 XP a minute: after 10 good runs Lv 17 (hit ×1.85, health ×2.2, dig ×2, gems ×2.3), after 100 about Lv 50 (×3.5, ×4.5, ×7, ×11). Since 25 December 2026 Strength and Endurance add the same step every level, so that training supports a build and never replaces it; coins and gems still grow by a share of what he has.
- **The last moment against striking at once** (1 January 2027, `node v2/tools/fightsim.js "P boss: full|P boss: waits|…"`, 100 to 240 fights each, won by a weak / an average / a good player). "Waits" is somebody who always lets go in the last moment, "full" whoever strikes as soon as he can. At the first boss: full 29/93/98, waits 32/94/98. In the middle: 50/73/94 and 38/73/92. Against a mole and two rats with the pickaxe and the roll alone: 15/64/97 and 10/63/94. So it is one more way to fight and not a better one for everybody; what it gives is a mole on its back and the blow on its belly. Half the training: first boss 19/61/90, middle 16/55/82, late 11/41/78. "Only charged" has long been stronger than mixed (83/98/100 against 15/64/97 with the pickaxe alone): for Part 4. The mole's step back after each blow, its longer way down and up and the King's hardness (`FHD`, tried at 1.22 and 1.24) make no real difference.
- **Standing firm against rolling away** (31 December, `node v2/tools/fightsim.js "P boss: full|P boss: holds|…"`, 80 fights each, won by a weak / an average / a good player). At the first boss: rolls 28/93/100, stands firm 28/75/99. In the middle: 38/76/99 and 44/69/95. Late: 45/85/95 and 39/68/83. Whoever only stands there and holds and never rolls wins 3 to 5 of 100 against the first boss and 3 to 24 against early groups. Tried before: a bite that hurt as much as ever was never worth it, however much harder the blow became (up to ×10).
- Medals are for the pride of it. The gates of before (no level past 10, 20 and 30 without Bronze, Silver and Gold) and the hidden +2% a medal are gone: whoever couldn't win Gold got nothing for any later run.
- The first dig after a ride on the slide that moved the number shows it ("More coins!").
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

One at a time, never on a timer. For now there is only one (the smith's went with the kit plates he paid with); more of them are on the list in `V2_OPEN.md`.

| Who | Asks | Reward |
|---|---|---|
| The lift man | win a fight on floor 2 (after the first fight) | one relic roll, as an elite's |

## The fights in the mine since 25 December 2026 (the live combat)

`node v2/tools/fightsim.js` plays the real fights with bots that press the game's own buttons: Pickaxe unless it says otherwise, with what a player usually has on that floor: a weapon sharpened as far as he can pay for it, two Powers, a bottle, a relic or two. How often he wins, how long it takes, how much health is left. The curve is `FHD` in `v2/index.html`. **Sections 4, 9 and 10 describe the old standing fights and are history.**

| Fight | newbie | weak | average | good |
|---|---|---|---|---|
| first rat | 100% · 5 s · 99% left | 100% · 6 s · 99% left | 100% · 7 s · 99% left | 100% · 9 s · 100% left |
| F2 one rat | 100% · 9 s · 86% left | 100% · 9 s · 87% left | 100% · 12 s · 91% left | 100% · 12 s · 98% left |
| F2 two rats | 100% · 13 s · 80% left | 100% · 13 s · 83% left | 100% · 15 s · 84% left | 100% · 15 s · 96% left |
| F2 mole | 98% · 15 s · 70% left | 100% · 14 s · 79% left | 100% · 15 s · 87% left | 100% · 17 s · 95% left |
| F3 two rats | 100% · 11 s · 72% left | 100% · 12 s · 82% left | 100% · 14 s · 89% left | 100% · 13 s · 98% left |
| F3 three rats | 93% · 15 s · 63% left | 100% · 14 s · 76% left | 100% · 16 s · 89% left | 100% · 17 s · 93% left |
| F3 mole | 100% · 12 s · 74% left | 100% · 11 s · 89% left | 100% · 10 s · 92% left | 100% · 10 s · 95% left |
| F3 elite rat | 95% · 18 s · 50% left | 98% · 18 s · 74% left | 100% · 18 s · 86% left | 100% · 17 s · 93% left |
| F4 three rats | 95% · 13 s · 78% left | 100% · 13 s · 78% left | 100% · 14 s · 80% left | 100% · 15 s · 82% left |
| F4 mole | 100% · 14 s · 76% left | 100% · 13 s · 87% left | 100% · 13 s · 89% left | 100% · 13 s · 83% left |
| F4 elite mole | 73% · 26 s · 63% left | 93% · 22 s · 76% left | 98% · 21 s · 81% left | 100% · 20 s · 85% left |
| F5 three rats | 93% · 14 s · 68% left | 95% · 13 s · 85% left | 100% · 14 s · 83% left | 100% · 16 s · 84% left |
| F5 mole | 93% · 15 s · 77% left | 100% · 14 s · 85% left | 100% · 13 s · 87% left | 100% · 14 s · 84% left |
| F6 three rats | 80% · 17 s · 70% left | 93% · 18 s · 73% left | 100% · 19 s · 75% left | 100% · 19 s · 87% left |
| F6 mole | 85% · 23 s · 64% left | 93% · 21 s · 75% left | 100% · 21 s · 86% left | 100% · 21 s · 89% left |
| F8 three rats | 70% · 17 s · 65% left | 95% · 17 s · 73% left | 100% · 17 s · 80% left | 100% · 17 s · 94% left |
| F8 mole | 68% · 25 s · 67% left | 70% · 23 s · 83% left | 95% · 23 s · 87% left | 100% · 20 s · 98% left |
| F8 elite mole | 8% · 55 s · 18% left | 43% · 52 s · 50% left | 65% · 49 s · 64% left | 83% · 45 s · 81% left |
| F10 three rats | 50% · 16 s · 61% left | 88% · 15 s · 76% left | 98% · 15 s · 77% left | 100% · 14 s · 98% left |
| F10 mole | 60% · 25 s · 53% left | 78% · 22 s · 83% left | 88% · 22 s · 85% left | 100% · 18 s · 96% left |
| F3 Pack Rat | 100% · 7 s · 79% left | 100% · 6 s · 88% left | 100% · 6 s · 92% left | 100% · 5 s · 100% left |
| F3 Tub Mole | 100% · 10 s · 82% left | 100% · 8 s · 89% left | 100% · 8 s · 95% left | 100% · 7 s · 94% left |
| F3 Mole Brute, rat | 78% · 18 s · 65% left | 98% · 18 s · 74% left | 100% · 15 s · 87% left | 100% · 17 s · 91% left |
| F4 Mole Brute, Cheese Rat | 95% · 18 s · 75% left | 100% · 16 s · 83% left | 100% · 17 s · 87% left | 100% · 17 s · 92% left |
| F4 Tub Mole, Pack Rat | 100% · 14 s · 73% left | 100% · 12 s · 90% left | 100% · 15 s · 91% left | 100% · 15 s · 95% left |
| F4 Pack Rat, 2 rats | 100% · 13 s · 77% left | 98% · 13 s · 80% left | 100% · 15 s · 84% left | 100% · 14 s · 87% left |
| F4 Mole Brute, 2 rats | 70% · 19 s · 54% left | 95% · 18 s · 62% left | 98% · 16 s · 87% left | 100% · 17 s · 93% left |
| F5 2 rats, Cheese Rat | 98% · 14 s · 75% left | 100% · 14 s · 83% left | 100% · 15 s · 82% left | 100% · 12 s · 76% left |
| F5 Tub Mole, 2 rats | 80% · 18 s · 69% left | 95% · 17 s · 73% left | 100% · 17 s · 75% left | 100% · 15 s · 92% left |
| F5 Shiver Mole | 100% · 11 s · 77% left | 100% · 10 s · 88% left | 100% · 9 s · 95% left | 100% · 9 s · 97% left |
| F6 Mole Brute, Tub Mole | 30% · 30 s · 46% left | 75% · 26 s · 75% left | 100% · 25 s · 76% left | 98% · 23 s · 93% left |
| F6 Mole Brute, rat, Cheese Rat | 50% · 28 s · 52% left | 88% · 26 s · 68% left | 83% · 27 s · 67% left | 100% · 25 s · 76% left |
| F6 Shiver Mole, 2 rats | 58% · 22 s · 44% left | 78% · 20 s · 70% left | 95% · 22 s · 82% left | 100% · 21 s · 85% left |
| F7 Tub Mole, Cheese Rat | 68% · 23 s · 72% left | 93% · 20 s · 81% left | 100% · 20 s · 85% left | 98% · 21 s · 75% left |
| F7 Tub Mole, Pack Rat, rat | 63% · 22 s · 51% left | 80% · 21 s · 63% left | 88% · 23 s · 84% left | 100% · 24 s · 86% left |
| F7 Shiver Mole, Mole Brute | 33% · 31 s · 46% left | 70% · 28 s · 62% left | 83% · 27 s · 79% left | 98% · 27 s · 85% left |
| F8 Mole Brute, Pack Rat, rat | 33% · 29 s · 52% left | 60% · 26 s · 56% left | 83% · 25 s · 78% left | 98% · 25 s · 84% left |
| F8 Mole Brute, rat, Cheese Rat | 20% · 25 s · 61% left | 75% · 26 s · 60% left | 88% · 27 s · 82% left | 100% · 27 s · 85% left |
| F8 Shiver Mole, Cheese Rat | 80% · 21 s · 60% left | 85% · 19 s · 77% left | 98% · 22 s · 72% left | 100% · 22 s · 79% left |
| F9 Tub Mole, Cheese Rat, rat | 30% · 24 s · 79% left | 60% · 22 s · 72% left | 93% · 23 s · 73% left | 95% · 21 s · 81% left |
| F9 Mole Brute, Tub Mole, Cheese Rat | 10% · 27 s · 24% left | 35% · 28 s · 62% left | 75% · 29 s · 72% left | 83% · 27 s · 67% left |
| F9 Shiver Mole, 2 rats | 43% · 19 s · 57% left | 68% · 18 s · 57% left | 88% · 17 s · 73% left | 98% · 17 s · 89% left |
| F10 Tub Mole, Pack Rat, Cheese Rat | 63% · 24 s · 64% left | 60% · 20 s · 68% left | 88% · 24 s · 66% left | 85% · 22 s · 80% left |
| F10 Mole Brute, Tub Mole, Pack Rat | 13% · 28 s · 69% left | 30% · 27 s · 55% left | 75% · 28 s · 70% left | 98% · 23 s · 92% left |
| F10 Pack Rat, 2 rats | 68% · 16 s · 73% left | 88% · 15 s · 79% left | 100% · 13 s · 82% left | 100% · 13 s · 98% left |
| F10 Shiver Mole, Mole Brute | 10% · 28 s · 69% left | 33% · 28 s · 53% left | 75% · 25 s · 73% left | 100% · 22 s · 91% left |
| F5 Burrow King at once | 0% | 2% · 63 s · 7% left | 15% · 70 s · 41% left | 77% · 70 s · 74% left |
| F5 Burrow King at once, hammer | 0% | 0% | 15% · 79 s · 46% left | 89% · 74 s · 69% left |
| F5 Burrow King at once, daggers | 0% | 0% | 20% · 69 s · 52% left | 76% · 67 s · 72% left |
| F5 Burrow King, usual gear | 0% | 7% · 71 s · 29% left | 31% · 68 s · 50% left | 86% · 64 s · 75% left |
| F5 Burrow King, usual gear, hammer | 0% | 6% · 80 s · 34% left | 22% · 71 s · 55% left | 86% · 66 s · 74% left |
| F5 Burrow King, usual gear, daggers | 0% | 4% · 75 s · 64% left | 27% · 72 s · 48% left | 83% · 68 s · 71% left |
| F5 Burrow King, prepared | 4% · 44 s · 45% left | 29% · 40 s · 49% left | 84% · 41 s · 69% left | 100% · 39 s · 86% left |
| F5 Burrow King, prepared, hammer | 7% · 48 s · 43% left | 32% · 44 s · 58% left | 86% · 46 s · 71% left | 99% · 44 s · 92% left |
| F5 Burrow King, prepared, daggers | 3% · 45 s · 45% left | 24% · 42 s · 50% left | 89% · 42 s · 78% left | 99% · 38 s · 85% left |

(40 fights a cell, the King 100. The bots like to walk up to a creature with the blow already drawn, so a single rat takes them longer than it takes a player.)

### Every feature against everything without it (Part 2 of `V2_NEXT.md`, 25 December 2026)

How often the average player wins, of 100, **before → after** the changes of step 7 in `V2_BUILD.md` (60 fights a cell before, 100 after; the same cell measured twice can differ by about 7 either way, so only bigger differences say something). Floor 4: a Mole Brute and two rats. The Burrow King, for somebody well prepared. Floor 9: a Mole Brute, a Pack Rat and a rat, for somebody with the gear of floor 8. Floor 10: a Mole Brute, a Tub Mole and a Pack Rat. The deeper floors were made harder on purpose, so that a missing part can be felt there. Measure it again with `node v2/tools/fightsim.js "P boss" 100` (`P early`, `P middle`, `P late`).

| What he carries | floor 4 | Burrow King | floor 9 | floor 10 |
|---|---|---|---|---|
| everything, Pickaxe | 98 → **98** | 85 → **90** | 92 → **67** | 58 → **75** |
| the same with the Warhammer | 100 → **97** | 85 → **85** | 82 → **72** | 58 → **62** |
| the same with the Twin Daggers | 95 → **99** | 77 → **90** | 85 → **61** | 65 → **70** |
| with the venom edge | 98 → **100** | 88 → **87** | 78 → **75** | 58 → **73** |
| weapon never sharpened | 98 → **100** | 45 → **65** | 58 → **46** | 23 → **28** |
| no training at all | 93 → **97** | 17 → **36** | 22 → **25** | 3 → **13** |
| half the training | 87 → **97** | 50 → **66** | 48 → **49** | 20 → **38** |
| no Powers | 85 → **95** | 63 → **64** | 73 → **38** | 42 → **61** |
| no bottle | 85 → **92** | 65 → **57** | 83 → **49** | 62 → **51** |
| no relics | 93 → **100** | 52 → **23** | 60 → **47** | 40 → **40** |
| only the Pickaxe and the roll | 57 → **67** | 10 → **0** | 12 → **2** | 13 → **5** |
| the same, trained twice as much | – → **76** | – → **3** | – → **17** | – → **32** |
| the same, and a sharper pick (before: twice the training) | 88 → **85** | 83 → **13** | 97 → **20** | 100 → **40** |

| How he plays | floor 4 | Burrow King | floor 9 | floor 10 |
|---|---|---|---|---|
| never rolls | 8 → **29** | 0 → **9** | 0 → **0** | 0 → **0** |
| presses without thinking | 0 → **0** | 0 → **0** | 0 → **0** | 0 → **0** |
| Pickaxe, only quick blows | 98 → **99** | 78 → **81** | 87 → **60** | 63 → **67** |
| Pickaxe, only charged blows | 95 → **99** | 83 → **80** | 87 → **64** | 52 → **57** |
| Warhammer, only quick | 100 → **100** | 92 → **74** | 83 → **60** | 68 → **58** |
| Warhammer, only charged | 95 → **100** | 88 → **89** | 82 → **63** | 50 → **60** |
| Daggers, only quick | 90 → **97** | 75 → **78** | 77 → **68** | 67 → **67** |
| Daggers, only charged | 87 → **100** | 85 → **90** | 62 → **63** | 25 → **63** |

| Powers | floor 4 | Burrow King | floor 9 | floor 10 |
|---|---|---|---|---|
| Fireball alone | 97 → **96** | 85 → **87** | 83 → **54** | 68 → **72** |
| Ground Slam + Fireball | 97 → **100** | 83 → **82** | 83 → **67** | 65 → **75** |
| Stone Wall + Fireball | 95 → **100** | 97 → **91** | 78 → **58** | 67 → **64** |
| Venom Cloud + Fireball | 98 → **95** | 78 → **82** | 88 → **64** | 68 → **70** |
| Lightning + Fireball | 100 → **99** | 92 → **86** | 93 → **64** | 80 → **85** |
| Smoke Step + Fireball | 97 → **96** | 78 → **86** | 92 → **56** | 65 → **80** |
| Rock Shield + Fireball | 98 → **96** | 97 → **93** | 92 → **75** | 75 → **77** |
| Detonate + Fireball | 97 → **100** | 95 → **82** | 87 → **58** | 65 → **75** |

| The one bottle | floor 4 | Burrow King | floor 9 | floor 10 |
|---|---|---|---|---|
| none | 85 → **92** | 65 → **57** | 83 → **49** | 62 → **51** |
| Healing Tonic | 95 → **100** | 77 → **78** | 90 → **67** | 65 → **75** |
| Berserker Brew | 90 → **97** | 77 → **55** | 87 → **65** | 65 → **76** |
| Stoneskin | 100 → **100** | 83 → **82** | 88 → **62** | 67 → **65** |

| One relic alone | floor 4 | Burrow King | floor 9 | floor 10 |
|---|---|---|---|---|
| none | 93 → **100** | 52 → **23** | 60 → **47** | 40 → **40** |
| Toad | 98 → **99** | 78 → **41** | 73 → **51** | 53 → **56** |
| Tally Stick | 92 → **100** | 72 → **35** | 55 → **50** | 60 → **49** |
| Old Puffball | 90 → **99** | 70 → **25** | 55 → **41** | 42 → **49** |
| Tuning Fork | 92 → **99** | 55 → **51** | 67 → **53** | 42 → **39** |
| Foreman's Handbell | 95 → **97** | 48 → **31** | 50 → **59** | 40 → **45** |
| Brass Ear Trumpet | 95 → **100** | 48 → **36** | 68 → **37** | 38 → **48** |
| Penitent's Shackle | 100 → **100** | 62 → **26** | 80 → **62** | 65 → **60** |
| Hand Mirror | 93 → **100** | 73 → **30** | 75 → **56** | 55 → **54** |
| Coal-Dust Hourglass | 95 → **100** | 65 → **32** | 80 → **58** | 60 → **54** |
| Gold Tooth | 92 → **99** | 52 → **35** | 62 → **39** | 35 → **54** |
| Canary in a Cage | 90 → **96** | 40 → **29** | 77 → **49** | 58 → **54** |
| Leaky Oil Can | 100 → **100** | 77 → **58** | 83 → **59** | 35 → **47** |

| Cursed relics | floor 4 | Burrow King | floor 9 | floor 10 |
|---|---|---|---|---|
| three normal ones | 98 → **98** | 85 → **90** | 92 → **67** | 58 → **75** |
| one of them cursed: Glass Bones | 87 → **96** | 60 → **63** | 77 → **57** | 78 → **52** |
| one of them cursed: Bad Knee | 55 → **99** | 12 → **84** | 10 → **62** | 2 → **71** |
| all three cursed, with curses that hurt in the fight | 93 → **95** | 2 → **85** | 7 → **64** | 3 → **27** |
| all three cursed, with curses that cost something elsewhere | 97 → **100** | 82 → **98** | 92 → **76** | 90 → **91** |

What the table says:

- **The build counts now.** With nothing but the pickaxe he wins two of three fights on floor 4 and hardly any from the King on. Twice the training and a sharper pick bring that to 13, 20 and 40, where normal training with a full belt wins 90, 67 and 75.
- **Each missing part costs** a clear share from the King on: the relics most at the King (90 to 23), the Powers most on floor 9 (67 to 38), the bottle everywhere from the King on.
- **Mixing quick and held blows** is a little better than either alone on floors 9 and 10 (on average over the three weapons 68 against 63 and 62) and clearly better than pressing without thinking. Against the King only held blows do just as well (86 against 88), so there is no reason to mix in that one fight yet.
- **Curses:** Glass Bones costs 10 to 27 of 100, Bad Knee about 5. Three Cursed relics with the worst curses play as well as three normal ones until floor 9 and fall far behind on floor 10 (75 to 27). Three whose price lies outside of the fight win more, as they should.
- **Still too weak:** the Old Puffball, the Brass Ear Trumpet and the Gold Tooth alone on floor 9; the Berserker Brew against the King; Stone Wall, Smoke Step and Detonate beside the Fireball on floor 9.
- **The King's gap is too wide:** with the usual gear the average player beats him 31 times of 100 (Warhammer 22, Daggers 27), well prepared 84 (86, 89). Part 4 asks for about 40 and 65.

Not only the average player (won by a weak, an average and a very good one, 40 fights a cell, so ten points either way say nothing):

| | weak | average | very good |
|---|---|---|---|
| Burrow King, full belt, normal training | 28 | 88 | 100 |
| Burrow King, pickaxe and roll, twice the training | 0 | 5 | 70 |
| floor 10, full belt, normal training | 38 | 80 | 100 |
| floor 10, pickaxe and roll | 0 | 0 | 55 |
| floor 10, the same, twice the training | 3 | 40 | 90 |
| floor 10, the same, and a sharper pick | 8 | 45 | 93 |

For the weak and the average player the build beats the training by far. For a very good one it does not yet: his skill makes up for the missing build. That is part of Part 4.

The healer, 60 fights a cell: somebody who minds it (strikes the wheel back, goes for the rat, stops an eater) against somebody who pays no attention to it (`IGN=1`). Won by newbie, weak, average, good:

| Fight | minds it | ignores it |
|---|---|---|
| F6 Mole Brute, rat, Cheese Rat | 42 72 87 100 | 25 72 93 100 |
| F4 Mole Brute, Cheese Rat, bare | 5 17 82 98 | 5 33 57 95 |
| F6 Mole Brute, rat, Cheese Rat, bare | 0 0 25 85 | 0 0 15 57 |

So with the pickaxe and the roll alone the rat asks for an answer: a player who has the skill to give one loses about a quarter of his fights more if he doesn't. With two Powers, a bottle and relics the fight is over before the cheese counts: the build is one of the answers. A mouthful gives back about half of a rat and two fifths of a Mole Brute (80 and 240 health at the base numbers, 55 and 150 before); that is what one sees, the wins hardly move with it, because whoever eats does not strike.

**The giant's "Ah" (31 December, `AH=1` and `AH=2` in `fightsim.js`), floors 8 to 10, ten groups, 60 fights a cell with the usual gear.** The bots know nothing of it: they neither hold a blow on purpose nor roll into the gust.

| | newbie | weak | average | good | all |
|---|---|---|---|---|---|
| without it (v2 by itself) | 33 | 62 | 84 | 97 | 68.8 |
| as often as in the game | 36 | 56 | 85 | 96 | 68.1 |
| once in every single fight | 40 | 66 | 86 | 98 | 72.6 |

So it changes a fight and not its outcome: three seconds in which nobody defends himself help whoever has little time to think a bit more than somebody who wins anyway.

Measured again with the noses in (whoever stands about lays its nose to the ground for a moment after a heavy blow): 68.0 as often as in the game, 72.8 once in every fight. That habit is for the eye and decides nothing.

The King's goals (`docs/V2_NEXT.md`, Part 4) are about 40 of 100 for the average player with the usual gear and 65 prepared; he gets his last tuning with Part 4.

## 9. Fight simulator (N1) (history: the fights before 25 December 2026)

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

## 10. Potions and spells (N4) (history: the fights before 25 December 2026)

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

## 11. Things to watch in a real playtest (history: the fights before 25 December 2026)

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

**The Long Evening, the shadows** (1 January 2027, since they are those of the five keepers; simple players walking the whole hall once, 20 each; he has 100 health, a fall costs about 18, the smith's 28, the wave 9, the hat 10):

| Who plays | comes through | health left | of the five come along |
|---|---|---|---|
| only strikes | 3 of 20 | 8 | 0.2 |
| just walks on and never looks | 20 of 20 | 62 | 0 |
| rolls when one leans back, a third of it too late | 20 of 20 | 60 | 4.3 |
| rolls in time, strikes the one that lies there, gives each its hat | 20 of 20 | 86 | 4.5 |

Who walks on without a fight gets through, but alone, and with less than somebody who fights well. A shadow aims at where such a one will be (`EV.wk`): before that he lost 10 of his 100.

**The Long Evening, the boy** (1 January 2027, 60 fights each, he has 100 health, no bottle and nothing to put on; the players are in `v2/tools/evening_players.js`):

| who | wins | how long |
|---|---|---|
| slips more often than not | 0 | falls after 18 s |
| only presses strike, as fast as possible | 0 | falls after 14 s |
| a child (misses two of five) | 2 of 60 | falls after 29 s |
| good (misses one of five) | 20 of 60 | 59 s |
| only held blows, misses one of five | 31 of 60 | 48 s |
| wise (misses one of ten) | 48 of 60 | 58 s |
| nearly perfect | 60 of 60 | 57 s |

Learned here: the simple players of the first rounds let go of the strike button too early (a press is a quick blow at once, and only then does the held one begin to gather), so not one of them had ever struck a held blow, and every number measured with them was wrong: with real ones the boy fell in twenty seconds. Look at the log of one fight (`log2`-like: who loses how much, when, through what) before believing a table.
