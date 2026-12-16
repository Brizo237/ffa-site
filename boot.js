/* Runs before the app. If the app cannot start, show what went wrong and a reload button instead of a blank page. */
(function () {
  var shown = false;
  function $(id) { return document.getElementById(id); }
  function reload() { location.replace(location.pathname + '?r=' + Date.now()); }
  function show(msg, auto) {
    var boot = $('boot'); if (!boot) return;
    var d = $('boot-detail'); if (d && !shown) d.textContent = msg + ' | ' + navigator.userAgent.slice(0, 110);
    var b = $('boot-retry'); if (b) { b.style.display = 'inline-block'; b.onclick = reload; }
    // One automatic fresh reload when a script file could not be loaded (for example an old cached page).
    if (auto && !shown && location.search.indexOf('r=') < 0) setTimeout(reload, 700);
    shown = true;
  }
  window.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.tagName === 'SCRIPT') show('could not load ' + String(t.src || 'a script').split('/').pop(), true);
    else if (e.message && $('boot')) show(String(e.message).slice(0, 140), false);
  }, true);
  setTimeout(function () { if ($('boot')) show('still loading, the network may be slow', false); }, 12000);
})();
