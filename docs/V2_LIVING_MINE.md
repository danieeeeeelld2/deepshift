# Deepshift v2: the mine is a living place

Daniel's message of 24 December 2026 (~14:33 UTC), word for word. **Where it disagrees with `V2_LOOP.md` or earlier messages, this one wins.** What became of each point stands at the end of this file.

> Deepshift v2: the mine is a living place
> Daniel already told you part of this on 24 December ("Far more variety in the fights"). This message brings it together and sharpens it. Keep what still fits, and where it disagrees with `docs/V2_LOOP.md` or earlier messages, this one wins.
> Change this now, before you build more of it: the noise, the eyes waiting in a crack, and the three answers to them (poke them, dig on, go up). Daniel turned that down. See §1.
>
> **1. Fights are a natural part of the mine**
> What's wrong with waking creatures up: if you have to wake them, it isn't a choice, since you'll fight them anyway. If you don't have to, you can simply never fight. Either way the choice is fake.
> The same goes for bait. Fighting shouldn't be the only way to get some special item, as if the game were paying you to fight.
> Instead: creatures live down there. It's their home, and you walked into it. You meet them while you explore, dig and find your way down, as naturally as in Terraria. Nobody asks whether you'd like to fight.
>
> * Each creature has a life of its own: it eats, sleeps, digs, guards its young, hunts another creature, runs away. Some attack on sight, some only when you come close, and some leave you alone.
> * You often see or hear them before they notice you. How you deal with them is up to you: head on, from above, past them, or by using the place itself.
> * No arena closes around you, and nothing pops out because a counter filled up. The big, special fights are the exception, and the place itself explains them.
> * Danger means a fight. A trap or hazard on its own is a gimmick: you dodge it once or twice, you've understood it, and it's no threat any more. Falling rock, gas and the like belong inside fights, where the creatures and the miner can use them.
> * Digging should still feel natural beside this. A creature may hear you, but as part of how it lives, never as a meter you manage.
>
> **2. A mine worth exploring, not a straight corridor**
> Today every floor is a flat corridor of about the same length. Daniel's example is Terraria: it's only 2D too, but the map is varied and has enormous depth.
>
> * Real caves: tunnels that climb and drop, wide halls, narrow cracks, ledges, shafts, dead ends, water, old mine works, places that make you stop and look. Up, down, left and right all matter.
> * Every floor has a shape and an idea of its own. You could tell which floor you're on from a picture, without reading its number.
> * Movement: the jump and the platforms he already chose. Some walls, pillars and ledges break. The roll keeps its timing, reach and feel.
> * Curiosity pays: side paths, hidden rooms, and things you can see but can't reach yet. Ore veins are found by exploring, not lined up along a path.
> * No empty walking. Something is always worth doing or seeing on the way, and shortcuts you open make the way back short. A trip still takes 3 to 5 minutes, and you can leave in the middle.
> * It must play well with thumbs on a phone: clear jumps, a camera that shows where you're going, and no blind falls.
>
> Take the lesson from Terraria, not its content: no copied creatures, bosses, items or look. This is Deepshift's mine, in Deepshift's hand-drawn style.
>
> **3. No two fights feel the same**
>
> * What changes from fight to fight is everything that matters: the place, how you move in it, who is there and what they do to each other, what you're after, and how it ends.
> * Each world has creatures of its own. A new creature brings a new way of fighting, not new numbers on an old one.
> * The check: describe each fight in one sentence. If two sentences could be swapped, change one of the fights.
>
> Bosses: each one should feel like a different game. Different place, different movement, different problem to solve, different story. One might be about where you stand, another about chasing, another about bringing down the place around it. They come out of this mine and this miner, and nobody should be able to say "that's the one from Terraria". The rules of the difficulty message still hold: hard, feared long before the fight, and always fair.
>
> **4. What happens to the loop**
> Much of `V2_LOOP.md` still works: the bag, bringing the haul up, the machines that open the rock while he's away, what each material is for, and the houses.
> What needs a new answer is where the tension comes from, now that it no longer comes from noise. A direction to consider: the trip itself. Health isn't refilled down there, the haul isn't yours until it's up, and the best things lie further from the lift. So "one more cave, or back up?" is a real question at every moment, and it's also the gamble Daniel asked for. It must pass the forced-feature test like everything else.
>
> **5. How to build it**
> One world, all the way, before any other. World 1 gets its caves, creatures, fights and boss, finished and polished. Only when Daniel has played it and loves it do you go on to World 2.
>
> 1. Show him first: a drawn map of World 1, a short line on each place and creature, and the idea for its boss.
> 2. Then one floor, complete: explorable, alive, with its own creatures and fights, in final quality. Send a link that opens right there, and wait for his word before building the others.
> 3. Then the rest of World 1, floor by floor, and its boss last.
>
> Finish the piece you're on now, and keep everything that still fits. Quality comes before quantity: three places that feel alive beat ten that feel like fillers. New animations go before the panel of fresh agents, as always. Keep it at 60 fps on a phone. Existing saves must keep working.
>
> **6. Small things**
> The mole in town speaks gibberish. Today he answers in plain English ("Mmf. Too bright out here."). From now on, when you tap him and talk to him, he chatters away in his own mole language:
>
> * The bubble shows written gibberish in letters, such as "Mrf snrrf! Grubba-mub?". Make up a small language with its own sound, so it always feels like him and never like random keys.
> * The voice is real mole sounds: snuffles, squeaks and little grunts that follow the rhythm of the text, with his mouth and whiskers moving along. A question sounds like a question, and grumbling sounds like grumbling. Keep it soft, and vary it so it doesn't repeat.
> * You understand him from how he acts, not from the words: he points, shrugs, sniffs at your bag, shields his eyes from the light. If he ever has something to trade, you see it lying in front of him. Never add a translation.
> * Everybody else in town keeps speaking normally. That's what makes him funny.
>
> The music ends with an ugly beep when you leave the game. It's cut off in the middle and makes a short beep. It should fade out smoothly instead.
>
> * Likely cause: the `visibilitychange` handler in `v2/index.html` calls `ac.suspend()` the moment the page is hidden, so the sound stops dead at full volume.
> * Fix: fade the master volume to silence first, in about a tenth of a second, and suspend only after that. Schedule the fade on the audio clock, so it finishes even if the phone freezes the page's code. If the suspend never runs, the game must still be silent.
> * Coming back: start from silence and fade in gently, at the right volume, with no burst of saved-up sounds.
> * Do the same everywhere sound can be cut: the combat page, the `before/` copies, closing the app, locking the screen, a phone call, and leaving a page. Check the loop and the change between town and mine for clicks too.
> * Test it on a real recording of the output, not only in the code. A desktop browser may not show it, so ask Daniel to confirm it on his iPhone.
>
> Holding a movement button opens Apple's magnifying glass. On the iPhone, a see-through magnifier pops up over the button you press. It's iOS's tool for selecting text, and it must never appear in the game.
>
> * Likely cause: the page already has `user-select:none` on `body`, but on iOS that alone doesn't always stop the magnifier. Nothing in v2 cancels `touchstart`, and that's what stops it.
> * Fix it for the whole game, not only for these two buttons: cancel the default action of `touchstart` on the canvas and on all the game's controls, with a listener that isn't passive. Also add `-webkit-touch-callout:none` everywhere; today only a few elements have it.
> * Don't break anything on the way: taps, holding to walk, two fingers at once in a fight, dragging the lanterns in the settings, scrolling where something really scrolls, and starting the sound on the first touch. A button that relies on `click` needs another way to fire once `touchstart` is cancelled.
> * Double taps must not zoom the page either.
> * Check it on v2, the combat page and the `before/` copies: hold, double tap, tap and hold, and quick repeated taps on every control. A desktop browser doesn't show the magnifier, so ask Daniel to confirm it on his iPhone.
>
> **7. Buildings that say what they are**
> In the valley, every building should tell you what happens inside from its own shape, before you read a sign or notice a prop. The Museum does it perfectly: it can't be anything else. The Vault does too. The Mine is clear from its winding wheel, lamps and cart.
> The test: cover the signs and take away the loose props. Then look at each building in colour, and as a plain black shape. Would someone who has never seen the game say what it is? Ask a few fresh agents, one building at a time.
> Training Hall: looks like a farm. The building really is a barn: a barn roof, big barn doors with a crossed beam, washing on a line. The dummies in the fence look like scarecrows, so they make it more of a farm, not less. What's left is the sign and the small picture of a weight.
>
> * Redesign the building itself. It should shout training, strength and sweat, in a rough miners' way. Think of a sturdy hall whose open front shows people really train there, or whose structure carries the equipment: heavy beams, ropes to climb, weights on pulleys, a big bell to strike. Find the idea that's strongest as one whole.
> * Anything that says farm goes. If the dummies stay, they must look like battered training dummies that take blows every day.
>
> Forge: a beautiful house with a forge beside it. Daniel loves how the house is drawn, so keep its charm, its colours, the red roof, the smith at work and the cat. But apart from the lean-to on the side, it's an ordinary home, with a front door and a flower box.
>
> * Make the fire the heart of the building. The house and the workshop should become one: for example, the stone ground floor opens wide into the forge itself, its glow falls on the path, and a massive chimney rises from it as part of the structure, blackened with soot where the smoke has gone for years.
> * You should still feel that the smith lives there. It's a home built around a forge, not a home next to one.
>
> Then run the same test on Potions & Spells, the mole's house and the Sacrifice Machine, and fix what fails.
> How to do it:
>
> * The answer is in the architecture. Don't hang more signs or props on the buildings they are now. Each one is redesigned as one natural whole, as rich and finished as the Museum.
> * All the buildings stay one family and one town, with the same outlines and colours, but no two share the same outline shape.
> * What lives on them keeps working: the cat, the birds, the swinging sign, the smoke, the people at work, and tapping to enter.
> * Draw two or three real ideas for each building side by side, let fresh judges choose, and build the winner. Send Daniel before and after pictures, on phone and desktop.

