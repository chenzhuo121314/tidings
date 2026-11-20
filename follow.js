// Follow along: the real crochet order on the flat pattern, one closing at a time, with a plain instruction
// for each step. Data: TIDINGS_DATA.follow (eyes, the two eyes of every bunch, flower centres, closings).
(function () {
  'use strict';
  var cv = document.getElementById('flwCv');
  if (!cv || !window.TIDINGS_DATA || !window.TIDINGS_DATA.follow) return;
  var D = window.TIDINGS_DATA, F = D.follow, C = D.chart, H = C.H, LM = C.Lm, EXT = 0.1 * LM;
  var steps = F.steps, NS = steps.length, g = cv.getContext('2d');
  function L() { return I18N[/^zh/.test(document.documentElement.lang) ? 'zh' : 'en']; }

  // roles of eyes: flower centres, petal tips (touched by a petal), corners (the rest)
  var hubs = {}, tips = {};
  F.hub.forEach(function (h, o) { hubs[h] = o; });
  D.bunches.forEach(function (b, k) { if (b.c === 'star') F.ends[k].forEach(function (v) { if (hubs[v] === undefined) tips[v] = 1; }); });
  function role(v) { return hubs[v] !== undefined ? 'centre' : tips[v] ? 'tip' : 'corner'; }
  var madeAt = [], stepOfFlower = [], flowerSteps = {};
  steps.forEach(function (s, t) {
    s.k.forEach(function (k) { madeAt[k] = t; });
    var o = D.bunches[s.k[0]].f; stepOfFlower[t] = o; (flowerSteps[o] = flowerSteps[o] || []).push(t);
  });
  var PAL = window.TIDINGS_PALETTE;

  // the copies of the pattern that show in the window x in [-Lm/2 - EXT, Lm/2 + EXT], y in [-H/2, H/2]
  var T = [];
  [-1, 0, 1].forEach(function (gi) { [0, 1].forEach(function (tj) {
    T.push(function (x, y) { return [x + gi * LM, (gi % 2 ? -y - H : y) + tj * H]; });
  }); });
  function inWin(p, m) { return p[0] > -LM / 2 - EXT - m && p[0] < LM / 2 + EXT + m && p[1] > -H / 2 - m && p[1] < H / 2 + m; }
  var segs = [];
  C.e.forEach(function (e, k) { T.forEach(function (f) { var a = f(e[0], e[1]), b = f(e[2], e[3]); if (inWin(a, 0.6) || inWin(b, 0.6)) segs.push([k, a, b]); }); });
  var eyes = [];
  F.eyes.forEach(function (v, i) { T.forEach(function (f) { var p = f(v[0], v[1]); if (inWin(p, 0.01)) eyes.push([i, p]); }); });
  var labels = [];
  F.hub.forEach(function (h, o) { T.forEach(function (f) { var p = f(F.eyes[h][0], F.eyes[h][1]); if (inWin(p, -0.2)) labels.push([o, p]); }); });

  var W = 0, Hc = 0, sc = 1, dpr = 1;
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2); W = cv.clientWidth; sc = W / (LM + 2 * EXT); Hc = Math.round(H * sc + 20);
    cv.style.height = Hc + 'px'; cv.width = Math.round(W * dpr); cv.height = Math.round(Hc * dpr); draw();
  }
  function X(p) { return (p[0] + LM / 2 + EXT) * sc; }
  function Y(p) { return (H / 2 - p[1]) * sc + 10; }

  var t = 0, playing = false, last = 0, acc = 0, speed = 6;
  function draw() {
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, Hc); g.lineCap = 'round';
    var s = steps[t], now = {}, slip = {};
    s.k.forEach(function (k) { now[k] = 1; }); s.s.forEach(function (k) { slip[k] = 1; });
    // as on the flat pattern: a coloured stroke over a slightly wider dark one; bunches not made yet stay thin and grey
    var pad = Math.max(1, sc * PAL.OUTLINE);
    [0, 1].forEach(function (pass) {
      segs.forEach(function (q) {
        var k = q[0], outside = Math.max(Math.abs(q[1][0]), Math.abs(q[2][0])) > LM / 2 + 1e-3;
        var dim = outside ? 0.35 : 1, w = Math.max(1.2, sc * PAL.width(k)), c, a, made = !(madeAt[k] === undefined || madeAt[k] > t);
        if (!made && !now[k]) { if (!pass) return; c = [88, 80, 74]; a = 0.55; w *= 0.45; }
        else { c = PAL.bunch(k); a = 1; }
        if (now[k]) { c = [255, 255, 255]; w *= 1.25; }
        if (slip[k]) { c = [241, 201, 122]; if (pass) g.setLineDash([w * 1.4, w * 1.1]); }
        if (!pass) { c = PAL.DARK; w += pad; a = 0.85; }
        g.strokeStyle = 'rgba(' + c + ',' + a * dim + ')'; g.lineWidth = w;
        g.beginPath(); g.moveTo(X(q[1]), Y(q[1])); g.lineTo(X(q[2]), Y(q[2])); g.stroke(); g.setLineDash([]);
      });
    });
    eyes.forEach(function (q) {
      if (q[0] !== s.v) return;
      g.strokeStyle = '#e5a093'; g.lineWidth = 2; g.beginPath(); g.arc(X(q[1]), Y(q[1]), Math.max(6, sc * 0.3), 0, 7); g.stroke();
    });
    g.font = '11px ' + getComputedStyle(document.body).fontFamily; g.textAlign = 'center';
    var cur = stepOfFlower[t];
    labels.forEach(function (q) {
      var o = q[0], started = flowerSteps[o] && flowerSteps[o][0] <= t;
      var c = PAL.flower(o);                                  // the flower's number, in its own colour
      g.fillStyle = o === cur ? '#ffffff' : 'rgba(' + c + ',' + (started ? 0.95 : 0.45) + ')';
      g.fillText(String(D.flowers[o].ord), X(q[1]), Y(q[1]) - 8);
    });
    text();
  }

  // the instruction for one step
  function text() {
    var s = steps[t], d = L().FLW, o = stepOfFlower[t], f = D.flowers[o], fs = flowerSteps[o];
    var head = d.flower[f.step - 1](f.ord) + ' · ' + d.of(fs.indexOf(t) + 1, fs.length);
    var parts = [];
    if (t === 0) parts.push(d.start);
    if (s.c) parts.push(D.bunches[s.k[0]].c === 'five' ? d.joinRed : d.joinBlue);
    if (s.s.length) parts.push(d.slip);
    var legs = s.k.map(function (k) {
      var e = F.ends[k], from = e[0] === s.v ? e[1] : e[0], kind = D.bunches[k].c;
      return { kind: kind, from: role(from) };
    });
    parts.push(D.bunches[s.k[0]].c === 'five' ? d.bobble(legs, role(s.v), s.j) : d.jasmine(legs, role(s.v), s.j));
    document.getElementById('flwHead').textContent = head;
    document.getElementById('flwText').textContent = parts.join(' ');
    document.getElementById('flwStep').textContent = d.step(t + 1, NS);
    scrub.value = t; if (+sel.value !== o) sel.value = o;
  }

  var scrub = document.getElementById('flwScrub'), playBtn = document.getElementById('flwPlay');
  scrub.max = NS - 1;
  function setPlay(p) { playing = p; playBtn.textContent = p ? L().pause : L().play; }
  scrub.addEventListener('input', function () { t = +scrub.value; setPlay(false); draw(); });
  document.getElementById('flwPrev').addEventListener('click', function () { setPlay(false); t = Math.max(0, t - 1); draw(); });
  document.getElementById('flwNext').addEventListener('click', function () { setPlay(false); t = Math.min(NS - 1, t + 1); draw(); });
  playBtn.addEventListener('click', function () { if (!playing && t >= NS - 1) t = 0; setPlay(!playing); });
  document.getElementById('flwSpeed').addEventListener('change', function (e) { speed = +e.target.value; });
  var sel = document.getElementById('flwFlower');
  function fillSel() {
    var d = L().FLW; sel.innerHTML = '';
    D.flowers.map(function (f, o) { return o; }).sort(function (a, b) { return flowerSteps[a][0] - flowerSteps[b][0]; }).forEach(function (o) {
      var op = document.createElement('option'); op.value = o; op.textContent = d.flower[D.flowers[o].step - 1](D.flowers[o].ord); sel.appendChild(op);
    });
  }
  sel.addEventListener('change', function () { setPlay(false); t = flowerSteps[+sel.value][0]; draw(); });
  document.addEventListener('tidings-lang', function () { fillSel(); setPlay(playing); draw(); });
  function frame(now) {
    var dt = last ? (now - last) / 1000 : 0; last = now;
    if (playing) {
      acc += dt * speed;
      if (acc >= 1) { acc -= Math.floor(acc); if (t < NS - 1) t++; else setPlay(false); draw(); }
    }
    requestAnimationFrame(frame);
  }
  window.addEventListener('resize', resize);
  var hm = /step=(\d+)/.exec(location.hash);             // #step=130 opens that step
  if (hm) t = Math.max(0, Math.min(NS - 1, +hm[1] - 1));
  fillSel(); setPlay(false); resize(); requestAnimationFrame(frame);
})();
