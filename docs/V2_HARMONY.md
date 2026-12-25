# Deepshift v2: the harmony pass

> Daniel's message of 2026-12-23, word for word. It wins over every earlier message and design doc where they disagree. The progress table is at the end.

Finish and deliver what you're working on now, then start this. Read it all first; the order of work is in §8.

**Daniel's approval:** you may change anything in v2 from A to Z to bring the game into harmony. Merge features, remove them, replace them or redesign them from scratch, without asking about each one. §4 lists the few exceptions. Where this message disagrees with earlier ones, including the design docs, this one wins.

**The goal:** every part of the game belongs with the others. Nothing feels forced, and nothing exists only to solve a problem that we created ourselves.

## 0. How to read Daniel's notes (a standing rule: also add it to `CLAUDE.md`)

Daniel has noticed a habit: he points at a problem, and the fix is to do the exact opposite of what he pointed at. He says a movement is too small, and it comes back as the biggest, wildest movement possible. Then that's the new problem. The digging swing in §5 is a good example of where this leads.

A note tells you what's wrong. It doesn't tell you to run to the other end. The opposite is not always the best answer, and often isn't.

For every design note, from now on:

1. **Find the ideal on your own.** Ask what this thing should look, move or sound like at its very best, for this character, in this place. Start from that, not from the current version pushed the other way.
2. **Find the real cause.** "Too small" may really mean stiff, weightless, badly timed or hard to read. Fix what makes it feel wrong, even if it isn't the thing he named.
3. **Try a few versions across the range:** a gentle change, a medium one and a strong one. Put them side by side, in the real scene and at real size, and choose the one that looks most natural.
4. **Before you push, ask:** would he now complain about the opposite? If so, you went too far.
5. **Keep what was already good.** Change only what the note is about.

This applies to every note in this message too.

## 1. The forced-feature test

Put every feature in the game through this test: each building, upgrade, currency, resource, stat, enemy rule, reward, gate, timer and mini-game. Judge as someone who has only just opened Deepshift and is very judgmental:

1. **Does it feel forced?** Would he say, "The creator didn't know what to do here, so he put this in. Wow, how convenient"?
2. **What problem does it solve, and did we create that problem?** If the problem exists only because of another feature of ours, remove the problem, not just its symptom.
3. **What does it take from the rest of the game, and what does it give back?** If it could be cut out without anything else noticing, it isn't part of the game yet.
4. **Would a player do it because he wants to,** or only because the game makes him? A chore is a fail.
5. **Can you explain why it's there in one plain sentence about this world,** without mentioning balance or game design?

Be strict, and question the very reason each thing exists. "It works" and "it took a long time to build" are not reasons to keep something.

### Then test the features against each other

Judging each feature alone isn't enough. Two things can each look fine and still feel like they come from different games. And something that feels forced alone can feel completely natural once the thing next to it changes. So run the forced test on the **relations** too:

- **Map how the features connect.** For each one: what feeds it, what it feeds, and what the player usually does right before and after it. Look closely at features with no connections, and at pairs that sit side by side without touching.
- **For every pair that meets, or should meet, ask:** do they help each other, ignore each other, compete for the same job, or contradict each other?
- **Look for the change that makes two things fit.** If adjusting both of them, or only one, puts them in harmony so that neither feels forced any more, do that. It's the best fix there is, better than judging each one separately and removing it.
- **The connection must be real.** Each one should make the other more interesting to play. Paying for A with a resource from B isn't harmony by itself, and neither is a bonus that links them only on paper. The new connection has to pass the five questions too.
- **Don't force everything to connect to everything.** Some things are lovely precisely because they're simple, like petting the cat.
- **Look at groups as well as pairs:** a whole building, a whole trip down and back up, a whole evening of play. After every change, check its neighbours again, because fixing one relation can break another.

### Fixing what fails

Choose in this order:

1. Change it together with its neighbours so that they belong together.
2. Merge it into something that already belongs.
3. Redesign it from the start.
4. Remove it.

If a feature exists only to patch a problem we created, go straight to removing the problem. Never fix anything by adding another system on top. A smaller game where everything connects beats a bigger one full of parts.

**Two examples from the brainstorm, both dropped:**

- Creatures jam your mines, and you go down to free them. Daniel: it feels like a chore.
- Defence towers that kill the creatures who attack the mines. We'd be inventing a problem just to sell its solution.

**Watch for neat tables too.** If something exists because every row needed the same number of entries, it's filler.

## 2. The biggest failure: the core loop

Deepshift began as a pure mining tycoon. Then came combat, and things worth buying that don't just make more money. The two halves don't fit, and this needs rethinking from A to Z. Daniel's words, in short: you buy more mines, and then what?

- If all prices rise with your income, nothing really changes. You bought them for nothing.
- If they don't, you buy lots of mines and drown in money.

**Daniel's direction:**

- **You do the mining.** When you need a certain ore for something, you go and dig it yourself.
- **Mines (the rigs) are not the heart of the game.** They're more of a luxury that gives you a bonus.
- **Mining, mines and combat join in a smart way that feels natural,** as if the game had always been built like that.

How to join them is yours to solve, and the solution must pass §1 like everything else. Design it around the active combat, which now goes into v2 (§4).

**Your loop must answer these:**

- After 20 hours, why does the player still go down into the mine?
- At 1 hour, 5 hours and 20 hours: what does he want next, and how will it change the way he plays, not just his numbers?
- What are coins for, so that they never become worthless and never become a treadmill?
- What does a mine give him that he's glad to have but could live without?
- Can you explain the whole loop to a new player in two sentences?