## Two more notes of the same afternoon (spoken, Hebrew, word for word)

**The Enter button (~14:25 UTC).** "גם תעשה, אני רואה הכפתור שלה enter the mind lift, הלבן שמסביבו מרגיש טיפה מיותר, אם אתה מוריד אותו, תוודא שאתה גם עושה adjust לגודל של הכפתור ככה שזה לא יראה כאילו סתם היה שם לבן והוריד אותו ככה שזה קטן מדי, זה תעשה שזה יהיה מתאים."
As read: the white plate around "Enter the Mine Lift" is unnecessary; when it goes, the button itself gets the size that suits it.

**Clear for an eight-year-old (~14:28 UTC). A rule for the whole game.** "אבל אני רוצה שהכל, כל ההליך קנייה של הדברים, שהכל יהיה מאוד מאוד ברור ופשוט. כאילו זה, תחשוב שזה קהל יד, שכאילו בן 8 יכול עכשיו להיכנס למשחק, ולהביא, ומההתחלה עד הסוף הכל יהיה ברור מה, כאילו זה גם, שגם יהיה חופשי, כן, אבל שהכל יהיה ברור מה הפואנטה ומה השלב הבא שכאילו כדאי לו לעשות, וגם הליך רכישה אמור להיות מאוד מאוד פשוט, שלכל דבר יש פואנטה כאילו מאוד נוקשת, ולא סתם כאילו שיהיה איזה הרבה גימיקים שדחופים פשוט למשחק. כן, וצריך שזה יהיה, של איזה עומק, אבל שזה יהיה פשוט. וכאילו, זה טיפה סותר, אבל אתה מבין, שיהיה עומק, אבל שמישהו שמסתכל על זה יכול בקלות להבין מה התועלת של הדבר, ואיך, וגם כאילו, וגם נגיד שהוא קונה, הוא יודע, אוקיי, זה עכשיו אני יכול לקנות, זה אני לא יכול לקנות, זה ככה, זה ככה, זה ככה, הבנת."
As read: an eight-year-old can walk in, and from beginning to end it is clear to him what a thing is for, whether he can have it now, and what is worth doing next; he stays free to choose. Every thing has one firm point. No gimmicks. Depth, but depth one can read at a glance.

