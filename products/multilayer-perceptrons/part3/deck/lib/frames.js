/* Storyboard data for "What the Middle Learns": one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when left out) · b: outline beat ids (OUTLINE.md, part 3)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   The overtraining curves, the digits network, the linear autoencoder and the toy word vectors are computed (data.py, w2v.py); DATA below is generated. The video stands alone. */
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
  const DATA = {"early":{"ep":[100,200,300,400,500,600,700,800,900,1000,1100,1200,1300,1400,1500,1600,1700,1800,1900,2000,2100,2200,2300,2400,2500,2600,2700,2800,2900,3000,3100,3200,3300,3400,3500,3600,3700,3800,3900,4000,4100,4200,4300,4400,4500,4600,4700,4800,4900,5000,5100,5200,5300,5400,5500,5600,5700,5800,5900,6000,6100,6200,6300,6400,6500,6600,6700,6800,6900,7000,7100,7200,7300,7400,7500,7600,7700,7800,7900,8000,8100,8200,8300,8400,8500,8600,8700,8800,8900,9000,9100,9200,9300,9400,9500,9600,9700,9800,9900,10000,10100,10200,10300,10400,10500,10600,10700,10800,10900,11000,11100,11200,11300,11400,11500,11600,11700,11800,11900,12000,12100,12200,12300,12400,12500,12600,12700,12800,12900,13000,13100,13200,13300,13400,13500,13600,13700,13800,13900,14000,14100,14200,14300,14400,14500,14600,14700,14800,14900,15000,15100,15200,15300,15400,15500,15600,15700,15800,15900,16000,16100,16200,16300,16400,16500,16600,16700,16800,16900,17000,17100,17200,17300,17400,17500,17600,17700,17800,17900,18000,18100,18200,18300,18400,18500,18600,18700,18800,18900,19000,19100,19200,19300,19400,19500,19600,19700,19800,19900,20000],"tr":[0.162,0.148,0.105,0.066,0.063,0.063,0.063,0.062,0.062,0.062,0.062,0.061,0.061,0.06,0.06,0.06,0.059,0.059,0.058,0.058,0.058,0.057,0.057,0.057,0.056,0.056,0.055,0.055,0.054,0.053,0.053,0.052,0.052,0.051,0.05,0.05,0.049,0.048,0.048,0.047,0.046,0.046,0.045,0.045,0.044,0.044,0.043,0.043,0.042,0.042,0.041,0.041,0.041,0.04,0.04,0.04,0.039,0.039,0.039,0.038,0.038,0.038,0.037,0.037,0.037,0.036,0.036,0.036,0.035,0.035,0.035,0.034,0.034,0.034,0.033,0.033,0.032,0.032,0.032,0.031,0.031,0.031,0.03,0.03,0.029,0.029,0.029,0.028,0.028,0.028,0.027,0.027,0.026,0.026,0.026,0.025,0.025,0.025,0.024,0.024,0.024,0.023,0.023,0.023,0.022,0.022,0.022,0.021,0.021,0.021,0.021,0.02,0.02,0.02,0.019,0.019,0.019,0.019,0.018,0.018,0.018,0.018,0.017,0.017,0.017,0.017,0.016,0.016,0.016,0.016,0.016,0.015,0.015,0.015,0.015,0.015,0.015,0.014,0.014,0.014,0.014,0.014,0.014,0.013,0.013,0.013,0.013,0.013,0.013,0.012,0.012,0.012,0.012,0.012,0.012,0.012,0.012,0.011,0.011,0.011,0.011,0.011,0.011,0.011,0.011,0.011,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.009,0.009,0.009,0.009,0.009,0.009,0.009,0.009,0.009,0.009,0.009,0.008,0.008,0.008,0.008,0.008,0.008,0.008,0.008,0.008,0.008,0.008,0.008,0.008],"va":[0.373,0.4,0.34,0.233,0.209,0.208,0.209,0.211,0.213,0.216,0.219,0.223,0.227,0.231,0.236,0.24,0.245,0.25,0.255,0.26,0.266,0.272,0.279,0.286,0.294,0.302,0.312,0.322,0.334,0.347,0.361,0.376,0.393,0.412,0.433,0.455,0.479,0.505,0.532,0.561,0.592,0.624,0.657,0.691,0.726,0.761,0.796,0.83,0.864,0.897,0.93,0.961,0.992,1.021,1.049,1.076,1.102,1.127,1.151,1.175,1.198,1.22,1.242,1.263,1.284,1.305,1.326,1.347,1.368,1.389,1.41,1.431,1.452,1.474,1.496,1.518,1.54,1.562,1.585,1.608,1.632,1.655,1.679,1.703,1.727,1.751,1.775,1.8,1.824,1.848,1.873,1.897,1.921,1.945,1.969,1.992,2.015,2.038,2.06,2.082,2.103,2.124,2.144,2.163,2.182,2.2,2.217,2.234,2.25,2.265,2.279,2.294,2.307,2.32,2.333,2.345,2.356,2.368,2.378,2.389,2.399,2.41,2.419,2.429,2.438,2.447,2.456,2.465,2.473,2.481,2.489,2.497,2.505,2.512,2.519,2.526,2.533,2.54,2.547,2.553,2.56,2.566,2.572,2.578,2.584,2.59,2.596,2.602,2.607,2.613,2.619,2.625,2.63,2.636,2.642,2.648,2.654,2.66,2.666,2.672,2.678,2.684,2.69,2.697,2.703,2.709,2.716,2.722,2.729,2.736,2.743,2.75,2.757,2.764,2.771,2.778,2.785,2.793,2.8,2.807,2.815,2.823,2.83,2.838,2.846,2.853,2.861,2.869,2.877,2.885,2.893,2.901,2.909,2.917,2.925,2.933,2.941,2.949,2.957,2.966],"best":600,"xs":[0.281,0.106,0.21,-0.411,0.131,0.481,-0.077,-0.388],"rs":[0.574,0.232,0.561,-0.813,1.141,-0.226,-0.16,-0.35],"fit_best":[-0.531,-0.54,-0.549,-0.558,-0.566,-0.573,-0.579,-0.585,-0.59,-0.594,-0.597,-0.599,-0.6,-0.599,-0.597,-0.594,-0.589,-0.583,-0.575,-0.564,-0.552,-0.538,-0.522,-0.503,-0.482,-0.459,-0.433,-0.404,-0.373,-0.339,-0.302,-0.262,-0.22,-0.176,-0.129,-0.08,-0.029,0.023,0.076,0.13,0.185,0.239,0.292,0.344,0.395,0.443,0.488,0.53,0.568,0.602,0.632,0.656,0.676,0.691,0.701,0.705,0.705,0.699,0.688,0.673,0.653,0.628,0.6,0.567,0.531,0.492,0.45,0.404,0.356,0.306,0.254,0.2,0.144,0.087,0.029,-0.03,-0.09,-0.15,-0.211,-0.272,-0.334],"fit_end":[-2.855,-2.555,-2.253,-1.953,-1.658,-1.372,-1.097,-0.835,-0.589,-0.36,-0.148,0.046,0.221,0.379,0.519,0.644,0.752,0.847,0.927,0.994,1.049,1.091,1.122,1.14,1.145,1.135,1.11,1.065,0.998,0.905,0.778,0.613,0.4,0.13,-0.206,-0.616,-1.107,-1.68,-2.323,-3.0,-3.0,-3.0,-3.0,-3.0,-3.0,-3.0,-2.355,-1.121,-0.1,0.589,0.966,1.118,1.132,1.075,0.988,0.894,0.804,0.722,0.651,0.59,0.537,0.49,0.448,0.411,0.375,0.342,0.309,0.277,0.243,0.21,0.174,0.138,0.099,0.058,0.015,-0.031,-0.079,-0.13,-0.184,-0.241,-0.3],"fit_h2":[-0.594,-0.592,-0.591,-0.59,-0.588,-0.586,-0.584,-0.582,-0.579,-0.577,-0.573,-0.57,-0.566,-0.561,-0.556,-0.55,-0.544,-0.536,-0.528,-0.519,-0.509,-0.498,-0.485,-0.471,-0.456,-0.438,-0.419,-0.398,-0.375,-0.349,-0.321,-0.29,-0.256,-0.219,-0.18,-0.137,-0.091,-0.043,0.009,0.063,0.119,0.177,0.237,0.297,0.357,0.416,0.473,0.527,0.577,0.623,0.663,0.696,0.721,0.739,0.748,0.749,0.741,0.725,0.701,0.67,0.632,0.589,0.541,0.49,0.436,0.38,0.324,0.268,0.213,0.16,0.108,0.058,0.012,-0.032,-0.073,-0.112,-0.147,-0.179,-0.209,-0.236,-0.261],"h2":{"tr":0.061,"va":0.229}},"grid":[-0.5,-0.488,-0.475,-0.462,-0.45,-0.438,-0.425,-0.412,-0.4,-0.388,-0.375,-0.362,-0.35,-0.338,-0.325,-0.312,-0.3,-0.288,-0.275,-0.262,-0.25,-0.238,-0.225,-0.212,-0.2,-0.188,-0.175,-0.162,-0.15,-0.137,-0.125,-0.112,-0.1,-0.087,-0.075,-0.062,-0.05,-0.037,-0.025,-0.012,0.0,0.013,0.025,0.037,0.05,0.062,0.075,0.088,0.1,0.113,0.125,0.138,0.15,0.163,0.175,0.188,0.2,0.213,0.225,0.238,0.25,0.263,0.275,0.288,0.3,0.312,0.325,0.338,0.35,0.363,0.375,0.388,0.4,0.413,0.425,0.438,0.45,0.462,0.475,0.488,0.5],"f":[-0.141,-0.215,-0.287,-0.358,-0.427,-0.494,-0.558,-0.618,-0.675,-0.729,-0.778,-0.823,-0.863,-0.899,-0.929,-0.954,-0.974,-0.988,-0.997,-1.0,-0.997,-0.989,-0.976,-0.957,-0.932,-0.902,-0.867,-0.828,-0.783,-0.735,-0.682,-0.625,-0.565,-0.501,-0.435,-0.366,-0.296,-0.223,-0.149,-0.075,0.0,0.075,0.149,0.223,0.296,0.366,0.435,0.501,0.565,0.625,0.682,0.735,0.783,0.828,0.867,0.902,0.932,0.957,0.976,0.989,0.997,1.0,0.997,0.988,0.974,0.954,0.929,0.899,0.863,0.823,0.778,0.729,0.675,0.618,0.558,0.494,0.427,0.358,0.287,0.215,0.141],"digits":{"acc":0.744,"tracc":0.759,"seed":2,"pts":[[0.382,0.908,5],[0.41,0.903,5],[0.088,0.145,1],[0.154,0.787,3],[0.188,0.759,9],[0.234,0.048,8],[0.054,0.899,3],[0.183,0.36,8],[0.131,0.575,8],[0.988,0.92,0],[0.281,0.803,8],[0.0,0.185,2],[0.673,0.096,7],[0.39,0.023,1],[0.001,0.1,2],[0.98,0.567,0],[0.86,0.915,5],[0.963,0.749,0],[0.24,0.76,9],[0.869,0.733,0],[0.011,0.431,2],[0.518,0.039,7],[0.03,0.925,3],[0.054,0.078,1],[0.005,0.481,2],[0.652,0.182,6],[0.903,0.21,6],[0.0,0.051,2],[0.011,0.252,2],[0.515,0.246,7],[0.052,0.969,3],[0.25,0.147,8],[0.217,0.61,9],[0.948,0.826,0],[0.968,0.175,6],[0.779,0.007,7],[0.651,0.955,5],[0.848,0.004,7],[0.942,0.21,5],[0.117,0.134,1],[0.092,0.876,3],[0.951,0.009,4],[0.059,0.886,3],[0.54,0.726,9],[0.047,0.114,8],[0.445,0.507,9],[0.582,0.986,5],[0.104,0.053,1],[1.0,0.33,6],[0.106,0.901,3],[0.516,0.135,7],[0.258,0.775,9],[0.031,0.781,2],[0.024,0.711,2],[0.503,0.841,5],[0.222,0.959,3],[0.016,0.918,3],[0.233,0.951,9],[0.966,0.02,4],[0.072,0.054,1],[0.053,0.979,3],[0.505,0.032,7],[0.956,0.667,0],[0.102,0.971,3],[0.001,0.148,1],[0.025,0.76,2],[0.451,0.611,9],[0.516,0.046,7],[0.644,0.04,7],[0.526,0.978,5],[0.078,0.123,1],[0.333,0.851,9],[0.088,0.147,8],[0.163,0.496,8],[0.022,0.489,2],[0.931,0.032,4],[0.816,0.962,0],[0.637,0.871,5],[0.07,0.78,9],[0.152,0.942,3],[0.226,0.278,2],[0.031,0.935,3],[0.305,0.243,8],[1.0,0.186,6],[0.728,0.032,4],[0.967,0.701,0],[0.993,0.003,4],[0.983,0.148,0],[0.03,0.104,1],[0.204,0.614,9],[0.778,0.172,4],[0.523,0.049,7],[0.077,0.051,1],[0.026,0.522,2],[0.245,0.138,1],[0.915,0.208,6],[0.946,0.782,0],[0.346,0.906,9],[0.097,0.957,3],[0.144,0.265,8],[0.021,0.963,3],[0.63,0.017,7],[0.717,0.88,5],[0.18,0.09,9],[0.199,0.943,5],[0.161,0.722,3],[0.069,0.957,3],[0.781,0.593,9],[0.69,0.967,5],[0.139,0.075,1],[0.114,0.285,8],[0.258,0.181,9],[0.215,0.531,8],[0.067,0.52,2],[0.915,0.013,4],[0.121,0.973,3],[0.958,0.872,0],[0.829,0.899,5],[0.243,0.086,7],[0.891,0.278,6],[1.0,0.0,4],[0.002,0.413,2],[0.911,0.137,6],[0.002,0.048,1],[0.642,0.854,0],[0.001,0.122,1],[0.27,0.566,8],[0.952,0.53,0],[0.982,0.021,4],[0.042,0.946,3],[0.936,0.017,4],[0.032,0.07,1],[0.0,0.22,2],[0.057,0.063,1],[0.838,0.35,0],[0.884,0.526,6],[0.959,0.891,0],[0.811,0.004,4],[0.251,0.433,8],[0.947,0.785,0],[0.048,0.125,1],[0.821,0.094,7],[1.0,0.0,4],[0.974,0.281,6],[0.818,0.613,6],[0.995,0.002,4],[0.634,0.991,5],[0.11,0.795,3],[0.723,0.929,5],[0.948,0.053,6],[0.364,0.82,9],[0.888,0.847,0],[0.637,0.925,5],[0.873,0.0,4],[0.019,0.457,2],[0.778,0.004,4],[0.105,0.971,3],[0.91,0.686,0],[0.465,0.041,7],[1.0,0.052,6]],"weights":{"d":64,"H":2,"K":10,"n":160},"restarts":[0.621,0.571,0.744,0.642,0.7,0.625,0.637,0.722],"templ":[[[-0.04,0.121,-0.092,-0.04,0.092,-0.463,0.004,-0.006],[0.026,-0.075,0.085,0.079,-0.142,-0.128,0.021,0.047],[0.042,-0.043,0.094,0.127,-0.702,0.11,-0.429,0.037],[-0.329,0.036,0.361,0.076,-0.346,-0.243,0.519,0.31],[0.07,0.095,0.196,-0.196,-0.083,0.195,0.3,0.078],[0.396,0.1,0.195,-0.099,0.384,0.362,0.345,0.306],[0.217,-0.022,-0.033,0.141,-0.363,-0.357,-0.216,0.147],[0.053,-0.062,0.144,-0.109,-0.075,-0.346,-0.137,-1.043]],[[-0.08,-0.009,0.216,0.178,0.299,0.04,0.246,-0.839],[-0.024,0.102,0.089,0.327,0.23,0.04,0.058,-0.183],[-0.039,-0.105,-0.121,-0.371,-0.393,-0.003,0.065,0.21],[-0.213,0.151,-0.176,0.123,-0.214,-0.293,-0.62,-0.402],[-0.07,-0.221,0.202,-0.394,-0.304,-0.398,-0.275,0.092],[-0.537,-0.152,-0.523,-0.683,-0.486,0.319,0.578,0.003],[-0.586,-0.108,0.206,-0.083,0.404,0.058,-0.266,-0.044],[0.024,-0.002,0.17,0.202,-0.042,-0.02,0.162,-0.335]]]},"w2v":{"words":["Paris","French","London","English","Rome","Italian","Madrid","Spanish","Berlin","German"],"P":[[-1.382,-0.355],[1.489,-0.493],[-1.279,0.196],[1.389,0.341],[-1.234,-0.037],[1.121,-0.207],[-1.104,-0.314],[1.122,-0.201],[-1.481,0.482],[1.359,0.588]],"d":50,"H":8,"npairs":9618},"ae":{"cos":[1.0,0.999],"ae":3.359,"pca":3.359,"angle_deg":[0.037,1.815]}};

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'How big, how long', fam: 'ac' },
    { id: 'S2', name: 'The hidden space', fam: 'em' },
    { id: 'S3', name: 'Autoencoders', fam: 'se' },
    { id: 'S4', name: 'Word vectors', fam: 'em' },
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
  const P3 = DATA;
  const EA = P3.early, G3 = P3.grid, DG = P3.digits, W2 = P3.w2v, AE = P3.ae;
  const plane2 = (ox, oy, ux, uy) => { const M = (x, y) => [Math.round((ox + x * ux) * 10) / 10, Math.round((oy - y * uy) * 10) / 10]; M.u = ux; M.ox = ox; M.oy = oy; return M; };
  const fx = (M, xs, ys, c, o = {}) => curve(M, xs.map((x, i) => [x, ys[i]]), c, o);
  const sg = a => 1 / (1 + Math.exp(-a));
  // like fx, but breaks the line where the values were clipped at ±3 (off the chart)
  const fxs = (M, xs, ys, c, o = {}) => { const segs = [[]]; ys.forEach((y, i) => { if (Math.abs(y) >= 2.99) { if (segs[segs.length - 1].length) segs.push([]); } else segs[segs.length - 1].push([xs[i], y]); }); return segs.filter(q => q.length > 1).map(q => curve(M, q, c, o)).join(''); };
  const DC = ['#6aa9ff', '#ffbf5e', '#b39dff', '#5fd3e0', '#ff6b6b', '#5fd99a', '#ff8f3f', '#ebe7e0', '#f28fd0', '#9aa3b5'];
  // the eight noisy points and the true curve, in a frame M
  const eight = (M, o = {}) => (o.truth ? fx(M, G3, P3.f, 'd', { sw: 1.6, dash: 1 }) : '') + EA.xs.map((x, i) => dot(M, [x, EA.rs[i]], 'b', { r: o.r || 6 })).join('');
  // an 8 × 8 weight image: gold positive, blue negative
  const img = (x, y, W, s = 24) => { const mx = Math.max(...W.flat().map(Math.abs)); return W.map((r, i) => r.map((v, j) => `<rect x="${x + j * s}" y="${y + i * s}" width="${s - 1}" height="${s - 1}" fill="${col(v > 0 ? 'a' : 'b')}" fill-opacity="${(0.08 + 0.92 * Math.abs(v) / mx).toFixed(2)}"/>`).join('')).join('') + `<rect x="${x - 2}" y="${y - 2}" width="${8 * s + 3}" height="${8 * s + 3}" fill="none" stroke="${col('s')}" stroke-width="1.5" rx="3"/>`; };
  const SENT = ['Protesters', 'in', 'Paris', 'clash', 'with', 'the', 'French', 'police'];
  const words = (x, y, hi, o = {}) => { let s = '', cx = x; SENT.forEach((w, i) => { const wd = w.length * 10.4 + 22; s += box(cx, y, wd, 38, i === hi ? 'a' : (o.ctx ? 'b' : 's'), { fo: i === hi ? 0.2 : 0.08, rx: 8, l: w, ls: 16, lc: i === hi ? 'a' : 'i' }); s += o.mark ? '' : ''; cx += wd + 8; }); return s; };
  const wordX = (x, i) => { let cx = x; for (let k = 0; k < i; k++) cx += SENT[k].length * 10.4 + 30; return cx + (SENT[i].length * 10.4 + 22) / 2; };

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'Two fits, eight points', b: '3.1',
    tech: 'Plot over x from −0.5 to 0.5: eight blue noisy points from sin 6x (noise s.d. 0.3), the true curve dim dashed. Step 1: green fit of a 2-hidden-unit network, "2 hidden units". Step 2: rose fit of an 8-hidden-unit network after 20,000 epochs, through nearly every point and swinging between them, "8 hidden units, trained long". Step 3: two cards: "error on 300 fresh points": green 0.23 · rose 2.97 (computed).',
    mo: ['Eight noisy points.', 'Two hidden units.', 'Eight hidden units, trained long.', 'Which is better?'],
    vo: "Here are eight noisy points from a smooth curve, and two networks that have learned them. {s1} One has two hidden units. Its fit is smooth, and it misses most of the points by a little. {s2} The other has eight hidden units, trained for twenty thousand passes. It goes through nearly every point, and swings wildly in between. {s3} Which is better? Not the one with the lower training error. On three hundred fresh points, the smooth one's error is zero point two three. The wiggly one's is nearly three.",
    why: 'Opens with overfitting made visible.',
    svg: () => {
      const M = plane2(330, 240, 560, 84);
      let s = hd('Two fits, eight points') + grid(M, -0.5, 0.52, -3.1, 1.7, { nogrid: 1, xl: 'x', yl: 'y' }) + eight(M, { truth: 1 });
      s += frag(1, fx(M, G3, EA.fit_h2, 'g', { sw: 3 }) + t(700, 140, '2 hidden units', { s: 17, c: 'g', w: 700 }));
      s += frag(2, fxs(M, G3, EA.fit_end, 'r', { sw: 3 }) + t(700, 172, '8 hidden units, trained long', { s: 17, c: 'r', w: 700 }));
      return s + frag(3, t(700, 250, 'error on 300 fresh points', { s: 15, c: 'd', w: 700 }) + box(700, 265, 130, 60, 'g', { fo: 0.1, l: '0.23', ls: 24, lm: 1 }) + box(845, 265, 130, 60, 'r', { fo: 0.1, l: '2.97', ls: 24, lm: 1 }));
    } });

  add({ s: 0, ti: 'Title: What the Middle Learns', b: '3.2',
    tech: 'Title "What the Middle Learns", subtitle "Overtraining, hidden representations, autoencoders and word vectors". Step 1: four numbered stops joined by arrows: 1 how big, how long · 2 the hidden space · 3 autoencoders · 4 word vectors.',
    mo: ['What the Middle Learns.', 'Four stops.'],
    vo: "What the Middle Learns. {s1} First, how big a network should be, and how long to train it. Then what the hidden layer actually computes, seen in handwritten digits. Then autoencoders, which learn a hidden layer with no labels at all. And finally, word vectors, which learn what words mean from the company they keep.",
    why: 'Road map.',
    svg: () => t(500, 160, 'What the Middle Learns', { a: 'middle', s: 56, w: 800 }) + t(500, 210, 'Overtraining, hidden representations, autoencoders and word vectors', { a: 'middle', s: 20, c: 'd' }) +
      frag(1, [['how big, how long', 'r'], ['the hidden space', 'v'], ['autoencoders', 'c'], ['word vectors', 'a']].map(([l, c], i) => {
        const x = 140 + i * 240;
        return node(x, 330, 26, c, String(i + 1), { ls: 22 }) + t(x, 392, l, { a: 'middle', s: 16, c: 'i', w: 600 }) + (i < 3 ? arr(x + 32, 330, x + 206, 330, 'k', { sw: 2 }) : '');
      }).join('')) });

  /* ============ S1 · How big, how long ============ */
  add({ s: 1, ti: 'Counting weights', b: '3.3',
    tech: 'Three layer columns: d blue inputs (+1), H violet hidden units (+1), K violet outputs, with "d", "H", "K" under them. Gold mono: H(d + 1) under the first layer, K(H + 1) under the second. Step 1: caption "time per epoch grows with N · H(d + K)". Step 2: green "d and K come with the task; H is the knob", H circled in gold.',
    mo: ['Weights per layer.', 'Time per epoch.', 'H is the knob.'],
    vo: "Start with size. With d inputs, H hidden units and K outputs, the first layer has H times d plus one weights, counting the biases, and the second has K times H plus one. {s1} Every pass touches each weight once per example, so the time per epoch grows with the number of examples, times H, times d plus K. {s2} The task fixes d and K. The number of hidden units, H, is the knob we get to turn.",
    why: 'Sets up model size as the first complexity knob.',
    svg: () => {
      const col3 = (x, n, c, lab) => Array.from({ length: n }, (_, i) => node(x, 130 + i * 60, 16, i ? c : 's', i ? null : '+1', { ls: 11 })).join('') + t(x, 130 + n * 60 + 4, lab, { a: 'middle', s: 22, c, w: 800, m: 1 });
      let s = hd('Counting weights');
      for (let i = 0; i < 5; i++) for (let j = 1; j < 4; j++) s += line(156, 130 + i * 60, 384, 130 + j * 60, 'k', { sw: 1.2 });
      for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) s += line(416, 130 + i * 60, 644, 160 + j * 60, 'k', { sw: 1.2 });
      s += col3(140, 5, 'b', 'd') + col3(400, 4, 'v', 'H') + Array.from({ length: 3 }, (_, j) => node(660, 160 + j * 60, 16, 'v', null)).join('') + t(660, 364, 'K', { a: 'middle', s: 22, c: 'v', w: 800, m: 1 });
      s += fm(270, 470, 'H(d + 1)', { s: 20, c: 'a', a: 'middle' }) + fm(530, 470, 'K(H + 1)', { s: 20, c: 'a', a: 'middle' }) + t(400, 470, '+', { a: 'middle', s: 22, c: 'i' });
      s += frag(1, t(730, 200, 'time per epoch grows with', { s: 16, c: 'd' }) + fm(730, 232, 'N · H(d + K)', { s: 20 }));
      return s + frag(2, `<circle cx="400" cy="${130 + 4 * 60 - 4}" r="22" fill="none" stroke="${col('a')}" stroke-width="2.5"/>` + t(730, 300, 'd and K come with the task;', { s: 18, c: 'g', w: 700 }) + t(730, 328, 'H is the knob', { s: 18, c: 'g', w: 700 }));
    } });

  add({ s: 1, ti: 'Pause: how many weights?', b: '3.4',
    tech: 'Gold card: "64 inputs (an 8 × 8 image), 2 hidden units, 10 outputs. How many weights, biases included?" Ring top right. Small 64–2–10 sketch. Step 1: green mono 2 · 65 + 10 · 3 = 130 + 30 = 160; caption "we will see what its two hidden units learn". ' + PAUSE,
    mo: ['The question.', '160.'],
    vo: "Your turn. Small images of handwritten digits: sixty four pixels in, ten classes out, and just two hidden units. How many weights, counting biases? <gap 4> {s1} A hundred and sixty. The hidden layer has two times sixty five, which is a hundred and thirty. The output layer has ten times three, which is thirty. Remember this network: we'll see what its two hidden units learn.",
    why: 'Pause 1: applies the count to the network used later.',
    svg: () => {
      let s = hd('Your turn') + pz() + box(60, 90, 800, 96, 'a', { fo: 0.07 }) + t(84, 130, '64 inputs (an 8 × 8 image), 2 hidden units, 10 outputs.', { s: 20, w: 700 }) + t(84, 164, 'How many weights, biases included?', { s: 20, w: 700 });
      for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) s += `<rect x="${90 + j * 16}" y="${240 + i * 16}" width="14" height="14" rx="2" fill="${col('b')}" fill-opacity="${(0.15 + 0.6 * ((i * 7 + j * 3) % 5) / 5).toFixed(2)}"/>`;
      s += [300, 360].map(y => line(230, 300, 380, y, 'k', { sw: 1.4 })).join('') + [300, 360].map(y => node(400, y, 18, 'v', null)).join('');
      for (let k = 0; k < 10; k++) s += line(418, 330, 560, 230 + k * 22, 'k', { sw: 1 }) + node(570, 230 + k * 22, 8, 'v', null);
      s += cap(154, 395, '64', { a: 'middle' }) + cap(400, 395, '2', { a: 'middle' }) + cap(570, 465, '10', { a: 'middle' });
      return s + frag(1, fm(640, 300, '2 · 65 + 10 · 3', { s: 22, c: 'g' }) + fm(640, 340, '= 130 + 30 = 160', { s: 22, c: 'g' }) + cap(640, 380, 'we will see what its two hidden units learn'));
    } });

  add({ s: 1, ti: 'Too many units', b: '3.5',
    tech: 'Two plots of the eight points with the true curve dashed. Left: green fit of 2 hidden units. Right: rose fit of 8 hidden units, trained long. Step 1: green card under the left: "training 0.061 · validation 0.229" and "a little bias, stable". Step 2: rose card under the right: "training 0.008 · validation 2.97" and "variance: it follows the noise". Step 3: bottom line "choose H by the validation error".',
    mo: ['Two units and eight.', 'Two: bias.', 'Eight: variance.', 'Choose H on validation data.'],
    vo: "More hidden units means more parameters, and the usual trade-off between bias and variance applies. {s1} With two units, the model is simple: training error zero point zero six one, validation error zero point two three. It's a little biased, but stable. {s2} With eight units, the training error drops to zero point zero zero eight, and the validation error jumps to nearly three. That's variance: the fit follows the noise. {s3} So the number of hidden units is chosen like any model complexity: by the error on validation data.",
    why: 'Bias and variance in network size.',
    svg: () => {
      const L = plane2(255, 230, 400, 58), R = plane2(745, 230, 400, 58);
      let s = hd('Too many units') + grid(L, -0.5, 0.52, -3.1, 1.7, { nogrid: 1 }) + eight(L, { truth: 1, r: 5 }) + fx(L, G3, EA.fit_h2, 'g', { sw: 3 }) + t(60, 112, '2 hidden units', { s: 16, c: 'g', w: 700 }) +
        grid(R, -0.5, 0.52, -3.1, 1.7, { nogrid: 1 }) + eight(R, { truth: 1, r: 5 }) + fxs(R, G3, EA.fit_end, 'r', { sw: 3 }) + t(550, 112, '8 hidden units, trained long', { s: 16, c: 'r', w: 700 });
      s += frag(1, card(60, 420, 390, 76, 'a little bias, stable', ['training 0.061 · validation 0.229'], 'g', { sans: 1, bs: 15 }));
      s += frag(2, card(550, 420, 390, 76, 'variance: it follows the noise', ['training 0.008 · validation 2.97'], 'r', { sans: 1, bs: 15 }));
      return s + frag(3, t(500, 530, 'choose H by the validation error', { a: 'middle', s: 20, c: 'i', w: 700 }));
    } });

  add({ s: 1, ti: 'Training too long', b: '3.6',
    tech: 'Axes: epoch 0 to 20,000 across (ticks 5,000 to 20,000), mean squared error 0 to 3 up. Blue training error of the 8-unit network every 100 epochs, falling from 0.16 to 0.008 (computed; batch gradient descent with momentum 0.9). Step 1: gold validation error on 300 fresh points, first falling. Step 2: green dashed line and dot at epoch 600, "lowest: 0.21 at epoch 600". Step 3: the rest of the validation curve climbing to 2.97; rose "after 600: learning the noise".',
    mo: ['Training error, still falling.', 'Validation error, falling at first.', 'Its lowest point.', 'Then it climbs.'],
    vo: "Complexity also grows with training time. Here's the eight-unit network's training error every hundred passes. It just keeps falling, from zero point one six to zero point zero zero eight. {s1} Now the validation error. It falls too, at first, {s2} reaching its lowest, zero point two one, at pass six hundred. {s3} After that it climbs, and by twenty thousand passes it's nearly three. The network kept learning, but after six hundred passes, what it learned was the noise.",
    why: 'Overtraining, with real curves.',
    svg: () => {
      const M = plane2(90, 470, 0.026, 108), ep = EA.ep, k = ep.indexOf(1000);
      let s = hd('Training too long') + grid(M, 0, 20300, 0, 3.15, { nogrid: 1 }) + [5000, 10000, 15000, 20000].map(x => t(M(x, 0)[0], 492, x.toLocaleString('en'), { a: 'middle', s: 12, c: 'd' })).join('') +
        [1, 2, 3].map(y => t(M(0, y)[0] - 8, M(0, y)[1] + 4, String(y), { a: 'end', s: 12, c: 'd' }) + line(M(0, y)[0], M(0, y)[1], M(20000, y)[0], M(0, y)[1], '#262b34', { sw: 1 })).join('') +
        cap(M(10000, 0)[0], 522, 'epoch', { a: 'middle' }) + t(100, 108, 'mean squared error', { s: 13, c: 'd' });
      s += fx(M, ep, EA.tr, 'b', { sw: 2.5 }) + t(650, 150, 'training', { s: 17, c: 'b', w: 700 });
      s += frag(1, fx(M, ep.slice(0, k), EA.va.slice(0, k), 'a', { sw: 2.5 }) + t(650, 182, 'validation: 300 fresh points', { s: 17, c: 'a', w: 700 }));
      s += frag(2, line(M(600, 0)[0], M(0, 0)[1], M(600, 0)[0], 130, 'g', { dash: 1, sw: 1.5 }) + `<circle cx="${M(600, 0.208)[0]}" cy="${M(600, 0.208)[1]}" r="6" fill="${col('g')}"/>` + t(M(600, 0)[0] + 12, 140, 'lowest: 0.21 at epoch 600', { s: 15, c: 'g', w: 700 }));
      return s + frag(3, fx(M, ep.slice(k - 1), EA.va.slice(k - 1), 'a', { sw: 2.5 }) + t(650, 260, 'after 600: learning the noise', { s: 17, c: 'r', w: 700 }) +
        cap(650, 288, 'validation 2.97 at 20,000') + cap(650, 312, '8 hidden units, batch updates with momentum'));
    } });

  add({ s: 1, ti: 'Stop early', b: '3.7',
    tech: 'Left plot: the eight points, green fit at epoch 600, rose fit at epoch 20,000, labels. Step 1: right card "why time adds complexity": small weights: sigmoids near linear, a simpler model · training grows the weights: more of them matter. Step 2: green card "early stopping": keep the weights where validation error is lowest · choose H the same way. Step 3: gold card "random starts": each lands in its own minimum · train several; average, or keep the best on validation.',
    mo: ['At epoch 600 and at the end.', 'Why time adds complexity.', 'Early stopping.', 'Several random starts.'],
    vo: "Here's the same network at pass six hundred, and at the end. {s1} Why does training longer add complexity? With small weights, a sigmoid works near its linear middle, so the network behaves like a simpler model. As training goes on, the weights grow, and more of them start to matter. The number of effective parameters grows with time. {s2} So stop early: keep the weights from the pass where the validation error was lowest. And choose the number of hidden units the same way. {s3} Finally, since each random start lands in its own minimum, train several, and average them, or keep the best on validation.",
    why: 'The remedy, and why it works.',
    svg: () => {
      const M = plane2(250, 290, 400, 62);
      let s = hd('Stop early') + grid(M, -0.5, 0.52, -3.1, 1.7, { nogrid: 1, xl: 'x' }) + eight(M, { truth: 1, r: 5 }) + fx(M, G3, EA.fit_best, 'g', { sw: 3 }) + fxs(M, G3, EA.fit_end, 'r', { sw: 2.5, op: 0.8 }) +
        t(60, 112, 'epoch 600', { s: 16, c: 'g', w: 700 }) + t(170, 112, 'epoch 20,000', { s: 16, c: 'r', w: 700 });
      s += frag(1, card(500, 100, 470, 104, 'why time adds complexity', ['small weights: sigmoids near linear, a simpler model', 'training grows the weights: more of them matter'], 'd', { sans: 1, bs: 15, lh: 24, tc: 'i' }));
      s += frag(2, card(500, 222, 470, 104, 'early stopping', ['keep the weights where validation error is lowest', 'choose H the same way'], 'g', { sans: 1, bs: 15, lh: 24 }));
      return s + frag(3, card(500, 344, 470, 104, 'random starts', ['each lands in its own minimum', 'train several; average, or keep the best'], 'a', { sans: 1, bs: 15, lh: 24 }));
    } });

  /* ============ S2 · The hidden space ============ */
  add({ s: 2, ti: 'Learned basis functions', b: '3.8',
    tech: 'Top: mono y = Σ_h v_h φ(x | w_h) + v₀. Step 1: left plot "fixed bases": 1, x, x², x³ on [−1, 1] in dim colours; caption "chosen before seeing the data". Step 2: right plot "learned bases": four sigmoids with different centres and slopes (cyan); caption "position and steepness tuned by backpropagation".',
    mo: ['A sum of basis functions.', 'Fixed bases.', 'Learned bases.'],
    vo: "Now, what does the hidden layer compute? Write the output as a sum: v h, times phi of x, plus a bias, where phi is a hidden unit with weights w h. {s1} That's a linear model on top of basis functions. Many methods use fixed bases, like powers of x, chosen before seeing any data. {s2} A network learns its bases. Each hidden unit's position and steepness are tuned to the data, by the same backpropagation that sets the output weights.",
    why: 'Frames the hidden layer as learned features.',
    svg: () => {
      const xs = Array.from({ length: 81 }, (_, i) => -1 + i / 40), L = plane2(250, 340, 180, 120), R = plane2(750, 340, 180, 120);
      let s = hd('Learned basis functions') + t(500, 120, 'y = Σ_h v_h φ(x | w_h) + v_0', { s: 24, a: 'middle', w: 600 });
      s += frag(1, grid(L, -1, 1, -1.1, 1.2, { nogrid: 1, xl: 'x' }) + [[x => 1, 'p'], [x => x, 's'], [x => x * x, 'd'], [x => x * x * x, 'l']].map(([f, c]) => fx(L, xs, xs.map(f), c, { sw: 2.3 })).join('') +
        t(250, 185, 'fixed bases: 1, x, x², x³', { a: 'middle', s: 16, c: 'i', w: 700 }) + cap(250, 500, 'chosen before seeing the data', { a: 'middle' }));
      return s + frag(2, grid(R, -1, 1, -1.1, 1.2, { nogrid: 1, xl: 'x' }) + [[-0.6, 8], [-0.1, 3], [0.3, 15], [0.7, -6]].map(([c0, a]) => fx(R, xs, xs.map(x => sg(a * (x - c0))), 'c', { sw: 2.3 })).join('') +
        t(750, 185, 'learned bases: sigmoids', { a: 'middle', s: 16, c: 'c', w: 700 }) + cap(750, 500, 'position and steepness tuned by backpropagation', { a: 'middle' }));
    } });

  add({ s: 2, ti: 'Making similar inputs similar', b: '3.9',
    tech: 'Left unit square (inputs, exclusive or): green filled (0,1), (1,0); open (0,0), (1,1); rose double arrow between (0,0) and (1,1) "far apart, same answer"; dim double arrow between (0,0) and (0,1) "close, different answers". Step 1: right square (hidden values): (0,0) and (1,1) land on one point; green "same spot". Step 2: bottom line "an embedding: a space where nearby means similar, for this task".',
    mo: ['In the inputs, similarity fails.', 'In hidden space, it holds.', 'An embedding.'],
    vo: "Every learner assumes that similar inputs have similar outputs. In the raw inputs, that can fail. In exclusive or, zero, zero and one, one are as far apart as they can be, yet they have the same answer, while zero, zero and zero, one are neighbours with different answers. {s1} The hidden layer moves them. In hidden space, zero, zero and one, one land on the same spot, and the assumption holds again. {s2} That's the general job of a hidden layer: an embedding, a new space where nearby means similar for the task at hand, so that a simple output layer has an easy time.",
    why: 'Generalises the exclusive-or picture into the idea of an embedding.',
    svg: () => {
      const L = plane(130, 430, 230), R = plane(630, 430, 230);
      const pt = (M, p, c) => c ? dot(M, p, 'g', { r: 10 }) : `<circle cx="${M(...p)[0]}" cy="${M(...p)[1]}" r="10" fill="#15171c" stroke="${col('p')}" stroke-width="2.5"/>`;
      let s = hd('Making similar inputs similar') + grid(L, -0.15, 1.3, -0.15, 1.3, { nogrid: 1, xl: 'x₁', yl: 'x₂' }) + [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]].map(([a, b, c]) => pt(L, [a, b], c)).join('') +
        arr(...L(0.06, 0.06), ...L(0.94, 0.94), 'r', { sw: 2 }) + arr(...L(0.94, 0.94), ...L(0.06, 0.06), 'r', { sw: 2 }) + t(L(0.55, 0.45)[0] + 6, L(0.55, 0.45)[1] + 12, 'far apart, same answer', { s: 14, c: 'r' }) +
        line(...L(-0.06, 0.1), ...L(-0.06, 0.9), 'd', { sw: 1.6, dash: 1 }) + t(L(-0.1, 0.5)[0], L(-0.1, 0.5)[1], 'close,', { a: 'end', s: 13, c: 'd' }) + t(L(-0.1, 0.5)[0], L(-0.1, 0.5)[1] + 18, 'different', { a: 'end', s: 13, c: 'd' }) +
        cap(L(0.5, 0)[0], 120, 'inputs', { a: 'middle', s: 16 });
      s += frag(1, arr(430, 300, 560, 300, 'v', { sw: 3 }) + grid(R, -0.15, 1.3, -0.15, 1.3, { nogrid: 1, xl: 'z₁', yl: 'z₂' }) + pt(R, [0, 1], 1) + pt(R, [1, 0], 1) + pt(R, [0, 0], 0) +
        t(R(0, 0)[0] + 18, R(0, 0)[1] - 14, '(0,0) and (1,1): same spot', { s: 14, c: 'g', w: 700 }) + cap(R(0.5, 0)[0], 120, 'hidden values', { a: 'middle', s: 16 }));
      return s + frag(2, t(500, 520, 'an embedding: a space where nearby means similar, for this task', { a: 'middle', s: 19, c: 'g', w: 700 }));
    } });

  add({ s: 2, ti: 'Digits in two hidden units', b: '3.10',
    tech: 'Square plot of the two hidden values (0 to 1 on each axis): 160 held-out digit images from the 64–2–10 network (computed), each drawn as its numeral in one of ten colours. Step 1: dashed grey rings around three class regions (0, 1, 6 say), caption "each class gathers in its own region". Step 2: right cards: green "74% of held-out images right, with 2 hidden units" · gold "57% to 74% over eight random starts".',
    mo: ['Held-out digits in hidden space.', 'Classes gather.', 'How well it does.'],
    vo: "Let's see it on real data: eight-by-eight images of handwritten digits, sixty four inputs, through just two hidden units, to ten outputs. Here's where held-out images land in the two-dimensional hidden space, each drawn as its digit. {s1} Digits of the same class gather in their own regions, because that's what makes the output layer's job possible. {s2} With only two hidden units, it gets seventy four percent of held-out images right. And random starts matter: over eight of them, the score ranged from fifty seven to seventy four percent. Same data, same network, a different minimum each time.",
    why: 'A real learned embedding, honestly scored.',
    svg: () => {
      const M = plane(110, 500, 390);
      let s = hd('Digits in two hidden units') + box(M(0, 1)[0], M(0, 1)[1], 390, 390, 'k', { fo: 0.02, rx: 4 }) + t(M(0.5, 0)[0], 525, 'z₁', { a: 'middle', s: 15, c: 'd' }) + t(72, M(0, 0.5)[1], 'z₂', { a: 'middle', s: 15, c: 'd' }) +
        DG.pts.map(([a, b, k]) => t(...M(a, b).map((v, i) => i ? v + 5 : v), String(k), { a: 'middle', s: 14, c: DC[k], w: 800 })).join('');
      const cen = k => { const P = DG.pts.filter(p => p[2] === k); return [P.reduce((u, p) => u + p[0], 0) / P.length, P.reduce((u, p) => u + p[1], 0) / P.length]; };
      s += frag(1, [0, 1, 6].map(k => { const [x, y] = M(...cen(k)); return `<circle cx="${x}" cy="${y}" r="44" fill="none" stroke="${DC[k]}" stroke-width="2" stroke-dasharray="5 5"/>`; }).join('') + cap(560, 140, 'each class gathers in its own region'));
      return s + frag(2, card(560, 190, 410, 84, 'held-out images', ['74% right, with 2 hidden units'], 'g', { sans: 1, bs: 16 }) + card(560, 292, 410, 84, 'eight random starts', ['57% to 74%: a different minimum each time'], 'a', { sans: 1, bs: 16 }) +
        cap(560, 410, '64 inputs → 2 sigmoid units → 10 softmax outputs') + cap(560, 434, 'trained on 1,200 images; tested on 597 others'));
    } });

  add({ s: 2, ti: 'A hidden unit is a template', b: '3.11',
    tech: 'Two 8 × 8 weight images, one per hidden unit of the digits network (computed): gold for positive weights, blue for negative, opacity by size; labels "hidden unit 1", "hidden unit 2". Step 1: right, mono z = sigmoid(wᵀx + w₀) and "largest when the input\'s bright pixels fall on the gold and avoid the blue"; green "a hidden unit is a template". Step 2: caption "nobody drew these: backpropagation shaped them to separate the classes".',
    mo: ['The weights as images.', 'A template.', 'Shaped by training.'],
    vo: "What does one hidden unit look for? Draw its sixty four incoming weights as an eight-by-eight image: gold for positive, blue for negative. {s1} The unit computes the dot product of this image with the input. It's largest when the input's bright pixels fall on the gold and avoid the blue. So a hidden unit is a template, and its value says how well the input matches it. {s2} Nobody drew these templates. Backpropagation shaped them, because they help separate the classes.",
    why: 'Makes the hidden unit\'s weights visible.',
    svg: () => {
      let s = hd('A hidden unit is a template') + img(70, 140, DG.templ[0], 26) + img(310, 140, DG.templ[1], 26) + t(174, 128, 'hidden unit 1', { a: 'middle', s: 15, c: 'v', w: 700 }) + t(414, 128, 'hidden unit 2', { a: 'middle', s: 15, c: 'v', w: 700 }) +
        `<rect x="70" y="372" width="16" height="16" fill="${col('a')}"/>` + cap(94, 385, 'positive') + `<rect x="180" y="372" width="16" height="16" fill="${col('b')}"/>` + cap(204, 385, 'negative');
      s += frag(1, fm(580, 170, 'z = sigmoid(wᵀx + w_0)', { s: 20, c: 'c' }) + t(580, 215, 'largest when the input\'s bright pixels', { s: 16 }) + t(580, 239, 'fall on the gold and avoid the blue', { s: 16 }) +
        t(580, 290, 'a hidden unit is a template', { s: 20, c: 'g', w: 700 }));
      return s + frag(2, t(580, 345, 'nobody drew these:', { s: 16, c: 'd' }) + t(580, 369, 'backpropagation shaped them', { s: 16, c: 'd' }) + t(580, 393, 'to separate the classes', { s: 16, c: 'd' }));
    } });

  add({ s: 2, ti: 'Reusing the hidden layer', b: '3.12',
    tech: 'Two rows. Step 1, "transfer": a violet network box trained on "a big task, many labels"; its hidden layer (cyan) is copied (dashed arrow) into a second network for "a related task, few labels", where only a new gold output layer is trained. Step 2, "semisupervised": "lots of unlabelled data" → learn the hidden layer; "a few labels" → train the outputs. Step 3: rose question "how do you train a hidden layer without labels?"',
    mo: ['The hidden layer as a reusable part.', 'Transfer learning.', 'Semisupervised learning.', 'Without labels?'],
    vo: "Since the hidden layer is a learned representation, it can be reused. {s1} In transfer learning, train a network on a big task with plenty of labels, keep its hidden layer, and train only a new output layer for a related task that has few labels. {s2} In semisupervised learning, learn the hidden layer from lots of unlabelled data, then use the few labels you have to train the outputs. {s3} Which raises the question: how do you train a hidden layer without labels?",
    why: 'Motivates learning representations without labels.',
    svg: () => {
      const net = (x, y, oc, lab) => box(x, y, 70, 80, 'b', { fo: 0.1, l: 'in', ls: 14 }) + box(x + 90, y, 70, 80, 'c', { fo: 0.16, l: 'hidden', ls: 13 }) + box(x + 180, y, 70, 80, oc, { fo: 0.12, l: 'out', ls: 14 }) +
        arr(x + 72, y + 40, x + 88, y + 40, 'd', { sw: 2, h: 7 }) + arr(x + 162, y + 40, x + 178, y + 40, 'd', { sw: 2, h: 7 }) + cap(x + 125, y + 104, lab, { a: 'middle' });
      let s = hd('Reusing the hidden layer');
      s += frag(1, t(40, 115, 'transfer', { s: 18, c: 'v', w: 700 }) + net(60, 135, 'v', 'a big task, many labels') + arr(345, 175, 560, 175, 'c', { sw: 2.5, dash: 1 }) + t(452, 162, 'keep the hidden layer', { a: 'middle', s: 14, c: 'c' }) +
        net(600, 135, 'a', 'a related task, few labels') + t(865, 180, 'train only this', { s: 14, c: 'a' }));
      s += frag(2, t(40, 300, 'semisupervised', { s: 18, c: 'g', w: 700 }) + box(60, 320, 250, 44, 'd', { fo: 0.06, l: 'lots of unlabelled data', ls: 15, lc: 'i' }) + arr(312, 342, 440, 342, 'c', { sw: 2.5 }) + box(445, 320, 200, 44, 'c', { fo: 0.14, l: 'learn the hidden layer', ls: 15 }) +
        box(60, 384, 250, 44, 'g', { fo: 0.06, l: 'a few labels', ls: 15 }) + arr(312, 406, 440, 406, 'a', { sw: 2.5 }) + box(445, 384, 200, 44, 'a', { fo: 0.14, l: 'train the outputs', ls: 15 }));
      return s + frag(3, t(500, 500, 'how do you train a hidden layer without labels?', { a: 'middle', s: 21, c: 'r', w: 700 }));
    } });

  /* ============ S3 · Autoencoders ============ */
  add({ s: 3, ti: 'The autoencoder', b: '3.13',
    tech: 'A bow-tie network: a wide blue input column x (d units), narrowing through a violet encoder to a cyan code z (H < d units), widening through a violet decoder to a wide blue output x̂ (d units). Labels "encoder", "code", "decoder". Step 1: "H < d: a bottleneck" with the code ringed. Step 2: mono E = Σ_t ‖xᵗ − x̂ᵗ‖² (rose), green "the input is its own target: no labels".',
    mo: ['Output equals input.', 'A bottleneck.', 'Reconstruction error, no labels.'],
    vo: "One answer: make the input its own target. An autoencoder has as many outputs as inputs, and it's trained to reproduce its input. {s1} The catch is the middle: fewer hidden units than inputs. The first half, the encoder, has to squeeze each input into a short code, and the second half, the decoder, has to rebuild the input from that code. {s2} Training minimises the reconstruction error, and no labels are needed. The code in the middle is the learned representation.",
    why: 'The autoencoder as label-free representation learning.',
    svg: () => {
      const col_ = (x, n, c, y0 = 280) => Array.from({ length: n }, (_, i) => node(x, y0 + (i - (n - 1) / 2) * 44, 15, c, null)).join('');
      let s = hd('The autoencoder');
      const L = 7, C = 2, X1 = 170, X2 = 500, X3 = 830, ys = n => Array.from({ length: n }, (_, i) => 280 + (i - (n - 1) / 2) * 44);
      ys(L).forEach(a => ys(C).forEach(b => { s += line(X1 + 15, a, X2 - 15, b, 'k', { sw: 1.1 }) + line(X2 + 15, b, X3 - 15, a, 'k', { sw: 1.1 }); }));
      s += col_(X1, L, 'b') + col_(X2, C, 'c') + col_(X3, L, 'b') + t(X1, 450, 'input x', { a: 'middle', s: 17, c: 'b', w: 700 }) + t(X2, 450, 'code z', { a: 'middle', s: 17, c: 'c', w: 700 }) + t(X3, 450, 'output x̂', { a: 'middle', s: 17, c: 'b', w: 700 }) +
        t(335, 120, 'encoder', { a: 'middle', s: 17, c: 'v', w: 700 }) + t(665, 120, 'decoder', { a: 'middle', s: 17, c: 'v', w: 700 }) + cap(X1, 475, 'd units', { a: 'middle' }) + cap(X3, 475, 'd units', { a: 'middle' });
      s += frag(1, `<ellipse cx="${X2}" cy="280" rx="34" ry="62" fill="none" stroke="${col('a')}" stroke-width="2.5"/>` + t(X2, 190, 'H < d: a bottleneck', { a: 'middle', s: 16, c: 'a', w: 700 }));
      return s + frag(2, fm(500, 515, 'E = Σ_t ‖xᵗ − x̂ᵗ‖²', { s: 20, c: 'r', a: 'middle' }) + t(500, 545, 'the input is its own target: no labels', { a: 'middle', s: 17, c: 'g', w: 700 }));
    } });

  add({ s: 3, ti: 'A linear autoencoder is PCA', b: '3.14',
    tech: 'Header line "linear units · 64 → 2 → 64 · gradient descent on the digit images" (computed). Step 1: two equal bars, cyan "autoencoder 3.359" and gold "PCA, 2 components 3.359", labelled "reconstruction error per image". Step 2: card "the plane its codes span vs the top two principal directions: angles 0.04° and 1.8°"; green "a linear autoencoder finds the principal subspace".',
    mo: ['A linear autoencoder on the digits.', 'Same reconstruction error.', 'Same plane.'],
    vo: "What does it learn? Take the simplest case: linear units, sixty four pixels in, two hidden units, sixty four out, trained by gradient descent on the digit images. {s1} Its reconstruction error comes out at three point three five nine per image. Principal component analysis, keeping two components, gives three point three five nine as well. {s2} And the plane its codes span is the principal plane: the angles between the two planes are a few hundredths of a degree, and under two degrees. A linear autoencoder rediscovers principal component analysis.",
    why: 'Connects autoencoders to PCA with a computed check.',
    svg: () => {
      let s = hd('A linear autoencoder is PCA') + t(60, 112, 'linear units · 64 → 2 → 64 · gradient descent on the digit images', { s: 17, c: 'd' });
      s += frag(1, t(60, 170, 'reconstruction error per image', { s: 16, c: 'i', w: 700 }) + box(60, 190, 600, 50, 'c', { fo: 0.2, rx: 4 }) + t(80, 222, 'autoencoder', { s: 17, c: 'c', w: 700 }) + fm(680, 223, AE.ae.toFixed(3), { s: 20, c: 'c' }) +
        box(60, 255, 600, 50, 'a', { fo: 0.2, rx: 4 }) + t(80, 287, 'PCA, two components', { s: 17, c: 'a', w: 700 }) + fm(680, 288, AE.pca.toFixed(3), { s: 20, c: 'a' }));
      return s + frag(2, card(60, 340, 640, 84, 'the plane its codes span vs the top two principal directions', ['angles between the planes: ' + AE.angle_deg[0].toFixed(2) + '° and ' + AE.angle_deg[1].toFixed(1) + '°'], 'd', { sans: 1, bs: 17, tc: 'i' }) +
        t(60, 475, 'a linear autoencoder finds the principal subspace', { s: 21, c: 'g', w: 700 }));
    } });

  add({ s: 3, ti: 'Pause: the same axes?', b: '3.15',
    tech: 'Gold card: "Are its two hidden units the first two principal components?" Ring top right. Below: the principal plane drawn as a slate square with gold axes PC1 and PC2. Step 1: cyan axes "AE 1", "AE 2" at right angles but turned 23.6° from the gold ones (computed); green "the same plane, not the same axes"; caption "any two directions spanning the plane reconstruct equally well: rotated, rescaled, in any order". ' + PAUSE,
    mo: ['The question.', 'The same plane, other axes.'],
    vo: "Your turn. So are its two hidden units the first two principal components? <gap 4> {s1} Not necessarily. The autoencoder only cares about the plane, since any two directions that span it reconstruct equally well. Ours came out at right angles to each other, but turned twenty three point six degrees from the principal components, and in no particular order. The plane is the same. The axes are not.",
    why: 'Pause 2: a common misreading of the equivalence.',
    svg: () => {
      let s = hd('Your turn') + pz() + box(60, 90, 800, 70, 'a', { fo: 0.07 }) + t(84, 133, 'Are its two hidden units the first two principal components?', { s: 20, w: 700 });
      const cx = 300, cy = 370, R = 140, ax = (a, c, l, lo) => { const dx = Math.cos(a), dy = -Math.sin(a); return arr(cx - R * dx, cy - R * dy, cx + R * dx, cy + R * dy, c, { sw: 2.8 }) + t(cx + (R + 18) * dx + lo[0], cy + (R + 18) * dy + lo[1], l, { s: 15, c, w: 700, a: 'middle' }); };
      s += `<polygon points="${cx - 170},${cy - 150} ${cx + 170},${cy - 150} ${cx + 170},${cy + 150} ${cx - 170},${cy + 150}" fill="${col('s')}" fill-opacity="0.06" stroke="${col('s')}" stroke-width="1.5"/>` +
        ax(0, 'a', 'PC1', [6, 5]) + ax(Math.PI / 2, 'a', 'PC2', [0, -4]) + cap(cx, cy + 172, 'the principal plane', { a: 'middle' });
      const th = 23.6 * Math.PI / 180;
      return s + frag(1, ax(th, 'c', 'AE 2', [10, 0]) + ax(th + Math.PI / 2, 'c', 'AE 1', [-6, -4]) + t(560, 300, 'the same plane, not the same axes', { s: 20, c: 'g', w: 700 }) +
        cap(560, 330, 'ours: at right angles, turned 23.6°') + cap(560, 354, 'any two directions spanning the plane') + cap(560, 378, 'reconstruct equally well'));
    } });

  add({ s: 3, ti: 'Beyond linear', b: '3.16',
    tech: 'Four cards, one per step: violet "nonlinear and deep": a curved surface instead of a plane; blue "denoising": noisy in → clean out, a small noisy image arrow clean image; cyan "sparse": many hidden units, few active (a row of circles, two lit); gold "a learned map": outputs placed so their distances match the inputs\' distances (Sammon stress); the output is the map.',
    mo: ['Nonlinear and deep.', 'Denoising.', 'Sparse.', 'A learned map.'],
    vo: "With nonlinear units, and more layers, an autoencoder can follow curved structure that a plane can't. {s1} A denoising autoencoder gets a noisy input and must output the clean one, so it has to learn what's signal. {s2} A sparse autoencoder can have many hidden units, but only a few may be active for any one input. {s3} And a network can learn a map directly: train it so that the distances between its outputs match the distances between the inputs, as in Sammon mapping, and the output is the map.",
    why: 'Variants, briefly.',
    svg: () => {
      const C = [['nonlinear and deep', 'follows curved structure, not just a plane', 'v'], ['denoising', 'noisy in, clean out: it learns what is signal', 'b'], ['sparse', 'many hidden units, few active at once', 'c'], ['a learned map', 'output distances match input distances (Sammon)', 'a']];
      let s = hd('Beyond linear') + card(60, 100, 430, 180, C[0][0], [C[0][1]], C[0][2], { sans: 1, bs: 15, ts: 17 }) + pl(Array.from({ length: 41 }, (_, i) => [100 + i * 9, 250 - 50 * Math.sin(i / 40 * Math.PI) - 10 * Math.sin(i / 40 * 3 * Math.PI)]), 'v', { sw: 3 });
      s += frag(1, card(510, 100, 430, 180, C[1][0], [C[1][1]], C[1][2], { sans: 1, bs: 15, ts: 17 }) +
        Array.from({ length: 36 }, (_, k) => { const i = Math.floor(k / 6), j = k % 6, on = (i === 1 || j === 4) && i < 5; return `<rect x="${560 + j * 14}" y="${180 + i * 14}" width="13" height="13" fill="${col('b')}" fill-opacity="${on ? 0.9 : ((k * 37) % 7) / 18}"/>` + `<rect x="${760 + j * 14}" y="${180 + i * 14}" width="13" height="13" fill="${col('b')}" fill-opacity="${on ? 0.9 : 0.05}"/>`; }).join('') + arr(660, 222, 748, 222, 'b', { sw: 2.5 }));
      s += frag(2, card(60, 300, 430, 180, C[2][0], [C[2][1]], C[2][2], { sans: 1, bs: 15, ts: 17 }) + Array.from({ length: 10 }, (_, i) => node(100 + i * 38, 410, 13, 'c', null, { fo: i === 2 || i === 7 ? 0.9 : 0.06 })).join(''));
      return s + frag(3, card(510, 300, 430, 180, C[3][0], [C[3][1]], C[3][2], { sans: 1, bs: 15, ts: 17 }) + [[560, 430], [620, 390], [700, 420], [780, 380], [860, 440]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="7" fill="${DC[i]}"/>`).join('') +
        line(560, 430, 620, 390, 'd', { sw: 1.3, dash: 1 }) + line(700, 420, 780, 380, 'd', { sw: 1.3, dash: 1 }));
    } });

  /* ============ S4 · Word vectors ============ */
  add({ s: 4, ti: 'Words as one-hot vectors', b: '3.17',
    tech: 'Three rows of cells, one per word (cat, dog, seventeen), each a long row of zeros with a single gold 1 in a different place; "d: tens of thousands" over the row. Step 1: rose "every two words differ in exactly two places", distance √2 between each pair; caption "cat is as far from dog as from seventeen"; green "wanted: short vectors where similar words are close".',
    mo: ['One-hot words.', 'All equally far apart.'],
    vo: "Now words. The simplest way to feed a word to a network is a one-hot vector: as long as the vocabulary, maybe tens of thousands of entries, all zero except a one in the word's own position. {s1} The trouble is that every two words differ in exactly two places. Cat is exactly as far from dog as from seventeen. The encoding says nothing about meaning. We'd like short vectors where similar words are close.",
    why: 'The problem word vectors solve.',
    svg: () => {
      const W = [['cat', 3], ['dog', 9], ['seventeen', 14]];
      let s = hd('Words as one-hot vectors') + t(220, 112, 'd entries: tens of thousands', { s: 15, c: 'd' });
      W.forEach(([w, k], r) => { const y = 135 + r * 70; s += t(200, y + 27, w, { a: 'end', s: 18, c: 'b', w: 700 }) + cells(220, y, Array.from({ length: 16 }, (_, i) => i === k ? 1 : 0), { w: 36, h: 40, s: 16, gap: 4, c: 's', hi: Array.from({ length: 16 }, (_, i) => i === k ? 'a' : null), tc: Array.from({ length: 16 }, (_, i) => i === k ? 'a' : 'd') }) + t(870, y + 27, '…', { s: 20, c: 'd' }); });
      return s + frag(1, t(60, 380, 'every two words differ in exactly two places', { s: 20, c: 'r', w: 700 }) + cap(60, 410, 'distance √2 between any pair: cat is as far from dog as from seventeen') +
        t(60, 470, 'wanted: short vectors where similar words are close', { s: 20, c: 'g', w: 700 }));
    } });

  add({ s: 4, ti: 'Predicting from context', b: '3.18',
    tech: 'The sentence as word boxes: Protesters · in · Paris · clash · with · the · French · police; "Paris" gold (the centre), the rest blue (context). Step 1: "CBOW": arrows from every context word into one averaging box, then to "Paris"; caption "the averaged context predicts the centre word". Step 2: "skip-gram": arrows from "Paris" fanning out to the seven context words in a row; caption "the centre word predicts each context word: one pair each".',
    mo: ['A centre word and its context.', 'Continuous bag of words.', 'Skip-gram.'],
    vo: "The idea: a word is known by the company it keeps. Take a sentence: protesters in Paris clash with the French police. Focus on one word, Paris, and treat the others as its context. {s1} The continuous bag of words model averages the context words, and predicts the centre word: from protesters, in, clash and the rest, predict Paris. {s2} The skip-gram model goes the other way: from Paris, predict each context word in turn. Each pair of centre word and context word is one training example.",
    why: 'The two prediction tasks, with the direction stated correctly.',
    svg: () => {
      const X0 = 60, Y = 110, c = 2;
      let s = hd('Predicting from context');
      let cx = X0; SENT.forEach((w, i) => { const wd = w.length * 10.4 + 22; s += box(cx, Y, wd, 38, i === c ? 'a' : 'b', { fo: i === c ? 0.22 : 0.08, rx: 8, l: w, ls: 16, lc: i === c ? 'a' : 'i' }); cx += wd + 8; });
      const mid = i => { let x = X0; for (let k = 0; k < i; k++) x += SENT[k].length * 10.4 + 30; return x + (SENT[i].length * 10.4 + 22) / 2; };
      s += frag(1, t(60, 205, 'CBOW', { s: 18, c: 'v', w: 800 }) + SENT.map((_, i) => i === c ? '' : arr(mid(i), 152, 470, 232, 'b', { sw: 1.5, op: 0.7 })).join('') + box(400, 236, 140, 40, 'v', { fo: 0.14, l: 'average', ls: 15 }) +
        arr(542, 256, 640, 256, 'v', { sw: 2.5 }) + box(645, 236, 90, 40, 'a', { fo: 0.22, l: 'Paris', ls: 16 }) + cap(760, 262, 'the context predicts the centre'));
      s += frag(2, t(60, 335, 'skip-gram', { s: 18, c: 'c', w: 800 }) + box(60, 350, 90, 40, 'a', { fo: 0.22, l: 'Paris', ls: 16 }) +
        (() => { let x = 200, o = ''; SENT.filter((_, i) => i !== c).forEach(w => { const wd = w.length * 9.5 + 18; o += arr(150, 380, x + wd / 2, 446, 'c', { sw: 1.5, op: 0.8 }) + box(x, 450, wd, 34, 'b', { fo: 0.08, rx: 7, l: w, ls: 14, lc: 'i' }); x += wd + 14; }); return o; })() +
        cap(60, 520, 'the centre predicts each context word: one training pair each'));
      return s;
    } });

  add({ s: 4, ti: 'Pause: how many pairs?', b: '3.19',
    tech: 'Gold card: "Put police at the centre; the window covers the whole sentence. How many skip-gram pairs?" Ring top right. The sentence with "police" gold. Step 1: seven cyan arcs from "police" to each other word; green "7: (police, protesters), (police, in), … (police, the)". ' + PAUSE,
    mo: ['The question.', 'Seven.'],
    vo: "Your turn. Now put police at the centre, and let the window cover the whole sentence. How many skip-gram training pairs does that give? <gap 4> {s1} Seven. Police, paired with each of the other seven words: police and protesters, police and in, police and Paris, and so on, down to police and the.",
    why: 'Pause 3: counting training pairs.',
    svg: () => {
      let s = hd('Your turn') + pz() + box(60, 90, 800, 96, 'a', { fo: 0.07 }) + t(84, 130, 'Put police at the centre; the window covers the sentence.', { s: 20, w: 700 }) + t(84, 164, 'How many skip-gram training pairs?', { s: 20, w: 700 });
      const X0 = 60, Y = 300, c = 7;
      let cx = X0; SENT.forEach((w, i) => { const wd = w.length * 10.4 + 22; s += box(cx, Y, wd, 38, i === c ? 'a' : 'b', { fo: i === c ? 0.22 : 0.08, rx: 8, l: w, ls: 16, lc: i === c ? 'a' : 'i' }); cx += wd + 8; });
      const mid = i => { let x = X0; for (let k = 0; k < i; k++) x += SENT[k].length * 10.4 + 30; return x + (SENT[i].length * 10.4 + 22) / 2; };
      const pc = mid(c);
      return s + frag(1, SENT.map((_, i) => i === c ? '' : `<path d="M ${pc} ${Y} Q ${(pc + mid(i)) / 2} ${Y - 40 - (c - i) * 9} ${mid(i)} ${Y}" fill="none" stroke="${col('c')}" stroke-width="2"/>`).join('') +
        t(500, 420, 'seven: one pair per other word', { a: 'middle', s: 22, c: 'g', w: 700 }) + cap(500, 452, '(police, protesters), (police, in), (police, Paris), … (police, the)', { a: 'middle' }));
    } });

  add({ s: 4, ti: 'The word network', b: '3.20',
    tech: 'Left: a tall blue column "one-hot word, d entries" with one gold cell; gold wires to a short cyan column "H linear units (a few hundred)"; wires to a tall violet column "softmax over d words". Step 1: the gold cell\'s row of first-layer weights highlighted; green "the hidden values are that row: the word\'s vector". Step 2: right, three cards: subsample frequent words ("the", "in") · nearer context words sampled more · negative sampling: the true context word against a few random words, two-class each (k ≈ 5–20 for small data, 2–5 for large).',
    mo: ['One-hot in, linear hidden, softmax out.', 'A word\'s vector is a row of weights.', 'Tricks that make it practical.'],
    vo: "Here's the network. The input is a one-hot word, d entries. The hidden layer has a few hundred units, and they're linear: no sigmoid. The output is a softmax over all d words. {s1} Since the input is one-hot, the hidden values are just one row of the first-layer weights. That row is the word's vector. {s2} A few tricks make it practical. Very frequent words, like the, are skipped some of the time. Nearer context words are sampled more often than distant ones. And instead of a softmax over the entire vocabulary, negative sampling trains a handful of two-class problems: the true context word against a few random words.",
    why: 'The architecture, including the corrections: a linear hidden layer, negative sampling as two-class problems.',
    svg: () => {
      let s = hd('The word network');
      const cl = (x, n, c, hiI) => Array.from({ length: n }, (_, i) => box(x, 100 + i * 24, 34, 22, i === hiI ? 'a' : c, { rx: 3, fo: i === hiI ? 0.7 : 0.1, sw: 1.2 })).join('');
      for (let i = 0; i < 16; i++) for (let j = 0; j < 5; j++) s += line(124, 111 + i * 24, 236, 207 + j * 24, 'k', { sw: 0.7 });
      for (let i = 0; i < 5; i++) for (let j = 0; j < 16; j++) s += line(274, 207 + i * 24, 386, 111 + j * 24, 'k', { sw: 0.7 });
      s += cl(90, 16, 'b', 6) + cl(240, 5, 'c', -1) + cl(390, 16, 'v', -1) + cap(107, 505, 'one-hot, d', { a: 'middle' }) + cap(257, 505, 'H linear', { a: 'middle' }) + cap(407, 505, 'softmax, d', { a: 'middle' });
      s += frag(1, [0, 1, 2, 3, 4].map(j => line(124, 111 + 6 * 24, 236, 207 + j * 24, 'a', { sw: 2.2 })).join('') + t(470, 115, 'the hidden values are that row:', { s: 17, c: 'g', w: 700 }) + t(470, 140, 'the word\'s vector', { s: 17, c: 'g', w: 700 }));
      return s + frag(2, card(470, 180, 500, 74, 'subsample frequent words', ['"the", "in": skipped some of the time'], 'd', { sans: 1, bs: 14, tc: 'i' }) +
        card(470, 266, 500, 74, 'nearer context, sampled more', ['distant words count for less'], 'd', { sans: 1, bs: 14, tc: 'i' }) +
        card(470, 352, 500, 104, 'negative sampling', ['the true context word vs a few random words,', 'each a two-class problem (k ≈ 5–20, or 2–5 on big data)'], 'a', { sans: 1, bs: 14, lh: 22 }));
    } });

  add({ s: 4, ti: 'Why vectors come out similar', b: '3.21',
    tech: 'Scatter of ten word vectors from a toy skip-gram run (computed: 400 generated sentences, 50-word vocabulary, 8 linear hidden units, window 3; projected to 2-D): five cities (blue: Paris, London, Rome, Madrid, Berlin) and five language words (gold: French, English, Italian, Spanish, German). Step 1: dashed rings around the two clusters, "cities" and "languages". Step 2: "a toy this small shows little more than that; finer structure needs far more text".',
    mo: ['Same contexts, same neighbours to predict.', 'Two clusters.', 'That is all a toy shows.'],
    vo: "Why do similar words get similar vectors? Two words that appear in the same contexts have to predict the same neighbours, so training pushes their vectors to the same place. {s1} Here's a small experiment: four hundred made-up sentences about five cities and their languages, a skip-gram network with eight hidden units, and the word vectors drawn in two dimensions. The cities form one cluster, and the language words another. {s2} A toy this small shows little more than that. Finer structure needs far more text.",
    why: 'A computed toy example of embedding structure.',
    svg: () => {
      const M = plane2(330, 300, 130, 190), P = W2.P, w = W2.words, nud = { Paris: 12, Madrid: 0, Italian: -8, Spanish: 14 };
      let s = hd('Why vectors come out similar') + grid(M, -1.9, 1.9, -1.3, 1.3, { nogrid: 1 });
      s += P.map((p, i) => { const rt = i % 2 || w[i] === 'Madrid'; return dot(M, p, i % 2 ? 'a' : 'b', { r: 7 }) + t(M(...p)[0] + (rt ? 12 : -12), M(...p)[1] + 5 + (nud[w[i]] || 0), w[i], { a: rt ? 'start' : 'end', s: 15, c: i % 2 ? 'a' : 'b', w: 600 }); }).join('');
      s += frag(1, `<ellipse cx="${M(-1.3, 0)[0]}" cy="${M(-1.3, 0)[1]}" rx="50" ry="${Math.round(0.6 * 190 + 20)}" fill="none" stroke="${col('b')}" stroke-width="2" stroke-dasharray="6 5"/>` + `<ellipse cx="${M(1.3, 0.05)[0]}" cy="${M(1.3, 0.05)[1]}" rx="50" ry="${Math.round(0.65 * 190 + 20)}" fill="none" stroke="${col('a')}" stroke-width="2" stroke-dasharray="6 5"/>` +
        t(M(-1.3, 0)[0], 100, 'cities', { a: 'middle', s: 16, c: 'b', w: 700 }) + t(M(1.3, 0)[0], 100, 'languages', { a: 'middle', s: 16, c: 'a', w: 700 }));
      s += frag(2, t(700, 150, 'a toy this small shows', { s: 17, c: 'i', w: 600 }) + t(700, 174, 'little more than that;', { s: 17, c: 'i', w: 600 }) + t(700, 198, 'finer structure needs far more text', { s: 17, c: 'i', w: 600 }));
      return s + cap(700, 420, '400 made-up sentences, 50 words') + cap(700, 444, 'skip-gram, 8 linear hidden units, window 3') + cap(700, 468, 'drawn in 2-D (principal components)');
    } });

  add({ s: 4, ti: 'Directions mean relations', b: '3.22',
    tech: 'Illustration (not computed): four points, Paris and London (blue), French and English (gold), with parallel gold arrows Paris→French and London→English. Mono: vec(French) − vec(Paris) + vec(London) ≈ vec(English). Step 1: caption "in networks trained on billions of words"; green "the relation is a direction, learned from contexts alone".',
    mo: ['Vector arithmetic.', 'A relation is a direction.'],
    vo: "In networks trained on billions of words, this goes further: directions carry relations. Take the vector for French, subtract Paris, and add London, and the nearest word vector is typically English. {s1} The step from a capital to its language is roughly the same arrow every time. Nobody told the network what a capital or a language is. The relation came out of the contexts alone.",
    why: 'The famous property, labelled as an illustration of large-corpus behaviour.',
    svg: () => {
      const pts = { Paris: [180, 330], French: [430, 250], London: [240, 450], English: [490, 370] };
      let s = hd('Directions mean relations') + cap(60, 112, 'illustration');
      s += Object.entries(pts).map(([w, [x, y]], i) => `<circle cx="${x}" cy="${y}" r="8" fill="${col(i % 2 ? 'a' : 'b')}"/>` + t(x + (i % 2 ? 14 : -14), y + 5, w, { a: i % 2 ? 'start' : 'end', s: 17, c: i % 2 ? 'a' : 'b', w: 700 })).join('') +
        arr(190, 327, 420, 253, 'a', { sw: 2.5 }) + arr(250, 447, 480, 373, 'a', { sw: 2.5 });
      s += fm(600, 260, 'vec(French) − vec(Paris)', { s: 17 }) + fm(600, 292, '  + vec(London)', { s: 17 }) + fm(600, 324, '≈ vec(English)', { s: 17, c: 'g' });
      return s + frag(1, cap(600, 380, 'in networks trained on billions of words') + t(500, 500, 'the relation is a direction, learned from contexts alone', { a: 'middle', s: 20, c: 'g', w: 700 }));
    } });

  add({ s: 4, ti: 'A made-up task', b: '3.23',
    tech: 'Two columns: autoencoder (input → reproduce the input) and word vectors (a word → predict its neighbours), each with a rose "the predictions: thrown away" and a green "the hidden layer: kept". Step 1: bottom line "invent a supervised task whose labels come free; keep the representation".',
    mo: ['Labels for free.', 'Keep the middle.'],
    vo: "Notice the trick, shared with the autoencoder. There are no labels, so the method makes some up: reproduce the input, or predict a word's neighbours. {s1} Nobody cares about those predictions. What we keep is the hidden layer: the representation the network had to build in order to make them.",
    why: 'Names the common idea.',
    svg: () => {
      const colx = (x, title, task, c) => box(x, 100, 400, 280, c, { fo: 0.05 }) + t(x + 20, 135, title, { s: 20, c, w: 700 }) + t(x + 20, 175, task, { s: 17 }) +
        t(x + 20, 250, 'the predictions:', { s: 16, c: 'd' }) + t(x + 160, 250, 'thrown away', { s: 16, c: 'r', w: 700 }) + t(x + 20, 300, 'the hidden layer:', { s: 16, c: 'd' }) + t(x + 160, 300, 'kept', { s: 16, c: 'g', w: 700 });
      return hd('A made-up task') + colx(80, 'autoencoder', 'input → reproduce the input', 'c') + colx(520, 'word vectors', 'a word → predict its neighbours', 'a') +
        frag(1, t(500, 450, 'invent a task whose labels come free; keep the representation', { a: 'middle', s: 20, c: 'g', w: 700 }));
    } });

  /* ============ S5 · Outro ============ */
  add({ s: 5, ti: 'What the middle learns', b: '3.24',
    tech: 'Three takeaway lines: rose "more units and longer training both add complexity: choose both on validation data" · violet "the hidden layer is learned basis functions: a space where the task gets easy" · cyan "learned without labels: reproduce the input, or predict the neighbours". Step 1: the title "What the Middle Learns" in green, caption "a representation".',
    mo: ['Three takeaways.', 'What the Middle Learns.'],
    vo: "So: more hidden units and longer training both add complexity, and both are chosen on validation data. The hidden layer is a learned set of basis functions: a new space where the task gets easy. And that space can be learned without labels, by reproducing the input, or by predicting a word's neighbours. {s1} What the middle learns is a representation.",
    why: 'Recap.',
    svg: () => hd('What the middle learns') + [['more units, longer training: more complexity; validate both', 'r'], ['the hidden layer: learned bases, a space where the task is easy', 'v'], ['learned without labels: reproduce the input, predict the neighbours', 'c']].map(([l, c], i) =>
      box(60, 100 + i * 80, 880, 62, c, { fo: 0.07 }) + t(90, 140 + i * 80, l, { s: 20, w: 700, c })).join('') +
      frag(1, t(500, 420, 'a representation', { a: 'middle', s: 20, c: 'd' }) + t(500, 490, 'What the Middle Learns', { a: 'middle', s: 46, c: 'g', w: 800 })) });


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
