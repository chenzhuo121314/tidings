// From the flat pattern to the figure eight.
// The chart (rhombi and squares, one bunch per edge) on the strip x in [-Lm/2, Lm/2], y in [-H/2, H/2]: the
// narrow band (the seam row y = 0) in the middle, the wide band split between the top and bottom edges. tau = y
// runs across the strip, and the strip is
//   1. turned half a revolution about its long axis and bent round until the ends join: a Moebius band,
//      glued by (x, y) ~ (x + Lm, -y - H); the cross-section curls part way so the band clears the axis;
//   2. rolled across until the top edge meets the bottom edge at the middle line: (x, y) ~ (x, y - H).
// The last frame is the model's own map (same cross-section, phase and shift), so it matches the cowl below.
(function () {
  'use strict';
  var root = document.getElementById('sheet');
  if (!root || !window.THREE || !window.TIDINGS_DATA) return;
  var D = window.TIDINGS_DATA, C = D.chart, V3 = THREE.Vector3;
  var H = C.H, LM = C.Lm, R = LM / (2 * Math.PI), SHIFT = C.shift;
  var SMALL = Math.min(screen.width, screen.height) < 600;
  var NT = 240, NS = SMALL ? 160 : 240, MID = NT / 2, EXT = 0.3 * LM, NE = Math.round(NS * EXT / LM);
  var ROLL1 = 0.45;                                   // curl reached while the ends are joined

  // ---------- cross-section ----------
  var LEM = (function () {
    var c = function (a) { var s = Math.sin(a), k = Math.cos(a); return [(s + s * k) / Math.SQRT2, (-s + s * k) / Math.SQRT2]; };
    var M = 6000, L = [0], p = c(0), i, j = 0;
    for (i = 1; i <= M; i++) { var q = c(Math.PI * i / M); L.push(L[i - 1] + Math.hypot(q[0] - p[0], q[1] - p[1])); p = q; }
    var sc = (H / 2) / L[M], half = [];
    for (i = 0; i <= MID; i++) {
      var u = i / MID * L[M];
      while (j < M - 1 && L[j + 1] < u) j++;
      var f = (u - L[j]) / (L[j + 1] - L[j]), xy = c(Math.PI * (j + f) / M);
      half.push([sc * xy[0], sc * xy[1]]);
    }
    return half.slice(1).reverse().map(function (q) { return [-q[0], -q[1]]; }).concat(half);
  })();
  LEM = LEM.slice(MID).concat(LEM.slice(1, MID + 1));              // middle of the strip = the seam row
  var SEGA = [], SEGL = [];
  for (var i = 0; i < NT; i++) {
    var dx = LEM[i + 1][0] - LEM[i][0], dy = LEM[i + 1][1] - LEM[i][1], a = Math.atan2(dy, dx);
    if (i) { while (a - SEGA[i - 1] > Math.PI) a -= 2 * Math.PI; while (a - SEGA[i - 1] < -Math.PI) a += 2 * Math.PI; }
    SEGA.push(a); SEGL.push(Math.hypot(dx, dy));
  }
  var A0 = (SEGA[MID - 1] + SEGA[MID]) / 2;
  // the section rolled by lam in [0, 1]: lam = 0 a straight segment, lam = 1 the figure eight (scaling the turning angle)
  function section(lam) {
    var P = new Array(NT + 1), k, a;
    P[MID] = [0, 0];
    for (k = MID; k < NT; k++) { a = A0 + lam * (SEGA[k] - A0); P[k + 1] = [P[k][0] + SEGL[k] * Math.cos(a), P[k][1] + SEGL[k] * Math.sin(a)]; }
    for (k = MID; k > 0; k--) { a = A0 + lam * (SEGA[k - 1] - A0); P[k - 1] = [P[k][0] - SEGL[k - 1] * Math.cos(a), P[k][1] - SEGL[k - 1] * Math.sin(a)]; }
    return P;
  }

  // ---------- shape: p in [0, 2] ----------
  function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function ease(x) { x = clamp(x); return x * x * (3 - 2 * x); }
  var P, mob, sh;
  function setShape(p) { mob = ease(p); sh = ease(p - 1); P = section(ROLL1 * mob + (1 - ROLL1) * sh); }
  // point at s (along, chart x) and section index k
  function place(s, k, out) {
    var tau = -H / 2 + k * H / NT, se = s + SHIFT * sh * Math.pow(Math.cos(Math.PI * tau / H), 2);
    var ph = Math.PI / 2 + mob * Math.PI * se / LM, sp = Math.sin(ph), cp = Math.cos(ph);
    var rl = P[k][0] * sp + P[k][1] * cp, z = P[k][0] * cp - P[k][1] * sp;
    var ax, ay, ex, ey;
    if (mob < 1e-4) { ax = R; ay = se; ex = 1; ey = 0; }
    else { var rho = R / mob, psi = se / rho; ex = Math.cos(psi); ey = Math.sin(psi); ax = R + rho * (ex - 1); ay = rho * ey; }
    return out.set(ax + rl * ex, ay + rl * ey, z);
  }
  // the flat sheet as placed above faces the viewer once turned by Q0 and moved to the centre
  var Q0 = (function () {
    var t0 = new V3(0, 1, 0), u = new V3(Math.cos(A0), 0, -Math.sin(A0)), n = new V3().crossVectors(t0, u);
    var src = new THREE.Matrix4().makeBasis(t0, u, n), dst = new THREE.Matrix4().makeBasis(new V3(1, 0, 0), new V3(0, 0, 1), new V3(0, -1, 0));
    return new THREE.Quaternion().setFromRotationMatrix(dst.multiply(src.transpose()));
  })();
  var Q1 = new THREE.Quaternion(), P0 = new V3(-R, 0, 0).applyQuaternion(Q0);

  // ---------- the chart, painted ----------
  var hex = function (h) { return new THREE.Color(h); };
  var DEEP = ['#3f74a6', '#4a6fb8', '#3d7aa8', '#5170b6'].map(hex), PALE = ['#a6d3e3', '#b9dcef', '#a2cfe0', '#bdd3f2'].map(hex);
  var PINK = ['#a9483a', '#c85f50', '#e8988a', '#c85f50'].map(hex);
  function cyc(stops, u) { u = ((u % 1) + 1) % 1; var x = u * stops.length, j = Math.floor(x), f = x - j; return stops[j].clone().lerp(stops[(j + 1) % stops.length], f); }
  function colour(b) {
    var f = D.flowers[b.f];
    if (b.c === 'five') return cyc(PINK, (f.n - 1) / 32);
    return cyc(f.step === 1 ? DEEP : PALE, Math.atan2(f.c[1], f.c[0]) / Math.PI);
  }
  var CW = SMALL ? 2048 : 4096, CH = Math.round(CW * H / LM), PX = CW / LM;
  // all copies of the chart that can touch the strip: (x, y) -> G^i T^j
  var COPIES = [];
  [-1, 0, 1].forEach(function (gi) { [-1, 0, 1].forEach(function (tj) {
    COPIES.push(function (x, y) { var X = x + gi * LM, Y = gi % 2 ? -y - H : y; return [X, Y - tj * H]; });
  }); });
  function cx(x) { return (x + LM / 2) * PX; }
  function cy(y) { return (H / 2 - y) * PX; }
  var edgeCv = document.createElement('canvas'), fillCv = document.createElement('canvas');
  edgeCv.width = fillCv.width = CW; edgeCv.height = fillCv.height = CH;
  (function paint() {
    var g = fillCv.getContext('2d');
    C.f.forEach(function (f) {
      if (f.k === 'Q') return;                       // the 2 x 2 cavities stay open
      g.fillStyle = f.k === 'R' ? 'rgba(244, 236, 226, .2)' : 'rgba(244, 236, 226, .11)';
      COPIES.forEach(function (T) {
        var q = f.p.map(function (p) { return T(p[0], p[1]); });
        g.beginPath(); q.forEach(function (p, j) { g[j ? 'lineTo' : 'moveTo'](cx(p[0]), cy(p[1])); }); g.closePath(); g.fill();
      });
    });
    g = edgeCv.getContext('2d'); g.lineCap = 'round';
    [0, 1].forEach(function (pass) {
      C.e.forEach(function (e, j) {
        var b = D.bunches[j], w = (b.c === 'five' ? 0.2 : 0.15) * PX;
        g.lineWidth = pass ? w : w + 0.07 * PX;
        g.strokeStyle = pass ? '#' + colour(b).getHexString() : 'rgba(22, 18, 16, .8)';
        // petals lying on the self-intersection bow off it by dt (as in the model), so they pass through the open cavities
        var dt = (C.dt && C.dt[j]) || 0, NB = dt ? 12 : 1;
        COPIES.forEach(function (T) {
          var p = T(e[0], e[1]), q = T(e[2], e[3]);
          if (Math.max(p[0], q[0]) < -LM / 2 - 1 || Math.min(p[0], q[0]) > LM / 2 + 1 || Math.max(p[1], q[1]) < -H / 2 - 1 || Math.min(p[1], q[1]) > H / 2 + 1) return;
          var sg = T(0, 1)[1] - T(0, 0)[1];            // the copy may flip y
          g.beginPath();
          for (var m = 0; m <= NB; m++) {
            var u = m / NB, x = p[0] + (q[0] - p[0]) * u, y = p[1] + (q[1] - p[1]) * u + sg * dt * Math.sin(Math.PI * u);
            g[m ? 'lineTo' : 'moveTo'](cx(x), cy(y));
          }
          g.stroke();
        });
      });
    });
  })();

  // beyond the top and bottom edges, the pattern as it continues once the edges are glued, drawn faint
  var EV = 1.9, X0 = -LM / 2 - EXT, XW = LM + 2 * EXT, HPX = Math.min(PX, 4096 / XW);
  var haloCv = [0, 1].map(function (bottom) {
    var c = document.createElement('canvas'); c.width = Math.round(XW * HPX); c.height = Math.round(EV * HPX);
    var g = c.getContext('2d'), y0 = bottom ? -H / 2 : H / 2 + EV;   // y at the canvas top row
    g.lineCap = 'round';
    var copies = [];
    [-2, -1, 0, 1, 2].forEach(function (gi) { [-1, 0, 1].forEach(function (tj) {
      copies.push(function (x, y) { return [x + gi * LM, (gi % 2 ? -y - H : y) - tj * H]; });
    }); });
    C.e.forEach(function (e, j) {
      var b = D.bunches[j]; g.lineWidth = (b.c === 'five' ? 0.2 : 0.15) * HPX; g.strokeStyle = '#' + colour(b).getHexString();
      copies.forEach(function (T) {
        var p = T(e[0], e[1]), q = T(e[2], e[3]);
        g.beginPath(); g.moveTo((p[0] - X0) * HPX, (y0 - p[1]) * HPX); g.lineTo((q[0] - X0) * HPX, (y0 - q[1]) * HPX); g.stroke();
      });
    });
    // dimmer over the stretches past the dashed lines, as the strip itself is
    var gr = g.createLinearGradient(0, 0, c.width, 0), a = EXT / XW, b2 = (EXT + LM) / XW;
    gr.addColorStop(0, 'rgba(0,0,0,.45)'); gr.addColorStop(a, 'rgba(0,0,0,.45)'); gr.addColorStop(a + 1e-4, '#000');
    gr.addColorStop(b2 - 1e-4, '#000'); gr.addColorStop(b2, 'rgba(0,0,0,.45)'); gr.addColorStop(1, 'rgba(0,0,0,.45)');
    g.globalCompositeOperation = 'destination-in'; g.fillStyle = gr; g.fillRect(0, 0, c.width, c.height);
    return c;
  });

  // ---------- scene ----------
  var cv = document.getElementById('sheetCv'), viewer = document.getElementById('sheetViewer');
  var renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x1a1715);
  renderer.outputEncoding = THREE.sRGBEncoding;
  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(30, 16 / 9, 0.5, 400);
  camera.up.set(0, 0, 1);
  var controls = new THREE.OrbitControls(camera, cv);
  controls.enableDamping = true; controls.dampingFactor = 0.08; controls.minDistance = 6; controls.maxDistance = 120;
  (function () {
    var room = new THREE.Scene(), box = new THREE.BoxGeometry(1, 1, 1);
    var walls = new THREE.Mesh(box, new THREE.MeshBasicMaterial({ color: 0x1f1b18, side: THREE.BackSide }));
    walls.scale.set(60, 60, 60); room.add(walls);
    [[0xfff0dc, 1.5, [14, -20, 24], [20, 0.8, 16]], [0xd2def0, 0.55, [-24, 16, 4], [0.8, 24, 16]]].forEach(function (q) {
      var m = new THREE.Mesh(box, new THREE.MeshBasicMaterial({ color: new THREE.Color(q[0]).multiplyScalar(q[1]) }));
      m.position.set(q[2][0], q[2][1], q[2][2]); m.scale.set(q[3][0], q[3][1], q[3][2]); room.add(m);
    });
    var pm = new THREE.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(room, 0.04).texture; pm.dispose();
  })();
  var key = new THREE.DirectionalLight(0xfff2e2, 0.55); scene.add(key); scene.add(key.target);
  scene.add(new THREE.HemisphereLight(0xf6efe6, 0x2a2420, 0.15));
  var world = new THREE.Group(); scene.add(world);

  function tex(c) {
    var t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding;
    t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); return t;
  }
  var edgeTex = tex(edgeCv), fillTex = tex(fillCv);
  var edgeMat = new THREE.MeshStandardMaterial({ map: edgeTex, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.85, metalness: 0 });
  var fillMat = new THREE.MeshStandardMaterial({ map: fillTex, transparent: true, depthWrite: false, side: THREE.DoubleSide, roughness: 0.95, metalness: 0 });
  var extEdge = new THREE.MeshStandardMaterial({ map: edgeTex, transparent: true, depthWrite: false, side: THREE.DoubleSide, roughness: 0.85 });
  var extFill = fillMat.clone(); extFill.map = fillTex;
  var haloMats = haloCv.map(function (c) { return new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false, side: THREE.DoubleSide }); });

  // a grid over s in [s0, s1] and all of tau; uv(s, k) says where in the painted strip that point is
  function piece(s0, s1, n, uvOf, mats) {
    var pos = new Float32Array((n + 1) * (NT + 1) * 3), uv = new Float32Array((n + 1) * (NT + 1) * 2), idx = [];
    for (var a = 0; a <= n; a++) for (var b = 0; b <= NT; b++) {
      var v = a * (NT + 1) + b, w = uvOf(s0 + (s1 - s0) * a / n, b); uv[2 * v] = w[0]; uv[2 * v + 1] = w[1];
      if (a < n && b < NT) idx.push(v, v + NT + 1, v + 1, v + 1, v + NT + 1, v + NT + 2);
    }
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); geo.setIndex(idx);
    var meshes = mats.map(function (m, j) { var me = new THREE.Mesh(geo, m); me.renderOrder = j; world.add(me); return me; });
    return { geo: geo, meshes: meshes, s0: s0, s1: s1, n: n };
  }
  var uvMain = function (s, k) { return [(s + LM / 2) / LM, k / NT]; };
  var uvFlip = function (dS) { return function (s, k) { return [(s + dS + LM / 2) / LM, 1 - k / NT]; }; };   // (s, tau) ~ (s + dS, -tau)
  var MAIN = piece(-LM / 2, LM / 2, NS, uvMain, [edgeMat, fillMat]);
  var EXTS = [piece(LM / 2, LM / 2 + EXT, NE, uvFlip(-LM), [extEdge, extFill]), piece(-LM / 2 - EXT, -LM / 2, NE, uvFlip(LM), [extEdge, extFill])];
  // halo strips beyond the top (k = NT) and bottom (k = 0) edges, continued straight out from the edge
  var NHS = 2 * NS, NHV = 6;
  var HALOS = [0, 1].map(function (bottom) {
    var pos = new Float32Array((NHS + 1) * (NHV + 1) * 3), uv = new Float32Array((NHS + 1) * (NHV + 1) * 2), idx = [];
    for (var a = 0; a <= NHS; a++) for (var b = 0; b <= NHV; b++) {
      var v = a * (NHV + 1) + b; uv[2 * v] = a / NHS; uv[2 * v + 1] = bottom ? 1 - b / NHV : b / NHV;
      if (a < NHS && b < NHV) idx.push(v, v + NHV + 1, v + 1, v + 1, v + NHV + 1, v + NHV + 2);
    }
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); geo.setIndex(idx);
    var mesh = new THREE.Mesh(geo, haloMats[bottom]); mesh.renderOrder = 2; world.add(mesh);
    return { geo: geo, mesh: mesh, k: bottom ? 0 : NT, k1: bottom ? 1 : NT - 1 };
  });
  var tmp = new V3(), tmp2 = new V3();
  function fillHalo(hl) {
    var arr = hl.geo.attributes.position.array;
    for (var a = 0; a <= NHS; a++) {
      var s = X0 + XW * a / NHS; place(s, hl.k, tmp); place(s, hl.k1, tmp2); tmp2.subVectors(tmp, tmp2).normalize();
      for (var b = 0; b <= NHV; b++) { var o = 3 * (a * (NHV + 1) + b), d = EV * b / NHV; arr[o] = tmp.x + tmp2.x * d; arr[o + 1] = tmp.y + tmp2.y * d; arr[o + 2] = tmp.z + tmp2.z * d; }
    }
    hl.geo.attributes.position.needsUpdate = true; hl.geo.computeBoundingSphere();
  }
  function fill(pc) {
    var arr = pc.geo.attributes.position.array;
    for (var a = 0; a <= pc.n; a++) {
      var s = pc.s0 + (pc.s1 - pc.s0) * a / pc.n;
      for (var b = 0; b <= NT; b++) { place(s, b, tmp); var o = 3 * (a * (NT + 1) + b); arr[o] = tmp.x; arr[o + 1] = tmp.y; arr[o + 2] = tmp.z; }
    }
    pc.geo.attributes.position.needsUpdate = true; pc.geo.computeVertexNormals(); pc.geo.computeBoundingSphere();
  }

  // lines on the sheet as tubes: the self-intersection (middle line and the two edges) and the dashed cuts
  function tube(col) {
    var m = new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.4, roughness: 0.6, transparent: true });
    var mesh = new THREE.Mesh(new THREE.BufferGeometry(), m); mesh.visible = false; world.add(mesh); return mesh;
  }
  function setTube(mesh, pts, rad, segs) {
    mesh.geometry.dispose();
    mesh.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), segs, rad, 8, false);
  }
  var GOLD = new THREE.Color('#f1c97a'), ROSE = new THREE.Color('#e5a093');
  var SELF = [MID, 0, NT].map(function (k) { return { k: k, mesh: tube(GOLD) }; });
  var CUTS = [];
  [-LM / 2, LM / 2].forEach(function (s) { for (var d = 0; d < 14; d++) CUTS.push({ s: s, k0: Math.round(d * NT / 14), k1: Math.round((d + 0.55) * NT / 14), mesh: tube(ROSE) }); });

  // ---------- state ----------
  var p = 0, goal = 0, playing = false, userMoved = false, showSelf = false, shapeP = -1;
  var box = new THREE.Box3(), centre = new V3(), fitR = 20, fitExt = 1;
  function refresh() {
    if (Math.abs(shapeP - p) < 1e-5) return;
    shapeP = p; setShape(p);
    world.quaternion.copy(Q0).slerp(Q1, mob); world.position.copy(P0).multiplyScalar(1 - mob);
    var ext = 1 - ease(p / 0.25);
    fill(MAIN);
    EXTS.forEach(function (pc) { pc.meshes.forEach(function (m) { m.visible = ext > 0.01; }); if (ext > 0.01) fill(pc); });
    extEdge.opacity = 0.42 * ext; extFill.opacity = 0.6 * ext;
    // the faces are openings: once the top meets the bottom, only the bunches are left, so the bands visibly pass through the cavities
    fillMat.opacity = 1 - 0.9 * sh;
    HALOS.forEach(function (hl, j) { hl.mesh.visible = ext > 0.01; if (ext > 0.01) fillHalo(hl); haloMats[j].opacity = 0.4 * ext; });
    SELF.forEach(function (L) {
      if (!showSelf) return;
      var pts = []; for (var a = 0; a <= NS; a += 2) pts.push(place(-LM / 2 + LM * a / NS, L.k, new V3()));
      setTube(L.mesh, pts, 0.07, NS / 2);
    });
    CUTS.forEach(function (c) {
      c.mesh.visible = ext > 0.01; if (!c.mesh.visible) return;
      var pts = []; for (var k = c.k0; k <= c.k1; k += 2) pts.push(place(c.s, k, new V3()));
      setTube(c.mesh, pts, 0.06, 6); c.mesh.material.opacity = ext;
    });
    world.updateMatrixWorld(true);
    box.setFromObject(MAIN.meshes[0]);
    if (ext > 0.01) EXTS.forEach(function (pc) { box.expandByObject(pc.meshes[0]); });
    box.getCenter(centre);
    fitR = box.getBoundingSphere(new THREE.Sphere()).radius; fitExt = ext;
  }
  function applySelf() { SELF.forEach(function (L) { L.mesh.visible = showSelf; }); shapeP = -1; }

  var DIRS = [[0, -1, 0.06], [0.3, -1, 0.75], [0, -1, 0.62]];
  function viewDir(q) {
    var i0 = Math.min(1, Math.floor(q)), f = ease(q - i0), a = DIRS[i0], b = DIRS[i0 + 1];
    return new V3(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f).normalize();
  }
  function aimCamera(dt) {
    var half = THREE.MathUtils.degToRad(camera.fov / 2), hz = Math.atan(Math.tan(half) * camera.aspect);
    var dist = (1 - fitExt) * fitR * 0.7 / Math.sin(Math.min(half, hz)) + fitExt * (LM / 2 + EXT) * 1.04 / Math.tan(hz);
    var want = viewDir(p).multiplyScalar(dist).add(centre);
    if (!dt) { camera.position.copy(want); controls.target.copy(centre); }
    else { var k = 1 - Math.exp(-dt * 3); camera.position.lerp(want, k); controls.target.lerp(centre, k); }
  }

  // ---------- UI ----------
  var stepEls = Array.prototype.slice.call(root.querySelectorAll('.steps li'));
  var capEl = document.getElementById('sheetCap'), playBtn = document.getElementById('sheetPlay'), scrub = document.getElementById('sheetScrub');
  function L() { return I18N[/^zh/.test(document.documentElement.lang) ? 'zh' : 'en']; }
  function stepOf(q) { return q < 0.5 ? 0 : q < 1.5 ? 1 : 2; }
  var lastStep = -1;
  function labels(force) {
    var si = stepOf(p);
    stepEls.forEach(function (el, k) { el.classList.toggle('on', k === si); });
    if (force || si !== lastStep) { capEl.textContent = L().SCAP[si]; lastStep = si; }
    playBtn.textContent = playing ? L().pause : (p >= 2 - 1e-6 ? L().replay : L().play);
    if (force) document.getElementById('sheetNotes').innerHTML = L().sheetNotes.map(function (x) { return '<p>' + x + '</p>'; }).join('');
  }
  document.addEventListener('tidings-lang', function () { labels(true); });
  function go(q, play) { goal = q; playing = !!play; userMoved = false; labels(); }
  playBtn.addEventListener('click', function () {
    if (playing) { playing = false; goal = p; labels(); return; }
    if (p >= 2 - 1e-6) p = 0;
    go(2, true);
  });
  scrub.addEventListener('input', function () { p = goal = scrub.value / 1000; playing = false; userMoved = false; labels(); });
  stepEls.forEach(function (el, k) {
    el.addEventListener('click', function () { if (k < p - 1e-6) p = Math.max(0, k - 1); go(k, true); });
  });
  document.getElementById('sheetSelf').addEventListener('change', function (e) { showSelf = e.target.checked; applySelf(); });
  controls.addEventListener('start', function () { userMoved = true; });

  function resize() { var w = viewer.clientWidth, h = viewer.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
  window.addEventListener('resize', resize);

  // #sheet=1.5 opens at that moment (0 flat, 1 Moebius band, 2 closed)
  var hm = /sheet=([\d.]+)/.exec(location.hash);
  if (hm) { p = goal = Math.min(2, +hm[1]); scrub.value = Math.round(p * 1000); }
  // #cam=ex,ey,ez,tx,ty,tz fixes the camera (world coordinates of the closed shape)
  var cm = /cam=([-\d.,]+)/.exec(location.hash);
  if (cm) { var cc = cm[1].split(',').map(Number); userMoved = true; camera.position.set(cc[0], cc[1], cc[2]); controls.target.set(cc[3], cc[4], cc[5]); }

  var visible = true, last = 0, hold = 0;
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(viewer);
  function frame(now) {
    var dt = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now;
    if (hold > 0) hold -= dt;
    else if (Math.abs(goal - p) > 1e-6) {
      var p0 = p;
      p += Math.sign(goal - p) * Math.min(Math.abs(goal - p), 0.2 * dt);
      if (playing && goal > p && Math.floor(p) > Math.floor(p0)) { p = Math.floor(p); hold = 1.2; }   // rest after each join
      scrub.value = Math.round(p * 1000);
      if (Math.abs(goal - p) <= 1e-6) { p = goal; playing = false; }
      labels();
    }
    if (visible) {
      refresh();
      if (!userMoved) aimCamera(dt);
      controls.update();
      key.position.copy(camera.position).add(new V3(-12, 8, 22)); key.target.position.copy(controls.target);
      renderer.render(scene, camera);
    }
    requestAnimationFrame(frame);
  }
  resize(); setShape(p); refresh(); if (!cm) aimCamera(0); labels(true);
  requestAnimationFrame(frame);
})();
