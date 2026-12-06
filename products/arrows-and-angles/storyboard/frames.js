/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen · b: outline beat ids
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions its source text. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, fm, box, pill, arr, line, frag, fragOut, stamp, card, result, check, cross, ring, plane, grid, vec, dot, poly, seg, arc, rmark, skew,
    iso, axes3, vec3, poly3, seg3, cells, machine, banner } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'Vectors in the plane', fam: 've' },
    { id: 'S2', name: 'Combinations, independence, linear functions', fam: 've' },
    { id: 'S3', name: 'Length and the dot product', fam: 'me' },
    { id: 'S4', name: 'What the dot product measures', fam: 'me' },
    { id: 'S5', name: 'Functions of two vectors', fam: 'li' },
    { id: 'S6', name: 'n dimensions', fam: 'nd' },
    { id: 'S7', name: 'Measuring in n dimensions', fam: 'me' },
    { id: 'S8', name: 'Orthonormal sets', fam: 'me' },
    { id: 'S9', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  const add = f => F.push(f);
  // a small grey caption
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  // a heading at the top left of a frame
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  // the pause: the countdown ring and the spoken cue
  const pause = (f, cue = 'Your turn.', x = 930, y = 62) => frag(f, ring(x, y, 4, { l: 'pause · 4 s' }) + t(500, 470, cue, { a: 'middle', s: 22, c: 'a', w: 700 }));
  const PAUSE = 'Template pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';

  /* ============ S0 · Cold open ============ */
  add({ s: 0, d: 25, ti: 'Numbers that come in groups', b: 'S0.1',
    tech: 'A flat globe (circle, two meridian ellipses, an equator) on the left. A pin drops onto it and a two-cell list (latitude, longitude) pops out of it; the pin then lifts off on a dashed stalk and the list grows a third cell (altitude). On the right, a box of drifting gas dots; its list grows from two cells to four, one cell per sentence.',
    mo: ['A globe on the left; an empty box on the right.', 'A pin drops: two numbers, latitude and longitude.', 'The pin lifts off: a third number, altitude.', 'The gas box: density and temperature.', 'Mix two gases: their proportions join the list. Four numbers, then five.'],
    vo: "To say where something is on the earth, you need two numbers: latitude and longitude. Lift it off the ground and you need a third. To describe a gas, you need its density and its temperature, and if it's a mixture, the proportions too. One number is never enough. You need a list.",
    why: 'Motivates vectors the way the subject does: as the lists of numbers that describe real states, before any arrows.',
    svg: () => {
      const gx = 230, gy = 340;
      const globe = `<circle cx="${gx}" cy="${gy}" r="130" fill="#5fd3e0" fill-opacity=".06" stroke="#5fd3e0" stroke-width="2"/>` +
        `<ellipse cx="${gx}" cy="${gy}" rx="56" ry="130" fill="none" stroke="#2f5d66" stroke-width="1.5"/><ellipse cx="${gx}" cy="${gy}" rx="130" ry="38" fill="none" stroke="#2f5d66" stroke-width="1.5"/>` +
        line(gx - 130, gy, gx + 130, gy, '#2f5d66', { sw: 1.5 });
      const gas = box(560, 170, 380, 250, 's', { fo: 0.04 }) + [[600, 220], [660, 300], [720, 250], [800, 330], [860, 210], [900, 380], [620, 380], [760, 190], [840, 280], [700, 360]].map(([x, y], i) =>
        `<circle cx="${x}" cy="${y}" r="${i % 3 ? 5 : 7}" fill="${i % 2 ? '#6aa9ff' : '#ffbf5e'}" fill-opacity=".7"/>`).join('');
      return globe + gas + t(750, 150, 'a gas', { a: 'middle', s: 16, c: 'd' }) +
        frag(1, `<circle cx="270" cy="262" r="7" fill="#ff6b6b"/>` + cells(40, 70, ['48.9', '2.4'], { w: 70, c: 'b' }) + cap(40, 130, 'latitude · longitude')) +
        frag(2, line(270, 262, 340, 175, 'd', { dash: 1 }) + `<circle cx="340" cy="175" r="7" fill="#ff6b6b"/>` + cells(190, 70, ['2.1'], { w: 70, c: 'a' }) + cap(190, 130, '· altitude', { c: 'a' })) +
        frag(3, cells(560, 440, ['1.2', '290'], { w: 70 }) + cap(560, 500, 'density · temperature')) +
        frag(4, cells(708, 440, ['0.21', '0.79'], { w: 70, c: 'a' }) + cap(708, 500, '· oxygen, nitrogen', { c: 'a' }));
    } });

  add({ s: 0, d: 25, ti: 'An angle you can\'t draw', b: 'S0.2',
    tech: 'Two four-cell lists, U and V. A ghost protractor (dashed semicircle with ticks) drifts toward them, finds nothing to sit on, and fades out with a small red "no 4-D picture" note. A "?" hangs over "angle?", then a teal 90° stamp lands with a thud.',
    mo: ['Two lists of four numbers.', 'A protractor drifts in, looking for somewhere to sit.', 'There is no picture of four dimensions: it fades.', 'The question: what is the angle between them?', 'A teal stamp: exactly 90°.'],
    vo: "Here are two lists of four numbers. What's the angle between them? There's no picture to measure. There isn't even a four-dimensional space to draw it in. But the answer is exactly ninety degrees, and by the end you'll see why that's not just a figure of speech.",
    why: 'Sets the question the video answers: how geometry (length, angle) survives when pictures run out.',
    svg: () => {
      const pro = `<path d="M600 330 A130 130 0 0 1 860 330 Z" fill="#5fd3e0" fill-opacity=".05" stroke="#5fd3e0" stroke-width="2" stroke-dasharray="6 5"/>` +
        [...Array(13)].map((_, i) => { const a = Math.PI * i / 12; return line(730 - 130 * Math.cos(a), 330 - 130 * Math.sin(a), 730 - 116 * Math.cos(a), 330 - 116 * Math.sin(a), 'c', { sw: 1.5 }); }).join('');
      return t(60, 180, 'U', { s: 26, c: 'b', w: 800 }) + cells(110, 150, ['1', '1', '1', '1'], { w: 56, h: 46, s: 22 }) +
        t(60, 270, 'V', { s: 26, c: 'b', w: 800 }) + cells(110, 240, ['1', '1', '−1', '−1'], { w: 56, h: 46, s: 22 }) +
        frag(1, fragOut(2, pro)) +
        frag(2, t(730, 380, 'no picture of four dimensions', { a: 'middle', s: 16, c: 'r' })) +
        frag(3, t(250, 380, 'angle?', { a: 'middle', s: 34, c: 'c', w: 800 })) +
        frag(4, stamp(250, 450, '90°', 'c', { s: 34 }));
    } });

  /* ============ S1 · Vectors in the plane ============ */
  const M3 = plane(420, 470, 36);
  add({ s: 1, d: 35, ti: 'A pair of numbers: list, point, arrow', b: 'S1.1',
    tech: 'List, Point, Arrow debuts. On the left, U = (u₁, u₂) with "components" bracketed under the two entries; then the concrete list (3, 5). On the grid, the dot appears at (3, 5) with dashed guides to the axes, then the arrow grows from the origin to the dot. Last, the caption ℝ²: every pair is one point of the plane.',
    mo: ['The definition: U = (u₁, u₂), and its two components.', 'A concrete vector, (3, 5).', 'As a point: three across, five up.', 'As an arrow from the origin to that point.', 'ℝ²: all pairs, two-dimensional space.'],
    vo: "A two-dimensional vector is just an ordered pair of numbers. We'll write it with a capital letter, U equals u one, u two, and call the numbers its components. Take three, five. You can see it as a point, three across and five up, or as an arrow from the origin to that point. The set of all of them is called R two.",
    why: 'Introduces the three faces of a vector together, so later frames can switch between them freely.',
    svg: () => grid(M3, -1, 9, -1, 9, { ticks: 1, xl: 'x', yl: 'y' }) +
      fm(40, 130, 'U = (u₁, u₂)', { s: 30, c: 'b' }) + line(98, 146, 136, 146, 'd') + line(160, 146, 198, 146, 'd') + cap(100, 172, 'components') +
      frag(1, cells(40, 220, ['3', '5'], { w: 60, h: 48, s: 24 }) + cap(40, 292, 'a list')) +
      frag(2, seg(M3, [3, 0], [3, 5], 'd', { dash: 1, sw: 1.5 }) + seg(M3, [0, 5], [3, 5], 'd', { dash: 1, sw: 1.5 }) + dot(M3, [3, 5], 'b', { l: '(3, 5)', ls: 17, r: 6 }) + cap(40, 330, 'a point')) +
      frag(3, vec(M3, [0, 0], [3, 5], 'b') + cap(40, 368, 'an arrow')) +
      frag(4, t(40, 440, 'ℝ²', { s: 34, w: 800 }) + cap(40, 470, 'all pairs: two-dimensional space')) });

  const M4 = plane(560, 300, 40);
  add({ s: 1, d: 30, ti: 'Scaling', b: 'S1.2',
    tech: 'U = (2, 1) on a centred grid with a faint dashed line through 0 and U. Each multiple slides out of U along that line, its coefficient in amber. A negative coefficient flips the arrow onto the opposite ray. The formula sits on the left and the c in it pulses with each new multiple.',
    mo: ['U = (2, 1), and the line through 0 and U.', '2U = (4, 2): twice as far, same direction.', '½U: half as far.', '−1.5U: the opposite ray, 1.5 times as far.'],
    vo: "Multiply a vector by a number, c, and you multiply each component by c. In the picture, c U lies on the line through the origin and U, c times as far away. Two U is twice as far, a half U is halfway, and a negative number flips it onto the other side.",
    why: 'Scalar multiplication, algebra and picture side by side.',
    svg: () => grid(M4, -6, 6, -4, 5) + seg(M4, [-6, -3], [6, 3], 'd', { dash: 1, sw: 1.2 }) +
      fm(40, 130, '{a|c}U = ({a|c}u₁, {a|c}u₂)', { s: 26 }) +
      vec(M4, [0, 0], [2, 1], 'b', { l: 'U', lo: [-6, -14] }) +
      frag(1, vec(M4, [2, 1], [4, 2], 'a', { l: '2U = (4, 2)', lo: [10, -8], sw: 3 })) +
      frag(2, dot(M4, [1, 0.5], 'a', { l: '½U', lo: [-10, 22], r: 6 })) +
      frag(3, vec(M4, [0, 0], [-3, -1.5], 'a', { l: '−1.5U', lo: [-60, 28] }) + cap(40, 200, 'c < 0: the opposite ray')) });

  const M5 = plane(420, 485, 34);
  add({ s: 1, d: 35, ti: 'Adding: a parallelogram', b: 'S1.2',
    tech: 'U = (3, 5) and V = (7, 2) from the origin. A copy of U slides to start at V\'s tip (same colour, dashed trail), landing on (10, 7). The quadrilateral 0, U, U + V, V fills pale blue. The sum arrow draws last. Left: the formula, then the numbers adding column by column.',
    mo: ['U = (3, 5) and V = (7, 2).', 'Add column by column: (3 + 7, 5 + 2) = (10, 7).', 'A copy of U slides to the tip of V and lands on (10, 7).', 'The four points 0, U, U + V, V make a parallelogram; the sum is its diagonal.', 'The zero vector, −U, and V − U.'],
    vo: "To add two vectors, add their components: three, five plus seven, two is ten, seven. In the picture, slide a copy of U so it starts where V ends, and you land on the sum. The four points make a parallelogram, and the sum is its diagonal. That moved copy is a second way to draw a vector: the same arrow, starting somewhere else.",
    why: 'The parallelogram rule is the picture every later 2-D frame reuses.',
    svg: () => grid(M5, -1, 11, -1, 8) +
      fm(40, 110, 'U + V = (u₁ + v₁, u₂ + v₂)', { s: 18 }) +
      vec(M5, [0, 0], [3, 5], 'b', { l: 'U', lo: [-22, 0] }) + vec(M5, [0, 0], [7, 2], 'b', { l: 'V', lo: [6, 18] }) +
      frag(1, cells(40, 150, ['3', '5'], { w: 50 }) + t(150, 177, '+', { s: 22 }) + cells(170, 150, ['7', '2'], { w: 50 }) + t(110, 230, '=', { s: 22 }) + cells(130, 205, ['10', '7'], { w: 50, c: 'g' })) +
      frag(2, vec(M5, [7, 2], [10, 7], 'b', { dash: 1, l: 'U, moved', lo: [10, 20], ls: 14 }) + dot(M5, [10, 7], 'g', { l: '(10, 7)', lo: [-30, -14] })) +
      frag(3, poly(M5, [[0, 0], [3, 5], [10, 7], [7, 2]], 'b', { fo: 0.1, sw: 1 }) + vec(M5, [0, 0], [10, 7], 'g', { sw: 2.5 })) +
      frag(4, fm(40, 300, '0 = (0, 0)', { s: 17 }) + fm(40, 330, '−U = (−u₁, −u₂)', { s: 17 }) + fm(40, 360, 'V − U = V + (−U)', { s: 17 })) });

  add({ s: 1, d: 20, ti: 'The usual rules', b: 'S1.3',
    tech: 'Five rule rows tick in, each with a green ✓ and a grey "true in each component" note. Then a slate note card: above three dimensions there are no pictures, but these rules still hold.',
    mo: ['Five rules, one at a time.', 'Commutative and associative.', 'The two distributive laws.', 'Additive inverse.', 'The note: past three dimensions the pictures stop, but these rules don\'t.'],
    vo: "Everything you'd hope is true about adding and scaling is true, because it's true for each component separately. And that matters more than the pictures: above three dimensions there are no pictures at all, but these rules still hold, and they're what does the work.",
    why: 'Hands the baton from pictures to algebra, which is what carries the rest of the video.',
    svg: () => {
      const R = [['U + V = V + U', 'commutative'], ['(U + V) + W = U + (V + W)', 'associative'], ['c(U + V) = cU + cV', 'distributive'], ['(a + b)U = aU + bU', 'distributive'], ['U + (−U) = 0', 'additive inverse']];
      const fr = [1, 1, 2, 2, 3];
      return hd('The usual rules') + R.map(([f, n], i) => frag(fr[i], fm(80, 130 + i * 56, f, { s: 22 }) + t(500, 130 + i * 56, n, { s: 17, c: 'd' }) + check(680, 130 + i * 56))).join('') +
        frag(4, box(740, 140, 220, 170, 's', { fo: 0.06 }) + t(756, 172, 'above three dimensions:', { s: 15, c: 's', w: 700 }) + t(756, 202, 'no pictures,\nbut every one of these\nrules still holds', { s: 16 }));
    } });

  /* ============ S2 · Combinations, independence, linear functions ============ */
  const M7 = plane(520, 330, 46);
  add({ s: 2, d: 35, ti: 'Linear combinations', b: 'S2.1',
    tech: 'Two vectors, (1, 1) and (−1, 1). Four copies of (1, 1) chain tip to tail (each a short blue arrow, the coefficient 4 counting up in amber), then one copy of −(−1, 1) = (1, −1) takes the chain to (5, 3), which glows green. Then the axis vectors E₁, E₂ and the general formula. Last, a question card.',
    mo: ['aU + bV: a linear combination, coefficients in amber.', 'Two vectors, (1, 1) and (−1, 1).', 'Four steps of (1, 1)…', '…then one step of −(−1, 1): we land on (5, 3).', 'Every (x, y) is x(1, 0) + y(0, 1).', 'Question: can any two vectors reach every point?'],
    vo: "Scale two vectors and add them, and you get a linear combination. For example, five, three is four times one, one, minus minus one, one: four steps one way and one step back the other. And every vector x, y is x times one, zero plus y times zero, one. So here's the question: can any two vectors reach every point?",
    why: 'The combination is the basic move; the closing question sets up independence.',
    svg: () => grid(M7, -2, 7, -1, 5) +
      fm(40, 110, '{a|a}U + {a|b}V', { s: 30 }) +
      frag(1, vec(M7, [0, 0], [1, 1], 'b', { l: '(1, 1)', lo: [-56, -8], ls: 14 }) + vec(M7, [0, 0], [-1, 1], 'b', { l: '(−1, 1)', lo: [-60, -4], ls: 14 })) +
      frag(2, [1, 2, 3].map(k => vec(M7, [k, k], [k + 1, k + 1], 'b', { sw: 2.5 })).join('') + t(M7(4, 4)[0] - 40, M7(4, 4)[1] - 10, '×4', { s: 18, c: 'a', w: 700 })) +
      frag(3, vec(M7, [4, 4], [5, 3], 'b', { sw: 2.5 }) + dot(M7, [5, 3], 'g', { l: '(5, 3)', lo: [10, 6] }) + fm(40, 190, '(5, 3) = 4(1, 1) − (−1, 1)', { s: 18 })) +
      frag(4, fm(40, 250, '(x, y) = x(1, 0) + y(0, 1)', { s: 18 })) +
      frag(5, box(40, 300, 330, 70, 'a', { fo: 0.08 }) + t(56, 342, 'Can any two vectors reach every point?', { s: 16, c: 'a', w: 700 })) });

  const M8a = plane(250, 380, 38), M8b = plane(720, 400, 38);
  add({ s: 2, d: 35, ti: 'Independent or not', b: 'S2.2',
    tech: 'The Skewed Grid debuts. Definition across the top. Left panel: (1, 0) and (0, 1) lay down a full grid (slate), ✓ independent. Right panel: (1, 2) and (2, 4) lie on one line; their grid collapses onto that single line, which turns red, and the rest of the panel dims. The relation 2(1, 2) − (2, 4) = 0 types under it.',
    mo: ['Independent: the only combination giving 0 is 0U + 0V.', '(1, 0) and (0, 1): only a = b = 0 works. Their grid fills the plane.', '(1, 2) and (2, 4): 2(1, 2) − (2, 4) = 0.', 'Their grid collapses to one red line: dependent.'],
    vo: "Two vectors are independent if the only combination of them that gives zero is the boring one, zero times each. One, zero and zero, one pass. But one, two and two, four don't: two of the first minus the second is zero. Dependent means one is just a stretched copy of the other, and together they can only reach a line.",
    why: 'Independence, shown as the difference between a grid that fills the plane and one that collapses.',
    svg: () => t(500, 50, 'independent: aU + bV = 0 only when a = b = 0', { a: 'middle', s: 20, w: 700 }) +
      frag(1, skew(M8a, [1, 0], [0, 1], 6, 's', { clip: [110, 150, 280, 300] }) + vec(M8a, [0, 0], [1, 0], 'b', { l: '(1, 0)', lo: [4, 18], ls: 14 }) + vec(M8a, [0, 0], [0, 1], 'b', { l: '(0, 1)', lo: [-48, -4], ls: 14 }) +
        t(250, 490, 'independent', { a: 'middle', s: 18, c: 'g', w: 700 }) + check(340, 490)) +
      frag(2, vec(M8b, [0, 0], [2, 4], 'b', { l: '(2, 4)', lo: [8, 4], ls: 14 }) + vec(M8b, [0, 0], [1, 2], 'b', { l: '(1, 2)', lo: [10, 8], ls: 14, sw: 4 }) + fm(560, 140, '2(1, 2) − (2, 4) = 0', { s: 18 })) +
      frag(3, `<clipPath id="c8"><rect x="580" y="150" width="300" height="320"/></clipPath><g clip-path="url(#c8)">` + seg(M8b, [-3, -6], [3, 6], 'r', { sw: 3 }) + '</g>' +
        t(720, 490, 'dependent: only a line', { a: 'middle', s: 18, c: 'r', w: 700 })) });

  add({ s: 2, d: 20, ti: 'Pause: when are these dependent?', b: 'S2.2',
    tech: PAUSE + ' Answer: the two vectors must be multiples, (k, −1) = c(1, 3), so c = −1/3 and k = −1/3. The answer types in after the pause with a ✓.',
    mo: ['The question: for which k are (k, −1) and (1, 3) dependent?', 'Your turn. The ring counts 4, 3, 2, 1.', 'Answer: (k, −1) = −⅓(1, 3), so k = −1/3.'],
    vo: "Quick one. For which number k are k, minus one and one, three dependent? Your turn. [4 s] Dependent means one is a multiple of the other. To turn the three into minus one, multiply by minus a third. So k is minus a third.",
    why: 'A four-second check that the definition has landed.',
    svg: () => box(140, 100, 720, 200, 's', { fo: 0.06 }) + t(500, 150, 'For which k are these dependent?', { a: 'middle', s: 22, w: 700 }) +
      cells(330, 190, ['k', '−1'], { w: 70, h: 50, s: 24, tc: { 0: 'a' } }) + t(500, 225, 'and', { a: 'middle', s: 18, c: 'd' }) + cells(540, 190, ['1', '3'], { w: 70, h: 50, s: 24 }) +
      pause(1) +
      frag(2, fm(500, 420, '(k, −1) = −⅓ (1, 3)   so   k = −1/3', { a: 'middle', s: 22, c: 'g' }) + check(840, 422)) });

  const M10 = plane(300, 330, 30);
  add({ s: 2, d: 40, ti: 'Two independent vectors reach everything, once', b: 'S2.3',
    tech: 'Left: the Skewed Grid on C = (2, 1) and D = (1, 2). The point (4, 5) is reached as 1·C + 2·D (path traced along grid lines in amber) and its grid address (1, 2) labels it. Right: Clear a Component. C and D as number-cell rows; D − ½C clears D\'s first cell (it drops to 0 with a click); then C − ⅔D′ clears C\'s second cell. The two cleared vectors point along the axes. Last: the uniqueness line.',
    mo: ['C = (2, 1), D = (1, 2): an independent pair and its skewed grid.', 'The point (4, 5) is C + 2D: grid address (1, 2).', 'Clear a component: D − ½C = (0, 1.5).', 'Then C − ⅔(0, 1.5) = (2, 0). Two vectors along the axes reach everything.', 'Only one address: two would subtract to a combination equal to 0.'],
    vo: "Any two independent vectors lay down a grid, and every point sits at exactly one address on it. Here, four, five is one C plus two D. Why everything? Subtract half of C from D, and D's first component is gone. Then subtract a multiple of that from C, and its second component is gone. Now the two point along the axes, and those reach everything. Why only one address? Two different ones would subtract to a combination that gives zero, and independence says that can't happen.",
    why: 'The first proof, done with the Clear a Component move that will return twice more.',
    svg: () => skew(M10, [2, 1], [1, 2], 7, 's', { clip: [60, 90, 440, 420] }) +
      vec(M10, [0, 0], [2, 1], 'b', { l: 'C', lo: [6, 16] }) + vec(M10, [0, 0], [1, 2], 'b', { l: 'D', lo: [-20, -4] }) +
      frag(1, vec(M10, [0, 0], [2, 1], 'a', { sw: 2 }) + vec(M10, [2, 1], [3, 3], 'a', { sw: 2 }) + vec(M10, [3, 3], [4, 5], 'a', { sw: 2 }) + dot(M10, [4, 5], 'g', { l: '(4, 5) = 1·C + 2·D', lo: [10, -6], ls: 14 })) +
      t(560, 70, 'Clear a component', { s: 18, c: 'a', w: 700 }) +
      t(560, 115, 'C', { s: 20, c: 'b', w: 800 }) + cells(600, 90, ['2', '1']) + t(560, 165, 'D', { s: 20, c: 'b', w: 800 }) + cells(600, 140, ['1', '2']) +
      frag(2, fm(720, 165, '− C/2', { s: 18, c: 'a' }) + t(560, 215, 'D′', { s: 20, c: 'b', w: 800 }) + cells(600, 190, ['0', '1.5'], { hi: { 0: 'a' } })) +
      frag(3, fm(720, 115, '− ⅔D′', { s: 18, c: 'a' }) + t(560, 265, 'C′', { s: 20, c: 'b', w: 800 }) + cells(600, 240, ['2', '0'], { hi: { 1: 'a' } }) + cap(720, 265, 'both on the axes')) +
      frag(4, box(540, 320, 430, 130, 's', { fo: 0.05 }) + t(556, 348, 'only one address', { s: 15, c: 's', w: 700 }) +
        fm(556, 382, 'aC + bD = a′C + b′D', { s: 16 }) + fm(556, 412, '⇒ (a − a′)C + (b − b′)D = 0', { s: 16 }) + fm(556, 440, '⇒ a = a′, b = b′', { s: 16, c: 'g' })) });

  add({ s: 2, d: 40, ti: 'Linear functions: decided by two numbers', b: 'S2.4',
    tech: 'The Linear Machine debuts (lilac box, ℓ). Its two laws type above it. E₁ drops into the slot and p comes out; E₂ drops in and q comes out; both get written on the machine\'s side. Then the formula ℓ(x, y) = px + qy builds from linearity. Last, the demo: two known values give two equations, solved to 3x + 2y.',
    mo: ['The machine ℓ: linear means ℓ(cU) = cℓ(U) and ℓ(U + V) = ℓ(U) + ℓ(V).', 'Feed it E₁ = (1, 0): out comes p. Feed it E₂ = (0, 1): out comes q.', 'ℓ(x, y) = ℓ(xE₁ + yE₂) = px + qy.', 'Result: linear exactly when it\'s px + qy.', 'Demo: ℓ(1, 1) = 5 and ℓ(−1, 1) = −1 give p = 3, q = 2.'],
    vo: "A function that takes a vector and gives a number is called linear if it respects scaling and adding. Here's the thing about linear functions: feed one the two axis vectors, and call what comes out p and q. Then for any x, y, linearity gives p x plus q y. Two numbers, and you know it everywhere. So if a linear function gives five at one, one and minus one at minus one, one, then p plus q is five, q minus p is minus one, and the function is three x plus two y.",
    why: 'The Linear Machine move (decide everything from the unit vectors) is the spine of the whole subject.',
    svg: () => machine(400, 170, { l: 'ℓ', it: 1, ls: 40 }) +
      fm(40, 80, 'ℓ(cU) = cℓ(U)      ℓ(U + V) = ℓ(U) + ℓ(V)', { s: 18, c: 'v' }) +
      frag(1, fm(220, 205, 'E₁ = (1, 0)', { s: 17, c: 'b' }) + arr(352, 200, 382, 205, 'd') + arr(570, 218, 610, 218, 'd') + fm(620, 224, 'p', { s: 22, c: 'a' }) +
        fm(220, 245, 'E₂ = (0, 1)', { s: 17, c: 'b' }) + fm(620, 254, 'q', { s: 22, c: 'a' }) + cap(410, 300, 'side: E₁ ↦ p, E₂ ↦ q', { c: 'v' })) +
      frag(2, fm(40, 360, 'ℓ(x, y) = ℓ(xE₁ + yE₂) = xℓ(E₁) + yℓ(E₂) = px + qy', { s: 18 })) +
      frag(3, result(40, 390, 460, 'linear  ⇔  ℓ(x, y) = px + qy', { c: 'v', s: 18 })) +
      frag(4, box(540, 390, 430, 110, 'a', { fo: 0.06 }) + fm(556, 420, 'ℓ(1, 1) = 5     p + q = 5', { s: 16 }) + fm(556, 448, 'ℓ(−1, 1) = −1  −p + q = −1', { s: 16 }) +
        fm(556, 480, 'ℓ(x, y) = 3x + 2y', { s: 18, c: 'g' }) + check(780, 482)) });

  /* ============ S3 · Length and the dot product ============ */
  const M12 = plane(160, 440, 110);
  add({ s: 3, d: 30, ti: 'Norm: the length', b: 'S3.1',
    tech: 'U = (1, 2) drawn large. The right triangle 0, (1, 0), (1, 2) shades in with its legs labelled 1 and 2; the hypotenuse turns teal and gets ‖U‖ = √5. Right: the formula, then a small unit circle with (√2/2, √2/2) sitting exactly on it.',
    mo: ['U = (1, 2).', 'A right triangle with legs 1 and 2.', 'Pythagoras: ‖U‖ = √(1² + 2²) = √5. In general ‖U‖ = √(x² + y²).', 'A unit vector has norm 1: (√2/2, √2/2) sits on the unit circle.'],
    vo: "The length of a vector comes from Pythagoras. One, two is the long side of a right triangle with legs one and two, so its length, which we call its norm, is the square root of five. In general, the norm of x, y is the square root of x squared plus y squared. A vector of norm one is called a unit vector, like root two over two, root two over two.",
    why: 'Norm is the first measurement; it is defined by a formula that will extend to any dimension.',
    svg: () => grid(M12, -0.3, 1.8, -0.3, 3.3, { step: 0.5 }) + vec(M12, [0, 0], [1, 2], 'b', { l: 'U = (1, 2)', lo: [12, 4] }) +
      frag(1, poly(M12, [[0, 0], [1, 0], [1, 2]], 'c', { fo: 0.08, sw: 1 }) + t(M12(0.5, 0)[0], M12(0.5, 0)[1] + 22, '1', { a: 'middle', s: 18, c: 'a' }) +
        t(M12(1, 1)[0] + 14, M12(1, 1)[1], '2', { s: 18, c: 'a' }) + rmark(M12, [1, 0], [-1, 0], [0, 1], 12)) +
      frag(2, t(M12(0.5, 1)[0] - 130, M12(0.5, 1)[1], '‖U‖ = √5', { s: 20, c: 'c', w: 700 }) + fm(480, 150, '‖U‖ = √(x² + y²)', { s: 28, c: 'c' }) + cap(480, 185, 'the norm: distance from the origin')) +
      frag(3, `<circle cx="720" cy="390" r="100" fill="none" stroke="#5fd3e0" stroke-width="1.5" stroke-dasharray="5 5"/>` + arr(720, 390, 790.7, 319.3, 'b', { sw: 3 }) +
        fm(800, 312, '(√2/2, √2/2)', { s: 15, c: 'b' }) + cap(640, 520, 'a unit vector: norm 1')) });

  add({ s: 3, d: 40, ti: 'The dot product', b: 'S3.2',
    tech: 'The definition types in with the two products bracketed in teal. Two property tags (distributive, commutative) and U · U = ‖U‖² follow. Then the Linear Machine from S2 slides in from the left and gets a new label: "dot with C", with the demo ℓ(U) = (3, 2) · U.',
    mo: ['U · V = u₁v₁ + u₂v₂.', 'Demo: (1, 2) · (3, 1) = 3 + 2 = 5.', 'Distributive and commutative; and U · U = ‖U‖².', 'The machine again: every linear ℓ is ℓ(U) = C · U, here (3, 2) · U.'],
    vo: "The dot product of two vectors multiplies matching components and adds. One, two dot three, one is three plus two, five. It behaves like a product: it distributes and it commutes. And a vector dotted with itself is its norm squared. It also tidies up linear functions: p x plus q y is just the vector p, q dotted with x, y. So every linear function is a dot product with some fixed vector C.",
    why: 'The dot product gets its definition and its first job: naming every linear function.',
    svg: () => fm(500, 110, 'U · V = u₁v₁ + u₂v₂', { a: 'middle', s: 36, c: 'c' }) +
      frag(1, fm(500, 170, '(1, 2) · (3, 1) = 1·3 + 2·1 = 5', { a: 'middle', s: 22 })) +
      frag(2, pill(150, 210, 'distributive: U · (V + W) = U · V + U · W', 's', { s: 15 }) + pill(560, 210, 'commutative: U · V = V · U', 's', { s: 15 }) +
        fm(500, 290, 'U · U = ‖U‖²', { a: 'middle', s: 26, c: 'c' })) +
      frag(3, machine(140, 340, { l: 'ℓ', it: 1, ls: 36, sub: 'dot with C' }) + fm(360, 380, 'ℓ(U) = C · U', { s: 26, c: 'v' }) +
        fm(360, 420, 'ℓ(x, y) = 3x + 2y = (3, 2) · (x, y)', { s: 18 })) });

  add({ s: 3, d: 45, ti: 'An identity, and an inequality made sharp', b: 'S3.3',
    tech: 'Three algebra lines morph one into the next on the left. Right: Shrink to a Unit: U and V slide along their own lines onto a dashed unit circle (teal ticks at length 1). The weak bound then becomes the sharp one.',
    mo: ['Expand (U − V) · (U − V).', '‖U − V‖² = ‖U‖² + ‖V‖² − 2U · V.', 'The left side is never negative: U · V ≤ ½‖U‖² + ½‖V‖².', 'Shrink both to unit vectors: the right side is 1.', 'Scale back: U · V ≤ ‖U‖‖V‖.'],
    vo: "Expand U minus V dotted with itself, and you get an identity we'll use again and again: the norm of U minus V, squared, is the norm of U squared plus the norm of V squared, minus twice U dot V. The left side can't be negative, so U dot V is at most half of each norm squared. That bound is weak, but one trick makes it sharp: shrink both vectors to length one first. Then the bound is one, and scaling back up gives U dot V at most the norm of U times the norm of V.",
    why: 'Sets up the identity and the shrink-to-a-unit trick that Cauchy–Schwarz reuses later.',
    svg: () => {
      const M = plane(760, 330, 120);
      return fm(40, 110, '(U − V) · (U − V) = U·U − 2U·V + V·V', { s: 18 }) +
        frag(1, fm(40, 170, '‖U − V‖² = ‖U‖² + ‖V‖² − 2U · V', { s: 20, c: 'c' })) +
        frag(2, fm(40, 240, 'U · V ≤ (1/2)‖U‖² + (1/2)‖V‖²', { s: 20 }) + cap(40, 268, 'because ‖U − V‖² ≥ 0')) +
        `<circle cx="760" cy="330" r="120" fill="none" stroke="#5fd3e0" stroke-width="1.5" stroke-dasharray="5 5"/>` +
        frag(3, vec(M, [0, 0], [1.6, 0.6], 'b', { op: 0.35, l: 'U', lo: [6, 0] }) + vec(M, [0, 0], [0.5, 1.7], 'b', { op: 0.35, l: 'V', lo: [6, 0] }) +
          vec(M, [0, 0], [0.936, 0.351], 'c', { l: 'U/‖U‖', lo: [-10, 30], ls: 14 }) + vec(M, [0, 0], [0.282, 0.959], 'c', { l: 'V/‖V‖', lo: [-90, 0], ls: 14 }) +
          fm(40, 320, 'unit vectors:  U · V ≤ 1/2 + 1/2 = 1', { s: 18 })) +
        frag(4, box(30, 360, 470, 64, 'c', { fo: 0.08 }) + fm(50, 402, 'U · V ≤ ‖U‖ ‖V‖', { s: 26, c: 'c' }) + cap(320, 400, 'scale back up')) +
        cap(40, 480, 'Shrink to a Unit: a weak bound, made sharp');
    } });

  /* ============ S4 · What the dot product measures ============ */
  const M15 = plane(330, 300, 70);
  const ROT = 0.5, rot = (x, y) => [x * Math.cos(ROT) - y * Math.sin(ROT), x * Math.sin(ROT) + y * Math.cos(ROT)];
  add({ s: 4, d: 35, ti: 'Turning the axes changes nothing', b: 'S4.1',
    tech: 'U and V on a plain grid. A second pair of perpendicular axes x′, y′ (dashed) rotates in about the origin. Distances to 0 are marked teal and do not change. Right: the S3 identity written once for each coordinate system; its three norm terms light teal ("same in both"), forcing the fourth, 2U · V, to match too.',
    mo: ['U and V in the usual axes.', 'New perpendicular axes x′, y′ turn in.', 'Distance to the origin doesn\'t care: x′² + y′² = x² + y².', 'The identity holds in both systems; three of its terms are lengths, the same in both.', 'So the fourth, U · V, is the same too.'],
    vo: "Turn the axes to any other perpendicular pair. The coordinates of every point change, but its distance to the origin doesn't. Now look at our identity. It holds in both coordinate systems, and three of its four terms are lengths, which don't change. So the fourth one, the dot product, can't change either. The dot product was defined with coordinates, but it doesn't depend on them. That's a hint it's measuring something real.",
    why: 'Coordinate-independence is the clue that the dot product has a geometric meaning.',
    svg: () => grid(M15, -3.5, 3.5, -3, 3) + vec(M15, [0, 0], [2.4, 0.8], 'b', { l: 'U' }) + vec(M15, [0, 0], [0.6, 2.2], 'b', { l: 'V' }) +
      frag(1, seg(M15, rot(-3.4, 0), rot(3.4, 0), 'p', { dash: 1, sw: 1.5 }) + seg(M15, rot(0, -2.9), rot(0, 2.9), 'p', { dash: 1, sw: 1.5 }) +
        t(M15(...rot(3.4, 0))[0] + 4, M15(...rot(3.4, 0))[1], 'x′', { s: 16, c: 'p', it: 1 }) + t(M15(...rot(0, 2.9))[0] - 22, M15(...rot(0, 2.9))[1], 'y′', { s: 16, c: 'p', it: 1 })) +
      frag(2, fm(620, 110, "x′² + y′² = x² + y²", { s: 20, c: 'c' }) + cap(620, 138, 'distance to 0 doesn\'t change')) +
      frag(3, fm(620, 200, '{c|‖U − V‖²} = {c|‖U‖²} + {c|‖V‖²} − 2U·V', { s: 16 }) +
        cap(620, 238, 'lengths: the same in any axes', { c: 'c' })) +
      frag(4, fm(620, 300, '⇒ U · V is the same too', { s: 20, c: 'g' })) });

  const M16 = plane(170, 330, 75);
  add({ s: 4, d: 40, ti: 'The angle', b: 'S4.2',
    tech: 'The x′ axis lands along U. U becomes (‖U‖, 0); V becomes (‖V‖cos θ, ‖V‖sin θ) with a teal angle arc θ. The dot product line computes to ‖U‖‖V‖cos θ and boxes. Then θ opens to π/2 with a right-angle mark (dot product 0). Last: the Law of Cosines on a small triangle.',
    mo: ['Turn the axes so x′ runs along U.', 'U = (‖U‖, 0) and V = (‖V‖cos θ, ‖V‖sin θ).', 'U · V = ‖U‖ ‖V‖ cos θ.', 'Orthogonal: the dot product is 0 exactly when θ = π/2.', 'The Law of Cosines falls out: c² = a² + b² − 2ab cos θ.'],
    vo: "So choose the axes that make it easy: turn them until the new x axis runs along U. Then U is just its length, zero, and V is its length times cosine theta, its length times sine theta, where theta is the angle between them. Their dot product is the norm of U times the norm of V times cosine theta. When the angle is a right angle, the cosine is zero, so perpendicular vectors are exactly the ones whose dot product is zero. We call them orthogonal. And put this into our identity, and out comes the Law of Cosines.",
    why: 'The geometric meaning of the dot product, and the test for perpendicularity.',
    svg: () => {
      const th = 0.9;
      return seg(M16, [-0.5, 0], [4.2, 0], 'p', { dash: 1, sw: 1.5 }) + t(M16(4.2, 0)[0] + 6, M16(4.2, 0)[1] + 5, 'x′', { s: 16, c: 'p', it: 1 }) +
        vec(M16, [0, 0], [3.2, 0], 'b', { l: 'U', lo: [4, -10] }) + vec(M16, [0, 0], [2.3 * Math.cos(th), 2.3 * Math.sin(th)], 'b', { l: 'V', lo: [6, -4] }) +
        arc(M16, [0, 0], 0, th, 44, 'c', { l: 'θ' }) +
        frag(1, fm(520, 100, 'U = (‖U‖, 0)', { s: 20 }) + fm(520, 135, 'V = (‖V‖ cos θ, ‖V‖ sin θ)', { s: 20 })) +
        frag(2, box(510, 160, 460, 60, 'c', { fo: 0.1 }) + fm(530, 200, 'U · V = ‖U‖ ‖V‖ cos θ', { s: 26, c: 'c' })) +
        frag(3, fm(520, 270, 'θ = π/2  ⇔  U · V = 0', { s: 20 }) + t(520, 300, 'orthogonal', { s: 18, c: 'c', w: 700 }) +
          vec(M16, [0, 0], [0, 2], 'c', { dash: 1, op: 0.7 }) + rmark(M16, [0, 0], [1, 0], [0, 1], 14)) +
        frag(4, `<polygon points="600,470 900,470 690,360" fill="#5fd3e0" fill-opacity=".06" stroke="#9aa3b5" stroke-width="1.5"/>` +
          t(750, 492, 'a', { s: 17, c: 'a' }) + t(630, 408, 'b', { s: 17, c: 'a' }) + t(808, 408, 'c', { s: 17, c: 'a' }) + `<path d="M626 470 A26 26 0 0 0 614 448" fill="none" stroke="#5fd3e0" stroke-width="2"/>` +
          fm(520, 530, 'Law of Cosines:  c² = a² + b² − 2ab cos θ', { s: 17 }));
    } });

  const M17 = plane(250, 410, 70);
  add({ s: 4, d: 25, ti: 'Pause: the angle between (1, 2) and (3, 1)', b: 'S4.3',
    tech: PAUSE + ' Both arrows drawn with a "?" on the arc between them. After the pause, the three numbers type in (dot 5, norms √5 and √10), cos θ = 1/√2 boxes, and the arc gets 45°.',
    mo: ['The two vectors, and a question mark on the angle between them.', 'Your turn. The ring counts 4, 3, 2, 1.', 'U · V = 5, ‖U‖ = √5, ‖V‖ = √10.', 'cos θ = 5/√50 = 1/√2, so θ = 45°.'],
    vo: "Your turn: what's the angle between one, two and three, one? [4 s] The dot product is five. The norms are root five and root ten. So cosine theta is five over root fifty, which is one over root two, and the angle is forty-five degrees.",
    why: 'Practises the formula on numbers the viewer can check by eye.',
    svg: () => {
      const a1 = Math.atan2(1, 3), a2 = Math.atan2(2, 1);
      return grid(M17, -0.5, 3.6, -0.5, 2.6) + vec(M17, [0, 0], [1, 2], 'b', { l: '(1, 2)' }) + vec(M17, [0, 0], [3, 1], 'b', { l: '(3, 1)' }) +
        fragOut(3, arc(M17, [0, 0], a1, a2, 60, 'c', { l: '?' })) +
        pause(1, 'Your turn.', 930, 62) +
        frag(3, arc(M17, [0, 0], a1, a2, 60, 'c', { l: '45°' })) +
        frag(2, fm(560, 200, 'U · V = 3 + 2 = 5', { s: 20 }) + fm(560, 235, '‖U‖ = √5,  ‖V‖ = √10', { s: 20 })) +
        frag(3, box(550, 260, 420, 60, 'c', { fo: 0.1 }) + fm(566, 298, 'cos θ = 5/√50 = 1/√2', { s: 22, c: 'c' }) + fm(560, 360, 'θ = 45°', { s: 26, c: 'g' }) + check(700, 362));
    } });

  /* ============ S5 · Functions of two vectors ============ */
  add({ s: 5, d: 55, ti: 'Bilinear: linear in each slot', b: 'S5.1',
    tech: 'A two-slot Linear Machine (two input notches, U and V). A lock icon on one slot at a time shows "hold this one fixed; linear in the other". u₁v₁ is checked (one line). The result card lists all bilinear functions as four products. Then two example cards side by side: the dot product (symmetric, swap arrows give the same value) and u₁v₂ − u₂v₁ (antisymmetric: E₁, E₂ gives 1; swapped gives −1, shown red).',
    mo: ['A machine with two inputs. Bilinear: fix either input, and it is linear in the other.', 'u₁v₁ is bilinear: b(U, V + W) = u₁(v₁ + w₁) = b(U, V) + b(U, W).', 'Every bilinear function is e u₁v₁ + f u₁v₂ + g u₂v₁ + h u₂v₂.', 'The dot product: symmetric. Swap the inputs, same answer.', 'u₁v₂ − u₂v₁: antisymmetric. (E₁, E₂) gives 1; (E₂, E₁) gives −1.'],
    vo: "Some functions take two vectors. Call one bilinear if, holding either input fixed, it's linear in the other. U one times v one is an example. And just as before, linearity pins them all down: every bilinear function is a combination of the four products u i times v j. The dot product is one, and it's symmetric: swap the inputs and nothing changes. Here's another: u one v two minus u two v one. Swap the inputs, and it flips sign. On E one, E two it gives one; on E two, E one, minus one. This kind notices which vector came first.",
    why: 'Bilinear functions extend the Linear Machine idea to two inputs, and show that order can matter.',
    svg: () => machine(120, 80, { two: 1, l: 'b', it: 1, ls: 36 }) + fm(50, 110, 'U', { s: 18, c: 'b' }) + fm(50, 150, 'V', { s: 18, c: 'b' }) +
      t(320, 112, 'fix either input:', { s: 16, c: 'd' }) + t(320, 138, 'linear in the other', { s: 18, c: 'v', w: 700 }) +
      frag(1, fm(560, 112, 'b(U, V) = u₁v₁', { s: 18 }) + fm(560, 142, 'b(U, V + W) = u₁(v₁ + w₁)', { s: 16 }) + fm(560, 166, '          = b(U, V) + b(U, W)', { s: 16 }) + check(900, 166)) +
      frag(2, result(40, 210, 920, 'b(U, V) = e u₁v₁ + f u₁v₂ + g u₂v₁ + h u₂v₂', { c: 'v', s: 20, label: 'every bilinear function' })) +
      frag(3, box(40, 320, 440, 170, 'c', { fo: 0.06 }) + t(56, 348, 'the dot product', { s: 16, c: 'c', w: 700 }) + fm(56, 384, 'u₁v₁ + u₂v₂', { s: 20 }) +
        fm(56, 424, 'b(U, V) = b(V, U)', { s: 18 }) + t(56, 462, 'symmetric: order doesn\'t matter', { s: 15, c: 'd' })) +
      frag(4, box(520, 320, 440, 170, 'v', { fo: 0.06 }) + t(536, 348, 'another one', { s: 16, c: 'v', w: 700 }) + fm(536, 384, 'u₁v₂ − u₂v₁', { s: 20 }) +
        fm(536, 424, 'b(E₁, E₂) = 1', { s: 18 }) + fm(740, 424, 'b(E₂, E₁) = −1', { s: 18, c: 'r' }) + t(536, 462, 'antisymmetric: a swap flips the sign', { s: 15, c: 'd' })) });

  /* ============ S6 · n dimensions ============ */
  const I19 = iso(190, 330, 46);
  add({ s: 6, d: 40, ti: 'Longer lists', b: 'S6.1',
    tech: 'List, Point, Arrow in ℝ³ (oblique axes, an arrow to (2, 3, 2) with dashed guides), then the same idea in ℝ⁵, where the picture fades and only the list remains. The ℝ⁵ demo adds column by column. Last line: k-dimensional planes and hyperplanes, as formulas only.',
    mo: ['ℝ³: (2, 3, 2) as a list, a point, an arrow.', 'ℝⁿ: lists of n numbers; add and scale entry by entry. Past three, the picture fades.', 'In ℝ⁵: 2U + 3V, column by column.', '= (12, 35, 12, 21, −7).', 'k-dimensional planes, and hyperplanes (k = n − 1).'],
    vo: "Nothing stops at two. A list of three numbers is a point or an arrow in space. A list of n numbers is a vector in R n, and we add and scale entry by entry, exactly as before. Past three, there's no picture, but the algebra doesn't notice. Two of this five-number vector plus three of that one is twelve, thirty-five, twelve, twenty-one, minus seven. Combinations of k independent vectors, added to a starting point, make a k-dimensional plane, and when k is one less than n, we call it a hyperplane.",
    why: 'The move from pictures to lists, made explicit.',
    svg: () => axes3(I19, [3.5, 4, 3.4]) + seg3(I19, [2, 3, 0], [2, 3, 2], 'd', { dash: 1, sw: 1.2 }) + seg3(I19, [0, 0, 0], [2, 3, 0], 'd', { dash: 1, sw: 1.2 }) + vec3(I19, [0, 0, 0], [2, 3, 2], 'b', { l: '(2, 3, 2)' }) +
      cells(60, 90, ['2', '3', '2']) + t(220, 117, 'ℝ³', { s: 22, w: 800 }) +
      frag(1, t(480, 117, 'ℝⁿ', { s: 26, w: 800 }) + t(530, 117, 'lists of n numbers; no picture past three', { s: 16, c: 'd' })) +
      frag(2, t(480, 177, '2U', { s: 18, c: 'a', w: 700, m: 1 }) + cells(540, 155, ['3', '7', '6', '9', '4'], { w: 50, h: 36, s: 16 }) +
        t(480, 223, '3V', { s: 18, c: 'a', w: 700, m: 1 }) + cells(540, 201, ['2', '7', '0', '1', '−5'], { w: 50, h: 36, s: 16 })) +
      frag(3, line(540, 248, 806, 248, 'p') + cells(540, 256, ['12', '35', '12', '21', '−7'], { w: 50, h: 36, s: 16, c: 'g' })) +
      frag(4, fm(480, 360, 'U + t₁U₁ + … + tₖUₖ', { s: 20 }) + t(480, 390, 'a k-dimensional plane through U', { s: 16, c: 'd' }) + t(480, 420, 'k = n − 1: a hyperplane', { s: 16, c: 'd' })) });

  add({ s: 6, d: 50, ti: 'Too many vectors must depend', b: 'S6.2',
    tech: 'Result card first. Then the induction step, shown on three vectors in ℝ² as number cells: U₃ = (2, 2) has a nonzero last component; subtracting multiples of it clears the last cell of U₁ and U₂ (each drops to 0 with a click). Dropping the zeros leaves −1 and 2 in ℝ¹, which are dependent: 2(−1) + 1(2) = 0. Undoing the clearing gives 2U₁ + U₂ − 2.5U₃ = 0, checked.',
    mo: ['Result: any n + 1 vectors in ℝⁿ are dependent.', 'By induction. Example: three vectors in ℝ². U₃ has a nonzero last component.', 'Clear the last component of the others: U₁ − U₃ and U₂ − ½U₃.', 'What\'s left is two numbers in ℝ¹, and they are dependent: 2(−1) + 1(2) = 0.', 'Undo the clearing: 2U₁ + U₂ − 2.5U₃ = 0.'],
    vo: "Here's a fact that does a lot of work: in R n, any n plus one vectors are dependent. The proof goes by induction, clearing one component at a time. Take three vectors in R two. One of them has a nonzero last component, so subtract multiples of it to clear the last component of the others. Drop the zeros, and you have two numbers in R one, and any two numbers are dependent. Undo the clearing, and you have a dependence among the originals.",
    why: 'The counting fact behind coordinates; proved with the same clearing move as before.',
    svg: () => result(40, 70, 520, 'any n + 1 vectors in ℝⁿ are dependent', { s: 20 }) +
      frag(1, t(60, 200, 'U₁', { s: 18, c: 'b', w: 800 }) + cells(110, 176, ['1', '2']) + t(60, 250, 'U₂', { s: 18, c: 'b', w: 800 }) + cells(110, 226, ['3', '1']) +
        t(60, 300, 'U₃', { s: 18, c: 'b', w: 800 }) + cells(110, 276, ['2', '2'], { hi: { 1: 'a' } })) +
      frag(2, fm(230, 200, '− U₃', { s: 17, c: 'a' }) + cells(330, 176, ['−1', '0'], { hi: { 1: 'a' } }) + fm(230, 250, '− U₃/2', { s: 17, c: 'a' }) + cells(330, 226, ['2', '0'], { hi: { 1: 'a' } })) +
      frag(3, box(470, 170, 130, 110, 's', { fo: 0.05 }) + t(484, 192, 'in ℝ¹', { s: 13, c: 'd' }) + cells(490, 202, ['−1', '2'], { w: 44, h: 34, s: 16 }) + fm(484, 262, '2(−1)+1(2)=0', { s: 13, c: 'g' })) +
      frag(4, box(40, 350, 600, 70, 'g', { fo: 0.06 }) + fm(60, 393, '2(U₁ − U₃) + (U₂ − U₃/2) = 2U₁ + U₂ − 2.5U₃ = 0', { s: 17 }) + check(615, 394) +
        cap(40, 450, 'check: 2(1, 2) + (3, 1) − 2.5(2, 2) = (0, 0)')) });

  const I21a = iso(240, 400, 60), I21b = iso(700, 400, 60);
  add({ s: 6, d: 25, ti: 'Three in a plane, or not', b: 'S6.2',
    tech: 'Two 3-D panels. Left: three vectors all lying in the xy-plane (a red translucent patch shows the plane): dependent. Right: the third vector lifts out of the plane: independent (blue). Under them, the four-in-ℝ³ demo: 2E₁ + 4E₂ + 3E₃ − (2, 4, 3) = 0.',
    mo: ['Three vectors in one plane: dependent.', 'Lift one out of the plane: independent.', 'Four vectors in ℝ³ always depend: 2E₁ + 4E₂ + 3E₃ − (2, 4, 3) = 0.'],
    vo: "In space you can see it. Three vectors lying in one plane are dependent. Lift one of them out, and they're independent. And any four vectors in R three are dependent, like the three unit vectors and two, four, three.",
    why: 'A picture for the counting fact, where pictures still exist.',
    svg: () => axes3(I21a, [2.6, 3, 2.6]) + poly3(I21a, [[2.4, -0.4, 0], [2.4, 2.6, 0], [-0.4, 2.6, 0], [-0.4, -0.4, 0]], 'r', { fo: 0.08, dash: 1 }) +
      vec3(I21a, [0, 0, 0], [2, 0, 0], 'r') + vec3(I21a, [0, 0, 0], [0, 2, 0], 'r') + vec3(I21a, [0, 0, 0], [1.6, 1.8, 0], 'r') +
      t(240, 480, 'in one plane: dependent', { a: 'middle', s: 17, c: 'r', w: 700 }) +
      frag(1, axes3(I21b, [2.6, 3, 2.6]) + vec3(I21b, [0, 0, 0], [2, 0, 0], 'b') + vec3(I21b, [0, 0, 0], [0, 2, 0], 'b') + vec3(I21b, [0, 0, 0], [0.4, 0.6, 2], 'b') +
        t(700, 480, 'one lifted out: independent', { a: 'middle', s: 17, c: 'b', w: 700 })) +
      frag(2, fm(500, 535, '2E₁ + 4E₂ + 3E₃ − (2, 4, 3) = 0', { a: 'middle', s: 18, c: 'a' })) });

  add({ s: 6, d: 40, ti: 'n independent vectors are coordinates', b: 'S6.3',
    tech: 'Result card, then its two-line proof (from the counting fact). Then the Linear Machine, fed E₁ … Eₙ, outputs c₁ … cₙ and gives the n-dimensional formula. Last, the bilinear version: combinations of the n² products uⱼvₖ (a small n × n grid of products for n = 3).',
    mo: ['Result: n independent vectors in ℝⁿ reach every X, in exactly one way.', 'Why: X plus the n vectors are n + 1 vectors, so dependent; X\'s coefficient can\'t be 0, so divide by it.', 'Linear functions on ℝⁿ: feed the machine E₁, …, Eₙ.', 'ℓ(U) = c₁u₁ + … + cₙuₙ.', 'Bilinear functions on ℝⁿ: combinations of the products uⱼvₖ.'],
    vo: "That fact gives us coordinates. If n vectors in R n are independent, every vector X is a combination of them, in exactly one way. Why? X and the n vectors make n plus one vectors, so they're dependent, and X's coefficient can't be zero, so divide by it. And linear functions work just as in the plane: feed one the n unit vectors, and it's c one u one plus and so on up to c n u n. Bilinear functions are combinations of the products u j v k.",
    why: 'Coordinates and linear functions in any dimension, from the same two moves.',
    svg: () => result(40, 70, 600, 'n independent vectors in ℝⁿ reach every X,\nin exactly one way', { s: 19 }) +
      frag(1, fm(40, 190, 'a₀X + a₁U₁ + … + aₙUₙ = 0,  a₀ ≠ 0', { s: 17 }) + fm(40, 220, '⇒ X = −(a₁/a₀)U₁ − … − (aₙ/a₀)Uₙ', { s: 17 })) +
      frag(2, machine(110, 270, { l: 'ℓ', it: 1, ls: 34, w: 130, h: 86 }) + fm(40, 300, 'Eⱼ', { s: 18, c: 'b' }) + fm(280, 318, 'cⱼ', { s: 20, c: 'a' })) +
      frag(3, fm(340, 318, 'ℓ(U) = c₁u₁ + c₂u₂ + … + cₙuₙ', { s: 20, c: 'v' })) +
      frag(4, t(40, 410, 'bilinear on ℝ³: combinations of', { s: 16, c: 'd' }) +
        ['u₁v₁', 'u₁v₂', 'u₁v₃', 'u₂v₁', 'u₂v₂', 'u₂v₃', 'u₃v₁', 'u₃v₂', 'u₃v₃'].map((p, i) => fm(300 + (i % 3) * 90, 410 + Math.floor(i / 3) * 30, p, { s: 16, c: 'v' })).join('')) });

  /* ============ S7 · Measuring in n dimensions ============ */
  add({ s: 7, d: 30, ti: 'Norm and dot product, in n dimensions', b: 'S7.1',
    tech: 'The two-dimensional formulas from S3 slide in and stretch to n terms (the "+ … +" grows in the middle). The identity reappears unchanged with a "same derivation" tag. ℓ(U) = C · U closes the frame.',
    mo: ['‖U‖ = √(u₁² + … + uₙ²).', 'U · V = u₁v₁ + … + uₙvₙ.', 'The identity carries over word for word: it only used distributing and commuting.', 'And every linear function is ℓ(U) = C · U.'],
    vo: "Length and dot product extend the obvious way: the norm is the square root of the sum of the squares, and the dot product adds up the products of matching entries. Our identity only used distributing and commuting, so it carries over word for word. And every linear function on R n is a dot product with some fixed vector.",
    why: 'Sets up the n-dimensional tools before the inequality that makes angles possible.',
    svg: () => fm(500, 120, '‖U‖ = √(u₁² + u₂² + … + uₙ²)', { a: 'middle', s: 28, c: 'c' }) +
      frag(1, fm(500, 190, 'U · V = u₁v₁ + u₂v₂ + … + uₙvₙ', { a: 'middle', s: 28, c: 'c' })) +
      frag(2, fm(500, 280, '‖U − V‖² = ‖U‖² + ‖V‖² − 2U · V', { a: 'middle', s: 24 }) + t(500, 314, 'the same derivation: distribute, commute', { a: 'middle', s: 16, c: 'd' })) +
      frag(3, fm(500, 400, 'ℓ(U) = C · U', { a: 'middle', s: 28, c: 'v' })) });

  const M24 = plane(640, 420, 150);
  add({ s: 7, d: 50, ti: 'Cauchy–Schwarz', b: 'S7.2',
    tech: 'Statement boxed teal. Two quick ℝ³ checks. Then the proof drawn in a plane: U a unit vector along the axis, V above it; its part along U, (U · V)U, is a dashed teal arrow; what\'s left, V − (U · V)U, is a red arrow perpendicular to U. The algebra types beside it; Shrink to a Unit finishes. Equality caption last.',
    mo: ['|U · V| ≤ ‖U‖ ‖V‖, in any dimension.', 'Check: (1, 1, 0) · (0, 1, 1) = 1 and (1, −1, 0) · (0, 1, 1) = −1; both at most √2 · √2 = 2.', 'For a unit U: take away V\'s part along U. What\'s left has a length, squared, ≥ 0.', 'Expanding: 0 ≤ ‖V‖² − (U · V)², so |U · V| ≤ ‖V‖.', 'Shrink to a Unit handles any U. Equality only when one is a multiple of the other.'],
    vo: "In any dimension, the absolute value of U dot V is at most the norm of U times the norm of V. That's the Cauchy–Schwarz inequality. Try it: these two dot products are one and minus one, and both norms are root two. The proof is a picture. Take U of length one, and take away from V its part along U. What's left has some length, and a length squared can't be negative. Expand it, and you get U dot V squared at most the norm of V squared. Shrinking any U to length one does the rest. Equality only happens when one vector is a multiple of the other.",
    why: 'The inequality that lets angles exist in n dimensions; proved with a picture that lives in a plane.',
    svg: () => box(30, 60, 470, 64, 'c', { fo: 0.1 }) + fm(50, 104, '|U · V| ≤ ‖U‖ ‖V‖', { s: 30, c: 'c' }) +
      frag(1, fm(40, 170, '(1, 1, 0) · (0, 1, 1) = 1', { s: 16 }) + fm(40, 198, '(1, −1, 0) · (0, 1, 1) = −1', { s: 16 }) + fm(40, 226, '‖U‖ ‖V‖ = √2 · √2 = 2', { s: 16, c: 'c' }) + check(330, 226)) +
      frag(2, vec(M24, [0, 0], [1, 0], 'b', { l: 'U (unit)', lo: [-30, 26] }) + vec(M24, [0, 0], [1.6, 1.8], 'b', { l: 'V' }) +
        vec(M24, [0, 0], [1.6, 0], 'c', { dash: 1, sw: 2.5, l: '(U · V)U', lo: [-20, 44], ls: 14 }) + vec(M24, [1.6, 0], [1.6, 1.8], 'r', { l: 'V − (U · V)U', lo: [10, 60], ls: 14 }) +
        rmark(M24, [1.6, 0], [-1, 0], [0, 1], 12)) +
      frag(3, fm(40, 300, '0 ≤ ‖V − (U · V)U‖²', { s: 18 }) + fm(40, 330, '  = ‖V‖² − (U · V)²', { s: 18 }) + fm(40, 360, '⇒ |U · V| ≤ ‖V‖', { s: 18, c: 'c' })) +
      frag(4, cap(40, 410, 'any U: shrink it to U/‖U‖ first') + cap(40, 440, 'equality only when one is a multiple of the other')) });

  const M25 = plane(560, 430, 50);
  add({ s: 7, d: 25, ti: 'The triangle inequality', b: 'S7.3',
    tech: 'A triangle of arrows: U, then V from its tip, and U + V straight across (green). The direct side is never longer than the detour; the two-line proof (from the identity with V replaced by −V, then Cauchy–Schwarz) types in beside it.',
    mo: ['U, then V: the detour. U + V: the direct route.', '‖U + V‖² = ‖U‖² + ‖V‖² + 2U · V.', '≤ ‖U‖² + ‖V‖² + 2‖U‖‖V‖ = (‖U‖ + ‖V‖)², by Cauchy–Schwarz.', 'So ‖U + V‖ ≤ ‖U‖ + ‖V‖.'],
    vo: "One consequence: the triangle inequality. Going straight from start to finish is never longer than the detour. Expand the norm of U plus V squared, use Cauchy–Schwarz on the middle term, and it's at most the square of the norm of U plus the norm of V.",
    why: 'Cauchy–Schwarz earns its keep at once.',
    svg: () => vec(M25, [0, 0], [4, 1.5], 'b', { l: 'U', lo: [-30, 26] }) + vec(M25, [4, 1.5], [5.5, 5], 'b', { l: 'V', lo: [8, 20] }) +
      frag(1, fm(40, 120, '‖U + V‖² = ‖U‖² + ‖V‖² + 2U · V', { s: 18 })) +
      frag(2, fm(40, 160, '        ≤ ‖U‖² + ‖V‖² + 2‖U‖‖V‖', { s: 18 }) + fm(40, 190, '        = (‖U‖ + ‖V‖)²', { s: 18 }) + cap(40, 218, 'by Cauchy–Schwarz', { c: 'c' })) +
      frag(3, vec(M25, [0, 0], [5.5, 5], 'g', { l: 'U + V', lo: [-200, 110] }) + box(30, 260, 400, 60, 'g', { fo: 0.08 }) + fm(50, 300, '‖U + V‖ ≤ ‖U‖ + ‖V‖', { s: 24, c: 'g' })) });

  add({ s: 7, d: 40, ti: 'The dot product defines the angle', b: 'S7.3',
    tech: 'A "reversal" arrow: in the plane, angle ⇒ dot product; in ℝⁿ, dot product ⇒ angle (the arrow flips direction with a whoosh). The defining formula boxes, with Cauchy–Schwarz shown as the bracket that keeps it in [−1, 1]. Then the cold-open lists return; their dot product sums to 0 column by column, and the teal 90° stamp lands again. Last: the Law of Cosines in ℝⁿ.',
    mo: ['In the plane: we measured the angle and found the dot product.', 'In ℝⁿ, turn it around: the dot product defines the angle.', 'Cauchy–Schwarz keeps that number between −1 and 1, so the definition is legal.', 'The two lists: 1 + 1 − 1 − 1 = 0, so cos θ = 0.', 'θ = 90°.', 'And the Law of Cosines holds in ℝⁿ.'],
    vo: "In the plane, we measured an angle and found the dot product. In n dimensions there's no protractor, so we turn it around: the dot product defines the angle. Cosine theta is U dot V over the product of the norms. Cauchy–Schwarz is exactly what keeps that number between minus one and one, so there's always an angle that fits. Now the two lists from the start: their dot product is one plus one minus one minus one, zero. So the angle between them is ninety degrees, exactly. And the Law of Cosines still holds.",
    why: 'Pays off the cold open: the angle in four dimensions is a definition, made legal by Cauchy–Schwarz.',
    svg: () => t(60, 90, 'in the plane', { s: 16, c: 'd' }) + t(60, 120, 'angle', { s: 22, w: 700 }) + arr(140, 114, 220, 114, 'p') + t(232, 120, 'dot product', { s: 22, c: 'c', w: 700 }) +
      frag(1, t(520, 90, 'in ℝⁿ', { s: 16, c: 'd' }) + t(520, 120, 'dot product', { s: 22, c: 'c', w: 700 }) + arr(660, 114, 740, 114, 'a') + t(752, 120, 'angle', { s: 22, w: 700 })) +
      frag(2, box(40, 150, 600, 70, 'c', { fo: 0.1 }) + fm(60, 195, 'cos θ = U · V / (‖U‖ ‖V‖)', { s: 24, c: 'c' }) + t(660, 182, 'between −1 and 1,', { s: 15, c: 'd' }) + t(660, 205, 'by Cauchy–Schwarz', { s: 15, c: 'c' })) +
      frag(3, cells(60, 250, ['1', '1', '1', '1'], { w: 50, h: 38 }) + cells(60, 294, ['1', '1', '−1', '−1'], { w: 50, h: 38 }) + line(60, 340, 256, 340, 'p') +
        cells(60, 346, ['1', '1', '−1', '−1'], { w: 50, h: 38, c: 'c' }) + fm(280, 372, 'sum = 0', { s: 20, c: 'c' })) +
      frag(4, stamp(500, 330, '90°', 'c', { s: 34 })) +
      frag(5, `<polygon points="650,470 920,470 720,380" fill="#5fd3e0" fill-opacity=".06" stroke="#9aa3b5" stroke-width="1.5"/>` + t(645, 490, '0', { s: 14, c: 'd' }) +
        t(920, 490, 'U', { s: 15, c: 'b', w: 700 }) + t(712, 372, 'V', { s: 15, c: 'b', w: 700 }) + fm(40, 470, '‖U − V‖² = ‖U‖² + ‖V‖² − 2‖U‖‖V‖ cos θ', { s: 17 })) });

  /* ============ S8 · Orthonormal sets ============ */
  add({ s: 8, d: 30, ti: 'Orthonormal sets', b: 'S8.1',
    tech: 'Definition (two conditions) types in. The standard basis gets a ✓. Then the four Q-vectors as a 4 × 4 grid of cells; Q₂ and Q₃ highlight and multiply column by column to 0; each row\'s norm 2 appears; then ½ scales every row to give V₁ … V₄.',
    mo: ['Orthonormal: pairwise orthogonal, and each of norm 1.', 'The standard basis E₁, …, Eₙ is one.', 'In ℝ⁴: Q₁ … Q₄. Q₂ · Q₃ = 1 − 1 − 1 + 1 = 0, and every pair is like that.', 'Each has norm √4 = 2, so Vⱼ = ½Qⱼ are an orthonormal set.'],
    vo: "A list of vectors is orthonormal if every pair is perpendicular and every vector has length one. The unit vectors are one example. Here's another in R four. Q two dot Q three is one minus one minus one plus one, zero, and every pair works out the same way. Each has length two, so halving them gives an orthonormal set. And the first two are our pair from the start.",
    why: 'Orthonormal sets are the best coordinate systems; this one is concrete and checkable.',
    svg: () => fm(40, 90, 'Vⱼ · Vₖ = 0  (j ≠ k)', { s: 20, c: 'c' }) + fm(380, 90, '‖Vⱼ‖ = 1', { s: 20, c: 'c' }) +
      frag(1, fm(600, 90, 'E₁, …, Eₙ', { s: 20, c: 'b' }) + check(740, 92)) +
      frag(2, ['Q₁', 'Q₂', 'Q₃', 'Q₄'].map((q, i) => t(60, 172 + i * 50, q, { s: 18, c: 'b', w: 800 }) +
        cells(110, 148 + i * 50, [['1', '1', '1', '1'], ['1', '1', '−1', '−1'], ['1', '−1', '1', '−1'], ['−1', '1', '1', '−1']][i], { w: 50, h: 40, hi: i === 1 || i === 2 ? { 0: 'c', 1: 'c', 2: 'c', 3: 'c' } : null })).join('') +
        fm(340, 222, 'Q₂ · Q₃ = 1 − 1 − 1 + 1 = 0', { s: 17, c: 'c' })) +
      frag(3, fm(340, 300, '‖Qⱼ‖ = √(1 + 1 + 1 + 1) = 2', { s: 17 }) +
        box(330, 330, 420, 50, 'g', { fo: 0.08 }) + fm(346, 362, 'Vⱼ = Qⱼ/2: orthonormal', { s: 19, c: 'g' })) });

  const I28 = iso(560, 380, 70);
  add({ s: 8, d: 25, ti: 'There are always more', b: 'S8.2',
    tech: 'Result card (proof caption only). Then the build, in 3-D: V₁, then V₂ perpendicular to it (right-angle mark), then V₃ perpendicular to both; each shrinks onto length 1 (Shrink to a Unit) with a teal tick.',
    mo: ['Fewer than n vectors in ℝⁿ always have a nonzero vector perpendicular to all of them.', 'Build a set: start with any unit V₁.', 'Find V₂ ⟂ V₁.', 'Find V₃ ⟂ both, and so on; shrink each to length 1.'],
    vo: "There are lots of orthonormal sets, because of one more fact: fewer than n vectors in R n always have a nonzero vector perpendicular to all of them. So start with any unit vector. Find one perpendicular to it. Find one perpendicular to both. Keep going, shrink each to length one, and you've built an orthonormal set.",
    why: 'Shows orthonormal sets are plentiful, not special.',
    svg: () => result(40, 70, 440, 'fewer than n vectors in ℝⁿ always have\na nonzero vector perpendicular to all', { s: 17 }) + cap(40, 180, 'proved by clearing components, one equation at a time') +
      axes3(I28, [2.4, 2.6, 2.6]) +
      frag(1, vec3(I28, [0, 0, 0], [0, 1.6, 0.8], 'b', { l: 'V₁' })) +
      frag(2, vec3(I28, [0, 0, 0], [0, -0.8, 1.6], 'b', { l: 'V₂', lo: [-30, -8] })) +
      frag(3, vec3(I28, [0, 0, 0], [1.8, 0, 0], 'b', { l: 'V₃', lo: [-34, 4] }) + t(560, 520, 'each pair perpendicular; each shrunk to length 1', { a: 'middle', s: 15, c: 'c' })) });

  add({ s: 8, d: 35, ti: 'Coordinates for free', b: 'S8.3',
    tech: 'Two lines of proof (dot a relation with Vᵢ; only cᵢ survives). Then the formula. The demo: X = (1, 2, 3, 4) dotted with V₁ … V₄, each result ticking into an amber coefficient cell (5, −2, −1, 0); the combination is rebuilt and checked.',
    mo: ['Orthonormal ⇒ independent: dot c₁V₁ + … + cₘVₘ = 0 with Vᵢ, and only cᵢ survives.', 'Every X = (V₁ · X)V₁ + … + (Vₙ · X)Vₙ.', 'Demo: X = (1, 2, 3, 4). The four dot products: 5, −2, −1, 0.', 'X = 5V₁ − 2V₂ − V₃.'],
    vo: "Orthonormal vectors are automatically independent: dot a relation with any one of them, and only its own coefficient survives. And that same trick finds coordinates. Every X is the sum of each V j times V j dot X. Take one, two, three, four. The four dot products are five, minus two, minus one and zero, so X is five V one minus two V two minus V three. With an orthonormal set, finding coordinates needs no equations at all. One dot product each.",
    why: 'The payoff of orthonormality: coordinates by dot products alone.',
    svg: () => fm(40, 90, 'Vᵢ · (c₁V₁ + … + cₘVₘ) = cᵢ', { s: 18 }) + cap(40, 116, 'so a relation equal to 0 has every cᵢ = 0: independent') +
      frag(1, box(30, 140, 640, 60, 'c', { fo: 0.1 }) + fm(50, 180, 'X = (V₁ · X)V₁ + … + (Vₙ · X)Vₙ', { s: 22, c: 'c' })) +
      frag(2, t(40, 260, 'X', { s: 20, c: 'b', w: 800 }) + cells(80, 236, ['1', '2', '3', '4']) +
        ['V₁ · X = (1 + 2 + 3 + 4)/2', 'V₂ · X = (1 + 2 − 3 − 4)/2', 'V₃ · X = (1 − 2 + 3 − 4)/2', 'V₄ · X = (−1 + 2 + 3 − 4)/2'].map((s, i) => fm(320, 260 + i * 34, s, { s: 16 })).join('') +
        cells(640, 236, ['5', '−2', '−1', '0'], { vert: 1, w: 50, h: 30, gap: 4, c: 'a', s: 16 })) +
      frag(3, box(30, 420, 640, 60, 'g', { fo: 0.08 }) + fm(50, 460, '(1, 2, 3, 4) = 5V₁ − 2V₂ − V₃', { s: 22, c: 'g' }) + check(640, 462)) });

  /* ============ S9 · Outro ============ */
  add({ s: 9, d: 40, ti: 'What a list of numbers can do', b: 'S9.1',
    tech: 'Three cards light in turn (blue, lilac, teal). The two 4-D lists from the cold open sit under them with the 90° stamp. Then the title card fades up and holds ~1.5 s.',
    mo: ['The frame clears.', 'Add and scale: combinations and independence.', 'Decided by the unit vectors: linear functions.', 'Length and angle, in any dimension: the dot product.', 'The two lists, ninety degrees apart.', 'Title: Arrows and Angles.'],
    vo: "Lists of numbers, added and scaled. Functions decided by a handful of values. And one product that measures length and angle, even in dimensions we'll never see.",
    why: 'Closes on the three ideas, and on the question from the opening, now answered.',
    svg: () => frag(1, box(40, 70, 290, 110, 'b', { fo: 0.08 }) + t(185, 115, 'add and scale', { a: 'middle', s: 20, c: 'b', w: 700 }) + t(185, 145, 'combinations · independence', { a: 'middle', s: 14, c: 'd' })) +
      frag(2, box(355, 70, 290, 110, 'v', { fo: 0.08 }) + t(500, 115, 'decided by the unit vectors', { a: 'middle', s: 18, c: 'v', w: 700 }) + t(500, 145, 'linear functions', { a: 'middle', s: 14, c: 'd' })) +
      frag(3, box(670, 70, 290, 110, 'c', { fo: 0.08 }) + t(815, 115, 'length and angle', { a: 'middle', s: 20, c: 'c', w: 700 }) + t(815, 145, 'the dot product, in any dimension', { a: 'middle', s: 14, c: 'd' })) +
      frag(4, cells(150, 230, ['1', '1', '1', '1'], { w: 50, h: 38 }) + cells(150, 276, ['1', '1', '−1', '−1'], { w: 50, h: 38 }) + stamp(470, 274, '90°', 'c', { s: 28 })) +
      frag(5, t(500, 440, 'Arrows and Angles', { a: 'middle', s: 54, w: 800 })) });

  let acc = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = acc; acc += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: acc };
})(typeof window !== 'undefined' ? window : globalThis);
