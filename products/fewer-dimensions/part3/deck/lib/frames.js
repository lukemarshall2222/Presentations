/* Storyboard data for "Pull Apart, Line Up": one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when left out) · b: outline beat ids (OUTLINE.md, part 3)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   Every plot is computed (a synthetic two-class set, 8 x 8 digits, a synthetic two-view set, Iris); DATA below is generated. The video stands alone. */
(function (G) {
  const D = G.SB_DRAW;
  const { box, pill, arr, line, frag, fragOut, card, check, cross, ring, plane, grid, vec, dot, cells, mat, banner, pl, col, e } = D;
  // text with subscripts: 'S_W' or 'S_xy' draws the letters after _ as a subscript (the kit's t() would print the underscore)
  const t = (x, y, s, o = {}) => {
    if (typeof s !== 'string' || !/_[A-Za-z]/.test(s)) return D.t(x, y, s, o);
    const size = o.s || 18, sh = Math.round(size * 0.28);
    const parts = s.split(/_([A-Za-z]+)/);
    const body = parts.map((p, i) => i % 2 ? `<tspan dy="${sh}" font-size="${Math.round(size * 0.72)}">${e(p)}</tspan>` : i ? `<tspan dy="${-sh}">${e(p) || '\u200b'}</tspan>` : e(p)).join('');
    return `<text x="${x}" y="${y}" font-size="${size}" fill="${col(o.c)}" text-anchor="${o.a || 'start'}" font-weight="${o.w || 500}"${o.m ? ' class="mono" xml:space="preserve"' : ''}>${body}</text>`;
  };
  const fm = (x, y, s, o = {}) => t(x, y, s, { s: 20, m: 1, ...o });
  const DATA = {"ldaA":[[-0.42,0.73],[-0.71,0.13],[-1.0,-0.08],[-0.49,1.08],[-1.13,-0.01],[0.42,1.24],[-0.04,0.5],[-0.54,0.81],[-2.63,-0.82],[-3.46,-1.61],[-3.53,-1.26],[-2.61,-0.54],[-0.07,0.75],[-4.65,-2.02],[-0.48,0.63],[-2.95,-1.01],[-1.94,-0.55],[1.59,1.49],[-0.57,0.86],[-1.37,0.03],[-0.19,0.78],[-2.51,-0.55],[2.23,1.58],[1.09,1.54],[-1.81,0.56],[1.14,1.08],[-0.34,0.88],[-0.81,0.65],[-0.6,0.77],[2.22,1.9],[0.05,0.72],[0.04,0.45],[-1.35,0.02],[1.0,1.87],[-2.54,-0.89],[1.06,0.74],[-1.16,0.16],[1.69,2.1],[-0.88,0.22],[-1.05,0.82],[-1.07,0.14],[0.26,0.97],[-0.54,0.14],[-0.32,0.52],[1.54,2.0],[-0.52,0.81],[-1.13,0.6],[-0.48,0.81],[-2.67,-0.55],[-2.97,-1.6],[-0.76,0.1],[-0.45,1.44],[-1.72,-0.36],[-0.1,0.99],[-0.65,0.42],[0.76,1.5],[-2.15,-0.41],[-0.15,0.39],[0.21,0.67],[1.28,1.68]],"ldaB":[[0.62,-0.72],[0.49,-1.32],[-1.64,-1.68],[-3.45,-2.54],[-2.77,-2.19],[-1.21,-1.28],[0.85,-0.94],[2.31,1.0],[0.3,-0.79],[0.25,-1.08],[2.36,0.3],[0.41,-0.92],[-0.5,-1.63],[2.58,0.56],[2.05,0.32],[-0.78,-1.43],[-0.6,-1.21],[-0.23,-1.11],[-1.88,-2.25],[3.35,0.82],[-1.5,-1.61],[3.05,0.35],[0.11,-1.03],[-2.79,-2.21],[0.32,-0.65],[-1.0,-1.28],[-0.54,-1.23],[-1.35,-2.09],[2.77,0.55],[0.89,-0.37],[-0.31,-1.23],[1.51,-0.1],[0.11,-0.79],[2.3,0.72],[1.13,-0.42],[-2.17,-1.77],[2.07,0.28],[1.19,0.11],[1.67,0.44],[-0.66,-0.69],[-1.92,-1.66],[1.09,0.09],[3.39,1.64],[-1.34,-2.26],[1.95,-0.11],[0.22,-0.43],[-2.13,-2.88],[0.82,-0.38],[-0.06,-0.88],[-0.87,-1.93],[0.24,-1.09],[-2.55,-2.15],[0.2,-0.6],[-1.23,-1.82],[-1.21,-1.89],[0.84,-0.67],[0.94,-0.2],[4.11,0.99],[1.93,0.21],[0.58,-1.07]],"ldaMu":[-0.222,-0.185],"wPCA":[0.8729,0.4879],"wLDA":[0.5104,-0.8599],"ldaAcc":[0.49166666666666664,1.0],"ldaJ":[0.0001,0.2478],"m1":[-0.68,0.43],"m2":[0.24,-0.8],"ldaDigEig":[7.585,4.791,4.45,3.062,2.178,1.722,1.131,0.769,0.546,0.0],"ldaDigKeep":61,"digRankSw":61,"digAcc2":[0.618,0.703],"digLDA":[[-0.1,0.34,7],[0.03,-0.54,5],[-0.32,0.4,7],[-0.15,0.98,1],[-1.15,-0.19,6],[0.46,-0.97,5],[-1.91,-0.13,4],[1.01,-0.56,5],[-0.37,-0.14,5],[1.38,-0.24,3],[1.06,-0.2,3],[-0.04,-0.4,9],[-0.85,-2.17,0],[0.12,-0.27,7],[-0.62,-1.41,0],[-0.43,0.14,6],[-0.63,-0.05,6],[-0.9,0.49,6],[0.84,-0.96,9],[1.54,-0.39,3],[0.5,-1.01,9],[-0.12,1.05,7],[-1.82,1.08,4],[0.59,-0.96,9],[0.8,0.3,5],[1.24,-0.32,3],[0.2,-0.72,9],[0.77,-0.34,3],[-0.09,0.69,8],[-0.7,0.34,6],[-0.73,-1.1,0],[-0.75,0.34,6],[1.1,0.28,3],[-1.12,0.21,6],[-0.23,1.09,7],[-1.09,-0.88,6],[-1.17,0.2,6],[0.02,0.68,8],[-1.62,1.07,4],[1.52,-0.04,3],[0.03,0.23,9],[-0.58,-1.99,0],[-0.67,-1.98,0],[-0.27,1.25,1],[0.67,-0.52,5],[-0.95,0.45,6],[0.41,0.98,8],[-2.55,0.65,4],[0.64,-0.7,5],[0.51,-0.42,9],[-0.41,0.98,1],[-1.49,1.41,4],[0.61,-0.22,5],[-1.73,0.52,4],[-1.28,-0.19,6],[-0.41,-1.77,0],[0.09,0.66,7],[-0.48,1.2,8],[0.61,0.09,8],[-1.25,-0.2,6],[1.29,-0.48,3],[0.01,0.35,7],[0.33,0.75,7],[-0.38,1.0,1],[0.64,-0.19,3],[-0.95,-0.53,6],[-2.22,1.43,4],[1.22,0.53,2],[-2.03,0.66,4],[-0.68,-2.17,0],[-1.85,0.89,4],[0.0,1.82,1],[-0.01,0.95,1],[0.63,-0.66,9],[1.46,-0.81,3],[-0.01,0.64,1],[0.12,0.54,8],[1.24,0.21,2],[1.34,0.27,2],[-2.39,0.62,4],[-1.41,-0.85,6],[0.89,0.21,2],[-1.12,0.19,6],[0.22,-0.21,5],[0.21,0.49,8],[-0.05,1.21,7],[0.15,0.68,8],[-0.45,-1.7,0],[0.06,0.37,8],[0.18,0.85,7],[-1.48,-0.09,6],[-0.68,-2.05,0],[0.48,-1.06,5],[0.81,0.77,2],[0.36,-0.75,9],[0.01,1.01,1],[0.27,-0.89,9],[1.18,0.64,2],[0.77,-1.02,5],[0.48,-0.21,8],[-0.6,-1.69,0],[-0.18,-0.57,5],[-0.17,0.6,7],[1.37,-0.08,2],[-1.44,-0.43,6],[0.09,0.19,8],[0.62,-0.01,9],[-0.89,0.15,6],[1.86,-0.3,2],[0.35,-1.21,9],[0.4,-1.17,5],[0.65,-0.55,9],[-1.93,0.74,4],[1.05,-0.3,3],[0.29,-0.1,8],[1.18,-0.69,3],[-0.11,-1.2,5],[-0.05,1.14,1],[0.82,1.46,1],[-0.0,0.34,9],[0.64,-0.39,3],[0.24,0.66,7],[-1.24,-0.14,6],[0.02,0.29,8],[0.28,1.13,1],[0.17,-0.18,8],[-0.85,-2.26,0],[1.94,0.59,2],[-0.9,0.62,1],[1.51,-0.52,2],[-1.86,0.85,4],[-0.16,1.1,7],[0.16,0.01,8],[-0.93,0.3,7],[0.46,1.28,2],[-0.54,-2.24,0],[0.01,-1.04,5],[-0.86,-0.32,6],[-0.32,1.41,1],[0.63,1.22,2],[-2.16,0.68,4],[0.95,-0.61,2],[-0.67,-2.11,0],[-0.16,-1.99,0],[0.95,-0.1,5],[0.34,-1.07,9],[-0.11,-0.39,8],[1.57,1.22,2],[0.66,-0.09,8],[-1.43,1.11,4],[-1.12,0.49,4],[-0.9,-1.74,0],[0.2,1.71,1],[1.07,-0.23,3],[-0.14,0.19,8],[1.68,-0.3,2],[-1.06,-0.23,6],[-1.14,0.02,6],[-1.13,-0.32,6],[-0.21,0.68,7]],"digPCA":[[0.43,0.98,7],[0.25,0.37,5],[0.42,0.81,7],[0.93,1.51,1],[1.13,-1.24,6],[0.15,-0.36,5],[1.92,-0.34,4],[-1.26,-1.0,5],[0.68,0.85,5],[-1.88,-0.17,3],[-1.27,-0.51,3],[0.17,-0.59,9],[0.42,-1.47,0],[0.21,0.18,7],[0.21,-1.07,0],[1.24,-0.55,6],[0.98,-0.87,6],[1.58,0.14,6],[-1.46,-1.09,9],[-1.4,0.12,3],[-1.67,-0.86,9],[0.0,1.4,7],[1.69,0.38,4],[-1.24,-0.94,9],[-0.33,1.68,5],[-1.45,-0.34,3],[-1.08,-0.67,9],[-1.3,-0.95,3],[-0.52,-0.21,8],[1.46,-0.18,6],[1.18,-1.02,0],[1.34,0.14,6],[-0.28,1.68,3],[1.45,-0.86,6],[0.34,1.42,7],[0.79,-1.94,6],[1.05,-1.23,6],[0.03,-0.41,8],[1.8,0.04,4],[-1.97,-0.11,3],[-0.01,0.65,9],[0.03,-1.08,0],[0.26,-1.92,0],[0.95,0.94,1],[-0.38,0.16,5],[1.41,-0.18,6],[-0.01,1.16,8],[2.13,-0.96,4],[-0.79,-0.51,5],[-1.02,-0.73,9],[0.96,0.88,1],[1.65,0.63,4],[-0.25,0.76,5],[1.59,-0.08,4],[1.37,-1.18,6],[-0.24,-1.54,0],[-0.0,1.45,7],[0.78,0.53,8],[-0.26,0.68,8],[1.1,-1.34,6],[-1.56,-0.24,3],[0.13,0.81,7],[-0.06,1.31,7],[0.94,1.03,1],[-0.85,-0.76,3],[0.87,-1.45,6],[1.88,-0.02,4],[-0.75,0.91,2],[1.7,-0.28,4],[0.75,-1.33,0],[1.12,0.05,4],[0.66,1.45,1],[0.8,1.74,1],[-1.62,-1.04,9],[-1.56,-0.17,3],[0.75,1.36,1],[-0.25,-0.14,8],[-1.03,0.4,2],[-0.97,0.28,2],[2.11,-0.75,4],[1.08,-1.62,6],[-0.66,0.08,2],[1.58,-0.73,6],[-0.45,0.88,5],[-0.24,-0.27,8],[-0.02,1.63,7],[0.27,1.4,8],[-0.65,-1.41,0],[-0.03,-0.5,8],[-0.0,1.25,7],[1.41,-1.3,6],[0.37,-1.51,0],[-0.37,-0.39,5],[-0.18,0.38,2],[-0.89,-0.9,9],[0.81,1.71,1],[-1.35,-1.07,9],[-0.4,0.98,2],[-0.89,-0.18,5],[-0.36,-0.12,8],[-0.02,-1.52,0],[0.93,0.59,5],[-0.18,0.92,7],[-0.68,0.03,2],[1.42,-1.44,6],[-0.9,-0.18,8],[-0.46,0.38,9],[1.53,-0.49,6],[-1.2,0.49,2],[-0.83,-1.04,9],[-0.6,-0.96,5],[-1.58,-0.82,9],[1.53,0.17,4],[-1.45,-0.62,3],[-0.93,-0.32,8],[-1.6,-0.58,3],[0.47,0.18,5],[0.21,0.57,1],[-0.19,1.6,1],[0.4,0.02,9],[-1.04,-0.76,3],[-0.59,1.33,7],[1.38,-1.05,6],[0.13,1.04,8],[-0.06,0.72,1],[-0.42,-0.26,8],[-0.07,-1.78,0],[-1.42,0.72,2],[1.29,1.11,1],[-0.73,-0.11,2],[1.13,0.34,4],[0.47,0.88,7],[0.27,0.28,8],[0.48,0.63,7],[0.22,0.72,2],[-0.07,-1.62,0],[-0.03,-1.06,5],[0.9,-0.7,6],[0.94,1.58,1],[0.5,0.92,2],[2.18,-0.35,4],[-1.02,-0.44,2],[-0.27,-1.95,0],[-0.1,-1.42,0],[-0.7,1.18,5],[-1.06,-0.88,9],[-0.17,-0.72,8],[-1.23,0.97,2],[-0.44,-0.68,8],[1.23,0.76,4],[1.07,-0.25,4],[0.27,-1.7,0],[0.55,2.06,1],[-1.53,-0.25,3],[0.07,-0.39,8],[-1.12,0.29,2],[1.47,-1.0,6],[1.83,-0.1,6],[1.38,-1.05,6],[0.31,1.27,7]],"ccaEig":[0.52023,0.0001],"ccaRho":[0.721,0.01],"ccaAB":[[1.01,0.57],[1.77,1.06],[-2.55,-2.17],[-0.15,-0.55],[0.98,0.71],[1.34,1.59],[0.63,0.16],[1.48,1.36],[0.27,0.55],[0.54,0.06],[0.16,-0.01],[-1.08,-0.14],[-0.86,-1.63],[0.37,0.33],[-0.58,-0.37],[1.24,0.54],[1.27,-0.64],[1.77,1.76],[-0.06,1.67],[1.37,0.86],[-0.92,-0.13],[-0.83,-0.37],[0.06,0.21],[0.24,-0.01],[-1.6,-0.87],[-1.74,-1.96],[0.33,0.19],[-0.88,-0.57],[1.2,0.92],[0.36,-0.31],[0.34,0.75],[0.22,-0.95],[0.91,-0.24],[-0.17,-0.03],[1.06,-0.48],[-0.53,1.02],[-0.26,-1.12],[-0.7,-0.83],[0.61,1.31],[0.04,-0.91],[-0.86,0.42],[1.98,2.36],[-0.38,0.49],[-0.11,-0.09],[0.37,1.27],[1.73,1.18],[-0.15,0.57],[0.66,-0.17],[0.06,0.69],[-1.46,-0.51],[0.78,1.01],[1.0,1.38],[-0.25,-0.89],[-0.02,0.63],[-1.5,-1.22],[-1.53,-1.0],[-0.42,0.15],[0.64,0.06],[-0.47,0.24],[0.25,0.03],[0.95,1.19],[0.1,0.16],[0.57,-0.19],[1.42,1.72],[-1.26,-0.9],[0.71,0.83],[-1.89,-1.67],[0.42,-0.77],[0.22,0.66],[-0.55,-1.87],[-1.08,-1.27],[-0.1,-1.35],[-0.44,-0.04],[0.09,-1.35],[-0.9,-0.23],[0.55,2.09],[-1.0,-1.4],[-0.32,0.45],[-0.42,1.03],[1.25,-0.0],[-1.51,-1.01],[-0.41,-0.71],[1.14,0.89],[-0.72,-0.73],[-1.26,0.43],[0.26,0.35],[-0.31,1.49],[0.82,2.17],[-0.92,0.21],[0.18,-0.08],[0.65,0.23],[1.01,0.28],[-1.12,-0.22],[1.4,1.15],[-0.92,-0.49],[-1.5,-0.89],[-0.96,0.74],[0.14,0.07],[-0.34,-0.35],[0.42,0.6],[0.47,0.64],[0.31,1.21],[-0.25,0.89],[1.79,0.84],[-2.22,-1.12],[-1.75,-1.48],[-0.55,0.0],[-1.26,-1.05],[-2.54,-2.38],[-0.81,-0.68],[-0.75,-0.26],[-2.46,-2.42],[0.81,1.01],[1.27,0.97],[1.18,0.71],[-0.52,-0.04],[0.14,0.63],[-1.09,-0.91],[0.19,-1.99],[-0.67,-1.08],[0.4,1.15],[-0.35,-1.1],[1.04,0.95],[0.84,-0.55],[1.2,2.39],[-1.6,-1.77],[-1.84,-0.91],[0.41,-0.07],[-0.56,-0.27],[0.37,1.17],[0.26,0.24],[0.19,-0.51],[0.89,1.65],[0.51,0.33],[0.44,1.41],[-0.92,-1.19],[1.7,1.07],[0.12,0.6],[1.07,1.47],[0.31,0.74],[1.27,0.44],[0.17,0.53],[0.22,-0.86],[0.12,0.76],[-0.72,-0.32],[-0.57,0.13],[-0.18,-0.39],[-0.14,-0.18],[-1.0,-0.23],[2.33,0.8]],"ccaCorr":[[1.0,-0.0,0.32,-0.47],[-0.0,1.0,0.26,-0.35],[0.32,0.26,1.0,0.02],[-0.47,-0.35,0.02,1.0]],"ccaW":[1.0,0.78],"ccaV":[0.7,-1.0],"ccaLdaCos":[1.0,1.0]};

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'Two classes', fam: 'em' },
    { id: 'S2', name: 'Many classes', fam: 'se' },
    { id: 'S3', name: 'Two views', fam: 'ac' },
    { id: 'S4', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  const add = f => F.push(f);
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const pz = () => ring(930, 62, 4, { l: 'pause · 4 s' });
  const PAUSE = 'Pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  const circ = (x, y, r, c, o = {}) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${o.fill === 'none' ? 'none' : col(o.fill || c)}" fill-opacity="${o.fo != null ? o.fo : 0.85}" stroke="${col(c)}" stroke-width="${o.sw || 0}"${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
  const DC = ['b', 'a', 'c', 'v', 'l', 'r', 'g', '#f0845a', 's', 'i']; // digit classes 0–9
  const A = DATA.ldaA, B = DATA.ldaB, MU = DATA.ldaMu, WP = DATA.wPCA, WL = DATA.wLDA;
  const deg = w => Math.round(Math.atan2(w[1], w[0]) * 180 / Math.PI);
  // the two-class cloud on a plane M
  const two = (M, o = {}) => A.map(p => dot(M, p, 'b', { r: o.r || 4 })).join('') + B.map(p => dot(M, p, 'a', { r: o.r || 4 })).join('');
  // a direction through the mean, drawn across the plot
  const dir = (M, w, c, L = 5.5, o = {}) => line(...M(MU[0] - L * w[0], MU[1] - L * w[1]), ...M(MU[0] + L * w[0], MU[1] + L * w[1]), c, { sw: 2.5, dash: o.dash });
  // projections onto w drawn as a strip of dots at height y, from x0, k px per unit
  const strip = (w, x0, y, k, c1 = 'b', c2 = 'a') => {
    const z = p => (p[0] - MU[0]) * w[0] + (p[1] - MU[1]) * w[1];
    return line(x0 - 190, y, x0 + 190, y, 'k', { sw: 1.5 }) + A.map(p => circ((x0 + z(p) * k).toFixed(1), y - 7, 3.6, c1, { fo: 0.7 })).join('') + B.map(p => circ((x0 + z(p) * k).toFixed(1), y + 7, 3.6, c2, { fo: 0.7 })).join('');
  };
  const scat = (P, x0, y0, k) => P.map(r => t((x0 + r[0] * k).toFixed(1), (y0 - r[1] * k).toFixed(1), String(r[2]), { a: 'middle', s: 13, c: DC[r[2]], w: 700 })).join('');

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'The direction PCA picks', b: '3.1',
    tech: 'Two long, thin, parallel classes (blue, gold, 60 points each, computed) tilted at 30°. Step 1: the PCA direction (largest variance) along the length, at 29°, and below it the projections of both classes onto it as a strip: completely mixed (49 % with the best threshold). Step 2: a second direction at −59°, across the classes, and its strip: two clean groups (100 %).',
    mo: ['Two classes.', 'The direction with the most spread.', 'A direction that separates.'],
    vo: "Two classes, blue and gold, each a long thin cloud, lying side by side. {s1} Principal components would keep the direction of greatest spread: along the length of the clouds. Project onto it, and the two classes land right on top of each other. A threshold on that number does no better than a coin toss. {s2} But turn the direction across the clouds, and the projections fall into two clean groups. All the variance in the world is useless if it's the wrong variance. When you know the classes, you can ask for a direction that separates them.",
    why: 'Shows on computed data why an unsupervised projection can throw away exactly what a classifier needs.',
    svg: () => {
      const M = plane(260, 300, 40);
      let s = hd('The direction PCA picks') + grid(M, -5.5, 5.5, -4.5, 4.5, { nogrid: 1 }) + two(M);
      s += frag(1, dir(M, WP, 'c') + t(560, 150, 'most spread (PCA)', { s: 17, c: 'c', w: 700 }) + strip(WP, 760, 200, 30) + cap(560, 240, 'classes on top of each other: 49 %', { c: 'r', s: 15 }));
      return s + frag(2, dir(M, WL, 'g', 3.6) + t(560, 330, 'across the classes', { s: 17, c: 'g', w: 700 }) + strip(WL, 760, 380, 70) + cap(560, 420, 'two clean groups: 100 %', { c: 'g', s: 15 }) +
        cap(560, 470, 'the labels say which direction matters', { c: 'i', s: 16 }));
    } });

  add({ s: 0, ti: 'Title: Pull Apart, Line Up', b: '3.1',
    tech: 'Title "Pull Apart, Line Up", subtitle "Projections that use more than the inputs". Step 1: two cards: pull apart: linear discriminant analysis, with class labels, separate the classes; line up: canonical correlation analysis, with two views of each example, correlate them.',
    mo: ['Pull Apart, Line Up.', 'Two methods.'],
    vo: "Pull Apart, Line Up. {s1} Two projections that use more than the inputs alone. Linear discriminant analysis uses the class labels, and looks for directions that pull the classes apart. Canonical correlation analysis uses two different views of the same examples, and looks for directions along which the views line up. Both end, once again, in an eigenvector problem.",
    why: 'Names the two methods and what each optimises.',
    svg: () => t(500, 150, 'Pull Apart, Line Up', { a: 'middle', s: 58, w: 800 }) + t(500, 200, 'Projections that use more than the inputs', { a: 'middle', s: 22, c: 'd' }) +
      frag(1, box(110, 270, 360, 150, 'a', { fo: 0.1 }) + t(290, 312, 'pull apart', { a: 'middle', s: 26, c: 'a', w: 800 }) + t(290, 348, 'linear discriminant analysis', { a: 'middle', s: 17 }) + t(290, 378, 'labels: separate the classes', { a: 'middle', s: 15, c: 'd' }) +
        box(530, 270, 360, 150, 'c', { fo: 0.1 }) + t(710, 312, 'line up', { a: 'middle', s: 26, c: 'c', w: 800 }) + t(710, 348, 'canonical correlation analysis', { a: 'middle', s: 17 }) + t(710, 378, 'two views: correlate them', { a: 'middle', s: 15, c: 'd' })) });

  /* ============ S1 · Two classes ============ */
  add({ s: 1, ti: 'Far means, tight classes', b: '3.2',
    tech: 'Number line of projected values z = wᵀx with the two classes as dot strips; their projected means m₁, m₂ marked with ticks and a bracket |m₁ − m₂|; each class\'s spread as a bracket s₁², s₂². Step 1: Fisher\'s criterion J(w) = (m₁ − m₂)² / (s₁² + s₂²), with "far apart" over "tight".',
    mo: ['What we want after projecting.', 'Fisher\'s criterion.'],
    vo: "So what makes a direction good? Project every example onto w, so each becomes a single number, z equals w transpose x. Two things matter. The two class means, after projection, should be far apart. And each class, after projection, should be tightly bunched: its scatter, the sum of squared distances from its own mean, should be small. {s1} Put them together as a ratio: the squared distance between the projected means, over the sum of the two scatters. That's Fisher's criterion, J of w. Big when the classes are far apart compared with how spread out they are.",
    why: 'The criterion, built from its two parts.',
    svg: () => {
      const x0 = 500, k = 55, z = p => (p[0] - MU[0]) * WL[0] + (p[1] - MU[1]) * WL[1];
      const za = A.map(z), zb = B.map(z), ma = za.reduce((a, b) => a + b) / za.length, mb = zb.reduce((a, b) => a + b) / zb.length;
      const sd = (v, m) => Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / v.length);
      let s = hd('Far means, tight classes') + fm(60, 110, 'z = wᵀx', { s: 24, c: 'i' }) + cap(200, 108, 'one number per example') + line(120, 260, 880, 260, 's', { sw: 1.5 }) +
        za.map(v => circ((x0 + v * k).toFixed(1), 238, 4, 'b', { fo: 0.7 })).join('') + zb.map(v => circ((x0 + v * k).toFixed(1), 282, 4, 'a', { fo: 0.7 })).join('');
      const xa = x0 + ma * k, xb = x0 + mb * k;
      s += line(xa, 200, xa, 300, 'b', { sw: 2.5 }) + line(xb, 220, xb, 320, 'a', { sw: 2.5 }) + t(xa, 192, 'm₁', { a: 'middle', s: 18, c: 'b', w: 700 }) + t(xb, 340, 'm₂', { a: 'middle', s: 18, c: 'a', w: 700 }) +
        arr(Math.min(xa, xb) + 4, 160, Math.max(xa, xb) - 4, 160, 'g', { sw: 2 }) + arr(Math.max(xa, xb) - 4, 160, Math.min(xa, xb) + 4, 160, 'g', { sw: 2 }) + t((xa + xb) / 2, 150, 'far apart: |m₁ − m₂|', { a: 'middle', s: 16, c: 'g', w: 700 }) +
        line(xa - 2 * sd(za, ma) * k, 214, xa + 2 * sd(za, ma) * k, 214, 'b', { sw: 2 }) + line(xb - 2 * sd(zb, mb) * k, 306, xb + 2 * sd(zb, mb) * k, 306, 'a', { sw: 2 }) + cap(Math.min(xa, xb) - 120, 380, 'tight: small scatters s₁², s₂²', { c: 'i', s: 16 });
      return s + frag(1, box(200, 410, 600, 110, 'g', { fo: 0.07 }) + fm(240, 470, 'J(w) =', { s: 26, c: 'g' }) + fm(370, 452, '(m₁ − m₂)²', { s: 24, c: 'g' }) + line(360, 464, 560, 464, 'g', { sw: 2 }) + fm(375, 494, 's₁² + s₂²', { s: 24, c: 'g' }) +
        cap(600, 452, 'far apart', { c: 'g' }) + cap(600, 494, 'over tight', { c: 'g' }));
    } });

  add({ s: 1, ti: 'Scatter matrices', b: '3.3',
    tech: 'Formula ladder. Numerator: (m₁ − m₂)² = (wᵀm₁ − wᵀm₂)² = wᵀ S_B w with S_B = (m₁ − m₂)(m₁ − m₂)ᵀ, the between-class scatter (bold means are d-vectors). Step 1: denominator: s₁² = Σ over class 1 of (wᵀx − m₁)² = wᵀ S₁ w, S₁ = Σ (x − m₁)(x − m₁)ᵀ; so s₁² + s₂² = wᵀ S_W w with S_W = S₁ + S₂, the within-class scatter. Step 2: J(w) = wᵀS_B w / wᵀS_W w.',
    mo: ['The numerator as a matrix.', 'The denominator as a matrix.', 'J in matrix form.'],
    vo: "Both parts can be written with matrices, using the means before projection. The projected means are w transpose m one and w transpose m two, so their squared difference is w transpose S B w, where S B, the between-class scatter matrix, is the outer product of the difference of the means with itself. {s1} Likewise, one class's projected scatter is w transpose S one w, where S one sums the outer products of each example's offset from its class mean. Add the two classes, and the denominator is w transpose S W w, with S W, the within-class scatter, equal to S one plus S two. {s2} So Fisher's criterion is a ratio of two quadratic forms in w.",
    why: 'Rewrites the criterion so it can be maximised.',
    svg: () => hd('Scatter matrices') + fm(60, 120, '(m₁ − m₂)² = (wᵀ𝐦₁ − wᵀ𝐦₂)² = wᵀ S_B w', { s: 22, c: 'b' }) + fm(60, 160, 'S_B = (𝐦₁ − 𝐦₂)(𝐦₁ − 𝐦₂)ᵀ', { s: 22, c: 'b' }) + cap(560, 158, 'between-class scatter, d × d') + cap(60, 190, 'bold 𝐦: a class mean in d dimensions;  plain m: the same mean after projecting', { s: 14 }) +
      frag(1, fm(60, 260, 's₁² = Σₜ (wᵀxᵗ − m₁)² = wᵀ S₁ w', { s: 22, c: 'a' }) + fm(60, 300, 'S₁ = Σₜ (xᵗ − 𝐦₁)(xᵗ − 𝐦₁)ᵀ', { s: 22, c: 'a' }) + cap(560, 298, 'sum over the examples of class 1') +
        fm(60, 344, 's₁² + s₂² = wᵀ S_W w,   S_W = S₁ + S₂', { s: 22, c: 'a' }) + cap(620, 342, 'within-class scatter')) +
      frag(2, box(60, 400, 880, 90, 'g', { fo: 0.07 }) + fm(90, 456, 'J(w) = wᵀ S_B w  /  wᵀ S_W w', { s: 28, c: 'g' })) });

  add({ s: 1, ti: 'The answer', b: '3.4',
    tech: 'Formula: setting the derivative of J to zero gives w ∝ S_W⁻¹(m₁ − m₂). Step 1: the cold-open data again: the LDA direction computed this way, at −59°; table: PCA J = 0.0001, accuracy 49 %; LDA J = 0.25, accuracy 100 %. Step 2: notes: if both classes are normal with a shared covariance Σ, this is the optimal discriminant Σ⁻¹(μ₁ − μ₂); it still works when they are not; any classifier can follow the projection.',
    mo: ['Set the derivative to zero.', 'On the cold-open data.', 'When it is optimal.'],
    vo: "Take the derivative of J with respect to w, set it to zero, and a scalar factor drops out. What's left says w points along S W inverse times the difference of the means. Only the direction matters, so that's the answer. {s1} On the two thin clouds from the start, the criterion is almost exactly zero along the direction PCA chose, and about a quarter along this one. Classification goes from forty-nine percent to a hundred. {s2} If both classes are normal with the same covariance matrix, this direction is exactly the optimal linear discriminant. But you don't need that assumption to use it. It's simply a good direction to project onto, and afterwards you can use any classifier you like.",
    why: 'The closed form, verified on the opening data, and its optimality condition.',
    svg: () => {
      const M = plane(250, 330, 34);
      let s = hd('The answer') + fm(60, 120, 'w ∝ S_W⁻¹ (𝐦₁ − 𝐦₂)', { s: 28, c: 'g' }) + cap(460, 118, 'from dJ/dw = 0; only the direction matters', { s: 16 });
      s += frag(1, grid(M, -6, 6, -4.5, 4.5, { nogrid: 1 }) + two(M, { r: 3.4 }) + dir(M, WP, 'c', 5.5, { dash: 1 }) + dir(M, WL, 'g', 3.6) +
        box(520, 180, 420, 130, 'k', { fo: 0.05 }) + t(540, 214, 'direction', { s: 15, c: 'd' }) + t(700, 214, 'J(w)', { s: 15, c: 'd' }) + t(820, 214, 'accuracy', { s: 15, c: 'd' }) +
        t(540, 250, `PCA  ${deg(WP)}°`, { s: 18, c: 'c', w: 700 }) + fm(700, 250, DATA.ldaJ[0].toFixed(4), { s: 18 }) + fm(820, 250, Math.round(DATA.ldaAcc[0] * 100) + ' %', { s: 18, c: 'r' }) +
        t(540, 286, `LDA  ${deg(WL)}°`, { s: 18, c: 'g', w: 700 }) + fm(700, 286, DATA.ldaJ[1].toFixed(2), { s: 18 }) + fm(820, 286, Math.round(DATA.ldaAcc[1] * 100) + ' %', { s: 18, c: 'g' }));
      return s + frag(2, box(520, 340, 420, 150, 'a', { fo: 0.07 }) + t(540, 372, 'normal classes, shared covariance Σ:', { s: 16, w: 700 }) + fm(540, 402, 'optimal:  w = Σ⁻¹(μ₁ − μ₂)', { s: 18, c: 'a' }) +
        t(540, 440, 'otherwise: still a good projection', { s: 16 }) + t(540, 466, 'then use any classifier', { s: 16, c: 'd' }));
    } });

  /* ============ S2 · Many classes ============ */
  add({ s: 2, ti: 'More than two classes', b: '3.5',
    tech: 'Three class clouds with means m₁, m₂, m₃ and the overall mean m (computed positions are schematic). S_W = Σᵢ Sᵢ (each class around its own mean). Step 1: S_B = Σᵢ Nᵢ (mᵢ − m)(mᵢ − m)ᵀ: arrows from m to each class mean. Step 2: project with W (d x k): maximise |WᵀS_B W| / |WᵀS_W W|; determinant = product of the variances along the eigenvectors; solution: the eigenvectors of S_W⁻¹S_B with the largest eigenvalues.',
    mo: ['Within-class scatter.', 'Between-class scatter.', 'Maximise a ratio of determinants.'],
    vo: "With more than two classes, we project to k dimensions with a matrix W. The within-class scatter is the same idea as before: add up each class's scatter around its own mean. {s1} The between-class scatter now measures how the class means spread around the overall mean: for each class, the outer product of its mean's offset, weighted by the number of examples in that class. {s2} After projection, both scatters become k by k matrices. To measure the spread of a matrix, use its determinant, the product of its eigenvalues, which are the variances along its eigenvectors. So maximise the determinant of the projected between-class scatter, over that of the projected within-class scatter. The solution: the eigenvectors of S W inverse S B with the largest eigenvalues.",
    why: 'The K-class generalisation, with the determinant read as spread.',
    svg: () => {
      const C = [[230, 200, 'b'], [380, 330, 'a'], [170, 390, 'v']], m = [260, 307];
      let s = hd('More than two classes');
      C.forEach(([x, y, c], i) => { s += `<ellipse cx="${x}" cy="${y}" rx="70" ry="34" transform="rotate(-20 ${x} ${y})" fill="${col(c)}" fill-opacity="0.15" stroke="${col(c)}" stroke-width="2"/>` + circ(x, y, 5, c) + t(x + 10, y - 10, 'm' + '₁₂₃'[i], { s: 16, c, w: 700 }); });
      s += fm(520, 130, 'S_W = Σᵢ Sᵢ', { s: 22, c: 'i' }) + cap(520, 158, 'each class around its own mean');
      s += frag(1, circ(...m, 6, 'g') + t(m[0] - 14, m[1] + 22, 'm', { s: 18, c: 'g', w: 800 }) + C.map(([x, y]) => arr(...m, x, y, 'g', { sw: 2 })).join('') +
        fm(520, 220, 'S_B = Σᵢ Nᵢ (mᵢ − m)(mᵢ − m)ᵀ', { s: 22, c: 'g' }) + cap(520, 248, 'class means around the overall mean, weighted by class size'));
      return s + frag(2, box(500, 290, 460, 200, 'a', { fo: 0.07 }) + t(520, 324, 'project with W (d × k), then maximise', { s: 16 }) + fm(520, 366, '|WᵀS_B W| / |WᵀS_W W|', { s: 22, c: 'a' }) +
        cap(520, 396, 'determinant = product of variances along the axes', { s: 14 }) + t(520, 440, 'answer: top eigenvectors of', { s: 16, w: 700 }) + fm(520, 470, 'S_W⁻¹ S_B', { s: 22, c: 'a' }));
    } });

  add({ s: 2, ti: 'Pause: how many dimensions?', b: '3.6',
    tech: PAUSE + ' Hint card: "S_B is a sum of K rank-one matrices (mᵢ − m)(mᵢ − m)ᵀ, and the weighted offsets add up to zero." Question: "Ten digit classes, 64 pixels. At most how many useful LDA dimensions?" Step 1: nine: K − 1; checked: the digits\' S_W⁻¹S_B has 9 nonzero eigenvalues (7.59 … 0.55), then zeros.',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Your turn. The between-class scatter is a sum of K outer products, one per class. But the class means' offsets from the overall mean, weighted by class size, add up to zero, so they aren't independent. With ten digit classes and sixty-four pixels, at most how many dimensions can LDA give you? <gap 4> {s1} Nine. K minus one. Any nine of the ten offsets determine the tenth, so the between-class scatter has rank at most nine, and only nine eigenvalues can be nonzero. On the digits, that's exactly what happens: nine positive eigenvalues, then zeros.",
    why: 'Practises the K − 1 rank bound, checked on real data.',
    svg: () => hd('Your turn') + pz() + box(60, 120, 880, 70, 'v', { fo: 0.07 }) + fm(80, 152, 'S_B = Σᵢ Nᵢ (mᵢ − m)(mᵢ − m)ᵀ', { s: 18, c: 'v' }) + cap(80, 178, 'K rank-one terms; the weighted offsets Σ Nᵢ(mᵢ − m) add up to zero', { s: 14, c: 'i' }) +
      t(80, 240, 'Ten digit classes, 64 pixels:', { s: 24, w: 700 }) + t(80, 276, 'at most how many LDA dimensions?', { s: 24, c: 'a', w: 700 }) +
      frag(1, box(60, 310, 880, 190, 'g', { fo: 0.07 }) + t(90, 358, 'nine:  K − 1', { s: 30, c: 'g', w: 800 }) + check(330, 356, 'g', 30) +
        t(90, 400, 'nine offsets fix the tenth, so S_B has rank ≤ 9', { s: 18 }) + t(90, 440, 'digits, eigenvalues of S_W⁻¹S_B:', { s: 16, c: 'd' }) + fm(90, 472, DATA.ldaDigEig.slice(0, 9).map(v => v.toFixed(2)).join(' ') + '  0 …', { s: 16, c: 'g' })) });

  add({ s: 2, ti: 'Digits, pulled apart', b: '3.7',
    tech: 'Two scatters of the same 160 digits (computed), labels drawn as coloured numerals. Left: first two principal components. Right (step 1): first two LDA dimensions: tighter, better separated clusters; nearest-mean accuracy in 2-D 62 % (PCA) vs 70 % (LDA), all 1,797 digits. Step 2: note: S_W was singular (3 edge pixels are blank in every image, rank 61 of 64), so PCA to 61 dimensions first; "but not too far".',
    mo: ['Two principal components.', 'Two discriminant dimensions.', 'When S_W is singular.'],
    vo: "Here are the handwritten digits in two dimensions. On the left, the first two principal components, which ignore the labels. {s1} On the right, the first two LDA dimensions. The classes form tighter, more separate groups. A nearest-mean classifier working in just these two dimensions gets sixty-two percent right with PCA, and seventy with LDA, and there are seven more LDA dimensions to use. {s2} One practical snag. LDA needs the inverse of the within-class scatter, and here it doesn't exist: three pixels on the edge of the grid are blank in every image, so the matrix is singular. The fix is to run PCA first, dropping the directions with no variance, then LDA. Just don't let PCA cut so far that LDA has nothing left to work with.",
    why: 'LDA against PCA on real data, with the singular-S_W fix.',
    svg: () => hd('Digits, pulled apart') + line(60, 310, 470, 310, 'k', { sw: 1 }) + line(265, 140, 265, 490, 'k', { sw: 1 }) + scat(DATA.digPCA, 265, 310, 58) + t(265, 525, 'two principal components', { a: 'middle', s: 16, c: 'c', w: 700 }) +
      frag(1, line(530, 310, 940, 310, 'k', { sw: 1 }) + line(735, 140, 735, 490, 'k', { sw: 1 }) + scat(DATA.digLDA, 735, 310, 58) + t(735, 525, 'two LDA dimensions', { a: 'middle', s: 16, c: 'a', w: 700 }) +
        box(780, 66, 200, 62, 'g', { fo: 0.1 }) + t(794, 90, 'nearest mean, 2-D:', { s: 13, c: 'g', w: 700 }) + fm(794, 116, `${Math.round(DATA.digAcc2[0] * 100)} % → ${Math.round(DATA.digAcc2[1] * 100)} %`, { s: 17, c: 'g' })) +
      frag(2, box(330, 66, 330, 62, 'r', { fo: 0.12 }) + t(344, 90, 'S_W singular: 3 pixels always blank', { s: 13, c: 'r', w: 700 }) + t(344, 114, `PCA to ${DATA.ldaDigKeep} dimensions first, but not too far`, { s: 13 })) });

  /* ============ S3 · Two views ============ */
  add({ s: 3, ti: 'Two views of one thing', b: '3.8',
    tech: 'Two paired examples as cards: a speech clip with its sound (x) and the video of the lips (y); a photo (x) and its caption words (y). Each example t contributes a pair (xᵗ, yᵗ), x ∈ ℝᵈ, y ∈ ℝᵉ. Step 1: notes: both are inputs, no labels: unsupervised; covariance blocks S_xx (d x d), S_yy (e x e), S_xy (d x e), S_yx = S_xyᵀ drawn as a 2 x 2 block matrix.',
    mo: ['Two views of each example.', 'Four covariance blocks.'],
    vo: "Now a different situation. Sometimes each example comes with two kinds of measurement. When someone speaks, you can record the sound, and also film their lips. A picture on the web comes with a caption. Call the first view x, with d numbers, and the second y, with e numbers. Neither is a label: both are inputs, so this is still unsupervised. {s1} The covariances come in four blocks: S x x within the first view, S y y within the second, and the cross-covariance S x y between them, with S y x its transpose. The question canonical correlation analysis asks is: which combination of x moves most in step with which combination of y?",
    why: 'The two-view setting and its covariance blocks.',
    svg: () => hd('Two views of one thing') + card(60, 100, 400, 130, 'example: someone speaking', [], 'b') + t(80, 160, 'x: the sound (d numbers)', { s: 17 }) + t(80, 192, 'y: video of the lips (e numbers)', { s: 17 }) +
      card(60, 250, 400, 130, 'example: a picture online', [], 'v') + t(80, 310, 'x: the image', { s: 17 }) + t(80, 342, 'y: the words of its caption', { s: 17 }) + cap(60, 410, 'both are inputs: no labels, unsupervised', { c: 'i', s: 16 }) +
      frag(1, mat(560, 120, [['', ''], ['', '']], { cw: 120, rh: 70, s: 22 }) + [['S_xx', 'S_xy'], ['S_yx', 'S_yy']].map((r, i) => r.map((v, j) => fm(568 + j * 120 + 60, 125 + i * 70 + 43, v, { a: 'middle', s: 22, c: i === j ? 'b' : 'c' })).join('')).join('') + cap(560, 290, 'S_xx: d × d,  S_yy: e × e', { s: 15 }) + cap(560, 316, 'S_xy: d × e,  S_yx = S_xyᵀ', { s: 15 }) +
        t(560, 380, 'which combination of x moves', { s: 18, c: 'c', w: 700 }) + t(560, 406, 'most in step with which of y?', { s: 18, c: 'c', w: 700 })) });

  add({ s: 3, ti: 'The criterion, and the answer', b: '3.9 3.10',
    tech: 'Formula: maximise Corr(wᵀx, vᵀy) = wᵀS_xy v / (√(wᵀS_xx w) √(vᵀS_yy v)); equivalently maximise wᵀS_xy v with wᵀS_xx w = 1 and vᵀS_yy v = 1. Step 1: Lagrange gives: w is an eigenvector of S_xx⁻¹S_xy S_yy⁻¹S_yx (d x d), v of S_yy⁻¹S_yx S_xx⁻¹S_xy (e x e); the two share nonzero eigenvalues. Step 2: correction: the eigenvalue λ is the squared correlation: ρ = √λ.',
    mo: ['Maximise a correlation.', 'Two eigenproblems.', 'The eigenvalue is ρ².'],
    vo: "Project x onto a direction w and y onto a direction v, and make the two projections as correlated as possible. Correlation is the covariance, w transpose S x y v, divided by the two standard deviations. Since stretching w or v doesn't change a correlation, you can fix both projected variances at one and just maximise the covariance. {s1} The same Lagrange step as in principal components gives two eigenvector problems: w is an eigenvector of S x x inverse S x y S y y inverse S y x, and v of the mirror-image product. The two matrices have the same nonzero eigenvalues. {s2} And here's a point that's easy to get wrong. The eigenvalue is not the correlation; it's the correlation squared. The canonical correlation is its square root.",
    why: 'The CCA criterion and solution, with the λ = ρ² correction.',
    svg: () => hd('The criterion, and the answer') + t(60, 108, 'maximise', { s: 17, c: 'd' }) + fm(60, 146, 'Corr(wᵀx, vᵀy) =', { s: 22 }) + fm(330, 130, 'wᵀ S_xy v', { s: 22, c: 'c' }) + line(300, 142, 640, 142, 'p', { sw: 1.5 }) + fm(305, 170, '√(wᵀS_xx w) √(vᵀS_yy v)', { s: 20 }) +
      cap(60, 210, 'or: maximise wᵀS_xy v with wᵀS_xx w = 1 and vᵀS_yy v = 1', { s: 16, c: 'i' }) +
      frag(1, fm(60, 280, 'w: eigenvector of  S_xx⁻¹ S_xy S_yy⁻¹ S_yx', { s: 20, c: 'b' }) + cap(640, 278, 'd × d') + fm(60, 318, 'v: eigenvector of  S_yy⁻¹ S_yx S_xx⁻¹ S_xy', { s: 20, c: 'v' }) + cap(640, 316, 'e × e') +
        cap(60, 348, 'same nonzero eigenvalues λ₁ ≥ λ₂ ≥ …', { s: 15 })) +
      frag(2, box(60, 390, 880, 100, 'a', { fo: 0.08 }) + t(80, 428, 'careful: the eigenvalue is the squared correlation', { s: 19, c: 'a', w: 700 }) + fm(80, 466, 'λ = ρ²,   ρ = √λ', { s: 22, c: 'g' })) });

  add({ s: 3, ti: 'Hidden in the mixtures', b: '3.10',
    tech: 'A computed two-view set: x = (x₁, x₂) and y = (y₁, y₂), 3,000 examples, each view a rotation of one shared signal plus independent noise. The 2 x 2 table of raw cross-correlations: 0.32, −0.47 / 0.26, −0.35: none above 0.47. Step 1: CCA: eigenvalues 0.520 and 0.0001; w₁ ∝ (1, 0.78), v₁ ∝ (0.70, −1). Step 2: the scatter of a₁ = w₁ᵀx against b₁ = v₁ᵀy (150 shown): a clear diagonal band.',
    mo: ['No single pair is strongly correlated.', 'CCA finds the combinations.', 'The canonical pair.'],
    vo: "Here's an example with two numbers in each view. Look at the four correlations between an x variable and a y variable: none is stronger than 0.47. You might conclude the two views barely relate. {s1} But CCA finds a combination of the x's, and a combination of the y's, whose top eigenvalue is 0.52. The second is essentially zero. {s2} Plot the first combination of x against the first combination of y, and there's a clear diagonal band. The relationship was there all along, just spread across the variables.",
    why: 'A computed example where CCA reveals what single correlations hide.',
    svg: () => {
      const C = DATA.ccaCorr, rows = [[C[0][2], C[0][3]], [C[1][2], C[1][3]]].map(r => r.map(v => v.toFixed(2)));
      let s = hd('Hidden in the mixtures') + t(152, 108, 'y₁', { a: 'middle', s: 16, c: 'v' }) + t(232, 108, 'y₂', { a: 'middle', s: 16, c: 'v' }) + t(100, 142, 'x₁', { a: 'end', s: 16, c: 'b' }) + t(100, 186, 'x₂', { a: 'end', s: 16, c: 'b' }) +
        mat(108, 114, rows, { cw: 80, rh: 44, s: 20 }) + cap(60, 240, 'raw cross-correlations: none above 0.47', { s: 15, c: 'i' });
      s += frag(1, box(60, 280, 380, 200, 'c', { fo: 0.07 }) + t(80, 314, 'CCA eigenvalues:', { s: 16, w: 700 }) + fm(240, 314, DATA.ccaEig.map(v => v.toFixed(v < 0.01 ? 4 : 3)).join('   '), { s: 18, c: 'c' }) +
        fm(80, 370, `w₁ ∝ (${DATA.ccaW.map(v => v.toFixed(2)).join(', ')})`, { s: 18, c: 'b' }) + fm(80, 404, `v₁ ∝ (${DATA.ccaV.map(v => v.toFixed(2)).join(', ')})`, { s: 18, c: 'v' }) + cap(80, 450, 'one strong pair; the second is ~0', { s: 15 }));
      const M = plane(730, 300, 52);
      return s + frag(2, grid(M, -3.6, 3.6, -3.6, 3.6, { nogrid: 1 }) + DATA.ccaAB.map(p => dot(M, p, 'c', { r: 3.4 })).join('') + t(925, 318, 'a₁ = w₁ᵀx', { a: 'end', s: 15, c: 'b' }) + t(738, 120, 'b₁ = v₁ᵀy', { s: 15, c: 'v' }));
    } });

  add({ s: 3, ti: 'Pause: eigenvalue to correlation', b: '3.11',
    tech: PAUSE + ' The a₁ vs b₁ scatter beside a question card: "The top CCA eigenvalue is 0.52. What is the correlation between a₁ and b₁?" Step 1: ρ = √0.52 ≈ 0.72 (measured on the data: 0.721), and "not 0.52".',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Your turn. The top eigenvalue is 0.52. What's the correlation between the two canonical variates in that scatter? <gap 4> {s1} About 0.72: the square root of 0.52. Measured directly on the data, the correlation is 0.721. If you'd read the eigenvalue as the correlation, you'd have said 0.52, and underestimated how strongly the two views move together.",
    why: 'Practises the λ = ρ² relation on the computed example.',
    svg: () => {
      const M = plane(250, 310, 50);
      return hd('Your turn') + pz() + grid(M, -3.6, 3.6, -3.6, 3.6, { nogrid: 1 }) + DATA.ccaAB.map(p => dot(M, p, 'c', { r: 3.4 })).join('') + cap(430, 328, 'a₁', { a: 'end' }) + cap(258, 136, 'b₁') +
        box(480, 120, 460, 140, 'a', { fo: 0.07 }) + t(500, 160, 'top CCA eigenvalue:  0.52', { s: 22, w: 700 }) + t(500, 214, 'Correlation of a₁ and b₁?', { s: 24, c: 'a', w: 700 }) +
        frag(1, box(480, 290, 460, 170, 'g', { fo: 0.07 }) + fm(500, 340, 'ρ = √0.52 ≈ 0.72', { s: 28, c: 'g' }) + check(840, 340, 'g', 30) + t(500, 386, `measured on the data: ${DATA.ccaRho[0].toFixed(3)}`, { s: 18 }) + t(500, 426, 'not 0.52', { s: 18, c: 'r', w: 700 }));
    } });

  add({ s: 3, ti: 'Canonical variates', b: '3.12',
    tech: 'Formula: aᵢ = wᵢᵀx, bᵢ = vᵢᵀy, i = 1..k, k ≤ min(d, e); in matrix form a = Wᵀx, b = Vᵀy. A correlation grid of (a₁, a₂, b₁, b₂): 0.72 only between a₁ and b₁, the rest ≈ 0 (second pair 0.01). Step 1: how many pairs: keep enough of the eigenvalues λᵢ to cover the correlation, as with the proportion of variance; the pairs (aᵢ, bᵢ) form the new representation, ready for a classifier.',
    mo: ['The canonical variates.', 'How many to keep.'],
    vo: "Keep the top k pairs of directions, and each example becomes a set of pairs of numbers, a sub i and b sub i, called canonical variates. There can be at most as many pairs as the smaller of d and e. They're tidy: different a's are uncorrelated with each other, and each a is correlated only with its own partner b. Here the first pair correlates at 0.72 and the second at just 0.01. {s1} So how many to keep? The same way as with principal components: look at how much of the total each eigenvalue carries, and keep enough to hold on to the correlation. Here, one pair. The pairs then become the new, smaller representation, ready for whatever comes next.",
    why: 'The output of CCA and how to choose k.',
    svg: () => {
      const L = ['a₁', 'a₂', 'b₁', 'b₂'], r = DATA.ccaRho, V = [[1, 0, r[0], 0], [0, 1, 0, r[1]], [r[0], 0, 1, 0], [0, r[1], 0, 1]];
      let s = hd('Canonical variates') + fm(60, 120, 'aᵢ = wᵢᵀx     bᵢ = vᵢᵀy', { s: 24 }) + cap(60, 150, 'i = 1 … k,   k ≤ min(d, e)', { s: 16 }) +
        L.map((l, j) => t(560 + j * 80 + 40, 100, l, { a: 'middle', s: 17, c: j < 2 ? 'b' : 'v', w: 700 })).join('') + L.map((l, i) => t(548, 136 + i * 44, l, { a: 'end', s: 17, c: i < 2 ? 'b' : 'v', w: 700 })).join('') +
        mat(552, 108, V.map((row, i) => row.map((v, j) => i === j ? '1' : v ? v.toFixed(2) : '0')), { cw: 80, rh: 44, s: 18 }) + cap(560, 310, 'uncorrelated except within each pair', { s: 15, c: 'i' });
      return s + frag(1, box(60, 350, 880, 140, 'g', { fo: 0.07 }) + t(80, 388, 'how many pairs?  keep enough of the λᵢ to hold the correlation', { s: 18, w: 700 }) +
        fm(80, 426, `here: λ = ${DATA.ccaEig[0].toFixed(3)}, ${DATA.ccaEig[1].toFixed(4)}   →   one pair`, { s: 18, c: 'g' }) + cap(80, 462, 'the pairs (aᵢ, bᵢ) are the new representation, ready for a classifier', { s: 15 }));
    } });

  add({ s: 3, ti: 'When to use it', b: '3.12',
    tech: 'Two cards. Yes: image and caption: the word "sky" goes with a lot of blue, so the views depend on each other. No: signature and iris scan for the same person: no reason for dependence; reduce each view on its own instead. Step 1: a link card: with y the class label written 1-of-K, CCA gives the same directions as LDA; checked on Iris: the two 2-D subspaces coincide (principal-angle cosines 1.000, 1.000).',
    mo: ['When the views depend on each other.', 'Labels as a second view.'],
    vo: "CCA only makes sense when the two views really depend on each other. Pictures and captions do: the word sky comes with a lot of blue. But a person's signature and the pattern of their iris have no reason to be related. For those, reduce each view separately. {s1} And a neat connection. If the second view is the class label, written as a one-of-K code, CCA finds exactly the same directions as linear discriminant analysis. On the Iris flowers, the two methods give the same plane.",
    why: 'When CCA is appropriate, and its link back to LDA (verified).',
    svg: () => hd('When to use it') + card(60, 100, 420, 200, 'yes: the views depend on each other', [], 'g') + t(80, 166, 'picture and caption:', { s: 18 }) + t(80, 196, '"sky" comes with a lot of blue', { s: 18, c: 'c' }) +
      card(520, 100, 420, 200, 'no: no reason to relate', [], 'r') + t(540, 166, 'signature and iris scan:', { s: 18 }) + t(540, 196, 'independent views', { s: 18, c: 'd' }) + t(540, 250, 'reduce each view on its own', { s: 17, c: 'r', w: 700 }) +
      frag(1, box(60, 340, 880, 140, 'a', { fo: 0.07 }) + t(80, 376, 'y = the class label, written 1-of-K', { s: 18, w: 700 }) + t(80, 410, 'CCA gives the same directions as LDA', { s: 18, c: 'a', w: 700 }) +
        fm(80, 450, `Iris: angle cosines between the two planes ${DATA.ccaLdaCos.map(v => v.toFixed(3)).join(', ')}`, { s: 16, c: 'g' })) });

  /* ============ S4 · Outro ============ */
  add({ s: 4, ti: 'Spread, separation, correlation', b: '3.13',
    tech: 'Three columns: PCA (no labels: keep the spread; eigenvectors of S), LDA (labels: pull the classes apart; eigenvectors of S_W⁻¹S_B; at most K − 1), CCA (two views: line them up; eigenvectors of S_xx⁻¹S_xy S_yy⁻¹S_yx; eigenvalue = ρ²). Step 1: tease: "all straight-line projections. What if the data lies on a curved surface?" Step 2: title.',
    mo: ['Three questions, three eigenproblems.', 'Straight lines only.', 'Pull Apart, Line Up.'],
    vo: "Three projections, three questions. With no labels, principal components keep the spread. With labels, linear discriminant analysis pulls the classes apart, in at most K minus one dimensions. With two views, canonical correlation analysis lines them up, and its eigenvalues are squared correlations. Each one is an eigenvector problem; what changes is the matrix you ask about. {s1} All of them project along straight lines. If the data lies on a curved surface, rolled up or folded, a straight projection squashes it. That calls for something else. {s2} Pull apart, line up.",
    why: 'Recap across the three linear methods, and a tease of nonlinear ones.',
    svg: () => hd('Spread, separation, correlation') + [['PCA', 'no labels', 'keep the spread', 'eigenvectors of S', 'c'], ['LDA', 'labels', 'pull classes apart', 'S_W⁻¹ S_B,  ≤ K − 1 dims', 'a'], ['CCA', 'two views', 'line them up', 'S_xx⁻¹S_xy S_yy⁻¹S_yx,  λ = ρ²', 'v']].map(([a, b, c2, d, c], i) =>
      card(40 + i * 315, 90, 290, 220, a, [], c, { ts: 22 }) + t(60 + i * 315, 160, b, { s: 16, c: 'd' }) + t(60 + i * 315, 200, c2, { s: 20, c, w: 700 }) + fm(60 + i * 315, 250, d, { s: 13 })).join('') +
      frag(1, t(500, 380, 'all straight-line projections: what if the data lies on a curved surface?', { a: 'middle', s: 18, c: 'r' })) +
      frag(2, t(500, 480, 'Pull Apart, Line Up', { a: 'middle', s: 48, c: 'g', w: 800 })) });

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
