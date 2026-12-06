/* Storyboard data for "As Likely as Possible": one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when left out) · b: outline beat ids (OUTLINE.md, Part 1 §§ S0–S5)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   The video stands alone: it never mentions a book, chapter, figure or exercise. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, arr, line, frag, fragOut, check, cross, ring, R_, C_, PA, pl, samp, col, tplot } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'The parametric idea', fam: 'pe' },
    { id: 'S2', name: 'Three distributions', fam: 'em' },
    { id: 'S3', name: 'Judging an estimator', fam: 'se' },
    { id: 'S4', name: 'Adding a prior', fam: 'ac' },
    { id: 'S5', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  const add = f => F.push(f);
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const pz = () => ring(930, 62, 4, { l: 'pause · 4 s' });
  const PAUSE = 'Pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';

  // math text: Noto Sans Math for formulas, so Greek, operators, sub- and superscripts share one face
  const MF = 'Noto Sans Math, Figtree, serif';
  const mq = (x, y, s, o = {}) => t(x, y, s, { s: 22, ...o }).replace('<text ', `<text font-family="${MF}" `);
  // math with subscripts: parts are strings or { sub: '…' } / { sup: '…' }
  const ms = (x, y, parts, o = {}) => {
    const s = o.s || 22, k = Math.round(s * 0.28);
    const body = parts.map(p => typeof p === 'string' ? D.e(p) : p.sub != null ? `<tspan dy="${k}" font-size="${Math.round(s * 0.62)}">${D.e(p.sub)}</tspan><tspan dy="${-k}"> </tspan>` : `<tspan dy="${-k}" font-size="${Math.round(s * 0.62)}">${D.e(p.sup)}</tspan><tspan dy="${k}"> </tspan>`).join('');
    return `<text x="${x}" y="${y}" font-size="${s}" fill="${col(o.c)}" font-family="${MF}" font-weight="${o.w || 500}" text-anchor="${o.a || 'start'}">${body}</text>`;
  };
  // a stacked fraction: numerator over a bar over denominator, left edge x, bar at height y; o.w forces the bar width
  const frW = (num, den, s = 22) => Math.max([...num].length, [...den].length) * s * 0.5 + 8;
  const fr = (x, y, num, den, o = {}) => {
    const s = o.s || 22, w = o.w || frW(num, den, s), c = o.c;
    return mq(x + w / 2, y - s * 0.38, num, { s, a: 'middle', c }) + line(x, y, x + w, y, o.bc || c || 'i', { sw: 1.6 }) + mq(x + w / 2, y + s * 0.98, den, { s, a: 'middle', c });
  };
  // a plot: axes at (x, y) size w × h, data ranges xr, yr; returns { M, svg }; M(u, v) maps data to px
  const plot = (x, y, w, h, xr, yr, o = {}) => {
    const M = (u, v) => [x + (u - xr[0]) / (xr[1] - xr[0]) * w, y + h - (v - yr[0]) / (yr[1] - yr[0]) * h];
    let svg = tplot(x, y, w, h, { ...o, xl: null }) + (o.xl ? t(x + w + 18, y + h + 5, o.xl, { s: 14, c: 'd', it: 1 }) : '');
    (o.xt || []).forEach(u => { const [px] = M(u, yr[0]); svg += line(px, y + h, px, y + h + 5, 'd', { sw: 1.2 }) + t(px, y + h + 20, String(u), { a: 'middle', s: 12, c: 'd' }); });
    return { M, svg };
  };
  const curve = (M, f, a, b, c, o = {}) => pl(samp(u => M(u, f(u)), a, b, o.n || 120), c, { sw: o.sw || 2.6, ...o });
  const area = (M, f, a, b, c, o = {}) => pl([M(a, 0), ...samp(u => M(u, f(u)), a, b, 80), M(b, 0)], c, { fill: c, fo: o.fo || 0.18, sw: 0 });
  const gauss = (mu, s) => u => Math.exp(-((u - mu) ** 2) / (2 * s * s)) / (Math.sqrt(2 * Math.PI) * s);
  const vdash = (M, u, v0, v1, c = 'd') => { const [a, b] = M(u, v0), [, d] = M(u, v1); return line(a, b, a, d, c, { sw: 1.6, dash: 1 }); };
  const binom = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };
  // a coin: gold H or dim T
  const coin = (x, y, h, r = 22) => C_(x, y, r, h ? 'a' : 'd', h ? 0.22 : 0.08, { sw: 2 }) + t(x, y + 7, h ? 'H' : 'T', { a: 'middle', s: 19, w: 800, c: h ? 'a' : 'd' });
  const TOSS = [1, 0, 1, 1, 1, 0, 1, 1, 0, 1];
  // a numbered road map
  const road = (y, items, cs) => items.map((s, i) => {
    const x = 140 + i * 240;
    return C_(x, y, 26, cs[i], 0.16, { sw: 2.4 }) + t(x, y + 8, String(i + 1), { a: 'middle', s: 22, w: 800, c: cs[i] }) + t(x, y + 62, s, { a: 'middle', s: 17, w: 600 }) +
      (i < items.length - 1 ? arr(x + 32, y, x + 208, y, 'd', { sw: 1.6, h: 9 }) : '');
  }).join('');
  const card = (x, y, w, h, c, lines, o = {}) => box(x, y, w, h, c, { fo: o.fo || 0.07 }) + lines.map((l, i) => (o.math ? mq : t)(x + 22, y + 40 + i * (o.lh || 34), l, { s: o.s || 19, c: i === 0 && o.head ? c : 'i', w: i === 0 && o.head ? 700 : 500 })).join('');
  const PL = '#b39dff';

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'Seven heads in ten', b: 'S0',
    tech: 'Left: ten coins in two rows, H gold, T dim: H T H H H T H H T H (seven heads). Step 1: right, a plot of p⁷(1 − p)³ for p from 0 to 1, teal; ghost markers at p = 0.3 and 0.5 sit low on it. Step 2: the peak at p = 0.7 is marked with a blue dashed line and the label p̂ = 0.7.',
    mo: ['Ten tosses, seven heads.', 'How likely is this sequence, for each p?', 'The peak is at 0.7.'],
    vo: "Here are ten tosses of a coin. Seven came up heads. The coin might not be fair, so call its chance of heads p. What's your best guess for p? {s1} One way to decide: for every possible p, ask how probable this exact sequence would be. With seven heads and three tails, that's p to the seventh, times one minus p cubed. Plot it as p slides from zero to one. A fair coin, p of a half, makes this sequence fairly unlikely. {s2} The curve peaks at exactly zero point seven. Pick the value that makes what you saw most likely. That idea carries this whole video.",
    why: 'The method in one picture, before any notation.',
    svg: () => {
      const L = p => p ** 7 * (1 - p) ** 3, P = plot(520, 120, 420, 300, [0, 1], [0, 0.0024], { xl: 'p', xt: [0, 0.5, 1] });
      return hd('Seven heads in ten') + TOSS.map((h, i) => coin(80 + (i % 5) * 70, 170 + Math.floor(i / 5) * 80, h)).join('') + cap(60, 330, '7 heads · 3 tails') +
        frag(1, P.svg + curve(P.M, L, 0, 1, 'c') + t(560, 112, 'p⁷ (1 − p)³', { s: 18, c: 'c', w: 700 }) +
          [0.3, 0.5].map(p => { const [x, y] = P.M(p, L(p)); return C_(x, y, 6, 'd', 0.6, { sw: 0 }); }).join('') + cap(700, 470, 'how likely this exact sequence is', { a: 'middle' })) +
        frag(2, vdash(P.M, 0.7, 0, L(0.7), 'b') + C_(...P.M(0.7, L(0.7)), 7, 'b', 0.9, { sw: 0 }) + mq(P.M(0.7, 0)[0] + 24, 260, 'p̂ = 0.7', { s: 22, c: 'b', w: 700 }));
    } });

  add({ s: 0, ti: 'Title: As Likely as Possible', b: 'S0',
    tech: 'Title "As Likely as Possible" large; subtitle "Estimating a distribution from a sample". Step 1: four numbered stops joined by arrows: 1 the likelihood · 2 three distributions · 3 judging an estimate · 4 adding a prior.',
    mo: ['As Likely as Possible.', 'Four stops.'],
    vo: "This is about estimating a distribution from a sample. {s1} Four stops. The likelihood, and why we take its log. Three distributions you'll meet constantly, and what their best guesses turn out to be. How to judge a guess. And finally, what changes when you already have a belief before the data arrive.",
    why: 'Sets the route.',
    svg: () => t(500, 190, 'As Likely as Possible', { a: 'middle', s: 54, w: 800 }) + t(500, 240, 'Estimating a distribution from a sample', { a: 'middle', s: 22, c: 'd' }) +
      frag(1, road(340, ['the likelihood', 'three distributions', 'judging an estimate', 'adding a prior'], ['c', 'a', 'r', 'v'])) });

  /* ============ S1 · The parametric idea ============ */
  add({ s: 1, ti: 'Assume the shape', b: 'S1',
    tech: 'Left: a histogram of a sample (gold bars). Step 1: over it, four faint bells of different centre and width, teal, labelled p(x | θ), θ = (μ, σ²). Step 2: one bell fits, drawn blue; label "estimate θ, plug it in: the whole distribution". Step 3: a card at right: "statistic: anything computed from a sample"; "here the mean and the variance say it all: sufficient statistics".',
    mo: ['A sample.', 'A family of shapes, one knob setting each.', 'Pick the setting that fits.', 'Statistics.'],
    vo: "Here's a sample of numbers, drawn as a histogram. The parametric approach makes one bold assumption: the data come from a known family of shapes. {s1} Say, the Gaussian bell. Every bell in the family is pinned down by a couple of numbers, here the centre mu and the spread sigma squared. Call them theta. {s2} So instead of learning a whole curve, you only estimate theta, plug it in, and the entire distribution comes with it. {s3} Anything you compute from a sample is called a statistic. For the Gaussian, the mean and the variance tell you everything, so they're called sufficient statistics.",
    why: 'Why parametric methods are cheap: a few numbers stand for a whole distribution.',
    svg: () => {
      const P = plot(60, 110, 520, 330, [-4, 6], [0, 0.32], { xl: 'x' });
      const H = [1, 3, 6, 11, 15, 16, 13, 9, 5, 2, 1], bw = 0.8, x0 = -3.4;
      const NT = H.reduce((a, b) => a + b), mids = H.map((_, i) => x0 + (i + 0.5) * bw);
      const hm = mids.reduce((a, u, i) => a + u * H[i], 0) / NT, hs = Math.sqrt(mids.reduce((a, u, i) => a + (u - hm) ** 2 * H[i], 0) / NT);
      const bars = H.map((h, i) => { const [a, b] = P.M(x0 + i * bw, h / NT / bw), [c, d] = P.M(x0 + (i + 1) * bw, 0); return R_(a, b, c - a - 2, d - b, 'a', 0.25, { rx: 1, sw: 1.2 }); }).join('');
      return hd('Assume the shape') + P.svg + bars +
        frag(1, [[-1.5, 1.3], [3.5, 1.6], [0.5, 2.4], [3, 1.3]].map(([m, s]) => curve(P.M, gauss(m, s), -4, 6, 'c', { op: 0.45, sw: 2 })).join('') + mq(80, 100, 'p(x | θ),  θ = (μ, σ²)', { s: 20, c: 'c' })) +
        frag(2, curve(P.M, gauss(hm, hs), -4, 6, 'b', { sw: 3.4 }) + t(320, 480, 'estimate θ, plug it in: the whole distribution', { a: 'middle', s: 17, c: 'b', w: 600 })) +
        frag(3, card(630, 150, 340, 210, 's', ['statistic', 'anything computed', 'from a sample', 'mean + variance say it all:', '{g|sufficient statistics}'], { head: 1 }));
    } });

  add({ s: 1, ti: 'The likelihood', b: 'S1',
    tech: 'A plot with five gold sample points on the x-axis under a blue bell; from each point a vertical stick up to the bell (its height p(xᵗ | θ)). Formula top right: l(θ | X) = ∏ₜ p(xᵗ | θ). Step 1: a second bell, dim rose, shifted right; its sticks are shorter; caption "a worse θ: a smaller product". Step 2: caption "read it as a function of θ; the data stay put".',
    mo: ['Each point gets a height; multiply them.', 'Move θ: the product changes.', 'A function of θ.'],
    vo: "How well does one setting of theta fit the sample? Take each data point, and read off how high the density is there. Assuming the points were drawn independently, from the same distribution, their joint probability is the product of those heights. That product is the likelihood of theta: l of theta given X. {s1} Shift the bell, and the heights change. Here most points end up in the tail, so the product shrinks. {s2} So read the likelihood as a function of theta, with the data held fixed. Maximum likelihood estimation means: find the theta where it's largest.",
    why: 'Defines the likelihood as a product over an iid sample.',
    svg: () => {
      const P = plot(60, 120, 560, 330, [-3, 6], [0, 0.45], { xl: 'x' }), X = [-0.6, 0.2, 0.9, 1.3, 2.1];
      const sticks = (f, c, o = {}) => X.map(u => { const [a, b] = P.M(u, 0), [, d] = P.M(u, f(u)); return line(a, b, a, d, c, { sw: 3, op: o.op }) + C_(a, d, 4, c, 1, { sw: 0 }); }).join('');
      const g1 = gauss(0.8, 1), g2 = gauss(3.2, 1);
      return hd('The likelihood') + P.svg + curve(P.M, g1, -3, 6, 'b') + sticks(g1, 'b') + X.map(u => C_(...P.M(u, 0), 6, 'a', 1, { sw: 0 })).join('') +
        mq(660, 150, 'l(θ | X) = ∏ₜ p(xᵗ | θ)', { s: 25, w: 600 }) + cap(660, 182, 'independent draws from one distribution') +
        frag(1, curve(P.M, g2, -3, 6, 'r', { op: 0.75 }) + sticks(g2, 'r', { op: 0.8 }) + t(660, 260, 'a worse θ: a smaller product', { s: 18, c: 'r', w: 600 })) +
        frag(2, box(650, 320, 320, 100, 'g', { fo: 0.07 }) + t(670, 358, 'a function of θ', { s: 20, w: 700, c: 'g' }) + t(670, 390, 'the data stay put', { s: 17 }));
    } });

  add({ s: 1, ti: 'Take the log', b: 'S1',
    tech: 'Formula top: L(θ | X) = log l(θ | X) = Σₜ log p(xᵗ | θ). Step 1: two small plots side by side: l(θ) (teal, a sharp peak) and log l(θ) (blue, a broad hump); a gold dashed line through both maxima at the same θ. Step 2: three ticks: "a product becomes a sum", "exponents come down", "same place for the maximum".',
    mo: ['The log likelihood.', 'Same peak.', 'Why it helps.'],
    vo: "In practice we maximise the log of the likelihood instead. Capital L of theta is the log of the product, which is the sum of the logs of the individual densities. {s1} Log is an increasing function, so whatever theta makes the likelihood largest also makes its log largest. The peak doesn't move. {s2} And the log makes the algebra kinder. The product becomes a sum, which is easy to differentiate term by term. And many densities, the Gaussian among them, have an exponent, which the log brings straight down.",
    why: 'Justifies working with the log likelihood.',
    svg: () => {
      const A = plot(80, 230, 360, 200, [0, 1], [0, 0.0024], { xl: 'θ' }), B = plot(560, 230, 360, 200, [0, 1], [-16, -5], { xl: 'θ' });
      const L = p => p ** 7 * (1 - p) ** 3, LL = p => Math.log(Math.max(L(p), 1e-12)) / Math.LN10 * 2.3026;
      return hd('Take the log') + mq(80, 130, 'L(θ | X) = log l(θ | X) = Σₜ log p(xᵗ | θ)', { s: 27 }) +
        frag(1, A.svg + curve(A.M, L, 0, 1, 'c') + t(90, 222, 'l(θ)', { s: 17, c: 'c', w: 700 }) + B.svg + curve(B.M, LL, 0.13, 0.97, 'b') + t(570, 222, 'log l(θ)', { s: 17, c: 'b', w: 700 }) +
          vdash(A.M, 0.7, 0, 0.0024, 'a') + vdash(B.M, 0.7, -16, -5, 'a') + t(500, 470, 'the same θ maximises both', { a: 'middle', s: 17, c: 'a', w: 600 })) +
        frag(2, ['a product becomes a sum', 'exponents come down', 'the peak does not move'].map((s, i) => check(110 + i * 290, 524, 'g', 22) + t(130 + i * 290, 524, s, { s: 17 })).join(''));
    } });

  /* ============ S2 · Three distributions ============ */
  add({ s: 2, ti: 'Bernoulli: one yes or no', b: 'S2',
    tech: 'Formula: P(x) = pˣ (1 − p)¹⁻ˣ, x ∈ {0, 1}. Two bars: x = 1 (gold, height p = 0.7) and x = 0 (dim, height 0.3). Step 1: E[X] = p and Var(X) = p(1 − p), with the sums written out.',
    mo: ['Two outcomes.', 'Mean and variance.'],
    vo: "First, the simplest case. A Bernoulli variable is a single yes or no: one with probability p, zero with probability one minus p. One compact way to write both cases is p to the x, times one minus p to the one minus x. Plug in x equals one, and you get p; plug in zero, and you get one minus p. {s1} Its expected value is just p, and its variance is p times one minus p. Two classes, positive or negative, is exactly this situation.",
    why: 'Sets up the first maximum likelihood estimate.',
    svg: () => {
      const P = plot(560, 120, 340, 300, [-0.5, 1.5], [0, 1], { xl: 'x' });
      const bar = (u, h, c) => { const [a, b] = P.M(u - 0.25, h), [cc, d] = P.M(u + 0.25, 0); return R_(a, b, cc - a, d - b, c, 0.3, { rx: 2 }) + t((a + cc) / 2, b - 10, String(h), { a: 'middle', s: 16, c }) + t((a + cc) / 2, d + 22, String(u), { a: 'middle', s: 16, c: 'd' }); };
      return hd('Bernoulli: one yes or no') + mq(60, 160, 'P(x) = pˣ (1 − p)¹⁻ˣ', { s: 32 }) + mq(60, 205, 'x ∈ {0, 1}', { s: 22, c: 'd' }) +
        P.svg + bar(1, 0.7, 'a') + bar(0, 0.3, 'd') + cap(600, 470, 'here p = 0.7') +
        frag(1, mq(60, 300, 'E[X] = 1·p + 0·(1 − p) = {a|p}', { s: 24 }) + mq(60, 350, 'Var(X) = {a|p(1 − p)}', { s: 24 }));
    } });

  add({ s: 2, ti: 'The fraction of heads', b: 'S2',
    tech: 'Line 1: L(p | X) = Σₜ xᵗ log p + (N − Σₜ xᵗ) log(1 − p). Step 1: dL/dp = Σₜ xᵗ / p − (N − Σₜ xᵗ)/(1 − p) = 0. Step 2: a green box: p̂ = Σₜ xᵗ / N, "the fraction of successes"; next to it the ten coins shrink to "7 / 10 = 0.7".',
    mo: ['The log likelihood for a Bernoulli sample.', 'Set the derivative to zero.', 'The answer is a fraction.'],
    vo: "Now take N tosses, each a zero or a one. The log likelihood is the sum of x t, times log p, plus N minus that sum, times log of one minus p. In words: the number of heads times log p, plus the number of tails times log of one minus p. {s1} To find the peak, differentiate with respect to p and set it to zero. {s2} Solve, and p hat is the sum of the x t, over N. The fraction of heads. For our coin, seven over ten. Maximum likelihood gave back exactly the estimate your common sense would have.",
    why: 'The first closed-form MLE.',
    svg: () => hd('The fraction of heads') + mq(60, 140, 'L(p | X) = Σₜ xᵗ log p + (N − Σₜ xᵗ) log(1 − p)', { s: 26 }) + cap(60, 175, 'heads × log p  +  tails × log(1 − p)') +
      frag(1, mq(60, 250, 'dL/dp = ', { s: 26 }) + fr(160, 242, 'Σₜ xᵗ', 'p', { s: 24 }) + mq(240, 250, '−', { s: 26 }) + fr(270, 242, 'N − Σₜ xᵗ', '1 − p', { s: 24 }) + mq(410, 250, '= 0', { s: 26 })) +
      frag(2, box(60, 340, 330, 120, 'g', { fo: 0.08 }) + mq(90, 410, 'p̂ = ', { s: 30, c: 'b', w: 700 }) + fr(165, 400, 'Σₜ xᵗ', 'N', { s: 28, c: 'b' }) + cap(260, 410, 'the fraction', { s: 16 }) + cap(260, 432, 'of successes', { s: 16 }) +
        TOSS.map((h, i) => coin(500 + i * 42, 400, h, 16)).join('') + t(710, 470, '7 / 10 = 0.7', { a: 'middle', s: 22, c: 'a', w: 700 })) });

  add({ s: 2, ti: 'The estimate is random too', b: 'S2',
    tech: 'Two bar charts of how p̂ spreads over many samples when p = 0.7: left N = 10 (eleven wide bars, spread about 0.14), right N = 100 (narrow spike, spread about 0.046). A gold dashed line at 0.7 in both. Step 1: the right chart appears; caption "spread = √(p(1 − p)/N)".',
    mo: ['Ten tosses: p̂ jumps around.', 'A hundred: it settles.'],
    vo: "But p hat is computed from a sample, so it's a random quantity too. Toss another ten coins and you might get five heads, or nine. Here's how p hat spreads over many repeats when the true p is zero point seven: anywhere from about a half to nine tenths is quite common. {s1} With a hundred tosses per sample, it piles up tightly around zero point seven. The spread shrinks like one over the square root of N: about zero point one four for ten tosses, and under zero point zero five for a hundred.",
    why: 'An estimate has a distribution; that sets up bias and variance later.',
    svg: () => {
      const hist = (x, n, k0) => {
        const P = plot(x, 130, 380, 280, [0, 1], [0, n === 10 ? 0.3 : 0.1], { xl: 'p̂', xt: [0, 0.5, 0.7, 1] });
        let s = P.svg;
        for (let k = 0; k <= n; k++) { const pr = binom(n, k) * 0.7 ** k * 0.3 ** (n - k), u = k / n, hw = n === 10 ? 0.035 : 0.004; const [a, b] = P.M(u - hw, pr), [c, d] = P.M(u + hw, 0); s += R_(a, b, c - a, d - b, 'b', 0.35, { rx: 1, sw: 1 }); }
        return s + vdash(P.M, 0.7, 0, n === 10 ? 0.3 : 0.1, 'a') + t(x + 190, 120, `N = ${n}`, { a: 'middle', s: 20, w: 700 }) + cap(x + 190, 470, n === 10 ? 'spread ≈ 0.14' : 'spread ≈ 0.046', { a: 'middle', s: 17, c: 'b' });
      };
      return hd('The estimate is random too') + hist(60, 10) + frag(1, hist(560, 100) + mq(500, 520, 'spread = √(p(1 − p) / N)', { a: 'middle', s: 20, c: 'g' }));
    } });

  add({ s: 2, ti: 'Multinomial: one of K', b: 'S2',
    tech: 'Six die faces with counts from 60 rolls: 8, 11, 9, 12, 10, 10 as gold bars. Step 1: the indicator vector for one roll that showed 3: xᵗ = (0, 0, 1, 0, 0, 0). Step 2: p̂ᵢ = Σₜ xᵢᵗ / N, and the bars relabelled 8/60, 11/60 …; caption "K Bernoullis, or one maximisation with Σᵢ pᵢ = 1".',
    mo: ['Sixty rolls of a die.', 'One roll as indicators.', 'The estimate: the share of each face.'],
    vo: "With more than two outcomes, say K classes, or the six faces of a die, the Bernoulli grows into the multinomial. Each state has its own probability, and they add up to one. {s1} Record each experiment as K indicators: a one for the state that happened, zeros everywhere else. {s2} The maximum likelihood estimate for each state's probability is the number of times it came up, divided by N. Again, the obvious answer. You can get it by treating each state as its own Bernoulli, or by maximising the log likelihood directly, with the constraint that the p's sum to one.",
    why: 'Generalises the fraction to K outcomes.',
    svg: () => {
      const C = [8, 11, 9, 12, 10, 10];
      const bars = C.map((c, i) => { const x = 80 + i * 70, h = c * 16; return R_(x, 400 - h, 48, h, 'a', 0.28, { rx: 2 }) + t(x + 24, 425, String(i + 1), { a: 'middle', s: 17, w: 700 }) + t(x + 24, 392 - h, String(c), { a: 'middle', s: 15, c: 'a' }); }).join('');
      return hd('Multinomial: one of K') + bars + cap(80, 460, '60 rolls of a die') +
        frag(1, mq(560, 170, 'xᵗ = (0, 0, {a|1}, 0, 0, 0)', { s: 26 }) + cap(560, 200, 'this roll showed a 3')) +
        frag(2, box(550, 250, 400, 110, 'g', { fo: 0.08 }) + mq(575, 318, 'p̂ᵢ = ', { s: 28, c: 'b', w: 700 }) + fr(650, 308, 'Σₜ xᵢᵗ', 'N', { s: 26, c: 'b' }) + mq(790, 318, 'p̂₄ = 12/60 = 0.2', { s: 18, c: 'a' }) +
          cap(550, 400, 'K Bernoullis, or one maximisation with Σᵢ pᵢ = 1', { s: 16 }));
    } });

  add({ s: 2, ti: 'Gaussian: a bell', b: 'S2',
    tech: 'The density p(x) = 1/(√(2π) σ) · exp[−(x − μ)²/(2σ²)] above a blue bell, μ marked at the centre, σ as a teal bracket one width out. Step 1: the log likelihood for N points: L(μ, σ | X) = −(N/2) log 2π − N log σ − Σₜ (xᵗ − μ)² / (2σ²).',
    mo: ['The Gaussian density.', 'Its log likelihood.'],
    vo: "The third, and the one you'll see most, is the Gaussian, or normal, density. Mean mu, variance sigma squared. Here's its formula: the familiar bell, centred at mu, with a width set by sigma. {s1} Take the log of the product over a sample of N points, and the exponent comes down. The log likelihood is minus N over two log two pi, minus N log sigma, minus the sum of squared distances from mu, divided by two sigma squared.",
    why: 'The workhorse density and its log likelihood.',
    svg: () => {
      const P = plot(560, 150, 380, 240, [-3.5, 3.5], [0, 0.45], { xl: 'x' });
      return hd('Gaussian: a bell') + mq(60, 160, 'p(x) =', { s: 26 }) + fr(150, 152, '1', '√(2π) σ', { s: 24 }) + mq(260, 160, 'exp[ −', { s: 26 }) + fr(345, 152, '(x − μ)²', '2σ²', { s: 24 }) + mq(445, 160, ']', { s: 26 }) +
        P.svg + curve(P.M, gauss(0, 1), -3.5, 3.5, 'b', { sw: 3 }) + vdash(P.M, 0, 0, 0.4, 'b') + t(P.M(0, 0)[0], 412, 'μ', { a: 'middle', s: 20, c: 'b', w: 700 }) +
        arr(P.M(0, 0.24)[0], P.M(0, 0.24)[1], P.M(1, 0.24)[0], P.M(1, 0.24)[1], 'c', { sw: 2.2, h: 9 }) + t(P.M(0.5, 0.24)[0], P.M(0, 0.24)[1] - 10, 'σ', { a: 'middle', s: 20, c: 'c', w: 700 }) +
        frag(1, mq(60, 300, 'L(μ, σ | X) =', { s: 24 }) + mq(60, 350, '−(N/2) log 2π − N log σ −', { s: 24 }) + fr(395, 342, 'Σₜ (xᵗ − μ)²', '2σ²', { s: 22 }) + cap(60, 420, 'the exponent came down: a sum of squared distances'));
    } });

  add({ s: 2, ti: 'Sample mean and sample spread', b: 'S2',
    tech: 'Two green-boxed results: m = Σₜ xᵗ / N and s² = Σₜ (xᵗ − m)² / N. Step 1: a row of gold dots on a line, the blue mean m, and teal ±s marks. Step 2: a small table: μ → m, σ² → s², "Greek: the true values · Roman: estimates from the sample".',
    mo: ['Set both partial derivatives to zero.', 'On a sample.', 'Notation.'],
    vo: "Set the partial derivatives with respect to mu and sigma to zero, and out come two estimates you've known for years. m, the sample average. And s squared, the average squared distance from m. {s1} On a sample, m sits in the middle of the points, and s measures how far they typically stray. {s2} A note on notation: Greek letters, mu and sigma, are the true values of the population. Roman letters, m and s, are what we compute from the sample.",
    why: 'The Gaussian MLEs, and the Greek/Roman convention used from here on.',
    svg: () => {
      const X = [1.2, 2.0, 2.4, 3.1, 3.3, 3.9, 4.6, 5.5], m = X.reduce((a, b) => a + b) / X.length, s = Math.sqrt(X.reduce((a, b) => a + (b - m) ** 2, 0) / X.length);
      const sx = u => 120 + u * 120;
      return hd('Sample mean and sample spread') +
        box(60, 100, 400, 100, 'g', { fo: 0.08 }) + mq(85, 162, 'm = ', { s: 30, c: 'b', w: 700 }) + fr(160, 152, 'Σₜ xᵗ', 'N', { s: 28, c: 'b' }) +
        box(500, 100, 440, 100, 'g', { fo: 0.08 }) + mq(525, 162, 's² = ', { s: 30, c: 'c', w: 700 }) + fr(610, 152, 'Σₜ (xᵗ − m)²', 'N', { s: 28, c: 'c' }) +
        frag(1, line(100, 300, 900, 300, 'k', { sw: 2 }) + X.map(u => C_(sx(u), 300, 8, 'a', 0.9, { sw: 0 })).join('') + line(sx(m), 260, sx(m), 340, 'b', { sw: 3 }) + t(sx(m), 250, 'm', { a: 'middle', s: 20, c: 'b', w: 700 }) +
          arr(sx(m), 360, sx(m - s), 360, 'c', { sw: 2, h: 9 }) + arr(sx(m), 360, sx(m + s), 360, 'c', { sw: 2, h: 9 }) + t(sx(m - s / 2), 385, 's', { a: 'middle', s: 18, c: 'c', w: 700 }) + t(sx(m + s / 2), 385, 's', { a: 'middle', s: 18, c: 'c', w: 700 })) +
        frag(2, mq(100, 460, 'μ → m', { s: 26 }) + mq(230, 460, 'σ² → s²', { s: 26 }) + t(400, 460, 'Greek: the true values · Roman: estimates from the sample', { s: 17, c: 'd' }));
    } });

  add({ s: 2, ti: 'Pause: a mean and a spread', b: 'S2',
    tech: PAUSE + ' Gold question card: "Sample: 2, 4, 4, 4, 6. What are m and s²?" Five gold dots on a line below. Step 1: the answer: m = 20/5 = 4; squared distances 4, 0, 0, 0, 4; s² = 8/5 = 1.6.',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Try one. The sample is two, four, four, four, six. What are m and s squared? <gap 4> {s1} The sum is twenty, so the sample mean is four. The squared distances from four are four, zero, zero, zero, and four. They add to eight, and dividing by five gives one point six.",
    why: 'Practice with the two estimates; note the divisor is N.',
    svg: () => {
      const X = [2, 4, 4, 4, 6], sx = u => 200 + u * 90;
      let k = {};
      const dots = X.map(u => { k[u] = (k[u] || 0) + 1; return C_(sx(u), 300 - (k[u] - 1) * 24, 9, 'a', 0.9, { sw: 0 }); }).join('');
      return hd('Your turn') + pz() + box(100, 100, 800, 100, 'a', { fo: 0.07 }) + t(130, 140, 'Sample: 2, 4, 4, 4, 6', { s: 24, w: 700 }) + mq(130, 180, 'What are m and s²?', { s: 22 }) +
        line(160, 312, 840, 312, 'k', { sw: 2 }) + dots + [2, 4, 6].map(u => t(sx(u), 340, String(u), { a: 'middle', s: 15, c: 'd' })).join('') +
        frag(1, box(100, 380, 800, 120, 'g', { fo: 0.08 }) + mq(130, 425, 'm = 20 / 5 = {b|4}', { s: 24 }) + mq(130, 470, 's² = (4 + 0 + 0 + 0 + 4) / 5 = 8/5 = {c|1.6}', { s: 24 }) + line(sx(4), 240, sx(4), 320, 'b', { sw: 2.5 }));
    } });

  /* ============ S3 · Judging an estimator ============ */
  add({ s: 3, ti: 'Bias and variance', b: 'S3',
    tech: 'A number line with the true θ marked (gold). Blue crosses dᵢ (estimates from different samples) cluster around E[d], which sits left of θ. A rose arrow from E[d] to θ labelled bias; a blue double arrow across the cluster labelled variance. Step 1: four small targets in a 2 × 2 grid: low/high bias × low/high variance, the bullseye being θ.',
    mo: ['Estimates from many samples.', 'Four combinations.'],
    vo: "So how good is an estimator? Call it d of X: some rule that turns a sample into a guess for theta. Since every new sample gives a new guess, picture many guesses, d one, d two, and so on. Two things can go wrong. Their centre, the expected value of d, can sit off the true theta. That offset is the bias. And they can scatter widely around their own centre. That's the variance. {s1} You can have either problem, both, or neither. We'd like both to be small.",
    why: 'The two ways an estimator can be wrong.',
    svg: () => {
      const sx = u => 100 + u * 70, D = [3.6, 4.1, 4.4, 4.9, 5.1, 5.6, 6.0];
      const target = (x, y, b, v, lab) => {
        let s = [40, 26, 12].map((r, i) => C_(x, y, r, i === 2 ? 'a' : 's', i === 2 ? 0.3 : 0.06, { sw: 1.4 })).join('');
        const pts = [[0.3, 0.2], [-0.5, 0.4], [0.6, -0.3], [-0.2, -0.6], [0.1, 0.7]];
        s += pts.map(([a, c]) => t(x + b + a * v, y - b * 0.3 + c * v + 5, '×', { a: 'middle', s: 16, c: 'b', w: 800 })).join('');
        return s + t(x, y + 62, lab, { a: 'middle', s: 14, c: 'd' });
      };
      return hd('Bias and variance') + line(80, 230, 920, 230, 'k', { sw: 2 }) + D.map(u => t(sx(u), 237, '×', { a: 'middle', s: 22, c: 'b', w: 800 })).join('') +
        line(sx(4.81), 205, sx(4.81), 255, 'b', { sw: 2 }) + t(sx(4.81), 280, 'E[d]', { a: 'middle', s: 17, c: 'b' }) +
        line(sx(8), 200, sx(8), 260, 'a', { sw: 3 }) + t(sx(8), 284, 'θ', { a: 'middle', s: 20, c: 'a', w: 700 }) +
        arr(sx(4.81), 315, sx(8), 315, 'r', { sw: 2.4, h: 9 }) + t(sx(6.4), 340, 'bias', { a: 'middle', s: 17, c: 'r', w: 700 }) +
        arr(sx(4.81), 165, sx(3.6), 165, 'b', { sw: 2, h: 8 }) + arr(sx(4.81), 165, sx(6.0), 165, 'b', { sw: 2, h: 8 }) + t(sx(4.81), 150, 'variance', { a: 'middle', s: 17, c: 'b', w: 700 }) +
        cap(80, 120, 'dᵢ = d(Xᵢ): one estimate per sample') +
        frag(1, target(180, 440, 0, 10, 'low bias · low variance') + target(400, 440, 0, 36, 'low bias · high variance') + target(620, 440, 22, 10, 'high bias · low variance') + target(840, 440, 22, 36, 'high bias · high variance'));
    } });

  add({ s: 3, ti: 'Mean square error', b: 'S3',
    tech: 'r(d, θ) = E[(d − θ)²]. Step 1: add and subtract E[d]: = E[(d − E[d])²] + (E[d] − θ)², with underbraces "variance" (blue) and "bias²" (rose). Step 2: a dim note: the cross term 2(E[d] − θ) · E[d − E[d]] is zero, because E[d − E[d]] = 0.',
    mo: ['The average squared miss.', 'It splits in two.', 'The cross term vanishes.'],
    vo: "To put a single number on it, use the mean square error: the expected squared distance between the estimate and the truth, averaged over all the samples you might have drawn. {s1} Add and subtract the expected value of d inside the square, and it splits cleanly into two pieces. The first is the variance of d. The second is the bias, squared. {s2} The cross term disappears, because d minus its own expected value averages to zero. So error equals variance plus bias squared.",
    why: 'Error = variance + bias², a decomposition used again for regression.',
    svg: () => hd('Mean square error') + mq(80, 150, 'r(d, θ) = E[(d − θ)²]', { s: 32 }) +
      frag(1, mq(80, 250, '=', { s: 32 }) + mq(230, 250, 'E[(d − E[d])²]', { s: 32, a: 'middle' }) + mq(390, 250, '+', { s: 32, a: 'middle' }) + mq(520, 250, '(E[d] − θ)²', { s: 32, a: 'middle' }) +
        PA('M125 272 Q125 284 137 284 H218 Q230 284 230 296 Q230 284 242 284 H323 Q335 284 335 272', 'b', { sw: 2 }) + t(230, 318, 'variance', { a: 'middle', s: 18, c: 'b', w: 700 }) +
        PA('M440 272 Q440 284 452 284 H508 Q520 284 520 296 Q520 284 532 284 H588 Q600 284 600 272', 'r', { sw: 2 }) + t(520, 318, 'bias²', { a: 'middle', s: 18, c: 'r', w: 700 })) +
      frag(2, box(80, 380, 840, 90, 's', { fo: 0.05 }) + mq(105, 420, 'cross term: 2(E[d] − θ) · E[d − E[d]] = 0', { s: 22, c: 'd' }) + cap(105, 452, 'because d minus its own average averages to zero')) });

  add({ s: 3, ti: 'The sample mean is unbiased', b: 'S3',
    tech: 'E[m] = E[Σₜ xᵗ / N] = (1/N) Σₜ E[xᵗ] = Nμ/N = μ, ending in a green ✓ "unbiased". Step 1: Var(m) = σ²/N; three small blue bells for N = 4, 16, 64 narrowing around μ; caption "converges to μ: consistent".',
    mo: ['On average, m is right.', 'And it tightens.'],
    vo: "Let's test the sample mean. Its expected value is the expected value of the average, which is the average of the expected values, which is mu. So m is unbiased: some samples land high, some low, but on average it's right. {s1} Its variance is sigma squared over N, which goes to zero as N grows. An unbiased estimate whose spread shrinks to nothing has to close in on the true value. That's called consistent.",
    why: 'The first estimator judged with the new tools.',
    svg: () => {
      const P = plot(520, 190, 400, 250, [-3, 3], [0, 3.3], { xl: 'm' });
      return hd('The sample mean is unbiased') + mq(60, 140, 'E[m] = E[Σₜ xᵗ / N] = (1/N) Σₜ E[xᵗ] = Nμ / N = μ', { s: 25 }) + check(760, 140, 'g', 28) + t(785, 140, 'unbiased', { s: 20, c: 'g', w: 700 }) +
        frag(1, mq(60, 260, 'Var(m) = σ² / N', { s: 28 }) + cap(60, 300, 'goes to 0 as N grows') + P.svg +
          [[4, 0.35], [16, 0.6], [64, 0.95]].map(([n, op]) => curve(P.M, gauss(0, 1 / Math.sqrt(n)), -3, 3, 'b', { op, sw: 2.4, n: 200 })).join('') + t(P.M(0, 0)[0], 460, 'μ', { a: 'middle', s: 18, c: 'a', w: 700 }) +
          t(760, 230, 'N = 64', { s: 14, c: 'b' }) + t(800, 400, 'N = 4', { s: 14, c: 'b', op: 0.6 }) + t(60, 400, 'closes in on μ: {g|consistent}', { s: 20, w: 600 }));
    } });

  add({ s: 3, ti: 'The sample variance runs low', b: 'S3',
    tech: 'Line 1: E[s²] = (Σₜ E[(xᵗ)²] − N·E[m²]) / N. Step 1: two facts in gold: E[(xᵗ)²] = σ² + μ², E[m²] = σ²/N + μ². Step 2: = (N(σ² + μ²) − N(σ²/N + μ²)) / N = ((N − 1)/N) σ², a rose "≠ σ²". Step 3: a green box: (N/(N − 1)) s² is unbiased; caption "the bias fades as N grows: asymptotically unbiased".',
    mo: ['Its expected value.', 'Two facts.', 'Too small by (N − 1)/N.', 'The fix.'],
    vo: "Now the sample variance. Expand the square, and its expected value is the sum of the expected squares, minus N times the expected square of m, all over N. {s1} Two facts from variance equals mean square minus squared mean: each x t squared averages to sigma squared plus mu squared, and m squared averages to sigma squared over N plus mu squared. {s2} Plug them in, and the mu squared terms cancel, leaving N minus one, over N, times sigma squared. Not sigma squared. On average s squared is a little too small. {s3} Multiply by N over N minus one and the bias is gone. For large N the difference hardly matters: an estimator like this is called asymptotically unbiased.",
    why: 'A natural estimator that is biased, and why.',
    svg: () => hd('The sample variance runs low') + mq(60, 130, 'E[s²] = (Σₜ E[(xᵗ)²] − N · E[m²]) / N', { s: 26 }) +
      frag(1, mq(60, 200, 'E[(xᵗ)²] = {a|σ² + μ²}', { s: 23 }) + mq(500, 200, 'E[m²] = {a|σ²/N + μ²}', { s: 23 })) +
      frag(2, mq(60, 280, '= (N(σ² + μ²) − N(σ²/N + μ²)) / N = ((N − 1)/N) σ²', { s: 25 }) + t(690, 280, '≠ σ²', { s: 26, c: 'r', w: 700 })) +
      frag(3, box(60, 380, 520, 100, 'g', { fo: 0.08 }) + mq(85, 440, '(N/(N − 1)) s²  is unbiased', { s: 25, c: 'g' }) + cap(610, 420, 'the bias fades as N grows:') + t(610, 448, 'asymptotically unbiased', { s: 18, w: 600 })) });

  add({ s: 3, ti: 'Pause: two points', b: 'S3',
    tech: PAUSE + ' Question card: "With N = 2, what does s² average to?" Below: two gold points on a line with m between them and μ off to one side. Step 1: answer "σ²/2"; the distances from m (teal) drawn shorter than the distances from μ (dim); caption "m sits between the points, so they always look closer to it than to μ".',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Quick one. If every sample has just two points, what does s squared average to? <gap 4> {s1} One half of sigma squared, since N minus one over N is a half. The reason: m always sits exactly between the two points, so they always look closer to it than to the true mean mu. Measuring spread from the sample's own centre underestimates it.",
    why: 'Makes the size of the bias tangible.',
    svg: () => hd('Your turn') + pz() + box(100, 100, 800, 100, 'a', { fo: 0.07 }) + mq(130, 160, 'With N = 2, what does s² average to?', { s: 26 }) +
      line(150, 300, 850, 300, 'k', { sw: 2 }) + C_(320, 300, 9, 'a', 0.9, { sw: 0 }) + C_(560, 300, 9, 'a', 0.9, { sw: 0 }) + line(640, 270, 640, 330, 'd', { sw: 2.5 }) + t(640, 355, 'μ', { a: 'middle', s: 20, c: 'd', w: 700 }) +
      frag(1, line(440, 270, 440, 330, 'b', { sw: 2.5 }) + t(440, 355, 'm', { a: 'middle', s: 20, c: 'b', w: 700 }) + arr(440, 260, 320, 260, 'c', { sw: 2, h: 8 }) + arr(440, 260, 560, 260, 'c', { sw: 2, h: 8 }) +
        box(100, 390, 800, 110, 'g', { fo: 0.08 }) + mq(130, 435, 'σ² / 2', { s: 28, c: 'g', w: 700 }) + t(250, 435, 'because (N − 1)/N = 1/2', { s: 19, c: 'd' }) + t(130, 475, 'm sits between the points, so they always look closer to it than to μ', { s: 17 })) });

  /* ============ S4 · Adding a prior ============ */
  add({ s: 4, ti: 'A belief before the data', b: 'S4',
    tech: 'A quote card: "θ is about 7, and 90% surely between 5 and 9". Right: a lilac bell centred at 7 with the band 5..9 shaded (90%). Step 1: 1.64 σ₀ = 2 ⇒ σ₀ ≈ 1.22; p(θ) = N(7, 1.22²).',
    mo: ['Prior knowledge.', 'As a density.'],
    vo: "Sometimes you know something before you look at a sample. Maybe an expert tells you theta is roughly seven, and they're ninety percent sure it's between five and nine. That doesn't pin theta down, but it's useful, especially when the sample is small. So treat theta itself as a random variable, and write that belief as a prior density. {s1} A normal centred at seven fits. Ninety percent of a normal lies within one point six four standard deviations, so one point six four sigma zero equals two, and sigma zero is about one point two two.",
    why: 'Encodes prior knowledge as a density.',
    svg: () => {
      const P = plot(520, 140, 420, 280, [2, 12], [0, 0.36], { xl: 'θ', xt: [5, 7, 9] }), g = gauss(7, 1.22);
      return hd('A belief before the data') + box(60, 120, 400, 110, 'a', { fo: 0.06 }) + t(85, 162, '“θ is about 7, and 90% surely', { s: 20, it: 1 }) + t(85, 194, 'between 5 and 9.”', { s: 20, it: 1 }) +
        P.svg + area(P.M, g, 5, 9, PL, { fo: 0.25 }) + curve(P.M, g, 2, 12, PL, { sw: 3 }) + t(P.M(7, 0.12)[0], P.M(7, 0.12)[1], '90%', { a: 'middle', s: 18, c: PL, w: 700 }) + t(560, 132, 'p(θ)', { s: 18, c: PL, w: 700 }) +
        frag(1, mq(60, 320, '1.64 σ₀ = 2  ⇒  σ₀ ≈ 1.22', { s: 25 }) + mq(60, 380, 'p(θ) = N(7, 1.22²)', { s: 27, c: PL, w: 600 }) + cap(60, 420, '90% of a normal lies within 1.64 standard deviations'));
    } });

  add({ s: 4, ti: 'Prior times likelihood', b: 'S4',
    tech: 'Formula top: p(θ | X) = p(X | θ) p(θ) / p(X). Plot: the lilac prior at 7 (dashed). Step 1: the teal likelihood from the data, centred at 10. Step 2: the posterior, solid lilac, in between at 8.5 and narrower than both; labels prior / likelihood / posterior.',
    mo: ['The prior.', 'What the data say.', 'Combined.'],
    vo: "Bayes' rule now applies to theta itself. The posterior, the density of theta after seeing the sample, is the likelihood times the prior, divided by the probability of the data. {s1} Here's the prior again, centred at seven, and here's what the data say on their own: a likelihood peaking at ten. {s2} Multiply them, renormalise, and the posterior lands in between, and it's narrower than either, because two sources of information agree on a smaller range than each alone.",
    why: 'The Bayesian update, as curves.',
    svg: () => {
      const P = plot(80, 170, 840, 270, [3, 14], [0, 0.6], { xl: 'θ', xt: [5, 7, 8.5, 10, 12] });
      return hd('Prior times likelihood') + mq(80, 125, 'p(θ | X) = ', { s: 26 }) + fr(215, 117, 'p(X | θ) p(θ)', 'p(X)', { s: 24 }) + t(400, 125, 'posterior = likelihood × prior / evidence', { s: 16, c: 'd' }) + P.svg +
        curve(P.M, gauss(7, 1), 3, 14, PL, { dash: 1, sw: 2.4 }) + t(P.M(5.2, 0.4)[0], P.M(5.2, 0.4)[1], 'prior', { a: 'middle', s: 17, c: PL, w: 700 }) +
        frag(1, curve(P.M, gauss(10, 1), 3, 14, 'c') + t(P.M(11.9, 0.4)[0], P.M(11.9, 0.4)[1], 'likelihood', { a: 'middle', s: 17, c: 'c', w: 700 })) +
        frag(2, curve(P.M, gauss(8.5, 0.707), 3, 14, PL, { sw: 3.6 }) + t(P.M(8.5, 0.58)[0], P.M(8.5, 0.58)[1] - 4, 'posterior', { a: 'middle', s: 18, c: PL, w: 800 }));
    } });

  add({ s: 4, ti: 'Predict with every θ', b: 'S4',
    tech: 'Formula: p(x | X) = ∫ p(x | θ) p(θ | X) dθ. Plot: five faint teal bells p(x | θ) for different θ, their opacity set by the posterior weight; a bold blue bell, their weighted average. Step 1: caption "usually a hard integral ⇒ reduce the posterior to one point".',
    mo: ['Average the predictions.', 'Usually too hard.'],
    vo: "With a posterior in hand, the fully Bayesian prediction for a new x doesn't pick a single theta at all. It averages the prediction of every theta, weighted by how probable that theta is now. That's this integral. {s1} The trouble is that the integral is usually hard to evaluate, unless the posterior has a convenient form. So in practice we often squeeze the whole posterior down to one representative value.",
    why: 'Shows what point estimates approximate.',
    svg: () => {
      const P = plot(80, 170, 840, 270, [2, 15], [0, 0.42], { xl: 'x' }), TH = [7.5, 8, 8.5, 9, 9.5], W = [0.3, 0.7, 1, 0.7, 0.3];
      const avg = u => TH.reduce((a, th, i) => a + W[i] * gauss(th, 1.2)(u), 0) / W.reduce((a, b) => a + b);
      return hd('Predict with every θ') + mq(80, 125, 'p(x | X) = ∫ p(x | θ) p(θ | X) dθ', { s: 28 }) + P.svg +
        TH.map((th, i) => curve(P.M, gauss(th, 1.2), 2, 15, 'c', { op: 0.2 + 0.5 * W[i], sw: 1.8 })).join('') + curve(P.M, avg, 2, 15, 'b', { sw: 3.4 }) +
        t(P.M(12, 0.25)[0], P.M(12, 0.25)[1], 'each θ’s prediction, weighted', { s: 15, c: 'c' }) + t(P.M(12, 0.18)[0], P.M(12, 0.18)[1], 'their average', { s: 15, c: 'b', w: 700 }) +
        frag(1, t(500, 500, 'usually a hard integral  ⇒  reduce the posterior to one point', { a: 'middle', s: 19, c: 'r', w: 600 }));
    } });

  add({ s: 4, ti: 'Three single answers', b: 'S4',
    tech: 'A lopsided lilac posterior (rises fast, long right tail). Step 1: MAP: blue line at its peak, θ_MAP = argmax p(θ | X). Step 2: ML: a dashed teal likelihood; θ_ML = argmax p(X | θ), caption "a flat prior makes MAP = ML". Step 3: Bayes: green line at the posterior mean, right of the peak; θ_Bayes = E[θ | X]; card "minimises the expected squared error: E[(θ − c)²] = E[(θ − μ)²] + (μ − c)²"; caption "a normal posterior: MAP = Bayes".',
    mo: ['A posterior.', 'Its peak: MAP.', 'Ignore the prior: ML.', 'Its mean: Bayes.'],
    vo: "Here's a lopsided posterior, to make the choices visible. {s1} The first option is its peak: the maximum a posteriori, or MAP, estimate. {s2} If you had no reason to prefer any theta, the prior is flat, the posterior has the same shape as the likelihood, and MAP becomes plain maximum likelihood. {s3} The third option is the posterior's mean, called the Bayes' estimator. Why the mean? Because if you must guess a random quantity with one constant c, the expected squared error is its variance plus the distance from its mean, squared. That's smallest when c is the mean. For a normal posterior, peak and mean coincide, and MAP and Bayes agree.",
    why: 'Names the three point estimates and when they agree.',
    svg: () => {
      const P = plot(60, 150, 520, 300, [0, 10], [0, 0.32], { xl: 'θ' });
      const post = u => u <= 0 ? 0 : (u ** 2 * Math.exp(-u / 1.4)) / (2 * 1.4 ** 3);
      const mode = 2.8, mean = 4.2;
      return hd('Three single answers') + P.svg + curve(P.M, post, 0, 10, PL, { sw: 3 }) + t(P.M(7.5, 0.12)[0], P.M(7.5, 0.12)[1], 'p(θ | X)', { s: 17, c: PL, w: 700 }) +
        frag(1, vdash(P.M, mode, 0, post(mode) + 0.02, 'b') + ms(620, 170, ['θ', { sub: 'MAP' }, '= argmax p(θ | X)'], { s: 21, c: 'b' })) +
        frag(2, curve(P.M, gauss(3.6, 1.3), 0, 10, 'c', { dash: 1, sw: 2 }) + ms(620, 240, ['θ', { sub: 'ML' }, '= argmax p(X | θ)'], { s: 21, c: 'c' }) + cap(620, 268, 'a flat prior makes MAP = ML')) +
        frag(3, vdash(P.M, mean, 0, post(mean) + 0.03, 'g') + ms(620, 330, ['θ', { sub: 'Bayes' }, '= E[θ | X]'], { s: 21, c: 'g' }) +
          box(610, 355, 370, 115, 's', { fo: 0.05 }) + cap(625, 382, 'best constant guess c in squared error:') + mq(625, 414, 'E[(θ − c)²] = E[(θ − μ)²] + (μ − c)²', { s: 17 }) + cap(625, 450, 'smallest at c = μ · normal posterior: MAP = Bayes'));
    } });

  add({ s: 4, ti: 'Prior mean meets sample mean', b: 'S4',
    tech: 'Setup line: xᵗ ~ N(θ, σ²), prior θ ~ N(μ₀, σ₀²). The formula E[θ | X] = (N/σ²)/(N/σ² + 1/σ₀²) · m + (1/σ₀²)/(N/σ² + 1/σ₀²) · μ₀, weights coloured blue (data) and lilac (prior). Step 1: a slider bar from μ₀ (lilac) to m (blue) with a green marker near μ₀, labelled "small N or a tight prior". Step 2: the marker slides near m, "large N". Step 3: posterior variance 1/(N/σ² + 1/σ₀²).',
    mo: ['A weighted average.', 'Few data: stay near the prior.', 'Many data: follow the sample.', 'And the posterior narrows.'],
    vo: "For one case the posterior has a tidy form. If the data are normal with known variance sigma squared, and the prior on their mean is normal too, the posterior is normal, and its mean is a weighted average of the sample mean m and the prior mean mu zero. Each weight is one over a variance: N over sigma squared for the data, one over sigma zero squared for the prior. {s1} With few points, or a confident prior, the estimate stays near mu zero. {s2} As N grows, the data's weight takes over and the estimate moves to m. {s3} The posterior's variance is one over the sum of the two weights, so it only ever shrinks as data arrive.",
    why: 'The Bayes estimate as a precision-weighted average.',
    svg: () => {
      const bar = (y, f, lab) => line(150, y, 850, y, 'k', { sw: 4 }) + C_(150, y, 9, PL, 0.9, { sw: 0 }) + C_(850, y, 9, 'b', 0.9, { sw: 0 }) + t(150, y + 30, 'μ₀', { a: 'middle', s: 18, c: PL, w: 700 }) + t(850, y + 30, 'm', { a: 'middle', s: 18, c: 'b', w: 700 }) +
        PA(`M${150 + f * 700} ${y - 20} l -9 -14 h 18 z`, 'g', { fill: 'g', fo: 0.9, sw: 1 }) + t(150 + f * 700, y - 40, lab, { a: 'middle', s: 15, c: 'g' });
      return hd('Prior mean meets sample mean') + mq(60, 110, 'xᵗ ~ N(θ, σ²),   θ ~ N(μ₀, σ₀²)', { s: 21, c: 'd' }) +
        mq(60, 180, 'E[θ | X] =', { s: 25 }) + fr(190, 172, 'N/σ²', 'N/σ² + 1/σ₀²', { s: 22, c: 'b' }) + mq(355, 180, 'm  +', { s: 25 }) + fr(430, 172, '1/σ₀²', 'N/σ² + 1/σ₀²', { s: 22, c: PL }) + mq(595, 180, 'μ₀', { s: 25 }) +
        frag(1, bar(310, 0.15, 'small N, or a tight prior')) + frag(2, bar(410, 0.88, 'large N')) +
        frag(3, mq(560, 500, 'Var(θ | X) = 1 / (N/σ² + 1/σ₀²)', { s: 21, c: 'g' }));
    } });

  add({ s: 4, ti: 'Pause: where does it land?', b: 'S4',
    tech: PAUSE + ' Question card with the numbers: μ₀ = 7, σ₀² = 1, σ² = 4, N = 4, m = 10. "What is the Bayes estimate?" Step 1: weights N/σ² = 4/4 = 1 and 1/σ₀² = 1; estimate (1·10 + 1·7)/2 = 8.5; a green marker halfway along a μ₀–m bar.',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Your turn. The prior says mu zero is seven, with variance one. The data have noise variance four, and four points average to ten. Where does the Bayes estimate land? <gap 4> {s1} The data's weight is N over sigma squared: four over four, which is one. The prior's weight is one over one, also one. Equal weights, so the estimate is halfway: eight point five.",
    why: 'Practice with the weights.',
    svg: () => hd('Your turn') + pz() + box(100, 100, 800, 140, 'a', { fo: 0.07 }) + mq(130, 150, 'μ₀ = 7,  σ₀² = 1,  σ² = 4,  N = 4,  m = 10', { s: 25 }) + t(130, 205, 'What is the Bayes estimate?', { s: 22, w: 600 }) +
      frag(1, mq(130, 300, 'data weight N/σ² = 4/4 = {b|1}', { s: 21 }) + mq(520, 300, 'prior weight 1/σ₀² = {v|1}', { s: 21 }) + mq(130, 350, 'E[θ | X] = (1 · 10 + 1 · 7) / 2 = {g|8.5}', { s: 25 }) +
        line(200, 440, 800, 440, 'k', { sw: 4 }) + C_(200, 440, 9, PL, 0.9, { sw: 0 }) + C_(800, 440, 9, 'b', 0.9, { sw: 0 }) + t(200, 470, '7', { a: 'middle', s: 17, c: PL }) + t(800, 470, '10', { a: 'middle', s: 17, c: 'b' }) +
        PA('M500 420 l -9 -14 h 18 z', 'g', { fill: 'g', fo: 0.9, sw: 1 }) + t(500, 470, '8.5', { a: 'middle', s: 18, c: 'g', w: 700 })) });

  add({ s: 4, ti: 'What one number loses', b: 'S4',
    tech: 'A two-humped lilac posterior. The MAP marker (blue) sits on the taller hump; the mean (green) falls in the valley between, where θ is unlikely. Caption "one point is fine for a narrow, single peak". Step 1: gold dots drawn from the posterior pile up under both humps; caption "sampling from the posterior keeps its shape (Monte Carlo)".',
    mo: ['Two humps.', 'Sampling keeps the shape.'],
    vo: "Both point estimates throw information away. That's harmless when the posterior is a single narrow peak, but look at this one, with two humps. The MAP estimate picks one hump and ignores the other. The mean lands in the valley between them, at a value the posterior thinks is unlikely. {s1} As computing gets cheaper, another option is to draw many samples from the posterior itself, and average over them. These Monte Carlo methods keep the posterior's shape instead of collapsing it.",
    why: 'Limits of MAP and Bayes estimates.',
    svg: () => {
      const P = plot(80, 140, 840, 270, [0, 12], [0, 0.3], { xl: 'θ' }), f = u => 0.6 * gauss(3.5, 0.9)(u) + 0.4 * gauss(8.5, 0.9)(u);
      const pts = [2.6, 3.0, 3.3, 3.5, 3.6, 3.9, 4.2, 4.6, 2.9, 3.4, 7.8, 8.2, 8.6, 8.9, 9.4, 8.4];
      let k = {};
      return hd('What one number loses') + P.svg + curve(P.M, f, 0, 12, PL, { sw: 3 }) + vdash(P.M, 3.5, 0, 0.29, 'b') + t(P.M(3.5, 0)[0], 130, 'MAP', { a: 'middle', s: 17, c: 'b', w: 700 }) +
        vdash(P.M, 5.5, 0, 0.12, 'g') + t(P.M(5.5, 0.13)[0], P.M(5.5, 0.13)[1] - 4, 'mean', { a: 'middle', s: 17, c: 'g', w: 700 }) + cap(80, 470, 'one point is fine for a narrow, single peak') +
        frag(1, pts.map(u => { const b = Math.round(u * 2); k[b] = (k[b] || 0) + 1; const [x] = P.M(u, 0); return C_(x, 400 - (k[b] - 1) * 14, 5, 'a', 0.9, { sw: 0 }); }).join('') + t(920, 470, 'sampling keeps the shape: Monte Carlo', { a: 'end', s: 17, c: 'a', w: 600 }));
    } });

  /* ============ S5 · Outro ============ */
  add({ s: 5, ti: 'From a sample to a distribution', b: 'S5',
    tech: 'A four-rung ladder, each rung landing in turn: 1 assume a family p(x | θ) · 2 maximise the log likelihood: counts, means, spreads · 3 judge it: error = variance + bias² · 4 with a prior: MAP or Bayes, pulled toward what you believed. Step 1: the ten coins return; caption "a prior that coins are usually fair pulls 0.7 back toward 0.5".',
    mo: ['The recap.', 'Back to the coin.'],
    vo: "So, the whole route. Assume a family of distributions, and learning means estimating a few parameters. Maximise the log likelihood, and the estimates are things you know: a fraction, an average, an average squared distance. Judge any estimate by its bias and its variance, which together make its mean square error. And when you have prior knowledge, combine it with the likelihood, and take the posterior's peak or its mean. {s1} Back to the coin. Seven heads in ten says zero point seven. But if you believe most coins are fair, a prior pulls that estimate back toward a half, and the fewer tosses you have, the harder it pulls.",
    why: 'Recap and callback.',
    svg: () => {
      const R = ['assume a family p(x | θ)', 'maximise the log likelihood: counts, means, spreads', 'judge it: error = variance + bias²', 'with a prior: MAP or Bayes, pulled toward the belief'], C = ['c', 'b', 'r', 'v'];
      return hd('From a sample to a distribution') + R.map((s, i) => C_(90, 130 + i * 72, 22, C[i], 0.2, { sw: 2.2 }) + t(90, 138 + i * 72, String(i + 1), { a: 'middle', s: 20, w: 800, c: C[i] }) + t(132, 138 + i * 72, s, { s: 24 })).join('') +
        frag(1, TOSS.map((h, i) => coin(100 + i * 50, 460, h, 18)).join('') + t(640, 450, '0.7 → toward 0.5', { s: 24, c: 'g', w: 700 }) + cap(640, 480, 'a prior that coins are usually fair') + cap(640, 502, 'pulls harder when there are fewer tosses'));
    } });

  // estimated seconds on screen, when not given: ~2.55 words per second + gaps + 2 s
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
