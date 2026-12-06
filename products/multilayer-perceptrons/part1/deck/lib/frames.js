/* Storyboard data for "One Neuron, One Line": one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when left out) · b: outline beat ids (OUTLINE.md, part 1)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   The learning plot is computed (data.py: 50 points, online logistic updates); DATA below is generated. The video stands alone. */
(function (G) {
  const D = G.SB_DRAW;
  const { box, pill, arr, line, frag, fragOut, card, check, cross, ring, plane, grid, dot, cells, banner, pl, col, e, samp, curve } = D;
  // text with subscripts: 'w_h' draws the letters after _ as a subscript
  const t = (x, y, s, o = {}) => {
    if (typeof s !== 'string' || !/_[A-Za-z0-9]/.test(s)) return D.t(x, y, s, o);
    const size = o.s || 18, sh = Math.round(size * 0.28);
    const parts = s.split(/_([A-Za-z0-9]+)/);
    const body = parts.map((p, i) => i % 2 ? `<tspan dy="${sh}" font-size="${Math.round(size * 0.72)}">${e(p)}</tspan>` : i ? `<tspan dy="${-sh}">${e(p) || '​'}</tspan>` : e(p)).join('');
    return `<text x="${x}" y="${y}" font-size="${size}" fill="${col(o.c)}" text-anchor="${o.a || 'start'}" font-weight="${o.w || 500}"${o.m ? ' class="mono" xml:space="preserve"' : ''}>${body}</text>`;
  };
  const fm = (x, y, s, o = {}) => t(x, y, s, { s: 20, m: 1, ...o });
  const DATA = {"A":[[0.123,-2.006],[-0.77,-0.912],[-1.249,-0.719],[-2.111,-0.728],[-1.476,1.228],[-0.876,-0.794],[-1.155,-0.967],[-1.58,-0.815],[-0.735,-0.731],[-0.473,-0.71],[-0.987,0.25],[-0.7,-0.878],[-1.101,-0.303],[0.064,-0.748],[-1.134,-0.049],[-1.488,-0.76],[-0.515,-0.281],[-0.95,-0.231],[-2.555,-0.038],[-1.528,-1.518],[-0.848,-0.215],[-1.245,-1.192],[-0.986,-0.629],[-0.227,-0.189],[-0.893,0.011]],"B":[[0.887,0.291],[1.321,1.12],[0.882,0.369],[1.126,-0.572],[1.38,1.07],[0.099,0.834],[0.47,1.216],[-0.119,0.297],[1.39,1.436],[-0.187,0.526],[1.18,0.465],[1.875,0.145],[1.195,0.223],[1.773,0.788],[0.795,-0.145],[1.925,1.214],[1.414,1.426],[1.192,0.448],[0.56,0.36],[1.754,-0.003],[0.672,0.623],[1.124,1.116],[0.313,-0.152],[0.998,1.467],[1.416,0.919]],"snaps":{"0":[0.0,0.3,-0.6],"5":[0.05,0.401,-0.45],"20":[0.012,0.972,-0.074],"100":[0.005,1.947,0.71],"1500":[0.473,4.395,2.928]},"acc":1.0,"worked":{"y":0.8,"r":1,"x":[1,2,-2],"eta":0.5,"dw":[0.1,0.2,-0.2]}};

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'Why neurons', fam: 'em' },
    { id: 'S2', name: 'The perceptron', fam: 'se' },
    { id: 'S3', name: 'Learning online', fam: 'ac' },
    { id: 'S4', name: 'Boolean functions', fam: 'em' },
    { id: 'S5', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  const add = f => F.push(f);
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const pz = () => ring(930, 62, 4, { l: 'pause · 4 s' });
  const PAUSE = 'Pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  // a unit: a circle with a label inside
  const node = (x, y, r, c, l, o = {}) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col(c)}" fill-opacity="${o.fo != null ? o.fo : 0.14}" stroke="${col(c)}" stroke-width="${o.sw || 2.5}"/>` +
    (l != null ? t(x, y + (o.ls || 18) * 0.36, l, { a: 'middle', s: o.ls || 18, c: o.lc || c, w: 700, m: o.lm }) : '');
  // a connection from (x1, y1) to (x2, y2) stopping short of two circles of radius r1, r2; o.l a weight label
  const wire = (x1, y1, x2, y2, r1, r2, c = 'd', o = {}) => {
    const a = Math.atan2(y2 - y1, x2 - x1), sx = x1 + r1 * Math.cos(a), sy = y1 + r1 * Math.sin(a), ex = x2 - r2 * Math.cos(a), ey = y2 - r2 * Math.sin(a);
    const lf = o.lf != null ? o.lf : 0.45, lx = sx + (ex - sx) * lf, ly = sy + (ey - sy) * lf;
    return arr(sx, sy, ex, ey, c, { sw: o.sw || 2, h: 9 }) + (o.l != null ? t(lx + (o.lo ? o.lo[0] : 0), ly + (o.lo ? o.lo[1] : -8), o.l, { a: 'middle', s: o.ls || 15, c: o.lc || 'a', w: 700, m: 1 }) : '');
  };
  // a small step or sigmoid glyph inside a unit
  const glyph = (x, y, k = 'step', c = 'c') => k === 'step'
    ? `<polyline points="${x - 12},${y + 7} ${x},${y + 7} ${x},${y - 7} ${x + 12},${y - 7}" fill="none" stroke="${col(c)}" stroke-width="2.5"/>`
    : pl(samp(u => [x + u * 13, y - 8 * Math.tanh(u * 2.2)], -1, 1, 20), c, { sw: 2.5 });
  // the line w0 + w1 x + w2 y = 0 clipped to the box [x0, x1] × [y0, y1]
  const lineW = (M, w, x0, x1, y0, y1, c = 'g', o = {}) => {
    const pts = [];
    if (Math.abs(w[2]) > 1e-9) for (const x of [x0, x1]) { const y = -(w[0] + w[1] * x) / w[2]; if (y >= y0 - 1e-9 && y <= y1 + 1e-9) pts.push([x, y]); }
    if (Math.abs(w[1]) > 1e-9) for (const y of [y0, y1]) { const x = -(w[0] + w[2] * y) / w[1]; if (x > x0 && x < x1) pts.push([x, y]); }
    if (pts.length < 2) return '';
    return line(...M(...pts[0]), ...M(...pts[1]), c, { sw: o.sw || 3, dash: o.dash, op: o.op });
  };
  // the part of the box [x0, x1] × [y0, y1] where w0 + w1 x + w2 y > 0, as a polygon of math points
  const halfBox = (w, x0, x1, y0, y1) => {
    const poly = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], f = p => w[0] + w[1] * p[0] + w[2] * p[1], out = [];
    poly.forEach((p, i) => { const q = poly[(i + 1) % 4], fp = f(p), fq = f(q);
      if (fp > 0) out.push(p);
      if ((fp > 0) !== (fq > 0)) { const u = fp / (fp - fq); out.push([p[0] + u * (q[0] - p[0]), p[1] + u * (q[1] - p[1])]); } });
    return out;
  };
  const P1 = DATA;
  const A = P1.A, B = P1.B, SN = P1.snaps;

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'A weighted vote', b: '1.1',
    tech: 'Three input circles (blue) x₁ = 1, x₂ = 0, x₃ = 1 and a bias circle +1 on the left, wires with gold weights 0.6, −0.4, 0.3 and −0.5 into one violet unit with a step glyph. Step 1: the sum written out: 0.6·1 − 0.4·0 + 0.3·1 − 0.5 = 0.4 > 0 → output 1 (green). Step 2: caption "the whole machine: multiply, add, compare with zero".',
    mo: ['Inputs and weights.', 'The sum and the decision.', 'That is all it does.'],
    vo: "Three inputs come in: one, zero and one. Each has a weight, and there's one more input that is always plus one, with a weight of its own. {s1} Multiply each input by its weight, and add: zero point six, minus nothing, plus zero point three, minus zero point five. That's zero point four. It's above zero, so the answer is one. {s2} That's the whole machine: multiply, add, compare with zero. The interesting part is where the weights come from.",
    why: 'Shows the perceptron as arithmetic before any terminology.',
    svg: () => {
      const ins = [[1, 'x_1 = 1', 0.6], [0, 'x_2 = 0', -0.4], [1, 'x_3 = 1', 0.3]], ux = 560, uy = 250;
      let s = hd('A weighted vote');
      ins.forEach(([v, l, w], i) => { const y = 130 + i * 110; s += node(180, y, 34, 'b', String(v), { ls: 22 }) + t(120, y + 6, l, { a: 'end', s: 16, c: 'b' }) + wire(180, y, ux, uy, 34, 50, 'd', { l: String(w), lf: 0.5 }); });
      s += node(180, 470, 30, 's', '+1', { ls: 18 }) + t(120, 476, 'bias', { a: 'end', s: 15, c: 'd' }) + wire(180, 470, ux, uy, 30, 50, 'd', { l: '−0.5', lf: 0.5, lo: [0, 18] });
      s += node(ux, uy, 50, 'v', null) + glyph(ux, uy) + arr(ux + 52, uy, ux + 130, uy, 'v', { sw: 2.5 });
      s += frag(1, fm(660, 170, '0.6·1 − 0.4·0 + 0.3·1 − 0.5', { s: 18 }) + fm(660, 205, '= 0.4  > 0', { s: 18, c: 'a' }) + node(720, 250, 28, 'g', '1', { ls: 22 }) + t(760, 256, 'output', { s: 16, c: 'g' }));
      return s + frag(2, t(500, 520, 'multiply, add, compare with zero', { a: 'middle', s: 22, c: 'i', w: 700 }));
    } });

  add({ s: 0, ti: 'Title: One Neuron, One Line', b: '1.2',
    tech: 'Title "One Neuron, One Line", subtitle "The perceptron, and how it learns". Step 1: four numbered stops joined by arrows: 1 one unit · 2 learning one example at a time · 3 Boolean functions · 4 where one line is not enough.',
    mo: ['One Neuron, One Line.', 'Four stops.'],
    vo: "One Neuron, One Line. {s1} We'll build the unit, called a perceptron. We'll see how it learns, one example at a time. We'll use it on logic functions like AND and OR. And we'll find the simple problem it can't solve, which is where networks with layers begin.",
    why: 'Road map.',
    svg: () => t(500, 160, 'One Neuron, One Line', { a: 'middle', s: 58, w: 800 }) + t(500, 210, 'The perceptron, and how it learns', { a: 'middle', s: 22, c: 'd' }) +
      frag(1, [['one unit', 'v'], ['learning online', 'a'], ['Boolean functions', 'b'], ['one line is not enough', 'r']].map(([l, c], i) => {
        const x = 140 + i * 240;
        return node(x, 330, 26, c, String(i + 1), { ls: 22 }) + t(x, 392, l, { a: 'middle', s: 16, c: 'i', w: 600 }) + (i < 3 ? arr(x + 32, 330, x + 206, 330, 'k', { sw: 2 }) : '');
      }).join('')) });

  /* ============ S1 · Why neurons ============ */
  add({ s: 1, ti: 'Why look at brains', b: '1.3',
    tech: 'Left card "brain": about 10¹¹ neurons, each connected to about 10⁴ others, all working in parallel; processing and memory in the same place (synapses). Step 1: three stacked bars, Marr\'s levels: computational theory (what is computed and why) · representation and algorithm · hardware. Step 2: a sparrow and an airplane icon-free text pair under "aerodynamics": two hardware implementations of one theory.',
    mo: ['What a brain has.', 'Three levels of explanation.', 'Sparrow and airplane.'],
    vo: "Why would a learning machine look like a neuron? A brain has around ten to the eleven neurons, each connected to about ten thousand others, all working at once. And unlike a computer, it keeps memory and processing in the same place, in the connections. {s1} One useful way to think about this splits any information processor into three levels. The computational theory: what is being computed, and why. The representation and algorithm: how. And the hardware that runs it. {s2} A sparrow flaps its wings, and an airplane doesn't, but both obey the same aerodynamics. Neural networks work at the middle level: we borrow the representation, not the feathers.",
    why: 'Motivation without overselling the biology.',
    svg: () => hd('Why look at brains') + card(40, 90, 380, 220, 'a brain', [], 'v', { ts: 20 }) +
      t(60, 160, '≈ 10¹¹ neurons', { s: 20, w: 700 }) + t(60, 200, '≈ 10⁴ connections each', { s: 20, w: 700 }) + t(60, 240, 'all working in parallel', { s: 17, c: 'd' }) + t(60, 280, 'memory lives in the connections', { s: 17, c: 'd' }) +
      frag(1, [['computational theory', 'what, and why', 'g'], ['representation and algorithm', 'how', 'a'], ['hardware', 'what runs it', 's']].map(([a, b, c], i) =>
        box(480, 95 + i * 72, 470, 58, c, { fo: 0.1 }) + t(500, 130 + i * 72, a, { s: 19, c, w: 700 }) + t(930, 130 + i * 72, b, { a: 'end', s: 15, c: 'd' })).join('')) +
      frag(2, box(40, 350, 910, 120, 'c', { fo: 0.06 }) + t(495, 395, 'aerodynamics', { a: 'middle', s: 24, c: 'c', w: 800 }) +
        t(270, 440, 'a sparrow flaps', { a: 'middle', s: 18 }) + t(720, 440, 'an airplane does not', { a: 'middle', s: 18 }) + cap(495, 500, 'same theory, different hardware: borrow the idea, not the feathers', { a: 'middle', s: 16 })) });

  add({ s: 1, ti: 'Built for parallel hardware', b: '1.4',
    tech: 'Two cards: SIMD (one instruction, many data: easy to program, rarely fits) and MIMD (many instructions: general, hard to program). Step 1: a third card in violet: "neural instruction, multiple data": many simple processors, each with a little memory holding its weights; learning sets the weights. Step 2: caption "today: GPUs run these sums in parallel".',
    mo: ['Two kinds of parallel machine.', 'A third kind.', 'Today.'],
    vo: "There's also an engineering reason. Parallel machines come in two kinds. Either every processor runs the same instruction on different data, which is easy to program but rarely fits the problem. Or every processor runs its own program, which is general but hard to write. {s1} A neural network is a third kind: many simple processors, all doing the same small sum, each with a little memory holding its own weights. Nobody has to program the weights. The machine learns them from examples. {s2} Today, that's what graphics processors do: the sums of a network are matrix products, and they run in parallel.",
    why: 'Why the representation suits hardware, briefly.',
    svg: () => hd('Built for parallel hardware') + card(40, 100, 440, 150, 'one instruction, many data', ['easy to program', 'few problems fit'], 's', { ts: 18, bs: 16, lh: 28, sans: 1 }) +
      card(520, 100, 440, 150, 'many instructions, many data', ['general', 'hard to program'], 's', { ts: 18, bs: 16, lh: 28, sans: 1 }) +
      frag(1, card(40, 280, 920, 130, 'neural instruction, multiple data', ['many simple processors, the same small sum, local memory = weights', 'the weights are learned from examples, not programmed'], 'v', { ts: 20, bs: 16, lh: 28, sans: 1 })) +
      frag(2, t(500, 470, 'today: graphics processors run the sums as matrix products, in parallel', { a: 'middle', s: 18, c: 'c' })) });

  /* ============ S2 · The perceptron ============ */
  add({ s: 2, ti: 'The perceptron', b: '1.5',
    tech: 'Diagram: inputs x₀ = +1, x₁ … x_d (blue), weights w₀ … w_d (gold) into one unit y (violet). Formula y = Σ wⱼxⱼ + w₀ = wᵀx with augmented vectors. Step 1: with one input, a plane on the right: y = w x + w₀ is a line, slope w, intercept w₀ (three dots and the line). Step 2: more inputs: a plane, a hyperplane: linear regression.',
    mo: ['Inputs, weights, one output.', 'One input: a line.', 'Many inputs: a hyperplane.'],
    vo: "Here's the general unit. Inputs x one to x d, each with a weight w. The extra input, x zero, is always plus one, and its weight, w zero, is the intercept. The output is the weighted sum, which we write compactly as w transpose x, with both vectors including that extra one. {s1} With a single input, y equals w x plus w zero: that's a line, with slope w and intercept w zero. So one perceptron can do a straight-line fit. {s2} With more inputs, the line becomes a plane, or a hyperplane in higher dimensions. A perceptron is linear regression, drawn as a network.",
    why: 'Notation, and the link to the linear model.',
    svg: () => {
      let s = hd('The perceptron');
      const ins = [['+1', 'x_0', 'w_0'], ['x_1', '', 'w_1'], ['x_j', '', 'w_j'], ['x_d', '', 'w_d']];
      ins.forEach(([l, sub, w], i) => { const y = 120 + i * 90; s += node(110, y, 28, i ? 'b' : 's', l, { ls: 17 }) + wire(110, y, 330, 255, 28, 42, 'd', { l: w, lf: 0.55 }); });
      s += node(330, 255, 42, 'v', 'y', { ls: 24 }) + fm(40, 500, 'y = Σ w_j x_j + w_0 = wᵀx', { s: 22 });
      const M = plane(700, 330, 90);
      s += frag(1, grid(M, -2.3, 2.6, -1.8, 2.2, { nogrid: 1, xl: 'x', yl: 'y' }) + [[-1.5, -0.4], [-0.3, 0.5], [0.8, 1.0], [1.7, 1.8], [-1, 0.1]].map(p => dot(M, p, 'b')).join('') +
        line(...M(-2.2, -0.75), ...M(2.4, 2.1), 'a', { sw: 3 }) + fm(470, 140, 'y = w x + w_0', { s: 20, c: 'a' }) + cap(470, 168, 'slope w, intercept w_0'));
      return s + frag(2, t(700, 500, 'more inputs: a hyperplane', { a: 'middle', s: 19, c: 'g', w: 700 }));
    } });

  add({ s: 2, ti: 'A line that classifies', b: '1.6',
    tech: 'Computed two-class scatter (blue class 2, gold class 1, 25 each) with the trained line wᵀx = 0 (green). Threshold glyph and s(a) = 1 if a > 0, else 0. Step 1: shade the positive side gold: "choose C₁"; the other side blue: "choose C₂". Step 2: caption "assumes the classes are linearly separable".',
    mo: ['The threshold.', 'Two half-planes.', 'The assumption.'],
    vo: "To classify, put a threshold on the output: s of a is one if a is above zero, and zero otherwise. {s1} The equation w transpose x equals zero is a line, or a hyperplane, and it splits the input space in two. On the positive side, choose class one; on the other side, class two. {s2} Of course, this only works if a line can separate the classes. That assumption is called linear separability, and we'll come back to it.",
    why: 'The perceptron as a linear discriminant.',
    svg: () => {
      const M = plane(300, 300, 70), w = SN['1500'];
      let s = hd('A line that classifies') + grid(M, -3.2, 3.2, -3, 3, { nogrid: 1, xl: 'x₁', yl: 'x₂' });
      s += frag(1, pl(halfBox(w, -3.2, 3.2, -3, 3).map(p => M(...p)), 'a', { fill: 'a', fo: 0.08, sw: 0 }) + pl(halfBox([-w[0], -w[1], -w[2]], -3.2, 3.2, -3, 3).map(p => M(...p)), 'b', { fill: 'b', fo: 0.06, sw: 0 }) +
        t(480, 120, 'choose C_1', { s: 18, c: 'a', w: 700 }) + t(80, 500, 'choose C_2', { s: 18, c: 'b', w: 700 }));
      s += A.map(p => dot(M, p, 'b', { r: 4.5 })).join('') + B.map(p => dot(M, p, 'a', { r: 4.5 })).join('') + lineW(M, w, -3.2, 3.2, -3, 3, 'g');
      s += box(620, 110, 340, 150, 'c', { fo: 0.06 }) + fm(640, 160, 's(a) = 1  if a > 0', { s: 19 }) + fm(640, 195, '       0  otherwise', { s: 19 }) + fm(640, 240, 'y = s(wᵀx)', { s: 19, c: 'c' });
      return s + frag(2, t(620, 330, 'assumes a line can separate', { s: 18, c: 'r', w: 600 }) + t(620, 358, 'the classes: linear separability', { s: 18, c: 'r', w: 600 }));
    } });

  add({ s: 2, ti: 'Probabilities and many classes', b: '1.7',
    tech: 'Left: sigmoid curve from 0 to 1 over a, labelled y = sigmoid(wᵀx) ≈ P(C₁|x). Step 1: right: K parallel perceptrons, inputs x₀ … x_d, outputs y₁ … y_K, a weight matrix W (K × (d + 1)), y = Wx. Step 2: softmax box yᵢ = exp oᵢ / Σₖ exp oₖ: "all outputs needed". Step 3: caption "K < d: also a linear map to fewer dimensions".',
    mo: ['A probability.', 'K outputs.', 'Softmax.', 'Also a projection.'],
    vo: "If we want a probability rather than a yes or no, replace the threshold with a sigmoid. Its output runs smoothly from zero to one, and estimates the probability of class one. {s1} For K classes, put K perceptrons side by side, all reading the same inputs. Each has its own weight vector, and together they form a weight matrix W, so the outputs are W times x. {s2} To turn those into probabilities, pass them through the softmax: the exponential of each output, divided by the sum over all of them. That needs every output at once. {s3} And if K is smaller than d, the same layer is simply a linear map into fewer dimensions.",
    why: 'Outputs for probabilities and for K classes.',
    svg: () => {
      const M = plane(90, 330, 1); const sg = a => 1 / (1 + Math.exp(-a));
      let s = hd('Probabilities and many classes') + line(70, 330, 400, 330, '#4a505c', { sw: 1.5 }) + line(235, 330, 235, 150, '#4a505c', { sw: 1.5 }) +
        pl(samp(a => [235 + a * 30, 330 - 160 * sg(a)], -5.5, 5.5, 60), 'c', { sw: 3 }) + line(70, 170, 400, 170, 'k', { dash: 1 }) + cap(405, 174, '1') + cap(405, 334, '0') +
        fm(60, 390, 'y = sigmoid(wᵀx)', { s: 19, c: 'c' }) + t(60, 422, '≈ P(C_1 | x)', { s: 18 });
      const ix = 520, ox = 820;
      let net = '';
      [0, 1, 2, 3].forEach(i => [0, 1, 2].forEach(k => { net += line(ix, 120 + i * 80, ox, 160 + k * 90, 'k', { sw: 1.4 }); }));
      [0, 1, 2, 3].forEach(i => { net += node(ix, 120 + i * 80, 22, i ? 'b' : 's', ['x_0', 'x_1', 'x_j', 'x_d'][i], { ls: 14 }); });
      [0, 1, 2].forEach(k => { net += node(ox, 160 + k * 90, 24, 'v', ['y_1', 'y_i', 'y_K'][k], { ls: 15 }); });
      s += frag(1, net + fm(600, 470, 'y = Wx', { s: 20, c: 'v' }) + cap(600, 495, 'W: K × (d + 1)'));
      s += frag(2, box(700, 440, 280, 70, 'a', { fo: 0.08 }) + fm(715, 470, 'y_i = exp o_i', { s: 16 }) + fm(715, 495, '      / Σ_k exp o_k', { s: 16 }));
      return s + frag(3, cap(60, 520, 'with K < d, the same layer is a linear map to fewer dimensions', { s: 16, c: 'i' }));
    } });

  /* ============ S3 · Learning online ============ */
  add({ s: 3, ti: 'Learning one example at a time', b: '1.8',
    tech: 'Three reasons as pills: no stored sample · the problem drifts · sensors wear. Step 1: a stream of examples (x¹, r¹), (x², r²), … entering the unit one by one; after each, the weights move "a little". Step 2: the error on one example and a downhill arrow on a bowl curve: gradient descent, step size η, decreased over time. Step 3: caption: random order = stochastic gradient descent; normalise inputs to the same scale.',
    mo: ['Why online.', 'One at a time.', 'Downhill.', 'Practicalities.'],
    vo: "Where do the weights come from? We could solve for them all at once. But networks usually learn online, one example at a time, and there are good reasons. You don't have to store the data. The problem may drift, like a speech recogniser adapting to its user. And a robot's sensors may wear. {s1} So examples arrive one after another, and after each one, every weight moves a little, without forgetting what came before. {s2} Which way? Downhill on the error for that one example: gradient descent, with a step size eta, the learning factor, which we shrink over time so the weights settle. {s3} Visiting the examples in random order is called stochastic gradient descent. And it helps to scale the inputs to a similar range, since one eta serves every weight.",
    why: 'Online learning and SGD, motivated.',
    svg: () => {
      let s = hd('Learning one example at a time') + ['no stored sample', 'the problem drifts', 'sensors wear'].map((l, i) => pill(40 + i * 250, 80, l, 's', { s: 16 })).join('');
      s += frag(1, ['(x¹, r¹)', '(x², r²)', '(x³, r³)'].map((l, i) => box(40 + i * 120, 170, 105, 44, 'b', { fo: 0.1, l, ls: 15, lm: 1 })).join('') + arr(410, 192, 470, 192, 'b') + node(520, 192, 34, 'v', 'w', { ls: 20 }) + t(570, 198, 'nudge the weights a little, then the next one', { s: 16 }));
      const M = plane(280, 470, 1);
      s += frag(2, pl(samp(u => [140 + u * 280, 470 - 160 * ((u - 0.55) ** 2) * 2.2], 0, 1, 50), 'c', { sw: 2.5 }) + `<circle cx="224" cy="448" r="7" fill="${col('a')}"/>` + arr(228, 452, 262, 466, 'a', { sw: 3, h: 9 }) +
        t(300, 420, 'downhill on this example\'s error', { s: 16, c: 'a' }) + fm(560, 330, 'step size η: the learning factor', { s: 17, c: 'a' }) + cap(560, 358, 'made smaller over time, so the weights settle'));
      return s + frag(3, cap(560, 430, 'random order: stochastic gradient descent', { s: 16, c: 'i' }) + cap(560, 460, 'inputs on a similar scale: one η serves all', { s: 16, c: 'i' }));
    } });

  add({ s: 3, ti: 'The update for regression', b: '1.9',
    tech: 'E = 1/2 (r − y)² for one example, y = Σ wⱼxⱼ. Step 1: derivative ∂E/∂wⱼ = −(r − y) xⱼ. Step 2: boxed Δwⱼ = η (r − y) xⱼ, with labels under each factor: learning factor · desired − actual · input.',
    mo: ['The error on one example.', 'Its slope.', 'The update.'],
    vo: "Take regression first. On one example, with desired output r and actual output y, the error is one half of r minus y, squared. {s1} The slope of that error with respect to weight j is minus r minus y, times x j. {s2} Step against the slope, and the update is: delta w j equals eta, times r minus y, times x j. Learning factor, times the error, times the input.",
    why: 'Derives the delta rule.',
    svg: () => hd('The update for regression') + fm(80, 150, 'E = 1/2 (r − y)²,    y = Σ w_j x_j', { s: 24 }) +
      frag(1, fm(80, 240, '∂E/∂w_j = −(r − y) x_j', { s: 24, c: 'c' })) +
      frag(2, box(80, 300, 560, 80, 'g', { fo: 0.08 }) + fm(110, 350, 'Δw_j = η (r − y) x_j', { s: 30, c: 'g' }) +
        t(245, 410, 'learning factor', { a: 'middle', s: 15, c: 'a' }) + t(370, 410, 'desired − actual', { a: 'middle', s: 15, c: 'r' }) + t(520, 410, 'input', { a: 'middle', s: 15, c: 'b' })) });

  add({ s: 3, ti: 'The same rule for classes', b: '1.10',
    tech: 'Three rows, each with its output and error, all ending in the same update form (green column): regression (y = wᵀx, squared error) → Δwⱼ = η(r − y)xⱼ; two classes (y = sigmoid(wᵀx), cross-entropy −r log y − (1 − r) log(1 − y)) → Δwⱼ = η(r − y)xⱼ; K classes (softmax, −Σ rᵢ log yᵢ) → Δwᵢⱼ = η(rᵢ − yᵢ)xⱼ. Rows appear one per step.',
    mo: ['Regression.', 'Two classes.', 'K classes.'],
    vo: "For classification, the output and the error change, but watch the update. {s1} With two classes, the output is a sigmoid, and the error is the cross-entropy: minus r log y, minus one minus r, log of one minus y. Work out the slope, and the update is exactly the same form: eta, times r minus y, times x j. {s2} With K classes, a softmax and its cross-entropy: and again, delta w i j is eta, times r i minus y i, times x j. Three different models, one rule.",
    why: 'Shows the shared form of the update across losses.',
    svg: () => {
      const rows = [['regression', 'y = wᵀx', '1/2 (r − y)²', 'Δw_j = η(r − y)x_j'], ['two classes', 'y = sigmoid(wᵀx)', 'cross-entropy', 'Δw_j = η(r − y)x_j'], ['K classes', 'y = softmax(Wx)', '−Σ r_i log y_i', 'Δw_ij = η(r_i − y_i)x_j']];
      const R = ([a, b, c, d], i) => box(40, 110 + i * 120, 920, 96, i ? 's' : 'b', { fo: 0.05 }) + t(60, 150 + i * 120, a, { s: 19, w: 700 }) + fm(60, 182 + i * 120, b, { s: 15, c: 'd' }) +
        fm(330, 166 + i * 120, c, { s: 16, c: 'c' }) + fm(620, 168 + i * 120, d, { s: 20, c: 'g' });
      return hd('The same rule for classes') + R(rows[0], 0) + frag(1, R(rows[1], 1)) + frag(2, R(rows[2], 2));
    } });

  add({ s: 3, ti: 'Reading the rule', b: '1.11',
    tech: 'The update η (r − y) xⱼ in large mono at top. Four short cards appear in turn: "no error, no change" (r = y); "too small: positive inputs\' weights up, negative inputs\' weights down" (with ↑/↓ arrows); "bigger input, bigger change"; "η too big: short memory; too small: slow".',
    mo: ['The rule.', 'No error.', 'Which direction.', 'How much.', 'The learning factor.'],
    vo: "Let's read the rule. {s1} If the output is already right, r minus y is zero, and nothing changes. {s2} If the output is too small, r minus y is positive. Then a weight on a positive input goes up, and a weight on a negative input goes down, and both changes push the output up. Too large, and everything reverses. {s3} The bigger the input, the bigger the change to its weight: an input near zero barely affects the output, so its weight barely moves. {s4} And eta sets the pace. Too big, and the weights chase the latest example, like a very short memory. Too small, and learning takes forever.",
    why: 'Builds intuition for the delta rule.',
    svg: () => hd('Reading the rule') + fm(500, 120, 'Δw_j = η (r − y) x_j', { a: 'middle', s: 30, c: 'g' }) +
      frag(1, card(40, 170, 440, 120, 'r = y', ['no error: no change'], 'g', { ts: 20, bs: 18, sans: 1, lh: 26 })) +
      frag(2, card(520, 170, 440, 120, 'y too small: r − y > 0', ['xⱼ > 0:  wⱼ ↑     xⱼ < 0:  wⱼ ↓', 'either way, the output goes up'], 'a', { ts: 18, bs: 16, lh: 28 })) +
      frag(3, card(40, 320, 440, 120, 'big input, big change', ['an input near 0 barely moves y,', 'so its weight barely moves'], 'b', { ts: 20, bs: 16, sans: 1, lh: 26 })) +
      frag(4, card(520, 320, 440, 120, 'the learning factor η', ['too big: a very short memory', 'too small: very slow'], 'c', { ts: 20, bs: 16, sans: 1, lh: 26 })) });

  add({ s: 3, ti: 'Pause: which way does w₂ move?', b: '1.12',
    tech: 'Gold question card: y = 0.8, r = 1, x₂ = −2, η = 0.5. "Does w₂ go up or down, and by how much?" Ring top right. Step 1: the answer: Δw₂ = 0.5 · (1 − 0.8) · (−2) = −0.2 (rose arrow down); note: "x₂ is negative, so a smaller w₂ makes the output larger". ' + PAUSE,
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Your turn. The output is zero point eight, the target is one, the learning factor is zero point five, and input two is minus two. Does w two go up or down, and by how much? <gap 4> {s1} Down, by zero point two: zero point five, times zero point two, times minus two. That sounds backwards, since the output was too small. But x two is negative, so making its weight smaller makes the product larger, and the output goes up.",
    why: 'Checks the sign logic of the update.',
    svg: () => hd('Your turn') + pz() + box(100, 110, 800, 140, 'a', { fo: 0.07 }) +
      fm(130, 160, 'y = 0.8    r = 1    x_2 = −2    η = 0.5', { s: 22 }) + t(130, 215, 'Does w_2 go up or down, and by how much?', { s: 22, w: 700 }) +
      frag(1, box(100, 290, 800, 170, 'g', { fo: 0.07 }) + fm(130, 340, 'Δw_2 = 0.5 · (1 − 0.8) · (−2) = −0.2', { s: 22, c: 'g' }) + arr(860, 310, 860, 370, 'r', { sw: 3 }) +
        t(130, 395, 'down: x_2 is negative, so a smaller w_2', { s: 18 }) + t(130, 425, 'makes w_2 x_2 larger, and the output goes up', { s: 18 })) });

  add({ s: 3, ti: 'Watching it learn', b: '1.13',
    tech: 'Computed: 50 points (25 blue, 25 gold), online logistic updates with η = 0.1 from a deliberately poor start. The line after 0 updates (dashed rose), then 5, 20, 100 (dim), then 1,500 (green). Caption "1,500 updates: 30 passes; every point on its side".',
    mo: ['The start.', 'After 5 and 20.', 'After 100.', 'After 1,500.'],
    vo: "Here's the rule at work, on fifty points. The line starts in a poor position. {s1} After five updates it has already turned, and after twenty it's roughly in place. {s2} After a hundred, it's close. {s3} After fifteen hundred, which is thirty passes through the data, every point is on its own side. Nobody solved an equation. Each example just nudged the line a little.",
    why: 'Shows online learning converging on real numbers.',
    svg: () => {
      const M = plane(330, 290, 70), box_ = [-3.6, 3.6, -3.0, 3.1];
      let s = hd('Watching it learn') + grid(M, -3.6, 3.6, -3, 3.1, { nogrid: 1, xl: 'x₁', yl: 'x₂' }) + A.map(p => dot(M, p, 'b', { r: 4.5 })).join('') + B.map(p => dot(M, p, 'a', { r: 4.5 })).join('');
      s += lineW(M, SN['0'], ...box_, 'r', { dash: 1 }) + t(700, 140, 'start', { s: 17, c: 'r' });
      s += frag(1, lineW(M, SN['5'], ...box_, 'd', { op: 0.8 }) + lineW(M, SN['20'], ...box_, 'd', { op: 0.8 }) + t(700, 180, 'after 5 and 20', { s: 17, c: 'd' }));
      s += frag(2, lineW(M, SN['100'], ...box_, 's', { op: 0.9 }) + t(700, 220, 'after 100', { s: 17, c: 's' }));
      return s + frag(3, lineW(M, SN['1500'], ...box_, 'g', { sw: 3.5 }) + t(700, 260, 'after 1,500', { s: 17, c: 'g', w: 700 }) + cap(700, 300, '30 passes: every point on its side') + cap(700, 330, 'η = 0.1, one example at a time'));
    } });

  /* ============ S4 · Boolean functions ============ */
  add({ s: 4, ti: 'AND, as a classifier', b: '1.14',
    tech: 'Truth table for AND (x₁, x₂, r: 00 0, 01 0, 10 0, 11 1). Step 1: the perceptron: weights w₀ = −1.5, w₁ = 1, w₂ = 1, y = s(x₁ + x₂ − 1.5). Step 2: the unit square with three empty corners and (1,1) filled; the line x₁ + x₂ = 1.5 cutting off (1,1); a check: s(1 + 0 − 1.5) = s(−0.5) = 0.',
    mo: ['The table.', 'A perceptron.', 'Its line.'],
    vo: "Logic functions are a neat test. Their inputs are zeros and ones, and so is the output, so each is a two-class problem. Here's the AND function: one only when both inputs are one. {s1} A perceptron with weights one and one, and a bias of minus one point five, does it: y equals s of x one plus x two minus one point five. Only one plus one clears the threshold. {s2} Geometrically, the line x one plus x two equals one point five cuts off the corner one, one from the other three.",
    why: 'A concrete, checkable perceptron.',
    svg: () => {
      const T = [[0, 0, 0], [0, 1, 0], [1, 0, 0], [1, 1, 1]];
      let s = hd('AND, as a classifier') + T.map((r, i) => cells(60, 110 + i * 44, r, { w: 52, c: i === 3 ? 'g' : 'p' })).join('') + t(86, 100, 'x_1', { a: 'middle', s: 15, c: 'd' }) + t(142, 100, 'x_2', { a: 'middle', s: 15, c: 'd' }) + t(198, 100, 'r', { a: 'middle', s: 15, c: 'd' });
      s += frag(1, fm(60, 340, 'y = s(x_1 + x_2 − 1.5)', { s: 20, c: 'v' }) + cap(60, 372, 'w_0 = −1.5,  w_1 = 1,  w_2 = 1') + fm(60, 420, 's(1 + 0 − 1.5) = s(−0.5) = 0', { s: 16, c: 'd' }));
      const M = plane(560, 430, 200);
      return s + frag(2, grid(M, -0.3, 1.8, -0.3, 1.7, { nogrid: 1, xl: 'x₁', yl: 'x₂' }) + T.map(([a, b, r]) => r ? dot(M, [a, b], 'g', { r: 10 }) : `<circle cx="${M(a, b)[0]}" cy="${M(a, b)[1]}" r="10" fill="none" stroke="${col('p')}" stroke-width="2.5"/>`).join('') +
        line(...M(1.65, -0.15), ...M(-0.15, 1.65), 'a', { sw: 3 }) + t(M(1.2, 0.45)[0] + 14, M(1.2, 0.45)[1], 'x_1 + x_2 = 1.5', { s: 15, c: 'a' }) + cap(M(0, 0)[0] - 8, M(0, 0)[1] + 26, '(0,0)', { a: 'middle' }) + cap(M(1, 1)[0] + 16, M(1, 1)[1] - 12, '(1,1)'));
    } });

  add({ s: 4, ti: 'Pause: weights for OR', b: '1.15',
    tech: 'Gold card: OR truth table (00 0, 01 1, 10 1, 11 1). "Which weights make a perceptron compute OR?" Ring top right. Step 1: y = s(x₁ + x₂ − 0.5); the unit square with only (0,0) empty and the line x₁ + x₂ = 0.5. ' + PAUSE,
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Now you. OR is one when either input is one. Which weights would make a perceptron compute it? <gap 4> {s1} Keep both weights at one, and move the threshold down: y equals s of x one plus x two minus zero point five. Now any single one clears it, and only zero, zero stays below. The line has slid down to cut off just that corner.",
    why: 'Practice choosing weights.',
    svg: () => {
      const T = [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 1]], M = plane(600, 450, 180);
      return hd('Your turn') + pz() + box(60, 100, 380, 300, 'a', { fo: 0.07 }) + t(80, 140, 'OR: which weights?', { s: 22, w: 700 }) +
        T.map((r, i) => cells(100, 170 + i * 48, r, { w: 56, c: r[2] ? 'g' : 'p' })).join('') +
        frag(1, fm(60, 460, 'y = s(x_1 + x_2 − 0.5)', { s: 22, c: 'g' }) + grid(M, -0.3, 1.6, -0.3, 1.6, { nogrid: 1, xl: 'x₁', yl: 'x₂' }) +
          T.map(([a, b, r]) => r ? dot(M, [a, b], 'g', { r: 10 }) : `<circle cx="${M(a, b)[0]}" cy="${M(a, b)[1]}" r="10" fill="none" stroke="${col('p')}" stroke-width="2.5"/>`).join('') +
          line(...M(0.75, -0.25), ...M(-0.25, 0.75), 'a', { sw: 3 }) + t(M(0.75, -0.25)[0] + 8, M(0.75, -0.25)[1], 'x_1 + x_2 = 0.5', { s: 15, c: 'a' }));
    } });

  add({ s: 4, ti: 'XOR', b: '1.16',
    tech: 'XOR truth table (00 0, 01 1, 10 1, 11 0). Unit square: (0,1) and (1,0) filled, (0,0) and (1,1) empty. Step 1: three candidate lines in turn (dim), each with one misclassified point ringed rose. Step 2: caption "no line has the filled pair on one side and the empty pair on the other".',
    mo: ['Exclusive or.', 'Try a line.', 'None works.'],
    vo: "Now exclusive or: one when the inputs differ, zero when they agree. The ones sit on one diagonal of the square, and the zeros on the other. {s1} Try a line. This one gets three right and one wrong. So does this one, and this one. {s2} However you place it, a straight line can't put the two filled corners on one side and the two empty corners on the other.",
    why: 'Shows the limitation visually before proving it.',
    svg: () => {
      const T = [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]], M = plane(520, 430, 220);
      const pt = ([a, b, r]) => r ? dot(M, [a, b], 'g', { r: 11 }) : `<circle cx="${M(a, b)[0]}" cy="${M(a, b)[1]}" r="11" fill="none" stroke="${col('p')}" stroke-width="2.5"/>`;
      const bad = (a, b) => `<circle cx="${M(a, b)[0]}" cy="${M(a, b)[1]}" r="20" fill="none" stroke="${col('r')}" stroke-width="2.5"/>`;
      let s = hd('XOR') + T.map((r, i) => cells(60, 110 + i * 44, r, { w: 52, c: r[2] ? 'g' : 'p' })).join('') + grid(M, -0.3, 1.5, -0.3, 1.5, { nogrid: 1, xl: 'x₁', yl: 'x₂' }) + T.map(pt).join('');
      s += frag(1, line(...M(1.3, -0.2), ...M(-0.2, 1.3), 'd', { sw: 2.5 }) + bad(0, 0) + line(...M(-0.25, 0.55), ...M(1.45, 0.45), 'd', { sw: 2.5, dash: 1 }) + bad(1, 1) + line(...M(0.45, -0.25), ...M(0.55, 1.45), 's', { sw: 2.5, dash: 1 }));
      return s + frag(2, t(60, 380, 'no single line splits', { s: 19, c: 'r', w: 700 }) + t(60, 408, 'filled from empty', { s: 19, c: 'r', w: 700 }));
    } });

  add({ s: 4, ti: 'Pause: weights for XOR?', b: '1.17',
    tech: 'Gold card: "Can you find w₀, w₁, w₂ so that s(w₀ + w₁x₁ + w₂x₂) computes XOR?" Ring top right. Step 1: the four required inequalities, one per row: (0,0) w₀ ≤ 0 · (0,1) w₂ + w₀ > 0 · (1,0) w₁ + w₀ > 0 · (1,1) w₁ + w₂ + w₀ ≤ 0. Step 2: add the middle two: w₁ + w₂ + 2w₀ > 0, so w₁ + w₂ + w₀ > −w₀ ≥ 0, contradicting the last (rose ✗). ' + PAUSE,
    mo: ['The question; the ring counts down.', 'What XOR demands.', 'A contradiction.'],
    vo: "Before we prove it: can you find any three weights that make a perceptron compute XOR? <gap 4> {s1} You can't, and here's why. Each row of the table demands something. Zero, zero must give zero, so w zero is at most zero. Zero, one must give one, so w two plus w zero is positive. One, zero: w one plus w zero is positive. And one, one: w one plus w two plus w zero is at most zero. {s2} Add the two middle conditions: w one plus w two plus two w zero is positive. So w one plus w two plus w zero is bigger than minus w zero, which is at least zero. That contradicts the last condition. No weights exist.",
    why: 'A short, complete impossibility proof.',
    svg: () => hd('Your turn') + pz() + box(60, 95, 800, 80, 'a', { fo: 0.07 }) + t(80, 145, 'Any w_0, w_1, w_2 with s(w_0 + w_1 x_1 + w_2 x_2) = XOR?', { s: 21, w: 700 }) +
      frag(1, [['(0,0) → 0', 'w_0 ≤ 0'], ['(0,1) → 1', 'w_2 + w_0 > 0'], ['(1,0) → 1', 'w_1 + w_0 > 0'], ['(1,1) → 0', 'w_1 + w_2 + w_0 ≤ 0']].map(([a, b], i) =>
        fm(90, 230 + i * 40, a, { s: 18, c: 'd' }) + fm(290, 230 + i * 40, b, { s: 19, c: i === 1 || i === 2 ? 'a' : 'i' })).join('')) +
      frag(2, box(560, 200, 400, 180, 'r', { fo: 0.06 }) + t(580, 235, 'add the two gold lines:', { s: 16, c: 'd' }) + fm(580, 270, 'w_1 + w_2 + 2w_0 > 0', { s: 17, c: 'a' }) +
        fm(580, 305, 'w_1 + w_2 + w_0 > −w_0 ≥ 0', { s: 17 }) + t(580, 345, 'contradicts the last line', { s: 18, c: 'r', w: 700 }) + cross(920, 345, 'r', 30)) });

  add({ s: 4, ti: 'Three points, not four', b: '1.18',
    tech: 'Left: three points in general position and all 8 labellings (small 4 × 2 grid of thumbnails), each with a separating line: "a line shatters 3 points". Step 1: right: four points (the square) and the XOR labelling: "no set of 4 points can be shattered" (VC dimension of a line in the plane = 3).',
    mo: ['Three points: every labelling.', 'Four: not every one.'],
    vo: "There's a general reason. Take any three points that aren't on one line. Whatever way you label them, some line separates the labels: all eight ways. {s1} But no set of four points in the plane can be labelled every possible way by a line. In the jargon, a line's VC dimension is three. With two binary inputs there are four cases, so some labelling must be out of reach, and XOR is one of them.",
    why: 'Connects XOR to capacity.',
    svg: () => {
      const P3 = [[0.1, 0.1], [0.9, 0.2], [0.45, 0.9]];
      let s = hd('Three points, not four');
      for (let k = 0; k < 8; k++) {
        const ox = 50 + (k % 4) * 110, oy = 100 + Math.floor(k / 4) * 120, M = plane(ox, oy + 90, 80), lab = [k & 1, (k >> 1) & 1, (k >> 2) & 1];
        s += box(ox - 8, oy, 96, 104, 'k', { fo: 0.03 }) + P3.map((p, i) => lab[i] ? dot(M, p, 'g', { r: 6 }) : `<circle cx="${M(...p)[0]}" cy="${M(...p)[1]}" r="6" fill="none" stroke="${col('p')}" stroke-width="2"/>`).join('');
      }
      s += t(240, 370, 'a line shatters three points', { a: 'middle', s: 19, c: 'g', w: 700 }) + cap(240, 398, 'every one of the 8 labellings can be split', { a: 'middle' });
      const M = plane(640, 330, 170);
      return s + frag(1, [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]].map(([a, b, r]) => r ? dot(M, [a, b], 'g', { r: 10 }) : `<circle cx="${M(a, b)[0]}" cy="${M(a, b)[1]}" r="10" fill="none" stroke="${col('p')}" stroke-width="2.5"/>`).join('') +
        t(725, 370, 'four points: not every labelling', { a: 'middle', s: 19, c: 'r', w: 700 }) + cap(725, 398, 'VC dimension of a line in the plane: 3', { a: 'middle' }));
    } });

  /* ============ S5 · Outro ============ */
  add({ s: 5, ti: 'The way out', b: '1.19',
    tech: 'Left: add an input x₃ = x₁x₂: XOR becomes separable (y = s(x₁ + x₂ − 2x₁x₂ − 0.5), checked on all four rows). Step 1: right: a small network with a hidden layer between inputs and output (sketch, labelled "learn the extra inputs instead"). Step 2: a timeline strip: 1958 perceptron · 1969 Minsky and Papert: the XOR limit · 1986 backpropagation.',
    mo: ['Make up an input.', 'Or learn it.', 'A little history.'],
    vo: "So how do we get past one line? One way is to invent a new input. Add x one times x two, and XOR becomes separable: s of x one plus x two minus two x one x two minus a half gets all four rows right. {s1} But choosing those extra inputs by hand doesn't scale. Better to put a layer of units in the middle, and learn them. {s2} That took a while. The perceptron's learning rule dates from the late nineteen fifties. In nineteen sixty nine, Minsky and Papert showed its limits, XOR among them, and with no way to train a hidden layer, the field went quiet. It woke up in the nineteen eighties, with backpropagation.",
    why: 'Bridges to multilayer networks.',
    svg: () => {
      let s = hd('The way out') + box(40, 90, 440, 220, 'a', { fo: 0.06 }) + t(60, 130, 'add an input:  x_3 = x_1 x_2', { s: 19, w: 700 }) +
        fm(60, 180, 'y = s(x_1 + x_2 − 2 x_1 x_2 − 0.5)', { s: 17, c: 'a' }) +
        [[0, 0, -0.5], [0, 1, 0.5], [1, 0, 0.5], [1, 1, -0.5]].map(([a, b, v], i) => fm(60 + (i % 2) * 210, 230 + Math.floor(i / 2) * 34, `(${a},${b}): ${v > 0 ? '+' : '−'}0.5 → ${v > 0 ? 1 : 0}`, { s: 15, c: v > 0 ? 'g' : 'd' })).join('');
      let net = '';
      [[600, 130], [600, 250]].forEach(([x, y]) => [[760, 110], [760, 190], [760, 270]].forEach(([hx, hy]) => { net += line(x, y, hx, hy, 'k', { sw: 1.4 }); }));
      [[760, 110], [760, 190], [760, 270]].forEach(([hx, hy]) => { net += line(hx, hy, 910, 190, 'k', { sw: 1.4 }); });
      net += node(600, 130, 22, 'b', 'x_1', { ls: 14 }) + node(600, 250, 22, 'b', 'x_2', { ls: 14 }) + [110, 190, 270].map(y => node(760, y, 22, 'c', '?', { ls: 16 })).join('') + node(910, 190, 24, 'v', 'y', { ls: 16 });
      s += frag(1, net + t(760, 330, 'learn the extra inputs instead', { a: 'middle', s: 17, c: 'c', w: 700 }));
      return s + frag(2, line(80, 430, 920, 430, 'k', { sw: 2 }) + [[150, '1958', 'the perceptron rule'], [480, '1969', 'Minsky and Papert: XOR'], [810, '1986', 'backpropagation']].map(([x, y, l]) =>
        `<circle cx="${x}" cy="430" r="7" fill="${col('a')}"/>` + t(x, 465, y, { a: 'middle', s: 18, c: 'a', w: 700 }) + t(x, 492, l, { a: 'middle', s: 15 })).join(''));
    } });

  add({ s: 5, ti: 'One neuron, one line', b: '1.20',
    tech: 'Three takeaway lines: a perceptron is a weighted sum: one hyperplane · it learns by Δw = η (r − y) x, one example at a time · AND and OR, yes; XOR, no. Step 1: banner "Next: a hidden layer, and how to train it" and the title "One Neuron, One Line" in green.',
    mo: ['Three takeaways.', 'One Neuron, One Line.'],
    vo: "So: a perceptron is a weighted sum, which is one hyperplane. It learns one example at a time, by nudging each weight by eta, times the error, times its input. And it can learn AND and OR, but no single line will ever do XOR. {s1} For that, you need a hidden layer, and a way to train it.",
    why: 'Recap.',
    svg: () => hd('One neuron, one line') + [['a weighted sum: one hyperplane', 'v'], ['learns by Δw = η (r − y) x, one example at a time', 'a'], ['AND and OR, yes; XOR, no', 'r']].map(([l, c], i) =>
      box(60, 100 + i * 80, 880, 62, c, { fo: 0.07 }) + t(90, 140 + i * 80, l, { s: 22, w: 700, c })).join('') +
      frag(1, t(500, 420, 'next: a hidden layer, and how to train it', { a: 'middle', s: 20, c: 'd' }) + t(500, 490, 'One Neuron, One Line', { a: 'middle', s: 46, c: 'g', w: 800 })) });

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
