(function () {
  'use strict';

  // Downloads are served from this same site.
  var DL = 'downloads/';

  // ---------------------------------------------------------------- icons
  var I = {
    today: '<path d="M7 3v3M17 3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z"/><path d="M8 13h3v3H8z"/>',
    qr: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4z"/><path d="M14 14h2v2h-2zM18 14h2M14 18h2v2M18 18h2v2h-2"/>',
    ai: '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z"/>',
    book: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5zM20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z"/>',
    lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v2"/>',
    grade: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    en: '<path d="M4 5h7M7.5 3v2c0 4-2 7-4.5 8M5.5 9c1 2 3 3.5 5.5 4"/><path d="M13 21l4-10 4 10M14.5 17.5h5"/>',
    cal: '<path d="M7 3v3M17 3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z"/><path d="M12 13v3l2 1"/>',
    note: '<path d="M5 4h14v12l-4 4H5z"/><path d="M15 20v-4h4M8 9h8M8 13h5"/>',
    tools: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.2"/><circle cx="15" cy="15" r="1.2"/><circle cx="15" cy="9" r="1.2"/><circle cx="9" cy="15" r="1.2"/>'
  };
  var OS = {
    android: '<path d="M7.2 9.5h9.6v7.3a1.2 1.2 0 0 1-1.2 1.2h-.8v2.4a1.1 1.1 0 0 1-2.2 0V18h-1.2v2.4a1.1 1.1 0 0 1-2.2 0V18h-.8a1.2 1.2 0 0 1-1.2-1.2zM5.3 9.6a1.1 1.1 0 0 1 2.2 0v4.8a1.1 1.1 0 0 1-2.2 0zm11.2 0a1.1 1.1 0 0 1 2.2 0v4.8a1.1 1.1 0 0 1-2.2 0zM7.3 8.7a4.8 4.8 0 0 1 2.4-3.6l-.8-1.4a.3.3 0 0 1 .5-.3l.8 1.4a5.2 5.2 0 0 1 3.6 0l.8-1.4a.3.3 0 0 1 .5.3l-.8 1.4a4.8 4.8 0 0 1 2.4 3.6zm2.6-1.9a.55.55 0 1 0 0-1.1.55.55 0 0 0 0 1.1zm4.2 0a.55.55 0 1 0 0-1.1.55.55 0 0 0 0 1.1z"/>',
    windows: '<path d="M3 5.6l7.4-1v7H3zm0 12.8l7.4 1v-7H3zm8.3 1.1L21 21v-8.5h-9.7zm0-15L21 3v8.5h-9.7z"/>',
    apple: '<path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.5-1-2.5-3.9zM14 5.5c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1 .1 2.1-.6 2.8-1.4z"/>',
    iphone: '<path d="M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm0 2v15h8V4zm3 16.2a1 1 0 1 0 2 0 1 1 0 0 0-2 0z"/>'
  };
  function stroke(p) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; }
  function fill(p) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>'; }
  document.querySelectorAll('.card__ico[data-i]').forEach(function (el) { el.innerHTML = stroke(I[el.dataset.i] || ''); });
  document.querySelectorAll('.dl__os[data-i]').forEach(function (el) { el.innerHTML = fill(OS[el.dataset.i] || ''); });

  // -------------------------------------------------------- download links
  document.querySelectorAll('[data-file]').forEach(function (a) {
    a.href = DL + a.dataset.file;
  });

  // ----------------------------------------------------- detect the device
  var ua = navigator.userAgent || '';
  var touchMac = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1; // iPadOS
  var os = /Android/i.test(ua) ? 'android'
    : (/iPhone|iPad|iPod/.test(ua) || touchMac) ? 'ios'
    : /Windows/.test(ua) ? 'windows'
    : /Macintosh|Mac OS X/.test(ua) ? 'mac' : '';
  var NAMES = { android: 'حمّل لأندرويد', windows: 'حمّل لويندوز', mac: 'حمّل للماك', ios: 'افتح نسخة الآيفون' };
  var ICONS = { android: 'android', windows: 'windows', mac: 'apple', ios: 'iphone' };
  if (os) {
    var card = document.querySelector('.dl__card[data-os="' + os + '"]');
    if (card) card.classList.add('is-mine');
    var smart = document.getElementById('smartDownload');
    document.getElementById('smartLabel').textContent = NAMES[os];
    var ico = document.getElementById('smartIcon');
    ico.innerHTML = fill(OS[ICONS[os]]);
    ico.classList.add('on');
    var target = card && card.querySelector('a.btn');
    if (target && target.getAttribute('href') !== '#download') smart.href = target.getAttribute('href');
  }

  // --------------------------------------------------- release information
  function mb(n) { return n ? '(' + (n / 1048576).toFixed(0) + ' م.ب)' : ''; }
  fetch('version.json', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (v) {
    if (!v || !v.version) return;
    var d = v.date ? ' · ' + new Date(v.date).toLocaleDateString('ar-IQ', { year: 'numeric', month: 'long', day: 'numeric' }) : '';
    document.getElementById('relVer').textContent = v.version + d;
    document.getElementById('footVer').textContent = 'النسخة ' + v.version;
    Object.keys(v.sizes || {}).forEach(function (k) {
      var s = document.querySelector('[data-size="' + k + '"]');
      if (s) s.textContent = mb(v.sizes[k]);
    });
    var h = document.getElementById('hashes');
    if (h && v.sha256) {
      h.textContent = '';
      Object.keys(v.sha256).forEach(function (n) {
        var li = document.createElement('li');
        li.textContent = n + '  ' + v.sha256[n];
        h.appendChild(li);
      });
    }
  }).catch(function () {});

  // ------------------------------------------------- a word every few secs
  var WORDS = [['encourage', 'يشجّع'], ['summarize', 'يلخّص'], ['assignment', 'واجب'], ['attendance', 'الحضور'], ['explain', 'يشرح'], ['curriculum', 'المنهج'], ['improve', 'يحسّن'], ['knowledge', 'معرفة']];
  var en = document.getElementById('wordEn'), ar = document.getElementById('wordAr'), i = 0;
  if (en && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setInterval(function () {
      i = (i + 1) % WORDS.length;
      en.style.opacity = ar.style.opacity = 0;
      setTimeout(function () { en.textContent = WORDS[i][0]; ar.textContent = WORDS[i][1]; en.style.opacity = ar.style.opacity = 1; }, 400);
    }, 3500);
  }
})();