**The Forge as his example (~14:35 UTC).** "דוגמה נגיד למה שאמרתי קודם, שדברים שיהיו פשוטים כרגע, אתה עדיין לא התקנת את זה במשחק. אבל אני לא יודע כאילו מה אתה מתכנן לעשות, אבל כרגע שאני נכנס לפורג' יש כמה דברים. יש פיקקס, שאתה לוחץ עליו, זה כאילו נדמה שאתה קונה פיקקס, אבל כבר יש לך פיקקס, ואז שאתה קונה זה פשוט משפר אותו. פתאום מופיע מספר של שיפור למעלה, יש פטיש, שאותו אתה כן קונה, ויש מספרים, כאילו 1, 2 ו-3, שעם כפתור סייב ליד, שאתה בכלל לא מבין מה הם עושים בהתחלה, כאילו רק כשאתה נכנס לחנות בפעם הראשונה כשחקן, אתה לא מבין בכלל. מה זה אמור להיות ולמה זה משרת."
As read: whoever walks into the Forge for the first time cannot tell what he owns and improves (the Pickaxe) from what he buys (the Hammer), a number appears that nobody announced, and the plates 1, 2, 3 with "Save" say nothing. A shop must show what it is for, what I have, what I get and what it costs.

**The supply cart as his second example (~14:36 UTC).** "עוד דבר, נגיד, עוד דוגמה כזאת, זה ה-supply cart. כרגע, תחשוב ששחקן מתקין את המשחק, הוא ישר רואה שאוקיי, צריך לקנות מכרות, אתה יודע, שיעשו לי ג'נרט לעוד כסף, הוא משחק, יכול לשחק כמה שעות, בלי לשים לב אפילו שיש את ה-supply cart בצד, שכאילו הוא שיפור, שכאילו הוא כאילו מחליט כמה כסף אתה מייצר, הוא כאילו הדבר שהכי מחליט כמה כסף אתה מייצר, שפתאום אתה שחקן משפר אותו, הוא עובר מכמה אלפים בשנייה למיליונים, זה פשוט לא, זה מרגיש מוזר, לא נחוץ, לא מאוזן, לא שום דבר."
As read: what decides most about the income stands aside where one can miss it for hours, and then makes thousands into millions at a stroke. It feels strange, unneeded and unbalanced. The cart goes. What it gave is not sold anywhere else either (his own words a moment later: money that only makes more money is a fake choice); the income is balanced without it.

