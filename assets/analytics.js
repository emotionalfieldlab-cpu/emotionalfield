/* emotionalfield.org: private, cookieless analytics (GoatCounter). Loaded only in the production build and only
   when config/site.json sets analytics.provider and analytics.endpoint. No cookies, no personal data, no
   fingerprinting, no search text. Respects Do Not Track. Internal visits: open https://emotionalfield.org/#toggle-goatcounter
   once in each of the author's browsers; GoatCounter then skips that browser.
   Event path format: "<event> <page path>" or "<event> <page path> → <target>", so every event shows the page it came from.
   Events: read_25/50/75/100 (reading depth of the main content), publication_click (doi.org, zenodo.org, ssrn.com),
   contact_click (Telegram, LinkedIn, ORCID, email), glossary_search (with-results / no-results only),
   copy_link, copy_citation. */
(function () {
  'use strict';
  var cfg = window.EF_ANALYTICS; if (!cfg || !cfg.provider || !cfg.endpoint) return;
  if (navigator.doNotTrack === '1' || window.doNotTrack === '1') return;
  var queue = [];
  var page = location.pathname;
  var send = function (name, data) {
    var path = name + ' ' + page + (data && data.target ? ' → ' + data.target : '');
    if (cfg.provider === 'goatcounter' && window.goatcounter && window.goatcounter.count) {
      window.goatcounter.count({ path: path, title: name, event: true });
    } else if (cfg.provider === 'plausible' && window.plausible) {
      window.plausible(name, { props: Object.assign({ page: page }, data || {}) });
    } else { queue.push([name, data]); }
  };
  window.efTrack = send;
  var s = document.createElement('script'); s.async = true;
  if (cfg.provider === 'goatcounter') { s.src = cfg.script || 'https://gc.zgo.at/count.js'; s.setAttribute('data-goatcounter', cfg.endpoint); }
  else if (cfg.provider === 'plausible') { s.src = cfg.script || 'https://plausible.io/js/script.js'; s.setAttribute('data-domain', cfg.endpoint); }
  else return;
  s.onload = function () { var q = queue; queue = []; q.forEach(function (e) { send(e[0], e[1]); }); };
  document.head.appendChild(s);

  // reading depth on the main content
  var main = document.getElementById('main'); var marks = (cfg.events && cfg.events.read_depth) || [25, 50, 75, 100]; var done = {};
  var onScroll = function () {
    var r = main.getBoundingClientRect(); var seen = Math.min(1, (window.innerHeight - r.top) / Math.max(r.height, 1));
    marks.forEach(function (m) { if (!done[m] && seen * 100 >= m) { done[m] = 1; send('read_' + m, {}); } });
  };
  if (main) { window.addEventListener('scroll', onScroll, { passive: true }); }

  // outbound clicks: publications and contact links (no personal data; only the link target)
  var pubHosts = (cfg.events && cfg.events.outbound_publication_hosts) || ['doi.org', 'zenodo.org', 'ssrn.com', 'papers.ssrn.com'];
  var contactHosts = (cfg.events && cfg.events.contact_hosts) || ['t.me', 'linkedin.com', 'orcid.org'];
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    if (a.protocol === 'mailto:') { send('contact_click', { target: 'email' }); return; }
    if (a.protocol.indexOf('http') !== 0) return;
    var h = a.hostname.replace(/^www\./, '');
    if (pubHosts.indexOf(h) >= 0) send('publication_click', { target: h + a.pathname });
    else if (contactHosts.indexOf(h) >= 0) send('contact_click', { target: h });
  });
})();
