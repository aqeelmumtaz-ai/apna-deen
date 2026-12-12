// Today's Hijri date on the Islamic-date pages of apnadeen.com (tool/web/hijri_pages.py): the visitor's own day, by
// the chosen country's calendar (from the page's window.HD: month starts as the Apna Deen app works them out).
(function () {
  var C = window.HD, card = document.getElementById('hd');
  if (!C || !card) return;
  var sel = document.getElementById('hd-c');
  function num(x) { return String(x).replace(/[0-9]/g, function (d) { return C.digits[+d]; }); }
  function fill(s, o) { return s.replace(/\{(\w+)\}/g, function (_, k) { return o[k] === undefined ? '' : o[k]; }); }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function show(cc) {
    var rows = C.data[cc]; if (!rows) return;
    var now = new Date(), today = iso(now), cur = null;
    for (var i = 0; i < rows.length; i++) { if (rows[i][0] <= today) cur = rows[i]; else break; }
    if (!cur) return;
    var p = cur[0].split('-'), first = new Date(+p[0], +p[1] - 1, +p[2]);
    var day = Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate()) - first) / 864e5) + 1;
    document.getElementById('hd-h').textContent = fill(C.hfmt, {day: num(day), month: C.months[cur[2] - 1], year: num(cur[1])});
    document.getElementById('hd-g').textContent = fill(C.gfmt, {weekday: C.weekdays[now.getDay()], day: num(now.getDate()),
      month: C.gmonths[now.getMonth()], year: num(now.getFullYear())});
    card.setAttribute('data-cc', cc);
  }
  var cc = card.getAttribute('data-cc');
  if (sel) {
    var saved = null, tz = null;
    try { saved = localStorage.getItem('hd-cc'); } catch (e) {}
    try { tz = C.tz[Intl.DateTimeFormat().resolvedOptions().timeZone]; } catch (e) {}
    cc = (saved && C.data[saved]) ? saved : (tz && C.data[tz] ? tz : cc);
    sel.value = cc;
    sel.addEventListener('change', function () {
      try { localStorage.setItem('hd-cc', sel.value); } catch (e) {}
      show(sel.value);
    });
  }
  show(cc);
})();
