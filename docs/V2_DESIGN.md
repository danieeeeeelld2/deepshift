# Deepshift v2: design

This is Daniel's brief for v2, saved word for word. The build status and the decisions made while building are at the end, under "Build log".

---

We're building Deepshift v2: a deeper version of the game, built around combat and builds. Build it as a separate version next to the current one, so I can compare the two on my phone.

SETUP
- Copy index.html to v2/index.html and build everything there. Don't change the root index.html. Use the save key 'deepshift-v2' so v2 never touches the current save. Copy the icon and manifest links too, with their paths fixed.
- First save this whole message as docs/V2_DESIGN.md, and keep it updated as you build.
- Follow CLAUDE.md: the art style, uniform outlines, no bolted-on details, and check everything at phone size. Keep the town, the art and the tycoon side. This changes what you do in the mine, and why.

THE GOAL
By mid and late game, "what's your build?" must be a real question. There should be many combinations, each one should change how you play, synergies should be strong, and some combos can be broken on purpose. Every reason to go deeper or back up comes from this.

1. WORLDS (why go deeper)
Floors come in worlds of 5. Each world has its own look, its own ore, its own alchemy ingredient, 2 enemy types, and a Guardian on its 5th floor that seals the way down. Ore values still rise every floor.
- World 1, Topsoil Tunnels (F1-5): Copper and Glowcap mushroom. Enemies: Tunnel Rat, Mole Brute. Guardian: the Burrow King.
- World 2, Crystal Caverns (F6-10): Silver, Quartz and Echo Moss. Enemies: Crystal Crawler, Shard Bat. Guardian: the Prism Golem.
- Later, design only, don't build yet: Magma Veins (Gold, Emberstone, Fire Lichen) and Sunken Hold (Mithril, Ghost Pearl).
Reaching a new world is an event: it has a new palette, and the town gains something (World 2 opens the Alchemist).

2. COMBAT (semi-active, one thumb, portrait)
Fights happen in place on the mine floor and last 15-40 seconds while the camera eases in. There is no joystick.
- Tap: strike. A timing ring like Pickaxe Strike; perfect taps crit.
- Hold and release: heavy attack.
- Swipe down: guard. Guarding just before a hit lands is a perfect parry: no damage, and a counter.
- Two skill buttons with cooldowns sit in the bottom corners, plus one potion button.
Enemies telegraph every attack with a wind-up pose and a ring, so the skill is reading and timing, not spamming. HP and damage numbers are big and readable.
Training stats finally matter: Strength is damage, Agility is attack speed and the parry window, Endurance is HP, and Appraisal is crit chance and loot.
Where fights come from:
- Guardians: tap the sealed gate on a world's 5th floor to challenge it. Beat it to buy the next floor. Guardians have 2-3 phases and drop a skill.
- Wanderers: on floors you already own, a creature sometimes crawls out of a wall, every few minutes. Tap it to fight. This is the reason to go back up.
- Elites: about 1 in 15 wanderers glows. Elites are harder and drop a relic.
Losing costs only time: you go back to the lift with the loot you already have.

3. THE BUILD (five layers that combine)
a) Weapon, forged at the Forge. Each one changes how you play:
- Pickaxe: balanced, and also mines faster.
- Warhammer: slow. Hits build Stagger, and a full Stagger bar stuns. Rewards heavy attacks and parries.
- Twin Daggers: fast taps. Every hit adds element stacks.
- Bomb Satchel: a tap places a charge that blows up 2 seconds later; hold to throw it far. Rewards keeping distance and chaining.
b) Element infusion, forged from world ores, one per weapon:
- Shock (Quartz): hits chain to a nearby enemy, and stacks speed up your next skill.
- Venom (Glowcap): stacks deal a % of max HP over time.
- Later: Burn (Emberstone) and Soul (Ghost Pearl).
c) Skills, 2 slots, earned from Guardians and Elites: Ground Slam, Smoke Step (a perfect dodge resets cooldowns), Rock Shield, Detonate (blows up every charge now), Spark Chain, Second Wind.
d) Brews, made at the Alchemist from sets of ingredients. You take one into a fight: Berserker Brew (+40% damage, -30% defense), Stoneskin, Quickdraw (attack speed), Volatile Tonic (bigger bombs).
e) Relics, shown in the Museum, with a set bonus at 3 of a set. Each one bends a rule, and this is where the synergies live:
- Fuse Charm: bombs carry your element, and charges set each other off.
- Thousand Cuts: every 10th dagger hit repeats all the stacks on the target.
- Echoing Bell: a perfect parry casts your last skill for free.
- Miner's Greed: +1% damage for every 10% of the floor quota mined this run.
- Clockwork Heart: below 30% HP, cooldowns run twice as fast.
- 10 relics in total for the slice, in 3 sets: Stormcaller, Plaguebearer and Bulwark.
Example builds. Each must feel different, and I should be able to discover them:
- Storm Bomber: Bombs + Shock + Fuse Charm + Detonate. Plant charges, step back, and one detonation chains across the room.
- Bell Wall: Warhammer + Rock Shield + Echoing Bell + Stoneskin. Read the wind-ups and parry; every parry fires a free slam.
- Thousand Cuts: Daggers + Venom + Quickdraw + the Thousand Cuts relic. Frantic tapping, and the poison stacks explode.
- Greedy Pick: Pickaxe + Miner's Greed + Berserker Brew. Mine hard, then fight; damage is tied to the tycoon side.
Make at least one of these overpowered on purpose once it is complete. That is a feature.
Respec is free at an Armory rack in the Forge, which keeps 3 saved loadouts.

