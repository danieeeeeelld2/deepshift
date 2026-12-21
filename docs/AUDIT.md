# Deepshift polish audit

Played through at phone size (390x844 portrait and 844x390 landscape, dpr 3, `?test`). Covered the town end to end, every room, the lift room, mine floors 1, 5, 7, 9 and 10, all four mini-games, and every panel. Also tested fast taps, double taps, taps during animations, rotating mid-game, reloading, and returning from the background. Screenshots are in `docs/audit/`.

Status: each item is **fixed** (what changed and a before/after shot) or **left alone** (why).

## Gameplay

- **G1** · Mine floor, supply cart · Tapping the cart walks the miner to exactly 1.1 units away, but the cart panel only opens when closer than 1.1, so it never opens. Happens in both orientations (`tapWorld` cart target vs `nearest()`). · `docs/audit/g1-cart-tap-no-panel-portrait.jpg`, `docs/audit/g1-cart-tap-no-panel-landscape.jpg` · **fixed**: the cart reach is now 1.15, so the panel opens where the walk stops (`docs/audit/fix-g1-cart-before-after.jpg`)
- **G2** · Whole game, coming back from the background · Rigs earn nothing while the app is in the background. Returning to the still-open app pays 0 for the time away. Measured: 1 h away at 7.1K/s gave +0; the reload rule (50%, max 2 h) would give about 12.9M in the cart. The 4 s save timer also keeps moving `lastT` forward while the app is hidden, so a later reload loses that time too. · no screenshot (measured in a test) · **fixed**: coming back from the background now applies the same rule as a reload (50%, after 30 s, max 2 h, into the cart, with the same message), and saves made while hidden no longer move `lastT`. Measured: 1 h away at 3.2K/s now gives +5.76M; 20 s away gives nothing, as before (`docs/audit/fix-g2-background-return-before-after.jpg`)
- **G3** · Beam Brace, landscape · The header plaque covers the top 124 of 390 px, so the top row of cells is half hidden and its rings are cut off. · `docs/audit/v9-beam-brace-landscape-top-row.jpg` · **fixed**: on short screens the grid shrinks to fit between the header and the hint line; portrait is unchanged (`docs/audit/fix-g3-g4-beam-brace-landscape-before-after.jpg`)
- **G4** · All mini-games, landscape · "New best!", level-up, "Rock smashed!" and "Crack spread!" pop up under the header and can't be read. · `docs/audit/v9b-landscape-new-best-hidden.jpg` · **fixed**: pop-ups keep below the header on short screens. While checking this I found that in portrait "Crack spread!" was half under the header and "Rock smashed!" overlapped the streak line; both now sit clear (`docs/audit/fix-g4-pickaxe-landscape-before-after.jpg`, `docs/audit/fix-g4-pickaxe-portrait-before-after.jpg`, `docs/audit/fix-g4-crack-spread-portrait-before-after.jpg`)
- **G5** · Ore Sort and Cart Run, landscape · Ores and rocks spawn hidden under the header, so there is less time to react than in portrait. · `docs/audit/v10-landscape-header-covers-spawn.jpg` · **left alone**: spawning lower would not add visible time; a fair fix means slower falling in landscape, which is a difficulty decision for Daniel

## Visual

