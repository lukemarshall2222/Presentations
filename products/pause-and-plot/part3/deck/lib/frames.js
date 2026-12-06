/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen · b: outline beat ids
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions its source text. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, fm, box, pill, arr, line, frag, fragOut, check, cross, ring, plane, grid, vec, dot, poly, seg, rmark, skew,
    iso, axes3, vec3, poly3, seg3, mat, machine, banner } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Intro', fam: 'in' },
    { id: 'F', name: 'Toolkit: the determinant', fam: 'tk' },
    { id: 'P1', name: 'The 2 × 2 determinant is bilinear', fam: 'de' },
    { id: 'P2', name: 'Five 3 × 3 determinants', fam: 'de' },
    { id: 'P3', name: 'Count the out-of-order pairs', fam: 'de' },
    { id: 'P4', name: 'Signatures multiply', fam: 'de' },
    { id: 'P5', name: 'A swapped basis', fam: 'de' },
    { id: 'G', name: 'Toolkit: signed volume', fam: 'tk' },
    { id: 'P6', name: 'The area of a triangle', fam: 'de' },
    { id: 'P7', name: 'The area of a parallelogram', fam: 'de' },
    { id: 'P8', name: 'Height above a line', fam: 'me' },
    { id: 'H', name: 'Toolkit: matrices', fam: 'tk' },
    { id: 'P9', name: 'Four products', fam: 'li' },
    { id: 'P10', name: 'Combinations of columns are linear', fam: 'li' },
    { id: 'P11', name: 'Bilinear functions as X · AY', fam: 'li' },
    { id: 'P12', name: 'Why matrices multiply that way', fam: 'li' },
    { id: 'P13', name: 'det(AB) when det A = 0', fam: 'de' },
    { id: 'I', name: 'Toolkit: lines, planes and the cross product', fam: 'tk' },
    { id: 'P14', name: 'Three planes', fam: 'me' },
    { id: 'P15', name: 'Points on a line through 0', fam: 'li' },
    { id: 'P16', name: 'Points on a plane through 0', fam: 'li' },
    { id: 'P17', name: 'A plane from two directions', fam: 've' },
    { id: 'P18', name: 'Where the cross product comes from', fam: 'me' },
    { id: 'P19', name: 'The i, j, k table', fam: 'me' },
    { id: 'P20', name: 'Flow through a parallelogram', fam: 'de' },
    { id: 'S1', name: 'Outro', fam: 'in' },
  ];

  /* ---------- the frame template (as in part 1) ---------- */
  const N = 20;
  const len = s => [...String(s)].length;
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const jt = (x, y, s, o = {}) => t(x, y, s, { s: 13, c: 'd', ...o });
  const tag = k => pill(24, 14, `Problem ${k} of ${N}`, 'a', { s: 14, h: 30 });
  const qcard = (prompt, body, h = 334) => box(90, 66, 790, h, 's', { fo: 0.07 }) + t(485, 108, prompt, { a: 'middle', s: 20, w: 600 }) + body;
  const pause = (cue, f = 1) => frag(f, ring(930, 62, 4, { l: 'pause · 4 s' }) + t(485, 466, cue, { a: 'middle', s: 20, c: 'a', w: 700 }));
  const qrow = (x, y, lab, s, o = {}) => t(x - 44, y, lab, { s: 17, c: 'd' }) + fm(x, y, s, { s: 22, ...o });
  const strip = text => box(24, 56, 760, 40, 's', { fo: 0.07 }) + t(40, 82, text, { s: 14, m: 1, c: 'p' });
  const KF = ['three rules', 'swap · dependent', '2 × 2 formula', 'signature', 'orientation'];
  const KG = ['parallelogram area', 'box volume', 'sign = orientation', 'height'];
  const KH = ['linear F = columns', 'MV: rows · V', 'NM: rows · columns', 'the square-matrix fact', 'det ≠ 0 ⇔ independent'];
  const KI = ['plane: point + normal', 'cross product', 'V × W formula', '3 × 3 det', 'flux'];
  const kit = (rows, hi) => box(800, 10, 176, 26 + rows.length * 16, 'k', { fo: 0.25 }) + t(812, 27, 'toolkit', { s: 11, c: 'd', w: 700 }) +
    rows.map((r, i) => i === hi ? `<circle cx="815" cy="${41 + i * 16}" r="3" fill="${D.col('a')}"/>` + t(824, 45 + i * 16, r, { s: 11, c: 'a', w: 700 })
      : t(824, 45 + i * 16, r, { s: 11, c: 'd' })).join('');
  const ans = (x, y, s, size = 20, o = {}) => box(x - 10, y - size * 0.95, len(s) * size * 0.6 + 20, size * 1.4, 'g', { fo: 0.1 }) + fm(x, y, s, { s: size, c: o.c || 'i' });
  const bn = (f, text) => frag(f, banner(text));
  // a working line: grey label, mono working, then the result in a green box right after it
  const wl = (y, lab, work, res, o = {}) => {
    const s = o.s || 18, x = o.x || 80;
    return (lab ? t(x - 42, y, lab, { s: 16, c: 'd' }) : '') + fm(x, y, work, { s, c: o.c }) +
      (res ? ans(x + len(work) * s * 0.6 + 8, y, res, s) : '');
  };
  // inversion arcs: a row of digits, every out-of-order pair joined by a thin red arc
  const inv = (x, y, ds, o = {}) => {
    const w = o.w || 44, s = o.s || 28, y0 = y - s * 0.95;
    let a = '';
    ds.forEach((p, i) => ds.forEach((q, j) => {
      if (j > i && p > q) {
        const x1 = x + i * w, x2 = x + j * w, h = (12 + (j - i) * 11) * 1.3;
        a += `<path d="M${x1} ${y0} C${x1} ${D.n1(y0 - h)} ${x2} ${D.n1(y0 - h)} ${x2} ${y0}" fill="none" stroke="${D.col(o.ac || 'r')}" stroke-width="1.8" opacity=".9"/>`;
      }
    }));
    return a + ds.map((d, i) => t(x + i * w, y, String(d), { a: 'middle', s, m: 1, w: 700, c: o.hi && o.hi.includes(i) ? 'a' : 'i' })).join('');
  };
  const v2add = (A, B) => [A[0] + B[0], A[1] + B[1]];
  // the Signed Box in the plane: the parallelogram on U and V
  const sbox = (M, U, V, c = 'l', o = {}) => { const O = o.at || [0, 0]; return poly(M, [O, v2add(O, U), v2add(v2add(O, U), V), v2add(O, V)], c, { fo: o.fo != null ? o.fo : 0.2, sw: o.sw || 2, dash: o.dash }); };
  // 3-D: sums and the Signed Box (a parallelepiped) on A, B, C
  const add3 = (...vs) => vs.reduce((s, v) => s.map((x, i) => x + v[i]), [0, 0, 0]);
  const box3 = (M, A, B, C, c = 'l', o = {}) => {
    const P = (...vs) => add3(o.at || [0, 0, 0], ...vs);
    return [[P(), P(A), P(A, B), P(B)], [P(C), P(A, C), P(A, B, C), P(B, C)], [P(), P(A), P(A, C), P(C)],
      [P(B), P(A, B), P(A, B, C), P(B, C)], [P(), P(B), P(B, C), P(C)], [P(A), P(A, B), P(A, B, C), P(A, C)]]
      .map(f => poly3(M, f, c, { fo: o.fo != null ? o.fo : 0.07, sw: 1.4 })).join('');
  };

  const F = [];
  const add = f => F.push(f);
  const Q = 'Template Q frame: problem tag, question card, then the pause: the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  const QMO = (card) => [card, 'Your turn: the ring counts 4, 3, 2, 1.'];

  // a toolkit card: rows [label, colour, mono lines, grey sub, extra svg]; the last fragment shrinks it to the corner
  const tkCard = (title, rows, kitRows, o = {}) => {
    const y0 = o.y0 || 112, dy = o.dy || 76, H = o.h || 410;
    return t(500, 48, title, { a: 'middle', s: 26, w: 800 }) + box(60, 70, 880, H, 'k', { fo: 0.04 }) +
      rows.map(([lab, c, lines, sub, extra], i) => {
        const y = y0 + i * dy;
        return frag(i + 1, t(90, y, lab, { s: 17, c, w: 700 }) + lines.map((l, k) => fm(270, y + k * 24, l, { s: 16 })).join('') +
          (sub ? t(270, y + lines.length * 24, sub, { s: 14, c: 'd' }) : '') + (extra || ''));
      }).join('') +
      frag(rows.length + 1, kit(kitRows, -1) + t(940, 70 + H + 24, 'then the card shrinks to the top-right corner', { a: 'end', s: 13, c: 'a' }));
  };

  /* ============ S0 · Intro ============ */
  add({ s: 0, d: 20, ti: 'How this works', b: '3.S0',
    tech: 'Title and subtitle type in. The four boxes of the strip pop in left to right with their arrows. The ring then runs one quick demo count (about 0.4 s per number, not the real 4 s).',
    mo: ['Title: Pause and Plot: Volumes and Matrices.', 'The strip: the question → 4 s to try → the answer → in plain words.', 'The ring demonstrates one quick count: 4, 3, 2, 1.'],
    vo: "Twenty problems on determinants, volume, matrices and the cross product. I'll read each question, you get four seconds to pause and try it, then we work it out.",
    why: 'Sets the rhythm of the whole video once, so every later pause is expected.',
    svg: () => t(500, 130, 'Pause and Plot', { a: 'middle', s: 54, w: 800 }) + t(500, 178, 'Volumes and Matrices', { a: 'middle', s: 28, c: 'l', w: 700 }) +
      t(500, 212, 'twenty worked problems on determinants, volume, matrices and the cross product', { a: 'middle', s: 17, c: 'd' }) +
      frag(1, [['the question', 's'], ['4 s to try', 'a'], ['the answer', 'g'], ['in plain words', 'p']].map(([l, c], i) =>
        box(70 + i * 230, 260, 170, 70, c, { fo: 0.1, l, ls: 17 }) + (i < 3 ? arr(246 + i * 230, 295, 294 + i * 230, 295, 'd') : '')).join('')) +
      frag(2, ring(500, 420, 4, { l: 'pause the video now' })) });

  /* ============ F · Toolkit: the determinant ============ */
  const MF = plane(700, 446, 22);
  add({ s: 1, d: 40, ti: 'Toolkit: the determinant', b: '3.F',
    tech: 'A slate card builds row by row, one row per sentence of the VO. The three-rules row is gold; the consequences row red; the signature row amber; the orientation row has two tiny Signed Boxes at its right, one gold (U to V turns counterclockwise) and one red (clockwise). At the end the card shrinks into the top-right corner, where it stays as the mini toolkit for problems 1–5; there, the row in use glows amber.',
    mo: ['The empty card: The determinant.', 'The three rules.', 'Consequences: a swap flips the sign; dependent columns give 0.', 'The 2 × 2 formula.', 'The signature of a permutation.', 'Orientation: the sign of the det.', 'The card shrinks to the top-right corner.'],
    vo: "The determinant is pinned down by three rules: it's linear in each column, two equal columns give zero, and the unit vectors give one. From those, a swap flips the sign, and dependent columns give zero. In the plane, it's u one v two minus u two v one. A permutation's signature compares two products of differences, and it's the determinant of the shuffled unit vectors. And the sign of a determinant is its orientation.",
    why: 'The video is standalone: every fact problems 1–5 use is on this card, so no answer leans on anything unseen.',
    svg: () => tkCard('The determinant', [
      ['three rules', 'l', ['(i) linear in each column', '(ii) two equal columns give 0    (iii) det(E₁, …, Eₙ) = 1'], 'for n columns V₁, …, Vₙ in ℝⁿ'],
      ['consequences', 'r', ['swapping two columns flips the sign', 'det = 0 exactly when the columns are dependent']],
      ['2 × 2', 'l', ['det[U V] = u₁v₂ − u₂v₁'], 'the formula in the plane'],
      ['signature', 'a', ['∏ (x_pᵢ − x_pⱼ) = s(p) ∏ (xᵢ − xⱼ)', 'one swap: s = −1      det(E_p₁, …, E_pₙ) = s(p)'], 'products over all pairs i < j, for a permutation p = p₁p₂…pₙ'],
      ['orientation', 'l', ['det > 0: positively oriented', 'det < 0: negatively oriented'], 'for an ordered list of independent vectors',
        sbox(MF, [2.4, 0.3], [0.8, 1.8], 'l') + sbox(MF, [0.8, 1.8], [2.4, 0.3], 'r', { at: [4, 0] }) +
        t(MF(1.6, 0)[0], MF(0, 0)[1] + 18, '+', { a: 'middle', s: 16, c: 'l', w: 800 }) + t(MF(5.6, 0)[0], MF(0, 0)[1] + 18, '−', { a: 'middle', s: 16, c: 'r', w: 800 })],
    ], KF) });

  /* ============ P1 · The 2 × 2 determinant is bilinear ============ */
  add({ s: 2, d: 18, ti: 'Q: the 2 × 2 determinant is bilinear', b: '3.P1.Q',
    tech: Q + ' The 2 × 2 formula sits in grey under the two parts.',
    mo: QMO('The card: (a) sums split, (b) scale factors come out.'),
    vo: 'Problem one. Show that the two by two determinant is linear in each column: it splits over sums, and scale factors come out. Pause the video and try it. [4 s]',
    why: 'Checks the first rule against the formula: the determinant in the plane really is linear in each column.',
    svg: () => tag(1) + qcard('For U, V, W in ℝ² and a number c, show that',
      qrow(220, 180, '(a)', 'det[U + W, V] = det[U V] + det[W V]', { s: 21 }) + fm(220, 216, 'det[U, V + W] = det[U V] + det[U W]', { s: 21 }) +
      qrow(220, 280, '(b)', 'det[cU, V] = c det[U V] = det[U, cV]', { s: 21 }) +
      cap(485, 352, 'where det[U V] = u₁v₂ − u₂v₁', { a: 'middle' })) + pause('Pause the video and try it.') });

  const M1 = plane(600, 440, 42), U1 = [3, 0], W1 = [2, 0.8], V1 = [1, 3];
  add({ s: 2, d: 30, ti: 'W: multiply out and regroup', b: '3.P1.W, 3.P1.T',
    tech: 'The working types in on the left, one link per beat, aligned on "=", with a green ✓ at the end of each check. On the right, the Signed Box on U, V (gold) and the one on W, V (lighter gold, starting at U) slide together; a dashed outline shows the box on U + W, V, which they fill. Toolkit row "2 × 2 formula" glows.',
    mo: ['The formula, and the mini toolkit.', '(a) U + W in the first column, written out.', 'Multiply out and regroup: the two determinants. ✓', 'The second column works the same way.', '(b) A scale factor comes straight out. ✓', 'The boxes on U, V and on W, V slide together into the box on U + W, V.', 'Banner: in plain words.'],
    vo: "Write out the formula with U plus W in the first column, multiply out, and it splits into the two determinants. A scale factor in a column comes straight out. The same works in the second column. The two by two formula obeys the first rule: it's linear in each column.",
    why: 'The algebra proves it; the sliding boxes show why area adds.',
    svg: () => tag(1) + strip('Show that det[U V] = u₁v₂ − u₂v₁ is linear in each column.') + kit(KF, 2) +
      fm(40, 140, 'det[U V] = u₁v₂ − u₂v₁', { s: 18, c: 'l' }) +
      frag(1, t(40, 186, '(a)', { s: 16, c: 'd' }) + fm(80, 186, 'det[U + W, V] = (u₁ + w₁)v₂ − (u₂ + w₂)v₁', { s: 17 })) +
      frag(2, fm(80, 216, '              = (u₁v₂ − u₂v₁) + (w₁v₂ − w₂v₁)', { s: 17 }) + jt(80, 240, 'multiply out, regroup') +
        fm(80, 266, '              = det[U V] + det[W V]', { s: 17 }) + check(470, 267)) +
      frag(3, jt(80, 292, 'the second column works the same way')) +
      frag(4, t(40, 336, '(b)', { s: 16, c: 'd' }) + fm(80, 336, 'det[cU, V] = (cu₁)v₂ − (cu₂)v₁ = c det[U V]', { s: 17 }) + check(548, 337) +
        jt(80, 360, 'and the same for cV')) +
      frag(5, ans(50, 420, 'linear in each column', 20) +
        sbox(M1, U1, V1, 'l') + sbox(M1, W1, V1, 'l', { at: U1, fo: 0.08 }) + sbox(M1, v2add(U1, W1), V1, 'i', { fo: 0, sw: 1.4, dash: 1 }) +
        vec(M1, [0, 0], U1, 'b', { l: 'U', lo: [-40, 22], sw: 2.5 }) + vec(M1, U1, v2add(U1, W1), 'b', { l: 'W', lo: [-6, 22], sw: 2.5 }) + vec(M1, [0, 0], V1, 'b', { l: 'V', lo: [-24, 0], sw: 2.5 }) +
        jt(600, 488, 'the two boxes fill the box on U + W and V')) +
      bn(6, "The 2 × 2 formula obeys the first rule: it's linear in each column.") });

  /* ============ P2 · Five 3 × 3 determinants ============ */
  const P2M = [
    [['1', '0', '0'], ['0', '1', '0'], ['0', '0', '1']],
    [['1', '0', '0'], ['0', '1', '0'], ['0', '0', '−1']],
    [['1', '0', '0'], ['0', '−1', '0'], ['0', '0', '−1']],
    [['1', '0', '0'], ['0', '0', '2'], ['0', '3', '0']],
    [['0', '0', '3'], ['0', '2', '0'], ['1', '0', '0']],
  ];
  add({ s: 3, d: 14, ti: 'Q: five 3 × 3 determinants', b: '3.P2.Q',
    tech: Q + ' The five matrices stand in a row as bracketed grids, labelled (a)–(e).',
    mo: QMO('The card: five 3 × 3 matrices.'),
    vo: 'Problem two. Five three by three determinants. Try it. [4 s]',
    why: 'Practice with the rules instead of the full formula: every matrix here is scaled, shuffled unit vectors.',
    svg: () => tag(2) + qcard('Find the determinant of each matrix.',
      P2M.map((m, i) => t(178 + i * 152, 180, '(' + 'abcde'[i] + ')', { a: 'middle', s: 17, c: 'd' }) + mat(119 + i * 152, 200, m, { cw: 34, rh: 32, s: 18 })).join('')) + pause('Try it.') });

  const cube = (M, z, c, labs) => box3(M, [1, 0, 0], [0, 1, 0], [0, 0, z], c, { fo: 0.1 }) +
    vec3(M, [0, 0, 0], [1.25, 0, 0], 'b', { l: labs[0], lo: [-30, 14] }) + vec3(M, [0, 0, 0], [0, 1.35, 0], 'b', { l: labs[1], lo: [6, 18] }) +
    vec3(M, [0, 0, 0], [0, 0, 1.35 * z], 'b', { l: labs[2], lo: [8, z > 0 ? -4 : 18] });
  const M2 = iso(840, 330, 86);
  add({ s: 3, d: 40, ti: 'W: pull out, then count swaps', b: '3.P2.W, 3.P2.T',
    tech: 'Each matrix is read as three columns, written as scaled unit vectors; one row per beat, with its reason in grey and its value in amber. On the right the Signed Box on E₁, E₂, E₃: a gold unit cube; for (b) the third edge flips down and the cube turns red. Then the five values gather in the green box. Toolkit row "three rules" glows.',
    mo: ['Read each matrix as three columns.', '(a) E₁, E₂, E₃: 1. The box on them is gold.', '(b) E₁, E₂, −E₃: pull out −1: −1. The box flips and turns red.', '(c) Two factors of −1: 1.', '(d) E₁, 3E₃, 2E₂: pull out 6, then one swap: −6.', '(e) E₃, 2E₂, 3E₁: pull out 6, then one swap: −6.', 'The five answers.', 'Banner: in plain words.'],
    vo: "Read the columns. The first is the unit vectors: one. In b, one column is flipped: minus one. In c, two are flipped, so the signs cancel. In d, pull out the three and the two, and the columns are E one, E three, E two, one swap away from the original order: minus six. And e is the same, with E three and E one swapped: minus six again. Pull out the scale factors, then count the swaps back to E one, E two, E three.",
    why: 'Shows the rules doing the work: no expansion, just factors and swaps.',
    svg: () => {
      const R = [['E₁, E₂, E₃', 'the unit vectors', '1'], ['E₁, E₂, −E₃', 'pull out −1', '−1'], ['E₁, −E₂, −E₃', 'two factors of −1', '1'],
        ['E₁, 3E₃, 2E₂', 'pull out 6, then one swap', '6 · (−1) = −6'], ['E₃, 2E₂, 3E₁', 'pull out 6, swap E₃ ↔ E₁', '−6']];
      return tag(2) + strip('Find det of (a)–(e): five 3 × 3 matrices of scaled, shuffled unit vectors.') + kit(KF, 0) +
        t(40, 134, 'read each matrix as three columns, and use the rules', { s: 15, c: 'd' }) +
        R.map(([cols, why, v], i) => { const y = 180 + i * 50;
          return frag(i + 1, t(40, y, '(' + 'abcde'[i] + ')', { s: 16, c: 'd' }) + fm(80, y, cols, { s: 18, c: 'b' }) + jt(250, y, why) + fm(440, y, v, { s: 18, c: 'a' })); }).join('') +
        fragOut(2, frag(1, cube(M2, 1, 'l', ['E₁', 'E₂', 'E₃']) + t(680, 250, 'det = 1', { a: 'middle', s: 16, c: 'l', w: 700 }))) +
        frag(2, cube(M2, -1, 'r', ['E₁', 'E₂', '−E₃']) + t(680, 250, 'det = −1', { a: 'middle', s: 16, c: 'r', w: 700 })) +
        frag(6, ans(60, 448, '1,  −1,  1,  −6,  −6', 22)) +
        bn(7, 'Pull out the scale factors, then count the swaps back to E₁, E₂, E₃.');
    } });

  /* ============ P3 · Count the out-of-order pairs ============ */
  add({ s: 4, d: 28, ti: 'Q: count the out-of-order pairs', b: '3.P3.Q',
    tech: Q + ' The example 3241 is drawn with its four Inversion Arcs (thin red arcs over each out-of-order pair), and the pairs are listed beside it.',
    mo: QMO('The card: 3241 and its four out-of-order pairs; (a) prove, (b), (c) compute.'),
    vo: "Problem three. Call a pair out of order when the bigger number comes first. Three two four one has four out-of-order pairs, and its signature is plus one. Prove that the signature is always plus one for an even count, and minus one for an odd count. Then find the signatures of these two seven-digit permutations. Your turn. [4 s]",
    why: 'Turns the signature from a product of differences into something you can count by eye.',
    svg: () => tag(3) + qcard('A pair is out of order when the larger number comes first.',
      inv(160, 214, [3, 2, 4, 1]) + t(340, 186, 'out of order: 32, 31, 21, 41', { s: 18 }) + t(340, 214, 'four pairs (even), and s(3241) = +1', { s: 18 }) +
      t(140, 276, '(a)', { s: 17, c: 'd' }) + t(184, 276, 'Prove: s(p) = +1 when the count is even, and −1 when it is odd.', { s: 18 }) +
      t(140, 320, '(b)', { s: 17, c: 'd' }) + t(184, 320, 'Find', { s: 18 }) + fm(230, 320, 's(1237456)', { s: 20 }) +
      t(470, 320, '(c)', { s: 17, c: 'd' }) + t(514, 320, 'Find', { s: 18 }) + fm(560, 320, 's(1273456)', { s: 20 })) + pause('Your turn.') });

  const chain = ['3241', '3214', '3124', '1324', '1234'];
  add({ s: 4, d: 42, ti: 'W: (a), one neighbour swap at a time', b: '3.P3.W1',
    tech: 'Inversion Arcs on 3241 (four red arcs). Two neighbours (4 and 1) glow amber and trade places: the row below has three arcs. The product-of-differences line shows the one factor that flips. Then the sorting chain types across, each step removing one arc, with the count and the sign under each entry. The green box closes. Toolkit row "signature" glows.',
    mo: ['3241 with its four arcs.', 'Swap two neighbours: only that pair changes order, so the count changes by exactly 1.', 'In the product, exactly one factor flips sign; the others only trade places. So the signature flips.', 'Sort by neighbour swaps: each removes one arc, and the sorted row has s = +1.', 's(p) = (−1) to the number of out-of-order pairs.'],
    vo: "Swap two neighbours. That changes the order of just one pair, so the count goes up or down by one. In the product of differences, it flips the sign of exactly one factor, so the signature flips too. Now sort the permutation one neighbour swap at a time. Each swap removes one out-of-order pair and flips the sign. The sorted list has signature plus one. So the signature is minus one to the power of the count.",
    why: 'The neighbour swap links the count and the sign one step at a time, using only the definition.',
    svg: () => tag(3) + strip('(a) Prove s(p) = +1 for an even count of out-of-order pairs, −1 for an odd count.') + kit(KF, 3) +
      inv(80, 196, [3, 2, 4, 1], { hi: [2, 3] }) + t(260, 186, '4 pairs', { s: 16, c: 'r', w: 700 }) +
      frag(1, inv(80, 286, [3, 2, 1, 4], { hi: [2, 3] }) + t(260, 276, '3 pairs', { s: 16, c: 'r', w: 700 }) +
        t(380, 186, 'swap two neighbours (4 and 1):', { s: 17 }) + t(380, 212, 'only that pair changes order,', { s: 17 }) + t(380, 238, 'so the count changes by exactly 1', { s: 17, c: 'a' })) +
      frag(2, fm(380, 280, 'one factor:  (x₄ − x₁) → (x₁ − x₄)', { s: 17 }) + jt(380, 304, 'the other factors only trade places') +
        fm(380, 334, 'so the signature flips:  s → −s', { s: 17, c: 'a' })) +
      frag(3, chain.map((c, k) => fm(80 + k * 120, 400, c, { s: 20, c: k === 4 ? 'g' : 'i' }) + (k < 4 ? t(80 + k * 120 + 72, 399, '→', { s: 18, c: 'd' }) : '') +
        jt(80 + k * 120 + 24, 424, (4 - k) + ' · ' + (k % 2 ? '−' : '+'), { a: 'middle', s: 14, c: 'a' })).join('') +
        jt(700, 400, 'pairs · sign', { s: 13 }) + jt(700, 424, 'each swap removes one arc')) +
      frag(4, ans(50, 482, 's(p) = (−1)^(number of out-of-order pairs)', 20)) });

  add({ s: 4, d: 24, ti: 'W: (b) and (c), count the arcs', b: '3.P3.W2, 3.P3.T',
    tech: 'The two seven-digit rows with their Inversion Arcs drawn one at a time (a soft tick each), the 7 in amber. The count, its parity and the green box follow each row. Toolkit row "signature" glows.',
    mo: ['The rule: s(p) = (−1) to the count.', '(b) 1237456: the 7 comes before 4, 5, 6: three arcs, odd: −1.', '(c) 1273456: the 7 comes before 3, 4, 5, 6: four arcs, even: +1.', 'Banner: in plain words.'],
    vo: "In b, the seven is before four, five and six: three pairs, so minus one. In c, it's before three, four, five and six: four pairs, so plus one. Count the out-of-order pairs: even gives plus one, odd gives minus one.",
    why: 'Uses (a) straight away: two signatures read off by counting arcs.',
    svg: () => tag(3) + strip('(b) s(1237456)?   (c) s(1273456)?   s(p) = (−1)^(count)') + kit(KF, 3) +
      fm(40, 140, 's(p) = (−1)^(number of out-of-order pairs)', { s: 17, c: 'a' }) +
      frag(1, t(40, 250, '(b)', { s: 16, c: 'd' }) + inv(100, 250, [1, 2, 3, 7, 4, 5, 6], { hi: [3] }) +
        t(420, 232, 'pairs 74, 75, 76: three, odd', { s: 17 }) + ans(430, 272, 's(1237456) = −1', 20)) +
      frag(2, t(40, 410, '(c)', { s: 16, c: 'd' }) + inv(100, 410, [1, 2, 7, 3, 4, 5, 6], { hi: [2] }) +
        t(420, 392, 'pairs 73, 74, 75, 76: four, even', { s: 17 }) + ans(430, 432, 's(1273456) = +1', 20)) +
      bn(3, 'Count the out-of-order pairs: even gives +1, odd gives −1.') });

  /* ============ P4 · Signatures multiply ============ */
  add({ s: 5, d: 16, ti: 'Q: signatures multiply', b: '3.P4.Q',
    tech: Q + ' The card states the convention for pq ("first q, then p") and gives a small example in grey.',
    mo: QMO('The card: pq means first q, then p; show s(pq) = s(p)s(q).'),
    vo: 'Problem four. Doing one permutation after another gives a new permutation. Show that its signature is the product of the two signatures. Try it. [4 s]',
    why: 'The product rule for signatures, proved straight from the definition.',
    svg: () => tag(4) + qcard('For permutations p and q of 1, …, n:',
      t(160, 170, 'pq means: first q, then p, so', { s: 19 }) + fm(485, 216, '(pq)ᵢ = p(qᵢ)', { a: 'middle', s: 26 }) +
      t(160, 280, 'Show that', { s: 19 }) + fm(485, 290, 's(pq) = s(p) s(q)', { a: 'middle', s: 30 }) +
      cap(485, 350, 'for example, p = 132 and q = 213 give pq = 312', { a: 'middle' })) + pause('Try it.') });

  add({ s: 5, d: 38, ti: 'W: rename, then use the definition twice', b: '3.P4.W, 3.P4.T',
    tech: 'A chain of equalities types in line by line, aligned on "=", each with its reason in grey. The renaming yₖ = x_pₖ is amber and stays pinned at the top right of the working. Green box, then a grey check on the card\'s example. Toolkit row "signature" glows.',
    mo: ['The product for pq: by definition it is s(pq) times the plain product.', 'Rename: yₖ = x_pₖ. It becomes a product for q, in the y\'s.', "The definition of s(q), which holds for any numbers, the y's included.", "Back to the x's.", 'The definition of s(p).', 's(pq) = s(p) s(q); the example checks.', 'Banner: in plain words.'],
    vo: "Give the shuffled x's new names: y k is x of p k. Then the product for p q is a product for q, in the y's. The definition of q's signature turns it into s of q times the plain product of y's. Change the y's back to x's, and the definition of p's signature finishes it. Rename the variables, and the definition does the work twice.",
    why: 'One substitution turns a two-step shuffle into two one-step shuffles.',
    svg: () => tag(4) + strip('Show s(pq) = s(p) s(q), where (pq)ᵢ = p(qᵢ): first q, then p.') + kit(KF, 3) +
      fm(40, 150, 's(pq) ∏ (xᵢ − xⱼ) = ∏ (x_p(qᵢ) − x_p(qⱼ))', { s: 18 }) + jt(560, 150, 'definition of s(pq)') +
      jt(40, 174, 'all products over pairs i < j') +
      frag(1, fm(640, 210, 'yₖ = x_pₖ', { s: 20, c: 'a' }) + fm(220, 214, '= ∏ (y_qᵢ − y_qⱼ)', { s: 18 }) + jt(440, 214, 'rename')) +
      frag(2, fm(220, 258, '= s(q) ∏ (yᵢ − yⱼ)', { s: 18 }) + jt(440, 258, "definition of s(q), for any numbers")) +
      frag(3, fm(220, 302, '= s(q) ∏ (x_pᵢ − x_pⱼ)', { s: 18 }) + jt(500, 302, "back to the x's")) +
      frag(4, fm(220, 346, '= s(q) s(p) ∏ (xᵢ − xⱼ)', { s: 18 }) + jt(500, 346, 'definition of s(p)')) +
      frag(5, ans(50, 404, 's(pq) = s(p) s(q)', 24) + cap(400, 404, 'example: s(312) = +1 = (−1)(−1) = s(132) s(213)', { s: 14 })) +
      bn(6, 'Rename the variables, and the definition does the work twice.') });

  /* ============ P5 · A swapped basis ============ */
  add({ s: 6, d: 15, ti: 'Q: a swapped basis', b: '3.P5.Q',
    tech: Q + ' E₁, E₂, E₃ are drawn as axes at the right of the card.',
    mo: QMO('The card: E₁, E₃, E₂ and s(132).'),
    vo: 'Problem five. Show that E one, E three, E two is negatively oriented, and that the signature of one three two is negative. Your turn. [4 s]',
    why: 'Ties orientation and signature together in the smallest case.',
    svg: () => { const Mq = iso(720, 300, 90);
      return tag(5) + qcard('In ℝ³, show that',
        qrow(200, 190, '(a)', 'E₁, E₃, E₂', { s: 24 }) + t(360, 190, 'is negatively oriented', { s: 19 }) +
        qrow(200, 270, '(b)', 's(132)', { s: 24 }) + t(310, 270, 'is negative', { s: 19 }) +
        vec3(Mq, [0, 0, 0], [1.3, 0, 0], 'b', { l: 'E₁', lo: [-30, 14] }) + vec3(Mq, [0, 0, 0], [0, 1.3, 0], 'b', { l: 'E₂', lo: [6, 18] }) + vec3(Mq, [0, 0, 0], [0, 0, 1.3], 'b', { l: 'E₃', lo: [8, 0] })) + pause('Your turn.'); } });

  const ord = (M, labs, c) => box3(M, [1, 0, 0], [0, 1, 0], [0, 0, 1], c, { fo: 0.12 }) +
    vec3(M, [0, 0, 0], [1.3, 0, 0], 'b', { l: labs[0], lo: [-30, 26], ls: 14 }) + vec3(M, [0, 0, 0], [0, 1.3, 0], 'b', { l: labs[1], lo: [4, 20], ls: 14 }) +
    vec3(M, [0, 0, 0], [0, 0, 1.3], 'b', { l: labs[2], lo: [8, 0], ls: 14 });
  add({ s: 6, d: 30, ti: 'W: one swap, one out-of-order pair', b: '3.P5.W, 3.P5.T',
    tech: 'On the right, two unit cubes: the left gold one with its edges numbered in the order E₁, E₂, E₃ (1st, 2nd, 3rd); then the right one with the 2nd and 3rd labels traded, which turns red, like a mirror image. On the left, the determinant line, then the Inversion Arcs on 132 (one red arc), then the green box. Toolkit row "orientation" glows.',
    mo: ['det(E₁, E₃, E₂): one swap away from det(E₁, E₂, E₃) = 1.', 'One swap flips the sign: −1 < 0, negatively oriented. The box turns red.', 's(132): one out-of-order pair, 32: −1.', 'Both negative: det(E₁, E₃, E₂) = s(132) = −1.', 'Banner: in plain words.'],
    vo: "Swap the last two columns back, and you get the unit vectors in order, with determinant one. One swap means the determinant is minus one: negative orientation. And one three two has a single out-of-order pair, so its signature is minus one too. The determinant of shuffled unit vectors is the shuffle's signature, so the two signs always agree.",
    why: 'The same −1 seen twice: once as a flipped box, once as one arc.',
    svg: () => tag(5) + strip('Show E₁, E₃, E₂ is negatively oriented, and s(132) < 0.') + kit(KF, 4) +
      ord(iso(590, 330, 70), ['1st: E₁', '2nd: E₂', '3rd: E₃'], 'l') + t(590, 420, 'E₁, E₂, E₃:  +1', { a: 'middle', s: 16, c: 'l', w: 700 }) +
      fm(40, 160, 'det(E₁, E₃, E₂)', { s: 20 }) + jt(40, 186, 'swap the last two columns back: det(E₁, E₂, E₃) = 1') +
      frag(1, ord(iso(830, 330, 70), ['1st: E₁', '3rd: E₂', '2nd: E₃'], 'r') + t(830, 420, 'E₁, E₃, E₂:  −1', { a: 'middle', s: 16, c: 'r', w: 700 }) +
        fm(40, 230, '= −1 < 0', { s: 20, c: 'r' }) + jt(160, 230, 'one swap flips the sign: negatively oriented')) +
      frag(2, inv(70, 320, [1, 3, 2]) + t(200, 312, 'one out-of-order pair, 32:', { s: 17 }) + fm(200, 340, 's(132) = −1', { s: 20, c: 'r' })) +
      frag(3, ans(50, 410, 'det(E₁, E₃, E₂) = s(132) = −1', 20)) +
      bn(4, "Shuffled unit vectors have the shuffle's signature as their det, so the two signs agree.") });

  /* ============ G · Toolkit: signed volume ============ */
  const MG = plane(830, 0, 20);
  add({ s: 7, d: 28, ti: 'Toolkit: signed volume', b: '3.G',
    tech: 'A fresh slate card replaces the first toolkit, built row by row: gold for area and volume, red for the sign row, teal for heights. Tiny sketches sit at the right of each row: a gold parallelogram with its half-triangle shaded, a gold box, a red parallelogram, and a teal perpendicular. At the end it shrinks into the top-right corner as the mini toolkit for problems 6–8.',
    mo: ['The empty card: Signed volume.', 'Parallelogram: area = det; the triangle has half.', 'Box: volume = det.', 'The sign is the orientation: gold or red.', 'Heights are measured along a perpendicular.', 'The card shrinks to the top-right corner.'],
    vo: "Determinants measure volume. In the plane, the parallelogram on two vectors has area equal to their determinant, and the triangle has half. In n dimensions it's the box on n vectors. The sign records the orientation. And a height, the distance to a line or a plane, is measured along a perpendicular.",
    why: 'Everything problems 6–8 use, on one card.',
    svg: () => {
      const y = k => 130 + k * 92, P = (k) => plane(840, y(k) + 22, 20);
      const Mb = iso(850, y(1) + 26, 30);
      return tkCard('Signed volume', [
        ['parallelogram', 'l', ['signed area of the parallelogram on U, V = det[U V]'], 'the triangle 0, U, V has half of it',
          sbox(P(0), [3.4, 0.4], [1.2, 2.2], 'l', { fo: 0.08 }) + poly(P(0), [[0, 0], [3.4, 0.4], [1.2, 2.2]], 'l', { fo: 0.3, sw: 1 })],
        ['box', 'l', ['signed volume of the box on V₁, …, Vₙ = det(V₁, …, Vₙ)'], 'the box is a parallelepiped; the simplex 0, V₁, …, Vₙ has 1/n! of it',
          box3(Mb, [1, 0, 0], [0, 2.4, 0.3], [0.4, 0.5, 1.6], 'l', { fo: 0.1 })],
        ['sign', 'r', ['det > 0: gold      det < 0: red'], 'the sign is the orientation',
          sbox(P(2), [1.2, 2.2], [3.4, 0.4], 'r', { fo: 0.15 })],
        ['height', 'c', ['the distance to a line or a plane'], 'measured along a perpendicular',
          seg(P(3), [-0.5, 0], [5, 0], 'd', { sw: 1.5 }) + dot(P(3), [2.4, 2.2], 'b', { r: 4 }) + seg(P(3), [2.4, 2.2], [2.4, 0], 'c', { sw: 2.5 }) + rmark(P(3), [2.4, 0], [1, 0], [0, 1], 9)],
      ], KG, { y0: 130, dy: 92, h: 400 });
    } });

  /* ============ P6 · The area of a triangle ============ */
  add({ s: 8, d: 26, ti: 'Q: the area of a triangle', b: '3.P6.Q',
    tech: Q + ' The triangle 0, U, V is drawn at the right with θ marked at 0; the four steps are listed on the left.',
    mo: QMO('The card: the triangle 0, U, V and four steps to justify.'),
    vo: 'Problem six. Prove the area of the triangle zero, U, V is half the absolute value of u one v two minus u two v one, in four steps: base times height, the sine from the cosine, put them together, and a bit of algebra. Try it. [4 s]',
    why: 'Where the determinant-as-area fact comes from, in the plane.',
    svg: () => { const Mq = plane(650, 350, 38);
      return tag(6) + qcard('Show that the triangle 0, U, V has area 1/2|u₁v₂ − u₂v₁|.',
        t(140, 146, 'Justify each step:', { s: 16, c: 'd' }) +
        qrow(180, 190, '(a)', 'area = 1/2 ‖U‖(‖V‖ sin θ)', { s: 18 }) + qrow(180, 240, '(b)', 'sin θ = √(1 − (U · V / (‖U‖‖V‖))²)', { s: 18 }) +
        qrow(180, 290, '(c)', 'area = 1/2 √(‖U‖²‖V‖² − (U · V)²)', { s: 18 }) + qrow(180, 340, '(d)', '‖U‖²‖V‖² − (U · V)² = (u₁v₂ − u₂v₁)²', { s: 18 }) +
        poly(Mq, [[0, 0], [5, 1], [1.5, 3.8]], 'l', { fo: 0.14 }) + vec(Mq, [0, 0], [5, 1], 'b', { l: 'U', lo: [6, 14] }) + vec(Mq, [0, 0], [1.5, 3.8], 'b', { l: 'V', lo: [-24, 0] }) +
        D.arc(Mq, [0, 0], Math.atan2(1, 5), Math.atan2(3.8, 1.5), 30, 'c') + t(Mq(0, 0)[0] + 40, Mq(0, 0)[1] - 20, 'θ', { s: 16, c: 'c', w: 700 })) + pause('Try it.'); } });

  const M6 = plane(640, 430, 52), U6 = [5, 1], V6 = [1.5, 3.8];
  const ft6 = (() => { const k = (U6[0] * V6[0] + U6[1] * V6[1]) / (U6[0] ** 2 + U6[1] ** 2); return [k * U6[0], k * U6[1]]; })();
  add({ s: 8, d: 36, ti: 'W: (a), (b), (c), base times height', b: '3.P6.W1',
    tech: 'The triangle on the right, gold. U is the base; a teal perpendicular drops from V to U\'s line, with a right-angle mark, labelled ‖V‖ sin θ. The working types in on the left, one step per beat; (c) lands in a green box. Toolkit row "height" glows.',
    mo: ['The triangle; U is the base.', '(a) The height is ‖V‖ sin θ: half base times height.', '(b) cos θ from the dot product; sin θ ≥ 0 for 0 ≤ θ ≤ π.', '(c) Substitute, and bring ‖U‖‖V‖ inside the root.'],
    vo: "Take U as the base. The height is the length of V times sine theta. The cosine comes from the dot product, and the sine is the root of one minus the cosine squared, since it isn't negative here. Substitute, and bring the lengths inside the root.",
    why: 'Three short steps from the picture to a formula with no angle in it.',
    svg: () => tag(6) + strip('Area of the triangle 0, U, V = 1/2|u₁v₂ − u₂v₁|.   Steps (a), (b), (c).') + kit(KG, 3) +
      poly(M6, [[0, 0], U6, V6], 'l', { fo: 0.14 }) + vec(M6, [0, 0], U6, 'b', { l: 'U', lo: [8, 12] }) + vec(M6, [0, 0], V6, 'b', { l: 'V', lo: [-24, -2] }) +
      D.arc(M6, [0, 0], Math.atan2(1, 5), Math.atan2(3.8, 1.5), 34, 'c') + t(M6(0, 0)[0] + 42, M6(0, 0)[1] - 24, 'θ', { s: 16, c: 'c', w: 700 }) +
      t(M6(2.5, 0.5)[0] + 30, M6(2.5, 0.5)[1] + 28, 'base ‖U‖', { s: 14, c: 'b', w: 700 }) +
      frag(1, seg(M6, V6, ft6, 'c', { sw: 3 }) + rmark(M6, ft6, U6, [V6[0] - ft6[0], V6[1] - ft6[1]], 11) +
        t(M6(2.15, 1.3)[0] + 10, M6(2.15, 1.3)[1], '‖V‖ sin θ', { s: 15, c: 'c', w: 700 }) +
        t(40, 160, '(a)', { s: 16, c: 'd' }) + fm(80, 160, 'area = 1/2 · ‖U‖ · ‖V‖ sin θ', { s: 18 }) + jt(80, 184, 'half base times height')) +
      frag(2, t(40, 236, '(b)', { s: 16, c: 'd' }) + fm(80, 236, 'cos θ = U · V / (‖U‖‖V‖)', { s: 18 }) +
        fm(80, 270, 'sin θ = √(1 − cos²θ)', { s: 18 }) + jt(80, 294, 'sin θ ≥ 0 for 0 ≤ θ ≤ π')) +
      frag(3, t(40, 346, '(c)', { s: 16, c: 'd' }) + fm(80, 346, 'area = 1/2 ‖U‖‖V‖ √(1 − (U · V)²/(‖U‖²‖V‖²))', { s: 16 }) +
        ans(90, 396, 'area = 1/2 √(‖U‖²‖V‖² − (U · V)²)', 18) + jt(90, 428, 'bring ‖U‖‖V‖ inside the root')) });

  // strike-through on a substring of a mono line
  const strikeSub = (x, y, s, str, sub, c = 'r', from = 0) => { const i = [...str].join('').indexOf(sub, from), k = len(str.slice(0, i)); return line(x + k * s * 0.6 - 2, y - s * 0.32, x + (k + len(sub)) * s * 0.6 + 2, y - s * 0.32, c, { sw: 2.5 }); };
  const L6a = '= u₁²v₁² + u₁²v₂² + u₂²v₁² + u₂²v₂²', L6b = '  − u₁²v₁² − 2u₁v₁u₂v₂ − u₂²v₂²';
  add({ s: 8, d: 30, ti: 'W: (d), a perfect square', b: '3.P6.W2, 3.P6.T',
    tech: 'The algebra types in on the left. The two cancelling pairs are struck through in red, one pair at a time. What remains regroups into a perfect square, and the final area lands in a green box. On the right, the triangle sits as half of its dashed gold parallelogram. Toolkit row "parallelogram area" glows.',
    mo: ['Write it out in entries.', 'Multiply out: u₁²v₁² and u₂²v₂² cancel.', "What's left is a perfect square.", 'area = 1/2|u₁v₂ − u₂v₁| = 1/2|det[U V]|; the triangle is half the parallelogram.', 'Banner: in plain words.'],
    vo: "Multiply out. Two terms cancel against the square of the dot product, and what's left is a perfect square. Its square root is the absolute value of u one v two minus u two v one. A triangle's area is half the absolute value of a two by two determinant.",
    why: 'The last step shows the determinant hiding inside the base-times-height formula.',
    svg: () => { const Mp = plane(680, 470, 40);
      return tag(6) + strip('(d) Show ‖U‖²‖V‖² − (U · V)² = (u₁v₂ − u₂v₁)².') + kit(KG, 0) +
        fm(40, 156, '(u₁² + u₂²)(v₁² + v₂²) − (u₁v₁ + u₂v₂)²', { s: 18 }) +
        frag(1, fm(40, 200, L6a, { s: 18 }) + fm(40, 232, L6b, { s: 18 }) + jt(40, 258, 'multiply out') +
          strikeSub(40, 200, 18, L6a, 'u₁²v₁²') + strikeSub(40, 232, 18, L6b, 'u₁²v₁²') + strikeSub(40, 200, 18, L6a, 'u₂²v₂²') + strikeSub(40, 232, 18, L6b, 'u₂²v₂²')) +
        frag(2, fm(40, 300, '= u₁²v₂² − 2u₁v₁u₂v₂ + u₂²v₁² = (u₁v₂ − u₂v₁)²', { s: 18 }) + jt(40, 324, 'a perfect square')) +
        frag(3, ans(50, 384, 'area = 1/2|u₁v₂ − u₂v₁| = 1/2|det[U V]|', 20) +
          sbox(Mp, [4.4, 0.6], [1.2, 2.6], 'l', { fo: 0.04, dash: 1, sw: 1.5 }) + poly(Mp, [[0, 0], [4.4, 0.6], [1.2, 2.6]], 'l', { fo: 0.3 }) +
          t(668, 420, 'the triangle is half\nthe parallelogram', { a: 'end', s: 13, c: 'd' })) +
        bn(4, "A triangle's area is half the absolute value of a 2 × 2 determinant."); } });

  /* ============ P7 · The area of a parallelogram ============ */
  add({ s: 9, d: 12, ti: 'Q: the area of a parallelogram', b: '3.P7.Q',
    tech: Q + ' The parallelogram is drawn on a small grid at the right of the card.',
    mo: QMO('The card: the four corners and the parallelogram.'),
    vo: 'Problem seven. Find the area of this parallelogram. Your turn. [4 s]',
    why: 'A quick use of problem six: recognise the edges, take one determinant.',
    svg: () => { const Mq = plane(640, 360, 52);
      return tag(7) + qcard('Find the area of the parallelogram with corners',
        fm(140, 230, '(0, 0), (1, 3), (2, 1), (3, 4)', { s: 24 }) +
        grid(Mq, -0.3, 3.6, -0.3, 4.4, { ticks: 1 }) + poly(Mq, [[0, 0], [1, 3], [3, 4], [2, 1]], 'b', { fo: 0.12 }) +
        [[0, 0], [1, 3], [2, 1], [3, 4]].map(p => dot(Mq, p, 'b', { r: 4.5 })).join('')) + pause('Your turn.'); } });

  const M7 = plane(640, 440, 66);
  add({ s: 9, d: 28, ti: 'W: two edges, one determinant', b: '3.P7.W, 3.P7.T',
    tech: 'The parallelogram on a grid at the right. U = (1, 3) and V = (2, 1) light up as its edges from 0; the fourth corner is their sum. When the determinant comes out negative the Signed Box turns red, and a teal arc from U to V shows the clockwise turn. Toolkit row "parallelogram area" glows.',
    mo: ['The four corners.', '(1, 3) + (2, 1) = (3, 4): it sits on U = (1, 3) and V = (2, 1).', 'det[U V] = 1·1 − 3·2 = −5. The box turns red.', 'area = |−5| = 5.', 'The minus sign: going from U to V turns clockwise.', 'Banner: in plain words.'],
    vo: "The fourth corner is the sum of the other two, so the parallelogram sits on one, three and two, one. Its area is the absolute value of their determinant: one minus six, so the area is five. The minus sign just says U to V turns clockwise. A parallelogram's area is the absolute value of the determinant of its two edges.",
    why: 'Finds the edges first, so the area is one 2 × 2 determinant; the sign is explained, not ignored.',
    svg: () => tag(7) + strip('Area of the parallelogram with corners (0, 0), (1, 3), (2, 1), (3, 4)?') + kit(KG, 0) +
      grid(M7, -0.3, 3.6, -0.3, 4.4, { ticks: 1 }) +
      fragOut(2, poly(M7, [[0, 0], [1, 3], [3, 4], [2, 1]], 'b', { fo: 0.1 })) + frag(2, poly(M7, [[0, 0], [1, 3], [3, 4], [2, 1]], 'r', { fo: 0.16 })) +
      [[0, 0], [1, 3], [2, 1], [3, 4]].map(p => dot(M7, p, 'b', { r: 4.5 })).join('') +
      frag(1, vec(M7, [0, 0], [1, 3], 'b', { l: 'U', lo: [-26, 0] }) + vec(M7, [0, 0], [2, 1], 'b', { l: 'V', lo: [8, 18] }) +
        fm(40, 170, '(1, 3) + (2, 1) = (3, 4)', { s: 18 }) + jt(40, 194, 'the fourth corner is the sum: the edges are U = (1, 3), V = (2, 1)')) +
      frag(2, fm(40, 250, 'det[U V] = 1·1 − 3·2 = −5', { s: 20, c: 'r' })) +
      frag(3, ans(50, 316, 'area = |−5| = 5', 24)) +
      frag(4, D.arc(M7, [0, 0], Math.atan2(3, 1), Math.atan2(1, 2), 58, 'c') + arr(...M7(0.8, 0.46), ...M7(0.93, 0.48), 'c', { sw: 2, h: 10 }) +
        jt(40, 372, 'negative: from U to V turns clockwise')) +
      bn(5, "A parallelogram's area is the absolute value of the determinant of its two edges.") });

  /* ============ P8 · Height above a line ============ */
  const d8 = (() => { const l = Math.hypot(1, 0.25); return [1 / l, 0.25 / l]; })(), n8 = [-d8[1], d8[0]];
  const ft = P => { const k = P[0] * d8[0] + P[1] * d8[1]; return [k * d8[0], k * d8[1]]; };
  const ht = P => P[0] * n8[0] + P[1] * n8[1];
  const base8 = (M, a, b) => seg(M, [a * d8[0], a * d8[1]], [b * d8[0], b * d8[1]], 'd', { sw: 2 }) + vec(M, [0, 0], [1.6 * d8[0], 1.6 * d8[1]], 'p', { l: 'V₁', lo: [-4, 22], sw: 2.5 }) + dot(M, [0, 0], 'p', { r: 4 });
  add({ s: 10, d: 22, ti: 'Q: height above a line', b: '3.P8.Q',
    tech: Q + ' A line through 0 and V₁, with V and W above it and dashed teal perpendiculars from each.',
    mo: QMO('The card: the line through V₁, the height s, and two things to illustrate.'),
    vo: 'Problem eight. For points on one side of a line through the origin, let s be the distance to that line. Draw a sketch that shows why scaling a point scales its distance, and why distances add. Try it. [4 s]',
    why: 'Height is the piece of area that varies with the second edge; this shows it is linear.',
    svg: () => { const Mq = plane(560, 330, 40), V = [1.4, 2.6], W = [4.2, 1.6];
      return tag(8) + qcard('Height above a line through 0',
        t(130, 160, 'V₁ ≠ 0. V and W are on the same side', { s: 17 }) + t(130, 184, 'of the line through 0 and V₁.', { s: 17 }) +
        t(130, 222, 's(V) = the distance from V to that line.', { s: 17, c: 'c' }) +
        t(130, 268, 'Use a sketch to illustrate:', { s: 17 }) +
        qrow(180, 310, '(a)', 's(cV) = c s(V)', { s: 19 }) + t(370, 310, 'for c ≥ 0', { s: 15, c: 'd' }) + qrow(180, 352, '(b)', 's(V + W) = s(V) + s(W)', { s: 19 }) +
        cap(130, 386, '(V₁, V and V₁, W are both positively oriented)', { s: 13 }) +
        base8(Mq, -0.4, 7.4) + vec(Mq, [0, 0], V, 'b', { l: 'V', lo: [-22, 0] }) + vec(Mq, [0, 0], W, 'b', { l: 'W', lo: [8, -6] }) +
        seg(Mq, V, ft(V), 'c', { dash: 1 }) + seg(Mq, W, ft(W), 'c', { dash: 1 })) + pause('Try it.'); } });

  add({ s: 10, d: 38, ti: 'W: similar triangles, stacked heights', b: '3.P8.W, 3.P8.T',
    tech: 'Two sketches side by side over the same kind of line. (a): 0, V and cV on one ray (c = 2); teal perpendiculars from V and cV, with right-angle marks; the two right triangles shade teal, one inside the other. (b): a dashed copy of W from V\'s tip to V + W; a dashed line through V parallel to the base; the perpendicular from V + W splits into s(V) below (teal) and s(W) above (lighter teal), with W\'s own perpendicular for comparison. Toolkit row "height" glows.',
    mo: ['The line through 0 and V₁, twice.', '(a) 0, V and cV on one line; drop the perpendiculars.', 'Two similar right triangles: the height grows by the factor c. ✓', '(b) A copy of W from the tip of V to V + W.', 'It rises s(W) more, on top of s(V): the heights add. ✓', 'Below the line, count distance as negative: s is linear everywhere.', 'Banner: in plain words.'],
    vo: "Scaling: zero, V and c V are on one line, and the perpendiculars make similar triangles, so the height grows by the factor c. Adding: put a copy of W at the tip of V. It climbs another s of W above the line, on top of the s of V you already had. Height above a line is linear, which is why area, and then volume, is linear in each edge.",
    why: 'Two pictures that illustrate the two linearity rules, which is all the question asks.',
    svg: () => {
      const Ma = plane(70, 410, 46), V = [1.6, 1.9], cV = [3.2, 3.8];
      const Mb = plane(470, 410, 46), Vb = [1.0, 2.0], Wb = [2.8, 1.4], S = [3.8, 3.4];
      const split = [S[0] - ht(Wb) * n8[0], S[1] - ht(Wb) * n8[1]];
      const lab = (M, P, s, c, dx = 10, dy = 0) => t(M(...P)[0] + dx, M(...P)[1] + dy, s, { s: 14, c, w: 700 });
      return tag(8) + strip('Illustrate: s(cV) = c s(V) for c ≥ 0, and s(V + W) = s(V) + s(W).') + kit(KG, 3) +
        t(40, 140, '(a)', { s: 16, c: 'd' }) + t(440, 140, '(b)', { s: 16, c: 'd' }) +
        base8(Ma, -0.4, 6.6) + seg(Ma, [0, 0], cV, 'b', { sw: 1.5, dash: 1 }) + dot(Ma, V, 'b', { l: 'V', lo: [-24, -4] }) + dot(Ma, cV, 'b', { l: 'cV', lo: [-30, -6] }) +
        base8(Mb, -0.4, 8) + vec(Mb, [0, 0], Vb, 'b', { l: 'V', lo: [-22, 0] }) + vec(Mb, [0, 0], Wb, 'b', { l: 'W', lo: [6, 16] }) +
        frag(1, seg(Ma, V, ft(V), 'c', { sw: 2.5 }) + seg(Ma, cV, ft(cV), 'c', { sw: 2.5 }) + rmark(Ma, ft(V), d8, n8, 8) + rmark(Ma, ft(cV), d8, n8, 8) +
          lab(Ma, [(V[0] + ft(V)[0]) / 2, (V[1] + ft(V)[1]) / 2], 's(V)', 'c') + lab(Ma, [(cV[0] + ft(cV)[0]) / 2, (cV[1] + ft(cV)[1]) / 2], 'c s(V)', 'c')) +
        frag(2, poly(Ma, [[0, 0], ft(cV), cV], 'c', { fo: 0.08, sw: 1 }) + poly(Ma, [[0, 0], ft(V), V], 'c', { fo: 0.2, sw: 1 }) +
          ans(50, 452, 's(cV) = c s(V)', 18) + check(230, 453)) +
        frag(3, vec(Mb, Vb, S, 'b', { dash: 1 }) + lab(Mb, [(Vb[0] + S[0]) / 2, (Vb[1] + S[1]) / 2], 'W', 'b', -14, -10) + dot(Mb, S, 'b', { l: 'V + W', lo: [10, -14] }) +
          seg(Mb, Vb.map((v, i) => v - 1.2 * d8[i]), Vb.map((v, i) => v + 4.2 * d8[i]), 'd', { dash: 1, sw: 1.2 })) +
        frag(4, seg(Mb, Vb, ft(Vb), 'c', { sw: 2.5 }) + lab(Mb, [(Vb[0] + ft(Vb)[0]) / 2, (Vb[1] + ft(Vb)[1]) / 2], 's(V)', 'c', 6, -12) +
          seg(Mb, split, ft(S), 'c', { sw: 3 }) + seg(Mb, S, split, '#9fe9f0', { sw: 3 }) + rmark(Mb, ft(S), d8, n8, 8) +
          lab(Mb, [(split[0] + ft(S)[0]) / 2, (split[1] + ft(S)[1]) / 2], 's(V)', 'c') + lab(Mb, [(S[0] + split[0]) / 2, (S[1] + split[1]) / 2], 's(W)', '#9fe9f0') +
          seg(Mb, Wb, ft(Wb), '#9fe9f0', { dash: 1, sw: 1.6 }) + ans(450, 452, 's(V + W) = s(V) + s(W)', 18) + check(710, 453)) +
        frag(5, t(800, 180, 'below the line,', { s: 14, c: 'd' }) + t(800, 200, 'count the distance', { s: 14, c: 'd' }) + t(800, 220, 'as negative: then s', { s: 14, c: 'd' }) +
          t(800, 240, 'is linear everywhere', { s: 14, c: 'd' })) +
        bn(6, 'Height above a line is linear, which is why area, and then volume, is linear in each edge.');
    } });

  /* ============ H · Toolkit: matrices ============ */
  add({ s: 11, d: 40, ti: 'Toolkit: matrices', b: '3.H',
    tech: 'A fresh slate card, lilac for the matrix rows, amber for the square-matrix fact, gold for the determinant row. Mono formulas, grey glosses. At the end it shrinks into the top-right corner as the mini toolkit for problems 9–13.',
    mo: ['The empty card: Matrices.', 'Linear functions are decided by the images of E₁, …, Eₙ.', 'Those images are the columns of a matrix; MV dots rows with V.', 'Products: rows times columns.', 'The square-matrix fact.', 'Nonzero det means independent columns.', 'The card shrinks to the top-right corner.'],
    vo: "This set is about matrices. A linear function is decided by where it sends the unit vectors, and those images are a matrix's columns. Multiplying a matrix by a vector dots each row with the vector, and multiplying two matrices dots rows with columns. For a square matrix, sending only zero to zero is the same as reaching every vector: call that the square-matrix fact. And a nonzero determinant means independent columns.",
    why: 'Everything problems 9–13 use, on one card.',
    svg: () => tkCard('Matrices', [
      ['linear F', 'v', ['F(cV) = cF(V)     F(V + W) = F(V) + F(W)'], 'from ℝⁿ to ℝᵏ: each one is F(V) = v₁M₁ + … + vₙMₙ, with Mⱼ = F(Eⱼ)'],
      ['matrix', 'v', ['M = [M₁ … Mₙ]      F(V) = MV'], 'entry i of MV is row i of M dotted with V'],
      ['product', 'v', ['(NM)ᵢⱼ = row i of N · column j of M'], 'rows times columns'],
      ['square matrices', 'a', ['MV = 0 only for V = 0  ⇔  every W is some MU'], 'the square-matrix fact: nothing nonzero is flattened exactly when everything is reached'],
      ['determinant', 'l', ['det M ≠ 0  ⇔  the columns of M are independent']],
    ], KH) });

  /* ============ P9 · Four products ============ */
  const colv = (x, y, a, o = {}) => mat(x, y, a.map(v => [v]), { cw: 40, rh: 32, s: 18, ...o });
  add({ s: 12, d: 18, ti: 'Q: four products', b: '3.P9.Q',
    tech: Q + ' X and Y are drawn as columns, A and B as bracketed 2 × 2 grids.',
    mo: QMO('The card: X, Y, A, B and four products.'),
    vo: 'Problem nine. Here are two vectors and two matrices. Work out A X, X dot Y, Y dot A X, and E i dot B E j. Your turn. [4 s]',
    why: 'Drill on the two kinds of product, with a picture hiding in (c).',
    svg: () => tag(9) + qcard('Evaluate the four products.',
      t(150, 196, 'X =', { s: 19 }) + colv(190, 160, ['1', '3']) + t(290, 196, 'Y =', { s: 19 }) + colv(330, 160, ['−3', '1']) +
      t(440, 196, 'A =', { s: 19 }) + mat(480, 160, [['0', '1'], ['−1', '0']], { cw: 42, rh: 32, s: 18, c: 'v' }) +
      t(620, 196, 'B =', { s: 19 }) + mat(660, 160, [['b₁₁', 'b₁₂'], ['b₂₁', 'b₂₂']], { cw: 52, rh: 32, s: 17, c: 'v' }) +
      qrow(190, 290, '(a)', 'AX', { s: 21 }) + qrow(340, 290, '(b)', 'X · Y', { s: 21 }) + qrow(520, 290, '(c)', 'Y · (AX)', { s: 21 }) +
      qrow(190, 346, '(d)', 'Eᵢ · BEⱼ', { s: 21 }) + t(330, 346, 'for i, j = 1, 2', { s: 17, c: 'd' })) + pause('Your turn.') });

  const M9 = plane(800, 320, 34);
  add({ s: 12, d: 44, ti: 'W: rows dotted with columns', b: '3.P9.W, 3.P9.T',
    tech: 'One line per part on the left, each ending in a green box. On the right a grid with X; at the last step AX and Y appear, with an amber quarter-turn arc from X to AX (clockwise) and a dashed one from X to Y (counterclockwise): AX and Y point in opposite directions. Toolkit row "MV: rows · V" glows.',
    mo: ['X, Y, A, B as given.', '(a) Rows of A dotted with X: (3, −1).', '(b) X · Y = −3 + 3 = 0.', '(c) Y · AX = −9 − 1 = −10.', '(d) BEⱼ is column j of B; dotting with Eᵢ picks its i-th entry: bᵢⱼ.', 'A turns X a quarter turn clockwise, Y is X turned the other way: opposite, so Y · AX = −‖X‖² = −10.', 'Banner: in plain words.'],
    vo: "A X dots each row of A with X: three, minus one. X dot Y is zero. Y dot A X is minus nine minus one: minus ten. That makes sense: A turns X a quarter turn one way, and Y is X turned the other way, so they point in opposite directions. And B times E j is the j-th column, so dotting with E i reads off the entry in row i, column j. E i dot B E j reads off the entry in row i, column j.",
    why: 'Mechanics first, then a picture that explains the −10.',
    svg: () => tag(9) + strip('X = (1, 3), Y = (−3, 1), A has rows (0, 1) and (−1, 0).  AX, X · Y, Y · AX, Eᵢ · BEⱼ?') + kit(KH, 1) +
      grid(M9, -3.6, 3.6, -1.6, 3.6, { ticks: 1 }) + vec(M9, [0, 0], [1, 3], 'b', { l: 'X', lo: [8, 0] }) +
      frag(1, wl(170, '(a)', 'AX = (0·1 + 1·3, −1·1 + 0·3) = ', '(3, −1)', { s: 17 })) +
      frag(2, wl(230, '(b)', 'X · Y = −3 + 3 = ', '0', { s: 17 })) +
      frag(3, wl(290, '(c)', 'Y · AX = (−3)(3) + (1)(−1) = ', '−10', { s: 17 })) +
      frag(4, wl(350, '(d)', 'Eᵢ · BEⱼ = entry i of column j of B = ', 'bᵢⱼ', { s: 17 })) +
      frag(5, vec(M9, [0, 0], [3, -1], 'v', { l: 'AX', lo: [6, 18] }) + vec(M9, [0, 0], [-3, 1], 'b', { l: 'Y', lo: [-8, -12] }) +
        D.arc(M9, [0, 0], Math.atan2(3, 1), Math.atan2(-1, 3), 44, 'a') + D.arc(M9, [0, 0], Math.atan2(3, 1), Math.atan2(1, -3), 30, 'a', { sw: 1.5 }) +
        t(40, 410, 'A turns X a quarter turn clockwise; Y is X turned the other way.', { s: 15, c: 'd' }) +
        fm(40, 438, 'Y and AX are opposite:  Y · AX = −‖X‖² = −10', { s: 16, c: 'c' }) + check(520, 439, 'g', 18)) +
      bn(6, 'Eᵢ · BEⱼ reads off the entry in row i, column j.') });

  /* ============ P10 · Combinations of columns are linear ============ */
  add({ s: 13, d: 14, ti: 'Q: combinations of columns are linear', b: '3.P10.Q',
    tech: Q + ' A lilac Linear Machine with the formula on its side.',
    mo: QMO('The card: F(V) = v₁M₁ + … + vₙMₙ and its machine.'),
    vo: "Problem ten. Show that taking a combination of fixed vectors, with V's entries as the coefficients, is a linear function. Try it. [4 s]",
    why: 'The other half of "matrices are linear functions".',
    svg: () => tag(10) + qcard('M₁, …, Mₙ are fixed vectors in ℝᵏ. Show that this is linear:',
      fm(485, 200, 'F(V) = v₁M₁ + v₂M₂ + … + vₙMₙ', { a: 'middle', s: 28 }) + machine(405, 250, { w: 160, h: 86, l: 'F', ls: 30 })) + pause('Try it.') });

  add({ s: 13, d: 24, ti: 'W: factor out, split and regroup', b: '3.P10.W, 3.P10.T',
    tech: 'The two tests type in as chains of equalities, the scaling number c in amber; a green ✓ ends each. The Linear Machine on the right gets two green pills. A grey caption: this F is MV. Toolkit row "linear F = columns" glows.',
    mo: ['The machine and the two tests.', 'Scaling: c comes out of every term. ✓', 'Adding: split each coefficient…', '…and regroup: F(V) + F(W). ✓', 'Linear; and F(V) = MV, with the Mⱼ as columns.', 'Banner: in plain words.'],
    vo: "Scale V, and the factor comes out of every term. Add two vectors, split each coefficient, and regroup. Every matrix gives a linear function, and every linear function is a matrix.",
    why: 'The two tests once more, now with vector coefficients.',
    svg: () => tag(10) + strip('Show that F(V) = v₁M₁ + … + vₙMₙ is linear (M₁, …, Mₙ fixed in ℝᵏ).') + kit(KH, 0) +
      machine(660, 330, { w: 150, h: 86, l: 'F', ls: 30 }) +
      frag(1, t(40, 165, 'scale', { s: 16, c: 'a', w: 700 }) + fm(110, 165, 'F({a|c}V) = ({a|c}v₁)M₁ + … + ({a|c}vₙ)Mₙ = {a|c}F(V)', { s: 17 }) + check(515, 166)) +
      frag(2, t(40, 225, 'add', { s: 16, c: 'b', w: 700 }) + fm(110, 225, 'F(V + W) = (v₁ + w₁)M₁ + … + (vₙ + wₙ)Mₙ', { s: 17 })) +
      frag(3, fm(110, 259, '         = (v₁M₁ + … + vₙMₙ) + (w₁M₁ + … + wₙMₙ)', { s: 17 }) + fm(110, 293, '         = F(V) + F(W)', { s: 17 }) + check(360, 294) + jt(380, 293, 'regroup')) +
      frag(4, ans(60, 360, 'linear', 24) + cap(60, 410, 'and F(V) = MV, with M₁, …, Mₙ as the columns of M', { s: 14 }) +
        pill(620, 440, 'scaling ✓', 'g', { s: 14 }) + pill(750, 440, 'adding ✓', 'g', { s: 14 })) +
      bn(5, 'Every matrix gives a linear function, and every linear function is a matrix.') });

  /* ============ P11 · Bilinear functions as X · AY ============ */
  add({ s: 14, d: 15, ti: 'Q: bilinear functions as X · AY', b: '3.P11.Q',
    tech: Q,
    mo: QMO('The card: three bilinear functions.'),
    vo: 'Problem eleven. Write each of these as X dotted with some matrix times Y. Your turn. [4 s]',
    why: 'Shows a matrix as the coefficient grid of a bilinear function.',
    svg: () => tag(11) + qcard('X, Y in ℝ². Find a matrix A for each, so that it equals X · (AY):',
      qrow(260, 190, '(a)', 'x₁y₁ + 2x₂y₂', { s: 24 }) + qrow(260, 260, '(b)', 'x₁y₂ − x₂y₁', { s: 24 }) + qrow(260, 330, '(c)', 'x₁(y₁ + 3y₂) + x₂(y₁ − y₂)', { s: 24 })) + pause('Your turn.') });

  const gmat = (x, y, rows, lab) => { const { w, h } = mat.size(rows, { cw: 44, rh: 34 }); return box(x - 12, y - 8, w + 24, h + 16, 'g', { fo: 0.08 }) + t(x - 30, y + h / 2 + 6, lab, { a: 'end', s: 16, c: 'd' }) + mat(x, y, rows, { cw: 44, rh: 34, s: 19 }); };
  add({ s: 14, d: 34, ti: 'W: read the coefficients into a grid', b: '3.P11.W, 3.P11.T',
    tech: 'X · (AY) multiplied out on the left. Then a 2 × 2 Coefficient Grid (lilac), with x₁, x₂ labelling its rows and y₁, y₂ its columns: the coefficient of xᵢyⱼ sits at row i, column j, and that grid is A. The three answers land as green-boxed matrices. Toolkit row "MV: rows · V" glows.',
    mo: ['Multiply out X · (AY).', 'The coefficient of xᵢyⱼ is aᵢⱼ: the coefficient grid is A.', '(a): 1, 0, 0, 2.', '(b): 0, 1, −1, 0, which is det[X Y].', '(c): 1, 3, 1, −1.', 'Banner: in plain words.'],
    vo: "Multiply out X dot A Y. The coefficient of x i times y j is exactly the entry a i j. So just read the coefficients into a grid. a gives one, zero, zero, two. b gives zero, one, minus one, zero. c gives one, three, one, minus one. Every bilinear function of two plane vectors is X dot A Y, and A holds its coefficients.",
    why: 'Reading coefficients into a grid replaces any solving.',
    svg: () => tag(11) + strip('A with X · (AY) = (a) x₁y₁ + 2x₂y₂  (b) x₁y₂ − x₂y₁  (c) x₁(y₁ + 3y₂) + x₂(y₁ − y₂)') + kit(KH, 1) +
      fm(40, 160, 'X · (AY) = x₁(a₁₁y₁ + a₁₂y₂) + x₂(a₂₁y₁ + a₂₂y₂)', { s: 18 }) +
      frag(1, mat(640, 190, [['a₁₁', 'a₁₂'], ['a₂₁', 'a₂₂']], { cw: 62, rh: 36, s: 18, c: 'v' }) +
        t(679, 182, 'y₁', { a: 'middle', s: 15, c: 'd' }) + t(741, 182, 'y₂', { a: 'middle', s: 15, c: 'd' }) +
        t(626, 220, 'x₁', { a: 'end', s: 15, c: 'd' }) + t(626, 256, 'x₂', { a: 'end', s: 15, c: 'd' }) +
        t(40, 214, 'the coefficient of xᵢyⱼ is aᵢⱼ:', { s: 17 }) + t(40, 240, 'read the coefficients into a grid, and that grid is A', { s: 17, c: 'v' })) +
      frag(2, gmat(110, 320, [['1', '0'], ['0', '2']], '(a)')) +
      frag(3, gmat(370, 320, [['0', '1'], ['−1', '0']], '(b)') + cap(360, 440, '(b) is det[X Y]', { s: 14 })) +
      frag(4, gmat(630, 320, [['1', '3'], ['1', '−1']], '(c)')) +
      bn(5, 'Every bilinear function of two plane vectors is X · AY, and A holds its coefficients.') });

  /* ============ P12 · Why matrices multiply that way ============ */
  add({ s: 15, d: 18, ti: 'Q: why matrices multiply that way', b: '3.P12.Q',
    tech: Q,
    mo: QMO('The card: N(MX) = (NM)X, with the rows-times-columns rule.'),
    vo: 'Problem twelve. Show that multiplying by M and then by N is the same as multiplying once by the product N M, with the product defined by dotting rows with columns. Try it. [4 s]',
    why: 'Explains the rows-times-columns rule instead of just using it.',
    svg: () => tag(12) + qcard('N is m × k, M is k × n, and X is in ℝⁿ. Show that',
      fm(485, 200, 'N(MX) = (NM)X', { a: 'middle', s: 34 }) +
      t(485, 262, 'where the i, j entry of NM is', { a: 'middle', s: 18 }) + fm(485, 306, 'nᵢ₁m₁ⱼ + … + nᵢₖmₖⱼ', { a: 'middle', s: 24 }) +
      cap(485, 344, 'row i of N dotted with column j of M', { a: 'middle' })) + pause('Try it.') });

  add({ s: 15, d: 44, ti: 'W: it comes down to one column', b: '3.P12.W, 3.P12.T',
    tech: 'On the right, two small lilac machines in a row (X → M → N) and, under them, one machine NM doing the same job. On the left, the chain of reasons, one line per beat; the key claim "column j of NM = N(column j of M)" lands in an amber box, then the entry-by-entry check ticks green. Toolkit row "NM: rows · columns" glows.',
    mo: ['First M, then N; or NM at once.', 'MX is a combination of M\'s columns, with X\'s entries as coefficients.', 'N is linear: N(MX) is the same combination of N times each column.', '(NM)X is the same combination of NM\'s columns.', 'So it is enough that column j of NM is N(column j of M).', 'Entry i of N(column j of M) is row i of N dotted with column j of M: the rule. ✓', 'Banner: in plain words.'],
    vo: "M X is a combination of M's columns, with X's entries as coefficients. N is linear, so N of that is the same combination of N times each column. The product N M X is the same combination of N M's columns. So it all comes down to one fact: column j of N M is N times column j of M. And entry by entry, that's exactly the rows-times-columns rule. Matrix multiplication is defined so that it composes linear functions: first M, then N.",
    why: 'Shows the definition of NM is forced by wanting N(MX) = (NM)X.',
    svg: () => tag(12) + strip('Show N(MX) = (NM)X, with (NM)ᵢⱼ = row i of N · column j of M.') + kit(KH, 2) +
      t(610, 170, 'X', { a: 'middle', s: 18, c: 'b', w: 700 }) + machine(650, 140, { w: 70, h: 52, l: 'M', ls: 22 }) + machine(770, 140, { w: 70, h: 52, l: 'N', ls: 22 }) +
      arr(620, 166, 632, 166, 'd', { sw: 2 }) + arr(738, 166, 752, 166, 'd', { sw: 2 }) + t(886, 172, 'N(MX)', { s: 15, c: 'b', w: 700 }) +
      t(610, 248, 'X', { a: 'middle', s: 18, c: 'b', w: 700 }) + machine(680, 222, { w: 130, h: 52, l: 'NM', ls: 22 }) + arr(620, 248, 662, 248, 'd', { sw: 2 }) + t(856, 254, '(NM)X', { s: 15, c: 'b', w: 700 }) +
      t(745, 208, '=  ?', { a: 'middle', s: 16, c: 'a', w: 700 }) +
      frag(1, fm(40, 156, 'MX = x₁(col 1 of M) + … + xₙ(col n of M)', { s: 16 }) + jt(40, 178, "a combination of M's columns")) +
      frag(2, fm(40, 214, 'N(MX) = x₁N(col 1 of M) + … + xₙN(col n of M)', { s: 16 }) + jt(40, 236, 'N is linear')) +
      frag(3, fm(40, 272, '(NM)X = x₁(col 1 of NM) + … + xₙ(col n of NM)', { s: 16 }) + jt(40, 294, "a combination of NM's columns")) +
      frag(4, box(30, 318, 520, 40, 'a', { fo: 0.1 }) + fm(44, 344, 'enough: col j of NM = N(col j of M)', { s: 18, c: 'a' })) +
      frag(5, fm(40, 396, 'entry i of N(col j of M) = nᵢ₁m₁ⱼ + … + nᵢₖmₖⱼ', { s: 16 }) + check(500, 397) +
        jt(40, 420, 'row i of N dotted with column j of M: the definition of (NM)ᵢⱼ')) +
      bn(6, 'Matrix multiplication is defined so that it composes linear functions: first M, then N.') });

  /* ============ P13 · det(AB) when det A = 0 ============ */
  add({ s: 16, d: 18, ti: 'Q: det(AB) when det A = 0', b: '3.P13.Q',
    tech: Q,
    mo: QMO('The card: det A = 0 and three things to show.'),
    vo: 'Problem thirteen. A has determinant zero. Show that A misses some vector entirely, that A B misses it too, and so A B has determinant zero. Your turn. [4 s]',
    why: 'Finishes the product rule for determinants in the case the usual argument skips.',
    svg: () => tag(13) + qcard('A and B are n × n, and det A = 0. Show that',
      t(140, 180, '(a)', { s: 17, c: 'd' }) + t(184, 180, 'there is a vector W with AV ≠ W for every V,', { s: 19 }) +
      t(140, 240, '(b)', { s: 17, c: 'd' }) + t(184, 240, 'there is a vector W with ABU ≠ W for every U,', { s: 19 }) +
      t(140, 300, '(c)', { s: 17, c: 'd' }) + fm(184, 300, 'det(AB) = 0.', { s: 21 }) +
      cap(184, 340, 'So det(AB) = det(A) det(B) holds when det A = 0 too.')) + pause('Your turn.') });

  const M13 = plane(830, 320, 28);
  add({ s: 16, d: 36, ti: 'W: (a) and (b), A flattens', b: '3.P13.W1',
    tech: 'On the right, a square grid; then A flattens it onto one red line through 0, and an amber W sits off the line, never reached. On the left, the chain of reasons, with "the square-matrix fact" named in amber (the toolkit row glows). Green ✓ after (a) and (b).',
    mo: ['det A = 0.', 'So A\'s columns are dependent: c₁A₁ + … + cₙAₙ = 0 with c ≠ 0, which says Ac = 0.', 'Something nonzero goes to 0, so by the square-matrix fact some W is never AV. ✓ A flattens space onto a line.', '(b) ABU = A(BU): A of anything is never W. ✓'],
    vo: "A zero determinant means dependent columns, and a dependence among the columns is a nonzero vector that A sends to zero. For a square matrix, that means A can't reach every vector: some W is missed. And A B U is A applied to something, so it misses that W too.",
    why: 'The picture of a flattening map makes "misses some W" obvious before the proof says it.',
    svg: () => tag(13) + strip('det A = 0.  (a) A misses some W.  (b) AB misses it too.  (c) det(AB) = 0.') + kit(KH, 3) +
      fragOut(2, grid(M13, -4, 4, -4, 4)) + frag(2, grid(M13, -4, 4, -4, 4, { nogrid: 1 }) + seg(M13, [-4, -2], [4, 2], 'r', { sw: 3 }) +
        t(M13(4, 2)[0] - 20, M13(4, 2)[1] - 12, 'all AV', { s: 14, c: 'r', w: 700, a: 'end' }) + dot(M13, [-1.5, 2.8], 'a', { r: 6, l: 'W', lo: [10, -6] }) +
        t(M13(-1.5, 2.8)[0] - 20, M13(-1.5, 2.8)[1] + 26, 'never AV', { s: 13, c: 'a', w: 700 })) +
      fm(40, 150, 'det A = 0', { s: 20, c: 'l' }) +
      frag(1, fm(40, 196, 'c₁A₁ + … + cₙAₙ = 0, with c ≠ 0', { s: 18 }) + jt(40, 220, 'dependent columns (det ≠ 0 ⇔ independent)') +
        fm(40, 252, 'that says  Ac = 0', { s: 18 })) +
      frag(2, t(40, 300, 'something nonzero goes to 0, so by', { s: 17 }) + t(40, 324, 'the square-matrix fact, not every W is AV', { s: 17, c: 'a' }) +
        ans(50, 366, '(a) some W is never AV', 18) + check(330, 367)) +
      frag(3, fm(40, 416, 'ABU = A(BU)', { s: 18 }) + jt(200, 416, 'A of anything is never W') + ans(50, 462, '(b) ABU ≠ W for every U', 18) + check(340, 463)) });

  add({ s: 16, d: 26, ti: 'W: (c), so det(AB) = 0', b: '3.P13.W2, 3.P13.T',
    tech: 'Three small panels on the right: a square grid → (B) → a slanted grid → (A) → a red line. On the left the square-matrix fact is used a second time, in the other direction, then the determinant row; the green box closes. Toolkit row "the square-matrix fact" glows.',
    mo: ['AB misses W.', 'By the square-matrix fact again, ABV = 0 for some V ≠ 0.', "So AB's columns are dependent.", 'det(AB) = 0 = det(A) det(B).', 'Banner: in plain words.'],
    vo: "Since A B misses a vector, it must send some nonzero vector to zero. So its columns are dependent, and its determinant is zero, which is zero times det B. A matrix that flattens space can't be unflattened by anything done before it.",
    why: 'The same fact, read backwards, finishes the job.',
    svg: () => {
      const pan = (x, inner) => box(x, 330, 110, 110, 'k', { fo: 0.1 }) + inner;
      const P1 = plane(575, 385, 12), P2 = plane(715, 385, 12), P3 = plane(855, 385, 12);
      return tag(13) + strip('(c) Show det(AB) = 0, given that AB misses some W.') + kit(KH, 3) +
        pan(520, grid(P1, -4, 4, -4, 4)) + pan(660, skew(P2, [1, 0.4], [0.3, 1], 4, 's', { clip: [660, 330, 110, 110] })) +
        pan(800, seg(P3, [-4, -2], [4, 2], 'r', { sw: 3 })) +
        arr(634, 385, 656, 385, 'v') + t(645, 372, 'B', { a: 'middle', s: 15, c: 'v', w: 700 }) + arr(774, 385, 796, 385, 'v') + t(785, 372, 'A', { a: 'middle', s: 15, c: 'v', w: 700 }) +
        t(745, 466, 'first B, then A: the result is still flat', { a: 'middle', s: 13, c: 'd' }) +
        fm(40, 156, 'AB misses W', { s: 20 }) +
        frag(1, fm(40, 204, 'ABV = 0 for some V ≠ 0', { s: 20 }) + jt(40, 228, 'the square-matrix fact, again', { c: 'a' })) +
        frag(2, t(40, 272, "so AB's columns are dependent", { s: 18 }) + jt(40, 296, 'det ≠ 0 ⇔ independent')) +
        frag(3, ans(50, 356, 'det(AB) = 0 = det(A) det(B)', 22)) +
        bn(4, "A matrix that flattens space can't be unflattened by anything done before it.");
    } });

  /* ============ I · Toolkit: lines, planes and the cross product ============ */
  add({ s: 17, d: 36, ti: 'Toolkit: lines, planes and the cross product', b: '3.I',
    tech: 'A fresh slate card in teal (measurement), with the 3 × 3 det row in gold and the flux row in blue. At the end it shrinks into the top-right corner as the mini toolkit for problems 14–20.',
    mo: ['The empty card: Lines, planes and the cross product.', 'A plane: a point and a normal, or a point plus combinations of two directions.', 'The cross product is defined by det[U V W] = U · (V × W).', 'Its formula; it is perpendicular to V and W, and W × V = −V × W.', 'The 3 × 3 det, expanded along the first column.', 'Flux: U · (V × W).', 'The card shrinks to the top-right corner.'],
    vo: "The last set is geometry in three dimensions. A plane is a point and a normal vector, or a point plus combinations of two directions. The cross product is defined by the determinant: it's the vector you dot with U to get det of U, V, W. It's perpendicular to both, and it flips sign when you swap them. And U dot V cross W is the flow of a fluid through a parallelogram.",
    why: 'Everything problems 14–20 use, on one card.',
    svg: () => tkCard('Lines, planes and the cross product', [
      ['plane', 'c', ['N · (X − U) = 0        X = U + sV₁ + tV₂'], 'through U with normal N; or U plus all combinations of two directions'],
      ['cross product', 'c', ['det[U V W] = U · (V × W)   for every U'], 'this defines V × W in ℝ³'],
      ['V × W', 'c', ['(v₂w₃ − v₃w₂, v₃w₁ − v₁w₃, v₁w₂ − v₂w₁)'], 'perpendicular to V and W;   W × V = −V × W'],
      ['3 × 3 det', 'l', ['u₁(v₂w₃ − v₃w₂) − u₂(v₁w₃ − v₃w₁) + u₃(v₁w₂ − v₂w₁)'], 'det[U V W], expanded along the first column'],
      ['flux', 'b', ['U · (V × W)'], 'fluid with velocity U crosses the parallelogram on V and W at this rate'],
    ], KI) });

  /* ============ P14 · Three planes ============ */
  add({ s: 18, d: 20, ti: 'Q: three planes', b: '3.P14.Q',
    tech: Q,
    mo: QMO('The card: three planes to write as ax + by + cz = d.'),
    vo: 'Problem fourteen. Find equations for three planes: one through the origin with a given normal, one through three points, and one through a point, parallel to a given plane. Try it. [4 s]',
    why: 'The point-and-normal recipe three times, with the cross product supplying a normal.',
    svg: () => tag(14) + qcard('Write each plane as ax + by + cz = d.',
      t(140, 180, '(a)', { s: 17, c: 'd' }) + t(184, 180, 'through the origin, with normal', { s: 19 }) + fm(490, 180, '(1, 0, 0)', { s: 21 }) +
      t(140, 250, '(b)', { s: 17, c: 'd' }) + t(184, 250, 'through', { s: 19 }) + fm(262, 250, '(0, 0, 0), (0, 1, 1), (−3, 0, 0)', { s: 21 }) +
      t(140, 320, '(c)', { s: 17, c: 'd' }) + t(184, 320, 'through', { s: 19 }) + fm(262, 320, '(1, 1, 1)', { s: 21 }) + t(390, 320, 'parallel to', { s: 19 }) + fm(496, 320, 'x − 3y + 5z = 60', { s: 21 })) + pause('Try it.') });

  add({ s: 18, d: 44, ti: 'W: one normal, one point', b: '3.P14.W, 3.P14.T',
    tech: 'Three blocks on the left, one per part, each with its normal in teal and its answer in a green box. In (b) the cross product types out entry by entry, and a grey check plugs in both points. Toolkit row "plane: point + normal" glows.',
    mo: ['Each plane: one normal and one point.', '(a) Dot with the normal: x = 0.', '(b) The normal is perpendicular to (0, 1, 1) and (−3, 0, 0): their cross product, (0, −3, 3).', '−3y + 3z = 0, that is y = z; both points check.', '(c) A parallel plane has the same normal, (1, −3, 5).', 'Plug in (1, 1, 1): x − 3y + 5z = 3.', 'Banner: in plain words.'],
    vo: "a: dot with the normal, and the plane is x equals zero. b: the normal has to be perpendicular to both points' vectors, so take their cross product: zero, minus three, three. That gives y equals z. c: a parallel plane has the same normal, so only the right side changes. Plug in one, one, one: it's three. A plane is one normal vector and one point.",
    why: 'Each part supplies the normal a different way: given, crossed, or copied.',
    svg: () => tag(14) + strip('(a) normal (1,0,0)  (b) 0, (0,1,1), (−3,0,0)  (c) (1,1,1), parallel to x − 3y + 5z = 60') + kit(KI, 0) +
      fm(40, 140, 'N · (X − U) = 0', { s: 18, c: 'c' }) + jt(230, 140, 'one normal N, one point U') +
      frag(1, wl(190, '(a)', '(1, 0, 0) · (x, y, z) = 0:  ', 'x = 0', { s: 18 })) +
      frag(2, t(38, 244, '(b)', { s: 16, c: 'd' }) + fm(80, 244, 'N = (0, 1, 1) × (−3, 0, 0) = (0, −3, 3)', { s: 18, c: 'c' }) +
        jt(80, 268, 'perpendicular to both: (1·0 − 1·0, 1·(−3) − 0·0, 0·0 − 1·(−3))')) +
      frag(3, ans(90, 306, '−3y + 3z = 0   (y = z)', 18) + jt(370, 306, 'check: (0, 1, 1): −3 + 3 = 0 ✓   (−3, 0, 0): 0 = 0 ✓')) +
      frag(4, t(38, 360, '(c)', { s: 16, c: 'd' }) + fm(80, 360, 'same normal (1, −3, 5):', { s: 18, c: 'c' }) +
        fm(80, 392, '(x − 1) − 3(y − 1) + 5(z − 1) = 0', { s: 18 })) +
      frag(5, ans(90, 440, 'x − 3y + 5z = 3', 20) + jt(320, 440, '1 − 3 + 5 = 3')) +
      bn(6, 'A plane is one normal vector and one point.') });

  /* ============ P15 · Points on a line through 0 ============ */
  add({ s: 19, d: 14, ti: 'Q: points on a line through 0', b: '3.P15.Q',
    tech: Q,
    mo: QMO('The card: the line and four candidates.'),
    vo: 'Problem fifteen. Which of these are on the line ten x one plus five x two equals zero? Your turn. [4 s]',
    why: 'The zero set of a linear function is closed under scaling and adding.',
    svg: () => tag(15) + qcard('Which of these are on the line 10x₁ + 5x₂ = 0?',
      qrow(220, 190, '(a)', '(0, 0)') + qrow(560, 190, '(b)', '(−1, 2)') +
      qrow(220, 270, '(c)', 'cX', {}) + t(290, 270, 'if X is on the line', { s: 18 }) + qrow(560, 270, '(d)', 'X + Y', {}) + t(650, 270, 'if X and Y are', { s: 18 })) + pause('Your turn.') });

  const M15 = plane(820, 310, 48);
  add({ s: 19, d: 28, ti: 'W: a linear function equal to zero', b: '3.P15.W, 3.P15.T',
    tech: 'On the right the line x₂ = −2x₁ in blue, with its normal (10, 5) drawn short in teal and a right-angle mark; (0, 0) and (−1, 2) land on it as dots. On the left one line per candidate, each with a green ✓, then the green box. Toolkit row "plane: point + normal" glows (a line is its one-dimension-down cousin).',
    mo: ['The left side is (10, 5) · X: a linear function.', '(a) 0 ✓   (b) −10 + 10 = 0 ✓', '(c) (10, 5) · cX = c · 0 = 0 ✓', '(d) (10, 5) · (X + Y) = 0 + 0 = 0 ✓', 'All four.', 'Banner: in plain words.'],
    vo: "The origin works, and so does minus one, two. For the other two: the left side is a linear function, dot with ten, five. Scaling a zero gives zero, and adding two zeros gives zero. Where a linear function is zero, you can scale and add and stay put.",
    why: 'Shows why (c) and (d) need no numbers at all.',
    svg: () => tag(15) + strip('Which are on 10x₁ + 5x₂ = 0?   (0, 0), (−1, 2), cX, X + Y   (X, Y on the line)') + kit(KI, 0) +
      grid(M15, -2.2, 2.6, -3, 3.4, { nogrid: 1 }) + seg(M15, [-1.6, 3.2], [1.4, -2.8], 'b', { sw: 2.5 }) +
      vec(M15, [0, 0], [1.0, 0.5], 'c', { l: '(10, 5)', lo: [6, -4], ls: 14 }) + rmark(M15, [0, 0], [1, 0.5], [-1, 2], 10) +
      fm(40, 160, '10x₁ + 5x₂ = (10, 5) · X', { s: 18 }) + jt(320, 160, 'a linear function') +
      frag(1, fm(80, 214, '(a) 0 = 0', { s: 18 }) + check(200, 215) + fm(260, 214, '(b) −10 + 10 = 0', { s: 18 }) + check(460, 215) +
        dot(M15, [0, 0], 'g', { r: 5 }) + dot(M15, [-1, 2], 'g', { l: '(−1, 2)', lo: [-74, -6], r: 6 })) +
      frag(2, fm(80, 266, '(c) (10, 5) · cX = c · 0 = 0', { s: 18 }) + check(420, 267)) +
      frag(3, fm(80, 318, '(d) (10, 5) · (X + Y) = 0 + 0 = 0', { s: 18 }) + check(480, 319)) +
      frag(4, ans(90, 380, 'all four', 24)) +
      bn(5, 'Where a linear function is zero, you can scale and add and stay put.') });

  /* ============ P16 · Points on a plane through 0 ============ */
  add({ s: 20, d: 13, ti: 'Q: points on a plane through 0', b: '3.P16.Q',
    tech: Q,
    mo: QMO('The card: the plane and five candidates.'),
    vo: 'Problem sixteen. The same question one dimension up: which of these are on this plane? Try it. [4 s]',
    why: 'Problem fifteen again, one dimension up.',
    svg: () => tag(16) + qcard('Which are on the plane 20x₁ + 10x₂ − 50x₃ = 0?',
      qrow(200, 180, '(a)', '(0, 0, 0)') + qrow(450, 180, '(b)', '(0, 5, 1)') + qrow(700, 180, '(c)', '(−1, 2, 0)') +
      qrow(200, 270, '(d)', 'cX', {}) + t(270, 270, 'if X is on it', { s: 18 }) + qrow(500, 270, '(e)', 'X + Y', {}) + t(590, 270, 'if X and Y are', { s: 18 })) + pause('Try it.') });

  add({ s: 20, d: 24, ti: 'W: check three, reason two', b: '3.P16.W, 3.P16.T',
    tech: 'Three numeric checks type in with green ✓s; then (d) and (e) tick together with a grey note pointing back to problem fifteen. Green box. Toolkit row "plane: point + normal" glows.',
    mo: ['The plane: (20, 10, −50) · X = 0.', '(a) 0 ✓  (b) 50 − 50 = 0 ✓  (c) −20 + 20 = 0 ✓', '(d), (e): the left side is linear again, as in problem fifteen ✓', 'All five.', 'Banner: in plain words.'],
    vo: "Check the numbers: zero, fifty minus fifty, minus twenty plus twenty. All zero. And the left side is linear again, so scaling and adding keep you on the plane. A plane through the origin is closed under scaling and adding.",
    why: 'Quick: three numbers, then the same reason as before.',
    svg: () => tag(16) + strip('Which are on 20x₁ + 10x₂ − 50x₃ = 0?  (0,0,0), (0,5,1), (−1,2,0), cX, X + Y') + kit(KI, 0) +
      fm(40, 160, '20x₁ + 10x₂ − 50x₃ = (20, 10, −50) · X', { s: 18 }) + jt(480, 160, 'linear, with normal (20, 10, −50)') +
      frag(1, [['(a)', '0 = 0'], ['(b)', '0 + 50 − 50 = 0'], ['(c)', '−20 + 20 − 0 = 0']].map(([l, s], i) =>
        t(40, 214 + i * 40, l, { s: 16, c: 'd' }) + fm(80, 214 + i * 40, s, { s: 18 }) + check(340, 215 + i * 40)).join('')) +
      frag(2, t(40, 350, '(d), (e)', { s: 16, c: 'd' }) + fm(110, 350, 'scaling and adding keep a zero at zero', { s: 18 }) + check(540, 351) + jt(110, 374, 'the same reason as in problem fifteen')) +
      frag(3, ans(60, 430, 'all five', 24)) +
      bn(4, 'A plane through the origin is closed under scaling and adding.') });

  /* ============ P17 · A plane from two directions ============ */
  const M17 = iso(780, 330, 44, { kx: 0.7, ky: 0.25 });
  add({ s: 21, d: 18, ti: 'Q: a plane from two directions', b: '3.P17.Q',
    tech: Q,
    mo: QMO('The card: U = 0, V₁, V₂ and three things to write out.'),
    vo: 'Problem seventeen. Start at the origin, and use these two directions. Write out the two lines, and the plane they span, in coordinates. Your turn. [4 s]',
    why: 'The other way to describe a plane, checked against problem fourteen.',
    svg: () => tag(17) + qcard('U = 0,  V₁ = (0, 1, 1),  V₂ = (−3, 0, 0).  In coordinates, write:',
      qrow(220, 190, '(a)', 'the line   X(s) = U + sV₁', { s: 22 }) + qrow(220, 260, '(b)', 'the line   X(t) = U + tV₂', { s: 22 }) +
      qrow(220, 330, '(c)', 'the plane  X(s, t) = U + sV₁ + tV₂', { s: 22 })) + pause('Your turn.') });

  add({ s: 21, d: 28, ti: 'W: multiply and add', b: '3.P17.W, 3.P17.T',
    tech: 'On the right, 3-D axes (an oblique view turned so the two directions separate): V₁ and V₂ as blue arrows, then the patch of the plane they span, shaded. The three answers land in green boxes; a teal check line links (c) to problem fourteen. Toolkit row "plane: point + normal" glows.',
    mo: ['U = 0, V₁ = (0, 1, 1), V₂ = (−3, 0, 0).', '(a) (0, s, s).', '(b) (−3t, 0, 0).', '(c) (−3t, s, s): the plane they span.', 'Every point has y = z: the plane −3y + 3z = 0 of problem fourteen. ✓', 'Banner: in plain words.'],
    vo: "Just multiply and add: zero, s, s for the first line, minus three t, zero, zero for the second, and minus three t, s, s for the plane. It's the same plane as in problem fourteen: every point has y equal to z. One plane, described two ways: as all combinations, or as the solutions of one equation.",
    why: 'Connects the two descriptions of a plane with one glance at the coordinates.',
    svg: () => tag(17) + strip('U = 0, V₁ = (0, 1, 1), V₂ = (−3, 0, 0).  X(s), X(t), X(s, t) in coordinates?') + kit(KI, 0) +
      axes3(M17, [2.5, 3, 3]) + frag(3, poly3(M17, [[0, 0, 0], [0, 2.2, 2.2], [-3, 2.2, 2.2], [-3, 0, 0]], 'b', { fo: 0.14 })) +
      vec3(M17, [0, 0, 0], [0, 1, 1], 'b', { l: 'V₁', lo: [6, -4] }) + vec3(M17, [0, 0, 0], [-3, 0, 0], 'b', { l: 'V₂', lo: [6, 16] }) +
      frag(1, wl(170, '(a)', 'X(s) = s(0, 1, 1) = ', '(0, s, s)', { s: 18 })) +
      frag(2, wl(230, '(b)', 'X(t) = t(−3, 0, 0) = ', '(−3t, 0, 0)', { s: 18 })) +
      frag(3, wl(290, '(c)', 'X(s, t) = sV₁ + tV₂ = ', '(−3t, s, s)', { s: 18 })) +
      frag(4, fm(40, 360, 'y = z at every point:  −3y + 3z = 0', { s: 17, c: 'c' }) + check(440, 361, 'g', 20) + jt(40, 384, 'the same plane as in problem fourteen')) +
      bn(5, 'One plane, described two ways: as all combinations, or as the solutions of one equation.') });

  /* ============ P18 · Where the cross product comes from ============ */
  add({ s: 22, d: 18, ti: 'Q: where the cross product comes from', b: '3.P18.Q',
    tech: Q,
    mo: QMO('The card: det[U V W] = au₁ + bu₂ + cu₃; then V × W.'),
    vo: 'Problem eighteen. Write det of U, V, W as a combination of U\'s entries. Then use the fact that it equals U dot V cross W, to read off the cross product. Try it. [4 s]',
    why: 'Derives the cross product formula from its definition.',
    svg: () => tag(18) + qcard('U, V, W are columns in ℝ³.',
      t(140, 170, '1.', { s: 17, c: 'd' }) + t(176, 170, 'Find a, b, c, made from V and W, with', { s: 19 }) + fm(485, 216, 'det[U V W] = au₁ + bu₂ + cu₃', { a: 'middle', s: 26 }) +
      t(140, 290, '2.', { s: 17, c: 'd' }) + t(176, 290, 'Compare with', { s: 19 }) + fm(310, 290, 'det[U V W] = U · (V × W)', { s: 21 }) +
      t(176, 326, 'to get a formula for V × W.', { s: 19 })) + pause('Try it.') });

  add({ s: 22, d: 38, ti: 'W: expand along U', b: '3.P18.W, 3.P18.T',
    tech: 'The 3 × 3 grid of entries with U\'s column highlighted amber. The expansion along that column types in; its three coefficients drop out as a, b, c, with the middle one\'s minus sign in red. Then E₁, E₂, E₃ are fed in to match entries, and the formula lands in a green box. Toolkit row "3 × 3 det" glows.',
    mo: ['The entries of U, V, W, with U\'s column marked.', 'Expand along U\'s column.', 'Read off a, b, c: three little 2 × 2 determinants of V and W; the middle one carries the minus sign.', '(a, b, c) · U = (V × W) · U for every U; take U = E₁, E₂, E₃.', 'V × W = (v₂w₃ − v₃w₂, v₃w₁ − v₁w₃, v₁w₂ − v₂w₁).', 'Banner: in plain words.'],
    vo: "Expand the determinant along U's column. Its coefficients are three little two by two determinants made from V and W, and the middle one comes with a minus sign. Since this equals U dot V cross W for every U, those three coefficients are the cross product. The cross product is the vector you dot with U to get det of U, V, W.",
    why: 'The formula is read off, not memorised.',
    svg: () => tag(18) + strip('det[U V W] = au₁ + bu₂ + cu₃: find a, b, c, then V × W.') + kit(KI, 3) +
      mat(40, 116, [['u₁', 'v₁', 'w₁'], ['u₂', 'v₂', 'w₂'], ['u₃', 'v₃', 'w₃']], { cw: 50, rh: 32, s: 18, hc: 0, hcol: 'a' }) +
      t(230, 160, 'three little 2 × 2 determinants', { s: 15, c: 'd' }) + t(230, 182, 'of V and W', { s: 15, c: 'd' }) +
      frag(1, fm(40, 262, 'det[U V W] = u₁(v₂w₃ − v₃w₂) − u₂(v₁w₃ − v₃w₁) + u₃(v₁w₂ − v₂w₁)', { s: 15 }) + jt(40, 286, "expand along U's column")) +
      frag(2, fm(40, 330, 'a = v₂w₃ − v₃w₂', { s: 17 }) + fm(240, 330, 'b = {r|v₃w₁ − v₁w₃}', { s: 17 }) + fm(440, 330, 'c = v₁w₂ − v₂w₁', { s: 17 }) +
        jt(240, 354, 'the minus sign, absorbed', { c: 'r' })) +
      frag(3, fm(40, 396, '(a, b, c) · U = (V × W) · U  for every U', { s: 17 }) + jt(470, 396, 'take U = E₁, E₂, E₃: entries match')) +
      frag(4, ans(50, 450, 'V × W = (v₂w₃ − v₃w₂, v₃w₁ − v₁w₃, v₁w₂ − v₂w₁)', 19)) +
      bn(5, 'The cross product is the vector you dot with U to get det[U V W].') });

  /* ============ P19 · The i, j, k table ============ */
  add({ s: 23, d: 18, ti: 'Q: the i, j, k table', b: '3.P19.Q',
    tech: Q,
    mo: QMO('The card: three products, two rules, three to work out.'),
    vo: 'Problem nineteen. Using just three products and two rules, work out these cross products. Your turn. [4 s]',
    why: 'Builds the cross product from a multiplication table instead of the formula.',
    svg: () => tag(19) + qcard('i = (1, 0, 0),  j = (0, 1, 0),  k = (0, 0, 1)',
      fm(485, 156, 'i × j = k    j × k = i    k × i = j', { a: 'middle', s: 20, c: 'c' }) +
      fm(485, 192, 'U × (V + W) = U × V + U × W     V × W = −W × V', { a: 'middle', s: 17 }) +
      qrow(220, 256, '(a)', '(1, 0, 0) × (0, 1, 0)', { s: 21 }) + qrow(220, 304, '(b)', 'j × (i + k)', { s: 21 }) +
      qrow(220, 352, '(c)', '(2i + 3k) × (ai + bj + ck)', { s: 21 })) + pause('Your turn.') });

  add({ s: 23, d: 42, ti: 'W: distribute, then use the table', b: '3.P19.W, 3.P19.T',
    tech: 'At the right, a small cycle i → j → k → i in teal: going round gives +, against it −. On the left, one block per part; in (c) the six terms collapse to four (i × i and k × k drop out), each replaced from the table, then collected. A teal check with the component formula closes it. Toolkit row "V × W formula" glows.',
    mo: ['The table as a cycle: round the cycle +, against it −.', '(a) i × j = k.', '(b) j × i + j × k = −k + i = (1, 0, −1).', '(c) V × V = −V × V, so V × V = 0: i × i = k × k = 0.', 'Multiply out: four terms remain.', 'Use the table and collect: (−3b, 3a − 2c, 2b).', 'Check with the component formula, V = (2, 0, 3), W = (a, b, c). ✓', 'Banner: in plain words.'],
    vo: "a is just i cross j: k. For b, distribute: j cross i is minus k, and j cross k is i. For c, a vector crossed with itself is zero, since it equals its own negative. The other four terms come from the table, two of them with a sign flip. Collect them: minus three b, three a minus two c, two b. Three products and two rules give the whole multiplication table.",
    why: 'Shows the table and the two rules are enough; the formula is only a check.',
    svg: () => {
      const cx = 890, cy = 220, r = 44;
      const pt = a => [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)];
      const cyc = [['i', 90], ['j', -30], ['k', 210]].map(([l, a]) => { const [x, y] = pt(a); return t(x, y + 6, l, { a: 'middle', s: 18, c: 'c', w: 800 }); }).join('') +
        [[75, -15], [-45, -165], [195, 105]].map(([a1, a2]) => { const [x1, y1] = pt(a1), [x2, y2] = pt(a2); return arr(x1, y1, x2, y2, 'c', { sw: 1.8, h: 8 }); }).join('');
      return tag(19) + strip('(a) (1,0,0) × (0,1,0)  (b) j × (i + k)  (c) (2i + 3k) × (ai + bj + ck)') + kit(KI, 2) +
        cyc + t(cx, 290, 'round: +   against: −', { a: 'middle', s: 13, c: 'd' }) +
        frag(1, wl(160, '(a)', '(1, 0, 0) × (0, 1, 0) = i × j = ', 'k', { s: 17 })) +
        frag(2, wl(206, '(b)', 'j × i + j × k = −k + i = ', '(1, 0, −1)', { s: 17 })) +
        frag(3, t(38, 252, '(c)', { s: 16, c: 'd' }) + fm(80, 252, 'V × V = −V × V, so V × V = 0', { s: 17 }) + jt(410, 252, 'i × i = k × k = 0')) +
        frag(4, fm(80, 292, '(2i + 3k) × (ai + bj + ck)', { s: 16 }) + fm(80, 318, '= 2b(i × j) + 2c(i × k) + 3a(k × i) + 3b(k × j)', { s: 16 })) +
        frag(5, fm(80, 344, '= 2bk − 2cj + 3aj − 3bi = ', { s: 16 }) + ans(352, 344, '(−3b, 3a − 2c, 2b)', 17)) +
        frag(6, fm(80, 396, 'check: (2, 0, 3) × (a, b, c) = (0·c − 3b, 3a − 2c, 2b − 0·a)', { s: 15, c: 'c' }) + check(690, 397, 'g', 18)) +
        bn(7, 'Three products and two rules give the whole multiplication table.');
    } });

  /* ============ P20 · Flow through a parallelogram ============ */
  add({ s: 24, d: 22, ti: 'Q: flow through a parallelogram', b: '3.P20.Q',
    tech: Q,
    mo: QMO('The card: three cases of U, V, W.'),
    vo: 'Last one, problem twenty. A fluid flows with velocity U through the parallelogram on V and W. Find the flow rate in three cases, and sketch the boxes. Try it. [4 s]',
    why: 'Puts cross product, dot product and signed volume together in one physical picture.',
    svg: () => tag(20) + qcard('Find the flow rate U · (V × W), and sketch the boxes.',
      cap(485, 140, 'fluid with velocity U crosses the parallelogram on V and W', { a: 'middle' }) +
      qrow(220, 200, '(a)', 'U = (2, 0, 0),  V = (0, 2, 0),  W = (0, 0, 7)', { s: 20 }) +
      qrow(220, 264, '(b)', 'U = (−2, 0, 0),  same V and W', { s: 20 }) +
      qrow(220, 328, '(c)', 'U = (2, 1, 0),  V = (1, 2, 0),  W = (7, 7, 7)', { s: 20 })) + pause('Try it.') });

  const M20 = iso(800, 440, 34);
  add({ s: 24, d: 36, ti: 'W: (a) and (b), a box either way', b: '3.P20.W1',
    tech: 'On the right, 3-D axes; the parallelogram on V and W (the x = 0 face) in teal. For (a) U points toward the viewer and the 2 × 2 × 7 box on U, V, W fills gold. For (b) U reverses: the gold box fades, a red box grows behind the face, and the fluid arrows point the other way. Toolkit row "flux" glows.',
    mo: ['V, W and the parallelogram they span.', '(a) V × W = (14, 0, 0).', 'U · (V × W) = 28: the volume of a 2 × 2 × 7 box, gold.', '(b) U reversed: −28. The box turns red, on the other side.', 'The same amount, crossing the other way.'],
    vo: "In a, V cross W is fourteen along x, and U dotted with it is twenty-eight: the volume of a two by two by seven box. In b, U points the other way, so the flow is minus twenty-eight: the same amount, crossing in the opposite direction.",
    why: 'The sign of a flux is the direction of crossing; the size is a volume.',
    svg: () => tag(20) + strip('(a) U = (2, 0, 0), V = (0, 2, 0), W = (0, 0, 7)    (b) U = (−2, 0, 0), same V, W') + kit(KI, 4) +
      axes3(M20, [3, 3.2, 8]) + poly3(M20, [[0, 0, 0], [0, 2, 0], [0, 2, 7], [0, 0, 7]], 'c', { fo: 0.16, sw: 2 }) +
      vec3(M20, [0, 0, 0], [0, 2, 0], 'b', { l: 'V', lo: [-4, 18] }) + vec3(M20, [0, 0, 0], [0, 0, 7], 'b', { l: 'W', lo: [-26, 10] }) +
      frag(1, wl(170, '(a)', 'V × W = (2·7 − 0, 0 − 0·7, 0 − 2·0) = ', '(14, 0, 0)', { s: 16 })) +
      fragOut(3, frag(2, box3(M20, [2, 0, 0], [0, 2, 0], [0, 0, 7], 'l', { fo: 0.12 }) + vec3(M20, [0, 1, 3.5], [2.2, 1, 3.5], 'c', { l: 'U', lo: [-24, 6] }))) +
      frag(2, fm(80, 224, 'U · (V × W) = 2 · 14 = ', { s: 18 }) + ans(80 + 23 * 18 * 0.6 + 8, 224, '28', 18) + jt(80, 250, 'the volume of a 2 × 2 × 7 box, positive: gold')) +
      frag(3, box3(M20, [-2, 0, 0], [0, 2, 0], [0, 0, 7], 'r', { fo: 0.12 }) + vec3(M20, [0, 1, 3.5], [-2.2, 1, 3.5], 'c', { l: 'U', lo: [6, -6] }) +
        wl(310, '(b)', 'U reversed:  U · (V × W) = ', '−28', { s: 18 })) +
      frag(4, jt(80, 340, 'the same amount of fluid, crossing the other way', { s: 14 }) + cap(80, 380, 'the box sits on the other side of the parallelogram: red', { s: 14 })) });

  const M20c = iso(700, 420, 40, { kx: 0.9, ky: 0.45 });
  add({ s: 24, d: 30, ti: 'W: (c), a slanted box', b: '3.P20.W2, 3.P20.T',
    tech: 'The cross product types out entry by entry, then the dot product, then the green box. On the right the slanted parallelepiped on U, V, W grows in gold (its det is positive), with the parallelogram on V and W shaded teal. Toolkit row "V × W formula" glows.',
    mo: ['(c) U = (2, 1, 0), V = (1, 2, 0), W = (7, 7, 7).', 'V × W = (2·7 − 0·7, 0·7 − 1·7, 1·7 − 2·7) = (14, −7, −7).', 'U · (V × W) = 28 − 7 + 0 = 21.', 'The slanted box on U, V, W: volume 21.', 'Banner: in plain words.'],
    vo: "In c, V cross W is fourteen, minus seven, minus seven. Dot with two, one, zero: twenty-eight minus seven. The flow rate is twenty-one. Flux is a signed volume: the box of fluid that crosses the parallelogram in one unit of time.",
    why: 'The general case: no right angles, same recipe.',
    svg: () => {
      const U = [2, 1, 0], V = [1, 2, 0], W = [7, 7, 7];
      return tag(20) + strip('(c) U = (2, 1, 0), V = (1, 2, 0), W = (7, 7, 7)') + kit(KI, 2) +
        fm(40, 150, 'U = (2, 1, 0)   V = (1, 2, 0)   W = (7, 7, 7)', { s: 17 }) +
        frag(1, fm(40, 200, 'V × W = (2·7 − 0·7, 0·7 − 1·7, 1·7 − 2·7)', { s: 17 }) + fm(40, 230, '      = (14, −7, −7)', { s: 17, c: 'c' })) +
        frag(2, fm(40, 284, 'U · (V × W) = 28 − 7 + 0 = ', { s: 18 }) + ans(40 + 27 * 18 * 0.6 + 8, 284, '21', 20)) +
        frag(3, axes3(M20c, [2.5, 3, 7.5]) + poly3(M20c, [[0, 0, 0], V, add3(V, W), W], 'c', { fo: 0.2 }) + box3(M20c, U, V, W, 'l', { fo: 0.08 }) +
          vec3(M20c, [0, 0, 0], U, 'b', { l: 'U', lo: [-22, 14] }) + vec3(M20c, [0, 0, 0], V, 'b', { l: 'V', lo: [4, 18] }) + vec3(M20c, [0, 0, 0], W, 'b', { l: 'W', lo: [-28, 0] }) +
          jt(40, 340, 'the slanted box on U, V, W has volume 21: gold, since it is positive')) +
        bn(4, 'Flux is a signed volume: the box of fluid that crosses the parallelogram in one unit of time.');
    } });

  /* ============ S1 · Outro ============ */
  add({ s: 25, d: 20, ti: 'Twenty answers', b: '3.S1',
    tech: 'The twenty green answer boxes, each shrunk to a small tile with its problem number and a ✓, fill a 4 × 5 grid in order (about 0.15 s apart), tinted by set: gold for the determinant, gold-outlined for volume, lilac for matrices, teal for geometry. Then they fade back and the title card comes up, with the countdown ring as its logo, and holds ~1.5 s.',
    mo: ['The frame clears.', 'Twenty ticks fill a 4 × 5 grid.', 'Title: Pause and Plot: Volumes and Matrices, with the ring as its logo.'],
    vo: "That's all twenty. If one tripped you up, go back to its four seconds and try it again before you watch the answer.",
    why: 'Closes the loop on the promise, and invites a second try.',
    svg: () => frag(1, [...Array(20)].map((_, k) => { const x = 235 + (k % 5) * 110, y = 60 + Math.floor(k / 5) * 60;
      const c = k < 5 ? 'l' : k < 8 ? 'a' : k < 13 ? 'v' : 'c';
      return box(x, y, 90, 46, c, { fo: 0.08 }) + t(x + 30, y + 30, String(k + 1), { a: 'middle', s: 18, w: 700 }) + check(x + 64, y + 31, 'g', 20); }).join('')) +
      frag(2, ring(500, 380, 4, { r: 30 }) + t(500, 470, 'Pause and Plot', { a: 'middle', s: 44, w: 800 }) + t(500, 506, 'Volumes and Matrices', { a: 'middle', s: 22, c: 'l', w: 700 })) });

  let acc = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = acc; acc += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: acc };
})(typeof window !== 'undefined' ? window : globalThis);