If you need a table to explain it, it isn't natural yet.

## 3. How to work

1. **Make it safe to go back.** Before changing anything, tag the current version in git and keep it playable at its own link, so Daniel can compare old and new. Existing saves must keep working. If you remove something he already paid for, give back fair value.
2. **Judge first.** Use a fresh agent that hasn't seen the code, the docs or our reasons, and let it play a new save. It gives every feature a verdict: belongs, or forced, with one sentence why. It also names the pairs that clash, ignore each other or do the same job. Then add what it couldn't see, such as the late game.
3. **Write one page for Daniel:** the verdicts, the pairs you'll bring into harmony and how, what you'll merge, redesign or remove, and the new core loop in two sentences. Send it, and carry on without waiting for an answer.
4. **Build the core loop first,** together with the active combat (after the quick steps in §5–§7). Everything else depends on it, and some forced features will disappear on their own once it's right.
5. **Then go through the rest, one area at a time.** After each one, push and send a link that opens right at the change, with a few lines: what was forced, what you did, and why it belongs now. No six-hour silences.
6. **Judge again at the end** with another fresh agent on a new save. Fix what it still calls forced, and repeat until it finds nothing serious.

Check the economy in the simulator at 1, 5 and 20 hours. The player should neither drown in money nor run in place.

## 4. What to protect, and what's approved

Daniel loves these. Connect them better, but if one of them fails the test, ask him before removing it or changing what it is:

- the feel of the active combat, and the dodge most of all
- the look of the valley, the buildings, the characters and the animals
- the Museum you walk through
- relics as odd, specific objects, with builds the players discover themselves
- the real risk: a lost fight destroys the relics you carry
- endless training runs, and floors you keep forever

**The active combat goes into v2: approved (23 Dec).** Daniel says it looks excellent. It replaces v2's old fights completely, and this cancels every earlier "don't merge" note.

- **Bring it in exactly as it feels now:** the same timing, reach, dodge, controls and difficulty. Connecting it to the game must not change how it plays.
- Fights start naturally from the mine itself. Weapons, skills, spells, potions, elites, guardians and the risk to carried relics all work through it.
- Remove the old ring-and-guard combat and anything that only served it, including its tutorial lines and its effects on training stats. Don't leave two combat systems side by side.
- Bring it in as part of building the core loop, so they're designed together. Keep the separate combat page as a quick test place that uses the same code.
- **Relics:** many were written for the old ring and guard, and won't work any more. Where a relic breaks, use its new version from `V2_RELICS.md`, once it passes the test in §1. Tell Daniel which ones changed. He hasn't approved that list as final, so treat it as a first version he can still change.
- Check that old v2 saves load properly, with their gear and relics.

**The ores are different,** because the loop depends on them. Put `V2_ORES.md` through the same strict test and drop whatever fails, even if some ores end up with fewer uses than others. Then build only the part the loop really needs. Daniel's rule still holds: ores are not a ladder, and none of them ever becomes useless.

## 5. Mining sounds, animations and the rat's jaw

These are small and separate from the loop, so do them **first**, in quick steps, and push them on their own. Digging by hand is about to matter even more, so it has to look and sound good for hours.

**Mining sounds.** Daniel: everything around digging is terribly noisy and unpleasant.

- Go over every sound in the mine: the pick on the rock, falling chips, Power taps and streaks, coins, the rigs, the cart, and anything that repeats.
- Replace the harsh ones with sounds that are soft by nature. Don't just turn them down. The pick should be a short, warm, earthy knock, not a sharp metallic clang.
- What you hear every second must be the gentlest sound of all. Use several variations with small differences in pitch and loudness, so it never feels like a loop.
- Many sounds at once must not add up to noise. Limit how many play together, keep the rigs far in the background, and don't play a coin sound for every single swing.
- Test it as a mix: two minutes of digging beside working rigs, not one sound at a time. Send Daniel a page with old and new side by side, including that two-minute mix.

**The miner's digging swing.** It looks goofy and wildly exaggerated: he throws the pick from far behind his back, over his head and down onto the rock at full force, on every single swing.

- This is steady work he does all day, not a finishing blow. Give him a small, relaxed, economical swing: lift the pick to about the height of his head, in front of him or just above the shoulder, let its weight do the work, then a small bounce off the rock and back.
- Don't overcorrect into a tiny, lifeless tap either (§0). It should have real weight and rhythm, and still be satisfying to watch a thousand times.
- The body helps a little, with a slight bend and a shift of weight. The arms stay close to him, and nothing whips around.
- Keep the big overhead blow for moments that earn it, such as a heavy attack. A perfect Power tap can be a bit stronger than a normal swing, but still natural.
- This replaces the note in `CLAUDE.md` that his hands go back behind his head, as far as digging is concerned. Update that note.
- Keep the digging speed and the income the same.

**The rat's jaw.** Daniel: it looks as if someone broke its jaw and stuck it back on with a glue stick. This is his second note about it, so don't patch the current jaw again. What's wrong:

- The head is a complete, closed shape, and the jaw is a separate sausage poking out from under it. They don't share an outline, so it looks stuck on.
- The jaw starts far back, near the neck, and ends well before the snout does. So the mouth doesn't close, and the front tooth hangs in the air with nothing below it.
- When it opens, the piece swings down by itself, while the cheek doesn't move.

