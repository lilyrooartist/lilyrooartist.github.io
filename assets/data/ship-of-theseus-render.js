/* Renders Ship of Theseus release status from assets/data/ship-of-theseus.js.
   Containers (optional on each page):
     [data-sot-tracklist]  full album tracklist (album order) with drop dates / Out now
     [data-sot-rollout]    drop schedule grouped by date, in date order
     [data-sot-home-tracks] short list for the homepage (album order) with status
   Elements with [data-sot-album-date] get the album date text. */
(function () {
  var R = window.LR_RELEASES; if (!R) return;
  function todayNY() {
    var p = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
    return p; // YYYY-MM-DD
  }
  function d(s) { var a = s.split('-'); return new Date(Date.UTC(+a[0], +a[1] - 1, +a[2], 12)); }
  function fmt(s, long) {
    return new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', weekday: long ? 'long' : 'short', month: long ? 'long' : 'short', day: 'numeric' }).format(d(s));
  }
  var today = todayNY();
  function isOut(t) { return t.date <= today; }
  function href(t) { return t.youtube || R.channel; }
  function statusText(t) { return isOut(t) ? 'Out now' : 'Drops ' + fmt(t.date); }

  document.querySelectorAll('[data-sot-album-date]').forEach(function (el) { el.textContent = fmt(R.albumDate, true); });

  // Lead-single buttons (Going Bigger)
  var lead = R.tracks.filter(function (t) { return t.title === R.leadTitle; })[0];
  if (lead) document.querySelectorAll('[data-sot-lead-link]').forEach(function (a) {
    a.href = href(lead);
    a.textContent = lead.youtube ? 'Watch ' + lead.title + ' on YouTube' : 'Watch on YouTube';
  });

  // Album tracklist
  document.querySelectorAll('[data-sot-tracklist]').forEach(function (ol) {
    ol.innerHTML = R.tracks.map(function (t) {
      var out = isOut(t);
      var tag = '<span class="single' + (out ? ' out' : '') + '">' + statusText(t) + '</span>';
      var title = out ? '<a class="tlink" href="' + href(t) + '" target="_blank" rel="noopener">' + t.title + '</a>' : t.title;
      var watch = out ? ' <a class="watch" href="' + href(t) + '" target="_blank" rel="noopener">Watch on YouTube &rarr;</a>' : '';
      return '<li><span class="n">' + String(t.pos).padStart(2, '0') + '</span>' +
        '<img src="/assets/albums/ship-of-theseus/art/' + t.cover + '" alt="' + t.title.replace(/&rsquo;/g, "'") + ' cover art" width="72" height="72">' +
        '<span class="t">' + title + tag + '<small>' + t.blurb + watch + '</small></span>' +
        '<span class="d">' + t.duration + '</span></li>';
    }).join('');
  });

  // Homepage short list
  document.querySelectorAll('[data-sot-home-tracks]').forEach(function (ol) {
    ol.innerHTML = R.tracks.map(function (t) {
      var out = isOut(t);
      var name = out ? '<a href="' + href(t) + '" target="_blank" rel="noopener">' + t.title + '</a>' : t.title;
      return '<li>' + name + ' <span class="mini' + (out ? ' out' : '') + '">' + statusText(t) + '</span></li>';
    }).join('');
  });

  // Rollout grouped by date
  document.querySelectorAll('[data-sot-rollout]').forEach(function (box) {
    var groups = {};
    R.tracks.forEach(function (t) { (groups[t.date] = groups[t.date] || []).push(t); });
    if (!groups[R.albumDate]) groups[R.albumDate] = [];   // album-only day still gets a card
    var dates = Object.keys(groups).sort();
    box.innerHTML = dates.map(function (dt) {
      var ts = groups[dt], out = dt <= today;
      var names = ts.map(function (t) { return out ? '<a href="' + href(t) + '" target="_blank" rel="noopener">' + t.title + '</a>' : t.title; }).join(', ');
      var label = fmt(dt);
      var note = (dt === R.albumDate) ? (names ? ' + full album' : 'Full album') : '';
      return '<div class="' + (out ? 'is-out' : '') + '"><div class="when">' + label + (out ? ' &middot; out now' : '') + '</div><div class="what">' + names + note + '</div></div>';
    }).join('');
  });
})();