**No fake choices (~14:38 UTC). A rule for the whole game, "I want you to remember".** "עזוב, זה גם לא צריך להיות משהו שפשוט, אוקיי, אתה מרוויח עוד כסף, ואז אחרי זה בשביל להרוויח עוד כסף. זה פשוט כאילו, לא יודע, זה גימקי. זה כאילו גם, כי אם אתה לא משפר את זה, אז אתה יודע, אתה לא תרוויח כסף, אתה לא תרוויח הרבה, אתה לא תרוויח מספיק כסף. אז זה בחירה מזויפת. אני רוצה שתזכור שכל דבר שהוא בעצם מוביל לבחירה מזויפת, כי אתה לא באמת יכול לבחור של או לשפר את זה או לא לשפר את זה, אתה חייב לשפר את זה, וכאילו, אתה בכל זאת תשפר את זה עם כמות כסף, שאתה תעשי כמות כסף מסוימת. אז אין כאן באמת בחירה."
As read: money that only makes more money is a gimmick. An upgrade one has to buy, and buys the moment the money is there, is no choice. The cart's effect is not to be sold somewhere else instead: it goes, and the income is balanced so that nothing is missing. The question for everything with a price: is there a sensible player who would say no, or take the other one? The levels of the machines have to answer it too.

**The digging again (~14:41 UTC).** "וגם האנימציה של החציבה היא כרגע, הידיים פשוט מתערקות, זה נראה מוזר ברמות, לא טבעי, והיא מאוד איטית ועצלנית כזאת. אתה פשוט, הפעם שעברה אני אמרתי לך שהחציבה הייתה מוקצנת ומוגזמת מדי, אז במקום לתקן את זה אתה פשוט עשית את ההפך ממה שאני רציתי לתקן. זאת אומרת, במקום שזה מוקצן עכשיו, עכשיו זה פשוט איטי וכזה סלאגיש."
As read: the hands get tangled up in each other, and the whole thing is slow and lazy. "Exaggerated" was answered with its opposite instead of with the right movement. The right one: a miner at work, brisk and steady, with weight in the blow and both hands holding the handle where one can follow them.