Redraw the whole head as one piece: snout, cheek, mouth line and lower jaw belong to one skull. When it's shut, you see a natural mouth line and a small chin under the snout, with the teeth sitting in the mouth. When it opens, the jaw hinges at the back of the cheek, and the skin of the cheek stretches with it. Look at how real rats' heads are built, then draw it in the house style. Check it shut, half open, wide open, biting, hurt and squeaking, in close-up and at game size. Keep the rest of the rat as it is.

**Then go over every animation in the game,** for all characters, creatures, animals and moving objects, in v2 and on the combat page:

- Natural, never exaggerated. The movement fits the weight of the thing and the effort of the action.
- What a hand holds lines up with that hand, in every frame. The grip sits on the handle, the tool turns with the wrist, and both hands stay on a two-handed tool. Nothing dangles in the air, floats beside the hand, slides along it or cuts through the body.
- Check each one as a strip of frames, close up, and also at normal speed. A frame can look fine while the movement looks silly.
- Don't change how the active combat feels: its timing, reach and dodge stay exactly the same.
- Send a short before/after clip or frame strip of the digging swing first.

## 6. Music while he plays v2

There's no music in v2 yet, only the six pitches on the `music/` page. When this message is done, Daniel wants to play v2 with music in it. This is an approval to put it straight in, without another round of pitches.

**The mood:** calm and pleasant, but adventurous. Like setting out from a cosy village on a fine morning, with somewhere exciting to go. It should have a gentle forward pull, not a sleepy lullaby and not an epic battle.

**The instruments:** harp and flute lead. The harp gives the rolling movement and the flute carries the tune. Around them, softly, use what gave round 2 its sense of adventure: short strings, a warm French horn answering in the distance, a light hand drum and plucked bass. None of the six pitches has this mix yet: "The Green Valley" has the harp and flute but is only calm, and round 2 has the adventure without them. So write a new arrangement or a new piece, whichever sounds more natural.

**The sound:** real recorded instruments only, with the VSCO 2 samples and the sampler you already have. Nothing synthetic.

**In the game:**

- Town and buildings: the full piece, softly in the background.
- The mine: the same tune, quieter and sparser, mostly harp with a little flute, so the two places feel like one world. Fade gently between them.
- Fights: the music drops low, so the attack warnings stay clear.
- It sits well under the sound effects, loops without a seam, and stays pleasant after half an hour.
- Its volume is set in the new settings menu (§7). On iPhone, start after the first tap, and pause when the app goes to the background.
- Load it separately, so it doesn't slow the start.

**Make it easy to replace.** Daniel is composing the game's real music himself in FL Studio. Yours keeps the game company until his is ready, so swapping it should only mean replacing a file and its loop points. Write those steps in a few lines in `music-src/town/README.md`.

Do this right after §5, so he already hears it in every link you send.

## 7. A menu button and a settings screen

Add a small menu button that opens the settings. Keep it to the very basics:

- SFX volume
- Music volume
- a clear way back to the game

Nothing else for now. Both settings are remembered. Sliding all the way down is off, so this replaces the horn button on the top bar: the menu button takes its place, and the bar doesn't get more crowded.

**The look matters most here.** It must not look like something an AI made. It should feel like the settings of a beloved old hand-drawn game, with the nostalgic charm of Swords & Souls, but beautifully crafted, as if an artist drew every part of it by hand for this game. Take the feeling, and don't copy its actual menu.

- Make it an object from this world, designed as one natural whole, not a panel with sliders on it. One direction to consider: a wooden board let down on ropes, like your knock-out sign, where each volume is a real thing you move, such as a lantern sliding along a rope or a brass lever in a slot. If you find a better idea that feels more natural here, use it.
- The two controls belong to one family but can't be confused, each with its own small drawn picture. It's clear at a glance what they do and how high they're set.
- They feel good to touch: they follow the finger exactly and settle softly. The SFX control plays a short, gentle sound when you let go, and the music changes while you drag.
- The menu button is a small drawn object in the same style as the other plates, not a generic gear or three lines, but still obviously the menu.
- The game pauses while the settings are open, also in the middle of a fight. It works with one thumb on the phone, upright or on its side, and with mouse and keyboard (Esc opens and closes it).
- Before you push, put it next to a picture of the town. If it looks like it comes from a different, cheaper game, it isn't done. Send Daniel phone and desktop screenshots.

## 8. The order of work

1. Finish and deliver what you're working on now. Then save that version at its own link (§3).
2. Quick steps, each pushed as soon as it's ready: the mining sounds, the digging swing and the rat's head (§5), then the music (§6) and the settings (§7).
3. Judge the features alone and against each other, and send Daniel the one-page plan (§1, §3). Carry on without waiting.
4. The core loop, together with the active combat (§2, §4).
5. The rest of the game, one area at a time, each with a link. Go over the remaining animations (§5) along the way.
6. The final judge on a new save, and fix what it finds.

After every step: push, a few lines on what changed, and a link that opens right there.

---

# Addition of the same day: learning and difficulty

> Daniel's second message of 2026-12-23, word for word. It belongs to §4 (the active combat goes into v2) and is built as part of the same work.

Don't stop what you're doing. Build this in when you bring the active combat into v2, as part of the same work.

One correction to the harmony message: it says to bring the combat in with "the same difficulty". Keep the same feel (timing, dodge, controls), but the difficulty now follows the curve below.

## 1. New players meet the mechanics naturally

