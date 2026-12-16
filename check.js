(function () {
  var out = document.getElementById('out'), good = 0, bad = 0;
  function row(ok, label, detail) {
    var d = document.createElement('div'); d.className = 'row ' + (ok ? 'ok' : 'no');
    d.innerHTML = '<b>' + (ok ? 'OK' : 'PROBLEM') + '</b> ' + label + (detail ? '<small>' + detail + '</small>' : '');
    out.appendChild(d); if (ok) good++; else bad++;
  }
  function esc(s) { return String(s).replace(/[<>&]/g, ''); }
  var ua = navigator.userAgent, now = new Date();
  row(true, 'Your browser', esc(ua));
  row(true, 'Screen', screen.width + ' x ' + screen.height + ', language ' + esc(navigator.language || '?'));
  row(true, 'Phone date and time', esc(now.toString()) + '. If this is wrong, set date and time to Automatic, otherwise secure sites will not open.');
  row(navigator.onLine !== false, 'Internet connection', navigator.onLine === false ? 'Your phone says it is offline.' : '');
  row('noModule' in HTMLScriptElement.prototype, 'Modern JavaScript support', 'noModule' in HTMLScriptElement.prototype ? '' : 'This browser is too old for the site. Open the link in Chrome.');
  var st = true; try { localStorage.setItem('t', '1'); localStorage.removeItem('t'); } catch (e) { st = false; }
  row(st, 'Browser storage', st ? '' : 'Storage is blocked (private mode or in-app browser). The site still opens, but your choices are not remembered.');
  row(navigator.cookieEnabled !== false, 'Cookies', navigator.cookieEnabled === false ? 'Cookies are off, so you cannot stay signed in. Turn them on.' : '');
  setTimeout(function () { row(!!window.__moduleOk, 'Site scripts can run', window.__moduleOk ? '' : 'The site script did not run. Update Chrome and Android System WebView, or try Chrome.'); }, 600);
  var t0 = Date.now();
  fetch('/api/health', { cache: 'no-store' }).then(function (r) { return r.json().then(function (j) { row(r.ok, 'Reaching the Future Focus server', (Date.now() - t0) + ' ms. ' + (r.ok ? 'The server is awake.' : 'The server answered with a problem: ' + esc(JSON.stringify(j)))); }); })
    .catch(function (e) { row(false, 'Reaching the Future Focus server', 'Could not connect: ' + esc(e && e.message) + '. Try mobile data instead of Wi-Fi (or the other way round), and turn off VPN, ad blockers and Private DNS.'); })
    .then(function () { setTimeout(function () { var s = document.getElementById('sum'); s.className = bad ? 'sum no' : 'sum ok'; s.textContent = bad ? bad + ' problem(s) found. Take a screenshot of this page and send it to us.' : 'Everything looks fine on this phone.'; }, 900); });
})();
