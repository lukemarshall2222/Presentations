/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen · b: outline beat ids
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions its source text. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, fm, box, pill, arr, line, frag, fragOut, stamp, card, result, check, cross, strike, ring, plane, grid, vec, dot, poly, seg, arc, rmark,
    iso, axes3, vec3, poly3, seg3, cells, mat, machine, banner, pl, samp, curve, wire, ring3, sph, circ, hole, field, sector, ringSolid, machineN } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'Many in, many out', fam: 'fn' },
    { id: 'S2', name: 'Linear functions and the size of a matrix', fam: 'fn' },
    { id: 'S3', name: 'Picturing many-in, one-out', fam: 'pi' },
    { id: 'S4', name: 'Curves and arrow fields', fam: 'pi' },
    { id: 'S5', name: 'Continuity', fam: 'co' },
    { id: 'S6', name: 'Building continuous functions', fam: 'co' },
    { id: 'S7', name: 'The shape of a set', fam: 'se' },
    { id: 'S8', name: 'Highest and lowest', fam: 'ex' },
    { id: 'S9', name: 'Uniform continuity', fam: 'co' },
    { id: 'S10', name: 'Coordinates that fit the shape', fam: 'cd' },
    { id: 'S11', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  const add = f => F.push(f);
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const pause = (f, cue = 'Your turn.', x = 930, y = 62, cx = 500, cy = 470) => frag(f, ring(x, y, 4, { l: 'pause · 4 s' }) + t(cx, cy, cue, { a: 'middle', s: 22, c: 'a', w: 700 }));
  const PAUSE = 'Template pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  const PI = Math.PI;

  // the cold-open function: (x² − y²)/(x² + y²) = cos 2θ, constant along every ray from the origin
  const crease = (r, th) => Math.cos(2 * th);
  const ZK = 0.55;
  const creaseSurf = (M, o = {}) => wire(M, crease, { r0: 0.14, r1: 2, rings: [0.6, 1.2, 2], spokes: 32, zk: o.zk || ZK, c: o.c || 'a', op: 0.45 }) + ring3(M, 0.14, 0, 'r', { sw: 2 });
  // a little floor patch for iso scenes
  const floor = (M, L = 2.2, o = {}) => poly3(M, [[-L, -L, 0], [L, -L, 0], [L, L, 0], [-L, L, 0]], 's', { fo: o.fo != null ? o.fo : 0.04, sw: 1 });
  // a readout pill: label + value
  const readout = (x, y, lab, val, c = 'a') => t(x, y, lab, { s: 16, c: 'd' }) + fm(x + 210, y, val, { s: 20, c, w: 700 });

  /* ============ S0 · Cold open ============ */
  const M1 = iso(300, 300, 100, { kx: 0.45, ky: 0.55 });
  const walk = (th, c) => curve(M1, [[2 * Math.cos(th), 2 * Math.sin(th), ZK * crease(2, th)], [0.16 * Math.cos(th), 0.16 * Math.sin(th), ZK * crease(2, th)]], c, { sw: 3 }) +
    [1.8, 1.2, 0.6].map(r => { const [x, y] = M1(r * Math.cos(th), r * Math.sin(th), ZK * crease(r, th)); return `<circle cx="${x}" cy="${y}" r="6" fill="${D.col(c)}"/>`; }).join('');
  add({ s: 0, d: 30, ti: 'Walk in from three directions', b: 'S0.1',
    tech: 'The surface of (x² − y²)/(x² + y²) as a light amber wireframe in polar mesh (it is cos 2θ, so every spoke is level), with a red hollow ring at the origin where it is undefined. A blue dot walks in along the x-axis while a readout prints 1, 1, 1; then along the y-axis (−1, −1, −1); then along the diagonal (0, 0, 0). The three walk paths stay drawn as dotted trails.',
    mo: ['A surface with a hole at the centre.', 'Walk in along the x-axis: height 1, 1, 1.', 'Walk in along the y-axis: height −1, −1, −1.', 'Walk in along the diagonal: height 0, 0, 0.'],
    vo: "Walk toward the centre of this surface along one line, and its height is always one. Come in along a line at right angles, and it's always minus one. Along the diagonal, always zero.",
    why: 'A concrete, visual puzzle that only exists with two or more inputs; it is paid off in S6.',
    svg: () => floor(M1) + creaseSurf(M1) +
      frag(1, walk(0, 'b') + readout(620, 170, 'along the x-axis', '1, 1, 1')) +
      frag(2, walk(PI / 2, 'b') + readout(620, 230, 'along the y-axis', '−1, −1, −1')) +
      frag(3, walk(PI / 4, 'b') + readout(620, 290, 'along the diagonal', '0, 0, 0')) });

  add({ s: 0, d: 20, ti: 'What goes at the centre?', b: 'S0.2',
    tech: 'Same surface, smaller, on the left. A big "?" hangs over the hole. Candidate values 1, 0 and −1 drop toward the hole one after another and each bounces off with a red ✗. Then the topic line types in.',
    mo: ['What height belongs at the centre?', 'Try 1, 0, −1: none of them fits.', 'One variable: two directions to come from. Two variables: infinitely many.', 'Today: functions of several variables: pictures, and continuity.'],
    vo: "So what height belongs at the centre? With one variable, a function only has two directions to come from. With two, it has infinitely many, and they don't have to agree. Today: functions with several inputs, how to picture them, and what it really means for them to be continuous.",
    why: 'States the question the continuity half of the video answers.',
    svg: () => {
      const M = iso(250, 310, 85, { kx: 0.45, ky: 0.55 });
      return floor(M) + creaseSurf(M) + t(250, 160, '?', { a: 'middle', s: 64, c: 'r', w: 800 }) +
        frag(1, ['1', '0', '−1'].map((v, i) => fm(560 + i * 110, 150, v, { a: 'middle', s: 34, c: 'a' }) + cross(560 + i * 110, 200)).join('') + cap(670, 240, 'none of them fits', { a: 'middle', c: 'r' })) +
        frag(2, t(500, 330, 'one variable: 2 directions to come from', { s: 18, c: 'p' }) + t(500, 365, 'two variables: infinitely many', { s: 18, c: 'a', w: 700 })) +
        frag(3, t(500, 470, 'Functions of several variables', { a: 'middle', s: 30, w: 800 }) + cap(500, 500, 'how to picture them · what continuity really means', { a: 'middle' }));
    } });

  /* ============ S1 · Many in, many out ============ */
  const blob = (cx, cy, rx, ry, c, o = {}) => pl(samp(a => [cx + rx * Math.cos(a) * (1 + 0.12 * Math.sin(3 * a + (o.ph || 0))), cy + ry * Math.sin(a) * (1 + 0.1 * Math.cos(2 * a))], 0, 2 * PI, 72), c, { fill: c, fo: o.fo != null ? o.fo : 0.12, sw: 2, dash: o.dash });
  add({ s: 1, d: 40, ti: 'A machine with more slots', b: 'S1.1',
    tech: 'The Machine debuts with three blue input slots and two amber output spouts: F : D ⊂ ℝⁿ → ℝᵐ. A blue blob D (the domain) on the left feeds it; an amber blob F(D) (the range) sits inside a grey ℝᵐ frame on the right. A card for the area function shows a domain restricted by the setting. Last, two small diagrams: one to one (two dots to two dots) and onto B (B filled completely).',
    mo: ['F : D ⊂ ℝⁿ → ℝᵐ: n numbers in, m numbers out.', 'The domain D: where the rule makes sense. The range F(D): everything that comes out.', 'Context can shrink the domain: a(x, y) = xy, the area of a rectangle, needs x > 0 and y > 0.', 'One to one: different inputs, different outputs. Onto B: every point of B is hit.'],
    vo: "A function can take in a list of n numbers and give back a list of m. Its domain is the set of inputs where the rule makes sense, unless the setting cuts it down: the area of a rectangle, x times y, only makes sense for positive sides. Its range is everything that comes out. It's one to one if different inputs always give different outputs, and onto a set B if every point of B gets hit.",
    why: 'Fixes the vocabulary of the whole video on one picture.',
    svg: () => fm(500, 60, 'F : D ⊂ ℝⁿ → ℝᵐ', { a: 'middle', s: 26, c: 'v' }) + machineN(425, 120, 3, 2, { l: 'F', it: 1, ls: 40 }) +
      frag(1, blob(220, 175, 120, 70, 'b') + t(220, 182, 'D', { a: 'middle', s: 26, c: 'b', w: 800 }) + cap(220, 270, 'domain: where the rule makes sense', { a: 'middle', c: 'b' }) +
        box(650, 95, 300, 170, 's', { fo: 0.03 }) + cap(940, 115, 'ℝᵐ', { a: 'end' }) + blob(790, 180, 95, 55, 'a', { ph: 1 }) + t(790, 187, 'F(D)', { a: 'middle', s: 22, c: 'a', w: 800 }) + cap(800, 290, 'range: everything that comes out', { a: 'middle', c: 'a' }) +
        arr(345, 175, 405, 175, 'b') + arr(595, 175, 690, 178, 'a')) +
      frag(2, card(40, 330, 420, 110, 'The setting can shrink the domain', ['a(x, y) = xy   area of an x by y rectangle', 'domain: x > 0 and y > 0'], 'b')) +
      frag(3, box(500, 330, 220, 150, 's', { fo: 0.04 }) + t(610, 355, 'one to one', { a: 'middle', s: 16, w: 700 }) +
        `<circle cx="540" cy="400" r="6" fill="${D.col('b')}"/><circle cx="540" cy="445" r="6" fill="${D.col('b')}"/><circle cx="680" cy="400" r="6" fill="${D.col('a')}"/><circle cx="680" cy="445" r="6" fill="${D.col('a')}"/>` +
        arr(550, 400, 670, 400, 'd', { sw: 1.6, h: 8 }) + arr(550, 445, 670, 445, 'd', { sw: 1.6, h: 8 }) + check(610, 470, 'g', 18) +
        box(740, 330, 220, 150, 's', { fo: 0.04 }) + t(850, 355, 'onto B', { a: 'middle', s: 16, w: 700 }) + blob(850, 420, 70, 40, 'a', { fo: 0.35, ph: 2 }) + t(850, 427, 'B: all hit', { a: 'middle', s: 14, c: 'i', w: 700 })) });

  add({ s: 1, d: 40, ti: 'One machine is m machines', b: 'S1.2',
    tech: 'The big Machine F splits along seams into three stacked small machines f₁, f₂, f₃, each with one amber output. Then constant functions on a small card. Last, the composite: machine G hands its two outputs to machine f; the chain is relabelled f ∘ G.',
    mo: ['F takes X and gives three numbers.', 'Split it open: three small machines, F(X) = (f₁(X), f₂(X), f₃(X)), the component functions.', 'Constant functions: f(x, y) = 7, G(x, y) = (8, 3, 2).', 'Chain two machines: G(x, y, z) = (x², y² + z²) into f(u, v) = uv gives f ∘ G = x²(y² + z²).'],
    vo: "Every function like this is really a list of ordinary number-valued functions, one per output: its component functions. That simple fact will do a lot of work. The simplest examples are constants, like the function that's always seven, or always eight, three, two. And machines can be chained: feed G's outputs, x squared and y squared plus z squared, into f, which multiplies them, and you get x squared times y squared plus z squared. That's f after G, the composite.",
    why: 'The component split is the tool that later makes continuity checkable one number at a time (S5).',
    svg: () => fm(60, 175, 'X', { s: 28, c: 'b', w: 700 }) + arr(95, 168, 128, 168, 'b') +
      fragOut(1, machineN(145, 100, 1, 3, { l: 'F', it: 1, ls: 40, h: 140 })) +
      frag(1, [0, 1, 2].map(i => machineN(145, 92 + i * 52, 1, 1, { h: 44, w: 150, l: `f${'₁₂₃'[i]}`, it: 1, ls: 22 }) + fm(325, 120 + i * 52, `f${'₁₂₃'[i]}(X)`, { s: 18, c: 'a' })).join('') +
        fm(60, 290, 'F(X) = (f₁(X), f₂(X), f₃(X))', { s: 20 }) + cap(60, 316, 'the component functions: one ordinary function per output')) +
      frag(2, card(520, 80, 440, 110, 'Constant functions', ['f(x, y) = 7', 'G(x, y) = (8, 3, 2)'], 'p')) +
      frag(3, machineN(90, 370, 3, 2, { l: 'G', it: 1, ls: 30, w: 110, h: 90 }) + arr(225, 400, 300, 400, 'a', { sw: 2 }) + arr(225, 430, 300, 430, 'a', { sw: 2 }) +
        machineN(315, 370, 2, 1, { l: 'f', it: 1, ls: 30, w: 110, h: 90 }) + fm(470, 395, 'G(x, y, z) = (x², y² + z²)', { s: 17 }) + fm(470, 425, 'f(u, v) = uv', { s: 17 }) +
        fm(470, 465, 'f ∘ G = x²(y² + z²)', { s: 22, c: 'v' }) + cap(470, 495, '"f after G": the composite')) });

  /* ============ S2 · Linear functions and the size of a matrix ============ */
  add({ s: 2, d: 20, ti: 'Four facts about vectors', b: 'S2.1',
    tech: 'A recap card for anyone rusty. Four lines tick in: the norm, the dot product, Cauchy–Schwarz, and "a linear ℓ : ℝⁿ → ℝ is a dot product". Teal for measurement, lilac for the linear function.',
    mo: ['Four facts we will lean on.', 'Length: ‖X‖ = √(x₁² + … + xₙ²).', 'Dot product: A · X = a₁x₁ + … + aₙxₙ.', 'Cauchy–Schwarz: |A · X| ≤ ‖A‖‖X‖.', 'Every linear ℓ : ℝⁿ → ℝ is ℓ(X) = C · X for some vector C.'],
    vo: "Four facts about vectors we'll lean on. The length, or norm, of X is the square root of the sum of the squares of its entries. The dot product multiplies matching entries and adds. Cauchy–Schwarz says a dot product is never bigger than the product of the two lengths. And every linear function from vectors to numbers is a dot product with some fixed vector.",
    why: 'The video stands alone, so the facts its proofs use are restated before they are needed.',
    svg: () => box(140, 70, 720, 400, 's', { fo: 0.05 }) + t(170, 112, 'Four facts about vectors', { s: 22, w: 800 }) +
      frag(1, fm(170, 175, '‖X‖ = √(x₁² + … + xₙ²)', { s: 22, c: 'c' }) + cap(600, 175, 'length, the norm')) +
      frag(2, fm(170, 245, 'A · X = a₁x₁ + … + aₙxₙ', { s: 22, c: 'c' }) + cap(600, 245, 'dot product')) +
      frag(3, fm(170, 315, '|A · X| ≤ ‖A‖‖X‖', { s: 22, c: 'c' }) + cap(600, 315, 'Cauchy–Schwarz')) +
      frag(4, fm(170, 385, 'linear ℓ : ℝⁿ → ℝ  is  ℓ(X) = C · X', { s: 22, c: 'v' }) + cap(170, 420, 'decided by one fixed vector C')) });

  add({ s: 2, d: 35, ti: 'Linear means matrix', b: 'S2.2',
    tech: 'The two laws in lilac. L(x, y) = (2x − 3y, x, 5y) is checked against both, each with a ✓. Then each component is written as a dot product with a row; the three rows slide together into the matrix C, and the Machine\'s face becomes that matrix: L(X) = CX.',
    mo: ['Linear: L(aU) = aL(U) and L(U + V) = L(U) + L(V).', 'L(x, y) = (2x − 3y, x, 5y) passes both checks.', 'Each component is linear, so each is a dot product with a row.', 'Stack the rows: L(X) = CX.'],
    vo: "A function from R n to R m is linear if it respects scaling and adding. Take L of x, y equals two x minus three y, then x, then five y. Scale the input and every output scales; add two inputs and the outputs add. Each component is a linear function to numbers, so each is a dot product with a row of numbers. Stack the rows and you have a matrix C: L of X is just C times X.",
    why: 'Connects linear functions to matrices, which the continuity proof for linear maps needs.',
    svg: () => fm(40, 70, 'L(aU) = aL(U)      L(U + V) = L(U) + L(V)', { s: 20, c: 'v' }) +
      frag(1, fm(40, 140, 'L(x, y) = (2x − 3y, x, 5y)', { s: 22 }) + t(40, 180, 'scaling the input scales every output', { s: 16, c: 'p' }) + check(370, 181, 'g', 18) +
        t(40, 210, 'adding inputs adds the outputs', { s: 16, c: 'p' }) + check(300, 211, 'g', 18)) +
      frag(2, fm(40, 290, '2x − 3y = (2, −3) · (x, y)', { s: 19 }) + fm(40, 325, '     x  = (1,  0) · (x, y)', { s: 19 }) + fm(40, 360, '    5y  = (0,  5) · (x, y)', { s: 19 })) +
      frag(3, machine(560, 210, { w: 200, h: 150 }) + mat(605, 232, [['2', '−3'], ['1', '0'], ['0', '5']], { bc: 'v' }) +
        fm(660, 420, 'L(X) = CX', { a: 'middle', s: 28, c: 'v' }) + cap(660, 450, 'C: the rows, stacked', { a: 'middle' })) });

  add({ s: 2, d: 40, ti: 'How far can a matrix stretch?', b: 'S2.3',
    tech: 'The matrix C on the left. Its norm: every entry squared and summed under a root, √39 ≈ 6.24. A result card. The proof is drawn row by row: each output entry is a row dotted with X, Cauchy–Schwarz caps each one, and the squares add up to ‖C‖²‖X‖². The instance X = (1, 1) closes with a ✓.',
    mo: ['The size of a matrix: ‖C‖ = √(sum of the squares of all entries).', '‖C‖ = √(4 + 9 + 1 + 0 + 0 + 25) = √39 ≈ 6.24.', 'Result: ‖CX‖ ≤ ‖C‖‖X‖.', 'Why: each entry Cₖ · X is at most ‖Cₖ‖‖X‖; square and add.', 'X = (1, 1): CX = (−1, 1, 5), ‖CX‖ = √27 ≈ 5.20 ≤ √39 · √2 ≈ 8.83.'],
    vo: "How big is a matrix? Square every entry, add them up, take the square root. For our C that's the square root of thirty-nine, about six point two four. Here's why that number matters: the length of C X is never more than the norm of C times the length of X. Each entry of C X is a row dotted with X, and Cauchy–Schwarz caps it at the row's length times X's length. Square, add the rows, and you get exactly the norm of C squared, times X's length squared. Try X equals one, one: C X is minus one, one, five, of length about five point two, well under eight point eight three. A linear function can stretch an input, but never by more than the size of its matrix.",
    why: 'This inequality is the whole reason linear functions are continuous (S5.2).',
    svg: () => mat(40, 80, [['2', '−3'], ['1', '0'], ['0', '5']], { bc: 'v' }) + t(162, 145, '= C', { s: 22, c: 'v', w: 700 }) +
      fm(260, 110, '‖C‖ = √(sum of all cᵢⱼ²)', { s: 20, c: 'c' }) +
      frag(1, fm(260, 150, '    = √(4 + 9 + 1 + 0 + 0 + 25) = √39 ≈ 6.24', { s: 18, c: 'c' })) +
      frag(2, result(40, 205, 420, '‖CX‖ ≤ ‖C‖‖X‖', { label: 'result', s: 24, h: 76 })) +
      frag(3, fm(500, 230, '(CX)ₖ = Cₖ · X', { s: 18 }) + fm(500, 262, '|Cₖ · X| ≤ ‖Cₖ‖‖X‖', { s: 18, c: 'c' }) + cap(760, 262, 'Cauchy–Schwarz, row k') +
        fm(500, 300, '‖CX‖² ≤ (‖C₁‖² + ‖C₂‖² + ‖C₃‖²)‖X‖²', { s: 17 }) + fm(500, 330, '      = ‖C‖²‖X‖²', { s: 17, c: 'c' })) +
      frag(4, box(40, 380, 920, 90, 'g', { fo: 0.06 }) + fm(60, 415, 'X = (1, 1):  CX = (−1, 1, 5)', { s: 19 }) + fm(60, 450, '‖CX‖ = √27 ≈ 5.20  ≤  √39 · √2 ≈ 8.83', { s: 19, c: 'g' }) + check(600, 452)) +
      banner('A linear function never stretches an input by more than ‖C‖.') });

  add({ s: 2, d: 30, ti: 'Your turn: check the bound', b: 'S2.4',
    tech: PAUSE + ' After the pause CX types in, then its length, then ‖C‖‖X‖; a ✓ and the note "holds, and close".',
    mo: ['Check ‖CX‖ ≤ ‖C‖‖X‖ for C = [3 1; 2 4] and X = (1, 2).', 'Your turn. The ring counts 4, 3, 2, 1.', 'CX = (3 + 2, 2 + 8) = (5, 10), so ‖CX‖ = √125 ≈ 11.18.', '‖C‖ = √30, ‖X‖ = √5: ‖C‖‖X‖ = √150 ≈ 12.25. It holds, and only just.'],
    vo: "Your turn. Check the bound for this two by two matrix and X equals one, two. [4 s] C X is three plus two, and two plus eight: five, ten, of length about eleven point one eight. The norm of C is root thirty, the length of X is root five, and their product is root one fifty, about twelve point two five. It holds, and only just.",
    why: 'A quick hands-on check that the matrix norm is computed over every entry.',
    svg: () => box(140, 80, 720, 170, 's', { fo: 0.06 }) + t(500, 125, 'Check  ‖CX‖ ≤ ‖C‖‖X‖', { a: 'middle', s: 24, w: 700 }) +
      mat(330, 145, [['3', '1'], ['2', '4']], { bc: 'v' }) + t(452, 192, '= C', { s: 20, c: 'v', w: 700 }) + fm(560, 192, 'X = (1, 2)', { s: 22, c: 'b' }) +
      pause(1, 'Your turn.', 930, 62, 500, 290) +
      frag(2, fm(140, 350, 'CX = (3 + 2, 2 + 8) = (5, 10)    ‖CX‖ = √125 ≈ 11.18', { s: 19 })) +
      frag(3, fm(140, 400, '‖C‖ = √30, ‖X‖ = √5    ‖C‖‖X‖ = √150 ≈ 12.25', { s: 19, c: 'c' }) + t(140, 450, 'It holds, and only just.', { s: 20, c: 'g', w: 700 }) + check(390, 451)) });

  /* ============ S3 · Picturing many-in, one-out ============ */
  const M9 = iso(270, 360, 80, { kx: 0.5, ky: 0.35 });
  const hump = (r) => 1.9 - 0.3 * r * r;
  add({ s: 3, d: 30, ti: 'The graph: a surface over the floor', b: 'S3.1',
    tech: 'An iso frame with a grey floor. A blue point (x, y) on the floor; a dashed teal riser lifts it to the amber point (x, y, f(x, y)). The whole surface (a gentle dome) fills in as a wireframe. On the right, a second small frame: the constant function 7 as a flat sheet at height 7.',
    mo: ['A point (x, y) on the floor: an input.', 'Lift it to height f(x, y): the point (x, y, f(x, y)).', 'Do that for every input: the graph, a surface over the floor.', 'The constant function 7: a flat sheet at height 7.'],
    vo: "With one input, a function's graph is a curve. With two inputs, it's a surface. Take a point x, y on the floor, and lift it to height f of x, y. Do that for every input, and the lifted points make a surface floating over the floor. The constant function seven is the simplest: a flat sheet at height seven.",
    why: 'The basic picture that level sets (next frame) are a way of reading.',
    svg: () => {
      const p = [0.6, 0.9], [x, y] = M9(p[0], p[1], 0), [x2, y2] = M9(p[0], p[1], hump(Math.hypot(...p)));
      const M = iso(800, 330, 55, { kx: 0.5, ky: 0.35 });
      return axes3(M9, [2.6, 2.6, 2.6]) + floor(M9, 1.8) + `<circle cx="${x}" cy="${y}" r="6" fill="${D.col('b')}"/>` + t(x + 10, y + 18, '(x, y)', { s: 15, c: 'b', w: 700 }) +
        frag(1, line(x, y, x2, y2, 'c', { dash: 1 }) + `<circle cx="${x2}" cy="${y2}" r="6" fill="${D.col('a')}"/>` + line(x2, y2, 470, y2 - 60, 'a', { sw: 1 }) + t(476, y2 - 62, '(x, y, f(x, y))', { s: 15, c: 'a', w: 700 })) +
        frag(2, wire(M9, hump, { r1: 1.8, rings: [0.6, 1.2, 1.8], spokes: 20 })) +
        frag(3, box(620, 120, 340, 300, 's', { fo: 0.03 }) + axes3(M, [2, 2, 2.4]) + poly3(M, [[-1.3, -1.3, 1.6], [1.3, -1.3, 1.6], [1.3, 1.3, 1.6], [-1.3, 1.3, 1.6]], 'a', { fo: 0.2 }) +
          fm(790, 400, 'f(x, y) = 7', { a: 'middle', s: 20, c: 'a' }));
    } });

  const M10 = iso(270, 400, 62, { kx: 0.5, ky: 0.35 });
  const par = r => 0.3 * r * r;
  add({ s: 3, d: 40, ti: 'Level sets build the surface', b: 'S3.2',
    tech: 'Floor and Surface debuts on x² + y². Four amber rings appear on the floor (c = 0, 1, 4, 9 at radii 0, 1, 2, 3), each labelled. They lift one by one to height c (scaled) as contour curves, and the spokes join them into the bowl. On the right, a top-view disk of temperatures: t = 2 and t = 10.5 single dots, t = 3, 4, 6, 8 curves, and t = 5 a shaded band.',
    mo: ['f(x, y) = x² + y². Where is f = c? On the floor: circles of radius √c.', 'Lift each ring to height c: the contour curves.', 'Join them: the bowl draws itself.', 'Level sets need not be curves: a single point, or a whole band.'],
    vo: "Slice the surface at height c, look down, and you see where f equals c. That's a level set. For x squared plus y squared, the level sets are circles of radius root c. Lift each one to its height, and these are the contour curves. Stack enough of them and the surface draws itself, like contour lines on a hiking map. Level sets don't have to be curves, though. On this disk of temperatures, the hottest and coldest values occur at single points, and the value five fills a whole band.",
    why: 'Level sets are the picture that still works when the graph does not fit (S3.4) and the one that explains the cold open (S3.3).',
    svg: () => {
      const T = plane(790, 260, 120);
      return axes3(M10, [3.6, 3.6, 3.6]) + fm(40, 60, 'f(x, y) = x² + y²', { s: 22, c: 'a' }) +
        [0, 1, 2, 3].map(r => r ? ring3(M10, r, 0, 'a', { sw: 1.8 }) : dot(M10, [0, 0, 0], 'a')).join('') +
        [[1, 'c = 1'], [2, 'c = 4'], [3, 'c = 9']].map(([r, l]) => { const [x, y] = M10(0, -r, 0); return t(x - 4, y + 18, l, { s: 13, c: 'a', a: 'end' }); }).join('') +
        frag(1, [1, 2, 3].map(r => ring3(M10, r, par(r), 'a', { sw: 2.2 }) + seg3(M10, [0, -r, 0], [0, -r, par(r)], 'c', { dash: 1, sw: 1.2 })).join('')) +
        frag(2, wire(M10, par, { r1: 3, rings: [], spokes: 24, op: 0.4 })) +
        frag(3, box(600, 90, 380, 380, 's', { fo: 0.03 }) + circ(T, [0, 0], 1.4, 's', { fo: 0.04 }) +
          `<path d="M${T(-0.5, -1.33).join(' ')} Q${T(0.1, 0).join(' ')} ${T(-0.5, 1.33).join(' ')} L${T(0.15, 1.39).join(' ')} Q${T(0.7, 0).join(' ')} ${T(0.15, -1.39).join(' ')} Z" fill="${D.col('a')}" fill-opacity=".35" stroke="none"/>` +
          curve(T, samp(s => [-0.9 + 0.25 * Math.cos(s), 1.0 * Math.sin(s)], -1.1, 1.1, 30), 'a', { sw: 2 }) + curve(T, samp(s => [0.95 + 0.2 * Math.cos(s), 0.95 * Math.sin(s)], 2, 4.3, 30), 'a', { sw: 2 }) +
          dot(T, [-1.15, 0], 'b', { l: 't = 2', lo: [-12, -14] }) + dot(T, [1.2, 0.1], 'r', { l: 't = 10.5', lo: [-30, -12] }) + t(T(0.12, 0)[0], T(0.12, 0)[1] + 5, 't = 5', { a: 'middle', s: 15, w: 800 }) +
          cap(790, 455, 'a point, a curve, a whole band', { a: 'middle' }));
    } });

  const M11 = plane(280, 300, 105);
  const lineThrough = (M, m, c, o = {}) => isFinite(m) ? seg(M, [-2.2, -2.2 * m], [2.2, 2.2 * m], c, o) : seg(M, [0, -2.2], [0, 2.2], c, o);
  const clip11 = (inner) => `<clipPath id="c11"><rect x="50" y="70" width="460" height="460"/></clipPath><g clip-path="url(#c11)">${inner}</g>`;
  add({ s: 3, d: 45, ti: 'The crease, from above', b: 'S3.3',
    tech: 'Top view of the cold-open function, hole at the origin. Along each line y = mx the value is (1 − m²)/(1 + m²), so every level set is a pair of lines through the origin. c = 1 lights the x-axis, c = −1 the y-axis. The pause question; then c = 0 draws y = ±x with a ✓, and c = −1/2 fans in as y = ±√3 x. ' + PAUSE,
    mo: ['Along a line y = mx: f = (1 − m²)/(1 + m²), the same all along the line.', 'c = 1: the x-axis. c = −1: the y-axis.', 'Which lines make up the level set c = 0?', 'Your turn. The ring counts 4, 3, 2, 1.', 'x² − y² = 0: the lines y = x and y = −x.', 'c = −1/2: y = ±√3 x. Every level line runs into the hole.'],
    vo: "Now back to the surface from the start, seen from above. Along any line through the origin, y equals m x, the value is one minus m squared over one plus m squared, the same all the way along. So every level set is a pair of lines through the origin. The level set one is the x-axis; minus one is the y-axis. Which lines make up the level set zero? [4 s] Zero means x squared minus y squared is zero: the two diagonals, y equals x and y equals minus x. And minus a half gives y equals plus or minus root three x. Every one of these lines runs straight into the hole.",
    why: 'Shows exactly why the cold-open surface is creased; sets up the continuity payoff in S6.',
    svg: () => clip11(grid(M11, -2.2, 2.2, -2.2, 2.2, { nogrid: 0, xl: 'x', yl: 'y' })) + hole(M11, [0, 0]) +
      fm(560, 90, 'f = (x² − y²)/(x² + y²)', { s: 20, c: 'a' }) + fm(560, 125, 'on y = mx:  f = (1 − m²)/(1 + m²)', { s: 17 }) +
      frag(1, clip11(lineThrough(M11, 0, 'a', { sw: 3.5 }) + lineThrough(M11, Infinity, 'r', { sw: 3.5 })) + hole(M11, [0, 0]) + t(510, 290, 'c = 1', { a: 'end', s: 15, c: 'a', w: 700 }) + t(290, 85, 'c = −1', { s: 15, c: 'r', w: 700 }) +
        fm(560, 175, 'c = 1:  x-axis      c = −1:  y-axis', { s: 17 })) +
      frag(2, t(560, 240, 'Which lines make up c = 0?', { s: 22, w: 700 })) +
      pause(3, 'Your turn.', 930, 232, 760, 300) +
      frag(4, clip11(lineThrough(M11, 1, 'g', { sw: 3 }) + lineThrough(M11, -1, 'g', { sw: 3 })) + hole(M11, [0, 0]) + fm(560, 350, 'x² − y² = 0:  y = x and y = −x', { s: 18, c: 'g' }) + check(920, 351)) +
      frag(5, clip11(lineThrough(M11, Math.sqrt(3), 's', { sw: 2.5, dash: 1 }) + lineThrough(M11, -Math.sqrt(3), 's', { sw: 2.5, dash: 1 })) + hole(M11, [0, 0]) +
        fm(560, 400, 'c = −1/2:  y = ±√3 x', { s: 18, c: 'p' }) + t(560, 450, 'every level line runs into the hole', { s: 18, c: 'r', w: 700 })) });

  const M12 = iso(300, 330, 75, { kx: 0.5, ky: 0.35 });
  add({ s: 3, d: 22, ti: 'Up one dimension', b: 'S3.4',
    tech: 'f(X) = 1/‖X‖ on ℝ³. A grey note: the graph would be the points (x, y, z, f) and needs ℝ⁴ (a ✗). Then three nested teal spheres in an iso frame: c = 1/2 radius 2, c = 1 radius 1, c = 2 radius 1/2. Caption: the graph lives in ℝ⁴; the level sets still fit in ℝ³.',
    mo: ['f(X) = 1/‖X‖ for X in ℝ³, X ≠ 0.', 'Its graph needs four dimensions.', 'Its level sets: 1/‖X‖ = c is the sphere of radius 1/c.', 'Bigger c, smaller sphere.'],
    vo: "With three inputs, the graph would need four dimensions. Level sets don't. For one over the length of X, the level set c is the sphere of radius one over c: nested shells, and the bigger c is, the smaller the shell.",
    why: 'Level sets are the picture that survives when the graph does not fit.',
    svg: () => fm(40, 60, 'f(X) = 1/‖X‖,   X in ℝ³', { s: 22, c: 'a' }) +
      frag(1, t(620, 120, 'graph: points (x, y, z, f(x, y, z))', { s: 17, c: 'p' }) + t(620, 150, 'needs ℝ⁴', { s: 17, c: 'r', w: 700 }) + cross(720, 151)) +
      frag(2, axes3(M12, [2.8, 2.8, 2.6]) + sph(M12, [0, 0, 0], 2, 'c', { fo: 0.03 }) + sph(M12, [0, 0, 0], 1, 'c', { fo: 0.06 }) + sph(M12, [0, 0, 0], 0.5, 'c', { fo: 0.12 }) +
        fm(620, 240, '1/‖X‖ = c  ⇔  ‖X‖ = 1/c', { s: 19, c: 'c' }) + fm(620, 290, 'c = 1/2:  radius 2', { s: 17 }) + fm(620, 320, 'c = 1:    radius 1', { s: 17 }) + fm(620, 350, 'c = 2:    radius 1/2', { s: 17 })) +
      frag(3, banner('The graph lives in ℝ⁴; the level sets still fit in ℝ³.')) });

  /* ============ S4 · Curves and arrow fields ============ */
  add({ s: 4, d: 35, ti: 'One in, many out: curves', b: 'S4.1',
    tech: 'Three panels. Left: a blue interval [a, b] with ticks a, t₁, t₂, b; dashed arrows carry each tick to a dot on a winding path, P(a) … P(b). Middle: the helix (cos t, sin t, t) for 0 ≤ t ≤ 4π in iso, with its shadow circle dotted on the floor. Right: the line (1, 2, 0) + t(2, 3, 4), its two marked points at t = 0 and t = 1.',
    mo: ['One number in, a point out: as t runs along an interval, P(t) traces a path.', 'The helix (cos t, sin t, t): circling while it climbs.', 'The line (1, 2, 0) + t(2, 3, 4): through (1, 2, 0) at t = 0 and (3, 5, 4) at t = 1.'],
    vo: "Now one number in and several out. As t runs along an interval, the output point traces a path through space. Cosine t, sine t, t circles while it climbs: a helix, whose shadow on the floor is a circle. And one, two, zero plus t times two, three, four is a straight line, through one, two, zero when t is zero, and three, five, four when t is one.",
    why: 'The second kind of picture: curves, used again for connected sets (S7) and the Intermediate Value Theorem (S8).',
    svg: () => {
      const Mh = iso(500, 400, 52, { kx: 0.5, ky: 0.35 }), Ml = iso(730, 400, 34, { kx: 0.5, ky: 0.35 });
      const path = [[60, 420], [110, 300], [200, 340], [250, 230], [300, 160]];
      const ticks = [[60, 'a'], [140, 't₁'], [220, 't₂'], [300, 'b']];
      return box(25, 70, 300, 420, 's', { fo: 0.03 }) + line(60, 120, 300, 120, 'b', { sw: 3 }) + ticks.map(([x, l]) => line(x, 112, x, 128, 'b') + t(x, 105, l, { a: 'middle', s: 14, c: 'b' })).join('') +
        `<path d="M60 420 C 90 330, 160 380, 200 330 S 260 200, 300 170" fill="none" stroke="${D.col('a')}" stroke-width="2.5"/>` +
        [[60, 420], [148, 360], [222, 290], [300, 170]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="5" fill="${D.col('a')}"/>` + line(ticks[i][0], 130, x, y - 8, 'd', { dash: 1, sw: 1.2 })).join('') +
        cap(175, 470, 'P(t) traces a path', { a: 'middle' }) +
        frag(1, box(340, 70, 310, 420, 's', { fo: 0.03 }) + axes3(Mh, [2, 2, 5.2]) + ring3(Mh, 1, 0, 'd', { dash: 1, sw: 1.2 }) +
          curve(Mh, samp(s => [Math.cos(s), Math.sin(s), s * 0.4], 0, 4 * PI, 160), 'a', { sw: 2.4 }) + fm(495, 100, '(cos t, sin t, t)', { a: 'middle', s: 16, c: 'a' }) + cap(495, 470, 'a helix', { a: 'middle' })) +
        frag(2, box(665, 70, 310, 420, 's', { fo: 0.03 }) + axes3(Ml, [3, 4, 5]) + seg3(Ml, [0.5, 1.25, -1], [3.5, 5.75, 5], 'a', { sw: 2.4 }) +
          dot(Ml, [1, 2, 0], 'a', { l: '(1, 2, 0)', lo: [8, 14], ls: 13 }) + dot(Ml, [3, 5, 4], 'a', { l: '(3, 5, 4)', lo: [8, 4], ls: 13 }) + fm(820, 100, '(1, 2, 0) + t(2, 3, 4)', { a: 'middle', s: 15, c: 'a' }) + cap(820, 470, 'a line', { a: 'middle' }));
    } });

  const M14 = plane(650, 290, 62);
  const swirl = ([x, y]) => [-y, x];
  const gridPts = (a, b, st) => { const out = []; for (let x = a; x <= b + 1e-9; x += st) for (let y = a; y <= b + 1e-9; y += st) if (x || y) out.push([x, y]); return out; };
  add({ s: 4, d: 35, ti: 'Arrow fields: a field that swirls', b: 'S4.2',
    tech: 'Left: a small table of four inputs and outputs of F(x, y) = (−y, x). Right: a plane where each output is drawn as an arrow starting at its input. First the four table arrows, then the whole sampled field (scaled to 0.3) with a dotted circle. A last caption: the dot product (x, y) · (−y, x) = 0, so each arrow is perpendicular to its position, and its length equals the radius.',
    mo: ['n in, n out: draw F(X) as an arrow starting at X. F(x, y) = (−y, x).', 'A few values: (1, 0) ↦ (0, 1), (0, 1) ↦ (−1, 0), (2, 2) ↦ (−2, 2), (−2, 2) ↦ (−2, −2).', 'Draw them all: the field swirls around the origin.', '(x, y) · (−y, x) = 0: each arrow is perpendicular to its position, as long as the radius.'],
    vo: "When a function turns points of the plane into vectors of the plane, draw each output as an arrow standing at its input. Take F of x, y equals minus y, x. One, zero goes to zero, one; zero, one goes to minus one, zero. Draw arrows everywhere and the field swirls around the origin. That's because each arrow is perpendicular to its position: the dot product is zero. And it's as long as the radius. Flows, forces and gravity all look like this.",
    why: 'The third kind of picture: vector fields.',
    svg: () => fm(40, 70, 'F(x, y) = (−y, x)', { s: 24, c: 'v' }) + cap(40, 98, 'draw F(X) as an arrow starting at X') +
      grid(M14, -3.5, 3.5, -3.5, 3.5, { xl: 'x', yl: 'y' }) +
      frag(1, [['(1, 0)', '(0, 1)'], ['(0, 1)', '(−1, 0)'], ['(2, 2)', '(−2, 2)'], ['(−2, 2)', '(−2, −2)']].map(([a, b], i) => fm(50, 160 + i * 38, a, { s: 18, c: 'b' }) + fm(150, 160 + i * 38, '↦', { s: 18, c: 'd' }) + fm(190, 160 + i * 38, b, { s: 18, c: 'a' })).join('') +
        field(M14, swirl, [[1, 0], [0, 1], [2, 2], [-2, 2]], 'a', { k: 0.3, sw: 3.2, h: 10 }) + [[1, 0], [0, 1], [2, 2], [-2, 2]].map(p => dot(M14, p, 'b', { r: 4 })).join('')) +
      frag(2, field(M14, swirl, gridPts(-3, 3, 1), 'a', { k: 0.3, op: 0.75 }) + circ(M14, [0, 0], 2.83, 'c', { nofill: 1, dash: 1, sw: 1.4 })) +
      frag(3, box(30, 340, 300, 110, 'c', { fo: 0.06 }) + fm(46, 375, '(x, y) · (−y, x) = 0', { s: 18, c: 'c' }) + t(46, 405, 'perpendicular to the position', { s: 15 }) + t(46, 430, 'length = radius', { s: 15 })) });

  add({ s: 4, d: 30, ti: 'Out, in, and the same everywhere', b: 'S4.2',
    tech: 'Three panels light in turn. X/‖X‖: unit arrows pointing straight out (a slice through the origin). −X/‖X‖³: arrows pointing in, long near the centre and shrinking fast with distance (lengths capped for the sketch). The constant field 2i + 3j + 4k: identical parallel arrows in an iso frame. The i, j, k notation is shown once.',
    mo: ['Three more fields in space.', 'X/‖X‖: every arrow has length 1 and points straight out.', '−X/‖X‖³: points in, shrinking like 1/‖X‖². The inverse square field: gravity.', 'The constant field 2i + 3j + 4k, with i, j, k the unit vectors: the same arrow everywhere.'],
    vo: "Three more, now in space. X over its length: every arrow has length one and points straight out. Minus X over its length cubed points inward and shrinks like one over the distance squared: the inverse square field, the shape of gravity. And the constant field two i plus three j plus four k, where i, j, k are the unit vectors: the same arrow everywhere.",
    why: 'The fields that return in continuity examples (S6) and, later in calculus, in line integrals and flux.',
    svg: () => {
      const P = (i, title, c) => box(25 + i * 320, 70, 305, 420, c, { fo: 0.04 }) + t(177 + i * 320, 100, title, { a: 'middle', s: 17, c, w: 700, m: 1 });
      const pts = []; for (let k = 0; k < 12; k++) for (const r of [1.1, 2]) { const a = k * PI / 6 + (r > 1.5 ? PI / 12 : 0); pts.push([r * Math.cos(a), r * Math.sin(a)]); }
      const Ma = plane(177, 290, 60), Mb = plane(497, 290, 60), Mc = iso(817, 330, 50, { kx: 0.5, ky: 0.35 });
      const cpts = []; for (const x of [-1, 1]) for (const y of [-1.5, 0, 1.5]) for (const z of [0, 1.5]) cpts.push([x, y, z]);
      return frag(1, P(0, 'X/‖X‖', 'b') + field(Ma, ([x, y]) => { const n = Math.hypot(x, y); return [x / n, y / n]; }, pts, 'b', { k: 0.8 }) + dot(Ma, [0, 0], 'p', { r: 3 }) + cap(177, 470, 'unit arrows, straight out', { a: 'middle' })) +
        frag(2, P(1, '−X/‖X‖³', 'r') + field(Mb, ([x, y]) => { const n = Math.hypot(x, y); return [-x / n ** 3, -y / n ** 3]; }, pts, 'r', { k: 0.8 }) + dot(Mb, [0, 0], 'p', { r: 3 }) + cap(497, 470, 'inward, shrinking like 1/‖X‖²', { a: 'middle' })) +
        frag(3, P(2, '2i + 3j + 4k', 'a') + axes3(Mc, [2, 2.5, 3]) + cpts.map(p => vec3(Mc, p, [p[0] + 0.2, p[1] + 0.3, p[2] + 0.4], 'a', { sw: 2 })).join('') +
          cap(817, 440, 'i, j, k = (1,0,0), (0,1,0), (0,0,1)', { a: 'middle' }) + cap(817, 470, 'the same arrow everywhere', { a: 'middle' }));
    } });

  /* ============ S5 · Continuity ============ */
  const scr = (M, p) => M(...p);
  const dots = (M, ps, c, r = 4) => ps.map(p => { const [x, y] = M(...p); return `<circle cx="${x}" cy="${y}" r="${r}" fill="${D.col(c)}"/>`; }).join('');
  const Min = plane(210, 290, 70), Mout = plane(790, 290, 70);
  add({ s: 5, d: 40, ti: 'Close in, close out: the tolerance game', b: 'S5.1',
    tech: 'The Tolerance Game debuts. Left: the input plane with X (blue). Middle: a small machine F. Right: the output plane with F(X) (amber). A challenger draws an amber ε band around F(X); you answer with a dashed blue δ ball around X. Five sample points in the ball are carried across and all land inside the band (✓). The definition settles at the bottom.',
    mo: ['A measured input is always a little off. Does a rough input give a rough output?', 'The challenge: a tolerance ε around F(X).', 'Your answer: a precision δ around X.', 'Every point within δ of X lands within ε of F(X).', 'Continuous at X: for every ε > 0 there is a δ > 0 with ‖X − Y‖ < δ ⇒ ‖F(X) − F(Y)‖ < ε.'],
    vo: "We almost never know an input exactly: we round it. So the practical question is whether knowing the input roughly tells us the output roughly. Make it a game. Someone names a tolerance, epsilon, for the output. You answer with a precision, delta, for the input, so that every input within delta of X lands within epsilon of F of X. If you can always answer, however small epsilon is, F is continuous at X. That's the same definition as with one variable. The only change is that closeness is measured by distance, which looks in every direction at once.",
    why: 'The definition everything else in the continuity half rests on, as a picture you can play.',
    svg: () => {
      const ins = [[0.5, 0.2], [-0.4, 0.5], [0.1, -0.6], [-0.55, -0.3], [0.3, 0.7]], outs = [[0.8, 0.3], [-0.9, 0.6], [0.2, -1.0], [-0.7, -0.6], [0.6, 1.0]];
      return t(40, 50, 'Continuous at X', { s: 24, w: 800 }) + grid(Min, -2.4, 2.4, -2.4, 2.4, { nogrid: 1 }) + grid(Mout, -2.4, 2.4, -2.4, 2.4, { nogrid: 1 }) +
        dot(Min, [0, 0], 'b', { l: 'X', lo: [8, 18] }) + dot(Mout, [0, 0], 'a', { l: 'F(X)', lo: [8, 18] }) + machine(450, 255, { w: 100, h: 70, l: 'F', it: 1, ls: 28 }) +
        frag(1, circ(Mout, [0, 0], 1.6, 'a', { fo: 0.1 }) + seg(Mout, [0, 0], [1.13, 1.13], 'a', { sw: 1.5 }) + t(Mout(0.6, 0.75)[0] - 18, Mout(0.6, 0.75)[1], 'ε', { s: 18, c: 'a', w: 700 }) + cap(790, 430, 'tolerance ε: the challenge', { a: 'middle', c: 'a' })) +
        frag(2, circ(Min, [0, 0], 0.95, 'b', { dash: 1, fo: 0.1 }) + seg(Min, [0, 0], [0.95, 0], 'b', { sw: 1.5 }) + t(Min(0.45, 0)[0], Min(0.45, 0)[1] - 6, 'δ', { a: 'middle', s: 18, c: 'b', w: 700 }) + cap(210, 430, 'precision δ: your answer', { a: 'middle', c: 'b' })) +
        frag(3, dots(Min, ins, 'b') + dots(Mout, outs, 'a') + check(930, 300)) +
        frag(4, box(150, 455, 700, 48, 'p', { fo: 0.05 }) + fm(500, 487, '‖X − Y‖ < δ  ⇒  ‖F(X) − F(Y)‖ < ε', { a: 'middle', s: 22 }) + cap(500, 530, 'for every tolerance ε > 0 there is a precision δ > 0', { a: 'middle' }));
    } });

  const M17 = plane(780, 300, 55);
  add({ s: 5, d: 30, ti: 'Linear functions always win', b: 'S5.2',
    tech: 'Left: the inequality chain, then the winning answer δ = ε/‖C‖. A green instance box for L(x, y) = (2x − 3y, x, 5y). Right: a plane with three equal dashed blue δ balls at different points: the same δ works everywhere.',
    mo: ['‖L(Y) − L(X)‖ = ‖C(Y − X)‖ ≤ ‖C‖‖Y − X‖.', 'Answer δ = ε/‖C‖: then ‖L(Y) − L(X)‖ < ‖C‖δ = ε.', 'L(x, y) = (2x − 3y, x, 5y), ‖C‖ = √39: for ε = 0.01, δ = 0.01/√39 ≈ 0.0016.', 'The same δ works at every X.'],
    vo: "Linear functions always win this game. The change in output is C times the change in input, and a matrix never stretches by more than its norm. So answer delta equals epsilon over the norm of C, and the output moves less than epsilon. For our function, with norm root thirty-nine, a tolerance of one hundredth needs a precision of about sixteen ten-thousandths. And notice: the same delta works at every point at once.",
    why: 'The first payoff of the matrix norm; also plants uniform continuity (S9).',
    svg: () => fm(40, 90, '‖L(Y) − L(X)‖ = ‖C(Y − X)‖', { s: 20 }) + fm(40, 125, '              ≤ ‖C‖‖Y − X‖', { s: 20, c: 'c' }) +
      frag(1, fm(40, 190, 'δ = ε/‖C‖', { s: 26, c: 'b' }) + fm(40, 230, '‖Y − X‖ < δ ⇒ ‖L(Y) − L(X)‖ < ‖C‖δ = ε', { s: 17 }) + check(500, 231)) +
      frag(2, box(30, 280, 520, 110, 'g', { fo: 0.06 }) + fm(46, 312, 'L(x, y) = (2x − 3y, x, 5y)   ‖C‖ = √39', { s: 17 }) + fm(46, 345, 'ε = 0.01:  δ = 0.01/√39 ≈ 0.0016', { s: 19, c: 'g' })) +
      frag(3, grid(M17, -3, 3, -3, 3, {}) + [[-1.8, 1.5], [1.6, 1.9], [0.6, -1.4], [-1.5, -1.8], [2, 0.2]].map(p => circ(M17, p, 0.5, 'b', { dash: 1 }) + dot(M17, p, 'b', { r: 3 })).join('') +
        cap(780, 490, 'one δ, every point', { a: 'middle', c: 'b' })) });

  const M18a = plane(170, 300, 75), M18b = plane(480, 300, 75);
  const spiral = k => { const r = 2 * Math.pow(0.72, k), a = k * 0.95; return [r * Math.cos(a), r * Math.sin(a)]; };
  add({ s: 5, d: 30, ti: 'Sequences follow along', b: 'S5.3',
    tech: 'Left plane: points X₁, X₂, … spiral in on X (blue, shrinking dots). A teal dashed ε circle; every point past the N-th sits inside. A result card. Right plane: their images spiral in on F(X) in amber. The one-line proof types in under the card.',
    mo: ['Points X₁, X₂, X₃, … spiral in on X.', 'Xₖ → X: for every ε there is N with ‖Xₖ − X‖ < ε for all k > N.', 'Result: a continuous F sends Xₖ → X to F(Xₖ) → F(X).', 'The images spiral in on F(X).', 'Why: take δ for ε; go far enough out that every Xₖ is within δ of X.'],
    vo: "A sequence of points converges to X if, for any distance you name, the points eventually stay that close to X. Continuous functions respect this: if the points converge to X, their outputs converge to F of X. The proof is the game again: get the delta for your epsilon, then go far enough along the sequence that every point is within delta.",
    why: 'Sequences are the tool the Extreme Value Theorem proof uses (S8).',
    svg: () => {
      const ks = [...Array(12).keys()];
      return grid(M18a, -2, 2, -2, 2, { nogrid: 1 }) + ks.map(k => dot(M18a, spiral(k), 'b', { r: Math.max(2, 5 - k * 0.3) })).join('') + dot(M18a, [0, 0], 'p', { l: 'X', lo: [6, 16] }) + t(M18a(...spiral(0))[0] + 8, M18a(...spiral(0))[1] - 6, 'X₁', { s: 14, c: 'b', w: 700 }) +
        frag(1, circ(M18a, [0, 0], 0.75, 'c', { dash: 1, fo: 0.05 }) + cap(170, 470, 'past the N-th point: all within ε', { a: 'middle', c: 'c' })) +
        frag(2, result(640, 90, 330, 'F continuous, Xₖ → X\n⇒ F(Xₖ) → F(X)', { h: 100 })) +
        frag(3, grid(M18b, -2, 2, -2, 2, { nogrid: 1 }) + ks.map(k => { const [x, y] = spiral(k); return dot(M18b, [0.8 * x - 0.3 * y, 0.5 * x + 0.9 * y], 'a', { r: Math.max(2, 5 - k * 0.3) }); }).join('') + dot(M18b, [0, 0], 'p', { l: 'F(X)', lo: [6, 16] })) +
        frag(4, t(640, 240, 'get δ for your ε', { s: 17 }) + t(640, 275, 'go far enough that every Xₖ is within δ', { s: 17 }) + t(640, 310, 'then every F(Xₖ) is within ε', { s: 17, c: 'g', w: 700 }) + check(890, 311));
    } });

  add({ s: 5, d: 35, ti: 'One component at a time', b: 'S5.4',
    tech: 'The split Machine from S1 returns on the left: three small machines f₁, f₂, f₃. A result card. Two short arguments, one per direction. Last, a green ✓ lands on each small machine.',
    mo: ['F = (f₁, f₂, f₃): three ordinary functions.', 'Result: F is continuous exactly when each component is.', 'One way: |fᵢ(Y) − fᵢ(X)| ≤ ‖F(Y) − F(X)‖.', 'The other: take δ the smallest of δ₁, …, δₘ; then ‖F(Y) − F(X)‖ < √(ε² + … + ε²) = √m ε.', 'So check each output on its own.'],
    vo: "Here's where splitting the machine pays off. A function is continuous exactly when each of its component functions is. One way round: a single entry never changes more than the whole vector. The other way: if each component has its own delta, take the smallest. Then every entry is within epsilon, and the whole vector is within root m times epsilon, which is as small as you like. So you can check continuity one output at a time.",
    why: 'Reduces every vector-valued continuity question to ordinary number-valued ones.',
    svg: () => fm(40, 205, 'X', { s: 28, c: 'b', w: 700 }) + arr(75, 198, 108, 198, 'b') +
      [0, 1, 2].map(i => machineN(125, 122 + i * 52, 1, 1, { h: 44, w: 150, l: `f${'₁₂₃'[i]}`, it: 1, ls: 22 })).join('') +
      frag(1, result(380, 80, 580, 'F is continuous  ⇔  each fᵢ is continuous', { h: 76 })) +
      frag(2, fm(380, 210, '⇒  |fᵢ(Y) − fᵢ(X)| ≤ ‖F(Y) − F(X)‖', { s: 18 }) + cap(380, 236, 'one entry never moves more than the whole vector')) +
      frag(3, fm(380, 300, '⇐  δ = smallest of δ₁, …, δₘ', { s: 18 }) + fm(380, 335, '    ‖F(Y) − F(X)‖ < √(ε² + … + ε²) = √m ε', { s: 18, c: 'c' })) +
      frag(4, [0, 1, 2].map(i => check(320, 151 + i * 52)).join('') + banner('Continuity can be checked one output at a time.')) });

  /* ============ S6 · Building continuous functions ============ */
  const M20 = plane(800, 230, 55);
  add({ s: 6, d: 40, ti: 'Sums, products, quotients, composites', b: 'S6.1',
    tech: 'A result card with three lines. The product proof as one identity, both pieces flagged "small". Then two examples: the quotient (continuous except on the red curve x² = y³, drawn in the xy-plane and extended in z), and the triple (sin, exp, log) as a composite of two simple machines, continuous where xz > 0.',
    mo: ['f + g and fg are continuous; 1/g is continuous wherever g ≠ 0; composites of continuous functions are continuous.', 'Products: f(X)g(X) − f(Y)g(Y) = f(X)(g(X) − g(Y)) + g(Y)(f(X) − f(Y)). Both pieces are small.', '(x² + xy − 2x + z + 7)/(x² − y³): continuous except where x² = y³.', '(sin(x + y), e^(xz + y²), log(xz)) = G ∘ H: continuous wherever xz > 0.'],
    vo: "We rarely need to play the game from scratch. Sums and products of continuous functions are continuous; so is one over g, wherever g isn't zero; and so is a composite. For products, the change splits into two pieces, each a fixed number times a small change. That lets us read continuity off a formula. This quotient is built from polynomials, so it's continuous everywhere except where its denominator vanishes, the curve x squared equals y cubed. And sine of x plus y, e to the x z plus y squared, log of x z is a composite of simple pieces, continuous wherever x z is positive, where the log is defined.",
    why: 'Turns continuity from a game into bookkeeping, and sets up the cold-open payoff.',
    svg: () => card(30, 60, 560, 130, 'Continuous in, continuous out', ['f + g,  fg', '1/g   wherever g ≠ 0', 'G ∘ F  (composites)'], 'b', { bs: 17, lh: 26 }) +
      frag(1, fm(30, 225, 'f(X)g(X) − f(Y)g(Y)', { s: 16 }) + fm(30, 252, '  = f(X)(g(X) − g(Y)) + g(Y)(f(X) − f(Y))', { s: 16 }) + cap(30, 278, 'a fixed number times a small change, twice')) +
      frag(2, fm(30, 335, '(x² + xy − 2x + z + 7)/(x² − y³)', { s: 17 }) + t(30, 362, 'continuous except where x² = y³', { s: 16, c: 'r', w: 700 }) +
        grid(M20, -2.4, 2.4, -1, 2.4, { nogrid: 1, xl: 'x', yl: 'y' }) + curve(M20, samp(x => [x, Math.cbrt(x * x)], -2.4, 2.4, 80), 'r', { sw: 3 }) + cap(800, 335, 'the curve x² = y³ (and every z above it)', { a: 'middle', c: 'r' })) +
      frag(3, fm(30, 415, '(sin(x + y), e^(xz + y²), log(xz))', { s: 17 }) + fm(30, 445, 'H = (x + y, xz + y², xz),  G(u, v, w) = (sin u, eᵛ, log w)', { s: 14, c: 'd' }) +
        t(30, 475, 'continuous wherever xz > 0', { s: 16, c: 'g', w: 700 }) + check(260, 476)) });

  const M21 = plane(250, 290, 110);
  const NL = x => 640 + (x + 1.5) * 100;
  const LINES = [[0, '1'], [PI / 6, '1/2'], [PI / 4, '0'], [PI / 3, '−1/2'], [PI / 2, '−1'], [2 * PI / 3, '−1/2'], [3 * PI / 4, '0'], [5 * PI / 6, '1/2']];
  add({ s: 6, d: 40, ti: 'No value fits at the centre', b: 'S6.2',
    tech: 'Top view of the cold-open function: level lines through the origin, each labelled with its value (cos 2θ). Right: a number line from −1.5 to 1.5 with a guessed value v and its ε = 1/2 band (width 1). A dashed blue δ ball around the origin catches points on the x-axis (value 1) and the y-axis (value −1); both values light on the number line, 2 apart, and the band can\'t hold both (✗). Smaller balls, same result. A red stamp: no value fits.',
    mo: ['A quotient of continuous functions: continuous everywhere except the origin.', 'Guess any value v for the centre. Tolerance ε = 1/2.', 'Any δ ball around the origin holds points with value 1 and value −1: 2 apart. The band is only 1 wide.', 'However small δ is: the same.', 'No value fits. This function can\'t be made continuous at the centre.'],
    vo: "Now the surface from the start. It's a quotient of continuous functions, so it's continuous everywhere except the origin. Could some value at the origin fix it? Guess any value, and take a tolerance of one half. Every ball around the origin, however small, contains points of the x-axis, where the value is one, and points of the y-axis, where it's minus one. Those are two apart, and no single number is within a half of both. Every level line runs into the origin, so every value between minus one and one is waiting there. There's no fix: this function can't be made continuous at the centre.",
    why: 'The cold-open question, answered with the tolerance game.',
    svg: () => `<clipPath id="c21"><rect x="30" y="70" width="440" height="440"/></clipPath><g clip-path="url(#c21)">` + LINES.map(([a]) => seg(M21, [-2 * Math.cos(a), -2 * Math.sin(a)], [2 * Math.cos(a), 2 * Math.sin(a)], 'a', { sw: 1.6, op: 0.7 })).join('') + '</g>' +
      LINES.map(([a, v]) => { const [x, y] = M21(1.85 * Math.cos(a), 1.85 * Math.sin(a)); return t(x + 6, y - 6, v, { s: 13, c: 'a', w: 700 }); }).join('') + hole(M21, [0, 0]) +
      cap(250, 535, 'continuous everywhere except the origin', { a: 'middle' }) +
      frag(1, line(NL(-1.5), 200, NL(1.5), 200, 'p', { sw: 2 }) + [-1, 0, 1].map(v => line(NL(v), 192, NL(v), 208, 'p') + t(NL(v), 230, v < 0 ? '−1' : String(v), { a: 'middle', s: 14, c: 'd' })).join('') +
        box(NL(0.2) - 50, 180, 100, 40, 'a', { fo: 0.2, rx: 4 }) + line(NL(0.2), 172, NL(0.2), 228, 'a', { sw: 3 }) + t(NL(0.2), 165, 'guess v', { a: 'middle', s: 14, c: 'a', w: 700 }) + t(NL(0.2), 260, 'ε = 1/2 each side', { a: 'middle', s: 13, c: 'a' })) +
      frag(2, circ(M21, [0, 0], 0.9, 'b', { dash: 1 }) + dot(M21, [0.6, 0], 'b', { l: '1', lo: [4, -8] }) + dot(M21, [0, 0.6], 'b', { l: '−1', lo: [6, -4] }) +
        `<circle cx="${NL(1)}" cy="200" r="7" fill="${D.col('r')}"/><circle cx="${NL(-1)}" cy="200" r="7" fill="${D.col('r')}"/>` + t(NL(0), 305, '1 and −1 are 2 apart; the band is 1 wide', { a: 'middle', s: 16, c: 'r', w: 700 }) + cross(NL(0), 340)) +
      frag(3, circ(M21, [0, 0], 0.45, 'r', { dash: 1, fo: 0.05 }) + circ(M21, [0, 0], 0.22, 'r', { dash: 1, fo: 0.05 }) + t(NL(0), 390, 'however small δ is', { a: 'middle', s: 16, c: 'p' })) +
      frag(4, stamp(NL(0), 455, 'NO VALUE FITS', 'r', { s: 20 })) });

  /* ============ S7 · The shape of a set ============ */
  const isl = (cx, cy, s, c, o = {}) => pl(samp(a => [cx + s * 1.1 * Math.cos(a) * (1 + 0.15 * Math.sin(3 * a + (o.ph || 0))), cy + s * 0.75 * Math.sin(a) * (1 + 0.12 * Math.cos(2 * a + (o.ph || 0)))], 0, 2 * PI, 72), c, { fill: c, fo: o.fo != null ? o.fo : 0.12, sw: 2, dash: o.dash });
  add({ s: 7, d: 30, ti: 'Curves and connected sets', b: 'S7.1',
    tech: 'Left: the definition of a curve, with the elliptical helix (2 cos t, 3 sin t, t) in iso and a small closed loop. Right: two panels. A connected set (two lobes joined by a bridge) with P and Q joined by a curve inside it (✓). Two separate islands: no curve from P to Q stays inside (✗).',
    mo: ['A curve: the range of a continuous X(t), t in an interval. A loop ends where it starts.', 'The elliptical helix (2 cos t, 3 sin t, t), and a loop.', 'Connected: any two points can be joined by a curve inside the set.', 'Two islands: not connected.'],
    vo: "A few words about the shape of sets. A curve is the path traced by a continuous function of one variable on an interval, like this elliptical helix. If it ends where it starts, it's a loop. A set is connected if any two of its points can be joined by a curve that stays inside the set. Two lobes joined by a bridge: connected. Two separate islands: not.",
    why: 'Connected sets are what the Intermediate Value Theorem needs (S8.3).',
    svg: () => {
      const Mh = iso(230, 420, 30, { kx: 0.5, ky: 0.35 });
      return t(40, 70, 'curve: the range of a continuous X(t), t in an interval', { s: 17 }) +
        frag(1, axes3(Mh, [3.5, 4, 8.5]) + curve(Mh, samp(s => [2 * Math.cos(s), 3 * Math.sin(s), s * 0.55], 0, 4 * PI, 160), 'a', { sw: 2.2 }) + fm(110, 140, '(2 cos t, 3 sin t, t)', { s: 15, c: 'a' }) +
          `<path d="M390 380 C 430 330, 470 360, 455 400 S 380 440, 390 380 Z" fill="none" stroke="${D.col('a')}" stroke-width="2.2"/>` + cap(425, 460, 'a loop', { a: 'middle' })) +
        frag(2, box(520, 100, 450, 180, 's', { fo: 0.03 }) + isl(610, 190, 55, 'b') + isl(860, 190, 55, 'b', { ph: 1 }) + `<rect x="650" y="175" width="170" height="30" fill="${D.col('b')}" fill-opacity=".12"/>` +
          `<path d="M600 200 C 660 190, 800 180, 870 195" fill="none" stroke="${D.col('a')}" stroke-width="2.4"/>` + t(590, 205, 'P', { s: 16, c: 'b', w: 800, a: 'end' }) + t(880, 200, 'Q', { s: 16, c: 'b', w: 800 }) + t(745, 260, 'connected', { a: 'middle', s: 16, c: 'g', w: 700 }) + check(840, 261)) +
        frag(3, box(520, 300, 450, 180, 's', { fo: 0.03 }) + isl(620, 390, 55, 'b', { ph: 2 }) + isl(860, 390, 55, 'b', { ph: 3 }) +
          `<path d="M620 395 C 700 330, 780 340, 860 395" fill="none" stroke="${D.col('r')}" stroke-width="2.2" stroke-dasharray="5 6"/>` + t(610, 400, 'P', { s: 16, c: 'b', w: 800, a: 'end' }) + t(870, 400, 'Q', { s: 16, c: 'b', w: 800 }) + t(745, 465, 'not connected', { a: 'middle', s: 16, c: 'r', w: 700 }) + cross(860, 466));
    } });

  const Ms23 = plane(390, 400, 220), Md23 = plane(810, 280, 140);
  add({ s: 7, d: 40, ti: 'Room to move: interior points', b: 'S7.2',
    tech: 'Top left: an open ball of radius r about A, its edge dotted (not included). Bottom left: the Zoom Ball on a blob: a small ball fits inside around an interior point (✓). Middle: the open square 0 < x, y < 1 with three points and their balls of radius min(x, y, 1 − x, 1 − y), shrinking toward the edge but never zero. Right: the closed unit disk; P with ‖P‖ < 1 gets radius 1 − ‖P‖, and the triangle inequality line.',
    mo: ['Open ball of radius r about A: all X with ‖X − A‖ < r. The edge is not included.', 'Interior point: some ball around it fits inside the set.', 'Open square 0 < x, y < 1: use radius min(x, y, 1 − x, 1 − y). It shrinks near the edge but never reaches 0.', 'Closed disk x² + y² ≤ 1: if ‖P‖ < 1, radius 1 − ‖P‖ works: ‖Q‖ ≤ ‖Q − P‖ + ‖P‖ < 1.'],
    vo: "An open ball of radius r about A is every point closer than r to A, not counting the surface. A point of a set is an interior point if some ball around it fits entirely inside the set: there's room to move in every direction. In the open square, every point is interior: use the distance to the nearest edge as the radius. It shrinks as you approach an edge, but never reaches zero. In the closed disk, any point P closer than one to the centre is interior, with radius one minus its length. The triangle inequality guarantees the whole ball stays inside.",
    why: 'The Zoom Ball is the test for open, boundary and closed in the next frame.',
    svg: () => {
      const Ma = plane(140, 170, 60);
      return circ(Ma, [0, 0], 1.3, 'b', { dash: 1, fo: 0.08 }) + dot(Ma, [0, 0], 'p', { l: 'A', lo: [-18, 4] }) + seg(Ma, [0, 0], [1.3, 0], 'c', { sw: 1.5 }) + t(Ma(0.65, 0)[0], Ma(0.65, 0)[1] - 6, 'r', { a: 'middle', s: 15, c: 'c', w: 700 }) +
        fm(40, 285, '‖X − A‖ < r', { s: 18, c: 'b' }) + cap(40, 308, 'the dotted edge is not included') +
        frag(1, isl(150, 410, 70, 'b') + circ(plane(170, 405, 1), [0, 0], 22, 'g', { fo: 0.15 }) + dot(plane(170, 405, 1), [0, 0], 'p', { r: 3 }) + t(150, 510, 'interior: room in every direction', { a: 'middle', s: 14, c: 'g' })) +
        frag(2, poly(Ms23, [[0, 0], [1, 0], [1, 1], [0, 1]], 'b', { dash: 1, fo: 0.08 }) + [[0.5, 0.5], [0.8, 0.35], [0.93, 0.85]].map(([x, y]) => circ(Ms23, [x, y], Math.min(x, y, 1 - x, 1 - y), 'g', { fo: 0.12 }) + dot(Ms23, [x, y], 'p', { r: 3 })).join('') +
          fm(390, 140, 'r = min(x, y, 1 − x, 1 − y)', { s: 15, c: 'g' }) + cap(500, 425, 'open square 0 < x, y < 1', { a: 'middle' })) +
        frag(3, circ(Md23, [0, 0], 1, 'b', { fo: 0.08 }) + dot(Md23, [0.45, 0.3], 'p', { l: 'P', lo: [-16, 4] }) + circ(Md23, [0.45, 0.3], 1 - Math.hypot(0.45, 0.3), 'g', { fo: 0.15 }) +
          cap(810, 445, 'closed disk x² + y² ≤ 1', { a: 'middle' }) + fm(810, 480, 'radius 1 − ‖P‖', { a: 'middle', s: 15, c: 'g' }) + fm(810, 510, '‖Q‖ ≤ ‖Q − P‖ + ‖P‖ < 1', { a: 'middle', s: 15 }));
    } });

  const Mo24 = plane(60, 290, 200), Mc24 = plane(350, 290, 200);
  add({ s: 7, d: 40, ti: 'Open, boundary, closed', b: 'S7.3',
    tech: 'Two squares side by side: the open square (dotted edge) and the closed square (solid edge). An interior Zoom Ball in each. Then a Zoom Ball on the edge of each: always half in, half out; on the open square the edge point is a red hollow dot (left out), on the closed one a solid dot (kept). Definitions type in at the right. Last, a result card on complements.',
    mo: ['0 < x, y < 1 and 0 ≤ x, y ≤ 1.', 'Open: every point is an interior point.', 'Boundary point: every ball around it holds points in and points out.', 'Closed: contains all its boundary points. Closure: the set plus its boundary.', 'Result: the complement of an open set is closed, and of a closed set, open.'],
    vo: "A set is open if every point is interior, like the open square. A boundary point is one where every ball, however small, holds points of the set and points outside it, like the points on the edge of the square. A set and its complement always share their boundary. A set is closed if it contains all its boundary points, like the square with its edges. Adding the boundary to any set gives its closure. And the two ideas are mirror images: the complement of an open set is closed, and the complement of a closed set is open.",
    why: 'Closed is half of the hypothesis of the Extreme Value Theorem.',
    svg: () => poly(Mo24, [[0, 0], [1, 0], [1, 1], [0, 1]], 'b', { dash: 1, fo: 0.08 }) + poly(Mc24, [[0, 0], [1, 0], [1, 1], [0, 1]], 'b', { fo: 0.08 }) +
      cap(160, 330, '0 < x, y < 1', { a: 'middle' }) + cap(450, 330, '0 ≤ x, y ≤ 1', { a: 'middle' }) +
      frag(1, circ(Mo24, [0.4, 0.55], 0.15, 'g', { fo: 0.15 }) + circ(Mc24, [0.4, 0.55], 0.15, 'g', { fo: 0.15 }) + t(640, 120, 'open: every point interior', { s: 16, c: 'g', w: 700 })) +
      frag(2, circ(Mo24, [1, 0.3], 0.15, 'a', { fo: 0.12 }) + hole(Mo24, [1, 0.3]) + circ(Mc24, [1, 0.3], 0.15, 'a', { fo: 0.12 }) + dot(Mc24, [1, 0.3], 'b') +
        t(640, 170, 'boundary point:', { s: 16, c: 'a', w: 700 }) + t(640, 195, 'every ball holds points', { s: 15 }) + t(640, 218, 'in and out', { s: 15 })) +
      frag(3, t(640, 268, 'closed: holds all', { s: 16, c: 'b', w: 700 }) + t(640, 291, 'its boundary points', { s: 16, c: 'b', w: 700 }) + t(640, 320, 'closure: set + boundary', { s: 15 }) +
        t(160, 360, 'edge left out: open', { a: 'middle', s: 15, c: 'r' }) + t(450, 360, 'edge kept: closed', { a: 'middle', s: 15, c: 'b' })) +
      frag(4, result(60, 400, 700, 'complement of open = closed,  complement of closed = open', { s: 18, h: 80 })) });

  const Mb25 = plane(150, 260, 75);
  add({ s: 7, d: 35, ti: 'Bounded, and keeping limits', b: 'S7.4',
    tech: 'Left: the open unit disk inside a dashed teal ball about the origin (bounded, ✓). Middle: the solid cylinder x² + y² < 1 in iso, its top and bottom fading out with arrows up and down (open, not bounded, ✗). Right: a result card, then a sequence marching to the corner of the open square (red hollow corner: the limit is missing) and of the closed square (the limit is there, ✓).',
    mo: ['Bounded: fits inside some ball about the origin. The open unit disk is bounded.', 'The solid cylinder x² + y² < 1 in ℝ³: open, but it runs off forever up and down.', 'Result: a sequence in a closed set can only converge to a point of the set.', 'Open square: the limit (a corner) is missing. Closed square: it\'s there.'],
    vo: "A set is bounded if it fits inside some ball about the origin. The open unit disk is bounded. The solid cylinder around the z-axis is open, but it runs off forever up and down, so it isn't bounded. And here's why closed sets matter: a sequence of points in a closed set can only converge to a point of that set. In the open square, a sequence can march toward a corner that isn't there. In the closed square, the corner is there to land on.",
    why: 'Bounded is the other half of the Extreme Value Theorem hypothesis; keeping limits is how its proof uses closed.',
    svg: () => {
      const Mcy = iso(420, 300, 50, { kx: 0.5, ky: 0.35 }), Mq1 = plane(640, 470, 120), Mq2 = plane(810, 470, 120);
      const seq = [...Array(8).keys()].map(k => [1 - 0.5 * Math.pow(0.65, k), 1 - 0.45 * Math.pow(0.65, k)]);
      return circ(Mb25, [0, 0], 1, 'b', { dash: 1, fo: 0.12 }) + circ(Mb25, [0, 0], 1.45, 'c', { nofill: 1, dash: 1, sw: 1.5 }) + dot(Mb25, [0, 0], 'p', { r: 3 }) +
        t(150, 400, 'bounded', { a: 'middle', s: 17, c: 'g', w: 700 }) + check(225, 401) +
        frag(1, ring3(Mcy, 1, -2, 'b', { dash: 1, sw: 1.4 }) + ring3(Mcy, 1, 2, 'b', { dash: 1, sw: 1.4 }) + seg3(Mcy, [0, -1, -2], [0, -1, 2], 'b', { dash: 1 }) + seg3(Mcy, [0, 1, -2], [0, 1, 2], 'b', { dash: 1 }) +
          vec3(Mcy, [0, 0, 2], [0, 0, 3.3], 'r') + vec3(Mcy, [0, 0, -2], [0, 0, -3.3], 'r') + t(420, 515, 'open, not bounded', { a: 'middle', s: 17, c: 'r', w: 700 }) + cross(530, 516)) +
        frag(2, result(600, 70, 370, 'a sequence in a closed set\nconverges inside the set', { h: 96 })) +
        frag(3, poly(Mq1, [[0, 0], [1, 0], [1, 1], [0, 1]], 'b', { dash: 1, fo: 0.08 }) + seq.map(p => dot(Mq1, p, 'a', { r: 3 })).join('') + hole(Mq1, [1, 1]) +
          poly(Mq2, [[0, 0], [1, 0], [1, 1], [0, 1]], 'b', { fo: 0.08 }) + seq.map(p => dot(Mq2, p, 'a', { r: 3 })).join('') + dot(Mq2, [1, 1], 'g', { r: 6 }) +
          t(700, 500, 'missing', { a: 'middle', s: 14, c: 'r' }) + t(870, 500, 'there', { a: 'middle', s: 14, c: 'g' }));
    } });

  /* ============ S8 · Highest and lowest ============ */
  add({ s: 8, d: 35, ti: 'The Extreme Value Theorem', b: 'S8.1',
    tech: 'A result card across the top. Three red mini-plots light in turn: 1/x on (0, 1) shooting up; x on (0, 1) with hollow endpoints (never reaches 0 or 1); the tilted plane f(x, y) = x over the whole plane, rising forever. A banner: both words are needed.',
    mo: ['Result: a continuous function on a closed, bounded set reaches a maximum and a minimum.', 'Not closed: 1/x on (0, 1) shoots up forever.', 'Not closed: x on (0, 1) creeps toward 0 and 1 without reaching either.', 'Not bounded: f(x, y) = x on the whole plane has no top.', 'Closed and bounded: both are needed.'],
    vo: "Here's the payoff. A continuous function on a set that is closed and bounded reaches a highest value and a lowest value. Both words matter. On the open interval from zero to one, one over x shoots up forever. Even x itself creeps toward zero and one without ever reaching either. And on the whole plane, which is closed but not bounded, the function x just keeps rising.",
    why: 'States the main theorem of the continuity half and shows why each hypothesis is there.',
    svg: () => {
      const P = (i, title) => box(30 + i * 320, 170, 300, 290, 'r', { fo: 0.04 }) + t(180 + i * 320, 200, title, { a: 'middle', s: 15, c: 'r', w: 700 });
      const A = plane(80, 420, 200), B = plane(400, 420, 200), Cp = plane(800, 330, 85);
      return result(30, 60, 940, 'continuous on a closed, bounded set  ⇒  reaches a maximum and a minimum', { s: 19, h: 84 }) +
        frag(1, P(0, 'not closed: 1/x on (0, 1)') + grid(A, 0, 1.1, 0, 1.05, { nogrid: 1 }) + curve(A, samp(x => [x, Math.min(1.05, 0.1 / x)], 0.095, 1, 60), 'a', { sw: 2.4 }) + hole(A, [1, 0.1], 'a', { r: 4 }) + vec(A, [0.1, 0.9], [0.1, 1.05], 'r', { sw: 2, h: 9 }) + cap(180, 445, 'no maximum', { a: 'middle', c: 'r' })) +
        frag(2, P(1, 'not closed: x on (0, 1)') + grid(B, 0, 1.1, 0, 1.05, { nogrid: 1 }) + seg(B, [0, 0], [1, 1], 'a', { sw: 2.4 }) + hole(B, [0, 0], 'r', { r: 5 }) + hole(B, [1, 1], 'r', { r: 5 }) + cap(500, 445, 'never reaches 0 or 1', { a: 'middle', c: 'r' })) +
        frag(3, P(2, 'not bounded: x on the plane') + grid(Cp, -1.4, 1.6, -1.2, 1.4, { nogrid: 1, xl: 'x', yl: 'f' }) + seg(Cp, [-1.2, -1.2], [1.1, 1.1], 'a', { sw: 2.4 }) + vec(Cp, [1.1, 1.1], [1.4, 1.4], 'r', { sw: 2.4, h: 10 }) + vec(Cp, [-1.1, -1.1], [-1.4, -1.4], 'r', { sw: 2.4, h: 10 }) + cap(820, 445, 'side view: f = x has no top', { a: 'middle', c: 'r' })) +
        frag(4, banner('Closed and bounded: drop either word and the theorem fails.')) ;
    } });

  const M27 = plane(60, 480, 115);
  const scat = (() => { const out = []; let s = 7; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280; for (let i = 0; i < 26; i++) { const k = i < 18 ? 0.35 * Math.pow(0.85, i) : 1.2; out.push([1.69 + (rnd() - 0.5) * k * 2, 1.43 + (rnd() - 0.5) * k * 2]); } return out.filter(([x, y]) => x > 0.2 && x < 3.8 && y > 0.2 && y < 2.8); })();
  add({ s: 8, d: 50, ti: 'Why it\'s true: halving cubes', b: 'S8.2',
    tech: 'Halving Cubes. Left: the set (grey blob) on a grid of unit squares, sprinkled with points Xₖ where |f(Xₖ)| > k. One unit square holding infinitely many lights amber; it is halved, a half lights; again and again (nested squares, thinner strokes), closing in on Y. One point per square, a dashed path, converges to Y. Right: the argument in short lines, ending with ✗ (contradiction) and then ✓ (the maximum is reached).',
    mo: ['Suppose f were unbounded: points X₁, X₂, … with |f(Xₖ)| > k.', 'Finitely many unit squares cover the set, so one holds infinitely many of the points.', 'Halve it; one half still does. Again, and again: the squares close in on a point Y.', 'One point from each square: they converge to Y. Y is in the set, because the set is closed.', 'Continuity: f near Y stays near f(Y). But these values run off to infinity. Contradiction: f is bounded.', 'Values have a least upper bound M. Trap points with values creeping up to M the same way: f = M at their limit.'],
    vo: "Why is it true? Suppose the function were unbounded: there'd be points where its size exceeds one, two, three, and so on. The set is bounded, so finitely many unit squares cover it, and one of them must hold infinitely many of these points. Halve it: one half still holds infinitely many. Halve again, and again. The squares close in on a single point, Y. Pick one point from each square, and they converge to Y. Y is in the set, because the set is closed. Now continuity says the values near Y stay near f of Y, but these values run off to infinity. Contradiction: the function is bounded. Bounded values have a least upper bound, M, a basic fact about real numbers. Trap points whose values creep up to M in the same way, and at their limit, f equals M. Closed and bounded is exactly what lets us trap a sequence: bounded, so finitely many boxes cover it; closed, so the point we trap is still in the set.",
    why: 'The one real proof in the video; it shows exactly where each hypothesis is used.',
    svg: () => {
      const sq = (x0, y0, s, c, sw) => poly(M27, [[x0, y0], [x0 + s, y0], [x0 + s, y0 + s], [x0, y0 + s]], c, { fo: 0.1, sw });
      return grid(M27, 0, 4, 0, 3, { step: 1 }) + pl(samp(a => M27(2 + 1.7 * Math.cos(a) * (1 + 0.08 * Math.sin(3 * a)), 1.5 + 1.2 * Math.sin(a)), 0, 2 * PI, 72), 's', { fill: 's', fo: 0.08, sw: 1.5 }) +
        scat.map(p => dot(M27, p, 'b', { r: 3 })).join('') + t(560, 90, 'Suppose f were unbounded:', { s: 17 }) + fm(560, 120, '|f(Xₖ)| > k', { s: 18, c: 'b' }) +
        frag(1, sq(1, 1, 1, 'a', 2.5) + t(560, 165, 'one unit square holds infinitely many', { s: 16 })) +
        frag(2, sq(1.5, 1, 0.5, 'a', 2) + sq(1.5, 1.25, 0.25, 'a', 1.6) + sq(1.625, 1.375, 0.125, 'a', 1.3) + t(560, 210, 'halve, keep; halve, keep; …', { s: 16 })) +
        frag(3, curve(M27, [[1.3, 1.9], [1.8, 1.2], [1.6, 1.45], [1.72, 1.41], [1.69, 1.43]], 'a', { dash: 1, sw: 1.4 }) + dot(M27, [1.69, 1.43], 'p', { r: 4 }) + t(M27(1.69, 1.43)[0] + 8, M27(1.69, 1.43)[1] - 10, 'Y', { s: 16, w: 800 }) +
          t(560, 255, 'one point per square: they converge to Y', { s: 16 }) + t(560, 280, 'Y is in the set: it is closed', { s: 16, c: 'b', w: 700 })) +
        frag(4, fm(560, 325, 'f(Yₘ) → f(Y),  but  |f(Yₘ)| → ∞', { s: 16 }) + t(560, 355, 'contradiction: f is bounded', { s: 16, c: 'r', w: 700 }) + cross(820, 356)) +
        frag(5, t(560, 405, 'M = the least upper bound of the values', { s: 16 }) + t(560, 432, 'trap values creeping up to M the same way', { s: 16 }) + fm(560, 465, 'f = M at their limit', { s: 18, c: 'g' }) + check(800, 466));
    } });

  add({ s: 8, d: 25, ti: 'Bonus: the Intermediate Value Theorem', b: 'S8.3',
    tech: 'Left: a connected blob with A and B, f(A) < y < f(B). A curve X(t) joins them inside the set. Right: the graph of f(X(t)) for t in [a, b], an ordinary function of one variable, crossing the level y (amber dashed) at t₁ (✓). The crossing point lights on the curve on the left.',
    mo: ['A connected set; points A and B with f(A) < y < f(B).', 'Join them by a curve X(t), a ≤ t ≤ b, inside the set.', 'f(X(t)) is an ordinary continuous function of t: it crosses y at some t₁.', 'So f = y at the point X(t₁).'],
    vo: "One bonus. On a connected set, a continuous number-valued function takes every value in between. If f of A is below y and f of B is above, join A to B by a curve. Along the curve, f is an ordinary continuous function of one variable, so it crosses y somewhere, and at that point of the set, f equals y.",
    why: 'Puts connected sets to work and connects back to single-variable calculus.',
    svg: () => {
      const Mg = plane(600, 420, 1);
      const g = s => 330 - 220 * (0.15 + 0.85 * (s / 300) + 0.18 * Math.sin(s / 30));
      return isl(250, 290, 160, 'b', { fo: 0.08 }) + dot(plane(130, 330, 1), [0, 0], 'b', { l: 'A', lo: [-18, 4] }) + dot(plane(380, 240, 1), [0, 0], 'b', { l: 'B', lo: [8, 4] }) + fm(80, 110, 'f(A) < y < f(B)', { s: 19 }) +
        frag(1, `<path d="M130 330 C 200 380, 230 220, 290 280 S 350 250, 380 240" fill="none" stroke="${D.col('a')}" stroke-width="2.6"/>` + fm(240, 420, 'X(t), a ≤ t ≤ b', { a: 'middle', s: 16, c: 'a' })) +
        frag(2, line(600, 330, 920, 330, 'p') + line(600, 330, 600, 90, 'p') + line(600, 180, 920, 180, 'a', { dash: 1 }) + t(930, 185, 'y', { s: 16, c: 'a', w: 700 }) +
          pl(samp(s => [600 + s, g(s)], 0, 300, 80), 'a', { sw: 2.4 }) + t(760, 382, 'f(X(t)), an ordinary function of t', { a: 'middle', s: 14, c: 'd' }) +
          line(729, 180, 729, 330, 'g', { dash: 1, sw: 1.4 }) + t(729, 350, 't₁', { a: 'middle', s: 14, c: 'g', w: 700 }) + check(760, 160)) +
        frag(3, dot(plane(262, 271, 1), [0, 0], 'g', { r: 6, l: 'f = y here', lo: [-30, -14] })) ;
    } });

  /* ============ S9 · Uniform continuity ============ */
  const M29 = plane(250, 300, 55);
  add({ s: 9, d: 45, ti: 'One δ for everywhere', b: 'S9.1',
    tech: 'Continuity lets δ depend on the point; uniform continuity asks for one δ for the whole set. Left: equal-sized blue δ balls slide across a set. Then the failure: ‖X‖², with a two-row table at (1000, 0) and (1001, 0) (✗). A result card. Last, xy on the closed unit square (✓).',
    mo: ['Uniformly continuous: one δ that works at every point at once.', 'The ball may not change size as it slides around.', '‖X‖² fails: at (1000, 0) and (1001, 0), one unit apart, the outputs are 2001 apart.', 'Result: continuous on a closed, bounded set ⇒ uniformly continuous.', 'xy on the closed square 0 ≤ x, y ≤ 1: uniformly continuous.'],
    vo: "Ordinary continuity lets the precision depend on the point: steep places need a smaller delta. Uniform continuity asks for one delta that works everywhere at once, a ball that may not shrink as it slides around. The squared length fails this. At a thousand, zero and a thousand and one, zero, the inputs are one unit apart, but the outputs are two thousand and one apart, and far enough out, no fixed delta is small enough. Yet closed and bounded rescues us again: a continuous function on a closed, bounded set is uniformly continuous. Like x times y on the closed unit square. It rules out the runaway at infinity and the trouble at a missing edge, and then one precision serves the whole set.",
    why: 'Closes the continuity half; the same hypothesis gives a second guarantee.',
    svg: () => t(40, 60, 'Uniformly continuous: one δ for every point at once', { s: 20, w: 700 }) +
      isl(250, 300, 130, 's', { fo: 0.05 }) +
      frag(1, [[-2.3, 0.4], [-0.8, -1.2], [0.4, 0.9], [1.9, -0.3]].map(p => circ(M29, p, 0.6, 'b', { dash: 1 }) + dot(M29, p, 'b', { r: 3 })).join('') + arr(170, 360, 340, 360, 'b', { sw: 1.5, dash: 1 }) + cap(250, 470, 'same size everywhere', { a: 'middle', c: 'b' })) +
      frag(2, box(520, 90, 450, 150, 'r', { fo: 0.05 }) + fm(540, 125, 'g(X) = ‖X‖²', { s: 19, c: 'a' }) + fm(540, 160, 'X = (1000, 0):  1,000,000', { s: 17 }) + fm(540, 190, 'Y = (1001, 0):  1,002,001', { s: 17 }) +
        t(540, 222, 'one unit apart, outputs 2001 apart', { s: 16, c: 'r', w: 700 }) + cross(900, 223)) +
      frag(3, result(520, 260, 450, 'continuous on a closed, bounded set\n⇒ uniformly continuous', { h: 96 })) +
      frag(4, fm(540, 400, 'xy  on  0 ≤ x, y ≤ 1', { s: 20 }) + t(540, 430, 'uniformly continuous', { s: 16, c: 'g', w: 700 }) + check(720, 431)) });

  /* ============ S10 · Coordinates that fit the shape ============ */
  const Mrt = (r, th) => [n1(70 + r * 120), n1(480 - th * 46)];
  Mrt.u = 1;
  const Mxy = plane(745, 300, 92);
  const RECTS = [[1, 2, 0.2, 1.2, 'b'], [0.5, 1.1, 2, 3, 'v'], [1.5, 2.3, 3.6, 5.4, 'c']];
  function n1(v) { return Math.round(v * 10) / 10; }
  add({ s: 10, d: 35, ti: 'Polar: rectangles become sectors', b: 'S10.1',
    tech: 'Formulas at top left. Right: the xy-plane with a point P, its distance r (teal) and angle θ (arc). Left: the (r, θ) plane, r across, θ up to 2π. The Coordinate Morph: each rectangle in (r, θ) bends into a sector of an annulus in (x, y), one after another (blue, lilac, teal), with a lilac arrow for the polar map F.',
    mo: ['x = r cos θ, y = r sin θ, r = √(x² + y²): distance and angle.', 'The polar map F(r, θ) = (r cos θ, r sin θ): the rectangle 1 ≤ r ≤ 2, 0.2 ≤ θ ≤ 1.2 becomes a sector of a ring.', 'Another rectangle, another sector.', 'And a third: boxes in (r, θ) are curved pieces in (x, y).'],
    vo: "Some shapes are easier in other coordinates. In polar coordinates a point is given by its distance r from the origin and its angle theta: x is r cosine theta, y is r sine theta. Think of that as a function from the r theta plane to the x y plane. It bends a rectangle in r and theta into a sector of a ring. Another rectangle, another sector. Rectangles in r and theta are curved pieces in x and y.",
    why: 'Coordinates as a mapping: the idea later used to change variables in integrals.',
    svg: () => fm(40, 60, 'x = r cos θ,  y = r sin θ,  r = √(x² + y²)', { s: 19 }) +
      line(70, 480, 400, 480, 'p', { sw: 1.5 }) + line(70, 480, 70, 170, 'p', { sw: 1.5 }) + t(405, 485, 'r', { s: 15, c: 'd', it: 1 }) + t(62, 165, 'θ', { s: 15, c: 'd', it: 1, a: 'end' }) + line(66, Mrt(0, 2 * PI)[1], 74, Mrt(0, 2 * PI)[1], 'p') + t(60, Mrt(0, 2 * PI)[1] + 5, '2π', { s: 12, c: 'd', a: 'end' }) +
      grid(Mxy, -2.4, 2.4, -2.4, 2.4, { nogrid: 1, xl: 'x', yl: 'y' }) + vec(Mxy, [0, 0], [1.12, 1.41], 'c', { sw: 2, h: 10 }) + dot(Mxy, [1.12, 1.41], 'b', { l: 'P', lo: [8, -6] }) + arc(Mxy, [0, 0], 0, 0.9, 30, 'c', { l: 'θ' }) + t(Mxy(0.4, 0.75)[0] - 10, Mxy(0.4, 0.75)[1], 'r', { s: 15, c: 'c', w: 700, a: 'end' }) +
      RECTS.map(([r1, r2, a1, a2, c], i) => frag(i + 1, pl([Mrt(r1, a1), Mrt(r2, a1), Mrt(r2, a2), Mrt(r1, a2)], c, { fill: c, fo: 0.2, sw: 2 }) + sector(Mxy, r1, r2, a1, a2, c) +
        (i === 0 ? arr(420, 330, 560, 330, 'v', { sw: 2 }) + fm(490, 315, 'F', { a: 'middle', s: 20, c: 'v', w: 700 }) + fm(490, 360, '(r, θ) ↦ (r cos θ, r sin θ)', { a: 'middle', s: 12, c: 'v' }) : ''))).join('') });

  const Mc31 = iso(700, 450, 60, { kx: 0.5, ky: 0.35 });
  add({ s: 10, d: 35, ti: 'Cylindrical: a box becomes a ring', b: 'S10.2',
    tech: 'Formulas at top left. Iso frame on the right. The point (√2, √2, 3): floor radius 2 and angle π/4, riser of height 3. Then the box 1 ≤ r ≤ 2, 0 ≤ θ ≤ π, 3 ≤ z ≤ 4 morphs into half a thick ring floating at height 3 to 4. Its x, y, z description types in. Last, θ extended to 2π closes the ring (dashed other half).',
    mo: ['Cylindrical: polar in the floor, z unchanged. x = r cos θ, y = r sin θ, z = z.', '(√2, √2, 3) is (r, θ, z) = (2, π/4, 3).', 'The box 1 ≤ r ≤ 2, 0 ≤ θ ≤ π, 3 ≤ z ≤ 4 is half a thick ring.', 'In x, y, z the same region needs y ≥ 0, 1 ≤ x² + y² ≤ 4, 3 ≤ z ≤ 4.', 'Extend θ to 2π and the ring closes.'],
    vo: "In space, cylindrical coordinates use polar coordinates in the floor and keep the height z. The point root two, root two, three is at distance two and angle pi over four, at height three. Now a box in r, theta and z: r from one to two, theta from zero to pi, z from three to four. It's half of a thick ring. In x, y and z, the same region needs three inequalities with squares in them. Let theta run all the way to two pi, and the ring closes. In the right coordinates, a curved region is just a box. That will matter a lot once we start integrating.",
    why: 'The payoff of matching coordinates to shape.',
    svg: () => {
      const P = [Math.SQRT2, Math.SQRT2, 3];
      return fm(40, 70, 'x = r cos θ,  y = r sin θ,  z = z', { s: 19 }) + axes3(Mc31, [3, 3, 5.6]) +
        frag(1, fm(40, 130, '(√2, √2, 3)  ↦  (r, θ, z) = (2, π/4, 3)', { s: 17, c: 'b' })) +
        fragOut(2, frag(1, seg3(Mc31, [0, 0, 0], [P[0], P[1], 0], 'c', { sw: 2 }) + seg3(Mc31, [P[0], P[1], 0], P, 'c', { dash: 1 }) + ring3(Mc31, 0.6, 0, 'c', { a1: 0, a2: PI / 4, sw: 2 }) + dot(Mc31, P, 'b', { l: '(√2, √2, 3)', lo: [8, -6], ls: 14 }))) +
        frag(2, ringSolid(Mc31, 1, 2, 0, PI, 3, 4, 'b') + box(40, 180, 300, 110, 'v', { fo: 0.06 }) + fm(56, 212, '1 ≤ r ≤ 2', { s: 17, c: 'v' }) + fm(56, 240, '0 ≤ θ ≤ π', { s: 17, c: 'v' }) + fm(56, 268, '3 ≤ z ≤ 4', { s: 17, c: 'v' }) + cap(200, 310, 'a box in (r, θ, z)', { a: 'middle' }) + arr(350, 235, 430, 235, 'v')) +
        frag(3, box(40, 340, 330, 110, 'p', { fo: 0.04 }) + t(56, 365, 'in x, y, z:', { s: 14, c: 'd' }) + fm(56, 392, 'y ≥ 0,  1 ≤ x² + y² ≤ 4', { s: 16 }) + fm(56, 420, '3 ≤ z ≤ 4', { s: 16 })) +
        frag(4, ring3(Mc31, 2, 3, 'b', { a1: PI, a2: 2 * PI, dash: 1, sw: 1.4 }) + ring3(Mc31, 2, 4, 'b', { a1: PI, a2: 2 * PI, dash: 1, sw: 1.4 }) + ring3(Mc31, 1, 4, 'b', { a1: PI, a2: 2 * PI, dash: 1, sw: 1.2 }) + cap(975, 505, 'θ up to 2π: the ring closes', { a: 'end', c: 'b' }));
    } });

  const Ms32 = iso(300, 400, 85, { kx: 0.5, ky: 0.35 });
  const rho = 2.4, phi = 0.8, th32 = 0.9;
  const sp = (r, f, t0) => [r * Math.sin(f) * Math.cos(t0), r * Math.sin(f) * Math.sin(t0), r * Math.cos(f)];
  add({ s: 10, d: 30, ti: 'Spherical coordinates', b: 'S10.3',
    tech: 'Iso frame. A point P. ρ: the teal segment from the origin. φ: an arc from the positive z-axis down to OP. θ: the same angle as polar, an arc on the floor to the shadow of OP (dashed). The formulas type in at the right. Last, a small sphere icon: the sphere of radius 3 is just ρ = 3.',
    mo: ['A point P in space.', 'ρ: its distance from the origin.', 'φ: the angle down from the positive z-axis, 0 ≤ φ ≤ π.', 'θ: the same angle as in polar coordinates.', 'x = ρ sin φ cos θ, y = ρ sin φ sin θ, z = ρ cos φ.', 'The sphere of radius 3: just ρ = 3.'],
    vo: "Spherical coordinates describe a point by three numbers. Rho is its distance from the origin. Phi is the angle down from the positive z-axis, from zero to pi. And theta is the same angle as in polar coordinates. Then x is rho sine phi cosine theta, y is rho sine phi sine theta, and z is rho cosine phi. The sphere of radius three, which needs a square root in x, y and z, is simply rho equals three.",
    why: 'The third coordinate system, set up for the pause beat on the cone.',
    svg: () => {
      const P = sp(rho, phi, th32), Pf = [P[0], P[1], 0];
      return axes3(Ms32, [2.6, 2.6, 3]) + dot(Ms32, P, 'b', { l: 'P', lo: [8, -6] }) +
        frag(1, seg3(Ms32, [0, 0, 0], P, 'c', { sw: 2.6 }) + t(Ms32(...sp(1.4, phi, th32))[0] + 6, Ms32(...sp(1.4, phi, th32))[1] + 18, 'ρ', { s: 20, c: 'c', w: 800 })) +
        frag(2, curve(Ms32, samp(a => sp(0.8, a, th32), 0, phi, 20), 'a', { sw: 2.4 }) + t(Ms32(...sp(1.05, phi / 2, th32))[0] + 4, Ms32(...sp(1.05, phi / 2, th32))[1], 'φ', { s: 20, c: 'a', w: 800 })) +
        frag(3, seg3(Ms32, [0, 0, 0], Pf, 'd', { dash: 1 }) + seg3(Ms32, P, Pf, 'd', { dash: 1 }) + curve(Ms32, samp(a => [0.7 * Math.cos(a), 0.7 * Math.sin(a), 0], 0, th32, 20), 'v', { sw: 2.4 }) +
          t(Ms32(0.9 * Math.cos(th32 / 2), 0.9 * Math.sin(th32 / 2), 0)[0], Ms32(0.9 * Math.cos(th32 / 2), 0.9 * Math.sin(th32 / 2), 0)[1] + 18, 'θ', { s: 20, c: 'v', w: 800 })) +
        frag(4, fm(600, 160, 'x = ρ sin φ cos θ', { s: 20 }) + fm(600, 195, 'y = ρ sin φ sin θ', { s: 20 }) + fm(600, 230, 'z = ρ cos φ', { s: 20 }) + cap(600, 265, 'ρ ≥ 0,  0 ≤ φ ≤ π,  0 ≤ θ ≤ 2π')) +
        frag(5, sph(iso(680, 400, 22, { kx: 0.5, ky: 0.35 }), [0, 0, 0], 3, 'c', { fo: 0.08 }) + fm(800, 390, 'ρ = 3', { s: 24, c: 'c' }) + cap(800, 420, 'the sphere of radius 3'));
    } });

  const Mk33 = iso(210, 420, 85, { kx: 0.5, ky: 0.35 });
  add({ s: 10, d: 35, ti: 'Your turn: the cone', b: 'S10.3',
    tech: PAUSE + ' The cone z = √(x² + y²) in iso on the left (rim ring and generators). After the pause, the slice y = 0 lights its two generators (z = |x|) with a 45° arc from the z-axis; the answer φ = π/4 types in with a ✓. Last, a small iso on the right: the upper half shell between radii 1 and 3, inner surface dotted (left out).',
    mo: ['The cone z = √(x² + y²): what does it look like in spherical coordinates?', 'Your turn. The ring counts 4, 3, 2, 1.', 'In the plane y = 0 the cone is z = |x|: every point makes 45° with the z-axis.', 'So the cone is φ = π/4, with ρ and θ free.', 'One more: the upper half shell between radii 1 and 3 is 1 < ρ ≤ 3, 0 ≤ φ ≤ π/2.'],
    vo: "Your turn. This cone is z equals the square root of x squared plus y squared. What does it look like in spherical coordinates? [4 s] Slice it with the plane y equals zero, and you get z equals the absolute value of x: two lines at forty-five degrees to the z-axis. Every point on the cone makes that same angle. So the whole cone is just phi equals pi over four, with rho and theta free. And the upper half of a shell between radii one and three is rho between one and three, phi between zero and pi over two.",
    why: 'A check that φ has landed, plus a second region that becomes a box.',
    svg: () => {
      const gens = [0, PI / 2, PI, 3 * PI / 2, PI / 4, 3 * PI / 4, 5 * PI / 4, 7 * PI / 4];
      const Mh = iso(840, 395, 38, { kx: 0.5, ky: 0.35 });
      const [hx, hy] = Mh(0, 0, 0);
      const dome = (R, c, o) => pl(samp(a => [hx + R * 38 * Math.cos(a), hy - R * 38 * Math.sin(a)], 0, PI, 40), c, o);
      return axes3(Mk33, [2.6, 2.6, 3]) + ring3(Mk33, 2, 2, 'a', { sw: 2 }) + gens.map(a => seg3(Mk33, [0, 0, 0], [2 * Math.cos(a), 2 * Math.sin(a), 2], 'a', { sw: 1.2, op: 0.6 })).join('') +
        fm(440, 90, 'z = √(x² + y²)', { s: 22, c: 'a' }) + t(440, 125, 'in spherical coordinates?', { s: 18, w: 700 }) +
        pause(1, 'Your turn.', 930, 62, 560, 175) +
        frag(2, seg3(Mk33, [0, 0, 0], [2, 0, 2], 'g', { sw: 3 }) + seg3(Mk33, [0, 0, 0], [-2, 0, 2], 'g', { sw: 3 }) + curve(Mk33, samp(a => [0.8 * Math.sin(a), 0, 0.8 * Math.cos(a)], 0, PI / 4, 16), 'c', { sw: 2.4 }) +
          fm(440, 240, 'y = 0:  z = |x|', { s: 18 }) + t(440, 270, 'every point makes 45° with the z-axis', { s: 16, c: 'c' })) +
        frag(3, box(430, 295, 300, 56, 'g', { fo: 0.08 }) + fm(446, 331, 'φ = π/4', { s: 24, c: 'g' }) + cap(560, 331, 'ρ, θ free') + check(700, 333)) +
        frag(4, line(hx - 3 * 38 - 10, hy, hx + 3 * 38 + 10, hy, 'p', { sw: 1 }) + dome(3, 'b', { fill: 'b', fo: 0.12, sw: 2 }) + dome(1, 'b', { dash: 1, sw: 1.6 }) + ring3(Mh, 3, 0, 'b', { dash: 1, sw: 1.2 }) +
          fm(820, 472, '1 < ρ ≤ 3, 0 ≤ φ ≤ π/2', { a: 'middle', s: 15, c: 'b' }) + cap(820, 497, 'upper half shell; inner surface left out', { a: 'middle' }));
    } });

  /* ============ S11 · Outro ============ */
  add({ s: 11, d: 30, ti: 'What a function of several variables is', b: 'S11.1',
    tech: 'Three cards light in turn across the top, each with a tiny icon: pictures (a contour ring, a curve, an arrow), continuity (ε band and δ ball), closed and bounded (a solid square with a max dot). The cold-open surface returns small underneath, its centre ring glowing red.',
    mo: ['Three things to keep.', 'Pictures: graphs and level sets, curves, arrow fields.', 'Continuity: the tolerance game, one component at a time, built from simple pieces.', 'Closed and bounded: a highest point, a lowest point, one δ for everywhere.', 'And the crease at the centre, where no value fits.'],
    vo: "Lists of numbers in, lists of numbers out. Pictures for each shape of function: graphs and level sets, curves, arrow fields. Continuity, the same promise as ever, now checked from every direction. And on closed, bounded sets, that promise guarantees a highest point, a lowest point, and one delta for everywhere.",
    why: 'Names the three things the video built.',
    svg: () => {
      const C = (i, title, lines, c) => frag(i + 1, box(30 + i * 320, 70, 300, 200, c, { fo: 0.07 }) + t(180 + i * 320, 105, title, { a: 'middle', s: 20, c, w: 800 }) + lines.map((l, j) => t(180 + i * 320, 145 + j * 30, l, { a: 'middle', s: 16 })).join(''));
      const M = iso(500, 450, 70, { kx: 0.45, ky: 0.55 });
      return C(0, 'pictures', ['graphs and level sets', 'curves', 'arrow fields'], 'a') + C(1, 'continuity', ['the tolerance game', 'one component at a time', 'built from simple pieces'], 'b') +
        C(2, 'closed and bounded', ['a highest point', 'a lowest point', 'one δ for everywhere'], 'g') +
        frag(4, creaseSurf(M) + ring3(M, 0.22, 0, 'r', { sw: 3 }));
    } });

  const M35 = iso(500, 290, 90, { kx: 0.45, ky: 0.55 });
  add({ s: 11, d: 20, ti: 'Close', b: 'S11.1',
    tech: 'The cold-open surface, centred, its hole ringed in red. The title card fades up and holds ~1.5 s.',
    mo: ['The surface from the start, crease and all.', 'Title: Close Enough.'],
    vo: "Close enough, in every direction at once. That's continuity in several variables.",
    why: 'Ends where the video began.',
    svg: () => floor(M35) + creaseSurf(M35) + ring3(M35, 0.2, 0, 'r', { sw: 3 }) +
      frag(1, t(500, 490, 'Close Enough', { a: 'middle', s: 56, w: 800 })) });

  let acc = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = acc; acc += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: acc };
})(typeof window !== 'undefined' ? window : globalThis);
