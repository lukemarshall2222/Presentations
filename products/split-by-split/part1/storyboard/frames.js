/* Storyboard data for "Ask, Split, Repeat": one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when left out) · b: outline beat ids (OUTLINE.md, part 1)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   Every tree, impurity and error on screen is computed (scratchpad/dt/p1data.py): a 17-point two-class set,
   a 20-point regression set and a 12-point pruning set. DATA below is generated. The video stands alone. */
(function (G) {
  const D = G.SB_DRAW;
  const { box, pill, arr, line, frag, fragOut, card, check, cross, ring, plane, grid, dot, cells, banner, pl, col, e } = D;
  // text with subscripts: 'N_m' draws the letters after _ as a subscript (the kit's t() would print the underscore)
  const t = (x, y, s, o = {}) => {
    if (typeof s !== 'string' || !/_[A-Za-z0-9]/.test(s)) return D.t(x, y, s, o);
    const size = o.s || 18, sh = Math.round(size * 0.28);
    const parts = s.split(/_([A-Za-z0-9]+)/);
    const body = parts.map((p, i) => i % 2 ? `<tspan dy="${sh}" font-size="${Math.round(size * 0.72)}">${e(p)}</tspan>` : i ? `<tspan dy="${-sh}">${e(p) || '​'}</tspan>` : e(p)).join('');
    return `<text x="${x}" y="${y}" font-size="${size}" fill="${col(o.c)}" text-anchor="${o.a || 'start'}" font-weight="${o.w || 500}"${o.m ? ' class="mono" xml:space="preserve"' : ''}>${body}</text>`;
  };
  const fm = (x, y, s, o = {}) => t(x, y, s, { s: 20, m: 1, ...o });
  const DATA = {"cls":[[0.8,7.6,0],[1.6,6.4,0],[2.5,8.2,0],[3.1,5.9,0],[0.9,2.8,0],[1.8,1.6,0],[2.9,3.4,0],[3.4,1.1,0],[5.3,3.6,0],[6.8,2.1,0],[7.9,3.9,0],[5.0,7.8,1],[6.2,6.6,1],[7.4,8.3,1],[5.7,5.6,1],[8.4,6.9,1],[7.0,5.2,1]],"rootH":0.937,"sweep1":[[0.85,0.898,1,16],[1.25,0.857,2,15],[1.7,0.811,3,14],[2.15,0.761,4,13],[2.7,0.706,5,12],[3.0,0.643,6,11],[3.25,0.571,7,10],[4.2,0.486,8,9],[5.15,0.716,9,8],[5.5,0.631,10,7],[5.95,0.767,11,6],[6.5,0.858,12,5],[6.9,0.787,13,4],[7.2,0.873,14,3],[7.65,0.928,15,2],[8.15,0.843,16,1]],"sweep2":[[1.35,0.898,1,16],[1.85,0.857,2,15],[2.45,0.811,3,14],[3.1,0.761,4,13],[3.5,0.706,5,12],[3.75,0.643,6,11],[4.55,0.571,7,10],[5.4,0.78,8,9],[5.75,0.875,9,8],[6.15,0.83,10,7],[6.5,0.767,11,6],[6.75,0.858,12,5],[7.25,0.916,13,4],[7.7,0.873,14,3],[8.0,0.928,15,2],[8.25,0.843,16,1]],"best1":[4.2,0.486,8,9],"best2":[4.55,0.571,7,10],"sweepR2":[[2.85,0.721,1,8],[3.75,0.46,2,7],[4.55,-0.0,3,6],[5.4,0.361,4,5],[6.1,0.539,5,4],[6.75,0.667,6,3],[7.35,0.766,7,2],[8.05,0.848,8,1]],"bestR2":[4.55,-0.0,3,6],"blind":{"mis":[0.25,0.25],"gini":[0.375,0.333],"ent":[0.811,0.689]},"p1":[0.689,0.811],"curves":{"ent":[-0.0,0.122,0.211,0.286,0.353,0.414,0.469,0.52,0.567,0.61,0.65,0.687,0.722,0.754,0.784,0.811,0.837,0.86,0.881,0.901,0.918,0.934,0.948,0.96,0.971,0.98,0.987,0.993,0.997,0.999,1.0,0.999,0.997,0.993,0.987,0.98,0.971,0.96,0.948,0.934,0.918,0.901,0.881,0.86,0.837,0.811,0.784,0.754,0.722,0.687,0.65,0.61,0.567,0.52,0.469,0.414,0.353,0.286,0.211,0.122,-0.0],"gini":[0.0,0.033,0.064,0.095,0.124,0.153,0.18,0.206,0.231,0.255,0.278,0.299,0.32,0.339,0.358,0.375,0.391,0.406,0.42,0.433,0.444,0.455,0.464,0.473,0.48,0.486,0.491,0.495,0.498,0.499,0.5,0.499,0.498,0.495,0.491,0.486,0.48,0.473,0.464,0.455,0.444,0.433,0.42,0.406,0.391,0.375,0.358,0.339,0.32,0.299,0.278,0.255,0.231,0.206,0.18,0.153,0.124,0.095,0.064,0.033,0.0],"mis":[0.0,0.017,0.033,0.05,0.067,0.083,0.1,0.117,0.133,0.15,0.167,0.183,0.2,0.217,0.233,0.25,0.267,0.283,0.3,0.317,0.333,0.35,0.367,0.383,0.4,0.417,0.433,0.45,0.467,0.483,0.5,0.483,0.467,0.45,0.433,0.417,0.4,0.383,0.367,0.35,0.333,0.317,0.3,0.283,0.267,0.25,0.233,0.217,0.2,0.183,0.167,0.15,0.133,0.117,0.1,0.083,0.067,0.05,0.033,0.017,0.0]},"reg":[[0.04,0.76],[1.8,-1.38],[2.04,-1.74],[2.23,-1.21],[2.4,-1.25],[2.42,-1.37],[3.56,1.32],[3.74,2.01],[4.04,2.18],[4.43,2.24],[4.98,1.66],[5.0,2.03],[6.21,0.46],[6.34,0.52],[6.38,1.17],[6.57,0.52],[6.99,0.79],[7.18,2.71],[7.91,2.2],[7.96,2.36]],"regP":[[0.47,1.43],[0.73,1.6],[2.89,-1.37],[4.06,2.44],[4.08,2.18],[4.33,2.43],[4.79,2.7],[5.12,1.96],[5.93,2.27],[6.78,0.64],[6.97,0.84],[7.04,1.98]],"tree0.5":{"w":2.99,"E":2.028,"n":20,"lo":0,"hi":8,"L":{"w":0.92,"E":0.668,"n":6,"lo":0,"hi":2.992,"L":{"leaf":0.76,"n":1,"E":0.0,"lo":0,"hi":0.922},"R":{"leaf":-1.39,"n":5,"E":0.036,"lo":0.922,"hi":2.992}},"R":{"w":7.08,"E":0.56,"n":14,"lo":2.992,"hi":8,"L":{"leaf":1.35,"n":11,"E":0.456,"lo":2.992,"hi":7.083},"R":{"leaf":2.42,"n":3,"E":0.046,"lo":7.083,"hi":8}}},"tree0.2":{"w":2.99,"E":2.028,"n":20,"lo":0,"hi":8,"L":{"w":0.92,"E":0.668,"n":6,"lo":0,"hi":2.992,"L":{"leaf":0.76,"n":1,"E":0.0,"lo":0,"hi":0.922},"R":{"leaf":-1.39,"n":5,"E":0.036,"lo":0.922,"hi":2.992}},"R":{"w":7.08,"E":0.56,"n":14,"lo":2.992,"hi":8,"L":{"w":5.6,"E":0.456,"n":11,"lo":2.992,"hi":7.083,"L":{"leaf":1.91,"n":6,"E":0.103,"lo":2.992,"hi":5.603},"R":{"leaf":0.69,"n":5,"E":0.071,"lo":5.603,"hi":7.083}},"R":{"leaf":2.42,"n":3,"E":0.046,"lo":7.083,"hi":8}}},"tree0.05":{"w":2.99,"E":2.028,"n":20,"lo":0,"hi":8,"L":{"w":0.92,"E":0.668,"n":6,"lo":0,"hi":2.992,"L":{"leaf":0.76,"n":1,"E":0.0,"lo":0,"hi":0.922},"R":{"leaf":-1.39,"n":5,"E":0.036,"lo":0.922,"hi":2.992}},"R":{"w":7.08,"E":0.56,"n":14,"lo":2.992,"hi":8,"L":{"w":5.6,"E":0.456,"n":11,"lo":2.992,"hi":7.083,"L":{"w":3.65,"E":0.103,"n":6,"lo":2.992,"hi":5.603,"L":{"leaf":1.32,"n":1,"E":0.0,"lo":2.992,"hi":3.652},"R":{"leaf":2.03,"n":5,"E":0.04,"lo":3.652,"hi":5.603}},"R":{"w":6.36,"E":0.071,"n":5,"lo":5.603,"hi":7.083,"L":{"leaf":0.49,"n":2,"E":0.001,"lo":5.603,"hi":6.359},"R":{"w":6.47,"E":0.072,"n":3,"lo":6.359,"hi":7.083,"L":{"leaf":1.17,"n":1,"E":0.0,"lo":6.359,"hi":6.473},"R":{"leaf":0.65,"n":2,"E":0.018,"lo":6.473,"hi":7.083}}}},"R":{"leaf":2.42,"n":3,"E":0.046,"lo":7.083,"hi":8}}},"regSweep":[[0.92,2.028],[1.92,1.891],[2.13,1.582],[2.31,1.312],[2.41,0.992],[2.99,0.593],[3.65,0.826],[3.89,1.137],[4.23,1.403],[4.7,1.615],[4.99,1.716],[5.6,1.833],[6.27,1.789],[6.36,1.737],[6.47,1.749],[6.78,1.659],[7.08,1.563],[7.54,1.785],[7.94,1.9]],"regRootE":2.028,"full":{"w":2.99,"E":2.028,"n":20,"lo":0,"hi":8,"L":{"w":0.92,"E":0.668,"n":6,"lo":0,"hi":2.992,"L":{"leaf":0.76,"n":1,"E":0.0,"lo":0,"hi":0.922},"R":{"w":2.13,"E":0.036,"n":5,"lo":0.922,"hi":2.992,"L":{"w":1.92,"E":0.033,"n":2,"lo":0.922,"hi":2.133,"L":{"leaf":-1.38,"n":1,"E":0.0,"lo":0.922,"hi":1.92},"R":{"leaf":-1.74,"n":1,"E":0.0,"lo":1.92,"hi":2.133}},"R":{"leaf":-1.27,"n":3,"E":0.005,"lo":2.133,"hi":2.992}}},"R":{"w":7.08,"E":0.56,"n":14,"lo":2.992,"hi":8,"L":{"w":5.6,"E":0.456,"n":11,"lo":2.992,"hi":7.083,"L":{"w":3.65,"E":0.103,"n":6,"lo":2.992,"hi":5.603,"L":{"leaf":1.32,"n":1,"E":0.0,"lo":2.992,"hi":3.652},"R":{"w":4.7,"E":0.04,"n":5,"lo":3.652,"hi":5.603,"L":{"leaf":2.14,"n":3,"E":0.009,"lo":3.652,"hi":4.703},"R":{"w":4.99,"E":0.034,"n":2,"lo":4.703,"hi":5.603,"L":{"leaf":1.66,"n":1,"E":0.0,"lo":4.703,"hi":4.989},"R":{"leaf":2.03,"n":1,"E":0.0,"lo":4.989,"hi":5.603}}}},"R":{"w":6.36,"E":0.071,"n":5,"lo":5.603,"hi":7.083,"L":{"leaf":0.49,"n":2,"E":0.001,"lo":5.603,"hi":6.359},"R":{"w":6.47,"E":0.072,"n":3,"lo":6.359,"hi":7.083,"L":{"leaf":1.17,"n":1,"E":0.0,"lo":6.359,"hi":6.473},"R":{"leaf":0.65,"n":2,"E":0.018,"lo":6.473,"hi":7.083}}}},"R":{"w":7.54,"E":0.046,"n":3,"lo":7.083,"hi":8,"L":{"leaf":2.71,"n":1,"E":0.0,"lo":7.083,"hi":7.545},"R":{"leaf":2.28,"n":2,"E":0.007,"lo":7.545,"hi":8}}}},"pruned":{"w":2.99,"E":2.028,"n":20,"lo":0,"hi":8,"L":{"w":0.92,"E":0.668,"n":6,"lo":0,"hi":2.992,"L":{"leaf":0.76,"n":1,"E":0.0,"lo":0,"hi":0.922},"R":{"leaf":-1.39,"n":5,"E":0,"lo":0.922,"hi":2.992}},"R":{"w":7.08,"E":0.56,"n":14,"lo":2.992,"hi":8,"L":{"w":5.6,"E":0.456,"n":11,"lo":2.992,"hi":7.083,"L":{"w":3.65,"E":0.103,"n":6,"lo":2.992,"hi":5.603,"L":{"leaf":1.32,"n":1,"E":0.0,"lo":2.992,"hi":3.652},"R":{"leaf":2.03,"n":5,"E":0,"lo":3.652,"hi":5.603}},"R":{"leaf":0.69,"n":5,"E":0,"lo":5.603,"hi":7.083}},"R":{"leaf":2.42,"n":3,"E":0,"lo":7.083,"hi":8}}},"pruneLog":[{"w":1.92,"lo":0.922,"hi":2.133,"nP":0,"sub":0.0,"leaf":0.0,"prune":true},{"w":2.13,"lo":0.922,"hi":2.992,"nP":1,"sub":0.009,"leaf":0.001,"prune":true},{"w":0.92,"lo":0,"hi":2.992,"nP":3,"sub":1.153,"leaf":13.072,"prune":false},{"w":4.99,"lo":4.703,"hi":5.603,"nP":2,"sub":1.093,"leaf":0.741,"prune":true},{"w":4.7,"lo":3.652,"hi":5.603,"nP":5,"sub":0.918,"leaf":0.81,"prune":true},{"w":3.65,"lo":2.992,"hi":5.603,"nP":5,"sub":0.81,"leaf":1.258,"prune":false},{"w":6.47,"lo":6.359,"hi":7.083,"nP":3,"sub":1.819,"leaf":1.37,"prune":true},{"w":6.36,"lo":5.603,"hi":7.083,"nP":4,"sub":4.542,"leaf":4.202,"prune":true},{"w":5.6,"lo":2.992,"hi":7.083,"nP":9,"sub":5.012,"leaf":7.265,"prune":false},{"w":7.54,"lo":7.083,"hi":8,"nP":0,"sub":0.0,"leaf":0.0,"prune":true},{"w":7.08,"lo":2.992,"hi":8,"nP":9,"sub":5.012,"leaf":5.302,"prune":false},{"w":2.99,"lo":0,"hi":8,"nP":12,"sub":6.165,"leaf":21.549,"prune":false}]};

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'Questions and boxes', fam: 'em' },
    { id: 'S2', name: 'Impurity', fam: 'se' },
    { id: 'S3', name: 'Growing a tree', fam: 'ac' },
    { id: 'S4', name: 'Regression trees', fam: 'em' },
    { id: 'S5', name: 'Pruning', fam: 'se' },
    { id: 'S6', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  const add = f => F.push(f);
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const pz = () => ring(930, 62, 4, { l: 'pause · 4 s' });
  const PAUSE = 'Pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';

  /* ---- tree pieces ---- */
  // a decision node: an oval with its test
  const tn = (x, y, s, c = 'v', o = {}) => {
    const rx = o.rx || Math.max(46, s.length * (o.s || 15) * 0.31 + 18), ry = o.ry || 21;
    return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${col(c)}" fill-opacity=".13" stroke="${col(c)}" stroke-width="2"/>` + t(x, y + 5, s, { a: 'middle', s: o.s || 15, m: 1, c: o.tc || 'i', w: 600 });
  };
  // a leaf: a square box with its answer
  const tl = (x, y, s, c = 'g', o = {}) => {
    const w = o.w || Math.max(44, String(s).length * 10 + 22), h = o.h || 36;
    return box(x - w / 2, y - h / 2, w, h, c, { fo: 0.14, rx: 4 }) + t(x, y + 6, String(s), { a: 'middle', s: o.s || 16, c: o.tc || c, w: 700, m: o.m });
  };
  // an edge with a Yes / No label
  const te = (x1, y1, x2, y2, s, o = {}) => line(x1, y1, x2, y2, 's', { sw: 1.8 }) + (s ? t((x1 + x2) / 2 + (x2 < x1 ? -10 : 10), (y1 + y2) / 2 - 2, s, { a: x2 < x1 ? 'end' : 'start', s: 13, c: 'd', it: 1 }) : '');
  // class marks: circle (class 0, blue) and square (class 1, gold)
  const mk = (x, y, k, o = {}) => k ? `<rect x="${x - 7}" y="${y - 7}" width="14" height="14" fill="${col('a')}" fill-opacity="${o.fo != null ? o.fo : 0.25}" stroke="${col('a')}" stroke-width="2"/>`
    : `<circle cx="${x}" cy="${y}" r="7.5" fill="${col('b')}" fill-opacity="${o.fo != null ? o.fo : 0.25}" stroke="${col('b')}" stroke-width="2"/>`;
  const CLS = DATA.cls;
  const scat = (M, o = {}) => CLS.map(([x, y, k]) => { const [a, b] = M(x, y); return mk(a, b, k, o); }).join('');
  const W1 = DATA.best1[0], W2 = DATA.bestR2[0];
  // a custom frame with separate x and y scales
  const frame2 = (ox, oy, ux, uy) => { const M = (x, y) => [+(ox + x * ux).toFixed(1), +(oy - y * uy).toFixed(1)]; M.ox = ox; M.oy = oy; return M; };
  // entropy of a two-class proportion
  const H2 = p => (p <= 0 || p >= 1) ? 0 : -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p));
  // the 1-D regression set
  const REG = DATA.reg, REGP = DATA.regP;
  const MR = frame2(90, 300, 100, 50); // x 0..8 → 90..890, y −2.5..3.5
  const regAxes = (o = {}) => grid(MR, 0, 8, -2.5, 3.5, { nogrid: 1 }) + [0, 2, 4, 6, 8].map(x => t(MR(x, 0)[0], MR(0, -2.5)[1] + 18, String(x), { a: 'middle', s: 11, c: 'd' })).join('') +
    [-2, 2].map(y => t(MR(0, y)[0] - 8, MR(0, y)[1] + 4, String(y), { a: 'end', s: 11, c: 'd' })).join('') + (o.lab === false ? '' : t(MR(8, 0)[0] + 8, MR(8, 0)[1] + 5, 'x', { s: 14, c: 'd', it: 1 }) + t(MR(0, 3.5)[0] + 8, MR(0, 3.5)[1] + 4, 'r', { s: 14, c: 'd', it: 1 }));
  const regPts = (P = REG, c = 'b', o = {}) => P.map(p => { const [x, y] = MR(...p); return `<circle cx="${x}" cy="${y}" r="${o.r || 5}" fill="${o.hollow ? 'none' : col(c)}" stroke="${col(c)}" stroke-width="2"/>`; }).join('');
  const leaves = T => 'leaf' in T ? [T] : leaves(T.L).concat(leaves(T.R));
  const stairs = (T, c = 'g', o = {}) => leaves(T).map(l => { const [a, y] = MR(l.lo, l.leaf), [b] = MR(l.hi, l.leaf); return line(a, y, b, y, c, { sw: o.sw || 3 }); }).join('') +
    leaves(T).slice(1).map((l, i, A) => { const prev = leaves(T)[i]; const [x, y1] = MR(l.lo, prev.leaf), [, y2] = MR(l.lo, l.leaf); return line(x, y1, x, y2, c, { sw: 1.2, dash: 1, op: 0.6 }); }).join('');

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'Two questions', b: '1.1',
    tech: 'Left: 17 points on a plane (x₁, x₂ from 0 to 9): 11 blue circles, 6 gold squares (computed set). Step 1: a vertical cut at x₁ = 4.2; left side all circles; the root oval "x₁ ≤ 4.2" appears on the right with a Yes edge to a circle leaf. Step 2: a horizontal cut at x₂ = 4.55 on the right side only; the second oval "x₂ ≤ 4.55" with a circle leaf (Yes) and a square leaf (No). Step 3: caption "b leaves: about log₂ b questions to reach one".',
    mo: ['Seventeen points, two classes.', 'One question.', 'A second question: every box is one class.', 'Fast to use.'],
    vo: "Seventeen points, in two classes: blue circles and gold squares. Suppose you may only ask yes or no questions, each about a single input. {s1} First question: is x one at most 4.2? Every point that answers yes is a circle. Done with those. {s2} For the rest, a second question: is x two at most 4.55? Yes gives circles, no gives squares. Two questions, and every point sits in a box holding one class only. That is a decision tree. {s3} And it's quick to use. With b leaves and two-way questions, a well balanced tree reaches any leaf in about log two of b questions.",
    why: 'The whole idea in one picture, on the data that the tree-growing frames will use.',
    svg: () => {
      const M = plane(70, 500, 45);
      let s = grid(M, 0, 9.2, 0, 9.2, { nogrid: 1 }) + t(M(9.2, 0)[0] + 6, M(9.2, 0)[1] + 5, 'x₁', { s: 15, c: 'd' }) + t(M(0, 9.2)[0] + 8, M(0, 9.2)[1] + 4, 'x₂', { s: 15, c: 'd' }) + scat(M);
      s += frag(1, line(...M(W1, 0), ...M(W1, 9.2), 'v', { sw: 2.5 }) + t(M(W1, 0)[0], M(0, 0)[1] + 18, String(W1), { a: 'middle', s: 13, c: 'v', w: 700 }) +
        tn(720, 110, 'x₁ ≤ ' + W1) + te(690, 128, 600, 200, 'Yes') + tl(600, 218, '●', 'b', { s: 18 }));
      s += frag(2, line(...M(W1, W2), ...M(9.2, W2), 'v', { sw: 2.5 }) + t(M(9.2, W2)[0] + 6, M(9.2, W2)[1] + 5, String(W2), { s: 13, c: 'v', w: 700 }) +
        te(750, 128, 830, 200, 'No') + tn(830, 220, 'x₂ ≤ ' + W2) + te(800, 238, 740, 320, 'Yes') + tl(740, 338, '●', 'b', { s: 18 }) + te(860, 238, 920, 320, 'No') + tl(920, 338, '■', 'a', { s: 18 }));
      return s + frag(3, cap(560, 430, 'b leaves, two-way questions:', { s: 17, c: 'i' }) + fm(560, 466, 'about log₂ b questions to a leaf', { s: 18, c: 'g' }));
    } });

  add({ s: 0, ti: 'Title: Ask, Split, Repeat', b: '1.2',
    tech: 'Title "Ask, Split, Repeat", subtitle "Growing decision trees, and cutting them back". Step 1: three numbered stops: 1 which question? (impurity) · 2 regression trees · 3 pruning.',
    mo: ['Ask, Split, Repeat.', 'Three stops.'],
    vo: "Ask, Split, Repeat. {s1} How to grow a tree like that from data: how to choose each question, so the pieces get pure fast; how the same idea predicts numbers instead of classes; and how to stop the tree from growing too far, by cutting it back.",
    why: 'Names the three things the video teaches.',
    svg: () => t(500, 160, 'Ask, Split, Repeat', { a: 'middle', s: 60, w: 800 }) + t(500, 210, 'Growing decision trees, and cutting them back', { a: 'middle', s: 22, c: 'd' }) +
      frag(1, [['which question?', 'impurity', 'v'], ['predicting numbers', 'regression trees', 'b'], ['cutting back', 'pruning', 'r']].map(([a, b, c], i) =>
        `<circle cx="${200 + i * 300}" cy="330" r="26" fill="${col(c)}" fill-opacity=".15" stroke="${col(c)}" stroke-width="2.5"/>` + t(200 + i * 300, 339, String(i + 1), { a: 'middle', s: 24, c, w: 800 }) +
        t(200 + i * 300, 392, a, { a: 'middle', s: 19, w: 700 }) + t(200 + i * 300, 420, b, { a: 'middle', s: 15, c: 'd' }) + (i < 2 ? arr(236 + i * 300, 330, 464 + i * 300, 330, 's', { sw: 1.6 }) : '')).join('')) });

  /* ============ S1 · Questions and boxes ============ */
  add({ s: 1, ti: 'Nodes, branches, leaves', b: '1.3',
    tech: 'A three-level tree drawn large: root oval "f_m(x)" (decision node, lilac), branches labelled with outcomes, square leaves (green) holding "class" or "number". Step 1: labels: decision node · branch = outcome · leaf = answer. Step 2: beside it, the regions as boxes, each leaf colour matching a box. Step 3: caption "nonparametric: the shape grows with the problem".',
    mo: ['A tree.', 'The parts.', 'Leaves are regions.', 'Shape not fixed in advance.'],
    vo: "The parts have names. {s1} Each decision node applies a test to the input, written f of x, and each possible outcome is a branch. You start at the root, take the branch your input selects, and keep going until you hit a leaf. The leaf holds the answer: a class, for classification, or a number, for regression. {s2} Each leaf is a region of input space: the set of inputs whose answers lead there. {s3} And no shape is assumed in advance. The tree grows as many nodes as the problem needs, so, like nearest neighbours, it's a nonparametric method.",
    why: 'Vocabulary before mechanics.',
    svg: () => {
      let s = hd('Nodes, branches, leaves') + tn(260, 120, 'f₁(x)') + te(230, 138, 150, 210, 'outcome 1') + te(290, 138, 370, 210, 'outcome 2') + tn(370, 230, 'f₂(x)') + tl(150, 230, 'answer', 'g') +
        te(345, 248, 300, 320, '') + te(395, 248, 440, 320, '') + tl(300, 340, 'answer', 'c') + tl(440, 340, 'answer', 'a');
      s += frag(1, cap(330, 116, '← decision node: a test', { c: 'v', s: 15 }) + cap(60, 290, 'leaf: the answer', { c: 'g', s: 15 }) + cap(60, 312, '(a class, or a number)', { s: 13 }));
      const M = plane(600, 420, 30);
      s += frag(2, box(600, 150, 330, 270, 's', { fo: 0.02, rx: 2 }) + `<rect x="600" y="150" width="140" height="270" fill="${col('g')}" fill-opacity=".14"/>` +
        `<rect x="740" y="150" width="190" height="130" fill="${col('a')}" fill-opacity=".14"/>` + `<rect x="740" y="280" width="190" height="140" fill="${col('c')}" fill-opacity=".14"/>` +
        line(740, 150, 740, 420, 'v', { sw: 2 }) + line(740, 280, 930, 280, 'v', { sw: 2 }) + cap(600, 445, 'each leaf owns a region of input space', { s: 15 }));
      return s + frag(3, t(60, 470, 'nonparametric: the tree grows as many nodes as the problem needs', { s: 17, c: 'i' }));
    } });

  add({ s: 1, ti: 'One input per question', b: '1.4',
    tech: 'Left card "numeric input": oval "x_j > w_m0" with Yes / No: a binary split; a small plane with a vertical cut at w_m0. Right card "discrete input": oval "colour?" with three branches red · blue · green: an n-way split. Step 1: a plane with three successive cuts, alternating vertical and horizontal, making axis-aligned boxes; caption "leaves are boxes with sides parallel to the axes".',
    mo: ['Numeric and discrete tests.', 'Boxes.'],
    vo: "The simplest trees test one input at each node. If that input is a number, the test compares it with a threshold: is x j greater than w m zero? That's a two-way, or binary, split, a cut straight across one axis. If the input is discrete, say a colour that's red, blue or green, the node simply branches three ways, one per value. {s1} Each cut is perpendicular to one axis, and later cuts subdivide earlier ones. So every leaf is a box, with sides parallel to the axes.",
    why: 'Univariate splits, and the shape of the regions they make.',
    svg: () => {
      let s = hd('One input per question') + card(40, 80, 430, 230, 'a number', [], 'v', { ts: 20 }) + tn(255, 150, 'x_j > w_m0') + te(225, 168, 170, 220, 'Yes') + te(285, 168, 340, 220, 'No') +
        tl(170, 238, 'L', 's', { tc: 'i' }) + tl(340, 238, 'R', 's', { tc: 'i' }) + cap(60, 290, 'binary split: a threshold on one axis');
      s += card(530, 80, 430, 230, 'a category', [], 'c', { ts: 20 }) + tn(745, 150, 'colour?') + te(715, 168, 640, 220, 'red') + te(745, 172, 745, 220, '') + t(752, 200, 'blue', { s: 13, c: 'd', it: 1 }) + te(775, 168, 850, 220, 'green') +
        tl(640, 238, '·', 's') + tl(745, 238, '·', 's') + tl(850, 238, '·', 's') + cap(550, 290, 'n-way split: one branch per value');
      return s + frag(1, box(330, 340, 340, 180, 's', { fo: 0.02, rx: 2 }) + line(450, 340, 450, 520, 'v', { sw: 2 }) + line(450, 420, 670, 420, 'v', { sw: 2 }) + line(560, 340, 560, 420, 'v', { sw: 2 }) +
        t(500, 545, 'every leaf: a box with sides parallel to the axes', { a: 'middle', s: 16, c: 'i' }));
    } });

  add({ s: 1, ti: 'Greedy, on purpose', b: '1.5',
    tech: 'Two small trees that both classify the same training points with no error: a big one (7 nodes) and a small one (3 nodes), "both fit", with the small one ticked. Step 1: a stamp "finding the smallest: NP-complete". Step 2: a path of decisions with arrows forward only: "best split now · never look back".',
    mo: ['Many trees fit.', 'The smallest is hard to find.', 'Greedy growth.'],
    vo: "Given training data, many different trees classify every training point correctly. The smaller the tree, the better: fewer questions, simpler answers. {s1} But finding the smallest one is NP-complete: no known method does it efficiently. {s2} So trees are grown greedily. At the root, with all the data, find the single best question. Split the data by its answer, and do the same in each branch, recursively, until no more splitting is needed. Each choice is final: the algorithm never goes back to try another.",
    why: 'Why tree learning is a local, greedy search.',
    svg: () => {
      let s = hd('Greedy, on purpose');
      const big = [[200, 120], [130, 200], [270, 200], [95, 280], [165, 280], [235, 280], [305, 280]];
      s += line(200, 120, 130, 200, 's') + line(200, 120, 270, 200, 's') + [[130, 95], [130, 165], [270, 235], [270, 305]].map(([a, b]) => line(a, 200, b, 280, 's')).join('') +
        big.map(([x, y], i) => i < 3 ? `<ellipse cx="${x}" cy="${y}" rx="26" ry="15" fill="${col('v')}" fill-opacity=".13" stroke="${col('v')}" stroke-width="2"/>` : tl(x, y, '', 'g', { w: 30, h: 26 })).join('') + cap(140, 330, 'fits the data', { s: 15 });
      s += line(600, 120, 540, 200, 's') + line(600, 120, 660, 200, 's') + `<ellipse cx="600" cy="120" rx="26" ry="15" fill="${col('v')}" fill-opacity=".13" stroke="${col('v')}" stroke-width="2"/>` + tl(540, 200, '', 'g', { w: 30, h: 26 }) + tl(660, 200, '', 'g', { w: 30, h: 26 }) +
        cap(530, 250, 'also fits: smaller, better', { s: 15, c: 'g' }) + check(720, 125, 'g', 30);
      s += frag(1, box(470, 290, 470, 60, 'r', { fo: 0.08 }) + t(705, 328, 'finding the smallest tree: NP-complete', { a: 'middle', s: 19, c: 'r', w: 700 }));
      return s + frag(2, [0, 1, 2, 3].map(i => box(120 + i * 200, 410, 150, 50, 'v', { fo: 0.1, l: ['best split', 'split data', 'recurse', 'never undo'][i], ls: 16 }) + (i < 3 ? arr(272 + i * 200, 435, 318 + i * 200, 435, 's') : '')).join('') +
        cap(120, 495, 'greedy: locally best at every node', { s: 16, c: 'i' }));
    } });

  /* ============ S2 · Impurity ============ */
  add({ s: 2, ti: 'Pure and impure', b: '1.6',
    tech: 'Three node boxes, each with its class marks inside: 6 circles (pure), 3 circles + 3 squares (mixed), 5 squares + 1 circle (nearly pure). Under each, the proportions p = N_mⁱ / N_m as fractions. Step 1: the formula p̂(C_i | x, m) = p_mⁱ = N_mⁱ / N_m, and "pure: every p is 0 or 1".',
    mo: ['Three nodes.', 'Class proportions.'],
    vo: "To pick the best question, you need to measure how mixed a node is. Look at the instances that reach a node m: N m of them. Some of each class. {s1} The share of them that belong to class i, a count divided by N m, estimates the probability of class i at that node. Call it p. A node is pure when every share is zero or one: all the instances reaching it belong to the same class. Then there's nothing left to ask. Label it a leaf.",
    why: 'Introduces class proportions at a node, the input to every impurity measure.',
    svg: () => {
      let s = hd('Pure and impure');
      const nodes = [[[0, 0, 0, 0, 0, 0], '6/6 · 0/6', 'pure', 'g'], [[0, 0, 0, 1, 1, 1], '3/6 · 3/6', 'most mixed', 'r'], [[1, 1, 1, 1, 1, 0], '1/6 · 5/6', 'nearly pure', 'a']];
      s += nodes.map(([ks, fr, lab, c], i) => box(70 + i * 300, 100, 240, 130, 's', { fo: 0.04 }) + ks.map((k, j) => mk(120 + i * 300 + (j % 3) * 70, 140 + Math.floor(j / 3) * 50, k)).join('') +
        t(190 + i * 300, 260, fr, { a: 'middle', s: 18, m: 1 }) + t(190 + i * 300, 288, lab, { a: 'middle', s: 16, c, w: 700 })).join('');
      return s + frag(1, box(140, 340, 720, 110, 'v', { fo: 0.07 }) + fm(170, 385, 'P̂(C_i | x, m) = p_mⁱ = N_mⁱ / N_m', { s: 22 }) + t(170, 425, 'pure: every p is 0 or 1, so the node becomes a leaf', { s: 17, c: 'g' }));
    } });

  add({ s: 2, ti: 'Entropy', b: '1.7',
    tech: 'Plot of two-class entropy φ(p) = −p log₂ p − (1 − p) log₂(1 − p) for p from 0 to 1 (computed curve), peak 1 at p = 1/2. Step 1: dots at p = 0 (0 bits), 1/2 (1 bit) and 0.9 (0.47 bits) with labels. Step 2: the K-class formula I_m = −Σ p log₂ p and "at most log₂ K".',
    mo: ['The entropy curve.', 'Three readings.', 'Many classes.'],
    vo: "The classic measure is entropy. For two classes with shares p and one minus p, it's minus p log two p, minus one minus p, log two of one minus p. {s1} Think of it as bits: the average number of bits you'd need to send to say which class an instance is. If every instance is the same class, you send nothing: zero bits. At fifty fifty, one bit each. In between, say ninety to ten, a clever code gets by with less than half a bit. {s2} With K classes, sum minus p log p over all of them. The most it can be is log two of K, when every class is equally likely.",
    why: 'Entropy as an impurity measure with an intuition in bits.',
    svg: () => {
      const M = frame2(120, 440, 560, 300);
      const cu = DATA.curves.ent.map((v, i) => [i / 60, v]);
      let s = hd('Entropy') + grid(M, 0, 1.05, 0, 1.1, { nogrid: 1 }) + [0, 0.5, 1].map(x => t(M(x, 0)[0], 460, String(x), { a: 'middle', s: 12, c: 'd' })).join('') + t(M(0, 1)[0] - 10, M(0, 1)[1] + 4, '1', { a: 'end', s: 12, c: 'd' }) +
        t(M(1.05, 0)[0] + 6, 445, 'p', { s: 15, c: 'd', it: 1 }) + D.curve(M, cu, 'v', { sw: 3 }) + fm(120, 90, 'φ(p) = −p log₂ p − (1 − p) log₂(1 − p)', { s: 18 });
      s += frag(1, [[0, 0, '0 bits: all one class', [12, -12]], [0.5, 1, '1 bit at 50/50', [12, -8]], [0.9, H2(0.9), '0.47 bits at 90/10', [12, -10]]].map(([p, v, l, lo]) => dot(M, [p, v], 'a', { r: 6, l, lo, lc: 'i', ls: 15 })).join(''));
      return s + frag(2, box(720, 300, 250, 120, 'v', { fo: 0.08 }) + fm(740, 340, 'I_m = −Σ_i p_mⁱ log₂ p_mⁱ', { s: 16 }) + t(740, 375, 'K classes', { s: 15, c: 'd' }) + t(740, 402, 'at most log₂ K', { s: 17, c: 'g', w: 700 }));
    } });

  add({ s: 2, ti: 'Three measures', b: '1.8',
    tech: 'One plot, p from 0 to 1: entropy (lilac, peak 1), Gini 2p(1 − p) (cyan, peak 0.5), misclassification error 1 − max(p, 1 − p) (gold, a tent, peak 0.5); all computed. Legend with formulas. Step 1: the three properties as a list: largest at p = 1/2 · zero at p = 0 and 1 · rises, then falls. Step 2: caption "they usually choose the same splits".',
    mo: ['Three curves.', 'What makes an impurity.', 'Similar choices.'],
    vo: "Entropy isn't the only choice. The Gini index, two p times one minus p, and the misclassification error, one minus the larger share, both behave the same way. {s1} Any good impurity measure is largest at fifty fifty, zero when the node is pure, and rises then falls in between. These three all qualify. {s2} In practice they usually pick much the same splits, though, as you'll see next, not always.",
    why: 'Places entropy among the standard alternatives.',
    svg: () => {
      const M = frame2(110, 450, 520, 330);
      const C = DATA.curves, L = k => C[k].map((v, i) => [i / 60, v]);
      let s = hd('Three measures') + grid(M, 0, 1.05, 0, 1.1, { nogrid: 1 }) + [0, 0.5, 1].map(x => t(M(x, 0)[0], 470, String(x), { a: 'middle', s: 12, c: 'd' })).join('') +
        [0.5, 1].map(y => t(M(0, y)[0] - 10, M(0, y)[1] + 4, String(y), { a: 'end', s: 12, c: 'd' })).join('') + t(M(1.05, 0)[0] + 6, 455, 'p', { s: 15, c: 'd', it: 1 }) +
        D.curve(M, L('ent'), 'v', { sw: 3 }) + D.curve(M, L('gini'), 'c', { sw: 3 }) + D.curve(M, L('mis'), 'a', { sw: 3 }) +
        fm(680, 110, 'entropy', { s: 17, c: 'v' }) + fm(680, 136, '−p log₂ p − (1−p) log₂(1−p)', { s: 12, c: 'd' }) + fm(680, 176, 'Gini', { s: 17, c: 'c' }) + fm(680, 202, '2p(1 − p)', { s: 13, c: 'd' }) +
        fm(680, 242, 'misclassification', { s: 17, c: 'a' }) + fm(680, 268, '1 − max(p, 1 − p)', { s: 13, c: 'd' });
      s += frag(1, box(670, 300, 300, 120, 's', { fo: 0.05 }) + ['largest at p = 1/2', 'zero at p = 0 and p = 1', 'rises, then falls'].map((l, i) => t(690, 332 + i * 32, '· ' + l, { s: 16 })).join(''));
      return s + frag(2, cap(680, 470, 'usually: the same splits', { s: 16, c: 'i' }));
    } });

  add({ s: 2, ti: 'Where counting mistakes goes blind', b: '1.9',
    tech: 'Parent node: 400 circles, 400 squares. Split A: (300, 100) | (100, 300). Split B: (200, 400) | (200, 0) as count pills. Step 1: a table of impurity after the split (computed): misclassification 0.25 | 0.25 (tie, gold); Gini 0.375 | 0.333; entropy 0.811 | 0.689; B column green. Step 2: caption "B has a pure branch: the smooth measures see it".',
    mo: ['Two splits of 400 and 400.', 'Three scores.', 'Why it matters.'],
    vo: "Here's where they differ. A node holds four hundred of each class. Split A sends three hundred and one hundred one way, one hundred and three hundred the other. Split B sends two hundred and four hundred one way, and two hundred circles, pure, the other. {s1} Count mistakes, and the two tie: a quarter each. But Gini scores B lower, 0.333 against 0.375, and so does entropy, 0.689 against 0.811. {s2} B has created a pure branch, which will never need another question. Misclassification error can't see that; the curved measures can. That's why trees are usually grown with entropy or Gini.",
    why: 'A concrete reason to prefer entropy or Gini when growing (an addition to the source).',
    svg: () => {
      const B = DATA.blind;
      let s = hd('Where counting mistakes goes blind') + pill(420, 80, '400 ●  ·  400 ■', 's', { s: 16, w: 160 }) +
        t(250, 160, 'split A', { a: 'middle', s: 18, c: 'v', w: 700 }) + pill(130, 175, '300 · 100', 'b', { s: 15, w: 110 }) + pill(260, 175, '100 · 300', 'a', { s: 15, w: 110 }) +
        t(720, 160, 'split B', { a: 'middle', s: 18, c: 'v', w: 700 }) + pill(600, 175, '200 · 400', 'a', { s: 15, w: 110 }) + pill(730, 175, '200 · 0', 'g', { s: 15, w: 110 }) + cap(730, 230, 'pure', { c: 'g' });
      const rows = [['misclassification', B.mis, 'a'], ['Gini', B.gini, 'c'], ['entropy', B.ent, 'v']];
      s += frag(1, rows.map(([n, v, c], i) => t(150, 300 + i * 46, n, { s: 18, c, w: 700 }) + fm(330, 300 + i * 46, v[0].toFixed(3), { s: 19 }) + fm(660, 300 + i * 46, v[1].toFixed(3), { s: 19, c: i ? 'g' : 'a' }) + (i ? '' : t(780, 300, 'tie', { s: 16, c: 'a', w: 700 }))).join('') +
        cap(330, 270, 'after split A', {}) + cap(660, 270, 'after split B', {}));
      return s + frag(2, t(500, 470, 'B makes a pure branch: entropy and Gini see it, counting mistakes does not', { a: 'middle', s: 17, c: 'i' }));
    } });

  add({ s: 2, ti: 'Impurity after a split', b: '1.10',
    tech: 'A node of N_m instances splits into branches j = 1 … n, with N_mj instances each. Under each branch its own impurity I_mj. Step 1: the formula I′_m = Σ_j (N_mj / N_m) I_mj, entropy inside, with "weight each branch by its share". Step 2: "choose the split with the smallest I′_m, i.e. the largest drop I_m − I′_m".',
    mo: ['A split.', 'Weighted average.', 'The rule.'],
    vo: "To score a split, compute the impurity of each branch, using the class shares among the instances that take that branch. {s1} Then average them, weighting each branch by the fraction of instances that go down it: N m j over N m. A big branch counts for more than a tiny one. {s2} Among all the questions you could ask, pick the one with the smallest impurity after the split. Equivalently, the largest drop in impurity from the node to its branches.",
    why: 'The split criterion, formally.',
    svg: () => {
      let s = hd('Impurity after a split') + tn(500, 110, 'node m: N_m') + te(460, 128, 250, 210, '') + te(500, 131, 500, 210, '') + te(540, 128, 750, 210, '') +
        [250, 500, 750].map((x, i) => box(x - 80, 215, 160, 60, 's', { fo: 0.05 }) + t(x, 241, ['branch 1', 'branch 2', 'branch n'][i], { a: 'middle', s: 15, c: 'd' }) + t(x, 264, `N_m${['1', '2', 'n'][i]} · I_m${['1', '2', 'n'][i]}`, { a: 'middle', s: 15, m: 1 })).join('');
      s += frag(1, box(150, 310, 700, 80, 'v', { fo: 0.08 }) + fm(180, 358, "I'_m = Σ_j (N_mj / N_m) · I_mj", { s: 22 }) + cap(600, 358, 'each branch weighted by its share', { s: 15 }));
      return s + frag(2, t(500, 450, "best split: smallest I'_m  =  largest drop I_m − I'_m", { a: 'middle', s: 19, c: 'g', w: 700 }));
    } });

  add({ s: 2, ti: 'Pause: which split?', b: '1.11',
    tech: PAUSE + ' A node with 4 circles and 4 squares. Split A: (4 ●, 2 ■) | (0 ●, 2 ■). Split B: (3 ●, 1 ■) | (1 ●, 3 ■). Question: "Which leaves less entropy?" Hint: H(2/3) = 0.918, H(1/4) = 0.811. Step 1: A: 6/8 × 0.918 + 2/8 × 0 = 0.689; B: 0.811; A wins (green).',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Your turn. A node has four circles and four squares. Split A sends four circles and two squares left, and just two squares right. Split B sends three and one left, one and three right. Which leaves less entropy? You'll need the entropy of a two thirds share, 0.918, and of a quarter, 0.811. <gap 4> {s1} Split A. Its left branch has entropy 0.918 and holds six of the eight, so it contributes six eighths of that: 0.689. The right branch is pure: zero. Split B leaves 0.811 on both sides, so 0.811 in all. The lopsided split with a pure branch wins.",
    why: 'Practice the weighted entropy, and see that balance is not the goal.',
    svg: () => {
      const node = (x, y, c, sq) => box(x, y, 130, 64, 's', { fo: 0.04 }) + Array.from({ length: c }, (_, i) => mk(x + 18 + i * 22, y + 22, 0)).join('') + Array.from({ length: sq }, (_, i) => mk(x + 18 + i * 22, y + 46, 1)).join('');
      let s = hd('Your turn') + pz() + t(500, 100, 'four circles, four squares: which split leaves less entropy?', { a: 'middle', s: 19, w: 700 }) +
        t(250, 150, 'split A', { a: 'middle', s: 18, c: 'v', w: 700 }) + node(110, 170, 4, 2) + node(260, 170, 0, 2) + t(720, 150, 'split B', { a: 'middle', s: 18, c: 'v', w: 700 }) + node(580, 170, 3, 1) + node(730, 170, 1, 3) +
        cap(330, 280, 'H(2/3) = 0.918 · H(1/4) = 0.811', { s: 16, c: 'i' });
      return s + frag(1, box(80, 320, 400, 140, 'g', { fo: 0.08 }) + fm(100, 360, '6/8 × 0.918 + 2/8 × 0', { s: 18 }) + fm(100, 400, '= ' + DATA.p1[0].toFixed(3), { s: 24, c: 'g', w: 700 }) + check(440, 410, 'g', 30) +
        box(540, 320, 400, 140, 's', { fo: 0.04 }) + fm(560, 360, '4/8 × 0.811 + 4/8 × 0.811', { s: 18 }) + fm(560, 400, '= ' + DATA.p1[1].toFixed(3), { s: 24, c: 'd' }) +
        t(500, 500, 'the lopsided split with a pure branch wins', { a: 'middle', s: 17, c: 'i' }));
    } });

  /* ============ S3 · Growing a tree ============ */
  add({ s: 3, ti: 'Where to cut a number', b: '1.12',
    tech: 'Top: the 17 points projected onto the x₁ axis as a strip of marks sorted by value, with candidate thresholds (small ticks) halfway between neighbours. Below: two computed curves of split entropy against the threshold, one for x₁ (lilac) and one for x₂ (cyan), on a common 0–1 axis, root entropy 0.937 as a dashed line. Step 1: the minimum of each marked: x₁ at 4.2 → 0.486; x₂ at 4.55 → 0.571. Step 2: "x₁ wins".',
    mo: ['Candidate thresholds.', 'The best cut on each input.', 'The winner.'],
    vo: "For a numeric input there are infinitely many thresholds, but only a few matter. Sort the N m values: any threshold between the same two neighbours splits the data the same way, so try one halfway between each pair. That's N m minus one candidates, and the best one always falls between neighbours of different classes. Here is the split entropy for every candidate, on both inputs. Before splitting, the node's entropy is 0.937. {s1} The best cut on x one, at 4.2, brings it down to 0.486. The best cut on x two, at 4.55, only to 0.571. {s2} So the root asks about x one.",
    why: 'The split search on the cold-open data, with the real numbers.',
    svg: () => {
      let s = hd('Where to cut a number');
      const xs = CLS.map(p => p).sort((a, b) => a[0] - b[0]);
      const sx = v => 110 + v * 85;
      s += line(sx(0), 110, sx(9), 110, 'k', { sw: 1.5 }) + xs.map(([x, , k]) => mk(sx(x), 110, k)).join('') + DATA.sweep1.map(r => line(sx(r[0]), 128, sx(r[0]), 138, 'd', { sw: 1.4 })).join('') +
        cap(sx(9) + 14, 115, 'x₁', { s: 15 }) + cap(110, 160, 'candidates: halfway between neighbours', { s: 14 });
      const M = frame2(110, 470, 85, 260);
      s += grid(M, 0, 9.2, 0, 1.1, { nogrid: 1 }) + [0, 2, 4, 6, 8].map(x => t(M(x, 0)[0], 488, String(x), { a: 'middle', s: 11, c: 'd' })).join('') + [0.5, 1].map(y => t(M(0, y)[0] - 8, M(0, y)[1] + 4, String(y), { a: 'end', s: 11, c: 'd' })).join('') +
        line(...M(0, DATA.rootH), ...M(9.2, DATA.rootH), 'd', { dash: 1, sw: 1.4 }) + cap(M(9.2, DATA.rootH)[0] - 140, M(0, DATA.rootH)[1] - 8, 'before: ' + DATA.rootH, { s: 13 }) +
        pl(DATA.sweep1.map(r => M(r[0], r[1])), 'v', { sw: 2.6 }) + pl(DATA.sweep2.map(r => M(r[0], r[1])), 'c', { sw: 2.6 }) +
        DATA.sweep1.map(r => `<circle cx="${M(r[0], r[1])[0]}" cy="${M(r[0], r[1])[1]}" r="3" fill="${col('v')}"/>`).join('') + DATA.sweep2.map(r => `<circle cx="${M(r[0], r[1])[0]}" cy="${M(r[0], r[1])[1]}" r="3" fill="${col('c')}"/>`).join('') +
        t(M(9.2, 0)[0] + 6, 474, 'threshold', { s: 13, c: 'd' }) + t(900, 380, 'split on x₁', { s: 15, c: 'v', w: 700, a: 'end' }) + t(900, 404, 'split on x₂', { s: 15, c: 'c', w: 700, a: 'end' });
      const b1 = DATA.best1, b2 = DATA.best2;
      s += frag(1, dot(M, [b1[0], b1[1]], 'v', { r: 7, l: `x₁ ≤ ${b1[0]}: ${b1[1]}`, lo: [10, 22], lc: 'v', ls: 15 }) + dot(M, [b2[0], b2[1]], 'c', { r: 7, l: `x₂ ≤ ${b2[0]}: ${b2[1]}`, lo: [16, 12], lc: 'c', ls: 15 }));
      return s + frag(2, pill(720, 290, 'the root asks about x₁', 'g', { s: 16, w: 230 }));
    } });

  add({ s: 3, ti: 'Growing the tree', b: '1.13',
    tech: 'Left: the plane with the 17 points and the cut x₁ = 4.2. Right: the tree so far: root "x₁ ≤ 4.2", Yes → leaf 8 ● (entropy 0), No → node 6 ■ 3 ● (entropy 0.918). Step 1: the right node\'s best cut x₂ ≤ 4.55 (computed: leaves 3 ● | 6 ■, entropy 0); the plane gets the second cut and the tree its last two leaves. Step 2: "all leaves pure: stop".',
    mo: ['One split made.', 'Recurse on the impure branch.', 'Stop.'],
    vo: "So split at x one equals 4.2. The left branch holds eight circles: pure, a leaf. The right branch holds six squares and three circles, entropy 0.918, so the same search runs again, now on just those nine points. {s1} The best question there is x two at most 4.55: three circles below, six squares above. Both pure. {s2} Every leaf is pure, so growth stops. Two questions, the tree from the start, found by nothing more than trying every cut and keeping the purest.",
    why: 'Recursion on the real data reproduces the opening tree.',
    svg: () => {
      const M = plane(60, 490, 42);
      let s = hd('Growing the tree') + grid(M, 0, 9.2, 0, 9.2, { nogrid: 1 }) + scat(M) + line(...M(W1, 0), ...M(W1, 9.2), 'v', { sw: 2.5 }) +
        tn(700, 120, 'x₁ ≤ ' + W1) + te(670, 138, 580, 210, 'Yes') + tl(580, 228, '8 ●  · 0', 'b', { w: 110 }) + te(730, 138, 820, 210, 'No') + fragOut(1, box(755, 210, 130, 40, 'r', { fo: 0.08, rx: 4 }) + t(820, 236, '6 ■ 3 ● · 0.918', { a: 'middle', s: 13, c: 'r', w: 700 }));
      s += frag(1, line(...M(W1, W2), ...M(9.2, W2), 'v', { sw: 2.5 }) + tn(820, 230, 'x₂ ≤ ' + W2) + te(790, 248, 740, 320, 'Yes') + tl(740, 338, '3 ●  · 0', 'b', { w: 100 }) + te(850, 248, 900, 320, 'No') + tl(900, 338, '6 ■  · 0', 'a', { w: 100 }));
      return s + frag(2, t(700, 430, 'all leaves pure: stop', { a: 'middle', s: 20, c: 'g', w: 700 }));
    } });

  add({ s: 3, ti: 'The algorithm', b: '1.14',
    tech: 'Two pseudocode cards in mono. GenerateTree(X): if impurity(X) < θ_I: make a leaf (majority class); else i ← SplitAttribute(X); for each branch: GenerateTree(X_branch). SplitAttribute(X): for each input: discrete → split by value, score; numeric → for each candidate threshold, score; return the input (and threshold) with the lowest impurity after split. Step 1: a caption naming the classic versions: CART (Breiman et al.), ID3 and C4.5 (Quinlan).',
    mo: ['Two procedures.', 'Classic versions.'],
    vo: "Written out, it's two short procedures. Generate tree: if the data at this node is pure enough, make a leaf labelled with the majority class. Otherwise, find the best split, and call generate tree on each branch's share of the data. Split attribute: for every input, score every possible split, by value for a discrete input, by every candidate threshold for a numeric one, and return the best. {s1} This is the core of the classic tree learners: CART, ID3, and its successor C4.5.",
    why: 'The algorithm as code-shaped steps.',
    svg: () => hd('The algorithm') + box(40, 80, 440, 250, 'v', { fo: 0.06 }) +
      ['GenerateTree(X)', '  if impurity(X) < θ:', '    leaf ← majority class', '    return', '  i ← SplitAttribute(X)', '  for each branch of i:', '    GenerateTree(X_branch)'].map((l, k) => fm(60, 116 + k * 30, l, { s: 16, c: k === 0 ? 'v' : 'i' })).join('') +
      box(520, 80, 440, 250, 'c', { fo: 0.06 }) + ['SplitAttribute(X)', '  for each input:', '    discrete: split by value', '    numeric: every candidate cut', '    score: impurity after split', '  return the lowest'].map((l, k) => fm(540, 116 + k * 30, l, { s: 16, c: k === 0 ? 'c' : 'i' })).join('') +
      frag(1, t(500, 400, 'the core of CART, ID3 and C4.5', { a: 'middle', s: 20, c: 'g', w: 700 })) });

  add({ s: 3, ti: 'The many-values trap', b: '1.15',
    tech: 'A small table: columns ID, colour, class; 6 rows with IDs 1–6. Step 1: a split on ID: six branches, each with one row, each pure: impurity after split 0, marked with a red ✗ "memorises, can\'t generalise". Step 2: "penalise many branches: e.g. the gain ratio (C4.5)".',
    mo: ['A table with an ID column.', 'A perfect, useless split.', 'The fix.'],
    vo: "One trap. Impurity after a split rewards many branches: the more pieces, the purer they tend to be. {s1} Take it to the extreme: split on a row number. Every branch gets one instance, every branch is pure, impurity zero: the best possible score. And it's useless, because a new instance has a new row number. Many-way nodes also break the idea of simple questions. {s2} So practical learners penalise the number of branches. C4.5's gain ratio, for example, divides the impurity drop by how evenly the split scatters the data.",
    why: 'Why raw impurity favours many-valued attributes, and the standard fix (named here as an addition).',
    svg: () => {
      const rows = [['1', 'red', '●'], ['2', 'blue', '■'], ['3', 'red', '●'], ['4', 'green', '■'], ['5', 'blue', '●'], ['6', 'red', '■']];
      let s = hd('The many-values trap') + ['ID', 'colour', 'class'].map((h, i) => t(90 + i * 100, 100, h, { s: 15, c: 'd', w: 700 })).join('') +
        rows.map((r, j) => r.map((v, i) => t(90 + i * 100, 132 + j * 30, v, { s: 16, m: i < 2, c: i === 2 ? (v === '●' ? 'b' : 'a') : 'i' })).join('')).join('');
      s += frag(1, tn(640, 110, 'ID?') + rows.map((r, j) => te(640, 131, 450 + j * 76, 210, '') + tl(450 + j * 76, 228, r[2], r[2] === '●' ? 'b' : 'a', { w: 40, s: 16 }) + t(450 + j * 76, 268, r[0], { a: 'middle', s: 12, c: 'd' })).join('') +
        t(640, 310, 'every branch pure: impurity after split = 0', { a: 'middle', s: 17, c: 'r', w: 700 }) + cross(870, 316, 'r', 26) + cap(640, 340, 'a new instance has a new ID', { a: 'middle' }));
      return s + frag(2, box(80, 390, 840, 90, 'g', { fo: 0.07 }) + t(100, 425, 'penalise the branching factor', { s: 19, c: 'g', w: 700 }) + t(100, 457, "e.g. C4.5's gain ratio: impurity drop ÷ how evenly the split scatters the data", { s: 16 }));
    } });

  add({ s: 3, ti: 'Noise, and when to stop', b: '1.16',
    tech: 'Left: a cluster of 9 circles with one mislabelled square inside; a tree grown to purity carves a tiny box around it (red). Step 1: "stop when I < θ_I" and a dial for θ_I: small → big tree, low bias, high variance; large → small tree, more bias. Step 2: a leaf card storing proportions "● 0.9 · ■ 0.1" instead of a bare label.',
    mo: ['One wrong label.', 'A threshold on impurity.', 'Leaves keep proportions.'],
    vo: "Grow to perfect purity and you'll fit the noise too. One mislabelled square among the circles gets a little box of its own, and new points landing there get the wrong answer. {s1} So stop splitting a node once its impurity drops below a threshold, theta. That threshold is the complexity knob. Small, and the tree grows large, following every quirk of the training set: low bias, high variance. Large, and you get a small tree that's steadier but rougher. {s2} And when a leaf isn't pure, store the class proportions, not just the winning label. Later steps, like weighing the cost of mistakes, can use them.",
    why: 'Overfitting in trees and the stopping threshold as a complexity parameter.',
    svg: () => {
      const M = plane(80, 430, 34);
      const pts = [[1.2, 2.1], [2.4, 1.3], [3.1, 2.8], [1.8, 3.6], [3.8, 1.6], [2.9, 4.4], [4.2, 3.4], [1.1, 4.8], [3.7, 5.2]];
      let s = hd('Noise, and when to stop') + box(...M(0.3, 6.2), 5.2 * 34, 5.4 * 34, 's', { fo: 0.02, rx: 2 }) + pts.map(p => mk(...M(...p), 0)).join('') + mk(...M(2.5, 3.2), 1) +
        box(M(2.1, 3.6)[0], M(2.1, 3.6)[1], 0.8 * 34, 0.8 * 34, 'r', { fo: 0.15, rx: 0 }) + cap(80, 470, 'grown to purity: a box for one wrong label', { c: 'r' });
      s += frag(1, box(380, 90, 580, 170, 'v', { fo: 0.06 }) + fm(400, 128, 'stop splitting when I < θ', { s: 20 }) + t(400, 172, 'θ small ⇒ big tree: low bias, high variance', { s: 16, c: 'r' }) + t(400, 204, 'θ large ⇒ small tree: low variance, more bias', { s: 16, c: 'a' }) + cap(400, 238, 'θ is the complexity knob', { s: 15, c: 'i' }));
      return s + frag(2, tl(560, 340, '● 0.9  ·  ■ 0.1', 'g', { w: 200, h: 44, s: 18 }) + cap(470, 390, 'a leaf keeps the class proportions', { s: 16, c: 'i' }));
    } });

  /* ============ S4 · Regression trees ============ */
  add({ s: 4, ti: 'Predicting numbers', b: '1.17',
    tech: 'The 20-point regression set (computed) on x from 0 to 8, r from −2.5 to 3.5. Step 1: the root\'s prediction: a flat line at the mean, "E_m = 2.03" (the variance). Step 2: the split error E′ for every candidate threshold as a small curve below (computed), minimum 0.59 at x = 2.99; the root split drawn as two flat lines at the two branch means.',
    mo: ['Numeric outputs.', 'A leaf predicts the mean.', 'The best cut.'],
    vo: "Now the outputs are numbers. A regression tree grows the same way: only the impurity changes. {s1} At a node, predict the average of the outputs that reach it, g m. Its error, E m, is the mean squared difference from that average: the variance of the outputs there. For all twenty points together, 2.03. {s2} To split, try every threshold, give each branch its own average, and add up the squared errors on both sides, divided by N m. Keep the cut with the smallest total. Here it's at 2.99, and the error drops to 0.59.",
    why: 'Regression trees: mean in the leaf, squared error as impurity, on computed data.',
    svg: () => {
      const m = REG.reduce((a, p) => a + p[1], 0) / REG.length, T = DATA['tree0.5'];
      let s = hd('Predicting numbers') + regAxes() + regPts();
      s += frag(1, line(...MR(0, m), ...MR(8, m), 'a', { sw: 2.5 }) + fm(620, 92, 'g_m = mean of r', { s: 17, c: 'a' }) + fm(620, 120, 'E_m = ' + DATA.regRootE + '  (the variance)', { s: 17, c: 'a' }));
      const best = DATA.regSweep.reduce((a, r) => r[1] < a[1] ? r : a);
      const mL = REG.filter(p => p[0] <= best[0]).reduce((a, p, i, A) => a + p[1] / A.length, 0), mR = REG.filter(p => p[0] > best[0]).reduce((a, p, i, A) => a + p[1] / A.length, 0);
      const ME = frame2(90, 540, 100, 40);
      return s + frag(2, line(...MR(0, mL), ...MR(best[0], mL), 'g', { sw: 3 }) + line(...MR(best[0], mR), ...MR(8, mR), 'g', { sw: 3 }) + line(MR(best[0], 0)[0], 80, MR(best[0], 0)[0], 560, 'v', { sw: 1.6, dash: 1 }) +
        pl(DATA.regSweep.map(r => ME(r[0], r[1])), 'v', { sw: 2.2 }) + cap(900, 530, "E' per cut", { a: 'end', s: 13 }) + t(MR(best[0], 0)[0] + 10, 552, `x ≤ ${best[0]}: E' = ${best[1]}`, { s: 15, c: 'v', w: 700 }));
    } });

  add({ s: 4, ti: 'How far to split', b: '1.18',
    tech: 'Three stacked strips of the same 20 points, each with the computed regression-tree fit (green staircase): θ_r = 0.5 (4 leaves), 0.2 (5 leaves), 0.05 (8 leaves), introduced one per step. Caption: "stop when E_m < θ_r".',
    mo: ['Stop when E_m < θ_r.', 'θ_r = 0.5: four leaves.', 'θ_r = 0.2: five.', 'θ_r = 0.05: eight.'],
    vo: "Stop splitting a node when its error E m falls below a threshold, theta r. Then each leaf stores its average, and the tree draws a staircase: piecewise constant, with jumps at the leaf boundaries. {s1} With theta r at 0.5, four leaves, a rough outline. {s2} At 0.2, five: a dip around six appears. {s3} At 0.05, eight leaves, chasing small wiggles in individual points. Smaller thresholds give bigger trees and a closer fit to the training data, until they start fitting the noise.",
    why: 'The complexity parameter for regression trees, computed.',
    svg: () => {
      let s = hd('How far to split') + fm(560, 50, 'stop when E_m < θ_r', { s: 18, c: 'a' });
      const strip = (k, th, lab) => {
        const M = frame2(150, 150 + k * 140, 95, 18);
        const T = DATA['tree' + th];
        const L = leaves(T);
        return line(...M(0, 0), ...M(8, 0), '#3a3f4a', { sw: 1 }) + REG.map(p => `<circle cx="${M(...p)[0]}" cy="${M(...p)[1]}" r="3.6" fill="${col('b')}"/>`).join('') +
          L.map(l => line(...M(l.lo, l.leaf), ...M(l.hi, l.leaf), 'g', { sw: 2.6 })).join('') + t(40, 150 + k * 140, `θ_r = ${th}`, { s: 17, c: 'a', w: 700, m: 1 }) + cap(40, 174 + k * 140, `${L.length} leaves`, { s: 15, c: 'g' });
      };
      return s + frag(1, strip(0, '0.5')) + frag(2, strip(1, '0.2')) + frag(3, strip(2, '0.05'));
    } });

  add({ s: 4, ti: 'Pause: a leaf\'s value and error', b: '1.19',
    tech: PAUSE + ' A leaf box with four outputs: 1, 2, 3, 6 as number cells. Question: "What does this node predict, and what is E_m?" Step 1: g_m = 3 (the mean); E_m = (4 + 1 + 0 + 9)/4 = 3.5, with the squared deviations shown under each cell.',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Your turn. Four outputs reach a node: one, two, three and six. What does the node predict, and what's its error, E m? <gap 4> {s1} It predicts their mean: twelve over four, three. The squared differences from three are four, one, zero and nine. Their average, fourteen over four, is 3.5.",
    why: 'Practice the leaf value and the node error.',
    svg: () => hd('Your turn') + pz() + t(500, 110, 'four outputs reach a node', { a: 'middle', s: 20, w: 700 }) + cells(380, 140, [1, 2, 3, 6], { w: 56, h: 50, s: 22, c: 'b' }) +
      t(500, 240, 'what does it predict, and what is E_m?', { a: 'middle', s: 19, c: 'i' }) +
      frag(1, cells(380, 280, ['4', '1', '0', '9'], { w: 56, h: 40, s: 18, c: 'a' }) + cap(370, 305, '(r − 3)²', { a: 'end', s: 14 }) +
        box(250, 360, 500, 110, 'g', { fo: 0.08 }) + fm(280, 402, 'g_m = 12 / 4 = 3', { s: 22, c: 'g' }) + fm(280, 444, 'E_m = 14 / 4 = 3.5', { s: 22, c: 'g' })) });

  add({ s: 4, ti: 'Other leaves', b: '1.20',
    tech: 'Three cards. Median: "robust when outputs are noisy". Worst-case error: E_m = max_j max_t |r^t − g_mj|: "bounds every residual". Linear leaf: g_m(x) = w_mᵀx + w_m0, with a small sketch of a sloped segment per leaf instead of a flat one: "smaller trees, more work per leaf". Steps 1, 2 reveal the second and third cards.',
    mo: ['The median.', 'The worst error.', 'A line per leaf.'],
    vo: "Variations are easy. If the outputs are noisy, use the median instead of the mean in each leaf: one wild value can't drag it. {s1} Instead of the mean squared error, you can measure the worst error at a node, the largest gap between any output and its leaf's value. Stop when that's small, and you guarantee no training point is off by more than the threshold. {s2} Or, instead of a constant in each leaf, fit a straight line to the points that land there. Each leaf then follows the trend, so the tree needs fewer leaves, at the cost of more computing in each one.",
    why: 'The source\'s variants on the regression leaf.',
    svg: () => {
      let s = hd('Other leaves') + card(40, 90, 290, 220, 'median', [], 'b', { ts: 20 }) + t(60, 160, 'instead of the mean', { s: 16 }) + t(60, 196, 'robust when outputs', { s: 16, c: 'd' }) + t(60, 220, 'are noisy', { s: 16, c: 'd' });
      s += frag(1, card(355, 90, 290, 220, 'worst error', [], 'a', { ts: 20 }) + fm(375, 160, 'E_m = max |r − g|', { s: 17 }) + t(375, 200, 'stop when small:', { s: 16, c: 'd' }) + t(375, 224, 'no residual exceeds θ', { s: 16, c: 'd' }));
      const M = frame2(700, 262, 30, 20);
      return s + frag(2, card(670, 90, 290, 220, 'a line per leaf', [], 'g', { ts: 20 }) + fm(690, 160, 'g_m(x) = w_mᵀx + w_m0', { s: 16 }) +
        line(...M(0, 1), ...M(2.5, 2.2), 'g', { sw: 3 }) + line(...M(2.5, -0.5), ...M(5, 1.5), 'g', { sw: 3 }) + line(...M(5, 2.8), ...M(8, 1.2), 'g', { sw: 3 }) + cap(690, 300, 'fewer leaves, more work each', { s: 14 }));
    } });

  /* ============ S5 · Pruning ============ */
  add({ s: 5, ti: 'Prepruning', b: '1.21',
    tech: 'A growing tree; one node holds 3 instances out of 200 (1.5 %), marked "too few: stop". Rule card: "don\'t split a node holding less than, say, 5 % of the training data". Step 1: "stopping early = prepruning".',
    mo: ['A rule of thumb.', 'Prepruning.'],
    vo: "Thresholds on impurity are one way to stop. Another: don't split a node that holds too few training instances, say fewer than five percent of the training set, however impure it is. Any decision based on so few points mostly reflects chance: it adds variance, and hurts on new data. {s1} Stopping the tree before it's full like this is called prepruning.",
    why: 'Prepruning by a minimum node size.',
    svg: () => hd('Prepruning') + tn(300, 120, 'N = 200') + te(270, 138, 200, 210, '') + te(330, 138, 400, 210, '') + tn(200, 230, '140') + tn(400, 230, '60') + te(375, 248, 330, 320, '') + te(425, 248, 470, 320, '') +
      tn(330, 340, '57') + box(420, 320, 100, 40, 'r', { fo: 0.1, rx: 4 }) + t(470, 346, '3 (1.5 %)', { a: 'middle', s: 14, c: 'r', w: 700 }) + cap(530, 346, 'too few: make it a leaf', { c: 'r' }) +
      box(560, 100, 400, 110, 'a', { fo: 0.08 }) + t(580, 140, "don't split a node holding", { s: 18 }) + t(580, 172, 'less than, say, 5 % of the data', { s: 18, c: 'a', w: 700 }) +
      frag(1, t(500, 460, 'stopping early: prepruning', { a: 'middle', s: 24, c: 'g', w: 800 })) });

  add({ s: 5, ti: 'Postpruning', b: '1.22',
    tech: 'The regression set: a full tree grown to θ_r = 0.02 (13 leaves, thin grey staircase) on the 20 training points (blue); 12 pruning points (hollow, cyan). Step 1: one decision highlighted: the subtree on 5.60 < x ≤ 7.08 below the cut 6.36: on its 4 pruning points, subtree squared error 4.54, single leaf 4.20 → pruned. Step 2: the pruned tree (green, 6 leaves); pruning-set squared error 7.42 → 6.16.',
    mo: ['A full tree and a held-out pruning set.', 'One subtree on trial.', 'After pruning.'],
    vo: "The other way works better in practice: postpruning. Grow the tree all the way, then cut back. First set aside part of the labelled data as a pruning set, never used for growing. Here, the full tree has thirteen leaves and hugs every training point. The hollow circles are the pruning set. {s1} Now go bottom up. For each subtree, ask: would a single leaf, the average of the training points it covers, do any worse on the pruning set? This subtree, below the cut at 6.36, has squared error 4.54 on its four pruning points. A single leaf scores 4.20. Not worse, so the subtree goes. {s2} After every check, six leaves remain, and the error on the pruning set falls from 7.42 to 6.16.",
    why: 'Reduced-error postpruning, computed step by step.',
    svg: () => {
      const L = DATA.pruneLog.find(r => r.w === 6.36);
      let s = hd('Postpruning') + regAxes() + stairs(DATA.full, 'd', { sw: 2 }) + regPts(REG, 'b', { r: 4 }) + regPts(REGP, 'c', { r: 6, hollow: 1 }) +
        cap(90, 96, '● training (20)    ○ pruning set (12)    grey: the full tree, 13 leaves', { s: 14, c: 'i' });
      s += frag(1, `<rect x="${MR(L.lo, 0)[0]}" y="112" width="${MR(L.hi, 0)[0] - MR(L.lo, 0)[0]}" height="318" fill="${col('a')}" fill-opacity=".1" stroke="${col('a')}" stroke-width="1.5"/>` +
        box(90, 462, 560, 88, 'a', { fo: 0.1 }) + t(110, 490, `the subtree below x ≤ ${L.w}: ${L.nP} pruning points`, { s: 15 }) + fm(110, 520, `subtree ${L.sub.toFixed(2)}  ·  leaf ${L.leaf.toFixed(2)}`, { s: 17 }) + t(420, 520, 'leaf no worse: prune', { s: 16, c: 'g', w: 700 }));
      return s + frag(2, stairs(DATA.pruned, 'g', { sw: 3.5 }) + t(690, 490, `pruned: ${leaves(DATA.pruned).length} leaves`, { s: 17, c: 'g', w: 700 }) + t(690, 520, 'pruning-set error 7.42 → 6.16', { s: 15, c: 'g' }));
    } });

  add({ s: 5, ti: 'Pause: prune or keep?', b: '1.23',
    tech: PAUSE + ' A subtree (oval with two leaves) vs a single leaf, side by side, with their pruning-set scores: subtree 3 mistakes, leaf 3 mistakes. Question: "Prune or keep?" Step 1: "prune: no worse, and simpler" with a green tick.',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Your turn. On the pruning set, a subtree makes three mistakes. Replaced by a single leaf, the node would also make three. Prune it, or keep it? <gap 4> {s1} Prune it. The leaf does no worse on data the tree never saw, so the extra questions buy nothing. When the evidence is even, the simpler tree wins.",
    why: 'The tie rule of reduced-error pruning.',
    svg: () => hd('Your turn') + pz() + tn(260, 150, 'x₃ ≤ 2.5') + te(230, 168, 180, 240, '') + te(290, 168, 340, 240, '') + tl(180, 258, '●', 'b') + tl(340, 258, '■', 'a') + t(260, 330, 'subtree: 3 mistakes', { a: 'middle', s: 19, w: 700 }) +
      tl(720, 200, '●', 'b', { w: 70, h: 50, s: 22 }) + t(720, 330, 'one leaf: 3 mistakes', { a: 'middle', s: 19, w: 700 }) + t(500, 390, 'prune or keep?', { a: 'middle', s: 22, c: 'i', w: 700 }) +
      frag(1, box(250, 420, 500, 70, 'g', { fo: 0.08 }) + t(500, 463, 'prune: no worse, and simpler', { a: 'middle', s: 22, c: 'g', w: 700 }) + check(720, 468, 'g', 28)) });

  add({ s: 5, ti: 'Before or after', b: '1.24',
    tech: 'Two columns. Prepruning (gold): stop early · fast · may stop before a useful split. Postpruning (green): grow fully, then cut · slower · usually more accurate. Step 1: note: the pruning set is separate from the validation set used to compare models.',
    mo: ['Two ways to keep trees small.', 'Keep the sets apart.'],
    vo: "Prepruning is faster: you never grow what you'll throw away. But it can stop just before a split that would have paid off further down. Postpruning costs more, growing the whole tree first, but it generally gives more accurate trees, because it judges each subtree after seeing what it leads to. {s1} One caution: the pruning set is its own slice of data, separate from any validation set you later use to compare models.",
    why: 'Compares the two pruning strategies.',
    svg: () => hd('Before or after') + card(60, 90, 400, 250, 'prepruning', [], 'a', { ts: 22 }) + ['stop early', 'fast', 'may stop just before', 'a useful split'].map((l, i) => t(80, 160 + i * 34, (i < 3 ? '· ' : '  ') + l, { s: 18 })).join('') +
      card(540, 90, 400, 250, 'postpruning', [], 'g', { ts: 22 }) + ['grow fully, then cut back', 'slower', 'usually more accurate'].map((l, i) => t(560, 160 + i * 34, '· ' + l, { s: 18 })).join('') +
      frag(1, t(500, 420, 'the pruning set is separate from the validation set', { a: 'middle', s: 19, c: 'i' })) });

  /* ============ S6 · Outro ============ */
  add({ s: 6, ti: 'Ask, split, repeat, cut back', b: '1.25',
    tech: 'Four boxes in a loop: ask every question → keep the purest split → recurse → cut back on held-out data. Step 1: the tree from the cold open, with its two paths read out as sentences in faint text: "IF x₁ ≤ 4.2 THEN ●"; tease "every path is a rule". Step 2: title "Ask, Split, Repeat" in green.',
    mo: ['The recipe.', 'Paths as sentences.', 'Ask, Split, Repeat.'],
    vo: "So that's the recipe. At each node, try every simple question, keep the one that leaves the purest pieces, by entropy or Gini for classes, squared error for numbers, and repeat on each piece. Then stop early, or better, grow fully and prune back against data the tree hasn't seen. {s1} And notice that every path from the root to a leaf reads as a sentence: if x one is at most 4.2, then circle. A tree is a set of rules waiting to be written down. {s2} Ask, split, repeat.",
    why: 'Recap and a tease of rule extraction.',
    svg: () => hd('Ask, split, repeat, cut back') + ['try every question', 'keep the purest', 'repeat on each piece', 'prune on held-out data'].map((l, i) => box(40 + i * 240, 110, 200, 70, ['v', 'c', 'b', 'r'][i], { fo: 0.1, l, ls: 16 }) + (i < 3 ? arr(242 + i * 240, 145, 278 + i * 240, 145, 's') : '')).join('') +
      frag(1, fm(140, 260, `IF x₁ ≤ ${W1} THEN ●`, { s: 20, c: 'b' }) + fm(140, 296, `IF x₁ > ${W1} AND x₂ ≤ ${W2} THEN ●`, { s: 20, c: 'b' }) + fm(140, 332, `IF x₁ > ${W1} AND x₂ > ${W2} THEN ■`, { s: 20, c: 'a' }) + cap(140, 372, 'every path is a rule', { s: 17, c: 'i' })) +
      frag(2, t(500, 480, 'Ask, Split, Repeat', { a: 'middle', s: 50, c: 'g', w: 800 })) });

  // numbering and timing: d defaults to an estimate from the narration (2.55 words a second, plus gaps, plus 2 s)
  let start = 0;
  F.forEach((f, i) => {
    f.no = i + 1;
    if (f.d == null) {
      const words = f.vo.replace(/\{s\d+\}|<gap [\d.]+>/g, ' ').split(/\s+/).filter(Boolean).length;
      const gaps = [...f.vo.matchAll(/<gap ([\d.]+)>/g)].reduce((a, m) => a + +m[1], 0);
      f.d = Math.round(words / 2.55 + gaps + 2);
    }
    f.start = start; start += f.d;
  });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: start };
})(typeof window !== 'undefined' ? window : globalThis);
