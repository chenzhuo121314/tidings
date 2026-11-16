// The turntable render, with the stitch skeleton drawn over its top-right corner from the same camera.
// The video loops every revolution; the skeleton tells one thing per revolution, three in turn:
//   0: the pink five-petal flowers light up one after another: a single edge that goes round twice,
//   1: the Moebius band of the eight deep flowers,
//   2: the Moebius band of the sixteen pale flowers (the pink edge stays half lit: it belongs to both).
// Clicking the video or the small button pauses it, and the skeleton with it.
(function () {
  'use strict';
  var video = document.getElementById('turn'), cv = document.getElementById('turnSkel');
  var capEl = document.getElementById('turnCap'), btn = document.getElementById('turnPause');
  if (!video || !cv || !window.TURN_CAM || !window.TIDINGS_DATA) return;
  var CAM = window.TURN_CAM, D = window.TIDINGS_DATA, NF = CAM.eye.length;
  var g = cv.getContext('2d');
  function L() { return I18N[/^zh/.test(document.documentElement.lang) ? 'zh' : 'en']; }

  // every bunch as a polyline, with the kind of flower it belongs to
  var BUN = D.bunches.map(function (b) {
    var f = D.flowers[b.f];
    return { p: b.p, kind: b.c === 'five' ? 'rim' : f.step === 1 ? 'deep' : 'pale', n: f.n };
  });
  var COL = { rim: [229, 145, 127], deep: [111, 160, 226], pale: [196, 228, 240], base: [239, 232, 222] };

  var W = 0, H = 0, dpr = 1, ZOOM = 1.55;           // the inset frames the cowl, not the whole picture
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  }
  window.addEventListener('resize', function () { resize(); draw(true); }); resize();

  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function norm(a) { var l = Math.sqrt(dot(a, a)) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }

  var round = 0, lastFrame = -1, lastT = -1;
  function frameState() {
    var t = video.currentTime || 0, fr = Math.floor(t * CAM.fps) % NF;
    if (lastT >= 0 && t + 0.5 < lastT) round = (round + 1) % 3;      // the video wrapped round
    lastT = t;
    return { fr: fr, q: (t * CAM.fps % NF) / NF };
  }
  function rgba(c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a.toFixed(3) + ')'; }

  function draw(force) {
    var st = frameState();
    if (!force && st.fr === lastFrame) return;
    lastFrame = st.fr;
    var E = CAM.eye[st.fr], T = CAM.tgt, f = norm(sub(T, E)), r = norm(cross(f, [0, 0, 1])), u = cross(r, f);
    var th = Math.tan(CAM.fov * Math.PI / 360), asp = W / H;
    function proj(P) {
      var d = sub(P, E), z = dot(d, f);
      return [(ZOOM * dot(d, r) / (z * th * asp) + 1) / 2 * W, (1 - ZOOM * dot(d, u) / (z * th)) / 2 * H, z];
    }
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); g.lineCap = 'round'; g.lineJoin = 'round';
    var fade = Math.min(1, st.q * 8);                                // ease into each revolution's highlight
    var lit = st.q * 32, head = Math.floor(lit) + 1;                 // rim flowers lit so far (round 0)
    var depth = function (z) { return Math.max(0.3, Math.min(1, 1.25 - (z - 18) / 14)); };
    var layers = [[], []];
    BUN.forEach(function (b) {
      var pts = b.p.map(proj), z = pts[(pts.length / 2) | 0][2], dz = depth(z), col = COL.base, a = 0.16 * dz, w = 0.8, top = 0;
      if (round === 0 && b.kind === 'rim') {
        if (b.n <= lit) { col = COL.rim; a = (b.n === head - 1 ? 1 : 0.85) * dz; w = 1.6; top = 1; }
        else { col = COL.rim; a = 0.22 * dz; }
      } else if (round > 0) {
        var want = round === 1 ? 'deep' : 'pale';
        if (b.kind === want) { col = COL[want]; a = (0.16 + 0.8 * fade) * dz; w = 0.8 + 0.7 * fade; top = 1; }
        else if (b.kind === 'rim') { col = COL.rim; a = 0.45 * dz; w = 1.1; }
      }
      layers[top].push({ pts: pts, col: col, a: a, w: w, z: z });
    });
    layers.forEach(function (ls) {
      ls.sort(function (x, y) { return y.z - x.z; });                // far ones first
      ls.forEach(function (l) {
        g.strokeStyle = rgba(l.col, l.a); g.lineWidth = l.w; g.beginPath();
        l.pts.forEach(function (p, i) { g[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); g.stroke();
      });
    });
    if (round === 0) {                                                // the travelling light at the newest rim flower
      var fl = D.flowers.filter(function (x) { return x.step === 2 && x.n === Math.min(32, head); })[0];
      if (fl) {
        var c = proj(fl.c), gr = g.createRadialGradient(c[0], c[1], 0, c[0], c[1], 9);
        gr.addColorStop(0, 'rgba(255,240,230,1)'); gr.addColorStop(1, 'rgba(255,200,180,0)');
        g.fillStyle = gr; g.beginPath(); g.arc(c[0], c[1], 9, 0, 7); g.fill();
      }
    }
    var cap = L()[['turnRim', 'turnDeep', 'turnPale'][round]];
    if (capEl.textContent !== cap) capEl.textContent = cap;
  }

  function loop() { draw(false); requestAnimationFrame(loop); }
  requestAnimationFrame(loop);
  document.addEventListener('tidings-lang', function () { draw(true); setBtn(); });

  // pause and play
  function setBtn() {
    var paused = video.paused;
    btn.innerHTML = paused ? '<svg viewBox="0 0 16 16" width="12" height="12"><path d="M4 2l10 6-10 6z" fill="currentColor"/></svg>'
                           : '<svg viewBox="0 0 16 16" width="12" height="12"><path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" fill="currentColor"/></svg>';
    btn.setAttribute('aria-label', paused ? L().vPlay : L().vPause);
  }
  function toggle() { if (video.paused) video.play(); else video.pause(); }
  btn.addEventListener('click', toggle);
  video.addEventListener('click', toggle);
  video.addEventListener('play', setBtn); video.addEventListener('pause', setBtn);
  setBtn();
})();
