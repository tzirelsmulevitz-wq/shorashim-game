/* Sends Jack's results log (localStorage 'jacklog') to the private jack-progress repo, so the
   Progress page and the evening brief can read it. Shared by the games, the menu and the Progress page.

   - The games call JackSync.send() after every round (through their sendLog()).
   - A send that fails is retried: after 15 s, 30 s, 1 min, 2 min, then every 5 minutes while a page
     is open, and again whenever a page of this site opens, comes back on screen, or the iPad goes online.
   - While results are waiting, a small notice shows in the corner, so a failed send is never silent.
     It says when the token is missing or not accepted (those need a parent on the Progress page).
   - Only a device that finished a round tries to send ('jackunsent' is set until its results get through),
     so opening the Progress page on a parent's phone never overwrites the iPad's results with the phone's.
   - 'jacksentupto' holds the time of the newest entry that reached the repo. */
(function () {
  'use strict';
  var API = 'https://api.github.com/repos/tzirelsmulevitz-wq/jack-progress/contents/results.json';
  var DELAYS = [15, 30, 60, 120, 300];                       /* seconds between retries; then every 5 minutes */
  var PROGRESS = new URL('progress/', document.currentScript ? document.currentScript.src : location.href).href;
  var busy = false, again = false, timer = null, tries = 0, dismissed = '', state = '';

  function get(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function readLog() { try { var a = JSON.parse(localStorage.getItem('jacklog') || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function newest(a) { var m = 0; for (var i = 0; i < a.length; i++) if (a[i] && +a[i].t > m) m = +a[i].t; return m; }
  function pending() { return get('jackunsent') === '1'; }
  function markSent(upto) {   /* everything up to 'upto' is in the repo; still unsent only if more was logged since */
    put('jacksentupto', String(upto));
    if (newest(readLog()) <= upto) { try { localStorage.removeItem('jackunsent'); } catch (e) {} }
  }
  function b64(text) { var bytes = new TextEncoder().encode(text), bin = ''; for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]); return btoa(bin); }

  /* One try: read the file's sha, then write the whole log. 'ok' | 'token' | 'error' (network errors throw). */
  async function attempt(token) {
    var h = { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' };
    for (var round = 0; round < 2; round++) {                 /* a second round only if the file changed meanwhile */
      var sha = null;
      var g = await fetch(API, { headers: h, cache: 'no-store' });
      if (g.status === 401 || (g.status === 403 && g.headers.get('x-ratelimit-remaining') !== '0')) return 'token';
      if (g.status === 200) sha = (await g.json()).sha; else if (g.status !== 404) return 'error';
      var entries = readLog(), upto = newest(entries), now = new Date().toISOString();
      var body = { message: 'Results ' + now, content: b64(JSON.stringify({ updated: now, entries: entries }, null, 1)) };
      if (sha) body.sha = sha;
      var p = await fetch(API, { method: 'PUT', headers: Object.assign({}, h, { 'Content-Type': 'application/json' }), body: JSON.stringify(body) });
      if (p.ok) { put('jacklastsent', now); markSent(upto); return 'ok'; }
      if (p.status === 401 || p.status === 404 || (p.status === 403 && p.headers.get('x-ratelimit-remaining') !== '0')) return 'token';
      if (p.status !== 409 && p.status !== 422) return 'error';
    }
    return 'error';
  }

  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(run, DELAYS[Math.min(tries, DELAYS.length - 1)] * 1000);
    tries++;
  }

  async function run() {
    clearTimeout(timer); timer = null;
    if (busy) { again = true; return; }
    if (!pending()) { tries = 0; hide(); return; }
    if (!readLog().length) { try { localStorage.removeItem('jackunsent'); } catch (e) {} hide(); return; }   /* log was cleared: never send an empty one */
    var token = get('jackgh');
    if (!token) { show('notoken'); return; }
    busy = true;
    var result;
    try { result = await attempt(token); } catch (e) { result = 'error'; }  /* offline, or the connection dropped */
    busy = false;
    if (result === 'ok') {
      tries = 0;
      if (state) flashSent(); else hide();
      if (again) { again = false; if (pending()) run(); }
      return;
    }
    again = false;
    if (result === 'token') { show('token'); return; }         /* retrying won't help until a parent fixes the token */
    show('retry'); schedule();
  }

  /* ---------- the notice ---------- */
  var TEXT = {
    retry: 'Results not sent yet · trying again',
    token: 'Results can’t be sent: the access token wasn’t accepted.',
    notoken: 'Results from this device aren’t being sent (no access token).'
  };
  function box() {
    var b = document.getElementById('jackSync');
    if (b) return b;
    b = document.createElement('div');
    b.id = 'jackSync'; b.setAttribute('role', 'status');
    b.style.cssText = 'position:fixed;left:12px;z-index:98;max-width:calc(100% - 24px);display:flex;align-items:center;gap:10px;flex-wrap:wrap;'
      + 'padding:9px 12px;border-radius:12px;background:#fff6dc;color:#5a4300;border:1px solid #e9c46a;box-shadow:0 4px 14px rgba(0,0,0,.18);'
      + 'font:600 14px/1.3 -apple-system,system-ui,"Segoe UI",sans-serif';
    document.body.appendChild(b);
    return b;
  }
  function place(b) {   /* stay above the "New update!" button when it is showing */
    b.style.bottom = document.getElementById('autoUpd') ? 'calc(78px + env(safe-area-inset-bottom, 0px))' : 'calc(12px + env(safe-area-inset-bottom, 0px))';
  }
  function btn(label, fn) {
    var x = document.createElement('button'); x.type = 'button'; x.textContent = label;
    x.style.cssText = 'border:0;border-radius:8px;padding:6px 10px;background:#5a4300;color:#fff6dc;font:inherit;cursor:pointer';
    x.onclick = fn; return x;
  }
  function show(kind) {
    state = kind;
    if (!document.body || dismissed === kind) return;
    var b = box(); place(b); b.textContent = '';
    var s = document.createElement('span'); s.textContent = '⚠️ ' + TEXT[kind]; b.appendChild(s);
    if (kind === 'retry') b.appendChild(btn('Try now', function () { tries = 0; run(); }));
    else if (!/\/progress\/?/.test(location.pathname)) {
      var a = document.createElement('a'); a.href = PROGRESS; a.textContent = 'Fix on the Progress page';
      a.style.cssText = 'color:#5a4300;text-decoration:underline'; b.appendChild(a);
    }
    var x = btn('✕', function () { dismissed = kind; b.remove(); });
    x.setAttribute('aria-label', 'Hide'); x.style.background = 'transparent'; x.style.color = '#5a4300'; x.style.padding = '2px 4px';
    b.appendChild(x);
  }
  function flashSent() {
    state = '';
    var b = box(); place(b); b.textContent = '✓ Results sent';
    b.style.background = '#e7f6ea'; b.style.color = '#1d5b2c'; b.style.borderColor = '#9fd3ab';
    setTimeout(function () { if (!state) hide(); }, 3000);
  }
  function hide() {
    state = '';
    var b = document.getElementById('jackSync'); if (b) b.remove();
  }

  window.JackSync = {
    /* after a round: run once the round's own entry is logged (the games log it right after calling this) */
    send: function () { put('jackunsent', '1'); tries = 0; dismissed = ''; setTimeout(run, 0); },
    /* the Progress page calls this after its own Send results went through, with the newest entry it sent */
    sent: function (upto) { markSent(upto); if (pending()) { if (state) run(); } else hide(); },
    newest: function () { return newest(readLog()); },
    pending: pending
  };

  function start() {
    if (pending()) setTimeout(run, 1500);                      /* results left over from an earlier visit */
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.addEventListener('online', function () { tries = 0; if (pending()) run(); });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' && pending() && !busy) { tries = 0; run(); }
  });
})();