**The income per second (~14:43 UTC).** "גם כמה כסף שאתה מרוויח בשנייה, זה פר סקנד, אם אתה עדיין תשאיר את כל הזה של הכסף, אז צריך, זה לא אמור להשתנות, אני לא יודע למה כאילו, ברגע שאתה עוזב את המיינס, אז זה כאילו, זה פשוט יורד, אני לא יודע למה, זה כאילו, אם אתה לא משפר כלום, זה אמור להישאר יציב. נראה לי. כן."
As read: the number "+…/s" goes down the moment he leaves the mine. It has to stay the same everywhere for as long as nothing is improved.

**Arms that grow (~14:44 UTC).** "וגם באנימציית טיפוס, האנימציה היא טובה, אבל הידיים, בהרבה מהאנימציות הידיים שלו פתאום הופכות לארוכות מדי, זה נראה uncanny."
As read: the climb is good. But in many of his animations the arms suddenly become too long, and that looks uncanny. One arm length for all of them, never stretched.

**The King one cannot wake (~14:45 UTC).** "דוגמה, גם עוד דבר שנגיד הרבה פעמים זה רק דוגמה, אתה לא בטוח שאתה אפילו תשאיר את המכניקה הזאת, לא בטוח כלום, אבל משהו שהיה כאילו גורם להרבה שחקנים פשוט ישר לצאת ולמחוק את המשחק, זה נגיד פעם ראשונה שאתה רואה בפלור 5, פתאום אתה רואה את בורו קינג, יושב לו שם. שחקן עכשיו רואה אותו, הוא חושב, יואו, סוף סוף עכשיו יש את הלחימה הראשונה של המשחק. אתה עומד לידו, אתה רואה אופציה של wake him up, שאתה לא יכול אפילו ללחוץ עליה. שזה פשוט כאילו, מה, עד שאתה עשית את כל זה והגעת לבוס, פתאום אתה צריך לעשות משהו שהוא אפילו לא ברור, רק בשביל ללחוץ על הכפתור שגורם לך להילחם בו. זה לא טבעי."
As read: a player who has made his way to the boss must be able to fight him. No locked button, no hidden condition. And the first fight must not be the one on floor 5: he should have met creatures long before.

**Potions one can hand back (~14:46 UTC).** "עוד משהו מוזר מאוד, זה שאתה פשוט, אתה יכול, כשאתה קונה שיקוי, אתה יכול פשוט לזרוק אותו. אתה יכול פשוט להחזיר אותו לחנות ולקבל עליו כסף."
As read: what is bought is bought. No refund by tapping the pocket.

**The ladder's creak (~14:46 UTC).** "גם הפיץ' של הכזה, הפיץ' של הסאונד של העץ כזה נחרק כשאתה עולה ויורד בסולם, הפיץ' שלו אמור להיות יותר נמוך כזה, כמו דלת ישנה שנפתחת, אבל כזה, אתה יודע."
As read: the wood that creaks as he climbs must be lower, like an old, heavy door.

**The rock of Pickaxe Strike (~14:50 UTC).** "Yeah, Peacock Strike. נכון שאתה פוגע ש... שאתה פוגע באבן, שאתה כאילו פוגע, אז באבן מופיעים כזה קרקס, מופיעים סדקים. הסדקים צריכים גם להיות על הגולדן נגטס שיש בתוך האבן. כרגע יש סוג של באג כזה, שהם פשוט לא, כאילו הם מתנהגים כאילו הם לא חלק מהאבן. וכן, גם הם לא נראים, כאילו יש פשוט 4 ממוקמים באבן, וזה לא נראה מאוד טבעי, האבן הזאת, אני לא אוהב איך שהיא נראית כל כך."
As read: in the training game Pickaxe Strike the cracks run through the stone but not through the gold in it, so the gold looks laid on. Four pieces placed in a rock do not look natural either; the rock needs a new drawing, with the gold grown into it.

