/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen · b: outline beat ids
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions its source text. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, fm, box, pill, arr, line, frag, check, cross, ring, plane, grid, vec, dot, poly, seg,
    iso, axes3, poly3, seg3, mat, machineN, banner, pl, samp, curve, ring3, circ, hole } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Intro', fam: 'in' },
    { id: 'D', name: 'Toolkit: continuity', fam: 'tk' },
    { id: 'P1', name: 'Fill in the tolerances', fam: 'co' },
    { id: 'P2', name: 'Sums and products by composition', fam: 'co' },
    { id: 'P3', name: 'Built from continuous pieces', fam: 'co' },
    { id: 'E', name: 'Toolkit: sets and extremes', fam: 'tk' },
    { id: 'P4', name: 'An open cylinder', fam: 'se' },
    { id: 'P5', name: 'Inside the triangle, barely', fam: 'se' },
    { id: 'P6', name: 'The highest point of a tilted disk', fam: 'se' },
    { id: 'P7', name: 'True or false on the disk', fam: 'se' },
    { id: 'F', name: 'Toolkit: uniform continuity', fam: 'tk' },
    { id: 'P8', name: 'One δ for every point', fam: 'un' },
    { id: 'P9', name: 'Dot products are continuous', fam: 'un' },
    { id: 'P10', name: '1/‖X‖ away from the origin', fam: 'un' },
    { id: 'S1', name: 'Outro', fam: 'in' },
  ];

  /* ---------- the frame template ---------- */
  const N = 10;
  const len = s => [...String(s)].length;
  const jt = (x, y, s, o = {}) => t(x, y, s, { s: 13, c: 'd', ...o });
  const tag = k => pill(24, 14, `Problem ${k} of ${N}`, 'a', { s: 14, h: 30 });
  const qcard = (prompt, body, h = 334) => box(90, 66, 790, h, 's', { fo: 0.07 }) + t(485, 108, prompt, { a: 'middle', s: 20, w: 600 }) + body;
  const pause = (cue, f = 1) => frag(f, ring(930, 62, 4, { l: 'pause · 4 s' }) + t(485, 466, cue, { a: 'middle', s: 20, c: 'a', w: 700 }));
  const qrow = (x, y, lab, s, o = {}) => t(x - 44, y, lab, { s: 17, c: 'd' }) + (o.m === 0 ? t(x, y, s, { s: 19, ...o }) : fm(x, y, s, { s: 20, ...o }));
  const strip = text => box(24, 56, 760, 40, 's', { fo: 0.07 }) + t(40, 82, text, { s: 14, m: 1, c: 'p' });
  const KD = ['ε–δ', 'components', 'building blocks', 'coordinates'];
  const KE = ['open', 'boundary · closed · bounded', 'extreme values', 'in-between values'];
  const KF = ['uniform', 'slope bound', 'matrix norm', 'two inequalities'];
  const kit = (rows, hi) => box(800, 10, 176, 26 + rows.length * 16, 'k', { fo: 0.25 }) + t(812, 27, 'toolkit', { s: 11, c: 'd', w: 700 }) +
    rows.map((r, i) => i === hi ? `<circle cx="815" cy="${41 + i * 16}" r="3" fill="${D.col('a')}"/>` + t(824, 45 + i * 16, r, { s: 11, c: 'a', w: 700 })
      : t(824, 45 + i * 16, r, { s: 11, c: 'd' })).join('');
  const ans = (x, y, s, size = 20, o = {}) => box(x - 10, y - size * 0.95, len(s) * size * 0.6 + 20, size * 1.4, 'g', { fo: 0.1 }) + fm(x, y, s, { s: size, c: o.c || 'i' });
  const bn = (f, text) => frag(f, banner(text));
  const verdict = (x, y, s, c) => box(x, y - 20, len(s) * 10 + 26, 28, c, { fo: 0.14, l: s, ls: 15, rx: 14 });
  const toolkit = (title, rows, kitRows, pics = {}) => t(500, 48, title, { a: 'middle', s: 26, w: 800 }) + box(60, 70, 880, 400, 'k', { fo: 0.04 }) +
    rows.map(([lab, c, f, sub], i) => {
      const y = 125 + i * 92;
      return frag(i + 1, t(90, y, lab, { s: 17, c, w: 700 }) + fm(270, y, f, { s: 16 }) + t(270, y + 28, sub, { s: 14, c: 'd' }) + (pics[i] || ''));
    }).join('') + frag(rows.length + 1, kit(kitRows, -1) + t(940, 494, 'then the card shrinks to the top-right corner', { a: 'end', s: 13, c: 'a' }));

  const F = [];
  const add = f => F.push(f);
  const Q = 'Template Q frame: problem tag, question card, then the pause: the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  const QMO = (card) => [card, 'Your turn: the ring counts 4, 3, 2, 1.'];

  /* ============ S0 · Intro ============ */
  add({ s: 0, d: 20, ti: 'How this works', b: '2.S0',
    tech: 'Title and subtitle type in. The four boxes of the strip pop in left to right with their arrows. The ring then runs one quick demo count (about 0.4 s per number, not the real 4 s).',
    mo: ['Title: Pause and Map: Tolerance and Precision.', 'The strip: the question → 4 s to try → the answer → in plain words.', 'The ring demonstrates one quick count: 4, 3, 2, 1.'],
    vo: "Ten problems on continuity: tolerances, precisions, and the sets they live on. For each one, I'll read the question, then give you four seconds of quiet. That's your cue to pause the video and work it out. Then we'll go through it together.",
    why: 'Sets the rhythm of the whole video once, so every later pause is expected.',
    svg: () => t(500, 130, 'Pause and Map', { a: 'middle', s: 54, w: 800 }) + t(500, 178, 'Tolerance and Precision', { a: 'middle', s: 28, c: 'b', w: 700 }) +
      t(500, 212, 'ten worked problems on continuity and the sets it lives on', { a: 'middle', s: 17, c: 'd' }) +
      frag(1, [['the question', 's'], ['4 s to try', 'a'], ['the answer', 'g'], ['in plain words', 'p']].map(([l, c], i) =>
        box(70 + i * 230, 260, 170, 70, c, { fo: 0.1, l, ls: 17 }) + (i < 3 ? arr(246 + i * 230, 295, 294 + i * 230, 295, 'd') : '')).join('')) +
      frag(2, ring(500, 420, 4, { l: 'pause the video now' })) });

  /* ============ D · Toolkit: continuity ============ */
  add({ s: 1, d: 32, ti: 'Toolkit: continuity', b: '2.D',
    tech: 'The card builds row by row. Row 1 carries the Tolerance and Precision motif at its right: a blue δ disk around X feeding a lilac machine, and an amber ε band around F(X). Then the card shrinks to the corner for problems 1–3.',
    mo: ['The empty card: Continuity.', 'Continuous at X: every tolerance ε has a precision δ.', 'A vector function is continuous exactly when each component is.', 'Building blocks: the usual functions, and sums, products, quotients, composites.', 'Each coordinate moves at most the distance.', 'The card shrinks to the corner.'],
    vo: "First toolkit. F is continuous at X if, for every tolerance epsilon on the output, there's a precision delta on the input that keeps the output within epsilon. A vector function is continuous exactly when each component is. The usual functions are continuous, and so are sums, products, quotients and composites of them. And each coordinate's change is at most the distance moved.",
    why: 'The video is standalone: every fact problems 1–3 use is on this card.',
    svg: () => toolkit('Continuity', [
      ['continuous at X', 'b', '‖Y − X‖ < δ  ⇒  ‖F(Y) − F(X)‖ < ε', 'for every tolerance ε > 0 there is a precision δ > 0'],
      ['components', 'v', 'F = (f₁, …, fₘ) continuous  ⇔  every fⱼ is', 'so check one output at a time'],
      ['building blocks', 'a', 'linear maps, polynomials, sin, cos, eˣ', 'and sums, products, quotients (bottom ≠ 0) and composites of continuous functions'],
      ['coordinates', 'c', '|x − a| ≤ ‖(x, y) − (a, b)‖', 'each coordinate moves at most the distance moved'],
    ], KD, { 0: circ(plane(712, 120, 1), [0, 0], 16, 'b', { fo: 0.15 }) + dot(plane(712, 120, 1), [0, 0], 'b', { r: 3 }) + machineN(752, 104, 1, 1, { w: 50, h: 32, l: 'F', ls: 16 }) +
      box(832, 104, 60, 32, 'a', { fo: 0.15, rx: 4 }) + line(862, 104, 862, 136, 'a', { sw: 1.2 }) + t(712, 152, 'δ', { a: 'middle', s: 13, c: 'b' }) + t(862, 152, 'ε', { a: 'middle', s: 13, c: 'a' }) }) });

  /* ============ P1 · Fill in the tolerances ============ */
  add({ s: 2, d: 20, ti: 'Q: fill in the tolerances', b: '2.P1.Q',
    tech: Q,
    mo: QMO('The card: the slope fact and three statements with a (?) each.'),
    vo: 'Problem one. The slope of cos of c x is never steeper than c. Use that to fill in the three missing numbers. Pause the video and try it. [4 s]',
    why: 'ε and δ with real numbers, one variable first, then two.',
    svg: () => tag(1) + qcard('The slope of cos(cx) stays between −c and c. Fill in each (?).',
      qrow(160, 180, '(a)', 'if |x − a| < {a|(?)}  then  |cos 2x − cos 2a| < ε', { s: 18 }) +
      qrow(160, 245, '(b)', 'if |y − b| < δ  then  |cos 3y − cos 3b| < {a|(?)}', { s: 18 }) +
      qrow(160, 310, '(c)', 'if ‖(x, y) − (a, b)‖ < {a|(?)}  then', { s: 18 }) + fm(200, 345, '|cos 2x cos 3y − cos 2a cos 3b| < ε', { s: 18 })) + pause('Pause the video and try it.') });

  const M1 = plane(745, 335, 108);
  add({ s: 2, d: 26, ti: 'W: (a) and (b), a slope bound', b: '2.P1.W1',
    tech: 'Working on the left. On the right the graph of cos 2x (amber) near x = a with a teal wedge: the two lines through (a, cos 2a) of slope ±2; the graph never leaves the wedge. A blue interval |x − a| < ε/2 on the axis and the amber band of height ε it produces. Toolkit row "ε–δ" glows.',
    mo: ['The strip.', 'Slope at most c ⇒ |cos(cx) − cos(ca)| ≤ c|x − a|.', '(a) 2|x − a| < ε when |x − a| < ε/2.', '(b) 3|y − b| < 3δ.'],
    vo: 'A slope of at most c means the change in cos c x is at most c times the change in x. So for a, half of epsilon is enough. For b, the change is less than three delta.',
    why: 'Turns a slope bound into a precision.',
    svg: () => {
      const a = 0.35, ya = Math.cos(2 * a);
      return tag(1) + strip('The slope of cos(cx) is in [−c, c].  Fill in each (?).') + kit(KD, 0) +
        grid(M1, -0.6, 1.6, -1.2, 1.3, { nogrid: 1, xl: 'x' }) + curve(M1, samp(x => [x, Math.cos(2 * x)], -0.6, 1.6, 60), 'a', { sw: 2.5 }) +
        poly(M1, [[a - 0.45, ya - 0.9], [a + 0.45, ya + 0.9], [a + 0.45, ya - 0.9], [a - 0.45, ya + 0.9]], 'c', { fo: 0.06, sw: 1.2 }) + dot(M1, [a, ya], 'a', { r: 4.5 }) +
        t(M1(a, 0)[0], M1(a, 0)[1] + 18, 'a', { a: 'middle', s: 13, c: 'b', it: 1 }) + t(M1(a + 0.45, ya + 0.9)[0] + 6, M1(a + 0.45, ya + 0.9)[1] + 10, 'slope ±2', { s: 12, c: 'c' }) +
        frag(1, fm(40, 165, 'slope ≤ c  ⇒  |cos(cx) − cos(ca)| ≤ c|x − a|', { s: 17 })) +
        frag(2, fm(40, 225, '|cos 2x − cos 2a| ≤ 2|x − a| < ε', { s: 18 }) + ans(50, 270, '(a)  |x − a| < ε/2', 20) +
          seg(M1, [a - 0.25, 0], [a + 0.25, 0], 'b', { sw: 6 }) + seg(M1, [-0.6, ya - 0.5], [1.6, ya - 0.5], 'a', { dash: 1, sw: 1 }) + seg(M1, [-0.6, ya + 0.5], [1.6, ya + 0.5], 'a', { dash: 1, sw: 1 }) +
          t(M1(1.6, ya + 0.5)[0] - 4, M1(1.6, ya + 0.5)[1] - 6, 'ε band', { a: 'end', s: 12, c: 'a' })) +
        frag(3, fm(40, 340, '|cos 3y − cos 3b| ≤ 3|y − b| < 3δ', { s: 18 }) + ans(50, 385, '(b)  3δ', 20));
    } });

  add({ s: 2, d: 34, ti: 'W: (c), add the precisions', b: '2.P1.W2, 2.P1.T',
    tech: 'Four lines of working, each with its reason; the "add and subtract" term in amber. The green answer m = ε/5. Toolkit row "coordinates" glows.',
    mo: ['The strip.', 'Add and subtract cos 2a cos 3y.', 'Cosines are at most 1 in size.', 'Each coordinate moves less than m: total < 2m + 3m = 5m.', '(c) m = ε/5.', 'Banner: in plain words.'],
    vo: 'Add and subtract cos two a times cos three y, and split with the triangle inequality. The cosine factors are at most one. If the point moves less than m, each coordinate moves less than m, so the total is under two m plus three m: five m. Take m equal to epsilon over five.',
    why: 'The two-variable case, built from the two one-variable ones.',
    svg: () => tag(1) + strip('(c) if ‖(x, y) − (a, b)‖ < (?) then |cos 2x cos 3y − cos 2a cos 3b| < ε') + kit(KD, 3) +
      fm(40, 160, 'cos 2x cos 3y − cos 2a cos 3b', { s: 18 }) +
      frag(1, fm(40, 200, '= (cos 2x − cos 2a) cos 3y + cos 2a (cos 3y − cos 3b)', { s: 17 }) + jt(40, 222, 'add and subtract cos 2a cos 3y', { c: 'a' })) +
      frag(2, fm(40, 265, '|…| ≤ |cos 2x − cos 2a| + |cos 3y − cos 3b|', { s: 17 }) + jt(40, 287, 'the triangle inequality; |cos 3y| ≤ 1 and |cos 2a| ≤ 1')) +
      frag(3, fm(40, 330, '    < 2m + 3m = 5m', { s: 18 }) + jt(330, 330, 'if ‖(x, y) − (a, b)‖ < m, then |x − a| < m and |y − b| < m')) +
      frag(4, ans(50, 395, '(c)  m = ε/5', 22)) +
      bn(5, 'Precisions combine: add up the slopes, and divide the tolerance by the total.') });

  /* ============ P2 · Sums and products by composition ============ */
  const chain = (x, y, o = {}) => machineN(x, y, 1, 2, { w: 90, h: 64, l: 'F', ls: 24 }) + t(x + 118, y + 26, 'f₁', { s: 12, c: 'a' }) + t(x + 118, y + 50, 'f₂', { s: 12, c: 'a' }) +
    arr(x + 132, y + 32, x + 160, y + 32, 'd', { h: 8 }) + machineN(x + 176, y, 2, 1, { w: 90, h: 64, l: o.g || 'g', ls: o.gs || 24, ci: 'a' });
  add({ s: 3, d: 20, ti: 'Q: sums and products by composition', b: '2.P2.Q',
    tech: Q + ' A two-machine chain sits at the right of the card: F with two output spouts f₁ and f₂ feeding g.',
    mo: QMO('The card: F = (f₁, f₂) and g, both continuous; four parts.'),
    vo: 'Problem two. Here\'s another way to get the sum and product rules. Show that a continuous function of a continuous function is continuous. Show that x plus y is continuous. Then use those to get sums, and pick the right g to get products. Your turn. [4 s]',
    why: 'Shows that the sum and product rules follow from one fact about composites.',
    svg: () => tag(2) + qcard('F = (f₁, f₂) : ℝⁿ → ℝ² and g : ℝ² → ℝ are continuous. Prove:',
      qrow(160, 170, '(a)', 'g ∘ F is continuous.', { s: 19, m: 0 }) + qrow(160, 225, '(b)', 'g(x, y) = x + y is continuous.', { s: 19, m: 0 }) +
      qrow(160, 280, '(c)', 'f₁ + f₂ is continuous, from (a) and (b).', { s: 19, m: 0 }) + qrow(160, 335, '(d)', 'f₁f₂ is continuous, from (a) and a suitable g.', { s: 19, m: 0 }) +
      chain(560, 150)) + pause('Your turn.') });

  add({ s: 3, d: 30, ti: 'W: (a) and (b), chain the precisions', b: '2.P2.W1',
    tech: 'The chain picture across the top right: a blue η ball around A → F → a blue δ ball around F(A) → g → an amber ε band. Working on the left, one line per link, read right to left. Toolkit row "ε–δ" glows.',
    mo: ['The strip and the chain.', 'g at F(A): inputs within δ keep g within ε.', 'F at A: inputs within η keep F within δ.', '(a) So η works for g ∘ F.', '(b) |(x + y) − (a + b)| ≤ 2 × distance: δ = ε/2.'],
    vo: "For a, chain the precisions. g's tolerance epsilon needs its input within delta. F's tolerance delta needs its input within some eta. So eta works for the composite. For b, the change in x plus y is at most twice the distance moved, so delta equals epsilon over two.",
    why: 'The composite rule is just two continuity statements, one feeding the other.',
    svg: () => tag(2) + strip('F = (f₁, f₂) and g continuous.  (a) g ∘ F continuous  (b) x + y continuous') + kit(KD, 0) +
      circ(plane(560, 170, 1), [0, 0], 22, 'b', { fo: 0.15 }) + t(560, 210, 'η about A', { a: 'middle', s: 12, c: 'b' }) + arr(586, 170, 606, 170, 'd', { h: 7 }) +
      machineN(614, 150, 1, 1, { w: 50, h: 40, l: 'F', ls: 18 }) + arr(680, 170, 700, 170, 'd', { h: 7 }) +
      circ(plane(726, 170, 1), [0, 0], 22, 'b', { fo: 0.15 }) + t(726, 210, 'δ about F(A)', { a: 'middle', s: 12, c: 'b' }) + arr(752, 170, 772, 170, 'd', { h: 7 }) +
      machineN(780, 150, 1, 1, { w: 50, h: 40, l: 'g', ls: 18 }) + arr(846, 170, 866, 170, 'd', { h: 7 }) + box(872, 150, 70, 40, 'a', { fo: 0.15, rx: 4 }) + t(907, 210, 'ε', { a: 'middle', s: 13, c: 'a' }) +
      frag(1, fm(40, 160, '‖Z − F(A)‖ < δ  ⇒  |g(Z) − g(F(A))| < ε', { s: 16 }) + jt(40, 182, 'g is continuous at F(A)')) +
      frag(2, fm(40, 225, '‖B − A‖ < η  ⇒  ‖F(B) − F(A)‖ < δ', { s: 16 }) + jt(40, 247, 'F is continuous at A, with tolerance δ')) +
      frag(3, ans(50, 300, '(a)  ‖B − A‖ < η  ⇒  |g(F(B)) − g(F(A))| < ε', 16)) +
      frag(4, fm(40, 360, '|(x + y) − (a + b)| ≤ |x − a| + |y − b| ≤ 2‖(x, y) − (a, b)‖', { s: 15 }) + ans(50, 405, '(b)  δ = ε/2', 20) + jt(220, 405, '(it is linear, too)')) });

  add({ s: 3, d: 30, ti: 'W: (c) and (d), pick g', b: '2.P2.W2, 2.P2.T',
    tech: 'Two chain pictures, one per part, with g labelled x + y, then xy. The product estimate in three lines. Toolkit row "components" glows (F = (f₁, f₂) is continuous because its components are).',
    mo: ['The strip.', '(c) f₁ + f₂ = g ∘ F with g(x, y) = x + y.', '(d) f₁f₂ = g ∘ F with g(x, y) = xy.', 'xy is continuous: |xy − ab| ≤ (|a| + δ)δ + |b|δ, which goes to 0.', 'Banner: in plain words.'],
    vo: 'Now f one plus f two is just g of F, with g the sum. For products, take g of x, y equal to x y. It\'s continuous: x y minus a b is at most the size of x times the change in y, plus b times the change in x, and both go to zero with delta.',
    why: 'Uses the composite rule twice, choosing g to make the operation wanted.',
    svg: () => tag(2) + strip('(c) f₁ + f₂ continuous, from (a) and (b)  (d) f₁f₂ continuous, from (a) and some g') + kit(KD, 1) +
      frag(1, chain(560, 130, { g: 'x + y', gs: 15 }) + ans(50, 170, '(c)  f₁ + f₂ = g ∘ F,  g(x, y) = x + y', 18) + check(480, 171)) +
      frag(2, chain(560, 250, { g: 'xy', gs: 20 }) + ans(50, 260, '(d)  f₁f₂ = g ∘ F,  g(x, y) = xy', 18)) +
      frag(3, fm(40, 330, 'xy − ab = x(y − b) + b(x − a)', { s: 17 }) + fm(40, 365, '|xy − ab| ≤ (|a| + δ)δ + |b|δ  →  0', { s: 17 }) +
        jt(40, 390, 'within δ of (a, b): |x| < |a| + δ, and each coordinate moves less than δ') + check(450, 366)) +
      bn(4, "Once composites are continuous, any continuous two-input operation carries over.") });

  /* ============ P3 · Built from continuous pieces ============ */
  add({ s: 4, d: 14, ti: 'Q: built from continuous pieces', b: '2.P3.Q',
    tech: Q,
    mo: QMO('The card: three functions built from a continuous f.'),
    vo: 'Problem three. f is any continuous function on R three. Explain why these three new functions are continuous. Try it. [4 s]',
    why: 'Practice naming the pieces.',
    svg: () => tag(3) + qcard('f is continuous on ℝ³. Show these are continuous:',
      qrow(200, 185, '(a)', '10 + x f(x, y, z)    on ℝ³', { s: 22 }) + qrow(200, 255, '(b)', 'f(x, x, y)           on ℝ²', { s: 22 }) +
      qrow(200, 325, '(c)', 'f(x₁x₂, x₂x₃, x₃x₄)   on ℝ⁴', { s: 22 })) + pause('Try it.') });

  add({ s: 4, d: 24, ti: 'W: name the pieces', b: '2.P3.W, 2.P3.T',
    tech: 'One row per part: the function, its pieces, and a ✓. On the right of (b) and (c), small machine chains: H (2 in, 3 out) → f, and K (4 in, 3 out) → f. Toolkit row "building blocks" glows.',
    mo: ['The strip.', '(a) a constant plus the product x · f: sums and products.', '(b) f after the linear map H(x, y) = (x, x, y).', '(c) f after K, whose components are products of coordinates.', 'Banner: in plain words.'],
    vo: 'The first is a constant plus x times f: sums and products. The second is f after the linear map x, y to x, x, y. The third is f after a map whose components are products of coordinates, which are polynomials. All continuous.',
    why: 'Each answer is one sentence once the right building blocks are named.',
    svg: () => tag(3) + strip('f continuous on ℝ³:  (a) 10 + x f(x, y, z)  (b) f(x, x, y)  (c) f(x₁x₂, x₂x₃, x₃x₄)') + kit(KD, 2) +
      frag(1, t(40, 170, '(a)', { s: 17, c: 'd' }) + fm(80, 170, '10 + x · f(x, y, z)', { s: 19 }) + jt(80, 194, 'a constant, plus a product of two continuous functions') + check(520, 171)) +
      frag(2, t(40, 260, '(b)', { s: 17, c: 'd' }) + fm(80, 260, 'f ∘ H,  H(x, y) = (x, x, y)', { s: 19 }) + jt(80, 284, 'H is linear: a composite') + check(520, 261) +
        machineN(600, 236, 2, 3, { w: 60, h: 50, l: 'H', ls: 18 }) + arr(680, 261, 704, 261, 'd', { h: 7 }) + machineN(716, 236, 3, 1, { w: 60, h: 50, l: 'f', ls: 18, ci: 'a' })) +
      frag(3, t(40, 350, '(c)', { s: 17, c: 'd' }) + fm(80, 350, 'f ∘ K,  K = (x₁x₂, x₂x₃, x₃x₄)', { s: 19 }) + jt(80, 374, 'each component of K is a polynomial: a composite') + check(520, 351) +
        machineN(600, 326, 4, 3, { w: 60, h: 50, l: 'K', ls: 18 }) + arr(680, 351, 704, 351, 'd', { h: 7 }) + machineN(716, 326, 3, 1, { w: 60, h: 50, l: 'f', ls: 18, ci: 'a' })) +
      bn(4, 'To show continuity, name the pieces and how they are put together.') });

  /* ============ E · Toolkit: sets and extremes ============ */
  const ME = plane(0, 0, 1);
  const blob = (cx, cy, s = 1) => pl(samp(a => [cx + s * (34 + 6 * Math.cos(3 * a)) * Math.cos(a), cy - s * (24 + 4 * Math.sin(2 * a)) * Math.sin(a)], 0, 2 * Math.PI, 60), 'b', { fill: 'b', fo: 0.1, sw: 1.6 });
  add({ s: 5, d: 32, ti: 'Toolkit: sets and extremes', b: '2.E',
    tech: 'The card builds row by row. Row 1: a blue blob with a small ball drawn round an inside point. Row 2: the same blob with a ball round a boundary point, half in, half out (red). Rows 3 and 4 carry tiny graphs: a curve on a closed interval with its max and min dotted; a curve crossing a dashed level. Then the card shrinks to the corner for problems 4–7.',
    mo: ['The empty card: Sets and extremes.', 'Open: every point has a small ball inside the set.', 'Boundary points; closed; bounded.', 'Extreme Value Theorem: max and min on a closed, bounded set.', 'Intermediate Value Theorem: every value in between, on a connected set.', 'The card shrinks to the corner.'],
    vo: "Second toolkit. A set is open if every point has a small ball around it that stays inside. A boundary point has points both in and out of the set in every ball around it. Closed means the set keeps all its boundary points, and bounded means it fits in some ball. On a closed, bounded set, a continuous function has a largest and a smallest value. And on a connected set, it takes every value in between.",
    why: 'Every fact problems 4–7 use, in one card.',
    svg: () => toolkit('Sets and extremes', [
      ['open', 'b', 'every point has a small ball inside the set', 'the open ball of radius r about A: every X with ‖X − A‖ < r'],
      ['boundary · closed', 'r', 'boundary point: every ball has points in and out', 'closed: contains all its boundary points · bounded: fits inside some ball'],
      ['extreme values', 'a', 'f continuous on a closed, bounded set  ⇒  max and min', 'attained at points of the set'],
      ['in-between values', 'a', 'f continuous on a connected set D', 'takes every value between two of its values (connected: any two points joined by a curve in D)'],
    ], KE, {
      0: blob(860, 125, 0.9) + circ(ME, [850, -125], 9, 'b', { fo: 0.3, sw: 1.4 }),
      1: blob(860, 217, 0.9) + circ(ME, [860 + 0.9 * 40, -217], 9, 'r', { fo: 0.2, sw: 1.4 }),
      2: curve(plane(830, 330, 1), samp(x => [x, 18 * Math.sin(x / 14) + 4], 0, 70, 30), 'a', { sw: 1.6 }) + dot(plane(830, 330, 1), [22, 22], 'g', { r: 3.5 }) + dot(plane(830, 330, 1), [66, -14], 'g', { r: 3.5 }),
      3: curve(plane(830, 410, 1), samp(x => [x, 22 * Math.sin(x / 22) - 4], 0, 70, 30), 'a', { sw: 1.6 }) + seg(plane(830, 410, 1), [0, 8], [70, 8], 'a', { dash: 1, sw: 1 }),
    }) });

  /* ============ P4 · An open cylinder ============ */
  const M4 = iso(640, 300, 60);
  const cyl = (c = 'b') => ring3(M4, 1, -1.6, c, { dash: 1, sw: 1.5 }) + ring3(M4, 1, 1.6, c, { dash: 1, sw: 1.5 }) +
    seg3(M4, [0, -1, -1.6], [0, -1, 1.6], c, { dash: 1, sw: 1.5 }) + seg3(M4, [0, 1, -1.6], [0, 1, 1.6], c, { dash: 1, sw: 1.5 }) + seg3(M4, [0, 0, -2], [0, 0, 2.1], 'd', { sw: 1.2 });
  add({ s: 6, d: 14, ti: 'Q: an open cylinder', b: '2.P4.Q',
    tech: Q + ' A dashed blue wireframe cylinder (its wall not included) about the z-axis at the right of the card.',
    mo: QMO('The card: x² + y² < 1 in ℝ³.'),
    vo: 'Problem four. In space, the points where x squared plus y squared is less than one. Show that this set is open. Your turn. [4 s]',
    why: 'Openness checked by hand, with a ball whose size depends on the point.',
    svg: () => tag(4) + qcard('Show that this set in ℝ³ is open:', fm(250, 240, 'x² + y² < 1', { a: 'middle', s: 34 }) + t(250, 290, 'no condition on z', { a: 'middle', s: 15, c: 'd' }) + cyl()) + pause('Your turn.') });

  add({ s: 6, d: 26, ti: 'W: room before the wall', b: '2.P4.W, 2.P4.T',
    tech: 'Working on the left. On the right a top view (the xy cross-section): the wall circle in red dashes (not included), a blue point P at distance r₀ = 0.6 from the axis, and its ball of radius 1 − r₀ = 0.4 drawn in blue, just touching the wall. Toolkit row "open" glows.',
    mo: ['The strip.', 'An infinite solid cylinder about the z-axis, without its wall.', 'A point at distance r₀ < 1 from the axis.', 'Its ball of radius 1 − r₀ stays inside: distance < r₀ + (1 − r₀) = 1.', 'Every point has its ball: open.', 'Banner: in plain words.'],
    vo: 'With no condition on z, this is a solid cylinder around the z axis, without its wall. Take a point at distance r zero from the axis. A ball of radius one minus r zero around it can\'t bring you closer to the wall than that, so you stay inside. Every point has its ball, so the set is open.',
    why: 'The standard openness argument: the ball\'s radius is the room left.',
    svg: () => {
      const M = plane(790, 300, 150);
      return tag(4) + strip('Show that x² + y² < 1 in ℝ³ is open.') + kit(KE, 0) +
        grid(M, -1.15, 1.15, -1.15, 1.15, { nogrid: 1, xl: 'x', yl: 'y' }) + circ(M, [0, 0], 1, 'r', { fo: 0.03, dash: 1 }) + t(790, 470, 'seen from above', { a: 'middle', s: 13, c: 'd' }) +
        frag(1, fm(40, 165, 'x² + y² < 1,  any z', { s: 19 }) + jt(40, 188, 'an infinite solid cylinder about the z-axis, without its wall')) +
        frag(2, fm(40, 235, 'P at distance r₀ < 1 from the axis', { s: 18 }) + dot(M, [0.42, 0.42], 'b', { r: 5, l: 'P', lo: [-18, -8] }) + seg(M, [0, 0], [0.42, 0.42], 'c', { sw: 1.6 }) + t(M(0.15, 0.3)[0], M(0.15, 0.3)[1], 'r₀', { s: 13, c: 'c' })) +
        frag(3, fm(40, 290, 'ball of radius 1 − r₀ about P', { s: 18 }) + fm(40, 325, 'distance to the axis < r₀ + (1 − r₀) = 1', { s: 18 }) +
          circ(M, [0.42, 0.42], 1 - 0.594, 'b', { fo: 0.18 })) +
        frag(4, ans(50, 385, 'every point has its ball: open', 20)) +
        bn(5, 'Open means there is always a little room left before the edge.');
    } });

  /* ============ P5 · Inside the triangle, barely ============ */
  const tri = (M, o = {}) => poly(M, [[0, 0], [1, 0], [0, 1]], 'b', { fo: 0.12, sw: o.sw || 2 });
  add({ s: 7, d: 20, ti: 'Q: inside the triangle, barely', b: '2.P5.Q',
    tech: Q + ' The triangle at the right of the card, with the point drawn just inside the top corner.',
    mo: QMO('The card: the triangle T and the point (0.0001, 0.9998).'),
    vo: 'Problem five. T is the solid triangle with x and y at least zero and x plus y at most one. Describe its boundary, and show that the point, zero point zero zero zero one, zero point nine nine nine eight, is an interior point. Try it. [4 s]',
    why: 'An interior point that is extremely close to the boundary: the ball must be tiny, but it exists.',
    svg: () => {
      const M = plane(640, 360, 200);
      return tag(5) + qcard('T is the triangle  x ≥ 0,  y ≥ 0,  x + y ≤ 1  in ℝ².',
        qrow(160, 190, '(a)', 'Describe the boundary of T.', { s: 19, m: 0 }) + qrow(160, 250, '(b)', 'Show that', { s: 19, m: 0 }) + fm(160, 290, '(0.0001, 0.9998)', { s: 22 }) +
        t(160, 325, 'is an interior point of T.', { s: 19 }) +
        grid(M, -0.1, 1.08, -0.05, 1.1, { nogrid: 1, xl: 'x', yl: 'y' }) + tri(M) + dot(M, [0.012, 0.975], 'a', { r: 4 })) + pause('Try it.');
    } });

  add({ s: 7, d: 32, ti: 'W: three distances', b: '2.P5.W, 2.P5.T',
    tech: 'Working on the left. On the right the triangle with its three edges glowing in turn (a), then a zoomed inset (×4000) of the top corner: the two nearby edge lines, the point, its teal distances to each (0.0001 to x = 0; 0.0000707 to x + y = 1), and a blue ball of radius 0.00007 inside. Toolkit row "boundary · closed · bounded", then "open", glow.',
    mo: ['The strip and the triangle.', '(a) the boundary: the three edges.', '(b) distances from P to the edge lines: 0.0001, 0.9998, 0.0001/√2 ≈ 0.0000707.', 'A ball of radius 0.00007 crosses no edge: interior.', 'Banner: in plain words.'],
    vo: 'The boundary is the three edges of the triangle. For the point, measure its distance to each edge line: one ten-thousandth to the left edge, almost one to the bottom, and to the slanted edge, one ten-thousandth over root two, about seven hundred-thousandths. A ball of radius seven hundred-thousandths stays on the right side of all three lines, so it\'s inside T.',
    why: 'Turns "interior" into three distance checks.',
    svg: () => {
      const M = plane(560, 420, 140), Z = plane(830, 300, 1000000);
      const P0 = [0.0001, 0.9998], zz = ([x, y]) => [x - P0[0] + 0.00004, y - P0[1]];
      const Zm = (x, y) => Z(...zz([x, y]));
      return tag(5) + strip('T: x ≥ 0, y ≥ 0, x + y ≤ 1.  (a) its boundary  (b) is (0.0001, 0.9998) interior?') + kit(KE, 1) +
        grid(M, -0.1, 1.15, -0.05, 1.12, { nogrid: 1 }) + tri(M) +
        frag(1, ans(50, 165, '(a)  the three edges', 19) + jt(50, 192, 'x = 0 and y = 0 from 0 to 1, and x + y = 1 between them') +
          poly(M, [[0, 0], [1, 0], [0, 1]], 'r', { fo: 0, sw: 3.5 })) +
        frag(2, fm(40, 240, 'to x = 0:       0.0001', { s: 17 }) + fm(40, 270, 'to y = 0:       0.9998', { s: 17 }) + fm(40, 300, 'to x + y = 1:   0.0001/√2 ≈ 0.0000707', { s: 17 }) +
          box(700, 140, 290, 280, 's', { fo: 0.06 }) + t(710, 160, 'zoomed in', { s: 12, c: 'd' }) +
          line(...Zm(0, 0.9997), ...Zm(0, 0.99993), 'r', { sw: 2.5 }) + line(...Zm(0.00007, 0.99993), ...Zm(0.0002, 0.9998), 'r', { sw: 2.5 }) +
          t(Zm(0, 0.9997)[0] + 6, Zm(0, 0.9997)[1] - 6, 'x = 0', { s: 11, c: 'r' }) + t(850, 168, 'x + y = 1', { s: 11, c: 'r' }) +
          dot(Z, zz(P0), 'a', { r: 4 }) + line(...Zm(0, 0.9998), ...Zm(0.0001, 0.9998), 'c', { sw: 1.8 }) + line(...Zm(0.0001, 0.9998), ...Zm(0.00015, 0.99985), 'c', { sw: 1.8 }) +
          t(774, 318, '0.0001', { s: 11, c: 'c' }) + t(926, 222, '0.0000707', { s: 11, c: 'c' })) +
        frag(3, fm(40, 350, 'r = 0.00007 < all three', { s: 17 }) + ans(50, 395, '(b)  its ball lies in T: interior ✓', 18) +
          circ(Z, zz(P0), 0.00007, 'b', { fo: 0.2, sw: 1.8 })) +
        bn(4, 'An interior point only needs a ball, however small.');
    } });

  /* ============ P6 · The highest point of a tilted disk ============ */
  const M6 = iso(700, 330, 62);
  const disk6 = (z = 0, c = 'b', o = {}) => curve(M6, samp(a => [Math.SQRT2 * Math.cos(a), Math.SQRT2 * Math.sin(a), z ? Math.SQRT2 * Math.sin(a) : 0], 0, 2 * Math.PI, 80), c, { fill: c, fo: o.fo || 0.1, sw: 2, dash: o.dash });
  add({ s: 8, d: 14, ti: 'Q: the highest point of a tilted disk', b: '2.P6.Q',
    tech: Q + ' The floor disk of radius √2 at the right of the card, in the oblique view.',
    mo: QMO('The card: f(x₁, x₂) = x₂ on x₁² + x₂² ≤ 2.'),
    vo: 'Problem six. Sketch the graph of f equals x two, over the disk of radius root two, and find its maximum. Your turn. [4 s]',
    why: 'A graph over a closed disk, and a maximum you can see.',
    svg: () => tag(6) + qcard('Sketch the graph of f, and find its maximum value:',
      fm(150, 215, 'f(x₁, x₂) = x₂', { s: 28 }) + fm(150, 270, 'on  x₁² + x₂² ≤ 2', { s: 22 }) +
      axes3(M6, [2.2, 2.3, 2], {}) + disk6()) + pause('Your turn.') });

  add({ s: 8, d: 22, ti: 'W: a tilted plane over the disk', b: '2.P6.W, 2.P6.T',
    tech: 'Floor and Surface: the floor disk (blue), then the graph lifts out of it as a tilted amber ellipse, the piece of the plane z = x₂ above the disk. The top point (0, √2, √2) is a green dot with a teal drop line to the floor. Toolkit row "extreme values" glows.',
    mo: ['The strip and the floor disk.', 'The graph: the piece of the plane z = x₂ above the disk.', 'Highest where x₂ is largest: the top of the boundary circle, (0, √2).', 'Max √2; the lowest is −√2 at (0, −√2).', 'Banner: in plain words.'],
    vo: 'The graph is part of the tilted plane z equals x two, cut off above the disk. It\'s highest where x two is largest, at the top of the boundary circle, the point zero, root two. The maximum is root two.',
    why: 'Reads the extreme off the picture, then confirms it from the formula.',
    svg: () => tag(6) + strip('Sketch the graph of f(x₁, x₂) = x₂ on x₁² + x₂² ≤ 2, and find its maximum.') + kit(KE, 2) +
      axes3(M6, [2.2, 2.3, 2], {}) + disk6() +
      frag(1, disk6(1, 'a', { fo: 0.16 }) + fm(40, 170, 'z = x₂', { s: 20 }) + jt(140, 170, 'a piece of a tilted plane, above the disk')) +
      frag(2, dot(M6, [0, Math.SQRT2, Math.SQRT2], 'g', { r: 6, l: '(0, √2, √2)', lo: [10, -6] }) + seg3(M6, [0, Math.SQRT2, 0], [0, Math.SQRT2, Math.SQRT2], 'c', { dash: 1, sw: 1.6 }) +
        fm(40, 230, 'largest x₂ on the disk: (0, √2)', { s: 18 }) + jt(40, 254, 'the top of the boundary circle')) +
      frag(3, ans(50, 310, 'max f = √2,  at (0, √2)', 21) + jt(50, 340, 'and the minimum is −√2, at (0, −√2)')) +
      bn(4, 'On a closed disk the maximum exists, and here it sits on the edge.') });

  /* ============ P7 · True or false on the disk ============ */
  const M7 = plane(735, 285, 105);
  const disk7 = () => grid(M7, -1.2, 1.25, -1.2, 1.2, { nogrid: 1, xl: 'x', yl: 'y' }) + circ(M7, [0, 0], 1, 'b', { fo: 0.08 }) +
    dot(M7, [1, 0], 'a', { r: 5, l: 'f = 10', lo: [8, -8], ls: 13 }) + dot(M7, [0, 0.25], 'a', { r: 5, l: 'f = −10', lo: [-62, -8], ls: 13 });
  add({ s: 9, d: 22, ti: 'Q: true or false on the disk', b: '2.P7.Q',
    tech: Q + ' The closed unit disk at the right of the card, with the two given values marked.',
    mo: QMO('The card: f continuous on the closed disk, max 10, f(1, 0) = 10, f(0, 1/4) = −10; four claims.'),
    vo: 'Problem seven. f is continuous on the closed unit disk, with maximum ten at one, zero, and the value minus ten at zero, one quarter. Which of these four statements must be true? Try it. [4 s]',
    why: 'The two big theorems, and one claim that does not follow.',
    svg: () => tag(7) + qcard('f is continuous on x² + y² ≤ 1, with max value 10,',
      t(485, 134, 'f(1, 0) = 10  and  f(0, 1/4) = −10.  Which must be true?', { a: 'middle', s: 20, w: 600 }) +
      qrow(160, 190, '(a)', 'f = 0 somewhere in the disk.', { s: 17, m: 0 }) + qrow(160, 235, '(b)', 'f has a minimum value on the disk.', { s: 17, m: 0 }) +
      qrow(160, 280, '(c)', '−10 is the minimum value of f.', { s: 17, m: 0 }) + qrow(160, 325, '(d)', 'If x² + (y − 1/4)² is small enough,', { s: 17, m: 0 }) + t(160, 350, 'then f(x, y) < −9.98.', { s: 17 }) +
      disk7()) + pause('Try it.') });

  add({ s: 9, d: 34, ti: 'W: three yes, one not necessarily', b: '2.P7.W, 2.P7.T',
    tech: 'Four verdict pills build down the left, each with a one-line reason. On the right the disk: (a) the segment from (1, 0) to (0, 1/4) with a green dot where f crosses 0; (c) a red dot at (−1, 0) labelled "f ≈ −65 for one such f"; (d) a small blue disk round (0, 1/4). Toolkit rows "in-between values", "extreme values" glow.',
    mo: ['The strip and the disk.', '(a) True: along the segment, f runs from 10 to −10, so it crosses 0.', '(b) True: the closed disk is closed and bounded.', '(c) Not necessarily: f = 10 − (320/17)((x − 1)² + y²) fits, and dips to about −65.', '(d) True: continuity at (0, 1/4), tolerance 0.02.', 'Banner: in plain words.'],
    vo: 'a is true: on the segment between the two points, f runs from ten down to minus ten, so it crosses zero. b is true: the closed disk is closed and bounded. c doesn\'t follow: here\'s a function that fits every fact but dips to about minus sixty-five on the far side. And d is true: that\'s continuity at zero, one quarter, with a tolerance of two hundredths.',
    why: 'Separates what the theorems guarantee from what they do not.',
    svg: () => tag(7) + strip('f continuous on the closed unit disk, max 10, f(1, 0) = 10, f(0, 1/4) = −10.') + kit(KE, 3) + disk7() +
      frag(1, t(40, 160, '(a)', { s: 16, c: 'd' }) + verdict(80, 160, 'true', 'g') + jt(170, 160, 'along the segment, f runs from 10 to −10: it crosses 0') +
        seg(M7, [1, 0], [0, 0.25], 'a', { sw: 2 }) + dot(M7, [0.5, 0.125], 'g', { r: 5, l: 'f = 0', lo: [-10, 22], ls: 12 })) +
      frag(2, t(40, 225, '(b)', { s: 16, c: 'd' }) + verdict(80, 225, 'true', 'g') + jt(170, 225, 'the closed disk is closed and bounded: extreme values')) +
      frag(3, t(40, 290, '(c)', { s: 16, c: 'd' }) + verdict(80, 290, 'not necessarily', 'r') +
        fm(80, 325, 'f = 10 − (320/17)((x − 1)² + y²)', { s: 14 }) + jt(80, 348, 'fits every fact, but f(−1, 0) ≈ −65.3') +
        dot(M7, [-1, 0], 'r', { r: 5.5, l: 'f ≈ −65', lo: [-58, 24], ls: 12 })) +
      frag(4, t(40, 400, '(d)', { s: 16, c: 'd' }) + verdict(80, 400, 'true', 'g') + jt(170, 400, 'continuity at (0, 1/4), with tolerance ε = 0.02') +
        circ(M7, [0, 0.25], 0.12, 'b', { fo: 0.25, sw: 1.6 })) +
      bn(5, 'Continuity guarantees crossings, extremes and nearby values, but not where the minimum is.') });

  /* ============ F · Toolkit: uniform continuity ============ */
  add({ s: 10, d: 30, ti: 'Toolkit: uniform continuity', b: '2.F',
    tech: 'The card builds row by row. Row 1 carries the uniform motif: three equal blue δ disks at different places along a line. Then the card shrinks to the corner for problems 8–10.',
    mo: ['The empty card: Uniform continuity.', 'One δ for each ε, good at every point.', 'A bound on how fast F changes gives δ = ε/K.', 'The matrix norm, and ‖CX‖ ≤ ‖C‖‖X‖.', 'Cauchy–Schwarz, and the reverse triangle inequality.', 'The card shrinks to the corner.'],
    vo: "Last toolkit. Uniformly continuous means one delta works everywhere for a given epsilon. A bound on how fast F can change is enough: delta is epsilon over that bound. A matrix's norm is the square root of the sum of its squared entries, and it bounds how much the matrix can stretch. And two inequalities: Cauchy–Schwarz, and the reverse triangle inequality.",
    why: 'Every fact problems 8–10 use, in one card.',
    svg: () => toolkit('Uniform continuity', [
      ['uniform', 'b', 'one δ for each ε, good at every point of S', '‖X − Z‖ < δ  ⇒  ‖F(X) − F(Z)‖ < ε,  for all X, Z in S'],
      ['slope bound', 'a', '‖F(X) − F(Y)‖ ≤ K‖X − Y‖  ⇒  δ = ε/K', 'a bound on how fast F can change is enough'],
      ['matrix norm', 'v', '‖C‖ = √(sum of squared entries)    ‖CX‖ ≤ ‖C‖‖X‖', 'it bounds how much C can stretch a vector'],
      ['two inequalities', 'c', '|A · B| ≤ ‖A‖‖B‖      |‖X‖ − ‖Y‖| ≤ ‖X − Y‖', 'Cauchy–Schwarz; the reverse triangle inequality'],
    ], KF, { 0: [800, 850, 900].map((x, i) => circ(ME, [x, -118 + (i - 1) * 6], 14, 'b', { fo: 0.18, sw: 1.5 }) + dot(ME, [x, -118 + (i - 1) * 6], 'b', { r: 2.5 })).join('') }) });

  /* ============ P8 · One δ for every point ============ */
  add({ s: 11, d: 18, ti: 'Q: one δ for every point', b: '2.P8.Q',
    tech: Q,
    mo: QMO('The card: F(X) = [−1 5; 5 −1]X; (a), (b), (c).'),
    vo: 'Problem eight. F is the matrix minus one, five, five, minus one, times X. Find a number c that bounds how much F stretches, a number d that bounds how fast it changes, and decide whether F is uniformly continuous. Your turn. [4 s]',
    why: 'Uniform continuity of a linear map, with real numbers.',
    svg: () => tag(8) + qcard('Consider the linear function',
      fm(330, 185, 'F(X) =', { s: 24 }) + mat(420, 150, [['−1', '5'], ['5', '−1']], { s: 22, cw: 52, rh: 38, c: 'v' }) + mat(540, 150, [['x₁'], ['x₂']], { s: 22, cw: 48, rh: 38 }) +
      qrow(180, 280, '(a)', 'Find c with ‖F(X)‖ ≤ c‖X‖.', { s: 18, m: 0 }) + qrow(180, 320, '(b)', 'Find d with ‖F(X) − F(Y)‖ ≤ d‖X − Y‖.', { s: 18, m: 0 }) +
      qrow(180, 360, '(c)', 'Is F uniformly continuous?', { s: 18, m: 0 })) + pause('Your turn.') });

  const M8 = plane(800, 310, 17);
  add({ s: 11, d: 30, ti: 'W: the matrix norm does it', b: '2.P8.W, 2.P8.T',
    tech: 'Working on the left. On the right: the unit circle (blue), its image under C (a lilac ellipse with half-axes 6 along (1, −1) and 4 along (1, 1)), and a dashed teal circle of radius √52 ≈ 7.2 that contains it. Toolkit rows "matrix norm", then "slope bound", glow.',
    mo: ['The strip.', '‖C‖ = √(1 + 25 + 25 + 1) = √52 ≈ 7.2: (a) c = √52.', 'The picture: the unit circle goes inside the circle of radius √52; the best c is 6.', '(b) F(X) − F(Y) = F(X − Y): d = √52.', '(c) Yes: δ = ε/√52 works at every point.', 'Banner: in plain words.'],
    vo: 'The matrix norm is the root of one plus twenty-five plus twenty-five plus one: root fifty-two, about seven point two. That\'s a valid c. The best possible is actually six, but any c that works is enough. Because F is linear, F of X minus F of Y is F of X minus Y, so the same number works for d. And then delta equals epsilon over root fifty-two works everywhere: F is uniformly continuous.',
    why: 'Shows why one number controls F everywhere.',
    svg: () => tag(8) + strip('F(X) = [−1 5; 5 −1]X.  (a) c  (b) d  (c) uniformly continuous?') + kit(KF, 2) +
      grid(M8, -8, 8, -8, 8, { nogrid: 1 }) + circ(M8, [0, 0], 1, 'b', { fo: 0.3, sw: 1.6 }) +
      frag(1, fm(40, 165, '‖C‖ = √(1 + 25 + 25 + 1) = √52 ≈ 7.2', { s: 18 }) + ans(50, 215, '(a)  c = √52', 20) + jt(220, 215, 'or anything larger')) +
      frag(2, curve(M8, samp(a => [-Math.cos(a) + 5 * Math.sin(a), 5 * Math.cos(a) - Math.sin(a)], 0, 2 * Math.PI, 90), 'v', { fill: 'v', fo: 0.1, sw: 2.2 }) +
        circ(M8, [0, 0], Math.sqrt(52), 'c', { fo: 0, dash: 1, sw: 1.6 }) + t(M8(5.2, 5.2)[0] + 4, M8(5.2, 5.2)[1], '√52', { s: 13, c: 'c', w: 700 }) +
        dot(M8, [-6 / Math.SQRT2, 6 / Math.SQRT2], 'v', { r: 4, l: 'stretch 6', lo: [-70, -8], ls: 12 }) + jt(40, 245, 'the smallest c that works is 6, reached along X = (1, −1)')) +
      frag(3, fm(40, 295, 'F(X) − F(Y) = F(X − Y)', { s: 18 }) + ans(50, 340, '(b)  d = √52', 20)) +
      frag(4, ans(50, 400, '(c)  yes: δ = ε/√52, at every point', 19)) +
      bn(5, 'Every linear function is uniformly continuous: its stretch is bounded once and for all.') });

  /* ============ P9 · Dot products are continuous ============ */
  add({ s: 12, d: 16, ti: 'Q: dot products are continuous', b: '2.P9.Q',
    tech: Q,
    mo: QMO('The card: C, X, Y in ℝⁿ; (a) C · X uniformly continuous, (b) X · Y continuous.'),
    vo: 'Problem nine. Use Cauchy–Schwarz to prove that dotting with a fixed vector is uniformly continuous, and that the dot product of two moving vectors is continuous. Try it. [4 s]',
    why: 'Cauchy–Schwarz as a continuity tool, and where uniformity is lost.',
    svg: () => tag(9) + qcard('C, X and Y are in ℝⁿ. Use Cauchy–Schwarz,  |A · B| ≤ ‖A‖‖B‖,  to prove:',
      qrow(200, 210, '(a)', 'f(X) = C · X  is uniformly continuous on ℝⁿ;', { s: 20 }) + qrow(200, 290, '(b)', 'g(X, Y) = X · Y  is continuous on ℝ²ⁿ.', { s: 20 })) + pause('Try it.') });

  add({ s: 12, d: 20, ti: 'W: (a), one δ for all X', b: '2.P9.W1',
    tech: 'Two lines of working and the green answer. On the right, the uniform motif: equal blue δ disks at several places, each mapped into an amber ε band of the same height. Toolkit row "two inequalities" glows.',
    mo: ['The strip.', '|C · X − C · Y| = |C · (X − Y)| ≤ ‖C‖‖X − Y‖.', '(a) δ = ε/‖C‖, the same at every X (C = 0: f is constant).'],
    vo: 'C dot X minus C dot Y is C dot the difference, and Cauchy–Schwarz bounds that by the length of C times the distance. So delta equals epsilon over the length of C works everywhere.',
    why: 'The slope bound, delivered by Cauchy–Schwarz.',
    svg: () => tag(9) + strip('(a) f(X) = C · X is uniformly continuous on ℝⁿ.  (b) g(X, Y) = X · Y is continuous.') + kit(KF, 3) +
      frag(1, fm(40, 175, '|C · X − C · Y| = |C · (X − Y)|', { s: 19 }) + fm(40, 215, '                ≤ ‖C‖‖X − Y‖', { s: 19 }) + jt(40, 240, 'Cauchy–Schwarz')) +
      frag(2, ans(50, 300, '(a)  δ = ε/‖C‖,  at every X', 20) + jt(50, 330, 'if C = 0, f is constant: any δ works') +
        [620, 740, 860].map((x, i) => circ(ME, [x, -260 - i * 20], 22, 'b', { fo: 0.18, sw: 1.6 }) + dot(ME, [x, -260 - i * 20], 'b', { r: 3 })).join('') +
        t(740, 360, 'the same δ ball, wherever X is', { a: 'middle', s: 13, c: 'b' })) });

  add({ s: 12, d: 30, ti: 'W: (b), add and subtract', b: '2.P9.W2, 2.P9.T',
    tech: 'Working on the left; the added-and-subtracted X · V in amber. The δ in the final estimate depends on ‖U‖ and ‖V‖: a grey note, with the ‖U‖ and ‖V‖ highlighted. Toolkit row "two inequalities" glows.',
    mo: ['The strip.', 'X · Y − U · V = X · (Y − V) + (X − U) · V.', 'Within δ of (U, V): ≤ ‖X‖δ + δ‖V‖ ≤ (‖U‖ + δ)δ + δ‖V‖ → 0.', '(b) continuous at every (U, V).', 'The δ depends on ‖U‖ and ‖V‖: no uniformity from this.', 'Banner: in plain words.'],
    vo: 'For two moving vectors, add and subtract X dot V. Each piece is a dot product with a small difference, so Cauchy–Schwarz bounds it. Near U, V the total is at most the length of U plus delta, times delta, plus delta times the length of V, which shrinks to zero with delta. Notice the delta we need depends on where we are.',
    why: 'The same tool, and the point where a point-by-point δ appears.',
    svg: () => tag(9) + strip('(b) g(X, Y) = X · Y is continuous on ℝ²ⁿ, at each point (U, V).') + kit(KF, 3) +
      frag(1, fm(40, 170, 'X · Y − U · V = X · (Y − V) + (X − U) · V', { s: 19 }) + jt(40, 194, 'add and subtract X · V', { c: 'a' })) +
      frag(2, fm(40, 245, '|X · Y − U · V| ≤ ‖X‖‖Y − V‖ + ‖X − U‖‖V‖', { s: 18 }) + fm(40, 285, '               ≤ (‖U‖ + δ)δ + δ‖V‖  →  0', { s: 18 }) +
        jt(40, 308, 'within δ of (U, V): ‖X − U‖ < δ, ‖Y − V‖ < δ, so ‖X‖ < ‖U‖ + δ')) +
      frag(3, ans(50, 365, '(b)  continuous at every (U, V)', 20)) +
      frag(4, jt(50, 405, 'the δ needed depends on ‖U‖ and ‖V‖: far out, it must be smaller', { c: 'r', s: 14 })) +
      bn(5, 'A fixed C gives one δ everywhere; with two moving vectors, δ depends on the point.') });

  /* ============ P10 · 1/‖X‖ away from the origin ============ */
  add({ s: 13, d: 18, ti: 'Q: 1/‖X‖ away from the origin', b: '2.P10.Q',
    tech: Q,
    mo: QMO('The card: f = 1/‖X‖ on ‖X‖ ≥ 2, and the identity.'),
    vo: 'Last one, problem ten. f is one over the length of X, but only where the length is at least two. Use this identity to show f is uniformly continuous there. Your turn. [4 s]',
    why: 'Uniform continuity won by staying away from the steep part.',
    svg: () => tag(10) + qcard('f(X) = 1/‖X‖  on the set D where  ‖X‖ ≥ 2.',
      t(485, 175, 'Use the identity', { a: 'middle', s: 18 }) + fm(485, 235, '1/‖X‖ − 1/‖Y‖ = (‖Y‖ − ‖X‖)/(‖X‖‖Y‖)', { a: 'middle', s: 22 }) +
      t(485, 300, 'to show that f is uniformly continuous on D.', { a: 'middle', s: 18 })) + pause('Your turn.') });

  const M10 = plane(640, 430, 46);
  add({ s: 13, d: 26, ti: 'W: the bottom is at least 4', b: '2.P10.W, 2.P10.T',
    tech: 'Working on the left. On the right the graph of 1/r against r: steep and red (dashed, excluded) for r < 2, gentle amber for r ≥ 2, with a teal slope triangle at r = 2 marked "slope −1/4". Toolkit rows "two inequalities", then "slope bound", glow.',
    mo: ['The strip.', 'Both lengths are at least 2: the bottom is at least 4.', 'Reverse triangle: |‖Y‖ − ‖X‖| ≤ ‖X − Y‖.', 'So |f(X) − f(Y)| ≤ ‖X − Y‖/4: δ = 4ε everywhere.', 'The picture: steep near 0, gentle past 2.', 'Banner: in plain words.'],
    vo: 'Both lengths are at least two, so their product is at least four. The top is at most the distance between X and Y, by the reverse triangle inequality. So f changes by at most a quarter of the distance: delta equals four epsilon, everywhere. Near the origin it would be too steep, which is why we stayed out.',
    why: 'Finds the slope bound from the identity.',
    svg: () => tag(10) + strip('f(X) = 1/‖X‖ on ‖X‖ ≥ 2. Show f is uniformly continuous there.') + kit(KF, 1) +
      frag(1, fm(40, 165, '‖X‖ ≥ 2, ‖Y‖ ≥ 2  ⇒  ‖X‖‖Y‖ ≥ 4', { s: 18 })) +
      frag(2, fm(40, 215, '|‖Y‖ − ‖X‖| ≤ ‖X − Y‖', { s: 18 }) + jt(320, 215, 'the reverse triangle inequality')) +
      frag(3, fm(40, 270, '|f(X) − f(Y)| ≤ ‖X − Y‖/4', { s: 19 }) + ans(50, 320, 'δ = 4ε,  at every point of D', 20)) +
      frag(4, grid(M10, -0.2, 7, -0.2, 6.2, { nogrid: 1, xl: 'r' }) + curve(M10, samp(r => [r, 1 / r], 0.17, 2, 40), 'r', { sw: 2.2, dash: 1 }) +
        curve(M10, samp(r => [r, 1 / r], 2, 7, 40), 'a', { sw: 3 }) + dot(M10, [2, 0.5], 'a', { r: 4 }) +
        seg(M10, [2, 0.5], [4, 0.5], 'c', { sw: 1.5 }) + seg(M10, [4, 0.5], [4, 0], 'c', { sw: 1.5 }) + seg(M10, [2, 0.5], [4, 0], 'c', { sw: 1.5, dash: 1 }) +
        t(M10(4, 0.4)[0] + 8, M10(4, 0.4)[1], 'slope −1/4 at r = 2', { s: 12, c: 'c' }) + t(M10(0.4, 5)[0] + 10, M10(0.4, 5)[1], 'too steep near 0', { s: 12, c: 'r' }) +
        t(M10(2, 0)[0], M10(2, 0)[1] + 16, '2', { a: 'middle', s: 12, c: 'd' })) +
      bn(5, 'Keep away from where a function gets steep, and one δ works everywhere.') });

  /* ============ S1 · Outro ============ */
  add({ s: 14, d: 18, ti: 'Ten answers', b: '2.S1',
    tech: 'The ten green answer boxes, each shrunk to a small tile with its problem number and a ✓, fill a 2 × 5 grid in order (about 0.15 s apart), tinted by group. Then the title card comes up, with the countdown ring as its logo, and holds ~1.5 s.',
    mo: ['The frame clears.', 'Ten ticks fill a 2 × 5 grid.', 'Title: Pause and Map: Tolerance and Precision, with the ring as its logo.'],
    vo: "That's all ten. If one tripped you up, go back to its four seconds and try it again before you watch the answer.",
    why: 'Closes the loop on the promise, and invites a second try.',
    svg: () => frag(1, [...Array(10)].map((_, k) => { const x = 235 + (k % 5) * 110, y = 110 + Math.floor(k / 5) * 62;
      return box(x, y, 90, 48, k < 3 ? 'b' : k < 7 ? 'a' : 'c', { fo: 0.08 }) + t(x + 30, y + 31, String(k + 1), { a: 'middle', s: 18, w: 700 }) + check(x + 64, y + 32, 'g', 20); }).join('')) +
      frag(2, ring(500, 380, 4, { r: 30 }) + t(500, 470, 'Pause and Map', { a: 'middle', s: 44, w: 800 }) + t(500, 506, 'Tolerance and Precision', { a: 'middle', s: 22, c: 'b', w: 700 })) });

  let acc = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = acc; acc += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: acc };
})(typeof window !== 'undefined' ? window : globalThis);
