// Lace and surface: a piece of the flat pattern, its holes open, then patched one by one. Every hole is ringed
// by bunches, so a patch closes it off without adding an edge; the patched lace is a solid band.
(function () {
  'use strict';
  var cv = document.getElementById('mvLace');
  if (!cv || !window.TIDINGS_DATA) return;
  var D = window.TIDINGS_DATA, C = D.chart, H = C.H, LM = C.Lm, g = cv.getContext('2d');
  var X0 = -7.6, X1 = 7.6, Y0 = -H / 2, Y1 = H / 2;            // the window, around the middle of the strip
  function L() { return I18N[/^zh/.test(document.documentElement.lang) ? 'zh' : 'en']; }

  // the yarn's colours, as in the other mathematics pictures
  var rgb = function (h) { return [1, 3, 5].map(function (i) { return parseInt(h.slice(i, i + 2), 16); }); };
  var BAND_A = ['#6f93cc', '#5e9cbc', '#93abe0', '#7fa6d6'].map(rgb), BAND_B = ['#8fc9dc', '#b2ddef', '#a2d4e6', '#c2e4f0'].map(rgb);
  var CRAN = rgb('#9a3832'), MIDR = rgb('#c05a4f'), ROSE = rgb('#e3a093');
  var mix = function (a, b, t) { return a.map(function (x, i) { return x + (b[i] - x) * t; }); };
  function cyc(st, u) { u = ((u % 1) + 1) % 1; var x = u * st.length, j = Math.floor(x); return mix(st[j], st[(j + 1) % st.length], x - j); }
  function rimCol(u) { var w = 0.5 - 0.5 * Math.cos(2 * Math.PI * u); return mix(mix(CRAN, MIDR, Math.min(1, 2 * w)), ROSE, Math.max(0, 2 * w - 1)); }
  function colour(k) {
    var f = D.flowers[D.bunches[k].f];
    if (f.step === 2) return rimCol((f.ord - 1) / 32);
    return cyc(f.step === 1 ? BAND_A : BAND_B, Math.atan2(f.c[1], f.c[0]) / Math.PI);
  }

  // the copies of the chart that reach the window
  var T = [];
  [-1, 0, 1].forEach(function (gi) { [-1, 0, 1].forEach(function (tj) {
    T.push(function (x, y) { return [x + gi * LM, (gi % 2 ? -y - H : y) + tj * H]; });
  }); });
  var near = function (p, m) { return p[0] > X0 - m && p[0] < X1 + m && p[1] > Y0 - m && p[1] < Y1 + m; };
  var key = function (p) { return Math.round(p[0] * 50) + ',' + Math.round(p[1] * 50); };
  var segs = [], byPair = {};
  C.e.forEach(function (e, k) {
    T.forEach(function (tr) {
      var a = tr(e[0], e[1]), b = tr(e[2], e[3]);
      if (!near(a, 1) && !near(b, 1)) return;
      var c = colour(k); segs.push([a, b, c]); byPair[key(a) + '|' + key(b)] = byPair[key(b) + '|' + key(a)] = c;
    });
  });
  // holes: each takes the average colour of the bunches around it; they are patched in a sweep from left to right
  var holes = [];
  C.f.forEach(function (f) {
    T.forEach(function (tr) {
      var q = f.p.map(function (p) { return tr(p[0], p[1]); });
      var cx = 0, cy = 0; q.forEach(function (p) { cx += p[0] / q.length; cy += p[1] / q.length; });
      if (!near([cx, cy], 0.6)) return;
      var sum = [0, 0, 0], n = 0;
      q.forEach(function (p, j) { var c = byPair[key(p) + '|' + key(q[(j + 1) % q.length])]; if (c) { sum = sum.map(function (x, i) { return x + c[i]; }); n++; } });
      holes.push({ q: q, c: n ? sum.map(function (x) { return Math.round(x / n); }) : [200, 200, 200], at: (cx - X0) / (X1 - X0) + 0.08 * Math.sin(cy * 3.1 + cx * 1.7) });
    });
  });
  var lo = Math.min.apply(null, holes.map(function (h) { return h.at; })), hi = Math.max.apply(null, holes.map(function (h) { return h.at; }));
  holes.forEach(function (h) { h.at = (h.at - lo) / (hi - lo); });

  var W = 0, Hc = 0, sc = 1, dpr = 1;
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2); W = cv.clientWidth; sc = W / (X1 - X0); Hc = Math.round((Y1 - Y0) * sc);
    cv.style.height = Hc + 'px'; cv.width = Math.round(W * dpr); cv.height = Math.round(Hc * dpr); draw();
  }
  var X = function (p) { return (p[0] - X0) * sc; }, Y = function (p) { return (Y1 - p[1]) * sc; };
  var fill = 0, goal = 0;
  function draw() {
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, Hc); g.lineCap = 'round'; g.lineJoin = 'round';
    holes.forEach(function (h) {
      var a = Math.max(0, Math.min(1, (fill * 1.25 - h.at) / 0.25));
      if (a <= 0) return;
      g.fillStyle = 'rgba(' + h.c + ',' + (0.62 * a) + ')';
      g.beginPath(); h.q.forEach(function (p, j) { g[j ? 'lineTo' : 'moveTo'](X(p), Y(p)); }); g.closePath(); g.fill();
    });
    var lw = Math.max(1.4, sc * 0.11);
    segs.forEach(function (s) {
      g.strokeStyle = 'rgb(' + s[2].map(Math.round) + ')'; g.lineWidth = lw;
      g.beginPath(); g.moveTo(X(s[0]), Y(s[0])); g.lineTo(X(s[1]), Y(s[1])); g.stroke();
    });
  }
  var btn = document.getElementById('laceFill');
  function label() { btn.textContent = goal ? L().mLopen : L().mLfill; btn.classList.toggle('on', !!goal); }
  btn.addEventListener('click', function () { goal = goal ? 0 : 1; label(); });
  document.addEventListener('tidings-lang', label);
  var last = 0;
  function frame(now) {
    var dt = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now;
    if (fill !== goal) { fill += Math.sign(goal - fill) * Math.min(Math.abs(goal - fill), dt / 2.6); draw(); }
    requestAnimationFrame(frame);
  }
  window.addEventListener('resize', resize); resize(); label(); requestAnimationFrame(frame);
})();
