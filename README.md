# Jack's Games

The main page (https://tzirelsmulevitz-wq.github.io/shorashim-game/) is Jack's menu: Shorashim, Times Tables, Reading, Chumash, Vocabulary and Telling Time.

## Shorashim

A flash card game for 42 shorashim (Hebrew roots) from Parshas Vayera: flip cards, a 10-question quiz, and a match game.

Play it at https://tzirelsmulevitz-wq.github.io/shorashim-game/shorashim/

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

Jack's Quiz Friday words (list #5: astronomer, contrast, despair, flee, constellation, observe, prairie, space, spirit, value). **Study the Words**, **Word Quiz** (pick the meaning, then write the word), **Same or Opposite** (synonyms and antonyms, like the Monday homework) and **Mini-Stories** (pick the word that fits a short story about Jack and his friends). For a new list, change `WORDS`, `SAME`, `OPP` and `MINI` at the top of the script in `vocab/index.html` (the right answer is first in `SAME`) and the `5` in the best-score keys (`quiz5`, `same5`, `mini5`).

Play it at https://tzirelsmulevitz-wq.github.io/shorashim-game/vocab/

## Reading

Short stories at reading levels O–P with tap-to-answer comprehension questions. After each answer, "Show me in the story" highlights the sentences that prove it. To add a story, add an entry at the top of `STORIES` in `reading/index.html` (the first answer listed is the right one; `look` sentences must be copied exactly from the story; a paragraph starting with `## ` becomes a heading). Then run `node tools/check-reading.js` and fix anything it reports. Stories Jack hasn't opened yet show a NEW badge.

**Choose-your-path adventures** live in the same `STORIES` array with `type: 'adventure'`, a `start` page, and `nodes`: each page has `paras` plus either `choices` (1–3, each `{ text, to }`) or an `ending` (`{ kind: 'super' | 'good' | 'oops', title, tip }`). Most pages also have a `check` quick question (3–4 answers, right one first, `look` copied from that page) that Jack answers before the choices appear. Some choices only work out if he read the clues carefully, and the endings he has found are saved, so he has a reason to read it again. The checker makes sure every choice leads to a real page and every path reaches an ending.

**Reading log.** Each time Jack opens a story is one session. Time counts only while the page is on screen and he has tapped or scrolled in the last 2 minutes, so leaving the iPad on a story doesn't add up: `readSecs` is time on the story or adventure pages, `qSecs` time on the questions (looking back included). When a session ends (questions finished, an ending reached, back to the list, or the page closed) it goes in `jacklog` as a round entry: `game: 'reading'`, `mode: 'story' | 'adventure'`, `sid`, `story` (title), `start`, `readSecs`, `qSecs`, `finished`, `label` (e.g. "6 / 7", "left before the questions", "Super ending: …"), `score`, `total`, and for adventures `ending` and `pages`. Each question and quick check he answers is logged as an answer with `sid` and `story`. A session still open when Safari closed the page is saved on the next visit (`reading:open`). Sessions under 10 seconds with no answers aren't logged.

A scheduled task posts a new story on random days (about 4–5 a week), rotating through many kinds: sports, magic tricks, true stories about real people, fun facts, how-tos, science experiments, cards, building, Lego, places near home, Shabbos and the Jewish holidays. Its commits start with `Reading: add`.

Play it at https://tzirelsmulevitz-wq.github.io/shorashim-game/reading/

## Road to 1776

A 7th grade review game (colonies to the Declaration of Independence): study cards, a quiz, a timeline and a match game, made from the class Review Companion Sheet.

Play it at https://tzirelsmulevitz-wq.github.io/shorashim-game/road-to-1776/

## Telling Time

Learning to read a clock from the very beginning, with a real watch as the prize. Play it at https://tzirelsmulevitz-wq.github.io/shorashim-game/clock/

**The map is a watch.** Its 12 numbers are the 12 levels, and each one lights up gold when Jack passes it. The hour hand points at the level he's on. When all 12 are lit and a grown-up confirms he read a real clock, the watch turns gold and shows his prize (a photo of the real watch, if one was added in Grown-ups).

1. O'clock · 2. Half past · 3. ⚡ Boss: o'clock and half past (8 right in 60 s) · 4. Quarter past · 5. Quarter to · 6. ⚡ Boss: all the quarters (8 in 75 s) · 7. Count by 5s · 8. To the minute · 9. ⚡ Boss: any time (8 in 90 s, no helper numbers) · 10. AM or PM? · 11. How long? · 12. ⌚ The Watch Test (15 questions, no hints, 13 to pass).

- Each level opens with a few **Learn** cards (animated clocks), shown before the first round and again with 📘 Learn.
- Normal levels are 10 questions mixing: **set the clock** (drag the hands; they turn together like a real clock, and snap to the level's step; ± buttons too), **pick the time**, **type the time** (tap the hour, then type 2-digit minutes), **find the clock** for a time or words like "quarter to 6", **AM or PM** (things from Jack's day, with his friends), and **how long** / **when does it end**. 8 of 10 (⭐⭐) lights the number. 💡 Help shows the minute numbers, colors how far the long hand went and gives a clue, but answers with help don't count for stars.
- Wrong answers show the right one: the hands move there and it explains what the long and short hands are doing.
- Wrong answers in the choices come from real mix-ups (the hour hand almost at the next number, the hands swapped, quarter past vs quarter to, reading the number the long hand points to as minutes).
- Avatars: one for each number lit up, plus specials (⭐⭐⭐ on a level, on 6 levels, 3 and 7 days in a row, beating a boss high score 3 times). Tap the avatar at the top.
- 🧪 Clock Lab: drag the hands and see the time in numbers and words, or show the time right now.

**Screen time bank.** Lighting up a number: +5 min (boss +10, Watch Test +15), once per level. Replaying a lit level: +1 for ⭐⭐, +2 for ⭐⭐⭐ (boss: +3 for a new high score, +1 otherwise; Watch Test again: +2), up to a daily practice limit (20 by default). Playing 3 days in a row: +5 (every 3rd day). Only a grown-up can cash minutes in, in 🔒 Grown-ups, which asks for a 4-digit PIN (the first time: the year you were born, then make the PIN). There you can also give a bonus or fix the bank, change the daily limit, add a photo and name for the watch, open all levels (numbers still light only when passed) and change the PIN. The game can't change the iPad's own Screen Time settings: the bank is a record of minutes earned and given.

**Saved on the iPad** under `jackclock:` (levels `lv`, `bank`, `days`, `seen`, avatars `av`/`avGot`, `pin`, `cap`, `photo`, `wname`, `openAll`, `watch`). **Logged** in `jacklog` with `game: 'clock'`: answers (`mode` lv1…lv11, boss3/6/9 or test, `item`, `ok`, `typed`, `help`), rounds (`round: true`, `score`, `total`, `label`, `stars`), bank entries (`bank`: + or − minutes, `why`, `kind`: level, practice, streak, cash or adjust) and the watch (`watch: true`). Rounds and bank entries carry `snap` (numbers lit, bank balance, earned, cashed, watch won), so the Progress page shows the watch and the bank from the newest entry. The boss levels and the Watch Test have high-score lists.

## Times Tables

Multiplication facts 0-10. Write each answer with a finger or stylus (or switch to a number pad), like a timed test. Beat the Clock (60 seconds) or Star Quiz (10 problems), with practice for missed facts.

Play it at https://tzirelsmulevitz-wq.github.io/shorashim-game/math/

### Handwriting

`math/digits-model.json` is a small neural network that reads handwritten digits on the iPad itself (`math/recognizer.js`). It was trained with `tools/train_digits.py` on the MNIST handwritten digit sample included in the `mnist` npm package (MNIST by Yann LeCun, Corinna Cortes and Christopher Burges, CC BY-SA 3.0). It reads about 96% of single digits correctly, so the game shows what it read before the answer is checked.

## Sending results

Every game logs Jack's answers on the iPad (`jacklog` in the browser's storage) and, at the end of each round, sends the whole log to the private `jack-progress` repo through `results-sync.js`, using the access token saved on the Progress page. The Progress page and the evening brief read it from there.

