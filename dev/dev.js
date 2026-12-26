(function () {
  'use strict';
  // PBKDF2-SHA256 (150 000 rounds) of the developer code; same check as the app.
  var SALT = '072ebd9a6ab334de720a055b8dfb2ed6';
  var HASH = 'ce8a21ad3fc2e62bbe65cbee8c0a933c35a294d7d922bd16b5d2010b1dc205e9';
  function hex2buf(h) { var a = new Uint8Array(h.length / 2); for (var i = 0; i < a.length; i++) a[i] = parseInt(h.substr(i * 2, 2), 16); return a; }
  function buf2hex(b) { return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }
  function norm(s) { return s.toUpperCase().replace(/[^A-Z0-9]/g, ''); }

  async function check(code) {
    var key = await crypto.subtle.importKey('raw', new TextEncoder().encode(norm(code)), 'PBKDF2', false, ['deriveBits']);
    var bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: hex2buf(SALT), iterations: 150000 }, key, 256);
    return buf2hex(bits) === HASH;
  }

  var gate = document.getElementById('gate');
  var area = document.getElementById('area');
  function open() { gate.hidden = true; area.hidden = false; load(); }
  if (sessionStorage.getItem('itecher-dev') === HASH) open();

  document.getElementById('gateForm').addEventListener('submit', async function (e) {
    e.preventDefault();
    var btn = document.getElementById('gateBtn');
    btn.disabled = true; btn.textContent = '…';
    var ok = false;
    try { ok = await check(document.getElementById('code').value); } catch (err) { ok = false; }
    btn.disabled = false; btn.textContent = 'دخول';
    document.getElementById('gateErr').hidden = ok;
    if (ok) { sessionStorage.setItem('itecher-dev', HASH); open(); }
  });

  var catalog = { v: 2, books: {}, stages: {} };
  var curriculum = [];

  async function load() {
    fetch('../version.json', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (v) {
      document.getElementById('ver').textContent = v ? ('الإصدار المنشور: ' + v.version + ' · بتاريخ ' + v.date) : 'لم يُعثر على معلومات الإصدار.';
    }).catch(function () {});
    try {
      var r = await fetch('../catalog.json', { cache: 'no-store' });
      if (r.ok) { var c = await r.json(); catalog.books = c.books || {}; catalog.stages = c.stages || {}; catalog.note = c.note; catalog.geminiModels = c.geminiModels; catalog.calendar = c.calendar; }
    } catch (e) {}
    curriculum = await (await fetch('curriculum.json', { cache: 'no-store' })).json();
    render();
  }

  function row(label, value, onInput, cls) {
    var d = document.createElement('div'); d.className = 'book' + (cls ? ' ' + cls : '');
    var l = document.createElement('label'); l.textContent = label;
    var i = document.createElement('input'); i.type = 'url'; i.placeholder = 'https://manahj.edu.iq/…'; i.value = value || '';
    if (value) i.classList.add('ok');
    i.addEventListener('input', function () { var v = i.value.trim(); i.classList.toggle('ok', v.indexOf('https://') === 0); onInput(v); count(); });
    d.appendChild(l); d.appendChild(i); return d;
  }

  function render() {
    var root = document.getElementById('cat'); root.innerHTML = '';
    var q = document.getElementById('filter').value.trim();
    curriculum.forEach(function (level) {
      var h = document.createElement('div'); h.className = 'level'; h.textContent = level.level; var any = false;
      var box = document.createDocumentFragment();
      level.stages.forEach(function (st) {
        var subjects = st.subjects.filter(function (s) { return !q || s.indexOf(q) >= 0 || st.name.indexOf(q) >= 0; });
        if (!subjects.length) return; any = true;
        var det = document.createElement('details'); det.className = 'stage'; if (q) det.open = true;
        var done = subjects.filter(function (s) { return catalog.books[st.name + '|' + s]; }).length;
        var sum = document.createElement('summary'); sum.textContent = st.name;
        var small = document.createElement('small'); small.textContent = done + ' / ' + subjects.length; sum.appendChild(small);
        det.appendChild(sum);
        det.appendChild(row('صفحة كل كتب ' + st.name, catalog.stages[st.name], function (v) { if (v) catalog.stages[st.name] = v; else delete catalog.stages[st.name]; }, 'book--stage'));
        subjects.forEach(function (s) {
          var k = st.name + '|' + s;
          det.appendChild(row('كتاب ' + s, catalog.books[k], function (v) { if (v) catalog.books[k] = v; else delete catalog.books[k]; }));
        });
        box.appendChild(det);
      });
      if (any) { root.appendChild(h); root.appendChild(box); }
    });
    count();
  }

  function count() {
    var total = curriculum.reduce(function (n, l) { return n + l.stages.reduce(function (m, s) { return m + s.subjects.length; }, 0); }, 0);
    document.getElementById('count').textContent = Object.keys(catalog.books).length + ' من ' + total + ' كتاب لها رابط';
  }

  function json() {
    var out = { v: 2, note: catalog.note || '', updated: new Date().toISOString().slice(0, 10), books: {}, stages: {} };
    Object.keys(catalog.books).sort().forEach(function (k) { if (catalog.books[k].indexOf('https://') === 0) out.books[k] = catalog.books[k]; });
    Object.keys(catalog.stages).sort().forEach(function (k) { if (catalog.stages[k].indexOf('https://') === 0) out.stages[k] = catalog.stages[k]; });
    if (catalog.geminiModels) out.geminiModels = catalog.geminiModels;
    if (catalog.calendar) out.calendar = catalog.calendar;
    return JSON.stringify(out, null, 1);
  }

  document.getElementById('filter').addEventListener('input', render);
  document.getElementById('save').addEventListener('click', function () {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([json()], { type: 'application/json' }));
    a.download = 'catalog.json'; document.body.appendChild(a); a.click(); a.remove();
  });
  document.getElementById('copy').addEventListener('click', function () {
    navigator.clipboard.writeText(json()).then(function () { document.getElementById('copy').textContent = 'تم النسخ ✓'; });
  });
})();