Someone has just installed the game and knows nothing. He should discover it by playing, never by reading.

- One new thing at a time, at the moment he first needs it, in a place where a mistake is cheap. Let him get comfortable with it, then use it for real, then combine it with what he already knows.
- The situation teaches, not text. A slow, obvious blow that begs to be dodged teaches the dodge. At most, one short line from a character.
- Don't show buttons, buildings or systems he can't use yet. Each one arrives when it has a reason to.
- Spread new mechanics over the whole game, so there's always something left to discover.

## 2. It really gets harder

Today's fight with the rats and the mole is already fairly hard. That's too much for the beginning. Start medium-easy (never trivial), let today's level come later, and keep climbing well beyond it.

The trap to avoid: the player gets stronger, the enemies' stats grow to match, and it all cancels out. There are more tools and more mechanics, but every fight is as hard as the first one. That feels like no progress at all.

- Harder means the enemies ask more of you, not just that they have more health and damage: new attacks, trickier rhythms, feints, less time to react, and creatures that work well together.
- The player should feel both kinds of progress. New places demand more skill than before. And when he goes back to an early floor, what once scared him is now easy.
- Not a straight line. Pressure builds, peaks at a boss, then eases for a while before it climbs again.
- Always fair. When he loses, he knows why and what to try next. No enemy needs one specific weapon or move.

## 3. Bosses to look forward to, and to fear

- Truly hard. A boss is a wall that you have to learn. Beating it for the first time should feel like a story worth telling a friend.
- Fear starts long before the fight. You see signs of it, hear it through the rock, and people in town talk about it. By the time you stand at its door, you hesitate.
- Each boss is a character of its own, with its own way of fighting. It tests what its world taught you, then surprises you with something new.
- It gets more dangerous as the fight goes on, and every attack can be read and learned.
- Each boss is clearly harder than the last.

## 4. Check it

- Measure how often players of different skill win each fight, from the first rat to the last boss, with the gear they'd really have by then. If the line is flat, the curve has failed. As a first target, most new players win their first fight, and almost nobody beats a boss on the first try.
- Let a fresh agent start a new save with no explanations, and note where it gets confused or stuck.
- Send Daniel links straight to three fights, with fitting gear: the first one, one in the middle, and a boss.

---

# Addition of the evening of 2026-12-23: everything carries weight

> Spoken in Hebrew, word for word as it arrived (speech to text).

לא, אתה צץ שם, כאילו, זה פשוט אתה צץ שם משום מקום, במקום שהאנימציה כזה, לא יודע, זה פייד אין משהו כזה, לא יודע.
או לפחות שתעשה ספון על הדלת, אתה יודע, לא סתם על ה... ליד.

צריך שיהיה בלנס וכאילו חלק משמעותי במשחק, לכל אחד כאילו מכל אחד מהאספקטים במשחק, לא רק לאיזה משהו, לנישה אחת שאנחנו מתמקדים, אלא הכל צריך להיות מטרה. וגם דבר שקשור לאחד מהאחרים. דברים שמדברים עליהם זה המיין, הפורג', המוזיאון, הוולט והבית ספלים, לכל אלה וגם לכל הפיצ'רים שבתוכם.

מבין כל הפיצ'רים צריך להיות, שזה פשוט מתאים אחד לשני, שזה כאילו כל המשחק פשוט משתלב, אתה מבין? בלי להרגיש מאולץ, בלי שזה ירגיש כאילו למתכנת לא היה רעיונות למה לשים, אז הוא פשוט כאילו חיבר את זה בצורה מאוד כזה נוחה וכזה מוזרה. מבין?

אני מוסיף איזשהו טוקן במשחק, איזה משהו כזה, זה לא יודע, איזה סוג של עופרת חדשה שאפשר לעשות טריידים. כאילו טריידינג. צריך כאילו לא רק המשהו הספציפי שעכשיו רק אתה תקדיש בשבילו, זה יהיה כאילו התרומה היחידה של החומר הזה. צריך שגם לכל חומר יהיה, אתה יודע, ממש, לא רק מחוץ לנישה שלו, יותר מטרה גם כללית כזאת, אבל גם כמה דברים ספציפיים, אתה מבין מה אני אומר? וזה תקף לכל אורין, והאורים, אני לא זוכר מה סיכמנו, אבל תעדכן אותי שאתה יודע מה סיכמנו לגבי אורים, איזה אורים זה יהיה ספציפית.

תוסיף גם דגש חזק על כל דבר שהוא מוסיף למשחק, שישמר את האיכות הנוכחית של המשחק בו, שלא עכשיו יוסיף לי סלאקרים שיגררו את כל המשחק אחורה משום רק בגלל שהוא יתעצל, אתה יודע, לעבוד על אנימציה טובה ועיצוב כאילו יפה על ההתחלה.

גם עבודה על האנימציות, כאילו, רוצה משהו ספציפי, אני רוצה כל פעם שיש אנימציה שיכולה להיות טיפה מסובכת, או שסביר שיהיה בה גליצ'ים, או שהיא נראית לא טבעית, אני רוצה תביא כמה agents כאילו שלא ראו את המשחק הזה אף פעם, ושיראו את האנימציה, ושכל אחד כאילו יביע את דעתו, ואם מחליטים שעושים לזה תיקון, אז כל אחד מביא גרסה שלו, והם משווים ביניהם איזה אחד עדיף, ואז כאילו זה יהיה האחד שנבחר. אתה מבין?