`results-sync.js` (included by the games, the menu and the Progress page) keeps trying until a send goes through: 15 s, 30 s, 1 min, 2 min, then every 5 minutes while a page is open, and again whenever a page opens, comes back on screen or the iPad goes online. While results are waiting, a small notice shows in the bottom corner ("Results not sent yet · trying again", with Try now). If the token is missing or not accepted it says so and links to the Progress page, where a parent can paste a new one. Only a device that finished a round tries to send (`jackunsent`), so opening the Progress page on a parent's phone never replaces the iPad's results. New games should log with the same `jacklog` format, call `JackSync.send()` when a round ends, and include `<script src="../results-sync.js?v=1">` before `</body>`.

## Progress page

`progress/` is the parents' view of Jack's results (Jack's entries only). A **Telling Time** card shows which of the 12 numbers are lit, whether the watch is won, and the screen time bank with its latest entries (earned and cashed in). **Latest** opens on his most recent day: Reading first (minutes read, each story he opened with how far he got, his score or ending, reading and question time, and the questions he missed), then for each game, when he played, every round's result by mode, what he missed (with his typed answer), anything he got right only with English help, and how the day's % right compares with the last day he played that game; ‹ › step through earlier days. **History** lists every day he played (tap a day to open it), **Trends** has one small chart per game of % right each day (minutes read each day for Reading) (tap a bar to open that day), and **Needs more practice / Doing well** can look at the last 2 weeks or all time. The Chumash readiness card shows only while a test is coming (`CHUMASH_TEST` in `chumash/ready.js`). On a parent's phone with the access token saved, the page loads the iPad's results when it opens, when it comes back on screen, every 2 minutes while open and with ↻ Refresh; Send results on a device with no results of its own only saves the token, so it never replaces the iPad's results. Add it to the Home Screen from Safari's Share menu to use it like an app (`progress/icon-180.png`).

## Auto-update

Safari can keep an old copy of a page for up to 10 minutes after a change. Every page includes the snippet in `tools/auto-update.html` (just before `</body>`): on load it compares the page with the live copy and switches to the new version if they differ, and if an update lands while a page is open it shows a "New update! Tap to get it" button. New pages should include the same snippet.
