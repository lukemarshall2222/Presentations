/* Storyboard data for "Keep the Spread": one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when left out) · b: outline beat ids (OUTLINE.md, part 1)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   Every plot is computed (Iris, 8 x 8 digits, a synthetic 2-D cloud); DATA below is generated. The video stands alone. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, fm, box, pill, arr, line, frag, fragOut, card, check, cross, ring, plane, grid, vec, dot, cells, mat, banner, pl, col } = D;
  const DATA = {"irisTr":[[5.1,3.5,1.4,0.2,0],[4.9,3.0,1.4,0.2,0],[4.7,3.2,1.3,0.2,0],[4.6,3.1,1.5,0.2,0],[5.0,3.6,1.4,0.2,0],[5.4,3.9,1.7,0.4,0],[4.6,3.4,1.4,0.3,0],[5.0,3.4,1.5,0.2,0],[4.4,2.9,1.4,0.2,0],[4.9,3.1,1.5,0.1,0],[5.4,3.7,1.5,0.2,0],[4.8,3.4,1.6,0.2,0],[4.8,3.0,1.4,0.1,0],[4.3,3.0,1.1,0.1,0],[5.8,4.0,1.2,0.2,0],[5.7,4.4,1.5,0.4,0],[5.4,3.9,1.3,0.4,0],[5.1,3.5,1.4,0.3,0],[5.7,3.8,1.7,0.3,0],[5.1,3.8,1.5,0.3,0],[7.0,3.2,4.7,1.4,1],[6.4,3.2,4.5,1.5,1],[6.9,3.1,4.9,1.5,1],[5.5,2.3,4.0,1.3,1],[6.5,2.8,4.6,1.5,1],[5.7,2.8,4.5,1.3,1],[6.3,3.3,4.7,1.6,1],[4.9,2.4,3.3,1.0,1],[6.6,2.9,4.6,1.3,1],[5.2,2.7,3.9,1.4,1],[5.0,2.0,3.5,1.0,1],[5.9,3.0,4.2,1.5,1],[6.0,2.2,4.0,1.0,1],[6.1,2.9,4.7,1.4,1],[5.6,2.9,3.6,1.3,1],[6.7,3.1,4.4,1.4,1],[5.6,3.0,4.5,1.5,1],[5.8,2.7,4.1,1.0,1],[6.2,2.2,4.5,1.5,1],[5.6,2.5,3.9,1.1,1],[6.3,3.3,6.0,2.5,2],[5.8,2.7,5.1,1.9,2],[7.1,3.0,5.9,2.1,2],[6.3,2.9,5.6,1.8,2],[6.5,3.0,5.8,2.2,2],[7.6,3.0,6.6,2.1,2],[4.9,2.5,4.5,1.7,2],[7.3,2.9,6.3,1.8,2],[6.7,2.5,5.8,1.8,2],[7.2,3.6,6.1,2.5,2],[6.5,3.2,5.1,2.0,2],[6.4,2.7,5.3,1.9,2],[6.8,3.0,5.5,2.1,2],[5.7,2.5,5.0,2.0,2],[5.8,2.8,5.1,2.4,2],[6.4,3.2,5.3,2.3,2],[6.5,3.0,5.5,1.8,2],[7.7,3.8,6.7,2.2,2],[7.7,2.6,6.9,2.3,2],[6.0,2.2,5.0,1.5,2]],"toy":[[0.39,0.48],[0.33,-0.3],[0.11,-0.5],[0.18,1.03],[-0.05,-0.35],[1.05,0.9],[0.87,-0.02],[0.23,0.65],[-1.27,-0.95],[-1.81,-1.8],[-2.02,-1.25],[-1.36,-0.55],[0.73,0.38],[-2.87,-1.93],[0.37,0.35],[-1.52,-1.11],[-0.67,-0.83],[2.16,0.8],[0.18,0.73],[-0.31,-0.18],[0.6,0.46],[-1.25,-0.6],[2.77,0.69],[1.62,1.08],[-0.97,0.78],[1.85,0.38],[0.41,0.67],[0.02,0.51],[0.19,0.6],[2.65,1.17],[0.88,0.28],[0.97,-0.12],[-0.28,-0.22],[1.4,1.6],[-1.15,-1.1],[1.91,-0.09],[-0.15,-0.08],[2.02,1.67],[0.11,-0.1],[-0.3,0.86]],"toyMean":[0.2,0.1],"toyEig":[2.163,0.229],"toyV":[[0.86,-0.511],[0.511,0.86]],"toyVarCurve":[[0,1.659],[3,1.745],[6,1.825],[9,1.899],[12,1.964],[15,2.022],[18,2.07],[21,2.108],[24,2.137],[27,2.155],[30,2.163],[33,2.16],[36,2.147],[39,2.123],[42,2.089],[45,2.046],[48,1.993],[51,1.931],[54,1.861],[57,1.784],[60,1.701],[63,1.612],[66,1.518],[69,1.421],[72,1.321],[75,1.22],[78,1.119],[81,1.019],[84,0.92],[87,0.825],[90,0.734],[93,0.647],[96,0.567],[99,0.494],[102,0.428],[105,0.371],[108,0.323],[111,0.284],[114,0.255],[117,0.237],[120,0.229],[123,0.232],[126,0.245],[129,0.269],[132,0.303],[135,0.347],[138,0.4],[141,0.461],[144,0.531],[147,0.608],[150,0.692],[153,0.781],[156,0.874],[159,0.971],[162,1.071],[165,1.172],[168,1.273],[171,1.374],[174,1.472],[177,1.567],[180,1.659]],"irisEig":[2.918,0.914,0.147,0.021],"irisRawEig":[4.228,0.243,0.078,0.024],"irisVar":[0.686,0.19,3.116,0.581],"digPov":[0.149,0.285,0.403,0.487,0.545,0.594,0.637,0.674,0.707,0.738,0.762,0.785,0.803,0.821,0.835,0.849,0.863,0.875,0.885,0.894,0.903,0.911,0.919,0.926,0.933,0.939,0.945,0.95,0.955,0.959,0.963,0.966,0.97,0.973,0.976,0.979,0.982,0.984,0.986,0.988],"digEigFrac":[0.1489,0.1362,0.1179,0.0841,0.0578,0.0492,0.0432,0.0366,0.0335,0.0308,0.0237,0.0227,0.0182,0.0177,0.0147,0.0141,0.0132,0.0125,0.0102,0.0091,0.0089,0.008,0.0077,0.0072,0.007,0.006,0.0058,0.0052,0.0049,0.0043,0.0037,0.0035,0.0034,0.0033,0.0031,0.0029,0.0026,0.0023,0.0022,0.0021],"digPC":[[5.7,12.5,7],[3.4,4.8,5],[5.7,10.4,7],[12.4,19.4,1],[15.1,-15.9,6],[2.0,-4.6,5],[25.7,-4.4,4],[-16.8,-12.8,5],[9.1,10.9,5],[-25.1,-2.2,3],[-17.0,-6.5,3],[2.3,-7.6,9],[5.6,-18.8,0],[2.9,2.3,7],[2.7,-13.7,0],[16.6,-7.1,6],[13.1,-11.2,6],[21.2,1.8,6],[-19.5,-13.9,9],[-18.7,1.5,3],[-22.3,-11.0,9],[0.0,17.9,7],[22.6,4.8,4],[-16.5,-12.0,9],[-4.5,21.5,5],[-19.5,-4.3,3],[-14.4,-8.6,9],[-17.4,-12.2,3],[-7.0,-2.6,8],[19.5,-2.3,6],[15.8,-13.0,0],[17.9,1.8,6],[-3.8,21.5,3],[19.4,-10.9,6],[4.5,18.1,7],[10.5,-24.8,6],[14.0,-15.7,6],[0.4,-5.3,8],[24.1,0.5,4],[-26.4,-1.4,3],[-0.1,8.3,9],[0.4,-13.8,0],[3.4,-24.6,0],[12.7,12.1,1],[-5.0,2.1,5],[18.8,-2.4,6],[-0.1,14.8,8],[28.4,-12.3,4],[-10.6,-6.6,5],[-13.7,-9.3,9],[12.8,11.3,1],[22.1,8.1,4],[-3.4,9.7,5],[21.3,-1.0,4],[18.4,-15.2,6],[-3.3,-19.7,0],[-0.0,18.6,7],[10.4,6.8,8],[-3.4,8.8,8],[14.8,-17.1,6],[-20.9,-3.1,3],[1.7,10.4,7],[-0.9,16.8,7],[12.6,13.1,1],[-11.4,-9.7,3],[11.7,-18.6,6],[25.2,-0.2,4],[-10.0,11.6,2],[22.7,-3.6,4],[10.0,-17.0,0],[15.0,0.7,4],[8.8,18.6,1],[10.7,22.2,1],[-21.7,-13.2,9],[-20.9,-2.2,3],[10.0,17.4,1],[-3.4,-1.8,8],[-13.7,5.1,2],[-13.0,3.6,2],[28.2,-9.6,4],[14.5,-20.7,6],[-8.9,1.0,2],[21.1,-9.4,6],[-6.0,11.2,5],[-3.2,-3.5,8],[-0.2,20.9,7],[3.6,18.0,8],[-8.6,-18.1,0],[-0.3,-6.4,8],[-0.0,16.0,7],[18.9,-16.7,6],[4.9,-19.3,0],[-5.0,-5.0,5],[-2.4,4.9,2],[-11.9,-11.5,9],[10.8,21.9,1],[-18.0,-13.7,9],[-5.4,12.6,2],[-11.9,-2.3,5],[-4.8,-1.5,8],[-0.3,-19.4,0],[12.4,7.5,5],[-2.4,11.7,7],[-9.2,0.4,2],[19.0,-18.4,6],[-12.0,-2.3,8],[-6.1,4.8,9],[20.5,-6.3,6],[-16.0,6.3,2],[-11.1,-13.3,9],[-8.1,-12.2,5],[-21.2,-10.5,9],[20.5,2.1,4],[-19.4,-7.9,3],[-12.5,-4.1,8],[-21.4,-7.4,3],[6.3,2.2,5],[2.8,7.3,1],[-2.5,20.4,1],[5.3,0.3,9],[-13.9,-9.7,3],[-8.0,17.1,7],[18.4,-13.4,6],[1.7,13.3,8],[-0.8,9.2,1],[-5.6,-3.3,8],[-0.9,-22.7,0],[-19.0,9.2,2],[17.3,14.2,1],[-9.8,-1.4,2],[15.1,4.3,4],[6.3,11.3,7],[3.5,3.6,8],[6.4,8.0,7],[3.0,9.2,2],[-1.0,-20.7,0],[-0.4,-13.6,5],[12.0,-9.0,6],[12.6,20.2,1],[6.7,11.7,2],[29.1,-4.5,4],[-13.7,-5.6,2],[-3.6,-24.9,0],[-1.4,-18.2,0],[-9.3,15.1,5],[-14.1,-11.2,9],[-2.3,-9.2,8],[-16.4,12.4,2],[-5.9,-8.7,8],[16.5,9.8,4],[14.4,-3.2,4],[3.7,-21.7,0],[7.4,26.3,1],[-20.5,-3.3,3],[1.0,-5.0,8],[-15.0,3.7,2],[19.7,-12.8,6],[24.5,-1.3,6],[18.4,-13.5,6],[4.1,16.2,7]],"digX":[0.0,1.0,8.0,12.0,15.0,14.0,4.0,0.0,0.0,3.0,11.0,8.0,8.0,12.0,12.0,0.0,0.0,0.0,0.0,0.0,2.0,13.0,7.0,0.0,0.0,0.0,0.0,2.0,15.0,12.0,1.0,0.0,0.0,0.0,0.0,0.0,13.0,5.0,0.0,0.0,0.0,0.0,0.0,0.0,9.0,13.0,0.0,0.0,0.0,0.0,7.0,8.0,14.0,15.0,0.0,0.0,0.0,0.0,14.0,15.0,11.0,2.0,0.0,0.0],"digRec":{"1":[0.0,0.6,9.5,14.4,12.5,7.6,1.5,0.1,0.0,4.3,15.1,9.1,11.2,12.4,2.1,0.0,0.0,4.1,8.3,2.8,10.4,10.9,1.2,0.0,0.0,1.2,4.2,9.5,13.9,8.4,1.3,0.0,0.0,0.0,0.6,5.9,8.7,8.0,2.5,0.0,0.0,0.0,1.1,2.5,3.6,8.0,4.2,0.0,0.0,0.9,8.6,7.8,7.4,11.4,4.9,0.2,0.0,0.5,10.1,14.8,12.0,8.5,2.8,0.6],"2":[0.0,0.7,9.7,14.5,12.7,8.2,1.8,0.1,0.0,4.4,14.8,9.2,11.6,12.6,2.4,0.0,0.0,4.0,7.4,3.1,11.4,11.0,1.1,0.0,0.0,0.9,3.4,10.1,15.1,8.2,1.0,0.0,0.0,0.0,0.2,7.1,10.0,7.3,1.9,0.0,0.0,0.0,0.5,3.7,5.0,6.9,3.2,0.0,0.0,0.8,7.9,8.3,7.8,10.1,4.3,0.2,0.0,0.6,10.4,14.7,11.1,7.7,2.7,0.6],"5":[0.0,0.5,8.4,13.1,14.7,12.1,3.6,0.4,0.0,3.5,14.3,8.3,11.2,16.0,4.7,0.3,0.0,3.7,7.9,1.4,9.4,15.1,3.2,0.1,0.0,1.7,4.6,8.6,14.7,12.9,3.2,0.0,0.0,0.0,0.9,5.2,9.4,10.5,3.3,0.0,0.0,0.0,0.0,1.5,6.1,8.4,2.0,0.0,0.0,0.6,4.9,6.3,8.5,8.4,0.8,0.0,0.0,0.4,9.2,13.9,8.6,3.7,0.1,0.1],"10":[0.0,0.8,9.5,12.3,16.0,14.9,4.6,0.5,0.0,3.8,12.6,8.0,10.7,16.0,6.1,0.4,0.0,2.3,2.8,0.0,6.6,11.9,3.6,0.1,0.0,0.7,0.0,2.2,9.2,7.9,1.9,0.0,0.0,0.3,0.0,2.3,11.7,10.1,1.5,0.0,0.0,1.2,0.0,0.5,10.5,12.7,0.5,0.0,0.0,1.2,4.9,5.6,13.5,11.7,0.3,0.0,0.0,0.8,10.5,14.1,10.0,3.7,0.6,0.7],"21":[0.0,0.7,9.0,12.8,13.3,14.0,6.0,0.9,0.0,2.8,11.4,7.4,6.2,14.1,9.2,0.8,0.0,1.1,0.7,0.0,4.6,12.3,6.5,0.3,0.0,0.0,0.0,4.5,12.3,10.1,3.5,0.0,0.0,0.1,0.0,2.1,11.6,8.7,0.5,0.0,0.0,1.3,0.0,0.0,10.4,12.6,0.0,0.0,0.0,1.7,8.2,8.4,15.4,14.3,0.0,0.1,0.0,0.7,9.8,15.1,10.6,3.2,0.2,1.0],"64":[0.0,1.0,8.0,12.0,15.0,14.0,4.0,0.0,0.0,3.0,11.0,8.0,8.0,12.0,12.0,0.0,0.0,0.0,0.0,0.0,2.0,13.0,7.0,0.0,0.0,0.0,0.0,2.0,15.0,12.0,1.0,0.0,0.0,0.0,0.0,0.0,13.0,5.0,0.0,0.0,0.0,0.0,0.0,0.0,9.0,13.0,0.0,0.0,0.0,0.0,7.0,8.0,14.0,15.0,0.0,0.0,0.0,0.0,14.0,15.0,11.0,2.0,0.0,0.0]},"xor":[[0.61,0.62,1],[0.03,-0.43,0],[-0.89,-0.23,1],[-0.18,-0.91,1],[-0.9,1.0,0],[0.3,-0.53,0],[-0.13,0.95,0],[0.8,0.69,1],[-0.22,-0.01,1],[0.35,-0.88,0],[0.11,-0.46,0],[0.76,-0.87,0],[0.36,0.74,1],[-0.55,0.79,0],[0.74,-0.96,0],[0.41,-1.0,0],[0.01,-0.13,0],[-0.59,-0.35,1],[0.61,-0.37,0],[-0.7,0.4,0],[-0.1,0.6,0],[-0.53,-0.36,1],[0.6,0.01,1],[0.01,-0.53,0],[-0.97,0.87,0],[-0.83,0.69,0],[-0.26,0.9,0],[-0.2,0.87,0],[0.11,-0.52,0],[0.48,0.35,1],[0.37,-0.07,0],[-0.56,0.28,0],[-0.79,0.38,0],[0.27,-0.25,0],[0.6,-0.61,0],[-0.22,0.6,0],[-0.24,0.43,0],[0.23,0.88,1],[0.98,0.45,1],[0.62,-0.69,0],[0.43,0.7,1],[-0.2,0.11,0],[-0.04,0.92,0],[-0.37,-0.2,1],[-1.0,-0.16,1],[0.26,0.87,1],[0.85,-0.35,0],[0.98,-0.62,0],[0.65,-0.69,0],[-0.19,-0.85,1],[0.72,0.66,1],[-0.72,0.05,0],[-0.48,-0.02,1],[0.11,-0.79,0],[0.73,-0.44,0],[-0.11,-0.89,1],[-0.99,-0.61,1],[-0.32,0.86,0],[0.78,-0.04,0],[-0.09,0.33,0]]};

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'Why fewer inputs', fam: 'pe' },
    { id: 'S2', name: 'Choosing a subset', fam: 'em' },
    { id: 'S3', name: 'Directions of spread', fam: 'se' },
    { id: 'S4', name: 'How many to keep', fam: 'ac' },
    { id: 'S5', name: 'Cautions and reconstruction', fam: 'er' },
    { id: 'S6', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  const add = f => F.push(f);
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const pz = () => ring(930, 62, 4, { l: 'pause · 4 s' });
  const PAUSE = 'Pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  const CL = ['b', 'a', 'v'];                 // Iris species: setosa blue, versicolor gold, virginica lilac
  const SP = ['setosa', 'versicolor', 'virginica'];
  const FN = ['sepal length', 'sepal width', 'petal length', 'petal width'];
  const DC = ['b', 'a', 'c', 'v', 'l', 'r', 'g', '#f0845a', 's', 'i']; // digit classes 0–9
  const circ = (x, y, r, c, o = {}) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${o.fill === 'none' ? 'none' : col(o.fill || c)}" fill-opacity="${o.fo != null ? o.fo : 0.85}" stroke="${col(c)}" stroke-width="${o.sw || 0}"${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
  const legend = (x, y) => SP.map((s, i) => circ(x, y + i * 22, 6, CL[i]) + t(x + 14, y + 5 + i * 22, s, { s: 14, c: CL[i] })).join('');
  // an 8 x 8 digit as grey cells (values 0..16)
  const digit = (x, y, v, c = 9, o = {}) => v.map((p, i) => `<rect x="${x + (i % 8) * c}" y="${y + Math.floor(i / 8) * c}" width="${c}" height="${c}" fill="#ebe7e0" fill-opacity="${(Math.max(0, p) / 16).toFixed(2)}"/>`).join('') +
    `<rect x="${x}" y="${y}" width="${8 * c}" height="${8 * c}" fill="none" stroke="${col(o.c || 'k')}" stroke-width="1.5"/>`;
  const DIG = DATA.digX;

  // the 2-D cloud: mean, eigenvectors, eigenvalues
  const TOY = DATA.toy, TM = DATA.toyMean, [L1, L2] = DATA.toyEig, V = DATA.toyV;
  const W1 = [V[0][0], V[1][0]], W2 = [V[0][1], V[1][1]];
  const proj = (p, w, m = TM) => { const k = (p[0] - m[0]) * w[0] + (p[1] - m[1]) * w[1]; return [m[0] + k * w[0], m[1] + k * w[1]]; };
  const cloud = (M, c = 'b', o = {}) => TOY.map(p => dot(M, p, c, { r: o.r || 4.5 })).join('');

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'Sixty-four numbers, or four', b: '1.1',
    tech: 'Left: one handwritten 3 as an 8 x 8 grid of grey cells, caption "64 inputs". Right: an Iris flower card with four numbers (sepal length, sepal width, petal length, petal width), caption "4 inputs". Step 1: under both, four cost pills appear: memory and time · examples needed · variance · cost to measure.',
    mo: ['A digit is 64 numbers; a flower is 4.', 'Every input has a price.'],
    vo: "Here's a handwritten three, scanned as an eight by eight grid. To a learning algorithm, it's sixty-four numbers. And here's a flower, measured four ways: the length and width of its sepals and its petals. Four numbers. {s1} Every one of those inputs has a price. More inputs means more memory and more time, more examples before the model can be trusted, more room for the model to fit noise, and sometimes a real cost just to measure them. So it's worth asking: do we need them all?",
    why: 'Sets up the cost of dimensions with the two datasets the video uses throughout.',
    svg: () => hd('How many inputs do you need?') + digit(120, 110, DIG, 22, { c: 's' }) + cap(120, 310, '64 inputs: one per pixel', { s: 17, c: 'i' }) +
      card(560, 120, 360, 170, 'one Iris flower', ['sepal length   5.1 cm', 'sepal width    3.5 cm', 'petal length   1.4 cm', 'petal width    0.2 cm'], 'v', { bs: 17, lh: 28 }) + cap(560, 310, '4 inputs', { s: 17, c: 'i' }) +
      frag(1, pill(90, 380, 'memory and time', 'b', { s: 16 }) + pill(290, 380, 'examples needed', 'a', { s: 16 }) + pill(500, 380, 'room to fit noise', 'r', { s: 16 }) + pill(715, 380, 'cost to measure', 'c', { s: 16 }) +
        t(500, 470, 'do we need them all?', { a: 'middle', s: 26, c: 'i', w: 700 })) });

  add({ s: 0, ti: 'Title: Keep the Spread', b: '1.1',
    tech: 'Title "Keep the Spread" large; subtitle "Choosing fewer inputs, or building better ones". Step 1: two routes as cards joined to a fork: select (keep k of the d inputs) and extract (make k new inputs from all d), with "principal components" under extract.',
    mo: ['Keep the Spread.', 'Two routes.'],
    vo: "Keep the Spread. {s1} There are two ways to cut down. You can select: keep a few of the inputs you already have and throw the rest away. Or you can extract: build a small number of new inputs, each a combination of all the old ones. We'll do one method of each: choosing a subset greedily, and principal components.",
    why: 'Names the two routes and the two methods of this video.',
    svg: () => t(500, 150, 'Keep the Spread', { a: 'middle', s: 60, w: 800 }) + t(500, 200, 'Choosing fewer inputs, or building better ones', { a: 'middle', s: 22, c: 'd' }) +
      frag(1, line(500, 240, 500, 280, 's') + line(260, 280, 740, 280, 's') + arr(260, 280, 260, 320, 's') + arr(740, 280, 740, 320, 's') +
        box(110, 325, 300, 120, 'a', { fo: 0.1 }) + t(260, 365, 'select', { a: 'middle', s: 26, c: 'a', w: 800 }) + t(260, 400, 'keep k of the d inputs', { a: 'middle', s: 17 }) + t(260, 428, 'subset selection', { a: 'middle', s: 15, c: 'd' }) +
        box(590, 325, 300, 120, 'c', { fo: 0.1 }) + t(740, 365, 'extract', { a: 'middle', s: 26, c: 'c', w: 800 }) + t(740, 400, 'k new inputs from all d', { a: 'middle', s: 17 }) + t(740, 428, 'principal components', { a: 'middle', s: 15, c: 'd' })) });

  /* ============ S1 · Why fewer inputs ============ */
  add({ s: 1, ti: 'Five reasons to cut', b: '1.2',
    tech: 'Five cards in a row-wrap, landing one per step: 1 cheaper to train and to use; 2 an input you drop is one you never measure; 3 simpler models vary less on small samples; 4 a few features can be read as hidden causes; 5 two dimensions can be plotted.',
    mo: ['The question.', 'Cheaper.', 'Not measured.', 'Steadier.', 'Interpretable.', 'Plottable.'],
    vo: "Why bother, if a good learner could just ignore what it doesn't need? Five reasons. {s1} Most algorithms cost more with every input, in training and again every time you use the model. {s2} An input you've dropped is one you never have to measure. {s3} Simpler models are steadier: on a small sample they vary less with its particular noise and outliers. {s4} If a few features explain the data, they may stand for hidden causes, and that's knowledge. {s5} And if two dimensions are enough, you can simply plot the data and look.",
    why: 'The motivation, kept to one line each.',
    svg: () => hd('Why fewer inputs?') +
      [['1', 'cheaper', 'to train, and every time\nthe model is used', 'b'], ['2', 'never measured', 'a dropped input costs\nnothing to collect', 'a'], ['3', 'steadier', 'less variance on a\nsmall, noisy sample', 'g'],
       ['4', 'interpretable', 'a few features can stand\nfor hidden causes', 'v'], ['5', 'plottable', 'in two dimensions\nyou can look', 'c']].map(([n, h, b, c], i) => {
        const x = 40 + (i % 3) * 315, y = 95 + Math.floor(i / 3) * 200;
        return frag(i + 1, box(x, y, 290, 170, c, { fo: 0.08 }) + t(x + 20, y + 44, n, { s: 34, c, w: 800 }) + t(x + 60, y + 42, h, { s: 22, w: 700 }) + t(x + 22, y + 90, b, { s: 17, c: 'd' }));
      }).join('') });

  add({ s: 1, ti: 'Select or extract', b: '1.2',
    tech: 'A data matrix N x d (rows = instances, columns x1..x4). Step 1: selection: columns 3 and 4 lit gold, 1 and 2 struck through; caption "keep k of d columns". Step 2: extraction: two new columns as formulas, z₁ = 0.36x₁ − 0.08x₂ + 0.86x₃ + 0.36x₄ and z₂ = 0.66x₁ + 0.73x₂ − 0.17x₃ − 0.08x₄ (the first two principal components of raw Iris); caption "each z mixes all d inputs".',
    mo: ['The data as a table.', 'Selection keeps columns.', 'Extraction builds new ones.'],
    vo: "Picture the data as a table: one row per example, one column per input. {s1} Selection keeps some columns and deletes the others. The survivors are still the original measurements, so you know exactly what they mean. {s2} Extraction builds new columns, each a weighted mix of all the old ones. You keep k new columns instead of d old ones. They can capture more, but each one is a blend, not a measurement.",
    why: 'Makes the select / extract distinction concrete before either method.',
    svg: () => {
      const rows = [['5.1', '3.5', '1.4', '0.2'], ['7.0', '3.2', '4.7', '1.4'], ['6.3', '3.3', '6.0', '2.5'], ['5.8', '2.7', '5.1', '1.9'], ['…', '…', '…', '…']];
      return hd('Select or extract') + [0, 1, 2, 3].map(j => t(106 + j * 76, 108, 'x' + '₁₂₃₄'[j], { a: 'middle', s: 18, c: 'd' })).join('') + mat(60, 120, rows, { cw: 76, rh: 44, s: 18 }) + cap(60, 380, 'one row per example, one column per input') +
        frag(1, box(212, 116, 156, 240, 'a', { fo: 0.1, rx: 6 }) + line(64, 140, 208, 340, 'r', { sw: 2.5 }) + line(208, 140, 64, 340, 'r', { sw: 2.5 }) + t(440, 170, 'select', { s: 24, c: 'a', w: 800 }) + t(440, 202, 'keep k of the d columns', { s: 17 }) + t(440, 228, 'still the original measurements', { s: 15, c: 'd' })) +
        frag(2, t(440, 290, 'extract', { s: 24, c: 'c', w: 800 }) + t(440, 322, 'k new columns, each a mix of all d inputs', { s: 17 }) +
          fm(440, 370, 'z₁ = 0.36x₁ − 0.08x₂ + 0.86x₃ + 0.36x₄', { s: 18, c: 'c' }) + fm(440, 404, 'z₂ = 0.66x₁ + 0.73x₂ − 0.17x₃ − 0.08x₄', { s: 18, c: 'c' }) + cap(440, 436, 'the weights here come from PCA on the raw Iris data', { s: 14 }));
    } });

  /* ============ S2 · Choosing a subset ============ */
  add({ s: 2, ti: 'Forward selection', b: '1.3',
    tech: 'A loop diagram: F = ∅ → for every unused input xi, train with F ∪ {xi} and measure error on the validation set → add the best one → did the error go down? yes: loop; no: stop. Step 1: a split bar: training data | validation data, caption "judge on data the model did not train on". Step 2: a small note: "backward selection: start with all, remove one at a time".',
    mo: ['Start empty; add the best; repeat.', 'Judge on a validation set.', 'Or go backward.'],
    vo: "The simplest way to choose a subset is forward selection. Start with no inputs at all. Try each unused input in turn: add it, train the model, and measure the error. Keep the one that helps most. Then do it again with the inputs that are left, and stop when adding anything no longer lowers the error, or lowers it too little to be worth it. {s1} The error has to be measured on a validation set, data the model didn't train on. Training error almost always drops as you add inputs. Validation error tells you whether the model actually got better. {s2} Backward selection runs the other way: start with everything and remove one input at a time.",
    why: 'The algorithm, with the validation set as the point that matters.',
    svg: () => hd('Forward selection') + box(60, 90, 220, 60, 'a', { l: 'F = { }  (no inputs)', ls: 17 }) + arr(280, 120, 340, 120, 's') +
      box(340, 80, 330, 80, 'b', { fo: 0.1 }) + t(360, 110, 'for each unused input xᵢ:', { s: 17, w: 700 }) + t(360, 138, 'train with F + xᵢ, measure the error', { s: 16 }) +
      arr(505, 160, 505, 200, 's') + box(380, 200, 250, 56, 'g', { l: 'add the best one to F', ls: 17 }) + arr(505, 256, 505, 296, 's') +
      box(380, 296, 250, 60, 'v', { l: 'did the error drop enough?', ls: 16 }) + t(650, 320, 'yes: repeat', { s: 15, c: 'g', w: 700 }) + `<path d="M630 326 H720 V120 H676" fill="none" stroke="${col('g')}" stroke-width="2"/>` +
      arr(380, 326, 300, 326, 'r') + t(240, 332, 'no: stop', { a: 'middle', s: 16, c: 'r', w: 700 }) +
      frag(1, box(60, 400, 560, 40, 'b', { fo: 0.2, rx: 4, l: 'training data', ls: 15 }) + box(620, 400, 320, 40, 'a', { fo: 0.2, rx: 4, l: 'validation data', ls: 15 }) + cap(60, 470, 'measure the error on data the model did not train on', { s: 16, c: 'i' })) +
      frag(2, cap(60, 510, 'backward selection: start with every input and remove one at a time', { s: 16, c: 'a' })) });

  add({ s: 2, ti: 'Iris, one input at a time', b: '1.3',
    tech: 'Four strip plots, one per input (sepal length, sepal width, petal length, petal width), of the 60 training flowers, coloured by species and jittered by row. Right: the validation accuracy of a nearest-mean classifier using that input alone: 0.76, 0.58, 0.92, 0.94 (typing in, step 1). Step 2: petal width lit green, "goes in first".',
    mo: ['The training flowers, one input at a time.', 'Validation accuracy of each.', 'Petal width wins.'],
    vo: "Let's run it on the Iris data: a hundred and fifty flowers from three species, four measurements each. Twenty flowers of each species train the model, and the other thirty test it. The model is the simplest one there is: compute each species' average, and assign a flower to the nearest average. {s1} Using one input at a time, the validation accuracies are 0.76, 0.58, 0.92, and 0.94. You can see why: the sepal widths overlap badly, while the petal measurements pull the species apart. {s2} So petal width goes in first.",
    why: 'The first round of forward selection on real data, with numbers recomputed.',
    svg: () => {
      const R = [[4.2, 8], [1.9, 4.5], [0.8, 7.1], [0, 2.6]], acc = ['0.76', '0.58', '0.92', '0.94'];
      let s = hd('Iris, one input at a time') + SP.map((sp, i) => circ(220 + i * 150, 520, 6, CL[i]) + t(234 + i * 150, 525, sp, { s: 14, c: CL[i] })).join('');
      FN.forEach((f, j) => {
        const y = 140 + j * 95, x0 = 210, x1 = 720, sx = v => x0 + (v - R[j][0]) / (R[j][1] - R[j][0]) * (x1 - x0);
        s += t(40, y + 6, f, { s: 17, w: 600 }) + line(x0, y + 22, x1, y + 22, 'k', { sw: 1.5 }) +
          DATA.irisTr.map(r => circ(sx(r[j]).toFixed(1), y - 10 + r[4] * 12, 4.5, CL[r[4]], { fo: 0.75 })).join('') +
          frag(1, t(790, y + 10, acc[j], { s: 26, m: 1, c: j === 3 ? 'g' : 'i', w: 700 }));
      });
      return s + frag(1, t(790, 118, 'accuracy', { s: 14, c: 'd' })) + frag(2, box(30, 405, 930, 70, 'g', { fo: 0.06, rx: 8 }) + t(870, 450, '← first', { s: 18, c: 'g', w: 700 }));
    } });

  add({ s: 2, ti: 'A second input, then stop', b: '1.3',
    tech: 'Left: scatter of the training flowers, petal length (x) vs petal width (y), species coloured. Right: a table of rounds. Round 2 with petal width: + sepal length 0.87, + sepal width 0.92, + petal length 0.96 ✓. Step 1: round 3: + sepal length 0.94, + sepal width 0.94: lower, stop ✗. Step 2: a green note "all four inputs: 0.94; two do better than four".',
    mo: ['Pairs with petal width.', 'A third input does not help: stop.', 'Two beat four.'],
    vo: "Second round. Keep petal width and try adding each of the others. With sepal length, 0.87. With sepal width, 0.92. With petal length, 0.96. Petal length goes in, and in this plot of the two petal measurements, the species sit in three tidy groups. {s1} Third round: adding either sepal measurement gives 0.94, which is worse. So we stop, with two inputs. {s2} And here's the twist: using all four inputs also gives 0.94. Throwing away half the measurements made the classifier better.",
    why: 'Shows the stopping rule and the payoff: fewer inputs, higher validation accuracy.',
    svg: () => {
      const M = plane(90, 470, 1);
      const sx = v => 90 + (v - 0.8) / 6.3 * 380, sy = v => 470 - v / 2.6 * 330;
      let s = hd('A second input, then stop') + line(90, 470, 470, 470, '#4a505c', { sw: 1.5 }) + line(90, 470, 90, 130, '#4a505c', { sw: 1.5 }) +
        cap(470, 494, 'petal length', { a: 'end' }) + cap(98, 132, 'petal width') +
        DATA.irisTr.map(r => circ(sx(r[2]).toFixed(1), sy(r[3]).toFixed(1), 5, CL[r[4]], { fo: 0.75 })).join('') + legend(120, 178);
      const row = (y, l, a, c = 'i') => t(560, y, l, { s: 17 }) + t(900, y, a, { s: 20, m: 1, a: 'end', c, w: 700 });
      s += t(540, 120, 'petal width +', { s: 15, c: 'd', w: 700 }) + row(152, 'sepal length', '0.87') + row(182, 'sepal width', '0.92') + row(212, 'petal length', '0.96', 'g') + check(930, 212, 'g', 22);
      s += frag(1, t(540, 266, 'petal width + petal length +', { s: 15, c: 'd', w: 700 }) + row(298, 'sepal length', '0.94', 'r') + row(328, 'sepal width', '0.94', 'r') + t(560, 366, 'worse than 0.96: stop', { s: 17, c: 'r', w: 700 }));
      s += frag(2, box(530, 400, 420, 80, 'g', { fo: 0.08 }) + t(550, 432, 'all four inputs:  0.94', { s: 18, m: 1, w: 700 }) + t(550, 462, 'two inputs did better than four', { s: 17, c: 'g', w: 700 }));
      return s;
    } });

  add({ s: 2, ti: 'Cheap, greedy, and fickle', b: '1.4',
    tech: 'Three panels. 1 cost: d + (d − 1) + … trainings, "about d²"; for d = 4 to 2 inputs, 4 + 3 = 7. Step 1: 2 greedy: two inputs useless alone, strong together, can be missed; fixes: add several at a time, backtrack, floating search (more cost). Step 2: 3 fickle: the result depends on the classifier, and on a small sample on the split: two other random splits pick petal length first (0.98 and 0.99, against 0.97 for petal width).',
    mo: ['The cost.', 'Greedy.', 'Depends on the classifier and the split.'],
    vo: "Three things to know about this procedure. First, it's cheap-ish. Going from d inputs to k takes d trainings, then d minus one, and so on: about d squared in all, instead of trying all two to the d subsets. {s1} Second, it's greedy. It looks one input at a time, so two inputs that are useless alone but powerful together may never get picked. You can add several at a time, or allow it to remove inputs it added earlier, but each fix costs more training. {s2} And third, the answer depends on the classifier you used, and on a small dataset, even on how you split it. With two other random splits of the same flowers, petal length goes in first instead. Average over several splits before you trust a choice.",
    why: 'The limitations, including the split dependence, verified on resampled Iris.',
    svg: () => hd('Cheap, greedy, and fickle') +
      card(40, 90, 290, 330, 'cost', [], 'b') + t(60, 160, 'd + (d−1) + … trainings', { s: 17, m: 1 }) + t(60, 200, 'about d², not 2ᵈ', { s: 20, w: 700, c: 'b' }) + t(60, 250, 'Iris, 4 → 2 inputs:', { s: 16, c: 'd' }) + t(60, 280, '4 + 3 = 7 trainings', { s: 18, m: 1 }) +
      frag(1, card(355, 90, 290, 330, 'greedy', [], 'a') + t(375, 160, 'one input at a time,', { s: 17 }) + t(375, 186, 'so a pair that only works', { s: 17 }) + t(375, 212, 'together can be missed', { s: 17 }) +
        t(375, 268, 'fixes, each costlier:', { s: 15, c: 'd' }) + t(375, 296, '· add several at once', { s: 16 }) + t(375, 322, '· allow removals (floating)', { s: 16 })) +
      frag(2, card(670, 90, 290, 330, 'fickle', [], 'r') + t(690, 160, 'depends on the classifier', { s: 17 }) + t(690, 196, 'and, on small data,', { s: 17 }) + t(690, 222, 'on the split:', { s: 17 }) +
        t(690, 270, 'split A: petal length 0.98', { s: 15, m: 1 }) + t(690, 296, 'split B: petal length 0.99', { s: 15, m: 1 }) + cap(690, 318, '(petal width: 0.97 in both)', { s: 13 }) + t(690, 340, 'average over several splits', { s: 16, c: 'g', w: 700 })) });

  add({ s: 2, ti: 'Pause: a pair that only works together', b: '1.5',
    tech: 'Left: a scatter of 60 points in the square [−1, 1]², coloured by class = sign(x₁·x₂): gold in quadrants I and III, blue in II and IV. Under it, two strip projections onto x₁ and onto x₂: both mixed. Question card: "Each input alone is useless; together they are perfect. Does forward selection find them?" Ring. Step 1: answer: no; alone each scores at chance, so neither is ever added; ✗ on the loop.',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Here's a dataset with two inputs. The class is gold when both inputs have the same sign, and blue when they differ. Look at either input on its own, along the bottom or the side, and the colours are completely mixed. Together, they decide the class perfectly. Will forward selection find this pair? <gap 4> {s1} No. In the first round each input, alone, does no better than guessing, so adding it doesn't lower the error, and the procedure stops before it ever tries the pair.",
    why: 'Makes the greedy failure concrete; one look at the projections answers it.',
    svg: () => {
      const M = plane(250, 290, 150);
      let s = hd('Your turn') + pz() + line(100, 290, 400, 290, '#4a505c', { sw: 1.5 }) + line(250, 140, 250, 440, '#4a505c', { sw: 1.5 }) + cap(405, 295, 'x₁') + cap(256, 140, 'x₂') +
        DATA.xor.map(r => dot(M, [r[0], r[1]], r[2] ? 'a' : 'b', { r: 5 })).join('') +
        line(100, 480, 400, 480, 'k', { sw: 1.5 }) + DATA.xor.map(r => circ((250 + 150 * r[0]).toFixed(1), 480, 4, r[2] ? 'a' : 'b', { fo: 0.7 })).join('') + cap(250, 510, 'x₁ alone: mixed', { a: 'middle' });
      s += box(470, 120, 470, 150, 'a', { fo: 0.07 }) + t(495, 160, 'Each input alone is useless;', { s: 21, w: 700 }) + t(495, 192, 'together they are perfect.', { s: 21, w: 700 }) + t(495, 236, 'Does forward selection find them?', { s: 21, c: 'a', w: 700 });
      return s + frag(1, box(470, 300, 470, 160, 'r', { fo: 0.07 }) + cross(505, 342, 'r', 30) + t(530, 342, 'No.', { s: 24, c: 'r', w: 800 }) +
        t(495, 380, 'alone, each scores no better than chance,', { s: 17 }) + t(495, 406, 'so neither is ever added, and the', { s: 17 }) + t(495, 432, 'pair is never tried', { s: 17 }));
    } });

  add({ s: 2, ti: 'When no single input will do', b: '1.6',
    tech: 'A face-like 8 x 8 grid on the left with one pixel ringed: "one pixel says almost nothing". Step 1: arrows from many pixels into one new feature box "a weighted mix of many pixels", labelled extraction.',
    mo: ['One pixel says nothing.', 'Combinations do.'],
    vo: "Selection has a deeper limit. In a picture of a face, no single pixel tells you whose face it is. It's the pattern across many pixels together that carries the identity. Keeping a few pixels and discarding the rest would throw that pattern away. {s1} What we want instead are new features, each a weighted mix of many inputs. That's extraction, and the best-known way to do it is principal component analysis.",
    why: 'The bridge from selection to extraction.',
    svg: () => {
      const face = [0, 0, 6, 12, 12, 6, 0, 0, 0, 8, 15, 14, 14, 15, 8, 0, 4, 15, 3, 14, 14, 3, 15, 4, 6, 16, 14, 16, 16, 14, 16, 6, 6, 16, 15, 9, 9, 15, 16, 6, 4, 15, 9, 14, 14, 9, 15, 4, 0, 10, 15, 6, 6, 15, 10, 0, 0, 0, 8, 14, 14, 8, 0, 0];
      return hd('When no single input will do') + digit(90, 110, face, 32, { c: 's' }) + circ(90 + 3.5 * 32, 110 + 2.5 * 32, 22, 'r', { fill: 'none', sw: 3 }) + cap(90, 400, 'one pixel says almost nothing about whose face it is', { s: 16, c: 'i' }) +
        frag(1, [[1, 2], [3, 1], [6, 2], [2, 4], [5, 4], [3, 6], [4, 6], [1, 5]].map(([i, j]) => arr(90 + (i + 0.5) * 32, 110 + (j + 0.5) * 32, 640, 250, 'c', { sw: 1.4, h: 7, op: 0.8 })).join('') +
          box(640, 200, 300, 100, 'c', { fo: 0.12 }) + t(790, 240, 'a new feature', { a: 'middle', s: 22, c: 'c', w: 700 }) + t(790, 272, 'a weighted mix of many pixels', { a: 'middle', s: 16 }) + t(790, 340, 'extraction', { a: 'middle', s: 20, c: 'c', w: 800 }));
    } });

  /* ============ S3 · Directions of spread ============ */
  add({ s: 3, ti: 'Project onto a direction', b: '1.7',
    tech: 'A 2-D cloud of 40 points (computed). Step 1: a unit arrow w through the mean at 31°, and each point dropped perpendicularly onto its line (thin dim segments, feet as small dots): z = wᵀx. Step 2: the spread of the feet is bracketed along the line, "Var(z) = 2.16"; a second, dashed direction at 121° shows a short bracket, "0.23".',
    mo: ['A cloud of points.', 'Project onto a unit vector w.', 'Some directions spread the points more.'],
    vo: "Here's the idea in two dimensions. A cloud of points, each with two inputs. {s1} Pick a direction, a unit-length vector w, and drop every point onto the line it defines. Each point becomes a single number, z, its position along the line: w transpose x. That's a reduction from two numbers to one. {s2} Some directions keep the points well spread out. Along this one their variance is 2.16. Along the perpendicular direction, it's only 0.23: the points pile up and differences between them vanish. Principal component analysis picks the direction with the most spread.",
    why: 'The geometric meaning of a projection and of the PCA criterion.',
    svg: () => {
      const M = plane(400, 300, 75);
      const far = (w, k) => [TM[0] + k * w[0], TM[1] + k * w[1]];
      let s = hd('Project onto a direction') + grid(M, -4, 4, -2.6, 2.6, { nogrid: 1 }) + cloud(M, 'b');
      s += frag(1, line(...M(...far(W1, -4.2)), ...M(...far(W1, 4.2)), 'a', { sw: 2 }) + TOY.map(p => line(...M(...p), ...M(...proj(p, W1)), 'd', { sw: 1, op: 0.6 }) + dot(M, proj(p, W1), 'a', { r: 3 })).join('') +
        vec(M, TM, far(W1, 1), 'a', { l: 'w', sw: 3.5 }) + t(760, 120, 'z = wᵀx', { s: 24, m: 1, c: 'a', w: 700 }) + cap(760, 148, 'one number per point'));
      s += frag(2, line(...M(...far(W2, -2.2)), ...M(...far(W2, 2.2)), 'r', { sw: 2, dash: 1 }) + TOY.map(p => dot(M, proj(p, W2), 'r', { r: 2.6 })).join('') +
        cap(760, 220, 'Var(z) along w') + t(760, 252, L1.toFixed(2), { s: 24, m: 1, c: 'a', w: 700 }) + cap(760, 292, 'Var(z) across it') + t(760, 324, L2.toFixed(2), { s: 24, m: 1, c: 'r', w: 700 }) + t(760, 370, 'keep the direction\nwith most spread', { s: 16, c: 'i' }));
      return s;
    } });

  add({ s: 3, ti: 'Turning the direction', b: '1.7',
    tech: 'A plot of Var(z) against the angle of w from 0° to 180° (computed from the cloud\'s covariance): a smooth bump with maximum 2.16 at 31° and minimum 0.23 at 121°. Step 1: the maximum marked gold, "first principal component". Step 2: the minimum marked red, at right angles to it.',
    mo: ['Variance as w turns.', 'The maximum.', 'The minimum is at right angles.'],
    vo: "Turn the direction all the way round and track the variance of the projected points. It rises and falls smoothly. {s1} The peak, here at about thirty-one degrees, is the first principal component. {s2} And the low point is exactly ninety degrees away. That's no accident, as we're about to see: both directions come out of the same matrix.",
    why: 'Shows the optimisation over w as a curve before the algebra.',
    svg: () => {
      const C = DATA.toyVarCurve, x0 = 120, x1 = 820, y0 = 460, y1 = 120, sx = a => x0 + a / 180 * (x1 - x0), sy = v => y0 - v / 2.4 * (y0 - y1);
      const imax = C.reduce((b, c, i) => c[1] > C[b][1] ? i : b, 0), imin = C.reduce((b, c, i) => c[1] < C[b][1] ? i : b, 0);
      let s = hd('Turning the direction') + line(x0, y0, x1, y0, '#4a505c', { sw: 1.5 }) + line(x0, y0, x0, y1, '#4a505c', { sw: 1.5 }) +
        [0, 45, 90, 135, 180].map(a => t(sx(a), y0 + 22, a + '°', { a: 'middle', s: 13, c: 'd' })).join('') + [0, 1, 2].map(v => t(x0 - 10, sy(v) + 4, String(v), { a: 'end', s: 13, c: 'd' })).join('') +
        cap(x1, y0 + 44, 'angle of w', { a: 'end' }) + cap(x0 + 8, y1 - 6, 'variance of z') + pl(C.map(c => [sx(c[0]), sy(c[1])]), 'b', { sw: 3 });
      s += frag(1, circ(sx(31), sy(L1), 8, 'a') + t(sx(31) + 14, sy(L1) - 12, `max ${L1.toFixed(2)} at 31°`, { s: 18, c: 'a', w: 700 }) + t(sx(31) + 14, sy(L1) + 14, 'first principal component', { s: 15, c: 'a' }));
      s += frag(2, circ(sx(121), sy(L2), 8, 'r') + line(sx(121), sy(L2) - 10, sx(121), sy(0.72), 'r', { sw: 1, dash: 1 }) + t(sx(121), sy(0.78), `min ${L2.toFixed(2)} at 121°`, { a: 'middle', s: 18, c: 'r', w: 700 }) + t(sx(121), sy(0.78) - 24, '90° away', { a: 'middle', s: 15, c: 'r' }));
      return s;
    } });

  add({ s: 3, ti: 'The answer is an eigenvector', b: '1.8',
    tech: 'Formula ladder, one line per step. Var(z) = wᵀΣw (Σ the covariance matrix). Step 1: maximise wᵀΣw − α(wᵀw − 1) (keep ‖w‖ = 1). Step 2: derivative: 2Σw − 2αw = 0 ⇒ Σw = αw: w is an eigenvector of Σ. Step 3: Var(z) = wᵀΣw = α wᵀw = α: the variance is the eigenvalue, so take the largest. Banner: "first principal component = eigenvector with the largest eigenvalue".',
    mo: ['The variance of a projection.', 'Maximise, with w kept unit length.', 'Set the derivative to zero.', 'The variance is the eigenvalue.'],
    vo: "Now the algebra. If the inputs have covariance matrix sigma, the variance of z is w transpose sigma w. {s1} We want that as large as possible, but w has to stay unit length, or we could make the variance as big as we like just by stretching w. So add the constraint with a Lagrange multiplier, alpha. {s2} Take the derivative with respect to w and set it to zero, and you get sigma w equals alpha w. That says w must be an eigenvector of the covariance matrix. {s3} Which one? Multiply through by w transpose: the variance equals alpha, the eigenvalue. So to get the most variance, take the eigenvector with the largest eigenvalue. That's the first principal component.",
    why: 'The derivation in four short lines, ending on the key fact that variance = eigenvalue.',
    svg: () => hd('The answer is an eigenvector') +
      fm(80, 130, 'Var(z) = wᵀΣw', { s: 28, c: 'i' }) + cap(400, 128, 'Σ: the covariance matrix of the inputs', { s: 16 }) +
      frag(1, fm(80, 200, 'maximise  wᵀΣw − α(wᵀw − 1)', { s: 26, c: 'a' }) + cap(620, 198, 'keep ‖w‖ = 1', { s: 16 })) +
      frag(2, fm(80, 270, '2Σw − 2αw = 0   ⇒   Σw = αw', { s: 26, c: 'c' }) + cap(620, 268, 'w is an eigenvector of Σ', { s: 16, c: 'c' })) +
      frag(3, fm(80, 340, 'Var(z) = wᵀΣw = α wᵀw = α', { s: 26, c: 'g' }) + cap(620, 338, 'variance = eigenvalue', { s: 16, c: 'g' }) +
        banner('first principal component = the eigenvector of Σ with the largest eigenvalue', { y: 440, label: 'So' })) });

  add({ s: 3, ti: 'The second component', b: '1.8',
    tech: 'The cloud with w₁ (gold). Step 1: the second problem: maximise w₂ᵀΣw₂ with ‖w₂‖ = 1 and w₂ ⊥ w₁; the extra multiplier β comes out 0, so Σw₂ = αw₂: the second eigenvector (red, at right angles). Step 2: "and so on: the eigenvectors in order of eigenvalue; projections are uncorrelated".',
    mo: ['The first component.', 'The second: next eigenvector, at right angles.', 'And so on.'],
    vo: "For a second dimension, we want the next most spread-out direction, still unit length, and at right angles to the first, so the two new numbers don't repeat each other. {s1} Do the same Lagrange trick with one more multiplier for the right angle. That extra multiplier turns out to be zero, and you land on the same equation: sigma w equals alpha w. So the second component is the eigenvector with the second largest eigenvalue. {s2} And so on down the list. Because the covariance matrix is symmetric, its eigenvectors are at right angles, and the projected values are uncorrelated. If the matrix is singular, some eigenvalues are zero, and those directions carry no spread at all.",
    why: 'Extends to k components and states the uncorrelatedness.',
    svg: () => {
      const M = plane(330, 300, 75);
      return hd('The second component') + grid(M, -4, 4, -2.6, 2.6, { nogrid: 1 }) + cloud(M, 'b', { r: 4 }) + vec(M, TM, [TM[0] + 1.6 * W1[0], TM[1] + 1.6 * W1[1]], 'a', { l: 'w₁', sw: 4 }) +
        frag(1, vec(M, TM, [TM[0] + 1.2 * W2[0], TM[1] + 1.2 * W2[1]], 'r', { l: 'w₂', sw: 4, lo: [-34, -6] }) +
          box(640, 100, 330, 190, 'r', { fo: 0.07 }) + t(660, 132, 'maximise w₂ᵀΣw₂ with', { s: 17 }) + t(660, 158, '‖w₂‖ = 1  and  w₂ ⊥ w₁', { s: 17, m: 1 }) + t(660, 200, 'the extra multiplier is 0:', { s: 16, c: 'd' }) + t(660, 232, 'Σw₂ = αw₂', { s: 22, m: 1, c: 'r', w: 700 }) + t(660, 266, 'the second eigenvector', { s: 16, c: 'r' })) +
        frag(2, box(640, 320, 330, 150, 'g', { fo: 0.07 }) + t(660, 352, 'and so on, by eigenvalue', { s: 17, w: 700 }) + t(660, 384, 'eigenvectors at right angles', { s: 16 }) + t(660, 410, 'projections uncorrelated', { s: 16 }) + t(660, 436, 'zero eigenvalue: no spread', { s: 16, c: 'd' }));
    } });

  add({ s: 3, ti: 'Centre, then rotate', b: '1.9',
    tech: 'Left: the cloud in its original axes. Step 1: subtract the mean: the cloud slides to the origin (ghost of the old position). Step 2: rotate the axes onto the eigenvectors: new axes z₁ (gold) and z₂ (red); labels "variance 2.16" and "variance 0.23". Formula z = Wᵀ(x − m). Step 3: "drop z₂: two dimensions become one".',
    mo: ['The cloud.', 'Subtract the mean.', 'Rotate onto the eigenvectors.', 'Drop the small one.'],
    vo: "Put together, PCA is two moves. {s1} First, subtract the sample mean, so the cloud is centred on the origin. {s2} Then rotate the axes to line up with the eigenvectors of the covariance matrix. In matrix form, z equals W transpose times x minus m, where the columns of W are the leading eigenvectors. In the new axes, the variances are exactly the eigenvalues, 2.16 and 0.23, and the new coordinates are uncorrelated. {s3} Now if the second variance is small enough to ignore, keep only z one. Two dimensions became one, and you lost only the little spread along z two.",
    why: 'Summarises PCA as centre + rotate, with the variances on the new axes.',
    svg: () => {
      const M = plane(330, 300, 70);
      const C = TOY.map(p => [p[0] - TM[0], p[1] - TM[1]]);
      return hd('Centre, then rotate') + grid(M, -4.2, 4.2, -3, 3, { nogrid: 1 }) +
        fragOut(1, cloud(M, 'b', { r: 4 })) + frag(1, TOY.map(p => dot(M, p, 's', { r: 3 })).join('') + C.map(p => dot(M, p, 'b', { r: 4 })).join('') + cap(560, 470, 'centred: mean at the origin')) +
        frag(2, line(...M(-4 * W1[0], -4 * W1[1]), ...M(4 * W1[0], 4 * W1[1]), 'a', { sw: 2.5 }) + line(...M(-2.4 * W2[0], -2.4 * W2[1]), ...M(2.4 * W2[0], 2.4 * W2[1]), 'r', { sw: 2.5 }) +
          t(...M(4 * W1[0] + 0.1, 4 * W1[1]), 'z₁', { s: 20, c: 'a', w: 700 }) + t(...M(2.4 * W2[0] - 0.3, 2.4 * W2[1] + 0.1), 'z₂', { s: 20, c: 'r', w: 700 }) +
          fm(650, 120, 'z = Wᵀ(x − m)', { s: 26, c: 'i' }) + cap(650, 150, 'columns of W: the eigenvectors') + t(650, 200, 'variance on z₁:  ' + L1.toFixed(2), { s: 18, m: 1, c: 'a' }) + t(650, 230, 'variance on z₂:  ' + L2.toFixed(2), { s: 18, m: 1, c: 'r' }) + cap(650, 262, 'uncorrelated')) +
        frag(3, box(640, 300, 330, 90, 'g', { fo: 0.08 }) + t(660, 336, 'drop z₂', { s: 22, c: 'g', w: 700 }) + t(660, 366, 'two dimensions become one', { s: 17 }));
    } });

  /* ============ S4 · How many to keep ============ */
  add({ s: 4, ti: 'Proportion of variance', b: '1.10',
    tech: 'Formula: (λ₁ + … + λₖ)/(λ₁ + … + λ_d), with d drawn as a subscript. Step 1: bar chart of the standardised Iris eigenvalues 2.92, 0.91, 0.15, 0.02 with cumulative percentages 73 %, 96 %, 99.5 %, 100 %. Step 2: note "correlated inputs: a few big eigenvalues; uncorrelated: no gain".',
    mo: ['The proportion of variance explained.', 'Iris, standardised.', 'Correlation is what PCA feeds on.'],
    vo: "How many components should you keep? Each eigenvalue is the variance along its direction, so the share of the total variance kept by the first k components is the sum of their eigenvalues over the sum of all of them. {s1} For the four Iris measurements, each scaled to unit variance, the eigenvalues are 2.92, 0.91, 0.15, and 0.02. The first component alone explains 73 percent; the first two, 96 percent. {s2} That works because the inputs are strongly correlated, so a few directions carry almost everything. If the inputs were uncorrelated, every eigenvalue would be about the same size, and PCA would buy you nothing.",
    why: 'The standard rule for k, on real eigenvalues.',
    svg: () => {
      const E = DATA.irisEig, tot = E.reduce((a, b) => a + b, 0); let cum = 0;
      let s = hd('Proportion of variance') + `<text x="80" y="130" font-size="26" fill="${col('i')}" class="mono" xml:space="preserve" font-weight="500">(λ₁ + … + λₖ) / (λ₁ + … + λ<tspan dy="6" font-size="18">d</tspan><tspan dy="-6">)</tspan></text>` + cap(620, 128, 'share of the spread kept by k components');
      s += frag(1, E.map((l, i) => { cum += l; const h = l / 3 * 250, x = 120 + i * 150; return box(x, 450 - h, 90, h, 'c', { fo: 0.3, rx: 3 }) + t(x + 45, 440 - h, l.toFixed(2), { a: 'middle', s: 18, m: 1, c: 'c', w: 700 }) +
        t(x + 45, 478, 'λ' + '₁₂₃₄'[i], { a: 'middle', s: 17, c: 'd' }) + t(x + 45, 508, (Math.round(cum / tot * 1000) / 10) + ' %', { a: 'middle', s: 17, m: 1, c: 'g', w: 700 }); }).join('') + line(100, 450, 700, 450, '#4a505c', { sw: 1.5 }) + cap(720, 508, 'cumulative', { c: 'g' }) + cap(720, 478, 'standardised Iris'));
      return s + frag(2, box(730, 190, 240, 170, 'a', { fo: 0.07 }) + t(745, 222, 'correlated inputs:', { s: 16, c: 'a', w: 700 }) + t(745, 248, 'a few big eigenvalues', { s: 16 }) + t(745, 292, 'uncorrelated inputs:', { s: 16, c: 'r', w: 700 }) + t(745, 318, 'all about equal,', { s: 16 }) + t(745, 342, 'no gain', { s: 16 }));
    } });

  add({ s: 4, ti: 'Pause: how many for 90 percent?', b: '1.11',
    tech: PAUSE + ' The four Iris eigenvalue bars again with the 90 % target line on a cumulative scale. Question: "To keep 90 % of the variance, how many components?" Step 1: the cumulative 73 % → 96 % marked; answer "two" with ✓.',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Your turn. With eigenvalues 2.92, 0.91, 0.15, and 0.02, out of a total of four, how many components do you need to keep at least ninety percent of the variance? <gap 4> {s1} Two. The first gives 73 percent, which isn't enough. Adding the second takes it to 96 percent.",
    why: 'Practises the proportion-of-variance calculation.',
    svg: () => {
      const E = DATA.irisEig;
      return hd('Your turn') + pz() + t(80, 120, 'eigenvalues:  2.92   0.91   0.15   0.02', { s: 24, m: 1 }) + cap(80, 150, 'total 4 (four standardised inputs)', { s: 16 }) +
        t(80, 220, 'To keep 90 % of the variance,', { s: 26, w: 700 }) + t(80, 258, 'how many components?', { s: 26, c: 'a', w: 700 }) +
        frag(1, box(80, 310, 840, 160, 'g', { fo: 0.07 }) + t(110, 350, 'k = 1:   2.92 / 4 = 73 %', { s: 22, m: 1, c: 'r' }) + t(110, 390, 'k = 2:   3.83 / 4 = 96 %', { s: 22, m: 1, c: 'g' }) + check(560, 392, 'g', 30) +
          t(110, 440, 'two components', { s: 22, c: 'g', w: 800 }));
    } });

  add({ s: 4, ti: 'Sixty-four pixels', b: '1.12',
    tech: 'The 8 x 8 digits (1,797 images, 64 pixels). Bars: share of variance for the first 40 eigenvalues (computed), falling fast; overlaid cumulative curve (gold) with the 90 % line. Step 1: the curve crosses 90 % at k = 21 (marked). Step 2: the elbow region around 5–10 is ringed, "scree graph: look for the elbow".',
    mo: ['How fast the variance drops.', '21 components for 90 %.', 'Or look for the elbow.'],
    vo: "Here's a bigger example: about eighteen hundred handwritten digits, each sixty-four pixels. The bars show how much of the variance each eigenvector explains, in order. They fall fast, because neighbouring pixels are strongly correlated. {s1} The gold curve adds them up. It passes ninety percent at twenty-one components, so sixty-four numbers can shrink to twenty-one with only a tenth of the variance lost. {s2} A plot like this is called a scree graph. Another way to pick k is to look for the elbow, where adding another component stops buying much.",
    why: 'PCA on real high-dimensional data, with the 90 % rule and the scree graph.',
    svg: () => {
      const fr = DATA.digEigFrac, cu = DATA.digPov, x0 = 110, y0 = 470, bw = 18, sy = v => y0 - v * 330;
      let s = hd('Sixty-four pixels') + line(x0, y0, x0 + 40 * bw + 10, y0, '#4a505c', { sw: 1.5 }) + line(x0, y0, x0, 120, '#4a505c', { sw: 1.5 }) +
        [0, 0.5, 0.9, 1].map(v => t(x0 - 8, sy(v) + 4, (v * 100) + ' %', { a: 'end', s: 13, c: 'd' })).join('') + [1, 10, 20, 30, 40].map(k => t(x0 + (k - 0.5) * bw, y0 + 20, String(k), { a: 'middle', s: 13, c: 'd' })).join('') + cap(x0 + 40 * bw, y0 + 42, 'number of components', { a: 'end' }) +
        fr.map((f, i) => `<rect x="${x0 + i * bw + 2}" y="${sy(f).toFixed(1)}" width="${bw - 4}" height="${(f * 330).toFixed(1)}" fill="${col('c')}" fill-opacity="0.45"/>`).join('') +
        pl(cu.map((c, i) => [x0 + (i + 0.5) * bw, sy(c)]), 'a', { sw: 3 }) + line(x0, sy(0.9), x0 + 40 * bw, sy(0.9), 'a', { sw: 1, dash: 1 }) + cap(x0 + 40 * bw + 14, sy(0.9) + 5, '90 %', { c: 'a' }) +
        cap(870, 232, 'share of variance', { c: 'c' }) + cap(870, 256, 'cumulative', { c: 'a' });
      s += frag(1, circ(x0 + 20.5 * bw, sy(cu[20]).toFixed(1), 8, 'g') + t(x0 + 20.5 * bw, sy(cu[20]) - 18, 'k = 21: 90.3 %', { a: 'middle', s: 18, c: 'g', w: 700 }));
      s += frag(2, `<ellipse cx="${x0 + 7 * bw}" cy="${sy(0.06)}" rx="80" ry="34" fill="none" stroke="${col('v')}" stroke-width="2.5" stroke-dasharray="6 5"/>` + t(x0 + 7 * bw + 90, sy(0.06) - 34, 'the elbow', { s: 17, c: 'v', w: 700 }) + cap(x0 + 7 * bw + 90, sy(0.06) - 12, 'scree graph', { c: 'v' }));
      return s;
    } });

  add({ s: 4, ti: 'Pause: the average-eigenvalue rule', b: '1.13',
    tech: PAUSE + ' Rule card: "keep components whose eigenvalue is above the average eigenvalue". Hint: "the eigenvalues add up to the total variance, the trace". Question: "Standardised Iris (d = 4): how many does the rule keep?" Step 1: trace = 4, average 1; only 2.92 > 1: one component; note "a stricter rule than 90 %".',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Another rule of thumb: keep only components whose eigenvalue is above the average eigenvalue. The eigenvalues add up to the total variance of the inputs, so this keeps directions with more spread than an average input. For the four standardised Iris measurements, how many components does it keep? <gap 4> {s1} Just one. Each standardised input has variance one, so the total is four and the average eigenvalue is exactly one. Only the first eigenvalue, 2.92, is above it. A stricter answer than the ninety percent rule gave.",
    why: 'A second rule for k, using the trace identity.',
    svg: () => hd('Your turn') + pz() + box(80, 100, 820, 80, 'v', { fo: 0.07 }) + t(105, 135, 'keep components with eigenvalue above the average', { s: 21, w: 700 }) + cap(105, 162, 'the eigenvalues add up to the total variance (the trace)', { s: 16 }) +
      t(80, 240, 'Standardised Iris, d = 4:', { s: 24, w: 700 }) + t(80, 278, 'how many does the rule keep?', { s: 24, c: 'a', w: 700 }) +
      frag(1, box(80, 320, 820, 150, 'g', { fo: 0.07 }) + t(110, 360, 'total = 1 + 1 + 1 + 1 = 4   ⇒   average = 1', { s: 21, m: 1 }) + t(110, 400, '2.92 > 1    0.91, 0.15, 0.02 < 1', { s: 21, m: 1, c: 'c' }) + t(110, 446, 'one component', { s: 22, c: 'g', w: 800 }) + check(320, 448, 'g', 28)) });

  add({ s: 4, ti: 'Digits in two dimensions', b: '1.12',
    tech: 'Scatter of 160 random digits (computed) on the first two principal components, each drawn as its digit label in a class colour. Step 1: three groups ringed: 0s, 4s, 3s/9s overlapping; caption "a better picture than any two pixels".',
    mo: ['The first two components.', 'Structure you can see.'],
    vo: "Two components only keep about twenty-nine percent of the digits' variance, but that's already enough to see structure. Here are a hundred and sixty digits, each placed by its first two principal components and drawn as its own label. {s1} Zeros gather in one region, fours in another, while threes and nines overlap. No pair of the original pixels would give a picture this informative. And remember, PCA never looked at the labels. It only looked for spread.",
    why: 'The visual-analysis use of PCA, on real data.',
    svg: () => {
      const sx = v => 500 + v * 13, sy = v => 300 - v * 8.6;
      return hd('Digits in two dimensions') + line(140, 300, 860, 300, '#343a46', { sw: 1 }) + line(500, 80, 500, 520, '#343a46', { sw: 1 }) + cap(860, 320, 'z₁', { a: 'end' }) + cap(508, 92, 'z₂') +
        DATA.digPC.map(r => t(sx(r[0]).toFixed(1), sy(r[1]).toFixed(1), String(r[2]), { a: 'middle', s: 15, c: DC[r[2]], w: 700 })).join('') +
        frag(1, cap(40, 520, 'unsupervised: the labels are only for the eye', { s: 16, c: 'i' }) + cap(980, 520, 'two components: 28.5 % of the variance', { a: 'end', s: 16 }));
    } });

  /* ============ S5 · Cautions and reconstruction ============ */
  add({ s: 5, ti: 'Units and outliers', b: '1.14',
    tech: 'Left: the raw Iris variances as bars: sepal length 0.69, sepal width 0.19, petal length 3.12, petal width 0.58; raw PCA: first component 92.5 %, mostly petal length. Step 1: "standardise first (or use the correlation matrix): 73 %". Step 2: right: the cloud with one far outlier added; the principal direction turns from 31° (solid green) to 41° (dashed red), computed, "PCA chases variance, outliers included".',
    mo: ['Raw variances.', 'Standardise first.', 'Outliers pull the axes.'],
    vo: "Two cautions. PCA chases variance, so it cares about units. On the raw Iris measurements, petal length has by far the biggest variance, and the first component, carrying ninety-two percent, is mostly just petal length. {s1} When inputs are on different scales, standardise them first, to mean zero and variance one, or equivalently use the correlation matrix instead of the covariance matrix. Then the correlations decide the directions, not the units. {s2} Second, a few points far from the rest have a big effect on variance, so they can drag the principal directions toward themselves. It's worth finding and removing such outliers first, for instance by their distance from the centre.",
    why: 'The practical cautions, with the raw-vs-standardised numbers.',
    svg: () => {
      const v = DATA.irisVar;
      let s = hd('Units and outliers') + v.map((x, i) => { const h = x / 3.2 * 220, X = 70 + i * 100; return box(X, 360 - h, 60, h, i === 2 ? 'a' : 's', { fo: 0.3, rx: 3 }) + t(X + 30, 350 - h, x.toFixed(2), { a: 'middle', s: 15, m: 1, c: i === 2 ? 'a' : 'i' }) + t(X + 30, 382, ['sep. len', 'sep. wid', 'pet. len', 'pet. wid'][i], { a: 'middle', s: 13, c: 'd' }); }).join('') +
        cap(70, 120, 'raw variances (cm²)', { s: 16 }) + t(70, 420, 'raw PCA: first component 92.5 %, mostly petal length', { s: 16, c: 'a' });
      s += frag(1, box(60, 445, 420, 70, 'g', { fo: 0.08 }) + t(80, 474, 'standardise first, or use the', { s: 16, w: 700 }) + t(80, 498, 'correlation matrix: 73 %, a fairer split', { s: 16 }));
      const M = plane(730, 300, 42);
      const pts = TOY.map(p => [p[0] * 0.8, p[1] * 0.8]), out = [1.2, 4.2];
      s += frag(2, pts.map(p => dot(M, p, 'b', { r: 3.5 })).join('') + dot(M, out, 'r', { r: 7, l: 'outlier', lo: [10, 4] }) +
        line(...M(-3.4 * W1[0], -3.4 * W1[1]), ...M(3.4 * W1[0], 3.4 * W1[1]), 'g', { sw: 2.5 }) + (() => { const a = 40.76 * Math.PI / 180, m = [0.186, 0.180]; return line(...M(m[0] - 3.6 * Math.cos(a), m[1] - 3.6 * Math.sin(a)), ...M(m[0] + 3.6 * Math.cos(a), m[1] + 3.6 * Math.sin(a)), 'r', { sw: 2.5, dash: 1 }); })() +
        t(560, 480, 'one far point tilts the axis by 10°', { s: 16, c: 'r' }) + t(560, 506, 'remove outliers first', { s: 16, c: 'g' }));
      return s;
    } });

  add({ s: 5, ti: 'Going back: reconstruction', b: '1.15',
    tech: 'Formula x̂ = Wz + m. A row of one handwritten 3: original, then reconstructions from k = 1, 2, 5, 10, 21 components (computed) and k = 64 (exact), each 8 x 8 grid with its squared error under it: 780, 760, 561, 254, 119, 0. Step 1: "PCA has the smallest reconstruction error of any projection onto k orthonormal directions; the error is the sum of the dropped eigenvalues".',
    mo: ['Reconstructions with more and more components.', 'The best you can do with k directions.'],
    vo: "Because W has orthonormal columns, you can also go back. Multiply the new coordinates by W and add the mean, and you get a reconstruction of the original input. Here's one handwritten three, rebuilt from one, two, five, ten, and twenty-one components, and from all sixty-four. With one or two it's a blur, by ten it's clearly a three, and twenty-one is close to the original. {s1} Among all projections onto k orthonormal directions, PCA's gives the smallest total squared reconstruction error. And the size of that error is set by the eigenvalues you dropped: throw away little variance, and you lose little of the data.",
    why: 'The reconstruction view of PCA, with computed images and errors.',
    svg: () => {
      const ks = [1, 2, 5, 10, 21, 64], err = [780, 760, 561, 254, 119, 0];
      let s = hd('Going back: reconstruction') + fm(80, 120, 'x̂ = W z + m', { s: 28, c: 'i' }) + cap(320, 118, 'columns of W orthonormal: WᵀW = I') +
        digit(60, 180, DATA.digX, 12, { c: 'g' }) + t(108, 300, 'original', { a: 'middle', s: 15, c: 'g', w: 700 });
      ks.forEach((k, i) => { const x = 200 + i * 128; s += digit(x, 180, DATA.digRec[k], 12, { c: 's' }) + t(x + 48, 300, `k = ${k}`, { a: 'middle', s: 16, w: 700 }) + t(x + 48, 324, `error ${err[i]}`, { a: 'middle', s: 14, m: 1, c: 'd' }); });
      return s + frag(1, box(60, 380, 880, 110, 'g', { fo: 0.07 }) + t(85, 418, 'among all projections onto k orthonormal directions,', { s: 18 }) + t(85, 446, 'PCA has the smallest total squared reconstruction error', { s: 18, w: 700 }) +
        t(85, 474, 'its size: the sum of the eigenvalues you dropped', { s: 17, c: 'g' }));
    } });

  /* ============ S6 · Outro ============ */
  add({ s: 6, ti: 'Keep the spread', b: '1.16',
    tech: 'Two summary cards: select (greedy forward selection, judged on validation data; keeps real measurements; can miss pairs) and extract (PCA: centre, rotate onto eigenvectors of the covariance, keep the largest eigenvalues; unsupervised). Step 1: a teaser line: "only distances? hidden causes? the same eigenvectors answer those too". Step 2: title "Keep the Spread".',
    mo: ['Select or extract.', 'What else the eigenvectors can do.', 'Keep the Spread.'],
    vo: "So, two ways to keep fewer inputs. Select a subset, greedily, judged on validation data: you keep real measurements, but you can miss inputs that only work together. Or extract new ones with PCA: centre the data, rotate onto the eigenvectors of the covariance matrix, and keep the directions with the largest eigenvalues, the ones with the most spread. {s1} The same eigenvector machinery reaches further than this: it can build a map when all you have is a table of distances, and it can look for hidden causes behind the inputs. {s2} But the core idea stays the same. Keep the spread.",
    why: 'Recap and a light tease of the related methods.',
    svg: () => hd('Two ways to fewer inputs') +
      card(40, 90, 440, 220, 'select', [], 'a') + t(60, 150, 'greedy forward selection', { s: 18, w: 700 }) + t(60, 182, 'judged on validation data', { s: 17 }) + t(60, 214, 'keeps the real measurements', { s: 17, c: 'g' }) + t(60, 246, 'can miss pairs that work together', { s: 17, c: 'r' }) +
      card(520, 90, 440, 220, 'extract: PCA', [], 'c') + t(540, 150, 'centre, then rotate onto the', { s: 18, w: 700 }) + t(540, 176, 'eigenvectors of the covariance', { s: 18, w: 700 }) + t(540, 214, 'keep the largest eigenvalues', { s: 17, c: 'g' }) + t(540, 246, 'unsupervised: no labels used', { s: 17, c: 'd' }) +
      frag(1, t(500, 370, 'a map from distances?  hidden causes?  the same eigenvectors', { a: 'middle', s: 19, c: 'v' })) +
      frag(2, t(500, 470, 'Keep the Spread', { a: 'middle', s: 50, c: 'g', w: 800 })) });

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
