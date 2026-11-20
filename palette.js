// The colours and stroke widths of the flat pattern (section I), shared by every figure that draws the bunches:
// deep blue for the band of eight, pale blue for the centre band, red for the rim, each varying gently along the
// cowl; every edge is a coloured stroke over a slightly wider, near-black one.
(function () {
  'use strict';
  var D = window.TIDINGS_DATA; if (!D) return;
  var rgb = function (h) { return [1, 3, 5].map(function (i) { return parseInt(h.slice(i, i + 2), 16); }); };
  var DEEP = ['#3f74a6', '#4a6fb8', '#3d7aa8', '#5170b6'].map(rgb), PALE = ['#a6d3e3', '#b9dcef', '#a2cfe0', '#bdd3f2'].map(rgb);
  var PINK = ['#a9483a', '#c85f50', '#e8988a', '#c85f50'].map(rgb);
  function cyc(st, u) {
    u = ((u % 1) + 1) % 1; var x = u * st.length, j = Math.floor(x), f = x - j, a = st[j], b = st[(j + 1) % st.length];
    return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f].map(Math.round);
  }
  function flower(o) {                                // the colour of a flower, 0-255
    var f = D.flowers[o];
    if (f.step === 2) return cyc(PINK, (f.n - 1) / 32);
    return cyc(f.step === 1 ? DEEP : PALE, Math.atan2(f.c[1], f.c[0]) / Math.PI);
  }
  var BY_FLOWER = D.flowers.map(function (_, o) { return flower(o); });
  window.TIDINGS_PALETTE = {
    flower: function (o) { return BY_FLOWER[o]; },
    bunch: function (k) { return BY_FLOWER[D.bunches[k].f]; },
    width: function (k) { return D.bunches[k].c === 'five' ? 0.2 : 0.15; },   // in bunch lengths
    OUTLINE: 0.07,                                    // the dark stroke is this much wider
    DARK: [22, 18, 16]
  };
})();
