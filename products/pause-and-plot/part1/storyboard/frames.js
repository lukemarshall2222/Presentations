/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen · b: outline beat ids
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions its source text. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, fm, box, pill, arr, line, frag, fragOut, stamp, check, cross, ring, plane, grid, vec, dot, poly, seg, rmark, skew,
    cells, machine, banner } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Intro', fam: 'in' },
    { id: 'A', name: 'Toolkit: vectors in the plane', fam: 'tk' },
    { id: 'P1', name: 'Measure c', fam: 've' },
    { id: 'P2', name: 'A tilted pair', fam: 've' },
    { id: 'P3', name: 'A linear function from two values', fam: 'li' },
    { id: 'P4', name: "Why it's a parallelogram", fam: 've' },
    { id: 'P5', name: 'A triangle of arrows', fam: 've' },
    { id: 'P6', name: 'Is u₁ − 8u₂ linear?', fam: 'li' },
    { id: 'P7', name: 'A vector equation as a system', fam: 've' },
    { id: 'P8', name: 'Two addresses for one point', fam: 've' },
    { id: 'P9', name: 'Three points on a circle', fam: 've' },
    { id: 'P10', name: 'One value, one sign', fam: 'li' },
    { id: 'B', name: 'Toolkit: length and the dot product', fam: 'tk' },
    { id: 'P11', name: "The dot product's two rules", fam: 'me' },
    { id: 'P12', name: 'Which are unit vectors?', fam: 'me' },
    { id: 'P13', name: 'Find the vector C', fam: 'li' },
    { id: 'P14', name: 'The square of a sum', fam: 'me' },
    { id: 'P15', name: 'Coefficients by dot product', fam: 'me' },
    { id: 'P16', name: 'Turn the axes', fam: 'me' },
    { id: 'S1', name: 'Outro', fam: 'in' },
  ];

  /* ---------- the frame template ---------- */
  const N = 16;
  const len = s => [...String(s)].length;
  // a small grey caption
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  // a step's reason: small grey text
  const jt = (x, y, s, o = {}) => t(x, y, s, { s: 13, c: 'd', ...o });
  // problem tag, top left
  const tag = k => pill(24, 14, `Problem ${k} of ${N}`, 'a', { s: 14, h: 30 });
  // question card (Q frames): slate card, the prompt across its top, the body inside
  const qcard = (prompt, body, h = 334) => box(90, 66, 790, h, 's', { fo: 0.07 }) + t(485, 108, prompt, { a: 'middle', s: 20, w: 600 }) + body;
  // the pause: the countdown ring in the corner and the spoken cue along the bottom
  const pause = (cue, f = 1) => frag(f, ring(930, 62, 4, { l: 'pause · 4 s' }) + t(485, 466, cue, { a: 'middle', s: 20, c: 'a', w: 700 }));
  // a lettered row of the question card
  const qrow = (x, y, lab, s, o = {}) => t(x - 44, y, lab, { s: 17, c: 'd' }) + fm(x, y, s, { s: 22, ...o });
  // question strip (work frames)
  const strip = text => box(24, 56, 760, 40, 's', { fo: 0.07 }) + t(40, 82, text, { s: 14, m: 1, c: 'p' });
  // the toolkit, small, top right; row hi glows amber
  const KA = ['vectors', 'the picture', 'combinations', 'linear functions'];
  const KB = ['norm', 'dot product', 'the identity', 'angle · orthogonal', 'ℓ(U) = C · U', 'turning the axes'];
  const kit = (rows, hi) => box(800, 10, 176, 26 + rows.length * 16, 'k', { fo: 0.25 }) + t(812, 27, 'toolkit', { s: 11, c: 'd', w: 700 }) +
    rows.map((r, i) => i === hi ? `<circle cx="815" cy="${41 + i * 16}" r="3" fill="${D.col('a')}"/>` + t(824, 45 + i * 16, r, { s: 11, c: 'a', w: 700 })
      : t(824, 45 + i * 16, r, { s: 11, c: 'd' })).join('');
  // the green answer box around a mono formula
  const ans = (x, y, s, size = 20, o = {}) => box(x - 10, y - size * 0.95, len(s) * size * 0.6 + 20, size * 1.4, 'g', { fo: 0.1 }) + fm(x, y, s, { s: size, c: o.c || 'i' });
  // the takeaway banner as a fragment
  const bn = (f, text) => frag(f, banner(text));
  // a circular arc with an arrowhead, angles in degrees (counterclockwise in math)
  const carc = (cx, cy, r, a1, a2, c = 'a', o = {}) => {
    const p = a => [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)].map(D.n1);
    const [x1, y1] = p(a1), [x2, y2] = p(a2 - 4), [x3, y3] = p(a2), [x0, y0] = p(a2 - 10);
    return `<path d="M${x1} ${y1} A${r} ${r} 0 ${Math.abs(a2 - a1) > 180 ? 1 : 0} 0 ${x2} ${y2}" fill="none" stroke="${D.col(c)}" stroke-width="${o.sw || 2.5}"/>` +
      arr(x0, y0, x3, y3, c, { sw: 0.1, h: 12 }) + (o.l ? t(...p((a1 + a2) / 2).map((v, i) => v + (o.lo ? o.lo[i] : 0)), o.l, { s: 14, c, w: 700, a: 'middle' }) : '');
  };

  const F = [];
  const add = f => F.push(f);
  const Q = 'Template Q frame: problem tag, question card, then the pause: the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  const QMO = (card) => [card, 'Your turn: the ring counts 4, 3, 2, 1.'];

  /* ============ S0 · Intro ============ */
  add({ s: 0, d: 20, ti: 'How this works', b: '1.S0',
    tech: 'Title and subtitle type in. The four boxes of the strip pop in left to right with their arrows. The ring then runs one quick demo count (about 0.4 s per number, not the real 4 s).',
    mo: ['Title: Pause and Plot: In the Plane.', 'The strip: the question → 4 s to try → the answer → in plain words.', 'The ring demonstrates one quick count: 4, 3, 2, 1.'],
    vo: "Sixteen problems on vectors in the plane. For each one, I'll read the question, then give you four seconds of quiet. That's your cue to pause the video and work it out. Then we'll go through it together.",
    why: 'Sets the rhythm of the whole video once, so every later pause is expected.',
    svg: () => t(500, 130, 'Pause and Plot', { a: 'middle', s: 54, w: 800 }) + t(500, 178, 'In the Plane', { a: 'middle', s: 28, c: 'b', w: 700 }) +
      t(500, 212, 'sixteen worked problems on vectors, length and the dot product', { a: 'middle', s: 17, c: 'd' }) +
      frag(1, [['the question', 's'], ['4 s to try', 'a'], ['the answer', 'g'], ['in plain words', 'p']].map(([l, c], i) =>
        box(70 + i * 230, 260, 170, 70, c, { fo: 0.1, l, ls: 17 }) + (i < 3 ? arr(246 + i * 230, 295, 294 + i * 230, 295, 'd') : '')).join('')) +
      frag(2, ring(500, 420, 4, { l: 'pause the video now' })) });

  /* ============ A · Toolkit: vectors in the plane ============ */
  const MA = plane(806, 262, 30);
  add({ s: 1, d: 30, ti: 'Toolkit: vectors in the plane', b: '1.A',
    tech: 'A slate card builds row by row, one row per sentence of the VO. A small parallelogram sketch (0, U, U + V, V) sits at the right of the "picture" row, with a dashed copy of V − U drawn from U to V. Coefficients in amber, the linear-function row in lilac. At the end the whole card shrinks into the top-right corner, where it stays as the mini toolkit for problems 1–10; there, the row in use glows amber.',
    mo: ['The empty card: Vectors in the plane.', 'Vectors: pairs, scaled and added entry by entry.', 'The picture: a parallelogram; the arrow from P to Q is Q − P.', 'Combinations and independence.', 'Linear functions: they respect scaling and adding; every one is px + qy.', 'The card shrinks to the top-right corner.'],
    vo: "Here's what this first set needs. Vectors are pairs of numbers, scaled and added entry by entry. A combination is a U plus b V, and two vectors are independent when only the zero combination gives zero. And a linear function respects scaling and adding. Every one of them is p x plus q y.",
    why: 'The video is standalone: every fact problems 1–10 use is on this card, so no answer leans on anything unseen.',
    svg: () => {
      const rows = [
        ['vectors', 'b', ['U = (u₁, u₂)   {a|c}U = ({a|c}u₁, {a|c}u₂)   U + V = (u₁ + v₁, u₂ + v₂)'], 'cU lies on the line through 0 and U, |c| times as far out'],
        ['the picture', 'b', ['0, U, U + V, V: the corners of a parallelogram'], 'an arrow can start anywhere: the arrow from P to Q is Q − P'],
        ['combinations', 'a', ['{a|a}U + {a|b}V    independent: only 0U + 0V gives 0'], 'otherwise one of the two is a multiple of the other'],
        ['linear functions', 'v', ['ℓ({a|c}U) = {a|c}ℓ(U)    ℓ(U + V) = ℓ(U) + ℓ(V)'], 'every one has the form ℓ(x, y) = px + qy'],
      ];
      return t(500, 48, 'Vectors in the plane', { a: 'middle', s: 26, w: 800 }) + box(60, 70, 880, 400, 'k', { fo: 0.04 }) +
        rows.map(([lab, c, f, sub], i) => {
          const y = 125 + i * 92;
          return frag(i + 1, t(90, y, lab, { s: 17, c, w: 700 }) + fm(250, y, f[0], { s: 16 }) + t(250, y + 28, sub, { s: 14, c: 'd' }) +
            (i === 1 ? poly(MA, [[0, 0], [3, 0.6], [4, 2.3], [1, 1.7]], 'b', { fo: 0.08, sw: 1.2 }) + vec(MA, [0, 0], [3, 0.6], 'b', { sw: 2, h: 10, l: 'U', ls: 13, lo: [4, 14] }) +
              vec(MA, [0, 0], [1, 1.7], 'b', { sw: 2, h: 10, l: 'V', ls: 13, lo: [-16, -4] }) + vec(MA, [3, 0.6], [1, 1.7], 'b', { sw: 1.6, h: 9, dash: 1, l: 'V − U', ls: 12, lo: [16, 22] }) : ''));
        }).join('') + frag(5, kit(KA, -1) + t(940, 494, 'then the card shrinks to the top-right corner', { a: 'end', s: 13, c: 'a' }));
    } });

  /* ============ P1 · Measure c ============ */
  // the source picture to scale: U at (41.10, 7.09), cU at (143.85, 24.80), −U at (−40.39, −7.09), times 3.2
  const P1 = { U: [131.52, -22.69], cU: [460.32, -79.36], mU: [-129.25, 22.69] };
  const P1TH = Math.atan2(22.69, 131.52), P1L = Math.hypot(131.52, 22.69);
  const p1pic = (ox, oy) => {
    const [ux, uy] = [Math.cos(P1TH), -Math.sin(P1TH)];
    const pt = ([x, y]) => [ox + x, oy + y];
    return line(ox - 170 * ux, oy - 170 * uy, ox + 560 * ux, oy + 560 * uy, 'd', { sw: 1.5 }) +
      [[P1.mU, '−U'], [[0, 0], '0'], [P1.U, 'U'], [P1.cU, 'cU']].map(([p, l]) => {
        const [x, y] = pt(p);
        return `<circle cx="${D.n1(x)}" cy="${D.n1(y)}" r="5.5" fill="${D.col(l === '0' ? 'p' : 'b')}"/>` + t(x - 2, y - 16, l, { a: 'middle', s: 18, c: l === '0' ? 'p' : 'b', w: 700 });
      }).join('');
  };
  // a point d px along the line from 0, offset px below it
  const along = (ox, oy, d, off = 0) => [ox + d * Math.cos(P1TH) + off * Math.sin(P1TH), oy - d * Math.sin(P1TH) + off * Math.cos(P1TH)];
  add({ s: 2, d: 18, ti: 'Q: measure c', b: '1.P1.Q',
    tech: Q + ' The picture is drawn to the exact proportions of the source picture: U at (41.10, 7.09), cU at (143.85, 24.80) and −U at (−40.39, −7.09) from 0, scaled ×3.2 here, so the line keeps its 9.8° slope and c reads as 3.5.',
    mo: QMO('The card: −U, 0, U and cU on one line, with c > 0.'),
    vo: 'Problem one. Here are the points zero, U, and c times U, all on one line. Measure the picture, and estimate the number c. Pause the video and try it. [4 s]',
    why: 'A gentle start: scaling as a picture. The answer is a ratio of two lengths, read off with a ruler.',
    svg: () => tag(1) + qcard('Use a ruler on the picture to estimate c.', p1pic(250, 310) + t(485, 400 - 22, 'c > 0', { a: 'middle', s: 16, c: 'a' })) + pause('Pause the video and try it.') });

  add({ s: 2, d: 28, ti: 'W: step out the unit', b: '1.P1.W, 1.P1.T',
    tech: 'An amber ruler slides onto the line, its 0 under the point 0, tilted with the line. A teal bracket marks 0 to U as one unit. Ticks 1, 2, 3, 4 step out along the ruler one by one (a tick sound each). cU sits on the 3.5 half-tick, which glows amber, and the green box lands. Then a grey dashed bracket from −U to 0: the same unit on the other side. Toolkit row "vectors" glows.',
    mo: ['The line again, with the strip and the mini toolkit.', 'An amber ruler slides on, its 0 at the point 0.', 'Teal bracket: 0 to U is one unit.', 'Ticks 1, 2, 3, 4 step out along the line.', 'cU sits halfway between 3 and 4: c ≈ 3.5.', 'Check: −U is one unit on the other side.', 'Banner: in plain words.'],
    vo: "Use the distance from zero to U as your unit. Step it out along the line: one, two, three, and c U sits halfway to four. So c is about three and a half. c U sits on U's line, c times as far from zero, so c is just a ratio of two lengths.",
    why: 'Turns "c times as far" into a measurement, which is exactly what scaling means.',
    svg: () => {
      const ox = 200, oy = 330;
      const P = (d, off) => along(ox, oy, d, off);
      const rp = [P(-24, 8), P(560, 8), P(560, 38), P(-24, 38)].map(q => q.map(D.n1).join(',')).join(' ');
      const tick = (k, h, c = 'a') => { const [a, b] = P(k * P1L, 8), [c2, d2] = P(k * P1L, h); return line(a, b, c2, d2, c, { sw: 2 }); };
      const lab = (k, s) => { const [x, y] = P(k * P1L, 56); return t(x, y, s, { a: 'middle', s: 15, c: 'a', w: 700 }); };
      const [b0x, b0y] = P(0, -46), [b1x, b1y] = P(P1L, -46), [m0x, m0y] = P(-P1L, -46);
      const [bx, by] = P(P1L / 2, -56), [mx, my] = P(-P1L / 2, -56);
      return tag(1) + strip('Use a ruler on the picture to estimate c.   (−U, 0, U and cU lie on one line)') + kit(KA, 0) + p1pic(ox, oy) +
        frag(1, `<polygon points="${rp}" fill="${D.col('a')}" fill-opacity=".1" stroke="${D.col('a')}" stroke-width="1.5"/>` + tick(0, 30) + lab(0, '0')) +
        frag(2, line(b0x, b0y, b1x, b1y, 'c', { sw: 3 }) + line(b0x, b0y - 7, b0x, b0y + 7, 'c', { sw: 2.5 }) + line(b1x, b1y - 7, b1x, b1y + 7, 'c', { sw: 2.5 }) +
          t(bx, by - 6, '1 unit', { a: 'middle', s: 15, c: 'c', w: 700 })) +
        frag(3, [1, 2, 3, 4].map(k => tick(k, 30) + lab(k, String(k))).join('') + [0.5, 1.5, 2.5].map(k => tick(k, 18)).join('')) +
        frag(4, tick(3.5, 30) + (() => { const [x, y] = P(3.5 * P1L, 74); return t(x, y, '3.5', { a: 'middle', s: 17, c: 'a', w: 800 }); })() +
          ans(640, 452, 'c ≈ 3.5', 26)) +
        frag(5, line(m0x, m0y, b0x, b0y, 'd', { sw: 2, dash: 1 }) + t(mx, my - 6, 'also 1 unit', { a: 'middle', s: 13, c: 'd' }) +
          cap(40, 452, '−U is as far from 0 as U is,\non the other side: the unit is right', { s: 14 })) +
        bn(6, 'cU sits on U\'s line, c times as far from 0, so c is a ratio of two lengths.');
    } });

  /* ============ P2 · A tilted pair ============ */
  const U2 = [1, -1], V2 = [1, 1];
  const M2 = plane(726, 430, 34);
  add({ s: 3, d: 24, ti: 'Q: a tilted pair', b: '1.P2.Q',
    tech: Q + ' U and V are drawn small on a grid at the right of the card.',
    mo: QMO('The card: U = (1, −1), V = (1, 1) and three parts.'),
    vo: "Problem two. U is one, minus one, and V is one, one. First find every a and b that make a U plus b V zero, and conclude they're independent. Then write two, four as a combination of them, and finally any point x, y. Your turn. [4 s]",
    why: 'The first combination problem: the same two equations, solved three times with different right sides.',
    svg: () => {
      const Mq = plane(760, 260, 38);
      return tag(2) + qcard('U = (1, −1) and V = (1, 1).',
        t(140, 170, '(a)', { s: 17, c: 'd' }) + t(184, 170, 'Find all a, b with aU + bV = 0.', { s: 19 }) + t(184, 196, 'Show that U and V are independent.', { s: 19 }) +
        t(140, 250, '(b)', { s: 17, c: 'd' }) + t(184, 250, 'Write (2, 4) as a combination of U and V.', { s: 19 }) +
        t(140, 310, '(c)', { s: 17, c: 'd' }) + t(184, 310, 'Write any (x, y) as a combination of U and V.', { s: 19 }) +
        grid(Mq, -1.6, 2.6, -2, 2.4) + vec(Mq, [0, 0], U2, 'b', { l: 'U', lo: [8, 10] }) + vec(Mq, [0, 0], V2, 'b', { l: 'V', lo: [8, -6] })) + pause('Your turn.');
    } });

  add({ s: 3, d: 40, ti: 'W: (a) and (b)', b: '1.P2.W1',
    tech: 'Working on the left, one line per beat, reasons in small grey. On the right, U and V on a grid. The Skewed Grid on U and V lays down (a square grid turned 45°, slate). Then two arrows chain to (2, 4): one dashed step back along U (−U), three dashed steps along V, and the landing point glows green. Toolkit row "combinations" glows.',
    mo: ['aU + bV worked out entry by entry; U and V on the grid.', '(a): add the two equations: b = 0, then a = 0. Independent.', '(b): add the two equations: b = 3, then a = −1.', 'U and V lay down a grid: a square grid, turned 45°.', 'One step back along U, three along V: we land on (2, 4).'],
    vo: "a U plus b V is a plus b, minus a plus b. Set that to zero and add the two equations: two b is zero, so b is zero, and then a is zero. Only the trivial combination, so they're independent. For two, four, adding gives two b equals six. So b is three, a is minus one.",
    why: 'Shows the algebra and the grid address side by side: −1 and 3 are literally steps along U and V.',
    svg: () => tag(2) + strip('U = (1, −1), V = (1, 1).  (a) aU + bV = 0?  (b) (2, 4)?  (c) any (x, y)?') + kit(KA, 2) +
      frag(3, skew(M2, U2, V2, 8, 's', { clip: [590, 150, 386, 345], op: 0.45 })) +
      grid(M2, -3, 7, -2, 6, { nogrid: 1 }) + vec(M2, [0, 0], U2, 'b', { l: 'U', lo: [8, 12] }) + vec(M2, [0, 0], V2, 'b', { l: 'V', lo: [-22, -4] }) +
      fm(40, 150, 'aU + bV = (a + b, −a + b)', { s: 20 }) +
      frag(1, t(40, 200, '(a)', { s: 16, c: 'd' }) + fm(80, 200, 'a + b = 0,   −a + b = 0', { s: 18 }) +
        fm(80, 234, '2b = 0, so b = 0, then a = 0', { s: 18 }) + jt(410, 234, 'add the equations') +
        ans(90, 282, 'independent', 20) + jt(260, 282, 'only the zero combination')) +
      frag(2, t(40, 340, '(b)', { s: 16, c: 'd' }) + fm(80, 340, 'a + b = 2,   −a + b = 4', { s: 18 }) +
        fm(80, 374, '2b = 6, so b = 3, then a = −1', { s: 18 }) + jt(410, 374, 'add the equations') +
        ans(90, 424, '(2, 4) = −U + 3V', 20)) +
      frag(4, vec(M2, [0, 0], [-1, 1], 'a', { dash: 1, l: '−U', lo: [-30, 0] }) + [0, 1, 2].map(k => vec(M2, [-1 + k, 1 + k], [k, 2 + k], 'a', { dash: 1 })).join('') +
        t(M2(0.5, 2.5)[0] - 34, M2(0.5, 2.5)[1], '3V', { s: 16, c: 'a', w: 700 }) + dot(M2, [2, 4], 'g', { l: '(2, 4)', lo: [10, -6], r: 6 })) });

  add({ s: 3, d: 30, ti: 'W: (c), any point', b: '1.P2.W2, 1.P2.T',
    tech: 'Same grid on the right. The general solution builds on the left; the green box holds the address of any (x, y). Note: write "/2", never "½", in mono (it reads as "%" in JetBrains Mono). On the grid a sample point labelled (x, y) at (3, 1) gets its own address: one step along U, two along V. Grey check line: x = 2, y = 4 gives back (b).',
    mo: ['The same two equations, now with x and y on the right.', 'Add: b = (x + y)/2.', 'Subtract: a = (x − y)/2.', 'The address of any (x, y); a sample point on the grid.', 'Check: x = 2, y = 4 gives a = −1, b = 3, as in (b).', 'Banner: in plain words.'],
    vo: "For a general point, adding the equations gives b, and subtracting gives a. Put in two and four, and you get back the answer to b. Two independent vectors give every point of the plane exactly one address.",
    why: 'Generalises (b): the same two moves solve every right side, so U and V reach the whole plane.',
    svg: () => tag(2) + strip('U = (1, −1), V = (1, 1).  (a) aU + bV = 0?  (b) (2, 4)?  (c) any (x, y)?') + kit(KA, 2) +
      skew(M2, U2, V2, 8, 's', { clip: [590, 150, 386, 345], op: 0.45 }) + grid(M2, -3, 7, -2, 6, { nogrid: 1 }) +
      vec(M2, [0, 0], U2, 'b', { l: 'U', lo: [8, 12] }) + vec(M2, [0, 0], V2, 'b', { l: 'V', lo: [-22, -4] }) +
      t(40, 150, '(c)', { s: 16, c: 'd' }) + fm(80, 150, 'a + b = x,   −a + b = y', { s: 20 }) +
      frag(1, fm(80, 200, '2b = x + y,  b = (x + y)/2', { s: 18 }) + jt(420, 200, 'add')) +
      frag(2, fm(80, 240, '2a = x − y,  a = (x − y)/2', { s: 18 }) + jt(420, 240, 'subtract')) +
      frag(3, ans(60, 304, '(x, y) = ((x − y)/2)U + ((x + y)/2)V', 19) +
        vec(M2, [0, 0], [1, -1], 'a', { dash: 1 }) + vec(M2, [1, -1], [2, 0], 'a', { dash: 1 }) + vec(M2, [2, 0], [3, 1], 'a', { dash: 1 }) + dot(M2, [3, 1], 'g', { l: '(x, y)', lo: [10, -6], r: 6 })) +
      frag(4, fm(80, 362, 'x = 2, y = 4:  a = −1, b = 3', { s: 16, c: 'd' }) + check(400, 363, 'g', 20) + jt(420, 362, 'the answer to (b)')) +
      bn(5, 'Two independent vectors give every point of the plane exactly one address.') });

  /* ============ P3 · A linear function from two values ============ */
  add({ s: 4, d: 15, ti: 'Q: a linear function from two values', b: '1.P3.Q',
    tech: Q + ' A lilac Linear Machine with a "?" on its side sits under the two values.',
    mo: QMO('The card: two values of an unknown linear function.'),
    vo: 'Problem three. Find a linear function that sends one, two to three, and two, three to five. Try it. [4 s]',
    why: 'Uses the fact that every linear function is px + qy: two values give two equations.',
    svg: () => tag(3) + qcard('Find a linear function ℓ from ℝ² to ℝ with',
      fm(485, 180, 'ℓ(1, 2) = 3', { a: 'middle', s: 30 }) + fm(485, 230, 'ℓ(2, 3) = 5', { a: 'middle', s: 30 }) +
      machine(405, 270, { w: 160, h: 86, l: 'ℓ ?', ls: 28 })) + pause('Try it.') });

  add({ s: 4, d: 30, ti: 'W: two values, two equations', b: '1.P3.W, 1.P3.T',
    tech: 'The Linear Machine on the right with "px + qy" on its side. Each feed shows its input cells going in and its output cell coming out, and one equation types in on the left. When p and q are found, the label "px + qy" cross-fades to "x + y". Toolkit row "linear functions" glows.',
    mo: ['The machine: every linear function is px + qy.', 'Two feeds, two equations.', 'Twice the first minus the second: q = 1.', 'Then p = 1.', 'ℓ(x, y) = x + y; the machine\'s label becomes x + y.', 'Checks: 1 + 2 = 3 ✓, 2 + 3 = 5 ✓.', 'Banner: in plain words.'],
    vo: "Every linear function is p x plus q y, so the two values give two equations. Take twice the first minus the second, and q is one. Then p is one too. The function is just x plus y. A linear function on the plane is just two numbers, and two values pin them down.",
    why: 'Shows a linear function as two unknown numbers, found from two values.',
    svg: () => tag(3) + strip('Find a linear function ℓ from ℝ² to ℝ with ℓ(1, 2) = 3 and ℓ(2, 3) = 5.') + kit(KA, 3) +
      machine(650, 190, { w: 170, h: 110 }) + fragOut(4, t(735, 254, 'px + qy', { a: 'middle', s: 24, c: 'v', w: 700, m: 1 })) +
      frag(4, t(735, 254, 'x + y', { a: 'middle', s: 26, c: 'g', w: 700, m: 1 })) +
      fm(40, 160, 'ℓ(x, y) = px + qy', { s: 20, c: 'v' }) +
      frag(1, cells(540, 212, ['1', '2'], { w: 38, h: 30, s: 15 }) + cells(850, 212, ['3'], { w: 38, h: 30, s: 15, c: 'v' }) +
        cells(540, 252, ['2', '3'], { w: 38, h: 30, s: 15 }) + cells(850, 252, ['5'], { w: 38, h: 30, s: 15, c: 'v' }) +
        fm(40, 210, 'p + 2q = 3', { s: 20 }) + jt(220, 210, 'feed (1, 2)') + fm(40, 246, '2p + 3q = 5', { s: 20 }) + jt(220, 246, 'feed (2, 3)')) +
      frag(2, fm(40, 300, '2(p + 2q) − (2p + 3q) = 6 − 5', { s: 18 }) + fm(40, 330, 'q = 1', { s: 20, c: 'a' }) + jt(120, 330, 'twice the first minus the second')) +
      frag(3, fm(40, 370, 'p + 2 = 3,  p = 1', { s: 20, c: 'a' })) +
      frag(4, ans(50, 428, 'ℓ(x, y) = x + y', 22)) +
      frag(5, fm(560, 360, '1 + 2 = 3', { s: 18 }) + check(680, 361) + fm(560, 396, '2 + 3 = 5', { s: 18 }) + check(680, 397)) +
      bn(6, 'A linear function on the plane is two numbers, and two values pin them down.') });

  /* ============ P4 · Why it's a parallelogram ============ */
  const U4 = [4, 1], V4 = [1, 3], S4 = [5, 4];
  add({ s: 5, d: 20, ti: "Q: why it's a parallelogram", b: '1.P4.Q',
    tech: Q + ' The four corners 0, U, U + V, V are drawn and labelled on the left of the card; the two pairs of sides to compare are listed on the right.',
    mo: QMO('The card: 0, U, U + V, V and two pairs of sides.'),
    vo: 'Problem four. Zero, U and V are not on one line. Show that zero, U, U plus V, and V make a parallelogram: each side is parallel to the side across from it. Your turn. [4 s]',
    why: 'Proves the parallelogram picture behind adding, instead of just drawing it.',
    svg: () => {
      const Mq = plane(150, 350, 42);
      return tag(4) + qcard('Show that 0, U, U + V, V form a parallelogram.',
        poly(Mq, [[0, 0], U4, S4, V4], 'b', { fo: 0.06, sw: 1.5 }) + dot(Mq, [0, 0], 'p', { l: '0', lo: [-16, 18] }) + dot(Mq, U4, 'b', { l: 'U', lo: [8, 16] }) +
        dot(Mq, S4, 'b', { l: 'U + V', lo: [10, -6] }) + dot(Mq, V4, 'b', { l: 'V', lo: [-22, -6] }) +
        cap(150, 384, '0, U and V are not on one line', { s: 14 }) +
        t(470, 180, '(a)', { s: 17, c: 'd' }) + t(510, 180, 'the line through 0 and U is parallel to', { s: 17 }) + t(510, 206, 'the line through V and U + V', { s: 17 }) +
        t(470, 270, '(b)', { s: 17, c: 'd' }) + t(510, 270, 'the line through 0 and V is parallel to', { s: 17 }) + t(510, 296, 'the line through U and U + V', { s: 17 })) + pause('Your turn.');
    } });

  const M4 = plane(110, 425, 50);
  add({ s: 5, d: 38, ti: 'W: same direction, never meeting', b: '1.P4.W, 1.P4.T',
    tech: 'The parallelogram on the left. Line 1 (all cU) and line 2 (all V + dU) extend in blue with matching arrows (U, and a copy of U from V). The "if they met" argument types on the right, its contradiction in red. For (b) the other pair of lines lights in slate, dashed. A grey caption gives the slope version. Toolkit row "the picture" glows.',
    mo: ['The parallelogram, and the two sides to compare.', 'Line 1 is all cU; line 2 is all V + dU: both run along U.', 'If they met, V would be a multiple of U ✗. So they never meet: parallel.', '(b): swap the roles of U and V. Both pairs are parallel.', 'Or by slopes: the side from V to U + V has the slope of U.', 'Banner: in plain words.'],
    vo: "The line through zero and U is all multiples of U. The line through V and U plus V is V plus multiples of U. Same direction. And they can't meet: if they did, V would be a multiple of U, and it isn't. So they're parallel. Swap the roles of U and V for the other pair. Opposite sides are copies of the same vector, so they're parallel.",
    why: 'Shows "parallel" as "same direction, never meeting", which is the definition in use.',
    svg: () => tag(4) + strip('0, U and V are not on one line. Show that 0, U, U + V, V form a parallelogram.') + kit(KA, 1) +
      poly(M4, [[0, 0], U4, S4, V4], 'b', { fo: 0.06, sw: 1.2 }) + dot(M4, [0, 0], 'p', { l: '0', lo: [-16, 18] }) + dot(M4, U4, 'b', { l: 'U', lo: [6, 20] }) +
      dot(M4, S4, 'b', { l: 'U + V', lo: [14, 22] }) + dot(M4, V4, 'b', { l: 'V', lo: [-24, -4] }) +
      frag(1, seg(M4, [-0.4, -0.1], [6.6, 1.65], 'b', { sw: 2 }) + seg(M4, [0.6, 2.9], [7.4, 4.6], 'b', { sw: 2 }) +
        vec(M4, [0, 0], U4, 'b', { sw: 3.5 }) + vec(M4, V4, S4, 'b', { sw: 3.5 }) +
        t(M4(6.6, 1.65)[0] - 4, M4(6.6, 1.65)[1] + 22, 'all cU', { s: 14, c: 'b', w: 700 }) + t(54, 262, 'all V + dU', { s: 14, c: 'b', w: 700 }) +
        fm(520, 165, 'line 1:  cU', { s: 18 }) + jt(700, 165, 'multiples of U') + fm(520, 197, 'line 2:  V + dU', { s: 18 }) + jt(700, 197, 'V plus multiples of U')) +
      frag(2, fm(520, 250, 'if they met:  cU = V + dU', { s: 18 }) + fm(520, 282, 'then V = (c − d)U', { s: 18 }) + jt(720, 282, "V on U's line", { c: 'r' }) + cross(860, 283, 'r', 20) +
        fm(520, 314, 'so they never meet: parallel', { s: 18, c: 'b' })) +
      frag(3, seg(M4, [-0.2, -0.6], [1.6, 4.8], 's', { sw: 2, dash: 1 }) + seg(M4, [3.8, 0.4], [5.6, 5.8], 's', { sw: 2, dash: 1 }) +
        fm(520, 362, '(b): swap the roles of U and V', { s: 17 }) + ans(530, 406, 'both pairs of opposite sides are parallel', 16)) +
      frag(4, jt(520, 448, 'or by slopes: the side from V to U + V has slope', { s: 13 }) + fm(520, 470, '((u₂ + v₂) − v₂)/((u₁ + v₁) − v₁) = u₂/u₁', { s: 13, c: 'd' })) +
      bn(5, "Opposite sides are copies of the same vector, so they're parallel.") });

  /* ============ P5 · A triangle of arrows ============ */
  const A5 = [0, 0], B5 = [6, 0], C5 = [6, 3.5];
  const tri5 = M => vec(M, A5, B5, 'b', { l: 'U', lo: [-150, 24] }) + vec(M, B5, C5, 'b', { l: 'V', lo: [10, 80] }) + vec(M, C5, A5, 'b', { l: 'W', lo: [130, -110] });
  add({ s: 6, d: 18, ti: 'Q: a triangle of arrows', b: '1.P5.Q',
    tech: Q + ' The triangle is redrawn from the source picture with the arrows running tip to tail: U along the bottom, V up the right side, W back along the long side to U\'s tail.',
    mo: QMO('The card: U, V, W tip to tail around a triangle.'),
    vo: "Problem five. Three arrows go around a triangle: U, then V, then W, back to the start. Write W in terms of U and V, and show the three add to zero. Your turn. [4 s]",
    why: 'A picture problem about adding as "following arrows".',
    svg: () => tag(5) + qcard('Three arrows run tip to tail around a triangle.',
      tri5(plane(200, 340, 50)) + t(620, 230, 'Write W in terms of U and V,', { s: 19 }) + t(620, 262, 'and show that', { s: 19 }) + fm(620, 300, 'U + V + W = 0', { s: 24 })) + pause('Your turn.') });

  const M5 = plane(110, 430, 50);
  add({ s: 6, d: 28, ti: 'W: the same trip backwards', b: '1.P5.W, 1.P5.T',
    tech: 'A dot walks from the start along U, then up V, leaving a teal trail; a dashed teal arrow from the start to the far corner (offset slightly inside the triangle so it doesn\'t sit on W) is labelled U + V. Then W pulses: the same trip, backwards. Toolkit row "the picture" glows.',
    mo: ['The triangle.', 'Follow U, then V: from the start to the far corner. That trip is U + V.', 'W makes the same trip backwards: W = −(U + V).', 'So U + V + W = 0.', 'Banner: in plain words.'],
    vo: "Follow U and then V, and you've gone from the start to the far corner: that's U plus V. W goes from that corner back home, the same trip backwards. So W is minus U plus V, and the three add to zero. Arrows that go around a closed loop add up to zero.",
    why: 'The answer is read off the picture: adding is following arrows tip to tail.',
    svg: () => tag(5) + strip('U, V, W run tip to tail around a triangle. Write W in terms of U and V.') + kit(KA, 1) +
      tri5(M5) + dot(M5, A5, 'p', { l: 'start', lo: [-20, 24], lc: 'd' }) +
      frag(1, (() => { const [x1, y1] = M5(...A5), [x2, y2] = M5(...C5); return arr(x1 + 7, y1 + 11, x2 + 7, y2 + 11, 'c', { dash: 1 }) + t(330, 360, 'U + V', { s: 16, c: 'c', w: 700 }); })() +
        dot(M5, C5, 'c', { l: 'far corner', lo: [10, -8], lc: 'd' }) + t(520, 190, 'follow U, then V:', { s: 18 }) + fm(520, 226, 'start → far corner = U + V', { s: 18 })) +
      frag(2, t(520, 286, 'W makes the same trip backwards:', { s: 18 }) + ans(530, 330, 'W = −(U + V)', 22)) +
      frag(3, ans(530, 400, 'U + V + W = 0', 22)) +
      bn(4, 'Arrows that go around a closed loop add up to zero.') });

  /* ============ P6 · Is u₁ − 8u₂ linear? ============ */
  add({ s: 7, d: 14, ti: 'Q: is u₁ − 8u₂ linear?', b: '1.P6.Q',
    tech: Q + ' The Linear Machine with "u₁ − 8u₂" on its side.',
    mo: QMO('The card: ℓ(U) = u₁ − 8u₂ and its machine.'),
    vo: 'Problem six. Show that u one minus eight u two is a linear function. Try it. [4 s]',
    why: 'Practice with the two tests that define linearity.',
    svg: () => tag(6) + qcard('Show that this function is linear:',
      fm(485, 200, 'ℓ(U) = u₁ − 8u₂', { a: 'middle', s: 34 }) + machine(395, 250, { w: 180, h: 90, l: 'u₁ − 8u₂', ls: 22, lm: 1 })) + pause('Try it.') });

  add({ s: 7, d: 32, ti: 'W: two feeds, two passes', b: '1.P6.W, 1.P6.T',
    tech: 'The two tests type in as chains of equalities, the scaling number c in amber; a green ✓ ends each. The Linear Machine on the right gets two green pills, one per test. Toolkit row "linear functions" glows.',
    mo: ['The machine and the two tests.', 'Scaling: c factors straight out. ✓', 'Adding: write out ℓ(U + V)…', '…regroup: the two outputs added. ✓', 'Linear: the machine passes both feeds.', 'Banner: in plain words.'],
    vo: "Scale the input by c, and c factors straight out. Add two inputs, regroup, and you get the two outputs added. Both tests pass. It's p x plus q y, with p one and q minus eight, and every function of that form passes the same two tests.",
    why: 'The two tests written out once in full, so later "verify" steps can be brisk.',
    svg: () => tag(6) + strip('Show that ℓ(U) = u₁ − 8u₂ is linear.') + kit(KA, 3) +
      machine(640, 330, { w: 180, h: 86, l: 'u₁ − 8u₂', ls: 20, lm: 1 }) +
      frag(1, t(40, 165, 'scale', { s: 16, c: 'a', w: 700 }) + fm(120, 165, 'ℓ({a|c}U) = {a|c}u₁ − 8{a|c}u₂ = {a|c}(u₁ − 8u₂) = {a|c}ℓ(U)', { s: 18 }) + check(600, 166)) +
      frag(2, t(40, 225, 'add', { s: 16, c: 'b', w: 700 }) + fm(120, 225, 'ℓ(U + V) = (u₁ + v₁) − 8(u₂ + v₂)', { s: 18 })) +
      frag(3, fm(120, 259, '         = (u₁ − 8u₂) + (v₁ − 8v₂) = ℓ(U) + ℓ(V)', { s: 18 }) + check(690, 260) + jt(230, 283, 'regroup')) +
      frag(4, ans(60, 360, 'linear', 24) + pill(600, 440, 'scaling ✓', 'g', { s: 14 }) + pill(730, 440, 'adding ✓', 'g', { s: 14 })) +
      bn(5, "It's px + qy with p = 1 and q = −8, and every function of that form passes the same two tests.") });

  /* ============ P7 · A vector equation as a system ============ */
  add({ s: 8, d: 14, ti: 'Q: a vector equation as a system', b: '1.P7.Q',
    tech: Q,
    mo: QMO('The card: one vector equation.'),
    vo: 'Problem seven. Turn this one vector equation into two ordinary equations for a and b. Your turn. [4 s]',
    why: 'The bridge between vector equations and systems of number equations.',
    svg: () => tag(7) + qcard('Write this as two equations for a and b.',
      fm(485, 240, '(4, 5) = {a|a}(1, 3) + {a|b}(3, 1)', { a: 'middle', s: 34 })) + pause('Your turn.') });

  add({ s: 8, d: 24, ti: 'W: one equation per entry', b: '1.P7.W, 1.P7.T',
    tech: 'The vectors stand as columns of number cells, so the entries line up in rows. The right side combines into one column. Then the top row is outlined amber and its equation types out at the right; then the bottom row in teal. Green box with the system; the solution in grey. Toolkit row "vectors" glows.',
    mo: ['The equation, written in columns.', 'The right side, entry by entry: (a + 3b, 3a + b).', 'First entries: a + 3b = 4.', 'Second entries: 3a + b = 5.', 'The system.', 'Solving it, in grey: a = 11/8, b = 7/8.', 'Banner: in plain words.'],
    vo: "Work out the right side entry by entry: a plus three b, and three a plus b. Match each entry with four and five, and there's the system. One vector equation in the plane is two number equations, one per entry.",
    why: 'Columns make "match the entries" visible.',
    svg: () => {
      const o = { vert: 1, w: 56, h: 46, s: 22 };
      const hl = (y, c) => [[110, 56], [254, 56], [394, 56], [506, 120]].map(([x, w]) => box(x - 3, y - 3, w + 6, 52, c, { fo: 0.12, rx: 8, sw: 2.5 })).join('');
      return tag(7) + strip('Write (4, 5) = a(1, 3) + b(3, 1) as two equations for a and b.') + kit(KA, 0) +
        cells(110, 170, ['4', '5'], o) + t(196, 228, '=', { a: 'middle', s: 28 }) + t(232, 228, 'a', { a: 'middle', s: 28, c: 'a', w: 700 }) +
        cells(254, 170, ['1', '3'], o) + t(338, 228, '+', { a: 'middle', s: 28 }) + t(372, 228, 'b', { a: 'middle', s: 28, c: 'a', w: 700 }) +
        cells(394, 170, ['3', '1'], o) +
        frag(1, t(480, 228, '=', { a: 'middle', s: 28 }) + cells(506, 170, ['a + 3b', '3a + b'], { ...o, w: 120, s: 20 })) +
        frag(2, hl(170, 'a') + fm(680, 202, 'a + 3b = 4', { s: 22, c: 'a' })) +
        frag(3, hl(220, 'c') + fm(680, 252, '3a + b = 5', { s: 22, c: 'c' })) +
        frag(4, ans(120, 360, 'a + 3b = 4,   3a + b = 5', 24)) +
        frag(5, cap(120, 420, 'and solving it: a = 11/8, b = 7/8')) +
        bn(6, 'One vector equation in the plane is two number equations, one per entry.');
    } });

  /* ============ P8 · Two addresses for one point ============ */
  add({ s: 9, d: 18, ti: 'Q: two addresses for one point', b: '1.P8.Q',
    tech: Q,
    mo: QMO('The card: U = (1, 2), V = (2, 4), and (4, 8).'),
    vo: "Problem eight. U is one, two and V is two, four. Find two different ways to write four, eight as a combination of them. Then say whether they're independent. Try it. [4 s]",
    why: 'The mirror image of problem two: a pair that is not independent, seen through its addresses.',
    svg: () => tag(8) + qcard('U = (1, 2) and V = (2, 4).',
      t(485, 190, 'Find two ways to write', { a: 'middle', s: 20 }) + fm(485, 240, '(4, 8) = {a|a}U + {a|b}V', { a: 'middle', s: 32 }) +
      t(485, 310, 'Are U and V independent?', { a: 'middle', s: 20 })) + pause('Try it.') });

  const M8 = plane(700, 450, 33);
  add({ s: 9, d: 32, ti: 'W: two addresses, so dependent', b: '1.P8.W, 1.P8.T',
    tech: 'On the right, U and V on a grid. The arrow to (4, 8) gets amber step marks 1–4 on its left (four steps of U), then teal marks 1–2 on its right (two steps of V). Subtracting the addresses types in; then the whole line through 0 turns red: the grid U and V would lay down collapses onto it. Toolkit row "combinations" glows.',
    mo: ['U and V on the grid.', '(4, 8) = 4U: four steps of U.', '(4, 8) = 2V: two steps of V. And more, like −3U + (7/2)V.', 'Subtract the two addresses: 4U − 2V = 0, not all zeros.', 'Dependent: U, V and (4, 8) all lie on one red line.', 'Banner: in plain words.'],
    vo: "Four, eight is four times U, and it's also two times V. Two addresses for one point. Subtract them and you get four U minus two V equals zero. That's a nontrivial combination, so U and V are dependent. All three lie on one line. If one point has two different addresses, the vectors are dependent.",
    why: 'Links uniqueness of addresses to independence, the flip side of problem two.',
    svg: () => tag(8) + strip('U = (1, 2), V = (2, 4). Two ways to write (4, 8) = aU + bV? Independent?') + kit(KA, 2) +
      frag(4, seg(M8, [-0.6, -1.2], [4.8, 9.6], 'r', { sw: 5, op: 0.55 }) + t(M8(4.8, 9.6)[0] - 14, M8(4.8, 9.6)[1] + 8, 'every aU + bV lands on this line', { a: 'end', s: 13, c: 'r' })) +
      grid(M8, -1, 7, -1, 9) + vec(M8, [0, 0], [1, 2], 'b', { l: 'U', lo: [8, 8] }) + vec(M8, [0, 0], [2, 4], 'b', { sw: 2.5, l: 'V', lo: [14, -4] }) +
      frag(1, vec(M8, [2, 4], [4, 8], 'b', { sw: 2.5 }) + dot(M8, [4, 8], 'g', { l: '(4, 8)', lo: [12, 2], r: 6 }) +
        [1, 2, 3, 4].map(k => { const [x, y] = M8(k, 2 * k); return `<circle cx="${x}" cy="${y}" r="4" fill="${D.col('a')}"/>` + t(x - 12, y + 4, k + 'U', { a: 'end', s: 13, c: 'a', w: 700 }); }).join('') +
        fm(40, 165, '(4, 8) = 4U', { s: 20 }) + jt(220, 165, 'a = 4, b = 0')) +
      frag(2, [1, 2].map(k => { const [x, y] = M8(2 * k, 4 * k); return t(x + 14, y + 26, k + 'V', { s: 13, c: 'c', w: 700 }); }).join('') +
        fm(40, 205, '(4, 8) = 2V', { s: 20 }) + jt(220, 205, 'a = 0, b = 2') + cap(40, 240, 'and more, like −3U + (7/2)V', { s: 14 })) +
      frag(3, fm(40, 300, '4U − 2V = 0', { s: 22 }) + jt(40, 326, 'subtract the two addresses: a combination that is not all zeros')) +
      frag(4, ans(50, 384, 'dependent', 24)) +
      bn(5, 'If one point has two different addresses, the vectors are dependent.') });

  /* ============ P9 · Three points on a circle ============ */
  const circ = (cx, cy, r, pts, o = {}) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${D.col('s')}" stroke-width="1.6"/>` +
    line(cx - r - 18, cy, cx + r + 18, cy, '#4a505c', { sw: 1.2 }) + line(cx, cy + r + 18, cx, cy - r - 18, '#4a505c', { sw: 1.2 }) +
    pts.map(([a, l, lo]) => { const x = cx + r * Math.cos(a * Math.PI / 180), y = cy - r * Math.sin(a * Math.PI / 180);
      return arr(cx, cy, x, y, o.c || 'b', { sw: o.sw || 2.5, h: 11 }) + (l ? t(x + (lo ? lo[0] : 0), y + (lo ? lo[1] : 0), l, { a: 'middle', s: 17, c: o.c || 'b', w: 700 }) : ''); }).join('');
  const P9PTS = [[30, 'U', [14, -6]], [150, 'V', [-14, -6]], [270, 'W', [18, 10]]];
  add({ s: 10, d: 28, ti: 'Q: three points on a circle', b: '1.P9.Q',
    tech: Q + ' The unit circle is redrawn with U, V, W at 30°, 150° and 270°, splitting it into three equal arcs. The three parts are on the right of the card; the sine and cosine sums are set in mono.',
    mo: QMO('The card: U, V, W split the unit circle into three equal arcs; three parts.'),
    vo: "Problem nine. Three points split the unit circle into three equal arcs. Show that a turn of a hundred and twenty degrees doesn't change their sum, and conclude that the sum is zero. Then use that to show a sum of three sines is zero, and a sum of n cosines too. Your turn. [4 s]",
    why: 'The longest problem in the set: a symmetry argument that then does trigonometry for free.',
    svg: () => tag(9) + qcard('U, V and W split the unit circle into three equal arcs.',
      circ(230, 262, 100, P9PTS) +
      t(370, 166, '(a)', { s: 16, c: 'd' }) + t(406, 166, 'Show that a 120° turn about 0 carries U + V + W', { s: 16 }) + t(406, 188, 'to itself. Conclude that U + V + W = 0.', { s: 16 }) +
      t(370, 236, '(b)', { s: 16, c: 'd' }) + t(406, 236, 'Conclude that, for all θ,', { s: 16 }) + fm(406, 262, 'sin θ + sin(θ + 2π/3) + sin(θ + 4π/3) = 0', { s: 15 }) +
      t(370, 314, '(c)', { s: 16, c: 'd' }) + t(406, 314, 'Show that, for all θ and every n ≥ 2,', { s: 16 }) + fm(406, 340, 'cos(θ + 2π/n) + cos(θ + 4π/n) + … + cos(θ + 2nπ/n) = 0', { s: 14 })) +
    pause('Your turn.') });

  add({ s: 10, d: 40, ti: 'W: (a), a sum a turn can\'t move', b: '1.P9.W1',
    tech: 'The circle on the left. Three amber arcs with arrowheads show the 120° turn: U → V, V → W, W → U. On the right the argument types line by line. A small pair of parallelograms (before and after a turn) illustrates "turning respects adding". At the end the origin glows green. Toolkit row "the picture" glows.',
    mo: ['The three points on the circle.', 'Turn by 120°: the points trade places.', 'Turning respects adding, so the sum turns into V + W + U: itself.', 'A turn moves every point except the origin.', 'So U + V + W = 0.'],
    vo: "Turn everything a hundred and twenty degrees. The three points just trade places. Turning respects adding, so the sum turns into the sum of the same three points: itself. But a turn moves every point except the origin. So the sum is the origin: zero.",
    why: 'Shows the symmetry argument in full, with the picture carrying the "trade places" step.',
    svg: () => {
      const cx = 210, cy = 310, r = 120;
      const Mp = plane(560, 300, 18);
      return tag(9) + strip('(a) A 120° turn carries U + V + W to itself, so U + V + W = 0.') + kit(KA, 1) +
        circ(cx, cy, r, P9PTS) +
        frag(1, carc(cx, cy, r + 16, 38, 142, 'a', { l: '120°', lo: [0, -14] }) + carc(cx, cy, r + 16, 158, 262, 'a') + carc(cx, cy, r + 16, 278, 382, 'a') +
          fm(420, 170, 'U → V,   V → W,   W → U', { s: 20 }) + jt(420, 196, 'the turn: the three points trade places')) +
        frag(2, t(420, 244, 'turning respects adding', { s: 18 }) +
          poly(Mp, [[0, 0], [3, 0], [4, 2], [1, 2]], 'c', { fo: 0.06, sw: 1.2 }) + t(Mp(4, 2)[0] + 16, Mp(4, 2)[1] + 22, '→', { s: 22, c: 'a' }) +
          `<g transform="rotate(-40 ${Mp(9, 1)[0]} ${Mp(9, 1)[1]})">${poly(Mp, [[7, 0], [10, 0], [11, 2], [8, 2]], 'c', { fo: 0.06, sw: 1.2 })}</g>` +
          jt(800, 290, 'a parallelogram turns\ninto a parallelogram') +
          fm(420, 352, 'U + V + W  →  V + W + U  =  U + V + W', { s: 17 })) +
        frag(3, t(420, 400, 'a turn moves every point except 0', { s: 18 })) +
        frag(4, `<circle cx="${cx}" cy="${cy}" r="8" fill="${D.col('g')}"/>` + ans(430, 452, 'U + V + W = 0', 24));
    } });

  add({ s: 10, d: 42, ti: 'W: (b) and (c), trigonometry for free', b: '1.P9.W2, 1.P9.T',
    tech: 'Working on the left. On the right a small unit circle: first the three points at θ, θ + 2π/3, θ + 4π/3 (θ = 20°, marked with a teal arc); for (c) they fade and five evenly spaced points appear (n = 5 as the example), with one amber arc marking a turn of 2π/n. Toolkit row "vectors" glows (entries of a vector).',
    mo: ['Put U at angle θ.', 'V and W sit at θ + 2π/3 and θ + 4π/3.', 'The second entries of U + V + W = 0: the sine sum.', '(c): n points at θ + 2kπ/n. A turn of 2π/n shuffles them, so they add to 0.', 'Their first entries: the cosine sum. n ≥ 2, so the turn is not a full circle.', 'Banner: in plain words.'],
    vo: "For b, write the three points with cosines and sines. The second entries of a zero vector are zero, and that's the sine sum. For c, space n points evenly. A turn of one n-th of a circle shuffles them, so they add to zero too, and the first entries give the cosine sum. Symmetry did the trigonometry: a sum that a turn can't change must be zero.",
    why: 'Pays off (a): two trigonometric identities, with no trigonometry.',
    svg: () => {
      const cx = 820, cy = 330, r = 92, th = 20;
      return tag(9) + strip('(b) Conclude the sine sum is 0.   (c) Show the cosine sum is 0, for every n ≥ 2.') + kit(KA, 0) +
        `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${D.col('s')}" stroke-width="1.6"/>` + line(cx - r - 14, cy, cx + r + 14, cy, '#4a505c', { sw: 1.2 }) + line(cx, cy + r + 14, cx, cy - r - 14, '#4a505c', { sw: 1.2 }) +
        fragOut(4, [th, th + 120, th + 240].map((a, i) => { const x = cx + r * Math.cos(a * Math.PI / 180), y = cy - r * Math.sin(a * Math.PI / 180);
          return i === 0 ? arr(cx, cy, x, y, 'b', { h: 11 }) + t(x + 16, y, 'U', { s: 15, c: 'b', w: 700 }) : frag(1, arr(cx, cy, x, y, 'b', { h: 11 }) + t(x + (i === 1 ? -16 : 10), y + 16, i === 1 ? 'V' : 'W', { s: 15, c: 'b', w: 700 })); }).join('') +
          carc(cx, cy, 34, 0, th, 'c') + t(cx + 46, cy - 4, 'θ', { s: 14, c: 'c', w: 700 })) +
        frag(4, [0, 1, 2, 3, 4].map(k => { const a = th + 72 * (k + 1), x = cx + r * Math.cos(a * Math.PI / 180), y = cy - r * Math.sin(a * Math.PI / 180); return arr(cx, cy, x, y, 'b', { h: 10, sw: 2 }); }).join('') +
          carc(cx, cy, r + 14, th + 72 + 4, th + 144, 'a', { l: '2π/n', lo: [-4, -16] }) + cap(cx, cy + r + 40, 'n = 5', { a: 'middle', s: 14 })) +
        t(40, 150, '(b)', { s: 16, c: 'd' }) + fm(80, 150, 'U = (cos θ, sin θ)', { s: 18 }) +
        frag(1, fm(80, 182, 'V, W: the same, at θ + 2π/3 and θ + 4π/3', { s: 16 })) +
        frag(2, t(80, 222, 'second entries of U + V + W = 0:', { s: 16, c: 'd' }) + ans(90, 260, 'sin θ + sin(θ + 2π/3) + sin(θ + 4π/3) = 0', 17)) +
        frag(3, t(40, 318, '(c)', { s: 16, c: 'd' }) + fm(80, 318, 'n points at θ + 2kπ/n,  k = 1, …, n', { s: 16 }) +
          t(80, 346, 'a turn by 2π/n shuffles them, so their sum is 0', { s: 16 })) +
        frag(4, t(80, 386, 'first entries:', { s: 16, c: 'd' }) + ans(90, 424, 'cos(θ + 2π/n) + … + cos(θ + 2nπ/n) = 0', 17) +
          jt(80, 466, 'n ≥ 2, so the turn by 2π/n is not a full circle')) +
        bn(5, "Symmetry did the trigonometry: a sum that a turn can't change must be zero.");
    } });

  /* ============ P10 · One value, one sign ============ */
  add({ s: 11, d: 13, ti: 'Q: one value, one sign', b: '1.P10.Q',
    tech: Q,
    mo: QMO('The card: f is linear and f(−0.5, 0) = 100.'),
    vo: 'Problem ten. A linear function sends minus a half, zero to a hundred. Where does it send a half, zero? Try it. [4 s]',
    why: 'A one-line check that scaling by −1 comes out of a linear function too.',
    svg: () => tag(10) + qcard('f is linear, and',
      fm(485, 200, 'f(−0.5, 0) = 100', { a: 'middle', s: 32 }) + t(485, 280, 'Find', { a: 'end', s: 22 }) + fm(500, 280, 'f(0.5, 0)', { s: 26 }) + t(626, 280, '.', { s: 22 })) +
    pause('Try it.') });

  const M10 = plane(760, 330, 150);
  add({ s: 11, d: 20, ti: 'W: scale by −1', b: '1.P10.W, 1.P10.T',
    tech: 'On the right, the two inputs on the x axis, mirror images through 0, joined by an amber "× (−1)" arc. Their outputs stand as lilac bars: 100 up at −0.5, then −100 down at 0.5. Toolkit row "linear functions" glows.',
    mo: ['(0.5, 0) is −1 times (−0.5, 0).', 'Scaling comes straight out: f(0.5, 0) = −1 · f(−0.5, 0).', 'f(0.5, 0) = −100.', 'Banner: in plain words.'],
    vo: "A half, zero is minus one times minus a half, zero. Scaling comes straight out of a linear function, so the answer is minus a hundred. Scaling the input scales the output, even when the scale is minus one.",
    why: 'The shortest problem: scaling by a negative number is still scaling.',
    svg: () => {
      const [ax, ay] = M10(-0.5, 0), [bx, by] = M10(0.5, 0);
      return tag(10) + strip('f is linear and f(−0.5, 0) = 100. Find f(0.5, 0).') + kit(KA, 3) +
        line(560, 330, 960, 330, '#4a505c', { sw: 1.5 }) + t(M10(0, 0)[0], 352, '0', { a: 'middle', s: 13, c: 'd' }) +
        dot(M10, [-0.5, 0], 'b', { l: '(−0.5, 0)', lo: [-30, 26], ls: 14 }) + dot(M10, [0.5, 0], 'b', { l: '(0.5, 0)', lo: [10, -10], ls: 14 }) +
        `<path d="M${ax} ${ay - 12} Q ${M10(0, 0)[0]} ${ay - 90} ${bx - 6} ${by - 14}" fill="none" stroke="${D.col('a')}" stroke-width="2.5"/>` + t(M10(0, 0)[0], ay - 62, '× (−1)', { a: 'middle', s: 16, c: 'a', w: 700 }) +
        box(ax - 16, ay - 120, 32, 108, 'v', { fo: 0.35, rx: 4 }) + t(ax, ay - 130, '100', { a: 'middle', s: 15, c: 'v', w: 700 }) +
        fm(40, 170, '(0.5, 0) = −1 · (−0.5, 0)', { s: 20 }) +
        frag(1, fm(40, 226, 'f(0.5, 0) = −1 · f(−0.5, 0)', { s: 20 }) + jt(40, 252, 'scaling comes straight out of a linear function')) +
        frag(2, box(bx - 16, by + 12, 32, 108, 'v', { fo: 0.35, rx: 4 }) + t(bx, by + 140, '−100', { a: 'middle', s: 15, c: 'v', w: 700 }) +
          ans(50, 320, 'f(0.5, 0) = −100', 24)) +
        bn(3, 'Scaling the input scales the output, even when the scale is −1.');
    } });

  /* ============ B · Toolkit: length and the dot product ============ */
  add({ s: 12, d: 40, ti: 'Toolkit: length and the dot product', b: '1.B',
    tech: 'A fresh slate card replaces the first toolkit, built row by row in teal (measurement), with the linear-function row in lilac and the turning row in slate. At the end it shrinks into the top-right corner as the mini toolkit for problems 11–16.',
    mo: ['The empty card: Length and the dot product.', 'The norm; unit vectors.', 'The dot product; U · U is the length squared.', 'The identity for the length of a difference.', 'The angle; orthogonal means U · V = 0.', 'Every linear function is a dot product with a fixed C.', 'Turning the axes changes none of this.', 'The card shrinks to the top-right corner.'],
    vo: "For the second set: the norm is a vector's length, and the dot product multiplies entry by entry and adds. A vector dotted with itself is its length squared. The length of a difference obeys this identity. The dot product is the two lengths times the cosine of the angle, so perpendicular means dot product zero. Every linear function is a dot product with a fixed vector. And turning the axes changes none of this.",
    why: 'Everything problems 11–16 use, on one card.',
    svg: () => {
      const rows = [
        ['norm', 'c', '‖U‖ = √(u₁² + u₂²)', 'the distance from 0 to U · a unit vector has norm 1'],
        ['dot product', 'c', 'U · V = u₁v₁ + u₂v₂        U · U = ‖U‖²', 'multiply entry by entry, and add'],
        ['the identity', 'c', '‖U − V‖² = ‖U‖² + ‖V‖² − 2U · V', 'the length of a difference'],
        ['angle', 'c', 'U · V = ‖U‖‖V‖ cos θ', 'orthogonal (perpendicular) means U · V = 0'],
        ['ℓ(U) = C · U', 'v', 'ℓ(x, y) = px + qy = (p, q) · (x, y)', 'every linear function is a dot product with a fixed vector C'],
        ['turning the axes', 's', 'new coordinates, same lengths and dot products', 'lengths and angles belong to the arrows, not to the axes'],
      ];
      return t(500, 48, 'Length and the dot product', { a: 'middle', s: 26, w: 800 }) + box(60, 70, 880, 420, 'k', { fo: 0.04 }) +
        rows.map(([lab, c, f, sub], i) => { const y = 112 + i * 64; return frag(i + 1, t(90, y, lab, { s: 17, c, w: 700 }) + fm(270, y, f, { s: 17 }) + t(270, y + 24, sub, { s: 14, c: 'd' })); }).join('') +
        frag(7, kit(KB, -1) + t(940, 512, 'then the card shrinks to the top-right corner', { a: 'end', s: 13, c: 'a' }));
    } });

  /* ============ P11 · The dot product's two rules ============ */
  add({ s: 13, d: 14, ti: "Q: the dot product's two rules", b: '1.P11.Q',
    tech: Q,
    mo: QMO('The card: two rules to prove.'),
    vo: "Problem eleven. Prove that the dot product distributes over addition, and that it doesn't care about order. Your turn. [4 s]",
    why: 'The two rules every later dot-product manipulation leans on.',
    svg: () => tag(11) + qcard('For vectors in the plane, prove that',
      qrow(300, 200, '(a)', 'U · (V + W) = U · V + U · W', { s: 26 }) + qrow(300, 270, '(b)', 'U · V = V · U', { s: 26 })) + pause('Your turn.') });

  add({ s: 13, d: 30, ti: 'W: write it out in entries', b: '1.P11.W, 1.P11.T',
    tech: 'Each chain of equalities types in one link at a time, aligned on the "=" signs, with a green ✓ at the end. Reasons in grey. Toolkit row "dot product" glows.',
    mo: ['(a) Write U · (V + W) in entries.', 'Multiply out the brackets and regroup.', 'That is U · V + U · W. ✓', '(b) Each product of two numbers can be swapped. ✓', 'Banner: in plain words.'],
    vo: "Write both sides out in entries. For a, multiply out the brackets and regroup. For b, each product of numbers can be swapped. Both rules come from ordinary arithmetic. The dot product gets its rules from ordinary multiplication, one entry at a time.",
    why: 'Shows that the rules are inherited from number arithmetic, entry by entry.',
    svg: () => tag(11) + strip('Prove (a) U · (V + W) = U · V + U · W and (b) U · V = V · U.') + kit(KB, 1) +
      t(40, 170, '(a)', { s: 16, c: 'd' }) + fm(80, 170, 'U · (V + W) = u₁(v₁ + w₁) + u₂(v₂ + w₂)', { s: 19 }) +
      frag(1, fm(80, 208, '            = (u₁v₁ + u₂v₂) + (u₁w₁ + u₂w₂)', { s: 19 }) + jt(620, 208, 'multiply out, regroup')) +
      frag(2, fm(80, 246, '            = U · V + U · W', { s: 19, c: 'g' }) + check(440, 247)) +
      frag(3, t(40, 320, '(b)', { s: 16, c: 'd' }) + fm(80, 320, 'U · V = u₁v₁ + u₂v₂ = v₁u₁ + v₂u₂ = V · U', { s: 19 }) + check(580, 321) +
        jt(80, 348, 'each product of two numbers can be swapped')) +
      bn(4, 'The dot product gets its rules from ordinary multiplication, one entry at a time.') });

  /* ============ P12 · Which are unit vectors? ============ */
  add({ s: 14, d: 13, ti: 'Q: which are unit vectors?', b: '1.P12.Q',
    tech: Q,
    mo: QMO('The card: four vectors.'),
    vo: 'Problem twelve. Four vectors. Which of them have length one? Try it. [4 s]',
    why: 'A quick drill on the norm, with one that only looks like a unit vector.',
    svg: () => tag(12) + qcard('Which of these are unit vectors?',
      qrow(220, 200, '(a)', '(3/5, 4/5)') + qrow(220, 280, '(b)', '(cos θ, sin θ)') + qrow(580, 200, '(c)', '(√0.8, √0.2)') + qrow(580, 280, '(d)', '(0.8, 0.2)')) + pause('Try it.') });

  const M12 = plane(810, 350, 140);
  add({ s: 14, d: 28, ti: 'W: square the norm', b: '1.P12.W, 1.P12.T',
    tech: 'A table types in row by row: the vector, its norm squared, a ✓ or a red ✗. On the right the unit circle: each vector lands as a dot as its row appears; (a), (b), (c) sit on the circle, (d) falls inside it in red. Toolkit row "norm" glows.',
    mo: ['Square the norm: no square root needed.', '(a): 9/25 + 16/25 = 1 ✓', '(b): cos²θ + sin²θ = 1 ✓', '(c): 0.8 + 0.2 = 1 ✓', '(d): 0.64 + 0.04 = 0.68 ✗', 'The unit vectors: (a), (b), (c).', 'Banner: in plain words.'],
    vo: "Check the square of each norm, so there's no square root to take. The first three come out to exactly one. The last is point six eight, so it's not a unit vector. A vector is a unit vector exactly when its entries' squares add to one.",
    why: 'Shows the shortcut (compare the square to 1) and the picture (on the circle or not).',
    svg: () => {
      const R = [['(a)', '(3/5, 4/5)', '9/25 + 16/25 = 1', 1, [0.6, 0.8]], ['(b)', '(cos θ, sin θ)', 'cos²θ + sin²θ = 1', 1, [Math.cos(2.6), Math.sin(2.6)]],
        ['(c)', '(√0.8, √0.2)', '0.8 + 0.2 = 1', 1, [Math.sqrt(0.8), Math.sqrt(0.2)]], ['(d)', '(0.8, 0.2)', '0.64 + 0.04 = 0.68', 0, [0.8, 0.2]]];
      return tag(12) + strip('Which are unit vectors?  (3/5, 4/5)  (cos θ, sin θ)  (√0.8, √0.2)  (0.8, 0.2)') + kit(KB, 0) +
        `<circle cx="${M12(0, 0)[0]}" cy="${M12(0, 0)[1]}" r="140" fill="none" stroke="${D.col('c')}" stroke-width="1.6" stroke-dasharray="5 5"/>` + grid(M12, -1.1, 1.1, -1.1, 1.1, { nogrid: 1 }) +
        t(40, 160, 'vector', { s: 14, c: 'd', w: 700 }) + t(250, 160, '‖·‖²', { s: 14, c: 'c', w: 700 }) +
        R.map(([l, v, n, ok, p], i) => { const y = 204 + i * 52;
          return frag(i + 1, t(40, y, l, { s: 16, c: 'd' }) + fm(80, y, v, { s: 18 }) + fm(250, y, n, { s: 18, c: ok ? 'i' : 'r' }) + (ok ? check(500, y + 1) : cross(500, y + 1)) +
            dot(M12, p, ok ? 'b' : 'r', { l: l, lo: ok ? [8, -8] : [-34, 20], r: 5.5 })); }).join('') +
        frag(5, ans(50, 444, '(a), (b) and (c)', 24)) +
        bn(6, "A vector is a unit vector exactly when its entries' squares add to 1.");
    } });

  /* ============ P13 · Find the vector C ============ */
  add({ s: 15, d: 16, ti: 'Q: find the vector C', b: '1.P13.Q',
    tech: Q,
    mo: QMO('The card: two values of ℓ; find C.'),
    vo: 'Problem thirteen. A linear function sends two, one to three, and one, one to two. Find the vector C so that the function is dot with C. Your turn. [4 s]',
    why: 'Problem three again, now in the language of the dot product.',
    svg: () => tag(13) + qcard('ℓ is linear, with',
      fm(485, 180, 'ℓ(2, 1) = 3', { a: 'middle', s: 30 }) + fm(485, 230, 'ℓ(1, 1) = 2', { a: 'middle', s: 30 }) +
      t(485, 300, 'Find the vector C with', { a: 'end', s: 20 }) + fm(500, 300, 'ℓ(U) = C · U', { s: 24, c: 'v' })) + pause('Your turn.') });

  const M13 = plane(690, 440, 80);
  add({ s: 15, d: 28, ti: 'W: two values, two equations again', b: '1.P13.W, 1.P13.T',
    tech: 'Working on the left. On the right, a grid: the two input points with their values in lilac. When C is found, its arrow appears, and two dashed lilac level lines x + y = 2 and x + y = 3 pass through the inputs, both perpendicular to C. Toolkit row "ℓ(U) = C · U" glows.',
    mo: ['Call C = (p, q), so ℓ(x, y) = px + qy.', 'Two values, two equations.', 'Subtract: p = 1, so q = 1.', 'C = (1, 1): ℓ(x, y) = x + y.', 'Checks: 2 + 1 = 3 ✓, 1 + 1 = 2 ✓.', 'Banner: in plain words.'],
    vo: "Call C p, q. The two values give two p plus q is three, and p plus q is two. Subtract: p is one, and so q is one. C is one, one. Every linear function on the plane is dot with some fixed vector.",
    why: 'The dot-product form of a linear function, found from two values.',
    svg: () => tag(13) + strip('ℓ is linear, ℓ(2, 1) = 3 and ℓ(1, 1) = 2. Find C with ℓ(U) = C · U.') + kit(KB, 4) +
      grid(M13, -0.5, 3.4, -0.5, 3.4) + dot(M13, [2, 1], 'b', { l: '(2, 1) ↦ 3', lo: [10, 20], ls: 14 }) + dot(M13, [1, 1], 'b', { l: '(1, 1) ↦ 2', lo: [-80, -12], ls: 14 }) +
      fm(40, 165, 'C = (p, q):   ℓ(x, y) = px + qy', { s: 19 }) +
      frag(1, fm(40, 210, '2p + q = 3', { s: 20 }) + jt(200, 210, 'from ℓ(2, 1) = 3') + fm(40, 244, ' p + q = 2', { s: 20 }) + jt(200, 244, 'from ℓ(1, 1) = 2')) +
      frag(2, fm(40, 292, 'p = 1,  so  q = 1', { s: 20, c: 'a' }) + jt(250, 292, 'subtract')) +
      frag(3, ans(50, 352, 'C = (1, 1)', 24) + fm(240, 352, 'ℓ(x, y) = x + y', { s: 20, c: 'v' }) +
        seg(M13, [-0.3, 2.3], [2.3, -0.3], 'v', { dash: 1, sw: 1.6 }) + seg(M13, [-0.3, 3.3], [3.3, -0.3], 'v', { dash: 1, sw: 1.6 }) +
        vec(M13, [0, 0], [1, 1], 'b', { sw: 3.5 }) + t(M13(0.55, 0.45)[0] + 8, M13(0.55, 0.45)[1] + 10, 'C', { s: 17, c: 'b', w: 700 })) +
      frag(4, fm(40, 410, '2 + 1 = 3', { s: 18 }) + check(160, 411) + fm(200, 410, '1 + 1 = 2', { s: 18 }) + check(320, 411)) +
      bn(5, 'Every linear function on the plane is "dot with some fixed vector".') });

  /* ============ P14 · The square of a sum ============ */
  add({ s: 16, d: 16, ti: 'Q: the square of a sum', b: '1.P14.Q',
    tech: Q + ' The given identity is written out in full on the card, never cited.',
    mo: QMO('The card: the identity for a difference; the one to show for a sum.'),
    vo: 'Problem fourteen. You know the identity for the length of a difference. Use it to get the identity for the length of a sum. Try it. [4 s]',
    why: 'A one-move proof: substitution.',
    svg: () => tag(14) + qcard('Starting from this identity,',
      fm(485, 180, '‖U − V‖² = ‖U‖² + ‖V‖² − 2U · V', { a: 'middle', s: 26 }) + t(485, 250, 'show that', { a: 'middle', s: 20 }) +
      fm(485, 310, '‖U + V‖² = ‖U‖² + ‖V‖² + 2U · V', { a: 'middle', s: 26, c: 'c' })) + pause('Try it.') });

  const M14 = plane(610, 440, 44);
  add({ s: 16, d: 32, ti: 'W: put −V in place of V', b: '1.P14.W, 1.P14.T',
    tech: 'The substitution in amber, then three small facts, each with its reason; then the result in green. On the right a parallelogram on U and V with both diagonals in teal: U + V the long one from 0, U − V the short one from V to U, each labelled with its formula, the ± sign in amber. Toolkit row "the identity" glows.',
    mo: ['Put −V in place of V.', 'The difference becomes a sum; −V has the length of V; the dot product changes sign.', 'The identity for a sum. ✓', 'The picture: the two diagonals of the parallelogram.', 'Banner: in plain words.'],
    vo: "Replace V by minus V. The difference becomes a sum, minus V has the same length as V, and the dot product changes sign. That's the whole proof. In the picture, it's the two diagonals of the parallelogram. Swap V for minus V, and the identity for a difference becomes the identity for a sum.",
    why: 'Shows how one identity yields its twin, and what the pair means as a picture.',
    svg: () => tag(14) + strip('From ‖U − V‖² = ‖U‖² + ‖V‖² − 2U · V, show ‖U + V‖² = ‖U‖² + ‖V‖² + 2U · V.') + kit(KB, 2) +
      t(40, 165, 'put −V in place of V', { s: 19, c: 'a', w: 700 }) +
      frag(1, fm(60, 210, 'U − (−V) = U + V', { s: 19 }) + fm(60, 246, '‖−V‖ = ‖V‖', { s: 19 }) + fm(60, 282, 'U · (−V) = −U · V', { s: 19 }) +
        jt(300, 210, 'the difference becomes a sum') + jt(300, 246, 'same length') + jt(300, 282, 'the sign flips')) +
      frag(2, ans(60, 352, '‖U + V‖² = ‖U‖² + ‖V‖² + 2U · V', 19) + check(470, 353)) +
      frag(3, poly(M14, [[0, 0], [5, 0.8], [6, 4], [1, 3.2]], 'b', { fo: 0.05, sw: 1.2 }) +
        vec(M14, [0, 0], [5, 0.8], 'b', { l: 'U', lo: [-4, 22] }) + vec(M14, [0, 0], [1, 3.2], 'b', { l: 'V', lo: [-22, 0] }) +
        vec(M14, [0, 0], [6, 4], 'c', { l: 'U + V', lo: [8, -6] }) + vec(M14, [1, 3.2], [5, 0.8], 'c', { dash: 1, l: 'U − V', lo: [-4, -46] }) +
        cap(560, 486, 'the two diagonals differ only in the sign of 2U · V', { s: 13 })) +
      bn(4, 'Swap V for −V, and the identity for a difference becomes the identity for a sum.') });

  /* ============ P15 · Coefficients by dot product ============ */
  add({ s: 17, d: 24, ti: 'Q: coefficients by dot product', b: '1.P15.Q',
    tech: Q,
    mo: QMO('The card: C ⟂ D, U = aC + bD, and three parts.'),
    vo: 'Problem fifteen. C and D are perpendicular, and U is a C plus b D. Dot both sides with C to find a formula for a, then find one for b. Then use it to find a for this example. Your turn. [4 s]',
    why: 'The key trick of the set: perpendicular directions turn a system into single dot products.',
    svg: () => tag(15) + qcard('C and D are orthogonal and nonzero, and U = aC + bD.',
      t(140, 180, '(a)', { s: 17, c: 'd' }) + t(184, 180, 'Dot both sides with C to show that', { s: 19 }) + fm(520, 180, 'a = C · U / ‖C‖²', { s: 20 }) +
      t(140, 240, '(b)', { s: 17, c: 'd' }) + t(184, 240, 'Find a formula for b.', { s: 19 }) +
      t(140, 300, '(c)', { s: 17, c: 'd' }) + t(184, 300, 'If', { s: 19 }) + fm(212, 300, '(8, 9) = a(3/5, 4/5) + b(−4/5, 3/5)', { s: 20 }) + t(640, 300, ', find a.', { s: 19 })) +
    pause('Your turn.') });

  const M15 = plane(780, 400, 44);
  add({ s: 17, d: 32, ti: 'W: (a) and (b), dot and divide', b: '1.P15.W1',
    tech: 'Working on the left; the vanishing term C · D is struck through in red. On the right C and D at a right angle (teal mark), U, and the dashed parallelogram that splits U into aC and bD. Toolkit row "angle · orthogonal" glows.',
    mo: ['Dot both sides with C.', 'C · D = 0 and C · C = ‖C‖².', '(a) a = C · U / ‖C‖².', '(b) Dot with D instead: b = D · U / ‖D‖².'],
    vo: "Dot with C. The C dot D term is zero, because they're perpendicular, and C dot C is the norm squared. Divide, and there's a. Dot with D instead, and you get b.",
    why: 'Shows exactly where perpendicularity is used: one term vanishes.',
    svg: () => tag(15) + strip('C ⟂ D, both nonzero, U = aC + bD.  (a) find a  (b) find b') + kit(KB, 3) +
      grid(M15, -2.4, 4, -1.2, 4.2, { nogrid: 1 }) + rmark(M15, [0, 0], [2, 1], [-1, 2], 12, 'c') +
      vec(M15, [0, 0], [2, 1], 'b', { l: 'C', lo: [6, 18] }) + vec(M15, [0, 0], [-1, 2], 'b', { l: 'D', lo: [-22, 0] }) +
      seg(M15, [3, 1.5], [2, 3.5], 'd', { dash: 1, sw: 1.4 }) + seg(M15, [-1, 2], [2, 3.5], 'd', { dash: 1, sw: 1.4 }) + seg(M15, [2, 1], [3, 1.5], 'a', { sw: 2, dash: 1 }) +
      vec(M15, [0, 0], [2, 3.5], 'b', { sw: 3.5, l: 'U = aC + bD', lo: [8, -8] }) +
      fm(40, 165, 'C · U = a C · C + b C · D', { s: 20 }) + jt(360, 165, 'dot both sides with C') +
      frag(1, fm(40, 205, '      = a‖C‖² + 0', { s: 20 }) + jt(280, 205, 'C · C = ‖C‖²,  C · D = 0: perpendicular') + line(244, 158, 328, 158, 'r', { sw: 2.5 })) +
      frag(2, ans(50, 270, '(a)  a = C · U / ‖C‖²', 22)) +
      frag(3, t(40, 340, 'dot with D instead:', { s: 17 }) + ans(50, 390, '(b)  b = D · U / ‖D‖²', 22)) });

  const M15b = plane(690, 474, 26);
  add({ s: 17, d: 38, ti: 'W: (c), one dot product', b: '1.P15.W2, 1.P15.T',
    tech: 'Working on the left. On the right the Skewed Grid on C and D (a square grid turned to C\'s direction, one unit per square): twelve steps along C, one back along D, landing on (8, 9). Toolkit row "dot product" glows.',
    mo: ['C = (3/5, 4/5) and D = (−4/5, 3/5).', 'Both have length 1, and C · D = 0: no dividing needed.', 'a = C · (8, 9) = 24/5 + 36/5 = 12.', 'Check: b = −1, and 12C − D = (8, 9) ✓.', 'On the grid: twelve steps along C, one back along D.', 'Banner: in plain words.'],
    vo: "Here C and D are perpendicular unit vectors, so no dividing is needed. a is C dot eight, nine: twenty-four fifths plus thirty-six fifths, which is twelve. And b comes out to minus one. Put them back, and you do get eight, nine. With perpendicular directions, each coefficient is one dot product. There's no system to solve.",
    why: 'The formula from (a) on real numbers, and a check that rebuilds the point.',
    svg: () => {
      const C = [0.6, 0.8], Dv = [-0.8, 0.6];
      return tag(15) + strip('(c) If (8, 9) = a(3/5, 4/5) + b(−4/5, 3/5), find a.') + kit(KB, 1) +
        skew(M15b, C, Dv, 14, 's', { clip: [620, 145, 356, 350], op: 0.3 }) + grid(M15b, -1, 10.5, -0.6, 10.5, { nogrid: 1 }) +
        vec(M15b, [0, 0], C, 'b', { sw: 2.5, h: 9 }) + vec(M15b, [0, 0], Dv, 'b', { sw: 2.5, h: 9 }) +
        t(M15b(...C)[0] + 6, M15b(...C)[1] + 14, 'C', { s: 14, c: 'b', w: 700 }) + t(M15b(...Dv)[0] - 18, M15b(...Dv)[1], 'D', { s: 14, c: 'b', w: 700 }) +
        fm(40, 160, 'C = (3/5, 4/5),   D = (−4/5, 3/5)', { s: 19 }) +
        frag(1, fm(40, 200, '‖C‖ = ‖D‖ = 1,  C · D = −12/25 + 12/25 = 0', { s: 17 }) + jt(40, 222, 'perpendicular unit vectors: no dividing needed')) +
        frag(2, fm(40, 266, 'a = C · (8, 9) = 24/5 + 36/5 = 12', { s: 19 }) + ans(50, 318, '(c)  a = 12', 24)) +
        frag(3, fm(40, 370, 'b = D · (8, 9) = −32/5 + 27/5 = −1', { s: 16, c: 'd' }) + fm(40, 398, '12(3/5, 4/5) − (−4/5, 3/5) = (8, 9)', { s: 16, c: 'd' }) + check(420, 399, 'g', 20)) +
        frag(4, vec(M15b, [0, 0], [7.2, 9.6], 'a', { dash: 1, l: '12C', lo: [-44, 0] }) + vec(M15b, [7.2, 9.6], [8, 9], 'a', { dash: 1 }) +
          dot(M15b, [8, 9], 'g', { l: '(8, 9)', lo: [10, 14], r: 6 })) +
        bn(5, "With perpendicular directions, each coefficient is one dot product. There's no system to solve.");
    } });

  /* ============ P16 · Turn the axes ============ */
  const r2 = Math.SQRT1_2;
  add({ s: 18, d: 18, ti: 'Q: turn the axes', b: '1.P16.Q',
    tech: Q + ' On the right of the card, the old axes and the new ones (dashed teal, turned 45° counterclockwise), with U and V. The answer uses the corrected value U = (√2/2, −√2/2); see the outline, Appendix A.',
    mo: QMO('The card: U = (1, 0), V = (2, 2), and the axes turned π/4.'),
    vo: 'Last one, problem sixteen. Turn the coordinate axes forty-five degrees counterclockwise. What are the new coordinates of one, zero, and two, two? Try it. [4 s]',
    why: 'Puts problem fifteen to work: new coordinates are dot products with the new unit axes.',
    svg: () => {
      const Mq = plane(690, 320, 52);
      return tag(16) + qcard('Turn the axes π/4 counterclockwise.',
        t(140, 200, 'Write', { s: 20 }) + fm(200, 200, 'U = (1, 0)', { s: 24 }) + t(140, 250, 'and', { s: 20 }) + fm(200, 250, 'V = (2, 2)', { s: 24 }) +
        t(140, 300, 'in the new coordinates.', { s: 20 }) +
        grid(Mq, -1.4, 3, -1.2, 2.5, { nogrid: 1, xl: 'x', yl: 'y' }) +
        seg(Mq, [-1.1, -1.1], [2.5, 2.5], 'c', { dash: 1, sw: 1.8 }) + seg(Mq, [1.1, -1.1], [-1.4, 1.4], 'c', { dash: 1, sw: 1.8 }) +
        t(Mq(2.5, 2.5)[0] + 6, Mq(2.5, 2.5)[1], 'x′', { s: 15, c: 'c', w: 700 }) + t(Mq(-1.4, 1.4)[0] - 18, Mq(-1.4, 1.4)[1], 'y′', { s: 15, c: 'c', w: 700 }) +
        vec(Mq, [0, 0], [1, 0], 'b', { l: 'U', lo: [0, 22] }) + vec(Mq, [0, 0], [2, 2], 'b', { l: 'V', lo: [10, 10] })) + pause('Try it.');
    } });

  const M16 = plane(700, 400, 66);
  add({ s: 18, d: 42, ti: 'W: dot with the new axes', b: '1.P16.W, 1.P16.T',
    tech: 'On the right the old axes; the new axes swing in 45° (teal, dashed) with their unit vectors E₁′ and E₂′ in teal. U\'s two new coordinates appear as dashed feet on the new axes; U sits 45° below x′. V lands right on x′ and glows. The teal check line confirms the lengths and U · V are unchanged. Toolkit row "turning the axes" glows.',
    mo: ['The new unit axes E₁′ and E₂′: perpendicular unit vectors.', 'So each new coordinate is a dot product, as in problem fifteen.', 'U: x′ = √2/2, y′ = −√2/2. It sits 45° below the new axis.', 'V: x′ = 2√2, y′ = 0. It lies right on the new axis.', 'U = (√2/2, −√2/2), V = (2√2, 0).', 'Check: lengths 1 and 2√2; U · V = 2 in both systems.', 'Banner: in plain words.'],
    vo: "The new axes point along these two perpendicular unit vectors, so each new coordinate is a dot product, just like the last problem. One, zero comes out as root two over two, minus root two over two: it's now below the new axis. And two, two lands exactly on the new x axis, at two root two. The lengths and the dot product haven't changed. Turning the axes changes coordinates, but never lengths or dot products.",
    why: 'Shows coordinates as dot products with the axes, and what turning keeps fixed.',
    svg: () => tag(16) + strip('Turn the axes π/4 counterclockwise. New coordinates of U = (1, 0) and V = (2, 2)?') + kit(KB, 5) +
      grid(M16, -1.4, 3.6, -1.2, 3.1, { nogrid: 1, xl: 'x', yl: 'y' }) +
      vec(M16, [0, 0], [1, 0], 'b', { l: 'U', lo: [4, 24] }) + vec(M16, [0, 0], [2, 2], 'b', { l: 'V', lo: [-26, -4] }) +
      frag(1, seg(M16, [-1.2, -1.2], [3.2, 3.2], 'c', { dash: 1, sw: 1.8 }) + seg(M16, [1.4, -1.4], [-1.4, 1.4], 'c', { dash: 1, sw: 1.8 }) +
        t(M16(3.2, 3.2)[0] + 6, M16(3.2, 3.2)[1] + 4, 'x′', { s: 16, c: 'c', w: 700 }) + t(M16(-1.4, 1.4)[0] - 20, M16(-1.4, 1.4)[1], 'y′', { s: 16, c: 'c', w: 700 }) +
        vec(M16, [0, 0], [r2, r2], 'c', { sw: 3, l: 'E₁′', lo: [-38, -4], ls: 14 }) + vec(M16, [0, 0], [-r2, r2], 'c', { sw: 3, l: 'E₂′', lo: [-30, -6], ls: 14 }) +
        fm(40, 160, 'E₁′ = (√2/2, √2/2),   E₂′ = (−√2/2, √2/2)', { s: 17, c: 'c' }) +
        jt(40, 184, 'perpendicular unit vectors: each new coordinate is a dot product')) +
      frag(2, seg(M16, [1, 0], [0.5, 0.5], 'b', { dash: 1, sw: 1.4 }) + seg(M16, [1, 0], [0.5, -0.5], 'b', { dash: 1, sw: 1.4 }) +
        fm(40, 230, 'U:  x′ = U · E₁′ = √2/2', { s: 18 }) + fm(40, 258, '    y′ = U · E₂′ = −√2/2', { s: 18 }) + jt(340, 258, "45° below the new axis")) +
      frag(3, vec(M16, [0, 0], [2, 2], 'g', { sw: 3.5 }) +
        fm(40, 302, 'V:  x′ = V · E₁′ = 2√2', { s: 18 }) + fm(40, 330, '    y′ = V · E₂′ = 0', { s: 18 }) + jt(340, 330, 'right on the new axis')) +
      frag(4, ans(50, 386, 'U = (√2/2, −√2/2),   V = (2√2, 0)', 20)) +
      frag(5, fm(40, 440, '‖U‖ = 1,  ‖V‖ = 2√2,  U · V = 2  in both systems', { s: 15, c: 'c' }) + check(500, 441, 'g', 18)) +
      bn(6, 'Turning the axes changes coordinates, but never lengths or dot products.') });

  /* ============ S1 · Outro ============ */
  add({ s: 19, d: 20, ti: 'Sixteen answers', b: '1.S1',
    tech: 'The sixteen green answer boxes, each shrunk to a small tile with its problem number and a ✓, fill a 4 × 4 grid in order (about 0.15 s apart). Then they fade back and the title card comes up, with the countdown ring as its logo, and holds ~1.5 s.',
    mo: ['The frame clears.', 'Sixteen ticks fill a 4 × 4 grid.', 'Title: Pause and Plot: In the Plane, with the ring as its logo.'],
    vo: "That's all sixteen. If one tripped you up, go back to its four seconds and try it again before you watch the answer.",
    why: 'Closes the loop on the promise, and invites a second try.',
    svg: () => frag(1, [...Array(16)].map((_, k) => { const x = 290 + (k % 4) * 110, y = 70 + Math.floor(k / 4) * 62;
      return box(x, y, 90, 48, k < 10 ? 'b' : 'c', { fo: 0.08 }) + t(x + 30, y + 31, String(k + 1), { a: 'middle', s: 18, w: 700 }) + check(x + 64, y + 32, 'g', 20); }).join('')) +
      frag(2, ring(500, 380, 4, { r: 30 }) + t(500, 470, 'Pause and Plot', { a: 'middle', s: 44, w: 800 }) + t(500, 506, 'In the Plane', { a: 'middle', s: 22, c: 'b', w: 700 })) });

  let acc = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = acc; acc += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: acc };
})(typeof window !== 'undefined' ? window : globalThis);