גם שלא יהיה, אחד הדברים שאני לא אוהב בעיצוב גרפי זה כפילות אובייקטים. אם אני רואה נגיד אובייקט ששתי מטר לידו יש פשוט העתק הדבק בדיוק של אותו אובייקט, זה טיפה מוזר.

וגם אם יש סתם אובייקטים כזה עם קווים עליהם, שכזה הקווים לא אומרים כלום, והם כזה, אם אתה מסתכל מרחוק זה נראה טוב, אבל אם מסתכל כאילו לפרטים זה פשוט נראה, זה נראה כאילו, ולא לא הגיוני, כאילו למה?

זה מעדכן ל-V2, נכון?

**How it is read:**

1. **From floor to floor through the door in the mine:** he pops up out of nowhere, beside it. He has to arrive in a real animation, or at the very least right at the door. (The ride in the lift is good as it is.)
2. **Every part of the game has weight.** The Mine, the Forge, the Museum, the Vault, Potions & Spells and every feature inside them: each is a goal of its own and hangs together with at least one of the others. Not only the part we happen to work on.
3. **The features fit one another by nature**, never by a convenient bridge.
4. **Trade:** something that can be traded, perhaps a new ore. It must not be good for that alone. The same goes for every material: a general use outside its own corner, and a few particular ones.
5. **Whatever is added is as good as the rest of the game from its first version on**, in drawing and in animation. Nothing "for the start".
6. **Animations go before a panel** (now a standing rule in `CLAUDE.md`).
7. **No copies** of one object near each other, and **no lines that say nothing** (both in `CLAUDE.md`).
8. All of this goes into v2.

---

## Two more notes of 24 December, word for word

**The ladder, upward:**

> תעשה גם שאפשר לעלות בסולם קומה למעלה כמו שאפשר לרדת קומה למטה

**The gamble:**

> There has to be a "gambling-like" aspect that plays a major/significant role enough in the game so that the player could benefit from it throughout any part (progression) in the game. That includes absurdly wanted/rare factors that would be highly talked about throughout the games community. But it has to fit in to the game naturally, feel free to change all aspects of the game for it to fit best and make sure it wont look forced, unnecessary and that it solves a problem that looked like you created for it

**How it is read:**

1. A gamble that matters at every stage of the game, from the first hour to the last, and pays off at every stage. Not a side stall.
2. In it live a few finds so rare and so wanted that players talk about them with each other.
3. It grows out of this world and this mine, and everything else may be changed so that it fits. The five questions of §1 above decide: not forced, not unnecessary, no answer to a problem that we made ourselves.

---

## Far more variety in the fights (24 December), word for word

> גם הייתי רוצה שיהיה יותר תוכן לחימה מאשר רק ללכת במסדרונות באותו אורך שיש בהם קרבות. צריך הרבה הרבה יותר גיוון. תשאל אותי את השאלות שאתה צריך לפני שאתה מתחיל לעבוד עח זה

He asked to be asked first. The questions, and his answers:

| Question | His answer |
|---|---|
| Where should the new fights take place? (caves behind the wall, a new one every trip; every floor a place of its own; both) | None of the three, in his own words: "צריך משהו מעבר לזה. מעבר למסדרונות וחריצים. אפשר שיהיה גם במסדרונות אבל צריך משהו שמתעלה על כל זה ושירגיש לא repetitive. כמו שבterraria יש קרבות רק 2D אבל כל אחד מרגיש שונה לגמרי מהשני בכל מובן" |
| How does the miner move in them? The roll stays exactly as it is. | **A jump button and platforms**, as in Dead Cells |
| Which new creatures? | **Every world has creatures of its own** |
| Which special fights, besides beating everybody in the room? | **A lair to rob, a chase, the defence of the machine** (not chosen: a fight on a moving cart or in the lift) |
| Which big fights? (a giant that digs, a run for your life, a boss taken apart piece by piece, an invasion; each named after its example in Terraria) | "הקונספטים האלו טובים, אבל הם העתק ישיר של הבוסים מterraria." The ideas are good, but they must be **our own, not copies of Terraria's bosses** |
| Can the pick break the rock itself, also in a fight? | **Places that break**: cracked walls, pillars, ledges. The rock stays drawn as it is |
| 11 buttons today, 12 with the jump. What gives way? | **Fewer and bigger ones**: skills and spells share 2 buttons, one button for the bottles, 8 in all |
| What does a defeat take? | "בנתיים אני נוטה לאופציה הראשונה אבל אני חושבשמערכת הרליקים צריכה שינוי בפני עצמה." For now: **one chance to take revenge** (the creature that beat him takes the relics and wears them; beat it on the next trip and all come back; lose again and they are gone for good) |
| What is wrong with the relics today? | "יש הרבה רליקים, אבל כל אחד הוא פשוט דרך לגרום לך להוריד יותר. כך שיש שילוב אובייקטיבית הכי טוב ואין באמת מקום ליצירתיות כמו בslay the spire." |
| How long is one adventure, from going down to coming back with the haul? | **3 to 5 minutes**, and one may leave in the middle |

**How it is read:**

1. A corridor may still be one kind of place. But no two kinds of fight may feel alike in any respect: the shape and size of the place, how one moves in it, who is in it and what they do, what one wants there, how it ends.
2. The jump and the platforms go into the active combat. What he loves about it, above all the roll, keeps its timing, reach and feel.
3. Big fights come out of this mine and this miner, and nobody should be able to say "that is the one from Terraria".
4. A relic that only means more damage fails. A relic changes what one does, and which one is best has to depend on the rest, so that there is no best set.
5. The gamble above and this belong together: both ask what waits down there and how far one dares to go. They are designed together and shown to him before they are built.

