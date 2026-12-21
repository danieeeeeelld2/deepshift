# Deepshift v2: balance table (Slice A)

Every number here is read from `v2/index.html`, as of 21 Dec 2026. Where a number was measured (the economy sim or the fight bot), the section says how.

## 1. Pacing

**Economy sim** (`node v2/tools/sim.js v2`). A steady player: hand-mines the best vein on the deepest floor with about 60% perfect Power taps, buys each floor as soon as it can, and otherwise puts coins into the rig upgrade that pays back fastest. Training is added as a slow stat climb, and the guardian as a fixed 7 minutes. These are averages over 5 seeds.

| Floor bought | 2 | 3 | 4 | 5 | Burrow King beaten | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Minutes from a fresh save | 2 | 4 | 6 | 14 | 21 | 47 | 53 | 86 | 110 | 161 |
| Income when bought (coins a second) | 111 | 236 | 1,083 | 3,334 | | 44,251 | 63,157 | 588K | 789K | 8.3M |

- The sim does not count walking, fights with wanderers, the Forge or the Museum. A real first run should reach the Burrow King in about **25-40 minutes**, depending on how long you train before you try him.
- **The target for the end of Slice B** (beating the Prism Golem) is about 4 hours. The sim reaches floor 10 at 2 h 40 min. Training, fights and the Golem's own wall should add the rest; that is checked when World 2 is built.

## 2. Floors and the economy

| | Rule |
|---|---|
| Floor price | 3,000 for floor 2, then ×4 a floor inside a world and ×12 into a new world. Floor 3 costs 12,000, floor 4 48,000, floor 5 192,000, floor 6 2.3M, floor 7 9.2M, floor 8 36.9M, floor 9 147M, floor 10 590M. |
| Guardians | The last floor of each world is sealed until you beat its guardian; then the next floor can be bought. |
| Depth | Every ore is worth ×1.45 more on each floor down. |
| Ores | Copper ×1, Silver ×2.5, Gold ×6, Crystal ×4. World 1 is Copper, with an 8% Silver vein on floors 4-5. World 2 is Silver with Crystal (18% on floor 6, +4% a floor) and a 6% Gold vein on floors 9-10. A rich vein pays ×4. |
| Rigs | A rig's rate doubles at Lv 10, 25, 50, 100 and 200. A Lv 10 rig also sends about 2 ore a minute to the Forge's crates (a rich vein twice that), also while you're away. |
| Hand mining | The auto-swing earns a third of what the current floor's rigs earn (or the floor's base rate while it has no rigs). A perfect Power tap pays 5 swings with the Pickaxe, 14 with the Warhammer (a cracked vein) and 4 with the Daggers. |
| Power ring | Pickaxe: a ring every 1.5 s, a 0.11 s window, the streak adds +10% a hit up to +150%. Warhammer: every 2.1 s, a 0.21 s window, no streak. Daggers: every 1 s, a 0.075 s window, +20% a hit up to +100%. On floor 1 the first 6 rings are 1.8× slower. |
| Supply cart (coins) | Sharper pick 40 × 3^level. Steam drills (rigs ×1.5) 60 × 3^level. Prospector map (+1 vein on new floors, at most 3) 80 × 4^level. |
| Gems | Only from fights, new floors and secrets. A new floor gives ⌈2 × 1.2^(floor−1)⌉ gems (3 for floor 2, 5 for floor 5). The floor-5 and floor-10 geodes give 15 gems and a journal page. Creatures: see §4. |

## 3. The miner

| Stat | Formula |
|---|---|
| HP | 100 × (1 + 0.1 × Endurance) |
| Damage per hit | weapon damage × (1 + 0.08 × Strength) × (1 + 0.12 × hones) |
| Time between hits | weapon cycle ÷ (1 + 0.03 × Agility), never under 0.18 s |
| Perfect-parry window | 0.17 s + 0.005 s × Agility, at most 0.55 s. A guard lasts 0.55 s + the window; a hit inside the window is a perfect parry (no damage, a counter); later in the guard it's a block. |
| Crit chance | 2% × Appraisal, at most 60%. A perfect tap on the ring and a parry counter are always crits. Crits deal ×2.2. |
| Loot | Gems from creatures × (1 + 0.04 × Appraisal), and ×1.15 more with Ore Sort's Gold. |
| Medals | Each medal in a stat's game adds 2% to that stat's level everywhere. |
| Potion | One tonic a fight: heals 35%. |

## 4. Weapons, skills and creatures

**Weapons**