**Ore inside a rock (~14:51 UTC).** "אני לא חושב שצריך להיות שיידינג לנגץ שבתוך אבן, כאילו באורס שבתוך אבן, כאילו אם זה בתוך האבן למה יש לזה צל, כאילו זה בולט ממנה."
As read: ore that sits inside a rock must not be shaded. A shadow makes it look as if it stuck out of the stone, and it lies in it. Holds for every rock with ore in it: the veins, the ore stones in the walls, the block on the path, Pickaxe Strike.

**Deepshift Testing (~14:39 UTC).** "הייתי רוצה אולי שתעשה לי גם קובץ אה, חדש, שתקרא לו, במקום Deep Shift V2, תקרא לו Deep Shift Testing. וכרגע הוא יהיה עותק של ה... של הדיפ שיפט, כאילו שהוא תמיד יהיה עותק של הדיפ שיפט שיש לנו, אבל כאילו נראה מה הוא יהיה, הוא כרגע שהוא יהיה העותק של הדיפ שיפט הכי עדכני שלנו, אבל שיש לי כבר בו הכל unlocked."
As read: a page of its own named Deepshift Testing, always the same as the newest game, with everything unlocked.

**The Vault (~14:41 UTC).** "גם צריך לשנות את העיצוב של הכספת." And right after: "כאילו היא מאוד יפה, אבל זה פשוט נראה כמו רוק משחמט. כמו צריח משחמט, זה לא נראה, זה לא, אין, חוץ מהדלת אין שום דבר בזה שכזה אומר, אוקיי, זה כספת. זה לא אומר."
As read: the Vault seen from the valley is very beautiful, but its shape is a chess rook. Apart from the door nothing about it says "vault". It joins the Training Hall and the Forge in §7: the building itself has to say it. What is beautiful about it stays.

**Training that runs out of a point (~14:47 UTC).** "גם תרגיש חופשי לשנות כל דבר בטריינינג או משהו כזה שמרגיש שאם אתה משפר אותו יותר מדי, זה זה לא איזה משהו שמרגיש הכרחי, וכאילו נגיד אם אתה עכשיו משפר את האג'יליטי, אוקיי, אתה הולך יותר מהר, ואז אתה ממשיך לשחק בזה, אתה משפר את זה עוד ועוד ועוד ועוד ועוד, אז אוקיי, אתה נהיה ממש מהיר, ואז זהו, אתה לא רוצה להיות יותר מהיר, אז מה, אתה לא תשחק בזה יותר?"
As read: free hand to change anything in the training whose reward stops being wanted. Nobody wants to walk ever faster, so the game that trains it dies. Each training game has to give something one still wants on the hundredth run.

**The bats (~14:49 UTC).** "אז זה עושה שאתה יכול ללחוץ על הטלפים במערות וכזה, שהם כזה כמו הפרפרים בוואלי."
As read (speech to text: "הטלפים" = "העטלפים"): the bats in the caves can be tapped, just like the butterflies in the valley.

**A frequency check of every sound (~15:05 UTC, typed).** "frequency check לכל הסאונדים במשחק, וכל מה שאתה חושב שיש חשד שהוא יצרום לאוזן בזמן שכאילו הוא מתנגן, אז אתה תשנה אותו."
As read: measure the frequencies of every sound in the game as it is really heard (level, repetition, several at once), and change whatever is suspected of grating on the ear.

**The new creak of the ladder (~17:47 UTC).** "הרעש של הסולם עכשיו נשמע כמו פלוץ."
As read: made lower, the creak turned into one long hum. A wooden door creaks in slow, separate, dry ticks.

**The digging, a third time (~17:48 UTC).** "וגם אנימציית החציבה עדיין היא נראית נורא, צריך יותר סווינג, כאילו," / "מלמעלה ולמטה." / "לא, לא, לא, לא. אני אומר, כרגע מה שהוא עושה, זה שהוא פשוט, במקום שיהיה סווינג של פיקקס כמו בן אדם נורמלי, מה שהוא עושה זה פשוט למתוח את הידיים שלו כמה שיותר קדימה ולהעלות אותם קצת למעלה ולמטה. זה נראה מוזר ברמות."
As read: a real swing from above down, like a normal person with a pickaxe; never arms stretched forward that only go up and down a little.