---

## Three notes of 24 December on what he plays now, word for word

**The dashed line on the buttons** (it replaces "the dashed line stays" of `docs/V2_POLISH.md`):

> גם תוריד את האווטליין המקווקוו שנראה ai שמסביב לכל כפתור לבן (או שתשאיר אותו אבל רק בחלק מהכפתורים לשיקול דעתך)

**Walking and digging in the mine:**

> גם כרגע שאתה הולך במכרה היד של הדמות נעלמת בהליכה וגם הדמות כאילו מנסה להיבדק לכל אוייבקט interactable ככה שהליכה ישרה במכרה יוצאת תקועה ולא חלקה. גם האנימציה של החציבה נראת מוקצנת ולא טבעית

**How it is read:**

1. A dashed line inside every frame says nothing about the thing it is drawn on, and that is why it looks machine-made. It goes from every button, plate and panel. A stitch stays where something is really sewn: the cap, a leather pocket, a belt.
2. An arrow is a walk, no more. Nothing in the mine may stop, slow or pull him while he walks. This replaces "an arrow walks to the next stop" of the earlier plans, for the mine.
3. Both his hands can be seen while he walks, whatever he carries.
4. The digging: the size of the swing was brought down the day before, and it still looks exaggerated. So the size alone is not the cause.

## His notes of 24 December after playing on his phone, word for word

**The money and the gems at the top:**

> אני גם שמתי לב כשאתה נכנס למיינינג שיפט, אז יש לך את הכפתור, את האזור של כאילו איפה שאתה רואה כמה כסף יש לך, ואני שם לב שהמספר הזה משתנה, אז גם הגודל של האוטליין, כאילו הלבן, של הבקראונד הלבן הזה של הכפתור משתנה, וככה זה גם מזיז כל פעם שמשתנה לך הכסף את זה של היהלומים, זה כאילו מזיז אותו טיפה שמאלה וימינה כל פעם, אז תשנה את זה ככה שהגודל לא, כאילו זה לא יזיז את זה, קודם כל לא יזיז את הכפתור שליד, זה לא כפתור אבל כאילו אתה יודע את הדבר הזה של הג'יימס ליד, את המספר של הג'יימס, שלא יזיז את זה, וזהו כן.

**The door between the floors, and the lift:**

> גם שמתי לב, אם אתה בדלת, אם אתה נגיד בדלת של קומה, אם אתה בדלת של נגיד פלור 3, קודם כל יש שם השלט של פלור 3 זה רק שלט של למטה. זה לא שלט של למעלה, וגם כשאתה עומד על הכניסה, אז כאילו זה נותן לך את האופציות, זה נותן לך את שתי כפתורים של go up ו-go down, אבל אם אתה עדיין על האזור של הדלת, ואתה זז טיפה, אז זה מוריד את האופציות, וכאילו זה לא מחזיר אותן. זה כאילו, אם אתה על זה, ואתה זז טיפה, ואתה עדיין על זה, זה מוריד את האופציות.

> גם זה ככה על המעלית, אם אתה באזור של המעלית ואתה זז טיפה, כאילו אם אתה זז טיפה, אז זה מוריד את האופציות של הקומות וכאילו הכל, אתה צריך כאילו לצאת משם ולחזור לשם בשביל שיופיעו עוד פעם האופציות, צריך שכל פעם שאתה באזור הזה, בדלת של המעלית, יהיה את האופציות.

**The arrows and the presses:**

> תוריד את הדבר הזה שברגע שאתה לוחץ, שברגע שאתה לוחץ בטלפון ספציפית, ברגע שאני לוחץ פעם אחת על חץ ימינה, זה פשוט כזה, זה ממשיך לזוז ימינה. זה כאילו ממשיך לזוז ימינה, וכאילו לא מפסיק. צריך להיות שזה כאילו, אתה יודע, על זה.

> גם הדבר הזה, זה שכאילו, ברגע שאתה לוחץ פעם אחת, אז זה ממשיך לאותו כיוון שלחצת עליו, זה יוצר דיליי ברגע שאתה רוצה לשנות כיוון. אז כן, צריך לשנות את זה.

> אין, זה הכל גליצ'י, אני שם לב עכשיו, כל פעם שאתה עובר ליד איזה מקום, אז זה פשוט כאילו, אני נגיד עובר על ה-supply cart, וזה מראה לי את האופציות של, אני יודע, לשפר את הפיקקס, ולעשות כל זה, ואז כשאני לוחץ על שיפור, במקום לשפר זה פשוט זז למקום שלחצתי עליו, זה כאילו לא קולט את זה, ובגלל שזזתי זה עכשיו פתאום לא מופיעות האופציות של ה-supply cart, זה כאילו גליצ'י.

> ונראה לי בעיקר מה שעושה את כל הלאגים האלה, זה האופציה של הדבר הזה שברגע שאתה לוחץ על מקום, הדמות הולכת לשם. ככה הכפתורים, הם, זה כאילו גונב להם את האינפוטים, ככה שבמקום ללחוץ על כפתור מסוים, זה פשוט הולך למקום שמעל הכפתור הזה.

> אני רוצה אז שתוסיף בשלבים של מה שאתה עושה, שבדיקה יסודית של באגים ושכל הכפתורים שההיטבוקס של הכפתורים הוא מדויק ושאין אובררייט של שתי היטבוקסים כאילו של אינפוט.

