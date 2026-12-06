/* Storyboard data for "Branches Into Rules": one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when left out) · b: outline beat ids (OUTLINE.md, part 2)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   Every number on screen is computed (scratchpad/dt/p2data.py): a made-up 200-customer renewal set and its tree's rules,
   a 70-point covering set grown into rules by Foil's gain, and a 100-point diagonal set (univariate tree vs one linear node).
   DATA below is generated. The video stands alone. */
(function (G) {
  const D = G.SB_DRAW;
  const { box, pill, arr, line, frag, fragOut, card, check, cross, strike, ring, plane, grid, dot, cells, banner, pl, col, e, g } = D;
  // text with subscripts: 'N_m' draws the letters after _ as a subscript (the kit's t() would print the underscore)
  const t = (x, y, s, o = {}) => {
    if (typeof s !== 'string' || !/_[A-Za-z0-9]/.test(s)) return D.t(x, y, s, o);
    const size = o.s || 18, sh = Math.round(size * 0.28);
    const parts = s.split(/_([A-Za-z0-9]+)/);
    const body = parts.map((p, i) => i % 2 ? `<tspan dy="${sh}" font-size="${Math.round(size * 0.72)}">${e(p)}</tspan>` : i ? `<tspan dy="${-sh}">${e(p) || '​'}</tspan>` : e(p)).join('');
    return `<text x="${x}" y="${y}" font-size="${size}" fill="${col(o.c)}" text-anchor="${o.a || 'start'}" font-weight="${o.w || 500}"${o.m ? ' class="mono" xml:space="preserve"' : ''}>${body}</text>`;
  };
  const fm = (x, y, s, o = {}) => t(x, y, s, { s: 20, m: 1, ...o });
  const DATA = {"rules":[{"rule":"months > 18.5 AND plan = A","n":39,"support":0.195,"y":0.77},{"rule":"months > 18.5 AND plan = B","n":54,"support":0.27,"y":0.72},{"rule":"months > 18.5 AND plan = C","n":29,"support":0.145,"y":0.48},{"rule":"months \u2264 18.5 AND calls > 2.5","n":28,"support":0.14,"y":0.29},{"rule":"months \u2264 18.5 AND calls \u2264 2.5","n":50,"support":0.25,"y":0.54}],"planA":{"new_n":25,"new_y":0.68,"all_n":64,"all_y":0.73},"pos":[[8.68,2.79],[1.63,7.97],[2.65,7.68],[1.45,7.64],[8.34,1.41],[1.18,7.13],[3.94,8.03],[6.53,1.42],[1.35,6.35],[2.98,7.44],[4.25,6.25],[8.86,2.4],[3.38,8.84],[6.57,1.22],[6.02,1.55],[1.42,5.96],[2.08,7.63],[2.86,6.9],[2.18,8.34],[3.55,7.71]],"neg":[[6.15,6.09],[6.51,6.14],[0.35,6.55],[5.84,2.18],[4.2,2.38],[7.61,8.52],[6.77,4.17],[4.76,5.55],[5.96,9.45],[0.17,1.9],[9.44,2.51],[5.11,9.16],[6.55,4.88],[7.02,9.78],[9.41,1.81],[1.4,2.88],[0.73,3.24],[6.87,7.7],[4.61,6.39],[9.18,8.8],[7.77,9.07],[4.18,1.56],[4.74,3.7],[6.52,6.8],[0.58,3.95],[8.5,6.49],[7.91,6.22],[7.84,9.96],[7.13,8.62],[9.73,7.41],[8.13,0.79],[0.36,9.23],[2.38,3.05],[0.3,7.99],[9.11,6.9],[8.55,7.11],[2.52,0.08],[8.8,6.23],[0.63,5.51],[5.89,2.93],[1.44,3.09],[3.94,1.03],[7.06,8.55],[0.93,5.0],[2.45,2.85],[7.47,9.77],[2.79,5.43],[3.1,0.62],[6.88,7.47],[6.48,5.75]],"cover":[{"rule":[[0,"<=",4.43],[1,">",5.73],[0,">",0.77]],"steps":[{"cond":[0,"<=",4.43],"gain":8.61,"p":14,"n":18},{"cond":[1,">",5.73],"gain":12.78,"p":14,"n":3},{"cond":[0,">",0.77],"gain":3.92,"p":14,"n":0}],"covered":14},{"rule":[[1,"<=",2.82],[0,">",5.93],[0,"<=",9.13],[1,">",1.0]],"steps":[{"cond":[1,"<=",2.82],"gain":10.84,"p":6,"n":10},{"cond":[0,">",5.93],"gain":4.98,"p":6,"n":3},{"cond":[0,"<=",9.13],"gain":2.18,"p":6,"n":1},{"cond":[1,">",1.0],"gain":1.33,"p":6,"n":0}],"covered":6}],"coverBoxes":[[[0.77,5.73],[4.43,10]],[[5.93,1.0],[9.13,2.82]]],"foil":[4.0,3.51],"rvm":[0.5,0.667],"ob":[[1.29,4.99,1],[6.01,0.29,0],[1.48,9.28,1],[0.7,1.3,1],[9.48,6.22,0],[3.69,5.11,1],[6.63,2.75,0],[1.38,7.88,1],[6.7,5.12,0],[8.17,5.49,0],[9.81,2.05,0],[5.54,4.84,0],[3.53,5.92,1],[2.35,8.02,1],[8.67,1.29,0],[4.67,2.77,0],[0.83,8.96,1],[4.3,1.48,0],[6.73,2.02,0],[9.01,2.17,0],[0.33,2.01,1],[3.46,4.69,1],[9.06,6.97,0],[3.39,0.17,0],[1.6,9.96,1],[4.6,6.91,1],[0.55,0.34,0],[8.46,5.88,0],[3.09,3.17,0],[0.89,1.73,1],[0.25,8.39,1],[4.66,1.27,0],[7.39,1.96,0],[0.62,5.98,1],[8.96,0.27,0],[8.05,1.9,0],[0.93,0.18,0],[2.93,7.27,1],[4.93,8.53,1],[2.17,3.15,1],[2.58,9.78,1],[9.41,3.41,0],[4.36,3.14,0],[7.47,0.4,0],[0.67,4.04,1],[2.45,8.45,1],[7.42,5.46,0],[7.81,9.28,1],[1.5,6.26,1],[1.44,4.43,1],[7.86,8.95,1],[7.59,0.35,0],[3.59,1.63,0],[9.99,1.44,0],[2.44,3.57,1],[0.61,8.7,1],[6.36,1.6,0],[4.98,0.79,0],[6.11,2.32,0],[0.39,1.15,1],[5.55,6.37,1],[3.25,6.43,1],[3.52,1.31,0],[3.15,3.95,1],[9.13,1.16,0],[0.86,5.62,1],[9.63,9.07,0],[7.0,0.67,0],[8.06,6.83,0],[1.44,4.65,1],[0.49,8.02,1],[7.19,8.05,1],[7.6,2.67,0],[7.9,2.49,0],[1.38,3.9,1],[4.98,2.86,0],[6.06,6.03,0],[2.4,6.23,1],[3.57,7.35,1],[2.9,7.99,1],[4.15,5.53,1],[6.73,5.18,0],[2.58,9.79,1],[0.96,3.25,1],[5.49,0.29,0],[1.55,7.99,1],[7.84,6.37,0],[9.02,7.56,0],[2.99,6.45,1],[3.4,7.5,1],[3.85,1.53,0],[8.76,6.9,0],[7.45,5.6,0],[7.83,4.48,0],[5.66,0.63,0],[5.55,8.15,1],[7.06,8.03,1],[4.96,8.81,1],[1.08,8.76,1],[3.71,0.91,0]],"obLeaves":[{"lo":[0,0],"hi":[2.63,0.745],"k":0},{"lo":[0,0.745],"hi":[2.63,3.21],"k":1},{"lo":[2.63,0],"hi":[3.58,3.21],"k":0},{"lo":[0,3.21],"hi":[3.58,10],"k":1},{"lo":[3.58,0],"hi":[5.605,4.975],"k":0},{"lo":[3.58,4.975],"hi":[5.605,7.795],"k":1},{"lo":[5.605,0],"hi":[10,7.795],"k":0},{"lo":[3.58,7.795],"hi":[8.745,10],"k":1},{"lo":[8.745,7.795],"hi":[10,10],"k":0}],"lin":{"w":[-1,1],"w0":-0.3,"errors":0,"lda_errors":2},"obCounts":[51,49],"space":{"d2":[198,19800],"d10":[990,17725756883394560],"p3":495},"cls":[[0.8,7.6,0],[1.6,6.4,0],[2.5,8.2,0],[3.1,5.9,0],[0.9,2.8,0],[1.8,1.6,0],[2.9,3.4,0],[3.4,1.1,0],[5.3,3.6,0],[6.8,2.1,0],[7.9,3.9,0],[5.0,7.8,1],[6.2,6.6,1],[7.4,8.3,1],[5.7,5.6,1],[8.4,6.9,1],[7.0,5.2,1]],"W":[4.2,4.55]};

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'Rules from trees', fam: 'em' },
    { id: 'S2', name: 'Rules learned directly', fam: 'se' },
    { id: 'S3', name: 'Beyond one input', fam: 'ac' },
    { id: 'S4', name: 'Where trees fit', fam: 'em' },
    { id: 'S5', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  const add = f => F.push(f);
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const pz = () => ring(930, 62, 4, { l: 'pause · 4 s' });
  const PAUSE = 'Pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';

  /* ---- tree pieces ---- */
  const tn = (x, y, s, c = 'v', o = {}) => {
    const rx = o.rx || Math.max(46, s.length * (o.s || 15) * 0.31 + 18), ry = o.ry || 21;
    return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${col(c)}" fill-opacity=".13" stroke="${col(c)}" stroke-width="2"/>` + t(x, y + 5, s, { a: 'middle', s: o.s || 15, m: 1, c: o.tc || 'i', w: 600 });
  };
  const tl = (x, y, s, c = 'g', o = {}) => {
    const w = o.w || Math.max(44, String(s).length * 10 + 22), h = o.h || 36;
    return box(x - w / 2, y - h / 2, w, h, c, { fo: 0.14, rx: 4 }) + t(x, y + 6, String(s), { a: 'middle', s: o.s || 16, c: o.tc || c, w: 700, m: o.m });
  };
  const te = (x1, y1, x2, y2, s, o = {}) => line(x1, y1, x2, y2, 's', { sw: 1.8 }) + (s ? t((x1 + x2) / 2 + (x2 < x1 ? -8 : 8), (y1 + y2) / 2 - 2, s, { a: x2 < x1 ? 'end' : 'start', s: 13, c: 'd', it: 1 }) : '');
  const hl = (x1, y1, x2, y2) => line(x1, y1, x2, y2, 'g', { sw: 5, op: 0.55 });
  const mk = (x, y, k, o = {}) => k ? `<rect x="${x - 7}" y="${y - 7}" width="14" height="14" fill="${col('a')}" fill-opacity="${o.fo != null ? o.fo : 0.25}" stroke="${col('a')}" stroke-width="2"/>`
    : `<circle cx="${x}" cy="${y}" r="7.5" fill="${col('b')}" fill-opacity="${o.fo != null ? o.fo : 0.25}" stroke="${col('b')}" stroke-width="2"/>`;
  const mks = (x, y, k) => k ? `<rect x="${x - 4}" y="${y - 4}" width="8" height="8" fill="${col('a')}" fill-opacity=".5" stroke="${col('a')}" stroke-width="1.5"/>`
    : `<circle cx="${x}" cy="${y}" r="4.2" fill="${col('b')}" fill-opacity=".5" stroke="${col('b')}" stroke-width="1.5"/>`;

  /* ---- the made-up renewal tree ---- */
  const RU = DATA.rules; // A, B, C (months > 18.5), calls > 2.5, calls ≤ 2.5 (months ≤ 18.5)
  const rc = y => y >= 0.7 ? 'g' : y >= 0.45 ? 'a' : 'r';
  const f2 = v => v.toFixed(2);
  const renewTree = (o = {}) => {
    let s = tn(290, 120, 'months > 18.5', 'v', { s: 15 }) + te(250, 138, 160, 212, 'Yes') + te(330, 138, 420, 212, 'No') +
      tn(160, 230, 'plan?', 'c') + tn(420, 230, 'calls > 2.5', 'v', { s: 15 });
    s += te(140, 250, 70, 332, 'A') + te(160, 252, 160, 332, '') + t(168, 300, 'B', { s: 13, c: 'd', it: 1 }) + te(180, 250, 250, 332, 'C') +
      te(400, 250, 360, 332, 'Yes') + te(440, 250, 480, 332, 'No');
    const L = [[70, RU[0].y], [160, RU[1].y], [250, RU[2].y], [360, RU[3].y], [480, RU[4].y]];
    s += L.map(([x, y]) => tl(x, 350, f2(y), rc(y), { m: 1 })).join('');
    return s;
  };

  /* ---- the covering set ---- */
  const MC = plane(70, 520, 42); // 0..10 → x 70..490, y 520..100
  const covPts = () => DATA.neg.map(([a, b]) => { const [x, y] = MC(a, b); return `<circle cx="${x}" cy="${y}" r="4.5" fill="none" stroke="${col('d')}" stroke-width="1.6"/>`; }).join('') +
    DATA.pos.map(([a, b]) => { const [x, y] = MC(a, b); return `<circle cx="${x}" cy="${y}" r="5.5" fill="${col('g')}" stroke="${col('g')}" stroke-width="1.5"/>`; }).join('');
  const cbox = (i, c, o = {}) => { const [lo, hi] = DATA.coverBoxes[i]; const [x1, y1] = MC(lo[0], hi[1]), [x2, y2] = MC(hi[0], lo[1]); return box(x1, y1, x2 - x1, y2 - y1, c, { fo: o.fo != null ? o.fo : 0.08, rx: 2, dash: o.dash, sw: 2.2 }); };
  const cond = ([j, op, v]) => `x${j ? '₂' : '₁'} ${op === '<=' ? '≤' : '>'} ${v}`;
  const R1 = DATA.cover[0], R2 = DATA.cover[1];

  /* ---- the diagonal set ---- */
  const OB = DATA.ob, OL = DATA.obLeaves;

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'Read a path aloud', b: '2.1',
    tech: 'Left: a regression tree on a made-up set of 200 customers: root "months > 18.5"; Yes → "plan?" with leaves A 0.77 · B 0.72 · C 0.48; No → "calls > 2.5" with leaves Yes 0.29 · No 0.54 (computed renewal rates; leaves coloured green ≥ 0.7, gold, red < 0.45). Caption: renewal rate among the customers reaching each leaf. Step 1: the path root → plan → A glows green; right: "More than 18.5 months, on plan A: 77% renew." Step 2: the path root → calls → Yes glows; "18.5 months or less, three or more support calls: 29% renew." Step 3: "every path is one sentence".',
    mo: ['A tree about customers.', 'One path, read aloud.', 'Another path.', 'Every path is a sentence.'],
    vo: "Here is a tree that predicts whether customers renew a subscription. The data is made up: two hundred customers, with how many months they've been a customer, how many support calls they've made, and which plan they're on. Each leaf holds the share of customers reaching it who renewed. {s1} Now read one path aloud. More than 18.5 months as a customer, and on plan A: seventy-seven percent renew. {s2} Another. 18.5 months or less, and three or more support calls: only twenty-nine percent. {s3} Every path from the root to a leaf is one sentence. Which means the whole tree can be written down as a list of rules.",
    why: 'Opens on the idea the video is built on: a path is a rule.',
    svg: () => {
      let s = renewTree() + cap(40, 410, 'each leaf: share of the customers reaching it who renewed', { s: 14 }) + cap(40, 432, 'made-up data: 200 customers', { s: 14 });
      s += frag(1, hl(250, 138, 160, 212) + hl(140, 250, 70, 332) + t(560, 150, 'More than 18.5 months, on plan A:', { s: 19, w: 600 }) + t(560, 182, `${Math.round(RU[0].y * 100)}% renew.`, { s: 22, c: 'g', w: 800 }));
      s += frag(2, hl(330, 138, 420, 212) + hl(400, 250, 360, 332) + t(560, 250, '18.5 months or less, three or more', { s: 19, w: 600 }) + t(560, 276, 'support calls:', { s: 19, w: 600 }) + t(560, 308, `${Math.round(RU[3].y * 100)}% renew.`, { s: 22, c: 'r', w: 800 }));
      return s + frag(3, t(560, 400, 'every path is one sentence', { s: 21, c: 'i', w: 700 }));
    } });

  add({ s: 0, ti: 'Title: Branches Into Rules', b: '2.2',
    tech: 'Title "Branches Into Rules", subtitle "Reading trees as rules, learning rules directly, and bending the splits". Step 1: three numbered stops: 1 rules from trees · 2 rules learned directly · 3 nodes that test more than one input.',
    mo: ['Branches Into Rules.', 'Three stops.'],
    vo: "Branches Into Rules. {s1} First, turning a tree into rules, and why that's useful. Then a way to learn rules directly from data, one rule at a time, without growing a tree at all. And finally, trees whose questions look at several inputs at once, so the splits can slant and curve.",
    why: 'Names the three things the video teaches.',
    svg: () => t(500, 160, 'Branches Into Rules', { a: 'middle', s: 60, w: 800 }) + t(500, 210, 'Reading trees as rules, learning rules directly, and bending the splits', { a: 'middle', s: 21, c: 'd' }) +
      frag(1, [['rules from trees', 'paths, support, pruning', 'g'], ['rules learned directly', 'sequential covering', 'v'], ['bent splits', 'multivariate nodes', 'c']].map(([a, b, c], i) =>
        `<circle cx="${200 + i * 300}" cy="330" r="26" fill="${col(c)}" fill-opacity=".15" stroke="${col(c)}" stroke-width="2.5"/>` + t(200 + i * 300, 339, String(i + 1), { a: 'middle', s: 24, c, w: 800 }) +
        t(200 + i * 300, 392, a, { a: 'middle', s: 19, w: 700 }) + t(200 + i * 300, 420, b, { a: 'middle', s: 15, c: 'd' }) + (i < 2 ? arr(236 + i * 300, 330, 464 + i * 300, 330, 's', { sw: 1.6 }) : '')).join('')) });

  /* ============ S1 · Rules from trees ============ */
  add({ s: 1, ti: 'Trees pick their own inputs', b: '2.3',
    tech: 'Left: the renewal tree. Right: the inputs recorded for each customer: months ✓ (root), calls ✓, plan ✓, age ✗, region ✗ (two extra inputs, supposed, that the tree never asks about). Step 1: "nearer the root: matters across more of the data" with months highlighted. Step 2: a flow: tree → {months, calls, plan} → "another learner".',
    mo: ['Inputs the tree used.', 'The root matters most.', 'Feature selection for free.'],
    vo: "Notice which inputs the tree uses. Suppose the records also held each customer's age and region. The tree never asks about them: growing it, no question on age or region ever beat the others. So a univariate tree does its own feature selection. {s1} And position carries meaning. The question at the root applies to every customer; one deep down applies to a few. Inputs tested near the root matter more, across the data as a whole. {s2} You can use that directly: grow a tree, keep just the inputs it asked about, and hand those to a different learning method.",
    why: 'Feature selection as a side effect of tree growth.',
    svg: () => {
      let s = hd('Trees pick their own inputs') + g(renewTree(), { y: 20 });
      const ins = [['months', 1, 'root'], ['calls', 1, ''], ['plan', 1, ''], ['age', 0, 'never asked'], ['region', 0, 'never asked']];
      s += t(600, 120, 'inputs on record', { s: 15, c: 'd', w: 700 }) + ins.map(([n, u, note], i) => t(620, 158 + i * 34, n, { s: 19, m: 1, c: u ? 'i' : 'd' }) + (u ? check(740, 158 + i * 34, 'g', 20) : cross(740, 158 + i * 34, 'r', 20)) + (note ? cap(765, 157 + i * 34, note, { s: 14 }) : '')).join('');
      s += frag(1, box(606, 136, 120, 32, 'v', { fo: 0.08, rx: 6 }) + t(600, 350, 'nearer the root: matters to more of the data', { s: 16, c: 'v', w: 600 }));
      return s + frag(2, box(560, 410, 86, 44, 'v', { l: 'tree', ls: 16 }) + arr(646, 432, 672, 432, 's') + box(672, 410, 196, 44, 'g', { l: 'months, calls, plan', ls: 14 }) + arr(868, 432, 894, 432, 's') + box(894, 410, 90, 44, 'b', { l: 'learner', ls: 15 }) +
        cap(560, 480, 'keep only the inputs the tree used', { s: 14 }));
    } });

  const ruleRows = () => RU.map((r, i) => {
    const c = r.rule.replace(/(months|calls|plan)/g, '$1');
    return `R${i + 1}  IF ${c.padEnd(30)}THEN y = ${f2(r.y)}`;
  });
  add({ s: 1, ti: 'Paths into rules', b: '2.4',
    tech: 'The five paths of the renewal tree as IF–THEN rules in mono, THEN aligned: R1 IF months > 18.5 AND plan = A THEN y = 0.77 · R2 … B 0.72 · R3 … C 0.48 · R4 IF months ≤ 18.5 AND calls > 2.5 THEN y = 0.29 · R5 … ≤ 2.5 0.54. Step 1: a support column (computed): 39 · 54 · 29 · 28 · 50 customers of 200 = 0.195 · 0.27 · 0.145 · 0.14 · 0.25. Step 2: "supports add to 1: a tree\'s paths never overlap and leave nothing out".',
    mo: ['Five paths, five rules.', 'Rule support.', 'They add to one.'],
    vo: "Each path is a conjunction: all of its tests must hold to reach the leaf. So write each one as an if-then rule. If months is above 18.5 and the plan is A, then y is 0.77. Five leaves, five rules: together they're called a rule base. Anyone who knows the business can read it, check it, and argue with it. The rules show what matters: tenure first; among long-standing customers, the plan; among newer ones, support calls. {s1} For each rule you can also count the share of training data it covers, its support. Rule two covers fifty-four of the two hundred customers, 0.27. {s2} For rules from a tree, the supports add up to one, because every customer follows exactly one path.",
    why: 'The basic conversion, and rule support.',
    svg: () => hd('Paths into rules') + t(50, 105, 'rule', { s: 14, c: 'd', w: 700 }) + ruleRows().map((r, i) => fm(50, 145 + i * 46, r, { s: 17 })).join('') +
      frag(1, t(720, 105, 'support', { s: 14, c: 'd', w: 700 }) + RU.map((r, i) => fm(720, 145 + i * 46, `${String(r.n).padStart(2)} of 200 = ${r.support}`, { s: 17, c: 'c' })).join('')) +
      frag(2, t(500, 420, `${RU.map(r => r.support).join(' + ')} = 1`, { a: 'middle', s: 18, m: 1, c: 'g' }) + cap(500, 455, 'every customer follows exactly one path', { a: 'middle', s: 16 })) });

  const W1 = DATA.W[0], W2 = DATA.W[1];
  add({ s: 1, ti: 'One class, several leaves', b: '2.5',
    tech: 'Left: 17 points (11 blue circles, 6 gold squares) with a two-question tree\'s cuts: x₁ = 4.2 (whole height) and x₂ = 4.55 (right of 4.2 only); regions tinted: left and lower right blue, upper right gold. Right: its three rules, one per leaf: IF x₁ ≤ 4.2 THEN ● · IF x₁ > 4.2 AND x₂ ≤ 4.55 THEN ● · IF x₁ > 4.2 AND x₂ > 4.55 THEN ■. Step 1: the two circle rules merge into one, joined by OR, in a green box; both blue regions get a green outline. Step 2: "a class can be a union of separate patches".',
    mo: ['A classification tree\'s rules.', 'OR them together.', 'Disjoint patches.'],
    vo: "For classification, several leaves can carry the same class. Here's a two-question tree on seventeen points: is x one at most 4.2, and if not, is x two at most 4.55? Three leaves, so three rules, and two of them say circle. {s1} Combine those with an or. If x one is at most 4.2, or x one is above 4.2 and x two is at most 4.55, then circle. {s2} The circle class is the union of two boxes that touch only at a corner. A class doesn't need one tidy description: it can be several patches, even separate ones.",
    why: 'Disjunctions from multiple leaves of one class.',
    svg: () => {
      const M = plane(70, 500, 45);
      let s = hd('One class, several leaves');
      const [a0, a1] = M(0, 9.2), [b0, b1] = M(W1, W2), [c0, c1] = M(9.2, 0);
      s += `<rect x="${a0}" y="${a1}" width="${b0 - a0}" height="${c1 - a1}" fill="${col('b')}" fill-opacity=".1"/><rect x="${b0}" y="${b1}" width="${c0 - b0}" height="${c1 - b1}" fill="${col('b')}" fill-opacity=".1"/><rect x="${b0}" y="${a1}" width="${c0 - b0}" height="${b1 - a1}" fill="${col('a')}" fill-opacity=".1"/>`;
      s += grid(M, 0, 9.2, 0, 9.2, { nogrid: 1 }) + t(M(9.2, 0)[0] + 6, M(9.2, 0)[1] + 5, 'x₁', { s: 15, c: 'd' }) + t(M(0, 9.2)[0] + 8, M(0, 9.2)[1] + 4, 'x₂', { s: 15, c: 'd' }) +
        DATA.cls.map(([x, y, k]) => { const [p, q] = M(x, y); return mk(p, q, k); }).join('') + line(b0, a1, b0, c1, 'v', { sw: 2.5 }) + line(b0, b1, c0, b1, 'v', { sw: 2.5 });
      s += fm(530, 130, `IF x₁ ≤ ${W1} THEN ●`, { s: 18, c: 'b' }) + fm(530, 166, `IF x₁ > ${W1} AND x₂ ≤ ${W2} THEN ●`, { s: 18, c: 'b' }) + fm(530, 202, `IF x₁ > ${W1} AND x₂ > ${W2} THEN ■`, { s: 18, c: 'a' });
      s += frag(1, box(515, 250, 445, 120, 'g', { fo: 0.07 }) + fm(530, 282, `IF x₁ ≤ ${W1}`, { s: 18 }) + fm(530, 314, `   OR (x₁ > ${W1} AND x₂ ≤ ${W2})`, { s: 18 }) + fm(530, 346, 'THEN ●', { s: 18, c: 'b' }) +
        `<rect x="${a0}" y="${a1}" width="${b0 - a0}" height="${c1 - a1}" fill="none" stroke="${col('g')}" stroke-width="3"/><rect x="${b0}" y="${b1}" width="${c0 - b0}" height="${c1 - b1}" fill="none" stroke="${col('g')}" stroke-width="3"/>`);
      return s + frag(2, t(530, 420, 'a class can be a union of patches,', { s: 17, c: 'i' }) + t(530, 446, 'even separate ones', { s: 17, c: 'i' }));
    } });

  const PA = DATA.planA;
  add({ s: 1, ti: 'Pruning one rule', b: '2.6',
    tech: 'Top: R1 IF months > 18.5 AND plan = A THEN y = 0.77 (mono). Below, computed plan-A counts: more than 18.5 months: 39 customers, 0.77 · 18.5 or less: 25, 0.68 · all plan A: 64, 0.73. Step 1: the condition "months > 18.5 AND" is struck through in red; the new rule R1′ IF plan = A THEN y = 0.73 appears in green. Step 2: a new customer, 10 months, plan A, 4 calls, matches both R1′ (0.73) and R4 (0.29): "rules can now overlap: no longer a tree".',
    mo: ['One rule.', 'Drop a condition.', 'Overlap.'],
    vo: "Rules can also be pruned, one at a time. Pruning a subtree removes the same condition from several rules at once. But you can drop a condition from just one rule. Take rule one. Plan A customers renew at seventy-seven percent if they've been around more than 18.5 months, and at sixty-eight percent if they haven't. {s1} If that difference isn't worth a test, drop the months condition: if the plan is A, then y is 0.73, the rate over all sixty-four plan A customers. {s2} The price: the rules may now overlap. A plan A customer of ten months with four support calls matches this rule and rule four. A pruned rule base can no longer be drawn as a tree.",
    why: 'Rule pruning is finer than subtree pruning, at the cost of the tree structure.',
    svg: () => {
      let s = hd('Pruning one rule') + fm(50, 120, `R1  IF months > 18.5 AND plan = A  THEN y = ${f2(RU[0].y)}`, { s: 19 });
      s += cap(50, 175, 'plan A customers', { s: 15, w: 700 }) + [['more than 18.5 months', RU[0].n, RU[0].y], ['18.5 months or less', PA.new_n, PA.new_y], ['all plan A', PA.all_n, PA.all_y]].map(([l, n, y], i) =>
        t(70, 210 + i * 32, l, { s: 17, c: i === 2 ? 'g' : 'i' }) + fm(330, 210 + i * 32, `${String(n).padStart(2)} customers`, { s: 17, c: 'd' }) + fm(500, 210 + i * 32, f2(y), { s: 17, c: i === 2 ? 'g' : 'i' })).join('');
      s += frag(1, strike(126, 114, 328, 'r') + fm(50, 330, `R1′ IF plan = A  THEN y = ${f2(PA.all_y)}`, { s: 19, c: 'g' }));
      return s + frag(2, card(560, 380, 400, 130, 'a new customer: 10 months, plan A, 4 calls', [`R1′ says ${f2(PA.all_y)}`, `R4  says ${f2(RU[3].y)}`], 'a', { bs: 16, lh: 26, ts: 15 }) + t(50, 440, 'pruned rules can overlap:', { s: 18, c: 'i' }) + t(50, 468, 'no longer a tree', { s: 18, c: 'r', w: 700 }));
    } });

  /* ============ S2 · Rules learned directly ============ */
  add({ s: 2, ti: 'One rule at a time', b: '2.7',
    tech: 'A loop of four boxes: grow a rule (inner loop: add one condition at a time) → prune it → add it to the rule base → remove the examples it covers → back to grow while positives remain (outer loop arrow). Step 1: two sketches: a tree grows breadth first (all paths together, level by level, numbered by level); rules grow depth first (one path to its end, then the next). Step 2: "not covered by any rule ⇒ negative" and "Ripper (Cohen 1995), from Irep".',
    mo: ['Sequential covering.', 'Depth first, not breadth first.', 'Default: negative.'],
    vo: "You can also skip the tree and learn rules directly. With two classes, call one positive and one negative. Grow a single rule by adding conditions one at a time: that's the inner loop. Prune it, add it to the rule base, then remove every training example it covers, and start the next rule on what's left. That's the outer loop, and the whole scheme is called sequential covering. Both loops are greedy, so nothing is guaranteed optimal. {s1} The difference from a tree is the search order. A tree grows breadth first, all its paths together. Rule learning goes depth first: one path, all the way down, then the next. {s2} Any example that no rule covers is called negative. The best-known learner of this kind is Ripper.",
    why: 'Sequential covering, and how it differs from tree growth.',
    svg: () => {
      let s = hd('One rule at a time');
      const B = [['grow a rule', 'v'], ['prune it', 'r'], ['add to rule base', 'g'], ['remove what it covers', 'b']];
      s += B.map(([l, c], i) => box(40 + i * 235, 110, 205, 60, c, { l, ls: 16 }) + (i < 3 ? arr(247 + i * 235, 140, 273 + i * 235, 140, 's') : '')).join('');
      s += `<path d="M 860 172 C 860 230, 140 230, 142 176" fill="none" stroke="${col('s')}" stroke-width="2" stroke-dasharray="6 5"/>` + arr(142, 190, 142, 174, 's') + cap(500, 250, 'outer loop: next rule, while positives remain', { a: 'middle', s: 14 }) +
        `<path d="M 100 108 C 90 76, 190 76, 180 108" fill="none" stroke="${col('v')}" stroke-width="2"/>` + cap(196, 86, 'inner loop: add one condition', { s: 13, c: 'v' });
      const tree = (ox, oy, lab) => [[0, 0], [-60, 60], [60, 60], [-90, 120], [-30, 120], [30, 120], [90, 120]].map(([x, y], i) => `<circle cx="${ox + x}" cy="${oy + y}" r="13" fill="${col('v')}" fill-opacity=".14" stroke="${col('v')}" stroke-width="1.8"/>` + t(ox + x, oy + y + 5, String(lab(i)), { a: 'middle', s: 13, w: 700, c: 'v' })).join('') +
        [[0, 0, -60, 60], [0, 0, 60, 60], [-60, 60, -90, 120], [-60, 60, -30, 120], [60, 60, 30, 120], [60, 60, 90, 120]].map(([a, b, c, d]) => line(ox + a, oy + b + 13, ox + c, oy + d - 13, 's', { sw: 1.4 })).join('');
      s += frag(1, tree(250, 290, i => i === 0 ? 1 : i < 3 ? 2 : 3) + cap(250, 460, 'tree: breadth first, all paths together', { a: 'middle', s: 14 }) +
        [[0, 0], [0, 60], [0, 120]].map(([x, y], i) => `<circle cx="${640 + x}" cy="${290 + y}" r="13" fill="${col('g')}" fill-opacity=".14" stroke="${col('g')}" stroke-width="1.8"/>` + t(640, 295 + y, String(i + 1), { a: 'middle', s: 13, w: 700, c: 'g' }) + (i < 2 ? line(640, 303 + y, 640, 337 + y, 's', { sw: 1.4 }) : '')).join('') +
        [[0, 0], [0, 60], [0, 120]].map(([x, y], i) => `<circle cx="${760 + x}" cy="${290 + y}" r="13" fill="${col('c')}" fill-opacity=".14" stroke="${col('c')}" stroke-width="1.8"/>` + t(760, 295 + y, String(i + 4), { a: 'middle', s: 13, w: 700, c: 'c' }) + (i < 2 ? line(760, 303 + y, 760, 337 + y, 's', { sw: 1.4 }) : '')).join('') +
        cap(700, 460, 'rules: depth first, one path at a time', { a: 'middle', s: 14 }));
      return s + frag(2, t(500, 515, 'covered by no rule ⇒ negative', { a: 'middle', s: 18, c: 'i', w: 600 }) + cap(960, 545, 'Ripper (Cohen 1995), from Irep', { a: 'end', s: 13 }));
    } });

  add({ s: 2, ti: 'Covering, computed', b: '2.8',
    tech: 'Left: 70 points on a 0–10 plane: 20 positives (green dots) in two patches, 50 negatives (hollow grey). Right: the rule list. Step 1: rule 1 grown greedily by Foil\'s gain: x₁ ≤ 4.43 AND x₂ > 5.73 AND x₁ > 0.77, its box drawn green; covers 14 positives, 0 negatives. Step 2: the box greys out: "covered examples removed: 6 positives, 50 negatives left". Step 3: rule 2: x₂ ≤ 2.82 AND x₁ > 5.93 AND x₁ ≤ 9.13 AND x₂ > 1.0, box in cyan; covers 6, 0. Step 4: "no positives left: stop · everything else ⇒ negative".',
    mo: ['Positives and negatives.', 'Rule 1.', 'Remove what it covers.', 'Rule 2.', 'Done.'],
    vo: "Here it is on real numbers. Seventy points: twenty positives, in green, and fifty negatives. {s1} The first rule grows three conditions: x one at most 4.43, x two above 5.73, and x one above 0.77. It covers fourteen positives and no negatives. {s2} Those fourteen are removed. Six positives remain, with all fifty negatives. {s3} The second rule needs four conditions to box in the other patch, and covers the last six. {s4} No positives left, so the rule base is done: two rules, and anything they don't cover is negative. Each condition was the best one available at its step. The next question is: best by what measure?",
    why: 'Sequential covering run on a computed example.',
    svg: () => {
      let s = hd('Covering, computed') + grid(MC, 0, 10, 0, 10, { nogrid: 1 }) + t(MC(10, 0)[0] + 6, MC(10, 0)[1] + 5, 'x₁', { s: 15, c: 'd' }) + t(MC(0, 10)[0] + 8, MC(0, 10)[1] + 4, 'x₂', { s: 15, c: 'd' }) + covPts() +
        cap(530, 110, `${DATA.pos.length} positives · ${DATA.neg.length} negatives`, { s: 15 });
      s += frag(1, cbox(0, 'g') + t(530, 160, 'R1', { s: 18, c: 'g', w: 800 }) + fm(570, 160, R1.rule.map(cond).join(' AND '), { s: 15 }) + cap(570, 186, `covers ${R1.covered} positives, 0 negatives`, { s: 14, c: 'g' }));
      s += frag(2, (() => { const [lo, hi] = DATA.coverBoxes[0]; const [x1, y1] = MC(lo[0], hi[1]), [x2, y2] = MC(hi[0], lo[1]); return `<rect x="${x1}" y="${y1}" width="${x2 - x1}" height="${y2 - y1}" fill="#111318" fill-opacity=".75"/>`; })() +
        cap(530, 232, `removed: ${DATA.pos.length - R1.covered} positives, ${DATA.neg.length} negatives left`, { s: 15, c: 'i' }));
      s += frag(3, cbox(1, 'c') + t(530, 290, 'R2', { s: 18, c: 'c', w: 800 }) + fm(570, 290, R2.rule.slice(0, 2).map(cond).join(' AND '), { s: 15 }) + fm(570, 314, 'AND ' + R2.rule.slice(2).map(cond).join(' AND '), { s: 15 }) +
        cap(570, 340, `covers ${R2.covered} positives, 0 negatives`, { s: 14, c: 'c' }));
      return s + frag(4, t(530, 410, 'no positives left: stop', { s: 18, c: 'i', w: 700 }) + t(530, 440, 'covered by neither ⇒ negative', { s: 17, c: 'd' }));
    } });

  const st = R1.steps;
  add({ s: 2, ti: "Foil's gain", b: '2.9',
    tech: 'Top: gain = s · ( log₂ N′₊/N′ − log₂ N₊/N ) in mono, with labels: N, N₊: examples covered by the rule, and the positives among them; primes: after adding the condition; s: positives still covered. Note "−log₂ N₊/N: bits to say a covered example is positive". Table for rule 1 (computed): start 70 covered, 20 positive · + x₁ ≤ 4.43: 32, 14, gain 8.61 · + x₂ > 5.73: 17, 14, gain 12.78 · + x₁ > 0.77: 14, 14, gain 3.92. Steps 1–3 reveal the rows. Step 3 also "no negatives left: the rule is done".',
    mo: ['The gain.', 'First condition.', 'Second.', 'Third: pure.'],
    vo: "Ripper scores a candidate condition with the gain from an older learner called Foil. Say the rule covers N examples, N plus of them positive. Minus log two of N plus over N is the number of bits it takes to say that a covered example is positive. Adding a condition changes that to the new counts, with primes. The gain is the bits saved per positive, times s, the number of positives the rule still covers. So it rewards purity, but only if the rule keeps its positives. Rule one started from all seventy points, twenty positive. {s1} The best first condition, x one at most 4.43, kept fourteen positives among thirty-two: a gain of 8.61. {s2} The next, x two above 5.73, cut the count to seventeen: gain 12.78. {s3} The last left fourteen out of fourteen. No negatives covered, so the rule stops growing.",
    why: 'The criterion inside the inner loop, with computed values.',
    svg: () => {
      let s = hd("Foil's gain") + fm(500, 110, 'gain = s · ( log₂ N′₊/N′ − log₂ N₊/N )', { a: 'middle', s: 22, c: 'v' }) +
        cap(500, 145, 'N covered by the rule, N₊ of them positive · ′ after the new condition · s: positives still covered', { a: 'middle', s: 14 }) +
        cap(500, 168, '−log₂ N₊/N: bits to say that a covered example is positive', { a: 'middle', s: 14, c: 'i' });
      const X = [140, 520, 650, 790];
      s += ['rule 1, so far', 'covers', 'positive', 'gain'].map((h, i) => t(X[i], 220, h, { s: 14, c: 'd', w: 700, a: i ? 'middle' : 'start' })).join('') + line(130, 232, 850, 232, 'k', { sw: 1 }) +
        t(X[0], 266, '(empty rule)', { s: 17, c: 'd' }) + fm(X[1], 266, '70', { s: 18, a: 'middle' }) + fm(X[2], 266, '20', { s: 18, a: 'middle' }) + fm(X[3], 266, '—', { s: 18, a: 'middle', c: 'd' });
      st.forEach((r, i) => { s += frag(i + 1, fm(X[0], 306 + i * 40, '+ ' + cond(r.cond), { s: 18 }) + fm(X[1], 306 + i * 40, String(r.p + r.n), { s: 18, a: 'middle' }) + fm(X[2], 306 + i * 40, String(r.p), { s: 18, a: 'middle', c: 'g' }) + fm(X[3], 306 + i * 40, r.gain.toFixed(2), { s: 18, a: 'middle', c: 'v' })); });
      return s + frag(3, t(500, 460, 'no negatives covered: the rule is done', { a: 'middle', s: 17, c: 'g' }));
    } });

  const FG = DATA.foil;
  add({ s: 2, ti: 'Pause: which condition?', b: '2.10',
    tech: PAUSE + ' A rule covers 16 examples, 8 positive. Condition A leaves 4 covered, all 4 positive; condition B leaves 8 covered, 6 positive. Question: "Which has the higher gain?" Hint: log₂ 3/4 = −0.415. Step 1: A: 4 × (0 − (−1)) = 4.00; B: 6 × (−0.415 + 1) = 3.51; A wins (green).',
    mo: ['The question.', 'The answer.'],
    vo: "Your turn. A rule covers sixteen examples, eight of them positive. Condition A would leave four covered, all four positive. Condition B would leave eight covered, six positive. Which has the higher gain? Log two of three quarters is minus 0.415. <gap 4> {s1} Condition A. Before, half are positive, and log two of a half is minus one. After A, all are positive: log two of one is zero. That's one bit gained, times four positives: 4.0. B gains 0.585 bits, times six positives: 3.51. Here purity wins, narrowly, even though B keeps more positives.",
    why: 'Checks the gain formula by hand.',
    svg: () => hd('Your turn') + pz() + t(500, 110, 'a rule covers 16 examples, 8 positive', { a: 'middle', s: 20, w: 700 }) +
      card(110, 150, 340, 120, 'condition A', ['covers 4, all 4 positive'], 'v', { bs: 17, ts: 18 }) + card(550, 150, 340, 120, 'condition B', ['covers 8, 6 positive'], 'c', { bs: 17, ts: 18 }) +
      t(500, 310, 'which has the higher gain?', { a: 'middle', s: 19, c: 'i' }) + cap(500, 338, 'log₂ 3/4 = −0.415', { a: 'middle', s: 15 }) +
      frag(1, fm(130, 400, `A: 4 × (0 − (−1)) = ${FG[0].toFixed(2)}`, { s: 18, c: 'g' }) + fm(570, 400, `B: 6 × (−0.415 + 1) = ${FG[1].toFixed(2)}`, { s: 18 }) + check(470, 400, 'g', 26) + t(500, 460, 'purity wins, narrowly', { a: 'middle', s: 18, c: 'i' })) });

  const RV = DATA.rvm;
  add({ s: 2, ti: 'Grow, then prune', b: '2.11',
    tech: 'Top: a bar for the training data split 2/3 "growing set" (blue) | 1/3 "pruning set" (red). Middle: a grown rule as four condition chips c₁ c₂ c₃ c₄ (no negatives covered on the growing set). Step 1: the chips are deleted from the end one at a time, giving candidates c₁c₂c₃ · c₁c₂ · c₁, each scored on the pruning set by the rule value metric (p − n)/(p + n) (shown large), p and n true and false positives. Step 2: "keep the best-scoring version".',
    mo: ['Two slices of data.', 'Cut from the end.', 'Keep the best.'],
    vo: "Growing until no negatives are covered fits the training data too closely, just as a full tree does. So each rule is pruned straight away, on data it wasn't grown on. Ripper uses two thirds of the data to grow and keeps one third for pruning. {s1} Pruning deletes conditions from the end: the last one added, then the last two, and so on. Each shorter version is scored on the pruning set by the rule value metric: p minus n, over p plus n, where p counts the pruning examples it gets right, true positives, and n the ones it gets wrong, false positives. {s2} The version with the highest value is kept.",
    why: 'The pruning step of the inner loop.',
    svg: () => {
      let s = hd('Grow, then prune') + box(80, 90, 560, 40, 'b', { rx: 4, l: 'growing set: 2/3', ls: 16 }) + box(640, 90, 280, 40, 'r', { rx: 4, l: 'pruning set: 1/3', ls: 16 });
      const chip = (x, y, i, c = 'v') => box(x, y, 70, 38, c, { rx: 8, l: `c${'₁₂₃₄'[i]}`, ls: 17, lm: 1 });
      s += t(80, 190, 'grown rule:', { s: 16, c: 'd' }) + [0, 1, 2, 3].map(i => chip(200 + i * 82, 166, i)).join('') + cap(540, 190, 'covers no negatives on the growing set', { s: 14 });
      s += frag(1, [3, 2, 1].map((k, r) => [...Array(k).keys()].map(i => chip(200 + i * 82, 236 + r * 52, i, 's')).join('') + cap(470, 260 + r * 52, `last ${4 - k} removed`, { s: 14 })).join('') +
        box(640, 240, 300, 120, 'a', { fo: 0.08 }) + fm(790, 290, '(p − n) / (p + n)', { a: 'middle', s: 22, c: 'a' }) + cap(790, 322, 'on the pruning set', { a: 'middle', s: 14 }) + cap(790, 344, 'p right, n wrong', { a: 'middle', s: 14 }));
      return s + frag(2, t(500, 450, 'keep the version that scores highest', { a: 'middle', s: 19, c: 'g', w: 700 }));
    } });

  add({ s: 2, ti: 'Pause: keep the condition?', b: '2.12',
    tech: PAUSE + ' A rule scores 6 right, 2 wrong on the pruning set; without its last condition it scores 10 right, 2 wrong. Question: "Keep the condition, or drop it?" Step 1: (6 − 2)/8 = 0.50 vs (10 − 2)/12 = 0.67: drop it (green).',
    mo: ['The question.', 'The answer.'],
    vo: "Your turn. On the pruning set, a rule gets six examples right and two wrong. Without its last condition it gets ten right and still two wrong. Keep the condition, or drop it? <gap 4> {s1} Drop it. With the condition, six minus two over eight is 0.5. Without, ten minus two over twelve is 0.67. The shorter rule catches four more positives at no extra cost.",
    why: 'Checks the rule value metric by hand.',
    svg: () => hd('Your turn') + pz() + t(500, 110, 'on the pruning set', { a: 'middle', s: 20, w: 700 }) +
      card(110, 150, 340, 120, 'with the last condition', ['6 right · 2 wrong'], 'v', { bs: 18, ts: 17 }) + card(550, 150, 340, 120, 'without it', ['10 right · 2 wrong'], 'c', { bs: 18, ts: 17 }) +
      t(500, 320, 'keep the condition, or drop it?', { a: 'middle', s: 19, c: 'i' }) +
      frag(1, fm(130, 400, `(6 − 2)/8 = ${RV[0].toFixed(2)}`, { s: 19 }) + fm(570, 400, `(10 − 2)/12 = ${RV[1].toFixed(2)}`, { s: 19, c: 'g' }) + t(500, 460, 'drop it', { a: 'middle', s: 22, c: 'g', w: 800 })) });

  add({ s: 2, ti: 'When to stop adding rules', b: '2.13',
    tech: 'Left: a sketch (marked "illustration") of the rule base\'s description length against the number of rules: falls, bottoms out, rises; the best so far marked, a dashed line 64 bits above it; the curve crossing it marked "stop". Caption: description length = bits for the rules + bits for the examples they get wrong. Step 1: a list of rules R1…R5 scanned from the end, R4 struck: "remove a rule if the description gets no longer". Step 2: three chips for one rule: original · replacement (grown from empty, pruned) · revision (grown from the rule, pruned) → "keep the shortest; repeat, usually twice".',
    mo: ['Description length.', 'Remove rules, last first.', 'Optimise each rule.'],
    vo: "When should the outer loop stop? With noisy data, a late rule may just memorise a few odd examples. Ripper uses description length: the bits needed to write down the rules, plus the bits to list the training examples they get wrong. Early rules shorten that a lot. Later ones add more than they save. Ripper stops once the description is more than sixty-four bits longer than the best so far. {s1} Then it walks back through the rules, last first, and deletes any rule whose removal doesn't make the description longer. {s2} Finally, each rule gets two challengers: a replacement, grown from scratch and pruned, and a revision, grown further from the rule itself and pruned. Whichever of the three gives the shortest description stays. That pass is usually done twice.",
    why: 'The outer loop\'s stopping and clean-up steps.',
    svg: () => {
      const M = (k, v) => [80 + k * 45, 470 - v * 3.2];
      const pts = [[0, 110], [1, 72], [2, 52], [3, 44], [4, 42], [5, 47], [6, 56], [7, 64], [8, 73]];
      let s = hd('When to stop adding rules') + line(80, 470, 80, 110, 'k', { sw: 1.5 }) + line(80, 470, 470, 470, 'k', { sw: 1.5 }) + cap(470, 494, 'rules', { a: 'end', s: 13 }) + cap(90, 112, 'description length', { s: 13 }) +
        pl(pts.map(p => M(...p)), 'b', { sw: 3 }) + dot((k, v) => M(k, v), [4, 42], 'g', { r: 6, l: 'best so far', lo: [-30, 26], ls: 14 }) +
        line(80, M(0, 62)[1], 470, M(0, 62)[1], 'r', { dash: 1, sw: 1.5 }) + cap(475, M(0, 62)[1] + 5, '+64 bits', { s: 13, c: 'r' }) + dot((k, v) => M(k, v), [7.2, 66], 'r', { r: 6, l: 'stop', lo: [-42, -12], ls: 14 }) +
        cap(80, 525, 'illustration · length = bits for the rules + bits for the examples they get wrong', { s: 13 });
      s += frag(1, ['R1', 'R2', 'R3', 'R4', 'R5'].map((r, i) => box(560 + i * 78, 110, 64, 36, i === 3 ? 'r' : 'v', { rx: 6, l: r, ls: 15, fo: i === 3 ? 0.04 : 0.12 })).join('') + strike(800, 128, 852, 'r') +
        arr(940, 160, 570, 160, 's', { sw: 1.5 }) + cap(560, 186, 'last first: drop a rule if the length does not grow', { s: 14 }));
      return s + frag(2, ['original', 'replacement', 'revision'].map((l, i) => box(560 + i * 135, 260, 120, 40, ['v', 'c', 'a'][i], { l, ls: 15 })).join('') +
        cap(560, 330, 'replacement: grown from an empty rule, then pruned', { s: 14 }) + cap(560, 352, 'revision: grown on from the rule, then pruned', { s: 14 }) +
        t(560, 400, 'keep the shortest description', { s: 17, c: 'g', w: 700 }) + cap(560, 426, 'the whole pass: usually twice', { s: 15 }));
    } });

  add({ s: 2, ti: 'More than two classes', b: '2.14',
    tech: 'Three class bars (illustration): C₁ 10% (rarest), C₂ 30%, C₃ 60% (most common). Step 1: "C₁ vs C₂ + C₃": rules for C₁, its examples removed. Step 2: "C₂ vs C₃". Step 3: "C₃: the default rule". Step 4: "cost: N log² N for N examples: fine for very large sets".',
    mo: ['Classes by frequency.', 'Rarest first.', 'Then the next.', 'The default.', 'Cost.'],
    vo: "With more than two classes, Ripper sorts them by how common they are, rarest first. {s1} It learns rules for the rarest class, treating every other class as negative, and removes those examples. {s2} Then it learns the next rarest against everything still left. {s3} When only the most common class remains, it gets no rules of its own: it becomes the default, the answer whenever no rule fires. {s4} The whole procedure costs on the order of N log squared N for N training examples, so it scales to very large training sets.",
    why: 'The multi-class extension and the cost.',
    svg: () => {
      let s = hd('More than two classes');
      const C = [['C₁', 10, 'r'], ['C₂', 30, 'a'], ['C₃', 60, 'b']];
      s += C.map(([n, p, c], i) => t(80, 130 + i * 50, n, { s: 18, w: 700, c }) + box(130, 110 + i * 50, p * 5, 30, c, { rx: 4, fo: 0.25 }) + cap(140 + p * 5, 131 + i * 50, `${p}%`, { s: 14 })).join('') + cap(80, 270, 'illustration: three classes, rarest first', { s: 14 });
      s += frag(1, t(560, 130, '1. rules for C₁, against C₂ and C₃', { s: 17 }) + cap(585, 155, 'then remove the C₁ examples', { s: 14 }));
      s += frag(2, t(560, 200, '2. rules for C₂, against C₃', { s: 17 }));
      s += frag(3, t(560, 250, '3. C₃: the default rule', { s: 17, c: 'b', w: 700 }) + cap(585, 275, 'the answer when no rule fires', { s: 14 }));
      return s + frag(4, box(200, 360, 600, 90, 'g', { fo: 0.07 }) + fm(500, 400, 'cost: N log² N', { a: 'middle', s: 24, c: 'g' }) + cap(500, 430, 'for N training examples: fine for very large sets', { a: 'middle', s: 15 }));
    } });

  add({ s: 2, ti: 'Rules with variables', b: '2.15',
    tech: 'Left card "propositional": IF months > 18.5 AND plan = A (tests on one example\'s values). Right card "first-order": IF Father(x, y) AND Female(y) THEN Daughter(y, x); reading: Father(x, y): x is the father of y; Daughter(y, x): y is a daughter of x. Step 1: facts Father(Tom, Ann), Father(Tom, Bob), Female(Ann); bindings x = Tom, y = Ann ✓ ⇒ Daughter(Ann, Tom); x = Tom, y = Bob ✗ (Female(Bob) not known). Step 2: "a logic program (Prolog) · learning it: inductive logic programming, e.g. Foil".',
    mo: ['Two kinds of rule.', 'Bindings.', 'Inductive logic programming.'],
    vo: "Every rule so far is propositional: it tests values of one example. A richer kind uses variables and predicates, functions that return true or false, so a rule can state relations between things. If Father of x and y, and Female of y, then Daughter of y and x. Read Father of x, y as: x is the father of y. {s1} Giving the variables values is called binding. With the facts Tom is the father of Ann, Tom is the father of Bob, and Ann is female, the binding x is Tom, y is Ann satisfies the conditions, so Ann is a daughter of Tom. With y as Bob, Female fails, and the rule says nothing. {s2} Such rules are programs in a logic language like Prolog, and learning them is called inductive logic programming. Foil learns them with the same two loops, adding one predicate at a time and counting positive and negative bindings.",
    why: 'First-order rules, with the argument order made explicit.',
    svg: () => {
      let s = hd('Rules with variables') + card(40, 90, 360, 120, 'propositional', ['IF months > 18.5', '   AND plan = A', 'tests on one example'], 'c', { bs: 16, lh: 24, ts: 16 }) +
        card(440, 90, 520, 120, 'first-order', ['IF Father(x, y) AND Female(y)', 'THEN Daughter(y, x)'], 'v', { bs: 17, lh: 26, ts: 16 }) + cap(456, 196, 'Father(x, y): x is the father of y', { s: 14 });
      s += frag(1, card(40, 250, 360, 130, 'known facts', ['Father(Tom, Ann)', 'Father(Tom, Bob)', 'Female(Ann)'], 's', { bs: 16, lh: 24, ts: 15 }) +
        fm(440, 285, 'x = Tom, y = Ann', { s: 17 }) + check(640, 285, 'g', 22) + fm(670, 285, '⇒ Daughter(Ann, Tom)', { s: 17, c: 'g' }) +
        fm(440, 330, 'x = Tom, y = Bob', { s: 17 }) + cross(640, 330, 'r', 22) + cap(670, 329, 'Female(Bob) not known', { s: 15 }));
      return s + frag(2, t(40, 450, 'a rule like this is a logic program, as in Prolog', { s: 18, c: 'i' }) + t(40, 482, 'learning such rules: inductive logic programming (Foil)', { s: 18, c: 'v', w: 600 }) +
        cap(40, 512, 'same two loops; add one predicate at a time; count positive and negative bindings', { s: 14 }));
    } });

  /* ============ S3 · Beyond one input ============ */
  const M1 = plane(60, 508, 37), M2 = plane(540, 508, 37);
  const obPts = M => OB.map(([a, b, k]) => { const [x, y] = M(a, b); return mks(x, y, k); }).join('');
  const obAxes = M => grid(M, 0, 10, 0, 10, { nogrid: 1 }) + t(M(10, 0)[0] + 6, M(10, 0)[1] + 5, 'x₁', { s: 14, c: 'd' }) + t(M(0, 10)[0] + 8, M(0, 10)[1] + 4, 'x₂', { s: 14, c: 'd' });
  add({ s: 3, ti: 'A slanted question', b: '2.16',
    tech: 'Top: "linear node: wᵀx + w₀ > 0" (mono). Two planes, each with the same 100 computed points: 51 blue circles below the diagonal x₂ = x₁ + 0.3, 49 gold squares above. Step 1, left: the univariate tree grown to purity (entropy): 9 leaf boxes tinted by class with their cut lines, a staircase along the diagonal; caption "one input per node: 8 questions, 9 leaves". Step 2, right: one line x₂ − x₁ − 0.3 > 0 in green; caption "one linear node: 1 question, 0 errors". Step 3: "a univariate node: all weights but one are zero".',
    mo: ['Same data, twice.', 'Axis-parallel: a staircase.', 'One slanted cut.', 'The special case.'],
    vo: "So far every question has tested one input. A multivariate node tests a weighted sum of all of them: is w transpose x plus w zero greater than zero? That's a hyperplane at any angle. Here are a hundred points whose classes are divided by a diagonal. {s1} A univariate tree can only cut parallel to the axes, so it builds a staircase along the diagonal: grown to purity, it needs eight questions and nine leaves, and the steps still only approximate the boundary. {s2} A single linear node, is x two minus x one minus 0.3 greater than zero, separates them with one question and no errors. {s3} The univariate node is just the special case where every weight but one is zero.",
    why: 'Why oblique splits can shrink a tree, on computed data.',
    svg: () => {
      let s = hd('A slanted question') + fm(500, 92, 'linear node: wᵀx + w₀ > 0', { a: 'middle', s: 20, c: 'v' }) + obAxes(M1) + obAxes(M2);
      s += frag(1, OL.map(l => { const [x1, y1] = M1(l.lo[0], l.hi[1]), [x2, y2] = M1(l.hi[0], l.lo[1]); return `<rect x="${x1}" y="${y1}" width="${x2 - x1}" height="${y2 - y1}" fill="${col(l.k ? 'a' : 'b')}" fill-opacity=".12" stroke="${col('v')}" stroke-width="1.6"/>`; }).join('') +
        t(245, 543, `one input per node: ${OL.length - 1} questions, ${OL.length} leaves`, { a: 'middle', s: 15, c: 'v', w: 600 }));
      s += obPts(M1) + obPts(M2);
      s += frag(2, line(...M2(0, 0.3), ...M2(9.7, 10), 'g', { sw: 3 }) + t(725, 543, `one linear node, x₂ − x₁ − 0.3 > 0: ${DATA.lin.errors} errors`, { a: 'middle', s: 15, c: 'g', w: 600 }));
      return s + frag(3, cap(500, 117, 'a univariate node: all weights but one are zero', { a: 'middle', s: 14, c: 'i' }));
    } });

  const SP = DATA.space;
  add({ s: 3, ti: 'The price of slant', b: '2.17',
    tech: 'Left card "one input": d directions × (N_m − 1) thresholds: exhaustive search is easy. Right card "weighted sum": up to 2ᵈ · C(N_m, d) distinct hyperplanes. Step 1: computed table, N_m = 100: d = 2: 198 vs 19,800; d = 10: 990 vs about 1.8 × 10¹⁶. Step 2: heuristics: tune one weight at a time to cut impurity, after picking a subset of inputs (multivariate CART) · OC1 extends that search · split the classes into two groups, then LDA · train the hyperplane to minimise classification error.',
    mo: ['Counting candidates.', 'The numbers.', 'Heuristics instead.'],
    vo: "The flexibility has a price: the search. A univariate node has d possible directions, one per input, and N m minus one useful thresholds on each, so you can simply try them all. A linear node can split N m points in up to two to the d times N m choose d distinct ways. {s1} With a hundred points and two inputs, that's 198 univariate candidates against 19,800 hyperplanes. With ten inputs, 990 against about ten to the sixteen. Exhaustive search is out. {s2} So linear nodes are found by heuristics. A multivariate version of CART tunes one weight at a time to reduce impurity, after first choosing a subset of inputs. OC1 extends that search. Others split the classes into two groups and fit the line with linear discriminant analysis, or train it directly to minimise classification error.",
    why: 'The cost of multivariate nodes and how they are learned.',
    svg: () => hd('The price of slant') + card(40, 90, 430, 140, 'one input per node', [], 'v', { ts: 18 }) + t(60, 160, 'd × (N_m − 1)', { s: 22, m: 1 }) + cap(60, 200, 'candidate splits: try them all', { s: 15 }) +
      card(530, 90, 430, 140, 'weighted sum', [], 'c', { ts: 18 }) + t(550, 160, 'up to 2ᵈ · C(N_m, d)', { s: 22, m: 1 }) + cap(550, 200, 'distinct hyperplanes', { s: 15 }) +
      frag(1, cap(60, 272, 'N_m = 100', { s: 15, c: 'i', w: 700 }) + fm(60, 306, 'd = 2', { s: 18, c: 'd' }) + fm(200, 306, String(SP.d2[0]), { s: 18, c: 'v' }) + fm(550, 306, `${SP.d2[1].toLocaleString('en-US')}`, { s: 18, c: 'c' }) +
        fm(60, 340, 'd = 10', { s: 18, c: 'd' }) + fm(200, 340, String(SP.d10[0]), { s: 18, c: 'v' }) + fm(550, 340, 'about 1.8 × 10¹⁶', { s: 18, c: 'c' })) +
      frag(2, ['tune one weight at a time to cut impurity, after choosing a subset of inputs (CART)', 'OC1: extends that search', 'split the classes into two groups, then linear discriminant analysis', 'train the hyperplane to minimise classification error'].map((l, i) => t(60, 400 + i * 32, '· ' + l, { s: 16 })).join('')) });

  add({ s: 3, ti: 'Pause: counting candidates', b: '2.18',
    tech: PAUSE + ' A node with 5 numeric inputs and 100 points (all values distinct). Question: "How many univariate splits are there to try?" Step 1: 5 × (100 − 1) = 495.',
    mo: ['The question.', 'The answer.'],
    vo: "Your turn. A node holds a hundred points with five numeric inputs, all values distinct. How many univariate splits does it need to try? <gap 4> {s1} Four hundred ninety-five. Each input gives ninety-nine thresholds, one between each pair of neighbouring values, and there are five inputs.",
    why: 'Checks the univariate search size.',
    svg: () => hd('Your turn') + pz() + t(500, 150, '100 points · 5 numeric inputs · all values distinct', { a: 'middle', s: 21, w: 700 }) +
      t(500, 220, 'how many univariate splits to try?', { a: 'middle', s: 20, c: 'i' }) +
      frag(1, fm(500, 320, `5 × (100 − 1) = ${SP.p3}`, { a: 'middle', s: 30, c: 'g' }) + cap(500, 370, 'one threshold between each pair of neighbouring values, per input', { a: 'middle', s: 16 })) });

  add({ s: 3, ti: 'Curved questions', b: '2.19',
    tech: 'Three cards with small sketches. Quadratic: xᵀWx + wᵀx + w₀ > 0, an ellipse boundary. Sphere: ‖x − c‖ ≤ α, a circle with centre c and radius α. Neural network node: a small multilayer perceptron as the test, a wavy boundary. Steps reveal the cards in turn.',
    mo: ['Quadratic.', 'Sphere.', 'A small network.'],
    vo: "And the test needn't be straight. A quadratic node adds products of inputs: x transpose W x, plus w transpose x, plus w zero, greater than zero. Its boundary can be an ellipse, a parabola, a pair of lines. {s1} A sphere node asks whether the input lies within distance alpha of a centre c. {s2} Or the node can be a small neural network, a weighted sum of nonlinear functions, whose boundary can bend almost any way. Each step up makes a single node more flexible.",
    why: 'Nonlinear nodes.',
    svg: () => {
      let s = hd('Curved questions');
      const C = (x, title, form, c, pic, i) => (i ? (h => frag(i, h)) : (h => h))(card(x, 100, 290, 340, title, [], c, { ts: 18 }) + t(x + 145, 160, form, { a: 'middle', s: 17, m: 1, c }) + box(x + 30, 190, 230, 220, 'k', { fo: 0.02, rx: 4, sw: 1 }) + pic(x + 145, 300));
      s += C(40, 'quadratic', 'xᵀWx + wᵀx + w₀ > 0', 'v', (x, y) => `<ellipse cx="${x}" cy="${y}" rx="85" ry="50" transform="rotate(-25 ${x} ${y})" fill="${col('v')}" fill-opacity=".12" stroke="${col('v')}" stroke-width="2.5"/>`, 0);
      s += C(355, 'sphere', '‖x − c‖ ≤ α', 'c', (x, y) => `<circle cx="${x}" cy="${y}" r="70" fill="${col('c')}" fill-opacity=".12" stroke="${col('c')}" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="4" fill="${col('c')}"/>` + line(x, y, x + 70, y, 'c', { sw: 1.5, dash: 1 }) + t(x - 14, y - 8, 'c', { s: 15, c: 'c', it: 1 }) + t(x + 32, y - 8, 'α', { s: 15, c: 'c' }), 1);
      s += C(670, 'a small network', 'a neural net as the test', 'a', (x, y) => `<path d="M ${x - 110} ${y + 40} C ${x - 70} ${y - 90}, ${x - 30} ${y + 90}, ${x + 10} ${y - 10} S ${x + 80} ${y - 70}, ${x + 110} ${y + 20}" fill="none" stroke="${col('a')}" stroke-width="2.5"/>`, 2);
      return s;
    } });

  add({ s: 3, ti: 'How complex should a node be?', b: '2.20',
    tech: 'Left: two trees for the same data: many small univariate nodes (readable, large) vs 3 complex nodes (small, hard to read). Bullets: complex nodes need more data · overfit deep in the tree where data is scarce · one complex root node alone is not a tree any more. Step 1: an omnivariate tree: root "network" (gold), level 2 "linear" ×2 (cyan), level 3 four "one input" (lilac); caption "each node: candidates of each type, compared by a statistical test on validation data; the simpler one unless a complex one is significantly better". Step 2: "complex near the root, simple near the leaves: most nodes stay univariate".',
    mo: ['The trade-off.', 'Omnivariate trees.', 'Where the complexity goes.'],
    vo: "So there's a trade-off between how complex each node is, how many branches it has, and how big the tree gets. Simple univariate nodes make large trees, but you can read them. Complex nodes make small trees that are hard to interpret, and they need more data: deep in the tree, where few examples remain, they overfit. Push it to the limit and one very complex root node separates everything, but that's no longer a tree. Many comparisons have found univariate trees accurate enough that the extra complexity rarely pays. {s1} An omnivariate tree chooses per node. At each node it trains candidates of each type and compares them on validation data with a statistical test, taking the simpler one unless a more complex one is significantly better. {s2} In practice, complex nodes win near the root, where the problem is hardest and the data is plentiful, and simple nodes win near the leaves. Since nodes multiply with depth, most stay univariate.",
    why: 'Node complexity vs tree size, and the omnivariate compromise.',
    svg: () => {
      let s = hd('How complex should a node be?');
      s += [['many simple nodes: big, readable', 'v'], ['few complex nodes: small, hard to read', 'a']].map(([l, c], i) => t(40, 110 + i * 34, '· ' + l, { s: 17, c })).join('') +
        ['complex nodes need more data', 'and overfit deep down, where data is scarce', 'one complex root alone is no longer a tree'].map((l, i) => t(40, 200 + i * 30, '· ' + l, { s: 16, c: 'i' })).join('');
      const N = (x, y, l, c) => box(x - 46, y - 16, 92, 32, c, { rx: 16, l, ls: 13 });
      s += frag(1, N(760, 110, 'network', 'a') + line(740, 126, 660, 174, 's') + line(780, 126, 860, 174, 's') + N(660, 190, 'linear', 'c') + N(860, 190, 'linear', 'c') +
        [600, 705, 815, 920].map((x, i) => line(i < 2 ? 660 : 860, 206, x, 254, 's') + N(x, 270, 'one input', 'v')).join('') +
        cap(560, 330, 'omnivariate: at each node, candidates of each type,', { s: 14 }) + cap(560, 352, 'compared by a statistical test on validation data;', { s: 14 }) + cap(560, 374, 'the simpler wins unless a complex one is', { s: 14 }) + cap(560, 396, 'significantly better', { s: 14 }));
      return s + frag(2, t(500, 470, 'complex near the root, simple near the leaves', { a: 'middle', s: 19, c: 'g', w: 700 }) + cap(500, 500, 'nodes multiply with depth, so most stay univariate', { a: 'middle', s: 15 }));
    } });

  /* ============ S4 · Where trees fit ============ */
  add({ s: 4, ti: 'Trees among other methods', b: '2.21',
    tech: 'Left card "like nearest-neighbour methods": nonparametric · local bins. Right card "but": bins of any size · placed using the labels (entropy or squared error) · the bin found in a few comparisons · stores only the tree, not the data. Step 1: three more strengths: a class may have several disjoint descriptions · numeric and discrete inputs together, no conversion · discriminant-based: models the boundary, not p(x | C). Step 2: banner "grow a tree first: the benchmark".',
    mo: ['Bins, but smarter.', 'More strengths.', 'Start here.'],
    vo: "Where do trees sit among other methods? Like nearest neighbours and kernel estimates, a tree is nonparametric: each leaf is a local bin. But the bins can be any size, and they're placed using the labels, by entropy or squared error, not just by distance between inputs. Finding the right bin takes a handful of comparisons, and the model stores only the tree, not the training data. {s1} A class can have several separate descriptions. Numeric and discrete inputs mix freely, with no conversion. And a tree models the boundary between classes directly, without first estimating how each class is distributed. {s2} Trees are fast, often accurate, and readable, which is why they're worth growing first, as the benchmark any more complicated method has to beat.",
    why: 'Places trees relative to instance-based and density-based methods.',
    svg: () => hd('Trees among other methods') + card(40, 90, 400, 150, 'like nearest neighbours', ['nonparametric', 'each leaf: a local bin'], 's', { bs: 16, lh: 26, sans: 1, ts: 17 }) +
      card(480, 90, 480, 150, 'but', ['bins of any size', 'placed using the labels', 'found in a few comparisons', 'stores only the tree'], 'g', { bs: 16, lh: 24, sans: 1, ts: 17 }) +
      frag(1, ['a class may have several separate descriptions', 'numeric and discrete inputs together, no conversion', 'models the boundary, not p(x | class)'].map((l, i) => t(60, 300 + i * 34, '· ' + l, { s: 18 })).join('')) +
      frag(2, box(200, 430, 600, 60, 'a', { fo: 0.1, l: 'grow a tree first: the benchmark to beat', ls: 19 })) });

  add({ s: 4, ti: 'Soft trees and forests', b: '2.22',
    tech: 'Left: a soft node sending 0.7 left and 0.3 right; leaves 0.2 and 0.9; output 0.7 × 0.2 + 0.3 × 0.9 = 0.41 (computed). Step 1, right: a forest: three small trees, each on a random subset of the examples or inputs, arrows into "combine" → "usually more accurate than one tree".',
    mo: ['Soft decisions.', 'Many trees.'],
    vo: "Two extensions build on all this. In a soft tree, a node doesn't send an input down one branch. It sends it down every branch, each with a probability, and the output averages all the leaves, weighted by the probability of reaching them. Here, seventy percent left to a leaf of 0.2, thirty percent right to 0.9: the output is 0.41. {s1} And instead of one tree, you can train many, each on a random subset of the examples or of the inputs, and combine their answers. That's a decision forest, and it's usually noticeably more accurate than any single tree in it.",
    why: 'Pointers to soft trees and random forests.',
    svg: () => hd('Soft trees and forests') + tn(240, 130, 'soft node', 'v') + line(215, 150, 130, 240, 's') + line(265, 150, 350, 240, 's') + t(160, 195, '0.7', { s: 17, c: 'v', w: 700, a: 'end' }) + t(320, 195, '0.3', { s: 17, c: 'v', w: 700 }) +
      tl(130, 260, '0.2', 'b', { m: 1 }) + tl(350, 260, '0.9', 'a', { m: 1 }) + fm(240, 340, `0.7 × 0.2 + 0.3 × 0.9 = ${(0.7 * 0.2 + 0.3 * 0.9).toFixed(2)}`, { a: 'middle', s: 18, c: 'g' }) + cap(240, 372, 'every branch, weighted', { a: 'middle', s: 15 }) +
      frag(1, [600, 720, 840].map(x => `<polygon points="${x},120 ${x - 40},200 ${x + 40},200" fill="${col('g')}" fill-opacity=".15" stroke="${col('g')}" stroke-width="2"/>` + line(x, 200, x, 220, 'g', { sw: 3 }) + arr(x, 230, 720, 290, 's', { sw: 1.6 })).join('') +
        cap(720, 105, 'each on a random subset of examples or inputs', { a: 'middle', s: 14 }) + box(640, 292, 160, 44, 'a', { l: 'combine', ls: 17 }) + t(720, 380, 'a forest: usually more accurate', { a: 'middle', s: 17, c: 'i' })) });

  /* ============ S5 · Outro ============ */
  add({ s: 5, ti: 'Paths, rules, slants', b: '2.23',
    tech: 'Three columns: "paths are rules" (IF … THEN, support, pruned rules) · "rules can be grown directly" (cover, remove, repeat; Foil\'s gain; prune on held-out data) · "splits can slant and curve" (linear, quadratic, sphere; omnivariate). Step 1: title "Branches Into Rules" in green.',
    mo: ['Three ideas.', 'Branches Into Rules.'],
    vo: "So: every path through a tree is an if-then rule, and a tree is a rule base you can read, measure and prune. Rules can also be grown directly, one at a time, each covering some positives and clearing them away, chosen by information gain and pruned on held-out data. And a node can ask a slanted or curved question, trading readability and data for a smaller tree, a trade an omnivariate tree makes one node at a time. {s1} Branches into rules.",
    why: 'Recap.',
    svg: () => hd('Paths, rules, slants') + [['paths are rules', ['IF … THEN', 'support', 'prune one rule'], 'g'], ['rules grown directly', ['cover, remove, repeat', "Foil's gain", 'prune on held-out data'], 'v'], ['splits that slant', ['linear · quadratic', 'sphere · network', 'omnivariate trees'], 'c']].map(([h, L, c], i) =>
      card(40 + i * 315, 100, 290, 150, h, L, c, { bs: 16, lh: 30, sans: 1, ts: 19 })).join('') +
      frag(1, t(500, 440, 'Branches Into Rules', { a: 'middle', s: 50, c: 'g', w: 800 })) });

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
