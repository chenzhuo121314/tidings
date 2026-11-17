// Two small scenes for the mathematics section.
//   #mvRingA, #mvRingB: a ring and a Moebius band, each with an ant walking along its middle line;
//            the ant's little arrow shows which face it stands on, the edges are drawn in the rim's red.
//   #mvKlein: the cowl's two Moebius bands (deep and pale), apart and then joined along their common edge
//            into the figure-eight Klein bottle; a slice can be cut away to show the cross-section and the
//            circle where the bands pass through each other.
(function () {
  'use strict';
  if (!window.THREE) return;
  var V3 = THREE.Vector3;
  var hex = function (h) { return new THREE.Color(h); };
  // the cowl's palette, taken from the yarn: one variegated blue (darker stops for the band of eight, lighter for
  // the band of sixteen), a red that fades from cranberry to rose along the rim; white (and grey) for the middle lines
  var BAND_A = ['#6f93cc', '#5e9cbc', '#93abe0', '#7fa6d6'].map(hex), BAND_B = ['#8fc9dc', '#b2ddef', '#a2d4e6', '#c2e4f0'].map(hex);
  var CRAN = hex('#9a3832'), MIDR = hex('#c05a4f'), ROSE = hex('#e3a093'), GOLD = hex('#f1c97a');
  var WHITE = hex('#f4f1ec'), GREY = hex('#9c9690');
  function cyc(stops, u) { u = ((u % 1) + 1) % 1; var x = u * stops.length, j = Math.floor(x); return stops[j].clone().lerp(stops[(j + 1) % stops.length], x - j); }
  function rimCol(u) {                                       // periodic in u: cranberry, light red, rose and back
    var w = 0.5 - 0.5 * Math.cos(2 * Math.PI * u);
    return CRAN.clone().lerp(MIDR, Math.min(1, 2 * w)).lerp(ROSE, Math.max(0, 2 * w - 1));
  }
  function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function ease(x) { x = clamp(x); return x * x * (3 - 2 * x); }
  function L() { return I18N[/^zh/.test(document.documentElement.lang) ? 'zh' : 'en']; }

  // a renderer with the page's warm studio light, drawing only while on screen
  function stage(canvas, fov) {
    var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x1a1715); renderer.outputEncoding = THREE.sRGBEncoding;
    var scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(fov, 16 / 9, 0.1, 200);
    camera.up.set(0, 0, 1);
    var controls = new THREE.OrbitControls(camera, canvas);
    controls.enableDamping = true; controls.dampingFactor = 0.08; controls.enableZoom = false;
    scene.add(new THREE.HemisphereLight(0xf6efe6, 0x2a2420, 0.55));
    var key = new THREE.DirectionalLight(0xfff2e2, 0.9); key.position.set(-6, -9, 12); scene.add(key);
    var rim = new THREE.DirectionalLight(0xbcd0ec, 0.35); rim.position.set(8, 6, -3); scene.add(rim);
    var st = { renderer: renderer, scene: scene, camera: camera, controls: controls, visible: true };
    function resize() {
      var w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
      renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    }
    window.addEventListener('resize', resize); resize();
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { st.visible = es[0].isIntersecting; }).observe(canvas);
    return st;
  }
  function surface(n1, n2, mat) {
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array((n1 + 1) * (n2 + 1) * 3), 3));
    var idx = [];
    for (var a = 0; a < n1; a++) for (var b = 0; b < n2; b++) {
      var v = a * (n2 + 1) + b; idx.push(v, v + n2 + 1, v + 1, v + 1, v + n2 + 1, v + n2 + 2);
    }
    geo.setIndex(idx);
    return new THREE.Mesh(geo, mat);
  }
  function fillSurface(mesh, n1, n2, f) {
    var arr = mesh.geometry.attributes.position.array, p = new V3();
    for (var a = 0; a <= n1; a++) for (var b = 0; b <= n2; b++) {
      f(a / n1, b / n2, p); var o = 3 * (a * (n2 + 1) + b); arr[o] = p.x; arr[o + 1] = p.y; arr[o + 2] = p.z;
    }
    mesh.geometry.attributes.position.needsUpdate = true; mesh.geometry.computeVertexNormals(); mesh.geometry.computeBoundingSphere();
  }
  function tube(pts, rad, col, closed) {
    var m = new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.25, roughness: 0.6 });
    return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, !!closed), pts.length * 2, rad, 8, !!closed), m);
  }
  function setTube(mesh, pts, rad, closed) {
    mesh.geometry.dispose();
    mesh.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, !!closed), pts.length * 2, rad, 8, !!closed);
  }
  // vertex colours are given as sRGB hex and stored linear, so the yarn's colours show as they are
  // a tube whose colour runs along it: colFn(u), u in [0, 1] from start to end
  var yarnMat = function () { return new THREE.MeshStandardMaterial({ vertexColors: true, emissive: 0x2a1410, roughness: 0.6 }); };
  function paintTube(mesh, colFn) {
    var p = mesh.geometry.parameters, n = p.tubularSegments, r = p.radialSegments, arr = new Float32Array((n + 1) * (r + 1) * 3);
    for (var i = 0; i <= n; i++) { var c = colFn(i / n).convertSRGBToLinear(); for (var j = 0; j <= r; j++) { var o = 3 * (i * (r + 1) + j); arr[o] = c.r; arr[o + 1] = c.g; arr[o + 2] = c.b; } }
    mesh.geometry.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  }
  function paintSurface(mesh, n1, n2, colFn) {
    var arr = new Float32Array((n1 + 1) * (n2 + 1) * 3);
    for (var a = 0; a <= n1; a++) { var c = colFn(a / n1).convertSRGBToLinear(); for (var b = 0; b <= n2; b++) { var o = 3 * (a * (n2 + 1) + b); arr[o] = c.r; arr[o + 1] = c.g; arr[o + 2] = c.b; } }
    mesh.geometry.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  }

  // ---------- 1. a ring and a Moebius band, one figure each ----------
  [['mvRingA', 0], ['mvRingB', 1]].forEach(function (spec) {
    var cv = document.getElementById(spec[0]); if (!cv) return;
    var twist = spec[1], S = stage(cv, 30), R = 2.2, W = 0.85, NS = 160, NT = 12;
    // twist 0: ring; twist 1: Moebius band (the ribbon turns half a revolution on the way round)
    var f = function (s, t, out) {
      var a = 2 * Math.PI * s, ph = twist * a / 2, w = (2 * t - 1) * W;
      return out.set((R + w * Math.sin(ph)) * Math.cos(a), (R + w * Math.sin(ph)) * Math.sin(a), w * Math.cos(ph));
    };
    var cloth = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.85 });
    var m = surface(NS, NT, cloth); fillSurface(m, NS, NT, f); paintSurface(m, NS, NT, function (u) { return cyc(BAND_B, 2 * u); }); S.scene.add(m);
    // the edges: two separate circles on the ring, one loop going round twice on the band
    var tmp = new V3();
    (twist ? [0] : [0, 1]).forEach(function (t, j) {
      var pts = []; for (var a = 0; a < (1 + twist) * NS; a++) pts.push(f(a / NS, t, tmp).clone());
      var e = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), pts.length * 2, 0.05, 8, true), yarnMat());
      paintTube(e, function (u) { return rimCol(u + 0.5 * j); }); S.scene.add(e);
    });
    // the ant: a gold bead with a short stalk standing up from the face it walks on
    var ant = new THREE.Group(), am = new THREE.MeshStandardMaterial({ color: GOLD, emissive: GOLD, emissiveIntensity: 0.35 });
    var bead = new THREE.Mesh(new THREE.SphereGeometry(0.2, 20, 14), am), stalk = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.7, 14), am);
    stalk.position.y = 0.5; ant.add(bead); ant.add(stalk); S.scene.add(ant);
    S.camera.position.set(0.3, -8.6, 4.9); S.controls.target.set(0, 0, -0.2);
    var t0 = null, a = new V3(), b = new V3(), c = new V3(), up = new V3(0, 1, 0);
    function frame(now) {
      if (S.visible) {
        if (t0 === null) t0 = now;
        var s = ((now - t0) / 1000 / 7) % 2;                  // two rounds in 14 s, then again
        f(s % 1, 0.5, a); f((s % 1) + 1e-3, 0.5, b); f(s % 1, 0.52, c);
        var n = new V3().crossVectors(b.sub(a), c.sub(a)).normalize();
        if (twist && s >= 1) n.negate();                     // half a turn per round: after one round it stands upside down
        if (!twist) n.multiplyScalar(n.dot(a.clone().setZ(0)) < 0 ? -1 : 1);
        ant.position.copy(a).addScaledVector(n, 0.18); ant.quaternion.setFromUnitVectors(up, n);
        S.controls.update(); S.renderer.render(S.scene, S.camera);
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  });

  // ---------- 2. two Moebius bands make a Klein bottle ----------
  (function () {
    var cv = document.getElementById('mvKlein'); if (!cv) return;
    var S = stage(cv, 30);
    var D = window.TIDINGS_DATA, H = D ? D.chart.H : 11.65685, LM = D ? D.chart.Lm : 27.31371, R = LM / (2 * Math.PI);
    var NT = 160, MID = NT / 2, NS = 200;
    // the cowl's cross-section: a figure eight (Gerono lemniscate by arc length), as in the model
    var LEM = (function () {
      var c = function (a) { var s = Math.sin(a), k = Math.cos(a); return [(s + s * k) / Math.SQRT2, (-s + s * k) / Math.SQRT2]; };
      var M = 4000, Lc = [0], p = c(0), i, j = 0;
      for (i = 1; i <= M; i++) { var q = c(Math.PI * i / M); Lc.push(Lc[i - 1] + Math.hypot(q[0] - p[0], q[1] - p[1])); p = q; }
      var sc = (H / 2) / Lc[M], half = [];
      for (i = 0; i <= MID; i++) {
        var u = i / MID * Lc[M];
        while (j < M - 1 && Lc[j + 1] < u) j++;
        var f = (u - Lc[j]) / (Lc[j + 1] - Lc[j]), xy = c(Math.PI * (j + f) / M);
        half.push([sc * xy[0], sc * xy[1]]);
      }
      return half.slice(1).reverse().map(function (q) { return [-q[0], -q[1]]; }).concat(half);
    })();
    // point at s in [0, LM) round the cowl and section index k; the section turns half a revolution per round
    function place(s, k, out) {
      var th = 2 * Math.PI * s / LM, ph = Math.PI * s / LM + Math.PI / 2, a = LEM[k][0], b = LEM[k][1];
      var rr = R + a * Math.sin(ph) + b * Math.cos(ph), zz = a * Math.cos(ph) - b * Math.sin(ph);
      return out.set(rr * Math.cos(th), rr * Math.sin(th), zz);
    }
    var Q = NT / 4;                                            // the edges between the bands: tau = +-H/4
    var mat = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.8 });
    // deep band: |tau| > H/4 (two pieces of the grid), pale band: |tau| < H/4
    var parts = [{ k0: 0, k1: Q, band: 0 }, { k0: 3 * Q, k1: NT, band: 0 }, { k0: Q, k1: 3 * Q, band: 1 }];
    var groups = [new THREE.Group(), new THREE.Group()];
    groups.forEach(function (g) { S.scene.add(g); });
    parts.forEach(function (pt) { pt.mesh = surface(NS, pt.k1 - pt.k0, mat); groups[pt.band].add(pt.mesh); });
    var rims = [0, 1].map(function (band) { return [Q, 3 * Q].map(function (k) { var m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new V3(), new V3(1, 0, 0)]), 2, 0.07, 8), yarnMat()); groups[band].add(m); return { k: k, m: m, rim: 1 }; }); });
    var mids = [[0, NT], [MID]].map(function (ks, band) { return ks.map(function (k) { var m = tube([new V3(), new V3(1, 0, 0)], 0.075, band ? GREY : WHITE); groups[band].add(m); return { k: k, m: m }; }); });
    // the figure eight at the two faces of the cut, as two halves: each half belongs to its band and moves with it
    var outlines = [0, 1].map(function () { return [0, 1].map(function (band) { var m = tube([new V3(), new V3(1, 0, 0)], 0.045, hex('#d9d2c8')); groups[band].add(m); return m; }); });

    var p = 0, goal = 0, cut = false, shownCut = -1, shownP = -1;
    var CUT = 0.16, CUT0 = -0.27 * LM;                         // the slice cut away (fraction of the round), facing the camera
    function build() {
      var s0 = cut ? CUT0 + CUT * LM : 0, span = cut ? LM * (1 - CUT) : LM, tmp = new V3();
      parts.forEach(function (pt) {
        var n2 = pt.k1 - pt.k0;
        fillSurface(pt.mesh, NS, n2, function (u, v, out) { return place(s0 + span * u, pt.k0 + Math.round(v * n2), out); });
        paintSurface(pt.mesh, NS, n2, function (u) { return cyc(pt.band ? BAND_B : BAND_A, 2 * (s0 + span * u) / LM); });
      });
      function line(L, closed) {
        var pts = [], n = 120; for (var a = 0; a <= n; a++) pts.push(place(s0 + span * a / n, L.k, new V3()));
        setTube(L.m, pts, L.m.geometry.parameters.radius, false);
        // the rim is one loop twice round: section Q at s continues as section 3Q at s + LM
        if (L.rim) paintTube(L.m, function (u) { return rimCol((s0 + span * u + (L.k === Q ? 0 : LM)) / (2 * LM)); });
      }
      rims.forEach(function (rs) { rs.forEach(function (L) { line(L); }); });
      mids.forEach(function (ms) { ms.forEach(function (L) { line(L); }); });
      // the figure eight at the two faces of the cut
      [s0 + 1e-3, s0 + span - 1e-3].forEach(function (s, j) {
        var ks = [[], []], k;
        for (k = 3 * Q; k <= NT; k += 2) ks[0].push(k);          // deep band: |tau| > H/4, through the crossing point
        for (k = 2; k <= Q; k += 2) ks[0].push(k);
        for (k = Q; k <= 3 * Q; k += 2) ks[1].push(k);           // pale band
        ks.forEach(function (list, band) {
          setTube(outlines[j][band], list.map(function (kk) { return place(s, kk, new V3()); }), 0.065, false);
          outlines[j][band].visible = cut;
        });
      });
      shownCut = cut;
    }
    function apart() {                                         // pull the bands apart along the axis
      var d = 3.0 * (1 - ease(p));
      groups[0].position.set(0, 0, d); groups[1].position.set(0, 0, -d);
      // step back while the bands are apart so both stay in the frame
      var off = S.camera.position.clone().sub(S.controls.target);
      S.camera.position.copy(S.controls.target).addScaledVector(off.normalize(), CAM.length() * (1 + 0.42 * (1 - ease(p))));
      var c = GREY.clone().lerp(WHITE, ease((p - 0.85) / 0.15));      // once joined, one white circle
      mids[1].forEach(function (L) { L.m.material.color.copy(c); L.m.material.emissive.copy(c); });
      shownP = p;
    }
    var CAM = new V3(-6.5, -15.5, 9.5); S.camera.position.copy(CAM); S.controls.target.set(0, 0, 0);
    // one button: it says what will happen next, and plays that move
    var go = document.getElementById('kleinGo'), tag = document.getElementById('kleinState');
    function mark() {
      var d = L(), moving = Math.abs(goal - p) > 1e-4;
      go.textContent = '\u25B6 ' + (goal ? d.mPull : d.mJoin); go.disabled = moving;
      tag.textContent = moving ? (goal ? d.mJoining : d.mPulling) : (p > 0.5 ? d.mStateK : d.mStateM);
    }
    go.addEventListener('click', function () { goal = goal ? 0 : 1; mark(); });
    document.addEventListener('tidings-lang', mark);
    var cutBox = document.getElementById('mvCut');
    if (cutBox) cutBox.addEventListener('change', function (e) { cut = e.target.checked; });
    var last = 0;
    function frame(now) {
      var dt = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now;
      if (Math.abs(goal - p) > 1e-4) {
        p += Math.sign(goal - p) * Math.min(Math.abs(goal - p), 0.3 * dt);
        if (Math.abs(goal - p) <= 1e-4) { p = goal; mark(); }
      }
      if (S.visible) {
        if (shownCut !== cut) build();
        if (shownP !== p) apart();
        S.controls.update(); S.renderer.render(S.scene, S.camera);
      }
      requestAnimationFrame(frame);
    }
    mark(); requestAnimationFrame(frame);
  })();
})();