**The look:**

> צריך לעשות את המול טיפה יותר חמוד.

> וגם דגש גדול על לעשות שהעיצוב של הדמויות לא ייראה AI, וגם לתת טיפה יותר כאילו טקסטורה לדברים, שלא ייראה AI, שיראה כזה מצויר ביד.

> גם צריך כרגע כל פעם שיש הודעה, האוטליין שלה טיפה יותר רבה ממה שהוא צריך להיות.

> אני רוצה לתת לך כאילו צ'ופר, כאילו תזכור, הדמות של הפורג' איך שהיא מעוצבת זה מצוין, גם האנימציה שלה עם הסדן, עשית את זה כמו שצריך.

**The Forge's door:**

> יש כזה סאונד של... כשאתה פותח את הדלת של הפורג' אז יש סאונד של דלת נפתחת שהוא מעצבן ברמות, וכן, הוא לא טוב.

**The settings:**

> וגם המניו בר, כאילו הקונספט שכזה אתה, הסליידר של הווליום וזה, של ה... שהוא אורות, זה חמוד, אבל זה גם עושה איזה לאגי, זה כאילו, יש פחות שליטה על זה, וגם אם אני רוצה להוסיף אחר כך דברים למניו, אז זה פשוט, זה לא ישאיר מקום לזה, כי שתי סליידרים האלה תופסים את כל ה… מסך של המניו. צריך גם להוסיף, להפוך, במקום של כפתור של מניו זה יהיה כפתור של הגדרות, כי זה מה שאנשים רגילים אליו. כבר, אתה מבין?

**How they are read:**

1. A number that runs may change nothing around it: every digit stands in a cell of the same width, every plate has the size of its widest number, and the picture on it stays where it is.
2. The options belong to the place, not to the moment he arrives: they are there for as long as he is in reach, also after a small step. The sign at the ladder says both ways.
3. An arrow is a walk for as long as a finger is on it, and not a moment longer, in the whole game: valley, mine and Museum. A press on the ground never walks him anywhere. This replaces "an arrow walks to the next stop" and "a tap on an exhibit walks him there" everywhere.
4. Before every push that touches presses: `v2/tools/touch.js`, `v2/tools/boxes.js` and `v2/tools/trips.js` (what they check stands at the top of each), on the phone, on its side, on a small phone and on the desktop.
5. "A little cuter", "a little more texture", "a little thinner": a touch, each in three strengths side by side, and the most natural one goes in. The smith of the Forge is the yardstick for every character and for every animation: he stays as he is.
6. The settings: a gear, small rows that follow the finger exactly, and room for more rows later.
7. The straw dummies beside the Training Hall get a design of their own, so that nothing in the valley can be taken for another game's.

---

## Progress

