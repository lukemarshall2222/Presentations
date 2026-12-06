/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen · b: outline beat ids
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions its source text. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, fm, box, pill, arr, line, frag, fragOut, stamp, card, result, check, cross, strike, ring, plane, grid, vec, dot, poly, seg, arc, rmark,
    iso, axes3, vec3, poly3, seg3, cells, mat, machine, rules3, banner } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'What we need about vectors', fam: 'rc' },
    { id: 'S2', name: 'The determinant: three rules', fam: 'de' },
    { id: 'S3', name: 'The determinant: the formula', fam: 'de' },
    { id: 'S4', name: 'Orientation', fam: 'or' },
    { id: 'S5', name: 'Signed volume', fam: 'de' },
    { id: 'S6', name: 'Linear functions are matrices', fam: 'li' },
    { id: 'S7', name: 'Square matrices and inverses', fam: 'li' },
    { id: 'S8', name: 'Lines, planes and hyperplanes', fam: 'ge' },
    { id: 'S9', name: 'The cross product', fam: 'ge' },
    { id: 'S10', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  const add = f => F.push(f);
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const pause = (f, cue = 'Your turn.', x = 930, y = 62) => frag(f, ring(x, y, 4, { l: 'pause · 4 s' }) + t(500, 470, cue, { a: 'middle', s: 22, c: 'a', w: 700 }));
  const PAUSE = 'Template pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  // a hanging tag under the Three Rules card
  const tag = (x, y, s, c = 'l') => line(x + 20, y - 18, x + 20, y, c, { sw: 1.5 }) + pill(x, y, s, c, { s: 14 });

  // the hero tetrahedron: 0, A, B, C in a view that keeps all four corners apart
  const A = [1, 1, 3], B = [2, 4, 1], C = [5, 2, 2], O = [0, 0, 0];
  const tetra = (M, c = 'r', o = {}) => poly3(M, [O, A, B], c, { fo: 0.1 }) + poly3(M, [O, B, C], c, { fo: 0.14 }) + poly3(M, [O, A, C], c, { fo: 0.06 }) + poly3(M, [A, B, C], c, { fo: 0.08 }) +
    (o.labels ? [[A, '(1, 1, 3)', [8, -6]], [B, '(2, 4, 1)', [8, 4]], [C, '(5, 2, 2)', [-70, 22]], [O, '0', [-16, 4]]].map(([p, l, lo]) => { const [x, y] = M(...p); return `<circle cx="${x}" cy="${y}" r="4" fill="#ebe7e0"/>` + t(x + lo[0], y + lo[1], l, { s: 14, m: 1 }); }).join('') : '');
  const HERO = [['1', '2', '5'], ['1', '4', '2'], ['3', '1', '2']];

  /* ============ S0 · Cold open ============ */
  const M1 = iso(250, 330, 60, { kx: 0.6, ky: 0.5 });
  add({ s: 0, d: 50, ti: 'A volume with a sign in it', b: 'S0.1',
    tech: 'The tetrahedron with corners 0, (1, 1, 3), (2, 4, 1), (5, 2, 2) spins in slowly (neutral grey first). A "volume?" tag hangs over it. The three corner vectors drop as columns into a 3 × 3 grid on the right, which slides into a gold machine labelled det; it prints −41/6. The tetrahedron tints red to match the sign, and a small "?" stays on the minus sign.',
    mo: ['A tetrahedron: one corner at the origin, three at these points.', 'What is its volume?', 'Its three corners drop into a grid as columns.', 'A machine, det, prints −41/6.', 'Negative. The minus sign means something.'],
    vo: "Here's a tetrahedron, with one corner at the origin and the other three at these points. What's its volume? Write the three corners side by side, feed them to one formula, and out comes minus forty-one sixths. A negative volume. That minus sign means something. By the end, you'll know where the formula comes from and what the sign is telling you.",
    why: 'Sets the question the video answers, with a concrete number to pay off in S5.',
    svg: () => axes3(M1, [5.6, 4.6, 3.6]) + tetra(M1, 's', { labels: 1 }) +
      frag(1, t(250, 90, 'volume?', { a: 'middle', s: 30, c: 'l', w: 800 })) +
      frag(2, mat(560, 140, HERO, { colc: ['b', 'b', 'b'], s: 22, cw: 54, rh: 42 })) +
      frag(3, box(760, 150, 150, 120, 'l', { fo: 0.12, l: 'det', ls: 30 }) + arr(744, 210, 760, 210, 'l') + fm(835, 330, '−41/6', { a: 'middle', s: 34, c: 'l' })) +
      frag(4, tetra(M1, 'r') + t(835, 370, 'a minus sign?', { a: 'middle', s: 17, c: 'r', w: 700 })) });

  /* ============ S1 · What we need about vectors ============ */
  add({ s: 1, d: 45, ti: 'Lists, combinations, independence', b: 'S1.1',
    tech: 'A fast recap card. A vector as a number-cell row; adding and scaling entry by entry. A linear combination with amber coefficients. Independence as a one-line definition. Then the two counting facts on one slate card. Last, the unit vectors E₁ … Eₙ as cells with a single 1, and a vector rebuilt from them.',
    mo: ['A vector: a list of n numbers. ℝⁿ: all of them.', 'Linear combinations; independent means only the trivial one gives 0.', 'n + 1 vectors in ℝⁿ are always dependent; n independent ones reach every vector, in exactly one way.', 'The unit vectors: (v₁, …, vₙ) = v₁E₁ + … + vₙEₙ.'],
    vo: "First, the few facts about vectors we'll lean on. A vector is a list of numbers, and we add and scale them entry by entry. A linear combination adds up multiples of some vectors, and vectors are independent if the only combination that gives zero is the trivial one. In R n, any n plus one vectors are dependent, and n independent vectors reach every vector, in exactly one way. And every vector is a combination of the unit vectors: v one times E one, and so on.",
    why: 'The video stands alone, so the facts its proofs use are restated before they are needed.',
    svg: () => hd('What we need about vectors') + cells(40, 80, ['v₁', 'v₂', '…', 'vₙ'], { w: 56 }) + t(290, 108, 'a vector in ℝⁿ', { s: 17, c: 'd' }) +
      frag(1, fm(40, 180, '{a|c₁}V₁ + {a|c₂}V₂ + … + {a|cₖ}Vₖ', { s: 20 }) + t(470, 180, 'a linear combination', { s: 16, c: 'd' }) +
        t(40, 214, 'independent: only c₁ = … = cₖ = 0 gives 0', { s: 17, c: 'p' })) +
      frag(2, box(30, 240, 600, 90, 's', { fo: 0.06 }) + t(46, 274, 'n + 1 vectors in ℝⁿ are always dependent', { s: 17, w: 600 }) +
        t(46, 308, 'n independent vectors in ℝⁿ reach every vector, in exactly one way', { s: 17, w: 600 })) +
      frag(3, ['E₁', 'E₂', 'E₃'].map((e, i) => t(680, 120 + i * 50, e, { s: 18, c: 'b', w: 800 }) + cells(730, 96 + i * 50, ['0', '0', '0'].map((z, j) => j === i ? '1' : z), { w: 44, h: 36, s: 16 })).join('') +
        fm(40, 400, '(v₁, …, vₙ) = v₁E₁ + v₂E₂ + … + vₙEₙ', { s: 20 })) });

  add({ s: 1, d: 45, ti: 'Linear functions, and the dot product', b: 'S1.2',
    tech: 'The Linear Machine (lilac) with its two laws. E₁ … Eₙ drop in, c₁ … cₙ come out and get written on its side, giving ℓ(U) = C · U. Then the dot product, U · U = ‖U‖², and orthogonality (a right-angle mark). Last, a unit normal N standing on a shaded plane: fewer than n vectors always have one.',
    mo: ['A linear function: ℓ(cU) = cℓ(U) and ℓ(U + V) = ℓ(U) + ℓ(V).', 'Decided by the unit vectors: ℓ(U) = c₁u₁ + … + cₙuₙ = C · U.', 'The dot product: U · V = u₁v₁ + … + uₙvₙ; U · U = ‖U‖²; orthogonal when U · V = 0.', 'Fewer than n vectors always have a unit vector N perpendicular to all of them.'],
    vo: "A function from vectors to numbers is linear if it respects scaling and adding. Feed it the unit vectors and you know it everywhere: it's c one u one plus and so on, which is a dot product with a fixed vector C. The dot product multiplies matching entries and adds; a vector dotted with itself is its length squared; and two vectors are perpendicular, or orthogonal, when their dot product is zero. Last fact: fewer than n vectors in R n always have a unit vector perpendicular to all of them.",
    why: 'The Linear Machine and the unit normal are both used later (cross product, signed volume).',
    svg: () => {
      const I = iso(800, 400, 55);
      return machine(120, 80, { l: 'ℓ', it: 1, ls: 36 }) + fm(330, 112, 'ℓ(cU) = cℓ(U)', { s: 18, c: 'v' }) + fm(330, 142, 'ℓ(U + V) = ℓ(U) + ℓ(V)', { s: 18, c: 'v' }) +
        frag(1, fm(40, 130, 'Eⱼ', { s: 18, c: 'b' }) + fm(40, 230, 'ℓ(U) = c₁u₁ + … + cₙuₙ = C · U', { s: 22, c: 'v' }) + cap(130, 200, 'side: Eⱼ ↦ cⱼ', { c: 'v' })) +
        frag(2, fm(40, 300, 'U · V = u₁v₁ + … + uₙvₙ', { s: 20, c: 'c' }) + fm(40, 336, 'U · U = ‖U‖²', { s: 20, c: 'c' }) + fm(40, 372, 'orthogonal: U · V = 0', { s: 20, c: 'c' })) +
        frag(3, poly3(I, [[-1.5, -1.5, 0], [-1.5, 1.8, 0], [1.8, 1.8, 0], [1.8, -1.5, 0]], 's', { fo: 0.08 }) + vec3(I, [0, 0, 0], [0, 1.4, 0], 'b') + vec3(I, [0, 0, 0], [1.4, 0, 0], 'b') +
          vec3(I, [0, 0, 0], [0, 0, 2], 'c', { l: 'N', lo: [8, 0] }) + t(800, 470, 'a unit normal: always exists', { a: 'middle', s: 15, c: 'c' }));
    } });

  /* ============ S2 · The determinant: three rules ============ */
  add({ s: 2, d: 35, ti: 'Three rules', b: 'S2.1',
    tech: 'The Three Rules card builds one rule per sentence, each with a tiny illustration beside it: (i) a slider on one column while the others stay fixed, the output moving in proportion; (ii) two identical arrows, output 0; (iii) the unit vectors, output 1.',
    mo: ['We want a number det(V₁, …, Vₙ) from n vectors in ℝⁿ.', '(i) Linear in each vector, when the others are held fixed.', '(ii) Zero when two of the vectors are equal.', '(iii) One on the unit vectors.'],
    vo: "Before any formula, here's what we want. A number from n vectors in R n, which we'll call the determinant. It should be linear in each vector, when the others are held fixed. It should be zero when two of the vectors are the same. And it should be one on the unit vectors. Three rules. Let's see what they force.",
    why: 'Starts from the properties, so the formula arrives as a consequence instead of a recipe.',
    svg: () => fm(500, 80, 'det(V₁, V₂, …, Vₙ)', { a: 'middle', s: 30, c: 'l' }) + box(40, 120, 920, 330, 'l', { fo: 0.04 }) +
      frag(1, t(70, 180, '(i)', { s: 20, c: 'l', w: 800 }) + t(130, 180, 'linear in each vector', { s: 22, w: 700 }) + fm(520, 180, 'det(…, aU + bW, …) = a det(…, U, …) + b det(…, W, …)', { s: 14 })) +
      frag(2, t(70, 280, '(ii)', { s: 20, c: 'l', w: 800 }) + t(130, 280, 'two equal vectors give 0', { s: 22, w: 700 }) + fm(520, 280, 'det(…, V, …, V, …) = 0', { s: 18 })) +
      frag(3, t(70, 380, '(iii)', { s: 20, c: 'l', w: 800 }) + t(130, 380, 'one on the unit vectors', { s: 22, w: 700 }) + fm(520, 380, 'det(E₁, E₂, …, Eₙ) = 1', { s: 18 })) });

  add({ s: 2, d: 30, ti: 'A swap flips the sign', b: 'S2.2',
    tech: 'Only the two vectors in play are shown. det(U + V, U + V) = 0 by rule (ii); expanding by rule (i) gives four terms; the two with a repeated vector strike through in red (rule ii). What remains: det(U, V) + det(V, U) = 0. A tag hangs under the Three Rules card (top right, small): "a swap flips the sign".',
    mo: ['det(U + V, U + V) = 0, by rule (ii).', 'Expand by rule (i): four terms.', 'Two of them have a repeated vector: zero.', 'So det(U, V) = −det(V, U): a swap flips the sign.'],
    vo: "First consequence. Put U plus V in two slots. Two equal vectors, so the determinant is zero. Now expand by linearity: four terms. Two of them have a repeated vector, so they're zero. What's left says that det of U, V plus det of V, U is zero. Swapping two vectors flips the sign.",
    why: 'The sign rule, derived in one line; it is what makes orientation possible later.',
    svg: () => rules3(620, 60, { s: 13, w: 330 }) +
      fm(40, 150, 'det(U + V, U + V) = 0', { s: 24 }) + cap(40, 180, 'rule (ii)') +
      frag(1, fm(40, 250, '= det(U, U) + det(U, V) + det(V, U) + det(V, V)', { s: 20 })) +
      frag(2, fm(40, 250, '  {r|det(U, U)}                           {r|det(V, V)}', { s: 20 }) + strike(62, 243, 168, 'r') + strike(478, 243, 584, 'r') + cap(62, 280, 'repeated: 0', { c: 'r' }) + cap(478, 280, 'repeated: 0', { c: 'r' })) +
      frag(3, box(30, 320, 560, 60, 'l', { fo: 0.1 }) + fm(50, 360, 'det(U, V) = −det(V, U)', { s: 24, c: 'l' }) + tag(660, 230, 'a swap flips the sign')) });

  add({ s: 2, d: 45, ti: 'Dependent gives zero; independent doesn\'t', b: 'S2.2',
    tech: 'Two columns. Left (red): V₁ written as a combination of the others; expanding, every term contains a repeated vector, so each strikes to 0. Right (gold): each Eᵢ written in terms of the Vⱼ; expanding det(E₁, …, Eₙ) = 1 gives a sum of terms, each ± det(V₁, …, Vₙ), so that determinant cannot be 0. Both become tags hanging under the card.',
    mo: ['Dependent: say V₁ = m₂V₂ + … + mₙVₙ.', 'Expand: every term has a repeated vector. det = 0.', 'Independent: every Eᵢ is a combination of the Vⱼ.', 'Expand det(E₁, …, Eₙ) = 1: it\'s a multiple of det(V₁, …, Vₙ), so that can\'t be 0.', 'Two more tags: dependent gives 0, independent gives non-zero.'],
    vo: "Second: if the vectors are dependent, the determinant is zero. Write one of them as a combination of the others and expand. Every term has a repeated vector, so every term is zero. Third, the converse. If they're independent, every unit vector is a combination of them. Expand the determinant of the unit vectors, which is one, and it comes out as a multiple of the determinant of our vectors. So that can't be zero. The determinant is zero exactly when the vectors are dependent.",
    why: 'The determinant becomes a test for independence, which S7 uses for invertibility.',
    svg: () => box(30, 70, 450, 300, 'r', { fo: 0.04 }) + t(46, 100, 'dependent', { s: 17, c: 'r', w: 700 }) + fm(46, 140, 'V₁ = m₂V₂ + … + mₙVₙ', { s: 17 }) +
      frag(1, fm(46, 190, 'det(V₁, V₂, …) =', { s: 17 }) + fm(46, 222, 'm₂ det(V₂, V₂, …)', { s: 17 }) + fm(46, 252, '+ m₃ det(V₃, V₂, V₃, …)', { s: 17 }) + fm(46, 282, '+ …', { s: 17 }) +
        fm(46, 330, '= 0', { s: 22, c: 'r' }) + cap(130, 330, 'every term has a repeat', { c: 'r' })) +
      frag(2, box(520, 70, 450, 300, 'l', { fo: 0.04 }) + t(536, 100, 'independent', { s: 17, c: 'l', w: 700 }) + fm(536, 140, 'Eᵢ = Σ bⱼᵢ Vⱼ', { s: 17 })) +
      frag(3, fm(536, 190, '1 = det(E₁, …, Eₙ)', { s: 17 }) + fm(536, 222, '  = Σ (…) · det(Vⱼ, Vₖ, …)', { s: 17 }) + fm(536, 252, '  = (number) · det(V₁, …, Vₙ)', { s: 17 }) +
        fm(536, 330, '⇒ det ≠ 0', { s: 22, c: 'l' })) +
      frag(4, tag(60, 420, 'dependent gives 0', 'r') + tag(560, 420, 'independent gives non-zero')) });

  /* ============ S3 · The determinant: the formula ============ */
  add({ s: 3, d: 45, ti: 'The rules force a formula', b: 'S3.1',
    tech: 'The Expansion Tree for n = 2. V₁ = v₁₁E₁ + v₂₁E₂ splits the root into two branches; V₂ splits each again: four leaves. The two leaves with a repeated unit vector die (red ✗, rule ii). The survivors are det(E₁, E₂) = 1 and det(E₂, E₁) = −1 (swap). Sum: v₁₁v₂₂ − v₂₁v₁₂. Caption: in general, one surviving leaf per permutation.',
    mo: ['Write each column in terms of the unit vectors.', 'Expand the first column: two branches.', 'Expand the second: four leaves.', 'Leaves with a repeated unit vector die.', 'The survivors are ±1: det = v₁₁v₂₂ − v₂₁v₁₂. In general: one survivor per permutation.'],
    vo: "Now the rules force a formula. Write each vector in terms of the unit vectors, and expand by linearity, one vector at a time. The terms branch like a tree. Any branch that uses the same unit vector twice dies, by rule two. What survives uses each unit vector once, in some order, and that's plus or minus one, by swaps and rule three. For two vectors, that leaves v one one times v two two, minus v two one times v one two.",
    why: 'Shows the formula is not invented: the three rules leave no choice.',
    svg: () => {
      const leaf = (x, ttl, val, dead) => box(x, 330, 200, 76, dead ? 'r' : 'l', { fo: 0.08 }) + fm(x + 100, 362, ttl, { a: 'middle', s: 15 }) + fm(x + 100, 392, val, { a: 'middle', s: 15, c: dead ? 'r' : 'l' });
      return fm(40, 70, 'V₁ = v₁₁E₁ + v₂₁E₂     V₂ = v₁₂E₁ + v₂₂E₂', { s: 17 }) + box(400, 100, 200, 50, 'l', { fo: 0.1, l: 'det(V₁, V₂)', lm: 1, ls: 17 }) +
        frag(1, line(450, 150, 270, 210, 'd') + line(550, 150, 730, 210, 'd') + box(170, 210, 200, 50, 'p', { fo: 0.05, l: 'v₁₁ det(E₁, V₂)', lm: 1, ls: 14 }) + box(630, 210, 200, 50, 'p', { fo: 0.05, l: 'v₂₁ det(E₂, V₂)', lm: 1, ls: 14 })) +
        frag(2, line(230, 260, 130, 330, 'd') + line(310, 260, 350, 330, 'd') + line(690, 260, 590, 330, 'd') + line(770, 260, 840, 330, 'd') +
          leaf(30, 'v₁₁v₁₂ det(E₁, E₁)', '', 0) + leaf(250, 'v₁₁v₂₂ det(E₁, E₂)', '', 0) + leaf(530, 'v₂₁v₁₂ det(E₂, E₁)', '', 0) + leaf(750, 'v₂₁v₂₂ det(E₂, E₂)', '', 0)) +
        frag(3, leaf(30, 'v₁₁v₁₂ det(E₁, E₁)', '= 0', 1) + leaf(750, 'v₂₁v₂₂ det(E₂, E₂)', '= 0', 1)) +
        frag(4, fm(350, 392, '= +1', { a: 'middle', s: 15, c: 'l' }) + fm(630, 392, '= −1', { a: 'middle', s: 15, c: 'l' }) +
          box(200, 430, 600, 56, 'l', { fo: 0.1 }) + fm(500, 466, 'det = v₁₁v₂₂ − v₂₁v₁₂', { a: 'middle', s: 22, c: 'l' }) + cap(500, 515, 'in general: one surviving branch per permutation of E₁, …, Eₙ', { a: 'middle' }));
    } });

  add({ s: 3, d: 35, ti: 'The signature of a permutation', b: 'S3.1',
    tech: 'The signature defined by the product of differences (both products shown for n = 3, factors that flip sign flash red). An interchange flips an odd number of factors: −1. Two examples count swaps with cells sliding: 312 → 132 → 123 (two swaps, +1); 15342 → 12345 (one swap, −1). The general formula closes the frame.',
    mo: ['Compare ∏(x_{pᵢ} − x_{pⱼ}) with ∏(xᵢ − xⱼ): equal, or opposite. That sign is s(p).', 'One swap flips an odd number of factors: s = −1. So s(p) = (−1)^(number of swaps).', '312 → 132 → 123: two swaps, s = +1.', '15342 → 12345: one swap, s = −1.', 'det(V₁, …, Vₙ) = Σₚ s(p) v_{p₁1} v_{p₂2} ⋯ v_{pₙn}.'],
    vo: "The sign of each surviving term is the signature of its permutation. Compare the product of all the differences x i minus x j with the same product after shuffling the indices. They're equal or opposite, and that sign is the signature. A single swap always flips an odd number of factors, so it has signature minus one, and in general the signature is minus one to the number of swaps. Three, one, two takes two swaps to sort, so plus one. One, five, three, four, two takes one, so minus one. And so the determinant is a sum over permutations, each product of entries carrying its signature.",
    why: 'The sign bookkeeping, made concrete before the general formula.',
    svg: () => fm(40, 80, '∏ (x[pᵢ] − x[pⱼ]) = s(p) · ∏ (xᵢ − xⱼ)', { s: 20 }) + cap(40, 108, 'i < j; the two products are equal or opposite') +
      frag(1, fm(40, 160, 's(swap) = −1', { s: 20, c: 'l' }) + fm(300, 160, 's(p) = (−1)^(number of swaps)', { s: 20, c: 'l' })) +
      frag(2, cells(40, 200, ['3', '1', '2'], { w: 44, h: 38 }) + arr(184, 219, 214, 219, 'd') + cells(220, 200, ['1', '3', '2'], { w: 44, h: 38 }) + arr(364, 219, 394, 219, 'd') +
        cells(400, 200, ['1', '2', '3'], { w: 44, h: 38 }) + t(560, 226, 'two swaps: s(312) = +1', { s: 18, c: 'l', w: 700 })) +
      frag(3, cells(40, 270, ['1', '5', '3', '4', '2'], { w: 44, h: 38, hi: { 1: 'a', 4: 'a' } }) + arr(284, 289, 314, 289, 'd') + cells(320, 270, ['1', '2', '3', '4', '5'], { w: 44, h: 38 }) +
        t(600, 296, 'one swap: s(15342) = −1', { s: 18, c: 'r', w: 700 })) +
      frag(4, box(30, 350, 940, 70, 'l', { fo: 0.1 }) + fm(500, 395, 'det(V₁, …, Vₙ) = Σₚ s(p) v[p₁,1] v[p₂,2] ⋯ v[pₙ,n]', { a: 'middle', s: 22, c: 'l' }) +
        cap(500, 450, 'one term per permutation; v[k, j] is the k-th entry of column j; the formula satisfies all three rules', { a: 'middle' })) });

  add({ s: 3, d: 40, ti: 'Two by two, three by three', b: 'S3.2',
    tech: 'Left: the 2 × 2 formula with its two diagonals drawn (gold +, red −), demo columns (2, −2), (5, 1) = 12. Right: the 3 × 3 matrix from the source example; expanding along the first row, each entry gets its 2 × 2 minor highlighted in turn with alternating signs; total 25.',
    mo: ['Columns side by side: a matrix M = [V₁ V₂ ⋯ Vₙ], and det M.', '2 × 2: v₁₁v₂₂ − v₂₁v₁₂. Columns (2, −2) and (5, 1): 2 + 10 = 12.', '3 × 3: six terms. Grouped along the first row: each entry times a 2 × 2 determinant, signs +, −, +.', '0 − 1·(10 + 7) + 2·(15 + 6) = 25.'],
    vo: "Write the vectors side by side as columns and you have a matrix; its determinant is the determinant of its columns. For two by two, it's the product down one diagonal minus the product up the other. Columns two, minus two and five, one give two plus ten, twelve. Three by three has six terms, and they group neatly along the first row: each entry times the two-by-two determinant left when you cross out its row and column, with alternating signs. For this one, that's zero, minus seventeen, plus forty-two: twenty-five.",
    why: 'Puts the formula to work on numbers, with the expansion that everyone actually uses.',
    svg: () => fm(40, 70, 'M = [V₁ V₂ ⋯ Vₙ]     det M = det(V₁, …, Vₙ)', { s: 18 }) +
      frag(1, mat(60, 120, [['2', '5'], ['−2', '1']], { s: 24, cw: 56, rh: 46 }) + line(84, 150, 140, 196, 'l', { sw: 2 }) + line(84, 196, 140, 150, 'r', { sw: 2 }) +
        fm(60, 260, '2·1 − (−2)·5 = 12', { s: 20, c: 'l' }) + check(300, 262)) +
      frag(2, mat(470, 110, [['0', '1', '2'], ['5', '6', '7'], ['−1', '3', '2']], { s: 22, cw: 52, rh: 42, hr: 0 }) +
        fm(470, 280, '+0·det[6 7; 3 2]', { s: 16 }) + fm(470, 310, '−1·det[5 7; −1 2]', { s: 16 }) + fm(470, 340, '+2·det[5 6; −1 3]', { s: 16 })) +
      frag(3, box(460, 370, 470, 60, 'l', { fo: 0.1 }) + fm(480, 408, '0 − (10 + 7) + 2(15 + 6) = 25', { s: 20, c: 'l' }) + check(905, 410)) });

  /* ============ S4 · Orientation ============ */
  const M10a = plane(200, 360, 90), M10b = plane(620, 360, 90);
  add({ s: 4, d: 40, ti: 'The sign of the determinant', b: 'S4.1',
    tech: 'The Signed Box debuts. Left: E₁, E₂ with a curved arrow from the first to the second (counterclockwise); the unit square fills gold; det = 1. Right: the same two vectors listed in the other order, E₂, E₁; the curved arrow runs clockwise and the square fills red; det = −1. Definitions type between them.',
    mo: ['Independent vectors, in a given order: positively oriented if det > 0, negatively if det < 0.', 'E₁, E₂: det = 1. Positive: gold.', 'E₂, E₁: det = −1. Negative: red.', 'In any dimension: E₁, …, Eₙ is positive; E₁, …, −Eₙ is negative.'],
    vo: "For independent vectors, the determinant isn't zero, so it has a sign, and the sign gives the ordered list an orientation: positive or negative. E one, E two is positive, determinant one. List them the other way round, and the determinant is minus one: negative. In any dimension, the unit vectors in order are positive, and flipping the last one makes the list negative.",
    why: 'Gives the sign a name before asking what it means.',
    svg: () => t(260, 60, 'det > 0: positively oriented', { a: 'middle', s: 18, c: 'l', w: 700 }) + t(680, 60, 'det < 0: negatively oriented', { a: 'middle', s: 18, c: 'r', w: 700 }) +
      frag(1, poly(M10a, [[0, 0], [1, 0], [1, 1], [0, 1]], 'l', { fo: 0.18 }) + vec(M10a, [0, 0], [1.6, 0], 'b', { l: 'first: E₁', lo: [-20, 24], ls: 14 }) + vec(M10a, [0, 0], [0, 1.6], 'b', { l: 'second: E₂', lo: [-40, -10], ls: 14 }) +
        arc(M10a, [0, 0], 0.15, 1.4, 120, 'l') + t(260, 450, 'det(E₁, E₂) = 1', { a: 'middle', s: 18, c: 'l', w: 700 })) +
      frag(2, poly(M10b, [[0, 0], [1, 0], [1, 1], [0, 1]], 'r', { fo: 0.18 }) + vec(M10b, [0, 0], [0, 1.6], 'b', { l: 'first: E₂', lo: [-40, -10], ls: 14 }) + vec(M10b, [0, 0], [1.6, 0], 'b', { l: 'second: E₁', lo: [-20, 24], ls: 14 }) +
        arc(M10b, [0, 0], 1.4, 0.15, 120, 'r') + t(680, 450, 'det(E₂, E₁) = −1', { a: 'middle', s: 18, c: 'r', w: 700 })) +
      frag(3, cap(500, 520, 'in ℝⁿ: E₁, …, Eₙ is positive; E₁, …, −Eₙ is negative', { a: 'middle', s: 16 })) });

  add({ s: 4, d: 50, ti: 'You can\'t wiggle across', b: 'S4.2',
    tech: 'Four small panels left to right: a pair V₁(t), V₂(t) deforms continuously into E₁, E₂, staying independent; under each, a gold det meter stays above zero. A fifth, red panel to the side shows what crossing would take: the two arrows lie on one line, det = 0, the parallelogram flat. The Intermediate Value Theorem tag sits between. The result card closes.',
    mo: ['A deformation: the vectors move continuously, staying independent the whole time.', 'The det meter moves, but never touches 0.', 'To change sign it would have to pass through 0: a flattened, dependent list. Not allowed.', 'So the sign never changes (Intermediate Value Theorem).', 'Every positive list deforms into E₁, …, Eₙ; every negative one into E₁, …, −Eₙ.'],
    vo: "Now let the vectors move, smoothly, staying independent the whole time. The determinant changes continuously, but it's never zero. To get from positive to negative, it would have to pass through zero, which would mean flattening the vectors onto each other. So, by the Intermediate Value Theorem, the sign never changes. And it goes the other way too: every positive list can be smoothly deformed into the unit vectors, and every negative list into the unit vectors with the last one flipped. There are exactly two kinds of ordered frames, and you can't slide one into the other without flattening it on the way. That's what the sign records.",
    why: 'The geometric meaning of the sign: orientation is what survives continuous motion.',
    svg: () => {
      const st = [[[1.3, 0.5], [0.4, 1.1]], [[1.2, 0.3], [0.2, 1.2]], [[1.1, 0.12], [0.08, 1.15]], [[1, 0], [0, 1]]];
      return st.map(([v1, v2], i) => {
        const M = plane(80 + i * 190, 260, 80), d = v1[0] * v2[1] - v1[1] * v2[0];
        return box(40 + i * 190, 100, 170, 190, 's', { fo: 0.03 }) + poly(M, [[0, 0], v1, [v1[0] + v2[0], v1[1] + v2[1]], v2], 'l', { fo: 0.15, sw: 1 }) + vec(M, [0, 0], v1, 'b', { sw: 2.5 }) + vec(M, [0, 0], v2, 'b', { sw: 2.5 }) +
          frag(1, box(50 + i * 190, 310, 150, 14, 's', { fo: 0.05, rx: 7, sw: 1 }) + box(50 + i * 190, 310, 150 * d / 1.4, 14, 'l', { fo: 0.6, rx: 7, sw: 1 }) + fm(125 + i * 190, 350, 'det ' + d.toFixed(2), { a: 'middle', s: 14, c: 'l' }));
      }).join('') + t(40, 80, 'a deformation', { s: 16, c: 'd' }) + t(695, 80, 'E₁, E₂', { a: 'middle', s: 16, c: 'b', w: 700 }) +
        frag(2, box(830, 380, 140, 120, 'r', { fo: 0.05, dash: 1 }) + line(850, 480, 950, 400, 'r', { sw: 3 }) + t(900, 525, 'det = 0: flat', { a: 'middle', s: 14, c: 'r', w: 700 })) +
        frag(3, pill(40, 380, 'Intermediate Value Theorem: the sign never changes', 'l', { s: 15 })) +
        frag(4, result(40, 430, 760, 'positive lists deform into E₁, …, Eₙ; negative ones into E₁, …, −Eₙ', { c: 'l', s: 17 }));
    } });

  /* ============ S5 · Signed volume ============ */
  add({ s: 5, d: 40, ti: 'Simplices', b: 'S5.1',
    tech: 'Three panels: a triangle in ℝ² (0, E₁, E₂), a solid tetrahedron in ℝ³, and a triangle standing in ℝ³. The definition types above. Then a face highlights (drop one vertex) and its opposite vertex gets a teal height line: volume = face × height ÷ n, with "½ base × height" and "⅓ base × height" as the familiar cases. Signed volume last.',
    mo: ['A simplex: all c₁V₁ + … + cₖVₖ with every cᵢ ≥ 0 and their sum at most 1.', 'A triangle in ℝ², a tetrahedron in ℝ³, a triangle standing in ℝ³.', 'A face: drop one vertex. Volume = (volume of a face) × (distance to the opposite vertex) ÷ n.', 'Signed volume S: the volume, with a minus sign when the list is negatively oriented.'],
    vo: "A simplex is what you get from a corner at the origin and a few vectors: all combinations with nonnegative coefficients adding up to at most one. A triangle, a tetrahedron, and so on. Drop one vertex, and you get a face. The volume is the volume of a face, times the distance to the opposite vertex, divided by n: that's a half base times height for a triangle, a third base times height for a tetrahedron. And the signed volume is that volume, with a minus sign when the list is negatively oriented.",
    why: 'Defines the object whose volume the determinant will measure.',
    svg: () => {
      const M = plane(120, 330, 110), I1 = iso(470, 340, 110), I2 = iso(800, 340, 110);
      return fm(40, 70, 'c₁V₁ + … + cₖVₖ,  cᵢ ≥ 0,  c₁ + … + cₖ ≤ 1', { s: 18 }) +
        frag(1, poly(M, [[0, 0], [1, 0], [0, 1]], 'l', { fo: 0.15 }) + t(175, 420, 'in ℝ²', { a: 'middle', s: 15, c: 'd' }) +
          axes3(I1, [1.4, 1.4, 1.4]) + poly3(I1, [[0, 0, 0], [1, 0, 0], [0, 1, 0]], 'l', { fo: 0.1 }) + poly3(I1, [[0, 0, 0], [0, 1, 0], [0, 0, 1]], 'l', { fo: 0.14 }) + poly3(I1, [[1, 0, 0], [0, 1, 0], [0, 0, 1]], 'l', { fo: 0.1 }) +
          t(490, 420, 'in ℝ³', { a: 'middle', s: 15, c: 'd' }) + axes3(I2, [1.4, 1.4, 1.4]) + poly3(I2, [[0, 0, 0], [0, 1, 0], [0, 0, 1]], 'l', { fo: 0.15 }) + t(820, 420, 'a triangle in ℝ³', { a: 'middle', s: 15, c: 'd' })) +
        frag(2, poly3(I1, [[0, 0, 0], [1, 0, 0], [0, 1, 0]], 'c', { fo: 0.3 }) + seg3(I1, [0, 0, 1], [0, 0, 0], 'c', { sw: 3, dash: 1 }) + t(380, 470, 'volume = face × height ÷ n', { a: 'middle', s: 18, c: 'c', w: 700 }) +
          cap(380, 496, 'n = 2: ½ base × height · n = 3: ⅓ base × height', { a: 'middle' })) +
        frag(3, t(820, 480, 'signed volume S', { a: 'middle', s: 18, c: 'l', w: 700 }) + cap(820, 506, 'minus, if negatively oriented', { a: 'middle', c: 'r' }));
    } });

  add({ s: 5, d: 45, ti: 'Signed volume obeys the three rules', b: 'S5.2',
    tech: 'The Three Rules card returns. Signed volume is checked against each rule with a small picture: (i) the height is a signed distance, linear in the vertex (a point reflected through the base hyperplane flips its sign); (ii) two equal edges flatten the simplex (red, S = 0); (iii) the unit simplex has volume 1/n!. Each gets a gold ✓. Then the conclusion, and an "argument sketched" caption.',
    mo: ['The Three Rules card returns. Does signed volume obey them?', '(i) The height is a signed distance from a hyperplane: linear. So S is linear in each vector.', '(ii) Two equal edges: the simplex is flat. S = 0.', '(iii) The unit simplex has volume 1/n!, so n!·S(E₁, …, Eₙ) = 1.', 'Only one function obeys all three: n!·S = det. So S = det / n!.'],
    vo: "Now check signed volume against our three rules. The height is a signed distance from a hyperplane, which is linear, so signed volume is linear in each vector. Two equal edges flatten the simplex, so its volume is zero. And the simplex on the unit vectors has volume one over n factorial. So n factorial times signed volume obeys all three rules, and only one function does. Signed volume is the determinant, divided by n factorial.",
    why: 'The central identification: the algebraic determinant is a geometric volume.',
    svg: () => rules3(40, 70, { w: 380, title: 'Three rules' }) +
      frag(1, t(460, 110, '(i)', { s: 18, c: 'l', w: 800 }) + t(500, 110, 'height = signed distance: linear', { s: 17 }) + check(900, 110, 'l')) +
      frag(2, t(460, 170, '(ii)', { s: 18, c: 'l', w: 800 }) + t(500, 170, 'two equal edges: flat, S = 0', { s: 17 }) + check(900, 170, 'l')) +
      frag(3, t(460, 230, '(iii)', { s: 18, c: 'l', w: 800 }) + t(500, 230, 'unit simplex: volume 1/n!', { s: 17 }) + check(900, 230, 'l')) +
      frag(4, box(140, 300, 720, 80, 'l', { fo: 0.12 }) + fm(500, 352, 'S(V₁, …, Vₙ) = det(V₁, …, Vₙ) / n!', { a: 'middle', s: 26, c: 'l' }) +
        cap(500, 420, 'argument sketched: one function obeys all three rules', { a: 'middle' })) });

  const M14 = iso(230, 320, 55, { kx: 0.6, ky: 0.5 });
  add({ s: 5, d: 40, ti: 'The payoff', b: 'S5.3',
    tech: 'The cold-open tetrahedron returns, with its matrix beside it. The first-row expansion fills in (6, −4, −11 as the three minors), totals −41, then ÷ 3! gives −41/6. The tetrahedron is red: this order of corners is negatively oriented. A parallelepiped ghosted around the same three edges gets −41. Last, the 2-D case: triangle area ½|u₁v₂ − u₂v₁|.',
    mo: ['The tetrahedron again, and its three edge vectors as columns.', 'det = 1·6 − 2·(−4) + 5·(−11) = −41.', 'S = −41/6. Negative: these corners, in this order, are negatively oriented.', 'The parallelepiped on the same edges: −41.', 'In the plane: the triangle 0, U, V has area ½|u₁v₂ − u₂v₁|.'],
    vo: "Back to our tetrahedron. Its three edge vectors, as columns, have determinant one times six, minus two times minus four, plus five times minus eleven: minus forty-one. Divide by three factorial, and the signed volume is minus forty-one sixths. The volume is forty-one sixths; the minus sign says these corners, in this order, are negatively oriented. The box on the same three edges has signed volume minus forty-one. And in the plane, the same idea gives the area of a triangle: half the absolute value of u one v two minus u two v one.",
    why: 'Pays off the cold open: the number, and the meaning of its sign.',
    svg: () => axes3(M14, [5.6, 4.6, 3.6]) + tetra(M14, 'r', { labels: 1 }) + mat(560, 70, HERO, { s: 20, cw: 50, rh: 38, hr: 0 }) +
      frag(1, fm(560, 230, '1·6 − 2·(−4) + 5·(−11) = −41', { s: 18, c: 'l' })) +
      frag(2, box(550, 250, 400, 60, 'r', { fo: 0.1 }) + fm(570, 290, 'S = −41/6', { s: 26, c: 'r' }) + cap(750, 290, 'negatively oriented', { c: 'r' })) +
      frag(3, fm(560, 350, 'parallelepiped: det = −41', { s: 18 })) +
      frag(4, fm(560, 420, 'triangle area = (1/2)|u₁v₂ − u₂v₁|', { s: 18, c: 'l' })) });

  const M15 = plane(240, 430, 70);
  add({ s: 5, d: 25, ti: 'Pause: a parallelogram\'s area', b: 'S5.4',
    tech: PAUSE + ' After the pause, the two edge vectors (1, 3) and (2, 1) become the columns of a 2 × 2 determinant: 1·1 − 3·2 = −5, area 5. The parallelogram fills red (this order is negative) and gets "area 5".',
    mo: ['The question: the area of the parallelogram with corners (0, 0), (1, 3), (2, 1), (3, 4)?', 'Your turn. The ring counts 4, 3, 2, 1.', 'Edges (1, 3) and (2, 1): det = 1·1 − 3·2 = −5.', 'Area = |−5| = 5.'],
    vo: "Your turn. What's the area of the parallelogram with corners zero, zero; one, three; two, one; and three, four? [4 s] Its edges from the origin are one, three and two, one. Their determinant is one times one minus three times two, minus five. So the area is five.",
    why: 'Practice on numbers, and a reminder that area is the absolute value.',
    svg: () => grid(M15, -0.5, 3.6, -0.5, 4.5) + poly(M15, [[0, 0], [1, 3], [3, 4], [2, 1]], 's', { fo: 0.1 }) +
      [[[0, 0], '(0, 0)', [-50, 18]], [[1, 3], '(1, 3)', [-50, -6]], [[2, 1], '(2, 1)', [8, 18]], [[3, 4], '(3, 4)', [8, -6]]].map(([p, l, lo]) => dot(M15, p, 'p', { l, lo, ls: 14, lc: 'p' })).join('') +
      t(640, 140, 'Area?', { s: 30, w: 800 }) + pause(1, 'Your turn.', 930, 62) +
      frag(2, vec(M15, [0, 0], [1, 3], 'b') + vec(M15, [0, 0], [2, 1], 'b') + mat(560, 190, [['1', '2'], ['3', '1']], { s: 22, cw: 50, rh: 42, colc: ['b', 'b'] }) + fm(700, 240, '= 1·1 − 3·2 = −5', { s: 20, c: 'r' })) +
      frag(3, poly(M15, [[0, 0], [1, 3], [3, 4], [2, 1]], 'r', { fo: 0.15 }) + fm(560, 340, 'area = |−5| = 5', { s: 26, c: 'g' }) + check(830, 342)) });

  /* ============ S6 · Linear functions are matrices ============ */
  add({ s: 6, d: 45, ti: 'Where the unit vectors go', b: 'S6.1',
    tech: 'The Linear Machine now outputs vectors (its spout widens to a column). E₁ … Eₙ drop in one at a time; each output column M₁ … Mₙ slides out and parks side by side in a bracket, building the k × n matrix. The formula F(V) = v₁M₁ + … + vₙMₙ underneath.',
    mo: ['A linear function F from ℝⁿ to ℝᵏ: same two laws.', 'Feed it E₁: out comes a column M₁.', 'E₂ gives M₂, …, Eₙ gives Mₙ.', 'Side by side: a k × n matrix. Column j is F(Eⱼ).', 'F(V) = v₁M₁ + … + vₙMₙ: the whole function.'],
    vo: "Now let a linear function output vectors instead of numbers. Same trick: feed it the unit vectors. E one comes out as some column M one, E two as M two, and so on. Stack those columns side by side, and you have a rectangle of numbers, a matrix. Then F of any V is v one M one plus and so on: write down where the unit vectors go, side by side, and you've written down the whole function.",
    why: 'Matrices arrive as records of a linear function, not as arrays to memorise.',
    svg: () => machine(250, 120, { l: 'F', it: 1, ls: 40, w: 160, h: 110 }) + fm(250, 100, 'ℝⁿ → ℝᵏ, linear', { s: 16, c: 'v' }) +
      frag(1, fm(130, 180, 'E₁', { s: 20, c: 'b' }) + arr(170, 175, 228, 175, 'd') + arr(430, 175, 500, 175, 'd') + cells(520, 120, ['m₁₁', 'm₂₁', '⋮', 'mₖ₁'], { vert: 1, w: 56, h: 32, s: 15, gap: 3, c: 'v' }) + t(548, 280, 'M₁', { a: 'middle', s: 16, c: 'v', w: 700 })) +
      frag(2, cells(590, 120, ['m₁₂', 'm₂₂', '⋮', 'mₖ₂'], { vert: 1, w: 56, h: 32, s: 15, gap: 3, c: 'v' }) + t(618, 280, 'M₂', { a: 'middle', s: 16, c: 'v', w: 700 }) +
        t(690, 190, '⋯', { s: 26, c: 'd' }) + cells(730, 120, ['m₁ₙ', 'm₂ₙ', '⋮', 'mₖₙ'], { vert: 1, w: 56, h: 32, s: 15, gap: 3, c: 'v' }) + t(758, 280, 'Mₙ', { a: 'middle', s: 16, c: 'v', w: 700 })) +
      frag(3, `<path d="M512 112 H504 V258 H512 M794 112 H802 V258 H794" fill="none" stroke="#c9ced6" stroke-width="2.2"/>` + t(850, 190, 'k × n', { s: 20, c: 'v', w: 700 }) + cap(520, 310, 'column j = F(Eⱼ)', { c: 'v' })) +
      frag(4, box(130, 360, 740, 70, 'v', { fo: 0.08 }) + fm(500, 405, 'F(V) = v₁M₁ + v₂M₂ + … + vₙMₙ', { a: 'middle', s: 24, c: 'v' })) });

  add({ s: 6, d: 35, ti: 'Matrix times vector', b: 'S6.1',
    tech: 'MV computed row by row: the first row lights amber and lays itself along V (a dot product), giving the first entry; then the second row. Two demos from the source: [[1, 2], [3, 4]] times (−1, 1) = (1, 1), and the 3 × 3 one giving (0, 3, 6).',
    mo: ['MV: entry i is row i of M, dotted with V.', 'Row 1: (1, 2) · (−1, 1) = 1.', 'Row 2: (3, 4) · (−1, 1) = 1. So MV = (1, 1).', 'A 3 × 3 one: (0, 3, 6). Every linear function is V ↦ MV.'],
    vo: "In practice, you compute M times V row by row: the i-th entry is the i-th row of M dotted with V. One, two dotted with minus one, one is one; three, four dotted with it is also one. And so every linear function is just multiplication by a matrix.",
    why: 'The working rule for MV, tied back to the dot product.',
    svg: () => fm(40, 70, '(MV)ᵢ = (row i of M) · V', { s: 22, c: 'v' }) +
      frag(1, mat(60, 110, [['1', '2'], ['3', '4']], { s: 24, cw: 56, rh: 46, hr: 0 }) + cells(220, 110, ['−1', '1'], { vert: 1, w: 56, h: 46, s: 22, gap: 2 }) + t(300, 170, '=', { s: 26 }) +
        cells(330, 110, ['1', ''], { vert: 1, w: 56, h: 46, s: 22, gap: 2, c: 'g' }) + fm(420, 140, '1·(−1) + 2·1 = 1', { s: 17, c: 'a' })) +
      frag(2, mat(60, 110, [['1', '2'], ['3', '4']], { s: 24, cw: 56, rh: 46, hr: 1 }) + cells(330, 158, ['1'], { w: 56, h: 46, s: 22, c: 'g' }) + fm(420, 188, '3·(−1) + 4·1 = 1', { s: 17, c: 'a' })) +
      frag(3, mat(60, 290, [['1', '2', '3'], ['4', '5', '6'], ['7', '8', '9']], { s: 20, cw: 46, rh: 40 }) + cells(240, 290, ['1', '1', '−1'], { vert: 1, w: 50, h: 40, s: 18, gap: 2 }) +
        t(310, 360, '=', { s: 26 }) + cells(340, 290, ['0', '3', '6'], { vert: 1, w: 50, h: 40, s: 18, gap: 2, c: 'g' }) +
        box(460, 330, 480, 60, 'v', { fo: 0.08 }) + fm(480, 368, 'every linear F:  F(V) = MV', { s: 22, c: 'v' })) });

  add({ s: 6, d: 40, ti: 'An algebra of machines', b: 'S6.2',
    tech: 'Three machine-pairs: cF, F + G, and G ∘ F (two machines chained). Each translates to its matrix operation. For the product, the (i, j) entry is built as row i of N dotted with column j of M: one row (amber) and one column (amber) light together and their dot product drops into the result. Demo from the source: [[1, 3], [4, 5]] [[2, 1], [−1, 3]] = [[−1, 10], [3, 19]].',
    mo: ['Linear functions can be scaled, added and chained, and stay linear.', 'cF ↦ cM, F + G ↦ M + N: entry by entry.', 'Chaining: first F, then G. Its matrix is the product NM.', 'Entry (i, j) of NM: row i of N dotted with column j of M.', 'Demo: [[1, 3], [4, 5]] times [[2, 1], [−1, 3]] = [[−1, 10], [3, 19]].'],
    vo: "Linear functions can be scaled, added and chained together, and the results are still linear. Scaling and adding work entry by entry on the matrices. Chaining is more interesting: do F, then G, and the matrix of the combination is the product N M, where each entry is a row of N dotted with a column of M. For example, row one, three dotted with column two, minus one is minus one.",
    why: 'Matrix multiplication is derived from composition, which explains its odd-looking rule.',
    svg: () => fm(40, 70, 'cF,  F + G,  G ∘ F: all linear', { s: 20, c: 'v' }) +
      frag(1, fm(40, 120, 'cF ↦ cM      F + G ↦ M + N', { s: 18 }) + cap(40, 146, 'entry by entry')) +
      frag(2, machine(70, 180, { l: 'F', it: 1, ls: 28, w: 100, h: 70 }) + arr(190, 215, 236, 215, 'd') + machine(250, 180, { l: 'G', it: 1, ls: 28, w: 100, h: 70 }) + fm(390, 222, 'G ∘ F  ↦  NM', { s: 20, c: 'v' })) +
      frag(3, fm(40, 310, '(NM)ᵢⱼ = (row i of N) · (column j of M)', { s: 18, c: 'a' })) +
      frag(4, mat(40, 340, [['1', '3'], ['4', '5']], { s: 22, cw: 50, rh: 44, hr: 0 }) + mat(170, 340, [['2', '1'], ['−1', '3']], { s: 22, cw: 50, rh: 44, hc: 0 }) + t(305, 395, '=', { s: 26 }) +
        mat(330, 340, [['−1', '10'], ['3', '19']], { s: 22, cw: 56, rh: 44, colc: ['g', 'g'] }) + fm(500, 380, '1·2 + 3·(−1) = −1', { s: 18, c: 'a' })) });

  add({ s: 6, d: 30, ti: 'Order matters', b: 'S6.2',
    tech: 'K and L side by side; KL and LK computed and placed next to each other, visibly different (a red ≠ between them). Then the identity matrix I₃ and IₙV = V.',
    mo: ['K = [[1, 2], [3, 4]], L = [[1, −1], [−3, 4]].', 'KL = [[−5, 7], [−9, 13]].', 'LK = [[−2, −2], [9, 10]]. Not the same: doing G then F is not doing F then G.', 'The identity matrix Iₙ: IₙV = V.'],
    vo: "One warning: the order matters. K L and L K are different matrices, because doing one function and then the other isn't the same as doing them the other way round. And the identity matrix, ones down the diagonal, is the function that does nothing.",
    why: 'Non-commutativity, seen in numbers.',
    svg: () => t(40, 90, 'K', { s: 22, c: 'v', w: 800 }) + mat(70, 60, [['1', '2'], ['3', '4']], { s: 22 }) + t(250, 90, 'L', { s: 22, c: 'v', w: 800 }) + mat(280, 60, [['1', '−1'], ['−3', '4']], { s: 22, cw: 52 }) +
      frag(1, t(40, 250, 'KL', { s: 22, c: 'v', w: 800 }) + mat(90, 210, [['−5', '7'], ['−9', '13']], { s: 22, cw: 56 })) +
      frag(2, t(310, 250, '≠', { s: 34, c: 'r', w: 800 }) + t(370, 250, 'LK', { s: 22, c: 'v', w: 800 }) + mat(420, 210, [['−2', '−2'], ['9', '10']], { s: 22, cw: 56 }) + cap(40, 340, 'first F then G is not first G then F')) +
      frag(3, t(640, 250, 'I₃', { s: 22, c: 'v', w: 800 }) + mat(690, 190, [['1', '0', '0'], ['0', '1', '0'], ['0', '0', '1']], { s: 20, cw: 42, rh: 36 }) + fm(660, 360, 'IₙV = V', { s: 22, c: 'v' })) });

  /* ============ S7 · Square matrices and inverses ============ */
  add({ s: 7, d: 45, ti: 'One-to-one exactly when onto', b: 'S7.1',
    tech: 'Square matrix M as a machine from ℝⁿ to ℝⁿ. Left statement: only 0 goes to 0. Right statement: every W comes out of something. A double arrow ⇔ joins them. The reason: MV = 0 only for V = 0 means the columns ME₁ … MEₙ are independent (a relation among them would be M of a nonzero vector equal to 0), and n independent vectors reach everything (recap card from S1 flashes).',
    mo: ['A square matrix: a machine from ℝⁿ to ℝⁿ.', 'If only 0 goes to 0…', '…then every W comes out of something. And the other way round.', 'Why: only 0 ↦ 0 means the columns ME₁, …, MEₙ are independent, and n independent vectors reach every W.'],
    vo: "For square matrices, two questions turn out to be the same. Does only zero go to zero? And does every vector come out of something? If only zero goes to zero, then the columns of M are independent, because any relation among them would be M of a nonzero vector giving zero. And n independent vectors reach every vector. The argument runs the other way too.",
    why: 'The key fact about square matrices, built from the counting facts in the recap.',
    svg: () => machine(400, 70, { l: 'M', it: 1, ls: 36, sub: 'ℝⁿ → ℝⁿ' }) +
      frag(1, box(40, 210, 380, 70, 'v', { fo: 0.06 }) + fm(60, 252, 'MV = 0 only for V = 0', { s: 20 })) +
      frag(2, t(500, 254, '⇔', { a: 'middle', s: 34, c: 'v', w: 800 }) + box(580, 210, 380, 70, 'v', { fo: 0.06 }) + fm(600, 252, 'every W = MU for some U', { s: 20 })) +
      frag(3, fm(40, 340, 'c₁ME₁ + … + cₙMEₙ = M(c₁E₁ + … + cₙEₙ)', { s: 18 }) + cap(40, 368, 'so a relation among the columns is M of a nonzero vector giving 0') +
        box(40, 390, 600, 60, 's', { fo: 0.06 }) + t(56, 427, 'n independent vectors in ℝⁿ reach every vector', { s: 17, w: 600 })) });

  add({ s: 7, d: 45, ti: 'Inverses, and three questions with one answer', b: 'S7.1',
    tech: 'An inverse machine M⁻¹ appears facing the other way; chaining the two gives the identity. A card with the two determinant facts. Then three question cards light in a row, joined by ⇔: can you undo it, are its columns independent, is det ≠ 0. A small "assembled from the rules above" caption.',
    mo: ['Then M has an inverse: linear too, with matrix M⁻¹. MM⁻¹ = Iₙ = M⁻¹M.', 'Two facts: det(AB) = det A · det B, and det(M⁻¹) = 1/det M.', 'Three questions, one answer: can you undo it?', 'Are its columns independent?', 'Is its determinant nonzero?'],
    vo: "When that happens, M can be undone: it has an inverse function, which is linear too, so it has a matrix, M inverse. Two facts about determinants come along: the determinant of a product is the product of the determinants, and the determinant of the inverse is one over the determinant. So for a square matrix, three questions have the same answer. Can you undo it? Are its columns independent? Is its determinant nonzero?",
    why: 'Ties the determinant back to solving: the single test for invertibility.',
    svg: () => machine(120, 70, { l: 'M', it: 1, ls: 30, w: 120, h: 80 }) + arr(260, 110, 320, 110, 'd') + machine(340, 70, { l: 'M⁻¹', it: 1, ls: 28, w: 120, h: 80 }) + fm(520, 118, '= Iₙ', { s: 24, c: 'v' }) +
      frag(1, box(40, 190, 600, 90, 'l', { fo: 0.06 }) + fm(60, 228, 'det(AB) = det A · det B', { s: 20, c: 'l' }) + fm(60, 262, 'det(M⁻¹) = 1 / det M', { s: 20, c: 'l' })) +
      frag(2, box(40, 330, 260, 90, 'v', { fo: 0.08 }) + t(170, 382, 'can you undo it?', { a: 'middle', s: 18, c: 'v', w: 700 })) +
      frag(3, t(325, 384, '⇔', { a: 'middle', s: 30, c: 'd' }) + box(350, 330, 290, 90, 'b', { fo: 0.08 }) + t(495, 372, 'are its columns', { a: 'middle', s: 18, c: 'b', w: 700 }) + t(495, 396, 'independent?', { a: 'middle', s: 18, c: 'b', w: 700 })) +
      frag(4, t(665, 384, '⇔', { a: 'middle', s: 30, c: 'd' }) + box(690, 330, 270, 90, 'l', { fo: 0.08 }) + t(825, 382, 'is det M ≠ 0?', { a: 'middle', s: 18, c: 'l', w: 700 }) +
        cap(500, 470, 'three questions, one answer', { a: 'middle', s: 17 })) });

  /* ============ S8 · Lines, planes and hyperplanes ============ */
  const I22 = iso(330, 380, 55);
  add({ s: 8, d: 30, ti: 'Lines and planes, by combinations', b: 'S8.1',
    tech: 'In 3-D: a point U, then the line U + cV (amber c, dashed extension both ways), then a second direction and the plane patch U + sV₁ + tV₂ (lattice of light lines). Caption: the same formulas work in any number of dimensions.',
    mo: ['A point U in space.', 'Add multiples of a direction V: the line U + cV.', 'Two independent directions: the plane U + sV₁ + tV₂.', 'The same formulas, in any dimension.'],
    vo: "Lines and planes come straight from combinations. Start at a point U and add any multiple of a direction V: that's a line. Add combinations of two independent directions: that's a plane. And these formulas work in any number of dimensions.",
    why: 'The parametric description, before the normal-vector one.',
    svg: () => {
      const U = [1, 1, 1.5], V1 = [0, 1, 0.5], V2 = [1.2, 0, -0.4];
      const at = (a, b) => U.map((u, k) => u + a * V1[k] + b * V2[k]);
      return axes3(I22, [3, 4, 3.4]) + dot(I22, U, 'b', { l: 'U', lo: [-22, -6] }) +
        frag(1, seg3(I22, at(-1.4, 0), at(2.6, 0), 'a', { dash: 1, sw: 1.5 }) + vec3(I22, U, at(1.2, 0), 'b', { l: 'V', lo: [-4, -12] }) +
          t(I22(...at(2.6, 0))[0] + 8, I22(...at(2.6, 0))[1], 'U + cV', { s: 16, c: 'a', w: 700 })) +
        frag(2, poly3(I22, [at(-1.4, -1), at(2.6, -1), at(2.6, 1), at(-1.4, 1)], 'b', { fo: 0.1 }) + vec3(I22, U, at(0, 1), 'b', { sw: 2.5, l: 'V₂', lo: [-26, 14] }) +
          t(640, 280, 'U + sV₁ + tV₂', { s: 22, c: 'b', w: 700 }) + cap(640, 310, 'a plane: two independent directions')) +
        frag(3, cap(640, 380, 'the same formulas work in ℝⁿ', { s: 17 }));
    } });

  const I23 = iso(320, 360, 48);
  add({ s: 8, d: 35, ti: 'A plane from a point and a normal', b: 'S8.1',
    tech: 'The plane through U = (1, 2, 3) with normal N = (2, 6, −3) tilts into place as a patch; N stands on it as a teal arrow with a right-angle mark. The equation N · (X − U) = 0 types in, expands, and solves for z. A probe point X slides on the patch; the vector X − U stays perpendicular to N.',
    mo: ['A point U and a normal vector N.', 'The plane: all X with N · (X − U) = 0.', 'U = (1, 2, 3), N = (2, 6, −3): 2(x − 1) + 6(y − 2) − 3(z − 3) = 0.', 'z = −5/3 + (2/3)x + 2y. In ℝⁿ the same equation gives a hyperplane.'],
    vo: "In three dimensions, a plane can also be given by one point and a normal vector, perpendicular to it. The plane is every X for which N dot X minus U is zero. With U equal to one, two, three and N equal to two, six, minus three, that's two times x minus one, plus six times y minus two, minus three times z minus three, equals zero. In R n, the same equation describes a hyperplane.",
    why: 'The normal-vector description, which the distance formula and the cross product both use.',
    svg: () => {
      const z = (x, y) => -5 / 3 + (2 / 3) * x + 2 * y;
      const P = [[0, 1, 0], [0, 2.6, 0], [2, 2.6, 0], [2, 1, 0]].map(([x, y]) => [x, y, z(x, y)]);
      return axes3(I23, [3, 3.6, 4.6]) + frag(1, poly3(I23, P, 'b', { fo: 0.12 })) + `<circle cx="${I23(1, 2, 3)[0]}" cy="${I23(1, 2, 3)[1]}" r="5" fill="#6aa9ff"/>` + line(I23(1, 2, 3)[0] - 8, I23(1, 2, 3)[1], I23(1, 2, 3)[0] - 150, I23(1, 2, 3)[1] - 40, 'b', { sw: 1 }) + t(I23(1, 2, 3)[0] - 260, I23(1, 2, 3)[1] - 44, 'U = (1, 2, 3)', { s: 15, c: 'b', m: 1 }) +
        vec3(I23, [1, 2, 3], [1 + 0.5, 2 + 1.5, 3 - 0.75], 'c', { l: 'N', lo: [8, 4] }) +
        frag(1, fm(560, 110, 'N · (X − U) = 0', { s: 24, c: 'c' })) +
        frag(2, fm(560, 170, 'N = (2, 6, −3)', { s: 18, c: 'c' }) + fm(560, 205, '2(x − 1) + 6(y − 2) − 3(z − 3) = 0', { s: 16 })) +
        frag(3, fm(560, 260, 'z = −5/3 + (2/3)x + 2y', { s: 20, c: 'g' }) + cap(560, 300, 'in ℝⁿ: a hyperplane'));
    } });

  const M24 = plane(250, 380, 60);
  add({ s: 8, d: 25, ti: 'Distance to a hyperplane', b: 'S8.1',
    tech: 'Side view: the hyperplane through U as a line, a unit normal N at U, a point V above. The vector V − U, and its projection onto N (teal dashed): its length is N · (V − U). The angle θ between N and V − U is marked; ‖V − U‖ cos θ = N · (V − U).',
    mo: ['The hyperplane through U, its unit normal N, and a point V.', 'The distance is the part of V − U along N.', '= ‖V − U‖ cos θ = N · (V − U), for a unit N.'],
    vo: "And the normal gives distances. The distance from a point V to the hyperplane is how far V minus U reaches along the normal. For a unit normal, that's just N dot V minus U.",
    why: 'A one-line use of the dot product, needed for volume (height) and for flux.',
    svg: () => seg(M24, [-3, 0], [6, 0], 's', { sw: 2.5 }) + t(M24(6, 0)[0] - 90, M24(6, 0)[1] + 24, 'hyperplane', { s: 15, c: 's' }) + dot(M24, [0, 0], 'b', { l: 'U', lo: [-20, 22] }) +
      vec(M24, [0, 0], [0, 1.4], 'c', { l: 'N (unit)', lo: [8, 0] }) + dot(M24, [3, 3.5], 'b', { l: 'V', lo: [8, -8] }) +
      frag(1, vec(M24, [0, 0], [3, 3.5], 'b', { dash: 1, sw: 2.5, l: 'V − U', lo: [-40, 100] }) + seg(M24, [3, 3.5], [0, 3.5], 'c', { dash: 1, sw: 1.5 }) + seg(M24, [0, 1.4], [0, 3.5], 'c', { sw: 4 }) +
        arc(M24, [0, 0], Math.atan2(3.5, 3), Math.PI / 2, 40, 'c', { l: 'θ' })) +
      frag(2, box(560, 200, 400, 110, 'c', { fo: 0.1 }) + fm(580, 240, 'distance = ‖V − U‖ cos θ', { s: 18, c: 'c' }) + fm(580, 280, '         = N · (V − U)', { s: 18, c: 'c' })) });

  /* ============ S9 · The cross product ============ */
  add({ s: 9, d: 45, ti: 'Born from a determinant', b: 'S9.1',
    tech: 'A three-column determinant det[U V W] with V and W locked (padlock icons, gold) and U as the open slot: it becomes a Linear Machine in U. The Linear Machine rule says it is a dot product with some vector; that vector is named V × W. The component formula types in, then the i, j, k mnemonic and the three axis products.',
    mo: ['Fix V and W. Then U ↦ det[U V W] is linear in U.', 'A linear function is a dot product with some vector. Call that vector V × W.', 'det[U V W] = U · (V × W).', 'V × W = (v₂w₃ − v₃w₂, v₃w₁ − v₁w₃, v₁w₂ − v₂w₁).', 'i × j = k, j × k = i, k × i = j.'],
    vo: "Now the cross product, which comes straight out of the determinant. Fix two vectors in space, V and W, and feed a third, U, into the determinant of U, V, W. That's linear in U, so, like every linear function, it's a dot product with some fixed vector. We call that vector V cross W. Working it out gives this formula, and for the unit vectors, i cross j is k, j cross k is i, and k cross i is j.",
    why: 'Defines the cross product by the Linear Machine rule, so its properties come free.',
    svg: () => machine(140, 80, { l: 'det[· V W]', ls: 20, w: 200, h: 90, lm: 1 }) + fm(70, 130, 'U', { s: 20, c: 'b' }) + cap(160, 200, 'V and W fixed: linear in U', { c: 'v' }) +
      frag(1, arr(360, 125, 420, 125, 'd') + fm(440, 133, 'U · (V × W)', { s: 26, c: 'c' }) + cap(440, 162, 'a dot product with one fixed vector')) +
      frag(2, box(30, 230, 520, 60, 'l', { fo: 0.1 }) + fm(50, 270, 'det[U V W] = U · (V × W)', { s: 24, c: 'l' })) +
      frag(3, fm(40, 350, 'V × W = (v₂w₃ − v₃w₂, v₃w₁ − v₁w₃, v₁w₂ − v₂w₁)', { s: 18, c: 'c' })) +
      frag(4, fm(40, 420, 'i × j = k     j × k = i     k × i = j', { s: 22 })) });

  const I26 = iso(250, 370, 70);
  add({ s: 9, d: 35, ti: 'Properties, free from the determinant', b: 'S9.2',
    tech: '3-D: V and W on a shaded parallelogram; V × W stands perpendicular to it (teal, right-angle marks). Each property types beside its one-line reason, drawn from the determinant rules: put U = V (two equal columns) → orthogonal; swap V and W → sign flips; one-sixth the determinant → tetrahedron volume.',
    mo: ['V × W is perpendicular to V and to W.', 'Why: V · (V × W) = det[V V W] = 0. Two equal columns.', 'W × V = −V × W: a swap flips the sign.', 'The tetrahedron 0, U, V, W has signed volume (1/6) U · (V × W).'],
    vo: "Its properties come for free. V cross W is perpendicular to both V and W: dot it with V, and you get a determinant with two equal columns, which is zero. Swap V and W and the determinant changes sign, so W cross V is minus V cross W. And one sixth of U dot V cross W is the signed volume of the tetrahedron on U, V and W.",
    why: 'Each property is a determinant rule in disguise.',
    svg: () => axes3(I26, [2.6, 3, 2.8]) + poly3(I26, [[0, 0, 0], [1.6, 0.6, 0], [1.6, 2.4, 0], [0, 1.8, 0]], 'b', { fo: 0.12 }) +
      vec3(I26, [0, 0, 0], [1.6, 0.6, 0], 'b', { l: 'V', lo: [-24, 16] }) + vec3(I26, [0, 0, 0], [0, 1.8, 0], 'b', { l: 'W', lo: [4, 18] }) + vec3(I26, [0, 0, 0], [0, 0, 2.3], 'c', { l: 'V × W' }) +
      frag(1, fm(520, 110, 'V · (V × W) = det[V V W] = 0', { s: 17 }) + cap(520, 136, 'two equal columns: perpendicular to V (and to W)', { c: 'c' })) +
      frag(2, fm(520, 200, 'W × V = −V × W', { s: 20 }) + cap(520, 226, 'a swap flips the sign')) +
      frag(3, fm(520, 290, 'tetrahedron 0, U, V, W:', { s: 17 }) + fm(520, 322, 'S = (1/6) U · (V × W)', { s: 20, c: 'l' })) });

  add({ s: 9, d: 30, ti: 'One volume, two areas', b: 'S9.3',
    tech: 'Four small panels light in turn: a parallelepiped (volume |U · (V × W)|), a parallelogram (area ‖V × W‖), a triangle (area ½‖V × W‖), and a flux panel (fluid arrows crossing a parallelogram; previewed, filled in next frame). The area argument: take U = (V × W)/‖V × W‖, height 1, so volume = base area.',
    mo: ['One product, four measurements.', 'Volume of the box on U, V, W: |U · (V × W)|.', 'Area of the parallelogram on V and W: ‖V × W‖ (a box of height 1 on it has that volume).', 'Area of the triangle 0, V, W: ½‖V × W‖.', 'And a flux: how much fluid crosses the parallelogram per unit time.'],
    vo: "That one product measures a lot. The volume of the box on U, V and W is the absolute value of U dot V cross W. The area of the parallelogram on V and W is the length of V cross W: stand a box of height one on it, and its volume is that area. Half that is the area of the triangle. And there's one more: a flux.",
    why: 'Collects the geometric uses before the worked flux example.',
    svg: () => {
      const P = (i, title, f, c) => box(30 + i * 240, 90, 220, 300, c, { fo: 0.05 }) + t(140 + i * 240, 120, title, { a: 'middle', s: 16, c, w: 700 }) + fm(140 + i * 240, 360, f, { a: 'middle', s: 15, c });
      const I = (i) => iso(110 + i * 240, 280, 45);
      const box3 = M => [[[0, 0, 0], [1.6, 0, 0], [1.6, 1.8, 0], [0, 1.8, 0]], [[0, 0, 1.6], [1.6, 0, 1.6], [1.6, 1.8, 1.6], [0, 1.8, 1.6]], [[0, 0, 0], [0, 1.8, 0], [0, 1.8, 1.6], [0, 0, 1.6]]].map(f => poly3(M, f, 'l', { fo: 0.08 })).join('');
      return frag(1, P(0, 'a volume', '|U · (V × W)|', 'l') + box3(I(0))) +
        frag(2, P(1, 'an area', '‖V × W‖', 'c') + poly3(I(1), [[0, 0, 0], [1.6, 0.4, 0], [1.6, 2.2, 0], [0, 1.8, 0]], 'c', { fo: 0.15 })) +
        frag(3, P(2, 'a triangle', '(1/2)‖V × W‖', 'c') + poly3(I(2), [[0, 0, 0], [1.6, 0.4, 0], [0, 1.8, 0]], 'c', { fo: 0.15 })) +
        frag(4, P(3, 'a flux', 'U · (V × W)', 'b') + poly3(I(3), [[0, 0, 0], [1.6, 0, 0], [1.6, 1.8, 0], [0, 1.8, 0]], 'c', { fo: 0.1 }) +
          [0.3, 0.9, 1.5].map(y => vec3(I(3), [0.8, y, -0.6], [0.8, y + 0.3, 1.2], 'b', { sw: 2 })).join(''));
    } });

  const I28 = iso(250, 330, 90, { kx: 0.5, ky: 0.7 });
  add({ s: 9, d: 40, ti: 'Flux through a triangle', b: 'S9.3',
    tech: 'Fluid velocity U = (1, 1, −2) as a field of short blue arrows. Case (a): V = (2, 2, −4) is parallel to U; the arrows skim along the triangle, flux 0 (a determinant with columns U and 2U). Case (b): V = (1, 0, 0), W = (3, 2, 1); V × W computes to (0, −1, 2); U · (V × W) = −5; half for the triangle: −5/2. The minus sign: the flow crosses against the triangle\'s orientation.',
    mo: ['Fluid moves with velocity U = (1, 1, −2). How much crosses the triangle 0, V, W per unit time? Half of U · (V × W).', '(a) V = (2, 2, −4) = 2U: det[U 2U W] = 0. The flow runs along the triangle: nothing crosses.', '(b) V = (1, 0, 0), W = (3, 2, 1): V × W = (0, −1, 2).', 'U · (V × W) = 0 − 1 − 4 = −5, so the flux is −5/2.', 'Negative: the flow crosses against the triangle\'s orientation.'],
    vo: "Picture a fluid flowing with velocity one, one, minus two. The volume crossing the parallelogram on V and W per unit time is U dot V cross W, so half of that crosses the triangle. If V is two U, the flow runs along the triangle, the determinant has a repeated direction, and nothing crosses: zero. If V is one, zero, zero and W is three, two, one, then V cross W is zero, minus one, two; dotting with U gives minus five, and the flux is minus five halves. The minus sign says the flow crosses against the triangle's orientation.",
    why: 'A physical reading of the determinant, with both a zero and a negative case.',
    svg: () => fm(40, 70, 'U = (1, 1, −2)', { s: 20, c: 'b' }) + fm(300, 70, 'flux through triangle 0VW = (1/2) U · (V × W)', { s: 16 }) +
      axes3(I28, [2.2, 3, 2.4]) + [[0.5, 0.2], [1.5, 1], [2.4, 0.5], [0.8, 2], [0, 1]].map(([x, y]) => vec3(I28, [x, y, 2], [x + 0.25, y + 0.25, 1.5], 'b', { sw: 2 })).join('') +
      frag(1, box(560, 100, 410, 110, 'r', { fo: 0.05 }) + t(576, 128, '(a) V = (2, 2, −4) = 2U', { s: 16, c: 'r', w: 700 }) + fm(576, 162, 'det[U 2U W] = 0', { s: 18 }) + cap(576, 190, 'the flow runs along the triangle: flux 0')) +
      frag(2, poly3(I28, [[0, 0, 0], [1, 0, 0], [3, 2, 1]], 'c', { fo: 0.2 }) + box(560, 230, 410, 70, 'c', { fo: 0.05 }) + t(576, 256, '(b) V = (1, 0, 0), W = (3, 2, 1)', { s: 16, c: 'c', w: 700 }) +
        fm(576, 288, 'V × W = (0, −1, 2)', { s: 18, c: 'c' })) +
      frag(3, fm(576, 340, 'U · (V × W) = 0 − 1 − 4 = −5', { s: 18 }) + box(560, 360, 410, 56, 'g', { fo: 0.08 }) + fm(576, 396, 'flux = −5/2', { s: 22, c: 'g' }) + check(940, 398)) +
      frag(4, cap(560, 450, 'negative: the flow crosses against the triangle\'s orientation', { c: 'r' })) });

  const I29 = iso(300, 380, 120);
  add({ s: 9, d: 20, ti: 'A plane through three points', b: 'S9.3',
    tech: 'Three points U, V, W in space (here E₁, E₂, E₃); the edges V − U and W − U drawn from U; their cross product stands as the normal N = (1, 1, 1); the plane x + y + z = 1 shades in.',
    mo: ['Three points U, V, W, not on one line.', 'N = (V − U) × (W − U) is normal to the plane through them.', 'The plane: N · (X − U) = 0. For E₁, E₂, E₃: x + y + z = 1.'],
    vo: "One last use: the plane through three points. The cross product of two edges is a normal vector, and a point and a normal give the plane. Through the three unit points, that's x plus y plus z equals one.",
    why: 'Combines the cross product with the normal form from S8.',
    svg: () => axes3(I29, [1.5, 1.5, 1.5]) + [[[1, 0, 0], 'U = E₁', [-60, 18]], [[0, 1, 0], 'V = E₂', [8, 18]], [[0, 0, 1], 'W = E₃', [10, 0]]].map(([p, l, lo]) => { const [x, y] = I29(...p); return `<circle cx="${x}" cy="${y}" r="5" fill="#6aa9ff"/>` + t(x + lo[0], y + lo[1], l, { s: 14, c: 'b', w: 700 }); }).join('') +
      frag(1, vec3(I29, [1, 0, 0], [0, 1, 0], 'b', { sw: 2 }) + vec3(I29, [1, 0, 0], [0, 0, 1], 'b', { sw: 2 }) + vec3(I29, [1 / 3, 1 / 3, 1 / 3], [0.75, 0.75, 0.75], 'c', { l: 'N = (1, 1, 1)', lo: [8, 0] }) +
        fm(560, 150, 'N = (V − U) × (W − U)', { s: 20, c: 'c' }) + fm(560, 182, '  = (−1, 1, 0) × (−1, 0, 1) = (1, 1, 1)', { s: 15 })) +
      frag(2, poly3(I29, [[1, 0, 0], [0, 1, 0], [0, 0, 1]], 'b', { fo: 0.15 }) + fm(560, 260, 'N · (X − U) = 0', { s: 20 }) + fm(560, 300, 'x + y + z = 1', { s: 24, c: 'g' })) });

  /* ============ S10 · Outro ============ */
  add({ s: 10, d: 30, ti: 'One move, everywhere', b: 'S10.1',
    tech: 'The Linear Machine on the left; four rows light in turn on the right, each pairing an input with what linearity makes of it.',
    mo: ['The machine: decide what happens to the unit vectors.', 'A linear function → a dot product with C.', 'A linear map → a matrix with columns F(Eⱼ).', 'Three rules → the determinant.', 'det[· V W] → the cross product V × W.'],
    vo: "Over and over, the same move. A linear function is a dot product. A linear map is a matrix. Three rules give the determinant. And the determinant gives the cross product. Decide what happens to the unit vectors, and linearity does the rest.",
    why: 'Names the single idea behind every result in the video.',
    svg: () => machine(80, 200, { l: 'Eⱼ ↦ ?', ls: 22, w: 180, h: 100 }) +
      [['linear function', 'dot with C', 'v'], ['linear map', 'matrix, columns F(Eⱼ)', 'v'], ['three rules', 'the determinant', 'l'], ['det[· V W]', 'the cross product V × W', 'c']].map(([a, b, c], i) =>
        frag(i + 1, t(360, 140 + i * 80, a, { s: 20, w: 700 }) + arr(560, 134 + i * 80, 610, 134 + i * 80, 'd') + t(625, 140 + i * 80, b, { s: 20, c, w: 700 }))).join('') });

  const M31 = iso(260, 330, 45, { kx: 0.6, ky: 0.5 });
  add({ s: 10, d: 20, ti: 'Close', b: 'S10.2',
    tech: 'The cold-open tetrahedron returns with −41/6 beside it, then the title card fades up and holds ~1.5 s.',
    mo: ['The tetrahedron and its signed volume.', 'Title: Volumes and Matrices.'],
    vo: "Three rules forced one function. It measures volume, it knows which way a frame is turned, and it hands us the cross product for free.",
    why: 'Ends where the video began, with the question answered.',
    svg: () => axes3(M31, [5.6, 4.6, 3.6]) + tetra(M31, 'r') + fm(640, 230, 'S = −41/6', { s: 30, c: 'r' }) +
      frag(1, t(500, 470, 'Volumes and Matrices', { a: 'middle', s: 54, w: 800 })) });

  let acc = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = acc; acc += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: acc };
})(typeof window !== 'undefined' ? window : globalThis);