4. ECONOMY (why go back up)
- Gems now come ONLY from fighting (wanderers, elites and guardians), never randomly. Gems buy Forge upgrades and relic sockets.
- Forge recipes mix depths. For example, Shock Daggers need Copper and Quartz, so the top floors stay useful.
- Ingredients grow as nodes on owned floors and also drop from enemies.
- Rigs stay as the idle income. Each vein gets two new rig types to choose from: the Blast Rig, which pays in big bursts, and the Conveyor, which boosts the rigs next to it.

5. WHAT TO BUILD NOW (a vertical slice)
Make Worlds 1-2 fully playable. That means: 4 weapons, 2 elements, 6 skills, 4 brews, 10 relics in 3 sets, 4 enemies, 2 guardians, wanderers and elites, the Alchemist building, Armory loadouts, the new gem sources and the two rig types. Everything else in this doc stays as design for later.
Art: draw every new enemy, weapon and building with the game's own art kit, in the same style. Check each one by hand at phone size. No placeholders in the version you show me.
Build in this order, and commit after each step:
1. The combat core, with the Pickaxe and the World 1 enemies, until it feels good.
2. The other weapons.
3. Elements, skills and relics.
4. Brews and the Alchemist.
5. The guardians.
6. The economy changes.

6. DONE MEANS
- Play v2 from a fresh save to the World 2 guardian, and win with at least two different builds. Note how long it took and anything that felt grindy or unclear, then tune it.
- Write a balance table to docs/V2_BALANCE.md.
- tools/e2e2.py and tools/features.py must still pass on the root game, and add a smoke test for v2.
- Add a test-only menu (?test) that unlocks everything, so I can try builds without grinding.
- Push to main. Give me the v2 link (.../deepshift/v2/) and a short guide to trying each example build quickly.

---

## Build log

| Step | Status |
|---|---|
| Setup: v2/index.html, save key `deepshift-v2`, icon and manifest links | done |
| 1. Combat core, Pickaxe, World 1 enemies | done |
| 2. Other weapons | done |
| 3. Elements, skills, relics | done |
| 4. Brews and the Alchemist | not started |
| 5. Guardians | not started |
| 6. Economy changes | not started |
| Playtest, balance table, smoke test, test menu | not started |