- **V1** · Town, Museum (x 25.6) · The EXHIBITS label is painted on the crate's top edge: it sits half off the crate, under the leaning bone. · `docs/audit/v1-museum-label-and-lamp.jpg` · **fixed**: the label now sits on the crate's top board and fits its width (`docs/audit/fix-v1-v2-museum-before-after.jpg`)
- **V2** · Town, Museum · The street lamp at x 26.75 stands in front of the exhibits crate, and its post cuts through the crate. · `docs/audit/v1-museum-label-and-lamp.jpg` · **fixed**: the lamp moved to x 27.3, the gap between the Museum and the Sacrifice machine (the spot the older `TOWN.lamps` list already gave it)
- **V3** · Town, Sacrifice machine (x 29) · The orange pull cord's top end floats in the air beside the brass hood, not attached to anything. · `docs/audit/v2-altar-cord-floats.jpg` · **fixed**: the cord now runs from the hood's right corner down into the machine body, attached at both ends (`docs/audit/fix-v3-altar-cord-before-after.jpg`)
- **V4** · Ore Sort, landscape · The crate stands in the backdrop are wider than the crates and offset from them, so the crates overlap the lower half of the stands and the instruction text runs across a stand. Portrait is fine: there each crate sits on its stand. · `docs/audit/v8-ore-sort-landscape-crates.jpg` · **fixed**: each stand now takes its crate's width and sits right under it, so portrait stays the same (`docs/audit/fix-v4-ore-sort-landscape-before-after.jpg`)
- **V5** · Action panel, landscape · The compact 10 px padding puts the heading and lines on the painted border ("Floor 10" pokes over the edge). The compact h3 and .sm sizes never apply because later rules override them. · `docs/audit/v5-landscape-panel-text-on-border.jpg` · **fixed**: landscape padding is now 10px 16px, which keeps text and buttons inside the stitched margin like portrait and adds 4 px of height. I left the never-applied compact font sizes alone, because turning them on would restyle working text (`docs/audit/fix-v5-landscape-panel-before-after.jpg`)
- **V6** · HUD, Miner XP bar · The percent text is light cream with a dark outline on the gold or dark bar, so it reads as white on dark, against the "text is dark, never white on black" rule. It is low contrast on the gold. · `docs/audit/v6-hud-percent-contrast.jpg` · **left alone**: the dark outline keeps it readable, and plain dark text would vanish on the dark part of the bar, so changing it means restyling the HUD bar
- **V7** · Mine floor, landscape · Rig coin floats such as "+14.3K" rise up under the HUD and get cut off. · `docs/audit/v7-landscape-rig-float-under-hud.jpg` · **fixed**: a float that would rise into the HUD now starts lower, so it finishes its rise below the HUD chips. Portrait is unchanged. A float at the far right edge can still pass behind the sound button for a moment (`docs/audit/fix-v7-landscape-floats-before-after.jpg`, top: before, bottom: after)
- **V8** · Town, landscape · The top of the mine tower (wheel and flag) and the top of the forge chimney are cut off by the screen edge and the HUD, because the unit size is clamped at 58 px. · `docs/audit/v3-landscape-town-top-cut.jpg` · **left alone**: fixing it means changing the landscape scale or layout of the whole world

## UX

- **U1** · Mine floor, landscape · The action panel covers the miner: the rig panel (118 px) covers the boots, and the gate panel with three requirement lines (about 154 px) covers more. With the iPhone home-bar margin, most of the miner is hidden. · `docs/audit/v4-landscape-panel-covers-miner.jpg` · **left alone**: already asked: a shorter landscape panel (text beside the button) would fix it, but it changes the panel's look

## Notes (not bugs in play)

- `mgFinish`, the rooms `stop` and `result`, `chooseTunnel` and `elevatorSheet` are dead code. `mgFinish` would count XP twice if it were ever called again.
- Leaving a mini-game with Done shows "… XP. Again?", but there is no Again button there: you tap the station again.

## Checked and fine

- Town, portrait and landscape: the vault, the forge house and its FORGE sign straps, the hammer sign (chains stay fixed at the top while the sign swings), lamp hooks, the Mine Lift (base untouched), the Training Hall, the mole den, trees and apples, birds, the cat, chickens, butterflies, the welcome-back cart (pays out and empties), the sound button (44x44).
- The smith's hammer really hits the hot bar (phase 0.78), and sparks start at 0.80.
- The forge, training and lift rooms in both orientations. Taps during the rising cage are ignored until it lands. Rotating during the drop works.
- Floors 1, 5, 7, 9 and 10: the lift, gate, veins and rigs. The ceiling crystal gives +1 gem and the floor-7 geode +15 in both orientations. A double tap on the gate or lift button acts once. Reloading mid-floor brings you back to the same floor and spot.
- All four mini-games, in both orientations: a tap during the countdown skips it without scoring, hits add XP right away, a miss resets the run with a 0.7 s pause that ignores taps, Done keeps the XP, XP survives a reload, and rotating mid-game redraws cleanly. No page errors anywhere.
