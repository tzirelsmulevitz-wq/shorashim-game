# Jack's Games

The main page (https://tzirelsmulevitz-wq.github.io/shorashim-game/) is Jack's menu: his player card (points, rank, avatar), today's mission, and the games: Reading, Build the Pasuk, Writing, Math, Chumash, Shorashim, Vocabulary, Telling Time and Tie Your Shoes.

## Report-card goals (since Dec 16, 2026)

After Jack's 1st-trimester report card, the games practice the areas marked 2 (approaching) and the teachers' comments: inferential comprehension and retelling with details (Reading), translating pesukim (Build the Pasuk), grammar and organizing a piece of writing (Writing), and the next math units (division with 6–9, area, fractions). Not tefillah. All answers are tapped: no voice answers. Every answer from these games is logged with a `goal`: `inference`, `retell`, `translate`, `grammar`, `organize`, `division`, `area` or `fractions`. The Progress page's **Report card goals** card shows each one: right / answered in the last 2 weeks, days practiced, and the change from the 2 weeks before.

## Points, avatars and the daily mission

`jack-points.js` (included in every game after `results-sync.js`) counts points from the log, Jack's own entries only, from Dec 16, 2026, and banks them in `jackpts`, so they never go down when the log is trimmed:
- 10 points for an answer right the first time (5 with English help); each item counts once a day.
- Goal answers (with a `goal`) count double. Other games earn at most 300 points a day each.
- A story finished: +30. A round can carry a `bonus` (25 for each new star, 50 for beating a boss the first time, 100 for the daily mission).

Avatars (`AVATARS`) unlock at point totals, for missions and streaks, and for special feats (5 predictions that came true, 10 proofs on the first tap, 3 whole pesukim with no mistakes, 25 Fix-Its, a math boss). Earned ones are never taken away; the one he wears is `jackav`. Tap the avatar on the menu to choose.

**Daily mission** (`PLAN`, by weekday; none on Shabbos): Reading every day, plus two of Build the Pasuk, Writing and Math. A task is done when that game logs a round today (Reading: a finished story). When all are done, a `game: 'mission'` round (+100) is logged. The streak counts mission days in a row, skipping Saturdays. After every round, a toast shows the points earned, mission progress and any new avatar. Once a day the totals go in the log as a `game: 'points'` entry (total, today, missions, streak, avatar), which the Progress page reads.

## Tie Your Shoes

https://tzirelsmulevitz-wq.github.io/shorashim-game/shoes/ : an animated bunny-ears lesson in 7 steps (cross, tuck and pull, ear 1, ear 2, cross the ears, tuck one through, pull tight). The blue lace starts in the left hole and the orange in the right. Each step draws the laces on with a pointing hand; a dotted yellow line shows the move first. Back / Show me again / Next, tap a step number, or swipe the picture. "Read to me" reads each step aloud (on this iPad's voice). "I tied my real shoe!" counts in `jackshoes` and shows on the menu tile. Not part of the points or the daily mission.

Above it: Jack's Shoe Trick, our own narrated video (`shoes/shoe-trick.mp4`, 54 s, 1280x720): the tip-in-the-hole trick (cross, tuck and pull, poke each lace tip into the top hole on its side to make the loops, cross the loops, tuck one through, pull tight, pop the tips out). Original drawings; voice from espeak-ng (mbrola us1). Jack's iPad Safari only opens this site, so the page has no outside videos or links. To change the video, edit and rerun `tools/shoe-video/make.py` (needs ffmpeg, espeak-ng with mbrola-us1, and cairosvg), then copy its shoe-trick.mp4 into shoes/.


A flash card game for 48 shorashim (Hebrew roots) from Parshas Vayera: flip cards, a 10-question quiz, and a match game.

Play it at https://tzirelsmulevitz-wq.github.io/shorashim-game/shorashim/

## Chumash perek 19: the final review sheet

`chumash19/` follows the teacher's shorter answer key from Dec 31, 2026: questions 1-16 (5-10 keep the answers from her first key), Who Said It, Endings and Vav Hahipuch (4 words). In `chumash19/index.html`, `core: true` marks those questions in `SHEET` and `HIPUCH`; levels 1-10 and the practice test use only them. Items from her first, longer sheet are in the bonus levels, and in Today's Practice once all core questions are ready. `chumash19/ready.js` has `sections` (counted), `extra` (never counted) and `newKey` (questions whose answer changed: older tries don't count).

## Chumash

Review for Parshas Vayera, perek 18, made from both sides of the teacher's answer key (דַּפֵּי חֲזָרָה), questions 1-9, for the Chumash test on November 25. It goes in three steps, so Jack understands the story before the Hebrew:

**Levels, points and the family challenge.** The Chumash menu is a level map: The Story, Word Match, Cross It Out, Malach Match, Letter Bank, Build the Answer, the six review-sheet drills and the other two spelling games, ending with the Boss Level (the practice test). Each level shows the best stars from any round of it. A level opens when the one before it has 2 stars or has been played 3 times; a level already played stays open; the Boss Level also opens by itself the day before the test (`CHUMASH_TEST` in `ready.js`). Points: 10 for each answer right the first time (worksheet answers only with EN off), plus 50 for each star on the map, all added up from the log, with ranks from 🐣 New Talmid to 👑 Chumash Master. Anyone in the family can play on the iPad (“Who’s playing?”): their log entries get `who: name`, every level is open for them, and they share the high-score lists and the 👑 for the best score on each level. Only Jack's entries (no `who`) count toward his test checklist and the Progress page. It switches back to Jack after 30 minutes without playing. The Answer Key, flip cards, Spelling List, Today's practice and the six words are in the Practice Room, with no locks. **Avatars:** tap the avatar on the player card for the collection (`AVATARS`). Four are free; the rest are earned: one for each rank, five for stars on the map, and special ones (⭐⭐⭐ on a level, playing on 3 days, all spelling words, a 👑 family record, 20 worksheet answers right with EN off for the 👻 Ghost, ⭐⭐ on the Boss Level). Earned avatars are never taken away (`avGot@name`); the one being worn is `av@name` and shows on the player card, high scores and the family board.

1. **The Story**: the whole story of the pesukim (with the Rashis the test uses) in English, in four short chapters with comprehension questions after each one and "Show me in the story". Finishing it once opens steps 2 and 3 on that iPad.
2. **Learn the Words**: flip cards and Word Match for the key Hebrew words, starting with the question words (מִי, לָמָּה, מַדּוּעַ, אֵיזוֹ, מָה).
   - **Spelling** (not locked): the 29 basic words from the sheet, spelled the way the teacher writes them in her answer key, without nekudot (ביקור, אהל, שלשה). Spelling List (each word with its letters by name), Letter Bank (tap the letters in order, with hints for look-alike, sound-alike and final letters), Aleph-Bet Keys (type the whole word, then check, like a test) and Look, Cover, Write (write it with a finger, then check). Each round starts with the words he missed last time, and a missed word comes back once at the end of the round.
3. **The Worksheet**: the teacher crosses out the question word and writes the answer back in the question's own words, so these games practice exactly that.
4. **More from the Review Sheet** (pages 3-4 of the blank review sheet on Google Classroom): Vav Hahipuch (root and meaning), Prefixes and Endings (what the added letters mean, then the whole word), Who Am I?, Who Said It? and True or False. Data is in `HIPUCH`, `TCHILIYOT`, `SOFIYOT`, `MIMI`, `SAID` and `TF`; roots are written without final letters, like the class does.

**Ready for the test?** (on the Chumash page once the story is done) lists the 9 parts of the test with how many of their 44 questions are ready. Every test question Jack answers is logged with `skill` (its id in `chumash/ready.js`), `ok` (right on the first try) and `help` (English help was on, or he tapped a word for its meaning). A question is ready when his latest try *without* help was right the first time. From the card:
- **Today's practice**: 10 questions, the ones not tried or missed first, at most two from each part.
- **Practice test**: 16 questions from every part, one try each, English help switched off, with a score for each part.

The Progress page shows the same readiness for parents: each part, when it was last practiced, which questions are not ready yet (missed, only with English help, not tried) and the practice tests. On a parent's phone, paste the access token once and the page loads the results the iPad last sent. `chumash/ready.js` holds the test date and the list of test questions for both pages.

A countdown to the test shows on the Chumash page and on its tile in the menu, and hides itself after the test day. For the next test, change `TEST` near the top of the script in `chumash/index.html` and the date in the countdown script in `index.html`.

Help everywhere: tap any Hebrew word to see what it means, and the **EN** button (on at first) shows English under the questions, answers, choices and pieces.

- **Answer Key**: each question; tap to cross out the question word and see the answer.
- **Cross It Out**: tap the question word to cross it out, then fill in the blanks of the answer. Question 5 is each malach's job. Score = steps right on the first try.
- **Build the Answer**: tap the pieces of the answer in order (after two misses the right piece glows).
- **Malach Match**: match Refael, Gavriel and Michael to their jobs, then a bonus question.
- **The six words**: study and quiz for the six verb forms (roots and meanings) from the earlier worksheet.

Everything is at the top of the script in `chumash/index.html`: `STORY` (chapters, questions with the right answer first, and `look` sentences copied exactly from the chapter), `VOCAB`, `SPELL` (the spelling words: `w` is the plain spelling and `n` the same letters with nekudot), `SHEET` (each question has its number on the sheet as `n`; `stmt: true` marks a fill-in sentence with no question mark), `SEQ` (the order on the sheet, with question 5 as `'M'`) and `MALACHIM` (in each answer, `tiles` must read the same as the answer `a` when joined with spaces), and `GLOSS` / `PHRASES` (the English for every Hebrew word and piece).

Play it at https://tzirelsmulevitz-wq.github.io/shorashim-game/chumash/

## Vocabulary

Jack's Quiz Friday words. The newest list opens first, and the **Word list** buttons switch to older ones.

- **List #7** (Dec 21): mission, lunar, literal, nonliteral, calculate, mathematician, satellite, exact, trajectory, figure. From the Moon mission packet, which has no definition list, so the meanings follow how its pages use the words.
- **List #6** (Dec 14): layer, sacred, revolve around, universe, condemn, orbit, pardon, telescope, contribution, astronaut. Made from the packet "A Journey Through the Universe" (its word bank misprints orbit as "obit").
- **List #5**: astronomer, contrast, despair, flee, constellation, observe, prairie, space, spirit, value.

Modes: **Study the Words**, **Word Quiz** (pick the meaning, then write the word), **Same or Opposite** (synonyms and antonyms, like the packet's synonym page), **Mini-Stories** (pick the word that fits a short story about Jack and his friends), and for #6 also **Context Clue Detective** (read the sentence, pick the meaning) and **Pardon or Condemn?** (forgive or punish, the two words he mixed up). On the #6 synonym page Jack circled "ordinary" for sacred and "punish" for pardon, so those items (`always: true`) come up in every Same or Opposite round, and a wrong pick of them shows a warning (`trap`).

List #7 also has **Literal or Nonliteral?** (`LIT7`), **Noun Hunt** (`NOUN7`: tap every noun, marked with `[ ]`), **Singular or Plural?** (`SP7`, the noun in bold) and **Best Answer** (`SHOW7`: the full sentence that restates the question and gives a detail, best first, like the "Show What You Know" page). The items are new practice, not the homework questions. Noun Hunt and Singular or Plural log `goal: 'grammar'`. `no` on an item lists words never offered as wrong answers because they could also be right (calculate / figure).

For a new list, add `WORDS8`, `SAME8`, `OPP8`, `MINI8` (and optionally `CLUE8` and the others) to the script in `vocab/index.html`, add an entry to `LISTS`, set `CURRENT` to 8, and change the 7 in the "New words" badge script in `index.html`. The right answer is first in `SAME` and `CLUE`. Every answer and round is logged with `list`; rounds from before lists were numbered count as list 5. Best scores are saved per list (`quiz6`, `same6`, ...), and the high-score list on each result screen shows only that list's rounds.

Play it at https://tzirelsmulevitz-wq.github.io/shorashim-game/vocab/

## Reading

Short stories at reading levels O–P with tap-to-answer comprehension questions. After each answer, "Show me in the story" highlights the sentences that prove it. To add a story, add an entry at the top of `STORIES` in `reading/index.html` (the first answer listed is the right one; `look` sentences must be copied exactly from the story; a paragraph starting with `## ` becomes a heading). Then run `node tools/check-reading.js` and fix anything it reports. Stories Jack hasn't opened yet show a NEW badge.

**Choose-your-path adventures** live in the same `STORIES` array with `type: 'adventure'`, a `start` page, and `nodes`: each page has `paras` plus either `choices` (1–3, each `{ text, to }`) or an `ending` (`{ kind: 'super' | 'good' | 'oops', title, tip }`). Most pages also have a `check` quick question (3–4 answers, right one first, `look` copied from that page) that Jack answers before the choices appear. Some choices only work out if he read the clues carefully, and the endings he has found are saved, so he has a reason to read it again. The checker makes sure every choice leads to a real page and every path reaches an ending.

**Report-card steps in every story** (not adventures), for inferential comprehension and retelling:
- `predict: { after, q, a, clue, reveal }`: the story stops after paragraph `after` (0-based) for a 🔮 prediction (3 answers, what really happens first). `clue` is copied word-for-word from paragraphs 0 to `after` and hints at it. After paragraph `reveal` (where it happens) a banner says whether it came true, or shows the clue. The pick is saved (`reading:pred:<id>`), so reading again doesn't stop.
- `clues: [2 × { q, a, look }]`: 🕵️ Clue Detective, after the story questions: an inference question (4 answers, right first, not the same as a story question), then "Prove it!": Jack taps the sentence in the story that shows it (any sentence overlapping a `look` text counts; after two wrong taps it's shown).
- `retell: [5 events in order]` and `details: [2 × { i, a }]`: 🔁 Retell in Order (tap the events first to last), then ➕ Add a Detail: for retell event `i`, pick the detail from the story (3 answers, right first).

These are logged as answers with `kind` (predict, clue, proof, retell, detail) and `goal` (inference or retell). `node tools/check-reading.js` checks them too.

**Reading log.** Each time Jack opens a story is one session. Time counts only while the page is on screen and he has tapped or scrolled in the last 2 minutes, so leaving the iPad on a story doesn't add up: `readSecs` is time on the story or adventure pages, `qSecs` time on the questions (looking back included). When a session ends (questions finished, an ending reached, back to the list, or the page closed) it goes in `jacklog` as a round entry: `game: 'reading'`, `mode: 'story' | 'adventure'`, `sid`, `story` (title), `start`, `readSecs`, `qSecs`, `finished`, `label` (e.g. "6 / 7", "left before the questions", "Super ending: …"), `score`, `total`, and for adventures `ending` and `pages`. Each question and quick check he answers is logged as an answer with `sid` and `story`. A session still open when Safari closed the page is saved on the next visit (`reading:open`). Sessions under 10 seconds with no answers aren't logged.

A scheduled task posts a new story on random days (about 4–5 a week), rotating through many kinds: sports, magic tricks, true stories about real people, fun facts, how-tos, science experiments, cards, building, Lego, places near home, Shabbos and the Jewish holidays. Its commits start with `Reading: add`.

Play it at https://tzirelsmulevitz-wq.github.io/shorashim-game/reading/

## Build the Pasuk

Bereishis 18:1–8 (Parshas Vayera), for "Can translate pesukim". Play it at https://tzirelsmulevitz-wq.github.io/shorashim-game/pasuk/

A level map of 13 levels: each pasuk (long ones in two parts), and a ⚡ Word Blitz boss after pesukim 2, 5 and 8. Each level shows the pasuk with "what's happening" in English, then:
1. **Break It Down**: 3 key words. For each, the shoresh (written with dots, like the class's shorashim list), what the letters added at the beginning mean (תְּחִלִּיּוֹת, the class's meanings) or at the end (סוֹפִיּוֹת), and for vav hahipuch words, who did it (הוּא, הִיא, הֵם). Then the word lights up: beginning · shoresh · ending.
2. **Build the Pasuk**: tap the English for each Hebrew word in order (later levels add 2 tiles that don't belong; after 2 misses the right tile glows).

Stars: 95% right the first time = ⭐⭐⭐, 80% = ⭐⭐, 60% = ⭐. A level opens at ⭐⭐ on the one before. **Word Blitz**: 10 words right in 90 seconds, a wrong answer takes 5 seconds off; stars by seconds left (40+ / 20+ / beaten), with a high-score list. Logged as `game: 'pasuk'`, `goal: 'translate'`, `mode: 'level'` (kind `who` / `beginning` / `ending` / `shoresh` / `word`) or `'blitz'`, with `lvl`. For a new perek, replace `LEVELS` and `PEREK` in `pasuk/index.html` and run `node tools/check-pasuk.js`.

## Writing

For "Language conventions / grammar" and "publishing a writing piece" (a clear opening sentence, details that stay on topic and answer the question). Play it at https://tzirelsmulevitz-wq.github.io/shorashim-game/writing/

Levels: Capitals and End Marks, Odd One Out, Verbs That Match, Best Opening Sentence, ⚡ Editor's Desk, Commas and Apostrophes, Answer It and Run-ons, Stay on Topic, ⚡ Final Edit. Item types in `POOLS`: **Fix-It** (`s` with one wrong word, `c` fixed, `o` two wrong fixes: tap the mistake, then pick the fix), **Odd One Out** (`topic`, 4 details with the odd one last), **Best Opening Sentence** (3 details, 3 openings with the best first), **Answer It / Run-ons** (`ask`, optional run-on `s`, 3 answers with the best first). Missed items come first next round. A boss mixes levels, one try each (⭐⭐⭐ = all right). Logged as `game: 'writing'`, `mode` = the level id, `goal` grammar or organize. Check with `node tools/check-writing.js`.

## Road to 1776

A 7th grade review game (colonies to the Declaration of Independence): study cards, a quiz, a timeline and a match game, made from the class Review Companion Sheet.

Play it at https://tzirelsmulevitz-wq.github.io/shorashim-game/road-to-1776/

## Telling Time

Learning to read a clock, with a real watch as the prize. Play it at https://tzirelsmulevitz-wq.github.io/shorashim-game/clock/

**The map is a watch.** Its 12 numbers are the 12 levels, and each one lights up gold when Jack passes it. The hour hand points at the level he's on. When all 12 are lit and a grown-up confirms he read a real clock, the watch turns gold and shows his prize (a photo of the real watch, if one was added in Grown-ups).

**The harder watch (since Dec 7).** Jack lit all 12 numbers of the first version in about 35 minutes (92% right), so it was rebuilt to be harder and he started over (avatars kept):

1. Quarters · 2. Count by 5s · 3. ⚡ Boss: 5-minute times · 4. To the minute · 5. Time words ("twenty to 4") · 6. ⚡ Boss: any time · 7. Real watch (lines, no numbers) · 8. Roman numerals · 9. ⚡ Boss: all the faces · 10. AM, PM and noon · 11. How long? · 12. ⌚ The Watch Test.

- **No guessing:** questions are mostly **drag the hands** and **type the time** (tap the hour, type 2-digit minutes). Multiple choice only in levels 1 and 2.
- **10 out of 10** without help lights a normal level. 💡 Help is there, but answers with help don't count.
- **Bosses:** 10 right in 90 seconds; a wrong answer takes 5 seconds off the clock.
- **Times past :30 are weighted** (where the short hand fooled him: 11:35 read as 12:35).
- **AM/PM:** type the time and tap AM or PM (both must be right), including puzzles that cross noon or midnight ("11:30 PM, 45 minutes later").
- **How long?:** move the clock forward across the hour, move it back to when something started, and type how long (hours + minutes).
- **The Watch Test:** 20 questions from every level, no hints, no choices; 19 right to pass; **one try a day** (counted from the first answer).
- **One new number a day.** After lighting a number, the next one opens tomorrow (🌙 on the map). Lit levels can be replayed for practice.
- Wrong answers show the right one and explain it step by step (the hands move there; "From 3:40, 20 minutes gets to 4:00, then 15 more is 4:15").
- Avatars: a new one for each number lit, plus specials. The ones from the first watch are kept (`avKeep`).
- 🧪 Clock Lab: drag the hands on a numbers, lines or Roman face, and see the time in numbers and words.

**Screen time bank.** Lighting up a number: +2 min (boss +5, Watch Test +10), once per level. Replaying a lit level with ⭐⭐⭐: +1 (boss: +2 for a new high score, +1 otherwise; Watch Test passed again: +2), up to a daily practice limit (10 by default). Playing 3 days in a row: +5 (every 3rd day). Only a grown-up can cash minutes in.

**Grown-ups (🔒).** Every grown-up action asks for the 4-digit PIN (set by Abba). Forgot the PIN? A grown-up check (a 2-digit × 2-digit problem) lets you make a new one; setups and resets are logged and show on the Progress page. The screen closes after 45 seconds without a tap, when the iPad is put away, and after each cash-in or bonus, and each bonus or fix asks to confirm (on Dec 6 the old +5 button was tapped 54 times in 22 seconds; those 260 minutes were taken back when the harder watch started). Also there: daily practice limit, a photo and name for the watch, open all levels (still one new number a day), change PIN. The game can't change the iPad's own Screen Time settings: the bank is a record of minutes earned and given.

**Saved on the iPad** under `jackclock:` (levels `lv`, `bank`, `days`, `seen`, `testDay`, avatars `av`/`avGot`/`avKeep`, `pin`/`pinv`, `cap`, `photo`, `wname`, `openAll`, `watch`, `season`, `s2intro`). **Logged** in `jacklog` with `game: 'clock'`: answers (`mode` x1…x11, xboss3/6/9 or xtest for the harder watch; lv1…, boss…, test for the first one; `item`, `ok`, `typed`, `help`), rounds (`round: true`, `score`, `total`, `label`, `stars`), bank entries (`bank`: + or − minutes, `why`, `kind`: level, practice, streak, cash, adjust or fix), the watch (`watch: true`), the harder watch starting (`season: 2`) and PIN events (`pin`: set, reset or changed). Rounds and bank entries carry `snap` (numbers lit, bank balance, earned, cashed, watch won), so the Progress page shows the watch and the bank from the newest entry. The boss levels and the Watch Test have high-score lists.

## Money Wiz
`money/index.html` — Jack's money game: coins and bills through to banking and stocks, with **$10** as the prize.

- **20 levels in five stages**: Coins (1-4), Dollars (5-8), Spending (9-12), Banking (13-16), Investing (17-20).
  Each stage ends with a timed boss; level 20 is the Money Wiz Test (25 questions, pass 23).
- **How it is paced.** A level is "banked" only on a **perfect round** (10 out of 10; bosses need the target
  before the clock runs out), and **at most one new level a day**. Replaying a banked level is practice.
  So the $10 takes weeks, not an afternoon — the lesson from the first telling-time game.
- **The $10**: $2 for each stage finished, shown filling the piggy bank on the map. A grown-up pays it out.
- **Screen time** on top: +2 to +6 minutes for banking a level, +10 for the Money Wiz Test, +1 for replaying a
  banked level with three stars (up to 3 a day). Cashed in on the "Use my minutes" button.
- **24 avatars**: one for each of the 20 levels, plus On Fire (3 levels in a row with no hints), No Hints,
  Stage Master and Ten Dollars. Earned avatars are kept in `jackmoney:avKeep` and never taken away.
- **What it teaches.** Coins have no numerals on them, so level 1 is reading `ONE CENT`, `QUARTER DOLLAR` and so
  on from the coin itself. Then skip-counting, mixed handfuls, dollars-and-cents notation, building an amount,
  fewest coins, adding, change, and store word problems. The banking stage covers a checking account and what a
  debit card really spends, savings interest and compounding, and a credit card as a loan whose interest works
  against you. The investing stage covers what a share is, gain and loss when the price moves, risk versus a
  savings account, and save/spend/invest choices. Each of those levels opens with "Show me how" cards.
- **Question types** are generated, never a fixed list: `name value same mix bills write say make few add addc
  sub enough store concept13 bal debit concept14 interest grow concept15 credit mincard concept17 shares
  concept18 stockmove risk concept19 budget choose`.
- **Saved on the iPad** under `jackmoney:` — `lv` (levels, stars, when each was banked), `bank` (screen-time
  minutes), `av`/`avKeep` (avatars), `testDay`, `streak`/`bestStreak`.
- **Logged** to `jacklog` like the other games: answers, rounds (with `banked`), and bank entries, each round
  and bank entry carrying a `snap` of the levels banked, the dollars earned and the minutes, which is what the
  Progress page and the menu badge read.

## Math

The menu tile says Math; the page is still `math/`.

**Next units** (at the bottom, or `math/#next`), the class's next units on the report card, for double points: **Division** (warm-up ÷2–10, ÷6, ÷7, ÷8, ÷9, missing number, ⚡ boss of × and ÷), **Area** (count the squares, rows × columns, side lengths, missing side, two rectangles, ⚡ boss) and **Fractions** (name the shaded part, number line, which is bigger, equal fractions, ⚡ boss). 10 questions a level: 10 = ⭐⭐⭐, 9 = ⭐⭐ (opens the next level), 8 = ⭐. A boss is 10 right in 90 seconds (a wrong answer takes 5 seconds off) and opens the next unit. Wrong answers show the reason. Numbers on the keypad, fractions tapped. Logged as `game: 'math'`, `mode` div / area / frac (or div-boss…), `goal` division / area / fractions, `lvl`.

### Times Tables

Multiplication facts 0-10. Write each answer with a finger or stylus (or switch to a number pad), like a timed test. Beat the Clock (60 seconds) or Star Quiz (10 problems), with practice for missed facts.

Play it at https://tzirelsmulevitz-wq.github.io/shorashim-game/math/

### Handwriting

`math/digits-model.json` is a small neural network that reads handwritten digits on the iPad itself (`math/recognizer.js`). It was trained with `tools/train_digits.py` on the MNIST handwritten digit sample included in the `mnist` npm package (MNIST by Yann LeCun, Corinna Cortes and Christopher Burges, CC BY-SA 3.0). It reads about 96% of single digits correctly, so the game shows what it read before the answer is checked.

## Sending results

Every game logs Jack's answers on the iPad (`jacklog` in the browser's storage) and, at the end of each round, sends the whole log to the private `jack-progress` repo through `results-sync.js`, using the access token saved on the Progress page. The Progress page and the evening brief read it from there.

`results-sync.js` (included by the games, the menu and the Progress page) keeps trying until a send goes through: 15 s, 30 s, 1 min, 2 min, then every 5 minutes while a page is open, and again whenever a page opens, comes back on screen or the iPad goes online. While results are waiting, a small notice shows in the bottom corner ("Results not sent yet · trying again", with Try now). If the token is missing or not accepted it says so and links to the Progress page, where a parent can paste a new one. Only a device that finished a round tries to send (`jackunsent`), so opening the Progress page on a parent's phone never replaces the iPad's results. New games should log with the same `jacklog` format, call `JackSync.send()` when a round ends, and include `<script src="../results-sync.js?v=1">` and then `<script src="../jack-points.js?v=1">` before `</body>`.

## Progress page

`progress/` is the parents' view of Jack's results (Jack's entries only). It opens with **Report card goals**: his points, avatar and mission streak, then each goal from the report card with how he did on it in the last 2 weeks. A **Telling Time** card shows which of the 12 numbers are lit, whether the watch is won, and the screen time bank with its latest entries (earned and cashed in). **Latest** opens on his most recent day: Reading first (minutes read, each story he opened with how far he got, his score or ending, reading and question time, and the questions he missed), then for each game, when he played, every round's result by mode, what he missed (with his typed answer), anything he got right only with English help, and how the day's % right compares with the last day he played that game; ‹ › step through earlier days. **History** lists every day he played (tap a day to open it), **Trends** has one small chart per game of % right each day (minutes read each day for Reading) (tap a bar to open that day), and **Needs more practice / Doing well** can look at the last 2 weeks or all time. The Chumash readiness card shows only while a test is coming (`CHUMASH_TEST` in `chumash/ready.js`). On a parent's phone with the access token saved, the page loads the iPad's results when it opens, when it comes back on screen, every 2 minutes while open and with ↻ Refresh; Send results on a device with no results of its own only saves the token, so it never replaces the iPad's results. Add it to the Home Screen from Safari's Share menu to use it like an app (`progress/icon-180.png`).

## Auto-update

Safari can keep an old copy of a page for up to 10 minutes after a change. Every page includes the snippet in `tools/auto-update.html` (just before `</body>`): on load it compares the page with the live copy and switches to the new version if they differ, and if an update lands while a page is open it shows a "New update! Tap to get it" button. New pages should include the same snippet.