| Weapon | Damage | Cycle | Heavy | Special | Forge price |
|---|---|---|---|---|---|
| Pickaxe | 10 | 0.6 s | ×3 (0.7 s hold) | Balanced; the longest Power streak in the mine | you start with it |
| Warhammer | 24 | 1.0 s | ×3.2 (0.85 s hold) | Hits build Stagger (heavy +45%, counter +40%, tap +16%; half on guardians); a full bar stuns for 2 s | 140 Copper + 30 gems |
| Twin Daggers | 4.6 | 0.3 s | ×2.6 (0.5 s hold) | Every hit adds element stacks | 100 Copper + 40 gems |
| Bomb Satchel (Slice B) | 17 | 0.72 s | throw | A charge blows 2 s after it's planted | not in Slice A |

- **Hones:** +12% damage each, at most 10. A hone costs 20 × 1.55^level Copper, and from the 5th hone 4 × (level − 3) Silver too.
- **Venom infusion:** 40 Copper, 10 Glowcap and 15 gems, at the Forge's basket. Each Venom stack deals 0.3% of the creature's max HP every 0.5 s (half on guardians), at most 30 stacks; stacks fade 6 s after the last one lands.

**Skills**

| Skill | Cooldown | Effect | Where from |
|---|---|---|---|
| Ground Slam | 9 s | Hits every creature for 2.5× damage and fills their Stagger | Gold in Pickaxe Strike |
| Smoke Step | 8 s | Vanish and hop back; a blow that lands in the smoke is a perfect dodge and resets every cooldown | Gold in Cart Run |
| Rock Shield | 12 s | Soaks 35% of your HP for 6 s and throws half of each blow back | Gold in Beam Brace |
| Detonate | 6 s | Blows every charge now, 30% harder; with no charges, a blast in front of you | the Burrow King, the first time |
| Spark Chain (Slice B) | 10 s | Lightning through up to 4 creatures: 1.8× damage and 3 element stacks each | the Prism Golem |
| Second Wind (Slice B) | 25 s | Heal 35% and strike 30% faster for 5 s | elites |

**Creatures.** HP and damage grow with the floor: HP × 1.3 a floor, and from floor 3 another ×1.1 a floor; damage × 1.12 a floor, and from floor 3 another ×1.03. Floor 2 is tuned for a brand-new miner; the extra growth is for trained miners with builds (changed in A8, see §9).

| | Floor 1 | Floor 2 | Floor 3 | Floor 4 | Floor 5 |
|---|---|---|---|---|---|
| Tunnel Rat HP / damage | 60 / 6 | 78 / 6.7 | 112 / 7.8 | 159 / 8.9 | 228 / 10.3 |
| Mole Brute HP / damage (armour: plain hits deal 35%) | 250 / 14 | 325 / 15.7 | 465 / 18.1 | 665 / 20.9 | 950 / 24.1 |

