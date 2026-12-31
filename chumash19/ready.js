/* Jack's Chumash test: the parts of the test (from the teacher's review sheet, Parshas Vayera perek 19)
   and how ready Jack is for each part. Shared by chumash19/index.html and progress/index.html.

   Every test question the game asks is logged with:
     skill  one of the ids below
     ok     right on the first try
     help   the EN English help was on, or he tapped a word to see what it means
   A question is READY when his latest try WITHOUT help was right on the first try.

   The ids must match chumash19/index.html: q + the question's number on the sheet, m- + the malach's
   name, h: / s: / t: + the word, and mimi: / tf: / said: + the position in MIMI / TF / SAID.
   When a new test comes, change the date and the sections here (and bump ready.js?v= in both pages). */
var CHUMASH_TEST = {
  y: 2027, m: 1, d: 6, label: 'Wednesday, January 6',
  /* the teacher's final review sheet (Dec 31, 2026): what the test, Today's Practice and Ready count use */
  sections: [
    { id: 'sheet1', name: "Questions 1–4", skills: [
      ["q1", "מָה קָרָה לִסְדוֹם וַעֲמֹרָה?"],
      ["q2", "אֵיפֹה יָשַׁב לוֹט בְּאוֹתוֹ זְמַן?"],
      ["q3", "לָמָּה לוֹט אָמַר לָסוּר לַבַּיִת שֶׁלּוֹ?"],
      ["q4", "מָה קָרָה לְאֵשֶׁת לוֹט וְלָמָּה זֶה הָיָה הָעֹנֶשׁ שֶׁלָּהּ?"]] },
    { id: 'sheet2', name: "Questions 5–10", skills: [
      ["q5", "מִי הֵם שֶׁלֹּא רָצוּ לַעֲזֹב אֶת סְדוֹם?"],
      ["q6", "לָמָּה הָעֹנֶשׁ הִתְחִיל עִם הַקְּטַנִּים?"],
      ["q7", "מִמִּי לוֹט לָמַד עַל מִצְוַת הַכְנָסַת אוֹרְחִים?"],
      ["q8", "מִי הֵם שֶׁלֹּא הֶאֱמִינוּ שֶׁה׳ יַשְׁמִיד אֶת סְדוֹם?"],
      ["q9", "מָה עָשׂוּ הַמַּלְאָכִים לְאַנְשֵׁי סְדוֹם?"],
      ["q10", "מִי הֵם שֶׁחָשְׁבוּ שֶׁלּוֹט הָיָה כְּמוֹ אִישׁ שֶׁעוֹשֶׂה צְחוֹק?"]] },
    { id: 'sheet3', name: "Questions 11–15", skills: [
      ["q11", "לְאֵיפֹה רָצָה לוֹט לִבְרֹחַ?"],
      ["q12", "לָמָּה ה׳ הִצִּיל אֶת לוֹט?"],
      ["q13", "לָמָּה לוֹט לֹא מִהֵר?"],
      ["q14", "מִי יוֹשֵׁב עַל הָהָר?"],
      ["q15", "לָמָּה לָקַח לַמַּלְאָכִים הַרְבֵּה זְמַן לָלֶכֶת מֵחֶבְרוֹן לִסְדוֹם?"]] },
    { id: 'mal', name: "Question 16: each malach’s job", skills: [
      ["m-gavriel", "גַּבְרִיאֵל"],
      ["m-refael", "רְפָאֵל"]] },
    { id: 'said', name: "Who Said It?", he: "מִי אָמַר אֶל מִי", skills: [
      ["said:1", "עֹד מִי לְךָ פֹה, חָתָן וּבָנֶיךָ וּבְנֹתֶיךָ"],
      ["said:2", "אַל נָא אַחַי תָּרֵעוּ"],
      ["said:3", "כִּי מַשְׁחִתִים אֲנַחְנוּ אֶת הַמָּקוֹם הַזֶּה"],
      ["said:4", "וְכֹל אֲשֶׁר לְךָ בָּעִיר הוֹצֵא מִן הַמָּקוֹם"],
      ["said:5", "קוּם קַח אֶת אִשְׁתְּךָ וְאֶת שְׁתֵּי בְנֹתֶיךָ הַנִּמְצָאֹת"],
      ["said:6", "אַיֵּה הָאֲנָשִׁים אֲשֶׁר בָּאוּ אֵלֶיךָ הַלָּיְלָה, הוֹצִיאֵם אֵלֵינוּ"]] },
    { id: 'sofiyot', name: "Endings", he: "סוֹפִית", skills: [
      ["s:אִשְׁתִּי", "אִשְׁתִּי"],
      ["s:בֵּיתֵךְ", "בֵּיתֵךְ"],
      ["s:חֲתָנָיו", "חֲתָנָיו"],
      ["s:בְּיָדָהּ", "בְּיָדָהּ"],
      ["s:צַעֲקָתֵנוּ", "צַעֲקָתֵנוּ"],
      ["s:וּבְנוֹתֶיךָ", "וּבְנוֹתֶיךָ"],
      ["s:וּבָנֶיךָ", "וּבָנֶיךָ"],
      ["s:אִשְׁתְּךָ", "אִשְׁתְּךָ"]] },
    { id: 'hipuch', name: "Vav Hahipuch", he: "הַהִפּוּךְ", skills: [
      ["h:וַיֹּאמְרוּ", "וַיֹּאמְרוּ"],
      ["h:וַיִּקְרְאוּ", "וַיִּקְרְאוּ"],
      ["h:וַיִּשְׁלְחוּ", "וַיִּשְׁלְחוּ"],
      ["h:וַיֵּצֵא", "וַיֵּצֵא"]] }
  ],
  /* on her first, longer sheet but not on the final one: extra practice only, never counted */
  extra: [
    { id: 'sheet4', name: "Questions 17–19", skills: [
      ["q17", "מִי הָיוּ הַמַּלְאָכִים שֶׁהָלְכוּ לִסְדוֹם?"],
      ["q18", "אֵיךְ הֵגִיבוּ הַחֲתָנִים לְמָה שֶׁלּוֹט אָמַר?"],
      ["q19", "אֵיךְ אַנְשֵׁי סְדוֹם שָׁמְעוּ שֶׁיֵּשׁ לְלוֹט אוֹרְחִים?"]] },
    { id: 'hipuch2', name: "More Vav Hahipuch", he: "הַהִפּוּךְ", skills: [
      ["h:וַיַּהֲפֹךְ", "וַיַּהֲפֹךְ"],
      ["h:וַתְּהִי", "וַתְּהִי"],
      ["h:וַיַּשְׁכֵּם", "וַיַּשְׁכֵּם"],
      ["h:וַיַּשְׁקֵף", "וַיַּשְׁקֵף"],
      ["h:וַיִּזְכֹּר", "וַיִּזְכֹּר"]] },
    { id: 'mimi', name: "Who Am I?", he: "מִי אֲנִי", skills: [
      ["mimi:1", "רָצָה לִשְׁמֹר עַל הָאוֹרְחִים שֶׁלּוֹ"],
      ["mimi:2", "נָסַבּוּ עַל הַבַּיִת"],
      ["mimi:3", "לֹא מָצְאוּ אֶת פֶּתַח הַדֶּלֶת"],
      ["mimi:4", "רָצוּ לִשְׁבֹּר אֶת הַדֶּלֶת"],
      ["mimi:5", "סִנְוְרוּ אֶת אַנְשֵׁי סְדוֹם"]] },
    { id: 'tchiliyot', name: "Prefixes", he: "תְּחִלִּיּוֹת", skills: [
      ["t:כְּהוֹצִיאָם", "כְּהוֹצִיאָם"],
      ["t:הַחוּצָה", "הַחוּצָה"],
      ["t:תַּבִּיט", "תַּבִּיט"],
      ["t:בְּעֵינֶיךָ", "בְּעֵינֶיךָ"],
      ["t:אוּכַל", "אוּכַל"],
      ["t:לְהַחֲיוֹת", "לְהַחֲיוֹת"],
      ["t:וְאָתִי", "וְאָתִי"],
      ["t:הֶעָרִים", "הֶעָרִים"],
      ["t:מֵהַשְּׁכֵנִים", "מֵהַשְּׁכֵנִים"]] },
    { id: 'tf', name: "About Whom?", he: "עַל מִי נֶאֱמַר", skills: [
      ["tf:1", "וַתְּהִי נְצִיב מֶלַח"],
      ["tf:2", "כְּקִיטֹר הַכִּבְשָׁן"],
      ["tf:3", "וַיְשַׁלַּח אֶת לוֹט מִתּוֹךְ הַהֲפֵכָה"],
      ["tf:4", "וַיַּשְׁכֵּם בַּבֹּקֶר אֶל הַמָּקוֹם אֲשֶׁר עָמַד שָׁם"],
      ["tf:5", "וַיַּשְׁקֵף עַל פְּנֵי סְדוֹם וַעֲמֹרָה"],
      ["tf:6", "וַיַּהֲפֹךְ אֶת הֶעָרִים"]] }
  ],
  /* her final sheet has a different answer for these, so tries from before it do not count */
  newKey: { from: Date.UTC(2026, 11, 31, 21), skills: ['q1', 'q3', 'q4', 'q13', 'q15'] }
};

