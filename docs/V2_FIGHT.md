# Deepshift v2: the active fight and how it grows over the game

> Started on 2026-12-23 from Daniel's message of that day (below, in his words). The fights are worked on in the combat page (`active/`) only; v2's own fights stay as they are until Daniel says so.

## What Daniel asked for (2026-12-23)

> רוצה שתמשיך לעבוד על המשחק, אבל ספציפית, מה, זה דבר ראשון, גם כאילו תעבוד על זה כמה שלבים, אני רוצה שתזכור כמה אייג'נטים אחרים, שכל אחד ישפוט בנקודת מבט של מישהו שלא ראה את המשחק אף פעם, אז אני רוצה שתיקח את זה ופשוט תסתכל על הפייטינג מקאניק, וגם איך שזה יהיה כאילו במהלך, איך אתה מתכנן שזה יהיה במהלך המשחק, ואני רוצה שבעצם תשפוט אם נגיד יש את הפיצ'ר של הכדור אש ושל הרעל וכל זה, אלה יכולות שאם אתה בתכלס מסתכל עליהן, זה אפילו לא שווה לך כאילו להוריד את האצבע בשביל ללחוץ עליהן, כאילו מרגיש טיפה ריקניות וכזה, לא יודע, משהו חסר, אני רוצה שהאידיאל כאן נגיד לדוגמה הוא משחק כמו Dead Cells, הוא הדבר שהכי דומה למשחק שלנו, שיש באמת אם צריך לשאול אותי שאלות, אז גם את זה אני רוצה שתעשה, וגם אני רוצה שבכל המשחק תעשה שהצבעים, תשנה את זה כאילו שהצבעים הם טיפה יותר וייברנט, טיפה. ממש לא הרבה, וגם אני רוצה שתעבוד על כאילו בקרת איכות כללית ושיפור, אתה יודע, כל פרטים שאתה רואה וזה, לשפר, לשפר, לשפר.

In short:
1. First, in stages: several fresh agents, each judging as someone who has never seen the game, look at the fight and at how it is planned over the whole game. Abilities such as the Fireball and the venom aren't worth lifting a finger for; something is missing. The ideal is Dead Cells. Ask him where it is needed.
2. The colours of the whole game a tiny bit more vibrant.
3. General quality control: improve every detail.

## Progress

| Step | State |
|---|---|
| C1 Colours a touch livelier | pushed: `muteRGB` (everything painted) and the interface's own CSS colours. Leaves, roofs, cloth, sky and gems by about a fifth, earth, wood and skin by half as much, the outline not at all |
| F1 Fresh judges on the fight and its plan | done: six of them, see below |
| F2 Abilities worth pressing | F2a pushed: no press is lost, and the Fireball is bowled, bursts, throws small ones through the air and leaves the ground burning for 4 s. F2b pushed: the Venom Cloud is a Glowcap smashed on the ground; its gas rolls out both ways, lies there for 5 s, makes them cough, slows them and fills them with venom, and burns when a flame or a spark reaches it. Venom shows on the body: the fur turns green and bubbles swell on it. F2c pushed: Detonate is a bundle of dynamite, dropped at the creature's feet .15 s after the press; it sets off the venom and the Cuts on everything it reaches (the venom splashes out, wet and green), throws small ones back and sets gas alight. On the button its fuse burns when there is something in reach to set off |
| Q1 Quality rounds over the whole game | now part of the harmony pass (`docs/V2_HARMONY.md`) |

## What the six judges said (2026-12-23)

None of them had seen the game before. Each played the combat page by hand, watched bots play it, filmed single presses frame by frame, and read the plan for the whole game: a designer, a veteran of Dead Cells, an animator, someone who plays on the phone, a min-maxer, and a critic who judged it over many hours. Marks from 0 to 10; each judge marked what matters to them (is it worth it, would I lift the finger again, does it hit, does it change anything).

| | Animator | Phone | Veteran | Min-maxer | Critic | Designer |
|---|---|---|---|---|---|---|
| Strike | 5 | 8 | 5 | 10 | – | 7 |
| Heavy blow | 5–6 | hammer 8, others 1–2 | 2 | 4 | 4 | 8 |
| **Roll** | 4 | **10** | **9** | **10** | **10** | **10** |
| Ground Slam | 2 | 6 | 5 | 4 | 6 | 6 |
| Smoke Step | 3 | 9 | 9 | 2 | 8 | 4 |
| Rock Shield | 3 | 6 | 4 | 8 | 7 | 5 |
| Detonate | 1 | 6 | 6 | 3 | 5 | 8 |
| **Fireball** | 4 | **3** | 4 | 7 | **3** | 5 |
| Stone Wall | 4 | 3 | 2 | 3 | 2 | 1 |
| **Venom Cloud** | **1** | **3** | 4 | 7 | **3** | 8 |
| Lightning | 4 | 3–7 | 5 | 6 | 6 | 6 |
| Potions | 1 | 2–7 | 4–7 | 4–10 | 4 | 4–7 |

**Daniel was right about the Fireball and the venom.** Measured: a Fireball does 44 harm for half the mana, a plain chain of three strikes does 49 in a second for nothing. The cloud does more than it seems (92 over four rats), and nobody saw it happen.

**All six say the same:**
- The Perfect roll with its slow motion, the claws that glint, the mole whose paws get stuck: superb. Keep.
- A press gets lost: about a quarter of the presses on skills, spells and potions did nothing, exactly after a third strike, after a Perfect or after a bite.
- Slam, Fireball, Lightning and Detonate all say "about 25, Stopped!". Each has to do something that Strike can't, and they should speak to each other.
- He doesn't perform his skills and spells (he stands there while an icon floats at his lamp), and the creatures don't answer: the same flash and the same crumbs for a claw, a flame and a poison.
- Contact isn't always true: the pick lies in a face and nothing counts, or a number shows while it hangs short.
- Losing every carried relic in one defeat makes a sensible player leave them in the Vault. Then nobody ever builds anything.

**Over the whole game:** the first minutes and the first King are the best part. From there to the next boss the same creatures come back with more health, the most exciting skills sit behind gold medals in other games, and a fight of twenty seconds costs two minutes of digging. Missing: creatures that ask new questions, and a choice after a win.

**What follows from it**

| What | When |
|---|---|
| No press is lost; the Fireball | F2a, done (one press: 64 on a Brute that stands in the fire, 106 over three rats; it was 44) |
| Venom Cloud, venom on the body, Detonate with a real bang | F2b and F2c, done (cloud, then Detonate: 103 on a Brute, 395 over a pack; Detonate alone 22 and 45) |
| True contact, one verb for each skill and spell, new creatures, the King's great moments, when a fight starts and what a win gives | with the core loop, when the active combat goes into v2 |
| Relics lost in a defeat; choosing one of several finds | Daniel decides: both touch his own rules |
