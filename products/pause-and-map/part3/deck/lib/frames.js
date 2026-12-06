/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen · b: outline beat ids
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions its source text. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, fm, box, pill, arr, line, frag, check, cross, ring, plane, grid, vec, dot, poly, seg, arc,
    iso, axes3, vec3, poly3, seg3, banner, pl, samp, curve, wire, ring3, sph, circ, sector } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Intro', fam: 'in' },
    { id: 'G', name: 'Toolkit: polar coordinates', fam: 'tk' },
    { id: 'P1', name: 'The upper half-plane, unrolled', fam: 'po' },
    { id: 'P2', name: 'A disk and a quadrant in polar', fam: 'po' },
    { id: 'P3', name: 'An ellipse in disguise', fam: 'po' },
    { id: 'H', name: 'Toolkit: cylindrical and spherical', fam: 'tk' },
    { id: 'P4', name: 'Match the formulas to the shapes', fam: 'sp' },
    { id: 'P5', name: 'The dot product on a sphere', fam: 'sp' },
    { id: 'P6', name: 'Shapes of orbitals', fam: 'sp' },
    { id: 'I', name: 'Toolkit: complex numbers as points', fam: 'tk' },
    { id: 'P7', name: 'Every polynomial has a root', fam: 'cx' },
    { id: 'S1', name: 'Outro', fam: 'in' },
  ];

  /* ---------- the frame template ---------- */
  const N = 7;
  const len = s => [...String(s)].length;
  const jt = (x, y, s, o = {}) => t(x, y, s, { s: 13, c: 'd', ...o });
  const tag = k => pill(24, 14, `Problem ${k} of ${N}`, 'a', { s: 14, h: 30 });
  const qcard = (prompt, body, h = 334) => box(90, 66, 790, h, 's', { fo: 0.07 }) + t(485, 108, prompt, { a: 'middle', s: 20, w: 600 }) + body;
  const pause = (cue, f = 1) => frag(f, ring(930, 62, 4, { l: 'pause · 4 s' }) + t(485, 466, cue, { a: 'middle', s: 20, c: 'a', w: 700 }));
  const qrow = (x, y, lab, s, o = {}) => t(x - 44, y, lab, { s: 17, c: 'd' }) + (o.m === 0 ? t(x, y, s, { s: 19, ...o }) : fm(x, y, s, { s: 20, ...o }));
  const strip = text => box(24, 56, 760, 40, 's', { fo: 0.07 }) + t(40, 82, text, { s: 14, m: 1, c: 'p' });
  const KG = ['polar', 'circles · rays', 'the polar map'];
  const KH = ['cylindrical', 'spherical', 'ρ · φ · θ', 'surfaces'];
  const KI = ['points', 'size', 'polar form', 'lowest value'];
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

  /* ---------- part-specific drawing helpers ---------- */
  const PI = Math.PI;
  // a 2-D frame with different units across and up (for r–θ planes and graphs)
  const XY = (ox, oy, ux, uy) => { const M = (x, y) => [D.n1(ox + x * ux), D.n1(oy - y * uy)]; M.u = ux; M.ox = ox; M.oy = oy; return M; };
  // a tick label on the vertical axis of an r–θ frame
  const ytick = (M, v, s) => line(M(0, v)[0] - 4, M(0, v)[1], M(0, v)[0] + 4, M(0, v)[1], 'd', { sw: 1.5 }) + t(M(0, v)[0] - 8, M(0, v)[1] + 5, s, { a: 'end', s: 13, c: 'd' });
  // the ellipse r = 1/(a + b cos θ)
  const ell = (M, a = 2, b = 1, c = 'a', o = {}) => curve(M, samp(th => { const r = 1 / (a + b * Math.cos(th)); return [r * Math.cos(th), r * Math.sin(th)]; }, 0, 2 * PI, 120), c, { sw: 2.6, ...o });
  // the size landscape |z² + 1| over the disk |z| ≤ 2
  const pz = (r, th) => Math.sqrt(r ** 4 + 2 * r * r * Math.cos(2 * th) + 1);

  const F = [];
  const add = f => F.push(f);
  const Q = 'Template Q frame: problem tag, question card, then the pause: the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  const QMO = (card) => [card, 'Your turn: the ring counts 4, 3, 2, 1.'];

  /* ============ S0 · Intro ============ */
  add({ s: 0, d: 20, ti: 'How this works', b: '3.S0',
    tech: 'Title and subtitle type in. The four boxes of the strip pop in left to right with their arrows. The ring then runs one quick demo count (about 0.4 s per number, not the real 4 s).',
    mo: ['Title: Pause and Map: Round Coordinates.', 'The strip: the question → 4 s to try → the answer → in plain words.', 'The ring demonstrates one quick count: 4, 3, 2, 1.'],
    vo: "Seven problems on polar, cylindrical and spherical coordinates, ending with a proof that every polynomial has a root. For each one, I'll read the question, then give you four seconds of quiet. That's your cue to pause the video and work it out. Then we'll go through it together.",
    why: 'Sets the rhythm of the whole video once, so every later pause is expected.',
    svg: () => t(500, 130, 'Pause and Map', { a: 'middle', s: 54, w: 800 }) + t(500, 178, 'Round Coordinates', { a: 'middle', s: 28, c: 'b', w: 700 }) +
      t(500, 212, 'seven worked problems on polar, cylindrical and spherical coordinates', { a: 'middle', s: 17, c: 'd' }) +
      frag(1, [['the question', 's'], ['4 s to try', 'a'], ['the answer', 'g'], ['in plain words', 'p']].map(([l, c], i) =>
        box(70 + i * 230, 260, 170, 70, c, { fo: 0.1, l, ls: 17 }) + (i < 3 ? arr(246 + i * 230, 295, 294 + i * 230, 295, 'd') : '')).join('')) +
      frag(2, ring(500, 420, 4, { l: 'pause the video now' })) });

  /* ============ G · Toolkit: polar coordinates ============ */
  add({ s: 1, d: 26, ti: 'Toolkit: polar coordinates', b: '3.G',
    tech: 'The card builds row by row, each with a small sketch at its right: a point with its r and θ; a blue circle (r fixed) and an amber ray (θ fixed); a lilac ring piece. Then the card shrinks to the corner for problems 1–3.',
    mo: ['The title.', 'Row 1: x = r cos θ, y = r sin θ, r = √(x² + y²).', 'Row 2: r constant is a circle; θ constant is a ray.', 'Row 3: the polar map sends a rectangle in (r, θ) to a piece of a ring.', 'The card shrinks to the corner.'],
    vo: 'First toolkit. In polar coordinates, x is r cos theta and y is r sin theta, and r is the distance from the origin. r constant is a circle, theta constant is a ray. And the polar map sends rectangles in r and theta to pieces of rings.',
    why: 'Everything problems 1–3 need, in one place.',
    svg: () => {
      const m0 = plane(860, 140, 30), m1 = plane(870, 228, 22), m2 = plane(860, 330, 22);
      const p = [1.6 * Math.cos(0.6), 1.6 * Math.sin(0.6)];
      return toolkit('Polar coordinates', [
        ['polar', 'b', 'x = r cos θ,  y = r sin θ,  r = √(x² + y²)', 'r ≥ 0 is the distance from the origin; 0 ≤ θ ≤ 2π is the angle'],
        ['circles · rays', 'a', 'r = constant: a circle     θ = constant: a ray', 'hold one coordinate fixed, and the other traces its own kind of curve'],
        ['the polar map', 'v', '(r, θ)  ↦  (r cos θ, r sin θ)', 'sends a rectangle a ≤ r ≤ b, α ≤ θ ≤ β to a piece of a ring'],
      ], KG, {
        0: seg(m0, [-0.3, 0], [2.1, 0], '#4a505c', { sw: 1.2 }) + seg(m0, [0, -0.3], [0, 1.3], '#4a505c', { sw: 1.2 }) + seg(m0, [0, 0], p, 'c', { sw: 2 }) +
          dot(m0, p, 'b', { r: 4 }) + arc(m0, [0, 0], 0, 0.6, 16, 'a', { sw: 1.8 }) + t(m0(0.7, 0.62)[0] - 6, m0(0.7, 0.62)[1] - 2, 'r', { s: 12, c: 'c', it: 1 }),
        1: circ(m1, [0, 0], 1.2, 'b', { fo: 0.05, sw: 1.8 }) + seg(m1, [0, 0], [2.2 * Math.cos(0.9), 2.2 * Math.sin(0.9)], 'a', { sw: 2.2 }),
        2: seg(m2, [-0.3, 0], [2.2, 0], '#4a505c', { sw: 1.2 }) + seg(m2, [0, -0.3], [0, 2.0], '#4a505c', { sw: 1.2 }) + sector(m2, 0.9, 1.9, 0.3, 1.2, 'v'),
      });
    } });

  /* ============ P1 · The upper half-plane, unrolled ============ */
  add({ s: 2, d: 18, ti: 'Q: the upper half-plane, unrolled', b: '3.P1.Q',
    tech: Q + ' The card shows the polar map: a blue r–θ rectangle on the left, a lilac arrow, and its ring piece in the xy-plane on the right.',
    mo: QMO('The card: the polar map, and the question.'),
    vo: "Problem one. Here's the polar map, from the r theta plane to the x y plane. Sketch the region of the r theta plane that maps onto the upper half-plane, y greater than zero. Pause the video and try it. [4 s]",
    why: 'A first look at a region through polar eyes.',
    svg: () => {
      const A = XY(170, 375, 45, 32), B = plane(705, 268, 44);
      return tag(1) + qcard('Which region of the (r, θ) plane maps onto the upper half-plane y > 0?',
        grid(A, 0, 3.7, 0, 6.8, { nogrid: 1, xl: 'r', yl: 'θ' }) + ytick(A, PI, 'π') + ytick(A, 2 * PI, '2π') +
        poly(A, [[1, 0.6], [2.3, 0.6], [2.3, 1.6], [1, 1.6]], 'b') +
        arr(395, 268, 545, 268, 'v', { sw: 2.5 }) + t(470, 254, 'polar map', { a: 'middle', s: 14, c: 'v', w: 700 }) + fm(470, 292, '(r cos θ, r sin θ)', { a: 'middle', s: 13, c: 'v' }) +
        grid(B, -2.8, 2.8, -2.6, 2.6, { nogrid: 1, xl: 'x', yl: 'y' }) + sector(B, 1, 2.3, 0.6, 1.6, 'b')) + pause('Pause the video and try it.');
    } });

  add({ s: 2, d: 24, ti: 'W: a strip of height π', b: '3.P1.W, 3.P1.T',
    tech: 'Working on the left. Bottom left: the upper half-plane (faint blue). Right: the r–θ plane with the answer strip 0 < θ < π, r > 0 (blue, dashed open edges) running off to the right. Then a blue vertical line r = 1.5 in the strip and the half circle it becomes; an amber horizontal line θ = π/4 and the ray it becomes. Toolkit rows "the polar map", then "circles · rays", glow.',
    mo: ['The strip; the upper half-plane at bottom left.', 'y = r sin θ > 0 needs r > 0 and sin θ > 0.', 'The answer: r > 0, 0 < θ < π, a strip of height π, forever to the right.', 'Vertical lines in the strip become half circles; horizontal lines become rays.', 'Banner: in plain words.'],
    vo: 'y is r sin theta, so we need r positive and sin theta positive: theta between zero and pi. In the r theta plane, that\'s a strip of height pi that runs off to the right forever. Each vertical line in the strip becomes a half circle, and each horizontal line a ray.',
    why: 'Shows a half-plane as a (long) rectangle.',
    svg: () => {
      const R = XY(600, 330, 40, 50), X = plane(260, 466, 46);
      return tag(1) + strip('Which (r, θ) region maps onto the upper half-plane y > 0?') + kit(KG, 2) +
        grid(X, -4.2, 4.2, -0.3, 3.6, { nogrid: 1, xl: 'x', yl: 'y' }) + poly(X, [[-4.2, 0], [4.2, 0], [4.2, 3.5], [-4.2, 3.5]], 'b', { fo: 0.06, sw: 1, dash: 1 }) +
        t(X(-3.9, 3.1)[0], X(-3.9, 3.1)[1], 'y > 0', { s: 14, c: 'b', w: 700 }) +
        grid(R, 0, 9, 0, 3.9, { nogrid: 1, xl: 'r', yl: 'θ' }) + ytick(R, PI, 'π') +
        frag(1, fm(40, 165, 'y = r sin θ > 0', { s: 19 }) + jt(40, 192, 'needs r > 0 and sin θ > 0')) +
        frag(2, ans(50, 240, 'r > 0,  0 < θ < π', 20) + poly(R, [[0, 0], [8.6, 0], [8.6, PI], [0, PI]], 'b', { fo: 0.14, dash: 1 }) +
          t(R(8.6, 1.6)[0] - 6, R(8.6, 1.6)[1], '… on forever', { a: 'end', s: 13, c: 'b' })) +
        frag(3, jt(40, 282, 'vertical lines → half circles,  horizontal lines → rays', { c: 'p' }) +
          seg(R, [1.5, 0], [1.5, PI], 'b', { sw: 3 }) + seg(R, [0, PI / 4], [8.6, PI / 4], 'a', { sw: 2.5 }) +
          curve(X, samp(a => [1.5 * Math.cos(a), 1.5 * Math.sin(a)], 0, PI, 40), 'b', { sw: 3 }) + seg(X, [0, 0], [3.1, 3.1], 'a', { sw: 2.5 }) +
          t(R(1.5, PI)[0] + 6, R(1.5, PI)[1] + 18, 'r = 1.5', { s: 12, c: 'b' }) + t(R(5, PI / 4)[0], R(5, PI / 4)[1] - 8, 'θ = π/4', { s: 12, c: 'a' })) +
        bn(4, 'A half-plane is a rectangle in polar coordinates, just an infinitely long one.');
    } });

  /* ============ P2 · A disk and a quadrant in polar ============ */
  add({ s: 3, d: 15, ti: 'Q: a disk and a quadrant', b: '3.P2.Q',
    tech: Q + ' Each line of the card has a small sketch: the disk with a dashed (left out) edge; the quadrant with dashed edges.',
    mo: QMO('The card: (a) the open unit disk; (b) the open first quadrant.'),
    vo: 'Problem two. Describe the open unit disk, and the open first quadrant, with polar equations and inequalities. Your turn. [4 s]',
    why: 'Two everyday sets, translated.',
    svg: () => {
      const A = plane(770, 195, 50), B = plane(720, 365, 48);
      return tag(2) + qcard('Describe each set in polar coordinates:',
        qrow(160, 195, '(a)', 'x² + y² < 1', { s: 22 }) + t(330, 195, 'the open unit disk', { s: 17, c: 'd' }) +
        qrow(160, 320, '(b)', 'x > 0,  y > 0', { s: 22 }) + t(350, 320, 'the open first quadrant', { s: 17, c: 'd' }) +
        grid(A, -1.4, 1.4, -1.3, 1.3, { nogrid: 1 }) + circ(A, [0, 0], 1, 'b', { dash: 1 }) +
        grid(B, -0.4, 2.6, -0.3, 1.0, { nogrid: 1 }) + poly(B, [[0, 0], [2.5, 0], [2.5, 0.95], [0, 0.95]], 'b', { dash: 1, sw: 1.5 })) + pause('Your turn.');
    } });

  add({ s: 3, d: 22, ti: 'W: two rectangles', b: '3.P2.W, 3.P2.T',
    tech: 'Working on the left. Right: each answer as a rectangle in its own r–θ frame (the disk: a thin blue rectangle 0 ≤ r < 1, 0 ≤ θ ≤ 2π; the quadrant: an amber strip 0 < θ < π/2 running right), each beside a small xy sketch. Dashed edges are left out. Toolkit row "polar" glows.',
    mo: ['The strip.', '(a) x² + y² < 1 is r < 1: 0 ≤ r < 1, any θ.', '(b) x > 0, y > 0 is cos θ > 0, sin θ > 0: r > 0, 0 < θ < π/2.', 'Banner: in plain words.'],
    vo: 'The disk is every point closer than one: r from zero up to, but not including, one, at any angle. The first quadrant is every positive r with theta strictly between zero and pi over two.',
    why: 'Shows round sets becoming rectangles.',
    svg: () => {
      const Ra = XY(630, 300, 80, 25), Xa = plane(880, 220, 42), Rb = XY(630, 462, 45, 28), Xb = plane(870, 462, 30);
      return tag(2) + strip('In polar: (a) the open unit disk x² + y² < 1  (b) the open first quadrant') + kit(KG, 0) +
        frag(1, fm(40, 165, '(a)  x² + y² < 1  ⇔  r < 1', { s: 18 }) + ans(50, 215, '(a)  0 ≤ r < 1,  any θ', 20) +
          grid(Ra, 0, 1.6, 0, 6.9, { nogrid: 1, xl: 'r', yl: 'θ' }) + ytick(Ra, 2 * PI, '2π') +
          poly(Ra, [[0, 0], [1, 0], [1, 2 * PI], [0, 2 * PI]], 'b', { fo: 0.18 }) + seg(Ra, [1, 0], [1, 2 * PI], '#111318', { sw: 2.5 }) + seg(Ra, [1, 0], [1, 2 * PI], 'b', { sw: 2, dash: 1 }) +
          circ(Xa, [0, 0], 1, 'b', { dash: 1 }) + t(880, 290, 'disk', { a: 'middle', s: 13, c: 'b' })) +
        frag(2, fm(40, 290, '(b)  x > 0, y > 0  ⇔  cos θ > 0, sin θ > 0', { s: 16 }) + ans(50, 340, '(b)  r > 0,  0 < θ < π/2', 20) +
          grid(Rb, 0, 4.8, 0, 2.0, { nogrid: 1, xl: 'r', yl: 'θ' }) + ytick(Rb, PI / 2, 'π/2') +
          poly(Rb, [[0, 0], [4.6, 0], [4.6, PI / 2], [0, PI / 2]], 'a', { fo: 0.18, dash: 1 }) +
          poly(Xb, [[0, 0], [2.6, 0], [2.6, 2], [0, 2]], 'a', { fo: 0.16, dash: 1, sw: 1.5 }) + t(910, 478, 'quadrant', { a: 'middle', s: 13, c: 'a' })) +
        bn(3, 'Polar coordinates turn round shapes into rectangles.');
    } });

  /* ============ P3 · An ellipse in disguise ============ */
  add({ s: 4, d: 21, ti: 'Q: an ellipse in disguise', b: '3.P3.Q',
    tech: Q + ' At the right of the card, the curve for a = 2, b = 1 (amber) with the origin marked.',
    mo: QMO('The card: r = 1/(a + b cos θ); (a) the xy form; (b) complete the square.'),
    vo: 'Problem three. b is between zero and a, and the points satisfy r equals one over a plus b cos theta. Show that in x and y this is a root of x squared plus y squared, plus b x, equals one. Then complete the square to show it\'s an ellipse. Try it. [4 s]',
    why: 'A polar equation that hides a familiar shape.',
    svg: () => {
      const M = plane(760, 230, 110);
      return tag(3) + qcard('0 < b < a, and the points satisfy  r = 1/(a + b cos θ).',
        qrow(160, 180, '(a)', 'Show that', { s: 19, m: 0 }) + fm(262, 180, '1 = a√(x² + y²) + bx', { s: 19 }) +
        qrow(160, 255, '(b)', 'Complete the square to show it is an ellipse:', { s: 19, m: 0 }) + fm(200, 300, '1 = (x − α)²/c² + (y − β)²/d²', { s: 19 }) +
        grid(M, -1.2, 0.7, -0.75, 0.75, { nogrid: 1 }) + ell(M) + dot(M, [0, 0], 'd', { r: 3.5 }) + t(760, 345, 'a = 2, b = 1', { a: 'middle', s: 13, c: 'd' })) + pause('Try it.');
    } });

  add({ s: 4, d: 18, ti: 'W1: (a) into x and y', b: '3.P3.W1',
    tech: 'Working on the left. Right: the curve (a = 2, b = 1), the origin, a point on the curve with its teal distance r from the origin, the angle θ, and a dashed drop to the x-axis marked x = r cos θ. Toolkit row "polar" glows.',
    mo: ['The strip; the curve on the right.', 'Multiply through: r(a + b cos θ) = 1.', 'a r + b r cos θ = 1.', 'r = √(x² + y²) and r cos θ = x: (a) ✓.'],
    vo: 'Multiply through by the bottom: a r plus b r cos theta is one. And r is root x squared plus y squared, and r cos theta is x.',
    why: 'Two substitutions do it.',
    svg: () => {
      const M = plane(800, 300, 170), th = 1.2, r = 1 / (2 + Math.cos(th)), P = [r * Math.cos(th), r * Math.sin(th)];
      return tag(3) + strip('r = 1/(a + b cos θ), 0 < b < a.  (a) show 1 = a√(x² + y²) + bx') + kit(KG, 0) +
        grid(M, -1.15, 0.8, -0.8, 0.8, { nogrid: 1, xl: 'x', yl: 'y' }) + ell(M) + dot(M, [0, 0], 'd', { r: 3.5 }) +
        frag(1, fm(40, 165, 'r(a + b cos θ) = 1', { s: 19 })) +
        frag(2, fm(40, 220, 'a r + b r cos θ = 1', { s: 19 })) +
        frag(3, fm(40, 275, 'r = √(x² + y²),   r cos θ = x', { s: 17 }) + ans(50, 330, '(a)  a√(x² + y²) + bx = 1  ✓', 20) +
          seg(M, [0, 0], P, 'c', { sw: 2.5 }) + dot(M, P, 'a', { r: 5 }) + seg(M, P, [P[0], 0], 'd', { dash: 1, sw: 1.5 }) + arc(M, [0, 0], 0, th, 22, 'a', { sw: 2 }) +
          t(M(P[0] / 2, P[1] / 2)[0] - 14, M(P[0] / 2, P[1] / 2)[1], 'r', { s: 15, c: 'c', it: 1, w: 700 }) + t(M(P[0], 0)[0] - 6, M(P[0], 0)[1] + 20, 'x = r cos θ', { a: 'end', s: 12, c: 'd' }));
    } });

  add({ s: 4, d: 40, ti: 'W2: (b) complete the square', b: '3.P3.W2, 3.P3.T',
    tech: 'Working down the left, one line per step. Then, on the right, the example a = 2, b = 1: the ellipse (amber) with its centre (−1/3, 0), teal half-widths 2/3 and 1/√3, and the origin marked as a focus (grey). Grey notes under the answer. Toolkit row "polar" glows.',
    mo: ['The strip.', 'Move bx across: a√(x² + y²) = 1 − bx.', 'Square: a²(x² + y²) = 1 − 2bx + b²x².', 'Collect: (a² − b²)x² + 2bx + a²y² = 1.', 'Complete the square in x.', 'Read off α, β, c, d.', 'The example a = 2, b = 1, with the origin at a focus.', 'Banner: in plain words.'],
    vo: 'Move b x across and square both sides. Collect terms: a squared minus b squared, times x squared, plus two b x, plus a squared y squared, equals one. Complete the square in x, and divide through. The centre is at minus b over a squared minus b squared, and the half-widths are a over a squared minus b squared, and one over its square root. With a equals two and b equals one, that\'s an ellipse centred at minus one third, with the origin at one focus.',
    why: 'Turns the polar equation into the standard ellipse.',
    svg: () => {
      const M = plane(840, 300, 190), cx = -1 / 3;
      return tag(3) + strip('r = 1/(a + b cos θ), 0 < b < a.  (b) complete the square: an ellipse') + kit(KG, 0) +
        frag(1, fm(40, 150, 'a√(x² + y²) = 1 − bx', { s: 17 })) +
        frag(2, fm(40, 190, 'a²(x² + y²) = 1 − 2bx + b²x²', { s: 17 }) + jt(340, 190, 'square both sides')) +
        frag(3, fm(40, 230, '(a² − b²)x² + 2bx + a²y² = 1', { s: 17 })) +
        frag(4, fm(40, 275, '(a² − b²)(x + b/(a² − b²))² + a²y² = a²/(a² − b²)', { s: 15 }) + jt(40, 298, 'complete the square in x, then divide by the right side')) +
        frag(5, ans(50, 345, 'α = −b/(a² − b²),   β = 0', 17) + ans(50, 390, 'c = a/(a² − b²),   d = 1/√(a² − b²)', 17)) +
        frag(6, grid(M, -1.15, 0.6, -0.75, 0.75, { nogrid: 1, xl: 'x', yl: 'y' }) + ell(M) + dot(M, [cx, 0], 'a', { r: 4 }) +
          seg(M, [cx, 0], [1 / 3, 0], 'c', { sw: 2.2 }) + seg(M, [cx, 0], [cx, 1 / Math.sqrt(3)], 'c', { sw: 2.2 }) +
          t(M(0.18, 0)[0], M(0.18, 0)[1] - 8, '2/3', { a: 'middle', s: 12, c: 'c', w: 700 }) + t(M(cx, 0.3)[0] - 6, M(cx, 0.3)[1], '1/√3', { a: 'end', s: 12, c: 'c', w: 700 }) +
          dot(M, [0, 0], 'd', { r: 4.5, l: 'focus', lo: [-4, 20], ls: 12 }) + t(M(cx, 0)[0], M(cx, 0)[1] + 18, 'centre', { a: 'middle', s: 12, c: 'a' }) +
          jt(40, 438, 'a = 2, b = 1: centre (−1/3, 0), half-widths 2/3 and 1/√3') + jt(40, 460, 'squaring added no points: 1 − bx > 0 on the ellipse')) +
        bn(7, 'r = 1/(a + b cos θ) is an ellipse with a focus at the origin: the shape of a planet\'s orbit.');
    } });

  /* ============ H · Toolkit: cylindrical and spherical ============ */
  add({ s: 5, d: 30, ti: 'Toolkit: cylindrical and spherical', b: '3.H',
    tech: 'The card builds row by row, with sketches: a blue cylinder; a teal sphere with a point, its ρ arrow and the z-axis; an amber cone (φ fixed). Then the card shrinks to the corner for problems 4–6.',
    mo: ['The title.', 'Row 1: cylindrical is polar in the floor, plus z.', 'Row 2: the spherical formulas, and their ranges.', 'Row 3: what ρ, φ, θ measure.', 'Row 4: ρ = c is a sphere, φ = c a cone, θ = c a half-plane.', 'The card shrinks to the corner.'],
    vo: 'Second toolkit. Cylindrical coordinates are polar in the floor, plus height. Spherical coordinates use rho, the distance from the origin, phi, the angle down from the z axis, and theta, the polar angle. Rho constant is a sphere, phi constant a cone, and theta constant a half-plane.',
    why: 'Everything problems 4–6 need, in one place.',
    svg: () => {
      const m0 = iso(870, 130, 20), m1 = iso(872, 222, 30), m3 = iso(872, 422, 24);
      const P = [Math.sin(0.8) * Math.cos(0.6), Math.sin(0.8) * Math.sin(0.6), Math.cos(0.8)];
      return toolkit('Cylindrical and spherical', [
        ['cylindrical', 'b', '(r cos θ, r sin θ, z)', 'polar coordinates in the floor, plus the height z'],
        ['spherical', 'c', 'x = ρ sin φ cos θ,  y = ρ sin φ sin θ,  z = ρ cos φ', 'ρ ≥ 0,   0 ≤ φ ≤ π,   0 ≤ θ ≤ 2π'],
        ['ρ · φ · θ', 'v', 'ρ: distance from 0    φ: angle down from the z-axis', 'θ is the polar angle, as before'],
        ['surfaces', 'a', 'ρ = c: sphere    φ = c: cone    θ = c: half-plane', 'hold one coordinate fixed, and the other two sweep out a surface'],
      ], KH, {
        0: ring3(m0, 1, -0.8, 'b', { sw: 1.4 }) + ring3(m0, 1, 0.8, 'b', { sw: 1.6 }) + seg3(m0, [0, -1, -0.8], [0, -1, 0.8], 'b', { sw: 1.4 }) + seg3(m0, [0, 1, -0.8], [0, 1, 0.8], 'b', { sw: 1.4 }),
        1: sph(m1, [0, 0, 0], 1, 'c', { fo: 0.04, sw: 1.4 }) + seg3(m1, [0, 0, 0], [0, 0, 1.4], 'd', { dash: 1, sw: 1.2 }) + seg3(m1, [0, 0, 0], P, 'c', { sw: 2 }) + dot(m1, P, 'a', { r: 3.5 }),
        3: ring3(m3, 0.9, 1, 'a', { sw: 1.6 }) + seg3(m3, [0, 0, 0], [0, -0.9, 1], 'a', { sw: 1.6 }) + seg3(m3, [0, 0, 0], [0, 0.9, 1], 'a', { sw: 1.6 }),
      });
    } });

  /* ============ P4 · Match the formulas to the shapes ============ */
  add({ s: 6, d: 18, ti: 'Q: match the formulas to the shapes', b: '3.P4.Q',
    tech: Q + ' Two columns: four formulas on the left, four shapes on the right.',
    mo: QMO('The card: four formulas, four shapes.'),
    vo: 'Problem four. Match the four spherical-coordinate formulas to the four shapes. Any coordinate that isn\'t mentioned takes its full range. Try it. [4 s]',
    why: 'Reading spherical inequalities as shapes.',
    svg: () => tag(4) + qcard('Match each set, in spherical coordinates, to its shape:',
      qrow(160, 170, '(i)', 'ρ < 1', { s: 19 }) + qrow(160, 220, '(ii)', 'φ = 2π/3', { s: 19 }) + qrow(160, 270, '(iii)', '0 < θ < π', { s: 19 }) + qrow(160, 320, '(iv)', 'ρ > 1  and  φ > π/2', { s: 19 }) +
      [['(a)', 'a half-space'], ['(b)', 'an open ball'], ['(c)', 'a cone'], ['(d)', 'a half-space, minus the points']].map(([l, s], i) =>
        t(470, 170 + i * 50, l, { s: 17, c: 'd' }) + t(510, 170 + i * 50, s, { s: 18 })).join('') + t(510, 346, 'within 1 of the origin', { s: 18 }) +
      t(485, 385, 'Coordinates not mentioned take their full ranges.', { a: 'middle', s: 15, c: 'd' })) + pause('Try it.') });

  add({ s: 6, d: 28, ti: 'W: four matches', b: '3.P4.W, 3.P4.T',
    tech: 'Four rows build on the left, each a formula, a coloured pill naming its shape, and a one-line reason. On the right, a 2 × 2 grid of small 3-D sketches appears one per row: a dashed open ball; a cone opening downward; the vertical plane y = 0 with an arrow toward y > 0; the floor z = 0 with a red dashed half-ball removed beneath it. Toolkit row "surfaces" glows.',
    mo: ['The strip.', '(i) ρ < 1 → (b) the open ball.', '(ii) φ = 2π/3 → (c) a cone, 120° from the z-axis, opening downward.', '(iii) 0 < θ < π → (a) the half-space y > 0.', '(iv) ρ > 1, φ > π/2 → (d) below the floor, outside the unit ball.', 'Banner: in plain words.'],
    vo: 'Rho less than one is the open ball. Phi equal to two pi over three is a fixed angle of a hundred and twenty degrees from the z axis: a cone opening downward. Theta between zero and pi is where y is positive, a half-space. And rho greater than one with phi past pi over two is below the floor and outside the unit ball.',
    why: 'Each coordinate cuts along its own kind of surface.',
    svg: () => {
      const A = iso(690, 215, 50), B = iso(880, 200, 50), C = iso(690, 405, 50), Dm = iso(880, 395, 50);
      const rr = Math.tan(PI / 3) * 0.7;
      const row = (k, y, f, pillTxt, c, why) => fm(40, y, f, { s: 17 }) + t(262, y, '→', { s: 18, c: 'd' }) + verdict(290, y, pillTxt, c) + jt(40, y + 26, why);
      return tag(4) + strip('Match: (i) ρ < 1  (ii) φ = 2π/3  (iii) 0 < θ < π  (iv) ρ > 1, φ > π/2') + kit(KH, 3) +
        frag(1, row(1, 165, '(i)  ρ < 1', '(b) open ball', 'b', 'closer than 1 to the origin') +
          sph(A, [0, 0, 0], 1.1, 'b', { dash: 1, fo: 0.1 }) + t(690, 290, '(b)', { a: 'middle', s: 13, c: 'b', w: 700 })) +
        frag(2, row(2, 245, '(ii)  φ = 2π/3', '(c) cone', 'a', '120° from the z-axis: a cone opening downward') +
          seg3(B, [0, 0, -0.9], [0, 0, 0.9], 'd', { dash: 1, sw: 1.2 }) + ring3(B, rr, -0.7, 'a', { sw: 1.8 }) + seg3(B, [0, 0, 0], [0, -rr, -0.7], 'a', { sw: 1.8 }) + seg3(B, [0, 0, 0], [0, rr, -0.7], 'a', { sw: 1.8 }) +
          t(880, 270, '(c)', { a: 'middle', s: 13, c: 'a', w: 700 })) +
        frag(3, row(3, 325, '(iii)  0 < θ < π', '(a) half-space', 'c', 'sin θ > 0: the half-space y > 0') +
          poly3(C, [[-1.3, 0, -0.9], [1.3, 0, -0.9], [1.3, 0, 0.9], [-1.3, 0, 0.9]], 'c', { fo: 0.12, dash: 1 }) + vec3(C, [0, 0, 0], [0, 1.4, 0], 'c', { sw: 2.2, l: 'y > 0', ls: 12, lo: [-10, -10] }) +
          t(690, 480, '(a)', { a: 'middle', s: 13, c: 'c', w: 700 })) +
        frag(4, row(4, 405, '(iv)  ρ > 1, φ > π/2', '(d) half-space minus a ball', 'v', 'below the floor, outside the unit ball') +
          poly3(Dm, [[-1.2, -1.05, 0], [1.2, -1.05, 0], [1.2, 1.05, 0], [-1.2, 1.05, 0]], 'v', { fo: 0.1 }) + ring3(Dm, 0.75, 0, 'r', { dash: 1, sw: 1.6 }) +
          curve(Dm, samp(a => [0, 0.75 * Math.cos(a), 0.75 * Math.sin(a)], PI, 2 * PI, 30), 'r', { dash: 1, sw: 1.6 }) + vec3(Dm, [0.9, 0.9, 0], [0.9, 0.9, -0.8], 'v', { sw: 2, l: 'z < 0', ls: 12, lo: [6, 4] }) +
          t(880, 470, '(d)', { a: 'middle', s: 13, c: 'v', w: 700 })) +
        bn(5, 'Each spherical coordinate, fixed or bounded, cuts space along its own kind of surface.');
    } });

  /* ============ P5 · The dot product on a sphere ============ */
  add({ s: 7, d: 20, ti: 'Q: the dot product on a sphere', b: '3.P5.Q',
    tech: Q + ' Under the formula, the unit sphere (teal) with two points P₁, P₂ and their arrows from the origin.',
    mo: QMO('The card: two points on the unit sphere; the formula to prove.'),
    vo: 'Problem five. Two points on the unit sphere, with angles phi one, theta one and phi two, theta two. Show their dot product is cos of phi two minus phi one, minus sin phi two sin phi one times one minus cos of theta two minus theta one. Your turn. [4 s]',
    why: 'A coordinate formula for the angle between two directions.',
    svg: () => {
      const M = iso(485, 325, 70);
      const S = (ph, th) => [Math.sin(ph) * Math.cos(th), Math.sin(ph) * Math.sin(th), Math.cos(ph)];
      return tag(5) + qcard('Two points on the unit sphere:  (1, φ₁, θ₁)  and  (1, φ₂, θ₂).',
        t(485, 160, 'Show that their dot product is', { a: 'middle', s: 18 }) +
        fm(485, 210, 'cos(φ₂ − φ₁) − sin φ₂ sin φ₁ (1 − cos(θ₂ − θ₁))', { a: 'middle', s: 19 }) +
        sph(M, [0, 0, 0], 1, 'c', { fo: 0.05 }) + vec3(M, [0, 0, 0], S(0.7, 0.3), 'b', { sw: 2.2, l: 'P₁', ls: 14 }) + vec3(M, [0, 0, 0], S(1.3, 1.1), 'a', { sw: 2.2, l: 'P₂', ls: 14 })) + pause('Your turn.');
    } });

  add({ s: 7, d: 32, ti: 'W: two identities', b: '3.P5.W, 3.P5.T',
    tech: 'Working on the left, one line per step. Right: the sphere with P₁ (blue) and P₂ (amber). At the check, P₂ swings onto P₁\'s meridian (θ₂ = θ₁), and the angle between them, φ₂ − φ₁, is marked. Toolkit row "spherical" glows.',
    mo: ['The strip; the sphere and the two points.', 'Each point: (sin φ cos θ, sin φ sin θ, cos φ).', 'Multiply and add: the first two products pair up.', 'They give cos(θ₂ − θ₁).', 'Trade cos φ₁ cos φ₂ for cos(φ₂ − φ₁) − sin φ₁ sin φ₂: ✓.', 'Check: on one meridian it is cos(φ₂ − φ₁).', 'Banner: in plain words.'],
    vo: 'Write both points out. The first two products pair up into cos of theta two minus theta one, times sin phi one sin phi two. Then trade cos phi one cos phi two for cos of the difference minus the sine product. Collect, and that\'s the formula. On the same meridian, it\'s just cos of the angle between them, as it should be.',
    why: 'Two angle-difference identities do all the work.',
    svg: () => {
      const M = iso(800, 300, 140);
      const S = (ph, th) => [Math.sin(ph) * Math.cos(th), Math.sin(ph) * Math.sin(th), Math.cos(ph)];
      return tag(5) + strip('(1, φ₁, θ₁) · (1, φ₂, θ₂) = cos(φ₂ − φ₁) − sin φ₂ sin φ₁(1 − cos(θ₂ − θ₁))') + kit(KH, 1) +
        sph(M, [0, 0, 0], 1, 'c', { fo: 0.04 }) + seg3(M, [0, 0, 0], [0, 0, 1.25], 'd', { dash: 1, sw: 1.2 }) +
        vec3(M, [0, 0, 0], S(0.7, 0.3), 'b', { sw: 2.5, l: 'P₁', ls: 15 }) + vec3(M, [0, 0, 0], S(1.3, 1.1), 'a', { sw: 2.5, l: 'P₂', ls: 15 }) +
        frag(1, fm(40, 160, 'Pᵢ = (sin φᵢ cos θᵢ, sin φᵢ sin θᵢ, cos φᵢ)', { s: 16 })) +
        frag(2, fm(40, 210, 'P₁ · P₂ = sin φ₁ sin φ₂ (cos θ₁ cos θ₂ + sin θ₁ sin θ₂)', { s: 15 }) + fm(110, 238, '+ cos φ₁ cos φ₂', { s: 15 })) +
        frag(3, fm(76, 280, '= sin φ₁ sin φ₂ cos(θ₂ − θ₁) + cos φ₁ cos φ₂', { s: 15 })) +
        frag(4, fm(40, 328, 'cos φ₁ cos φ₂ = cos(φ₂ − φ₁) − sin φ₁ sin φ₂', { s: 15 }) +
          ans(50, 378, '= cos(φ₂ − φ₁) − sin φ₁ sin φ₂(1 − cos(θ₂ − θ₁))  ✓', 14)) +
        frag(5, jt(40, 420, 'check: on one meridian (θ₁ = θ₂), it is cos(φ₂ − φ₁), the cosine of the angle between them') +
          curve(M, samp(ph => S(ph, 0.3), 0, PI, 40), 'b', { sw: 1.6, dash: 1 }) + vec3(M, [0, 0, 0], S(1.4, 0.3), 'a', { sw: 2, dash: 1, l: 'θ₂ = θ₁', ls: 12, lo: [8, 14] })) +
        bn(6, 'The dot product of two unit vectors is the cosine of the angle between them.');
    } });

  /* ============ P6 · Shapes of orbitals ============ */
  add({ s: 8, d: 24, ti: 'Q: shapes of orbitals', b: '3.P6.Q',
    tech: Q + ' The three functions across the top of the card, five short questions below.',
    mo: QMO('The card: s₁, s₂, d₃ and questions (a)–(e).'),
    vo: 'Problem six. Three functions in spherical coordinates, like the ones that describe electron orbitals. Find the maximum of the first and its level sets. Which one vanishes on a sphere? What happens far out? And where is the third one positive or negative? Try it. [4 s]',
    why: 'Reading size from ρ and shape from φ.',
    svg: () => tag(6) + qcard('Three functions in spherical coordinates:',
      fm(120, 160, 's₁ = e^(−ρ)', { s: 18 }) + fm(290, 160, 's₂ = (1 − ρ)ρe^(−ρ)', { s: 18 }) + fm(530, 160, 'd₃ = (3 cos² φ − 1)ρ²e^(−ρ)', { s: 18 }) +
      [['(a)', 'The largest value of s₁? Its level sets below that?'], ['(b)', 'Which one is zero on a sphere about the origin?'], ['(c)', 'What happens to each as ρ → ∞?'],
        ['(d)', 'd₃ ≥ 0 on the z-axis and inside a double cone around it: sketch it.'], ['(e)', 'Is d₃ positive or negative outside that cone?']].map(([l, s], i) =>
        qrow(160, 210 + i * 40, l, s, { s: 17, m: 0 })).join('')) + pause('Try it.') });

  add({ s: 8, d: 28, ti: 'W1: (a)–(c) the size', b: '3.P6.W1',
    tech: 'Working on the left. Right: each function along a ray from the origin, against ρ: s₁ (amber) from 1 down to 0; a dashed level c meeting it at ρ = ln(1/c); s₂ (teal) crossing zero at ρ = 1; d₃ on the z-axis (lilac); all three flattening to 0. Toolkit row "surfaces" glows.',
    mo: ['The strip; the axes, ρ across.', '(a) s₁ = e^(−ρ) ≤ 1, largest at the origin.', 'e^(−ρ) = c at ρ = ln(1/c): each level set is a sphere.', '(b) s₂ = 0 on the sphere ρ = 1.', '(c) all three → 0 as ρ → ∞.'],
    vo: 'e to the minus rho is largest at the origin, where it\'s one, and each lower level set is a sphere: rho equals the log of one over c. s two is zero on the unit sphere, where its factor one minus rho vanishes. And far out, all three go to zero, because the exponential beats any power.',
    why: 'Answers the size questions from ρ alone.',
    svg: () => {
      const M = XY(610, 392, 55, 220), c0 = 0.3, rc = Math.log(1 / c0);
      return tag(6) + strip('s₁ = e^(−ρ),  s₂ = (1 − ρ)ρe^(−ρ),  d₃ = (3 cos² φ − 1)ρ²e^(−ρ).  (a)–(c)') + kit(KH, 3) +
        grid(M, 0, 6.4, -0.4, 1.15, { nogrid: 1, xl: 'ρ' }) + t(M(0, 1)[0] - 8, M(0, 1)[1] + 4, '1', { a: 'end', s: 12, c: 'd' }) +
        frag(1, fm(40, 165, 's₁ = e^(−ρ) ≤ 1 = s₁(0)', { s: 17 }) + ans(50, 212, '(a)  max 1, at the origin', 18) +
          curve(M, samp(r => [r, Math.exp(-r)], 0, 6.3, 60), 'a', { sw: 2.8 }) + t(M(0.25, 0.9)[0] + 8, M(0.25, 0.9)[1], 's₁', { s: 14, c: 'a', w: 700 })) +
        frag(2, fm(40, 262, 'e^(−ρ) = c  ⇔  ρ = ln(1/c)', { s: 17 }) + jt(40, 287, 'each level set, 0 < c < 1, is a sphere') +
          seg(M, [0, c0], [rc, c0], 'a', { dash: 1, sw: 1.5 }) + seg(M, [rc, c0], [rc, 0], 'a', { dash: 1, sw: 1.5 }) + dot(M, [rc, c0], 'a', { r: 4 }) +
          t(M(0, c0)[0] - 8, M(0, c0)[1] + 4, 'c', { a: 'end', s: 13, c: 'a', it: 1 }) + t(M(rc, 0)[0], M(rc, 0)[1] + 16, 'ln(1/c)', { a: 'middle', s: 12, c: 'a' })) +
        frag(3, ans(50, 335, '(b)  s₂ = 0 on the sphere ρ = 1', 18) + jt(40, 360, 's₁ is never 0; d₃ is 0 on cones, not spheres') +
          curve(M, samp(r => [r, (1 - r) * r * Math.exp(-r)], 0, 6.3, 80), 'c', { sw: 2.5 }) + dot(M, [1, 0], 'c', { r: 4.5 }) +
          t(M(1, 0)[0] + 6, M(1, 0)[1] - 8, 'ρ = 1', { s: 12, c: 'c' }) + t(M(2.6, -0.32)[0], M(2.6, -0.32)[1] + 18, 's₂', { a: 'middle', s: 14, c: 'c', w: 700 })) +
        frag(4, ans(50, 410, '(c)  all three → 0 as ρ → ∞', 18) + jt(40, 435, 'e^(−ρ) shrinks faster than any power of ρ grows') +
          curve(M, samp(r => [r, 2 * r * r * Math.exp(-r)], 0, 6.3, 80), 'v', { sw: 2.5 }) + t(M(2, 1.08)[0], M(2, 1.08)[1] - 8, 'd₃ on the z-axis', { a: 'middle', s: 12, c: 'v', w: 700 }) +
          t(M(6.3, 0)[0] - 4, M(6.3, 0)[1] - 12, '→ 0', { a: 'end', s: 13, c: 'g', w: 700 }));
    } });

  add({ s: 8, d: 27, ti: 'W2: (d)–(e) the shape', b: '3.P6.W2, 3.P6.T',
    tech: 'Working on the left. Right: a slice through the z-axis. The double cone of half-angle 54.7° (dashed), the regions inside it tinted amber "+", the regions outside tinted blue "−", and the angle 54.7° marked from the z-axis. Toolkit row "surfaces" glows.',
    mo: ['The strip; a slice through the z-axis.', 'ρ²e^(−ρ) > 0, so the sign of d₃ is the sign of 3 cos² φ − 1.', 'That is ≥ 0 when |cos φ| ≥ 1/√3: φ ≤ 54.7° or φ ≥ 125.3°.', '(d) inside a double cone of half-angle ≈ 54.7°.', '(e) negative outside it.', 'Banner: in plain words.'],
    vo: 'd three\'s sign is the sign of three cos squared phi minus one. That\'s positive when cos squared phi is more than a third: within about fifty-five degrees of the z axis, up or down. A double cone. Outside it, around the equator, d three is negative.',
    why: 'Answers the shape questions from φ alone.',
    svg: () => {
      const M = plane(800, 292, 125), k = 1.35, h = k / Math.SQRT2, a = Math.acos(1 / Math.sqrt(3));
      return tag(6) + strip('d₃ = (3 cos² φ − 1)ρ²e^(−ρ).  (d) where is d₃ ≥ 0?  (e) and outside it?') + kit(KH, 3) +
        grid(M, -k, k, -k, k, { nogrid: 1, xl: 'x', yl: 'z' }) + t(800, 488, 'a slice through the z-axis', { a: 'middle', s: 12, c: 'd' }) +
        frag(1, fm(40, 165, 'ρ²e^(−ρ) > 0, so d₃ has the sign of 3 cos² φ − 1', { s: 15 })) +
        frag(2, fm(40, 215, '3 cos² φ ≥ 1  ⇔  |cos φ| ≥ 1/√3', { s: 17 }) + fm(40, 250, '⇔  φ ≤ 54.7°  or  φ ≥ 125.3°', { s: 17 })) +
        frag(3, ans(50, 305, '(d)  inside a double cone, half-angle ≈ 54.7°', 16) +
          poly(M, [[0, 0], [k, h], [k, k], [-k, k], [-k, h]], 'a', { fo: 0.2, sw: 0.01 }) + poly(M, [[0, 0], [k, -h], [k, -k], [-k, -k], [-k, -h]], 'a', { fo: 0.2, sw: 0.01 }) +
          seg(M, [-k, -h], [k, h], 'a', { dash: 1, sw: 1.8 }) + seg(M, [-k, h], [k, -h], 'a', { dash: 1, sw: 1.8 }) +
          arc(M, [0, 0], PI / 2 - a, PI / 2, 55, 'a', { sw: 2 }) + t(M(0.38, 0.62)[0], M(0.38, 0.62)[1], '54.7°', { s: 12, c: 'a', w: 700 }) +
          t(M(0, 1.05)[0] + 30, M(0, 1.05)[1], '+', { a: 'middle', s: 30, c: 'a', w: 800 }) + t(M(0, -1.05)[0] + 30, M(0, -1.05)[1] + 10, '+', { a: 'middle', s: 30, c: 'a', w: 800 })) +
        frag(4, ans(50, 360, '(e)  negative outside it', 16) + jt(40, 386, '0 at the origin and on the cone itself') +
          poly(M, [[0, 0], [k, h], [k, -h]], 'b', { fo: 0.2, sw: 0.01 }) + poly(M, [[0, 0], [-k, h], [-k, -h]], 'b', { fo: 0.2, sw: 0.01 }) +
          t(M(1.0, 0)[0], M(1.0, 0)[1] - 12, '−', { a: 'middle', s: 32, c: 'b', w: 800 }) + t(M(-1.0, 0)[0], M(-1.0, 0)[1] - 12, '−', { a: 'middle', s: 32, c: 'b', w: 800 })) +
        bn(5, 'In spherical coordinates, a factor of ρ sets the size and a factor of φ sets the shape.');
    } });

  /* ============ I · Toolkit: complex numbers as points ============ */
  add({ s: 9, d: 30, ti: 'Toolkit: complex numbers as points', b: '3.I',
    tech: 'The card builds row by row, with sketches: a blue point labelled x + iy; two lilac arrows and their amber product, whose angle is the sum. Then the card shrinks to the corner for problem 7.',
    mo: ['The title.', 'Row 1: z = x + iy is the point (x, y), with the rule for multiplying.', 'Row 2: |z| is the length of the point; the triangle inequality.', 'Row 3: polar form: multiplying multiplies lengths and adds angles.', 'Row 4: a continuous function on a closed, bounded set has a minimum there.', 'The card shrinks to the corner.'],
    vo: 'The last toolkit is for the last problem. A complex number x plus i y is just the point x, y, with this rule for multiplying. Its size is the length of that point. In polar form, multiplying multiplies the lengths and adds the angles. And a continuous function on a closed, bounded set has a minimum.',
    why: 'Everything problem 7 needs, in one place.',
    svg: () => {
      const m0 = plane(845, 150, 24), m2 = plane(850, 330, 34);
      const pc = (r, a) => [r * Math.cos(a), r * Math.sin(a)];
      return toolkit('Complex numbers as points', [
        ['points', 'b', 'z = x + iy  is the point (x, y)', '(x + iy)(u + iv) = (xu − yv) + i(yu + xv)'],
        ['size', 'c', '|z| = ‖(x, y)‖      |z + w| ≤ |z| + |w|', 'the length of the point, and the triangle inequality'],
        ['polar form', 'v', 'z = r(cos θ + i sin θ)', 'multiplying multiplies the lengths and adds the angles'],
        ['lowest value', 'a', 'continuous on a closed, bounded set  ⇒  a minimum', 'the extreme value theorem'],
      ], KI, {
        0: seg(m0, [-0.3, 0], [2.4, 0], '#4a505c', { sw: 1.2 }) + seg(m0, [0, -0.3], [0, 1.4], '#4a505c', { sw: 1.2 }) + dot(m0, [1.6, 0.9], 'b', { r: 4.5, l: 'x + iy', ls: 12, lo: [8, -6] }),
        2: seg(m2, [-0.3, 0], [2.2, 0], '#4a505c', { sw: 1.2 }) + seg(m2, [0, -0.3], [0, 1.9], '#4a505c', { sw: 1.2 }) +
          vec(m2, [0, 0], pc(1.1, 0.35), 'v', { sw: 2, h: 8 }) + vec(m2, [0, 0], pc(1.3, 0.75), 'v', { sw: 2, h: 8 }) + vec(m2, [0, 0], pc(1.43, 1.1), 'a', { sw: 2.4, h: 9 }),
      });
    } });

  /* ============ P7 · Every polynomial has a root ============ */
  add({ s: 10, d: 26, ti: 'Q: every polynomial has a root', b: '3.P7.Q',
    tech: Q + ' The card lists the seven steps (a)–(g). The pause cue suggests trying step (d) or (g).',
    mo: QMO('The card: p(z), and the seven steps.'),
    vo: 'Last problem, the big one: every polynomial with complex coefficients has a root. Here\'s the plan in seven steps: continuity, roots, sizes, growth far out, a smallest value, an expansion around it, and a contradiction. Your turn: try the growth step, d, or the push in g. [4 s]',
    why: 'The payoff: a classic proof built from this video\'s tools.',
    svg: () => tag(7) + qcard('p(z) = p₀ + p₁z + ⋯ + pₙzⁿ,  n > 0,  pₙ ≠ 0,  complex coefficients.',
      t(485, 142, 'Prove that p has a root, in seven steps:', { a: 'middle', s: 17, c: 'd' }) +
      [['(a)', 'polynomials are continuous'], ['(b)', 'every complex number has k-th roots'], ['(c)', '|z| is continuous, and |zw| = |z||w|'],
        ['(d)', '|p(z)| → ∞ as |z| → ∞'], ['(e)', 'if p has no root, |p| has a smallest value m > 0, at some point a'],
        ['(f)', 'p can be written in powers of z − a'], ['(g)', 'push |p| below m near a: a contradiction']].map(([l, s], i) =>
        qrow(170, 180 + i * 32, l, s, { s: 17, m: 0, c: i === 3 || i === 6 ? 'a' : 'i' })).join('')) + pause('Your turn: try (d) or (g).') });

  add({ s: 10, d: 32, ti: 'W1: (a)–(c) the tools', b: '3.P7.W1',
    tech: 'Working on the left, one short block per step. Right, at (b): w (amber) at angle ψ, and its cube root z (lilac) at angle ψ/3, with z² (faint) between; three equal teal angle arcs show the angles adding back up to ψ. Toolkit rows "points", "polar form", "size" glow in turn.',
    mo: ['The strip.', '(a) multiplication is polynomial in the coordinates: polynomials are continuous.', '(b) a k-th root: the k-th root of the length, a k-th of the angle.', '(c) |z| is the norm, so continuous; lengths multiply, so |zw| = |z||w|.'],
    vo: 'Multiplication is made of products and sums of the coordinates, so it\'s continuous, and so is every polynomial. To take a k-th root, take the k-th root of the length and a k-th of the angle: multiply it by itself k times and the angles add back up. And the size of z is just the norm, while sizes multiply because lengths multiply.',
    why: 'Three short facts the proof leans on.',
    svg: () => {
      const M = plane(810, 330, 95), R = 1.7, psi = 2.1, r = Math.cbrt(R);
      const pc = (q, a) => [q * Math.cos(a), q * Math.sin(a)];
      return tag(7) + strip('Every polynomial has a root.  (a) continuity  (b) roots  (c) sizes') + kit(KI, 0) +
        frag(1, fm(40, 150, '(x + iy)(u + iv) = (xu − yv) + i(yu + xv)', { s: 15 }) + jt(40, 174, 'both parts are polynomials in x, y, u, v') +
          ans(50, 212, '(a)  products, powers, polynomials: continuous', 15)) +
        frag(2, fm(40, 262, 'w = R(cos ψ + i sin ψ)', { s: 16 }) + fm(40, 292, 'z = R^(1/k)(cos(ψ/k) + i sin(ψ/k))', { s: 16 }) +
          ans(50, 335, '(b)  zᵏ = w: the angles add back up to ψ', 15) +
          grid(M, -1.4, 2.0, -0.4, 1.9, { nogrid: 1 }) + vec(M, [0, 0], pc(R, psi), 'a', { sw: 2.6, l: 'w', ls: 16, lo: [-18, -6] }) +
          vec(M, [0, 0], pc(r * r, 2 * psi / 3), 'v', { sw: 1.6, op: 0.5, l: 'z²', ls: 13, lo: [4, -6] }) + vec(M, [0, 0], pc(r, psi / 3), 'v', { sw: 2.6, l: 'z', ls: 16 }) +
          arc(M, [0, 0], 0, psi / 3, 30, 'c', { sw: 2 }) + arc(M, [0, 0], psi / 3, 2 * psi / 3, 40, 'c', { sw: 2 }) + arc(M, [0, 0], 2 * psi / 3, psi, 50, 'c', { sw: 2 }) +
          t(940, 400, 'k = 3: three equal angles make ψ', { a: 'end', s: 12, c: 'c' })) +
        frag(3, fm(40, 385, '|z| = ‖(x, y)‖: continuous;   |zw| = r₁r₂ = |z||w|', { s: 15 }) + ans(50, 428, '(c)  ✓', 16));
    } });

  add({ s: 10, d: 28, ti: 'W2: (d) growth far out', b: '3.P7.W2',
    tech: 'Working on the left. Right: the landscape of |p| over the disk |z| ≤ 2 for p = z² + 1 (amber wireframe), with the rim ring at |z| = 2 highlighted at the last step: "rising at the rim". Toolkit row "size" glows.',
    mo: ['The strip; the landscape of |p|.', 'Past radius 1, every lower power is at most |z|ⁿ⁻¹.', 'So the lower terms add up to at most P|z|ⁿ⁻¹.', 'The top term wins: |p(z)| ≥ |z|ⁿ⁻¹(|pₙ||z| − P) → ∞.', 'The landscape rises at the rim.'],
    vo: 'Past radius one, every lower power is at most the n minus first, so the lower terms together are at most P times z to the n minus one, where P adds up the sizes of the coefficients. The top term is bigger by a whole factor of z. So far out, the polynomial\'s size grows without bound.',
    why: 'Far out, the top term wins.',
    svg: () => {
      const M = iso(800, 395, 62);
      return tag(7) + strip('(d) |p(z)| → ∞ as |z| → ∞') + kit(KI, 1) +
        axes3(M, [2.6, 2.6, 2.6]) + wire(M, pz, { r1: 2, zk: 0.4, rings: [0.5, 1, 1.5, 2], spokes: 24, op: 0.4, op2: 0.7 }) +
        t(965, 140, 'height |p(z)|, for p = z² + 1', { a: 'end', s: 13, c: 'a' }) +
        frag(1, fm(40, 160, 'for |z| > 1:  |z|ʲ ≤ |z|ⁿ⁻¹  when j ≤ n − 1', { s: 16 })) +
        frag(2, fm(40, 215, '|pₙ₋₁zⁿ⁻¹ + ⋯ + p₀| ≤ P|z|ⁿ⁻¹', { s: 17 }) + jt(40, 240, 'P = |pₙ₋₁| + ⋯ + |p₀|')) +
        frag(3, fm(40, 290, '|p(z)| ≥ |pₙ||z|ⁿ − P|z|ⁿ⁻¹', { s: 17 }) + jt(330, 290, 'the triangle inequality, backwards') +
          fm(110, 325, '= |z|ⁿ⁻¹(|pₙ||z| − P)  →  ∞', { s: 17 }) + ans(50, 380, '(d)  |p(z)| → ∞  as  |z| → ∞', 18)) +
        frag(4, curve(M, samp(th => [2 * Math.cos(th), 2 * Math.sin(th), 0.4 * pz(2, th)], 0, 2 * PI, 96), 'a', { sw: 3 }) +
          t(960, 470, 'rising at the rim', { a: 'end', s: 13, c: 'a', w: 700 }));
    } });

  add({ s: 10, d: 28, ti: 'W3: (e) a lowest point', b: '3.P7.W3',
    tech: 'Working on the left. Right, seen from above: a dashed circle |z| = R with "|p| > |p(0)| out here" outside it; then the closed disk |z| ≤ R (blue, solid edge); then the lowest point a (amber) inside it, and 0 (grey). Toolkit row "lowest value" glows.',
    mo: ['The strip.', 'Pick R so that |p(z)| > |p(0)| whenever |z| > R.', 'On the closed disk |z| ≤ R, |p| has a minimum, at some a.', 'Outside, |p| > |p(0)| ≥ |p(a)|: m = |p(a)| is the smallest anywhere.', 'If p has no root, m > 0.'],
    vo: 'Go far enough out that the size is bigger than at the origin. On the closed disk inside, the size has a minimum, at some point a. Outside the disk it\'s bigger than at zero, so a\'s value is the smallest anywhere. Call it m. If there\'s no root, m is positive. Now we\'ll show that\'s impossible.',
    why: 'Pins down a lowest point to aim at.',
    svg: () => {
      const M = plane(800, 300, 65);
      return tag(7) + strip('(e) if p has no root, |p| has a smallest value m > 0, at some point a') + kit(KI, 3) +
        grid(M, -2.6, 2.6, -2.6, 2.6, { nogrid: 1 }) + dot(M, [0, 0], 'd', { r: 4, l: '0', ls: 13, lo: [6, 16] }) +
        frag(1, fm(40, 165, 'pick R:  |p(z)| > |p(0)|  for |z| > R', { s: 17 }) + jt(40, 190, 'by (d)') +
          circ(M, [0, 0], 2, 'd', { nofill: 1, dash: 1, sw: 1.6 }) + t(965, 470, '|p| > |p(0)| out here', { a: 'end', s: 13, c: 'a' })) +
        frag(2, fm(40, 240, 'on the closed disk |z| ≤ R:  |p| has a minimum, at a', { s: 15 }) + jt(40, 265, 'continuous on a closed, bounded set') +
          circ(M, [0, 0], 2, 'b', { fo: 0.12, sw: 2.2 }) + t(M(0, 2)[0], M(0, 2)[1] - 8, '|z| ≤ R', { a: 'middle', s: 13, c: 'b' }) +
          dot(M, [-0.8, 0.9], 'a', { r: 5.5, l: 'a', ls: 15, lo: [9, -8] })) +
        frag(3, fm(40, 315, 'outside:  |p| > |p(0)| ≥ |p(a)|', { s: 17 }) + ans(50, 365, 'm = |p(a)|: the smallest value anywhere', 17)) +
        frag(4, ans(50, 420, 'no root  ⇒  m > 0', 18) + jt(270, 420, 'now we show this is impossible', { c: 'r' }));
    } });

  add({ s: 10, d: 45, ti: 'W4: (f)–(g) push down', b: '3.P7.W4, 3.P7.T',
    tech: 'Working on the left, one line per step. Right: a slice of the supposed landscape through a: a bowl whose lowest point a sits at height m (dashed amber level). At (g) an amber arrow steps from a to a + εh, and the value there lands below the m line: a red ✗ "below the minimum". Toolkit rows "polar form" (choosing h), then "lowest value", glow.',
    mo: ['The strip; the bowl with lowest value m at a.', '(f) expand about a: p(z) = p(a) + c₁(z − a) + ⋯ + cₙ(z − a)ⁿ.', 'c = cₖ, the first nonzero one; choose h with hᵏ = −p(a)/c.', 'p(a + εh) = p(a)(1 − εᵏ) + higher powers of ε.', 'So |p(a + εh)| < m for small ε: a contradiction. ✗', 'So m = 0: p has a root.', 'Banner: in plain words.'],
    vo: 'Any polynomial can be rewritten in powers of z minus a. Let c times z minus a to the k be the first term after the constant. Using roots, pick h so that c times h to the k is exactly minus p of a. Then stepping a tiny epsilon in the direction h gives p of a times one minus epsilon to the k, plus terms that are even smaller. That\'s smaller than m, which was supposed to be the minimum. The only way out is m equals zero: p has a root.',
    why: 'The contradiction that forces a root.',
    svg: () => {
      const M = XY(800, 440, 90, 90), m = 0.9;
      return tag(7) + strip('(f) expand about a   (g) push |p| below m: a contradiction') + kit(KI, 2) +
        grid(M, -1.7, 1.7, -0.1, 3.0, { nogrid: 1 }) + t(M(0, 3.0)[0] + 8, M(0, 3.0)[1] + 4, '|p|', { s: 13, c: 'd', it: 1 }) +
        curve(M, samp(x => [x, m + 0.65 * x * x], -1.6, 1.6, 60), 'a', { sw: 2.6, dash: 1 }) + seg(M, [-1.7, m], [1.7, m], 'a', { dash: 1, sw: 1.2 }) +
        t(M(1.7, m)[0], M(1.7, m)[1] + 16, 'm', { a: 'end', s: 14, c: 'a', it: 1, w: 700 }) + dot(M, [0, m], 'a', { r: 5, l: 'a', ls: 15, lo: [-16, -10] }) +
        t(800, 470, 'the supposed lowest point', { a: 'middle', s: 12, c: 'd' }) +
        frag(1, fm(40, 150, 'p(z) = p(a) + c₁(z − a) + ⋯ + cₙ(z − a)ⁿ', { s: 15 }) + jt(40, 174, 'substitute z = a + (z − a) and expand')) +
        frag(2, fm(40, 220, 'c = cₖ: the first nonzero one after p(a)', { s: 15 }) + fm(40, 250, 'choose h with  hᵏ = −p(a)/c', { s: 15 }) + jt(330, 250, 'by (b)')) +
        frag(3, fm(40, 300, 'p(a + εh) = p(a) + cεᵏhᵏ + ⋯', { s: 15 }) + fm(110, 328, '= p(a)(1 − εᵏ) + (higher powers of ε)', { s: 15 }) +
          arr(M(0, m)[0], M(0, m)[1], M(0.55, m)[0], M(0.55, m)[1], 'a', { sw: 2.4, h: 9 }) + t(M(0.3, m)[0], M(0.3, m)[1] + 18, 'εh', { a: 'middle', s: 13, c: 'a', w: 700 })) +
        frag(4, fm(40, 375, '|p(a + εh)| ≤ m(1 − εᵏ) + (smaller)  <  m', { s: 15 }) + cross(470, 378, 'r', 22) + jt(40, 400, 'but m was the smallest value', { c: 'r' }) +
          dot(M, [0.55, 0.45], 'r', { r: 5.5 }) + seg(M, [0.55, m], [0.55, 0.45], 'r', { dash: 1, sw: 1.5 }) + t(M(0.55, 0.45)[0] + 10, M(0.55, 0.45)[1] + 5, 'below m ✗', { s: 13, c: 'r', w: 700 })) +
        frag(5, ans(50, 445, 'so m = 0:  p has a root  ✓', 18)) +
        bn(6, 'A polynomial\'s size can always be pushed lower unless it is already zero, so its lowest point is a root.');
    } });

  /* ============ S1 · Outro ============ */
  add({ s: 11, d: 18, ti: 'Seven answers', b: '3.S1',
    tech: 'The seven green answer boxes, each shrunk to a small tile with its problem number and a ✓, fill a row in order (about 0.15 s apart), tinted by group. Then the title card comes up, with the countdown ring as its logo, and holds ~1.5 s.',
    mo: ['The frame clears.', 'Seven ticks fill a row.', 'Title: Pause and Map: Round Coordinates, with the ring as its logo.'],
    vo: "That's all seven. If one tripped you up, go back to its four seconds and try it again before you watch the answer.",
    why: 'Closes the loop on the promise, and invites a second try.',
    svg: () => frag(1, [...Array(7)].map((_, k) => { const x = 125 + k * 110, y = 140;
      return box(x, y, 90, 48, k < 3 ? 'b' : k < 6 ? 'c' : 'v', { fo: 0.08 }) + t(x + 30, y + 31, String(k + 1), { a: 'middle', s: 18, w: 700 }) + check(x + 64, y + 32, 'g', 20); }).join('')) +
      frag(2, ring(500, 380, 4, { r: 30 }) + t(500, 470, 'Pause and Map', { a: 'middle', s: 44, w: 800 }) + t(500, 506, 'Round Coordinates', { a: 'middle', s: 22, c: 'b', w: 700 })) });

  let acc = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = acc; acc += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: acc };
})(typeof window !== 'undefined' ? window : globalThis);
