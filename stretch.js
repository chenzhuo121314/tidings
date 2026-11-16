// Why it stretches: the flat pattern deformed in the plane without changing any edge length, and so that it
// still glues up into the cowl.
//
// Faces that cross parallel edges line up into chains. In a rhombus or square with fixed sides, opposite sides stay
// parallel, so every edge of a chain turns by the same angle; the faces stay closed for free. Two things remain:
//   - the gluing: copies of the pattern across the glide (the left-right join) are mirror images, so there an edge
//     turns by minus the angle of its chain. A chain that comes back to itself mirrored cannot turn at all.
//   - the eight large openings (where a cross of four bunches is left out) have eight sides and must still close:
//     two equations each. Every requested motion is projected onto these equations (a few Newton steps).
// Once every face closes, the layout is a well-defined function on the plane, and the translation and the glide
// act on it as isometries again: the pattern still glues, top to bottom and left to right.
(function () {
  'use strict';
  var cv = document.getElementById('mvShear');
  if (!cv || !window.TIDINGS_DATA) return;
  var D = window.TIDINGS_DATA, C = D.chart, H = C.H, LM = C.Lm, g = cv.getContext('2d');
  var WX = LM / 2, WY = H / 2;                     // one full repeat of the strip: x in [-Lm/2, Lm/2], y in [-H/2, H/2]
  var MX = WX + 3.6, MY = WY + 2.4;                // and a margin of its glued neighbours, drawn faint
  var BX = WX + 8, BY = WY + 6.5;                  // the piece of the plane that is laid out

  // copies of the chart: (x, y) -> G^gi T^tj (x, y); r = true when the copy is mirrored
  var CP = [];
  for (var gi = -2; gi <= 2; gi++) for (var tj = -3; tj <= 3; tj++) (function (gi, tj) {
    var r = gi % 2 !== 0;
    CP.push({ r: r, f: function (x, y) { return [x + gi * LM, (r ? -y - H : y) + tj * H]; } });
  })(gi, tj);
  var inBox = function (p) { return Math.abs(p[0]) < BX && Math.abs(p[1]) < BY; };
  var vid = {}, P = [], key = function (p) { return Math.round(p[0] * 100) + ',' + Math.round(p[1] * 100); };
  function vtx(p) { var k = key(p); if (vid[k] === undefined) { vid[k] = P.length; P.push(p); } return vid[k]; }
  var E = [], eid = {}, pair = function (u, v) { return Math.min(u, v) + '-' + Math.max(u, v); };
  var DK = C.e.map(function (e) { return [e[2] - e[0], e[3] - e[1]]; });
  C.e.forEach(function (e, k) {
    CP.forEach(function (cp) {
      var a = cp.f(e[0], e[1]), b = cp.f(e[2], e[3]);
      if (!inBox(a) || !inBox(b)) return;
      var u = vtx(a), v = vtx(b), pk = pair(u, v); if (eid[pk] !== undefined) return;
      var m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      eid[pk] = E.length;
      E.push({ u: u, v: v, k: k, r: cp.r, main: Math.abs(m[0]) < WX && Math.abs(m[1]) < WY, show: Math.abs(m[0]) < MX && Math.abs(m[1]) < MY });
    });
  });

  // chains with a sign: union-find over bunches, parity = whether the bunch turns against its chain's root
  var par = DK.map(function (_, i) { return i; }), pty = DK.map(function () { return 0; }), rigid = {};
  function find(i) {
    var p = 0, j = i; while (par[j] !== j) { p ^= pty[j]; j = par[j]; }
    var root = j, q = p; j = i;
    while (par[j] !== j) { var nx = par[j], pj = pty[j]; par[j] = root; pty[j] = q; q ^= pj; j = nx; }
    return [root, p];
  }
  function unite(a, b, rel) {                       // rel = 1: a and b turn by opposite angles
    var A = find(a), B = find(b);
    if (A[0] === B[0]) { if ((A[1] ^ B[1]) !== rel) rigid[A[0]] = 1; return; }
    par[A[0]] = B[0]; pty[A[0]] = A[1] ^ B[1] ^ rel; if (rigid[A[0]]) rigid[B[0]] = 1;
  }
  var faces = [], octs = [];
  C.f.forEach(function (f) {
    CP.forEach(function (cp, ci) {
      var q = f.p.map(function (p) { return cp.f(p[0], p[1]); });
      if (!q.every(inBox)) return;
      var ids = q.map(function (p) { return vid[key(p)]; });
      if (ids.some(function (x) { return x === undefined; })) return;
      var es = ids.map(function (u, j) { return eid[pair(u, ids[(j + 1) % ids.length])]; });
      if (es.some(function (x) { return x === undefined; })) return;
      var c = [0, 0]; q.forEach(function (p) { c[0] += p[0] / q.length; c[1] += p[1] / q.length; });
      faces.push({ ids: ids, es: es, show: Math.abs(c[0]) < MX && Math.abs(c[1]) < MY, main: Math.abs(c[0]) < WX && Math.abs(c[1]) < WY });
      if (ids.length === 4) [[0, 2], [1, 3]].forEach(function (o) {
        var a = E[es[o[0]]], b = E[es[o[1]]]; unite(a.k, b.k, a.r !== b.r ? 1 : 0);
      });
      else if (gi0(cp)) octs.push(ids.map(function (u, j) { var e = E[es[j]]; return { e: e, sg: e.u === u ? 1 : -1 }; }));
    });
  });
  function gi0(cp) { var p = cp.f(0, 0); return p[0] === 0 && p[1] === 0; }
  var roots = {}, NC = 0, chainOfK = [], sK = [];
  DK.forEach(function (_, k) { var R = find(k); if (roots[R[0]] === undefined) roots[R[0]] = NC++; chainOfK[k] = roots[R[0]]; sK[k] = R[1] ? -1 : 1; });
  var fixed = new Array(NC).fill(false);
  Object.keys(rigid).forEach(function (r) { fixed[roots[find(+r)[0]]] = true; });

  // a copy's vector from E.u to E.v, with every chain turned by th[c]
  function vec(e, th, out) {
    var d = DK[e.k], a = sK[e.k] * th[chainOfK[e.k]], c = Math.cos(a), s = Math.sin(a);
    out[0] = c * d[0] - s * d[1]; out[1] = s * d[0] + c * d[1]; if (e.r) out[1] = -out[1]; return out;
  }
  // the openings must close: residual F (2 per opening) and its derivative J
  function residual(th) {
    var F = [], t = [0, 0];
    octs.forEach(function (o) { var x = 0, y = 0; o.forEach(function (s) { vec(s.e, th, t); x += s.sg * t[0]; y += s.sg * t[1]; }); F.push(x, y); });
    return F;
  }
  function jacobian(th) {
    var J = [];
    octs.forEach(function (o) {
      var jx = new Array(NC).fill(0), jy = new Array(NC).fill(0);
      o.forEach(function (s) {
        var e = s.e, d = DK[e.k], c0 = chainOfK[e.k]; if (fixed[c0]) return;
        var a = sK[e.k] * th[c0], c = Math.cos(a), sn = Math.sin(a), dx = sK[e.k] * (-sn * d[0] - c * d[1]), dy = sK[e.k] * (c * d[0] - sn * d[1]);
        if (e.r) dy = -dy;
        jx[c0] += s.sg * dx; jy[c0] += s.sg * dy;
      });
      J.push(jx, jy);
    });
    return J;
  }
  function solve(A, b) {                             // small dense solve, partial pivoting
    var n = b.length, M = A.map(function (row, i) { return row.concat([b[i]]); });
    for (var i = 0; i < n; i++) {
      var p = i; for (var r = i + 1; r < n; r++) if (Math.abs(M[r][i]) > Math.abs(M[p][i])) p = r;
      var tmp = M[i]; M[i] = M[p]; M[p] = tmp;
      for (r = i + 1; r < n; r++) { var f = M[r][i] / M[i][i]; for (var c = i; c <= n; c++) M[r][c] -= f * M[i][c]; }
    }
    var x = new Array(n).fill(0);
    for (i = n - 1; i >= 0; i--) { var s = M[i][n]; for (c = i + 1; c < n; c++) s -= M[i][c] * x[c]; x[i] = s / M[i][i]; }
    return x;
  }
  // the nearest allowed motion to the requested one
  function project(want) {
    var th = want.map(function (x, c) { return fixed[c] ? 0 : x; });
    for (var it = 0; it < 8; it++) {
      var F = residual(th), err = 0; F.forEach(function (x) { err = Math.max(err, Math.abs(x)); });
      if (err < 1e-10) break;
      var J = jacobian(th), m = F.length;
      var JJ = []; for (var i = 0; i < m; i++) { JJ.push([]); for (var j = 0; j < m; j++) { var s = i === j ? 1e-9 : 0; for (var c = 0; c < NC; c++) s += J[i][c] * J[j][c]; JJ[i].push(s); } }
      var y = solve(JJ, F);
      for (c = 0; c < NC; c++) { var dc = 0; for (i = 0; i < m; i++) dc += J[i][c] * y[i]; th[c] -= dc; }
    }
    return th;
  }

  // positions: walk out from the middle, adding each edge's turned vector
  var adj = P.map(function () { return []; });
  E.forEach(function (e, i) { adj[e.u].push(i); adj[e.v].push(i); });
  var root = 0, bd = 1e9;
  P.forEach(function (p, i) { var d = p[0] * p[0] + p[1] * p[1]; if (d < bd && adj[i].length) { bd = d; root = i; } });
  var Q = P.map(function (p) { return [p[0], p[1]]; }), mainV = {};
  E.forEach(function (e) { if (e.main) { mainV[e.u] = 1; mainV[e.v] = 1; } });
  var c0 = [0, 0], nm = 0; Object.keys(mainV).forEach(function (i) { c0[0] += P[i][0]; c0[1] += P[i][1]; nm++; }); c0 = [c0[0] / nm, c0[1] / nm];
  var VEC = E.map(function () { return [0, 0]; });
  function layout(th) {
    E.forEach(function (e, i) { vec(e, th, VEC[i]); });
    var seen = new Uint8Array(P.length), queue = [root], h = 0; seen[root] = 1; Q[root] = [0, 0];
    while (h < queue.length) {
      var u = queue[h++];
      adj[u].forEach(function (i) {
        var e = E[i], v = e.u === u ? e.v : e.u; if (seen[v]) return; seen[v] = 1;
        var s = e.u === u ? 1 : -1; Q[v] = [Q[u][0] + s * VEC[i][0], Q[u][1] + s * VEC[i][1]]; queue.push(v);
      });
    }
    var c = [0, 0]; Object.keys(mainV).forEach(function (i) { c[0] += Q[i][0] / nm; c[1] += Q[i][1] / nm; });
    Q.forEach(function (q) { q[0] += c0[0] - c[0]; q[1] += c0[1] - c[1]; });     // keep the strip where it was
  }

  // which way each chain looks in the bright strip, and its direction family (four directions in this pattern)
  var look = new Array(NC).fill(0), fam = new Array(NC).fill(-1);
  E.forEach(function (e) {
    if (!e.main) return; var c = chainOfK[e.k]; if (look[c]) return;
    look[c] = (e.r ? -1 : 1) * sK[e.k];
    var d = DK[e.k], a = Math.atan2(e.r ? -d[1] : d[1], d[0]); a = ((a % Math.PI) + Math.PI) % Math.PI;
    fam[c] = Math.round(a / (Math.PI / 4)) % 4;
  });
  var wave = []; for (var c = 0; c < NC; c++) wave.push({ ph: Math.random() * 6.28, rate: 0.5 + Math.random() * 0.6 });

  var COL = function (k) { var f = D.flowers[D.bunches[k].f]; return f.step === 1 ? [111, 160, 226] : f.step === 2 ? [190, 84, 70] : [196, 228, 240]; };
  var W, Hc, dpr, sc;
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2); W = cv.clientWidth; Hc = cv.clientHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(Hc * dpr); sc = Math.min(W / (2 * MX), Hc / (2 * MY)); draw();
  }
  var S = function (p) { return [W / 2 + p[0] * sc, Hc / 2 - p[1] * sc]; };
  var state = { lean: 0, sel: null, selOff: 0, sway: false, time: 0 };
  function draw() {
    var want = [];
    for (var c = 0; c < NC; c++) {
      var a = (fam[c] === 2 ? state.lean * look[c] : 0) + (c === state.sel ? state.selOff * look[c] : 0);
      if (state.sway) a += 0.24 * Math.sin(state.time * wave[c].rate + wave[c].ph);
      want.push(a);
    }
    layout(project(want));
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, Hc); g.lineCap = 'round'; g.lineJoin = 'round';
    faces.forEach(function (f) {
      if (!f.show) return;
      var hit = state.sel !== null && f.es.some(function (i) { return chainOfK[E[i].k] === state.sel; });
      g.fillStyle = hit ? 'rgba(229,160,147,' + (f.main ? 0.24 : 0.1) + ')' : 'rgba(244,236,226,' + (f.main ? 0.05 : 0.015) + ')';
      g.beginPath(); f.ids.forEach(function (u, j) { var p = S(Q[u]); g[j ? 'lineTo' : 'moveTo'](p[0], p[1]); }); g.closePath(); g.fill();
    });
    var lw = Math.max(1.1, sc * 0.085);
    [false, true].forEach(function (pass) {
      E.forEach(function (e) {
        if (!e.show || e.main !== pass) return;
        var a = S(Q[e.u]), b = S(Q[e.v]), on = state.sel !== null && chainOfK[e.k] === state.sel;
        g.strokeStyle = on ? (pass ? '#ffffff' : 'rgba(255,255,255,.4)') : 'rgba(' + COL(e.k) + ',' + (pass ? 0.95 : 0.28) + ')';
        g.lineWidth = on ? lw * 1.4 : pass ? lw : lw * 0.8;
        g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke();
      });
    });
  }
  // pick a chain: the nearest edge to the click
  cv.addEventListener('click', function (ev) {
    var r = cv.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top, best = null, bdist = 1e9;
    E.forEach(function (e) {
      if (!e.show) return;
      var a = S(Q[e.u]), b = S(Q[e.v]), ax = b[0] - a[0], ay = b[1] - a[1];
      var t = Math.max(0, Math.min(1, ((x - a[0]) * ax + (y - a[1]) * ay) / (ax * ax + ay * ay))), d = Math.hypot(a[0] + ax * t - x, a[1] + ay * t - y);
      if (d < bdist) { bdist = d; best = e; }
    });
    if (best && bdist < 14) { state.sel = chainOfK[best.k]; state.selOff = 0; document.getElementById('shearOne').value = 0; draw(); }
  });
  document.getElementById('shearLean').addEventListener('input', function (e) { state.lean = +e.target.value * Math.PI / 180; draw(); });
  document.getElementById('shearOne').addEventListener('input', function (e) { if (state.sel === null) return; state.selOff = +e.target.value * Math.PI / 180; draw(); });
  document.getElementById('shearReset').addEventListener('click', function () {
    state = { lean: 0, sel: null, selOff: 0, sway: false, time: 0 };
    document.getElementById('shearLean').value = 0; document.getElementById('shearOne').value = 0; setSway(); draw();
  });
  var swayBtn = document.getElementById('shearSway');
  function setSway() { swayBtn.classList.toggle('on', state.sway); }
  swayBtn.addEventListener('click', function () { state.sway = !state.sway; setSway(); });
  var last = 0, visible = true;
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(cv);
  function frame(now) {
    var dt = last ? (now - last) / 1000 : 0; last = now;
    if (state.sway && visible) { state.time += dt; draw(); }
    requestAnimationFrame(frame);
  }
  window.addEventListener('resize', resize); resize(); requestAnimationFrame(frame);
})();