### Decisions made while building
- **Save key.** The original game still reads `deepshift-v2` as its own legacy save key when it has no `deepshift-v3` save. So v2 stores its save under `deepshift-v2` as `{v2:1,d:{...}}`, with no top-level `M`. The original game never picks it up, and v2 ignores any old-format save under that key. Checked both ways in a browser.
- **Home-screen name.** v2 has its own `v2/manifest.webmanifest` (start_url `.` opens v2, not the original), the title "Deepshift v2" and the same icons, so the two can sit side by side on the phone.
- **Strike timing.** A tap is judged when the finger goes down (perfect = the closing ring meets the gold circle) and the swing lands when it lifts. Holding past 0.7 s turns it into a heavy attack (x3 damage).
- **One wind-up at a time.** In a pack only one creature winds up at once, so every attack can be read and parried.
- **Camera.** The fight zooms in (up to x1.3 in portrait, x1.4 in landscape) and fits the miner and the whole pack, centred on the arena.
- **Wanderers.** One per owned floor at a time, placed away from veins. The first appears on floor 1 about 40 s into a new save, then every 2.5-4.5 minutes per floor. They rise out of a burrow in the wall. From floor 2, 42% are Mole Brutes; the rest are packs of 1-3 Tunnel Rats.
- **Losing.** A knockout fades to the lift; gems already earned in the fight are kept, and the creature stays.
- **Lighting.** During a fight the mine's darkness lifts a little and the miner's lamp beam dims, so the creatures read clearly.
- **Weapons.** Pickaxe: 10 damage every 0.6 s, heavy x3, and hand mining +25% while it is equipped. Warhammer: 21 damage every 1.08 s; each hit fills a Stagger bar under the creature's health (heavy and counter hits fill it fastest), a full bar stuns for 2 s, and a heavy hit interrupts any wind-up. Twin Daggers: 4.6 damage every 0.3 s; weak alone, built for element stacks (step 3). Bomb Satchel: a tap plants a charge in front and the miner hops back a step (at most three steps from where the fight began); a hold throws the charge onto the farthest creature; every charge blows 2 s after it is set, hitting everything within about one body length for 17 damage; a parry with the satchel is a point-blank blast. A perfect tap makes a critical charge. At most 5 charges at once.
- **Creature health.** Raised to Tunnel Rat 60 and Mole Brute 250 (x1.3 per floor), so fights last 15-40 s for a person; a perfect bot clears a 3-rat pack in 5-9 s.
- **Element stacks.** Twin Daggers add 1 stack per hit (2 on a crit); other weapons add 1 on crits, heavies and counters; charges add 2 only with the Fuse Charm. Venom: 0.6% of max HP per stack per second, ticking twice a second, stacks last 6 s and cap at 20 (40 with Plaguebearer); guardians take half. Shock: every hit jumps to the nearest other creature for 35% of its damage, stacks cap at 10 and last 4 s, and each Shock stack cuts 0.3 s off both skill cooldowns.
- **Skills.** Ground Slam 9 s, Smoke Step 8 s, Rock Shield 12 s, Detonate 6 s, Spark Chain 10 s, Second Wind 25 s (numbers in V2_BALANCE.md). Echoing Bell repeats the skill you cast last (or your first slot if you have not cast one yet).
- **Relic sets.** The brief names five relics; the other five were added so each set has a theme. Stormcaller: Fuse Charm, Storm Coil, Clockwork Heart. Plaguebearer: Thousand Cuts, Rotting Fang, Spore Sac. Bulwark: Echoing Bell, Iron Hide, Anvil Heart, Miner's Greed. A set bonus lights at 3 equipped relics of that set.
- **Miner's Greed quota.** v1 floors have no quota, so the "floor quota" is the floor's base quota from the economy formula (`quotaFor(D,1)`, 126 coins on floor 1, about 3,300 on floor 5). Hand-mined coins since you came down count; it has no cap.
- **Loot.** The first elite gives Ground Slam and a relic. Every elite gives a relic you don't have (gems once you have all ten), and has a 45% chance to also give one of Rock Shield, Second Wind or Detonate until you own them. Smoke Step and Spark Chain come from the guardians (step 5).
- **Museum.** Open now (the scaffold sign reads RELICS). Inside: socket niches at the top (2 to start; the 3rd costs 25 gems, the 4th 80, the 5th 200), the three set plaques, and the ten relics on cushions. Tap a relic to socket or unsocket it; the curator reads it out.
- **Overpowered on purpose:** Thousand Cuts (Twin Daggers + Venom + the Plaguebearer set) kills an elite Mole Brute in about 4 s with a bot, and Storm Bomber wipes an elite rat pack in about 3 s.

### Daniel's answers (21 Dec 2026)
- **Alchemist:** on the Vault's plot, at the left end next to the Forge. Before World 2 it stands boarded up.
- **Pacing:** a fresh save should reach and beat the Prism Golem (floor 10) in about 4 hours, with idle rig income playing a part.
- **First skill:** the 3rd wanderer you meet is always an elite, and it drops your first skill. After that, elites are about 1 in 15.
- **Distance in fights:** automatic. You stand still and enemies walk in. Planting a charge makes you hop back a step by itself, and Smoke Step also moves you. The controls stay tap, hold and swipe down.
