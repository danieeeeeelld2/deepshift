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

## Done just before handoff (21 Dec 2026)
- **Building bases:** three agents redesigned how each building meets the ground and judged each other's work, and the winner was merged.
  - Each building now has its own footing and a soft warm contact shadow. The shared pale slab is gone.
  - The training hall sits on stone piers over a dark crawl space.
  - Earth banks climb the sides of the mole den.
  - The Mine's base was kept exactly as it was, because Daniel loves it.
  - Tree-root grass now draws in front of props.
- **Cat meow:** replaced with a new synthesized meow, "version 3" (additive synthesis), which Daniel chose from 5 options.
- **Chicken:** Daniel liked none of the 5 new clucks, so the old one stays for now.

## Open work
1. **Cart Run "perfect".** In the code, every 8th gold in a row counts as perfect (`m.combo%8===7`). Daniel thought it depended on reaching the gold from the side, so the rule isn't clear to players. Decide the rule with him.
2. **Museum achievements.** Daniel wants achievements shown in the Museum. Ask whether to build them now or later.
3. **Chicken sound:** still to improve. A real recording would sound most natural.
4. **Soundtrack:** not started.
5. **Tried and rejected; don't redo these without asking:**
   - riding the cage up on the mine floor (Daniel disliked it; it was reverted);
   - a rain pipe and barrel at the Forge (removed);
   - new path-edge grass blades (reverted);
   - the miner drawn anew as a small bent old man (26 December 2026, "horrible"; taken back everywhere the same day). He keeps his design. For any character Daniel knows: a picture first, then his word, then the game.