| Step | State |
|---|---|
| 1a. The round in hand: fresh judges on the fight, and the Fireball and the venom made worth a press (`docs/V2_FIGHT.md`) | pushed: Fireball, Venom Cloud and Detonate redone, no press is lost |
| 1b. This version saved: commit `e8bcd57` (the cloud session may not push a git tag), playable at `/deepshift/before/` (its own save, begun from a copy of the v2 save) | done, and the combat page as it was after 1a at `/deepshift/before/active/` |
| 2a. Mining sounds | pushed. The pick is a soft knock of wood and earth in eight takes, a strong and a weak blow in turn; a perfect Power tap is deeper and plucks one string of a harp, a run of them climbs it; a mistimed one rubs earth instead of ringing; level, gem and success are harp; coins fall into a pouch; rock, crumbs, rigs, lever and lift are lower and duller. Old and new side by side, with the same two minutes of digging: `sounds/mine/`. Measured on that mix: the middle of the sound at 360 Hz instead of 1220, 13 dB less above 2.5 kHz, 3 dB quieter as a whole |
| 2b. The digging swing | pushed. The pick goes up in front of him to the height of his cap and falls back by its own weight into the rock (replaced on 24 December, see 2h); its head travels 1.8 units in a blow instead of 7.2. A perfect Power tap digs in deeper and lifts a little higher. He keeps a calm face. He now also swings at the block of ore a beaten creature leaves (before, he stood still while it broke). Speed and income unchanged |
| 2c. The rat's head | pushed. Redrawn as one skull: snout, cheek and lower jaw are one shape with one outline, the mouth is a cut in it. Shut: a short mouth line, a small chin behind the nose, the front tooth comes out from under the lip and rests on the lower lip. Open: the jaw turns on the joint under the ear and the skin of cheek and throat goes along. The ear lies back and the eyelid comes down when it bites; the whiskers no longer run over the nose. Body, legs and tail as they were. In v2 and on the combat page |
| 2c+. The characters (Daniel, same day, in Hebrew: "רציתי להגיד שהעיצוב של המשחק כבר ממש השתפר אבל זה מרגיש ששעיצוב הדמויות לא השתפר יחד איתו"): find what they lack beside the rest of the valley, a few directions side by side to him first, then the game | three directions sent (same clothes painted like the buildings; clothes of their own; also a build and headgear of their own); waiting for his pick. The cause found: buildings are painted once with a brush over every surface, characters are drawn live with smooth airbrush shading, and all of them wear one bell coat |
| 2d. Music in v2 | pushed: "Morning in the Valley" (`music-src/town/morning.py`), G major, a loop of 118.7 s, all recorded instruments. The valley and its houses: the harp rolls, the flute has the tune, a French horn answers from far away, short strings, plucked bass and a hand drum lightly under them. The mine: the same bars, nearly only the harp. Both files run in step and fade into each other; in a fight the music drops by 10 dB. It starts after the first tap, stops when the app is left, and loads by itself after the start. Swapping it: `music-src/town/README.md`. The volume control comes with the settings |
| 2e. Menu button and settings | pushed: the miner's shelf on two ropes, a lantern on a line for each volume. Replaced on 24 December, see 2n |
| 2f. From floor to floor through the door (evening addition, 1), and up the ladder (24 December) | pushed: the way down. The miner crouches, hops over the curb, turns his back to us and slides down the ladder; the picture goes down with him, the next floor comes up under the track, and he brakes with his knees and hops out of its niche. About a second, one movement, no cut and no dark film. Every floor now has the shaft that the ladder comes down in, and a glimpse of the one that goes on below. Where the King sleeps or the way is full of rock he stops higher up, looks, and leaps out over it. Three fresh judges each built a version (the acting of one went into the shaft of another, with the hands of the third); three more looked at the result frame by frame. Then the lift, down in the mine: he hops into the cage, turns his back, the gate folds shut and the cage pulls away into the dark; on the other floor it stops with a soft spring, the gate folds back, he hops out and trots to the vein he worked at last. In the lift house he rides along in the cage too, up and down. It stays a cut in the dark, because Daniel turned a lift ride down. Three fresh judges looked at the first version frame by frame, two more compared it with the corrected one. And the way up: he leaps onto the ladder and climbs it hand over hand, one arm pulls while the other reaches past it, the picture comes up with him, and he hops out of the niche of the floor above. About two seconds. The button "Go up", a tap on the ladder or arrow up; it costs nothing. Three fresh judges compared three tempos and gave the one that went in 8, 7 and 8 of 10 |
| 2g. Walking in the mine (24 December) | pushed: he walks at one even speed past everything for as long as an arrow is held, and works where he stops. The pick or hammer lies on his shoulder, the far hand holds it, the near one swings: both hands can be seen in every moment, also on the combat page. The panel is down while he walks, and the walking buttons no longer move with it |
| 2h. The digging (24 December) | pushed. The size of the swing was not the cause: he struck every .45 seconds without a pause, the point never went into the rock, and the ring had nothing to do with his blow. Now there is one blow to a ring, every 1.5 seconds, and it lands exactly when the ring meets the circle: he works the point loose, lifts, rests, lets it fall. The point sticks in a hole of its own, a lump comes loose and rolls to his boots, a tap in time drives it in deeper. A block of ore breaks apart where it stood. Four fresh viewers judged it (animation panel), and a fifth looked at the result; what they found is cured. Income per minute is the same within a few percent |
| 2h again. The digging, right this time (24 December) | pushed. He found 2h slow, lazy and with tangled hands. See `docs/V2_LIVING_MINE.md` |
| 2i. The dashed line on the buttons (24 December) | pushed: gone from every button, plate and panel in v2 and on the combat page |
| 2j. Arrows, presses and options (24 December) | pushed: an arrow walks him only while it is held and turns him at once; no press on the ground walks him anywhere (the arrow that leads there answers instead); options stay while he is in reach, and a press beside them is swallowed. Tried with real touches on four screens |
| 2k. Every button's hit area (24 December) | pushed: 35 screens on four sizes; lift keys, scrolls, book corners, bottle pockets and the roll's charges put right, two places that meet are parted in the middle. The settings' sliders came right with 2n |
| 2l. The plates at the top keep their size (24 December) | pushed: also the coin and the gem on them stay in place |
| 2m. The sign at the ladder says both ways (24 December) | pushed: up in the first line, down in the second; skulls where a guardian sleeps; a tap on a line goes that way |
| 2n. Settings with a gear (24 December) | pushed: a gear on the button; small boards on two ropes, one for each setting, with room for more of them. The knob is exactly under the finger: on a processor slowed six times the picture follows after .07 seconds, the lanterns needed .27 |
| 2o. The Forge's door (24 December) | pushed: a wooden latch and a heavy leaf giving way, low and short, for every house; nothing in it squeaks or rattles any more. The hanging signs creak lower too |
| 2p. Messages with a thinner outline (24 December) | pushed: bubbles, notes at the top, the floor's name, the line over a training game and the words over the figures have about 0.7 of the outline they had (`MSGW`) |
| 2q. The mole a little cuter, characters and things that look drawn by hand (24 December) | waiting; it goes together with 2c+ |
| 2r. The dummies at the Training Hall in our own design (24 December) | pushed 25 December: a log wedged into half a boulder that always gets up again, the lift's old rope wheel laid flat on a post with things from the scrap heap on hooks round it, an ore bucket full of stones in the hall; the archery target, the wooden swords, the weight rack and the fence are gone |
| 3. The forced-feature test and the one-page plan | done: `docs/V2_LOOP.md`. Two fresh players judged 79 and 97 things (about half belongs, a third belongs but not like this, the rest is forced), three critics took the first draft apart. The page went to Daniel on 24 December with one question (what a defeat takes) |
| 4. The core loop with the active combat, with the learning and difficulty curve of the addition above | in work, in the order at the end of `docs/V2_LOOP.md` |
| 5. The rest of the game, one area at a time, and the other animations | waiting |
| 6. The final judge on a new save | waiting |