**The ore's shadow (~17:49 UTC).** "גם למה לא? לאורס יש צל בתוך האבן."
As read: the ore still had a shadow inside the stone, also where he digs. It must have none anywhere.

**Question marks in the Museum, and everything open in Testing (~17:51 UTC).** "גם על ה-achievements אמור להיות, סימן שאלה לפני שהם נפתחים." / "אבל בגרסה של דיפ שיפט טסטינג, כאילו, אתה יודע, זה של הטסטינג, אז שאתה יודע שהכל בו unlocked, אז שיהיה, אמ, אתה יודע, שיהיה הכל, שיהיה, אתה מבין?"
As read: an achievement shows a question mark until it is earned; in Deepshift Testing all of them are open.

**The testing page (~17:52 UTC).** "תוכל לשלוח לי את גרסת הבדיקות? וכאילו, גם תעדכן אותה תוך כדי."
As read: he wants the link, and the page has to be up to date all the time (it always loads the newest v2).

**The digging, the ore and the rock under a machine (~20:00 UTC, typed).** "The mining animation doesnt have to match the circle timing, just make it look natural at the most natural pace" / "אני לא אוהב איך שהסלעים נראים עכשיו. תשאיר את זה שיש בפנים אבנים קטנות של הores פשוט הן לא צריכות הצללה. גם אני לא אוהב איך הסלע נראה ברגע שבונים עליו מכרה. הוא אמור לשמור את הצורה שלו בערך וגם אם לא לא אמורים להיות לו פשןט שני שקעים רנדומליים כשחוצבים אותו (עם מכרה)"
As read: the swing gets the pace that is natural for it, whatever the ring does; the broad bands of ore go, the little stones of ore come back, flat and without shading; a rock keeps its shape when a machine is built over it, and nothing leaves dents in it.

**Everything open in Testing (~20:10 UTC).** "שהכל שם unlocked."
As read: in Deepshift Testing everything is unlocked (checked on the live page).

**The ore's own shading (~20:35 UTC, typed).** "לעשות הצללות בתוך הores עצמן (בין עצמן לעצמן) אבל לבין הores לבין הסלע. ואם כן, אז ממש בקטנה שיראה ריאליסטי"
As read: each little stone of ore gets light and shade of its own, inside its outline; between the ore and the rock there is none, or at most the slightest hint, so that it looks real. (The word "not" is missing in his sentence; the second half says what is meant.)

### Beam Brace (24 December, late evening, in English, word for word)

> The beam brace game should not have to require you to press exactly at the right time. I say remove the circle and just put cracks that need to be fixed in time. Find a fun way to make up for the difficulty brought down in it.

As read: no closing circle and no exact moment. A crack is a thing that grows, and whoever sees it and gets there in time has done it right. What made the game hard before was the timing; something that is fun in itself has to take its place, and it has to come out of the cracks and the braces.

## What became of it

