/* Storyboard data for "Hidden Causes, Faithful Maps": one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when left out) · b: outline beat ids (OUTLINE.md, part 2)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   Every number is computed (twelve cities, Iris, a simulated one-factor test battery, a 4 x 5 purchase table); DATA below is generated. The video stands alone. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, fm, box, pill, arr, line, frag, fragOut, card, check, cross, ring, plane, grid, vec, dot, cells, mat, banner, pl, col } = D;
  const DATA = {"cities":["Lisbon","Madrid","Dublin","London","Paris","Zurich","Rome","Berlin","Helsinki","Athens","Istanbul","Moscow"],"D":[[0,503,1642,1585,1453,1723,1863,2312,3361,2852,3238,3906],[503,0,1451,1263,1053,1246,1364,1868,2948,2370,2739,3440],[1642,1451,0,463,781,1239,1886,1317,2024,2855,2955,2794],[1585,1263,463,0,343,777,1435,931,1821,2392,2501,2501],[1453,1053,781,343,0,488,1106,877,1908,2097,2256,2486],[1723,1246,1239,777,488,0,684,670,1775,1617,1770,2194],[1863,1364,1886,1435,1106,684,0,1183,2201,1051,1375,2376],[2312,1868,1317,931,877,670,1183,0,1106,1804,1738,1609],[3361,2948,2024,1821,1908,1775,2201,1106,0,2469,2149,892],[2852,2370,2855,2392,2097,1617,1051,1804,2469,0,562,2232],[3238,2739,2955,2501,2256,1770,1375,1738,2149,562,0,1757],[3906,3440,2794,2501,2486,2194,2376,1609,892,2232,1757,0]],"mdsRaw":[[-1876.0,-336.0],[-1377.0,-395.0],[-862.0,978.0],[-589.0,602.0],[-549.0,260.0],[-178.0,-59.0],[-55.0,-732.0],[319.0,391.0],[1167.0,1097.0],[798.0,-1347.0],[1285.0,-1054.0],[1918.0,595.0]],"mdsAligned":[[-1734.0,-789.0],[-1237.0,-723.0],[-1077.0,735.0],[-720.0,438.0],[-596.0,116.0],[-158.0,-101.0],[127.0,-723.0],[212.0,457.0],[859.0,1351.0],[1106.0,-1108.0],[1506.0,-703.0],[1712.0,1050.0]],"mdsRef":[[-1519.0,-972.0],[-1110.0,-783.0],[-1303.0,654.0],[-842.0,450.0],[-655.0,155.0],[-190.0,-10.0],[108.0,-619.0],[175.0,562.0],[1043.0,1413.0],[952.0,-1055.0],[1346.0,-718.0],[1996.0,922.0]],"mdsEig":[14.271,6.828,0.025,0.0,0.0,0.0,-0.0,-0.0,-0.0,-0.0,-0.013,-0.065],"mdsShare2":0.999,"mdsQdet":1.0,"mdsRelErr":0.001,"mdsMaxErr":18,"feXtX":[630.0,36.2,11.7,3.6],"feXXt":[630.0,36.2,11.7,3.6,0.0,0.0],"rank40":[40,39],"faV":[0.9,0.8,0.7,0.6],"faPsi":[0.19,0.36,0.51,0.64],"faSig":[[1.0,0.72,0.63,0.54],[0.72,1.0,0.56,0.48],[0.63,0.56,1.0,0.42],[0.54,0.48,0.42,1.0]],"faS":[[1.0,0.72,0.64,0.57],[0.72,1.0,0.57,0.51],[0.64,0.57,1.0,0.44],[0.57,0.51,0.44,1.0]],"faPC":[0.9,0.86,0.8,0.74],"faPA":[0.9,0.81,0.71,0.63],"faPApsi":[0.19,0.35,0.5,0.61],"mfF":[[2,0],[0,2],[1,1],[2,1]],"mfG":[[2,1,1,0,0],[0,0,1,2,1]],"mfX":[[4,2,2,0,0],[0,0,2,4,2],[2,1,2,2,1],[4,2,3,2,1]],"mfSV":[8.66,4.58,0.0,0.0],"mdsPcaDiff":2.353672812205332e-14,"rotV":[[0.66,-0.46],[0.63,-0.32],[0.54,0.6],[0.34,0.49]],"rotVs":[[0.8,0.0],[0.7,0.1],[0.1,0.8],[0.0,0.6]],"rotPhi":35};

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'Feature embedding', fam: 'em' },
    { id: 'S2', name: 'Factor analysis', fam: 'se' },
    { id: 'S3', name: 'SVD and matrix factorisation', fam: 'ac' },
    { id: 'S4', name: 'Multidimensional scaling', fam: 'ge' },
    { id: 'S5', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  const add = f => F.push(f);
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const pz = () => ring(930, 62, 4, { l: 'pause · 4 s' });
  const PAUSE = 'Pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  const circ = (x, y, r, c, o = {}) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${o.fill === 'none' ? 'none' : col(o.fill || c)}" fill-opacity="${o.fo != null ? o.fo : 0.85}" stroke="${col(c)}" stroke-width="${o.sw || 0}"${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
  const CITY = DATA.cities, DK = DATA.D;
  // a map of the twelve cities from coordinates in km; o.flip mirrors east-west
  const map = (P, cx, cy, sc, o = {}) => P.map((p, i) => {
    const x = cx + (o.flip ? -1 : 1) * p[0] * sc, y = cy - p[1] * sc;
    return circ(x.toFixed(1), y.toFixed(1), o.r || 5.5, o.c || 'c') + t(x + 8, y - 8, CITY[i], { s: o.ls || 13, c: o.lc || 'i' });
  }).join('');
  const f1 = v => v.toFixed(1);
  // a filled shape standing for a matrix, labelled with its size
  const shape = (x, y, w, h, l, sz, c) => box(x, y, w, h, c, { fo: 0.12, rx: 4 }) + t(x + w / 2, y + h / 2 + 7, l, { a: 'middle', s: 20, m: 1, c, w: 700 }) + cap(x + w / 2, y + h + 20, sz, { a: 'middle', s: 13 });

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'A map from a table', b: '2.1',
    tech: 'Left: a distance table for six of the twelve cities (Lisbon, Madrid, London, Paris, Berlin, Moscow), great-circle km, computed. Step 1: an arrow into a map of all twelve cities placed only from the 66 pairwise distances (classical MDS, computed, turned north-up). Caption "no coordinates went in".',
    mo: ['A table of distances.', 'A map comes out.'],
    vo: "Here's a table of distances between European cities, in kilometres. Lisbon to Madrid, five hundred. London to Paris, three hundred and forty. No latitudes, no longitudes, just how far apart each pair is. {s1} From that table alone, one eigenvector calculation draws this: a map, with every city where it belongs. The method is old and simple, and it's built from the same eigenvector machinery as principal components. So is a way to find hidden causes behind your inputs, and a way to split any table into a few factors.",
    why: 'A striking result to explain by the end: a map from distances alone.',
    svg: () => {
      const ix = [0, 1, 3, 4, 7, 11], short = ['Lis', 'Mad', 'Lon', 'Par', 'Ber', 'Mos'];
      let s = hd('A map from a table') + short.map((n, j) => t(130 + j * 62 + 31, 108, n, { a: 'middle', s: 14, c: 'c', w: 700 })).join('') +
        short.map((n, i) => t(110, 140 + i * 40, n, { a: 'end', s: 14, c: 'c', w: 700 })).join('') +
        mat(122, 112, ix.map(r => ix.map(c => r === c ? '0' : String(DK[r][c]))), { cw: 62, rh: 40, s: 15 }) + cap(122, 380, 'km, as the crow flies; 12 cities, 66 pairs in all', { s: 14 });
      return s + frag(1, arr(530, 240, 580, 240, 'c', { sw: 3 }) + map(DATA.mdsAligned, 765, 260, 0.095, { ls: 12, r: 5 }) + cap(600, 470, 'placed from the distances alone', { c: 'i', s: 16 }));
    } });

  add({ s: 0, ti: 'Title: Hidden Causes, Faithful Maps', b: '2.1',
    tech: 'Title "Hidden Causes, Faithful Maps", subtitle "One eigenvector trick, four readings". Step 1: four tiles: similarities → coordinates (feature embedding) · hidden factors → inputs (factor analysis) · a table → two thin tables (SVD, matrix factorisation) · distances → a map (multidimensional scaling).',
    mo: ['Hidden Causes, Faithful Maps.', 'Four readings.'],
    vo: "Hidden Causes, Faithful Maps. {s1} Four ideas, all leaning on eigenvectors. Feature embedding gets coordinates from similarities between examples. Factor analysis reads the inputs as effects of a few hidden causes. The singular value decomposition, and matrix factorisation, split a data table into two thin ones. And multidimensional scaling turns distances into a map.",
    why: 'Names the four methods up front.',
    svg: () => t(500, 150, 'Hidden Causes, Faithful Maps', { a: 'middle', s: 54, w: 800 }) + t(500, 200, 'One eigenvector trick, four readings', { a: 'middle', s: 22, c: 'd' }) +
      frag(1, [['similarities → coordinates', 'feature embedding', 'b'], ['hidden factors → inputs', 'factor analysis', 'a'], ['one table → two thin ones', 'SVD, matrix factorisation', 'v'], ['distances → a map', 'multidimensional scaling', 'c']].map(([a, b, c], i) =>
        box(40 + i * 235, 280, 215, 120, c, { fo: 0.1 }) + t(147 + i * 235, 330, a, { a: 'middle', s: 16, w: 700, c }) + t(147 + i * 235, 362, b, { a: 'middle', s: 14, c: 'd' })).join('')) });

  /* ============ S1 · Feature embedding ============ */
  add({ s: 1, ti: 'Two matrices, one set of eigenvalues', b: '2.2',
    tech: 'Shapes: X (N x d, tall), XᵀX (small d x d square), XXᵀ (large N x N square). Formula ladder. Step 1: XᵀXw = λw; multiply on the left by X: XXᵀ(Xw) = λ(Xw). Step 2: "Xw is an eigenvector of XXᵀ, with the same λ"; Xw holds every point\'s coordinate z = wᵀx: the eigenvectors of XXᵀ are the new coordinates.',
    mo: ['Two square matrices from one table.', 'The eigenvector identity.', 'The eigenvectors are coordinates.'],
    vo: "Take the data as a table X, N rows by d columns, with each column's mean subtracted. Principal components come from X transpose X, a d by d matrix: the covariance, up to a constant. But there's another square matrix in sight: X X transpose, which is N by N. {s1} Suppose w is an eigenvector of X transpose X, with eigenvalue lambda. Multiply both sides on the left by X, and regroup. X X transpose, times X w, equals lambda times X w. {s2} So X w is an eigenvector of the big matrix, with the same eigenvalue. And X w is just the list of every point's projection onto w: its new coordinate. The eigenvectors of X X transpose are the coordinates themselves. That's called feature embedding.",
    why: 'The one-line identity that ties PCA to similarity matrices.',
    svg: () => hd('Two matrices, one set of eigenvalues') + shape(60, 100, 70, 220, 'X', 'N × d', 'b') + shape(180, 100, 70, 70, 'XᵀX', 'd × d', 'c') + shape(300, 100, 220, 220, 'XXᵀ', 'N × N', 'v') +
      frag(1, fm(570, 140, 'XᵀX w = λ w', { s: 24, c: 'c' }) + cap(570, 172, 'multiply on the left by X') + fm(570, 220, 'XXᵀ (Xw) = λ (Xw)', { s: 24, c: 'v' })) +
      frag(2, box(570, 260, 390, 140, 'g', { fo: 0.07 }) + t(590, 296, 'Xw: an eigenvector of XXᵀ,', { s: 18, w: 700 }) + t(590, 322, 'with the same eigenvalue λ', { s: 18, w: 700 }) +
        t(590, 362, 'Xw lists every point\'s new coordinate', { s: 16, c: 'g' }) + t(590, 386, 'feature embedding', { s: 16, c: 'v', w: 700 }) + cap(60, 380, 'X centred: each column has mean zero', { s: 14 })) });

  add({ s: 1, ti: 'Iris, both ways', b: '2.2',
    tech: 'Centred Iris (150 x 4). Left: eigenvalues of XᵀX (4 x 4): 630.0, 36.2, 11.7, 3.6. Right: eigenvalues of XXᵀ (150 x 150): 630.0, 36.2, 11.7, 3.6, then 146 zeros (computed). Step 1: length check: ‖Xw‖² = wᵀXᵀXw = λ, so the unit eigenvector is v = Xw/√λ and the coordinates are Xw = √λ v. A small "careful: √λ, not λ" note.',
    mo: ['The same four eigenvalues.', 'Scale by the square root.'],
    vo: "Check it on the Iris flowers: a hundred and fifty rows, four columns, centred. The four by four matrix has eigenvalues 630, 36.2, 11.7, and 3.6. The hundred-and-fifty by hundred-and-fifty matrix has exactly the same four, and then a hundred and forty-six zeros. {s1} One detail. An eigenvector routine returns vectors of length one, but X w is longer: its squared length is w transpose X transpose X w, which is lambda. So the unit eigenvector is X w divided by the square root of lambda. To get the coordinates back, multiply by the square root of lambda. Not by lambda itself: that's an easy slip, and it puts every axis on the wrong scale.",
    why: 'Numerical confirmation, and the corrected normalisation (√λ, not λ).',
    svg: () => {
      const a = DATA.feXtX, b = DATA.feXXt;
      return hd('Iris, both ways') + card(60, 100, 380, 200, 'XᵀX   4 × 4', [], 'c') + a.map((v, i) => t(90 + i * 85, 200, f1(v), { s: 22, m: 1, c: 'c', w: 700 })).join('') + cap(90, 260, 'four eigenvalues') +
        card(480, 100, 460, 200, 'XXᵀ   150 × 150', [], 'v') + b.slice(0, 4).map((v, i) => t(505 + i * 85, 200, f1(v), { s: 22, m: 1, c: 'v', w: 700 })).join('') + t(505, 250, '0   0   0   …  (146 zeros)', { s: 18, m: 1, c: 'd' }) +
        frag(1, fm(60, 360, '‖Xw‖² = wᵀXᵀXw = λ', { s: 22 }) + fm(60, 404, 'unit eigenvector:  v = Xw / √λ', { s: 22, c: 'v' }) + fm(60, 448, 'coordinates:       Xw = √λ · v', { s: 22, c: 'g' }) +
          box(640, 360, 300, 90, 'a', { fo: 0.08 }) + t(660, 394, 'careful: √λ, not λ', { s: 18, c: 'a', w: 700 }) + t(660, 424, 'dividing by λ puts each axis on the wrong scale', { s: 15 }));
    } });

  add({ s: 1, ti: 'Forty faces', b: '2.3',
    tech: 'A stack of 40 face tiles, each "256 x 256 = 65,536 pixels". Two squares compared: XᵀX 65,536 x 65,536 (about 4.3 billion entries) vs XXᵀ 40 x 40 (1,600). Step 1: entry (r, s) of XXᵀ is (xʳ)ᵀxˢ, a dot product: an N x N similarity table; same idea for genes, documents, movies. Step 2: the catch: no projection vectors w; a new image means adding a row and recomputing.',
    mo: ['Few examples, many inputs.', 'A table of similarities.', 'The catch: no projection for new points.'],
    vo: "When does the big matrix win? When there are more inputs than examples. Picture forty photos of faces, each two hundred and fifty-six pixels square: sixty-five thousand inputs per photo. The covariance matrix would be sixty-five thousand by sixty-five thousand, over four billion entries. X X transpose is forty by forty. {s1} And look at what's in it: entry r, s is the dot product of photo r with photo s, a measure of how similar they are. So feature embedding places the examples so that their similarities are kept. The same shape turns up with gene sequences, with documents and their words, and with films and their viewers. {s2} There's a catch. Principal components give you projection vectors, so any new example can be projected. Feature embedding gives coordinates only for the examples you had. A new face means adding a row and redoing the calculation.",
    why: 'When to prefer the N x N route, the similarity reading, and its cost.',
    svg: () => {
      let s = hd('Forty faces');
      for (let k = 5; k >= 0; k--) s += box(60 + k * 10, 100 + k * 10, 120, 140, 's', { fo: 0.35, fill: '#22262e', rx: 6 });
      s += cap(60, 322, '40 photos, 256 × 256', { c: 'i', s: 16 }) + cap(60, 344, '= 65,536 pixels each', { s: 15 }) +
        shape(300, 100, 190, 190, 'XᵀX', '65,536 × 65,536: 4.3 billion entries', 'r') + shape(560, 220, 40, 40, '', '40 × 40', 'g') + t(620, 248, 'XXᵀ: 1,600 entries', { s: 18, c: 'g', w: 700 });
      s += frag(1, fm(560, 120, '(XXᵀ)ᵣₛ = (xʳ)ᵀxˢ', { s: 22, c: 'b' }) + cap(560, 150, 'a dot product: how similar photos r and s are', { c: 'i' }) + cap(560, 176, 'also: genes, documents and words, films and viewers'));
      return s + frag(2, box(60, 390, 880, 100, 'r', { fo: 0.07 }) + t(80, 426, 'the catch: no projection vectors w', { s: 19, c: 'r', w: 700 }) + t(80, 458, 'coordinates only for the examples you had; a new face means adding a row and recomputing', { s: 16 }));
    } });

  add({ s: 1, ti: 'Pause: how many nonzero eigenvalues?', b: '2.4',
    tech: PAUSE + ' Question card: "40 face photos, 65,536 pixels each, mean photo subtracted. At most how many nonzero eigenvalues?" Step 1: answer 39, not 40: after centring the 40 rows add up to zero, so one is a combination of the others. Checked on random 40 x 1000 data: rank 40 raw, 39 centred.',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Your turn. Forty face photos, sixty-five thousand pixels each, and the average photo is subtracted first. At most how many eigenvalues can be bigger than zero? <gap 4> {s1} Thirty-nine. The rank can't exceed forty, the smaller dimension, but centring costs one more: after subtracting the mean, the forty rows add up to zero, so any one of them is minus the sum of the others. On random data of this shape, the rank is forty before centring and thirty-nine after.",
    why: 'Practises the rank bound, with the centring subtlety that the usual statement misses.',
    svg: () => hd('Your turn') + pz() + box(60, 125, 880, 150, 'a', { fo: 0.07 }) + t(90, 160, '40 face photos, 65,536 pixels each,', { s: 22, w: 700 }) + t(90, 190, 'mean photo subtracted.', { s: 22, w: 700 }) +
      t(90, 240, 'At most how many nonzero eigenvalues?', { s: 24, c: 'a', w: 700 }) +
      frag(1, box(60, 300, 880, 190, 'g', { fo: 0.07 }) + t(90, 346, '39', { s: 40, m: 1, c: 'g', w: 800 }) + check(170, 344, 'g', 30) + t(220, 342, 'not 40', { s: 20, c: 'd' }) +
        t(90, 392, 'after centring, the 40 rows add up to zero:', { s: 18 }) + t(90, 420, 'each row is minus the sum of the other 39', { s: 18 }) +
        fm(90, 462, `random 40 × 1000:  rank ${DATA.rank40[0]} raw,  ${DATA.rank40[1]} centred`, { s: 17, c: 'g' })) });

  /* ============ S2 · Factor analysis ============ */
  add({ s: 2, ti: 'Arrows the other way', b: '2.5',
    tech: 'Two diagrams side by side. Left, PCA: four inputs x₁..x₄ with arrows into one new variable z: z = Wᵀ(x − μ). Right, factor analysis: one hidden factor z with arrows out to x₁..x₄, each also fed by its own noise εᵢ: x − μ = Vz + ε. Step 1: the assumptions listed: factors are unit normals, uncorrelated; each εᵢ has mean 0 and its own variance ψᵢ, uncorrelated with everything else; V (d x k) are the factor loadings.',
    mo: ['Combinations of inputs, or causes of them.', 'The assumptions.'],
    vo: "Principal components are made from the inputs: each z is a weighted sum of the x's. Factor analysis turns the arrows around. It supposes there are a few hidden factors, which you never observe, and that each input is generated from them: x, minus its mean, is V times z, plus a bit of noise of its own. {s1} The factors are taken to be independent unit normals. Each input's own noise, epsilon i, has mean zero and its own variance, psi i, and is unrelated to everything else. The matrix V, d by k, holds the factor loadings: how strongly each input depends on each factor.",
    why: 'The generative reading, set against PCA\'s direction.',
    svg: () => {
      const xs = [0, 1, 2, 3].map(i => 150 + i * 70);
      let s = hd('Arrows the other way') + t(240, 100, 'principal components', { a: 'middle', s: 18, c: 'c', w: 700 }) +
        xs.map((x, i) => box(x - 24, 130, 48, 40, 'b', { l: 'x' + '₁₂₃₄'[i], ls: 18 }) + arr(x, 172, 255, 262, 'c', { sw: 2 })).join('') + box(215, 266, 80, 44, 'c', { l: 'z', ls: 20, fo: 0.2 }) + fm(130, 350, 'z = Wᵀ(x − μ)', { s: 20, c: 'c' });
      const ys = [0, 1, 2, 3].map(i => 600 + i * 80);
      s += t(720, 100, 'factor analysis', { a: 'middle', s: 18, c: 'a', w: 700 }) + box(680, 130, 80, 44, 'a', { l: 'z', ls: 20, fo: 0.2 }) +
        ys.map((x, i) => arr(720, 176, x, 260, 'a', { sw: 2 }) + box(x - 24, 264, 48, 40, 'b', { l: 'x' + '₁₂₃₄'[i], ls: 18 }) + t(x, 336, 'ε' + '₁₂₃₄'[i], { a: 'middle', s: 16, c: 'd' }) + arr(x, 322, x, 308, 'd', { sw: 1.5, h: 7 })).join('') +
        fm(600, 380, 'x − μ = V z + ε', { s: 20, c: 'a' });
      return s + frag(1, box(60, 410, 880, 110, 'k', { fo: 0.05 }) + t(80, 442, 'factors z: k unit normals, uncorrelated', { s: 17 }) + t(80, 470, 'εᵢ: mean 0, its own variance ψᵢ, uncorrelated with everything', { s: 17 }) +
        t(80, 498, 'V (d × k): the factor loadings', { s: 17, c: 'a', w: 700 }));
    } });

  add({ s: 2, ti: 'What the model implies', b: '2.6',
    tech: 'Formula ladder. Σ = VVᵀ + Ψ (Ψ diagonal, the ψᵢ). Step 1: Var(xᵢ) = Σⱼ vᵢⱼ² + ψᵢ, braces "common" and "specific". Step 2: Cov(x₁, x₂) = v₁₁v₂₁ + v₁₂v₂₂: large only when both load on the same factor; Cov(x, z) = V: loadings are covariances with the factors (correlations if inputs are standardised). Step 3: parameter count: a full covariance has d(d + 1)/2 numbers; the model dk + d; d = 100, k = 5: 5,050 vs 600.',
    mo: ['The covariance the model predicts.', 'Common and specific variance.', 'Shared factors make covariance.', 'Fewer numbers.'],
    vo: "What does this model say about the data? Its covariance matrix splits into two parts: V V transpose, from the shared factors, plus a diagonal matrix, Psi, of the specific variances. {s1} Each input's variance is the sum of its squared loadings, the common part, plus psi i, the part that belongs to that input alone. {s2} Two inputs covary only through factors they share. With two factors, the covariance of x one and x two is v one one times v two one, plus v one two times v two two: large only if both load heavily on the same factor. And the covariance between the inputs and the factors is V itself. So the loadings are covariances, and they're correlations when the inputs are standardised. {s3} It's also a saving. A full covariance matrix has d times d plus one, over two, free numbers. The model needs d times k loadings plus d specific variances. With a hundred inputs and five factors, that's six hundred instead of five thousand and fifty.",
    why: 'The structure FA fits, with the corrected parameter count and the covariance / correlation caveat.',
    svg: () => hd('What the model implies') + fm(60, 120, 'Σ = V Vᵀ + Ψ', { s: 30, c: 'i' }) + cap(380, 118, 'Ψ: diagonal, the specific variances ψᵢ', { s: 16 }) +
      frag(1, fm(60, 190, 'Var(xᵢ) = Σⱼ vᵢⱼ² + ψᵢ', { s: 24 }) + t(270, 222, 'common', { a: 'middle', s: 15, c: 'a', w: 700 }) + t(400, 222, 'specific', { a: 'middle', s: 15, c: 'r', w: 700 })) +
      frag(2, fm(60, 290, 'Cov(x₁, x₂) = v₁₁v₂₁ + v₁₂v₂₂', { s: 22, c: 'b' }) + cap(520, 288, 'large only through a shared factor', { c: 'i' }) +
        fm(60, 336, 'Cov(x, z) = V', { s: 22, c: 'a' }) + cap(520, 334, 'covariances; correlations if inputs are standardised', { c: 'i' })) +
      frag(3, box(60, 390, 880, 100, 'g', { fo: 0.07 }) + t(80, 426, 'free numbers:  full covariance d(d + 1)/2   →   model dk + d', { s: 18, w: 700 }) + t(80, 462, 'd = 100, k = 5:   5,050  →  600', { s: 18, m: 1, c: 'g' })) });

  add({ s: 2, ti: 'One general factor', b: '2.7',
    tech: 'Four test scores (standardised) with loadings 0.9, 0.8, 0.7, 0.6 on one factor; diagram as before. Step 1: the implied correlations are products of loadings: 0.72, 0.63, 0.54 / 0.56, 0.48 / 0.42 (upper triangle). Step 2: 2,000 simulated people (computed): first pass from the top eigenvector, V = CD^(1/2): 0.90, 0.86, 0.80, 0.74, too large for the weaker tests; refitting with the specific variances taken off the diagonal, repeated: 0.90, 0.81, 0.71, 0.63.',
    mo: ['Four tests, one factor.', 'Correlations are products of loadings.', 'Fitting it back from data.'],
    vo: "A concrete case. Four test scores, standardised, all driven by one general factor, with loadings 0.9, 0.8, 0.7, and 0.6. {s1} The model predicts every correlation: just multiply the two loadings. Tests one and two, 0.72. Tests three and four, 0.42. The strong tests correlate most. {s2} Now simulate two thousand people and try to recover the loadings. The quick estimate takes the top eigenvector of the correlation matrix, scaled by the square root of its eigenvalue. It gives 0.90, 0.86, 0.80, and 0.74: too large for the weaker tests, because it ignores the specific variance and tries to explain all of each test's variance. Take the specific variances off the diagonal, refit, and repeat until it settles, and you get 0.90, 0.81, 0.71, and 0.63. Close to the truth.",
    why: 'A worked one-factor model, simulated and fitted, showing why Ψ matters.',
    svg: () => {
      const v = DATA.faV, xs = [0, 1, 2, 3].map(i => 90 + i * 80);
      let s = hd('One general factor') + box(170, 96, 120, 44, 'a', { l: 'factor', ls: 18, fo: 0.2 }) +
        xs.map((x, i) => arr(230, 142, x + 24, 230, 'a', { sw: 1 + 3 * v[i] }) + t(x + 24, 296, v[i].toFixed(1), { a: 'middle', s: 16, m: 1, c: 'a', w: 700 }) + box(x, 234, 48, 40, 'b', { l: 'test ' + (i + 1), ls: 11 })).join('');
      const S = DATA.faSig, rows = [0, 1, 2, 3].map(i => [0, 1, 2, 3].map(j => j < i ? '' : j === i ? '1' : S[i][j].toFixed(2)));
      s += frag(1, t(470, 110, 'implied correlations: vᵢvⱼ', { s: 16, c: 'b', w: 700 }) + mat(470, 122, rows, { cw: 70, rh: 34, s: 17 }) + cap(470, 290, 'e.g.  0.9 × 0.8 = 0.72', { s: 14 }));
      s += frag(2, box(60, 318, 880, 192, 'k', { fo: 0.05 }) + t(80, 352, '2,000 simulated people', { s: 17, w: 700 }) + t(400, 352, 'truth:', { s: 16, c: 'd' }) + fm(470, 352, v.map(x => x.toFixed(2)).join('   '), { s: 18, c: 'a' }) +
        t(80, 400, 'top eigenvector, V = CD^(1/2):', { s: 16 }) + fm(470, 400, DATA.faPC.map(x => x.toFixed(2)).join('   '), { s: 18, c: 'r' }) + cap(80, 424, 'ignores Ψ: too large for the weaker tests', { s: 14 }) +
        t(80, 466, 'refit without Ψ on the diagonal, repeat:', { s: 16 }) + fm(470, 466, DATA.faPA.map(x => x.toFixed(2)).join('   '), { s: 18, c: 'g' }) + check(850, 466, 'g', 24));
      return s;
    } });

  add({ s: 2, ti: 'Pause: the specific variance', b: '2.8',
    tech: PAUSE + ' Question: "A standardised test score loads 0.9 on a single factor. What is its specific variance ψ?" Hint: Var(x) = v² + ψ = 1. Step 1: ψ = 1 − 0.81 = 0.19: 81 % common, 19 % its own; a bar split 81 / 19.',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Your turn. A standardised test score, so its variance is one, loads 0.9 on a single factor. What is its specific variance, psi? <gap 4> {s1} 0.19. The common part is the loading squared, 0.81, and the rest, one minus 0.81, is the test's own. So eighty-one percent of its variance is shared with the other tests, and nineteen percent belongs to it alone.",
    why: 'Practises Var(xᵢ) = Σ vᵢⱼ² + ψᵢ.',
    svg: () => hd('Your turn') + pz() + box(60, 125, 880, 140, 'a', { fo: 0.07 }) + t(90, 160, 'A standardised score (variance 1)', { s: 22, w: 700 }) + t(90, 190, 'loads 0.9 on a single factor.', { s: 22, w: 700 }) +
      t(90, 236, 'What is its specific variance ψ?', { s: 24, c: 'a', w: 700 }) +
      frag(1, box(60, 290, 880, 200, 'g', { fo: 0.07 }) + fm(90, 336, 'ψ = 1 − 0.9² = 1 − 0.81 = 0.19', { s: 24, c: 'g' }) + check(560, 338, 'g', 30) +
        box(90, 380, 0.81 * 800, 44, 'a', { fo: 0.3, rx: 4, l: 'common 0.81', ls: 16 }) + box(90 + 0.81 * 800, 380, 0.19 * 800, 44, 'r', { fo: 0.3, rx: 4, l: 'own 0.19', ls: 16 }) +
        cap(90, 456, 'variance = squared loading + specific variance', { s: 15, c: 'i' })) });

  add({ s: 2, ti: 'Any rotation fits', b: '2.9',
    tech: 'A loading plot: four inputs as points in the (factor 1, factor 2) plane at the fitted loadings (0.66, −0.46), (0.63, −0.32), (0.54, 0.60), (0.34, 0.49). Step 1: (VT)(VT)ᵀ = VVᵀ for any orthogonal T; the axes turn by 35° so each input sits near one axis (simple structure). Step 2: notes: orthogonal vs oblique rotation; interpretability is subjective; factor scores by regression Z = XS⁻¹V; for plain reduction no gain over PCA.',
    mo: ['Fitted loadings.', 'Rotate the axes.', 'Scores, and when to bother.'],
    vo: "One more property, and it's an awkward one. If V fits, so does V times any rotation matrix T, because V T times its transpose is V T T transpose V transpose, and T T transpose is the identity. The loadings aren't unique. {s1} That freedom gets used. Here are four inputs plotted by their loadings on two factors. Turn the axes by thirty-five degrees, and each input lines up with just one factor, which is much easier to name. The factors can be kept at right angles, or allowed to correlate. But which axes are interpretable is a judgement, and it shouldn't be used to force your expectations onto the data. {s2} To place each example in factor space, regress the factors on the inputs: Z is X, times the inverse of the covariance S, times V. And if all you want is fewer dimensions, factor analysis gains nothing over principal components. Its value is the explanation: a few shared causes.",
    why: 'Non-uniqueness, rotation for interpretability, factor scores, and FA versus PCA.',
    svg: () => {
      const M = plane(260, 310, 220), V = DATA.rotV, ph = DATA.rotPhi * Math.PI / 180;
      let s = hd('Any rotation fits') + grid(M, -0.9, 0.95, -0.85, 0.9, { nogrid: 1 }) + t(470, 300, 'factor 1', { a: 'end', s: 14, c: 'd' }) + t(268, 118, 'factor 2', { s: 14, c: 'd' }) +
        V.map((p, i) => dot(M, p, 'b', { r: 7, l: 'x' + '₁₂₃₄'[i], ls: 16, lc: 'i' })).join('') + fm(560, 120, '(VT)(VT)ᵀ = V TTᵀ Vᵀ = VVᵀ', { s: 20, c: 'i' }) + cap(560, 148, 'any orthogonal T fits equally well');
      const ax = a => line(...M(-0.8 * Math.cos(a), -0.8 * Math.sin(a)), ...M(0.9 * Math.cos(a), 0.9 * Math.sin(a)), 'a', { sw: 2.5 });
      s += frag(1, ax(-ph) + ax(Math.PI / 2 - ph) + t(...M(0.92 * Math.cos(-ph), 0.92 * Math.sin(-ph)), 'rotated 1', { s: 14, c: 'a', w: 700 }) + t(...M(0.95 * Math.cos(Math.PI / 2 - ph), 0.95 * Math.sin(Math.PI / 2 - ph)), 'rotated 2', { s: 14, c: 'a', w: 700 }) +
        t(560, 200, 'turn by 35°: each input near one axis', { s: 17, c: 'a', w: 700 }) + t(560, 228, 'orthogonal, or oblique (correlated factors)', { s: 15 }) + t(560, 254, 'interpretability is a judgement', { s: 15, c: 'r' }));
      return s + frag(2, box(540, 300, 420, 190, 'k', { fo: 0.05 }) + t(560, 336, 'factor scores, by regression:', { s: 16 }) + fm(560, 368, 'Z = X S⁻¹ V', { s: 22, c: 'a' }) +
        t(560, 420, 'for reduction alone: no gain over PCA', { s: 16, c: 'd' }) + t(560, 450, 'its value: a few shared causes', { s: 16, c: 'g', w: 700 }));
    } });

  /* ============ S3 · SVD and matrix factorisation ============ */
  add({ s: 3, ti: 'Any table: the SVD', b: '2.10',
    tech: 'X (N x d) = V (N x N) · A (N x d, diagonal) · Wᵀ (d x d) as shapes. Labels: V eigenvectors of XXᵀ; W eigenvectors of XᵀX; A the singular values aᵢ = √λᵢ. Step 1: X = Σ aᵢ vᵢ wᵢᵀ as stacked rank-one layers, thick to thin; the thin ones can go. Step 2: Iris: a = √630.0, √36.2, √11.7, √3.6 = 25.10, 6.01, 3.41, 1.88.',
    mo: ['Any rectangular table.', 'A sum of rank-one layers.', 'Iris again.'],
    vo: "Both square matrices come together in the singular value decomposition, which works for any rectangular table. X equals V, times A, times W transpose. The columns of V are the eigenvectors of X X transpose. The columns of W are the eigenvectors of X transpose X. And A is diagonal, holding the singular values: the square roots of the eigenvalues the two matrices share. {s1} Read it as a sum of layers: each singular value times a column of V times a row of W transpose, a rank-one table. Order them by size, drop the thin layers, and you can still rebuild X with little error. {s2} For Iris, the singular values are the square roots of 630, 36.2, 11.7, and 3.6: about 25, 6, 3.4, and 1.9.",
    why: 'SVD as the common root of both eigenproblems, and as a sum of rank-one pieces.',
    svg: () => {
      let s = hd('Any table: the SVD') + shape(50, 100, 80, 170, 'X', 'N × d', 'b') + t(150, 195, '=', { a: 'middle', s: 30 }) + shape(175, 100, 170, 170, 'V', 'N × N', 'v') +
        shape(365, 100, 80, 170, 'A', 'N × d, diagonal', 'a') + shape(465, 100, 80, 80, 'Wᵀ', 'd × d', 'c') +
        cap(600, 120, 'V: eigenvectors of XXᵀ', { c: 'v', s: 16 }) + cap(600, 148, 'W: eigenvectors of XᵀX', { c: 'c', s: 16 }) + cap(600, 176, 'A: singular values aᵢ = √λᵢ', { c: 'a', s: 16 });
      s += frag(1, fm(50, 350, 'X = Σᵢ aᵢ vᵢ wᵢᵀ', { s: 24 }) + [26, 12, 6, 3].map((w, i) => box(380 + i * 70, 320, 50, 50, 'b', { fo: Math.min(0.6, w / 40), sw: w / 6, rx: 4 })).join('') + cap(380, 400, 'rank-one layers, thick to thin: drop the thin ones', { c: 'i' }));
      return s + frag(2, t(50, 460, 'Iris:', { s: 18, w: 700 }) + fm(120, 460, DATA.feXtX.map(v => '√' + f1(v)).join('  '), { s: 18, c: 'd' }) + fm(120, 494, DATA.feXtX.map(v => Math.sqrt(v).toFixed(2)).join('   '), { s: 20, c: 'a' }));
    } });

  add({ s: 3, ti: 'Customers times products', b: '2.11',
    tech: 'Purchase table X (4 customers x 5 products: flour, sugar, water, balls, shoes) = F (4 x 2: baking, sport) x G (2 x 5), all small integers (computed). Step 1: one entry worked: Dev\'s water = 2·1 + 1·1 = 3. Step 2: the SVD of X: singular values 8.66, 4.58, 0, 0: exactly two factors.',
    mo: ['A purchase table as a product.', 'One entry worked.', 'Two singular values.'],
    vo: "Matrix factorisation writes a big table as the product of two thin ones. Say the rows are customers and the columns are products, and each entry is how much that customer bought. People don't shop at random: their purchases follow a few hidden factors, like household size, income or taste. Here there are two, baking and sport. F says how much each customer leans on each factor; G says how much of each product each factor buys. {s1} Any entry is a sum over the factors. Dev bakes a lot, two, and plays a little sport, one. Baking buys one water and so does sport, so Dev buys two plus one, three. {s2} And the singular values of the table confirm it: 8.66, 4.58, and then zeros. Two factors account for everything.",
    why: 'A worked factorisation, checked with its singular values.',
    svg: () => {
      const cu = ['Ann', 'Ben', 'Cara', 'Dev'], pr = ['flour', 'sugar', 'water', 'balls', 'shoes'];
      let s = hd('Customers times products') + pr.map((p, j) => t(98 + j * 50 + 25, 112, p, { a: 'middle', s: 12, c: 'c' })).join('') + cu.map((c, i) => t(84, 145 + i * 38, c, { a: 'end', s: 14, c: 'b', w: 600 })).join('') +
        mat(90, 120, DATA.mfX.map(r => r.map(String)), { cw: 50, rh: 38, s: 18, hr: null }) + t(370, 210, '=', { a: 'middle', s: 30 }) +
        t(410 + 33, 112, 'bake', { a: 'middle', s: 12, c: 'a' }) + t(410 + 83, 112, 'sport', { a: 'middle', s: 12, c: 'r' }) + mat(402, 120, DATA.mfF.map(r => r.map(String)), { cw: 50, rh: 38, s: 18, colc: ['a', 'r'] }) +
        t(540, 210, '×', { a: 'middle', s: 26 }) + pr.map((p, j) => t(578 + j * 50 + 25, 112, p, { a: 'middle', s: 12, c: 'c' })).join('') + mat(570, 120, DATA.mfG.map(r => r.map(String)), { cw: 50, rh: 38, s: 18 }) +
        t(844, 145, 'bake', { s: 12, c: 'a' }) + t(844, 183, 'sport', { s: 12, c: 'r' }) +
        cap(90, 300, 'X: customers × products', { s: 14 }) + cap(402, 300, 'F: customers × factors', { s: 14 }) + cap(570, 300, 'G: factors × products', { s: 14 });
      s += frag(1, box(98 + 2 * 50, 125 + 3 * 38, 50, 38, 'g', { fo: 0.2, rx: 4 }) + fm(90, 360, "Dev's water = 2·1 + 1·1 = 3", { s: 20, c: 'g' }) + cap(90, 388, 'sum over the factors: F × G, entry by entry', { s: 14 }));
      return s + frag(2, box(560, 330, 400, 100, 'v', { fo: 0.08 }) + t(580, 364, 'singular values of X:', { s: 16, w: 700 }) + fm(580, 398, DATA.mfSV.map(v => v.toFixed(2)).join('   '), { s: 20, c: 'v' }) + t(580, 456, 'two factors explain it all', { s: 17, c: 'g', w: 700 }));
    } });

  add({ s: 3, ti: 'Topics, parts, and gaps', b: '2.11',
    tech: 'Three cards. Documents x words → topics (latent semantic indexing): each factor a topic, each document a mix. Step 1: nonnegative factorisation: all entries ≥ 0, so objects are built from parts. Step 2: recommendation: the purchase table with unknown cells marked "?", filled from F·G: Cara\'s shoes = 1·0 + 1·1 = 1.',
    mo: ['Documents and topics.', 'Nonnegative parts.', 'Filling in the gaps.'],
    vo: "The same split turns up everywhere. If the rows are documents and the columns are words, each factor is a topic, a group of words that go together, and each document is a mix of topics. That's latent semantic indexing. {s1} If you insist that both thin tables are nonnegative, the factors behave like parts that add up to the whole, with nothing cancelling out. {s2} And it can fill gaps. In a real purchase table most entries are unknown, because nobody has tried everything. Fit F and G to the entries you do know, and their product predicts the rest. Cara has never bought shoes, but the factors say she'd buy about one pair.",
    why: 'Where factorisation is used, including prediction of missing entries.',
    svg: () => hd('Topics, parts, and gaps') + card(40, 100, 290, 300, 'documents × words', [], 'b') + t(60, 170, 'each factor: a topic,', { s: 17 }) + t(60, 196, 'words that go together', { s: 17 }) + t(60, 240, 'each document:', { s: 17 }) + t(60, 266, 'a mix of topics', { s: 17 }) + t(60, 330, 'latent semantic indexing', { s: 15, c: 'b', w: 700 }) +
      frag(1, card(355, 100, 290, 300, 'nonnegative', [], 'a') + t(375, 170, 'all entries ≥ 0', { s: 17, m: 1 }) + t(375, 214, 'nothing cancels, so', { s: 17 }) + t(375, 240, 'factors act as parts', { s: 17 }) + t(375, 266, 'that add up to the whole', { s: 17 })) +
      frag(2, card(670, 100, 290, 300, 'recommendation', [], 'g') + mat(690, 150, [['4', '?', '2'], ['?', '0', '2'], ['2', '1', '?']], { cw: 50, rh: 34, s: 17 }) + t(870, 186, 'fit F, G to', { s: 14 }) + t(870, 206, 'the known', { s: 14 }) + t(870, 226, 'entries', { s: 14 }) +
        fm(690, 300, "Cara's shoes:", { s: 16 }) + fm(690, 328, '1·0 + 1·1 = 1', { s: 18, c: 'g' }) + cap(690, 360, 'predicted from F·G', { s: 14 })) });

  /* ============ S4 · Multidimensional scaling ============ */
  add({ s: 4, ti: 'Only distances', b: '2.12',
    tech: 'Left: points with only pairwise distance lines labelled dᵣₛ, no axes. Statement: "place N points in two dimensions so their Euclidean distances match the dᵣₛ"; unknown: the coordinates, their dimension, how the distances were measured. Step 1: three ghost copies of a small triangle of points: shifted, rotated, mirrored, all with the same distances: "so centre at the origin; rotation and mirror remain free".',
    mo: ['Only the distances are known.', 'Moves that keep every distance.'],
    vo: "Now the map. Multidimensional scaling starts from nothing but distances, d r s, between every pair of N points. You don't know their coordinates, how many dimensions they live in, or how the distances were measured. The goal: place the points in, say, two dimensions, so that the straight-line distances between them match the given ones as closely as possible. {s1} Some freedom can't be removed. Slide the whole picture, rotate it, or flip it over, and not one distance changes. So the solution is centred on the origin, and any rotation or mirror image of it is just as good.",
    why: 'The MDS problem and its built-in non-uniqueness.',
    svg: () => {
      const P = [[120, 200], [260, 140], [330, 260], [190, 320], [300, 380]];
      const E = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3], [2, 4], [3, 4], [1, 4]];
      let s = hd('Only distances') + E.map(([a, b]) => line(...P[a], ...P[b], 's', { sw: 1.2, op: 0.6 })).join('') + P.map(p => circ(...p, 7, 'c')).join('') + t(195, 160, 'dᵣₛ', { s: 16, c: 'a', w: 700 }) +
        t(440, 130, 'given: every distance dᵣₛ', { s: 18, w: 700 }) + t(440, 160, 'unknown: coordinates, dimension, how measured', { s: 16, c: 'd' }) + t(440, 210, 'place the points in 2-D so that', { s: 18 }) + t(440, 238, 'straight-line distances ≈ dᵣₛ', { s: 18, c: 'c', w: 700 });
      const tri = (dx, dy, a, m, c) => { const pts = [[0, 0], [60, -20], [30, 40]].map(([x, y]) => { x *= m; const X = x * Math.cos(a) - y * Math.sin(a), Y = x * Math.sin(a) + y * Math.cos(a); return [dx + X, dy + Y]; });
        return `<polygon points="${pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}" fill="${col(c)}" fill-opacity="0.15" stroke="${col(c)}" stroke-width="2"/>`; };
      return s + frag(1, tri(460, 360, 0, 1, 'c') + cap(460, 440, 'original') + tri(600, 340, 0, 1, 'b') + cap(600, 440, 'shifted') + tri(740, 370, 0.9, 1, 'v') + cap(720, 440, 'rotated') + tri(900, 360, 0, -1, 'a') + cap(850, 440, 'mirrored') +
        t(460, 490, 'same distances: centre it, and any rotation or mirror is as good', { s: 16, c: 'g', w: 700 }));
    } });

  add({ s: 4, ti: 'From distances to dot products', b: '2.12',
    tech: 'Formula ladder. d²ᵣₛ = ‖xʳ − xˢ‖² = bᵣᵣ + bₛₛ − 2bᵣₛ, with bᵣₛ = (xʳ)ᵀxˢ. Step 1: centre the points and average over r, over s, over both; solving gives bᵣₛ = 1/2 (d²ᵣ· + d²·ₛ − d²·· − d²ᵣₛ), a dot meaning an average (double centring; verified on the cities). Step 2: B = XXᵀ: feature embedding: eigenvectors cⱼ of B, coordinates √λⱼ · cⱼ.',
    mo: ['A squared distance in dot products.', 'Solve for the dot products.', 'Then feature embedding.'],
    vo: "Here's the trick. Write the squared distance between points r and s using dot products: b r r, plus b s s, minus two b r s, where b r s is the dot product of the two points. {s1} Now put the centre of the points at the origin, and average this equation over r, over s, and over both. Those three averages let you solve for every dot product: b r s is half of: the average squared distance in row r, plus the average in column s, minus the overall average, minus d r s squared. This is called double centring. {s2} The table of dot products, B, is X X transpose: exactly the similarity matrix from feature embedding. So take its eigenvectors, multiply each by the square root of its eigenvalue, and those are the coordinates.",
    why: 'The derivation in three lines, ending in the feature-embedding step.',
    svg: () => hd('From distances to dot products') + fm(60, 130, 'd²ᵣₛ = ‖xʳ − xˢ‖² = bᵣᵣ + bₛₛ − 2bᵣₛ', { s: 24 }) + cap(60, 162, 'bᵣₛ = (xʳ)ᵀxˢ, a dot product', { s: 16 }) +
      frag(1, cap(60, 220, 'centre the points; average over r, over s, over both; solve:', { s: 16, c: 'i' }) + fm(60, 268, 'bᵣₛ = 1/2 (d²ᵣ· + d²·ₛ − d²·· − d²ᵣₛ)', { s: 26, c: 'a' }) + cap(60, 300, 'a dot means an average over that index: double centring', { s: 15 })) +
      frag(2, box(60, 340, 880, 140, 'g', { fo: 0.07 }) + fm(80, 384, 'B = XXᵀ', { s: 24, c: 'v' }) + t(260, 382, 'the similarity matrix of feature embedding', { s: 17 }) +
        t(80, 432, 'eigenvectors cⱼ of B; coordinates', { s: 18 }) + fm(400, 432, '√λⱼ · cⱼ', { s: 22, c: 'g' }) + cap(80, 462, 'keep k dimensions, chosen from the eigenvalues as before', { s: 14 })) });

  add({ s: 4, ti: 'The map', b: '2.13',
    tech: 'Computed classical MDS on great-circle distances between 12 cities. Left: the raw output, axes as the eigenvectors give them (Europe tilted by 14°). Eigenvalues 14.27, 6.83, 0.03 (millions of km²): two dominate. Step 1: the same map turned north-up (a rotation, no mirror); every distance reproduced within 18 km. Step 2: note: with road distances, mountains and lakes would stretch the map.',
    mo: ['What the eigenvectors give.', 'Turned north-up.', 'Road distances would bend it.'],
    vo: "Here's that calculation on the twelve cities. The first two eigenvalues are fourteen and seven, in millions of square kilometres; the third is almost nothing. So two dimensions hold it all. This is the raw result. It's a map, but tilted by about fourteen degrees: the eigenvectors don't know which way is north. {s1} Rotate it, and there's Europe. Every one of the sixty-six distances comes back to within eighteen kilometres, and the small error is the curve of the Earth. {s2} If you fed it road distances instead, the map would distort. Where mountains or lakes force long detours, places get pushed apart to make room for the extra kilometres.",
    why: 'The cold-open map, now explained and verified.',
    svg: () => {
      const e = DATA.mdsEig;
      let s = hd('The map') + t(40, 96, 'eigenvalues (millions of km²):', { s: 15, c: 'd' }) + fm(270, 96, e.slice(0, 3).map(v => v.toFixed(2)).join('   ') + '   …', { s: 16, c: 'c' }) +
        fragOut(1, map(DATA.mdsRaw, 500, 320, 0.1, { c: 'v' }) + cap(500, 520, 'raw: the eigenvectors\' own axes, tilted 14°', { a: 'middle' }));
      s += frag(1, map(DATA.mdsAligned, 430, 320, 0.115) + cap(40, 520, 'turned north-up: all 66 distances within 18 km', { c: 'g', s: 16 }));
      return s + frag(2, box(700, 110, 270, 110, 'a', { fo: 0.08 }) + t(716, 140, 'road distances instead:', { s: 15, c: 'a', w: 700 }) + t(716, 166, 'mountains and lakes', { s: 15 }) + t(716, 190, 'stretch the map', { s: 15 }));
    } });

  add({ s: 4, ti: 'Pause: a mirror image', b: '2.14',
    tech: PAUSE + ' The city map flipped east-west (Lisbon on the right, Moscow on the left), beside the north-up map. Question: "Is the mirrored map a worse solution?" Step 1: No: every distance is unchanged; MDS cannot tell them apart; the distances alone never say which way is east.',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Your turn. Here's the same map, flipped left to right: Lisbon in the east, Moscow in the west. As an answer to the problem we set, is it any worse? <gap 4> {s1} No. Flipping changes no distance at all, so it fits the table exactly as well. The distances can't tell east from west. Only something outside the table, like knowing where Lisbon is, picks one of the two.",
    why: 'Checks the non-uniqueness point with the computed map.',
    svg: () => hd('Your turn') + pz() + map(DATA.mdsAligned, 245, 290, 0.095, { ls: 12 }) + cap(60, 470, 'north-up') + map(DATA.mdsAligned, 765, 290, 0.095, { flip: 1, c: 'a', ls: 12 }) + cap(600, 470, 'mirrored') +
      t(500, 108, 'Is the mirrored map a worse answer?', { a: 'middle', s: 22, c: 'a', w: 700 }) +
      frag(1, box(60, 490, 880, 50, 'g', { fo: 0.09 }) + cross(90, 523, 'g', 24) + t(110, 522, 'No: every distance is the same, so it fits the table equally well', { s: 18, c: 'g', w: 700 })) });

  add({ s: 4, ti: 'MDS is PCA, and beyond', b: '2.15',
    tech: 'Two panels. Left: "MDS on Euclidean distances = PCA": Iris checked, MDS coordinates and PCA scores agree to 10⁻¹³ (up to sign); PCA is cheaper when d < N; standardised distances ↔ PCA on the correlation matrix. Step 1: right: Sammon mapping: z = g(x | θ), nonlinear; minimise the stress Σ (‖zʳ − zˢ‖ − ‖xʳ − xˢ‖)² / ‖xʳ − xˢ‖².',
    mo: ['Classical MDS is PCA.', 'Sammon mapping.'],
    vo: "If your distances are ordinary Euclidean distances between data points, MDS gives exactly the principal components. On the Iris data, the two sets of coordinates agree to thirteen decimal places, up to sign. When there are fewer inputs than examples, PCA is the cheaper way to get there. And standardising each input before measuring distances is the same as PCA on the correlation matrix. {s1} MDS can also go beyond straight projections. Sammon mapping fits a nonlinear function, g of x, from the inputs to the map, chosen to make the mismatch between old and new distances small. Each squared mismatch is divided by the original distance, so short distances count for more.",
    why: 'Ties MDS back to PCA (verified) and opens the nonlinear door.',
    svg: () => hd('MDS is PCA, and beyond') + card(40, 100, 440, 330, 'MDS on Euclidean distances = PCA', [], 'c') + t(60, 170, 'Iris: MDS coordinates and', { s: 17 }) + t(60, 196, 'PCA scores agree to 10⁻¹³', { s: 17, c: 'g', w: 700 }) + cap(60, 220, '(up to sign)', { s: 14 }) +
      t(60, 270, 'fewer inputs than examples:', { s: 16 }) + t(60, 294, 'PCA is cheaper', { s: 16, c: 'c', w: 700 }) + t(60, 344, 'standardised distances', { s: 16 }) + t(60, 368, '= PCA on the correlation matrix', { s: 16, c: 'c', w: 700 }) +
      frag(1, card(520, 100, 440, 330, 'Sammon mapping', [], 'v') + fm(540, 170, 'z = g(x | θ), nonlinear', { s: 18, c: 'v' }) + t(540, 220, 'minimise the stress:', { s: 16 }) +
        fm(540, 262, 'Σ (‖zʳ−zˢ‖ − ‖xʳ−xˢ‖)²', { s: 17 }) + line(540, 278, 830, 278, 'p', { sw: 1.5 }) + fm(630, 304, '‖xʳ − xˢ‖²', { s: 17 }) + cap(540, 360, 'any regression model can be g', { s: 15 }) + cap(540, 384, 'short distances weigh more', { s: 15 })) });

  /* ============ S5 · Outro ============ */
  add({ s: 5, ti: 'One trick, four readings', b: '2.16',
    tech: 'Four rows, each a method with its input → output and its eigenproblem: feature embedding (similarities XXᵀ → coordinates √λ v); factor analysis (Σ = VVᵀ + Ψ → loadings, hidden causes); SVD / factorisation (X = VAWᵀ, X ≈ FG → thin factors); MDS (distances → B by double centring → map). Step 1: tease line: "all unsupervised. With labels, find the directions that separate the classes." Step 2: title.',
    mo: ['Four methods, one eigenproblem.', 'What labels would change.', 'Hidden Causes, Faithful Maps.'],
    vo: "So, four readings of one idea. Feature embedding gets coordinates from a table of similarities. Factor analysis explains the covariance with a few hidden causes plus each input's own noise. The singular value decomposition, and matrix factorisation, write a table as the product of two thin ones. And multidimensional scaling turns distances into dot products, and dot products into a map. {s1} None of them looks at labels. When the examples come with classes, there's a better question to ask: which directions pull the classes apart? {s2} Hidden causes, faithful maps.",
    why: 'Recap and a tease of supervised projection.',
    svg: () => hd('One trick, four readings') + [['feature embedding', 'similarities XXᵀ  →  coordinates √λ · v', 'b'], ['factor analysis', 'Σ = VVᵀ + Ψ  →  loadings: hidden causes', 'a'], ['SVD, factorisation', 'X = VAWᵀ,  X ≈ FG  →  thin factors', 'v'], ['multidimensional scaling', 'distances  →  dot products B  →  a map', 'c']].map(([a, b, c], i) =>
      box(40, 90 + i * 70, 920, 56, c, { fo: 0.08 }) + t(60, 125 + i * 70, a, { s: 18, c, w: 700 }) + fm(330, 125 + i * 70, b, { s: 17 })).join('') +
      frag(1, t(500, 405, 'none uses labels: with classes, which directions pull them apart?', { a: 'middle', s: 18, c: 'r' })) +
      frag(2, t(500, 490, 'Hidden Causes, Faithful Maps', { a: 'middle', s: 44, c: 'g', w: 800 })) });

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
