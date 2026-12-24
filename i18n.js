window.I18N = {
  en: {
    docTitle: 'Tidings of Blossoms over the Glacier',
    title: 'Tidings of Blossoms over the Glacier',
    altTitle: '冰河花信',
    switchTo: '中文',
    lede: 'A crocheted cowl that is a figure-eight Klein bottle: two ice-blue Möbius bands joined along one cranberry-red rim.',
    meta: 'Acrylic yarn, 4 mm crochet hook · 2026',
    heroAlt: 'The crocheted cowl, lightly stuffed to hold its shape, resting on a grey cloth',
    navPiece: 'Photographs', morePhotos: 'Photographs', navSheet: 'Flat pattern', navBuild: 'Stitch by stitch', navMath: 'Mathematics',
    kicker: 'Crochet · Klein bottle',
    renderCap: '3D render',
    turnRim: 'The red rim wraps around twice', turnDeep: 'Möbius band of 8 flowers', turnPale: 'Möbius band of 16 flowers',
    vPlay: 'Play', vPause: 'Pause',
    lensBuild: 'View two · in crochet order',
    lensSheet: 'View one · the whole shape',
    sheetH: 'The flat pattern',
    sheetIntro: 'Before following the stitches, let\'s look at the whole shape at once. Cut open and laid flat, the cowl forms a planar graph—a flat tiling (tessellation) of equal-sided rhombi and squares, one bunch of stitches per edge. Two gluings close it back into the cowl.',
    sStep0: 'Flat pattern', sStep1: 'Half-twist and join the ends', sStep2: 'Join top edge to bottom edge',
    SCAP: [
      'Deep blue runs down the middle, red flanks it in two rows, and pale blue is split along the top and bottom edges. The faint margins preview how the pattern continues after gluing; between the dashed lines is one full cowl, repeating upside down beyond them.',
      'We give one end a half-twist and join it to the other. The upside-down pattern beyond the dashed line now lines up smoothly with the opposite end, forming a Möbius band.',
      'Next, we curl the top edge round to meet the bottom edge, reuniting the pale blue band. The pattern continues across the join as the surface passes through itself—the shape of the cowl.'
    ],
    sheetNotes: [
      '<b>Why there is no seam.</b> Across both gluings, every flower and rhombus matches its continuation without any cut or shift—each stitch connects to its neighbours just as it does anywhere else in the strip, so the finished cowl shows no seam.',
      '<b>Two Möbius bands, one red rim.</b> The first gluing (half-twist) closes the deep blue middle into one Möbius band, while linking the upper and lower red rows into a single rim that wraps around twice. The second gluing then reunites the split pale blue edges—inheriting the same half-twist—to close the second Möbius band.'
    ],
    buildH: 'Stitch by stitch',
    stepsH: 'Click a step to jump to it',
    howSheet: 'Press <b>Play</b> to watch both gluings, or click a numbered step to jump straight to it. Drag the model to rotate it, and scroll or pinch to zoom.',
    howBuild: 'Press <b>Play</b> to watch the cowl grow in the exact order it was crocheted, or click any step to jump straight there. Pause at any time to drag and rotate the model, or scroll to zoom.',
    dragSheet: 'Drag to rotate, scroll to zoom', dragCowl: 'Drag to rotate', dragBuild: 'Pause, then drag to rotate',
    lgKnot: 'a knot', lgFirst: 'current yarn position (bunch 1 starts here)', lgEnd: 'knot where the step closes',
    lgYarn: 'yarn arriving from the previous step', lgRed: 'one bobble petal (three trebles)', lgBlue: 'one jasmine bunch (long loops)',
    lgNum: 'middle: bunch order within one step; right: step order',
    stepH: 'How one step works',
    stepP: 'Both stitches share the same move: pull up several bunches from different knots and close them together at one new knot. The first bunch always starts where the last step ended (where the working yarn sits). Unlike an ordinary bobble, whose stitches all start in one spot, fanning in from different knots lets each step reach back to earlier knots—locking every new flower into its neighbours as it grows, with no sewing afterward. On the red rim, we occasionally slip stitch back along a petal to position the yarn for the next step.',
    stepCap0: 'Ordinary bobble: all three stitches start from the same knot.',
    stepCap1: 'One step here: bunches start at different knots and close at one. Bunch 1 starts where the yarn already sits.',
    stepCap2: 'Three steps in a row: each bright bunch starts where the previous step closed, keeping the yarn continuous, while the dim bunches reach back to earlier knots.',
    stJH: 'Jasmine stitch', stBH: 'Bobble stitch',
    stJP: 'The blue flowers use jasmine stitch. Pulling several long loops from one spot creates a puffy <i>bunch</i>—each bunch acts like one short segment of the pattern, forming either a petal or an outer link between petals. In each step, we pull up one or two bunches and draw the yarn through all loops at once to close them into a knot. Long loops keep the petals airy and leave lacy holes between them.',
    stBP: 'The red rim uses bobble stitch. Each petal consists of three unfinished trebles—each stopping with its last loop on the hook—closed together at once into one firm, rounded petal. At a flower\'s centre, a single step can close up to four petals together. The red yarn is just as thick as the blue, but the bobble packs it tight, so the petals stay small and dense.',
    buildIntro: 'We crochet the cowl band by band: first the deep-blue Möbius band (8 flowers), then the red rim (32 five-petal flowers), and finally the pale-blue band (16 flowers) woven through the centre. Here are the two stitches behind the 3D build below.',
    loading: 'Loading model…',
    loadFail: 'Could not load the model.',
    step0: 'First band (8 flowers)', step1: 'The five-petal red rim', step2: 'Centre flowers 1–8',
    step3: 'Flower 9 threads through', step4: 'Centre flowers 10–16', step5: 'Finished',
    play: 'Play', pause: 'Pause', replay: 'Replay',
    hint: 'Drag to rotate it yourself; scroll or pinch to zoom.',
    tFollow: 'camera follows', tSurf: 'faint surface', tDbl: 'self-intersection', tSpin: 'turn slowly',
    view: 'View', vOblique: 'oblique', vTop: 'top', vSide: 'side',
    photosH: 'Photographs',
    cap1: 'Laid flat, the cowl clearly shows its single red rim wrapping around twice.',
    cap2: 'Pressed flat, it naturally settles into a rounded triangle.',
    cap3: 'When worn, the rhombi lean effortlessly so the cowl hugs the neck.',
    mathH: 'The mathematics',
    flwH: 'Follow along',
    flwIntro: 'Follow the actual crochet order step by step on the flat pattern. Pause or jump to any flower at any time.',
    flwGo: 'Go to',
    FLW: {
      flower: [function (n) { return 'First band, flower ' + n; }, function (n) { return 'Red rim, flower ' + n; }, function (n) { return 'Centre, flower ' + n; }],
      of: function (i, n) { return 'step ' + i + '/' + n; },
      step: function (i, n) { return i + ' / ' + n; },
      start: 'Start here.', joinRed: 'Join the red yarn.', joinBlue: 'Join the blue yarn again.',
      slip: 'Slip stitch back to the centre along the bobble petal just made.',
      jasmine: function (legs, end, join) {
        var at = { centre: 'centre', tip: 'petal tip', corner: 'corner' };
        var ats = { centre: 'centres', tip: 'petal tips', corner: 'corners' };
        var j = join ? ', into the stitch made earlier' : '';
        if (legs.length === 2 && legs[0].from === legs[1].from && legs[0].kind === legs[1].kind)
          return 'Jasmine stitch: pull up ' + (legs[0].kind === 'star' ? 'a petal loop' : 'an outline loop') + ' from each of two ' + ats[legs[0].from] + ', and close them together at the ' + at[end] + j + '.';
        var l = legs.map(function (x) { return (x.kind === 'star' ? 'a petal loop' : 'an outline loop') + ' from the ' + at[x.from]; });
        var list = l.length === 1 ? l[0] : l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1];
        return 'Jasmine stitch: pull up ' + list + ', and close ' + (l.length === 1 ? 'it' : 'them together') + ' at the ' + at[end] + j + '.';
      },
      bobble: function (legs, end, join) {
        var n = legs.length, j = join ? ', into the stitch made earlier' : '';
        if (end === 'centre') return n === 1 ? 'Bobble: from the corner, work a petal of three unfinished trebles and close it at the centre' + j + '.'
          : 'Bobble: from each of ' + n + ' corners, work a petal of three unfinished trebles, and close all ' + n + ' together at the centre' + j + '.';
        return n === 1 ? 'Bobble: from the centre, work a petal of three unfinished trebles out to the corner and close it there' + j + '.'
          : 'Bobble: from each of ' + (n === 2 ? 'two' : n) + ' centres, work a petal of three unfinished trebles, and close ' + (n === 2 ? 'both' : 'all ' + n) + ' together at the corner' + j + '.';
      }
    },
    mIntro: 'This cowl is a Klein bottle—a surface with no edge and only one side. To see what that means, let\'s start with a simple strip of ribbon.',
    m1H: 'One side, one edge',
    m1P: 'Join a ribbon\'s ends straight, and you get a ring with two sides (inside and outside) and two edges. Give one end a half-twist first, and you get a <b>Möbius band</b>. Follow the ant on the right: after one lap it returns to the same spot upside down, needing a second lap to come back right-side up—so the band has only <b>one side</b>. Its red rim is also just <b>one edge</b>, wrapping around twice before closing.',
    m1capA: 'Joined straight: two sides and two edges.', m1capB: 'Joined with a half-twist: one side and one edge.',
    mLH: 'The lace is a surface too',
    mLP: 'The cowl is mostly lacy holes, while the bands above are solid—so how does a net still count as a Möbius band? Every hole is ringed all the way around by stitches. Click the button to patch them: because each patch sits entirely inside existing stitches, it adds neither a new outer edge nor a new side. The lace already determines the surface\'s topology; patching simply makes the shape easier to see, so we draw the bands solid below.',
    mLcap: 'A close-up of the flat pattern. Every hole is ringed by a closed loop of stitches, so a patch seals it cleanly.',
    mLfill: 'Patch the holes', mLopen: 'Show the lace',
    m2H: 'Two Möbius bands make a Klein bottle',
    m2P: 'Since a Möbius band has just one edge—a single closed loop—we can sew two Möbius bands together edge to edge. With every edge sealed up, the surface has <b>no edge at all</b> and still only <b>one side</b>: a <b>Klein bottle</b>. In our cowl, the deep blue and pale blue flowers form the two bands, and the red bobble flowers run along their shared edge—which is why the red rim wraps around twice.',
    m2cap: 'Apart, each piece is a Möbius band (red edge, white or grey midline). Together, they form the cowl and their midlines merge into one white circle; toggle the slice to see the figure-eight cross-section.',
    mJoin: 'Put them together', mPull: 'Pull them apart', mCut: 'cut away a slice to reveal the figure-eight cross-section',
    mStateM: 'Two Möbius bands', mStateK: 'One Klein bottle', mJoining: 'Joining along the red edge…', mPulling: 'Pulling apart…',
    m3H: 'Why it passes through itself',
    m3P: 'In three-dimensional space, a Klein bottle cannot avoid passing through itself—much like two crossing roads on flat paper need a third dimension for an overpass, a Klein bottle would need a fourth dimension to step aside. Here, the two Möbius bands pass through each other along <b>one circle</b> (the white ring above), which is each band\'s midline—in crochet, <a href="#build" data-seg-jump="3">the step where flower 9 threads through two petals of the first band</a>. Going once around the cowl rotates the figure-eight cross-section by a half-turn; this symmetric form is the <b>figure-eight immersion</b> of the Klein bottle (an <i>immersion</i> sits smoothly in 3D without creases, while allowing self-intersections).',
    m4H: 'Why it stretches',
    m4P: 'Unlike knitting, crochet stitches barely stretch: each yarn bunch keeps a fixed length. The stretch comes from geometry. Every tile is a rhombus or square—like a hinged frame of four rigid sticks, it can lean while its opposite sides stay parallel. Neighbouring tiles share those parallel edges, so they swing together in “chains”. Even with the eight large openings (missing crosses of four bunches) staying closed and the pattern gluing seamlessly into a cowl, over twenty independent flexing modes (degrees of freedom) remain—far richer than woven cloth, whose threads run in only two directions instead of four. Pulled to its limit, the rhombi flatten into line segments: the outer circumference grows by at most ~17%, while the height drops to about a sixth. Because that flatter cross-section leaves far more room inside, the neck opening in the simplified model below can nearly double—letting the cowl fit snugly yet give easily when pulled.',
    m4cap: 'Flat pattern (with glued neighbours shown faintly) and simplified 3D model whose circumference and height follow in real time. Drag the sliders to widen or lean the pattern, or click any bunch to lean just its chain—the rest adjust automatically so every large opening stays closed and every edge keeps its length.',
    shWide: 'widen the opening', shInfo: function (d, d0, dm) { return 'Inner opening of the model: ' + Math.round(100 * d / d0) + '% of its natural size (widest: ' + Math.round(100 * dm / d0) + '%)'; },
    shLean: 'lean the pattern', shOne: 'lean selected chain', shSway: 'let all chains sway', shReset: 'reset',
    deeperH: 'Going further',
    math: [
      '<b>More on the self-intersection.</b> Where the surface crosses itself, two separate loops on the abstract Klein bottle <i>K</i> land on the same white circle—its two <i>preimages</i>. Here each is the midline of a Möbius band, so both are <i>one-sided curves</i> (reversing orientation) and neither can shrink to a point (neither is <i>contractible</i>). In the classic glass-bottle version, by contrast, one preimage circles a flat patch (bounds a disk) on the wall and shrinks away. In the first homology group <i>H</i><sub>1</sub>(<i>K</i>; ℤ) ≅ ℤ ⊕ ℤ/2 (which tracks independent loops on <i>K</i>), the two midlines <i>x</i>, <i>y</i> satisfy 2<i>x</i> = 2<i>y</i> = [rim], matching the rim\'s two laps around either band.',
      '<b>The fabric is a 1-skeleton.</b> Topologists build a surface like a wireframe tent (a <i>CW decomposition</i>): points (<i>vertices</i>) joined by lines (<i>edges</i>, forming the <i>1-skeleton</i>), with flat faces (<i>2-cells</i>) filling the gaps. Here the knots are vertices, the yarn bunches are edges, and the 2-cells stay open for the eye to fill in. Every mesh on a Klein bottle has Euler characteristic <i>V</i> − <i>E</i> + <i>F</i> = 0. In the full pattern of equal-sided rhombi and squares, 384 vertices, 768 bunches, and 384 faces give 384 − 768 + 384 = 0, with <i>V</i> = <i>F</i> as in every four-sided tiling (<i>quadrangulation</i>) of a Klein bottle. For easier crocheting, we omit eight crosses of four bunches (each inside a 2 × 2 block of squares, though they could in principle be added), leaving 376 vertices, 736 bunches, and 360 openings—still <i>V</i> − <i>E</i> + <i>F</i> = 0. Divided across the eight repeats around the cowl, each unit has 47 vertices, 92 bunches, and 45 openings (47 − 92 + 45 = 0).',
      '<b>No seam (mathematically).</b> Tile an infinite plane with our pattern so it repeats under two moves: a vertical shift (<i>translation</i>) and a horizontal shift with a vertical flip, like footprints in snow (<i>glide reflection</i>). Identifying points linked by these moves—taking the plane modulo the group Γ they generate—folds the plane into the Klein bottle <i>K</i>. Having no holes to snag a loop (<i>simply connected</i>), the plane is the <i>universal cover</i> of <i>K</i>, with Γ ≅ π<sub>1</sub>(<i>K</i>) as its group of <i>deck transformations</i>. Both generators are exact symmetries of the tessellation, so the pattern passes down to the cowl undisturbed, leaving no seam. The motif repeats eight times around the loop.',
      '<b>Order and symmetry.</b> Shifting every flower one step along the cowl is a symmetry of the pattern that sends flower 8 straight to flower 9—so the sixteen centre flowers form a single row wrapping twice around the cowl. Crocheting breaks this symmetry: flowers 1–8 are worked openly, flowers 9–16 thread through the first band, and the red rim must have a first flower and a last. Yet once finished, every trace of that order vanishes.',
      '<b>Chains, ribbons, train tracks.</b> The chains in “Why it stretches” have a rich history. In rhombic tilings they are <i>de Bruijn ribbons</i>: in his grid method for Penrose tilings [1], each ribbon corresponds (is <i>dual</i>) to one line of a grid. Kenyon and Schlenker [2] call them <i>train tracks</i>, showing that all ways to draw a four-sided planar graph with rhombus faces come from picking one tilt angle per track. Our cowl adds two constraints—the eight octagonal openings must close, and glide-reflected copies tilt oppositely—fixing 15 of the 38 track angles and leaving 23 free (the twenty-plus flexing modes above). Ordinary woven cloth is the two-direction case Chebyshev studied in his 1878 lecture on cutting clothes [3] to explain how flat fabric drapes around curved bodies; Ghys [4] retells the story in modern terms.',
      '<span class="refs">[1] N. G. de Bruijn, Algebraic theory of Penrose\'s non-periodic tilings of the plane, <a href="https://doi.org/10.1016/1385-7258(81)90016-0">I</a>, <a href="https://doi.org/10.1016/1385-7258(81)90017-2">II</a>. <i>Indag. Math. (Proc.)</i> 84 [= 43] (1981), 39–52, 53–66.<br>[2] R. Kenyon, J.-M. Schlenker, <a href="https://doi.org/10.1090/S0002-9947-04-03545-7">Rhombic embeddings of planar quad-graphs</a>. <i>Trans. Amer. Math. Soc.</i> 357 (2005), 3443–3458.<br>[3] P. L. Chebyshev, Sur la coupe des vêtements. <i>Assoc. franç. pour l\'avancement des sciences, Congrès de Paris</i> (1878), 154–155.<br>[4] É. Ghys, <a href="https://doi.org/10.4171/LEM/57-1-8">Sur la coupe des vêtements : variation autour d\'un thème de Tchebychev</a>. <i>L\'Enseignement Math.</i> 57 (2011), 165–208.</span>',
    ],
    footer: 'Tidings of Blossoms over the Glacier · 冰河花信 · 2026',
    legal: '© 2026 Zhuo Chen. All rights reserved. Please ask before reusing the photos, renders or pattern. This page counts visits anonymously and uses no cookies.',
    band: 'band',
    count: function (n, turn) { return '  (' + n + ' of 32 · turn ' + turn + ')'; },
    CAP: [
      'Eight 8-petal flowers in jasmine stitch close with a half-twist into the first Möbius band.',
      'Along its single boundary we add 32 bobble-stitch five-petal flowers—one loop that wraps around twice before closing.',
      'Sixteen pale-blue flowers fill the centre to form the second Möbius band. Flowers 1–8 are crocheted normally.',
      'Flower 9 is crocheted right through two facing petals of the first band, then joined to flowers 1 and 8—closing the second Möbius band and creating the self-intersection.',
      'Flowers 10–16 weave through the first band the same way.',
      'The finished cowl is a seamless figure-eight Klein bottle whose pattern repeats eight times.'
    ],
    SUBS: [
      'We begin with a single 8-petal flower in jasmine stitch.',
      'We build each flower petal by petal: one bunch from the centre, then an outline bunch to the next tip.',
      'Flower by flower, eight flowers form a loop around the cowl…',
      '…and close with a half-twist to form the first Möbius band.',
      'Next, we crochet the red rim in bobble stitch.',
      'A Möbius band has only one edge. The red flowers follow it once around the cowl…',
      '…and then a second time before the loop closes.',
      'This single red loop takes two rounds to close, becoming the shared boundary between the two bands.',
      'Now we fill the centre with two rows of pale-blue flowers.',
      'First we crochet flowers 1 to 8 side by side.',
      'Flower 9 is where the two Möbius bands meet.',
      'We crochet it through two petals of the first band (gold), one from each neighbouring flower.',
      'Then we join it to the outer corners of flowers 1 and 8.',
      'This closes the second Möbius band, and the two bands now pass through each other.',
      'We crochet flowers 10 to 16 the same way, weaving each one through the first band.',
      'The result is a Klein bottle: two Möbius bands joined along one red rim, with no visible seam.'
    ]
  },
  zh: {
    docTitle: '冰河花信',
    title: '冰河花信',
    altTitle: 'Tidings of Blossoms over the Glacier',
    switchTo: 'English',
    lede: '这条钩针围脖是一个 8 字形克莱因瓶：由两条冰蓝色的莫比乌斯带沿着一圈蔓越莓红的边界拼合而成。',
    meta: '腈纶线，4 mm 钩针 · 2026',
    heroAlt: '放在灰布上的钩针围脖，内部塞了填充物来撑起立体形状',
    navPiece: '实拍照片', morePhotos: '实拍照片', navSheet: '展开来看', navBuild: '一针一针', navMath: '数学原理',
    kicker: '钩针 · 克莱因瓶',
    renderCap: '三维渲染',
    turnRim: '红边绕了两圈', turnDeep: '八朵花组成的莫比乌斯带', turnPale: '十六朵花组成的莫比乌斯带',
    vPlay: '播放', vPause: '暂停',
    lensBuild: '视角二 · 按钩织顺序',
    lensSheet: '视角一 · 整体形状',
    sheetH: '展开来看',
    sheetIntro: '在细看针法之前，我们先整体看看它的形状。把围脖剪开铺平，花纹是一张平面图——由边长相等的菱形和正方形拼成的平面镶嵌，每条边对应一束针。经过两次粘合，它就重新合拢成这条围脖。',
    sStep0: '平铺展开', sStep1: '拧转半圈，两端相接', sStep2: '上下两边相接',
    SCAP: [
      '深蓝花带在正中，两排红花分列两侧，浅蓝花带分成上下两半落在边缘。边外淡色部分示意粘合后的衔接效果；两条虚线之间就是一整条围脖，虚线外是同一段花纹上下颠倒后的重复。',
      '我们把一端绕长轴拧转半圈，与另一端相接。原本在虚线外上下颠倒的花纹正好和另一端无缝对齐，整条带变成了一条莫比乌斯带。',
      '接着把上边缘卷过来与下边缘相接，浅蓝花带的两半合为一体。花纹跨过接缝延续下去，曲面也随之穿过自己——这就是围脖的形状。'
    ],
    sheetNotes: [
      '<b>为什么看不出接缝。</b>两次粘合时，接缝两侧的花朵和菱形都能完全对上，没有截断也没有错位——每处拼接都和带子其他地方一模一样，因此成品上看不出接缝。',
      '<b>两条莫比乌斯带与一圈红边。</b>第一次带半圈拧转的粘合，既把正中的深蓝花合拢成第一条莫比乌斯带，又把上下两排红花首尾连成一条绕围脖两圈的红边。第二次粘合把上下边缘的浅蓝花重新拼合，顺带继承了刚才的半圈拧转，于是闭合出第二条莫比乌斯带。'
    ],
    buildH: '一针针钩出来',
    stepsH: '点击任意步骤即可跳转',
    howSheet: '点击<b>播放</b>观看两次粘合的过程，或点击编号直接跳转。拖动模型可以旋转视角，用滚轮或双指可以缩放。',
    howBuild: '点击<b>播放</b>，按实际钩织顺序看围脖一步步成型，也可以点击任意步骤直接跳转。随时可以暂停，暂停后可拖动模型旋转、滚轮缩放。',
    dragSheet: '拖动旋转，滚轮缩放', dragCowl: '拖动旋转', dragBuild: '暂停后可拖动旋转',
    lgKnot: '结', lgFirst: '当前线所在的结（第一束起点）', lgEnd: '这一步收口的结',
    lgYarn: '从上一步连过来的线', lgRed: '一片枣形针花瓣（三针长针）', lgBlue: '一束茉莉花针（长线圈）',
    lgNum: '中图：单步内针束顺序；右图：步骤序号',
    stepH: '每一步是怎么钩的',
    stepP: '两种针法都用同一个动作：从几个不同的结分别拉出一束针，在同一个新结上收口；第一束总是从上一步结束的结出发（工作线正好停在那里）。普通的枣形针把几针起在同一处，而这里把起点分散到不同的结上——每一步都能回头连上之前钩好的结，让新花一边生长、一边就和周围的花织成一体，不用事后再拼缝。钩红边时，偶尔需要沿刚钩完的花瓣引拔回去，把线带回下一步的起点。',
    stepCap0: '普通枣形针：三针都起在同一个结。',
    stepCap1: '这里的每一步：几束针从不同的结出发，收在同一个结；第 1 束从当前线所在的结出发。',
    stepCap2: '连续三步示意：每一步亮色的一束都从上一步收口的结出发，让毛线一路不断；暗色的一束则连回更早钩好的结。',
    stJH: '茉莉花针', stBH: '枣形针',
    stJP: '蓝色的花朵用茉莉花针钩织。在同一个位置反复拉出几股长线圈，就凑成蓬松的“一<i>束</i>针”——它像花纹里的一条小线段，有的从花心伸出做成花瓣，有的连在花瓣外围勾出轮廓。每一步拉起一两束长线圈，绕线一次穿过全部线圈收成一个结。因为线圈拉得长，花瓣轻盈蓬松，花瓣间的空隙自然成了镂空花纹。',
    stBP: '红色的边界用枣形针钩织。每片红花瓣都先钩三针未完成的长针（每针把最后一圈留在钩针上），最后一次绕线穿过全部线圈，收成一片圆润结实的花瓣。在花心处，一步最多能同时收合四片花瓣。红线其实和蓝线一样粗，但枣形针把线收得很紧，所以花瓣小巧密实。',
    buildIntro: '实际钩织时，我们按带分段完成：先钩深蓝色的第一条莫比乌斯带（8 朵花），再钩红色五瓣花边（32 朵），最后在中间钩出浅蓝色的第二条莫比乌斯带（16 朵）。先看这两种针法，再看下面的 3D 生长过程。',
    loading: '模型加载中…',
    loadFail: '模型加载失败。',
    step0: '第一条带（8 朵花）', step1: '五瓣花红边', step2: '中间第 1–8 朵',
    step3: '第 9 朵穿过花带', step4: '中间第 10–16 朵', step5: '完成',
    play: '播放', pause: '暂停', replay: '重播',
    hint: '现在可以自己拖动模型旋转，用滚轮或双指缩放。',
    tFollow: '镜头跟随', tSurf: '半透明曲面', tDbl: '自交线', tSpin: '缓慢旋转',
    view: '视角', vOblique: '斜角', vTop: '俯视', vSide: '侧视',
    photosH: '实拍照片',
    cap1: '平放时，可以清楚看到红色边界在围脖上绕了两圈。',
    cap2: '压平后，它会自然叠成一个圆角三角形。',
    cap3: '戴上后，菱形网格会顺势倾斜变形，自然贴合颈部。',
    mathH: '数学原理',
    flwH: '跟着一步步钩',
    flwIntro: '在平面花纹上按实际钩织顺序逐步演示，随时可以暂停或跳到任意一朵花。',
    flwGo: '跳转至',
    FLW: {
      flower: [function (n) { return '第一条带 第 ' + n + ' 朵'; }, function (n) { return '红边 第 ' + n + ' 朵'; }, function (n) { return '中间 第 ' + n + ' 朵'; }],
      of: function (i, n) { return '第 ' + i + ' / ' + n + ' 步'; },
      step: function (i, n) { return i + ' / ' + n; },
      start: '从这里起针。', joinRed: '接上红线。', joinBlue: '重新接上蓝线。',
      slip: '先沿刚钩完的枣形针花瓣引拔回花心。',
      jasmine: function (legs, end, join) {
        var at = { centre: '花心', tip: '花瓣尖', corner: '外角' }, j = join ? '（接入之前钩好的针眼）' : '';
        if (legs.length === 2 && legs[0].from === legs[1].from && legs[0].kind === legs[1].kind)
          return '茉莉花针：从两个' + at[legs[0].from] + '各拉起一' + (legs[0].kind === 'star' ? '片花瓣' : '段轮廓') + '，一起收在' + at[end] + j + '。';
        var l = legs.map(function (x) { return '从' + at[x.from] + '拉起一' + (x.kind === 'star' ? '片花瓣' : '段轮廓'); });
        var body = l.length === 2 ? l[0] + '，再' + l[1] : l.join('，');
        return '茉莉花针：' + body + '，' + (l.length === 1 ? '收在' : '一起收在') + at[end] + j + '。';
      },
      bobble: function (legs, end, join) {
        var n = legs.length, j = join ? '（接入之前钩好的针眼）' : '';
        if (end === 'centre') return n === 1 ? '枣形针：从外角钩一片花瓣（三针未完成的长针），收在花心' + j + '。'
          : '枣形针：从 ' + n + ' 个外角各钩一片花瓣（每片三针未完成的长针），在花心一起收口' + j + '。';
        return n === 1 ? '枣形针：从花心向外钩一片花瓣（三针未完成的长针），收在外角' + j + '。'
          : '枣形针：从 ' + n + ' 个花心各钩一片花瓣（每片三针未完成的长针），在外角一起收口' + j + '。';
      }
    },
    mIntro: '这条围脖是一个克莱因瓶——一种没有边界、只有一个面的曲面。为了看清这是怎么回事，我们先从一条简单的丝带说起。',
    m1H: '一个面，一条边',
    m1P: '把一条丝带的两端直接接上，得到的是有里外两面、上下两边的普通圆环；如果先拧转半圈再接，就成了<b>莫比乌斯带</b>。看旁边的蚂蚁：走一圈回到原处时已经头朝下站到了反面，再走一圈才正面回到起点——所以它只有<b>一个面</b>。它的红色边缘也只有<b>一条边</b>，要绕两圈才会闭合。',
    m1capA: '直接相接：有两个面、两条边。', m1capB: '拧转半圈再接：只有一个面、一条边。',
    mLH: '镂空的带子也可以看作曲面',
    mLP: '围脖满是镂空网眼，上面的莫比乌斯带却是实心的——镂空的带子怎么也算莫比乌斯带？看旁边的局部图：每个孔洞四周都被针脚围成闭环。点一下按钮把洞补上——每块补丁都严密嵌在原有针脚里，既不会多出新的外边界，也不会增加新的面。可见有几个面、几条边，镂空网格本身就已经决定了；补上孔洞只是方便看清，所以接下来的图都画成实心。',
    mLcap: '平面花纹的局部放大：每个孔洞都被一圈针脚完整围住，补丁正好可以严密盖上。',
    mLfill: '补上孔洞', mLopen: '恢复镂空',
    m2H: '两条莫比乌斯带拼成一个克莱因瓶',
    m2P: '因为莫比乌斯带只有一条闭环边界，我们可以把两条莫比乌斯带沿着这条边逐段缝合起来。所有的边都缝上了，得到的曲面便<b>没有边界</b>，却依然只有<b>一个面</b>——这就是<b>克莱因瓶</b>。围脖的深蓝花和浅蓝花正是这两条带，红色枣形针花朵则沿着它们共有的边界排开，所以这圈红边要绕围脖两圈才闭合。',
    m2cap: '分开时各自都是一条莫比乌斯带（红线为边，白、灰线为各自的中心线）；合拢后成为围脖的形状，两条中心线重合为同一个白圈。勾选切开一小段，即可看到 8 字形截面。',
    mJoin: '合起来', mPull: '分开', mCut: '切开一小段，查看 8 字形截面',
    mStateM: '两条莫比乌斯带', mStateK: '一个克莱因瓶', mJoining: '正在沿红边拼合……', mPulling: '正在分开……',
    m3H: '为什么会穿过自己',
    m3P: '在三维空间里，克莱因瓶无法避免穿过自己——就像二维纸面上两条交叉的公路需要第三维架起立交桥，克莱因瓶也需要第四维才能错开。在这条围脖上，两条带沿着<b>同一个圆</b>（上图的白圈，即各自的中心线）相互穿过；落到钩织上，就是<a href="#build" data-seg-jump="3">第 9 朵花穿过第一条带两片花瓣的那一步</a>。绕围脖一圈，8 字形横截面平滑旋转半圈；这种对称形态称为克莱因瓶的<b>8 字形浸入</b>（figure-eight immersion；“浸入”指曲面在三维空间里处处平滑、没有折痕，但允许自交）。',
    m4H: '为什么有弹性',
    m4P: '与棒针不同，钩针针目本身几乎没有弹性，每束针长度基本固定；围脖能撑大，靠的是几何结构。花纹的每个网格都是菱形或正方形，就像四根铰链木条连成的框：边长不变照样能倾斜，且对边始终保持平行。相邻网格共享平行边，便串成联动偏转的“链”。即便要让省去四束针十字留出的八个大孔保持闭合、整片也能无缝粘合成围脖，依然剩下二十多种独立的变形方式（自由度）——普通梭织布只有经纬两个方向，这里却有四个方向。拉到极限时，菱形压平成线段，周长最多增加约 17%，高度缩至约六分之一；横截面变扁后不再挤占内圈空间，简易模型的内径因此几乎能翻倍。正因如此，围脖戴着服帖，一拉又很有余量。',
    m4cap: '展平花纹（四周淡色为相邻粘合部分）与同步联动的简易 3D 模型。拖动滑块可撑大开口或让整片倾斜，点击任意一束针还能选中并单独偏转它所在的链——其余的链会自动协调，保证大孔闭合、每条边长度不变。',
    shWide: '撑大开口', shInfo: function (d, d0, dm) { return '模型内径：自然大小的 ' + Math.round(100 * d / d0) + '%（最大 ' + Math.round(100 * dm / d0) + '%）'; },
    shLean: '整片倾斜', shOne: '倾斜所选链', shSway: '让所有链自由摆动', shReset: '复原',
    deeperH: '再深入一点',
    math: [
      '<b>再看自交线。</b>曲面自交的白圈，对应抽象克莱因瓶 <i>K</i> 上两条不同的圈（它的两个“原像”）。这里两个原像分别是两条莫比乌斯带的中心线，因此都是会翻转左右方向的单侧曲线，且都无法在曲面上缩成一点（均不可缩）；相比之下，在常见的玻璃瓶造型里，其中一个原像只是在瓶壁上围出一块圆盘，可以缩去。在记录独立回路的第一同调群 <i>H</i><sub>1</sub>(<i>K</i>; ℤ) ≅ ℤ ⊕ ℤ/2 中，记两条中心线为 <i>x</i>、<i>y</i>，则 2<i>x</i> = 2<i>y</i> = [红色边界]，正好对应红边绕任一条带两圈的事实。',
      '<b>织物就是 1-骨架。</b>拓扑学常像搭帐篷骨架一样构造曲面（CW 剖分）：点（顶点）与线（边）组成 1-骨架，再把面片（2-胞腔）铺进空隙。这里针束相接的结是顶点，每束针是边，2-胞腔则保持镂空，留给观者用眼睛补全。克莱因瓶上任意网格都满足欧拉示性数 <i>V</i> − <i>E</i> + <i>F</i> = 0。完整花纹是等边菱形与正方形组成的四边形剖分，有 384 个顶点、768 束针、384 个面，满足 <i>V</i> − <i>E</i> + <i>F</i> = 0 且 <i>V</i> = <i>F</i>。为便于钩织，实物省去了八个“田”字正中的十字（每处四束针，原则上也能钩上），最终有 376 个顶点、736 束针、360 个空洞，依然有 <i>V</i> − <i>E</i> + <i>F</i> = 0。花纹绕围脖重复八次，每个重复单元正好占 47 个顶点、92 束针和 45 个空洞（47 − 92 + 45 = 0）。',
      '<b>看不出接缝（数学视角）。</b>把花纹铺满无限大的平面，使它在两种操作下与自身重合：竖直平移，以及像雪地交替脚印一样的水平移动加翻转（滑移反射）。把经这两种操作互相到达的点视作同一点——即平面模去它们生成的群 Γ 得到的商空间——便卷成了克莱因瓶 <i>K</i>。由于平面没有孔洞、任何闭环都能缩成一点（单连通），它是 <i>K</i> 的万有覆叠空间，Γ ≅ π<sub>1</sub>(<i>K</i>) 为其覆叠变换群。两个生成元本身就是镶嵌的对称变换，因此花纹能完整传递到围脖上，粘合处不留接缝；整圈共重复八次。',
      '<b>顺序与对称。</b>把每朵花沿围脖挪动一格，是花纹自身的对称；这一移动把第 8 朵正好送到第 9 朵的位置，说明中间十六朵浅蓝花其实是同一排花绕围脖走了两圈。钩织时不得不打破这种对称：第 1–8 朵照常钩，第 9–16 朵要穿过第一条带，红边也有第一朵和最后一朵之分。但成品完成后，制作顺序的痕迹消失得无影无踪。',
      '<b>链、带与“火车轨道”。</b>前文“为什么有弹性”里的链在数学上早有名字。在菱形镶嵌中，它们是 de Bruijn 带（ribbon）：在他用网格构造彭罗斯镶嵌的方法里 [1]，每条带都与网格中的一条直线一一对应（互为对偶）。Kenyon 和 Schlenker [2] 称它们为火车轨道（train track），并证明：把各面均为四边形的平面图画成全菱形图形，所有画法都由“为每条轨道选定一个倾角”唯一决定。围脖还多了两条约束——八个八边形大孔必须闭合，经滑移反射粘合的镜像部分反向偏转——这固定了 38 个转角中的 15 个，余下 23 个自由变化（即前文二十多种变形方式）。梭织布是只有两个方向的特例，切比雪夫在 1878 年关于“衣服裁剪”的演讲中研究过它如何贴合人体曲面 [3]；Ghys [4] 用现代数学语言重述了这段故事。',
      '<span class="refs">[1] N. G. de Bruijn, Algebraic theory of Penrose\'s non-periodic tilings of the plane, <a href="https://doi.org/10.1016/1385-7258(81)90016-0">I</a>, <a href="https://doi.org/10.1016/1385-7258(81)90017-2">II</a>. <i>Indag. Math. (Proc.)</i> 84 [= 43] (1981), 39–52, 53–66.<br>[2] R. Kenyon, J.-M. Schlenker, <a href="https://doi.org/10.1090/S0002-9947-04-03545-7">Rhombic embeddings of planar quad-graphs</a>. <i>Trans. Amer. Math. Soc.</i> 357 (2005), 3443–3458.<br>[3] P. L. Chebyshev, Sur la coupe des vêtements. <i>Assoc. franç. pour l\'avancement des sciences, Congrès de Paris</i> (1878), 154–155.<br>[4] É. Ghys, <a href="https://doi.org/10.4171/LEM/57-1-8">Sur la coupe des vêtements : variation autour d\'un thème de Tchebychev</a>. <i>L\'Enseignement Math.</i> 57 (2011), 165–208.</span>',
    ],
    footer: '冰河花信 · Tidings of Blossoms over the Glacier · 2026',
    legal: '© 2026 Zhuo Chen 保留所有权利。如需使用照片、渲染图或花纹，请先征得同意。本页匿名统计访问次数，不使用 cookie。',
    band: '第一条带',
    count: function (n, turn) { return '（' + n + ' / 32 · 第 ' + turn + ' 圈）'; },
    CAP: [
      '八朵茉莉花针八瓣花拧转半圈首尾相连，组成第一条莫比乌斯带。',
      '沿它唯一的边界用枣形针钩出 32 朵五瓣花——这一圈红边要绕围脖两周才闭合。',
      '中间填入 16 朵浅蓝花，构成第二条莫比乌斯带；第 1–8 朵照常钩出。',
      '第 9 朵穿过第一条带上两片相对的花瓣来钩，再与第 1、8 朵相连，由此闭合第二条莫比乌斯带并形成自交线。',
      '第 10–16 朵同样穿过第一条带依次钩织。',
      '成品是一个看不出接缝的 8 字形克莱因瓶，花纹绕围脖重复八次。'
    ],
    SUBS: [
      '我们从第一朵茉莉花针八瓣花开始。',
      '每朵花逐瓣钩织：先从花心拉出一片花瓣，再沿外轮廓连到下一片花瓣尖。',
      '一朵接一朵，八朵花围成一圈……',
      '……拧转半圈首尾相接，形成第一条莫比乌斯带。',
      '接下来，我们用枣形针钩出红色边界。',
      '莫比乌斯带只有一条边界。红花沿着边界先绕围脖一圈……',
      '……再绕第二圈，才最终闭合。',
      '这一整圈红边绕围脖两周才闭合，成为两条花带共有的边界。',
      '现在，我们在中间填入两排浅蓝八瓣花。',
      '先依次钩出第 1 到 8 朵，一朵挨着一朵。',
      '第 9 朵正是两条莫比乌斯带交汇的地方。',
      '我们让它穿过第一条带上的两片金色花瓣（相邻两朵花各一片）。',
      '再将它与第 1 朵、第 8 朵的外角相连。',
      '这一步闭合了第二条莫比乌斯带，两条带由此相互穿过。',
      '第 10 到 16 朵依样钩织，每一朵都穿过第一条带。',
      '这就是一个克莱因瓶：两条莫比乌斯带沿一圈红边连在一起，看不出接缝。'
    ]
  }
};
