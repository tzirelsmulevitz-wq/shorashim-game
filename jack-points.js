/* Jack's points, avatars and daily mission, shared by all of Jack's games and the menu.

   POINTS are counted from the results log ('jacklog'): Jack's own entries only (no `who`, or who = Jack),
   from START on. They are banked in 'jackpts' as they are counted, so they never go down when the log
   is trimmed. Rules:
   - An answer right the first time: 10 points (5 if he used English help). Each item counts once a day.
   - Report-card goal practice (entries with a `goal`, like Clue Detective or Build the Pasuk): double points.
   - Other games: at most 300 points a day each, so the goal games are the fastest way up.
   - A story finished: +30. A round can carry a `bonus` (a new star, a boss beaten, the daily mission).
   AVATARS unlock with total points, missions and a few special feats; earned ones are never taken away.
   The DAILY MISSION is 2–3 tasks a day (no mission on Shabbos), from the report-card goals. Finishing it
   logs a mission round (+100). The menu shows all of this; in the games, a toast shows what a round earned.
   Once a day the points total is written to the log as a `game: 'points'` entry, so the Progress page
   (and the parents' phones) can show it. Games include this file after results-sync.js. */
(function () {
  'use strict';
  var START = new Date(2026, 11, 16).getTime();   /* Dec 16, 2026: points count from here on */
  var CAP = 300;                                  /* daily points per non-goal game */

  var RANKS = [[0, '🐣', 'Rookie'], [1000, '🥉', 'Explorer'], [3000, '🥈', 'Adventurer'], [6000, '🥇', 'Hero'],
               [10000, '💎', 'Champion'], [16000, '🚀', 'Legend'], [24000, '👑', 'Grand Master']];
  var AVATARS = [
    { e: '🧢', n: 'Rookie' }, { e: '😎', n: 'Cool Cat' }, { e: '🐢', n: 'Turtle' },
    { e: '🥷', n: 'Ninja', pts: 300 }, { e: '🧙', n: 'Wizard', pts: 700 }, { e: '🧑‍🚀', n: 'Astronaut', pts: 1200 },
    { e: '🐊', n: 'Crocodile', pts: 1800 }, { e: '🏎️', n: 'Race Car', pts: 2500 }, { e: '🐉', n: 'Dragon', pts: 3300 },
    { e: '🤠', n: 'Cowboy', pts: 4200 }, { e: '👾', n: 'Space Invader', pts: 5200 }, { e: '🕹️', n: 'Joystick', pts: 6400 },
    { e: '🐺', n: 'Wolf', pts: 7800 }, { e: '🧞', n: 'Genie', pts: 9400 }, { e: '🛸', n: 'UFO', pts: 11200 },
    { e: '🐋', n: 'Whale', pts: 13200 }, { e: '🌋', n: 'Volcano', pts: 15500 }, { e: '🏆', n: 'Champion', pts: 18000 },
    { e: '🦁', n: 'Lion King', pts: 21000 }, { e: '👑', n: 'Grand Master', pts: 24000 },
    { e: '🎯', n: 'Bullseye', missions: 1 }, { e: '🔥', n: 'On Fire', streak: 3 }, { e: '⚡', n: 'Lightning', streak: 5 },
    { e: '🌟', n: 'Superstar', streak: 10 }, { e: '🗓️', n: 'Mission Master', missions: 20 },
    { e: '🔮', n: 'Crystal Ball', spec: 'predict', need: 5, txt: '5 predictions that came true' },
    { e: '🕵️', n: 'Detective', spec: 'proof', need: 10, txt: 'Prove 10 clues on the first tap' },
    { e: '📜', n: 'Scroll', spec: 'pasuk', need: 3, txt: 'Translate 3 whole pesukim with no mistakes' },
    { e: '✏️', n: 'Editor', spec: 'fixit', need: 25, txt: 'Fix 25 sentences on the first try' },
    { e: '🧮', n: 'Abacus', spec: 'mathboss', need: 1, txt: 'Beat a math boss level' }
  ];
  /* The daily mission: tasks by weekday (0 = Sunday). No mission on Shabbos. */
  var TASKS = {
    read: { nm: 'Reading', ico: '📖', txt: 'Read a story and do all its steps', href: 'reading/', done: function (e) { return e.game === 'reading' && e.round && e.finished; } },
    pasuk: { nm: 'Build the Pasuk', ico: '📜', txt: 'Build the Pasuk: play a level', href: 'pasuk/', done: function (e) { return e.game === 'pasuk' && e.round; } },
    write: { nm: 'Writing', ico: '✏️', txt: 'Writing: play a level', href: 'writing/', done: function (e) { return e.game === 'writing' && e.round; } },
    math: { nm: 'Math', ico: '➗', txt: 'Math: play a level of the new units', href: 'math/#next', done: function (e) { return e.game === 'math' && e.round; } }
  };
  var PLAN = [['read', 'pasuk', 'math'], ['read', 'write', 'pasuk'], ['read', 'math', 'write'], ['read', 'pasuk', 'write'],
              ['read', 'math', 'pasuk'], ['read', 'write'], []];
  var SPEC_KIND = { predict: 'predict', proof: 'proof' };   /* reading kinds that count toward special avatars */

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function dayKey(t) { var d = new Date(t); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function readLog() { try { var a = JSON.parse(localStorage.getItem('jacklog') || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function writeLog(a) { try { localStorage.setItem('jacklog', JSON.stringify(a)); } catch (e) {} }
  function get(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function isJack(e) { return e && (!e.who || e.who === 'Jack'); }
  function isAnswer(e) { return !e.round && e.item != null && typeof e.ok === 'boolean' && (!e.skill || e.mode === 'ptest' || e.mode === 'today'); }
  function fresh() { return { v: 1, total: 0, upto: 0, hist: {}, day: '', seen: {}, games: {}, missions: [], spec: {}, got: [] }; }

  /* Count one entry into the bank B. Pure: the same rules run on the iPad and on the Progress page. */
  function count(B, e) {
    if (!e || !e.t || e.t < START || !isJack(e) || e.game === 'points') return 0;
    var k = dayKey(e.t), add = 0;
    if (B.day !== k) { B.day = k; B.seen = {}; B.games = {}; }
    if (e.game === 'mission' && e.round) {
      if (B.missions.indexOf(e.day || k) < 0) { B.missions.push(e.day || k); add = +e.bonus || 0; }
    } else if (e.round) {
      add = +e.bonus || 0;
      if (e.game === 'reading' && e.finished && !B.seen['story|' + e.sid]) { B.seen['story|' + e.sid] = 1; add += 30; }
      if (e.spec) B.spec[e.spec] = (B.spec[e.spec] || 0) + 1;
    } else if (isAnswer(e) && e.ok) {
      var key = e.game + '|' + (e.kind || '') + '|' + e.item;
      if (B.seen[key]) return 0;
      B.seen[key] = 1;
      add = (e.help ? 5 : 10) * (e.goal ? 2 : 1);
      if (!e.goal) { var used = B.games[e.game] || 0; add = Math.max(0, Math.min(add, CAP - used)); B.games[e.game] = used + add; }
      var sp = e.spec || SPEC_KIND[e.kind];
      if (sp) B.spec[sp] = (B.spec[sp] || 0) + 1;
    }
    if (add) { B.total += add; B.hist[k] = (B.hist[k] || 0) + add; }
    return add;
  }
  function compute(entries) {   /* for the Progress page: count a whole list from scratch */
    var B = fresh();
    entries.slice().sort(function (a, b) { return (a.t || 0) - (b.t || 0); }).forEach(function (e) { count(B, e); });
    return B;
  }

  function streakOf(missions, now) {   /* missions in a row, skipping days without a mission (Shabbos) */
    var d = new Date(now || Date.now()); d.setHours(12, 0, 0, 0);
    var n = 0, first = true;
    for (var i = 0; i < 400; i++) {
      var k = dayKey(d.getTime());
      if (PLAN[d.getDay()].length) {
        if (missions.indexOf(k) >= 0) n++;
        else if (!first) break;          /* today not done yet doesn't break the streak */
        first = false;
      }
      d.setDate(d.getDate() - 1);
    }
    return n;
  }
  function bestStreak(missions) {
    var best = 0; missions.forEach(function (k) { var p = k.split('-'); var s = streakOf(missions, new Date(+p[0], +p[1] - 1, +p[2], 12).getTime()); if (s > best) best = s; });
    return best;
  }
  function rankOf(pts) { var r = RANKS[0]; RANKS.forEach(function (x) { if (pts >= x[0]) r = x; }); return r; }
  function nextRank(pts) { for (var i = 0; i < RANKS.length; i++) if (RANKS[i][0] > pts) return RANKS[i]; return null; }
  function need(a, B) {
    if (a.pts) return { txt: 'Reach ' + a.pts.toLocaleString() + ' points', have: B.total, need: a.pts };
    if (a.missions) return { txt: a.missions === 1 ? 'Finish a daily mission' : 'Finish ' + a.missions + ' daily missions', have: B.missions.length, need: a.missions };
    if (a.streak) return { txt: 'Finish the mission ' + a.streak + ' days in a row', have: B.best || 0, need: a.streak };
    if (a.spec) return { txt: a.txt, have: B.spec[a.spec] || 0, need: a.need };
    return null;
  }
  function earned(a, B) { var n = need(a, B); return !n || n.have >= n.need || B.got.indexOf(a.e) >= 0; }

  /* the bank on this iPad */
  function bank() { var B = get('jackpts', null); return B && B.v === 1 ? B : fresh(); }
  function today() { return dayKey(Date.now()); }
  function mission(entries) {
    var d = new Date(), plan = PLAN[d.getDay()], k = today(), log = entries || readLog();
    var mine = log.filter(function (e) { return isJack(e) && e.t >= START && dayKey(e.t) === k; });
    var tasks = plan.map(function (id) { var T = TASKS[id]; return { id: id, ico: T.ico, txt: T.txt, href: T.href, done: mine.some(T.done) }; });
    return { day: k, tasks: tasks, done: tasks.filter(function (t) { return t.done; }).length, shabbos: !plan.length };
  }

  /* Count new entries, log the mission when it's complete, unlock avatars, save the day's points snapshot. */
  function update() {
    var B = bank(), log = readLog(), before = B.total, gotBefore = B.got.slice(), changed = false;
    log.filter(function (e) { return e && e.t > B.upto; }).sort(function (a, b) { return a.t - b.t; })
      .forEach(function (e) { count(B, e); B.upto = Math.max(B.upto, e.t); if (e.game !== 'points') changed = true; });
    var M = mission(log), justDone = false;
    if (!M.shabbos && M.done === M.tasks.length && B.missions.indexOf(M.day) < 0) {
      var t = Date.now();
      log.push({ t: t, game: 'mission', mode: 'daily', round: true, day: M.day, bonus: 100, score: M.done, total: M.tasks.length,
                 label: 'done (' + M.tasks.map(function (x) { return TASKS[x.id].nm; }).join(', ') + ')' });
      count(B, log[log.length - 1]); B.upto = Math.max(B.upto, t); justDone = changed = true;
    }
    B.best = Math.max(B.best || 0, bestStreak(B.missions));
    AVATARS.forEach(function (a) { if (B.got.indexOf(a.e) < 0 && need(a, B) && earned(a, B)) B.got.push(a.e); });
    var newAv = AVATARS.filter(function (a) { return B.got.indexOf(a.e) >= 0 && gotBefore.indexOf(a.e) < 0; });
    if (changed) {
      put('jackpts', B);
      /* one snapshot entry a day, kept up to date: the Progress page reads the newest */
      var k = today(), now = Date.now(), snap = { total: B.total, today: B.hist[k] || 0, missions: B.missions.length, streak: streakOf(B.missions), avatar: worn(), avatars: B.got.length };
      var i = log.length - 1; while (i >= 0 && !(log[i].game === 'points' && log[i].day === k)) i--;
      if (i >= 0) { for (var f in snap) log[i][f] = snap[f]; log[i].t = Math.max(log[i].t, now); }
      else log.push(Object.assign({ t: now, game: 'points', day: k }, snap));
      B.upto = Math.max(B.upto, now); put('jackpts', B);   /* the snapshot itself isn't new play */
      writeLog(log);
      if (justDone) { try { localStorage.setItem('jackunsent', '1'); } catch (e) {} }   /* results-sync sends it */
    }
    return { gained: B.total - before, total: B.total, newAv: newAv, mission: M, missionDone: justDone, bank: B };
  }

  function worn() { var w = get('jackav', null), B = bank(); return w && AVATARS.some(function (a) { return a.e === w && earned(a, B); }) ? w : '🧢'; }
  function wear(e) { put('jackav', e); }

  /* ---------- the toast after a round ---------- */
  function toast(r) {
    if (!r || (!r.gained && !r.newAv.length && !r.missionDone)) return;
    var old = document.getElementById('jpToast'); if (old) old.remove();
    var el = document.createElement('div');
    el.id = 'jpToast'; el.setAttribute('role', 'status');
    el.style.cssText = 'position:fixed;left:50%;top:calc(12px + env(safe-area-inset-top, 0px));transform:translateX(-50%);z-index:100;max-width:min(92vw,520px);' +
      'background:#1d2b45;color:#fff;border-radius:20px;padding:12px 18px;font:600 18px ui-rounded,"SF Pro Rounded","Avenir Next",system-ui,sans-serif;' +
      'box-shadow:0 8px 28px rgba(0,0,0,.3);text-align:center;line-height:1.35;cursor:pointer;transition:opacity .3s';
    var lines = [];
    if (r.gained) lines.push('<span style="font-size:24px">' + worn() + '</span> <b style="color:#f5c35f">+' + r.gained + ' points</b> · ' + r.total.toLocaleString() + ' total');
    if (r.missionDone) lines.push('🎉 <b>Daily mission complete!</b> (the +100 bonus is in)');
    else if (r.mission && !r.mission.shabbos && r.mission.tasks.length) lines.push('🎯 Today’s mission: ' + r.mission.done + ' of ' + r.mission.tasks.length + ' done');
    r.newAv.forEach(function (a) { lines.push('🔓 New avatar: <span style="font-size:22px">' + a.e + '</span> ' + a.n + '!'); });
    el.innerHTML = lines.join('<br>');
    el.onclick = function () { el.remove(); };
    document.body.appendChild(el);
    setTimeout(function () { el.style.opacity = '0'; setTimeout(function () { el.remove(); }, 400); }, r.newAv.length || r.missionDone ? 7000 : 4500);
  }

  window.JackPoints = {
    START: START, CAP: CAP, RANKS: RANKS, AVATARS: AVATARS, TASKS: TASKS, PLAN: PLAN,
    dayKey: dayKey, count: count, compute: compute, bank: bank, update: update, mission: mission, streak: function () { return streakOf(bank().missions); },
    streakOf: streakOf, rankOf: rankOf, nextRank: nextRank, need: need, earned: earned, worn: worn, wear: wear, toast: toast
  };

  /* After every round the games call JackSync.send(): count the new points there and show what he earned. */
  function hook() {
    if (!window.JackSync || JackSync._send) return;
    JackSync._send = JackSync.send;
    JackSync.send = function () { var r = update(); JackSync._send(); toast(r); };
  }
  hook();
  if (!window.JackSync) document.addEventListener('DOMContentLoaded', hook);
  update();
})();