| Point | State |
|---|---|
| The digging: brisk, natural, hands that never tangle | pushed. A new chop: one blow every 1.05 s instead of 1.5, both hands to be seen on the handle at every moment, his back does the work. Seven animators who had never seen the game chose the swing out of several; two more preferred the finished one to the old one without knowing which was which. The pay per second is the same (measured with all weapons) and two minutes of it are no louder |
| One arm length in every animation | pushed: ladder (a narrower ladder that he can hold beside his head), fight blows of all weapons, throws, Ground Slam, Pickaxe Strike. His arms have one length in the code, so they cannot stretch any more |
| The income per second stays the same everywhere: it shows what the machines bring, and nothing else | pushed |
| §1 No noise, no eyes in a crack, no three answers: from floor 2 down somebody may live on a floor, on the path, for all to see (rats sniff, moles scrape for worms). Since 25 December they see him from afar and come for him, and one that guards something has its own ground (see `V2_NEXT.md`, "Notes of 25 December") | pushed (until World 1 is built anew) |
| The first fight comes on floor 2, by itself; the King can be fought by whoever reaches him | pushed |
| What is bought is bought: no refunds for potions | pushed |
| The ladder groans low, like an old heavy door | pushed |
| The Enter button without its plate (and the ladder's two buttons, which had nothing to read either) | pushed |
| The mole redrawn, cuter (his note 9 of 24 December) | pushed |
| §6 the mole's own language | soon |
| §6 the music fades instead of being cut | pushed in the game, on the combat page and in both earlier copies: silence within a tenth of a second, then the sound is put to rest, and a soft return (checked on recordings of the output; waiting for his word on his iPhone) |
| §6 no magnifying glass on the iPhone | pushed in the game, on the combat page and in both earlier copies: the page keeps every touch to itself, no double-tap zoom either (`v2/tools/finger.js` presses every button in seven ways; waiting for his word on his iPhone) |
| §5.1 drawn map of World 1, places, creatures, boss idea | then; nothing of the mine is built before he has seen it |
| §7 Training Hall, Forge, then the test for the others | beside it |
| Deepshift Testing (`testing/`): always the newest v2, everything unlocked, a save of its own | pushed |
| Bats one can tap, like the butterflies in the valley | pushed |
| A frequency check of every sound, and whatever grates is changed | pushed (all 253 takes measured at the level they are heard with, twice over; 59 of the 106 sounds changed at their source: rounder, lower, without the sharp edge; `music-src/sfx/ear.py` holds the limits and every new sound is held to them; the sounds page lets one compare now and before) |
| §7 The Vault from outside: still beautiful, but it must say "vault" and not "chess rook" | with the Training Hall and the Forge |
| Training rewards one still wants after a hundred runs | pushed: hit harder, dig more coins, get more gems, take more hits. Every run moves its number, by the same share on the thirtieth run and on the three hundredth; no speed, no chance, no medal gate |
| Pickaxe Strike: a natural rock, cracks through the gold as well | pushed. Three boulders with little stones of gold in them; the cracks are the borders of the pieces, the rock breaks along them and falls apart, the next one rolls in |
| Ore inside a rock lies in it: no shading, no shadow, in every rock of the game | pushed, first as broad beds of ore, which he did not like; now as little flat stones of ore, of every size and in different places in each rock: veins, stones in the wall, the block on the path, Pickaxe Strike |
| Each stone of ore gets light and shade of its own, none on the rock round it | pushed: three strengths compared at the size of a phone, a little under the middle one taken; a faint shade on the rock round the stones was tried too and left out, it looked like a halo. The stones that lay on a seam of a wall stone or of the loose block moved off it |
| A rock keeps its shape under a machine, no two dents | pushed: the very same rock with and without a machine, the drill works on its lit top and the bucket sets down there; the mark of his own pick fades as the pick goes up |
| The ladder's creak that sounded wrong once it was lowered | pushed: a real old door, slow dry ticks |
| The digging as a real swing from above down | pushed |
| The digging at its own, most natural pace, whatever the ring does | pushed: a blow every 1.38 s instead of 1.15; up slowly, down three times as fast, a short rest in the rock that is never quite the same, a breath after seven to nine blows. Chosen out of five versions with an animator, a quarryman and a player who had never seen the game; the ring takes its time from the swing. The pay per second is the same |
| A question mark on every achievement not earned yet; all of them open in Deepshift Testing, in older testing saves too | pushed |
| Beam Brace without the circle: cracks that have to be braced in time, and a fun kind of difficulty | pushed. No ring and no exact moment. You draw a beam across the cracks before they burst; one beam holds every crack it lies on, and there are only four beams, which drop back on the pile after a while. Two cracks under one beam count 3, three 6, four 10. So the question is no longer "when do I press" but "do I hold this one now, or let it grow until one beam gets two or three". When one bursts, that part of the wall comes down. Two judges who had never seen it, twice |
| Buying made plain, no fake choices: the supply cart out, the Forge first, then every price in the game | pushed: one look for "can" and one for "not yet" on every tag and button, the Forge says what is his and what he buys, potions are a recipe bought once, floors cost only coins. The training stations have no price any more: each opens by itself on its floor |
