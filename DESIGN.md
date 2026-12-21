# Deepshift: design notes

## How the game works now
- **Town:** a side-view town in the style of Swords & Souls. Each building is an interactive room:
  - Mine Lift
  - Forge (permanent upgrades bought with gems)
  - Training Hall (4 stats, each trained through a mini-game)
  - Vault
  - Museum
  - Mole Den
- **Mine:** floors you buy once and keep forever.
  - Each next floor costs coins, plus gems on every 10th floor.
  - Every 5 floors there is a gate that needs a miner level and a training-stat level.
  - A lift on every floor takes you back up at any time. There is no floor timer.
- **Income:**
  - Drill rigs on owned floors earn coins all the time.
  - Offline earnings are paid at 50%, for up to 2 hours.
  - Hand mining at a vein adds between 0.5x and 3x of your rig income per second, depending on upgrades, with diminishing returns.
  - Power taps (perfect timing) and gold rushes give short bursts.
- **Training mini-games:** endless runs with a best score. A miss restarts the run, you keep your XP, and a Done button leaves.
- **Ores:** Copper, Silver, Gold and Crystal (`VT`).
- **Extras:**
  - floor panel in the lift
  - power swing
  - welcome-back cart
  - medals
  - rig fanfare
  - gold rush
  - mine secrets
  - a town that grows with progress
  - 3 secret town diamonds (+15 gems each)
  - a living town: chickens cluck, apples swing and fall after 20 taps, birds fly off roofs, the cat meows, butterflies flee, and signs swing on tap

## What Daniel said is missing (December 2026)
- **Not enough to do:** the game feels like one repeating loop with no decisions.
- **The gem system feels broken:** gems drop "randomly" just from playing. They should come from a specific action you work for.
- **Rigs have only one choice:** you buy a rig, and nothing more.

## Ideas being discussed (not final, confirm with Daniel before building)
- **A combat mechanic.**
  - Timing-based like Swords & Souls, but not a 1:1 copy and not repetitive.
  - Several upgradable powers that combine with the training stats.
- **Bosses:** a proposal is a boss at the end of every 3 floors. You must beat it before you can build rigs on those floors.
- **Wandering enemies:** Daniel wants an occasional enemy to appear on floors you have already conquered, sometimes a rare one. Beating them could be the main source of gems.
- **Rejected:** the boss attacking your rigs or floor. Daniel did not like it.
- **More rig types to choose between:** for example a steady drill, a blast that pays out in bursts, and a conveyor that boosts its neighbours.
- **Earlier plans not built yet:**
  - relics, including a sacrifice machine: put in 3 relics for a chance at a better one
  - tiered loot chests in the style of Clash Royale
  - achievements, from basic ones up to extreme-luck ones
  - a soundtrack

## Open work at handoff (21 Dec 2026)
1. **Building bases (floor contest).** Three agents each redesigned how every building meets the ground, then judged each other's work.
   - **Result:** entry3 and entry1 tied at 33.5/50. The neutral judge picked entry3. Verdicts and sheets are in `work/floor-contest/judge`.
   - **Status:** the merge of entry3 into the live game had started in the old chat. If `index.html` still shows the shared pale slab under the buildings, it has not been merged. In that case, merge entry3 with these rules:
     - **Mine:** keep the current Mine base EXACTLY as it is. Daniel loves it. Only the existing grass on its left must draw in front.
     - **Training Hall:** drop entry3's pale sand ramp. Use entry1's flat stone piers with a dark crawl space.
     - **Mole Den:** use entry1's narrow soil that climbs the dome's sides, with a lumpy edge and an opening in front of the door with the stepping stones. Use few pebbles.
     - **Museum:** remove the leftover moss "pills".
     - **Altar:** bed the iron runner in a low soil mound, not on wood blocks.
     - **Grass:** no new grass at all. Existing tufts are only drawn after the buildings and props.
     - **Shadows:** keep the soft warm contact shadows, under every prop too.
2. **Animal sounds.** Daniel finds the current cat and chicken sounds "digital, like a 1970s synth".
   - He wants realistic, cute sounds in the spirit of Minecraft's high-pitched kitten meow and its soft hen clucks.
   - Five synthesized pitches (methods A–E) were made. The brief is in `work/sound-pitches`.
   - Daniel picks one, and it goes into `VOX` as a base64 WAV (keys `cat` and `ck`).
3. **Cart Run "perfect".** In the code, every 8th gold in a row counts as perfect (`m.combo%8===7`). Daniel thought perfect depended on reaching the gold from the side, so it isn't clear to players. Decide the rule with him.
4. **Museum achievements.** Daniel wants achievements shown in the Museum. Ask whether to build them now or later.
5. **Soundtrack.** Not started.
6. **Tried and rejected:**
   - riding the cage up on the mine floor (Daniel disliked it; it was reverted);
   - a rain pipe and barrel at the Forge (removed);
   - new path-edge grass blades (reverted).

   Don't redo these without asking.
