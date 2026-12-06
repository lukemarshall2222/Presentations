/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when not given) · b: outline beat ids
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions its source text. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, g, frag, fragOut, stamp, card, result, check, cross, strike, ring, pl,
    rover, car, drone, sat, arm, person, doc, cloud, dots, col, n1 } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'Words first', fam: 'wh' },
    { id: 'S2', name: '① Writing down what it must do', fam: 'dm' },
    { id: 'S3', name: '② When the world changes', fam: 'br' },
    { id: 'S4', name: '③ Trusting what it learned', fam: 'au' },
    { id: 'S5', name: '④ Choosing a process', fam: 'vf' },
    { id: 'S6', name: 'Model a little', fam: 'tr' },
    { id: 'S7', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  // d defaults to an estimate from the narration: ~14.5 spoken characters a second, plus lead-in and pauses
  const add = f => {
    if (!f.d) {
      const words = f.vo.replace(/\{s\d+\}\s*/g, '').replace(/<gap [\d.]+>\s*/g, '');
      f.d = Math.round(words.length / 14.5 + 2.5 + 4 * (f.vo.match(/<gap /g) || []).length);
    }
    F.push(f);
  };
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const hd = (s, sub) => t(40, 50, s, { s: 24, w: 800 }) + (sub ? t(40 + s.length * 13.2 + 18, 50, sub, { s: 16, c: 'd' }) : '');
  const pause = (f, cue = 'Your turn.', x = 930, y = 62, cx = 500, cy = 470) => frag(f, ring(x, y, 4, { l: 'pause · 4 s' }) + t(cx, cy, cue, { a: 'middle', s: 22, c: 'a', w: 700 }));
  const PAUSE = 'Template pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  const rect = (x, y, w, h, c, fo = 0.3, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx || 0}" fill="${col(c)}" fill-opacity="${fo}"${o.sw ? ` stroke="${col(o.sc || c)}" stroke-width="${o.sw}"` : ''}${o.dash ? ' stroke-dasharray="5 5"' : ''}/>`;
  const circle = (x, y, r, c, o = {}) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${o.fill === false ? 'none' : col(o.fill || c)}" fill-opacity="${o.fo != null ? o.fo : 1}" stroke="${col(c)}" stroke-width="${o.sw || 0}"${o.dash ? ' stroke-dasharray="5 5"' : ''}/>`;
  const path = (d, c, o = {}) => `<path d="${d}" fill="${o.fill ? col(o.fill) : 'none'}" fill-opacity="${o.fo != null ? o.fo : 0.2}" stroke="${col(c)}" stroke-width="${o.sw || 2.5}" stroke-linecap="round" stroke-linejoin="round"${o.dash ? ' stroke-dasharray="6 6"' : ''}/>`;
  // a curve with an arrowhead at its end: d is the path, (hx, hy) a point just before the end (sets the head's direction)
  const curveA = (d, hx, hy, ex, ey, c, o = {}) => path(d, c, { sw: o.sw || 2.2, dash: o.dash }) + arr(hx, hy, ex, ey, c, { sw: 0.1, h: o.h || 10 });
  // an arc of a circle from a1 to a2 degrees (clockwise, SVG angles, under 180°), with an arrowhead at a2
  const P2 = (cx, cy, r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
  const arcA = (cx, cy, r, a1, a2, c, o = {}) => {
    const [x1, y1] = P2(cx, cy, r, a1), [x2, y2] = P2(cx, cy, r, a2), [x0, y0] = P2(cx, cy, r, a2 - 4);
    return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${col(c)}" stroke-width="${o.sw || 4}" stroke-linecap="round"/>` + arr(x0, y0, x2 + (x2 - x0) * 0.6, y2 + (y2 - y0) * 0.6, c, { sw: 0.1, h: o.h || 12 });
  };
  // a red burst (a hazard, a defect)
  const burst = (x, y, r, c = 'r') => `<polygon points="${Array.from({ length: 16 }, (_, k) => { const a = k * Math.PI / 8, rr = k % 2 ? r * 0.45 : r; return `${n1(x + rr * Math.cos(a))},${n1(y + rr * Math.sin(a))}`; }).join(' ')}" fill="${col(c)}" fill-opacity=".35" stroke="${col(c)}" stroke-width="2" stroke-linejoin="round"/>`;
  // multi-line text centred on (cx, cy)
  const lab = (cx, cy, s, o = {}) => { const n = String(s).split('\n').length, sz = o.s || 14; return t(cx, n1(cy - (n - 1) * sz * 0.625 + sz * 0.36), s, { a: 'middle', s: sz, w: o.w || 600, c: o.c }); };
  const lbox = (x, y, w, h, c, s, o = {}) => box(x, y, w, h, c, { fo: o.fo != null ? o.fo : 0.14, rx: o.rx != null ? o.rx : 9, sw: o.sw || 2, dash: o.dash }) + lab(x + w / 2, y + h / 2, s, { s: o.s || 14, c: o.lc, w: o.w });
  // a speech bubble with a tail toward (tx, ty)
  const bubble = (x, y, w, h, s, tx, ty, o = {}) => path(`M${x + 18} ${y + h} L${tx} ${ty} L${x + 36} ${y + h}`, 'p', { fill: 'p', fo: 0.06, sw: 1.8 }) +
    box(x, y, w, h, 'p', { fo: 0.06, rx: 10 }) + lab(x + w / 2, y + h / 2, s, { s: o.s || 14 });

  /* ---------------- new pieces: the four challenges ---------------- */
  const CC = [null, 'v', 'a', 'l', 'b'];
  const CN = [null, 'Write down what it must do', 'Stay safe when the world changes', 'Trust what it learned', 'Choose how to build it'];
  const chip = (cx, cy, n, c, r = 17) => circle(cx, cy, r, c, { fo: 0.2, sw: 2 }) + t(cx, cy + r * 0.33, String(n), { a: 'middle', s: r * 0.95, c, w: 800 });
  const hdC = (n, s, sub) => chip(54, 42, n, CC[n], 16) + t(80, 50, s, { s: 24, w: 800 }) + (sub ? t(80 + s.length * 13.2 + 16, 50, sub, { s: 16, c: 'd' }) : '');

  /* ---------------- new pieces: icons ---------------- */
  // the high-assurance monitor: a green shield with a check
  const shield = (x, y, k = 1, c = 'g') => g(`<path d="M0 -26 L22 -18 V0 Q22 18 0 28 Q-22 18 -22 0 V-18 Z" fill="${col(c)}" fill-opacity=".2" stroke="${col(c)}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path d="M-9 1 L-2 8 L10 -7" fill="none" stroke="${col(c)}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`, { x, y, k });
  // an aircraft, side view
  const jet = (x, y, o = {}) => {
    const C = col(o.c || 'b'), k = o.k || 1;
    return g(`<path d="M-58 2 Q-60 -6 -50 -8 L36 -8 Q54 -8 62 0 Q54 8 36 8 L-50 8 Q-60 8 -58 2 Z" fill="${C}" fill-opacity=".18" stroke="${C}" stroke-width="2.4" stroke-linejoin="round"/>` +
      `<path d="M-8 2 L-30 26 H-18 L14 4 Z" fill="${C}" fill-opacity=".35" stroke="${C}" stroke-width="2" stroke-linejoin="round"/>` +
      `<path d="M-46 -8 L-58 -30 H-48 L-30 -8 Z" fill="${C}" fill-opacity=".35" stroke="${C}" stroke-width="2" stroke-linejoin="round"/>` +
      `<path d="M40 -6 Q48 -6 54 -2" fill="none" stroke="${C}" stroke-width="2"/>`, { x, y, k }) +
      (o.l ? t(x, y + 46 * k, o.l, { a: 'middle', s: o.ls || 14, c: o.lc || 'd', w: 600 }) : '');
  };
  // a small neural network (gold): layers of nodes joined by thin edges
  const nnet = (x, y, w, h, layers = [3, 4, 4, 2], c = 'l', o = {}) => {
    const P = layers.map((n, i) => Array.from({ length: n }, (_, j) => [x + (layers.length === 1 ? w / 2 : i * w / (layers.length - 1)), y + (j + 1) * h / (n + 1)]));
    let s = '';
    for (let i = 0; i + 1 < P.length; i++) P[i].forEach(a => P[i + 1].forEach(b => { s += line(a[0], a[1], b[0], b[1], c, { sw: 1, op: 0.35 }); }));
    P.flat().forEach(([px, py]) => { s += circle(px, py, o.r || 6.5, c, { fo: 0.35, sw: 2 }); });
    return s;
  };
  // a requirements table: a header row and ruled cells; marks: {'r,c': colour} fills a cell
  const tgrid = (x, y, cols, rows, cw, rh, c = 'v', o = {}) => {
    let s = rect(x, y, cols * cw, rh, c, 0.3) + rect(x, y, cols * cw, rows * rh, c, 0.06, { sw: 1.8, sc: c });
    for (let i = 1; i < cols; i++) s += line(x + i * cw, y, x + i * cw, y + rows * rh, c, { sw: 1, op: 0.55 });
    for (let j = 1; j < rows; j++) s += line(x, y + j * rh, x + cols * cw, y + j * rh, c, { sw: 1, op: 0.55 });
    for (let j = 1; j < rows; j++) for (let i = 0; i < cols; i++) {
      const k = `${j},${i}`, m = o.marks && o.marks[k];
      if (m) s += rect(x + i * cw + 3, y + j * rh + 3, cw - 6, rh - 6, m, 0.4, { rx: 3 });
      if (!(o.blank && o.blank[k])) s += line(x + i * cw + 10, y + j * rh + rh / 2, x + i * cw + cw - 12 - ((i * 7 + j * 11) % 3) * 9, y + j * rh + rh / 2, c, { sw: 2.6, op: 0.5 });
    }
    return s;
  };
  // a state diagram: three lilac states, drawn about (x, y); o.names, o.on (index lit in teal)
  const sdiag = (x, y, k = 1, o = {}) => {
    const N = o.names || ['idle', 'maneuver', 'hold'], S = [[-90, -40], [90, -40], [0, 55]], r = 34;
    const st = (i) => circle(S[i][0], S[i][1], r, o.on === i ? 'c' : 'v', { fo: o.on === i ? 0.3 : 0.16, sw: 2.2 }) + lab(S[i][0], S[i][1], N[i], { s: 12.5 });
    const edge = (a, b, bend) => { const [x1, y1] = S[a], [x2, y2] = S[b], dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
      const sx = x1 + ux * r, sy = y1 + uy * r, ex = x2 - ux * (r + 2), ey = y2 - uy * (r + 2), mx = (sx + ex) / 2 - uy * bend, my = (sy + ey) / 2 + ux * bend;
      return curveA(`M${n1(sx)} ${n1(sy)} Q${n1(mx)} ${n1(my)} ${n1(ex)} ${n1(ey)}`, n1(ex - (ex - mx) * 0.2), n1(ey - (ey - my) * 0.2), n1(ex), n1(ey), 'v', { sw: 1.8, h: 9 }); };
    return g(edge(0, 1, -16) + edge(1, 2, -12) + edge(2, 0, -12) + st(0) + st(1) + st(2), { x, y, k });
  };
  // the sun, with rays
  const sun = (x, y, r = 22) => circle(x, y, r, 'a', { fo: 0.35, sw: 2 }) + Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return line(n1(x + (r + 6) * Math.cos(a)), n1(y + (r + 6) * Math.sin(a)), n1(x + (r + 15) * Math.cos(a)), n1(y + (r + 15) * Math.sin(a)), 'a', { sw: 2.5 }); }).join('');
  // a screen (a simulator): a teal frame with a stand
  const screen = (x, y, w, h, c = 'c') => box(x, y, w, h, c, { fo: 0.08, rx: 6 }) + line(x + w / 2, y + h, x + w / 2, y + h + 12, c, { sw: 2.5 }) + line(x + w / 2 - 22, y + h + 12, x + w / 2 + 22, y + h + 12, c, { sw: 2.5 });
  // code: a blue card with mono lines
  const code = (x, y, w, h) => box(x, y, w, h, 'b', { fo: 0.1, rx: 6 }) + ['{ if (x) {', '    act();', '  }', '}'].map((s, i) => t(x + 12, y + 24 + i * 17, s, { s: 12, m: 1, c: 'b' })).join('');

  /* ---------------- the loop: the recommended process ---------------- */
  const lnum = (x, y, n, c) => circle(x, y, 11, c, { fo: 0.22, sw: 1.8 }) + t(x, y + 4.5, String(n), { a: 'middle', s: 13, c, w: 800 });
  const LP = {
    eng: () => person(500, 100, { k: 0.8 }) + t(526, 98, 'systems / software engineer', { s: 13, c: 'd' }),
    A: () => arr(500, 117, 500, 132, 'd', { sw: 2, h: 8 }) + lbox(370, 132, 260, 48, 'v', 'requirements models\n(including the environment)', { s: 13.5 }),
    B: () => arr(500, 180, 500, 214, 'd', { sw: 2, h: 8 }) + lbox(370, 214, 260, 48, 'c', 'formal verification ·\ncustomer validation by simulation', { s: 13.5 }),
    L1: () => curveA('M630 238 C686 236 686 158 638 156', 650, 157, 632, 156, 'c') + lnum(686, 198, 1, 'c') + t(702, 203, 'model · analyze', { s: 12.5, c: 'c', w: 600 }),
    C: () => arr(500, 262, 500, 296, 'd', { sw: 2, h: 8 }) + lbox(425, 296, 150, 40, 'b', 'implementation', { s: 14 }),
    L2: () => curveA('M575 316 C900 316 900 146 638 146', 652, 146, 632, 146, 'c') + lnum(706, 345, 2, 'c') + t(722, 350, 'testing, with runtime verification', { s: 12.5, c: 'c', w: 600 }),
    Dd: () => arr(500, 336, 500, 372, 'd', { sw: 2, h: 8 }) + lbox(385, 372, 230, 48, 'b', 'operational system,\nrunning in its environment', { s: 13.5 }),
    L3: () => curveA('M520 420 C540 474 668 474 626 410', 630, 418, 617, 400, 'g') + lnum(664, 470, 3, 'g') + t(680, 475, 'runtime verification', { s: 12.5, c: 'g', w: 600 }),
    L4: () => curveA('M385 396 C230 396 230 96 466 96', 456, 96, 480, 96, 'a') + lnum(236, 214, 4, 'a') + t(250, 244, 'operations-to-development', { a: 'end', s: 12.5, c: 'a', w: 600 }) + t(250, 261, 'feedback', { a: 'end', s: 12.5, c: 'a', w: 600 }),
  };
  const loopAll = () => LP.eng() + LP.A() + LP.B() + LP.L1() + LP.C() + LP.L2() + LP.Dd() + LP.L3() + LP.L4();

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'Out of harm’s way', b: 'S0.1',
    tech: 'Three machines build across the top in blue: a delivery drone, a mine-hunting rover beside an amber mine, a servicing spacecraft beside a satellite. Step 4: a red quote card across the bottom.',
    mo: ['Autonomy is arriving.', 'Delivery drones.', 'Vehicles that steer themselves and hunt mines.', 'Spacecraft that repair satellites in orbit.', '“No good can come from autonomy without proper assurance.”'],
    vo: "Autonomous systems are arriving everywhere. {s1} Drones that deliver packages. {s2} Ground vehicles that steer themselves and hunt for mines. {s3} Even spacecraft that repair satellites in geosynchronous orbit, where no person could go. They can work faster and cheaper than people, and they keep people out of harm's way. {s4} But a 2020 report on autonomy put the catch in one line: no good can come from autonomy without proper assurance.",
    why: 'Opens on the promise, then the catch that the whole video answers.',
    svg: () => hd('Out of harm’s way') +
      frag(1, drone(190, 200, { k: 1.4 }) + path('M175 232 h30 v22 h-30 Z', 'a', { fill: 'a', fo: 0.25, sw: 2 }) + cap(190, 300, 'delivery', { a: 'middle' })) +
      frag(2, rover(480, 210, { k: 1.4 }) + circle(590, 232, 13, 'a', { fo: 0.35, sw: 2 }) + line(583, 219, 597, 245, 'a', { sw: 2 }) + line(597, 219, 583, 245, 'a', { sw: 2 }) + cap(510, 300, 'mine detection', { a: 'middle' })) +
      frag(3, sat(790, 175, { k: 1.1 }) + arm(880, 230, { k: 0.8, open: 1 }) + cap(820, 300, 'repair in orbit', { a: 'middle' })) +
      frag(4, box(130, 350, 740, 120, 'r', { fo: 0.08 }) + t(150, 374, 'a 2020 U.S. research report', { s: 13, c: 'r', w: 700 }) +
        t(500, 418, '“No good can come from autonomy', { a: 'middle', s: 26, w: 700 }) + t(500, 452, 'without proper assurance.”', { a: 'middle', s: 26, w: 700 })) });

  add({ s: 0, ti: 'Four challenges', b: 'S0.2',
    tech: 'Four cards build down the left, each led by its challenge chip in the challenge colour: ① lilac, ② amber, ③ gold, ④ blue. Step 5: the process loop, small and faint, fades in on the right, with a green caption under it.',
    mo: ['Four challenges.', '① Write down what it must do.', '② Stay safe when the world changes.', '③ Trust what it learned.', '④ Choose how to build it.', 'One process that puts the answers together.'],
    vo: "Assuring an autonomous system raises four big challenges. {s1} First, writing down precisely what it must do. {s2} Second, keeping it safe when its world changes after deployment. {s3} Third, trusting the parts it learned from data. {s4} And fourth, choosing a development process at all. {s5} We'll take them in order, and finish with one process that puts the answers together: small formal models, checked a little at a time, and a proven monitor watching the system once it runs.",
    why: 'Gives the viewer the map of the whole video.',
    svg: () => hd('Four challenges') +
      [1, 2, 3, 4].map(n => frag(n, box(40, 4 + n * 86, 470, 70, CC[n], { fo: 0.09 }) + chip(76, 39 + n * 86, n, CC[n], 19) + t(110, 46 + n * 86, CN[n], { s: 20, w: 700 }))).join('') +
      frag(5, g(loopAll(), { x: 520, y: 70, k: 0.47, op: 0.85 }) + t(760, 330, 'model a little · check a little', { a: 'middle', s: 16, c: 'g', w: 700 }) + t(760, 354, 'keep a monitor watching', { a: 'middle', s: 16, c: 'g', w: 700 })) });

  /* ============ S1 · Words first ============ */
  add({ s: 1, ti: 'Three kinds of system', b: 'S1.1',
    tech: 'Three columns build. Tele-operated: a paper-grey person with a dashed control link to a drone. Automated: a robot arm inside a dashed slate cage (controlled surroundings). Autonomous: a rover on amber rolling ground with amber arrows of change. Step 4: an amber line across the bottom with its dim attribution.',
    mo: ['Three kinds of system.', 'Tele-operated: a person drives it.', 'Automated: a preprogrammed job, in controlled surroundings.', 'Autonomous: adapts to change on its own.', 'Handling surprises safely: maybe a decade or more away.'],
    vo: "First, some words. Three quite different kinds of system get called autonomous. {s1} A tele-operated system is driven directly by a person, like a surgical robot or a remote-controlled vehicle. {s2} An automated system works largely unsupervised, but it's preprogrammed, like an industrial robot packaging products in controlled surroundings. {s3} A truly autonomous system goes further. It adapts on its own when its conditions change. {s4} Those are still rare. A 2019 Rand Corporation forecast said systems that handle unexpected events safely may be a decade or more away.",
    why: 'Separates three ideas the word "autonomous" usually blurs.',
    svg: () => hd('Three kinds of system') +
      frag(1, person(110, 220, { k: 1.1 }) + path('M135 215 Q190 170 236 196', 'p', { dash: 1, sw: 2 }) + drone(270, 210, { k: 1 }) +
        t(190, 120, 'Tele-operated', { a: 'middle', s: 21, w: 800 }) + cap(190, 320, 'a person drives it', { a: 'middle', c: 'i' }) + cap(190, 342, 'surgical robots, remote vehicles', { a: 'middle', s: 13 })) +
      frag(2, box(420, 150, 160, 140, 's', { fo: 0.03, dash: 1, rx: 6 }) + arm(500, 230, { k: 1 }) +
        t(500, 120, 'Automated', { a: 'middle', s: 21, w: 800 }) + cap(500, 320, 'a preprogrammed job', { a: 'middle', c: 'i' }) + cap(500, 342, 'in controlled surroundings', { a: 'middle', s: 13 })) +
      frag(3, path('M690 262 Q730 236 770 258 T850 252 T930 262', 'a', { sw: 2.5 }) + rover(810, 225, { k: 1.1 }) + arcA(810, 210, 70, 200, 250, 'a', { sw: 2.5, h: 10 }) +
        t(810, 120, 'Autonomous', { a: 'middle', s: 21, w: 800 }) + cap(810, 320, 'adapts to change on its own', { a: 'middle', c: 'i' }) + cap(810, 342, 'still rare', { a: 'middle', s: 13 })) +
      frag(4, t(500, 440, 'Handling surprises safely: maybe a decade or more away.', { a: 'middle', s: 21, c: 'a', w: 700 }) + cap(500, 468, 'a 2019 Rand Corporation forecast', { a: 'middle', s: 13 })) });

  add({ s: 1, ti: 'Hands on the wheel', b: 'S1.2',
    tech: 'A grey road with a dashed centre line. A blue car and a slate car ahead, a teal double arrow between them labelled "safe distance". Step 2: an amber sun top right with a dashed glare line to the car; a red burst on the road with "?". Step 3: a paper-grey driver icon above the car, "people are poor monitors" in red, and a small green camera note. Step 4: the definition line at the bottom.',
    mo: ['A driver-assistance system.', 'It keeps its lane, and its distance.', 'A surprise: sunlight hides an obstacle.', 'People are poor monitors.', 'From here on: autonomous = runs largely without people.'],
    vo: "Most of what's on the road today is automated, not autonomous. {s1} A driver-assistance system can keep a car in its lane, and a safe distance from the car ahead. {s2} But it can't handle surprises, like sunlight that hides an obstacle from its sensors. So the driver must keep their hands on the wheel. {s3} The trouble is, people are poor monitors, and fatal crashes have happened. One carmaker now watches its drivers with a camera, and switches the system off if they stop watching the road. {s4} From here on, autonomous just means a system that does its job largely without people. Even an airliner counts, for most of a flight.",
    why: 'A familiar case of the gap between automated and autonomous.',
    svg: () => hd('Hands on the wheel') +
      rect(40, 250, 920, 110, '#2a2f38', 0.6) + line(40, 305, 960, 305, 'p', { dash: 1, sw: 2, op: 0.5 }) +
      frag(1, car(260, 290, { k: 1.25 }) + car(560, 290, { k: 1.25, c: 's' }) + arr(410, 340, 330, 340, 'c', { sw: 2, h: 8 }) + arr(410, 340, 494, 340, 'c', { sw: 2, h: 8 }) +
        t(410, 330, 'safe distance', { a: 'middle', s: 13, c: 'c', w: 600 }) + cap(260, 390, 'keeps its lane', { a: 'middle' })) +
      frag(2, sun(880, 120) + line(860, 140, 330, 270, 'a', { dash: 1, sw: 2 }) + burst(760, 330, 20) + t(760, 300, '?', { a: 'middle', s: 30, c: 'a', w: 800 }) + cap(880, 182, 'glare', { a: 'middle', c: 'a' })) +
      frag(3, person(230, 170, { k: 0.9 }) + t(262, 160, 'hands on the wheel…', { s: 15, c: 'p' }) + t(262, 184, 'people are poor monitors', { s: 17, c: 'r', w: 700 }) +
        cap(40, 412, 'one carmaker watches the driver with a camera, and switches the system off', { s: 14 })) +
      frag(4, t(40, 470, 'From here on, “autonomous” = runs largely without people.', { s: 20, w: 700 }) + cap(40, 496, 'even an airliner, for most of a flight', { s: 14 })) });

  add({ s: 1, ti: 'Critical, required, assured', b: 'S1.3',
    tech: 'Left: step 1, a card "critical system" with a rover ✓ and a payroll document ✗. Right: step 2, a slate field of grey dots (all implementations) with a lilac blob of blue dots (acceptable ones), "requirements". Step 3: two small fields below it: a too-tight blob leaving good dots outside (overspecified), a too-loose blob holding red dots (underspecified). Step 4: two definition cards on the left.',
    mo: ['Some definitions.', 'Critical: a failure could injure, kill, or wreck costly equipment.', 'Requirements: the set of all acceptable implementations.', 'Not too tight; not too loose.', 'Property: holds on every run. Assurance: confidence the requirements are met.'],
    vo: "Next, a few definitions. {s1} A critical system is one where a malfunction could injure or kill someone, or destroy costly equipment. Many robots qualify. A payroll program doesn't. {s2} A system's requirements are the set of all its acceptable implementations. {s3} So they shouldn't be overspecified, ruling out good implementations, or underspecified, letting in bad ones. {s4} A property is a statement that must hold on every run. And assurance is confidence that the system meets its requirements.",
    why: 'The vocabulary the rest of the video leans on.',
    svg: () => hd('Critical, required, assured') +
      frag(1, card(40, 80, 340, 160, 'critical system', [], 'r', { fo: 0.06 }) + rover(120, 160, { k: 0.9 }) + check(120, 222, 'g', 22) +
        doc(230, 118, 80, 84, 'payroll', null, { c: 's', ts: 12 }) + cross(270, 228, 'd', 22) + cap(210, 262, 'a malfunction could injure, kill,', { a: 'middle', s: 13.5 }) + cap(210, 280, 'or destroy costly equipment', { a: 'middle', s: 13.5 })) +
      frag(2, box(420, 80, 540, 230, 's', { fo: 0.03, rx: 8, sw: 1.5 }) + dots(690, 195, 255, 105, 46, 's', { seed: 3, r: 3.5, op: 0.7 }) +
        cloud(690, 195, 150, 72, { c: 'v', fo: 0.12 }) + dots(690, 195, 118, 52, 14, 'b', { seed: 5, r: 4.5 }) + t(690, 112, 'requirements = every acceptable implementation', { a: 'middle', s: 14, c: 'v', w: 700 })) +
      frag(3, box(420, 330, 260, 150, 's', { fo: 0.03, rx: 8, sw: 1.5 }) + dots(550, 405, 90, 40, 9, 'b', { seed: 11, r: 4.5 }) + cloud(520, 400, 45, 26, { c: 'r', dash: 1, fo: 0.06 }) +
        cap(550, 470, 'overspecified: good ones ruled out', { a: 'middle', s: 13 }) +
        box(700, 330, 260, 150, 's', { fo: 0.03, rx: 8, sw: 1.5 }) + cloud(830, 400, 112, 50, { c: 'r', dash: 1, fo: 0.06 }) + dots(830, 400, 60, 28, 8, 'b', { seed: 13, r: 4.5 }) +
        circle(752, 392, 5, 'r') + circle(905, 410, 5, 'r') + circle(880, 372, 5, 'r') + cap(830, 470, 'underspecified: bad ones let in', { a: 'middle', s: 13 })) +
      frag(4, card(40, 318, 340, 74, 'property', ['a statement that holds on every run'], 'v', { sans: 1, bs: 15 }) +
        card(40, 406, 340, 74, 'assurance', ['confidence the requirements are met'], 'g', { sans: 1, bs: 15 })) });

  add({ s: 1, ti: 'Verify, and validate', b: 'S1.4',
    tech: 'A lilac formal-model document in the centre. Step 1: left, a green ✓ and "does the model have the right properties?". Step 2: right, a paper-grey customer at a teal simulator screen and "is it the right model?". Step 3: a small table below, one cell red and empty (a missing case), one cell red with two values (two answers), with "coverage" and "disjointness". Step 4: three pills along the bottom.',
    mo: ['A formal model: a precise meaning.', 'Verification: does the model have the right properties?', 'Validation: is it the right model?', 'Consistency: no missing cases, no double answers.', 'Model checkers, theorem provers, SMT solvers.'],
    vo: "Formal methods are mathematics-based ways to describe systems and reason about them. A formal model has a precise meaning. {s1} Formal verification proves that the model has the right properties: that it's consistent, complete and safe. {s2} Validation asks a different question. Is it the right model? Does it describe what the customer actually intends? {s3} One simple, automatic tool is a consistency checker. It checks for coverage, meaning no missing cases, and disjointness, meaning no case with two answers. {s4} Others include model checkers, theorem provers, and S-M-T solvers.",
    why: 'The verification / validation split organizes the whole process later.',
    svg: () => hd('Verify, and validate') +
      doc(420, 86, 160, 130, 'formal model') + cap(500, 236, 'a precise meaning', { a: 'middle', s: 13 }) +
      frag(1, arr(410, 150, 330, 150, 'g', { sw: 2 }) + t(60, 128, 'Verification', { s: 21, w: 800, c: 'g' }) + t(60, 156, 'does the model have', { s: 16 }) + t(60, 178, 'the right properties?', { s: 16 }) + check(310, 124, 'g', 30)) +
      frag(2, arr(590, 150, 666, 150, 'c', { sw: 2 }) + screen(690, 100, 130, 80) + path('M705 160 L735 140 L760 152 L800 118', 'c', { sw: 2 }) + person(880, 150, { k: 0.9 }) +
        t(690, 228, 'Validation', { s: 21, w: 800, c: 'c' }) + t(690, 254, 'is it the right model?', { s: 16 })) +
      frag(3, tgrid(220, 300, 4, 4, 60, 30, 'v', { marks: { '2,1': 'r', '3,2': 'r' }, blank: { '2,1': 1 } }) + t(310, 382, '?', { a: 'middle', s: 18, c: 'r', w: 800 }) +
        t(370, 410, 'a | b', { a: 'middle', s: 13, c: 'r', w: 700, m: 1 }) +
        t(500, 330, 'coverage: no missing cases', { s: 17, w: 600 }) + t(500, 360, 'disjointness: no case with two answers', { s: 17, w: 600 }) + cap(500, 390, 'a consistency checker: automatic', { s: 14 })) +
      frag(4, pill(220, 450, 'model checkers', 'v') + pill(400, 450, 'theorem provers', 'v') + pill(588, 450, 'SMT solvers', 'v')) });

  add({ s: 1, ti: 'It lives in the software', b: 'S1.5',
    tech: 'A blue "software" box in the centre. Step 1: four pills around it (sensors, processing, communications, decisions), joined to it by blue lines. Step 2: a bar below: a long slate "hardware" segment, then a short red "software" stub, "an afterthought". Step 3: a green stamp "assure the software".',
    mo: ['Why software?', 'Sensors, processing, communications, decisions: all through software.', 'Too often, the software comes last.', 'So: assure the software.'],
    vo: "And what needs assuring most is the software. {s1} It runs the sensors, the processing and the communications, and it makes the critical decisions. {s2} Yet unmanned programs have traditionally focused on hardware, with the autonomy software added late, as an afterthought. {s3} So that's where assurance has to concentrate.",
    why: 'Justifies the software focus of everything that follows.',
    svg: () => hd('It lives in the software') + lbox(400, 140, 200, 90, 'b', 'software', { s: 24, w: 800, lc: 'b' }) +
      frag(1, [[190, 120, 'sensors'], [190, 250, 'processing'], [810, 120, 'communications'], [810, 250, 'decisions']].map(([x, y, s]) =>
        line(x < 500 ? x + 75 : x - 80, y, x < 500 ? 400 : 600, y < 200 ? 165 : 205, 'b', { sw: 2, op: 0.7 }) + pill(x - (s.length * 7.8 + 26) / 2, y - 16, s, 'b')).join('')) +
      frag(2, rect(120, 330, 600, 34, 's', 0.25, { rx: 5 }) + t(420, 352, 'hardware', { a: 'middle', s: 15, w: 700 }) + rect(724, 330, 80, 34, 'r', 0.3, { rx: 5 }) +
        t(764, 352, 'software', { a: 'middle', s: 13, c: 'r', w: 700 }) + cap(764, 390, 'an afterthought', { a: 'middle', c: 'r' }) + arr(120, 405, 800, 405, 'd', { sw: 1.5, h: 8 }) + cap(120, 425, 'development', { s: 13 })) +
      frag(3, stamp(500, 480, 'assure the software', 'g', { s: 24 })) });

  /* ============ S2 · ① Writing down what it must do ============ */
  add({ s: 2, ti: 'The hardest part', b: 'S2.1',
    tech: 'Step 1: a wide lilac quote card with the 1987 quote and "Fred Brooks, 1987". Steps 2–4: three smaller cards below, each with an amber year, a short quote, and a dim source.',
    mo: ['Challenge one.', '“The hardest single part… is deciding precisely what to build.”', '2016: “the biggest bottleneck” in autonomy.', '2020: “lack of actionable and unambiguous requirements”.', '2021: “get its requirements and systems right”.'],
    vo: "Challenge one: writing down what the system must do. {s1} In 1987, Fred Brooks put it bluntly: the hardest single part of building a software system is deciding precisely what to build. And nothing cripples a system more if it's done wrong. {s2} The autonomy community agrees. In 2016, one researcher called requirements the biggest bottleneck in autonomy. {s3} A 2020 report pointed to the lack of actionable, unambiguous requirements. {s4} And in 2021, Admiral Michael Gilday told Congress the Navy must get its requirements and systems right before investing big in unmanned vessels.",
    why: 'Establishes that requirements are the bottleneck, in the words of people who would know.',
    svg: () => hdC(1, 'Writing down what it must do') +
      frag(1, box(40, 84, 920, 140, 'v', { fo: 0.08 }) + t(60, 110, 'Fred Brooks, 1987', { s: 13, c: 'v', w: 700 }) +
        t(500, 152, '“The hardest single part of building a software system', { a: 'middle', s: 24, w: 700 }) + t(500, 186, 'is deciding precisely what to build.”', { a: 'middle', s: 24, w: 700 })) +
      [['2016', '“the biggest bottleneck”', 'in autonomy, said a researcher'], ['2020', '“lack of actionable and', 'unambiguous requirements”'], ['2021', '“get its requirements', 'and systems right”']].map(([y, a, b], i) =>
        frag(i + 2, box(40 + i * 315, 256, 290, 150, 'v', { fo: 0.05 }) + t(60 + i * 315, 296, y, { s: 26, c: 'a', w: 800 }) + t(60 + i * 315, 334, a, { s: 17, w: 600 }) + t(60 + i * 315, 358, b, { s: 17, w: 600 }) +
          cap(60 + i * 315, 392, ['an autonomy researcher', 'a U.S. research report', 'U.S. Navy, to Congress'][i], { s: 13 }))).join('') });

  add({ s: 2, ti: '“Shall” statements', b: 'S2.2',
    tech: 'Step 1: a lilac document with two shall statements. Step 2: amber "?" marks pop beside each statement; caption "intuitive, but ambiguous". Step 3: a lilac table (left) and a lilac three-state diagram (right). Step 4: green ✓ "complete" and ✓ "consistent" beneath them, and the caption.',
    mo: ['Requirements in practice.', 'A list of “shall” statements.', 'Intuitive, but ambiguous.', 'Tables, and finite state diagrams.', 'With a precise meaning: formal requirements models, checkable.'],
    vo: "In practice, requirements are mostly written in natural language. {s1} Often as shall statements. The system shall not maneuver if its remaining battery power is below an operator-specified threshold. The system shall not begin a maneuver unless a specified time has passed since its last one. {s2} They're intuitive. But natural language is inherently imprecise and ambiguous. {s3} So researchers proposed alternatives: tables, and finite state diagrams. {s4} Give them a precise mathematical meaning, and they become formal requirements models, which can be checked, by hand or by machine, for completeness and consistency. And engineers find them easy to read.",
    why: 'Moves from prose to models, the core move of the whole approach.',
    svg: () => hdC(1, '“Shall” statements') +
      frag(1, doc(40, 80, 920, 110, 'requirements', []) + t(60, 136, 'The system shall not maneuver if its remaining battery power is below an operator-specified threshold.', { s: 15.5 }) +
        t(60, 166, 'The system shall not begin a maneuver unless a specified time has passed since its last maneuver.', { s: 15.5 })) +
      frag(2, t(800, 132, '?', { a: 'middle', s: 22, c: 'a', w: 800 }) + t(800, 161, '?', { a: 'middle', s: 22, c: 'a', w: 800 }) +
        cap(960, 214, 'intuitive, but ambiguous', { a: 'end', c: 'a', s: 16 })) +
      frag(3, tgrid(110, 250, 4, 5, 70, 30, 'v') + cap(250, 422, 'a table', { a: 'middle' }) + sdiag(730, 320, 1) + cap(730, 422, 'a finite state diagram', { a: 'middle' })) +
      frag(4, check(150, 470, 'g', 24) + t(170, 477, 'complete', { s: 18, c: 'g', w: 700 }) + check(330, 470, 'g', 24) + t(350, 477, 'consistent', { s: 18, c: 'g', w: 700 }) +
        t(960, 477, 'formal requirements models: checkable', { a: 'end', s: 18, w: 700 })) });

  add({ s: 2, ti: 'The A-7 tables', b: 'S2.3',
    tech: 'A blue jet "A-7" left. Step 1: a big lilac table in the centre, "one function per table". Step 2: right, two paper-grey maintainers with a green ✓ toward the table; a slate prose document with a red strike. Step 3: a second jet "A-6" bottom left with an arrow from the table. Step 4: the lesson across the bottom.',
    mo: ['The first notable requirements model.', 'Tables of mathematical functions.', 'Maintainers used it instead of the prose.', 'Reused for a second aircraft.', 'Easier when the system already exists.'],
    vo: "The first notable requirements model was written for the flight program of the A-seven, a U.S. Navy aircraft. {s1} Instead of prose, it used tables, each defining a mathematical function, so reviewers could check that every function was complete and consistent. {s2} Working engineers trusted it. The A-seven's maintainers used it, rather than the older prose documents, whenever the flight software had to change. {s3} It even helped build the flight software for a similar aircraft, the A-six. {s4} And it shows a general lesson: requirements are far easier to work out when the system already exists, and you can study its documents and ask its maintainers.",
    why: 'A real, readable requirements model that working engineers trusted.',
    svg: () => hdC(1, 'The A-7 tables') + jet(140, 150, { k: 1.3, l: 'A-7' }) +
      frag(1, tgrid(300, 90, 5, 7, 66, 32, 'v') + cap(465, 340, 'one mathematical function per table', { a: 'middle' })) +
      frag(2, person(720, 150, { k: 0.9 }) + person(770, 150, { k: 0.9 }) + cap(745, 196, 'maintainers', { a: 'middle', s: 13 }) + arr(690, 140, 640, 140, 'g', { sw: 2 }) + check(665, 126, 'g', 22) +
        doc(860, 100, 80, 96, 'prose', null, { c: 's', ts: 12 }) + strike(850, 148, 950, 'r') + cap(745, 250, 'used the tables, not the prose', { a: 'middle', s: 14 })) +
      frag(3, jet(140, 320, { k: 1.1, c: 'b', l: 'A-6' }) + curveA('M300 300 C250 300 240 312 216 318', 228, 316, 212, 319, 'v')) +
      frag(4, t(40, 470, 'Requirements are far easier to work out when the system already exists.', { s: 20, w: 700, c: 'g' }) + cap(40, 496, 'study its documents · ask its maintenance engineers', { s: 14 })) });

  add({ s: 2, ti: 'What the checker found', b: 'S2.4',
    tech: 'Left: two paper-grey reviewers with green ✓✓, "reviewed by hand, twice". Centre: the lilac table. Step 1: a lilac pill under it, "a precise meaning: a state machine". Step 2: a teal scan bar sweeps over the table; a big amber "?". Step 3: the countdown ring and "Your turn.". Step 4: red cells light up in the table; on the right, "17 missing cases" and "57 double answers" in red, and "= 74" in amber.',
    mo: ['Reviewed by hand, twice.', '1995: a precise meaning, and a consistency checker.', 'How many defects did it find?', 'Your turn.', '17 missing cases, 57 double answers.'],
    vo: "Two independent review teams had inspected the A-seven tables by hand, looking for defects. {s1} Then, in 1995, researchers at the U.S. Naval Research Laboratory gave the tables a precise meaning, as a state machine, and built a consistency checker for them. {s2} They ran it over the tables. How many defects do you think it found? {s3} Your turn. <gap 4> {s4} Seventeen missing cases, and fifty-seven places where the tables gave two different answers. Seventy-four defects, in a document that two teams had already reviewed. Even the researchers were surprised.",
    why: 'Pause beat: the number makes the case for machine checking better than any argument.',
    pause: PAUSE,
    svg: () => hdC(1, 'What the checker found') +
      person(110, 170, { k: 0.95 }) + person(190, 170, { k: 0.95 }) + check(110, 230, 'g', 22) + check(190, 230, 'g', 22) + cap(150, 268, 'reviewed by hand,', { a: 'middle', s: 14 }) + cap(150, 286, 'by two teams', { a: 'middle', s: 14 }) +
      tgrid(320, 90, 5, 7, 62, 30, 'v', { marks: {} }) +
      frag(1, pill(345, 320, 'a precise meaning: a state machine', 'v', { s: 13 })) +
      frag(2, rect(316, 86, 18, 218, 'c', 0.4, { rx: 4 }) + t(470, 400, 'A consistency checker runs. How many defects?', { a: 'middle', s: 20, w: 700 }) + t(780, 230, '?', { a: 'middle', s: 70, c: 'a', w: 800 })) +
      pause(3, 'Your turn.', 930, 62, 470, 445) +
      frag(4, [[1, 1], [2, 3], [4, 0], [5, 4], [3, 2], [6, 1]].map(([r, c]) => rect(320 + c * 62 + 3, 90 + r * 30 + 3, 56, 24, 'r', 0.45, { rx: 3 })).join('') +
        rect(690, 150, 270, 170, '#16181d', 1) + t(700, 200, '17', { s: 44, c: 'r', w: 800 }) + t(770, 196, 'missing cases', { s: 18, w: 600 }) +
        t(700, 256, '57', { s: 44, c: 'r', w: 800 }) + t(770, 252, 'double answers', { s: 18, w: 600 }) + t(700, 306, '= 74 defects', { s: 22, c: 'a', w: 800 })) });

  add({ s: 2, ti: 'Properties, and a model', b: 'S2.5',
    tech: 'Step 1: left lilac card "P: properties" with two mono formulas. Step 2: right, a lilac state diagram "S: a requirements model". Step 3: red "incomplete" tag under P, green "can be checked complete" under S, and a green arrow "S satisfies every property in P". Step 4: a customer at a teal simulator screen, the diagram with one state lit teal, and a "step ▶" button.',
    mo: ['Two ways to write requirements formally.', 'P: a set of properties, as formulas.', 'S: a requirements model, a state machine.', 'P is incomplete; S can be checked complete. Best: S satisfies P.', 'Run S as a simulator: the customer checks it.'],
    vo: "There are two complementary ways to write requirements formally. {s1} One is a set of properties, call it P, each a mathematical formula, perhaps derived from those shall statements. {s2} The other is a requirements model, S: say, a state machine. {s3} A model can be checked for completeness. A set of properties, for any but the simplest system, is inherently incomplete. Ideally you have both, and verify that the model satisfies every property. {s4} And a state machine can be run. Turned into a simulator, it lets a customer step through inputs and check that the behavior is what they meant.",
    why: 'Properties and models play different roles; the simulator links models to customers.',
    svg: () => hdC(1, 'Properties, and a model') +
      frag(1, card(40, 84, 410, 160, 'P: properties', ['P₁  battery < threshold ⇒ ¬ maneuver', 'P₂  maneuver ⇒ t − t_last ≥ T', '…'], 'v', { lh: 26, bs: 14.5 }) + cap(40, 266, 'each one a formula (illustrative)', { s: 13 })) +
      frag(2, box(550, 84, 410, 190, 'v', { fo: 0.04 }) + t(566, 108, 'S: a requirements model', { s: 15, c: 'v', w: 700 }) + sdiag(755, 190, 0.9)) +
      frag(3, t(40, 300, 'incomplete', { s: 17, c: 'r', w: 700 }) + t(960, 300, 'can be checked complete', { a: 'end', s: 17, c: 'g', w: 700 }) +
        arr(548, 330, 452, 330, 'g', { sw: 2.5 }) + t(500, 360, 'S satisfies every property in P', { a: 'middle', s: 16, c: 'g', w: 700 })) +
      frag(4, screen(380, 394, 240, 110) + sdiag(500, 450, 0.42, { on: 1 }) + pill(640, 430, 'step ▶', 'c', { s: 13 }) + person(310, 450, { k: 0.9 }) + cap(250, 525, 'the customer validates', { s: 14 })) });

  add({ s: 2, ti: 'Getting the requirements', b: 'S2.8',
    tech: 'Three columns. Step 1: a jet and a document, "it already exists", with a green ✓ "easier". Step 2: a teal loop of arrows around "implement · test · feedback". Step 3: a paper-grey expert with a speech bubble, an arrow to a lilac state diagram. Step 4: an arrow from the diagram down to a lilac formal-model document with green ✓ "easy to read" and ✓ "easy to check".',
    mo: ['How do you get the requirements?', 'Easier if the system already exists.', 'Agile: implement, test, get feedback, early and often.', 'Interview experts; draw finite state diagrams.', 'Easy to read, and easy to make formal.'],
    vo: "So how do you get the requirements in the first place? {s1} As the A-seven showed, it's much easier if the system already exists. {s2} For a brand-new system, agile development helps: short implement-and-test cycles, with early customer feedback, sharpen everyone's picture of what's required. {s3} Another approach works well, even for autonomous systems: interview experts, and draw finite state diagrams of the required behavior from what they say. {s4} Engineers find those easy to read and check, and they translate easily into a formal model that tools can check.",
    why: 'Practical routes to requirements that end in something checkable.',
    svg: () => hdC(1, 'Getting the requirements') +
      frag(1, t(170, 100, 'It already exists', { a: 'middle', s: 18, w: 700 }) + jet(150, 170, { k: 1 }) + doc(220, 140, 60, 70, '', null, { c: 's' }) + check(170, 252, 'g', 26) + cap(170, 280, 'much easier', { a: 'middle' })) +
      frag(2, t(500, 100, 'Brand new: agile', { a: 'middle', s: 18, w: 700 }) + arcA(500, 190, 62, 200, 330, 'c', { sw: 3 }) + arcA(500, 190, 62, 20, 150, 'c', { sw: 3 }) +
        lab(500, 190, 'implement ·\ntest ·\nfeedback', { s: 13 }) + cap(500, 280, 'short cycles, early feedback', { a: 'middle' })) +
      frag(3, t(820, 100, 'Brand new: ask experts', { a: 'middle', s: 18, w: 700 }) + person(700, 190, { k: 0.95 }) + bubble(720, 122, 96, 34, '“when…”', 712, 168, { s: 13 }) +
        arr(735, 220, 765, 220, 'd', { sw: 2, h: 8 }) + sdiag(855, 215, 0.62)) +
      frag(4, arr(855, 285, 700, 360, 'v', { sw: 2 }) + doc(520, 340, 170, 120, 'formal model') + check(740, 400, 'g', 22) + t(760, 406, 'easy for engineers to read', { s: 16 }) +
        check(740, 434, 'g', 22) + t(760, 440, 'easy for tools to check', { s: 16 })) });

  /* ============ S3 · ② When the world changes ============ */
  add({ s: 3, ti: 'The world won’t sit still', b: 'S3.1',
    tech: 'Two panels. Step 1, left: a robot arm in a dashed slate cage on a flat grid, "fixed, known environment". Step 2: teal test dots with green ✓ below it, "tests assume it stays put". Step 3, right: a rover on shifting amber ground, amber arrows and a clock, "it changes after deployment". Step 4: a lilac requirements document "v1" with an amber arrow to "v2".',
    mo: ['Challenge two: change.', 'Traditional: a fixed, known environment.', 'Tests assume it stays put.', 'Autonomous: the world changes after deployment.', 'Rarer: the requirements change too.'],
    vo: "Challenge two: change. {s1} For most traditional systems, the environment is known in advance and stays put. {s2} So testing and other analysis quietly assume a fixed environment. {s3} For an autonomous system, that assumption often fails. Its environment is dynamic, and it changes after the system is deployed. The system's required behavior has to change with it. {s4} Less often, but just as hard: the requirements themselves change after deployment. How do you keep assuring a system whose target keeps moving?",
    why: 'Shows why assurance at delivery time is not enough.',
    svg: () => hdC(2, 'When the world changes') +
      frag(1, box(70, 100, 360, 200, 's', { fo: 0.03, dash: 1, rx: 6 }) + Array.from({ length: 7 }, (_, i) => line(90 + i * 53, 270, 90 + i * 53, 290, 's', { sw: 1, op: 0.6 })).join('') + line(70, 270, 430, 270, 's', { sw: 1.5 }) +
        arm(250, 210, { k: 1.1 }) + cap(250, 328, 'a fixed, known environment', { a: 'middle', c: 'i' })) +
      frag(2, dots(250, 380, 140, 22, 10, 'c', { seed: 4 }) + check(250, 430, 'g', 24) + cap(250, 458, 'tests assume it stays put', { a: 'middle' })) +
      frag(3, path('M560 262 Q620 228 680 262 T800 250 T930 268', 'a', { sw: 2.5 }) + path('M560 290 Q640 270 700 296 T840 284 T930 300', 'a', { sw: 1.8, dash: 1 }) +
        rover(740, 225, { k: 1.2 }) + arcA(860, 150, 34, 200, 340, 'a', { sw: 3 }) + arcA(860, 150, 34, 20, 160, 'a', { sw: 3 }) +
        cap(745, 328, 'it changes after deployment', { a: 'middle', c: 'i' })) +
      frag(4, doc(600, 370, 110, 110, 'v1', null, { ts: 14 }) + arr(722, 425, 792, 425, 'a', { sw: 2.5 }) + doc(806, 370, 110, 110, 'v2', null, { ts: 14 }) + cap(760, 505, 'rarer: the requirements change too', { a: 'middle' })) });

  add({ s: 3, ti: 'Testing, proof, and a monitor', b: 'S3.2',
    tech: 'Left column. Step 1: a teal card "testing": scattered dots with gaps marked "?", "scales, but ad hoc". Step 2: a lilac card "formal verification": a document, "thorough, but the model takes manual effort". Step 3, right: a blue rover on amber ground, a green shield above it, dashed green sight lines to the rover and to the ground, "runtime verification". Step 4: a red burst ahead of the rover; two green outcomes: "report the hazard" and "act on it".',
    mo: ['Two classic tools.', 'Testing: scales, but ad hoc.', 'Formal verification: thorough, but costly to set up.', 'Runtime verification: watch the running system and its environment.', 'Report the hazard, or act on it.'],
    vo: "Today, most defects are found by testing. {s1} Testing scales to huge systems, but it's largely ad hoc, so critical behaviors can go untested. {s2} Formal verification closes those gaps, but it's rarely used, partly because building the formal model takes so much manual effort. {s3} A promising middle way is runtime verification. A monitor watches the running system and its environment. {s4} When it spots a potential safety violation, it reports the hazard, or acts to remove it. That handles something neither testing nor proof can: hazards nobody predicted during development.",
    why: 'Introduces the green monitor, the hero of the second half.',
    svg: () => hdC(2, 'Testing, proof, and a monitor') +
      frag(1, card(40, 84, 400, 150, 'testing', [], 'c', { fo: 0.06 }) + dots(170, 165, 110, 45, 14, 'c', { seed: 9 }) + t(330, 150, '?', { s: 22, c: 'a', w: 800 }) + t(110, 210, '?', { s: 22, c: 'a', w: 800 }) +
        t(300, 196, 'scales,', { s: 15, w: 600 }) + t(300, 216, 'but ad hoc', { s: 15, w: 600, c: 'a' })) +
      frag(2, card(40, 252, 400, 150, 'formal verification', [], 'v', { fo: 0.06 }) + doc(70, 290, 80, 96, '', null) + t(180, 330, 'thorough, but the model', { s: 15, w: 600 }) +
        t(180, 352, 'takes a lot of manual effort', { s: 15, w: 600, c: 'a' })) +
      frag(3, path('M520 352 Q600 330 680 354 T840 344 T960 352', 'a', { sw: 2.5 }) + rover(700, 318, { k: 1.2 }) + shield(700, 140, 1.6) +
        line(700, 186, 700, 268, 'g', { dash: 1, sw: 2 }) + line(690, 182, 560, 344, 'g', { dash: 1, sw: 2 }) + line(712, 182, 880, 344, 'g', { dash: 1, sw: 2 }) +
        t(760, 132, 'runtime verification', { s: 18, c: 'g', w: 700 }) + cap(760, 156, 'watches the system and its environment', { s: 13 })) +
      frag(4, burst(880, 300, 20) + t(500, 430, 'a potential violation →', { s: 16, c: 'r', w: 600 }) + pill(690, 410, 'report the hazard', 'g') + pill(690, 452, 'act on it', 'g') +
        cap(500, 510, 'it catches hazards nobody predicted during development', { s: 14, c: 'i' })) });

  add({ s: 3, ti: 'Building a monitor', b: 'S3.3',
    tech: 'Three numbered step cards across the top, joined by arrows: (1) a lilac document with a green ✓, (2) a blue code card, (3) a rover with a small green shield. Step 4: below, a big blue rover "everyday job" and a big green shield "guarantees safety", with two labels: "runtime monitoring: report" and "runtime enforcement: fix".',
    mo: ['Three steps to a monitor.', '1 Model it formally; validate and verify it.', '2 Synthesize its code automatically.', '3 Build the code into the system.', 'The system does the job; the monitor guarantees safety.'],
    vo: "Building a runtime monitor takes three steps. {s1} First, write a formal model of what the monitor must do, and validate and verify it. {s2} Second, synthesize executable code from that model, automatically. {s3} Third, build that code into the autonomous system. {s4} In operation, if the monitor detects a potential violation, it can report it, and let the system work out a fix. That's runtime monitoring. Or it can fix the problem itself: runtime enforcement. The system does the everyday job, and a small, high-assurance monitor guarantees safety. It's useful in testing, too.",
    why: 'Makes the monitor concrete: built from a verified model, kept small.',
    svg: () => hdC(2, 'Building a monitor') +
      frag(1, box(40, 84, 280, 170, 'v', { fo: 0.05 }) + t(56, 110, '1  model it', { s: 17, w: 700 }) + doc(80, 126, 90, 106, '') + check(210, 180, 'g', 30) + cap(250, 230, 'validate · verify', { a: 'middle', s: 13 })) +
      frag(2, arr(324, 170, 356, 170, 'd', { sw: 2, h: 8 }) + box(360, 84, 280, 170, 'b', { fo: 0.05 }) + t(376, 110, '2  synthesize code', { s: 17, w: 700 }) + code(410, 130, 180, 90) + cap(500, 240, 'automatically', { a: 'middle', s: 13 })) +
      frag(3, arr(644, 170, 676, 170, 'd', { sw: 2, h: 8 }) + box(680, 84, 280, 170, 'g', { fo: 0.05 }) + t(696, 110, '3  build it in', { s: 17, w: 700 }) + rover(820, 200, { k: 1.1 }) + shield(860, 140, 0.8)) +
      frag(4, rover(220, 380, { k: 1.6, l: 'the system: the everyday job', ls: 15 }) + shield(560, 370, 2) + t(560, 450, 'the monitor: guarantees safety', { a: 'middle', s: 15, c: 'g', w: 600 }) +
        t(700, 350, 'monitoring: report it', { s: 16, w: 600 }) + t(700, 384, 'enforcement: fix it', { s: 16, w: 600 }) + cap(700, 418, 'useful during testing, too', { s: 14 })) });

  /* ============ S4 · ③ Trusting what it learned ============ */
  add({ s: 4, ti: 'Three ways to learn', b: 'S4.1',
    tech: 'A gold intro line under the header lists what machine learning does. Three columns build. Supervised: rows of coloured shapes with weights, each with a gold answer tag. Unsupervised: grey dots that settle into three coloured clusters. Reinforcement: a rover in a slate grid, a "+1" reward, and a mono line "policy: state → action".',
    mo: ['Challenge three: machine learning.', 'Supervised: every example comes with its answer.', 'Unsupervised: find the patterns.', 'Reinforcement: act, collect a reward, learn a policy.'],
    vo: "Challenge three: machine learning, a key technology for autonomy, from obstacle avoidance and navigation to recognizing images. It's used when a task can't be written as an algorithm, so data teaches the module what correct behavior looks like. {s1} In supervised learning, every training example comes with its answer: features like weight and colour, and the right object. {s2} Unsupervised learning gets no answers, and finds patterns on its own. {s3} In reinforcement learning, the module acts in a model of its environment and collects rewards. Training produces a policy: a map from states to actions that maximizes the total reward.",
    why: 'Just enough machine learning to see where assurance gets hard.',
    svg: () => hdC(3, 'Trusting what it learned') +
      cap(40, 90, 'obstacle avoidance · navigation · path planning · choosing actions · recognizing images', { s: 14, c: 'l' }) +
      frag(1, t(180, 140, 'Supervised', { a: 'middle', s: 20, w: 800 }) + [['r', '120 g'], ['b', '80 g'], ['g', '150 g']].map(([c, w], i) =>
        circle(90, 190 + i * 56, 16, c, { fo: 0.4, sw: 2 }) + t(118, 196 + i * 56, w, { s: 14, m: 1 }) + arr(180, 190 + i * 56, 220, 190 + i * 56, 'd', { sw: 1.8, h: 7 }) + pill(228, 174 + i * 56, ['A', 'B', 'C'][i], 'l', { s: 13 })).join('') +
        cap(180, 370, 'every example has its answer', { a: 'middle' })) +
      frag(2, t(500, 140, 'Unsupervised', { a: 'middle', s: 20, w: 800 }) + dots(450, 210, 34, 26, 8, 'v', { seed: 2 }) + dots(555, 230, 32, 26, 8, 'c', { seed: 6 }) + dots(495, 300, 36, 24, 8, 'a', { seed: 8 }) +
        cap(500, 370, 'no answers: find the patterns', { a: 'middle' })) +
      frag(3, t(820, 140, 'Reinforcement', { a: 'middle', s: 20, w: 800 }) + Array.from({ length: 4 }, (_, i) => line(700 + i * 80, 170, 700 + i * 80, 330, 's', { sw: 1, op: 0.5 })).join('') +
        Array.from({ length: 3 }, (_, j) => line(700, 170 + j * 80, 940, 170 + j * 80, 's', { sw: 1, op: 0.5 })).join('') + rover(780, 290, { k: 0.7 }) + t(900, 220, '+1', { a: 'middle', s: 20, c: 'g', w: 800 }) +
        curveA('M800 268 Q840 230 884 218', 872, 221, 886, 218, 'l', { dash: 1 }) + t(820, 370, 'policy: state → action', { a: 'middle', s: 15, m: 1, c: 'l' })) });

  add({ s: 4, ti: 'Four phases', b: 'S4.2',
    tech: 'Four boxes across, joined by arrows. Step 1: "data": slate dots with gold tags. Step 2: "train": a gold neural network, "rules, trees, networks". Step 3: "evaluate": teal dots and a ✓, "usually by testing; rarely formally". Step 4: "deploy": a rover with a small gold network; a dashed amber arrow loops back, "may keep learning".',
    mo: ['How a learned module is made.', '1 Collect and prepare the data.', '2 Train a model.', '3 Evaluate it on unseen data.', '4 Deploy it. It may keep learning.'],
    vo: "Building a learned module takes four phases. {s1} Collect the data and prepare it: standardize it, fill gaps, and for supervised learning, label it. {s2} Train a model from it: decision rules, decision trees, or neural networks, nodes joined by weighted edges, in layers. A deep network has many layers. {s3} Evaluate the model on data it hasn't seen, usually by testing, only rarely by formal verification. {s4} Then deploy it. Today, learning usually stops before deployment. But a module can keep learning as it runs, and then the model keeps changing in operation.",
    why: 'Shows where assurance can attach in the life of a learned part.',
    svg: () => hdC(3, 'Four phases') +
      frag(1, box(40, 120, 200, 180, 's', { fo: 0.04 }) + t(56, 146, '1  data', { s: 17, w: 700 }) + dots(140, 220, 70, 40, 14, 's', { seed: 4 }) +
        [[100, 200], [160, 238], [190, 190]].map(([x, y]) => rect(x, y - 6, 18, 10, 'l', 0.7, { rx: 2 })).join('') + cap(140, 330, 'collect · clean · label', { a: 'middle', s: 13 })) +
      frag(2, arr(244, 210, 272, 210, 'd', { sw: 2, h: 8 }) + box(276, 120, 200, 180, 'l', { fo: 0.05 }) + t(292, 146, '2  train', { s: 17, w: 700 }) + nnet(310, 160, 130, 110) + cap(376, 330, 'rules · trees · networks', { a: 'middle', s: 13 })) +
      frag(3, arr(480, 210, 508, 210, 'd', { sw: 2, h: 8 }) + box(512, 120, 200, 180, 'c', { fo: 0.05 }) + t(528, 146, '3  evaluate', { s: 17, w: 700 }) + dots(590, 220, 50, 40, 10, 'c', { seed: 12 }) + check(670, 230, 'g', 30) +
        cap(612, 330, 'usually tests; rarely proofs', { a: 'middle', s: 13 })) +
      frag(4, arr(716, 210, 744, 210, 'd', { sw: 2, h: 8 }) + box(748, 120, 212, 180, 'b', { fo: 0.05 }) + t(764, 146, '4  deploy', { s: 17, w: 700 }) + rover(854, 240, { k: 1.2 }) + nnet(900, 176, 34, 24, [2, 2], 'l', { r: 3.5 }) +
        curveA('M854 116 C854 74 140 74 140 112', 140, 102, 140, 116, 'a', { dash: 1 }) + t(500, 76, 'it may keep learning after deployment', { a: 'middle', s: 16, c: 'a', w: 700 })) });

  add({ s: 4, ti: 'Why it’s hard to trust', b: 'S4.3',
    tech: 'Left: a gold neural network with three teal ✓, "passed every test on unseen data". Step 1: the question across the middle. Step 2: the countdown ring and "Your turn." Step 3: on the right, the first answer: "nobody can see why it decides". Step 4: three more answers: "bad training data", "a different world", "still learning".',
    mo: ['It passed every test on unseen data.', 'Why could it still fail once deployed?', 'Your turn.', 'Nobody can see why it decides.', 'Bad data; a different world; still learning.'],
    vo: "Say a trained network passes every test on data it has never seen. {s1} Why could it still fail once it's deployed? Try to name a few reasons. {s2} Your turn. <gap 4> {s3} First, nobody can see why it decides what it decides. Deep networks are too complex for people to follow. {s4} Second, it's only as good as its training data, which can be incomplete, inconsistent, or mislabelled. Third, the world it works in will likely differ from the one it trained in. And fourth, if it keeps learning, you can't verify it once and be done. Assurance has to continue for as long as it runs.",
    why: 'Pause beat: the viewer generates the reasons before hearing them.',
    pause: PAUSE,
    svg: () => hdC(3, 'Why it’s hard to trust') + nnet(70, 100, 260, 170, [3, 5, 5, 3, 2]) +
      check(90, 312, 'g', 22) + check(130, 312, 'g', 22) + check(170, 312, 'g', 22) + cap(200, 340, 'passed every test on unseen data', { a: 'middle', s: 14 }) +
      frag(1, t(500, 400, 'Why could it still fail once deployed?', { a: 'middle', s: 24, w: 700 })) +
      pause(2, 'Your turn.', 930, 62, 500, 450) +
      frag(3, t(420, 120, '1', { s: 20, c: 'r', w: 800 }) + t(446, 120, 'nobody can see why it decides', { s: 18, w: 600 })) +
      frag(4, [['bad data: incomplete, inconsistent, mislabelled'], ['a different world from the one it trained in'], ['still learning: you can’t verify it once']].map(([s], i) =>
        t(420, 170 + i * 50, String(i + 2), { s: 20, c: 'r', w: 800 }) + t(446, 170 + i * 50, s, { s: 18, w: 600 })).join('')) });

  add({ s: 4, ti: 'Verifying a frozen network', b: 'S4.4',
    tech: 'Step 1: a gold network with a slate pill "learning has stopped". Step 2: a lilac dashed region encloses a gold shape: "exactly, or over-approximated". Step 3: a red "unsafe" band to the right; a green ✓ "never gets there". Step 4: a row of technique pills, and a dashed amber arrow back to the network, "results can steer retraining".',
    mo: ['Formal verification of a network.', 'Only if learning has stopped.', 'Represent it exactly, or over-approximate it.', 'Check the properties against that.', 'Many techniques; results can steer retraining.'],
    vo: "So how do you assure a learned module? One way is formal verification. {s1} It only works if learning stops before deployment. {s2} The approaches are all similar. Represent the network in a verification tool, either exactly, or as an over-approximation that covers everything it could do. {s3} Then check the properties you care about against that. {s4} Many techniques have been tried, from S-M-T solvers and linear programming to abstract interpretation and reachability analysis. And sometimes the results guide further training, to produce a better policy.",
    why: 'Proof is possible for frozen networks; the over-approximation is the trick.',
    svg: () => hdC(3, 'Verifying a frozen network') + nnet(60, 100, 200, 150) +
      frag(1, pill(70, 270, 'learning has stopped', 's')) +
      frag(2, arr(290, 175, 340, 175, 'd', { sw: 2 }) + box(360, 90, 300, 200, 'v', { fo: 0.06, dash: 1 }) +
        path('M420 150 Q470 110 520 150 T600 170 Q620 220 560 240 T450 236 Q400 210 420 150 Z', 'l', { fill: 'l', fo: 0.2 }) +
        t(510, 316, 'exactly, or over-approximated', { a: 'middle', s: 15, c: 'v', w: 600 })) +
      frag(3, rect(720, 90, 90, 200, 'r', 0.18, { rx: 6 }) + t(765, 196, 'unsafe', { a: 'middle', s: 15, c: 'r', w: 700 }) + check(690, 180, 'g', 30) + t(840, 180, 'never gets', { s: 15, c: 'g', w: 600 }) + t(840, 200, 'there', { s: 15, c: 'g', w: 600 })) +
      frag(4, ['SMT solvers', 'linear programming', 'abstract interpretation', 'interval propagation', 'reachability'].map((s, i) => pill([40, 190, 370, 566, 758][i], 380, s, 'v', { s: 13 })).join('') +
        curveA('M464 414 L464 452 L40 452 C22 452 22 434 22 416 L22 262', 22, 276, 22, 258, 'a', { dash: 1 }) + t(490, 474, 'results can steer retraining', { s: 15, c: 'a', w: 600 })) });

  add({ s: 4, ti: 'Three tools', b: 'S4.5',
    tech: 'Three rows. Step 1: a small gold network → a lilac two-state hybrid automaton (mono "ẋ = f(x)") plus an amber environment box → green ✓; tag "Verisig". Step 2: a teal simulator screen with a red ✗ counterexample → dashed amber arrow back to a data stack; tag "VerifAI". Step 3: a green shield beside a gold training loop; an unsafe action is struck; tag "shielded training".',
    mo: ['Three examples.', 'A learned controller becomes a formal model, checked with its environment.', 'Simulation; failures become retraining data.', 'A shield inside training: unsafe actions don’t update the policy.'],
    vo: "Three examples show the range. {s1} One tool turns a trained network controller into a formal model called a hybrid automaton, combines it with a hand-built model of the environment, and checks the combination. {s2} Another works by simulation. When a property fails, the counterexample becomes new data for retraining. {s3} And in reinforcement learning, a safety shield can sit inside training itself. At every step, it checks that the chosen action is safe. If it isn't, the policy isn't updated. The same idea could keep assuring a module that goes on learning after deployment.",
    why: 'Concrete shapes for three different ways to verify learning.',
    svg: () => hdC(3, 'Three tools') +
      frag(1, nnet(60, 90, 90, 70, [2, 3, 2], 'l', { r: 5 }) + arr(170, 125, 210, 125, 'd', { sw: 2, h: 8 }) +
        circle(260, 125, 30, 'v', { fo: 0.16, sw: 2 }) + circle(360, 125, 30, 'v', { fo: 0.16, sw: 2 }) + t(260, 129, 'ẋ=f(x)', { a: 'middle', s: 11, m: 1 }) + t(360, 129, 'ẋ=g(x)', { a: 'middle', s: 11, m: 1 }) +
        arr(292, 112, 328, 112, 'v', { sw: 1.6, h: 7 }) + arr(328, 138, 292, 138, 'v', { sw: 1.6, h: 7 }) + t(410, 130, '+', { s: 24, w: 800 }) + lbox(436, 102, 110, 46, 'a', 'environment\nmodel', { s: 12.5 }) +
        arr(556, 125, 590, 125, 'd', { sw: 2, h: 8 }) + check(612, 134, 'g', 28) + pill(820, 108, 'Verisig', 'l', { s: 14 })) +
      frag(2, screen(60, 210, 140, 80) + path('M75 270 L110 240 L140 256 L180 226', 'c', { sw: 2 }) + cross(180, 230, 'r', 24) + t(230, 258, 'a property fails', { s: 15, w: 600 }) +
        curveA('M380 250 C430 250 450 250 500 250', 488, 250, 502, 250, 'a', { dash: 1 }) + [0, 1, 2].map(i => rect(512 + i * 6, 228 - i * 6, 60, 40, 's', 0.2, { rx: 4, sw: 1.5 })).join('') + t(600, 258, 'retraining data', { s: 15, c: 'a', w: 600 }) +
        pill(820, 234, 'VerifAI', 'l', { s: 14 })) +
      frag(3, arcA(150, 400, 48, 200, 330, 'l', { sw: 3 }) + arcA(150, 400, 48, 20, 150, 'l', { sw: 3 }) + t(150, 405, 'train', { a: 'middle', s: 13, c: 'l', w: 700 }) + shield(270, 400, 1.3) +
        t(320, 392, 'unsafe action?', { s: 15, c: 'r', w: 600 }) + t(320, 416, '→ the policy isn’t updated', { s: 15, w: 600 }) + pill(820, 384, 'shielded training', 'g', { s: 14 })) });

  add({ s: 4, ti: 'A shield at runtime', b: 'S4.6',
    tech: 'A slate state-space field; a red unsafe border zone; a green safe area inside. Step 1: the safe area labelled. Step 2: gold dots trace the learned policy\'s path inside it. Step 3: a gold arrow heads toward the red zone with a red ✗; a green shield appears and a green arrow turns the path back inside.',
    mo: ['A shield at runtime.', 'The state space, with a safe area.', 'The learned policy steers.', 'Heading for trouble? A proven policy takes over.'],
    vo: "Runtime verification handles learned modules too, and it's especially good for modules that keep learning while they run. {s1} Picture the system's state space, with a safe area inside it. {s2} At each step, the learned policy proposes an action. If it keeps the system where it can always stay safe, it goes ahead. {s3} But if the next step could eventually lead the system into an unsafe area, an online shield steps in. A second policy, a mathematically based one, chooses an action that's guaranteed to keep the system in the safe area.",
    why: 'Shows the shield idea as a picture in the state space.',
    svg: () => hdC(3, 'A shield at runtime') + box(60, 84, 880, 400, 'r', { fo: 0.1, rx: 10 }) + t(80, 110, 'unsafe', { s: 15, c: 'r', w: 700 }) +
      frag(1, cloud(500, 290, 360, 165, { c: 'g', fo: 0.08 }) + t(500, 170, 'safe area', { a: 'middle', s: 17, c: 'g', w: 700 })) +
      frag(2, [[250, 330], [300, 300], [350, 315], [410, 280], [470, 300], [530, 270], [590, 290]].map(([x, y]) => circle(x, y, 6, 'l', { fo: 0.8 })).join('') +
        path('M250 330 L300 300 L350 315 L410 280 L470 300 L530 270 L590 290', 'l', { sw: 1.8, dash: 1 }) + cap(250, 360, 'the learned policy', { s: 14, c: 'l' })) +
      frag(3, arr(590, 290, 760, 170, 'l', { sw: 2.5, dash: 1 }) + cross(790, 160, 'r', 30) + shield(650, 230, 1.3) + curveA('M600 300 C660 320 700 340 690 380', 694, 370, 688, 384, 'g', { sw: 3 }) +
        t(330, 395, 'a proven policy keeps it inside', { s: 15, c: 'g', w: 700 })) });

  add({ s: 4, ti: 'Simplex', b: 'S4.7',
    tech: 'Left: a gold "advanced (learned)" box above a green "baseline (guaranteed)" box, both feeding a switch, which feeds a blue rover. Step 1: both boxes labelled. Step 2: a red burst on the advanced box; the switch flips to the baseline. Step 3: a dashed green arrow back, "hand control back"; below, a red zigzag between the two, struck out, "no thrashing".',
    mo: ['Simplex.', 'An advanced module, and a simple baseline with guaranteed behavior.', 'A violation: control switches to the baseline.', 'Hand control back, without thrashing.'],
    vo: "Another runtime approach is called Simplex. {s1} An advanced module, say a learned one, is paired with a baseline module that does a similar job more simply, but with guaranteed behavior. {s2} When the advanced module violates the requirements, control switches to the baseline. {s3} In the original Simplex, the baseline kept control from then on. But to get the benefits of the advanced module, it's better to hand control back once the problem has been dealt with. That switching logic has to be designed carefully, so the system doesn't thrash back and forth between the two.",
    why: 'The simplest architecture that lets an unverified part run safely.',
    svg: () => hdC(3, 'Simplex') +
      frag(1, lbox(80, 110, 260, 70, 'l', 'advanced (learned)', { s: 17 }) + nnet(290, 122, 36, 46, [2, 3, 2], 'l', { r: 3 }) + lbox(80, 270, 260, 70, 'g', 'baseline (guaranteed)', { s: 17 }) +
        line(340, 145, 470, 200, 'd', { sw: 2 }) + line(340, 305, 470, 240, 'd', { sw: 2 }) + circle(480, 220, 8, 'p') + line(480, 220, 560, 220, 'p', { sw: 3 }) + arr(560, 220, 660, 220, 'd', { sw: 2 }) + rover(740, 230, { k: 1.4 })) +
      frag(2, burst(320, 112, 22) + t(80, 100, 'violates the requirements', { s: 14, c: 'r', w: 600 }) + line(480, 220, 470, 240, 'g', { sw: 4 }) + circle(470, 240, 7, 'g') +
        t(80, 370, 'the baseline takes over', { s: 15, c: 'g', w: 600 })) +
      frag(3, curveA('M345 292 C402 270 402 184 350 164', 362, 168, 346, 162, 'g', { dash: 1 }) + t(330, 220, 'hand back,', { a: 'end', s: 13, w: 600, c: 'g' }) + t(330, 238, 'once handled', { a: 'end', s: 13, w: 600, c: 'g' }) +
        path('M80 430 L110 400 L140 430 L170 400 L200 430 L230 400 L260 430', 'r', { sw: 2 }) + strike(70, 415, 270, 'r') + t(290, 422, 'designed so it doesn’t thrash', { s: 16, w: 600 })) });

  add({ s: 4, ti: 'A taxiing aircraft', b: 'S4.8',
    tech: 'A slate runway seen from above with a dashed centre line; a blue jet offset from it, an amber arrow measuring the distance. Step 1: a small camera on the jet, a gold network reading an image, "distance from the centerline". Step 2: three green shields (monitors), a green "selector" box and a green "contingency manager" box, with "formally specified, verified, synthesized". Step 3: a red "!" on the network and a green arrow "intervene" to the jet.',
    mo: ['Several monitors.', 'A network estimates the distance from the runway centerline.', 'Monitors, a selector, a contingency manager.', 'They step in when the network is unreliable.'],
    vo: "Some architectures go further, with several runtime monitors at once. {s1} In one demonstration, a deep network estimates how far a taxiing aircraft is from the runway centerline, using images from a camera on board. {s2} Around it sit several monitors, a monitor selector that picks which monitor applies at each step, and a contingency manager that decides whether the selected monitor has been violated, and if so, what to do. The selector and the manager were themselves formally specified, verified and synthesized. {s3} Together they detect when the network is no longer reliable, or safety is threatened, and intervene.",
    why: 'A real system that combines learning and runtime verification.',
    svg: () => hdC(3, 'A taxiing aircraft') + rect(40, 90, 920, 110, '#2a2f38', 0.6, { rx: 6 }) + line(60, 145, 940, 145, 'p', { dash: 1, sw: 2.5 }) +
      jet(300, 168, { k: 1 }) + arr(380, 145, 380, 160, 'a', { sw: 2, h: 6 }) + arr(380, 160, 380, 146, 'a', { sw: 2, h: 6 }) +
      frag(1, rect(330, 152, 14, 9, 'p', 0.8, { rx: 2 }) + curveA('M337 200 C337 250 360 260 400 262', 390, 262, 404, 262, 'd', { dash: 1 }) + box(410, 236, 70, 52, 's', { fo: 0.1, rx: 4 }) +
        line(420, 272, 470, 248, 'p', { sw: 2, op: 0.6 }) + arr(486, 262, 516, 262, 'd', { sw: 2, h: 8 }) + nnet(530, 230, 90, 64, [3, 4, 2]) + t(575, 316, 'distance from the centerline', { a: 'middle', s: 14, w: 600, c: 'l' })) +
      frag(2, shield(120, 350, 1.1) + shield(190, 350, 1.1) + shield(260, 350, 1.1) + cap(190, 400, 'monitors', { a: 'middle', s: 14, c: 'g' }) +
        lbox(330, 326, 160, 50, 'g', 'monitor selector', { s: 14 }) + arr(494, 351, 524, 351, 'd', { sw: 2, h: 8 }) + lbox(528, 326, 200, 50, 'g', 'contingency manager', { s: 14 }) +
        cap(530, 400, 'formally specified, verified and synthesized', { a: 'middle', s: 14 })) +
      frag(3, t(668, 214, '!', { s: 28, c: 'r', w: 800 }) + curveA('M732 351 C920 351 920 150 372 166', 386, 165, 368, 166, 'g', { sw: 2.5 }) + t(860, 300, 'intervene', { s: 17, c: 'g', w: 700 }) +
        t(500, 470, 'when the network is unreliable, or safety is threatened', { a: 'middle', s: 17, w: 600 })) });

  /* ============ S5 · ④ Choosing a process ============ */
  add({ s: 5, ti: 'A short history of process', b: 'S5.1',
    tech: 'A timeline along y = 300 with ticks: "until the late 1980s", 1988, 2000, "today". Step 1: a slate waterfall of five stepped boxes above the first tick, "document-driven". Step 2: at 1988, a lilac V, stacked model sheets "model-driven", and a small spiral. Step 3: at 2000, a teal loop of short cycles, "test-driven"; three red notes on the waterfall: "code too late", "rigid", "documents". Step 4: a blue infinity loop "DevOps" at "today".',
    mo: ['Challenge four: which process?', 'Waterfall: one phase at a time. Document-driven.', '1988: the V model, model-based systems engineering, the spiral.', '2000: agile. Test-driven.', 'Then DevOps.'],
    vo: "Challenge four: what process should you use, and should formal methods be part of it? {s1} Until the late nineteen-eighties, the waterfall model dominated: finish and document each phase before starting the next. It's document-driven. {s2} In 1988, the V model added verification and validation to every phase, and model-based systems engineering attached increasingly detailed models to each phase. That's model-driven. The spiral model, the same year, added incremental development and risk management. {s3} Critics said waterfall delivered working code too late, resisted change, and drowned in documents. In 2000 came agile: small releases, fast cycles with customer feedback, and little documentation. Agile is test-driven. {s4} And most recently, DevOps folds the running system itself into an agile framework.",
    why: 'Places the recommended process in a history the viewer may half know.',
    svg: () => hdC(4, 'Choosing a process') + line(40, 330, 960, 330, 'd', { sw: 2 }) +
      [[140, 'until the late 1980s'], [420, '1988'], [690, '2000'], [880, 'today']].map(([x, s]) => line(x, 322, x, 338, 'd', { sw: 2 }) + cap(x, 362, s, { a: 'middle', s: 14 })).join('') +
      frag(1, [0, 1, 2, 3, 4].map(i => rect(60 + i * 34, 110 + i * 34, 60, 24, 's', 0.3, { rx: 4, sw: 1.5 }) + (i < 4 ? arr(120 + i * 34, 122 + i * 34, 120 + i * 34, 144 + i * 34, 's', { sw: 1.5, h: 6 }) : '')).join('') +
        t(140, 300, 'waterfall: document-driven', { a: 'middle', s: 14, w: 600 })) +
      frag(2, path('M340 110 L380 220 L420 110', 'v', { sw: 3 }) + path('M420 110 L460 220 L500 110', 'v', { sw: 3 }) + t(420, 248, 'V model · MBSE', { a: 'middle', s: 14, w: 600 }) + t(420, 270, 'model-driven', { a: 'middle', s: 14, c: 'v', w: 600 }) +
        path('M572 170 m0 0 a8 8 0 1 1 8 8 a16 16 0 1 1 -16 -16 a24 24 0 1 1 24 24', 'v', { sw: 2 }) + cap(582, 220, 'spiral', { a: 'middle', s: 13 })) +
      frag(3, arcA(690, 170, 42, 200, 330, 'c', { sw: 3 }) + arcA(690, 170, 42, 20, 150, 'c', { sw: 3 }) + t(690, 175, 'agile', { a: 'middle', s: 14, c: 'c', w: 700 }) + t(690, 248, 'test-driven', { a: 'middle', s: 14, c: 'c', w: 600 }) +
        t(60, 420, 'waterfall’s flaws:', { s: 15, w: 700 }) + t(210, 420, 'code too late · rigid · buried in documents', { s: 15, c: 'r', w: 600 })) +
      frag(4, path('M840 170 C840 140 880 140 880 170 C880 200 920 200 920 170 C920 140 880 140 880 170 C880 200 840 200 840 170 Z', 'b', { sw: 3 }) + t(880, 248, 'DevOps', { a: 'middle', s: 14, c: 'b', w: 700 })) });

  add({ s: 5, ti: 'Formal methods, inside models', b: 'S5.2',
    tech: 'Step 1: a teal agile loop with three lilac documents struck in red: "requirements", "specs", "models". Step 2: a quote card. Step 3: nested boxes: an outer teal "agile" box holding a small lilac "formal methods" box, "2018: a marriage". Step 4: flipped: an outer lilac "model-based systems engineering" box holding "formal methods", with three teal pills beside it (incremental, short cycles, customer feedback), "89% of embedded systems: model-based (2018)".',
    mo: ['Agile’s gap.', 'Almost no requirements, specifications or models.', 'Even its champions agree.', '2018: formal methods inside agile.', 'Flip it: formal methods inside MBSE, plus agile’s best habits.'],
    vo: "Agile brought great practices: incremental development, short cycles, early customer feedback. {s1} But it almost eliminates requirements documents, specifications and models, the things that matter most for a safety-critical system. {s2} Even its champions admit it. In 2021, the head of the U.S. Air Force's DevOps efforts said software supporting nuclear vehicles should be developed separately. {s3} In 2018, one researcher proposed a marriage of formal methods and agile, with formal methods inside an agile process. {s4} The process we'll look at flips that. It puts formal methods inside model-based systems engineering, which is spreading fast: eighty-nine percent of embedded systems in one 2018 study. Then it borrows agile's best practices. Formal methods give assurance. Agile shortens development time.",
    why: 'States the design choice of the process, and why.',
    svg: () => hdC(4, 'Formal methods, inside models') +
      arcA(150, 170, 52, 200, 330, 'c', { sw: 3 }) + arcA(150, 170, 52, 20, 150, 'c', { sw: 3 }) + t(150, 175, 'agile', { a: 'middle', s: 15, c: 'c', w: 700 }) +
      frag(1, ['requirements', 'specs', 'models'].map((s, i) => doc(250 + i * 92, 130, 76, 86, '', null) + t(288 + i * 92, 236, s, { a: 'middle', s: 13, c: 'v', w: 600 }) + strike(244 + i * 92, 172, 332 + i * 92, 'r')).join('')) +
      frag(2, box(560, 100, 400, 120, 'p', { fo: 0.05 }) + t(576, 124, 'the U.S. Air Force’s DevOps lead, 2021', { s: 13, c: 'd', w: 700 }) + t(576, 160, '“software supporting nuclear vehicles', { s: 17, w: 600 }) +
        t(576, 186, 'should be developed separately”', { s: 17, w: 600 })) +
      frag(3, box(40, 280, 300, 170, 'c', { fo: 0.05 }) + t(56, 304, 'agile', { s: 15, c: 'c', w: 700 }) + lbox(110, 340, 160, 60, 'v', 'formal methods', { s: 15 }) + cap(190, 480, '2018: a “marriage”', { a: 'middle' })) +
      frag(4, arr(350, 365, 400, 365, 'd', { sw: 2.5 }) + box(410, 260, 340, 200, 'v', { fo: 0.05 }) + t(426, 284, 'model-based systems engineering', { s: 15, c: 'v', w: 700 }) +
        lbox(500, 330, 160, 60, 'v', 'formal methods', { s: 15, fo: 0.25 }) + ['incremental', 'short cycles', 'customer feedback'].map((s, i) => pill(772, 290 + i * 46, s, 'c', { s: 13 })).join('') +
        cap(580, 490, '89% of embedded systems under development: model-based (2018)', { a: 'middle', s: 14 })) });

  /* ============ S6 · Model a little ============ */
  add({ s: 6, ti: 'The loop', b: 'S6.1',
    tech: 'The process loop builds top-down in the centre. Step 1: the engineer and the lilac requirements-models box. Step 2: the teal verification-and-validation box, and loop 1 (teal, "model · analyze"). Step 3: the blue implementation box and loop 2 (teal, back to the models, "testing, with runtime verification"). Step 4: the blue operational-system box and loop 3 (green, "runtime verification"). Step 5: loop 4 (amber) from the operational system back to the engineer, "operations-to-development feedback".',
    mo: ['The process, as a loop.', 'Requirements models, including the environment.', '① Verify and validate the models: repeat.', 'Code; ② testing with runtime verification.', 'Deploy; ③ runtime verification in operation.', '④ Operations feed back into development.'],
    vo: "Here's the whole process as a loop. {s1} It starts with engineers building small models of the required safety-critical behavior, including the environment. {s2} Each model is formally verified, and validated by the customer through simulation. That's loop one: model, analyze, repeat, composing small models into larger ones. {s3} With high confidence in the model, the code is produced, some of it synthesized straight from the model. Loop two is testing, including runtime verification, and defects found there fix the models or the code. {s4} Then the system is deployed, and runtime verification keeps watching it, to handle environmental behavior nobody foresaw. That's loop three. {s5} And loop four: data the running system collects about its environment updates the original assumptions, and through them, the system itself.",
    why: 'The centrepiece: the whole recommended process as one picture.',
    svg: () => t(40, 50, 'The loop', { s: 24, w: 800 }) +
      frag(1, LP.eng() + LP.A()) + frag(2, LP.B() + LP.L1()) + frag(3, LP.C() + LP.L2()) + frag(4, LP.Dd() + LP.L3()) + frag(5, LP.L4()) });

  add({ s: 6, ti: 'Model a little', b: 'S6.2',
    tech: 'Step 1: a dim quote line in teal, "Build a little, test a little, experiment a little — learn a lot.", with "a U.S. Navy rear admiral". Step 2: below it, the new line, with "Model", "simulate" and "formally verify" in lilac, "learn a lot" in green. Step 3: a paper-grey customer at a teal screen showing a dial panel that looks like the real system, with a lilac state diagram feeding it, "customers validate the behavior".',
    mo: ['Borrowed from agile: the rhythm.', '“Build a little, test a little, experiment a little — learn a lot.”', '“Model a little, simulate a little, formally verify a little — learn a lot.”', 'Customers validate a simulator that looks like the real thing.'],
    vo: "Three parts of the process come from agile. {s1} The first is the rhythm. A U.S. Navy rear admiral summed up agile like this: build a little, test a little, experiment a little, learn a lot. {s2} Here, it becomes: model a little, simulate a little, formally verify a little. Learn a lot. {s3} The second is the customer. Because the formal model is executable, a simulation comes almost for free. Give it a front end that looks like the real system, and customers can check whether the behavior is what they intended.",
    why: 'The motto of the process, and the title of the video.',
    svg: () => t(40, 50, 'Model a little', { s: 24, w: 800 }) +
      frag(1, cap(500, 110, 'a U.S. Navy rear admiral, on agile', { a: 'middle', s: 14 }) + t(500, 146, '“Build a little, test a little, experiment a little — learn a lot.”', { a: 'middle', s: 22, c: 'c', w: 600 })) +
      frag(2, t(500, 220, '“{v|Model} a little, {v|simulate} a little, {v|formally verify} a little —', { a: 'middle', s: 27, w: 800 }) + t(500, 258, '{g|learn a lot.}”', { a: 'middle', s: 27, w: 800 })) +
      frag(3, sdiag(170, 400, 0.6) + arr(250, 400, 330, 400, 'd', { sw: 2 }) + screen(340, 330, 220, 130) +
        [[400, 390], [500, 390]].map(([x, y]) => circle(x, y, 32, 'c', { fo: 0.08, sw: 2 }) + line(x, y, x + 18, y - 18, 'c', { sw: 2.5 })).join('') + rect(380, 436, 140, 10, 'c', 0.3, { rx: 3 }) +
        person(620, 410, { k: 1 }) + t(670, 400, 'customers validate', { s: 17, w: 600 }) + t(670, 424, 'the behavior', { s: 17, w: 600 })) });

  add({ s: 6, ti: 'One operation at a time', b: 'S6.3',
    tech: 'A blue car top left. Step 1: a lilac card "cruise control" with a small state diagram and a green ✓. Step 2: a second card "automatic parking" with a ✓. Step 3: "Is the car safe?" across the middle. Step 4: the countdown ring and "Your turn." Step 5: the two cards join into one lilac "composed" card; red sparks where they touch, "feature interactions"; "a 2009 analysis: 11 critical design defects".',
    mo: ['Incremental: one operation at a time.', 'Cruise control: verified. ✓', 'Automatic parking: verified. ✓', 'Is the car safe?', 'Your turn.', 'Compose them; check the interactions.'],
    vo: "The third is incremental development, producing small models instead of code. {s1} Start with one safety-critical operation, like cruise control. Model it, verify it, validate it. {s2} Then a second, like automatic parking. Verify that too. {s3} Both pass. Is the car safe? {s4} Your turn. <gap 4> {s5} Not necessarily. Operations interact, and those feature interactions, a kind of emergent behavior, can break critical properties. So compose the models, and check the combination. A 2009 analysis of a semiautonomous car did just that, and found eleven critical defects in its design.",
    why: 'Pause beat: separately verified is not jointly safe.',
    pause: PAUSE,
    svg: () => t(40, 50, 'One operation at a time', { s: 24, w: 800 }) + car(850, 200, { k: 1.2 }) +
      frag(1, box(60, 90, 300, 170, 'v', { fo: 0.06 }) + t(76, 116, 'cruise control', { s: 17, w: 700 }) + sdiag(200, 190, 0.55, { names: ['off', 'set', 'hold'] }) + check(330, 236, 'g', 26)) +
      frag(2, box(400, 90, 300, 170, 'v', { fo: 0.06 }) + t(416, 116, 'automatic parking', { s: 17, w: 700 }) + sdiag(540, 190, 0.55, { names: ['find', 'align', 'park'] }) + check(670, 236, 'g', 26)) +
      frag(3, t(500, 320, 'Both verified. Is the car safe?', { a: 'middle', s: 24, w: 700 })) +
      pause(4, 'Your turn.', 930, 62, 500, 370) +
      frag(5, box(220, 400, 320, 110, 'v', { fo: 0.1 }) + t(236, 424, 'composed model', { s: 15, c: 'v', w: 700 }) + burst(330, 466, 16) + burst(420, 470, 13) + burst(380, 446, 10) +
        t(570, 440, 'check the feature interactions', { s: 18, w: 700 }) + t(570, 472, 'a 2009 analysis: 11 critical design defects', { s: 16, c: 'r', w: 600 })) });

  add({ s: 6, ti: 'Three more pieces', b: 'S6.4',
    tech: 'Three cards build left to right. (1) A green shield with loop chips ② and ③, "runtime verification: in testing and in operation". (2) A lilac requirements document listing its contents, with a slate UI mock and a "required?" tag. (3) Three blue rovers of different shapes all linked to one lilac model, "product lines".',
    mo: ['Three more pieces.', 'Runtime verification: in testing, and in operation.', 'A requirements document, built from the model.', 'Product lines: the model pays off from the second product on.'],
    vo: "Three more pieces complete the process. {s1} Runtime verification, in testing and in operation, monitoring or enforcing. {s2} A precise requirements document, built from the formal model and kept up to date: variables, data types, operations, properties, and environmental assumptions. It fixes a weakness of agile, too. In a running demo, you can't tell what's required from what just happened to be built. Is that user interface required, or one option among many? {s3} And product lines: families of related systems built from shared parts. From the second product on, a verified model pays for itself.",
    why: 'Rounds out the process with the pieces that make it last.',
    svg: () => t(40, 50, 'Three more pieces', { s: 24, w: 800 }) +
      frag(1, box(40, 84, 290, 400, 'g', { fo: 0.05 }) + t(56, 110, 'runtime verification', { s: 17, w: 700, c: 'g' }) + shield(185, 210, 2.2) + lnum(140, 310, 2, 'c') + t(158, 315, 'in testing', { s: 15 }) +
        lnum(140, 346, 3, 'g') + t(158, 351, 'in operation', { s: 15 }) + cap(185, 420, 'monitor, or enforce', { a: 'middle', s: 14 })) +
      frag(2, box(355, 84, 290, 400, 'v', { fo: 0.05 }) + t(371, 110, 'a requirements document', { s: 17, w: 700, c: 'v' }) +
        doc(380, 128, 240, 176, '', ['monitored, controlled variables', 'data types', 'operations, as functions', 'system properties', 'environmental assumptions'], { bs: 13, lh: 24 }) +
        box(400, 330, 200, 90, 's', { fo: 0.06, rx: 6 }) + rect(414, 344, 70, 18, 's', 0.4, { rx: 3 }) + rect(414, 372, 172, 36, 's', 0.2, { rx: 3 }) + t(500, 448, 'required, or incidental?', { a: 'middle', s: 15, c: 'a', w: 600 })) +
      frag(3, box(670, 84, 290, 400, 'b', { fo: 0.05 }) + t(686, 110, 'product lines', { s: 17, w: 700, c: 'b' }) + doc(760, 140, 110, 90, 'model', null, { ts: 13 }) +
        [[730, 330], [815, 330], [900, 330]].map(([x, y], i) => line(815, 232, x, y - 40, 'v', { sw: 1.6, op: 0.7 }) + rover(x, y, { k: 0.75 + i * 0.1 })).join('') +
        cap(815, 410, 'from the second product on,', { a: 'middle', s: 14 }) + cap(815, 430, 'the verified model pays off', { a: 'middle', s: 14, c: 'g' })) });

  add({ s: 6, ti: 'What stands in the way', b: 'S6.5',
    tech: 'A row of four green-ticked pills: Esterel, the B-Method, Lustre, SCR, "formal methods in practice". Steps 1–3: three slate barrier blocks build: tools, foundations, training, each with a short line. Step 4: an amber "cost" bar shrinks (a long faded bar, then a short solid one) with "fix those, and the cost comes down".',
    mo: ['Formal methods already work in practice.', 'Barrier: the tools.', 'Barrier: the foundations.', 'Barrier: training.', 'Fix those, and the cost comes down.'],
    vo: "Formal methods have already worked on real systems: Esterel, the B-Method, Lustre, and the S-C-R toolset that grew up around those A-seven tables, to name a few. {s1} But for this process to become routine, some barriers have to fall. First, the tools: their quality, usability and robustness, and their professional maintenance. {s2} Second, the foundations: the models engineers already build need a solid mathematical basis. {s3} Third, training: most developers have none in formal methods. {s4} Fix those, and the biggest barrier should start to fall too: today's high cost of formal methods.",
    why: 'Honest about what is still missing.',
    svg: () => t(40, 50, 'What stands in the way', { s: 24, w: 800 }) +
      ['Esterel', 'B-Method', 'Lustre', 'SCR'].map((s, i) => pill(40 + i * 130, 84, s, 'g') + check(30 + i * 130 + s.length * 7.8 + 52, 107, 'g', 18)).join('') + cap(600, 106, 'formal methods, in practice', { s: 15 }) +
      [['tools', 'quality · usability · robustness · maintenance'], ['foundations', 'put models on solid mathematics'], ['training', 'most developers have none in formal methods']].map(([h, s], i) =>
        frag(i + 1, box(40, 150 + i * 92, 560, 76, 's', { fo: 0.1, rx: 6 }) + t(60, 184 + i * 92, h, { s: 20, w: 800 }) + t(60, 210 + i * 92, s, { s: 15, c: 'd' }))).join('') +
      frag(4, t(680, 180, 'cost', { s: 18, c: 'a', w: 700 }) + rect(680, 196, 280, 26, 'a', 0.15, { rx: 5 }) + rect(680, 236, 110, 26, 'a', 0.55, { rx: 5 }) +
        arr(940, 210, 800, 250, 'a', { sw: 2 }) + t(680, 300, 'fix those, and', { s: 18, w: 700 }) + t(680, 326, 'the cost comes down', { s: 18, w: 700, c: 'g' })) });

  /* ============ S7 · Outro ============ */
  add({ s: 7, ti: 'Two more challenges', b: 'S7.1',
    tech: 'Two panels. Step 1: a paper-grey person and a teal device screen, a green ✓ "formal methods cut interface defects (medical devices)". Step 2: a lilac padlock over a document, a red intruder struck out, "verified secure for decades". Step 3: an amber banner: "for autonomy, both still need new research".',
    mo: ['Two more challenges.', 'People: formal methods already cut interface defects.', 'Security: verified for decades.', 'For autonomy, both need new research.'],
    vo: "Four challenges aren't the whole story. {s1} There's also people: how autonomous systems and humans interact. Formal methods have already cut defects in the interfaces of safety-critical medical devices. {s2} And security. For decades, formal methods have verified that critical systems keep sensitive information from leaking or being changed, and keep intruders out. {s3} But verifying the safety and security of autonomous systems, including how they interact with people, is extremely hard. It will take new research.",
    why: 'Names what the four challenges leave out.',
    svg: () => t(40, 50, 'Two more challenges', { s: 24, w: 800 }) +
      frag(1, box(40, 90, 440, 280, 'c', { fo: 0.04 }) + t(60, 120, 'people', { s: 20, w: 800 }) + person(140, 230, { k: 1.4 }) + screen(220, 170, 150, 100) +
        circle(260, 220, 14, 'c', { fo: 0.2, sw: 2 }) + rect(290, 210, 60, 10, 'c', 0.4, { rx: 3 }) + rect(290, 230, 40, 10, 'c', 0.4, { rx: 3 }) + check(420, 220, 'g', 30) +
        t(60, 330, 'formal methods cut interface defects', { s: 15, w: 600 }) + cap(60, 352, 'e.g. safety-critical medical devices', { s: 13 })) +
      frag(2, box(520, 90, 440, 280, 'v', { fo: 0.04 }) + t(540, 120, 'security', { s: 20, w: 800 }) + doc(620, 160, 110, 130, '', null) +
        path('M690 232 v-18 a16 16 0 0 1 32 0 v18', 'v', { sw: 3 }) + rect(680, 230, 52, 40, 'v', 0.5, { rx: 5 }) + person(850, 230, { k: 1.1, c: 'r' }) + strike(812, 230, 888, 'r') +
        t(540, 330, 'verified secure behavior, for decades', { s: 15, w: 600 }) + cap(540, 352, 'no unauthorized disclosure or change; no intruders', { s: 13 })) +
      frag(3, t(500, 430, 'For autonomous systems, both still need new research.', { a: 'middle', s: 22, c: 'a', w: 700 })) });

  add({ s: 7, ti: 'Recap', b: 'S7.2',
    tech: 'Four recap cards build, each led by its challenge chip: ① a lilac state diagram "checkable requirements models"; ② a green shield "a monitor at runtime"; ③ a gold network beside a green shield "verify it, or shield it"; ④ the loop, small, "formal methods inside MBSE, with agile habits". Then a line across the bottom about researchers and practitioners together.',
    mo: ['In short.', '① Checkable requirements models.', '② A monitor at runtime.', '③ Verify learned parts, or shield them.', '④ Formal methods inside MBSE, with agile habits.'],
    vo: "In short. {s1} Write requirements as formal models that tools can check and customers can simulate. {s2} Keep a small, proven monitor watching the running system, because its world will change. {s3} Verify learned modules where you can, and shield them where you can't. {s4} And build it all with formal methods inside model-based engineering, borrowing agile's best habits. The pieces exist. Putting them together will take researchers and practitioners working on it together.",
    why: 'Four takeaways, one per challenge.',
    svg: () => t(60, 65, 'In short', { s: 24, w: 800 }) +
      frag(1, box(40, 90, 215, 300, 'v', { fo: 0.04 }) + chip(70, 120, 1, 'v') + sdiag(148, 220, 0.55) + lab(148, 330, 'checkable\nrequirements models', { s: 16, w: 700 })) +
      frag(2, box(270, 90, 215, 300, 'a', { fo: 0.04 }) + chip(300, 120, 2, 'a') + shield(378, 220, 2) + lab(378, 330, 'a monitor\nat runtime', { s: 16, w: 700 })) +
      frag(3, box(500, 90, 215, 300, 'l', { fo: 0.04 }) + chip(530, 120, 3, 'l') + nnet(540, 170, 90, 100, [2, 3, 2]) + shield(670, 220, 1.1) + lab(608, 330, 'verify learned parts,\nor shield them', { s: 16, w: 700 })) +
      frag(4, box(730, 90, 230, 300, 'b', { fo: 0.04 }) + chip(760, 120, 4, 'b') + g(loopAll(), { x: 716, y: 120, k: 0.25 }) + lab(845, 330, 'formal methods in MBSE,\nwith agile habits', { s: 15, w: 700 }) +
        t(500, 450, 'The pieces exist. Putting them together takes researchers and practitioners, together.', { a: 'middle', s: 17, c: 'g', w: 600 })) });

  add({ s: 7, ti: 'Title card', b: 'S7.3',
    tech: 'The loop, very faint, in the centre. Step 1: a dark band and the title.',
    mo: ['Model a little, simulate a little, verify a little.', 'Model a Little.'],
    vo: "Model a little. Simulate a little. Formally verify a little. {s1} Learn a lot.",
    why: 'Closes on the title.',
    d: 9,
    svg: () => g(loopAll(), { op: 0.25 }) +
      frag(1, rect(0, 235, 1000, 100, '#16181d', 0.88) + t(500, 304, 'Model a Little', { a: 'middle', s: 60, w: 800 })) });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
