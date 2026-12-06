/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen · b: outline beat ids
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions its source text. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, fm, box, pill, arr, line, frag, fragOut, check, cross, ring, plane, grid, vec, dot, poly, seg, rmark,
    iso, axes3, poly3, seg3, cells, machine, banner } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Intro', fam: 'in' },
    { id: 'C', name: 'Toolkit: functions of two vectors', fam: 'tk' },
    { id: 'P1', name: 'Linear in one slot', fam: 'li' },
    { id: 'P2', name: 'Sort four variables into two vectors', fam: 'li' },
    { id: 'D', name: 'Toolkit: vectors in ℝⁿ', fam: 'tk' },
    { id: 'P3', name: 'The rules, n times over', fam: 've' },
    { id: 'P4', name: 'A staircase reaches everything', fam: 've' },
    { id: 'P5', name: 'A staircase in ℝ⁴', fam: 've' },
    { id: 'P6', name: 'Five equations, two unknowns', fam: 've' },
    { id: 'P7', name: 'Linear functions on ℝⁿ', fam: 'li' },
    { id: 'P8', name: 'Spot the dependence', fam: 've' },
    { id: 'P9', name: 'Bilinear? Symmetric?', fam: 'li' },
    { id: 'P10', name: 'Which are symmetric?', fam: 'li' },
    { id: 'E', name: 'Toolkit: length and angle in ℝⁿ', fam: 'tk' },
    { id: 'P11', name: 'The dot product in ℝⁿ', fam: 'me' },
    { id: 'P12', name: 'Perpendicular to three vectors', fam: 'me' },
    { id: 'P13', name: 'Orthogonal or not', fam: 'me' },
    { id: 'P14', name: 'One identity, n times', fam: 'me' },
    { id: 'P15', name: 'The far corner of a cube', fam: 'me' },
    { id: 'P16', name: 'Two perpendicular directions', fam: 'me' },
    { id: 'P17', name: 'An icosahedron in a cube', fam: 'me' },
    { id: 'P18', name: 'The reverse triangle inequality', fam: 'me' },
    { id: 'S1', name: 'Outro', fam: 'in' },
  ];

  /* ---------- the frame template (as in part 1) ---------- */
  const N = 18;
  const len = s => [...String(s)].length;
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const jt = (x, y, s, o = {}) => t(x, y, s, { s: 13, c: 'd', ...o });
  const tag = k => pill(24, 14, `Problem ${k} of ${N}`, 'a', { s: 14, h: 30 });
  const qcard = (prompt, body, h = 334) => box(90, 66, 790, h, 's', { fo: 0.07 }) + t(485, 108, prompt, { a: 'middle', s: 20, w: 600 }) + body;
  const pause = (cue, f = 1) => frag(f, ring(930, 62, 4, { l: 'pause · 4 s' }) + t(485, 466, cue, { a: 'middle', s: 20, c: 'a', w: 700 }));
  const qrow = (x, y, lab, s, o = {}) => t(x - 44, y, lab, { s: 17, c: 'd' }) + fm(x, y, s, { s: 22, ...o });
  const strip = text => box(24, 56, 760, 40, 's', { fo: 0.07 }) + t(40, 82, text, { s: 14, m: 1, c: 'p' });
  const KC = ['bilinear', 'the four products', 'combinations'];
  const KD = ['ℝⁿ', 'independence', 'too many', 'just enough', 'linear functions', 'bilinear · symmetric'];
  const KE = ['norm · dot product', 'orthogonal', 'Cauchy–Schwarz', 'triangle inequality', 'angle'];
  const kit = (rows, hi) => box(800, 10, 176, 26 + rows.length * 16, 'k', { fo: 0.25 }) + t(812, 27, 'toolkit', { s: 11, c: 'd', w: 700 }) +
    rows.map((r, i) => i === hi ? `<circle cx="815" cy="${41 + i * 16}" r="3" fill="${D.col('a')}"/>` + t(824, 45 + i * 16, r, { s: 11, c: 'a', w: 700 })
      : t(824, 45 + i * 16, r, { s: 11, c: 'd' })).join('');
  const ans = (x, y, s, size = 20, o = {}) => box(x - 10, y - size * 0.95, len(s) * size * 0.6 + 20, size * 1.4, 'g', { fo: 0.1 }) + fm(x, y, s, { s: size, c: o.c || 'i' });
  const bn = (f, text) => frag(f, banner(text));
  // a toolkit card: rows [label, colour, formula, sub], the shrink as the last fragment
  const toolkit = (title, rows, kitRows, y0, dy, capY) => t(500, 48, title, { a: 'middle', s: 26, w: 800 }) + box(60, 70, 880, capY - 82, 'k', { fo: 0.04 }) +
    rows.map(([lab, c, f, sub], i) => { const y = y0 + i * dy; return frag(i + 1, t(90, y, lab, { s: 17, c, w: 700 }) + fm(270, y, f, { s: 17 }) + t(270, y + 24, sub, { s: 14, c: 'd' })); }).join('') +
    frag(rows.length + 1, kit(kitRows, -1) + t(940, capY + 22, 'then the card shrinks to the top-right corner', { a: 'end', s: 13, c: 'a' }));
  // a 3 x 3 coefficient grid: row j, column k holds the coefficient of uⱼvₖ; hi: { 'j,k': colour }
  const cgrid = (x, y, rows, o = {}) => {
    const w = 44, h = 38, gp = 4;
    let s = o.nodiag ? '' : line(x + 4, y + 4, x + 3 * w + 2 * gp - 4, y + 3 * h + 2 * gp - 4, 'v', { sw: 1.4, dash: 1, op: 0.45 });
    rows.forEach((r, i) => r.forEach((v, j) => {
      const cx = x + j * (w + gp), cy = y + i * (h + gp), hc = (o.hi && o.hi[i + ',' + j]) || 's';
      s += box(cx, cy, w, h, hc, { fo: hc === 's' ? 0.04 : 0.2, rx: 5, sw: hc === 's' ? 1.2 : 2.5 }) +
        t(cx + w / 2, cy + h / 2 + 6, v, { a: 'middle', s: 16, m: 1, c: v === '·' ? '#4a505c' : 'i', w: 600 });
    }));
    return s;
  };

  const F = [];
  const add = f => F.push(f);
  const Q = 'Template Q frame: problem tag, question card, then the pause: the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  const QMO = (card) => [card, 'Your turn: the ring counts 4, 3, 2, 1.'];

  /* ============ S0 · Intro ============ */
  add({ s: 0, d: 20, ti: 'How this works', b: '2.S0',
    tech: 'Title and subtitle type in. The four boxes of the strip pop in left to right with their arrows. The ring then runs one quick demo count (about 0.4 s per number, not the real 4 s).',
    mo: ['Title: Pause and Plot: Any Number of Dimensions.', 'The strip: the question → 4 s to try → the answer → in plain words.', 'The ring demonstrates one quick count: 4, 3, 2, 1.'],
    vo: "Eighteen problems on functions of two vectors, and on vectors with any number of entries. As always: I'll read the question, you get four seconds to pause and try it, then we work it out.",
    why: 'Sets the rhythm of the whole video once, so every later pause is expected.',
    svg: () => t(500, 130, 'Pause and Plot', { a: 'middle', s: 54, w: 800 }) + t(500, 178, 'Any Number of Dimensions', { a: 'middle', s: 28, c: 'b', w: 700 }) +
      t(500, 212, 'eighteen worked problems on bilinear functions, vectors in ℝⁿ, length and angle', { a: 'middle', s: 17, c: 'd' }) +
      frag(1, [['the question', 's'], ['4 s to try', 'a'], ['the answer', 'g'], ['in plain words', 'p']].map(([l, c], i) =>
        box(70 + i * 230, 260, 170, 70, c, { fo: 0.1, l, ls: 17 }) + (i < 3 ? arr(246 + i * 230, 295, 294 + i * 230, 295, 'd') : '')).join('')) +
      frag(2, ring(500, 420, 4, { l: 'pause the video now' })) });

  /* ============ C · Toolkit: functions of two vectors ============ */
  add({ s: 1, d: 25, ti: 'Toolkit: functions of two vectors', b: '2.C',
    tech: 'A slate card builds row by row, one row per sentence of the VO, in lilac (functions). A small two-slot Linear Machine labelled b sits at the right of the first row. Coefficients in amber. At the end the card shrinks into the top-right corner as the mini toolkit for problems 1–2; there, the row in use glows amber.',
    mo: ['The empty card: Functions of two vectors.', 'Bilinear: linear in each vector while the other is held fixed.', 'On the plane, every one is a combination of the four products uⱼvₖ.', 'A combination of bilinear functions is bilinear.', 'The card shrinks to the top-right corner.'],
    vo: "This set needs one idea. A function of two vectors is bilinear when it's linear in each one while the other is held still. On the plane, every such function is a combination of the four products u j times v k.",
    why: 'The video is standalone: every fact problems 1–2 use is on this card.',
    svg: () => toolkit('Functions of two vectors', [
      ['bilinear', 'v', 'b({a|c}U, V) = {a|c}b(U, V)    b(U + W, V) = b(U, V) + b(W, V)', 'linear in U with V held fixed, and linear in V with U held fixed'],
      ['four products', 'v', 'b(U, V) = {a|e}u₁v₁ + {a|f}u₁v₂ + {a|g}u₂v₁ + {a|h}u₂v₂', 'every bilinear function on the plane has this form'],
      ['combinations', 'a', 'b, b′ bilinear  ⇒  {a|p}b + {a|q}b′ bilinear', 'a combination of bilinear functions is bilinear'],
    ], KC, 140, 110, 450) + frag(1, machine(810, 170, { two: 1, w: 90, h: 60, l: 'b', ls: 24, it: 1 })) });

  /* ============ P1 · Linear in one slot ============ */
  add({ s: 2, d: 14, ti: 'Q: linear in one slot', b: '2.P1.Q',
    tech: Q + ' A two-slot Linear Machine sits under the formula, its V slot outlined amber with a small "fixed" label.',
    mo: QMO('The card: b(U, V) = u₁v₁, with V held fixed.'),
    vo: 'Problem one. Show that u one times v one is linear in U, if you hold V still. Pause the video and try it. [4 s]',
    why: 'The definition of bilinear, tested on the simplest product.',
    svg: () => tag(1) + qcard('Hold V fixed. Show that this is linear in U:',
      fm(485, 190, 'b(U, V) = u₁v₁', { a: 'middle', s: 34 }) + machine(410, 240, { two: 1, w: 150, h: 96, l: 'u₁v₁', ls: 24, lm: 1 }) +
      t(380, 276, 'U', { a: 'end', s: 18, c: 'b', w: 700 }) + box(382, 296, 30, 26, 'a', { fo: 0.15, rx: 5 }) + t(370, 315, 'V fixed', { a: 'end', s: 16, c: 'a', w: 700 })) +
      pause('Pause the video and try it.') });

  add({ s: 2, d: 26, ti: 'W: v₁ is just a number', b: '2.P1.W, 2.P1.T',
    tech: 'The two-slot machine on the right, V\'s slot outlined amber ("fixed"). The two tests type in as chains of equalities on the left, with the scaling number c in amber and a green ✓ at the end of each. Two green pills land under the machine. Toolkit row "bilinear" glows.',
    mo: ['The machine, with V\'s slot locked: v₁ is a constant.', 'Adding: b(U + W, V) splits in two. ✓', 'Scaling: c comes straight out. ✓', 'Linear in U: both tests pass.', 'Banner: in plain words.'],
    vo: 'With V fixed, v one is just a number. So this is u one times a constant, and both linearity tests pass. Hold V still, and u one v one is u one times a constant, which is linear.',
    why: 'Shows "linear in one slot" as ordinary linearity with a constant factor.',
    svg: () => tag(1) + strip('Show that b(U, V) = u₁v₁ is linear in U when V is held fixed.') + kit(KC, 0) +
      machine(720, 220, { two: 1, w: 160, h: 100, l: 'u₁v₁', ls: 24, lm: 1 }) + t(690, 258, 'U', { a: 'end', s: 18, c: 'b', w: 700 }) +
      box(692, 280, 30, 26, 'a', { fo: 0.15, rx: 5 }) + t(690, 344, 'V fixed', { a: 'middle', s: 15, c: 'a', w: 700 }) +
      t(40, 150, 'with V fixed, v₁ is a constant', { s: 18 }) +
      frag(1, t(40, 210, 'add', { s: 16, c: 'b', w: 700 }) + fm(100, 210, 'b(U + W, V) = (u₁ + w₁)v₁', { s: 18 }) +
        fm(100, 242, '            = u₁v₁ + w₁v₁ = b(U, V) + b(W, V)', { s: 18 }) + check(610, 243)) +
      frag(2, t(40, 300, 'scale', { s: 16, c: 'a', w: 700 }) + fm(100, 300, 'b({a|c}U, V) = ({a|c}u₁)v₁ = {a|c}(u₁v₁) = {a|c}b(U, V)', { s: 18 }) + check(610, 301)) +
      frag(3, ans(60, 380, 'linear in U', 24) + pill(700, 360, 'adding ✓', 'g', { s: 14 }) + pill(820, 360, 'scaling ✓', 'g', { s: 14 })) +
      bn(4, 'Hold V still, and u₁v₁ is u₁ times a constant, which is linear.') });

  /* ============ P2 · Sort four variables into two vectors ============ */
  add({ s: 3, d: 16, ti: 'Q: sort four variables', b: '2.P2.Q',
    tech: Q,
    mo: QMO('The card: f(p, q, r, s) = qr + 3rp − sp.'),
    vo: "Problem two. Here's a function of four numbers. Split them into two vectors of two, so the function becomes bilinear. Your turn. [4 s]",
    why: 'Reading the definition backwards: which split makes every term a U-entry times a V-entry?',
    svg: () => tag(2) + qcard('Sort p, q, r, s into two vectors U and V.',
      fm(485, 200, 'f(p, q, r, s) = qr + 3rp − sp', { a: 'middle', s: 32 }) +
      t(485, 270, 'Put two of the variables in a vector U and the other two in V,', { a: 'middle', s: 19 }) +
      t(485, 300, 'so that f is a bilinear function b(U, V).', { a: 'middle', s: 19 })) + pause('Your turn.') });

  const G2 = { q: [640, 190], r: [840, 190], p: [640, 360], s: [840, 360] };
  const node = (k, c) => { const [x, y] = G2[k]; return `<circle cx="${x}" cy="${y}" r="24" fill="${D.col(c)}" fill-opacity="${c === 's' ? 0.08 : 0.25}" stroke="${D.col(c)}" stroke-width="2.5"/>` + t(x, y + 7, k, { a: 'middle', s: 22, m: 1, w: 700, c: c === 's' ? 'i' : c }); };
  const edge = (a, b, l, lo) => { const [x1, y1] = G2[a], [x2, y2] = G2[b], L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
    return line(x1 + 26 * ux, y1 + 26 * uy, x2 - 26 * ux, y2 - 26 * uy, 'p', { sw: 2.5 }) + t((x1 + x2) / 2 + lo[0], (y1 + y2) / 2 + lo[1], l, { a: 'middle', s: 16, m: 1, c: 'p', w: 600 }); };
  add({ s: 3, d: 40, ti: 'W: split every term', b: '2.P2.W, 2.P2.T',
    tech: 'On the right, the four letters as slate circles. One grey edge appears per term (q–r, r–p, s–p), labelled with the term. Then the circles colour in with two colours so that no edge joins two of one colour: q and p blue (U), r and s lilac (V). The working types on the left. Toolkit row "the four products" glows.',
    mo: ['f, and the rule: each term is one entry of U times one entry of V.', 'One edge per term: q–r, r–p, s–p. The two ends of an edge must split.', 'Two colours, no edge inside a colour: {q, p} and {r, s}.', 'U = (q, p), V = (r, s), and f = u₁v₁ + 3u₂v₁ − u₂v₂.', 'Caption: U = (r, s), V = (q, p) works too.', 'Banner: in plain words.'],
    vo: "Each term has to be one number from U times one from V. So q and r must be split up, and so must r and p, and s and p. That forces q and p together, and r and s together. With U as q, p and V as r, s, the function is u one v one, plus three u two v one, minus u two v two. Each product needs one factor from each vector, and that decides the sorting.",
    why: 'Turns the sorting into a picture: a two-colouring of the "appear together" graph.',
    svg: () => tag(2) + strip('f(p, q, r, s) = qr + 3rp − sp. Sort the variables into U and V so f is bilinear.') + kit(KC, 1) +
      ['q', 'r', 'p', 's'].map(k => node(k, 's')).join('') +
      fm(40, 160, 'f = qr + 3rp − sp', { s: 22 }) + jt(40, 188, 'bilinear: each term is one entry of U times one entry of V') +
      frag(1, edge('q', 'r', 'qr', [0, -12]) + edge('r', 'p', '3rp', [40, 28]) + edge('s', 'p', 'sp', [0, 26]) +
        t(40, 240, 'so the two letters of each term', { s: 17 }) + t(40, 264, 'go to different vectors', { s: 17 })) +
      frag(2, node('q', 'b') + node('p', 'b') + node('r', 'v') + node('s', 'v') +
        t(592, 280, 'U', { a: 'middle', s: 18, c: 'b', w: 800 }) + t(888, 280, 'V', { a: 'middle', s: 18, c: 'v', w: 800 }) +
        fm(40, 314, '{b|q}, {b|p} together;  {v|r}, {v|s} together', { s: 18 })) +
      frag(3, ans(50, 372, 'U = (q, p),  V = (r, s)', 22) + fm(40, 418, 'f = u₁v₁ + 3u₂v₁ − u₂v₂', { s: 20 })) +
      frag(4, cap(40, 462, 'U = (r, s), V = (q, p) works too')) +
      bn(5, 'Each product needs one factor from each vector, and that decides the sorting.') });

  /* ============ D · Toolkit: vectors in ℝⁿ ============ */
  add({ s: 4, d: 30, ti: 'Toolkit: vectors in ℝⁿ', b: '2.D',
    tech: 'A fresh slate card replaces the first toolkit and builds row by row: vectors in blue, coefficients in amber, "too many" in red (dependence), the function rows in lilac. At the end it shrinks into the top-right corner as the mini toolkit for problems 3–10.',
    mo: ['The empty card: Vectors in ℝⁿ.', 'ℝⁿ: lists of n numbers, scaled and added entry by entry.', 'Combinations and independence.', 'Too many: n + 1 vectors in ℝⁿ are dependent.', 'Just enough: n independent vectors reach every vector, in one way.', 'Linear functions are the combinations of the entries.', 'Bilinear functions are combinations of products; symmetric and antisymmetric.', 'The card shrinks to the top-right corner.'],
    vo: "Now vectors get longer: n entries, added and scaled entry by entry. Independence means the same thing. More than n vectors in n dimensions are always dependent, and n independent ones reach everything. Linear functions are combinations of the entries. Bilinear ones are combinations of products, and they can be symmetric, or flip sign when you swap the inputs.",
    why: 'Everything problems 3–10 use, on one card.',
    svg: () => toolkit('Vectors in ℝⁿ', [
      ['ℝⁿ', 'b', 'U = (u₁, …, uₙ)    {a|c}U, U + V entry by entry', 'the same rules as in the plane'],
      ['independence', 'a', '{a|c₁}U₁ + … + {a|cₖ}Uₖ = 0  only when every {a|cᵢ} = 0', 'otherwise the vectors are dependent'],
      ['too many', 'r', 'n + 1 vectors in ℝⁿ are always dependent', 'more vectors than entries'],
      ['just enough', 'b', 'n independent vectors in ℝⁿ reach every vector', 'and each one in exactly one way'],
      ['linear', 'v', 'ℓ(U) = {a|c₁}u₁ + … + {a|cₙ}uₙ', 'these are all the linear functions on ℝⁿ'],
      ['bilinear', 'v', 'combinations of uⱼvₖ    symmetric: b(U, V) = b(V, U)', 'antisymmetric: b(U, V) = −b(V, U)'],
    ], KD, 112, 64, 488) });

  /* ============ P3 · The rules, n times over ============ */
  add({ s: 5, d: 16, ti: 'Q: the rules, n times over', b: '2.P3.Q',
    tech: Q,
    mo: QMO('The card: four rules for vectors in ℝⁿ.'),
    vo: 'Problem three. Show that four familiar rules hold for vectors with n entries. Try it. [4 s]',
    why: 'The first ℝⁿ problem: everything reduces to one entry at a time.',
    svg: () => tag(3) + qcard('For U, V, W in ℝⁿ and numbers c, d, show that',
      qrow(330, 175, '(a)', 'V + W = W + V') + qrow(330, 230, '(b)', '(V + U) + W = V + (U + W)') +
      qrow(330, 285, '(c)', 'c(U + V) = cU + cV') + qrow(330, 340, '(d)', '(c + d)U = cU + dU')) + pause('Try it.') });

  const P3C = (l) => [`${l}₁`, `${l}₂`, '…', `${l}ₖ`, '…', `${l}ₙ`];
  add({ s: 5, d: 30, ti: 'W: one entry at a time', b: '2.P3.W, 2.P3.T',
    tech: 'Three rows of number cells on the left, U, V and W, with the k-th column outlined amber. Each rule types in on the right, written in the k-th entry. Then a green arrow sweeps across all n columns and the green box lands. Toolkit row "ℝⁿ" glows.',
    mo: ['U, V, W as rows of cells; the k-th column glows.', '(a) and (b) in the k-th entry: rules about numbers.', '(c) and (d) in the k-th entry.', 'The check sweeps across all n entries: the rules hold for the vectors. ✓', 'Banner: in plain words.'],
    vo: 'Look at any single entry. Each rule there is just a rule about numbers. Since it holds in every entry, it holds for the vectors. Vector rules are number rules, applied in every entry.',
    why: 'Shows why there is nothing new to prove: ℝⁿ inherits its rules from the numbers.',
    svg: () => tag(3) + strip('For U, V, W in ℝⁿ: show four rules (a)–(d).') + kit(KD, 0) +
      ['u', 'v', 'w'].map((l, i) => t(70, 182 + i * 50, l.toUpperCase(), { a: 'middle', s: 18, c: 'b', w: 700 }) + cells(94, 156 + i * 50, P3C(l), { h: 40, s: 17, hi: { 3: 'a' } })).join('') +
      t(94 + 3 * 50 + 23, 140, 'entry k', { a: 'middle', s: 13, c: 'a', w: 700 }) +
      frag(1, t(440, 170, '(a)', { s: 15, c: 'd' }) + fm(478, 170, 'vₖ + wₖ = wₖ + vₖ', { s: 17 }) +
        t(440, 206, '(b)', { s: 15, c: 'd' }) + fm(478, 206, '(vₖ + uₖ) + wₖ = vₖ + (uₖ + wₖ)', { s: 17 }) +
        jt(478, 230, 'numbers: order and grouping don\'t matter')) +
      frag(2, t(440, 280, '(c)', { s: 15, c: 'd' }) + fm(478, 280, 'c(uₖ + vₖ) = cuₖ + cvₖ', { s: 17 }) +
        t(440, 316, '(d)', { s: 15, c: 'd' }) + fm(478, 316, '(c + d)uₖ = cuₖ + duₖ', { s: 17 }) + jt(478, 340, 'numbers: multiplying distributes over adding')) +
      frag(3, box(88, 150, 308, 148, 'g', { fo: 0.05 }) + arr(96, 322, 390, 322, 'g', { sw: 2.5 }) + t(243, 346, 'every k = 1, …, n', { a: 'middle', s: 14, c: 'g', w: 700 }) +
        ans(60, 410, 'all four rules hold in ℝⁿ', 22)) +
      bn(4, 'Vector rules are number rules, applied in every entry.') });

  /* ============ P4 · A staircase reaches everything ============ */
  const U4 = [['1', '0', '0'], ['1', '1', '0'], ['1', '1', '1']];
  add({ s: 6, d: 18, ti: 'Q: a staircase reaches everything', b: '2.P4.Q',
    tech: Q + ' The three vectors also stand as columns of number cells, so the staircase of zeros is visible.',
    mo: QMO('The card: U₁, U₂, U₃ in ℝ³.'),
    vo: 'Problem four. Show that every vector in three dimensions can be built from these three. Your turn. [4 s]',
    why: 'The "just enough" fact, made concrete: three independent vectors reach all of ℝ³.',
    svg: () => tag(4) + qcard('Show that every vector in ℝ³ is a combination of',
      fm(485, 170, 'U₁ = (1, 0, 0)   U₂ = (1, 1, 0)   U₃ = (1, 1, 1)', { a: 'middle', s: 22 }) +
      U4.map((c, i) => t(405 + i * 70 + 23, 228, `U${'₁₂₃'[i]}`, { a: 'middle', s: 16, c: 'b', w: 700 }) +
        cells(405 + i * 70, 242, c, { vert: 1, h: 36, s: 17, tc: Object.fromEntries(c.map((v, j) => [j, v === '0' ? 'd' : 'i'])) })).join('')) + pause('Your turn.') });

  const ST4 = [['c₁ + c₂ + c₃ = x₁', 'c₁ = x₁ − x₂', 'minus the row below'], ['     c₂ + c₃ = x₂', 'c₂ = x₂ − x₃', 'minus the row below'], ['          c₃ = x₃', 'c₃ = x₃', 'read it off']];
  const row4 = (i, f) => frag(f, box(48, 168 + i * 42, 236, 34, 'a', { fo: 0.08, rx: 6 }) + fm(330, 192 + i * 42, ST4[i][1], { s: 19, c: 'a' }) + jt(492, 192 + i * 42, ST4[i][2]) +
    box(654, 166 + i * 44, 136, 40, 'a', { fo: 0.1, rx: 6 }));
  add({ s: 6, d: 40, ti: 'W: solve from the bottom', b: '2.P4.W, 2.P4.T',
    tech: 'The combination types in, then the three equations stack as a staircase on the left. On the right the coefficient cells form a triangle (zeros dim). Rows are solved bottom to top: each row lights amber, left and right, and its solved coefficient types in. Green box, then a grey example. Toolkit row "just enough" glows.',
    mo: ['c₁U₁ + c₂U₂ + c₃U₃ entry by entry, set equal to (x₁, x₂, x₃): a staircase.', 'The bottom entry: c₃ = x₃.', 'The middle entry: c₂ = x₂ − x₃.', 'The top entry: c₁ = x₁ − x₂.', 'Every vector is reached.', 'Example, in grey: (1, 3, 5) = −2U₁ − 2U₂ + 5U₃.', 'Banner: in plain words.'],
    vo: 'Write out the combination. The last entry is just c three, so c three is x three. The middle entry then gives c two, and the first gives c one. That works for any x, so every vector is reached. A staircase of equations is solved one step at a time, from the bottom up.',
    why: 'Introduces the Staircase: each equation has one new unknown, so it solves itself in order.',
    svg: () => tag(4) + strip('Show every vector in ℝ³ is a combination of (1, 0, 0), (1, 1, 0), (1, 1, 1).') + kit(KD, 3) +
      fm(40, 140, 'c₁U₁ + c₂U₂ + c₃U₃ = (c₁ + c₂ + c₃, c₂ + c₃, c₃)', { s: 17 }) +
      ST4.map((r, i) => fm(60, 192 + i * 42, r[0], { s: 19 })).join('') +
      [['1', '1', '1'], ['0', '1', '1'], ['0', '0', '1']].map((r, i) => cells(660, 170 + i * 44, r, { w: 40, h: 32, s: 16, tc: Object.fromEntries(r.map((v, j) => [j, v === '0' ? 'd' : 'i'])) }) +
        cells(820, 170 + i * 44, [`x${'₁₂₃'[i]}`], { w: 44, h: 32, s: 16, c: 'a' })).join('') + t(802, 210, '|', { a: 'middle', s: 22, c: 'd' }) + t(802, 254, '|', { a: 'middle', s: 22, c: 'd' }) + t(802, 298, '|', { a: 'middle', s: 22, c: 'd' }) +
      cap(660, 326, 'the staircase', { s: 13 }) +
      row4(2, 1) + row4(1, 2) + row4(0, 3) +
      frag(1, arr(892, 300, 892, 172, 'a', { sw: 2 }) + t(902, 244, 'from the\nbottom up', { s: 12, c: 'a', w: 700 })) +
      frag(4, ans(50, 360, '(x₁, x₂, x₃) = (x₁ − x₂)U₁ + (x₂ − x₃)U₂ + x₃U₃', 18) + jt(50, 392, 'for every vector: every vector is reached')) +
      frag(5, cap(50, 440, 'e.g.  (1, 3, 5) = −2U₁ − 2U₂ + 5U₃', { m: 1, s: 16 })) +
      bn(6, 'A staircase of equations is solved one step at a time, from the bottom up.') });

  /* ============ P5 · A staircase in ℝ⁴ ============ */
  const V5 = [['1', '1', '1', '1'], ['0', '1', '1', '1'], ['0', '0', '1', '1'], ['0', '0', '0', '1']];
  add({ s: 7, d: 16, ti: 'Q: a staircase in ℝ⁴', b: '2.P5.Q',
    tech: Q + ' The four vectors stand as columns of number cells; past three dimensions there is no picture, only the numbers.',
    mo: QMO('The card: four vectors in ℝ⁴, as columns.'),
    vo: 'Problem five. Show that these four vectors in four dimensions are independent. Try it. [4 s]',
    why: 'The same staircase, now used to prove independence.',
    svg: () => tag(5) + qcard('Show that these four vectors in ℝ⁴ are independent:',
      V5.map((c, i) => cells(355 + i * 70, 150, c, { vert: 1, h: 40, s: 18, tc: Object.fromEntries(c.map((v, j) => [j, v === '0' ? 'd' : 'i'])) })).join('') +
      t(485, 360, '(1, 1, 1, 1),  (0, 1, 1, 1),  (0, 0, 1, 1),  (0, 0, 0, 1)', { a: 'middle', s: 17, m: 1, c: 'p' })) + pause('Try it.') });

  const ST5 = ['c₁                = 0', 'c₁ + c₂           = 0', 'c₁ + c₂ + c₃      = 0', 'c₁ + c₂ + c₃ + c₄ = 0'];
  const zero5 = i => cells(820, 164 + i * 44, ['0'], { w: 56, h: 36, s: 18, c: 'g', tcol: 'g' });
  add({ s: 7, d: 30, ti: 'W: solve from the top', b: '2.P5.W, 2.P5.T',
    tech: 'The combination types in, and its four entries stack as equations. On the right, the four unknowns c₁ to c₄ stand as amber cells. As each equation is read, top to bottom, its row lights and the matching cell clears to a green 0. Toolkit row "independence" glows.',
    mo: ['The combination, entry by entry, set to 0.', 'The first entry: c₁ = 0.', 'Then the second gives c₂ = 0, the third c₃ = 0, the fourth c₄ = 0.', 'Only the zero combination: independent.', 'Banner: in plain words.'],
    vo: 'The first entry of the combination is just c one, so c one is zero. Then the second entry says c two is zero, and so on down. The only combination giving zero is the trivial one. The same staircase, read from the top: each equation fixes one more coefficient.',
    why: 'Shows the staircase works in either direction, and independence falls out of it.',
    svg: () => tag(5) + strip('Show (1, 1, 1, 1), (0, 1, 1, 1), (0, 0, 1, 1), (0, 0, 0, 1) are independent.') + kit(KD, 1) +
      fm(40, 140, 'c₁(1,1,1,1) + c₂(0,1,1,1) + c₃(0,0,1,1) + c₄(0,0,0,1) = 0', { s: 16 }) +
      ST5.map((r, i) => fm(60, 192 + i * 44, r, { s: 19 })).join('') +
      ['c₁', 'c₂', 'c₃', 'c₄'].map((c, i) => fragOut(i ? 2 : 1, cells(820, 164 + i * 44, [c], { w: 56, h: 36, s: 18, c: 'a' }))).join('') + t(848, 154, 'unknowns', { a: 'middle', s: 13, c: 'a', w: 700 }) +
      frag(1, box(50, 166, 266, 36, 'a', { fo: 0.08, rx: 6 }) + fm(360, 192, 'c₁ = 0', { s: 19, c: 'g' }) + zero5(0)) +
      frag(2, [1, 2, 3].map(i => fm(360, 192 + i * 44, `so c${'₁₂₃₄'[i]} = 0`, { s: 19, c: 'g' }) + zero5(i)).join('') + jt(560, 280, 'each row adds one new unknown')) +
      frag(3, ans(50, 400, 'only the zero combination: independent', 20)) +
      bn(4, 'The same staircase, read from the top: each equation fixes one more coefficient.') });

  /* ============ P6 · Five equations, two unknowns ============ */
  const R6 = [['3', '7', '6', '9', '4'], ['2', '7', '0', '1', '−5'], ['−1/2', '−7/2', '3', '7/2', '7']];
  add({ s: 8, d: 18, ti: 'Q: five equations, two unknowns', b: '2.P6.Q',
    tech: Q + ' U, V and the target vector stand as rows of five number cells.',
    mo: QMO('The card: U, V in ℝ⁵ and a target vector.'),
    vo: 'Problem six. Show that this vector with five entries is a combination of U and V. Your turn. [4 s]',
    why: 'More equations than unknowns: solving is easy, checking is the point.',
    svg: () => tag(6) + qcard('Show that the third row is a combination of U and V:',
      R6.map((r, i) => t(250, 184 + i * 62, ['U', 'V', ''][i], { a: 'end', s: 20, c: 'b', w: 700 }) + cells(270, 156 + i * 62, r, { w: 72, h: 42, s: 18, c: i === 2 ? 'g' : 'b' })).join('')) +
      pause('Your turn.') });

  const E6 = ['3a + 2b = −1/2', '7a + 7b = −7/2', '6a + 0b = 3', '9a +  b = 7/2', '4a − 5b = 7'];
  const hl6 = (i, c) => box(50, 134 + i * 44, 210, 36, c, { fo: 0.08, rx: 6 });
  add({ s: 8, d: 36, ti: 'W: easy entries first', b: '2.P6.W, 2.P6.T',
    tech: 'The five entry equations of aU + bV stack on the left. The third lights amber (V has a 0 there) and gives a; the fifth lights next and gives b. Then the other three rows get their checks in teal with ✓s. Green box. Toolkit row "independence" stays dim; row "ℝⁿ" glows (entry by entry).',
    mo: ['aU + bV, entry by entry: five equations.', 'The third entry: 6a = 3, so a = 1/2.', 'The fifth entry: 2 − 5b = 7, so b = −1.', 'Check the other three entries. ✓ ✓ ✓', 'The vector is (1/2)U − V.', 'Banner: in plain words.'],
    vo: "The third entry of V is zero, so that equation gives a straight away: a half. The last entry then gives b: minus one. That's five equations for two unknowns, so the other three have to be checked. They all work. Find the coefficients from the easy entries, then check the rest. With more equations than unknowns, the check is the real test.",
    why: 'Shows the order of attack: easy equations solve, the rest test.',
    svg: () => tag(6) + strip('U = (3, 7, 6, 9, 4), V = (2, 7, 0, 1, −5). Is (−1/2, −7/2, 3, 7/2, 7) = aU + bV?') + kit(KD, 0) +
      E6.map((e, i) => fm(60, 160 + i * 44, e, { s: 19 })).join('') +
      jt(620, 170, 'five equations, two unknowns:\nthe three left over are the real test', { s: 14 }) +
      frag(1, hl6(2, 'a') + fm(300, 248, 'a = 1/2', { s: 19, c: 'a' }) + jt(420, 248, "V's third entry is 0")) +
      frag(2, hl6(4, 'a') + fm(300, 336, '2 − 5b = 7,  b = −1', { s: 19, c: 'a' })) +
      frag(3, [[0, '3/2 − 2 = −1/2'], [1, '7/2 − 7 = −7/2'], [3, '9/2 − 1 = 7/2']].map(([i, s]) => hl6(i, 'c') + fm(300, 160 + i * 44, s, { s: 17, c: 'c' }) + check(490, 161 + i * 44, 'g', 18)).join('')) +
      frag(4, ans(60, 412, '(−1/2, −7/2, 3, 7/2, 7) = (1/2)U − V', 19)) +
      bn(5, 'Find the coefficients from the easy entries, then check the rest.') });

  /* ============ P7 · Linear functions on ℝⁿ ============ */
  add({ s: 9, d: 16, ti: 'Q: linear functions on ℝⁿ', b: '2.P7.Q',
    tech: Q + ' The scaling number is called t on the card, to keep it apart from the fixed numbers c₁, …, cₙ.',
    mo: QMO('The card: ℓ(U) = c₁u₁ + … + cₙuₙ and two tests.'),
    vo: 'Problem seven. Show that a fixed combination of the entries is a linear function. Try it. [4 s]',
    why: 'The "linear functions" row of the toolkit, proved in one direction.',
    svg: () => tag(7) + qcard('Fixed numbers c₁, …, cₙ. Show that this is linear:',
      fm(485, 190, 'ℓ(U) = c₁u₁ + c₂u₂ + … + cₙuₙ', { a: 'middle', s: 28 }) +
      qrow(330, 270, '(a)', 'ℓ({a|t}U) = {a|t}ℓ(U)') + qrow(330, 325, '(b)', 'ℓ(U + V) = ℓ(U) + ℓ(V)') + cap(485, 372, 't is any number', { a: 'middle' })) + pause('Try it.') });

  add({ s: 9, d: 26, ti: 'W: factor out, split and regroup', b: '2.P7.W, 2.P7.T',
    tech: 'The two chains type in one link at a time, aligned on the "=" signs, t in amber. A green ✓ ends each. The Linear Machine on the right, labelled Σ cₖuₖ, gets the green box. Toolkit row "linear functions" glows.',
    mo: ['ℓ in the machine, and the two tests.', '(a) t factors out of every term. ✓', '(b) Split each term in two, and regroup. ✓', 'Linear: every combination of the entries is.', 'Banner: in plain words.'],
    vo: 'Scale the input by t, and t factors out of every term. Add two inputs, split each term in two, and regroup. So the linear functions on ℝ n are exactly the combinations of the entries.',
    why: 'The same two tests as in the plane, with n terms instead of two.',
    svg: () => tag(7) + strip('ℓ(U) = c₁u₁ + … + cₙuₙ. Show ℓ(tU) = tℓ(U) and ℓ(U + V) = ℓ(U) + ℓ(V).') + kit(KD, 4) +
      machine(740, 330, { w: 170, h: 80, l: 'Σ cₖuₖ', ls: 22, lm: 1 }) +
      frag(1, t(40, 160, '(a)', { s: 15, c: 'd' }) + fm(80, 160, 'ℓ({a|t}U) = c₁({a|t}u₁) + … + cₙ({a|t}uₙ)', { s: 18 }) +
        fm(80, 192, '      = {a|t}(c₁u₁ + … + cₙuₙ) = {a|t}ℓ(U)', { s: 18 }) + check(560, 193) + jt(80, 216, 't factors out of every term')) +
      frag(2, t(40, 262, '(b)', { s: 15, c: 'd' }) + fm(80, 262, 'ℓ(U + V) = c₁(u₁ + v₁) + … + cₙ(uₙ + vₙ)', { s: 18 }) +
        fm(80, 294, '         = (c₁u₁ + … + cₙuₙ) + (c₁v₁ + … + cₙvₙ)', { s: 18 }) + fm(80, 326, '         = ℓ(U) + ℓ(V)', { s: 18 }) + check(340, 327) +
        jt(80, 350, 'split each term in two, and regroup')) +
      frag(3, ans(60, 420, 'linear', 24) + pill(720, 430, 'scaling ✓', 'g', { s: 14 }) + pill(840, 430, 'adding ✓', 'g', { s: 14 })) +
      bn(4, 'So the linear functions on ℝⁿ are exactly the combinations of the entries.') });

  /* ============ P8 · Spot the dependence ============ */
  add({ s: 10, d: 14, ti: 'Q: spot the dependence', b: '2.P8.Q',
    tech: Q,
    mo: QMO('The card: (1, 1, 1), (1, 2, 3), (3, 2, 1).'),
    vo: 'Problem eight. Show that these three vectors are dependent. Your turn. [4 s]',
    why: 'Dependence needs only one witness: find it by looking, not by solving.',
    svg: () => tag(8) + qcard('Show that these three vectors are dependent:',
      fm(485, 240, '(1, 1, 1)    (1, 2, 3)    (3, 2, 1)', { a: 'middle', s: 32 })) + pause('Your turn.') });

  // the three vectors seen face-on in the plane they share: U₁ along 25°, U₂ and U₃ at ±α, α = arccos(6/√42)
  const al8 = Math.acos(6 / Math.sqrt(42)), b8 = 25 * Math.PI / 180;
  const pol = (r, a) => [r * Math.cos(a), r * Math.sin(a)];
  const P8 = { u1: pol(Math.sqrt(3), b8), u2: pol(Math.sqrt(14), b8 + al8), u3: pol(Math.sqrt(14), b8 - al8) };
  P8.s = [P8.u2[0] + P8.u3[0], P8.u2[1] + P8.u3[1]];
  const M8 = plane(586, 446, 52);
  add({ s: 10, d: 28, ti: 'W: one nontrivial combination', b: '2.P8.W, 2.P8.T',
    tech: 'The sums type in on the left. Then the picture on the right: the three arrows drawn face-on in the plane they share (true lengths and angles), all in red: (1, 2, 3) and (3, 2, 1) make a parallelogram whose diagonal (4, 4, 4) runs straight along (1, 1, 1). Toolkit row "independence" glows.',
    mo: ['The three vectors.', 'Add the second and third: (4, 4, 4).', 'That is 4 times the first.', 'A nontrivial combination equal to 0: dependent.', 'Picture: the three arrows lie in one plane, drawn red.', 'Banner: in plain words.'],
    vo: "Add the second and third: four, four, four. That's four times the first. So four times the first minus the other two is zero. One nontrivial combination is enough. To show dependence, one nontrivial combination equal to zero is all it takes.",
    why: 'Shows a dependence found by inspection, and what it means: three arrows in one plane.',
    svg: () => tag(8) + strip('Show that (1, 1, 1), (1, 2, 3), (3, 2, 1) are dependent.') + kit(KD, 1) +
      fm(40, 150, 'U₁ = (1, 1, 1),  U₂ = (1, 2, 3),  U₃ = (3, 2, 1)', { s: 18 }) +
      frag(1, fm(40, 204, 'U₂ + U₃ = (4, 4, 4)', { s: 20 })) +
      frag(2, fm(40, 248, '(4, 4, 4) = 4U₁', { s: 20 }) + jt(260, 248, 'four times the first')) +
      frag(3, ans(50, 312, '4U₁ − U₂ − U₃ = 0', 22) + jt(50, 346, 'not all the coefficients are 0: dependent')) +
      frag(4, poly(M8, [[0, 0], P8.u2, P8.s, P8.u3], 'r', { fo: 0.06, sw: 1.2, dash: 1 }) +
        vec(M8, [0, 0], P8.s, 'r', { sw: 2, dash: 1, l: '4U₁ = (4, 4, 4)', lo: [-60, -14], ls: 14 }) +
        vec(M8, [0, 0], P8.u2, 'r', { l: 'U₂', lo: [-30, -4] }) + vec(M8, [0, 0], P8.u3, 'r', { l: 'U₃', lo: [6, 20] }) + vec(M8, [0, 0], P8.u1, 'r', { sw: 3.5, l: 'U₁', lo: [4, 22] }) +
        cap(586, 480, 'seen face-on: all three lie in one plane', { s: 13 })) +
      bn(5, 'To show dependence, one nontrivial combination equal to 0 is all it takes.') });

  /* ============ P9 · Bilinear? Symmetric? ============ */
  add({ s: 11, d: 24, ti: 'Q: bilinear? symmetric?', b: '2.P9.Q',
    tech: Q + ' The card says n ≥ 2: for n = 1, (a) would be symmetric.',
    mo: QMO('The card: four functions of X and Y.'),
    vo: 'Problem nine. Four functions of two vectors. Which are bilinear? And of those, which stay the same when you swap the inputs, and which flip sign? Try it. [4 s]',
    why: 'Both tests of the set at once: bilinearity, then the Swap Test.',
    svg: () => tag(9) + qcard('X, Y in ℝⁿ, with n ≥ 2. Which are bilinear?',
      t(485, 144, 'Of those, which are symmetric, and which antisymmetric?', { a: 'middle', s: 17, c: 'p' }) +
      qrow(210, 220, '(a)', 'x₁yₙ') + qrow(560, 220, '(b)', 'x₁yₙ − xₙy₁') +
      qrow(210, 300, '(c)', '‖X‖‖Y‖') + qrow(560, 300, '(d)', 'x₁y₁ + … + xₙyₙ')) + pause('Try it.') });

  const T9 = [['(a)', 'x₁yₙ', 'xₙy₁', 'neither', 'd'], ['(b)', 'x₁yₙ − xₙy₁', 'xₙy₁ − x₁yₙ', 'antisymmetric', 'a'], ['(c)', '‖X‖‖Y‖', '', 'not bilinear', 'r'], ['(d)', 'x₁y₁ + … + xₙyₙ', 'y₁x₁ + … + yₙxₙ', 'symmetric', 'g']];
  const y9 = i => 190 + i * 50;
  add({ s: 11, d: 44, ti: 'W: a table of four', b: '2.P9.W, 2.P9.T',
    tech: 'A four-row table fills in. Column "bilinear?" gets ✓ for (a), (b), (d) and a red ✗ for (c), with the sign-flip reason in grey under the table. Then the Swap Test: X and Y trade places in column "after the swap", and each verdict lands. Green box. Toolkit row "bilinear · symmetric" glows.',
    mo: ['The table: function, bilinear?, after the swap, verdict.', '(a), (b), (d) are combinations of products xⱼyₖ: bilinear.', '(c): ‖−X‖‖Y‖ = ‖X‖‖Y‖, but linearity needs the sign to flip. ✗', 'Swap test on (a): xₙy₁, a different function: neither.', '(b) becomes its negative: antisymmetric. (d) is unchanged: symmetric.', 'Bilinear (a), (b), (d); symmetric (d); antisymmetric (b).', 'Banner: in plain words.'],
    vo: "a, b and d are built from products of one x and one y, so they're bilinear. c isn't: flip the sign of X and the product of the lengths doesn't change. Now swap X and Y. a turns into a different function. b turns into its own negative. And d, the dot product, doesn't change at all. To test symmetry, swap X and Y and compare.",
    why: 'Separates the two questions cleanly: first bilinear or not, then the Swap Test on the survivors.',
    svg: () => tag(9) + strip('X, Y in ℝⁿ, n ≥ 2. Bilinear? Symmetric or antisymmetric?') + kit(KD, 5) +
      [['function', 90], ['bilinear?', 330], ['after the swap', 420], ['verdict', 640]].map(([h, x]) => t(x, 150, h, { s: 13, c: 'd', w: 700 })).join('') +
      line(40, 160, 780, 160, 'k', { sw: 1.5 }) +
      T9.map(([l, f], i) => t(40, y9(i), l, { s: 16, c: 'd' }) + fm(90, y9(i), f, { s: 18 })).join('') +
      frag(1, [0, 1, 3].map(i => check(360, y9(i) + 1, 'g', 20)).join('')) +
      frag(2, cross(360, y9(2) + 1, 'r', 20) + t(640, y9(2), 'not bilinear', { s: 17, c: 'r', w: 700 }) +
        fm(40, 400, '‖−X‖‖Y‖ = ‖X‖‖Y‖', { s: 16, c: 'r' }) + jt(240, 400, 'but linear in X needs the sign to flip with X')) +
      frag(3, fm(420, y9(0), T9[0][2], { s: 18 }) + t(640, y9(0), 'neither', { s: 17, c: 'p', w: 700 }) + jt(720, y9(0), 'a new function')) +
      frag(4, fm(420, y9(1), T9[1][2], { s: 18 }) + t(640, y9(1) - 0, 'antisymmetric', { s: 17, c: 'a', w: 700 }) +
        fm(420, y9(3), T9[3][2], { s: 18 }) + t(640, y9(3), 'symmetric', { s: 17, c: 'g', w: 700 }) + jt(420, y9(1) + 20, 'the negative of (b)') + jt(420, y9(3) + 20, 'the same as (d)')) +
      frag(5, ans(50, 452, 'bilinear: (a), (b), (d)   symmetric: (d)   antisymmetric: (b)', 17)) +
      bn(6, 'To test symmetry, swap X and Y and compare.') });

  /* ============ P10 · Which are symmetric? ============ */
  add({ s: 12, d: 18, ti: 'Q: which are symmetric?', b: '2.P10.Q',
    tech: Q,
    mo: QMO('The card: four bilinear functions on ℝ³.'),
    vo: 'Problem ten. Which of these four are symmetric? Your turn. [4 s]',
    why: 'Introduces the Coefficient Grid: symmetry you can see.',
    svg: () => tag(10) + qcard('U, V in ℝ³. Which have b(U, V) = b(V, U)?',
      qrow(300, 180, '(a)', '10u₁v₁') + qrow(300, 235, '(b)', 'u₁v₂ − u₂v₁') + qrow(300, 290, '(c)', 'u₁v₃ + u₂v₂ + 10u₃v₁') + qrow(300, 345, '(d)', 'u₁v₃ + 10u₂v₂ + u₃v₁')) + pause('Your turn.') });

  const G10 = [
    ['(a)', '10u₁v₁', [['10', '·', '·'], ['·', '·', '·'], ['·', '·', '·']]],
    ['(b)', 'u₁v₂ − u₂v₁', [['·', '1', '·'], ['−1', '·', '·'], ['·', '·', '·']]],
    ['(c)', 'u₁v₃ + u₂v₂ + 10u₃v₁', [['·', '·', '1'], ['·', '1', '·'], ['10', '·', '·']]],
    ['(d)', 'u₁v₃ + 10u₂v₂ + u₃v₁', [['·', '·', '1'], ['·', '10', '·'], ['1', '·', '·']]],
  ];
  const gx = i => 60 + i * 232, GY = 236;
  add({ s: 12, d: 38, ti: 'W: the coefficient grid', b: '2.P10.W, 2.P10.T',
    tech: 'Each function becomes a 3 × 3 Coefficient Grid (row j, column k holds the coefficient of uⱼvₖ; empty cells dim), with its diagonal dashed lilac. For each grid in turn, mirror cells light: green when they match, red when they don\'t, and a ✓ or ✗ lands under it. Green box. Toolkit row "bilinear · symmetric" glows.',
    mo: ['Four grids: the coefficient of uⱼvₖ in row j, column k.', '(a): a single 10 on the diagonal: it mirrors. ✓', '(b): +1 and −1 in mirror spots. ✗ (antisymmetric)', '(c): 1 above, 10 below ✗.  (d): 1 and 1 mirror, 10 on the diagonal ✓.', 'Symmetric: (a) and (d).', 'Banner: in plain words.'],
    vo: "Lay out each function's coefficients in a grid, with the coefficient of u j v k in row j, column k. Swapping U and V flips the grid across its diagonal. So symmetric means the grid is its own mirror image. That's true for a and d, but in c the one and the ten don't match. Symmetric means the coefficient of u j v k equals the coefficient of u k v j.",
    why: 'Makes symmetry visible: a grid that mirrors across its diagonal.',
    svg: () => tag(10) + strip('U, V in ℝ³. Which have b(U, V) = b(V, U)?') + kit(KD, 5) +
      t(40, 146, 'row j, column k: the coefficient of uⱼvₖ', { s: 17 }) + jt(40, 168, 'swapping U and V flips the grid across its diagonal (dashed)') +
      G10.map(([l, f, g], i) => t(gx(i) + 68, 214, f, { a: 'middle', s: 13, m: 1, c: 'p' }) + t(gx(i) - 6, 196, l, { s: 15, c: 'd' }) + cgrid(gx(i), GY, g)).join('') +
      frag(1, cgrid(gx(0), GY, G10[0][2], { nodiag: 1, hi: { '0,0': 'g' } }) + check(gx(0) + 68, 396, 'g', 26)) +
      frag(2, cgrid(gx(1), GY, G10[1][2], { nodiag: 1, hi: { '0,1': 'r', '1,0': 'r' } }) + cross(gx(1) + 68, 396, 'r', 26) + jt(gx(1) + 68, 418, 'antisymmetric', { a: 'middle' })) +
      frag(3, cgrid(gx(2), GY, G10[2][2], { nodiag: 1, hi: { '0,2': 'r', '2,0': 'r' } }) + cross(gx(2) + 68, 396, 'r', 26) +
        cgrid(gx(3), GY, G10[3][2], { nodiag: 1, hi: { '0,2': 'g', '2,0': 'g' } }) + check(gx(3) + 68, 396, 'g', 26)) +
      frag(4, ans(60, 462, 'symmetric: (a) and (d)', 22)) +
      bn(5, 'Symmetric means the coefficient of uⱼvₖ equals the coefficient of uₖvⱼ.') });

  /* ============ E · Toolkit: length and angle in ℝⁿ ============ */
  add({ s: 13, d: 30, ti: 'Toolkit: length and angle in ℝⁿ', b: '2.E',
    tech: 'A fresh slate card replaces the second toolkit, built row by row in teal (measurement). At the end it shrinks into the top-right corner as the mini toolkit for problems 11–18.',
    mo: ['The empty card: Length and angle in ℝⁿ.', 'Norm and dot product: the same formulas, with more terms.', 'Orthogonal; orthonormal sets.', 'Cauchy–Schwarz.', 'The triangle inequality, for vectors and for numbers.', 'The dot product defines the angle.', 'The card shrinks to the top-right corner.'],
    vo: "The last set measures in n dimensions. Length and dot product are the same formulas with more terms. Orthogonal still means dot product zero. Cauchy–Schwarz bounds the dot product by the lengths, the triangle inequality says a detour is never shorter, and the dot product defines the angle.",
    why: 'Everything problems 11–18 use, on one card.',
    svg: () => toolkit('Length and angle in ℝⁿ', [
      ['norm · dot', 'c', '‖U‖ = √(u₁² + … + uₙ²)    U · V = u₁v₁ + … + uₙvₙ', 'the same formulas as in the plane, with more terms'],
      ['orthogonal', 'c', 'U · V = 0', 'orthonormal set: unit vectors, each pair orthogonal'],
      ['Cauchy–Schwarz', 'c', '|U · V| ≤ ‖U‖‖V‖', 'the dot product is bounded by the lengths'],
      ['triangle', 'c', '‖U + V‖ ≤ ‖U‖ + ‖V‖    |a + b| ≤ |a| + |b|', 'the triangle inequality: a detour is never shorter'],
      ['angle', 'c', 'cos θ = U · V / (‖U‖‖V‖)', 'the dot product defines the angle'],
    ], KE, 120, 72, 470) });

  /* ============ P11 · The dot product in ℝⁿ ============ */
  add({ s: 14, d: 14, ti: 'Q: the dot product in ℝⁿ', b: '2.P11.Q',
    tech: Q,
    mo: QMO('The card: U · V on ℝⁿ; bilinear and symmetric.'),
    vo: 'Problem eleven. Show that the dot product in n dimensions is bilinear and symmetric. Try it. [4 s]',
    why: 'The model symmetric bilinear function, checked from its formula.',
    svg: () => tag(11) + qcard('On ℝⁿ, show that b(U, V) = U · V is',
      t(330, 210, '(a)', { s: 17, c: 'd' }) + t(374, 210, 'bilinear', { s: 26, w: 700 }) + t(330, 280, '(b)', { s: 17, c: 'd' }) + t(374, 280, 'symmetric', { s: 26, w: 700 }) +
      fm(485, 350, 'U · V = u₁v₁ + … + uₙvₙ', { a: 'middle', s: 20, c: 'p' })) + pause('Try it.') });

  add({ s: 14, d: 30, ti: 'W: write it as a sum', b: '2.P11.W, 2.P11.T',
    tech: 'The sum form types in first. Each chain then types in one link at a time, a green ✓ at the end; the scale factor c in amber. The two-slot machine on the right, labelled U · V, gets its pills. Toolkit row "norm · dot product" glows.',
    mo: ['Write the dot product as a sum.', '(a) The sum splits over an added vector. ✓', 'A scale factor comes out. ✓ Linear in V.', '(b) Each product can be swapped: symmetric. ✓', 'So it is linear in U too: bilinear and symmetric.', 'Banner: in plain words.'],
    vo: "Write it as a sum. The sum splits over an added vector, and a scale factor comes out. So it's linear in V, and since swapping the inputs changes nothing, it's linear in U too. The dot product is the standard symmetric bilinear function.",
    why: 'Shows the shortcut: symmetry turns "linear in V" into "linear in both".',
    svg: () => tag(11) + strip('On ℝⁿ, show U · V is (a) bilinear and (b) symmetric.') + kit(KE, 0) +
      machine(760, 250, { two: 1, w: 150, h: 96, l: 'U · V', ls: 22, lm: 1 }) +
      fm(40, 150, 'U · V = u₁v₁ + … + uₙvₙ = Σ uₖvₖ', { s: 18 }) +
      frag(1, t(40, 204, '(a)', { s: 15, c: 'd' }) + fm(80, 204, 'U · (V + W) = Σ uₖ(vₖ + wₖ) = U · V + U · W', { s: 17 }) + check(560, 205)) +
      frag(2, fm(80, 240, 'U · ({a|c}V) = Σ uₖ({a|c}vₖ) = {a|c} U · V', { s: 17 }) + check(560, 241) + jt(80, 264, 'linear in V')) +
      frag(3, t(40, 314, '(b)', { s: 15, c: 'd' }) + fm(80, 314, 'U · V = Σ uₖvₖ = Σ vₖuₖ = V · U', { s: 17 }) + check(560, 315)) +
      frag(4, t(40, 366, 'linear in V, and swapping changes nothing, so linear in U too', { s: 16 }) +
        ans(50, 420, 'bilinear and symmetric', 22) + pill(740, 380, 'bilinear ✓', 'g', { s: 14 }) + pill(740, 420, 'symmetric ✓', 'g', { s: 14 })) +
      bn(5, 'The dot product is the standard symmetric bilinear function.') });

  /* ============ P12 · Perpendicular to three vectors ============ */
  const R12 = [['1', '2', '0', '0', '−2'], ['−2', '1', '2', '0', '0'], ['0', '−2', '1', '0', '2']];
  add({ s: 15, d: 14, ti: 'Q: perpendicular to three vectors', b: '2.P12.Q',
    tech: Q + ' The three vectors stand as rows of five number cells.',
    mo: QMO('The card: three vectors in ℝ⁵.'),
    vo: "Problem twelve. Find a vector in five dimensions that's perpendicular to all three of these. Your turn. [4 s]",
    why: 'Rewards looking before solving.',
    svg: () => tag(12) + qcard('Find a vector W in ℝ⁵ orthogonal to all three:',
      R12.map((r, i) => cells(305, 160 + i * 62, r, { w: 64, h: 44, s: 19 })).join('')) + pause('Your turn.') });

  add({ s: 15, d: 28, ti: 'W: look at the columns', b: '2.P12.W, 2.P12.T',
    tech: 'The three rows of cells on the left. The fourth column lights amber: all zeros. E₄ = (0, 0, 0, 1, 0) appears as a row of cells under them, its 1 in green, and "· W = 0" ticks in teal beside each row. Green box; the grey caption says other answers exist. Toolkit row "orthogonal" glows.',
    mo: ['The three vectors, stacked as rows of number cells.', 'The fourth column is all zeros.', 'So E₄ = (0, 0, 0, 1, 0) dots to 0 with each one.', 'W = (0, 0, 0, 1, 0). Other answers exist.', 'Banner: in plain words.'],
    vo: 'Before solving anything, look at the columns. All three vectors have a zero in the fourth place. So the fourth unit vector is perpendicular to all of them. Before solving a system, look for an entry every vector ignores.',
    why: 'A system of three equations in five unknowns, answered by inspection.',
    svg: () => tag(12) + strip('Find W in ℝ⁵ orthogonal to (1, 2, 0, 0, −2), (−2, 1, 2, 0, 0), (0, −2, 1, 0, 2).') + kit(KE, 1) +
      R12.map((r, i) => cells(100, 140 + i * 56, r, { w: 60, h: 42, s: 18 })).join('') +
      frag(1, box(100 + 3 * 64 - 5, 133, 70, 168, 'a', { fo: 0.12, rx: 8 }) + t(100 + 3 * 64 + 30, 126, 'all 0', { a: 'middle', s: 14, c: 'a', w: 700 })) +
      frag(2, t(84, 352, 'W', { a: 'end', s: 18, c: 'g', w: 700 }) + cells(100, 326, ['0', '0', '0', '1', '0'], { w: 60, h: 42, s: 18, c: 'g', hi: { 3: 'g' } }) +
        R12.map((r, i) => fm(440, 168 + i * 56, '· W = 0', { s: 18, c: 'c' }) + check(560, 169 + i * 56, 'g', 18)).join('')) +
      frag(3, ans(110, 430, 'W = (0, 0, 0, 1, 0)', 22) + cap(470, 420, 'as equations, w₄ never appears: it can be anything.\nOther answers exist; this one needs no algebra.', { s: 14 })) +
      bn(4, 'Before solving a system, look for an entry every vector ignores.') });

  /* ============ P13 · Orthogonal or not ============ */
  const P13 = [['(a)', '(1, 1, 1, 1, 1) · (−1, −1, −1, −1, −1)', '= −1 − 1 − 1 − 1 − 1 = −5', 'r'], ['(b)', '(1, 1, 1, 1) · (−1, −1, −1, 3)', '= −1 − 1 − 1 + 3 = 0', 'g'], ['(c)', '(1, 1, 1) · (−1, 2, −1)', '= −1 + 2 − 1 = 0', 'g']];
  add({ s: 16, d: 16, ti: 'Q: orthogonal or not', b: '2.P13.Q',
    tech: Q,
    mo: QMO('The card: three pairs of vectors.'),
    vo: 'Problem thirteen. Which of these pairs are perpendicular? Try it. [4 s]',
    why: 'Quick practice with the dot-product test, and one pair as far from orthogonal as possible.',
    svg: () => tag(13) + qcard('Which pairs are orthogonal?',
      qrow(230, 190, '(a)', '(1, 1, 1, 1, 1),  (−1, −1, −1, −1, −1)', { s: 20 }) + qrow(230, 255, '(b)', '(1, 1, 1, 1),  (−1, −1, −1, 3)', { s: 20 }) +
      qrow(230, 320, '(c)', '(1, 1, 1),  (−1, 2, −1)', { s: 20 })) + pause('Try it.') });

  add({ s: 16, d: 26, ti: 'W: three dot products', b: '2.P13.W, 2.P13.T',
    tech: 'The three dot products stand on the left; each result types in under its line, (a) in red with ✗ and a small picture of two opposite red arrows on the right, (b) and (c) in green with ✓. Green box. Toolkit row "orthogonal" glows.',
    mo: ['Three dot products to take.', '(a) −5 ✗: they point in opposite directions.', '(b) −1 − 1 − 1 + 3 = 0 ✓', '(c) −1 + 2 − 1 = 0 ✓', 'Orthogonal: (b) and (c).', 'Banner: in plain words.'],
    vo: 'Take the dot products. The first is minus five: those two point in opposite directions, which is as far from perpendicular as you can get. The other two come out to zero. Orthogonal means a dot product of zero, and opposite vectors are as far from that as possible.',
    why: 'Pairs the arithmetic with the meaning of a negative dot product.',
    svg: () => tag(13) + strip('Which pairs are orthogonal?  (a) in ℝ⁵  (b) in ℝ⁴  (c) in ℝ³') + kit(KE, 1) +
      P13.map(([l, f], i) => t(40, 152 + i * 90, l, { s: 15, c: 'd' }) + fm(80, 152 + i * 90, f, { s: 18 })).join('') +
      P13.map(([l, f, r, c], i) => frag(i + 1, fm(110, 184 + i * 90, r, { s: 18, c }) + (c === 'r' ? cross(440, 185, 'r', 22) + jt(470, 184, 'opposite directions') : check(400, 185 + i * 90, 'g', 22)) +
        (i === 0 ? arr(820, 210, 900, 170, 'b', { sw: 3 }) + arr(820, 210, 740, 250, 'r', { sw: 3 }) + `<circle cx="820" cy="210" r="4" fill="${D.col('p')}"/>` + cap(820, 284, 'U and −U', { a: 'middle', s: 13 }) : ''))).join('') +
      frag(4, ans(50, 440, 'orthogonal: (b) and (c)', 22)) +
      bn(5, 'Orthogonal means a dot product of zero, and opposite vectors are as far from that as possible.') });

  /* ============ P14 · One identity, n times ============ */
  add({ s: 17, d: 16, ti: 'Q: one identity, n times', b: '2.P14.Q',
    tech: Q,
    mo: QMO('The card: the number identity, and the vector identity to prove.'),
    vo: 'Problem fourteen. Use the number identity for the square of a difference, n times, to prove the same identity for vectors. Your turn. [4 s]',
    why: 'The length-of-a-difference identity in ℝⁿ, built from the one for numbers.',
    svg: () => tag(14) + qcard('Use this identity for numbers n times,',
      fm(485, 190, '(u − v)² = u² − 2uv + v²', { a: 'middle', s: 28 }) + t(485, 250, 'to prove that, for U and V in ℝⁿ,', { a: 'middle', s: 20 }) +
      fm(485, 310, '‖U − V‖² = ‖U‖² + ‖V‖² − 2U · V', { a: 'middle', s: 28, c: 'c' })) + pause('Your turn.') });

  const C14 = [60, 236, 276, 400, 540];
  const r14 = (y, k) => fm(C14[0], y, `(u${k} − v${k})²`, { s: 19 }) + fm(C14[1], y, '=', { s: 19 }) + fm(C14[2], y, `u${k}²`, { s: 19 }) + fm(C14[3], y, `− 2u${k}v${k}`, { s: 19 }) + fm(C14[4], y, `+ v${k}²`, { s: 19 });
  add({ s: 17, d: 30, ti: 'W: add the rows', b: '2.P14.W, 2.P14.T',
    tech: 'One row per entry, aligned in columns: (uₖ − vₖ)² = uₖ² − 2uₖvₖ + vₖ². Rows 2 to n stack underneath, with a ⋮ row. A rule is drawn, and each column sums below it in teal: the left to ‖U − V‖², then ‖U‖², −2U · V and ‖V‖². Green box. Toolkit row "norm · dot product" glows.',
    mo: ['The identity for the first entries.', 'Rows 2 to n stack underneath, one per entry.', 'Add down the columns: the left sums to ‖U − V‖².', 'The right columns sum to ‖U‖², −2U · V and ‖V‖². ✓', 'Banner: in plain words.'],
    vo: 'Write the identity once for each entry, and add them up. The left side adds up to the length of U minus V, squared. On the right, the columns add up to the length of U squared, minus twice the dot product, plus the length of V squared. An identity for numbers, added up n times, becomes an identity for vectors.',
    why: 'Shows the column sums literally: each column is one of the vector quantities.',
    svg: () => tag(14) + strip('Use (u − v)² = u² − 2uv + v² n times to prove ‖U − V‖² = ‖U‖² + ‖V‖² − 2U · V.') + kit(KE, 0) +
      r14(160, '₁') +
      frag(1, r14(196, '₂') + fm(110, 228, '⋮', { s: 19, c: 'd' }) + fm(310, 228, '⋮', { s: 19, c: 'd' }) + r14(262, 'ₙ') + jt(680, 212, 'one row per entry')) +
      frag(2, line(50, 282, 660, 282, 'p', { sw: 1.5 }) + t(36, 290, '+', { s: 20, c: 'p' }) + box(48, 138, 168, 134, 'c', { fo: 0.04, rx: 6 }) + fm(C14[0], 320, '‖U − V‖²', { s: 20, c: 'c' })) +
      frag(3, fm(C14[1], 320, '=', { s: 20 }) + fm(C14[2], 320, '‖U‖²', { s: 20, c: 'c' }) + fm(C14[3], 320, '− 2U · V', { s: 20, c: 'c' }) + fm(C14[4], 320, '+ ‖V‖²', { s: 20, c: 'c' }) +
        check(680, 321) + ans(70, 400, '‖U − V‖² = ‖U‖² + ‖V‖² − 2U · V', 22)) +
      bn(4, 'An identity for numbers, added up n times, becomes an identity for vectors.') });

  /* ============ P15 · The far corner of a cube ============ */
  add({ s: 18, d: 24, ti: 'Q: the far corner of a cube', b: '2.P15.Q',
    tech: Q,
    mo: QMO('The card: the cube 0 ≤ xₖ ≤ c in ℝⁿ, and three parts.'),
    vo: 'Problem fifteen. Take a cube in n dimensions with edge c. Which point is farthest from the origin? How big can c be if that point is on the unit sphere? And what happens to c as the dimension grows? Try it. [4 s]',
    why: 'A computation with a surprise at the end: high-dimensional cubes are strange.',
    svg: () => tag(15) + qcard('The cube in ℝⁿ with edge c > 0: all X with 0 ≤ xₖ ≤ c.',
      t(140, 180, '(a)', { s: 17, c: 'd' }) + t(184, 180, 'Find the point P of the cube with the largest norm: the far corner.', { s: 18 }) +
      t(140, 250, '(b)', { s: 17, c: 'd' }) + t(184, 250, 'For what c is P on the unit sphere, ‖P‖ = 1?', { s: 18 }) +
      t(140, 320, '(c)', { s: 17, c: 'd' }) + t(184, 320, 'Keeping P on the unit sphere, what happens to c as n grows?', { s: 18 })) + pause('Try it.') });

  // n = 3: an oblique cube whose far corner lands on the drawn circle (k = 0.35, 0.25 keeps the projected diagonal at 0.9925 edges)
  const c3 = 1 / Math.sqrt(3), u15 = 66 / (c3 * Math.hypot(1 - 0.35, 1 - 0.25));
  add({ s: 18, d: 44, ti: 'W: the far corner, then the dimension', b: '2.P15.W, 2.P15.T',
    tech: 'Working on the left; a small table for (c). On the right: a square in the unit circle (n = 2), a cube in the unit sphere (n = 3, oblique, the far corner on the outline), then for n = 100 only the number list. Toolkit row "norm · dot product" glows.',
    mo: ['‖X‖² is a sum of squares.', 'Each square is largest at xₖ = c: P = (c, …, c), ‖P‖ = c√n.', '(b) c√n = 1: c = 1/√n.', '(c) n = 2: 0.707; n = 3: 0.577; n = 100: 0.1. So c → 0.', 'Pictures: square in circle, cube in sphere, then only the number list.', 'Banner: in plain words.'],
    vo: 'The norm squared is a sum of squares, and each one is biggest at c. So the far corner is c in every entry, at distance c root n. For that to be one, c is one over root n. In a hundred dimensions, that\'s a cube with edge one tenth. As n grows, c shrinks to zero. In high dimensions, a cube that fits in the unit ball is tiny, because its far corner is root n edges away.',
    why: 'The algebra is short; the payoff is the shrinking cube.',
    svg: () => {
      const Ms = plane(600, 330, 70), M3 = iso(790, 330, u15, { kx: 0.35, ky: 0.25 });
      const cu = [[0, 0, 0], [c3, 0, 0], [0, c3, 0], [0, 0, c3], [c3, c3, 0], [c3, 0, c3], [0, c3, c3], [c3, c3, c3]];
      const ce = [[0, 1], [0, 2], [0, 3], [1, 4], [1, 5], [2, 4], [2, 6], [3, 5], [3, 6], [4, 7], [5, 7], [6, 7]];
      const [fx, fy] = M3(c3, c3, c3), [ox, oy] = M3(0, 0, 0);
      return tag(15) + strip('Cube 0 ≤ xₖ ≤ c in ℝⁿ. (a) far corner P? (b) c with ‖P‖ = 1? (c) as n grows?') + kit(KE, 0) +
        fm(40, 150, '‖X‖² = x₁² + x₂² + … + xₙ²', { s: 19 }) +
        frag(1, jt(40, 176, 'each term is largest when xₖ = c') + ans(50, 220, 'P = (c, c, …, c),  ‖P‖ = c√n', 19)) +
        frag(2, t(40, 270, '(b)', { s: 15, c: 'd' }) + fm(80, 270, 'c√n = 1', { s: 19 }) + ans(230, 270, 'c = 1/√n', 19)) +
        frag(3, t(40, 318, '(c)', { s: 15, c: 'd' }) + fm(80, 318, 'n = 2     c ≈ 0.707', { s: 17 }) + fm(80, 346, 'n = 3     c ≈ 0.577', { s: 17 }) + fm(80, 374, 'n = 100   c = 0.1', { s: 17 }) +
          ans(90, 424, 'c → 0 as n grows', 20)) +
        frag(4, `<circle cx="${Ms.ox}" cy="${Ms.oy}" r="70" fill="none" stroke="${D.col('c')}" stroke-width="1.8"/>` + poly(Ms, [[0, 0], [Math.SQRT1_2, 0], [Math.SQRT1_2, Math.SQRT1_2], [0, Math.SQRT1_2]], 'b', { fo: 0.15 }) +
          dot(Ms, [Math.SQRT1_2, Math.SQRT1_2], 'a', { r: 4 }) + cap(600, 430, 'n = 2', { a: 'middle', s: 13 }) +
          `<circle cx="${ox}" cy="${oy}" r="${D.n1(Math.hypot(fx - ox, fy - oy))}" fill="none" stroke="${D.col('c')}" stroke-width="1.8"/>` +
          ce.map(([a, b]) => seg3(M3, cu[a], cu[b], 'b', { sw: 1.6 })).join('') + `<circle cx="${fx}" cy="${fy}" r="4" fill="${D.col('a')}"/>` + cap(790, 430, 'n = 3', { a: 'middle', s: 13 }) +
          cap(560, 470, 'n = 100:', { s: 13 }) + cells(624, 450, ['0.1', '0.1', '0.1', '…', '0.1'], { w: 48, h: 28, s: 13 }) + jt(890, 470, '100 entries')) +
        bn(5, 'In high dimensions, a cube that fits in the unit ball is tiny: its far corner is √n edges away.');
    } });

  /* ============ P16 · Two perpendicular directions ============ */
  add({ s: 19, d: 16, ti: 'Q: two perpendicular directions', b: '2.P16.Q',
    tech: Q,
    mo: QMO('The card: W₁ = (1, 1, 1, 0), W₂ = (0, 1, 1, 1).'),
    vo: 'Problem sixteen. Find two independent vectors that are perpendicular to both of these. Your turn. [4 s]',
    why: 'Orthogonality as a system of equations, with free choices.',
    svg: () => tag(16) + qcard('Find two independent vectors orthogonal to both',
      fm(485, 230, 'W₁ = (1, 1, 1, 0)     W₂ = (0, 1, 1, 1)', { a: 'middle', s: 28 })) + pause('Your turn.') });

  add({ s: 19, d: 34, ti: 'W: two free choices', b: '2.P16.W, 2.P16.T',
    tech: 'The two equations type in, then their solution with v₂ and v₃ in amber (free). Two choices give two answers; the green box. Then on the right the two answers as rows of cells, their middle entries lit amber, and four dot-product checks tick in, teal. Toolkit row "orthogonal" glows.',
    mo: ['V · W₁ = 0 and V · W₂ = 0: two equations.', 'v₁ = v₄ = −(v₂ + v₃), with v₂ and v₃ free.', 'Choose (v₂, v₃) = (1, 0), then (0, 1).', 'Two answers.', 'Independent: their middle entries are (1, 0) and (0, 1). The dot checks tick in.', 'Banner: in plain words.'],
    vo: "Perpendicular to both means two equations. They give v one and v four in terms of v two and v three, which are free. Choose one, zero and then zero, one, and you get two answers. Their middle entries show they're independent. Two equations in four unknowns leave two free choices, and each gives an independent answer.",
    why: 'Shows where independence comes from: one free choice at a time.',
    svg: () => tag(16) + strip('Find two independent vectors orthogonal to W₁ = (1, 1, 1, 0) and W₂ = (0, 1, 1, 1).') + kit(KE, 1) +
      fm(40, 150, 'V · W₁ = v₁ + v₂ + v₃ = 0', { s: 18 }) + fm(40, 180, 'V · W₂ = v₂ + v₃ + v₄ = 0', { s: 18 }) +
      frag(1, fm(40, 228, 'v₁ = v₄ = −({a|v₂} + {a|v₃})', { s: 18 }) + jt(340, 228, 'v₂, v₃ free') + fm(40, 260, 'V = (−v₂ − v₃, {a|v₂}, {a|v₃}, −v₂ − v₃)', { s: 18 })) +
      frag(2, fm(40, 306, '(v₂, v₃) = (1, 0):  (−1, 1, 0, −1)', { s: 17 }) + fm(40, 336, '(v₂, v₃) = (0, 1):  (−1, 0, 1, −1)', { s: 17 })) +
      frag(3, ans(50, 394, '(−1, 1, 0, −1)  and  (−1, 0, 1, −1)', 20)) +
      frag(4, cells(640, 150, ['−1', '1', '0', '−1'], { w: 52, h: 38, s: 17, hi: { 1: 'a', 2: 'a' } }) + cells(640, 196, ['−1', '0', '1', '−1'], { w: 52, h: 38, s: 17, hi: { 1: 'a', 2: 'a' } }) +
        jt(640, 256, 'middle entries (1, 0) and (0, 1):\nneither is a multiple of the other') +
        [['W₁ · 1st: −1 + 1 + 0 + 0 = 0'], ['W₂ · 1st: 0 + 1 + 0 − 1 = 0'], ['W₁ · 2nd: −1 + 0 + 1 + 0 = 0'], ['W₂ · 2nd: 0 + 0 + 1 − 1 = 0']].map(([s], i) =>
          fm(600, 320 + i * 28, s, { s: 14, c: 'c' }) + check(890, 321 + i * 28, 'g', 16)).join('')) +
      bn(5, 'Two equations in four unknowns leave two free choices, and each gives an independent answer.') });

  /* ============ P17 · An icosahedron in a cube ============ */
  const h17 = (Math.sqrt(5) - 1) / 2;
  // vertices: (1, 1, 1) + cyclic shifts of (±1, ±h, 0): one edge centred on each face of the cube
  const V17 = [];
  for (const a of [1, -1]) for (const b of [1, -1]) { V17.push([1 + a, 1 + b * h17, 1], [1, 1 + a, 1 + b * h17], [1 + b * h17, 1, 1 + a]); }
  const E17 = [];
  V17.forEach((p, i) => V17.forEach((q, j) => { if (j > i && Math.abs((p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2 - 4 * h17 * h17) < 1e-6) E17.push([p, q]); }));
  const K17 = { A: [2, 1 - h17, 1], B: [2, 1 + h17, 1], C: [1 - h17, 1, 2], D: [1 + h17, 1, 2] };
  const CUBE = [[0, 0, 0], [2, 0, 0], [0, 2, 0], [0, 0, 2], [2, 2, 0], [2, 0, 2], [0, 2, 2], [2, 2, 2]];
  const CE = [[0, 1], [0, 2], [0, 3], [1, 4], [1, 5], [2, 4], [2, 6], [3, 5], [3, 6], [4, 7], [5, 7], [6, 7]];
  const LO17 = { A: [-26, 6], B: [10, 6], C: [-6, -12], D: [-24, -8] };
  const pic17 = (M, o = {}) => axes3(M, [2.5, 2.35, 2.45]) + CE.map(([a, b]) => seg3(M, CUBE[a], CUBE[b], 's', { sw: 1.2, op: 0.6 })).join('') +
    E17.map(([p, q]) => seg3(M, p, q, 'v', { sw: 1.3, op: 0.55 })).join('') +
    Object.entries(K17).map(([k, p]) => { const [x, y] = M(...p); return `<circle cx="${x}" cy="${y}" r="5" fill="${D.col('b')}"/>` + t(x + LO17[k][0], y + LO17[k][1], k, { s: 17, c: 'b', w: 800 }); }).join('');
  add({ s: 20, d: 30, ti: 'Q: an icosahedron in a cube', b: '2.P17.Q',
    tech: Q + ' The picture is redrawn in the oblique 3-D projection: the cube 0 ≤ x, y, z ≤ 2 in slate, the icosahedron\'s 30 edges in faint lilac, and A, B (on the face x = 2, the face toward the viewer) and C, D (on the top face) in blue.',
    mo: QMO('The card: the icosahedron in the cube, A and B given; four parts.'),
    vo: 'Problem seventeen. A regular icosahedron fits snugly in a cube of side two. Two of its corners, A and B, are on the front face, a distance h either side of the centre. Find the corners C and D on the top face, the distances A B and A D, and then h. Try it. [4 s]',
    why: 'The set\'s showpiece: coordinates and the length formula find a famous shape.',
    svg: () => tag(17) + qcard('A regular icosahedron sits inside the cube 0 ≤ x, y, z ≤ 2.',
      pic17(iso(260, 325, 80, { kx: 0.5, ky: 0.32 })) + cap(490, 384, 'a regular icosahedron: twenty equilateral triangle faces', { s: 13 }) +
      fm(490, 158, 'A = (2, 1 − h, 1),  B = (2, 1 + h, 1)', { s: 16 }) + t(490, 184, 'on the face x = 2, with h > 0;', { s: 16 }) + t(490, 206, 'C and D are on the top face z = 2.', { s: 16 }) +
      [['(a)', 'Find C and D in terms of h.'], ['(b)', 'Find the distance AB.'], ['(c)', 'Find the distance AD.'], ['(d)', 'Find h.']].map(([l, s], i) =>
        t(490, 248 + i * 32, l, { s: 16, c: 'd' }) + t(526, 248 + i * 32, s, { s: 17 })).join('')) + pause('Try it.') });

  const M17 = iso(230, 380, 92, { kx: 0.5, ky: 0.32 });
  const face = (pts, c) => poly3(M17, pts, c, { fo: 0.1, sw: 0 });
  const hiE = (p, q, c, l, lo) => seg3(M17, p, q, c, { sw: 4 }) + (l ? (() => { const [x1, y1] = M17(...p), [x2, y2] = M17(...q); return t((x1 + x2) / 2 + lo[0], (y1 + y2) / 2 + lo[1], l, { s: 15, c, w: 700, m: 1 }); })() : '');
  add({ s: 20, d: 38, ti: 'W: (a), (b), (c)', b: '2.P17.W1',
    tech: 'The picture on the left turns slowly (the storyboard shows one view). The front face x = 2 tints amber with the edge AB on it; the top face z = 2 tints teal with the edge CD running along x. The working types on the right. Toolkit row "norm · dot product" glows.',
    mo: ['The cube and the icosahedron.', 'One edge sits centred on each face: AB along y on the front, CD along x on the top.', '(a) C = (1 − h, 1, 2), D = (1 + h, 1, 2).', '(b) AB = 2h.', '(c) D − A = (h − 1, h, 1), so AD² = 2h² − 2h + 2.'],
    vo: 'Each face of the cube holds one edge of the icosahedron, centred on that face. On the top, the edge runs front to back, so C and D are one minus h and one plus h along x. A B is just two h. For A D, subtract the points and use the length formula.',
    why: 'Reads the coordinates off the symmetry, then measures.',
    svg: () => tag(17) + strip('Icosahedron in the cube 0 ≤ x, y, z ≤ 2;  A = (2, 1 − h, 1), B = (2, 1 + h, 1).') + kit(KE, 0) +
      frag(1, face([[2, 0, 0], [2, 2, 0], [2, 2, 2], [2, 0, 2]], 'a') + face([[0, 0, 2], [2, 0, 2], [2, 2, 2], [0, 2, 2]], 'c')) +
      pic17(M17) +
      frag(1, hiE(K17.A, K17.B, 'a') + hiE(K17.C, K17.D, 'c') + t(480, 150, 'one edge lies centred on each face of the cube:', { s: 16 }) +
        t(480, 176, 'front (x = 2): AB along y.  top (z = 2): CD along x.', { s: 16 })) +
      frag(2, t(480, 226, '(a)', { s: 15, c: 'd' }) + ans(530, 226, 'C = (1 − h, 1, 2),  D = (1 + h, 1, 2)', 17)) +
      frag(3, t(480, 280, '(b)', { s: 15, c: 'd' }) + fm(520, 280, 'AB = (1 + h) − (1 − h)', { s: 17 }) + ans(530, 316, 'AB = 2h', 19)) +
      frag(4, t(480, 370, '(c)', { s: 15, c: 'd' }) + fm(520, 370, 'D − A = (h − 1, h, 1)', { s: 17 }) + fm(520, 400, 'AD² = (1 − h)² + h² + 1', { s: 17 }) + ans(530, 440, 'AD² = 2h² − 2h + 2', 19) +
        hiE(K17.A, K17.D, 'c')) });

  add({ s: 20, d: 36, ti: 'W: (d), equal edges', b: '2.P17.W2, 2.P17.T',
    tech: 'The same picture, with AB and AD both lit teal: equal edges. The equation solves on the right, line by line; the negative root is struck in red. Green box, then a grey caption with the golden ratio. Toolkit row "norm · dot product" glows.',
    mo: ['AB and AD lit teal: both are edges of the solid.', 'Regular: every edge has the same length, so AD² = AB².', '2h² − 2h + 2 = 4h², so h² + h − 1 = 0.', 'h = (−1 ± √5)/2; take the positive root.', 'h = (√5 − 1)/2 ≈ 0.618; each edge is 2h = √5 − 1 ≈ 1.236.', 'Caption: 1/h = (1 + √5)/2, the golden ratio.', 'Banner: in plain words.'],
    vo: 'All twenty faces are equilateral, so A D equals A B. Set the squares equal and you get h squared plus h minus one equals zero. The positive root is root five minus one, over two: about point six one eight. Its reciprocal is the golden ratio. Symmetry placed the corners, and one equal-edges equation found the shape.',
    why: 'One equation closes the problem, with a famous number at the end.',
    svg: () => tag(17) + strip('Icosahedron in the cube 0 ≤ x, y, z ≤ 2. (d) Find h.') + kit(KE, 0) +
      pic17(M17) + hiE(K17.A, K17.B, 'c', 'AB', [-10, 26]) + hiE(K17.A, K17.D, 'c', 'AD', [-36, 4]) +
      fm(480, 150, 'AB² = 4h²,   AD² = 2h² − 2h + 2', { s: 17 }) +
      frag(1, t(480, 196, 'regular: every edge has the same length', { s: 16 }) + fm(480, 226, 'AD² = AB²', { s: 19 })) +
      frag(2, fm(480, 272, '2h² − 2h + 2 = 4h²', { s: 19 }) + fm(480, 304, 'h² + h − 1 = 0', { s: 19 })) +
      frag(3, fm(480, 350, 'h = (−1 ± √5)/2', { s: 19 }) + jt(700, 350, 'h > 0: take +')) +
      frag(4, ans(490, 404, 'h = (√5 − 1)/2 ≈ 0.618', 20) + fm(480, 442, 'edge 2h = √5 − 1 ≈ 1.236', { s: 16, c: 'p' })) +
      frag(5, cap(480, 474, '1/h = (1 + √5)/2, the golden ratio', { s: 14 })) +
      bn(6, 'Symmetry placed the corners, and one equal-edges equation found the shape.') });

  /* ============ P18 · The reverse triangle inequality ============ */
  add({ s: 21, d: 22, ti: 'Q: the reverse triangle inequality', b: '2.P18.Q',
    tech: Q,
    mo: QMO('The card: four inequalities, three for numbers and one for vectors.'),
    vo: 'Last one, problem eighteen. Use the triangle inequality to prove these four, three about numbers and one about vectors. Your turn. [4 s]',
    why: 'A short chain of proofs, each a step on the last.',
    svg: () => tag(18) + qcard('Use the triangle inequality to prove:',
      qrow(330, 170, '(a)', '|a| ≤ |a − b| + |b|') + qrow(330, 225, '(b)', '|a| − |b| ≤ |a − b|') +
      qrow(330, 280, '(c)', '||a| − |b|| ≤ |a − b|') + qrow(330, 335, '(d)', '|‖X‖ − ‖Y‖| ≤ ‖X − Y‖') +
      cap(485, 380, 'for numbers a, b, and for X, Y in ℝⁿ', { a: 'middle', s: 14 })) + pause('Your turn.') });

  const M18 = plane(640, 440, 52), X18 = [2.4, 4.4], Y18 = [5, 0.9];
  add({ s: 21, d: 44, ti: 'W: one detour, read four ways', b: '2.P18.W, 2.P18.T',
    tech: 'The chain types in on the left, one step per beat, reasons in grey. For (d), a triangle 0, Y, X on the right, its three sides labelled in teal: ‖X‖, ‖Y‖, ‖X − Y‖. Toolkit row "triangle inequality" glows.',
    mo: ['a = (a − b) + b.', '(a) The triangle inequality.', '(b) Subtract |b|.', '(c) Swap a and b; both signs are bounded.', '(d) The same three steps, from X = (X − Y) + Y; the triangle 0, Y, X.', 'Banner: in plain words.'],
    vo: "Write a as a minus b, plus b, and apply the triangle inequality. Subtract the length of b. Then swap a and b to get the other sign, and together they bound the absolute value. For vectors, the same three steps work word for word. In the triangle, it says two sides can't differ by more than the third. Two sides of a triangle can't differ by more than the third side.",
    why: 'Shows the reverse inequality as the ordinary one, rearranged, and as a picture.',
    svg: () => tag(18) + strip('Use the triangle inequality to prove (a)–(c) for numbers and (d) for vectors.') + kit(KE, 3) +
      fm(40, 150, 'a = (a − b) + b', { s: 19 }) +
      frag(1, t(40, 196, '(a)', { s: 15, c: 'd' }) + fm(80, 196, '|a| ≤ |a − b| + |b|', { s: 19 }) + jt(340, 196, 'triangle inequality') + check(500, 197, 'g', 18)) +
      frag(2, t(40, 236, '(b)', { s: 15, c: 'd' }) + fm(80, 236, '|a| − |b| ≤ |a − b|', { s: 19 }) + jt(340, 236, 'subtract |b|') + check(500, 237, 'g', 18)) +
      frag(3, t(40, 276, '(c)', { s: 15, c: 'd' }) + fm(80, 276, '|b| − |a| ≤ |b − a| = |a − b|', { s: 17 }) + jt(420, 276, 'swap a and b') +
        ans(90, 318, '||a| − |b|| ≤ |a − b|', 19) + jt(350, 318, 'both signs are bounded')) +
      frag(4, t(40, 372, '(d)', { s: 15, c: 'd' }) + fm(80, 372, 'X = (X − Y) + Y,  then the same steps', { s: 17 }) + ans(90, 420, '|‖X‖ − ‖Y‖| ≤ ‖X − Y‖', 20) +
        poly(M18, [[0, 0], Y18, X18], 'c', { fo: 0.06, sw: 1 }) + vec(M18, [0, 0], X18, 'b', { l: 'X', lo: [-6, -10] }) + vec(M18, [0, 0], Y18, 'b', { l: 'Y', lo: [8, 6] }) +
        dot(M18, [0, 0], 'p', { l: '0', lo: [-16, 16] }) +
        t(M18(1.2, 2.2)[0] - 40, M18(1.2, 2.2)[1], '‖X‖', { s: 15, c: 'c', w: 700, m: 1 }) + t(M18(2.5, 0.45)[0], M18(2.5, 0.45)[1] + 24, '‖Y‖', { s: 15, c: 'c', w: 700, m: 1 }) +
        t(M18(3.7, 2.65)[0] + 12, M18(3.7, 2.65)[1], '‖X − Y‖', { s: 15, c: 'c', w: 700, m: 1 })) +
      bn(5, "Two sides of a triangle can't differ by more than the third side.") });

  /* ============ S1 · Outro ============ */
  add({ s: 22, d: 20, ti: 'Eighteen answers', b: '2.S1',
    tech: 'The eighteen green answer boxes, each shrunk to a small tile with its problem number and a ✓, fill a 3 × 6 grid in order (about 0.15 s apart), coloured by set: lilac for problems 1–2, blue for 3–10, teal for 11–18. Then they fade back and the title card comes up, with the countdown ring as its logo, and holds ~1.5 s.',
    mo: ['The frame clears.', 'Eighteen ticks fill a 3 × 6 grid.', 'Title: Pause and Plot: Any Number of Dimensions, with the ring as its logo.'],
    vo: "That's all eighteen. If one tripped you up, go back to its four seconds and try it again before you watch the answer.",
    why: 'Closes the loop on the promise, and invites a second try.',
    svg: () => frag(1, [...Array(18)].map((_, k) => { const x = 175 + (k % 6) * 110, y = 80 + Math.floor(k / 6) * 66;
      return box(x, y, 90, 50, k < 2 ? 'v' : k < 10 ? 'b' : 'c', { fo: 0.08 }) + t(x + 30, y + 32, String(k + 1), { a: 'middle', s: 18, w: 700 }) + check(x + 64, y + 33, 'g', 20); }).join('')) +
      frag(2, ring(500, 380, 4, { r: 30 }) + t(500, 470, 'Pause and Plot', { a: 'middle', s: 44, w: 800 }) + t(500, 506, 'Any Number of Dimensions', { a: 'middle', s: 22, c: 'b', w: 700 })) });

  let acc = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = acc; acc += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: acc };
})(typeof window !== 'undefined' ? window : globalThis);