- **Tunnel Rat:** a bite (0.66 s wind-up) or a double bite. Comes in groups of 1 to 3 (more on deeper floors).
- **Mole Brute:** a swipe (0.95 s) or a heavy pound (1.35 s). Armoured unless stunned: parry it or stagger it. 42% of encounters from floor 2 down are a lone Brute.
- **Elites:** ×3.2 HP and ×1.45 damage, with one affix (Shielded: a shield of 40% of its HP; Swift: wind-ups 35% quicker; Splitting). About 1 in 15 encounters (more with Appraisal); the 3rd creature you ever meet is always an elite.
- **Burrow King** (floor 5): **1,500 HP** and **18 damage** (fixed, not scaled), a swipe, a double swipe and a two-handed pound. At 55% and 25% he digs down, calls two rats, and erupts under a red ring (parry it for a 2.2 s stun). His second phase winds up 15% faster.
- **Gems from a kill:** the creature's base (rat 1, Brute 3, King 20) × (1 + 0.35 × (floor − 1)), ×5 for an elite, × loot.
- **Fights per floor:** one encounter at a time. Noise from hand swings, Power taps and rigs (also while you're away) wakes it.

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
| Raises | Strength | Agility | Appraisal | Endurance |
| XP a minute (a decent player) | 310 | 315 | 325 | 270-295 |
| Bronze / Silver / Gold | 15 / 35 / 60 hits | 200 / 500 / 800 m | 15 / 50 / 120 | 25 / 70 / 150 |
| Gold teaches | Ground Slam | Smoke Step | +15% loot | Rock Shield |
| Unlock price | free | 8 gems | 25 gems | 60 gems |

- XP for the next level: 36 × 1.17^level. Lv 5 takes about a minute of one game, Lv 10 about 3-4 minutes, Lv 20 about 16 and Lv 30 about 80.
- Medal gates: a stat can't pass Lv 10 without Bronze in its game, Lv 20 without Silver, or Lv 30 without Gold.
- The first swing after a training run hits visibly harder ("Harder!").

## 7. The Forge (gems)

| Upgrade | Effect | Price | Shows as |
|---|---|---|---|
| Master pickaxe | hand mining earns more | 10 × 1.8^level, at most 30 | brass ferrules on the pick's handle (Lv 1 and 3) |
| Drill blueprints | rigs +40% each | 15 × 1.9^level, at most 30 | brass collars on every drill shaft (Lv 1, 3, 6), fitted on your next visit to each floor |
| Coin purse | all coins +25% each | 12 × 2^level, at most 20 | |
| Lucky lamp | more rich veins | 25 × 2.1^level, at most 10 | |

## 8. Town asks

One at a time, 90 seconds apart, never on a timer.

| Who | Asks | Reward |
|---|---|---|
| The smith | 60 Copper (after your first run, once you have some Copper) | a free Master pickaxe level |
| The lift man | win a fight on floor 2 (after the first fight) | one relic roll, as an elite's |
| The trainer | a Silver medal in any game (after your first training) | the next locked station, free (or 20 gems) |
| The smith | 12 Silver (after his first ask, with floor 4 owned) | a free drill blueprint level |

## 9. Fight playtest (bot, A8)

A bot played the fights in real time in the game, at phone size. It taps on the ring with 45% perfect taps. On each red ring it reacts 85% of the time; 40% of its reactions are perfect parries and the rest are early guards (blocks). Before tuning, the bare Pickaxe at Strength 5, Agility 3, Endurance 3 beat the King in 39-44 s with 23-48 HP left, which matches the A4 tuning. Fight times are in-fight seconds.

**Before tuning,** the builds were too strong for the creatures: with one skill and one Rare relic at those same stats, a rat group on floor 3 died in 4-7 s, a floor-4 Brute in 7-11 s and the Burrow King in 14-27 s, with almost no damage taken. So the build hardly mattered.

**The change:** creatures grow faster from floor 3 down (above), and the Burrow King went from 1,100 HP and 16 damage to 1,500 and 18.

**After tuning:**

| Miner | Loadout | Rats ×3 | Lone Mole Brute | Burrow King |
|---|---|---|---|---|
| Str 5, Agi 3, End 3 | bare Pickaxe | | | lost twice (45 s, 49 s) |
| Str 5, Agi 3, End 3 | A: Pickaxe, 2 hones, Ground Slam, Rare Toad in a Jar | 4.9 s, full HP (floor 3) | 7.6 s, full HP (floor 4) | won in 26 s, 102/130 HP |
| Str 5, Agi 3, End 3 | B: Warhammer, 1 hone, Rock Shield, Rare Tuning Fork | 3.9 s, full HP | 12.7 s, 123/130 | won in 28 s, 97/130 |
| Str 5, Agi 3, End 3 | C: Twin Daggers with Venom, 1 hone, Smoke Step, Rare Toad | 9.4 s, 123/130 | 6.2 s, full HP | won in 27 s, 96/130 |
| Str 10, Agi 6, App 3, End 8 | typical: Pickaxe, 2 hones, a Rare Canary (no fight effect), no skill | 13-17 s, 120-144/180 (floor 5) | 21-27 s, 51-125/180 (floor 5) | won in 31 s (112/180) and 40 s (**3/180**) |
| Str 10, Agi 6, App 3, End 8 | bare Pickaxe, no hones | | lost (40 s, floor 5) | lost (45 s) |
| Str 10, Agi 6, App 3, End 8 | A / B / C | | 8.5 s / 16.5 s / 6.6 s | 20 s / 19 s / 26 s |

What it shows:
- **The Burrow King is a wall for an unprepared miner and a real fight for a typical one** (31-40 s, one win with 3 HP left). A build makes him a 19-28 s fight.
- **The three early loadouts are close in strength and play differently:** A (Pickaxe) taps about 35 times and parries a few; B (Warhammer) taps only about 25 times and lives on staggers and the shield; C (Daggers) taps about 75 times and never parries, because Venom does the work.
- **Venom ignores the Brute's armour,** so the Toad and the Venom Daggers beat Brutes far faster than plain hits. That's intended: it's the reason to choose them.
- **Rat groups stay quick** once you're trained (4-17 s). They're the speed bumps between bigger fights.
- **Not measured by the bot:** the full trios (Plague, Bell Wall, Greedy Pick, Martyr, Last Stand, Busy Mine). They're for Daniel to try from the test menu. Greedy Pick is the one meant to be broken.

## 10. Things to watch in a real playtest

- Whether a real thumb parries as often as the bot (40% of reactions). If not, the King may need to come down a little.
- Gold medals are where skills come from, and Gold needs a practised hand. A player without a skill relies on relics and hones (the "typical" row).
- The economy sim has no walking, fights or Forge visits, so real times will be longer than its 14 minutes to floor 5.
