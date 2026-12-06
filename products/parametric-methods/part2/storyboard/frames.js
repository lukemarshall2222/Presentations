/* Storyboard data for "Just Wiggly Enough": one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when left out) · b: outline beat ids (OUTLINE.md, Part 2 §§ S0–S5)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   SIM holds the simulated curves drawn on screen (numpy, f(x) = 2 sin(1.5x) with N(0, 1) noise; see OUTLINE.md).
   The video stands alone: it never mentions a book, chapter, figure or exercise. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, arr, line, frag, check, cross, ring, R_, C_, PA, pl, samp, col, tplot } = D;
  const SIM = {"cold":{"x":[0.143,0.352,0.643,0.649,0.69,0.74,1.377,1.845,2.496,2.557,2.562,2.745,3.007,3.109,3.314,3.352,3.94,4.084,4.641,4.742],"r":[-0.443,-0.507,2.038,0.983,-0.201,0.977,1.293,-0.462,-2.627,-1.242,-0.393,-1.89,-2.703,-1.613,-1.216,-2.201,-0.184,0.729,1.048,0.661],"line":[0.08,0.055,0.03,0.004,-0.021,-0.047,-0.072,-0.098,-0.123,-0.148,-0.174,-0.199,-0.225,-0.25,-0.276,-0.301,-0.327,-0.352,-0.377,-0.403,-0.428,-0.454,-0.479,-0.505,-0.53,-0.555,-0.581,-0.606,-0.632,-0.657,-0.683,-0.708,-0.734,-0.759,-0.784,-0.81,-0.835,-0.861,-0.886,-0.912,-0.937],"p8":[1.034,-0.356,-0.633,-0.327,0.208,0.754,1.187,1.454,1.546,1.48,1.292,1.017,0.693,0.35,0.009,-0.313,-0.609,-0.875,-1.113,-1.324,-1.51,-1.672,-1.805,-1.903,-1.956,-1.953,-1.881,-1.727,-1.486,-1.156,-0.745,-0.272,0.229,0.713,1.12,1.381,1.421,1.169,0.57,-0.403,-1.721],"p3":[-0.364,-0.07,0.167,0.351,0.485,0.573,0.619,0.626,0.599,0.54,0.454,0.343,0.213,0.065,-0.095,-0.265,-0.44,-0.617,-0.792,-0.963,-1.124,-1.272,-1.404,-1.516,-1.605,-1.666,-1.696,-1.691,-1.648,-1.563,-1.433,-1.253,-1.02,-0.73,-0.381,0.033,0.515,1.067,1.695,2.401,3.19]},"fits":{"1":{"fits":[[0.045,0.033,0.02,0.008,-0.005,-0.017,-0.029,-0.042,-0.054,-0.067,-0.079,-0.092,-0.104,-0.117,-0.129,-0.142,-0.154,-0.166,-0.179,-0.191,-0.204,-0.216,-0.229,-0.241,-0.254,-0.266,-0.279,-0.291,-0.303,-0.316,-0.328,-0.341,-0.353,-0.366,-0.378,-0.391,-0.403,-0.416,-0.428,-0.44,-0.453],[0.87,0.839,0.809,0.778,0.747,0.717,0.686,0.656,0.625,0.594,0.564,0.533,0.503,0.472,0.442,0.411,0.38,0.35,0.319,0.289,0.258,0.227,0.197,0.166,0.136,0.105,0.074,0.044,0.013,-0.017,-0.048,-0.079,-0.109,-0.14,-0.17,-0.201,-0.231,-0.262,-0.293,-0.323,-0.354],[0.681,0.669,0.657,0.644,0.632,0.619,0.607,0.594,0.582,0.57,0.557,0.545,0.532,0.52,0.507,0.495,0.482,0.47,0.458,0.445,0.433,0.42,0.408,0.395,0.383,0.371,0.358,0.346,0.333,0.321,0.308,0.296,0.283,0.271,0.259,0.246,0.234,0.221,0.209,0.196,0.184],[1.654,1.569,1.484,1.399,1.315,1.23,1.145,1.06,0.976,0.891,0.806,0.721,0.637,0.552,0.467,0.382,0.298,0.213,0.128,0.043,-0.041,-0.126,-0.211,-0.296,-0.38,-0.465,-0.55,-0.634,-0.719,-0.804,-0.889,-0.973,-1.058,-1.143,-1.228,-1.312,-1.397,-1.482,-1.567,-1.651,-1.736],[0.573,0.546,0.518,0.491,0.464,0.436,0.409,0.382,0.354,0.327,0.3,0.272,0.245,0.218,0.19,0.163,0.136,0.108,0.081,0.054,0.026,-0.001,-0.028,-0.056,-0.083,-0.11,-0.138,-0.165,-0.193,-0.22,-0.247,-0.275,-0.302,-0.329,-0.357,-0.384,-0.411,-0.439,-0.466,-0.493,-0.521]],"avg":[0.765,0.731,0.698,0.664,0.631,0.597,0.564,0.53,0.496,0.463,0.429,0.396,0.362,0.329,0.295,0.262,0.228,0.195,0.161,0.128,0.094,0.061,0.027,-0.006,-0.04,-0.073,-0.107,-0.14,-0.174,-0.207,-0.241,-0.274,-0.308,-0.341,-0.375,-0.408,-0.442,-0.475,-0.509,-0.542,-0.576]},"3":{"fits":[[-0.149,0.166,0.421,0.619,0.764,0.86,0.91,0.918,0.889,0.825,0.73,0.609,0.465,0.301,0.123,-0.068,-0.266,-0.469,-0.672,-0.872,-1.065,-1.246,-1.414,-1.562,-1.689,-1.79,-1.861,-1.899,-1.899,-1.859,-1.774,-1.64,-1.455,-1.213,-0.912,-0.547,-0.114,0.389,0.967,1.623,2.362],[0.883,1.069,1.212,1.313,1.377,1.405,1.401,1.368,1.307,1.223,1.118,0.994,0.856,0.705,0.544,0.376,0.205,0.033,-0.138,-0.304,-0.462,-0.61,-0.745,-0.864,-0.964,-1.042,-1.096,-1.122,-1.118,-1.08,-1.007,-0.894,-0.74,-0.542,-0.296,0.0,0.35,0.755,1.22,1.745,2.336],[1.638,1.834,1.969,2.049,2.078,2.059,1.996,1.895,1.758,1.59,1.396,1.179,0.944,0.694,0.435,0.169,-0.099,-0.365,-0.624,-0.872,-1.107,-1.322,-1.514,-1.68,-1.814,-1.912,-1.972,-1.988,-1.955,-1.872,-1.732,-1.532,-1.267,-0.934,-0.529,-0.047,0.516,1.164,1.901,2.731,3.659],[0.748,1.071,1.328,1.522,1.657,1.738,1.769,1.754,1.697,1.604,1.477,1.322,1.142,0.942,0.726,0.499,0.264,0.027,-0.21,-0.441,-0.662,-0.869,-1.058,-1.224,-1.363,-1.472,-1.544,-1.577,-1.567,-1.507,-1.396,-1.227,-0.998,-0.703,-0.338,0.1,0.616,1.215,1.901,2.677,3.549],[0.597,0.963,1.256,1.482,1.644,1.748,1.797,1.796,1.751,1.665,1.543,1.389,1.209,1.006,0.785,0.551,0.308,0.061,-0.185,-0.427,-0.659,-0.877,-1.077,-1.254,-1.403,-1.519,-1.599,-1.638,-1.631,-1.573,-1.46,-1.288,-1.052,-0.748,-0.37,0.086,0.623,1.248,1.964,2.775,3.687]],"avg":[0.743,1.021,1.237,1.397,1.504,1.562,1.575,1.546,1.48,1.381,1.253,1.099,0.923,0.73,0.522,0.305,0.082,-0.143,-0.366,-0.583,-0.791,-0.985,-1.162,-1.317,-1.447,-1.547,-1.614,-1.645,-1.634,-1.578,-1.474,-1.316,-1.102,-0.828,-0.489,-0.082,0.398,0.954,1.59,2.311,3.119]},"5":{"fits":[[-1.83,-0.69,0.226,0.938,1.465,1.826,2.039,2.122,2.091,1.965,1.757,1.486,1.163,0.805,0.424,0.033,-0.358,-0.737,-1.094,-1.421,-1.71,-1.955,-2.149,-2.289,-2.371,-2.394,-2.356,-2.258,-2.102,-1.891,-1.631,-1.327,-0.987,-0.621,-0.239,0.146,0.519,0.865,1.166,1.403,1.553],[1.451,0.833,0.533,0.464,0.554,0.74,0.969,1.201,1.402,1.548,1.623,1.617,1.527,1.354,1.105,0.792,0.428,0.03,-0.385,-0.796,-1.184,-1.531,-1.817,-2.028,-2.149,-2.172,-2.089,-1.901,-1.613,-1.235,-0.785,-0.291,0.213,0.682,1.064,1.292,1.289,0.968,0.225,-1.056,-3.003],[1.793,1.603,1.546,1.577,1.659,1.758,1.85,1.915,1.936,1.903,1.81,1.655,1.438,1.163,0.838,0.47,0.072,-0.346,-0.77,-1.185,-1.578,-1.935,-2.242,-2.488,-2.66,-2.75,-2.75,-2.657,-2.468,-2.186,-1.817,-1.369,-0.858,-0.304,0.27,0.831,1.344,1.764,2.041,2.116,1.925],[2.031,1.363,0.958,0.755,0.703,0.755,0.871,1.019,1.171,1.306,1.407,1.462,1.462,1.403,1.286,1.112,0.886,0.617,0.314,-0.013,-0.352,-0.689,-1.011,-1.305,-1.559,-1.76,-1.898,-1.964,-1.95,-1.851,-1.666,-1.395,-1.044,-0.62,-0.137,0.388,0.933,1.469,1.962,2.372,2.652],[1.219,1.061,1.019,1.058,1.146,1.26,1.376,1.479,1.554,1.592,1.586,1.532,1.43,1.279,1.085,0.851,0.586,0.297,-0.007,-0.315,-0.618,-0.904,-1.163,-1.385,-1.56,-1.68,-1.737,-1.725,-1.639,-1.479,-1.242,-0.933,-0.556,-0.12,0.363,0.877,1.404,1.919,2.394,2.796,3.088]],"avg":[0.933,0.834,0.856,0.959,1.106,1.268,1.421,1.547,1.631,1.663,1.637,1.55,1.404,1.201,0.948,0.652,0.323,-0.028,-0.388,-0.746,-1.089,-1.403,-1.677,-1.899,-2.06,-2.151,-2.166,-2.101,-1.954,-1.728,-1.428,-1.063,-0.647,-0.197,0.264,0.707,1.098,1.397,1.557,1.526,1.243]}},"ds0":{"x":[4.025,4.04,2.577,1.429,0.27,1.917,2.042,0.226,0.244,4.996,3.262,1.173,2.175,4.871,4.488,4.221,1.962,2.465,3.383,0.304],"r":[-1.2,0.11,-1.387,1.091,1.197,1.356,-1.487,0.409,-0.266,1.699,-3.257,1.985,-0.278,1.403,-0.179,-0.299,-0.697,-2.411,-1.645,-0.229]},"bars":[[1.66,0.28,1.94],[1.12,0.52,1.64],[0.23,0.49,0.72],[0.13,1.02,1.15],[0.02,3.14,3.17]],"cv":{"tr":[2.75,2.23,1.27,1.04,0.98,0.98,0.97,0.94],"va":[2.48,2.04,0.99,0.98,0.96,0.99,0.99,1.0]},"ridge":{"0":{"curve":[-2.557,-1.859,-1.191,-0.573,-0.022,0.45,0.833,1.122,1.316,1.415,1.422,1.342,1.185,0.958,0.673,0.341,-0.023,-0.408,-0.799,-1.182,-1.545,-1.873,-2.156,-2.381,-2.541,-2.626,-2.631,-2.553,-2.391,-2.146,-1.825,-1.434,-0.988,-0.501,0.005,0.505,0.969,1.363,1.644,1.767,1.68],"maxw":5.64},"1":{"curve":[-0.322,-0.103,0.115,0.319,0.499,0.647,0.758,0.827,0.852,0.832,0.769,0.664,0.521,0.344,0.139,-0.09,-0.334,-0.588,-0.843,-1.093,-1.33,-1.546,-1.735,-1.89,-2.005,-2.074,-2.094,-2.06,-1.971,-1.825,-1.623,-1.368,-1.062,-0.711,-0.325,0.089,0.517,0.945,1.356,1.729,2.041],"maxw":1.72},"1000":{"curve":[0.116,0.116,0.115,0.113,0.109,0.103,0.093,0.08,0.061,0.038,0.008,-0.029,-0.073,-0.125,-0.185,-0.253,-0.329,-0.412,-0.502,-0.598,-0.698,-0.801,-0.904,-1.006,-1.103,-1.191,-1.268,-1.328,-1.367,-1.378,-1.357,-1.296,-1.188,-1.024,-0.796,-0.494,-0.107,0.374,0.963,1.672,2.514],"maxw":0.03}},"ridgeData":{"x":[3.125,4.486,3.878,1.126,1.501,4.368,0.026,4.106,3.985,2.34,1.515,1.392,1.274,2.225,2.523,2.767,4.978,3.963,3.111,4.945],"r":[-3.841,0.627,-2.165,2.257,1.711,0.344,-2.438,-0.786,-0.649,-0.606,-0.003,1.26,0.907,-1.199,-0.138,-2.501,1.819,0.221,-2.581,1.701]}};

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'Parametric classification', fam: 'pe' },
    { id: 'S2', name: 'Regression', fam: 'em' },
    { id: 'S3', name: 'Bias against variance', fam: 'se' },
    { id: 'S4', name: 'Choosing complexity', fam: 'ac' },
    { id: 'S5', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  const add = f => F.push(f);
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const pz = () => ring(930, 62, 4, { l: 'pause · 4 s' });
  const PAUSE = 'Pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';

  const MF = 'Noto Sans Math, Figtree, serif';
  const mq = (x, y, s, o = {}) => t(x, y, s, { s: 22, ...o }).replace('<text ', `<text font-family="${MF}" `);
  const ms = (x, y, parts, o = {}) => {
    const s = o.s || 22, k = Math.round(s * 0.28);
    const body = parts.map(p => typeof p === 'string' ? D.e(p) : p.sub != null ? `<tspan dy="${k}" font-size="${Math.round(s * 0.62)}">${D.e(p.sub)}</tspan><tspan dy="${-k}"> </tspan>` : `<tspan dy="${-k}" font-size="${Math.round(s * 0.62)}">${D.e(p.sup)}</tspan><tspan dy="${k}"> </tspan>`).join('');
    return `<text x="${x}" y="${y}" font-size="${s}" fill="${col(o.c)}" font-family="${MF}" font-weight="${o.w || 500}" text-anchor="${o.a || 'start'}">${body}</text>`;
  };
  const frW = (num, den, s = 22) => Math.max([...num].length, [...den].length) * s * 0.5 + 8;
  const fr = (x, y, num, den, o = {}) => {
    const s = o.s || 22, w = o.w || frW(num, den, s), c = o.c;
    return mq(x + w / 2, y - s * 0.38, num, { s, a: 'middle', c }) + line(x, y, x + w, y, o.bc || c || 'i', { sw: 1.6 }) + mq(x + w / 2, y + s * 0.98, den, { s, a: 'middle', c });
  };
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
  // a sampled curve on the shared grid x = 0, 0.125, …, 5 (41 points)
  const GX = Array.from({ length: 41 }, (_, i) => i * 0.125);
  const gcurve = (M, ys, c, o = {}) => pl(ys.map((v, i) => M(GX[i], v)), c, { sw: o.sw || 2.4, ...o });
  const pts = (M, xs, rs, c = 'a', r = 5) => xs.map((u, i) => C_(...M(u, rs[i]), r, c, 0.9, { sw: 0 })).join('');
  const ftrue = u => 2 * Math.sin(1.5 * u);
  const road = (y, items, cs) => items.map((s, i) => {
    const x = 140 + i * 240;
    return C_(x, y, 26, cs[i], 0.16, { sw: 2.4 }) + t(x, y + 8, String(i + 1), { a: 'middle', s: 22, w: 800, c: cs[i] }) + t(x, y + 62, s, { a: 'middle', s: 17, w: 600 }) +
      (i < items.length - 1 ? arr(x + 32, y, x + 208, y, 'd', { sw: 1.6, h: 9 }) : '');
  }).join('');
  const PL = '#b39dff', C3 = ['b', 'a', PL];

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'Which curve would you trust?', b: 'S0',
    tech: 'Twenty gold points from a wavy trend plus noise. Step 1: a straight blue line through them, missing the wave. Step 2: a rose order-8 polynomial that chases nearly every point, swinging hard at the ends. Caption "which predicts a new point better?"',
    mo: ['Twenty noisy points.', 'A straight line.', 'A curve through almost every point.'],
    vo: "Here are twenty measurements: some smooth trend, plus noise. You want a curve that predicts new measurements. {s1} A straight line is easy, but it clearly misses the wave in the data. {s2} A polynomial of order eight chases nearly every point. It looks wonderful on these twenty, and it swings wildly between and beyond them. Which would you trust with a new point? Neither, it turns out, and the reason is the second half of this video.",
    why: 'Poses underfitting against overfitting before any theory.',
    svg: () => {
      const P = plot(80, 90, 820, 380, [0, 5], [-4, 4], { xl: 'x' });
      return hd('Which curve would you trust?') + P.svg + line(...P.M(0, 0), ...P.M(5, 0), 'k', { sw: 1 }) + pts(P.M, SIM.cold.x, SIM.cold.r, 'a', 6) +
        frag(1, gcurve(P.M, SIM.cold.line, 'b', { sw: 3 })) + frag(2, gcurve(P.M, SIM.cold.p8.map(v => Math.max(-4, Math.min(4, v))), 'r', { sw: 3 })) +
        cap(500, 520, 'which one predicts a new point better?', { a: 'middle', s: 18 });
    } });

  add({ s: 0, ti: 'Title: Just Wiggly Enough', b: 'S0',
    tech: 'Title "Just Wiggly Enough" large; subtitle "Classification, regression and model complexity". Step 1: four numbered stops: 1 classify with bells · 2 regression is least squares · 3 bias against variance · 4 choosing complexity.',
    mo: ['Just Wiggly Enough.', 'Four stops.'],
    vo: "This is about putting estimated distributions to work. {s1} Four stops. Classifying, with one bell curve per class. Regression, and why least squares falls out of a probability model. The tug of war between bias and variance. And finally, practical ways to choose how complex a model should be.",
    why: 'Sets the route.',
    svg: () => t(500, 190, 'Just Wiggly Enough', { a: 'middle', s: 54, w: 800 }) + t(500, 240, 'Classification, regression and model complexity', { a: 'middle', s: 22, c: 'd' }) +
      frag(1, road(340, ['classify with bells', 'least squares', 'bias against variance', 'choosing complexity'], ['c', 'a', 'r', 'g'])) });

  /* ============ S1 · Classification ============ */
  add({ s: 1, ti: 'From densities to decisions', b: 'S1',
    tech: 'Bayes’ rule: P(Cᵢ | x) = p(x | Cᵢ) P(Cᵢ) / Σₖ p(x | Cₖ) P(Cₖ). Step 1: the discriminant gᵢ(x) = log p(x | Cᵢ) + log P(Cᵢ), with "choose the class with the largest gᵢ"; a note "the denominator is the same for every class, so drop it; log keeps the order".',
    mo: ['Posterior of a class.', 'A simpler score.'],
    vo: "Start with classification. Given an input x, Bayes' rule gives the probability of each class: how likely x is under that class, times how common the class is, divided by the same sum for every class. {s1} Since that denominator is shared, and log never changes which is bigger, we can score each class with a discriminant: the log of its density at x, plus the log of its prior. Choose the class with the largest score.",
    why: 'The decision rule the estimates will plug into.',
    svg: () => hd('From densities to decisions') + mq(60, 150, 'P(Cᵢ | x) =', { s: 28 }) + fr(225, 141, 'p(x | Cᵢ) P(Cᵢ)', 'Σₖ p(x | Cₖ) P(Cₖ)', { s: 25 }) +
      cap(60, 230, 'the same denominator for every class') +
      frag(1, box(60, 290, 600, 100, 'g', { fo: 0.08 }) + mq(85, 352, 'gᵢ(x) = log p(x | Cᵢ) + log P(Cᵢ)', { s: 28, c: 'g' }) + t(60, 440, 'choose the class with the largest gᵢ(x)', { s: 20, w: 600 }) + cap(60, 470, 'log keeps the order, so the winner is unchanged')) });

  add({ s: 1, ti: 'One bell per class', b: 'S1',
    tech: 'Three bells along an income axis, one per car type (blue, gold, lilac), of different centres, widths and heights (heights scaled by the class prior). Step 1: the Gaussian discriminant: gᵢ(x) = −(1/2) log 2π − log σᵢ − (x − μᵢ)²/(2σᵢ²) + log P(Cᵢ).',
    mo: ['Income by car type.', 'The score for Gaussian classes.'],
    vo: "An example. A car company sells three models, and pretend the only thing that predicts which one a customer buys is their yearly income. The prior of each class is the share of customers who buy that car. And within each class, assume income follows a bell curve, with its own mean and variance. {s1} Plug the Gaussian into the discriminant, and the score for class i becomes: a constant, minus log sigma i, minus the squared distance from that class's mean scaled by its variance, plus the log prior.",
    why: 'Turns the decision rule into something computable.',
    svg: () => {
      const P = plot(60, 110, 520, 300, [0, 120], [0, 0.05], { xl: 'income (k)', xt: [30, 60, 90] }), CL = [[35, 10, 0.5], [60, 14, 0.3], [90, 12, 0.2]];
      return hd('One bell per class') + P.svg + CL.map(([m, s, p], i) => curve(P.M, u => p * gauss(m, s)(u) * 2.2, 0, 120, C3[i], { sw: 3 }) + t(P.M(m, 0)[0], P.M(m, p * gauss(m, s)(m) * 2.2)[1] - 10, `car ${i + 1} · P = ${p}`, { a: 'middle', s: 14, c: C3[i], w: 700 })).join('') +
        cap(60, 470, 'each curve: how incomes spread among one car’s buyers, scaled by its prior') +
        frag(1, box(600, 150, 380, 220, 's', { fo: 0.05 }) + mq(620, 200, 'gᵢ(x) =', { s: 24 }) + mq(620, 250, '−(1/2) log 2π − log σᵢ', { s: 22 }) + mq(620, 300, '− (x − μᵢ)² / (2σᵢ²)', { s: 22 }) + mq(620, 350, '+ log P(Cᵢ)', { s: 22 }));
    } });

  add({ s: 1, ti: 'Estimate each class from labelled data', b: 'S1',
    tech: 'A labelled sample: dots on an income axis coloured by class (blue, gold, lilac). Indicator rᵢᵗ = 1 if xᵗ is in class i, else 0. Step 1: three estimate formulas, coloured: mᵢ = Σₜ xᵗ rᵢᵗ / Σₜ rᵢᵗ; sᵢ² = Σₜ (xᵗ − mᵢ)² rᵢᵗ / Σₜ rᵢᵗ; P̂(Cᵢ) = Σₜ rᵢᵗ / N. Step 2: caption "plug them in where μᵢ, σᵢ, P(Cᵢ) were".',
    mo: ['Labelled incomes.', 'One mean, spread and share per class.', 'Plug them in.'],
    vo: "In practice we don't know those means, variances, or priors. We have a labelled sample: incomes, each tagged with the car bought. Use an indicator, r, for each class and example: one if example t belongs to class i, and zero otherwise. {s1} Then each class gets the estimates we already know. Its mean is the average income over its own examples. Its variance is the average squared distance from that mean, again over its own examples. And its prior is simply the fraction of the sample in that class. {s2} Plug these in for the true values, and you have a working classifier.",
    why: 'Maximum likelihood estimates, per class.',
    svg: () => {
      const XS = [[22, 28, 31, 35, 38, 41, 44, 30, 47, 33], [48, 55, 59, 62, 66, 71, 57], [80, 86, 93, 99, 104]];
      return hd('Estimate each class from labelled data') + line(60, 150, 940, 150, 'k', { sw: 2 }) +
        XS.map((xs, i) => xs.map(u => C_(60 + u * 7.4, 150 - i * 0 - 0, 7, C3[i], 0.85, { sw: 0 })).join('')).join('') + cap(60, 185, 'incomes (k), coloured by the car bought') +
        mq(560, 120, 'rᵢᵗ = 1 if xᵗ is in class i, else 0', { s: 18, c: 'd' }) +
        frag(1, mq(60, 260, 'mᵢ =', { s: 25 }) + fr(125, 252, 'Σₜ xᵗ rᵢᵗ', 'Σₜ rᵢᵗ', { s: 23 }) + mq(330, 260, 'sᵢ² =', { s: 25 }) + fr(400, 252, 'Σₜ (xᵗ − mᵢ)² rᵢᵗ', 'Σₜ rᵢᵗ', { s: 23 }) + mq(680, 260, 'P̂(Cᵢ) =', { s: 25 }) + fr(790, 252, 'Σₜ rᵢᵗ', 'N', { s: 23 }) +
          cap(125, 320, 'the average over its own examples') + cap(400, 320, 'the spread around its own mean') + cap(790, 320, 'its share')) +
        frag(2, box(60, 380, 880, 80, 'g', { fo: 0.08 }) + t(85, 428, 'plug them in where μᵢ, σᵢ and P(Cᵢ) were: a working classifier', { s: 20, c: 'g', w: 600 }));
    } });

  add({ s: 1, ti: 'Same spread: nearest mean', b: 'S1',
    tech: 'Top plot: two equal-width bells (blue at 30, gold at 50). Bottom plot: their posteriors with equal priors, crossing at 40; a green dashed threshold. Formula: with equal priors and variances, gᵢ(x) = −(x − mᵢ)², "choose the nearest mean"; threshold (m₁ + m₂)/2.',
    mo: ['Two classes, equal spread.', 'Posteriors cross at the midpoint.'],
    vo: "Suppose the priors are equal, and so are the variances. Then the constant, the log sigma, and the log prior are the same for every class, and drop out. What's left is minus the squared distance from each class mean. So you just assign x to the class with the nearest mean. {s1} With two classes the decision threshold is the midpoint between the two means, which is exactly where their posteriors cross.",
    why: 'The simplest case of the Gaussian classifier.',
    svg: () => {
      const A = plot(80, 100, 500, 150, [0, 80], [0, 0.056], { xl: 'x' }), B = plot(80, 320, 500, 160, [0, 80], [0, 1], { xl: 'x', xt: [30, 40, 50] });
      const g1 = gauss(30, 9), g2 = gauss(50, 9), p1 = u => g1(u) / (g1(u) + g2(u));
      return hd('Same spread: nearest mean') + A.svg + curve(A.M, g1, 0, 80, 'b') + curve(A.M, g2, 0, 80, 'a') + t(A.M(30, 0.046)[0], 112, 'C₁', { a: 'middle', s: 16, c: 'b', w: 700 }) + t(A.M(50, 0.046)[0], 112, 'C₂', { a: 'middle', s: 16, c: 'a', w: 700 }) +
        mq(620, 150, 'gᵢ(x) = −(x − mᵢ)²', { s: 26 }) + t(620, 190, 'choose the nearest mean', { s: 19, w: 600 }) +
        frag(1, B.svg + curve(B.M, p1, 0, 80, 'b') + curve(B.M, u => 1 - p1(u), 0, 80, 'a') + vdash(B.M, 40, 0, 1, 'g') + t(B.M(40, 1)[0], 312, 'threshold', { a: 'middle', s: 14, c: 'g', w: 700 }) +
          cap(90, 312, 'posteriors') + mq(620, 380, 'x* = (m₁ + m₂) / 2', { s: 26, c: 'g' }));
    } });

  add({ s: 1, ti: 'Pause: where do you switch?', b: 'S1',
    tech: PAUSE + ' Question card: "Class means 30k and 50k, equal variances, equal priors. Where is the threshold?" Step 1: answer 40k, the midpoint. Then a second line: if C₁ is three times as likely (σ = 10k), x* = (m₁ + m₂)/2 + σ² ln(P₁/P₂)/(m₂ − m₁) = 40 + 100 · ln 3 / 20 ≈ 45.5k; an arrow shows the threshold sliding toward the rarer class’s mean.',
    mo: ['The question; the ring counts down.', 'The answer, and what priors do.'],
    vo: "Two classes, with mean incomes of thirty thousand and fifty thousand, equal variances, and equal priors. Where's the threshold? <gap 4> {s1} Forty thousand, halfway. Now make class one three times as common as class two, with a standard deviation of ten thousand. The threshold slides toward the mean of the rarer class, by sigma squared times the log of the prior ratio, over the gap between the means. Here that's about five and a half thousand, so the switch moves to roughly forty five and a half.",
    why: 'Midpoint rule, and how unequal priors move it.',
    svg: () => hd('Your turn') + pz() + box(100, 100, 800, 110, 'a', { fo: 0.07 }) + t(130, 145, 'Class means 30k and 50k, equal variances, equal priors.', { s: 21, w: 600 }) + t(130, 185, 'Where is the threshold?', { s: 21 }) +
      frag(1, mq(130, 260, 'x* = {g|40k}', { s: 28 }) + cap(300, 260, 'the midpoint') +
        mq(130, 320, 'if P(C₁) = 3 P(C₂), σ = 10k:', { s: 20, c: 'd' }) + mq(130, 365, 'x* = (m₁ + m₂)/2 + σ² ln(P₁/P₂) / (m₂ − m₁) = 40 + 100 · ln 3 / 20 ≈ {g|45.5k}', { s: 21 }) +
        line(200, 450, 800, 450, 'k', { sw: 3 }) + C_(200, 450, 9, 'b', 0.9, { sw: 0 }) + C_(800, 450, 9, 'a', 0.9, { sw: 0 }) + t(200, 480, '30k', { a: 'middle', s: 15, c: 'b' }) + t(800, 480, '50k', { a: 'middle', s: 15, c: 'a' }) +
        line(500, 430, 500, 470, 'd', { sw: 2, dash: 1 }) + arr(505, 420, 655, 420, 'g', { sw: 2.4, h: 9 }) + line(665, 430, 665, 470, 'g', { sw: 3 }) + t(665, 500, '45.5k', { a: 'middle', s: 15, c: 'g', w: 700 }) + cap(820, 420, 'toward the rarer class')) });

  add({ s: 1, ti: 'Different spreads: two thresholds', b: 'S1',
    tech: 'Top: a narrow blue bell (mean 0, σ 1) and a wide gold bell (mean 1, σ 3). Bottom: posteriors with equal priors; the wide class wins on both sides, so the narrow class owns only a middle band; two green thresholds at about −1.74 and 1.49. Caption "the score is quadratic in x: up to two roots".',
    mo: ['A narrow class and a wide one.', 'Two crossing points.'],
    vo: "If the variances differ, the squared terms no longer cancel. The score is quadratic in x, so there can be two thresholds. {s1} Here one class is narrow and the other is wide. Far out on either side, only the wide class could plausibly have produced x, so it wins on both flanks, and the narrow class owns a band in the middle. With these numbers the two crossings are at about minus one point seven and plus one point five.",
    why: 'Shows the quadratic case.',
    svg: () => {
      const A = plot(80, 90, 620, 160, [-8, 9], [0, 0.42], { xl: 'x' }), B = plot(80, 320, 620, 160, [-8, 9], [0, 1], { xl: 'x' });
      const g1 = gauss(0, 1), g2 = gauss(1, 3), p1 = u => g1(u) / (g1(u) + g2(u));
      return hd('Different spreads: two thresholds') + A.svg + curve(A.M, g1, -8, 9, 'b') + curve(A.M, g2, -8, 9, 'a') + cap(740, 140, 'narrow: σ = 1', { c: 'b' }) + cap(740, 165, 'wide: σ = 3', { c: 'a' }) +
        frag(1, B.svg + curve(B.M, p1, -8, 9, 'b') + curve(B.M, u => 1 - p1(u), -8, 9, 'a') + vdash(B.M, -1.74, 0, 1, 'g') + vdash(B.M, 1.49, 0, 1, 'g') +
          t(B.M(-1.74, 0)[0], 505, '≈ −1.74', { a: 'middle', s: 14, c: 'g' }) + t(B.M(1.49, 0)[0], 505, '≈ 1.49', { a: 'middle', s: 14, c: 'g' }) + cap(740, 380, 'quadratic in x:') + cap(740, 402, 'up to two thresholds'));
    } });

  add({ s: 1, ti: 'Check the shape first', b: 'S1',
    tech: 'Left: a bell-shaped histogram with a ✓ "unimodal, symmetric". Right: a two-humped histogram with a ✗; a single fitted bell (rose) sits over the valley; caption "a Gaussian here puts the thresholds in the wrong place". Step 1: two cards: "likelihood-based: estimate each density, then Bayes’ rule" and "discriminant-based: estimate the boundary directly".',
    mo: ['Not every class is a bell.', 'Two ways to classify.'],
    vo: "One caution. All of this assumes each class really is bell-shaped. If it isn't, the thresholds come out wrong. With one-dimensional data, the easiest check is to plot a histogram and look: one hump, roughly symmetric. A class with two humps, fitted with a single bell, puts its mass right in the valley. {s1} This style is called likelihood-based: estimate each density, then apply Bayes' rule. The alternative, discriminant-based methods, skip the densities and estimate the boundary directly.",
    why: 'The assumption behind parametric classification.',
    svg: () => {
      const hist = (x0, H, c) => H.map((h, i) => R_(x0 + i * 32, 330 - h * 16, 28, h * 16, c, 0.25, { rx: 1, sw: 1.2 })).join('');
      return hd('Check the shape first') + hist(80, [1, 3, 6, 10, 12, 10, 6, 3, 1], 'a') + check(250, 130, 'g', 30) + cap(80, 365, 'one hump, symmetric') +
        hist(560, [2, 7, 11, 6, 2, 1, 2, 6, 11, 7, 2], 'a') + PA('M560 320 C 640 300, 660 190, 736 190 S 830 300, 912 320', 'r', { sw: 2.6 }) + cross(900, 130, 'r', 30) + cap(560, 365, 'two humps: one bell sits in the valley') +
        frag(1, box(80, 410, 400, 90, 'c', { fo: 0.06 }) + t(100, 445, 'likelihood-based', { s: 18, c: 'c', w: 700 }) + t(100, 475, 'estimate each density, then Bayes’ rule', { s: 16 }) +
          box(520, 410, 400, 90, 's', { fo: 0.06 }) + t(540, 445, 'discriminant-based', { s: 18, w: 700 }) + t(540, 475, 'estimate the boundary directly', { s: 16 }));
    } });

  /* ============ S2 · Regression ============ */
  add({ s: 2, ti: 'A function plus noise', b: 'S2',
    tech: 'r = f(x) + ε, ε ~ N(0, σ²). A plot: a blue line g(x | θ), gold points scattered around it, and at three x positions a small teal bell standing sideways on the line (the density of r at that x). Step 1: p(r | x) ~ N(g(x | θ), σ²).',
    mo: ['The model.', 'A bell at every x.'],
    vo: "Now regression. The output r is some unknown function of the input, plus random noise. Assume the noise is Gaussian with mean zero and a constant variance sigma squared. Replace the unknown function by our model g, with parameters theta. {s1} Then at every x, the output is drawn from a bell centred on the model's prediction. Picture a small Gaussian standing on the line at each x.",
    why: 'Regression as a probability model.',
    svg: () => {
      const P = plot(80, 120, 560, 340, [0, 10], [0, 10], { xl: 'x' }), g = u => 1.5 + 0.7 * u;
      const XS = [0.8, 1.6, 2.5, 3.3, 4.1, 5.2, 6.0, 6.9, 7.7, 8.6, 9.3], E = [0.9, -0.6, 0.4, -1.1, 0.7, 0.2, -0.8, 1.2, -0.3, 0.6, -0.9];
      const side = u => { const [x, y] = P.M(u, g(u)); return pl(samp(v => [x + 70 * Math.exp(-v * v / 2) * 0.9, y - v * 24], -3, 3, 40), 'c', { sw: 2 }) + line(x, y - 72, x, y + 72, 'c', { sw: 1, op: 0.5 }); };
      return hd('A function plus noise') + mq(660, 150, 'r = f(x) + ε', { s: 28 }) + mq(660, 195, 'ε ~ N(0, σ²)', { s: 24, c: 'd' }) + P.svg + curve(P.M, g, 0, 10, 'b', { sw: 3 }) + t(P.M(9.6, g(9.6))[0] - 10, P.M(9.6, g(9.6))[1] - 14, 'g(x | θ)', { a: 'end', s: 16, c: 'b', w: 700 }) +
        XS.map((u, i) => C_(...P.M(u, g(u) + E[i]), 5, 'a', 0.9, { sw: 0 })).join('') +
        frag(1, [2.5, 5.2, 7.7].map(side).join('') + mq(660, 290, 'p(r | x) ~ N(g(x | θ), σ²)', { s: 23, c: 'c' }) + cap(660, 325, 'a bell centred on the prediction, at every x'));
    } });

  add({ s: 2, ti: 'Maximum likelihood is least squares', b: 'S2',
    tech: 'L(θ | X) = −N log(√(2π) σ) − (1/(2σ²)) Σₜ [rᵗ − g(xᵗ | θ)]². Step 1: the first term and 1/σ² dim out; boxed: minimise E(θ | X) = (1/2) Σₜ [rᵗ − g(xᵗ | θ)]², the sum of squared errors. Step 2: a small plot of residual sticks from points to a line, each stick squared; caption "E = −log l: maximising likelihood is minimising error".',
    mo: ['The log likelihood.', 'Only the squares matter.', 'Squared residuals.'],
    vo: "Write the log likelihood of the training pairs. The part from the input density doesn't involve our model, so drop it. What remains is minus N log of root two pi sigma, minus one over two sigma squared, times the sum of squared differences between each target and the prediction. {s1} The first term doesn't depend on theta, and the factor one over sigma squared doesn't change where the maximum is. So maximising the likelihood is the same as minimising half the sum of squared errors. {s2} That's least squares. Whenever a likelihood is built from exponentials, it's common to minimise an error defined as minus its log instead.",
    why: 'Least squares derived, not assumed.',
    svg: () => {
      const P = plot(560, 300, 380, 180, [0, 10], [0, 10]), g = u => 2 + 0.6 * u, XS = [1, 2.5, 4, 5.5, 7, 8.5], E = [1.4, -1.2, 0.9, -1.6, 1.1, -0.7];
      return hd('Maximum likelihood is least squares') + mq(60, 140, 'L(θ | X) = ', { s: 24 }) + t(190, 140, '−N log(√(2π) σ)', { s: 24, c: 'd' }).replace('<text ', `<text font-family="${MF}" `) + mq(400, 140, '−', { s: 24 }) + fr(430, 132, '1', '2σ²', { s: 22 }) + mq(495, 140, 'Σₜ [rᵗ − g(xᵗ | θ)]²', { s: 24 }) +
        frag(1, box(60, 200, 450, 110, 'g', { fo: 0.08 }) + mq(85, 250, 'minimise  E(θ | X) =', { s: 22 }) + mq(85, 290, '(1/2) Σₜ [rᵗ − g(xᵗ | θ)]²', { s: 24, c: 'g' }) + cap(60, 340, 'the sum of squared errors: least squares')) +
        frag(2, P.svg + curve(P.M, g, 0, 10, 'b') + XS.map((u, i) => { const [x, y] = P.M(u, g(u)), [, y2] = P.M(u, g(u) + E[i]); const s = Math.abs(y2 - y); return R_(x, Math.min(y, y2), s, s, 'r', 0.12, { rx: 0, sw: 1 }) + line(x, y, x, y2, 'r', { sw: 2 }) + C_(x, y2, 5, 'a', 0.9, { sw: 0 }); }).join('') +
          mq(60, 430, 'E = −log l', { s: 24 }) + cap(60, 465, 'maximising likelihood = minimising error'));
    } });

  add({ s: 2, ti: 'A straight line', b: 'S2',
    tech: 'g(xᵗ | w₁, w₀) = w₁xᵗ + w₀. Step 1: the two normal equations: Σₜ rᵗ = N w₀ + w₁ Σₜ xᵗ and Σₜ rᵗxᵗ = w₀ Σₜ xᵗ + w₁ Σₜ (xᵗ)². Step 2: the matrix form A w = y with A = [[N, Σxᵗ], [Σxᵗ, Σ(xᵗ)²]], w = [w₀, w₁], y = [Σrᵗ, Σrᵗxᵗ]; solution w = A⁻¹ y.',
    mo: ['A line.', 'Two equations.', 'In matrix form.'],
    vo: "Take the simplest model, a straight line: w one times x, plus w zero. {s1} Differentiate the squared error with respect to each weight and set it to zero. You get two linear equations in two unknowns. {s2} Stack them as a matrix A times the weight vector w equals a vector y. A holds N and the sums of x and x squared; y holds the sums of r and of r times x. Then w is A inverse times y.",
    why: 'The normal equations for the line.',
    svg: () => {
      const brk = (x, y, h) => PA(`M${x + 8} ${y} H${x} V${y + h} H${x + 8}`, 'i', { sw: 2 });
      const brkR = (x, y, h) => PA(`M${x - 8} ${y} H${x} V${y + h} H${x - 8}`, 'i', { sw: 2 });
      return hd('A straight line') + mq(60, 130, 'g(xᵗ | w₁, w₀) = w₁xᵗ + w₀', { s: 28 }) +
        frag(1, mq(60, 210, 'Σₜ rᵗ = N w₀ + w₁ Σₜ xᵗ', { s: 24 }) + mq(60, 255, 'Σₜ rᵗxᵗ = w₀ Σₜ xᵗ + w₁ Σₜ (xᵗ)²', { s: 24 }) + cap(560, 232, 'two equations, two unknowns')) +
        frag(2, mq(60, 375, 'A =', { s: 24 }) + brk(115, 325, 85) + mq(135, 355, 'N', { s: 21 }) + mq(215, 355, 'Σₜ xᵗ', { s: 21 }) + mq(125, 398, 'Σₜ xᵗ', { s: 21 }) + mq(215, 398, 'Σₜ (xᵗ)²', { s: 21 }) + brkR(315, 325, 85) +
          mq(350, 375, 'w =', { s: 24 }) + brk(405, 325, 85) + mq(420, 355, 'w₀', { s: 21 }) + mq(420, 398, 'w₁', { s: 21 }) + brkR(465, 325, 85) +
          mq(500, 375, 'y =', { s: 24 }) + brk(555, 325, 85) + mq(570, 355, 'Σₜ rᵗ', { s: 21 }) + mq(570, 398, 'Σₜ rᵗxᵗ', { s: 21 }) + brkR(665, 325, 85) +
          box(720, 330, 220, 80, 'g', { fo: 0.08 }) + mq(745, 382, 'w = A⁻¹ y', { s: 26, c: 'g' }));
    } });

  add({ s: 2, ti: 'Polynomials are still linear', b: 'S2',
    tech: 'g(xᵗ | wₖ, …, w₀) = wₖ(xᵗ)ᵏ + ⋯ + w₂(xᵗ)² + w₁xᵗ + w₀; caption "curved in x, but linear in the weights". Step 1: the design matrix D: rows [1, xᵗ, (xᵗ)², …, (xᵗ)ᵏ] for t = 1 … N, and r the column of targets. Step 2: boxed w = (DᵀD)⁻¹ Dᵀ r.',
    mo: ['A polynomial of order k.', 'One row per example.', 'The least squares weights.'],
    vo: "The same trick handles polynomials of any order k. The model is curved in x, but it's still linear in the weights, so the derivatives still give k plus one linear equations in k plus one unknowns. {s1} Build a matrix D with one row per example: one, x, x squared, up to x to the k. Put the targets in a column r. {s2} Then the matrix of sums is D transpose D, the right-hand side is D transpose r, and the least squares weights are the inverse of D transpose D, times D transpose r.",
    why: 'Polynomial regression in matrix form.',
    svg: () => hd('Polynomials are still linear') + mq(60, 130, 'g(xᵗ | wₖ, …, w₀) = wₖ(xᵗ)ᵏ + ⋯ + w₂(xᵗ)² + w₁xᵗ + w₀', { s: 25 }) + cap(60, 165, 'curved in x, but linear in the weights') +
      frag(1, mq(60, 300, 'D =', { s: 24 }) + PA('M118 205 H110 V395 H118', 'i', { sw: 2 }) +
        [['1', 'x¹', '(x¹)²', '⋯', '(x¹)ᵏ'], ['1', 'x²', '(x²)²', '⋯', '(x²)ᵏ'], ['⋮', '⋮', '⋮', '', '⋮'], ['1', 'xᴺ', '(xᴺ)²', '⋯', '(xᴺ)ᵏ']].map((row, i) => row.map((c, j) => mq(140 + j * 70, 235 + i * 46, c, { s: 20, a: 'start' })).join('')).join('') + PA('M478 205 H486 V395 H478', 'i', { sw: 2 }) +
        mq(530, 300, 'r =', { s: 24 }) + PA('M583 205 H575 V395 H583', 'i', { sw: 2 }) + ['r¹', 'r²', '⋮', 'rᴺ'].map((c, i) => mq(600, 235 + i * 46, c, { s: 20 })).join('') + PA('M643 205 H651 V395 H643', 'i', { sw: 2 })) +
      frag(2, box(690, 260, 270, 90, 'g', { fo: 0.08 }) + mq(710, 318, 'w = (DᵀD)⁻¹ Dᵀ r', { s: 25, c: 'g' }) + cap(60, 450, 'one row per example: 1, x, x², …, xᵏ')) });

  add({ s: 2, ti: 'How good is the fit?', b: 'S2',
    tech: 'E_RSE = Σₜ [rᵗ − g(xᵗ | θ)]² / Σₜ (rᵗ − r̄)². Two small plots: left, residual sticks to the flat mean line r̄ (dim); right, shorter sticks to the fitted line (blue). Step 1: R² = 1 − E_RSE; a scale from 0 ("x does not help") to 1 ("x explains it").',
    mo: ['Compare with predicting the mean.', 'R².'],
    vo: "How do you tell whether the fit is any good? Compare it with the laziest predictor: always guess the average r, ignoring x. The relative square error divides the model's squared error by the squared error of that average. Near one, the model is no better than the average. Near zero, x helps a lot. {s1} One minus that ratio is the coefficient of determination, R squared. For a regression to be useful, R squared should be close to one.",
    why: 'A scale-free measure of fit.',
    svg: () => {
      const XS = [1, 2.5, 4, 5.5, 7, 8.5], R = [2.6, 2.8, 5.1, 4.4, 7.1, 7.2], g = u => 1.6 + 0.66 * u, mean = R.reduce((a, b) => a + b) / R.length;
      const pan = (x, f, c, lab) => { const P = plot(x, 250, 360, 180, [0, 10], [0, 10]); return P.svg + curve(P.M, f, 0, 10, c, { sw: 2.6 }) + XS.map((u, i) => { const [a, b] = P.M(u, f(u)), [, d] = P.M(u, R[i]); return line(a, b, a, d, 'r', { sw: 2 }) + C_(a, d, 5, 'a', 0.9, { sw: 0 }); }).join('') + t(x + 180, 240, lab, { a: 'middle', s: 16, c, w: 700 }); };
      return hd('How good is the fit?') + ms(60, 140, ['E', { sub: 'RSE' }, '='], { s: 26 }) + fr(170, 132, 'Σₜ [rᵗ − g(xᵗ | θ)]²', 'Σₜ (rᵗ − r̄)²', { s: 23 }) + cap(450, 120, 'the model’s squared error,') + cap(450, 145, 'over the error of always guessing the mean') +
        pan(80, () => mean, 'd', 'always guess r̄') + pan(540, g, 'b', 'the fitted line') +
        frag(1, ms(80, 500, ['R² = 1 − E', { sub: 'RSE' }], { s: 26, c: 'g' }) + line(420, 492, 900, 492, 'k', { sw: 3 }) + t(420, 522, '0: x does not help', { s: 14, c: 'd' }) + t(900, 522, '1: x explains it', { a: 'end', s: 14, c: 'g' }));
    } });

  /* ============ S3 · Bias against variance ============ */
  add({ s: 3, ti: 'Noise you can never remove', b: 'S3',
    tech: 'E[(r − g(x))² | x] = E[(r − E[r | x])² | x] + (E[r | x] − g(x))², underbraces "noise σ²" (dim) and "squared error" (rose). Step 1: a note under noise: "does not depend on g or the sample: the floor".',
    mo: ['Expected squared error at one x.', 'The floor.'],
    vo: "Now the big question from the start: how complex should the model be? Fix an input x, and look at the expected squared error of a prediction g of x. It splits into two parts, by the same argument as for any estimator. The first is the variance of r around its true mean: the noise, sigma squared. {s1} No model can remove it; it doesn't depend on g or on the data. The second is how far g of x is from the true regression function. That's the part we can fight.",
    why: 'Separates irreducible noise from estimator error.',
    svg: () => hd('Noise you can never remove') + mq(60, 140, 'E[(r − g(x))² | x] =', { s: 28 }) +
      mq(230, 230, 'E[(r − E[r | x])² | x]', { s: 28, a: 'middle' }) + mq(420, 230, '+', { s: 28, a: 'middle' }) + mq(590, 230, '(E[r | x] − g(x))²', { s: 28, a: 'middle' }) +
      PA('M90 252 Q90 264 102 264 H218 Q230 264 230 276 Q230 264 242 264 H358 Q370 264 370 252', 'd', { sw: 2 }) + t(230, 300, 'noise σ²', { a: 'middle', s: 19, c: 'd', w: 700 }) +
      PA('M470 252 Q470 264 482 264 H578 Q590 264 590 276 Q590 264 602 264 H698 Q710 264 710 252', 'r', { sw: 2 }) + t(590, 300, 'squared error', { a: 'middle', s: 19, c: 'r', w: 700 }) +
      frag(1, box(60, 350, 360, 100, 's', { fo: 0.05 }) + t(80, 390, 'does not depend on g or the sample', { s: 17 }) + t(80, 422, 'the floor', { s: 19, c: 'd', w: 700 }) + box(470, 350, 360, 100, 'r', { fo: 0.06 }) + t(490, 390, 'depends on the model and the data', { s: 17 }) + t(490, 422, 'the part we can fight', { s: 19, c: 'r', w: 700 })) });

  add({ s: 3, ti: 'Averaged over training sets', b: 'S3',
    tech: 'E_X[(E[r | x] − g(x))²] = (E[r | x] − E_X[g(x)])² + E_X[(g(x) − E_X[g(x)])²], underbraces bias² (rose) and variance (blue). Step 1: the estimates used in a simulation: ḡ(x) = (1/M) Σᵢ gᵢ(x); bias²(g) = (1/N) Σₜ [ḡ(xᵗ) − f(xᵗ)]²; variance(g) = (1/(NM)) Σₜ Σᵢ [gᵢ(xᵗ) − ḡ(xᵗ)]².',
    mo: ['Bias squared plus variance, again.', 'Estimating them by simulation.'],
    vo: "That second part depends on which training set you happened to get. So average it over all training sets of size N. It splits exactly like the error of an estimator did: the bias squared, how far the average model is from the truth, plus the variance, how much individual models wobble around that average. {s1} In real life we can't compute these, because we don't know the true function. But in a simulation we can: draw many training sets, say M of them, from a known function, fit a model to each, average the fits, and measure both terms.",
    why: 'The bias/variance decomposition for regression, and how to estimate it.',
    svg: () => hd('Averaged over training sets') + ms(60, 140, ['E', { sub: 'X' }, '[(E[r | x] − g(x))²] ='], { s: 26 }) +
      ms(240, 220, ['(E[r | x] − E', { sub: 'X' }, '[g(x)])²'], { s: 26, a: 'middle' }) + mq(445, 220, '+', { s: 26, a: 'middle' }) + ms(660, 220, ['E', { sub: 'X' }, '[(g(x) − E', { sub: 'X' }, '[g(x)])²]'], { s: 26, a: 'middle' }) +
      PA('M90 242 Q90 254 102 254 H228 Q240 254 240 266 Q240 254 252 254 H378 Q390 254 390 242', 'r', { sw: 2 }) + t(240, 290, 'bias²', { a: 'middle', s: 19, c: 'r', w: 700 }) +
      PA('M495 242 Q495 254 507 254 H648 Q660 254 660 266 Q660 254 672 254 H813 Q825 254 825 242', 'b', { sw: 2 }) + t(660, 290, 'variance', { a: 'middle', s: 19, c: 'b', w: 700 }) +
      frag(1, box(60, 330, 880, 170, 's', { fo: 0.04 }) + mq(85, 375, 'ḡ(x) = (1/M) Σᵢ gᵢ(x)', { s: 21 }) + cap(560, 375, 'the average of M fitted models') +
        mq(85, 420, 'bias²(g) = (1/N) Σₜ [ḡ(xᵗ) − f(xᵗ)]²', { s: 21, c: 'r' }) + mq(85, 465, 'variance(g) = (1/(NM)) Σₜ Σᵢ [gᵢ(xᵗ) − ḡ(xᵗ)]²', { s: 21, c: 'b' }) + cap(640, 465, 'only possible when f is known')) });

  add({ s: 3, ti: 'An experiment', b: 'S3',
    tech: 'Three panels, polynomial order 1, 3 and 5. In each: the true f(x) = 2 sin(1.5x) as a gold dashed curve; five fits to five different 20-point noisy samples (faint blue); their average ḡ (bold green). Panels appear one per step. Order 1: fits agree but all miss the wave. Order 3: close to f, little spread. Order 5: the average matches f, the fits fan out at the ends.',
    mo: ['Order 1.', 'Order 3.', 'Order 5.'],
    vo: "Here's that simulation. The true function is two sine of one point five x, with Gaussian noise of variance one, and each training set has twenty points. Fit a straight line to five different samples, and the five lines barely differ: low variance. But all of them miss the wave: high bias. {s1} Order three. The average fit nearly traces the true curve, and the individual fits stay close to it. {s2} Order five. The average is even closer to the truth, but the individual fits now fan out, especially at the edges where data are scarce. Small changes in the sample cause big changes in the fit.",
    why: 'Bias and variance made visible.',
    svg: () => {
      const pan = (x, k) => { const P = plot(x, 140, 270, 300, [0, 5], [-5, 5], { xl: 'x' }); return P.svg + line(...P.M(0, 0), ...P.M(5, 0), 'k', { sw: 1 }) + curve(P.M, ftrue, 0, 5, 'a', { dash: 1, sw: 2.2 }) + SIM.fits[k].fits.map(f => gcurve(P.M, f.map(v => Math.max(-5, Math.min(5, v))), 'b', { op: 0.45, sw: 1.8 })).join('') + gcurve(P.M, SIM.fits[k].avg, 'g', { sw: 3 }) + t(x + 135, 125, `order ${k}`, { a: 'middle', s: 19, w: 700 }); };
      return hd('An experiment') + cap(40, 90, 'f(x) = 2 sin(1.5x) (gold dashed) · five fits to five samples of 20 (blue) · their average (green)') +
        pan(60, 1) + frag(1, pan(370, 3)) + frag(2, pan(680, 5)) + cap(500, 520, 'one simulation', { a: 'middle' });
    } });

  add({ s: 3, ti: 'Pause: which order wins?', b: 'S3',
    tech: PAUSE + ' Question card: "Of orders 1, 3 and 5: which has the smallest bias? the smallest variance? the smallest total error?" Step 1: a grouped bar chart from 100 simulated samples per order (bias² rose, variance blue, total outlined): order 1: 1.66 / 0.28 / 1.94; 2: 1.12 / 0.52 / 1.64; 3: 0.23 / 0.49 / 0.72; 4: 0.13 / 1.02 / 1.15; 5: 0.02 / 3.14 / 3.17. Answers: bias 5, variance 1, error 3 (green ring on order 3).',
    mo: ['The question; the ring counts down.', 'The numbers, from 100 samples each.'],
    vo: "Your turn. Among orders one, three and five, which has the smallest bias, which the smallest variance, and which the smallest total error? <gap 4> {s1} Here are the numbers, averaged over a hundred samples for each order. Order five has the smallest bias, order one the smallest variance, and order three, the compromise, has the smallest total error. As the order rises, bias falls and variance climbs.",
    why: 'The trade-off as numbers.',
    svg: () => {
      const B = SIM.bars, P = plot(120, 250, 640, 230, [0.4, 5.6], [0, 3.4], { xt: [1, 2, 3, 4, 5], xl: 'order' });
      const bars = B.map(([b, v, e], i) => { const k = i + 1, [x0, y0] = P.M(k - 0.32, 0), [x1, yb] = P.M(k, b), [, yv] = P.M(k, v), [, ye] = P.M(k, e); return R_(x0, yb, x1 - x0 - 3, y0 - yb, 'r', 0.35, { rx: 1, sw: 1 }) + R_(x1, yv, x1 - x0 - 3, y0 - yv, 'b', 0.35, { rx: 1, sw: 1 }) + line(x0 - 4, ye, x1 + (x1 - x0), ye, 'i', { sw: 2.5 }) + t(x1 + 2, ye - 8, e.toFixed(2), { a: 'middle', s: 13, c: 'i' }); }).join('');
      return hd('Your turn') + pz() + box(100, 95, 800, 110, 'a', { fo: 0.07 }) + t(130, 138, 'Of orders 1, 3 and 5: which has the smallest bias?', { s: 21, w: 600 }) + t(130, 178, 'The smallest variance? The smallest total error?', { s: 21 }) +
        frag(1, P.svg + bars + C_(P.M(3, 0)[0], P.M(3, 0)[1] + 16, 15, 'g', 0, { sw: 2.6 }) + t(790, 300, 'bias²', { s: 15, c: 'r', w: 700 }) + t(790, 325, 'variance', { s: 15, c: 'b', w: 700 }) + t(790, 350, '— total', { s: 15, w: 700 }) +
          t(790, 400, 'bias: 5 · variance: 1', { s: 15, c: 'g' }) + t(790, 425, 'error: 3', { s: 15, c: 'g', w: 700 }) + cap(790, 460, '100 samples per order'));
    } });

  add({ s: 3, ti: 'Underfitting and overfitting', b: 'S3',
    tech: 'A schematic over model complexity: bias² (rose) falling, variance (blue) rising, their sum (white) a U with its minimum marked green "just enough". Left region shaded "underfitting: the model class cannot hold f"; right region "overfitting: it learns the noise". Step 1: two notes: "the right inductive bias lowers bias" and "more data lowers variance".',
    mo: ['The trade-off.', 'What helps.'],
    vo: "That's the bias variance dilemma, and it isn't special to polynomials. A model too rigid to contain the true function has bias: it underfits. A model so flexible that it also learns the noise has variance: it overfits. The best complexity balances the two. {s1} Two things help. Choosing the right kind of model, with the right assumptions built in, keeps bias low. And more data constrains the variance, since each fit has more points pinning it down. Averaging many flexible, high-variance models is another way to cut variance.",
    why: 'Names the two failure modes and the remedies.',
    svg: () => {
      const P = plot(80, 120, 560, 300, [0, 10], [0, 10], { xl: 'complexity' }), b = u => 8.5 * Math.exp(-u / 2.2) + 0.3, v = u => 0.25 * Math.exp(u / 3), e = u => b(u) + v(u);
      let best = 0; for (let u = 0; u <= 10; u += 0.05) if (e(u) < e(best)) best = u;
      return hd('Underfitting and overfitting') + R_(80, 120, 160, 300, 'r', 0.05, { sw: 0 }) + R_(470, 120, 170, 300, 'b', 0.05, { sw: 0 }) + P.svg +
        curve(P.M, b, 0, 10, 'r') + curve(P.M, v, 0, 10, 'b') + curve(P.M, e, 0, 10, 'i', { sw: 3 }) + C_(...P.M(best, e(best)), 7, 'g', 1, { sw: 0 }) + t(P.M(best, 0)[0], P.M(best, e(best))[1] - 18, 'just enough', { a: 'middle', s: 15, c: 'g', w: 700 }) +
        t(160, 140, 'underfitting', { a: 'middle', s: 15, c: 'r', w: 700 }) + t(555, 140, 'overfitting', { a: 'middle', s: 15, c: 'b', w: 700 }) + t(680, 110, 'bias²', { s: 16, c: 'r', w: 700 }) + t(750, 110, 'variance', { s: 16, c: 'b', w: 700 }) + t(850, 110, 'error', { s: 16, w: 700 }) +
        cap(680, 160, 'underfit: the model class') + cap(680, 182, 'cannot hold the true function') + cap(680, 222, 'overfit: it learns the noise') +
        frag(1, box(670, 255, 300, 145, 'g', { fo: 0.06 }) + t(690, 290, 'the right inductive bias', { s: 16, w: 700 }) + t(690, 313, 'keeps bias low', { s: 15, c: 'r' }) + t(690, 350, 'more data', { s: 16, w: 700 }) + t(690, 373, 'keeps variance low', { s: 15, c: 'b' }));
    } });

  /* ============ S4 · Choosing complexity ============ */
  add({ s: 4, ti: 'Hold some data back', b: 'S4',
    tech: 'A plot of mean squared error against polynomial order 1–8 from one simulation (50 training, 50 validation points): training error (blue, solid) keeps falling; validation error (gold, dashed) drops to order 3 and then flattens. A green ring on the elbow at order 3. A dim horizontal line at 1.0, "noise variance: the floor". Step 1: caption "the elbow: the simplest model that is good enough".',
    mo: ['Training and validation error.', 'The elbow.'],
    vo: "In practice you can't measure bias and variance, because you don't know the true function. But you can measure total error on data the model hasn't seen. Split the data in two. Train models of each complexity on one half, and test them on the other, the validation set. As complexity grows, training error keeps falling. Validation error falls, then stops improving, and with noisy data may even rise again. {s1} The elbow is the complexity to pick, here order three. Notice validation error never reaches zero: it still contains the noise. This is cross-validation.",
    why: 'The practical way to choose complexity.',
    svg: () => {
      const P = plot(80, 110, 600, 330, [0.5, 8.5], [0, 3], { xt: [1, 2, 3, 4, 5, 6, 7, 8], xl: 'order' }), tr = SIM.cv.tr, va = SIM.cv.va;
      const poly = (ys, c, o) => pl(ys.map((v, i) => P.M(i + 1, v)), c, { sw: 3, ...o }) + ys.map((v, i) => C_(...P.M(i + 1, v), 4.5, c, 1, { sw: 0 })).join('');
      return hd('Hold some data back') + P.svg + pl([P.M(0.5, 1), P.M(8.5, 1)], 'd', { sw: 1.4, dash: 1 }) + t(P.M(0.6, 1)[0], P.M(0.6, 1)[1] - 8, 'noise variance: the floor', { s: 13, c: 'd' }) +
        poly(tr, 'b') + poly(va, 'a', { dash: 1 }) + t(720, 170, 'training', { s: 17, c: 'b', w: 700 }) + t(720, 200, 'validation', { s: 17, c: 'a', w: 700 }) + cap(720, 240, '50 + 50 points, one simulation') +
        frag(1, C_(...P.M(3, va[2]), 20, 'g', 0, { sw: 2.6 }) + t(720, 330, 'the elbow: order 3', { s: 18, c: 'g', w: 700 }) + cap(720, 358, 'the simplest model') + cap(720, 380, 'that is good enough'));
    } });

  add({ s: 4, ti: 'Penalise the wiggles', b: 'S4',
    tech: 'E′ = error on data + λ · model complexity. Left: coefficients of least squares fits of order 1 to 4 to one sample of 20 points grow in size: largest |w| 0.08, 0.67, 3.47, 6.05 (bars). Step 1: the ridge form E = Σₜ [rᵗ − g(xᵗ | w)]² + λ Σᵢ wᵢ². Right: order-5 fits on one 20-point sample with λ = 0 (rose, wild), λ = 1 (blue), λ = 1000 (dim, nearly flat). Caption "λ is tuned by cross-validation".',
    mo: ['Big coefficients mean wiggles.', 'Charge for them.'],
    vo: "A second approach is regularization: add a penalty for complexity to the error, weighted by lambda. Why penalise the weights themselves? Watch the coefficients as the polynomial order rises. To bend through the data, the curve needs large weights of opposite signs, and the largest grows from almost nothing to about six. {s1} So charge for them: add lambda times the sum of squared weights. Weights are pulled toward zero, and the fit gets smoother. With no penalty, an order five fit swings. A moderate lambda tames it. A huge lambda flattens it almost completely. Lambda itself is chosen by cross-validation.",
    why: 'Regularization as an explicit penalty.',
    svg: () => {
      const W = [0.08, 0.67, 3.47, 6.05], R = SIM.ridge;
      const P = plot(560, 210, 380, 250, [0, 5], [-4, 4], { xl: 'x' });
      return hd('Penalise the wiggles') + mq(60, 120, 'E′ = error on data + λ · model complexity', { s: 25 }) +
        W.map((w, i) => R_(80 + i * 95, 420 - w * 28, 60, w * 28, 'r', 0.3, { rx: 2 }) + t(110 + i * 95, 412 - w * 28, String(w), { a: 'middle', s: 14, c: 'r' }) + t(110 + i * 95, 445, `order ${i + 1}`, { a: 'middle', s: 14, c: 'd' })).join('') + cap(80, 475, 'largest |wᵢ| of least squares fits, one sample') +
        frag(1, mq(60, 190, 'E = Σₜ [rᵗ − g(xᵗ | w)]² + λ Σᵢ wᵢ²', { s: 23, c: 'g' }) + P.svg + line(...P.M(0, 0), ...P.M(5, 0), 'k', { sw: 1 }) + pts(P.M, SIM.ridgeData.x, SIM.ridgeData.r, 'a', 4) +
          gcurve(P.M, R['0'].curve.map(v => Math.max(-4, Math.min(4, v))), 'r', { sw: 2.4 }) + gcurve(P.M, R['1'].curve, 'b', { sw: 2.8 }) + gcurve(P.M, R['1000'].curve, 'd', { sw: 2.4 }) +
          t(620, 200, 'λ = 0', { s: 15, c: 'r', w: 700 }) + t(710, 200, 'λ = 1', { s: 15, c: 'b', w: 700 }) + t(800, 200, 'λ = 1000', { s: 15, c: 'd', w: 700 }) + cap(560, 505, 'order 5 · λ is tuned by cross-validation'));
    } });

  add({ s: 4, ti: 'Pause: turn the penalty up', b: 'S4',
    tech: PAUSE + ' Question card: "What happens to the fit as λ grows very large? Bias? Variance?" Step 1: answer: the weights are forced to 0, the fit goes flat; variance falls, bias rises; "too small a λ: wiggles · too large: a flat line".',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "What happens as lambda grows very large? What does that do to bias and variance? <gap 4> {s1} Every weight is forced toward zero, so the fit flattens out, whatever the data say. Variance drops, since every sample gives nearly the same flat fit, but bias shoots up, since a flat line can't follow the wave. Too small a lambda and you get the wiggles back. The right value sits in between.",
    why: 'λ as a bias/variance dial.',
    svg: () => hd('Your turn') + pz() + box(100, 100, 800, 110, 'a', { fo: 0.07 }) + t(130, 145, 'What happens to the fit as λ grows very large?', { s: 22, w: 600 }) + t(130, 185, 'Bias? Variance?', { s: 22 }) +
      frag(1, box(100, 250, 800, 200, 'g', { fo: 0.07 }) + t(130, 295, 'the weights are forced to 0: the fit goes flat', { s: 21, w: 600 }) + t(130, 340, 'variance falls', { s: 20, c: 'b', w: 700 }) + t(330, 340, 'bias rises', { s: 20, c: 'r', w: 700 }) +
        t(130, 395, 'λ too small: wiggles   ·   λ too large: a flat line', { s: 18, c: 'd' }) + t(130, 425, 'cross-validation finds the middle', { s: 18, c: 'g' })) });

  add({ s: 4, ti: 'Estimate the optimism', b: 'S4',
    tech: 'test error ≈ training error + optimism. Three cards: AIC / BIC ("estimate the optimism; no validation set; it grows with the number of parameters d (k + 1 for order k) and with σ², and shrinks with N"); SRM ("models nested by complexity: take the simplest that fits well"); MDL ("the shortest description of model plus data"; a string 000…0 vs random noise). Cards appear one per step.',
    mo: ['Training error is too optimistic.', 'AIC and BIC.', 'SRM.', 'MDL.'],
    vo: "Training error is always too optimistic: the model has seen those points. Another family of methods estimates that optimism and adds it on, to predict test error without a validation set. {s1} The Akaike and Bayesian information criteria do this. The optimism grows with the number of parameters, here k plus one, and with the noise variance, and it shrinks as the training set grows. {s2} Structural risk minimisation orders models by complexity, and picks the simplest one that fits well. {s3} And minimum description length asks for the shortest description of the data: a model that fits well lets you send the model instead of the data, but a complicated model is itself long to describe.",
    why: 'The penalty-based selection criteria in one place.',
    svg: () => hd('Estimate the optimism') + mq(60, 125, 'test error ≈ training error + {r|optimism}', { s: 26 }) +
      frag(1, box(40, 180, 300, 300, 'b', { fo: 0.06 }) + t(60, 220, 'AIC · BIC', { s: 21, c: 'b', w: 800 }) + t(60, 258, 'estimate the optimism;', { s: 16 }) + t(60, 282, 'no validation set', { s: 16 }) + t(60, 325, 'grows with d parameters', { s: 16, c: 'r' }) + t(60, 349, '(k + 1 for order k)', { s: 15, c: 'd' }) + t(60, 377, 'and with σ²', { s: 16, c: 'r' }) + t(60, 405, 'shrinks with N', { s: 16, c: 'g' })) +
      frag(2, box(360, 180, 280, 300, 'a', { fo: 0.06 }) + t(380, 220, 'SRM', { s: 21, c: 'a', w: 800 }) + t(380, 258, 'models nested by', { s: 16 }) + t(380, 282, 'complexity', { s: 16 }) +
        [1, 2, 3, 4].map(i => C_(500, 418, 8 + i * 12, 'a', 0.04, { sw: 1.4 })).join('') + t(380, 330, 'take the simplest', { s: 16 }) + t(380, 354, 'that fits well', { s: 16 })) +
      frag(3, box(660, 180, 300, 300, 'v', { fo: 0.06 }) + t(680, 220, 'MDL', { s: 21, c: 'v', w: 800 }) + t(680, 258, 'shortest description of', { s: 16 }) + t(680, 282, 'model + data', { s: 16 }) + t(680, 335, '000000…0  →  “0 × 1000”', { s: 15, m: 1, c: 'g' }) + t(680, 372, '0110100…1  →  itself', { s: 15, m: 1, c: 'r' }) + t(680, 420, 'fit well, stay simple', { s: 16, c: 'd' })) });

  add({ s: 4, ti: 'A prior over models', b: 'S4',
    tech: 'log p(model | data) = log p(data | model) + log p(model) − c, underbraced "fit to the data" and "penalty". Step 1: with Gaussian noise σ² and a prior w ~ N(0, 1/λ): minimise Σₜ [rᵗ − g(xᵗ | w)]² + λσ² Σᵢ wᵢ²; a note "λ scaled by the noise variance". Step 2: a row: Bayes · regularization · SRM · MDL "agree when simpler models get higher prior probability"; and "cross-validation: no prior at all; best when validation data are plentiful".',
    mo: ['Bayes’ rule for models.', 'A Gaussian prior gives the penalty.', 'They all agree.'],
    vo: "The Bayesian view ties these together. Put a prior probability on models, and apply Bayes' rule. In logs, the posterior of a model is the log likelihood of the data, which plays the role of training error, plus the log prior, which plays the role of the penalty. {s1} Take a regression with Gaussian noise and a Gaussian prior on the weights, centred at zero with variance one over lambda. Minus the log posterior is the squared error plus lambda, scaled by the noise variance, times the sum of squared weights. That's exactly the penalty from before. {s2} So when the prior favours simpler models, the Bayesian approach, regularization, structural risk minimisation and minimum description length all agree. Cross-validation is the odd one out: it assumes nothing, and with enough validation data it's the best choice.",
    why: 'Regularization as a prior; how the methods relate.',
    svg: () => hd('A prior over models') + mq(60, 130, 'log p(model | data) = log p(data | model) + log p(model) − c', { s: 24 }) +
      PA('M330 150 Q330 160 340 160 H440 Q450 160 450 170 Q450 160 460 160 H560 Q570 160 570 150', 'c', { sw: 2 }) + t(450, 192, 'fit to the data', { a: 'middle', s: 15, c: 'c', w: 700 }) +
      PA('M600 150 Q600 160 610 160 H655 Q665 160 665 170 Q665 160 675 160 H720 Q730 160 730 150', 'r', { sw: 2 }) + t(665, 192, 'penalty', { a: 'middle', s: 15, c: 'r', w: 700 }) +
      frag(1, mq(60, 260, 'noise N(0, σ²),  prior w ~ N(0, 1/λ):', { s: 20, c: 'd' }) + box(60, 280, 620, 80, 'g', { fo: 0.08 }) + mq(85, 332, 'Σₜ [rᵗ − g(xᵗ | w)]² + {a|λσ²} Σᵢ wᵢ²', { s: 25 }) + cap(700, 315, 'λ, scaled by') + cap(700, 337, 'the noise variance')) +
      frag(2, ['Bayes', 'regularization', 'SRM', 'MDL'].map((s, i) => box(60 + i * 160, 400, 145, 44, 'g', { fo: 0.08 }) + t(132 + i * 160, 428, s, { a: 'middle', s: 16, w: 700 })).join('') + cap(60, 470, 'agree when simpler models get higher prior probability') +
        box(720, 390, 250, 110, 's', { fo: 0.05 }) + t(735, 420, 'cross-validation', { s: 16, w: 700 }) + t(735, 446, 'no prior at all', { s: 15 }) + t(735, 472, 'best with plenty of data', { s: 15, c: 'g' })) });

  add({ s: 4, ti: 'Classification keeps its own score', b: 'S4',
    tech: 'A probability scale from 0 to 1 with the decision boundary at 0.5 (green). True posterior 0.7 (gold) and an estimate of 0.8 (blue): same side, ✓ "no error". Step 1: an estimate of 0.4 (rose) crosses 0.5: ✗ "an error". Caption "with 0/1 loss, error comes only from crossing the boundary: no clean bias + variance split".',
    mo: ['A wrong estimate, no error.', 'Crossing the line.'],
    vo: "One caveat. The tidy split into noise, bias and variance is for squared error, in regression. Classification with zero-one loss works differently. Suppose the true posterior of a class is zero point seven, and your estimate says zero point eight. It's wrong, but you still make the same decision, so it costs nothing. {s1} Only an estimate that falls below one half, onto the other side of the boundary, causes an error. So there's no equally clean decomposition for classification, though several have been proposed.",
    why: 'Limits of the decomposition.',
    svg: () => {
      const sx = u => 120 + u * 760;
      return hd('Classification keeps its own score') + line(sx(0), 260, sx(1), 260, 'k', { sw: 4 }) + [0, 0.5, 1].map(u => t(sx(u), 292, String(u), { a: 'middle', s: 15, c: 'd' })).join('') +
        line(sx(0.5), 220, sx(0.5), 272, 'g', { sw: 3 }) + t(sx(0.5), 210, 'decision boundary', { a: 'middle', s: 15, c: 'g', w: 700 }) +
        C_(sx(0.7), 260, 10, 'a', 0.9, { sw: 0 }) + t(sx(0.7), 335, 'true 0.7', { a: 'middle', s: 16, c: 'a', w: 700 }) + C_(sx(0.8), 260, 10, 'b', 0.9, { sw: 0 }) + t(sx(0.8), 365, 'estimate 0.8', { a: 'middle', s: 16, c: 'b', w: 700 }) + check(sx(0.8), 150, 'g', 26) + t(sx(0.8) + 20, 156, 'same decision: no error', { s: 15, c: 'g' }) +
        frag(1, C_(sx(0.4), 260, 10, 'r', 0.9, { sw: 0 }) + t(sx(0.4), 335, 'estimate 0.4', { a: 'middle', s: 16, c: 'r', w: 700 }) + cross(sx(0.4), 150, 'r', 26) + t(sx(0.4) - 20, 156, 'crossed: an error', { a: 'end', s: 15, c: 'r' }) +
          cap(500, 440, 'with 0/1 loss, only crossing the boundary costs: no clean bias + variance split', { a: 'middle', s: 17 }));
    } });

  /* ============ S5 · Outro ============ */
  add({ s: 5, ti: 'Just wiggly enough', b: 'S5',
    tech: 'The cold-open points return, with three curves: the blue line (underfits), the rose order-8 curve (overfits), and a green order-3 fit, labelled "picked by validation". Step 1: takeaway banner: "fit just enough to capture the function, not the noise".',
    mo: ['The three fits.', 'The takeaway.'],
    vo: "Back to the twenty points. The straight line is too rigid: high bias. The order eight curve learns the noise: high variance. A validation set, or a sensible penalty, lands in between, on a curve with just enough flexibility to follow the wave. Along the way, the same estimates did the work throughout: means and variances per class for classification, and least squares, which is maximum likelihood under Gaussian noise, for regression. {s1} Fit just enough to capture the function, and not the noise.",
    why: 'Answers the cold open.',
    svg: () => {
      const P = plot(80, 90, 820, 340, [0, 5], [-4, 4], { xl: 'x' });
      const c3 = (() => { const x = SIM.cold.x, r = SIM.cold.r; return null; })();
      return hd('Just wiggly enough') + P.svg + line(...P.M(0, 0), ...P.M(5, 0), 'k', { sw: 1 }) + pts(P.M, SIM.cold.x, SIM.cold.r, 'a', 6) +
        gcurve(P.M, SIM.cold.line, 'b', { sw: 2.4, op: 0.7 }) + gcurve(P.M, SIM.cold.p8.map(v => Math.max(-4, Math.min(4, v))), 'r', { sw: 2.4, op: 0.7 }) + gcurve(P.M, SIM.cold.p3.map(v => Math.min(4, v)), 'g', { sw: 3.6 }) +
        t(140, 458, 'order 1: underfits', { s: 15, c: 'b', w: 700 }) + t(400, 458, 'order 8: overfits', { s: 15, c: 'r', w: 700 }) + t(640, 458, 'order 3: picked by validation', { s: 15, c: 'g', w: 700 }) +
        frag(1, box(80, 478, 840, 54, 'g', { fo: 0.08 }) + t(500, 512, 'fit just enough to capture the function, not the noise', { a: 'middle', s: 21, c: 'g', w: 700 }));
    } });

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
