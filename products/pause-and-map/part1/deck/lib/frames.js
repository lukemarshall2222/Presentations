/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen · b: outline beat ids
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions its source text. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, fm, box, pill, arr, line, frag, fragOut, check, cross, ring, plane, grid, vec, dot, poly, seg, rmark,
    iso, axes3, vec3, poly3, seg3, mat, machineN, banner, pl, samp, curve, wire, ring3, sph, circ, hole, field, sector } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Intro', fam: 'in' },
    { id: 'A', name: 'Toolkit: linear functions and matrices', fam: 'tk' },
    { id: 'P1', name: 'Seven functions as matrices', fam: 'li' },
    { id: 'P2', name: 'A plane as a level set', fam: 'li' },
    { id: 'P3', name: 'The output is a combination of columns', fam: 'li' },
    { id: 'B', name: 'Toolkit: level sets', fam: 'tk' },
    { id: 'P4', name: 'A function that switches off', fam: 'ls' },
    { id: 'P5', name: 'Three rings of level sets', fam: 'ls' },
    { id: 'P6', name: 'Spheres and planes', fam: 'ls' },
    { id: 'P7', name: 'Two vector fields, measured', fam: 'ls' },
    { id: 'P8', name: 'Lines through a missing point', fam: 'ls' },
    { id: 'C', name: 'Toolkit: maps and approximations', fam: 'tk' },
    { id: 'P9', name: 'Running out along radii', fam: 'mp' },
    { id: 'P10', name: 'Turn the sphere, move the plane', fam: 'mp' },
    { id: 'P11', name: 'The error is the square of the step', fam: 'ap' },
    { id: 'P12', name: 'Where the gravity approximations come from', fam: 'ap' },
    { id: 'S1', name: 'Outro', fam: 'in' },
  ];

  /* ---------- the frame template ---------- */
  const N = 12;
  const len = s => [...String(s)].length;
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const jt = (x, y, s, o = {}) => t(x, y, s, { s: 13, c: 'd', ...o });
  const tag = k => pill(24, 14, `Problem ${k} of ${N}`, 'a', { s: 14, h: 30 });
  const qcard = (prompt, body, h = 334) => box(90, 66, 790, h, 's', { fo: 0.07 }) + t(485, 108, prompt, { a: 'middle', s: 20, w: 600 }) + body;
  const pause = (cue, f = 1) => frag(f, ring(930, 62, 4, { l: 'pause · 4 s' }) + t(485, 466, cue, { a: 'middle', s: 20, c: 'a', w: 700 }));
  const qrow = (x, y, lab, s, o = {}) => t(x - 44, y, lab, { s: 17, c: 'd' }) + fm(x, y, s, { s: 20, ...o });
  const strip = text => box(24, 56, 760, 40, 's', { fo: 0.07 }) + t(40, 82, text, { s: 14, m: 1, c: 'p' });
  const KA = ['linear', 'to ℝ: C · X', 'to ℝᵐ: CX', 'standard vectors Eⱼ'];
  const KB = ['level set', 'domain', 'distance from 0', 'floor → graph'];
  const KC = ['maps · composites', 'circle · sphere', 'square of a sum', "Taylor's theorem"];
  const kit = (rows, hi) => box(800, 10, 176, 26 + rows.length * 16, 'k', { fo: 0.25 }) + t(812, 27, 'toolkit', { s: 11, c: 'd', w: 700 }) +
    rows.map((r, i) => i === hi ? `<circle cx="815" cy="${41 + i * 16}" r="3" fill="${D.col('a')}"/>` + t(824, 45 + i * 16, r, { s: 11, c: 'a', w: 700 })
      : t(824, 45 + i * 16, r, { s: 11, c: 'd' })).join('');
  const ans = (x, y, s, size = 20, o = {}) => box(x - 10, y - size * 0.95, len(s) * size * 0.6 + 20, size * 1.4, 'g', { fo: 0.1 }) + fm(x, y, s, { s: size, c: o.c || 'i' });
  const bn = (f, text) => frag(f, banner(text));
  // a toolkit card: title, rows [label, colour, formula, sub], an optional picture per row, then the shrink step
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
  add({ s: 0, d: 20, ti: 'How this works', b: '1.S0',
    tech: 'Title and subtitle type in. The four boxes of the strip pop in left to right with their arrows. The ring then runs one quick demo count (about 0.4 s per number, not the real 4 s).',
    mo: ['Title: Pause and Map: Level Sets and Linear Maps.', 'The strip: the question → 4 s to try → the answer → in plain words.', 'The ring demonstrates one quick count: 4, 3, 2, 1.'],
    vo: "Twelve problems on functions of several variables: matrices, level sets, and maps. For each one, I'll read the question, then give you four seconds of quiet. That's your cue to pause the video and work it out. Then we'll go through it together.",
    why: 'Sets the rhythm of the whole video once, so every later pause is expected.',
    svg: () => t(500, 130, 'Pause and Map', { a: 'middle', s: 54, w: 800 }) + t(500, 178, 'Level Sets and Linear Maps', { a: 'middle', s: 28, c: 'b', w: 700 }) +
      t(500, 212, 'twelve worked problems on functions of several variables', { a: 'middle', s: 17, c: 'd' }) +
      frag(1, [['the question', 's'], ['4 s to try', 'a'], ['the answer', 'g'], ['in plain words', 'p']].map(([l, c], i) =>
        box(70 + i * 230, 260, 170, 70, c, { fo: 0.1, l, ls: 17 }) + (i < 3 ? arr(246 + i * 230, 295, 294 + i * 230, 295, 'd') : '')).join('')) +
      frag(2, ring(500, 420, 4, { l: 'pause the video now' })) });

  /* ============ A · Toolkit: linear functions and matrices ============ */
  add({ s: 1, d: 30, ti: 'Toolkit: linear functions and matrices', b: '1.A',
    tech: 'A slate card builds row by row, one row per sentence of the VO. Row 3 carries a tiny worked instance: (x₁ + 2x₂, 3x₁) and its 2 × 2 matrix, the first output\'s row lit lilac. At the end the card shrinks into the top-right corner, where it stays as the mini toolkit for problems 1–3; there, the row in use glows amber.',
    mo: ['The empty card: Linear functions and matrices.', 'Linear: scaling and adding pass straight through.', 'One output: a dot product with a fixed vector C.', 'm outputs: a matrix; row k holds output k.', 'The standard vectors Eⱼ build every X.', 'The card shrinks to the corner.'],
    vo: "Here's the first toolkit. A linear function respects scaling and adding. One with a single output is a dot product with a fixed vector C. One with m outputs is a matrix times X, and row k of the matrix holds the coefficients of output k. And every X is built from the standard vectors, E one to E n.",
    why: 'The video is standalone: every fact problems 1–3 use is on this card.',
    svg: () => toolkit('Linear functions and matrices', [
      ['linear', 'v', 'L(aU) = aL(U)     L(U + V) = L(U) + L(V)', 'scaling and adding pass straight through'],
      ['to ℝ', 'v', 'ℓ(X) = C · X', 'one output: a dot product with a fixed vector C'],
      ['to ℝᵐ', 'v', 'L(X) = CX,   C is m × n', 'row k of C holds the coefficients of output k'],
      ['standard vectors', 'b', 'Eⱼ = (0, …, 1, …, 0)     X = x₁E₁ + ⋯ + xₙEₙ', 'a 1 in place j, zeros everywhere else'],
    ], KA, { 2: fm(640, 300, '(x₁ + 2x₂, 3x₁)', { s: 14, c: 'd' }) + t(790, 300, '→', { s: 16, c: 'd' }) + mat(812, 268, [['1', '2'], ['3', '0']], { s: 14, cw: 30, rh: 26, hr: 0, hcol: 'v' }) }) });

  /* ============ P1 · Seven functions as matrices ============ */
  add({ s: 2, d: 22, ti: 'Q: seven functions as matrices', b: '1.P1.Q',
    tech: Q + ' Seven rows on the card; (a)–(d) in two columns, (e)–(g) full width. The input count of each function is part of the question, so the left-hand sides are written in full.',
    mo: QMO('The card: seven linear functions, (a) to (g).'),
    vo: 'Problem one. Here are seven linear functions. Write each one as a dot product with a vector C, or as a matrix C times X. Watch how many inputs each one takes. Pause the video and try it. [4 s]',
    why: 'A warm-up that fixes the shape rule: one row per output, one column per input.',
    svg: () => tag(1) + qcard('Write each as  f(X) = C · X  or  F(X) = CX.',
      qrow(160, 165, '(a)', 'f(x₁, x₂) = x₁ + 2x₂', { s: 17 }) + qrow(520, 165, '(b)', 'f(x₁, x₂, x₃) = x₁ + 2x₂', { s: 17 }) +
      qrow(160, 210, '(c)', 'F(x₁, x₂) = (x₁, x₁ + 2x₂)', { s: 17 }) + qrow(520, 210, '(d)', 'F(x₁, x₂, x₃) = (x₁, x₁ + 2x₂)', { s: 17 }) +
      qrow(160, 262, '(e)', 'F(x₁, x₂, x₃, x₄) = (x₄ − x₂, x₃ − x₁, x₂ + 5x₁, x₁ + x₂ + x₃ + x₄)', { s: 16 }) +
      qrow(160, 310, '(f)', 'F(x₁, x₂) = (x₁, 5x₁, −x₂, −2x₁, x₂)', { s: 17 }) +
      qrow(160, 358, '(g)', 'F(x₁, x₂, x₃, x₄, x₅) = (x₁, 5x₁, −x₂, −2x₁, x₂)', { s: 17 })) + pause('Pause the video and try it.') });

  add({ s: 2, d: 30, ti: 'W: (a)–(d), read off the coefficients', b: '1.P1.W1',
    tech: 'Four rows build in turn: the function on the left, written with every input showing (unused ones as 0x in grey), and its vector or matrix on the right in a green answer box. In (d) the zero column glows amber. Toolkit rows "to ℝ" then "to ℝᵐ" glow.',
    mo: ['The strip and the mini toolkit.', '(a) C = (1, 2).', '(b) C = (1, 2, 0): x₃ is an input that is never used.', '(c) one row per output: [1 0; 1 2].', '(d) the same rows with a zero column for x₃: [1 0 0; 1 2 0].'],
    vo: 'Read off coefficients. In a, C is one, two. In b there\'s a third input that never appears, so its coefficient is zero: C is one, two, zero. In c each output gives a row: one, zero, then one, two. And d is the same with a column of zeros for x three.',
    why: 'Makes the one point of the problem visible: the inputs count, even the unused ones.',
    svg: () => tag(1) + strip('Write as C · X or CX:  (a)–(d) the functions x₁ + 2x₂ and (x₁, x₁ + 2x₂)') + kit(KA, 2) +
      frag(1, t(40, 150, '(a)', { s: 17, c: 'd' }) + fm(80, 150, 'x₁ + 2x₂', { s: 19 }) + t(330, 150, '→', { s: 20, c: 'd' }) + ans(380, 150, 'C = (1, 2)', 19)) +
      frag(2, t(40, 205, '(b)', { s: 17, c: 'd' }) + fm(80, 205, 'x₁ + 2x₂ + {d|0x₃}', { s: 19 }) + t(330, 205, '→', { s: 20, c: 'd' }) + ans(380, 205, 'C = (1, 2, 0)', 19) +
        jt(580, 205, 'x₃ is an input that never appears: coefficient 0')) +
      frag(3, t(40, 290, '(c)', { s: 17, c: 'd' }) + fm(80, 278, 'x₁', { s: 19 }) + fm(80, 308, 'x₁ + 2x₂', { s: 19 }) + t(330, 295, '→', { s: 20, c: 'd' }) +
        fm(380, 296, 'C =', { s: 19 }) + mat(425, 254, [['1', '0'], ['1', '2']], { s: 18, cw: 38, rh: 32 }) + box(370, 248, 155, 88, 'g', { fo: 0.06 }) + jt(560, 295, 'one row per output, in input order')) +
      frag(4, t(40, 408, '(d)', { s: 17, c: 'd' }) + fm(80, 396, 'x₁ + {d|0x₂ + 0x₃}', { s: 19 }) + fm(80, 426, 'x₁ + 2x₂ + {d|0x₃}', { s: 19 }) + t(330, 412, '→', { s: 20, c: 'd' }) +
        fm(380, 413, 'C =', { s: 19 }) + mat(425, 371, [['1', '0', '0'], ['1', '2', '0']], { s: 18, cw: 38, rh: 32, hc: 2, hcol: 'a' }) + box(370, 365, 193, 88, 'g', { fo: 0.06 }) +
        jt(600, 412, '2 × 3: two outputs, three inputs')) });

  add({ s: 2, d: 32, ti: 'W: (e)–(g), one row per output', b: '1.P1.W2, 1.P1.T',
    tech: '(e): the four outputs are listed on the left, each beside its row of coefficients in input order; the third output, x₂ + 5x₁, is rewritten x₁-first and its row 5, 1, 0, 0 glows amber. (f) and (g) build to the right, with size labels under each; in (g) the three zero columns are boxed amber. Toolkit row "to ℝᵐ" glows.',
    mo: ['The strip again.', '(e) each output becomes a row, in the order x₁, x₂, x₃, x₄.', '(f) five outputs, two inputs: 5 × 2.', '(g) five inputs, two used: the same rows plus three zero columns.', 'Banner: in plain words.'],
    vo: 'For e, put each output\'s coefficients in input order. The third output, x two plus five x one, becomes five, one, zero, zero. f has five outputs and two inputs, so its matrix is five by two. And g takes five inputs but uses only two, so it\'s the same matrix with three columns of zeros.',
    why: 'The bigger cases, where the order of the inputs and the unused inputs are the traps.',
    svg: () => {
      const E = [['0', '−1', '0', '1'], ['−1', '0', '1', '0'], ['5', '1', '0', '0'], ['1', '1', '1', '1']];
      const Fm = [['1', '0'], ['5', '0'], ['0', '−1'], ['−2', '0'], ['0', '1']];
      const Gm = Fm.map(r => [...r, '0', '0', '0']);
      const o = { s: 17, cw: 42, rh: 34 };
      return tag(1) + strip('(e) (x₄ − x₂, x₃ − x₁, x₂ + 5x₁, x₁ + ⋯ + x₄)  (f) five outputs of x₁, x₂  (g) of x₁…x₅') + kit(KA, 2) +
        frag(1, ['x₄ − x₂', 'x₃ − x₁', 'x₂ + 5x₁', 'x₁ + x₂ + x₃ + x₄'].map((s, i) => fm(36, 172 + i * 34, s, { s: 14, c: i === 2 ? 'a' : 'p' })).join('') +
          mat(196, 145, E, { ...o, hr: 2, hcol: 'a' }) + t(296, 315, '(e)  4 × 4', { a: 'middle', s: 17, c: 'g', w: 700 }) +
          jt(36, 350, 'x₂ + 5x₁ is written x₁-first: 5, 1, 0, 0')) +
        frag(2, mat(426, 145, Fm, o) + t(476, 365, '(f)  5 × 2', { a: 'middle', s: 17, c: 'g', w: 700 })) +
        frag(3, mat(566, 145, Gm, o) + `<rect x="${574 + 2 * 42}" y="148" width="${3 * 42}" height="174" rx="6" fill="${D.col('a')}" fill-opacity=".12" stroke="${D.col('a')}" stroke-width="1.5"/>` +
          t(685, 365, '(g)  5 × 5', { a: 'middle', s: 17, c: 'g', w: 700 }) + jt(566, 392, 'x₃, x₄, x₅ are inputs, never used: three zero columns')) +
        bn(4, 'One row per output, one column per input; an unused input gets a column of zeros.');
    } });

  /* ============ P2 · A plane as a level set ============ */
  const M2 = iso(690, 285, 17);
  const plane2 = (c = 'a', fo = 0.12) => poly3(M2, [[1.5, 1.5, 7.5], [1.5, -1.5, -1.5], [-1.5, -1.5, -7.5], [-1.5, 1.5, 1.5]], c, { fo, sw: 1.6 }) +
    [-0.75, 0, 0.75].map(k => seg3(M2, [k, -1.5, 2 * k - 4.5], [k, 1.5, 2 * k + 4.5], c, { sw: 1, op: 0.5 }) + seg3(M2, [-1.5, k, 3 * k - 3], [1.5, k, 3 * k + 3], c, { sw: 1, op: 0.5 })).join('');
  add({ s: 3, d: 15, ti: 'Q: a plane as a level set', b: '1.P2.Q',
    tech: Q + ' A light wireframe of the plane z = 2x + 3y over −1.5 ≤ x, y ≤ 1.5, with faint axes, sits at the right of the card.',
    mo: QMO('The card: the plane z = 2x + 3y; find ℓ.'),
    vo: 'Problem two. The plane z equals two x plus three y is the zero level set of some linear function from R three to R. Find one. Your turn. [4 s]',
    why: 'Turns "level set" around: from the set, find the function.',
    svg: () => tag(2) + qcard('The plane  z = 2x + 3y  in ℝ³ is the 0 level set',
      t(485, 136, 'of a linear function ℓ from ℝ³ to ℝ.', { a: 'middle', s: 20, w: 600 }) + fm(150, 240, 'ℓ(x, y, z) = ?', { s: 26 }) + t(150, 290, 'Find ℓ.', { s: 20 }) +
      axes3(M2, [3, 3.6, 7], {}) + plane2()) + pause('Your turn.') });

  add({ s: 3, d: 25, ti: 'W: bring z across', b: '1.P2.W, 1.P2.T',
    tech: 'Working on the left. On the right the plane again, now with a teal arrow C = (2, 3, −1) from the origin, labelled; it points out of the plane. Grey note under the answer: any nonzero multiple works. Toolkit row "to ℝ" glows.',
    mo: ['The strip and the plane.', 'Bring z across: 2x + 3y − z = 0.', 'ℓ(x, y, z) = 2x + 3y − z, a dot product with (2, 3, −1).', 'The vector C sticks straight out of the plane.', 'Banner: in plain words.'],
    vo: 'Bring z across: two x plus three y minus z equals zero. So ell is two x plus three y minus z, a dot product with two, three, minus one. Any nonzero multiple works as well. And that vector C sticks straight out of the plane.',
    why: 'Shows the dot-product form of a plane, with the normal vector as the C.',
    svg: () => tag(2) + strip('The plane z = 2x + 3y is the 0 level set of a linear ℓ : ℝ³ → ℝ. Find ℓ.') + kit(KA, 1) +
      axes3(M2, [3, 3.6, 7], {}) + plane2() +
      frag(1, fm(40, 170, 'z = 2x + 3y', { s: 20 }) + fm(40, 210, '2x + 3y − z = 0', { s: 20 }) + jt(260, 210, 'bring z across')) +
      frag(2, ans(50, 275, 'ℓ(x, y, z) = 2x + 3y − z', 22) + fm(50, 320, 'ℓ(X) = (2, 3, −1) · X', { s: 18, c: 'v' }) + jt(50, 350, 'any nonzero multiple of ℓ works too')) +
      frag(3, vec3(M2, [0, 0, 0], [2, 3, -1], 'c', { l: 'C = (2, 3, −1)', lo: [10, 18], ls: 15, sw: 3.5 }) + jt(560, 440, 'C points out of the plane: ℓ grows fastest along it')) +
      bn(4, 'A plane through the origin is where some dot product C · X is zero.') });

  /* ============ P3 · The output is a combination of columns ============ */
  const colsPic = (x, y, labs, o = {}) => {
    const w = o.w || 52, h = o.h || 120;
    let s = `<path d="M${x + 8} ${y} H${x} V${y + h} H${x + 8}" fill="none" stroke="${D.col('p')}" stroke-width="2.2"/>` +
      `<path d="M${x + labs.length * w + 8} ${y} H${x + labs.length * w + 16} V${y + h} H${x + labs.length * w + 8}" fill="none" stroke="${D.col('p')}" stroke-width="2.2"/>`;
    labs.forEach((l, j) => { s += l === '⋯' ? t(x + 8 + j * w + w / 2, y + h / 2 + 6, '⋯', { a: 'middle', s: 20, c: 'd' })
      : box(x + 12 + j * w, y + 8, w - 8, h - 16, 'b', { fo: 0.1, l, ls: 17, rx: 8 }); });
    return s;
  };
  add({ s: 4, d: 14, ti: 'Q: the output is a combination of columns', b: '1.P3.Q',
    tech: Q + ' On the card the matrix of L is drawn as a bracket of tall blue column boxes, V₁, V₂, ⋯, Vₙ.',
    mo: QMO('The card: the matrix as columns V₁ … Vₙ; the identity to show.'),
    vo: "Problem three. Show that a linear function's output is a combination of the columns of its matrix, with the entries of X as the coefficients. Try it. [4 s]",
    why: 'The column picture of a matrix, which the rest of the series leans on.',
    svg: () => tag(3) + qcard('L : ℝⁿ → ℝᵐ is linear, and its matrix has columns V₁, …, Vₙ.',
      t(150, 190, 'Show that', { s: 20 }) + fm(150, 260, 'L(X) = x₁V₁ + ⋯ + xₙVₙ', { s: 28 }) +
      colsPic(600, 150, ['V₁', 'V₂', '⋯', 'Vₙ']) + t(710, 300, 'the matrix of L', { a: 'middle', s: 14, c: 'd' })) + pause('Try it.') });

  add({ s: 4, d: 34, ti: 'W: linearity picks out the columns', b: '1.P3.W, 1.P3.T',
    tech: 'Three lines of working on the left. At the right, a 3 × 2 matrix times E₂ = (0, 1) with column 2 lit: the product is that column. Then a worked instance below it: [1 2; 0 1; 3 0] times (4, 5) as 4(column 1) + 5(column 2) = (14, 5, 12), with a ✓ for "row by row gives the same". Toolkit rows "standard vectors", then "linear" glow.',
    mo: ['The strip.', 'Write X with the standard vectors.', 'Linearity: L(X) = x₁L(E₁) + ⋯ + xₙL(Eₙ).', 'C times Eⱼ is column j: L(Eⱼ) = Vⱼ.', 'L(X) = x₁V₁ + ⋯ + xₙVₙ.', 'An instance: 4 of column 1 plus 5 of column 2 = (14, 5, 12).', 'Banner: in plain words.'],
    vo: 'Write X with the standard vectors, and use linearity: L of X is x one times L of E one, plus and so on. And the matrix times E j is just column j. So the output is the columns, weighted by the entries of X. A quick example: four of the first column plus five of the second gives fourteen, five, twelve, the same as row by row.',
    why: 'Proves the column picture in three lines, then makes it concrete.',
    svg: () => tag(3) + strip('L : ℝⁿ → ℝᵐ linear, with matrix columns V₁, …, Vₙ. Show L(X) = x₁V₁ + ⋯ + xₙVₙ.') + kit(KA, 3) +
      frag(1, fm(40, 160, 'X = x₁E₁ + x₂E₂ + ⋯ + xₙEₙ', { s: 19 })) +
      frag(2, fm(40, 205, 'L(X) = x₁L(E₁) + ⋯ + xₙL(Eₙ)', { s: 19 }) + jt(40, 228, 'linearity: scaling and adding pass through')) +
      frag(3, fm(40, 275, 'L(Eⱼ) = CEⱼ = column j = Vⱼ', { s: 19 }) +
        mat(560, 128, [['1', '2'], ['0', '1'], ['3', '0']], { s: 16, cw: 34, rh: 28, hc: 1, hcol: 'b' }) + mat(660, 156, [['0'], ['1']], { s: 16, cw: 30, rh: 28 }) +
        t(722, 190, '=', { s: 20, c: 'd' }) + mat(745, 128, [['2'], ['1'], ['0']], { s: 16, cw: 30, rh: 28, c: 'b' }) + jt(560, 245, 'times E₂: out comes column 2')) +
      frag(4, ans(50, 340, 'L(X) = x₁V₁ + ⋯ + xₙVₙ', 22)) +
      frag(5, mat(520, 300, [['1', '2'], ['0', '1'], ['3', '0']], { s: 15, cw: 30, rh: 26 }) + mat(606, 313, [['4'], ['5']], { s: 15, cw: 28, rh: 26 }) +
        fm(662, 345, '= 4(1, 0, 3) + 5(2, 1, 0)', { s: 15 }) + fm(662, 375, '= (14, 5, 12)', { s: 15, c: 'g' }) + check(812, 376) + jt(662, 400, 'row by row gives the same')) +
      bn(6, 'A matrix times X is its columns, mixed in the amounts given by X.') });

  /* ============ B · Toolkit: level sets ============ */
  const MB3 = plane(812, 309, 16), MB4 = iso(850, 440, 26);
  add({ s: 5, d: 30, ti: 'Toolkit: level sets', b: '1.B',
    tech: 'The card builds row by row. Row 3 carries three tiny pictures at its right: two dots on a line, a circle, a sphere. Row 4 carries a small paraboloid wireframe with two amber rings on its floor lifted to their heights. Then the card shrinks to the corner for problems 4–8.',
    mo: ['The empty card: Level sets.', 'The c level set: every X with f(X) = c; it can be empty.', 'No domain given: wherever the formula makes sense.', 'A fixed distance from 0: two points, a circle, a sphere.', 'Floor to graph: lift each level set to height c.', 'The card shrinks to the corner.'],
    vo: "The second toolkit. The c level set of f is every point where f equals c, and it can be empty. If no domain is given, it's wherever the formula makes sense. Points at a fixed distance from the origin make two points on a line, a circle in the plane, and a sphere in space. And level sets drawn on the floor, then lifted to height c, sketch the graph.",
    why: 'Every fact problems 4–8 use, in one card.',
    svg: () => toolkit('Level sets', [
      ['level set', 'a', '{a|c} level set of f:  every X in the domain with f(X) = {a|c}', 'it can be empty'],
      ['domain', 'b', 'none given: everywhere the formula makes sense', 'for example, 1/(x² + y²) is defined everywhere except the origin'],
      ['distance from 0', 'c', '‖X‖ = r:  ±r · a circle · a sphere', 'on a line, in ℝ², in ℝ³; and a sphere in ℝⁿ'],
      ['floor → graph', 'a', 'draw f = c on the floor, lift it to height c', 'stacked level sets sketch the graph of f'],
    ], KB, {
      2: dot(MB3, [-3.6, 0], 'c', { r: 4 }) + dot(MB3, [-1.6, 0], 'c', { r: 4 }) + line(MB3(-4.4, 0)[0], 309, MB3(-0.8, 0)[0], 309, 'd', { sw: 1 }) +
        circ(MB3, [1.4, 0], 1, 'c', { fo: 0.04, sw: 1.6 }) + sph(MB3, [4.4, 0, 0], 1, 'c', {}),
      3: wire(MB4, (r) => r * r / 2, { rings: [1, 1.6], r1: 1.8, spokes: 12, c: 'a', zk: 1, op: 0.3 }) + ring3(MB4, 1, 0, 'a', { sw: 1.3, dash: 1, op: 0.7 }) + ring3(MB4, 1.6, 0, 'a', { sw: 1.3, dash: 1, op: 0.7 }),
    }) });

  /* ============ P4 · A function that switches off ============ */
  const g4 = (M, o = {}) => curve(M, samp(x => [x, x * x], -0.995, 0.995, 60), 'a', { sw: 3 }) + seg(M, [-1.9, 0], [-1, 0], 'a', { sw: 3 }) + seg(M, [1, 0], [1.9, 0], 'a', { sw: 3 }) +
    hole(M, [-1, 1], 'a', { r: 5 }) + hole(M, [1, 1], 'a', { r: 5 }) + dot(M, [-1, 0], 'a', { r: 4.5 }) + dot(M, [1, 0], 'a', { r: 4.5 });
  add({ s: 6, d: 18, ti: 'Q: a function that switches off', b: '1.P4.Q',
    tech: Q + ' At the right of the card, the graph over a line: a parabola cup from −1 to 1 (open dots at its ends), flat 0 outside (solid dots at ±1).',
    mo: QMO('The card: ‖X‖² inside the unit ball, 0 outside; domains ℝ, ℝ³, ℝ⁵.'),
    vo: 'Problem four. f is the length of X squared inside the unit ball, and zero outside it. Describe its level sets when X is a number, a point in R three, and a point in R five. Your turn. [4 s]',
    why: 'Level sets in three dimensions at once, and a level set that is empty.',
    svg: () => {
      const M = plane(700, 330, 80);
      return tag(4) + qcard('f(X) = ‖X‖²  when ‖X‖ < 1,   f(X) = 0  when ‖X‖ ≥ 1.',
        t(150, 180, 'Describe the level sets of f', { s: 20 }) + t(150, 210, 'when the domain is', { s: 20 }) +
        qrow(194, 265, '(a)', 'ℝ', { s: 24 }) + qrow(194, 310, '(b)', 'ℝ³', { s: 24 }) + qrow(194, 355, '(c)', 'ℝ⁵', { s: 24 }) +
        grid(M, -1.9, 1.9, -0.2, 1.4, { nogrid: 1, xl: 'x' }) + g4(M) + t(700, 380, 'the graph when the domain is ℝ', { a: 'middle', s: 13, c: 'd' })) + pause('Your turn.');
    } });

  add({ s: 6, d: 34, ti: 'W: zero, a sphere, or nothing', b: '1.P4.W, 1.P4.T',
    tech: 'Working on the left; on the right the graph over ℝ again. c = 0: the origin dot and the two rays |x| ≥ 1 glow blue under the flat part. 0 < c < 1: a dashed amber line at height c = 0.36 meets the cup at ±0.6, dropped to two blue dots on the axis. Below the graph a small teal sphere labels (b). The empty case gets a red ✗. Toolkit row "distance from 0" glows.',
    mo: ['The strip and the graph.', 'Inside the ball, f runs from 0 up to, not including, 1.', 'c = 0: the origin, and everything at distance 1 or more.', '0 < c < 1: ‖X‖ = √c: two points, a sphere, a sphere in ℝ⁵.', 'Every other c, even c = 1: empty.', 'Banner: in plain words.'],
    vo: 'Inside the ball, f runs from zero up to just below one. The zero level set is the origin plus everything at distance one or more. For c between zero and one, the level set is all X at distance root c: two points on the line, a sphere in R three, and a sphere in R five. Every other c, even c equals one, gives the empty set.',
    why: 'Splits the values of f into the three kinds of level set.',
    svg: () => {
      const M = plane(790, 300, 78);
      return tag(4) + strip('f(X) = ‖X‖² when ‖X‖ < 1, and 0 when ‖X‖ ≥ 1. Level sets in ℝ, ℝ³, ℝ⁵?') + kit(KB, 2) +
        grid(M, -1.9, 1.9, -0.2, 1.4, { nogrid: 1, xl: 'x' }) + g4(M) +
        frag(1, fm(40, 160, '0 ≤ f < 1  inside the ball', { s: 18 }) + jt(40, 182, 'f would be 1 only at ‖X‖ = 1, where it has already switched off')) +
        frag(2, ans(50, 215, 'c = 0:  the origin, and every X with ‖X‖ ≥ 1', 18) + seg(M, [-1.9, 0], [-1, 0], 'b', { sw: 5 }) + seg(M, [1, 0], [1.9, 0], 'b', { sw: 5 }) + dot(M, [0, 0], 'b', { r: 6 })) +
        frag(3, fm(40, 270, '0 < c < 1:  ‖X‖² = c  ⇔  ‖X‖ = √c', { s: 18 }) +
          ans(50, 312, '(a) the two points ±√c', 17) + ans(50, 350, '(b) the sphere of radius √c', 17) + ans(50, 388, '(c) the sphere of radius √c in ℝ⁵', 17) +
          seg(M, [-1.9, 0.36], [1.9, 0.36], 'a', { dash: 1, sw: 1.5 }) + t(M(1.9, 0.36)[0] + 6, M(1.9, 0.36)[1] + 4, 'c', { s: 14, c: 'a', it: 1 }) +
          seg(M, [-0.6, 0.36], [-0.6, 0], 'b', { dash: 1, sw: 1.2 }) + seg(M, [0.6, 0.36], [0.6, 0], 'b', { dash: 1, sw: 1.2 }) +
          dot(M, [-0.6, 0], 'b', { r: 5.5, l: '−√c', lo: [-14, 20] }) + dot(M, [0.6, 0], 'b', { r: 5.5, l: '√c', lo: [-8, 20] }) +
          sph(iso(790, 420, 40), [0, 0, 0], 0.6, 'c', {}) + t(830, 430, '(b)', { s: 13, c: 'd' })) +
        frag(4, fm(40, 440, 'c < 0  or  c ≥ 1:  empty', { s: 18, c: 'r' }) + D.cross(330, 441)) +
        bn(5, 'The same formula gives points, spheres, or higher spheres; only the dimension changes.');
    } });

  /* ============ P5 · Three rings of level sets ============ */
  // ring labels spread around the circle so they never stack
  const ANG = [100, 55, 20, -20];
  const lab = (M, r, a, l, c = 'a') => { const [x, y] = M((r + 0.12) * Math.cos(a * Math.PI / 180), (r + 0.12) * Math.sin(a * Math.PI / 180)); return t(x, y + 4, l, { s: 13, c, w: 700, a: a > 90 ? 'end' : 'start' }); };
  const floor3 = (cx, title, rings, empty) => {
    const M = plane(cx, 305, 50);
    return t(cx, 150, title, { a: 'middle', s: 17, m: 1 }) + grid(M, -2.3, 2.3, -2.3, 2.3, { nogrid: 1 }) +
      rings.map(([r, l], i) => r === 0 ? dot(M, [0, 0], 'a', { r: 5, l, lo: [-16, -8], ls: 13 }) : circ(M, [0, 0], r, 'a', { fo: 0.03, sw: 2 }) + lab(M, r, ANG[i], l)).join('') +
      (empty ? D.cross(cx - 70, 172, 'r', 18) + t(cx - 56, 178, empty, { s: 13, c: 'r' }) : '');
  };
  add({ s: 7, d: 14, ti: 'Q: three rings of level sets', b: '1.P5.Q',
    tech: Q,
    mo: QMO('The card: three functions on the plane; c = 0, 1, 2.'),
    vo: 'Problem five. Three functions on the plane, and the level sets zero, one and two of each. One of them is empty. Which? Try it. [4 s]',
    why: 'Quick practice reading level sets off a formula.',
    svg: () => tag(5) + qcard('Describe the level sets  c = 0, 1, 2.  Which one is empty?',
      qrow(240, 190, '(a)', 'f(x, y) = x² + y²', { s: 24 }) + qrow(240, 260, '(b)', 'f(x, y) = √(x² + y²)', { s: 24 }) + qrow(240, 330, '(c)', 'f(x, y) = 1/(x² + y²)', { s: 24 })) + pause('Try it.') });

  add({ s: 7, d: 30, ti: 'W: circles, and one empty set', b: '1.P5.W, 1.P5.T',
    tech: 'Three floor plots side by side, one per function, each building with its VO sentence: amber rings labelled with their c. The answer line in green sits under each plot. In (c) the c = 0 label is a red ✗ "c = 0: empty". Toolkit row "distance from 0" glows.',
    mo: ['The strip.', '(a) the origin, the unit circle, the circle of radius √2.', '(b) the origin, the unit circle, the circle of radius 2.', '(c) c = 0 is empty; the unit circle; the circle of radius 1/√2.', 'Banner: in plain words.'],
    vo: 'For x squared plus y squared, the level sets are the origin, the unit circle, and the circle of radius root two. For the square root, the radii are just c: the origin, then one, then two. For one over x squared plus y squared, c equals zero is empty, because a fraction with a one on top is never zero. Then the unit circle, and the circle of radius one over root two.',
    why: 'Three formulas, the same circles, different radii: the level set depends on how f grows with distance.',
    svg: () => tag(5) + strip('Level sets c = 0, 1, 2 of  x² + y²,  √(x² + y²),  1/(x² + y²).  Which is empty?') + kit(KB, 2) +
      frag(1, floor3(170, '(a)  x² + y²', [[0, '0'], [1, '1'], [Math.SQRT2, '2']]) + fm(170, 440, '0 · r = 1 · r = √2', { a: 'middle', s: 15, c: 'g' })) +
      frag(2, floor3(490, '(b)  √(x² + y²)', [[0, '0'], [1, '1'], [2, '2']]) + fm(490, 440, '0 · r = 1 · r = 2', { a: 'middle', s: 15, c: 'g' })) +
      frag(3, floor3(810, '(c)  1/(x² + y²)', [[1, '1'], [Math.SQRT1_2, '2']], 'c = 0: empty') + fm(810, 440, 'empty · r = 1 · r = 1/√2', { a: 'middle', s: 15, c: 'g' })) +
      bn(4, 'All three are circles about the origin; the formula decides which radius goes with which c.') });

  /* ============ P6 · Spheres and planes ============ */
  add({ s: 8, d: 20, ti: 'Q: spheres and planes', b: '1.P6.Q',
    tech: Q + ' The hint is printed in grey at the bottom of the card, as part of the question.',
    mo: QMO('The card: four functions on ℝ³; c = 1/2, 1, 2; the hint.'),
    vo: 'Problem six. Now in space: the level sets one half, one and two of four functions. The last is U dot X, for a unit vector U. Hint: split X into a piece along U and a piece perpendicular to it. Your turn. [4 s]',
    why: 'The same idea one dimension up, plus the dot product, whose level sets are flat.',
    svg: () => tag(6) + qcard('In ℝ³, describe the level sets  c = 1/2, 1, 2  of',
      qrow(200, 170, '(a)', '‖X‖²', { s: 24 }) + qrow(200, 220, '(b)', '‖X‖', { s: 24 }) + qrow(520, 170, '(c)', '1/‖X‖²', { s: 24 }) + qrow(520, 220, '(d)', 'U · X', { s: 24 }) +
      t(580, 250, 'U a unit vector', { s: 14, c: 'd' }) +
      t(485, 330, 'Hint: write X as a vector parallel to U', { a: 'middle', s: 17, c: 'd' }) + t(485, 356, 'plus a vector orthogonal to U.', { a: 'middle', s: 17, c: 'd' })) + pause('Your turn.') });

  const shells = (cx, title, rs) => {
    const M = iso(cx, 300, 44);
    const M2d = plane(cx, 300, 44);
    return t(cx, 150, title, { a: 'middle', s: 17, m: 1 }) + rs.map(([r, l], i) => sph(M, [0, 0, 0], r, 'c', { fo: 0.03 + 0.02 * i, sw: 1.6 }) +
      lab(M2d, r, [100, 60, 25][i], l)).join('') + dot(M, [0, 0, 0], 'p', { r: 3 });
  };
  add({ s: 8, d: 24, ti: 'W: (a)–(c), nested spheres', b: '1.P6.W1',
    tech: 'Nested Shells: three groups of concentric teal spheres (outline plus dashed equator) side by side, each sphere labelled with its c in amber at its upper right. The green answer line sits under each group. In (c) a small amber arrow "c grows" points inward. Toolkit row "distance from 0" glows.',
    mo: ['The strip.', '(a) radius √c: 1/√2, 1, √2.', '(b) radius c: 1/2, 1, 2.', '(c) radius 1/√c: √2, 1, 1/√2; the spheres shrink as c grows.'],
    vo: 'The first three are spheres about the origin. Length squared equals c gives radius root c. Length equals c gives radius c. And one over length squared equals c gives radius one over root c, so the spheres shrink as c grows.',
    why: 'The three distance functions side by side, so the radius rule is the only difference.',
    svg: () => tag(6) + strip('In ℝ³: level sets c = 1/2, 1, 2 of (a) ‖X‖²  (b) ‖X‖  (c) 1/‖X‖²  (d) U · X') + kit(KB, 2) +
      frag(1, shells(170, '(a)  ‖X‖²', [[Math.SQRT1_2, '1/2'], [1, '1'], [Math.SQRT2, '2']]) + fm(170, 440, 'r = 1/√2, 1, √2', { a: 'middle', s: 15, c: 'g' })) +
      frag(2, shells(490, '(b)  ‖X‖', [[0.5, '1/2'], [1, '1'], [2, '2']]) + fm(490, 440, 'r = 1/2, 1, 2', { a: 'middle', s: 15, c: 'g' })) +
      frag(3, shells(810, '(c)  1/‖X‖²', [[Math.SQRT1_2, '2'], [1, '1'], [Math.SQRT2, '1/2']]) + fm(810, 440, 'r = √2, 1, 1/√2', { a: 'middle', s: 15, c: 'g' }) +
        t(810, 476, 'larger c, smaller sphere', { a: 'middle', s: 13, c: 'a' })) });

  const M6 = iso(740, 445, 70);
  const flat = (h, c, fo) => poly3(M6, [[-0.6, -1.9, h], [0.6, -1.9, h], [0.6, 1.9, h], [-0.6, 1.9, h]], c, { fo, sw: 1.4 });
  add({ s: 8, d: 28, ti: 'W: (d), parallel planes', b: '1.P6.W2, 1.P6.T',
    tech: 'Working on the left. On the right an oblique view with U drawn straight up in teal (unit length), and three horizontal amber planes at heights 1/2, 1, 2, each labelled with its c. A point X on the c = 1 plane splits into cU (along U, dashed amber) plus V (in the plane, dashed blue), with a right-angle mark. Toolkit row "level set" glows.',
    mo: ['The strip.', 'Split X = aU + V, with V perpendicular to U.', 'U · X = a: only the part along U counts.', 'U · X = c ⇔ X = cU + V, V any vector perpendicular to U.', 'The plane through cU, perpendicular to U; three parallel planes.', 'Banner: in plain words.'],
    vo: "Split X into a times U plus a perpendicular V. Then U dot X is just a. So the level set c is every point c U plus something perpendicular to U. That's the plane through c U, at right angles to U. For one half, one and two, three parallel planes.",
    why: 'The hint, carried out: a dot product only sees the part of X along U.',
    svg: () => tag(6) + strip('(d) Level sets c = 1/2, 1, 2 of U · X, for a unit vector U.') + kit(KB, 0) +
      frag(1, fm(40, 165, 'X = aU + V,   V ⟂ U', { s: 20 })) +
      frag(2, fm(40, 210, 'U · X = a U · U + U · V = a', { s: 20 }) + jt(40, 233, 'U · U = 1 (unit vector),  U · V = 0 (perpendicular)')) +
      frag(3, fm(40, 285, 'U · X = c  ⇔  X = cU + V', { s: 20 }) + jt(40, 308, 'V: any vector perpendicular to U')) +
      frag(4, ans(50, 365, 'the plane through cU, perpendicular to U', 18) +
        flat(0.5, 'a', 0.06) + flat(1, 'a', 0.08) + flat(2, 'a', 0.1) +
        [[0.5, '1/2'], [1, '1'], [2, '2']].map(([h, l]) => t(M6(-0.6, 1.9, h)[0] + 8, M6(-0.6, 1.9, h)[1] + 4, 'c = ' + l, { s: 13, c: 'a', w: 700 })).join('') +
        vec3(M6, [0, 0, 0], [0, 0, 1], 'c', { l: 'U', lo: [-22, 6] }) + dot(M6, [0, 0, 0], 'p', { r: 3 }) +
        seg3(M6, [0, 0, 1], [0.3, 1.3, 1], 'b', { dash: 1, sw: 1.8 }) + dot(M6, [0.3, 1.3, 1], 'b', { r: 5, l: 'X', lo: [-4, -10], ls: 14 }) +
        t(M6(0.2, 0.65, 1)[0] - 4, M6(0.2, 0.65, 1)[1] + 18, 'V', { s: 13, c: 'b', w: 700 }) + jt(40, 410, 'c = 1/2, 1, 2: three parallel planes, at distances 1/2, 1, 2 along U')) +
      bn(5, 'Functions of distance have spheres for level sets; a dot product has parallel planes.') });

  /* ============ P7 · Two vector fields, measured ============ */
  const ringPts = [0.9, 1.7].flatMap(r => [...Array(8)].map((_, k) => [r * Math.cos(k * Math.PI / 4 + 0.2), r * Math.sin(k * Math.PI / 4 + 0.2)]));
  add({ s: 9, d: 20, ti: 'Q: two vector fields, measured', b: '1.P7.Q',
    tech: Q + ' Two small arrow fields at the right of the card: F (unit arrows pointing out) and G (arrows pointing in, long near the origin and short far out).',
    mo: QMO('The card: F = X/‖X‖, G = −X/‖X‖³, their lengths f and g.'),
    vo: 'Problem seven. F of X is X over its length, and G is minus X over length cubed. Let f and g be their lengths. Describe the level sets f equals one, and g equals one, two and four. Is f ever two? Try it. [4 s]',
    why: 'Level sets of the length of a vector field: here, what an arrow picture shows by its arrow lengths.',
    svg: () => {
      const Ma = plane(620, 255, 38), Mb = plane(790, 255, 38);
      return tag(7) + qcard('For X ≠ 0 in ℝⁿ:',
        fm(140, 160, 'F(X) = X/‖X‖', { s: 20 }) + fm(140, 195, 'G(X) = −X/‖X‖³', { s: 20 }) + fm(140, 240, 'f = ‖F‖,   g = ‖G‖', { s: 20 }) +
        t(140, 300, 'Describe the level sets', { s: 18 }) + fm(140, 330, 'f = 1,  g = 1,  g = 2,  g = 4.', { s: 18 }) + t(140, 365, 'Is f ever 2?', { s: 18 }) +
        field(Ma, ([x, y]) => { const r = Math.hypot(x, y); return [x / r, y / r]; }, ringPts, 'a', { k: 0.55, sw: 1.6, h: 6 }) + dot(Ma, [0, 0], 'r', { r: 3 }) + t(620, 345, 'F', { a: 'middle', s: 15, c: 'a', w: 700 }) +
        field(Mb, ([x, y]) => { const r = Math.hypot(x, y); return [-x / r ** 3, -y / r ** 3]; }, ringPts, 'a', { k: 0.55, sw: 1.6, h: 6 }) + dot(Mb, [0, 0], 'r', { r: 3 }) + t(790, 345, 'G', { a: 'middle', s: 15, c: 'a', w: 700 })) + pause('Try it.');
    } });

  add({ s: 9, d: 24, ti: 'W: one length is constant, the other falls off', b: '1.P7.W, 1.P7.T',
    tech: 'Working on the left. On the right, after step 3, three concentric teal circles of radius 1, 1/√2, 1/2 (a cross-section; in ℝⁿ they are spheres), each labelled with its g in amber, and a red hollow origin. Toolkit row "distance from 0" glows.',
    mo: ['The strip.', 'f = ‖X‖/‖X‖ = 1 everywhere: f = 1 is all of ℝⁿ except 0, and f is never 2.', 'g = ‖X‖/‖X‖³ = 1/‖X‖².', 'g = 1, 2, 4: spheres of radius 1, 1/√2, 1/2.', 'Banner: in plain words.'],
    vo: 'F is X divided by its own length, so it always has length one: the level set f equals one is everything but the origin, and f is never two. G has length one over the length of X squared. So g equals one, two and four are spheres of radius one, one over root two, and one half.',
    why: 'Computes the two lengths first, then the level sets are immediate.',
    svg: () => {
      const M = plane(800, 300, 120);
      return tag(7) + strip('F = X/‖X‖, G = −X/‖X‖³ on ℝⁿ, X ≠ 0. Level sets f = 1; g = 1, 2, 4. Is f ever 2?') + kit(KB, 2) +
        frag(1, fm(40, 165, 'f(X) = ‖X‖/‖X‖ = 1', { s: 20 }) + ans(50, 215, 'f = 1:  all of ℝⁿ except 0', 19) + fm(50, 258, 'f = 2:  nowhere', { s: 19, c: 'r' }) + D.cross(260, 259)) +
        frag(2, fm(40, 320, 'g(X) = ‖X‖/‖X‖³ = 1/‖X‖²', { s: 20 })) +
        frag(3, ans(50, 375, 'g = 1, 2, 4:  spheres of radius 1, 1/√2, 1/2', 18) +
          [[1, '1', 30], [Math.SQRT1_2, '2', 60], [0.5, '4', 100]].map(([r, l, a]) => circ(M, [0, 0], r, 'c', { fo: 0.03 }) + lab(M, r, a, 'g = ' + l)).join('') +
          hole(M, [0, 0], 'r', { r: 4 }) + t(800, 460, 'a slice through ℝⁿ', { a: 'middle', s: 13, c: 'd' })) +
        bn(4, 'F only points; G points and weakens with the square of the distance.');
    } });

  /* ============ P8 · Lines through a missing point ============ */
  add({ s: 10, d: 17, ti: 'Q: lines through a missing point', b: '1.P8.Q',
    tech: Q + ' The hint is printed in grey on the card.',
    mo: QMO('The card: f = (x² − y²)/(x² + y²); level sets where y ≠ 0.'),
    vo: "Problem eight. f is x squared minus y squared, over x squared plus y squared. Find its level sets, looking only at points where y isn't zero. Divide top and bottom by y squared. Your turn. [4 s]",
    why: 'A level set calculation with a surprise: every level set runs into the origin.',
    svg: () => tag(8) + qcard('Find each level set  f = c  among the points with  y ≠ 0:',
      fm(485, 230, 'f(x, y) = (x² − y²)/(x² + y²)', { a: 'middle', s: 28 }) + fm(485, 280, '(x, y) ≠ (0, 0)', { a: 'middle', s: 18, c: 'd' }) +
      t(485, 350, 'Hint: divide top and bottom by y².', { a: 'middle', s: 17, c: 'd' })) + pause('Your turn.') });

  const M8 = plane(805, 305, 52);
  const ln8 = (s, l, c = 'a', o = {}) => {
    const k = 2.4;
    const P = Math.abs(s) > 50 ? [[0, -k], [0, k]] : Math.abs(s) <= 1 ? [[-k, -k * s], [k, k * s]] : [[-k / s, -k], [k / s, k]];
    return seg(M8, P[0], P[1], c, { sw: 2.2, dash: o.dash }) + (l ? t(M8(...P[1])[0] + (o.lx || 4), M8(...P[1])[1] + (o.ly || -4), l, { s: 12, c, w: 700 }) : '');
  };
  add({ s: 10, d: 42, ti: 'W: divide by y², get lines', b: '1.P8.W, 1.P8.T',
    tech: 'Working on the left. On the right a floor plot: a fan of amber lines through a red hollow origin, each labelled with its c (c = 0: x = ±y; c = 1/2: x = ±√3 y; c = −1/2: x = ±y/√3; c = −1: the y-axis). The x-axis is drawn as a red dashed line (c = 1, excluded because y = 0 there). Toolkit row "level set" glows.',
    mo: ['The strip.', 'Put m = x/y: (m² − 1)/(m² + 1) = c.', 'm² = (1 + c)/(1 − c), which needs −1 ≤ c < 1.', 'x = ±√((1 + c)/(1 − c)) y: two lines through the origin, origin removed.', 'c = 1: no points with y ≠ 0; |c| > 1: empty.', 'Banner: in plain words.'],
    vo: "Write m for x over y. Then m squared minus one over m squared plus one is c, so m squared is one plus c over one minus c. That's never negative only when c is between minus one and one. So each level set is a pair of lines through the origin, with the origin taken out. c equals zero gives x equals plus or minus y. c equals minus one gives the y axis. c equals one would be the x axis, which we left out, and anything beyond one is empty.",
    why: 'The algebra gives lines, and the picture shows why f has no limit at the origin: every value is taken arbitrarily close to it.',
    svg: () => tag(8) + strip('f = (x² − y²)/(x² + y²). Level sets f = c among points with y ≠ 0.') + kit(KB, 0) +
      grid(M8, -2.4, 2.4, -2.4, 2.4, { nogrid: 1, xl: 'x', yl: 'y' }) +
      frag(1, fm(40, 165, 'm = x/y:   (m² − 1)/(m² + 1) = c', { s: 19 }) + jt(40, 188, 'divide top and bottom by y²')) +
      frag(2, fm(40, 235, 'm²(1 − c) = 1 + c', { s: 19 }) + fm(40, 268, 'm² = (1 + c)/(1 − c)', { s: 19 }) + jt(290, 268, 'c ≠ 1; never negative only if −1 ≤ c < 1')) +
      frag(3, ans(50, 328, 'x = ±√((1 + c)/(1 − c)) y', 20) + jt(50, 356, 'two lines through the origin, origin removed') +
        fm(40, 392, 'c = 0: x = ±y    c = 1/2: x = ±√3 y    c = −1: x = 0', { s: 14, c: 'a' }) +
        ln8(1, 'c = 0') + ln8(-1, '') + ln8(1 / Math.sqrt(3), 'c = 1/2', 'a', { lx: 6, ly: 4 }) + ln8(-1 / Math.sqrt(3), '') + ln8(Math.sqrt(3), 'c = −1/2', 'a', { lx: -26, ly: -6 }) + ln8(-Math.sqrt(3), '') +
        ln8(1e9, 'c = −1', 'a', { lx: 8, ly: 32 }) + hole(M8, [0, 0], 'r', { r: 6 })) +
      frag(4, fm(40, 440, 'c = 1: no points with y ≠ 0    |c| > 1: empty', { s: 15, c: 'r' }) + ln8(0, '', 'r', { dash: 1 }) + t(805, 475, 'red dashed: c = 1 would be the x-axis, which is left out', { a: 'middle', s: 12, c: 'r', w: 700 })) +
      bn(5, 'Every value between −1 and 1 is taken on lines that run right up to the origin.') });

  /* ============ C · Toolkit: maps and approximations ============ */
  const MC2 = plane(860, 217 + 4, 30);
  add({ s: 11, d: 32, ti: 'Toolkit: maps and approximations', b: '1.C',
    tech: 'The card builds row by row. Row 1 has a tiny two-machine chain (G then F). Row 2 has a unit circle with the point (cos θ, sin θ) and its angle arc. Row 4 has a small curve with its tangent line at 0. Then the card shrinks to the corner for problems 9–12.',
    mo: ['The empty card: Maps and approximations.', 'Maps: a set goes to its image; composites apply one map after another.', 'The point at angle θ on the unit circle; the unit sphere.', 'The square of a sum.', "Taylor's theorem in one variable, with the remainder evaluated between 0 and u.", 'The card shrinks to the corner.'],
    vo: "The last toolkit. A function sends a set to its image, and composites apply one function after another. The point at angle theta on the unit circle is cos theta, sin theta. The length of a sum squared expands like a square. And Taylor's theorem in one variable stops at the first or second derivative, evaluated somewhere between zero and u.",
    why: 'Every fact problems 9–12 use, including the one-variable Taylor step the last problem needs.',
    svg: () => toolkit('Maps and approximations', [
      ['maps', 'v', 'F(D): the image of D     F ∘ G(X) = F(G(X))', 'a composite: first G, then F'],
      ['circle · sphere', 'c', '(cos θ, sin θ) at angle θ     unit sphere: ‖X‖ = 1', 'the point on the unit circle; in ℝ³, every point at distance 1'],
      ['square of a sum', 'c', '‖A + U‖² = ‖A‖² + 2A · U + ‖U‖²', 'expand like (a + u)², with a dot product in the middle'],
      ["Taylor's theorem", 'a', "h(u) = h(0) + h′(θ₁)u = h(0) + h′(0)u + h″(θ₂)u²/2", 'for some θ₁ and θ₂ between 0 and u'],
    ], KC, {
      0: machineN(830, 108, 1, 1, { w: 44, h: 32, l: 'G', ls: 16 }) + machineN(898, 108, 1, 1, { w: 44, h: 32, l: 'F', ls: 16 }),
      1: circ(MC2, [0, 0], 1, 'c', { fo: 0.03, sw: 1.5 }) + vec(MC2, [0, 0], [Math.cos(0.8), Math.sin(0.8)], 'b', { sw: 2, h: 8 }) + D.arc(MC2, [0, 0], 0, 0.8, 12, 'a', { sw: 1.5 }),
      3: curve(plane(880, 430, 36), samp(u => [u, 0.8 / Math.pow(1 + u, 1.5)], -0.3, 1.4, 40), 'a', { sw: 2 }) + seg(plane(880, 430, 36), [-0.3, 1.16], [0.55, 0.14], 'v', { sw: 1.4, dash: 1 }),
    }) });

  /* ============ P9 · Running out along radii ============ */
  add({ s: 12, d: 22, ti: 'Q: running out along radii', b: '1.P9.Q',
    tech: Q + ' At the right of the card, the unit circle with one radius at angle θ and a blue dot part way along it, marked t.',
    mo: QMO('The card: for each θ, F(t, θ) runs out along a radius as t goes 0 → 1.'),
    vo: 'Problem nine. For each fixed theta, as t runs from zero to one, F of t and theta runs out along the radius from the origin to the point at angle theta on the unit circle. Write a rule for F, and find the image of the rectangle t from zero to one, theta from minus one to one. Try it. [4 s]',
    why: 'Builds a map from a description, then asks what it does to a region.',
    svg: () => {
      const M = plane(750, 250, 100), th = 0.7;
      return tag(9) + qcard('For each θ, as t goes from 0 to 1, F(t, θ) runs along a radius',
        t(485, 134, 'of the unit circle from (0, 0) to (cos θ, sin θ).', { a: 'middle', s: 20, w: 600 }) +
        qrow(160, 215, '(a)', 'Write a rule for F.', { s: 19, m: 0 }) + qrow(160, 270, '(b)', 'Find the image of the rectangle', { s: 19, m: 0 }) + fm(160, 305, '0 ≤ t ≤ 1,  |θ| ≤ 1.', { s: 20 }) +
        grid(M, -1.2, 1.2, -1.1, 1.2, { nogrid: 1 }) + circ(M, [0, 0], 1, 'c', { fo: 0.02, sw: 1.5 }) + seg(M, [0, 0], [Math.cos(th), Math.sin(th)], 'b', { sw: 2 }) +
        D.arc(M, [0, 0], 0, th, 28, 'a', { l: 'θ', ls: 14 }) + dot(M, [0.55 * Math.cos(th), 0.55 * Math.sin(th)], 'b', { r: 6, l: 'F(t, θ)', lo: [-70, -8], ls: 13 }) +
        dot(M, [Math.cos(th), Math.sin(th)], 'c', { r: 4, l: '(cos θ, sin θ)', lo: [6, -8], ls: 12 })) + pause('Try it.');
    } });

  add({ s: 12, d: 30, ti: 'W: the polar map, and a slice of the disk', b: '1.P9.W, 1.P9.T',
    tech: 'Coordinate Map: on the left the blue rectangle in the (t, θ) plane; a lilac arrow labelled F; on the right its image, the sector of the unit disk between angles −1 and 1 (blue). One horizontal line θ = 0.5 (amber) maps to a radius; one vertical line t = 0.5 (teal) maps to an arc; the left edge t = 0 (red) maps to the origin. Toolkit row "circle · sphere" glows.',
    mo: ['The strip.', '(a) Go a fraction t of the way: F(t, θ) = (t cos θ, t sin θ).', '(b) The rectangle maps onto a slice of the unit disk, 2 radians wide.', 'Lines θ = const go to radii, lines t = const to arcs, and the edge t = 0 to the origin.', 'Banner: in plain words.'],
    vo: 'Go a fraction t of the way to cos theta, sin theta: F is t cos theta, t sin theta. Theta from minus one to one sweeps the radii between those angles, so the image is a slice of the unit disk two radians wide. Each line of fixed theta becomes a radius, each line of fixed t an arc, and the whole edge t equals zero collapses to the origin.',
    why: 'Shows a map acting on a region, line by line.',
    svg: () => {
      const L = plane(150, 320, 80), R = plane(690, 300, 140);
      return tag(9) + strip('F(t, θ) runs out along the radius at angle θ.  (a) a rule  (b) the image of the rectangle') + kit(KC, 1) +
        frag(1, fm(40, 150, 'a fraction t of the way to (cos θ, sin θ):', { s: 16, c: 'd' }) + ans(50, 190, '(a)  F(t, θ) = (t cos θ, t sin θ)', 20)) +
        frag(2, grid(L, -0.3, 1.5, -1.4, 1.4, { nogrid: 1, xl: 't', yl: 'θ' }) + poly(L, [[0, -1], [1, -1], [1, 1], [0, 1]], 'b', { fo: 0.14 }) +
          t(L(1, 0)[0] + 6, L(1, -1)[1] + 16, '1', { s: 12, c: 'd' }) + t(L(0, 1)[0] - 18, L(0, 1)[1] + 4, '1', { s: 12, c: 'd' }) + t(L(0, -1)[0] - 24, L(0, -1)[1] + 4, '−1', { s: 12, c: 'd' }) +
          arr(300, 320, 450, 320, 'v', { sw: 3 }) + t(375, 308, 'F', { a: 'middle', s: 18, c: 'v', w: 700 }) +
          grid(R, -0.3, 1.2, -1, 1, { nogrid: 1 }) + sector(R, 0, 1, -1, 1, 'b', { fo: 0.16 }) + circ(R, [0, 0], 1, 'c', { fo: 0, sw: 1, dash: 1 }) +
          ans(470, 470, '(b) the slice of the unit disk between angles −1 and 1', 15)) +
        frag(3, seg(L, [0, 0.5], [1, 0.5], 'a', { sw: 3 }) + seg(R, [0, 0], [Math.cos(0.5), Math.sin(0.5)], 'a', { sw: 3 }) +
          seg(L, [0.5, -1], [0.5, 1], 'c', { sw: 3 }) + curve(R, samp(a => [0.5 * Math.cos(a), 0.5 * Math.sin(a)], -1, 1, 30), 'c', { sw: 3 }) +
          seg(L, [0, -1], [0, 1], 'r', { sw: 4 }) + dot(R, [0, 0], 'r', { r: 6 }) +
          jt(60, 450, 'θ = 0.5 → a radius;  t = 0.5 → an arc;  t = 0 → the origin')) +
        bn(4, 'This is the polar map: t is the distance out, θ is the angle.');
    } });

  /* ============ P10 · Turn the sphere, move the plane ============ */
  const M10q = iso(720, 290, 70, { kx: 0.42, ky: 0.26 }), M10 = iso(810, 300, 52, { kx: 0.42, ky: 0.26 });
  const sterePic = (M10 = M10q, P = [1.6, 0.9]) => {
    const [x, y] = P, d = 1 + x * x + y * y, S = [2 * x / d, 2 * y / d, (x * x + y * y - 1) / d];
    return poly3(M10, [[-2.2, -2.2, 0], [2.2, -2.2, 0], [2.2, 2.2, 0], [-2.2, 2.2, 0]], 's', { fo: 0.05, sw: 1.2 }) +
      sph(M10, [0, 0, 0], 1, 'c', { fo: 0.05 }) + dot(M10, [0, 0, 1], 'p', { r: 4.5, l: 'N', lo: [6, -6] }) +
      seg3(M10, [0, 0, 1], [x, y, 0], 'd', { dash: 1, sw: 1.3 }) + dot(M10, [x, y, 0], 'b', { r: 5, l: 'P', lo: [8, 12] }) + dot(M10, S, 'a', { r: 5, l: 'S(P)', lo: [8, -6], ls: 13 });
  };
  add({ s: 13, d: 30, ti: 'Q: turn the sphere, move the plane', b: '1.P10.Q',
    tech: Q + ' The card carries the definitions of S and S⁻¹ in full (the video never cites them from elsewhere). At the right, the redrawn picture: the unit sphere sitting on the xy-plane through its equator, the North Pole N, a point P of the plane and the dashed line from N to P that meets the sphere at S(P).',
    mo: QMO('The card: S and S⁻¹ written out; L(x, y, z) = (x, z, −y); the question.'),
    vo: 'Problem ten. Stereographic projection S wraps the plane onto the unit sphere, everything except the north pole, and S inverse unwraps it. L sends x, y, z to x, z, minus y. Show that L keeps the sphere on itself, so that S inverse after L after S is a map of the plane. Then: where does the right half-plane go? Your turn. [4 s]',
    why: 'A map built by composing three maps, and a question that is easy only if you follow the right coordinate.',
    svg: () => tag(10) + qcard('S wraps the plane onto the unit sphere, minus N = (0, 0, 1):',
      fm(120, 160, 'S(x, y) = (2x, 2y, x² + y² − 1)/(1 + x² + y²)', { s: 15 }) + fm(120, 192, 'S⁻¹(s₁, s₂, s₃) = (s₁, s₂)/(1 − s₃)', { s: 15 }) +
      fm(120, 240, 'L(x, y, z) = (x, z, −y)', { s: 18, c: 'v' }) +
      t(120, 284, 'Show L maps the unit sphere to itself, so', { s: 16 }) + fm(120, 310, 'S⁻¹ ∘ L ∘ S', { s: 17, c: 'v' }) + t(240, 310, 'maps the plane to itself.', { s: 16 }) +
      t(120, 350, 'Where does the right half-plane x > 0 go?', { s: 17, w: 700 }) + sterePic(M10q), 360) + pause('Your turn.') });

  add({ s: 13, d: 24, ti: 'W: L turns the sphere', b: '1.P10.W1',
    tech: 'Working on the left. On the right the sphere picture; after step 2 a lilac curved arrow around the x-axis marks the quarter turn, and S(P) moves to L(S(P)) (a second amber dot) on the sphere. Step 3 lays out the four-stage chain as pills: P (blue, plane) → S(P) (sphere) → L(S(P)) (sphere) → back in the plane. Toolkit row "circle · sphere" glows.',
    mo: ['The strip.', '‖L(x, y, z)‖² = x² + z² + y² = 1: L keeps the unit sphere.', 'L is a quarter turn about the x-axis.', 'Plane → sphere → turned sphere → plane: S⁻¹ ∘ L ∘ S maps the plane to itself.'],
    vo: "The length of L of X squared is x squared plus z squared plus y squared, the same as before. So L turns the sphere onto itself, a quarter turn about the x axis. Wrap a point onto the sphere, turn it, and unwrap it, and you're back in the plane.",
    why: 'The first half of the problem: why the composite makes sense.',
    svg: () => {
      const x = 1.6, y = 0.9, d = 1 + x * x + y * y, S = [2 * x / d, 2 * y / d, (x * x + y * y - 1) / d], LS = [S[0], S[2], -S[1]];
      return tag(10) + strip('S wraps the plane onto the unit sphere; L(x, y, z) = (x, z, −y). Where does x > 0 go?') + kit(KC, 1) + sterePic(M10) +
        frag(1, fm(40, 165, '‖L(x, y, z)‖² = x² + z² + y²', { s: 19 }) + fm(40, 200, '             = 1  on the unit sphere', { s: 19 }) + check(490, 201)) +
        frag(2, jt(40, 230, 'L keeps the sphere: a quarter turn about the x-axis') + dot(M10, LS, 'a', { r: 5, l: 'L(S(P))', lo: [-70, 18], ls: 13 }) +
          vec3(M10, [1.05, 0, 0], [2.2, 0, 0], 'd', { sw: 1.5 }) + t(M10(2.2, 0, 0)[0] - 18, M10(2.2, 0, 0)[1] + 14, 'x', { s: 13, c: 'd', it: 1 }) +
          curve(M10, samp(a => [1.2, 0.35 * Math.cos(a), 0.35 * Math.sin(a)], 0.3, 1.9, 20), 'v', { sw: 2 })) +
        frag(3, [['P', 'b', 'in the plane'], ['S(P)', 'a', 'on the sphere'], ['L(S(P))', 'a', 'still on it'], ['S⁻¹(L(S(P)))', 'b', 'back in the plane']].map(([l, c, s], i) =>
          box(40 + i * 127, 300, 115, 40, c, { fo: 0.1, l, ls: 13, lm: 1 }) + t(97 + i * 127, 362, s, { a: 'middle', s: 12, c: 'd' }) + (i < 3 ? arr(156 + i * 127, 320, 166 + i * 127, 320, 'd', { h: 7 }) : '')).join('') +
          jt(40, 400, 'only (0, −1) lands on N, where S⁻¹ is undefined: it alone has no image'));
    } });

  add({ s: 13, d: 38, ti: 'W: follow the sign of x', b: '1.P10.W2, 1.P10.T',
    tech: 'Three steps on the left, each with its sign reason; the green answer; then the full formula in grey. On the right a floor plot with the right half-plane shaded blue and an arrow looping back onto itself ("x > 0 → x > 0"). The aside: the upper half-plane (amber hatch) and the unit disk (amber), with a lilac arrow between them. Toolkit row "maps · composites" glows.',
    mo: ['The strip.', 'S: the first coordinate is 2x/(1 + x² + y²), the sign of x.', 'L keeps the first coordinate.', 'S⁻¹ divides it by 1 − s₃ > 0: the sign survives again.', 'The right half-plane goes onto itself.', 'Aside: the full formula; the upper half-plane goes onto the unit disk.', 'Banner: in plain words.'],
    vo: "Follow just the first coordinate. S makes it two x over something positive, so it has the sign of x. L leaves it alone. And S inverse divides by one minus s three, which is positive. So the sign of x survives all three steps: the right half-plane goes onto itself. Not every region stays put, though. Work out the whole formula, and the upper half-plane lands on the unit disk.",
    why: 'Finds the answer by tracking one coordinate instead of computing the whole composite.',
    svg: () => {
      const M = plane(810, 300, 55);
      return tag(10) + strip('Where does the right half-plane x > 0 go under S⁻¹ ∘ L ∘ S?') + kit(KC, 0) +
        grid(M, -2.4, 2.4, -2.4, 2.4, { nogrid: 1, xl: 'x', yl: 'y' }) + circ(M, [0, 0], 1, 'd', { fo: 0, sw: 1, dash: 1 }) +
        frag(1, fm(40, 160, 'S:    2x/(1 + x² + y²)', { s: 18 }) + jt(340, 160, 'the sign of x')) +
        frag(2, fm(40, 200, 'L:    (s₁, s₂, s₃) ↦ (s₁, s₃, −s₂)', { s: 18 }) + jt(450, 200, 'keeps s₁')) +
        frag(3, fm(40, 240, 'S⁻¹:  s₁/(1 − s₃)', { s: 18 }) + jt(340, 240, '1 − s₃ > 0: sign kept')) +
        frag(4, ans(50, 300, 'the right half-plane goes onto itself', 19) + jt(50, 328, 'run the steps backwards: every point of it is reached') +
          poly(M, [[0, -2.4], [2.4, -2.4], [2.4, 2.4], [0, 2.4]], 'b', { fo: 0.16, sw: 0 }) + t(M(1.25, -2)[0], M(1.25, -2)[1], 'x > 0 → x > 0', { a: 'middle', s: 14, c: 'b', w: 700 })) +
        frag(5, fm(40, 380, 'S⁻¹LS(x, y) = (2x, x² + y² − 1)/(x² + (y + 1)²)', { s: 15, c: 'd' }) +
          fm(40, 420, 'aside:  y > 0  ↦  the unit disk', { s: 16, c: 'a' }) + poly(M, [[-2.4, 0], [2.4, 0], [2.4, 2.4], [-2.4, 2.4]], 'a', { fo: 0.04, sw: 1.2, dash: 1 }) + circ(M, [0, 0], 1, 'a', { fo: 0.25, sw: 2 }) +
          t(M(-1.6, 1.4)[0], M(-1.6, 1.4)[1], 'y > 0', { a: 'middle', s: 13, c: 'a', w: 700 }) + arr(M(-1.4, 1.2)[0], M(-1.4, 1.2)[1], M(-0.6, 0.6)[0], M(-0.6, 0.6)[1], 'v', { sw: 2, h: 9 })) +
        bn(6, "Turning the sphere moves the plane in ways that are hard to guess from the plane alone.");
    } });

  /* ============ P11 · The error is the square of the step ============ */
  add({ s: 14, d: 22, ti: 'Q: the error is the square of the step', b: '1.P11.Q',
    tech: Q,
    mo: QMO('The card: f = ‖X‖² on ℝ⁴, g its linear approximation at A; (a), (b).'),
    vo: 'Problem eleven. f is the length of X squared, in R four. g is the length of A squared, plus two A dot X minus A. Show that f minus g is exactly the length of U squared, where U is X minus A, and that it\'s below ten to the minus four when X is within a hundredth of A. Try it. [4 s]',
    why: 'The simplest linear approximation, where the error can be computed exactly.',
    svg: () => tag(11) + qcard('f(X) = ‖X‖²  on ℝ⁴.  For A in ℝ⁴, let',
      fm(485, 165, 'g(X) = ‖A‖² + 2A · (X − A).', { a: 'middle', s: 24 }) +
      qrow(170, 240, '(a)', 'With U = X − A, show f(X) − g(X) = ‖U‖².', { s: 18 }) +
      qrow(170, 300, '(b)', 'Show f(X) − g(X) ≤ 10⁻⁴ when ‖X − A‖ < 10⁻².', { s: 18 })) + pause('Try it.') });

  add({ s: 14, d: 26, ti: 'W: expand the square', b: '1.P11.W, 1.P11.T',
    tech: 'Working on the left; the first two terms of the expansion are underlined lilac and labelled g(X). On the right the one-variable picture: the parabola y = x² (amber), its tangent line at a = 1 (lilac), and the teal gap between them at x = 1.6 labelled (x − a)². Toolkit row "square of a sum" glows.',
    mo: ['The strip.', 'f(X) = ‖A + U‖² = ‖A‖² + 2A · U + ‖U‖².', 'The first two terms are g(X).', '(a) f − g = ‖U‖².', '(b) ‖U‖ < 10⁻² ⇒ ‖U‖² < 10⁻⁴.', 'In one variable: a parabola and its tangent line, the gap (x − a)².', 'Banner: in plain words.'],
    vo: 'X is A plus U, so f of X expands as the length of A squared, plus two A dot U, plus the length of U squared. The first two terms are exactly g. So the difference is the length of U squared. If U is shorter than a hundredth, its square is under ten to the minus four. In one variable, that\'s a parabola and its tangent line: the gap is the step squared.',
    why: 'Shows the error of a linear approximation exactly, and its picture.',
    svg: () => {
      const M = plane(760, 430, 100);
      return tag(11) + strip('f = ‖X‖², g = ‖A‖² + 2A · (X − A) on ℝ⁴.  (a) f − g = ‖U‖²?  (b) when ‖X − A‖ < 10⁻²?') + kit(KC, 2) +
        frag(1, fm(40, 165, 'f(X) = ‖A + U‖²', { s: 20 }) + jt(300, 165, 'X = A + U') + fm(40, 205, '     = ‖A‖² + 2A · U + ‖U‖²', { s: 20 })) +
        frag(2, line(120, 214, 330, 214, 'v', { sw: 2.5 }) + t(225, 236, 'g(X)', { a: 'middle', s: 14, c: 'v', w: 700 })) +
        frag(3, ans(50, 290, '(a)  f(X) − g(X) = ‖U‖²', 22)) +
        frag(4, fm(40, 350, '‖U‖ < 10⁻²  ⇒  ‖U‖² < 10⁻⁴', { s: 20 }) + ans(50, 395, '(b)  f − g < 10⁻⁴', 20)) +
        frag(5, grid(M, -0.2, 2, -0.2, 2.6, { nogrid: 1, xl: 'x' }) + curve(M, samp(x => [x, x * x], -0.1, 1.6, 40), 'a', { sw: 2.5 }) +
          seg(M, [0.3, -0.4], [1.85, 2.7], 'v', { sw: 2 }) + dot(M, [1, 1], 'a', { r: 4, l: 'a', lo: [-16, -6] }) +
          seg(M, [1.5, 2], [1.5, 2.25], 'c', { sw: 4 }) + t(M(1.5, 2.1)[0] + 8, M(1.5, 2.1)[1] + 5, '(x − a)²', { s: 13, c: 'c', w: 700 })) +
        bn(6, 'g is the linear approximation; its error shrinks like the square of the step.');
    } });

  /* ============ P12 · Where the gravity approximations come from ============ */
  add({ s: 15, d: 30, ti: 'Q: where the gravity approximations come from', b: '1.P12.Q',
    tech: Q + ' The card carries the whole setup (G, L₁, L₂) written out, since the video cites nothing outside itself. The Taylor forms are printed in their correct form: the middle term of the second is (3/2)a⁻⁵u, and the condition is a² + u > 0 (outline, Appendix A).',
    mo: QMO('The card: G = X/‖X‖³, L₁ and L₂; parts (a), (b), (c).'),
    vo: 'Problem twelve, the longest. Gravity points along G of X, X over length cubed. Near a point A there are two linear approximations, L one and L two. Use Taylor\'s theorem on a squared plus u, to the minus three halves. Then turn that into two formulas for G of A plus U, and sort the terms to see why L two is the better one. Your turn. [4 s]',
    why: 'Where the two approximations come from, and why one is better: the payoff of the part.',
    svg: () => tag(12) + qcard('Gravity points along  G(X) = X/‖X‖³.  Near A ≠ 0, with X = A + U:',
      fm(140, 150, 'L₁(U) = U/‖A‖³      L₂(U) = U/‖A‖³ − 3(A · U)A/‖A‖⁵', { s: 16, c: 'v' }) +
      t(110, 192, '(a)', { s: 15, c: 'd' }) + t(140, 192, 'For a > 0 and a² + u > 0, use Taylor to show, for some θ₁, θ₂ between 0 and u:', { s: 15 }) +
      fm(140, 222, '(a² + u)^(−3/2) = a⁻³ − (3/2)(a² + θ₁)^(−5/2)u', { s: 15 }) +
      fm(140, 250, '               = a⁻³ − (3/2)a⁻⁵u + (15/8)(a² + θ₂)^(−7/2)u²', { s: 15 }) +
      t(110, 290, '(b)', { s: 15, c: 'd' }) + t(140, 290, 'Conclude two formulas for G(A + U).', { s: 15 }) +
      t(110, 326, '(c)', { s: 15, c: 'd' }) + t(140, 326, 'Sort them into', { s: 15 }) + fm(260, 326, 'G(A) + L₁(U) + (large)', { s: 15 }) + t(480, 326, 'and', { s: 15 }) + fm(518, 326, 'G(A) + L₂(U) + (small),', { s: 15 }) +
      t(140, 352, 'where "large" is of order ‖U‖ and "small" of order ‖U‖².', { s: 15, c: 'd' }), 334) + pause('Your turn.') });

  add({ s: 15, d: 30, ti: 'W: (a), Taylor in one variable', b: '1.P12.W1',
    tech: 'Derivatives first, then the two Taylor forms, each with its green ✓. On the right a small plot of h(u) = (1 + u)^(−3/2) (amber) with its tangent at 0 (lilac dashed): the second form adds the curvature term. Toolkit row "Taylor\'s theorem" glows.',
    mo: ['The strip.', 'h(u) = (a² + u)^(−3/2): its value and two derivatives.', 'First form: h(0) + h′(θ₁)u.', 'Second form: h(0) + h′(0)u + h″(θ₂)u²/2, and half of 15/4 is 15/8.'],
    vo: 'Call the function h of u. At zero it\'s a to the minus three. Its derivative brings down minus three halves, and the second derivative fifteen quarters. Taylor with the first derivative at theta one gives the first formula. Taylor with the second derivative at theta two gives the second, and half of fifteen quarters is fifteen eighths.',
    why: 'The one-variable calculation everything else rests on.',
    svg: () => {
      const M = plane(840, 320, 80);
      return tag(12) + strip('(a) h(u) = (a² + u)^(−3/2): two Taylor forms, θ₁ and θ₂ between 0 and u') + kit(KC, 3) +
        grid(M, -0.7, 1.6, -0.2, 2.2, { nogrid: 1, xl: 'u' }) + curve(M, samp(u => [u, Math.pow(1 + u, -1.5)], -0.35, 1.5, 50), 'a', { sw: 2.5 }) +
        seg(M, [-0.35, 1.525], [0.62, 0.07], 'v', { dash: 1, sw: 1.6 }) + t(840, 360, 'h(u), a = 1, and its tangent at 0', { a: 'middle', s: 12, c: 'd' }) +
        frag(1, fm(40, 160, 'h(0) = a⁻³', { s: 17 }) + fm(40, 190, 'h′(u) = −(3/2)(a² + u)^(−5/2)', { s: 17 }) + fm(40, 220, 'h″(u) = (15/4)(a² + u)^(−7/2)', { s: 17 })) +
        frag(2, fm(40, 268, 'h(u) = h(0) + h′(θ₁)u', { s: 17 }) + jt(330, 268, 'first-derivative form') +
          ans(50, 304, '= a⁻³ − (3/2)(a² + θ₁)^(−5/2)u', 17) + check(420, 305)) +
        frag(3, fm(40, 355, 'h(u) = h(0) + h′(0)u + h″(θ₂)u²/2', { s: 17 }) + jt(440, 355, 'second-derivative form') +
          ans(50, 392, '= a⁻³ − (3/2)a⁻⁵u + (15/8)(a² + θ₂)^(−7/2)u²', 17) + check(530, 393) + jt(50, 422, '(15/4)/2 = 15/8'));
    } });

  add({ s: 15, d: 22, ti: 'W: (b), put in the vectors', b: '1.P12.W2',
    tech: 'Two lines of working: the square of a sum with its pieces braced a² and u (teal and amber), then G(A + U) = (A + U)h(u). The two formulas land in a green box. Toolkit row "square of a sum" glows.',
    mo: ['The strip.', '‖A + U‖² = a² + u, with a = ‖A‖ and u = 2A · U + ‖U‖².', 'So G(A + U) = (A + U) h(u).', 'The two Taylor forms give two formulas for G(A + U).'],
    vo: 'The length of A plus U, squared, is a squared plus u, if a is the length of A and u is two A dot U plus the length of U squared. So G of A plus U is A plus U, times h of u. Put in the two Taylor forms, and you get two formulas.',
    why: 'Turns the one-variable fact into a statement about vectors.',
    svg: () => tag(12) + strip('(b) Conclude two formulas for G(A + U), G(X) = X/‖X‖³.') + kit(KC, 2) +
      frag(1, fm(40, 170, '‖A + U‖² = ‖A‖² + (2A · U + ‖U‖²)', { s: 19 }) +
        line(160, 180, 222, 180, 'c', { sw: 2.5 }) + t(191, 200, 'a²', { a: 'middle', s: 14, c: 'c', w: 700 }) +
        line(245, 180, 450, 180, 'a', { sw: 2.5 }) + t(347, 200, 'u', { a: 'middle', s: 14, c: 'a', w: 700 })) +
      frag(2, fm(40, 250, 'G(A + U) = (A + U)/‖A + U‖³ = (A + U) h(u)', { s: 19 }) + jt(40, 274, 'h(u) = (a² + u)^(−3/2), with a = ‖A‖ and u = 2A · U + ‖U‖²')) +
      frag(3, box(30, 302, 900, 120, 'g', { fo: 0.07 }) +
        fm(46, 340, 'G(A + U) = [‖A‖⁻³ − (3/2)(‖A‖² + θ₁)^(−5/2) u] (A + U)', { s: 17 }) +
        fm(46, 380, '         = [‖A‖⁻³ − (3/2)‖A‖⁻⁵u + (15/8)(‖A‖² + θ₂)^(−7/2) u²] (A + U)', { s: 17 }) +
        jt(46, 408, 'u = 2A · U + ‖U‖²')) });

  add({ s: 15, d: 42, ti: 'W: (c), sort the terms', b: '1.P12.W3, 1.P12.T',
    tech: 'Two blocks of sorting, each with its pieces coloured: the L₁ or L₂ part in lilac, the leftover in amber ("large, order ‖U‖") or teal ("small, order ‖U‖²"). Then a small table of relative errors at A = (1, 0, 0) for U = (1/10, 0, 0) and (1/100, 0, 0), with short bars. Toolkit row "Taylor\'s theorem" glows.',
    mo: ['The strip.', 'First formula: ‖A‖⁻³(A + U) = G(A) + L₁(U); the rest has a factor u: large, order ‖U‖.', 'Second formula: the 2A · U term completes L₂(U); the leftovers all carry U twice: small, order ‖U‖².', 'Numbers: relative errors 0.33 vs 0.03 at a step of 1/10; 0.03 vs 0.0003 at 1/100.', 'Banner: in plain words.'],
    vo: "In the first formula, a to the minus three times A plus U is G of A plus L one, and everything else carries a factor u, which is about as big as U. In the second, the term with two A dot U, times A, is exactly the missing piece of L two. Every term left over has U in it twice. So L one's error is like the step, and L two's is like the step squared. Shrink the step ten times, and L two's error drops a hundred times.",
    why: 'Sorting the terms is the whole point: it says exactly how good each approximation is.',
    svg: () => {
      const bar = (x, y, v, c) => box(x, y - 12, Math.max(3, 260 * Math.log10(1 + v * 9) / Math.log10(4)), 14, c, { fo: 0.4, rx: 3, sw: 0 });
      return tag(12) + strip('(c) Sort: G(A) + L₁(U) + (large) and G(A) + L₂(U) + (small).') + kit(KC, 3) +
        frag(1, fm(40, 160, '‖A‖⁻³(A + U) = G(A) + {v|L₁(U)}', { s: 18 }) + fm(40, 195, '{a|−(3/2)(‖A‖² + θ₁)^(−5/2) u (A + U)}', { s: 17 }) +
          jt(40, 218, '|u| ≤ (2‖A‖ + ‖U‖)‖U‖:') + t(200, 218, 'large, of order ‖U‖', { s: 14, c: 'a', w: 700 })) +
        frag(2, fm(40, 262, '−(3/2)‖A‖⁻⁵(2A · U)A = −3(A · U)A/‖A‖⁵', { s: 18 }) + jt(500, 262, 'completes L₂(U)', { c: 'v' }) +
          fm(40, 297, 'left over:  ‖U‖²,  (A · U)U,  u²', { s: 17 }) + t(420, 297, 'small, of order ‖U‖²', { s: 14, c: 'c', w: 700 })) +
        frag(3, t(40, 345, 'A = (1, 0, 0)', { s: 14, c: 'd' }) + t(250, 345, 'relative error with L₁', { s: 13, c: 'a' }) + t(610, 345, 'with L₂', { s: 13, c: 'c' }) +
          fm(40, 380, 'U = (1/10, 0, 0)', { s: 15 }) + bar(250, 380, 0.33, 'a') + fm(520, 380, '≈ 0.33', { s: 15 }) + bar(610, 380, 0.03, 'c') + fm(880, 380, '≈ 0.03', { s: 15, a: 'end' }) +
          fm(40, 420, 'U = (1/100, 0, 0)', { s: 15 }) + bar(250, 420, 0.03, 'a') + fm(520, 420, '≈ 0.03', { s: 15 }) + bar(610, 420, 0.0003, 'c') + fm(880, 420, '≈ 0.0003', { s: 15, a: 'end' })) +
        bn(4, 'Keep one more Taylor term, and the error falls from the size of the step to its square.');
    } });

  /* ============ S1 · Outro ============ */
  add({ s: 16, d: 18, ti: 'Twelve answers', b: '1.S1',
    tech: 'The twelve green answer boxes, each shrunk to a small tile with its problem number and a ✓, fill a 3 × 4 grid in order (about 0.15 s apart), tinted by group (lilac, amber, blue/teal). Then they fade back and the title card comes up, with the countdown ring as its logo, and holds ~1.5 s.',
    mo: ['The frame clears.', 'Twelve ticks fill a 3 × 4 grid.', 'Title: Pause and Map: Level Sets and Linear Maps, with the ring as its logo.'],
    vo: "That's all twelve. If one tripped you up, go back to its four seconds and try it again before you watch the answer.",
    why: 'Closes the loop on the promise, and invites a second try.',
    svg: () => frag(1, [...Array(12)].map((_, k) => { const x = 290 + (k % 4) * 110, y = 90 + Math.floor(k / 4) * 62;
      return box(x, y, 90, 48, k < 3 ? 'v' : k < 8 ? 'a' : k < 10 ? 'b' : 'c', { fo: 0.08 }) + t(x + 30, y + 31, String(k + 1), { a: 'middle', s: 18, w: 700 }) + check(x + 64, y + 32, 'g', 20); }).join('')) +
      frag(2, ring(500, 380, 4, { r: 30 }) + t(500, 470, 'Pause and Map', { a: 'middle', s: 44, w: 800 }) + t(500, 506, 'Level Sets and Linear Maps', { a: 'middle', s: 22, c: 'b', w: 700 })) });

  let acc = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = acc; acc += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: acc };
})(typeof window !== 'undefined' ? window : globalThis);
