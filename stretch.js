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
  function maxAbs(F) { var e = 0; F.forEach(function (x) { e = Math.max(e, Math.abs(x)); }); return e; }
  // Newton steps back onto the closing equations, starting from th (a warm start keeps the motion smooth)
  function correct(th) {
    th = th.map(function (x, c) { return fixed[c] ? 0 : x; });
    for (var it = 0; it < 12; it++) {
      var F = residual(th); if (maxAbs(F) < 1e-11) break;
      var J = jacobian(th), m = F.length, JJ = [], tr = 0, i, j, c;
      for (i = 0; i < m; i++) { JJ.push([]); for (j = 0; j < m; j++) { var s = 0; for (c = 0; c < NC; c++) s += J[i][c] * J[j][c]; JJ[i].push(s); } tr += JJ[i][i]; }
      for (i = 0; i < m; i++) JJ[i][i] += 1e-9 * tr / m + 1e-14;
      var y = solve(JJ, F);
      for (c = 0; c < NC; c++) { var dc = 0; for (i = 0; i < m; i++) dc += J[i][c] * y[i]; th[c] -= dc; }
    }
    return th;
  }

  // positions: walk out from the middle, adding each edge's turned vector (the walk is the same every time)
  var adj = P.map(function () { return []; });
  E.forEach(function (e, i) { adj[e.u].push(i); adj[e.v].push(i); });
  var root = 0, bd = 1e9;
  P.forEach(function (p, i) { var d = p[0] * p[0] + p[1] * p[1]; if (d < bd && adj[i].length) { bd = d; root = i; } });
  var ORDER = [], PE = new Int32Array(P.length).fill(-1), PS = new Int8Array(P.length);
  (function () {
    var seen = new Uint8Array(P.length), queue = [root], h = 0; seen[root] = 1;
    while (h < queue.length) {
      var u = queue[h++];
      adj[u].forEach(function (i) {
        var e = E[i], v = e.u === u ? e.v : e.u; if (seen[v]) return; seen[v] = 1;
        PE[v] = i; PS[v] = e.u === u ? 1 : -1; ORDER.push(v); queue.push(v);
      });
    }
  })();
  function parentOf(v) { var e = E[PE[v]]; return e.u === v ? e.v : e.u; }
  var Q = P.map(function (p) { return [p[0], p[1]]; }), mainV = {};
  E.forEach(function (e) { if (e.main) { mainV[e.u] = 1; mainV[e.v] = 1; } });
  var MV = Object.keys(mainV).map(Number), nm = MV.length, c0 = [0, 0];
  MV.forEach(function (i) { c0[0] += P[i][0] / nm; c0[1] += P[i][1] / nm; });
  var VEC = E.map(function () { return [0, 0]; });
  function layout(th) {
    E.forEach(function (e, i) { vec(e, th, VEC[i]); });
    Q[root] = [0, 0];
    ORDER.forEach(function (v) { var u = parentOf(v), w = VEC[PE[v]], s = PS[v]; Q[v] = [Q[u][0] + s * w[0], Q[u][1] + s * w[1]]; });
    var c = [0, 0]; MV.forEach(function (i) { c[0] += Q[i][0] / nm; c[1] += Q[i][1] / nm; });
    Q.forEach(function (q) { q[0] += c0[0] - c[0]; q[1] += c0[1] - c[1]; });     // keep the strip where it was
  }

  // the round and the height: the glide (x, y) -> (x + a, -y + b) and the translation (x, y) -> (x, y + h)
  function near(x, y, ok) { var b = -1, bd = 1e9; P.forEach(function (p, i) { var d = Math.hypot(p[0] - x, p[1] - y); if (d < bd && ok(i)) { bd = d; b = i; } }); return b; }
  var gImg = function (i) { var p = P[i]; return vid[key([p[0] + LM, -p[1] - H])]; };
  var tImg = function (i) { var p = P[i]; return vid[key([p[0], p[1] + H])]; };
  var V0 = near(-LM / 2, -H / 4, function (i) { return gImg(i) !== undefined && adj[i].length; }), V1 = gImg(V0);
  var V2 = near(0, -H / 2, function (i) { return tImg(i) !== undefined && adj[i].length; }), V3 = tImg(V2);
  function periods() { return { a: Q[V1][0] - Q[V0][0], b: Q[V1][1] + Q[V0][1], h: Q[V3][1] - Q[V2][1] }; }
  function pathTerms(v) { var out = []; while (v !== root) { out.push([PE[v], PS[v]]); v = parentOf(v); } return out; }
  var A_TERMS = pathTerms(V1).map(function (t) { return [t[0], t[1]]; }).concat(pathTerms(V0).map(function (t) { return [t[0], -t[1]]; }));
  var H_TERMS = pathTerms(V3).map(function (t) { return [t[0], t[1]]; }).concat(pathTerms(V2).map(function (t) { return [t[0], -t[1]]; }));
  function gradPath(terms, comp, w, th, gr) {       // gr += w * d (sum of the path's x or y components) / d th
    terms.forEach(function (t) {
      var e = E[t[0]], d = DK[e.k], c = chainOfK[e.k]; if (fixed[c]) return;
      var an = sK[e.k] * th[c], dx = -Math.sin(an) * d[0] - Math.cos(an) * d[1], dy = Math.cos(an) * d[0] - Math.sin(an) * d[1];
      if (e.r) dy = -dy;
      gr[c] += w * t[1] * sK[e.k] * (comp ? dy : dx);
    });
  }

  // the corners of every face in the bright strip; a corner's angle is linear in the chain angles
  var PHI = 0, corners = [];                     // corners may close all the way: a rhombus can flatten to a line
  var rot = function (e) { return (e.r ? -1 : 1) * sK[e.k]; };      // how a drawn edge turns per unit of its chain's angle
  var ccw = function (u, w) { var t = Math.atan2(u[0] * w[1] - u[1] * w[0], u[0] * w[0] + u[1] * w[1]); return t < 0 ? t + 2 * Math.PI : t; };
  faces.forEach(function (f) {
    if (!f.main) return;
    var n = f.ids.length, area = 0, j;
    for (j = 0; j < n; j++) { var p = P[f.ids[j]], q = P[f.ids[(j + 1) % n]]; area += p[0] * q[1] - p[1] * q[0]; }
    var ori = area > 0 ? 1 : -1;
    for (j = 0; j < n; j++) {
      var v = P[f.ids[j]], nx = P[f.ids[(j + 1) % n]], pv = P[f.ids[(j + n - 1) % n]];
      var u = [nx[0] - v[0], nx[1] - v[1]], w = [pv[0] - v[0], pv[1] - v[1]];
      var eu = E[f.es[j]], ew = E[f.es[(j + n - 1) % n]];
      corners.push({ phi0: ori > 0 ? ccw(u, w) : ccw(w, u), max: n === 4 ? Math.PI - PHI : 2 * Math.PI - PHI,
                     terms: [[chainOfK[ew.k], ori * rot(ew)], [chainOfK[eu.k], -ori * rot(eu)]] });
    }
  });
  function cornerAngle(cn, th) { return cn.phi0 + cn.terms[0][1] * th[cn.terms[0][0]] + cn.terms[1][1] * th[cn.terms[1][0]]; }
  function minCorner(th) { var m = 9; corners.forEach(function (cn) { m = Math.min(m, cornerAngle(cn, th), cn.max + PHI - cornerAngle(cn, th)); }); return m; }

  // the widest opening: push the model's inner opening up, keep every corner within [0, 180 deg] (no face turns over) and
  // every large opening closed. Pushing the round alone stops at a saddle (leaning either way lowers the height
  // alike), so the search starts slightly leaned.
  function widest() {
    var th = correct(look.map(function (l, c) { return fam[c] === 2 ? 0.05 * l : 0; }));
    for (var it = 0; it < 900; it++) {
      var gr = new Array(NC).fill(0), c, nrm = 0;
      gradPath(A_TERMS, 0, 1 / Math.PI, th, gr); gradPath(H_TERMS, 1, -2 * REACH / H, th, gr);
      for (c = 0; c < NC; c++) nrm += gr[c] * gr[c];
      var step = 0.02 / Math.sqrt(nrm + 1e-12) * (it < 600 ? 1 : (900 - it) / 300);
      for (c = 0; c < NC; c++) if (!fixed[c]) th[c] += step * gr[c];
      for (var sw = 0; sw < 30; sw++) {             // corners back within their limits
        var moved = false;
        corners.forEach(function (cn) {
          var a = cornerAngle(cn, th), v = a < PHI ? PHI - a : a > cn.max ? cn.max - a : 0; if (!v) return;
          var t0 = cn.terms[0], t1 = cn.terms[1], n2 = (t0[0] === t1[0] ? (t0[1] + t1[1]) * (t0[1] + t1[1]) : 2); if (n2 < 1e-9) return;
          if (t0[0] === t1[0]) th[t0[0]] += v * (t0[1] + t1[1]) / n2;
          else { th[t0[0]] += v * t0[1] / n2; th[t1[0]] += v * t1[1] / n2; }
          moved = true;
        });
        if (!moved) break;
      }
      th = correct(th);
    }
    return th;
  }

  // the inner opening of a simple model of the cowl: the figure-eight section (arc length h) turns half a round
  // while it goes once round a circle of length a; the opening is the circle's radius minus the eight's reach
  var NT = 160, MID = NT / 2;
  var LEM = (function () {
    var cf = function (t) { var s = Math.sin(t), k = Math.cos(t); return [(s + s * k) / Math.SQRT2, (-s + s * k) / Math.SQRT2]; };
    var M = 4000, Lc = [0], p = cf(0), i, j = 0;
    for (i = 1; i <= M; i++) { var q = cf(Math.PI * i / M); Lc.push(Lc[i - 1] + Math.hypot(q[0] - p[0], q[1] - p[1])); p = q; }
    var s = (H / 2) / Lc[M], half = [];
    for (i = 0; i <= MID; i++) {
      var u = i / MID * Lc[M]; while (j < M - 1 && Lc[j + 1] < u) j++;
      var f = (u - Lc[j]) / (Lc[j + 1] - Lc[j]), xy = cf(Math.PI * (j + f) / M); half.push([s * xy[0], s * xy[1]]);
    }
    return half.slice(1).reverse().map(function (q) { return [-q[0], -q[1]]; }).concat(half);
  })();
  var REACH = 0; LEM.forEach(function (q) { REACH = Math.max(REACH, Math.hypot(q[0], q[1])); });
  function opening(pr) { return 2 * (pr.a / (2 * Math.PI) - REACH * pr.h / H); }     // in bunch lengths; shown as a ratio
  function place(x, tau, pr, out) {
    var kf = ((MID + tau / pr.h * NT) % NT + NT) % NT, k = Math.floor(kf), f = kf - k, sc = pr.h / H;
    var A = (LEM[k][0] + (LEM[k + 1][0] - LEM[k][0]) * f) * sc, B = (LEM[k][1] + (LEM[k + 1][1] - LEM[k][1]) * f) * sc;
    var th = 2 * Math.PI * x / pr.a, ph = Math.PI * x / pr.a + Math.PI / 2, rr = pr.a / (2 * Math.PI) + A * Math.sin(ph) + B * Math.cos(ph);
    out[0] = rr * Math.cos(th); out[1] = rr * Math.sin(th); out[2] = A * Math.cos(ph) - B * Math.sin(ph); return out;
  }

  // which way each chain looks in the bright strip, and its direction family (four directions in this pattern)
  var look = new Array(NC).fill(0), fam = new Array(NC).fill(-1);
  E.forEach(function (e) {
    if (!e.main) return; var c = chainOfK[e.k]; if (look[c]) return;
    look[c] = rot(e);
    var d = DK[e.k], a = Math.atan2(e.r ? -d[1] : d[1], d[0]); a = ((a % Math.PI) + Math.PI) % Math.PI;
    fam[c] = Math.round(a / (Math.PI / 4)) % 4;
  });
  var wave = []; for (var c = 0; c < NC; c++) wave.push({ ph: Math.random() * 6.28, rate: 0.5 + Math.random() * 0.6 });
  var PAL = window.TIDINGS_PALETTE;                // the flat pattern's colours and strokes

  // ---------- the model of the cowl beside the pattern ----------
  var cowl = null, cv3 = document.getElementById('mvCowl');
  var MAINE = E.filter(function (e) { return e.main; });
  if (cv3 && window.THREE) (function () {
    var renderer = new THREE.WebGLRenderer({ canvas: cv3, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); renderer.setClearColor(0x1a1715); renderer.outputEncoding = THREE.sRGBEncoding;
    var scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 4 / 3, 0.1, 200); camera.up.set(0, 0, 1);
    camera.position.set(-7, -16.5, 11); var controls = new THREE.OrbitControls(camera, cv3);
    controls.enableDamping = true; controls.dampingFactor = 0.08; controls.enableZoom = false;
    // each bunch as a thin square prism, flat-coloured like a stroke, with a slightly larger dark prism behind it
    // (only its back faces are drawn) as the thin dark outline of the flat pattern
    var NE = MAINE.length, pos = new Float32Array(NE * 8 * 3), pos2 = new Float32Array(NE * 8 * 3), col = new Float32Array(NE * 8 * 3), idx = [];
    var RAD = MAINE.map(function (e) { return 0.4 * PAL.width(e.k); });
    MAINE.forEach(function (e, i) {
      var c = PAL.bunch(e.k).map(function (x) { return Math.pow(x / 255, 2.2); });
      for (var j = 0; j < 8; j++) col.set(c, (i * 8 + j) * 3);
      var o = i * 8;
      for (j = 0; j < 4; j++) { var a = o + j, b = o + (j + 1) % 4; idx.push(a, b, a + 4, b, b + 4, a + 4); }
    });
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.setIndex(idx);
    scene.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide })));
    var geo2 = new THREE.BufferGeometry(); geo2.setAttribute('position', new THREE.BufferAttribute(pos2, 3)); geo2.setIndex(idx);
    var dk = PAL.DARK.map(function (x) { return Math.pow(x / 255, 2.2); });
    scene.add(new THREE.Mesh(geo2, new THREE.MeshBasicMaterial({ color: new THREE.Color(dk[0], dk[1], dk[2]), side: THREE.BackSide,
      polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 8 })));      // behind every coloured prism: joints merge
    var visible = true;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(cv3);
    function resize3() { var w = cv3.clientWidth, h = cv3.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
    window.addEventListener('resize', resize3); resize3();
    var A = [0, 0, 0], B = [0, 0, 0];
    cowl = {
      update: function (pr) {
        var x0 = Q[V0][0] - P[V0][0];
        MAINE.forEach(function (e, i) {
          place(Q[e.u][0] - x0, Q[e.u][1] - pr.b / 2, pr, A); place(Q[e.v][0] - x0, Q[e.v][1] - pr.b / 2, pr, B);
          var d = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], L = Math.hypot(d[0], d[1], d[2]) || 1; d = d.map(function (x) { return x / L; });
          var r = [A[0], A[1], 0], rl = Math.hypot(r[0], r[1]) || 1; r = [r[0] / rl, r[1] / rl, 0];
          var u1 = [d[1] * r[2] - d[2] * r[1], d[2] * r[0] - d[0] * r[2], d[0] * r[1] - d[1] * r[0]], l1 = Math.hypot(u1[0], u1[1], u1[2]) || 1;
          u1 = u1.map(function (x) { return x / l1; });
          var u2 = [d[1] * u1[2] - d[2] * u1[1], d[2] * u1[0] - d[0] * u1[2], d[0] * u1[1] - d[1] * u1[0]];
          var dirs = [u1, u2, u1.map(function (x) { return -x; }), u2.map(function (x) { return -x; })];
          [[pos, RAD[i]], [pos2, RAD[i] + PAL.OUTLINE / 2]].forEach(function (pr2) {
            var arr = pr2[0], rr = pr2[1];
            for (var j = 0; j < 4; j++) for (var q = 0; q < 3; q++) {
              arr[(i * 8 + j) * 3 + q] = A[q] + dirs[j][q] * rr - d[q] * (arr === pos2 ? PAL.OUTLINE / 2 : 0);
              arr[(i * 8 + 4 + j) * 3 + q] = B[q] + dirs[j][q] * rr + d[q] * (arr === pos2 ? PAL.OUTLINE / 2 : 0);
            }
          });
        });
        geo.attributes.position.needsUpdate = true; geo.computeBoundingSphere();
        geo2.attributes.position.needsUpdate = true; geo2.computeBoundingSphere();
      },
      frame: function () { if (!visible) return; controls.update(); renderer.render(scene, camera); }
    };
  })();

  var W, Hc, dpr, sc;
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2); W = cv.clientWidth; Hc = cv.clientHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(Hc * dpr); sc = Math.min(W / (2 * MX), Hc / (2 * MY)); draw();
  }
  var S = function (p) { return [W / 2 + p[0] * sc, Hc / 2 - p[1] * sc]; };
  function fresh() { return { lean: 0, sel: null, offs: new Array(NC).fill(0), sway: false, time: 0, wide: 0 }; }
  var state = fresh();          // offs: each chain's own lean, kept when another chain is picked
  var TH_MAX = null, thPrev = new Array(NC).fill(0), wantPrev = new Array(NC).fill(0), D0 = null, DMAX = null;
  var info = document.getElementById('shearInfo');
  function L() { return I18N[/^zh/.test(document.documentElement.lang) ? 'zh' : 'en']; }
  function wantOf(st, swayAmp) {
    var want = [];
    for (var c = 0; c < NC; c++) {
      var a = (TH_MAX ? st.wide * TH_MAX[c] : 0) + (fam[c] === 2 ? st.lean * look[c] : 0) + st.offs[c] * look[c];
      if (st.sway) a += swayAmp * 0.24 * Math.sin(st.time * wave[c].rate + wave[c].ph);
      want.push(a);
    }
    return want;
  }
  function settle(want) {
    var th = correct(thPrev.map(function (x, c) { return x + want[c] - wantPrev[c]; }));
    if (maxAbs(residual(th)) > 1e-7) th = correct(want);           // lost the thread: start again from the request
    return th;
  }
  var FLOOR = PHI - 1e-6;
  var ok = function (th) { return maxAbs(residual(th)) < 1e-7 && minCorner(th) >= FLOOR; };
  // A control may not turn any face over: go as far towards the request as the corners allow.
  // f(t) gives the state at fraction t of the way from where the pattern is now (t = 0) to the request (t = 1).
  function reach(f) {
    var th = settle(wantOf(f(1), 1)); if (ok(th)) return { t: 1, th: th };
    var lo = 0, hi = 1, best = null;
    for (var i = 0; i < 14; i++) {
      var m = (lo + hi) / 2, tm = settle(wantOf(f(m), 1));
      if (ok(tm)) { lo = m; best = tm; } else hi = m;
    }
    return { t: lo, th: best || thPrev.slice() };
  }
  // The automatic sway stays gentle: it closes no corner tighter than 30 deg, or, when the sliders have already
  // gone further, than half the tightest corner they left. The sliders themselves may close corners all the way.
  // The floor is taken when the sway starts or a control moves, not every frame: the pattern drifts a little as
  // it sways, and a floor read from the drifting pattern would creep down.
  var SWAY_FLOOR = 30 * Math.PI / 180, swayFloor = SWAY_FLOOR;
  function noteFloor() { var m = minCorner(thPrev); swayFloor = m >= SWAY_FLOOR ? SWAY_FLOOR : m / 2; }
  function draw() {
    var want = wantOf(state, 1), th = settle(want);
    if (state.sway) {
      var calm = function (t) { return maxAbs(residual(t)) < 1e-7 && minCorner(t) >= swayFloor - 1e-6; };
      if (!calm(th)) {                               // the sway shrinks near its limit, or holds still
        var lo = 0, hi = 1, best = null;
        for (var i = 0; i < 10; i++) { var m = (lo + hi) / 2, tm = settle(wantOf(state, m)); if (calm(tm)) { lo = m; best = tm; } else hi = m; }
        if (best) { want = wantOf(state, lo); th = best; } else { want = wantPrev; th = thPrev; }
      }
    }
    thPrev = th; wantPrev = want;
    layout(th);
    var pr = periods();
    if (cowl) cowl.update(pr);
    if (info && D0 !== null) info.textContent = L().shInfo(opening(pr), D0, DMAX);
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, Hc); g.lineCap = 'round'; g.lineJoin = 'round';
    faces.forEach(function (f) {
      if (!f.show) return;
      var hit = state.sel !== null && f.es.some(function (i) { return chainOfK[E[i].k] === state.sel; });
      g.fillStyle = hit ? 'rgba(229,160,147,' + (f.main ? 0.24 : 0.1) + ')' : 'rgba(244,236,226,' + (f.main ? 0.05 : 0.015) + ')';
      g.beginPath(); f.ids.forEach(function (u, j) { var p = S(Q[u]); g[j ? 'lineTo' : 'moveTo'](p[0], p[1]); }); g.closePath(); g.fill();
    });
    var pad = Math.max(1, sc * PAL.OUTLINE);
    [false, true].forEach(function (mainPass) {       // the faint copies first, then the strip itself
      [0, 1].forEach(function (pass) {                // the dark strokes, then the coloured ones
        E.forEach(function (e) {
          if (!e.show || e.main !== mainPass) return;
          var a = S(Q[e.u]), b = S(Q[e.v]), on = state.sel !== null && chainOfK[e.k] === state.sel;
          var w = Math.max(1.1, sc * PAL.width(e.k)) * (on ? 1.3 : mainPass ? 1 : 0.85), al = mainPass ? 1 : 0.3, c = on ? [255, 255, 255] : PAL.bunch(e.k);
          if (!pass) { c = PAL.DARK; w += pad; al = mainPass ? 0.85 : 0.25; }
          g.strokeStyle = 'rgba(' + c + ',' + al + ')'; g.lineWidth = w;
          g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke();
        });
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
    if (best && bdist < 14) { state.sel = chainOfK[best.k]; document.getElementById('shearOne').value = Math.round(state.offs[state.sel] * 180 / Math.PI); draw(); }
  });
  // a slider moves its part of the state as far as the corners allow, and is put back where the pattern stopped
  function slide(el, field, scale) {
    var one = field === 'one', get = function (st) { return one ? st.offs[st.sel] : st[field]; };
    var set = function (st, v) { if (one) { st.offs = st.offs.slice(); st.offs[st.sel] = v; } else st[field] = v; };
    var from = get(state), to = +el.value * scale;
    var r = reach(function (t) { var st = Object.assign({}, state); set(st, from + t * (to - from)); return st; });
    set(state, from + r.t * (to - from));
    if (r.t < 1) el.value = Math.round(get(state) / scale * 100) / 100;
    draw(); noteFloor();
  }
  var wideEl = document.getElementById('shearWide');
  wideEl.addEventListener('input', function (e) { slide(e.target, 'wide', 1 / 100); });
  document.getElementById('shearLean').addEventListener('input', function (e) { slide(e.target, 'lean', Math.PI / 180); });
  document.getElementById('shearOne').addEventListener('input', function (e) { if (state.sel === null) { e.target.value = 0; return; } slide(e.target, 'one', Math.PI / 180); });
  document.getElementById('shearReset').addEventListener('click', function () {
    state = fresh();
    thPrev = new Array(NC).fill(0); wantPrev = new Array(NC).fill(0);
    ['shearLean', 'shearOne', 'shearWide'].forEach(function (id) { document.getElementById(id).value = 0; }); setSway(); draw(); noteFloor();
  });
  var swayBtn = document.getElementById('shearSway');
  function setSway() { swayBtn.classList.toggle('on', state.sway); }
  swayBtn.addEventListener('click', function () { state.sway = !state.sway; if (state.sway) noteFloor(); setSway(); });
  document.addEventListener('tidings-lang', function () { draw(); });
  var last = 0, visible = true;
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(cv);
  function frame(now) {
    var dt = last ? (now - last) / 1000 : 0; last = now;
    if (state.sway && visible) { state.time += dt; draw(); }
    if (cowl) cowl.frame();
    requestAnimationFrame(frame);
  }
  window.addEventListener('resize', resize); resize(); requestAnimationFrame(frame);
  // the widest pattern takes a moment to find; the slider waits for it
  wideEl.disabled = true;
  setTimeout(function () {
    TH_MAX = widest();
    layout(TH_MAX); DMAX = opening(periods());
    layout(new Array(NC).fill(0)); D0 = opening(periods());
    window.TIDINGS_WIDE = { d0: D0, dmax: DMAX, minCorner: minCorner(TH_MAX) * 180 / Math.PI, err: maxAbs(residual(TH_MAX)),
      a0: LM, amax: (layout(TH_MAX), periods().a), hmax: periods().h, h0: H };
    wideEl.disabled = false; draw();
  }, 30);
})();