/* status of each question: new (never tried), help (tried only with help), missed (latest try without help
   was wrong), ready (latest try without help was right the first time). */
function chumashReadiness(entries) {
  var by = {};
  (entries || []).forEach(function (e) {
    if (!e || e.game !== 'chumash19' || !e.skill) return;
    if (e.who && e.who !== 'Jack') return;   /* someone else in the family played */
    if (e.t < CHUMASH_TEST.newKey.from && CHUMASH_TEST.newKey.skills.indexOf(e.skill) >= 0) return;
    var s = by[e.skill] || (by[e.skill] = { tries: 0, t: 0, lastNoHelp: null });
    s.tries++; s.t = Math.max(s.t, e.t || 0);
    if (!e.help) s.lastNoHelp = !!e.ok;
  });
  var total = 0, ready = 0, last = 0;
  var measure = function (sec, counts) {
    var items = sec.skills.map(function (k) {
      var s = by[k[0]];
      var status = !s ? 'new' : s.lastNoHelp === true ? 'ready' : s.lastNoHelp === false ? 'missed' : 'help';
      return { id: k[0], label: k[1], status: status, tries: s ? s.tries : 0, t: s ? s.t : 0 };
    });
    var count = function (st) { return items.filter(function (i) { return i.status === st; }).length; };
    var r = count('ready'), tried = items.length - count('new');
    var t = items.reduce(function (m, i) { return Math.max(m, i.t); }, 0);
    if (counts) { total += items.length; ready += r; } last = Math.max(last, t);
    return { id: sec.id, name: sec.name, he: sec.he || '', items: items, total: items.length, ready: r, tried: tried,
      helpOnly: count('help'), missed: count('missed'), t: t,
      state: r === items.length ? 'ready' : tried ? 'practicing' : 'new' };
  };
  var sections = CHUMASH_TEST.sections.map(function (sec) { return measure(sec, true); });
  var extra = CHUMASH_TEST.extra.map(function (sec) { return measure(sec, false); });
  return { sections: sections, extra: extra, total: total, ready: ready, last: last };
}

function chumashDaysLeft() {
  var t = new Date(CHUMASH_TEST.y, CHUMASH_TEST.m - 1, CHUMASH_TEST.d), n = new Date();
  n.setHours(0, 0, 0, 0);
  return Math.round((t - n) / 86400000);
}
