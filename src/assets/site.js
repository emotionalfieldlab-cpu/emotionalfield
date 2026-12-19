/* emotionalfield.org: small progressive enhancements. The site works without this file. */
(function () {
  'use strict';
  var track = function (name, data) { if (window.efTrack) window.efTrack(name, data || {}); };

  // Glossary search: filters concept rows by Latin name, English name, section, group, definition, status.
  var box = document.querySelector('[data-ef-search]');
  if (box) {
    box.hidden = false;
    var input = box.querySelector('input');
    var count = box.querySelector('.search-count');
    var none = box.querySelector('.search-none');
    var rows = Array.prototype.slice.call(document.querySelectorAll('.cgroup .row'));
    var groups = Array.prototype.slice.call(document.querySelectorAll('.cgroup'));
    var norm = function (s) { return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };
    rows.forEach(function (r) { r._q = norm(r.getAttribute('data-q')); });
    var total = +input.getAttribute('data-total');
    var timer;
    var run = function () {
      var terms = norm(input.value).split(/\s+/).filter(Boolean);
      var shown = 0;
      rows.forEach(function (r) {
        var ok = terms.every(function (t) { return r._q.indexOf(t) >= 0; });
        r.hidden = !ok; if (ok) shown++;
      });
      groups.forEach(function (g) { g.hidden = !g.querySelector('.row:not([hidden])'); });
      count.textContent = terms.length ? input.getAttribute('data-count').replace('{n}', shown).replace('{t}', total) : '';
      none.hidden = shown > 0;
      if (terms.length) { clearTimeout(timer); timer = setTimeout(function () { track('glossary_search', { target: shown ? 'with-results' : 'no-results' }); }, 1200); }
      if (history.replaceState) history.replaceState(null, '', terms.length ? '?q=' + encodeURIComponent(input.value) : location.pathname);
    };
    input.addEventListener('input', run);
    var q = new URLSearchParams(location.search).get('q');
    if (q) { input.value = q; run(); }
    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && document.activeElement !== input) { e.preventDefault(); input.focus(); }
    });
  }

  // Copy permanent link and scientific citation on concept pages.
  var cite = document.querySelector('[data-ef-cite]');
  if (cite) {
    var status = cite.querySelector('.copied');
    var copy = function (text) {
      if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
      return new Promise(function (ok, fail) {
        var t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', '');
        t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select();
        try { document.execCommand('copy') ? ok() : fail(); } catch (e) { fail(e); } finally { document.body.removeChild(t); }
      });
    };
    cite.querySelectorAll('[data-copy]').forEach(function (b) {
      b.addEventListener('click', function () {
        var kind = b.getAttribute('data-copy');
        var src = cite.querySelector('[data-copy-source="' + kind + '"]');
        var text = kind === 'link' ? src.getAttribute('href') : src.textContent.trim();
        copy(text).then(function () {
          status.textContent = status.getAttribute('data-ok') || 'Copied';
          track(b.getAttribute('data-event'), {});
          setTimeout(function () { status.textContent = ''; }, 2500);
        }, function () { status.textContent = ''; });
      });
    });
  }

  // EF v4.0 angle of form (home): one total magnitude E, its side of motion M = E sin φ and side of conservation C = E cos φ.
  var ff = document.querySelector('[data-formfig]');
  if (ff) {
    var q = function (sel) { return ff.querySelector(sel); };
    var range = q('input'), out = q('[data-phi]'), st = q('[data-state]');
    var O = [40, 280], R = 240;
    var set = function (el, a) { for (var k in a) el.setAttribute(k, a[k]); };
    var fmt = function (x) { return isFinite(x) ? x.toFixed(3) : '∞'; };
    var draw = function () {
      var deg = +range.value, f = deg * Math.PI / 180, s = Math.sin(f), c = Math.cos(f);
      var x = O[0] + R * s, y = O[1] - R * c;
      set(q('[data-e]'), { x2: x, y2: y }); set(q('[data-dot]'), { cx: x, cy: y });
      set(q('[data-m]'), { x2: x }); set(q('[data-c]'), { y2: y });
      set(q('[data-pm]'), { x1: x, x2: x, y2: y }); set(q('[data-pc]'), { y1: y, y2: y, x2: x });
      set(q('[data-le]'), { x: O[0] + R * 0.5 * s - 16 * c, y: O[1] - R * 0.5 * c - 10 * s + 4 });
      out.textContent = deg + '°';
      q('[data-r="m"]').textContent = fmt(s); q('[data-r="c"]').textContent = fmt(c);
      q('[data-r="rho"]').textContent = deg === 90 ? '0.000' : fmt(c / s); q('[data-r="v"]').textContent = fmt(s);
      st.textContent = deg === 0 ? ff.getAttribute('data-s0') : deg === 90 ? ff.getAttribute('data-s90') : deg === 45 ? ff.getAttribute('data-s45') : (deg < 45 ? ff.getAttribute('data-sc') : ff.getAttribute('data-sm'));
    };
    range.addEventListener('input', draw); draw();
  }
})();
